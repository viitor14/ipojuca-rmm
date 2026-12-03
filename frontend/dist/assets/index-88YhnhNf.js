const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-ChjL4dNd.js","assets/assetLoader-DjeKTpQN.js","assets/ModelShowcase-B640pfR1.js"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const g of p.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&c(g)}).observe(document,{childList:!0,subtree:!0});function a(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function c(d){if(d.ep)return;d.ep=!0;const p=a(d);fetch(d.href,p)}})();function Lg(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var vc={exports:{}},js={},bc={exports:{}},Le={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var np;function Pg(){if(np)return Le;np=1;var t=Symbol.for("react.element"),o=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),g=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),A=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),R=Symbol.iterator;function L(m){return m===null||typeof m!="object"?null:(m=R&&m[R]||m["@@iterator"],typeof m=="function"?m:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ee=Object.assign,K={};function J(m,_,ce){this.props=m,this.context=_,this.refs=K,this.updater=ce||M}J.prototype.isReactComponent={},J.prototype.setState=function(m,_){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,_,"setState")},J.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function oe(){}oe.prototype=J.prototype;function q(m,_,ce){this.props=m,this.context=_,this.refs=K,this.updater=ce||M}var se=q.prototype=new oe;se.constructor=q,ee(se,J.prototype),se.isPureReactComponent=!0;var Ne=Array.isArray,$e=Object.prototype.hasOwnProperty,Ce={current:null},te={key:!0,ref:!0,__self:!0,__source:!0};function Y(m,_,ce){var H,he={},ie=null,Z=null;if(_!=null)for(H in _.ref!==void 0&&(Z=_.ref),_.key!==void 0&&(ie=""+_.key),_)$e.call(_,H)&&!te.hasOwnProperty(H)&&(he[H]=_[H]);var pe=arguments.length-2;if(pe===1)he.children=ce;else if(1<pe){for(var ke=Array(pe),_e=0;_e<pe;_e++)ke[_e]=arguments[_e+2];he.children=ke}if(m&&m.defaultProps)for(H in pe=m.defaultProps,pe)he[H]===void 0&&(he[H]=pe[H]);return{$$typeof:t,type:m,key:ie,ref:Z,props:he,_owner:Ce.current}}function He(m,_){return{$$typeof:t,type:m.type,key:_,ref:m.ref,props:m.props,_owner:m._owner}}function qe(m){return typeof m=="object"&&m!==null&&m.$$typeof===t}function We(m){var _={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(ce){return _[ce]})}var je=/\/+/g;function xe(m,_){return typeof m=="object"&&m!==null&&m.key!=null?We(""+m.key):_.toString(36)}function Se(m,_,ce,H,he){var ie=typeof m;(ie==="undefined"||ie==="boolean")&&(m=null);var Z=!1;if(m===null)Z=!0;else switch(ie){case"string":case"number":Z=!0;break;case"object":switch(m.$$typeof){case t:case o:Z=!0}}if(Z)return Z=m,he=he(Z),m=H===""?"."+xe(Z,0):H,Ne(he)?(ce="",m!=null&&(ce=m.replace(je,"$&/")+"/"),Se(he,_,ce,"",function(_e){return _e})):he!=null&&(qe(he)&&(he=He(he,ce+(!he.key||Z&&Z.key===he.key?"":(""+he.key).replace(je,"$&/")+"/")+m)),_.push(he)),1;if(Z=0,H=H===""?".":H+":",Ne(m))for(var pe=0;pe<m.length;pe++){ie=m[pe];var ke=H+xe(ie,pe);Z+=Se(ie,_,ce,ke,he)}else if(ke=L(m),typeof ke=="function")for(m=ke.call(m),pe=0;!(ie=m.next()).done;)ie=ie.value,ke=H+xe(ie,pe++),Z+=Se(ie,_,ce,ke,he);else if(ie==="object")throw _=String(m),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.");return Z}function Re(m,_,ce){if(m==null)return m;var H=[],he=0;return Se(m,H,"","",function(ie){return _.call(ce,ie,he++)}),H}function Te(m){if(m._status===-1){var _=m._result;_=_(),_.then(function(ce){(m._status===0||m._status===-1)&&(m._status=1,m._result=ce)},function(ce){(m._status===0||m._status===-1)&&(m._status=2,m._result=ce)}),m._status===-1&&(m._status=0,m._result=_)}if(m._status===1)return m._result.default;throw m._result}var ve={current:null},C={transition:null},T={ReactCurrentDispatcher:ve,ReactCurrentBatchConfig:C,ReactCurrentOwner:Ce};function z(){throw Error("act(...) is not supported in production builds of React.")}return Le.Children={map:Re,forEach:function(m,_,ce){Re(m,function(){_.apply(this,arguments)},ce)},count:function(m){var _=0;return Re(m,function(){_++}),_},toArray:function(m){return Re(m,function(_){return _})||[]},only:function(m){if(!qe(m))throw Error("React.Children.only expected to receive a single React element child.");return m}},Le.Component=J,Le.Fragment=a,Le.Profiler=d,Le.PureComponent=q,Le.StrictMode=c,Le.Suspense=x,Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=T,Le.act=z,Le.cloneElement=function(m,_,ce){if(m==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+m+".");var H=ee({},m.props),he=m.key,ie=m.ref,Z=m._owner;if(_!=null){if(_.ref!==void 0&&(ie=_.ref,Z=Ce.current),_.key!==void 0&&(he=""+_.key),m.type&&m.type.defaultProps)var pe=m.type.defaultProps;for(ke in _)$e.call(_,ke)&&!te.hasOwnProperty(ke)&&(H[ke]=_[ke]===void 0&&pe!==void 0?pe[ke]:_[ke])}var ke=arguments.length-2;if(ke===1)H.children=ce;else if(1<ke){pe=Array(ke);for(var _e=0;_e<ke;_e++)pe[_e]=arguments[_e+2];H.children=pe}return{$$typeof:t,type:m.type,key:he,ref:ie,props:H,_owner:Z}},Le.createContext=function(m){return m={$$typeof:g,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},m.Provider={$$typeof:p,_context:m},m.Consumer=m},Le.createElement=Y,Le.createFactory=function(m){var _=Y.bind(null,m);return _.type=m,_},Le.createRef=function(){return{current:null}},Le.forwardRef=function(m){return{$$typeof:b,render:m}},Le.isValidElement=qe,Le.lazy=function(m){return{$$typeof:$,_payload:{_status:-1,_result:m},_init:Te}},Le.memo=function(m,_){return{$$typeof:A,type:m,compare:_===void 0?null:_}},Le.startTransition=function(m){var _=C.transition;C.transition={};try{m()}finally{C.transition=_}},Le.unstable_act=z,Le.useCallback=function(m,_){return ve.current.useCallback(m,_)},Le.useContext=function(m){return ve.current.useContext(m)},Le.useDebugValue=function(){},Le.useDeferredValue=function(m){return ve.current.useDeferredValue(m)},Le.useEffect=function(m,_){return ve.current.useEffect(m,_)},Le.useId=function(){return ve.current.useId()},Le.useImperativeHandle=function(m,_,ce){return ve.current.useImperativeHandle(m,_,ce)},Le.useInsertionEffect=function(m,_){return ve.current.useInsertionEffect(m,_)},Le.useLayoutEffect=function(m,_){return ve.current.useLayoutEffect(m,_)},Le.useMemo=function(m,_){return ve.current.useMemo(m,_)},Le.useReducer=function(m,_,ce){return ve.current.useReducer(m,_,ce)},Le.useRef=function(m){return ve.current.useRef(m)},Le.useState=function(m){return ve.current.useState(m)},Le.useSyncExternalStore=function(m,_,ce){return ve.current.useSyncExternalStore(m,_,ce)},Le.useTransition=function(){return ve.current.useTransition()},Le.version="18.3.1",Le}var rp;function mu(){return rp||(rp=1,bc.exports=Pg()),bc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var op;function Mg(){if(op)return js;op=1;var t=mu(),o=Symbol.for("react.element"),a=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function g(b,x,A){var $,R={},L=null,M=null;A!==void 0&&(L=""+A),x.key!==void 0&&(L=""+x.key),x.ref!==void 0&&(M=x.ref);for($ in x)c.call(x,$)&&!p.hasOwnProperty($)&&(R[$]=x[$]);if(b&&b.defaultProps)for($ in x=b.defaultProps,x)R[$]===void 0&&(R[$]=x[$]);return{$$typeof:o,type:b,key:L,ref:M,props:R,_owner:d.current}}return js.Fragment=a,js.jsx=g,js.jsxs=g,js}var sp;function Og(){return sp||(sp=1,vc.exports=Mg()),vc.exports}var s=Og(),k=mu();const Rt=Lg(k);var ea={},wc={exports:{}},Xt={},Sc={exports:{}},kc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ip;function zg(){return ip||(ip=1,(function(t){function o(C,T){var z=C.length;C.push(T);e:for(;0<z;){var m=z-1>>>1,_=C[m];if(0<d(_,T))C[m]=T,C[z]=_,z=m;else break e}}function a(C){return C.length===0?null:C[0]}function c(C){if(C.length===0)return null;var T=C[0],z=C.pop();if(z!==T){C[0]=z;e:for(var m=0,_=C.length,ce=_>>>1;m<ce;){var H=2*(m+1)-1,he=C[H],ie=H+1,Z=C[ie];if(0>d(he,z))ie<_&&0>d(Z,he)?(C[m]=Z,C[ie]=z,m=ie):(C[m]=he,C[H]=z,m=H);else if(ie<_&&0>d(Z,z))C[m]=Z,C[ie]=z,m=ie;else break e}}return T}function d(C,T){var z=C.sortIndex-T.sortIndex;return z!==0?z:C.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;t.unstable_now=function(){return p.now()}}else{var g=Date,b=g.now();t.unstable_now=function(){return g.now()-b}}var x=[],A=[],$=1,R=null,L=3,M=!1,ee=!1,K=!1,J=typeof setTimeout=="function"?setTimeout:null,oe=typeof clearTimeout=="function"?clearTimeout:null,q=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function se(C){for(var T=a(A);T!==null;){if(T.callback===null)c(A);else if(T.startTime<=C)c(A),T.sortIndex=T.expirationTime,o(x,T);else break;T=a(A)}}function Ne(C){if(K=!1,se(C),!ee)if(a(x)!==null)ee=!0,Te($e);else{var T=a(A);T!==null&&ve(Ne,T.startTime-C)}}function $e(C,T){ee=!1,K&&(K=!1,oe(Y),Y=-1),M=!0;var z=L;try{for(se(T),R=a(x);R!==null&&(!(R.expirationTime>T)||C&&!We());){var m=R.callback;if(typeof m=="function"){R.callback=null,L=R.priorityLevel;var _=m(R.expirationTime<=T);T=t.unstable_now(),typeof _=="function"?R.callback=_:R===a(x)&&c(x),se(T)}else c(x);R=a(x)}if(R!==null)var ce=!0;else{var H=a(A);H!==null&&ve(Ne,H.startTime-T),ce=!1}return ce}finally{R=null,L=z,M=!1}}var Ce=!1,te=null,Y=-1,He=5,qe=-1;function We(){return!(t.unstable_now()-qe<He)}function je(){if(te!==null){var C=t.unstable_now();qe=C;var T=!0;try{T=te(!0,C)}finally{T?xe():(Ce=!1,te=null)}}else Ce=!1}var xe;if(typeof q=="function")xe=function(){q(je)};else if(typeof MessageChannel<"u"){var Se=new MessageChannel,Re=Se.port2;Se.port1.onmessage=je,xe=function(){Re.postMessage(null)}}else xe=function(){J(je,0)};function Te(C){te=C,Ce||(Ce=!0,xe())}function ve(C,T){Y=J(function(){C(t.unstable_now())},T)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(C){C.callback=null},t.unstable_continueExecution=function(){ee||M||(ee=!0,Te($e))},t.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):He=0<C?Math.floor(1e3/C):5},t.unstable_getCurrentPriorityLevel=function(){return L},t.unstable_getFirstCallbackNode=function(){return a(x)},t.unstable_next=function(C){switch(L){case 1:case 2:case 3:var T=3;break;default:T=L}var z=L;L=T;try{return C()}finally{L=z}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(C,T){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var z=L;L=C;try{return T()}finally{L=z}},t.unstable_scheduleCallback=function(C,T,z){var m=t.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?m+z:m):z=m,C){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=z+_,C={id:$++,callback:T,priorityLevel:C,startTime:z,expirationTime:_,sortIndex:-1},z>m?(C.sortIndex=z,o(A,C),a(x)===null&&C===a(A)&&(K?(oe(Y),Y=-1):K=!0,ve(Ne,z-m))):(C.sortIndex=_,o(x,C),ee||M||(ee=!0,Te($e))),C},t.unstable_shouldYield=We,t.unstable_wrapCallback=function(C){var T=L;return function(){var z=L;L=T;try{return C.apply(this,arguments)}finally{L=z}}}})(kc)),kc}var ap;function Fg(){return ap||(ap=1,Sc.exports=zg()),Sc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lp;function Dg(){if(lp)return Xt;lp=1;var t=mu(),o=Fg();function a(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c=new Set,d={};function p(e,n){g(e,n),g(e+"Capture",n)}function g(e,n){for(d[e]=n,e=0;e<n.length;e++)c.add(n[e])}var b=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,A=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$={},R={};function L(e){return x.call(R,e)?!0:x.call($,e)?!1:A.test(e)?R[e]=!0:($[e]=!0,!1)}function M(e,n,r,i){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ee(e,n,r,i){if(n===null||typeof n>"u"||M(e,n,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function K(e,n,r,i,l,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=i,this.attributeNamespace=l,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var J={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){J[e]=new K(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];J[n]=new K(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){J[e]=new K(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){J[e]=new K(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){J[e]=new K(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){J[e]=new K(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){J[e]=new K(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){J[e]=new K(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){J[e]=new K(e,5,!1,e.toLowerCase(),null,!1,!1)});var oe=/[\-:]([a-z])/g;function q(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(oe,q);J[n]=new K(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(oe,q);J[n]=new K(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(oe,q);J[n]=new K(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){J[e]=new K(e,1,!1,e.toLowerCase(),null,!1,!1)}),J.xlinkHref=new K("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){J[e]=new K(e,1,!1,e.toLowerCase(),null,!0,!0)});function se(e,n,r,i){var l=J.hasOwnProperty(n)?J[n]:null;(l!==null?l.type!==0:i||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ee(n,r,l,i)&&(r=null),i||l===null?L(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):l.mustUseProperty?e[l.propertyName]=r===null?l.type===3?!1:"":r:(n=l.attributeName,i=l.attributeNamespace,r===null?e.removeAttribute(n):(l=l.type,r=l===3||l===4&&r===!0?"":""+r,i?e.setAttributeNS(i,n,r):e.setAttribute(n,r))))}var Ne=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$e=Symbol.for("react.element"),Ce=Symbol.for("react.portal"),te=Symbol.for("react.fragment"),Y=Symbol.for("react.strict_mode"),He=Symbol.for("react.profiler"),qe=Symbol.for("react.provider"),We=Symbol.for("react.context"),je=Symbol.for("react.forward_ref"),xe=Symbol.for("react.suspense"),Se=Symbol.for("react.suspense_list"),Re=Symbol.for("react.memo"),Te=Symbol.for("react.lazy"),ve=Symbol.for("react.offscreen"),C=Symbol.iterator;function T(e){return e===null||typeof e!="object"?null:(e=C&&e[C]||e["@@iterator"],typeof e=="function"?e:null)}var z=Object.assign,m;function _(e){if(m===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);m=n&&n[1]||""}return`
`+m+e}var ce=!1;function H(e,n){if(!e||ce)return"";ce=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(N){var i=N}Reflect.construct(e,[],n)}else{try{n.call()}catch(N){i=N}e.call(n.prototype)}else{try{throw Error()}catch(N){i=N}e()}}catch(N){if(N&&i&&typeof N.stack=="string"){for(var l=N.stack.split(`
`),u=i.stack.split(`
`),f=l.length-1,h=u.length-1;1<=f&&0<=h&&l[f]!==u[h];)h--;for(;1<=f&&0<=h;f--,h--)if(l[f]!==u[h]){if(f!==1||h!==1)do if(f--,h--,0>h||l[f]!==u[h]){var v=`
`+l[f].replace(" at new "," at ");return e.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",e.displayName)),v}while(1<=f&&0<=h);break}}}finally{ce=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?_(e):""}function he(e){switch(e.tag){case 5:return _(e.type);case 16:return _("Lazy");case 13:return _("Suspense");case 19:return _("SuspenseList");case 0:case 2:case 15:return e=H(e.type,!1),e;case 11:return e=H(e.type.render,!1),e;case 1:return e=H(e.type,!0),e;default:return""}}function ie(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case te:return"Fragment";case Ce:return"Portal";case He:return"Profiler";case Y:return"StrictMode";case xe:return"Suspense";case Se:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case We:return(e.displayName||"Context")+".Consumer";case qe:return(e._context.displayName||"Context")+".Provider";case je:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Re:return n=e.displayName||null,n!==null?n:ie(e.type)||"Memo";case Te:n=e._payload,e=e._init;try{return ie(e(n))}catch{}}return null}function Z(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ie(n);case 8:return n===Y?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function pe(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ke(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function _e(e){var n=ke(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),i=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(f){i=""+f,u.call(this,f)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(f){i=""+f},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ft(e){e._valueTracker||(e._valueTracker=_e(e))}function Zt(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),i="";return e&&(i=ke(e)?e.checked?"true":"false":e.value),e=i,e!==r?(n.setValue(e),!0):!1}function rt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ot(e,n){var r=n.checked;return z({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function en(e,n){var r=n.defaultValue==null?"":n.defaultValue,i=n.checked!=null?n.checked:n.defaultChecked;r=pe(n.value!=null?n.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function pn(e,n){n=n.checked,n!=null&&se(e,"checked",n,!1)}function ze(e,n){pn(e,n);var r=pe(n.value),i=n.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?V(e,n.type,r):n.hasOwnProperty("defaultValue")&&V(e,n.type,pe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ht(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var i=n.type;if(!(i!=="submit"&&i!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function V(e,n,r){(n!=="number"||rt(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var tn=Array.isArray;function st(e,n,r,i){if(e=e.options,n){n={};for(var l=0;l<r.length;l++)n["$"+r[l]]=!0;for(r=0;r<e.length;r++)l=n.hasOwnProperty("$"+e[r].value),e[r].selected!==l&&(e[r].selected=l),l&&i&&(e[r].defaultSelected=!0)}else{for(r=""+pe(r),n=null,l=0;l<e.length;l++){if(e[l].value===r){e[l].selected=!0,i&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function jn(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(a(91));return z({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function nn(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(a(92));if(tn(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:pe(r)}}function Ye(e,n){var r=pe(n.value),i=pe(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function gt(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function pt(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Et(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?pt(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ht,Vt=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,i,l){MSApp.execUnsafeLocalFunction(function(){return e(n,r,i,l)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(ht=ht||document.createElement("div"),ht.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=ht.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Lt(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var rn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Yn=["Webkit","ms","Moz","O"];Object.keys(rn).forEach(function(e){Yn.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),rn[n]=rn[e]})});function hn(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||rn.hasOwnProperty(e)&&rn[e]?(""+n).trim():n+"px"}function Qn(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var i=r.indexOf("--")===0,l=hn(r,n[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,l):e[r]=l}}var U=z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ke(e,n){if(n){if(U[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(a(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(n.style!=null&&typeof n.style!="object")throw Error(a(62))}}function xt(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var on=null;function Mr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var On=null,Wt=null,zn=null;function Fn(e){if(e=cs(e)){if(typeof On!="function")throw Error(a(280));var n=e.stateNode;n&&(n=mi(n),On(e.stateNode,e.type,n))}}function Je(e){Wt?zn?zn.push(e):zn=[e]:Wt=e}function Ct(){if(Wt){var e=Wt,n=zn;if(zn=Wt=null,Fn(e),n)for(e=0;e<n.length;e++)Fn(n[e])}}function Fe(e,n){return e(n)}function sn(){}var Xn=!1;function dr(e,n,r){if(Xn)return e(n,r);Xn=!0;try{return Fe(e,n,r)}finally{Xn=!1,(Wt!==null||zn!==null)&&(sn(),Ct())}}function P(e,n){var r=e.stateNode;if(r===null)return null;var i=mi(r);if(i===null)return null;r=i[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var X=!1;if(b)try{var Q={};Object.defineProperty(Q,"passive",{get:function(){X=!0}}),window.addEventListener("test",Q,Q),window.removeEventListener("test",Q,Q)}catch{X=!1}function Pe(e,n,r,i,l,u,f,h,v){var N=Array.prototype.slice.call(arguments,3);try{n.apply(r,N)}catch(D){this.onError(D)}}var Qe=!1,wt=null,Pt=!1,Dt=null,En={onError:function(e){Qe=!0,wt=e}};function Ze(e,n,r,i,l,u,f,h,v){Qe=!1,wt=null,Pe.apply(En,arguments)}function Jn(e,n,r,i,l,u,f,h,v){if(Ze.apply(this,arguments),Qe){if(Qe){var N=wt;Qe=!1,wt=null}else throw Error(a(198));Pt||(Pt=!0,Dt=N)}}function an(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function fr(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function mn(e){if(an(e)!==e)throw Error(a(188))}function Fa(e){var n=e.alternate;if(!n){if(n=an(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,i=n;;){var l=r.return;if(l===null)break;var u=l.alternate;if(u===null){if(i=l.return,i!==null){r=i;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===r)return mn(l),e;if(u===i)return mn(l),n;u=u.sibling}throw Error(a(188))}if(r.return!==i.return)r=l,i=u;else{for(var f=!1,h=l.child;h;){if(h===r){f=!0,r=l,i=u;break}if(h===i){f=!0,i=l,r=u;break}h=h.sibling}if(!f){for(h=u.child;h;){if(h===r){f=!0,r=u,i=l;break}if(h===i){f=!0,i=u,r=l;break}h=h.sibling}if(!f)throw Error(a(189))}}if(r.alternate!==i)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function qs(e){return e=Fa(e),e!==null?Ks(e):null}function Ks(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ks(e);if(n!==null)return n;e=e.sibling}return null}var Ys=o.unstable_scheduleCallback,Qs=o.unstable_cancelCallback,Vo=o.unstable_shouldYield,ro=o.unstable_requestPaint,at=o.unstable_now,Da=o.unstable_getCurrentPriorityLevel,Wo=o.unstable_ImmediatePriority,Xs=o.unstable_UserBlockingPriority,oo=o.unstable_NormalPriority,Ba=o.unstable_LowPriority,Js=o.unstable_IdlePriority,Or=null,ln=null;function Zs(e){if(ln&&typeof ln.onCommitFiberRoot=="function")try{ln.onCommitFiberRoot(Or,e,void 0,(e.current.flags&128)===128)}catch{}}var y=Math.clz32?Math.clz32:O,W=Math.log,I=Math.LN2;function O(e){return e>>>=0,e===0?32:31-(W(e)/I|0)|0}var re=64,Ie=4194304;function ye(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Cn(e,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,l=e.suspendedLanes,u=e.pingedLanes,f=r&268435455;if(f!==0){var h=f&~l;h!==0?i=ye(h):(u&=f,u!==0&&(i=ye(u)))}else f=r&~l,f!==0?i=ye(f):u!==0&&(i=ye(u));if(i===0)return 0;if(n!==0&&n!==i&&(n&l)===0&&(l=i&-i,u=n&-n,l>=u||l===16&&(u&4194240)!==0))return n;if((i&4)!==0&&(i|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=i;0<n;)r=31-y(n),l=1<<r,i|=e[r],n&=~l;return i}function Nt(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nn(e,n){for(var r=e.suspendedLanes,i=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes;0<u;){var f=31-y(u),h=1<<f,v=l[f];v===-1?((h&r)===0||(h&i)!==0)&&(l[f]=Nt(h,n)):v<=n&&(e.expiredLanes|=h),u&=~h}}function Zn(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Dn(){var e=re;return re<<=1,(re&4194240)===0&&(re=64),e}function zr(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function Go(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-y(n),e[n]=r}function tm(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var l=31-y(r),u=1<<l;n[l]=0,i[l]=-1,e[l]=-1,r&=~u}}function Ua(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var i=31-y(r),l=1<<i;l&n|e[i]&n&&(e[i]|=n),r&=~l}}var Ge=0;function Ru(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Lu,Ha,Pu,Mu,Ou,Va=!1,ei=[],pr=null,hr=null,mr=null,qo=new Map,Ko=new Map,gr=[],nm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zu(e,n){switch(e){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":hr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":qo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ko.delete(n.pointerId)}}function Yo(e,n,r,i,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:r,eventSystemFlags:i,nativeEvent:u,targetContainers:[l]},n!==null&&(n=cs(n),n!==null&&Ha(n)),e):(e.eventSystemFlags|=i,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function rm(e,n,r,i,l){switch(n){case"focusin":return pr=Yo(pr,e,n,r,i,l),!0;case"dragenter":return hr=Yo(hr,e,n,r,i,l),!0;case"mouseover":return mr=Yo(mr,e,n,r,i,l),!0;case"pointerover":var u=l.pointerId;return qo.set(u,Yo(qo.get(u)||null,e,n,r,i,l)),!0;case"gotpointercapture":return u=l.pointerId,Ko.set(u,Yo(Ko.get(u)||null,e,n,r,i,l)),!0}return!1}function Fu(e){var n=Fr(e.target);if(n!==null){var r=an(n);if(r!==null){if(n=r.tag,n===13){if(n=fr(r),n!==null){e.blockedOn=n,Ou(e.priority,function(){Pu(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ti(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=Ga(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);on=i,r.target.dispatchEvent(i),on=null}else return n=cs(r),n!==null&&Ha(n),e.blockedOn=r,!1;n.shift()}return!0}function Du(e,n,r){ti(e)&&r.delete(n)}function om(){Va=!1,pr!==null&&ti(pr)&&(pr=null),hr!==null&&ti(hr)&&(hr=null),mr!==null&&ti(mr)&&(mr=null),qo.forEach(Du),Ko.forEach(Du)}function Qo(e,n){e.blockedOn===n&&(e.blockedOn=null,Va||(Va=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,om)))}function Xo(e){function n(l){return Qo(l,e)}if(0<ei.length){Qo(ei[0],e);for(var r=1;r<ei.length;r++){var i=ei[r];i.blockedOn===e&&(i.blockedOn=null)}}for(pr!==null&&Qo(pr,e),hr!==null&&Qo(hr,e),mr!==null&&Qo(mr,e),qo.forEach(n),Ko.forEach(n),r=0;r<gr.length;r++)i=gr[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<gr.length&&(r=gr[0],r.blockedOn===null);)Fu(r),r.blockedOn===null&&gr.shift()}var so=Ne.ReactCurrentBatchConfig,ni=!0;function sm(e,n,r,i){var l=Ge,u=so.transition;so.transition=null;try{Ge=1,Wa(e,n,r,i)}finally{Ge=l,so.transition=u}}function im(e,n,r,i){var l=Ge,u=so.transition;so.transition=null;try{Ge=4,Wa(e,n,r,i)}finally{Ge=l,so.transition=u}}function Wa(e,n,r,i){if(ni){var l=Ga(e,n,r,i);if(l===null)cl(e,n,i,ri,r),zu(e,i);else if(rm(l,e,n,r,i))i.stopPropagation();else if(zu(e,i),n&4&&-1<nm.indexOf(e)){for(;l!==null;){var u=cs(l);if(u!==null&&Lu(u),u=Ga(e,n,r,i),u===null&&cl(e,n,i,ri,r),u===l)break;l=u}l!==null&&i.stopPropagation()}else cl(e,n,i,null,r)}}var ri=null;function Ga(e,n,r,i){if(ri=null,e=Mr(i),e=Fr(e),e!==null)if(n=an(e),n===null)e=null;else if(r=n.tag,r===13){if(e=fr(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return ri=e,null}function Bu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Da()){case Wo:return 1;case Xs:return 4;case oo:case Ba:return 16;case Js:return 536870912;default:return 16}default:return 16}}var xr=null,qa=null,oi=null;function Uu(){if(oi)return oi;var e,n=qa,r=n.length,i,l="value"in xr?xr.value:xr.textContent,u=l.length;for(e=0;e<r&&n[e]===l[e];e++);var f=r-e;for(i=1;i<=f&&n[r-i]===l[u-i];i++);return oi=l.slice(e,1<i?1-i:void 0)}function si(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ii(){return!0}function Hu(){return!1}function cn(e){function n(r,i,l,u,f){this._reactName=r,this._targetInst=l,this.type=i,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(r=e[h],this[h]=r?r(u):u[h]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ii:Hu,this.isPropagationStopped=Hu,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=ii)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=ii)},persist:function(){},isPersistent:ii}),n}var io={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ka=cn(io),Jo=z({},io,{view:0,detail:0}),am=cn(Jo),Ya,Qa,Zo,ai=z({},Jo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ja,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Zo&&(Zo&&e.type==="mousemove"?(Ya=e.screenX-Zo.screenX,Qa=e.screenY-Zo.screenY):Qa=Ya=0,Zo=e),Ya)},movementY:function(e){return"movementY"in e?e.movementY:Qa}}),Vu=cn(ai),lm=z({},ai,{dataTransfer:0}),cm=cn(lm),um=z({},Jo,{relatedTarget:0}),Xa=cn(um),dm=z({},io,{animationName:0,elapsedTime:0,pseudoElement:0}),fm=cn(dm),pm=z({},io,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hm=cn(pm),mm=z({},io,{data:0}),Wu=cn(mm),gm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ym={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vm(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=ym[e])?!!n[e]:!1}function Ja(){return vm}var bm=z({},Jo,{key:function(e){if(e.key){var n=gm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=si(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?xm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ja,charCode:function(e){return e.type==="keypress"?si(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?si(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),wm=cn(bm),Sm=z({},ai,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gu=cn(Sm),km=z({},Jo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ja}),jm=cn(km),Em=z({},io,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cm=cn(Em),Nm=z({},ai,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_m=cn(Nm),Im=[9,13,27,32],Za=b&&"CompositionEvent"in window,es=null;b&&"documentMode"in document&&(es=document.documentMode);var $m=b&&"TextEvent"in window&&!es,qu=b&&(!Za||es&&8<es&&11>=es),Ku=" ",Yu=!1;function Qu(e,n){switch(e){case"keyup":return Im.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ao=!1;function Tm(e,n){switch(e){case"compositionend":return Xu(n);case"keypress":return n.which!==32?null:(Yu=!0,Ku);case"textInput":return e=n.data,e===Ku&&Yu?null:e;default:return null}}function Am(e,n){if(ao)return e==="compositionend"||!Za&&Qu(e,n)?(e=Uu(),oi=qa=xr=null,ao=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return qu&&n.locale!=="ko"?null:n.data;default:return null}}var Rm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ju(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Rm[e.type]:n==="textarea"}function Zu(e,n,r,i){Je(i),n=fi(n,"onChange"),0<n.length&&(r=new Ka("onChange","change",null,r,i),e.push({event:r,listeners:n}))}var ts=null,ns=null;function Lm(e){xd(e,0)}function li(e){var n=po(e);if(Zt(n))return e}function Pm(e,n){if(e==="change")return n}var ed=!1;if(b){var el;if(b){var tl="oninput"in document;if(!tl){var td=document.createElement("div");td.setAttribute("oninput","return;"),tl=typeof td.oninput=="function"}el=tl}else el=!1;ed=el&&(!document.documentMode||9<document.documentMode)}function nd(){ts&&(ts.detachEvent("onpropertychange",rd),ns=ts=null)}function rd(e){if(e.propertyName==="value"&&li(ns)){var n=[];Zu(n,ns,e,Mr(e)),dr(Lm,n)}}function Mm(e,n,r){e==="focusin"?(nd(),ts=n,ns=r,ts.attachEvent("onpropertychange",rd)):e==="focusout"&&nd()}function Om(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return li(ns)}function zm(e,n){if(e==="click")return li(n)}function Fm(e,n){if(e==="input"||e==="change")return li(n)}function Dm(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var _n=typeof Object.is=="function"?Object.is:Dm;function rs(e,n){if(_n(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),i=Object.keys(n);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var l=r[i];if(!x.call(n,l)||!_n(e[l],n[l]))return!1}return!0}function od(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function sd(e,n){var r=od(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=n&&i>=n)return{node:r,offset:n-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=od(r)}}function id(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?id(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function ad(){for(var e=window,n=rt();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=rt(e.document)}return n}function nl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Bm(e){var n=ad(),r=e.focusedElem,i=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&id(r.ownerDocument.documentElement,r)){if(i!==null&&nl(r)){if(n=i.start,e=i.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=r.textContent.length,u=Math.min(i.start,l);i=i.end===void 0?u:Math.min(i.end,l),!e.extend&&u>i&&(l=i,i=u,u=l),l=sd(r,u);var f=sd(r,i);l&&f&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==f.node||e.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),u>i?(e.addRange(n),e.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Um=b&&"documentMode"in document&&11>=document.documentMode,lo=null,rl=null,os=null,ol=!1;function ld(e,n,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ol||lo==null||lo!==rt(i)||(i=lo,"selectionStart"in i&&nl(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),os&&rs(os,i)||(os=i,i=fi(rl,"onSelect"),0<i.length&&(n=new Ka("onSelect","select",null,n,r),e.push({event:n,listeners:i}),n.target=lo)))}function ci(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var co={animationend:ci("Animation","AnimationEnd"),animationiteration:ci("Animation","AnimationIteration"),animationstart:ci("Animation","AnimationStart"),transitionend:ci("Transition","TransitionEnd")},sl={},cd={};b&&(cd=document.createElement("div").style,"AnimationEvent"in window||(delete co.animationend.animation,delete co.animationiteration.animation,delete co.animationstart.animation),"TransitionEvent"in window||delete co.transitionend.transition);function ui(e){if(sl[e])return sl[e];if(!co[e])return e;var n=co[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in cd)return sl[e]=n[r];return e}var ud=ui("animationend"),dd=ui("animationiteration"),fd=ui("animationstart"),pd=ui("transitionend"),hd=new Map,md="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yr(e,n){hd.set(e,n),p(n,[e])}for(var il=0;il<md.length;il++){var al=md[il],Hm=al.toLowerCase(),Vm=al[0].toUpperCase()+al.slice(1);yr(Hm,"on"+Vm)}yr(ud,"onAnimationEnd"),yr(dd,"onAnimationIteration"),yr(fd,"onAnimationStart"),yr("dblclick","onDoubleClick"),yr("focusin","onFocus"),yr("focusout","onBlur"),yr(pd,"onTransitionEnd"),g("onMouseEnter",["mouseout","mouseover"]),g("onMouseLeave",["mouseout","mouseover"]),g("onPointerEnter",["pointerout","pointerover"]),g("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ss="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wm=new Set("cancel close invalid load scroll toggle".split(" ").concat(ss));function gd(e,n,r){var i=e.type||"unknown-event";e.currentTarget=r,Jn(i,n,void 0,e),e.currentTarget=null}function xd(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],l=i.event;i=i.listeners;e:{var u=void 0;if(n)for(var f=i.length-1;0<=f;f--){var h=i[f],v=h.instance,N=h.currentTarget;if(h=h.listener,v!==u&&l.isPropagationStopped())break e;gd(l,h,N),u=v}else for(f=0;f<i.length;f++){if(h=i[f],v=h.instance,N=h.currentTarget,h=h.listener,v!==u&&l.isPropagationStopped())break e;gd(l,h,N),u=v}}}if(Pt)throw e=Dt,Pt=!1,Dt=null,e}function et(e,n){var r=n[ml];r===void 0&&(r=n[ml]=new Set);var i=e+"__bubble";r.has(i)||(yd(n,e,2,!1),r.add(i))}function ll(e,n,r){var i=0;n&&(i|=4),yd(r,e,i,n)}var di="_reactListening"+Math.random().toString(36).slice(2);function is(e){if(!e[di]){e[di]=!0,c.forEach(function(r){r!=="selectionchange"&&(Wm.has(r)||ll(r,!1,e),ll(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[di]||(n[di]=!0,ll("selectionchange",!1,n))}}function yd(e,n,r,i){switch(Bu(n)){case 1:var l=sm;break;case 4:l=im;break;default:l=Wa}r=l.bind(null,n,r,e),l=void 0,!X||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),i?l!==void 0?e.addEventListener(n,r,{capture:!0,passive:l}):e.addEventListener(n,r,!0):l!==void 0?e.addEventListener(n,r,{passive:l}):e.addEventListener(n,r,!1)}function cl(e,n,r,i,l){var u=i;if((n&1)===0&&(n&2)===0&&i!==null)e:for(;;){if(i===null)return;var f=i.tag;if(f===3||f===4){var h=i.stateNode.containerInfo;if(h===l||h.nodeType===8&&h.parentNode===l)break;if(f===4)for(f=i.return;f!==null;){var v=f.tag;if((v===3||v===4)&&(v=f.stateNode.containerInfo,v===l||v.nodeType===8&&v.parentNode===l))return;f=f.return}for(;h!==null;){if(f=Fr(h),f===null)return;if(v=f.tag,v===5||v===6){i=u=f;continue e}h=h.parentNode}}i=i.return}dr(function(){var N=u,D=Mr(r),B=[];e:{var F=hd.get(e);if(F!==void 0){var ne=Ka,ue=e;switch(e){case"keypress":if(si(r)===0)break e;case"keydown":case"keyup":ne=wm;break;case"focusin":ue="focus",ne=Xa;break;case"focusout":ue="blur",ne=Xa;break;case"beforeblur":case"afterblur":ne=Xa;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ne=Vu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ne=cm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ne=jm;break;case ud:case dd:case fd:ne=fm;break;case pd:ne=Cm;break;case"scroll":ne=am;break;case"wheel":ne=_m;break;case"copy":case"cut":case"paste":ne=hm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ne=Gu}var fe=(n&4)!==0,mt=!fe&&e==="scroll",S=fe?F!==null?F+"Capture":null:F;fe=[];for(var w=N,j;w!==null;){j=w;var G=j.stateNode;if(j.tag===5&&G!==null&&(j=G,S!==null&&(G=P(w,S),G!=null&&fe.push(as(w,G,j)))),mt)break;w=w.return}0<fe.length&&(F=new ne(F,ue,null,r,D),B.push({event:F,listeners:fe}))}}if((n&7)===0){e:{if(F=e==="mouseover"||e==="pointerover",ne=e==="mouseout"||e==="pointerout",F&&r!==on&&(ue=r.relatedTarget||r.fromElement)&&(Fr(ue)||ue[er]))break e;if((ne||F)&&(F=D.window===D?D:(F=D.ownerDocument)?F.defaultView||F.parentWindow:window,ne?(ue=r.relatedTarget||r.toElement,ne=N,ue=ue?Fr(ue):null,ue!==null&&(mt=an(ue),ue!==mt||ue.tag!==5&&ue.tag!==6)&&(ue=null)):(ne=null,ue=N),ne!==ue)){if(fe=Vu,G="onMouseLeave",S="onMouseEnter",w="mouse",(e==="pointerout"||e==="pointerover")&&(fe=Gu,G="onPointerLeave",S="onPointerEnter",w="pointer"),mt=ne==null?F:po(ne),j=ue==null?F:po(ue),F=new fe(G,w+"leave",ne,r,D),F.target=mt,F.relatedTarget=j,G=null,Fr(D)===N&&(fe=new fe(S,w+"enter",ue,r,D),fe.target=j,fe.relatedTarget=mt,G=fe),mt=G,ne&&ue)t:{for(fe=ne,S=ue,w=0,j=fe;j;j=uo(j))w++;for(j=0,G=S;G;G=uo(G))j++;for(;0<w-j;)fe=uo(fe),w--;for(;0<j-w;)S=uo(S),j--;for(;w--;){if(fe===S||S!==null&&fe===S.alternate)break t;fe=uo(fe),S=uo(S)}fe=null}else fe=null;ne!==null&&vd(B,F,ne,fe,!1),ue!==null&&mt!==null&&vd(B,mt,ue,fe,!0)}}e:{if(F=N?po(N):window,ne=F.nodeName&&F.nodeName.toLowerCase(),ne==="select"||ne==="input"&&F.type==="file")var me=Pm;else if(Ju(F))if(ed)me=Fm;else{me=Om;var be=Mm}else(ne=F.nodeName)&&ne.toLowerCase()==="input"&&(F.type==="checkbox"||F.type==="radio")&&(me=zm);if(me&&(me=me(e,N))){Zu(B,me,r,D);break e}be&&be(e,F,N),e==="focusout"&&(be=F._wrapperState)&&be.controlled&&F.type==="number"&&V(F,"number",F.value)}switch(be=N?po(N):window,e){case"focusin":(Ju(be)||be.contentEditable==="true")&&(lo=be,rl=N,os=null);break;case"focusout":os=rl=lo=null;break;case"mousedown":ol=!0;break;case"contextmenu":case"mouseup":case"dragend":ol=!1,ld(B,r,D);break;case"selectionchange":if(Um)break;case"keydown":case"keyup":ld(B,r,D)}var we;if(Za)e:{switch(e){case"compositionstart":var Ee="onCompositionStart";break e;case"compositionend":Ee="onCompositionEnd";break e;case"compositionupdate":Ee="onCompositionUpdate";break e}Ee=void 0}else ao?Qu(e,r)&&(Ee="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(Ee="onCompositionStart");Ee&&(qu&&r.locale!=="ko"&&(ao||Ee!=="onCompositionStart"?Ee==="onCompositionEnd"&&ao&&(we=Uu()):(xr=D,qa="value"in xr?xr.value:xr.textContent,ao=!0)),be=fi(N,Ee),0<be.length&&(Ee=new Wu(Ee,e,null,r,D),B.push({event:Ee,listeners:be}),we?Ee.data=we:(we=Xu(r),we!==null&&(Ee.data=we)))),(we=$m?Tm(e,r):Am(e,r))&&(N=fi(N,"onBeforeInput"),0<N.length&&(D=new Wu("onBeforeInput","beforeinput",null,r,D),B.push({event:D,listeners:N}),D.data=we))}xd(B,n)})}function as(e,n,r){return{instance:e,listener:n,currentTarget:r}}function fi(e,n){for(var r=n+"Capture",i=[];e!==null;){var l=e,u=l.stateNode;l.tag===5&&u!==null&&(l=u,u=P(e,r),u!=null&&i.unshift(as(e,u,l)),u=P(e,n),u!=null&&i.push(as(e,u,l))),e=e.return}return i}function uo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function vd(e,n,r,i,l){for(var u=n._reactName,f=[];r!==null&&r!==i;){var h=r,v=h.alternate,N=h.stateNode;if(v!==null&&v===i)break;h.tag===5&&N!==null&&(h=N,l?(v=P(r,u),v!=null&&f.unshift(as(r,v,h))):l||(v=P(r,u),v!=null&&f.push(as(r,v,h)))),r=r.return}f.length!==0&&e.push({event:n,listeners:f})}var Gm=/\r\n?/g,qm=/\u0000|\uFFFD/g;function bd(e){return(typeof e=="string"?e:""+e).replace(Gm,`
`).replace(qm,"")}function pi(e,n,r){if(n=bd(n),bd(e)!==n&&r)throw Error(a(425))}function hi(){}var ul=null,dl=null;function fl(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var pl=typeof setTimeout=="function"?setTimeout:void 0,Km=typeof clearTimeout=="function"?clearTimeout:void 0,wd=typeof Promise=="function"?Promise:void 0,Ym=typeof queueMicrotask=="function"?queueMicrotask:typeof wd<"u"?function(e){return wd.resolve(null).then(e).catch(Qm)}:pl;function Qm(e){setTimeout(function(){throw e})}function hl(e,n){var r=n,i=0;do{var l=r.nextSibling;if(e.removeChild(r),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(i===0){e.removeChild(l),Xo(n);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=l}while(r);Xo(n)}function vr(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Sd(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var fo=Math.random().toString(36).slice(2),Bn="__reactFiber$"+fo,ls="__reactProps$"+fo,er="__reactContainer$"+fo,ml="__reactEvents$"+fo,Xm="__reactListeners$"+fo,Jm="__reactHandles$"+fo;function Fr(e){var n=e[Bn];if(n)return n;for(var r=e.parentNode;r;){if(n=r[er]||r[Bn]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=Sd(e);e!==null;){if(r=e[Bn])return r;e=Sd(e)}return n}e=r,r=e.parentNode}return null}function cs(e){return e=e[Bn]||e[er],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function po(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function mi(e){return e[ls]||null}var gl=[],ho=-1;function br(e){return{current:e}}function tt(e){0>ho||(e.current=gl[ho],gl[ho]=null,ho--)}function Xe(e,n){ho++,gl[ho]=e.current,e.current=n}var wr={},Mt=br(wr),Gt=br(!1),Dr=wr;function mo(e,n){var r=e.type.contextTypes;if(!r)return wr;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===n)return i.__reactInternalMemoizedMaskedChildContext;var l={},u;for(u in r)l[u]=n[u];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function qt(e){return e=e.childContextTypes,e!=null}function gi(){tt(Gt),tt(Mt)}function kd(e,n,r){if(Mt.current!==wr)throw Error(a(168));Xe(Mt,n),Xe(Gt,r)}function jd(e,n,r){var i=e.stateNode;if(n=n.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var l in i)if(!(l in n))throw Error(a(108,Z(e)||"Unknown",l));return z({},r,i)}function xi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||wr,Dr=Mt.current,Xe(Mt,e),Xe(Gt,Gt.current),!0}function Ed(e,n,r){var i=e.stateNode;if(!i)throw Error(a(169));r?(e=jd(e,n,Dr),i.__reactInternalMemoizedMergedChildContext=e,tt(Gt),tt(Mt),Xe(Mt,e)):tt(Gt),Xe(Gt,r)}var tr=null,yi=!1,xl=!1;function Cd(e){tr===null?tr=[e]:tr.push(e)}function Zm(e){yi=!0,Cd(e)}function Sr(){if(!xl&&tr!==null){xl=!0;var e=0,n=Ge;try{var r=tr;for(Ge=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}tr=null,yi=!1}catch(l){throw tr!==null&&(tr=tr.slice(e+1)),Ys(Wo,Sr),l}finally{Ge=n,xl=!1}}return null}var go=[],xo=0,vi=null,bi=0,gn=[],xn=0,Br=null,nr=1,rr="";function Ur(e,n){go[xo++]=bi,go[xo++]=vi,vi=e,bi=n}function Nd(e,n,r){gn[xn++]=nr,gn[xn++]=rr,gn[xn++]=Br,Br=e;var i=nr;e=rr;var l=32-y(i)-1;i&=~(1<<l),r+=1;var u=32-y(n)+l;if(30<u){var f=l-l%5;u=(i&(1<<f)-1).toString(32),i>>=f,l-=f,nr=1<<32-y(n)+l|r<<l|i,rr=u+e}else nr=1<<u|r<<l|i,rr=e}function yl(e){e.return!==null&&(Ur(e,1),Nd(e,1,0))}function vl(e){for(;e===vi;)vi=go[--xo],go[xo]=null,bi=go[--xo],go[xo]=null;for(;e===Br;)Br=gn[--xn],gn[xn]=null,rr=gn[--xn],gn[xn]=null,nr=gn[--xn],gn[xn]=null}var un=null,dn=null,it=!1,In=null;function _d(e,n){var r=wn(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function Id(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,un=e,dn=vr(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,un=e,dn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=Br!==null?{id:nr,overflow:rr}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=wn(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,un=e,dn=null,!0):!1;default:return!1}}function bl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function wl(e){if(it){var n=dn;if(n){var r=n;if(!Id(e,n)){if(bl(e))throw Error(a(418));n=vr(r.nextSibling);var i=un;n&&Id(e,n)?_d(i,r):(e.flags=e.flags&-4097|2,it=!1,un=e)}}else{if(bl(e))throw Error(a(418));e.flags=e.flags&-4097|2,it=!1,un=e}}}function $d(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;un=e}function wi(e){if(e!==un)return!1;if(!it)return $d(e),it=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!fl(e.type,e.memoizedProps)),n&&(n=dn)){if(bl(e))throw Td(),Error(a(418));for(;n;)_d(e,n),n=vr(n.nextSibling)}if($d(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){dn=vr(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}dn=null}}else dn=un?vr(e.stateNode.nextSibling):null;return!0}function Td(){for(var e=dn;e;)e=vr(e.nextSibling)}function yo(){dn=un=null,it=!1}function Sl(e){In===null?In=[e]:In.push(e)}var eg=Ne.ReactCurrentBatchConfig;function us(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(a(309));var i=r.stateNode}if(!i)throw Error(a(147,e));var l=i,u=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var h=l.refs;f===null?delete h[u]:h[u]=f},n._stringRef=u,n)}if(typeof e!="string")throw Error(a(284));if(!r._owner)throw Error(a(290,e))}return e}function Si(e,n){throw e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Ad(e){var n=e._init;return n(e._payload)}function Rd(e){function n(S,w){if(e){var j=S.deletions;j===null?(S.deletions=[w],S.flags|=16):j.push(w)}}function r(S,w){if(!e)return null;for(;w!==null;)n(S,w),w=w.sibling;return null}function i(S,w){for(S=new Map;w!==null;)w.key!==null?S.set(w.key,w):S.set(w.index,w),w=w.sibling;return S}function l(S,w){return S=$r(S,w),S.index=0,S.sibling=null,S}function u(S,w,j){return S.index=j,e?(j=S.alternate,j!==null?(j=j.index,j<w?(S.flags|=2,w):j):(S.flags|=2,w)):(S.flags|=1048576,w)}function f(S){return e&&S.alternate===null&&(S.flags|=2),S}function h(S,w,j,G){return w===null||w.tag!==6?(w=pc(j,S.mode,G),w.return=S,w):(w=l(w,j),w.return=S,w)}function v(S,w,j,G){var me=j.type;return me===te?D(S,w,j.props.children,G,j.key):w!==null&&(w.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===Te&&Ad(me)===w.type)?(G=l(w,j.props),G.ref=us(S,w,j),G.return=S,G):(G=Gi(j.type,j.key,j.props,null,S.mode,G),G.ref=us(S,w,j),G.return=S,G)}function N(S,w,j,G){return w===null||w.tag!==4||w.stateNode.containerInfo!==j.containerInfo||w.stateNode.implementation!==j.implementation?(w=hc(j,S.mode,G),w.return=S,w):(w=l(w,j.children||[]),w.return=S,w)}function D(S,w,j,G,me){return w===null||w.tag!==7?(w=Qr(j,S.mode,G,me),w.return=S,w):(w=l(w,j),w.return=S,w)}function B(S,w,j){if(typeof w=="string"&&w!==""||typeof w=="number")return w=pc(""+w,S.mode,j),w.return=S,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case $e:return j=Gi(w.type,w.key,w.props,null,S.mode,j),j.ref=us(S,null,w),j.return=S,j;case Ce:return w=hc(w,S.mode,j),w.return=S,w;case Te:var G=w._init;return B(S,G(w._payload),j)}if(tn(w)||T(w))return w=Qr(w,S.mode,j,null),w.return=S,w;Si(S,w)}return null}function F(S,w,j,G){var me=w!==null?w.key:null;if(typeof j=="string"&&j!==""||typeof j=="number")return me!==null?null:h(S,w,""+j,G);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case $e:return j.key===me?v(S,w,j,G):null;case Ce:return j.key===me?N(S,w,j,G):null;case Te:return me=j._init,F(S,w,me(j._payload),G)}if(tn(j)||T(j))return me!==null?null:D(S,w,j,G,null);Si(S,j)}return null}function ne(S,w,j,G,me){if(typeof G=="string"&&G!==""||typeof G=="number")return S=S.get(j)||null,h(w,S,""+G,me);if(typeof G=="object"&&G!==null){switch(G.$$typeof){case $e:return S=S.get(G.key===null?j:G.key)||null,v(w,S,G,me);case Ce:return S=S.get(G.key===null?j:G.key)||null,N(w,S,G,me);case Te:var be=G._init;return ne(S,w,j,be(G._payload),me)}if(tn(G)||T(G))return S=S.get(j)||null,D(w,S,G,me,null);Si(w,G)}return null}function ue(S,w,j,G){for(var me=null,be=null,we=w,Ee=w=0,$t=null;we!==null&&Ee<j.length;Ee++){we.index>Ee?($t=we,we=null):$t=we.sibling;var Be=F(S,we,j[Ee],G);if(Be===null){we===null&&(we=$t);break}e&&we&&Be.alternate===null&&n(S,we),w=u(Be,w,Ee),be===null?me=Be:be.sibling=Be,be=Be,we=$t}if(Ee===j.length)return r(S,we),it&&Ur(S,Ee),me;if(we===null){for(;Ee<j.length;Ee++)we=B(S,j[Ee],G),we!==null&&(w=u(we,w,Ee),be===null?me=we:be.sibling=we,be=we);return it&&Ur(S,Ee),me}for(we=i(S,we);Ee<j.length;Ee++)$t=ne(we,S,Ee,j[Ee],G),$t!==null&&(e&&$t.alternate!==null&&we.delete($t.key===null?Ee:$t.key),w=u($t,w,Ee),be===null?me=$t:be.sibling=$t,be=$t);return e&&we.forEach(function(Tr){return n(S,Tr)}),it&&Ur(S,Ee),me}function fe(S,w,j,G){var me=T(j);if(typeof me!="function")throw Error(a(150));if(j=me.call(j),j==null)throw Error(a(151));for(var be=me=null,we=w,Ee=w=0,$t=null,Be=j.next();we!==null&&!Be.done;Ee++,Be=j.next()){we.index>Ee?($t=we,we=null):$t=we.sibling;var Tr=F(S,we,Be.value,G);if(Tr===null){we===null&&(we=$t);break}e&&we&&Tr.alternate===null&&n(S,we),w=u(Tr,w,Ee),be===null?me=Tr:be.sibling=Tr,be=Tr,we=$t}if(Be.done)return r(S,we),it&&Ur(S,Ee),me;if(we===null){for(;!Be.done;Ee++,Be=j.next())Be=B(S,Be.value,G),Be!==null&&(w=u(Be,w,Ee),be===null?me=Be:be.sibling=Be,be=Be);return it&&Ur(S,Ee),me}for(we=i(S,we);!Be.done;Ee++,Be=j.next())Be=ne(we,S,Ee,Be.value,G),Be!==null&&(e&&Be.alternate!==null&&we.delete(Be.key===null?Ee:Be.key),w=u(Be,w,Ee),be===null?me=Be:be.sibling=Be,be=Be);return e&&we.forEach(function(Rg){return n(S,Rg)}),it&&Ur(S,Ee),me}function mt(S,w,j,G){if(typeof j=="object"&&j!==null&&j.type===te&&j.key===null&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case $e:e:{for(var me=j.key,be=w;be!==null;){if(be.key===me){if(me=j.type,me===te){if(be.tag===7){r(S,be.sibling),w=l(be,j.props.children),w.return=S,S=w;break e}}else if(be.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===Te&&Ad(me)===be.type){r(S,be.sibling),w=l(be,j.props),w.ref=us(S,be,j),w.return=S,S=w;break e}r(S,be);break}else n(S,be);be=be.sibling}j.type===te?(w=Qr(j.props.children,S.mode,G,j.key),w.return=S,S=w):(G=Gi(j.type,j.key,j.props,null,S.mode,G),G.ref=us(S,w,j),G.return=S,S=G)}return f(S);case Ce:e:{for(be=j.key;w!==null;){if(w.key===be)if(w.tag===4&&w.stateNode.containerInfo===j.containerInfo&&w.stateNode.implementation===j.implementation){r(S,w.sibling),w=l(w,j.children||[]),w.return=S,S=w;break e}else{r(S,w);break}else n(S,w);w=w.sibling}w=hc(j,S.mode,G),w.return=S,S=w}return f(S);case Te:return be=j._init,mt(S,w,be(j._payload),G)}if(tn(j))return ue(S,w,j,G);if(T(j))return fe(S,w,j,G);Si(S,j)}return typeof j=="string"&&j!==""||typeof j=="number"?(j=""+j,w!==null&&w.tag===6?(r(S,w.sibling),w=l(w,j),w.return=S,S=w):(r(S,w),w=pc(j,S.mode,G),w.return=S,S=w),f(S)):r(S,w)}return mt}var vo=Rd(!0),Ld=Rd(!1),ki=br(null),ji=null,bo=null,kl=null;function jl(){kl=bo=ji=null}function El(e){var n=ki.current;tt(ki),e._currentValue=n}function Cl(e,n,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,i!==null&&(i.childLanes|=n)):i!==null&&(i.childLanes&n)!==n&&(i.childLanes|=n),e===r)break;e=e.return}}function wo(e,n){ji=e,kl=bo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(Kt=!0),e.firstContext=null)}function yn(e){var n=e._currentValue;if(kl!==e)if(e={context:e,memoizedValue:n,next:null},bo===null){if(ji===null)throw Error(a(308));bo=e,ji.dependencies={lanes:0,firstContext:e}}else bo=bo.next=e;return n}var Hr=null;function Nl(e){Hr===null?Hr=[e]:Hr.push(e)}function Pd(e,n,r,i){var l=n.interleaved;return l===null?(r.next=r,Nl(n)):(r.next=l.next,l.next=r),n.interleaved=r,or(e,i)}function or(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var kr=!1;function _l(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Md(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function sr(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function jr(e,n,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(De&2)!==0){var l=i.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),i.pending=n,or(e,r)}return l=i.interleaved,l===null?(n.next=n,Nl(i)):(n.next=l.next,l.next=n),i.interleaved=n,or(e,r)}function Ei(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,Ua(e,r)}}function Od(e,n){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var l=null,u=null;if(r=r.firstBaseUpdate,r!==null){do{var f={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};u===null?l=u=f:u=u.next=f,r=r.next}while(r!==null);u===null?l=u=n:u=u.next=n}else l=u=n;r={baseState:i.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function Ci(e,n,r,i){var l=e.updateQueue;kr=!1;var u=l.firstBaseUpdate,f=l.lastBaseUpdate,h=l.shared.pending;if(h!==null){l.shared.pending=null;var v=h,N=v.next;v.next=null,f===null?u=N:f.next=N,f=v;var D=e.alternate;D!==null&&(D=D.updateQueue,h=D.lastBaseUpdate,h!==f&&(h===null?D.firstBaseUpdate=N:h.next=N,D.lastBaseUpdate=v))}if(u!==null){var B=l.baseState;f=0,D=N=v=null,h=u;do{var F=h.lane,ne=h.eventTime;if((i&F)===F){D!==null&&(D=D.next={eventTime:ne,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,next:null});e:{var ue=e,fe=h;switch(F=n,ne=r,fe.tag){case 1:if(ue=fe.payload,typeof ue=="function"){B=ue.call(ne,B,F);break e}B=ue;break e;case 3:ue.flags=ue.flags&-65537|128;case 0:if(ue=fe.payload,F=typeof ue=="function"?ue.call(ne,B,F):ue,F==null)break e;B=z({},B,F);break e;case 2:kr=!0}}h.callback!==null&&h.lane!==0&&(e.flags|=64,F=l.effects,F===null?l.effects=[h]:F.push(h))}else ne={eventTime:ne,lane:F,tag:h.tag,payload:h.payload,callback:h.callback,next:null},D===null?(N=D=ne,v=B):D=D.next=ne,f|=F;if(h=h.next,h===null){if(h=l.shared.pending,h===null)break;F=h,h=F.next,F.next=null,l.lastBaseUpdate=F,l.shared.pending=null}}while(!0);if(D===null&&(v=B),l.baseState=v,l.firstBaseUpdate=N,l.lastBaseUpdate=D,n=l.shared.interleaved,n!==null){l=n;do f|=l.lane,l=l.next;while(l!==n)}else u===null&&(l.shared.lanes=0);Gr|=f,e.lanes=f,e.memoizedState=B}}function zd(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var i=e[n],l=i.callback;if(l!==null){if(i.callback=null,i=r,typeof l!="function")throw Error(a(191,l));l.call(i)}}}var ds={},Un=br(ds),fs=br(ds),ps=br(ds);function Vr(e){if(e===ds)throw Error(a(174));return e}function Il(e,n){switch(Xe(ps,n),Xe(fs,e),Xe(Un,ds),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Et(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Et(n,e)}tt(Un),Xe(Un,n)}function So(){tt(Un),tt(fs),tt(ps)}function Fd(e){Vr(ps.current);var n=Vr(Un.current),r=Et(n,e.type);n!==r&&(Xe(fs,e),Xe(Un,r))}function $l(e){fs.current===e&&(tt(Un),tt(fs))}var lt=br(0);function Ni(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Tl=[];function Al(){for(var e=0;e<Tl.length;e++)Tl[e]._workInProgressVersionPrimary=null;Tl.length=0}var _i=Ne.ReactCurrentDispatcher,Rl=Ne.ReactCurrentBatchConfig,Wr=0,ct=null,St=null,_t=null,Ii=!1,hs=!1,ms=0,tg=0;function Ot(){throw Error(a(321))}function Ll(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!_n(e[r],n[r]))return!1;return!0}function Pl(e,n,r,i,l,u){if(Wr=u,ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,_i.current=e===null||e.memoizedState===null?sg:ig,e=r(i,l),hs){u=0;do{if(hs=!1,ms=0,25<=u)throw Error(a(301));u+=1,_t=St=null,n.updateQueue=null,_i.current=ag,e=r(i,l)}while(hs)}if(_i.current=Ai,n=St!==null&&St.next!==null,Wr=0,_t=St=ct=null,Ii=!1,n)throw Error(a(300));return e}function Ml(){var e=ms!==0;return ms=0,e}function Hn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _t===null?ct.memoizedState=_t=e:_t=_t.next=e,_t}function vn(){if(St===null){var e=ct.alternate;e=e!==null?e.memoizedState:null}else e=St.next;var n=_t===null?ct.memoizedState:_t.next;if(n!==null)_t=n,St=e;else{if(e===null)throw Error(a(310));St=e,e={memoizedState:St.memoizedState,baseState:St.baseState,baseQueue:St.baseQueue,queue:St.queue,next:null},_t===null?ct.memoizedState=_t=e:_t=_t.next=e}return _t}function gs(e,n){return typeof n=="function"?n(e):n}function Ol(e){var n=vn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=St,l=i.baseQueue,u=r.pending;if(u!==null){if(l!==null){var f=l.next;l.next=u.next,u.next=f}i.baseQueue=l=u,r.pending=null}if(l!==null){u=l.next,i=i.baseState;var h=f=null,v=null,N=u;do{var D=N.lane;if((Wr&D)===D)v!==null&&(v=v.next={lane:0,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),i=N.hasEagerState?N.eagerState:e(i,N.action);else{var B={lane:D,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null};v===null?(h=v=B,f=i):v=v.next=B,ct.lanes|=D,Gr|=D}N=N.next}while(N!==null&&N!==u);v===null?f=i:v.next=h,_n(i,n.memoizedState)||(Kt=!0),n.memoizedState=i,n.baseState=f,n.baseQueue=v,r.lastRenderedState=i}if(e=r.interleaved,e!==null){l=e;do u=l.lane,ct.lanes|=u,Gr|=u,l=l.next;while(l!==e)}else l===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function zl(e){var n=vn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=r.dispatch,l=r.pending,u=n.memoizedState;if(l!==null){r.pending=null;var f=l=l.next;do u=e(u,f.action),f=f.next;while(f!==l);_n(u,n.memoizedState)||(Kt=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),r.lastRenderedState=u}return[u,i]}function Dd(){}function Bd(e,n){var r=ct,i=vn(),l=n(),u=!_n(i.memoizedState,l);if(u&&(i.memoizedState=l,Kt=!0),i=i.queue,Fl(Vd.bind(null,r,i,e),[e]),i.getSnapshot!==n||u||_t!==null&&_t.memoizedState.tag&1){if(r.flags|=2048,xs(9,Hd.bind(null,r,i,l,n),void 0,null),It===null)throw Error(a(349));(Wr&30)!==0||Ud(r,n,l)}return l}function Ud(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=ct.updateQueue,n===null?(n={lastEffect:null,stores:null},ct.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function Hd(e,n,r,i){n.value=r,n.getSnapshot=i,Wd(n)&&Gd(e)}function Vd(e,n,r){return r(function(){Wd(n)&&Gd(e)})}function Wd(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!_n(e,r)}catch{return!0}}function Gd(e){var n=or(e,1);n!==null&&Rn(n,e,1,-1)}function qd(e){var n=Hn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:gs,lastRenderedState:e},n.queue=e,e=e.dispatch=og.bind(null,ct,e),[n.memoizedState,e]}function xs(e,n,r,i){return e={tag:e,create:n,destroy:r,deps:i,next:null},n=ct.updateQueue,n===null?(n={lastEffect:null,stores:null},ct.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,n.lastEffect=e)),e}function Kd(){return vn().memoizedState}function $i(e,n,r,i){var l=Hn();ct.flags|=e,l.memoizedState=xs(1|n,r,void 0,i===void 0?null:i)}function Ti(e,n,r,i){var l=vn();i=i===void 0?null:i;var u=void 0;if(St!==null){var f=St.memoizedState;if(u=f.destroy,i!==null&&Ll(i,f.deps)){l.memoizedState=xs(n,r,u,i);return}}ct.flags|=e,l.memoizedState=xs(1|n,r,u,i)}function Yd(e,n){return $i(8390656,8,e,n)}function Fl(e,n){return Ti(2048,8,e,n)}function Qd(e,n){return Ti(4,2,e,n)}function Xd(e,n){return Ti(4,4,e,n)}function Jd(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Zd(e,n,r){return r=r!=null?r.concat([e]):null,Ti(4,4,Jd.bind(null,n,e),r)}function Dl(){}function ef(e,n){var r=vn();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Ll(n,i[1])?i[0]:(r.memoizedState=[e,n],e)}function tf(e,n){var r=vn();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Ll(n,i[1])?i[0]:(e=e(),r.memoizedState=[e,n],e)}function nf(e,n,r){return(Wr&21)===0?(e.baseState&&(e.baseState=!1,Kt=!0),e.memoizedState=r):(_n(r,n)||(r=Dn(),ct.lanes|=r,Gr|=r,e.baseState=!0),n)}function ng(e,n){var r=Ge;Ge=r!==0&&4>r?r:4,e(!0);var i=Rl.transition;Rl.transition={};try{e(!1),n()}finally{Ge=r,Rl.transition=i}}function rf(){return vn().memoizedState}function rg(e,n,r){var i=_r(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},of(e))sf(n,r);else if(r=Pd(e,n,r,i),r!==null){var l=Ut();Rn(r,e,i,l),af(r,n,i)}}function og(e,n,r){var i=_r(e),l={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(of(e))sf(n,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,h=u(f,r);if(l.hasEagerState=!0,l.eagerState=h,_n(h,f)){var v=n.interleaved;v===null?(l.next=l,Nl(n)):(l.next=v.next,v.next=l),n.interleaved=l;return}}catch{}finally{}r=Pd(e,n,l,i),r!==null&&(l=Ut(),Rn(r,e,i,l),af(r,n,i))}}function of(e){var n=e.alternate;return e===ct||n!==null&&n===ct}function sf(e,n){hs=Ii=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function af(e,n,r){if((r&4194240)!==0){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,Ua(e,r)}}var Ai={readContext:yn,useCallback:Ot,useContext:Ot,useEffect:Ot,useImperativeHandle:Ot,useInsertionEffect:Ot,useLayoutEffect:Ot,useMemo:Ot,useReducer:Ot,useRef:Ot,useState:Ot,useDebugValue:Ot,useDeferredValue:Ot,useTransition:Ot,useMutableSource:Ot,useSyncExternalStore:Ot,useId:Ot,unstable_isNewReconciler:!1},sg={readContext:yn,useCallback:function(e,n){return Hn().memoizedState=[e,n===void 0?null:n],e},useContext:yn,useEffect:Yd,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,$i(4194308,4,Jd.bind(null,n,e),r)},useLayoutEffect:function(e,n){return $i(4194308,4,e,n)},useInsertionEffect:function(e,n){return $i(4,2,e,n)},useMemo:function(e,n){var r=Hn();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var i=Hn();return n=r!==void 0?r(n):n,i.memoizedState=i.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=rg.bind(null,ct,e),[i.memoizedState,e]},useRef:function(e){var n=Hn();return e={current:e},n.memoizedState=e},useState:qd,useDebugValue:Dl,useDeferredValue:function(e){return Hn().memoizedState=e},useTransition:function(){var e=qd(!1),n=e[0];return e=ng.bind(null,e[1]),Hn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var i=ct,l=Hn();if(it){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),It===null)throw Error(a(349));(Wr&30)!==0||Ud(i,n,r)}l.memoizedState=r;var u={value:r,getSnapshot:n};return l.queue=u,Yd(Vd.bind(null,i,u,e),[e]),i.flags|=2048,xs(9,Hd.bind(null,i,u,r,n),void 0,null),r},useId:function(){var e=Hn(),n=It.identifierPrefix;if(it){var r=rr,i=nr;r=(i&~(1<<32-y(i)-1)).toString(32)+r,n=":"+n+"R"+r,r=ms++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=tg++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},ig={readContext:yn,useCallback:ef,useContext:yn,useEffect:Fl,useImperativeHandle:Zd,useInsertionEffect:Qd,useLayoutEffect:Xd,useMemo:tf,useReducer:Ol,useRef:Kd,useState:function(){return Ol(gs)},useDebugValue:Dl,useDeferredValue:function(e){var n=vn();return nf(n,St.memoizedState,e)},useTransition:function(){var e=Ol(gs)[0],n=vn().memoizedState;return[e,n]},useMutableSource:Dd,useSyncExternalStore:Bd,useId:rf,unstable_isNewReconciler:!1},ag={readContext:yn,useCallback:ef,useContext:yn,useEffect:Fl,useImperativeHandle:Zd,useInsertionEffect:Qd,useLayoutEffect:Xd,useMemo:tf,useReducer:zl,useRef:Kd,useState:function(){return zl(gs)},useDebugValue:Dl,useDeferredValue:function(e){var n=vn();return St===null?n.memoizedState=e:nf(n,St.memoizedState,e)},useTransition:function(){var e=zl(gs)[0],n=vn().memoizedState;return[e,n]},useMutableSource:Dd,useSyncExternalStore:Bd,useId:rf,unstable_isNewReconciler:!1};function $n(e,n){if(e&&e.defaultProps){n=z({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function Bl(e,n,r,i){n=e.memoizedState,r=r(i,n),r=r==null?n:z({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ri={isMounted:function(e){return(e=e._reactInternals)?an(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var i=Ut(),l=_r(e),u=sr(i,l);u.payload=n,r!=null&&(u.callback=r),n=jr(e,u,l),n!==null&&(Rn(n,e,l,i),Ei(n,e,l))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var i=Ut(),l=_r(e),u=sr(i,l);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=jr(e,u,l),n!==null&&(Rn(n,e,l,i),Ei(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=Ut(),i=_r(e),l=sr(r,i);l.tag=2,n!=null&&(l.callback=n),n=jr(e,l,i),n!==null&&(Rn(n,e,i,r),Ei(n,e,i))}};function lf(e,n,r,i,l,u,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,u,f):n.prototype&&n.prototype.isPureReactComponent?!rs(r,i)||!rs(l,u):!0}function cf(e,n,r){var i=!1,l=wr,u=n.contextType;return typeof u=="object"&&u!==null?u=yn(u):(l=qt(n)?Dr:Mt.current,i=n.contextTypes,u=(i=i!=null)?mo(e,l):wr),n=new n(r,u),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ri,e.stateNode=n,n._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=u),n}function uf(e,n,r,i){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,i),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,i),n.state!==e&&Ri.enqueueReplaceState(n,n.state,null)}function Ul(e,n,r,i){var l=e.stateNode;l.props=r,l.state=e.memoizedState,l.refs={},_l(e);var u=n.contextType;typeof u=="object"&&u!==null?l.context=yn(u):(u=qt(n)?Dr:Mt.current,l.context=mo(e,u)),l.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Bl(e,n,u,r),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&Ri.enqueueReplaceState(l,l.state,null),Ci(e,r,l,i),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function ko(e,n){try{var r="",i=n;do r+=he(i),i=i.return;while(i);var l=r}catch(u){l=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:n,stack:l,digest:null}}function Hl(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function Vl(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var lg=typeof WeakMap=="function"?WeakMap:Map;function df(e,n,r){r=sr(-1,r),r.tag=3,r.payload={element:null};var i=n.value;return r.callback=function(){Di||(Di=!0,sc=i),Vl(e,n)},r}function ff(e,n,r){r=sr(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var l=n.value;r.payload=function(){return i(l)},r.callback=function(){Vl(e,n)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){Vl(e,n),typeof i!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),r}function pf(e,n,r){var i=e.pingCache;if(i===null){i=e.pingCache=new lg;var l=new Set;i.set(n,l)}else l=i.get(n),l===void 0&&(l=new Set,i.set(n,l));l.has(r)||(l.add(r),e=Sg.bind(null,e,n,r),n.then(e,e))}function hf(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function mf(e,n,r,i,l){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=sr(-1,1),n.tag=2,jr(r,n,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var cg=Ne.ReactCurrentOwner,Kt=!1;function Bt(e,n,r,i){n.child=e===null?Ld(n,null,r,i):vo(n,e.child,r,i)}function gf(e,n,r,i,l){r=r.render;var u=n.ref;return wo(n,l),i=Pl(e,n,r,i,u,l),r=Ml(),e!==null&&!Kt?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,ir(e,n,l)):(it&&r&&yl(n),n.flags|=1,Bt(e,n,i,l),n.child)}function xf(e,n,r,i,l){if(e===null){var u=r.type;return typeof u=="function"&&!fc(u)&&u.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=u,yf(e,n,u,i,l)):(e=Gi(r.type,null,i,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,(e.lanes&l)===0){var f=u.memoizedProps;if(r=r.compare,r=r!==null?r:rs,r(f,i)&&e.ref===n.ref)return ir(e,n,l)}return n.flags|=1,e=$r(u,i),e.ref=n.ref,e.return=n,n.child=e}function yf(e,n,r,i,l){if(e!==null){var u=e.memoizedProps;if(rs(u,i)&&e.ref===n.ref)if(Kt=!1,n.pendingProps=i=u,(e.lanes&l)!==0)(e.flags&131072)!==0&&(Kt=!0);else return n.lanes=e.lanes,ir(e,n,l)}return Wl(e,n,r,i,l)}function vf(e,n,r){var i=n.pendingProps,l=i.children,u=e!==null?e.memoizedState:null;if(i.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},Xe(Eo,fn),fn|=r;else{if((r&1073741824)===0)return e=u!==null?u.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,Xe(Eo,fn),fn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=u!==null?u.baseLanes:r,Xe(Eo,fn),fn|=i}else u!==null?(i=u.baseLanes|r,n.memoizedState=null):i=r,Xe(Eo,fn),fn|=i;return Bt(e,n,l,r),n.child}function bf(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function Wl(e,n,r,i,l){var u=qt(r)?Dr:Mt.current;return u=mo(n,u),wo(n,l),r=Pl(e,n,r,i,u,l),i=Ml(),e!==null&&!Kt?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,ir(e,n,l)):(it&&i&&yl(n),n.flags|=1,Bt(e,n,r,l),n.child)}function wf(e,n,r,i,l){if(qt(r)){var u=!0;xi(n)}else u=!1;if(wo(n,l),n.stateNode===null)Pi(e,n),cf(n,r,i),Ul(n,r,i,l),i=!0;else if(e===null){var f=n.stateNode,h=n.memoizedProps;f.props=h;var v=f.context,N=r.contextType;typeof N=="object"&&N!==null?N=yn(N):(N=qt(r)?Dr:Mt.current,N=mo(n,N));var D=r.getDerivedStateFromProps,B=typeof D=="function"||typeof f.getSnapshotBeforeUpdate=="function";B||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(h!==i||v!==N)&&uf(n,f,i,N),kr=!1;var F=n.memoizedState;f.state=F,Ci(n,i,f,l),v=n.memoizedState,h!==i||F!==v||Gt.current||kr?(typeof D=="function"&&(Bl(n,r,D,i),v=n.memoizedState),(h=kr||lf(n,r,h,i,F,v,N))?(B||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=i,n.memoizedState=v),f.props=i,f.state=v,f.context=N,i=h):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),i=!1)}else{f=n.stateNode,Md(e,n),h=n.memoizedProps,N=n.type===n.elementType?h:$n(n.type,h),f.props=N,B=n.pendingProps,F=f.context,v=r.contextType,typeof v=="object"&&v!==null?v=yn(v):(v=qt(r)?Dr:Mt.current,v=mo(n,v));var ne=r.getDerivedStateFromProps;(D=typeof ne=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(h!==B||F!==v)&&uf(n,f,i,v),kr=!1,F=n.memoizedState,f.state=F,Ci(n,i,f,l);var ue=n.memoizedState;h!==B||F!==ue||Gt.current||kr?(typeof ne=="function"&&(Bl(n,r,ne,i),ue=n.memoizedState),(N=kr||lf(n,r,N,i,F,ue,v)||!1)?(D||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(i,ue,v),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(i,ue,v)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||h===e.memoizedProps&&F===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&F===e.memoizedState||(n.flags|=1024),n.memoizedProps=i,n.memoizedState=ue),f.props=i,f.state=ue,f.context=v,i=N):(typeof f.componentDidUpdate!="function"||h===e.memoizedProps&&F===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&F===e.memoizedState||(n.flags|=1024),i=!1)}return Gl(e,n,r,i,u,l)}function Gl(e,n,r,i,l,u){bf(e,n);var f=(n.flags&128)!==0;if(!i&&!f)return l&&Ed(n,r,!1),ir(e,n,u);i=n.stateNode,cg.current=n;var h=f&&typeof r.getDerivedStateFromError!="function"?null:i.render();return n.flags|=1,e!==null&&f?(n.child=vo(n,e.child,null,u),n.child=vo(n,null,h,u)):Bt(e,n,h,u),n.memoizedState=i.state,l&&Ed(n,r,!0),n.child}function Sf(e){var n=e.stateNode;n.pendingContext?kd(e,n.pendingContext,n.pendingContext!==n.context):n.context&&kd(e,n.context,!1),Il(e,n.containerInfo)}function kf(e,n,r,i,l){return yo(),Sl(l),n.flags|=256,Bt(e,n,r,i),n.child}var ql={dehydrated:null,treeContext:null,retryLane:0};function Kl(e){return{baseLanes:e,cachePool:null,transitions:null}}function jf(e,n,r){var i=n.pendingProps,l=lt.current,u=!1,f=(n.flags&128)!==0,h;if((h=f)||(h=e!==null&&e.memoizedState===null?!1:(l&2)!==0),h?(u=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),Xe(lt,l&1),e===null)return wl(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=i.children,e=i.fallback,u?(i=n.mode,u=n.child,f={mode:"hidden",children:f},(i&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=qi(f,i,0,null),e=Qr(e,i,r,null),u.return=n,e.return=n,u.sibling=e,n.child=u,n.child.memoizedState=Kl(r),n.memoizedState=ql,e):Yl(n,f));if(l=e.memoizedState,l!==null&&(h=l.dehydrated,h!==null))return ug(e,n,f,i,h,l,r);if(u){u=i.fallback,f=n.mode,l=e.child,h=l.sibling;var v={mode:"hidden",children:i.children};return(f&1)===0&&n.child!==l?(i=n.child,i.childLanes=0,i.pendingProps=v,n.deletions=null):(i=$r(l,v),i.subtreeFlags=l.subtreeFlags&14680064),h!==null?u=$r(h,u):(u=Qr(u,f,r,null),u.flags|=2),u.return=n,i.return=n,i.sibling=u,n.child=i,i=u,u=n.child,f=e.child.memoizedState,f=f===null?Kl(r):{baseLanes:f.baseLanes|r,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=e.childLanes&~r,n.memoizedState=ql,i}return u=e.child,e=u.sibling,i=$r(u,{mode:"visible",children:i.children}),(n.mode&1)===0&&(i.lanes=r),i.return=n,i.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=i,n.memoizedState=null,i}function Yl(e,n){return n=qi({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Li(e,n,r,i){return i!==null&&Sl(i),vo(n,e.child,null,r),e=Yl(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function ug(e,n,r,i,l,u,f){if(r)return n.flags&256?(n.flags&=-257,i=Hl(Error(a(422))),Li(e,n,f,i)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(u=i.fallback,l=n.mode,i=qi({mode:"visible",children:i.children},l,0,null),u=Qr(u,l,f,null),u.flags|=2,i.return=n,u.return=n,i.sibling=u,n.child=i,(n.mode&1)!==0&&vo(n,e.child,null,f),n.child.memoizedState=Kl(f),n.memoizedState=ql,u);if((n.mode&1)===0)return Li(e,n,f,null);if(l.data==="$!"){if(i=l.nextSibling&&l.nextSibling.dataset,i)var h=i.dgst;return i=h,u=Error(a(419)),i=Hl(u,i,void 0),Li(e,n,f,i)}if(h=(f&e.childLanes)!==0,Kt||h){if(i=It,i!==null){switch(f&-f){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(i.suspendedLanes|f))!==0?0:l,l!==0&&l!==u.retryLane&&(u.retryLane=l,or(e,l),Rn(i,e,l,-1))}return dc(),i=Hl(Error(a(421))),Li(e,n,f,i)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=kg.bind(null,e),l._reactRetry=n,null):(e=u.treeContext,dn=vr(l.nextSibling),un=n,it=!0,In=null,e!==null&&(gn[xn++]=nr,gn[xn++]=rr,gn[xn++]=Br,nr=e.id,rr=e.overflow,Br=n),n=Yl(n,i.children),n.flags|=4096,n)}function Ef(e,n,r){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n),Cl(e.return,n,r)}function Ql(e,n,r,i,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:l}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=i,u.tail=r,u.tailMode=l)}function Cf(e,n,r){var i=n.pendingProps,l=i.revealOrder,u=i.tail;if(Bt(e,n,i.children,r),i=lt.current,(i&2)!==0)i=i&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ef(e,r,n);else if(e.tag===19)Ef(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(Xe(lt,i),(n.mode&1)===0)n.memoizedState=null;else switch(l){case"forwards":for(r=n.child,l=null;r!==null;)e=r.alternate,e!==null&&Ni(e)===null&&(l=r),r=r.sibling;r=l,r===null?(l=n.child,n.child=null):(l=r.sibling,r.sibling=null),Ql(n,!1,l,r,u);break;case"backwards":for(r=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&Ni(e)===null){n.child=l;break}e=l.sibling,l.sibling=r,r=l,l=e}Ql(n,!0,r,null,u);break;case"together":Ql(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Pi(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function ir(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Gr|=n.lanes,(r&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=$r(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=$r(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function dg(e,n,r){switch(n.tag){case 3:Sf(n),yo();break;case 5:Fd(n);break;case 1:qt(n.type)&&xi(n);break;case 4:Il(n,n.stateNode.containerInfo);break;case 10:var i=n.type._context,l=n.memoizedProps.value;Xe(ki,i._currentValue),i._currentValue=l;break;case 13:if(i=n.memoizedState,i!==null)return i.dehydrated!==null?(Xe(lt,lt.current&1),n.flags|=128,null):(r&n.child.childLanes)!==0?jf(e,n,r):(Xe(lt,lt.current&1),e=ir(e,n,r),e!==null?e.sibling:null);Xe(lt,lt.current&1);break;case 19:if(i=(r&n.childLanes)!==0,(e.flags&128)!==0){if(i)return Cf(e,n,r);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Xe(lt,lt.current),i)break;return null;case 22:case 23:return n.lanes=0,vf(e,n,r)}return ir(e,n,r)}var Nf,Xl,_f,If;Nf=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},Xl=function(){},_f=function(e,n,r,i){var l=e.memoizedProps;if(l!==i){e=n.stateNode,Vr(Un.current);var u=null;switch(r){case"input":l=ot(e,l),i=ot(e,i),u=[];break;case"select":l=z({},l,{value:void 0}),i=z({},i,{value:void 0}),u=[];break;case"textarea":l=jn(e,l),i=jn(e,i),u=[];break;default:typeof l.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=hi)}Ke(r,i);var f;r=null;for(N in l)if(!i.hasOwnProperty(N)&&l.hasOwnProperty(N)&&l[N]!=null)if(N==="style"){var h=l[N];for(f in h)h.hasOwnProperty(f)&&(r||(r={}),r[f]="")}else N!=="dangerouslySetInnerHTML"&&N!=="children"&&N!=="suppressContentEditableWarning"&&N!=="suppressHydrationWarning"&&N!=="autoFocus"&&(d.hasOwnProperty(N)?u||(u=[]):(u=u||[]).push(N,null));for(N in i){var v=i[N];if(h=l!=null?l[N]:void 0,i.hasOwnProperty(N)&&v!==h&&(v!=null||h!=null))if(N==="style")if(h){for(f in h)!h.hasOwnProperty(f)||v&&v.hasOwnProperty(f)||(r||(r={}),r[f]="");for(f in v)v.hasOwnProperty(f)&&h[f]!==v[f]&&(r||(r={}),r[f]=v[f])}else r||(u||(u=[]),u.push(N,r)),r=v;else N==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,h=h?h.__html:void 0,v!=null&&h!==v&&(u=u||[]).push(N,v)):N==="children"?typeof v!="string"&&typeof v!="number"||(u=u||[]).push(N,""+v):N!=="suppressContentEditableWarning"&&N!=="suppressHydrationWarning"&&(d.hasOwnProperty(N)?(v!=null&&N==="onScroll"&&et("scroll",e),u||h===v||(u=[])):(u=u||[]).push(N,v))}r&&(u=u||[]).push("style",r);var N=u;(n.updateQueue=N)&&(n.flags|=4)}},If=function(e,n,r,i){r!==i&&(n.flags|=4)};function ys(e,n){if(!it)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function zt(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(n)for(var l=e.child;l!==null;)r|=l.lanes|l.childLanes,i|=l.subtreeFlags&14680064,i|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)r|=l.lanes|l.childLanes,i|=l.subtreeFlags,i|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=i,e.childLanes=r,n}function fg(e,n,r){var i=n.pendingProps;switch(vl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zt(n),null;case 1:return qt(n.type)&&gi(),zt(n),null;case 3:return i=n.stateNode,So(),tt(Gt),tt(Mt),Al(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(wi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,In!==null&&(lc(In),In=null))),Xl(e,n),zt(n),null;case 5:$l(n);var l=Vr(ps.current);if(r=n.type,e!==null&&n.stateNode!=null)_f(e,n,r,i,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!i){if(n.stateNode===null)throw Error(a(166));return zt(n),null}if(e=Vr(Un.current),wi(n)){i=n.stateNode,r=n.type;var u=n.memoizedProps;switch(i[Bn]=n,i[ls]=u,e=(n.mode&1)!==0,r){case"dialog":et("cancel",i),et("close",i);break;case"iframe":case"object":case"embed":et("load",i);break;case"video":case"audio":for(l=0;l<ss.length;l++)et(ss[l],i);break;case"source":et("error",i);break;case"img":case"image":case"link":et("error",i),et("load",i);break;case"details":et("toggle",i);break;case"input":en(i,u),et("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!u.multiple},et("invalid",i);break;case"textarea":nn(i,u),et("invalid",i)}Ke(r,u),l=null;for(var f in u)if(u.hasOwnProperty(f)){var h=u[f];f==="children"?typeof h=="string"?i.textContent!==h&&(u.suppressHydrationWarning!==!0&&pi(i.textContent,h,e),l=["children",h]):typeof h=="number"&&i.textContent!==""+h&&(u.suppressHydrationWarning!==!0&&pi(i.textContent,h,e),l=["children",""+h]):d.hasOwnProperty(f)&&h!=null&&f==="onScroll"&&et("scroll",i)}switch(r){case"input":ft(i),Ht(i,u,!0);break;case"textarea":ft(i),gt(i);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(i.onclick=hi)}i=l,n.updateQueue=i,i!==null&&(n.flags|=4)}else{f=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=pt(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=f.createElement(r,{is:i.is}):(e=f.createElement(r),r==="select"&&(f=e,i.multiple?f.multiple=!0:i.size&&(f.size=i.size))):e=f.createElementNS(e,r),e[Bn]=n,e[ls]=i,Nf(e,n,!1,!1),n.stateNode=e;e:{switch(f=xt(r,i),r){case"dialog":et("cancel",e),et("close",e),l=i;break;case"iframe":case"object":case"embed":et("load",e),l=i;break;case"video":case"audio":for(l=0;l<ss.length;l++)et(ss[l],e);l=i;break;case"source":et("error",e),l=i;break;case"img":case"image":case"link":et("error",e),et("load",e),l=i;break;case"details":et("toggle",e),l=i;break;case"input":en(e,i),l=ot(e,i),et("invalid",e);break;case"option":l=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},l=z({},i,{value:void 0}),et("invalid",e);break;case"textarea":nn(e,i),l=jn(e,i),et("invalid",e);break;default:l=i}Ke(r,l),h=l;for(u in h)if(h.hasOwnProperty(u)){var v=h[u];u==="style"?Qn(e,v):u==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,v!=null&&Vt(e,v)):u==="children"?typeof v=="string"?(r!=="textarea"||v!=="")&&Lt(e,v):typeof v=="number"&&Lt(e,""+v):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?v!=null&&u==="onScroll"&&et("scroll",e):v!=null&&se(e,u,v,f))}switch(r){case"input":ft(e),Ht(e,i,!1);break;case"textarea":ft(e),gt(e);break;case"option":i.value!=null&&e.setAttribute("value",""+pe(i.value));break;case"select":e.multiple=!!i.multiple,u=i.value,u!=null?st(e,!!i.multiple,u,!1):i.defaultValue!=null&&st(e,!!i.multiple,i.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=hi)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return zt(n),null;case 6:if(e&&n.stateNode!=null)If(e,n,e.memoizedProps,i);else{if(typeof i!="string"&&n.stateNode===null)throw Error(a(166));if(r=Vr(ps.current),Vr(Un.current),wi(n)){if(i=n.stateNode,r=n.memoizedProps,i[Bn]=n,(u=i.nodeValue!==r)&&(e=un,e!==null))switch(e.tag){case 3:pi(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&pi(i.nodeValue,r,(e.mode&1)!==0)}u&&(n.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[Bn]=n,n.stateNode=i}return zt(n),null;case 13:if(tt(lt),i=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(it&&dn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Td(),yo(),n.flags|=98560,u=!1;else if(u=wi(n),i!==null&&i.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[Bn]=n}else yo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;zt(n),u=!1}else In!==null&&(lc(In),In=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=r,n):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(lt.current&1)!==0?kt===0&&(kt=3):dc())),n.updateQueue!==null&&(n.flags|=4),zt(n),null);case 4:return So(),Xl(e,n),e===null&&is(n.stateNode.containerInfo),zt(n),null;case 10:return El(n.type._context),zt(n),null;case 17:return qt(n.type)&&gi(),zt(n),null;case 19:if(tt(lt),u=n.memoizedState,u===null)return zt(n),null;if(i=(n.flags&128)!==0,f=u.rendering,f===null)if(i)ys(u,!1);else{if(kt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Ni(e),f!==null){for(n.flags|=128,ys(u,!1),i=f.updateQueue,i!==null&&(n.updateQueue=i,n.flags|=4),n.subtreeFlags=0,i=r,r=n.child;r!==null;)u=r,e=i,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,e=f.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return Xe(lt,lt.current&1|2),n.child}e=e.sibling}u.tail!==null&&at()>Co&&(n.flags|=128,i=!0,ys(u,!1),n.lanes=4194304)}else{if(!i)if(e=Ni(f),e!==null){if(n.flags|=128,i=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),ys(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!it)return zt(n),null}else 2*at()-u.renderingStartTime>Co&&r!==1073741824&&(n.flags|=128,i=!0,ys(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(r=u.last,r!==null?r.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=at(),n.sibling=null,r=lt.current,Xe(lt,i?r&1|2:r&1),n):(zt(n),null);case 22:case 23:return uc(),i=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(n.flags|=8192),i&&(n.mode&1)!==0?(fn&1073741824)!==0&&(zt(n),n.subtreeFlags&6&&(n.flags|=8192)):zt(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function pg(e,n){switch(vl(n),n.tag){case 1:return qt(n.type)&&gi(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return So(),tt(Gt),tt(Mt),Al(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return $l(n),null;case 13:if(tt(lt),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));yo()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return tt(lt),null;case 4:return So(),null;case 10:return El(n.type._context),null;case 22:case 23:return uc(),null;case 24:return null;default:return null}}var Mi=!1,Ft=!1,hg=typeof WeakSet=="function"?WeakSet:Set,le=null;function jo(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){dt(e,n,i)}else r.current=null}function Jl(e,n,r){try{r()}catch(i){dt(e,n,i)}}var $f=!1;function mg(e,n){if(ul=ni,e=ad(),nl(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var l=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{r.nodeType,u.nodeType}catch{r=null;break e}var f=0,h=-1,v=-1,N=0,D=0,B=e,F=null;t:for(;;){for(var ne;B!==r||l!==0&&B.nodeType!==3||(h=f+l),B!==u||i!==0&&B.nodeType!==3||(v=f+i),B.nodeType===3&&(f+=B.nodeValue.length),(ne=B.firstChild)!==null;)F=B,B=ne;for(;;){if(B===e)break t;if(F===r&&++N===l&&(h=f),F===u&&++D===i&&(v=f),(ne=B.nextSibling)!==null)break;B=F,F=B.parentNode}B=ne}r=h===-1||v===-1?null:{start:h,end:v}}else r=null}r=r||{start:0,end:0}}else r=null;for(dl={focusedElem:e,selectionRange:r},ni=!1,le=n;le!==null;)if(n=le,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,le=e;else for(;le!==null;){n=le;try{var ue=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(ue!==null){var fe=ue.memoizedProps,mt=ue.memoizedState,S=n.stateNode,w=S.getSnapshotBeforeUpdate(n.elementType===n.type?fe:$n(n.type,fe),mt);S.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var j=n.stateNode.containerInfo;j.nodeType===1?j.textContent="":j.nodeType===9&&j.documentElement&&j.removeChild(j.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(G){dt(n,n.return,G)}if(e=n.sibling,e!==null){e.return=n.return,le=e;break}le=n.return}return ue=$f,$f=!1,ue}function vs(e,n,r){var i=n.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var l=i=i.next;do{if((l.tag&e)===e){var u=l.destroy;l.destroy=void 0,u!==void 0&&Jl(n,r,u)}l=l.next}while(l!==i)}}function Oi(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==n)}}function Zl(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function Tf(e){var n=e.alternate;n!==null&&(e.alternate=null,Tf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Bn],delete n[ls],delete n[ml],delete n[Xm],delete n[Jm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Af(e){return e.tag===5||e.tag===3||e.tag===4}function Rf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Af(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ec(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=hi));else if(i!==4&&(e=e.child,e!==null))for(ec(e,n,r),e=e.sibling;e!==null;)ec(e,n,r),e=e.sibling}function tc(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(tc(e,n,r),e=e.sibling;e!==null;)tc(e,n,r),e=e.sibling}var Tt=null,Tn=!1;function Er(e,n,r){for(r=r.child;r!==null;)Lf(e,n,r),r=r.sibling}function Lf(e,n,r){if(ln&&typeof ln.onCommitFiberUnmount=="function")try{ln.onCommitFiberUnmount(Or,r)}catch{}switch(r.tag){case 5:Ft||jo(r,n);case 6:var i=Tt,l=Tn;Tt=null,Er(e,n,r),Tt=i,Tn=l,Tt!==null&&(Tn?(e=Tt,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Tt.removeChild(r.stateNode));break;case 18:Tt!==null&&(Tn?(e=Tt,r=r.stateNode,e.nodeType===8?hl(e.parentNode,r):e.nodeType===1&&hl(e,r),Xo(e)):hl(Tt,r.stateNode));break;case 4:i=Tt,l=Tn,Tt=r.stateNode.containerInfo,Tn=!0,Er(e,n,r),Tt=i,Tn=l;break;case 0:case 11:case 14:case 15:if(!Ft&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){l=i=i.next;do{var u=l,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&Jl(r,n,f),l=l.next}while(l!==i)}Er(e,n,r);break;case 1:if(!Ft&&(jo(r,n),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(h){dt(r,n,h)}Er(e,n,r);break;case 21:Er(e,n,r);break;case 22:r.mode&1?(Ft=(i=Ft)||r.memoizedState!==null,Er(e,n,r),Ft=i):Er(e,n,r);break;default:Er(e,n,r)}}function Pf(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new hg),n.forEach(function(i){var l=jg.bind(null,e,i);r.has(i)||(r.add(i),i.then(l,l))})}}function An(e,n){var r=n.deletions;if(r!==null)for(var i=0;i<r.length;i++){var l=r[i];try{var u=e,f=n,h=f;e:for(;h!==null;){switch(h.tag){case 5:Tt=h.stateNode,Tn=!1;break e;case 3:Tt=h.stateNode.containerInfo,Tn=!0;break e;case 4:Tt=h.stateNode.containerInfo,Tn=!0;break e}h=h.return}if(Tt===null)throw Error(a(160));Lf(u,f,l),Tt=null,Tn=!1;var v=l.alternate;v!==null&&(v.return=null),l.return=null}catch(N){dt(l,n,N)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Mf(n,e),n=n.sibling}function Mf(e,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(An(n,e),Vn(e),i&4){try{vs(3,e,e.return),Oi(3,e)}catch(fe){dt(e,e.return,fe)}try{vs(5,e,e.return)}catch(fe){dt(e,e.return,fe)}}break;case 1:An(n,e),Vn(e),i&512&&r!==null&&jo(r,r.return);break;case 5:if(An(n,e),Vn(e),i&512&&r!==null&&jo(r,r.return),e.flags&32){var l=e.stateNode;try{Lt(l,"")}catch(fe){dt(e,e.return,fe)}}if(i&4&&(l=e.stateNode,l!=null)){var u=e.memoizedProps,f=r!==null?r.memoizedProps:u,h=e.type,v=e.updateQueue;if(e.updateQueue=null,v!==null)try{h==="input"&&u.type==="radio"&&u.name!=null&&pn(l,u),xt(h,f);var N=xt(h,u);for(f=0;f<v.length;f+=2){var D=v[f],B=v[f+1];D==="style"?Qn(l,B):D==="dangerouslySetInnerHTML"?Vt(l,B):D==="children"?Lt(l,B):se(l,D,B,N)}switch(h){case"input":ze(l,u);break;case"textarea":Ye(l,u);break;case"select":var F=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!u.multiple;var ne=u.value;ne!=null?st(l,!!u.multiple,ne,!1):F!==!!u.multiple&&(u.defaultValue!=null?st(l,!!u.multiple,u.defaultValue,!0):st(l,!!u.multiple,u.multiple?[]:"",!1))}l[ls]=u}catch(fe){dt(e,e.return,fe)}}break;case 6:if(An(n,e),Vn(e),i&4){if(e.stateNode===null)throw Error(a(162));l=e.stateNode,u=e.memoizedProps;try{l.nodeValue=u}catch(fe){dt(e,e.return,fe)}}break;case 3:if(An(n,e),Vn(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Xo(n.containerInfo)}catch(fe){dt(e,e.return,fe)}break;case 4:An(n,e),Vn(e);break;case 13:An(n,e),Vn(e),l=e.child,l.flags&8192&&(u=l.memoizedState!==null,l.stateNode.isHidden=u,!u||l.alternate!==null&&l.alternate.memoizedState!==null||(oc=at())),i&4&&Pf(e);break;case 22:if(D=r!==null&&r.memoizedState!==null,e.mode&1?(Ft=(N=Ft)||D,An(n,e),Ft=N):An(n,e),Vn(e),i&8192){if(N=e.memoizedState!==null,(e.stateNode.isHidden=N)&&!D&&(e.mode&1)!==0)for(le=e,D=e.child;D!==null;){for(B=le=D;le!==null;){switch(F=le,ne=F.child,F.tag){case 0:case 11:case 14:case 15:vs(4,F,F.return);break;case 1:jo(F,F.return);var ue=F.stateNode;if(typeof ue.componentWillUnmount=="function"){i=F,r=F.return;try{n=i,ue.props=n.memoizedProps,ue.state=n.memoizedState,ue.componentWillUnmount()}catch(fe){dt(i,r,fe)}}break;case 5:jo(F,F.return);break;case 22:if(F.memoizedState!==null){Ff(B);continue}}ne!==null?(ne.return=F,le=ne):Ff(B)}D=D.sibling}e:for(D=null,B=e;;){if(B.tag===5){if(D===null){D=B;try{l=B.stateNode,N?(u=l.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(h=B.stateNode,v=B.memoizedProps.style,f=v!=null&&v.hasOwnProperty("display")?v.display:null,h.style.display=hn("display",f))}catch(fe){dt(e,e.return,fe)}}}else if(B.tag===6){if(D===null)try{B.stateNode.nodeValue=N?"":B.memoizedProps}catch(fe){dt(e,e.return,fe)}}else if((B.tag!==22&&B.tag!==23||B.memoizedState===null||B===e)&&B.child!==null){B.child.return=B,B=B.child;continue}if(B===e)break e;for(;B.sibling===null;){if(B.return===null||B.return===e)break e;D===B&&(D=null),B=B.return}D===B&&(D=null),B.sibling.return=B.return,B=B.sibling}}break;case 19:An(n,e),Vn(e),i&4&&Pf(e);break;case 21:break;default:An(n,e),Vn(e)}}function Vn(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if(Af(r)){var i=r;break e}r=r.return}throw Error(a(160))}switch(i.tag){case 5:var l=i.stateNode;i.flags&32&&(Lt(l,""),i.flags&=-33);var u=Rf(e);tc(e,u,l);break;case 3:case 4:var f=i.stateNode.containerInfo,h=Rf(e);ec(e,h,f);break;default:throw Error(a(161))}}catch(v){dt(e,e.return,v)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function gg(e,n,r){le=e,Of(e)}function Of(e,n,r){for(var i=(e.mode&1)!==0;le!==null;){var l=le,u=l.child;if(l.tag===22&&i){var f=l.memoizedState!==null||Mi;if(!f){var h=l.alternate,v=h!==null&&h.memoizedState!==null||Ft;h=Mi;var N=Ft;if(Mi=f,(Ft=v)&&!N)for(le=l;le!==null;)f=le,v=f.child,f.tag===22&&f.memoizedState!==null?Df(l):v!==null?(v.return=f,le=v):Df(l);for(;u!==null;)le=u,Of(u),u=u.sibling;le=l,Mi=h,Ft=N}zf(e)}else(l.subtreeFlags&8772)!==0&&u!==null?(u.return=l,le=u):zf(e)}}function zf(e){for(;le!==null;){var n=le;if((n.flags&8772)!==0){var r=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Ft||Oi(5,n);break;case 1:var i=n.stateNode;if(n.flags&4&&!Ft)if(r===null)i.componentDidMount();else{var l=n.elementType===n.type?r.memoizedProps:$n(n.type,r.memoizedProps);i.componentDidUpdate(l,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&zd(n,u,i);break;case 3:var f=n.updateQueue;if(f!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}zd(n,f,r)}break;case 5:var h=n.stateNode;if(r===null&&n.flags&4){r=h;var v=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":v.autoFocus&&r.focus();break;case"img":v.src&&(r.src=v.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var N=n.alternate;if(N!==null){var D=N.memoizedState;if(D!==null){var B=D.dehydrated;B!==null&&Xo(B)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}Ft||n.flags&512&&Zl(n)}catch(F){dt(n,n.return,F)}}if(n===e){le=null;break}if(r=n.sibling,r!==null){r.return=n.return,le=r;break}le=n.return}}function Ff(e){for(;le!==null;){var n=le;if(n===e){le=null;break}var r=n.sibling;if(r!==null){r.return=n.return,le=r;break}le=n.return}}function Df(e){for(;le!==null;){var n=le;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{Oi(4,n)}catch(v){dt(n,r,v)}break;case 1:var i=n.stateNode;if(typeof i.componentDidMount=="function"){var l=n.return;try{i.componentDidMount()}catch(v){dt(n,l,v)}}var u=n.return;try{Zl(n)}catch(v){dt(n,u,v)}break;case 5:var f=n.return;try{Zl(n)}catch(v){dt(n,f,v)}}}catch(v){dt(n,n.return,v)}if(n===e){le=null;break}var h=n.sibling;if(h!==null){h.return=n.return,le=h;break}le=n.return}}var xg=Math.ceil,zi=Ne.ReactCurrentDispatcher,nc=Ne.ReactCurrentOwner,bn=Ne.ReactCurrentBatchConfig,De=0,It=null,yt=null,At=0,fn=0,Eo=br(0),kt=0,bs=null,Gr=0,Fi=0,rc=0,ws=null,Yt=null,oc=0,Co=1/0,ar=null,Di=!1,sc=null,Cr=null,Bi=!1,Nr=null,Ui=0,Ss=0,ic=null,Hi=-1,Vi=0;function Ut(){return(De&6)!==0?at():Hi!==-1?Hi:Hi=at()}function _r(e){return(e.mode&1)===0?1:(De&2)!==0&&At!==0?At&-At:eg.transition!==null?(Vi===0&&(Vi=Dn()),Vi):(e=Ge,e!==0||(e=window.event,e=e===void 0?16:Bu(e.type)),e)}function Rn(e,n,r,i){if(50<Ss)throw Ss=0,ic=null,Error(a(185));Go(e,r,i),((De&2)===0||e!==It)&&(e===It&&((De&2)===0&&(Fi|=r),kt===4&&Ir(e,At)),Qt(e,i),r===1&&De===0&&(n.mode&1)===0&&(Co=at()+500,yi&&Sr()))}function Qt(e,n){var r=e.callbackNode;Nn(e,n);var i=Cn(e,e===It?At:0);if(i===0)r!==null&&Qs(r),e.callbackNode=null,e.callbackPriority=0;else if(n=i&-i,e.callbackPriority!==n){if(r!=null&&Qs(r),n===1)e.tag===0?Zm(Uf.bind(null,e)):Cd(Uf.bind(null,e)),Ym(function(){(De&6)===0&&Sr()}),r=null;else{switch(Ru(i)){case 1:r=Wo;break;case 4:r=Xs;break;case 16:r=oo;break;case 536870912:r=Js;break;default:r=oo}r=Qf(r,Bf.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function Bf(e,n){if(Hi=-1,Vi=0,(De&6)!==0)throw Error(a(327));var r=e.callbackNode;if(No()&&e.callbackNode!==r)return null;var i=Cn(e,e===It?At:0);if(i===0)return null;if((i&30)!==0||(i&e.expiredLanes)!==0||n)n=Wi(e,i);else{n=i;var l=De;De|=2;var u=Vf();(It!==e||At!==n)&&(ar=null,Co=at()+500,Kr(e,n));do try{bg();break}catch(h){Hf(e,h)}while(!0);jl(),zi.current=u,De=l,yt!==null?n=0:(It=null,At=0,n=kt)}if(n!==0){if(n===2&&(l=Zn(e),l!==0&&(i=l,n=ac(e,l))),n===1)throw r=bs,Kr(e,0),Ir(e,i),Qt(e,at()),r;if(n===6)Ir(e,i);else{if(l=e.current.alternate,(i&30)===0&&!yg(l)&&(n=Wi(e,i),n===2&&(u=Zn(e),u!==0&&(i=u,n=ac(e,u))),n===1))throw r=bs,Kr(e,0),Ir(e,i),Qt(e,at()),r;switch(e.finishedWork=l,e.finishedLanes=i,n){case 0:case 1:throw Error(a(345));case 2:Yr(e,Yt,ar);break;case 3:if(Ir(e,i),(i&130023424)===i&&(n=oc+500-at(),10<n)){if(Cn(e,0)!==0)break;if(l=e.suspendedLanes,(l&i)!==i){Ut(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=pl(Yr.bind(null,e,Yt,ar),n);break}Yr(e,Yt,ar);break;case 4:if(Ir(e,i),(i&4194240)===i)break;for(n=e.eventTimes,l=-1;0<i;){var f=31-y(i);u=1<<f,f=n[f],f>l&&(l=f),i&=~u}if(i=l,i=at()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*xg(i/1960))-i,10<i){e.timeoutHandle=pl(Yr.bind(null,e,Yt,ar),i);break}Yr(e,Yt,ar);break;case 5:Yr(e,Yt,ar);break;default:throw Error(a(329))}}}return Qt(e,at()),e.callbackNode===r?Bf.bind(null,e):null}function ac(e,n){var r=ws;return e.current.memoizedState.isDehydrated&&(Kr(e,n).flags|=256),e=Wi(e,n),e!==2&&(n=Yt,Yt=r,n!==null&&lc(n)),e}function lc(e){Yt===null?Yt=e:Yt.push.apply(Yt,e)}function yg(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var l=r[i],u=l.getSnapshot;l=l.value;try{if(!_n(u(),l))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ir(e,n){for(n&=~rc,n&=~Fi,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-y(n),i=1<<r;e[r]=-1,n&=~i}}function Uf(e){if((De&6)!==0)throw Error(a(327));No();var n=Cn(e,0);if((n&1)===0)return Qt(e,at()),null;var r=Wi(e,n);if(e.tag!==0&&r===2){var i=Zn(e);i!==0&&(n=i,r=ac(e,i))}if(r===1)throw r=bs,Kr(e,0),Ir(e,n),Qt(e,at()),r;if(r===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Yr(e,Yt,ar),Qt(e,at()),null}function cc(e,n){var r=De;De|=1;try{return e(n)}finally{De=r,De===0&&(Co=at()+500,yi&&Sr())}}function qr(e){Nr!==null&&Nr.tag===0&&(De&6)===0&&No();var n=De;De|=1;var r=bn.transition,i=Ge;try{if(bn.transition=null,Ge=1,e)return e()}finally{Ge=i,bn.transition=r,De=n,(De&6)===0&&Sr()}}function uc(){fn=Eo.current,tt(Eo)}function Kr(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,Km(r)),yt!==null)for(r=yt.return;r!==null;){var i=r;switch(vl(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&gi();break;case 3:So(),tt(Gt),tt(Mt),Al();break;case 5:$l(i);break;case 4:So();break;case 13:tt(lt);break;case 19:tt(lt);break;case 10:El(i.type._context);break;case 22:case 23:uc()}r=r.return}if(It=e,yt=e=$r(e.current,null),At=fn=n,kt=0,bs=null,rc=Fi=Gr=0,Yt=ws=null,Hr!==null){for(n=0;n<Hr.length;n++)if(r=Hr[n],i=r.interleaved,i!==null){r.interleaved=null;var l=i.next,u=r.pending;if(u!==null){var f=u.next;u.next=l,i.next=f}r.pending=i}Hr=null}return e}function Hf(e,n){do{var r=yt;try{if(jl(),_i.current=Ai,Ii){for(var i=ct.memoizedState;i!==null;){var l=i.queue;l!==null&&(l.pending=null),i=i.next}Ii=!1}if(Wr=0,_t=St=ct=null,hs=!1,ms=0,nc.current=null,r===null||r.return===null){kt=1,bs=n,yt=null;break}e:{var u=e,f=r.return,h=r,v=n;if(n=At,h.flags|=32768,v!==null&&typeof v=="object"&&typeof v.then=="function"){var N=v,D=h,B=D.tag;if((D.mode&1)===0&&(B===0||B===11||B===15)){var F=D.alternate;F?(D.updateQueue=F.updateQueue,D.memoizedState=F.memoizedState,D.lanes=F.lanes):(D.updateQueue=null,D.memoizedState=null)}var ne=hf(f);if(ne!==null){ne.flags&=-257,mf(ne,f,h,u,n),ne.mode&1&&pf(u,N,n),n=ne,v=N;var ue=n.updateQueue;if(ue===null){var fe=new Set;fe.add(v),n.updateQueue=fe}else ue.add(v);break e}else{if((n&1)===0){pf(u,N,n),dc();break e}v=Error(a(426))}}else if(it&&h.mode&1){var mt=hf(f);if(mt!==null){(mt.flags&65536)===0&&(mt.flags|=256),mf(mt,f,h,u,n),Sl(ko(v,h));break e}}u=v=ko(v,h),kt!==4&&(kt=2),ws===null?ws=[u]:ws.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var S=df(u,v,n);Od(u,S);break e;case 1:h=v;var w=u.type,j=u.stateNode;if((u.flags&128)===0&&(typeof w.getDerivedStateFromError=="function"||j!==null&&typeof j.componentDidCatch=="function"&&(Cr===null||!Cr.has(j)))){u.flags|=65536,n&=-n,u.lanes|=n;var G=ff(u,h,n);Od(u,G);break e}}u=u.return}while(u!==null)}Gf(r)}catch(me){n=me,yt===r&&r!==null&&(yt=r=r.return);continue}break}while(!0)}function Vf(){var e=zi.current;return zi.current=Ai,e===null?Ai:e}function dc(){(kt===0||kt===3||kt===2)&&(kt=4),It===null||(Gr&268435455)===0&&(Fi&268435455)===0||Ir(It,At)}function Wi(e,n){var r=De;De|=2;var i=Vf();(It!==e||At!==n)&&(ar=null,Kr(e,n));do try{vg();break}catch(l){Hf(e,l)}while(!0);if(jl(),De=r,zi.current=i,yt!==null)throw Error(a(261));return It=null,At=0,kt}function vg(){for(;yt!==null;)Wf(yt)}function bg(){for(;yt!==null&&!Vo();)Wf(yt)}function Wf(e){var n=Yf(e.alternate,e,fn);e.memoizedProps=e.pendingProps,n===null?Gf(e):yt=n,nc.current=null}function Gf(e){var n=e;do{var r=n.alternate;if(e=n.return,(n.flags&32768)===0){if(r=fg(r,n,fn),r!==null){yt=r;return}}else{if(r=pg(r,n),r!==null){r.flags&=32767,yt=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{kt=6,yt=null;return}}if(n=n.sibling,n!==null){yt=n;return}yt=n=e}while(n!==null);kt===0&&(kt=5)}function Yr(e,n,r){var i=Ge,l=bn.transition;try{bn.transition=null,Ge=1,wg(e,n,r,i)}finally{bn.transition=l,Ge=i}return null}function wg(e,n,r,i){do No();while(Nr!==null);if((De&6)!==0)throw Error(a(327));r=e.finishedWork;var l=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var u=r.lanes|r.childLanes;if(tm(e,u),e===It&&(yt=It=null,At=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||Bi||(Bi=!0,Qf(oo,function(){return No(),null})),u=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||u){u=bn.transition,bn.transition=null;var f=Ge;Ge=1;var h=De;De|=4,nc.current=null,mg(e,r),Mf(r,e),Bm(dl),ni=!!ul,dl=ul=null,e.current=r,gg(r),ro(),De=h,Ge=f,bn.transition=u}else e.current=r;if(Bi&&(Bi=!1,Nr=e,Ui=l),u=e.pendingLanes,u===0&&(Cr=null),Zs(r.stateNode),Qt(e,at()),n!==null)for(i=e.onRecoverableError,r=0;r<n.length;r++)l=n[r],i(l.value,{componentStack:l.stack,digest:l.digest});if(Di)throw Di=!1,e=sc,sc=null,e;return(Ui&1)!==0&&e.tag!==0&&No(),u=e.pendingLanes,(u&1)!==0?e===ic?Ss++:(Ss=0,ic=e):Ss=0,Sr(),null}function No(){if(Nr!==null){var e=Ru(Ui),n=bn.transition,r=Ge;try{if(bn.transition=null,Ge=16>e?16:e,Nr===null)var i=!1;else{if(e=Nr,Nr=null,Ui=0,(De&6)!==0)throw Error(a(331));var l=De;for(De|=4,le=e.current;le!==null;){var u=le,f=u.child;if((le.flags&16)!==0){var h=u.deletions;if(h!==null){for(var v=0;v<h.length;v++){var N=h[v];for(le=N;le!==null;){var D=le;switch(D.tag){case 0:case 11:case 15:vs(8,D,u)}var B=D.child;if(B!==null)B.return=D,le=B;else for(;le!==null;){D=le;var F=D.sibling,ne=D.return;if(Tf(D),D===N){le=null;break}if(F!==null){F.return=ne,le=F;break}le=ne}}}var ue=u.alternate;if(ue!==null){var fe=ue.child;if(fe!==null){ue.child=null;do{var mt=fe.sibling;fe.sibling=null,fe=mt}while(fe!==null)}}le=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,le=f;else e:for(;le!==null;){if(u=le,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:vs(9,u,u.return)}var S=u.sibling;if(S!==null){S.return=u.return,le=S;break e}le=u.return}}var w=e.current;for(le=w;le!==null;){f=le;var j=f.child;if((f.subtreeFlags&2064)!==0&&j!==null)j.return=f,le=j;else e:for(f=w;le!==null;){if(h=le,(h.flags&2048)!==0)try{switch(h.tag){case 0:case 11:case 15:Oi(9,h)}}catch(me){dt(h,h.return,me)}if(h===f){le=null;break e}var G=h.sibling;if(G!==null){G.return=h.return,le=G;break e}le=h.return}}if(De=l,Sr(),ln&&typeof ln.onPostCommitFiberRoot=="function")try{ln.onPostCommitFiberRoot(Or,e)}catch{}i=!0}return i}finally{Ge=r,bn.transition=n}}return!1}function qf(e,n,r){n=ko(r,n),n=df(e,n,1),e=jr(e,n,1),n=Ut(),e!==null&&(Go(e,1,n),Qt(e,n))}function dt(e,n,r){if(e.tag===3)qf(e,e,r);else for(;n!==null;){if(n.tag===3){qf(n,e,r);break}else if(n.tag===1){var i=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Cr===null||!Cr.has(i))){e=ko(r,e),e=ff(n,e,1),n=jr(n,e,1),e=Ut(),n!==null&&(Go(n,1,e),Qt(n,e));break}}n=n.return}}function Sg(e,n,r){var i=e.pingCache;i!==null&&i.delete(n),n=Ut(),e.pingedLanes|=e.suspendedLanes&r,It===e&&(At&r)===r&&(kt===4||kt===3&&(At&130023424)===At&&500>at()-oc?Kr(e,0):rc|=r),Qt(e,n)}function Kf(e,n){n===0&&((e.mode&1)===0?n=1:(n=Ie,Ie<<=1,(Ie&130023424)===0&&(Ie=4194304)));var r=Ut();e=or(e,n),e!==null&&(Go(e,n,r),Qt(e,r))}function kg(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),Kf(e,r)}function jg(e,n){var r=0;switch(e.tag){case 13:var i=e.stateNode,l=e.memoizedState;l!==null&&(r=l.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(a(314))}i!==null&&i.delete(n),Kf(e,r)}var Yf;Yf=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||Gt.current)Kt=!0;else{if((e.lanes&r)===0&&(n.flags&128)===0)return Kt=!1,dg(e,n,r);Kt=(e.flags&131072)!==0}else Kt=!1,it&&(n.flags&1048576)!==0&&Nd(n,bi,n.index);switch(n.lanes=0,n.tag){case 2:var i=n.type;Pi(e,n),e=n.pendingProps;var l=mo(n,Mt.current);wo(n,r),l=Pl(null,n,i,e,l,r);var u=Ml();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,qt(i)?(u=!0,xi(n)):u=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,_l(n),l.updater=Ri,n.stateNode=l,l._reactInternals=n,Ul(n,i,e,r),n=Gl(null,n,i,!0,u,r)):(n.tag=0,it&&u&&yl(n),Bt(null,n,l,r),n=n.child),n;case 16:i=n.elementType;e:{switch(Pi(e,n),e=n.pendingProps,l=i._init,i=l(i._payload),n.type=i,l=n.tag=Cg(i),e=$n(i,e),l){case 0:n=Wl(null,n,i,e,r);break e;case 1:n=wf(null,n,i,e,r);break e;case 11:n=gf(null,n,i,e,r);break e;case 14:n=xf(null,n,i,$n(i.type,e),r);break e}throw Error(a(306,i,""))}return n;case 0:return i=n.type,l=n.pendingProps,l=n.elementType===i?l:$n(i,l),Wl(e,n,i,l,r);case 1:return i=n.type,l=n.pendingProps,l=n.elementType===i?l:$n(i,l),wf(e,n,i,l,r);case 3:e:{if(Sf(n),e===null)throw Error(a(387));i=n.pendingProps,u=n.memoizedState,l=u.element,Md(e,n),Ci(n,i,null,r);var f=n.memoizedState;if(i=f.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){l=ko(Error(a(423)),n),n=kf(e,n,i,r,l);break e}else if(i!==l){l=ko(Error(a(424)),n),n=kf(e,n,i,r,l);break e}else for(dn=vr(n.stateNode.containerInfo.firstChild),un=n,it=!0,In=null,r=Ld(n,null,i,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(yo(),i===l){n=ir(e,n,r);break e}Bt(e,n,i,r)}n=n.child}return n;case 5:return Fd(n),e===null&&wl(n),i=n.type,l=n.pendingProps,u=e!==null?e.memoizedProps:null,f=l.children,fl(i,l)?f=null:u!==null&&fl(i,u)&&(n.flags|=32),bf(e,n),Bt(e,n,f,r),n.child;case 6:return e===null&&wl(n),null;case 13:return jf(e,n,r);case 4:return Il(n,n.stateNode.containerInfo),i=n.pendingProps,e===null?n.child=vo(n,null,i,r):Bt(e,n,i,r),n.child;case 11:return i=n.type,l=n.pendingProps,l=n.elementType===i?l:$n(i,l),gf(e,n,i,l,r);case 7:return Bt(e,n,n.pendingProps,r),n.child;case 8:return Bt(e,n,n.pendingProps.children,r),n.child;case 12:return Bt(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(i=n.type._context,l=n.pendingProps,u=n.memoizedProps,f=l.value,Xe(ki,i._currentValue),i._currentValue=f,u!==null)if(_n(u.value,f)){if(u.children===l.children&&!Gt.current){n=ir(e,n,r);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var h=u.dependencies;if(h!==null){f=u.child;for(var v=h.firstContext;v!==null;){if(v.context===i){if(u.tag===1){v=sr(-1,r&-r),v.tag=2;var N=u.updateQueue;if(N!==null){N=N.shared;var D=N.pending;D===null?v.next=v:(v.next=D.next,D.next=v),N.pending=v}}u.lanes|=r,v=u.alternate,v!==null&&(v.lanes|=r),Cl(u.return,r,n),h.lanes|=r;break}v=v.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(a(341));f.lanes|=r,h=f.alternate,h!==null&&(h.lanes|=r),Cl(f,r,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}Bt(e,n,l.children,r),n=n.child}return n;case 9:return l=n.type,i=n.pendingProps.children,wo(n,r),l=yn(l),i=i(l),n.flags|=1,Bt(e,n,i,r),n.child;case 14:return i=n.type,l=$n(i,n.pendingProps),l=$n(i.type,l),xf(e,n,i,l,r);case 15:return yf(e,n,n.type,n.pendingProps,r);case 17:return i=n.type,l=n.pendingProps,l=n.elementType===i?l:$n(i,l),Pi(e,n),n.tag=1,qt(i)?(e=!0,xi(n)):e=!1,wo(n,r),cf(n,i,l),Ul(n,i,l,r),Gl(null,n,i,!0,e,r);case 19:return Cf(e,n,r);case 22:return vf(e,n,r)}throw Error(a(156,n.tag))};function Qf(e,n){return Ys(e,n)}function Eg(e,n,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wn(e,n,r,i){return new Eg(e,n,r,i)}function fc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cg(e){if(typeof e=="function")return fc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===je)return 11;if(e===Re)return 14}return 2}function $r(e,n){var r=e.alternate;return r===null?(r=wn(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Gi(e,n,r,i,l,u){var f=2;if(i=e,typeof e=="function")fc(e)&&(f=1);else if(typeof e=="string")f=5;else e:switch(e){case te:return Qr(r.children,l,u,n);case Y:f=8,l|=8;break;case He:return e=wn(12,r,n,l|2),e.elementType=He,e.lanes=u,e;case xe:return e=wn(13,r,n,l),e.elementType=xe,e.lanes=u,e;case Se:return e=wn(19,r,n,l),e.elementType=Se,e.lanes=u,e;case ve:return qi(r,l,u,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case qe:f=10;break e;case We:f=9;break e;case je:f=11;break e;case Re:f=14;break e;case Te:f=16,i=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return n=wn(f,r,n,l),n.elementType=e,n.type=i,n.lanes=u,n}function Qr(e,n,r,i){return e=wn(7,e,i,n),e.lanes=r,e}function qi(e,n,r,i){return e=wn(22,e,i,n),e.elementType=ve,e.lanes=r,e.stateNode={isHidden:!1},e}function pc(e,n,r){return e=wn(6,e,null,n),e.lanes=r,e}function hc(e,n,r){return n=wn(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Ng(e,n,r,i,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=zr(0),this.expirationTimes=zr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zr(0),this.identifierPrefix=i,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function mc(e,n,r,i,l,u,f,h,v){return e=new Ng(e,n,r,h,v),n===1?(n=1,u===!0&&(n|=8)):n=0,u=wn(3,null,null,n),e.current=u,u.stateNode=e,u.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},_l(u),e}function _g(e,n,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ce,key:i==null?null:""+i,children:e,containerInfo:n,implementation:r}}function Xf(e){if(!e)return wr;e=e._reactInternals;e:{if(an(e)!==e||e.tag!==1)throw Error(a(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(qt(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(a(171))}if(e.tag===1){var r=e.type;if(qt(r))return jd(e,r,n)}return n}function Jf(e,n,r,i,l,u,f,h,v){return e=mc(r,i,!0,e,l,u,f,h,v),e.context=Xf(null),r=e.current,i=Ut(),l=_r(r),u=sr(i,l),u.callback=n??null,jr(r,u,l),e.current.lanes=l,Go(e,l,i),Qt(e,i),e}function Ki(e,n,r,i){var l=n.current,u=Ut(),f=_r(l);return r=Xf(r),n.context===null?n.context=r:n.pendingContext=r,n=sr(u,f),n.payload={element:e},i=i===void 0?null:i,i!==null&&(n.callback=i),e=jr(l,n,f),e!==null&&(Rn(e,l,f,u),Ei(e,l,f)),f}function Yi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Zf(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function gc(e,n){Zf(e,n),(e=e.alternate)&&Zf(e,n)}function Ig(){return null}var ep=typeof reportError=="function"?reportError:function(e){console.error(e)};function xc(e){this._internalRoot=e}Qi.prototype.render=xc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));Ki(e,n,null,null)},Qi.prototype.unmount=xc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;qr(function(){Ki(null,e,null,null)}),n[er]=null}};function Qi(e){this._internalRoot=e}Qi.prototype.unstable_scheduleHydration=function(e){if(e){var n=Mu();e={blockedOn:null,target:e,priority:n};for(var r=0;r<gr.length&&n!==0&&n<gr[r].priority;r++);gr.splice(r,0,e),r===0&&Fu(e)}};function yc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Xi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function tp(){}function $g(e,n,r,i,l){if(l){if(typeof i=="function"){var u=i;i=function(){var N=Yi(f);u.call(N)}}var f=Jf(n,i,e,0,null,!1,!1,"",tp);return e._reactRootContainer=f,e[er]=f.current,is(e.nodeType===8?e.parentNode:e),qr(),f}for(;l=e.lastChild;)e.removeChild(l);if(typeof i=="function"){var h=i;i=function(){var N=Yi(v);h.call(N)}}var v=mc(e,0,!1,null,null,!1,!1,"",tp);return e._reactRootContainer=v,e[er]=v.current,is(e.nodeType===8?e.parentNode:e),qr(function(){Ki(n,v,r,i)}),v}function Ji(e,n,r,i,l){var u=r._reactRootContainer;if(u){var f=u;if(typeof l=="function"){var h=l;l=function(){var v=Yi(f);h.call(v)}}Ki(n,f,e,l)}else f=$g(r,n,e,l,i);return Yi(f)}Lu=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=ye(n.pendingLanes);r!==0&&(Ua(n,r|1),Qt(n,at()),(De&6)===0&&(Co=at()+500,Sr()))}break;case 13:qr(function(){var i=or(e,1);if(i!==null){var l=Ut();Rn(i,e,1,l)}}),gc(e,1)}},Ha=function(e){if(e.tag===13){var n=or(e,134217728);if(n!==null){var r=Ut();Rn(n,e,134217728,r)}gc(e,134217728)}},Pu=function(e){if(e.tag===13){var n=_r(e),r=or(e,n);if(r!==null){var i=Ut();Rn(r,e,n,i)}gc(e,n)}},Mu=function(){return Ge},Ou=function(e,n){var r=Ge;try{return Ge=e,n()}finally{Ge=r}},On=function(e,n,r){switch(n){case"input":if(ze(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var i=r[n];if(i!==e&&i.form===e.form){var l=mi(i);if(!l)throw Error(a(90));Zt(i),ze(i,l)}}}break;case"textarea":Ye(e,r);break;case"select":n=r.value,n!=null&&st(e,!!r.multiple,n,!1)}},Fe=cc,sn=qr;var Tg={usingClientEntryPoint:!1,Events:[cs,po,mi,Je,Ct,cc]},ks={findFiberByHostInstance:Fr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ag={bundleType:ks.bundleType,version:ks.version,rendererPackageName:ks.rendererPackageName,rendererConfig:ks.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ne.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=qs(e),e===null?null:e.stateNode},findFiberByHostInstance:ks.findFiberByHostInstance||Ig,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zi.isDisabled&&Zi.supportsFiber)try{Or=Zi.inject(Ag),ln=Zi}catch{}}return Xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Tg,Xt.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yc(n))throw Error(a(200));return _g(e,n,null,r)},Xt.createRoot=function(e,n){if(!yc(e))throw Error(a(299));var r=!1,i="",l=ep;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=mc(e,1,!1,null,null,r,!1,i,l),e[er]=n.current,is(e.nodeType===8?e.parentNode:e),new xc(n)},Xt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=qs(n),e=e===null?null:e.stateNode,e},Xt.flushSync=function(e){return qr(e)},Xt.hydrate=function(e,n,r){if(!Xi(n))throw Error(a(200));return Ji(null,e,n,!0,r)},Xt.hydrateRoot=function(e,n,r){if(!yc(e))throw Error(a(405));var i=r!=null&&r.hydratedSources||null,l=!1,u="",f=ep;if(r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),n=Jf(n,null,e,1,r??null,l,!1,u,f),e[er]=n.current,is(e),i)for(e=0;e<i.length;e++)r=i[e],l=r._getVersion,l=l(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,l]:n.mutableSourceEagerHydrationData.push(r,l);return new Qi(n)},Xt.render=function(e,n,r){if(!Xi(n))throw Error(a(200));return Ji(null,e,n,!1,r)},Xt.unmountComponentAtNode=function(e){if(!Xi(e))throw Error(a(40));return e._reactRootContainer?(qr(function(){Ji(null,null,e,!1,function(){e._reactRootContainer=null,e[er]=null})}),!0):!1},Xt.unstable_batchedUpdates=cc,Xt.unstable_renderSubtreeIntoContainer=function(e,n,r,i){if(!Xi(r))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return Ji(e,n,r,!1,i)},Xt.version="18.3.1-next-f1338f8080-20240426",Xt}var cp;function Bg(){if(cp)return wc.exports;cp=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(o){console.error(o)}}return t(),wc.exports=Dg(),wc.exports}var up;function Ug(){if(up)return ea;up=1;var t=Bg();return ea.createRoot=t.createRoot,ea.hydrateRoot=t.hydrateRoot,ea}var Hg=Ug();const Vg="modulepreload",Wg=function(t){return"/"+t},dp={},no=function(o,a,c){let d=Promise.resolve();if(a&&a.length>0){let g=function(A){return Promise.all(A.map($=>Promise.resolve($).then(R=>({status:"fulfilled",value:R}),R=>({status:"rejected",reason:R}))))};document.getElementsByTagName("link");const b=document.querySelector("meta[property=csp-nonce]"),x=(b==null?void 0:b.nonce)||(b==null?void 0:b.getAttribute("nonce"));d=g(a.map(A=>{if(A=Wg(A),A in dp)return;dp[A]=!0;const $=A.endsWith(".css"),R=$?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${A}"]${R}`))return;const L=document.createElement("link");if(L.rel=$?"stylesheet":Vg,$||(L.as="script"),L.crossOrigin="",L.href=A,x&&L.setAttribute("nonce",x),document.head.appendChild(L),$)return new Promise((M,ee)=>{L.addEventListener("load",M),L.addEventListener("error",()=>ee(new Error(`Unable to preload CSS for ${A}`)))})}))}function p(g){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=g,window.dispatchEvent(b),!b.defaultPrevented)throw g}return d.then(g=>{for(const b of g||[])b.status==="rejected"&&p(b.reason);return o().catch(p)})};var nt="-ms-",Ds="-moz-",Ve="-webkit-",ih="comm",Aa="rule",gu="decl",Gg="@import",qg="@namespace",ah="@keyframes",Kg="@layer",lh=Math.abs,xu=String.fromCharCode,Kc=Object.assign;function Yg(t,o){return jt(t,0)^45?(((o<<2^jt(t,0))<<2^jt(t,1))<<2^jt(t,2))<<2^jt(t,3):0}function ch(t){return t.trim()}function cr(t,o){return(t=o.exec(t))?t[0]:t}function Ae(t,o,a){return t.replace(o,a)}function ma(t,o,a){return t.indexOf(o,a)}function jt(t,o){return t.charCodeAt(o)|0}function to(t,o,a){return t.slice(o,a)}function Ln(t){return t.length}function uh(t){return t.length}function Rs(t,o){return o.push(t),t}function Qg(t,o){return t.map(o).join("")}function fp(t,o){return t.filter(function(a){return!cr(a,o)})}var Ra=1,zo=1,dh=0,kn=0,vt=0,Bo="";function La(t,o,a,c,d,p,g,b){return{value:t,root:o,parent:a,type:c,props:d,children:p,line:Ra,column:zo,length:g,return:"",siblings:b}}function Rr(t,o){return Kc(La("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},o)}function _o(t){for(;t.root;)t=Rr(t.root,{children:[t]});Rs(t,t.siblings)}function Xg(){return vt}function Jg(){return vt=kn>0?jt(Bo,--kn):0,zo--,vt===10&&(zo=1,Ra--),vt}function Mn(){return vt=kn<dh?jt(Bo,kn++):0,zo++,vt===10&&(zo=1,Ra++),vt}function Lr(){return jt(Bo,kn)}function ga(){return kn}function Pa(t,o){return to(Bo,t,o)}function Us(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Zg(t){return Ra=zo=1,dh=Ln(Bo=t),kn=0,[]}function e0(t){return Bo="",t}function jc(t){return ch(Pa(kn-1,Yc(t===91?t+2:t===40?t+1:t)))}function t0(t){for(;(vt=Lr())&&vt<33;)Mn();return Us(t)>2||Us(vt)>3?"":" "}function n0(t,o){for(;--o&&Mn()&&!(vt<48||vt>102||vt>57&&vt<65||vt>70&&vt<97););return Pa(t,ga()+(o<6&&Lr()==32&&Mn()==32))}function Yc(t){for(;Mn();)switch(vt){case t:return kn;case 34:case 39:t!==34&&t!==39&&Yc(vt);break;case 40:t===41&&Yc(t);break;case 92:Mn();break}return kn}function r0(t,o){for(;Mn()&&t+vt!==57;)if(t+vt===84&&Lr()===47)break;return"/*"+Pa(o,kn-1)+"*"+xu(t===47?t:Mn())}function o0(t){for(;!Us(Lr());)Mn();return Pa(t,kn)}function s0(t){return e0(xa("",null,null,null,[""],t=Zg(t),0,[0],t))}function xa(t,o,a,c,d,p,g,b,x){for(var A=0,$=0,R=g,L=0,M=0,ee=0,K=1,J=1,oe=1,q=0,se="",Ne=d,$e=p,Ce=c,te=se;J;)switch(ee=q,q=Mn()){case 40:if(ee!=108&&jt(te,R-1)==58){ma(te+=Ae(jc(q),"&","&\f"),"&\f",lh(A?b[A-1]:0))!=-1&&(oe=-1);break}case 34:case 39:case 91:te+=jc(q);break;case 9:case 10:case 13:case 32:te+=t0(ee);break;case 92:te+=n0(ga()-1,7);continue;case 47:switch(Lr()){case 42:case 47:Rs(i0(r0(Mn(),ga()),o,a,x),x),(Us(ee||1)==5||Us(Lr()||1)==5)&&Ln(te)&&to(te,-1,void 0)!==" "&&(te+=" ");break;default:te+="/"}break;case 123*K:b[A++]=Ln(te)*oe;case 125*K:case 59:case 0:switch(q){case 0:case 125:J=0;case 59+$:oe==-1&&(te=Ae(te,/\f/g,"")),M>0&&(Ln(te)-R||K===0&&ee===47)&&Rs(M>32?hp(te+";",c,a,R-1,x):hp(Ae(te," ","")+";",c,a,R-2,x),x);break;case 59:te+=";";default:if(Rs(Ce=pp(te,o,a,A,$,d,b,se,Ne=[],$e=[],R,p),p),q===123)if($===0)xa(te,o,Ce,Ce,Ne,p,R,b,$e);else{switch(L){case 99:if(jt(te,3)===110)break;case 108:if(jt(te,2)===97)break;default:$=0;case 100:case 109:case 115:}$?xa(t,Ce,Ce,c&&Rs(pp(t,Ce,Ce,0,0,d,b,se,d,Ne=[],R,$e),$e),d,$e,R,b,c?Ne:$e):xa(te,Ce,Ce,Ce,[""],$e,0,b,$e)}}A=$=M=0,K=oe=1,se=te="",R=g;break;case 58:R=1+Ln(te),M=ee;default:if(K<1){if(q==123)--K;else if(q==125&&K++==0&&Jg()==125)continue}switch(te+=xu(q),q*K){case 38:oe=$>0?1:(te+="\f",-1);break;case 44:b[A++]=(Ln(te)-1)*oe,oe=1;break;case 64:Lr()===45&&(te+=jc(Mn())),L=Lr(),$=R=Ln(se=te+=o0(ga())),q++;break;case 45:ee===45&&Ln(te)==2&&(K=0)}}return p}function pp(t,o,a,c,d,p,g,b,x,A,$,R){for(var L=d-1,M=d===0?p:[""],ee=uh(M),K=0,J=0,oe=0;K<c;++K)for(var q=0,se=to(t,L+1,L=lh(J=g[K])),Ne=t;q<ee;++q)(Ne=ch(J>0?M[q]+" "+se:Ae(se,/&\f/g,M[q])))&&(x[oe++]=Ne);return La(t,o,a,d===0?Aa:b,x,A,$,R)}function i0(t,o,a,c){return La(t,o,a,ih,xu(Xg()),to(t,2,-2),0,c)}function hp(t,o,a,c,d){return La(t,o,a,gu,to(t,0,c),to(t,c+1,-1),c,d)}function fh(t,o,a){switch(Yg(t,o)){case 5103:return Ve+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Ve+t+t;case 4855:return Ve+t.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+t;case 4789:return Ds+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Ve+t+Ds+t+nt+t+t;case 5936:switch(jt(t,o+11)){case 114:return Ve+t+nt+Ae(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Ve+t+nt+Ae(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Ve+t+nt+Ae(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Ve+t+nt+t+t;case 6165:return Ve+t+nt+"flex-"+t+t;case 5187:return Ve+t+Ae(t,/(\w+).+(:[^]+)/,Ve+"box-$1$2"+nt+"flex-$1$2")+t;case 5443:return Ve+t+nt+"flex-item-"+Ae(t,/flex-|-self/g,"")+(cr(t,/flex-|baseline/)?"":nt+"grid-row-"+Ae(t,/flex-|-self/g,""))+t;case 4675:return Ve+t+nt+"flex-line-pack"+Ae(t,/align-content|flex-|-self/g,"")+t;case 5548:return Ve+t+nt+Ae(t,"shrink","negative")+t;case 5292:return Ve+t+nt+Ae(t,"basis","preferred-size")+t;case 6060:return Ve+"box-"+Ae(t,"-grow","")+Ve+t+nt+Ae(t,"grow","positive")+t;case 4554:return Ve+Ae(t,/([^-])(transform)/g,"$1"+Ve+"$2")+t;case 6187:return Ae(Ae(Ae(t,/(zoom-|grab)/,Ve+"$1"),/(image-set)/,Ve+"$1"),t,"")+t;case 5495:case 3959:return Ae(t,/(image-set\([^]*)/,Ve+"$1$`$1");case 4968:return Ae(Ae(t,/(.+:)(flex-)?(.*)/,Ve+"box-pack:$3"+nt+"flex-pack:$3"),/space-between/,"justify")+Ve+t+t;case 4200:if(!cr(t,/flex-|baseline/))return nt+"grid-column-align"+to(t,o)+t;break;case 2592:case 3360:return nt+Ae(t,"template-","")+t;case 4384:case 3616:return a&&a.some(function(c,d){return o=d,cr(c.props,/grid-\w+-end/)})?~ma(t+(a=a[o].value),"span",0)?t:nt+Ae(t,"-start","")+t+nt+"grid-row-span:"+(~ma(a,"span",0)?cr(a,/\d+/):+cr(a,/\d+/)-+cr(t,/\d+/))+";":nt+Ae(t,"-start","")+t;case 4896:case 4128:return a&&a.some(function(c){return cr(c.props,/grid-\w+-start/)})?t:nt+Ae(Ae(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Ae(t,/(.+)-inline(.+)/,Ve+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Ln(t)-1-o>6)switch(jt(t,o+1)){case 109:if(jt(t,o+4)!==45)break;case 102:return Ae(t,/(.+:)(.+)-([^]+)/,"$1"+Ve+"$2-$3$1"+Ds+(jt(t,o+3)==108?"$3":"$2-$3"))+t;case 115:return~ma(t,"stretch",0)?fh(Ae(t,"stretch","fill-available"),o,a)+t:t}break;case 5152:case 5920:return Ae(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(c,d,p,g,b,x,A){return nt+d+":"+p+A+(g?nt+d+"-span:"+(b?x:+x-+p)+A:"")+t});case 4949:if(jt(t,o+6)===121)return Ae(t,":",":"+Ve)+t;break;case 6444:switch(jt(t,jt(t,14)===45?18:11)){case 120:return Ae(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ve+(jt(t,14)===45?"inline-":"")+"box$3$1"+Ve+"$2$3$1"+nt+"$2box$3")+t;case 100:return Ae(t,":",":"+nt)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ae(t,"scroll-","scroll-snap-")+t}return t}function _a(t,o){for(var a="",c=0;c<t.length;c++)a+=o(t[c],c,t,o)||"";return a}function a0(t,o,a,c){switch(t.type){case Kg:if(t.children.length)break;case Gg:case qg:case gu:return t.return=t.return||t.value;case ih:return"";case ah:return t.return=t.value+"{"+_a(t.children,c)+"}";case Aa:if(!Ln(t.value=t.props.join(",")))return""}return Ln(a=_a(t.children,c))?t.return=t.value+"{"+a+"}":""}function l0(t){var o=uh(t);return function(a,c,d,p){for(var g="",b=0;b<o;b++)g+=t[b](a,c,d,p)||"";return g}}function c0(t){return function(o){o.root||(o=o.return)&&t(o)}}function u0(t,o,a,c){if(t.length>-1&&!t.return)switch(t.type){case gu:t.return=fh(t.value,t.length,a);return;case ah:return _a([Rr(t,{value:Ae(t.value,"@","@"+Ve)})],c);case Aa:if(t.length)return Qg(a=t.props,function(d){switch(cr(d,c=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":_o(Rr(t,{props:[Ae(d,/:(read-\w+)/,":"+Ds+"$1")]})),_o(Rr(t,{props:[d]})),Kc(t,{props:fp(a,c)});break;case"::placeholder":_o(Rr(t,{props:[Ae(d,/:(plac\w+)/,":"+Ve+"input-$1")]})),_o(Rr(t,{props:[Ae(d,/:(plac\w+)/,":"+Ds+"$1")]})),_o(Rr(t,{props:[Ae(d,/:(plac\w+)/,nt+"input-$1")]})),_o(Rr(t,{props:[d]})),Kc(t,{props:fp(a,c)});break}return""})}}var Lo={};function ur(t,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${t} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var Ec,Cc;const Fo=typeof process<"u"&&Lo!==void 0&&(Lo.REACT_APP_SC_ATTR||Lo.SC_ATTR)||"data-styled",ph="active",hh="data-styled-version",Ma="6.6.0",yu=`/*!sc*/
`,Bs=typeof window<"u"&&typeof document<"u";if(!Rt.createContext)throw ur(19);function mp(t){if(typeof process<"u"&&Lo!==void 0){const o=Lo[t];if(o!==void 0&&o!=="")return o!=="false"}}const d0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Cc=(Ec=mp("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Ec!==void 0?Ec:mp("SC_DISABLE_SPEEDY"))!==null&&Cc!==void 0?Cc:typeof process<"u"&&Lo!==void 0&&!1),mh="sc-keyframes-",f0={};let ya=new Map,Ia=new Map,va=1;const Ls=t=>{if(ya.has(t))return ya.get(t);for(;Ia.has(va);)va++;const o=va++;return ya.set(t,o),Ia.set(o,t),o},p0=t=>Ia.get(t),h0=(t,o)=>{va=o+1,ya.set(t,o),Ia.set(o,t)},vu=Object.freeze([]),Do=Object.freeze({});function gh(t,o,a=Do){return t.theme!==a.theme&&t.theme||o||a.theme}const m0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,g0=/(^-|-$)/g;function xh(t){return t.replace(m0,"-").replace(g0,"")}const x0=/(a)(d)/gi,gp=t=>String.fromCharCode(t+(t>25?39:97));function bu(t){let o,a="";for(o=Math.abs(t);o>52;o=o/52|0)a=gp(o%52)+a;return(gp(o%52)+a).replace(x0,"$1-$2")}const Qc=5381,Zr=(t,o)=>{let a=o.length;for(;a;)t=33*t^o.charCodeAt(--a);return t},yh=t=>Zr(Qc,t);function wu(t){return bu(yh(t)>>>0)}function y0(t){return t.displayName||t.name||"Component"}function Xc(t){return typeof t=="string"&&!0}function v0(t){return Xc(t)?`styled.${t}`:`Styled(${y0(t)})`}const vh=Symbol.for("react.memo"),b0=Symbol.for("react.forward_ref"),w0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},S0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},bh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},k0={[b0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[vh]:bh};function xp(t){return("type"in(o=t)&&o.type.$$typeof)===vh?bh:"$$typeof"in t?k0[t.$$typeof]:w0;var o}const j0=Object.defineProperty,E0=Object.getOwnPropertyNames,C0=Object.getOwnPropertySymbols,N0=Object.getOwnPropertyDescriptor,_0=Object.getPrototypeOf,I0=Object.prototype;function wh(t,o,a){if(typeof o!="string"){const c=_0(o);c&&c!==I0&&wh(t,c,a);const d=E0(o).concat(C0(o)),p=xp(t),g=xp(o);for(let b=0;b<d.length;++b){const x=d[b];if(!(x in S0||a&&a[x]||g&&x in g||p&&x in p)){const A=N0(o,x);try{j0(t,x,A)}catch{}}}}return t}function Uo(t){return typeof t=="function"}const $0=Symbol.for("react.forward_ref");function Su(t){return t!=null&&(typeof t=="object"||typeof t=="function")&&t.$$typeof===$0&&"styledComponentId"in t}function Ps(t,o){return t&&o?t+" "+o:t||o||""}function $a(t,o){return t.join("")}function Hs(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function Jc(t,o,a=!1){if(!a&&!Hs(t)&&!Array.isArray(t))return o;if(Array.isArray(o))for(let c=0;c<o.length;c++)t[c]=Jc(t[c],o[c]);else if(Hs(o))for(const c in o)t[c]=Jc(t[c],o[c]);return t}function ku(t,o){Object.defineProperty(t,"toString",{value:o})}const T0=class{constructor(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t,this._cGroup=0,this._cIndex=0}indexOfGroup(t){if(t===this._cGroup)return this._cIndex;let o=this._cIndex;if(t>this._cGroup)for(let a=this._cGroup;a<t;a++)o+=this.groupSizes[a];else for(let a=this._cGroup-1;a>=t;a--)o-=this.groupSizes[a];return this._cGroup=t,this._cIndex=o,o}insertRules(t,o){if(t>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let g=p;for(;t>=g;)if(g<<=1,g<0)throw ur(16,`${t}`);this.groupSizes=new Uint32Array(g),this.groupSizes.set(d),this.length=g;for(let b=p;b<g;b++)this.groupSizes[b]=0}let a=this.indexOfGroup(t+1),c=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(a,o[d])&&(this.groupSizes[t]++,a++,c++);c>0&&this._cGroup>t&&(this._cIndex+=c)}clearGroup(t){if(t<this.length){const o=this.groupSizes[t],a=this.indexOfGroup(t),c=a+o;this.groupSizes[t]=0;for(let d=a;d<c;d++)this.tag.deleteRule(a);o>0&&this._cGroup>t&&(this._cIndex-=o)}}getGroup(t){let o="";if(t>=this.length||this.groupSizes[t]===0)return o;const a=this.groupSizes[t],c=this.indexOfGroup(t),d=c+a;for(let p=c;p<d;p++)o+=this.tag.getRule(p)+yu;return o}},A0=`style[${Fo}][${hh}="${Ma}"]`,R0=new RegExp(`^${Fo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),yp=t=>typeof ShadowRoot<"u"&&t instanceof ShadowRoot||"host"in t&&t.nodeType===11,Zc=t=>{if(!t)return document;if(yp(t))return t;if("getRootNode"in t){const o=t.getRootNode();if(yp(o))return o}return document},L0=(t,o,a)=>{const c=a.split(",");let d;for(let p=0,g=c.length;p<g;p++)(d=c[p])&&t.registerName(o,d)},P0=(t,o)=>{var a;const c=((a=o.textContent)!==null&&a!==void 0?a:"").split(yu),d=[];for(let p=0,g=c.length;p<g;p++){const b=c[p].trim();if(!b)continue;const x=b.match(R0);if(x){const A=0|parseInt(x[1],10),$=x[2];A!==0&&(h0($,A),L0(t,$,x[3]),t.getTag().insertRules(A,d)),d.length=0}else d.push(b)}},Nc=t=>{const a=Zc(t.options.target).querySelectorAll(A0);for(let c=0,d=a.length;c<d;c++){const p=a[c];p&&p.getAttribute(Fo)!==ph&&(P0(t,p),p.parentNode&&p.parentNode.removeChild(p))}};let Es=!1;function M0(){if(Es!==!1)return Es;if(typeof document<"u"){const t=document.head.querySelector('meta[property="csp-nonce"]');if(t)return Es=t.nonce||t.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Es=o.getAttribute("content")||void 0}return Es=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Sh=(t,o)=>{if(typeof document>"u")throw ur(20);const a=document.head,c=t||a,d=document.createElement("style"),p=(x=>{const A=Array.from(x.querySelectorAll(`style[${Fo}]`));return A[A.length-1]})(c),g=p!==void 0?p.nextSibling:null;d.setAttribute(Fo,ph),d.setAttribute(hh,Ma);const b=o||M0();return b&&d.setAttribute("nonce",b),c.insertBefore(d,g),d},O0=class{constructor(t,o){this.element=Sh(t,o),this.element.appendChild(document.createTextNode("")),this.sheet=(a=>{var c;if(a.sheet)return a.sheet;const d=(c=a.getRootNode().styleSheets)!==null&&c!==void 0?c:document.styleSheets;for(let p=0,g=d.length;p<g;p++){const b=d[p];if(b.ownerNode===a)return b}throw ur(17)})(this.element),this.length=0}insertRule(t,o){try{return this.sheet.insertRule(o,t),this.length++,!0}catch{return!1}}deleteRule(t){this.sheet.deleteRule(t),this.length--}getRule(t){const o=this.sheet.cssRules[t];return o&&o.cssText?o.cssText:""}},z0=class{constructor(t,o){this.element=Sh(t,o),this.nodes=this.element.childNodes,this.length=0}insertRule(t,o){if(t<=this.length&&t>=0){const a=document.createTextNode(o);return this.element.insertBefore(a,this.nodes[t]||null),this.length++,!0}return!1}deleteRule(t){this.element.removeChild(this.nodes[t]),this.length--}getRule(t){return t<this.length?this.nodes[t].textContent:""}};let vp=Bs;const F0={isServer:!Bs,useCSSOMInjection:!d0};class Ws{static registerId(o){return Ls(o)}constructor(o=Do,a={},c){this.options=Object.assign(Object.assign({},F0),o),this.gs=a,this.keyframeIds=new Set,this.names=new Map(c),this.server=!!o.isServer,!this.server&&Bs&&vp&&(vp=!1,Nc(this)),ku(this,()=>(d=>{const p=d.getTag(),{length:g}=p;let b="";for(let x=0;x<g;x++){const A=p0(x);if(A===void 0)continue;const $=d.names.get(A);if($===void 0||!$.size)continue;const R=p.getGroup(x);if(R.length===0)continue;const L=Fo+".g"+x+'[id="'+A+'"]';let M="";for(const ee of $)ee.length>0&&(M+=ee+",");b+=R+L+'{content:"'+M+'"}'+yu}return b})(this))}rehydrate(){!this.server&&Bs&&Nc(this)}reconstructWithOptions(o,a=!0){const c=new Ws(Object.assign(Object.assign({},this.options),o),this.gs,a&&this.names||void 0);return c.keyframeIds=new Set(this.keyframeIds),!this.server&&Bs&&o.target!==this.options.target&&Zc(this.options.target)!==Zc(o.target)&&Nc(c),c}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:a,target:c,nonce:d})=>a?new O0(c,d):new z0(c,d))(this.options),new T0(o)));var o}hasNameForId(o,a){var c,d;return(d=(c=this.names.get(o))===null||c===void 0?void 0:c.has(a))!==null&&d!==void 0&&d}registerName(o,a){Ls(o),o.startsWith(mh)&&this.keyframeIds.add(o);const c=this.names.get(o);c?c.add(a):this.names.set(o,new Set([a]))}insertRules(o,a,c){this.registerName(o,a),this.getTag().insertRules(Ls(o),c)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(Ls(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const kh=new WeakSet,D0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function B0(t,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||t in D0||t.startsWith("--")?String(o).trim():o+"px"}const Jr=47;function bp(t){if(t.charCodeAt(0)===45&&t.charCodeAt(1)===45)return t;let o="";for(let a=0;a<t.length;a++){const c=t.charCodeAt(a);o+=c>=65&&c<=90?"-"+String.fromCharCode(c+32):t[a]}return o.startsWith("ms-")?"-"+o:o}const jh=Symbol.for("sc-keyframes");function U0(t){return typeof t=="object"&&t!==null&&jh in t}function Eh(t){return Uo(t)&&!(t.prototype&&t.prototype.isReactComponent)}const Ch=t=>t==null||t===!1||t==="",H0=Symbol.for("react.client.reference");function wp(t){return t.$$typeof===H0}function Nh(t,o){for(const a in t){const c=t[a];t.hasOwnProperty(a)&&!Ch(c)&&(Array.isArray(c)&&kh.has(c)||Uo(c)?o.push(bp(a)+":",c,";"):Hs(c)?(o.push(a+" {"),Nh(c,o),o.push("}")):o.push(bp(a)+": "+B0(a,c)+";"))}}function Pr(t,o,a,c,d=[]){if(Ch(t))return d;const p=typeof t;if(p==="string")return d.push(t),d;if(p==="function"){if(wp(t))return d;if(Eh(t)&&o){const g=t(o);return Pr(g,o,a,c,d)}return d.push(t),d}if(Array.isArray(t)){for(let g=0;g<t.length;g++)Pr(t[g],o,a,c,d);return d}return Su(t)?(d.push(`.${t.styledComponentId}`),d):U0(t)?(a?(t.inject(a,c),d.push(t.getName(c))):d.push(t),d):wp(t)?d:Hs(t)?t.toString!==Object.prototype.toString?(d.push(t.toString()),d):(Nh(t,d),d):(d.push(t.toString()),d)}const V0=yh(Ma);class W0{constructor(o,a,c){this.rules=o,this.componentId=a,this.baseHash=Zr(V0,a),this.baseStyle=c,Ws.registerId(a)}generateAndInjectStyles(o,a,c){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,a,c):"";{let p="";for(let g=0;g<this.rules.length;g++){const b=this.rules[g];if(typeof b=="string")p+=b;else if(b)if(Eh(b)){const x=b(o);typeof x=="string"?p+=x:x!=null&&x!==!1&&(p+=$a(Pr(x,o,a,c)))}else p+=$a(Pr(b,o,a,c))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const g=c.hash?c.hash+p:p;let b=this.dynamicNameCache.get(g);if(!b){if(b=bu(Zr(Zr(this.baseHash,c.hash),p)>>>0),this.dynamicNameCache.size>=200){const x=this.dynamicNameCache.keys().next().value;x!==void 0&&this.dynamicNameCache.delete(x)}this.dynamicNameCache.set(g,b)}if(!a.hasNameForId(this.componentId,b)){const x=c(p,"."+b,void 0,this.componentId);a.insertRules(this.componentId,b,x)}d=Ps(d,b)}}return d}}const G0=/&/g;function _h(t,o){let a=0;for(;--o>=0&&t.charCodeAt(o)===92;)a++;return!(1&~a)}function _c(t){const o=t.length;let a="",c=0,d=0,p=0,g=!1,b=!1;for(let x=0;x<o;x++){const A=t.charCodeAt(x);if(p!==0||g||A!==Jr||t.charCodeAt(x+1)!==42)if(g)A===42&&t.charCodeAt(x+1)===Jr&&(g=!1,x++);else if(A!==34&&A!==39||_h(t,x)){if(p===0)if(A===123)d++;else if(A===125){if(d--,d<0){b=!0;let $=x+1;for(;$<o;){const R=t.charCodeAt($);if(R===59||R===10)break;$++}$<o&&t.charCodeAt($)===59&&$++,d=0,x=$-1,c=$;continue}d===0&&(a+=t.substring(c,x+1),c=x+1)}else A===59&&d===0&&(a+=t.substring(c,x+1),c=x+1)}else p===0?p=A:p===A&&(p=0);else g=!0,x++}return b||d!==0||p!==0?(c<o&&d===0&&p===0&&(a+=t.substring(c)),a):t}function Ih(t,o){const a=o+" ",c=","+a;for(let d=0;d<t.length;d++){const p=t[d];if(p.type==="rule"){p.value=(a+p.value).replaceAll(",",c);const g=p.props,b=[];for(let x=0;x<g.length;x++)b[x]=a+g[x];p.props=b}Array.isArray(p.children)&&p.type!=="@keyframes"&&Ih(p.children,o)}return t}function q0({options:t=Do,plugins:o=vu}=Do){let a,c,d;const p=(L,M,ee)=>ee.startsWith(c)&&ee.endsWith(c)&&ee.replaceAll(c,"").length>0?`.${a}`:L,g=o.slice();g.push(L=>{L.type===Aa&&L.value.includes("&")&&(d||(d=new RegExp(`\\${c}\\b`,"g")),L.props[0]=L.props[0].replace(G0,c).replace(d,p))}),t.prefix&&g.push(u0),g.push(a0);let b=[];const x=l0(g.concat(c0(L=>b.push(L)))),A=(L,M="",ee="",K="&")=>{a=K,c=M,d=void 0;const J=(function(q){const se=q.indexOf("//")!==-1,Ne=q.indexOf("}")!==-1;if(!se&&!Ne)return q;if(!se)return _c(q);const $e=q.length;let Ce="",te=0,Y=0,He=0,qe=0,We=0,je=!1;for(;Y<$e;){const xe=q.charCodeAt(Y);if(xe!==34&&xe!==39||_h(q,Y))if(He===0)if(xe===Jr&&Y+1<$e&&q.charCodeAt(Y+1)===42){for(Y+=2;Y+1<$e&&(q.charCodeAt(Y)!==42||q.charCodeAt(Y+1)!==Jr);)Y++;Y+=2}else if(xe!==40)if(xe!==41)if(qe>0)Y++;else if(xe===42&&Y+1<$e&&q.charCodeAt(Y+1)===Jr)Ce+=q.substring(te,Y),Y+=2,te=Y,je=!0;else if(xe===Jr&&Y+1<$e&&q.charCodeAt(Y+1)===Jr){for(Ce+=q.substring(te,Y);Y<$e&&q.charCodeAt(Y)!==10;)Y++;te=Y,je=!0}else xe===123?We++:xe===125&&We--,Y++;else qe>0&&qe--,Y++;else qe++,Y++;else Y++;else He===0?He=xe:He===xe&&(He=0),Y++}return je?(te<$e&&(Ce+=q.substring(te)),We===0?Ce:_c(Ce)):We===0?q:_c(q)})(L);let oe=s0(ee||M?ee+" "+M+" { "+J+" }":J);return t.namespace&&(oe=Ih(oe,t.namespace)),b=[],_a(oe,x),b},$=t;let R=Qc;for(let L=0;L<o.length;L++)o[L].name||ur(15),R=Zr(R,o[L].name);return $!=null&&$.namespace&&(R=Zr(R,$.namespace)),$!=null&&$.prefix&&(R=Zr(R,"p")),A.hash=R!==Qc?R.toString():"",A}const K0=new Ws,eu=q0(),$h=Rt.createContext({shouldForwardProp:void 0,styleSheet:K0,stylis:eu,stylisPlugins:void 0});$h.Consumer;function Th(){return Rt.useContext($h)}const Vs=Rt.createContext(void 0);Vs.Consumer;function ba(t){const o=Rt.useContext(Vs),a=Rt.useMemo(()=>(function(c,d){if(!c)throw ur(14);if(Uo(c))return c(d);if(Array.isArray(c)||typeof c!="object")throw ur(8);return d?Object.assign(Object.assign({},d),c):c})(t.theme,o),[t.theme,o]);return t.children?Rt.createElement(Vs.Provider,{value:a},t.children):null}const Ic={};function Y0(t,o){const a=typeof t!="string"?"sc":xh(t);Ic[a]=(Ic[a]||0)+1;const c=a+"-"+wu(Ma+a+Ic[a]);return o?o+"-"+c:c}function Q0(t,o,a){const c=Su(t),d=t,p=!Xc(t),{attrs:g=vu,componentId:b=Y0(o.displayName,o.parentComponentId),displayName:x=v0(t)}=o,A=o.displayName&&o.componentId?xh(o.displayName)+"-"+o.componentId:o.componentId||b,$=c&&d.attrs?d.attrs.concat(g).filter(Boolean):g;let{shouldForwardProp:R}=o;if(c&&d.shouldForwardProp){const K=d.shouldForwardProp;if(o.shouldForwardProp){const J=o.shouldForwardProp;R=(oe,q)=>K(oe,q)&&J(oe,q)}else R=K}const L=new W0(a,A,c?d.componentStyle:void 0);function M(K,J){return(function(oe,q,se){const{attrs:Ne,componentStyle:$e,defaultProps:Ce,foldedComponentIds:te,styledComponentId:Y,target:He}=oe,qe=Rt.useContext(Vs),We=Th(),je=oe.shouldForwardProp||We.shouldForwardProp,xe=gh(q,qe,Ce)||Do,[Se,Re]=(function(m,_,ce){const H=Object.assign(Object.assign({},_),{className:void 0,theme:ce});let he=null;const ie=m.length>1;for(let Z=0;Z<m.length;Z++){const pe=m[Z],ke=Uo(pe)?pe(ie?Object.assign({},H):H):pe;for(const _e in ke)_e==="className"?H.className=Ps(H.className,ke[_e]):_e==="style"?H.style=Object.assign(Object.assign({},H.style),ke[_e]):ke[_e]===void 0?_e in H&&(H[_e]!==void 0&&(he||(he=[])).push(_e),H[_e]=void 0):H[_e]=ke[_e]}return"className"in _&&typeof _.className=="string"&&(H.className=Ps(H.className,_.className)),[H,he]})(Ne,q,xe),Te=$e.generateAndInjectStyles(Se,We.styleSheet,We.stylis),ve=Se.as||He,C=Xc(ve),T=(function(m,_,ce,H,he,ie){const Z={};for(const pe in m)pe[0]==="$"||pe==="as"||pe==="theme"&&m.theme===ce||(pe==="forwardedAs"?m.forwardedAs!==void 0&&(Z.as=m.forwardedAs):m[pe]===void 0?pe==="className"||he||ie!==null&&ie.indexOf(pe)!==-1||H&&!H(pe,_)||(Z[pe]=void 0):H&&!H(pe,_)||(Z[pe]=m[pe]));return Z})(Se,ve,xe,je,C,Re);let z=Ps(te,Y);return Te&&(z+=" "+Te),Se.className&&(z+=" "+Se.className),T[C&&ve.includes("-")?"class":"className"]=z,se&&(T.ref=se),k.createElement(ve,T)})(ee,K,J)}M.displayName=x;let ee=Rt.forwardRef(M);return ee.attrs=$,ee.componentStyle=L,ee.displayName=x,ee.shouldForwardProp=R,ee.foldedComponentIds=c?Ps(d.foldedComponentIds,d.styledComponentId):"",ee.styledComponentId=A,ee.target=c?d.target:t,Object.defineProperty(ee,"defaultProps",{get(){return this._foldedDefaultProps},set(K){this._foldedDefaultProps=c?(function(J,...oe){for(const q of oe)Jc(J,q,!0);return J})({},d.defaultProps,K):K}}),ku(ee,()=>`.${ee.styledComponentId}`),p&&wh(ee,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),ee}var X0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Sp(t,o){const a=[t[0]];for(let c=0,d=o.length;c<d;c+=1)a.push(o[c],t[c+1]);return a}const kp=t=>(kh.add(t),t);function ju(t,...o){if(Uo(t)||Hs(t))return kp(Pr(Sp(vu,[t,...o])));const a=t;return o.length===0&&a.length===1&&typeof a[0]=="string"?Pr(a):kp(Pr(Sp(a,o)))}function tu(t,o,a=Do){if(!o)throw ur(1,o);const c=(d,...p)=>t(o,a,ju(d,...p));return c.attrs=d=>tu(t,o,Object.assign(Object.assign({},a),{attrs:Array.prototype.concat(a.attrs,d).filter(Boolean)})),c.withConfig=d=>tu(t,o,Object.assign(Object.assign({},a),d)),c}const Ah=t=>tu(Q0,t),E=Ah;X0.forEach(t=>{E[t]=Ah(t)});class J0{constructor(o,a){this.instanceRules=new Map,this.rules=o,this.componentId=a,this.isStatic=(function(c){for(let d=0;d<c.length;d+=1){const p=c[d];if(Uo(p)&&!Su(p))return!1}return!0})(o),Ws.registerId(this.componentId)}removeStyles(o,a){this.instanceRules.delete(o),this.rebuildGroup(a)}renderStyles(o,a,c,d){const p=this.componentId;if(this.isStatic){if(c.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,a,c,d);else{const b=this.computeRules(o,a,c,d);c.insertRules(p,b.name,b.rules)}return}const g=this.instanceRules.get(o);if(this.computeRules(o,a,c,d),!c.server&&g){const b=g.rules,x=this.instanceRules.get(o).rules;if(b.length===x.length){let A=!0;for(let $=0;$<b.length;$++)if(b[$]!==x[$]){A=!1;break}if(A)return}}this.rebuildGroup(c)}computeRules(o,a,c,d){const p=$a(Pr(this.rules,a,c,d)),g={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,g),g}rebuildGroup(o){const a=this.componentId;o.clearRules(a);for(const c of this.instanceRules.values())o.insertRules(a,c.name,c.rules)}}function Z0(t,...o){const a=ju(t,...o),c=`sc-global-${wu(JSON.stringify(a))}`,d=new J0(a,c),p=b=>{const x=Th(),A=Rt.useContext(Vs);let $;{const R=Rt.useRef(null);R.current===null&&(R.current=x.styleSheet.allocateGSInstance(c)),$=R.current}x.styleSheet.server&&g($,b,x.styleSheet,A,x.stylis);{const R=d.isStatic?[$,x.styleSheet,d]:[$,b,x.styleSheet,A,x.stylis,d],L=Rt.useRef(d);Rt.useLayoutEffect(()=>{x.styleSheet.server||(L.current!==d&&(x.styleSheet.clearRules(c),L.current=d),g($,b,x.styleSheet,A,x.stylis))},R),Rt.useLayoutEffect(()=>()=>{x.styleSheet.server||d.removeStyles($,x.styleSheet)},[$,x.styleSheet,d])}return x.styleSheet.server&&d.instanceRules.delete($),null};function g(b,x,A,$,R){if(d.isStatic)d.renderStyles(b,f0,A,R);else{const L=Object.assign(Object.assign({},x),{theme:gh(x,$,p.defaultProps)});d.renderStyles(b,L,A,R)}}return Rt.memo(p)}var Rh;class ex{constructor(o,a){this[Rh]=!0,this.inject=(c,d=eu)=>{const p=this.getName(d);if(!c.hasNameForId(this.id,p)){const g=d(this.rules,p,"@keyframes");c.insertRules(this.id,p,g)}},this.name=o,this.id=mh+o,this.rules=a,Ls(this.id),ku(this,()=>{throw ur(12,String(this.name))})}getName(o=eu){return o.hash?this.name+bu(+o.hash>>>0):this.name}}function Gs(t,...o){const a=$a(ju(t,...o)),c=wu(a);return new ex(c,a)}Rh=jh;const ae={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},tx={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Eu(t,o="2.3.0"){if(!t||typeof t!="string")return!1;const a=p=>{const g=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return g?[Number(g[1]),Number(g[2]),Number(g[3]||0)]:null},c=a(t),d=a(o);if(!c||!d)return!1;for(let p=0;p<3;p+=1){if(c[p]<d[p])return!0;if(c[p]>d[p])return!1}return!1}function de(t){if(!t||typeof t!="string")return t||"";if(!t.includes("Ã")&&!t.includes("Â"))return t;try{const o=new Uint8Array(t.length);for(let c=0;c<t.length;c++)o[c]=t.charCodeAt(c)&255;const a=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!a.includes("�"))return a}catch{}return t.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const wa=Z0`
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
`,Kn=Object.create(null);Kn.open="0";Kn.close="1";Kn.ping="2";Kn.pong="3";Kn.message="4";Kn.upgrade="5";Kn.noop="6";const Sa=Object.create(null);Object.keys(Kn).forEach(t=>{Sa[Kn[t]]=t});const nu={type:"error",data:"parser error"},Lh=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Ph=typeof ArrayBuffer=="function",Mh=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,Cu=({type:t,data:o},a,c)=>Lh&&o instanceof Blob?a?c(o):jp(o,c):Ph&&(o instanceof ArrayBuffer||Mh(o))?a?c(o):jp(new Blob([o]),c):c(Kn[t]+(o||"")),jp=(t,o)=>{const a=new FileReader;return a.onload=function(){const c=a.result.split(",")[1];o("b"+(c||""))},a.readAsDataURL(t)};function Ep(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let $c;function nx(t,o){if(Lh&&t.data instanceof Blob)return t.data.arrayBuffer().then(Ep).then(o);if(Ph&&(t.data instanceof ArrayBuffer||Mh(t.data)))return o(Ep(t.data));Cu(t,!1,a=>{$c||($c=new TextEncoder),o($c.encode(a))})}const Cp="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ms=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<Cp.length;t++)Ms[Cp.charCodeAt(t)]=t;const rx=t=>{let o=t.length*.75,a=t.length,c,d=0,p,g,b,x;t[t.length-1]==="="&&(o--,t[t.length-2]==="="&&o--);const A=new ArrayBuffer(o),$=new Uint8Array(A);for(c=0;c<a;c+=4)p=Ms[t.charCodeAt(c)],g=Ms[t.charCodeAt(c+1)],b=Ms[t.charCodeAt(c+2)],x=Ms[t.charCodeAt(c+3)],$[d++]=p<<2|g>>4,$[d++]=(g&15)<<4|b>>2,$[d++]=(b&3)<<6|x&63;return A},ox=typeof ArrayBuffer=="function",Nu=(t,o)=>{if(typeof t!="string")return{type:"message",data:Oh(t,o)};const a=t.charAt(0);return a==="b"?{type:"message",data:sx(t.substring(1),o)}:Sa[a]?t.length>1?{type:Sa[a],data:t.substring(1)}:{type:Sa[a]}:nu},sx=(t,o)=>{if(ox){const a=rx(t);return Oh(a,o)}else return{base64:!0,data:t}},Oh=(t,o)=>{switch(o){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},zh="",ix=(t,o)=>{const a=t.length,c=new Array(a);let d=0;t.forEach((p,g)=>{Cu(p,!1,b=>{c[g]=b,++d===a&&o(c.join(zh))})})},ax=(t,o)=>{const a=t.split(zh),c=[];for(let d=0;d<a.length;d++){const p=Nu(a[d],o);if(c.push(p),p.type==="error")break}return c};function lx(){return new TransformStream({transform(t,o){nx(t,a=>{const c=a.length;let d;if(c<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,c);else if(c<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,c)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(c))}t.data&&typeof t.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(a)})}})}let Tc;function ta(t){return t.reduce((o,a)=>o+a.length,0)}function na(t,o){if(t[0].length===o)return t.shift();const a=new Uint8Array(o);let c=0;for(let d=0;d<o;d++)a[d]=t[0][c++],c===t[0].length&&(t.shift(),c=0);return t.length&&c<t[0].length&&(t[0]=t[0].slice(c)),a}function cx(t,o){Tc||(Tc=new TextDecoder);const a=[];let c=0,d=-1,p=!1;return new TransformStream({transform(g,b){for(a.push(g);;){if(c===0){if(ta(a)<1)break;const x=na(a,1);p=(x[0]&128)===128,d=x[0]&127,d<126?c=3:d===126?c=1:c=2}else if(c===1){if(ta(a)<2)break;const x=na(a,2);d=new DataView(x.buffer,x.byteOffset,x.length).getUint16(0),c=3}else if(c===2){if(ta(a)<8)break;const x=na(a,8),A=new DataView(x.buffer,x.byteOffset,x.length),$=A.getUint32(0);if($>Math.pow(2,21)-1){b.enqueue(nu);break}d=$*Math.pow(2,32)+A.getUint32(4),c=3}else{if(ta(a)<d)break;const x=na(a,d);b.enqueue(Nu(p?x:Tc.decode(x),o)),c=0}if(d===0||d>t){b.enqueue(nu);break}}}})}const Fh=4;function bt(t){if(t)return ux(t)}function ux(t){for(var o in bt.prototype)t[o]=bt.prototype[o];return t}bt.prototype.on=bt.prototype.addEventListener=function(t,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(o),this};bt.prototype.once=function(t,o){function a(){this.off(t,a),o.apply(this,arguments)}return a.fn=o,this.on(t,a),this};bt.prototype.off=bt.prototype.removeListener=bt.prototype.removeAllListeners=bt.prototype.removeEventListener=function(t,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var a=this._callbacks["$"+t];if(!a)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var c,d=0;d<a.length;d++)if(c=a[d],c===o||c.fn===o){a.splice(d,1);break}return a.length===0&&delete this._callbacks["$"+t],this};bt.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),a=this._callbacks["$"+t],c=1;c<arguments.length;c++)o[c-1]=arguments[c];if(a){a=a.slice(0);for(var c=0,d=a.length;c<d;++c)a[c].apply(this,o)}return this};bt.prototype.emitReserved=bt.prototype.emit;bt.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};bt.prototype.hasListeners=function(t){return!!this.listeners(t).length};const Oa=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,a)=>a(o,0),Sn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),dx="arraybuffer";function Dh(t,...o){return o.reduce((a,c)=>(t.hasOwnProperty(c)&&(a[c]=t[c]),a),{})}const fx=Sn.setTimeout,px=Sn.clearTimeout;function za(t,o){o.useNativeTimers?(t.setTimeoutFn=fx.bind(Sn),t.clearTimeoutFn=px.bind(Sn)):(t.setTimeoutFn=Sn.setTimeout.bind(Sn),t.clearTimeoutFn=Sn.clearTimeout.bind(Sn))}const hx=1.33;function mx(t){return typeof t=="string"?gx(t):Math.ceil((t.byteLength||t.size)*hx)}function gx(t){let o=0,a=0;for(let c=0,d=t.length;c<d;c++)o=t.charCodeAt(c),o<128?a+=1:o<2048?a+=2:o<55296||o>=57344?a+=3:(c++,a+=4);return a}function Bh(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function xx(t){let o="";for(let a in t)t.hasOwnProperty(a)&&(o.length&&(o+="&"),o+=encodeURIComponent(a)+"="+encodeURIComponent(t[a]));return o}function yx(t){let o={},a=t.split("&");for(let c=0,d=a.length;c<d;c++){let p=a[c].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class vx extends Error{constructor(o,a,c){super(o),this.description=a,this.context=c,this.type="TransportError"}}class _u extends bt{constructor(o){super(),this.writable=!1,za(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,a,c){return super.emitReserved("error",new vx(o,a,c)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const a=Nu(o,this.socket.binaryType);this.onPacket(a)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,a={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(a)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const a=xx(o);return a.length?"?"+a:""}}class bx extends _u{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const a=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let c=0;this._polling&&(c++,this.once("pollComplete",function(){--c||a()})),this.writable||(c++,this.once("drain",function(){--c||a()}))}else a()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const a=c=>{if(this.readyState==="opening"&&c.type==="open"&&this.onOpen(),c.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(c)};ax(o,this.socket.binaryType).forEach(a),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,ix(o,a=>{this.doWrite(a,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",a=this.query||{};return this.opts.timestampRequests!==!1&&(a[this.opts.timestampParam]=Bh()),!this.supportsBinary&&!a.sid&&(a.b64=1),this.createUri(o,a)}}let Uh=!1;try{Uh=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const wx=Uh;function Sx(){}class kx extends bx{constructor(o){if(super(o),typeof location<"u"){const a=location.protocol==="https:";let c=location.port;c||(c=a?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||c!==o.port}}doWrite(o,a){const c=this.request({method:"POST",data:o});c.on("success",a),c.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(a,c)=>{this.onError("xhr poll error",a,c)}),this.pollXhr=o}}class qn extends bt{constructor(o,a,c){super(),this.createRequest=o,za(this,c),this._opts=c,this._method=c.method||"GET",this._uri=a,this._data=c.data!==void 0?c.data:null,this._create()}_create(){var o;const a=Dh(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");a.xdomain=!!this._opts.xd;const c=this._xhr=this.createRequest(a);try{c.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){c.setDisableHeaderCheck&&c.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&c.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{c.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{c.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(c),"withCredentials"in c&&(c.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(c.timeout=this._opts.requestTimeout),c.onreadystatechange=()=>{var d;c.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(c.getResponseHeader("set-cookie"))),c.readyState===4&&(c.status===200||c.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof c.status=="number"?c.status:0)},0))},c.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=qn.requestsCount++,qn.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Sx,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete qn.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}qn.requestsCount=0;qn.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Np);else if(typeof addEventListener=="function"){const t="onpagehide"in Sn?"pagehide":"unload";addEventListener(t,Np,!1)}}function Np(){for(let t in qn.requests)qn.requests.hasOwnProperty(t)&&qn.requests[t].abort()}const jx=(function(){const t=Hh({xdomain:!1});return t&&t.responseType!==null})();class Ex extends kx{constructor(o){super(o);const a=o&&o.forceBase64;this.supportsBinary=jx&&!a}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new qn(Hh,this.uri(),o)}}function Hh(t){const o=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||wx))return new XMLHttpRequest}catch{}if(!o)try{return new Sn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Vh=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Cx extends _u{get name(){return"websocket"}doOpen(){const o=this.uri(),a=this.opts.protocols,c=Vh?{}:Dh(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(c.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,a,c)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const c=o[a],d=a===o.length-1;Cu(c,this.supportsBinary,p=>{try{this.doWrite(c,p)}catch{}d&&Oa(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",a=this.query||{};return this.opts.timestampRequests&&(a[this.opts.timestampParam]=Bh()),this.supportsBinary||(a.b64=1),this.createUri(o,a)}}const Ac=Sn.WebSocket||Sn.MozWebSocket;class Nx extends Cx{createSocket(o,a,c){return Vh?new Ac(o,a,c):a?new Ac(o,a):new Ac(o)}doWrite(o,a){this.ws.send(a)}}class _x extends _u{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const a=cx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),c=o.readable.pipeThrough(a).getReader(),d=lx();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{c.read().then(({done:b,value:x})=>{b||(this.onPacket(x),p())}).catch(b=>{})};p();const g={type:"open"};this.query.sid&&(g.data=`{"sid":"${this.query.sid}"}`),this._writer.write(g).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const c=o[a],d=a===o.length-1;this._writer.write(c).then(()=>{d&&Oa(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Ix={websocket:Nx,webtransport:_x,polling:Ex},$x=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Tx=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function ru(t){if(t.length>8e3)throw"URI too long";const o=t,a=t.indexOf("["),c=t.indexOf("]");a!=-1&&c!=-1&&(t=t.substring(0,a)+t.substring(a,c).replace(/:/g,";")+t.substring(c,t.length));let d=$x.exec(t||""),p={},g=14;for(;g--;)p[Tx[g]]=d[g]||"";return a!=-1&&c!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Ax(p,p.path),p.queryKey=Rx(p,p.query),p}function Ax(t,o){const a=/\/{2,9}/g,c=o.replace(a,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&c.splice(0,1),o.slice(-1)=="/"&&c.splice(c.length-1,1),c}function Rx(t,o){const a={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(c,d,p){d&&(a[d]=p)}),a}const ou=typeof addEventListener=="function"&&typeof removeEventListener=="function",ka=[];ou&&addEventListener("offline",()=>{ka.forEach(t=>t())},!1);let Wh=class Ao extends bt{constructor(o,a={}){var c,d;if(super(),this.binaryType=dx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(a=o,o=null),o){const p=ru(o);a.hostname=p.host,a.secure=p.protocol==="https"||p.protocol==="wss",a.port=p.port,p.query&&(a.query=p.query)}else a.host&&(a.hostname=ru(a.host).host);if(za(this,a),this.secure=a.secure!=null?a.secure:typeof location<"u"&&location.protocol==="https:",a.hostname&&!a.port&&(a.port=this.secure?"443":"80"),this.hostname=a.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=a.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),a.transportImplementations&&a.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");a.transportImplementations||!((c=a.transports)===null||c===void 0)&&c.length&&typeof a.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=a.transportImplementations)!==null&&d!==void 0?d:a.transports).forEach(p=>{const g=p.prototype.name;this.transports.push(g),this._transportsByName[g]=p})):(this.transports=a.transports?[...a.transports]:["polling","websocket","webtransport"],this._transportsByName=Ix),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},a),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=yx(this.opts.query)),ou&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},ka.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const a=Object.assign({},this.opts.query);a.EIO=Fh,a.transport=o,this.id&&(a.sid=this.id);const c=Object.assign({},this.opts,{query:a,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](c)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&Ao.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const a=this.createTransport(o);a.open(),this.setTransport(a)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",a=>this._onClose("transport close",a))}_probe(o){let a=this.createTransport(o),c=!1;Ao.priorWebsocketSuccess=!1;const d=()=>{c||(a.send([{type:"ping",data:"probe"}]),a.once("packet",R=>{if(!c)if(R.type==="pong"&&R.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",a),!a)return;Ao.priorWebsocketSuccess=a.name==="websocket",this.transport.pause(()=>{c||this.readyState!=="closed"&&($(),this.setTransport(a),a.send([{type:"upgrade"}]),this.emitReserved("upgrade",a),a=null,this.upgrading=!1,this.flush())})}else{const L=new Error("probe error");L.transport=a.name,this.emitReserved("upgradeError",L)}}))};function p(){c||(c=!0,$(),a.close(),a=null)}const g=R=>{const L=new Error("probe error: "+R);L.transport=a.name,p(),this.emitReserved("upgradeError",L)};function b(){g("transport closed")}function x(){g("socket closed")}function A(R){a&&R.name!==a.name&&p()}const $=()=>{a.removeListener("open",d),a.removeListener("error",g),a.removeListener("close",b),this.off("close",x),this.off("upgrading",A)};a.once("open",d),a.once("error",g),a.once("close",b),this.once("close",x),this.once("upgrading",A),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{c||a.open()},200):a.open()}onOpen(){if(this.readyState="open",Ao.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const a=new Error("server error");a.code=o.data,this._onError(a);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let a=1;for(let c=0;c<this.writeBuffer.length;c++){const d=this.writeBuffer[c].data;if(d&&(a+=mx(d)),c>0&&a>this._maxPayload)return this.writeBuffer.slice(0,c);a+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Oa(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,a,c){return this._sendPacket("message",o,a,c),this}send(o,a,c){return this._sendPacket("message",o,a,c),this}_sendPacket(o,a,c,d){if(typeof a=="function"&&(d=a,a=void 0),typeof c=="function"&&(d=c,c=null),this.readyState==="closing"||this.readyState==="closed")return;c=c||{},c.compress=c.compress!==!1;const p={type:o,data:a,options:c};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},a=()=>{this.off("upgrade",a),this.off("upgradeError",a),o()},c=()=>{this.once("upgrade",a),this.once("upgradeError",a)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?c():o()}):this.upgrading?c():o()),this}_onError(o){if(Ao.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,a){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),ou&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const c=ka.indexOf(this._offlineEventListener);c!==-1&&ka.splice(c,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,a),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const a=[];for(let c=0;c<o.length;c++)~this.transports.indexOf(o[c])&&a.push(o[c]);return a}};Wh.protocol=Fh;function Lx(t,o="",a){let c=t;a=a||typeof location<"u"&&location,t==null&&(t=a.protocol+"//"+a.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=a.protocol+t:t=a.host+t),/^(https?|wss?):\/\//.test(t)||(typeof a<"u"?t=a.protocol+"//"+t:t="https://"+t),c=ru(t)),c.port||(/^(http|ws)$/.test(c.protocol)?c.port="80":/^(http|ws)s$/.test(c.protocol)&&(c.port="443")),c.path=c.path||"/";const p=c.host.indexOf(":")!==-1?"["+c.host+"]":c.host;return c.id=c.protocol+"://"+p+":"+c.port+o,c.href=c.protocol+"://"+p+(a&&a.port===c.port?"":":"+c.port),c}const Px=typeof ArrayBuffer=="function",Mx=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,Gh=Object.prototype.toString,Ox=typeof Blob=="function"||typeof Blob<"u"&&Gh.call(Blob)==="[object BlobConstructor]",zx=typeof File=="function"||typeof File<"u"&&Gh.call(File)==="[object FileConstructor]";function Iu(t){return Px&&(t instanceof ArrayBuffer||Mx(t))||Ox&&t instanceof Blob||zx&&t instanceof File}function ja(t,o){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let a=0,c=t.length;a<c;a++)if(ja(t[a]))return!0;return!1}if(Iu(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&arguments.length===1)return ja(t.toJSON(),!0);for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&ja(t[a]))return!0;return!1}function Fx(t){const o=[],a=t.data,c=t;return c.data=Ea(a,o),c.attachments=o.length,{packet:c,buffers:o}}function Ea(t,o,a){if(!t)return t;if(Iu(t)){const c={_placeholder:!0,num:o.length};return o.push(t),c}else if(Array.isArray(t)){const c=new Array(t.length);for(let d=0;d<t.length;d++)c[d]=Ea(t[d],o);return c}else if(typeof t=="object"&&!(t instanceof Date)){if(t.toJSON&&typeof t.toJSON=="function"&&!a)return Ea(t.toJSON(),o,!0);const c={};for(const d in t)Object.prototype.hasOwnProperty.call(t,d)&&(c[d]=Ea(t[d],o));return c}return t}function Dx(t,o){return t.data=su(t.data,o),delete t.attachments,t}function su(t,o){if(!t)return t;if(t&&t._placeholder===!0){if(typeof t.num=="number"&&t.num>=0&&t.num<o.length)return o[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let a=0;a<t.length;a++)t[a]=su(t[a],o);else if(typeof t=="object")for(const a in t)Object.prototype.hasOwnProperty.call(t,a)&&(t[a]=su(t[a],o));return t}const Bx=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Oe;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})(Oe||(Oe={}));class Ux{constructor(o){this.replacer=o}encode(o){return(o.type===Oe.EVENT||o.type===Oe.ACK)&&ja(o)?this.encodeAsBinary({type:o.type===Oe.EVENT?Oe.BINARY_EVENT:Oe.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let a=""+o.type;return(o.type===Oe.BINARY_EVENT||o.type===Oe.BINARY_ACK)&&(a+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(a+=o.nsp+","),o.id!=null&&(a+=o.id),o.data!=null&&(a+=JSON.stringify(o.data,this.replacer)),a}encodeAsBinary(o){const a=Fx(o),c=this.encodeAsString(a.packet),d=a.buffers;return d.unshift(c),d}}class $u extends bt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let a;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");a=this.decodeString(o);const c=a.type===Oe.BINARY_EVENT;c||a.type===Oe.BINARY_ACK?(a.type=c?Oe.EVENT:Oe.ACK,this.reconstructor=new Hx(a)):super.emitReserved("decoded",a)}else if(Iu(o)||o.base64)if(this.reconstructor)a=this.reconstructor.takeBinaryData(o),a&&(this.reconstructor=null,super.emitReserved("decoded",a));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let a=0;const c={type:Number(o.charAt(0))};if(Oe[c.type]===void 0)throw new Error("unknown packet type "+c.type);if(c.type===Oe.BINARY_EVENT||c.type===Oe.BINARY_ACK){const p=a+1;for(;o.charAt(++a)!=="-"&&a!=o.length;);const g=o.substring(p,a);if(g!=Number(g)||o.charAt(a)!=="-")throw new Error("Illegal attachments");const b=Number(g);if(!Vx(b)||b<1)throw new Error("Illegal attachments");if(b>this.opts.maxAttachments)throw new Error("too many attachments");c.attachments=b}if(o.charAt(a+1)==="/"){const p=a+1;for(;++a&&!(o.charAt(a)===","||a===o.length););c.nsp=o.substring(p,a)}else c.nsp="/";const d=o.charAt(a+1);if(d!==""&&Number(d)==d){const p=a+1;for(;++a;){const g=o.charAt(a);if(g==null||Number(g)!=g){--a;break}if(a===o.length)break}c.id=Number(o.substring(p,a+1))}if(o.charAt(++a)){const p=this.tryParse(o.substr(a));if($u.isPayloadValid(c.type,p))c.data=p;else throw new Error("invalid payload")}return c}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,a){switch(o){case Oe.CONNECT:return _p(a);case Oe.DISCONNECT:return a===void 0;case Oe.CONNECT_ERROR:return typeof a=="string"||_p(a);case Oe.EVENT:case Oe.BINARY_EVENT:return Array.isArray(a)&&(typeof a[0]=="number"||typeof a[0]=="string"&&Bx.indexOf(a[0])===-1);case Oe.ACK:case Oe.BINARY_ACK:return Array.isArray(a)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Hx{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const a=Dx(this.reconPack,this.buffers);return this.finishedReconstruction(),a}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Vx=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function _p(t){return Object.prototype.toString.call(t)==="[object Object]"}const Wx=Object.freeze(Object.defineProperty({__proto__:null,Decoder:$u,Encoder:Ux,get PacketType(){return Oe}},Symbol.toStringTag,{value:"Module"}));function Pn(t,o,a){return t.on(o,a),function(){t.off(o,a)}}const Gx=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class qh extends bt{constructor(o,a,c){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=a,c&&c.auth&&(this.auth=c.auth),this._opts=Object.assign({},c),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Pn(o,"open",this.onopen.bind(this)),Pn(o,"packet",this.onpacket.bind(this)),Pn(o,"error",this.onerror.bind(this)),Pn(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...a){var c,d,p;if(Gx.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(a.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(a),this;const g={type:Oe.EVENT,data:a};if(g.options={},g.options.compress=this.flags.compress!==!1,typeof a[a.length-1]=="function"){const $=this.ids++,R=a.pop();this._registerAckCallback($,R),g.id=$}const b=(d=(c=this.io.engine)===null||c===void 0?void 0:c.transport)===null||d===void 0?void 0:d.writable,x=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!b||(x?(this.notifyOutgoingListeners(g),this.packet(g)):this.sendBuffer.push(g)),this.flags={},this}_registerAckCallback(o,a){var c;const d=(c=this.flags.timeout)!==null&&c!==void 0?c:this._opts.ackTimeout;if(d===void 0){this.acks[o]=a;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let b=0;b<this.sendBuffer.length;b++)this.sendBuffer[b].id===o&&this.sendBuffer.splice(b,1);a.call(this,new Error("operation has timed out"))},d),g=(...b)=>{this.io.clearTimeoutFn(p),a.apply(this,b)};g.withError=!0,this.acks[o]=g}emitWithAck(o,...a){return new Promise((c,d)=>{const p=(g,b)=>g?d(g):c(b);p.withError=!0,a.push(p),this.emit(o,...a)})}_addToQueue(o){let a;typeof o[o.length-1]=="function"&&(a=o.pop());const c={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?c.tryCount>this._opts.retries&&(this._queue.shift(),a&&a(d)):(this._queue.shift(),a&&a(null,...p)),c.pending=!1,this._drainQueue())),this._queue.push(c),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const a=this._queue[0];a.pending&&!o||(a.pending=!0,a.tryCount++,this.flags=a.flags,this.emit.apply(this,a.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:Oe.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,a){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,a),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(c=>String(c.id)===o)){const c=this.acks[o];delete this.acks[o],c.withError&&c.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case Oe.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Oe.EVENT:case Oe.BINARY_EVENT:this.onevent(o);break;case Oe.ACK:case Oe.BINARY_ACK:this.onack(o);break;case Oe.DISCONNECT:this.ondisconnect();break;case Oe.CONNECT_ERROR:this.destroy();const c=new Error(o.data.message);c.data=o.data.data,this.emitReserved("connect_error",c);break}}onevent(o){const a=o.data||[];o.id!=null&&a.push(this.ack(o.id)),this.connected?this.emitEvent(a):this.receiveBuffer.push(Object.freeze(a))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const a=this._anyListeners.slice();for(const c of a)c.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const a=this;let c=!1;return function(...d){c||(c=!0,a.packet({type:Oe.ACK,id:o,data:d}))}}onack(o){const a=this.acks[o.id];typeof a=="function"&&(delete this.acks[o.id],a.withError&&o.data.unshift(null),a.apply(this,o.data))}onconnect(o,a){this.id=o,this.recovered=a&&this._pid===a,this._pid=a,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Oe.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const a=this._anyListeners;for(let c=0;c<a.length;c++)if(o===a[c])return a.splice(c,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const a=this._anyOutgoingListeners;for(let c=0;c<a.length;c++)if(o===a[c])return a.splice(c,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const a=this._anyOutgoingListeners.slice();for(const c of a)c.apply(this,o.data)}}}function Ho(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}Ho.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),a=Math.floor(o*this.jitter*t);t=(Math.floor(o*10)&1)==0?t-a:t+a}return Math.min(t,this.max)|0};Ho.prototype.reset=function(){this.attempts=0};Ho.prototype.setMin=function(t){this.ms=t};Ho.prototype.setMax=function(t){this.max=t};Ho.prototype.setJitter=function(t){this.jitter=t};class iu extends bt{constructor(o,a){var c;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(a=o,o=void 0),a=a||{},a.path=a.path||"/socket.io",this.opts=a,za(this,a),this.reconnection(a.reconnection!==!1),this.reconnectionAttempts(a.reconnectionAttempts||1/0),this.reconnectionDelay(a.reconnectionDelay||1e3),this.reconnectionDelayMax(a.reconnectionDelayMax||5e3),this.randomizationFactor((c=a.randomizationFactor)!==null&&c!==void 0?c:.5),this.backoff=new Ho({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(a.timeout==null?2e4:a.timeout),this._readyState="closed",this.uri=o;const d=a.parser||Wx;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=a.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var a;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(a=this.backoff)===null||a===void 0||a.setMin(o),this)}randomizationFactor(o){var a;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(a=this.backoff)===null||a===void 0||a.setJitter(o),this)}reconnectionDelayMax(o){var a;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(a=this.backoff)===null||a===void 0||a.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Wh(this.uri,this.opts);const a=this.engine,c=this;this._readyState="opening",this.skipReconnect=!1;const d=Pn(a,"open",function(){c.onopen(),o&&o()}),p=b=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",b),o?o(b):this.maybeReconnectOnOpen()},g=Pn(a,"error",p);if(this._timeout!==!1){const b=this._timeout,x=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),a.close()},b);this.opts.autoUnref&&x.unref(),this.subs.push(()=>{this.clearTimeoutFn(x)})}return this.subs.push(d),this.subs.push(g),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Pn(o,"ping",this.onping.bind(this)),Pn(o,"data",this.ondata.bind(this)),Pn(o,"error",this.onerror.bind(this)),Pn(o,"close",this.onclose.bind(this)),Pn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(a){this.onclose("parse error",a)}}ondecoded(o){Oa(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,a){let c=this.nsps[o];return c?this._autoConnect&&!c.active&&c.connect():(c=new qh(this,o,a),this.nsps[o]=c),c}_destroy(o){const a=Object.keys(this.nsps);for(const c of a)if(this.nsps[c].active)return;this._close()}_packet(o){const a=this.encoder.encode(o);for(let c=0;c<a.length;c++)this.engine.write(a[c],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,a){var c;this.cleanup(),(c=this.engine)===null||c===void 0||c.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,a),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const a=this.backoff.duration();this._reconnecting=!0;const c=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},a);this.opts.autoUnref&&c.unref(),this.subs.push(()=>{this.clearTimeoutFn(c)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const Cs={};function Ca(t,o){typeof t=="object"&&(o=t,t=void 0),o=o||{};const a=Lx(t,o.path||"/socket.io"),c=a.source,d=a.id,p=a.path,g=Cs[d]&&p in Cs[d].nsps,b=o.forceNew||o["force new connection"]||o.multiplex===!1||g;let x;return b?x=new iu(c,o):(Cs[d]||(Cs[d]=new iu(c,o)),x=Cs[d]),a.query&&!o.query&&(o.query=a.queryKey),x.socket(a.path,o)}Object.assign(Ca,{Manager:iu,Socket:qh,io:Ca,connect:Ca});const Kh="";async function Me(t,{method:o="GET",token:a,body:c,headers:d={}}={}){const p=await fetch(`${Kh}${t}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...a?{Authorization:`Bearer ${a}`}:{},...d},body:c?JSON.stringify(c):void 0}),g=await p.json().catch(()=>({}));if(!p.ok){const b=new Error(g.error||`Falha na requisição (${p.status})`);throw b.status=p.status,b}return g}const Ue={login(t,o){return Me("/api/auth/login",{method:"POST",body:{email:t,password:o}})},getMe(t){return Me("/api/auth/me",{token:t})},logout(t){return t?Me("/api/auth/logout",{method:"POST",token:t}).catch(()=>{}):Promise.resolve()},changePassword(t,{currentPassword:o,newPassword:a}){return Me("/api/auth/change-password",{method:"POST",token:t,body:{current_password:o,new_password:a}})},getUsers(t){return Me("/api/users",{token:t})},createUser(t,{name:o,email:a,password:c,role:d}){return Me("/api/users",{method:"POST",token:t,body:{name:o,email:a,password:c,role:d}})},updateUser(t,o,a){return Me(`/api/users/${o}`,{method:"PUT",token:t,body:a})},deleteUser(t,o){return Me(`/api/users/${o}`,{method:"DELETE",token:t})},getAuditLogs(t){return Me("/api/audit-logs",{token:t})},getInventoryChanges(t,{machineId:o,limit:a=120}={}){const c=new URLSearchParams;o&&c.set("machine_id",o),a&&c.set("limit",a);const d=c.toString();return Me(`/api/inventory/changes${d?`?${d}`:""}`,{token:t})},async downloadAgentInstaller(t){const o=await fetch(`${Kh}/api/agent/download`,{method:"GET",headers:t?{Authorization:`Bearer ${t}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),g=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw g.status=o.status,g}const a=await o.blob(),c=window.URL.createObjectURL(a),d=document.createElement("a");d.href=c,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(c),4e3)},revokeMachine(t,o,a=!0,c=""){return Me(`/api/machines/${o}/revoke`,{method:"POST",token:t,body:{revoked:a,reason:c}})},getUnits(t){return Me("/api/units",{token:t})},createUnit(t,o){return Me("/api/units",{method:"POST",token:t,body:o})},updateUnit(t,o,a){return Me(`/api/units/${o}`,{method:"PUT",token:t,body:a})},deleteUnit(t,o,a={}){const c=new URLSearchParams;a.target_unit_id&&c.set("target_unit_id",a.target_unit_id),a.target_sector_id&&c.set("target_sector_id",a.target_sector_id);const d=c.toString();return Me(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},createSector(t,o,a){return Me(`/api/units/${o}/sectors`,{method:"POST",token:t,body:a})},updateSector(t,o,a){return Me(`/api/sectors/${o}`,{method:"PUT",token:t,body:a})},deleteSector(t,o,a={}){const c=new URLSearchParams;a.target_sector_id&&c.set("target_sector_id",a.target_sector_id);const d=c.toString();return Me(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},getMachines(t,{unitId:o,status:a}={}){const c=new URLSearchParams;o&&c.set("unit_id",o),a&&c.set("status",a);const d=c.toString();return Me(`/api/machines${d?`?${d}`:""}`,{token:t})},getMachineDiagnostics(t,o){return Me(`/api/machines/${o}/diagnostics`,{token:t})},refreshMachineTelemetryNow(t,o){return Me(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:t})},deleteMachine(t,o){return Me(`/api/machines/${o}`,{method:"DELETE",token:t})},getAgentVersionInfo(){return Me("/api/agent/version")},updateMachineAgent(t,o){return Me(`/api/machines/${o}/update-agent`,{method:"POST",token:t})},updateAllAgents(t){return Me("/api/agent/update-all",{method:"POST",token:t})},getMessagesInbox(t,{filter:o,unitId:a,neighborhood:c,q:d,sort:p,limit:g}={}){const b=new URLSearchParams;o&&o!=="ALL"&&b.set("filter",o),a&&b.set("unit_id",String(a)),c&&b.set("neighborhood",c),d&&b.set("q",d),p&&b.set("sort",p),g&&b.set("limit",String(g));const x=b.toString();return Me(`/api/messages/inbox${x?`?${x}`:""}`,{token:t})},getMachineMessages(t,o){return Me(`/api/machines/${o}/messages`,{token:t})},sendMachineMessage(t,o,a){return Me(`/api/machines/${o}/messages`,{method:"POST",token:t,body:{message:a}})},ackMachineMessages(t,o){return Me(`/api/machines/${o}/messages/ack`,{method:"POST",token:t})},updateMachineLocation(t,o,{unitId:a,sectorId:c}){return Me(`/api/machines/${o}/location`,{method:"POST",token:t,body:{unit_id:a,sector_id:c}})},getTaskCatalog(t){return Me("/api/catalog/tasks",{token:t})},getApprovedPrinters(t,o,a){const c=new URLSearchParams;o&&c.set("unit_id",o),a&&c.set("machine_id",a);const d=c.toString()?`?${c.toString()}`:"";return Me(`/api/printers${d}`,{token:t})},dispatchAuthorizedTask(t,{machineId:o,taskCode:a,parameters:c,reason:d}){return Me("/api/command",{method:"POST",token:t,body:{machine_id:o,task_code:a,parameters:c,reason:d}})},getAlerts(t){return Me("/api/alerts",{token:t})},simulateAgentHeartbeat({agentUuid:t,agentToken:o,inventory:a,metrics:c}){return Me("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":t,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:a,metrics:c}})}};function qx(t,o={}){const c=Ca("/dashboard",{auth:{token:t},reconnection:!0});return o.onMachineUpdated&&c.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&c.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&c.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&c.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&c.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&c.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&c.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&c.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&c.on("audit:created",o.onAuditCreated),o.onConnect&&c.on("connect",o.onConnect),o.onDisconnect&&c.on("disconnect",o.onDisconnect),c}function ge({size:t=15,strokeWidth:o=1.65,children:a,...c}){return s.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...c,children:a})}function au({size:t=24}){return s.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Ip(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function $p(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function lu(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Os(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Na(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function Tu(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function cu(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Tp(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function Kx(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function Yh(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function Yx(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function Qh(t){return s.jsxs(ge,{...t,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Qx(t){return s.jsxs(ge,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Po(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function uu(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function Xh(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Xx(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function Jx(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Ta(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Zx(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function ey(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function ty(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function ny(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function ry(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function oy(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Rc(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ra(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Gn(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function du(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function zs(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function fu(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function sy(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function iy(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function ay(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Jh(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Mo(t){return s.jsxs(ge,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function ly(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function cy(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function uy(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function dy(t){return s.jsxs(ge,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function zv(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Fv(t){return s.jsxs(ge,{...t,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Dv(t){return s.jsxs(ge,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Bv(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function fy(t){return s.jsxs(ge,{...t,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Ap(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Uv(t){return s.jsxs(ge,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Hv(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Vv(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Wv(t){return s.jsx(ge,{...t,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Gv(t){return s.jsxs(ge,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function qv(t){return s.jsx(ge,{...t,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Rp(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function py(t){return s.jsxs(ge,{...t,children:[s.jsx("path",{d:"M18 6L7 17l-5-5"}),s.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Kv(t){return s.jsxs(ge,{...t,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),s.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Yv(t){return s.jsxs(ge,{...t,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Qv(t){return s.jsxs(ge,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M15 4v16"})]})}const hy=Gs`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,my=E.div`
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
`,gy=E.section`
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
`,xy=E.header`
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
`,yy=E.div`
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
`,vy=E.div`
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
`,by=E.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,wy=E.div`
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
`,Sy=E.svg`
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
    animation: ${hy} 3.2s linear infinite;
  }
`,ky=E.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Lc=E.div`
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
`,jy=E.div`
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
`,Ey=E.main`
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
`,Cy=E.header`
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
`,Ny=E.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,_y=E.div`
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
`,Iy=E.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Lp=E.div`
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
`,$y=E.button`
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
`,Ty=E.div`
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
`;E.div`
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
`;const Ay=E.footer`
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
`;function Ry({onAuthenticated:t,sessionNotice:o=""}){const[a,c]=k.useState(""),[d,p]=k.useState(""),[g,b]=k.useState(!1),[x,A]=k.useState(!1),[$,R]=k.useState(""),[L,M]=k.useState("checking"),ee=!1;k.useEffect(()=>{let oe=!0;const q=new AbortController;return fetch("/api/health",{signal:q.signal}).then(se=>se.ok?se.json():Promise.reject(new Error("HTTP"))).then(se=>{oe&&M((se==null?void 0:se.status)==="ok"?"ok":"down")}).catch(()=>{oe&&M("down")}),()=>{oe=!1,q.abort()}},[]);async function K(oe){oe.preventDefault(),R("");const q=a.trim();if(!q||!d){R("Informe seu e-mail e senha para continuar.");return}A(!0);try{await t(q,d)}catch(se){R((se==null?void 0:se.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{A(!1)}}const J=L==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:L==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(my,{children:[s.jsxs(gy,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(xy,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(au,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(yy,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(vy,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(by,{children:[s.jsxs(wy,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(oy,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(Sy,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(ky,{children:[s.jsxs(Lc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Rc,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(Lc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Rc,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(Lc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Rc,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(jy,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(Ey,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(Cy,{children:[s.jsx(au,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(Ny,{children:[s.jsxs(_y,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),($||o)&&s.jsxs(Ty,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(Ta,{size:16})}),s.jsx("span",{children:$||o})]}),s.jsxs(Iy,{onSubmit:K,noValidate:!0,children:[s.jsxs(Lp,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:a,onChange:oe=>c(oe.target.value),disabled:x,required:!0})})]}),s.jsxs(Lp,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:g?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:oe=>p(oe.target.value),disabled:x,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>b(oe=>!oe),"aria-label":g?"Ocultar senha":"Exibir senha","aria-pressed":g,disabled:x,children:g?s.jsx(ry,{size:17}):s.jsx(ny,{size:17})})]})]}),s.jsx($y,{type:"submit",disabled:x,children:x?"Validando credenciais...":"Entrar no painel"})]}),ee]}),s.jsxs(Ay,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:J.color}}),s.jsx("span",{children:J.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Pp=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],Ly={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Xh},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:iy},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:sy},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:ay},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Po},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Jh},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:uu},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Yh},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Po},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:fu}};function Ns(t){const o=Ly[t==null?void 0:t.code];return o||{group:(t==null?void 0:t.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:de((t==null?void 0:t.title)||(t==null?void 0:t.code)||"Tarefa remota"),subtitle:de((t==null?void 0:t.description)||"Comando remoto homologado"),Icon:Xx}}const Py=Gs`
  from { opacity: 0; }
  to { opacity: 1; }
`,My=Gs`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Au=Gs`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,Oy={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Mp(t){const o=String(t||"2.3.0").trim(),a=o.match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:`v${o}`}function oa(t,o=80,a=92){return t>=a?ae.colors.status.CRITICAL:t>=o?ae.colors.status.WARNING:ae.colors.textPrimary}function sa(t,o=80,a=92,c=ae.colors.brandPrimary){return t>=a?ae.colors.status.CRITICAL:t>=o?ae.colors.status.WARNING:c}const Op=E.aside`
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
`,zp=E.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,zy=E.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,Fy=E.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Fp=E.span`
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.textSecondary};
  white-space: nowrap;
`,Dp=E.span`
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
`,Dy=E.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Xr=E.button`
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
`,Bp=E.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:t})=>t.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,Up=E.div`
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
`,By=E.button`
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
`,Uy=E.select`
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
`,Hy=E.div`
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
`,Vy=E.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,Pc=E.button`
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
`,Wy=E.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Mc=E.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,Gy=E.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,ia=E.div`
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
`,qy=E.div`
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
`,Ky=E.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Ar=E.div`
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
`,Oc=E.button`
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
`,Yy=E.div`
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
`,Qy=E.button`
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
`,Xy=E.div`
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
`,Jy=E.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Hp=E.button`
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
`,Zy=E.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,e1=E.div`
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
`,t1=E.div`
  display: flex;
  flex-direction: column;
`,n1=E.button`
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
      animation: ${Au} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:t})=>t.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,r1=E.div`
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
    animation: ${({$pulsing:t})=>t?Au:"none"} 1.2s ease-in-out infinite;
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
`,o1=E.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,s1=E.div`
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
`,i1=E.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:t})=>t?"flex-end":"flex-start"};
`,a1=E.div`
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
`,l1=E.form`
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
`,aa=E.div`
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
  animation: ${Py} 160ms ease-out;
`,la=E.div`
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
  animation: ${My} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ca=E.div`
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
`,ua=E.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:t,theme:o})=>t==="danger"?"rgba(200, 30, 30, 0.09)":t==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,c1=E.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,zc=E.li`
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
    animation: ${({$state:t})=>t==="active"?Au:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:t})=>t==="pending"?500:600};
    color: ${({$state:t,theme:o})=>t==="error"?o.colors.status.CRITICAL:t==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Vp=E.div`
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
`,Wp=E.div`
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
`,u1=E.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,d1=E.div`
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
`,f1=E.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,p1=E.label`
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
`,Fc=E.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  background: ${({$tone:t})=>t==="danger"?"rgba(200, 30, 30, 0.06)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,da=E.div`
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
`,lr=E.button`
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
`;function _s(t,o=!0){const a=Math.max(0,Math.floor(Number(t||0)));if(a<60)return`${a}s`;const c=Math.floor(a/60),d=a%60;if(c<60)return o&&d>0?`${c}m ${d}s`:`${c} min`;const p=Math.floor(c/60),g=c%60;if(p<24)return g>0?`${p}h ${g}m`:`${p}h`;const b=Math.floor(p/24),x=p%24;return x>0?`${b}d ${x}h`:`${b} dia(s)`}function h1(t){const o=de(t||"").trim();if(!o)return{structured:!1,items:[],message:""};const a=o.split("|").map(p=>p.trim()).filter(Boolean),c=[];let d=a.length>=2;for(const p of a){const g=p.indexOf(":");g>0&&g<36&&g<p.length-1?c.push({label:p.slice(0,g).trim(),value:p.slice(g+1).trim()}):d=!1}return d&&c.length>=2?{structured:!0,items:c,message:o}:{structured:!1,items:[],message:o}}function Gp(t){return t==="FAILED"?{label:"Falha",tone:"danger",color:ae.colors.status.CRITICAL,bg:ae.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:t==="EXPIRED"?{label:"Expirado",tone:"danger",color:ae.colors.status.CRITICAL,bg:ae.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:t==="RUNNING"?{label:"Executando",tone:"brand",color:ae.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:t==="DISPATCHED"||t==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ae.colors.status.WARNING,bg:ae.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ae.colors.status.NORMAL,bg:ae.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function m1({telemetryHistory:t=[]}){const o=Array.isArray(t)&&t.length>=2,{cpuPath:a,cpuAreaPath:c,ramPath:d,lastCpuPt:p}=k.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const g=t.slice(0,14).reverse(),b=400,x=36,A=(b-6)/Math.max(1,g.length-1),$=J=>g.map((oe,q)=>{const se=Math.min(100,Math.max(0,Number(oe[J]||0)));return{x:Number((q*A+2).toFixed(1)),y:Number((x-se/100*(x-8)-4).toFixed(1))}}),R=$("cpu_usage_pct"),L=$("ram_usage_pct"),M=J=>J.map((oe,q)=>`${q===0?"M":"L"}${oe.x},${oe.y}`).join(" "),ee=M(R),K=`${ee} L${R[R.length-1].x},${x} L${R[0].x},${x} Z`;return{cpuPath:ee,cpuAreaPath:K,ramPath:M(L),lastCpuPt:R[R.length-1]}},[o,t]);return s.jsxs(qy,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",t.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:ae.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:ae.colors.status.OFFLINE}})," RAM"]})]})]}),o?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:c,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:a,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&s.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function g1({diagnostics:t,units:o=[],chatMessages:a=[],taskCatalog:c=[],currentUser:d,requestedTab:p=null,onDispatchTask:g,onLoadPrinters:b,onRefreshTelemetryNow:x,onUpdateMachineAgent:A,onSendMessage:$,onUpdateLocation:R,onDeleteMachine:L,onFocusCamera:M}){var Xn,dr;const[ee,K]=k.useState(null),[J,oe]=k.useState(!1),[q,se]=k.useState(""),[Ne,$e]=k.useState(!1),[Ce,te]=k.useState(null),[Y,He]=k.useState(null),[qe,We]=k.useState(null),[je,xe]=k.useState("ALL"),[Se,Re]=k.useState(!1),[Te,ve]=k.useState("DIAG"),[C,T]=k.useState(!1),[z,m]=k.useState(null),[_,ce]=k.useState(Date.now()),[H,he]=k.useState(null),[ie,Z]=k.useState({open:!1,task:null}),[pe,ke]=k.useState(!1),_e=k.useRef(null),ft=k.useRef(null),Zt=k.useRef(0),rt=k.useRef(0);function ot(){rt.current=Zt.current,He(null)}k.useEffect(()=>{const P=setInterval(()=>ce(Date.now()),1e3);return()=>clearInterval(P)},[]),k.useEffect(()=>()=>{ft.current&&clearTimeout(ft.current)},[]);const en=!!(Y||H!=null&&H.open||ie.open||pe);k.useEffect(()=>{if(!en)return;function P(X){X.key==="Escape"&&(Y?ot():H!=null&&H.open?he(null):ie.open?Z({open:!1,task:null}):pe&&ke(!1))}return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[en,Y,H==null?void 0:H.open,ie.open,pe]),k.useEffect(()=>{Te==="CHAT"&&_e.current&&(_e.current.scrollTop=_e.current.scrollHeight)},[a.length,Te]);const pn=((Xn=t==null?void 0:t.machine)==null?void 0:Xn.id)||null;k.useEffect(()=>{T(!1),We(null)},[pn]),k.useEffect(()=>{p!=null&&p.tab&&["DIAG","ACTIONS","CHAT"].includes(p.tab)&&(ve(p.tab),Re(!1))},[p==null?void 0:p.nonce,p==null?void 0:p.tab]);const ze=((dr=t==null?void 0:t.tasks)==null?void 0:dr[0])||null;k.useEffect(()=>{if(!(!ze||!Y)&&(Y.taskId===ze.task_id||Y.taskCode===ze.task_code&&Y.status==="RUNNING")&&ze.output_summary){const P={...Y,taskId:ze.task_id,status:ze.status||"COMPLETED",summary:de(ze.output_summary),timestamp:new Date(ze.completed_at||ze.issued_at||Date.now()).toLocaleTimeString("pt-BR")};He(P),We(P),te({type:"ok",text:`${Y.title}: ${de(ze.output_summary)}`})}},[ze==null?void 0:ze.task_id,ze==null?void 0:ze.status,ze==null?void 0:ze.output_summary]);function Ht(P,X){var Pe;const Q=String(X||"").trim();Q&&((Pe=navigator==null?void 0:navigator.clipboard)!=null&&Pe.writeText&&navigator.clipboard.writeText(Q).catch(()=>{}),m(P),ft.current&&clearTimeout(ft.current),ft.current=setTimeout(()=>m(null),1800))}const V=(t==null?void 0:t.machine)||null;if(!V)return s.jsx(Op,{$collapsed:Se,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(zp,{style:{borderBottom:"none"},children:[s.jsx(Fp,{children:"Aguardando agentes"}),s.jsx(Bp,{children:"Nenhuma estação selecionada"}),s.jsx(Up,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:tn=[],telemetry:st=[],telemetryHistory:jn=[]}=t,nn=st.length>0?st:jn,Ye=nn[0]||null,gt=Number(V.cpu_usage_pct)>0?Number(V.cpu_usage_pct):Number((Ye==null?void 0:Ye.cpu_usage_pct)||0),pt=Number(V.ram_usage_pct)>0?Number(V.ram_usage_pct):Number((Ye==null?void 0:Ye.ram_usage_pct)||0),Et=Number(V.disk_usage_pct)>0?Number(V.disk_usage_pct):Number((Ye==null?void 0:Ye.disk_usage_pct)||0),ht=Number(V.temperature_c)>0?Number(V.temperature_c):Number((Ye==null?void 0:Ye.temperature_c)||0),Vt=ae.colors.status[V.health_status]||ae.colors.status.NORMAL,Lt=ae.colors.statusBg[V.health_status]||"rgba(30, 36, 32, 0.06)",rn=Math.max(0,Number(V.idle_seconds||0)),Yn=V.health_status==="OFFLINE",hn=V.last_seen_at?Math.max(0,Math.floor((_-new Date(V.last_seen_at).getTime())/1e3)):0,Qn=V.last_seen_at?Math.max(0,Math.floor((_-new Date(V.last_seen_at).getTime())/1e3)):0,U=!Yn&&rn>0?rn+Math.min(Qn,3):rn,Ke=Eu(V.agent_version,"2.3.0"),xt=_s(V.uptime_seconds||0,!1),on=Yn?hn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ae.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${_s(hn)}`}:{badge:"Offline",alertIcon:!1,color:ae.colors.status.OFFLINE,bg:ae.colors.bgSurfaceSubtle,headline:`Desligado há ${_s(hn)}`}:U>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ae.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${_s(U)}`}:Ke?{badge:Mp(V.agent_version||"2.2.0"),alertIcon:!1,color:ae.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:U<180?{badge:`Ligado ${xt}`,alertIcon:!1,color:ae.colors.status.NORMAL,bg:ae.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${xt}`,alertIcon:!1,color:ae.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${_s(U)}`};async function Mr(){oe(!0),te(null);try{const P=await x(V.id);te({type:"ok",text:P.message||"Telemetria atualizada em tempo real."})}catch(P){te({type:"err",text:`Falha na coleta: ${P.message}`})}finally{oe(!1)}}async function On(P){if(P.preventDefault(),!(!q.trim()||!$)){$e(!0);try{await $(V.id,q.trim()),te({type:"ok",text:`Mensagem enviada para ${V.hostname}.`}),se("")}catch(X){te({type:"err",text:`Falha ao enviar mensagem: ${X.message}`})}finally{$e(!1)}}}async function Wt(P){const X=P.target.value;if(!X||!R)return;const[Q,Pe]=X.split(":").map(Number);if(!(!Q||!Pe))try{await R(V.id,{unitId:Q,sectorId:Pe}),T(!1),te({type:"ok",text:"Localização da estação atualizada."})}catch(Qe){te({type:"err",text:`Erro ao mover estação: ${Qe.message}`})}}async function zn(P){if(P.code==="INSTALL_APPROVED_PRINTER"){Je(P);return}if(P.code==="REBOOT_WORKSTATION"){Z({open:!0,task:P});return}await Fn(P)}async function Fn(P,X={}){var Dt,En;const Pe=Ns(P).label||de(P.title),Qe=++Zt.current,wt=Ze=>{We(Ze),rt.current!==Qe&&He(Ze)};K(P.code),te({type:"busy",text:`Executando "${Pe}" em ${V.hostname}...`});const Pt={taskId:null,taskCode:P.code,title:Pe,status:"RUNNING",summary:`Enviando "${Pe}" para o Agente Windows (${V.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:X};He(Pt),We(Pt);try{if(P.code==="SYNC_TELEMETRY_NOW"&&x){const fr=await x(V.id),mn=`Estação: ${V.hostname} | IPv4: ${V.ip_address} | CPU: ${gt.toFixed(1)}% | RAM: ${pt.toFixed(1)}% | Disco: ${Et.toFixed(1)}% | Temperatura: ${ht>0?`${ht.toFixed(1)}°C`:"N/D"}`;te({type:"ok",text:fr.message||mn}),wt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:P.code,title:Pe,status:"COMPLETED",summary:mn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:X});return}if(P.code==="UPDATE_AGENT"&&A){const mn=(await A(V.id)).message||"Atualização OTA silenciosa despachada para o computador.";te({type:"ok",text:`${Pe}: ${mn}`}),wt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:P.code,title:Pe,status:"COMPLETED",summary:mn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:X});return}const Ze=await g({machineId:V.id,taskCode:P.code,parameters:X}),Jn=((Dt=Ze==null?void 0:Ze.task)==null?void 0:Dt.status)||"DISPATCHED",an=Jn==="DISPATCHED"||Jn==="PENDING";te({type:an?"busy":Jn==="FAILED"?"err":"ok",text:an?`Ordem enfileirada para ${V.hostname} (aguardando execução real do agente).`:`Retorno de ${V.hostname}: ${de(((En=Ze==null?void 0:Ze.task)==null?void 0:En.output_summary)||Jn)}`}),Ze!=null&&Ze.task&&wt({taskId:Ze.task.task_id,taskCode:Ze.task.task_code,title:Pe,status:Jn,summary:de(Ze.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ze.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:X})}catch(Ze){te({type:"err",text:`Falha: ${Ze.message}`}),wt({taskId:null,taskCode:P.code,title:Pe,status:"FAILED",summary:`Erro ao despachar comando: ${Ze.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:P,paramsRef:X})}finally{K(null)}}async function Je(P){he({open:!0,task:P,loading:!0,printers:[],selectedId:null,error:null});try{const X=b?await b(V.unit_id,V.id):[];he(Q=>{var Pe;return Q&&{...Q,loading:!1,printers:X,selectedId:((Pe=X[0])==null?void 0:Pe.id)??null,error:X.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(X){const Q=String((X==null?void 0:X.message)||""),Pe=/Rota n[ãa]o encontrada|404/i.test(Q);he(Qe=>Qe&&{...Qe,loading:!1,error:Pe?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${Q}`})}}async function Ct(){if(!H)return;const P=H.printers.find(Q=>Q.id===H.selectedId);if(!P)return;const X=H.task;he(null),await Fn(X,{printer_ip:P.ip_address,printer_name:P.name})}async function Fe(){const P=ie.task;Z({open:!1,task:null}),P&&await Fn(P)}const sn=o.length>0&&!!R&&(d==null?void 0:d.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(Op,{$collapsed:Se,"aria-label":"Painel inspetor do computador",children:[s.jsxs(zp,{children:[s.jsxs(zy,{children:[s.jsxs(Fy,{children:[s.jsxs(Fp,{children:["#",V.id," · ",Mp(V.agent_version)]}),s.jsxs(Dp,{$color:Vt,$bgColor:Lt,children:[s.jsx("span",{className:"dot"}),Oy[V.health_status]||V.health_status]})]}),s.jsxs(Dy,{children:[s.jsx(Xr,{type:"button",onClick:M,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(Qx,{size:15})}),s.jsx(Xr,{type:"button",onClick:()=>Re(P=>!P),title:Se?"Expandir painel":"Recolher painel","aria-label":Se?"Expandir painel":"Recolher painel",children:Se?s.jsx(Tu,{size:15}):s.jsx(cu,{size:15})}),L&&(d==null?void 0:d.role)!=="VIEWER"&&s.jsx(Xr,{type:"button",$danger:!0,onClick:()=>ke(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(lu,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(Bp,{children:de(V.hostname)}),s.jsxs(Up,{children:[s.jsxs("span",{className:"loc-text",title:`${de(V.unit_name)} · ${de(V.sector_name)}`,children:[de(V.unit_name)," · ",de(V.sector_name)]}),sn&&!Se&&s.jsxs(By,{type:"button",$open:C,onClick:()=>T(P=>!P),"aria-expanded":C,title:"Mover estação para outra unidade ou setor",children:[s.jsx(du,{size:11}),s.jsx("span",{children:C?"Fechar":"Mover"})]})]})]}),C&&sn&&!Se&&s.jsx(Uy,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${V.unit_id}:${V.sector_id}`,onChange:Wt,children:o.map(P=>(P.sectors||[]).map(X=>s.jsxs("option",{value:`${P.id}:${X.id}`,children:[de(P.name)," — ",de(X.name)]},`${P.id}:${X.id}`)))}),s.jsxs(Hy,{$bg:on.bg,$color:on.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:on.headline})]}),s.jsxs("span",{className:"act-right",children:[on.alertIcon&&s.jsx(Ta,{size:12}),s.jsx("span",{children:on.badge})]})]})]}),!Se&&s.jsxs(Vy,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(Pc,{type:"button",role:"tab","aria-selected":Te==="DIAG",$active:Te==="DIAG",onClick:()=>ve("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(Pc,{type:"button",role:"tab","aria-selected":Te==="ACTIONS",$active:Te==="ACTIONS",onClick:()=>ve("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:c.length})]}),$&&s.jsxs(Pc,{type:"button",role:"tab","aria-selected":Te==="CHAT",$active:Te==="CHAT",$highlight:a.length>0,onClick:()=>ve("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:a.length})]})]}),s.jsxs(Wy,{ref:Te==="CHAT"?_e:null,children:[(Se||Te==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(Gy,{children:[s.jsxs(ia,{$tone:oa(gt,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[gt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,gt)}%`,background:sa(gt,80,92)}})})]}),s.jsxs(ia,{$tone:oa(pt,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[pt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,pt)}%`,background:sa(pt,80,92,ae.colors.brandPrimaryLight)}})})]}),s.jsxs(ia,{$tone:oa(Et,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[Et.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Et)}%`,background:sa(Et,82,92,ae.colors.status.OFFLINE)}})})]}),s.jsxs(ia,{$tone:ht>0?oa(ht,75,85):ae.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:ht>0?`${ht.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${ht>0?Math.min(100,ht/95*100):0}%`,background:sa(ht,75,85,ae.colors.brandPrimaryLight)}})})]})]}),Yn&&s.jsxs(Yy,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",V.last_seen_at?new Date(V.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Se&&s.jsxs(s.Fragment,{children:[s.jsx(m1,{telemetryHistory:nn}),s.jsxs(Ky,{children:[s.jsxs(Ar,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(Oc,{type:"button",$copied:z==="ip",onClick:()=>Ht("ip",V.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:V.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:z==="ip"?s.jsx(Gn,{size:13}):s.jsx(ra,{size:12})})]})})]}),s.jsxs(Ar,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:V.mac_address?s.jsxs(Oc,{type:"button",$copied:z==="mac",onClick:()=>Ht("mac",V.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:V.mac_address}),s.jsx("span",{className:"copy-ico",children:z==="mac"?s.jsx(Gn,{size:13}):s.jsx(ra,{size:12})})]}):s.jsx("span",{style:{color:ae.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Ar,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:V.spooler_running?ae.colors.status.NORMAL:ae.colors.status.CRITICAL},children:[s.jsx(Po,{size:13}),s.jsx("span",{children:V.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(Ar,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[de(V.manufacturer||"N/D")," ",de(V.model||"")]})]}),s.jsxs(Ar,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:V.serial_number?s.jsxs(Oc,{type:"button",$copied:z==="serial",onClick:()=>Ht("serial",V.serial_number),title:`Copiar serial (confiança ${V.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:V.serial_number}),s.jsx("span",{style:{color:ae.colors.textMuted,fontSize:"0.68rem"},children:V.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:z==="serial"?s.jsx(Gn,{size:13}):s.jsx(ra,{size:12})})]}):s.jsx("span",{style:{color:ae.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Ar,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:de(V.cpu_model||V.processor||"Não informado")})]}),s.jsxs(Ar,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(V.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",V.disk_total_gb||0," GB ",V.disk_type||"N/D"]})]}),s.jsxs(Ar,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:de(V.os_version||"Windows")})]})]})]})]}),!Se&&Te==="ACTIONS"&&(()=>{const P=Pp.map(X=>({...X,items:c.filter(Q=>Ns(Q).group===X.id)})).filter(X=>X.items.length>0&&(je==="ALL"||je===X.id));return s.jsxs(s.Fragment,{children:[s.jsxs(Xy,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(Jy,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(Hp,{type:"button",$active:je==="ALL",onClick:()=>xe("ALL"),children:["Todas (",c.length,")"]}),Pp.map(X=>s.jsx(Hp,{type:"button",$active:je===X.id,onClick:()=>xe(X.id),children:X.id==="SYSTEM"?"Sistema":X.label},X.id))]}),P.map(X=>s.jsxs(Zy,{children:[s.jsxs(e1,{children:[s.jsx("span",{children:X.label}),s.jsx("span",{className:"grp-count",children:X.items.length})]}),s.jsx(t1,{children:X.items.map(Q=>{const Pe=Q.permittedForCurrentUser,Qe=ee===Q.code,wt=Ns(Q),Pt=wt.Icon,Dt=Q.riskLevel==="MEDIUM"||Q.riskLevel==="HIGH";return s.jsxs(n1,{type:"button",$risk:Q.riskLevel,disabled:!Pe||Qe,onClick:()=>zn(Q),title:de(Q.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(Pt,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:wt.label}),s.jsx("span",{className:"act-sub",children:wt.subtitle})]}),s.jsx("span",{className:"act-trail",children:Pe?Qe?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[Dt&&s.jsx("span",{className:"act-risk-pill",children:tx[Q.riskLevel]||Q.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(cu,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},Q.code)})})]},X.id))]})})(),!Se&&Te==="CHAT"&&$&&s.jsx(o1,{children:a.length===0?s.jsxs(s1,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):a.slice(-40).map(P=>{const X=P.direction==="SERVER_TO_CLIENT",Q=P.created_at?new Date(P.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(i1,{$fromTi:X,children:s.jsxs(a1,{$fromTi:X,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:de(P.sender)}),Q&&s.jsx("span",{className:"cb-time",children:Q})]}),s.jsx("div",{children:de(P.message)}),X&&s.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(P.delivered_to_agent)?s.jsxs(s.Fragment,{children:[s.jsx(py,{size:11}),s.jsx("span",{children:"Entregue no PC"})]}):s.jsxs(s.Fragment,{children:[s.jsx(Mo,{size:10}),s.jsx("span",{children:"Na fila do agente"})]})})]})},P.id)})})]}),!Se&&Te==="DIAG"&&s.jsx(Mc,{children:s.jsxs(Qy,{type:"button",onClick:Mr,disabled:J,children:[s.jsx(uu,{size:14}),s.jsx("span",{children:J?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!Se&&Te==="ACTIONS"&&(()=>{const P=tn[0]||null,X=qe||(P?{taskId:P.task_id,taskCode:P.task_code,title:Ns({code:P.task_code,title:P.task_code}).label,status:P.status||"COMPLETED",summary:de(P.output_summary||"Execução registrada no histórico."),timestamp:new Date(P.completed_at||P.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:c.find(Qe=>Qe.code===P.task_code)||null}:null),Q=X?Gp(X.status):null,Pe=X&&(X.status==="RUNNING"||X.status==="DISPATCHED"||X.status==="PENDING");return s.jsx(Mc,{children:s.jsxs(r1,{$tone:Q?Q.color:ae.colors.textMuted,$pulsing:!!Pe,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:X?`Última ação: ${X.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:X?`${Q.label} · ${X.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),X&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>He(X),children:"Ver retorno"})]})})})(),!Se&&Te==="CHAT"&&$&&s.jsx(Mc,{children:(d==null?void 0:d.role)!=="VIEWER"?s.jsxs(l1,{onSubmit:On,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:q,onChange:P=>se(P.target.value)}),s.jsxs("button",{type:"submit",disabled:Ne||!q.trim(),children:[s.jsx(Jx,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:ae.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(H==null?void 0:H.open)&&s.jsx(aa,{onClick:()=>he(null),children:s.jsxs(la,{onClick:P=>P.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(ca,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ua,{$tone:"brand",children:s.jsx(Po,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:de(V.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:V.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>he(null),"aria-label":"Fechar",children:s.jsx(Os,{size:15})})})]}),H.loading&&s.jsxs(Wp,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(Mo,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),H.error&&s.jsx(Fc,{$tone:"danger",children:H.error}),!H.loading&&H.printers.length>0&&s.jsx(f1,{children:H.printers.map(P=>{const X=P.id===H.selectedId;return s.jsxs(p1,{$selected:X,$source:P.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:X,onChange:()=>he(Q=>Q&&{...Q,selectedId:P.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(Po,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:P.name}),s.jsx("span",{className:"pr-tag",children:P.source==="NETWORK"?"Rede":P.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[P.ip_address,P.model?` · ${P.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:X&&s.jsx(Gn,{size:11,strokeWidth:2.4})})]},P.id)})}),s.jsxs(da,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ae.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(lr,{type:"button",onClick:()=>he(null),children:"Cancelar"}),s.jsx(lr,{type:"button",$variant:"primary",disabled:!H.selectedId,onClick:Ct,children:"Instalar impressora"})]})]})]})}),ie.open&&s.jsx(aa,{onClick:()=>Z({open:!1,task:null}),children:s.jsxs(la,{onClick:P=>P.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(ca,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ua,{$tone:"danger",children:s.jsx(fu,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>Z({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(Os,{size:15})})})]}),s.jsxs(Vp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:de(V.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:V.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(Fc,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(da,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ae.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(lr,{type:"button",onClick:()=>Z({open:!1,task:null}),children:"Cancelar"}),s.jsxs(lr,{type:"button",$variant:"danger",onClick:Fe,children:[s.jsx(fu,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Y&&(()=>{const X=Ns({code:Y.taskCode,title:Y.title}).Icon,Q=Gp(Y.status),Pe=h1(Y.summary),Qe=Y.status==="RUNNING"||Y.status==="DISPATCHED"||Y.status==="PENDING",wt=Y.status==="FAILED"||Y.status==="EXPIRED",Pt=wt?"error":Qe?"active":"done",Dt=wt?"error":Qe?"pending":"done";return s.jsx(aa,{onClick:ot,children:s.jsxs(la,{onClick:En=>En.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Y.title}`,children:[s.jsxs(ca,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ua,{$tone:Q.tone==="danger"?"danger":Q.tone==="warning"?"warning":"brand",children:s.jsx(X,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:Y.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:de(V.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:V.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:Y.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(Dp,{$color:Q.color,$bgColor:Q.bg,children:[s.jsx("span",{className:"dot"}),Q.label]}),s.jsx(Xr,{type:"button",onClick:ot,"aria-label":"Fechar",children:s.jsx(Os,{size:15})})]})]}),s.jsxs(c1,{"aria-label":"Etapas da execução remota",children:[s.jsxs(zc,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Gn,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(zc,{$state:Pt,children:[s.jsx("span",{className:"st-mark",children:Pt==="done"?s.jsx(Gn,{size:10,strokeWidth:2.5}):Pt==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:Pt==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(zc,{$state:Dt,children:[s.jsx("span",{className:"st-mark",children:Dt==="done"?s.jsx(Gn,{size:10,strokeWidth:2.5}):Dt==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:Dt==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Pe.structured?s.jsx(u1,{children:Pe.items.map((En,Ze)=>s.jsxs(d1,{children:[s.jsx("dt",{children:En.label}),s.jsx("dd",{children:En.value})]},Ze))}):s.jsxs(Wp,{$tone:Q.tone==="danger"?"danger":Q.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:wt?s.jsx(Ta,{size:16}):Qe?s.jsx(Mo,{size:16}):s.jsx(Gn,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:Q.lead}),s.jsx("span",{className:"on-msg",children:Pe.message})]})]}),s.jsxs(da,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(lr,{type:"button",$variant:"ghost",$copied:z==="report",onClick:()=>Ht("report",Pe.message),title:"Copiar saída completa da tarefa",children:[z==="report"?s.jsx(Gn,{size:13}):s.jsx(ra,{size:13}),s.jsx("span",{children:z==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[Y.taskRef&&!Qe&&s.jsxs(lr,{type:"button",onClick:()=>Fn(Y.taskRef,Y.paramsRef||{}),children:[s.jsx(uu,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(lr,{type:"button",$variant:"primary",onClick:ot,children:"Fechar"})]})]})]})})})(),pe&&s.jsx(aa,{onClick:()=>ke(!1),children:s.jsxs(la,{onClick:P=>P.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(ca,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ua,{$tone:"danger",children:s.jsx(lu,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>ke(!1),"aria-label":"Fechar",children:s.jsx(Os,{size:15})})})]}),s.jsxs(Vp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:de(V.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:V.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:de(V.sector_name||"N/D")})]})]}),s.jsx(Fc,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(da,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ae.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(lr,{type:"button",onClick:()=>ke(!1),children:"Cancelar"}),s.jsx(lr,{type:"button",$variant:"danger",onClick:async()=>{ke(!1),L&&await L(V.id)},children:"Confirmar remoção"})]})]})]})})]})}const qp=86400,x1=180,y1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],ut={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Xv="#2563EB",Fs="#0F766E",Jv="#475569";function Dc(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return"<1M";const a=Math.floor(o/60);if(a<60)return`${a}M`;const c=Math.floor(a/60);return c<48?`${c}H`:`${Math.floor(c/24)}D`}function Zv(t,o=14){const a=String(t||"ESTAÇÃO").trim();if(a.length<=o)return a;const c=a.match(/([-_]?\d{1,3})$/);if(c&&c[1].length<=4){const d=c[1],p=Math.max(5,o-d.length-1);return`${a.slice(0,p)}…${d}`}return`${a.slice(0,o-1)}…`}function Zh(t,o=Date.now()){const a=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(t==null?void 0:t.health_status)?t.health_status:"NORMAL",c=a==="OFFLINE",d=t!=null&&t.last_seen_at?Date.parse(t.last_seen_at):NaN,p=Number.isFinite(d),g=c&&p?Math.max(0,Math.floor((o-d)/1e3)):null,b=!!(c&&p&&g>=qp),x=Eu(t==null?void 0:t.agent_version,"2.3.0"),A=t==null?void 0:t.idle_seconds,$=!c&&!x&&A!==null&&A!==void 0&&Number.isFinite(Number(A)),R=$?Math.max(0,Math.floor(Number(A))):null,L=!!($&&R>=x1),M=!!($&&R>=qp),ee=Math.max(0,Math.floor(Number((t==null?void 0:t.pending_messages_count)||0))),K=b?"OFFLINE_24H":a,J=ut[K]||ut.NORMAL;let oe="ONLINE",q="ONLINE";if(a==="CRITICAL")oe="CRÍTICO",q="CRÍTICO";else if(a==="WARNING")oe="ATENÇÃO",q="ATENÇÃO";else if(c)if(p){const Ne=Dc(g);oe=`OFFLINE · ${Ne}`,q=b?`OFF · ${Ne}`:`OFFLINE · ${Ne}`}else oe="OFFLINE",q="OFFLINE";else L&&(oe="ONLINE · OCIOSO",q="OCIOSO");let se=15;return a==="CRITICAL"?se=90:b?se=72:a==="WARNING"?se=58:c?se=34:L&&(se=24),ee>0&&(se+=50+Math.min(20,ee*4)),{rawHealth:a,visualKey:K,visual:J,isOnline:!c,isOffline:c,isOffline24h:b,hasValidLastSeen:p,offlineSeconds:g,offlineDurationShort:c&&p?Dc(g):null,hasReliableIdle:$,idleSeconds:R,idleDurationShort:$&&R>=60?Dc(R):null,isOnlineIdle:L,isIdle24h:M,pendingMessages:ee,statusLabel:oe,compactStatusLabel:q,priority:se}}function v1(t,o="ALL",a=Date.now()){if(!o||o==="ALL")return!0;const c=Zh(t,a);switch(o){case"ONLINE":return c.isOnline;case"WARNING":return c.rawHealth==="WARNING";case"CRITICAL":return c.rawHealth==="CRITICAL";case"OFFLINE":return c.isOffline;case"OFFLINE_24H":return c.isOffline24h;case"IDLE":return c.isOnlineIdle;case"MESSAGES":return c.pendingMessages>0;default:return!0}}function b1(t=[],o=Date.now()){const a={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const c of t){const d=Zh(c,o);a.total+=1,d.isOnline&&(a.online+=1),d.rawHealth==="NORMAL"?a.normal+=1:d.rawHealth==="WARNING"?a.warning+=1:d.rawHealth==="CRITICAL"?a.critical+=1:d.rawHealth==="OFFLINE"&&(a.offline+=1),d.isOffline24h&&(a.offline24h+=1),d.hasReliableIdle&&(a.supportsIdleCount+=1),d.isOnlineIdle&&(a.idle+=1),d.pendingMessages>0&&(a.withMessages+=1,a.totalPendingMessages+=d.pendingMessages)}return a}const Ro="__NO_NEIGHBORHOOD__",w1=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Kp={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function eo(t){return de(String((t==null?void 0:t.neighborhood)||"").trim())}function Oo(t){return eo(t)||Ro}function fa(t){return t===Ro?"Sem bairro":t}function Yp(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const S1=Gs`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,k1=E.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,j1=E.button`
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
`,E1=E.div`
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
`,Qp=E.button`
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
`,C1=E.div`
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
  animation: ${S1} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,N1=E.div`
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
`,_1=E.button`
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
`,I1=E.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
`,Xp=E.button`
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
`,$1=E.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,T1=E.div`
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
`,A1=E.button`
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
    color: ${Fs};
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
`,R1=E.div`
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
`,L1=E.div`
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
`;function P1({units:t=[],selectedUnitId:o=null,neighborhoodFilter:a="ALL",onNeighborhoodFilterChange:c,onSelectUnit:d}){var Re,Te,ve;const[p,g]=k.useState(!1),[b,x]=k.useState(""),[A,$]=k.useState(0),R=k.useRef(null),L=k.useRef(null),M=k.useMemo(()=>t.find(C=>Number(C.id)===Number(o))||t[0]||null,[t,o]),ee=k.useMemo(()=>{var T,z;const C=new Map;for(const m of t){const _=Oo(m),ce=C.get(_)||{key:_,label:fa(_),count:0,criticalCount:0,totalMachines:0};ce.count+=1,ce.criticalCount+=Number(((T=m.summary)==null?void 0:T.CRITICAL)||0),ce.totalMachines+=Number(((z=m.summary)==null?void 0:z.total)||0),C.set(_,ce)}return[...C.values()].sort((m,_)=>m.key===Ro?1:_.key===Ro?-1:m.label.localeCompare(_.label,"pt-BR"))},[t]),K=k.useMemo(()=>a==="ALL"?"ALL":ee.some(C=>C.key===a)?a:"ALL",[a,ee]),J=k.useMemo(()=>K==="ALL"?t:t.filter(C=>Oo(C)===K),[t,K]),oe=k.useMemo(()=>{const C=Yp(b.trim());return C?J.filter(T=>Yp(`${de(T.name)} ${T.code||""} ${eo(T)} ${Kp[T.unit_type]||T.unit_type||""}`).includes(C)):J},[J,b]),q=k.useMemo(()=>{if(!(K==="ALL"&&!b.trim()&&ee.length>1))return[{key:"FLAT",label:null,items:oe}];const T=new Map;for(const z of oe){const m=Oo(z);T.has(m)||T.set(m,{key:m,label:fa(m),items:[]}),T.get(m).items.push(z)}return[...T.values()].sort((z,m)=>z.key===Ro?1:m.key===Ro?-1:z.label.localeCompare(m.label,"pt-BR"))},[oe,K,b,ee.length]),se=k.useMemo(()=>q.flatMap(C=>C.items),[q]);k.useEffect(()=>{if(!p)return;const C=T=>{R.current&&!R.current.contains(T.target)&&g(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p]),k.useEffect(()=>{const C=T=>{var z,m;if((T.ctrlKey||T.metaKey)&&T.key.toLowerCase()==="k"){const _=String(((z=document.activeElement)==null?void 0:z.tagName)||"").toLowerCase();if(!!((m=document.activeElement)!=null&&m.closest('[role="dialog"]'))&&(_==="input"||_==="textarea"||_==="select"))return;T.preventDefault(),g(H=>!H)}else T.key==="Escape"&&p&&g(!1)};return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[p]),k.useEffect(()=>{if(p){const C=se.findIndex(T=>Number(T.id)===Number(o));$(C>=0?C:0),setTimeout(()=>{var T;return(T=L.current)==null?void 0:T.focus()},20)}else x("")},[p]),k.useEffect(()=>{$(0)},[K,b]);const Ne=C=>{C&&(d&&d(C.id),g(!1))},$e=C=>{if(J.length<=1)return;const T=J.findIndex(m=>Number(m.id)===Number(o)),z=T<0?0:(T+C+J.length)%J.length;d&&d(J[z].id)},Ce=C=>{if(C.key==="ArrowDown")C.preventDefault(),se.length>0&&$(T=>(T+1)%se.length);else if(C.key==="ArrowUp")C.preventDefault(),se.length>0&&$(T=>(T-1+se.length)%se.length);else if(C.key==="Enter"){C.preventDefault();const T=se[A];T&&Ne(T)}else C.key==="Escape"&&(C.preventDefault(),g(!1))},te=K!=="ALL"?fa(K):eo(M)||"Todas",Y=de((M==null?void 0:M.name)||"Selecionar unidade"),He=Number(((Re=M==null?void 0:M.summary)==null?void 0:Re.total)||0),qe=Number(((Te=M==null?void 0:M.summary)==null?void 0:Te.CRITICAL)||0)>0,We=Number(((ve=M==null?void 0:M.summary)==null?void 0:ve.OFFLINE_24H)||0)>0,je=qe?ut.CRITICAL.accent:We?ut.OFFLINE_24H.accent:null,xe=J.findIndex(C=>Number(C.id)===Number(o)),Se=K==="ALL"?"todas as unidades":`bairro ${fa(K)}`;return s.jsxs(k1,{ref:R,"data-unit-picker":"root",children:[s.jsxs(j1,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:K!=="ALL",$dotColor:je,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${Y} · ${te} (${He} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>g(C=>!C),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(du,{size:12}),s.jsx("span",{children:te})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:Y}),s.jsx("span",{className:"p-cnt",children:He}),je&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(Na,{size:13})})]}),J.length>1&&s.jsxs(E1,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(Qp,{type:"button","data-unit-picker":"prev",onClick:()=>$e(-1),title:`Unidade anterior em ${Se} (${xe>=0?`${xe+1}/${J.length}`:J.length})`,"aria-label":`Unidade anterior em ${Se}`,children:s.jsx(Tu,{size:13})}),s.jsx(Qp,{type:"button","data-unit-picker":"next",onClick:()=>$e(1),title:`Próxima unidade em ${Se} (${xe>=0?`${xe+1}/${J.length}`:J.length})`,"aria-label":`Próxima unidade em ${Se}`,children:s.jsx(cu,{size:13})})]}),p&&s.jsxs(C1,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(N1,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(Qh,{size:14})}),s.jsx("input",{ref:L,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:b,onChange:C=>x(C.target.value),onKeyDown:Ce}),b&&s.jsx(_1,{type:"button",onClick:()=>x(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(Os,{size:13})})]}),s.jsxs(I1,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(Xp,{type:"button",role:"tab","aria-selected":K==="ALL","data-neighborhood-chip":"ALL",$active:K==="ALL",onClick:()=>c&&c("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:t.length})]}),ee.map(C=>{const T=K===C.key;return s.jsxs(Xp,{type:"button",role:"tab","aria-selected":T,"data-neighborhood-chip":C.key,$active:T,onClick:()=>c&&c(T?"ALL":C.key),title:`${C.label}: ${C.count} ${C.count===1?"unidade":"unidades"} (${C.totalMachines} PCs)`,children:[C.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:C.label}),s.jsx("span",{className:"n-cnt",children:C.count})]},C.key)})]}),s.jsx($1,{role:"listbox","aria-label":"Lista de unidades de saúde",children:se.length===0?s.jsxs(R1,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{x(""),c&&c("ALL")},children:"Mostrar todas as unidades"})]}):q.map(C=>s.jsxs(Rt.Fragment,{children:[C.label&&s.jsxs(T1,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(du,{size:11}),s.jsx("span",{children:C.label})]}),s.jsxs("span",{className:"g-cnt",children:[C.items.length," ",C.items.length===1?"unidade":"unidades"]})]}),C.items.map(T=>{var _e,ft,Zt,rt;const z=se.findIndex(ot=>Number(ot.id)===Number(T.id)),m=Number(T.id)===Number(o),_=z===A,ce=de(T.name),H=eo(T),he=Kp[T.unit_type]||T.unit_type||"USF",ie=Number(((_e=T.summary)==null?void 0:_e.total)||0),Z=Number(((ft=T.summary)==null?void 0:ft.CRITICAL)||0),pe=Number(((Zt=T.summary)==null?void 0:Zt.OFFLINE_24H)||0),ke=Number(((rt=T.summary)==null?void 0:rt.pending_messages)||0);return s.jsxs(A1,{type:"button",role:"option","aria-selected":m,"data-unit-option":T.id,$selected:m,$highlighted:_,onMouseEnter:()=>$(z),onClick:()=>Ne(T),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:ce})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:he}),T.code&&s.jsxs("span",{children:["· ",T.code]}),!C.label&&H&&s.jsxs("span",{children:["· ",H]})]})]}),s.jsxs("div",{className:"u-right",children:[Z>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${Z} em estado crítico`,children:["● ",Z]}),pe>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${pe} offline há mais de 24h`,children:[s.jsx(Mo,{size:10}),pe]}),ke>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${ke} mensagem(ns) pendente(s)`,children:[s.jsx(zs,{size:10}),ke]}),s.jsxs("span",{className:"u-pcs",children:[ie," ",ie===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:m&&s.jsx(Gn,{size:13,strokeWidth:2.4})})]})]},T.id)})]},C.key))}),s.jsxs(L1,{children:[s.jsxs("span",{children:[se.length," de ",t.length," ",t.length===1?"unidade":"unidades"," · ",ee.length," ",ee.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const M1=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],O1=[{value:"REC",label:"Recepção",desc:"Balcão em L, longarina e madeira"},{value:"CONS",label:"Consultório",desc:"Maca clínica, soro e biombo"},{value:"FARM",label:"Farmácia / Vacina",desc:"Estantes médicas e piso xadrez"},{value:"ADM",label:"Admin / Enfermagem",desc:"Mural de avisos e área clínica"},{value:"TI",label:"Sala Técnica / TI",desc:"Rack de servidor e infraestrutura"}];function Jp(t,o="SETOR"){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Zp(t){const o=String((t==null?void 0:t.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI"].includes(o))return o;const a=`${(t==null?void 0:t.code)||""} ${(t==null?void 0:t.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return a.includes("REC")||a.includes("ACOLH")||(t==null?void 0:t.id)===1?"REC":a.includes("CONS")||a.includes("MED")||a.includes("PSI")||(t==null?void 0:t.id)===2?"CONS":a.includes("FAR")||a.includes("VAC")||a.includes("LAB")||(t==null?void 0:t.id)===3?"FARM":a.includes("TI")||a.includes("CPD")||(t==null?void 0:t.id)===8?"TI":"ADM"}const z1=E.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,F1=E.div`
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
`,D1=E.div`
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
`,B1=E.button`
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
`,eh=E.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Io=E.button`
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
`,U1=E.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,Is=E.div`
  display: grid;
  grid-template-columns: ${({$cols:t})=>t||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Jt=E.div`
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
`,H1=E.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,V1=E.button`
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
`,Bc=E.label`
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
`,W1=E.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,G1=E.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,$s=E.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
`,q1=E.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,th=E.button`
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
`;function K1({isOpen:t,initialMode:o="CREATE_UNIT",units:a=[],activeUnit:c=null,targetSector:d=null,machines:p=[],onClose:g,onCreateUnit:b,onUpdateUnit:x,onDeleteUnit:A,onCreateSector:$,onUpdateSector:R,onDeleteSector:L}){var Qn;const[M,ee]=k.useState(o),[K,J]=k.useState(!1),[oe,q]=k.useState(""),[se,Ne]=k.useState(""),[$e,Ce]=k.useState(""),[te,Y]=k.useState(!1),[He,qe]=k.useState("USF"),[We,je]=k.useState(""),[xe,Se]=k.useState(""),[Re,Te]=k.useState(!0),[ve,C]=k.useState(""),T=k.useMemo(()=>{const U=new Set(w1);for(const Ke of a){const xt=eo(Ke);xt&&U.add(xt)}return[...U].sort((Ke,xt)=>Ke.localeCompare(xt,"pt-BR"))},[a]),[z,m]=k.useState(""),[_,ce]=k.useState(""),[H,he]=k.useState(!1),[ie,Z]=k.useState("CONS"),[pe,ke]=k.useState(!0),[_e,ft]=k.useState(!0),[Zt,rt]=k.useState(!1),[ot,en]=k.useState(""),[pn,ze]=k.useState(""),[Ht,V]=k.useState("9"),[tn,st]=k.useState("5"),[jn,nn]=k.useState(""),Ye=k.useMemo(()=>a.filter(U=>Number(U.id)!==Number(c==null?void 0:c.id)),[a,c]),gt=k.useMemo(()=>((c==null?void 0:c.sectors)||[]).filter(U=>Number(U.id)!==Number(d==null?void 0:d.id)),[c,d]),pt=k.useMemo(()=>d?p.filter(U=>Number(U.sector_id)===Number(d.id)).length:0,[p,d]),Et=Number(((Qn=c==null?void 0:c.summary)==null?void 0:Qn.total)??p.length??0),ht=c==null?void 0:c.id,Vt=d==null?void 0:d.id;if(k.useEffect(()=>{var U,Ke;t&&(ee(o),q(""),J(!1),o==="CREATE_UNIT"?(Ne(""),Ce(""),Y(!1),qe("USF"),je(""),Se(""),Te(!0)):o==="EDIT_UNIT"&&c?(Ne(de(c.name||"")),Ce(c.code||""),Y(!0),qe(c.unit_type||"USF"),je(eo(c)),Se(de(c.address||""))):o==="DELETE_UNIT"?C((U=Ye[0])!=null&&U.id?String(Ye[0].id):""):o==="CREATE_SECTOR"?(m(""),ce(""),he(!1),Z("CONS"),ke(!0),ft(!0),rt(!1),en(""),ze(""),V("9"),st("5")):o==="EDIT_SECTOR"&&d?(m(de(d.name||"")),ce(d.code||""),he(!0),Z(Zp(d)),ke(!1),rt(!1),en(String(d.bounds_x??0)),ze(String(d.bounds_z??0)),V(String(d.width_3d??9)),st(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&nn((Ke=gt[0])!=null&&Ke.id?String(gt[0].id):""))},[t,o,ht,Vt]),!t)return null;const Lt=U=>{var Ke,xt;q(""),ee(U),U==="CREATE_UNIT"?(Ne(""),Ce(""),Y(!1),qe("USF"),je(""),Se(""),Te(!0)):U==="EDIT_UNIT"&&c?(Ne(de(c.name||"")),Ce(c.code||""),Y(!0),qe(c.unit_type||"USF"),je(eo(c)),Se(de(c.address||""))):U==="DELETE_UNIT"?C((Ke=Ye[0])!=null&&Ke.id?String(Ye[0].id):""):U==="CREATE_SECTOR"?(m(""),ce(""),he(!1),Z("CONS"),ke(!0),ft(!0),rt(!1),en(""),ze(""),V("9"),st("5")):U==="EDIT_SECTOR"&&d?(m(de(d.name||"")),ce(d.code||""),he(!0),Z(Zp(d)),ke(!1),rt(!1),en(String(d.bounds_x??0)),ze(String(d.bounds_z??0)),V(String(d.width_3d??9)),st(String(d.depth_3d??5))):U==="DELETE_SECTOR"&&nn((xt=gt[0])!=null&&xt.id?String(gt[0].id):"")},rn=async U=>{U.preventDefault(),q(""),J(!0);try{M==="CREATE_UNIT"?await b({name:se,code:$e,unit_type:He,neighborhood:We,address:xe,create_default_sectors:Re}):M==="EDIT_UNIT"&&c?await x(c.id,{name:se,code:$e,unit_type:He,neighborhood:We,address:xe}):M==="DELETE_UNIT"&&c?await A(c.id,{target_unit_id:ve?Number(ve):void 0}):M==="CREATE_SECTOR"&&c?await $(c.id,{name:z,code:_,room_theme:ie,auto_size:_e,..._e?{}:{width_3d:Number(Ht||9),depth_3d:Number(tn||5)},...pe?{}:{bounds_x:ot===""?void 0:Number(ot),bounds_z:pn===""?void 0:Number(pn)}}):M==="EDIT_SECTOR"&&d?await R(d.id,{name:z,code:_,room_theme:ie,width_3d:Number(Ht||9),depth_3d:Number(tn||5),bounds_x:ot===""?void 0:Number(ot),bounds_z:pn===""?void 0:Number(pn)}):M==="DELETE_SECTOR"&&d&&await L(d.id,{target_sector_id:jn?Number(jn):void 0}),g()}catch(Ke){q((Ke==null?void 0:Ke.message)||"Não foi possível concluir a operação.")}finally{J(!1)}},Yn=M==="EDIT_SECTOR"||M==="DELETE_SECTOR",hn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${de((c==null?void 0:c.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${de((c==null?void 0:c.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${de((c==null?void 0:c.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${de((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${de((d==null?void 0:d.name)||"")}`}[M];return s.jsx(z1,{onClick:()=>!K&&g(),children:s.jsxs(F1,{onClick:U=>U.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(D1,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",c?de(c.code):"RMM"]}),s.jsx("div",{className:"m-title",children:hn})]}),s.jsx(B1,{type:"button",onClick:()=>!K&&g(),title:"Fechar",children:"✕"})]}),Yn?s.jsxs(eh,{children:[s.jsx(Io,{type:"button",$active:M==="EDIT_SECTOR",onClick:()=>Lt("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(Io,{type:"button",$danger:!0,$active:M==="DELETE_SECTOR",onClick:()=>Lt("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(eh,{children:[s.jsx(Io,{type:"button",$active:M==="CREATE_UNIT",onClick:()=>Lt("CREATE_UNIT"),children:"+ Nova Unidade"}),c&&s.jsxs(s.Fragment,{children:[s.jsx(Io,{type:"button",$active:M==="CREATE_SECTOR",onClick:()=>Lt("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(Io,{type:"button",$active:M==="EDIT_UNIT",onClick:()=>Lt("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(Io,{type:"button",$danger:!0,$active:M==="DELETE_UNIT",onClick:()=>Lt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(U1,{onSubmit:rn,children:[oe&&s.jsx($s,{$tone:"danger",children:oe}),(M==="CREATE_UNIT"||M==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(Is,{$cols:"2fr 1fr",children:[s.jsxs(Jt,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:se,onChange:U=>{const Ke=U.target.value;Ne(Ke),!te&&M==="CREATE_UNIT"&&Ce(Jp(Ke,"UNI"))}})]}),s.jsxs(Jt,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:$e,onChange:U=>{Y(!0),Ce(U.target.value.toUpperCase())}})]})]}),s.jsxs(Is,{$cols:"1fr 1fr",children:[s.jsxs(Jt,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:He,onChange:U=>qe(U.target.value),children:M1.map(U=>s.jsx("option",{value:U.value,children:U.label},U.value))})]}),s.jsxs(Jt,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:We,onChange:U=>je(U.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:T.map(U=>s.jsx("option",{value:U},U))})]})]}),s.jsxs(Jt,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:xe,onChange:U=>Se(U.target.value)})]}),M==="CREATE_UNIT"&&s.jsxs(Bc,{children:[s.jsx("input",{type:"checkbox",checked:Re,onChange:U=>Te(U.target.checked)}),s.jsx("span",{children:"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]})]}),M==="DELETE_UNIT"&&c&&s.jsxs(s.Fragment,{children:[Ye.length===0?s.jsxs($s,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:de(c.name)}),"."]}):s.jsxs($s,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:de(c.name)})," possui"," ",s.jsxs("strong",{children:[(c.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[Et," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Ye.length>0&&Et>0&&s.jsxs(Jt,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:ve,onChange:U=>C(U.target.value),required:!0,children:Ye.map(U=>s.jsxs("option",{value:U.id,children:["[",U.code,"] ",de(U.name)]},U.id))})]})]}),(M==="CREATE_SECTOR"||M==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(Is,{$cols:"2fr 1fr",children:[s.jsxs(Jt,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:z,onChange:U=>{const Ke=U.target.value;m(Ke),!H&&M==="CREATE_SECTOR"&&ce(Jp(Ke,"SETOR"))}})]}),s.jsxs(Jt,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:_,onChange:U=>{he(!0),ce(U.target.value.toUpperCase())}})]})]}),s.jsxs(Jt,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Define móveis e piso na maquete"})]}),s.jsx(H1,{children:O1.map(U=>s.jsxs(V1,{type:"button",$selected:ie===U.value,onClick:()=>Z(U.value),children:[s.jsx("div",{className:"t-code",children:U.value}),s.jsx("div",{className:"t-name",children:U.label}),s.jsx("div",{className:"t-desc",children:U.desc})]},U.value))})]}),s.jsx(G1,{type:"button",onClick:()=>rt(U=>!U),children:Zt?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Zt&&s.jsxs(W1,{children:[M==="CREATE_SECTOR"&&s.jsxs(Bc,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:pe,onChange:U=>ke(U.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),M==="CREATE_SECTOR"&&s.jsxs(Bc,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:_e,onChange:U=>ft(U.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(Is,{$cols:"repeat(2, 1fr)",children:[s.jsxs(Jt,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:Ht,disabled:M==="CREATE_SECTOR"&&_e,onChange:U=>V(U.target.value)})]}),s.jsxs(Jt,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:tn,disabled:M==="CREATE_SECTOR"&&_e,onChange:U=>st(U.target.value)})]})]}),(!pe||M==="EDIT_SECTOR")&&s.jsxs(Is,{$cols:"repeat(2, 1fr)",children:[s.jsxs(Jt,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:ot,placeholder:"-4.5, 4.5, 13.5...",onChange:U=>en(U.target.value)})]}),s.jsxs(Jt,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:pn,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:U=>ze(U.target.value)})]})]})]})]}),M==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[gt.length===0&&pt>0?s.jsxs($s,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:de(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[pt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs($s,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:de(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:de((c==null?void 0:c.name)||"")}),"?",pt>0?` Os ${pt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),gt.length>0&&pt>0&&s.jsxs(Jt,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:jn,onChange:U=>nn(U.target.value),required:!0,children:gt.map(U=>s.jsxs("option",{value:U.id,children:["[",U.code,"] ",de(U.name)]},U.id))})]})]}),s.jsxs(q1,{children:[s.jsx(th,{type:"button",onClick:()=>!K&&g(),disabled:K,children:"Cancelar"}),s.jsx(th,{type:"submit",$variant:M==="DELETE_UNIT"||M==="DELETE_SECTOR"?"danger":"primary",disabled:K||M==="DELETE_UNIT"&&Ye.length===0||M==="DELETE_SECTOR"&&gt.length===0&&pt>0,children:K?"Processando...":M==="CREATE_UNIT"?"Criar Unidade":M==="EDIT_UNIT"?"Salvar Unidade":M==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":M==="CREATE_SECTOR"?"Criar Setor 3D":M==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Y1=k.lazy(()=>no(()=>import("./DigitalTwin3D-ChjL4dNd.js"),__vite__mapDeps([0,1])).then(t=>({default:t.DigitalTwin3D}))),Q1=k.lazy(()=>no(()=>import("./ModelShowcase-B640pfR1.js"),__vite__mapDeps([2,1]))),X1=k.lazy(()=>no(()=>import("./InventoryView-CpLI4oel.js"),[]).then(t=>({default:t.InventoryView}))),J1=k.lazy(()=>no(()=>import("./MonitoringAuditView-PZJhF9yV.js"),[]).then(t=>({default:t.MonitoringAuditView}))),Z1=k.lazy(()=>no(()=>import("./SettingsView-D7Atm2YQ.js"),[]).then(t=>({default:t.SettingsView}))),ev=k.lazy(()=>no(()=>import("./NetworkOverviewView-DmkdpBki.js"),[]).then(t=>({default:t.NetworkOverviewView}))),tv=k.lazy(()=>no(()=>import("./MessagesInboxView-BZmMM_zN.js"),[])),nv={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function em(t){return String(t||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function rv(t){const o=em(t).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const ov=E.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,sv=E.header`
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
`,iv=E.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,$o=E.button`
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
`,av=E.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:t})=>t?"hidden":"auto"};
  background: ${({theme:t})=>t.colors.bgCanvas};
`,lv=E.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,cv=E.div`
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
`,nh=E.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:t})=>t||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,uv=E.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;E.div`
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
`;const dv=E.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`;E.button`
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
`;const pa=E.button`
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
`,fv=E.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,Ts=E.span`
  width: 1px;
  height: 20px;
  background: ${({theme:t})=>t.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,pv=E.div`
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
`,hv=E.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,mv=E.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,gv=E.div`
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
`,xv=E.button`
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
`,yv=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Uc=E.button`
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
`,vv=E.div`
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
`,Wn=E.button`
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
`,bv=E.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,wv=E.button`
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
`,Sv=E.aside`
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
`,Hc=E.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Vc=E.div`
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
`,kv=E.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,ha=E.div`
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
`,Wc=E.button`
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
`,As=E.button`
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
`,jv=E.div`
  display: flex;
  flex-direction: column;
`,Ev=E.div`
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
`,Cv=E.button`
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
`,rh=E.p`
  font-size: 0.76rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  line-height: 1.45;
`,Nv=E.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,_v=E.button`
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
`,Iv=E.footer`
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
`,$v=E.div`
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
`,Tv=E.button`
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
`,Av=E.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Rv=E.div`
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
`,Lv=E.button`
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
`,Pv=E.button`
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
`,pu=E.div`
  position: fixed;
  inset: 0;
  background: ${({theme:t})=>t.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,oh=86400;function Gc(t,o){if(!t)return{isInactive24h:!1,mode:null,seconds:0};const a=t.health_status==="OFFLINE",c=t.last_seen_at?Math.max(0,Math.floor((o-new Date(t.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(t.idle_seconds||0)));return a&&c>=oh?{isInactive24h:!0,mode:"OFFLINE",seconds:c}:!a&&d>=oh?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:a?c:d}}function To(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return`${o}s`;const a=Math.floor(o/60);if(a<60)return`${a}m`;const c=Math.floor(a/60);return c<24?`${c}h ${a%60}m`:`${Math.floor(c/24)}d ${c%24}h`}const hu="rmm.authToken";function sh(){try{return window.sessionStorage.getItem(hu)||null}catch{return null}}function qc(t){try{t?window.sessionStorage.setItem(hu,t):window.sessionStorage.removeItem(hu)}catch{}}function Mv(){const t=k.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return t?s.jsxs(ba,{theme:ae,children:[s.jsx(wa,{}),s.jsx(k.Suspense,{fallback:s.jsx(pu,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(Q1,{angle:t.angle})})]}):s.jsx(Ov,{})}function Ov(){var Or,ln,Zs;const[t,o]=k.useState({token:null,user:null,checking:!0}),[a,c]=k.useState(""),[d,p]=k.useState({open:!1,busy:!1,resultMsg:""}),[g,b]=k.useState([]),[x,A]=k.useState(1),[$,R]=k.useState([]),[L,M]=k.useState("MAP"),[ee,K]=k.useState(null),[J,oe]=k.useState(null),[q,se]=k.useState(null),[Ne,$e]=k.useState(null),[Ce,te]=k.useState(null),[Y,He]=k.useState(null),[qe,We]=k.useState(null),[je,xe]=k.useState(null),[Se,Re]=k.useState(null),[Te,ve]=k.useState(null),[C,T]=k.useState([]),[z,m]=k.useState([]),[_,ce]=k.useState([]),[H,he]=k.useState(!1),[ie,Z]=k.useState("ISO"),[pe,ke]=k.useState(0),_e=k.useRef(ie);_e.current=ie;const[ft,Zt]=k.useState(()=>{var y;try{const W=window.localStorage.getItem("rmm.twinQuality");return W==="BALANCED"||W==="HIGH"?W:Number(((y=window.navigator)==null?void 0:y.hardwareConcurrency)||8)<=4?"BALANCED":"HIGH"}catch{return"HIGH"}}),[rt,ot]=k.useState("ALL"),[en,pn]=k.useState(null),[ze,Ht]=k.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[V,tn]=k.useState(""),[st,jn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[nn,Ye]=k.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),gt=k.useRef(x),pt=k.useRef(je);k.useEffect(()=>{gt.current=x},[x]),k.useEffect(()=>{pt.current=je},[je]);const[Et,ht]=k.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});k.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Et||"ALL")}catch{}},[Et]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",st?"1":"0")}catch{}},[st]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",ze?"1":"0")}catch{}},[ze]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",nn?"1":"0")}catch{}},[nn]);const[Vt,Lt]=k.useState(Date.now()),[rn,Yn]=k.useState(()=>Date.now()),[hn,Qn]=k.useState({furniture:!0,labels:!0}),[U,Ke]=k.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),xt=k.useCallback((y="")=>{const W=sh();W&&Ue.logout(W),qc(null),o({token:null,user:null,checking:!1}),he(!1),b([]),R([]),M("MAP"),ve(null),T([]),ce([]),c(y)},[]),on=k.useCallback(async()=>{if(t.token)try{await Ue.downloadAgentInstaller(t.token)}catch(y){(y==null?void 0:y.status)===401&&xt("Sua sessão expirou. Faça login novamente.")}},[t.token,xt]),Mr=k.useCallback(async(y,W)=>{const I=await Ue.login(y,W);return qc(I.token),c(""),o({token:I.token,user:I.user,checking:!1}),I},[]);k.useEffect(()=>{const y=sh();if(!y){o({token:null,user:null,checking:!1});return}Ue.getMe(y).then(W=>{o({token:y,user:W.user,checking:!1})}).catch(()=>{qc(null),o({token:null,user:null,checking:!1})})},[]);const On=((Or=t.user)==null?void 0:Or.role)==="ADMIN_N2"||((ln=t.user)==null?void 0:ln.role)==="TECH_N1",Wt=(y,W=null)=>{Ke({isOpen:!0,mode:y,targetSector:W})},zn=()=>{Ke(y=>({...y,isOpen:!1}))};k.useEffect(()=>{const y=setInterval(()=>Lt(Date.now()),1e3),W=setInterval(()=>Yn(Date.now()),3e4);return()=>{clearInterval(y),clearInterval(W)}},[]);const Fn=y=>{Qn(W=>({...W,[y]:!W[y]}))},Je=k.useCallback(async(y,W,I)=>{var O;try{const[re,Ie,ye,Cn]=await Promise.all([Ue.getUnits(y),Ue.getMachines(y),Ue.getTaskCatalog(y),Ue.getAlerts(y)]),Nt=Ie.machines||[],Nn=Nt.filter(Dn=>Number(Dn.unit_id)===Number(W));b(re.units||[]),R(Nt),m(ye.tasks||[]),ce(Cn.alerts||[]);const Zn=I&&Nn.some(Dn=>Dn.id===Number(I))?I:((O=Nn[0])==null?void 0:O.id)||null;if(Zn){const[Dn,zr]=await Promise.all([Ue.getMachineDiagnostics(y,Zn),Ue.getMachineMessages(y,Zn).catch(()=>({messages:[]}))]);ve(Dn),T(zr.messages||[])}else ve(null),T([])}catch(re){if((re==null?void 0:re.status)===401){xt("Sua sessão expirou. Faça login novamente.");return}throw re}},[xt]);k.useEffect(()=>{t.token&&Ue.getAgentVersionInfo().then(y=>K(y)).catch(()=>{})},[t.token]),k.useEffect(()=>{if(!t.token)return;const y=t.token,W=qx(y,{onConnect:()=>he(!0),onDisconnect:()=>he(!1),onMachineUpdated:I=>{const O=Number(gt.current),re=Number(I.unit_id),Ie=O>0&&re===O;R(ye=>ye.some(Nt=>Nt.id===I.id)?ye.map(Nt=>Nt.id===I.id?I:Nt):[...ye,I]),ve(ye=>!ye||!ye.machine?ye:ye.machine.id===I.id?Ie?{...ye,machine:I}:null:ye),Ue.getUnits(y).then(ye=>b(ye.units||[])).catch(()=>{})},onMachineDeleted:({id:I})=>{R(O=>O.filter(re=>re.id!==Number(I))),ve(O=>{var re;return((re=O==null?void 0:O.machine)==null?void 0:re.id)===Number(I)?null:O}),Ue.getUnits(y).then(O=>b(O.units||[])).catch(()=>{})},onAlertTriggered:I=>{ce(O=>[I,...O.filter(re=>re.id!==I.id).slice(0,99)])},onTaskUpdated:I=>{I&&We({event:I,nonce:Date.now()});const O=pt.current;I&&I.machine_id&&ve(re=>{var Nt;if(!re||Number((Nt=re.machine)==null?void 0:Nt.id)!==Number(I.machine_id))return re;const Ie=re.tasks||[],Cn=Ie.some(Nn=>Nn.task_id===I.task_id)?Ie.map(Nn=>Nn.task_id===I.task_id?I:Nn):[I,...Ie];return{...re,tasks:Cn}}),I!=null&&I.machine_id&&Number(I.machine_id)===Number(O)&&Ue.getMachineDiagnostics(y,I.machine_id).then(re=>{Number(pt.current)===Number(I.machine_id)&&ve(re)}).catch(()=>{})},onAgentMessage:I=>{if(!I||!I.machine_id)return;const O=Number(I.machine_id);$e({event:I,nonce:Date.now()}),R(Ie=>Ie.map(ye=>Number(ye.id)!==O?ye:I.direction==="CLIENT_TO_SERVER"?{...ye,pending_messages_count:Math.max(0,Number(ye.pending_messages_count||0))+1,last_client_message_at:I.created_at||new Date().toISOString(),last_client_message_id:I.id||ye.last_client_message_id||null}:I.direction==="SERVER_TO_CLIENT"?{...ye,pending_messages_count:0}:ye)),Ue.getUnits(y).then(Ie=>b(Ie.units||[])).catch(()=>{});const re=Number(pt.current);!re||O!==re||T(Ie=>I.id!==void 0&&Ie.some(ye=>ye.id===I.id)?Ie:[...Ie,I])},onAgentMessagesAck:I=>{if(!I||!I.machine_id)return;const O=Number(I.machine_id);te({event:I,nonce:Date.now()}),R(re=>re.map(Ie=>Number(Ie.id)===O?{...Ie,pending_messages_count:0}:Ie)),Ue.getUnits(y).then(re=>b(re.units||[])).catch(()=>{})},onAgentMessagesDelivered:I=>{if(!I||!I.machine_id)return;const O=Number(I.machine_id);if(He({event:I,nonce:Date.now()}),Number(pt.current)===O&&Array.isArray(I.message_ids)){const re=new Set(I.message_ids.map(Ie=>Number(Ie)));T(Ie=>Ie.map(ye=>re.has(Number(ye.id))?{...ye,delivered_to_agent:1}:ye))}},onUnitsUpdated:I=>{Array.isArray(I==null?void 0:I.units)&&b(I.units)},onAuditCreated:I=>{I&&I.id&&oe(I)}});return()=>{W.close()}},[t.token]),k.useEffect(()=>{if(!t.token)return;Je(t.token,x,je).catch(()=>{});const y=setInterval(()=>{Je(t.token,x,je).catch(()=>{})},12e3);return()=>clearInterval(y)},[t.token,x,je,Je]),k.useEffect(()=>{g.length>0&&!g.some(y=>y.id===Number(x))&&(A(g[0].id),Re(null),xe(null),ve(null))},[g,x]);const Ct=k.useMemo(()=>$.filter(y=>Number(y.unit_id)===Number(x)),[$,x]),Fe=g.find(y=>y.id===Number(x))||g[0],sn=Ct.find(y=>y.id===Number(je))||Ct[0]||null,Xn=k.useMemo(()=>((Fe==null?void 0:Fe.sectors)||[]).find(y=>y.id===Number(Se))||null,[Fe,Se]),dr=k.useMemo(()=>{const y=_.filter(I=>I.status!=="RESOLVED").length,W=$.filter(I=>Gc(I,Vt).isInactive24h?!_.some(re=>Number(re.machine_id)===Number(I.id)&&re.metric_name==="INACTIVITY_24H"&&re.status!=="RESOLVED"):!1).length;return y+W},[_,$,Vt]),P=k.useMemo(()=>$.reduce((y,W)=>y+Math.max(0,Number(W.pending_messages_count||0)),0),[$]);k.useEffect(()=>{document.title=P>0?`(${P}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[P]);const X=rn,Q=k.useMemo(()=>b1(Ct,X),[Ct,X]),Pe=k.useMemo(()=>{let y=Ct;if(rt!=="ALL"&&(y=y.filter(I=>v1(I,rt,X))),!V.trim())return y;const W=V.toLowerCase();return y.filter(I=>String(I.hostname||"").toLowerCase().includes(W)||String(I.ip_address||"").toLowerCase().includes(W)||String(I.sector_name||"").toLowerCase().includes(W))},[Ct,rt,X,V]),Qe=g.reduce((y,W)=>{var I,O,re,Ie,ye;return{total:y.total+(((I=W.summary)==null?void 0:I.total)||0),NORMAL:y.NORMAL+(((O=W.summary)==null?void 0:O.NORMAL)||0),WARNING:y.WARNING+(((re=W.summary)==null?void 0:re.WARNING)||0),CRITICAL:y.CRITICAL+(((Ie=W.summary)==null?void 0:Ie.CRITICAL)||0),OFFLINE:y.OFFLINE+(((ye=W.summary)==null?void 0:ye.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function wt(y){const W=await Ue.dispatchAuthorizedTask(t.token,y);return await Je(t.token,x,y.machineId),W}async function Pt(y,W){return(await Ue.getApprovedPrinters(t.token,y,W)).printers||[]}async function Dt(y){const W=await Ue.refreshMachineTelemetryNow(t.token,y);return await Je(t.token,x,y),W}async function En(y){const W=await Ue.updateMachineAgent(t.token,y);return await Je(t.token,x,y),W}async function Ze(){p(y=>({...y,busy:!0,resultMsg:""}));try{const y=await Ue.updateAllAgents(t.token);await Je(t.token,x,je),p({open:!0,busy:!1,resultMsg:y.message||"Ordem de atualização enviada para todas as máquinas."})}catch(y){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${y.message}`})}}async function Jn(y,W){const I=await Ue.sendMachineMessage(t.token,y,W);return await Je(t.token,x,y),I}async function an(y,{unitId:W,sectorId:I}){const O=await Ue.updateMachineLocation(t.token,y,{unitId:W,sectorId:I}),re=L==="MAP"?Number(W):x;return L==="MAP"&&A(Number(W)),await Je(t.token,re,y),O}async function fr(y,W){const I=await Ue.revokeMachine(t.token,y,W,W?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Je(t.token,x,je),I}function mn(y){y&&(y.unit_id&&A(Number(y.unit_id)),xe(Number(y.id)),Re(null),Z("FOCUS"),M("MAP"))}function Fa(y){y&&(A(Number(y.id)),ht(Oo(y)),xe(null),Re(null),ot("ALL"),ve(null),Z("ISO"),M("MAP"))}function qs(y,W){!y||!W||(A(Number(y.id)),ht(Oo(y)),xe(Number(W.id)),se({machineId:Number(W.id),nonce:Date.now()}),M("MESSAGES"))}const Ks=k.useCallback(y=>{y&&(xe(y.id),_e.current!=="FIRST_PERSON"&&(Re(null),Z("FOCUS")))},[]),Ys=k.useCallback(y=>{y&&(xe(y.id),_e.current!=="FIRST_PERSON"&&(Re(null),Z("FOCUS")),pn({tab:"CHAT",nonce:Date.now()}))},[]),Qs=k.useCallback(y=>{y&&(Re(Number(y.id)),Z("SECTOR"))},[]),Vo=k.useCallback(y=>{y!=null&&y.id&&Re(Number(y.id)),ke(W=>W+1),Z("FIRST_PERSON")},[]),ro=k.useCallback(()=>{Re(null),Z("ISO")},[]);k.useEffect(()=>{if(L!=="MAP"||ie!=="FIRST_PERSON")return;const y=W=>{var O;if(W.key!=="Escape")return;const I=(((O=document.activeElement)==null?void 0:O.tagName)||"").toUpperCase();I==="INPUT"||I==="TEXTAREA"||I==="SELECT"||U.open||d.open||(W.preventDefault(),ro())};return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[L,ie,U.open,d.open,ro]);async function at(y){await Ue.deleteMachine(t.token,y),xe(null),await Je(t.token,x,null)}async function Da(y){var O;const W=await Ue.createUnit(t.token,y);Array.isArray(W.units)&&b(W.units);const I=((O=W.unit)==null?void 0:O.id)||x;if(W.unit&&Et!=="ALL"){const re=Oo(W.unit);re!==Et&&ht(re)}return A(I),xe(null),Re(null),ve(null),Z("ISO"),await Je(t.token,I,null),W}async function Wo(y,W){const I=await Ue.updateUnit(t.token,y,W);return Array.isArray(I.units)&&b(I.units),await Je(t.token,x,je),I}async function Xs(y,W){var Ie;const I=await Ue.deleteUnit(t.token,y,W),O=Array.isArray(I.units)?I.units:[];b(O);const re=I.target_unit_id||((Ie=O[0])==null?void 0:Ie.id)||1;return A(re),xe(null),Re(null),ve(null),Z("ISO"),await Je(t.token,re,null),I}async function oo(y,W){var O;const I=await Ue.createSector(t.token,y,W);return Array.isArray(I.units)&&b(I.units),(O=I.sector)!=null&&O.id&&(Re(I.sector.id),Z("SECTOR")),await Je(t.token,x,je),I}async function Ba(y,W){const I=await Ue.updateSector(t.token,y,W);return Array.isArray(I.units)&&b(I.units),await Je(t.token,x,je),I}async function Js(y,W){const I=await Ue.deleteSector(t.token,y,W);return Array.isArray(I.units)&&b(I.units),Number(Se)===Number(y)&&(Re(null),Z("ISO")),await Je(t.token,x,je),I}return t.checking?s.jsxs(ba,{theme:ae,children:[s.jsx(wa,{}),s.jsx(pu,{children:"Validando sessão Pulso RMM..."})]}):!t.token||!t.user?s.jsxs(ba,{theme:ae,children:[s.jsx(wa,{}),s.jsx(Ry,{onAuthenticated:Mr,sessionNotice:a})]}):s.jsxs(ba,{theme:ae,children:[s.jsx(wa,{}),L==="MAP"&&s.jsx(k.Suspense,{fallback:s.jsx(pu,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(Y1,{activeUnit:Fe,machines:Ct,selectedMachine:sn,selectedSector:Xn,activeFilter:rt,nowTimestamp:X,cameraMode:ie,fpEntryNonce:pe,qualityMode:ft,sceneLayers:hn,onUserOrbit:()=>{ie!=="FREE"&&ie!=="FIRST_PERSON"&&Z("FREE")},onSelectMachine:Ks,onOpenMachineChat:Ys,onSelectSector:Qs,onEnterSector:Vo,onExitToOverview:ro})}),s.jsxs(ov,{children:[s.jsxs(sv,{children:[s.jsxs(cv,{children:[s.jsx(au,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(nh,{$color:H?ae.colors.status.NORMAL:ae.colors.status.WARNING}),s.jsx("span",{children:H?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(iv,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs($o,{type:"button",$active:L==="NETWORK","aria-current":L==="NETWORK"?"page":void 0,onClick:()=>M("NETWORK"),children:[s.jsx(Xh,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs($o,{type:"button",$active:L==="MAP","aria-current":L==="MAP"?"page":void 0,onClick:()=>M("MAP"),children:[s.jsx(ly,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs($o,{type:"button",$active:L==="MESSAGES","aria-current":L==="MESSAGES"?"page":void 0,onClick:()=>M("MESSAGES"),"data-testid":"nav-messages-tab",children:[s.jsx(zs,{size:13}),s.jsx("span",{children:"Mensagens"}),P>0&&s.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:P})]}),s.jsxs($o,{type:"button",$active:L==="INVENTORY","aria-current":L==="INVENTORY"?"page":void 0,onClick:()=>M("INVENTORY"),children:[s.jsx(cy,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs($o,{type:"button",$active:L==="MONITORING","aria-current":L==="MONITORING"?"page":void 0,onClick:()=>M("MONITORING"),children:[s.jsx(uy,{size:13}),s.jsx("span",{children:"Monitoramento"}),dr>0&&s.jsx("span",{className:"m-badge",children:dr})]}),s.jsxs($o,{type:"button",$active:L==="SETTINGS","aria-current":L==="SETTINGS"?"page":void 0,onClick:()=>M("SETTINGS"),children:[s.jsx(dy,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),L==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(uv,{"aria-label":"Unidades de Saúde",children:[s.jsx(P1,{units:g,selectedUnitId:x,neighborhoodFilter:Et,onNeighborhoodFilterChange:ht,onSelectUnit:y=>{A(y),xe(null),Re(null),ot("ALL"),ve(null),Z("ISO")}}),On&&s.jsxs(dv,{children:[s.jsx(pa,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Wt("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(Ip,{size:14})}),Fe&&s.jsx(pa,{type:"button",$iconOnly:!0,onClick:()=>Wt("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx($p,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(fv,{children:[s.jsxs(pa,{type:"button",onClick:on,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(Kx,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Zs=t.user)==null?void 0:Zs.role)==="ADMIN_N2"&&s.jsxs(pa,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(Yh,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(pv,{title:t.user.email,children:[s.jsx("span",{className:"u-avatar",children:rv(t.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:em(t.user.name)}),s.jsx("span",{className:"u-role",children:nv[t.user.role]||t.user.role})]}),s.jsx(As,{type:"button",$danger:!0,onClick:()=>xt(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(Yx,{size:14})})]})]})]}),L==="MAP"?s.jsxs(hv,{children:[s.jsxs(mv,{children:[s.jsx(vv,{children:ze?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:ae.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ae.colors.textSecondary,padding:"0 8px"},children:`3D · ${ie}`}),s.jsxs(Wn,{type:"button",onClick:()=>Ht(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(Na,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(Wn,{type:"button",$active:ie==="ISO",onClick:()=>{Re(null),Z("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx(Wn,{type:"button",$active:ie==="TOP",onClick:()=>Z("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs(Wn,{type:"button",$active:ie==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(ie==="FIRST_PERSON")ro();else{const y=Xn||((Fe==null?void 0:Fe.sectors)||[]).find(W=>Number(W.id)===Number(sn==null?void 0:sn.sector_id))||((Fe==null?void 0:Fe.sectors)||[])[0]||null;Vo(y)}},title:ie==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(Rp,{size:13}),s.jsx("span",{children:ie==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx(Wn,{type:"button",$active:ie==="FOCUS",onClick:()=>Z("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx(Wn,{type:"button",$active:ie==="ORBIT",onClick:()=>Z(y=>y==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),s.jsx(Ts,{"aria-hidden":"true"}),s.jsxs(Wn,{type:"button",$active:hn.furniture,onClick:()=>Fn("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(Zx,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(Wn,{type:"button",$active:hn.labels,onClick:()=>Fn("labels"),title:"Alternar rótulos das estações",children:[s.jsx(ey,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs(Wn,{type:"button",$active:ft==="HIGH",onClick:()=>{Zt(y=>{const W=y==="HIGH"?"BALANCED":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",W)}catch{}return W})},title:"Alternar qualidade gráfica entre Realista (sombras 2K) e Equilibrado (GPUs integradas)",children:[s.jsx(Jh,{size:13}),s.jsx("span",{children:ft==="HIGH"?"Realista":"Equilibrado"})]}),s.jsx(Ts,{"aria-hidden":"true"}),s.jsx(Wn,{type:"button",onClick:()=>Ht(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(Na,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!ze||rt!=="ALL")&&s.jsxs(gv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[y1.filter(y=>y.id!=="IDLE"||Q.supportsIdleCount>0||Q.idle>0).map(y=>{const W={ALL:Q.total,ONLINE:Q.online,WARNING:Q.warning,CRITICAL:Q.critical,OFFLINE:Q.offline,OFFLINE_24H:Q.offline24h,IDLE:Q.idle,MESSAGES:Q.withMessages},I={ALL:{dot:ae.colors.textSecondary,tone:ae.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:ut.NORMAL.accent,tone:ut.NORMAL.text,bg:ut.NORMAL.pillBg},WARNING:{dot:ut.WARNING.accent,tone:ut.WARNING.text,bg:ut.WARNING.pillBg},CRITICAL:{dot:ut.CRITICAL.accent,tone:ut.CRITICAL.text,bg:ut.CRITICAL.pillBg},OFFLINE:{dot:ut.OFFLINE.accent,tone:ut.OFFLINE.text,bg:ut.OFFLINE.pillBg},OFFLINE_24H:{dot:ut.OFFLINE_24H.accent,tone:ut.OFFLINE_24H.text,bg:ut.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Fs,tone:Fs,bg:"rgba(15, 118, 110, 0.12)"}},O=I[y.id]||I.ALL,re=W[y.id]??0,Ie=rt===y.id;return s.jsxs(xv,{type:"button","data-map-filter":y.id,$active:Ie,$zero:re===0&&y.id!=="ALL",$dot:O.dot,$tone:O.tone,$activeBg:O.bg,"aria-pressed":Ie,onClick:()=>ot(ye=>ye===y.id&&y.id!=="ALL"?"ALL":y.id),children:[y.id==="MESSAGES"?s.jsx(zs,{size:11}):y.id==="OFFLINE_24H"?s.jsx(Mo,{size:11}):y.id==="IDLE"?s.jsx(Ap,{size:11}):y.id==="CRITICAL"?s.jsx(fy,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:y.label}),s.jsx("span",{className:"f-cnt",children:re})]},y.id)}),rt!=="ALL"&&s.jsxs(Wc,{type:"button",onClick:()=>ot("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Tp,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(bv,{children:[(()=>{const W=[...Ct.map(O=>({machine:O,info:Gc(O,Vt)})).filter(({info:O})=>O.isInactive24h).filter(({machine:O})=>!_.some(re=>Number(re.machine_id)===Number(O.id)&&re.metric_name==="INACTIVITY_24H"&&re.status!=="RESOLVED")).map(({machine:O,info:re})=>({id:`live-inact-${O.id}`,machine_id:O.id,hostname:O.hostname,unit_name:O.unit_name||(Fe==null?void 0:Fe.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:re.mode==="OFFLINE"?`Sem comunicação há ${To(re.seconds)} (>24h).`:`Ligado sem interação há ${To(re.seconds)} (>24h).`})),..._],I=W.filter(O=>O.status!=="RESOLVED").length;return nn?s.jsxs(wv,{type:"button",onClick:()=>Ye(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(ty,{size:15}),s.jsx("span",{children:"Painel"}),I>0&&s.jsx("span",{className:"alert-pill",children:I})]}):s.jsxs(Sv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(Hc,{children:[s.jsxs(Vc,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${Qe.total} PCs`,children:[Q.total," PCs"]}),s.jsx(As,{type:"button",onClick:()=>Ye(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(Tu,{size:14})})]})]}),s.jsxs(kv,{children:[s.jsxs(ha,{$color:ae.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:Q.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(ha,{$color:ae.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:Q.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(ha,{$color:ae.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:Q.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(ha,{$color:ae.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:Q.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Q.offline24h>0||Q.totalPendingMessages>0||Q.idle>0)&&s.jsxs(yv,{children:[Q.offline24h>0&&s.jsxs(Uc,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>ot(O=>O==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(Mo,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:Q.offline24h})]})]}),Q.totalPendingMessages>0&&s.jsxs(Uc,{type:"button",$color:Fs,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>ot(O=>O==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(zs,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:Q.totalPendingMessages})]})]}),Q.idle>0&&s.jsxs(Uc,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>ot(O=>O==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(Ap,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:Q.idle})]})]})]})]}),s.jsxs(Hc,{children:[s.jsxs(Vc,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",((Fe==null?void 0:Fe.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[Se&&s.jsxs(Wc,{type:"button",onClick:()=>{Re(null),Z("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Tp,{size:12}),s.jsx("span",{children:"Geral"})]}),On&&Fe&&s.jsxs(Wc,{type:"button",onClick:()=>Wt("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(Ip,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),((Fe==null?void 0:Fe.sectors)||[]).length===0?s.jsxs(rh,{children:["Nenhum setor cadastrado."," ",On&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(jv,{children:((Fe==null?void 0:Fe.sectors)||[]).map(O=>{const re=Ct.filter(ye=>Number(ye.sector_id)===Number(O.id)),Ie=Se===O.id;return s.jsxs(Ev,{$selected:Ie,onClick:()=>{Ie?(Re(null),Z("ISO")):(Re(O.id),Z("SECTOR"))},title:`Filtrar e aproximar no setor ${de(O.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:de(O.name)}),s.jsx("div",{className:"s-code",children:O.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:re.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(As,{type:"button",title:`Entrar em ${de(O.name)} (1ª pessoa)`,"aria-label":`Entrar em ${de(O.name)} em primeira pessoa`,onClick:ye=>{ye.stopPropagation(),Vo(O)},children:s.jsx(Rp,{size:13})}),On&&s.jsxs(s.Fragment,{children:[s.jsx(As,{type:"button",title:`Editar setor ${de(O.name)}`,"aria-label":`Editar setor ${de(O.name)}`,onClick:ye=>{ye.stopPropagation(),Wt("EDIT_SECTOR",O)},children:s.jsx($p,{size:13})}),s.jsx(As,{type:"button",$danger:!0,title:`Excluir setor ${de(O.name)}`,"aria-label":`Excluir setor ${de(O.name)}`,onClick:ye=>{ye.stopPropagation(),Wt("DELETE_SECTOR",O)},children:s.jsx(lu,{size:13})})]})]})]})]},O.id)})})]}),s.jsxs(Hc,{children:[s.jsxs(Vc,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[I," ",I===1?"ativo":"ativos"]})]}),W.length===0?s.jsx(rh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):W.slice(0,5).map(O=>s.jsxs(Cv,{type:"button",$severity:O.severity,$clickable:!!O.machine_id,onClick:()=>{O.machine_id&&(xe(Number(O.machine_id)),Z("FOCUS"))},title:O.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:de(O.hostname||`PC #${O.machine_id}`)}),s.jsx("span",{className:"a-tag",children:O.metric_name==="INACTIVITY_24H"&&O.status!=="RESOLVED"?"Inativo >24h":O.status||O.severity})]}),s.jsx("div",{className:"a-msg",children:de(O.message)}),s.jsxs("div",{className:"a-meta",children:[de(O.unit_name||""),O.external_ticket_id?` · #${O.external_ticket_id}`:""]})]},O.id||O.incident_key))]})]})})(),s.jsx(g1,{diagnostics:Te,units:g,chatMessages:C,taskCatalog:z,currentUser:t.user||{name:"Operador",role:"VIEWER"},requestedTab:en,onDispatchTask:wt,onLoadPrinters:Pt,onRefreshTelemetryNow:Dt,onUpdateMachineAgent:En,onSendMessage:Jn,onUpdateLocation:an,onDeleteMachine:at,onFocusCamera:()=>Z("FOCUS")})]}),s.jsxs(Nv,{children:[s.jsxs(_v,{type:"button",$collapsed:st,onClick:()=>jn(y=>!y),"aria-expanded":!st,"aria-controls":"rmm-bottom-dock","aria-label":st?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(Na,{size:13})}),s.jsx("span",{children:st?`${Ct.length} ${Ct.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(Iv,{id:"rmm-bottom-dock",$collapsed:st,"aria-hidden":st,children:[s.jsxs($v,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:de((Fe==null?void 0:Fe.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[Pe.length," de ",Ct.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(Qh,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:V,onChange:y=>tn(y.target.value)})]})]}),Pe.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:ae.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:on,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ae.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Pe.map(y=>{const W=ae.colors.status[y.health_status]||ae.colors.status.NORMAL,I=(sn==null?void 0:sn.id)===y.id,O=Math.min(100,Math.max(0,Number(y.cpu_usage_pct||0))),re=Math.min(100,Math.max(0,Number(y.ram_usage_pct||0))),Ie=Math.min(100,Math.max(0,Number(y.disk_usage_pct||0))),ye=Math.max(0,Math.floor(Number(y.idle_seconds||0))),Cn=Eu(y.agent_version,"2.3.0"),Nt=Gc(y,Vt),Nn=y.last_seen_at?Math.max(0,Math.floor((Vt-new Date(y.last_seen_at).getTime())/1e3)):0,Zn=Nt.isInactive24h?`Inativo >24h (${To(Nt.seconds)})`:y.health_status==="OFFLINE"?`Desligado há ${To(Nn)}`:Cn?`Ativo (${y.agent_version||"2.2.0"})`:ye<180?`Em uso (${To(ye)})`:`Ocioso há ${To(ye)}`,Dn=Nt.isInactive24h?ae.colors.status.CRITICAL:y.health_status==="OFFLINE"?ae.colors.status.OFFLINE:ye<180?ae.colors.status.NORMAL:ae.colors.status.WARNING,zr=y.health_status==="NORMAL"?"Online":y.health_status==="WARNING"?"Atenção":y.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(Tv,{type:"button",$selected:I,$inact:Nt.isInactive24h,$prnOk:!!y.spooler_running,onClick:()=>{xe(y.id),Z("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(nh,{$color:W}),y.sector_code]}),s.jsx("span",{children:zr})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:y.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(y.pending_messages_count||0)>0&&s.jsxs("span",{title:`${y.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Fs,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(zs,{size:10}),y.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:y.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(Po,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",O.toFixed(0),"% · RAM ",re.toFixed(0),"% · ",y.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:Dn},children:[Nt.isInactive24h&&s.jsx(Ta,{size:12}),s.jsx("span",{children:Zn})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${O.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${O}%`,background:ae.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${re.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${re}%`,background:ae.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${Ie.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${Ie}%`,background:ae.colors.status.OFFLINE}})})]})]},y.id)})]})]})]}):s.jsx(av,{$lockScroll:L==="MESSAGES",children:s.jsxs(k.Suspense,{fallback:s.jsx(lv,{children:"Carregando módulo..."}),children:[L==="NETWORK"&&s.jsx(ev,{units:g,allMachines:$,nowTimestamp:Vt,socketConnected:H,onOpenUnitInMap:Fa,onOpenMachineChatInMap:qs,onRefreshFleet:()=>Je(t.token,x,je)}),L==="MESSAGES"&&s.jsx(tv,{token:t.token,currentUser:t.user,units:g,allMachines:$,alerts:_,nowTimestamp:Vt,targetMachineRequest:q,latestMessageEvent:Ne,latestAckEvent:Ce,latestDeliveredEvent:Y,latestTaskEvent:qe,onOpenMachineInMap:mn,onRefreshUnits:()=>Ue.getUnits(t.token).then(y=>b(y.units||[])).catch(()=>{})}),L==="INVENTORY"&&s.jsx(X1,{token:t.token,units:g,allMachines:$,currentUser:t.user,latestAgentVersion:(ee==null?void 0:ee.latest_version)||"2.7.0-native-exe",onOpenMachineInMap:mn,onUpdateLocation:an,onRevokeMachine:fr,onRefreshFleet:()=>Je(t.token,x,je)}),L==="MONITORING"&&s.jsx(J1,{token:t.token,units:g,allMachines:$,alerts:_,currentUser:t.user,latestAuditEvent:J,onOpenMachineInMap:mn,onRefreshFleet:()=>Je(t.token,x,je)}),L==="SETTINGS"&&s.jsx(Z1,{token:t.token,currentUser:t.user,allMachines:$,agentInfo:ee,onDownloadAgent:on,onRevokeMachine:fr})]})})]}),s.jsx(K1,{isOpen:U.isOpen,initialMode:U.mode,units:g,activeUnit:Fe,targetSector:U.targetSector,machines:Ct,onClose:zn,onCreateUnit:Da,onUpdateUnit:Wo,onDeleteUnit:Xs,onCreateSector:oo,onUpdateSector:Ba,onDeleteSector:Js}),d.open&&s.jsx(Av,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(Rv,{onClick:y=>y.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[Qe.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(Pv,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(Lv,{type:"button",disabled:d.busy,onClick:Ze,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Hg.createRoot(document.getElementById("root")).render(s.jsx(Rt.StrictMode,{children:s.jsx(Mv,{})}));export{Vv as $,Qh as A,Gn as B,ra as C,du as D,$p as E,oy as F,Dv as G,Os as H,Ap as I,Ue as J,fa as K,Fv as L,Fs as M,Ro as N,zv as O,ry as P,ny as Q,Rt as R,Xv as S,Ip as T,lu as U,b1 as V,au as W,ut as X,Gv as Y,Tu as Z,Wv as _,Zv as a,cu as a0,Hv as a1,qv as a2,Kv as a3,Yv as a4,ae as a5,ly as a6,Qv as a7,py as a8,Jx as a9,Dc as aa,Xh as ab,Po as ac,iy as ad,Jh as ae,zs as b,Jv as c,Zh as d,fy as e,de as f,E as g,Ta as h,Mo as i,s as j,fu as k,Uv as l,Rp as m,Tp as n,v1 as o,Hg as p,mu as q,k as r,Lg as s,Oo as t,eo as u,Eu as v,uu as w,Kx as x,Bv as y,Zx as z};
