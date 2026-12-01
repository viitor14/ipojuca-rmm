const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-CyzLZZcq.js","assets/Gltf-D0eCX_cT.js","assets/ModelShowcase-_o-nJhJX.js"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))a(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&a(m)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function a(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function P0(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var xc={exports:{}},ws={},yc={exports:{}},Me={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rp;function F0(){if(rp)return Me;rp=1;var t=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),N=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),T=Symbol.iterator;function R(v){return v===null||typeof v!="object"?null:(v=T&&v[T]||v["@@iterator"],typeof v=="function"?v:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Z=Object.assign,ee={};function ie(v,I,we){this.props=v,this.context=I,this.refs=ee,this.updater=we||D}ie.prototype.isReactComponent={},ie.prototype.setState=function(v,I){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,I,"setState")},ie.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function X(){}X.prototype=ie.prototype;function P(v,I,we){this.props=v,this.context=I,this.refs=ee,this.updater=we||D}var te=P.prototype=new X;te.constructor=P,Z(te,ie.prototype),te.isPureReactComponent=!0;var Ne=Array.isArray,be=Object.prototype.hasOwnProperty,Te={current:null},G={key:!0,ref:!0,__self:!0,__source:!0};function Q(v,I,we){var B,xe={},ve=null,Se=null;if(I!=null)for(B in I.ref!==void 0&&(Se=I.ref),I.key!==void 0&&(ve=""+I.key),I)be.call(I,B)&&!G.hasOwnProperty(B)&&(xe[B]=I[B]);var Y=arguments.length-2;if(Y===1)xe.children=we;else if(1<Y){for(var je=Array(Y),Re=0;Re<Y;Re++)je[Re]=arguments[Re+2];xe.children=je}if(v&&v.defaultProps)for(B in Y=v.defaultProps,Y)xe[B]===void 0&&(xe[B]=Y[B]);return{$$typeof:t,type:v,key:ve,ref:Se,props:xe,_owner:Te.current}}function Fe(v,I){return{$$typeof:t,type:v.type,key:I,ref:v.ref,props:v.props,_owner:v._owner}}function oe(v){return typeof v=="object"&&v!==null&&v.$$typeof===t}function me(v){var I={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(we){return I[we]})}var K=/\/+/g;function ue(v,I){return typeof v=="object"&&v!==null&&v.key!=null?me(""+v.key):I.toString(36)}function ge(v,I,we,B,xe){var ve=typeof v;(ve==="undefined"||ve==="boolean")&&(v=null);var Se=!1;if(v===null)Se=!0;else switch(ve){case"string":case"number":Se=!0;break;case"object":switch(v.$$typeof){case t:case o:Se=!0}}if(Se)return Se=v,xe=xe(Se),v=B===""?"."+ue(Se,0):B,Ne(xe)?(we="",v!=null&&(we=v.replace(K,"$&/")+"/"),ge(xe,I,we,"",function(Re){return Re})):xe!=null&&(oe(xe)&&(xe=Fe(xe,we+(!xe.key||Se&&Se.key===xe.key?"":(""+xe.key).replace(K,"$&/")+"/")+v)),I.push(xe)),1;if(Se=0,B=B===""?".":B+":",Ne(v))for(var Y=0;Y<v.length;Y++){ve=v[Y];var je=B+ue(ve,Y);Se+=ge(ve,I,we,je,xe)}else if(je=R(v),typeof je=="function")for(v=je.call(v),Y=0;!(ve=v.next()).done;)ve=ve.value,je=B+ue(ve,Y++),Se+=ge(ve,I,we,je,xe);else if(ve==="object")throw I=String(v),Error("Objects are not valid as a React child (found: "+(I==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":I)+"). If you meant to render a collection of children, use an array instead.");return Se}function Pe(v,I,we){if(v==null)return v;var B=[],xe=0;return ge(v,B,"","",function(ve){return I.call(we,ve,xe++)}),B}function Ee(v){if(v._status===-1){var I=v._result;I=I(),I.then(function(we){(v._status===0||v._status===-1)&&(v._status=1,v._result=we)},function(we){(v._status===0||v._status===-1)&&(v._status=2,v._result=we)}),v._status===-1&&(v._status=0,v._result=I)}if(v._status===1)return v._result.default;throw v._result}var ae={current:null},z={transition:null},ne={ReactCurrentDispatcher:ae,ReactCurrentBatchConfig:z,ReactCurrentOwner:Te};function $(){throw Error("act(...) is not supported in production builds of React.")}return Me.Children={map:Pe,forEach:function(v,I,we){Pe(v,function(){I.apply(this,arguments)},we)},count:function(v){var I=0;return Pe(v,function(){I++}),I},toArray:function(v){return Pe(v,function(I){return I})||[]},only:function(v){if(!oe(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},Me.Component=ie,Me.Fragment=i,Me.Profiler=d,Me.PureComponent=P,Me.StrictMode=a,Me.Suspense=g,Me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ne,Me.act=$,Me.cloneElement=function(v,I,we){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var B=Z({},v.props),xe=v.key,ve=v.ref,Se=v._owner;if(I!=null){if(I.ref!==void 0&&(ve=I.ref,Se=Te.current),I.key!==void 0&&(xe=""+I.key),v.type&&v.type.defaultProps)var Y=v.type.defaultProps;for(je in I)be.call(I,je)&&!G.hasOwnProperty(je)&&(B[je]=I[je]===void 0&&Y!==void 0?Y[je]:I[je])}var je=arguments.length-2;if(je===1)B.children=we;else if(1<je){Y=Array(je);for(var Re=0;Re<je;Re++)Y[Re]=arguments[Re+2];B.children=Y}return{$$typeof:t,type:v.type,key:xe,ref:ve,props:B,_owner:Se}},Me.createContext=function(v){return v={$$typeof:m,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:p,_context:v},v.Consumer=v},Me.createElement=Q,Me.createFactory=function(v){var I=Q.bind(null,v);return I.type=v,I},Me.createRef=function(){return{current:null}},Me.forwardRef=function(v){return{$$typeof:y,render:v}},Me.isValidElement=oe,Me.lazy=function(v){return{$$typeof:_,_payload:{_status:-1,_result:v},_init:Ee}},Me.memo=function(v,I){return{$$typeof:N,type:v,compare:I===void 0?null:I}},Me.startTransition=function(v){var I=z.transition;z.transition={};try{v()}finally{z.transition=I}},Me.unstable_act=$,Me.useCallback=function(v,I){return ae.current.useCallback(v,I)},Me.useContext=function(v){return ae.current.useContext(v)},Me.useDebugValue=function(){},Me.useDeferredValue=function(v){return ae.current.useDeferredValue(v)},Me.useEffect=function(v,I){return ae.current.useEffect(v,I)},Me.useId=function(){return ae.current.useId()},Me.useImperativeHandle=function(v,I,we){return ae.current.useImperativeHandle(v,I,we)},Me.useInsertionEffect=function(v,I){return ae.current.useInsertionEffect(v,I)},Me.useLayoutEffect=function(v,I){return ae.current.useLayoutEffect(v,I)},Me.useMemo=function(v,I){return ae.current.useMemo(v,I)},Me.useReducer=function(v,I,we){return ae.current.useReducer(v,I,we)},Me.useRef=function(v){return ae.current.useRef(v)},Me.useState=function(v){return ae.current.useState(v)},Me.useSyncExternalStore=function(v,I,we){return ae.current.useSyncExternalStore(v,I,we)},Me.useTransition=function(){return ae.current.useTransition()},Me.version="18.3.1",Me}var op;function hu(){return op||(op=1,yc.exports=F0()),yc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sp;function z0(){if(sp)return ws;sp=1;var t=hu(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(y,g,N){var _,T={},R=null,D=null;N!==void 0&&(R=""+N),g.key!==void 0&&(R=""+g.key),g.ref!==void 0&&(D=g.ref);for(_ in g)a.call(g,_)&&!p.hasOwnProperty(_)&&(T[_]=g[_]);if(y&&y.defaultProps)for(_ in g=y.defaultProps,g)T[_]===void 0&&(T[_]=g[_]);return{$$typeof:o,type:y,key:R,ref:D,props:T,_owner:d.current}}return ws.Fragment=i,ws.jsx=m,ws.jsxs=m,ws}var ip;function D0(){return ip||(ip=1,xc.exports=z0()),xc.exports}var l=D0(),j=hu();const Vt=P0(j);var Gi={},vc={exports:{}},nn={},bc={exports:{}},wc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lp;function B0(){return lp||(lp=1,(function(t){function o(z,ne){var $=z.length;z.push(ne);e:for(;0<$;){var v=$-1>>>1,I=z[v];if(0<d(I,ne))z[v]=ne,z[$]=I,$=v;else break e}}function i(z){return z.length===0?null:z[0]}function a(z){if(z.length===0)return null;var ne=z[0],$=z.pop();if($!==ne){z[0]=$;e:for(var v=0,I=z.length,we=I>>>1;v<we;){var B=2*(v+1)-1,xe=z[B],ve=B+1,Se=z[ve];if(0>d(xe,$))ve<I&&0>d(Se,xe)?(z[v]=Se,z[ve]=$,v=ve):(z[v]=xe,z[B]=$,v=B);else if(ve<I&&0>d(Se,$))z[v]=Se,z[ve]=$,v=ve;else break e}}return ne}function d(z,ne){var $=z.sortIndex-ne.sortIndex;return $!==0?$:z.id-ne.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;t.unstable_now=function(){return p.now()}}else{var m=Date,y=m.now();t.unstable_now=function(){return m.now()-y}}var g=[],N=[],_=1,T=null,R=3,D=!1,Z=!1,ee=!1,ie=typeof setTimeout=="function"?setTimeout:null,X=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function te(z){for(var ne=i(N);ne!==null;){if(ne.callback===null)a(N);else if(ne.startTime<=z)a(N),ne.sortIndex=ne.expirationTime,o(g,ne);else break;ne=i(N)}}function Ne(z){if(ee=!1,te(z),!Z)if(i(g)!==null)Z=!0,Ee(be);else{var ne=i(N);ne!==null&&ae(Ne,ne.startTime-z)}}function be(z,ne){Z=!1,ee&&(ee=!1,X(Q),Q=-1),D=!0;var $=R;try{for(te(ne),T=i(g);T!==null&&(!(T.expirationTime>ne)||z&&!me());){var v=T.callback;if(typeof v=="function"){T.callback=null,R=T.priorityLevel;var I=v(T.expirationTime<=ne);ne=t.unstable_now(),typeof I=="function"?T.callback=I:T===i(g)&&a(g),te(ne)}else a(g);T=i(g)}if(T!==null)var we=!0;else{var B=i(N);B!==null&&ae(Ne,B.startTime-ne),we=!1}return we}finally{T=null,R=$,D=!1}}var Te=!1,G=null,Q=-1,Fe=5,oe=-1;function me(){return!(t.unstable_now()-oe<Fe)}function K(){if(G!==null){var z=t.unstable_now();oe=z;var ne=!0;try{ne=G(!0,z)}finally{ne?ue():(Te=!1,G=null)}}else Te=!1}var ue;if(typeof P=="function")ue=function(){P(K)};else if(typeof MessageChannel<"u"){var ge=new MessageChannel,Pe=ge.port2;ge.port1.onmessage=K,ue=function(){Pe.postMessage(null)}}else ue=function(){ie(K,0)};function Ee(z){G=z,Te||(Te=!0,ue())}function ae(z,ne){Q=ie(function(){z(t.unstable_now())},ne)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_continueExecution=function(){Z||D||(Z=!0,Ee(be))},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Fe=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return R},t.unstable_getFirstCallbackNode=function(){return i(g)},t.unstable_next=function(z){switch(R){case 1:case 2:case 3:var ne=3;break;default:ne=R}var $=R;R=ne;try{return z()}finally{R=$}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(z,ne){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var $=R;R=z;try{return ne()}finally{R=$}},t.unstable_scheduleCallback=function(z,ne,$){var v=t.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?v+$:v):$=v,z){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=$+I,z={id:_++,callback:ne,priorityLevel:z,startTime:$,expirationTime:I,sortIndex:-1},$>v?(z.sortIndex=$,o(N,z),i(g)===null&&z===i(N)&&(ee?(X(Q),Q=-1):ee=!0,ae(Ne,$-v))):(z.sortIndex=I,o(g,z),Z||D||(Z=!0,Ee(be))),z},t.unstable_shouldYield=me,t.unstable_wrapCallback=function(z){var ne=R;return function(){var $=R;R=ne;try{return z.apply(this,arguments)}finally{R=$}}}})(wc)),wc}var ap;function U0(){return ap||(ap=1,bc.exports=B0()),bc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cp;function H0(){if(cp)return nn;cp=1;var t=hu(),o=U0();function i(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var a=new Set,d={};function p(e,n){m(e,n),m(e+"Capture",n)}function m(e,n){for(d[e]=n,e=0;e<n.length;e++)a.add(n[e])}var y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),g=Object.prototype.hasOwnProperty,N=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},T={};function R(e){return g.call(T,e)?!0:g.call(_,e)?!1:N.test(e)?T[e]=!0:(_[e]=!0,!1)}function D(e,n,r,s){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return s?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Z(e,n,r,s){if(n===null||typeof n>"u"||D(e,n,r,s))return!0;if(s)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ee(e,n,r,s,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=s,this.attributeNamespace=c,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var ie={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ie[e]=new ee(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];ie[n]=new ee(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){ie[e]=new ee(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ie[e]=new ee(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ie[e]=new ee(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){ie[e]=new ee(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){ie[e]=new ee(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){ie[e]=new ee(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){ie[e]=new ee(e,5,!1,e.toLowerCase(),null,!1,!1)});var X=/[\-:]([a-z])/g;function P(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(X,P);ie[n]=new ee(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(X,P);ie[n]=new ee(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(X,P);ie[n]=new ee(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){ie[e]=new ee(e,1,!1,e.toLowerCase(),null,!1,!1)}),ie.xlinkHref=new ee("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){ie[e]=new ee(e,1,!1,e.toLowerCase(),null,!0,!0)});function te(e,n,r,s){var c=ie.hasOwnProperty(n)?ie[n]:null;(c!==null?c.type!==0:s||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Z(n,r,c,s)&&(r=null),s||c===null?R(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):c.mustUseProperty?e[c.propertyName]=r===null?c.type===3?!1:"":r:(n=c.attributeName,s=c.attributeNamespace,r===null?e.removeAttribute(n):(c=c.type,r=c===3||c===4&&r===!0?"":""+r,s?e.setAttributeNS(s,n,r):e.setAttribute(n,r))))}var Ne=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,be=Symbol.for("react.element"),Te=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),Fe=Symbol.for("react.profiler"),oe=Symbol.for("react.provider"),me=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),ue=Symbol.for("react.suspense"),ge=Symbol.for("react.suspense_list"),Pe=Symbol.for("react.memo"),Ee=Symbol.for("react.lazy"),ae=Symbol.for("react.offscreen"),z=Symbol.iterator;function ne(e){return e===null||typeof e!="object"?null:(e=z&&e[z]||e["@@iterator"],typeof e=="function"?e:null)}var $=Object.assign,v;function I(e){if(v===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);v=n&&n[1]||""}return`
`+v+e}var we=!1;function B(e,n){if(!e||we)return"";we=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(C){var s=C}Reflect.construct(e,[],n)}else{try{n.call()}catch(C){s=C}e.call(n.prototype)}else{try{throw Error()}catch(C){s=C}e()}}catch(C){if(C&&s&&typeof C.stack=="string"){for(var c=C.stack.split(`
`),u=s.stack.split(`
`),f=c.length-1,h=u.length-1;1<=f&&0<=h&&c[f]!==u[h];)h--;for(;1<=f&&0<=h;f--,h--)if(c[f]!==u[h]){if(f!==1||h!==1)do if(f--,h--,0>h||c[f]!==u[h]){var x=`
`+c[f].replace(" at new "," at ");return e.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",e.displayName)),x}while(1<=f&&0<=h);break}}}finally{we=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?I(e):""}function xe(e){switch(e.tag){case 5:return I(e.type);case 16:return I("Lazy");case 13:return I("Suspense");case 19:return I("SuspenseList");case 0:case 2:case 15:return e=B(e.type,!1),e;case 11:return e=B(e.type.render,!1),e;case 1:return e=B(e.type,!0),e;default:return""}}function ve(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case Te:return"Portal";case Fe:return"Profiler";case Q:return"StrictMode";case ue:return"Suspense";case ge:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case me:return(e.displayName||"Context")+".Consumer";case oe:return(e._context.displayName||"Context")+".Provider";case K:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Pe:return n=e.displayName||null,n!==null?n:ve(e.type)||"Memo";case Ee:n=e._payload,e=e._init;try{return ve(e(n))}catch{}}return null}function Se(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ve(n);case 8:return n===Q?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Y(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function je(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Re(e){var n=je(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),s=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){s=""+f,u.call(this,f)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return s},setValue:function(f){s=""+f},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ut(e){e._valueTracker||(e._valueTracker=Re(e))}function Kt(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),s="";return e&&(s=je(e)?e.checked?"true":"false":e.value),e=s,e!==r?(n.setValue(e),!0):!1}function Nt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ht(e,n){var r=n.checked;return $({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function wn(e,n){var r=n.defaultValue==null?"":n.defaultValue,s=n.checked!=null?n.checked:n.defaultChecked;r=Y(n.value!=null?n.value:r),e._wrapperState={initialChecked:s,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function cn(e,n){n=n.checked,n!=null&&te(e,"checked",n,!1)}function qe(e,n){cn(e,n);var r=Y(n.value),s=n.type;if(r!=null)s==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(s==="submit"||s==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?V(e,n.type,r):n.hasOwnProperty("defaultValue")&&V(e,n.type,Y(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Rt(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var s=n.type;if(!(s!=="submit"&&s!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function V(e,n,r){(n!=="number"||Nt(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Wt=Array.isArray;function ft(e,n,r,s){if(e=e.options,n){n={};for(var c=0;c<r.length;c++)n["$"+r[c]]=!0;for(r=0;r<e.length;r++)c=n.hasOwnProperty("$"+e[r].value),e[r].selected!==c&&(e[r].selected=c),c&&s&&(e[r].defaultSelected=!0)}else{for(r=""+Y(r),n=null,c=0;c<e.length;c++){if(e[c].value===r){e[c].selected=!0,s&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function mt(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return $({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ot(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(i(92));if(Wt(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:Y(r)}}function gt(e,n){var r=Y(n.value),s=Y(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),s!=null&&(e.defaultValue=""+s)}function Gt(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Pt(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _t(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Pt(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var wt,Je=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,s,c){MSApp.execUnsafeLocalFunction(function(){return e(n,r,s,c)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(wt=wt||document.createElement("div"),wt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=wt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function it(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var Oe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},W=["Webkit","ms","Moz","O"];Object.keys(Oe).forEach(function(e){W.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Oe[n]=Oe[e]})});function tt(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||Oe.hasOwnProperty(e)&&Oe[e]?(""+n).trim():n+"px"}function $n(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var s=r.indexOf("--")===0,c=tt(r,n[r],s);r==="float"&&(r="cssFloat"),s?e.setProperty(r,c):e[r]=c}}var un=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ye(e,n){if(n){if(un[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Ln(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dn=null;function $r(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Lr=null,Mn=null,On=null;function Gn(e){if(e=is(e)){if(typeof Lr!="function")throw Error(i(280));var n=e.stateNode;n&&(n=li(n),Lr(e.stateNode,e.type,n))}}function no(e){Mn?On?On.push(e):On=[e]:Mn=e}function Mr(){if(Mn){var e=Mn,n=On;if(On=Mn=null,Gn(e),n)for(e=0;e<n.length;e++)Gn(n[e])}}function Or(e,n){return e(n)}function lr(){}var ar=!1;function Pr(e,n,r){if(ar)return e(n,r);ar=!0;try{return Or(e,n,r)}finally{ar=!1,(Mn!==null||On!==null)&&(lr(),Mr())}}function M(e,n){var r=e.stateNode;if(r===null)return null;var s=li(r);if(s===null)return null;r=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(i(231,n,typeof r));return r}var J=!1;if(y)try{var ye={};Object.defineProperty(ye,"passive",{get:function(){J=!0}}),window.addEventListener("test",ye,ye),window.removeEventListener("test",ye,ye)}catch{J=!1}function De(e,n,r,s,c,u,f,h,x){var C=Array.prototype.slice.call(arguments,3);try{n.apply(r,C)}catch(F){this.onError(F)}}var nt=!1,St=null,Ft=!1,zt=null,fn={onError:function(e){nt=!0,St=e}};function Ze(e,n,r,s,c,u,f,h,x){nt=!1,St=null,De.apply(fn,arguments)}function w(e,n,r,s,c,u,f,h,x){if(Ze.apply(this,arguments),nt){if(nt){var C=St;nt=!1,St=null}else throw Error(i(198));Ft||(Ft=!0,zt=C)}}function q(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function A(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function L(e){if(q(e)!==e)throw Error(i(188))}function fe(e){var n=e.alternate;if(!n){if(n=q(e),n===null)throw Error(i(188));return n!==e?null:e}for(var r=e,s=n;;){var c=r.return;if(c===null)break;var u=c.alternate;if(u===null){if(s=c.return,s!==null){r=s;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===r)return L(c),e;if(u===s)return L(c),n;u=u.sibling}throw Error(i(188))}if(r.return!==s.return)r=c,s=u;else{for(var f=!1,h=c.child;h;){if(h===r){f=!0,r=c,s=u;break}if(h===s){f=!0,s=c,r=u;break}h=h.sibling}if(!f){for(h=u.child;h;){if(h===r){f=!0,r=u,s=c;break}if(h===s){f=!0,s=u,r=c;break}h=h.sibling}if(!f)throw Error(i(189))}}if(r.alternate!==s)throw Error(i(190))}if(r.tag!==3)throw Error(i(188));return r.stateNode.current===r?e:n}function Ve(e){return e=fe(e),e!==null?Ae(e):null}function Ae(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ae(e);if(n!==null)return n;e=e.sibling}return null}var Yn=o.unstable_scheduleCallback,kt=o.unstable_cancelCallback,Sn=o.unstable_shouldYield,Fr=o.unstable_requestPaint,Qe=o.unstable_now,Bo=o.unstable_getCurrentPriorityLevel,Pl=o.unstable_ImmediatePriority,Au=o.unstable_UserBlockingPriority,Bs=o.unstable_NormalPriority,Xh=o.unstable_LowPriority,Ru=o.unstable_IdlePriority,Us=null,Pn=null;function Jh(e){if(Pn&&typeof Pn.onCommitFiberRoot=="function")try{Pn.onCommitFiberRoot(Us,e,void 0,(e.current.flags&128)===128)}catch{}}var kn=Math.clz32?Math.clz32:tm,Zh=Math.log,em=Math.LN2;function tm(e){return e>>>=0,e===0?32:31-(Zh(e)/em|0)|0}var Hs=64,Vs=4194304;function Uo(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ws(e,n){var r=e.pendingLanes;if(r===0)return 0;var s=0,c=e.suspendedLanes,u=e.pingedLanes,f=r&268435455;if(f!==0){var h=f&~c;h!==0?s=Uo(h):(u&=f,u!==0&&(s=Uo(u)))}else f=r&~c,f!==0?s=Uo(f):u!==0&&(s=Uo(u));if(s===0)return 0;if(n!==0&&n!==s&&(n&c)===0&&(c=s&-s,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((s&4)!==0&&(s|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=s;0<n;)r=31-kn(n),c=1<<r,s|=e[r],n&=~c;return s}function nm(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rm(e,n){for(var r=e.suspendedLanes,s=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes;0<u;){var f=31-kn(u),h=1<<f,x=c[f];x===-1?((h&r)===0||(h&s)!==0)&&(c[f]=nm(h,n)):x<=n&&(e.expiredLanes|=h),u&=~h}}function Fl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function $u(){var e=Hs;return Hs<<=1,(Hs&4194240)===0&&(Hs=64),e}function zl(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function Ho(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-kn(n),e[n]=r}function om(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var s=e.eventTimes;for(e=e.expirationTimes;0<r;){var c=31-kn(r),u=1<<c;n[c]=0,s[c]=-1,e[c]=-1,r&=~u}}function Dl(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var s=31-kn(r),c=1<<s;c&n|e[s]&n&&(e[s]|=n),r&=~c}}var Ke=0;function Lu(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Mu,Bl,Ou,Pu,Fu,Ul=!1,Gs=[],cr=null,ur=null,dr=null,Vo=new Map,Wo=new Map,fr=[],sm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zu(e,n){switch(e){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":Vo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wo.delete(n.pointerId)}}function Go(e,n,r,s,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:r,eventSystemFlags:s,nativeEvent:u,targetContainers:[c]},n!==null&&(n=is(n),n!==null&&Bl(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function im(e,n,r,s,c){switch(n){case"focusin":return cr=Go(cr,e,n,r,s,c),!0;case"dragenter":return ur=Go(ur,e,n,r,s,c),!0;case"mouseover":return dr=Go(dr,e,n,r,s,c),!0;case"pointerover":var u=c.pointerId;return Vo.set(u,Go(Vo.get(u)||null,e,n,r,s,c)),!0;case"gotpointercapture":return u=c.pointerId,Wo.set(u,Go(Wo.get(u)||null,e,n,r,s,c)),!0}return!1}function Du(e){var n=zr(e.target);if(n!==null){var r=q(n);if(r!==null){if(n=r.tag,n===13){if(n=A(r),n!==null){e.blockedOn=n,Fu(e.priority,function(){Ou(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ys(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=Vl(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var s=new r.constructor(r.type,r);dn=s,r.target.dispatchEvent(s),dn=null}else return n=is(r),n!==null&&Bl(n),e.blockedOn=r,!1;n.shift()}return!0}function Bu(e,n,r){Ys(e)&&r.delete(n)}function lm(){Ul=!1,cr!==null&&Ys(cr)&&(cr=null),ur!==null&&Ys(ur)&&(ur=null),dr!==null&&Ys(dr)&&(dr=null),Vo.forEach(Bu),Wo.forEach(Bu)}function Yo(e,n){e.blockedOn===n&&(e.blockedOn=null,Ul||(Ul=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,lm)))}function qo(e){function n(c){return Yo(c,e)}if(0<Gs.length){Yo(Gs[0],e);for(var r=1;r<Gs.length;r++){var s=Gs[r];s.blockedOn===e&&(s.blockedOn=null)}}for(cr!==null&&Yo(cr,e),ur!==null&&Yo(ur,e),dr!==null&&Yo(dr,e),Vo.forEach(n),Wo.forEach(n),r=0;r<fr.length;r++)s=fr[r],s.blockedOn===e&&(s.blockedOn=null);for(;0<fr.length&&(r=fr[0],r.blockedOn===null);)Du(r),r.blockedOn===null&&fr.shift()}var ro=Ne.ReactCurrentBatchConfig,qs=!0;function am(e,n,r,s){var c=Ke,u=ro.transition;ro.transition=null;try{Ke=1,Hl(e,n,r,s)}finally{Ke=c,ro.transition=u}}function cm(e,n,r,s){var c=Ke,u=ro.transition;ro.transition=null;try{Ke=4,Hl(e,n,r,s)}finally{Ke=c,ro.transition=u}}function Hl(e,n,r,s){if(qs){var c=Vl(e,n,r,s);if(c===null)la(e,n,s,Qs,r),zu(e,s);else if(im(c,e,n,r,s))s.stopPropagation();else if(zu(e,s),n&4&&-1<sm.indexOf(e)){for(;c!==null;){var u=is(c);if(u!==null&&Mu(u),u=Vl(e,n,r,s),u===null&&la(e,n,s,Qs,r),u===c)break;c=u}c!==null&&s.stopPropagation()}else la(e,n,s,null,r)}}var Qs=null;function Vl(e,n,r,s){if(Qs=null,e=$r(s),e=zr(e),e!==null)if(n=q(e),n===null)e=null;else if(r=n.tag,r===13){if(e=A(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Qs=e,null}function Uu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Bo()){case Pl:return 1;case Au:return 4;case Bs:case Xh:return 16;case Ru:return 536870912;default:return 16}default:return 16}}var pr=null,Wl=null,Ks=null;function Hu(){if(Ks)return Ks;var e,n=Wl,r=n.length,s,c="value"in pr?pr.value:pr.textContent,u=c.length;for(e=0;e<r&&n[e]===c[e];e++);var f=r-e;for(s=1;s<=f&&n[r-s]===c[u-s];s++);return Ks=c.slice(e,1<s?1-s:void 0)}function Xs(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Js(){return!0}function Vu(){return!1}function rn(e){function n(r,s,c,u,f){this._reactName=r,this._targetInst=c,this.type=s,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(r=e[h],this[h]=r?r(u):u[h]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Js:Vu,this.isPropagationStopped=Vu,this}return $(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Js)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Js)},persist:function(){},isPersistent:Js}),n}var oo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=rn(oo),Qo=$({},oo,{view:0,detail:0}),um=rn(Qo),Yl,ql,Ko,Zs=$({},Qo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ko&&(Ko&&e.type==="mousemove"?(Yl=e.screenX-Ko.screenX,ql=e.screenY-Ko.screenY):ql=Yl=0,Ko=e),Yl)},movementY:function(e){return"movementY"in e?e.movementY:ql}}),Wu=rn(Zs),dm=$({},Zs,{dataTransfer:0}),fm=rn(dm),pm=$({},Qo,{relatedTarget:0}),Ql=rn(pm),hm=$({},oo,{animationName:0,elapsedTime:0,pseudoElement:0}),mm=rn(hm),gm=$({},oo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),xm=rn(gm),ym=$({},oo,{data:0}),Gu=rn(ym),vm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sm(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=wm[e])?!!n[e]:!1}function Kl(){return Sm}var km=$({},Qo,{key:function(e){if(e.key){var n=vm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Xs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?bm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kl,charCode:function(e){return e.type==="keypress"?Xs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Cm=rn(km),Em=$({},Zs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yu=rn(Em),jm=$({},Qo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kl}),Nm=rn(jm),_m=$({},oo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Im=rn(_m),Tm=$({},Zs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Am=rn(Tm),Rm=[9,13,27,32],Xl=y&&"CompositionEvent"in window,Xo=null;y&&"documentMode"in document&&(Xo=document.documentMode);var $m=y&&"TextEvent"in window&&!Xo,qu=y&&(!Xl||Xo&&8<Xo&&11>=Xo),Qu=" ",Ku=!1;function Xu(e,n){switch(e){case"keyup":return Rm.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ju(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var so=!1;function Lm(e,n){switch(e){case"compositionend":return Ju(n);case"keypress":return n.which!==32?null:(Ku=!0,Qu);case"textInput":return e=n.data,e===Qu&&Ku?null:e;default:return null}}function Mm(e,n){if(so)return e==="compositionend"||!Xl&&Xu(e,n)?(e=Hu(),Ks=Wl=pr=null,so=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return qu&&n.locale!=="ko"?null:n.data;default:return null}}var Om={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Om[e.type]:n==="textarea"}function ed(e,n,r,s){no(s),n=oi(n,"onChange"),0<n.length&&(r=new Gl("onChange","change",null,r,s),e.push({event:r,listeners:n}))}var Jo=null,Zo=null;function Pm(e){yd(e,0)}function ei(e){var n=uo(e);if(Kt(n))return e}function Fm(e,n){if(e==="change")return n}var td=!1;if(y){var Jl;if(y){var Zl="oninput"in document;if(!Zl){var nd=document.createElement("div");nd.setAttribute("oninput","return;"),Zl=typeof nd.oninput=="function"}Jl=Zl}else Jl=!1;td=Jl&&(!document.documentMode||9<document.documentMode)}function rd(){Jo&&(Jo.detachEvent("onpropertychange",od),Zo=Jo=null)}function od(e){if(e.propertyName==="value"&&ei(Zo)){var n=[];ed(n,Zo,e,$r(e)),Pr(Pm,n)}}function zm(e,n,r){e==="focusin"?(rd(),Jo=n,Zo=r,Jo.attachEvent("onpropertychange",od)):e==="focusout"&&rd()}function Dm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ei(Zo)}function Bm(e,n){if(e==="click")return ei(n)}function Um(e,n){if(e==="input"||e==="change")return ei(n)}function Hm(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Cn=typeof Object.is=="function"?Object.is:Hm;function es(e,n){if(Cn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),s=Object.keys(n);if(r.length!==s.length)return!1;for(s=0;s<r.length;s++){var c=r[s];if(!g.call(n,c)||!Cn(e[c],n[c]))return!1}return!0}function sd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function id(e,n){var r=sd(e);e=0;for(var s;r;){if(r.nodeType===3){if(s=e+r.textContent.length,e<=n&&s>=n)return{node:r,offset:n-e};e=s}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=sd(r)}}function ld(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?ld(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function ad(){for(var e=window,n=Nt();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=Nt(e.document)}return n}function ea(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Vm(e){var n=ad(),r=e.focusedElem,s=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&ld(r.ownerDocument.documentElement,r)){if(s!==null&&ea(r)){if(n=s.start,e=s.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var c=r.textContent.length,u=Math.min(s.start,c);s=s.end===void 0?u:Math.min(s.end,c),!e.extend&&u>s&&(c=s,s=u,u=c),c=id(r,u);var f=id(r,s);c&&f&&(e.rangeCount!==1||e.anchorNode!==c.node||e.anchorOffset!==c.offset||e.focusNode!==f.node||e.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),e.removeAllRanges(),u>s?(e.addRange(n),e.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Wm=y&&"documentMode"in document&&11>=document.documentMode,io=null,ta=null,ts=null,na=!1;function cd(e,n,r){var s=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;na||io==null||io!==Nt(s)||(s=io,"selectionStart"in s&&ea(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),ts&&es(ts,s)||(ts=s,s=oi(ta,"onSelect"),0<s.length&&(n=new Gl("onSelect","select",null,n,r),e.push({event:n,listeners:s}),n.target=io)))}function ti(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var lo={animationend:ti("Animation","AnimationEnd"),animationiteration:ti("Animation","AnimationIteration"),animationstart:ti("Animation","AnimationStart"),transitionend:ti("Transition","TransitionEnd")},ra={},ud={};y&&(ud=document.createElement("div").style,"AnimationEvent"in window||(delete lo.animationend.animation,delete lo.animationiteration.animation,delete lo.animationstart.animation),"TransitionEvent"in window||delete lo.transitionend.transition);function ni(e){if(ra[e])return ra[e];if(!lo[e])return e;var n=lo[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in ud)return ra[e]=n[r];return e}var dd=ni("animationend"),fd=ni("animationiteration"),pd=ni("animationstart"),hd=ni("transitionend"),md=new Map,gd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hr(e,n){md.set(e,n),p(n,[e])}for(var oa=0;oa<gd.length;oa++){var sa=gd[oa],Gm=sa.toLowerCase(),Ym=sa[0].toUpperCase()+sa.slice(1);hr(Gm,"on"+Ym)}hr(dd,"onAnimationEnd"),hr(fd,"onAnimationIteration"),hr(pd,"onAnimationStart"),hr("dblclick","onDoubleClick"),hr("focusin","onFocus"),hr("focusout","onBlur"),hr(hd,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ns="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qm=new Set("cancel close invalid load scroll toggle".split(" ").concat(ns));function xd(e,n,r){var s=e.type||"unknown-event";e.currentTarget=r,w(s,n,void 0,e),e.currentTarget=null}function yd(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var s=e[r],c=s.event;s=s.listeners;e:{var u=void 0;if(n)for(var f=s.length-1;0<=f;f--){var h=s[f],x=h.instance,C=h.currentTarget;if(h=h.listener,x!==u&&c.isPropagationStopped())break e;xd(c,h,C),u=x}else for(f=0;f<s.length;f++){if(h=s[f],x=h.instance,C=h.currentTarget,h=h.listener,x!==u&&c.isPropagationStopped())break e;xd(c,h,C),u=x}}}if(Ft)throw e=zt,Ft=!1,zt=null,e}function rt(e,n){var r=n[pa];r===void 0&&(r=n[pa]=new Set);var s=e+"__bubble";r.has(s)||(vd(n,e,2,!1),r.add(s))}function ia(e,n,r){var s=0;n&&(s|=4),vd(r,e,s,n)}var ri="_reactListening"+Math.random().toString(36).slice(2);function rs(e){if(!e[ri]){e[ri]=!0,a.forEach(function(r){r!=="selectionchange"&&(qm.has(r)||ia(r,!1,e),ia(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ri]||(n[ri]=!0,ia("selectionchange",!1,n))}}function vd(e,n,r,s){switch(Uu(n)){case 1:var c=am;break;case 4:c=cm;break;default:c=Hl}r=c.bind(null,n,r,e),c=void 0,!J||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?e.addEventListener(n,r,{capture:!0,passive:c}):e.addEventListener(n,r,!0):c!==void 0?e.addEventListener(n,r,{passive:c}):e.addEventListener(n,r,!1)}function la(e,n,r,s,c){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var f=s.tag;if(f===3||f===4){var h=s.stateNode.containerInfo;if(h===c||h.nodeType===8&&h.parentNode===c)break;if(f===4)for(f=s.return;f!==null;){var x=f.tag;if((x===3||x===4)&&(x=f.stateNode.containerInfo,x===c||x.nodeType===8&&x.parentNode===c))return;f=f.return}for(;h!==null;){if(f=zr(h),f===null)return;if(x=f.tag,x===5||x===6){s=u=f;continue e}h=h.parentNode}}s=s.return}Pr(function(){var C=u,F=$r(r),U=[];e:{var O=md.get(e);if(O!==void 0){var re=Gl,ce=e;switch(e){case"keypress":if(Xs(r)===0)break e;case"keydown":case"keyup":re=Cm;break;case"focusin":ce="focus",re=Ql;break;case"focusout":ce="blur",re=Ql;break;case"beforeblur":case"afterblur":re=Ql;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":re=Wu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":re=fm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":re=Nm;break;case dd:case fd:case pd:re=mm;break;case hd:re=Im;break;case"scroll":re=um;break;case"wheel":re=Am;break;case"copy":case"cut":case"paste":re=xm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":re=Yu}var de=(n&4)!==0,pt=!de&&e==="scroll",S=de?O!==null?O+"Capture":null:O;de=[];for(var b=C,k;b!==null;){k=b;var H=k.stateNode;if(k.tag===5&&H!==null&&(k=H,S!==null&&(H=M(b,S),H!=null&&de.push(os(b,H,k)))),pt)break;b=b.return}0<de.length&&(O=new re(O,ce,null,r,F),U.push({event:O,listeners:de}))}}if((n&7)===0){e:{if(O=e==="mouseover"||e==="pointerover",re=e==="mouseout"||e==="pointerout",O&&r!==dn&&(ce=r.relatedTarget||r.fromElement)&&(zr(ce)||ce[qn]))break e;if((re||O)&&(O=F.window===F?F:(O=F.ownerDocument)?O.defaultView||O.parentWindow:window,re?(ce=r.relatedTarget||r.toElement,re=C,ce=ce?zr(ce):null,ce!==null&&(pt=q(ce),ce!==pt||ce.tag!==5&&ce.tag!==6)&&(ce=null)):(re=null,ce=C),re!==ce)){if(de=Wu,H="onMouseLeave",S="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(de=Yu,H="onPointerLeave",S="onPointerEnter",b="pointer"),pt=re==null?O:uo(re),k=ce==null?O:uo(ce),O=new de(H,b+"leave",re,r,F),O.target=pt,O.relatedTarget=k,H=null,zr(F)===C&&(de=new de(S,b+"enter",ce,r,F),de.target=k,de.relatedTarget=pt,H=de),pt=H,re&&ce)t:{for(de=re,S=ce,b=0,k=de;k;k=ao(k))b++;for(k=0,H=S;H;H=ao(H))k++;for(;0<b-k;)de=ao(de),b--;for(;0<k-b;)S=ao(S),k--;for(;b--;){if(de===S||S!==null&&de===S.alternate)break t;de=ao(de),S=ao(S)}de=null}else de=null;re!==null&&bd(U,O,re,de,!1),ce!==null&&pt!==null&&bd(U,pt,ce,de,!0)}}e:{if(O=C?uo(C):window,re=O.nodeName&&O.nodeName.toLowerCase(),re==="select"||re==="input"&&O.type==="file")var pe=Fm;else if(Zu(O))if(td)pe=Um;else{pe=Dm;var ke=zm}else(re=O.nodeName)&&re.toLowerCase()==="input"&&(O.type==="checkbox"||O.type==="radio")&&(pe=Bm);if(pe&&(pe=pe(e,C))){ed(U,pe,r,F);break e}ke&&ke(e,O,C),e==="focusout"&&(ke=O._wrapperState)&&ke.controlled&&O.type==="number"&&V(O,"number",O.value)}switch(ke=C?uo(C):window,e){case"focusin":(Zu(ke)||ke.contentEditable==="true")&&(io=ke,ta=C,ts=null);break;case"focusout":ts=ta=io=null;break;case"mousedown":na=!0;break;case"contextmenu":case"mouseup":case"dragend":na=!1,cd(U,r,F);break;case"selectionchange":if(Wm)break;case"keydown":case"keyup":cd(U,r,F)}var Ce;if(Xl)e:{switch(e){case"compositionstart":var Ie="onCompositionStart";break e;case"compositionend":Ie="onCompositionEnd";break e;case"compositionupdate":Ie="onCompositionUpdate";break e}Ie=void 0}else so?Xu(e,r)&&(Ie="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(Ie="onCompositionStart");Ie&&(qu&&r.locale!=="ko"&&(so||Ie!=="onCompositionStart"?Ie==="onCompositionEnd"&&so&&(Ce=Hu()):(pr=F,Wl="value"in pr?pr.value:pr.textContent,so=!0)),ke=oi(C,Ie),0<ke.length&&(Ie=new Gu(Ie,e,null,r,F),U.push({event:Ie,listeners:ke}),Ce?Ie.data=Ce:(Ce=Ju(r),Ce!==null&&(Ie.data=Ce)))),(Ce=$m?Lm(e,r):Mm(e,r))&&(C=oi(C,"onBeforeInput"),0<C.length&&(F=new Gu("onBeforeInput","beforeinput",null,r,F),U.push({event:F,listeners:C}),F.data=Ce))}yd(U,n)})}function os(e,n,r){return{instance:e,listener:n,currentTarget:r}}function oi(e,n){for(var r=n+"Capture",s=[];e!==null;){var c=e,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=M(e,r),u!=null&&s.unshift(os(e,u,c)),u=M(e,n),u!=null&&s.push(os(e,u,c))),e=e.return}return s}function ao(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function bd(e,n,r,s,c){for(var u=n._reactName,f=[];r!==null&&r!==s;){var h=r,x=h.alternate,C=h.stateNode;if(x!==null&&x===s)break;h.tag===5&&C!==null&&(h=C,c?(x=M(r,u),x!=null&&f.unshift(os(r,x,h))):c||(x=M(r,u),x!=null&&f.push(os(r,x,h)))),r=r.return}f.length!==0&&e.push({event:n,listeners:f})}var Qm=/\r\n?/g,Km=/\u0000|\uFFFD/g;function wd(e){return(typeof e=="string"?e:""+e).replace(Qm,`
`).replace(Km,"")}function si(e,n,r){if(n=wd(n),wd(e)!==n&&r)throw Error(i(425))}function ii(){}var aa=null,ca=null;function ua(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var da=typeof setTimeout=="function"?setTimeout:void 0,Xm=typeof clearTimeout=="function"?clearTimeout:void 0,Sd=typeof Promise=="function"?Promise:void 0,Jm=typeof queueMicrotask=="function"?queueMicrotask:typeof Sd<"u"?function(e){return Sd.resolve(null).then(e).catch(Zm)}:da;function Zm(e){setTimeout(function(){throw e})}function fa(e,n){var r=n,s=0;do{var c=r.nextSibling;if(e.removeChild(r),c&&c.nodeType===8)if(r=c.data,r==="/$"){if(s===0){e.removeChild(c),qo(n);return}s--}else r!=="$"&&r!=="$?"&&r!=="$!"||s++;r=c}while(r);qo(n)}function mr(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function kd(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var co=Math.random().toString(36).slice(2),Fn="__reactFiber$"+co,ss="__reactProps$"+co,qn="__reactContainer$"+co,pa="__reactEvents$"+co,e0="__reactListeners$"+co,t0="__reactHandles$"+co;function zr(e){var n=e[Fn];if(n)return n;for(var r=e.parentNode;r;){if(n=r[qn]||r[Fn]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=kd(e);e!==null;){if(r=e[Fn])return r;e=kd(e)}return n}e=r,r=e.parentNode}return null}function is(e){return e=e[Fn]||e[qn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function uo(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(i(33))}function li(e){return e[ss]||null}var ha=[],fo=-1;function gr(e){return{current:e}}function ot(e){0>fo||(e.current=ha[fo],ha[fo]=null,fo--)}function et(e,n){fo++,ha[fo]=e.current,e.current=n}var xr={},Dt=gr(xr),Xt=gr(!1),Dr=xr;function po(e,n){var r=e.type.contextTypes;if(!r)return xr;var s=e.stateNode;if(s&&s.__reactInternalMemoizedUnmaskedChildContext===n)return s.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in r)c[u]=n[u];return s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=c),c}function Jt(e){return e=e.childContextTypes,e!=null}function ai(){ot(Xt),ot(Dt)}function Cd(e,n,r){if(Dt.current!==xr)throw Error(i(168));et(Dt,n),et(Xt,r)}function Ed(e,n,r){var s=e.stateNode;if(n=n.childContextTypes,typeof s.getChildContext!="function")return r;s=s.getChildContext();for(var c in s)if(!(c in n))throw Error(i(108,Se(e)||"Unknown",c));return $({},r,s)}function ci(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xr,Dr=Dt.current,et(Dt,e),et(Xt,Xt.current),!0}function jd(e,n,r){var s=e.stateNode;if(!s)throw Error(i(169));r?(e=Ed(e,n,Dr),s.__reactInternalMemoizedMergedChildContext=e,ot(Xt),ot(Dt),et(Dt,e)):ot(Xt),et(Xt,r)}var Qn=null,ui=!1,ma=!1;function Nd(e){Qn===null?Qn=[e]:Qn.push(e)}function n0(e){ui=!0,Nd(e)}function yr(){if(!ma&&Qn!==null){ma=!0;var e=0,n=Ke;try{var r=Qn;for(Ke=1;e<r.length;e++){var s=r[e];do s=s(!0);while(s!==null)}Qn=null,ui=!1}catch(c){throw Qn!==null&&(Qn=Qn.slice(e+1)),Yn(Pl,yr),c}finally{Ke=n,ma=!1}}return null}var ho=[],mo=0,di=null,fi=0,pn=[],hn=0,Br=null,Kn=1,Xn="";function Ur(e,n){ho[mo++]=fi,ho[mo++]=di,di=e,fi=n}function _d(e,n,r){pn[hn++]=Kn,pn[hn++]=Xn,pn[hn++]=Br,Br=e;var s=Kn;e=Xn;var c=32-kn(s)-1;s&=~(1<<c),r+=1;var u=32-kn(n)+c;if(30<u){var f=c-c%5;u=(s&(1<<f)-1).toString(32),s>>=f,c-=f,Kn=1<<32-kn(n)+c|r<<c|s,Xn=u+e}else Kn=1<<u|r<<c|s,Xn=e}function ga(e){e.return!==null&&(Ur(e,1),_d(e,1,0))}function xa(e){for(;e===di;)di=ho[--mo],ho[mo]=null,fi=ho[--mo],ho[mo]=null;for(;e===Br;)Br=pn[--hn],pn[hn]=null,Xn=pn[--hn],pn[hn]=null,Kn=pn[--hn],pn[hn]=null}var on=null,sn=null,lt=!1,En=null;function Id(e,n){var r=yn(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function Td(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,on=e,sn=mr(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,on=e,sn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=Br!==null?{id:Kn,overflow:Xn}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=yn(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,on=e,sn=null,!0):!1;default:return!1}}function ya(e){return(e.mode&1)!==0&&(e.flags&128)===0}function va(e){if(lt){var n=sn;if(n){var r=n;if(!Td(e,n)){if(ya(e))throw Error(i(418));n=mr(r.nextSibling);var s=on;n&&Td(e,n)?Id(s,r):(e.flags=e.flags&-4097|2,lt=!1,on=e)}}else{if(ya(e))throw Error(i(418));e.flags=e.flags&-4097|2,lt=!1,on=e}}}function Ad(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;on=e}function pi(e){if(e!==on)return!1;if(!lt)return Ad(e),lt=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!ua(e.type,e.memoizedProps)),n&&(n=sn)){if(ya(e))throw Rd(),Error(i(418));for(;n;)Id(e,n),n=mr(n.nextSibling)}if(Ad(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(i(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){sn=mr(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}sn=null}}else sn=on?mr(e.stateNode.nextSibling):null;return!0}function Rd(){for(var e=sn;e;)e=mr(e.nextSibling)}function go(){sn=on=null,lt=!1}function ba(e){En===null?En=[e]:En.push(e)}var r0=Ne.ReactCurrentBatchConfig;function ls(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(i(309));var s=r.stateNode}if(!s)throw Error(i(147,e));var c=s,u=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var h=c.refs;f===null?delete h[u]:h[u]=f},n._stringRef=u,n)}if(typeof e!="string")throw Error(i(284));if(!r._owner)throw Error(i(290,e))}return e}function hi(e,n){throw e=Object.prototype.toString.call(n),Error(i(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function $d(e){var n=e._init;return n(e._payload)}function Ld(e){function n(S,b){if(e){var k=S.deletions;k===null?(S.deletions=[b],S.flags|=16):k.push(b)}}function r(S,b){if(!e)return null;for(;b!==null;)n(S,b),b=b.sibling;return null}function s(S,b){for(S=new Map;b!==null;)b.key!==null?S.set(b.key,b):S.set(b.index,b),b=b.sibling;return S}function c(S,b){return S=jr(S,b),S.index=0,S.sibling=null,S}function u(S,b,k){return S.index=k,e?(k=S.alternate,k!==null?(k=k.index,k<b?(S.flags|=2,b):k):(S.flags|=2,b)):(S.flags|=1048576,b)}function f(S){return e&&S.alternate===null&&(S.flags|=2),S}function h(S,b,k,H){return b===null||b.tag!==6?(b=dc(k,S.mode,H),b.return=S,b):(b=c(b,k),b.return=S,b)}function x(S,b,k,H){var pe=k.type;return pe===G?F(S,b,k.props.children,H,k.key):b!==null&&(b.elementType===pe||typeof pe=="object"&&pe!==null&&pe.$$typeof===Ee&&$d(pe)===b.type)?(H=c(b,k.props),H.ref=ls(S,b,k),H.return=S,H):(H=Fi(k.type,k.key,k.props,null,S.mode,H),H.ref=ls(S,b,k),H.return=S,H)}function C(S,b,k,H){return b===null||b.tag!==4||b.stateNode.containerInfo!==k.containerInfo||b.stateNode.implementation!==k.implementation?(b=fc(k,S.mode,H),b.return=S,b):(b=c(b,k.children||[]),b.return=S,b)}function F(S,b,k,H,pe){return b===null||b.tag!==7?(b=Kr(k,S.mode,H,pe),b.return=S,b):(b=c(b,k),b.return=S,b)}function U(S,b,k){if(typeof b=="string"&&b!==""||typeof b=="number")return b=dc(""+b,S.mode,k),b.return=S,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case be:return k=Fi(b.type,b.key,b.props,null,S.mode,k),k.ref=ls(S,null,b),k.return=S,k;case Te:return b=fc(b,S.mode,k),b.return=S,b;case Ee:var H=b._init;return U(S,H(b._payload),k)}if(Wt(b)||ne(b))return b=Kr(b,S.mode,k,null),b.return=S,b;hi(S,b)}return null}function O(S,b,k,H){var pe=b!==null?b.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return pe!==null?null:h(S,b,""+k,H);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case be:return k.key===pe?x(S,b,k,H):null;case Te:return k.key===pe?C(S,b,k,H):null;case Ee:return pe=k._init,O(S,b,pe(k._payload),H)}if(Wt(k)||ne(k))return pe!==null?null:F(S,b,k,H,null);hi(S,k)}return null}function re(S,b,k,H,pe){if(typeof H=="string"&&H!==""||typeof H=="number")return S=S.get(k)||null,h(b,S,""+H,pe);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case be:return S=S.get(H.key===null?k:H.key)||null,x(b,S,H,pe);case Te:return S=S.get(H.key===null?k:H.key)||null,C(b,S,H,pe);case Ee:var ke=H._init;return re(S,b,k,ke(H._payload),pe)}if(Wt(H)||ne(H))return S=S.get(k)||null,F(b,S,H,pe,null);hi(b,H)}return null}function ce(S,b,k,H){for(var pe=null,ke=null,Ce=b,Ie=b=0,At=null;Ce!==null&&Ie<k.length;Ie++){Ce.index>Ie?(At=Ce,Ce=null):At=Ce.sibling;var He=O(S,Ce,k[Ie],H);if(He===null){Ce===null&&(Ce=At);break}e&&Ce&&He.alternate===null&&n(S,Ce),b=u(He,b,Ie),ke===null?pe=He:ke.sibling=He,ke=He,Ce=At}if(Ie===k.length)return r(S,Ce),lt&&Ur(S,Ie),pe;if(Ce===null){for(;Ie<k.length;Ie++)Ce=U(S,k[Ie],H),Ce!==null&&(b=u(Ce,b,Ie),ke===null?pe=Ce:ke.sibling=Ce,ke=Ce);return lt&&Ur(S,Ie),pe}for(Ce=s(S,Ce);Ie<k.length;Ie++)At=re(Ce,S,Ie,k[Ie],H),At!==null&&(e&&At.alternate!==null&&Ce.delete(At.key===null?Ie:At.key),b=u(At,b,Ie),ke===null?pe=At:ke.sibling=At,ke=At);return e&&Ce.forEach(function(Nr){return n(S,Nr)}),lt&&Ur(S,Ie),pe}function de(S,b,k,H){var pe=ne(k);if(typeof pe!="function")throw Error(i(150));if(k=pe.call(k),k==null)throw Error(i(151));for(var ke=pe=null,Ce=b,Ie=b=0,At=null,He=k.next();Ce!==null&&!He.done;Ie++,He=k.next()){Ce.index>Ie?(At=Ce,Ce=null):At=Ce.sibling;var Nr=O(S,Ce,He.value,H);if(Nr===null){Ce===null&&(Ce=At);break}e&&Ce&&Nr.alternate===null&&n(S,Ce),b=u(Nr,b,Ie),ke===null?pe=Nr:ke.sibling=Nr,ke=Nr,Ce=At}if(He.done)return r(S,Ce),lt&&Ur(S,Ie),pe;if(Ce===null){for(;!He.done;Ie++,He=k.next())He=U(S,He.value,H),He!==null&&(b=u(He,b,Ie),ke===null?pe=He:ke.sibling=He,ke=He);return lt&&Ur(S,Ie),pe}for(Ce=s(S,Ce);!He.done;Ie++,He=k.next())He=re(Ce,S,Ie,He.value,H),He!==null&&(e&&He.alternate!==null&&Ce.delete(He.key===null?Ie:He.key),b=u(He,b,Ie),ke===null?pe=He:ke.sibling=He,ke=He);return e&&Ce.forEach(function(O0){return n(S,O0)}),lt&&Ur(S,Ie),pe}function pt(S,b,k,H){if(typeof k=="object"&&k!==null&&k.type===G&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case be:e:{for(var pe=k.key,ke=b;ke!==null;){if(ke.key===pe){if(pe=k.type,pe===G){if(ke.tag===7){r(S,ke.sibling),b=c(ke,k.props.children),b.return=S,S=b;break e}}else if(ke.elementType===pe||typeof pe=="object"&&pe!==null&&pe.$$typeof===Ee&&$d(pe)===ke.type){r(S,ke.sibling),b=c(ke,k.props),b.ref=ls(S,ke,k),b.return=S,S=b;break e}r(S,ke);break}else n(S,ke);ke=ke.sibling}k.type===G?(b=Kr(k.props.children,S.mode,H,k.key),b.return=S,S=b):(H=Fi(k.type,k.key,k.props,null,S.mode,H),H.ref=ls(S,b,k),H.return=S,S=H)}return f(S);case Te:e:{for(ke=k.key;b!==null;){if(b.key===ke)if(b.tag===4&&b.stateNode.containerInfo===k.containerInfo&&b.stateNode.implementation===k.implementation){r(S,b.sibling),b=c(b,k.children||[]),b.return=S,S=b;break e}else{r(S,b);break}else n(S,b);b=b.sibling}b=fc(k,S.mode,H),b.return=S,S=b}return f(S);case Ee:return ke=k._init,pt(S,b,ke(k._payload),H)}if(Wt(k))return ce(S,b,k,H);if(ne(k))return de(S,b,k,H);hi(S,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,b!==null&&b.tag===6?(r(S,b.sibling),b=c(b,k),b.return=S,S=b):(r(S,b),b=dc(k,S.mode,H),b.return=S,S=b),f(S)):r(S,b)}return pt}var xo=Ld(!0),Md=Ld(!1),mi=gr(null),gi=null,yo=null,wa=null;function Sa(){wa=yo=gi=null}function ka(e){var n=mi.current;ot(mi),e._currentValue=n}function Ca(e,n,r){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===r)break;e=e.return}}function vo(e,n){gi=e,wa=yo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(Zt=!0),e.firstContext=null)}function mn(e){var n=e._currentValue;if(wa!==e)if(e={context:e,memoizedValue:n,next:null},yo===null){if(gi===null)throw Error(i(308));yo=e,gi.dependencies={lanes:0,firstContext:e}}else yo=yo.next=e;return n}var Hr=null;function Ea(e){Hr===null?Hr=[e]:Hr.push(e)}function Od(e,n,r,s){var c=n.interleaved;return c===null?(r.next=r,Ea(n)):(r.next=c.next,c.next=r),n.interleaved=r,Jn(e,s)}function Jn(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var vr=!1;function ja(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Pd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Zn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function br(e,n,r){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Be&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,Jn(e,r)}return c=s.interleaved,c===null?(n.next=n,Ea(s)):(n.next=c.next,c.next=n),s.interleaved=n,Jn(e,r)}function xi(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var s=n.lanes;s&=e.pendingLanes,r|=s,n.lanes=r,Dl(e,r)}}function Fd(e,n){var r=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,r===s)){var c=null,u=null;if(r=r.firstBaseUpdate,r!==null){do{var f={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};u===null?c=u=f:u=u.next=f,r=r.next}while(r!==null);u===null?c=u=n:u=u.next=n}else c=u=n;r={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:s.shared,effects:s.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function yi(e,n,r,s){var c=e.updateQueue;vr=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,h=c.shared.pending;if(h!==null){c.shared.pending=null;var x=h,C=x.next;x.next=null,f===null?u=C:f.next=C,f=x;var F=e.alternate;F!==null&&(F=F.updateQueue,h=F.lastBaseUpdate,h!==f&&(h===null?F.firstBaseUpdate=C:h.next=C,F.lastBaseUpdate=x))}if(u!==null){var U=c.baseState;f=0,F=C=x=null,h=u;do{var O=h.lane,re=h.eventTime;if((s&O)===O){F!==null&&(F=F.next={eventTime:re,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,next:null});e:{var ce=e,de=h;switch(O=n,re=r,de.tag){case 1:if(ce=de.payload,typeof ce=="function"){U=ce.call(re,U,O);break e}U=ce;break e;case 3:ce.flags=ce.flags&-65537|128;case 0:if(ce=de.payload,O=typeof ce=="function"?ce.call(re,U,O):ce,O==null)break e;U=$({},U,O);break e;case 2:vr=!0}}h.callback!==null&&h.lane!==0&&(e.flags|=64,O=c.effects,O===null?c.effects=[h]:O.push(h))}else re={eventTime:re,lane:O,tag:h.tag,payload:h.payload,callback:h.callback,next:null},F===null?(C=F=re,x=U):F=F.next=re,f|=O;if(h=h.next,h===null){if(h=c.shared.pending,h===null)break;O=h,h=O.next,O.next=null,c.lastBaseUpdate=O,c.shared.pending=null}}while(!0);if(F===null&&(x=U),c.baseState=x,c.firstBaseUpdate=C,c.lastBaseUpdate=F,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Gr|=f,e.lanes=f,e.memoizedState=U}}function zd(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var s=e[n],c=s.callback;if(c!==null){if(s.callback=null,s=r,typeof c!="function")throw Error(i(191,c));c.call(s)}}}var as={},zn=gr(as),cs=gr(as),us=gr(as);function Vr(e){if(e===as)throw Error(i(174));return e}function Na(e,n){switch(et(us,n),et(cs,e),et(zn,as),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:_t(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=_t(n,e)}ot(zn),et(zn,n)}function bo(){ot(zn),ot(cs),ot(us)}function Dd(e){Vr(us.current);var n=Vr(zn.current),r=_t(n,e.type);n!==r&&(et(cs,e),et(zn,r))}function _a(e){cs.current===e&&(ot(zn),ot(cs))}var at=gr(0);function vi(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ia=[];function Ta(){for(var e=0;e<Ia.length;e++)Ia[e]._workInProgressVersionPrimary=null;Ia.length=0}var bi=Ne.ReactCurrentDispatcher,Aa=Ne.ReactCurrentBatchConfig,Wr=0,ct=null,Ct=null,It=null,wi=!1,ds=!1,fs=0,o0=0;function Bt(){throw Error(i(321))}function Ra(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!Cn(e[r],n[r]))return!1;return!0}function $a(e,n,r,s,c,u){if(Wr=u,ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bi.current=e===null||e.memoizedState===null?a0:c0,e=r(s,c),ds){u=0;do{if(ds=!1,fs=0,25<=u)throw Error(i(301));u+=1,It=Ct=null,n.updateQueue=null,bi.current=u0,e=r(s,c)}while(ds)}if(bi.current=Ci,n=Ct!==null&&Ct.next!==null,Wr=0,It=Ct=ct=null,wi=!1,n)throw Error(i(300));return e}function La(){var e=fs!==0;return fs=0,e}function Dn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return It===null?ct.memoizedState=It=e:It=It.next=e,It}function gn(){if(Ct===null){var e=ct.alternate;e=e!==null?e.memoizedState:null}else e=Ct.next;var n=It===null?ct.memoizedState:It.next;if(n!==null)It=n,Ct=e;else{if(e===null)throw Error(i(310));Ct=e,e={memoizedState:Ct.memoizedState,baseState:Ct.baseState,baseQueue:Ct.baseQueue,queue:Ct.queue,next:null},It===null?ct.memoizedState=It=e:It=It.next=e}return It}function ps(e,n){return typeof n=="function"?n(e):n}function Ma(e){var n=gn(),r=n.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=e;var s=Ct,c=s.baseQueue,u=r.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}s.baseQueue=c=u,r.pending=null}if(c!==null){u=c.next,s=s.baseState;var h=f=null,x=null,C=u;do{var F=C.lane;if((Wr&F)===F)x!==null&&(x=x.next={lane:0,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),s=C.hasEagerState?C.eagerState:e(s,C.action);else{var U={lane:F,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null};x===null?(h=x=U,f=s):x=x.next=U,ct.lanes|=F,Gr|=F}C=C.next}while(C!==null&&C!==u);x===null?f=s:x.next=h,Cn(s,n.memoizedState)||(Zt=!0),n.memoizedState=s,n.baseState=f,n.baseQueue=x,r.lastRenderedState=s}if(e=r.interleaved,e!==null){c=e;do u=c.lane,ct.lanes|=u,Gr|=u,c=c.next;while(c!==e)}else c===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function Oa(e){var n=gn(),r=n.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=e;var s=r.dispatch,c=r.pending,u=n.memoizedState;if(c!==null){r.pending=null;var f=c=c.next;do u=e(u,f.action),f=f.next;while(f!==c);Cn(u,n.memoizedState)||(Zt=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),r.lastRenderedState=u}return[u,s]}function Bd(){}function Ud(e,n){var r=ct,s=gn(),c=n(),u=!Cn(s.memoizedState,c);if(u&&(s.memoizedState=c,Zt=!0),s=s.queue,Pa(Wd.bind(null,r,s,e),[e]),s.getSnapshot!==n||u||It!==null&&It.memoizedState.tag&1){if(r.flags|=2048,hs(9,Vd.bind(null,r,s,c,n),void 0,null),Tt===null)throw Error(i(349));(Wr&30)!==0||Hd(r,n,c)}return c}function Hd(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=ct.updateQueue,n===null?(n={lastEffect:null,stores:null},ct.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function Vd(e,n,r,s){n.value=r,n.getSnapshot=s,Gd(n)&&Yd(e)}function Wd(e,n,r){return r(function(){Gd(n)&&Yd(e)})}function Gd(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!Cn(e,r)}catch{return!0}}function Yd(e){var n=Jn(e,1);n!==null&&In(n,e,1,-1)}function qd(e){var n=Dn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},n.queue=e,e=e.dispatch=l0.bind(null,ct,e),[n.memoizedState,e]}function hs(e,n,r,s){return e={tag:e,create:n,destroy:r,deps:s,next:null},n=ct.updateQueue,n===null?(n={lastEffect:null,stores:null},ct.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(s=r.next,r.next=e,e.next=s,n.lastEffect=e)),e}function Qd(){return gn().memoizedState}function Si(e,n,r,s){var c=Dn();ct.flags|=e,c.memoizedState=hs(1|n,r,void 0,s===void 0?null:s)}function ki(e,n,r,s){var c=gn();s=s===void 0?null:s;var u=void 0;if(Ct!==null){var f=Ct.memoizedState;if(u=f.destroy,s!==null&&Ra(s,f.deps)){c.memoizedState=hs(n,r,u,s);return}}ct.flags|=e,c.memoizedState=hs(1|n,r,u,s)}function Kd(e,n){return Si(8390656,8,e,n)}function Pa(e,n){return ki(2048,8,e,n)}function Xd(e,n){return ki(4,2,e,n)}function Jd(e,n){return ki(4,4,e,n)}function Zd(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function ef(e,n,r){return r=r!=null?r.concat([e]):null,ki(4,4,Zd.bind(null,n,e),r)}function Fa(){}function tf(e,n){var r=gn();n=n===void 0?null:n;var s=r.memoizedState;return s!==null&&n!==null&&Ra(n,s[1])?s[0]:(r.memoizedState=[e,n],e)}function nf(e,n){var r=gn();n=n===void 0?null:n;var s=r.memoizedState;return s!==null&&n!==null&&Ra(n,s[1])?s[0]:(e=e(),r.memoizedState=[e,n],e)}function rf(e,n,r){return(Wr&21)===0?(e.baseState&&(e.baseState=!1,Zt=!0),e.memoizedState=r):(Cn(r,n)||(r=$u(),ct.lanes|=r,Gr|=r,e.baseState=!0),n)}function s0(e,n){var r=Ke;Ke=r!==0&&4>r?r:4,e(!0);var s=Aa.transition;Aa.transition={};try{e(!1),n()}finally{Ke=r,Aa.transition=s}}function of(){return gn().memoizedState}function i0(e,n,r){var s=Cr(e);if(r={lane:s,action:r,hasEagerState:!1,eagerState:null,next:null},sf(e))lf(n,r);else if(r=Od(e,n,r,s),r!==null){var c=qt();In(r,e,s,c),af(r,n,s)}}function l0(e,n,r){var s=Cr(e),c={lane:s,action:r,hasEagerState:!1,eagerState:null,next:null};if(sf(e))lf(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,h=u(f,r);if(c.hasEagerState=!0,c.eagerState=h,Cn(h,f)){var x=n.interleaved;x===null?(c.next=c,Ea(n)):(c.next=x.next,x.next=c),n.interleaved=c;return}}catch{}finally{}r=Od(e,n,c,s),r!==null&&(c=qt(),In(r,e,s,c),af(r,n,s))}}function sf(e){var n=e.alternate;return e===ct||n!==null&&n===ct}function lf(e,n){ds=wi=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function af(e,n,r){if((r&4194240)!==0){var s=n.lanes;s&=e.pendingLanes,r|=s,n.lanes=r,Dl(e,r)}}var Ci={readContext:mn,useCallback:Bt,useContext:Bt,useEffect:Bt,useImperativeHandle:Bt,useInsertionEffect:Bt,useLayoutEffect:Bt,useMemo:Bt,useReducer:Bt,useRef:Bt,useState:Bt,useDebugValue:Bt,useDeferredValue:Bt,useTransition:Bt,useMutableSource:Bt,useSyncExternalStore:Bt,useId:Bt,unstable_isNewReconciler:!1},a0={readContext:mn,useCallback:function(e,n){return Dn().memoizedState=[e,n===void 0?null:n],e},useContext:mn,useEffect:Kd,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,Si(4194308,4,Zd.bind(null,n,e),r)},useLayoutEffect:function(e,n){return Si(4194308,4,e,n)},useInsertionEffect:function(e,n){return Si(4,2,e,n)},useMemo:function(e,n){var r=Dn();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var s=Dn();return n=r!==void 0?r(n):n,s.memoizedState=s.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},s.queue=e,e=e.dispatch=i0.bind(null,ct,e),[s.memoizedState,e]},useRef:function(e){var n=Dn();return e={current:e},n.memoizedState=e},useState:qd,useDebugValue:Fa,useDeferredValue:function(e){return Dn().memoizedState=e},useTransition:function(){var e=qd(!1),n=e[0];return e=s0.bind(null,e[1]),Dn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var s=ct,c=Dn();if(lt){if(r===void 0)throw Error(i(407));r=r()}else{if(r=n(),Tt===null)throw Error(i(349));(Wr&30)!==0||Hd(s,n,r)}c.memoizedState=r;var u={value:r,getSnapshot:n};return c.queue=u,Kd(Wd.bind(null,s,u,e),[e]),s.flags|=2048,hs(9,Vd.bind(null,s,u,r,n),void 0,null),r},useId:function(){var e=Dn(),n=Tt.identifierPrefix;if(lt){var r=Xn,s=Kn;r=(s&~(1<<32-kn(s)-1)).toString(32)+r,n=":"+n+"R"+r,r=fs++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=o0++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},c0={readContext:mn,useCallback:tf,useContext:mn,useEffect:Pa,useImperativeHandle:ef,useInsertionEffect:Xd,useLayoutEffect:Jd,useMemo:nf,useReducer:Ma,useRef:Qd,useState:function(){return Ma(ps)},useDebugValue:Fa,useDeferredValue:function(e){var n=gn();return rf(n,Ct.memoizedState,e)},useTransition:function(){var e=Ma(ps)[0],n=gn().memoizedState;return[e,n]},useMutableSource:Bd,useSyncExternalStore:Ud,useId:of,unstable_isNewReconciler:!1},u0={readContext:mn,useCallback:tf,useContext:mn,useEffect:Pa,useImperativeHandle:ef,useInsertionEffect:Xd,useLayoutEffect:Jd,useMemo:nf,useReducer:Oa,useRef:Qd,useState:function(){return Oa(ps)},useDebugValue:Fa,useDeferredValue:function(e){var n=gn();return Ct===null?n.memoizedState=e:rf(n,Ct.memoizedState,e)},useTransition:function(){var e=Oa(ps)[0],n=gn().memoizedState;return[e,n]},useMutableSource:Bd,useSyncExternalStore:Ud,useId:of,unstable_isNewReconciler:!1};function jn(e,n){if(e&&e.defaultProps){n=$({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function za(e,n,r,s){n=e.memoizedState,r=r(s,n),r=r==null?n:$({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ei={isMounted:function(e){return(e=e._reactInternals)?q(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var s=qt(),c=Cr(e),u=Zn(s,c);u.payload=n,r!=null&&(u.callback=r),n=br(e,u,c),n!==null&&(In(n,e,c,s),xi(n,e,c))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var s=qt(),c=Cr(e),u=Zn(s,c);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=br(e,u,c),n!==null&&(In(n,e,c,s),xi(n,e,c))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=qt(),s=Cr(e),c=Zn(r,s);c.tag=2,n!=null&&(c.callback=n),n=br(e,c,s),n!==null&&(In(n,e,s,r),xi(n,e,s))}};function cf(e,n,r,s,c,u,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,u,f):n.prototype&&n.prototype.isPureReactComponent?!es(r,s)||!es(c,u):!0}function uf(e,n,r){var s=!1,c=xr,u=n.contextType;return typeof u=="object"&&u!==null?u=mn(u):(c=Jt(n)?Dr:Dt.current,s=n.contextTypes,u=(s=s!=null)?po(e,c):xr),n=new n(r,u),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ei,e.stateNode=n,n._reactInternals=e,s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=c,e.__reactInternalMemoizedMaskedChildContext=u),n}function df(e,n,r,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,s),n.state!==e&&Ei.enqueueReplaceState(n,n.state,null)}function Da(e,n,r,s){var c=e.stateNode;c.props=r,c.state=e.memoizedState,c.refs={},ja(e);var u=n.contextType;typeof u=="object"&&u!==null?c.context=mn(u):(u=Jt(n)?Dr:Dt.current,c.context=po(e,u)),c.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(za(e,n,u,r),c.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ei.enqueueReplaceState(c,c.state,null),yi(e,r,c,s),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308)}function wo(e,n){try{var r="",s=n;do r+=xe(s),s=s.return;while(s);var c=r}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:n,stack:c,digest:null}}function Ba(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function Ua(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var d0=typeof WeakMap=="function"?WeakMap:Map;function ff(e,n,r){r=Zn(-1,r),r.tag=3,r.payload={element:null};var s=n.value;return r.callback=function(){Ri||(Ri=!0,rc=s),Ua(e,n)},r}function pf(e,n,r){r=Zn(-1,r),r.tag=3;var s=e.type.getDerivedStateFromError;if(typeof s=="function"){var c=n.value;r.payload=function(){return s(c)},r.callback=function(){Ua(e,n)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){Ua(e,n),typeof s!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),r}function hf(e,n,r){var s=e.pingCache;if(s===null){s=e.pingCache=new d0;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(r)||(c.add(r),e=E0.bind(null,e,n,r),n.then(e,e))}function mf(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function gf(e,n,r,s,c){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=Zn(-1,1),n.tag=2,br(r,n,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=c,e)}var f0=Ne.ReactCurrentOwner,Zt=!1;function Yt(e,n,r,s){n.child=e===null?Md(n,null,r,s):xo(n,e.child,r,s)}function xf(e,n,r,s,c){r=r.render;var u=n.ref;return vo(n,c),s=$a(e,n,r,s,u,c),r=La(),e!==null&&!Zt?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,er(e,n,c)):(lt&&r&&ga(n),n.flags|=1,Yt(e,n,s,c),n.child)}function yf(e,n,r,s,c){if(e===null){var u=r.type;return typeof u=="function"&&!uc(u)&&u.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=u,vf(e,n,u,s,c)):(e=Fi(r.type,null,s,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,(e.lanes&c)===0){var f=u.memoizedProps;if(r=r.compare,r=r!==null?r:es,r(f,s)&&e.ref===n.ref)return er(e,n,c)}return n.flags|=1,e=jr(u,s),e.ref=n.ref,e.return=n,n.child=e}function vf(e,n,r,s,c){if(e!==null){var u=e.memoizedProps;if(es(u,s)&&e.ref===n.ref)if(Zt=!1,n.pendingProps=s=u,(e.lanes&c)!==0)(e.flags&131072)!==0&&(Zt=!0);else return n.lanes=e.lanes,er(e,n,c)}return Ha(e,n,r,s,c)}function bf(e,n,r){var s=n.pendingProps,c=s.children,u=e!==null?e.memoizedState:null;if(s.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},et(ko,ln),ln|=r;else{if((r&1073741824)===0)return e=u!==null?u.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,et(ko,ln),ln|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},s=u!==null?u.baseLanes:r,et(ko,ln),ln|=s}else u!==null?(s=u.baseLanes|r,n.memoizedState=null):s=r,et(ko,ln),ln|=s;return Yt(e,n,c,r),n.child}function wf(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function Ha(e,n,r,s,c){var u=Jt(r)?Dr:Dt.current;return u=po(n,u),vo(n,c),r=$a(e,n,r,s,u,c),s=La(),e!==null&&!Zt?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,er(e,n,c)):(lt&&s&&ga(n),n.flags|=1,Yt(e,n,r,c),n.child)}function Sf(e,n,r,s,c){if(Jt(r)){var u=!0;ci(n)}else u=!1;if(vo(n,c),n.stateNode===null)Ni(e,n),uf(n,r,s),Da(n,r,s,c),s=!0;else if(e===null){var f=n.stateNode,h=n.memoizedProps;f.props=h;var x=f.context,C=r.contextType;typeof C=="object"&&C!==null?C=mn(C):(C=Jt(r)?Dr:Dt.current,C=po(n,C));var F=r.getDerivedStateFromProps,U=typeof F=="function"||typeof f.getSnapshotBeforeUpdate=="function";U||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(h!==s||x!==C)&&df(n,f,s,C),vr=!1;var O=n.memoizedState;f.state=O,yi(n,s,f,c),x=n.memoizedState,h!==s||O!==x||Xt.current||vr?(typeof F=="function"&&(za(n,r,F,s),x=n.memoizedState),(h=vr||cf(n,r,h,s,O,x,C))?(U||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=x),f.props=s,f.state=x,f.context=C,s=h):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Pd(e,n),h=n.memoizedProps,C=n.type===n.elementType?h:jn(n.type,h),f.props=C,U=n.pendingProps,O=f.context,x=r.contextType,typeof x=="object"&&x!==null?x=mn(x):(x=Jt(r)?Dr:Dt.current,x=po(n,x));var re=r.getDerivedStateFromProps;(F=typeof re=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(h!==U||O!==x)&&df(n,f,s,x),vr=!1,O=n.memoizedState,f.state=O,yi(n,s,f,c);var ce=n.memoizedState;h!==U||O!==ce||Xt.current||vr?(typeof re=="function"&&(za(n,r,re,s),ce=n.memoizedState),(C=vr||cf(n,r,C,s,O,ce,x)||!1)?(F||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,ce,x),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,ce,x)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||h===e.memoizedProps&&O===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&O===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=ce),f.props=s,f.state=ce,f.context=x,s=C):(typeof f.componentDidUpdate!="function"||h===e.memoizedProps&&O===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&O===e.memoizedState||(n.flags|=1024),s=!1)}return Va(e,n,r,s,u,c)}function Va(e,n,r,s,c,u){wf(e,n);var f=(n.flags&128)!==0;if(!s&&!f)return c&&jd(n,r,!1),er(e,n,u);s=n.stateNode,f0.current=n;var h=f&&typeof r.getDerivedStateFromError!="function"?null:s.render();return n.flags|=1,e!==null&&f?(n.child=xo(n,e.child,null,u),n.child=xo(n,null,h,u)):Yt(e,n,h,u),n.memoizedState=s.state,c&&jd(n,r,!0),n.child}function kf(e){var n=e.stateNode;n.pendingContext?Cd(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Cd(e,n.context,!1),Na(e,n.containerInfo)}function Cf(e,n,r,s,c){return go(),ba(c),n.flags|=256,Yt(e,n,r,s),n.child}var Wa={dehydrated:null,treeContext:null,retryLane:0};function Ga(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ef(e,n,r){var s=n.pendingProps,c=at.current,u=!1,f=(n.flags&128)!==0,h;if((h=f)||(h=e!==null&&e.memoizedState===null?!1:(c&2)!==0),h?(u=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(c|=1),et(at,c&1),e===null)return va(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=s.children,e=s.fallback,u?(s=n.mode,u=n.child,f={mode:"hidden",children:f},(s&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=zi(f,s,0,null),e=Kr(e,s,r,null),u.return=n,e.return=n,u.sibling=e,n.child=u,n.child.memoizedState=Ga(r),n.memoizedState=Wa,e):Ya(n,f));if(c=e.memoizedState,c!==null&&(h=c.dehydrated,h!==null))return p0(e,n,f,s,h,c,r);if(u){u=s.fallback,f=n.mode,c=e.child,h=c.sibling;var x={mode:"hidden",children:s.children};return(f&1)===0&&n.child!==c?(s=n.child,s.childLanes=0,s.pendingProps=x,n.deletions=null):(s=jr(c,x),s.subtreeFlags=c.subtreeFlags&14680064),h!==null?u=jr(h,u):(u=Kr(u,f,r,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,s=u,u=n.child,f=e.child.memoizedState,f=f===null?Ga(r):{baseLanes:f.baseLanes|r,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=e.childLanes&~r,n.memoizedState=Wa,s}return u=e.child,e=u.sibling,s=jr(u,{mode:"visible",children:s.children}),(n.mode&1)===0&&(s.lanes=r),s.return=n,s.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=s,n.memoizedState=null,s}function Ya(e,n){return n=zi({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function ji(e,n,r,s){return s!==null&&ba(s),xo(n,e.child,null,r),e=Ya(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function p0(e,n,r,s,c,u,f){if(r)return n.flags&256?(n.flags&=-257,s=Ba(Error(i(422))),ji(e,n,f,s)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(u=s.fallback,c=n.mode,s=zi({mode:"visible",children:s.children},c,0,null),u=Kr(u,c,f,null),u.flags|=2,s.return=n,u.return=n,s.sibling=u,n.child=s,(n.mode&1)!==0&&xo(n,e.child,null,f),n.child.memoizedState=Ga(f),n.memoizedState=Wa,u);if((n.mode&1)===0)return ji(e,n,f,null);if(c.data==="$!"){if(s=c.nextSibling&&c.nextSibling.dataset,s)var h=s.dgst;return s=h,u=Error(i(419)),s=Ba(u,s,void 0),ji(e,n,f,s)}if(h=(f&e.childLanes)!==0,Zt||h){if(s=Tt,s!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(s.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Jn(e,c),In(s,e,c,-1))}return cc(),s=Ba(Error(i(421))),ji(e,n,f,s)}return c.data==="$?"?(n.flags|=128,n.child=e.child,n=j0.bind(null,e),c._reactRetry=n,null):(e=u.treeContext,sn=mr(c.nextSibling),on=n,lt=!0,En=null,e!==null&&(pn[hn++]=Kn,pn[hn++]=Xn,pn[hn++]=Br,Kn=e.id,Xn=e.overflow,Br=n),n=Ya(n,s.children),n.flags|=4096,n)}function jf(e,n,r){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),Ca(e.return,n,r)}function qa(e,n,r,s,c){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:r,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=s,u.tail=r,u.tailMode=c)}function Nf(e,n,r){var s=n.pendingProps,c=s.revealOrder,u=s.tail;if(Yt(e,n,s.children,r),s=at.current,(s&2)!==0)s=s&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&jf(e,r,n);else if(e.tag===19)jf(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}s&=1}if(et(at,s),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(r=n.child,c=null;r!==null;)e=r.alternate,e!==null&&vi(e)===null&&(c=r),r=r.sibling;r=c,r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null),qa(n,!1,c,r,u);break;case"backwards":for(r=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&vi(e)===null){n.child=c;break}e=c.sibling,c.sibling=r,r=c,c=e}qa(n,!0,r,null,u);break;case"together":qa(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ni(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function er(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Gr|=n.lanes,(r&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(i(153));if(n.child!==null){for(e=n.child,r=jr(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=jr(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function h0(e,n,r){switch(n.tag){case 3:kf(n),go();break;case 5:Dd(n);break;case 1:Jt(n.type)&&ci(n);break;case 4:Na(n,n.stateNode.containerInfo);break;case 10:var s=n.type._context,c=n.memoizedProps.value;et(mi,s._currentValue),s._currentValue=c;break;case 13:if(s=n.memoizedState,s!==null)return s.dehydrated!==null?(et(at,at.current&1),n.flags|=128,null):(r&n.child.childLanes)!==0?Ef(e,n,r):(et(at,at.current&1),e=er(e,n,r),e!==null?e.sibling:null);et(at,at.current&1);break;case 19:if(s=(r&n.childLanes)!==0,(e.flags&128)!==0){if(s)return Nf(e,n,r);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),et(at,at.current),s)break;return null;case 22:case 23:return n.lanes=0,bf(e,n,r)}return er(e,n,r)}var _f,Qa,If,Tf;_f=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},Qa=function(){},If=function(e,n,r,s){var c=e.memoizedProps;if(c!==s){e=n.stateNode,Vr(zn.current);var u=null;switch(r){case"input":c=ht(e,c),s=ht(e,s),u=[];break;case"select":c=$({},c,{value:void 0}),s=$({},s,{value:void 0}),u=[];break;case"textarea":c=mt(e,c),s=mt(e,s),u=[];break;default:typeof c.onClick!="function"&&typeof s.onClick=="function"&&(e.onclick=ii)}Ye(r,s);var f;r=null;for(C in c)if(!s.hasOwnProperty(C)&&c.hasOwnProperty(C)&&c[C]!=null)if(C==="style"){var h=c[C];for(f in h)h.hasOwnProperty(f)&&(r||(r={}),r[f]="")}else C!=="dangerouslySetInnerHTML"&&C!=="children"&&C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&C!=="autoFocus"&&(d.hasOwnProperty(C)?u||(u=[]):(u=u||[]).push(C,null));for(C in s){var x=s[C];if(h=c!=null?c[C]:void 0,s.hasOwnProperty(C)&&x!==h&&(x!=null||h!=null))if(C==="style")if(h){for(f in h)!h.hasOwnProperty(f)||x&&x.hasOwnProperty(f)||(r||(r={}),r[f]="");for(f in x)x.hasOwnProperty(f)&&h[f]!==x[f]&&(r||(r={}),r[f]=x[f])}else r||(u||(u=[]),u.push(C,r)),r=x;else C==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,h=h?h.__html:void 0,x!=null&&h!==x&&(u=u||[]).push(C,x)):C==="children"?typeof x!="string"&&typeof x!="number"||(u=u||[]).push(C,""+x):C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&(d.hasOwnProperty(C)?(x!=null&&C==="onScroll"&&rt("scroll",e),u||h===x||(u=[])):(u=u||[]).push(C,x))}r&&(u=u||[]).push("style",r);var C=u;(n.updateQueue=C)&&(n.flags|=4)}},Tf=function(e,n,r,s){r!==s&&(n.flags|=4)};function ms(e,n){if(!lt)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var s=null;r!==null;)r.alternate!==null&&(s=r),r=r.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Ut(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,s=0;if(n)for(var c=e.child;c!==null;)r|=c.lanes|c.childLanes,s|=c.subtreeFlags&14680064,s|=c.flags&14680064,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)r|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=s,e.childLanes=r,n}function m0(e,n,r){var s=n.pendingProps;switch(xa(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ut(n),null;case 1:return Jt(n.type)&&ai(),Ut(n),null;case 3:return s=n.stateNode,bo(),ot(Xt),ot(Dt),Ta(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(pi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,En!==null&&(ic(En),En=null))),Qa(e,n),Ut(n),null;case 5:_a(n);var c=Vr(us.current);if(r=n.type,e!==null&&n.stateNode!=null)If(e,n,r,s,c),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!s){if(n.stateNode===null)throw Error(i(166));return Ut(n),null}if(e=Vr(zn.current),pi(n)){s=n.stateNode,r=n.type;var u=n.memoizedProps;switch(s[Fn]=n,s[ss]=u,e=(n.mode&1)!==0,r){case"dialog":rt("cancel",s),rt("close",s);break;case"iframe":case"object":case"embed":rt("load",s);break;case"video":case"audio":for(c=0;c<ns.length;c++)rt(ns[c],s);break;case"source":rt("error",s);break;case"img":case"image":case"link":rt("error",s),rt("load",s);break;case"details":rt("toggle",s);break;case"input":wn(s,u),rt("invalid",s);break;case"select":s._wrapperState={wasMultiple:!!u.multiple},rt("invalid",s);break;case"textarea":Ot(s,u),rt("invalid",s)}Ye(r,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var h=u[f];f==="children"?typeof h=="string"?s.textContent!==h&&(u.suppressHydrationWarning!==!0&&si(s.textContent,h,e),c=["children",h]):typeof h=="number"&&s.textContent!==""+h&&(u.suppressHydrationWarning!==!0&&si(s.textContent,h,e),c=["children",""+h]):d.hasOwnProperty(f)&&h!=null&&f==="onScroll"&&rt("scroll",s)}switch(r){case"input":ut(s),Rt(s,u,!0);break;case"textarea":ut(s),Gt(s);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(s.onclick=ii)}s=c,n.updateQueue=s,s!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Pt(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof s.is=="string"?e=f.createElement(r,{is:s.is}):(e=f.createElement(r),r==="select"&&(f=e,s.multiple?f.multiple=!0:s.size&&(f.size=s.size))):e=f.createElementNS(e,r),e[Fn]=n,e[ss]=s,_f(e,n,!1,!1),n.stateNode=e;e:{switch(f=Ln(r,s),r){case"dialog":rt("cancel",e),rt("close",e),c=s;break;case"iframe":case"object":case"embed":rt("load",e),c=s;break;case"video":case"audio":for(c=0;c<ns.length;c++)rt(ns[c],e);c=s;break;case"source":rt("error",e),c=s;break;case"img":case"image":case"link":rt("error",e),rt("load",e),c=s;break;case"details":rt("toggle",e),c=s;break;case"input":wn(e,s),c=ht(e,s),rt("invalid",e);break;case"option":c=s;break;case"select":e._wrapperState={wasMultiple:!!s.multiple},c=$({},s,{value:void 0}),rt("invalid",e);break;case"textarea":Ot(e,s),c=mt(e,s),rt("invalid",e);break;default:c=s}Ye(r,c),h=c;for(u in h)if(h.hasOwnProperty(u)){var x=h[u];u==="style"?$n(e,x):u==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,x!=null&&Je(e,x)):u==="children"?typeof x=="string"?(r!=="textarea"||x!=="")&&it(e,x):typeof x=="number"&&it(e,""+x):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?x!=null&&u==="onScroll"&&rt("scroll",e):x!=null&&te(e,u,x,f))}switch(r){case"input":ut(e),Rt(e,s,!1);break;case"textarea":ut(e),Gt(e);break;case"option":s.value!=null&&e.setAttribute("value",""+Y(s.value));break;case"select":e.multiple=!!s.multiple,u=s.value,u!=null?ft(e,!!s.multiple,u,!1):s.defaultValue!=null&&ft(e,!!s.multiple,s.defaultValue,!0);break;default:typeof c.onClick=="function"&&(e.onclick=ii)}switch(r){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}}s&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Ut(n),null;case 6:if(e&&n.stateNode!=null)Tf(e,n,e.memoizedProps,s);else{if(typeof s!="string"&&n.stateNode===null)throw Error(i(166));if(r=Vr(us.current),Vr(zn.current),pi(n)){if(s=n.stateNode,r=n.memoizedProps,s[Fn]=n,(u=s.nodeValue!==r)&&(e=on,e!==null))switch(e.tag){case 3:si(s.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&si(s.nodeValue,r,(e.mode&1)!==0)}u&&(n.flags|=4)}else s=(r.nodeType===9?r:r.ownerDocument).createTextNode(s),s[Fn]=n,n.stateNode=s}return Ut(n),null;case 13:if(ot(at),s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(lt&&sn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Rd(),go(),n.flags|=98560,u=!1;else if(u=pi(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Fn]=n}else go(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ut(n),u=!1}else En!==null&&(ic(En),En=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=r,n):(s=s!==null,s!==(e!==null&&e.memoizedState!==null)&&s&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(at.current&1)!==0?Et===0&&(Et=3):cc())),n.updateQueue!==null&&(n.flags|=4),Ut(n),null);case 4:return bo(),Qa(e,n),e===null&&rs(n.stateNode.containerInfo),Ut(n),null;case 10:return ka(n.type._context),Ut(n),null;case 17:return Jt(n.type)&&ai(),Ut(n),null;case 19:if(ot(at),u=n.memoizedState,u===null)return Ut(n),null;if(s=(n.flags&128)!==0,f=u.rendering,f===null)if(s)ms(u,!1);else{if(Et!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=vi(e),f!==null){for(n.flags|=128,ms(u,!1),s=f.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),n.subtreeFlags=0,s=r,r=n.child;r!==null;)u=r,e=s,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,e=f.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return et(at,at.current&1|2),n.child}e=e.sibling}u.tail!==null&&Qe()>Co&&(n.flags|=128,s=!0,ms(u,!1),n.lanes=4194304)}else{if(!s)if(e=vi(f),e!==null){if(n.flags|=128,s=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),ms(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!lt)return Ut(n),null}else 2*Qe()-u.renderingStartTime>Co&&r!==1073741824&&(n.flags|=128,s=!0,ms(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(r=u.last,r!==null?r.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=Qe(),n.sibling=null,r=at.current,et(at,s?r&1|2:r&1),n):(Ut(n),null);case 22:case 23:return ac(),s=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==s&&(n.flags|=8192),s&&(n.mode&1)!==0?(ln&1073741824)!==0&&(Ut(n),n.subtreeFlags&6&&(n.flags|=8192)):Ut(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function g0(e,n){switch(xa(n),n.tag){case 1:return Jt(n.type)&&ai(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return bo(),ot(Xt),ot(Dt),Ta(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return _a(n),null;case 13:if(ot(at),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(i(340));go()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ot(at),null;case 4:return bo(),null;case 10:return ka(n.type._context),null;case 22:case 23:return ac(),null;case 24:return null;default:return null}}var _i=!1,Ht=!1,x0=typeof WeakSet=="function"?WeakSet:Set,le=null;function So(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(s){dt(e,n,s)}else r.current=null}function Ka(e,n,r){try{r()}catch(s){dt(e,n,s)}}var Af=!1;function y0(e,n){if(aa=qs,e=ad(),ea(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var s=r.getSelection&&r.getSelection();if(s&&s.rangeCount!==0){r=s.anchorNode;var c=s.anchorOffset,u=s.focusNode;s=s.focusOffset;try{r.nodeType,u.nodeType}catch{r=null;break e}var f=0,h=-1,x=-1,C=0,F=0,U=e,O=null;t:for(;;){for(var re;U!==r||c!==0&&U.nodeType!==3||(h=f+c),U!==u||s!==0&&U.nodeType!==3||(x=f+s),U.nodeType===3&&(f+=U.nodeValue.length),(re=U.firstChild)!==null;)O=U,U=re;for(;;){if(U===e)break t;if(O===r&&++C===c&&(h=f),O===u&&++F===s&&(x=f),(re=U.nextSibling)!==null)break;U=O,O=U.parentNode}U=re}r=h===-1||x===-1?null:{start:h,end:x}}else r=null}r=r||{start:0,end:0}}else r=null;for(ca={focusedElem:e,selectionRange:r},qs=!1,le=n;le!==null;)if(n=le,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,le=e;else for(;le!==null;){n=le;try{var ce=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(ce!==null){var de=ce.memoizedProps,pt=ce.memoizedState,S=n.stateNode,b=S.getSnapshotBeforeUpdate(n.elementType===n.type?de:jn(n.type,de),pt);S.__reactInternalSnapshotBeforeUpdate=b}break;case 3:var k=n.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(H){dt(n,n.return,H)}if(e=n.sibling,e!==null){e.return=n.return,le=e;break}le=n.return}return ce=Af,Af=!1,ce}function gs(e,n,r){var s=n.updateQueue;if(s=s!==null?s.lastEffect:null,s!==null){var c=s=s.next;do{if((c.tag&e)===e){var u=c.destroy;c.destroy=void 0,u!==void 0&&Ka(n,r,u)}c=c.next}while(c!==s)}}function Ii(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var s=r.create;r.destroy=s()}r=r.next}while(r!==n)}}function Xa(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function Rf(e){var n=e.alternate;n!==null&&(e.alternate=null,Rf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Fn],delete n[ss],delete n[pa],delete n[e0],delete n[t0])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function $f(e){return e.tag===5||e.tag===3||e.tag===4}function Lf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$f(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ja(e,n,r){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=ii));else if(s!==4&&(e=e.child,e!==null))for(Ja(e,n,r),e=e.sibling;e!==null;)Ja(e,n,r),e=e.sibling}function Za(e,n,r){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(s!==4&&(e=e.child,e!==null))for(Za(e,n,r),e=e.sibling;e!==null;)Za(e,n,r),e=e.sibling}var $t=null,Nn=!1;function wr(e,n,r){for(r=r.child;r!==null;)Mf(e,n,r),r=r.sibling}function Mf(e,n,r){if(Pn&&typeof Pn.onCommitFiberUnmount=="function")try{Pn.onCommitFiberUnmount(Us,r)}catch{}switch(r.tag){case 5:Ht||So(r,n);case 6:var s=$t,c=Nn;$t=null,wr(e,n,r),$t=s,Nn=c,$t!==null&&(Nn?(e=$t,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):$t.removeChild(r.stateNode));break;case 18:$t!==null&&(Nn?(e=$t,r=r.stateNode,e.nodeType===8?fa(e.parentNode,r):e.nodeType===1&&fa(e,r),qo(e)):fa($t,r.stateNode));break;case 4:s=$t,c=Nn,$t=r.stateNode.containerInfo,Nn=!0,wr(e,n,r),$t=s,Nn=c;break;case 0:case 11:case 14:case 15:if(!Ht&&(s=r.updateQueue,s!==null&&(s=s.lastEffect,s!==null))){c=s=s.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&Ka(r,n,f),c=c.next}while(c!==s)}wr(e,n,r);break;case 1:if(!Ht&&(So(r,n),s=r.stateNode,typeof s.componentWillUnmount=="function"))try{s.props=r.memoizedProps,s.state=r.memoizedState,s.componentWillUnmount()}catch(h){dt(r,n,h)}wr(e,n,r);break;case 21:wr(e,n,r);break;case 22:r.mode&1?(Ht=(s=Ht)||r.memoizedState!==null,wr(e,n,r),Ht=s):wr(e,n,r);break;default:wr(e,n,r)}}function Of(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new x0),n.forEach(function(s){var c=N0.bind(null,e,s);r.has(s)||(r.add(s),s.then(c,c))})}}function _n(e,n){var r=n.deletions;if(r!==null)for(var s=0;s<r.length;s++){var c=r[s];try{var u=e,f=n,h=f;e:for(;h!==null;){switch(h.tag){case 5:$t=h.stateNode,Nn=!1;break e;case 3:$t=h.stateNode.containerInfo,Nn=!0;break e;case 4:$t=h.stateNode.containerInfo,Nn=!0;break e}h=h.return}if($t===null)throw Error(i(160));Mf(u,f,c),$t=null,Nn=!1;var x=c.alternate;x!==null&&(x.return=null),c.return=null}catch(C){dt(c,n,C)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Pf(n,e),n=n.sibling}function Pf(e,n){var r=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(_n(n,e),Bn(e),s&4){try{gs(3,e,e.return),Ii(3,e)}catch(de){dt(e,e.return,de)}try{gs(5,e,e.return)}catch(de){dt(e,e.return,de)}}break;case 1:_n(n,e),Bn(e),s&512&&r!==null&&So(r,r.return);break;case 5:if(_n(n,e),Bn(e),s&512&&r!==null&&So(r,r.return),e.flags&32){var c=e.stateNode;try{it(c,"")}catch(de){dt(e,e.return,de)}}if(s&4&&(c=e.stateNode,c!=null)){var u=e.memoizedProps,f=r!==null?r.memoizedProps:u,h=e.type,x=e.updateQueue;if(e.updateQueue=null,x!==null)try{h==="input"&&u.type==="radio"&&u.name!=null&&cn(c,u),Ln(h,f);var C=Ln(h,u);for(f=0;f<x.length;f+=2){var F=x[f],U=x[f+1];F==="style"?$n(c,U):F==="dangerouslySetInnerHTML"?Je(c,U):F==="children"?it(c,U):te(c,F,U,C)}switch(h){case"input":qe(c,u);break;case"textarea":gt(c,u);break;case"select":var O=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var re=u.value;re!=null?ft(c,!!u.multiple,re,!1):O!==!!u.multiple&&(u.defaultValue!=null?ft(c,!!u.multiple,u.defaultValue,!0):ft(c,!!u.multiple,u.multiple?[]:"",!1))}c[ss]=u}catch(de){dt(e,e.return,de)}}break;case 6:if(_n(n,e),Bn(e),s&4){if(e.stateNode===null)throw Error(i(162));c=e.stateNode,u=e.memoizedProps;try{c.nodeValue=u}catch(de){dt(e,e.return,de)}}break;case 3:if(_n(n,e),Bn(e),s&4&&r!==null&&r.memoizedState.isDehydrated)try{qo(n.containerInfo)}catch(de){dt(e,e.return,de)}break;case 4:_n(n,e),Bn(e);break;case 13:_n(n,e),Bn(e),c=e.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(nc=Qe())),s&4&&Of(e);break;case 22:if(F=r!==null&&r.memoizedState!==null,e.mode&1?(Ht=(C=Ht)||F,_n(n,e),Ht=C):_n(n,e),Bn(e),s&8192){if(C=e.memoizedState!==null,(e.stateNode.isHidden=C)&&!F&&(e.mode&1)!==0)for(le=e,F=e.child;F!==null;){for(U=le=F;le!==null;){switch(O=le,re=O.child,O.tag){case 0:case 11:case 14:case 15:gs(4,O,O.return);break;case 1:So(O,O.return);var ce=O.stateNode;if(typeof ce.componentWillUnmount=="function"){s=O,r=O.return;try{n=s,ce.props=n.memoizedProps,ce.state=n.memoizedState,ce.componentWillUnmount()}catch(de){dt(s,r,de)}}break;case 5:So(O,O.return);break;case 22:if(O.memoizedState!==null){Df(U);continue}}re!==null?(re.return=O,le=re):Df(U)}F=F.sibling}e:for(F=null,U=e;;){if(U.tag===5){if(F===null){F=U;try{c=U.stateNode,C?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(h=U.stateNode,x=U.memoizedProps.style,f=x!=null&&x.hasOwnProperty("display")?x.display:null,h.style.display=tt("display",f))}catch(de){dt(e,e.return,de)}}}else if(U.tag===6){if(F===null)try{U.stateNode.nodeValue=C?"":U.memoizedProps}catch(de){dt(e,e.return,de)}}else if((U.tag!==22&&U.tag!==23||U.memoizedState===null||U===e)&&U.child!==null){U.child.return=U,U=U.child;continue}if(U===e)break e;for(;U.sibling===null;){if(U.return===null||U.return===e)break e;F===U&&(F=null),U=U.return}F===U&&(F=null),U.sibling.return=U.return,U=U.sibling}}break;case 19:_n(n,e),Bn(e),s&4&&Of(e);break;case 21:break;default:_n(n,e),Bn(e)}}function Bn(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if($f(r)){var s=r;break e}r=r.return}throw Error(i(160))}switch(s.tag){case 5:var c=s.stateNode;s.flags&32&&(it(c,""),s.flags&=-33);var u=Lf(e);Za(e,u,c);break;case 3:case 4:var f=s.stateNode.containerInfo,h=Lf(e);Ja(e,h,f);break;default:throw Error(i(161))}}catch(x){dt(e,e.return,x)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function v0(e,n,r){le=e,Ff(e)}function Ff(e,n,r){for(var s=(e.mode&1)!==0;le!==null;){var c=le,u=c.child;if(c.tag===22&&s){var f=c.memoizedState!==null||_i;if(!f){var h=c.alternate,x=h!==null&&h.memoizedState!==null||Ht;h=_i;var C=Ht;if(_i=f,(Ht=x)&&!C)for(le=c;le!==null;)f=le,x=f.child,f.tag===22&&f.memoizedState!==null?Bf(c):x!==null?(x.return=f,le=x):Bf(c);for(;u!==null;)le=u,Ff(u),u=u.sibling;le=c,_i=h,Ht=C}zf(e)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,le=u):zf(e)}}function zf(e){for(;le!==null;){var n=le;if((n.flags&8772)!==0){var r=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Ht||Ii(5,n);break;case 1:var s=n.stateNode;if(n.flags&4&&!Ht)if(r===null)s.componentDidMount();else{var c=n.elementType===n.type?r.memoizedProps:jn(n.type,r.memoizedProps);s.componentDidUpdate(c,r.memoizedState,s.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&zd(n,u,s);break;case 3:var f=n.updateQueue;if(f!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}zd(n,f,r)}break;case 5:var h=n.stateNode;if(r===null&&n.flags&4){r=h;var x=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":x.autoFocus&&r.focus();break;case"img":x.src&&(r.src=x.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var C=n.alternate;if(C!==null){var F=C.memoizedState;if(F!==null){var U=F.dehydrated;U!==null&&qo(U)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}Ht||n.flags&512&&Xa(n)}catch(O){dt(n,n.return,O)}}if(n===e){le=null;break}if(r=n.sibling,r!==null){r.return=n.return,le=r;break}le=n.return}}function Df(e){for(;le!==null;){var n=le;if(n===e){le=null;break}var r=n.sibling;if(r!==null){r.return=n.return,le=r;break}le=n.return}}function Bf(e){for(;le!==null;){var n=le;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{Ii(4,n)}catch(x){dt(n,r,x)}break;case 1:var s=n.stateNode;if(typeof s.componentDidMount=="function"){var c=n.return;try{s.componentDidMount()}catch(x){dt(n,c,x)}}var u=n.return;try{Xa(n)}catch(x){dt(n,u,x)}break;case 5:var f=n.return;try{Xa(n)}catch(x){dt(n,f,x)}}}catch(x){dt(n,n.return,x)}if(n===e){le=null;break}var h=n.sibling;if(h!==null){h.return=n.return,le=h;break}le=n.return}}var b0=Math.ceil,Ti=Ne.ReactCurrentDispatcher,ec=Ne.ReactCurrentOwner,xn=Ne.ReactCurrentBatchConfig,Be=0,Tt=null,xt=null,Lt=0,ln=0,ko=gr(0),Et=0,xs=null,Gr=0,Ai=0,tc=0,ys=null,en=null,nc=0,Co=1/0,tr=null,Ri=!1,rc=null,Sr=null,$i=!1,kr=null,Li=0,vs=0,oc=null,Mi=-1,Oi=0;function qt(){return(Be&6)!==0?Qe():Mi!==-1?Mi:Mi=Qe()}function Cr(e){return(e.mode&1)===0?1:(Be&2)!==0&&Lt!==0?Lt&-Lt:r0.transition!==null?(Oi===0&&(Oi=$u()),Oi):(e=Ke,e!==0||(e=window.event,e=e===void 0?16:Uu(e.type)),e)}function In(e,n,r,s){if(50<vs)throw vs=0,oc=null,Error(i(185));Ho(e,r,s),((Be&2)===0||e!==Tt)&&(e===Tt&&((Be&2)===0&&(Ai|=r),Et===4&&Er(e,Lt)),tn(e,s),r===1&&Be===0&&(n.mode&1)===0&&(Co=Qe()+500,ui&&yr()))}function tn(e,n){var r=e.callbackNode;rm(e,n);var s=Ws(e,e===Tt?Lt:0);if(s===0)r!==null&&kt(r),e.callbackNode=null,e.callbackPriority=0;else if(n=s&-s,e.callbackPriority!==n){if(r!=null&&kt(r),n===1)e.tag===0?n0(Hf.bind(null,e)):Nd(Hf.bind(null,e)),Jm(function(){(Be&6)===0&&yr()}),r=null;else{switch(Lu(s)){case 1:r=Pl;break;case 4:r=Au;break;case 16:r=Bs;break;case 536870912:r=Ru;break;default:r=Bs}r=Xf(r,Uf.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function Uf(e,n){if(Mi=-1,Oi=0,(Be&6)!==0)throw Error(i(327));var r=e.callbackNode;if(Eo()&&e.callbackNode!==r)return null;var s=Ws(e,e===Tt?Lt:0);if(s===0)return null;if((s&30)!==0||(s&e.expiredLanes)!==0||n)n=Pi(e,s);else{n=s;var c=Be;Be|=2;var u=Wf();(Tt!==e||Lt!==n)&&(tr=null,Co=Qe()+500,qr(e,n));do try{k0();break}catch(h){Vf(e,h)}while(!0);Sa(),Ti.current=u,Be=c,xt!==null?n=0:(Tt=null,Lt=0,n=Et)}if(n!==0){if(n===2&&(c=Fl(e),c!==0&&(s=c,n=sc(e,c))),n===1)throw r=xs,qr(e,0),Er(e,s),tn(e,Qe()),r;if(n===6)Er(e,s);else{if(c=e.current.alternate,(s&30)===0&&!w0(c)&&(n=Pi(e,s),n===2&&(u=Fl(e),u!==0&&(s=u,n=sc(e,u))),n===1))throw r=xs,qr(e,0),Er(e,s),tn(e,Qe()),r;switch(e.finishedWork=c,e.finishedLanes=s,n){case 0:case 1:throw Error(i(345));case 2:Qr(e,en,tr);break;case 3:if(Er(e,s),(s&130023424)===s&&(n=nc+500-Qe(),10<n)){if(Ws(e,0)!==0)break;if(c=e.suspendedLanes,(c&s)!==s){qt(),e.pingedLanes|=e.suspendedLanes&c;break}e.timeoutHandle=da(Qr.bind(null,e,en,tr),n);break}Qr(e,en,tr);break;case 4:if(Er(e,s),(s&4194240)===s)break;for(n=e.eventTimes,c=-1;0<s;){var f=31-kn(s);u=1<<f,f=n[f],f>c&&(c=f),s&=~u}if(s=c,s=Qe()-s,s=(120>s?120:480>s?480:1080>s?1080:1920>s?1920:3e3>s?3e3:4320>s?4320:1960*b0(s/1960))-s,10<s){e.timeoutHandle=da(Qr.bind(null,e,en,tr),s);break}Qr(e,en,tr);break;case 5:Qr(e,en,tr);break;default:throw Error(i(329))}}}return tn(e,Qe()),e.callbackNode===r?Uf.bind(null,e):null}function sc(e,n){var r=ys;return e.current.memoizedState.isDehydrated&&(qr(e,n).flags|=256),e=Pi(e,n),e!==2&&(n=en,en=r,n!==null&&ic(n)),e}function ic(e){en===null?en=e:en.push.apply(en,e)}function w0(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var s=0;s<r.length;s++){var c=r[s],u=c.getSnapshot;c=c.value;try{if(!Cn(u(),c))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Er(e,n){for(n&=~tc,n&=~Ai,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-kn(n),s=1<<r;e[r]=-1,n&=~s}}function Hf(e){if((Be&6)!==0)throw Error(i(327));Eo();var n=Ws(e,0);if((n&1)===0)return tn(e,Qe()),null;var r=Pi(e,n);if(e.tag!==0&&r===2){var s=Fl(e);s!==0&&(n=s,r=sc(e,s))}if(r===1)throw r=xs,qr(e,0),Er(e,n),tn(e,Qe()),r;if(r===6)throw Error(i(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Qr(e,en,tr),tn(e,Qe()),null}function lc(e,n){var r=Be;Be|=1;try{return e(n)}finally{Be=r,Be===0&&(Co=Qe()+500,ui&&yr())}}function Yr(e){kr!==null&&kr.tag===0&&(Be&6)===0&&Eo();var n=Be;Be|=1;var r=xn.transition,s=Ke;try{if(xn.transition=null,Ke=1,e)return e()}finally{Ke=s,xn.transition=r,Be=n,(Be&6)===0&&yr()}}function ac(){ln=ko.current,ot(ko)}function qr(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,Xm(r)),xt!==null)for(r=xt.return;r!==null;){var s=r;switch(xa(s),s.tag){case 1:s=s.type.childContextTypes,s!=null&&ai();break;case 3:bo(),ot(Xt),ot(Dt),Ta();break;case 5:_a(s);break;case 4:bo();break;case 13:ot(at);break;case 19:ot(at);break;case 10:ka(s.type._context);break;case 22:case 23:ac()}r=r.return}if(Tt=e,xt=e=jr(e.current,null),Lt=ln=n,Et=0,xs=null,tc=Ai=Gr=0,en=ys=null,Hr!==null){for(n=0;n<Hr.length;n++)if(r=Hr[n],s=r.interleaved,s!==null){r.interleaved=null;var c=s.next,u=r.pending;if(u!==null){var f=u.next;u.next=c,s.next=f}r.pending=s}Hr=null}return e}function Vf(e,n){do{var r=xt;try{if(Sa(),bi.current=Ci,wi){for(var s=ct.memoizedState;s!==null;){var c=s.queue;c!==null&&(c.pending=null),s=s.next}wi=!1}if(Wr=0,It=Ct=ct=null,ds=!1,fs=0,ec.current=null,r===null||r.return===null){Et=1,xs=n,xt=null;break}e:{var u=e,f=r.return,h=r,x=n;if(n=Lt,h.flags|=32768,x!==null&&typeof x=="object"&&typeof x.then=="function"){var C=x,F=h,U=F.tag;if((F.mode&1)===0&&(U===0||U===11||U===15)){var O=F.alternate;O?(F.updateQueue=O.updateQueue,F.memoizedState=O.memoizedState,F.lanes=O.lanes):(F.updateQueue=null,F.memoizedState=null)}var re=mf(f);if(re!==null){re.flags&=-257,gf(re,f,h,u,n),re.mode&1&&hf(u,C,n),n=re,x=C;var ce=n.updateQueue;if(ce===null){var de=new Set;de.add(x),n.updateQueue=de}else ce.add(x);break e}else{if((n&1)===0){hf(u,C,n),cc();break e}x=Error(i(426))}}else if(lt&&h.mode&1){var pt=mf(f);if(pt!==null){(pt.flags&65536)===0&&(pt.flags|=256),gf(pt,f,h,u,n),ba(wo(x,h));break e}}u=x=wo(x,h),Et!==4&&(Et=2),ys===null?ys=[u]:ys.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var S=ff(u,x,n);Fd(u,S);break e;case 1:h=x;var b=u.type,k=u.stateNode;if((u.flags&128)===0&&(typeof b.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(Sr===null||!Sr.has(k)))){u.flags|=65536,n&=-n,u.lanes|=n;var H=pf(u,h,n);Fd(u,H);break e}}u=u.return}while(u!==null)}Yf(r)}catch(pe){n=pe,xt===r&&r!==null&&(xt=r=r.return);continue}break}while(!0)}function Wf(){var e=Ti.current;return Ti.current=Ci,e===null?Ci:e}function cc(){(Et===0||Et===3||Et===2)&&(Et=4),Tt===null||(Gr&268435455)===0&&(Ai&268435455)===0||Er(Tt,Lt)}function Pi(e,n){var r=Be;Be|=2;var s=Wf();(Tt!==e||Lt!==n)&&(tr=null,qr(e,n));do try{S0();break}catch(c){Vf(e,c)}while(!0);if(Sa(),Be=r,Ti.current=s,xt!==null)throw Error(i(261));return Tt=null,Lt=0,Et}function S0(){for(;xt!==null;)Gf(xt)}function k0(){for(;xt!==null&&!Sn();)Gf(xt)}function Gf(e){var n=Kf(e.alternate,e,ln);e.memoizedProps=e.pendingProps,n===null?Yf(e):xt=n,ec.current=null}function Yf(e){var n=e;do{var r=n.alternate;if(e=n.return,(n.flags&32768)===0){if(r=m0(r,n,ln),r!==null){xt=r;return}}else{if(r=g0(r,n),r!==null){r.flags&=32767,xt=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Et=6,xt=null;return}}if(n=n.sibling,n!==null){xt=n;return}xt=n=e}while(n!==null);Et===0&&(Et=5)}function Qr(e,n,r){var s=Ke,c=xn.transition;try{xn.transition=null,Ke=1,C0(e,n,r,s)}finally{xn.transition=c,Ke=s}return null}function C0(e,n,r,s){do Eo();while(kr!==null);if((Be&6)!==0)throw Error(i(327));r=e.finishedWork;var c=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(i(177));e.callbackNode=null,e.callbackPriority=0;var u=r.lanes|r.childLanes;if(om(e,u),e===Tt&&(xt=Tt=null,Lt=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||$i||($i=!0,Xf(Bs,function(){return Eo(),null})),u=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||u){u=xn.transition,xn.transition=null;var f=Ke;Ke=1;var h=Be;Be|=4,ec.current=null,y0(e,r),Pf(r,e),Vm(ca),qs=!!aa,ca=aa=null,e.current=r,v0(r),Fr(),Be=h,Ke=f,xn.transition=u}else e.current=r;if($i&&($i=!1,kr=e,Li=c),u=e.pendingLanes,u===0&&(Sr=null),Jh(r.stateNode),tn(e,Qe()),n!==null)for(s=e.onRecoverableError,r=0;r<n.length;r++)c=n[r],s(c.value,{componentStack:c.stack,digest:c.digest});if(Ri)throw Ri=!1,e=rc,rc=null,e;return(Li&1)!==0&&e.tag!==0&&Eo(),u=e.pendingLanes,(u&1)!==0?e===oc?vs++:(vs=0,oc=e):vs=0,yr(),null}function Eo(){if(kr!==null){var e=Lu(Li),n=xn.transition,r=Ke;try{if(xn.transition=null,Ke=16>e?16:e,kr===null)var s=!1;else{if(e=kr,kr=null,Li=0,(Be&6)!==0)throw Error(i(331));var c=Be;for(Be|=4,le=e.current;le!==null;){var u=le,f=u.child;if((le.flags&16)!==0){var h=u.deletions;if(h!==null){for(var x=0;x<h.length;x++){var C=h[x];for(le=C;le!==null;){var F=le;switch(F.tag){case 0:case 11:case 15:gs(8,F,u)}var U=F.child;if(U!==null)U.return=F,le=U;else for(;le!==null;){F=le;var O=F.sibling,re=F.return;if(Rf(F),F===C){le=null;break}if(O!==null){O.return=re,le=O;break}le=re}}}var ce=u.alternate;if(ce!==null){var de=ce.child;if(de!==null){ce.child=null;do{var pt=de.sibling;de.sibling=null,de=pt}while(de!==null)}}le=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,le=f;else e:for(;le!==null;){if(u=le,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:gs(9,u,u.return)}var S=u.sibling;if(S!==null){S.return=u.return,le=S;break e}le=u.return}}var b=e.current;for(le=b;le!==null;){f=le;var k=f.child;if((f.subtreeFlags&2064)!==0&&k!==null)k.return=f,le=k;else e:for(f=b;le!==null;){if(h=le,(h.flags&2048)!==0)try{switch(h.tag){case 0:case 11:case 15:Ii(9,h)}}catch(pe){dt(h,h.return,pe)}if(h===f){le=null;break e}var H=h.sibling;if(H!==null){H.return=h.return,le=H;break e}le=h.return}}if(Be=c,yr(),Pn&&typeof Pn.onPostCommitFiberRoot=="function")try{Pn.onPostCommitFiberRoot(Us,e)}catch{}s=!0}return s}finally{Ke=r,xn.transition=n}}return!1}function qf(e,n,r){n=wo(r,n),n=ff(e,n,1),e=br(e,n,1),n=qt(),e!==null&&(Ho(e,1,n),tn(e,n))}function dt(e,n,r){if(e.tag===3)qf(e,e,r);else for(;n!==null;){if(n.tag===3){qf(n,e,r);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Sr===null||!Sr.has(s))){e=wo(r,e),e=pf(n,e,1),n=br(n,e,1),e=qt(),n!==null&&(Ho(n,1,e),tn(n,e));break}}n=n.return}}function E0(e,n,r){var s=e.pingCache;s!==null&&s.delete(n),n=qt(),e.pingedLanes|=e.suspendedLanes&r,Tt===e&&(Lt&r)===r&&(Et===4||Et===3&&(Lt&130023424)===Lt&&500>Qe()-nc?qr(e,0):tc|=r),tn(e,n)}function Qf(e,n){n===0&&((e.mode&1)===0?n=1:(n=Vs,Vs<<=1,(Vs&130023424)===0&&(Vs=4194304)));var r=qt();e=Jn(e,n),e!==null&&(Ho(e,n,r),tn(e,r))}function j0(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),Qf(e,r)}function N0(e,n){var r=0;switch(e.tag){case 13:var s=e.stateNode,c=e.memoizedState;c!==null&&(r=c.retryLane);break;case 19:s=e.stateNode;break;default:throw Error(i(314))}s!==null&&s.delete(n),Qf(e,r)}var Kf;Kf=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||Xt.current)Zt=!0;else{if((e.lanes&r)===0&&(n.flags&128)===0)return Zt=!1,h0(e,n,r);Zt=(e.flags&131072)!==0}else Zt=!1,lt&&(n.flags&1048576)!==0&&_d(n,fi,n.index);switch(n.lanes=0,n.tag){case 2:var s=n.type;Ni(e,n),e=n.pendingProps;var c=po(n,Dt.current);vo(n,r),c=$a(null,n,s,e,c,r);var u=La();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Jt(s)?(u=!0,ci(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,ja(n),c.updater=Ei,n.stateNode=c,c._reactInternals=n,Da(n,s,e,r),n=Va(null,n,s,!0,u,r)):(n.tag=0,lt&&u&&ga(n),Yt(null,n,c,r),n=n.child),n;case 16:s=n.elementType;e:{switch(Ni(e,n),e=n.pendingProps,c=s._init,s=c(s._payload),n.type=s,c=n.tag=I0(s),e=jn(s,e),c){case 0:n=Ha(null,n,s,e,r);break e;case 1:n=Sf(null,n,s,e,r);break e;case 11:n=xf(null,n,s,e,r);break e;case 14:n=yf(null,n,s,jn(s.type,e),r);break e}throw Error(i(306,s,""))}return n;case 0:return s=n.type,c=n.pendingProps,c=n.elementType===s?c:jn(s,c),Ha(e,n,s,c,r);case 1:return s=n.type,c=n.pendingProps,c=n.elementType===s?c:jn(s,c),Sf(e,n,s,c,r);case 3:e:{if(kf(n),e===null)throw Error(i(387));s=n.pendingProps,u=n.memoizedState,c=u.element,Pd(e,n),yi(n,s,null,r);var f=n.memoizedState;if(s=f.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=wo(Error(i(423)),n),n=Cf(e,n,s,r,c);break e}else if(s!==c){c=wo(Error(i(424)),n),n=Cf(e,n,s,r,c);break e}else for(sn=mr(n.stateNode.containerInfo.firstChild),on=n,lt=!0,En=null,r=Md(n,null,s,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(go(),s===c){n=er(e,n,r);break e}Yt(e,n,s,r)}n=n.child}return n;case 5:return Dd(n),e===null&&va(n),s=n.type,c=n.pendingProps,u=e!==null?e.memoizedProps:null,f=c.children,ua(s,c)?f=null:u!==null&&ua(s,u)&&(n.flags|=32),wf(e,n),Yt(e,n,f,r),n.child;case 6:return e===null&&va(n),null;case 13:return Ef(e,n,r);case 4:return Na(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=xo(n,null,s,r):Yt(e,n,s,r),n.child;case 11:return s=n.type,c=n.pendingProps,c=n.elementType===s?c:jn(s,c),xf(e,n,s,c,r);case 7:return Yt(e,n,n.pendingProps,r),n.child;case 8:return Yt(e,n,n.pendingProps.children,r),n.child;case 12:return Yt(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(s=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,et(mi,s._currentValue),s._currentValue=f,u!==null)if(Cn(u.value,f)){if(u.children===c.children&&!Xt.current){n=er(e,n,r);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var h=u.dependencies;if(h!==null){f=u.child;for(var x=h.firstContext;x!==null;){if(x.context===s){if(u.tag===1){x=Zn(-1,r&-r),x.tag=2;var C=u.updateQueue;if(C!==null){C=C.shared;var F=C.pending;F===null?x.next=x:(x.next=F.next,F.next=x),C.pending=x}}u.lanes|=r,x=u.alternate,x!==null&&(x.lanes|=r),Ca(u.return,r,n),h.lanes|=r;break}x=x.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=r,h=f.alternate,h!==null&&(h.lanes|=r),Ca(f,r,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}Yt(e,n,c.children,r),n=n.child}return n;case 9:return c=n.type,s=n.pendingProps.children,vo(n,r),c=mn(c),s=s(c),n.flags|=1,Yt(e,n,s,r),n.child;case 14:return s=n.type,c=jn(s,n.pendingProps),c=jn(s.type,c),yf(e,n,s,c,r);case 15:return vf(e,n,n.type,n.pendingProps,r);case 17:return s=n.type,c=n.pendingProps,c=n.elementType===s?c:jn(s,c),Ni(e,n),n.tag=1,Jt(s)?(e=!0,ci(n)):e=!1,vo(n,r),uf(n,s,c),Da(n,s,c,r),Va(null,n,s,!0,e,r);case 19:return Nf(e,n,r);case 22:return bf(e,n,r)}throw Error(i(156,n.tag))};function Xf(e,n){return Yn(e,n)}function _0(e,n,r,s){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yn(e,n,r,s){return new _0(e,n,r,s)}function uc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function I0(e){if(typeof e=="function")return uc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===K)return 11;if(e===Pe)return 14}return 2}function jr(e,n){var r=e.alternate;return r===null?(r=yn(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Fi(e,n,r,s,c,u){var f=2;if(s=e,typeof e=="function")uc(e)&&(f=1);else if(typeof e=="string")f=5;else e:switch(e){case G:return Kr(r.children,c,u,n);case Q:f=8,c|=8;break;case Fe:return e=yn(12,r,n,c|2),e.elementType=Fe,e.lanes=u,e;case ue:return e=yn(13,r,n,c),e.elementType=ue,e.lanes=u,e;case ge:return e=yn(19,r,n,c),e.elementType=ge,e.lanes=u,e;case ae:return zi(r,c,u,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case oe:f=10;break e;case me:f=9;break e;case K:f=11;break e;case Pe:f=14;break e;case Ee:f=16,s=null;break e}throw Error(i(130,e==null?e:typeof e,""))}return n=yn(f,r,n,c),n.elementType=e,n.type=s,n.lanes=u,n}function Kr(e,n,r,s){return e=yn(7,e,s,n),e.lanes=r,e}function zi(e,n,r,s){return e=yn(22,e,s,n),e.elementType=ae,e.lanes=r,e.stateNode={isHidden:!1},e}function dc(e,n,r){return e=yn(6,e,null,n),e.lanes=r,e}function fc(e,n,r){return n=yn(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function T0(e,n,r,s,c){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=zl(0),this.expirationTimes=zl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zl(0),this.identifierPrefix=s,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function pc(e,n,r,s,c,u,f,h,x){return e=new T0(e,n,r,h,x),n===1?(n=1,u===!0&&(n|=8)):n=0,u=yn(3,null,null,n),e.current=u,u.stateNode=e,u.memoizedState={element:s,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},ja(u),e}function A0(e,n,r){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Te,key:s==null?null:""+s,children:e,containerInfo:n,implementation:r}}function Jf(e){if(!e)return xr;e=e._reactInternals;e:{if(q(e)!==e||e.tag!==1)throw Error(i(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Jt(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(e.tag===1){var r=e.type;if(Jt(r))return Ed(e,r,n)}return n}function Zf(e,n,r,s,c,u,f,h,x){return e=pc(r,s,!0,e,c,u,f,h,x),e.context=Jf(null),r=e.current,s=qt(),c=Cr(r),u=Zn(s,c),u.callback=n??null,br(r,u,c),e.current.lanes=c,Ho(e,c,s),tn(e,s),e}function Di(e,n,r,s){var c=n.current,u=qt(),f=Cr(c);return r=Jf(r),n.context===null?n.context=r:n.pendingContext=r,n=Zn(u,f),n.payload={element:e},s=s===void 0?null:s,s!==null&&(n.callback=s),e=br(c,n,f),e!==null&&(In(e,c,f,u),xi(e,c,f)),f}function Bi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ep(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function hc(e,n){ep(e,n),(e=e.alternate)&&ep(e,n)}function R0(){return null}var tp=typeof reportError=="function"?reportError:function(e){console.error(e)};function mc(e){this._internalRoot=e}Ui.prototype.render=mc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(i(409));Di(e,n,null,null)},Ui.prototype.unmount=mc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Yr(function(){Di(null,e,null,null)}),n[qn]=null}};function Ui(e){this._internalRoot=e}Ui.prototype.unstable_scheduleHydration=function(e){if(e){var n=Pu();e={blockedOn:null,target:e,priority:n};for(var r=0;r<fr.length&&n!==0&&n<fr[r].priority;r++);fr.splice(r,0,e),r===0&&Du(e)}};function gc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Hi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function np(){}function $0(e,n,r,s,c){if(c){if(typeof s=="function"){var u=s;s=function(){var C=Bi(f);u.call(C)}}var f=Zf(n,s,e,0,null,!1,!1,"",np);return e._reactRootContainer=f,e[qn]=f.current,rs(e.nodeType===8?e.parentNode:e),Yr(),f}for(;c=e.lastChild;)e.removeChild(c);if(typeof s=="function"){var h=s;s=function(){var C=Bi(x);h.call(C)}}var x=pc(e,0,!1,null,null,!1,!1,"",np);return e._reactRootContainer=x,e[qn]=x.current,rs(e.nodeType===8?e.parentNode:e),Yr(function(){Di(n,x,r,s)}),x}function Vi(e,n,r,s,c){var u=r._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var h=c;c=function(){var x=Bi(f);h.call(x)}}Di(n,f,e,c)}else f=$0(r,n,e,c,s);return Bi(f)}Mu=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=Uo(n.pendingLanes);r!==0&&(Dl(n,r|1),tn(n,Qe()),(Be&6)===0&&(Co=Qe()+500,yr()))}break;case 13:Yr(function(){var s=Jn(e,1);if(s!==null){var c=qt();In(s,e,1,c)}}),hc(e,1)}},Bl=function(e){if(e.tag===13){var n=Jn(e,134217728);if(n!==null){var r=qt();In(n,e,134217728,r)}hc(e,134217728)}},Ou=function(e){if(e.tag===13){var n=Cr(e),r=Jn(e,n);if(r!==null){var s=qt();In(r,e,n,s)}hc(e,n)}},Pu=function(){return Ke},Fu=function(e,n){var r=Ke;try{return Ke=e,n()}finally{Ke=r}},Lr=function(e,n,r){switch(n){case"input":if(qe(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var s=r[n];if(s!==e&&s.form===e.form){var c=li(s);if(!c)throw Error(i(90));Kt(s),qe(s,c)}}}break;case"textarea":gt(e,r);break;case"select":n=r.value,n!=null&&ft(e,!!r.multiple,n,!1)}},Or=lc,lr=Yr;var L0={usingClientEntryPoint:!1,Events:[is,uo,li,no,Mr,lc]},bs={findFiberByHostInstance:zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},M0={bundleType:bs.bundleType,version:bs.version,rendererPackageName:bs.rendererPackageName,rendererConfig:bs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ne.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ve(e),e===null?null:e.stateNode},findFiberByHostInstance:bs.findFiberByHostInstance||R0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wi.isDisabled&&Wi.supportsFiber)try{Us=Wi.inject(M0),Pn=Wi}catch{}}return nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=L0,nn.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gc(n))throw Error(i(200));return A0(e,n,null,r)},nn.createRoot=function(e,n){if(!gc(e))throw Error(i(299));var r=!1,s="",c=tp;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=pc(e,1,!1,null,null,r,!1,s,c),e[qn]=n.current,rs(e.nodeType===8?e.parentNode:e),new mc(n)},nn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(i(188)):(e=Object.keys(e).join(","),Error(i(268,e)));return e=Ve(n),e=e===null?null:e.stateNode,e},nn.flushSync=function(e){return Yr(e)},nn.hydrate=function(e,n,r){if(!Hi(n))throw Error(i(200));return Vi(null,e,n,!0,r)},nn.hydrateRoot=function(e,n,r){if(!gc(e))throw Error(i(405));var s=r!=null&&r.hydratedSources||null,c=!1,u="",f=tp;if(r!=null&&(r.unstable_strictMode===!0&&(c=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),n=Zf(n,null,e,1,r??null,c,!1,u,f),e[qn]=n.current,rs(e),s)for(e=0;e<s.length;e++)r=s[e],c=r._getVersion,c=c(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,c]:n.mutableSourceEagerHydrationData.push(r,c);return new Ui(n)},nn.render=function(e,n,r){if(!Hi(n))throw Error(i(200));return Vi(null,e,n,!1,r)},nn.unmountComponentAtNode=function(e){if(!Hi(e))throw Error(i(40));return e._reactRootContainer?(Yr(function(){Vi(null,null,e,!1,function(){e._reactRootContainer=null,e[qn]=null})}),!0):!1},nn.unstable_batchedUpdates=lc,nn.unstable_renderSubtreeIntoContainer=function(e,n,r,s){if(!Hi(r))throw Error(i(200));if(e==null||e._reactInternals===void 0)throw Error(i(38));return Vi(e,n,r,!1,s)},nn.version="18.3.1-next-f1338f8080-20240426",nn}var up;function V0(){if(up)return vc.exports;up=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(o){console.error(o)}}return t(),vc.exports=H0(),vc.exports}var dp;function W0(){if(dp)return Gi;dp=1;var t=V0();return Gi.createRoot=t.createRoot,Gi.hydrateRoot=t.hydrateRoot,Gi}var G0=W0();const Y0="modulepreload",q0=function(t){return"/"+t},fp={},zs=function(o,i,a){let d=Promise.resolve();if(i&&i.length>0){let m=function(N){return Promise.all(N.map(_=>Promise.resolve(_).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};document.getElementsByTagName("link");const y=document.querySelector("meta[property=csp-nonce]"),g=(y==null?void 0:y.nonce)||(y==null?void 0:y.getAttribute("nonce"));d=m(i.map(N=>{if(N=q0(N),N in fp)return;fp[N]=!0;const _=N.endsWith(".css"),T=_?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${N}"]${T}`))return;const R=document.createElement("link");if(R.rel=_?"stylesheet":Y0,_||(R.as="script"),R.crossOrigin="",R.href=N,g&&R.setAttribute("nonce",g),document.head.appendChild(R),_)return new Promise((D,Z)=>{R.addEventListener("load",D),R.addEventListener("error",()=>Z(new Error(`Unable to preload CSS for ${N}`)))})}))}function p(m){const y=new Event("vite:preloadError",{cancelable:!0});if(y.payload=m,window.dispatchEvent(y),!y.defaultPrevented)throw m}return d.then(m=>{for(const y of m||[])y.status==="rejected"&&p(y.reason);return o().catch(p)})};var st="-ms-",Rs="-moz-",We="-webkit-",oh="comm",Il="rule",mu="decl",Q0="@import",K0="@namespace",sh="@keyframes",X0="@layer",ih=Math.abs,gu=String.fromCharCode,Qc=Object.assign;function J0(t,o){return jt(t,0)^45?(((o<<2^jt(t,0))<<2^jt(t,1))<<2^jt(t,2))<<2^jt(t,3):0}function lh(t){return t.trim()}function sr(t,o){return(t=o.exec(t))?t[0]:t}function $e(t,o,i){return t.replace(o,i)}function fl(t,o,i){return t.indexOf(o,i)}function jt(t,o){return t.charCodeAt(o)|0}function to(t,o,i){return t.slice(o,i)}function Tn(t){return t.length}function ah(t){return t.length}function _s(t,o){return o.push(t),t}function Z0(t,o){return t.map(o).join("")}function pp(t,o){return t.filter(function(i){return!sr(i,o)})}var Tl=1,Mo=1,ch=0,bn=0,vt=0,Fo="";function Al(t,o,i,a,d,p,m,y){return{value:t,root:o,parent:i,type:a,props:d,children:p,line:Tl,column:Mo,length:m,return:"",siblings:y}}function Tr(t,o){return Qc(Al("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},o)}function jo(t){for(;t.root;)t=Tr(t.root,{children:[t]});_s(t,t.siblings)}function eg(){return vt}function tg(){return vt=bn>0?jt(Fo,--bn):0,Mo--,vt===10&&(Mo=1,Tl--),vt}function Rn(){return vt=bn<ch?jt(Fo,bn++):0,Mo++,vt===10&&(Mo=1,Tl++),vt}function Ar(){return jt(Fo,bn)}function pl(){return bn}function Rl(t,o){return to(Fo,t,o)}function Os(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function ng(t){return Tl=Mo=1,ch=Tn(Fo=t),bn=0,[]}function rg(t){return Fo="",t}function Sc(t){return lh(Rl(bn-1,Kc(t===91?t+2:t===40?t+1:t)))}function og(t){for(;(vt=Ar())&&vt<33;)Rn();return Os(t)>2||Os(vt)>3?"":" "}function sg(t,o){for(;--o&&Rn()&&!(vt<48||vt>102||vt>57&&vt<65||vt>70&&vt<97););return Rl(t,pl()+(o<6&&Ar()==32&&Rn()==32))}function Kc(t){for(;Rn();)switch(vt){case t:return bn;case 34:case 39:t!==34&&t!==39&&Kc(vt);break;case 40:t===41&&Kc(t);break;case 92:Rn();break}return bn}function ig(t,o){for(;Rn()&&t+vt!==57;)if(t+vt===84&&Ar()===47)break;return"/*"+Rl(o,bn-1)+"*"+gu(t===47?t:Rn())}function lg(t){for(;!Os(Ar());)Rn();return Rl(t,bn)}function ag(t){return rg(hl("",null,null,null,[""],t=ng(t),0,[0],t))}function hl(t,o,i,a,d,p,m,y,g){for(var N=0,_=0,T=m,R=0,D=0,Z=0,ee=1,ie=1,X=1,P=0,te="",Ne=d,be=p,Te=a,G=te;ie;)switch(Z=P,P=Rn()){case 40:if(Z!=108&&jt(G,T-1)==58){fl(G+=$e(Sc(P),"&","&\f"),"&\f",ih(N?y[N-1]:0))!=-1&&(X=-1);break}case 34:case 39:case 91:G+=Sc(P);break;case 9:case 10:case 13:case 32:G+=og(Z);break;case 92:G+=sg(pl()-1,7);continue;case 47:switch(Ar()){case 42:case 47:_s(cg(ig(Rn(),pl()),o,i,g),g),(Os(Z||1)==5||Os(Ar()||1)==5)&&Tn(G)&&to(G,-1,void 0)!==" "&&(G+=" ");break;default:G+="/"}break;case 123*ee:y[N++]=Tn(G)*X;case 125*ee:case 59:case 0:switch(P){case 0:case 125:ie=0;case 59+_:X==-1&&(G=$e(G,/\f/g,"")),D>0&&(Tn(G)-T||ee===0&&Z===47)&&_s(D>32?mp(G+";",a,i,T-1,g):mp($e(G," ","")+";",a,i,T-2,g),g);break;case 59:G+=";";default:if(_s(Te=hp(G,o,i,N,_,d,y,te,Ne=[],be=[],T,p),p),P===123)if(_===0)hl(G,o,Te,Te,Ne,p,T,y,be);else{switch(R){case 99:if(jt(G,3)===110)break;case 108:if(jt(G,2)===97)break;default:_=0;case 100:case 109:case 115:}_?hl(t,Te,Te,a&&_s(hp(t,Te,Te,0,0,d,y,te,d,Ne=[],T,be),be),d,be,T,y,a?Ne:be):hl(G,Te,Te,Te,[""],be,0,y,be)}}N=_=D=0,ee=X=1,te=G="",T=m;break;case 58:T=1+Tn(G),D=Z;default:if(ee<1){if(P==123)--ee;else if(P==125&&ee++==0&&tg()==125)continue}switch(G+=gu(P),P*ee){case 38:X=_>0?1:(G+="\f",-1);break;case 44:y[N++]=(Tn(G)-1)*X,X=1;break;case 64:Ar()===45&&(G+=Sc(Rn())),R=Ar(),_=T=Tn(te=G+=lg(pl())),P++;break;case 45:Z===45&&Tn(G)==2&&(ee=0)}}return p}function hp(t,o,i,a,d,p,m,y,g,N,_,T){for(var R=d-1,D=d===0?p:[""],Z=ah(D),ee=0,ie=0,X=0;ee<a;++ee)for(var P=0,te=to(t,R+1,R=ih(ie=m[ee])),Ne=t;P<Z;++P)(Ne=lh(ie>0?D[P]+" "+te:$e(te,/&\f/g,D[P])))&&(g[X++]=Ne);return Al(t,o,i,d===0?Il:y,g,N,_,T)}function cg(t,o,i,a){return Al(t,o,i,oh,gu(eg()),to(t,2,-2),0,a)}function mp(t,o,i,a,d){return Al(t,o,i,mu,to(t,0,a),to(t,a+1,-1),a,d)}function uh(t,o,i){switch(J0(t,o)){case 5103:return We+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return We+t+t;case 4855:return We+t.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+t;case 4789:return Rs+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return We+t+Rs+t+st+t+t;case 5936:switch(jt(t,o+11)){case 114:return We+t+st+$e(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return We+t+st+$e(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return We+t+st+$e(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return We+t+st+t+t;case 6165:return We+t+st+"flex-"+t+t;case 5187:return We+t+$e(t,/(\w+).+(:[^]+)/,We+"box-$1$2"+st+"flex-$1$2")+t;case 5443:return We+t+st+"flex-item-"+$e(t,/flex-|-self/g,"")+(sr(t,/flex-|baseline/)?"":st+"grid-row-"+$e(t,/flex-|-self/g,""))+t;case 4675:return We+t+st+"flex-line-pack"+$e(t,/align-content|flex-|-self/g,"")+t;case 5548:return We+t+st+$e(t,"shrink","negative")+t;case 5292:return We+t+st+$e(t,"basis","preferred-size")+t;case 6060:return We+"box-"+$e(t,"-grow","")+We+t+st+$e(t,"grow","positive")+t;case 4554:return We+$e(t,/([^-])(transform)/g,"$1"+We+"$2")+t;case 6187:return $e($e($e(t,/(zoom-|grab)/,We+"$1"),/(image-set)/,We+"$1"),t,"")+t;case 5495:case 3959:return $e(t,/(image-set\([^]*)/,We+"$1$`$1");case 4968:return $e($e(t,/(.+:)(flex-)?(.*)/,We+"box-pack:$3"+st+"flex-pack:$3"),/space-between/,"justify")+We+t+t;case 4200:if(!sr(t,/flex-|baseline/))return st+"grid-column-align"+to(t,o)+t;break;case 2592:case 3360:return st+$e(t,"template-","")+t;case 4384:case 3616:return i&&i.some(function(a,d){return o=d,sr(a.props,/grid-\w+-end/)})?~fl(t+(i=i[o].value),"span",0)?t:st+$e(t,"-start","")+t+st+"grid-row-span:"+(~fl(i,"span",0)?sr(i,/\d+/):+sr(i,/\d+/)-+sr(t,/\d+/))+";":st+$e(t,"-start","")+t;case 4896:case 4128:return i&&i.some(function(a){return sr(a.props,/grid-\w+-start/)})?t:st+$e($e(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return $e(t,/(.+)-inline(.+)/,We+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Tn(t)-1-o>6)switch(jt(t,o+1)){case 109:if(jt(t,o+4)!==45)break;case 102:return $e(t,/(.+:)(.+)-([^]+)/,"$1"+We+"$2-$3$1"+Rs+(jt(t,o+3)==108?"$3":"$2-$3"))+t;case 115:return~fl(t,"stretch",0)?uh($e(t,"stretch","fill-available"),o,i)+t:t}break;case 5152:case 5920:return $e(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(a,d,p,m,y,g,N){return st+d+":"+p+N+(m?st+d+"-span:"+(y?g:+g-+p)+N:"")+t});case 4949:if(jt(t,o+6)===121)return $e(t,":",":"+We)+t;break;case 6444:switch(jt(t,jt(t,14)===45?18:11)){case 120:return $e(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+We+(jt(t,14)===45?"inline-":"")+"box$3$1"+We+"$2$3$1"+st+"$2box$3")+t;case 100:return $e(t,":",":"+st)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return $e(t,"scroll-","scroll-snap-")+t}return t}function Cl(t,o){for(var i="",a=0;a<t.length;a++)i+=o(t[a],a,t,o)||"";return i}function ug(t,o,i,a){switch(t.type){case X0:if(t.children.length)break;case Q0:case K0:case mu:return t.return=t.return||t.value;case oh:return"";case sh:return t.return=t.value+"{"+Cl(t.children,a)+"}";case Il:if(!Tn(t.value=t.props.join(",")))return""}return Tn(i=Cl(t.children,a))?t.return=t.value+"{"+i+"}":""}function dg(t){var o=ah(t);return function(i,a,d,p){for(var m="",y=0;y<o;y++)m+=t[y](i,a,d,p)||"";return m}}function fg(t){return function(o){o.root||(o=o.return)&&t(o)}}function pg(t,o,i,a){if(t.length>-1&&!t.return)switch(t.type){case mu:t.return=uh(t.value,t.length,i);return;case sh:return Cl([Tr(t,{value:$e(t.value,"@","@"+We)})],a);case Il:if(t.length)return Z0(i=t.props,function(d){switch(sr(d,a=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":jo(Tr(t,{props:[$e(d,/:(read-\w+)/,":"+Rs+"$1")]})),jo(Tr(t,{props:[d]})),Qc(t,{props:pp(i,a)});break;case"::placeholder":jo(Tr(t,{props:[$e(d,/:(plac\w+)/,":"+We+"input-$1")]})),jo(Tr(t,{props:[$e(d,/:(plac\w+)/,":"+Rs+"$1")]})),jo(Tr(t,{props:[$e(d,/:(plac\w+)/,st+"input-$1")]})),jo(Tr(t,{props:[d]})),Qc(t,{props:pp(i,a)});break}return""})}}var Ro={};function ir(t,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${t} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var kc,Cc;const Oo=typeof process<"u"&&Ro!==void 0&&(Ro.REACT_APP_SC_ATTR||Ro.SC_ATTR)||"data-styled",dh="active",fh="data-styled-version",$l="6.6.0",xu=`/*!sc*/
`,$s=typeof window<"u"&&typeof document<"u";if(!Vt.createContext)throw ir(19);function gp(t){if(typeof process<"u"&&Ro!==void 0){const o=Ro[t];if(o!==void 0&&o!=="")return o!=="false"}}const hg=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Cc=(kc=gp("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&kc!==void 0?kc:gp("SC_DISABLE_SPEEDY"))!==null&&Cc!==void 0?Cc:typeof process<"u"&&Ro!==void 0&&!1),ph="sc-keyframes-",mg={};let ml=new Map,El=new Map,gl=1;const Is=t=>{if(ml.has(t))return ml.get(t);for(;El.has(gl);)gl++;const o=gl++;return ml.set(t,o),El.set(o,t),o},gg=t=>El.get(t),xg=(t,o)=>{gl=o+1,ml.set(t,o),El.set(o,t)},yu=Object.freeze([]),Po=Object.freeze({});function hh(t,o,i=Po){return t.theme!==i.theme&&t.theme||o||i.theme}const yg=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,vg=/(^-|-$)/g;function mh(t){return t.replace(yg,"-").replace(vg,"")}const bg=/(a)(d)/gi,xp=t=>String.fromCharCode(t+(t>25?39:97));function vu(t){let o,i="";for(o=Math.abs(t);o>52;o=o/52|0)i=xp(o%52)+i;return(xp(o%52)+i).replace(bg,"$1-$2")}const Xc=5381,eo=(t,o)=>{let i=o.length;for(;i;)t=33*t^o.charCodeAt(--i);return t},gh=t=>eo(Xc,t);function bu(t){return vu(gh(t)>>>0)}function wg(t){return t.displayName||t.name||"Component"}function Jc(t){return typeof t=="string"&&!0}function Sg(t){return Jc(t)?`styled.${t}`:`Styled(${wg(t)})`}const xh=Symbol.for("react.memo"),kg=Symbol.for("react.forward_ref"),Cg={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Eg={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},yh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},jg={[kg]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[xh]:yh};function yp(t){return("type"in(o=t)&&o.type.$$typeof)===xh?yh:"$$typeof"in t?jg[t.$$typeof]:Cg;var o}const Ng=Object.defineProperty,_g=Object.getOwnPropertyNames,Ig=Object.getOwnPropertySymbols,Tg=Object.getOwnPropertyDescriptor,Ag=Object.getPrototypeOf,Rg=Object.prototype;function vh(t,o,i){if(typeof o!="string"){const a=Ag(o);a&&a!==Rg&&vh(t,a,i);const d=_g(o).concat(Ig(o)),p=yp(t),m=yp(o);for(let y=0;y<d.length;++y){const g=d[y];if(!(g in Eg||i&&i[g]||m&&g in m||p&&g in p)){const N=Tg(o,g);try{Ng(t,g,N)}catch{}}}}return t}function zo(t){return typeof t=="function"}const $g=Symbol.for("react.forward_ref");function wu(t){return t!=null&&(typeof t=="object"||typeof t=="function")&&t.$$typeof===$g&&"styledComponentId"in t}function Ts(t,o){return t&&o?t+" "+o:t||o||""}function jl(t,o){return t.join("")}function Ps(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function Zc(t,o,i=!1){if(!i&&!Ps(t)&&!Array.isArray(t))return o;if(Array.isArray(o))for(let a=0;a<o.length;a++)t[a]=Zc(t[a],o[a]);else if(Ps(o))for(const a in o)t[a]=Zc(t[a],o[a]);return t}function Su(t,o){Object.defineProperty(t,"toString",{value:o})}const Lg=class{constructor(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t,this._cGroup=0,this._cIndex=0}indexOfGroup(t){if(t===this._cGroup)return this._cIndex;let o=this._cIndex;if(t>this._cGroup)for(let i=this._cGroup;i<t;i++)o+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=t;i--)o-=this.groupSizes[i];return this._cGroup=t,this._cIndex=o,o}insertRules(t,o){if(t>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let m=p;for(;t>=m;)if(m<<=1,m<0)throw ir(16,`${t}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(d),this.length=m;for(let y=p;y<m;y++)this.groupSizes[y]=0}let i=this.indexOfGroup(t+1),a=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(i,o[d])&&(this.groupSizes[t]++,i++,a++);a>0&&this._cGroup>t&&(this._cIndex+=a)}clearGroup(t){if(t<this.length){const o=this.groupSizes[t],i=this.indexOfGroup(t),a=i+o;this.groupSizes[t]=0;for(let d=i;d<a;d++)this.tag.deleteRule(i);o>0&&this._cGroup>t&&(this._cIndex-=o)}}getGroup(t){let o="";if(t>=this.length||this.groupSizes[t]===0)return o;const i=this.groupSizes[t],a=this.indexOfGroup(t),d=a+i;for(let p=a;p<d;p++)o+=this.tag.getRule(p)+xu;return o}},Mg=`style[${Oo}][${fh}="${$l}"]`,Og=new RegExp(`^${Oo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),vp=t=>typeof ShadowRoot<"u"&&t instanceof ShadowRoot||"host"in t&&t.nodeType===11,eu=t=>{if(!t)return document;if(vp(t))return t;if("getRootNode"in t){const o=t.getRootNode();if(vp(o))return o}return document},Pg=(t,o,i)=>{const a=i.split(",");let d;for(let p=0,m=a.length;p<m;p++)(d=a[p])&&t.registerName(o,d)},Fg=(t,o)=>{var i;const a=((i=o.textContent)!==null&&i!==void 0?i:"").split(xu),d=[];for(let p=0,m=a.length;p<m;p++){const y=a[p].trim();if(!y)continue;const g=y.match(Og);if(g){const N=0|parseInt(g[1],10),_=g[2];N!==0&&(xg(_,N),Pg(t,_,g[3]),t.getTag().insertRules(N,d)),d.length=0}else d.push(y)}},Ec=t=>{const i=eu(t.options.target).querySelectorAll(Mg);for(let a=0,d=i.length;a<d;a++){const p=i[a];p&&p.getAttribute(Oo)!==dh&&(Fg(t,p),p.parentNode&&p.parentNode.removeChild(p))}};let Ss=!1;function zg(){if(Ss!==!1)return Ss;if(typeof document<"u"){const t=document.head.querySelector('meta[property="csp-nonce"]');if(t)return Ss=t.nonce||t.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Ss=o.getAttribute("content")||void 0}return Ss=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const bh=(t,o)=>{if(typeof document>"u")throw ir(20);const i=document.head,a=t||i,d=document.createElement("style"),p=(g=>{const N=Array.from(g.querySelectorAll(`style[${Oo}]`));return N[N.length-1]})(a),m=p!==void 0?p.nextSibling:null;d.setAttribute(Oo,dh),d.setAttribute(fh,$l);const y=o||zg();return y&&d.setAttribute("nonce",y),a.insertBefore(d,m),d},Dg=class{constructor(t,o){this.element=bh(t,o),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var a;if(i.sheet)return i.sheet;const d=(a=i.getRootNode().styleSheets)!==null&&a!==void 0?a:document.styleSheets;for(let p=0,m=d.length;p<m;p++){const y=d[p];if(y.ownerNode===i)return y}throw ir(17)})(this.element),this.length=0}insertRule(t,o){try{return this.sheet.insertRule(o,t),this.length++,!0}catch{return!1}}deleteRule(t){this.sheet.deleteRule(t),this.length--}getRule(t){const o=this.sheet.cssRules[t];return o&&o.cssText?o.cssText:""}},Bg=class{constructor(t,o){this.element=bh(t,o),this.nodes=this.element.childNodes,this.length=0}insertRule(t,o){if(t<=this.length&&t>=0){const i=document.createTextNode(o);return this.element.insertBefore(i,this.nodes[t]||null),this.length++,!0}return!1}deleteRule(t){this.element.removeChild(this.nodes[t]),this.length--}getRule(t){return t<this.length?this.nodes[t].textContent:""}};let bp=$s;const Ug={isServer:!$s,useCSSOMInjection:!hg};class Ds{static registerId(o){return Is(o)}constructor(o=Po,i={},a){this.options=Object.assign(Object.assign({},Ug),o),this.gs=i,this.keyframeIds=new Set,this.names=new Map(a),this.server=!!o.isServer,!this.server&&$s&&bp&&(bp=!1,Ec(this)),Su(this,()=>(d=>{const p=d.getTag(),{length:m}=p;let y="";for(let g=0;g<m;g++){const N=gg(g);if(N===void 0)continue;const _=d.names.get(N);if(_===void 0||!_.size)continue;const T=p.getGroup(g);if(T.length===0)continue;const R=Oo+".g"+g+'[id="'+N+'"]';let D="";for(const Z of _)Z.length>0&&(D+=Z+",");y+=T+R+'{content:"'+D+'"}'+xu}return y})(this))}rehydrate(){!this.server&&$s&&Ec(this)}reconstructWithOptions(o,i=!0){const a=new Ds(Object.assign(Object.assign({},this.options),o),this.gs,i&&this.names||void 0);return a.keyframeIds=new Set(this.keyframeIds),!this.server&&$s&&o.target!==this.options.target&&eu(this.options.target)!==eu(o.target)&&Ec(a),a}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:i,target:a,nonce:d})=>i?new Dg(a,d):new Bg(a,d))(this.options),new Lg(o)));var o}hasNameForId(o,i){var a,d;return(d=(a=this.names.get(o))===null||a===void 0?void 0:a.has(i))!==null&&d!==void 0&&d}registerName(o,i){Is(o),o.startsWith(ph)&&this.keyframeIds.add(o);const a=this.names.get(o);a?a.add(i):this.names.set(o,new Set([i]))}insertRules(o,i,a){this.registerName(o,i),this.getTag().insertRules(Is(o),a)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(Is(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const wh=new WeakSet,Hg={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function Vg(t,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||t in Hg||t.startsWith("--")?String(o).trim():o+"px"}const Jr=47;function wp(t){if(t.charCodeAt(0)===45&&t.charCodeAt(1)===45)return t;let o="";for(let i=0;i<t.length;i++){const a=t.charCodeAt(i);o+=a>=65&&a<=90?"-"+String.fromCharCode(a+32):t[i]}return o.startsWith("ms-")?"-"+o:o}const Sh=Symbol.for("sc-keyframes");function Wg(t){return typeof t=="object"&&t!==null&&Sh in t}function kh(t){return zo(t)&&!(t.prototype&&t.prototype.isReactComponent)}const Ch=t=>t==null||t===!1||t==="",Gg=Symbol.for("react.client.reference");function Sp(t){return t.$$typeof===Gg}function Eh(t,o){for(const i in t){const a=t[i];t.hasOwnProperty(i)&&!Ch(a)&&(Array.isArray(a)&&wh.has(a)||zo(a)?o.push(wp(i)+":",a,";"):Ps(a)?(o.push(i+" {"),Eh(a,o),o.push("}")):o.push(wp(i)+": "+Vg(i,a)+";"))}}function Rr(t,o,i,a,d=[]){if(Ch(t))return d;const p=typeof t;if(p==="string")return d.push(t),d;if(p==="function"){if(Sp(t))return d;if(kh(t)&&o){const m=t(o);return Rr(m,o,i,a,d)}return d.push(t),d}if(Array.isArray(t)){for(let m=0;m<t.length;m++)Rr(t[m],o,i,a,d);return d}return wu(t)?(d.push(`.${t.styledComponentId}`),d):Wg(t)?(i?(t.inject(i,a),d.push(t.getName(a))):d.push(t),d):Sp(t)?d:Ps(t)?t.toString!==Object.prototype.toString?(d.push(t.toString()),d):(Eh(t,d),d):(d.push(t.toString()),d)}const Yg=gh($l);class qg{constructor(o,i,a){this.rules=o,this.componentId=i,this.baseHash=eo(Yg,i),this.baseStyle=a,Ds.registerId(i)}generateAndInjectStyles(o,i,a){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,i,a):"";{let p="";for(let m=0;m<this.rules.length;m++){const y=this.rules[m];if(typeof y=="string")p+=y;else if(y)if(kh(y)){const g=y(o);typeof g=="string"?p+=g:g!=null&&g!==!1&&(p+=jl(Rr(g,o,i,a)))}else p+=jl(Rr(y,o,i,a))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=a.hash?a.hash+p:p;let y=this.dynamicNameCache.get(m);if(!y){if(y=vu(eo(eo(this.baseHash,a.hash),p)>>>0),this.dynamicNameCache.size>=200){const g=this.dynamicNameCache.keys().next().value;g!==void 0&&this.dynamicNameCache.delete(g)}this.dynamicNameCache.set(m,y)}if(!i.hasNameForId(this.componentId,y)){const g=a(p,"."+y,void 0,this.componentId);i.insertRules(this.componentId,y,g)}d=Ts(d,y)}}return d}}const Qg=/&/g;function jh(t,o){let i=0;for(;--o>=0&&t.charCodeAt(o)===92;)i++;return!(1&~i)}function jc(t){const o=t.length;let i="",a=0,d=0,p=0,m=!1,y=!1;for(let g=0;g<o;g++){const N=t.charCodeAt(g);if(p!==0||m||N!==Jr||t.charCodeAt(g+1)!==42)if(m)N===42&&t.charCodeAt(g+1)===Jr&&(m=!1,g++);else if(N!==34&&N!==39||jh(t,g)){if(p===0)if(N===123)d++;else if(N===125){if(d--,d<0){y=!0;let _=g+1;for(;_<o;){const T=t.charCodeAt(_);if(T===59||T===10)break;_++}_<o&&t.charCodeAt(_)===59&&_++,d=0,g=_-1,a=_;continue}d===0&&(i+=t.substring(a,g+1),a=g+1)}else N===59&&d===0&&(i+=t.substring(a,g+1),a=g+1)}else p===0?p=N:p===N&&(p=0);else m=!0,g++}return y||d!==0||p!==0?(a<o&&d===0&&p===0&&(i+=t.substring(a)),i):t}function Nh(t,o){const i=o+" ",a=","+i;for(let d=0;d<t.length;d++){const p=t[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",a);const m=p.props,y=[];for(let g=0;g<m.length;g++)y[g]=i+m[g];p.props=y}Array.isArray(p.children)&&p.type!=="@keyframes"&&Nh(p.children,o)}return t}function Kg({options:t=Po,plugins:o=yu}=Po){let i,a,d;const p=(R,D,Z)=>Z.startsWith(a)&&Z.endsWith(a)&&Z.replaceAll(a,"").length>0?`.${i}`:R,m=o.slice();m.push(R=>{R.type===Il&&R.value.includes("&")&&(d||(d=new RegExp(`\\${a}\\b`,"g")),R.props[0]=R.props[0].replace(Qg,a).replace(d,p))}),t.prefix&&m.push(pg),m.push(ug);let y=[];const g=dg(m.concat(fg(R=>y.push(R)))),N=(R,D="",Z="",ee="&")=>{i=ee,a=D,d=void 0;const ie=(function(P){const te=P.indexOf("//")!==-1,Ne=P.indexOf("}")!==-1;if(!te&&!Ne)return P;if(!te)return jc(P);const be=P.length;let Te="",G=0,Q=0,Fe=0,oe=0,me=0,K=!1;for(;Q<be;){const ue=P.charCodeAt(Q);if(ue!==34&&ue!==39||jh(P,Q))if(Fe===0)if(ue===Jr&&Q+1<be&&P.charCodeAt(Q+1)===42){for(Q+=2;Q+1<be&&(P.charCodeAt(Q)!==42||P.charCodeAt(Q+1)!==Jr);)Q++;Q+=2}else if(ue!==40)if(ue!==41)if(oe>0)Q++;else if(ue===42&&Q+1<be&&P.charCodeAt(Q+1)===Jr)Te+=P.substring(G,Q),Q+=2,G=Q,K=!0;else if(ue===Jr&&Q+1<be&&P.charCodeAt(Q+1)===Jr){for(Te+=P.substring(G,Q);Q<be&&P.charCodeAt(Q)!==10;)Q++;G=Q,K=!0}else ue===123?me++:ue===125&&me--,Q++;else oe>0&&oe--,Q++;else oe++,Q++;else Q++;else Fe===0?Fe=ue:Fe===ue&&(Fe=0),Q++}return K?(G<be&&(Te+=P.substring(G)),me===0?Te:jc(Te)):me===0?P:jc(P)})(R);let X=ag(Z||D?Z+" "+D+" { "+ie+" }":ie);return t.namespace&&(X=Nh(X,t.namespace)),y=[],Cl(X,g),y},_=t;let T=Xc;for(let R=0;R<o.length;R++)o[R].name||ir(15),T=eo(T,o[R].name);return _!=null&&_.namespace&&(T=eo(T,_.namespace)),_!=null&&_.prefix&&(T=eo(T,"p")),N.hash=T!==Xc?T.toString():"",N}const Xg=new Ds,tu=Kg(),_h=Vt.createContext({shouldForwardProp:void 0,styleSheet:Xg,stylis:tu,stylisPlugins:void 0});_h.Consumer;function Ih(){return Vt.useContext(_h)}const Fs=Vt.createContext(void 0);Fs.Consumer;function xl(t){const o=Vt.useContext(Fs),i=Vt.useMemo(()=>(function(a,d){if(!a)throw ir(14);if(zo(a))return a(d);if(Array.isArray(a)||typeof a!="object")throw ir(8);return d?Object.assign(Object.assign({},d),a):a})(t.theme,o),[t.theme,o]);return t.children?Vt.createElement(Fs.Provider,{value:i},t.children):null}const Nc={};function Jg(t,o){const i=typeof t!="string"?"sc":mh(t);Nc[i]=(Nc[i]||0)+1;const a=i+"-"+bu($l+i+Nc[i]);return o?o+"-"+a:a}function Zg(t,o,i){const a=wu(t),d=t,p=!Jc(t),{attrs:m=yu,componentId:y=Jg(o.displayName,o.parentComponentId),displayName:g=Sg(t)}=o,N=o.displayName&&o.componentId?mh(o.displayName)+"-"+o.componentId:o.componentId||y,_=a&&d.attrs?d.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:T}=o;if(a&&d.shouldForwardProp){const ee=d.shouldForwardProp;if(o.shouldForwardProp){const ie=o.shouldForwardProp;T=(X,P)=>ee(X,P)&&ie(X,P)}else T=ee}const R=new qg(i,N,a?d.componentStyle:void 0);function D(ee,ie){return(function(X,P,te){const{attrs:Ne,componentStyle:be,defaultProps:Te,foldedComponentIds:G,styledComponentId:Q,target:Fe}=X,oe=Vt.useContext(Fs),me=Ih(),K=X.shouldForwardProp||me.shouldForwardProp,ue=hh(P,oe,Te)||Po,[ge,Pe]=(function(v,I,we){const B=Object.assign(Object.assign({},I),{className:void 0,theme:we});let xe=null;const ve=v.length>1;for(let Se=0;Se<v.length;Se++){const Y=v[Se],je=zo(Y)?Y(ve?Object.assign({},B):B):Y;for(const Re in je)Re==="className"?B.className=Ts(B.className,je[Re]):Re==="style"?B.style=Object.assign(Object.assign({},B.style),je[Re]):je[Re]===void 0?Re in B&&(B[Re]!==void 0&&(xe||(xe=[])).push(Re),B[Re]=void 0):B[Re]=je[Re]}return"className"in I&&typeof I.className=="string"&&(B.className=Ts(B.className,I.className)),[B,xe]})(Ne,P,ue),Ee=be.generateAndInjectStyles(ge,me.styleSheet,me.stylis),ae=ge.as||Fe,z=Jc(ae),ne=(function(v,I,we,B,xe,ve){const Se={};for(const Y in v)Y[0]==="$"||Y==="as"||Y==="theme"&&v.theme===we||(Y==="forwardedAs"?v.forwardedAs!==void 0&&(Se.as=v.forwardedAs):v[Y]===void 0?Y==="className"||xe||ve!==null&&ve.indexOf(Y)!==-1||B&&!B(Y,I)||(Se[Y]=void 0):B&&!B(Y,I)||(Se[Y]=v[Y]));return Se})(ge,ae,ue,K,z,Pe);let $=Ts(G,Q);return Ee&&($+=" "+Ee),ge.className&&($+=" "+ge.className),ne[z&&ae.includes("-")?"class":"className"]=$,te&&(ne.ref=te),j.createElement(ae,ne)})(Z,ee,ie)}D.displayName=g;let Z=Vt.forwardRef(D);return Z.attrs=_,Z.componentStyle=R,Z.displayName=g,Z.shouldForwardProp=T,Z.foldedComponentIds=a?Ts(d.foldedComponentIds,d.styledComponentId):"",Z.styledComponentId=N,Z.target=a?d.target:t,Object.defineProperty(Z,"defaultProps",{get(){return this._foldedDefaultProps},set(ee){this._foldedDefaultProps=a?(function(ie,...X){for(const P of X)Zc(ie,P,!0);return ie})({},d.defaultProps,ee):ee}}),Su(Z,()=>`.${Z.styledComponentId}`),p&&vh(Z,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),Z}var ex=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function kp(t,o){const i=[t[0]];for(let a=0,d=o.length;a<d;a+=1)i.push(o[a],t[a+1]);return i}const Cp=t=>(wh.add(t),t);function ku(t,...o){if(zo(t)||Ps(t))return Cp(Rr(kp(yu,[t,...o])));const i=t;return o.length===0&&i.length===1&&typeof i[0]=="string"?Rr(i):Cp(Rr(kp(i,o)))}function nu(t,o,i=Po){if(!o)throw ir(1,o);const a=(d,...p)=>t(o,i,ku(d,...p));return a.attrs=d=>nu(t,o,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),a.withConfig=d=>nu(t,o,Object.assign(Object.assign({},i),d)),a}const Th=t=>nu(Zg,t),E=Th;ex.forEach(t=>{E[t]=Th(t)});class tx{constructor(o,i){this.instanceRules=new Map,this.rules=o,this.componentId=i,this.isStatic=(function(a){for(let d=0;d<a.length;d+=1){const p=a[d];if(zo(p)&&!wu(p))return!1}return!0})(o),Ds.registerId(this.componentId)}removeStyles(o,i){this.instanceRules.delete(o),this.rebuildGroup(i)}renderStyles(o,i,a,d){const p=this.componentId;if(this.isStatic){if(a.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,i,a,d);else{const y=this.computeRules(o,i,a,d);a.insertRules(p,y.name,y.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,i,a,d),!a.server&&m){const y=m.rules,g=this.instanceRules.get(o).rules;if(y.length===g.length){let N=!0;for(let _=0;_<y.length;_++)if(y[_]!==g[_]){N=!1;break}if(N)return}}this.rebuildGroup(a)}computeRules(o,i,a,d){const p=jl(Rr(this.rules,i,a,d)),m={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const i=this.componentId;o.clearRules(i);for(const a of this.instanceRules.values())o.insertRules(i,a.name,a.rules)}}function nx(t,...o){const i=ku(t,...o),a=`sc-global-${bu(JSON.stringify(i))}`,d=new tx(i,a),p=y=>{const g=Ih(),N=Vt.useContext(Fs);let _;{const T=Vt.useRef(null);T.current===null&&(T.current=g.styleSheet.allocateGSInstance(a)),_=T.current}g.styleSheet.server&&m(_,y,g.styleSheet,N,g.stylis);{const T=d.isStatic?[_,g.styleSheet,d]:[_,y,g.styleSheet,N,g.stylis,d],R=Vt.useRef(d);Vt.useLayoutEffect(()=>{g.styleSheet.server||(R.current!==d&&(g.styleSheet.clearRules(a),R.current=d),m(_,y,g.styleSheet,N,g.stylis))},T),Vt.useLayoutEffect(()=>()=>{g.styleSheet.server||d.removeStyles(_,g.styleSheet)},[_,g.styleSheet,d])}return g.styleSheet.server&&d.instanceRules.delete(_),null};function m(y,g,N,_,T){if(d.isStatic)d.renderStyles(y,mg,N,T);else{const R=Object.assign(Object.assign({},g),{theme:hh(g,_,p.defaultProps)});d.renderStyles(y,R,N,T)}}return Vt.memo(p)}var Ah;class rx{constructor(o,i){this[Ah]=!0,this.inject=(a,d=tu)=>{const p=this.getName(d);if(!a.hasNameForId(this.id,p)){const m=d(this.rules,p,"@keyframes");a.insertRules(this.id,p,m)}},this.name=o,this.id=ph+o,this.rules=i,Is(this.id),Su(this,()=>{throw ir(12,String(this.name))})}getName(o=tu){return o.hash?this.name+vu(+o.hash>>>0):this.name}}function Ll(t,...o){const i=jl(ku(t,...o)),a=bu(i);return new rx(a,i)}Ah=Sh;const se={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},ox={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Cu(t,o="2.3.0"){if(!t||typeof t!="string")return!1;const i=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},a=i(t),d=i(o);if(!a||!d)return!1;for(let p=0;p<3;p+=1){if(a[p]<d[p])return!0;if(a[p]>d[p])return!1}return!1}function he(t){if(!t||typeof t!="string")return t||"";if(!t.includes("Ã")&&!t.includes("Â"))return t;try{const o=new Uint8Array(t.length);for(let a=0;a<t.length;a++)o[a]=t.charCodeAt(a)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!i.includes("�"))return i}catch{}return t.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const yl=nx`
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
`,Wn=Object.create(null);Wn.open="0";Wn.close="1";Wn.ping="2";Wn.pong="3";Wn.message="4";Wn.upgrade="5";Wn.noop="6";const vl=Object.create(null);Object.keys(Wn).forEach(t=>{vl[Wn[t]]=t});const ru={type:"error",data:"parser error"},Rh=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",$h=typeof ArrayBuffer=="function",Lh=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,Eu=({type:t,data:o},i,a)=>Rh&&o instanceof Blob?i?a(o):Ep(o,a):$h&&(o instanceof ArrayBuffer||Lh(o))?i?a(o):Ep(new Blob([o]),a):a(Wn[t]+(o||"")),Ep=(t,o)=>{const i=new FileReader;return i.onload=function(){const a=i.result.split(",")[1];o("b"+(a||""))},i.readAsDataURL(t)};function jp(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let _c;function sx(t,o){if(Rh&&t.data instanceof Blob)return t.data.arrayBuffer().then(jp).then(o);if($h&&(t.data instanceof ArrayBuffer||Lh(t.data)))return o(jp(t.data));Eu(t,!1,i=>{_c||(_c=new TextEncoder),o(_c.encode(i))})}const Np="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",As=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<Np.length;t++)As[Np.charCodeAt(t)]=t;const ix=t=>{let o=t.length*.75,i=t.length,a,d=0,p,m,y,g;t[t.length-1]==="="&&(o--,t[t.length-2]==="="&&o--);const N=new ArrayBuffer(o),_=new Uint8Array(N);for(a=0;a<i;a+=4)p=As[t.charCodeAt(a)],m=As[t.charCodeAt(a+1)],y=As[t.charCodeAt(a+2)],g=As[t.charCodeAt(a+3)],_[d++]=p<<2|m>>4,_[d++]=(m&15)<<4|y>>2,_[d++]=(y&3)<<6|g&63;return N},lx=typeof ArrayBuffer=="function",ju=(t,o)=>{if(typeof t!="string")return{type:"message",data:Mh(t,o)};const i=t.charAt(0);return i==="b"?{type:"message",data:ax(t.substring(1),o)}:vl[i]?t.length>1?{type:vl[i],data:t.substring(1)}:{type:vl[i]}:ru},ax=(t,o)=>{if(lx){const i=ix(t);return Mh(i,o)}else return{base64:!0,data:t}},Mh=(t,o)=>{switch(o){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},Oh="",cx=(t,o)=>{const i=t.length,a=new Array(i);let d=0;t.forEach((p,m)=>{Eu(p,!1,y=>{a[m]=y,++d===i&&o(a.join(Oh))})})},ux=(t,o)=>{const i=t.split(Oh),a=[];for(let d=0;d<i.length;d++){const p=ju(i[d],o);if(a.push(p),p.type==="error")break}return a};function dx(){return new TransformStream({transform(t,o){sx(t,i=>{const a=i.length;let d;if(a<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,a);else if(a<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,a)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(a))}t.data&&typeof t.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(i)})}})}let Ic;function Yi(t){return t.reduce((o,i)=>o+i.length,0)}function qi(t,o){if(t[0].length===o)return t.shift();const i=new Uint8Array(o);let a=0;for(let d=0;d<o;d++)i[d]=t[0][a++],a===t[0].length&&(t.shift(),a=0);return t.length&&a<t[0].length&&(t[0]=t[0].slice(a)),i}function fx(t,o){Ic||(Ic=new TextDecoder);const i=[];let a=0,d=-1,p=!1;return new TransformStream({transform(m,y){for(i.push(m);;){if(a===0){if(Yi(i)<1)break;const g=qi(i,1);p=(g[0]&128)===128,d=g[0]&127,d<126?a=3:d===126?a=1:a=2}else if(a===1){if(Yi(i)<2)break;const g=qi(i,2);d=new DataView(g.buffer,g.byteOffset,g.length).getUint16(0),a=3}else if(a===2){if(Yi(i)<8)break;const g=qi(i,8),N=new DataView(g.buffer,g.byteOffset,g.length),_=N.getUint32(0);if(_>Math.pow(2,21)-1){y.enqueue(ru);break}d=_*Math.pow(2,32)+N.getUint32(4),a=3}else{if(Yi(i)<d)break;const g=qi(i,d);y.enqueue(ju(p?g:Ic.decode(g),o)),a=0}if(d===0||d>t){y.enqueue(ru);break}}}})}const Ph=4;function bt(t){if(t)return px(t)}function px(t){for(var o in bt.prototype)t[o]=bt.prototype[o];return t}bt.prototype.on=bt.prototype.addEventListener=function(t,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(o),this};bt.prototype.once=function(t,o){function i(){this.off(t,i),o.apply(this,arguments)}return i.fn=o,this.on(t,i),this};bt.prototype.off=bt.prototype.removeListener=bt.prototype.removeAllListeners=bt.prototype.removeEventListener=function(t,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+t];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var a,d=0;d<i.length;d++)if(a=i[d],a===o||a.fn===o){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+t],this};bt.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),i=this._callbacks["$"+t],a=1;a<arguments.length;a++)o[a-1]=arguments[a];if(i){i=i.slice(0);for(var a=0,d=i.length;a<d;++a)i[a].apply(this,o)}return this};bt.prototype.emitReserved=bt.prototype.emit;bt.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};bt.prototype.hasListeners=function(t){return!!this.listeners(t).length};const Ml=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,i)=>i(o,0),vn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),hx="arraybuffer";function Fh(t,...o){return o.reduce((i,a)=>(t.hasOwnProperty(a)&&(i[a]=t[a]),i),{})}const mx=vn.setTimeout,gx=vn.clearTimeout;function Ol(t,o){o.useNativeTimers?(t.setTimeoutFn=mx.bind(vn),t.clearTimeoutFn=gx.bind(vn)):(t.setTimeoutFn=vn.setTimeout.bind(vn),t.clearTimeoutFn=vn.clearTimeout.bind(vn))}const xx=1.33;function yx(t){return typeof t=="string"?vx(t):Math.ceil((t.byteLength||t.size)*xx)}function vx(t){let o=0,i=0;for(let a=0,d=t.length;a<d;a++)o=t.charCodeAt(a),o<128?i+=1:o<2048?i+=2:o<55296||o>=57344?i+=3:(a++,i+=4);return i}function zh(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function bx(t){let o="";for(let i in t)t.hasOwnProperty(i)&&(o.length&&(o+="&"),o+=encodeURIComponent(i)+"="+encodeURIComponent(t[i]));return o}function wx(t){let o={},i=t.split("&");for(let a=0,d=i.length;a<d;a++){let p=i[a].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class Sx extends Error{constructor(o,i,a){super(o),this.description=i,this.context=a,this.type="TransportError"}}class Nu extends bt{constructor(o){super(),this.writable=!1,Ol(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,i,a){return super.emitReserved("error",new Sx(o,i,a)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const i=ju(o,this.socket.binaryType);this.onPacket(i)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,i={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const i=bx(o);return i.length?"?"+i:""}}class kx extends Nu{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const i=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let a=0;this._polling&&(a++,this.once("pollComplete",function(){--a||i()})),this.writable||(a++,this.once("drain",function(){--a||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const i=a=>{if(this.readyState==="opening"&&a.type==="open"&&this.onOpen(),a.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(a)};ux(o,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,cx(o,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=zh()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(o,i)}}let Dh=!1;try{Dh=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Cx=Dh;function Ex(){}class jx extends kx{constructor(o){if(super(o),typeof location<"u"){const i=location.protocol==="https:";let a=location.port;a||(a=i?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||a!==o.port}}doWrite(o,i){const a=this.request({method:"POST",data:o});a.on("success",i),a.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(i,a)=>{this.onError("xhr poll error",i,a)}),this.pollXhr=o}}class Vn extends bt{constructor(o,i,a){super(),this.createRequest=o,Ol(this,a),this._opts=a,this._method=a.method||"GET",this._uri=i,this._data=a.data!==void 0?a.data:null,this._create()}_create(){var o;const i=Fh(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const a=this._xhr=this.createRequest(i);try{a.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){a.setDisableHeaderCheck&&a.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&a.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{a.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{a.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(a),"withCredentials"in a&&(a.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(a.timeout=this._opts.requestTimeout),a.onreadystatechange=()=>{var d;a.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(a.getResponseHeader("set-cookie"))),a.readyState===4&&(a.status===200||a.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof a.status=="number"?a.status:0)},0))},a.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Vn.requestsCount++,Vn.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ex,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Vn.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Vn.requestsCount=0;Vn.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",_p);else if(typeof addEventListener=="function"){const t="onpagehide"in vn?"pagehide":"unload";addEventListener(t,_p,!1)}}function _p(){for(let t in Vn.requests)Vn.requests.hasOwnProperty(t)&&Vn.requests[t].abort()}const Nx=(function(){const t=Bh({xdomain:!1});return t&&t.responseType!==null})();class _x extends jx{constructor(o){super(o);const i=o&&o.forceBase64;this.supportsBinary=Nx&&!i}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Vn(Bh,this.uri(),o)}}function Bh(t){const o=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Cx))return new XMLHttpRequest}catch{}if(!o)try{return new vn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Uh=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ix extends Nu{get name(){return"websocket"}doOpen(){const o=this.uri(),i=this.opts.protocols,a=Uh?{}:Fh(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(a.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,i,a)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const a=o[i],d=i===o.length-1;Eu(a,this.supportsBinary,p=>{try{this.doWrite(a,p)}catch{}d&&Ml(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=zh()),this.supportsBinary||(i.b64=1),this.createUri(o,i)}}const Tc=vn.WebSocket||vn.MozWebSocket;class Tx extends Ix{createSocket(o,i,a){return Uh?new Tc(o,i,a):i?new Tc(o,i):new Tc(o)}doWrite(o,i){this.ws.send(i)}}class Ax extends Nu{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const i=fx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),a=o.readable.pipeThrough(i).getReader(),d=dx();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{a.read().then(({done:y,value:g})=>{y||(this.onPacket(g),p())}).catch(y=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let i=0;i<o.length;i++){const a=o[i],d=i===o.length-1;this._writer.write(a).then(()=>{d&&Ml(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Rx={websocket:Tx,webtransport:Ax,polling:_x},$x=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Lx=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function ou(t){if(t.length>8e3)throw"URI too long";const o=t,i=t.indexOf("["),a=t.indexOf("]");i!=-1&&a!=-1&&(t=t.substring(0,i)+t.substring(i,a).replace(/:/g,";")+t.substring(a,t.length));let d=$x.exec(t||""),p={},m=14;for(;m--;)p[Lx[m]]=d[m]||"";return i!=-1&&a!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Mx(p,p.path),p.queryKey=Ox(p,p.query),p}function Mx(t,o){const i=/\/{2,9}/g,a=o.replace(i,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&a.splice(0,1),o.slice(-1)=="/"&&a.splice(a.length-1,1),a}function Ox(t,o){const i={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(a,d,p){d&&(i[d]=p)}),i}const su=typeof addEventListener=="function"&&typeof removeEventListener=="function",bl=[];su&&addEventListener("offline",()=>{bl.forEach(t=>t())},!1);let Hh=class Ao extends bt{constructor(o,i={}){var a,d;if(super(),this.binaryType=hx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(i=o,o=null),o){const p=ou(o);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=ou(i.host).host);if(Ol(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((a=i.transports)===null||a===void 0)&&a.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Rx),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=wx(this.opts.query)),su&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},bl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const i=Object.assign({},this.opts.query);i.EIO=Ph,i.transport=o,this.id&&(i.sid=this.id);const a=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](a)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&Ao.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(o);i.open(),this.setTransport(i)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(o){let i=this.createTransport(o),a=!1;Ao.priorWebsocketSuccess=!1;const d=()=>{a||(i.send([{type:"ping",data:"probe"}]),i.once("packet",T=>{if(!a)if(T.type==="pong"&&T.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Ao.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{a||this.readyState!=="closed"&&(_(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const R=new Error("probe error");R.transport=i.name,this.emitReserved("upgradeError",R)}}))};function p(){a||(a=!0,_(),i.close(),i=null)}const m=T=>{const R=new Error("probe error: "+T);R.transport=i.name,p(),this.emitReserved("upgradeError",R)};function y(){m("transport closed")}function g(){m("socket closed")}function N(T){i&&T.name!==i.name&&p()}const _=()=>{i.removeListener("open",d),i.removeListener("error",m),i.removeListener("close",y),this.off("close",g),this.off("upgrading",N)};i.once("open",d),i.once("error",m),i.once("close",y),this.once("close",g),this.once("upgrading",N),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{a||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Ao.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=o.data,this._onError(i);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let a=0;a<this.writeBuffer.length;a++){const d=this.writeBuffer[a].data;if(d&&(i+=yx(d)),a>0&&i>this._maxPayload)return this.writeBuffer.slice(0,a);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Ml(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,i,a){return this._sendPacket("message",o,i,a),this}send(o,i,a){return this._sendPacket("message",o,i,a),this}_sendPacket(o,i,a,d){if(typeof i=="function"&&(d=i,i=void 0),typeof a=="function"&&(d=a,a=null),this.readyState==="closing"||this.readyState==="closed")return;a=a||{},a.compress=a.compress!==!1;const p={type:o,data:i,options:a};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),o()},a=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?a():o()}):this.upgrading?a():o()),this}_onError(o){if(Ao.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),su&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const a=bl.indexOf(this._offlineEventListener);a!==-1&&bl.splice(a,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const i=[];for(let a=0;a<o.length;a++)~this.transports.indexOf(o[a])&&i.push(o[a]);return i}};Hh.protocol=Ph;function Px(t,o="",i){let a=t;i=i||typeof location<"u"&&location,t==null&&(t=i.protocol+"//"+i.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=i.protocol+t:t=i.host+t),/^(https?|wss?):\/\//.test(t)||(typeof i<"u"?t=i.protocol+"//"+t:t="https://"+t),a=ou(t)),a.port||(/^(http|ws)$/.test(a.protocol)?a.port="80":/^(http|ws)s$/.test(a.protocol)&&(a.port="443")),a.path=a.path||"/";const p=a.host.indexOf(":")!==-1?"["+a.host+"]":a.host;return a.id=a.protocol+"://"+p+":"+a.port+o,a.href=a.protocol+"://"+p+(i&&i.port===a.port?"":":"+a.port),a}const Fx=typeof ArrayBuffer=="function",zx=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,Vh=Object.prototype.toString,Dx=typeof Blob=="function"||typeof Blob<"u"&&Vh.call(Blob)==="[object BlobConstructor]",Bx=typeof File=="function"||typeof File<"u"&&Vh.call(File)==="[object FileConstructor]";function _u(t){return Fx&&(t instanceof ArrayBuffer||zx(t))||Dx&&t instanceof Blob||Bx&&t instanceof File}function wl(t,o){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let i=0,a=t.length;i<a;i++)if(wl(t[i]))return!0;return!1}if(_u(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&arguments.length===1)return wl(t.toJSON(),!0);for(const i in t)if(Object.prototype.hasOwnProperty.call(t,i)&&wl(t[i]))return!0;return!1}function Ux(t){const o=[],i=t.data,a=t;return a.data=Sl(i,o),a.attachments=o.length,{packet:a,buffers:o}}function Sl(t,o,i){if(!t)return t;if(_u(t)){const a={_placeholder:!0,num:o.length};return o.push(t),a}else if(Array.isArray(t)){const a=new Array(t.length);for(let d=0;d<t.length;d++)a[d]=Sl(t[d],o);return a}else if(typeof t=="object"&&!(t instanceof Date)){if(t.toJSON&&typeof t.toJSON=="function"&&!i)return Sl(t.toJSON(),o,!0);const a={};for(const d in t)Object.prototype.hasOwnProperty.call(t,d)&&(a[d]=Sl(t[d],o));return a}return t}function Hx(t,o){return t.data=iu(t.data,o),delete t.attachments,t}function iu(t,o){if(!t)return t;if(t&&t._placeholder===!0){if(typeof t.num=="number"&&t.num>=0&&t.num<o.length)return o[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let i=0;i<t.length;i++)t[i]=iu(t[i],o);else if(typeof t=="object")for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(t[i]=iu(t[i],o));return t}const Vx=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var ze;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})(ze||(ze={}));class Wx{constructor(o){this.replacer=o}encode(o){return(o.type===ze.EVENT||o.type===ze.ACK)&&wl(o)?this.encodeAsBinary({type:o.type===ze.EVENT?ze.BINARY_EVENT:ze.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let i=""+o.type;return(o.type===ze.BINARY_EVENT||o.type===ze.BINARY_ACK)&&(i+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(i+=o.nsp+","),o.id!=null&&(i+=o.id),o.data!=null&&(i+=JSON.stringify(o.data,this.replacer)),i}encodeAsBinary(o){const i=Ux(o),a=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(a),d}}class Iu extends bt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let i;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(o);const a=i.type===ze.BINARY_EVENT;a||i.type===ze.BINARY_ACK?(i.type=a?ze.EVENT:ze.ACK,this.reconstructor=new Gx(i)):super.emitReserved("decoded",i)}else if(_u(o)||o.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(o),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let i=0;const a={type:Number(o.charAt(0))};if(ze[a.type]===void 0)throw new Error("unknown packet type "+a.type);if(a.type===ze.BINARY_EVENT||a.type===ze.BINARY_ACK){const p=i+1;for(;o.charAt(++i)!=="-"&&i!=o.length;);const m=o.substring(p,i);if(m!=Number(m)||o.charAt(i)!=="-")throw new Error("Illegal attachments");const y=Number(m);if(!Yx(y)||y<1)throw new Error("Illegal attachments");if(y>this.opts.maxAttachments)throw new Error("too many attachments");a.attachments=y}if(o.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(o.charAt(i)===","||i===o.length););a.nsp=o.substring(p,i)}else a.nsp="/";const d=o.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const m=o.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===o.length)break}a.id=Number(o.substring(p,i+1))}if(o.charAt(++i)){const p=this.tryParse(o.substr(i));if(Iu.isPayloadValid(a.type,p))a.data=p;else throw new Error("invalid payload")}return a}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,i){switch(o){case ze.CONNECT:return Ip(i);case ze.DISCONNECT:return i===void 0;case ze.CONNECT_ERROR:return typeof i=="string"||Ip(i);case ze.EVENT:case ze.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Vx.indexOf(i[0])===-1);case ze.ACK:case ze.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Gx{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const i=Hx(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Yx=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function Ip(t){return Object.prototype.toString.call(t)==="[object Object]"}const qx=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Iu,Encoder:Wx,get PacketType(){return ze}},Symbol.toStringTag,{value:"Module"}));function An(t,o,i){return t.on(o,i),function(){t.off(o,i)}}const Qx=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Wh extends bt{constructor(o,i,a){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=i,a&&a.auth&&(this.auth=a.auth),this._opts=Object.assign({},a),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[An(o,"open",this.onopen.bind(this)),An(o,"packet",this.onpacket.bind(this)),An(o,"error",this.onerror.bind(this)),An(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...i){var a,d,p;if(Qx.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(i.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:ze.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const _=this.ids++,T=i.pop();this._registerAckCallback(_,T),m.id=_}const y=(d=(a=this.io.engine)===null||a===void 0?void 0:a.transport)===null||d===void 0?void 0:d.writable,g=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!y||(g?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,i){var a;const d=(a=this.flags.timeout)!==null&&a!==void 0?a:this._opts.ackTimeout;if(d===void 0){this.acks[o]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let y=0;y<this.sendBuffer.length;y++)this.sendBuffer[y].id===o&&this.sendBuffer.splice(y,1);i.call(this,new Error("operation has timed out"))},d),m=(...y)=>{this.io.clearTimeoutFn(p),i.apply(this,y)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...i){return new Promise((a,d)=>{const p=(m,y)=>m?d(m):a(y);p.withError=!0,i.push(p),this.emit(o,...i)})}_addToQueue(o){let i;typeof o[o.length-1]=="function"&&(i=o.pop());const a={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?a.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),a.pending=!1,this._drainQueue())),this._queue.push(a),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!o||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:ze.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(a=>String(a.id)===o)){const a=this.acks[o];delete this.acks[o],a.withError&&a.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case ze.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case ze.EVENT:case ze.BINARY_EVENT:this.onevent(o);break;case ze.ACK:case ze.BINARY_ACK:this.onack(o);break;case ze.DISCONNECT:this.ondisconnect();break;case ze.CONNECT_ERROR:this.destroy();const a=new Error(o.data.message);a.data=o.data.data,this.emitReserved("connect_error",a);break}}onevent(o){const i=o.data||[];o.id!=null&&i.push(this.ack(o.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const a of i)a.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const i=this;let a=!1;return function(...d){a||(a=!0,i.packet({type:ze.ACK,id:o,data:d}))}}onack(o){const i=this.acks[o.id];typeof i=="function"&&(delete this.acks[o.id],i.withError&&o.data.unshift(null),i.apply(this,o.data))}onconnect(o,i){this.id=o,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:ze.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const i=this._anyListeners;for(let a=0;a<i.length;a++)if(o===i[a])return i.splice(a,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const i=this._anyOutgoingListeners;for(let a=0;a<i.length;a++)if(o===i[a])return i.splice(a,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const a of i)a.apply(this,o.data)}}}function Do(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}Do.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),i=Math.floor(o*this.jitter*t);t=(Math.floor(o*10)&1)==0?t-i:t+i}return Math.min(t,this.max)|0};Do.prototype.reset=function(){this.attempts=0};Do.prototype.setMin=function(t){this.ms=t};Do.prototype.setMax=function(t){this.max=t};Do.prototype.setJitter=function(t){this.jitter=t};class lu extends bt{constructor(o,i){var a;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(i=o,o=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Ol(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((a=i.randomizationFactor)!==null&&a!==void 0?a:.5),this.backoff=new Do({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=o;const d=i.parser||qx;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var i;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(i=this.backoff)===null||i===void 0||i.setMin(o),this)}randomizationFactor(o){var i;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(i=this.backoff)===null||i===void 0||i.setJitter(o),this)}reconnectionDelayMax(o){var i;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(i=this.backoff)===null||i===void 0||i.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Hh(this.uri,this.opts);const i=this.engine,a=this;this._readyState="opening",this.skipReconnect=!1;const d=An(i,"open",function(){a.onopen(),o&&o()}),p=y=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",y),o?o(y):this.maybeReconnectOnOpen()},m=An(i,"error",p);if(this._timeout!==!1){const y=this._timeout,g=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},y);this.opts.autoUnref&&g.unref(),this.subs.push(()=>{this.clearTimeoutFn(g)})}return this.subs.push(d),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(An(o,"ping",this.onping.bind(this)),An(o,"data",this.ondata.bind(this)),An(o,"error",this.onerror.bind(this)),An(o,"close",this.onclose.bind(this)),An(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(i){this.onclose("parse error",i)}}ondecoded(o){Ml(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,i){let a=this.nsps[o];return a?this._autoConnect&&!a.active&&a.connect():(a=new Wh(this,o,i),this.nsps[o]=a),a}_destroy(o){const i=Object.keys(this.nsps);for(const a of i)if(this.nsps[a].active)return;this._close()}_packet(o){const i=this.encoder.encode(o);for(let a=0;a<i.length;a++)this.engine.write(i[a],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,i){var a;this.cleanup(),(a=this.engine)===null||a===void 0||a.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const a=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},i);this.opts.autoUnref&&a.unref(),this.subs.push(()=>{this.clearTimeoutFn(a)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const ks={};function kl(t,o){typeof t=="object"&&(o=t,t=void 0),o=o||{};const i=Px(t,o.path||"/socket.io"),a=i.source,d=i.id,p=i.path,m=ks[d]&&p in ks[d].nsps,y=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let g;return y?g=new lu(a,o):(ks[d]||(ks[d]=new lu(a,o)),g=ks[d]),i.query&&!o.query&&(o.query=i.queryKey),g.socket(i.path,o)}Object.assign(kl,{Manager:lu,Socket:Wh,io:kl,connect:kl});const Gh="";async function Ue(t,{method:o="GET",token:i,body:a,headers:d={}}={}){const p=await fetch(`${Gh}${t}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:a?JSON.stringify(a):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const y=new Error(m.error||`Falha na requisição (${p.status})`);throw y.status=p.status,y}return m}const Xe={login(t,o){return Ue("/api/auth/login",{method:"POST",body:{email:t,password:o}})},getMe(t){return Ue("/api/auth/me",{token:t})},logout(t){return t?Ue("/api/auth/logout",{method:"POST",token:t}).catch(()=>{}):Promise.resolve()},changePassword(t,{currentPassword:o,newPassword:i}){return Ue("/api/auth/change-password",{method:"POST",token:t,body:{current_password:o,new_password:i}})},getUsers(t){return Ue("/api/users",{token:t})},createUser(t,{name:o,email:i,password:a,role:d}){return Ue("/api/users",{method:"POST",token:t,body:{name:o,email:i,password:a,role:d}})},updateUser(t,o,i){return Ue(`/api/users/${o}`,{method:"PUT",token:t,body:i})},deleteUser(t,o){return Ue(`/api/users/${o}`,{method:"DELETE",token:t})},getAuditLogs(t){return Ue("/api/audit-logs",{token:t})},getInventoryChanges(t,{machineId:o,limit:i=120}={}){const a=new URLSearchParams;o&&a.set("machine_id",o),i&&a.set("limit",i);const d=a.toString();return Ue(`/api/inventory/changes${d?`?${d}`:""}`,{token:t})},async downloadAgentInstaller(t){const o=await fetch(`${Gh}/api/agent/download`,{method:"GET",headers:t?{Authorization:`Bearer ${t}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const i=await o.blob(),a=window.URL.createObjectURL(i),d=document.createElement("a");d.href=a,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(a),4e3)},revokeMachine(t,o,i=!0,a=""){return Ue(`/api/machines/${o}/revoke`,{method:"POST",token:t,body:{revoked:i,reason:a}})},getUnits(t){return Ue("/api/units",{token:t})},createUnit(t,o){return Ue("/api/units",{method:"POST",token:t,body:o})},updateUnit(t,o,i){return Ue(`/api/units/${o}`,{method:"PUT",token:t,body:i})},deleteUnit(t,o,i={}){const a=new URLSearchParams;i.target_unit_id&&a.set("target_unit_id",i.target_unit_id),i.target_sector_id&&a.set("target_sector_id",i.target_sector_id);const d=a.toString();return Ue(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:i})},createSector(t,o,i){return Ue(`/api/units/${o}/sectors`,{method:"POST",token:t,body:i})},updateSector(t,o,i){return Ue(`/api/sectors/${o}`,{method:"PUT",token:t,body:i})},deleteSector(t,o,i={}){const a=new URLSearchParams;i.target_sector_id&&a.set("target_sector_id",i.target_sector_id);const d=a.toString();return Ue(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:i})},getMachines(t,{unitId:o,status:i}={}){const a=new URLSearchParams;o&&a.set("unit_id",o),i&&a.set("status",i);const d=a.toString();return Ue(`/api/machines${d?`?${d}`:""}`,{token:t})},getMachineDiagnostics(t,o){return Ue(`/api/machines/${o}/diagnostics`,{token:t})},refreshMachineTelemetryNow(t,o){return Ue(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:t})},deleteMachine(t,o){return Ue(`/api/machines/${o}`,{method:"DELETE",token:t})},getAgentVersionInfo(){return Ue("/api/agent/version")},updateMachineAgent(t,o){return Ue(`/api/machines/${o}/update-agent`,{method:"POST",token:t})},updateAllAgents(t){return Ue("/api/agent/update-all",{method:"POST",token:t})},getMachineMessages(t,o){return Ue(`/api/machines/${o}/messages`,{token:t})},sendMachineMessage(t,o,i){return Ue(`/api/machines/${o}/messages`,{method:"POST",token:t,body:{message:i}})},updateMachineLocation(t,o,{unitId:i,sectorId:a}){return Ue(`/api/machines/${o}/location`,{method:"POST",token:t,body:{unit_id:i,sector_id:a}})},getTaskCatalog(t){return Ue("/api/catalog/tasks",{token:t})},getApprovedPrinters(t,o,i){const a=new URLSearchParams;o&&a.set("unit_id",o),i&&a.set("machine_id",i);const d=a.toString()?`?${a.toString()}`:"";return Ue(`/api/printers${d}`,{token:t})},dispatchAuthorizedTask(t,{machineId:o,taskCode:i,parameters:a,reason:d}){return Ue("/api/command",{method:"POST",token:t,body:{machine_id:o,task_code:i,parameters:a,reason:d}})},getAlerts(t){return Ue("/api/alerts",{token:t})},simulateAgentHeartbeat({agentUuid:t,agentToken:o,inventory:i,metrics:a}){return Ue("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":t,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:i,metrics:a}})}};function Kx(t,o={}){const a=kl("/dashboard",{auth:{token:t},reconnection:!0});return o.onMachineUpdated&&a.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&a.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&a.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&a.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&a.on("agent:message",o.onAgentMessage),o.onUnitsUpdated&&a.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&a.on("audit:created",o.onAuditCreated),o.onConnect&&a.on("connect",o.onConnect),o.onDisconnect&&a.on("disconnect",o.onDisconnect),a}const or=480,_r=300,No=3,Xx=30,Tp=15,Jx=or/2,Zx=62,Ls=12,Zr=9,Qi=2.2,Le={floorA:"#F2E4CC",floorB:"#E7D5B6",floorEdge:"#C9AE86",wallSouth:"#F0DFC4",wallEast:"#DCC7A6",wallCap:"#9C6B4A",rug:"#7FB069",rugBorder:"#F2C14E",woodTop:"#C98A4B",woodSouth:"#A96C33",deskTop:"#E0A458",deskSouth:"#BE8038",metal:"#B7C4CE",metalDark:"#7C8B96",plastic:"#F4F8FB",plasticDark:"#CBD6DE",paper:"#FFFDF7",plant:"#3E9B4F",plantDark:"#2C7A3B",pot:"#C4693F",glass:"#BFE6F5",glassFrame:"#6E8A96",ink:"#1F2933",inkSoft:"#52606D"},Hn={NORMAL:"#12B76A",WARNING:"#F79009",CRITICAL:"#F04438",OFFLINE:"#98A2B3"},ey={NORMAL:"ONLINE",WARNING:"ATENÇÃO",CRITICAL:"CRÍTICO",OFFLINE:"OFFLINE"};function Ms(t,o){const i=parseInt(t.slice(1),16),a=Math.max(0,Math.min(255,Math.round((i>>16&255)*o))),d=Math.max(0,Math.min(255,Math.round((i>>8&255)*o))),p=Math.max(0,Math.min(255,Math.round((i&255)*o)));return`#${(a<<16|d<<8|p).toString(16).padStart(6,"0")}`}function Ge(t,o,i=0){return{sx:Jx+(t-o)*(Xx/2),sy:Zx+(t+o)*(Tp/2)-i*Tp}}function $o(t,o,i){t.fillStyle=i,t.beginPath(),t.moveTo(Math.round(o[0].sx),Math.round(o[0].sy));for(let a=1;a<o.length;a+=1)t.lineTo(Math.round(o[a].sx),Math.round(o[a].sy));t.closePath(),t.fill()}function ty(t,o,i,a,d){const p=Ge(o,i,a),m=Ge(o+1,i,a),y=Ge(o+1,i+1,a),g=Ge(o,i+1,a);$o(t,[p,m,y,g],d)}function Qt(t,o,i,a,d,p,m,y){const g=Ms(y,1),N=Ms(y,.82),_=Ms(y,.68);$o(t,[Ge(o,i+p,a+m),Ge(o+d,i+p,a+m),Ge(o+d,i+p,a),Ge(o,i+p,a)],N),$o(t,[Ge(o+d,i,a+m),Ge(o+d,i+p,a+m),Ge(o+d,i+p,a),Ge(o+d,i,a)],_),$o(t,[Ge(o,i,a+m),Ge(o+d,i,a+m),Ge(o+d,i+p,a+m),Ge(o,i+p,a+m)],g)}function yt(t,o,i,a,d,p,m){$o(t,[Ge(o,i,a),Ge(o+d,i,a),Ge(o+d,i+p,a),Ge(o,i+p,a)],m)}function ny(t){for(let o=0;o<Ls;o+=1)for(let i=0;i<Zr;i+=1){const a=(o+i)%2===0;ty(t,o,i,0,a?Le.floorA:Le.floorB)}$o(t,[Ge(0,Zr,0),Ge(Ls,Zr,0),Ge(Ls,Zr,-.12),Ge(0,Zr,-.12)],Le.floorEdge)}function ry(t){Qt(t,-.3,-.3,0,Ls+.6,.3,Qi,Le.wallSouth),Qt(t,-.3,0,0,.3,Zr,Qi,Le.wallEast),yt(t,-.3,-.3,Qi,Ls+.6,.3,Le.wallCap),yt(t,-.3,0,Qi,.3,Zr,Le.wallCap);const o=4.2,i=.02;yt(t,o,i,1.05,2.6,.02,Le.glassFrame),yt(t,o+.12,i+.01,1.15,2.36,.02,Le.glass),yt(t,o+1.26,i+.01,1.15,.08,.02,Le.glassFrame),yt(t,.02,6,0,.02,1.5,Le.woodSouth),yt(t,.03,6.1,0,.02,1.3,Le.woodTop),yt(t,.04,7.2,.95,.02,.12,"#D9B44A")}function oy(t){yt(t,4.4,4.1,.015,3.4,2.2,Le.rugBorder),yt(t,4.55,4.25,.02,3.1,1.9,Le.rug)}function sy(t){Qt(t,7.4,6,0,3.6,.9,1.05,Le.woodSouth),yt(t,7.35,5.95,1.05,3.7,1,Le.woodTop),yt(t,7.45,6.05,1.07,3.5,.8,"#E7D9C3")}function iy(t){Qt(t,2.1,2.5,0,2.4,1.2,.82,Le.deskSouth),yt(t,2.05,2.45,.82,2.5,1.3,Le.deskTop)}function ly(t){Qt(t,5,2.2,0,2.2,1.1,.82,Le.deskSouth),yt(t,4.95,2.15,.82,2.3,1.2,Le.deskTop)}function ay(t){Qt(t,2.7,4,0,.9,.9,.45,Le.metalDark),Qt(t,2.7,4.75,.45,.9,.18,.55,Le.metal)}function cy(t){Qt(t,9.4,1.9,0,1.5,1.2,.62,Le.metalDark),yt(t,9.35,1.85,.62,1.6,1.3,Le.metal),Qt(t,9.55,2.05,.62,1.15,.85,.55,Le.plasticDark),yt(t,9.6,2.1,1.17,1.05,.3,Le.plastic),yt(t,9.7,2.45,1.19,.85,.35,Le.paper)}function uy(t){Qt(t,.55,.9,0,.55,.55,.4,Le.pot),Qt(t,.62,.97,.4,.4,.4,.45,Le.plantDark),Qt(t,.7,1.05,.85,.24,.24,.3,Le.plant)}const Ac=[{x:2.95,y:2.85,label:"MESA 01",labelOffset:-2},{x:5.55,y:2.55,label:"MESA 02",labelOffset:-16},{x:8.15,y:6.25,label:"BALCÃO",labelOffset:-2}];function dy(t){return t?t.health_status==="OFFLINE"?t.last_seen_at?(Date.now()-new Date(t.last_seen_at).getTime())/1e3>=86400:!1:Number(t.idle_seconds||0)>=86400:!1}function fy(t,o,i,a,d,p){const m=(i==null?void 0:i.health_status)||"OFFLINE",y=Hn[m]||Hn.OFFLINE;Qt(t,o.x,o.y,.82,.85,.3,.12,Le.metalDark),Qt(t,o.x+.34,o.y+.08,.94,.16,.12,.28,Le.metal),Qt(t,o.x-.02,o.y+.02,1.2,.9,.14,.62,Le.plasticDark),yt(t,o.x+.04,o.y+.03,1.78,.78,.12,y),yt(t,o.x+.1,o.y+.05,1.79,.3,.06,Ms(y,1.35)),yt(t,o.x+.05,o.y+.42,.84,.7,.28,Le.plasticDark);const g=Ge(o.x+.86,o.y+.1,1.86);if(t.fillStyle=p||m!=="NORMAL"?y:Ms(y,.6),t.fillRect(Math.round(g.sx)-1,Math.round(g.sy)-1,3,3),a||d){const N=Ge(o.x-.25,o.y-.25,.03),_=Ge(o.x+1.15,o.y-.25,.03),T=Ge(o.x+1.15,o.y+.85,.03),R=Ge(o.x-.25,o.y+.85,.03);t.strokeStyle=a?"#1F2937":"#52796B",t.lineWidth=a?1.4:1,t.beginPath(),t.moveTo(Math.round(N.sx),Math.round(N.sy)),t.lineTo(Math.round(_.sx),Math.round(_.sy)),t.lineTo(Math.round(T.sx),Math.round(T.sy)),t.lineTo(Math.round(R.sx),Math.round(R.sy)),t.closePath(),t.stroke()}}function py(t,o,i,a,d=[]){const p=(i==null?void 0:i.health_status)||"OFFLINE",m=dy(i),y=Ge(o.x+.45,o.y+.2,2.15),g=(i==null?void 0:i.hostname)||"SEM AGENTE",N=m?`${g} !24h`:g;t.font='8px "Courier New", monospace';const _=Math.max(t.measureText(N).width+18,46),T=Math.round(y.sx-_/2);let R=Math.round(y.sy-13+(o.labelOffset||0));const D=ie=>d.some(X=>T<X.x+X.w&&T+_>X.x&&ie<X.y+X.h&&ie+12>X.y);let Z=0;for(;D(R)&&Z<8;)R+=14,Z+=1;const ee={x:T,y:R,w:_,h:12};return d.push(ee),t.fillStyle=a?"#1F2937":m?"#FEF2F2":"rgba(255,255,255,0.96)",t.fillRect(T,R,_,12),t.strokeStyle=a?"#1F2937":m?"#DC2626":"rgba(31,41,55,0.3)",t.lineWidth=1,t.strokeRect(T+.5,R+.5,_-1,11),t.fillStyle=m?"#DC2626":Hn[p]||Hn.OFFLINE,t.fillRect(T+4,R+4,4,4),t.fillStyle=a?"#FFFFFF":m?"#991B1B":Le.ink,t.textBaseline="middle",t.fillText(N,T+11,R+6.5),ee}function hy(t,o,i,a){if(!o)return;const d=o.health_status||"OFFLINE",p=Hn[d]||Hn.OFFLINE,m=16,y=236,g=74,N=a-g-18;t.fillStyle="rgba(255,255,255,0.96)",t.fillRect(m,N,y,g),t.strokeStyle="rgba(31,41,55,0.35)",t.lineWidth=1,t.strokeRect(m+.5,N+.5,y-1,g-1),t.fillStyle=p,t.fillRect(m,N,3,g),t.textBaseline="alphabetic",t.font='bold 11px "Courier New", monospace',t.fillStyle=Le.ink,t.fillText(o.hostname||"SEM AGENTE",m+12,N+18),t.font='9px "Courier New", monospace',t.fillStyle=p,t.fillText(ey[d]||d,m+12,N+32),t.fillStyle=Le.inkSoft,t.fillText(`IP ${o.ip_address||"—"}`,m+12,N+45),t.fillText(`CPU ${Number(o.cpu_usage_pct??0).toFixed(0)}%   RAM ${Number(o.ram_usage_pct??0).toFixed(0)}%`,m+12,N+57);const _=Number(o.temperature_c)>0?`${Number(o.temperature_c).toFixed(0)}°C`:"N/D";t.fillText(`DISCO ${Number(o.disk_usage_pct??0).toFixed(0)}%   TEMP ${_}`,m+12,N+69)}const my=E.div`
  position: fixed;
  inset: 0;
  background:
    radial-gradient(circle at 50% 38%, #f7f4ec 0%, #e7e3d8 58%, #d8d4c7 100%);
  overflow: hidden;
  z-index: 0;
`,gy=E.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  cursor: ${({$dragging:t,$hover:o})=>t?"grabbing":o?"pointer":"grab"};
  image-rendering: auto;
`,xy=E.div`
  position: absolute;
  left: 18px;
  bottom: 18px;
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 7px 11px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(31, 41, 55, 0.14);
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.04em;
  color: #3b3b3b;
  pointer-events: none;
`,Ki=E.span`
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: ${({$color:t})=>t};
  margin-right: 4px;
`,yy=E.div`
  position: absolute;
  right: 18px;
  bottom: 18px;
  padding: 7px 11px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(31, 41, 55, 0.14);
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: #3b3b3b;
  pointer-events: none;
`;function vy({activeUnit:t,machines:o=[],selectedMachine:i,selectedSector:a,onSelectMachine:d}){const p=j.useRef(null),m=j.useRef(null),y=j.useRef([]),g=j.useRef({active:!1,x:0,y:0,panX:0,panY:0}),[N,_]=j.useState({zoom:1.28,panX:0,panY:0}),[T,R]=j.useState(!1),[D,Z]=j.useState(null),[ee,ie]=j.useState(!0),X=j.useMemo(()=>{const oe=(o||[]).filter(K=>!(t!=null&&t.id)||Number(K.unit_id)===Number(t.id));return[...a!=null&&a.id?oe.filter(K=>Number(K.sector_id)===Number(a.id)):oe].sort((K,ue)=>Number(K.id)-Number(ue.id))},[o,t==null?void 0:t.id,a==null?void 0:a.id]),P=j.useMemo(()=>X.map((oe,me)=>({...Ac[me]||{x:2.2+(me-Ac.length)%4*2.1,y:5.2+Math.floor((me-Ac.length)/4)*1.6,label:`POSTO ${String(me+1).padStart(2,"0")}`,labelOffset:-6},machine:oe})),[X]);j.useEffect(()=>{const oe=setInterval(()=>ie(me=>!me),700);return()=>clearInterval(oe)},[]);const te=j.useCallback(()=>{const oe=p.current;if(!oe)return;if(!m.current){const Y=document.createElement("canvas");Y.width=or*No,Y.height=_r*No,m.current=Y}const me=m.current,K=me.getContext("2d");K.setTransform(No,0,0,No,0,0),K.imageSmoothingEnabled=!0,K.clearRect(0,0,or,_r),ny(K),ry(K),oy(K),sy(K),iy(K),ly(K),ay(K),cy(K),uy(K);const ue=[];P.forEach(Y=>{if(!Y.machine)return;const je=!!(i!=null&&i.id)&&i.id===Y.machine.id,Re=!!D&&D===Y.machine.id;fy(K,Y,Y.machine,je,Re,ee);const ut=Ge(Y.x+.45,Y.y+.2,1.2);ue.push({id:Y.machine.id,x:ut.sx-26,y:ut.sy-30,w:52,h:48})});const ge=[];P.forEach(Y=>{if(!Y.machine)return;const je=py(K,Y,Y.machine,!!(i!=null&&i.id)&&i.id===Y.machine.id,ge);je&&ue.push({id:Y.machine.id,x:je.x-2,y:je.y-2,w:je.w+4,h:je.h+4})}),y.current=ue;const Pe=window.devicePixelRatio||1,Ee=oe.clientWidth||or,ae=oe.clientHeight||_r,z=Math.round(Ee*Pe),ne=Math.round(ae*Pe);(oe.width!==z||oe.height!==ne)&&(oe.width=z,oe.height=ne);const $=oe.getContext("2d");$.imageSmoothingEnabled=!0,$.imageSmoothingQuality="high",$.setTransform(1,0,0,1,0,0),$.clearRect(0,0,z,ne);const I=Math.min(Ee/or,ae/_r)*N.zoom*Pe,we=or*I,B=_r*I,xe=(z-we)/2+N.panX*Pe,ve=(ne-B)/2+N.panY*Pe;$.drawImage(me,0,0,or*No,_r*No,xe,ve,we,B),$.setTransform(Pe,0,0,Pe,0,0),$.imageSmoothingEnabled=!0,$.textBaseline="alphabetic",$.font='bold 11px "Courier New", monospace',$.fillStyle=Le.ink;const Se=`${(t==null?void 0:t.code)||"USF"} // ${(a==null?void 0:a.name)||"VISÃO GERAL DA UNIDADE"}`;$.fillText(Se.toUpperCase(),16,26),$.font='9px "Courier New", monospace',$.fillStyle=Le.inkSoft,$.fillText(`${X.length} ESTAÇÃO(ÕES) • PIXEL ART • CANVAS 2D`,16,40),hy($,i,Ee,ae)},[P,i,D,ee,N,t==null?void 0:t.code,a==null?void 0:a.name,X.length]);j.useEffect(()=>{te()},[te]),j.useEffect(()=>{const oe=()=>te();return window.addEventListener("resize",oe),()=>window.removeEventListener("resize",oe)},[te]);const Ne=j.useCallback((oe,me)=>{const K=p.current;if(!K)return null;const ue=K.getBoundingClientRect(),ge=ue.width,Pe=ue.height,ae=Math.min(ge/or,Pe/_r)*N.zoom,z=or*ae,ne=_r*ae,$=(ge-z)/2+N.panX,v=(Pe-ne)/2+N.panY;return{x:(oe-ue.left-$)/ae,y:(me-ue.top-v)/ae}},[N]),be=j.useCallback((oe,me)=>{const K=Ne(oe,me);if(!K)return null;const ue=y.current.find(ge=>K.x>=ge.x&&K.x<=ge.x+ge.w&&K.y>=ge.y&&K.y<=ge.y+ge.h);return(ue==null?void 0:ue.id)??null},[Ne]),Te=oe=>{var me,K;g.current={active:!0,x:oe.clientX,y:oe.clientY,panX:N.panX,panY:N.panY,moved:!1},R(!0),(K=(me=oe.currentTarget).setPointerCapture)==null||K.call(me,oe.pointerId)},G=oe=>{const me=g.current;if(me.active){const ue=oe.clientX-me.x,ge=oe.clientY-me.y;(Math.abs(ue)>3||Math.abs(ge)>3)&&(me.moved=!0),_(Pe=>({...Pe,panX:me.panX+ue,panY:me.panY+ge}));return}const K=be(oe.clientX,oe.clientY);Z(ue=>ue===K?ue:K)},Q=oe=>{const me=g.current;if(g.current={...me,active:!1},R(!1),me.moved)return;const K=be(oe.clientX,oe.clientY);if(K&&d){const ue=X.find(ge=>ge.id===K);ue&&d(ue)}},Fe=j.useCallback(oe=>{oe.preventDefault();const me=oe.deltaY<0?1.12:.89;_(K=>({...K,zoom:Math.min(4,Math.max(.6,K.zoom*me))}))},[]);return j.useEffect(()=>{const oe=p.current;if(oe)return oe.addEventListener("wheel",Fe,{passive:!1}),()=>oe.removeEventListener("wheel",Fe)},[Fe]),l.jsxs(my,{children:[l.jsx(gy,{ref:p,$dragging:T,$hover:!!D,onPointerDown:Te,onPointerMove:G,onPointerUp:Q,onPointerLeave:()=>{g.current={...g.current,active:!1},R(!1),Z(null)},onDoubleClick:()=>_({zoom:1.28,panX:0,panY:0}),title:D?"Clique para abrir o diagnóstico":"Arraste para mover • roda para zoom"}),l.jsxs(xy,{children:[l.jsxs("span",{children:[l.jsx(Ki,{$color:Hn.NORMAL}),"ONLINE"]}),l.jsxs("span",{children:[l.jsx(Ki,{$color:Hn.WARNING}),"ATENÇÃO"]}),l.jsxs("span",{children:[l.jsx(Ki,{$color:Hn.CRITICAL}),"CRÍTICO"]}),l.jsxs("span",{children:[l.jsx(Ki,{$color:Hn.OFFLINE}),"OFFLINE"]})]}),l.jsx(yy,{children:"ARRASTE • RODA = ZOOM • DUPLO CLIQUE = CENTRALIZAR"})]})}function _e({size:t=15,strokeWidth:o=1.65,children:i,...a}){return l.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...a,children:i})}function au({size:t=24}){return l.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[l.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),l.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Ap(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M12 5v14M5 12h14"})})}function Rp(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M12 20h9"}),l.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function cu(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M3 6h18"}),l.jsx("path",{d:"M8 6V4h8v2"}),l.jsx("path",{d:"M19 6l-1 14H6L5 6"}),l.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Xi(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Rc(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M6 9l6 6 6-6"})})}function Yh(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M15 18l-6-6 6-6"})})}function $p(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M9 18l6-6-6-6"})})}function Lp(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),l.jsx("path",{d:"M3 3v5h5"})]})}function by(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M12 3v12"}),l.jsx("path",{d:"M7 10l5 5 5-5"}),l.jsx("path",{d:"M5 20h14"})]})}function qh(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M12 16V7"}),l.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),l.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function wy(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),l.jsx("path",{d:"M16 17l5-5-5-5"}),l.jsx("path",{d:"M21 12H9"})]})}function Sy(t){return l.jsxs(_e,{...t,children:[l.jsx("circle",{cx:"11",cy:"11",r:"7"}),l.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function ky(t){return l.jsxs(_e,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"7"}),l.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Lo(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M6 9V3h12v6"}),l.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),l.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function uu(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),l.jsx("path",{d:"M3 3v5h5"}),l.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),l.jsx("path",{d:"M21 21v-5h-5"})]})}function Cy(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Ey(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M4 17l6-6-6-6"}),l.jsx("path",{d:"M12 19h8"})]})}function jy(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M22 2L11 13"}),l.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Nl(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),l.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Ny(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),l.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),l.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function _y(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),l.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Iy(t){return l.jsxs(_e,{...t,children:[l.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),l.jsx("path",{d:"M9 4v16"})]})}function Ty(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"}),l.jsx("path",{d:"M12 12l8-4.5M12 12v9M12 12L4 7.5"})]})}function Ay(t){return l.jsxs(_e,{...t,children:[l.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.2"}),l.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.2"}),l.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.2"}),l.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.2"})]})}function Ry(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),l.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function $y(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),l.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),l.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),l.jsx("path",{d:"M2 2l20 20"})]})}function Ly(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),l.jsx("path",{d:"M9 12l2 2 4-4"})]})}function $c(t){return l.jsxs(_e,{...t,children:[l.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),l.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Ji(t){return l.jsxs(_e,{...t,children:[l.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),l.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function nr(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M20 6L9 17l-5-5"})})}function My(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),l.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Lc(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function du(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M12 2v10"}),l.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Oy(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M22 12H2"}),l.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),l.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),l.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Py(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),l.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),l.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Fy(t){return l.jsxs(_e,{...t,children:[l.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),l.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),l.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function zy(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),l.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function _l(t){return l.jsxs(_e,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"9"}),l.jsx("path",{d:"M12 7v5l3 2"})]})}function Dy(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),l.jsx("path",{d:"M9 4v14M15 6v14"})]})}function By(t){return l.jsxs(_e,{...t,children:[l.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),l.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),l.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Uy(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),l.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Hy(t){return l.jsxs(_e,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"3"}),l.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function nb(t){return l.jsxs(_e,{...t,children:[l.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),l.jsx("circle",{cx:"9",cy:"7",r:"4"}),l.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),l.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function rb(t){return l.jsxs(_e,{...t,children:[l.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),l.jsx("path",{d:"M21 2l-9.6 9.6"}),l.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function ob(t){return l.jsxs(_e,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"9"}),l.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function sb(t){return l.jsxs(_e,{...t,children:[l.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),l.jsx("path",{d:"M9 21v-4h6v4"}),l.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Vy(t){return l.jsxs(_e,{...t,children:[l.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),l.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Mp(t){return l.jsx(_e,{...t,children:l.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function ib(t){return l.jsxs(_e,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"9"}),l.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}const Wy=Ll`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,Gy=E.div`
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
`,Yy=E.section`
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
`,qy=E.header`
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
`,Qy=E.div`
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
`,Ky=E.div`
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
`,Xy=E.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,Jy=E.div`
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
`,Zy=E.svg`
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
    animation: ${Wy} 3.2s linear infinite;
  }
`,e1=E.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Mc=E.div`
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
`,t1=E.div`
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
`,n1=E.main`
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
`,r1=E.header`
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
`,o1=E.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,s1=E.div`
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
`,i1=E.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Op=E.div`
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
`,l1=E.button`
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
`,a1=E.div`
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
`;const c1=E.footer`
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
`;function u1({onAuthenticated:t,sessionNotice:o=""}){const[i,a]=j.useState(""),[d,p]=j.useState(""),[m,y]=j.useState(!1),[g,N]=j.useState(!1),[_,T]=j.useState(""),[R,D]=j.useState("checking"),Z=!1;j.useEffect(()=>{let X=!0;const P=new AbortController;return fetch("/api/health",{signal:P.signal}).then(te=>te.ok?te.json():Promise.reject(new Error("HTTP"))).then(te=>{X&&D((te==null?void 0:te.status)==="ok"?"ok":"down")}).catch(()=>{X&&D("down")}),()=>{X=!1,P.abort()}},[]);async function ee(X){X.preventDefault(),T("");const P=i.trim();if(!P||!d){T("Informe seu e-mail e senha para continuar.");return}N(!0);try{await t(P,d)}catch(te){T((te==null?void 0:te.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{N(!1)}}const ie=R==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:R==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return l.jsxs(Gy,{children:[l.jsxs(Yy,{"aria-label":"Visão geral do Pulso RMM",children:[l.jsxs(qy,{children:[l.jsxs("div",{className:"brand-left",children:[l.jsx(au,{size:28}),l.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),l.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),l.jsxs(Qy,{children:[l.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",l.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),l.jsxs(Ky,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[l.jsxs("div",{className:"topo-head",children:[l.jsx("span",{children:"Arquitetura de comunicação autenticada"}),l.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),l.jsxs(Xy,{children:[l.jsxs(Jy,{children:[l.jsx("span",{className:"hub-icon",children:l.jsx(Ly,{size:17})}),l.jsx("div",{className:"hub-title",children:"Central TI"}),l.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),l.jsxs(Zy,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[l.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),l.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),l.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),l.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),l.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),l.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),l.jsxs(e1,{children:[l.jsxs(Mc,{children:[l.jsxs("span",{className:"ep-left",children:[l.jsx("span",{className:"ep-icon",children:l.jsx($c,{size:14})}),l.jsx("span",{children:"Recepção"})]}),l.jsx("span",{className:"ep-tag",children:"REC"})]}),l.jsxs(Mc,{children:[l.jsxs("span",{className:"ep-left",children:[l.jsx("span",{className:"ep-icon",children:l.jsx($c,{size:14})}),l.jsx("span",{children:"Consultórios"})]}),l.jsx("span",{className:"ep-tag",children:"CONS"})]}),l.jsxs(Mc,{children:[l.jsxs("span",{className:"ep-left",children:[l.jsx("span",{className:"ep-icon",children:l.jsx($c,{size:14})}),l.jsx("span",{children:"Farmácia"})]}),l.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),l.jsxs(t1,{children:[l.jsxs("div",{className:"pillar",children:[l.jsx("span",{className:"p-title",children:"Telemetria contínua"}),l.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),l.jsxs("div",{className:"pillar",children:[l.jsx("span",{className:"p-title",children:"Manutenção homologada"}),l.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),l.jsxs("div",{className:"pillar",children:[l.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),l.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),l.jsxs(n1,{"aria-label":"Autenticação do painel Pulso RMM",children:[l.jsxs(r1,{children:[l.jsx(au,{size:28}),l.jsxs("div",{children:[l.jsx("div",{className:"m-title",children:"Pulso RMM"}),l.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),l.jsxs(o1,{children:[l.jsxs(s1,{children:[l.jsx("h2",{children:"Entrar no painel"}),l.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(_||o)&&l.jsxs(a1,{role:"alert",children:[l.jsx("span",{className:"err-icon",children:l.jsx(Nl,{size:16})}),l.jsx("span",{children:_||o})]}),l.jsxs(i1,{onSubmit:ee,noValidate:!0,children:[l.jsxs(Op,{children:[l.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),l.jsx("div",{className:"input-box",children:l.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:X=>a(X.target.value),disabled:g,required:!0})})]}),l.jsxs(Op,{$hasToggle:!0,children:[l.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),l.jsxs("div",{className:"input-box",children:[l.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:X=>p(X.target.value),disabled:g,required:!0}),l.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>y(X=>!X),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:g,children:m?l.jsx($y,{size:17}):l.jsx(Ry,{size:17})})]})]}),l.jsx(l1,{type:"submit",disabled:g,children:g?"Validando credenciais...":"Entrar no painel"})]}),Z]}),l.jsxs(c1,{children:[l.jsxs("div",{className:"health-row",children:[l.jsx("span",{className:"health-dot",style:{background:ie.color}}),l.jsx("span",{children:ie.label})]}),l.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const d1={B:{id:"B",name:"Institucional Sereno",tagline:"Porcelanato claro, azul institucional e verde vivo",swatches:["#F6F8F3","#CFE3DC","#2E8B74","#1F5F8B"],room:{wallColor:"#F6F8F3",wallCapColor:"#2E6B7A",baseboardColor:"#2C5F73",accentColor:"#E4A11B",floorType:"porcelain",rugColor:"#6FA88F",rugBorderColor:"#EAF2EC",hasRug:!1,rugSize:[2.4,1.5],rugPos:[.5,0,-.2]},lighting:{background:"#E9F0EA",ambient:{intensity:.42,color:"#FFFFFF"},hemisphere:{sky:"#F7FBFF",ground:"#D6E4DC",intensity:.34},key:{intensity:2.15,color:"#FFF6E6"},fill:{intensity:.26,color:"#DCEBF2"}}}};function f1(){return d1.B}const Pp=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],p1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Cy},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Py},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Oy},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Fy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Lo},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:zy},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:uu},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:qh},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Lo},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:du}};function Cs(t){const o=p1[t==null?void 0:t.code];return o||{group:(t==null?void 0:t.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:he((t==null?void 0:t.title)||(t==null?void 0:t.code)||"Tarefa remota"),subtitle:he((t==null?void 0:t.description)||"Comando remoto homologado"),Icon:Ey}}const h1=Ll`
  from { opacity: 0; }
  to { opacity: 1; }
`,m1=Ll`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Tu=Ll`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,g1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Fp(t){const o=String(t||"2.3.0").trim(),i=o.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${o}`}function Zi(t,o=80,i=92){return t>=i?se.colors.status.CRITICAL:t>=o?se.colors.status.WARNING:se.colors.textPrimary}function el(t,o=80,i=92,a=se.colors.brandPrimary){return t>=i?se.colors.status.CRITICAL:t>=o?se.colors.status.WARNING:a}const zp=E.aside`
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
`,Dp=E.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,x1=E.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,y1=E.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Bp=E.span`
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.textSecondary};
  white-space: nowrap;
`,Up=E.span`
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
`,v1=E.div`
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
  color: ${({$danger:t,$active:o,theme:i})=>t?i.colors.status.CRITICAL:o?i.colors.brandPrimary:i.colors.textSecondary};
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
`,Hp=E.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:t})=>t.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,Vp=E.div`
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
`,b1=E.button`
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
`,w1=E.select`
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
`,S1=E.div`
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
`,k1=E.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,Oc=E.button`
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
    color: ${({$active:t,$highlight:o,theme:i})=>t||o?i.colors.brandPrimary:i.colors.textSecondary};
  }
`,C1=E.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Pc=E.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,E1=E.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,tl=E.div`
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
`,j1=E.div`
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
`,N1=E.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Ir=E.div`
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
`,Fc=E.button`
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
`,_1=E.div`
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
`,I1=E.button`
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
`,T1=E.div`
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
`,A1=E.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Wp=E.button`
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
`,R1=E.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,$1=E.div`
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
`,L1=E.div`
  display: flex;
  flex-direction: column;
`,M1=E.button`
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
      animation: ${Tu} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:t})=>t.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,O1=E.div`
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
    animation: ${({$pulsing:t})=>t?Tu:"none"} 1.2s ease-in-out infinite;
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
`,P1=E.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,F1=E.div`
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
`,z1=E.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:t})=>t?"flex-end":"flex-start"};
`,D1=E.div`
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
`,B1=E.form`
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
`,nl=E.div`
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
  animation: ${h1} 160ms ease-out;
`,rl=E.div`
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
  animation: ${m1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ol=E.div`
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
`,sl=E.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:t,theme:o})=>t==="danger"?"rgba(200, 30, 30, 0.09)":t==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,U1=E.ol`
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
    animation: ${({$state:t})=>t==="active"?Tu:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:t})=>t==="pending"?500:600};
    color: ${({$state:t,theme:o})=>t==="error"?o.colors.status.CRITICAL:t==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Gp=E.div`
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
`,Yp=E.div`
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
`,H1=E.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,V1=E.div`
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
`,W1=E.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,G1=E.label`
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
`,Dc=E.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  background: ${({$tone:t})=>t==="danger"?"rgba(200, 30, 30, 0.06)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,il=E.div`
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
`,rr=E.button`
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
  color: ${({$variant:t,$copied:o,theme:i})=>t==="primary"||t==="danger"?"#FFFFFF":o?i.colors.brandPrimary:i.colors.textPrimary};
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
`;function Es(t,o=!0){const i=Math.max(0,Math.floor(Number(t||0)));if(i<60)return`${i}s`;const a=Math.floor(i/60),d=i%60;if(a<60)return o&&d>0?`${a}m ${d}s`:`${a} min`;const p=Math.floor(a/60),m=a%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const y=Math.floor(p/24),g=p%24;return g>0?`${y}d ${g}h`:`${y} dia(s)`}function Y1(t){const o=he(t||"").trim();if(!o)return{structured:!1,items:[],message:""};const i=o.split("|").map(p=>p.trim()).filter(Boolean),a=[];let d=i.length>=2;for(const p of i){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?a.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):d=!1}return d&&a.length>=2?{structured:!0,items:a,message:o}:{structured:!1,items:[],message:o}}function qp(t){return t==="FAILED"?{label:"Falha",tone:"danger",color:se.colors.status.CRITICAL,bg:se.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:t==="EXPIRED"?{label:"Expirado",tone:"danger",color:se.colors.status.CRITICAL,bg:se.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:t==="RUNNING"?{label:"Executando",tone:"brand",color:se.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:t==="DISPATCHED"||t==="PENDING"?{label:"Na fila do agente",tone:"warning",color:se.colors.status.WARNING,bg:se.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:se.colors.status.NORMAL,bg:se.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function q1({telemetryHistory:t=[]}){const o=Array.isArray(t)&&t.length>=2,{cpuPath:i,cpuAreaPath:a,ramPath:d,lastCpuPt:p}=j.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=t.slice(0,14).reverse(),y=400,g=36,N=(y-6)/Math.max(1,m.length-1),_=ie=>m.map((X,P)=>{const te=Math.min(100,Math.max(0,Number(X[ie]||0)));return{x:Number((P*N+2).toFixed(1)),y:Number((g-te/100*(g-8)-4).toFixed(1))}}),T=_("cpu_usage_pct"),R=_("ram_usage_pct"),D=ie=>ie.map((X,P)=>`${P===0?"M":"L"}${X.x},${X.y}`).join(" "),Z=D(T),ee=`${Z} L${T[T.length-1].x},${g} L${T[0].x},${g} Z`;return{cpuPath:Z,cpuAreaPath:ee,ramPath:D(R),lastCpuPt:T[T.length-1]}},[o,t]);return l.jsxs(j1,{children:[l.jsxs("div",{className:"spark-head",children:[l.jsxs("span",{children:["Histórico de uso (",t.length,")"]}),l.jsxs("div",{className:"spark-legend",children:[l.jsxs("span",{children:[l.jsx("i",{style:{background:se.colors.brandPrimary}})," CPU"]}),l.jsxs("span",{children:[l.jsx("i",{style:{background:se.colors.status.OFFLINE}})," RAM"]})]})]}),o?l.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[l.jsx("defs",{children:l.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[l.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),l.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),l.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),l.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),l.jsx("path",{d:a,fill:"url(#pulsoCpuGrad)"}),l.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),l.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&l.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):l.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function Q1({diagnostics:t,units:o=[],chatMessages:i=[],taskCatalog:a=[],currentUser:d,requestedTab:p=null,onDispatchTask:m,onLoadPrinters:y,onRefreshTelemetryNow:g,onUpdateMachineAgent:N,onSendMessage:_,onUpdateLocation:T,onDeleteMachine:R,onFocusCamera:D}){var ar,Pr;const[Z,ee]=j.useState(null),[ie,X]=j.useState(!1),[P,te]=j.useState(""),[Ne,be]=j.useState(!1),[Te,G]=j.useState(null),[Q,Fe]=j.useState(null),[oe,me]=j.useState(null),[K,ue]=j.useState("ALL"),[ge,Pe]=j.useState(!1),[Ee,ae]=j.useState("DIAG"),[z,ne]=j.useState(!1),[$,v]=j.useState(null),[I,we]=j.useState(Date.now()),[B,xe]=j.useState(null),[ve,Se]=j.useState({open:!1,task:null}),[Y,je]=j.useState(!1),Re=j.useRef(null),ut=j.useRef(null),Kt=j.useRef(0),Nt=j.useRef(0);function ht(){Nt.current=Kt.current,Fe(null)}j.useEffect(()=>{const M=setInterval(()=>we(Date.now()),1e3);return()=>clearInterval(M)},[]),j.useEffect(()=>()=>{ut.current&&clearTimeout(ut.current)},[]);const wn=!!(Q||B!=null&&B.open||ve.open||Y);j.useEffect(()=>{if(!wn)return;function M(J){J.key==="Escape"&&(Q?ht():B!=null&&B.open?xe(null):ve.open?Se({open:!1,task:null}):Y&&je(!1))}return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)},[wn,Q,B==null?void 0:B.open,ve.open,Y]),j.useEffect(()=>{Ee==="CHAT"&&Re.current&&(Re.current.scrollTop=Re.current.scrollHeight)},[i.length,Ee]);const cn=((ar=t==null?void 0:t.machine)==null?void 0:ar.id)||null;j.useEffect(()=>{ne(!1),me(null)},[cn]),j.useEffect(()=>{p!=null&&p.tab&&["DIAG","ACTIONS","CHAT"].includes(p.tab)&&(ae(p.tab),Pe(!1))},[p==null?void 0:p.nonce,p==null?void 0:p.tab]);const qe=((Pr=t==null?void 0:t.tasks)==null?void 0:Pr[0])||null;j.useEffect(()=>{if(!(!qe||!Q)&&(Q.taskId===qe.task_id||Q.taskCode===qe.task_code&&Q.status==="RUNNING")&&qe.output_summary){const M={...Q,taskId:qe.task_id,status:qe.status||"COMPLETED",summary:he(qe.output_summary),timestamp:new Date(qe.completed_at||qe.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Fe(M),me(M),G({type:"ok",text:`${Q.title}: ${he(qe.output_summary)}`})}},[qe==null?void 0:qe.task_id,qe==null?void 0:qe.status,qe==null?void 0:qe.output_summary]);function Rt(M,J){var De;const ye=String(J||"").trim();ye&&((De=navigator==null?void 0:navigator.clipboard)!=null&&De.writeText&&navigator.clipboard.writeText(ye).catch(()=>{}),v(M),ut.current&&clearTimeout(ut.current),ut.current=setTimeout(()=>v(null),1800))}const V=(t==null?void 0:t.machine)||null;if(!V)return l.jsx(zp,{$collapsed:ge,"aria-label":"Painel de diagnóstico da estação",children:l.jsxs(Dp,{style:{borderBottom:"none"},children:[l.jsx(Bp,{children:"Aguardando agentes"}),l.jsx(Hp,{children:"Nenhuma estação selecionada"}),l.jsx(Vp,{children:l.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Wt=[],telemetry:ft=[],telemetryHistory:mt=[]}=t,Ot=ft.length>0?ft:mt,gt=Ot[0]||null,Gt=Number(V.cpu_usage_pct)>0?Number(V.cpu_usage_pct):Number((gt==null?void 0:gt.cpu_usage_pct)||0),Pt=Number(V.ram_usage_pct)>0?Number(V.ram_usage_pct):Number((gt==null?void 0:gt.ram_usage_pct)||0),_t=Number(V.disk_usage_pct)>0?Number(V.disk_usage_pct):Number((gt==null?void 0:gt.disk_usage_pct)||0),wt=Number(V.temperature_c)>0?Number(V.temperature_c):Number((gt==null?void 0:gt.temperature_c)||0),Je=se.colors.status[V.health_status]||se.colors.status.NORMAL,it=se.colors.statusBg[V.health_status]||"rgba(30, 36, 32, 0.06)",Oe=Math.max(0,Number(V.idle_seconds||0)),W=V.health_status==="OFFLINE",tt=V.last_seen_at?Math.max(0,Math.floor((I-new Date(V.last_seen_at).getTime())/1e3)):0,$n=V.last_seen_at?Math.max(0,Math.floor((I-new Date(V.last_seen_at).getTime())/1e3)):0,un=!W&&Oe>0?Oe+Math.min($n,3):Oe,Ye=Cu(V.agent_version,"2.3.0"),Ln=Es(V.uptime_seconds||0,!1),dn=W?tt>=86400?{badge:"Inativo >24h",alertIcon:!0,color:se.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Es(tt)}`}:{badge:"Offline",alertIcon:!1,color:se.colors.status.OFFLINE,bg:se.colors.bgSurfaceSubtle,headline:`Desligado há ${Es(tt)}`}:un>=86400?{badge:"Inativo >24h",alertIcon:!0,color:se.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Es(un)}`}:Ye?{badge:Fp(V.agent_version||"2.2.0"),alertIcon:!1,color:se.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:un<180?{badge:`Ligado ${Ln}`,alertIcon:!1,color:se.colors.status.NORMAL,bg:se.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${Ln}`,alertIcon:!1,color:se.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Es(un)}`};async function $r(){X(!0),G(null);try{const M=await g(V.id);G({type:"ok",text:M.message||"Telemetria atualizada em tempo real."})}catch(M){G({type:"err",text:`Falha na coleta: ${M.message}`})}finally{X(!1)}}async function Lr(M){if(M.preventDefault(),!(!P.trim()||!_)){be(!0);try{await _(V.id,P.trim()),G({type:"ok",text:`Mensagem enviada para ${V.hostname}.`}),te("")}catch(J){G({type:"err",text:`Falha ao enviar mensagem: ${J.message}`})}finally{be(!1)}}}async function Mn(M){const J=M.target.value;if(!J||!T)return;const[ye,De]=J.split(":").map(Number);if(!(!ye||!De))try{await T(V.id,{unitId:ye,sectorId:De}),ne(!1),G({type:"ok",text:"Localização da estação atualizada."})}catch(nt){G({type:"err",text:`Erro ao mover estação: ${nt.message}`})}}async function On(M){if(M.code==="INSTALL_APPROVED_PRINTER"){no(M);return}if(M.code==="REBOOT_WORKSTATION"){Se({open:!0,task:M});return}await Gn(M)}async function Gn(M,J={}){var zt,fn;const De=Cs(M).label||he(M.title),nt=++Kt.current,St=Ze=>{me(Ze),Nt.current!==nt&&Fe(Ze)};ee(M.code),G({type:"busy",text:`Executando "${De}" em ${V.hostname}...`});const Ft={taskId:null,taskCode:M.code,title:De,status:"RUNNING",summary:`Enviando "${De}" para o Agente Windows (${V.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:J};Fe(Ft),me(Ft);try{if(M.code==="SYNC_TELEMETRY_NOW"&&g){const A=await g(V.id),L=`Estação: ${V.hostname} | IPv4: ${V.ip_address} | CPU: ${Gt.toFixed(1)}% | RAM: ${Pt.toFixed(1)}% | Disco: ${_t.toFixed(1)}% | Temperatura: ${wt>0?`${wt.toFixed(1)}°C`:"N/D"}`;G({type:"ok",text:A.message||L}),St({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:M.code,title:De,status:"COMPLETED",summary:L,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:J});return}if(M.code==="UPDATE_AGENT"&&N){const L=(await N(V.id)).message||"Atualização OTA silenciosa despachada para o computador.";G({type:"ok",text:`${De}: ${L}`}),St({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:M.code,title:De,status:"COMPLETED",summary:L,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:J});return}const Ze=await m({machineId:V.id,taskCode:M.code,parameters:J}),w=((zt=Ze==null?void 0:Ze.task)==null?void 0:zt.status)||"DISPATCHED",q=w==="DISPATCHED"||w==="PENDING";G({type:q?"busy":w==="FAILED"?"err":"ok",text:q?`Ordem enfileirada para ${V.hostname} (aguardando execução real do agente).`:`Retorno de ${V.hostname}: ${he(((fn=Ze==null?void 0:Ze.task)==null?void 0:fn.output_summary)||w)}`}),Ze!=null&&Ze.task&&St({taskId:Ze.task.task_id,taskCode:Ze.task.task_code,title:De,status:w,summary:he(Ze.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ze.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:J})}catch(Ze){G({type:"err",text:`Falha: ${Ze.message}`}),St({taskId:null,taskCode:M.code,title:De,status:"FAILED",summary:`Erro ao despachar comando: ${Ze.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:J})}finally{ee(null)}}async function no(M){xe({open:!0,task:M,loading:!0,printers:[],selectedId:null,error:null});try{const J=y?await y(V.unit_id,V.id):[];xe(ye=>{var De;return ye&&{...ye,loading:!1,printers:J,selectedId:((De=J[0])==null?void 0:De.id)??null,error:J.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(J){const ye=String((J==null?void 0:J.message)||""),De=/Rota n[ãa]o encontrada|404/i.test(ye);xe(nt=>nt&&{...nt,loading:!1,error:De?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ye}`})}}async function Mr(){if(!B)return;const M=B.printers.find(ye=>ye.id===B.selectedId);if(!M)return;const J=B.task;xe(null),await Gn(J,{printer_ip:M.ip_address,printer_name:M.name})}async function Or(){const M=ve.task;Se({open:!1,task:null}),M&&await Gn(M)}const lr=o.length>0&&!!T&&(d==null?void 0:d.role)!=="VIEWER";return l.jsxs(l.Fragment,{children:[l.jsxs(zp,{$collapsed:ge,"aria-label":"Painel inspetor do computador",children:[l.jsxs(Dp,{children:[l.jsxs(x1,{children:[l.jsxs(y1,{children:[l.jsxs(Bp,{children:["#",V.id," · ",Fp(V.agent_version)]}),l.jsxs(Up,{$color:Je,$bgColor:it,children:[l.jsx("span",{className:"dot"}),g1[V.health_status]||V.health_status]})]}),l.jsxs(v1,{children:[l.jsx(Xr,{type:"button",onClick:D,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:l.jsx(ky,{size:15})}),l.jsx(Xr,{type:"button",onClick:()=>Pe(M=>!M),title:ge?"Expandir painel":"Recolher painel","aria-label":ge?"Expandir painel":"Recolher painel",children:ge?l.jsx(Yh,{size:15}):l.jsx($p,{size:15})}),R&&(d==null?void 0:d.role)!=="VIEWER"&&l.jsx(Xr,{type:"button",$danger:!0,onClick:()=>je(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:l.jsx(cu,{size:15})})]})]}),l.jsxs("div",{children:[l.jsx(Hp,{children:he(V.hostname)}),l.jsxs(Vp,{children:[l.jsxs("span",{className:"loc-text",title:`${he(V.unit_name)} · ${he(V.sector_name)}`,children:[he(V.unit_name)," · ",he(V.sector_name)]}),lr&&!ge&&l.jsxs(b1,{type:"button",$open:z,onClick:()=>ne(M=>!M),"aria-expanded":z,title:"Mover estação para outra unidade ou setor",children:[l.jsx(My,{size:11}),l.jsx("span",{children:z?"Fechar":"Mover"})]})]})]}),z&&lr&&!ge&&l.jsx(w1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${V.unit_id}:${V.sector_id}`,onChange:Mn,children:o.map(M=>(M.sectors||[]).map(J=>l.jsxs("option",{value:`${M.id}:${J.id}`,children:[he(M.name)," — ",he(J.name)]},`${M.id}:${J.id}`)))}),l.jsxs(S1,{$bg:dn.bg,$color:dn.color,children:[l.jsxs("span",{className:"act-left",children:[l.jsx("span",{className:"act-dot"}),l.jsx("span",{className:"act-headline",children:dn.headline})]}),l.jsxs("span",{className:"act-right",children:[dn.alertIcon&&l.jsx(Nl,{size:12}),l.jsx("span",{children:dn.badge})]})]})]}),!ge&&l.jsxs(k1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[l.jsx(Oc,{type:"button",role:"tab","aria-selected":Ee==="DIAG",$active:Ee==="DIAG",onClick:()=>ae("DIAG"),children:l.jsx("span",{children:"Visão geral"})}),l.jsxs(Oc,{type:"button",role:"tab","aria-selected":Ee==="ACTIONS",$active:Ee==="ACTIONS",onClick:()=>ae("ACTIONS"),children:[l.jsx("span",{children:"Ações"}),l.jsx("span",{className:"tab-count",children:a.length})]}),_&&l.jsxs(Oc,{type:"button",role:"tab","aria-selected":Ee==="CHAT",$active:Ee==="CHAT",$highlight:i.length>0,onClick:()=>ae("CHAT"),children:[l.jsx("span",{children:"Chat"}),l.jsx("span",{className:"tab-count",children:i.length})]})]}),l.jsxs(C1,{ref:Ee==="CHAT"?Re:null,children:[(ge||Ee==="DIAG")&&l.jsxs(l.Fragment,{children:[l.jsxs(E1,{children:[l.jsxs(tl,{$tone:Zi(Gt,80,92),children:[l.jsx("span",{className:"m-lbl",children:"CPU"}),l.jsxs("span",{className:"m-val",children:[Gt.toFixed(0),"%"]}),l.jsx("div",{className:"m-track",children:l.jsx("i",{style:{width:`${Math.min(100,Gt)}%`,background:el(Gt,80,92)}})})]}),l.jsxs(tl,{$tone:Zi(Pt,80,92),children:[l.jsx("span",{className:"m-lbl",children:"RAM"}),l.jsxs("span",{className:"m-val",children:[Pt.toFixed(0),"%"]}),l.jsx("div",{className:"m-track",children:l.jsx("i",{style:{width:`${Math.min(100,Pt)}%`,background:el(Pt,80,92,se.colors.brandPrimaryLight)}})})]}),l.jsxs(tl,{$tone:Zi(_t,82,92),children:[l.jsx("span",{className:"m-lbl",children:"Disco"}),l.jsxs("span",{className:"m-val",children:[_t.toFixed(0),"%"]}),l.jsx("div",{className:"m-track",children:l.jsx("i",{style:{width:`${Math.min(100,_t)}%`,background:el(_t,82,92,se.colors.status.OFFLINE)}})})]}),l.jsxs(tl,{$tone:wt>0?Zi(wt,75,85):se.colors.textMuted,children:[l.jsx("span",{className:"m-lbl",children:"Temp."}),l.jsx("span",{className:"m-val",children:wt>0?`${wt.toFixed(0)}°C`:"N/D"}),l.jsx("div",{className:"m-track",children:l.jsx("i",{style:{width:`${wt>0?Math.min(100,wt/95*100):0}%`,background:el(wt,75,85,se.colors.brandPrimaryLight)}})})]})]}),W&&l.jsxs(_1,{children:[l.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",V.last_seen_at?new Date(V.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!ge&&l.jsxs(l.Fragment,{children:[l.jsx(q1,{telemetryHistory:Ot}),l.jsxs(N1,{children:[l.jsxs(Ir,{children:[l.jsx("dt",{children:"Endereço IP"}),l.jsx("dd",{className:"mono",children:l.jsxs(Fc,{type:"button",$copied:$==="ip",onClick:()=>Rt("ip",V.ip_address),title:"Copiar endereço IPv4",children:[l.jsx("span",{children:V.ip_address||"0.0.0.0"}),l.jsx("span",{className:"copy-ico",children:$==="ip"?l.jsx(nr,{size:13}):l.jsx(Ji,{size:12})})]})})]}),l.jsxs(Ir,{children:[l.jsx("dt",{children:"Endereço MAC"}),l.jsx("dd",{className:"mono",children:V.mac_address?l.jsxs(Fc,{type:"button",$copied:$==="mac",onClick:()=>Rt("mac",V.mac_address),title:"Copiar endereço MAC",children:[l.jsx("span",{children:V.mac_address}),l.jsx("span",{className:"copy-ico",children:$==="mac"?l.jsx(nr,{size:13}):l.jsx(Ji,{size:12})})]}):l.jsx("span",{style:{color:se.colors.textMuted},children:"Não informado"})})]}),l.jsxs(Ir,{children:[l.jsx("dt",{children:"Spooler de impressão"}),l.jsxs("dd",{style:{color:V.spooler_running?se.colors.status.NORMAL:se.colors.status.CRITICAL},children:[l.jsx(Lo,{size:13}),l.jsx("span",{children:V.spooler_running?"Ativo":"Parado"})]})]}),l.jsxs(Ir,{children:[l.jsx("dt",{children:"Equipamento"}),l.jsxs("dd",{children:[he(V.manufacturer||"N/D")," ",he(V.model||"")]})]}),l.jsxs(Ir,{children:[l.jsx("dt",{children:"Serial"}),l.jsx("dd",{className:"mono",children:V.serial_number?l.jsxs(Fc,{type:"button",$copied:$==="serial",onClick:()=>Rt("serial",V.serial_number),title:`Copiar serial (confiança ${V.identity_confidence||"LOW"})`,children:[l.jsx("span",{children:V.serial_number}),l.jsx("span",{style:{color:se.colors.textMuted,fontSize:"0.68rem"},children:V.identity_confidence||"LOW"}),l.jsx("span",{className:"copy-ico",children:$==="serial"?l.jsx(nr,{size:13}):l.jsx(Ji,{size:12})})]}):l.jsx("span",{style:{color:se.colors.textMuted},children:"Não informado"})})]}),l.jsxs(Ir,{children:[l.jsx("dt",{children:"Processador"}),l.jsx("dd",{children:he(V.cpu_model||V.processor||"Não informado")})]}),l.jsxs(Ir,{children:[l.jsx("dt",{children:"Memória e disco"}),l.jsxs("dd",{className:"mono",children:[(Number(V.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",V.disk_total_gb||0," GB ",V.disk_type||"N/D"]})]}),l.jsxs(Ir,{children:[l.jsx("dt",{children:"Sistema"}),l.jsx("dd",{children:he(V.os_version||"Windows")})]})]})]})]}),!ge&&Ee==="ACTIONS"&&(()=>{const M=Pp.map(J=>({...J,items:a.filter(ye=>Cs(ye).group===J.id)})).filter(J=>J.items.length>0&&(K==="ALL"||K===J.id));return l.jsxs(l.Fragment,{children:[l.jsxs(T1,{children:[l.jsx("span",{children:"Catálogo homologado"}),l.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),l.jsxs(A1,{role:"group","aria-label":"Filtrar ações por categoria",children:[l.jsxs(Wp,{type:"button",$active:K==="ALL",onClick:()=>ue("ALL"),children:["Todas (",a.length,")"]}),Pp.map(J=>l.jsx(Wp,{type:"button",$active:K===J.id,onClick:()=>ue(J.id),children:J.id==="SYSTEM"?"Sistema":J.label},J.id))]}),M.map(J=>l.jsxs(R1,{children:[l.jsxs($1,{children:[l.jsx("span",{children:J.label}),l.jsx("span",{className:"grp-count",children:J.items.length})]}),l.jsx(L1,{children:J.items.map(ye=>{const De=ye.permittedForCurrentUser,nt=Z===ye.code,St=Cs(ye),Ft=St.Icon,zt=ye.riskLevel==="MEDIUM"||ye.riskLevel==="HIGH";return l.jsxs(M1,{type:"button",$risk:ye.riskLevel,disabled:!De||nt,onClick:()=>On(ye),title:he(ye.description),children:[l.jsx("span",{className:"act-ico",children:l.jsx(Ft,{size:15})}),l.jsxs("span",{className:"act-copy",children:[l.jsx("span",{className:"act-title",children:St.label}),l.jsx("span",{className:"act-sub",children:St.subtitle})]}),l.jsx("span",{className:"act-trail",children:De?nt?l.jsxs("span",{className:"act-busy",children:[l.jsx("i",{}),"Enviando"]}):l.jsxs(l.Fragment,{children:[zt&&l.jsx("span",{className:"act-risk-pill",children:ox[ye.riskLevel]||ye.riskLevel}),l.jsx("span",{className:"act-chev",children:l.jsx($p,{size:14})})]}):l.jsx("span",{className:"act-locked",children:"Restrito"})})]},ye.code)})})]},J.id))]})})(),!ge&&Ee==="CHAT"&&_&&l.jsx(P1,{children:i.length===0?l.jsxs(F1,{children:[l.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):i.slice(-40).map(M=>{const J=M.direction==="SERVER_TO_CLIENT",ye=M.created_at?new Date(M.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return l.jsx(z1,{$fromTi:J,children:l.jsxs(D1,{$fromTi:J,children:[l.jsxs("div",{className:"cb-head",children:[l.jsx("span",{className:"cb-sender",children:he(M.sender)}),ye&&l.jsx("span",{className:"cb-time",children:ye})]}),l.jsx("div",{children:he(M.message)})]})},M.id)})})]}),!ge&&Ee==="DIAG"&&l.jsx(Pc,{children:l.jsxs(I1,{type:"button",onClick:$r,disabled:ie,children:[l.jsx(uu,{size:14}),l.jsx("span",{children:ie?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!ge&&Ee==="ACTIONS"&&(()=>{const M=Wt[0]||null,J=oe||(M?{taskId:M.task_id,taskCode:M.task_code,title:Cs({code:M.task_code,title:M.task_code}).label,status:M.status||"COMPLETED",summary:he(M.output_summary||"Execução registrada no histórico."),timestamp:new Date(M.completed_at||M.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:a.find(nt=>nt.code===M.task_code)||null}:null),ye=J?qp(J.status):null,De=J&&(J.status==="RUNNING"||J.status==="DISPATCHED"||J.status==="PENDING");return l.jsx(Pc,{children:l.jsxs(O1,{$tone:ye?ye.color:se.colors.textMuted,$pulsing:!!De,children:[l.jsxs("div",{className:"le-left",children:[l.jsx("span",{className:"le-dot"}),l.jsxs("div",{className:"le-text",children:[l.jsx("span",{className:"le-title",children:J?`Última ação: ${J.title}`:"Pronto para executar ações"}),l.jsx("span",{className:"le-meta",children:J?`${ye.label} · ${J.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),J&&l.jsx("button",{type:"button",className:"le-btn",onClick:()=>Fe(J),children:"Ver retorno"})]})})})(),!ge&&Ee==="CHAT"&&_&&l.jsx(Pc,{children:(d==null?void 0:d.role)!=="VIEWER"?l.jsxs(B1,{onSubmit:Lr,children:[l.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:P,onChange:M=>te(M.target.value)}),l.jsxs("button",{type:"submit",disabled:Ne||!P.trim(),children:[l.jsx(jy,{size:13}),l.jsx("span",{children:"Enviar"})]})]}):l.jsx("div",{style:{fontSize:"0.74rem",color:se.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(B==null?void 0:B.open)&&l.jsx(nl,{onClick:()=>xe(null),children:l.jsxs(rl,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[l.jsxs(ol,{children:[l.jsxs("div",{className:"mh-left",children:[l.jsx(sl,{$tone:"brand",children:l.jsx(Lo,{size:18})}),l.jsxs("div",{className:"mh-copy",children:[l.jsx("h3",{children:"Instalar impressora homologada"}),l.jsxs("div",{className:"m-sub",children:[l.jsx("span",{children:he(V.hostname)}),l.jsx("span",{children:"·"}),l.jsx("span",{className:"m-mono",children:V.ip_address})]})]})]}),l.jsx("div",{className:"mh-right",children:l.jsx(Xr,{type:"button",onClick:()=>xe(null),"aria-label":"Fechar",children:l.jsx(Xi,{size:15})})})]}),B.loading&&l.jsxs(Yp,{$tone:"warning",children:[l.jsx("span",{className:"on-ico",children:l.jsx(_l,{size:15})}),l.jsxs("span",{className:"on-body",children:[l.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),l.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),B.error&&l.jsx(Dc,{$tone:"danger",children:B.error}),!B.loading&&B.printers.length>0&&l.jsx(W1,{children:B.printers.map(M=>{const J=M.id===B.selectedId;return l.jsxs(G1,{$selected:J,$source:M.source,children:[l.jsx("input",{type:"radio",name:"approved_printer",checked:J,onChange:()=>xe(ye=>ye&&{...ye,selectedId:M.id})}),l.jsxs("span",{className:"pr-left",children:[l.jsx("span",{className:"pr-ico",children:l.jsx(Lo,{size:15})}),l.jsxs("span",{className:"pr-info",children:[l.jsxs("span",{className:"pr-name",children:[l.jsx("span",{children:M.name}),l.jsx("span",{className:"pr-tag",children:M.source==="NETWORK"?"Rede":M.source==="INSTALLED"?"Instalada":"Homologada"})]}),l.jsxs("span",{className:"pr-ip",children:[M.ip_address,M.model?` · ${M.model}`:""]})]})]}),l.jsx("span",{className:"pr-check",children:J&&l.jsx(nr,{size:11,strokeWidth:2.4})})]},M.id)})}),l.jsxs(il,{children:[l.jsx("div",{className:"mf-left",children:l.jsx("span",{style:{fontSize:"0.71rem",color:se.colors.textMuted},children:"Risco Alto · Admin N2"})}),l.jsxs("div",{className:"mf-right",children:[l.jsx(rr,{type:"button",onClick:()=>xe(null),children:"Cancelar"}),l.jsx(rr,{type:"button",$variant:"primary",disabled:!B.selectedId,onClick:Mr,children:"Instalar impressora"})]})]})]})}),ve.open&&l.jsx(nl,{onClick:()=>Se({open:!1,task:null}),children:l.jsxs(rl,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[l.jsxs(ol,{children:[l.jsxs("div",{className:"mh-left",children:[l.jsx(sl,{$tone:"danger",children:l.jsx(du,{size:18})}),l.jsxs("div",{className:"mh-copy",children:[l.jsx("h3",{children:"Reiniciar estação de trabalho"}),l.jsxs("div",{className:"m-sub",children:[l.jsx("span",{children:"Ação de alto impacto"}),l.jsx("span",{children:"·"}),l.jsx("span",{children:"Requer confirmação"})]})]})]}),l.jsx("div",{className:"mh-right",children:l.jsx(Xr,{type:"button",onClick:()=>Se({open:!1,task:null}),"aria-label":"Fechar",children:l.jsx(Xi,{size:15})})})]}),l.jsxs(Gp,{children:[l.jsxs("div",{className:"ts-cell",children:[l.jsx("span",{className:"ts-k",children:"Estação"}),l.jsx("span",{className:"ts-v",children:he(V.hostname)})]}),l.jsxs("div",{className:"ts-cell",children:[l.jsx("span",{className:"ts-k",children:"Endereço IP"}),l.jsx("span",{className:"ts-v",children:V.ip_address||"0.0.0.0"})]}),l.jsxs("div",{className:"ts-cell",children:[l.jsx("span",{className:"ts-k",children:"Aviso na tela"}),l.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),l.jsx(Dc,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),l.jsxs(il,{children:[l.jsx("div",{className:"mf-left",children:l.jsx("span",{style:{fontSize:"0.71rem",color:se.colors.textMuted},children:"Esc para cancelar"})}),l.jsxs("div",{className:"mf-right",children:[l.jsx(rr,{type:"button",onClick:()=>Se({open:!1,task:null}),children:"Cancelar"}),l.jsxs(rr,{type:"button",$variant:"danger",onClick:Or,children:[l.jsx(du,{size:13}),l.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Q&&(()=>{const J=Cs({code:Q.taskCode,title:Q.title}).Icon,ye=qp(Q.status),De=Y1(Q.summary),nt=Q.status==="RUNNING"||Q.status==="DISPATCHED"||Q.status==="PENDING",St=Q.status==="FAILED"||Q.status==="EXPIRED",Ft=St?"error":nt?"active":"done",zt=St?"error":nt?"pending":"done";return l.jsx(nl,{onClick:ht,children:l.jsxs(rl,{onClick:fn=>fn.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Q.title}`,children:[l.jsxs(ol,{children:[l.jsxs("div",{className:"mh-left",children:[l.jsx(sl,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:l.jsx(J,{size:18})}),l.jsxs("div",{className:"mh-copy",children:[l.jsx("h3",{children:Q.title}),l.jsxs("div",{className:"m-sub",children:[l.jsx("span",{children:he(V.hostname)}),l.jsx("span",{children:"·"}),l.jsx("span",{className:"m-mono",children:V.ip_address}),l.jsx("span",{children:"·"}),l.jsx("span",{className:"m-mono",children:Q.timestamp})]})]})]}),l.jsxs("div",{className:"mh-right",children:[l.jsxs(Up,{$color:ye.color,$bgColor:ye.bg,children:[l.jsx("span",{className:"dot"}),ye.label]}),l.jsx(Xr,{type:"button",onClick:ht,"aria-label":"Fechar",children:l.jsx(Xi,{size:15})})]})]}),l.jsxs(U1,{"aria-label":"Etapas da execução remota",children:[l.jsxs(zc,{$state:"done",children:[l.jsx("span",{className:"st-mark",children:l.jsx(nr,{size:10,strokeWidth:2.5})}),l.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),l.jsxs(zc,{$state:Ft,children:[l.jsx("span",{className:"st-mark",children:Ft==="done"?l.jsx(nr,{size:10,strokeWidth:2.5}):Ft==="error"?"!":"2"}),l.jsx("span",{className:"st-lbl",children:Ft==="active"?"Na fila do agente":"Enviada ao agente"})]}),l.jsxs(zc,{$state:zt,children:[l.jsx("span",{className:"st-mark",children:zt==="done"?l.jsx(nr,{size:10,strokeWidth:2.5}):zt==="error"?"!":"3"}),l.jsx("span",{className:"st-lbl",children:zt==="error"?"Falha / TTL":"Retorno recebido"})]})]}),De.structured?l.jsx(H1,{children:De.items.map((fn,Ze)=>l.jsxs(V1,{children:[l.jsx("dt",{children:fn.label}),l.jsx("dd",{children:fn.value})]},Ze))}):l.jsxs(Yp,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:[l.jsx("span",{className:"on-ico",children:St?l.jsx(Nl,{size:16}):nt?l.jsx(_l,{size:16}):l.jsx(nr,{size:16})}),l.jsxs("span",{className:"on-body",children:[l.jsx("span",{className:"on-lead",children:ye.lead}),l.jsx("span",{className:"on-msg",children:De.message})]})]}),l.jsxs(il,{children:[l.jsx("div",{className:"mf-left",children:l.jsxs(rr,{type:"button",$variant:"ghost",$copied:$==="report",onClick:()=>Rt("report",De.message),title:"Copiar saída completa da tarefa",children:[$==="report"?l.jsx(nr,{size:13}):l.jsx(Ji,{size:13}),l.jsx("span",{children:$==="report"?"Copiado":"Copiar resultado"})]})}),l.jsxs("div",{className:"mf-right",children:[Q.taskRef&&!nt&&l.jsxs(rr,{type:"button",onClick:()=>Gn(Q.taskRef,Q.paramsRef||{}),children:[l.jsx(uu,{size:13}),l.jsx("span",{children:"Executar novamente"})]}),l.jsx(rr,{type:"button",$variant:"primary",onClick:ht,children:"Fechar"})]})]})]})})})(),Y&&l.jsx(nl,{onClick:()=>je(!1),children:l.jsxs(rl,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[l.jsxs(ol,{children:[l.jsxs("div",{className:"mh-left",children:[l.jsx(sl,{$tone:"danger",children:l.jsx(cu,{size:18})}),l.jsxs("div",{className:"mh-copy",children:[l.jsx("h3",{children:"Remover equipamento do painel"}),l.jsxs("div",{className:"m-sub",children:[l.jsx("span",{children:"Ação permanente"}),l.jsx("span",{children:"·"}),l.jsx("span",{children:"Registrada na auditoria"})]})]})]}),l.jsx("div",{className:"mh-right",children:l.jsx(Xr,{type:"button",onClick:()=>je(!1),"aria-label":"Fechar",children:l.jsx(Xi,{size:15})})})]}),l.jsxs(Gp,{children:[l.jsxs("div",{className:"ts-cell",children:[l.jsx("span",{className:"ts-k",children:"Estação"}),l.jsx("span",{className:"ts-v",children:he(V.hostname)})]}),l.jsxs("div",{className:"ts-cell",children:[l.jsx("span",{className:"ts-k",children:"Endereço IP"}),l.jsx("span",{className:"ts-v",children:V.ip_address||"0.0.0.0"})]}),l.jsxs("div",{className:"ts-cell",children:[l.jsx("span",{className:"ts-k",children:"Setor"}),l.jsx("span",{className:"ts-v",children:he(V.sector_name||"N/D")})]})]}),l.jsx(Dc,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),l.jsxs(il,{children:[l.jsx("div",{className:"mf-left",children:l.jsx("span",{style:{fontSize:"0.71rem",color:se.colors.textMuted},children:"Esc para cancelar"})}),l.jsxs("div",{className:"mf-right",children:[l.jsx(rr,{type:"button",onClick:()=>je(!1),children:"Cancelar"}),l.jsx(rr,{type:"button",$variant:"danger",onClick:async()=>{je(!1),R&&await R(V.id)},children:"Confirmar remoção"})]})]})]})})]})}const K1=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],X1=[{value:"REC",label:"Recepção",desc:"Balcão em L, longarina e madeira"},{value:"CONS",label:"Consultório",desc:"Maca clínica, soro e biombo"},{value:"FARM",label:"Farmácia / Vacina",desc:"Estantes médicas e piso xadrez"},{value:"ADM",label:"Admin / Enfermagem",desc:"Mural de avisos e área clínica"},{value:"TI",label:"Sala Técnica / TI",desc:"Rack de servidor e infraestrutura"}];function Qp(t,o="SETOR"){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Kp(t){const o=String((t==null?void 0:t.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI"].includes(o))return o;const i=`${(t==null?void 0:t.code)||""} ${(t==null?void 0:t.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return i.includes("REC")||i.includes("ACOLH")||(t==null?void 0:t.id)===1?"REC":i.includes("CONS")||i.includes("MED")||i.includes("PSI")||(t==null?void 0:t.id)===2?"CONS":i.includes("FAR")||i.includes("VAC")||i.includes("LAB")||(t==null?void 0:t.id)===3?"FARM":i.includes("TI")||i.includes("CPD")||(t==null?void 0:t.id)===8?"TI":"ADM"}const J1=E.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Z1=E.div`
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
`,ev=E.div`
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
`,tv=E.button`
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
`,Xp=E.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,_o=E.button`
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
`,nv=E.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,js=E.div`
  display: grid;
  grid-template-columns: ${({$cols:t})=>t||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,an=E.div`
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
`,rv=E.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,ov=E.button`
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
`,sv=E.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,iv=E.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,Ns=E.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
`,lv=E.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Jp=E.button`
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
`;function av({isOpen:t,initialMode:o="CREATE_UNIT",units:i=[],activeUnit:a=null,targetSector:d=null,machines:p=[],onClose:m,onCreateUnit:y,onUpdateUnit:g,onDeleteUnit:N,onCreateSector:_,onUpdateSector:T,onDeleteSector:R}){var Oe;const[D,Z]=j.useState(o),[ee,ie]=j.useState(!1),[X,P]=j.useState(""),[te,Ne]=j.useState(""),[be,Te]=j.useState(""),[G,Q]=j.useState(!1),[Fe,oe]=j.useState("USF"),[me,K]=j.useState(""),[ue,ge]=j.useState(!0),[Pe,Ee]=j.useState(""),[ae,z]=j.useState(""),[ne,$]=j.useState(""),[v,I]=j.useState(!1),[we,B]=j.useState("CONS"),[xe,ve]=j.useState(!0),[Se,Y]=j.useState(!0),[je,Re]=j.useState(!1),[ut,Kt]=j.useState(""),[Nt,ht]=j.useState(""),[wn,cn]=j.useState("9"),[qe,Rt]=j.useState("5"),[V,Wt]=j.useState(""),ft=j.useMemo(()=>i.filter(W=>Number(W.id)!==Number(a==null?void 0:a.id)),[i,a]),mt=j.useMemo(()=>((a==null?void 0:a.sectors)||[]).filter(W=>Number(W.id)!==Number(d==null?void 0:d.id)),[a,d]),Ot=j.useMemo(()=>d?p.filter(W=>Number(W.sector_id)===Number(d.id)).length:0,[p,d]),gt=Number(((Oe=a==null?void 0:a.summary)==null?void 0:Oe.total)??p.length??0),Gt=a==null?void 0:a.id,Pt=d==null?void 0:d.id;if(j.useEffect(()=>{var W,tt;t&&(Z(o),P(""),ie(!1),o==="CREATE_UNIT"?(Ne(""),Te(""),Q(!1),oe("USF"),K(""),ge(!0)):o==="EDIT_UNIT"&&a?(Ne(he(a.name||"")),Te(a.code||""),Q(!0),oe(a.unit_type||"USF"),K(he(a.address||""))):o==="DELETE_UNIT"?Ee((W=ft[0])!=null&&W.id?String(ft[0].id):""):o==="CREATE_SECTOR"?(z(""),$(""),I(!1),B("CONS"),ve(!0),Y(!0),Re(!1),Kt(""),ht(""),cn("9"),Rt("5")):o==="EDIT_SECTOR"&&d?(z(he(d.name||"")),$(d.code||""),I(!0),B(Kp(d)),ve(!1),Re(!1),Kt(String(d.bounds_x??0)),ht(String(d.bounds_z??0)),cn(String(d.width_3d??9)),Rt(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&Wt((tt=mt[0])!=null&&tt.id?String(mt[0].id):""))},[t,o,Gt,Pt]),!t)return null;const _t=W=>{var tt,$n;P(""),Z(W),W==="CREATE_UNIT"?(Ne(""),Te(""),Q(!1),oe("USF"),K(""),ge(!0)):W==="EDIT_UNIT"&&a?(Ne(he(a.name||"")),Te(a.code||""),Q(!0),oe(a.unit_type||"USF"),K(he(a.address||""))):W==="DELETE_UNIT"?Ee((tt=ft[0])!=null&&tt.id?String(ft[0].id):""):W==="CREATE_SECTOR"?(z(""),$(""),I(!1),B("CONS"),ve(!0),Y(!0),Re(!1),Kt(""),ht(""),cn("9"),Rt("5")):W==="EDIT_SECTOR"&&d?(z(he(d.name||"")),$(d.code||""),I(!0),B(Kp(d)),ve(!1),Re(!1),Kt(String(d.bounds_x??0)),ht(String(d.bounds_z??0)),cn(String(d.width_3d??9)),Rt(String(d.depth_3d??5))):W==="DELETE_SECTOR"&&Wt(($n=mt[0])!=null&&$n.id?String(mt[0].id):"")},wt=async W=>{W.preventDefault(),P(""),ie(!0);try{D==="CREATE_UNIT"?await y({name:te,code:be,unit_type:Fe,address:me,create_default_sectors:ue}):D==="EDIT_UNIT"&&a?await g(a.id,{name:te,code:be,unit_type:Fe,address:me}):D==="DELETE_UNIT"&&a?await N(a.id,{target_unit_id:Pe?Number(Pe):void 0}):D==="CREATE_SECTOR"&&a?await _(a.id,{name:ae,code:ne,room_theme:we,auto_size:Se,...Se?{}:{width_3d:Number(wn||9),depth_3d:Number(qe||5)},...xe?{}:{bounds_x:ut===""?void 0:Number(ut),bounds_z:Nt===""?void 0:Number(Nt)}}):D==="EDIT_SECTOR"&&d?await T(d.id,{name:ae,code:ne,room_theme:we,width_3d:Number(wn||9),depth_3d:Number(qe||5),bounds_x:ut===""?void 0:Number(ut),bounds_z:Nt===""?void 0:Number(Nt)}):D==="DELETE_SECTOR"&&d&&await R(d.id,{target_sector_id:V?Number(V):void 0}),m()}catch(tt){P((tt==null?void 0:tt.message)||"Não foi possível concluir a operação.")}finally{ie(!1)}},Je=D==="EDIT_SECTOR"||D==="DELETE_SECTOR",it={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${he((a==null?void 0:a.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${he((a==null?void 0:a.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${he((a==null?void 0:a.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${he((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${he((d==null?void 0:d.name)||"")}`}[D];return l.jsx(J1,{onClick:()=>!ee&&m(),children:l.jsxs(Z1,{onClick:W=>W.stopPropagation(),role:"dialog","aria-modal":"true",children:[l.jsxs(ev,{children:[l.jsxs("div",{children:[l.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",a?he(a.code):"RMM"]}),l.jsx("div",{className:"m-title",children:it})]}),l.jsx(tv,{type:"button",onClick:()=>!ee&&m(),title:"Fechar",children:"✕"})]}),Je?l.jsxs(Xp,{children:[l.jsx(_o,{type:"button",$active:D==="EDIT_SECTOR",onClick:()=>_t("EDIT_SECTOR"),children:"Editar Setor"}),l.jsx(_o,{type:"button",$danger:!0,$active:D==="DELETE_SECTOR",onClick:()=>_t("DELETE_SECTOR"),children:"Excluir Setor"})]}):l.jsxs(Xp,{children:[l.jsx(_o,{type:"button",$active:D==="CREATE_UNIT",onClick:()=>_t("CREATE_UNIT"),children:"+ Nova Unidade"}),a&&l.jsxs(l.Fragment,{children:[l.jsx(_o,{type:"button",$active:D==="CREATE_SECTOR",onClick:()=>_t("CREATE_SECTOR"),children:"+ Novo Setor"}),l.jsx(_o,{type:"button",$active:D==="EDIT_UNIT",onClick:()=>_t("EDIT_UNIT"),children:"Editar Unidade"}),l.jsx(_o,{type:"button",$danger:!0,$active:D==="DELETE_UNIT",onClick:()=>_t("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),l.jsxs(nv,{onSubmit:wt,children:[X&&l.jsx(Ns,{$tone:"danger",children:X}),(D==="CREATE_UNIT"||D==="EDIT_UNIT")&&l.jsxs(l.Fragment,{children:[l.jsxs(js,{$cols:"2fr 1fr",children:[l.jsxs(an,{children:[l.jsx("label",{children:"Nome da Unidade de Saúde *"}),l.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:te,onChange:W=>{const tt=W.target.value;Ne(tt),!G&&D==="CREATE_UNIT"&&Te(Qp(tt,"UNI"))}})]}),l.jsxs(an,{children:[l.jsxs("label",{children:["Sigla / Código",l.jsx("span",{className:"hint",children:"Única"})]}),l.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:be,onChange:W=>{Q(!0),Te(W.target.value.toUpperCase())}})]})]}),l.jsxs(js,{$cols:"1fr 1.4fr",children:[l.jsxs(an,{children:[l.jsx("label",{children:"Tipo de Estabelecimento"}),l.jsx("select",{value:Fe,onChange:W=>oe(W.target.value),children:K1.map(W=>l.jsx("option",{value:W.value,children:W.label},W.value))})]}),l.jsxs(an,{children:[l.jsx("label",{children:"Endereço / Bairro"}),l.jsx("input",{type:"text",placeholder:"Ex: Distrito de Camela, Ipojuca - PE",value:me,onChange:W=>K(W.target.value)})]})]}),D==="CREATE_UNIT"&&l.jsxs(Bc,{children:[l.jsx("input",{type:"checkbox",checked:ue,onChange:W=>ge(W.target.checked)}),l.jsx("span",{children:"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]})]}),D==="DELETE_UNIT"&&a&&l.jsxs(l.Fragment,{children:[ft.length===0?l.jsxs(Ns,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",l.jsx("strong",{children:he(a.name)}),"."]}):l.jsxs(Ns,{$tone:"warning",children:["A unidade ",l.jsx("strong",{children:he(a.name)})," possui"," ",l.jsxs("strong",{children:[(a.sectors||[]).length," setor(es)"]})," e"," ",l.jsxs("strong",{children:[gt," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),ft.length>0&&gt>0&&l.jsxs(an,{children:[l.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),l.jsx("select",{value:Pe,onChange:W=>Ee(W.target.value),required:!0,children:ft.map(W=>l.jsxs("option",{value:W.id,children:["[",W.code,"] ",he(W.name)]},W.id))})]})]}),(D==="CREATE_SECTOR"||D==="EDIT_SECTOR")&&l.jsxs(l.Fragment,{children:[l.jsxs(js,{$cols:"2fr 1fr",children:[l.jsxs(an,{children:[l.jsx("label",{children:"Nome do Setor *"}),l.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ae,onChange:W=>{const tt=W.target.value;z(tt),!v&&D==="CREATE_SECTOR"&&$(Qp(tt,"SETOR"))}})]}),l.jsxs(an,{children:[l.jsxs("label",{children:["Sigla / Código",l.jsx("span",{className:"hint",children:"Única na unidade"})]}),l.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:ne,onChange:W=>{I(!0),$(W.target.value.toUpperCase())}})]})]}),l.jsxs(an,{children:[l.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",l.jsx("span",{className:"hint",children:"Define móveis e piso na maquete"})]}),l.jsx(rv,{children:X1.map(W=>l.jsxs(ov,{type:"button",$selected:we===W.value,onClick:()=>B(W.value),children:[l.jsx("div",{className:"t-code",children:W.value}),l.jsx("div",{className:"t-name",children:W.label}),l.jsx("div",{className:"t-desc",children:W.desc})]},W.value))})]}),l.jsx(iv,{type:"button",onClick:()=>Re(W=>!W),children:je?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),je&&l.jsxs(sv,{children:[D==="CREATE_SECTOR"&&l.jsxs(Bc,{style:{background:"#FFFFFF"},children:[l.jsx("input",{type:"checkbox",checked:xe,onChange:W=>ve(W.target.checked)}),l.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),D==="CREATE_SECTOR"&&l.jsxs(Bc,{style:{background:"#FFFFFF"},children:[l.jsx("input",{type:"checkbox",checked:Se,onChange:W=>Y(W.target.checked)}),l.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),l.jsxs(js,{$cols:"repeat(2, 1fr)",children:[l.jsxs(an,{children:[l.jsx("label",{children:"Largura da Sala (m)"}),l.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:wn,disabled:D==="CREATE_SECTOR"&&Se,onChange:W=>cn(W.target.value)})]}),l.jsxs(an,{children:[l.jsx("label",{children:"Profundidade da Sala (m)"}),l.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:qe,disabled:D==="CREATE_SECTOR"&&Se,onChange:W=>Rt(W.target.value)})]})]}),(!xe||D==="EDIT_SECTOR")&&l.jsxs(js,{$cols:"repeat(2, 1fr)",children:[l.jsxs(an,{children:[l.jsx("label",{children:"Posição X Centro (m)"}),l.jsx("input",{type:"number",step:"0.5",value:ut,placeholder:"-4.5, 4.5, 13.5...",onChange:W=>Kt(W.target.value)})]}),l.jsxs(an,{children:[l.jsx("label",{children:"Posição Z Centro (m)"}),l.jsx("input",{type:"number",step:"0.5",value:Nt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:W=>ht(W.target.value)})]})]})]})]}),D==="DELETE_SECTOR"&&d&&l.jsxs(l.Fragment,{children:[mt.length===0&&Ot>0?l.jsxs(Ns,{$tone:"danger",children:["O setor ",l.jsx("strong",{children:he(d.name)})," é o único setor desta unidade e contém ",l.jsxs("strong",{children:[Ot," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):l.jsxs(Ns,{$tone:"warning",children:["Confirma a exclusão do setor"," ",l.jsx("strong",{children:he(d.name)})," (",d.code,") da unidade ",l.jsx("strong",{children:he((a==null?void 0:a.name)||"")}),"?",Ot>0?` Os ${Ot} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),mt.length>0&&Ot>0&&l.jsxs(an,{children:[l.jsx("label",{children:"Transferir computadores deste setor para:"}),l.jsx("select",{value:V,onChange:W=>Wt(W.target.value),required:!0,children:mt.map(W=>l.jsxs("option",{value:W.id,children:["[",W.code,"] ",he(W.name)]},W.id))})]})]}),l.jsxs(lv,{children:[l.jsx(Jp,{type:"button",onClick:()=>!ee&&m(),disabled:ee,children:"Cancelar"}),l.jsx(Jp,{type:"submit",$variant:D==="DELETE_UNIT"||D==="DELETE_SECTOR"?"danger":"primary",disabled:ee||D==="DELETE_UNIT"&&ft.length===0||D==="DELETE_SECTOR"&&mt.length===0&&Ot>0,children:ee?"Processando...":D==="CREATE_UNIT"?"Criar Unidade":D==="EDIT_UNIT"?"Salvar Unidade":D==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":D==="CREATE_SECTOR"?"Criar Setor 3D":D==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Zp=86400,cv=180,uv=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Mt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},lb="#2563EB",ll="#0F766E",ab="#475569";function Uc(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return"<1M";const i=Math.floor(o/60);if(i<60)return`${i}M`;const a=Math.floor(i/60);return a<48?`${a}H`:`${Math.floor(a/24)}D`}function cb(t,o=14){const i=String(t||"ESTAÇÃO").trim();if(i.length<=o)return i;const a=i.match(/([-_]?\d{1,3})$/);if(a&&a[1].length<=4){const d=a[1],p=Math.max(5,o-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,o-1)}…`}function Qh(t,o=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(t==null?void 0:t.health_status)?t.health_status:"NORMAL",a=i==="OFFLINE",d=t!=null&&t.last_seen_at?Date.parse(t.last_seen_at):NaN,p=Number.isFinite(d),m=a&&p?Math.max(0,Math.floor((o-d)/1e3)):null,y=!!(a&&p&&m>=Zp),g=Cu(t==null?void 0:t.agent_version,"2.3.0"),N=t==null?void 0:t.idle_seconds,_=!a&&!g&&N!==null&&N!==void 0&&Number.isFinite(Number(N)),T=_?Math.max(0,Math.floor(Number(N))):null,R=!!(_&&T>=cv),D=!!(_&&T>=Zp),Z=Math.max(0,Math.floor(Number((t==null?void 0:t.pending_messages_count)||0))),ee=y?"OFFLINE_24H":i,ie=Mt[ee]||Mt.NORMAL;let X="ONLINE",P="ONLINE";if(i==="CRITICAL")X="CRÍTICO",P="CRÍTICO";else if(i==="WARNING")X="ATENÇÃO",P="ATENÇÃO";else if(a)if(p){const Ne=Uc(m);X=`OFFLINE · ${Ne}`,P=y?`OFF · ${Ne}`:`OFFLINE · ${Ne}`}else X="OFFLINE",P="OFFLINE";else R&&(X="ONLINE · OCIOSO",P="OCIOSO");let te=15;return i==="CRITICAL"?te=90:y?te=72:i==="WARNING"?te=58:a?te=34:R&&(te=24),Z>0&&(te+=50+Math.min(20,Z*4)),{rawHealth:i,visualKey:ee,visual:ie,isOnline:!a,isOffline:a,isOffline24h:y,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:a&&p?Uc(m):null,hasReliableIdle:_,idleSeconds:T,idleDurationShort:_&&T>=60?Uc(T):null,isOnlineIdle:R,isIdle24h:D,pendingMessages:Z,statusLabel:X,compactStatusLabel:P,priority:te}}function dv(t,o="ALL",i=Date.now()){if(!o||o==="ALL")return!0;const a=Qh(t,i);switch(o){case"ONLINE":return a.isOnline;case"WARNING":return a.rawHealth==="WARNING";case"CRITICAL":return a.rawHealth==="CRITICAL";case"OFFLINE":return a.isOffline;case"OFFLINE_24H":return a.isOffline24h;case"IDLE":return a.isOnlineIdle;case"MESSAGES":return a.pendingMessages>0;default:return!0}}function fv(t=[],o=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const a of t){const d=Qh(a,o);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const pv=j.lazy(()=>zs(()=>import("./DigitalTwin3D-CyzLZZcq.js"),__vite__mapDeps([0,1])).then(t=>({default:t.DigitalTwin3D}))),hv=j.lazy(()=>zs(()=>import("./ModelShowcase-_o-nJhJX.js"),__vite__mapDeps([2,1]))),mv=j.lazy(()=>zs(()=>import("./InventoryView-Bwpca66d.js"),[]).then(t=>({default:t.InventoryView}))),gv=j.lazy(()=>zs(()=>import("./MonitoringAuditView-xzRXqlX0.js"),[]).then(t=>({default:t.MonitoringAuditView}))),xv=j.lazy(()=>zs(()=>import("./SettingsView-4k1wO6IP.js"),[]).then(t=>({default:t.SettingsView}))),yv={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function Kh(t){return String(t||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function vv(t){const o=Kh(t).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const bv=E.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,wv=E.header`
  pointer-events: auto;
  height: 54px;
  flex-shrink: 0;
  background: ${({theme:t})=>t.colors.bgSurface};
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,Sv=E.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,al=E.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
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
`,kv=E.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.bgCanvas};
`,Cv=E.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,Ev=E.div`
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
`,eh=E.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:t})=>t||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,jv=E.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`,Nv=E.div`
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
`,_v=E.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`,Iv=E.button`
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
`,cl=E.button`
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
  color: ${({$accent:t,$danger:o,theme:i})=>o?i.colors.status.CRITICAL:t?i.colors.brandPrimary:i.colors.textSecondary};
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
    background: ${({$accent:t,$danger:o,theme:i})=>o?"rgba(200, 30, 30, 0.08)":t?"rgba(45, 106, 79, 0.16)":i.colors.bgSurfaceHover};
    border-color: ${({$danger:t,theme:o})=>t?"rgba(200, 30, 30, 0.35)":o.colors.borderStrong};
    color: ${({$danger:t,$accent:o,theme:i})=>t?i.colors.status.CRITICAL:o?i.colors.brandPrimaryHover:i.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Tv=E.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,Io=E.span`
  width: 1px;
  height: 20px;
  background: ${({theme:t})=>t.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,Av=E.div`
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
`,Rv=E.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,$v=E.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Lv=E.div`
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
`,Mv=E.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:t,$tone:o})=>t?o||"rgba(45, 106, 79, 0.44)":"transparent"};
  background: ${({$active:t,$activeBg:o})=>t?o||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:t,$tone:o,theme:i})=>t?o||i.colors.textPrimary:i.colors.textSecondary};
  opacity: ${({$zero:t,$active:o})=>t&&!o?.46:1};
  font-size: 0.7rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease, opacity 140ms ease;

  &:hover {
    opacity: 1;
    background: ${({$active:t,$activeBg:o,theme:i})=>t?o||"rgba(45, 106, 79, 0.14)":i.colors.bgSurfaceHover};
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
    color: ${({$active:t,$tone:o,theme:i})=>t?o||i.colors.textPrimary:i.colors.textMuted};
    margin-left: 1px;
  }
`,Ov=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Hc=E.button`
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
`,Pv=E.div`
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
`,Un=E.button`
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
`,Fv=E.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,zv=E.button`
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
`,Dv=E.aside`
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
`,Vc=E.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Wc=E.div`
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
`,Bv=E.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,ul=E.div`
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
`,Gc=E.button`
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
`,dl=E.button`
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
`,Uv=E.div`
  display: flex;
  flex-direction: column;
`,Hv=E.div`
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
`,Vv=E.button`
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
`,th=E.p`
  font-size: 0.76rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  line-height: 1.45;
`,Wv=E.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Gv=E.button`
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
`,Yv=E.footer`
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
`,qv=E.div`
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
`,Qv=E.button`
  min-width: 188px;
  flex-shrink: 0;
  padding: 9px 12px;
  background: ${({$selected:t,$inact:o})=>t?"#F1F7F4":o?"#FFFDF5":"#FFFFFF"};
  border: 1px solid
    ${({$selected:t,$inact:o,theme:i})=>t?i.colors.brandPrimary:o?"rgba(180, 83, 9, 0.45)":i.colors.borderSubtle};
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
`,Kv=E.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Xv=E.div`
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
`,Jv=E.button`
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
`,Zv=E.button`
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
`,fu=E.div`
  position: fixed;
  inset: 0;
  background: ${({theme:t})=>t.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,nh=86400;function Yc(t,o){if(!t)return{isInactive24h:!1,mode:null,seconds:0};const i=t.health_status==="OFFLINE",a=t.last_seen_at?Math.max(0,Math.floor((o-new Date(t.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(t.idle_seconds||0)));return i&&a>=nh?{isInactive24h:!0,mode:"OFFLINE",seconds:a}:!i&&d>=nh?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?a:d}}function To(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return`${o}s`;const i=Math.floor(o/60);if(i<60)return`${i}m`;const a=Math.floor(i/60);return a<24?`${a}h ${i%60}m`:`${Math.floor(a/24)}d ${a%24}h`}const pu="rmm.authToken";function rh(){try{return window.sessionStorage.getItem(pu)||null}catch{return null}}function qc(t){try{t?window.sessionStorage.setItem(pu,t):window.sessionStorage.removeItem(pu)}catch{}}function eb(){const t=j.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return t?l.jsxs(xl,{theme:se,children:[l.jsx(yl,{}),l.jsx(j.Suspense,{fallback:l.jsx(fu,{children:"Carregando cena de homologação 3D..."}),children:l.jsx(hv,{angle:t.angle})})]}):l.jsx(tb,{})}function tb(){var zt,fn,Ze;const[t,o]=j.useState({token:null,user:null,checking:!0}),[i,a]=j.useState(""),[d,p]=j.useState({open:!1,busy:!1,resultMsg:""}),[m,y]=j.useState([]),[g,N]=j.useState(1),[_,T]=j.useState([]),[R,D]=j.useState("MAP"),[Z,ee]=j.useState(null),[ie,X]=j.useState(null),[P,te]=j.useState(null),[Ne,be]=j.useState(null),[Te,G]=j.useState(null),[Q,Fe]=j.useState([]),[oe,me]=j.useState([]),[K,ue]=j.useState([]),[ge,Pe]=j.useState(!1),[Ee,ae]=j.useState("ISO"),[z,ne]=j.useState("PIXEL"),[$,v]=j.useState("ALL"),[I,we]=j.useState(null),[B,xe]=j.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[ve,Se]=j.useState(""),[Y,je]=j.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[Re,ut]=j.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),Kt=j.useRef(g),Nt=j.useRef(P);j.useEffect(()=>{Kt.current=g},[g]),j.useEffect(()=>{Nt.current=P},[P]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",Y?"1":"0")}catch{}},[Y]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",B?"1":"0")}catch{}},[B]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Re?"1":"0")}catch{}},[Re]);const[ht,wn]=j.useState(Date.now()),[cn,qe]=j.useState(()=>Date.now()),[Rt,V]=j.useState({furniture:!0,labels:!0}),[Wt,ft]=j.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),mt=j.useCallback((w="")=>{const q=rh();q&&Xe.logout(q),qc(null),o({token:null,user:null,checking:!1}),Pe(!1),y([]),T([]),D("MAP"),G(null),Fe([]),ue([]),a(w)},[]),Ot=j.useCallback(async()=>{if(t.token)try{await Xe.downloadAgentInstaller(t.token)}catch(w){(w==null?void 0:w.status)===401&&mt("Sua sessão expirou. Faça login novamente.")}},[t.token,mt]),gt=j.useCallback(async(w,q)=>{const A=await Xe.login(w,q);return qc(A.token),a(""),o({token:A.token,user:A.user,checking:!1}),A},[]);j.useEffect(()=>{const w=rh();if(!w){o({token:null,user:null,checking:!1});return}Xe.getMe(w).then(q=>{o({token:w,user:q.user,checking:!1})}).catch(()=>{qc(null),o({token:null,user:null,checking:!1})})},[]);const Gt=((zt=t.user)==null?void 0:zt.role)==="ADMIN_N2"||((fn=t.user)==null?void 0:fn.role)==="TECH_N1",Pt=(w,q=null)=>{ft({isOpen:!0,mode:w,targetSector:q})},_t=()=>{ft(w=>({...w,isOpen:!1}))};j.useEffect(()=>{const w=setInterval(()=>wn(Date.now()),1e3),q=setInterval(()=>qe(Date.now()),3e4);return()=>{clearInterval(w),clearInterval(q)}},[]);const wt=w=>{V(q=>({...q,[w]:!q[w]}))},Je=j.useCallback(async(w,q,A)=>{var L;try{const[fe,Ve,Ae,Yn]=await Promise.all([Xe.getUnits(w),Xe.getMachines(w),Xe.getTaskCatalog(w),Xe.getAlerts(w)]),kt=Ve.machines||[],Sn=kt.filter(Qe=>Number(Qe.unit_id)===Number(q));y(fe.units||[]),T(kt),me(Ae.tasks||[]),ue(Yn.alerts||[]);const Fr=A&&Sn.some(Qe=>Qe.id===Number(A))?A:((L=Sn[0])==null?void 0:L.id)||null;if(Fr){const[Qe,Bo]=await Promise.all([Xe.getMachineDiagnostics(w,Fr),Xe.getMachineMessages(w,Fr).catch(()=>({messages:[]}))]);G(Qe),Fe(Bo.messages||[])}else G(null),Fe([])}catch(fe){if((fe==null?void 0:fe.status)===401){mt("Sua sessão expirou. Faça login novamente.");return}throw fe}},[mt]);j.useEffect(()=>{t.token&&Xe.getAgentVersionInfo().then(w=>ee(w)).catch(()=>{})},[t.token]),j.useEffect(()=>{if(!t.token)return;const w=t.token,q=Kx(w,{onConnect:()=>Pe(!0),onDisconnect:()=>Pe(!1),onMachineUpdated:A=>{const L=Number(Kt.current),fe=Number(A.unit_id),Ve=L>0&&fe===L;T(Ae=>Ae.some(kt=>kt.id===A.id)?Ae.map(kt=>kt.id===A.id?A:kt):[...Ae,A]),G(Ae=>!Ae||!Ae.machine?Ae:Ae.machine.id===A.id?Ve?{...Ae,machine:A}:null:Ae),Xe.getUnits(w).then(Ae=>y(Ae.units||[])).catch(()=>{})},onMachineDeleted:({id:A})=>{T(L=>L.filter(fe=>fe.id!==Number(A))),G(L=>{var fe;return((fe=L==null?void 0:L.machine)==null?void 0:fe.id)===Number(A)?null:L}),Xe.getUnits(w).then(L=>y(L.units||[])).catch(()=>{})},onAlertTriggered:A=>{ue(L=>[A,...L.filter(fe=>fe.id!==A.id).slice(0,99)])},onTaskUpdated:A=>{const L=Nt.current;A&&A.machine_id&&G(fe=>{var kt;if(!fe||Number((kt=fe.machine)==null?void 0:kt.id)!==Number(A.machine_id))return fe;const Ve=fe.tasks||[],Yn=Ve.some(Sn=>Sn.task_id===A.task_id)?Ve.map(Sn=>Sn.task_id===A.task_id?A:Sn):[A,...Ve];return{...fe,tasks:Yn}}),A!=null&&A.machine_id&&Number(A.machine_id)===Number(L)&&Xe.getMachineDiagnostics(w,A.machine_id).then(fe=>{Number(Nt.current)===Number(A.machine_id)&&G(fe)}).catch(()=>{})},onAgentMessage:A=>{if(!A||!A.machine_id)return;const L=Number(A.machine_id);T(Ve=>Ve.map(Ae=>Number(Ae.id)!==L?Ae:A.direction==="CLIENT_TO_SERVER"?{...Ae,pending_messages_count:Math.max(0,Number(Ae.pending_messages_count||0))+1,last_client_message_at:A.created_at||new Date().toISOString(),last_client_message_id:A.id||Ae.last_client_message_id||null}:A.direction==="SERVER_TO_CLIENT"?{...Ae,pending_messages_count:0}:Ae));const fe=Number(Nt.current);!fe||L!==fe||Fe(Ve=>A.id!==void 0&&Ve.some(Ae=>Ae.id===A.id)?Ve:[...Ve,A])},onUnitsUpdated:A=>{Array.isArray(A==null?void 0:A.units)&&y(A.units)},onAuditCreated:A=>{A&&A.id&&X(A)}});return()=>{q.close()}},[t.token]),j.useEffect(()=>{if(!t.token)return;Je(t.token,g,P).catch(()=>{});const w=setInterval(()=>{Je(t.token,g,P).catch(()=>{})},12e3);return()=>clearInterval(w)},[t.token,g,P,Je]),j.useEffect(()=>{m.length>0&&!m.some(w=>w.id===Number(g))&&(N(m[0].id),be(null),te(null),G(null))},[m,g]);const it=j.useMemo(()=>_.filter(w=>Number(w.unit_id)===Number(g)),[_,g]),Oe=m.find(w=>w.id===Number(g))||m[0],W=it.find(w=>w.id===Number(P))||it[0]||null,tt=j.useMemo(()=>((Oe==null?void 0:Oe.sectors)||[]).find(w=>w.id===Number(Ne))||null,[Oe,Ne]),$n=j.useMemo(()=>{const w=K.filter(A=>A.status!=="RESOLVED").length,q=_.filter(A=>Yc(A,ht).isInactive24h?!K.some(fe=>Number(fe.machine_id)===Number(A.id)&&fe.metric_name==="INACTIVITY_24H"&&fe.status!=="RESOLVED"):!1).length;return w+q},[K,_,ht]),un=cn,Ye=j.useMemo(()=>fv(it,un),[it,un]),Ln=j.useMemo(()=>{let w=it;if($!=="ALL"&&(w=w.filter(A=>dv(A,$,un))),!ve.trim())return w;const q=ve.toLowerCase();return w.filter(A=>String(A.hostname||"").toLowerCase().includes(q)||String(A.ip_address||"").toLowerCase().includes(q)||String(A.sector_name||"").toLowerCase().includes(q))},[it,$,un,ve]),dn=m.reduce((w,q)=>{var A,L,fe,Ve,Ae;return{total:w.total+(((A=q.summary)==null?void 0:A.total)||0),NORMAL:w.NORMAL+(((L=q.summary)==null?void 0:L.NORMAL)||0),WARNING:w.WARNING+(((fe=q.summary)==null?void 0:fe.WARNING)||0),CRITICAL:w.CRITICAL+(((Ve=q.summary)==null?void 0:Ve.CRITICAL)||0),OFFLINE:w.OFFLINE+(((Ae=q.summary)==null?void 0:Ae.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function $r(w){const q=await Xe.dispatchAuthorizedTask(t.token,w);return await Je(t.token,g,w.machineId),q}async function Lr(w,q){return(await Xe.getApprovedPrinters(t.token,w,q)).printers||[]}async function Mn(w){const q=await Xe.refreshMachineTelemetryNow(t.token,w);return await Je(t.token,g,w),q}async function On(w){const q=await Xe.updateMachineAgent(t.token,w);return await Je(t.token,g,w),q}async function Gn(){p(w=>({...w,busy:!0,resultMsg:""}));try{const w=await Xe.updateAllAgents(t.token);await Je(t.token,g,P),p({open:!0,busy:!1,resultMsg:w.message||"Ordem de atualização enviada para todas as máquinas."})}catch(w){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${w.message}`})}}async function no(w,q){const A=await Xe.sendMachineMessage(t.token,w,q);return await Je(t.token,g,w),A}async function Mr(w,{unitId:q,sectorId:A}){const L=await Xe.updateMachineLocation(t.token,w,{unitId:q,sectorId:A}),fe=R==="MAP"?Number(q):g;return R==="MAP"&&N(Number(q)),await Je(t.token,fe,w),L}async function Or(w,q){const A=await Xe.revokeMachine(t.token,w,q,q?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Je(t.token,g,P),A}function lr(w){w&&(w.unit_id&&N(Number(w.unit_id)),te(Number(w.id)),be(null),ae("FOCUS"),D("MAP"))}const ar=j.useCallback(w=>{w&&(te(w.id),be(null),ae("FOCUS"))},[]),Pr=j.useCallback(w=>{w&&(te(w.id),be(null),ae("FOCUS"),we({tab:"CHAT",nonce:Date.now()}))},[]);async function M(w){await Xe.deleteMachine(t.token,w),te(null),await Je(t.token,g,null)}async function J(w){var L;const q=await Xe.createUnit(t.token,w);Array.isArray(q.units)&&y(q.units);const A=((L=q.unit)==null?void 0:L.id)||g;return N(A),te(null),be(null),G(null),ae("ISO"),await Je(t.token,A,null),q}async function ye(w,q){const A=await Xe.updateUnit(t.token,w,q);return Array.isArray(A.units)&&y(A.units),await Je(t.token,g,P),A}async function De(w,q){var Ve;const A=await Xe.deleteUnit(t.token,w,q),L=Array.isArray(A.units)?A.units:[];y(L);const fe=A.target_unit_id||((Ve=L[0])==null?void 0:Ve.id)||1;return N(fe),te(null),be(null),G(null),ae("ISO"),await Je(t.token,fe,null),A}async function nt(w,q){var L;const A=await Xe.createSector(t.token,w,q);return Array.isArray(A.units)&&y(A.units),(L=A.sector)!=null&&L.id&&(be(A.sector.id),ae("SECTOR")),await Je(t.token,g,P),A}async function St(w,q){const A=await Xe.updateSector(t.token,w,q);return Array.isArray(A.units)&&y(A.units),await Je(t.token,g,P),A}async function Ft(w,q){const A=await Xe.deleteSector(t.token,w,q);return Array.isArray(A.units)&&y(A.units),Number(Ne)===Number(w)&&(be(null),ae("ISO")),await Je(t.token,g,P),A}return t.checking?l.jsxs(xl,{theme:se,children:[l.jsx(yl,{}),l.jsx(fu,{children:"Validando sessão Pulso RMM..."})]}):!t.token||!t.user?l.jsxs(xl,{theme:se,children:[l.jsx(yl,{}),l.jsx(u1,{onAuthenticated:gt,sessionNotice:i})]}):l.jsxs(xl,{theme:se,children:[l.jsx(yl,{}),R==="MAP"&&(z==="PIXEL"?l.jsx(vy,{activeUnit:Oe,machines:it,selectedMachine:W,selectedSector:tt,onSelectMachine:w=>{te(w.id),be(null)}}):l.jsx(j.Suspense,{fallback:l.jsx(fu,{children:"Carregando Gêmeo Digital 3D..."}),children:l.jsx(pv,{activeUnit:Oe,machines:it,selectedMachine:W,selectedSector:tt,activeFilter:$,nowTimestamp:un,cameraMode:Ee,roomVariant:f1(),sceneLayers:Rt,onUserOrbit:()=>{Ee!=="FREE"&&ae("FREE")},onSelectMachine:ar,onOpenMachineChat:Pr})})),l.jsxs(bv,{children:[l.jsxs(wv,{children:[l.jsxs(Ev,{children:[l.jsx(au,{size:26}),l.jsxs("div",{className:"brand-copy",children:[l.jsx("span",{className:"brand-title",children:"Pulso RMM"}),l.jsxs("span",{className:"brand-status",children:[l.jsx(eh,{$color:ge?se.colors.status.NORMAL:se.colors.status.WARNING}),l.jsx("span",{children:ge?"Tempo real ativo":"Reconectando"})]})]})]}),l.jsx(Io,{"aria-hidden":"true"}),l.jsxs(Sv,{"aria-label":"Módulos do Pulso RMM",children:[l.jsxs(al,{type:"button",$active:R==="MAP","aria-current":R==="MAP"?"page":void 0,onClick:()=>D("MAP"),children:[l.jsx(Dy,{size:13}),l.jsx("span",{children:"Mapa"})]}),l.jsxs(al,{type:"button",$active:R==="INVENTORY","aria-current":R==="INVENTORY"?"page":void 0,onClick:()=>D("INVENTORY"),children:[l.jsx(By,{size:13}),l.jsx("span",{children:"Inventário"})]}),l.jsxs(al,{type:"button",$active:R==="MONITORING","aria-current":R==="MONITORING"?"page":void 0,onClick:()=>D("MONITORING"),children:[l.jsx(Uy,{size:13}),l.jsx("span",{children:"Monitoramento"}),$n>0&&l.jsx("span",{className:"m-badge",children:$n})]}),l.jsxs(al,{type:"button",$active:R==="SETTINGS","aria-current":R==="SETTINGS"?"page":void 0,onClick:()=>D("SETTINGS"),children:[l.jsx(Hy,{size:13}),l.jsx("span",{children:"Configurações"})]})]}),R==="MAP"?l.jsxs(l.Fragment,{children:[l.jsx(Io,{"aria-hidden":"true"}),l.jsxs(jv,{"aria-label":"Unidades de Saúde",children:[l.jsx(Nv,{children:m.map(w=>{var L,fe;const q=w.id===Number(g),A=he(w.name);return l.jsxs(Iv,{type:"button",$active:q,"aria-current":q?"page":void 0,title:`${A} (${((L=w.summary)==null?void 0:L.total)||0} estações)`,onClick:()=>{N(w.id),te(null),be(null),v("ALL"),G(null),ae("ISO")},children:[l.jsx("span",{className:"u-name",children:A}),l.jsx("span",{className:"u-count",children:((fe=w.summary)==null?void 0:fe.total)||0})]},w.id)})}),Gt&&l.jsxs(_v,{children:[l.jsx(cl,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Pt("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:l.jsx(Ap,{size:14})}),Oe&&l.jsx(cl,{type:"button",$iconOnly:!0,onClick:()=>Pt("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:l.jsx(Rp,{size:14})})]})]})]}):l.jsx("div",{style:{flex:1}}),l.jsxs(Tv,{children:[l.jsxs(cl,{type:"button",onClick:Ot,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[l.jsx(by,{size:14}),l.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Ze=t.user)==null?void 0:Ze.role)==="ADMIN_N2"&&l.jsxs(cl,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[l.jsx(qh,{size:14}),l.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),l.jsx(Io,{"aria-hidden":"true"}),l.jsxs(Av,{title:t.user.email,children:[l.jsx("span",{className:"u-avatar",children:vv(t.user.name)}),l.jsxs("div",{className:"u-meta",children:[l.jsx("span",{className:"u-name",children:Kh(t.user.name)}),l.jsx("span",{className:"u-role",children:yv[t.user.role]||t.user.role})]}),l.jsx(dl,{type:"button",$danger:!0,onClick:()=>mt(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:l.jsx(wy,{size:14})})]})]})]}),R==="MAP"?l.jsxs(Rv,{children:[l.jsxs($v,{children:[l.jsx(Pv,{children:B?l.jsxs(l.Fragment,{children:[l.jsx("span",{style:{fontFamily:se.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:se.colors.textSecondary,padding:"0 8px"},children:z==="PIXEL"?"Pixel Art":`3D · ${Ee}`}),l.jsxs(Un,{type:"button",onClick:()=>xe(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[l.jsx(Rc,{size:14}),l.jsx("span",{children:"Visualização"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs(Un,{type:"button",$active:z==="PIXEL",onClick:()=>ne("PIXEL"),title:"Planta isométrica em Pixel Art",children:[l.jsx(Ay,{size:13}),l.jsx("span",{children:"Pixel Art"})]}),l.jsxs(Un,{type:"button",$active:z==="3D",onClick:()=>ne("3D"),title:"Maquete tridimensional interativa",children:[l.jsx(Ty,{size:13}),l.jsx("span",{children:"3D"})]}),z==="3D"&&l.jsxs(l.Fragment,{children:[l.jsx(Io,{"aria-hidden":"true"}),l.jsx(Un,{type:"button",$active:Ee==="ISO",onClick:()=>{be(null),ae("ISO")},children:"ISO"}),l.jsx(Un,{type:"button",$active:Ee==="TOP",onClick:()=>ae("TOP"),children:"Topo"}),l.jsx(Un,{type:"button",$active:Ee==="FOCUS",onClick:()=>ae("FOCUS"),children:"Foco"}),l.jsx(Un,{type:"button",$active:Ee==="ORBIT",onClick:()=>ae(w=>w==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da maquete",children:"360°"}),l.jsx(Io,{"aria-hidden":"true"}),l.jsxs(Un,{type:"button",$active:Rt.furniture,onClick:()=>wt("furniture"),title:"Alternar mobiliário 3D",children:[l.jsx(Ny,{size:13}),l.jsx("span",{children:"Mobiliário"})]}),l.jsxs(Un,{type:"button",$active:Rt.labels,onClick:()=>wt("labels"),title:"Alternar rótulos das estações",children:[l.jsx(_y,{size:13}),l.jsx("span",{children:"Rótulos"})]})]}),l.jsx(Io,{"aria-hidden":"true"}),l.jsx(Un,{type:"button",onClick:()=>xe(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:l.jsx(Rc,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!B||$!=="ALL")&&l.jsxs(Lv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[uv.filter(w=>w.id!=="IDLE"||Ye.supportsIdleCount>0||Ye.idle>0).map(w=>{const q={ALL:Ye.total,ONLINE:Ye.online,WARNING:Ye.warning,CRITICAL:Ye.critical,OFFLINE:Ye.offline,OFFLINE_24H:Ye.offline24h,IDLE:Ye.idle,MESSAGES:Ye.withMessages},A={ALL:{dot:se.colors.textSecondary,tone:se.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Mt.NORMAL.accent,tone:Mt.NORMAL.text,bg:Mt.NORMAL.pillBg},WARNING:{dot:Mt.WARNING.accent,tone:Mt.WARNING.text,bg:Mt.WARNING.pillBg},CRITICAL:{dot:Mt.CRITICAL.accent,tone:Mt.CRITICAL.text,bg:Mt.CRITICAL.pillBg},OFFLINE:{dot:Mt.OFFLINE.accent,tone:Mt.OFFLINE.text,bg:Mt.OFFLINE.pillBg},OFFLINE_24H:{dot:Mt.OFFLINE_24H.accent,tone:Mt.OFFLINE_24H.text,bg:Mt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:ll,tone:ll,bg:"rgba(15, 118, 110, 0.12)"}},L=A[w.id]||A.ALL,fe=q[w.id]??0,Ve=$===w.id;return l.jsxs(Mv,{type:"button","data-map-filter":w.id,$active:Ve,$zero:fe===0&&w.id!=="ALL",$dot:L.dot,$tone:L.tone,$activeBg:L.bg,"aria-pressed":Ve,onClick:()=>v(Ae=>Ae===w.id&&w.id!=="ALL"?"ALL":w.id),children:[w.id==="MESSAGES"?l.jsx(Lc,{size:11}):w.id==="OFFLINE_24H"?l.jsx(_l,{size:11}):w.id==="IDLE"?l.jsx(Mp,{size:11}):w.id==="CRITICAL"?l.jsx(Vy,{size:11}):l.jsx("span",{className:"f-dot"}),l.jsx("span",{children:w.label}),l.jsx("span",{className:"f-cnt",children:fe})]},w.id)}),$!=="ALL"&&l.jsxs(Gc,{type:"button",onClick:()=>v("ALL"),title:"Limpar filtro e voltar à visão geral",children:[l.jsx(Lp,{size:11}),l.jsx("span",{children:"Limpar"})]})]})]}),l.jsxs(Fv,{children:[(()=>{const q=[...it.map(L=>({machine:L,info:Yc(L,ht)})).filter(({info:L})=>L.isInactive24h).filter(({machine:L})=>!K.some(fe=>Number(fe.machine_id)===Number(L.id)&&fe.metric_name==="INACTIVITY_24H"&&fe.status!=="RESOLVED")).map(({machine:L,info:fe})=>({id:`live-inact-${L.id}`,machine_id:L.id,hostname:L.hostname,unit_name:L.unit_name||(Oe==null?void 0:Oe.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:fe.mode==="OFFLINE"?`Sem comunicação há ${To(fe.seconds)} (>24h).`:`Ligado sem interação há ${To(fe.seconds)} (>24h).`})),...K],A=q.filter(L=>L.status!=="RESOLVED").length;return Re?l.jsxs(zv,{type:"button",onClick:()=>ut(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[l.jsx(Iy,{size:15}),l.jsx("span",{children:"Painel"}),A>0&&l.jsx("span",{className:"alert-pill",children:A})]}):l.jsxs(Dv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[l.jsxs(Vc,{children:[l.jsxs(Wc,{children:[l.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),l.jsxs("div",{className:"sec-actions",children:[l.jsxs("span",{className:"sec-meta",title:`Total global: ${dn.total} PCs`,children:[Ye.total," PCs"]}),l.jsx(dl,{type:"button",onClick:()=>ut(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:l.jsx(Yh,{size:14})})]})]}),l.jsxs(Bv,{children:[l.jsxs(ul,{$color:se.colors.status.NORMAL,children:[l.jsx("span",{className:"num",children:Ye.online}),l.jsx("span",{className:"lbl",children:"Online"})]}),l.jsxs(ul,{$color:se.colors.status.WARNING,children:[l.jsx("span",{className:"num",children:Ye.warning}),l.jsx("span",{className:"lbl",children:"Atenção"})]}),l.jsxs(ul,{$color:se.colors.status.CRITICAL,children:[l.jsx("span",{className:"num",children:Ye.critical}),l.jsx("span",{className:"lbl",children:"Crítico"})]}),l.jsxs(ul,{$color:se.colors.status.OFFLINE,children:[l.jsx("span",{className:"num",children:Ye.offline}),l.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Ye.offline24h>0||Ye.totalPendingMessages>0||Ye.idle>0)&&l.jsxs(Ov,{children:[Ye.offline24h>0&&l.jsxs(Hc,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>v(L=>L==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[l.jsx(_l,{size:11}),l.jsxs("span",{children:["Offline >24h: ",l.jsx("strong",{children:Ye.offline24h})]})]}),Ye.totalPendingMessages>0&&l.jsxs(Hc,{type:"button",$color:ll,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>v(L=>L==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[l.jsx(Lc,{size:11}),l.jsxs("span",{children:["Mensagens: ",l.jsx("strong",{children:Ye.totalPendingMessages})]})]}),Ye.idle>0&&l.jsxs(Hc,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>v(L=>L==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[l.jsx(Mp,{size:11}),l.jsxs("span",{children:["Ociosos: ",l.jsx("strong",{children:Ye.idle})]})]})]})]}),l.jsxs(Vc,{children:[l.jsxs(Wc,{children:[l.jsxs("span",{className:"sec-title",children:["Setores",l.jsxs("span",{className:"sec-meta",children:["(",((Oe==null?void 0:Oe.sectors)||[]).length,")"]})]}),l.jsxs("div",{className:"sec-actions",children:[Ne&&l.jsxs(Gc,{type:"button",onClick:()=>{be(null),ae("ISO")},title:"Voltar para a visão geral da maquete",children:[l.jsx(Lp,{size:12}),l.jsx("span",{children:"Geral"})]}),Gt&&Oe&&l.jsxs(Gc,{type:"button",onClick:()=>Pt("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[l.jsx(Ap,{size:12}),l.jsx("span",{children:"Setor"})]})]})]}),((Oe==null?void 0:Oe.sectors)||[]).length===0?l.jsxs(th,{children:["Nenhum setor cadastrado."," ",Gt&&'Use "+ Setor" para adicionar uma sala.']}):l.jsx(Uv,{children:((Oe==null?void 0:Oe.sectors)||[]).map(L=>{const fe=it.filter(Ae=>Number(Ae.sector_id)===Number(L.id)),Ve=Ne===L.id;return l.jsxs(Hv,{$selected:Ve,onClick:()=>{Ve?(be(null),ae("ISO")):(be(L.id),ae("SECTOR"))},title:`Filtrar e aproximar no setor ${he(L.name)}`,children:[l.jsxs("div",{className:"s-info",children:[l.jsx("div",{className:"s-name",children:he(L.name)}),l.jsx("div",{className:"s-code",children:L.code})]}),l.jsxs("div",{className:"s-right",children:[l.jsx("span",{className:"s-count",children:fe.length}),Gt&&l.jsxs("div",{className:"s-controls",children:[l.jsx(dl,{type:"button",title:`Editar setor ${he(L.name)}`,"aria-label":`Editar setor ${he(L.name)}`,onClick:Ae=>{Ae.stopPropagation(),Pt("EDIT_SECTOR",L)},children:l.jsx(Rp,{size:13})}),l.jsx(dl,{type:"button",$danger:!0,title:`Excluir setor ${he(L.name)}`,"aria-label":`Excluir setor ${he(L.name)}`,onClick:Ae=>{Ae.stopPropagation(),Pt("DELETE_SECTOR",L)},children:l.jsx(cu,{size:13})})]})]})]},L.id)})})]}),l.jsxs(Vc,{children:[l.jsxs(Wc,{children:[l.jsx("span",{className:"sec-title",children:"Alertas recentes"}),l.jsxs("span",{className:"sec-meta",children:[A," ",A===1?"ativo":"ativos"]})]}),q.length===0?l.jsx(th,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):q.slice(0,5).map(L=>l.jsxs(Vv,{type:"button",$severity:L.severity,$clickable:!!L.machine_id,onClick:()=>{L.machine_id&&(te(Number(L.machine_id)),ae("FOCUS"))},title:L.machine_id?"Clique para focar esta estação":void 0,children:[l.jsxs("div",{className:"a-top",children:[l.jsx("span",{children:he(L.hostname||`PC #${L.machine_id}`)}),l.jsx("span",{className:"a-tag",children:L.metric_name==="INACTIVITY_24H"&&L.status!=="RESOLVED"?"Inativo >24h":L.status||L.severity})]}),l.jsx("div",{className:"a-msg",children:he(L.message)}),l.jsxs("div",{className:"a-meta",children:[he(L.unit_name||""),L.external_ticket_id?` · #${L.external_ticket_id}`:""]})]},L.id||L.incident_key))]})]})})(),l.jsx(Q1,{diagnostics:Te,units:m,chatMessages:Q,taskCatalog:oe,currentUser:t.user||{name:"Operador",role:"VIEWER"},requestedTab:I,onDispatchTask:$r,onLoadPrinters:Lr,onRefreshTelemetryNow:Mn,onUpdateMachineAgent:On,onSendMessage:no,onUpdateLocation:Mr,onDeleteMachine:M,onFocusCamera:()=>ae("FOCUS")})]}),l.jsxs(Wv,{children:[l.jsxs(Gv,{type:"button",$collapsed:Y,onClick:()=>je(w=>!w),"aria-expanded":!Y,"aria-controls":"rmm-bottom-dock","aria-label":Y?"Expandir lista de computadores":"Recolher lista de computadores",children:[l.jsx("span",{className:"arrow","aria-hidden":"true",children:l.jsx(Rc,{size:13})}),l.jsx("span",{children:Y?`${it.length} ${it.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),l.jsxs(Yv,{id:"rmm-bottom-dock",$collapsed:Y,"aria-hidden":Y,children:[l.jsxs(qv,{children:[l.jsxs("div",{children:[l.jsx("div",{className:"dock-title",children:he((Oe==null?void 0:Oe.name)||"Unidade")}),l.jsxs("div",{className:"dock-sub",children:[Ln.length," de ",it.length," estações"]})]}),l.jsxs("div",{className:"search-wrap",children:[l.jsx("span",{className:"search-icon",children:l.jsx(Sy,{size:13})}),l.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:ve,onChange:w=>Se(w.target.value)})]})]}),Ln.length===0&&l.jsxs("div",{style:{fontSize:"0.78rem",color:se.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),l.jsx("button",{type:"button",onClick:Ot,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:se.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Ln.map(w=>{const q=se.colors.status[w.health_status]||se.colors.status.NORMAL,A=(W==null?void 0:W.id)===w.id,L=Math.min(100,Math.max(0,Number(w.cpu_usage_pct||0))),fe=Math.min(100,Math.max(0,Number(w.ram_usage_pct||0))),Ve=Math.min(100,Math.max(0,Number(w.disk_usage_pct||0))),Ae=Math.max(0,Math.floor(Number(w.idle_seconds||0))),Yn=Cu(w.agent_version,"2.3.0"),kt=Yc(w,ht),Sn=w.last_seen_at?Math.max(0,Math.floor((ht-new Date(w.last_seen_at).getTime())/1e3)):0,Fr=kt.isInactive24h?`Inativo >24h (${To(kt.seconds)})`:w.health_status==="OFFLINE"?`Desligado há ${To(Sn)}`:Yn?`Ativo (${w.agent_version||"2.2.0"})`:Ae<180?`Em uso (${To(Ae)})`:`Ocioso há ${To(Ae)}`,Qe=kt.isInactive24h?se.colors.status.CRITICAL:w.health_status==="OFFLINE"?se.colors.status.OFFLINE:Ae<180?se.colors.status.NORMAL:se.colors.status.WARNING,Bo=w.health_status==="NORMAL"?"Online":w.health_status==="WARNING"?"Atenção":w.health_status==="CRITICAL"?"Crítico":"Offline";return l.jsxs(Qv,{type:"button",$selected:A,$inact:kt.isInactive24h,$prnOk:!!w.spooler_running,onClick:()=>{te(w.id),ae("FOCUS")},children:[l.jsxs("div",{className:"n-top",children:[l.jsxs("span",{className:"n-sector",children:[l.jsx(eh,{$color:q}),w.sector_code]}),l.jsx("span",{children:Bo})]}),l.jsxs("div",{className:"n-host",children:[l.jsx("span",{children:w.hostname}),l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(w.pending_messages_count||0)>0&&l.jsxs("span",{title:`${w.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:ll,fontSize:"0.64rem",fontWeight:700},children:[l.jsx(Lc,{size:10}),w.pending_messages_count]}),l.jsx("span",{className:"n-prn",title:w.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:l.jsx(Lo,{size:13})})]})]}),l.jsxs("div",{className:"n-metrics",children:["CPU ",L.toFixed(0),"% · RAM ",fe.toFixed(0),"% · ",w.ip_address]}),l.jsxs("div",{className:"n-activity",style:{color:Qe},children:[kt.isInactive24h&&l.jsx(Nl,{size:12}),l.jsx("span",{children:Fr})]}),l.jsxs("div",{className:"n-bars",children:[l.jsx("div",{className:"bar-track",title:`CPU: ${L.toFixed(0)}%`,children:l.jsx("i",{style:{width:`${L}%`,background:se.colors.status.NORMAL}})}),l.jsx("div",{className:"bar-track",title:`RAM: ${fe.toFixed(0)}%`,children:l.jsx("i",{style:{width:`${fe}%`,background:se.colors.brandPrimaryLight}})}),l.jsx("div",{className:"bar-track",title:`Disco: ${Ve.toFixed(0)}%`,children:l.jsx("i",{style:{width:`${Ve}%`,background:se.colors.status.OFFLINE}})})]})]},w.id)})]})]})]}):l.jsx(kv,{children:l.jsxs(j.Suspense,{fallback:l.jsx(Cv,{children:"Carregando módulo..."}),children:[R==="INVENTORY"&&l.jsx(mv,{token:t.token,units:m,allMachines:_,currentUser:t.user,latestAgentVersion:(Z==null?void 0:Z.latest_version)||"2.7.0-native-exe",onOpenMachineInMap:lr,onUpdateLocation:Mr,onRevokeMachine:Or,onRefreshFleet:()=>Je(t.token,g,P)}),R==="MONITORING"&&l.jsx(gv,{token:t.token,units:m,allMachines:_,alerts:K,currentUser:t.user,latestAuditEvent:ie,onOpenMachineInMap:lr,onRefreshFleet:()=>Je(t.token,g,P)}),R==="SETTINGS"&&l.jsx(xv,{token:t.token,currentUser:t.user,allMachines:_,agentInfo:Z,onDownloadAgent:Ot,onRevokeMachine:Or})]})})]}),l.jsx(av,{isOpen:Wt.isOpen,initialMode:Wt.mode,units:m,activeUnit:Oe,targetSector:Wt.targetSector,machines:it,onClose:_t,onCreateUnit:J,onUpdateUnit:ye,onDeleteUnit:De,onCreateSector:nt,onUpdateSector:St,onDeleteSector:Ft}),d.open&&l.jsx(Kv,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:l.jsxs(Xv,{onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true",children:[l.jsx("h3",{children:"Confirmar atualização global de agentes"}),l.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",l.jsxs("strong",{children:[dn.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&l.jsx("div",{className:"modal-result",children:d.resultMsg}),l.jsxs("div",{className:"modal-actions",children:[l.jsx(Zv,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&l.jsx(Jv,{type:"button",disabled:d.busy,onClick:Gn,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}G0.createRoot(document.getElementById("root")).render(l.jsx(Vt.StrictMode,{children:l.jsx(eb,{})}));export{Rp as A,Ly as B,ob as C,Xi as D,Xe as E,rb as F,nb as G,$y as H,Mp as I,Ry as J,Ap as K,cu as L,ll as M,Vt as R,lb as S,cb as a,Lc as b,ab as c,Qh as d,Vy as e,he as f,E as g,Nl as h,_l as i,l as j,du as k,ib as l,dv as m,G0 as n,hu as o,P0 as p,Cu as q,j as r,uu as s,by as t,sb as u,Ny as v,Sy as w,nr as x,Ji as y,My as z};
