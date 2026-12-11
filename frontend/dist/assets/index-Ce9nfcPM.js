const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-lc_wbXYw.js","assets/assetLoader-jCeYr9lS.js","assets/ModelShowcase-Cheq0MNs.js","assets/MonitoringAuditView-BseNmuVU.js","assets/RemoteRecordingPlayerModal-DDIQMN1C.js","assets/SettingsView-OabirgQW.js"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=i(d);fetch(d.href,f)}})();function jx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var pu={exports:{}},Pi={},fu={exports:{}},Ge={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bf;function kx(){if(Bf)return Ge;Bf=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),D=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),H=Symbol.iterator;function L(v){return v===null||typeof v!="object"?null:(v=H&&v[H]||v["@@iterator"],typeof v=="function"?v:null)}var J={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},te=Object.assign,re={};function F(v,_,de){this.props=v,this.context=_,this.refs=re,this.updater=de||J}F.prototype.isReactComponent={},F.prototype.setState=function(v,_){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,_,"setState")},F.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function U(){}U.prototype=F.prototype;function E(v,_,de){this.props=v,this.context=_,this.refs=re,this.updater=de||J}var I=E.prototype=new U;I.constructor=E,te(I,F.prototype),I.isPureReactComponent=!0;var ce=Array.isArray,G=Object.prototype.hasOwnProperty,pe={current:null},ne={key:!0,ref:!0,__self:!0,__source:!0};function oe(v,_,de){var ue,Me={},me=null,he=null;if(_!=null)for(ue in _.ref!==void 0&&(he=_.ref),_.key!==void 0&&(me=""+_.key),_)G.call(_,ue)&&!ne.hasOwnProperty(ue)&&(Me[ue]=_[ue]);var we=arguments.length-2;if(we===1)Me.children=de;else if(1<we){for(var Ae=Array(we),z=0;z<we;z++)Ae[z]=arguments[z+2];Me.children=Ae}if(v&&v.defaultProps)for(ue in we=v.defaultProps,we)Me[ue]===void 0&&(Me[ue]=we[ue]);return{$$typeof:e,type:v,key:me,ref:he,props:Me,_owner:pe.current}}function g(v,_){return{$$typeof:e,type:v.type,key:_,ref:v.ref,props:v.props,_owner:v._owner}}function ge(v){return typeof v=="object"&&v!==null&&v.$$typeof===e}function $e(v){var _={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(de){return _[de]})}var xe=/\/+/g;function W(v,_){return typeof v=="object"&&v!==null&&v.key!=null?$e(""+v.key):_.toString(36)}function ie(v,_,de,ue,Me){var me=typeof v;(me==="undefined"||me==="boolean")&&(v=null);var he=!1;if(v===null)he=!0;else switch(me){case"string":case"number":he=!0;break;case"object":switch(v.$$typeof){case e:case s:he=!0}}if(he)return he=v,Me=Me(he),v=ue===""?"."+W(he,0):ue,ce(Me)?(de="",v!=null&&(de=v.replace(xe,"$&/")+"/"),ie(Me,_,de,"",function(z){return z})):Me!=null&&(ge(Me)&&(Me=g(Me,de+(!Me.key||he&&he.key===Me.key?"":(""+Me.key).replace(xe,"$&/")+"/")+v)),_.push(Me)),1;if(he=0,ue=ue===""?".":ue+":",ce(v))for(var we=0;we<v.length;we++){me=v[we];var Ae=ue+W(me,we);he+=ie(me,_,de,Ae,Me)}else if(Ae=L(v),typeof Ae=="function")for(v=Ae.call(v),we=0;!(me=v.next()).done;)me=me.value,Ae=ue+W(me,we++),he+=ie(me,_,de,Ae,Me);else if(me==="object")throw _=String(v),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.");return he}function Pe(v,_,de){if(v==null)return v;var ue=[],Me=0;return ie(v,ue,"","",function(me){return _.call(de,me,Me++)}),ue}function Ce(v){if(v._status===-1){var _=v._result;_=_(),_.then(function(de){(v._status===0||v._status===-1)&&(v._status=1,v._result=de)},function(de){(v._status===0||v._status===-1)&&(v._status=2,v._result=de)}),v._status===-1&&(v._status=0,v._result=_)}if(v._status===1)return v._result.default;throw v._result}var ke={current:null},R={transition:null},B={ReactCurrentDispatcher:ke,ReactCurrentBatchConfig:R,ReactCurrentOwner:pe};function K(){throw Error("act(...) is not supported in production builds of React.")}return Ge.Children={map:Pe,forEach:function(v,_,de){Pe(v,function(){_.apply(this,arguments)},de)},count:function(v){var _=0;return Pe(v,function(){_++}),_},toArray:function(v){return Pe(v,function(_){return _})||[]},only:function(v){if(!ge(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},Ge.Component=F,Ge.Fragment=i,Ge.Profiler=d,Ge.PureComponent=E,Ge.StrictMode=l,Ge.Suspense=b,Ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=B,Ge.act=K,Ge.cloneElement=function(v,_,de){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var ue=te({},v.props),Me=v.key,me=v.ref,he=v._owner;if(_!=null){if(_.ref!==void 0&&(me=_.ref,he=pe.current),_.key!==void 0&&(Me=""+_.key),v.type&&v.type.defaultProps)var we=v.type.defaultProps;for(Ae in _)G.call(_,Ae)&&!ne.hasOwnProperty(Ae)&&(ue[Ae]=_[Ae]===void 0&&we!==void 0?we[Ae]:_[Ae])}var Ae=arguments.length-2;if(Ae===1)ue.children=de;else if(1<Ae){we=Array(Ae);for(var z=0;z<Ae;z++)we[z]=arguments[z+2];ue.children=we}return{$$typeof:e,type:v.type,key:Me,ref:me,props:ue,_owner:he}},Ge.createContext=function(v){return v={$$typeof:h,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:f,_context:v},v.Consumer=v},Ge.createElement=oe,Ge.createFactory=function(v){var _=oe.bind(null,v);return _.type=v,_},Ge.createRef=function(){return{current:null}},Ge.forwardRef=function(v){return{$$typeof:x,render:v}},Ge.isValidElement=ge,Ge.lazy=function(v){return{$$typeof:T,_payload:{_status:-1,_result:v},_init:Ce}},Ge.memo=function(v,_){return{$$typeof:D,type:v,compare:_===void 0?null:_}},Ge.startTransition=function(v){var _=R.transition;R.transition={};try{v()}finally{R.transition=_}},Ge.unstable_act=K,Ge.useCallback=function(v,_){return ke.current.useCallback(v,_)},Ge.useContext=function(v){return ke.current.useContext(v)},Ge.useDebugValue=function(){},Ge.useDeferredValue=function(v){return ke.current.useDeferredValue(v)},Ge.useEffect=function(v,_){return ke.current.useEffect(v,_)},Ge.useId=function(){return ke.current.useId()},Ge.useImperativeHandle=function(v,_,de){return ke.current.useImperativeHandle(v,_,de)},Ge.useInsertionEffect=function(v,_){return ke.current.useInsertionEffect(v,_)},Ge.useLayoutEffect=function(v,_){return ke.current.useLayoutEffect(v,_)},Ge.useMemo=function(v,_){return ke.current.useMemo(v,_)},Ge.useReducer=function(v,_,de){return ke.current.useReducer(v,_,de)},Ge.useRef=function(v){return ke.current.useRef(v)},Ge.useState=function(v){return ke.current.useState(v)},Ge.useSyncExternalStore=function(v,_,de){return ke.current.useSyncExternalStore(v,_,de)},Ge.useTransition=function(){return ke.current.useTransition()},Ge.version="18.3.1",Ge}var Hf;function ud(){return Hf||(Hf=1,fu.exports=kx()),fu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uf;function Nx(){if(Uf)return Pi;Uf=1;var e=ud(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(x,b,D){var T,H={},L=null,J=null;D!==void 0&&(L=""+D),b.key!==void 0&&(L=""+b.key),b.ref!==void 0&&(J=b.ref);for(T in b)l.call(b,T)&&!f.hasOwnProperty(T)&&(H[T]=b[T]);if(x&&x.defaultProps)for(T in b=x.defaultProps,b)H[T]===void 0&&(H[T]=b[T]);return{$$typeof:s,type:x,key:L,ref:J,props:H,_owner:d.current}}return Pi.Fragment=i,Pi.jsx=h,Pi.jsxs=h,Pi}var Wf;function Ex(){return Wf||(Wf=1,pu.exports=Nx()),pu.exports}var r=Ex(),w=ud();const qt=jx(w);var rl={},hu={exports:{}},Cn={},mu={exports:{}},gu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vf;function _x(){return Vf||(Vf=1,(function(e){function s(R,B){var K=R.length;R.push(B);e:for(;0<K;){var v=K-1>>>1,_=R[v];if(0<d(_,B))R[v]=B,R[K]=_,K=v;else break e}}function i(R){return R.length===0?null:R[0]}function l(R){if(R.length===0)return null;var B=R[0],K=R.pop();if(K!==B){R[0]=K;e:for(var v=0,_=R.length,de=_>>>1;v<de;){var ue=2*(v+1)-1,Me=R[ue],me=ue+1,he=R[me];if(0>d(Me,K))me<_&&0>d(he,Me)?(R[v]=he,R[me]=K,v=me):(R[v]=Me,R[ue]=K,v=ue);else if(me<_&&0>d(he,K))R[v]=he,R[me]=K,v=me;else break e}}return B}function d(R,B){var K=R.sortIndex-B.sortIndex;return K!==0?K:R.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var h=Date,x=h.now();e.unstable_now=function(){return h.now()-x}}var b=[],D=[],T=1,H=null,L=3,J=!1,te=!1,re=!1,F=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(R){for(var B=i(D);B!==null;){if(B.callback===null)l(D);else if(B.startTime<=R)l(D),B.sortIndex=B.expirationTime,s(b,B);else break;B=i(D)}}function ce(R){if(re=!1,I(R),!te)if(i(b)!==null)te=!0,Ce(G);else{var B=i(D);B!==null&&ke(ce,B.startTime-R)}}function G(R,B){te=!1,re&&(re=!1,U(oe),oe=-1),J=!0;var K=L;try{for(I(B),H=i(b);H!==null&&(!(H.expirationTime>B)||R&&!$e());){var v=H.callback;if(typeof v=="function"){H.callback=null,L=H.priorityLevel;var _=v(H.expirationTime<=B);B=e.unstable_now(),typeof _=="function"?H.callback=_:H===i(b)&&l(b),I(B)}else l(b);H=i(b)}if(H!==null)var de=!0;else{var ue=i(D);ue!==null&&ke(ce,ue.startTime-B),de=!1}return de}finally{H=null,L=K,J=!1}}var pe=!1,ne=null,oe=-1,g=5,ge=-1;function $e(){return!(e.unstable_now()-ge<g)}function xe(){if(ne!==null){var R=e.unstable_now();ge=R;var B=!0;try{B=ne(!0,R)}finally{B?W():(pe=!1,ne=null)}}else pe=!1}var W;if(typeof E=="function")W=function(){E(xe)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,Pe=ie.port2;ie.port1.onmessage=xe,W=function(){Pe.postMessage(null)}}else W=function(){F(xe,0)};function Ce(R){ne=R,pe||(pe=!0,W())}function ke(R,B){oe=F(function(){R(e.unstable_now())},B)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){te||J||(te=!0,Ce(G))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):g=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return L},e.unstable_getFirstCallbackNode=function(){return i(b)},e.unstable_next=function(R){switch(L){case 1:case 2:case 3:var B=3;break;default:B=L}var K=L;L=B;try{return R()}finally{L=K}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,B){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var K=L;L=R;try{return B()}finally{L=K}},e.unstable_scheduleCallback=function(R,B,K){var v=e.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?v+K:v):K=v,R){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=K+_,R={id:T++,callback:B,priorityLevel:R,startTime:K,expirationTime:_,sortIndex:-1},K>v?(R.sortIndex=K,s(D,R),i(b)===null&&R===i(D)&&(re?(U(oe),oe=-1):re=!0,ke(ce,K-v))):(R.sortIndex=_,s(b,R),te||J||(te=!0,Ce(G))),R},e.unstable_shouldYield=$e,e.unstable_wrapCallback=function(R){var B=L;return function(){var K=L;L=B;try{return R.apply(this,arguments)}finally{L=K}}}})(gu)),gu}var Gf;function Cx(){return Gf||(Gf=1,mu.exports=_x()),mu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qf;function $x(){if(qf)return Cn;qf=1;var e=ud(),s=Cx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function f(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var x=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,D=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,T={},H={};function L(t){return b.call(H,t)?!0:b.call(T,t)?!1:D.test(t)?H[t]=!0:(T[t]=!0,!1)}function J(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function te(t,n,o,a){if(n===null||typeof n>"u"||J(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function re(t,n,o,a,c,u,p){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=p}var F={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){F[t]=new re(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];F[n]=new re(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){F[t]=new re(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){F[t]=new re(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){F[t]=new re(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){F[t]=new re(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){F[t]=new re(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){F[t]=new re(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){F[t]=new re(t,5,!1,t.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(U,E);F[n]=new re(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(U,E);F[n]=new re(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(U,E);F[n]=new re(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){F[t]=new re(t,1,!1,t.toLowerCase(),null,!1,!1)}),F.xlinkHref=new re("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){F[t]=new re(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=F.hasOwnProperty(n)?F[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(te(n,o,c,a)&&(o=null),a||c===null?L(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var ce=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,G=Symbol.for("react.element"),pe=Symbol.for("react.portal"),ne=Symbol.for("react.fragment"),oe=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),ge=Symbol.for("react.provider"),$e=Symbol.for("react.context"),xe=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),ie=Symbol.for("react.suspense_list"),Pe=Symbol.for("react.memo"),Ce=Symbol.for("react.lazy"),ke=Symbol.for("react.offscreen"),R=Symbol.iterator;function B(t){return t===null||typeof t!="object"?null:(t=R&&t[R]||t["@@iterator"],typeof t=="function"?t:null)}var K=Object.assign,v;function _(t){if(v===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);v=n&&n[1]||""}return`
`+v+t}var de=!1;function ue(t,n){if(!t||de)return"";de=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(P){var a=P}Reflect.construct(t,[],n)}else{try{n.call()}catch(P){a=P}t.call(n.prototype)}else{try{throw Error()}catch(P){a=P}t()}}catch(P){if(P&&a&&typeof P.stack=="string"){for(var c=P.stack.split(`
`),u=a.stack.split(`
`),p=c.length-1,y=u.length-1;1<=p&&0<=y&&c[p]!==u[y];)y--;for(;1<=p&&0<=y;p--,y--)if(c[p]!==u[y]){if(p!==1||y!==1)do if(p--,y--,0>y||c[p]!==u[y]){var j=`
`+c[p].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=p&&0<=y);break}}}finally{de=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?_(t):""}function Me(t){switch(t.tag){case 5:return _(t.type);case 16:return _("Lazy");case 13:return _("Suspense");case 19:return _("SuspenseList");case 0:case 2:case 15:return t=ue(t.type,!1),t;case 11:return t=ue(t.type.render,!1),t;case 1:return t=ue(t.type,!0),t;default:return""}}function me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ne:return"Fragment";case pe:return"Portal";case g:return"Profiler";case oe:return"StrictMode";case W:return"Suspense";case ie:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case $e:return(t.displayName||"Context")+".Consumer";case ge:return(t._context.displayName||"Context")+".Provider";case xe:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Pe:return n=t.displayName||null,n!==null?n:me(t.type)||"Memo";case Ce:n=t._payload,t=t._init;try{return me(t(n))}catch{}}return null}function he(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(n);case 8:return n===oe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function we(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ae(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function z(t){var n=Ae(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,u.call(this,p)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Be(t){t._valueTracker||(t._valueTracker=z(t))}function Re(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Ae(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function lt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Lt(t,n){var o=n.checked;return K({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function ft(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=we(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Ot(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function tr(t,n){Ot(t,n);var o=we(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?on(t,n.type,o):n.hasOwnProperty("defaultValue")&&on(t,n.type,we(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function it(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function on(t,n,o){(n!=="number"||lt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Xe=Array.isArray;function Rt(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+we(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Ut(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return K({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function an(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(Xe(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:we(o)}}function St(t,n){var o=we(n.value),a=we(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function $n(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function xn(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dn(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?xn(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ve,xt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Ve=Ve||document.createElement("div"),Ve.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Ve.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function jt(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var _t={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},nr=["Webkit","ms","Moz","O"];Object.keys(_t).forEach(function(t){nr.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),_t[n]=_t[t]})});function In(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||_t.hasOwnProperty(t)&&_t[t]?(""+n).trim():n+"px"}function Bn(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=In(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var Jt=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function rr(t,n){if(n){if(Jt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function vr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hn=null;function ot(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var V=null,nt=null,kt=null;function Cs(t){if(t=bi(t)){if(typeof V!="function")throw Error(i(280));var n=t.stateNode;n&&(n=ya(n),V(t.stateNode,t.type,n))}}function sr(t){nt?kt?kt.push(t):kt=[t]:nt=t}function ln(){if(nt){var t=nt,n=kt;if(kt=nt=null,Cs(t),n)for(t=0;t<n.length;t++)Cs(n[t])}}function ct(t,n){return t(n)}function ut(){}var Un=!1;function ee(t,n,o){if(Un)return t(n,o);Un=!0;try{return ct(t,n,o)}finally{Un=!1,(nt!==null||kt!==null)&&(ut(),ln())}}function wr(t,n){var o=t.stateNode;if(o===null)return null;var a=ya(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var or=!1;if(x)try{var Tr={};Object.defineProperty(Tr,"passive",{get:function(){or=!0}}),window.addEventListener("test",Tr,Tr),window.removeEventListener("test",Tr,Tr)}catch{or=!1}function Rn(t,n,o,a,c,u,p,y,j){var P=Array.prototype.slice.call(arguments,3);try{n.apply(o,P)}catch(X){this.onError(X)}}var At=!1,cn=null,un=!1,Wn=null,Kt={onError:function(t){At=!0,cn=t}};function oo(t,n,o,a,c,u,p,y,j){At=!1,cn=null,Rn.apply(Kt,arguments)}function Pr(t,n,o,a,c,u,p,y,j){if(oo.apply(this,arguments),At){if(At){var P=cn;At=!1,cn=null}else throw Error(i(198));un||(un=!0,Wn=P)}}function Zt(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function yn(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function ts(t){if(Zt(t)!==t)throw Error(i(188))}function ni(t){var n=t.alternate;if(!n){if(n=Zt(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return ts(c),t;if(u===a)return ts(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var p=!1,y=c.child;y;){if(y===o){p=!0,o=c,a=u;break}if(y===a){p=!0,a=c,o=u;break}y=y.sibling}if(!p){for(y=u.child;y;){if(y===o){p=!0,o=u,a=c;break}if(y===a){p=!0,a=u,o=c;break}y=y.sibling}if(!p)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function Mr(t){return t=ni(t),t!==null?ns(t):null}function ns(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=ns(t);if(n!==null)return n;t=t.sibling}return null}var $s=s.unstable_scheduleCallback,bn=s.unstable_cancelCallback,io=s.unstable_shouldYield,Sr=s.unstable_requestPaint,at=s.unstable_now,ri=s.unstable_getCurrentPriorityLevel,vn=s.unstable_ImmediatePriority,Vn=s.unstable_UserBlockingPriority,rs=s.unstable_NormalPriority,ao=s.unstable_LowPriority,rt=s.unstable_IdlePriority,Ct=null,dn=null;function Te(t){if(dn&&typeof dn.onCommitFiberRoot=="function")try{dn.onCommitFiberRoot(Ct,t,void 0,(t.current.flags&128)===128)}catch{}}var Nt=Math.clz32?Math.clz32:jr,ss=Math.log,zr=Math.LN2;function jr(t){return t>>>=0,t===0?32:31-(ss(t)/zr|0)|0}var pn=64,kr=4194304;function An(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Nr(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,p=o&268435455;if(p!==0){var y=p&~c;y!==0?a=An(y):(u&=p,u!==0&&(a=An(u)))}else p=o&~c,p!==0?a=An(p):u!==0&&(a=An(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-Nt(n),c=1<<o,a|=t[o],n&=~c;return a}function C(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Y(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var p=31-Nt(u),y=1<<p,j=c[p];j===-1?((y&o)===0||(y&a)!==0)&&(c[p]=C(y,n)):j<=n&&(t.expiredLanes|=y),u&=~y}}function ye(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ne(){var t=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),t}function qe(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Ze(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Nt(n),t[n]=o}function Tt(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Nt(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function Ue(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-Nt(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var ze=0;function Ke(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Yt,Ft,$t,Tn,Is,os=!1,Lr=[],wn=null,st=null,et=null,Pn=new Map,ir=new Map,Sn=[],si="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function lo(t,n){switch(t){case"focusin":case"focusout":wn=null;break;case"dragenter":case"dragleave":st=null;break;case"mouseover":case"mouseout":et=null;break;case"pointerover":case"pointerout":Pn.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ir.delete(n.pointerId)}}function Rs(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=bi(n),n!==null&&Ft(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function oi(t,n,o,a,c){switch(n){case"focusin":return wn=Rs(wn,t,n,o,a,c),!0;case"dragenter":return st=Rs(st,t,n,o,a,c),!0;case"mouseover":return et=Rs(et,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return Pn.set(u,Rs(Pn.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,ir.set(u,Rs(ir.get(u)||null,t,n,o,a,c)),!0}return!1}function As(t){var n=Fs(t.target);if(n!==null){var o=Zt(n);if(o!==null){if(n=o.tag,n===13){if(n=yn(o),n!==null){t.blockedOn=n,Is(t.priority,function(){$t(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function co(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=ai(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);Hn=a,o.target.dispatchEvent(a),Hn=null}else return n=bi(o),n!==null&&Ft(n),t.blockedOn=o,!1;n.shift()}return!0}function la(t,n,o){co(t)&&o.delete(n)}function Ul(){os=!1,wn!==null&&co(wn)&&(wn=null),st!==null&&co(st)&&(st=null),et!==null&&co(et)&&(et=null),Pn.forEach(la),ir.forEach(la)}function Ts(t,n){t.blockedOn===n&&(t.blockedOn=null,os||(os=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Ul)))}function is(t){function n(c){return Ts(c,t)}if(0<Lr.length){Ts(Lr[0],t);for(var o=1;o<Lr.length;o++){var a=Lr[o];a.blockedOn===t&&(a.blockedOn=null)}}for(wn!==null&&Ts(wn,t),st!==null&&Ts(st,t),et!==null&&Ts(et,t),Pn.forEach(n),ir.forEach(n),o=0;o<Sn.length;o++)a=Sn[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<Sn.length&&(o=Sn[0],o.blockedOn===null);)As(o),o.blockedOn===null&&Sn.shift()}var Or=ce.ReactCurrentBatchConfig,Ps=!0;function Wl(t,n,o,a){var c=ze,u=Or.transition;Or.transition=null;try{ze=1,ii(t,n,o,a)}finally{ze=c,Or.transition=u}}function ca(t,n,o,a){var c=ze,u=Or.transition;Or.transition=null;try{ze=4,ii(t,n,o,a)}finally{ze=c,Or.transition=u}}function ii(t,n,o,a){if(Ps){var c=ai(t,n,o,a);if(c===null)nc(t,n,a,uo,o),lo(t,a);else if(oi(c,t,n,o,a))a.stopPropagation();else if(lo(t,a),n&4&&-1<si.indexOf(t)){for(;c!==null;){var u=bi(c);if(u!==null&&Yt(u),u=ai(t,n,o,a),u===null&&nc(t,n,a,uo,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else nc(t,n,a,null,o)}}var uo=null;function ai(t,n,o,a){if(uo=null,t=ot(a),t=Fs(t),t!==null)if(n=Zt(t),n===null)t=null;else if(o=n.tag,o===13){if(t=yn(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return uo=t,null}function ua(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ri()){case vn:return 1;case Vn:return 4;case rs:case ao:return 16;case rt:return 536870912;default:return 16}default:return 16}}var ar=null,po=null,Ms=null;function li(){if(Ms)return Ms;var t,n=po,o=n.length,a,c="value"in ar?ar.value:ar.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var p=o-t;for(a=1;a<=p&&n[o-a]===c[u-a];a++);return Ms=c.slice(t,1<a?1-a:void 0)}function zs(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ls(){return!0}function ci(){return!1}function en(t){function n(o,a,c,u,p){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var y in t)t.hasOwnProperty(y)&&(o=t[y],this[y]=o?o(u):u[y]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ls:ci,this.isPropagationStopped=ci,this}return K(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Ls)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Ls)},persist:function(){},isPersistent:Ls}),n}var Fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fo=en(Fr),m=K({},Fr,{view:0,detail:0}),M=en(m),S,O,q,ae=K({},m,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==q&&(q&&t.type==="mousemove"?(S=t.screenX-q.screenX,O=t.screenY-q.screenY):O=S=0,q=t),S)},movementY:function(t){return"movementY"in t?t.movementY:O}}),De=en(ae),lr=K({},ae,{dataTransfer:0}),dt=en(lr),Mn=K({},m,{relatedTarget:0}),as=en(Mn),ho=K({},Fr,{animationName:0,elapsedTime:0,pseudoElement:0}),Os=en(ho),Er=K({},Fr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),mo=en(Er),sg=K({},Fr,{data:0}),Id=en(sg),og={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ig={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ag={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lg(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ag[t])?!!n[t]:!1}function Vl(){return lg}var cg=K({},m,{key:function(t){if(t.key){var n=og[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=zs(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ig[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vl,charCode:function(t){return t.type==="keypress"?zs(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zs(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ug=en(cg),dg=K({},ae,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rd=en(dg),pg=K({},m,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vl}),fg=en(pg),hg=K({},Fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),mg=en(hg),gg=K({},ae,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),xg=en(gg),yg=[9,13,27,32],Gl=x&&"CompositionEvent"in window,ui=null;x&&"documentMode"in document&&(ui=document.documentMode);var bg=x&&"TextEvent"in window&&!ui,Ad=x&&(!Gl||ui&&8<ui&&11>=ui),Td=" ",Pd=!1;function Md(t,n){switch(t){case"keyup":return yg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var go=!1;function vg(t,n){switch(t){case"compositionend":return zd(n);case"keypress":return n.which!==32?null:(Pd=!0,Td);case"textInput":return t=n.data,t===Td&&Pd?null:t;default:return null}}function wg(t,n){if(go)return t==="compositionend"||!Gl&&Md(t,n)?(t=li(),Ms=po=ar=null,go=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ad&&n.locale!=="ko"?null:n.data;default:return null}}var Sg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ld(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Sg[t.type]:n==="textarea"}function Od(t,n,o,a){sr(a),n=ma(n,"onChange"),0<n.length&&(o=new fo("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var di=null,pi=null;function jg(t){np(t,0)}function da(t){var n=wo(t);if(Re(n))return t}function kg(t,n){if(t==="change")return n}var Fd=!1;if(x){var ql;if(x){var Kl="oninput"in document;if(!Kl){var Dd=document.createElement("div");Dd.setAttribute("oninput","return;"),Kl=typeof Dd.oninput=="function"}ql=Kl}else ql=!1;Fd=ql&&(!document.documentMode||9<document.documentMode)}function Bd(){di&&(di.detachEvent("onpropertychange",Hd),pi=di=null)}function Hd(t){if(t.propertyName==="value"&&da(pi)){var n=[];Od(n,pi,t,ot(t)),ee(jg,n)}}function Ng(t,n,o){t==="focusin"?(Bd(),di=n,pi=o,di.attachEvent("onpropertychange",Hd)):t==="focusout"&&Bd()}function Eg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return da(pi)}function _g(t,n){if(t==="click")return da(n)}function Cg(t,n){if(t==="input"||t==="change")return da(n)}function $g(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var cr=typeof Object.is=="function"?Object.is:$g;function fi(t,n){if(cr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!b.call(n,c)||!cr(t[c],n[c]))return!1}return!0}function Ud(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wd(t,n){var o=Ud(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Ud(o)}}function Vd(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Vd(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Gd(){for(var t=window,n=lt();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=lt(t.document)}return n}function Yl(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Ig(t){var n=Gd(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&Vd(o.ownerDocument.documentElement,o)){if(a!==null&&Yl(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Wd(o,u);var p=Wd(o,a);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(p.node,p.offset)):(n.setEnd(p.node,p.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Rg=x&&"documentMode"in document&&11>=document.documentMode,xo=null,Ql=null,hi=null,Xl=!1;function qd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Xl||xo==null||xo!==lt(a)||(a=xo,"selectionStart"in a&&Yl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),hi&&fi(hi,a)||(hi=a,a=ma(Ql,"onSelect"),0<a.length&&(n=new fo("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=xo)))}function pa(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var yo={animationend:pa("Animation","AnimationEnd"),animationiteration:pa("Animation","AnimationIteration"),animationstart:pa("Animation","AnimationStart"),transitionend:pa("Transition","TransitionEnd")},Jl={},Kd={};x&&(Kd=document.createElement("div").style,"AnimationEvent"in window||(delete yo.animationend.animation,delete yo.animationiteration.animation,delete yo.animationstart.animation),"TransitionEvent"in window||delete yo.transitionend.transition);function fa(t){if(Jl[t])return Jl[t];if(!yo[t])return t;var n=yo[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Kd)return Jl[t]=n[o];return t}var Yd=fa("animationend"),Qd=fa("animationiteration"),Xd=fa("animationstart"),Jd=fa("transitionend"),Zd=new Map,ep="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ls(t,n){Zd.set(t,n),f(n,[t])}for(var Zl=0;Zl<ep.length;Zl++){var ec=ep[Zl],Ag=ec.toLowerCase(),Tg=ec[0].toUpperCase()+ec.slice(1);ls(Ag,"on"+Tg)}ls(Yd,"onAnimationEnd"),ls(Qd,"onAnimationIteration"),ls(Xd,"onAnimationStart"),ls("dblclick","onDoubleClick"),ls("focusin","onFocus"),ls("focusout","onBlur"),ls(Jd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pg=new Set("cancel close invalid load scroll toggle".split(" ").concat(mi));function tp(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,Pr(a,n,void 0,t),t.currentTarget=null}function np(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var p=a.length-1;0<=p;p--){var y=a[p],j=y.instance,P=y.currentTarget;if(y=y.listener,j!==u&&c.isPropagationStopped())break e;tp(c,y,P),u=j}else for(p=0;p<a.length;p++){if(y=a[p],j=y.instance,P=y.currentTarget,y=y.listener,j!==u&&c.isPropagationStopped())break e;tp(c,y,P),u=j}}}if(un)throw t=Wn,un=!1,Wn=null,t}function ht(t,n){var o=n[lc];o===void 0&&(o=n[lc]=new Set);var a=t+"__bubble";o.has(a)||(rp(n,t,2,!1),o.add(a))}function tc(t,n,o){var a=0;n&&(a|=4),rp(o,t,a,n)}var ha="_reactListening"+Math.random().toString(36).slice(2);function gi(t){if(!t[ha]){t[ha]=!0,l.forEach(function(o){o!=="selectionchange"&&(Pg.has(o)||tc(o,!1,t),tc(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ha]||(n[ha]=!0,tc("selectionchange",!1,n))}}function rp(t,n,o,a){switch(ua(n)){case 1:var c=Wl;break;case 4:c=ca;break;default:c=ii}o=c.bind(null,n,o,t),c=void 0,!or||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function nc(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var p=a.tag;if(p===3||p===4){var y=a.stateNode.containerInfo;if(y===c||y.nodeType===8&&y.parentNode===c)break;if(p===4)for(p=a.return;p!==null;){var j=p.tag;if((j===3||j===4)&&(j=p.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;p=p.return}for(;y!==null;){if(p=Fs(y),p===null)return;if(j=p.tag,j===5||j===6){a=u=p;continue e}y=y.parentNode}}a=a.return}ee(function(){var P=u,X=ot(o),Z=[];e:{var Q=Zd.get(t);if(Q!==void 0){var ve=fo,je=t;switch(t){case"keypress":if(zs(o)===0)break e;case"keydown":case"keyup":ve=ug;break;case"focusin":je="focus",ve=as;break;case"focusout":je="blur",ve=as;break;case"beforeblur":case"afterblur":ve=as;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=De;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=dt;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=fg;break;case Yd:case Qd:case Xd:ve=Os;break;case Jd:ve=mg;break;case"scroll":ve=M;break;case"wheel":ve=xg;break;case"copy":case"cut":case"paste":ve=mo;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=Rd}var Ee=(n&4)!==0,It=!Ee&&t==="scroll",$=Ee?Q!==null?Q+"Capture":null:Q;Ee=[];for(var k=P,A;k!==null;){A=k;var se=A.stateNode;if(A.tag===5&&se!==null&&(A=se,$!==null&&(se=wr(k,$),se!=null&&Ee.push(xi(k,se,A)))),It)break;k=k.return}0<Ee.length&&(Q=new ve(Q,je,null,o,X),Z.push({event:Q,listeners:Ee}))}}if((n&7)===0){e:{if(Q=t==="mouseover"||t==="pointerover",ve=t==="mouseout"||t==="pointerout",Q&&o!==Hn&&(je=o.relatedTarget||o.fromElement)&&(Fs(je)||je[Dr]))break e;if((ve||Q)&&(Q=X.window===X?X:(Q=X.ownerDocument)?Q.defaultView||Q.parentWindow:window,ve?(je=o.relatedTarget||o.toElement,ve=P,je=je?Fs(je):null,je!==null&&(It=Zt(je),je!==It||je.tag!==5&&je.tag!==6)&&(je=null)):(ve=null,je=P),ve!==je)){if(Ee=De,se="onMouseLeave",$="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Ee=Rd,se="onPointerLeave",$="onPointerEnter",k="pointer"),It=ve==null?Q:wo(ve),A=je==null?Q:wo(je),Q=new Ee(se,k+"leave",ve,o,X),Q.target=It,Q.relatedTarget=A,se=null,Fs(X)===P&&(Ee=new Ee($,k+"enter",je,o,X),Ee.target=A,Ee.relatedTarget=It,se=Ee),It=se,ve&&je)t:{for(Ee=ve,$=je,k=0,A=Ee;A;A=bo(A))k++;for(A=0,se=$;se;se=bo(se))A++;for(;0<k-A;)Ee=bo(Ee),k--;for(;0<A-k;)$=bo($),A--;for(;k--;){if(Ee===$||$!==null&&Ee===$.alternate)break t;Ee=bo(Ee),$=bo($)}Ee=null}else Ee=null;ve!==null&&sp(Z,Q,ve,Ee,!1),je!==null&&It!==null&&sp(Z,It,je,Ee,!0)}}e:{if(Q=P?wo(P):window,ve=Q.nodeName&&Q.nodeName.toLowerCase(),ve==="select"||ve==="input"&&Q.type==="file")var _e=kg;else if(Ld(Q))if(Fd)_e=Cg;else{_e=Eg;var Oe=Ng}else(ve=Q.nodeName)&&ve.toLowerCase()==="input"&&(Q.type==="checkbox"||Q.type==="radio")&&(_e=_g);if(_e&&(_e=_e(t,P))){Od(Z,_e,o,X);break e}Oe&&Oe(t,Q,P),t==="focusout"&&(Oe=Q._wrapperState)&&Oe.controlled&&Q.type==="number"&&on(Q,"number",Q.value)}switch(Oe=P?wo(P):window,t){case"focusin":(Ld(Oe)||Oe.contentEditable==="true")&&(xo=Oe,Ql=P,hi=null);break;case"focusout":hi=Ql=xo=null;break;case"mousedown":Xl=!0;break;case"contextmenu":case"mouseup":case"dragend":Xl=!1,qd(Z,o,X);break;case"selectionchange":if(Rg)break;case"keydown":case"keyup":qd(Z,o,X)}var Fe;if(Gl)e:{switch(t){case"compositionstart":var He="onCompositionStart";break e;case"compositionend":He="onCompositionEnd";break e;case"compositionupdate":He="onCompositionUpdate";break e}He=void 0}else go?Md(t,o)&&(He="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(He="onCompositionStart");He&&(Ad&&o.locale!=="ko"&&(go||He!=="onCompositionStart"?He==="onCompositionEnd"&&go&&(Fe=li()):(ar=X,po="value"in ar?ar.value:ar.textContent,go=!0)),Oe=ma(P,He),0<Oe.length&&(He=new Id(He,t,null,o,X),Z.push({event:He,listeners:Oe}),Fe?He.data=Fe:(Fe=zd(o),Fe!==null&&(He.data=Fe)))),(Fe=bg?vg(t,o):wg(t,o))&&(P=ma(P,"onBeforeInput"),0<P.length&&(X=new Id("onBeforeInput","beforeinput",null,o,X),Z.push({event:X,listeners:P}),X.data=Fe))}np(Z,n)})}function xi(t,n,o){return{instance:t,listener:n,currentTarget:o}}function ma(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=wr(t,o),u!=null&&a.unshift(xi(t,u,c)),u=wr(t,n),u!=null&&a.push(xi(t,u,c))),t=t.return}return a}function bo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function sp(t,n,o,a,c){for(var u=n._reactName,p=[];o!==null&&o!==a;){var y=o,j=y.alternate,P=y.stateNode;if(j!==null&&j===a)break;y.tag===5&&P!==null&&(y=P,c?(j=wr(o,u),j!=null&&p.unshift(xi(o,j,y))):c||(j=wr(o,u),j!=null&&p.push(xi(o,j,y)))),o=o.return}p.length!==0&&t.push({event:n,listeners:p})}var Mg=/\r\n?/g,zg=/\u0000|\uFFFD/g;function op(t){return(typeof t=="string"?t:""+t).replace(Mg,`
`).replace(zg,"")}function ga(t,n,o){if(n=op(n),op(t)!==n&&o)throw Error(i(425))}function xa(){}var rc=null,sc=null;function oc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ic=typeof setTimeout=="function"?setTimeout:void 0,Lg=typeof clearTimeout=="function"?clearTimeout:void 0,ip=typeof Promise=="function"?Promise:void 0,Og=typeof queueMicrotask=="function"?queueMicrotask:typeof ip<"u"?function(t){return ip.resolve(null).then(t).catch(Fg)}:ic;function Fg(t){setTimeout(function(){throw t})}function ac(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),is(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);is(n)}function cs(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function ap(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var vo=Math.random().toString(36).slice(2),_r="__reactFiber$"+vo,yi="__reactProps$"+vo,Dr="__reactContainer$"+vo,lc="__reactEvents$"+vo,Dg="__reactListeners$"+vo,Bg="__reactHandles$"+vo;function Fs(t){var n=t[_r];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Dr]||o[_r]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=ap(t);t!==null;){if(o=t[_r])return o;t=ap(t)}return n}t=o,o=t.parentNode}return null}function bi(t){return t=t[_r]||t[Dr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function wo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function ya(t){return t[yi]||null}var cc=[],So=-1;function us(t){return{current:t}}function mt(t){0>So||(t.current=cc[So],cc[So]=null,So--)}function pt(t,n){So++,cc[So]=t.current,t.current=n}var ds={},tn=us(ds),jn=us(!1),Ds=ds;function jo(t,n){var o=t.type.contextTypes;if(!o)return ds;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function kn(t){return t=t.childContextTypes,t!=null}function ba(){mt(jn),mt(tn)}function lp(t,n,o){if(tn.current!==ds)throw Error(i(168));pt(tn,n),pt(jn,o)}function cp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,he(t)||"Unknown",c));return K({},o,a)}function va(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ds,Ds=tn.current,pt(tn,t),pt(jn,jn.current),!0}function up(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=cp(t,n,Ds),a.__reactInternalMemoizedMergedChildContext=t,mt(jn),mt(tn),pt(tn,t)):mt(jn),pt(jn,o)}var Br=null,wa=!1,uc=!1;function dp(t){Br===null?Br=[t]:Br.push(t)}function Hg(t){wa=!0,dp(t)}function ps(){if(!uc&&Br!==null){uc=!0;var t=0,n=ze;try{var o=Br;for(ze=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Br=null,wa=!1}catch(c){throw Br!==null&&(Br=Br.slice(t+1)),$s(vn,ps),c}finally{ze=n,uc=!1}}return null}var ko=[],No=0,Sa=null,ja=0,Gn=[],qn=0,Bs=null,Hr=1,Ur="";function Hs(t,n){ko[No++]=ja,ko[No++]=Sa,Sa=t,ja=n}function pp(t,n,o){Gn[qn++]=Hr,Gn[qn++]=Ur,Gn[qn++]=Bs,Bs=t;var a=Hr;t=Ur;var c=32-Nt(a)-1;a&=~(1<<c),o+=1;var u=32-Nt(n)+c;if(30<u){var p=c-c%5;u=(a&(1<<p)-1).toString(32),a>>=p,c-=p,Hr=1<<32-Nt(n)+c|o<<c|a,Ur=u+t}else Hr=1<<u|o<<c|a,Ur=t}function dc(t){t.return!==null&&(Hs(t,1),pp(t,1,0))}function pc(t){for(;t===Sa;)Sa=ko[--No],ko[No]=null,ja=ko[--No],ko[No]=null;for(;t===Bs;)Bs=Gn[--qn],Gn[qn]=null,Ur=Gn[--qn],Gn[qn]=null,Hr=Gn[--qn],Gn[qn]=null}var zn=null,Ln=null,yt=!1,ur=null;function fp(t,n){var o=Xn(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function hp(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,zn=t,Ln=cs(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,zn=t,Ln=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=Bs!==null?{id:Hr,overflow:Ur}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=Xn(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,zn=t,Ln=null,!0):!1;default:return!1}}function fc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function hc(t){if(yt){var n=Ln;if(n){var o=n;if(!hp(t,n)){if(fc(t))throw Error(i(418));n=cs(o.nextSibling);var a=zn;n&&hp(t,n)?fp(a,o):(t.flags=t.flags&-4097|2,yt=!1,zn=t)}}else{if(fc(t))throw Error(i(418));t.flags=t.flags&-4097|2,yt=!1,zn=t}}}function mp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;zn=t}function ka(t){if(t!==zn)return!1;if(!yt)return mp(t),yt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!oc(t.type,t.memoizedProps)),n&&(n=Ln)){if(fc(t))throw gp(),Error(i(418));for(;n;)fp(t,n),n=cs(n.nextSibling)}if(mp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Ln=cs(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Ln=null}}else Ln=zn?cs(t.stateNode.nextSibling):null;return!0}function gp(){for(var t=Ln;t;)t=cs(t.nextSibling)}function Eo(){Ln=zn=null,yt=!1}function mc(t){ur===null?ur=[t]:ur.push(t)}var Ug=ce.ReactCurrentBatchConfig;function vi(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(p){var y=c.refs;p===null?delete y[u]:y[u]=p},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function Na(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function xp(t){var n=t._init;return n(t._payload)}function yp(t){function n($,k){if(t){var A=$.deletions;A===null?($.deletions=[k],$.flags|=16):A.push(k)}}function o($,k){if(!t)return null;for(;k!==null;)n($,k),k=k.sibling;return null}function a($,k){for($=new Map;k!==null;)k.key!==null?$.set(k.key,k):$.set(k.index,k),k=k.sibling;return $}function c($,k){return $=vs($,k),$.index=0,$.sibling=null,$}function u($,k,A){return $.index=A,t?(A=$.alternate,A!==null?(A=A.index,A<k?($.flags|=2,k):A):($.flags|=2,k)):($.flags|=1048576,k)}function p($){return t&&$.alternate===null&&($.flags|=2),$}function y($,k,A,se){return k===null||k.tag!==6?(k=iu(A,$.mode,se),k.return=$,k):(k=c(k,A),k.return=$,k)}function j($,k,A,se){var _e=A.type;return _e===ne?X($,k,A.props.children,se,A.key):k!==null&&(k.elementType===_e||typeof _e=="object"&&_e!==null&&_e.$$typeof===Ce&&xp(_e)===k.type)?(se=c(k,A.props),se.ref=vi($,k,A),se.return=$,se):(se=Ya(A.type,A.key,A.props,null,$.mode,se),se.ref=vi($,k,A),se.return=$,se)}function P($,k,A,se){return k===null||k.tag!==4||k.stateNode.containerInfo!==A.containerInfo||k.stateNode.implementation!==A.implementation?(k=au(A,$.mode,se),k.return=$,k):(k=c(k,A.children||[]),k.return=$,k)}function X($,k,A,se,_e){return k===null||k.tag!==7?(k=Qs(A,$.mode,se,_e),k.return=$,k):(k=c(k,A),k.return=$,k)}function Z($,k,A){if(typeof k=="string"&&k!==""||typeof k=="number")return k=iu(""+k,$.mode,A),k.return=$,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case G:return A=Ya(k.type,k.key,k.props,null,$.mode,A),A.ref=vi($,null,k),A.return=$,A;case pe:return k=au(k,$.mode,A),k.return=$,k;case Ce:var se=k._init;return Z($,se(k._payload),A)}if(Xe(k)||B(k))return k=Qs(k,$.mode,A,null),k.return=$,k;Na($,k)}return null}function Q($,k,A,se){var _e=k!==null?k.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return _e!==null?null:y($,k,""+A,se);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case G:return A.key===_e?j($,k,A,se):null;case pe:return A.key===_e?P($,k,A,se):null;case Ce:return _e=A._init,Q($,k,_e(A._payload),se)}if(Xe(A)||B(A))return _e!==null?null:X($,k,A,se,null);Na($,A)}return null}function ve($,k,A,se,_e){if(typeof se=="string"&&se!==""||typeof se=="number")return $=$.get(A)||null,y(k,$,""+se,_e);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case G:return $=$.get(se.key===null?A:se.key)||null,j(k,$,se,_e);case pe:return $=$.get(se.key===null?A:se.key)||null,P(k,$,se,_e);case Ce:var Oe=se._init;return ve($,k,A,Oe(se._payload),_e)}if(Xe(se)||B(se))return $=$.get(A)||null,X(k,$,se,_e,null);Na(k,se)}return null}function je($,k,A,se){for(var _e=null,Oe=null,Fe=k,He=k=0,Gt=null;Fe!==null&&He<A.length;He++){Fe.index>He?(Gt=Fe,Fe=null):Gt=Fe.sibling;var Je=Q($,Fe,A[He],se);if(Je===null){Fe===null&&(Fe=Gt);break}t&&Fe&&Je.alternate===null&&n($,Fe),k=u(Je,k,He),Oe===null?_e=Je:Oe.sibling=Je,Oe=Je,Fe=Gt}if(He===A.length)return o($,Fe),yt&&Hs($,He),_e;if(Fe===null){for(;He<A.length;He++)Fe=Z($,A[He],se),Fe!==null&&(k=u(Fe,k,He),Oe===null?_e=Fe:Oe.sibling=Fe,Oe=Fe);return yt&&Hs($,He),_e}for(Fe=a($,Fe);He<A.length;He++)Gt=ve(Fe,$,He,A[He],se),Gt!==null&&(t&&Gt.alternate!==null&&Fe.delete(Gt.key===null?He:Gt.key),k=u(Gt,k,He),Oe===null?_e=Gt:Oe.sibling=Gt,Oe=Gt);return t&&Fe.forEach(function(ws){return n($,ws)}),yt&&Hs($,He),_e}function Ee($,k,A,se){var _e=B(A);if(typeof _e!="function")throw Error(i(150));if(A=_e.call(A),A==null)throw Error(i(151));for(var Oe=_e=null,Fe=k,He=k=0,Gt=null,Je=A.next();Fe!==null&&!Je.done;He++,Je=A.next()){Fe.index>He?(Gt=Fe,Fe=null):Gt=Fe.sibling;var ws=Q($,Fe,Je.value,se);if(ws===null){Fe===null&&(Fe=Gt);break}t&&Fe&&ws.alternate===null&&n($,Fe),k=u(ws,k,He),Oe===null?_e=ws:Oe.sibling=ws,Oe=ws,Fe=Gt}if(Je.done)return o($,Fe),yt&&Hs($,He),_e;if(Fe===null){for(;!Je.done;He++,Je=A.next())Je=Z($,Je.value,se),Je!==null&&(k=u(Je,k,He),Oe===null?_e=Je:Oe.sibling=Je,Oe=Je);return yt&&Hs($,He),_e}for(Fe=a($,Fe);!Je.done;He++,Je=A.next())Je=ve(Fe,$,He,Je.value,se),Je!==null&&(t&&Je.alternate!==null&&Fe.delete(Je.key===null?He:Je.key),k=u(Je,k,He),Oe===null?_e=Je:Oe.sibling=Je,Oe=Je);return t&&Fe.forEach(function(Sx){return n($,Sx)}),yt&&Hs($,He),_e}function It($,k,A,se){if(typeof A=="object"&&A!==null&&A.type===ne&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case G:e:{for(var _e=A.key,Oe=k;Oe!==null;){if(Oe.key===_e){if(_e=A.type,_e===ne){if(Oe.tag===7){o($,Oe.sibling),k=c(Oe,A.props.children),k.return=$,$=k;break e}}else if(Oe.elementType===_e||typeof _e=="object"&&_e!==null&&_e.$$typeof===Ce&&xp(_e)===Oe.type){o($,Oe.sibling),k=c(Oe,A.props),k.ref=vi($,Oe,A),k.return=$,$=k;break e}o($,Oe);break}else n($,Oe);Oe=Oe.sibling}A.type===ne?(k=Qs(A.props.children,$.mode,se,A.key),k.return=$,$=k):(se=Ya(A.type,A.key,A.props,null,$.mode,se),se.ref=vi($,k,A),se.return=$,$=se)}return p($);case pe:e:{for(Oe=A.key;k!==null;){if(k.key===Oe)if(k.tag===4&&k.stateNode.containerInfo===A.containerInfo&&k.stateNode.implementation===A.implementation){o($,k.sibling),k=c(k,A.children||[]),k.return=$,$=k;break e}else{o($,k);break}else n($,k);k=k.sibling}k=au(A,$.mode,se),k.return=$,$=k}return p($);case Ce:return Oe=A._init,It($,k,Oe(A._payload),se)}if(Xe(A))return je($,k,A,se);if(B(A))return Ee($,k,A,se);Na($,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,k!==null&&k.tag===6?(o($,k.sibling),k=c(k,A),k.return=$,$=k):(o($,k),k=iu(A,$.mode,se),k.return=$,$=k),p($)):o($,k)}return It}var _o=yp(!0),bp=yp(!1),Ea=us(null),_a=null,Co=null,gc=null;function xc(){gc=Co=_a=null}function yc(t){var n=Ea.current;mt(Ea),t._currentValue=n}function bc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function $o(t,n){_a=t,gc=Co=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Nn=!0),t.firstContext=null)}function Kn(t){var n=t._currentValue;if(gc!==t)if(t={context:t,memoizedValue:n,next:null},Co===null){if(_a===null)throw Error(i(308));Co=t,_a.dependencies={lanes:0,firstContext:t}}else Co=Co.next=t;return n}var Us=null;function vc(t){Us===null?Us=[t]:Us.push(t)}function vp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,vc(n)):(o.next=c.next,c.next=o),n.interleaved=o,Wr(t,a)}function Wr(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var fs=!1;function wc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function wp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Vr(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function hs(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Qe&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Wr(t,o)}return c=a.interleaved,c===null?(n.next=n,vc(a)):(n.next=c.next,c.next=n),a.interleaved=n,Wr(t,o)}function Ca(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Ue(t,o)}}function Sp(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=p:u=u.next=p,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function $a(t,n,o,a){var c=t.updateQueue;fs=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,y=c.shared.pending;if(y!==null){c.shared.pending=null;var j=y,P=j.next;j.next=null,p===null?u=P:p.next=P,p=j;var X=t.alternate;X!==null&&(X=X.updateQueue,y=X.lastBaseUpdate,y!==p&&(y===null?X.firstBaseUpdate=P:y.next=P,X.lastBaseUpdate=j))}if(u!==null){var Z=c.baseState;p=0,X=P=j=null,y=u;do{var Q=y.lane,ve=y.eventTime;if((a&Q)===Q){X!==null&&(X=X.next={eventTime:ve,lane:0,tag:y.tag,payload:y.payload,callback:y.callback,next:null});e:{var je=t,Ee=y;switch(Q=n,ve=o,Ee.tag){case 1:if(je=Ee.payload,typeof je=="function"){Z=je.call(ve,Z,Q);break e}Z=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ee.payload,Q=typeof je=="function"?je.call(ve,Z,Q):je,Q==null)break e;Z=K({},Z,Q);break e;case 2:fs=!0}}y.callback!==null&&y.lane!==0&&(t.flags|=64,Q=c.effects,Q===null?c.effects=[y]:Q.push(y))}else ve={eventTime:ve,lane:Q,tag:y.tag,payload:y.payload,callback:y.callback,next:null},X===null?(P=X=ve,j=Z):X=X.next=ve,p|=Q;if(y=y.next,y===null){if(y=c.shared.pending,y===null)break;Q=y,y=Q.next,Q.next=null,c.lastBaseUpdate=Q,c.shared.pending=null}}while(!0);if(X===null&&(j=Z),c.baseState=j,c.firstBaseUpdate=P,c.lastBaseUpdate=X,n=c.shared.interleaved,n!==null){c=n;do p|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Gs|=p,t.lanes=p,t.memoizedState=Z}}function jp(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var wi={},Cr=us(wi),Si=us(wi),ji=us(wi);function Ws(t){if(t===wi)throw Error(i(174));return t}function Sc(t,n){switch(pt(ji,n),pt(Si,t),pt(Cr,wi),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Dn(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Dn(n,t)}mt(Cr),pt(Cr,n)}function Io(){mt(Cr),mt(Si),mt(ji)}function kp(t){Ws(ji.current);var n=Ws(Cr.current),o=Dn(n,t.type);n!==o&&(pt(Si,t),pt(Cr,o))}function jc(t){Si.current===t&&(mt(Cr),mt(Si))}var bt=us(0);function Ia(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var kc=[];function Nc(){for(var t=0;t<kc.length;t++)kc[t]._workInProgressVersionPrimary=null;kc.length=0}var Ra=ce.ReactCurrentDispatcher,Ec=ce.ReactCurrentBatchConfig,Vs=0,vt=null,Dt=null,Wt=null,Aa=!1,ki=!1,Ni=0,Wg=0;function nn(){throw Error(i(321))}function _c(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!cr(t[o],n[o]))return!1;return!0}function Cc(t,n,o,a,c,u){if(Vs=u,vt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ra.current=t===null||t.memoizedState===null?Kg:Yg,t=o(a,c),ki){u=0;do{if(ki=!1,Ni=0,25<=u)throw Error(i(301));u+=1,Wt=Dt=null,n.updateQueue=null,Ra.current=Qg,t=o(a,c)}while(ki)}if(Ra.current=Ma,n=Dt!==null&&Dt.next!==null,Vs=0,Wt=Dt=vt=null,Aa=!1,n)throw Error(i(300));return t}function $c(){var t=Ni!==0;return Ni=0,t}function $r(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wt===null?vt.memoizedState=Wt=t:Wt=Wt.next=t,Wt}function Yn(){if(Dt===null){var t=vt.alternate;t=t!==null?t.memoizedState:null}else t=Dt.next;var n=Wt===null?vt.memoizedState:Wt.next;if(n!==null)Wt=n,Dt=t;else{if(t===null)throw Error(i(310));Dt=t,t={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},Wt===null?vt.memoizedState=Wt=t:Wt=Wt.next=t}return Wt}function Ei(t,n){return typeof n=="function"?n(t):n}function Ic(t){var n=Yn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Dt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var y=p=null,j=null,P=u;do{var X=P.lane;if((Vs&X)===X)j!==null&&(j=j.next={lane:0,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),a=P.hasEagerState?P.eagerState:t(a,P.action);else{var Z={lane:X,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null};j===null?(y=j=Z,p=a):j=j.next=Z,vt.lanes|=X,Gs|=X}P=P.next}while(P!==null&&P!==u);j===null?p=a:j.next=y,cr(a,n.memoizedState)||(Nn=!0),n.memoizedState=a,n.baseState=p,n.baseQueue=j,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,vt.lanes|=u,Gs|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function Rc(t){var n=Yn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do u=t(u,p.action),p=p.next;while(p!==c);cr(u,n.memoizedState)||(Nn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function Np(){}function Ep(t,n){var o=vt,a=Yn(),c=n(),u=!cr(a.memoizedState,c);if(u&&(a.memoizedState=c,Nn=!0),a=a.queue,Ac($p.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||Wt!==null&&Wt.memoizedState.tag&1){if(o.flags|=2048,_i(9,Cp.bind(null,o,a,c,n),void 0,null),Vt===null)throw Error(i(349));(Vs&30)!==0||_p(o,n,c)}return c}function _p(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=vt.updateQueue,n===null?(n={lastEffect:null,stores:null},vt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function Cp(t,n,o,a){n.value=o,n.getSnapshot=a,Ip(n)&&Rp(t)}function $p(t,n,o){return o(function(){Ip(n)&&Rp(t)})}function Ip(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!cr(t,o)}catch{return!0}}function Rp(t){var n=Wr(t,1);n!==null&&hr(n,t,1,-1)}function Ap(t){var n=$r();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ei,lastRenderedState:t},n.queue=t,t=t.dispatch=qg.bind(null,vt,t),[n.memoizedState,t]}function _i(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=vt.updateQueue,n===null?(n={lastEffect:null,stores:null},vt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function Tp(){return Yn().memoizedState}function Ta(t,n,o,a){var c=$r();vt.flags|=t,c.memoizedState=_i(1|n,o,void 0,a===void 0?null:a)}function Pa(t,n,o,a){var c=Yn();a=a===void 0?null:a;var u=void 0;if(Dt!==null){var p=Dt.memoizedState;if(u=p.destroy,a!==null&&_c(a,p.deps)){c.memoizedState=_i(n,o,u,a);return}}vt.flags|=t,c.memoizedState=_i(1|n,o,u,a)}function Pp(t,n){return Ta(8390656,8,t,n)}function Ac(t,n){return Pa(2048,8,t,n)}function Mp(t,n){return Pa(4,2,t,n)}function zp(t,n){return Pa(4,4,t,n)}function Lp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Op(t,n,o){return o=o!=null?o.concat([t]):null,Pa(4,4,Lp.bind(null,n,t),o)}function Tc(){}function Fp(t,n){var o=Yn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&_c(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Dp(t,n){var o=Yn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&_c(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Bp(t,n,o){return(Vs&21)===0?(t.baseState&&(t.baseState=!1,Nn=!0),t.memoizedState=o):(cr(o,n)||(o=Ne(),vt.lanes|=o,Gs|=o,t.baseState=!0),n)}function Vg(t,n){var o=ze;ze=o!==0&&4>o?o:4,t(!0);var a=Ec.transition;Ec.transition={};try{t(!1),n()}finally{ze=o,Ec.transition=a}}function Hp(){return Yn().memoizedState}function Gg(t,n,o){var a=ys(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Up(t))Wp(n,o);else if(o=vp(t,n,o,a),o!==null){var c=hn();hr(o,t,a,c),Vp(o,n,a)}}function qg(t,n,o){var a=ys(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Up(t))Wp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,y=u(p,o);if(c.hasEagerState=!0,c.eagerState=y,cr(y,p)){var j=n.interleaved;j===null?(c.next=c,vc(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}o=vp(t,n,c,a),o!==null&&(c=hn(),hr(o,t,a,c),Vp(o,n,a))}}function Up(t){var n=t.alternate;return t===vt||n!==null&&n===vt}function Wp(t,n){ki=Aa=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function Vp(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Ue(t,o)}}var Ma={readContext:Kn,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useInsertionEffect:nn,useLayoutEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useMutableSource:nn,useSyncExternalStore:nn,useId:nn,unstable_isNewReconciler:!1},Kg={readContext:Kn,useCallback:function(t,n){return $r().memoizedState=[t,n===void 0?null:n],t},useContext:Kn,useEffect:Pp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,Ta(4194308,4,Lp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return Ta(4194308,4,t,n)},useInsertionEffect:function(t,n){return Ta(4,2,t,n)},useMemo:function(t,n){var o=$r();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=$r();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Gg.bind(null,vt,t),[a.memoizedState,t]},useRef:function(t){var n=$r();return t={current:t},n.memoizedState=t},useState:Ap,useDebugValue:Tc,useDeferredValue:function(t){return $r().memoizedState=t},useTransition:function(){var t=Ap(!1),n=t[0];return t=Vg.bind(null,t[1]),$r().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=vt,c=$r();if(yt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Vt===null)throw Error(i(349));(Vs&30)!==0||_p(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,Pp($p.bind(null,a,u,t),[t]),a.flags|=2048,_i(9,Cp.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=$r(),n=Vt.identifierPrefix;if(yt){var o=Ur,a=Hr;o=(a&~(1<<32-Nt(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=Ni++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Wg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Yg={readContext:Kn,useCallback:Fp,useContext:Kn,useEffect:Ac,useImperativeHandle:Op,useInsertionEffect:Mp,useLayoutEffect:zp,useMemo:Dp,useReducer:Ic,useRef:Tp,useState:function(){return Ic(Ei)},useDebugValue:Tc,useDeferredValue:function(t){var n=Yn();return Bp(n,Dt.memoizedState,t)},useTransition:function(){var t=Ic(Ei)[0],n=Yn().memoizedState;return[t,n]},useMutableSource:Np,useSyncExternalStore:Ep,useId:Hp,unstable_isNewReconciler:!1},Qg={readContext:Kn,useCallback:Fp,useContext:Kn,useEffect:Ac,useImperativeHandle:Op,useInsertionEffect:Mp,useLayoutEffect:zp,useMemo:Dp,useReducer:Rc,useRef:Tp,useState:function(){return Rc(Ei)},useDebugValue:Tc,useDeferredValue:function(t){var n=Yn();return Dt===null?n.memoizedState=t:Bp(n,Dt.memoizedState,t)},useTransition:function(){var t=Rc(Ei)[0],n=Yn().memoizedState;return[t,n]},useMutableSource:Np,useSyncExternalStore:Ep,useId:Hp,unstable_isNewReconciler:!1};function dr(t,n){if(t&&t.defaultProps){n=K({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Pc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:K({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var za={isMounted:function(t){return(t=t._reactInternals)?Zt(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=hn(),c=ys(t),u=Vr(a,c);u.payload=n,o!=null&&(u.callback=o),n=hs(t,u,c),n!==null&&(hr(n,t,c,a),Ca(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=hn(),c=ys(t),u=Vr(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=hs(t,u,c),n!==null&&(hr(n,t,c,a),Ca(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=hn(),a=ys(t),c=Vr(o,a);c.tag=2,n!=null&&(c.callback=n),n=hs(t,c,a),n!==null&&(hr(n,t,a,o),Ca(n,t,a))}};function Gp(t,n,o,a,c,u,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,p):n.prototype&&n.prototype.isPureReactComponent?!fi(o,a)||!fi(c,u):!0}function qp(t,n,o){var a=!1,c=ds,u=n.contextType;return typeof u=="object"&&u!==null?u=Kn(u):(c=kn(n)?Ds:tn.current,a=n.contextTypes,u=(a=a!=null)?jo(t,c):ds),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=za,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Kp(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&za.enqueueReplaceState(n,n.state,null)}function Mc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},wc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Kn(u):(u=kn(n)?Ds:tn.current,c.context=jo(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Pc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&za.enqueueReplaceState(c,c.state,null),$a(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Ro(t,n){try{var o="",a=n;do o+=Me(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function zc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Lc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var Xg=typeof WeakMap=="function"?WeakMap:Map;function Yp(t,n,o){o=Vr(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Ua||(Ua=!0,Jc=a),Lc(t,n)},o}function Qp(t,n,o){o=Vr(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Lc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){Lc(t,n),typeof a!="function"&&(gs===null?gs=new Set([this]):gs.add(this));var p=n.stack;this.componentDidCatch(n.value,{componentStack:p!==null?p:""})}),o}function Xp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new Xg;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=dx.bind(null,t,n,o),n.then(t,t))}function Jp(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Zp(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Vr(-1,1),n.tag=2,hs(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var Jg=ce.ReactCurrentOwner,Nn=!1;function fn(t,n,o,a){n.child=t===null?bp(n,null,o,a):_o(n,t.child,o,a)}function ef(t,n,o,a,c){o=o.render;var u=n.ref;return $o(n,c),a=Cc(t,n,o,a,u,c),o=$c(),t!==null&&!Nn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Gr(t,n,c)):(yt&&o&&dc(n),n.flags|=1,fn(t,n,a,c),n.child)}function tf(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!ou(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,nf(t,n,u,a,c)):(t=Ya(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var p=u.memoizedProps;if(o=o.compare,o=o!==null?o:fi,o(p,a)&&t.ref===n.ref)return Gr(t,n,c)}return n.flags|=1,t=vs(u,a),t.ref=n.ref,t.return=n,n.child=t}function nf(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(fi(u,a)&&t.ref===n.ref)if(Nn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Nn=!0);else return n.lanes=t.lanes,Gr(t,n,c)}return Oc(t,n,o,a,c)}function rf(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},pt(To,On),On|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,pt(To,On),On|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,pt(To,On),On|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,pt(To,On),On|=a;return fn(t,n,c,o),n.child}function sf(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function Oc(t,n,o,a,c){var u=kn(o)?Ds:tn.current;return u=jo(n,u),$o(n,c),o=Cc(t,n,o,a,u,c),a=$c(),t!==null&&!Nn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Gr(t,n,c)):(yt&&a&&dc(n),n.flags|=1,fn(t,n,o,c),n.child)}function of(t,n,o,a,c){if(kn(o)){var u=!0;va(n)}else u=!1;if($o(n,c),n.stateNode===null)Oa(t,n),qp(n,o,a),Mc(n,o,a,c),a=!0;else if(t===null){var p=n.stateNode,y=n.memoizedProps;p.props=y;var j=p.context,P=o.contextType;typeof P=="object"&&P!==null?P=Kn(P):(P=kn(o)?Ds:tn.current,P=jo(n,P));var X=o.getDerivedStateFromProps,Z=typeof X=="function"||typeof p.getSnapshotBeforeUpdate=="function";Z||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(y!==a||j!==P)&&Kp(n,p,a,P),fs=!1;var Q=n.memoizedState;p.state=Q,$a(n,a,p,c),j=n.memoizedState,y!==a||Q!==j||jn.current||fs?(typeof X=="function"&&(Pc(n,o,X,a),j=n.memoizedState),(y=fs||Gp(n,o,y,a,Q,j,P))?(Z||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(n.flags|=4194308)):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),p.props=a,p.state=j,p.context=P,a=y):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{p=n.stateNode,wp(t,n),y=n.memoizedProps,P=n.type===n.elementType?y:dr(n.type,y),p.props=P,Z=n.pendingProps,Q=p.context,j=o.contextType,typeof j=="object"&&j!==null?j=Kn(j):(j=kn(o)?Ds:tn.current,j=jo(n,j));var ve=o.getDerivedStateFromProps;(X=typeof ve=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(y!==Z||Q!==j)&&Kp(n,p,a,j),fs=!1,Q=n.memoizedState,p.state=Q,$a(n,a,p,c);var je=n.memoizedState;y!==Z||Q!==je||jn.current||fs?(typeof ve=="function"&&(Pc(n,o,ve,a),je=n.memoizedState),(P=fs||Gp(n,o,P,a,Q,je,j)||!1)?(X||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,je,j),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,je,j)),typeof p.componentDidUpdate=="function"&&(n.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof p.componentDidUpdate!="function"||y===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=je),p.props=a,p.state=je,p.context=j,a=P):(typeof p.componentDidUpdate!="function"||y===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),a=!1)}return Fc(t,n,o,a,u,c)}function Fc(t,n,o,a,c,u){sf(t,n);var p=(n.flags&128)!==0;if(!a&&!p)return c&&up(n,o,!1),Gr(t,n,u);a=n.stateNode,Jg.current=n;var y=p&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&p?(n.child=_o(n,t.child,null,u),n.child=_o(n,null,y,u)):fn(t,n,y,u),n.memoizedState=a.state,c&&up(n,o,!0),n.child}function af(t){var n=t.stateNode;n.pendingContext?lp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&lp(t,n.context,!1),Sc(t,n.containerInfo)}function lf(t,n,o,a,c){return Eo(),mc(c),n.flags|=256,fn(t,n,o,a),n.child}var Dc={dehydrated:null,treeContext:null,retryLane:0};function Bc(t){return{baseLanes:t,cachePool:null,transitions:null}}function cf(t,n,o){var a=n.pendingProps,c=bt.current,u=!1,p=(n.flags&128)!==0,y;if((y=p)||(y=t!==null&&t.memoizedState===null?!1:(c&2)!==0),y?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),pt(bt,c&1),t===null)return hc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(p=a.children,t=a.fallback,u?(a=n.mode,u=n.child,p={mode:"hidden",children:p},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=Qa(p,a,0,null),t=Qs(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Bc(o),n.memoizedState=Dc,t):Hc(n,p));if(c=t.memoizedState,c!==null&&(y=c.dehydrated,y!==null))return Zg(t,n,p,a,y,c,o);if(u){u=a.fallback,p=n.mode,c=t.child,y=c.sibling;var j={mode:"hidden",children:a.children};return(p&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=vs(c,j),a.subtreeFlags=c.subtreeFlags&14680064),y!==null?u=vs(y,u):(u=Qs(u,p,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,p=t.child.memoizedState,p=p===null?Bc(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=t.childLanes&~o,n.memoizedState=Dc,a}return u=t.child,t=u.sibling,a=vs(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Hc(t,n){return n=Qa({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function La(t,n,o,a){return a!==null&&mc(a),_o(n,t.child,null,o),t=Hc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Zg(t,n,o,a,c,u,p){if(o)return n.flags&256?(n.flags&=-257,a=zc(Error(i(422))),La(t,n,p,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=Qa({mode:"visible",children:a.children},c,0,null),u=Qs(u,c,p,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&_o(n,t.child,null,p),n.child.memoizedState=Bc(p),n.memoizedState=Dc,u);if((n.mode&1)===0)return La(t,n,p,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var y=a.dgst;return a=y,u=Error(i(419)),a=zc(u,a,void 0),La(t,n,p,a)}if(y=(p&t.childLanes)!==0,Nn||y){if(a=Vt,a!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|p))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Wr(t,c),hr(a,t,c,-1))}return su(),a=zc(Error(i(421))),La(t,n,p,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=px.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Ln=cs(c.nextSibling),zn=n,yt=!0,ur=null,t!==null&&(Gn[qn++]=Hr,Gn[qn++]=Ur,Gn[qn++]=Bs,Hr=t.id,Ur=t.overflow,Bs=n),n=Hc(n,a.children),n.flags|=4096,n)}function uf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),bc(t.return,n,o)}function Uc(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function df(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(fn(t,n,a.children,o),a=bt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&uf(t,o,n);else if(t.tag===19)uf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(pt(bt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&Ia(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Uc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ia(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Uc(n,!0,o,null,u);break;case"together":Uc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Oa(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Gr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Gs|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=vs(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=vs(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function ex(t,n,o){switch(n.tag){case 3:af(n),Eo();break;case 5:kp(n);break;case 1:kn(n.type)&&va(n);break;case 4:Sc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;pt(Ea,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(pt(bt,bt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?cf(t,n,o):(pt(bt,bt.current&1),t=Gr(t,n,o),t!==null?t.sibling:null);pt(bt,bt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return df(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),pt(bt,bt.current),a)break;return null;case 22:case 23:return n.lanes=0,rf(t,n,o)}return Gr(t,n,o)}var pf,Wc,ff,hf;pf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Wc=function(){},ff=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Ws(Cr.current);var u=null;switch(o){case"input":c=Lt(t,c),a=Lt(t,a),u=[];break;case"select":c=K({},c,{value:void 0}),a=K({},a,{value:void 0}),u=[];break;case"textarea":c=Ut(t,c),a=Ut(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=xa)}rr(o,a);var p;o=null;for(P in c)if(!a.hasOwnProperty(P)&&c.hasOwnProperty(P)&&c[P]!=null)if(P==="style"){var y=c[P];for(p in y)y.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else P!=="dangerouslySetInnerHTML"&&P!=="children"&&P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&P!=="autoFocus"&&(d.hasOwnProperty(P)?u||(u=[]):(u=u||[]).push(P,null));for(P in a){var j=a[P];if(y=c!=null?c[P]:void 0,a.hasOwnProperty(P)&&j!==y&&(j!=null||y!=null))if(P==="style")if(y){for(p in y)!y.hasOwnProperty(p)||j&&j.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in j)j.hasOwnProperty(p)&&y[p]!==j[p]&&(o||(o={}),o[p]=j[p])}else o||(u||(u=[]),u.push(P,o)),o=j;else P==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,y=y?y.__html:void 0,j!=null&&y!==j&&(u=u||[]).push(P,j)):P==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(P,""+j):P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&(d.hasOwnProperty(P)?(j!=null&&P==="onScroll"&&ht("scroll",t),u||y===j||(u=[])):(u=u||[]).push(P,j))}o&&(u=u||[]).push("style",o);var P=u;(n.updateQueue=P)&&(n.flags|=4)}},hf=function(t,n,o,a){o!==a&&(n.flags|=4)};function Ci(t,n){if(!yt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function rn(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function tx(t,n,o){var a=n.pendingProps;switch(pc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(n),null;case 1:return kn(n.type)&&ba(),rn(n),null;case 3:return a=n.stateNode,Io(),mt(jn),mt(tn),Nc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ka(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ur!==null&&(tu(ur),ur=null))),Wc(t,n),rn(n),null;case 5:jc(n);var c=Ws(ji.current);if(o=n.type,t!==null&&n.stateNode!=null)ff(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return rn(n),null}if(t=Ws(Cr.current),ka(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[_r]=n,a[yi]=u,t=(n.mode&1)!==0,o){case"dialog":ht("cancel",a),ht("close",a);break;case"iframe":case"object":case"embed":ht("load",a);break;case"video":case"audio":for(c=0;c<mi.length;c++)ht(mi[c],a);break;case"source":ht("error",a);break;case"img":case"image":case"link":ht("error",a),ht("load",a);break;case"details":ht("toggle",a);break;case"input":ft(a,u),ht("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},ht("invalid",a);break;case"textarea":an(a,u),ht("invalid",a)}rr(o,u),c=null;for(var p in u)if(u.hasOwnProperty(p)){var y=u[p];p==="children"?typeof y=="string"?a.textContent!==y&&(u.suppressHydrationWarning!==!0&&ga(a.textContent,y,t),c=["children",y]):typeof y=="number"&&a.textContent!==""+y&&(u.suppressHydrationWarning!==!0&&ga(a.textContent,y,t),c=["children",""+y]):d.hasOwnProperty(p)&&y!=null&&p==="onScroll"&&ht("scroll",a)}switch(o){case"input":Be(a),it(a,u,!0);break;case"textarea":Be(a),$n(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=xa)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=xn(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(o,{is:a.is}):(t=p.createElement(o),o==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,o),t[_r]=n,t[yi]=a,pf(t,n,!1,!1),n.stateNode=t;e:{switch(p=vr(o,a),o){case"dialog":ht("cancel",t),ht("close",t),c=a;break;case"iframe":case"object":case"embed":ht("load",t),c=a;break;case"video":case"audio":for(c=0;c<mi.length;c++)ht(mi[c],t);c=a;break;case"source":ht("error",t),c=a;break;case"img":case"image":case"link":ht("error",t),ht("load",t),c=a;break;case"details":ht("toggle",t),c=a;break;case"input":ft(t,a),c=Lt(t,a),ht("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=K({},a,{value:void 0}),ht("invalid",t);break;case"textarea":an(t,a),c=Ut(t,a),ht("invalid",t);break;default:c=a}rr(o,c),y=c;for(u in y)if(y.hasOwnProperty(u)){var j=y[u];u==="style"?Bn(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&xt(t,j)):u==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&jt(t,j):typeof j=="number"&&jt(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&ht("scroll",t):j!=null&&I(t,u,j,p))}switch(o){case"input":Be(t),it(t,a,!1);break;case"textarea":Be(t),$n(t);break;case"option":a.value!=null&&t.setAttribute("value",""+we(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Rt(t,!!a.multiple,u,!1):a.defaultValue!=null&&Rt(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=xa)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return rn(n),null;case 6:if(t&&n.stateNode!=null)hf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Ws(ji.current),Ws(Cr.current),ka(n)){if(a=n.stateNode,o=n.memoizedProps,a[_r]=n,(u=a.nodeValue!==o)&&(t=zn,t!==null))switch(t.tag){case 3:ga(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ga(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[_r]=n,n.stateNode=a}return rn(n),null;case 13:if(mt(bt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(yt&&Ln!==null&&(n.mode&1)!==0&&(n.flags&128)===0)gp(),Eo(),n.flags|=98560,u=!1;else if(u=ka(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[_r]=n}else Eo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;rn(n),u=!1}else ur!==null&&(tu(ur),ur=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(bt.current&1)!==0?Bt===0&&(Bt=3):su())),n.updateQueue!==null&&(n.flags|=4),rn(n),null);case 4:return Io(),Wc(t,n),t===null&&gi(n.stateNode.containerInfo),rn(n),null;case 10:return yc(n.type._context),rn(n),null;case 17:return kn(n.type)&&ba(),rn(n),null;case 19:if(mt(bt),u=n.memoizedState,u===null)return rn(n),null;if(a=(n.flags&128)!==0,p=u.rendering,p===null)if(a)Ci(u,!1);else{if(Bt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(p=Ia(t),p!==null){for(n.flags|=128,Ci(u,!1),a=p.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return pt(bt,bt.current&1|2),n.child}t=t.sibling}u.tail!==null&&at()>Po&&(n.flags|=128,a=!0,Ci(u,!1),n.lanes=4194304)}else{if(!a)if(t=Ia(p),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),Ci(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!yt)return rn(n),null}else 2*at()-u.renderingStartTime>Po&&o!==1073741824&&(n.flags|=128,a=!0,Ci(u,!1),n.lanes=4194304);u.isBackwards?(p.sibling=n.child,n.child=p):(o=u.last,o!==null?o.sibling=p:n.child=p,u.last=p)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=at(),n.sibling=null,o=bt.current,pt(bt,a?o&1|2:o&1),n):(rn(n),null);case 22:case 23:return ru(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(On&1073741824)!==0&&(rn(n),n.subtreeFlags&6&&(n.flags|=8192)):rn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function nx(t,n){switch(pc(n),n.tag){case 1:return kn(n.type)&&ba(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Io(),mt(jn),mt(tn),Nc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return jc(n),null;case 13:if(mt(bt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Eo()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return mt(bt),null;case 4:return Io(),null;case 10:return yc(n.type._context),null;case 22:case 23:return ru(),null;case 24:return null;default:return null}}var Fa=!1,sn=!1,rx=typeof WeakSet=="function"?WeakSet:Set,Se=null;function Ao(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){Et(t,n,a)}else o.current=null}function Vc(t,n,o){try{o()}catch(a){Et(t,n,a)}}var mf=!1;function sx(t,n){if(rc=Ps,t=Gd(),Yl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var p=0,y=-1,j=-1,P=0,X=0,Z=t,Q=null;t:for(;;){for(var ve;Z!==o||c!==0&&Z.nodeType!==3||(y=p+c),Z!==u||a!==0&&Z.nodeType!==3||(j=p+a),Z.nodeType===3&&(p+=Z.nodeValue.length),(ve=Z.firstChild)!==null;)Q=Z,Z=ve;for(;;){if(Z===t)break t;if(Q===o&&++P===c&&(y=p),Q===u&&++X===a&&(j=p),(ve=Z.nextSibling)!==null)break;Z=Q,Q=Z.parentNode}Z=ve}o=y===-1||j===-1?null:{start:y,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(sc={focusedElem:t,selectionRange:o},Ps=!1,Se=n;Se!==null;)if(n=Se,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Se=t;else for(;Se!==null;){n=Se;try{var je=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ee=je.memoizedProps,It=je.memoizedState,$=n.stateNode,k=$.getSnapshotBeforeUpdate(n.elementType===n.type?Ee:dr(n.type,Ee),It);$.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var A=n.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(se){Et(n,n.return,se)}if(t=n.sibling,t!==null){t.return=n.return,Se=t;break}Se=n.return}return je=mf,mf=!1,je}function $i(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Vc(n,o,u)}c=c.next}while(c!==a)}}function Da(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Gc(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function gf(t){var n=t.alternate;n!==null&&(t.alternate=null,gf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[_r],delete n[yi],delete n[lc],delete n[Dg],delete n[Bg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function xf(t){return t.tag===5||t.tag===3||t.tag===4}function yf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||xf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=xa));else if(a!==4&&(t=t.child,t!==null))for(qc(t,n,o),t=t.sibling;t!==null;)qc(t,n,o),t=t.sibling}function Kc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Kc(t,n,o),t=t.sibling;t!==null;)Kc(t,n,o),t=t.sibling}var Qt=null,pr=!1;function ms(t,n,o){for(o=o.child;o!==null;)bf(t,n,o),o=o.sibling}function bf(t,n,o){if(dn&&typeof dn.onCommitFiberUnmount=="function")try{dn.onCommitFiberUnmount(Ct,o)}catch{}switch(o.tag){case 5:sn||Ao(o,n);case 6:var a=Qt,c=pr;Qt=null,ms(t,n,o),Qt=a,pr=c,Qt!==null&&(pr?(t=Qt,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Qt.removeChild(o.stateNode));break;case 18:Qt!==null&&(pr?(t=Qt,o=o.stateNode,t.nodeType===8?ac(t.parentNode,o):t.nodeType===1&&ac(t,o),is(t)):ac(Qt,o.stateNode));break;case 4:a=Qt,c=pr,Qt=o.stateNode.containerInfo,pr=!0,ms(t,n,o),Qt=a,pr=c;break;case 0:case 11:case 14:case 15:if(!sn&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Vc(o,n,p),c=c.next}while(c!==a)}ms(t,n,o);break;case 1:if(!sn&&(Ao(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(y){Et(o,n,y)}ms(t,n,o);break;case 21:ms(t,n,o);break;case 22:o.mode&1?(sn=(a=sn)||o.memoizedState!==null,ms(t,n,o),sn=a):ms(t,n,o);break;default:ms(t,n,o)}}function vf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new rx),n.forEach(function(a){var c=fx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function fr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,p=n,y=p;e:for(;y!==null;){switch(y.tag){case 5:Qt=y.stateNode,pr=!1;break e;case 3:Qt=y.stateNode.containerInfo,pr=!0;break e;case 4:Qt=y.stateNode.containerInfo,pr=!0;break e}y=y.return}if(Qt===null)throw Error(i(160));bf(u,p,c),Qt=null,pr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(P){Et(c,n,P)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)wf(n,t),n=n.sibling}function wf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(fr(n,t),Ir(t),a&4){try{$i(3,t,t.return),Da(3,t)}catch(Ee){Et(t,t.return,Ee)}try{$i(5,t,t.return)}catch(Ee){Et(t,t.return,Ee)}}break;case 1:fr(n,t),Ir(t),a&512&&o!==null&&Ao(o,o.return);break;case 5:if(fr(n,t),Ir(t),a&512&&o!==null&&Ao(o,o.return),t.flags&32){var c=t.stateNode;try{jt(c,"")}catch(Ee){Et(t,t.return,Ee)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,p=o!==null?o.memoizedProps:u,y=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{y==="input"&&u.type==="radio"&&u.name!=null&&Ot(c,u),vr(y,p);var P=vr(y,u);for(p=0;p<j.length;p+=2){var X=j[p],Z=j[p+1];X==="style"?Bn(c,Z):X==="dangerouslySetInnerHTML"?xt(c,Z):X==="children"?jt(c,Z):I(c,X,Z,P)}switch(y){case"input":tr(c,u);break;case"textarea":St(c,u);break;case"select":var Q=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var ve=u.value;ve!=null?Rt(c,!!u.multiple,ve,!1):Q!==!!u.multiple&&(u.defaultValue!=null?Rt(c,!!u.multiple,u.defaultValue,!0):Rt(c,!!u.multiple,u.multiple?[]:"",!1))}c[yi]=u}catch(Ee){Et(t,t.return,Ee)}}break;case 6:if(fr(n,t),Ir(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ee){Et(t,t.return,Ee)}}break;case 3:if(fr(n,t),Ir(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{is(n.containerInfo)}catch(Ee){Et(t,t.return,Ee)}break;case 4:fr(n,t),Ir(t);break;case 13:fr(n,t),Ir(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Xc=at())),a&4&&vf(t);break;case 22:if(X=o!==null&&o.memoizedState!==null,t.mode&1?(sn=(P=sn)||X,fr(n,t),sn=P):fr(n,t),Ir(t),a&8192){if(P=t.memoizedState!==null,(t.stateNode.isHidden=P)&&!X&&(t.mode&1)!==0)for(Se=t,X=t.child;X!==null;){for(Z=Se=X;Se!==null;){switch(Q=Se,ve=Q.child,Q.tag){case 0:case 11:case 14:case 15:$i(4,Q,Q.return);break;case 1:Ao(Q,Q.return);var je=Q.stateNode;if(typeof je.componentWillUnmount=="function"){a=Q,o=Q.return;try{n=a,je.props=n.memoizedProps,je.state=n.memoizedState,je.componentWillUnmount()}catch(Ee){Et(a,o,Ee)}}break;case 5:Ao(Q,Q.return);break;case 22:if(Q.memoizedState!==null){kf(Z);continue}}ve!==null?(ve.return=Q,Se=ve):kf(Z)}X=X.sibling}e:for(X=null,Z=t;;){if(Z.tag===5){if(X===null){X=Z;try{c=Z.stateNode,P?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(y=Z.stateNode,j=Z.memoizedProps.style,p=j!=null&&j.hasOwnProperty("display")?j.display:null,y.style.display=In("display",p))}catch(Ee){Et(t,t.return,Ee)}}}else if(Z.tag===6){if(X===null)try{Z.stateNode.nodeValue=P?"":Z.memoizedProps}catch(Ee){Et(t,t.return,Ee)}}else if((Z.tag!==22&&Z.tag!==23||Z.memoizedState===null||Z===t)&&Z.child!==null){Z.child.return=Z,Z=Z.child;continue}if(Z===t)break e;for(;Z.sibling===null;){if(Z.return===null||Z.return===t)break e;X===Z&&(X=null),Z=Z.return}X===Z&&(X=null),Z.sibling.return=Z.return,Z=Z.sibling}}break;case 19:fr(n,t),Ir(t),a&4&&vf(t);break;case 21:break;default:fr(n,t),Ir(t)}}function Ir(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(xf(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(jt(c,""),a.flags&=-33);var u=yf(t);Kc(t,u,c);break;case 3:case 4:var p=a.stateNode.containerInfo,y=yf(t);qc(t,y,p);break;default:throw Error(i(161))}}catch(j){Et(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function ox(t,n,o){Se=t,Sf(t)}function Sf(t,n,o){for(var a=(t.mode&1)!==0;Se!==null;){var c=Se,u=c.child;if(c.tag===22&&a){var p=c.memoizedState!==null||Fa;if(!p){var y=c.alternate,j=y!==null&&y.memoizedState!==null||sn;y=Fa;var P=sn;if(Fa=p,(sn=j)&&!P)for(Se=c;Se!==null;)p=Se,j=p.child,p.tag===22&&p.memoizedState!==null?Nf(c):j!==null?(j.return=p,Se=j):Nf(c);for(;u!==null;)Se=u,Sf(u),u=u.sibling;Se=c,Fa=y,sn=P}jf(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,Se=u):jf(t)}}function jf(t){for(;Se!==null;){var n=Se;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:sn||Da(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!sn)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:dr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&jp(n,u,a);break;case 3:var p=n.updateQueue;if(p!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}jp(n,p,o)}break;case 5:var y=n.stateNode;if(o===null&&n.flags&4){o=y;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var P=n.alternate;if(P!==null){var X=P.memoizedState;if(X!==null){var Z=X.dehydrated;Z!==null&&is(Z)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}sn||n.flags&512&&Gc(n)}catch(Q){Et(n,n.return,Q)}}if(n===t){Se=null;break}if(o=n.sibling,o!==null){o.return=n.return,Se=o;break}Se=n.return}}function kf(t){for(;Se!==null;){var n=Se;if(n===t){Se=null;break}var o=n.sibling;if(o!==null){o.return=n.return,Se=o;break}Se=n.return}}function Nf(t){for(;Se!==null;){var n=Se;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Da(4,n)}catch(j){Et(n,o,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){Et(n,c,j)}}var u=n.return;try{Gc(n)}catch(j){Et(n,u,j)}break;case 5:var p=n.return;try{Gc(n)}catch(j){Et(n,p,j)}}}catch(j){Et(n,n.return,j)}if(n===t){Se=null;break}var y=n.sibling;if(y!==null){y.return=n.return,Se=y;break}Se=n.return}}var ix=Math.ceil,Ba=ce.ReactCurrentDispatcher,Yc=ce.ReactCurrentOwner,Qn=ce.ReactCurrentBatchConfig,Qe=0,Vt=null,Pt=null,Xt=0,On=0,To=us(0),Bt=0,Ii=null,Gs=0,Ha=0,Qc=0,Ri=null,En=null,Xc=0,Po=1/0,qr=null,Ua=!1,Jc=null,gs=null,Wa=!1,xs=null,Va=0,Ai=0,Zc=null,Ga=-1,qa=0;function hn(){return(Qe&6)!==0?at():Ga!==-1?Ga:Ga=at()}function ys(t){return(t.mode&1)===0?1:(Qe&2)!==0&&Xt!==0?Xt&-Xt:Ug.transition!==null?(qa===0&&(qa=Ne()),qa):(t=ze,t!==0||(t=window.event,t=t===void 0?16:ua(t.type)),t)}function hr(t,n,o,a){if(50<Ai)throw Ai=0,Zc=null,Error(i(185));Ze(t,o,a),((Qe&2)===0||t!==Vt)&&(t===Vt&&((Qe&2)===0&&(Ha|=o),Bt===4&&bs(t,Xt)),_n(t,a),o===1&&Qe===0&&(n.mode&1)===0&&(Po=at()+500,wa&&ps()))}function _n(t,n){var o=t.callbackNode;Y(t,n);var a=Nr(t,t===Vt?Xt:0);if(a===0)o!==null&&bn(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&bn(o),n===1)t.tag===0?Hg(_f.bind(null,t)):dp(_f.bind(null,t)),Og(function(){(Qe&6)===0&&ps()}),o=null;else{switch(Ke(a)){case 1:o=vn;break;case 4:o=Vn;break;case 16:o=rs;break;case 536870912:o=rt;break;default:o=rs}o=Mf(o,Ef.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function Ef(t,n){if(Ga=-1,qa=0,(Qe&6)!==0)throw Error(i(327));var o=t.callbackNode;if(Mo()&&t.callbackNode!==o)return null;var a=Nr(t,t===Vt?Xt:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Ka(t,a);else{n=a;var c=Qe;Qe|=2;var u=$f();(Vt!==t||Xt!==n)&&(qr=null,Po=at()+500,Ks(t,n));do try{cx();break}catch(y){Cf(t,y)}while(!0);xc(),Ba.current=u,Qe=c,Pt!==null?n=0:(Vt=null,Xt=0,n=Bt)}if(n!==0){if(n===2&&(c=ye(t),c!==0&&(a=c,n=eu(t,c))),n===1)throw o=Ii,Ks(t,0),bs(t,a),_n(t,at()),o;if(n===6)bs(t,a);else{if(c=t.current.alternate,(a&30)===0&&!ax(c)&&(n=Ka(t,a),n===2&&(u=ye(t),u!==0&&(a=u,n=eu(t,u))),n===1))throw o=Ii,Ks(t,0),bs(t,a),_n(t,at()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Ys(t,En,qr);break;case 3:if(bs(t,a),(a&130023424)===a&&(n=Xc+500-at(),10<n)){if(Nr(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){hn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=ic(Ys.bind(null,t,En,qr),n);break}Ys(t,En,qr);break;case 4:if(bs(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var p=31-Nt(a);u=1<<p,p=n[p],p>c&&(c=p),a&=~u}if(a=c,a=at()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*ix(a/1960))-a,10<a){t.timeoutHandle=ic(Ys.bind(null,t,En,qr),a);break}Ys(t,En,qr);break;case 5:Ys(t,En,qr);break;default:throw Error(i(329))}}}return _n(t,at()),t.callbackNode===o?Ef.bind(null,t):null}function eu(t,n){var o=Ri;return t.current.memoizedState.isDehydrated&&(Ks(t,n).flags|=256),t=Ka(t,n),t!==2&&(n=En,En=o,n!==null&&tu(n)),t}function tu(t){En===null?En=t:En.push.apply(En,t)}function ax(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!cr(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function bs(t,n){for(n&=~Qc,n&=~Ha,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-Nt(n),a=1<<o;t[o]=-1,n&=~a}}function _f(t){if((Qe&6)!==0)throw Error(i(327));Mo();var n=Nr(t,0);if((n&1)===0)return _n(t,at()),null;var o=Ka(t,n);if(t.tag!==0&&o===2){var a=ye(t);a!==0&&(n=a,o=eu(t,a))}if(o===1)throw o=Ii,Ks(t,0),bs(t,n),_n(t,at()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Ys(t,En,qr),_n(t,at()),null}function nu(t,n){var o=Qe;Qe|=1;try{return t(n)}finally{Qe=o,Qe===0&&(Po=at()+500,wa&&ps())}}function qs(t){xs!==null&&xs.tag===0&&(Qe&6)===0&&Mo();var n=Qe;Qe|=1;var o=Qn.transition,a=ze;try{if(Qn.transition=null,ze=1,t)return t()}finally{ze=a,Qn.transition=o,Qe=n,(Qe&6)===0&&ps()}}function ru(){On=To.current,mt(To)}function Ks(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Lg(o)),Pt!==null)for(o=Pt.return;o!==null;){var a=o;switch(pc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&ba();break;case 3:Io(),mt(jn),mt(tn),Nc();break;case 5:jc(a);break;case 4:Io();break;case 13:mt(bt);break;case 19:mt(bt);break;case 10:yc(a.type._context);break;case 22:case 23:ru()}o=o.return}if(Vt=t,Pt=t=vs(t.current,null),Xt=On=n,Bt=0,Ii=null,Qc=Ha=Gs=0,En=Ri=null,Us!==null){for(n=0;n<Us.length;n++)if(o=Us[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var p=u.next;u.next=c,a.next=p}o.pending=a}Us=null}return t}function Cf(t,n){do{var o=Pt;try{if(xc(),Ra.current=Ma,Aa){for(var a=vt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Aa=!1}if(Vs=0,Wt=Dt=vt=null,ki=!1,Ni=0,Yc.current=null,o===null||o.return===null){Bt=1,Ii=n,Pt=null;break}e:{var u=t,p=o.return,y=o,j=n;if(n=Xt,y.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var P=j,X=y,Z=X.tag;if((X.mode&1)===0&&(Z===0||Z===11||Z===15)){var Q=X.alternate;Q?(X.updateQueue=Q.updateQueue,X.memoizedState=Q.memoizedState,X.lanes=Q.lanes):(X.updateQueue=null,X.memoizedState=null)}var ve=Jp(p);if(ve!==null){ve.flags&=-257,Zp(ve,p,y,u,n),ve.mode&1&&Xp(u,P,n),n=ve,j=P;var je=n.updateQueue;if(je===null){var Ee=new Set;Ee.add(j),n.updateQueue=Ee}else je.add(j);break e}else{if((n&1)===0){Xp(u,P,n),su();break e}j=Error(i(426))}}else if(yt&&y.mode&1){var It=Jp(p);if(It!==null){(It.flags&65536)===0&&(It.flags|=256),Zp(It,p,y,u,n),mc(Ro(j,y));break e}}u=j=Ro(j,y),Bt!==4&&(Bt=2),Ri===null?Ri=[u]:Ri.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=Yp(u,j,n);Sp(u,$);break e;case 1:y=j;var k=u.type,A=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(gs===null||!gs.has(A)))){u.flags|=65536,n&=-n,u.lanes|=n;var se=Qp(u,y,n);Sp(u,se);break e}}u=u.return}while(u!==null)}Rf(o)}catch(_e){n=_e,Pt===o&&o!==null&&(Pt=o=o.return);continue}break}while(!0)}function $f(){var t=Ba.current;return Ba.current=Ma,t===null?Ma:t}function su(){(Bt===0||Bt===3||Bt===2)&&(Bt=4),Vt===null||(Gs&268435455)===0&&(Ha&268435455)===0||bs(Vt,Xt)}function Ka(t,n){var o=Qe;Qe|=2;var a=$f();(Vt!==t||Xt!==n)&&(qr=null,Ks(t,n));do try{lx();break}catch(c){Cf(t,c)}while(!0);if(xc(),Qe=o,Ba.current=a,Pt!==null)throw Error(i(261));return Vt=null,Xt=0,Bt}function lx(){for(;Pt!==null;)If(Pt)}function cx(){for(;Pt!==null&&!io();)If(Pt)}function If(t){var n=Pf(t.alternate,t,On);t.memoizedProps=t.pendingProps,n===null?Rf(t):Pt=n,Yc.current=null}function Rf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=tx(o,n,On),o!==null){Pt=o;return}}else{if(o=nx(o,n),o!==null){o.flags&=32767,Pt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Bt=6,Pt=null;return}}if(n=n.sibling,n!==null){Pt=n;return}Pt=n=t}while(n!==null);Bt===0&&(Bt=5)}function Ys(t,n,o){var a=ze,c=Qn.transition;try{Qn.transition=null,ze=1,ux(t,n,o,a)}finally{Qn.transition=c,ze=a}return null}function ux(t,n,o,a){do Mo();while(xs!==null);if((Qe&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(Tt(t,u),t===Vt&&(Pt=Vt=null,Xt=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Wa||(Wa=!0,Mf(rs,function(){return Mo(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Qn.transition,Qn.transition=null;var p=ze;ze=1;var y=Qe;Qe|=4,Yc.current=null,sx(t,o),wf(o,t),Ig(sc),Ps=!!rc,sc=rc=null,t.current=o,ox(o),Sr(),Qe=y,ze=p,Qn.transition=u}else t.current=o;if(Wa&&(Wa=!1,xs=t,Va=c),u=t.pendingLanes,u===0&&(gs=null),Te(o.stateNode),_n(t,at()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Ua)throw Ua=!1,t=Jc,Jc=null,t;return(Va&1)!==0&&t.tag!==0&&Mo(),u=t.pendingLanes,(u&1)!==0?t===Zc?Ai++:(Ai=0,Zc=t):Ai=0,ps(),null}function Mo(){if(xs!==null){var t=Ke(Va),n=Qn.transition,o=ze;try{if(Qn.transition=null,ze=16>t?16:t,xs===null)var a=!1;else{if(t=xs,xs=null,Va=0,(Qe&6)!==0)throw Error(i(331));var c=Qe;for(Qe|=4,Se=t.current;Se!==null;){var u=Se,p=u.child;if((Se.flags&16)!==0){var y=u.deletions;if(y!==null){for(var j=0;j<y.length;j++){var P=y[j];for(Se=P;Se!==null;){var X=Se;switch(X.tag){case 0:case 11:case 15:$i(8,X,u)}var Z=X.child;if(Z!==null)Z.return=X,Se=Z;else for(;Se!==null;){X=Se;var Q=X.sibling,ve=X.return;if(gf(X),X===P){Se=null;break}if(Q!==null){Q.return=ve,Se=Q;break}Se=ve}}}var je=u.alternate;if(je!==null){var Ee=je.child;if(Ee!==null){je.child=null;do{var It=Ee.sibling;Ee.sibling=null,Ee=It}while(Ee!==null)}}Se=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,Se=p;else e:for(;Se!==null;){if(u=Se,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:$i(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,Se=$;break e}Se=u.return}}var k=t.current;for(Se=k;Se!==null;){p=Se;var A=p.child;if((p.subtreeFlags&2064)!==0&&A!==null)A.return=p,Se=A;else e:for(p=k;Se!==null;){if(y=Se,(y.flags&2048)!==0)try{switch(y.tag){case 0:case 11:case 15:Da(9,y)}}catch(_e){Et(y,y.return,_e)}if(y===p){Se=null;break e}var se=y.sibling;if(se!==null){se.return=y.return,Se=se;break e}Se=y.return}}if(Qe=c,ps(),dn&&typeof dn.onPostCommitFiberRoot=="function")try{dn.onPostCommitFiberRoot(Ct,t)}catch{}a=!0}return a}finally{ze=o,Qn.transition=n}}return!1}function Af(t,n,o){n=Ro(o,n),n=Yp(t,n,1),t=hs(t,n,1),n=hn(),t!==null&&(Ze(t,1,n),_n(t,n))}function Et(t,n,o){if(t.tag===3)Af(t,t,o);else for(;n!==null;){if(n.tag===3){Af(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(gs===null||!gs.has(a))){t=Ro(o,t),t=Qp(n,t,1),n=hs(n,t,1),t=hn(),n!==null&&(Ze(n,1,t),_n(n,t));break}}n=n.return}}function dx(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=hn(),t.pingedLanes|=t.suspendedLanes&o,Vt===t&&(Xt&o)===o&&(Bt===4||Bt===3&&(Xt&130023424)===Xt&&500>at()-Xc?Ks(t,0):Qc|=o),_n(t,n)}function Tf(t,n){n===0&&((t.mode&1)===0?n=1:(n=kr,kr<<=1,(kr&130023424)===0&&(kr=4194304)));var o=hn();t=Wr(t,n),t!==null&&(Ze(t,n,o),_n(t,o))}function px(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),Tf(t,o)}function fx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Tf(t,o)}var Pf;Pf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||jn.current)Nn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return Nn=!1,ex(t,n,o);Nn=(t.flags&131072)!==0}else Nn=!1,yt&&(n.flags&1048576)!==0&&pp(n,ja,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Oa(t,n),t=n.pendingProps;var c=jo(n,tn.current);$o(n,o),c=Cc(null,n,a,t,c,o);var u=$c();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,kn(a)?(u=!0,va(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,wc(n),c.updater=za,n.stateNode=c,c._reactInternals=n,Mc(n,a,t,o),n=Fc(null,n,a,!0,u,o)):(n.tag=0,yt&&u&&dc(n),fn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Oa(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=mx(a),t=dr(a,t),c){case 0:n=Oc(null,n,a,t,o);break e;case 1:n=of(null,n,a,t,o);break e;case 11:n=ef(null,n,a,t,o);break e;case 14:n=tf(null,n,a,dr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:dr(a,c),Oc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:dr(a,c),of(t,n,a,c,o);case 3:e:{if(af(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,wp(t,n),$a(n,a,null,o);var p=n.memoizedState;if(a=p.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Ro(Error(i(423)),n),n=lf(t,n,a,o,c);break e}else if(a!==c){c=Ro(Error(i(424)),n),n=lf(t,n,a,o,c);break e}else for(Ln=cs(n.stateNode.containerInfo.firstChild),zn=n,yt=!0,ur=null,o=bp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Eo(),a===c){n=Gr(t,n,o);break e}fn(t,n,a,o)}n=n.child}return n;case 5:return kp(n),t===null&&hc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,p=c.children,oc(a,c)?p=null:u!==null&&oc(a,u)&&(n.flags|=32),sf(t,n),fn(t,n,p,o),n.child;case 6:return t===null&&hc(n),null;case 13:return cf(t,n,o);case 4:return Sc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=_o(n,null,a,o):fn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:dr(a,c),ef(t,n,a,c,o);case 7:return fn(t,n,n.pendingProps,o),n.child;case 8:return fn(t,n,n.pendingProps.children,o),n.child;case 12:return fn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,p=c.value,pt(Ea,a._currentValue),a._currentValue=p,u!==null)if(cr(u.value,p)){if(u.children===c.children&&!jn.current){n=Gr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var y=u.dependencies;if(y!==null){p=u.child;for(var j=y.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=Vr(-1,o&-o),j.tag=2;var P=u.updateQueue;if(P!==null){P=P.shared;var X=P.pending;X===null?j.next=j:(j.next=X.next,X.next=j),P.pending=j}}u.lanes|=o,j=u.alternate,j!==null&&(j.lanes|=o),bc(u.return,o,n),y.lanes|=o;break}j=j.next}}else if(u.tag===10)p=u.type===n.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(i(341));p.lanes|=o,y=p.alternate,y!==null&&(y.lanes|=o),bc(p,o,n),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===n){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}fn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,$o(n,o),c=Kn(c),a=a(c),n.flags|=1,fn(t,n,a,o),n.child;case 14:return a=n.type,c=dr(a,n.pendingProps),c=dr(a.type,c),tf(t,n,a,c,o);case 15:return nf(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:dr(a,c),Oa(t,n),n.tag=1,kn(a)?(t=!0,va(n)):t=!1,$o(n,o),qp(n,a,c),Mc(n,a,c,o),Fc(null,n,a,!0,t,o);case 19:return df(t,n,o);case 22:return rf(t,n,o)}throw Error(i(156,n.tag))};function Mf(t,n){return $s(t,n)}function hx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(t,n,o,a){return new hx(t,n,o,a)}function ou(t){return t=t.prototype,!(!t||!t.isReactComponent)}function mx(t){if(typeof t=="function")return ou(t)?1:0;if(t!=null){if(t=t.$$typeof,t===xe)return 11;if(t===Pe)return 14}return 2}function vs(t,n){var o=t.alternate;return o===null?(o=Xn(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Ya(t,n,o,a,c,u){var p=2;if(a=t,typeof t=="function")ou(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case ne:return Qs(o.children,c,u,n);case oe:p=8,c|=8;break;case g:return t=Xn(12,o,n,c|2),t.elementType=g,t.lanes=u,t;case W:return t=Xn(13,o,n,c),t.elementType=W,t.lanes=u,t;case ie:return t=Xn(19,o,n,c),t.elementType=ie,t.lanes=u,t;case ke:return Qa(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ge:p=10;break e;case $e:p=9;break e;case xe:p=11;break e;case Pe:p=14;break e;case Ce:p=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=Xn(p,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function Qs(t,n,o,a){return t=Xn(7,t,a,n),t.lanes=o,t}function Qa(t,n,o,a){return t=Xn(22,t,a,n),t.elementType=ke,t.lanes=o,t.stateNode={isHidden:!1},t}function iu(t,n,o){return t=Xn(6,t,null,n),t.lanes=o,t}function au(t,n,o){return n=Xn(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function gx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qe(0),this.expirationTimes=qe(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qe(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function lu(t,n,o,a,c,u,p,y,j){return t=new gx(t,n,o,y,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Xn(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},wc(u),t}function xx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pe,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function zf(t){if(!t)return ds;t=t._reactInternals;e:{if(Zt(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(kn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(kn(o))return cp(t,o,n)}return n}function Lf(t,n,o,a,c,u,p,y,j){return t=lu(o,a,!0,t,c,u,p,y,j),t.context=zf(null),o=t.current,a=hn(),c=ys(o),u=Vr(a,c),u.callback=n??null,hs(o,u,c),t.current.lanes=c,Ze(t,c,a),_n(t,a),t}function Xa(t,n,o,a){var c=n.current,u=hn(),p=ys(c);return o=zf(o),n.context===null?n.context=o:n.pendingContext=o,n=Vr(u,p),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=hs(c,n,p),t!==null&&(hr(t,c,p,u),Ca(t,c,p)),p}function Ja(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Of(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function cu(t,n){Of(t,n),(t=t.alternate)&&Of(t,n)}function yx(){return null}var Ff=typeof reportError=="function"?reportError:function(t){console.error(t)};function uu(t){this._internalRoot=t}Za.prototype.render=uu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Xa(t,n,null,null)},Za.prototype.unmount=uu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;qs(function(){Xa(null,t,null,null)}),n[Dr]=null}};function Za(t){this._internalRoot=t}Za.prototype.unstable_scheduleHydration=function(t){if(t){var n=Tn();t={blockedOn:null,target:t,priority:n};for(var o=0;o<Sn.length&&n!==0&&n<Sn[o].priority;o++);Sn.splice(o,0,t),o===0&&As(t)}};function du(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function el(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Df(){}function bx(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var P=Ja(p);u.call(P)}}var p=Lf(n,a,t,0,null,!1,!1,"",Df);return t._reactRootContainer=p,t[Dr]=p.current,gi(t.nodeType===8?t.parentNode:t),qs(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var y=a;a=function(){var P=Ja(j);y.call(P)}}var j=lu(t,0,!1,null,null,!1,!1,"",Df);return t._reactRootContainer=j,t[Dr]=j.current,gi(t.nodeType===8?t.parentNode:t),qs(function(){Xa(n,j,o,a)}),j}function tl(t,n,o,a,c){var u=o._reactRootContainer;if(u){var p=u;if(typeof c=="function"){var y=c;c=function(){var j=Ja(p);y.call(j)}}Xa(n,p,t,c)}else p=bx(o,n,t,c,a);return Ja(p)}Yt=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=An(n.pendingLanes);o!==0&&(Ue(n,o|1),_n(n,at()),(Qe&6)===0&&(Po=at()+500,ps()))}break;case 13:qs(function(){var a=Wr(t,1);if(a!==null){var c=hn();hr(a,t,1,c)}}),cu(t,1)}},Ft=function(t){if(t.tag===13){var n=Wr(t,134217728);if(n!==null){var o=hn();hr(n,t,134217728,o)}cu(t,134217728)}},$t=function(t){if(t.tag===13){var n=ys(t),o=Wr(t,n);if(o!==null){var a=hn();hr(o,t,n,a)}cu(t,n)}},Tn=function(){return ze},Is=function(t,n){var o=ze;try{return ze=t,n()}finally{ze=o}},V=function(t,n,o){switch(n){case"input":if(tr(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=ya(a);if(!c)throw Error(i(90));Re(a),tr(a,c)}}}break;case"textarea":St(t,o);break;case"select":n=o.value,n!=null&&Rt(t,!!o.multiple,n,!1)}},ct=nu,ut=qs;var vx={usingClientEntryPoint:!1,Events:[bi,wo,ya,sr,ln,nu]},Ti={findFiberByHostInstance:Fs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wx={bundleType:Ti.bundleType,version:Ti.version,rendererPackageName:Ti.rendererPackageName,rendererConfig:Ti.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ce.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Mr(t),t===null?null:t.stateNode},findFiberByHostInstance:Ti.findFiberByHostInstance||yx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nl.isDisabled&&nl.supportsFiber)try{Ct=nl.inject(wx),dn=nl}catch{}}return Cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vx,Cn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!du(n))throw Error(i(200));return xx(t,n,null,o)},Cn.createRoot=function(t,n){if(!du(t))throw Error(i(299));var o=!1,a="",c=Ff;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=lu(t,1,!1,null,null,o,!1,a,c),t[Dr]=n.current,gi(t.nodeType===8?t.parentNode:t),new uu(n)},Cn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=Mr(n),t=t===null?null:t.stateNode,t},Cn.flushSync=function(t){return qs(t)},Cn.hydrate=function(t,n,o){if(!el(n))throw Error(i(200));return tl(null,t,n,!0,o)},Cn.hydrateRoot=function(t,n,o){if(!du(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",p=Ff;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),n=Lf(n,null,t,1,o??null,c,!1,u,p),t[Dr]=n.current,gi(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new Za(n)},Cn.render=function(t,n,o){if(!el(n))throw Error(i(200));return tl(null,t,n,!1,o)},Cn.unmountComponentAtNode=function(t){if(!el(t))throw Error(i(40));return t._reactRootContainer?(qs(function(){tl(null,null,t,!1,function(){t._reactRootContainer=null,t[Dr]=null})}),!0):!1},Cn.unstable_batchedUpdates=nu,Cn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!el(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return tl(t,n,o,!1,a)},Cn.version="18.3.1-next-f1338f8080-20240426",Cn}var Kf;function Ix(){if(Kf)return hu.exports;Kf=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),hu.exports=$x(),hu.exports}var Yf;function Rx(){if(Yf)return rl;Yf=1;var e=Ix();return rl.createRoot=e.createRoot,rl.hydrateRoot=e.hydrateRoot,rl}var Ax=Rx();const Tx="modulepreload",Px=function(e){return"/"+e},Qf={},so=function(s,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(D){return Promise.all(D.map(T=>Promise.resolve(T).then(H=>({status:"fulfilled",value:H}),H=>({status:"rejected",reason:H}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),b=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));d=h(i.map(D=>{if(D=Px(D),D in Qf)return;Qf[D]=!0;const T=D.endsWith(".css"),H=T?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${D}"]${H}`))return;const L=document.createElement("link");if(L.rel=T?"stylesheet":Tx,T||(L.as="script"),L.crossOrigin="",L.href=D,b&&L.setAttribute("nonce",b),document.head.appendChild(L),T)return new Promise((J,te)=>{L.addEventListener("load",J),L.addEventListener("error",()=>te(new Error(`Unable to preload CSS for ${D}`)))})}))}function f(h){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=h,window.dispatchEvent(x),!x.defaultPrevented)throw h}return d.then(h=>{for(const x of h||[])x.status==="rejected"&&f(x.reason);return s().catch(f)})};var gt="-ms-",ea="-moz-",tt="-webkit-",sm="comm",zl="rule",dd="decl",Mx="@import",zx="@namespace",om="@keyframes",Lx="@layer",im=Math.abs,pd=String.fromCharCode,Gu=Object.assign;function Ox(e,s){return Ht(e,0)^45?(((s<<2^Ht(e,0))<<2^Ht(e,1))<<2^Ht(e,2))<<2^Ht(e,3):0}function am(e){return e.trim()}function Jr(e,s){return(e=s.exec(e))?e[0]:e}function We(e,s,i){return e.replace(s,i)}function ml(e,s,i){return e.indexOf(s,i)}function Ht(e,s){return e.charCodeAt(s)|0}function no(e,s,i){return e.slice(s,i)}function gr(e){return e.length}function lm(e){return e.length}function qi(e,s){return s.push(e),e}function Fx(e,s){return e.map(s).join("")}function Xf(e,s){return e.filter(function(i){return!Jr(i,s)})}var Ll=1,Qo=1,cm=0,er=0,Mt=0,Zo="";function Ol(e,s,i,l,d,f,h,x){return{value:e,root:s,parent:i,type:l,props:d,children:f,line:Ll,column:Qo,length:h,return:"",siblings:x}}function Ss(e,s){return Gu(Ol("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function zo(e){for(;e.root;)e=Ss(e.root,{children:[e]});qi(e,e.siblings)}function Dx(){return Mt}function Bx(){return Mt=er>0?Ht(Zo,--er):0,Qo--,Mt===10&&(Qo=1,Ll--),Mt}function br(){return Mt=er<cm?Ht(Zo,er++):0,Qo++,Mt===10&&(Qo=1,Ll++),Mt}function ks(){return Ht(Zo,er)}function gl(){return er}function Fl(e,s){return no(Zo,e,s)}function ra(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Hx(e){return Ll=Qo=1,cm=gr(Zo=e),er=0,[]}function Ux(e){return Zo="",e}function xu(e){return am(Fl(er-1,qu(e===91?e+2:e===40?e+1:e)))}function Wx(e){for(;(Mt=ks())&&Mt<33;)br();return ra(e)>2||ra(Mt)>3?"":" "}function Vx(e,s){for(;--s&&br()&&!(Mt<48||Mt>102||Mt>57&&Mt<65||Mt>70&&Mt<97););return Fl(e,gl()+(s<6&&ks()==32&&br()==32))}function qu(e){for(;br();)switch(Mt){case e:return er;case 34:case 39:e!==34&&e!==39&&qu(Mt);break;case 40:e===41&&qu(e);break;case 92:br();break}return er}function Gx(e,s){for(;br()&&e+Mt!==57;)if(e+Mt===84&&ks()===47)break;return"/*"+Fl(s,er-1)+"*"+pd(e===47?e:br())}function qx(e){for(;!ra(ks());)br();return Fl(e,er)}function Kx(e){return Ux(xl("",null,null,null,[""],e=Hx(e),0,[0],e))}function xl(e,s,i,l,d,f,h,x,b){for(var D=0,T=0,H=h,L=0,J=0,te=0,re=1,F=1,U=1,E=0,I="",ce=d,G=f,pe=l,ne=I;F;)switch(te=E,E=br()){case 40:if(te!=108&&Ht(ne,H-1)==58){ml(ne+=We(xu(E),"&","&\f"),"&\f",im(D?x[D-1]:0))!=-1&&(U=-1);break}case 34:case 39:case 91:ne+=xu(E);break;case 9:case 10:case 13:case 32:ne+=Wx(te);break;case 92:ne+=Vx(gl()-1,7);continue;case 47:switch(ks()){case 42:case 47:qi(Yx(Gx(br(),gl()),s,i,b),b),(ra(te||1)==5||ra(ks()||1)==5)&&gr(ne)&&no(ne,-1,void 0)!==" "&&(ne+=" ");break;default:ne+="/"}break;case 123*re:x[D++]=gr(ne)*U;case 125*re:case 59:case 0:switch(E){case 0:case 125:F=0;case 59+T:U==-1&&(ne=We(ne,/\f/g,"")),J>0&&(gr(ne)-H||re===0&&te===47)&&qi(J>32?Zf(ne+";",l,i,H-1,b):Zf(We(ne," ","")+";",l,i,H-2,b),b);break;case 59:ne+=";";default:if(qi(pe=Jf(ne,s,i,D,T,d,x,I,ce=[],G=[],H,f),f),E===123)if(T===0)xl(ne,s,pe,pe,ce,f,H,x,G);else{switch(L){case 99:if(Ht(ne,3)===110)break;case 108:if(Ht(ne,2)===97)break;default:T=0;case 100:case 109:case 115:}T?xl(e,pe,pe,l&&qi(Jf(e,pe,pe,0,0,d,x,I,d,ce=[],H,G),G),d,G,H,x,l?ce:G):xl(ne,pe,pe,pe,[""],G,0,x,G)}}D=T=J=0,re=U=1,I=ne="",H=h;break;case 58:H=1+gr(ne),J=te;default:if(re<1){if(E==123)--re;else if(E==125&&re++==0&&Bx()==125)continue}switch(ne+=pd(E),E*re){case 38:U=T>0?1:(ne+="\f",-1);break;case 44:x[D++]=(gr(ne)-1)*U,U=1;break;case 64:ks()===45&&(ne+=xu(br())),L=ks(),T=H=gr(I=ne+=qx(gl())),E++;break;case 45:te===45&&gr(ne)==2&&(re=0)}}return f}function Jf(e,s,i,l,d,f,h,x,b,D,T,H){for(var L=d-1,J=d===0?f:[""],te=lm(J),re=0,F=0,U=0;re<l;++re)for(var E=0,I=no(e,L+1,L=im(F=h[re])),ce=e;E<te;++E)(ce=am(F>0?J[E]+" "+I:We(I,/&\f/g,J[E])))&&(b[U++]=ce);return Ol(e,s,i,d===0?zl:x,b,D,T,H)}function Yx(e,s,i,l){return Ol(e,s,i,sm,pd(Dx()),no(e,2,-2),0,l)}function Zf(e,s,i,l,d){return Ol(e,s,i,dd,no(e,0,l),no(e,l+1,-1),l,d)}function um(e,s,i){switch(Ox(e,s)){case 5103:return tt+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return tt+e+e;case 4855:return tt+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return ea+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return tt+e+ea+e+gt+e+e;case 5936:switch(Ht(e,s+11)){case 114:return tt+e+gt+We(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return tt+e+gt+We(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return tt+e+gt+We(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return tt+e+gt+e+e;case 6165:return tt+e+gt+"flex-"+e+e;case 5187:return tt+e+We(e,/(\w+).+(:[^]+)/,tt+"box-$1$2"+gt+"flex-$1$2")+e;case 5443:return tt+e+gt+"flex-item-"+We(e,/flex-|-self/g,"")+(Jr(e,/flex-|baseline/)?"":gt+"grid-row-"+We(e,/flex-|-self/g,""))+e;case 4675:return tt+e+gt+"flex-line-pack"+We(e,/align-content|flex-|-self/g,"")+e;case 5548:return tt+e+gt+We(e,"shrink","negative")+e;case 5292:return tt+e+gt+We(e,"basis","preferred-size")+e;case 6060:return tt+"box-"+We(e,"-grow","")+tt+e+gt+We(e,"grow","positive")+e;case 4554:return tt+We(e,/([^-])(transform)/g,"$1"+tt+"$2")+e;case 6187:return We(We(We(e,/(zoom-|grab)/,tt+"$1"),/(image-set)/,tt+"$1"),e,"")+e;case 5495:case 3959:return We(e,/(image-set\([^]*)/,tt+"$1$`$1");case 4968:return We(We(e,/(.+:)(flex-)?(.*)/,tt+"box-pack:$3"+gt+"flex-pack:$3"),/space-between/,"justify")+tt+e+e;case 4200:if(!Jr(e,/flex-|baseline/))return gt+"grid-column-align"+no(e,s)+e;break;case 2592:case 3360:return gt+We(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return s=d,Jr(l.props,/grid-\w+-end/)})?~ml(e+(i=i[s].value),"span",0)?e:gt+We(e,"-start","")+e+gt+"grid-row-span:"+(~ml(i,"span",0)?Jr(i,/\d+/):+Jr(i,/\d+/)-+Jr(e,/\d+/))+";":gt+We(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Jr(l.props,/grid-\w+-start/)})?e:gt+We(We(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return We(e,/(.+)-inline(.+)/,tt+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(gr(e)-1-s>6)switch(Ht(e,s+1)){case 109:if(Ht(e,s+4)!==45)break;case 102:return We(e,/(.+:)(.+)-([^]+)/,"$1"+tt+"$2-$3$1"+ea+(Ht(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~ml(e,"stretch",0)?um(We(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return We(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,f,h,x,b,D){return gt+d+":"+f+D+(h?gt+d+"-span:"+(x?b:+b-+f)+D:"")+e});case 4949:if(Ht(e,s+6)===121)return We(e,":",":"+tt)+e;break;case 6444:switch(Ht(e,Ht(e,14)===45?18:11)){case 120:return We(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+tt+(Ht(e,14)===45?"inline-":"")+"box$3$1"+tt+"$2$3$1"+gt+"$2box$3")+e;case 100:return We(e,":",":"+gt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return We(e,"scroll-","scroll-snap-")+e}return e}function $l(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function Qx(e,s,i,l){switch(e.type){case Lx:if(e.children.length)break;case Mx:case zx:case dd:return e.return=e.return||e.value;case sm:return"";case om:return e.return=e.value+"{"+$l(e.children,l)+"}";case zl:if(!gr(e.value=e.props.join(",")))return""}return gr(i=$l(e.children,l))?e.return=e.value+"{"+i+"}":""}function Xx(e){var s=lm(e);return function(i,l,d,f){for(var h="",x=0;x<s;x++)h+=e[x](i,l,d,f)||"";return h}}function Jx(e){return function(s){s.root||(s=s.return)&&e(s)}}function Zx(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case dd:e.return=um(e.value,e.length,i);return;case om:return $l([Ss(e,{value:We(e.value,"@","@"+tt)})],l);case zl:if(e.length)return Fx(i=e.props,function(d){switch(Jr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":zo(Ss(e,{props:[We(d,/:(read-\w+)/,":"+ea+"$1")]})),zo(Ss(e,{props:[d]})),Gu(e,{props:Xf(i,l)});break;case"::placeholder":zo(Ss(e,{props:[We(d,/:(plac\w+)/,":"+tt+"input-$1")]})),zo(Ss(e,{props:[We(d,/:(plac\w+)/,":"+ea+"$1")]})),zo(Ss(e,{props:[We(d,/:(plac\w+)/,gt+"input-$1")]})),zo(Ss(e,{props:[d]})),Gu(e,{props:Xf(i,l)});break}return""})}}var qo={};function es(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var yu,bu;const Xo=typeof process<"u"&&qo!==void 0&&(qo.REACT_APP_SC_ATTR||qo.SC_ATTR)||"data-styled",dm="active",pm="data-styled-version",Dl="6.6.0",fd=`/*!sc*/
`,ta=typeof window<"u"&&typeof document<"u";if(!qt.createContext)throw es(19);function eh(e){if(typeof process<"u"&&qo!==void 0){const s=qo[e];if(s!==void 0&&s!=="")return s!=="false"}}const e0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(bu=(yu=eh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&yu!==void 0?yu:eh("SC_DISABLE_SPEEDY"))!==null&&bu!==void 0?bu:typeof process<"u"&&qo!==void 0&&!1),fm="sc-keyframes-",t0={};let yl=new Map,Il=new Map,bl=1;const Ki=e=>{if(yl.has(e))return yl.get(e);for(;Il.has(bl);)bl++;const s=bl++;return yl.set(e,s),Il.set(s,e),s},n0=e=>Il.get(e),r0=(e,s)=>{bl=s+1,yl.set(e,s),Il.set(s,e)},hd=Object.freeze([]),Jo=Object.freeze({});function hm(e,s,i=Jo){return e.theme!==i.theme&&e.theme||s||i.theme}const s0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,o0=/(^-|-$)/g;function mm(e){return e.replace(s0,"-").replace(o0,"")}const i0=/(a)(d)/gi,th=e=>String.fromCharCode(e+(e>25?39:97));function md(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=th(s%52)+i;return(th(s%52)+i).replace(i0,"$1-$2")}const Ku=5381,eo=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},gm=e=>eo(Ku,e);function gd(e){return md(gm(e)>>>0)}function a0(e){return e.displayName||e.name||"Component"}function Yu(e){return typeof e=="string"&&!0}function l0(e){return Yu(e)?`styled.${e}`:`Styled(${a0(e)})`}const xm=Symbol.for("react.memo"),c0=Symbol.for("react.forward_ref"),u0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},d0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},ym={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},p0={[c0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[xm]:ym};function nh(e){return("type"in(s=e)&&s.type.$$typeof)===xm?ym:"$$typeof"in e?p0[e.$$typeof]:u0;var s}const f0=Object.defineProperty,h0=Object.getOwnPropertyNames,m0=Object.getOwnPropertySymbols,g0=Object.getOwnPropertyDescriptor,x0=Object.getPrototypeOf,y0=Object.prototype;function bm(e,s,i){if(typeof s!="string"){const l=x0(s);l&&l!==y0&&bm(e,l,i);const d=h0(s).concat(m0(s)),f=nh(e),h=nh(s);for(let x=0;x<d.length;++x){const b=d[x];if(!(b in d0||i&&i[b]||h&&b in h||f&&b in f)){const D=g0(s,b);try{f0(e,b,D)}catch{}}}}return e}function ei(e){return typeof e=="function"}const b0=Symbol.for("react.forward_ref");function xd(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===b0&&"styledComponentId"in e}function Yi(e,s){return e&&s?e+" "+s:e||s||""}function Rl(e,s){return e.join("")}function sa(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Qu(e,s,i=!1){if(!i&&!sa(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=Qu(e[l],s[l]);else if(sa(s))for(const l in s)e[l]=Qu(e[l],s[l]);return e}function yd(e,s){Object.defineProperty(e,"toString",{value:s})}const v0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const d=this.groupSizes,f=d.length;let h=f;for(;e>=h;)if(h<<=1,h<0)throw es(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let x=f;x<h;x++)this.groupSizes[x]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,f=s.length;d<f;d++)this.tag.insertRule(i,s[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let f=l;f<d;f++)s+=this.tag.getRule(f)+fd;return s}},w0=`style[${Xo}][${pm}="${Dl}"]`,S0=new RegExp(`^${Xo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),rh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Xu=e=>{if(!e)return document;if(rh(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(rh(s))return s}return document},j0=(e,s,i)=>{const l=i.split(",");let d;for(let f=0,h=l.length;f<h;f++)(d=l[f])&&e.registerName(s,d)},k0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(fd),d=[];for(let f=0,h=l.length;f<h;f++){const x=l[f].trim();if(!x)continue;const b=x.match(S0);if(b){const D=0|parseInt(b[1],10),T=b[2];D!==0&&(r0(T,D),j0(e,T,b[3]),e.getTag().insertRules(D,d)),d.length=0}else d.push(x)}},vu=e=>{const i=Xu(e.options.target).querySelectorAll(w0);for(let l=0,d=i.length;l<d;l++){const f=i[l];f&&f.getAttribute(Xo)!==dm&&(k0(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let Mi=!1;function N0(){if(Mi!==!1)return Mi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Mi=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Mi=s.getAttribute("content")||void 0}return Mi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const vm=(e,s)=>{if(typeof document>"u")throw es(20);const i=document.head,l=e||i,d=document.createElement("style"),f=(b=>{const D=Array.from(b.querySelectorAll(`style[${Xo}]`));return D[D.length-1]})(l),h=f!==void 0?f.nextSibling:null;d.setAttribute(Xo,dm),d.setAttribute(pm,Dl);const x=s||N0();return x&&d.setAttribute("nonce",x),l.insertBefore(d,h),d},E0=class{constructor(e,s){this.element=vm(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,h=d.length;f<h;f++){const x=d[f];if(x.ownerNode===i)return x}throw es(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},_0=class{constructor(e,s){this.element=vm(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let sh=ta;const C0={isServer:!ta,useCSSOMInjection:!e0};class ia{static registerId(s){return Ki(s)}constructor(s=Jo,i={},l){this.options=Object.assign(Object.assign({},C0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&ta&&sh&&(sh=!1,vu(this)),yd(this,()=>(d=>{const f=d.getTag(),{length:h}=f;let x="";for(let b=0;b<h;b++){const D=n0(b);if(D===void 0)continue;const T=d.names.get(D);if(T===void 0||!T.size)continue;const H=f.getGroup(b);if(H.length===0)continue;const L=Xo+".g"+b+'[id="'+D+'"]';let J="";for(const te of T)te.length>0&&(J+=te+",");x+=H+L+'{content:"'+J+'"}'+fd}return x})(this))}rehydrate(){!this.server&&ta&&vu(this)}reconstructWithOptions(s,i=!0){const l=new ia(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&ta&&s.target!==this.options.target&&Xu(this.options.target)!==Xu(s.target)&&vu(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new E0(l,d):new _0(l,d))(this.options),new v0(s)));var s}hasNameForId(s,i){var l,d;return(d=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(s,i){Ki(s),s.startsWith(fm)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(Ki(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(Ki(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const wm=new WeakSet,$0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function I0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in $0||e.startsWith("--")?String(s).trim():s+"px"}const Zs=47;function oh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const Sm=Symbol.for("sc-keyframes");function R0(e){return typeof e=="object"&&e!==null&&Sm in e}function jm(e){return ei(e)&&!(e.prototype&&e.prototype.isReactComponent)}const km=e=>e==null||e===!1||e==="",A0=Symbol.for("react.client.reference");function ih(e){return e.$$typeof===A0}function Nm(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!km(l)&&(Array.isArray(l)&&wm.has(l)||ei(l)?s.push(oh(i)+":",l,";"):sa(l)?(s.push(i+" {"),Nm(l,s),s.push("}")):s.push(oh(i)+": "+I0(i,l)+";"))}}function Ns(e,s,i,l,d=[]){if(km(e))return d;const f=typeof e;if(f==="string")return d.push(e),d;if(f==="function"){if(ih(e))return d;if(jm(e)&&s){const h=e(s);return Ns(h,s,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)Ns(e[h],s,i,l,d);return d}return xd(e)?(d.push(`.${e.styledComponentId}`),d):R0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):ih(e)?d:sa(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(Nm(e,d),d):(d.push(e.toString()),d)}const T0=gm(Dl);class P0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=eo(T0,i),this.baseStyle=l,ia.registerId(i)}generateAndInjectStyles(s,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let f="";for(let h=0;h<this.rules.length;h++){const x=this.rules[h];if(typeof x=="string")f+=x;else if(x)if(jm(x)){const b=x(s);typeof b=="string"?f+=b:b!=null&&b!==!1&&(f+=Rl(Ns(b,s,i,l)))}else f+=Rl(Ns(x,s,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+f:f;let x=this.dynamicNameCache.get(h);if(!x){if(x=md(eo(eo(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const b=this.dynamicNameCache.keys().next().value;b!==void 0&&this.dynamicNameCache.delete(b)}this.dynamicNameCache.set(h,x)}if(!i.hasNameForId(this.componentId,x)){const b=l(f,"."+x,void 0,this.componentId);i.insertRules(this.componentId,x,b)}d=Yi(d,x)}}return d}}const M0=/&/g;function Em(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function wu(e){const s=e.length;let i="",l=0,d=0,f=0,h=!1,x=!1;for(let b=0;b<s;b++){const D=e.charCodeAt(b);if(f!==0||h||D!==Zs||e.charCodeAt(b+1)!==42)if(h)D===42&&e.charCodeAt(b+1)===Zs&&(h=!1,b++);else if(D!==34&&D!==39||Em(e,b)){if(f===0)if(D===123)d++;else if(D===125){if(d--,d<0){x=!0;let T=b+1;for(;T<s;){const H=e.charCodeAt(T);if(H===59||H===10)break;T++}T<s&&e.charCodeAt(T)===59&&T++,d=0,b=T-1,l=T;continue}d===0&&(i+=e.substring(l,b+1),l=b+1)}else D===59&&d===0&&(i+=e.substring(l,b+1),l=b+1)}else f===0?f=D:f===D&&(f=0);else h=!0,b++}return x||d!==0||f!==0?(l<s&&d===0&&f===0&&(i+=e.substring(l)),i):e}function _m(e,s){const i=s+" ",l=","+i;for(let d=0;d<e.length;d++){const f=e[d];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const h=f.props,x=[];for(let b=0;b<h.length;b++)x[b]=i+h[b];f.props=x}Array.isArray(f.children)&&f.type!=="@keyframes"&&_m(f.children,s)}return e}function z0({options:e=Jo,plugins:s=hd}=Jo){let i,l,d;const f=(L,J,te)=>te.startsWith(l)&&te.endsWith(l)&&te.replaceAll(l,"").length>0?`.${i}`:L,h=s.slice();h.push(L=>{L.type===zl&&L.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),L.props[0]=L.props[0].replace(M0,l).replace(d,f))}),e.prefix&&h.push(Zx),h.push(Qx);let x=[];const b=Xx(h.concat(Jx(L=>x.push(L)))),D=(L,J="",te="",re="&")=>{i=re,l=J,d=void 0;const F=(function(E){const I=E.indexOf("//")!==-1,ce=E.indexOf("}")!==-1;if(!I&&!ce)return E;if(!I)return wu(E);const G=E.length;let pe="",ne=0,oe=0,g=0,ge=0,$e=0,xe=!1;for(;oe<G;){const W=E.charCodeAt(oe);if(W!==34&&W!==39||Em(E,oe))if(g===0)if(W===Zs&&oe+1<G&&E.charCodeAt(oe+1)===42){for(oe+=2;oe+1<G&&(E.charCodeAt(oe)!==42||E.charCodeAt(oe+1)!==Zs);)oe++;oe+=2}else if(W!==40)if(W!==41)if(ge>0)oe++;else if(W===42&&oe+1<G&&E.charCodeAt(oe+1)===Zs)pe+=E.substring(ne,oe),oe+=2,ne=oe,xe=!0;else if(W===Zs&&oe+1<G&&E.charCodeAt(oe+1)===Zs){for(pe+=E.substring(ne,oe);oe<G&&E.charCodeAt(oe)!==10;)oe++;ne=oe,xe=!0}else W===123?$e++:W===125&&$e--,oe++;else ge>0&&ge--,oe++;else ge++,oe++;else oe++;else g===0?g=W:g===W&&(g=0),oe++}return xe?(ne<G&&(pe+=E.substring(ne)),$e===0?pe:wu(pe)):$e===0?E:wu(E)})(L);let U=Kx(te||J?te+" "+J+" { "+F+" }":F);return e.namespace&&(U=_m(U,e.namespace)),x=[],$l(U,b),x},T=e;let H=Ku;for(let L=0;L<s.length;L++)s[L].name||es(15),H=eo(H,s[L].name);return T!=null&&T.namespace&&(H=eo(H,T.namespace)),T!=null&&T.prefix&&(H=eo(H,"p")),D.hash=H!==Ku?H.toString():"",D}const L0=new ia,Ju=z0(),Cm=qt.createContext({shouldForwardProp:void 0,styleSheet:L0,stylis:Ju,stylisPlugins:void 0});Cm.Consumer;function $m(){return qt.useContext(Cm)}const oa=qt.createContext(void 0);oa.Consumer;function vl(e){const s=qt.useContext(oa),i=qt.useMemo(()=>(function(l,d){if(!l)throw es(14);if(ei(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw es(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,s),[e.theme,s]);return e.children?qt.createElement(oa.Provider,{value:i},e.children):null}const Su={};function O0(e,s){const i=typeof e!="string"?"sc":mm(e);Su[i]=(Su[i]||0)+1;const l=i+"-"+gd(Dl+i+Su[i]);return s?s+"-"+l:l}function F0(e,s,i){const l=xd(e),d=e,f=!Yu(e),{attrs:h=hd,componentId:x=O0(s.displayName,s.parentComponentId),displayName:b=l0(e)}=s,D=s.displayName&&s.componentId?mm(s.displayName)+"-"+s.componentId:s.componentId||x,T=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:H}=s;if(l&&d.shouldForwardProp){const re=d.shouldForwardProp;if(s.shouldForwardProp){const F=s.shouldForwardProp;H=(U,E)=>re(U,E)&&F(U,E)}else H=re}const L=new P0(i,D,l?d.componentStyle:void 0);function J(re,F){return(function(U,E,I){const{attrs:ce,componentStyle:G,defaultProps:pe,foldedComponentIds:ne,styledComponentId:oe,target:g}=U,ge=qt.useContext(oa),$e=$m(),xe=U.shouldForwardProp||$e.shouldForwardProp,W=hm(E,ge,pe)||Jo,[ie,Pe]=(function(v,_,de){const ue=Object.assign(Object.assign({},_),{className:void 0,theme:de});let Me=null;const me=v.length>1;for(let he=0;he<v.length;he++){const we=v[he],Ae=ei(we)?we(me?Object.assign({},ue):ue):we;for(const z in Ae)z==="className"?ue.className=Yi(ue.className,Ae[z]):z==="style"?ue.style=Object.assign(Object.assign({},ue.style),Ae[z]):Ae[z]===void 0?z in ue&&(ue[z]!==void 0&&(Me||(Me=[])).push(z),ue[z]=void 0):ue[z]=Ae[z]}return"className"in _&&typeof _.className=="string"&&(ue.className=Yi(ue.className,_.className)),[ue,Me]})(ce,E,W),Ce=G.generateAndInjectStyles(ie,$e.styleSheet,$e.stylis),ke=ie.as||g,R=Yu(ke),B=(function(v,_,de,ue,Me,me){const he={};for(const we in v)we[0]==="$"||we==="as"||we==="theme"&&v.theme===de||(we==="forwardedAs"?v.forwardedAs!==void 0&&(he.as=v.forwardedAs):v[we]===void 0?we==="className"||Me||me!==null&&me.indexOf(we)!==-1||ue&&!ue(we,_)||(he[we]=void 0):ue&&!ue(we,_)||(he[we]=v[we]));return he})(ie,ke,W,xe,R,Pe);let K=Yi(ne,oe);return Ce&&(K+=" "+Ce),ie.className&&(K+=" "+ie.className),B[R&&ke.includes("-")?"class":"className"]=K,I&&(B.ref=I),w.createElement(ke,B)})(te,re,F)}J.displayName=b;let te=qt.forwardRef(J);return te.attrs=T,te.componentStyle=L,te.displayName=b,te.shouldForwardProp=H,te.foldedComponentIds=l?Yi(d.foldedComponentIds,d.styledComponentId):"",te.styledComponentId=D,te.target=l?d.target:e,Object.defineProperty(te,"defaultProps",{get(){return this._foldedDefaultProps},set(re){this._foldedDefaultProps=l?(function(F,...U){for(const E of U)Qu(F,E,!0);return F})({},d.defaultProps,re):re}}),yd(te,()=>`.${te.styledComponentId}`),f&&bm(te,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),te}var D0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function ah(e,s){const i=[e[0]];for(let l=0,d=s.length;l<d;l+=1)i.push(s[l],e[l+1]);return i}const lh=e=>(wm.add(e),e);function bd(e,...s){if(ei(e)||sa(e))return lh(Ns(ah(hd,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Ns(i):lh(Ns(ah(i,s)))}function Zu(e,s,i=Jo){if(!s)throw es(1,s);const l=(d,...f)=>e(s,i,bd(d,...f));return l.attrs=d=>Zu(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>Zu(e,s,Object.assign(Object.assign({},i),d)),l}const Im=e=>Zu(F0,e),N=Im;D0.forEach(e=>{N[e]=Im(e)});class B0{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const f=l[d];if(ei(f)&&!xd(f))return!1}return!0})(s),ia.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,d){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+s))this.instanceRules.has(s)||this.computeRules(s,i,l,d);else{const x=this.computeRules(s,i,l,d);l.insertRules(f,x.name,x.rules)}return}const h=this.instanceRules.get(s);if(this.computeRules(s,i,l,d),!l.server&&h){const x=h.rules,b=this.instanceRules.get(s).rules;if(x.length===b.length){let D=!0;for(let T=0;T<x.length;T++)if(x[T]!==b[T]){D=!1;break}if(D)return}}this.rebuildGroup(l)}computeRules(s,i,l,d){const f=Rl(Ns(this.rules,i,l,d)),h={name:this.componentId+s,rules:d(f,"")};return this.instanceRules.set(s,h),h}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function H0(e,...s){const i=bd(e,...s),l=`sc-global-${gd(JSON.stringify(i))}`,d=new B0(i,l),f=x=>{const b=$m(),D=qt.useContext(oa);let T;{const H=qt.useRef(null);H.current===null&&(H.current=b.styleSheet.allocateGSInstance(l)),T=H.current}b.styleSheet.server&&h(T,x,b.styleSheet,D,b.stylis);{const H=d.isStatic?[T,b.styleSheet,d]:[T,x,b.styleSheet,D,b.stylis,d],L=qt.useRef(d);qt.useLayoutEffect(()=>{b.styleSheet.server||(L.current!==d&&(b.styleSheet.clearRules(l),L.current=d),h(T,x,b.styleSheet,D,b.stylis))},H),qt.useLayoutEffect(()=>()=>{b.styleSheet.server||d.removeStyles(T,b.styleSheet)},[T,b.styleSheet,d])}return b.styleSheet.server&&d.instanceRules.delete(T),null};function h(x,b,D,T,H){if(d.isStatic)d.renderStyles(x,t0,D,H);else{const L=Object.assign(Object.assign({},b),{theme:hm(b,T,f.defaultProps)});d.renderStyles(x,L,D,H)}}return qt.memo(f)}var Rm;class U0{constructor(s,i){this[Rm]=!0,this.inject=(l,d=Ju)=>{const f=this.getName(d);if(!l.hasNameForId(this.id,f)){const h=d(this.rules,f,"@keyframes");l.insertRules(this.id,f,h)}},this.name=s,this.id=fm+s,this.rules=i,Ki(this.id),yd(this,()=>{throw es(12,String(this.name))})}getName(s=Ju){return s.hash?this.name+md(+s.hash>>>0):this.name}}function aa(e,...s){const i=Rl(bd(e,...s)),l=gd(i);return new U0(l,i)}Rm=Sm;const fe={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},W0={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function vd(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const h=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(s);if(!l||!d)return!1;for(let f=0;f<3;f+=1){if(l[f]<d[f])return!0;if(l[f]>d[f])return!1}return!1}function be(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++)s[l]=e.charCodeAt(l)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const wl=H0`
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
`,Ar=Object.create(null);Ar.open="0";Ar.close="1";Ar.ping="2";Ar.pong="3";Ar.message="4";Ar.upgrade="5";Ar.noop="6";const Sl=Object.create(null);Object.keys(Ar).forEach(e=>{Sl[Ar[e]]=e});const ed={type:"error",data:"parser error"},Am=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Tm=typeof ArrayBuffer=="function",Pm=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,wd=({type:e,data:s},i,l)=>Am&&s instanceof Blob?i?l(s):ch(s,l):Tm&&(s instanceof ArrayBuffer||Pm(s))?i?l(s):ch(new Blob([s]),l):l(Ar[e]+(s||"")),ch=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function uh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let ju;function V0(e,s){if(Am&&e.data instanceof Blob)return e.data.arrayBuffer().then(uh).then(s);if(Tm&&(e.data instanceof ArrayBuffer||Pm(e.data)))return s(uh(e.data));wd(e,!1,i=>{ju||(ju=new TextEncoder),s(ju.encode(i))})}const dh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Qi=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<dh.length;e++)Qi[dh.charCodeAt(e)]=e;const G0=e=>{let s=e.length*.75,i=e.length,l,d=0,f,h,x,b;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const D=new ArrayBuffer(s),T=new Uint8Array(D);for(l=0;l<i;l+=4)f=Qi[e.charCodeAt(l)],h=Qi[e.charCodeAt(l+1)],x=Qi[e.charCodeAt(l+2)],b=Qi[e.charCodeAt(l+3)],T[d++]=f<<2|h>>4,T[d++]=(h&15)<<4|x>>2,T[d++]=(x&3)<<6|b&63;return D},q0=typeof ArrayBuffer=="function",Sd=(e,s)=>{if(typeof e!="string")return{type:"message",data:Mm(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:K0(e.substring(1),s)}:Sl[i]?e.length>1?{type:Sl[i],data:e.substring(1)}:{type:Sl[i]}:ed},K0=(e,s)=>{if(q0){const i=G0(e);return Mm(i,s)}else return{base64:!0,data:e}},Mm=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},zm="",Y0=(e,s)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((f,h)=>{wd(f,!1,x=>{l[h]=x,++d===i&&s(l.join(zm))})})},Q0=(e,s)=>{const i=e.split(zm),l=[];for(let d=0;d<i.length;d++){const f=Sd(i[d],s);if(l.push(f),f.type==="error")break}return l};function X0(){return new TransformStream({transform(e,s){V0(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const f=new DataView(d.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{d=new Uint8Array(9);const f=new DataView(d.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),s.enqueue(d),s.enqueue(i)})}})}let ku;function sl(e){return e.reduce((s,i)=>s+i.length,0)}function ol(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let d=0;d<s;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function J0(e,s){ku||(ku=new TextDecoder);const i=[];let l=0,d=-1,f=!1;return new TransformStream({transform(h,x){for(i.push(h);;){if(l===0){if(sl(i)<1)break;const b=ol(i,1);f=(b[0]&128)===128,d=b[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(sl(i)<2)break;const b=ol(i,2);d=new DataView(b.buffer,b.byteOffset,b.length).getUint16(0),l=3}else if(l===2){if(sl(i)<8)break;const b=ol(i,8),D=new DataView(b.buffer,b.byteOffset,b.length),T=D.getUint32(0);if(T>Math.pow(2,21)-1){x.enqueue(ed);break}d=T*Math.pow(2,32)+D.getUint32(4),l=3}else{if(sl(i)<d)break;const b=ol(i,d);x.enqueue(Sd(f?b:ku.decode(b),s)),l=0}if(d===0||d>e){x.enqueue(ed);break}}}})}const Lm=4;function zt(e){if(e)return Z0(e)}function Z0(e){for(var s in zt.prototype)e[s]=zt.prototype[s];return e}zt.prototype.on=zt.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};zt.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};zt.prototype.off=zt.prototype.removeListener=zt.prototype.removeAllListeners=zt.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===s||l.fn===s){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};zt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,s)}return this};zt.prototype.emitReserved=zt.prototype.emit;zt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};zt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Bl=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),Zn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),ey="arraybuffer";function Om(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const ty=Zn.setTimeout,ny=Zn.clearTimeout;function Hl(e,s){s.useNativeTimers?(e.setTimeoutFn=ty.bind(Zn),e.clearTimeoutFn=ny.bind(Zn)):(e.setTimeoutFn=Zn.setTimeout.bind(Zn),e.clearTimeoutFn=Zn.clearTimeout.bind(Zn))}const ry=1.33;function sy(e){return typeof e=="string"?oy(e):Math.ceil((e.byteLength||e.size)*ry)}function oy(e){let s=0,i=0;for(let l=0,d=e.length;l<d;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Fm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function iy(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function ay(e){let s={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let f=i[l].split("=");s[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return s}class ly extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class jd extends zt{constructor(s){super(),this.writable=!1,Hl(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new ly(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=Sd(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=iy(s);return i.length?"?"+i:""}}class cy extends jd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};Q0(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,Y0(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Fm()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Dm=!1;try{Dm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const uy=Dm;function dy(){}class py extends cy{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(d,f)=>{this.onError("xhr post error",d,f)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Rr extends zt{constructor(s,i,l){super(),this.createRequest=s,Hl(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=Om(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Rr.requestsCount++,Rr.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=dy,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Rr.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Rr.requestsCount=0;Rr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",ph);else if(typeof addEventListener=="function"){const e="onpagehide"in Zn?"pagehide":"unload";addEventListener(e,ph,!1)}}function ph(){for(let e in Rr.requests)Rr.requests.hasOwnProperty(e)&&Rr.requests[e].abort()}const fy=(function(){const e=Bm({xdomain:!1});return e&&e.responseType!==null})();class hy extends py{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=fy&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Rr(Bm,this.uri(),s)}}function Bm(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||uy))return new XMLHttpRequest}catch{}if(!s)try{return new Zn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Hm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class my extends jd{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=Hm?{}:Om(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;wd(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}d&&Bl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Fm()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const Nu=Zn.WebSocket||Zn.MozWebSocket;class gy extends my{createSocket(s,i,l){return Hm?new Nu(s,i,l):i?new Nu(s,i):new Nu(s)}doWrite(s,i){this.ws.send(i)}}class xy extends jd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=J0(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),d=X0();d.readable.pipeTo(s.writable),this._writer=d.writable.getWriter();const f=()=>{l.read().then(({done:x,value:b})=>{x||(this.onPacket(b),f())}).catch(x=>{})};f();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;this._writer.write(l).then(()=>{d&&Bl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const yy={websocket:gy,webtransport:xy,polling:hy},by=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,vy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function td(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=by.exec(e||""),f={},h=14;for(;h--;)f[vy[h]]=d[h]||"";return i!=-1&&l!=-1&&(f.source=s,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=wy(f,f.path),f.queryKey=Sy(f,f.query),f}function wy(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Sy(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,f){d&&(i[d]=f)}),i}const nd=typeof addEventListener=="function"&&typeof removeEventListener=="function",jl=[];nd&&addEventListener("offline",()=>{jl.forEach(e=>e())},!1);let Um=class Wo extends zt{constructor(s,i={}){var l,d;if(super(),this.binaryType=ey,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const f=td(s);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=td(i.host).host);if(Hl(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(f=>{const h=f.prototype.name;this.transports.push(h),this._transportsByName[h]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=yy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=ay(this.opts.query)),nd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},jl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Lm,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&Wo.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;Wo.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",H=>{if(!l)if(H.type==="pong"&&H.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Wo.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(T(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const L=new Error("probe error");L.transport=i.name,this.emitReserved("upgradeError",L)}}))};function f(){l||(l=!0,T(),i.close(),i=null)}const h=H=>{const L=new Error("probe error: "+H);L.transport=i.name,f(),this.emitReserved("upgradeError",L)};function x(){h("transport closed")}function b(){h("socket closed")}function D(H){i&&H.name!==i.name&&f()}const T=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",x),this.off("close",b),this.off("upgrading",D)};i.once("open",d),i.once("error",h),i.once("close",x),this.once("close",b),this.once("upgrading",D),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Wo.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=sy(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,Bl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:s,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),d&&this.once("flush",d),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(Wo.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),nd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=jl.indexOf(this._offlineEventListener);l!==-1&&jl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};Um.protocol=Lm;function jy(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=td(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+s,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const ky=typeof ArrayBuffer=="function",Ny=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Wm=Object.prototype.toString,Ey=typeof Blob=="function"||typeof Blob<"u"&&Wm.call(Blob)==="[object BlobConstructor]",_y=typeof File=="function"||typeof File<"u"&&Wm.call(File)==="[object FileConstructor]";function kd(e){return ky&&(e instanceof ArrayBuffer||Ny(e))||Ey&&e instanceof Blob||_y&&e instanceof File}function kl(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(kl(e[i]))return!0;return!1}if(kd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return kl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&kl(e[i]))return!0;return!1}function Cy(e){const s=[],i=e.data,l=e;return l.data=Nl(i,s),l.attachments=s.length,{packet:l,buffers:s}}function Nl(e,s,i){if(!e)return e;if(kd(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=Nl(e[d],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Nl(e.toJSON(),s,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=Nl(e[d],s));return l}return e}function $y(e,s){return e.data=rd(e.data,s),delete e.attachments,e}function rd(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=rd(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=rd(e[i],s));return e}const Iy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ye;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Ye||(Ye={}));class Ry{constructor(s){this.replacer=s}encode(s){return(s.type===Ye.EVENT||s.type===Ye.ACK)&&kl(s)?this.encodeAsBinary({type:s.type===Ye.EVENT?Ye.BINARY_EVENT:Ye.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===Ye.BINARY_EVENT||s.type===Ye.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Cy(s),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class Nd extends zt{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===Ye.BINARY_EVENT;l||i.type===Ye.BINARY_ACK?(i.type=l?Ye.EVENT:Ye.ACK,this.reconstructor=new Ay(i)):super.emitReserved("decoded",i)}else if(kd(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(Ye[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ye.BINARY_EVENT||l.type===Ye.BINARY_ACK){const f=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const h=s.substring(f,i);if(h!=Number(h)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const x=Number(h);if(!Ty(x)||x<1)throw new Error("Illegal attachments");if(x>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=x}if(s.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(f,i)}else l.nsp="/";const d=s.charAt(i+1);if(d!==""&&Number(d)==d){const f=i+1;for(;++i;){const h=s.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===s.length)break}l.id=Number(s.substring(f,i+1))}if(s.charAt(++i)){const f=this.tryParse(s.substr(i));if(Nd.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case Ye.CONNECT:return fh(i);case Ye.DISCONNECT:return i===void 0;case Ye.CONNECT_ERROR:return typeof i=="string"||fh(i);case Ye.EVENT:case Ye.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Iy.indexOf(i[0])===-1);case Ye.ACK:case Ye.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Ay{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=$y(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Ty=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function fh(e){return Object.prototype.toString.call(e)==="[object Object]"}const Py=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Nd,Encoder:Ry,get PacketType(){return Ye}},Symbol.toStringTag,{value:"Module"}));function xr(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const My=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Vm extends zt{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[xr(s,"open",this.onopen.bind(this)),xr(s,"packet",this.onpacket.bind(this)),xr(s,"error",this.onerror.bind(this)),xr(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,d,f;if(My.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:Ye.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const T=this.ids++,H=i.pop();this._registerAckCallback(T,H),h.id=T}const x=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,b=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!x||(b?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(s,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[s]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let x=0;x<this.sendBuffer.length;x++)this.sendBuffer[x].id===s&&this.sendBuffer.splice(x,1);i.call(this,new Error("operation has timed out"))},d),h=(...x)=>{this.io.clearTimeoutFn(f),i.apply(this,x)};h.withError=!0,this.acks[s]=h}emitWithAck(s,...i){return new Promise((l,d)=>{const f=(h,x)=>h?d(h):l(x);f.withError=!0,i.push(f),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((d,...f)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:Ye.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case Ye.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ye.EVENT:case Ye.BINARY_EVENT:this.onevent(s);break;case Ye.ACK:case Ye.BINARY_ACK:this.onack(s);break;case Ye.DISCONNECT:this.ondisconnect();break;case Ye.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Ye.ACK,id:s,data:d}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ye.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function ti(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}ti.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};ti.prototype.reset=function(){this.attempts=0};ti.prototype.setMin=function(e){this.ms=e};ti.prototype.setMax=function(e){this.max=e};ti.prototype.setJitter=function(e){this.jitter=e};class sd extends zt{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Hl(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new ti({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const d=i.parser||Py;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new Um(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=xr(i,"open",function(){l.onopen(),s&&s()}),f=x=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",x),s?s(x):this.maybeReconnectOnOpen()},h=xr(i,"error",f);if(this._timeout!==!1){const x=this._timeout,b=this.setTimeoutFn(()=>{d(),f(new Error("timeout")),i.close()},x);this.opts.autoUnref&&b.unref(),this.subs.push(()=>{this.clearTimeoutFn(b)})}return this.subs.push(d),this.subs.push(h),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(xr(s,"ping",this.onping.bind(this)),xr(s,"data",this.ondata.bind(this)),xr(s,"error",this.onerror.bind(this)),xr(s,"close",this.onclose.bind(this)),xr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){Bl(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new Vm(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(d=>{d?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",d)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const zi={};function El(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=jy(e,s.path||"/socket.io"),l=i.source,d=i.id,f=i.path,h=zi[d]&&f in zi[d].nsps,x=s.forceNew||s["force new connection"]||s.multiplex===!1||h;let b;return x?b=new sd(l,s):(zi[d]||(zi[d]=new sd(l,s)),b=zi[d]),i.query&&!s.query&&(s.query=i.queryKey),b.socket(i.path,s)}Object.assign(El,{Manager:sd,Socket:Vm,io:El,connect:El});const Xi="";async function le(e,{method:s="GET",token:i,body:l,headers:d={}}={}){const f=await fetch(`${Xi}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await f.json().catch(()=>({}));if(!f.ok){const x=new Error(h.error||`Falha na requisição (${f.status})`);throw x.status=f.status,x}return h}const Le={login(e,s){return le("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return le("/api/auth/me",{token:e})},logout(e){return e?le("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return le("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return le("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:d}){return le("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:d}})},updateUser(e,s,i){return le(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return le(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:s="ALL",q:i="",machineId:l=null,limit:d=100,offset:f=0}={}){const h=new URLSearchParams;s&&s!=="ALL"&&h.set("category",String(s)),i&&String(i).trim()&&h.set("q",String(i).trim()),l&&h.set("machine_id",String(l)),d&&h.set("limit",String(d)),f>0&&h.set("offset",String(f));const x=h.toString();return le(`/api/audit-logs${x?`?${x}`:""}`,{token:e})},getInventoryChanges(e,{machineId:s,limit:i=120}={}){const l=new URLSearchParams;s&&l.set("machine_id",s),i&&l.set("limit",i);const d=l.toString();return le(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${Xi}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const f=await s.json().catch(()=>({})),h=new Error(f.error||`Falha ao baixar instalador (${s.status})`);throw h.status=s.status,h}const i=await s.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return le(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return le("/api/units",{token:e})},createUnit(e,s){return le("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return le(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return le(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return le(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return le(`/api/units/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return le(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return le(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return le(`/api/sectors/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const d=l.toString();return le(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,s){return le(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return le(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s){return le(`/api/machines/${s}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return le("/api/agent/version")},updateMachineAgent(e,s){return le(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return le("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:d,sort:f,limit:h}={}){const x=new URLSearchParams;s&&s!=="ALL"&&x.set("filter",s),i&&x.set("unit_id",String(i)),l&&x.set("neighborhood",l),d&&x.set("q",d),f&&x.set("sort",f),h&&x.set("limit",String(h));const b=x.toString();return le(`/api/messages/inbox${b?`?${b}`:""}`,{token:e})},getMachineMessages(e,s){return le(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return le(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return le(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return le(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return le("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return le(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:d}){return le("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:d}})},getAlerts(e){return le("/api/alerts",{token:e})},getPolicyCatalog(e){return le("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return le("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return le(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return le(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return le(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return le("/api/policies",{token:e})},createPolicy(e,s){return le("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return le(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return le(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return le(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return le("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return le("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${Xi}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const h=await s.json().catch(()=>({})),x=new Error(h.error||`Falha ao baixar script (${s.status})`);throw x.status=s.status,x}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=d,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const d=l.toString();return le(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return le(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return le(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return le(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return le("/api/remote/recordings/storage",{token:e})},getRemoteSessionRecording(e,s){return le(`/api/remote/sessions/${encodeURIComponent(s)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,s,i){const l=await fetch(`${Xi}/api/remote/sessions/${encodeURIComponent(s)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),f=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw f.status=l.status,f}return l.blob()},verifyRemoteSessionRecording(e,s){return le(`/api/remote/sessions/${encodeURIComponent(s)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,s,i="webm"){return le(`/api/remote/sessions/${encodeURIComponent(s)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:d}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),d&&f.set("search",d);const h=f.toString()?`?${f.toString()}`:"";return le(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return le(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return le(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,s){return le("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return le(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return le(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return le(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return le(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return le(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return le(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return le(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:d}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),d&&f.set("limit",String(d));const h=f.toString()?`?${f.toString()}`:"";return le(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,s){return le(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(s)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),le(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return le(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return le("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return le("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return le(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return le(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return le(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return le(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null}={}){const h=new URLSearchParams;return s&&h.set("preset",s),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),f&&f!=="ALL"&&h.set("neighborhood",String(f)),le(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const x=new URLSearchParams;s&&x.set("preset",s),i&&x.set("start_date",i),l&&x.set("end_date",l),d&&d!=="ALL"&&x.set("unit_id",String(d)),f&&f!=="ALL"&&x.set("neighborhood",String(f)),Array.isArray(h)&&h.length>0&&x.set("sections",h.join(","));const b=await fetch(`${Xi}/api/reports/executive/xlsx?${x.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!b.ok){let J=`Falha ao gerar planilha Excel (${b.status})`;try{const te=await b.json();te!=null&&te.error&&(J=te.error)}catch{}throw new Error(J)}const D=await b.blob(),T=b.headers.get("Content-Disposition")||"",H=/filename="?([^"]+)"?/i.exec(T),L=H?H[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:D,filename:L}},auditExecutiveReportExport(e,s){return le("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return le("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return le("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return le(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return le(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return le("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function zy(e,s={}){const l=El("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function Ie({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Al({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Eu(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function _l(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Tl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Zr(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Cl(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Ed(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function od(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function hh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function mh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function id(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function gh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Gm(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Ly(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Es(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Pl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function Ko(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Oy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function Fy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function ro(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Dy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function By(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Hy(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function qm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Km(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function _d(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function na(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Vo(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Jn(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Ml(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Js(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function js(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Cd(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Ym(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Uy(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Qm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function _s(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function _u(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Cu(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function xh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function yh(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Yv(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Wy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Vy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Qv(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Gy(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function bh(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function qy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function il(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Xv(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Jv(e){return r.jsx(Ie,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Zv(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function ew(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function vh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Ky(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function tw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function nw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function rw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function wh(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const Yy=aa`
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
    animation: ${Yy} 3.2s linear infinite;
  }
`,s1=N.div`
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
`;function h1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=w.useState(""),[d,f]=w.useState(""),[h,x]=w.useState(!1),[b,D]=w.useState(!1),[T,H]=w.useState(""),[L,J]=w.useState("checking"),te=!1;w.useEffect(()=>{let U=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{U&&J((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{U&&J("down")}),()=>{U=!1,E.abort()}},[]);async function re(U){U.preventDefault(),H("");const E=i.trim();if(!E||!d){H("Informe seu e-mail e senha para continuar.");return}D(!0);try{await e(E,d)}catch(I){H((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{D(!1)}}const F=L==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:L==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(Qy,{children:[r.jsxs(Xy,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(Jy,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Al,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(Zy,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(e1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(t1,{children:[r.jsxs(n1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(_d,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(r1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(s1,{children:[r.jsxs($u,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(na,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs($u,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(na,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs($u,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(na,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(o1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(i1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(a1,{children:[r.jsx(Al,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(l1,{children:[r.jsxs(c1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(T||s)&&r.jsxs(p1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(ro,{size:16})}),r.jsx("span",{children:T||s})]}),r.jsxs(u1,{onSubmit:re,noValidate:!0,children:[r.jsxs(Sh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:U=>l(U.target.value),disabled:b,required:!0})})]}),r.jsxs(Sh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:U=>f(U.target.value),disabled:b,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>x(U=>!U),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:b,children:h?r.jsx(Km,{size:17}):r.jsx(qm,{size:17})})]})]}),r.jsx(d1,{type:"submit",disabled:b,children:b?"Validando credenciais...":"Entrar no painel"})]}),te]}),r.jsxs(f1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:F.color}}),r.jsx("span",{children:F.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const jh=86400,m1=180,g1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],wt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},sw="#2563EB",Ji="#0F766E",ow="#475569",Xm={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},x1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function Jm(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&Xm[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function kh(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):Jm(e);return Xm[s]||"Desktop"}function Iu(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function iw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],f=Math.max(5,s-d.length-1);return`${i.slice(0,f)}…${d}`}return`${i.slice(0,s-1)}…`}function Zm(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(d),h=l&&f?Math.max(0,Math.floor((s-d)/1e3)):null,x=!!(l&&f&&h>=jh),b=vd(e==null?void 0:e.agent_version,"2.3.0"),D=e==null?void 0:e.idle_seconds,T=!l&&!b&&D!==null&&D!==void 0&&Number.isFinite(Number(D)),H=T?Math.max(0,Math.floor(Number(D))):null,L=!!(T&&H>=m1),J=!!(T&&H>=jh),te=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),re=x?"OFFLINE_24H":i,F=wt[re]||wt.NORMAL;let U="ONLINE",E="ONLINE";if(i==="CRITICAL")U="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")U="ATENÇÃO",E="ATENÇÃO";else if(l)if(f){const ce=Iu(h);U=`OFFLINE · ${ce}`,E=x?`OFF · ${ce}`:`OFFLINE · ${ce}`}else U="OFFLINE",E="OFFLINE";else L&&(U="ONLINE · OCIOSO",E="OCIOSO");let I=15;return i==="CRITICAL"?I=90:x?I=72:i==="WARNING"?I=58:l?I=34:L&&(I=24),te>0&&(I+=50+Math.min(20,te*4)),{rawHealth:i,visualKey:re,visual:F,isOnline:!l,isOffline:l,isOffline24h:x,hasValidLastSeen:f,offlineSeconds:h,offlineDurationShort:l&&f?Iu(h):null,hasReliableIdle:T,idleSeconds:H,idleDurationShort:T&&H>=60?Iu(H):null,isOnlineIdle:L,isIdle24h:J,pendingMessages:te,statusLabel:U,compactStatusLabel:E,priority:I}}function y1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=Zm(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function b1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=Zm(l,s);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Nh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],v1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Ko},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Ym},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Cd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Uy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Es},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Qm},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Pl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:id},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Es},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:js}};function Li(e){const s=v1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:be((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:be((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Oy}}const w1=aa`
  from { opacity: 0; }
  to { opacity: 1; }
`,S1=aa`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,$d=aa`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,j1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Eh(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function al(e,s=80,i=92){return e>=i?fe.colors.status.CRITICAL:e>=s?fe.colors.status.WARNING:fe.colors.textPrimary}function ll(e,s=80,i=92,l=fe.colors.brandPrimary){return e>=i?fe.colors.status.CRITICAL:e>=s?fe.colors.status.WARNING:l}const _h=N.aside`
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
`,R1=N.div`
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
`,A1=N.div`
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
`,T1=N.div`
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
`,Ph=N.button`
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
`,Oi=N.div`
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
`,Fi=N.div`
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
`,Di=N.div`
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
`,Bi=N.div`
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
`,Mh=N.div`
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
`,Lo=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Oo=N.div`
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
`,mn=N.button`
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
`;function Hi(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return s&&d>0?`${l}m ${d}s`:`${l} min`;const f=Math.floor(l/60),h=l%60;if(f<24)return h>0?`${f}h ${h}m`:`${f}h`;const x=Math.floor(f/24),b=f%24;return b>0?`${x}d ${b}h`:`${x} dia(s)`}function sb(e){const s=be(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(f=>f.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const f of i){const h=f.indexOf(":");h>0&&h<36&&h<f.length-1?l.push({label:f.slice(0,h).trim(),value:f.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function zh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:fe.colors.status.CRITICAL,bg:fe.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:fe.colors.status.CRITICAL,bg:fe.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:fe.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:fe.colors.status.WARNING,bg:fe.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:fe.colors.status.NORMAL,bg:fe.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function ob({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:f}=w.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),x=400,b=36,D=(x-6)/Math.max(1,h.length-1),T=F=>h.map((U,E)=>{const I=Math.min(100,Math.max(0,Number(U[F]||0)));return{x:Number((E*D+2).toFixed(1)),y:Number((b-I/100*(b-8)-4).toFixed(1))}}),H=T("cpu_usage_pct"),L=T("ram_usage_pct"),J=F=>F.map((U,E)=>`${E===0?"M":"L"}${U.x},${U.y}`).join(" "),te=J(H),re=`${te} L${H[H.length-1].x},${b} L${H[0].x},${b} Z`;return{cpuPath:te,cpuAreaPath:re,ramPath:J(L),lastCpuPt:H[H.length-1]}},[s,e]);return r.jsxs(T1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:fe.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:fe.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&r.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function ul(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function ib({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:f,requestedTab:h=null,policySyncNonce:x=0,remoteSyncNonce:b=0,energySyncNonce:D=0,onManageMachinePolicies:T=null,onOpenRemoteSettings:H=null,onDispatchTask:L,onLoadPrinters:J,onRefreshTelemetryNow:te,onUpdateMachineAgent:re,onSendMessage:F,onAckMessages:U=null,onUpdateLocation:E,onDeleteMachine:I,onFocusCamera:ce,onClose:G=null}){var Ct,dn,Te,Nt,ss,zr,jr,pn,kr,An,Nr;const[pe,ne]=w.useState(null),[oe,g]=w.useState(null),[ge,$e]=w.useState(null),[xe,W]=w.useState(null),[ie,Pe]=w.useState(!1),[Ce,ke]=w.useState({idle:"",active:""}),[R,B]=w.useState(!1),[K,v]=w.useState(!1),[_,de]=w.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[ue,Me]=w.useState(!1),[me,he]=w.useState(""),[we,Ae]=w.useState(!1),[z,Be]=w.useState(null),[Re,lt]=w.useState(null),[Lt,ft]=w.useState(null),[Ot,tr]=w.useState("ALL"),[it,on]=w.useState(!1),[Xe,Rt]=w.useState("DIAG"),[Ut,an]=w.useState(!1),[St,$n]=w.useState(null),[xn,Dn]=w.useState(Date.now()),[Ve,xt]=w.useState(null),[jt,_t]=w.useState({open:!1,task:null}),[nr,In]=w.useState(!1),Bn=w.useRef(null),Jt=w.useRef(null),rr=w.useRef(0),vr=w.useRef(0);function Hn(){vr.current=rr.current,lt(null)}w.useEffect(()=>{const C=setInterval(()=>Dn(Date.now()),1e3);return()=>clearInterval(C)},[]);const ot=((Ct=s==null?void 0:s.machine)==null?void 0:Ct.id)||null;w.useEffect(()=>{if(!e||!ot){g(null);return}let C=!1;return Le.getMachineEffectivePolicy(e,ot).then(Y=>{C||g(Y||null)}).catch(()=>{C||g(null)}),()=>{C=!0}},[e,ot,x]),w.useEffect(()=>{if(!e||!ot){W(null),Pe(!1);return}let C=!1;return Le.getMachineEnergyDetail(e,ot,30).then(Y=>{var ye,Ne;C||(W(Y||null),ke({idle:((ye=Y==null?void 0:Y.calibration)==null?void 0:ye.custom_idle_watts)!=null?String(Y.calibration.custom_idle_watts):"",active:((Ne=Y==null?void 0:Y.calibration)==null?void 0:Ne.custom_active_watts)!=null?String(Y.calibration.custom_active_watts):""}))}).catch(()=>{C||W(null)}),()=>{C=!0}},[e,ot,D]),w.useEffect(()=>{if(!e||!ot){$e(null);return}let C=!1;return Le.getMachineRemoteStatus(e,ot).then(Y=>{C||($e(Y||null),Y&&!Y.active_session&&de(ye=>ye.open&&ye.step==="ACTIVE"&&!ye.busy?(Be({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ye))}).catch(()=>{C||$e(null)}),()=>{C=!0}},[e,ot,b]),w.useEffect(()=>{de({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[ot]);async function V(){if(!(!e||!ot))try{const C=await Le.getMachineRemoteStatus(e,ot);$e(C||null)}catch{}}async function nt(C){var Y,ye;if(C&&C.preventDefault&&C.preventDefault(),!(!e||!ot)){de(Ne=>({...Ne,busy:!0,error:""}));try{const Ne=await Le.startRemoteSession(e,ot,{reason:_.reason.trim()});if(de(qe=>({...qe,open:!0,step:"ACTIVE",busy:!1,error:"",session:Ne.session||null,connection:Ne.connection||null,showPassword:!1,copiedPass:!1})),V(),(Y=Ne==null?void 0:Ne.connection)!=null&&Y.launch_uri&&typeof window<"u"&&!((ye=window.navigator)!=null&&ye.webdriver))try{const qe=document.createElement("iframe");qe.style.display="none",qe.src=Ne.connection.launch_uri,document.body.appendChild(qe),setTimeout(()=>{try{qe.remove()}catch{}},2500)}catch{}}catch(Ne){de(qe=>({...qe,busy:!1,error:Ne.message}))}}}async function kt(C){if(!(!e||!C)){de(Y=>({...Y,ending:!0,error:""}));try{await Le.endRemoteSession(e,C),$e(Y=>Y&&{...Y,active_session:null}),de({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Be({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),V()}catch(Y){de(ye=>({...ye,ending:!1,error:Y.message}))}}}w.useEffect(()=>()=>{Jt.current&&clearTimeout(Jt.current)},[]);const Cs=!!(Re||Ve!=null&&Ve.open||jt.open||nr||_.open);w.useEffect(()=>{if(!Cs)return;function C(Y){Y.key==="Escape"&&(Re?Hn():_.open?de(ye=>({...ye,open:!1})):Ve!=null&&Ve.open?xt(null):jt.open?_t({open:!1,task:null}):nr&&In(!1))}return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[Cs,Re,Ve==null?void 0:Ve.open,jt.open,nr]),w.useEffect(()=>{Xe==="CHAT"&&Bn.current&&(Bn.current.scrollTop=Bn.current.scrollHeight)},[l.length,Xe]);const sr=((dn=s==null?void 0:s.machine)==null?void 0:dn.id)||null,ln=Math.max(0,Number(((Te=s==null?void 0:s.machine)==null?void 0:Te.pending_messages_count)||0)),ct=w.useRef("");w.useEffect(()=>{an(!1),ft(null),ct.current=""},[sr]),w.useEffect(()=>{if(Xe!=="CHAT"||it||!sr||ln<=0||!U||(f==null?void 0:f.role)==="VIEWER")return;const C=`${sr}:${ln}:${l.length}`;ct.current!==C&&(ct.current=C,U(sr))},[Xe,it,sr,ln,l.length,U,f==null?void 0:f.role]),w.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(Rt(h.tab),on(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const ut=((Nt=s==null?void 0:s.tasks)==null?void 0:Nt[0])||null;w.useEffect(()=>{if(!(!ut||!Re)&&(Re.taskId===ut.task_id||Re.taskCode===ut.task_code&&Re.status==="RUNNING")&&ut.output_summary){const C={...Re,taskId:ut.task_id,status:ut.status||"COMPLETED",summary:be(ut.output_summary),timestamp:new Date(ut.completed_at||ut.issued_at||Date.now()).toLocaleTimeString("pt-BR")};lt(C),ft(C),Be({type:"ok",text:`${Re.title}: ${be(ut.output_summary)}`})}},[ut==null?void 0:ut.task_id,ut==null?void 0:ut.status,ut==null?void 0:ut.output_summary]);function Un(C,Y){var Ne;const ye=String(Y||"").trim();ye&&((Ne=navigator==null?void 0:navigator.clipboard)!=null&&Ne.writeText&&navigator.clipboard.writeText(ye).catch(()=>{}),$n(C),Jt.current&&clearTimeout(Jt.current),Jt.current=setTimeout(()=>$n(null),1800))}const ee=(s==null?void 0:s.machine)||null;if(!ee)return r.jsx(_h,{$collapsed:it,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(Ch,{style:{borderBottom:"none"},children:[r.jsx($h,{children:"Aguardando agentes"}),r.jsx(Rh,{children:"Nenhuma estação selecionada"}),r.jsx(Ah,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:wr=[],telemetry:or=[],telemetryHistory:Tr=[]}=s,Rn=or.length>0?or:Tr,At=Rn[0]||null,cn=Number(ee.cpu_usage_pct)>0?Number(ee.cpu_usage_pct):Number((At==null?void 0:At.cpu_usage_pct)||0),un=Number(ee.ram_usage_pct)>0?Number(ee.ram_usage_pct):Number((At==null?void 0:At.ram_usage_pct)||0),Wn=Number(ee.disk_usage_pct)>0?Number(ee.disk_usage_pct):Number((At==null?void 0:At.disk_usage_pct)||0),Kt=Number(ee.temperature_c)>0?Number(ee.temperature_c):Number((At==null?void 0:At.temperature_c)||0),oo=fe.colors.status[ee.health_status]||fe.colors.status.NORMAL,Pr=fe.colors.statusBg[ee.health_status]||"rgba(30, 36, 32, 0.06)",Zt=Math.max(0,Number(ee.idle_seconds||0)),yn=ee.health_status==="OFFLINE",ts=ee.last_seen_at?Math.max(0,Math.floor((xn-new Date(ee.last_seen_at).getTime())/1e3)):0,ni=ee.last_seen_at?Math.max(0,Math.floor((xn-new Date(ee.last_seen_at).getTime())/1e3)):0,Mr=!yn&&Zt>0?Zt+Math.min(ni,3):Zt,ns=vd(ee.agent_version,"2.3.0"),$s=Hi(ee.uptime_seconds||0,!1),bn=yn?ts>=86400?{badge:"Inativo >24h",alertIcon:!0,color:fe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Hi(ts)}`}:{badge:"Offline",alertIcon:!1,color:fe.colors.status.OFFLINE,bg:fe.colors.bgSurfaceSubtle,headline:`Desligado há ${Hi(ts)}`}:Mr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:fe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Hi(Mr)}`}:ns?{badge:Eh(ee.agent_version||"2.2.0"),alertIcon:!1,color:fe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Mr<180?{badge:`Ligado ${$s}`,alertIcon:!1,color:fe.colors.status.NORMAL,bg:fe.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${$s}`,alertIcon:!1,color:fe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Hi(Mr)}`};async function io(){Me(!0),Be(null);try{const C=await te(ee.id);Be({type:"ok",text:C.message||"Telemetria atualizada em tempo real."})}catch(C){Be({type:"err",text:`Falha na coleta: ${C.message}`})}finally{Me(!1)}}async function Sr(C){if(C.preventDefault(),!(!me.trim()||!F)){Ae(!0);try{await F(ee.id,me.trim()),Be({type:"ok",text:`Mensagem enviada para ${ee.hostname}.`}),he("")}catch(Y){Be({type:"err",text:`Falha ao enviar mensagem: ${Y.message}`})}finally{Ae(!1)}}}async function at(C){const Y=C.target.value;if(!Y||!E)return;const[ye,Ne]=Y.split(":").map(Number);if(!(!ye||!Ne))try{await E(ee.id,{unitId:ye,sectorId:Ne}),an(!1),Be({type:"ok",text:"Localização da estação atualizada."})}catch(qe){Be({type:"err",text:`Erro ao mover estação: ${qe.message}`})}}async function ri(C){if(C.code==="INSTALL_APPROVED_PRINTER"){Vn(C);return}if(C.code==="REBOOT_WORKSTATION"){_t({open:!0,task:C});return}await vn(C)}async function vn(C,Y={}){var Ue,ze;const Ne=Li(C).label||be(C.title),qe=++rr.current,Ze=Ke=>{ft(Ke),vr.current!==qe&&lt(Ke)};ne(C.code),Be({type:"busy",text:`Executando "${Ne}" em ${ee.hostname}...`});const Tt={taskId:null,taskCode:C.code,title:Ne,status:"RUNNING",summary:`Enviando "${Ne}" para o Agente Windows (${ee.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:Y};lt(Tt),ft(Tt);try{if(C.code==="SYNC_TELEMETRY_NOW"&&te){const $t=await te(ee.id),Tn=`Estação: ${ee.hostname} | IPv4: ${ee.ip_address} | CPU: ${cn.toFixed(1)}% | RAM: ${un.toFixed(1)}% | Disco: ${Wn.toFixed(1)}% | Temperatura: ${Kt>0?`${Kt.toFixed(1)}°C`:"N/D"}`;Be({type:"ok",text:$t.message||Tn}),Ze({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:C.code,title:Ne,status:"COMPLETED",summary:Tn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:Y});return}if(C.code==="UPDATE_AGENT"&&re){const Tn=(await re(ee.id)).message||"Atualização OTA silenciosa despachada para o computador.";Be({type:"ok",text:`${Ne}: ${Tn}`}),Ze({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:C.code,title:Ne,status:"COMPLETED",summary:Tn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:Y});return}const Ke=await L({machineId:ee.id,taskCode:C.code,parameters:Y}),Yt=((Ue=Ke==null?void 0:Ke.task)==null?void 0:Ue.status)||"DISPATCHED",Ft=Yt==="DISPATCHED"||Yt==="PENDING";Be({type:Ft?"busy":Yt==="FAILED"?"err":"ok",text:Ft?`Ordem enfileirada para ${ee.hostname} (aguardando execução real do agente).`:`Retorno de ${ee.hostname}: ${be(((ze=Ke==null?void 0:Ke.task)==null?void 0:ze.output_summary)||Yt)}`}),Ke!=null&&Ke.task&&Ze({taskId:Ke.task.task_id,taskCode:Ke.task.task_code,title:Ne,status:Yt,summary:be(Ke.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ke.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:Y})}catch(Ke){Be({type:"err",text:`Falha: ${Ke.message}`}),Ze({taskId:null,taskCode:C.code,title:Ne,status:"FAILED",summary:`Erro ao despachar comando: ${Ke.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:Y})}finally{ne(null)}}async function Vn(C){xt({open:!0,task:C,loading:!0,printers:[],selectedId:null,error:null});try{const Y=J?await J(ee.unit_id,ee.id):[];xt(ye=>{var Ne;return ye&&{...ye,loading:!1,printers:Y,selectedId:((Ne=Y[0])==null?void 0:Ne.id)??null,error:Y.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(Y){const ye=String((Y==null?void 0:Y.message)||""),Ne=/Rota n[ãa]o encontrada|404/i.test(ye);xt(qe=>qe&&{...qe,loading:!1,error:Ne?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ye}`})}}async function rs(){if(!Ve)return;const C=Ve.printers.find(ye=>ye.id===Ve.selectedId);if(!C)return;const Y=Ve.task;xt(null),await vn(Y,{printer_ip:C.ip_address,printer_name:C.name})}async function ao(){const C=jt.task;_t({open:!1,task:null}),C&&await vn(C)}const rt=i.length>0&&!!E&&(f==null?void 0:f.role)!=="VIEWER";return r.jsxs(r.Fragment,{children:[r.jsxs(_h,{$collapsed:it,"aria-label":"Painel inspetor do computador",children:[r.jsxs(Ch,{children:[r.jsxs(k1,{children:[r.jsxs(N1,{children:[r.jsxs($h,{children:["#",ee.id," · ",Eh(ee.agent_version)]}),r.jsxs(Ih,{$color:oo,$bgColor:Pr,children:[r.jsx("span",{className:"dot"}),j1[ee.health_status]||ee.health_status]})]}),r.jsxs(E1,{children:[r.jsx(Kr,{type:"button",onClick:ce,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Ly,{size:15})}),r.jsx(Kr,{type:"button","data-desktop-only-tool":"true",onClick:()=>on(C=>!C),title:it?"Expandir painel":"Recolher painel","aria-label":it?"Expandir painel":"Recolher painel",children:it?r.jsx(Ed,{size:15}):r.jsx(od,{size:15})}),I&&(f==null?void 0:f.role)!=="VIEWER"&&r.jsx(Kr,{type:"button",$danger:!0,onClick:()=>In(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Tl,{size:15})}),G&&r.jsx(Kr,{type:"button","data-drawer-close":"true",onClick:G,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Zr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Rh,{children:be(ee.hostname)}),r.jsxs(Ah,{children:[r.jsxs("span",{className:"loc-text",title:`${be(ee.unit_name)} · ${be(ee.sector_name)}`,children:[be(ee.unit_name)," · ",be(ee.sector_name)]}),rt&&!it&&r.jsxs(_1,{type:"button",$open:Ut,onClick:()=>an(C=>!C),"aria-expanded":Ut,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Ml,{size:11}),r.jsx("span",{children:Ut?"Fechar":"Mover"})]})]})]}),Ut&&rt&&!it&&r.jsx(C1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${ee.unit_id}:${ee.sector_id}`,onChange:at,children:i.map(C=>(C.sectors||[]).map(Y=>r.jsxs("option",{value:`${C.id}:${Y.id}`,children:[be(C.name)," — ",be(Y.name)]},`${C.id}:${Y.id}`)))}),r.jsxs($1,{$bg:bn.bg,$color:bn.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:bn.headline})]}),r.jsxs("span",{className:"act-right",children:[bn.alertIcon&&r.jsx(ro,{size:12}),r.jsx("span",{children:bn.badge})]})]})]}),!it&&r.jsxs(I1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Ru,{type:"button",role:"tab","aria-selected":Xe==="DIAG",$active:Xe==="DIAG",onClick:()=>Rt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Ru,{type:"button",role:"tab","aria-selected":Xe==="ACTIONS",$active:Xe==="ACTIONS",onClick:()=>Rt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),F&&r.jsxs(Ru,{type:"button",role:"tab","aria-selected":Xe==="CHAT",$active:Xe==="CHAT",$highlight:ln>0,"data-drawer-chat-tab":"true",onClick:()=>Rt("CHAT"),children:[r.jsx("span",{children:"Chat"}),ln>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:ln})]})]}),r.jsxs(R1,{ref:Xe==="CHAT"?Bn:null,children:[(it||Xe==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsxs(A1,{children:[r.jsxs(cl,{$tone:al(cn,80,92),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[cn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,cn)}%`,background:ll(cn,80,92)}})})]}),r.jsxs(cl,{$tone:al(un,80,92),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[un.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,un)}%`,background:ll(un,80,92,fe.colors.brandPrimaryLight)}})})]}),r.jsxs(cl,{$tone:al(Wn,82,92),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[Wn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Wn)}%`,background:ll(Wn,82,92,fe.colors.status.OFFLINE)}})})]}),r.jsxs(cl,{$tone:Kt>0?al(Kt,75,85):fe.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Kt>0?`${Kt.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Kt>0?Math.min(100,Kt/95*100):0}%`,background:ll(Kt,75,85,fe.colors.brandPrimaryLight)}})})]})]}),yn&&r.jsxs(M1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",ee.last_seen_at?new Date(ee.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!it&&r.jsxs(r.Fragment,{children:[r.jsx(ob,{telemetryHistory:Rn}),r.jsxs(P1,{children:[r.jsxs(Yr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Tu,{type:"button",$copied:St==="ip",onClick:()=>Un("ip",ee.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:ee.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:St==="ip"?r.jsx(Jn,{size:13}):r.jsx(Vo,{size:12})})]})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:ee.mac_address?r.jsxs(Tu,{type:"button",$copied:St==="mac",onClick:()=>Un("mac",ee.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:ee.mac_address}),r.jsx("span",{className:"copy-ico",children:St==="mac"?r.jsx(Jn,{size:13}):r.jsx(Vo,{size:12})})]}):r.jsx("span",{style:{color:fe.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:ee.spooler_running?fe.colors.status.NORMAL:fe.colors.status.CRITICAL},children:[r.jsx(Es,{size:13}),r.jsx("span",{children:ee.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[be(ee.manufacturer||"N/D")," ",be(ee.model||"")]})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:ee.serial_number?r.jsxs(Tu,{type:"button",$copied:St==="serial",onClick:()=>Un("serial",ee.serial_number),title:`Copiar serial (confiança ${ee.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:ee.serial_number}),r.jsx("span",{style:{color:fe.colors.textMuted,fontSize:"0.68rem"},children:ee.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:St==="serial"?r.jsx(Jn,{size:13}):r.jsx(Vo,{size:12})})]}):r.jsx("span",{style:{color:fe.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(f==null?void 0:f.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:K,value:Jm(ee),onChange:async C=>{const Y=C.target.value;if(!(!e||!ot)){v(!0);try{await Le.updateMachineChassisType(e,ot,Y),Be({type:"ok",text:`Tipo atualizado para ${kh(Y)} (mapa 3D e energia sincronizados).`})}catch(ye){Be({type:"err",text:ye.message})}finally{v(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${fe.colors.borderStrong}`,background:fe.colors.bgSurface,color:fe.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:x1.map(C=>r.jsx("option",{value:C.value,children:C.label},C.value))}):r.jsx("span",{children:kh(ee)})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:be(ee.cpu_model||ee.processor||"Não informado")})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[(Number(ee.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",ee.disk_total_gb||0," GB ",ee.disk_type||"N/D"]})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:be(ee.os_version||"Windows")})]})]}),xe&&(()=>{var Ue,ze,Ke,Yt;const C=xe.live_estimate||{},Y=xe.installed_projection||{},ye=xe.period_summary||{},Ne=xe.hardware_profile||{},qe=(f==null?void 0:f.role)==="ADMIN_N2",Ze=Ne.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ne.power_plan==="POWER_SAVER"?"Economia":Ne.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function Tt(Ft=!1){if(!(!e||!ot)){B(!0);try{const $t=await Le.updateMachineEnergyCalibration(e,ot,Ft?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:Ce.idle!==""?Number(Ce.idle):null,custom_active_watts:Ce.active!==""?Number(Ce.active):null});$t!=null&&$t.detail&&W($t.detail),Pe(!1),Be({type:"ok",text:Ft?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch($t){Be({type:"err",text:$t.message})}finally{B(!1)}}}return r.jsxs(Th,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(js,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:C.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:C.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:C.total_watts>0?`${Math.round(C.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ye.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ye.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(Y.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(Y.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ye.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ye.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ye.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Ue=C.breakdown)==null?void 0:Ue.cpu_watts)||0),"W · Plataforma"," ",Math.round((((ze=C.breakdown)==null?void 0:ze.platform_watts)||0)+(((Ke=C.breakdown)==null?void 0:Ke.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Yt=C.breakdown)==null?void 0:Yt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Ze})]}),Array.isArray(C.warnings)&&C.warnings.length>0&&r.jsx("div",{className:"ps-event",children:C.warnings[0]}),ie&&qe?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:Ce.idle,onChange:Ft=>ke($t=>({...$t,idle:Ft.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:Ce.active,onChange:Ft=>ke($t=>({...$t,active:Ft.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:R,onClick:()=>Tt(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:R,onClick:()=>Pe(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:R,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>Tt(!1),children:R?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[xe.city_name||"Ipojuca - PE"," · R$ ",Number(xe.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),qe&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>Pe(!0),children:"Calibrar (W)"})]})]})})()]})]}),!it&&Xe==="ACTIONS"&&(()=>{var $t,Tn,Is,os,Lr,wn;const C=Nh.map(st=>({...st,items:d.filter(et=>Li(et).group===st.id)})).filter(st=>st.items.length>0&&(Ot==="ALL"||Ot===st.id)),Y=(($t=oe==null?void 0:oe.sync)==null?void 0:$t.status)||"NONE",ye=Y==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:Y==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:Y==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ne=((Tn=oe==null?void 0:oe.blocked_domains)==null?void 0:Tn.length)||0,qe=((Is=oe==null?void 0:oe.blocked_apps)==null?void 0:Is.length)||0,Ze=((os=oe==null?void 0:oe.allowed_domains)==null?void 0:os.length)||0,Tt=(f==null?void 0:f.role)==="ADMIN_N2"&&!!T,Ue=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",ze=(ge==null?void 0:ge.active_session)||null,Ke=!!(ge!=null&&ge.can_connect),Yt=!!(ge!=null&&ge.config_enabled),Ft=ze?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:Yt?ge!=null&&ge.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ke?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[ge&&r.jsxs(L1,{$active:!!ze,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(il,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":ze?"ACTIVE":Yt?Ke?"READY":ge.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Ft.bg,color:Ft.color},children:Ft.label})]}),r.jsx("div",{className:"ra-meta",children:Ke?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:ul(ge.rustdesk_id)}),ge.rustdesk_version?` · v${ge.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):Yt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),ge.last_error&&r.jsx("div",{className:"ra-error",children:be(ge.last_error)}),ze&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:be(ze.user_name||"TI")}),ze.reason?` · ${be(ze.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:Ue?r.jsxs(r.Fragment,{children:[Ke?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>de({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(il,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):H&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:fe.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>H(),children:"Configurar Acesso Remoto"}),ze&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:_.ending,onClick:()=>kt(ze.session_uuid),children:[r.jsx(js,{size:12}),r.jsx("span",{children:_.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:fe.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),oe&&r.jsxs(Th,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Ne+qe>0?r.jsx(Vy,{size:13}):r.jsx(_d,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":Y,style:{background:ye.bg,color:ye.color},children:ye.label})]}),r.jsx("div",{className:"ps-counts",children:Ne+qe>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Ne})," ",Ne===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:qe})," ",qe===1?"programa bloqueado":"programas bloqueados",Ze>0?` · ${Ze} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),Y==="ERROR"&&((Lr=oe.sync)==null?void 0:Lr.last_error)&&r.jsx("div",{className:"ps-error",children:be(oe.sync.last_error)}),((wn=oe.sync)==null?void 0:wn.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",be(oe.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(oe.matched_policies||[]).length>0?`Regras: ${oe.matched_policies.map(st=>be(st.name)).slice(0,2).join(", ")}${oe.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Tt&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>T(ee),children:"Gerenciar bloqueios"})]})]}),r.jsxs(B1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(H1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(Ph,{type:"button",$active:Ot==="ALL",onClick:()=>tr("ALL"),children:["Todas (",d.length,")"]}),Nh.map(st=>r.jsx(Ph,{type:"button",$active:Ot===st.id,onClick:()=>tr(st.id),children:st.id==="SYSTEM"?"Sistema":st.label},st.id))]}),C.map(st=>r.jsxs(U1,{children:[r.jsxs(W1,{children:[r.jsx("span",{children:st.label}),r.jsx("span",{className:"grp-count",children:st.items.length})]}),r.jsx(V1,{children:st.items.map(et=>{const Pn=et.permittedForCurrentUser,ir=pe===et.code,Sn=Li(et),si=Sn.Icon,lo=et.riskLevel==="MEDIUM"||et.riskLevel==="HIGH";return r.jsxs(G1,{type:"button",$risk:et.riskLevel,disabled:!Pn||ir,onClick:()=>ri(et),title:be(et.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(si,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Sn.label}),r.jsx("span",{className:"act-sub",children:Sn.subtitle})]}),r.jsx("span",{className:"act-trail",children:Pn?ir?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[lo&&r.jsx("span",{className:"act-risk-pill",children:W0[et.riskLevel]||et.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(od,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},et.code)})})]},st.id))]})})(),!it&&Xe==="CHAT"&&F&&r.jsx(K1,{children:l.length===0?r.jsxs(Y1,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(C=>{const Y=C.direction==="SERVER_TO_CLIENT",ye=C.created_at?new Date(C.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(Q1,{$fromTi:Y,children:r.jsxs(X1,{$fromTi:Y,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:be(C.sender)}),ye&&r.jsx("span",{className:"cb-time",children:ye})]}),r.jsx("div",{children:be(C.message)}),Y&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(C.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(Ky,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(_s,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},C.id)})})]}),!it&&Xe==="DIAG"&&r.jsx(Au,{children:r.jsxs(z1,{type:"button",onClick:io,disabled:ue,children:[r.jsx(Pl,{size:14}),r.jsx("span",{children:ue?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!it&&Xe==="ACTIONS"&&(()=>{const C=wr[0]||null,Y=Lt||(C?{taskId:C.task_id,taskCode:C.task_code,title:Li({code:C.task_code,title:C.task_code}).label,status:C.status||"COMPLETED",summary:be(C.output_summary||"Execução registrada no histórico."),timestamp:new Date(C.completed_at||C.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(qe=>qe.code===C.task_code)||null}:null),ye=Y?zh(Y.status):null,Ne=Y&&(Y.status==="RUNNING"||Y.status==="DISPATCHED"||Y.status==="PENDING");return r.jsx(Au,{children:r.jsxs(q1,{$tone:ye?ye.color:fe.colors.textMuted,$pulsing:!!Ne,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:Y?`Última ação: ${Y.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:Y?`${ye.label} · ${Y.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),Y&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>lt(Y),children:"Ver retorno"})]})})})(),!it&&Xe==="CHAT"&&F&&r.jsx(Au,{children:(f==null?void 0:f.role)!=="VIEWER"?r.jsxs(J1,{onSubmit:Sr,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:me,onChange:C=>he(C.target.value)}),r.jsxs("button",{type:"submit",disabled:we||!me.trim(),children:[r.jsx(Fy,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:fe.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Ve==null?void 0:Ve.open)&&r.jsx(Oi,{onClick:()=>xt(null),children:r.jsxs(Fi,{onClick:C=>C.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Di,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Bi,{$tone:"brand",children:r.jsx(Es,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:be(ee.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:ee.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Kr,{type:"button",onClick:()=>xt(null),"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})})]}),Ve.loading&&r.jsxs(Mh,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(_s,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Ve.error&&r.jsx(Lo,{$tone:"danger",children:Ve.error}),!Ve.loading&&Ve.printers.length>0&&r.jsx(nb,{children:Ve.printers.map(C=>{const Y=C.id===Ve.selectedId;return r.jsxs(rb,{$selected:Y,$source:C.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:Y,onChange:()=>xt(ye=>ye&&{...ye,selectedId:C.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Es,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:C.name}),r.jsx("span",{className:"pr-tag",children:C.source==="NETWORK"?"Rede":C.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[C.ip_address,C.model?` · ${C.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:Y&&r.jsx(Jn,{size:11,strokeWidth:2.4})})]},C.id)})}),r.jsxs(Oo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(mn,{type:"button",onClick:()=>xt(null),children:"Cancelar"}),r.jsx(mn,{type:"button",$variant:"primary",disabled:!Ve.selectedId,onClick:rs,children:"Instalar impressora"})]})]})]})}),jt.open&&r.jsx(Oi,{onClick:()=>_t({open:!1,task:null}),children:r.jsxs(Fi,{onClick:C=>C.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(Di,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Bi,{$tone:"danger",children:r.jsx(js,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Kr,{type:"button",onClick:()=>_t({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})})]}),r.jsxs(Mu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:be(ee.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:ee.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Lo,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(Oo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(mn,{type:"button",onClick:()=>_t({open:!1,task:null}),children:"Cancelar"}),r.jsxs(mn,{type:"button",$variant:"danger",onClick:ao,children:[r.jsx(js,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Re&&(()=>{const Y=Li({code:Re.taskCode,title:Re.title}).Icon,ye=zh(Re.status),Ne=sb(Re.summary),qe=Re.status==="RUNNING"||Re.status==="DISPATCHED"||Re.status==="PENDING",Ze=Re.status==="FAILED"||Re.status==="EXPIRED",Tt=Ze?"error":qe?"active":"done",Ue=Ze?"error":qe?"pending":"done";return r.jsx(Oi,{onClick:Hn,children:r.jsxs(Fi,{onClick:ze=>ze.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Re.title}`,children:[r.jsxs(Di,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Bi,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:r.jsx(Y,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Re.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:be(ee.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:ee.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Re.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(Ih,{$color:ye.color,$bgColor:ye.bg,children:[r.jsx("span",{className:"dot"}),ye.label]}),r.jsx(Kr,{type:"button",onClick:Hn,"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})]})]}),r.jsxs(Z1,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Pu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(Jn,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Pu,{$state:Tt,children:[r.jsx("span",{className:"st-mark",children:Tt==="done"?r.jsx(Jn,{size:10,strokeWidth:2.5}):Tt==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:Tt==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Pu,{$state:Ue,children:[r.jsx("span",{className:"st-mark",children:Ue==="done"?r.jsx(Jn,{size:10,strokeWidth:2.5}):Ue==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Ue==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ne.structured?r.jsx(eb,{children:Ne.items.map((ze,Ke)=>r.jsxs(tb,{children:[r.jsx("dt",{children:ze.label}),r.jsx("dd",{children:ze.value})]},Ke))}):r.jsxs(Mh,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Ze?r.jsx(ro,{size:16}):qe?r.jsx(_s,{size:16}):r.jsx(Jn,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:ye.lead}),r.jsx("span",{className:"on-msg",children:Ne.message})]})]}),r.jsxs(Oo,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(mn,{type:"button",$variant:"ghost",$copied:St==="report",onClick:()=>Un("report",Ne.message),title:"Copiar saída completa da tarefa",children:[St==="report"?r.jsx(Jn,{size:13}):r.jsx(Vo,{size:13}),r.jsx("span",{children:St==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Re.taskRef&&!qe&&r.jsxs(mn,{type:"button",onClick:()=>vn(Re.taskRef,Re.paramsRef||{}),children:[r.jsx(Pl,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(mn,{type:"button",$variant:"primary",onClick:Hn,children:"Fechar"})]})]})]})})})(),nr&&r.jsx(Oi,{onClick:()=>In(!1),children:r.jsxs(Fi,{onClick:C=>C.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Di,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Bi,{$tone:"danger",children:r.jsx(Tl,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover equipamento do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação permanente"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Registrada na auditoria"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Kr,{type:"button",onClick:()=>In(!1),"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})})]}),r.jsxs(Mu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:be(ee.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:ee.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:be(ee.sector_name||"N/D")})]})]}),r.jsx(Lo,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),r.jsxs(Oo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(mn,{type:"button",onClick:()=>In(!1),children:"Cancelar"}),r.jsx(mn,{type:"button",$variant:"danger",onClick:async()=>{In(!1),I&&await I(ee.id)},children:"Confirmar remoção"})]})]})]})}),_.open&&r.jsx(Oi,{onClick:()=>!_.busy&&!_.ending&&de(C=>({...C,open:!1})),children:r.jsxs(Fi,{onClick:C=>C.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Di,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Bi,{$tone:"brand",children:r.jsx(il,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:_.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:be(ee.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",ul(((ss=_.connection)==null?void 0:ss.rustdesk_id)||(ge==null?void 0:ge.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Kr,{type:"button",onClick:()=>de(C=>({...C,open:!1})),"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})})]}),_.error&&r.jsx(Lo,{$tone:"danger",children:_.error}),_.step==="CONFIRM"?r.jsxs("form",{onSubmit:nt,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Mu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:be(ee.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:ul(ge==null?void 0:ge.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(ge==null?void 0:ge.server_host)||"Self-Hosted"})]})]}),r.jsxs(O1,{children:[r.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),r.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:_.reason,onChange:C=>de(Y=>({...Y,reason:C.target.value}))})]}),r.jsx(Lo,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(Oo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(mn,{type:"button",disabled:_.busy,onClick:()=>de(C=>({...C,open:!1})),children:"Cancelar"}),r.jsx(mn,{type:"submit",$variant:"primary",disabled:_.busy,"data-remote-confirm-connect":"true",children:_.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Lo,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(D1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((zr=_.connection)==null?void 0:zr.launch_uri)||"#","data-remote-launch-uri":((jr=_.connection)==null?void 0:jr.launch_uri)||"",children:[r.jsx(il,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((pn=_.connection)==null?void 0:pn.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(F1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:ul((kr=_.connection)==null?void 0:kr.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((An=_.connection)==null?void 0:An.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(Wy,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:_.showPassword?((Nr=_.connection)==null?void 0:Nr.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(mn,{type:"button",onClick:()=>de(C=>({...C,showPassword:!C.showPassword})),children:[_.showPassword?r.jsx(Km,{size:13}):r.jsx(qm,{size:13}),r.jsx("span",{children:_.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(mn,{type:"button",$copied:_.copiedPass,onClick:()=>{var C,Y;(C=_.connection)!=null&&C.session_password&&((Y=navigator.clipboard)==null||Y.writeText(_.connection.session_password).catch(()=>{}),de(ye=>({...ye,copiedPass:!0})),setTimeout(()=>de(ye=>({...ye,copiedPass:!1})),1800))},children:[_.copiedPass?r.jsx(Jn,{size:13}):r.jsx(Vo,{size:13}),r.jsx("span",{children:_.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(Oo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(mn,{type:"button",disabled:_.ending,onClick:()=>de(C=>({...C,open:!1})),children:"Manter aberta"}),r.jsxs(mn,{type:"button",$variant:"danger",disabled:_.ending,"data-remote-end-session":"true",onClick:()=>{var C;return kt((C=_.session)==null?void 0:C.session_uuid)},children:[r.jsx(js,{size:13}),r.jsx("span",{children:_.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Lh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Oh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Fh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function ab(e,s=15){switch(e){case"PRINTER":return r.jsx(Es,{size:s});case"SWITCH":return r.jsx(Cd,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(Ym,{size:s});case"UPS":return r.jsx(js,{size:s});default:return r.jsx(Ko,{size:s})}}function lb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),d=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const cb=N.div`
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
`,Dh=N.span`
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
`,Qr=N.section`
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
`,Bh=N.div`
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
`,Xr=N.button`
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
`,Hh=N.div`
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
`;function Nb({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:f,onDeletedDevice:h,onUpdatedDevice:x,onOpenUnitInMap:b,onOpenProbeMachine:D}){var ue,Me,me,he,we,Ae;const[T,H]=w.useState(null),[L,J]=w.useState(30),[te,re]=w.useState(!0),[F,U]=w.useState(!1),[E,I]=w.useState(!1),[ce,G]=w.useState(null),pe=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ne=(i==null?void 0:i.role)==="ADMIN_N2",oe=w.useCallback(async()=>{if(!(!e||!s))try{const z=await Le.getNetworkDeviceDetail(e,s,L);H(z)}catch(z){G({tone:"danger",text:z.message||"Falha ao carregar ativo de rede."})}finally{re(!1)}},[e,s,L]);if(w.useEffect(()=>{re(!0),G(null),oe()},[oe,l]),!s)return null;const g=(T==null?void 0:T.device)||null,ge=(T==null?void 0:T.snapshots)||[],$e=(T==null?void 0:T.alerts)||[],xe=(T==null?void 0:T.unit_probe)||null,W=(T==null?void 0:T.print_audit)||null,ie=(g==null?void 0:g.metrics)||{},Pe=Lh[g==null?void 0:g.device_type]||Lh.OTHER,Ce=g!=null&&g.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Oh[g==null?void 0:g.health_status]||Oh.UNKNOWN,ke=()=>{var Be;const z=(g==null?void 0:g.ip_address)||(g==null?void 0:g.hostname);z&&((Be=navigator.clipboard)==null||Be.writeText(z).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},R=async()=>{var z;if(!(!g||F)){U(!0),G(null);try{const Be=await Le.probeNetworkDeviceNow(e,g.id);G({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((z=Be.probe_machine)==null?void 0:z.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Be){G({tone:"danger",text:Be.message})}finally{U(!1)}}},B=async()=>{if(!(!g||F)){U(!0),G(null);try{const z=!g.maintenance_mode,Be=await Le.updateNetworkDevice(e,g.id,{maintenance_mode:z});G({tone:"ok",text:z?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),x==null||x(Be.device),await oe()}catch(z){G({tone:"danger",text:z.message})}finally{U(!1)}}},K=async z=>{try{await Le.acknowledgeNetworkAlert(e,z),await oe()}catch(Be){G({tone:"danger",text:Be.message})}},v=async(z,Be)=>{if(!(!pe||F||!z)){U(!0),G(null);try{await Le.dispatchAuthorizedTask(e,{machineId:z,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(g==null?void 0:g.name)||(g==null?void 0:g.ip_address)})`}),G({tone:"ok",text:`Reinício do Spooler enviado para ${Be||"a estação"}. A fila deve normalizar em instantes.`})}catch(Re){G({tone:"danger",text:Re.message||"Falha ao reiniciar spooler."})}finally{U(!1)}}},_=async()=>{if(!(!g||!ne||F)&&window.confirm(`Remover "${g.name}" (${g.ip_address||g.hostname||"sem IP"}) do monitoramento?`)){U(!0);try{await Le.deleteNetworkDevice(e,g.id),h==null||h(g.id),d==null||d()}catch(z){G({tone:"danger",text:z.message}),U(!1)}}},de=Math.max(20,...ge.map(z=>z.latency_ms!==null&&z.latency_ms!==void 0?Number(z.latency_ms):0));return r.jsx(cb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(ub,{onClick:z=>z.stopPropagation(),children:[r.jsxs(db,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[ab(g==null?void 0:g.device_type,13),Pe.label,g!=null&&g.unit_name?` · ${g.unit_name}`:""]}),r.jsx("h2",{children:(g==null?void 0:g.name)||(te?"Carregando ativo...":"Ativo de Rede")}),g&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Dh,{$bg:Ce.bg,$fg:Ce.fg,$dot:Ce.dot,children:[r.jsx("span",{className:"dot"}),Ce.label]}),r.jsxs(hb,{type:"button",onClick:ke,title:g.ip_address?"Copiar endereço IP":"Copiar hostname",children:[g.ip_address||g.hostname||"Aguardando DHCP",E?r.jsx(Jn,{size:12}):r.jsx(Vo,{size:12})]}),g.hostname&&g.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:g.hostname}),g.sector_name&&r.jsx("span",{children:g.sector_name})]})]}),r.jsx(pb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(Zr,{size:16})})]}),r.jsxs(fb,{children:[te&&!g&&r.jsx(dl,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ce&&r.jsx(dl,{$tone:ce.tone,children:ce.text}),g&&r.jsxs(r.Fragment,{children:[g.status_reason&&g.health_status!=="ONLINE"&&r.jsxs(dl,{$tone:g.health_status==="OFFLINE"||g.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",g.status_reason]}),r.jsxs(mb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:g.latency_ms!==null&&g.latency_ms!==void 0?`${g.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:g.packet_loss_pct!==null&&g.packet_loss_pct!==void 0?`${g.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:lb(g.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:ie.snmp_ok?"Ativo":ie.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_d,{size:14})," Ações operacionais"]}),(xe==null?void 0:xe.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:xe.elected_machine.hostname}),xe.failover_active?" (failover)":""]})]}),r.jsxs(bb,{children:[pe&&r.jsxs(Xr,{type:"button",$variant:"primary",onClick:R,disabled:F,children:[r.jsx(Pl,{size:14})," Testar agora"]}),(xe==null?void 0:xe.elected_machine)&&D&&r.jsxs(Xr,{type:"button",onClick:()=>D(xe.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(na,{size:14}),xe.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),g.management_url&&r.jsx(Xr,{type:"button",onClick:()=>window.open(g.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),g.sector_id&&b&&r.jsxs(Xr,{type:"button",onClick:()=>{b(g.unit_id,g.id),d==null||d()},children:[r.jsx(Ml,{size:14})," Ver no Mapa 3D"]}),pe&&r.jsx(Xr,{type:"button",onClick:B,disabled:F,children:g.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),pe&&f&&r.jsxs(Xr,{type:"button",onClick:()=>f(g),children:[r.jsx(_l,{size:14})," Editar"]}),ne&&r.jsxs(Xr,{type:"button",$variant:"danger",onClick:_,disabled:F,children:[r.jsx(Tl,{size:14})," Excluir"]})]})]}),g.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Es,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ie.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:ie.printer_status}),ie.page_count!==null&&ie.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(ie.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(ie.printer_errors)&&ie.printer_errors.length>0&&r.jsxs(dl,{$tone:"danger",children:[r.jsx(ro,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",ie.printer_errors.join(" · ")]}),Array.isArray(ie.toners)&&ie.toners.length>0?ie.toners.map((z,Be)=>{const Re=z.level_pct,lt=Re!==null&&Re<=Number(g.toner_crit_pct??5),Lt=Re!==null&&!lt&&Re<=Number(g.toner_warn_pct??15),ft=z.color&&z.color.startsWith("#")?z.color:Fh[z.color]||Fh.black;return r.jsxs(Bh,{$color:ft,$warn:Lt,$crit:lt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:z.name}),r.jsx("span",{className:"t-pct",children:Re!==null?`${Re}%`:z.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Re!==null?Re:100}%`}})})]},`${z.name}-${Be}`)}):r.jsx("span",{className:"sec-sub",children:ie.snmp_ok||ie.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(Qr,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_s,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((ue=W==null?void 0:W.live_queue)==null?void 0:ue.length)||0," na fila das estações",(W==null?void 0:W.ipp_queued_count)!==null&&(W==null?void 0:W.ipp_queued_count)!==void 0?` · ${W.ipp_queued_count} na impressora (IPP)`:""]})]}),W!=null&&W.live_queue&&W.live_queue.length>0?W.live_queue.map(z=>r.jsxs(kb,{$err:!!z.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[z.user_name," · ",z.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[z.job_status,z.pages_total>0?` · ${z.pages_printed}/${z.pages_total} pág(s)`:""]})]}),pe&&z.machine_id&&r.jsx(Xr,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:F,onClick:()=>v(z.machine_id,z.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${z.machine_id}-${z.spooler_job_id}-${z.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(Qr,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ko,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(wb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(z=>r.jsx("button",{type:"button",className:L===z.d?"active":"",onClick:()=>J(z.d),children:z.label},z.d))})]}),r.jsxs(Sb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Me=W==null?void 0:W.totals)==null?void 0:Me.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",L,"d)"]}),r.jsx("span",{className:"mk-val",children:((me=W==null?void 0:W.totals)==null?void 0:me.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((he=W==null?void 0:W.totals)==null?void 0:he.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((we=W==null?void 0:W.totals)==null?void 0:we.errors_period)||0)>0?"#C81E1E":void 0},children:((Ae=W==null?void 0:W.totals)==null?void 0:Ae.errors_period)??0})]})]}),W!=null&&W.by_user&&W.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(jb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:W.by_user.slice(0,8).map(z=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:z.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(z.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:z.jobs_count}),r.jsx("td",{className:"num",children:z.pages_total})]},z.user_name))})]}),W.recent_jobs&&W.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),W.recent_jobs.slice(0,6).map(z=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:z.user_name})," · ",z.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:z.status==="ERROR"?"#C81E1E":"#334155"},children:[z.status==="ERROR"?"Erro":`${z.pages} pág`," ·"," ",new Date(z.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},z.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(g.device_type==="SWITCH"||g.device_type==="ROUTER"||g.device_type==="ACCESS_POINT")&&r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Cd,{size:14})," Interfaces & Portas"]}),ie.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:ie.ports_up??0})," / ",ie.ports_total," UP"]}):null]}),Array.isArray(ie.ports)&&ie.ports.length>0?r.jsx(gb,{children:ie.ports.map(z=>r.jsxs(xb,{$up:z.status==="UP",title:`${z.name} — ${z.status}${z.speed_mbps?` (${z.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",z.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:z.name}),r.jsx("span",{className:"p-spd",children:z.status==="UP"?z.speed_mbps>=1e3?`${(z.speed_mbps/1e3).toFixed(0)} Gbps`:z.speed_mbps?`${z.speed_mbps} Mbps`:"UP":"DOWN"})]},`${z.index}-${z.name}`))}):r.jsx("span",{className:"sec-sub",children:ie.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),g.device_type==="UPS"&&r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(js,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Dh,{$bg:ie.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:ie.on_battery?"#991B1B":"#166534",$dot:ie.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),ie.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Bh,{$color:ie.battery_pct!==null&&ie.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:ie.battery_pct!==null&&ie.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:ie.battery_pct!==null&&ie.battery_pct!==void 0?`${ie.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${ie.battery_pct??0}%`}})})]}),r.jsxs(Hh,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:ie.input_voltage!==null&&ie.input_voltage!==void 0?`${ie.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:ie.output_load_pct!==null&&ie.output_load_pct!==void 0?`${ie.output_load_pct}%`:"—"})]})]}),ge.length>0&&r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_s,{size:14})," Últimas ",ge.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(yb,{children:ge.map((z,Be)=>{const Re=z.health_status==="OFFLINE"||z.health_status==="CRITICAL",lt=z.health_status==="WARNING",Lt=Re?100:Math.max(18,Math.min(100,Math.round((z.latency_ms||3)/de*100))),ft=Re?"#C81E1E":lt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Lt}%`,background:ft},title:`${z.health_status} · ${z.latency_ms!==null?`${z.latency_ms}ms`:"sem resposta"}`},z.id||Be)})})]}),$e.length>0&&r.jsxs(Qr,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(ro,{size:14})," Histórico de alertas (",$e.length,")"]})}),$e.slice(0,6).map(z=>r.jsxs(vb,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:z.message}),r.jsxs("div",{className:"a-meta",children:[z.status," · ",z.alert_type,z.acknowledged_by?` · Reconhecido por ${z.acknowledged_by}`:""]})]}),z.status==="OPEN"&&pe&&r.jsxs(Xr,{type:"button",onClick:()=>K(z.id),children:[r.jsx(qy,{size:13})," Reconhecer"]})]},z.id))]}),r.jsxs(Qr,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Hh,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:g.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:g.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:g.hostname||g.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:g.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:g.hostname&&g.mac_address?"Automático (Hostname/DNS + MAC)":g.hostname?"Automático (Hostname/DNS)":g.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(ie.open_ports)&&ie.open_ports.length>0?ie.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:g.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[g.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:g.last_checked_at?`${new Date(g.last_checked_at).toLocaleString("pt-BR")} (${g.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const Go="__NO_NEIGHBORHOOD__",Eb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Uh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function to(e){return be(String((e==null?void 0:e.neighborhood)||"").trim())}function Yo(e){return to(e)||Go}function pl(e){return e===Go?"Sem bairro":e}function Wh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const _b=aa`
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
`,Vh=N.button`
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
`,Gh=N.button`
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
    color: ${Ji};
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
`;function Db({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Pe,Ce,ke;const[f,h]=w.useState(!1),[x,b]=w.useState(""),[D,T]=w.useState(0),H=w.useRef(null),L=w.useRef(null),J=w.useMemo(()=>e.find(R=>Number(R.id)===Number(s))||e[0]||null,[e,s]),te=w.useMemo(()=>{var B,K;const R=new Map;for(const v of e){const _=Yo(v),de=R.get(_)||{key:_,label:pl(_),count:0,criticalCount:0,totalMachines:0};de.count+=1,de.criticalCount+=Number(((B=v.summary)==null?void 0:B.CRITICAL)||0),de.totalMachines+=Number(((K=v.summary)==null?void 0:K.total)||0),R.set(_,de)}return[...R.values()].sort((v,_)=>v.key===Go?1:_.key===Go?-1:v.label.localeCompare(_.label,"pt-BR"))},[e]),re=w.useMemo(()=>i==="ALL"?"ALL":te.some(R=>R.key===i)?i:"ALL",[i,te]),F=w.useMemo(()=>re==="ALL"?e:e.filter(R=>Yo(R)===re),[e,re]),U=w.useMemo(()=>{const R=Wh(x.trim());return R?F.filter(B=>Wh(`${be(B.name)} ${B.code||""} ${to(B)} ${Uh[B.unit_type]||B.unit_type||""}`).includes(R)):F},[F,x]),E=w.useMemo(()=>{if(!(re==="ALL"&&!x.trim()&&te.length>1))return[{key:"FLAT",label:null,items:U}];const B=new Map;for(const K of U){const v=Yo(K);B.has(v)||B.set(v,{key:v,label:pl(v),items:[]}),B.get(v).items.push(K)}return[...B.values()].sort((K,v)=>K.key===Go?1:v.key===Go?-1:K.label.localeCompare(v.label,"pt-BR"))},[U,re,x,te.length]),I=w.useMemo(()=>E.flatMap(R=>R.items),[E]);w.useEffect(()=>{if(!f)return;const R=B=>{H.current&&!H.current.contains(B.target)&&h(!1)};return document.addEventListener("mousedown",R),()=>document.removeEventListener("mousedown",R)},[f]),w.useEffect(()=>{const R=B=>{var K,v;if((B.ctrlKey||B.metaKey)&&B.key.toLowerCase()==="k"){const _=String(((K=document.activeElement)==null?void 0:K.tagName)||"").toLowerCase();if(!!((v=document.activeElement)!=null&&v.closest('[role="dialog"]'))&&(_==="input"||_==="textarea"||_==="select"))return;B.preventDefault(),h(ue=>!ue)}else B.key==="Escape"&&f&&h(!1)};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[f]),w.useEffect(()=>{if(f){const R=I.findIndex(B=>Number(B.id)===Number(s));T(R>=0?R:0),setTimeout(()=>{var B;return(B=L.current)==null?void 0:B.focus()},20)}else b("")},[f]),w.useEffect(()=>{T(0)},[re,x]);const ce=R=>{R&&(d&&d(R.id),h(!1))},G=R=>{if(F.length<=1)return;const B=F.findIndex(v=>Number(v.id)===Number(s)),K=B<0?0:(B+R+F.length)%F.length;d&&d(F[K].id)},pe=R=>{if(R.key==="ArrowDown")R.preventDefault(),I.length>0&&T(B=>(B+1)%I.length);else if(R.key==="ArrowUp")R.preventDefault(),I.length>0&&T(B=>(B-1+I.length)%I.length);else if(R.key==="Enter"){R.preventDefault();const B=I[D];B&&ce(B)}else R.key==="Escape"&&(R.preventDefault(),h(!1))},ne=re!=="ALL"?pl(re):to(J)||"Todas",oe=be((J==null?void 0:J.name)||"Selecionar unidade"),g=Number(((Pe=J==null?void 0:J.summary)==null?void 0:Pe.total)||0),ge=Number(((Ce=J==null?void 0:J.summary)==null?void 0:Ce.CRITICAL)||0)>0,$e=Number(((ke=J==null?void 0:J.summary)==null?void 0:ke.OFFLINE_24H)||0)>0,xe=ge?wt.CRITICAL.accent:$e?wt.OFFLINE_24H.accent:null,W=F.findIndex(R=>Number(R.id)===Number(s)),ie=re==="ALL"?"todas as unidades":`bairro ${pl(re)}`;return r.jsxs(Cb,{ref:H,"data-unit-picker":"root",children:[r.jsxs($b,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:re!=="ALL",$dotColor:xe,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${oe} · ${ne} (${g} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(R=>!R),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Ml,{size:12}),r.jsx("span",{children:ne})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:oe}),r.jsx("span",{className:"p-cnt",children:g}),xe&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Cl,{size:13})})]}),F.length>1&&r.jsxs(Ib,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Vh,{type:"button","data-unit-picker":"prev",onClick:()=>G(-1),title:`Unidade anterior em ${ie} (${W>=0?`${W+1}/${F.length}`:F.length})`,"aria-label":`Unidade anterior em ${ie}`,children:r.jsx(Ed,{size:13})}),r.jsx(Vh,{type:"button","data-unit-picker":"next",onClick:()=>G(1),title:`Próxima unidade em ${ie} (${W>=0?`${W+1}/${F.length}`:F.length})`,"aria-label":`Próxima unidade em ${ie}`,children:r.jsx(od,{size:13})})]}),f&&r.jsxs(Rb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Ab,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Gm,{size:14})}),r.jsx("input",{ref:L,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:x,onChange:R=>b(R.target.value),onKeyDown:pe}),x&&r.jsx(Tb,{type:"button",onClick:()=>b(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Zr,{size:13})})]}),r.jsxs(Pb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Gh,{type:"button",role:"tab","aria-selected":re==="ALL","data-neighborhood-chip":"ALL",$active:re==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),te.map(R=>{const B=re===R.key;return r.jsxs(Gh,{type:"button",role:"tab","aria-selected":B,"data-neighborhood-chip":R.key,$active:B,onClick:()=>l&&l(B?"ALL":R.key),title:`${R.label}: ${R.count} ${R.count===1?"unidade":"unidades"} (${R.totalMachines} PCs)`,children:[R.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:R.label}),r.jsx("span",{className:"n-cnt",children:R.count})]},R.key)})]}),r.jsx(Mb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?r.jsxs(Ob,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{b(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(R=>r.jsxs(qt.Fragment,{children:[R.label&&r.jsxs(zb,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Ml,{size:11}),r.jsx("span",{children:R.label})]}),r.jsxs("span",{className:"g-cnt",children:[R.items.length," ",R.items.length===1?"unidade":"unidades"]})]}),R.items.map(B=>{var z,Be,Re,lt;const K=I.findIndex(Lt=>Number(Lt.id)===Number(B.id)),v=Number(B.id)===Number(s),_=K===D,de=be(B.name),ue=to(B),Me=Uh[B.unit_type]||B.unit_type||"USF",me=Number(((z=B.summary)==null?void 0:z.total)||0),he=Number(((Be=B.summary)==null?void 0:Be.CRITICAL)||0),we=Number(((Re=B.summary)==null?void 0:Re.OFFLINE_24H)||0),Ae=Number(((lt=B.summary)==null?void 0:lt.pending_messages)||0);return r.jsxs(Lb,{type:"button",role:"option","aria-selected":v,"data-unit-option":B.id,$selected:v,$highlighted:_,onMouseEnter:()=>T(K),onClick:()=>ce(B),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:de})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Me}),B.code&&r.jsxs("span",{children:["· ",B.code]}),!R.label&&ue&&r.jsxs("span",{children:["· ",ue]})]})]}),r.jsxs("div",{className:"u-right",children:[he>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${he} em estado crítico`,children:["● ",he]}),we>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${we} offline há mais de 24h`,children:[r.jsx(_s,{size:10}),we]}),Ae>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Ae} mensagem(ns) pendente(s)`,children:[r.jsx(Js,{size:10}),Ae]}),r.jsxs("span",{className:"u-pcs",children:[me," ",me===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:v&&r.jsx(Jn,{size:13,strokeWidth:2.4})})]})]},B.id)})]},R.key))}),r.jsxs(Fb,{children:[r.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",te.length," ",te.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Bb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],zu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Hb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function qh(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function Kh(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Ub=N.div`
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
`,Yh=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Fo=N.button`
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
`,Do=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,gn=N.div`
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
`,Ui=N.div`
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
`,Qh=N.button`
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
`;function Zb({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:f=[],onClose:h,onCreateUnit:x,onUpdateUnit:b,onDeleteUnit:D,onCreateSector:T,onUpdateSector:H,onDeleteSector:L,onApplyCorporateTemplate:J=null,onReorganizeUnitLayout:te=null,defaultFloorLevel:re=1}){var ot;const[F,U]=w.useState(s),[E,I]=w.useState(!1),[ce,G]=w.useState(""),[pe,ne]=w.useState(""),[oe,g]=w.useState(""),[ge,$e]=w.useState(!1),[xe,W]=w.useState("USF"),[ie,Pe]=w.useState(""),[Ce,ke]=w.useState(""),[R,B]=w.useState(!0),[K,v]=w.useState(""),_=w.useMemo(()=>{const V=new Set(Eb);for(const nt of i){const kt=to(nt);kt&&V.add(kt)}return[...V].sort((nt,kt)=>nt.localeCompare(kt,"pt-BR"))},[i]),[de,ue]=w.useState(""),[Me,me]=w.useState(""),[he,we]=w.useState(!1),[Ae,z]=w.useState("CONS"),[Be,Re]=w.useState(1),[lt,Lt]=w.useState(!0),[ft,Ot]=w.useState(!0),[tr,it]=w.useState(!1),[on,Xe]=w.useState(""),[Rt,Ut]=w.useState(""),[an,St]=w.useState("9"),[$n,xn]=w.useState("5"),[Dn,Ve]=w.useState(""),xt=w.useMemo(()=>i.filter(V=>Number(V.id)!==Number(l==null?void 0:l.id)),[i,l]),jt=w.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(V=>Number(V.id)!==Number(d==null?void 0:d.id)),[l,d]),_t=w.useMemo(()=>d?f.filter(V=>Number(V.sector_id)===Number(d.id)).length:0,[f,d]),nr=Number(((ot=l==null?void 0:l.summary)==null?void 0:ot.total)??f.length??0),In=l==null?void 0:l.id,Bn=d==null?void 0:d.id;if(w.useEffect(()=>{var V,nt;e&&(U(s),G(""),I(!1),s==="CREATE_UNIT"?(ne(""),g(""),$e(!1),W("USF"),Pe(""),ke(""),B(!0)):s==="EDIT_UNIT"&&l?(ne(be(l.name||"")),g(l.code||""),$e(!0),W(l.unit_type||"USF"),Pe(to(l)),ke(be(l.address||""))):s==="DELETE_UNIT"?v((V=xt[0])!=null&&V.id?String(xt[0].id):""):s==="CREATE_SECTOR"?(ue(""),me(""),we(!1),z((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Re(Math.max(1,Number(re||1))),Lt(!0),Ot(!0),it(!1),Xe(""),Ut(""),St((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),xn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&d?(ue(be(d.name||"")),me(d.code||""),we(!0),z(Kh(d,l==null?void 0:l.unit_type)),Re(Math.max(1,Number(d.floor_level||1))),Lt(!1),it(!1),Xe(String(d.bounds_x??0)),Ut(String(d.bounds_z??0)),St(String(d.width_3d??9)),xn(String(d.depth_3d??5))):s==="DELETE_SECTOR"&&Ve((nt=jt[0])!=null&&nt.id?String(jt[0].id):""))},[e,s,In,Bn]),!e)return null;const Jt=V=>{var nt,kt;G(""),U(V),V==="CREATE_UNIT"?(ne(""),g(""),$e(!1),W("USF"),Pe(""),ke(""),B(!0)):V==="EDIT_UNIT"&&l?(ne(be(l.name||"")),g(l.code||""),$e(!0),W(l.unit_type||"USF"),Pe(to(l)),ke(be(l.address||""))):V==="DELETE_UNIT"?v((nt=xt[0])!=null&&nt.id?String(xt[0].id):""):V==="CREATE_SECTOR"?(ue(""),me(""),we(!1),z((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Re(Math.max(1,Number(re||1))),Lt(!0),Ot(!0),it(!1),Xe(""),Ut(""),St((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),xn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):V==="EDIT_SECTOR"&&d?(ue(be(d.name||"")),me(d.code||""),we(!0),z(Kh(d,l==null?void 0:l.unit_type)),Re(Math.max(1,Number(d.floor_level||1))),Lt(!1),it(!1),Xe(String(d.bounds_x??0)),Ut(String(d.bounds_z??0)),St(String(d.width_3d??9)),xn(String(d.depth_3d??5))):V==="DELETE_SECTOR"&&Ve((kt=jt[0])!=null&&kt.id?String(jt[0].id):"")},rr=async V=>{V.preventDefault(),G(""),I(!0);try{F==="CREATE_UNIT"?await x({name:pe,code:oe,unit_type:xe,neighborhood:ie,address:Ce,create_default_sectors:R,corporate_template:xe==="SEDE"?R:!1}):F==="EDIT_UNIT"&&l?await b(l.id,{name:pe,code:oe,unit_type:xe,neighborhood:ie,address:Ce}):F==="DELETE_UNIT"&&l?await D(l.id,{target_unit_id:K?Number(K):void 0}):F==="CREATE_SECTOR"&&l?await T(l.id,{name:de,code:Me,room_theme:Ae,floor_level:Number(Be||1),auto_size:ft,...ft?{}:{width_3d:Number(an||9),depth_3d:Number($n||5)},...lt?{}:{bounds_x:on===""?void 0:Number(on),bounds_z:Rt===""?void 0:Number(Rt)}}):F==="EDIT_SECTOR"&&d?await H(d.id,{name:de,code:Me,room_theme:Ae,floor_level:Number(Be||1),width_3d:Number(an||9),depth_3d:Number($n||5),bounds_x:on===""?void 0:Number(on),bounds_z:Rt===""?void 0:Number(Rt)}):F==="DELETE_SECTOR"&&d&&await L(d.id,{target_sector_id:Dn?Number(Dn):void 0}),h()}catch(nt){G((nt==null?void 0:nt.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},vr=F==="EDIT_SECTOR"||F==="DELETE_SECTOR",Hn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${be((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${be((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${be((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${be((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${be((d==null?void 0:d.name)||"")}`}[F];return r.jsx(Ub,{onClick:()=>!E&&h(),children:r.jsxs(Wb,{onClick:V=>V.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(Vb,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?be(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Hn})]}),r.jsx(Gb,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),vr?r.jsxs(Yh,{children:[r.jsx(Fo,{type:"button",$active:F==="EDIT_SECTOR",onClick:()=>Jt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(Fo,{type:"button",$danger:!0,$active:F==="DELETE_SECTOR",onClick:()=>Jt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Yh,{children:[r.jsx(Fo,{type:"button",$active:F==="CREATE_UNIT",onClick:()=>Jt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(Fo,{type:"button",$active:F==="CREATE_SECTOR",onClick:()=>Jt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(Fo,{type:"button",$active:F==="EDIT_UNIT",onClick:()=>Jt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(Fo,{type:"button",$danger:!0,$active:F==="DELETE_UNIT",onClick:()=>Jt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(qb,{onSubmit:rr,children:[ce&&r.jsx(Ui,{$tone:"danger",children:ce}),(F==="CREATE_UNIT"||F==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(Do,{$cols:"2fr 1fr",children:[r.jsxs(gn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:pe,onChange:V=>{const nt=V.target.value;ne(nt),!ge&&F==="CREATE_UNIT"&&g(qh(nt,"UNI"))}})]}),r.jsxs(gn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:oe,onChange:V=>{$e(!0),g(V.target.value.toUpperCase())}})]})]}),r.jsxs(Do,{$cols:"1fr 1fr",children:[r.jsxs(gn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:xe,onChange:V=>W(V.target.value),children:Bb.map(V=>r.jsx("option",{value:V.value,children:V.label},V.value))})]}),r.jsxs(gn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ie,onChange:V=>Pe(V.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:_.map(V=>r.jsx("option",{value:V},V))})]})]}),r.jsxs(gn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Ce,onChange:V=>ke(V.target.value)})]}),F==="CREATE_UNIT"&&r.jsxs(Lu,{children:[r.jsx("input",{type:"checkbox",checked:R,onChange:V=>B(V.target.checked)}),r.jsx("span",{children:xe==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),F==="EDIT_UNIT"&&l&&J&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),G("");try{await J(l.id),h()}catch(V){G((V==null?void 0:V.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),F==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&te&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),G("");try{await te(l.id),h()}catch(V){G((V==null?void 0:V.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),F==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[xt.length===0?r.jsxs(Ui,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:be(l.name)}),"."]}):r.jsxs(Ui,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:be(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[nr," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),xt.length>0&&nr>0&&r.jsxs(gn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:K,onChange:V=>v(V.target.value),required:!0,children:xt.map(V=>r.jsxs("option",{value:V.id,children:["[",V.code,"] ",be(V.name)]},V.id))})]})]}),(F==="CREATE_SECTOR"||F==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(Do,{$cols:"2fr 1fr",children:[r.jsxs(gn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:de,onChange:V=>{const nt=V.target.value;ue(nt),!he&&F==="CREATE_SECTOR"&&me(qh(nt,"SETOR"))}})]}),r.jsxs(gn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Me,onChange:V=>{we(!0),me(V.target.value.toUpperCase())}})]})]}),r.jsx(Do,{$cols:"1fr",children:r.jsxs(gn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Be,onChange:V=>Re(Number(V.target.value)),children:Hb.map(V=>r.jsx("option",{value:V.value,children:V.label},V.value))})]})}),r.jsxs(gn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Kb,{children:((l==null?void 0:l.unit_type)==="SEDE"?zu:[...zu.filter(V=>V.group==="CLINIC"),...zu.filter(V=>V.group==="CORP")]).map(V=>r.jsxs(Yb,{type:"button",$selected:Ae===V.value,onClick:()=>z(V.value),children:[r.jsx("div",{className:"t-code",children:V.value}),r.jsx("div",{className:"t-name",children:V.label}),r.jsx("div",{className:"t-desc",children:V.desc})]},V.value))})]}),r.jsx(Xb,{type:"button",onClick:()=>it(V=>!V),children:tr?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),tr&&r.jsxs(Qb,{children:[F==="CREATE_SECTOR"&&r.jsxs(Lu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:lt,onChange:V=>Lt(V.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),F==="CREATE_SECTOR"&&r.jsxs(Lu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:ft,onChange:V=>Ot(V.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(Do,{$cols:"repeat(2, 1fr)",children:[r.jsxs(gn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:an,disabled:F==="CREATE_SECTOR"&&ft,onChange:V=>St(V.target.value)})]}),r.jsxs(gn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:$n,disabled:F==="CREATE_SECTOR"&&ft,onChange:V=>xn(V.target.value)})]})]}),(!lt||F==="EDIT_SECTOR")&&r.jsxs(Do,{$cols:"repeat(2, 1fr)",children:[r.jsxs(gn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:on,placeholder:"-4.5, 4.5, 13.5...",onChange:V=>Xe(V.target.value)})]}),r.jsxs(gn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Rt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:V=>Ut(V.target.value)})]})]})]})]}),F==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[jt.length===0&&_t>0?r.jsxs(Ui,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:be(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[_t," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Ui,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:be(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:be((l==null?void 0:l.name)||"")}),"?",_t>0?` Os ${_t} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),jt.length>0&&_t>0&&r.jsxs(gn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Dn,onChange:V=>Ve(V.target.value),required:!0,children:jt.map(V=>r.jsxs("option",{value:V.id,children:["[",V.code,"] ",be(V.name)]},V.id))})]})]}),r.jsxs(Jb,{children:[r.jsx(Qh,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),r.jsx(Qh,{type:"submit",$variant:F==="DELETE_UNIT"||F==="DELETE_SECTOR"?"danger":"primary",disabled:E||F==="DELETE_UNIT"&&xt.length===0||F==="DELETE_SECTOR"&&jt.length===0&&_t>0,children:E?"Processando...":F==="CREATE_UNIT"?"Criar Unidade":F==="EDIT_UNIT"?"Salvar Unidade":F==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":F==="CREATE_SECTOR"?"Criar Setor 3D":F==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const fl=.38,Xh=.35,eg=1.24,ev=.18,tv=3.25;function yr(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function tg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*tv}function Bo(e=[]){const s=new Set;for(const i of e)s.add(yr(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function ng(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),f=l/2,h=d/2,x=yr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:x,floorY:tg(x),bx:s,bz:i,w:l,d,hw:f,hd:h,x0:s-f,x1:s+f,z0:i-h,z1:i+h}}function Zi(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function Ou(e,s,i=[]){const l=i.map(([h,x])=>[Math.max(e,h),Math.min(s,x)]).filter(([h,x])=>x-h>.04).sort((h,x)=>h[0]-x[0]),d=[];let f=e;for(const[h,x]of l)h-f>.04&&d.push([f,h]),f=Math.max(f,x);return s-f>.04&&d.push([f,s]),d}function rg(e=[],s=1){var U;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(ng),l=((U=i[0])==null?void 0:U.floorLevel)||Number(s||1),d=new Map;for(const E of i){let I=!1,ce=!1,G=!1,pe=!1;for(const ne of i)ne.id!==E.id&&(Zi(E.x0,E.x1,ne.x0,ne.x1)>Xh&&(Math.abs(ne.z1-E.z0)<fl&&(I=!0),Math.abs(ne.z0-E.z1)<fl&&(ce=!0)),Zi(E.z0,E.z1,ne.z0,ne.z1)>Xh&&(Math.abs(ne.x1-E.x0)<fl&&(G=!0),Math.abs(ne.x0-E.x1)<fl&&(pe=!0)));d.set(E.id,{north:I,south:ce,west:G,east:pe})}const f=[...i].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),h=[];for(const E of f){let I=h.find(ce=>Math.abs(ce.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}h.sort((E,I)=>E.z0-I.z0);const x=i.reduce((E,I)=>Math.min(E,I.x0),1/0),b=[];for(let E=0;E<h.length-1;E+=1){const I=h[E],ce=h[E+1],G=ce.z0-I.z1;G>=.8&&b.push({kind:"horizontal",x0:Math.min(I.x0,ce.x0),x1:Math.max(I.x1,ce.x1),z0:I.z1,z1:ce.z0,width:G,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const D=b.length>0?Math.min(2.8,Math.max(1.8,b[0].width)):i.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const I=h[E];if(b.some(ne=>Math.abs(I.z0-ne.z1)<.55||Math.abs(I.z1-ne.z0)<.55))continue;const G=E>0&&Math.abs(I.z0-h[E-1].z1)<.55,pe=E<h.length-1&&Math.abs(h[E+1].z0-I.z1)<.55;G&&!pe?b.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+D,width:D,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):pe&&!G&&b.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z0-D,z1:I.z0,width:D,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}b.sort((E,I)=>E.z0-I.z0),b.forEach((E,I)=>{E.index=I,b.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const T=i.some(E=>{const I=d.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),H=[];if(b.length>=2||b.length>=1&&T){const E=Math.min(2.5,Math.max(2,D));for(const G of b)G.x0=Math.min(G.x0,x);let I=Math.min(...b.map(G=>G.z0)),ce=Math.max(...b.map(G=>G.z1));if(T)for(const G of i){const pe=d.get(G.id);pe!=null&&pe.north&&(pe!=null&&pe.south)&&(I=Math.min(I,G.z0),ce=Math.max(ce,G.z1))}H.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:x-E,x1:x,z0:I,z1:ce,width:E})}const L=[...b,...H],J=[],te=new Map;for(const E of i){const I=d.get(E.id)||{north:!1,south:!1,west:!1};let ce=null;for(const G of b)if(!(Zi(E.x0,E.x1,G.x0,G.x1)<.5)){if(!I.south){const pe=Math.abs(E.z1-G.z0);pe<.6&&(!ce||pe<ce.distance)&&(ce={distance:pe,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:G.index})}if(!I.north){const pe=Math.abs(E.z0-G.z1);pe<.6&&(!ce||pe<ce.distance)&&(ce={distance:pe,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:G.index})}}if(!ce&&!I.west&&H.length>0){const G=H[0];Math.abs(E.x0-G.x1)<.6&&Zi(E.z0,E.z1,G.z0,G.z1)>eg&&(ce={distance:Math.abs(E.x0-G.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(ce){const G={id:E.id,x:ce.x,z:ce.z,side:ce.side,wallSide:ce.wallSide,corridorIndex:ce.corridorIndex};J.push(G),te.set(E.id,G)}}let re=!1,F="";if(T)re=!0,F="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&J.length<i.length)re=!0,F="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of b){const I=J.filter(G=>G.corridorIndex===E.index&&G.wallSide==="south").length,ce=J.filter(G=>G.corridorIndex===E.index&&G.wallSide==="north").length;if(Math.abs(I-ce)>=2){re=!0,F="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:b,transversalBands:H,corridorBands:L,doors:J,doorBySector:te,hasLayoutWarning:re,layoutWarningReason:F}}function aw(e=[],s=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(g=>yr(g)===d),h=f.length>0?f:e,x=tg(d),b=rg(h,d),{boxes:D,horizontalBands:T,transversalBands:H,corridorBands:L,doors:J,doorBySector:te}=b,re=[],F=new Map,U=ev/2,E=eg/2,I=(g,ge,$e,xe)=>{ge-g>.04&&xe-$e>.04&&re.push({minX:g,maxX:ge,minZ:$e,maxZ:xe})};for(const g of D){const ge=te.get(g.id)||null,$e=(ge==null?void 0:ge.wallSide)||null,xe=$e==="south",W=$e==="north",ie=$e==="west";if(W){const K=ge.x;I(g.x0,K-E,g.z0-U,g.z0+U),I(K+E,g.x1,g.z0-U,g.z0+U)}else I(g.x0,g.x1,g.z0-U,g.z0+U);if(xe){const K=ge.x;I(g.x0,K-E,g.z1-U,g.z1+U),I(K+E,g.x1,g.z1-U,g.z1+U)}else I(g.x0,g.x1,g.z1-U,g.z1+U);if(ie){const K=ge.z;I(g.x0-U,g.x0+U,g.z0,K-E),I(g.x0-U,g.x0+U,K+E,g.z1)}else I(g.x0-U,g.x0+U,g.z0,g.z1);I(g.x1-U,g.x1+U,g.z0,g.z1);const Pe=g.roomTheme==="MEET";let Ce=g.bx,ke=g.bz,R=g.bx,B=g.bz;ie?(Ce=g.x0+Math.min(1.02,g.w*.2),ke=g.bz,R=g.bx+g.w*.25,B=g.bz):W?(Ce=ge?ge.x:g.bx,ke=g.z0+Math.min(1.02,g.d*.22),R=Pe?g.bx:Ce,B=g.bz+g.d*.28):(Ce=ge?ge.x:g.bx,ke=g.z1-Math.min(1.02,g.d*.22),R=Pe?g.bx:Ce,B=g.bz-g.d*.28),F.set(g.id,{sectorId:g.id,name:g.name,floorLevel:g.floorLevel,floorY:g.floorY,doorWallSide:$e,entry:[Ce,g.floorY+1.62,ke],lookAt:[R,g.floorY+1.32,B],box:g})}const ce=H[0]||null;for(const g of T){!!ce&&Math.abs(g.x0-ce.x1)<.45&&Zi(g.z0,g.z1,ce.z0,ce.z1)>.6||I(g.x0-U,g.x0+U,g.z0,g.z1),I(g.x1-U,g.x1+U,g.z0,g.z1);const $e=D.filter(W=>Math.abs(W.z1-g.z0)<.45).map(W=>[W.x0,W.x1]);for(const[W,ie]of Ou(g.x0,g.x1,$e))I(W,ie,g.z0-U,g.z0+U);const xe=D.filter(W=>Math.abs(W.z0-g.z1)<.45).map(W=>[W.x0,W.x1]);for(const[W,ie]of Ou(g.x0,g.x1,xe))I(W,ie,g.z1-U,g.z1+U)}for(const g of H){I(g.x0-U,g.x0+U,g.z0,g.z1),I(g.x0,g.x1,g.z0-U,g.z0+U),I(g.x0,g.x1,g.z1-U,g.z1+U);const ge=[...T.filter($e=>Math.abs($e.x0-g.x1)<.45).map($e=>[$e.z0,$e.z1]),...D.filter($e=>Math.abs($e.x0-g.x1)<.45).map($e=>[$e.z0,$e.z1])];for(const[$e,xe]of Ou(g.z0,g.z1,ge))I(g.x1-U,g.x1+U,$e,xe)}let G=1/0,pe=-1/0,ne=1/0,oe=-1/0;for(const g of D)G=Math.min(G,g.x0),pe=Math.max(pe,g.x1),ne=Math.min(ne,g.z0),oe=Math.max(oe,g.z1);for(const g of L)G=Math.min(G,g.x0),pe=Math.max(pe,g.x1),ne=Math.min(ne,g.z0),oe=Math.max(oe,g.z1);return Number.isFinite(G)||(G=-9,pe=9,ne=-6,oe=6),{floorLevel:d,baseY:x,topology:b,horizontalBands:T,transversalBands:H,corridorBands:L,doors:J,wallColliders:re,roomEntries:F,roomBoxes:D,walkBounds:{minX:G+.32,maxX:pe-.32,minZ:ne+.32,maxZ:oe-.32}}}function lw(e,s,i=[],l=[],d=null){const f=d!=null?i.filter(h=>yr(h)===Number(d)):i;for(const h of f){const x=ng(h);if(e>=x.x0&&e<=x.x1&&s>=x.z0&&s<=x.z1)return{type:"SECTOR",sectorId:x.id,name:x.name,floorLevel:x.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&s>=h.z0&&s<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const nv=w.lazy(()=>so(()=>import("./DigitalTwin3D-lc_wbXYw.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),rv=w.lazy(()=>so(()=>import("./ModelShowcase-Cheq0MNs.js"),__vite__mapDeps([2,1]))),sv=w.lazy(()=>so(()=>import("./InventoryView-8tW76Kmq.js"),[]).then(e=>({default:e.InventoryView}))),ov=w.lazy(()=>so(()=>import("./MonitoringAuditView-BseNmuVU.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),iv=w.lazy(()=>so(()=>import("./SettingsView-OabirgQW.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),av=w.lazy(()=>so(()=>import("./NetworkOverviewView-BW9Q5Dyq.js"),[]).then(e=>({default:e.NetworkOverviewView}))),lv=w.lazy(()=>so(()=>import("./MessagesInboxView-DesRqkSw.js"),[])),Jh={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function ad(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function Zh(e){const s=ad(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const cv=N.div`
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
`,Ho=N.button`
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
`,em=N.div`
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
`;const Wi=N.button`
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
`,mr=N.button`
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
`,Vi=N.button`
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
`,Xs=N.span`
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
`,Gi=N.button`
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
`,tm=N.p`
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
`,nm=86400;function Wu(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=nm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=nm?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function Uo(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const cd="rmm.authToken";function rm(){try{return window.sessionStorage.getItem(cd)||null}catch{return null}}function Vu(e){try{e?window.sessionStorage.setItem(cd,e):window.sessionStorage.removeItem(cd)}catch{}}function qv(){const e=w.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(vl,{theme:fe,children:[r.jsx(wl,{}),r.jsx(w.Suspense,{fallback:r.jsx(ld,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(rv,{angle:e.angle})})]}):r.jsx(Kv,{})}function Kv(){var ar,po,Ms,li,zs,Ls,ci,en,Fr,fo;const[e,s]=w.useState({token:null,user:null,checking:!0}),[i,l]=w.useState(""),[d,f]=w.useState({open:!1,busy:!1,resultMsg:""}),[h,x]=w.useState([]),[b,D]=w.useState(1),[T,H]=w.useState([]),[L,J]=w.useState("MAP"),[te,re]=w.useState(null),[F,U]=w.useState(null),[E,I]=w.useState(null),[ce,G]=w.useState(null),[pe,ne]=w.useState(null),[oe,g]=w.useState(null),[ge,$e]=w.useState(null),[xe,W]=w.useState(null),[ie,Pe]=w.useState(null),[Ce,ke]=w.useState(null),[R,B]=w.useState([]),[K,v]=w.useState([]),[_,de]=w.useState([]),[ue,Me]=w.useState(!1),[me,he]=w.useState("ISO"),[we,Ae]=w.useState("ALL"),[z,Be]=w.useState(0),Re=w.useRef(me);Re.current=me;const[lt,Lt]=w.useState(()=>{var m;try{const M=window.localStorage.getItem("rmm.twinQuality");if(M==="FAST"||M==="BALANCED"||M==="HIGH")return M;const S=Number(((m=window.navigator)==null?void 0:m.hardwareConcurrency)||8);return S<=2?"FAST":S<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[ft,Ot]=w.useState("ALL"),[tr,it]=w.useState(null),[on,Xe]=w.useState(0),[Rt,Ut]=w.useState(0),[an,St]=w.useState([]),[$n,xn]=w.useState([]),[Dn,Ve]=w.useState(0),[xt,jt]=w.useState(0),[_t,nr]=w.useState(0),[In,Bn]=w.useState("TARIFF"),[Jt,rr]=w.useState({}),[vr,Hn]=w.useState(null),[ot,V]=w.useState(null),[nt,kt]=w.useState(null),[Cs,sr]=w.useState(null),[ln,ct]=w.useState(!1),[ut,Un]=w.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[ee,wr]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.topControlsCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=767}catch{return!1}}),[or,Tr]=w.useState(""),[Rn,At]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.dockCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[cn,un]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.leftRailCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1366}catch{return!1}}),Wn=w.useRef(b),Kt=w.useRef(xe),oo=w.useRef(null);w.useEffect(()=>{Wn.current=b},[b]),w.useEffect(()=>{Kt.current=xe},[xe]),w.useEffect(()=>{var m;oo.current=(m=Ce==null?void 0:Ce.machine)!=null&&m.id?Number(Ce.machine.id):null},[(ar=Ce==null?void 0:Ce.machine)==null?void 0:ar.id]);const[Pr,Zt]=w.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});w.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Pr||"ALL")}catch{}},[Pr]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",Rn?"1":"0")}catch{}},[Rn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",ee?"1":"0")}catch{}},[ee]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",cn?"1":"0")}catch{}},[cn]);const[yn,ts]=w.useState(Date.now()),[ni,Mr]=w.useState(()=>Date.now()),[ns,$s]=w.useState({furniture:!0,labels:!0}),[bn,io]=w.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Sr=w.useCallback((m="")=>{const M=rm();M&&Le.logout(M),Vu(null),s({token:null,user:null,checking:!1}),Me(!1),x([]),H([]),J("MAP"),ke(null),B([]),de([]),l(m)},[]),at=w.useCallback(async()=>{if(e.token)try{await Le.downloadAgentInstaller(e.token)}catch(m){(m==null?void 0:m.status)===401&&Sr("Sua sessão expirou. Faça login novamente.")}},[e.token,Sr]),ri=w.useCallback(async(m,M)=>{const S=await Le.login(m,M);return Vu(S.token),l(""),s({token:S.token,user:S.user,checking:!1}),S},[]);w.useEffect(()=>{const m=rm();if(!m){s({token:null,user:null,checking:!1});return}Le.getMe(m).then(M=>{s({token:m,user:M.user,checking:!1})}).catch(()=>{Vu(null),s({token:null,user:null,checking:!1})})},[]);const vn=((po=e.user)==null?void 0:po.role)==="ADMIN_N2"||((Ms=e.user)==null?void 0:Ms.role)==="TECH_N1",Vn=(m,M=null)=>{io({isOpen:!0,mode:m,targetSector:M})},rs=()=>{io(m=>({...m,isOpen:!1}))};w.useEffect(()=>{const m=setInterval(()=>ts(Date.now()),1e3),M=setInterval(()=>Mr(Date.now()),3e4);return()=>{clearInterval(m),clearInterval(M)}},[]);const ao=m=>{$s(M=>({...M,[m]:!M[m]}))},rt=w.useCallback(async(m,M,S)=>{var O;try{const[q,ae,De,lr,dt,Mn]=await Promise.all([Le.getUnits(m),Le.getMachines(m),Le.getTaskCatalog(m),Le.getAlerts(m),Le.getNetworkDevices(m).catch(()=>({devices:[],open_alerts:[]})),Le.getEnergyOverview(m,{days:30}).catch(()=>null)]),as=ae.machines||[],ho=as.filter(Er=>Number(Er.unit_id)===Number(M));if(x(q.units||[]),H(as),v(De.tasks||[]),de(lr.alerts||[]),St(dt.devices||[]),xn(dt.open_alerts||[]),Mn!=null&&Mn.by_unit){const Er={};for(const mo of Mn.by_unit)Er[Number(mo.unit_id)]=mo;rr(Er)}const Os=S&&ho.some(Er=>Er.id===Number(S))?S:((O=ho[0])==null?void 0:O.id)||null;if(Os){const[Er,mo]=await Promise.all([Le.getMachineDiagnostics(m,Os),Le.getMachineMessages(m,Os).catch(()=>({messages:[]}))]);ke(Er),B(mo.messages||[])}else ke(null),B([])}catch(q){if((q==null?void 0:q.status)===401){Sr("Sua sessão expirou. Faça login novamente.");return}throw q}},[Sr]);w.useEffect(()=>{e.token&&Le.getAgentVersionInfo().then(m=>re(m)).catch(()=>{})},[e.token]),w.useEffect(()=>{if(!e.token)return;const m=e.token,M=zy(m,{onConnect:()=>Me(!0),onDisconnect:()=>Me(!1),onMachineUpdated:S=>{const O=Number(Wn.current),q=Number(S.unit_id),ae=O>0&&q===O;H(De=>De.some(dt=>dt.id===S.id)?De.map(dt=>dt.id===S.id?S:dt):[...De,S]),ke(De=>!De||!De.machine?De:De.machine.id===S.id?ae?{...De,machine:S}:null:De),Le.getUnits(m).then(De=>x(De.units||[])).catch(()=>{})},onMachineDeleted:({id:S})=>{H(O=>O.filter(q=>q.id!==Number(S))),ke(O=>{var q;return((q=O==null?void 0:O.machine)==null?void 0:q.id)===Number(S)?null:O}),Le.getUnits(m).then(O=>x(O.units||[])).catch(()=>{})},onAlertTriggered:S=>{de(O=>[S,...O.filter(q=>q.id!==S.id).slice(0,99)])},onTaskUpdated:S=>{S&&$e({event:S,nonce:Date.now()});const O=Kt.current;S&&S.machine_id&&ke(q=>{var dt;if(!q||Number((dt=q.machine)==null?void 0:dt.id)!==Number(S.machine_id))return q;const ae=q.tasks||[],lr=ae.some(Mn=>Mn.task_id===S.task_id)?ae.map(Mn=>Mn.task_id===S.task_id?S:Mn):[S,...ae];return{...q,tasks:lr}}),S!=null&&S.machine_id&&Number(S.machine_id)===Number(O)&&Le.getMachineDiagnostics(m,S.machine_id).then(q=>{Number(Kt.current)===Number(S.machine_id)&&ke(q)}).catch(()=>{})},onAgentMessage:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);G({event:S,nonce:Date.now()}),H(ae=>ae.map(De=>Number(De.id)!==O?De:S.direction==="CLIENT_TO_SERVER"?{...De,pending_messages_count:Math.max(0,Number(De.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||De.last_client_message_id||null}:S.direction==="SERVER_TO_CLIENT"?{...De,pending_messages_count:0}:De)),ke(ae=>!(ae!=null&&ae.machine)||Number(ae.machine.id)!==O?ae:S.direction==="CLIENT_TO_SERVER"?{...ae,machine:{...ae.machine,pending_messages_count:Math.max(0,Number(ae.machine.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||ae.machine.last_client_message_id||null}}:S.direction==="SERVER_TO_CLIENT"?{...ae,machine:{...ae.machine,pending_messages_count:0}}:ae),Le.getUnits(m).then(ae=>x(ae.units||[])).catch(()=>{});const q=Number(Kt.current||oo.current||0);!q||O!==q||B(ae=>S.id!==void 0&&ae.some(De=>De.id===S.id)?ae:[...ae,S])},onAgentMessagesAck:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);ne({event:S,nonce:Date.now()}),H(q=>q.map(ae=>Number(ae.id)===O?{...ae,pending_messages_count:0}:ae)),ke(q=>q!=null&&q.machine&&Number(q.machine.id)===O?{...q,machine:{...q.machine,pending_messages_count:0}}:q),Le.getUnits(m).then(q=>x(q.units||[])).catch(()=>{})},onAgentMessagesDelivered:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);if(g({event:S,nonce:Date.now()}),Number(Kt.current)===O&&Array.isArray(S.message_ids)){const q=new Set(S.message_ids.map(ae=>Number(ae)));B(ae=>ae.map(De=>q.has(Number(De.id))?{...De,delivered_to_agent:1}:De))}},onUnitsUpdated:S=>{Array.isArray(S==null?void 0:S.units)&&x(S.units)},onAuditCreated:S=>{S&&S.id&&U(S)},onPoliciesUpdated:()=>{Xe(S=>S+1)},onPolicyMachineSynced:()=>{Xe(S=>S+1)},onRemoteConfigUpdated:()=>{Ut(S=>S+1)},onRemoteSessionUpdated:()=>{Ut(S=>S+1)},onRemoteMachineUpdated:()=>{Ut(S=>S+1)},onNetworkDeviceUpdated:S=>{if(Ve(O=>O+1),(S==null?void 0:S.action)==="deleted"&&S.device_id){St(O=>O.filter(q=>Number(q.id)!==Number(S.device_id)));return}S!=null&&S.device&&St(O=>O.some(ae=>Number(ae.id)===Number(S.device.id))?O.map(ae=>Number(ae.id)===Number(S.device.id)?S.device:ae):[S.device,...O])},onNetworkDiscoveryCompleted:S=>{Hn({...S,nonce:Date.now()})},onNetworkAlert:S=>{Ve(O=>O+1),S!=null&&S.alert&&xn(O=>{const q=Number(S.alert.id);return S.action==="resolved"?O.filter(De=>Number(De.id)!==q):O.some(De=>Number(De.id)===q)?O.map(De=>Number(De.id)===q?S.alert:De):[S.alert,...O]})},onNetworkProbeUpdated:()=>{Ve(S=>S+1)},onNetworkPrintUpdated:()=>{Ve(S=>S+1)},onEnergyUpdated:()=>{jt(S=>S+1),Le.getEnergyOverview(m,{days:30}).then(S=>{if(S!=null&&S.by_unit){const O={};for(const q of S.by_unit)O[Number(q.unit_id)]=q;rr(O)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{nr(S=>S+1)}});return()=>{M.close()}},[e.token]),w.useEffect(()=>{if(!e.token)return;rt(e.token,b,xe).catch(()=>{});const m=setInterval(()=>{rt(e.token,b,xe).catch(()=>{})},12e3);return()=>clearInterval(m)},[e.token,b,xe,rt]),w.useEffect(()=>{h.length>0&&!h.some(m=>m.id===Number(b))&&(D(h[0].id),Pe(null),W(null),ke(null))},[h,b]);const Ct=w.useMemo(()=>T.filter(m=>Number(m.unit_id)===Number(b)),[T,b]),dn=w.useMemo(()=>an.filter(m=>Number(m.unit_id)===Number(b)),[an,b]),Te=h.find(m=>m.id===Number(b))||h[0],Nt=w.useMemo(()=>Bo((Te==null?void 0:Te.sectors)||[]),[Te==null?void 0:Te.sectors]),ss=Nt.length>1,zr=w.useRef(Te);zr.current=Te,w.useEffect(()=>{Ae(Nt.length>1?"ALL":Nt[0]||1)},[Te==null?void 0:Te.id,Nt.length]);const jr=w.useCallback(m=>{var O;if(!(m!=null&&m.sector_id))return;const M=((O=zr.current)==null?void 0:O.sectors)||[];if(Bo(M).length<=1)return;const S=M.find(q=>Number(q.id)===Number(m.sector_id));S&&Ae(yr(S))},[]),pn=Ct.find(m=>m.id===Number(xe))||Ct[0]||null,kr=w.useMemo(()=>((Te==null?void 0:Te.sectors)||[]).find(m=>m.id===Number(ie))||null,[Te,ie]),An=(li=e.user)!=null&&li.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[Nr,C]=w.useState([]);w.useEffect(()=>{try{const m=window.localStorage.getItem(An),M=m?JSON.parse(m):[];C(Array.isArray(M)?M:[])}catch{C([])}},[An]);const Y=w.useMemo(()=>{const m=[];for(const M of _)M.status!=="RESOLVED"&&m.push(`alert:${M.id||M.incident_key}`);for(const M of $n)M.status!=="RESOLVED"&&m.push(`net:${M.id}`);for(const M of T){const S=Wu(M,yn);if(!S.isInactive24h)continue;_.some(q=>Number(q.machine_id)===Number(M.id)&&q.metric_name==="INACTIVITY_24H"&&q.status!=="RESOLVED")||m.push(`inact:${M.id}:${S.mode||"IDLE"}`)}return m},[_,$n,T,yn]),ye=w.useMemo(()=>new Set(Nr),[Nr]),Ne=w.useMemo(()=>Y.filter(m=>!ye.has(m)).length,[Y,ye]),qe=w.useCallback(()=>{Y.length!==0&&C(m=>{const M=new Set(m);let S=!1;for(const q of Y)M.has(q)||(M.add(q),S=!0);if(!S)return m;const O=Array.from(M).slice(-400);try{window.localStorage.setItem(An,JSON.stringify(O))}catch{}return O})},[Y,An]),Ze=w.useMemo(()=>T.reduce((m,M)=>m+Math.max(0,Number(M.pending_messages_count||0)),0),[T]);w.useEffect(()=>{document.title=Ze>0?`(${Ze}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[Ze]);const Tt=ni,Ue=w.useMemo(()=>b1(Ct,Tt),[Ct,Tt]),ze=w.useMemo(()=>{let m=Ct;if(ft!=="ALL"&&(m=m.filter(S=>y1(S,ft,Tt))),!or.trim())return m;const M=or.toLowerCase();return m.filter(S=>String(S.hostname||"").toLowerCase().includes(M)||String(S.ip_address||"").toLowerCase().includes(M)||String(S.sector_name||"").toLowerCase().includes(M))},[Ct,ft,Tt,or]),Ke=h.reduce((m,M)=>{var S,O,q,ae,De;return{total:m.total+(((S=M.summary)==null?void 0:S.total)||0),NORMAL:m.NORMAL+(((O=M.summary)==null?void 0:O.NORMAL)||0),WARNING:m.WARNING+(((q=M.summary)==null?void 0:q.WARNING)||0),CRITICAL:m.CRITICAL+(((ae=M.summary)==null?void 0:ae.CRITICAL)||0),OFFLINE:m.OFFLINE+(((De=M.summary)==null?void 0:De.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Yt(m){const M=await Le.dispatchAuthorizedTask(e.token,m);return await rt(e.token,b,m.machineId),M}async function Ft(m,M){return(await Le.getApprovedPrinters(e.token,m,M)).printers||[]}async function $t(m){const M=await Le.refreshMachineTelemetryNow(e.token,m);return await rt(e.token,b,m),M}async function Tn(m){const M=await Le.updateMachineAgent(e.token,m);return await rt(e.token,b,m),M}async function Is(){f(m=>({...m,busy:!0,resultMsg:""}));try{const m=await Le.updateAllAgents(e.token);await rt(e.token,b,xe),f({open:!0,busy:!1,resultMsg:m.message||"Ordem de atualização enviada para todas as máquinas."})}catch(m){f({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${m.message}`})}}async function os(m,M){const S=await Le.sendMachineMessage(e.token,m,M);return await rt(e.token,b,m),S}const Lr=w.useCallback(async m=>{var S,O;if(!e.token||!m||((S=e.user)==null?void 0:S.role)!=="TECH_N1"&&((O=e.user)==null?void 0:O.role)!=="ADMIN_N2")return;const M=Number(m);H(q=>q.map(ae=>Number(ae.id)===M?{...ae,pending_messages_count:0}:ae)),ke(q=>q!=null&&q.machine&&Number(q.machine.id)===M?{...q,machine:{...q.machine,pending_messages_count:0}}:q);try{await Le.ackMachineMessages(e.token,M),Le.getUnits(e.token).then(q=>x(q.units||[])).catch(()=>{})}catch{}},[e.token,(zs=e.user)==null?void 0:zs.role]);async function wn(m,{unitId:M,sectorId:S}){const O=await Le.updateMachineLocation(e.token,m,{unitId:M,sectorId:S}),q=L==="MAP"?Number(M):b;return L==="MAP"&&D(Number(M)),await rt(e.token,q,m),O}async function st(m,M){const S=await Le.revokeMachine(e.token,m,M,M?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await rt(e.token,b,xe),S}const et=w.useCallback(()=>{Un(!0);try{window.innerWidth<=1366&&un(!0)}catch{}},[]);w.useEffect(()=>{if(!ln)return;const m=M=>{M.key==="Escape"&&ct(!1)};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[ln]);function Pn(m){if(!m)return;const M=h.find(S=>Number(S.id)===Number(m.unit_id));if(m.unit_id&&D(Number(m.unit_id)),M&&Bo(M.sectors||[]).length>1){const S=(M.sectors||[]).find(O=>Number(O.id)===Number(m.sector_id));S&&setTimeout(()=>Ae(yr(S)),0)}W(Number(m.id)),Pe(null),he("FOCUS"),J("MAP"),et()}function ir(m){m&&(D(Number(m.id)),Zt(Yo(m)),W(null),Pe(null),Ot("ALL"),ke(null),he("ISO"),J("MAP"))}function Sn(m,M){!m||!M||(D(Number(m.id)),Zt(Yo(m)),W(Number(M.id)),I({machineId:Number(M.id),nonce:Date.now()}),J("MESSAGES"))}const si=w.useCallback(m=>{m&&(W(m.id),jr(m),et(),Re.current!=="FIRST_PERSON"&&(Pe(null),he("FOCUS")))},[jr,et]),lo=w.useCallback(m=>{m&&(W(m.id),jr(m),et(),Re.current!=="FIRST_PERSON"&&(Pe(null),he("FOCUS")),it({tab:"CHAT",nonce:Date.now()}))},[jr,et]),Rs=w.useCallback(m=>{var M;m&&(Bo(((M=zr.current)==null?void 0:M.sectors)||[]).length>1&&Ae(yr(m)),Pe(Number(m.id)),he("SECTOR"))},[]),oi=w.useCallback(m=>{var M;m!=null&&m.id&&(Pe(Number(m.id)),Bo(((M=zr.current)==null?void 0:M.sectors)||[]).length>1&&Ae(yr(m))),Be(S=>S+1),he("FIRST_PERSON")},[]),As=w.useCallback(()=>{Pe(null),he("ISO")},[]),co=w.useCallback(()=>{Re.current!=="FREE"&&Re.current!=="FIRST_PERSON"&&he("FREE")},[]);w.useEffect(()=>{if(L!=="MAP"||me!=="FIRST_PERSON")return;const m=M=>{var O;if(M.key!=="Escape")return;const S=(((O=document.activeElement)==null?void 0:O.tagName)||"").toUpperCase();S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||bn.open||d.open||(M.preventDefault(),As())};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[L,me,bn.open,d.open,As]);async function la(m){await Le.deleteMachine(e.token,m),W(null),await rt(e.token,b,null)}async function Ul(m){var O;const M=await Le.createUnit(e.token,m);Array.isArray(M.units)&&x(M.units);const S=((O=M.unit)==null?void 0:O.id)||b;if(M.unit&&Pr!=="ALL"){const q=Yo(M.unit);q!==Pr&&Zt(q)}return D(S),W(null),Pe(null),ke(null),he("ISO"),await rt(e.token,S,null),M}async function Ts(m,M){const S=await Le.updateUnit(e.token,m,M);return Array.isArray(S.units)&&x(S.units),await rt(e.token,b,xe),S}const[is,Or]=w.useState(!1),Ps=w.useMemo(()=>{const m=(Te==null?void 0:Te.sectors)||[];if(m.length<2)return{hasWarning:!1,reason:""};const M=Bo(m);for(const S of M){const O=m.filter(ae=>yr(ae)===S),q=rg(O,S);if(q.hasLayoutWarning)return{hasWarning:!0,reason:q.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Te]);async function Wl(m){const M=await Le.applyCorporateTemplate(e.token,m);return Array.isArray(M.units)&&x(M.units),Ae("ALL"),Pe(null),he("ISO"),await rt(e.token,Number(m),null),M}async function ca(m,M=null){Or(!0);try{const S=await Le.reorganizeUnitLayout(e.token,m,{floorLevel:M});return Array.isArray(S.units)&&x(S.units),Pe(null),me==="FIRST_PERSON"&&he("ISO"),await rt(e.token,Number(m),xe),S}finally{Or(!1)}}async function ii(m,M){var ae;const S=await Le.deleteUnit(e.token,m,M),O=Array.isArray(S.units)?S.units:[];x(O);const q=S.target_unit_id||((ae=O[0])==null?void 0:ae.id)||1;return D(q),W(null),Pe(null),ke(null),he("ISO"),await rt(e.token,q,null),S}async function uo(m,M){var O;const S=await Le.createSector(e.token,m,M);return Array.isArray(S.units)&&x(S.units),(O=S.sector)!=null&&O.id&&(Pe(S.sector.id),he("SECTOR")),await rt(e.token,b,xe),S}async function ai(m,M){const S=await Le.updateSector(e.token,m,M);return Array.isArray(S.units)&&x(S.units),await rt(e.token,b,xe),S}async function ua(m,M){const S=await Le.deleteSector(e.token,m,M);return Array.isArray(S.units)&&x(S.units),Number(ie)===Number(m)&&(Pe(null),he("ISO")),await rt(e.token,b,xe),S}return e.checking?r.jsxs(vl,{theme:fe,children:[r.jsx(wl,{}),r.jsx(ld,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(vl,{theme:fe,children:[r.jsx(wl,{}),r.jsx(h1,{onAuthenticated:ri,sessionNotice:i})]}):r.jsxs(vl,{theme:fe,children:[r.jsx(wl,{}),L==="MAP"&&r.jsx(w.Suspense,{fallback:r.jsx(ld,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(nv,{activeUnit:Te,machines:Ct,networkDevices:dn,selectedMachine:pn,selectedNetworkDeviceId:ot,selectedSector:kr,activeFloor:we,activeFilter:ft,nowTimestamp:Tt,cameraMode:me,fpEntryNonce:z,qualityMode:lt,sceneLayers:ns,onUserOrbit:co,onSelectMachine:si,onSelectNetworkDevice:m=>V((m==null?void 0:m.id)||null),onOpenMachineChat:lo,onSelectSector:Rs,onEnterSector:oi,onExitToOverview:As})}),r.jsxs(cv,{children:[r.jsxs(uv,{children:[r.jsxs(em,{children:[r.jsx(Al,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":L==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Fu,{className:"brand-dot-inline",$color:ue?fe.colors.status.NORMAL:fe.colors.status.WARNING,title:ue?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Fu,{$color:ue?fe.colors.status.NORMAL:fe.colors.status.WARNING}),r.jsx("span",{children:ue?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(Xs,{"aria-hidden":"true"}),r.jsxs(dv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(Ho,{type:"button",$active:L==="NETWORK","aria-current":L==="NETWORK"?"page":void 0,onClick:()=>J("NETWORK"),children:[r.jsx(Ko,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Ho,{type:"button",$active:L==="MAP","aria-current":L==="MAP"?"page":void 0,onClick:()=>J("MAP"),children:[r.jsx(_u,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Ho,{type:"button",$active:L==="MESSAGES","aria-current":L==="MESSAGES"?"page":void 0,onClick:()=>J("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(Js,{size:13}),r.jsx("span",{children:"Mensagens"}),Ze>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:Ze})]}),r.jsxs(Ho,{type:"button",$active:L==="INVENTORY","aria-current":L==="INVENTORY"?"page":void 0,onClick:()=>J("INVENTORY"),children:[r.jsx(Cu,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Ho,{type:"button",$active:L==="MONITORING","aria-current":L==="MONITORING"?"page":void 0,onClick:()=>J("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(xh,{size:13}),r.jsx("span",{children:"Monitoramento"}),Ne>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:Ne})]}),r.jsxs(Ho,{type:"button",$active:L==="SETTINGS","aria-current":L==="SETTINGS"?"page":void 0,onClick:()=>J("SETTINGS"),children:[r.jsx(yh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),L==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(Xs,{"aria-hidden":"true"}),r.jsxs(hv,{"aria-label":"Unidades de Saúde",children:[r.jsx(Db,{units:h,selectedUnitId:b,neighborhoodFilter:Pr,onNeighborhoodFilterChange:Zt,onSelectUnit:m=>{D(m),W(null),Pe(null),Ot("ALL"),ke(null),he("ISO")}}),vn&&r.jsxs(mv,{children:[r.jsx(Wi,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Vn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Eu,{size:14})}),Te&&r.jsx(Wi,{type:"button",$iconOnly:!0,onClick:()=>Vn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(_l,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(gv,{children:[r.jsxs(Wi,{type:"button",onClick:at,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(mh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Ls=e.user)==null?void 0:Ls.role)==="ADMIN_N2"&&r.jsxs(Wi,{type:"button",$accent:!0,onClick:()=>f({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(id,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(Xs,{"aria-hidden":"true"}),r.jsxs(wv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:Zh(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:ad(e.user.name)}),r.jsx("span",{className:"u-role",children:Jh[e.user.role]||e.user.role})]}),r.jsx(Gi,{type:"button",$danger:!0,onClick:()=>Sr(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(gh,{size:14})})]})]}),r.jsxs(xv,{type:"button","data-mobile-menu-btn":"true",$dotColor:Ne>0?"#C81E1E":"#0F766E",onClick:()=>ct(!0),"aria-label":"Abrir menu de navegação","aria-expanded":ln,children:[r.jsx(wh,{size:19}),(Ne>0||Ze>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),L==="MAP"?r.jsxs(Sv,{children:[r.jsxs(jv,{children:[r.jsxs(Ev,{children:[r.jsx(Iv,{children:ee?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:fe.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:fe.colors.textSecondary,padding:"0 8px"},children:`3D · ${me}`}),r.jsxs(Fn,{type:"button",onClick:()=>wr(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Cl,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Fn,{type:"button",$active:me==="ISO",onClick:()=>{Pe(null),he("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(Fn,{type:"button",$active:me==="TOP",onClick:()=>he("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(Fn,{type:"button",$active:me==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(me==="FIRST_PERSON")As();else{const m=kr||((Te==null?void 0:Te.sectors)||[]).find(M=>Number(M.id)===Number(pn==null?void 0:pn.sector_id))||((Te==null?void 0:Te.sectors)||[])[0]||null;oi(m)}},title:me==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(vh,{size:13}),r.jsx("span",{children:me==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(Fn,{type:"button",$active:me==="FOCUS",onClick:()=>he("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(Fn,{type:"button",$active:me==="ORBIT",onClick:()=>he(m=>m==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),ss&&r.jsxs(r.Fragment,{children:[r.jsx(Xs,{"aria-hidden":"true"}),r.jsxs(Fn,{type:"button","data-floor-btn":"ALL",$active:we==="ALL",onClick:()=>{Ae("ALL"),Pe(null),(me==="FIRST_PERSON"||me==="SECTOR")&&he("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Nt.length,")"]}),Nt.map(m=>r.jsxs(Fn,{type:"button","data-floor-btn":String(m),$active:Number(we)===m,onClick:()=>{Ae(m),Pe(null),(me==="FIRST_PERSON"||me==="SECTOR")&&he("ISO")},title:`Exibir ${m}º andar em corte aberto`,children:[m,"º Andar"]},`fl-btn-${m}`))]}),r.jsx(Xs,{"aria-hidden":"true"}),r.jsxs(Fn,{type:"button",$active:ns.furniture,onClick:()=>ao("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(Dy,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(Fn,{type:"button",$active:ns.labels,onClick:()=>ao("labels"),title:"Alternar rótulos das estações",children:[r.jsx(By,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsxs(Fn,{type:"button","data-quality-toggle":"true",$active:lt==="HIGH",onClick:()=>{Lt(m=>{const M=m==="HIGH"?"BALANCED":m==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",M)}catch{}return M})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Qm,{size:13}),r.jsx("span",{children:lt==="HIGH"?"Realista":lt==="BALANCED"?"Equilibrado":"Fluido"})]}),((ci=e.user)==null?void 0:ci.role)==="ADMIN_N2"&&Te&&Ps.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(Xs,{"aria-hidden":"true"}),r.jsxs(Fn,{type:"button","data-reorganize-layout":"true",disabled:is,onClick:()=>ca(Te.id),title:`${Ps.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(ro,{size:13}),r.jsx("span",{children:is?"Organizando...":"Organizar corredores"})]})]}),r.jsx(Xs,{"aria-hidden":"true"}),r.jsx(Fn,{type:"button",onClick:()=>wr(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Cl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!ee||ft!=="ALL")&&r.jsxs(_v,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[g1.filter(m=>m.id!=="IDLE"||Ue.supportsIdleCount>0||Ue.idle>0).map(m=>{const M={ALL:Ue.total,ONLINE:Ue.online,WARNING:Ue.warning,CRITICAL:Ue.critical,OFFLINE:Ue.offline,OFFLINE_24H:Ue.offline24h,IDLE:Ue.idle,MESSAGES:Ue.withMessages},S={ALL:{dot:fe.colors.textSecondary,tone:fe.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:wt.NORMAL.accent,tone:wt.NORMAL.text,bg:wt.NORMAL.pillBg},WARNING:{dot:wt.WARNING.accent,tone:wt.WARNING.text,bg:wt.WARNING.pillBg},CRITICAL:{dot:wt.CRITICAL.accent,tone:wt.CRITICAL.text,bg:wt.CRITICAL.pillBg},OFFLINE:{dot:wt.OFFLINE.accent,tone:wt.OFFLINE.text,bg:wt.OFFLINE.pillBg},OFFLINE_24H:{dot:wt.OFFLINE_24H.accent,tone:wt.OFFLINE_24H.text,bg:wt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ji,tone:Ji,bg:"rgba(15, 118, 110, 0.12)"}},O=S[m.id]||S.ALL,q=M[m.id]??0,ae=ft===m.id;return r.jsxs(Cv,{type:"button","data-map-filter":m.id,$active:ae,$zero:q===0&&m.id!=="ALL",$dot:O.dot,$tone:O.tone,$activeBg:O.bg,"aria-pressed":ae,onClick:()=>Ot(De=>De===m.id&&m.id!=="ALL"?"ALL":m.id),children:[m.id==="MESSAGES"?r.jsx(Js,{size:11}):m.id==="OFFLINE_24H"?r.jsx(_s,{size:11}):m.id==="IDLE"?r.jsx(bh,{size:11}):m.id==="CRITICAL"?r.jsx(Gy,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:m.label}),r.jsx("span",{className:"f-cnt",children:q})]},m.id)}),ft!=="ALL"&&r.jsxs(Uu,{type:"button",onClick:()=>Ot("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(hh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Rv,{children:[(()=>{const M=[...Ct.map(O=>({machine:O,info:Wu(O,yn)})).filter(({info:O})=>O.isInactive24h).filter(({machine:O})=>!_.some(q=>Number(q.machine_id)===Number(O.id)&&q.metric_name==="INACTIVITY_24H"&&q.status!=="RESOLVED")).map(({machine:O,info:q})=>({id:`live-inact-${O.id}`,machine_id:O.id,hostname:O.hostname,unit_name:O.unit_name||(Te==null?void 0:Te.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:q.mode==="OFFLINE"?`Sem comunicação há ${Uo(q.seconds)} (>24h).`:`Ligado sem interação há ${Uo(q.seconds)} (>24h).`})),..._],S=M.filter(O=>O.status!=="RESOLVED").length;return cn?r.jsxs(Av,{type:"button",onClick:()=>un(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(Hy,{size:15}),r.jsx("span",{children:"Painel"}),S>0&&r.jsx("span",{className:"alert-pill",children:S})]}):r.jsxs(Tv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Bu,{children:[r.jsxs(Hu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${Ke.total} PCs`,children:[Ue.total," PCs"]}),r.jsx(Gi,{type:"button",onClick:()=>un(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Ed,{size:14})})]})]}),r.jsxs(Pv,{children:[r.jsxs(hl,{$color:fe.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:Ue.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(hl,{$color:fe.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:Ue.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(hl,{$color:fe.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:Ue.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(hl,{$color:fe.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:Ue.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Ue.offline24h>0||Ue.totalPendingMessages>0||Ue.idle>0)&&r.jsxs($v,{children:[Ue.offline24h>0&&r.jsxs(Du,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Ot(O=>O==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(_s,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:Ue.offline24h})]})]}),Ue.totalPendingMessages>0&&r.jsxs(Du,{type:"button",$color:Ji,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Ot(O=>O==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(Js,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:Ue.totalPendingMessages})]})]}),Ue.idle>0&&r.jsxs(Du,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Ot(O=>O==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(bh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:Ue.idle})]})]})]})]}),r.jsxs(Bu,{children:[r.jsxs(Hu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Te==null?void 0:Te.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[ie&&r.jsxs(Uu,{type:"button",onClick:()=>{Pe(null),he("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(hh,{size:12}),r.jsx("span",{children:"Geral"})]}),vn&&Te&&r.jsxs(Uu,{type:"button",onClick:()=>Vn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Eu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Te==null?void 0:Te.sectors)||[]).length===0?r.jsxs(tm,{children:["Nenhum setor cadastrado."," ",vn&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Mv,{children:(ss?Nt:[null]).map(O=>{const q=O===null?(Te==null?void 0:Te.sectors)||[]:((Te==null?void 0:Te.sectors)||[]).filter(ae=>yr(ae)===O);return r.jsxs(qt.Fragment,{children:[O!==null&&r.jsxs("button",{type:"button",onClick:()=>{Ae(O),Pe(null),he("ISO")},style:{border:"none",background:Number(we)===O?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(we)===O?fe.colors.brandPrimary:fe.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:O>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:O===1?"1º Andar (Térreo)":`${O}º Andar`}),r.jsxs("span",{children:[q.length," salas"]})]}),q.map(ae=>{const De=Ct.filter(dt=>Number(dt.sector_id)===Number(ae.id)),lr=ie===ae.id;return r.jsxs(zv,{$selected:lr,onClick:()=>{lr?(Pe(null),he("ISO")):(ss&&Ae(yr(ae)),Pe(ae.id),he("SECTOR"))},title:`Filtrar e aproximar no setor ${be(ae.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:be(ae.name)}),r.jsx("div",{className:"s-code",children:ae.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:De.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(Gi,{type:"button",title:`Entrar em ${be(ae.name)} (1ª pessoa)`,"aria-label":`Entrar em ${be(ae.name)} em primeira pessoa`,onClick:dt=>{dt.stopPropagation(),oi(ae)},children:r.jsx(vh,{size:13})}),vn&&r.jsxs(r.Fragment,{children:[r.jsx(Gi,{type:"button",title:`Editar setor ${be(ae.name)}`,"aria-label":`Editar setor ${be(ae.name)}`,onClick:dt=>{dt.stopPropagation(),Vn("EDIT_SECTOR",ae)},children:r.jsx(_l,{size:13})}),r.jsx(Gi,{type:"button",$danger:!0,title:`Excluir setor ${be(ae.name)}`,"aria-label":`Excluir setor ${be(ae.name)}`,onClick:dt=>{dt.stopPropagation(),Vn("DELETE_SECTOR",ae)},children:r.jsx(Tl,{size:13})})]})]})]})]},ae.id)})]},`rail-fl-${O??"all"}`)})})]}),r.jsxs(Bu,{children:[r.jsxs(Hu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[S," ",S===1?"ativo":"ativos"]})]}),M.length===0?r.jsx(tm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):M.slice(0,5).map(O=>r.jsxs(Lv,{type:"button",$severity:O.severity,$clickable:!!O.machine_id,onClick:()=>{O.machine_id&&(W(Number(O.machine_id)),he("FOCUS"),et())},title:O.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:be(O.hostname||`PC #${O.machine_id}`)}),r.jsx("span",{className:"a-tag",children:O.metric_name==="INACTIVITY_24H"&&O.status!=="RESOLVED"?"Inativo >24h":O.status||O.severity})]}),r.jsx("div",{className:"a-msg",children:be(O.message)}),r.jsxs("div",{className:"a-meta",children:[be(O.unit_name||""),O.external_ticket_id?` · #${O.external_ticket_id}`:""]})]},O.id||O.incident_key))]})]})})(),!ut&&(Ce==null?void 0:Ce.machine)&&r.jsxs(Nv,{type:"button","data-drawer-reopen":"true",onClick:()=>et(),title:`Abrir inspetor de ${be(Ce.machine.hostname)}`,children:[r.jsx(na,{size:14}),r.jsx("span",{children:be(Ce.machine.hostname)})]})]}),r.jsxs(Ov,{children:[r.jsxs(Fv,{type:"button",$collapsed:Rn,onClick:()=>At(m=>!m),"aria-expanded":!Rn,"aria-controls":"rmm-bottom-dock","aria-label":Rn?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Cl,{size:13})}),r.jsx("span",{children:Rn?`${Ct.length} ${Ct.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Dv,{id:"rmm-bottom-dock",$collapsed:Rn,"aria-hidden":Rn,children:[r.jsxs(Bv,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:be((Te==null?void 0:Te.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[ze.length," de ",Ct.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Gm,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:or,onChange:m=>Tr(m.target.value)})]})]}),ze.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:fe.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:at,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:fe.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),ze.map(m=>{const M=fe.colors.status[m.health_status]||fe.colors.status.NORMAL,S=(pn==null?void 0:pn.id)===m.id,O=Math.min(100,Math.max(0,Number(m.cpu_usage_pct||0))),q=Math.min(100,Math.max(0,Number(m.ram_usage_pct||0))),ae=Math.min(100,Math.max(0,Number(m.disk_usage_pct||0))),De=Math.max(0,Math.floor(Number(m.idle_seconds||0))),lr=vd(m.agent_version,"2.3.0"),dt=Wu(m,yn),Mn=m.last_seen_at?Math.max(0,Math.floor((yn-new Date(m.last_seen_at).getTime())/1e3)):0,as=dt.isInactive24h?`Inativo >24h (${Uo(dt.seconds)})`:m.health_status==="OFFLINE"?`Desligado há ${Uo(Mn)}`:lr?`Ativo (${m.agent_version||"2.2.0"})`:De<180?`Em uso (${Uo(De)})`:`Ocioso há ${Uo(De)}`,ho=dt.isInactive24h?fe.colors.status.CRITICAL:m.health_status==="OFFLINE"?fe.colors.status.OFFLINE:De<180?fe.colors.status.NORMAL:fe.colors.status.WARNING,Os=m.health_status==="NORMAL"?"Online":m.health_status==="WARNING"?"Atenção":m.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Hv,{type:"button",$selected:S,$inact:dt.isInactive24h,$prnOk:!!m.spooler_running,onClick:()=>{W(m.id),jr(m),he("FOCUS"),et()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Fu,{$color:M}),m.sector_code]}),r.jsx("span",{children:Os})]}),r.jsxs("div",{className:"n-host",children:[r.jsx("span",{children:m.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(m.pending_messages_count||0)>0&&r.jsxs("span",{title:`${m.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ji,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(Js,{size:10}),m.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:m.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Es,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",O.toFixed(0),"% · RAM ",q.toFixed(0),"% · ",m.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:ho},children:[dt.isInactive24h&&r.jsx(ro,{size:12}),r.jsx("span",{children:as})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${O.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${O}%`,background:fe.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${q.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${q}%`,background:fe.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${ae.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ae}%`,background:fe.colors.status.OFFLINE}})})]})]},m.id)})]})]})]}),(!cn||ut&&Ce)&&r.jsx(kv,{onClick:()=>{un(!0),Un(!1)},"aria-hidden":"true"}),ut&&Ce&&r.jsx(ib,{token:e.token,diagnostics:Ce,units:h,chatMessages:R,taskCatalog:K,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:tr,policySyncNonce:on,remoteSyncNonce:Rt,energySyncNonce:xt,onManageMachinePolicies:m=>{kt("POLICIES"),sr(m||null),J("SETTINGS")},onOpenRemoteSettings:()=>{kt("REMOTE"),J("SETTINGS")},onDispatchTask:Yt,onLoadPrinters:Ft,onRefreshTelemetryNow:$t,onUpdateMachineAgent:Tn,onSendMessage:os,onAckMessages:Lr,onUpdateLocation:wn,onDeleteMachine:la,onFocusCamera:()=>he("FOCUS"),onClose:()=>Un(!1)})]}):r.jsx(pv,{$lockScroll:L==="MESSAGES",children:r.jsxs(w.Suspense,{fallback:r.jsx(fv,{children:"Carregando módulo..."}),children:[L==="NETWORK"&&r.jsx(av,{units:h,allMachines:T,networkDevices:an,energyByUnit:Jt,nowTimestamp:yn,socketConnected:ue,onOpenUnitInMap:ir,onOpenMachineChatInMap:Sn,onRefreshFleet:()=>rt(e.token,b,xe)}),L==="MESSAGES"&&r.jsx(lv,{token:e.token,currentUser:e.user,units:h,allMachines:T,alerts:_,nowTimestamp:yn,targetMachineRequest:E,latestMessageEvent:ce,latestAckEvent:pe,latestDeliveredEvent:oe,latestTaskEvent:ge,onOpenMachineInMap:Pn,onRefreshUnits:()=>Le.getUnits(e.token).then(m=>x(m.units||[])).catch(()=>{})}),L==="INVENTORY"&&r.jsx(sv,{token:e.token,units:h,allMachines:T,networkDevices:an,networkSyncNonce:Dn,latestDiscoveryEvent:vr,currentUser:e.user,latestAgentVersion:(te==null?void 0:te.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:Pn,onOpenUnitInMap:(m,M)=>{const S=h.find(O=>Number(O.id)===Number(m));S&&ir(S),M&&V(M)},onUpdateLocation:wn,onRevokeMachine:st,onRefreshFleet:()=>rt(e.token,b,xe)}),L==="MONITORING"&&r.jsx(ov,{token:e.token,units:h,allMachines:T,alerts:_,networkAlerts:$n,currentUser:e.user,latestAuditEvent:F,energySyncNonce:xt,unseenAlertsCount:Ne,onMarkAlertsSeen:qe,onOpenMachineInMap:Pn,onOpenEnergySettings:()=>{Bn("TARIFF"),kt("ENERGY"),J("SETTINGS")},onOpenPowerSchedules:()=>{Bn("SHUTDOWN"),kt("ENERGY"),J("SETTINGS")},onRefreshFleet:()=>rt(e.token,b,xe)}),L==="SETTINGS"&&r.jsx(iv,{token:e.token,currentUser:e.user,units:h,allMachines:T,agentInfo:te,onDownloadAgent:at,onRevokeMachine:st,initialSection:nt,energyInitialSubTab:In,policySyncNonce:on,remoteSyncNonce:Rt,powerSyncNonce:_t,policyTargetMachine:Cs,onClearPolicyTarget:()=>sr(null)})]})}),r.jsxs(vv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(Vi,{type:"button",$active:L==="NETWORK",onClick:()=>{ct(!1),J("NETWORK")},children:[r.jsx(Ko,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Vi,{type:"button",$active:L==="MAP",onClick:()=>{ct(!1),J("MAP")},children:[r.jsx(_u,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Vi,{type:"button",$active:L==="MESSAGES",$badgeTone:"msg",onClick:()=>{ct(!1),J("MESSAGES")},children:[r.jsx(Js,{size:18}),r.jsx("span",{children:"Mensagens"}),Ze>0&&r.jsx("span",{className:"b-badge",children:Ze>99?"99+":Ze})]}),r.jsxs(Vi,{type:"button",$active:L==="INVENTORY",onClick:()=>{ct(!1),J("INVENTORY")},children:[r.jsx(Cu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Vi,{type:"button",$active:L==="MONITORING"||L==="SETTINGS"||ln,onClick:()=>ct(m=>!m),children:[r.jsx(wh,{size:18}),r.jsx("span",{children:"Mais"}),Ne>0&&r.jsx("span",{className:"b-badge",children:Ne>99?"99+":Ne})]})]}),ln&&r.jsx(yv,{"data-mobile-nav-backdrop":"true",onClick:()=>ct(!1),children:r.jsxs(bv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:m=>m.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(em,{children:[r.jsx(Al,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:fe.colors.textSecondary},children:ue?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Wi,{type:"button",$iconOnly:!0,onClick:()=>ct(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Zr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Zh(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:ad(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Jh[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(mr,{type:"button",$active:L==="NETWORK",onClick:()=>{J("NETWORK"),ct(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ko,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(mr,{type:"button",$active:L==="MAP",onClick:()=>{J("MAP"),ct(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(_u,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(mr,{type:"button",$active:L==="MESSAGES",onClick:()=>{J("MESSAGES"),ct(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Js,{size:17}),r.jsx("span",{children:"Mensagens"})]}),Ze>0&&r.jsx("span",{className:"item-badge msg",children:Ze})]}),r.jsx(mr,{type:"button",$active:L==="INVENTORY",onClick:()=>{J("INVENTORY"),ct(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Cu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(mr,{type:"button",$active:L==="MONITORING",onClick:()=>{J("MONITORING"),ct(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(xh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),Ne>0&&r.jsx("span",{className:"item-badge",children:Ne})]}),r.jsx(mr,{type:"button",$active:L==="SETTINGS",onClick:()=>{J("SETTINGS"),ct(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(yh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),vn&&L==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(mr,{type:"button",onClick:()=>{ct(!1),Vn("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Eu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Te&&r.jsx(mr,{type:"button",onClick:()=>{ct(!1),Vn("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(_l,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(mr,{type:"button",onClick:()=>{ct(!1),at()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(mh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((en=e.user)==null?void 0:en.role)==="ADMIN_N2"&&r.jsx(mr,{type:"button",onClick:()=>{ct(!1),f({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(id,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(mr,{type:"button",$danger:!0,onClick:()=>{ct(!1),Sr("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(gh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(Zb,{isOpen:bn.isOpen,initialMode:bn.mode,units:h,activeUnit:Te,targetSector:bn.targetSector,machines:Ct,onClose:rs,onCreateUnit:Ul,onUpdateUnit:Ts,onDeleteUnit:ii,onCreateSector:uo,onUpdateSector:ai,onDeleteSector:ua,onApplyCorporateTemplate:((Fr=e.user)==null?void 0:Fr.role)==="ADMIN_N2"?Wl:null,onReorganizeUnitLayout:((fo=e.user)==null?void 0:fo.role)==="ADMIN_N2"?ca:null,defaultFloorLevel:we!=="ALL"?Number(we):1}),ot&&L==="MAP"&&r.jsx(Nb,{token:e.token,deviceId:ot,currentUser:e.user,syncNonce:Dn,onClose:()=>V(null),onDeletedDevice:()=>{V(null),rt(e.token,b,xe)},onUpdatedDevice:()=>rt(e.token,b,xe),onOpenProbeMachine:m=>{V(null);const M=T.find(S=>Number(S.id)===Number(m));M&&Pn(M)}}),d.open&&r.jsx(Uv,{onClick:()=>!d.busy&&f({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(Wv,{onClick:m=>m.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[Ke.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(Gv,{type:"button",disabled:d.busy,onClick:()=>f({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(Vv,{type:"button",disabled:d.busy,onClick:Is,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Ax.createRoot(document.getElementById("root")).render(r.jsx(qt.StrictMode,{children:r.jsx(qv,{})}));export{Dy as $,Le as A,Gm as B,Lh as C,eg as D,Pl as E,tv as F,Ym as G,yh as H,bh as I,Eu as J,Oh as K,ab as L,Ji as M,Ml as N,Nb as O,Zr as P,Jn as Q,qt as R,sw as S,Yo as T,Go as U,to as V,ev as W,vd as X,kh as Y,mh as Z,Qv as _,Jm as a,Vo as a0,_l as a1,_d as a2,Vy as a3,pl as a4,Ko as a5,na as a6,Es as a7,Cd as a8,Cu as a9,Jv as aa,Tl as ab,qm as ac,il as ad,Oy as ae,Xv as af,Wy as ag,Yv as ah,Km as ai,Ed as aj,od as ak,b1 as al,Al as am,wt as an,Zv as ao,ew as ap,tw as aq,nw as ar,fe as as,_u as at,rw as au,Ky as av,Fy as aw,Iu as ax,Qm as ay,yr as b,iw as c,Zm as d,Js as e,be as f,tg as g,N as h,ow as i,r as j,Gy as k,ro as l,_s as m,js as n,qy as o,Bo as p,rg as q,w as r,lw as s,vh as t,hh as u,aw as v,y1 as w,Ax as x,ud as y,jx as z};
