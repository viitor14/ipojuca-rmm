const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-UUCPqOxM.js","assets/assetLoader-CPI-4PAM.js","assets/ModelShowcase-DU7BtZxy.js"])))=>i.map(i=>d[i]);
(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const m of f.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=i(d);fetch(d.href,f)}})();function a0(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Kc={exports:{}},di={},Qc={exports:{}},We={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nf;function l0(){if(Nf)return We;Nf=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),m=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),O=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),B=Symbol.iterator;function H(v){return v===null||typeof v!="object"?null:(v=B&&v[B]||v["@@iterator"],typeof v=="function"?v:null)}var ne={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},oe=Object.assign,J={};function L(v,z,be){this.props=v,this.context=z,this.refs=J,this.updater=be||ne}L.prototype.isReactComponent={},L.prototype.setState=function(v,z){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,z,"setState")},L.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function V(){}V.prototype=L.prototype;function E(v,z,be){this.props=v,this.context=z,this.refs=J,this.updater=be||ne}var $=E.prototype=new V;$.constructor=E,oe($,L.prototype),$.isPureReactComponent=!0;var ie=Array.isArray,F=Object.prototype.hasOwnProperty,ae={current:null},W={key:!0,ref:!0,__self:!0,__source:!0};function fe(v,z,be){var ce,ye={},ue=null,Z=null;if(z!=null)for(ce in z.ref!==void 0&&(Z=z.ref),z.key!==void 0&&(ue=""+z.key),z)F.call(z,ce)&&!W.hasOwnProperty(ce)&&(ye[ce]=z[ce]);var pe=arguments.length-2;if(pe===1)ye.children=be;else if(1<pe){for(var Ce=Array(pe),M=0;M<pe;M++)Ce[M]=arguments[M+2];ye.children=Ce}if(v&&v.defaultProps)for(ce in pe=v.defaultProps,pe)ye[ce]===void 0&&(ye[ce]=pe[ce]);return{$$typeof:e,type:v,key:ue,ref:Z,props:ye,_owner:ae.current}}function h(v,z){return{$$typeof:e,type:v.type,key:z,ref:v.ref,props:v.props,_owner:v._owner}}function ke(v){return typeof v=="object"&&v!==null&&v.$$typeof===e}function Re(v){var z={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(be){return z[be]})}var xe=/\/+/g;function G(v,z){return typeof v=="object"&&v!==null&&v.key!=null?Re(""+v.key):z.toString(36)}function re(v,z,be,ce,ye){var ue=typeof v;(ue==="undefined"||ue==="boolean")&&(v=null);var Z=!1;if(v===null)Z=!0;else switch(ue){case"string":case"number":Z=!0;break;case"object":switch(v.$$typeof){case e:case r:Z=!0}}if(Z)return Z=v,ye=ye(Z),v=ce===""?"."+G(Z,0):ce,ie(ye)?(be="",v!=null&&(be=v.replace(xe,"$&/")+"/"),re(ye,z,be,"",function(M){return M})):ye!=null&&(ke(ye)&&(ye=h(ye,be+(!ye.key||Z&&Z.key===ye.key?"":(""+ye.key).replace(xe,"$&/")+"/")+v)),z.push(ye)),1;if(Z=0,ce=ce===""?".":ce+":",ie(v))for(var pe=0;pe<v.length;pe++){ue=v[pe];var Ce=ce+G(ue,pe);Z+=re(ue,z,be,Ce,ye)}else if(Ce=H(v),typeof Ce=="function")for(v=Ce.call(v),pe=0;!(ue=v.next()).done;)ue=ue.value,Ce=ce+G(ue,pe++),Z+=re(ue,z,be,Ce,ye);else if(ue==="object")throw z=String(v),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return Z}function ze(v,z,be){if(v==null)return v;var ce=[],ye=0;return re(v,ce,"","",function(ue){return z.call(be,ue,ye++)}),ce}function Be(v){if(v._status===-1){var z=v._result;z=z(),z.then(function(be){(v._status===0||v._status===-1)&&(v._status=1,v._result=be)},function(be){(v._status===0||v._status===-1)&&(v._status=2,v._result=be)}),v._status===-1&&(v._status=0,v._result=z)}if(v._status===1)return v._result.default;throw v._result}var _e={current:null},_={transition:null},R={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:_,ReactCurrentOwner:ae};function Y(){throw Error("act(...) is not supported in production builds of React.")}return We.Children={map:ze,forEach:function(v,z,be){ze(v,function(){z.apply(this,arguments)},be)},count:function(v){var z=0;return ze(v,function(){z++}),z},toArray:function(v){return ze(v,function(z){return z})||[]},only:function(v){if(!ke(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},We.Component=L,We.Fragment=i,We.Profiler=d,We.PureComponent=E,We.StrictMode=l,We.Suspense=b,We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=R,We.act=Y,We.cloneElement=function(v,z,be){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var ce=oe({},v.props),ye=v.key,ue=v.ref,Z=v._owner;if(z!=null){if(z.ref!==void 0&&(ue=z.ref,Z=ae.current),z.key!==void 0&&(ye=""+z.key),v.type&&v.type.defaultProps)var pe=v.type.defaultProps;for(Ce in z)F.call(z,Ce)&&!W.hasOwnProperty(Ce)&&(ce[Ce]=z[Ce]===void 0&&pe!==void 0?pe[Ce]:z[Ce])}var Ce=arguments.length-2;if(Ce===1)ce.children=be;else if(1<Ce){pe=Array(Ce);for(var M=0;M<Ce;M++)pe[M]=arguments[M+2];ce.children=pe}return{$$typeof:e,type:v.type,key:ye,ref:ue,props:ce,_owner:Z}},We.createContext=function(v){return v={$$typeof:m,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:f,_context:v},v.Consumer=v},We.createElement=fe,We.createFactory=function(v){var z=fe.bind(null,v);return z.type=v,z},We.createRef=function(){return{current:null}},We.forwardRef=function(v){return{$$typeof:y,render:v}},We.isValidElement=ke,We.lazy=function(v){return{$$typeof:A,_payload:{_status:-1,_result:v},_init:Be}},We.memo=function(v,z){return{$$typeof:O,type:v,compare:z===void 0?null:z}},We.startTransition=function(v){var z=_.transition;_.transition={};try{v()}finally{_.transition=z}},We.unstable_act=Y,We.useCallback=function(v,z){return _e.current.useCallback(v,z)},We.useContext=function(v){return _e.current.useContext(v)},We.useDebugValue=function(){},We.useDeferredValue=function(v){return _e.current.useDeferredValue(v)},We.useEffect=function(v,z){return _e.current.useEffect(v,z)},We.useId=function(){return _e.current.useId()},We.useImperativeHandle=function(v,z,be){return _e.current.useImperativeHandle(v,z,be)},We.useInsertionEffect=function(v,z){return _e.current.useInsertionEffect(v,z)},We.useLayoutEffect=function(v,z){return _e.current.useLayoutEffect(v,z)},We.useMemo=function(v,z){return _e.current.useMemo(v,z)},We.useReducer=function(v,z,be){return _e.current.useReducer(v,z,be)},We.useRef=function(v){return _e.current.useRef(v)},We.useState=function(v){return _e.current.useState(v)},We.useSyncExternalStore=function(v,z,be){return _e.current.useSyncExternalStore(v,z,be)},We.useTransition=function(){return _e.current.useTransition()},We.version="18.3.1",We}var Ef;function Vu(){return Ef||(Ef=1,Qc.exports=l0()),Qc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _f;function c0(){if(_f)return di;_f=1;var e=Vu(),r=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function m(y,b,O){var A,B={},H=null,ne=null;O!==void 0&&(H=""+O),b.key!==void 0&&(H=""+b.key),b.ref!==void 0&&(ne=b.ref);for(A in b)l.call(b,A)&&!f.hasOwnProperty(A)&&(B[A]=b[A]);if(y&&y.defaultProps)for(A in b=y.defaultProps,b)B[A]===void 0&&(B[A]=b[A]);return{$$typeof:r,type:y,key:H,ref:ne,props:B,_owner:d.current}}return di.Fragment=i,di.jsx=m,di.jsxs=m,di}var Cf;function u0(){return Cf||(Cf=1,Kc.exports=c0()),Kc.exports}var s=u0(),k=Vu();const Ft=a0(k);var za={},Xc={exports:{}},fn={},Jc={exports:{}},Zc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $f;function d0(){return $f||($f=1,(function(e){function r(_,R){var Y=_.length;_.push(R);e:for(;0<Y;){var v=Y-1>>>1,z=_[v];if(0<d(z,R))_[v]=R,_[Y]=z,Y=v;else break e}}function i(_){return _.length===0?null:_[0]}function l(_){if(_.length===0)return null;var R=_[0],Y=_.pop();if(Y!==R){_[0]=Y;e:for(var v=0,z=_.length,be=z>>>1;v<be;){var ce=2*(v+1)-1,ye=_[ce],ue=ce+1,Z=_[ue];if(0>d(ye,Y))ue<z&&0>d(Z,ye)?(_[v]=Z,_[ue]=Y,v=ue):(_[v]=ye,_[ce]=Y,v=ce);else if(ue<z&&0>d(Z,Y))_[v]=Z,_[ue]=Y,v=ue;else break e}}return R}function d(_,R){var Y=_.sortIndex-R.sortIndex;return Y!==0?Y:_.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var m=Date,y=m.now();e.unstable_now=function(){return m.now()-y}}var b=[],O=[],A=1,B=null,H=3,ne=!1,oe=!1,J=!1,L=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function $(_){for(var R=i(O);R!==null;){if(R.callback===null)l(O);else if(R.startTime<=_)l(O),R.sortIndex=R.expirationTime,r(b,R);else break;R=i(O)}}function ie(_){if(J=!1,$(_),!oe)if(i(b)!==null)oe=!0,Be(F);else{var R=i(O);R!==null&&_e(ie,R.startTime-_)}}function F(_,R){oe=!1,J&&(J=!1,V(fe),fe=-1),ne=!0;var Y=H;try{for($(R),B=i(b);B!==null&&(!(B.expirationTime>R)||_&&!Re());){var v=B.callback;if(typeof v=="function"){B.callback=null,H=B.priorityLevel;var z=v(B.expirationTime<=R);R=e.unstable_now(),typeof z=="function"?B.callback=z:B===i(b)&&l(b),$(R)}else l(b);B=i(b)}if(B!==null)var be=!0;else{var ce=i(O);ce!==null&&_e(ie,ce.startTime-R),be=!1}return be}finally{B=null,H=Y,ne=!1}}var ae=!1,W=null,fe=-1,h=5,ke=-1;function Re(){return!(e.unstable_now()-ke<h)}function xe(){if(W!==null){var _=e.unstable_now();ke=_;var R=!0;try{R=W(!0,_)}finally{R?G():(ae=!1,W=null)}}else ae=!1}var G;if(typeof E=="function")G=function(){E(xe)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,ze=re.port2;re.port1.onmessage=xe,G=function(){ze.postMessage(null)}}else G=function(){L(xe,0)};function Be(_){W=_,ae||(ae=!0,G())}function _e(_,R){fe=L(function(){_(e.unstable_now())},R)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(_){_.callback=null},e.unstable_continueExecution=function(){oe||ne||(oe=!0,Be(F))},e.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):h=0<_?Math.floor(1e3/_):5},e.unstable_getCurrentPriorityLevel=function(){return H},e.unstable_getFirstCallbackNode=function(){return i(b)},e.unstable_next=function(_){switch(H){case 1:case 2:case 3:var R=3;break;default:R=H}var Y=H;H=R;try{return _()}finally{H=Y}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(_,R){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var Y=H;H=_;try{return R()}finally{H=Y}},e.unstable_scheduleCallback=function(_,R,Y){var v=e.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?v+Y:v):Y=v,_){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=Y+z,_={id:A++,callback:R,priorityLevel:_,startTime:Y,expirationTime:z,sortIndex:-1},Y>v?(_.sortIndex=Y,r(O,_),i(b)===null&&_===i(O)&&(J?(V(fe),fe=-1):J=!0,_e(ie,Y-v))):(_.sortIndex=z,r(b,_),oe||ne||(oe=!0,Be(F))),_},e.unstable_shouldYield=Re,e.unstable_wrapCallback=function(_){var R=H;return function(){var Y=H;H=R;try{return _.apply(this,arguments)}finally{H=Y}}}})(Zc)),Zc}var If;function p0(){return If||(If=1,Jc.exports=d0()),Jc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rf;function f0(){if(Rf)return fn;Rf=1;var e=Vu(),r=p0();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function f(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,O=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,A={},B={};function H(t){return b.call(B,t)?!0:b.call(A,t)?!1:O.test(t)?B[t]=!0:(A[t]=!0,!1)}function ne(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function oe(t,n,o,a){if(n===null||typeof n>"u"||ne(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function J(t,n,o,a,c,u,p){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=p}var L={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){L[t]=new J(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];L[n]=new J(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){L[t]=new J(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){L[t]=new J(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){L[t]=new J(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){L[t]=new J(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){L[t]=new J(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){L[t]=new J(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){L[t]=new J(t,5,!1,t.toLowerCase(),null,!1,!1)});var V=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(V,E);L[n]=new J(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(V,E);L[n]=new J(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(V,E);L[n]=new J(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){L[t]=new J(t,1,!1,t.toLowerCase(),null,!1,!1)}),L.xlinkHref=new J("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){L[t]=new J(t,1,!1,t.toLowerCase(),null,!0,!0)});function $(t,n,o,a){var c=L.hasOwnProperty(n)?L[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(oe(n,o,c,a)&&(o=null),a||c===null?H(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var ie=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),ae=Symbol.for("react.portal"),W=Symbol.for("react.fragment"),fe=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),ke=Symbol.for("react.provider"),Re=Symbol.for("react.context"),xe=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),Be=Symbol.for("react.lazy"),_e=Symbol.for("react.offscreen"),_=Symbol.iterator;function R(t){return t===null||typeof t!="object"?null:(t=_&&t[_]||t["@@iterator"],typeof t=="function"?t:null)}var Y=Object.assign,v;function z(t){if(v===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);v=n&&n[1]||""}return`
`+v+t}var be=!1;function ce(t,n){if(!t||be)return"";be=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(T){var a=T}Reflect.construct(t,[],n)}else{try{n.call()}catch(T){a=T}t.call(n.prototype)}else{try{throw Error()}catch(T){a=T}t()}}catch(T){if(T&&a&&typeof T.stack=="string"){for(var c=T.stack.split(`
`),u=a.stack.split(`
`),p=c.length-1,g=u.length-1;1<=p&&0<=g&&c[p]!==u[g];)g--;for(;1<=p&&0<=g;p--,g--)if(c[p]!==u[g]){if(p!==1||g!==1)do if(p--,g--,0>g||c[p]!==u[g]){var w=`
`+c[p].replace(" at new "," at ");return t.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",t.displayName)),w}while(1<=p&&0<=g);break}}}finally{be=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?z(t):""}function ye(t){switch(t.tag){case 5:return z(t.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return t=ce(t.type,!1),t;case 11:return t=ce(t.type.render,!1),t;case 1:return t=ce(t.type,!0),t;default:return""}}function ue(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case W:return"Fragment";case ae:return"Portal";case h:return"Profiler";case fe:return"StrictMode";case G:return"Suspense";case re:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Re:return(t.displayName||"Context")+".Consumer";case ke:return(t._context.displayName||"Context")+".Provider";case xe:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ze:return n=t.displayName||null,n!==null?n:ue(t.type)||"Memo";case Be:n=t._payload,t=t._init;try{return ue(t(n))}catch{}}return null}function Z(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ue(n);case 8:return n===fe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function pe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ce(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function M(t){var n=Ce(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,u.call(this,p)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ue(t){t._valueTracker||(t._valueTracker=M(t))}function qe(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Ce(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function lt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function _t(t,n){var o=n.checked;return Y({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function De(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=pe(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ct(t,n){n=n.checked,n!=null&&$(t,"checked",n,!1)}function on(t,n){ct(t,n);var o=pe(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Bt(t,n.type,o):n.hasOwnProperty("defaultValue")&&Bt(t,n.type,pe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Dt(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Bt(t,n,o){(n!=="number"||lt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var vt=Array.isArray;function St(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+pe(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Ct(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return Y({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function an(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(vt(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:pe(o)}}function Jt(t,n){var o=pe(n.value),a=pe(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function hn(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function ft(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function mn(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?ft(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Zt,Vt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Zt=Zt||document.createElement("div"),Zt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Zt.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function $t(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var Pt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ze=["Webkit","ms","Moz","O"];Object.keys(Pt).forEach(function(t){Ze.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Pt[n]=Pt[t]})});function Gn(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||Pt.hasOwnProperty(t)&&Pt[t]?(""+n).trim():n+"px"}function ee(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Gn(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var kn=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qn(t,n){if(n){if(kn[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Nn(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yn=null;function ut(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var q=null,He=null,yt=null;function Wt(t){if(t=Qo(t)){if(typeof q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Xi(n),q(t.stateNode,t.type,n))}}function hs(t){He?yt?yt.push(t):yt=[t]:He=t}function ms(){if(He){var t=He,n=yt;if(yt=He=null,Wt(t),n)for(t=0;t<n.length;t++)Wt(n[t])}}function En(t,n){return t(n)}function _n(){}var Cn=!1;function $n(t,n,o){if(Cn)return t(n,o);Cn=!0;try{return En(t,n,o)}finally{Cn=!1,(He!==null||yt!==null)&&(_n(),ms())}}function In(t,n){var o=t.stateNode;if(o===null)return null;var a=Xi(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var gs=!1;if(y)try{var ur={};Object.defineProperty(ur,"passive",{get:function(){gs=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{gs=!1}function Kn(t,n,o,a,c,u,p,g,w){var T=Array.prototype.slice.call(arguments,3);try{n.apply(o,T)}catch(Q){this.onError(Q)}}var jr=!1,Rn=null,kr=!1,Qn=null,dr={onError:function(t){jr=!0,Rn=t}};function Po(t,n,o,a,c,u,p,g,w){jr=!1,Rn=null,Kn.apply(dr,arguments)}function Fr(t,n,o,a,c,u,p,g,w){if(Po.apply(this,arguments),jr){if(jr){var T=Rn;jr=!1,Rn=null}else throw Error(i(198));kr||(kr=!0,Qn=T)}}function en(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function xs(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Dr(t){if(en(t)!==t)throw Error(i(188))}function nt(t){var n=t.alternate;if(!n){if(n=en(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return Dr(c),t;if(u===a)return Dr(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var p=!1,g=c.child;g;){if(g===o){p=!0,o=c,a=u;break}if(g===a){p=!0,a=c,o=u;break}g=g.sibling}if(!p){for(g=u.child;g;){if(g===o){p=!0,o=u,a=c;break}if(g===a){p=!0,a=u,o=c;break}g=g.sibling}if(!p)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function It(t){return t=nt(t),t!==null?ys(t):null}function ys(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=ys(t);if(n!==null)return n;t=t.sibling}return null}var Ae=r.unstable_scheduleCallback,gn=r.unstable_cancelCallback,Br=r.unstable_shouldYield,Nr=r.unstable_requestPaint,et=r.unstable_now,An=r.unstable_getCurrentPriorityLevel,P=r.unstable_ImmediatePriority,se=r.unstable_UserBlockingPriority,ve=r.unstable_NormalPriority,Le=r.unstable_LowPriority,Ie=r.unstable_IdlePriority,jt=null,ht=null;function xn(t){if(ht&&typeof ht.onCommitFiberRoot=="function")try{ht.onCommitFiberRoot(jt,t,void 0,(t.current.flags&128)===128)}catch{}}var Xe=Math.clz32?Math.clz32:pr,tt=Math.log,yn=Math.LN2;function pr(t){return t>>>=0,t===0?32:31-(tt(t)/yn|0)|0}var Tn=64,Gt=4194304;function Xn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Pn(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,p=o&268435455;if(p!==0){var g=p&~c;g!==0?a=Xn(g):(u&=p,u!==0&&(a=Xn(u)))}else p=o&~c,p!==0?a=Xn(p):u!==0&&(a=Xn(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-Xe(n),c=1<<o,a|=t[o],n&=~c;return a}function bs(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Hs(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var p=31-Xe(u),g=1<<p,w=c[p];w===-1?((g&o)===0||(g&a)!==0)&&(c[p]=bs(g,n)):w<=n&&(t.expiredLanes|=g),u&=~g}}function dt(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Mt(){var t=Tn;return Tn<<=1,(Tn&4194240)===0&&(Tn=64),t}function Hr(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Mn(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Xe(n),t[n]=o}function fr(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Xe(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function vs(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-Xe(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Ye=0;function zi(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Li,Us,Mo,zo,Oi,Vs=!1,Ws=[],hr=null,mr=null,gr=null,Ur=new Map,Vr=new Map,Jn=[],Fi="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Lo(t,n){switch(t){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":Ur.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vr.delete(n.pointerId)}}function Wr(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Qo(n),n!==null&&Us(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function x(t,n,o,a,c){switch(n){case"focusin":return hr=Wr(hr,t,n,o,a,c),!0;case"dragenter":return mr=Wr(mr,t,n,o,a,c),!0;case"mouseover":return gr=Wr(gr,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return Ur.set(u,Wr(Ur.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,Vr.set(u,Wr(Vr.get(u)||null,t,n,o,a,c)),!0}return!1}function U(t){var n=ws(t.target);if(n!==null){var o=en(n);if(o!==null){if(n=o.tag,n===13){if(n=xs(o),n!==null){t.blockedOn=n,Oi(t.priority,function(){Mo(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function S(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=Oo(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);Yn=a,o.target.dispatchEvent(a),Yn=null}else return n=Qo(o),n!==null&&Us(n),t.blockedOn=o,!1;n.shift()}return!0}function D(t,n,o){S(t)&&o.delete(n)}function le(){Vs=!1,hr!==null&&S(hr)&&(hr=null),mr!==null&&S(mr)&&(mr=null),gr!==null&&S(gr)&&(gr=null),Ur.forEach(D),Vr.forEach(D)}function ge(t,n){t.blockedOn===n&&(t.blockedOn=null,Vs||(Vs=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,le)))}function Te(t){function n(c){return ge(c,t)}if(0<Ws.length){ge(Ws[0],t);for(var o=1;o<Ws.length;o++){var a=Ws[o];a.blockedOn===t&&(a.blockedOn=null)}}for(hr!==null&&ge(hr,t),mr!==null&&ge(mr,t),gr!==null&&ge(gr,t),Ur.forEach(n),Vr.forEach(n),o=0;o<Jn.length;o++)a=Jn[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<Jn.length&&(o=Jn[0],o.blockedOn===null);)U(o),o.blockedOn===null&&Jn.shift()}var qt=ie.ReactCurrentBatchConfig,rt=!0;function Zn(t,n,o,a){var c=Ye,u=qt.transition;qt.transition=null;try{Ye=1,Er(t,n,o,a)}finally{Ye=c,qt.transition=u}}function Gs(t,n,o,a){var c=Ye,u=qt.transition;qt.transition=null;try{Ye=4,Er(t,n,o,a)}finally{Ye=c,qt.transition=u}}function Er(t,n,o,a){if(rt){var c=Oo(t,n,o,a);if(c===null)Fl(t,n,a,zn,o),Lo(t,a);else if(x(c,t,n,o,a))a.stopPropagation();else if(Lo(t,a),n&4&&-1<Fi.indexOf(t)){for(;c!==null;){var u=Qo(c);if(u!==null&&Li(u),u=Oo(t,n,o,a),u===null&&Fl(t,n,a,zn,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else Fl(t,n,a,null,o)}}var zn=null;function Oo(t,n,o,a){if(zn=null,t=ut(a),t=ws(t),t!==null)if(n=en(t),n===null)t=null;else if(o=n.tag,o===13){if(t=xs(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return zn=t,null}function ud(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(An()){case P:return 1;case se:return 4;case ve:case Le:return 16;case Ie:return 536870912;default:return 16}default:return 16}}var Gr=null,jl=null,Di=null;function dd(){if(Di)return Di;var t,n=jl,o=n.length,a,c="value"in Gr?Gr.value:Gr.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var p=o-t;for(a=1;a<=p&&n[o-a]===c[u-a];a++);return Di=c.slice(t,1<a?1-a:void 0)}function Bi(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hi(){return!0}function pd(){return!1}function bn(t){function n(o,a,c,u,p){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var g in t)t.hasOwnProperty(g)&&(o=t[g],this[g]=o?o(u):u[g]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Hi:pd,this.isPropagationStopped=pd,this}return Y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Hi)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Hi)},persist:function(){},isPersistent:Hi}),n}var qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kl=bn(qs),Fo=Y({},qs,{view:0,detail:0}),Pm=bn(Fo),Nl,El,Do,Ui=Y({},Fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(Nl=t.screenX-Do.screenX,El=t.screenY-Do.screenY):El=Nl=0,Do=t),Nl)},movementY:function(t){return"movementY"in t?t.movementY:El}}),fd=bn(Ui),Mm=Y({},Ui,{dataTransfer:0}),zm=bn(Mm),Lm=Y({},Fo,{relatedTarget:0}),_l=bn(Lm),Om=Y({},qs,{animationName:0,elapsedTime:0,pseudoElement:0}),Fm=bn(Om),Dm=Y({},qs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Bm=bn(Dm),Hm=Y({},qs,{data:0}),hd=bn(Hm),Um={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gm(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Wm[t])?!!n[t]:!1}function Cl(){return Gm}var qm=Y({},Fo,{key:function(t){if(t.key){var n=Um[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bi(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vm[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cl,charCode:function(t){return t.type==="keypress"?Bi(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bi(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ym=bn(qm),Km=Y({},Ui,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),md=bn(Km),Qm=Y({},Fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cl}),Xm=bn(Qm),Jm=Y({},qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zm=bn(Jm),eg=Y({},Ui,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),tg=bn(eg),ng=[9,13,27,32],$l=y&&"CompositionEvent"in window,Bo=null;y&&"documentMode"in document&&(Bo=document.documentMode);var rg=y&&"TextEvent"in window&&!Bo,gd=y&&(!$l||Bo&&8<Bo&&11>=Bo),xd=" ",yd=!1;function bd(t,n){switch(t){case"keyup":return ng.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ys=!1;function sg(t,n){switch(t){case"compositionend":return vd(n);case"keypress":return n.which!==32?null:(yd=!0,xd);case"textInput":return t=n.data,t===xd&&yd?null:t;default:return null}}function og(t,n){if(Ys)return t==="compositionend"||!$l&&bd(t,n)?(t=dd(),Di=jl=Gr=null,Ys=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return gd&&n.locale!=="ko"?null:n.data;default:return null}}var ig={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ig[t.type]:n==="textarea"}function Sd(t,n,o,a){hs(a),n=Yi(n,"onChange"),0<n.length&&(o=new kl("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var Ho=null,Uo=null;function ag(t){Dd(t,0)}function Vi(t){var n=Zs(t);if(qe(n))return t}function lg(t,n){if(t==="change")return n}var jd=!1;if(y){var Il;if(y){var Rl="oninput"in document;if(!Rl){var kd=document.createElement("div");kd.setAttribute("oninput","return;"),Rl=typeof kd.oninput=="function"}Il=Rl}else Il=!1;jd=Il&&(!document.documentMode||9<document.documentMode)}function Nd(){Ho&&(Ho.detachEvent("onpropertychange",Ed),Uo=Ho=null)}function Ed(t){if(t.propertyName==="value"&&Vi(Uo)){var n=[];Sd(n,Uo,t,ut(t)),$n(ag,n)}}function cg(t,n,o){t==="focusin"?(Nd(),Ho=n,Uo=o,Ho.attachEvent("onpropertychange",Ed)):t==="focusout"&&Nd()}function ug(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vi(Uo)}function dg(t,n){if(t==="click")return Vi(n)}function pg(t,n){if(t==="input"||t==="change")return Vi(n)}function fg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var er=typeof Object.is=="function"?Object.is:fg;function Vo(t,n){if(er(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!b.call(n,c)||!er(t[c],n[c]))return!1}return!0}function _d(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Cd(t,n){var o=_d(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=_d(o)}}function $d(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?$d(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Id(){for(var t=window,n=lt();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=lt(t.document)}return n}function Al(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function hg(t){var n=Id(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&$d(o.ownerDocument.documentElement,o)){if(a!==null&&Al(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Cd(o,u);var p=Cd(o,a);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(p.node,p.offset)):(n.setEnd(p.node,p.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var mg=y&&"documentMode"in document&&11>=document.documentMode,Ks=null,Tl=null,Wo=null,Pl=!1;function Rd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Pl||Ks==null||Ks!==lt(a)||(a=Ks,"selectionStart"in a&&Al(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Wo&&Vo(Wo,a)||(Wo=a,a=Yi(Tl,"onSelect"),0<a.length&&(n=new kl("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=Ks)))}function Wi(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var Qs={animationend:Wi("Animation","AnimationEnd"),animationiteration:Wi("Animation","AnimationIteration"),animationstart:Wi("Animation","AnimationStart"),transitionend:Wi("Transition","TransitionEnd")},Ml={},Ad={};y&&(Ad=document.createElement("div").style,"AnimationEvent"in window||(delete Qs.animationend.animation,delete Qs.animationiteration.animation,delete Qs.animationstart.animation),"TransitionEvent"in window||delete Qs.transitionend.transition);function Gi(t){if(Ml[t])return Ml[t];if(!Qs[t])return t;var n=Qs[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Ad)return Ml[t]=n[o];return t}var Td=Gi("animationend"),Pd=Gi("animationiteration"),Md=Gi("animationstart"),zd=Gi("transitionend"),Ld=new Map,Od="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(t,n){Ld.set(t,n),f(n,[t])}for(var zl=0;zl<Od.length;zl++){var Ll=Od[zl],gg=Ll.toLowerCase(),xg=Ll[0].toUpperCase()+Ll.slice(1);qr(gg,"on"+xg)}qr(Td,"onAnimationEnd"),qr(Pd,"onAnimationIteration"),qr(Md,"onAnimationStart"),qr("dblclick","onDoubleClick"),qr("focusin","onFocus"),qr("focusout","onBlur"),qr(zd,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Go));function Fd(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,Fr(a,n,void 0,t),t.currentTarget=null}function Dd(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var p=a.length-1;0<=p;p--){var g=a[p],w=g.instance,T=g.currentTarget;if(g=g.listener,w!==u&&c.isPropagationStopped())break e;Fd(c,g,T),u=w}else for(p=0;p<a.length;p++){if(g=a[p],w=g.instance,T=g.currentTarget,g=g.listener,w!==u&&c.isPropagationStopped())break e;Fd(c,g,T),u=w}}}if(kr)throw t=Qn,kr=!1,Qn=null,t}function ot(t,n){var o=n[Wl];o===void 0&&(o=n[Wl]=new Set);var a=t+"__bubble";o.has(a)||(Bd(n,t,2,!1),o.add(a))}function Ol(t,n,o){var a=0;n&&(a|=4),Bd(o,t,a,n)}var qi="_reactListening"+Math.random().toString(36).slice(2);function qo(t){if(!t[qi]){t[qi]=!0,l.forEach(function(o){o!=="selectionchange"&&(yg.has(o)||Ol(o,!1,t),Ol(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[qi]||(n[qi]=!0,Ol("selectionchange",!1,n))}}function Bd(t,n,o,a){switch(ud(n)){case 1:var c=Zn;break;case 4:c=Gs;break;default:c=Er}o=c.bind(null,n,o,t),c=void 0,!gs||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function Fl(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var p=a.tag;if(p===3||p===4){var g=a.stateNode.containerInfo;if(g===c||g.nodeType===8&&g.parentNode===c)break;if(p===4)for(p=a.return;p!==null;){var w=p.tag;if((w===3||w===4)&&(w=p.stateNode.containerInfo,w===c||w.nodeType===8&&w.parentNode===c))return;p=p.return}for(;g!==null;){if(p=ws(g),p===null)return;if(w=p.tag,w===5||w===6){a=u=p;continue e}g=g.parentNode}}a=a.return}$n(function(){var T=u,Q=ut(o),X=[];e:{var K=Ld.get(t);if(K!==void 0){var me=kl,je=t;switch(t){case"keypress":if(Bi(o)===0)break e;case"keydown":case"keyup":me=Ym;break;case"focusin":je="focus",me=_l;break;case"focusout":je="blur",me=_l;break;case"beforeblur":case"afterblur":me=_l;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":me=fd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":me=zm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":me=Xm;break;case Td:case Pd:case Md:me=Fm;break;case zd:me=Zm;break;case"scroll":me=Pm;break;case"wheel":me=tg;break;case"copy":case"cut":case"paste":me=Bm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":me=md}var Ne=(n&4)!==0,wt=!Ne&&t==="scroll",C=Ne?K!==null?K+"Capture":null:K;Ne=[];for(var j=T,I;j!==null;){I=j;var te=I.stateNode;if(I.tag===5&&te!==null&&(I=te,C!==null&&(te=In(j,C),te!=null&&Ne.push(Yo(j,te,I)))),wt)break;j=j.return}0<Ne.length&&(K=new me(K,je,null,o,Q),X.push({event:K,listeners:Ne}))}}if((n&7)===0){e:{if(K=t==="mouseover"||t==="pointerover",me=t==="mouseout"||t==="pointerout",K&&o!==Yn&&(je=o.relatedTarget||o.fromElement)&&(ws(je)||je[_r]))break e;if((me||K)&&(K=Q.window===Q?Q:(K=Q.ownerDocument)?K.defaultView||K.parentWindow:window,me?(je=o.relatedTarget||o.toElement,me=T,je=je?ws(je):null,je!==null&&(wt=en(je),je!==wt||je.tag!==5&&je.tag!==6)&&(je=null)):(me=null,je=T),me!==je)){if(Ne=fd,te="onMouseLeave",C="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(Ne=md,te="onPointerLeave",C="onPointerEnter",j="pointer"),wt=me==null?K:Zs(me),I=je==null?K:Zs(je),K=new Ne(te,j+"leave",me,o,Q),K.target=wt,K.relatedTarget=I,te=null,ws(Q)===T&&(Ne=new Ne(C,j+"enter",je,o,Q),Ne.target=I,Ne.relatedTarget=wt,te=Ne),wt=te,me&&je)t:{for(Ne=me,C=je,j=0,I=Ne;I;I=Xs(I))j++;for(I=0,te=C;te;te=Xs(te))I++;for(;0<j-I;)Ne=Xs(Ne),j--;for(;0<I-j;)C=Xs(C),I--;for(;j--;){if(Ne===C||C!==null&&Ne===C.alternate)break t;Ne=Xs(Ne),C=Xs(C)}Ne=null}else Ne=null;me!==null&&Hd(X,K,me,Ne,!1),je!==null&&wt!==null&&Hd(X,wt,je,Ne,!0)}}e:{if(K=T?Zs(T):window,me=K.nodeName&&K.nodeName.toLowerCase(),me==="select"||me==="input"&&K.type==="file")var Ee=lg;else if(wd(K))if(jd)Ee=pg;else{Ee=ug;var Pe=cg}else(me=K.nodeName)&&me.toLowerCase()==="input"&&(K.type==="checkbox"||K.type==="radio")&&(Ee=dg);if(Ee&&(Ee=Ee(t,T))){Sd(X,Ee,o,Q);break e}Pe&&Pe(t,K,T),t==="focusout"&&(Pe=K._wrapperState)&&Pe.controlled&&K.type==="number"&&Bt(K,"number",K.value)}switch(Pe=T?Zs(T):window,t){case"focusin":(wd(Pe)||Pe.contentEditable==="true")&&(Ks=Pe,Tl=T,Wo=null);break;case"focusout":Wo=Tl=Ks=null;break;case"mousedown":Pl=!0;break;case"contextmenu":case"mouseup":case"dragend":Pl=!1,Rd(X,o,Q);break;case"selectionchange":if(mg)break;case"keydown":case"keyup":Rd(X,o,Q)}var Me;if($l)e:{switch(t){case"compositionstart":var Oe="onCompositionStart";break e;case"compositionend":Oe="onCompositionEnd";break e;case"compositionupdate":Oe="onCompositionUpdate";break e}Oe=void 0}else Ys?bd(t,o)&&(Oe="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(Oe="onCompositionStart");Oe&&(gd&&o.locale!=="ko"&&(Ys||Oe!=="onCompositionStart"?Oe==="onCompositionEnd"&&Ys&&(Me=dd()):(Gr=Q,jl="value"in Gr?Gr.value:Gr.textContent,Ys=!0)),Pe=Yi(T,Oe),0<Pe.length&&(Oe=new hd(Oe,t,null,o,Q),X.push({event:Oe,listeners:Pe}),Me?Oe.data=Me:(Me=vd(o),Me!==null&&(Oe.data=Me)))),(Me=rg?sg(t,o):og(t,o))&&(T=Yi(T,"onBeforeInput"),0<T.length&&(Q=new hd("onBeforeInput","beforeinput",null,o,Q),X.push({event:Q,listeners:T}),Q.data=Me))}Dd(X,n)})}function Yo(t,n,o){return{instance:t,listener:n,currentTarget:o}}function Yi(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=In(t,o),u!=null&&a.unshift(Yo(t,u,c)),u=In(t,n),u!=null&&a.push(Yo(t,u,c))),t=t.return}return a}function Xs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Hd(t,n,o,a,c){for(var u=n._reactName,p=[];o!==null&&o!==a;){var g=o,w=g.alternate,T=g.stateNode;if(w!==null&&w===a)break;g.tag===5&&T!==null&&(g=T,c?(w=In(o,u),w!=null&&p.unshift(Yo(o,w,g))):c||(w=In(o,u),w!=null&&p.push(Yo(o,w,g)))),o=o.return}p.length!==0&&t.push({event:n,listeners:p})}var bg=/\r\n?/g,vg=/\u0000|\uFFFD/g;function Ud(t){return(typeof t=="string"?t:""+t).replace(bg,`
`).replace(vg,"")}function Ki(t,n,o){if(n=Ud(n),Ud(t)!==n&&o)throw Error(i(425))}function Qi(){}var Dl=null,Bl=null;function Hl(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ul=typeof setTimeout=="function"?setTimeout:void 0,wg=typeof clearTimeout=="function"?clearTimeout:void 0,Vd=typeof Promise=="function"?Promise:void 0,Sg=typeof queueMicrotask=="function"?queueMicrotask:typeof Vd<"u"?function(t){return Vd.resolve(null).then(t).catch(jg)}:Ul;function jg(t){setTimeout(function(){throw t})}function Vl(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),Te(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);Te(n)}function Yr(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Wd(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var Js=Math.random().toString(36).slice(2),xr="__reactFiber$"+Js,Ko="__reactProps$"+Js,_r="__reactContainer$"+Js,Wl="__reactEvents$"+Js,kg="__reactListeners$"+Js,Ng="__reactHandles$"+Js;function ws(t){var n=t[xr];if(n)return n;for(var o=t.parentNode;o;){if(n=o[_r]||o[xr]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=Wd(t);t!==null;){if(o=t[xr])return o;t=Wd(t)}return n}t=o,o=t.parentNode}return null}function Qo(t){return t=t[xr]||t[_r],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Zs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Xi(t){return t[Ko]||null}var Gl=[],eo=-1;function Kr(t){return{current:t}}function it(t){0>eo||(t.current=Gl[eo],Gl[eo]=null,eo--)}function st(t,n){eo++,Gl[eo]=t.current,t.current=n}var Qr={},Yt=Kr(Qr),ln=Kr(!1),Ss=Qr;function to(t,n){var o=t.type.contextTypes;if(!o)return Qr;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function cn(t){return t=t.childContextTypes,t!=null}function Ji(){it(ln),it(Yt)}function Gd(t,n,o){if(Yt.current!==Qr)throw Error(i(168));st(Yt,n),st(ln,o)}function qd(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,Z(t)||"Unknown",c));return Y({},o,a)}function Zi(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Qr,Ss=Yt.current,st(Yt,t),st(ln,ln.current),!0}function Yd(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=qd(t,n,Ss),a.__reactInternalMemoizedMergedChildContext=t,it(ln),it(Yt),st(Yt,t)):it(ln),st(ln,o)}var Cr=null,ea=!1,ql=!1;function Kd(t){Cr===null?Cr=[t]:Cr.push(t)}function Eg(t){ea=!0,Kd(t)}function Xr(){if(!ql&&Cr!==null){ql=!0;var t=0,n=Ye;try{var o=Cr;for(Ye=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Cr=null,ea=!1}catch(c){throw Cr!==null&&(Cr=Cr.slice(t+1)),Ae(P,Xr),c}finally{Ye=n,ql=!1}}return null}var no=[],ro=0,ta=null,na=0,Ln=[],On=0,js=null,$r=1,Ir="";function ks(t,n){no[ro++]=na,no[ro++]=ta,ta=t,na=n}function Qd(t,n,o){Ln[On++]=$r,Ln[On++]=Ir,Ln[On++]=js,js=t;var a=$r;t=Ir;var c=32-Xe(a)-1;a&=~(1<<c),o+=1;var u=32-Xe(n)+c;if(30<u){var p=c-c%5;u=(a&(1<<p)-1).toString(32),a>>=p,c-=p,$r=1<<32-Xe(n)+c|o<<c|a,Ir=u+t}else $r=1<<u|o<<c|a,Ir=t}function Yl(t){t.return!==null&&(ks(t,1),Qd(t,1,0))}function Kl(t){for(;t===ta;)ta=no[--ro],no[ro]=null,na=no[--ro],no[ro]=null;for(;t===js;)js=Ln[--On],Ln[On]=null,Ir=Ln[--On],Ln[On]=null,$r=Ln[--On],Ln[On]=null}var vn=null,wn=null,pt=!1,tr=null;function Xd(t,n){var o=Hn(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function Jd(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,vn=t,wn=Yr(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,vn=t,wn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=js!==null?{id:$r,overflow:Ir}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=Hn(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,vn=t,wn=null,!0):!1;default:return!1}}function Ql(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Xl(t){if(pt){var n=wn;if(n){var o=n;if(!Jd(t,n)){if(Ql(t))throw Error(i(418));n=Yr(o.nextSibling);var a=vn;n&&Jd(t,n)?Xd(a,o):(t.flags=t.flags&-4097|2,pt=!1,vn=t)}}else{if(Ql(t))throw Error(i(418));t.flags=t.flags&-4097|2,pt=!1,vn=t}}}function Zd(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;vn=t}function ra(t){if(t!==vn)return!1;if(!pt)return Zd(t),pt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!Hl(t.type,t.memoizedProps)),n&&(n=wn)){if(Ql(t))throw ep(),Error(i(418));for(;n;)Xd(t,n),n=Yr(n.nextSibling)}if(Zd(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){wn=Yr(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}wn=null}}else wn=vn?Yr(t.stateNode.nextSibling):null;return!0}function ep(){for(var t=wn;t;)t=Yr(t.nextSibling)}function so(){wn=vn=null,pt=!1}function Jl(t){tr===null?tr=[t]:tr.push(t)}var _g=ie.ReactCurrentBatchConfig;function Xo(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(p){var g=c.refs;p===null?delete g[u]:g[u]=p},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function sa(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function tp(t){var n=t._init;return n(t._payload)}function np(t){function n(C,j){if(t){var I=C.deletions;I===null?(C.deletions=[j],C.flags|=16):I.push(j)}}function o(C,j){if(!t)return null;for(;j!==null;)n(C,j),j=j.sibling;return null}function a(C,j){for(C=new Map;j!==null;)j.key!==null?C.set(j.key,j):C.set(j.index,j),j=j.sibling;return C}function c(C,j){return C=os(C,j),C.index=0,C.sibling=null,C}function u(C,j,I){return C.index=I,t?(I=C.alternate,I!==null?(I=I.index,I<j?(C.flags|=2,j):I):(C.flags|=2,j)):(C.flags|=1048576,j)}function p(C){return t&&C.alternate===null&&(C.flags|=2),C}function g(C,j,I,te){return j===null||j.tag!==6?(j=Uc(I,C.mode,te),j.return=C,j):(j=c(j,I),j.return=C,j)}function w(C,j,I,te){var Ee=I.type;return Ee===W?Q(C,j,I.props.children,te,I.key):j!==null&&(j.elementType===Ee||typeof Ee=="object"&&Ee!==null&&Ee.$$typeof===Be&&tp(Ee)===j.type)?(te=c(j,I.props),te.ref=Xo(C,j,I),te.return=C,te):(te=Ca(I.type,I.key,I.props,null,C.mode,te),te.ref=Xo(C,j,I),te.return=C,te)}function T(C,j,I,te){return j===null||j.tag!==4||j.stateNode.containerInfo!==I.containerInfo||j.stateNode.implementation!==I.implementation?(j=Vc(I,C.mode,te),j.return=C,j):(j=c(j,I.children||[]),j.return=C,j)}function Q(C,j,I,te,Ee){return j===null||j.tag!==7?(j=As(I,C.mode,te,Ee),j.return=C,j):(j=c(j,I),j.return=C,j)}function X(C,j,I){if(typeof j=="string"&&j!==""||typeof j=="number")return j=Uc(""+j,C.mode,I),j.return=C,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case F:return I=Ca(j.type,j.key,j.props,null,C.mode,I),I.ref=Xo(C,null,j),I.return=C,I;case ae:return j=Vc(j,C.mode,I),j.return=C,j;case Be:var te=j._init;return X(C,te(j._payload),I)}if(vt(j)||R(j))return j=As(j,C.mode,I,null),j.return=C,j;sa(C,j)}return null}function K(C,j,I,te){var Ee=j!==null?j.key:null;if(typeof I=="string"&&I!==""||typeof I=="number")return Ee!==null?null:g(C,j,""+I,te);if(typeof I=="object"&&I!==null){switch(I.$$typeof){case F:return I.key===Ee?w(C,j,I,te):null;case ae:return I.key===Ee?T(C,j,I,te):null;case Be:return Ee=I._init,K(C,j,Ee(I._payload),te)}if(vt(I)||R(I))return Ee!==null?null:Q(C,j,I,te,null);sa(C,I)}return null}function me(C,j,I,te,Ee){if(typeof te=="string"&&te!==""||typeof te=="number")return C=C.get(I)||null,g(j,C,""+te,Ee);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case F:return C=C.get(te.key===null?I:te.key)||null,w(j,C,te,Ee);case ae:return C=C.get(te.key===null?I:te.key)||null,T(j,C,te,Ee);case Be:var Pe=te._init;return me(C,j,I,Pe(te._payload),Ee)}if(vt(te)||R(te))return C=C.get(I)||null,Q(j,C,te,Ee,null);sa(j,te)}return null}function je(C,j,I,te){for(var Ee=null,Pe=null,Me=j,Oe=j=0,Ot=null;Me!==null&&Oe<I.length;Oe++){Me.index>Oe?(Ot=Me,Me=null):Ot=Me.sibling;var Qe=K(C,Me,I[Oe],te);if(Qe===null){Me===null&&(Me=Ot);break}t&&Me&&Qe.alternate===null&&n(C,Me),j=u(Qe,j,Oe),Pe===null?Ee=Qe:Pe.sibling=Qe,Pe=Qe,Me=Ot}if(Oe===I.length)return o(C,Me),pt&&ks(C,Oe),Ee;if(Me===null){for(;Oe<I.length;Oe++)Me=X(C,I[Oe],te),Me!==null&&(j=u(Me,j,Oe),Pe===null?Ee=Me:Pe.sibling=Me,Pe=Me);return pt&&ks(C,Oe),Ee}for(Me=a(C,Me);Oe<I.length;Oe++)Ot=me(Me,C,Oe,I[Oe],te),Ot!==null&&(t&&Ot.alternate!==null&&Me.delete(Ot.key===null?Oe:Ot.key),j=u(Ot,j,Oe),Pe===null?Ee=Ot:Pe.sibling=Ot,Pe=Ot);return t&&Me.forEach(function(is){return n(C,is)}),pt&&ks(C,Oe),Ee}function Ne(C,j,I,te){var Ee=R(I);if(typeof Ee!="function")throw Error(i(150));if(I=Ee.call(I),I==null)throw Error(i(151));for(var Pe=Ee=null,Me=j,Oe=j=0,Ot=null,Qe=I.next();Me!==null&&!Qe.done;Oe++,Qe=I.next()){Me.index>Oe?(Ot=Me,Me=null):Ot=Me.sibling;var is=K(C,Me,Qe.value,te);if(is===null){Me===null&&(Me=Ot);break}t&&Me&&is.alternate===null&&n(C,Me),j=u(is,j,Oe),Pe===null?Ee=is:Pe.sibling=is,Pe=is,Me=Ot}if(Qe.done)return o(C,Me),pt&&ks(C,Oe),Ee;if(Me===null){for(;!Qe.done;Oe++,Qe=I.next())Qe=X(C,Qe.value,te),Qe!==null&&(j=u(Qe,j,Oe),Pe===null?Ee=Qe:Pe.sibling=Qe,Pe=Qe);return pt&&ks(C,Oe),Ee}for(Me=a(C,Me);!Qe.done;Oe++,Qe=I.next())Qe=me(Me,C,Oe,Qe.value,te),Qe!==null&&(t&&Qe.alternate!==null&&Me.delete(Qe.key===null?Oe:Qe.key),j=u(Qe,j,Oe),Pe===null?Ee=Qe:Pe.sibling=Qe,Pe=Qe);return t&&Me.forEach(function(i0){return n(C,i0)}),pt&&ks(C,Oe),Ee}function wt(C,j,I,te){if(typeof I=="object"&&I!==null&&I.type===W&&I.key===null&&(I=I.props.children),typeof I=="object"&&I!==null){switch(I.$$typeof){case F:e:{for(var Ee=I.key,Pe=j;Pe!==null;){if(Pe.key===Ee){if(Ee=I.type,Ee===W){if(Pe.tag===7){o(C,Pe.sibling),j=c(Pe,I.props.children),j.return=C,C=j;break e}}else if(Pe.elementType===Ee||typeof Ee=="object"&&Ee!==null&&Ee.$$typeof===Be&&tp(Ee)===Pe.type){o(C,Pe.sibling),j=c(Pe,I.props),j.ref=Xo(C,Pe,I),j.return=C,C=j;break e}o(C,Pe);break}else n(C,Pe);Pe=Pe.sibling}I.type===W?(j=As(I.props.children,C.mode,te,I.key),j.return=C,C=j):(te=Ca(I.type,I.key,I.props,null,C.mode,te),te.ref=Xo(C,j,I),te.return=C,C=te)}return p(C);case ae:e:{for(Pe=I.key;j!==null;){if(j.key===Pe)if(j.tag===4&&j.stateNode.containerInfo===I.containerInfo&&j.stateNode.implementation===I.implementation){o(C,j.sibling),j=c(j,I.children||[]),j.return=C,C=j;break e}else{o(C,j);break}else n(C,j);j=j.sibling}j=Vc(I,C.mode,te),j.return=C,C=j}return p(C);case Be:return Pe=I._init,wt(C,j,Pe(I._payload),te)}if(vt(I))return je(C,j,I,te);if(R(I))return Ne(C,j,I,te);sa(C,I)}return typeof I=="string"&&I!==""||typeof I=="number"?(I=""+I,j!==null&&j.tag===6?(o(C,j.sibling),j=c(j,I),j.return=C,C=j):(o(C,j),j=Uc(I,C.mode,te),j.return=C,C=j),p(C)):o(C,j)}return wt}var oo=np(!0),rp=np(!1),oa=Kr(null),ia=null,io=null,Zl=null;function ec(){Zl=io=ia=null}function tc(t){var n=oa.current;it(oa),t._currentValue=n}function nc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function ao(t,n){ia=t,Zl=io=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(un=!0),t.firstContext=null)}function Fn(t){var n=t._currentValue;if(Zl!==t)if(t={context:t,memoizedValue:n,next:null},io===null){if(ia===null)throw Error(i(308));io=t,ia.dependencies={lanes:0,firstContext:t}}else io=io.next=t;return n}var Ns=null;function rc(t){Ns===null?Ns=[t]:Ns.push(t)}function sp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,rc(n)):(o.next=c.next,c.next=o),n.interleaved=o,Rr(t,a)}function Rr(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var Jr=!1;function sc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function op(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ar(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Zr(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Ke&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Rr(t,o)}return c=a.interleaved,c===null?(n.next=n,rc(a)):(n.next=c.next,c.next=n),a.interleaved=n,Rr(t,o)}function aa(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,vs(t,o)}}function ip(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=p:u=u.next=p,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function la(t,n,o,a){var c=t.updateQueue;Jr=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,g=c.shared.pending;if(g!==null){c.shared.pending=null;var w=g,T=w.next;w.next=null,p===null?u=T:p.next=T,p=w;var Q=t.alternate;Q!==null&&(Q=Q.updateQueue,g=Q.lastBaseUpdate,g!==p&&(g===null?Q.firstBaseUpdate=T:g.next=T,Q.lastBaseUpdate=w))}if(u!==null){var X=c.baseState;p=0,Q=T=w=null,g=u;do{var K=g.lane,me=g.eventTime;if((a&K)===K){Q!==null&&(Q=Q.next={eventTime:me,lane:0,tag:g.tag,payload:g.payload,callback:g.callback,next:null});e:{var je=t,Ne=g;switch(K=n,me=o,Ne.tag){case 1:if(je=Ne.payload,typeof je=="function"){X=je.call(me,X,K);break e}X=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ne.payload,K=typeof je=="function"?je.call(me,X,K):je,K==null)break e;X=Y({},X,K);break e;case 2:Jr=!0}}g.callback!==null&&g.lane!==0&&(t.flags|=64,K=c.effects,K===null?c.effects=[g]:K.push(g))}else me={eventTime:me,lane:K,tag:g.tag,payload:g.payload,callback:g.callback,next:null},Q===null?(T=Q=me,w=X):Q=Q.next=me,p|=K;if(g=g.next,g===null){if(g=c.shared.pending,g===null)break;K=g,g=K.next,K.next=null,c.lastBaseUpdate=K,c.shared.pending=null}}while(!0);if(Q===null&&(w=X),c.baseState=w,c.firstBaseUpdate=T,c.lastBaseUpdate=Q,n=c.shared.interleaved,n!==null){c=n;do p|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Cs|=p,t.lanes=p,t.memoizedState=X}}function ap(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Jo={},yr=Kr(Jo),Zo=Kr(Jo),ei=Kr(Jo);function Es(t){if(t===Jo)throw Error(i(174));return t}function oc(t,n){switch(st(ei,n),st(Zo,t),st(yr,Jo),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:mn(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=mn(n,t)}it(yr),st(yr,n)}function lo(){it(yr),it(Zo),it(ei)}function lp(t){Es(ei.current);var n=Es(yr.current),o=mn(n,t.type);n!==o&&(st(Zo,t),st(yr,o))}function ic(t){Zo.current===t&&(it(yr),it(Zo))}var mt=Kr(0);function ca(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ac=[];function lc(){for(var t=0;t<ac.length;t++)ac[t]._workInProgressVersionPrimary=null;ac.length=0}var ua=ie.ReactCurrentDispatcher,cc=ie.ReactCurrentBatchConfig,_s=0,gt=null,Rt=null,zt=null,da=!1,ti=!1,ni=0,Cg=0;function Kt(){throw Error(i(321))}function uc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!er(t[o],n[o]))return!1;return!0}function dc(t,n,o,a,c,u){if(_s=u,gt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ua.current=t===null||t.memoizedState===null?Ag:Tg,t=o(a,c),ti){u=0;do{if(ti=!1,ni=0,25<=u)throw Error(i(301));u+=1,zt=Rt=null,n.updateQueue=null,ua.current=Pg,t=o(a,c)}while(ti)}if(ua.current=ha,n=Rt!==null&&Rt.next!==null,_s=0,zt=Rt=gt=null,da=!1,n)throw Error(i(300));return t}function pc(){var t=ni!==0;return ni=0,t}function br(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zt===null?gt.memoizedState=zt=t:zt=zt.next=t,zt}function Dn(){if(Rt===null){var t=gt.alternate;t=t!==null?t.memoizedState:null}else t=Rt.next;var n=zt===null?gt.memoizedState:zt.next;if(n!==null)zt=n,Rt=t;else{if(t===null)throw Error(i(310));Rt=t,t={memoizedState:Rt.memoizedState,baseState:Rt.baseState,baseQueue:Rt.baseQueue,queue:Rt.queue,next:null},zt===null?gt.memoizedState=zt=t:zt=zt.next=t}return zt}function ri(t,n){return typeof n=="function"?n(t):n}function fc(t){var n=Dn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Rt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var g=p=null,w=null,T=u;do{var Q=T.lane;if((_s&Q)===Q)w!==null&&(w=w.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),a=T.hasEagerState?T.eagerState:t(a,T.action);else{var X={lane:Q,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};w===null?(g=w=X,p=a):w=w.next=X,gt.lanes|=Q,Cs|=Q}T=T.next}while(T!==null&&T!==u);w===null?p=a:w.next=g,er(a,n.memoizedState)||(un=!0),n.memoizedState=a,n.baseState=p,n.baseQueue=w,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,gt.lanes|=u,Cs|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function hc(t){var n=Dn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do u=t(u,p.action),p=p.next;while(p!==c);er(u,n.memoizedState)||(un=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function cp(){}function up(t,n){var o=gt,a=Dn(),c=n(),u=!er(a.memoizedState,c);if(u&&(a.memoizedState=c,un=!0),a=a.queue,mc(fp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||zt!==null&&zt.memoizedState.tag&1){if(o.flags|=2048,si(9,pp.bind(null,o,a,c,n),void 0,null),Lt===null)throw Error(i(349));(_s&30)!==0||dp(o,n,c)}return c}function dp(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=gt.updateQueue,n===null?(n={lastEffect:null,stores:null},gt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function pp(t,n,o,a){n.value=o,n.getSnapshot=a,hp(n)&&mp(t)}function fp(t,n,o){return o(function(){hp(n)&&mp(t)})}function hp(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!er(t,o)}catch{return!0}}function mp(t){var n=Rr(t,1);n!==null&&or(n,t,1,-1)}function gp(t){var n=br();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ri,lastRenderedState:t},n.queue=t,t=t.dispatch=Rg.bind(null,gt,t),[n.memoizedState,t]}function si(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=gt.updateQueue,n===null?(n={lastEffect:null,stores:null},gt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function xp(){return Dn().memoizedState}function pa(t,n,o,a){var c=br();gt.flags|=t,c.memoizedState=si(1|n,o,void 0,a===void 0?null:a)}function fa(t,n,o,a){var c=Dn();a=a===void 0?null:a;var u=void 0;if(Rt!==null){var p=Rt.memoizedState;if(u=p.destroy,a!==null&&uc(a,p.deps)){c.memoizedState=si(n,o,u,a);return}}gt.flags|=t,c.memoizedState=si(1|n,o,u,a)}function yp(t,n){return pa(8390656,8,t,n)}function mc(t,n){return fa(2048,8,t,n)}function bp(t,n){return fa(4,2,t,n)}function vp(t,n){return fa(4,4,t,n)}function wp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Sp(t,n,o){return o=o!=null?o.concat([t]):null,fa(4,4,wp.bind(null,n,t),o)}function gc(){}function jp(t,n){var o=Dn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&uc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function kp(t,n){var o=Dn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&uc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Np(t,n,o){return(_s&21)===0?(t.baseState&&(t.baseState=!1,un=!0),t.memoizedState=o):(er(o,n)||(o=Mt(),gt.lanes|=o,Cs|=o,t.baseState=!0),n)}function $g(t,n){var o=Ye;Ye=o!==0&&4>o?o:4,t(!0);var a=cc.transition;cc.transition={};try{t(!1),n()}finally{Ye=o,cc.transition=a}}function Ep(){return Dn().memoizedState}function Ig(t,n,o){var a=rs(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},_p(t))Cp(n,o);else if(o=sp(t,n,o,a),o!==null){var c=nn();or(o,t,a,c),$p(o,n,a)}}function Rg(t,n,o){var a=rs(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(_p(t))Cp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,g=u(p,o);if(c.hasEagerState=!0,c.eagerState=g,er(g,p)){var w=n.interleaved;w===null?(c.next=c,rc(n)):(c.next=w.next,w.next=c),n.interleaved=c;return}}catch{}finally{}o=sp(t,n,c,a),o!==null&&(c=nn(),or(o,t,a,c),$p(o,n,a))}}function _p(t){var n=t.alternate;return t===gt||n!==null&&n===gt}function Cp(t,n){ti=da=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function $p(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,vs(t,o)}}var ha={readContext:Fn,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},Ag={readContext:Fn,useCallback:function(t,n){return br().memoizedState=[t,n===void 0?null:n],t},useContext:Fn,useEffect:yp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,pa(4194308,4,wp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return pa(4194308,4,t,n)},useInsertionEffect:function(t,n){return pa(4,2,t,n)},useMemo:function(t,n){var o=br();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=br();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Ig.bind(null,gt,t),[a.memoizedState,t]},useRef:function(t){var n=br();return t={current:t},n.memoizedState=t},useState:gp,useDebugValue:gc,useDeferredValue:function(t){return br().memoizedState=t},useTransition:function(){var t=gp(!1),n=t[0];return t=$g.bind(null,t[1]),br().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=gt,c=br();if(pt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Lt===null)throw Error(i(349));(_s&30)!==0||dp(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,yp(fp.bind(null,a,u,t),[t]),a.flags|=2048,si(9,pp.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=br(),n=Lt.identifierPrefix;if(pt){var o=Ir,a=$r;o=(a&~(1<<32-Xe(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=ni++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Cg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Tg={readContext:Fn,useCallback:jp,useContext:Fn,useEffect:mc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:kp,useReducer:fc,useRef:xp,useState:function(){return fc(ri)},useDebugValue:gc,useDeferredValue:function(t){var n=Dn();return Np(n,Rt.memoizedState,t)},useTransition:function(){var t=fc(ri)[0],n=Dn().memoizedState;return[t,n]},useMutableSource:cp,useSyncExternalStore:up,useId:Ep,unstable_isNewReconciler:!1},Pg={readContext:Fn,useCallback:jp,useContext:Fn,useEffect:mc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:kp,useReducer:hc,useRef:xp,useState:function(){return hc(ri)},useDebugValue:gc,useDeferredValue:function(t){var n=Dn();return Rt===null?n.memoizedState=t:Np(n,Rt.memoizedState,t)},useTransition:function(){var t=hc(ri)[0],n=Dn().memoizedState;return[t,n]},useMutableSource:cp,useSyncExternalStore:up,useId:Ep,unstable_isNewReconciler:!1};function nr(t,n){if(t&&t.defaultProps){n=Y({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function xc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:Y({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var ma={isMounted:function(t){return(t=t._reactInternals)?en(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=nn(),c=rs(t),u=Ar(a,c);u.payload=n,o!=null&&(u.callback=o),n=Zr(t,u,c),n!==null&&(or(n,t,c,a),aa(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=nn(),c=rs(t),u=Ar(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=Zr(t,u,c),n!==null&&(or(n,t,c,a),aa(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=nn(),a=rs(t),c=Ar(o,a);c.tag=2,n!=null&&(c.callback=n),n=Zr(t,c,a),n!==null&&(or(n,t,a,o),aa(n,t,a))}};function Ip(t,n,o,a,c,u,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,p):n.prototype&&n.prototype.isPureReactComponent?!Vo(o,a)||!Vo(c,u):!0}function Rp(t,n,o){var a=!1,c=Qr,u=n.contextType;return typeof u=="object"&&u!==null?u=Fn(u):(c=cn(n)?Ss:Yt.current,a=n.contextTypes,u=(a=a!=null)?to(t,c):Qr),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=ma,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Ap(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&ma.enqueueReplaceState(n,n.state,null)}function yc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},sc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Fn(u):(u=cn(n)?Ss:Yt.current,c.context=to(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(xc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&ma.enqueueReplaceState(c,c.state,null),la(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function co(t,n){try{var o="",a=n;do o+=ye(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function bc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function vc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var Mg=typeof WeakMap=="function"?WeakMap:Map;function Tp(t,n,o){o=Ar(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Sa||(Sa=!0,Mc=a),vc(t,n)},o}function Pp(t,n,o){o=Ar(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){vc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){vc(t,n),typeof a!="function"&&(ts===null?ts=new Set([this]):ts.add(this));var p=n.stack;this.componentDidCatch(n.value,{componentStack:p!==null?p:""})}),o}function Mp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new Mg;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=Kg.bind(null,t,n,o),n.then(t,t))}function zp(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Lp(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Ar(-1,1),n.tag=2,Zr(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var zg=ie.ReactCurrentOwner,un=!1;function tn(t,n,o,a){n.child=t===null?rp(n,null,o,a):oo(n,t.child,o,a)}function Op(t,n,o,a,c){o=o.render;var u=n.ref;return ao(n,c),a=dc(t,n,o,a,u,c),o=pc(),t!==null&&!un?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Tr(t,n,c)):(pt&&o&&Yl(n),n.flags|=1,tn(t,n,a,c),n.child)}function Fp(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!Hc(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,Dp(t,n,u,a,c)):(t=Ca(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var p=u.memoizedProps;if(o=o.compare,o=o!==null?o:Vo,o(p,a)&&t.ref===n.ref)return Tr(t,n,c)}return n.flags|=1,t=os(u,a),t.ref=n.ref,t.return=n,n.child=t}function Dp(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(Vo(u,a)&&t.ref===n.ref)if(un=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,Tr(t,n,c)}return wc(t,n,o,a,c)}function Bp(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},st(po,Sn),Sn|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,st(po,Sn),Sn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,st(po,Sn),Sn|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,st(po,Sn),Sn|=a;return tn(t,n,c,o),n.child}function Hp(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function wc(t,n,o,a,c){var u=cn(o)?Ss:Yt.current;return u=to(n,u),ao(n,c),o=dc(t,n,o,a,u,c),a=pc(),t!==null&&!un?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Tr(t,n,c)):(pt&&a&&Yl(n),n.flags|=1,tn(t,n,o,c),n.child)}function Up(t,n,o,a,c){if(cn(o)){var u=!0;Zi(n)}else u=!1;if(ao(n,c),n.stateNode===null)xa(t,n),Rp(n,o,a),yc(n,o,a,c),a=!0;else if(t===null){var p=n.stateNode,g=n.memoizedProps;p.props=g;var w=p.context,T=o.contextType;typeof T=="object"&&T!==null?T=Fn(T):(T=cn(o)?Ss:Yt.current,T=to(n,T));var Q=o.getDerivedStateFromProps,X=typeof Q=="function"||typeof p.getSnapshotBeforeUpdate=="function";X||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(g!==a||w!==T)&&Ap(n,p,a,T),Jr=!1;var K=n.memoizedState;p.state=K,la(n,a,p,c),w=n.memoizedState,g!==a||K!==w||ln.current||Jr?(typeof Q=="function"&&(xc(n,o,Q,a),w=n.memoizedState),(g=Jr||Ip(n,o,g,a,K,w,T))?(X||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(n.flags|=4194308)):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=w),p.props=a,p.state=w,p.context=T,a=g):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{p=n.stateNode,op(t,n),g=n.memoizedProps,T=n.type===n.elementType?g:nr(n.type,g),p.props=T,X=n.pendingProps,K=p.context,w=o.contextType,typeof w=="object"&&w!==null?w=Fn(w):(w=cn(o)?Ss:Yt.current,w=to(n,w));var me=o.getDerivedStateFromProps;(Q=typeof me=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(g!==X||K!==w)&&Ap(n,p,a,w),Jr=!1,K=n.memoizedState,p.state=K,la(n,a,p,c);var je=n.memoizedState;g!==X||K!==je||ln.current||Jr?(typeof me=="function"&&(xc(n,o,me,a),je=n.memoizedState),(T=Jr||Ip(n,o,T,a,K,je,w)||!1)?(Q||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,je,w),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,je,w)),typeof p.componentDidUpdate=="function"&&(n.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof p.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=je),p.props=a,p.state=je,p.context=w,a=T):(typeof p.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),a=!1)}return Sc(t,n,o,a,u,c)}function Sc(t,n,o,a,c,u){Hp(t,n);var p=(n.flags&128)!==0;if(!a&&!p)return c&&Yd(n,o,!1),Tr(t,n,u);a=n.stateNode,zg.current=n;var g=p&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&p?(n.child=oo(n,t.child,null,u),n.child=oo(n,null,g,u)):tn(t,n,g,u),n.memoizedState=a.state,c&&Yd(n,o,!0),n.child}function Vp(t){var n=t.stateNode;n.pendingContext?Gd(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Gd(t,n.context,!1),oc(t,n.containerInfo)}function Wp(t,n,o,a,c){return so(),Jl(c),n.flags|=256,tn(t,n,o,a),n.child}var jc={dehydrated:null,treeContext:null,retryLane:0};function kc(t){return{baseLanes:t,cachePool:null,transitions:null}}function Gp(t,n,o){var a=n.pendingProps,c=mt.current,u=!1,p=(n.flags&128)!==0,g;if((g=p)||(g=t!==null&&t.memoizedState===null?!1:(c&2)!==0),g?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),st(mt,c&1),t===null)return Xl(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(p=a.children,t=a.fallback,u?(a=n.mode,u=n.child,p={mode:"hidden",children:p},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=$a(p,a,0,null),t=As(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=kc(o),n.memoizedState=jc,t):Nc(n,p));if(c=t.memoizedState,c!==null&&(g=c.dehydrated,g!==null))return Lg(t,n,p,a,g,c,o);if(u){u=a.fallback,p=n.mode,c=t.child,g=c.sibling;var w={mode:"hidden",children:a.children};return(p&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=w,n.deletions=null):(a=os(c,w),a.subtreeFlags=c.subtreeFlags&14680064),g!==null?u=os(g,u):(u=As(u,p,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,p=t.child.memoizedState,p=p===null?kc(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=t.childLanes&~o,n.memoizedState=jc,a}return u=t.child,t=u.sibling,a=os(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Nc(t,n){return n=$a({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function ga(t,n,o,a){return a!==null&&Jl(a),oo(n,t.child,null,o),t=Nc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Lg(t,n,o,a,c,u,p){if(o)return n.flags&256?(n.flags&=-257,a=bc(Error(i(422))),ga(t,n,p,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=$a({mode:"visible",children:a.children},c,0,null),u=As(u,c,p,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&oo(n,t.child,null,p),n.child.memoizedState=kc(p),n.memoizedState=jc,u);if((n.mode&1)===0)return ga(t,n,p,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var g=a.dgst;return a=g,u=Error(i(419)),a=bc(u,a,void 0),ga(t,n,p,a)}if(g=(p&t.childLanes)!==0,un||g){if(a=Lt,a!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|p))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Rr(t,c),or(a,t,c,-1))}return Bc(),a=bc(Error(i(421))),ga(t,n,p,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=Qg.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,wn=Yr(c.nextSibling),vn=n,pt=!0,tr=null,t!==null&&(Ln[On++]=$r,Ln[On++]=Ir,Ln[On++]=js,$r=t.id,Ir=t.overflow,js=n),n=Nc(n,a.children),n.flags|=4096,n)}function qp(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),nc(t.return,n,o)}function Ec(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function Yp(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(tn(t,n,a.children,o),a=mt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qp(t,o,n);else if(t.tag===19)qp(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(st(mt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&ca(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Ec(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ca(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Ec(n,!0,o,null,u);break;case"together":Ec(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function xa(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Tr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Cs|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=os(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=os(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function Og(t,n,o){switch(n.tag){case 3:Vp(n),so();break;case 5:lp(n);break;case 1:cn(n.type)&&Zi(n);break;case 4:oc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;st(oa,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(st(mt,mt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?Gp(t,n,o):(st(mt,mt.current&1),t=Tr(t,n,o),t!==null?t.sibling:null);st(mt,mt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Yp(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),st(mt,mt.current),a)break;return null;case 22:case 23:return n.lanes=0,Bp(t,n,o)}return Tr(t,n,o)}var Kp,_c,Qp,Xp;Kp=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},_c=function(){},Qp=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Es(yr.current);var u=null;switch(o){case"input":c=_t(t,c),a=_t(t,a),u=[];break;case"select":c=Y({},c,{value:void 0}),a=Y({},a,{value:void 0}),u=[];break;case"textarea":c=Ct(t,c),a=Ct(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Qi)}qn(o,a);var p;o=null;for(T in c)if(!a.hasOwnProperty(T)&&c.hasOwnProperty(T)&&c[T]!=null)if(T==="style"){var g=c[T];for(p in g)g.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(d.hasOwnProperty(T)?u||(u=[]):(u=u||[]).push(T,null));for(T in a){var w=a[T];if(g=c!=null?c[T]:void 0,a.hasOwnProperty(T)&&w!==g&&(w!=null||g!=null))if(T==="style")if(g){for(p in g)!g.hasOwnProperty(p)||w&&w.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in w)w.hasOwnProperty(p)&&g[p]!==w[p]&&(o||(o={}),o[p]=w[p])}else o||(u||(u=[]),u.push(T,o)),o=w;else T==="dangerouslySetInnerHTML"?(w=w?w.__html:void 0,g=g?g.__html:void 0,w!=null&&g!==w&&(u=u||[]).push(T,w)):T==="children"?typeof w!="string"&&typeof w!="number"||(u=u||[]).push(T,""+w):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(d.hasOwnProperty(T)?(w!=null&&T==="onScroll"&&ot("scroll",t),u||g===w||(u=[])):(u=u||[]).push(T,w))}o&&(u=u||[]).push("style",o);var T=u;(n.updateQueue=T)&&(n.flags|=4)}},Xp=function(t,n,o,a){o!==a&&(n.flags|=4)};function oi(t,n){if(!pt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function Qt(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function Fg(t,n,o){var a=n.pendingProps;switch(Kl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(n),null;case 1:return cn(n.type)&&Ji(),Qt(n),null;case 3:return a=n.stateNode,lo(),it(ln),it(Yt),lc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ra(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,tr!==null&&(Oc(tr),tr=null))),_c(t,n),Qt(n),null;case 5:ic(n);var c=Es(ei.current);if(o=n.type,t!==null&&n.stateNode!=null)Qp(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return Qt(n),null}if(t=Es(yr.current),ra(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[xr]=n,a[Ko]=u,t=(n.mode&1)!==0,o){case"dialog":ot("cancel",a),ot("close",a);break;case"iframe":case"object":case"embed":ot("load",a);break;case"video":case"audio":for(c=0;c<Go.length;c++)ot(Go[c],a);break;case"source":ot("error",a);break;case"img":case"image":case"link":ot("error",a),ot("load",a);break;case"details":ot("toggle",a);break;case"input":De(a,u),ot("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},ot("invalid",a);break;case"textarea":an(a,u),ot("invalid",a)}qn(o,u),c=null;for(var p in u)if(u.hasOwnProperty(p)){var g=u[p];p==="children"?typeof g=="string"?a.textContent!==g&&(u.suppressHydrationWarning!==!0&&Ki(a.textContent,g,t),c=["children",g]):typeof g=="number"&&a.textContent!==""+g&&(u.suppressHydrationWarning!==!0&&Ki(a.textContent,g,t),c=["children",""+g]):d.hasOwnProperty(p)&&g!=null&&p==="onScroll"&&ot("scroll",a)}switch(o){case"input":Ue(a),Dt(a,u,!0);break;case"textarea":Ue(a),hn(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Qi)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=ft(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(o,{is:a.is}):(t=p.createElement(o),o==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,o),t[xr]=n,t[Ko]=a,Kp(t,n,!1,!1),n.stateNode=t;e:{switch(p=Nn(o,a),o){case"dialog":ot("cancel",t),ot("close",t),c=a;break;case"iframe":case"object":case"embed":ot("load",t),c=a;break;case"video":case"audio":for(c=0;c<Go.length;c++)ot(Go[c],t);c=a;break;case"source":ot("error",t),c=a;break;case"img":case"image":case"link":ot("error",t),ot("load",t),c=a;break;case"details":ot("toggle",t),c=a;break;case"input":De(t,a),c=_t(t,a),ot("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=Y({},a,{value:void 0}),ot("invalid",t);break;case"textarea":an(t,a),c=Ct(t,a),ot("invalid",t);break;default:c=a}qn(o,c),g=c;for(u in g)if(g.hasOwnProperty(u)){var w=g[u];u==="style"?ee(t,w):u==="dangerouslySetInnerHTML"?(w=w?w.__html:void 0,w!=null&&Vt(t,w)):u==="children"?typeof w=="string"?(o!=="textarea"||w!=="")&&$t(t,w):typeof w=="number"&&$t(t,""+w):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?w!=null&&u==="onScroll"&&ot("scroll",t):w!=null&&$(t,u,w,p))}switch(o){case"input":Ue(t),Dt(t,a,!1);break;case"textarea":Ue(t),hn(t);break;case"option":a.value!=null&&t.setAttribute("value",""+pe(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?St(t,!!a.multiple,u,!1):a.defaultValue!=null&&St(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Qi)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Qt(n),null;case 6:if(t&&n.stateNode!=null)Xp(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Es(ei.current),Es(yr.current),ra(n)){if(a=n.stateNode,o=n.memoizedProps,a[xr]=n,(u=a.nodeValue!==o)&&(t=vn,t!==null))switch(t.tag){case 3:Ki(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ki(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[xr]=n,n.stateNode=a}return Qt(n),null;case 13:if(it(mt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(pt&&wn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)ep(),so(),n.flags|=98560,u=!1;else if(u=ra(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[xr]=n}else so(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qt(n),u=!1}else tr!==null&&(Oc(tr),tr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(mt.current&1)!==0?At===0&&(At=3):Bc())),n.updateQueue!==null&&(n.flags|=4),Qt(n),null);case 4:return lo(),_c(t,n),t===null&&qo(n.stateNode.containerInfo),Qt(n),null;case 10:return tc(n.type._context),Qt(n),null;case 17:return cn(n.type)&&Ji(),Qt(n),null;case 19:if(it(mt),u=n.memoizedState,u===null)return Qt(n),null;if(a=(n.flags&128)!==0,p=u.rendering,p===null)if(a)oi(u,!1);else{if(At!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(p=ca(t),p!==null){for(n.flags|=128,oi(u,!1),a=p.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return st(mt,mt.current&1|2),n.child}t=t.sibling}u.tail!==null&&et()>fo&&(n.flags|=128,a=!0,oi(u,!1),n.lanes=4194304)}else{if(!a)if(t=ca(p),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),oi(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!pt)return Qt(n),null}else 2*et()-u.renderingStartTime>fo&&o!==1073741824&&(n.flags|=128,a=!0,oi(u,!1),n.lanes=4194304);u.isBackwards?(p.sibling=n.child,n.child=p):(o=u.last,o!==null?o.sibling=p:n.child=p,u.last=p)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=et(),n.sibling=null,o=mt.current,st(mt,a?o&1|2:o&1),n):(Qt(n),null);case 22:case 23:return Dc(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Sn&1073741824)!==0&&(Qt(n),n.subtreeFlags&6&&(n.flags|=8192)):Qt(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function Dg(t,n){switch(Kl(n),n.tag){case 1:return cn(n.type)&&Ji(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return lo(),it(ln),it(Yt),lc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return ic(n),null;case 13:if(it(mt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));so()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return it(mt),null;case 4:return lo(),null;case 10:return tc(n.type._context),null;case 22:case 23:return Dc(),null;case 24:return null;default:return null}}var ya=!1,Xt=!1,Bg=typeof WeakSet=="function"?WeakSet:Set,we=null;function uo(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){bt(t,n,a)}else o.current=null}function Cc(t,n,o){try{o()}catch(a){bt(t,n,a)}}var Jp=!1;function Hg(t,n){if(Dl=rt,t=Id(),Al(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var p=0,g=-1,w=-1,T=0,Q=0,X=t,K=null;t:for(;;){for(var me;X!==o||c!==0&&X.nodeType!==3||(g=p+c),X!==u||a!==0&&X.nodeType!==3||(w=p+a),X.nodeType===3&&(p+=X.nodeValue.length),(me=X.firstChild)!==null;)K=X,X=me;for(;;){if(X===t)break t;if(K===o&&++T===c&&(g=p),K===u&&++Q===a&&(w=p),(me=X.nextSibling)!==null)break;X=K,K=X.parentNode}X=me}o=g===-1||w===-1?null:{start:g,end:w}}else o=null}o=o||{start:0,end:0}}else o=null;for(Bl={focusedElem:t,selectionRange:o},rt=!1,we=n;we!==null;)if(n=we,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,we=t;else for(;we!==null;){n=we;try{var je=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ne=je.memoizedProps,wt=je.memoizedState,C=n.stateNode,j=C.getSnapshotBeforeUpdate(n.elementType===n.type?Ne:nr(n.type,Ne),wt);C.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var I=n.stateNode.containerInfo;I.nodeType===1?I.textContent="":I.nodeType===9&&I.documentElement&&I.removeChild(I.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(te){bt(n,n.return,te)}if(t=n.sibling,t!==null){t.return=n.return,we=t;break}we=n.return}return je=Jp,Jp=!1,je}function ii(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Cc(n,o,u)}c=c.next}while(c!==a)}}function ba(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function $c(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function Zp(t){var n=t.alternate;n!==null&&(t.alternate=null,Zp(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[xr],delete n[Ko],delete n[Wl],delete n[kg],delete n[Ng])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ef(t){return t.tag===5||t.tag===3||t.tag===4}function tf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ef(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ic(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=Qi));else if(a!==4&&(t=t.child,t!==null))for(Ic(t,n,o),t=t.sibling;t!==null;)Ic(t,n,o),t=t.sibling}function Rc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Rc(t,n,o),t=t.sibling;t!==null;)Rc(t,n,o),t=t.sibling}var Ht=null,rr=!1;function es(t,n,o){for(o=o.child;o!==null;)nf(t,n,o),o=o.sibling}function nf(t,n,o){if(ht&&typeof ht.onCommitFiberUnmount=="function")try{ht.onCommitFiberUnmount(jt,o)}catch{}switch(o.tag){case 5:Xt||uo(o,n);case 6:var a=Ht,c=rr;Ht=null,es(t,n,o),Ht=a,rr=c,Ht!==null&&(rr?(t=Ht,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Ht.removeChild(o.stateNode));break;case 18:Ht!==null&&(rr?(t=Ht,o=o.stateNode,t.nodeType===8?Vl(t.parentNode,o):t.nodeType===1&&Vl(t,o),Te(t)):Vl(Ht,o.stateNode));break;case 4:a=Ht,c=rr,Ht=o.stateNode.containerInfo,rr=!0,es(t,n,o),Ht=a,rr=c;break;case 0:case 11:case 14:case 15:if(!Xt&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Cc(o,n,p),c=c.next}while(c!==a)}es(t,n,o);break;case 1:if(!Xt&&(uo(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(g){bt(o,n,g)}es(t,n,o);break;case 21:es(t,n,o);break;case 22:o.mode&1?(Xt=(a=Xt)||o.memoizedState!==null,es(t,n,o),Xt=a):es(t,n,o);break;default:es(t,n,o)}}function rf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new Bg),n.forEach(function(a){var c=Xg.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function sr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,p=n,g=p;e:for(;g!==null;){switch(g.tag){case 5:Ht=g.stateNode,rr=!1;break e;case 3:Ht=g.stateNode.containerInfo,rr=!0;break e;case 4:Ht=g.stateNode.containerInfo,rr=!0;break e}g=g.return}if(Ht===null)throw Error(i(160));nf(u,p,c),Ht=null,rr=!1;var w=c.alternate;w!==null&&(w.return=null),c.return=null}catch(T){bt(c,n,T)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)sf(n,t),n=n.sibling}function sf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(sr(n,t),vr(t),a&4){try{ii(3,t,t.return),ba(3,t)}catch(Ne){bt(t,t.return,Ne)}try{ii(5,t,t.return)}catch(Ne){bt(t,t.return,Ne)}}break;case 1:sr(n,t),vr(t),a&512&&o!==null&&uo(o,o.return);break;case 5:if(sr(n,t),vr(t),a&512&&o!==null&&uo(o,o.return),t.flags&32){var c=t.stateNode;try{$t(c,"")}catch(Ne){bt(t,t.return,Ne)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,p=o!==null?o.memoizedProps:u,g=t.type,w=t.updateQueue;if(t.updateQueue=null,w!==null)try{g==="input"&&u.type==="radio"&&u.name!=null&&ct(c,u),Nn(g,p);var T=Nn(g,u);for(p=0;p<w.length;p+=2){var Q=w[p],X=w[p+1];Q==="style"?ee(c,X):Q==="dangerouslySetInnerHTML"?Vt(c,X):Q==="children"?$t(c,X):$(c,Q,X,T)}switch(g){case"input":on(c,u);break;case"textarea":Jt(c,u);break;case"select":var K=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var me=u.value;me!=null?St(c,!!u.multiple,me,!1):K!==!!u.multiple&&(u.defaultValue!=null?St(c,!!u.multiple,u.defaultValue,!0):St(c,!!u.multiple,u.multiple?[]:"",!1))}c[Ko]=u}catch(Ne){bt(t,t.return,Ne)}}break;case 6:if(sr(n,t),vr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ne){bt(t,t.return,Ne)}}break;case 3:if(sr(n,t),vr(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{Te(n.containerInfo)}catch(Ne){bt(t,t.return,Ne)}break;case 4:sr(n,t),vr(t);break;case 13:sr(n,t),vr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Pc=et())),a&4&&rf(t);break;case 22:if(Q=o!==null&&o.memoizedState!==null,t.mode&1?(Xt=(T=Xt)||Q,sr(n,t),Xt=T):sr(n,t),vr(t),a&8192){if(T=t.memoizedState!==null,(t.stateNode.isHidden=T)&&!Q&&(t.mode&1)!==0)for(we=t,Q=t.child;Q!==null;){for(X=we=Q;we!==null;){switch(K=we,me=K.child,K.tag){case 0:case 11:case 14:case 15:ii(4,K,K.return);break;case 1:uo(K,K.return);var je=K.stateNode;if(typeof je.componentWillUnmount=="function"){a=K,o=K.return;try{n=a,je.props=n.memoizedProps,je.state=n.memoizedState,je.componentWillUnmount()}catch(Ne){bt(a,o,Ne)}}break;case 5:uo(K,K.return);break;case 22:if(K.memoizedState!==null){lf(X);continue}}me!==null?(me.return=K,we=me):lf(X)}Q=Q.sibling}e:for(Q=null,X=t;;){if(X.tag===5){if(Q===null){Q=X;try{c=X.stateNode,T?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(g=X.stateNode,w=X.memoizedProps.style,p=w!=null&&w.hasOwnProperty("display")?w.display:null,g.style.display=Gn("display",p))}catch(Ne){bt(t,t.return,Ne)}}}else if(X.tag===6){if(Q===null)try{X.stateNode.nodeValue=T?"":X.memoizedProps}catch(Ne){bt(t,t.return,Ne)}}else if((X.tag!==22&&X.tag!==23||X.memoizedState===null||X===t)&&X.child!==null){X.child.return=X,X=X.child;continue}if(X===t)break e;for(;X.sibling===null;){if(X.return===null||X.return===t)break e;Q===X&&(Q=null),X=X.return}Q===X&&(Q=null),X.sibling.return=X.return,X=X.sibling}}break;case 19:sr(n,t),vr(t),a&4&&rf(t);break;case 21:break;default:sr(n,t),vr(t)}}function vr(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(ef(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&($t(c,""),a.flags&=-33);var u=tf(t);Rc(t,u,c);break;case 3:case 4:var p=a.stateNode.containerInfo,g=tf(t);Ic(t,g,p);break;default:throw Error(i(161))}}catch(w){bt(t,t.return,w)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ug(t,n,o){we=t,of(t)}function of(t,n,o){for(var a=(t.mode&1)!==0;we!==null;){var c=we,u=c.child;if(c.tag===22&&a){var p=c.memoizedState!==null||ya;if(!p){var g=c.alternate,w=g!==null&&g.memoizedState!==null||Xt;g=ya;var T=Xt;if(ya=p,(Xt=w)&&!T)for(we=c;we!==null;)p=we,w=p.child,p.tag===22&&p.memoizedState!==null?cf(c):w!==null?(w.return=p,we=w):cf(c);for(;u!==null;)we=u,of(u),u=u.sibling;we=c,ya=g,Xt=T}af(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,we=u):af(t)}}function af(t){for(;we!==null;){var n=we;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Xt||ba(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!Xt)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:nr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&ap(n,u,a);break;case 3:var p=n.updateQueue;if(p!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}ap(n,p,o)}break;case 5:var g=n.stateNode;if(o===null&&n.flags&4){o=g;var w=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":w.autoFocus&&o.focus();break;case"img":w.src&&(o.src=w.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var T=n.alternate;if(T!==null){var Q=T.memoizedState;if(Q!==null){var X=Q.dehydrated;X!==null&&Te(X)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}Xt||n.flags&512&&$c(n)}catch(K){bt(n,n.return,K)}}if(n===t){we=null;break}if(o=n.sibling,o!==null){o.return=n.return,we=o;break}we=n.return}}function lf(t){for(;we!==null;){var n=we;if(n===t){we=null;break}var o=n.sibling;if(o!==null){o.return=n.return,we=o;break}we=n.return}}function cf(t){for(;we!==null;){var n=we;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{ba(4,n)}catch(w){bt(n,o,w)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(w){bt(n,c,w)}}var u=n.return;try{$c(n)}catch(w){bt(n,u,w)}break;case 5:var p=n.return;try{$c(n)}catch(w){bt(n,p,w)}}}catch(w){bt(n,n.return,w)}if(n===t){we=null;break}var g=n.sibling;if(g!==null){g.return=n.return,we=g;break}we=n.return}}var Vg=Math.ceil,va=ie.ReactCurrentDispatcher,Ac=ie.ReactCurrentOwner,Bn=ie.ReactCurrentBatchConfig,Ke=0,Lt=null,kt=null,Ut=0,Sn=0,po=Kr(0),At=0,ai=null,Cs=0,wa=0,Tc=0,li=null,dn=null,Pc=0,fo=1/0,Pr=null,Sa=!1,Mc=null,ts=null,ja=!1,ns=null,ka=0,ci=0,zc=null,Na=-1,Ea=0;function nn(){return(Ke&6)!==0?et():Na!==-1?Na:Na=et()}function rs(t){return(t.mode&1)===0?1:(Ke&2)!==0&&Ut!==0?Ut&-Ut:_g.transition!==null?(Ea===0&&(Ea=Mt()),Ea):(t=Ye,t!==0||(t=window.event,t=t===void 0?16:ud(t.type)),t)}function or(t,n,o,a){if(50<ci)throw ci=0,zc=null,Error(i(185));Mn(t,o,a),((Ke&2)===0||t!==Lt)&&(t===Lt&&((Ke&2)===0&&(wa|=o),At===4&&ss(t,Ut)),pn(t,a),o===1&&Ke===0&&(n.mode&1)===0&&(fo=et()+500,ea&&Xr()))}function pn(t,n){var o=t.callbackNode;Hs(t,n);var a=Pn(t,t===Lt?Ut:0);if(a===0)o!==null&&gn(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&gn(o),n===1)t.tag===0?Eg(df.bind(null,t)):Kd(df.bind(null,t)),Sg(function(){(Ke&6)===0&&Xr()}),o=null;else{switch(zi(a)){case 1:o=P;break;case 4:o=se;break;case 16:o=ve;break;case 536870912:o=Ie;break;default:o=ve}o=bf(o,uf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function uf(t,n){if(Na=-1,Ea=0,(Ke&6)!==0)throw Error(i(327));var o=t.callbackNode;if(ho()&&t.callbackNode!==o)return null;var a=Pn(t,t===Lt?Ut:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=_a(t,a);else{n=a;var c=Ke;Ke|=2;var u=ff();(Lt!==t||Ut!==n)&&(Pr=null,fo=et()+500,Is(t,n));do try{qg();break}catch(g){pf(t,g)}while(!0);ec(),va.current=u,Ke=c,kt!==null?n=0:(Lt=null,Ut=0,n=At)}if(n!==0){if(n===2&&(c=dt(t),c!==0&&(a=c,n=Lc(t,c))),n===1)throw o=ai,Is(t,0),ss(t,a),pn(t,et()),o;if(n===6)ss(t,a);else{if(c=t.current.alternate,(a&30)===0&&!Wg(c)&&(n=_a(t,a),n===2&&(u=dt(t),u!==0&&(a=u,n=Lc(t,u))),n===1))throw o=ai,Is(t,0),ss(t,a),pn(t,et()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Rs(t,dn,Pr);break;case 3:if(ss(t,a),(a&130023424)===a&&(n=Pc+500-et(),10<n)){if(Pn(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){nn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Ul(Rs.bind(null,t,dn,Pr),n);break}Rs(t,dn,Pr);break;case 4:if(ss(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var p=31-Xe(a);u=1<<p,p=n[p],p>c&&(c=p),a&=~u}if(a=c,a=et()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*Vg(a/1960))-a,10<a){t.timeoutHandle=Ul(Rs.bind(null,t,dn,Pr),a);break}Rs(t,dn,Pr);break;case 5:Rs(t,dn,Pr);break;default:throw Error(i(329))}}}return pn(t,et()),t.callbackNode===o?uf.bind(null,t):null}function Lc(t,n){var o=li;return t.current.memoizedState.isDehydrated&&(Is(t,n).flags|=256),t=_a(t,n),t!==2&&(n=dn,dn=o,n!==null&&Oc(n)),t}function Oc(t){dn===null?dn=t:dn.push.apply(dn,t)}function Wg(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!er(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ss(t,n){for(n&=~Tc,n&=~wa,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-Xe(n),a=1<<o;t[o]=-1,n&=~a}}function df(t){if((Ke&6)!==0)throw Error(i(327));ho();var n=Pn(t,0);if((n&1)===0)return pn(t,et()),null;var o=_a(t,n);if(t.tag!==0&&o===2){var a=dt(t);a!==0&&(n=a,o=Lc(t,a))}if(o===1)throw o=ai,Is(t,0),ss(t,n),pn(t,et()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Rs(t,dn,Pr),pn(t,et()),null}function Fc(t,n){var o=Ke;Ke|=1;try{return t(n)}finally{Ke=o,Ke===0&&(fo=et()+500,ea&&Xr())}}function $s(t){ns!==null&&ns.tag===0&&(Ke&6)===0&&ho();var n=Ke;Ke|=1;var o=Bn.transition,a=Ye;try{if(Bn.transition=null,Ye=1,t)return t()}finally{Ye=a,Bn.transition=o,Ke=n,(Ke&6)===0&&Xr()}}function Dc(){Sn=po.current,it(po)}function Is(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,wg(o)),kt!==null)for(o=kt.return;o!==null;){var a=o;switch(Kl(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&Ji();break;case 3:lo(),it(ln),it(Yt),lc();break;case 5:ic(a);break;case 4:lo();break;case 13:it(mt);break;case 19:it(mt);break;case 10:tc(a.type._context);break;case 22:case 23:Dc()}o=o.return}if(Lt=t,kt=t=os(t.current,null),Ut=Sn=n,At=0,ai=null,Tc=wa=Cs=0,dn=li=null,Ns!==null){for(n=0;n<Ns.length;n++)if(o=Ns[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var p=u.next;u.next=c,a.next=p}o.pending=a}Ns=null}return t}function pf(t,n){do{var o=kt;try{if(ec(),ua.current=ha,da){for(var a=gt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}da=!1}if(_s=0,zt=Rt=gt=null,ti=!1,ni=0,Ac.current=null,o===null||o.return===null){At=1,ai=n,kt=null;break}e:{var u=t,p=o.return,g=o,w=n;if(n=Ut,g.flags|=32768,w!==null&&typeof w=="object"&&typeof w.then=="function"){var T=w,Q=g,X=Q.tag;if((Q.mode&1)===0&&(X===0||X===11||X===15)){var K=Q.alternate;K?(Q.updateQueue=K.updateQueue,Q.memoizedState=K.memoizedState,Q.lanes=K.lanes):(Q.updateQueue=null,Q.memoizedState=null)}var me=zp(p);if(me!==null){me.flags&=-257,Lp(me,p,g,u,n),me.mode&1&&Mp(u,T,n),n=me,w=T;var je=n.updateQueue;if(je===null){var Ne=new Set;Ne.add(w),n.updateQueue=Ne}else je.add(w);break e}else{if((n&1)===0){Mp(u,T,n),Bc();break e}w=Error(i(426))}}else if(pt&&g.mode&1){var wt=zp(p);if(wt!==null){(wt.flags&65536)===0&&(wt.flags|=256),Lp(wt,p,g,u,n),Jl(co(w,g));break e}}u=w=co(w,g),At!==4&&(At=2),li===null?li=[u]:li.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var C=Tp(u,w,n);ip(u,C);break e;case 1:g=w;var j=u.type,I=u.stateNode;if((u.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||I!==null&&typeof I.componentDidCatch=="function"&&(ts===null||!ts.has(I)))){u.flags|=65536,n&=-n,u.lanes|=n;var te=Pp(u,g,n);ip(u,te);break e}}u=u.return}while(u!==null)}mf(o)}catch(Ee){n=Ee,kt===o&&o!==null&&(kt=o=o.return);continue}break}while(!0)}function ff(){var t=va.current;return va.current=ha,t===null?ha:t}function Bc(){(At===0||At===3||At===2)&&(At=4),Lt===null||(Cs&268435455)===0&&(wa&268435455)===0||ss(Lt,Ut)}function _a(t,n){var o=Ke;Ke|=2;var a=ff();(Lt!==t||Ut!==n)&&(Pr=null,Is(t,n));do try{Gg();break}catch(c){pf(t,c)}while(!0);if(ec(),Ke=o,va.current=a,kt!==null)throw Error(i(261));return Lt=null,Ut=0,At}function Gg(){for(;kt!==null;)hf(kt)}function qg(){for(;kt!==null&&!Br();)hf(kt)}function hf(t){var n=yf(t.alternate,t,Sn);t.memoizedProps=t.pendingProps,n===null?mf(t):kt=n,Ac.current=null}function mf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=Fg(o,n,Sn),o!==null){kt=o;return}}else{if(o=Dg(o,n),o!==null){o.flags&=32767,kt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{At=6,kt=null;return}}if(n=n.sibling,n!==null){kt=n;return}kt=n=t}while(n!==null);At===0&&(At=5)}function Rs(t,n,o){var a=Ye,c=Bn.transition;try{Bn.transition=null,Ye=1,Yg(t,n,o,a)}finally{Bn.transition=c,Ye=a}return null}function Yg(t,n,o,a){do ho();while(ns!==null);if((Ke&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(fr(t,u),t===Lt&&(kt=Lt=null,Ut=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ja||(ja=!0,bf(ve,function(){return ho(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Bn.transition,Bn.transition=null;var p=Ye;Ye=1;var g=Ke;Ke|=4,Ac.current=null,Hg(t,o),sf(o,t),hg(Bl),rt=!!Dl,Bl=Dl=null,t.current=o,Ug(o),Nr(),Ke=g,Ye=p,Bn.transition=u}else t.current=o;if(ja&&(ja=!1,ns=t,ka=c),u=t.pendingLanes,u===0&&(ts=null),xn(o.stateNode),pn(t,et()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Sa)throw Sa=!1,t=Mc,Mc=null,t;return(ka&1)!==0&&t.tag!==0&&ho(),u=t.pendingLanes,(u&1)!==0?t===zc?ci++:(ci=0,zc=t):ci=0,Xr(),null}function ho(){if(ns!==null){var t=zi(ka),n=Bn.transition,o=Ye;try{if(Bn.transition=null,Ye=16>t?16:t,ns===null)var a=!1;else{if(t=ns,ns=null,ka=0,(Ke&6)!==0)throw Error(i(331));var c=Ke;for(Ke|=4,we=t.current;we!==null;){var u=we,p=u.child;if((we.flags&16)!==0){var g=u.deletions;if(g!==null){for(var w=0;w<g.length;w++){var T=g[w];for(we=T;we!==null;){var Q=we;switch(Q.tag){case 0:case 11:case 15:ii(8,Q,u)}var X=Q.child;if(X!==null)X.return=Q,we=X;else for(;we!==null;){Q=we;var K=Q.sibling,me=Q.return;if(Zp(Q),Q===T){we=null;break}if(K!==null){K.return=me,we=K;break}we=me}}}var je=u.alternate;if(je!==null){var Ne=je.child;if(Ne!==null){je.child=null;do{var wt=Ne.sibling;Ne.sibling=null,Ne=wt}while(Ne!==null)}}we=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,we=p;else e:for(;we!==null;){if(u=we,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:ii(9,u,u.return)}var C=u.sibling;if(C!==null){C.return=u.return,we=C;break e}we=u.return}}var j=t.current;for(we=j;we!==null;){p=we;var I=p.child;if((p.subtreeFlags&2064)!==0&&I!==null)I.return=p,we=I;else e:for(p=j;we!==null;){if(g=we,(g.flags&2048)!==0)try{switch(g.tag){case 0:case 11:case 15:ba(9,g)}}catch(Ee){bt(g,g.return,Ee)}if(g===p){we=null;break e}var te=g.sibling;if(te!==null){te.return=g.return,we=te;break e}we=g.return}}if(Ke=c,Xr(),ht&&typeof ht.onPostCommitFiberRoot=="function")try{ht.onPostCommitFiberRoot(jt,t)}catch{}a=!0}return a}finally{Ye=o,Bn.transition=n}}return!1}function gf(t,n,o){n=co(o,n),n=Tp(t,n,1),t=Zr(t,n,1),n=nn(),t!==null&&(Mn(t,1,n),pn(t,n))}function bt(t,n,o){if(t.tag===3)gf(t,t,o);else for(;n!==null;){if(n.tag===3){gf(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ts===null||!ts.has(a))){t=co(o,t),t=Pp(n,t,1),n=Zr(n,t,1),t=nn(),n!==null&&(Mn(n,1,t),pn(n,t));break}}n=n.return}}function Kg(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=nn(),t.pingedLanes|=t.suspendedLanes&o,Lt===t&&(Ut&o)===o&&(At===4||At===3&&(Ut&130023424)===Ut&&500>et()-Pc?Is(t,0):Tc|=o),pn(t,n)}function xf(t,n){n===0&&((t.mode&1)===0?n=1:(n=Gt,Gt<<=1,(Gt&130023424)===0&&(Gt=4194304)));var o=nn();t=Rr(t,n),t!==null&&(Mn(t,n,o),pn(t,o))}function Qg(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),xf(t,o)}function Xg(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),xf(t,o)}var yf;yf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||ln.current)un=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return un=!1,Og(t,n,o);un=(t.flags&131072)!==0}else un=!1,pt&&(n.flags&1048576)!==0&&Qd(n,na,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;xa(t,n),t=n.pendingProps;var c=to(n,Yt.current);ao(n,o),c=dc(null,n,a,t,c,o);var u=pc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,cn(a)?(u=!0,Zi(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,sc(n),c.updater=ma,n.stateNode=c,c._reactInternals=n,yc(n,a,t,o),n=Sc(null,n,a,!0,u,o)):(n.tag=0,pt&&u&&Yl(n),tn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(xa(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=Zg(a),t=nr(a,t),c){case 0:n=wc(null,n,a,t,o);break e;case 1:n=Up(null,n,a,t,o);break e;case 11:n=Op(null,n,a,t,o);break e;case 14:n=Fp(null,n,a,nr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:nr(a,c),wc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:nr(a,c),Up(t,n,a,c,o);case 3:e:{if(Vp(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,op(t,n),la(n,a,null,o);var p=n.memoizedState;if(a=p.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=co(Error(i(423)),n),n=Wp(t,n,a,o,c);break e}else if(a!==c){c=co(Error(i(424)),n),n=Wp(t,n,a,o,c);break e}else for(wn=Yr(n.stateNode.containerInfo.firstChild),vn=n,pt=!0,tr=null,o=rp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(so(),a===c){n=Tr(t,n,o);break e}tn(t,n,a,o)}n=n.child}return n;case 5:return lp(n),t===null&&Xl(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,p=c.children,Hl(a,c)?p=null:u!==null&&Hl(a,u)&&(n.flags|=32),Hp(t,n),tn(t,n,p,o),n.child;case 6:return t===null&&Xl(n),null;case 13:return Gp(t,n,o);case 4:return oc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=oo(n,null,a,o):tn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:nr(a,c),Op(t,n,a,c,o);case 7:return tn(t,n,n.pendingProps,o),n.child;case 8:return tn(t,n,n.pendingProps.children,o),n.child;case 12:return tn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,p=c.value,st(oa,a._currentValue),a._currentValue=p,u!==null)if(er(u.value,p)){if(u.children===c.children&&!ln.current){n=Tr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var g=u.dependencies;if(g!==null){p=u.child;for(var w=g.firstContext;w!==null;){if(w.context===a){if(u.tag===1){w=Ar(-1,o&-o),w.tag=2;var T=u.updateQueue;if(T!==null){T=T.shared;var Q=T.pending;Q===null?w.next=w:(w.next=Q.next,Q.next=w),T.pending=w}}u.lanes|=o,w=u.alternate,w!==null&&(w.lanes|=o),nc(u.return,o,n),g.lanes|=o;break}w=w.next}}else if(u.tag===10)p=u.type===n.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(i(341));p.lanes|=o,g=p.alternate,g!==null&&(g.lanes|=o),nc(p,o,n),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===n){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}tn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,ao(n,o),c=Fn(c),a=a(c),n.flags|=1,tn(t,n,a,o),n.child;case 14:return a=n.type,c=nr(a,n.pendingProps),c=nr(a.type,c),Fp(t,n,a,c,o);case 15:return Dp(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:nr(a,c),xa(t,n),n.tag=1,cn(a)?(t=!0,Zi(n)):t=!1,ao(n,o),Rp(n,a,c),yc(n,a,c,o),Sc(null,n,a,!0,t,o);case 19:return Yp(t,n,o);case 22:return Bp(t,n,o)}throw Error(i(156,n.tag))};function bf(t,n){return Ae(t,n)}function Jg(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(t,n,o,a){return new Jg(t,n,o,a)}function Hc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Zg(t){if(typeof t=="function")return Hc(t)?1:0;if(t!=null){if(t=t.$$typeof,t===xe)return 11;if(t===ze)return 14}return 2}function os(t,n){var o=t.alternate;return o===null?(o=Hn(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Ca(t,n,o,a,c,u){var p=2;if(a=t,typeof t=="function")Hc(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case W:return As(o.children,c,u,n);case fe:p=8,c|=8;break;case h:return t=Hn(12,o,n,c|2),t.elementType=h,t.lanes=u,t;case G:return t=Hn(13,o,n,c),t.elementType=G,t.lanes=u,t;case re:return t=Hn(19,o,n,c),t.elementType=re,t.lanes=u,t;case _e:return $a(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ke:p=10;break e;case Re:p=9;break e;case xe:p=11;break e;case ze:p=14;break e;case Be:p=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=Hn(p,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function As(t,n,o,a){return t=Hn(7,t,a,n),t.lanes=o,t}function $a(t,n,o,a){return t=Hn(22,t,a,n),t.elementType=_e,t.lanes=o,t.stateNode={isHidden:!1},t}function Uc(t,n,o){return t=Hn(6,t,null,n),t.lanes=o,t}function Vc(t,n,o){return n=Hn(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function e0(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hr(0),this.expirationTimes=Hr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hr(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Wc(t,n,o,a,c,u,p,g,w){return t=new e0(t,n,o,g,w),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Hn(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},sc(u),t}function t0(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ae,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function vf(t){if(!t)return Qr;t=t._reactInternals;e:{if(en(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(cn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(cn(o))return qd(t,o,n)}return n}function wf(t,n,o,a,c,u,p,g,w){return t=Wc(o,a,!0,t,c,u,p,g,w),t.context=vf(null),o=t.current,a=nn(),c=rs(o),u=Ar(a,c),u.callback=n??null,Zr(o,u,c),t.current.lanes=c,Mn(t,c,a),pn(t,a),t}function Ia(t,n,o,a){var c=n.current,u=nn(),p=rs(c);return o=vf(o),n.context===null?n.context=o:n.pendingContext=o,n=Ar(u,p),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Zr(c,n,p),t!==null&&(or(t,c,p,u),aa(t,c,p)),p}function Ra(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Sf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function Gc(t,n){Sf(t,n),(t=t.alternate)&&Sf(t,n)}function n0(){return null}var jf=typeof reportError=="function"?reportError:function(t){console.error(t)};function qc(t){this._internalRoot=t}Aa.prototype.render=qc.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Ia(t,n,null,null)},Aa.prototype.unmount=qc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;$s(function(){Ia(null,t,null,null)}),n[_r]=null}};function Aa(t){this._internalRoot=t}Aa.prototype.unstable_scheduleHydration=function(t){if(t){var n=zo();t={blockedOn:null,target:t,priority:n};for(var o=0;o<Jn.length&&n!==0&&n<Jn[o].priority;o++);Jn.splice(o,0,t),o===0&&U(t)}};function Yc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ta(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function kf(){}function r0(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var T=Ra(p);u.call(T)}}var p=wf(n,a,t,0,null,!1,!1,"",kf);return t._reactRootContainer=p,t[_r]=p.current,qo(t.nodeType===8?t.parentNode:t),$s(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var g=a;a=function(){var T=Ra(w);g.call(T)}}var w=Wc(t,0,!1,null,null,!1,!1,"",kf);return t._reactRootContainer=w,t[_r]=w.current,qo(t.nodeType===8?t.parentNode:t),$s(function(){Ia(n,w,o,a)}),w}function Pa(t,n,o,a,c){var u=o._reactRootContainer;if(u){var p=u;if(typeof c=="function"){var g=c;c=function(){var w=Ra(p);g.call(w)}}Ia(n,p,t,c)}else p=r0(o,n,t,c,a);return Ra(p)}Li=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=Xn(n.pendingLanes);o!==0&&(vs(n,o|1),pn(n,et()),(Ke&6)===0&&(fo=et()+500,Xr()))}break;case 13:$s(function(){var a=Rr(t,1);if(a!==null){var c=nn();or(a,t,1,c)}}),Gc(t,1)}},Us=function(t){if(t.tag===13){var n=Rr(t,134217728);if(n!==null){var o=nn();or(n,t,134217728,o)}Gc(t,134217728)}},Mo=function(t){if(t.tag===13){var n=rs(t),o=Rr(t,n);if(o!==null){var a=nn();or(o,t,n,a)}Gc(t,n)}},zo=function(){return Ye},Oi=function(t,n){var o=Ye;try{return Ye=t,n()}finally{Ye=o}},q=function(t,n,o){switch(n){case"input":if(on(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=Xi(a);if(!c)throw Error(i(90));qe(a),on(a,c)}}}break;case"textarea":Jt(t,o);break;case"select":n=o.value,n!=null&&St(t,!!o.multiple,n,!1)}},En=Fc,_n=$s;var s0={usingClientEntryPoint:!1,Events:[Qo,Zs,Xi,hs,ms,Fc]},ui={findFiberByHostInstance:ws,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},o0={bundleType:ui.bundleType,version:ui.version,rendererPackageName:ui.rendererPackageName,rendererConfig:ui.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ie.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=It(t),t===null?null:t.stateNode},findFiberByHostInstance:ui.findFiberByHostInstance||n0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ma=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ma.isDisabled&&Ma.supportsFiber)try{jt=Ma.inject(o0),ht=Ma}catch{}}return fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=s0,fn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yc(n))throw Error(i(200));return t0(t,n,null,o)},fn.createRoot=function(t,n){if(!Yc(t))throw Error(i(299));var o=!1,a="",c=jf;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Wc(t,1,!1,null,null,o,!1,a,c),t[_r]=n.current,qo(t.nodeType===8?t.parentNode:t),new qc(n)},fn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=It(n),t=t===null?null:t.stateNode,t},fn.flushSync=function(t){return $s(t)},fn.hydrate=function(t,n,o){if(!Ta(n))throw Error(i(200));return Pa(null,t,n,!0,o)},fn.hydrateRoot=function(t,n,o){if(!Yc(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",p=jf;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),n=wf(n,null,t,1,o??null,c,!1,u,p),t[_r]=n.current,qo(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new Aa(n)},fn.render=function(t,n,o){if(!Ta(n))throw Error(i(200));return Pa(null,t,n,!1,o)},fn.unmountComponentAtNode=function(t){if(!Ta(t))throw Error(i(40));return t._reactRootContainer?($s(function(){Pa(null,null,t,!1,function(){t._reactRootContainer=null,t[_r]=null})}),!0):!1},fn.unstable_batchedUpdates=Fc,fn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!Ta(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return Pa(t,n,o,!1,a)},fn.version="18.3.1-next-f1338f8080-20240426",fn}var Af;function h0(){if(Af)return Xc.exports;Af=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(r){console.error(r)}}return e(),Xc.exports=f0(),Xc.exports}var Tf;function m0(){if(Tf)return za;Tf=1;var e=h0();return za.createRoot=e.createRoot,za.hydrateRoot=e.hydrateRoot,za}var g0=m0();const x0="modulepreload",y0=function(e){return"/"+e},Pf={},Bs=function(r,i,l){let d=Promise.resolve();if(i&&i.length>0){let m=function(O){return Promise.all(O.map(A=>Promise.resolve(A).then(B=>({status:"fulfilled",value:B}),B=>({status:"rejected",reason:B}))))};document.getElementsByTagName("link");const y=document.querySelector("meta[property=csp-nonce]"),b=(y==null?void 0:y.nonce)||(y==null?void 0:y.getAttribute("nonce"));d=m(i.map(O=>{if(O=y0(O),O in Pf)return;Pf[O]=!0;const A=O.endsWith(".css"),B=A?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${O}"]${B}`))return;const H=document.createElement("link");if(H.rel=A?"stylesheet":x0,A||(H.as="script"),H.crossOrigin="",H.href=O,b&&H.setAttribute("nonce",b),document.head.appendChild(H),A)return new Promise((ne,oe)=>{H.addEventListener("load",ne),H.addEventListener("error",()=>oe(new Error(`Unable to preload CSS for ${O}`)))})}))}function f(m){const y=new Event("vite:preloadError",{cancelable:!0});if(y.payload=m,window.dispatchEvent(y),!y.defaultPrevented)throw m}return d.then(m=>{for(const y of m||[])y.status==="rejected"&&f(y.reason);return r().catch(f)})};var at="-ms-",$i="-moz-",Je="-webkit-",Ph="comm",ml="rule",Wu="decl",b0="@import",v0="@namespace",Mh="@keyframes",w0="@layer",zh=Math.abs,Gu=String.fromCharCode,Nu=Object.assign;function S0(e,r){return Tt(e,0)^45?(((r<<2^Tt(e,0))<<2^Tt(e,1))<<2^Tt(e,2))<<2^Tt(e,3):0}function Lh(e){return e.trim()}function Lr(e,r){return(e=r.exec(e))?e[0]:e}function Ve(e,r,i){return e.replace(r,i)}function Ka(e,r,i){return e.indexOf(r,i)}function Tt(e,r){return e.charCodeAt(r)|0}function Fs(e,r,i){return e.slice(r,i)}function ir(e){return e.length}function Oh(e){return e.length}function Si(e,r){return r.push(e),e}function j0(e,r){return e.map(r).join("")}function Mf(e,r){return e.filter(function(i){return!Lr(i,r)})}var gl=1,Co=1,Fh=0,Wn=0,Nt=0,Ro="";function xl(e,r,i,l,d,f,m,y){return{value:e,root:r,parent:i,type:l,props:d,children:f,line:gl,column:Co,length:m,return:"",siblings:y}}function cs(e,r){return Nu(xl("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},r)}function mo(e){for(;e.root;)e=cs(e.root,{children:[e]});Si(e,e.siblings)}function k0(){return Nt}function N0(){return Nt=Wn>0?Tt(Ro,--Wn):0,Co--,Nt===10&&(Co=1,gl--),Nt}function cr(){return Nt=Wn<Fh?Tt(Ro,Wn++):0,Co++,Nt===10&&(Co=1,gl++),Nt}function us(){return Tt(Ro,Wn)}function Qa(){return Wn}function yl(e,r){return Fs(Ro,e,r)}function Ri(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function E0(e){return gl=Co=1,Fh=ir(Ro=e),Wn=0,[]}function _0(e){return Ro="",e}function eu(e){return Lh(yl(Wn-1,Eu(e===91?e+2:e===40?e+1:e)))}function C0(e){for(;(Nt=us())&&Nt<33;)cr();return Ri(e)>2||Ri(Nt)>3?"":" "}function $0(e,r){for(;--r&&cr()&&!(Nt<48||Nt>102||Nt>57&&Nt<65||Nt>70&&Nt<97););return yl(e,Qa()+(r<6&&us()==32&&cr()==32))}function Eu(e){for(;cr();)switch(Nt){case e:return Wn;case 34:case 39:e!==34&&e!==39&&Eu(Nt);break;case 40:e===41&&Eu(e);break;case 92:cr();break}return Wn}function I0(e,r){for(;cr()&&e+Nt!==57;)if(e+Nt===84&&us()===47)break;return"/*"+yl(r,Wn-1)+"*"+Gu(e===47?e:cr())}function R0(e){for(;!Ri(us());)cr();return yl(e,Wn)}function A0(e){return _0(Xa("",null,null,null,[""],e=E0(e),0,[0],e))}function Xa(e,r,i,l,d,f,m,y,b){for(var O=0,A=0,B=m,H=0,ne=0,oe=0,J=1,L=1,V=1,E=0,$="",ie=d,F=f,ae=l,W=$;L;)switch(oe=E,E=cr()){case 40:if(oe!=108&&Tt(W,B-1)==58){Ka(W+=Ve(eu(E),"&","&\f"),"&\f",zh(O?y[O-1]:0))!=-1&&(V=-1);break}case 34:case 39:case 91:W+=eu(E);break;case 9:case 10:case 13:case 32:W+=C0(oe);break;case 92:W+=$0(Qa()-1,7);continue;case 47:switch(us()){case 42:case 47:Si(T0(I0(cr(),Qa()),r,i,b),b),(Ri(oe||1)==5||Ri(us()||1)==5)&&ir(W)&&Fs(W,-1,void 0)!==" "&&(W+=" ");break;default:W+="/"}break;case 123*J:y[O++]=ir(W)*V;case 125*J:case 59:case 0:switch(E){case 0:case 125:L=0;case 59+A:V==-1&&(W=Ve(W,/\f/g,"")),ne>0&&(ir(W)-B||J===0&&oe===47)&&Si(ne>32?Lf(W+";",l,i,B-1,b):Lf(Ve(W," ","")+";",l,i,B-2,b),b);break;case 59:W+=";";default:if(Si(ae=zf(W,r,i,O,A,d,y,$,ie=[],F=[],B,f),f),E===123)if(A===0)Xa(W,r,ae,ae,ie,f,B,y,F);else{switch(H){case 99:if(Tt(W,3)===110)break;case 108:if(Tt(W,2)===97)break;default:A=0;case 100:case 109:case 115:}A?Xa(e,ae,ae,l&&Si(zf(e,ae,ae,0,0,d,y,$,d,ie=[],B,F),F),d,F,B,y,l?ie:F):Xa(W,ae,ae,ae,[""],F,0,y,F)}}O=A=ne=0,J=V=1,$=W="",B=m;break;case 58:B=1+ir(W),ne=oe;default:if(J<1){if(E==123)--J;else if(E==125&&J++==0&&N0()==125)continue}switch(W+=Gu(E),E*J){case 38:V=A>0?1:(W+="\f",-1);break;case 44:y[O++]=(ir(W)-1)*V,V=1;break;case 64:us()===45&&(W+=eu(cr())),H=us(),A=B=ir($=W+=R0(Qa())),E++;break;case 45:oe===45&&ir(W)==2&&(J=0)}}return f}function zf(e,r,i,l,d,f,m,y,b,O,A,B){for(var H=d-1,ne=d===0?f:[""],oe=Oh(ne),J=0,L=0,V=0;J<l;++J)for(var E=0,$=Fs(e,H+1,H=zh(L=m[J])),ie=e;E<oe;++E)(ie=Lh(L>0?ne[E]+" "+$:Ve($,/&\f/g,ne[E])))&&(b[V++]=ie);return xl(e,r,i,d===0?ml:y,b,O,A,B)}function T0(e,r,i,l){return xl(e,r,i,Ph,Gu(k0()),Fs(e,2,-2),0,l)}function Lf(e,r,i,l,d){return xl(e,r,i,Wu,Fs(e,0,l),Fs(e,l+1,-1),l,d)}function Dh(e,r,i){switch(S0(e,r)){case 5103:return Je+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Je+e+e;case 4855:return Je+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return $i+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Je+e+$i+e+at+e+e;case 5936:switch(Tt(e,r+11)){case 114:return Je+e+at+Ve(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Je+e+at+Ve(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Je+e+at+Ve(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Je+e+at+e+e;case 6165:return Je+e+at+"flex-"+e+e;case 5187:return Je+e+Ve(e,/(\w+).+(:[^]+)/,Je+"box-$1$2"+at+"flex-$1$2")+e;case 5443:return Je+e+at+"flex-item-"+Ve(e,/flex-|-self/g,"")+(Lr(e,/flex-|baseline/)?"":at+"grid-row-"+Ve(e,/flex-|-self/g,""))+e;case 4675:return Je+e+at+"flex-line-pack"+Ve(e,/align-content|flex-|-self/g,"")+e;case 5548:return Je+e+at+Ve(e,"shrink","negative")+e;case 5292:return Je+e+at+Ve(e,"basis","preferred-size")+e;case 6060:return Je+"box-"+Ve(e,"-grow","")+Je+e+at+Ve(e,"grow","positive")+e;case 4554:return Je+Ve(e,/([^-])(transform)/g,"$1"+Je+"$2")+e;case 6187:return Ve(Ve(Ve(e,/(zoom-|grab)/,Je+"$1"),/(image-set)/,Je+"$1"),e,"")+e;case 5495:case 3959:return Ve(e,/(image-set\([^]*)/,Je+"$1$`$1");case 4968:return Ve(Ve(e,/(.+:)(flex-)?(.*)/,Je+"box-pack:$3"+at+"flex-pack:$3"),/space-between/,"justify")+Je+e+e;case 4200:if(!Lr(e,/flex-|baseline/))return at+"grid-column-align"+Fs(e,r)+e;break;case 2592:case 3360:return at+Ve(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return r=d,Lr(l.props,/grid-\w+-end/)})?~Ka(e+(i=i[r].value),"span",0)?e:at+Ve(e,"-start","")+e+at+"grid-row-span:"+(~Ka(i,"span",0)?Lr(i,/\d+/):+Lr(i,/\d+/)-+Lr(e,/\d+/))+";":at+Ve(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Lr(l.props,/grid-\w+-start/)})?e:at+Ve(Ve(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ve(e,/(.+)-inline(.+)/,Je+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ir(e)-1-r>6)switch(Tt(e,r+1)){case 109:if(Tt(e,r+4)!==45)break;case 102:return Ve(e,/(.+:)(.+)-([^]+)/,"$1"+Je+"$2-$3$1"+$i+(Tt(e,r+3)==108?"$3":"$2-$3"))+e;case 115:return~Ka(e,"stretch",0)?Dh(Ve(e,"stretch","fill-available"),r,i)+e:e}break;case 5152:case 5920:return Ve(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,f,m,y,b,O){return at+d+":"+f+O+(m?at+d+"-span:"+(y?b:+b-+f)+O:"")+e});case 4949:if(Tt(e,r+6)===121)return Ve(e,":",":"+Je)+e;break;case 6444:switch(Tt(e,Tt(e,14)===45?18:11)){case 120:return Ve(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Je+(Tt(e,14)===45?"inline-":"")+"box$3$1"+Je+"$2$3$1"+at+"$2box$3")+e;case 100:return Ve(e,":",":"+at)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ve(e,"scroll-","scroll-snap-")+e}return e}function cl(e,r){for(var i="",l=0;l<e.length;l++)i+=r(e[l],l,e,r)||"";return i}function P0(e,r,i,l){switch(e.type){case w0:if(e.children.length)break;case b0:case v0:case Wu:return e.return=e.return||e.value;case Ph:return"";case Mh:return e.return=e.value+"{"+cl(e.children,l)+"}";case ml:if(!ir(e.value=e.props.join(",")))return""}return ir(i=cl(e.children,l))?e.return=e.value+"{"+i+"}":""}function M0(e){var r=Oh(e);return function(i,l,d,f){for(var m="",y=0;y<r;y++)m+=e[y](i,l,d,f)||"";return m}}function z0(e){return function(r){r.root||(r=r.return)&&e(r)}}function L0(e,r,i,l){if(e.length>-1&&!e.return)switch(e.type){case Wu:e.return=Dh(e.value,e.length,i);return;case Mh:return cl([cs(e,{value:Ve(e.value,"@","@"+Je)})],l);case ml:if(e.length)return j0(i=e.props,function(d){switch(Lr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":mo(cs(e,{props:[Ve(d,/:(read-\w+)/,":"+$i+"$1")]})),mo(cs(e,{props:[d]})),Nu(e,{props:Mf(i,l)});break;case"::placeholder":mo(cs(e,{props:[Ve(d,/:(plac\w+)/,":"+Je+"input-$1")]})),mo(cs(e,{props:[Ve(d,/:(plac\w+)/,":"+$i+"$1")]})),mo(cs(e,{props:[Ve(d,/:(plac\w+)/,at+"input-$1")]})),mo(cs(e,{props:[d]})),Nu(e,{props:Mf(i,l)});break}return""})}}var Eo={};function Or(e,...r){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${r.length>0?` Args: ${r.join(", ")}`:""}`)}var tu,nu;const $o=typeof process<"u"&&Eo!==void 0&&(Eo.REACT_APP_SC_ATTR||Eo.SC_ATTR)||"data-styled",Bh="active",Hh="data-styled-version",bl="6.6.0",qu=`/*!sc*/
`,Ii=typeof window<"u"&&typeof document<"u";if(!Ft.createContext)throw Or(19);function Of(e){if(typeof process<"u"&&Eo!==void 0){const r=Eo[e];if(r!==void 0&&r!=="")return r!=="false"}}const O0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(nu=(tu=Of("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&tu!==void 0?tu:Of("SC_DISABLE_SPEEDY"))!==null&&nu!==void 0?nu:typeof process<"u"&&Eo!==void 0&&!1),Uh="sc-keyframes-",F0={};let Ja=new Map,ul=new Map,Za=1;const ji=e=>{if(Ja.has(e))return Ja.get(e);for(;ul.has(Za);)Za++;const r=Za++;return Ja.set(e,r),ul.set(r,e),r},D0=e=>ul.get(e),B0=(e,r)=>{Za=r+1,Ja.set(e,r),ul.set(r,e)},Yu=Object.freeze([]),Io=Object.freeze({});function Vh(e,r,i=Io){return e.theme!==i.theme&&e.theme||r||i.theme}const H0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,U0=/(^-|-$)/g;function Wh(e){return e.replace(H0,"-").replace(U0,"")}const V0=/(a)(d)/gi,Ff=e=>String.fromCharCode(e+(e>25?39:97));function Ku(e){let r,i="";for(r=Math.abs(e);r>52;r=r/52|0)i=Ff(r%52)+i;return(Ff(r%52)+i).replace(V0,"$1-$2")}const _u=5381,Ls=(e,r)=>{let i=r.length;for(;i;)e=33*e^r.charCodeAt(--i);return e},Gh=e=>Ls(_u,e);function Qu(e){return Ku(Gh(e)>>>0)}function W0(e){return e.displayName||e.name||"Component"}function Cu(e){return typeof e=="string"&&!0}function G0(e){return Cu(e)?`styled.${e}`:`Styled(${W0(e)})`}const qh=Symbol.for("react.memo"),q0=Symbol.for("react.forward_ref"),Y0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},K0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Yh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Q0={[q0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[qh]:Yh};function Df(e){return("type"in(r=e)&&r.type.$$typeof)===qh?Yh:"$$typeof"in e?Q0[e.$$typeof]:Y0;var r}const X0=Object.defineProperty,J0=Object.getOwnPropertyNames,Z0=Object.getOwnPropertySymbols,ex=Object.getOwnPropertyDescriptor,tx=Object.getPrototypeOf,nx=Object.prototype;function Kh(e,r,i){if(typeof r!="string"){const l=tx(r);l&&l!==nx&&Kh(e,l,i);const d=J0(r).concat(Z0(r)),f=Df(e),m=Df(r);for(let y=0;y<d.length;++y){const b=d[y];if(!(b in K0||i&&i[b]||m&&b in m||f&&b in f)){const O=ex(r,b);try{X0(e,b,O)}catch{}}}}return e}function Ao(e){return typeof e=="function"}const rx=Symbol.for("react.forward_ref");function Xu(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===rx&&"styledComponentId"in e}function ki(e,r){return e&&r?e+" "+r:e||r||""}function dl(e,r){return e.join("")}function Ai(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function $u(e,r,i=!1){if(!i&&!Ai(e)&&!Array.isArray(e))return r;if(Array.isArray(r))for(let l=0;l<r.length;l++)e[l]=$u(e[l],r[l]);else if(Ai(r))for(const l in r)e[l]=$u(e[l],r[l]);return e}function Ju(e,r){Object.defineProperty(e,"toString",{value:r})}const sx=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let r=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)r+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)r-=this.groupSizes[i];return this._cGroup=e,this._cIndex=r,r}insertRules(e,r){if(e>=this.groupSizes.length){const d=this.groupSizes,f=d.length;let m=f;for(;e>=m;)if(m<<=1,m<0)throw Or(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(d),this.length=m;for(let y=f;y<m;y++)this.groupSizes[y]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,f=r.length;d<f;d++)this.tag.insertRule(i,r[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const r=this.groupSizes[e],i=this.indexOfGroup(e),l=i+r;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);r>0&&this._cGroup>e&&(this._cIndex-=r)}}getGroup(e){let r="";if(e>=this.length||this.groupSizes[e]===0)return r;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let f=l;f<d;f++)r+=this.tag.getRule(f)+qu;return r}},ox=`style[${$o}][${Hh}="${bl}"]`,ix=new RegExp(`^${$o}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Bf=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Iu=e=>{if(!e)return document;if(Bf(e))return e;if("getRootNode"in e){const r=e.getRootNode();if(Bf(r))return r}return document},ax=(e,r,i)=>{const l=i.split(",");let d;for(let f=0,m=l.length;f<m;f++)(d=l[f])&&e.registerName(r,d)},lx=(e,r)=>{var i;const l=((i=r.textContent)!==null&&i!==void 0?i:"").split(qu),d=[];for(let f=0,m=l.length;f<m;f++){const y=l[f].trim();if(!y)continue;const b=y.match(ix);if(b){const O=0|parseInt(b[1],10),A=b[2];O!==0&&(B0(A,O),ax(e,A,b[3]),e.getTag().insertRules(O,d)),d.length=0}else d.push(y)}},ru=e=>{const i=Iu(e.options.target).querySelectorAll(ox);for(let l=0,d=i.length;l<d;l++){const f=i[l];f&&f.getAttribute($o)!==Bh&&(lx(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let pi=!1;function cx(){if(pi!==!1)return pi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return pi=e.nonce||e.getAttribute("content")||void 0;const r=document.head.querySelector('meta[name="sc-nonce"]');if(r)return pi=r.getAttribute("content")||void 0}return pi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Qh=(e,r)=>{if(typeof document>"u")throw Or(20);const i=document.head,l=e||i,d=document.createElement("style"),f=(b=>{const O=Array.from(b.querySelectorAll(`style[${$o}]`));return O[O.length-1]})(l),m=f!==void 0?f.nextSibling:null;d.setAttribute($o,Bh),d.setAttribute(Hh,bl);const y=r||cx();return y&&d.setAttribute("nonce",y),l.insertBefore(d,m),d},ux=class{constructor(e,r){this.element=Qh(e,r),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,m=d.length;f<m;f++){const y=d[f];if(y.ownerNode===i)return y}throw Or(17)})(this.element),this.length=0}insertRule(e,r){try{return this.sheet.insertRule(r,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const r=this.sheet.cssRules[e];return r&&r.cssText?r.cssText:""}},dx=class{constructor(e,r){this.element=Qh(e,r),this.nodes=this.element.childNodes,this.length=0}insertRule(e,r){if(e<=this.length&&e>=0){const i=document.createTextNode(r);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Hf=Ii;const px={isServer:!Ii,useCSSOMInjection:!O0};class Pi{static registerId(r){return ji(r)}constructor(r=Io,i={},l){this.options=Object.assign(Object.assign({},px),r),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!r.isServer,!this.server&&Ii&&Hf&&(Hf=!1,ru(this)),Ju(this,()=>(d=>{const f=d.getTag(),{length:m}=f;let y="";for(let b=0;b<m;b++){const O=D0(b);if(O===void 0)continue;const A=d.names.get(O);if(A===void 0||!A.size)continue;const B=f.getGroup(b);if(B.length===0)continue;const H=$o+".g"+b+'[id="'+O+'"]';let ne="";for(const oe of A)oe.length>0&&(ne+=oe+",");y+=B+H+'{content:"'+ne+'"}'+qu}return y})(this))}rehydrate(){!this.server&&Ii&&ru(this)}reconstructWithOptions(r,i=!0){const l=new Pi(Object.assign(Object.assign({},this.options),r),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Ii&&r.target!==this.options.target&&Iu(this.options.target)!==Iu(r.target)&&ru(l),l}allocateGSInstance(r){return this.gs[r]=(this.gs[r]||0)+1}getTag(){return this.tag||(this.tag=(r=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new ux(l,d):new dx(l,d))(this.options),new sx(r)));var r}hasNameForId(r,i){var l,d;return(d=(l=this.names.get(r))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(r,i){ji(r),r.startsWith(Uh)&&this.keyframeIds.add(r);const l=this.names.get(r);l?l.add(i):this.names.set(r,new Set([i]))}insertRules(r,i,l){this.registerName(r,i),this.getTag().insertRules(ji(r),l)}clearNames(r){this.names.has(r)&&this.names.get(r).clear()}clearRules(r){this.getTag().clearGroup(ji(r)),this.clearNames(r)}clearTag(){this.tag=void 0}}const Xh=new WeakSet,fx={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function hx(e,r){return r==null||typeof r=="boolean"||r===""?"":typeof r!="number"||r===0||e in fx||e.startsWith("--")?String(r).trim():r+"px"}const Ps=47;function Uf(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let r="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);r+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return r.startsWith("ms-")?"-"+r:r}const Jh=Symbol.for("sc-keyframes");function mx(e){return typeof e=="object"&&e!==null&&Jh in e}function Zh(e){return Ao(e)&&!(e.prototype&&e.prototype.isReactComponent)}const em=e=>e==null||e===!1||e==="",gx=Symbol.for("react.client.reference");function Vf(e){return e.$$typeof===gx}function tm(e,r){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!em(l)&&(Array.isArray(l)&&Xh.has(l)||Ao(l)?r.push(Uf(i)+":",l,";"):Ai(l)?(r.push(i+" {"),tm(l,r),r.push("}")):r.push(Uf(i)+": "+hx(i,l)+";"))}}function ds(e,r,i,l,d=[]){if(em(e))return d;const f=typeof e;if(f==="string")return d.push(e),d;if(f==="function"){if(Vf(e))return d;if(Zh(e)&&r){const m=e(r);return ds(m,r,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let m=0;m<e.length;m++)ds(e[m],r,i,l,d);return d}return Xu(e)?(d.push(`.${e.styledComponentId}`),d):mx(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):Vf(e)?d:Ai(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(tm(e,d),d):(d.push(e.toString()),d)}const xx=Gh(bl);class yx{constructor(r,i,l){this.rules=r,this.componentId=i,this.baseHash=Ls(xx,i),this.baseStyle=l,Pi.registerId(i)}generateAndInjectStyles(r,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(r,i,l):"";{let f="";for(let m=0;m<this.rules.length;m++){const y=this.rules[m];if(typeof y=="string")f+=y;else if(y)if(Zh(y)){const b=y(r);typeof b=="string"?f+=b:b!=null&&b!==!1&&(f+=dl(ds(b,r,i,l)))}else f+=dl(ds(y,r,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+f:f;let y=this.dynamicNameCache.get(m);if(!y){if(y=Ku(Ls(Ls(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const b=this.dynamicNameCache.keys().next().value;b!==void 0&&this.dynamicNameCache.delete(b)}this.dynamicNameCache.set(m,y)}if(!i.hasNameForId(this.componentId,y)){const b=l(f,"."+y,void 0,this.componentId);i.insertRules(this.componentId,y,b)}d=ki(d,y)}}return d}}const bx=/&/g;function nm(e,r){let i=0;for(;--r>=0&&e.charCodeAt(r)===92;)i++;return!(1&~i)}function su(e){const r=e.length;let i="",l=0,d=0,f=0,m=!1,y=!1;for(let b=0;b<r;b++){const O=e.charCodeAt(b);if(f!==0||m||O!==Ps||e.charCodeAt(b+1)!==42)if(m)O===42&&e.charCodeAt(b+1)===Ps&&(m=!1,b++);else if(O!==34&&O!==39||nm(e,b)){if(f===0)if(O===123)d++;else if(O===125){if(d--,d<0){y=!0;let A=b+1;for(;A<r;){const B=e.charCodeAt(A);if(B===59||B===10)break;A++}A<r&&e.charCodeAt(A)===59&&A++,d=0,b=A-1,l=A;continue}d===0&&(i+=e.substring(l,b+1),l=b+1)}else O===59&&d===0&&(i+=e.substring(l,b+1),l=b+1)}else f===0?f=O:f===O&&(f=0);else m=!0,b++}return y||d!==0||f!==0?(l<r&&d===0&&f===0&&(i+=e.substring(l)),i):e}function rm(e,r){const i=r+" ",l=","+i;for(let d=0;d<e.length;d++){const f=e[d];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const m=f.props,y=[];for(let b=0;b<m.length;b++)y[b]=i+m[b];f.props=y}Array.isArray(f.children)&&f.type!=="@keyframes"&&rm(f.children,r)}return e}function vx({options:e=Io,plugins:r=Yu}=Io){let i,l,d;const f=(H,ne,oe)=>oe.startsWith(l)&&oe.endsWith(l)&&oe.replaceAll(l,"").length>0?`.${i}`:H,m=r.slice();m.push(H=>{H.type===ml&&H.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),H.props[0]=H.props[0].replace(bx,l).replace(d,f))}),e.prefix&&m.push(L0),m.push(P0);let y=[];const b=M0(m.concat(z0(H=>y.push(H)))),O=(H,ne="",oe="",J="&")=>{i=J,l=ne,d=void 0;const L=(function(E){const $=E.indexOf("//")!==-1,ie=E.indexOf("}")!==-1;if(!$&&!ie)return E;if(!$)return su(E);const F=E.length;let ae="",W=0,fe=0,h=0,ke=0,Re=0,xe=!1;for(;fe<F;){const G=E.charCodeAt(fe);if(G!==34&&G!==39||nm(E,fe))if(h===0)if(G===Ps&&fe+1<F&&E.charCodeAt(fe+1)===42){for(fe+=2;fe+1<F&&(E.charCodeAt(fe)!==42||E.charCodeAt(fe+1)!==Ps);)fe++;fe+=2}else if(G!==40)if(G!==41)if(ke>0)fe++;else if(G===42&&fe+1<F&&E.charCodeAt(fe+1)===Ps)ae+=E.substring(W,fe),fe+=2,W=fe,xe=!0;else if(G===Ps&&fe+1<F&&E.charCodeAt(fe+1)===Ps){for(ae+=E.substring(W,fe);fe<F&&E.charCodeAt(fe)!==10;)fe++;W=fe,xe=!0}else G===123?Re++:G===125&&Re--,fe++;else ke>0&&ke--,fe++;else ke++,fe++;else fe++;else h===0?h=G:h===G&&(h=0),fe++}return xe?(W<F&&(ae+=E.substring(W)),Re===0?ae:su(ae)):Re===0?E:su(E)})(H);let V=A0(oe||ne?oe+" "+ne+" { "+L+" }":L);return e.namespace&&(V=rm(V,e.namespace)),y=[],cl(V,b),y},A=e;let B=_u;for(let H=0;H<r.length;H++)r[H].name||Or(15),B=Ls(B,r[H].name);return A!=null&&A.namespace&&(B=Ls(B,A.namespace)),A!=null&&A.prefix&&(B=Ls(B,"p")),O.hash=B!==_u?B.toString():"",O}const wx=new Pi,Ru=vx(),sm=Ft.createContext({shouldForwardProp:void 0,styleSheet:wx,stylis:Ru,stylisPlugins:void 0});sm.Consumer;function om(){return Ft.useContext(sm)}const Ti=Ft.createContext(void 0);Ti.Consumer;function el(e){const r=Ft.useContext(Ti),i=Ft.useMemo(()=>(function(l,d){if(!l)throw Or(14);if(Ao(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw Or(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,r),[e.theme,r]);return e.children?Ft.createElement(Ti.Provider,{value:i},e.children):null}const ou={};function Sx(e,r){const i=typeof e!="string"?"sc":Wh(e);ou[i]=(ou[i]||0)+1;const l=i+"-"+Qu(bl+i+ou[i]);return r?r+"-"+l:l}function jx(e,r,i){const l=Xu(e),d=e,f=!Cu(e),{attrs:m=Yu,componentId:y=Sx(r.displayName,r.parentComponentId),displayName:b=G0(e)}=r,O=r.displayName&&r.componentId?Wh(r.displayName)+"-"+r.componentId:r.componentId||y,A=l&&d.attrs?d.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:B}=r;if(l&&d.shouldForwardProp){const J=d.shouldForwardProp;if(r.shouldForwardProp){const L=r.shouldForwardProp;B=(V,E)=>J(V,E)&&L(V,E)}else B=J}const H=new yx(i,O,l?d.componentStyle:void 0);function ne(J,L){return(function(V,E,$){const{attrs:ie,componentStyle:F,defaultProps:ae,foldedComponentIds:W,styledComponentId:fe,target:h}=V,ke=Ft.useContext(Ti),Re=om(),xe=V.shouldForwardProp||Re.shouldForwardProp,G=Vh(E,ke,ae)||Io,[re,ze]=(function(v,z,be){const ce=Object.assign(Object.assign({},z),{className:void 0,theme:be});let ye=null;const ue=v.length>1;for(let Z=0;Z<v.length;Z++){const pe=v[Z],Ce=Ao(pe)?pe(ue?Object.assign({},ce):ce):pe;for(const M in Ce)M==="className"?ce.className=ki(ce.className,Ce[M]):M==="style"?ce.style=Object.assign(Object.assign({},ce.style),Ce[M]):Ce[M]===void 0?M in ce&&(ce[M]!==void 0&&(ye||(ye=[])).push(M),ce[M]=void 0):ce[M]=Ce[M]}return"className"in z&&typeof z.className=="string"&&(ce.className=ki(ce.className,z.className)),[ce,ye]})(ie,E,G),Be=F.generateAndInjectStyles(re,Re.styleSheet,Re.stylis),_e=re.as||h,_=Cu(_e),R=(function(v,z,be,ce,ye,ue){const Z={};for(const pe in v)pe[0]==="$"||pe==="as"||pe==="theme"&&v.theme===be||(pe==="forwardedAs"?v.forwardedAs!==void 0&&(Z.as=v.forwardedAs):v[pe]===void 0?pe==="className"||ye||ue!==null&&ue.indexOf(pe)!==-1||ce&&!ce(pe,z)||(Z[pe]=void 0):ce&&!ce(pe,z)||(Z[pe]=v[pe]));return Z})(re,_e,G,xe,_,ze);let Y=ki(W,fe);return Be&&(Y+=" "+Be),re.className&&(Y+=" "+re.className),R[_&&_e.includes("-")?"class":"className"]=Y,$&&(R.ref=$),k.createElement(_e,R)})(oe,J,L)}ne.displayName=b;let oe=Ft.forwardRef(ne);return oe.attrs=A,oe.componentStyle=H,oe.displayName=b,oe.shouldForwardProp=B,oe.foldedComponentIds=l?ki(d.foldedComponentIds,d.styledComponentId):"",oe.styledComponentId=O,oe.target=l?d.target:e,Object.defineProperty(oe,"defaultProps",{get(){return this._foldedDefaultProps},set(J){this._foldedDefaultProps=l?(function(L,...V){for(const E of V)$u(L,E,!0);return L})({},d.defaultProps,J):J}}),Ju(oe,()=>`.${oe.styledComponentId}`),f&&Kh(oe,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),oe}var kx=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Wf(e,r){const i=[e[0]];for(let l=0,d=r.length;l<d;l+=1)i.push(r[l],e[l+1]);return i}const Gf=e=>(Xh.add(e),e);function Zu(e,...r){if(Ao(e)||Ai(e))return Gf(ds(Wf(Yu,[e,...r])));const i=e;return r.length===0&&i.length===1&&typeof i[0]=="string"?ds(i):Gf(ds(Wf(i,r)))}function Au(e,r,i=Io){if(!r)throw Or(1,r);const l=(d,...f)=>e(r,i,Zu(d,...f));return l.attrs=d=>Au(e,r,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>Au(e,r,Object.assign(Object.assign({},i),d)),l}const im=e=>Au(jx,e),N=im;kx.forEach(e=>{N[e]=im(e)});class Nx{constructor(r,i){this.instanceRules=new Map,this.rules=r,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const f=l[d];if(Ao(f)&&!Xu(f))return!1}return!0})(r),Pi.registerId(this.componentId)}removeStyles(r,i){this.instanceRules.delete(r),this.rebuildGroup(i)}renderStyles(r,i,l,d){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+r))this.instanceRules.has(r)||this.computeRules(r,i,l,d);else{const y=this.computeRules(r,i,l,d);l.insertRules(f,y.name,y.rules)}return}const m=this.instanceRules.get(r);if(this.computeRules(r,i,l,d),!l.server&&m){const y=m.rules,b=this.instanceRules.get(r).rules;if(y.length===b.length){let O=!0;for(let A=0;A<y.length;A++)if(y[A]!==b[A]){O=!1;break}if(O)return}}this.rebuildGroup(l)}computeRules(r,i,l,d){const f=dl(ds(this.rules,i,l,d)),m={name:this.componentId+r,rules:d(f,"")};return this.instanceRules.set(r,m),m}rebuildGroup(r){const i=this.componentId;r.clearRules(i);for(const l of this.instanceRules.values())r.insertRules(i,l.name,l.rules)}}function Ex(e,...r){const i=Zu(e,...r),l=`sc-global-${Qu(JSON.stringify(i))}`,d=new Nx(i,l),f=y=>{const b=om(),O=Ft.useContext(Ti);let A;{const B=Ft.useRef(null);B.current===null&&(B.current=b.styleSheet.allocateGSInstance(l)),A=B.current}b.styleSheet.server&&m(A,y,b.styleSheet,O,b.stylis);{const B=d.isStatic?[A,b.styleSheet,d]:[A,y,b.styleSheet,O,b.stylis,d],H=Ft.useRef(d);Ft.useLayoutEffect(()=>{b.styleSheet.server||(H.current!==d&&(b.styleSheet.clearRules(l),H.current=d),m(A,y,b.styleSheet,O,b.stylis))},B),Ft.useLayoutEffect(()=>()=>{b.styleSheet.server||d.removeStyles(A,b.styleSheet)},[A,b.styleSheet,d])}return b.styleSheet.server&&d.instanceRules.delete(A),null};function m(y,b,O,A,B){if(d.isStatic)d.renderStyles(y,F0,O,B);else{const H=Object.assign(Object.assign({},b),{theme:Vh(b,A,f.defaultProps)});d.renderStyles(y,H,O,B)}}return Ft.memo(f)}var am;class _x{constructor(r,i){this[am]=!0,this.inject=(l,d=Ru)=>{const f=this.getName(d);if(!l.hasNameForId(this.id,f)){const m=d(this.rules,f,"@keyframes");l.insertRules(this.id,f,m)}},this.name=r,this.id=Uh+r,this.rules=i,ji(this.id),Ju(this,()=>{throw Or(12,String(this.name))})}getName(r=Ru){return r.hash?this.name+Ku(+r.hash>>>0):this.name}}function Mi(e,...r){const i=dl(Zu(e,...r)),l=Qu(i);return new _x(l,i)}am=Jh;const de={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},Cx={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function ed(e,r="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const m=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),d=i(r);if(!l||!d)return!1;for(let f=0;f<3;f+=1){if(l[f]<d[f])return!0;if(l[f]>d[f])return!1}return!1}function he(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const r=new Uint8Array(e.length);for(let l=0;l<e.length;l++)r[l]=e.charCodeAt(l)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(r);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const tl=Ex`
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
`,Sr=Object.create(null);Sr.open="0";Sr.close="1";Sr.ping="2";Sr.pong="3";Sr.message="4";Sr.upgrade="5";Sr.noop="6";const nl=Object.create(null);Object.keys(Sr).forEach(e=>{nl[Sr[e]]=e});const Tu={type:"error",data:"parser error"},lm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",cm=typeof ArrayBuffer=="function",um=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,td=({type:e,data:r},i,l)=>lm&&r instanceof Blob?i?l(r):qf(r,l):cm&&(r instanceof ArrayBuffer||um(r))?i?l(r):qf(new Blob([r]),l):l(Sr[e]+(r||"")),qf=(e,r)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];r("b"+(l||""))},i.readAsDataURL(e)};function Yf(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let iu;function $x(e,r){if(lm&&e.data instanceof Blob)return e.data.arrayBuffer().then(Yf).then(r);if(cm&&(e.data instanceof ArrayBuffer||um(e.data)))return r(Yf(e.data));td(e,!1,i=>{iu||(iu=new TextEncoder),r(iu.encode(i))})}const Kf="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ni=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Kf.length;e++)Ni[Kf.charCodeAt(e)]=e;const Ix=e=>{let r=e.length*.75,i=e.length,l,d=0,f,m,y,b;e[e.length-1]==="="&&(r--,e[e.length-2]==="="&&r--);const O=new ArrayBuffer(r),A=new Uint8Array(O);for(l=0;l<i;l+=4)f=Ni[e.charCodeAt(l)],m=Ni[e.charCodeAt(l+1)],y=Ni[e.charCodeAt(l+2)],b=Ni[e.charCodeAt(l+3)],A[d++]=f<<2|m>>4,A[d++]=(m&15)<<4|y>>2,A[d++]=(y&3)<<6|b&63;return O},Rx=typeof ArrayBuffer=="function",nd=(e,r)=>{if(typeof e!="string")return{type:"message",data:dm(e,r)};const i=e.charAt(0);return i==="b"?{type:"message",data:Ax(e.substring(1),r)}:nl[i]?e.length>1?{type:nl[i],data:e.substring(1)}:{type:nl[i]}:Tu},Ax=(e,r)=>{if(Rx){const i=Ix(e);return dm(i,r)}else return{base64:!0,data:e}},dm=(e,r)=>{switch(r){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},pm="",Tx=(e,r)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((f,m)=>{td(f,!1,y=>{l[m]=y,++d===i&&r(l.join(pm))})})},Px=(e,r)=>{const i=e.split(pm),l=[];for(let d=0;d<i.length;d++){const f=nd(i[d],r);if(l.push(f),f.type==="error")break}return l};function Mx(){return new TransformStream({transform(e,r){$x(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const f=new DataView(d.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{d=new Uint8Array(9);const f=new DataView(d.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),r.enqueue(d),r.enqueue(i)})}})}let au;function La(e){return e.reduce((r,i)=>r+i.length,0)}function Oa(e,r){if(e[0].length===r)return e.shift();const i=new Uint8Array(r);let l=0;for(let d=0;d<r;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function zx(e,r){au||(au=new TextDecoder);const i=[];let l=0,d=-1,f=!1;return new TransformStream({transform(m,y){for(i.push(m);;){if(l===0){if(La(i)<1)break;const b=Oa(i,1);f=(b[0]&128)===128,d=b[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(La(i)<2)break;const b=Oa(i,2);d=new DataView(b.buffer,b.byteOffset,b.length).getUint16(0),l=3}else if(l===2){if(La(i)<8)break;const b=Oa(i,8),O=new DataView(b.buffer,b.byteOffset,b.length),A=O.getUint32(0);if(A>Math.pow(2,21)-1){y.enqueue(Tu);break}d=A*Math.pow(2,32)+O.getUint32(4),l=3}else{if(La(i)<d)break;const b=Oa(i,d);y.enqueue(nd(f?b:au.decode(b),r)),l=0}if(d===0||d>e){y.enqueue(Tu);break}}}})}const fm=4;function Et(e){if(e)return Lx(e)}function Lx(e){for(var r in Et.prototype)e[r]=Et.prototype[r];return e}Et.prototype.on=Et.prototype.addEventListener=function(e,r){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(r),this};Et.prototype.once=function(e,r){function i(){this.off(e,i),r.apply(this,arguments)}return i.fn=r,this.on(e,i),this};Et.prototype.off=Et.prototype.removeListener=Et.prototype.removeAllListeners=Et.prototype.removeEventListener=function(e,r){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===r||l.fn===r){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Et.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var r=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)r[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,r)}return this};Et.prototype.emitReserved=Et.prototype.emit;Et.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Et.prototype.hasListeners=function(e){return!!this.listeners(e).length};const vl=typeof Promise=="function"&&typeof Promise.resolve=="function"?r=>Promise.resolve().then(r):(r,i)=>i(r,0),Vn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Ox="arraybuffer";function hm(e,...r){return r.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const Fx=Vn.setTimeout,Dx=Vn.clearTimeout;function wl(e,r){r.useNativeTimers?(e.setTimeoutFn=Fx.bind(Vn),e.clearTimeoutFn=Dx.bind(Vn)):(e.setTimeoutFn=Vn.setTimeout.bind(Vn),e.clearTimeoutFn=Vn.clearTimeout.bind(Vn))}const Bx=1.33;function Hx(e){return typeof e=="string"?Ux(e):Math.ceil((e.byteLength||e.size)*Bx)}function Ux(e){let r=0,i=0;for(let l=0,d=e.length;l<d;l++)r=e.charCodeAt(l),r<128?i+=1:r<2048?i+=2:r<55296||r>=57344?i+=3:(l++,i+=4);return i}function mm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Vx(e){let r="";for(let i in e)e.hasOwnProperty(i)&&(r.length&&(r+="&"),r+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return r}function Wx(e){let r={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let f=i[l].split("=");r[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return r}class Gx extends Error{constructor(r,i,l){super(r),this.description=i,this.context=l,this.type="TransportError"}}class rd extends Et{constructor(r){super(),this.writable=!1,wl(this,r),this.opts=r,this.query=r.query,this.socket=r.socket,this.supportsBinary=!r.forceBase64}onError(r,i,l){return super.emitReserved("error",new Gx(r,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(r){this.readyState==="open"&&this.write(r)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(r){const i=nd(r,this.socket.binaryType);this.onPacket(i)}onPacket(r){super.emitReserved("packet",r)}onClose(r){this.readyState="closed",super.emitReserved("close",r)}pause(r){}createUri(r,i={}){return r+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const r=this.opts.hostname;return r.indexOf(":")===-1?r:"["+r+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(r){const i=Vx(r);return i.length?"?"+i:""}}class qx extends rd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(r){this.readyState="pausing";const i=()=>{this.readyState="paused",r()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(r){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};Px(r,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const r=()=>{this.write([{type:"close"}])};this.readyState==="open"?r():this.once("open",r)}write(r){this.writable=!1,Tx(r,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const r=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=mm()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(r,i)}}let gm=!1;try{gm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Yx=gm;function Kx(){}class Qx extends qx{constructor(r){if(super(r),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&r.hostname!==location.hostname||l!==r.port}}doWrite(r,i){const l=this.request({method:"POST",data:r});l.on("success",i),l.on("error",(d,f)=>{this.onError("xhr post error",d,f)})}doPoll(){const r=this.request();r.on("data",this.onData.bind(this)),r.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=r}}class wr extends Et{constructor(r,i,l){super(),this.createRequest=r,wl(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var r;const i=hm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(r=this._opts.cookieJar)===null||r===void 0||r.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=wr.requestsCount++,wr.requests[this._index]=this)}_onError(r){this.emitReserved("error",r,this._xhr),this._cleanup(!0)}_cleanup(r){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Kx,r)try{this._xhr.abort()}catch{}typeof document<"u"&&delete wr.requests[this._index],this._xhr=null}}_onLoad(){const r=this._xhr.responseText;r!==null&&(this.emitReserved("data",r),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}wr.requestsCount=0;wr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Qf);else if(typeof addEventListener=="function"){const e="onpagehide"in Vn?"pagehide":"unload";addEventListener(e,Qf,!1)}}function Qf(){for(let e in wr.requests)wr.requests.hasOwnProperty(e)&&wr.requests[e].abort()}const Xx=(function(){const e=xm({xdomain:!1});return e&&e.responseType!==null})();class Jx extends Qx{constructor(r){super(r);const i=r&&r.forceBase64;this.supportsBinary=Xx&&!i}request(r={}){return Object.assign(r,{xd:this.xd},this.opts),new wr(xm,this.uri(),r)}}function xm(e){const r=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!r||Yx))return new XMLHttpRequest}catch{}if(!r)try{return new Vn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const ym=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Zx extends rd{get name(){return"websocket"}doOpen(){const r=this.uri(),i=this.opts.protocols,l=ym?{}:hm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(r,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=r=>this.onClose({description:"websocket connection closed",context:r}),this.ws.onmessage=r=>this.onData(r.data),this.ws.onerror=r=>this.onError("websocket error",r)}write(r){this.writable=!1;for(let i=0;i<r.length;i++){const l=r[i],d=i===r.length-1;td(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}d&&vl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const r=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=mm()),this.supportsBinary||(i.b64=1),this.createUri(r,i)}}const lu=Vn.WebSocket||Vn.MozWebSocket;class e1 extends Zx{createSocket(r,i,l){return ym?new lu(r,i,l):i?new lu(r,i):new lu(r)}doWrite(r,i){this.ws.send(i)}}class t1 extends rd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(r){return this.emitReserved("error",r)}this._transport.closed.then(()=>{this.onClose()}).catch(r=>{this.onError("webtransport error",r)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(r=>{const i=zx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=r.readable.pipeThrough(i).getReader(),d=Mx();d.readable.pipeTo(r.writable),this._writer=d.writable.getWriter();const f=()=>{l.read().then(({done:y,value:b})=>{y||(this.onPacket(b),f())}).catch(y=>{})};f();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(r){this.writable=!1;for(let i=0;i<r.length;i++){const l=r[i],d=i===r.length-1;this._writer.write(l).then(()=>{d&&vl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var r;(r=this._transport)===null||r===void 0||r.close()}}const n1={websocket:e1,webtransport:t1,polling:Jx},r1=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,s1=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Pu(e){if(e.length>8e3)throw"URI too long";const r=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=r1.exec(e||""),f={},m=14;for(;m--;)f[s1[m]]=d[m]||"";return i!=-1&&l!=-1&&(f.source=r,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=o1(f,f.path),f.queryKey=i1(f,f.query),f}function o1(e,r){const i=/\/{2,9}/g,l=r.replace(i,"/").split("/");return(r.slice(0,1)=="/"||r.length===0)&&l.splice(0,1),r.slice(-1)=="/"&&l.splice(l.length-1,1),l}function i1(e,r){const i={};return r.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,f){d&&(i[d]=f)}),i}const Mu=typeof addEventListener=="function"&&typeof removeEventListener=="function",rl=[];Mu&&addEventListener("offline",()=>{rl.forEach(e=>e())},!1);let bm=class jo extends Et{constructor(r,i={}){var l,d;if(super(),this.binaryType=Ox,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,r&&typeof r=="object"&&(i=r,r=null),r){const f=Pu(r);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=Pu(i.host).host);if(wl(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(f=>{const m=f.prototype.name;this.transports.push(m),this._transportsByName[m]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=n1),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Wx(this.opts.query)),Mu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},rl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(r){const i=Object.assign({},this.opts.query);i.EIO=fm,i.transport=r,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[r]);return new this._transportsByName[r](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const r=this.opts.rememberUpgrade&&jo.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(r);i.open(),this.setTransport(i)}setTransport(r){this.transport&&this.transport.removeAllListeners(),this.transport=r,r.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(r){let i=this.createTransport(r),l=!1;jo.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",B=>{if(!l)if(B.type==="pong"&&B.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;jo.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(A(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const H=new Error("probe error");H.transport=i.name,this.emitReserved("upgradeError",H)}}))};function f(){l||(l=!0,A(),i.close(),i=null)}const m=B=>{const H=new Error("probe error: "+B);H.transport=i.name,f(),this.emitReserved("upgradeError",H)};function y(){m("transport closed")}function b(){m("socket closed")}function O(B){i&&B.name!==i.name&&f()}const A=()=>{i.removeListener("open",d),i.removeListener("error",m),i.removeListener("close",y),this.off("close",b),this.off("upgrading",O)};i.once("open",d),i.once("error",m),i.once("close",y),this.once("close",b),this.once("upgrading",O),this._upgrades.indexOf("webtransport")!==-1&&r!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",jo.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let r=0;r<this._upgrades.length;r++)this._probe(this._upgrades[r])}_onPacket(r){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",r),this.emitReserved("heartbeat"),r.type){case"open":this.onHandshake(JSON.parse(r.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=r.data,this._onError(i);break;case"message":this.emitReserved("data",r.data),this.emitReserved("message",r.data);break}}onHandshake(r){this.emitReserved("handshake",r),this.id=r.sid,this.transport.query.sid=r.sid,this._upgrades=this._filterUpgrades(r.upgrades),this._pingInterval=r.pingInterval,this._pingTimeout=r.pingTimeout,this._maxPayload=r.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const r=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+r,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},r),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const r=this._getWritablePackets();this.transport.send(r),this._prevBufferLen=r.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=Hx(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const r=Date.now()>this._pingTimeoutTime;return r&&(this._pingTimeoutTime=0,vl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),r}write(r,i,l){return this._sendPacket("message",r,i,l),this}send(r,i,l){return this._sendPacket("message",r,i,l),this}_sendPacket(r,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:r,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),d&&this.once("flush",d),this.flush()}close(){const r=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),r()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():r()}):this.upgrading?l():r()),this}_onError(r){if(jo.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",r),this._onClose("transport error",r)}_onClose(r,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Mu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=rl.indexOf(this._offlineEventListener);l!==-1&&rl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",r,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(r){const i=[];for(let l=0;l<r.length;l++)~this.transports.indexOf(r[l])&&i.push(r[l]);return i}};bm.protocol=fm;function a1(e,r="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=Pu(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+r,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const l1=typeof ArrayBuffer=="function",c1=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,vm=Object.prototype.toString,u1=typeof Blob=="function"||typeof Blob<"u"&&vm.call(Blob)==="[object BlobConstructor]",d1=typeof File=="function"||typeof File<"u"&&vm.call(File)==="[object FileConstructor]";function sd(e){return l1&&(e instanceof ArrayBuffer||c1(e))||u1&&e instanceof Blob||d1&&e instanceof File}function sl(e,r){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(sl(e[i]))return!0;return!1}if(sd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return sl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&sl(e[i]))return!0;return!1}function p1(e){const r=[],i=e.data,l=e;return l.data=ol(i,r),l.attachments=r.length,{packet:l,buffers:r}}function ol(e,r,i){if(!e)return e;if(sd(e)){const l={_placeholder:!0,num:r.length};return r.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=ol(e[d],r);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return ol(e.toJSON(),r,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=ol(e[d],r));return l}return e}function f1(e,r){return e.data=zu(e.data,r),delete e.attachments,e}function zu(e,r){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<r.length)return r[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=zu(e[i],r);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=zu(e[i],r));return e}const h1=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ge;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Ge||(Ge={}));class m1{constructor(r){this.replacer=r}encode(r){return(r.type===Ge.EVENT||r.type===Ge.ACK)&&sl(r)?this.encodeAsBinary({type:r.type===Ge.EVENT?Ge.BINARY_EVENT:Ge.BINARY_ACK,nsp:r.nsp,data:r.data,id:r.id}):[this.encodeAsString(r)]}encodeAsString(r){let i=""+r.type;return(r.type===Ge.BINARY_EVENT||r.type===Ge.BINARY_ACK)&&(i+=r.attachments+"-"),r.nsp&&r.nsp!=="/"&&(i+=r.nsp+","),r.id!=null&&(i+=r.id),r.data!=null&&(i+=JSON.stringify(r.data,this.replacer)),i}encodeAsBinary(r){const i=p1(r),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class od extends Et{constructor(r){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof r=="function"?{reviver:r}:r)}add(r){let i;if(typeof r=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(r);const l=i.type===Ge.BINARY_EVENT;l||i.type===Ge.BINARY_ACK?(i.type=l?Ge.EVENT:Ge.ACK,this.reconstructor=new g1(i)):super.emitReserved("decoded",i)}else if(sd(r)||r.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(r),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+r)}decodeString(r){let i=0;const l={type:Number(r.charAt(0))};if(Ge[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ge.BINARY_EVENT||l.type===Ge.BINARY_ACK){const f=i+1;for(;r.charAt(++i)!=="-"&&i!=r.length;);const m=r.substring(f,i);if(m!=Number(m)||r.charAt(i)!=="-")throw new Error("Illegal attachments");const y=Number(m);if(!x1(y)||y<1)throw new Error("Illegal attachments");if(y>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=y}if(r.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(r.charAt(i)===","||i===r.length););l.nsp=r.substring(f,i)}else l.nsp="/";const d=r.charAt(i+1);if(d!==""&&Number(d)==d){const f=i+1;for(;++i;){const m=r.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===r.length)break}l.id=Number(r.substring(f,i+1))}if(r.charAt(++i)){const f=this.tryParse(r.substr(i));if(od.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(r){try{return JSON.parse(r,this.opts.reviver)}catch{return!1}}static isPayloadValid(r,i){switch(r){case Ge.CONNECT:return Xf(i);case Ge.DISCONNECT:return i===void 0;case Ge.CONNECT_ERROR:return typeof i=="string"||Xf(i);case Ge.EVENT:case Ge.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&h1.indexOf(i[0])===-1);case Ge.ACK:case Ge.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class g1{constructor(r){this.packet=r,this.buffers=[],this.reconPack=r}takeBinaryData(r){if(this.buffers.push(r),this.buffers.length===this.reconPack.attachments){const i=f1(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const x1=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Xf(e){return Object.prototype.toString.call(e)==="[object Object]"}const y1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:od,Encoder:m1,get PacketType(){return Ge}},Symbol.toStringTag,{value:"Module"}));function ar(e,r,i){return e.on(r,i),function(){e.off(r,i)}}const b1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class wm extends Et{constructor(r,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=r,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const r=this.io;this.subs=[ar(r,"open",this.onopen.bind(this)),ar(r,"packet",this.onpacket.bind(this)),ar(r,"error",this.onerror.bind(this)),ar(r,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...r){return r.unshift("message"),this.emit.apply(this,r),this}emit(r,...i){var l,d,f;if(b1.hasOwnProperty(r))throw new Error('"'+r.toString()+'" is a reserved event name');if(i.unshift(r),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:Ge.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const A=this.ids++,B=i.pop();this._registerAckCallback(A,B),m.id=A}const y=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,b=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!y||(b?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(r,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[r]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[r];for(let y=0;y<this.sendBuffer.length;y++)this.sendBuffer[y].id===r&&this.sendBuffer.splice(y,1);i.call(this,new Error("operation has timed out"))},d),m=(...y)=>{this.io.clearTimeoutFn(f),i.apply(this,y)};m.withError=!0,this.acks[r]=m}emitWithAck(r,...i){return new Promise((l,d)=>{const f=(m,y)=>m?d(m):l(y);f.withError=!0,i.push(f),this.emit(r,...i)})}_addToQueue(r){let i;typeof r[r.length-1]=="function"&&(i=r.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:r,flags:Object.assign({fromQueue:!0},this.flags)};r.push((d,...f)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(r=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!r||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(r){r.nsp=this.nsp,this.io._packet(r)}onopen(){typeof this.auth=="function"?this.auth(r=>{this._sendConnectPacket(r)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(r){this.packet({type:Ge.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},r):r})}onerror(r){this.connected||this.emitReserved("connect_error",r)}onclose(r,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",r,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(r=>{if(!this.sendBuffer.some(l=>String(l.id)===r)){const l=this.acks[r];delete this.acks[r],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(r){if(r.nsp===this.nsp)switch(r.type){case Ge.CONNECT:r.data&&r.data.sid?this.onconnect(r.data.sid,r.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ge.EVENT:case Ge.BINARY_EVENT:this.onevent(r);break;case Ge.ACK:case Ge.BINARY_ACK:this.onack(r);break;case Ge.DISCONNECT:this.ondisconnect();break;case Ge.CONNECT_ERROR:this.destroy();const l=new Error(r.data.message);l.data=r.data.data,this.emitReserved("connect_error",l);break}}onevent(r){const i=r.data||[];r.id!=null&&i.push(this.ack(r.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(r){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,r)}super.emit.apply(this,r),this._pid&&r.length&&typeof r[r.length-1]=="string"&&(this._lastOffset=r[r.length-1])}ack(r){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Ge.ACK,id:r,data:d}))}}onack(r){const i=this.acks[r.id];typeof i=="function"&&(delete this.acks[r.id],i.withError&&r.data.unshift(null),i.apply(this,r.data))}onconnect(r,i){this.id=r,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(r=>this.emitEvent(r)),this.receiveBuffer=[],this.sendBuffer.forEach(r=>{this.notifyOutgoingListeners(r),this.packet(r)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(r=>r()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ge.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(r){return this.flags.compress=r,this}get volatile(){return this.flags.volatile=!0,this}timeout(r){return this.flags.timeout=r,this}onAny(r){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(r),this}prependAny(r){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(r),this}offAny(r){if(!this._anyListeners)return this;if(r){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(r===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(r){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(r),this}prependAnyOutgoing(r){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(r),this}offAnyOutgoing(r){if(!this._anyOutgoingListeners)return this;if(r){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(r===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(r){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,r.data)}}}function To(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}To.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var r=Math.random(),i=Math.floor(r*this.jitter*e);e=(Math.floor(r*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};To.prototype.reset=function(){this.attempts=0};To.prototype.setMin=function(e){this.ms=e};To.prototype.setMax=function(e){this.max=e};To.prototype.setJitter=function(e){this.jitter=e};class Lu extends Et{constructor(r,i){var l;super(),this.nsps={},this.subs=[],r&&typeof r=="object"&&(i=r,r=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,wl(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new To({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=r;const d=i.parser||y1;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(r){return arguments.length?(this._reconnection=!!r,r||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(r){return r===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=r,this)}reconnectionDelay(r){var i;return r===void 0?this._reconnectionDelay:(this._reconnectionDelay=r,(i=this.backoff)===null||i===void 0||i.setMin(r),this)}randomizationFactor(r){var i;return r===void 0?this._randomizationFactor:(this._randomizationFactor=r,(i=this.backoff)===null||i===void 0||i.setJitter(r),this)}reconnectionDelayMax(r){var i;return r===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=r,(i=this.backoff)===null||i===void 0||i.setMax(r),this)}timeout(r){return arguments.length?(this._timeout=r,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(r){if(~this._readyState.indexOf("open"))return this;this.engine=new bm(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=ar(i,"open",function(){l.onopen(),r&&r()}),f=y=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",y),r?r(y):this.maybeReconnectOnOpen()},m=ar(i,"error",f);if(this._timeout!==!1){const y=this._timeout,b=this.setTimeoutFn(()=>{d(),f(new Error("timeout")),i.close()},y);this.opts.autoUnref&&b.unref(),this.subs.push(()=>{this.clearTimeoutFn(b)})}return this.subs.push(d),this.subs.push(m),this}connect(r){return this.open(r)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const r=this.engine;this.subs.push(ar(r,"ping",this.onping.bind(this)),ar(r,"data",this.ondata.bind(this)),ar(r,"error",this.onerror.bind(this)),ar(r,"close",this.onclose.bind(this)),ar(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(r){try{this.decoder.add(r)}catch(i){this.onclose("parse error",i)}}ondecoded(r){vl(()=>{this.emitReserved("packet",r)},this.setTimeoutFn)}onerror(r){this.emitReserved("error",r)}socket(r,i){let l=this.nsps[r];return l?this._autoConnect&&!l.active&&l.connect():(l=new wm(this,r,i),this.nsps[r]=l),l}_destroy(r){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(r){const i=this.encoder.encode(r);for(let l=0;l<i.length;l++)this.engine.write(i[l],r.options)}cleanup(){this.subs.forEach(r=>r()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(r,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",r,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const r=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{r.skipReconnect||(this.emitReserved("reconnect_attempt",r.backoff.attempts),!r.skipReconnect&&r.open(d=>{d?(r._reconnecting=!1,r.reconnect(),this.emitReserved("reconnect_error",d)):r.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const r=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",r)}}const fi={};function il(e,r){typeof e=="object"&&(r=e,e=void 0),r=r||{};const i=a1(e,r.path||"/socket.io"),l=i.source,d=i.id,f=i.path,m=fi[d]&&f in fi[d].nsps,y=r.forceNew||r["force new connection"]||r.multiplex===!1||m;let b;return y?b=new Lu(l,r):(fi[d]||(fi[d]=new Lu(l,r)),b=fi[d]),i.query&&!r.query&&(r.query=i.queryKey),b.socket(i.path,r)}Object.assign(il,{Manager:Lu,Socket:wm,io:il,connect:il});const Ou="";async function Se(e,{method:r="GET",token:i,body:l,headers:d={}}={}){const f=await fetch(`${Ou}${e}`,{method:r,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),m=await f.json().catch(()=>({}));if(!f.ok){const y=new Error(m.error||`Falha na requisição (${f.status})`);throw y.status=f.status,y}return m}const Fe={login(e,r){return Se("/api/auth/login",{method:"POST",body:{email:e,password:r}})},getMe(e){return Se("/api/auth/me",{token:e})},logout(e){return e?Se("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:r,newPassword:i}){return Se("/api/auth/change-password",{method:"POST",token:e,body:{current_password:r,new_password:i}})},getUsers(e){return Se("/api/users",{token:e})},createUser(e,{name:r,email:i,password:l,role:d}){return Se("/api/users",{method:"POST",token:e,body:{name:r,email:i,password:l,role:d}})},updateUser(e,r,i){return Se(`/api/users/${r}`,{method:"PUT",token:e,body:i})},deleteUser(e,r){return Se(`/api/users/${r}`,{method:"DELETE",token:e})},getAuditLogs(e){return Se("/api/audit-logs",{token:e})},getInventoryChanges(e,{machineId:r,limit:i=120}={}){const l=new URLSearchParams;r&&l.set("machine_id",r),i&&l.set("limit",i);const d=l.toString();return Se(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const r=await fetch(`${Ou}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!r.ok){const f=await r.json().catch(()=>({})),m=new Error(f.error||`Falha ao baixar instalador (${r.status})`);throw m.status=r.status,m}const i=await r.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,r,i=!0,l=""){return Se(`/api/machines/${r}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return Se("/api/units",{token:e})},createUnit(e,r){return Se("/api/units",{method:"POST",token:e,body:r})},updateUnit(e,r,i){return Se(`/api/units/${r}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,r){return Se(`/api/units/${r}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,r,{floorLevel:i=null}={}){return Se(`/api/units/${r}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,r,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return Se(`/api/units/${r}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,r,i){return Se(`/api/units/${r}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,r,i){return Se(`/api/sectors/${r}`,{method:"PUT",token:e,body:i})},deleteSector(e,r,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return Se(`/api/sectors/${r}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:r,status:i}={}){const l=new URLSearchParams;r&&l.set("unit_id",r),i&&l.set("status",i);const d=l.toString();return Se(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,r){return Se(`/api/machines/${r}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,r){return Se(`/api/machines/${r}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,r){return Se(`/api/machines/${r}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return Se("/api/agent/version")},updateMachineAgent(e,r){return Se(`/api/machines/${r}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return Se("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:r,unitId:i,neighborhood:l,q:d,sort:f,limit:m}={}){const y=new URLSearchParams;r&&r!=="ALL"&&y.set("filter",r),i&&y.set("unit_id",String(i)),l&&y.set("neighborhood",l),d&&y.set("q",d),f&&y.set("sort",f),m&&y.set("limit",String(m));const b=y.toString();return Se(`/api/messages/inbox${b?`?${b}`:""}`,{token:e})},getMachineMessages(e,r){return Se(`/api/machines/${r}/messages`,{token:e})},sendMachineMessage(e,r,i){return Se(`/api/machines/${r}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,r){return Se(`/api/machines/${r}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,r,{unitId:i,sectorId:l}){return Se(`/api/machines/${r}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return Se("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,r,i){const l=new URLSearchParams;r&&l.set("unit_id",r),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return Se(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:r,taskCode:i,parameters:l,reason:d}){return Se("/api/command",{method:"POST",token:e,body:{machine_id:r,task_code:i,parameters:l,reason:d}})},getAlerts(e){return Se("/api/alerts",{token:e})},getPolicyCatalog(e){return Se("/api/policies/catalog",{token:e})},createPolicyCategory(e,r){return Se("/api/policies/categories",{method:"POST",token:e,body:r})},updatePolicyCategory(e,r,i){return Se(`/api/policies/categories/${encodeURIComponent(r)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,r){return Se(`/api/policies/categories/${encodeURIComponent(r)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,r){return Se(`/api/policies/categories/${encodeURIComponent(r)}`,{method:"DELETE",token:e})},getPolicies(e){return Se("/api/policies",{token:e})},createPolicy(e,r){return Se("/api/policies",{method:"POST",token:e,body:r})},updatePolicy(e,r,i){return Se(`/api/policies/${r}`,{method:"PUT",token:e,body:i})},deletePolicy(e,r){return Se(`/api/policies/${r}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,r){return Se(`/api/machines/${r}/effective-policy`,{token:e})},getRemoteConfig(e){return Se("/api/remote/config",{token:e})},updateRemoteConfig(e,r){return Se("/api/remote/config",{method:"PUT",token:e,body:r})},async downloadTechnicianSetupScript(e){const r=await fetch(`${Ou}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!r.ok){const m=await r.json().catch(()=>({})),y=new Error(m.error||`Falha ao baixar script (${r.status})`);throw y.status=r.status,y}const i=await r.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=d,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:r,limit:i=40}={}){const l=new URLSearchParams;r&&l.set("machine_id",String(r)),i&&l.set("limit",String(i));const d=l.toString();return Se(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,r){return Se(`/api/machines/${r}/remote-status`,{token:e})},startRemoteSession(e,r,{reason:i=""}={}){return Se(`/api/machines/${r}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,r){return Se(`/api/remote/sessions/${encodeURIComponent(r)}/end`,{method:"POST",token:e})},getNetworkDevices(e,{unitId:r,type:i,status:l,search:d}={}){const f=new URLSearchParams;r&&f.set("unitId",String(r)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),d&&f.set("search",d);const m=f.toString()?`?${f.toString()}`:"";return Se(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,r,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return Se(`/api/network/devices/${r}${l}`,{token:e})},getNetworkDevicePrintAudit(e,r,i=30){return Se(`/api/network/devices/${r}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,r){return Se("/api/network/devices",{method:"POST",token:e,body:r})},updateNetworkDevice(e,r,i){return Se(`/api/network/devices/${r}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,r){return Se(`/api/network/devices/${r}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,r){return Se(`/api/network/devices/${r}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,r){return Se(`/api/network/units/${r}/probe`,{token:e})},updateUnitProbeSettings(e,r,i){return Se(`/api/network/units/${r}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,r){return Se(`/api/network/units/${r}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,r,i={}){return Se(`/api/network/units/${r}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:r,deviceId:i,status:l,limit:d}={}){const f=new URLSearchParams;r&&f.set("unitId",String(r)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),d&&f.set("limit",String(d));const m=f.toString()?`?${f.toString()}`:"";return Se(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,r){return Se(`/api/network/alerts/${r}/ack`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:r,inventory:i,metrics:l}){return Se("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":r},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function v1(e,r={}){const l=il("/dashboard",{auth:{token:e},reconnection:!0});return r.onMachineUpdated&&l.on("machine:updated",r.onMachineUpdated),r.onMachineDeleted&&l.on("machine:deleted",r.onMachineDeleted),r.onAlertTriggered&&l.on("alert:triggered",r.onAlertTriggered),r.onTaskUpdated&&l.on("task:updated",r.onTaskUpdated),r.onAgentMessage&&l.on("agent:message",r.onAgentMessage),r.onAgentMessagesAck&&l.on("agent:messages_ack",r.onAgentMessagesAck),r.onAgentMessagesDelivered&&l.on("agent:messages_delivered",r.onAgentMessagesDelivered),r.onUnitsUpdated&&l.on("units:updated",r.onUnitsUpdated),r.onAuditCreated&&l.on("audit:created",r.onAuditCreated),r.onPoliciesUpdated&&l.on("policies:updated",r.onPoliciesUpdated),r.onPolicyMachineSynced&&l.on("policy:machine_synced",r.onPolicyMachineSynced),r.onRemoteConfigUpdated&&l.on("remote:config_updated",r.onRemoteConfigUpdated),r.onRemoteSessionUpdated&&l.on("remote:session_updated",r.onRemoteSessionUpdated),r.onRemoteMachineUpdated&&l.on("remote:machine_updated",r.onRemoteMachineUpdated),r.onNetworkDeviceUpdated&&l.on("network:device_updated",r.onNetworkDeviceUpdated),r.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",r.onNetworkDiscoveryCompleted),r.onNetworkAlert&&l.on("network:alert",r.onNetworkAlert),r.onNetworkProbeUpdated&&l.on("network:probe_updated",r.onNetworkProbeUpdated),r.onNetworkPrintUpdated&&l.on("network:print_updated",r.onNetworkPrintUpdated),r.onConnect&&l.on("connect",r.onConnect),r.onDisconnect&&l.on("disconnect",r.onDisconnect),l}function $e({size:e=15,strokeWidth:r=1.65,children:i,...l}){return s.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Fu({size:e=24}){return s.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Jf(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Du(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function pl(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Ms(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function al(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function id(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Bu(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Zf(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function w1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function Sm(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function S1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function jm(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function j1(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function ps(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function fl(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function Sl(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function k1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function N1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Ds(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function E1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function _1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function C1(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function km(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Nm(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function ad(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ll(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ko(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Un(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function hl(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Ei(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function zs(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function ld(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Em(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function $1(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function _m(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function fs(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function I1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function R1(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function A1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function T1(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Mv(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function P1(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function M1(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function zv(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function z1(e){return s.jsxs($e,{...e,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function eh(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function L1(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Fa(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Lv(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Ov(e){return s.jsx($e,{...e,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Fv(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Dv(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function th(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function O1(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M18 6L7 17l-5-5"}),s.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Bv(e){return s.jsxs($e,{...e,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),s.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Hv(e){return s.jsxs($e,{...e,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Uv(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M15 4v16"})]})}const F1=Mi`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,D1=N.div`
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
`,B1=N.section`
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
`,H1=N.header`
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
`,U1=N.div`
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
`,V1=N.div`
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
`,W1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,G1=N.div`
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
`,q1=N.svg`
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
`,Y1=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,cu=N.div`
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
`,K1=N.div`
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
`,Q1=N.main`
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
`,X1=N.header`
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
`,J1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,Z1=N.div`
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
`,ey=N.form`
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
`,ty=N.button`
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
`,ny=N.div`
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
`;const ry=N.footer`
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
`;function sy({onAuthenticated:e,sessionNotice:r=""}){const[i,l]=k.useState(""),[d,f]=k.useState(""),[m,y]=k.useState(!1),[b,O]=k.useState(!1),[A,B]=k.useState(""),[H,ne]=k.useState("checking"),oe=!1;k.useEffect(()=>{let V=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then($=>$.ok?$.json():Promise.reject(new Error("HTTP"))).then($=>{V&&ne(($==null?void 0:$.status)==="ok"?"ok":"down")}).catch(()=>{V&&ne("down")}),()=>{V=!1,E.abort()}},[]);async function J(V){V.preventDefault(),B("");const E=i.trim();if(!E||!d){B("Informe seu e-mail e senha para continuar.");return}O(!0);try{await e(E,d)}catch($){B(($==null?void 0:$.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{O(!1)}}const L=H==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:H==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(D1,{children:[s.jsxs(B1,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(H1,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(Fu,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(U1,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(V1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(W1,{children:[s.jsxs(G1,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(ad,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(q1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(Y1,{children:[s.jsxs(cu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ll,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(cu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ll,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(cu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ll,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(K1,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(Q1,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(X1,{children:[s.jsx(Fu,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(J1,{children:[s.jsxs(Z1,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(A||r)&&s.jsxs(ny,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(Ds,{size:16})}),s.jsx("span",{children:A||r})]}),s.jsxs(ey,{onSubmit:J,noValidate:!0,children:[s.jsxs(nh,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:V=>l(V.target.value),disabled:b,required:!0})})]}),s.jsxs(nh,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:V=>f(V.target.value),disabled:b,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>y(V=>!V),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:b,children:m?s.jsx(Nm,{size:17}):s.jsx(km,{size:17})})]})]}),s.jsx(ty,{type:"submit",disabled:b,children:b?"Validando credenciais...":"Entrar no painel"})]}),oe]}),s.jsxs(ry,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:L.color}}),s.jsx("span",{children:L.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const rh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],oy={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Sl},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Em},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:ld},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:$1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:ps},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:_m},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:fl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Sm},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:ps},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:zs}};function hi(e){const r=oy[e==null?void 0:e.code];return r||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:he((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:he((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:k1}}const iy=Mi`
  from { opacity: 0; }
  to { opacity: 1; }
`,ay=Mi`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,cd=Mi`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,ly={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function sh(e){const r=String(e||"2.3.0").trim(),i=r.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${r}`}function Da(e,r=80,i=92){return e>=i?de.colors.status.CRITICAL:e>=r?de.colors.status.WARNING:de.colors.textPrimary}function Ba(e,r=80,i=92,l=de.colors.brandPrimary){return e>=i?de.colors.status.CRITICAL:e>=r?de.colors.status.WARNING:l}const oh=N.aside`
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
`,ih=N.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,cy=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,uy=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,ah=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,lh=N.span`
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
`,dy=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,as=N.button`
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
`,ch=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,uh=N.div`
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
`,py=N.button`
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
`,fy=N.select`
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
`,hy=N.div`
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
`,my=N.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,uu=N.button`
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
`,gy=N.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,du=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,xy=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,Ha=N.div`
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
`,yy=N.div`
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
`,by=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,ls=N.div`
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
`,pu=N.button`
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
`,vy=N.div`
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
`,wy=N.button`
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
`,Sy=N.div`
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
`,jy=N.div`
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
`,ky=N.div`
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
`,Ny=N.div`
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
`,Ey=N.div`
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
`,_y=N.div`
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
`,Cy=N.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,dh=N.button`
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
`,$y=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,Iy=N.div`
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
`,Ry=N.div`
  display: flex;
  flex-direction: column;
`,Ay=N.button`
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
`,Ty=N.div`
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
`,Py=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,My=N.div`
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
`,zy=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,Ly=N.div`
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
`,Oy=N.form`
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
`,mi=N.div`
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
`,gi=N.div`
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
`,xi=N.div`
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
`,yi=N.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:r})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":r.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="warning"?r.colors.status.WARNING:r.colors.brandPrimary};
`,Fy=N.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,fu=N.li`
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
`,hu=N.div`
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
`,ph=N.div`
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
`,Dy=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,By=N.div`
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
`,Hy=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,Uy=N.label`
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
`,go=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="ok"||e==="brand"?r.colors.brandPrimary:r.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,xo=N.div`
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
`,rn=N.button`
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
`;function bi(e,r=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return r&&d>0?`${l}m ${d}s`:`${l} min`;const f=Math.floor(l/60),m=l%60;if(f<24)return m>0?`${f}h ${m}m`:`${f}h`;const y=Math.floor(f/24),b=f%24;return b>0?`${y}d ${b}h`:`${y} dia(s)`}function Vy(e){const r=he(e||"").trim();if(!r)return{structured:!1,items:[],message:""};const i=r.split("|").map(f=>f.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const f of i){const m=f.indexOf(":");m>0&&m<36&&m<f.length-1?l.push({label:f.slice(0,m).trim(),value:f.slice(m+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:r}:{structured:!1,items:[],message:r}}function fh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:de.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:de.colors.status.WARNING,bg:de.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:de.colors.status.NORMAL,bg:de.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Wy({telemetryHistory:e=[]}){const r=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:f}=k.useMemo(()=>{if(!r)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),y=400,b=36,O=(y-6)/Math.max(1,m.length-1),A=L=>m.map((V,E)=>{const $=Math.min(100,Math.max(0,Number(V[L]||0)));return{x:Number((E*O+2).toFixed(1)),y:Number((b-$/100*(b-8)-4).toFixed(1))}}),B=A("cpu_usage_pct"),H=A("ram_usage_pct"),ne=L=>L.map((V,E)=>`${E===0?"M":"L"}${V.x},${V.y}`).join(" "),oe=ne(B),J=`${oe} L${B[B.length-1].x},${b} L${B[0].x},${b} Z`;return{cpuPath:oe,cpuAreaPath:J,ramPath:ne(H),lastCpuPt:B[B.length-1]}},[r,e]);return s.jsxs(yy,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:de.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:de.colors.status.OFFLINE}})," RAM"]})]})]}),r?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&s.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function Ua(e){const r=String(e||"").replace(/\s+/g,"");return r?/^\d{9}$/.test(r)?`${r.slice(0,3)} ${r.slice(3,6)} ${r.slice(6)}`:r:"—"}function Gy({token:e=null,diagnostics:r,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:f,requestedTab:m=null,policySyncNonce:y=0,remoteSyncNonce:b=0,onManageMachinePolicies:O=null,onOpenRemoteSettings:A=null,onDispatchTask:B,onLoadPrinters:H,onRefreshTelemetryNow:ne,onUpdateMachineAgent:oe,onSendMessage:J,onUpdateLocation:L,onDeleteMachine:V,onFocusCamera:E}){var Dr,nt,It,ys,Ae,gn,Br,Nr,et,An;const[$,ie]=k.useState(null),[F,ae]=k.useState(null),[W,fe]=k.useState(null),[h,ke]=k.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[Re,xe]=k.useState(!1),[G,re]=k.useState(""),[ze,Be]=k.useState(!1),[_e,_]=k.useState(null),[R,Y]=k.useState(null),[v,z]=k.useState(null),[be,ce]=k.useState("ALL"),[ye,ue]=k.useState(!1),[Z,pe]=k.useState("DIAG"),[Ce,M]=k.useState(!1),[Ue,qe]=k.useState(null),[lt,_t]=k.useState(Date.now()),[De,ct]=k.useState(null),[on,Dt]=k.useState({open:!1,task:null}),[Bt,vt]=k.useState(!1),St=k.useRef(null),Ct=k.useRef(null),an=k.useRef(0),Jt=k.useRef(0);function hn(){Jt.current=an.current,Y(null)}k.useEffect(()=>{const P=setInterval(()=>_t(Date.now()),1e3);return()=>clearInterval(P)},[]);const ft=((Dr=r==null?void 0:r.machine)==null?void 0:Dr.id)||null;k.useEffect(()=>{if(!e||!ft){ae(null);return}let P=!1;return Fe.getMachineEffectivePolicy(e,ft).then(se=>{P||ae(se||null)}).catch(()=>{P||ae(null)}),()=>{P=!0}},[e,ft,y]),k.useEffect(()=>{if(!e||!ft){fe(null);return}let P=!1;return Fe.getMachineRemoteStatus(e,ft).then(se=>{P||(fe(se||null),se&&!se.active_session&&ke(ve=>ve.open&&ve.step==="ACTIVE"&&!ve.busy?(_({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ve))}).catch(()=>{P||fe(null)}),()=>{P=!0}},[e,ft,b]),k.useEffect(()=>{ke({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[ft]);async function mn(){if(!(!e||!ft))try{const P=await Fe.getMachineRemoteStatus(e,ft);fe(P||null)}catch{}}async function Zt(P){var se,ve;if(P&&P.preventDefault&&P.preventDefault(),!(!e||!ft)){ke(Le=>({...Le,busy:!0,error:""}));try{const Le=await Fe.startRemoteSession(e,ft,{reason:h.reason.trim()});if(ke(Ie=>({...Ie,open:!0,step:"ACTIVE",busy:!1,error:"",session:Le.session||null,connection:Le.connection||null,showPassword:!1,copiedPass:!1})),mn(),(se=Le==null?void 0:Le.connection)!=null&&se.launch_uri&&typeof window<"u"&&!((ve=window.navigator)!=null&&ve.webdriver))try{const Ie=document.createElement("iframe");Ie.style.display="none",Ie.src=Le.connection.launch_uri,document.body.appendChild(Ie),setTimeout(()=>{try{Ie.remove()}catch{}},2500)}catch{}}catch(Le){ke(Ie=>({...Ie,busy:!1,error:Le.message}))}}}async function Vt(P){if(!(!e||!P)){ke(se=>({...se,ending:!0,error:""}));try{await Fe.endRemoteSession(e,P),fe(se=>se&&{...se,active_session:null}),ke({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),_({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),mn()}catch(se){ke(ve=>({...ve,ending:!1,error:se.message}))}}}k.useEffect(()=>()=>{Ct.current&&clearTimeout(Ct.current)},[]);const $t=!!(R||De!=null&&De.open||on.open||Bt||h.open);k.useEffect(()=>{if(!$t)return;function P(se){se.key==="Escape"&&(R?hn():h.open?ke(ve=>({...ve,open:!1})):De!=null&&De.open?ct(null):on.open?Dt({open:!1,task:null}):Bt&&vt(!1))}return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[$t,R,De==null?void 0:De.open,on.open,Bt]),k.useEffect(()=>{Z==="CHAT"&&St.current&&(St.current.scrollTop=St.current.scrollHeight)},[l.length,Z]);const Pt=((nt=r==null?void 0:r.machine)==null?void 0:nt.id)||null;k.useEffect(()=>{M(!1),z(null)},[Pt]),k.useEffect(()=>{m!=null&&m.tab&&["DIAG","ACTIONS","CHAT"].includes(m.tab)&&(pe(m.tab),ue(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const Ze=((It=r==null?void 0:r.tasks)==null?void 0:It[0])||null;k.useEffect(()=>{if(!(!Ze||!R)&&(R.taskId===Ze.task_id||R.taskCode===Ze.task_code&&R.status==="RUNNING")&&Ze.output_summary){const P={...R,taskId:Ze.task_id,status:Ze.status||"COMPLETED",summary:he(Ze.output_summary),timestamp:new Date(Ze.completed_at||Ze.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Y(P),z(P),_({type:"ok",text:`${R.title}: ${he(Ze.output_summary)}`})}},[Ze==null?void 0:Ze.task_id,Ze==null?void 0:Ze.status,Ze==null?void 0:Ze.output_summary]);function Gn(P,se){var Le;const ve=String(se||"").trim();ve&&((Le=navigator==null?void 0:navigator.clipboard)!=null&&Le.writeText&&navigator.clipboard.writeText(ve).catch(()=>{}),qe(P),Ct.current&&clearTimeout(Ct.current),Ct.current=setTimeout(()=>qe(null),1800))}const ee=(r==null?void 0:r.machine)||null;if(!ee)return s.jsx(oh,{$collapsed:ye,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(ih,{style:{borderBottom:"none"},children:[s.jsx(ah,{children:"Aguardando agentes"}),s.jsx(ch,{children:"Nenhuma estação selecionada"}),s.jsx(uh,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:kn=[],telemetry:qn=[],telemetryHistory:Nn=[]}=r,Yn=qn.length>0?qn:Nn,ut=Yn[0]||null,q=Number(ee.cpu_usage_pct)>0?Number(ee.cpu_usage_pct):Number((ut==null?void 0:ut.cpu_usage_pct)||0),He=Number(ee.ram_usage_pct)>0?Number(ee.ram_usage_pct):Number((ut==null?void 0:ut.ram_usage_pct)||0),yt=Number(ee.disk_usage_pct)>0?Number(ee.disk_usage_pct):Number((ut==null?void 0:ut.disk_usage_pct)||0),Wt=Number(ee.temperature_c)>0?Number(ee.temperature_c):Number((ut==null?void 0:ut.temperature_c)||0),hs=de.colors.status[ee.health_status]||de.colors.status.NORMAL,ms=de.colors.statusBg[ee.health_status]||"rgba(30, 36, 32, 0.06)",En=Math.max(0,Number(ee.idle_seconds||0)),_n=ee.health_status==="OFFLINE",Cn=ee.last_seen_at?Math.max(0,Math.floor((lt-new Date(ee.last_seen_at).getTime())/1e3)):0,$n=ee.last_seen_at?Math.max(0,Math.floor((lt-new Date(ee.last_seen_at).getTime())/1e3)):0,In=!_n&&En>0?En+Math.min($n,3):En,gs=ed(ee.agent_version,"2.3.0"),ur=bi(ee.uptime_seconds||0,!1),Kn=_n?Cn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${bi(Cn)}`}:{badge:"Offline",alertIcon:!1,color:de.colors.status.OFFLINE,bg:de.colors.bgSurfaceSubtle,headline:`Desligado há ${bi(Cn)}`}:In>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${bi(In)}`}:gs?{badge:sh(ee.agent_version||"2.2.0"),alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:In<180?{badge:`Ligado ${ur}`,alertIcon:!1,color:de.colors.status.NORMAL,bg:de.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${ur}`,alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${bi(In)}`};async function jr(){xe(!0),_(null);try{const P=await ne(ee.id);_({type:"ok",text:P.message||"Telemetria atualizada em tempo real."})}catch(P){_({type:"err",text:`Falha na coleta: ${P.message}`})}finally{xe(!1)}}async function Rn(P){if(P.preventDefault(),!(!G.trim()||!J)){Be(!0);try{await J(ee.id,G.trim()),_({type:"ok",text:`Mensagem enviada para ${ee.hostname}.`}),re("")}catch(se){_({type:"err",text:`Falha ao enviar mensagem: ${se.message}`})}finally{Be(!1)}}}async function kr(P){const se=P.target.value;if(!se||!L)return;const[ve,Le]=se.split(":").map(Number);if(!(!ve||!Le))try{await L(ee.id,{unitId:ve,sectorId:Le}),M(!1),_({type:"ok",text:"Localização da estação atualizada."})}catch(Ie){_({type:"err",text:`Erro ao mover estação: ${Ie.message}`})}}async function Qn(P){if(P.code==="INSTALL_APPROVED_PRINTER"){Po(P);return}if(P.code==="REBOOT_WORKSTATION"){Dt({open:!0,task:P});return}await dr(P)}async function dr(P,se={}){var xn,Xe;const Le=hi(P).label||he(P.title),Ie=++an.current,jt=tt=>{z(tt),Jt.current!==Ie&&Y(tt)};ie(P.code),_({type:"busy",text:`Executando "${Le}" em ${ee.hostname}...`});const ht={taskId:null,taskCode:P.code,title:Le,status:"RUNNING",summary:`Enviando "${Le}" para o Agente Windows (${ee.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:se};Y(ht),z(ht);try{if(P.code==="SYNC_TELEMETRY_NOW"&&ne){const Tn=await ne(ee.id),Gt=`Estação: ${ee.hostname} | IPv4: ${ee.ip_address} | CPU: ${q.toFixed(1)}% | RAM: ${He.toFixed(1)}% | Disco: ${yt.toFixed(1)}% | Temperatura: ${Wt>0?`${Wt.toFixed(1)}°C`:"N/D"}`;_({type:"ok",text:Tn.message||Gt}),jt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:P.code,title:Le,status:"COMPLETED",summary:Gt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:se});return}if(P.code==="UPDATE_AGENT"&&oe){const Gt=(await oe(ee.id)).message||"Atualização OTA silenciosa despachada para o computador.";_({type:"ok",text:`${Le}: ${Gt}`}),jt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:P.code,title:Le,status:"COMPLETED",summary:Gt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:se});return}const tt=await B({machineId:ee.id,taskCode:P.code,parameters:se}),yn=((xn=tt==null?void 0:tt.task)==null?void 0:xn.status)||"DISPATCHED",pr=yn==="DISPATCHED"||yn==="PENDING";_({type:pr?"busy":yn==="FAILED"?"err":"ok",text:pr?`Ordem enfileirada para ${ee.hostname} (aguardando execução real do agente).`:`Retorno de ${ee.hostname}: ${he(((Xe=tt==null?void 0:tt.task)==null?void 0:Xe.output_summary)||yn)}`}),tt!=null&&tt.task&&jt({taskId:tt.task.task_id,taskCode:tt.task.task_code,title:Le,status:yn,summary:he(tt.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(tt.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:se})}catch(tt){_({type:"err",text:`Falha: ${tt.message}`}),jt({taskId:null,taskCode:P.code,title:Le,status:"FAILED",summary:`Erro ao despachar comando: ${tt.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:se})}finally{ie(null)}}async function Po(P){ct({open:!0,task:P,loading:!0,printers:[],selectedId:null,error:null});try{const se=H?await H(ee.unit_id,ee.id):[];ct(ve=>{var Le;return ve&&{...ve,loading:!1,printers:se,selectedId:((Le=se[0])==null?void 0:Le.id)??null,error:se.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(se){const ve=String((se==null?void 0:se.message)||""),Le=/Rota n[ãa]o encontrada|404/i.test(ve);ct(Ie=>Ie&&{...Ie,loading:!1,error:Le?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ve}`})}}async function Fr(){if(!De)return;const P=De.printers.find(ve=>ve.id===De.selectedId);if(!P)return;const se=De.task;ct(null),await dr(se,{printer_ip:P.ip_address,printer_name:P.name})}async function en(){const P=on.task;Dt({open:!1,task:null}),P&&await dr(P)}const xs=i.length>0&&!!L&&(f==null?void 0:f.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(oh,{$collapsed:ye,"aria-label":"Painel inspetor do computador",children:[s.jsxs(ih,{children:[s.jsxs(cy,{children:[s.jsxs(uy,{children:[s.jsxs(ah,{children:["#",ee.id," · ",sh(ee.agent_version)]}),s.jsxs(lh,{$color:hs,$bgColor:ms,children:[s.jsx("span",{className:"dot"}),ly[ee.health_status]||ee.health_status]})]}),s.jsxs(dy,{children:[s.jsx(as,{type:"button",onClick:E,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(j1,{size:15})}),s.jsx(as,{type:"button",onClick:()=>ue(P=>!P),title:ye?"Expandir painel":"Recolher painel","aria-label":ye?"Expandir painel":"Recolher painel",children:ye?s.jsx(id,{size:15}):s.jsx(Bu,{size:15})}),V&&(f==null?void 0:f.role)!=="VIEWER"&&s.jsx(as,{type:"button",$danger:!0,onClick:()=>vt(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(pl,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(ch,{children:he(ee.hostname)}),s.jsxs(uh,{children:[s.jsxs("span",{className:"loc-text",title:`${he(ee.unit_name)} · ${he(ee.sector_name)}`,children:[he(ee.unit_name)," · ",he(ee.sector_name)]}),xs&&!ye&&s.jsxs(py,{type:"button",$open:Ce,onClick:()=>M(P=>!P),"aria-expanded":Ce,title:"Mover estação para outra unidade ou setor",children:[s.jsx(hl,{size:11}),s.jsx("span",{children:Ce?"Fechar":"Mover"})]})]})]}),Ce&&xs&&!ye&&s.jsx(fy,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${ee.unit_id}:${ee.sector_id}`,onChange:kr,children:i.map(P=>(P.sectors||[]).map(se=>s.jsxs("option",{value:`${P.id}:${se.id}`,children:[he(P.name)," — ",he(se.name)]},`${P.id}:${se.id}`)))}),s.jsxs(hy,{$bg:Kn.bg,$color:Kn.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:Kn.headline})]}),s.jsxs("span",{className:"act-right",children:[Kn.alertIcon&&s.jsx(Ds,{size:12}),s.jsx("span",{children:Kn.badge})]})]})]}),!ye&&s.jsxs(my,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(uu,{type:"button",role:"tab","aria-selected":Z==="DIAG",$active:Z==="DIAG",onClick:()=>pe("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(uu,{type:"button",role:"tab","aria-selected":Z==="ACTIONS",$active:Z==="ACTIONS",onClick:()=>pe("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:d.length})]}),J&&s.jsxs(uu,{type:"button",role:"tab","aria-selected":Z==="CHAT",$active:Z==="CHAT",$highlight:l.length>0,onClick:()=>pe("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:l.length})]})]}),s.jsxs(gy,{ref:Z==="CHAT"?St:null,children:[(ye||Z==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(xy,{children:[s.jsxs(Ha,{$tone:Da(q,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[q.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,q)}%`,background:Ba(q,80,92)}})})]}),s.jsxs(Ha,{$tone:Da(He,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[He.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,He)}%`,background:Ba(He,80,92,de.colors.brandPrimaryLight)}})})]}),s.jsxs(Ha,{$tone:Da(yt,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[yt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,yt)}%`,background:Ba(yt,82,92,de.colors.status.OFFLINE)}})})]}),s.jsxs(Ha,{$tone:Wt>0?Da(Wt,75,85):de.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:Wt>0?`${Wt.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Wt>0?Math.min(100,Wt/95*100):0}%`,background:Ba(Wt,75,85,de.colors.brandPrimaryLight)}})})]})]}),_n&&s.jsxs(vy,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",ee.last_seen_at?new Date(ee.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!ye&&s.jsxs(s.Fragment,{children:[s.jsx(Wy,{telemetryHistory:Yn}),s.jsxs(by,{children:[s.jsxs(ls,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(pu,{type:"button",$copied:Ue==="ip",onClick:()=>Gn("ip",ee.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:ee.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:Ue==="ip"?s.jsx(Un,{size:13}):s.jsx(ko,{size:12})})]})})]}),s.jsxs(ls,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:ee.mac_address?s.jsxs(pu,{type:"button",$copied:Ue==="mac",onClick:()=>Gn("mac",ee.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:ee.mac_address}),s.jsx("span",{className:"copy-ico",children:Ue==="mac"?s.jsx(Un,{size:13}):s.jsx(ko,{size:12})})]}):s.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),s.jsxs(ls,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:ee.spooler_running?de.colors.status.NORMAL:de.colors.status.CRITICAL},children:[s.jsx(ps,{size:13}),s.jsx("span",{children:ee.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(ls,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[he(ee.manufacturer||"N/D")," ",he(ee.model||"")]})]}),s.jsxs(ls,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:ee.serial_number?s.jsxs(pu,{type:"button",$copied:Ue==="serial",onClick:()=>Gn("serial",ee.serial_number),title:`Copiar serial (confiança ${ee.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:ee.serial_number}),s.jsx("span",{style:{color:de.colors.textMuted,fontSize:"0.68rem"},children:ee.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:Ue==="serial"?s.jsx(Un,{size:13}):s.jsx(ko,{size:12})})]}):s.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),s.jsxs(ls,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:he(ee.cpu_model||ee.processor||"Não informado")})]}),s.jsxs(ls,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(ee.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",ee.disk_total_gb||0," GB ",ee.disk_type||"N/D"]})]}),s.jsxs(ls,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:he(ee.os_version||"Windows")})]})]})]})]}),!ye&&Z==="ACTIONS"&&(()=>{var Tn,Gt,Xn,Pn,bs,Hs;const P=rh.map(dt=>({...dt,items:d.filter(Mt=>hi(Mt).group===dt.id)})).filter(dt=>dt.items.length>0&&(be==="ALL"||be===dt.id)),se=((Tn=F==null?void 0:F.sync)==null?void 0:Tn.status)||"NONE",ve=se==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:se==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:se==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Le=((Gt=F==null?void 0:F.blocked_domains)==null?void 0:Gt.length)||0,Ie=((Xn=F==null?void 0:F.blocked_apps)==null?void 0:Xn.length)||0,jt=((Pn=F==null?void 0:F.allowed_domains)==null?void 0:Pn.length)||0,ht=(f==null?void 0:f.role)==="ADMIN_N2"&&!!O,xn=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",Xe=(W==null?void 0:W.active_session)||null,tt=!!(W!=null&&W.can_connect),yn=!!(W!=null&&W.config_enabled),pr=Xe?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:yn?W!=null&&W.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:tt?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return s.jsxs(s.Fragment,{children:[W&&s.jsxs(jy,{$active:!!Xe,"data-machine-remote-card":"true",children:[s.jsxs("div",{className:"ra-top",children:[s.jsxs("span",{className:"ra-title",children:[s.jsx(Fa,{size:13}),s.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),s.jsx("span",{className:"ra-pill","data-machine-remote-state":Xe?"ACTIVE":yn?tt?"READY":W.last_error?"ERROR":"PENDING":"DISABLED",style:{background:pr.bg,color:pr.color},children:pr.label})]}),s.jsx("div",{className:"ra-meta",children:tt?s.jsxs(s.Fragment,{children:[s.jsxs("span",{children:["ID:"," ",s.jsx("span",{className:"ra-id",children:Ua(W.rustdesk_id)}),W.rustdesk_version?` · v${W.rustdesk_version}`:""]}),s.jsx("span",{children:"Cofre AES-256-GCM"})]}):yn?s.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):s.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),W.last_error&&s.jsx("div",{className:"ra-error",children:he(W.last_error)}),Xe&&s.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",s.jsx("strong",{children:he(Xe.user_name||"TI")}),Xe.reason?` · ${he(Xe.reason)}`:""]}),s.jsx("div",{className:"ra-actions",children:xn?s.jsxs(s.Fragment,{children:[tt?s.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>ke({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[s.jsx(Fa,{size:13}),s.jsx("span",{children:"Acesso Remoto"})]}):A&&s.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:de.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>A(),children:"Configurar Acesso Remoto"}),Xe&&s.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:h.ending,onClick:()=>Vt(Xe.session_uuid),children:[s.jsx(zs,{size:12}),s.jsx("span",{children:h.ending?"Encerrando...":"Encerrar sessão"})]})]}):s.jsx("span",{style:{fontSize:"0.69rem",color:de.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),F&&s.jsxs(Sy,{"data-machine-policy-card":"true",children:[s.jsxs("div",{className:"ps-top",children:[s.jsxs("span",{className:"ps-title",children:[Le+Ie>0?s.jsx(M1,{size:13}):s.jsx(ad,{size:13}),s.jsx("span",{children:"Bloqueios nesta estação"})]}),s.jsx("span",{className:"ps-pill","data-machine-policy-sync":se,style:{background:ve.bg,color:ve.color},children:ve.label})]}),s.jsx("div",{className:"ps-counts",children:Le+Ie>0?s.jsxs(s.Fragment,{children:[s.jsx("strong",{children:Le})," ",Le===1?"site bloqueado":"sites bloqueados"," ·"," ",s.jsx("strong",{children:Ie})," ",Ie===1?"programa bloqueado":"programas bloqueados",jt>0?` · ${jt} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),se==="ERROR"&&((bs=F.sync)==null?void 0:bs.last_error)&&s.jsx("div",{className:"ps-error",children:he(F.sync.last_error)}),((Hs=F.sync)==null?void 0:Hs.last_blocked_event)&&s.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",he(F.sync.last_blocked_event)]}),s.jsxs("div",{className:"ps-foot",children:[s.jsx("span",{children:(F.matched_policies||[]).length>0?`Regras: ${F.matched_policies.map(dt=>he(dt.name)).slice(0,2).join(", ")}${F.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),ht&&s.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>O(ee),children:"Gerenciar bloqueios"})]})]}),s.jsxs(_y,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(Cy,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(dh,{type:"button",$active:be==="ALL",onClick:()=>ce("ALL"),children:["Todas (",d.length,")"]}),rh.map(dt=>s.jsx(dh,{type:"button",$active:be===dt.id,onClick:()=>ce(dt.id),children:dt.id==="SYSTEM"?"Sistema":dt.label},dt.id))]}),P.map(dt=>s.jsxs($y,{children:[s.jsxs(Iy,{children:[s.jsx("span",{children:dt.label}),s.jsx("span",{className:"grp-count",children:dt.items.length})]}),s.jsx(Ry,{children:dt.items.map(Mt=>{const Hr=Mt.permittedForCurrentUser,Mn=$===Mt.code,fr=hi(Mt),vs=fr.Icon,Ye=Mt.riskLevel==="MEDIUM"||Mt.riskLevel==="HIGH";return s.jsxs(Ay,{type:"button",$risk:Mt.riskLevel,disabled:!Hr||Mn,onClick:()=>Qn(Mt),title:he(Mt.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(vs,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:fr.label}),s.jsx("span",{className:"act-sub",children:fr.subtitle})]}),s.jsx("span",{className:"act-trail",children:Hr?Mn?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[Ye&&s.jsx("span",{className:"act-risk-pill",children:Cx[Mt.riskLevel]||Mt.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(Bu,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},Mt.code)})})]},dt.id))]})})(),!ye&&Z==="CHAT"&&J&&s.jsx(Py,{children:l.length===0?s.jsxs(My,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(P=>{const se=P.direction==="SERVER_TO_CLIENT",ve=P.created_at?new Date(P.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(zy,{$fromTi:se,children:s.jsxs(Ly,{$fromTi:se,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:he(P.sender)}),ve&&s.jsx("span",{className:"cb-time",children:ve})]}),s.jsx("div",{children:he(P.message)}),se&&s.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(P.delivered_to_agent)?s.jsxs(s.Fragment,{children:[s.jsx(O1,{size:11}),s.jsx("span",{children:"Entregue no PC"})]}):s.jsxs(s.Fragment,{children:[s.jsx(fs,{size:10}),s.jsx("span",{children:"Na fila do agente"})]})})]})},P.id)})})]}),!ye&&Z==="DIAG"&&s.jsx(du,{children:s.jsxs(wy,{type:"button",onClick:jr,disabled:Re,children:[s.jsx(fl,{size:14}),s.jsx("span",{children:Re?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!ye&&Z==="ACTIONS"&&(()=>{const P=kn[0]||null,se=v||(P?{taskId:P.task_id,taskCode:P.task_code,title:hi({code:P.task_code,title:P.task_code}).label,status:P.status||"COMPLETED",summary:he(P.output_summary||"Execução registrada no histórico."),timestamp:new Date(P.completed_at||P.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Ie=>Ie.code===P.task_code)||null}:null),ve=se?fh(se.status):null,Le=se&&(se.status==="RUNNING"||se.status==="DISPATCHED"||se.status==="PENDING");return s.jsx(du,{children:s.jsxs(Ty,{$tone:ve?ve.color:de.colors.textMuted,$pulsing:!!Le,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:se?`Última ação: ${se.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:se?`${ve.label} · ${se.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),se&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>Y(se),children:"Ver retorno"})]})})})(),!ye&&Z==="CHAT"&&J&&s.jsx(du,{children:(f==null?void 0:f.role)!=="VIEWER"?s.jsxs(Oy,{onSubmit:Rn,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:G,onChange:P=>re(P.target.value)}),s.jsxs("button",{type:"submit",disabled:ze||!G.trim(),children:[s.jsx(N1,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:de.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(De==null?void 0:De.open)&&s.jsx(mi,{onClick:()=>ct(null),children:s.jsxs(gi,{onClick:P=>P.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:"brand",children:s.jsx(ps,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:he(ee.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:ee.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(as,{type:"button",onClick:()=>ct(null),"aria-label":"Fechar",children:s.jsx(Ms,{size:15})})})]}),De.loading&&s.jsxs(ph,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(fs,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),De.error&&s.jsx(go,{$tone:"danger",children:De.error}),!De.loading&&De.printers.length>0&&s.jsx(Hy,{children:De.printers.map(P=>{const se=P.id===De.selectedId;return s.jsxs(Uy,{$selected:se,$source:P.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:se,onChange:()=>ct(ve=>ve&&{...ve,selectedId:P.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(ps,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:P.name}),s.jsx("span",{className:"pr-tag",children:P.source==="NETWORK"?"Rede":P.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[P.ip_address,P.model?` · ${P.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:se&&s.jsx(Un,{size:11,strokeWidth:2.4})})]},P.id)})}),s.jsxs(xo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(rn,{type:"button",onClick:()=>ct(null),children:"Cancelar"}),s.jsx(rn,{type:"button",$variant:"primary",disabled:!De.selectedId,onClick:Fr,children:"Instalar impressora"})]})]})]})}),on.open&&s.jsx(mi,{onClick:()=>Dt({open:!1,task:null}),children:s.jsxs(gi,{onClick:P=>P.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:"danger",children:s.jsx(zs,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(as,{type:"button",onClick:()=>Dt({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(Ms,{size:15})})})]}),s.jsxs(hu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:he(ee.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:ee.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(go,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(xo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(rn,{type:"button",onClick:()=>Dt({open:!1,task:null}),children:"Cancelar"}),s.jsxs(rn,{type:"button",$variant:"danger",onClick:en,children:[s.jsx(zs,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),R&&(()=>{const se=hi({code:R.taskCode,title:R.title}).Icon,ve=fh(R.status),Le=Vy(R.summary),Ie=R.status==="RUNNING"||R.status==="DISPATCHED"||R.status==="PENDING",jt=R.status==="FAILED"||R.status==="EXPIRED",ht=jt?"error":Ie?"active":"done",xn=jt?"error":Ie?"pending":"done";return s.jsx(mi,{onClick:hn,children:s.jsxs(gi,{onClick:Xe=>Xe.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${R.title}`,children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:ve.tone==="danger"?"danger":ve.tone==="warning"?"warning":"brand",children:s.jsx(se,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:R.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:he(ee.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:ee.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:R.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(lh,{$color:ve.color,$bgColor:ve.bg,children:[s.jsx("span",{className:"dot"}),ve.label]}),s.jsx(as,{type:"button",onClick:hn,"aria-label":"Fechar",children:s.jsx(Ms,{size:15})})]})]}),s.jsxs(Fy,{"aria-label":"Etapas da execução remota",children:[s.jsxs(fu,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Un,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(fu,{$state:ht,children:[s.jsx("span",{className:"st-mark",children:ht==="done"?s.jsx(Un,{size:10,strokeWidth:2.5}):ht==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:ht==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(fu,{$state:xn,children:[s.jsx("span",{className:"st-mark",children:xn==="done"?s.jsx(Un,{size:10,strokeWidth:2.5}):xn==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:xn==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Le.structured?s.jsx(Dy,{children:Le.items.map((Xe,tt)=>s.jsxs(By,{children:[s.jsx("dt",{children:Xe.label}),s.jsx("dd",{children:Xe.value})]},tt))}):s.jsxs(ph,{$tone:ve.tone==="danger"?"danger":ve.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:jt?s.jsx(Ds,{size:16}):Ie?s.jsx(fs,{size:16}):s.jsx(Un,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:ve.lead}),s.jsx("span",{className:"on-msg",children:Le.message})]})]}),s.jsxs(xo,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(rn,{type:"button",$variant:"ghost",$copied:Ue==="report",onClick:()=>Gn("report",Le.message),title:"Copiar saída completa da tarefa",children:[Ue==="report"?s.jsx(Un,{size:13}):s.jsx(ko,{size:13}),s.jsx("span",{children:Ue==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[R.taskRef&&!Ie&&s.jsxs(rn,{type:"button",onClick:()=>dr(R.taskRef,R.paramsRef||{}),children:[s.jsx(fl,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(rn,{type:"button",$variant:"primary",onClick:hn,children:"Fechar"})]})]})]})})})(),Bt&&s.jsx(mi,{onClick:()=>vt(!1),children:s.jsxs(gi,{onClick:P=>P.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:"danger",children:s.jsx(pl,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(as,{type:"button",onClick:()=>vt(!1),"aria-label":"Fechar",children:s.jsx(Ms,{size:15})})})]}),s.jsxs(hu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:he(ee.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:ee.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:he(ee.sector_name||"N/D")})]})]}),s.jsx(go,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(xo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(rn,{type:"button",onClick:()=>vt(!1),children:"Cancelar"}),s.jsx(rn,{type:"button",$variant:"danger",onClick:async()=>{vt(!1),V&&await V(ee.id)},children:"Confirmar remoção"})]})]})]})}),h.open&&s.jsx(mi,{onClick:()=>!h.busy&&!h.ending&&ke(P=>({...P,open:!1})),children:s.jsxs(gi,{onClick:P=>P.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:"brand",children:s.jsx(Fa,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:h.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:he(ee.hostname)}),s.jsx("span",{children:"·"}),s.jsxs("span",{className:"m-mono",children:["ID ",Ua(((ys=h.connection)==null?void 0:ys.rustdesk_id)||(W==null?void 0:W.rustdesk_id))]})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(as,{type:"button",onClick:()=>ke(P=>({...P,open:!1})),"aria-label":"Fechar",children:s.jsx(Ms,{size:15})})})]}),h.error&&s.jsx(go,{$tone:"danger",children:h.error}),h.step==="CONFIRM"?s.jsxs("form",{onSubmit:Zt,style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs(hu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:he(ee.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"RustDesk ID"}),s.jsx("span",{className:"ts-v",children:Ua(W==null?void 0:W.rustdesk_id)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Servidor"}),s.jsx("span",{className:"ts-v",children:(W==null?void 0:W.server_host)||"Self-Hosted"})]})]}),s.jsxs(ky,{children:[s.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),s.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:h.reason,onChange:P=>ke(se=>({...se,reason:P.target.value}))})]}),s.jsx(go,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),s.jsxs(xo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(rn,{type:"button",disabled:h.busy,onClick:()=>ke(P=>({...P,open:!1})),children:"Cancelar"}),s.jsx(rn,{type:"submit",$variant:"primary",disabled:h.busy,"data-remote-confirm-connect":"true",children:h.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsx(go,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),s.jsxs(Ey,{children:[s.jsxs("a",{className:"ra-launch-primary",href:((Ae=h.connection)==null?void 0:Ae.launch_uri)||"#","data-remote-launch-uri":((gn=h.connection)==null?void 0:gn.launch_uri)||"",children:[s.jsx(Fa,{size:14}),s.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),s.jsx("a",{className:"ra-launch-secondary",href:((Br=h.connection)==null?void 0:Br.fallback_uri)||"#",children:s.jsx("span",{children:"Abrir rustdesk://"})})]}),s.jsxs(Ny,{children:[s.jsxs("div",{className:"rc-row",children:[s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"ID da estação"}),s.jsx("div",{className:"rc-v",children:Ua((Nr=h.connection)==null?void 0:Nr.rustdesk_id)})]}),s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"Servidor institucional"}),s.jsx("div",{className:"rc-v",children:((et=h.connection)==null?void 0:et.server_host)||"—"})]})]}),s.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[s.jsxs("div",{children:[s.jsxs("div",{className:"rc-k",children:[s.jsx(P1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),s.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:h.showPassword?((An=h.connection)==null?void 0:An.session_password)||"—":"••••••••••••••••••••"})]}),s.jsxs("div",{className:"rc-btns",children:[s.jsxs(rn,{type:"button",onClick:()=>ke(P=>({...P,showPassword:!P.showPassword})),children:[h.showPassword?s.jsx(Nm,{size:13}):s.jsx(km,{size:13}),s.jsx("span",{children:h.showPassword?"Ocultar":"Mostrar"})]}),s.jsxs(rn,{type:"button",$copied:h.copiedPass,onClick:()=>{var P,se;(P=h.connection)!=null&&P.session_password&&((se=navigator.clipboard)==null||se.writeText(h.connection.session_password).catch(()=>{}),ke(ve=>({...ve,copiedPass:!0})),setTimeout(()=>ke(ve=>({...ve,copiedPass:!1})),1800))},children:[h.copiedPass?s.jsx(Un,{size:13}):s.jsx(ko,{size:13}),s.jsx("span",{children:h.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),s.jsxs(xo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(rn,{type:"button",disabled:h.ending,onClick:()=>ke(P=>({...P,open:!1})),children:"Manter aberta"}),s.jsxs(rn,{type:"button",$variant:"danger",disabled:h.ending,"data-remote-end-session":"true",onClick:()=>{var P;return Vt((P=h.session)==null?void 0:P.session_uuid)},children:[s.jsx(zs,{size:13}),s.jsx("span",{children:h.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const hh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},mh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},gh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function qy(e,r=15){switch(e){case"PRINTER":return s.jsx(ps,{size:r});case"SWITCH":return s.jsx(ld,{size:r});case"ROUTER":case"ACCESS_POINT":return s.jsx(Em,{size:r});case"UPS":return s.jsx(zs,{size:r});default:return s.jsx(Sl,{size:r})}}function Yy(e){if(e==null||Number.isNaN(Number(e)))return"—";const r=Math.max(0,Math.floor(Number(e))),i=Math.floor(r/86400),l=Math.floor(r%86400/3600),d=Math.floor(r%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const Ky=N.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Qy=N.aside`
  width: min(470px, 96vw);
  height: 100vh;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  box-shadow: -8px 0 28px rgba(15, 23, 42, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: ${({theme:e})=>e.colors.textPrimary};
`,Xy=N.div`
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
`,Jy=N.button`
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
`,Zy=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,xh=N.span`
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
`,eb=N.button`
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
`,tb=N.div`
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
`,Mr=N.section`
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
`,yh=N.div`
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
`,nb=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,rb=N.div`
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
`,sb=N.div`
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
`,ob=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,zr=N.button`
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
`,Va=N.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,ib=N.div`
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
`,bh=N.div`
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
`,ab=N.div`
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
`,lb=N.div`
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
`,cb=N.table`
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
`,ub=N.div`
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
`;function db({token:e,deviceId:r,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:f,onDeletedDevice:m,onUpdatedDevice:y,onOpenUnitInMap:b,onOpenProbeMachine:O}){var ce,ye,ue,Z,pe,Ce;const[A,B]=k.useState(null),[H,ne]=k.useState(30),[oe,J]=k.useState(!0),[L,V]=k.useState(!1),[E,$]=k.useState(!1),[ie,F]=k.useState(null),ae=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",W=(i==null?void 0:i.role)==="ADMIN_N2",fe=k.useCallback(async()=>{if(!(!e||!r))try{const M=await Fe.getNetworkDeviceDetail(e,r,H);B(M)}catch(M){F({tone:"danger",text:M.message||"Falha ao carregar ativo de rede."})}finally{J(!1)}},[e,r,H]);if(k.useEffect(()=>{J(!0),F(null),fe()},[fe,l]),!r)return null;const h=(A==null?void 0:A.device)||null,ke=(A==null?void 0:A.snapshots)||[],Re=(A==null?void 0:A.alerts)||[],xe=(A==null?void 0:A.unit_probe)||null,G=(A==null?void 0:A.print_audit)||null,re=(h==null?void 0:h.metrics)||{},ze=hh[h==null?void 0:h.device_type]||hh.OTHER,Be=h!=null&&h.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:mh[h==null?void 0:h.health_status]||mh.UNKNOWN,_e=()=>{var Ue;const M=(h==null?void 0:h.ip_address)||(h==null?void 0:h.hostname);M&&((Ue=navigator.clipboard)==null||Ue.writeText(M).catch(()=>{}),$(!0),setTimeout(()=>$(!1),1800))},_=async()=>{var M;if(!(!h||L)){V(!0),F(null);try{const Ue=await Fe.probeNetworkDeviceNow(e,h.id);F({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((M=Ue.probe_machine)==null?void 0:M.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Ue){F({tone:"danger",text:Ue.message})}finally{V(!1)}}},R=async()=>{if(!(!h||L)){V(!0),F(null);try{const M=!h.maintenance_mode,Ue=await Fe.updateNetworkDevice(e,h.id,{maintenance_mode:M});F({tone:"ok",text:M?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),y==null||y(Ue.device),await fe()}catch(M){F({tone:"danger",text:M.message})}finally{V(!1)}}},Y=async M=>{try{await Fe.acknowledgeNetworkAlert(e,M),await fe()}catch(Ue){F({tone:"danger",text:Ue.message})}},v=async(M,Ue)=>{if(!(!ae||L||!M)){V(!0),F(null);try{await Fe.dispatchAuthorizedTask(e,{machineId:M,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(h==null?void 0:h.name)||(h==null?void 0:h.ip_address)})`}),F({tone:"ok",text:`Reinício do Spooler enviado para ${Ue||"a estação"}. A fila deve normalizar em instantes.`})}catch(qe){F({tone:"danger",text:qe.message||"Falha ao reiniciar spooler."})}finally{V(!1)}}},z=async()=>{if(!(!h||!W||L)&&window.confirm(`Remover "${h.name}" (${h.ip_address||h.hostname||"sem IP"}) do monitoramento?`)){V(!0);try{await Fe.deleteNetworkDevice(e,h.id),m==null||m(h.id),d==null||d()}catch(M){F({tone:"danger",text:M.message}),V(!1)}}},be=Math.max(20,...ke.map(M=>M.latency_ms!==null&&M.latency_ms!==void 0?Number(M.latency_ms):0));return s.jsx(Ky,{onClick:d,"data-network-drawer":"true",children:s.jsxs(Qy,{onClick:M=>M.stopPropagation(),children:[s.jsxs(Xy,{children:[s.jsxs("div",{className:"title-wrap",children:[s.jsxs("span",{className:"eyebrow",children:[qy(h==null?void 0:h.device_type,13),ze.label,h!=null&&h.unit_name?` · ${h.unit_name}`:""]}),s.jsx("h2",{children:(h==null?void 0:h.name)||(oe?"Carregando ativo...":"Ativo de Rede")}),h&&s.jsxs("div",{className:"sub-meta",children:[s.jsxs(xh,{$bg:Be.bg,$fg:Be.fg,$dot:Be.dot,children:[s.jsx("span",{className:"dot"}),Be.label]}),s.jsxs(eb,{type:"button",onClick:_e,title:h.ip_address?"Copiar endereço IP":"Copiar hostname",children:[h.ip_address||h.hostname||"Aguardando DHCP",E?s.jsx(Un,{size:12}):s.jsx(ko,{size:12})]}),h.hostname&&h.ip_address&&s.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:h.hostname}),h.sector_name&&s.jsx("span",{children:h.sector_name})]})]}),s.jsx(Jy,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:s.jsx(Ms,{size:16})})]}),s.jsxs(Zy,{children:[oe&&!h&&s.jsx(Va,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ie&&s.jsx(Va,{$tone:ie.tone,children:ie.text}),h&&s.jsxs(s.Fragment,{children:[h.status_reason&&h.health_status!=="ONLINE"&&s.jsxs(Va,{$tone:h.health_status==="OFFLINE"||h.health_status==="CRITICAL"?"danger":"warn",children:[s.jsx("strong",{children:"Diagnóstico:"})," ",h.status_reason]}),s.jsxs(tb,{children:[s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Latência"}),s.jsx("span",{className:"val",children:h.latency_ms!==null&&h.latency_ms!==void 0?`${h.latency_ms} ms`:"—"})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Perda"}),s.jsx("span",{className:"val",children:h.packet_loss_pct!==null&&h.packet_loss_pct!==void 0?`${h.packet_loss_pct}%`:"—"})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Uptime"}),s.jsx("span",{className:"val",children:Yy(h.uptime_seconds)})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"SNMP"}),s.jsx("span",{className:"val",children:re.snmp_ok?"Ativo":re.ipp_ok?"IPP":"ICMP/TCP"})]})]}),s.jsxs(Mr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(ad,{size:14})," Ações operacionais"]}),(xe==null?void 0:xe.elected_machine)&&s.jsxs("span",{className:"sec-sub",children:["Sonda: ",s.jsx("strong",{children:xe.elected_machine.hostname}),xe.failover_active?" (failover)":""]})]}),s.jsxs(ob,{children:[ae&&s.jsxs(zr,{type:"button",$variant:"primary",onClick:_,disabled:L,children:[s.jsx(fl,{size:14})," Testar agora"]}),(xe==null?void 0:xe.elected_machine)&&O&&s.jsxs(zr,{type:"button",onClick:()=>O(xe.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[s.jsx(ll,{size:14}),xe.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),h.management_url&&s.jsx(zr,{type:"button",onClick:()=>window.open(h.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),h.sector_id&&b&&s.jsxs(zr,{type:"button",onClick:()=>{b(h.unit_id,h.id),d==null||d()},children:[s.jsx(hl,{size:14})," Ver no Mapa 3D"]}),ae&&s.jsx(zr,{type:"button",onClick:R,disabled:L,children:h.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),ae&&f&&s.jsxs(zr,{type:"button",onClick:()=>f(h),children:[s.jsx(Du,{size:14})," Editar"]}),W&&s.jsxs(zr,{type:"button",$variant:"danger",onClick:z,disabled:L,children:[s.jsx(pl,{size:14})," Excluir"]})]})]}),h.device_type==="PRINTER"&&s.jsxs(s.Fragment,{children:[s.jsxs(Mr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(ps,{size:14})," Tinta / Toner & Status de Hardware"]}),s.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[re.printer_status&&s.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:re.printer_status}),re.page_count!==null&&re.page_count!==void 0&&s.jsxs("span",{className:"sec-sub",children:[s.jsx("strong",{children:Number(re.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(re.printer_errors)&&re.printer_errors.length>0&&s.jsxs(Va,{$tone:"danger",children:[s.jsx(Ds,{size:13,style:{verticalAlign:"middle",marginRight:5}}),s.jsx("strong",{children:"Erros detectados:"})," ",re.printer_errors.join(" · ")]}),Array.isArray(re.toners)&&re.toners.length>0?re.toners.map((M,Ue)=>{const qe=M.level_pct,lt=qe!==null&&qe<=Number(h.toner_crit_pct??5),_t=qe!==null&&!lt&&qe<=Number(h.toner_warn_pct??15),De=M.color&&M.color.startsWith("#")?M.color:gh[M.color]||gh.black;return s.jsxs(yh,{$color:De,$warn:_t,$crit:lt,children:[s.jsxs("div",{className:"t-top",children:[s.jsx("span",{className:"t-name",children:M.name}),s.jsx("span",{className:"t-pct",children:qe!==null?`${qe}%`:M.supply_status||"OK"})]}),s.jsx("div",{className:"t-bar",children:s.jsx("div",{className:"t-fill",style:{width:`${qe!==null?qe:100}%`}})})]},`${M.name}-${Ue}`)}):s.jsx("span",{className:"sec-sub",children:re.snmp_ok||re.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),s.jsxs(Mr,{"data-printer-queue":"true",children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(fs,{size:14})," Fila de impressão ao vivo"]}),s.jsxs("span",{className:"sec-sub",children:[((ce=G==null?void 0:G.live_queue)==null?void 0:ce.length)||0," na fila das estações",(G==null?void 0:G.ipp_queued_count)!==null&&(G==null?void 0:G.ipp_queued_count)!==void 0?` · ${G.ipp_queued_count} na impressora (IPP)`:""]})]}),G!=null&&G.live_queue&&G.live_queue.length>0?G.live_queue.map(M=>s.jsxs(ub,{$err:!!M.is_error,children:[s.jsxs("div",{className:"q-main",children:[s.jsxs("span",{className:"q-title",children:[M.user_name," · ",M.machine_hostname]}),s.jsxs("span",{className:"q-sub",children:[M.job_status,M.pages_total>0?` · ${M.pages_printed}/${M.pages_total} pág(s)`:""]})]}),ae&&M.machine_id&&s.jsx(zr,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:L,onClick:()=>v(M.machine_id,M.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${M.machine_id}-${M.spooler_job_id}-${M.id}`)):s.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),s.jsxs(Mr,{"data-printer-audit":"true",children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(Sl,{size:14})," Impressões auditadas (por quem)"]}),s.jsx(ab,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(M=>s.jsx("button",{type:"button",className:H===M.d?"active":"",onClick:()=>ne(M.d),children:M.label},M.d))})]}),s.jsxs(lb,{children:[s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),s.jsx("span",{className:"mk-val",children:((ye=G==null?void 0:G.totals)==null?void 0:ye.pages_today)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsxs("span",{className:"mk-lbl",children:["Págs (",H,"d)"]}),s.jsx("span",{className:"mk-val",children:((ue=G==null?void 0:G.totals)==null?void 0:ue.pages_period)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),s.jsx("span",{className:"mk-val",children:((Z=G==null?void 0:G.totals)==null?void 0:Z.jobs_period)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Erros"}),s.jsx("span",{className:"mk-val",style:{color:(((pe=G==null?void 0:G.totals)==null?void 0:pe.errors_period)||0)>0?"#C81E1E":void 0},children:((Ce=G==null?void 0:G.totals)==null?void 0:Ce.errors_period)??0})]})]}),G!=null&&G.by_user&&G.by_user.length>0?s.jsxs(s.Fragment,{children:[s.jsxs(cb,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Usuário"}),s.jsx("th",{children:"Estação"}),s.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),s.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),s.jsx("tbody",{children:G.by_user.slice(0,8).map(M=>s.jsxs("tr",{children:[s.jsx("td",{style:{fontWeight:600},children:M.user_name}),s.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(M.machines||[]).join(", ")||"—"}),s.jsx("td",{className:"num",children:M.jobs_count}),s.jsx("td",{className:"num",children:M.pages_total})]},M.user_name))})]}),G.recent_jobs&&G.recent_jobs.length>0&&s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[s.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),G.recent_jobs.slice(0,6).map(M=>s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[s.jsxs("span",{children:[s.jsx("strong",{children:M.user_name})," · ",M.machine_hostname]}),s.jsxs("span",{style:{fontFamily:"monospace",color:M.status==="ERROR"?"#C81E1E":"#334155"},children:[M.status==="ERROR"?"Erro":`${M.pages} pág`," ·"," ",new Date(M.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},M.id))]})]}):s.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(h.device_type==="SWITCH"||h.device_type==="ROUTER"||h.device_type==="ACCESS_POINT")&&s.jsxs(Mr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(ld,{size:14})," Interfaces & Portas"]}),re.ports_total?s.jsxs("span",{className:"sec-sub",children:[s.jsx("strong",{children:re.ports_up??0})," / ",re.ports_total," UP"]}):null]}),Array.isArray(re.ports)&&re.ports.length>0?s.jsx(nb,{children:re.ports.map(M=>s.jsxs(rb,{$up:M.status==="UP",title:`${M.name} — ${M.status}${M.speed_mbps?` (${M.speed_mbps} Mbps)`:""}`,children:[s.jsxs("div",{className:"p-top",children:[s.jsxs("span",{children:["#",M.index]}),s.jsx("span",{className:"p-dot"})]}),s.jsx("span",{className:"p-name",children:M.name}),s.jsx("span",{className:"p-spd",children:M.status==="UP"?M.speed_mbps>=1e3?`${(M.speed_mbps/1e3).toFixed(0)} Gbps`:M.speed_mbps?`${M.speed_mbps} Mbps`:"UP":"DOWN"})]},`${M.index}-${M.name}`))}):s.jsx("span",{className:"sec-sub",children:re.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),h.device_type==="UPS"&&s.jsxs(Mr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(zs,{size:14})," Energia & Bateria (UPS-MIB)"]}),s.jsxs(xh,{$bg:re.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:re.on_battery?"#991B1B":"#166534",$dot:re.on_battery?"#C81E1E":"#1F7A54",children:[s.jsx("span",{className:"dot"}),re.on_battery?"Em bateria":"Rede elétrica"]})]}),s.jsxs(yh,{$color:re.battery_pct!==null&&re.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:re.battery_pct!==null&&re.battery_pct<=25,children:[s.jsxs("div",{className:"t-top",children:[s.jsx("span",{className:"t-name",children:"Carga da bateria"}),s.jsx("span",{className:"t-pct",children:re.battery_pct!==null&&re.battery_pct!==void 0?`${re.battery_pct}%`:"—"})]}),s.jsx("div",{className:"t-bar",children:s.jsx("div",{className:"t-fill",style:{width:`${re.battery_pct??0}%`}})})]}),s.jsxs(bh,{children:[s.jsx("span",{className:"k",children:"Tensão entrada"}),s.jsx("span",{className:"v mono",children:re.input_voltage!==null&&re.input_voltage!==void 0?`${re.input_voltage} V`:"—"}),s.jsx("span",{className:"k",children:"Carga saída"}),s.jsx("span",{className:"v mono",children:re.output_load_pct!==null&&re.output_load_pct!==void 0?`${re.output_load_pct}%`:"—"})]})]}),ke.length>0&&s.jsxs(Mr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(fs,{size:14})," Últimas ",ke.length," sondagens"]}),s.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),s.jsx(sb,{children:ke.map((M,Ue)=>{const qe=M.health_status==="OFFLINE"||M.health_status==="CRITICAL",lt=M.health_status==="WARNING",_t=qe?100:Math.max(18,Math.min(100,Math.round((M.latency_ms||3)/be*100))),De=qe?"#C81E1E":lt?"#D97706":"#1F7A54";return s.jsx("div",{className:"bar",style:{height:`${_t}%`,background:De},title:`${M.health_status} · ${M.latency_ms!==null?`${M.latency_ms}ms`:"sem resposta"}`},M.id||Ue)})})]}),Re.length>0&&s.jsxs(Mr,{children:[s.jsx("div",{className:"sec-head",children:s.jsxs("span",{className:"sec-title",children:[s.jsx(Ds,{size:14})," Histórico de alertas (",Re.length,")"]})}),Re.slice(0,6).map(M=>s.jsxs(ib,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"a-msg",children:M.message}),s.jsxs("div",{className:"a-meta",children:[M.status," · ",M.alert_type,M.acknowledged_by?` · Reconhecido por ${M.acknowledged_by}`:""]})]}),M.status==="OPEN"&&ae&&s.jsxs(zr,{type:"button",onClick:()=>Y(M.id),children:[s.jsx(L1,{size:13})," Reconhecer"]})]},M.id))]}),s.jsxs(Mr,{children:[s.jsx("div",{className:"sec-head",children:s.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),s.jsxs(bh,{children:[s.jsx("span",{className:"k",children:"Fabricante"}),s.jsx("span",{className:"v",children:h.vendor||"—"}),s.jsx("span",{className:"k",children:"Modelo"}),s.jsx("span",{className:"v",children:h.model||"—"}),s.jsx("span",{className:"k",children:"Hostname (DHCP)"}),s.jsx("span",{className:"v mono",children:h.hostname||h.sys_name||"—"}),s.jsx("span",{className:"k",children:"MAC Address"}),s.jsx("span",{className:"v mono",children:h.mac_address||"—"}),s.jsx("span",{className:"k",children:"Rastreio DHCP"}),s.jsx("span",{className:"v",children:h.hostname&&h.mac_address?"Automático (Hostname/DNS + MAC)":h.hostname?"Automático (Hostname/DNS)":h.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),s.jsx("span",{className:"k",children:"Portas abertas"}),s.jsx("span",{className:"v mono",children:Array.isArray(re.open_ports)&&re.open_ports.length>0?re.open_ports.join(", "):"—"}),s.jsx("span",{className:"k",children:"sysDescr"}),s.jsx("span",{className:"v",children:h.sys_descr||"—"}),s.jsx("span",{className:"k",children:"Intervalo"}),s.jsxs("span",{className:"v mono",children:[h.poll_interval_sec,"s"]}),s.jsx("span",{className:"k",children:"Última sonda"}),s.jsx("span",{className:"v",children:h.last_checked_at?`${new Date(h.last_checked_at).toLocaleString("pt-BR")} (${h.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const vh=86400,pb=180,fb=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],xt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Vv="#2563EB",_i="#0F766E",Wv="#475569";function mu(e){const r=Math.max(0,Math.floor(Number(e||0)));if(r<60)return"<1M";const i=Math.floor(r/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Gv(e,r=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=r)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],f=Math.max(5,r-d.length-1);return`${i.slice(0,f)}…${d}`}return`${i.slice(0,r-1)}…`}function Cm(e,r=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(d),m=l&&f?Math.max(0,Math.floor((r-d)/1e3)):null,y=!!(l&&f&&m>=vh),b=ed(e==null?void 0:e.agent_version,"2.3.0"),O=e==null?void 0:e.idle_seconds,A=!l&&!b&&O!==null&&O!==void 0&&Number.isFinite(Number(O)),B=A?Math.max(0,Math.floor(Number(O))):null,H=!!(A&&B>=pb),ne=!!(A&&B>=vh),oe=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),J=y?"OFFLINE_24H":i,L=xt[J]||xt.NORMAL;let V="ONLINE",E="ONLINE";if(i==="CRITICAL")V="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")V="ATENÇÃO",E="ATENÇÃO";else if(l)if(f){const ie=mu(m);V=`OFFLINE · ${ie}`,E=y?`OFF · ${ie}`:`OFFLINE · ${ie}`}else V="OFFLINE",E="OFFLINE";else H&&(V="ONLINE · OCIOSO",E="OCIOSO");let $=15;return i==="CRITICAL"?$=90:y?$=72:i==="WARNING"?$=58:l?$=34:H&&($=24),oe>0&&($+=50+Math.min(20,oe*4)),{rawHealth:i,visualKey:J,visual:L,isOnline:!l,isOffline:l,isOffline24h:y,hasValidLastSeen:f,offlineSeconds:m,offlineDurationShort:l&&f?mu(m):null,hasReliableIdle:A,idleSeconds:B,idleDurationShort:A&&B>=60?mu(B):null,isOnlineIdle:H,isIdle24h:ne,pendingMessages:oe,statusLabel:V,compactStatusLabel:E,priority:$}}function hb(e,r="ALL",i=Date.now()){if(!r||r==="ALL")return!0;const l=Cm(e,i);switch(r){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function mb(e=[],r=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=Cm(l,r);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const No="__NO_NEIGHBORHOOD__",gb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],wh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Os(e){return he(String((e==null?void 0:e.neighborhood)||"").trim())}function _o(e){return Os(e)||No}function Wa(e){return e===No?"Sem bairro":e}function Sh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const xb=Mi`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,yb=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,bb=N.button`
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
    background: ${({$dotColor:e})=>e||xt.CRITICAL.accent};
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
`,vb=N.div`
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
`,jh=N.button`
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
`,wb=N.div`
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
  animation: ${xb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Sb=N.div`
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
`,jb=N.button`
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
`,kb=N.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,kh=N.button`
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
    background: ${xt.CRITICAL.accent};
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
`,Nb=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Eb=N.div`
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
`,_b=N.button`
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
    color: ${xt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${xt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${_i};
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
`,Cb=N.div`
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
`,$b=N.div`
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
`;function Ib({units:e=[],selectedUnitId:r=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var ze,Be,_e;const[f,m]=k.useState(!1),[y,b]=k.useState(""),[O,A]=k.useState(0),B=k.useRef(null),H=k.useRef(null),ne=k.useMemo(()=>e.find(_=>Number(_.id)===Number(r))||e[0]||null,[e,r]),oe=k.useMemo(()=>{var R,Y;const _=new Map;for(const v of e){const z=_o(v),be=_.get(z)||{key:z,label:Wa(z),count:0,criticalCount:0,totalMachines:0};be.count+=1,be.criticalCount+=Number(((R=v.summary)==null?void 0:R.CRITICAL)||0),be.totalMachines+=Number(((Y=v.summary)==null?void 0:Y.total)||0),_.set(z,be)}return[..._.values()].sort((v,z)=>v.key===No?1:z.key===No?-1:v.label.localeCompare(z.label,"pt-BR"))},[e]),J=k.useMemo(()=>i==="ALL"?"ALL":oe.some(_=>_.key===i)?i:"ALL",[i,oe]),L=k.useMemo(()=>J==="ALL"?e:e.filter(_=>_o(_)===J),[e,J]),V=k.useMemo(()=>{const _=Sh(y.trim());return _?L.filter(R=>Sh(`${he(R.name)} ${R.code||""} ${Os(R)} ${wh[R.unit_type]||R.unit_type||""}`).includes(_)):L},[L,y]),E=k.useMemo(()=>{if(!(J==="ALL"&&!y.trim()&&oe.length>1))return[{key:"FLAT",label:null,items:V}];const R=new Map;for(const Y of V){const v=_o(Y);R.has(v)||R.set(v,{key:v,label:Wa(v),items:[]}),R.get(v).items.push(Y)}return[...R.values()].sort((Y,v)=>Y.key===No?1:v.key===No?-1:Y.label.localeCompare(v.label,"pt-BR"))},[V,J,y,oe.length]),$=k.useMemo(()=>E.flatMap(_=>_.items),[E]);k.useEffect(()=>{if(!f)return;const _=R=>{B.current&&!B.current.contains(R.target)&&m(!1)};return document.addEventListener("mousedown",_),()=>document.removeEventListener("mousedown",_)},[f]),k.useEffect(()=>{const _=R=>{var Y,v;if((R.ctrlKey||R.metaKey)&&R.key.toLowerCase()==="k"){const z=String(((Y=document.activeElement)==null?void 0:Y.tagName)||"").toLowerCase();if(!!((v=document.activeElement)!=null&&v.closest('[role="dialog"]'))&&(z==="input"||z==="textarea"||z==="select"))return;R.preventDefault(),m(ce=>!ce)}else R.key==="Escape"&&f&&m(!1)};return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[f]),k.useEffect(()=>{if(f){const _=$.findIndex(R=>Number(R.id)===Number(r));A(_>=0?_:0),setTimeout(()=>{var R;return(R=H.current)==null?void 0:R.focus()},20)}else b("")},[f]),k.useEffect(()=>{A(0)},[J,y]);const ie=_=>{_&&(d&&d(_.id),m(!1))},F=_=>{if(L.length<=1)return;const R=L.findIndex(v=>Number(v.id)===Number(r)),Y=R<0?0:(R+_+L.length)%L.length;d&&d(L[Y].id)},ae=_=>{if(_.key==="ArrowDown")_.preventDefault(),$.length>0&&A(R=>(R+1)%$.length);else if(_.key==="ArrowUp")_.preventDefault(),$.length>0&&A(R=>(R-1+$.length)%$.length);else if(_.key==="Enter"){_.preventDefault();const R=$[O];R&&ie(R)}else _.key==="Escape"&&(_.preventDefault(),m(!1))},W=J!=="ALL"?Wa(J):Os(ne)||"Todas",fe=he((ne==null?void 0:ne.name)||"Selecionar unidade"),h=Number(((ze=ne==null?void 0:ne.summary)==null?void 0:ze.total)||0),ke=Number(((Be=ne==null?void 0:ne.summary)==null?void 0:Be.CRITICAL)||0)>0,Re=Number(((_e=ne==null?void 0:ne.summary)==null?void 0:_e.OFFLINE_24H)||0)>0,xe=ke?xt.CRITICAL.accent:Re?xt.OFFLINE_24H.accent:null,G=L.findIndex(_=>Number(_.id)===Number(r)),re=J==="ALL"?"todas as unidades":`bairro ${Wa(J)}`;return s.jsxs(yb,{ref:B,"data-unit-picker":"root",children:[s.jsxs(bb,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:J!=="ALL",$dotColor:xe,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${fe} · ${W} (${h} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(_=>!_),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(hl,{size:12}),s.jsx("span",{children:W})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:fe}),s.jsx("span",{className:"p-cnt",children:h}),xe&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(al,{size:13})})]}),L.length>1&&s.jsxs(vb,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(jh,{type:"button","data-unit-picker":"prev",onClick:()=>F(-1),title:`Unidade anterior em ${re} (${G>=0?`${G+1}/${L.length}`:L.length})`,"aria-label":`Unidade anterior em ${re}`,children:s.jsx(id,{size:13})}),s.jsx(jh,{type:"button","data-unit-picker":"next",onClick:()=>F(1),title:`Próxima unidade em ${re} (${G>=0?`${G+1}/${L.length}`:L.length})`,"aria-label":`Próxima unidade em ${re}`,children:s.jsx(Bu,{size:13})})]}),f&&s.jsxs(wb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(Sb,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(jm,{size:14})}),s.jsx("input",{ref:H,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:y,onChange:_=>b(_.target.value),onKeyDown:ae}),y&&s.jsx(jb,{type:"button",onClick:()=>b(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(Ms,{size:13})})]}),s.jsxs(kb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(kh,{type:"button",role:"tab","aria-selected":J==="ALL","data-neighborhood-chip":"ALL",$active:J==="ALL",onClick:()=>l&&l("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:e.length})]}),oe.map(_=>{const R=J===_.key;return s.jsxs(kh,{type:"button",role:"tab","aria-selected":R,"data-neighborhood-chip":_.key,$active:R,onClick:()=>l&&l(R?"ALL":_.key),title:`${_.label}: ${_.count} ${_.count===1?"unidade":"unidades"} (${_.totalMachines} PCs)`,children:[_.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:_.label}),s.jsx("span",{className:"n-cnt",children:_.count})]},_.key)})]}),s.jsx(Nb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:$.length===0?s.jsxs(Cb,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{b(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(_=>s.jsxs(Ft.Fragment,{children:[_.label&&s.jsxs(Eb,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(hl,{size:11}),s.jsx("span",{children:_.label})]}),s.jsxs("span",{className:"g-cnt",children:[_.items.length," ",_.items.length===1?"unidade":"unidades"]})]}),_.items.map(R=>{var M,Ue,qe,lt;const Y=$.findIndex(_t=>Number(_t.id)===Number(R.id)),v=Number(R.id)===Number(r),z=Y===O,be=he(R.name),ce=Os(R),ye=wh[R.unit_type]||R.unit_type||"USF",ue=Number(((M=R.summary)==null?void 0:M.total)||0),Z=Number(((Ue=R.summary)==null?void 0:Ue.CRITICAL)||0),pe=Number(((qe=R.summary)==null?void 0:qe.OFFLINE_24H)||0),Ce=Number(((lt=R.summary)==null?void 0:lt.pending_messages)||0);return s.jsxs(_b,{type:"button",role:"option","aria-selected":v,"data-unit-option":R.id,$selected:v,$highlighted:z,onMouseEnter:()=>A(Y),onClick:()=>ie(R),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:be})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:ye}),R.code&&s.jsxs("span",{children:["· ",R.code]}),!_.label&&ce&&s.jsxs("span",{children:["· ",ce]})]})]}),s.jsxs("div",{className:"u-right",children:[Z>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${Z} em estado crítico`,children:["● ",Z]}),pe>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${pe} offline há mais de 24h`,children:[s.jsx(fs,{size:10}),pe]}),Ce>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${Ce} mensagem(ns) pendente(s)`,children:[s.jsx(Ei,{size:10}),Ce]}),s.jsxs("span",{className:"u-pcs",children:[ue," ",ue===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:v&&s.jsx(Un,{size:13,strokeWidth:2.4})})]})]},R.id)})]},_.key))}),s.jsxs($b,{children:[s.jsxs("span",{children:[$.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",oe.length," ",oe.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Rb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],gu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Ab=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Nh(e,r="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||r}function Eh(e,r=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(r||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Tb=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Pb=N.div`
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
`,Mb=N.div`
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
`,zb=N.button`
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
`,_h=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,yo=N.button`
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
`,Lb=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,bo=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,sn=N.div`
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
`,Ob=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Fb=N.button`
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
`,xu=N.label`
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
`,Db=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Bb=N.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,vi=N.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,Hb=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Ch=N.button`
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
`;function Ub({isOpen:e,initialMode:r="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:f=[],onClose:m,onCreateUnit:y,onUpdateUnit:b,onDeleteUnit:O,onCreateSector:A,onUpdateSector:B,onDeleteSector:H,onApplyCorporateTemplate:ne=null,onReorganizeUnitLayout:oe=null,defaultFloorLevel:J=1}){var ut;const[L,V]=k.useState(r),[E,$]=k.useState(!1),[ie,F]=k.useState(""),[ae,W]=k.useState(""),[fe,h]=k.useState(""),[ke,Re]=k.useState(!1),[xe,G]=k.useState("USF"),[re,ze]=k.useState(""),[Be,_e]=k.useState(""),[_,R]=k.useState(!0),[Y,v]=k.useState(""),z=k.useMemo(()=>{const q=new Set(gb);for(const He of i){const yt=Os(He);yt&&q.add(yt)}return[...q].sort((He,yt)=>He.localeCompare(yt,"pt-BR"))},[i]),[be,ce]=k.useState(""),[ye,ue]=k.useState(""),[Z,pe]=k.useState(!1),[Ce,M]=k.useState("CONS"),[Ue,qe]=k.useState(1),[lt,_t]=k.useState(!0),[De,ct]=k.useState(!0),[on,Dt]=k.useState(!1),[Bt,vt]=k.useState(""),[St,Ct]=k.useState(""),[an,Jt]=k.useState("9"),[hn,ft]=k.useState("5"),[mn,Zt]=k.useState(""),Vt=k.useMemo(()=>i.filter(q=>Number(q.id)!==Number(l==null?void 0:l.id)),[i,l]),$t=k.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(q=>Number(q.id)!==Number(d==null?void 0:d.id)),[l,d]),Pt=k.useMemo(()=>d?f.filter(q=>Number(q.sector_id)===Number(d.id)).length:0,[f,d]),Ze=Number(((ut=l==null?void 0:l.summary)==null?void 0:ut.total)??f.length??0),Gn=l==null?void 0:l.id,ee=d==null?void 0:d.id;if(k.useEffect(()=>{var q,He;e&&(V(r),F(""),$(!1),r==="CREATE_UNIT"?(W(""),h(""),Re(!1),G("USF"),ze(""),_e(""),R(!0)):r==="EDIT_UNIT"&&l?(W(he(l.name||"")),h(l.code||""),Re(!0),G(l.unit_type||"USF"),ze(Os(l)),_e(he(l.address||""))):r==="DELETE_UNIT"?v((q=Vt[0])!=null&&q.id?String(Vt[0].id):""):r==="CREATE_SECTOR"?(ce(""),ue(""),pe(!1),M((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),qe(Math.max(1,Number(J||1))),_t(!0),ct(!0),Dt(!1),vt(""),Ct(""),Jt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),ft((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):r==="EDIT_SECTOR"&&d?(ce(he(d.name||"")),ue(d.code||""),pe(!0),M(Eh(d,l==null?void 0:l.unit_type)),qe(Math.max(1,Number(d.floor_level||1))),_t(!1),Dt(!1),vt(String(d.bounds_x??0)),Ct(String(d.bounds_z??0)),Jt(String(d.width_3d??9)),ft(String(d.depth_3d??5))):r==="DELETE_SECTOR"&&Zt((He=$t[0])!=null&&He.id?String($t[0].id):""))},[e,r,Gn,ee]),!e)return null;const kn=q=>{var He,yt;F(""),V(q),q==="CREATE_UNIT"?(W(""),h(""),Re(!1),G("USF"),ze(""),_e(""),R(!0)):q==="EDIT_UNIT"&&l?(W(he(l.name||"")),h(l.code||""),Re(!0),G(l.unit_type||"USF"),ze(Os(l)),_e(he(l.address||""))):q==="DELETE_UNIT"?v((He=Vt[0])!=null&&He.id?String(Vt[0].id):""):q==="CREATE_SECTOR"?(ce(""),ue(""),pe(!1),M((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),qe(Math.max(1,Number(J||1))),_t(!0),ct(!0),Dt(!1),vt(""),Ct(""),Jt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),ft((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):q==="EDIT_SECTOR"&&d?(ce(he(d.name||"")),ue(d.code||""),pe(!0),M(Eh(d,l==null?void 0:l.unit_type)),qe(Math.max(1,Number(d.floor_level||1))),_t(!1),Dt(!1),vt(String(d.bounds_x??0)),Ct(String(d.bounds_z??0)),Jt(String(d.width_3d??9)),ft(String(d.depth_3d??5))):q==="DELETE_SECTOR"&&Zt((yt=$t[0])!=null&&yt.id?String($t[0].id):"")},qn=async q=>{q.preventDefault(),F(""),$(!0);try{L==="CREATE_UNIT"?await y({name:ae,code:fe,unit_type:xe,neighborhood:re,address:Be,create_default_sectors:_,corporate_template:xe==="SEDE"?_:!1}):L==="EDIT_UNIT"&&l?await b(l.id,{name:ae,code:fe,unit_type:xe,neighborhood:re,address:Be}):L==="DELETE_UNIT"&&l?await O(l.id,{target_unit_id:Y?Number(Y):void 0}):L==="CREATE_SECTOR"&&l?await A(l.id,{name:be,code:ye,room_theme:Ce,floor_level:Number(Ue||1),auto_size:De,...De?{}:{width_3d:Number(an||9),depth_3d:Number(hn||5)},...lt?{}:{bounds_x:Bt===""?void 0:Number(Bt),bounds_z:St===""?void 0:Number(St)}}):L==="EDIT_SECTOR"&&d?await B(d.id,{name:be,code:ye,room_theme:Ce,floor_level:Number(Ue||1),width_3d:Number(an||9),depth_3d:Number(hn||5),bounds_x:Bt===""?void 0:Number(Bt),bounds_z:St===""?void 0:Number(St)}):L==="DELETE_SECTOR"&&d&&await H(d.id,{target_sector_id:mn?Number(mn):void 0}),m()}catch(He){F((He==null?void 0:He.message)||"Não foi possível concluir a operação.")}finally{$(!1)}},Nn=L==="EDIT_SECTOR"||L==="DELETE_SECTOR",Yn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${he((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${he((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${he((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${he((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${he((d==null?void 0:d.name)||"")}`}[L];return s.jsx(Tb,{onClick:()=>!E&&m(),children:s.jsxs(Pb,{onClick:q=>q.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(Mb,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?he(l.code):"RMM"]}),s.jsx("div",{className:"m-title",children:Yn})]}),s.jsx(zb,{type:"button",onClick:()=>!E&&m(),title:"Fechar",children:"✕"})]}),Nn?s.jsxs(_h,{children:[s.jsx(yo,{type:"button",$active:L==="EDIT_SECTOR",onClick:()=>kn("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(yo,{type:"button",$danger:!0,$active:L==="DELETE_SECTOR",onClick:()=>kn("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(_h,{children:[s.jsx(yo,{type:"button",$active:L==="CREATE_UNIT",onClick:()=>kn("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&s.jsxs(s.Fragment,{children:[s.jsx(yo,{type:"button",$active:L==="CREATE_SECTOR",onClick:()=>kn("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(yo,{type:"button",$active:L==="EDIT_UNIT",onClick:()=>kn("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(yo,{type:"button",$danger:!0,$active:L==="DELETE_UNIT",onClick:()=>kn("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(Lb,{onSubmit:qn,children:[ie&&s.jsx(vi,{$tone:"danger",children:ie}),(L==="CREATE_UNIT"||L==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(bo,{$cols:"2fr 1fr",children:[s.jsxs(sn,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ae,onChange:q=>{const He=q.target.value;W(He),!ke&&L==="CREATE_UNIT"&&h(Nh(He,"UNI"))}})]}),s.jsxs(sn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:fe,onChange:q=>{Re(!0),h(q.target.value.toUpperCase())}})]})]}),s.jsxs(bo,{$cols:"1fr 1fr",children:[s.jsxs(sn,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:xe,onChange:q=>G(q.target.value),children:Rb.map(q=>s.jsx("option",{value:q.value,children:q.label},q.value))})]}),s.jsxs(sn,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:re,onChange:q=>ze(q.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:z.map(q=>s.jsx("option",{value:q},q))})]})]}),s.jsxs(sn,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Be,onChange:q=>_e(q.target.value)})]}),L==="CREATE_UNIT"&&s.jsxs(xu,{children:[s.jsx("input",{type:"checkbox",checked:_,onChange:q=>R(q.target.checked)}),s.jsx("span",{children:xe==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),L==="EDIT_UNIT"&&l&&ne&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",s.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),s.jsx("button",{type:"button",disabled:E,onClick:async()=>{$(!0),F("");try{await ne(l.id),m()}catch(q){F((q==null?void 0:q.message)||"Falha ao aplicar planta empresarial.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),L==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&oe&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),s.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{$(!0),F("");try{await oe(l.id),m()}catch(q){F((q==null?void 0:q.message)||"Falha ao reorganizar corredores da planta.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),L==="DELETE_UNIT"&&l&&s.jsxs(s.Fragment,{children:[Vt.length===0?s.jsxs(vi,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:he(l.name)}),"."]}):s.jsxs(vi,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:he(l.name)})," possui"," ",s.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[Ze," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Vt.length>0&&Ze>0&&s.jsxs(sn,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:Y,onChange:q=>v(q.target.value),required:!0,children:Vt.map(q=>s.jsxs("option",{value:q.id,children:["[",q.code,"] ",he(q.name)]},q.id))})]})]}),(L==="CREATE_SECTOR"||L==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(bo,{$cols:"2fr 1fr",children:[s.jsxs(sn,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:be,onChange:q=>{const He=q.target.value;ce(He),!Z&&L==="CREATE_SECTOR"&&ue(Nh(He,"SETOR"))}})]}),s.jsxs(sn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:ye,onChange:q=>{pe(!0),ue(q.target.value.toUpperCase())}})]})]}),s.jsx(bo,{$cols:"1fr",children:s.jsxs(sn,{children:[s.jsxs("label",{children:["Pavimento (Andar)",s.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),s.jsx("select",{value:Ue,onChange:q=>qe(Number(q.target.value)),children:Ab.map(q=>s.jsx("option",{value:q.value,children:q.label},q.value))})]})}),s.jsxs(sn,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),s.jsx(Ob,{children:((l==null?void 0:l.unit_type)==="SEDE"?gu:[...gu.filter(q=>q.group==="CLINIC"),...gu.filter(q=>q.group==="CORP")]).map(q=>s.jsxs(Fb,{type:"button",$selected:Ce===q.value,onClick:()=>M(q.value),children:[s.jsx("div",{className:"t-code",children:q.value}),s.jsx("div",{className:"t-name",children:q.label}),s.jsx("div",{className:"t-desc",children:q.desc})]},q.value))})]}),s.jsx(Bb,{type:"button",onClick:()=>Dt(q=>!q),children:on?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),on&&s.jsxs(Db,{children:[L==="CREATE_SECTOR"&&s.jsxs(xu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:lt,onChange:q=>_t(q.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),L==="CREATE_SECTOR"&&s.jsxs(xu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:De,onChange:q=>ct(q.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(bo,{$cols:"repeat(2, 1fr)",children:[s.jsxs(sn,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:an,disabled:L==="CREATE_SECTOR"&&De,onChange:q=>Jt(q.target.value)})]}),s.jsxs(sn,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:hn,disabled:L==="CREATE_SECTOR"&&De,onChange:q=>ft(q.target.value)})]})]}),(!lt||L==="EDIT_SECTOR")&&s.jsxs(bo,{$cols:"repeat(2, 1fr)",children:[s.jsxs(sn,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Bt,placeholder:"-4.5, 4.5, 13.5...",onChange:q=>vt(q.target.value)})]}),s.jsxs(sn,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:St,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:q=>Ct(q.target.value)})]})]})]})]}),L==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[$t.length===0&&Pt>0?s.jsxs(vi,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:he(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[Pt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(vi,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:he(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:he((l==null?void 0:l.name)||"")}),"?",Pt>0?` Os ${Pt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),$t.length>0&&Pt>0&&s.jsxs(sn,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:mn,onChange:q=>Zt(q.target.value),required:!0,children:$t.map(q=>s.jsxs("option",{value:q.id,children:["[",q.code,"] ",he(q.name)]},q.id))})]})]}),s.jsxs(Hb,{children:[s.jsx(Ch,{type:"button",onClick:()=>!E&&m(),disabled:E,children:"Cancelar"}),s.jsx(Ch,{type:"submit",$variant:L==="DELETE_UNIT"||L==="DELETE_SECTOR"?"danger":"primary",disabled:E||L==="DELETE_UNIT"&&Vt.length===0||L==="DELETE_SECTOR"&&$t.length===0&&Pt>0,children:E?"Processando...":L==="CREATE_UNIT"?"Criar Unidade":L==="EDIT_UNIT"?"Salvar Unidade":L==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":L==="CREATE_SECTOR"?"Criar Setor 3D":L==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Ga=.38,$h=.35,$m=1.24,Vb=.18,Wb=3.25;function lr(e){const r=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(r)||r<1?1:Math.min(5,r)}function Im(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Wb}function vo(e=[]){const r=new Set;for(const i of e)r.add(lr(i));return r.size===0?[1]:Array.from(r).sort((i,l)=>i-l)}function Rm(e){const r=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),f=l/2,m=d/2,y=lr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:y,floorY:Im(y),bx:r,bz:i,w:l,d,hw:f,hd:m,x0:r-f,x1:r+f,z0:i-m,z1:i+m}}function Ci(e,r,i,l){return Math.min(r,l)-Math.max(e,i)}function yu(e,r,i=[]){const l=i.map(([m,y])=>[Math.max(e,m),Math.min(r,y)]).filter(([m,y])=>y-m>.04).sort((m,y)=>m[0]-y[0]),d=[];let f=e;for(const[m,y]of l)m-f>.04&&d.push([f,m]),f=Math.max(f,y);return r-f>.04&&d.push([f,r]),d}function Am(e=[],r=1){var V;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Rm),l=((V=i[0])==null?void 0:V.floorLevel)||Number(r||1),d=new Map;for(const E of i){let $=!1,ie=!1,F=!1,ae=!1;for(const W of i)W.id!==E.id&&(Ci(E.x0,E.x1,W.x0,W.x1)>$h&&(Math.abs(W.z1-E.z0)<Ga&&($=!0),Math.abs(W.z0-E.z1)<Ga&&(ie=!0)),Ci(E.z0,E.z1,W.z0,W.z1)>$h&&(Math.abs(W.x1-E.x0)<Ga&&(F=!0),Math.abs(W.x0-E.x1)<Ga&&(ae=!0)));d.set(E.id,{north:$,south:ie,west:F,east:ae})}const f=[...i].sort((E,$)=>E.bz-$.bz||E.bx-$.bx),m=[];for(const E of f){let $=m.find(ie=>Math.abs(ie.bz-E.bz)<.45);$||($={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},m.push($)),$.boxes.push(E),$.z0=Math.min($.z0,E.z0),$.z1=Math.max($.z1,E.z1),$.x0=Math.min($.x0,E.x0),$.x1=Math.max($.x1,E.x1)}m.sort((E,$)=>E.z0-$.z0);const y=i.reduce((E,$)=>Math.min(E,$.x0),1/0),b=[];for(let E=0;E<m.length-1;E+=1){const $=m[E],ie=m[E+1],F=ie.z0-$.z1;F>=.8&&b.push({kind:"horizontal",x0:Math.min($.x0,ie.x0),x1:Math.max($.x1,ie.x1),z0:$.z1,z1:ie.z0,width:F,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const O=b.length>0?Math.min(2.8,Math.max(1.8,b[0].width)):i.some(E=>E.w>=10)?2.2:2;if(m.length>=2)for(let E=0;E<m.length;E+=1){const $=m[E];if(b.some(W=>Math.abs($.z0-W.z1)<.55||Math.abs($.z1-W.z0)<.55))continue;const F=E>0&&Math.abs($.z0-m[E-1].z1)<.55,ae=E<m.length-1&&Math.abs(m[E+1].z0-$.z1)<.55;F&&!ae?b.push({kind:"horizontal",x0:Math.min(y,$.x0),x1:$.x1,z0:$.z1,z1:$.z1+O,width:O,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ae&&!F&&b.push({kind:"horizontal",x0:Math.min(y,$.x0),x1:$.x1,z0:$.z0-O,z1:$.z0,width:O,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}b.sort((E,$)=>E.z0-$.z0),b.forEach((E,$)=>{E.index=$,b.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${$+1} (${l}º Andar)`:`Corredor ${$+1}`});const A=i.some(E=>{const $=d.get(E.id);return($==null?void 0:$.north)&&($==null?void 0:$.south)}),B=[];if(b.length>=2||b.length>=1&&A){const E=Math.min(2.5,Math.max(2,O));for(const F of b)F.x0=Math.min(F.x0,y);let $=Math.min(...b.map(F=>F.z0)),ie=Math.max(...b.map(F=>F.z1));if(A)for(const F of i){const ae=d.get(F.id);ae!=null&&ae.north&&(ae!=null&&ae.south)&&($=Math.min($,F.z0),ie=Math.max(ie,F.z1))}B.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:y-E,x1:y,z0:$,z1:ie,width:E})}const H=[...b,...B],ne=[],oe=new Map;for(const E of i){const $=d.get(E.id)||{north:!1,south:!1,west:!1};let ie=null;for(const F of b)if(!(Ci(E.x0,E.x1,F.x0,F.x1)<.5)){if(!$.south){const ae=Math.abs(E.z1-F.z0);ae<.6&&(!ie||ae<ie.distance)&&(ie={distance:ae,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:F.index})}if(!$.north){const ae=Math.abs(E.z0-F.z1);ae<.6&&(!ie||ae<ie.distance)&&(ie={distance:ae,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:F.index})}}if(!ie&&!$.west&&B.length>0){const F=B[0];Math.abs(E.x0-F.x1)<.6&&Ci(E.z0,E.z1,F.z0,F.z1)>$m&&(ie={distance:Math.abs(E.x0-F.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(ie){const F={id:E.id,x:ie.x,z:ie.z,side:ie.side,wallSide:ie.wallSide,corridorIndex:ie.corridorIndex};ne.push(F),oe.set(E.id,F)}}let J=!1,L="";if(A)J=!0,L="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&ne.length<i.length)J=!0,L="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of b){const $=ne.filter(F=>F.corridorIndex===E.index&&F.wallSide==="south").length,ie=ne.filter(F=>F.corridorIndex===E.index&&F.wallSide==="north").length;if(Math.abs($-ie)>=2){J=!0,L="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:b,transversalBands:B,corridorBands:H,doors:ne,doorBySector:oe,hasLayoutWarning:J,layoutWarningReason:L}}function qv(e=[],r=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(h=>lr(h)===d),m=f.length>0?f:e,y=Im(d),b=Am(m,d),{boxes:O,horizontalBands:A,transversalBands:B,corridorBands:H,doors:ne,doorBySector:oe}=b,J=[],L=new Map,V=Vb/2,E=$m/2,$=(h,ke,Re,xe)=>{ke-h>.04&&xe-Re>.04&&J.push({minX:h,maxX:ke,minZ:Re,maxZ:xe})};for(const h of O){const ke=oe.get(h.id)||null,Re=(ke==null?void 0:ke.wallSide)||null,xe=Re==="south",G=Re==="north",re=Re==="west";if(G){const Y=ke.x;$(h.x0,Y-E,h.z0-V,h.z0+V),$(Y+E,h.x1,h.z0-V,h.z0+V)}else $(h.x0,h.x1,h.z0-V,h.z0+V);if(xe){const Y=ke.x;$(h.x0,Y-E,h.z1-V,h.z1+V),$(Y+E,h.x1,h.z1-V,h.z1+V)}else $(h.x0,h.x1,h.z1-V,h.z1+V);if(re){const Y=ke.z;$(h.x0-V,h.x0+V,h.z0,Y-E),$(h.x0-V,h.x0+V,Y+E,h.z1)}else $(h.x0-V,h.x0+V,h.z0,h.z1);$(h.x1-V,h.x1+V,h.z0,h.z1);const ze=h.roomTheme==="MEET";let Be=h.bx,_e=h.bz,_=h.bx,R=h.bz;re?(Be=h.x0+Math.min(1.02,h.w*.2),_e=h.bz,_=h.bx+h.w*.25,R=h.bz):G?(Be=ke?ke.x:h.bx,_e=h.z0+Math.min(1.02,h.d*.22),_=ze?h.bx:Be,R=h.bz+h.d*.28):(Be=ke?ke.x:h.bx,_e=h.z1-Math.min(1.02,h.d*.22),_=ze?h.bx:Be,R=h.bz-h.d*.28),L.set(h.id,{sectorId:h.id,name:h.name,floorLevel:h.floorLevel,floorY:h.floorY,doorWallSide:Re,entry:[Be,h.floorY+1.62,_e],lookAt:[_,h.floorY+1.32,R],box:h})}const ie=B[0]||null;for(const h of A){!!ie&&Math.abs(h.x0-ie.x1)<.45&&Ci(h.z0,h.z1,ie.z0,ie.z1)>.6||$(h.x0-V,h.x0+V,h.z0,h.z1),$(h.x1-V,h.x1+V,h.z0,h.z1);const Re=O.filter(G=>Math.abs(G.z1-h.z0)<.45).map(G=>[G.x0,G.x1]);for(const[G,re]of yu(h.x0,h.x1,Re))$(G,re,h.z0-V,h.z0+V);const xe=O.filter(G=>Math.abs(G.z0-h.z1)<.45).map(G=>[G.x0,G.x1]);for(const[G,re]of yu(h.x0,h.x1,xe))$(G,re,h.z1-V,h.z1+V)}for(const h of B){$(h.x0-V,h.x0+V,h.z0,h.z1),$(h.x0,h.x1,h.z0-V,h.z0+V),$(h.x0,h.x1,h.z1-V,h.z1+V);const ke=[...A.filter(Re=>Math.abs(Re.x0-h.x1)<.45).map(Re=>[Re.z0,Re.z1]),...O.filter(Re=>Math.abs(Re.x0-h.x1)<.45).map(Re=>[Re.z0,Re.z1])];for(const[Re,xe]of yu(h.z0,h.z1,ke))$(h.x1-V,h.x1+V,Re,xe)}let F=1/0,ae=-1/0,W=1/0,fe=-1/0;for(const h of O)F=Math.min(F,h.x0),ae=Math.max(ae,h.x1),W=Math.min(W,h.z0),fe=Math.max(fe,h.z1);for(const h of H)F=Math.min(F,h.x0),ae=Math.max(ae,h.x1),W=Math.min(W,h.z0),fe=Math.max(fe,h.z1);return Number.isFinite(F)||(F=-9,ae=9,W=-6,fe=6),{floorLevel:d,baseY:y,topology:b,horizontalBands:A,transversalBands:B,corridorBands:H,doors:ne,wallColliders:J,roomEntries:L,roomBoxes:O,walkBounds:{minX:F+.32,maxX:ae-.32,minZ:W+.32,maxZ:fe-.32}}}function Yv(e,r,i=[],l=[],d=null){const f=d!=null?i.filter(m=>lr(m)===Number(d)):i;for(const m of f){const y=Rm(m);if(e>=y.x0&&e<=y.x1&&r>=y.z0&&r<=y.z1)return{type:"SECTOR",sectorId:y.id,name:y.name,floorLevel:y.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&r>=m.z0&&r<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const Gb=k.lazy(()=>Bs(()=>import("./DigitalTwin3D-UUCPqOxM.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),qb=k.lazy(()=>Bs(()=>import("./ModelShowcase-DU7BtZxy.js"),__vite__mapDeps([2,1]))),Yb=k.lazy(()=>Bs(()=>import("./InventoryView-HLFPq8Al.js"),[]).then(e=>({default:e.InventoryView}))),Kb=k.lazy(()=>Bs(()=>import("./MonitoringAuditView-DVh-Cvgw.js"),[]).then(e=>({default:e.MonitoringAuditView}))),Qb=k.lazy(()=>Bs(()=>import("./SettingsView-7a0t5p7D.js"),[]).then(e=>({default:e.SettingsView}))),Xb=k.lazy(()=>Bs(()=>import("./NetworkOverviewView-Cn8g8Dyg.js"),[]).then(e=>({default:e.NetworkOverviewView}))),Jb=k.lazy(()=>Bs(()=>import("./MessagesInboxView-L6oECPEm.js"),[])),Zb={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function Tm(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function ev(e){const r=Tm(e).split(/\s+/).filter(Boolean);return r.length===0?"TI":r.length===1?r[0].slice(0,2).toUpperCase():`${r[0][0]}${r[r.length-1][0]}`.toUpperCase()}const tv=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,nv=N.header`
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
`,rv=N.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,wo=N.button`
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
`,sv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  background: ${({theme:e})=>e.colors.bgCanvas};
`,ov=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,iv=N.div`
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
`,Ih=N.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,av=N.nav`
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
`;const lv=N.div`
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
`;const qa=N.button`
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
`,cv=N.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,Ts=N.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,uv=N.div`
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
`,dv=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,pv=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,fv=N.div`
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
`,hv=N.button`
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
`,mv=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,bu=N.button`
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
`,gv=N.div`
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
`,jn=N.button`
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
`,xv=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,yv=N.button`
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
`,bv=N.aside`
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
`,vu=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,wu=N.div`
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
`,vv=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Ya=N.div`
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
`,Su=N.button`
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
`,wi=N.button`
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
`,wv=N.div`
  display: flex;
  flex-direction: column;
`,Sv=N.div`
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
`,jv=N.button`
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
`,Rh=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,kv=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Nv=N.button`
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
`,Ev=N.footer`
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
`,_v=N.div`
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
`,Cv=N.button`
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
`,$v=N.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Iv=N.div`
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
`,Rv=N.button`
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
`,Av=N.button`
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
`,Hu=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Ah=86400;function ju(e,r){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((r-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Ah?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=Ah?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function So(e){const r=Math.max(0,Math.floor(Number(e||0)));if(r<60)return`${r}s`;const i=Math.floor(r/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Uu="rmm.authToken";function Th(){try{return window.sessionStorage.getItem(Uu)||null}catch{return null}}function ku(e){try{e?window.sessionStorage.setItem(Uu,e):window.sessionStorage.removeItem(Uu)}catch{}}function Tv(){const e=k.useMemo(()=>{const r=new URLSearchParams(window.location.search);return r.get("showcase")!=="1"?null:{angle:r.get("angle")||"iso"}},[]);return e?s.jsxs(el,{theme:de,children:[s.jsx(tl,{}),s.jsx(k.Suspense,{fallback:s.jsx(Hu,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(qb,{angle:e.angle})})]}):s.jsx(Pv,{})}function Pv(){var Ur,Vr,Jn,Fi,Lo,Wr;const[e,r]=k.useState({token:null,user:null,checking:!0}),[i,l]=k.useState(""),[d,f]=k.useState({open:!1,busy:!1,resultMsg:""}),[m,y]=k.useState([]),[b,O]=k.useState(1),[A,B]=k.useState([]),[H,ne]=k.useState("MAP"),[oe,J]=k.useState(null),[L,V]=k.useState(null),[E,$]=k.useState(null),[ie,F]=k.useState(null),[ae,W]=k.useState(null),[fe,h]=k.useState(null),[ke,Re]=k.useState(null),[xe,G]=k.useState(null),[re,ze]=k.useState(null),[Be,_e]=k.useState(null),[_,R]=k.useState([]),[Y,v]=k.useState([]),[z,be]=k.useState([]),[ce,ye]=k.useState(!1),[ue,Z]=k.useState("ISO"),[pe,Ce]=k.useState("ALL"),[M,Ue]=k.useState(0),qe=k.useRef(ue);qe.current=ue;const[lt,_t]=k.useState(()=>{var x;try{const U=window.localStorage.getItem("rmm.twinQuality");if(U==="FAST"||U==="BALANCED"||U==="HIGH")return U;const S=Number(((x=window.navigator)==null?void 0:x.hardwareConcurrency)||8);return S<=2?"FAST":S<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[De,ct]=k.useState("ALL"),[on,Dt]=k.useState(null),[Bt,vt]=k.useState(0),[St,Ct]=k.useState(0),[an,Jt]=k.useState([]),[hn,ft]=k.useState([]),[mn,Zt]=k.useState(0),[Vt,$t]=k.useState(null),[Pt,Ze]=k.useState(null),[Gn,ee]=k.useState(null),[kn,qn]=k.useState(null),[Nn,Yn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[ut,q]=k.useState(""),[He,yt]=k.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[Wt,hs]=k.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),ms=k.useRef(b),En=k.useRef(xe);k.useEffect(()=>{ms.current=b},[b]),k.useEffect(()=>{En.current=xe},[xe]);const[_n,Cn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});k.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",_n||"ALL")}catch{}},[_n]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",He?"1":"0")}catch{}},[He]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Nn?"1":"0")}catch{}},[Nn]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Wt?"1":"0")}catch{}},[Wt]);const[$n,In]=k.useState(Date.now()),[gs,ur]=k.useState(()=>Date.now()),[Kn,jr]=k.useState({furniture:!0,labels:!0}),[Rn,kr]=k.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Qn=k.useCallback((x="")=>{const U=Th();U&&Fe.logout(U),ku(null),r({token:null,user:null,checking:!1}),ye(!1),y([]),B([]),ne("MAP"),_e(null),R([]),be([]),l(x)},[]),dr=k.useCallback(async()=>{if(e.token)try{await Fe.downloadAgentInstaller(e.token)}catch(x){(x==null?void 0:x.status)===401&&Qn("Sua sessão expirou. Faça login novamente.")}},[e.token,Qn]),Po=k.useCallback(async(x,U)=>{const S=await Fe.login(x,U);return ku(S.token),l(""),r({token:S.token,user:S.user,checking:!1}),S},[]);k.useEffect(()=>{const x=Th();if(!x){r({token:null,user:null,checking:!1});return}Fe.getMe(x).then(U=>{r({token:x,user:U.user,checking:!1})}).catch(()=>{ku(null),r({token:null,user:null,checking:!1})})},[]);const Fr=((Ur=e.user)==null?void 0:Ur.role)==="ADMIN_N2"||((Vr=e.user)==null?void 0:Vr.role)==="TECH_N1",en=(x,U=null)=>{kr({isOpen:!0,mode:x,targetSector:U})},xs=()=>{kr(x=>({...x,isOpen:!1}))};k.useEffect(()=>{const x=setInterval(()=>In(Date.now()),1e3),U=setInterval(()=>ur(Date.now()),3e4);return()=>{clearInterval(x),clearInterval(U)}},[]);const Dr=x=>{jr(U=>({...U,[x]:!U[x]}))},nt=k.useCallback(async(x,U,S)=>{var D;try{const[le,ge,Te,qt,rt]=await Promise.all([Fe.getUnits(x),Fe.getMachines(x),Fe.getTaskCatalog(x),Fe.getAlerts(x),Fe.getNetworkDevices(x).catch(()=>({devices:[],open_alerts:[]}))]),Zn=ge.machines||[],Gs=Zn.filter(zn=>Number(zn.unit_id)===Number(U));y(le.units||[]),B(Zn),v(Te.tasks||[]),be(qt.alerts||[]),Jt(rt.devices||[]),ft(rt.open_alerts||[]);const Er=S&&Gs.some(zn=>zn.id===Number(S))?S:((D=Gs[0])==null?void 0:D.id)||null;if(Er){const[zn,Oo]=await Promise.all([Fe.getMachineDiagnostics(x,Er),Fe.getMachineMessages(x,Er).catch(()=>({messages:[]}))]);_e(zn),R(Oo.messages||[])}else _e(null),R([])}catch(le){if((le==null?void 0:le.status)===401){Qn("Sua sessão expirou. Faça login novamente.");return}throw le}},[Qn]);k.useEffect(()=>{e.token&&Fe.getAgentVersionInfo().then(x=>J(x)).catch(()=>{})},[e.token]),k.useEffect(()=>{if(!e.token)return;const x=e.token,U=v1(x,{onConnect:()=>ye(!0),onDisconnect:()=>ye(!1),onMachineUpdated:S=>{const D=Number(ms.current),le=Number(S.unit_id),ge=D>0&&le===D;B(Te=>Te.some(rt=>rt.id===S.id)?Te.map(rt=>rt.id===S.id?S:rt):[...Te,S]),_e(Te=>!Te||!Te.machine?Te:Te.machine.id===S.id?ge?{...Te,machine:S}:null:Te),Fe.getUnits(x).then(Te=>y(Te.units||[])).catch(()=>{})},onMachineDeleted:({id:S})=>{B(D=>D.filter(le=>le.id!==Number(S))),_e(D=>{var le;return((le=D==null?void 0:D.machine)==null?void 0:le.id)===Number(S)?null:D}),Fe.getUnits(x).then(D=>y(D.units||[])).catch(()=>{})},onAlertTriggered:S=>{be(D=>[S,...D.filter(le=>le.id!==S.id).slice(0,99)])},onTaskUpdated:S=>{S&&Re({event:S,nonce:Date.now()});const D=En.current;S&&S.machine_id&&_e(le=>{var rt;if(!le||Number((rt=le.machine)==null?void 0:rt.id)!==Number(S.machine_id))return le;const ge=le.tasks||[],qt=ge.some(Zn=>Zn.task_id===S.task_id)?ge.map(Zn=>Zn.task_id===S.task_id?S:Zn):[S,...ge];return{...le,tasks:qt}}),S!=null&&S.machine_id&&Number(S.machine_id)===Number(D)&&Fe.getMachineDiagnostics(x,S.machine_id).then(le=>{Number(En.current)===Number(S.machine_id)&&_e(le)}).catch(()=>{})},onAgentMessage:S=>{if(!S||!S.machine_id)return;const D=Number(S.machine_id);F({event:S,nonce:Date.now()}),B(ge=>ge.map(Te=>Number(Te.id)!==D?Te:S.direction==="CLIENT_TO_SERVER"?{...Te,pending_messages_count:Math.max(0,Number(Te.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||Te.last_client_message_id||null}:S.direction==="SERVER_TO_CLIENT"?{...Te,pending_messages_count:0}:Te)),Fe.getUnits(x).then(ge=>y(ge.units||[])).catch(()=>{});const le=Number(En.current);!le||D!==le||R(ge=>S.id!==void 0&&ge.some(Te=>Te.id===S.id)?ge:[...ge,S])},onAgentMessagesAck:S=>{if(!S||!S.machine_id)return;const D=Number(S.machine_id);W({event:S,nonce:Date.now()}),B(le=>le.map(ge=>Number(ge.id)===D?{...ge,pending_messages_count:0}:ge)),Fe.getUnits(x).then(le=>y(le.units||[])).catch(()=>{})},onAgentMessagesDelivered:S=>{if(!S||!S.machine_id)return;const D=Number(S.machine_id);if(h({event:S,nonce:Date.now()}),Number(En.current)===D&&Array.isArray(S.message_ids)){const le=new Set(S.message_ids.map(ge=>Number(ge)));R(ge=>ge.map(Te=>le.has(Number(Te.id))?{...Te,delivered_to_agent:1}:Te))}},onUnitsUpdated:S=>{Array.isArray(S==null?void 0:S.units)&&y(S.units)},onAuditCreated:S=>{S&&S.id&&V(S)},onPoliciesUpdated:()=>{vt(S=>S+1)},onPolicyMachineSynced:()=>{vt(S=>S+1)},onRemoteConfigUpdated:()=>{Ct(S=>S+1)},onRemoteSessionUpdated:()=>{Ct(S=>S+1)},onRemoteMachineUpdated:()=>{Ct(S=>S+1)},onNetworkDeviceUpdated:S=>{if(Zt(D=>D+1),(S==null?void 0:S.action)==="deleted"&&S.device_id){Jt(D=>D.filter(le=>Number(le.id)!==Number(S.device_id)));return}S!=null&&S.device&&Jt(D=>D.some(ge=>Number(ge.id)===Number(S.device.id))?D.map(ge=>Number(ge.id)===Number(S.device.id)?S.device:ge):[S.device,...D])},onNetworkDiscoveryCompleted:S=>{$t({...S,nonce:Date.now()})},onNetworkAlert:S=>{Zt(D=>D+1),S!=null&&S.alert&&ft(D=>{const le=Number(S.alert.id);return S.action==="resolved"?D.filter(Te=>Number(Te.id)!==le):D.some(Te=>Number(Te.id)===le)?D.map(Te=>Number(Te.id)===le?S.alert:Te):[S.alert,...D]})},onNetworkProbeUpdated:()=>{Zt(S=>S+1)},onNetworkPrintUpdated:()=>{Zt(S=>S+1)}});return()=>{U.close()}},[e.token]),k.useEffect(()=>{if(!e.token)return;nt(e.token,b,xe).catch(()=>{});const x=setInterval(()=>{nt(e.token,b,xe).catch(()=>{})},12e3);return()=>clearInterval(x)},[e.token,b,xe,nt]),k.useEffect(()=>{m.length>0&&!m.some(x=>x.id===Number(b))&&(O(m[0].id),ze(null),G(null),_e(null))},[m,b]);const It=k.useMemo(()=>A.filter(x=>Number(x.unit_id)===Number(b)),[A,b]),ys=k.useMemo(()=>an.filter(x=>Number(x.unit_id)===Number(b)),[an,b]),Ae=m.find(x=>x.id===Number(b))||m[0],gn=k.useMemo(()=>vo((Ae==null?void 0:Ae.sectors)||[]),[Ae==null?void 0:Ae.sectors]),Br=gn.length>1,Nr=k.useRef(Ae);Nr.current=Ae,k.useEffect(()=>{Ce(gn.length>1?"ALL":gn[0]||1)},[Ae==null?void 0:Ae.id,gn.length]);const et=k.useCallback(x=>{var D;if(!(x!=null&&x.sector_id))return;const U=((D=Nr.current)==null?void 0:D.sectors)||[];if(vo(U).length<=1)return;const S=U.find(le=>Number(le.id)===Number(x.sector_id));S&&Ce(lr(S))},[]),An=It.find(x=>x.id===Number(xe))||It[0]||null,P=k.useMemo(()=>((Ae==null?void 0:Ae.sectors)||[]).find(x=>x.id===Number(re))||null,[Ae,re]),se=k.useMemo(()=>{const x=z.filter(S=>S.status!=="RESOLVED").length,U=A.filter(S=>ju(S,$n).isInactive24h?!z.some(le=>Number(le.machine_id)===Number(S.id)&&le.metric_name==="INACTIVITY_24H"&&le.status!=="RESOLVED"):!1).length;return x+U},[z,A,$n]),ve=k.useMemo(()=>A.reduce((x,U)=>x+Math.max(0,Number(U.pending_messages_count||0)),0),[A]);k.useEffect(()=>{document.title=ve>0?`(${ve}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[ve]);const Le=gs,Ie=k.useMemo(()=>mb(It,Le),[It,Le]),jt=k.useMemo(()=>{let x=It;if(De!=="ALL"&&(x=x.filter(S=>hb(S,De,Le))),!ut.trim())return x;const U=ut.toLowerCase();return x.filter(S=>String(S.hostname||"").toLowerCase().includes(U)||String(S.ip_address||"").toLowerCase().includes(U)||String(S.sector_name||"").toLowerCase().includes(U))},[It,De,Le,ut]),ht=m.reduce((x,U)=>{var S,D,le,ge,Te;return{total:x.total+(((S=U.summary)==null?void 0:S.total)||0),NORMAL:x.NORMAL+(((D=U.summary)==null?void 0:D.NORMAL)||0),WARNING:x.WARNING+(((le=U.summary)==null?void 0:le.WARNING)||0),CRITICAL:x.CRITICAL+(((ge=U.summary)==null?void 0:ge.CRITICAL)||0),OFFLINE:x.OFFLINE+(((Te=U.summary)==null?void 0:Te.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function xn(x){const U=await Fe.dispatchAuthorizedTask(e.token,x);return await nt(e.token,b,x.machineId),U}async function Xe(x,U){return(await Fe.getApprovedPrinters(e.token,x,U)).printers||[]}async function tt(x){const U=await Fe.refreshMachineTelemetryNow(e.token,x);return await nt(e.token,b,x),U}async function yn(x){const U=await Fe.updateMachineAgent(e.token,x);return await nt(e.token,b,x),U}async function pr(){f(x=>({...x,busy:!0,resultMsg:""}));try{const x=await Fe.updateAllAgents(e.token);await nt(e.token,b,xe),f({open:!0,busy:!1,resultMsg:x.message||"Ordem de atualização enviada para todas as máquinas."})}catch(x){f({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${x.message}`})}}async function Tn(x,U){const S=await Fe.sendMachineMessage(e.token,x,U);return await nt(e.token,b,x),S}async function Gt(x,{unitId:U,sectorId:S}){const D=await Fe.updateMachineLocation(e.token,x,{unitId:U,sectorId:S}),le=H==="MAP"?Number(U):b;return H==="MAP"&&O(Number(U)),await nt(e.token,le,x),D}async function Xn(x,U){const S=await Fe.revokeMachine(e.token,x,U,U?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await nt(e.token,b,xe),S}function Pn(x){if(!x)return;const U=m.find(S=>Number(S.id)===Number(x.unit_id));if(x.unit_id&&O(Number(x.unit_id)),U&&vo(U.sectors||[]).length>1){const S=(U.sectors||[]).find(D=>Number(D.id)===Number(x.sector_id));S&&setTimeout(()=>Ce(lr(S)),0)}G(Number(x.id)),ze(null),Z("FOCUS"),ne("MAP")}function bs(x){x&&(O(Number(x.id)),Cn(_o(x)),G(null),ze(null),ct("ALL"),_e(null),Z("ISO"),ne("MAP"))}function Hs(x,U){!x||!U||(O(Number(x.id)),Cn(_o(x)),G(Number(U.id)),$({machineId:Number(U.id),nonce:Date.now()}),ne("MESSAGES"))}const dt=k.useCallback(x=>{x&&(G(x.id),et(x),qe.current!=="FIRST_PERSON"&&(ze(null),Z("FOCUS")))},[et]),Mt=k.useCallback(x=>{x&&(G(x.id),et(x),qe.current!=="FIRST_PERSON"&&(ze(null),Z("FOCUS")),Dt({tab:"CHAT",nonce:Date.now()}))},[et]),Hr=k.useCallback(x=>{var U;x&&(vo(((U=Nr.current)==null?void 0:U.sectors)||[]).length>1&&Ce(lr(x)),ze(Number(x.id)),Z("SECTOR"))},[]),Mn=k.useCallback(x=>{var U;x!=null&&x.id&&(ze(Number(x.id)),vo(((U=Nr.current)==null?void 0:U.sectors)||[]).length>1&&Ce(lr(x))),Ue(S=>S+1),Z("FIRST_PERSON")},[]),fr=k.useCallback(()=>{ze(null),Z("ISO")},[]),vs=k.useCallback(()=>{qe.current!=="FREE"&&qe.current!=="FIRST_PERSON"&&Z("FREE")},[]);k.useEffect(()=>{if(H!=="MAP"||ue!=="FIRST_PERSON")return;const x=U=>{var D;if(U.key!=="Escape")return;const S=(((D=document.activeElement)==null?void 0:D.tagName)||"").toUpperCase();S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||Rn.open||d.open||(U.preventDefault(),fr())};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[H,ue,Rn.open,d.open,fr]);async function Ye(x){await Fe.deleteMachine(e.token,x),G(null),await nt(e.token,b,null)}async function zi(x){var D;const U=await Fe.createUnit(e.token,x);Array.isArray(U.units)&&y(U.units);const S=((D=U.unit)==null?void 0:D.id)||b;if(U.unit&&_n!=="ALL"){const le=_o(U.unit);le!==_n&&Cn(le)}return O(S),G(null),ze(null),_e(null),Z("ISO"),await nt(e.token,S,null),U}async function Li(x,U){const S=await Fe.updateUnit(e.token,x,U);return Array.isArray(S.units)&&y(S.units),await nt(e.token,b,xe),S}const[Us,Mo]=k.useState(!1),zo=k.useMemo(()=>{const x=(Ae==null?void 0:Ae.sectors)||[];if(x.length<2)return{hasWarning:!1,reason:""};const U=vo(x);for(const S of U){const D=x.filter(ge=>lr(ge)===S),le=Am(D,S);if(le.hasLayoutWarning)return{hasWarning:!0,reason:le.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Ae]);async function Oi(x){const U=await Fe.applyCorporateTemplate(e.token,x);return Array.isArray(U.units)&&y(U.units),Ce("ALL"),ze(null),Z("ISO"),await nt(e.token,Number(x),null),U}async function Vs(x,U=null){Mo(!0);try{const S=await Fe.reorganizeUnitLayout(e.token,x,{floorLevel:U});return Array.isArray(S.units)&&y(S.units),ze(null),ue==="FIRST_PERSON"&&Z("ISO"),await nt(e.token,Number(x),xe),S}finally{Mo(!1)}}async function Ws(x,U){var ge;const S=await Fe.deleteUnit(e.token,x,U),D=Array.isArray(S.units)?S.units:[];y(D);const le=S.target_unit_id||((ge=D[0])==null?void 0:ge.id)||1;return O(le),G(null),ze(null),_e(null),Z("ISO"),await nt(e.token,le,null),S}async function hr(x,U){var D;const S=await Fe.createSector(e.token,x,U);return Array.isArray(S.units)&&y(S.units),(D=S.sector)!=null&&D.id&&(ze(S.sector.id),Z("SECTOR")),await nt(e.token,b,xe),S}async function mr(x,U){const S=await Fe.updateSector(e.token,x,U);return Array.isArray(S.units)&&y(S.units),await nt(e.token,b,xe),S}async function gr(x,U){const S=await Fe.deleteSector(e.token,x,U);return Array.isArray(S.units)&&y(S.units),Number(re)===Number(x)&&(ze(null),Z("ISO")),await nt(e.token,b,xe),S}return e.checking?s.jsxs(el,{theme:de,children:[s.jsx(tl,{}),s.jsx(Hu,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?s.jsxs(el,{theme:de,children:[s.jsx(tl,{}),s.jsx(sy,{onAuthenticated:Po,sessionNotice:i})]}):s.jsxs(el,{theme:de,children:[s.jsx(tl,{}),H==="MAP"&&s.jsx(k.Suspense,{fallback:s.jsx(Hu,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(Gb,{activeUnit:Ae,machines:It,networkDevices:ys,selectedMachine:An,selectedNetworkDeviceId:Pt,selectedSector:P,activeFloor:pe,activeFilter:De,nowTimestamp:Le,cameraMode:ue,fpEntryNonce:M,qualityMode:lt,sceneLayers:Kn,onUserOrbit:vs,onSelectMachine:dt,onSelectNetworkDevice:x=>Ze((x==null?void 0:x.id)||null),onOpenMachineChat:Mt,onSelectSector:Hr,onEnterSector:Mn,onExitToOverview:fr})}),s.jsxs(tv,{children:[s.jsxs(nv,{children:[s.jsxs(iv,{children:[s.jsx(Fu,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(Ih,{$color:ce?de.colors.status.NORMAL:de.colors.status.WARNING}),s.jsx("span",{children:ce?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(rv,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs(wo,{type:"button",$active:H==="NETWORK","aria-current":H==="NETWORK"?"page":void 0,onClick:()=>ne("NETWORK"),children:[s.jsx(Sl,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs(wo,{type:"button",$active:H==="MAP","aria-current":H==="MAP"?"page":void 0,onClick:()=>ne("MAP"),children:[s.jsx(I1,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs(wo,{type:"button",$active:H==="MESSAGES","aria-current":H==="MESSAGES"?"page":void 0,onClick:()=>ne("MESSAGES"),"data-testid":"nav-messages-tab",children:[s.jsx(Ei,{size:13}),s.jsx("span",{children:"Mensagens"}),ve>0&&s.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:ve})]}),s.jsxs(wo,{type:"button",$active:H==="INVENTORY","aria-current":H==="INVENTORY"?"page":void 0,onClick:()=>ne("INVENTORY"),children:[s.jsx(R1,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs(wo,{type:"button",$active:H==="MONITORING","aria-current":H==="MONITORING"?"page":void 0,onClick:()=>ne("MONITORING"),children:[s.jsx(A1,{size:13}),s.jsx("span",{children:"Monitoramento"}),se>0&&s.jsx("span",{className:"m-badge",children:se})]}),s.jsxs(wo,{type:"button",$active:H==="SETTINGS","aria-current":H==="SETTINGS"?"page":void 0,onClick:()=>ne("SETTINGS"),children:[s.jsx(T1,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),H==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(av,{"aria-label":"Unidades de Saúde",children:[s.jsx(Ib,{units:m,selectedUnitId:b,neighborhoodFilter:_n,onNeighborhoodFilterChange:Cn,onSelectUnit:x=>{O(x),G(null),ze(null),ct("ALL"),_e(null),Z("ISO")}}),Fr&&s.jsxs(lv,{children:[s.jsx(qa,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>en("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(Jf,{size:14})}),Ae&&s.jsx(qa,{type:"button",$iconOnly:!0,onClick:()=>en("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Du,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(cv,{children:[s.jsxs(qa,{type:"button",onClick:dr,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(w1,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Jn=e.user)==null?void 0:Jn.role)==="ADMIN_N2"&&s.jsxs(qa,{type:"button",$accent:!0,onClick:()=>f({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(Sm,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(uv,{title:e.user.email,children:[s.jsx("span",{className:"u-avatar",children:ev(e.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:Tm(e.user.name)}),s.jsx("span",{className:"u-role",children:Zb[e.user.role]||e.user.role})]}),s.jsx(wi,{type:"button",$danger:!0,onClick:()=>Qn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(S1,{size:14})})]})]})]}),H==="MAP"?s.jsxs(dv,{children:[s.jsxs(pv,{children:[s.jsx(gv,{children:Nn?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:de.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:de.colors.textSecondary,padding:"0 8px"},children:`3D · ${ue}`}),s.jsxs(jn,{type:"button",onClick:()=>Yn(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(al,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(jn,{type:"button",$active:ue==="ISO",onClick:()=>{ze(null),Z("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx(jn,{type:"button",$active:ue==="TOP",onClick:()=>Z("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs(jn,{type:"button",$active:ue==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(ue==="FIRST_PERSON")fr();else{const x=P||((Ae==null?void 0:Ae.sectors)||[]).find(U=>Number(U.id)===Number(An==null?void 0:An.sector_id))||((Ae==null?void 0:Ae.sectors)||[])[0]||null;Mn(x)}},title:ue==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(th,{size:13}),s.jsx("span",{children:ue==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx(jn,{type:"button",$active:ue==="FOCUS",onClick:()=>Z("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx(jn,{type:"button",$active:ue==="ORBIT",onClick:()=>Z(x=>x==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Br&&s.jsxs(s.Fragment,{children:[s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(jn,{type:"button","data-floor-btn":"ALL",$active:pe==="ALL",onClick:()=>{Ce("ALL"),ze(null),(ue==="FIRST_PERSON"||ue==="SECTOR")&&Z("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",gn.length,")"]}),gn.map(x=>s.jsxs(jn,{type:"button","data-floor-btn":String(x),$active:Number(pe)===x,onClick:()=>{Ce(x),ze(null),(ue==="FIRST_PERSON"||ue==="SECTOR")&&Z("ISO")},title:`Exibir ${x}º andar em corte aberto`,children:[x,"º Andar"]},`fl-btn-${x}`))]}),s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(jn,{type:"button",$active:Kn.furniture,onClick:()=>Dr("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(E1,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(jn,{type:"button",$active:Kn.labels,onClick:()=>Dr("labels"),title:"Alternar rótulos das estações",children:[s.jsx(_1,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs(jn,{type:"button","data-quality-toggle":"true",$active:lt==="HIGH",onClick:()=>{_t(x=>{const U=x==="HIGH"?"BALANCED":x==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",U)}catch{}return U})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[s.jsx(_m,{size:13}),s.jsx("span",{children:lt==="HIGH"?"Realista":lt==="BALANCED"?"Equilibrado":"Fluido"})]}),((Fi=e.user)==null?void 0:Fi.role)==="ADMIN_N2"&&Ae&&zo.hasWarning&&s.jsxs(s.Fragment,{children:[s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(jn,{type:"button","data-reorganize-layout":"true",disabled:Us,onClick:()=>Vs(Ae.id),title:`${zo.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[s.jsx(Ds,{size:13}),s.jsx("span",{children:Us?"Organizando...":"Organizar corredores"})]})]}),s.jsx(Ts,{"aria-hidden":"true"}),s.jsx(jn,{type:"button",onClick:()=>Yn(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(al,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Nn||De!=="ALL")&&s.jsxs(fv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[fb.filter(x=>x.id!=="IDLE"||Ie.supportsIdleCount>0||Ie.idle>0).map(x=>{const U={ALL:Ie.total,ONLINE:Ie.online,WARNING:Ie.warning,CRITICAL:Ie.critical,OFFLINE:Ie.offline,OFFLINE_24H:Ie.offline24h,IDLE:Ie.idle,MESSAGES:Ie.withMessages},S={ALL:{dot:de.colors.textSecondary,tone:de.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:xt.NORMAL.accent,tone:xt.NORMAL.text,bg:xt.NORMAL.pillBg},WARNING:{dot:xt.WARNING.accent,tone:xt.WARNING.text,bg:xt.WARNING.pillBg},CRITICAL:{dot:xt.CRITICAL.accent,tone:xt.CRITICAL.text,bg:xt.CRITICAL.pillBg},OFFLINE:{dot:xt.OFFLINE.accent,tone:xt.OFFLINE.text,bg:xt.OFFLINE.pillBg},OFFLINE_24H:{dot:xt.OFFLINE_24H.accent,tone:xt.OFFLINE_24H.text,bg:xt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:_i,tone:_i,bg:"rgba(15, 118, 110, 0.12)"}},D=S[x.id]||S.ALL,le=U[x.id]??0,ge=De===x.id;return s.jsxs(hv,{type:"button","data-map-filter":x.id,$active:ge,$zero:le===0&&x.id!=="ALL",$dot:D.dot,$tone:D.tone,$activeBg:D.bg,"aria-pressed":ge,onClick:()=>ct(Te=>Te===x.id&&x.id!=="ALL"?"ALL":x.id),children:[x.id==="MESSAGES"?s.jsx(Ei,{size:11}):x.id==="OFFLINE_24H"?s.jsx(fs,{size:11}):x.id==="IDLE"?s.jsx(eh,{size:11}):x.id==="CRITICAL"?s.jsx(z1,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:x.label}),s.jsx("span",{className:"f-cnt",children:le})]},x.id)}),De!=="ALL"&&s.jsxs(Su,{type:"button",onClick:()=>ct("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Zf,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(xv,{children:[(()=>{const U=[...It.map(D=>({machine:D,info:ju(D,$n)})).filter(({info:D})=>D.isInactive24h).filter(({machine:D})=>!z.some(le=>Number(le.machine_id)===Number(D.id)&&le.metric_name==="INACTIVITY_24H"&&le.status!=="RESOLVED")).map(({machine:D,info:le})=>({id:`live-inact-${D.id}`,machine_id:D.id,hostname:D.hostname,unit_name:D.unit_name||(Ae==null?void 0:Ae.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:le.mode==="OFFLINE"?`Sem comunicação há ${So(le.seconds)} (>24h).`:`Ligado sem interação há ${So(le.seconds)} (>24h).`})),...z],S=U.filter(D=>D.status!=="RESOLVED").length;return Wt?s.jsxs(yv,{type:"button",onClick:()=>hs(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(C1,{size:15}),s.jsx("span",{children:"Painel"}),S>0&&s.jsx("span",{className:"alert-pill",children:S})]}):s.jsxs(bv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(vu,{children:[s.jsxs(wu,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${ht.total} PCs`,children:[Ie.total," PCs"]}),s.jsx(wi,{type:"button",onClick:()=>hs(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(id,{size:14})})]})]}),s.jsxs(vv,{children:[s.jsxs(Ya,{$color:de.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:Ie.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(Ya,{$color:de.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:Ie.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(Ya,{$color:de.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:Ie.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(Ya,{$color:de.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:Ie.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Ie.offline24h>0||Ie.totalPendingMessages>0||Ie.idle>0)&&s.jsxs(mv,{children:[Ie.offline24h>0&&s.jsxs(bu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>ct(D=>D==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(fs,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:Ie.offline24h})]})]}),Ie.totalPendingMessages>0&&s.jsxs(bu,{type:"button",$color:_i,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>ct(D=>D==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(Ei,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:Ie.totalPendingMessages})]})]}),Ie.idle>0&&s.jsxs(bu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>ct(D=>D==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(eh,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:Ie.idle})]})]})]})]}),s.jsxs(vu,{children:[s.jsxs(wu,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",((Ae==null?void 0:Ae.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[re&&s.jsxs(Su,{type:"button",onClick:()=>{ze(null),Z("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Zf,{size:12}),s.jsx("span",{children:"Geral"})]}),Fr&&Ae&&s.jsxs(Su,{type:"button",onClick:()=>en("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(Jf,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),((Ae==null?void 0:Ae.sectors)||[]).length===0?s.jsxs(Rh,{children:["Nenhum setor cadastrado."," ",Fr&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(wv,{children:(Br?gn:[null]).map(D=>{const le=D===null?(Ae==null?void 0:Ae.sectors)||[]:((Ae==null?void 0:Ae.sectors)||[]).filter(ge=>lr(ge)===D);return s.jsxs(Ft.Fragment,{children:[D!==null&&s.jsxs("button",{type:"button",onClick:()=>{Ce(D),ze(null),Z("ISO")},style:{border:"none",background:Number(pe)===D?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(pe)===D?de.colors.brandPrimary:de.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:D>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[s.jsx("span",{children:D===1?"1º Andar (Térreo)":`${D}º Andar`}),s.jsxs("span",{children:[le.length," salas"]})]}),le.map(ge=>{const Te=It.filter(rt=>Number(rt.sector_id)===Number(ge.id)),qt=re===ge.id;return s.jsxs(Sv,{$selected:qt,onClick:()=>{qt?(ze(null),Z("ISO")):(Br&&Ce(lr(ge)),ze(ge.id),Z("SECTOR"))},title:`Filtrar e aproximar no setor ${he(ge.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:he(ge.name)}),s.jsx("div",{className:"s-code",children:ge.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:Te.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(wi,{type:"button",title:`Entrar em ${he(ge.name)} (1ª pessoa)`,"aria-label":`Entrar em ${he(ge.name)} em primeira pessoa`,onClick:rt=>{rt.stopPropagation(),Mn(ge)},children:s.jsx(th,{size:13})}),Fr&&s.jsxs(s.Fragment,{children:[s.jsx(wi,{type:"button",title:`Editar setor ${he(ge.name)}`,"aria-label":`Editar setor ${he(ge.name)}`,onClick:rt=>{rt.stopPropagation(),en("EDIT_SECTOR",ge)},children:s.jsx(Du,{size:13})}),s.jsx(wi,{type:"button",$danger:!0,title:`Excluir setor ${he(ge.name)}`,"aria-label":`Excluir setor ${he(ge.name)}`,onClick:rt=>{rt.stopPropagation(),en("DELETE_SECTOR",ge)},children:s.jsx(pl,{size:13})})]})]})]})]},ge.id)})]},`rail-fl-${D??"all"}`)})})]}),s.jsxs(vu,{children:[s.jsxs(wu,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[S," ",S===1?"ativo":"ativos"]})]}),U.length===0?s.jsx(Rh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):U.slice(0,5).map(D=>s.jsxs(jv,{type:"button",$severity:D.severity,$clickable:!!D.machine_id,onClick:()=>{D.machine_id&&(G(Number(D.machine_id)),Z("FOCUS"))},title:D.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:he(D.hostname||`PC #${D.machine_id}`)}),s.jsx("span",{className:"a-tag",children:D.metric_name==="INACTIVITY_24H"&&D.status!=="RESOLVED"?"Inativo >24h":D.status||D.severity})]}),s.jsx("div",{className:"a-msg",children:he(D.message)}),s.jsxs("div",{className:"a-meta",children:[he(D.unit_name||""),D.external_ticket_id?` · #${D.external_ticket_id}`:""]})]},D.id||D.incident_key))]})]})})(),s.jsx(Gy,{token:e.token,diagnostics:Be,units:m,chatMessages:_,taskCatalog:Y,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:on,policySyncNonce:Bt,remoteSyncNonce:St,onManageMachinePolicies:x=>{ee("POLICIES"),qn(x||null),ne("SETTINGS")},onOpenRemoteSettings:()=>{ee("REMOTE"),ne("SETTINGS")},onDispatchTask:xn,onLoadPrinters:Xe,onRefreshTelemetryNow:tt,onUpdateMachineAgent:yn,onSendMessage:Tn,onUpdateLocation:Gt,onDeleteMachine:Ye,onFocusCamera:()=>Z("FOCUS")})]}),s.jsxs(kv,{children:[s.jsxs(Nv,{type:"button",$collapsed:He,onClick:()=>yt(x=>!x),"aria-expanded":!He,"aria-controls":"rmm-bottom-dock","aria-label":He?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(al,{size:13})}),s.jsx("span",{children:He?`${It.length} ${It.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(Ev,{id:"rmm-bottom-dock",$collapsed:He,"aria-hidden":He,children:[s.jsxs(_v,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:he((Ae==null?void 0:Ae.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[jt.length," de ",It.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(jm,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:ut,onChange:x=>q(x.target.value)})]})]}),jt.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:de.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:dr,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:de.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),jt.map(x=>{const U=de.colors.status[x.health_status]||de.colors.status.NORMAL,S=(An==null?void 0:An.id)===x.id,D=Math.min(100,Math.max(0,Number(x.cpu_usage_pct||0))),le=Math.min(100,Math.max(0,Number(x.ram_usage_pct||0))),ge=Math.min(100,Math.max(0,Number(x.disk_usage_pct||0))),Te=Math.max(0,Math.floor(Number(x.idle_seconds||0))),qt=ed(x.agent_version,"2.3.0"),rt=ju(x,$n),Zn=x.last_seen_at?Math.max(0,Math.floor(($n-new Date(x.last_seen_at).getTime())/1e3)):0,Gs=rt.isInactive24h?`Inativo >24h (${So(rt.seconds)})`:x.health_status==="OFFLINE"?`Desligado há ${So(Zn)}`:qt?`Ativo (${x.agent_version||"2.2.0"})`:Te<180?`Em uso (${So(Te)})`:`Ocioso há ${So(Te)}`,Er=rt.isInactive24h?de.colors.status.CRITICAL:x.health_status==="OFFLINE"?de.colors.status.OFFLINE:Te<180?de.colors.status.NORMAL:de.colors.status.WARNING,zn=x.health_status==="NORMAL"?"Online":x.health_status==="WARNING"?"Atenção":x.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(Cv,{type:"button",$selected:S,$inact:rt.isInactive24h,$prnOk:!!x.spooler_running,onClick:()=>{G(x.id),et(x),Z("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(Ih,{$color:U}),x.sector_code]}),s.jsx("span",{children:zn})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:x.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(x.pending_messages_count||0)>0&&s.jsxs("span",{title:`${x.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:_i,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(Ei,{size:10}),x.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:x.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(ps,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",D.toFixed(0),"% · RAM ",le.toFixed(0),"% · ",x.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:Er},children:[rt.isInactive24h&&s.jsx(Ds,{size:12}),s.jsx("span",{children:Gs})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${D.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${D}%`,background:de.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${le.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${le}%`,background:de.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${ge.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${ge}%`,background:de.colors.status.OFFLINE}})})]})]},x.id)})]})]})]}):s.jsx(sv,{$lockScroll:H==="MESSAGES",children:s.jsxs(k.Suspense,{fallback:s.jsx(ov,{children:"Carregando módulo..."}),children:[H==="NETWORK"&&s.jsx(Xb,{units:m,allMachines:A,networkDevices:an,nowTimestamp:$n,socketConnected:ce,onOpenUnitInMap:bs,onOpenMachineChatInMap:Hs,onRefreshFleet:()=>nt(e.token,b,xe)}),H==="MESSAGES"&&s.jsx(Jb,{token:e.token,currentUser:e.user,units:m,allMachines:A,alerts:z,nowTimestamp:$n,targetMachineRequest:E,latestMessageEvent:ie,latestAckEvent:ae,latestDeliveredEvent:fe,latestTaskEvent:ke,onOpenMachineInMap:Pn,onRefreshUnits:()=>Fe.getUnits(e.token).then(x=>y(x.units||[])).catch(()=>{})}),H==="INVENTORY"&&s.jsx(Yb,{token:e.token,units:m,allMachines:A,networkDevices:an,networkSyncNonce:mn,latestDiscoveryEvent:Vt,currentUser:e.user,latestAgentVersion:(oe==null?void 0:oe.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:Pn,onOpenUnitInMap:(x,U)=>{const S=m.find(D=>Number(D.id)===Number(x));S&&bs(S),U&&Ze(U)},onUpdateLocation:Gt,onRevokeMachine:Xn,onRefreshFleet:()=>nt(e.token,b,xe)}),H==="MONITORING"&&s.jsx(Kb,{token:e.token,units:m,allMachines:A,alerts:z,networkAlerts:hn,currentUser:e.user,latestAuditEvent:L,onOpenMachineInMap:Pn,onRefreshFleet:()=>nt(e.token,b,xe)}),H==="SETTINGS"&&s.jsx(Qb,{token:e.token,currentUser:e.user,units:m,allMachines:A,agentInfo:oe,onDownloadAgent:dr,onRevokeMachine:Xn,initialSection:Gn,policySyncNonce:Bt,remoteSyncNonce:St,policyTargetMachine:kn,onClearPolicyTarget:()=>qn(null)})]})})]}),s.jsx(Ub,{isOpen:Rn.isOpen,initialMode:Rn.mode,units:m,activeUnit:Ae,targetSector:Rn.targetSector,machines:It,onClose:xs,onCreateUnit:zi,onUpdateUnit:Li,onDeleteUnit:Ws,onCreateSector:hr,onUpdateSector:mr,onDeleteSector:gr,onApplyCorporateTemplate:((Lo=e.user)==null?void 0:Lo.role)==="ADMIN_N2"?Oi:null,onReorganizeUnitLayout:((Wr=e.user)==null?void 0:Wr.role)==="ADMIN_N2"?Vs:null,defaultFloorLevel:pe!=="ALL"?Number(pe):1}),Pt&&H==="MAP"&&s.jsx(db,{token:e.token,deviceId:Pt,currentUser:e.user,syncNonce:mn,onClose:()=>Ze(null),onDeletedDevice:()=>{Ze(null),nt(e.token,b,xe)},onUpdatedDevice:()=>nt(e.token,b,xe),onOpenProbeMachine:x=>{Ze(null);const U=A.find(S=>Number(S.id)===Number(x));U&&Pn(U)}}),d.open&&s.jsx($v,{onClick:()=>!d.busy&&f({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(Iv,{onClick:x=>x.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[ht.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(Av,{type:"button",disabled:d.busy,onClick:()=>f({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(Rv,{type:"button",disabled:d.busy,onClick:pr,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}g0.createRoot(document.getElementById("root")).render(s.jsx(Ft.StrictMode,{children:s.jsx(Tv,{})}));export{Du as $,jm as A,hh as B,fl as C,$m as D,Em as E,Wb as F,T1 as G,Jf as H,eh as I,mh as J,qy as K,hl as L,_i as M,db as N,Ms as O,Un as P,_o as Q,Ft as R,Vv as S,No as T,Os as U,ed as V,Vb as W,w1 as X,zv as Y,E1 as Z,ko as _,lr as a,ad as a0,M1 as a1,Wa as a2,pl as a3,km as a4,Fa as a5,k1 as a6,P1 as a7,Mv as a8,Nm as a9,mb as aa,Fu as ab,xt as ac,Fv as ad,id as ae,Ov as af,Lv as ag,Bu as ah,Dv as ai,Bv as aj,Hv as ak,de as al,I1 as am,Uv as an,O1 as ao,N1 as ap,mu as aq,Sl as ar,ps as as,_m as at,Gv as b,Ei as c,Cm as d,N as e,he as f,Im as g,Wv as h,z1 as i,s as j,Ds as k,fs as l,zs as m,L1 as n,vo as o,Am as p,Yv as q,k as r,th as s,Zf as t,qv as u,hb as v,g0 as w,Vu as x,a0 as y,Fe as z};
