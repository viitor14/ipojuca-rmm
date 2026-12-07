const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-DYopfY5p.js","assets/assetLoader-B5FrqRFF.js","assets/ModelShowcase-EkEsAaRM.js"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function a(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=a(d);fetch(d.href,p)}})();function Qg(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Lc={exports:{}},ti={},Oc={exports:{}},Be={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mp;function Xg(){if(mp)return Be;mp=1;var t=Symbol.for("react.element"),o=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),h=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),P=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),L=Symbol.iterator;function F(b){return b===null||typeof b!="object"?null:(b=L&&b[L]||b["@@iterator"],typeof b=="function"?b:null)}var te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ne=Object.assign,Q={};function O(b,M,me){this.props=b,this.context=M,this.refs=Q,this.updater=me||te}O.prototype.isReactComponent={},O.prototype.setState=function(b,M){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,M,"setState")},O.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function W(){}W.prototype=O.prototype;function j(b,M,me){this.props=b,this.context=M,this.refs=Q,this.updater=me||te}var $=j.prototype=new W;$.constructor=j,ne($,O.prototype),$.isPureReactComponent=!0;var re=Array.isArray,H=Object.prototype.hasOwnProperty,ie={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function pe(b,M,me){var se,ge={},ue=null,Z=null;if(M!=null)for(se in M.ref!==void 0&&(Z=M.ref),M.key!==void 0&&(ue=""+M.key),M)H.call(M,se)&&!U.hasOwnProperty(se)&&(ge[se]=M[se]);var fe=arguments.length-2;if(fe===1)ge.children=me;else if(1<fe){for(var Ne=Array(fe),Oe=0;Oe<fe;Oe++)Ne[Oe]=arguments[Oe+2];ge.children=Ne}if(b&&b.defaultProps)for(se in fe=b.defaultProps,fe)ge[se]===void 0&&(ge[se]=fe[se]);return{$$typeof:t,type:b,key:ue,ref:Z,props:ge,_owner:ie.current}}function S(b,M){return{$$typeof:t,type:b.type,key:M,ref:b.ref,props:b.props,_owner:b._owner}}function Se(b){return typeof b=="object"&&b!==null&&b.$$typeof===t}function Re(b){var M={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(me){return M[me]})}var Ee=/\/+/g;function ae(b,M){return typeof b=="object"&&b!==null&&b.key!=null?Re(""+b.key):M.toString(36)}function Pe(b,M,me,se,ge){var ue=typeof b;(ue==="undefined"||ue==="boolean")&&(b=null);var Z=!1;if(b===null)Z=!0;else switch(ue){case"string":case"number":Z=!0;break;case"object":switch(b.$$typeof){case t:case o:Z=!0}}if(Z)return Z=b,ge=ge(Z),b=se===""?"."+ae(Z,0):se,re(ge)?(me="",b!=null&&(me=b.replace(Ee,"$&/")+"/"),Pe(ge,M,me,"",function(Oe){return Oe})):ge!=null&&(Se(ge)&&(ge=S(ge,me+(!ge.key||Z&&Z.key===ge.key?"":(""+ge.key).replace(Ee,"$&/")+"/")+b)),M.push(ge)),1;if(Z=0,se=se===""?".":se+":",re(b))for(var fe=0;fe<b.length;fe++){ue=b[fe];var Ne=se+ae(ue,fe);Z+=Pe(ue,M,me,Ne,ge)}else if(Ne=F(b),typeof Ne=="function")for(b=Ne.call(b),fe=0;!(ue=b.next()).done;)ue=ue.value,Ne=se+ae(ue,fe++),Z+=Pe(ue,M,me,Ne,ge);else if(ue==="object")throw M=String(b),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.");return Z}function Te(b,M,me){if(b==null)return b;var se=[],ge=0;return Pe(b,se,"","",function(ue){return M.call(me,ue,ge++)}),se}function He(b){if(b._status===-1){var M=b._result;M=M(),M.then(function(me){(b._status===0||b._status===-1)&&(b._status=1,b._result=me)},function(me){(b._status===0||b._status===-1)&&(b._status=2,b._result=me)}),b._status===-1&&(b._status=0,b._result=M)}if(b._status===1)return b._result.default;throw b._result}var Ce={current:null},C={transition:null},R={ReactCurrentDispatcher:Ce,ReactCurrentBatchConfig:C,ReactCurrentOwner:ie};function G(){throw Error("act(...) is not supported in production builds of React.")}return Be.Children={map:Te,forEach:function(b,M,me){Te(b,function(){M.apply(this,arguments)},me)},count:function(b){var M=0;return Te(b,function(){M++}),M},toArray:function(b){return Te(b,function(M){return M})||[]},only:function(b){if(!Se(b))throw Error("React.Children.only expected to receive a single React element child.");return b}},Be.Component=O,Be.Fragment=a,Be.Profiler=d,Be.PureComponent=j,Be.StrictMode=l,Be.Suspense=y,Be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=R,Be.act=G,Be.cloneElement=function(b,M,me){if(b==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+b+".");var se=ne({},b.props),ge=b.key,ue=b.ref,Z=b._owner;if(M!=null){if(M.ref!==void 0&&(ue=M.ref,Z=ie.current),M.key!==void 0&&(ge=""+M.key),b.type&&b.type.defaultProps)var fe=b.type.defaultProps;for(Ne in M)H.call(M,Ne)&&!U.hasOwnProperty(Ne)&&(se[Ne]=M[Ne]===void 0&&fe!==void 0?fe[Ne]:M[Ne])}var Ne=arguments.length-2;if(Ne===1)se.children=me;else if(1<Ne){fe=Array(Ne);for(var Oe=0;Oe<Ne;Oe++)fe[Oe]=arguments[Oe+2];se.children=fe}return{$$typeof:t,type:b.type,key:ge,ref:ue,props:se,_owner:Z}},Be.createContext=function(b){return b={$$typeof:h,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},b.Provider={$$typeof:p,_context:b},b.Consumer=b},Be.createElement=pe,Be.createFactory=function(b){var M=pe.bind(null,b);return M.type=b,M},Be.createRef=function(){return{current:null}},Be.forwardRef=function(b){return{$$typeof:g,render:b}},Be.isValidElement=Se,Be.lazy=function(b){return{$$typeof:z,_payload:{_status:-1,_result:b},_init:He}},Be.memo=function(b,M){return{$$typeof:P,type:b,compare:M===void 0?null:M}},Be.startTransition=function(b){var M=C.transition;C.transition={};try{b()}finally{C.transition=M}},Be.unstable_act=G,Be.useCallback=function(b,M){return Ce.current.useCallback(b,M)},Be.useContext=function(b){return Ce.current.useContext(b)},Be.useDebugValue=function(){},Be.useDeferredValue=function(b){return Ce.current.useDeferredValue(b)},Be.useEffect=function(b,M){return Ce.current.useEffect(b,M)},Be.useId=function(){return Ce.current.useId()},Be.useImperativeHandle=function(b,M,me){return Ce.current.useImperativeHandle(b,M,me)},Be.useInsertionEffect=function(b,M){return Ce.current.useInsertionEffect(b,M)},Be.useLayoutEffect=function(b,M){return Ce.current.useLayoutEffect(b,M)},Be.useMemo=function(b,M){return Ce.current.useMemo(b,M)},Be.useReducer=function(b,M,me){return Ce.current.useReducer(b,M,me)},Be.useRef=function(b){return Ce.current.useRef(b)},Be.useState=function(b){return Ce.current.useState(b)},Be.useSyncExternalStore=function(b,M,me){return Ce.current.useSyncExternalStore(b,M,me)},Be.useTransition=function(){return Ce.current.useTransition()},Be.version="18.3.1",Be}var gp;function zu(){return gp||(gp=1,Oc.exports=Xg()),Oc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xp;function Jg(){if(xp)return ti;xp=1;var t=zu(),o=Symbol.for("react.element"),a=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function h(g,y,P){var z,L={},F=null,te=null;P!==void 0&&(F=""+P),y.key!==void 0&&(F=""+y.key),y.ref!==void 0&&(te=y.ref);for(z in y)l.call(y,z)&&!p.hasOwnProperty(z)&&(L[z]=y[z]);if(g&&g.defaultProps)for(z in y=g.defaultProps,y)L[z]===void 0&&(L[z]=y[z]);return{$$typeof:o,type:g,key:F,ref:te,props:L,_owner:d.current}}return ti.Fragment=a,ti.jsx=h,ti.jsxs=h,ti}var yp;function Zg(){return yp||(yp=1,Lc.exports=Jg()),Lc.exports}var s=Zg(),k=zu();const Bt=Qg(k);var _a={},Fc={exports:{}},gn={},Dc={exports:{}},Bc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bp;function e0(){return bp||(bp=1,(function(t){function o(C,R){var G=C.length;C.push(R);e:for(;0<G;){var b=G-1>>>1,M=C[b];if(0<d(M,R))C[b]=R,C[G]=M,G=b;else break e}}function a(C){return C.length===0?null:C[0]}function l(C){if(C.length===0)return null;var R=C[0],G=C.pop();if(G!==R){C[0]=G;e:for(var b=0,M=C.length,me=M>>>1;b<me;){var se=2*(b+1)-1,ge=C[se],ue=se+1,Z=C[ue];if(0>d(ge,G))ue<M&&0>d(Z,ge)?(C[b]=Z,C[ue]=G,b=ue):(C[b]=ge,C[se]=G,b=se);else if(ue<M&&0>d(Z,G))C[b]=Z,C[ue]=G,b=ue;else break e}}return R}function d(C,R){var G=C.sortIndex-R.sortIndex;return G!==0?G:C.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;t.unstable_now=function(){return p.now()}}else{var h=Date,g=h.now();t.unstable_now=function(){return h.now()-g}}var y=[],P=[],z=1,L=null,F=3,te=!1,ne=!1,Q=!1,O=typeof setTimeout=="function"?setTimeout:null,W=typeof clearTimeout=="function"?clearTimeout:null,j=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function $(C){for(var R=a(P);R!==null;){if(R.callback===null)l(P);else if(R.startTime<=C)l(P),R.sortIndex=R.expirationTime,o(y,R);else break;R=a(P)}}function re(C){if(Q=!1,$(C),!ne)if(a(y)!==null)ne=!0,He(H);else{var R=a(P);R!==null&&Ce(re,R.startTime-C)}}function H(C,R){ne=!1,Q&&(Q=!1,W(pe),pe=-1),te=!0;var G=F;try{for($(R),L=a(y);L!==null&&(!(L.expirationTime>R)||C&&!Re());){var b=L.callback;if(typeof b=="function"){L.callback=null,F=L.priorityLevel;var M=b(L.expirationTime<=R);R=t.unstable_now(),typeof M=="function"?L.callback=M:L===a(y)&&l(y),$(R)}else l(y);L=a(y)}if(L!==null)var me=!0;else{var se=a(P);se!==null&&Ce(re,se.startTime-R),me=!1}return me}finally{L=null,F=G,te=!1}}var ie=!1,U=null,pe=-1,S=5,Se=-1;function Re(){return!(t.unstable_now()-Se<S)}function Ee(){if(U!==null){var C=t.unstable_now();Se=C;var R=!0;try{R=U(!0,C)}finally{R?ae():(ie=!1,U=null)}}else ie=!1}var ae;if(typeof j=="function")ae=function(){j(Ee)};else if(typeof MessageChannel<"u"){var Pe=new MessageChannel,Te=Pe.port2;Pe.port1.onmessage=Ee,ae=function(){Te.postMessage(null)}}else ae=function(){O(Ee,0)};function He(C){U=C,ie||(ie=!0,ae())}function Ce(C,R){pe=O(function(){C(t.unstable_now())},R)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(C){C.callback=null},t.unstable_continueExecution=function(){ne||te||(ne=!0,He(H))},t.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<C?Math.floor(1e3/C):5},t.unstable_getCurrentPriorityLevel=function(){return F},t.unstable_getFirstCallbackNode=function(){return a(y)},t.unstable_next=function(C){switch(F){case 1:case 2:case 3:var R=3;break;default:R=F}var G=F;F=R;try{return C()}finally{F=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(C,R){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var G=F;F=C;try{return R()}finally{F=G}},t.unstable_scheduleCallback=function(C,R,G){var b=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?b+G:b):G=b,C){case 1:var M=-1;break;case 2:M=250;break;case 5:M=1073741823;break;case 4:M=1e4;break;default:M=5e3}return M=G+M,C={id:z++,callback:R,priorityLevel:C,startTime:G,expirationTime:M,sortIndex:-1},G>b?(C.sortIndex=G,o(P,C),a(y)===null&&C===a(P)&&(Q?(W(pe),pe=-1):Q=!0,Ce(re,G-b))):(C.sortIndex=M,o(y,C),ne||te||(ne=!0,He(H))),C},t.unstable_shouldYield=Re,t.unstable_wrapCallback=function(C){var R=F;return function(){var G=F;F=R;try{return C.apply(this,arguments)}finally{F=G}}}})(Bc)),Bc}var vp;function t0(){return vp||(vp=1,Dc.exports=e0()),Dc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wp;function n0(){if(wp)return gn;wp=1;var t=zu(),o=t0();function a(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(e,n){h(e,n),h(e+"Capture",n)}function h(e,n){for(d[e]=n,e=0;e<n.length;e++)l.add(n[e])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,P=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,z={},L={};function F(e){return y.call(L,e)?!0:y.call(z,e)?!1:P.test(e)?L[e]=!0:(z[e]=!0,!1)}function te(e,n,r,i){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ne(e,n,r,i){if(n===null||typeof n>"u"||te(e,n,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Q(e,n,r,i,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=i,this.attributeNamespace=c,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var O={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){O[e]=new Q(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];O[n]=new Q(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){O[e]=new Q(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){O[e]=new Q(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){O[e]=new Q(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){O[e]=new Q(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){O[e]=new Q(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){O[e]=new Q(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){O[e]=new Q(e,5,!1,e.toLowerCase(),null,!1,!1)});var W=/[\-:]([a-z])/g;function j(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(W,j);O[n]=new Q(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(W,j);O[n]=new Q(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(W,j);O[n]=new Q(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){O[e]=new Q(e,1,!1,e.toLowerCase(),null,!1,!1)}),O.xlinkHref=new Q("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){O[e]=new Q(e,1,!1,e.toLowerCase(),null,!0,!0)});function $(e,n,r,i){var c=O.hasOwnProperty(n)?O[n]:null;(c!==null?c.type!==0:i||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ne(n,r,c,i)&&(r=null),i||c===null?F(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):c.mustUseProperty?e[c.propertyName]=r===null?c.type===3?!1:"":r:(n=c.attributeName,i=c.attributeNamespace,r===null?e.removeAttribute(n):(c=c.type,r=c===3||c===4&&r===!0?"":""+r,i?e.setAttributeNS(i,n,r):e.setAttribute(n,r))))}var re=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),ie=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),pe=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),Se=Symbol.for("react.provider"),Re=Symbol.for("react.context"),Ee=Symbol.for("react.forward_ref"),ae=Symbol.for("react.suspense"),Pe=Symbol.for("react.suspense_list"),Te=Symbol.for("react.memo"),He=Symbol.for("react.lazy"),Ce=Symbol.for("react.offscreen"),C=Symbol.iterator;function R(e){return e===null||typeof e!="object"?null:(e=C&&e[C]||e["@@iterator"],typeof e=="function"?e:null)}var G=Object.assign,b;function M(e){if(b===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);b=n&&n[1]||""}return`
`+b+e}var me=!1;function se(e,n){if(!e||me)return"";me=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(T){var i=T}Reflect.construct(e,[],n)}else{try{n.call()}catch(T){i=T}e.call(n.prototype)}else{try{throw Error()}catch(T){i=T}e()}}catch(T){if(T&&i&&typeof T.stack=="string"){for(var c=T.stack.split(`
`),u=i.stack.split(`
`),f=c.length-1,m=u.length-1;1<=f&&0<=m&&c[f]!==u[m];)m--;for(;1<=f&&0<=m;f--,m--)if(c[f]!==u[m]){if(f!==1||m!==1)do if(f--,m--,0>m||c[f]!==u[m]){var v=`
`+c[f].replace(" at new "," at ");return e.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",e.displayName)),v}while(1<=f&&0<=m);break}}}finally{me=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?M(e):""}function ge(e){switch(e.tag){case 5:return M(e.type);case 16:return M("Lazy");case 13:return M("Suspense");case 19:return M("SuspenseList");case 0:case 2:case 15:return e=se(e.type,!1),e;case 11:return e=se(e.type.render,!1),e;case 1:return e=se(e.type,!0),e;default:return""}}function ue(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case U:return"Fragment";case ie:return"Portal";case S:return"Profiler";case pe:return"StrictMode";case ae:return"Suspense";case Pe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Re:return(e.displayName||"Context")+".Consumer";case Se:return(e._context.displayName||"Context")+".Provider";case Ee:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Te:return n=e.displayName||null,n!==null?n:ue(e.type)||"Memo";case He:n=e._payload,e=e._init;try{return ue(e(n))}catch{}}return null}function Z(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ue(n);case 8:return n===pe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function fe(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ne(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Oe(e){var n=Ne(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),i=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){i=""+f,u.call(this,f)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(f){i=""+f},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function dt(e){e._valueTracker||(e._valueTracker=Oe(e))}function St(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),i="";return e&&(i=Ne(e)?e.checked?"true":"false":e.value),e=i,e!==r?(n.setValue(e),!0):!1}function _t(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Jt(e,n){var r=n.checked;return G({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Le(e,n){var r=n.defaultValue==null?"":n.defaultValue,i=n.checked!=null?n.checked:n.defaultChecked;r=fe(n.value!=null?n.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ct(e,n){n=n.checked,n!=null&&$(e,"checked",n,!1)}function ln(e,n){ct(e,n);var r=fe(n.value),i=n.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Ut(e,n.type,r):n.hasOwnProperty("defaultValue")&&Ut(e,n.type,fe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ht(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var i=n.type;if(!(i!=="submit"&&i!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Ut(e,n,r){(n!=="number"||_t(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var vt=Array.isArray;function kt(e,n,r,i){if(e=e.options,n){n={};for(var c=0;c<r.length;c++)n["$"+r[c]]=!0;for(r=0;r<e.length;r++)c=n.hasOwnProperty("$"+e[r].value),e[r].selected!==c&&(e[r].selected=c),c&&i&&(e[r].defaultSelected=!0)}else{for(r=""+fe(r),n=null,c=0;c<e.length;c++){if(e[c].value===r){e[c].selected=!0,i&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function It(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(a(91));return G({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Hn(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(a(92));if(vt(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:fe(r)}}function cn(e,n){var r=fe(n.value),i=fe(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function xn(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function ft(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Zt(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?ft(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var yn,$t=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,i,c){MSApp.execUnsafeLocalFunction(function(){return e(n,r,i,c)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(yn=yn||document.createElement("div"),yn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=yn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Rt(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var pt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},tt=["Webkit","ms","Moz","O"];Object.keys(pt).forEach(function(e){tt.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),pt[n]=pt[e]})});function bn(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||pt.hasOwnProperty(e)&&pt[e]?(""+n).trim():n+"px"}function X(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var i=r.indexOf("--")===0,c=bn(r,n[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,c):e[r]=c}}var vn=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function un(e,n){if(n){if(vn[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(a(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(n.style!=null&&typeof n.style!="object")throw Error(a(62))}}function wn(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sn=null;function et(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var V=null,We=null,xt=null;function qt(e){if(e=Ds(e)){if(typeof V!="function")throw Error(a(280));var n=e.stateNode;n&&(n=Ui(n),V(e.stateNode,e.type,n))}}function Co(e){We?xt?xt.push(e):xt=[e]:We=e}function or(){if(We){var e=We,n=xt;if(xt=We=null,qt(e),n)for(e=0;e<n.length;e++)qt(n[e])}}function xr(e,n){return e(n)}function Rn(){}var Un=!1;function No(e,n,r){if(Un)return e(n,r);Un=!0;try{return xr(e,n,r)}finally{Un=!1,(We!==null||xt!==null)&&(Rn(),or())}}function en(e,n){var r=e.stateNode;if(r===null)return null;var i=Ui(r);if(i===null)return null;r=i[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var Vn=!1;if(g)try{var sr={};Object.defineProperty(sr,"passive",{get:function(){Vn=!0}}),window.addEventListener("test",sr,sr),window.removeEventListener("test",sr,sr)}catch{Vn=!1}function ir(e,n,r,i,c,u,f,m,v){var T=Array.prototype.slice.call(arguments,3);try{n.apply(r,T)}catch(Y){this.onError(Y)}}var Xe=!1,jt=null,je=!1,kn=null,ar={onError:function(e){Xe=!0,jt=e}};function Ar(e,n,r,i,c,u,f,m,v){Xe=!1,jt=null,ir.apply(ar,arguments)}function yr(e,n,r,i,c,u,f,m,v){if(Ar.apply(this,arguments),Xe){if(Xe){var T=jt;Xe=!1,jt=null}else throw Error(a(198));je||(je=!0,kn=T)}}function Vt(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function Mr(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function zr(e){if(Vt(e)!==e)throw Error(a(188))}function lr(e){var n=e.alternate;if(!n){if(n=Vt(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,i=n;;){var c=r.return;if(c===null)break;var u=c.alternate;if(u===null){if(i=c.return,i!==null){r=i;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===r)return zr(c),e;if(u===i)return zr(c),n;u=u.sibling}throw Error(a(188))}if(r.return!==i.return)r=c,i=u;else{for(var f=!1,m=c.child;m;){if(m===r){f=!0,r=c,i=u;break}if(m===i){f=!0,i=c,r=u;break}m=m.sibling}if(!f){for(m=u.child;m;){if(m===r){f=!0,r=u,i=c;break}if(m===i){f=!0,i=u,r=c;break}m=m.sibling}if(!f)throw Error(a(189))}}if(r.alternate!==i)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function Wn(e){return e=lr(e),e!==null?Je(e):null}function Je(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Je(e);if(n!==null)return n;e=e.sibling}return null}var br=o.unstable_scheduleCallback,Pr=o.unstable_cancelCallback,_o=o.unstable_shouldYield,Io=o.unstable_requestPaint,nt=o.unstable_now,$o=o.unstable_getCurrentPriorityLevel,A=o.unstable_ImmediatePriority,ee=o.unstable_UserBlockingPriority,ye=o.unstable_NormalPriority,Ae=o.unstable_LowPriority,Ue=o.unstable_IdlePriority,zt=null,yt=null;function jn(e){if(yt&&typeof yt.onCommitFiberRoot=="function")try{yt.onCommitFiberRoot(zt,e,void 0,(e.current.flags&128)===128)}catch{}}var Ke=Math.clz32?Math.clz32:En,Ze=Math.log,tn=Math.LN2;function En(e){return e>>>=0,e===0?32:31-(Ze(e)/tn|0)|0}var Tn=64,nn=4194304;function cr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function vr(e,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,c=e.suspendedLanes,u=e.pingedLanes,f=r&268435455;if(f!==0){var m=f&~c;m!==0?i=cr(m):(u&=f,u!==0&&(i=cr(u)))}else f=r&~c,f!==0?i=cr(f):u!==0&&(i=cr(u));if(i===0)return 0;if(n!==0&&n!==i&&(n&c)===0&&(c=i&-i,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((i&4)!==0&&(i|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=i;0<n;)r=31-Ke(n),c=1<<r,i|=e[r],n&=~c;return i}function ro(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function oo(e,n){for(var r=e.suspendedLanes,i=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes;0<u;){var f=31-Ke(u),m=1<<f,v=c[f];v===-1?((m&r)===0||(m&i)!==0)&&(c[f]=ro(m,n)):v<=n&&(e.expiredLanes|=m),u&=~m}}function st(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Pt(){var e=Tn;return Tn<<=1,(Tn&4194240)===0&&(Tn=64),e}function wr(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function ur(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Ke(n),e[n]=r}function so(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var c=31-Ke(r),u=1<<c;n[c]=0,i[c]=-1,e[c]=-1,r&=~u}}function io(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var i=31-Ke(r),c=1<<i;c&n|e[i]&n&&(e[i]|=n),r&=~c}}var Ge=0;function Ss(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var ks,Ro,js,Es,Cs,x=!1,D=[],E=null,B=null,oe=null,be=new Map,Me=new Map,Lt=[],rt="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function An(e,n){switch(e){case"focusin":case"focusout":E=null;break;case"dragenter":case"dragleave":B=null;break;case"mouseover":case"mouseout":oe=null;break;case"pointerover":case"pointerout":be.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Me.delete(n.pointerId)}}function Gn(e,n,r,i,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:r,eventSystemFlags:i,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Ds(n),n!==null&&Ro(n)),e):(e.eventSystemFlags|=i,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function Sr(e,n,r,i,c){switch(n){case"focusin":return E=Gn(E,e,n,r,i,c),!0;case"dragenter":return B=Gn(B,e,n,r,i,c),!0;case"mouseover":return oe=Gn(oe,e,n,r,i,c),!0;case"pointerover":var u=c.pointerId;return be.set(u,Gn(be.get(u)||null,e,n,r,i,c)),!0;case"gotpointercapture":return u=c.pointerId,Me.set(u,Gn(Me.get(u)||null,e,n,r,i,c)),!0}return!1}function To(e){var n=ao(e.target);if(n!==null){var r=Vt(n);if(r!==null){if(n=r.tag,n===13){if(n=Mr(r),n!==null){e.blockedOn=n,Cs(e.priority,function(){js(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ii(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=ul(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);Sn=i,r.target.dispatchEvent(i),Sn=null}else return n=Ds(r),n!==null&&Ro(n),e.blockedOn=r,!1;n.shift()}return!0}function Zu(e,n,r){Ii(e)&&r.delete(n)}function vm(){x=!1,E!==null&&Ii(E)&&(E=null),B!==null&&Ii(B)&&(B=null),oe!==null&&Ii(oe)&&(oe=null),be.forEach(Zu),Me.forEach(Zu)}function Ns(e,n){e.blockedOn===n&&(e.blockedOn=null,x||(x=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,vm)))}function _s(e){function n(c){return Ns(c,e)}if(0<D.length){Ns(D[0],e);for(var r=1;r<D.length;r++){var i=D[r];i.blockedOn===e&&(i.blockedOn=null)}}for(E!==null&&Ns(E,e),B!==null&&Ns(B,e),oe!==null&&Ns(oe,e),be.forEach(n),Me.forEach(n),r=0;r<Lt.length;r++)i=Lt[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<Lt.length&&(r=Lt[0],r.blockedOn===null);)To(r),r.blockedOn===null&&Lt.shift()}var Ao=re.ReactCurrentBatchConfig,$i=!0;function wm(e,n,r,i){var c=Ge,u=Ao.transition;Ao.transition=null;try{Ge=1,cl(e,n,r,i)}finally{Ge=c,Ao.transition=u}}function Sm(e,n,r,i){var c=Ge,u=Ao.transition;Ao.transition=null;try{Ge=4,cl(e,n,r,i)}finally{Ge=c,Ao.transition=u}}function cl(e,n,r,i){if($i){var c=ul(e,n,r,i);if(c===null)Nl(e,n,i,Ri,r),An(e,i);else if(Sr(c,e,n,r,i))i.stopPropagation();else if(An(e,i),n&4&&-1<rt.indexOf(e)){for(;c!==null;){var u=Ds(c);if(u!==null&&ks(u),u=ul(e,n,r,i),u===null&&Nl(e,n,i,Ri,r),u===c)break;c=u}c!==null&&i.stopPropagation()}else Nl(e,n,i,null,r)}}var Ri=null;function ul(e,n,r,i){if(Ri=null,e=et(i),e=ao(e),e!==null)if(n=Vt(e),n===null)e=null;else if(r=n.tag,r===13){if(e=Mr(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ri=e,null}function ed(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($o()){case A:return 1;case ee:return 4;case ye:case Ae:return 16;case Ue:return 536870912;default:return 16}default:return 16}}var Lr=null,dl=null,Ti=null;function td(){if(Ti)return Ti;var e,n=dl,r=n.length,i,c="value"in Lr?Lr.value:Lr.textContent,u=c.length;for(e=0;e<r&&n[e]===c[e];e++);var f=r-e;for(i=1;i<=f&&n[r-i]===c[u-i];i++);return Ti=c.slice(e,1<i?1-i:void 0)}function Ai(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Mi(){return!0}function nd(){return!1}function Cn(e){function n(r,i,c,u,f){this._reactName=r,this._targetInst=c,this.type=i,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(r=e[m],this[m]=r?r(u):u[m]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Mi:nd,this.isPropagationStopped=nd,this}return G(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Mi)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Mi)},persist:function(){},isPersistent:Mi}),n}var Mo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fl=Cn(Mo),Is=G({},Mo,{view:0,detail:0}),km=Cn(Is),pl,hl,$s,zi=G({},Is,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==$s&&($s&&e.type==="mousemove"?(pl=e.screenX-$s.screenX,hl=e.screenY-$s.screenY):hl=pl=0,$s=e),pl)},movementY:function(e){return"movementY"in e?e.movementY:hl}}),rd=Cn(zi),jm=G({},zi,{dataTransfer:0}),Em=Cn(jm),Cm=G({},Is,{relatedTarget:0}),ml=Cn(Cm),Nm=G({},Mo,{animationName:0,elapsedTime:0,pseudoElement:0}),_m=Cn(Nm),Im=G({},Mo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$m=Cn(Im),Rm=G({},Mo,{data:0}),od=Cn(Rm),Tm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Am={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Mm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zm(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Mm[e])?!!n[e]:!1}function gl(){return zm}var Pm=G({},Is,{key:function(e){if(e.key){var n=Tm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ai(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Am[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gl,charCode:function(e){return e.type==="keypress"?Ai(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ai(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Lm=Cn(Pm),Om=G({},zi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sd=Cn(Om),Fm=G({},Is,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gl}),Dm=Cn(Fm),Bm=G({},Mo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hm=Cn(Bm),Um=G({},zi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Vm=Cn(Um),Wm=[9,13,27,32],xl=g&&"CompositionEvent"in window,Rs=null;g&&"documentMode"in document&&(Rs=document.documentMode);var Gm=g&&"TextEvent"in window&&!Rs,id=g&&(!xl||Rs&&8<Rs&&11>=Rs),ad=" ",ld=!1;function cd(e,n){switch(e){case"keyup":return Wm.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ud(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zo=!1;function qm(e,n){switch(e){case"compositionend":return ud(n);case"keypress":return n.which!==32?null:(ld=!0,ad);case"textInput":return e=n.data,e===ad&&ld?null:e;default:return null}}function Ym(e,n){if(zo)return e==="compositionend"||!xl&&cd(e,n)?(e=td(),Ti=dl=Lr=null,zo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return id&&n.locale!=="ko"?null:n.data;default:return null}}var Km={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Km[e.type]:n==="textarea"}function fd(e,n,r,i){Co(i),n=Di(n,"onChange"),0<n.length&&(r=new fl("onChange","change",null,r,i),e.push({event:r,listeners:n}))}var Ts=null,As=null;function Qm(e){$d(e,0)}function Pi(e){var n=Do(e);if(St(n))return e}function Xm(e,n){if(e==="change")return n}var pd=!1;if(g){var yl;if(g){var bl="oninput"in document;if(!bl){var hd=document.createElement("div");hd.setAttribute("oninput","return;"),bl=typeof hd.oninput=="function"}yl=bl}else yl=!1;pd=yl&&(!document.documentMode||9<document.documentMode)}function md(){Ts&&(Ts.detachEvent("onpropertychange",gd),As=Ts=null)}function gd(e){if(e.propertyName==="value"&&Pi(As)){var n=[];fd(n,As,e,et(e)),No(Qm,n)}}function Jm(e,n,r){e==="focusin"?(md(),Ts=n,As=r,Ts.attachEvent("onpropertychange",gd)):e==="focusout"&&md()}function Zm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Pi(As)}function eg(e,n){if(e==="click")return Pi(n)}function tg(e,n){if(e==="input"||e==="change")return Pi(n)}function ng(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var qn=typeof Object.is=="function"?Object.is:ng;function Ms(e,n){if(qn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),i=Object.keys(n);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var c=r[i];if(!y.call(n,c)||!qn(e[c],n[c]))return!1}return!0}function xd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yd(e,n){var r=xd(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=n&&i>=n)return{node:r,offset:n-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=xd(r)}}function bd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?bd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function vd(){for(var e=window,n=_t();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=_t(e.document)}return n}function vl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function rg(e){var n=vd(),r=e.focusedElem,i=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&bd(r.ownerDocument.documentElement,r)){if(i!==null&&vl(r)){if(n=i.start,e=i.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var c=r.textContent.length,u=Math.min(i.start,c);i=i.end===void 0?u:Math.min(i.end,c),!e.extend&&u>i&&(c=i,i=u,u=c),c=yd(r,u);var f=yd(r,i);c&&f&&(e.rangeCount!==1||e.anchorNode!==c.node||e.anchorOffset!==c.offset||e.focusNode!==f.node||e.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),e.removeAllRanges(),u>i?(e.addRange(n),e.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var og=g&&"documentMode"in document&&11>=document.documentMode,Po=null,wl=null,zs=null,Sl=!1;function wd(e,n,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Sl||Po==null||Po!==_t(i)||(i=Po,"selectionStart"in i&&vl(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),zs&&Ms(zs,i)||(zs=i,i=Di(wl,"onSelect"),0<i.length&&(n=new fl("onSelect","select",null,n,r),e.push({event:n,listeners:i}),n.target=Po)))}function Li(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var Lo={animationend:Li("Animation","AnimationEnd"),animationiteration:Li("Animation","AnimationIteration"),animationstart:Li("Animation","AnimationStart"),transitionend:Li("Transition","TransitionEnd")},kl={},Sd={};g&&(Sd=document.createElement("div").style,"AnimationEvent"in window||(delete Lo.animationend.animation,delete Lo.animationiteration.animation,delete Lo.animationstart.animation),"TransitionEvent"in window||delete Lo.transitionend.transition);function Oi(e){if(kl[e])return kl[e];if(!Lo[e])return e;var n=Lo[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in Sd)return kl[e]=n[r];return e}var kd=Oi("animationend"),jd=Oi("animationiteration"),Ed=Oi("animationstart"),Cd=Oi("transitionend"),Nd=new Map,_d="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Or(e,n){Nd.set(e,n),p(n,[e])}for(var jl=0;jl<_d.length;jl++){var El=_d[jl],sg=El.toLowerCase(),ig=El[0].toUpperCase()+El.slice(1);Or(sg,"on"+ig)}Or(kd,"onAnimationEnd"),Or(jd,"onAnimationIteration"),Or(Ed,"onAnimationStart"),Or("dblclick","onDoubleClick"),Or("focusin","onFocus"),Or("focusout","onBlur"),Or(Cd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ps="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ag=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ps));function Id(e,n,r){var i=e.type||"unknown-event";e.currentTarget=r,yr(i,n,void 0,e),e.currentTarget=null}function $d(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],c=i.event;i=i.listeners;e:{var u=void 0;if(n)for(var f=i.length-1;0<=f;f--){var m=i[f],v=m.instance,T=m.currentTarget;if(m=m.listener,v!==u&&c.isPropagationStopped())break e;Id(c,m,T),u=v}else for(f=0;f<i.length;f++){if(m=i[f],v=m.instance,T=m.currentTarget,m=m.listener,v!==u&&c.isPropagationStopped())break e;Id(c,m,T),u=v}}}if(je)throw e=kn,je=!1,kn=null,e}function it(e,n){var r=n[Al];r===void 0&&(r=n[Al]=new Set);var i=e+"__bubble";r.has(i)||(Rd(n,e,2,!1),r.add(i))}function Cl(e,n,r){var i=0;n&&(i|=4),Rd(r,e,i,n)}var Fi="_reactListening"+Math.random().toString(36).slice(2);function Ls(e){if(!e[Fi]){e[Fi]=!0,l.forEach(function(r){r!=="selectionchange"&&(ag.has(r)||Cl(r,!1,e),Cl(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Fi]||(n[Fi]=!0,Cl("selectionchange",!1,n))}}function Rd(e,n,r,i){switch(ed(n)){case 1:var c=wm;break;case 4:c=Sm;break;default:c=cl}r=c.bind(null,n,r,e),c=void 0,!Vn||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),i?c!==void 0?e.addEventListener(n,r,{capture:!0,passive:c}):e.addEventListener(n,r,!0):c!==void 0?e.addEventListener(n,r,{passive:c}):e.addEventListener(n,r,!1)}function Nl(e,n,r,i,c){var u=i;if((n&1)===0&&(n&2)===0&&i!==null)e:for(;;){if(i===null)return;var f=i.tag;if(f===3||f===4){var m=i.stateNode.containerInfo;if(m===c||m.nodeType===8&&m.parentNode===c)break;if(f===4)for(f=i.return;f!==null;){var v=f.tag;if((v===3||v===4)&&(v=f.stateNode.containerInfo,v===c||v.nodeType===8&&v.parentNode===c))return;f=f.return}for(;m!==null;){if(f=ao(m),f===null)return;if(v=f.tag,v===5||v===6){i=u=f;continue e}m=m.parentNode}}i=i.return}No(function(){var T=u,Y=et(r),K=[];e:{var q=Nd.get(e);if(q!==void 0){var de=fl,xe=e;switch(e){case"keypress":if(Ai(r)===0)break e;case"keydown":case"keyup":de=Lm;break;case"focusin":xe="focus",de=ml;break;case"focusout":xe="blur",de=ml;break;case"beforeblur":case"afterblur":de=ml;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":de=rd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":de=Em;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":de=Dm;break;case kd:case jd:case Ed:de=_m;break;case Cd:de=Hm;break;case"scroll":de=km;break;case"wheel":de=Vm;break;case"copy":case"cut":case"paste":de=$m;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":de=sd}var ve=(n&4)!==0,wt=!ve&&e==="scroll",N=ve?q!==null?q+"Capture":null:q;ve=[];for(var w=T,I;w!==null;){I=w;var J=I.stateNode;if(I.tag===5&&J!==null&&(I=J,N!==null&&(J=en(w,N),J!=null&&ve.push(Os(w,J,I)))),wt)break;w=w.return}0<ve.length&&(q=new de(q,xe,null,r,Y),K.push({event:q,listeners:ve}))}}if((n&7)===0){e:{if(q=e==="mouseover"||e==="pointerover",de=e==="mouseout"||e==="pointerout",q&&r!==Sn&&(xe=r.relatedTarget||r.fromElement)&&(ao(xe)||xe[kr]))break e;if((de||q)&&(q=Y.window===Y?Y:(q=Y.ownerDocument)?q.defaultView||q.parentWindow:window,de?(xe=r.relatedTarget||r.toElement,de=T,xe=xe?ao(xe):null,xe!==null&&(wt=Vt(xe),xe!==wt||xe.tag!==5&&xe.tag!==6)&&(xe=null)):(de=null,xe=T),de!==xe)){if(ve=rd,J="onMouseLeave",N="onMouseEnter",w="mouse",(e==="pointerout"||e==="pointerover")&&(ve=sd,J="onPointerLeave",N="onPointerEnter",w="pointer"),wt=de==null?q:Do(de),I=xe==null?q:Do(xe),q=new ve(J,w+"leave",de,r,Y),q.target=wt,q.relatedTarget=I,J=null,ao(Y)===T&&(ve=new ve(N,w+"enter",xe,r,Y),ve.target=I,ve.relatedTarget=wt,J=ve),wt=J,de&&xe)t:{for(ve=de,N=xe,w=0,I=ve;I;I=Oo(I))w++;for(I=0,J=N;J;J=Oo(J))I++;for(;0<w-I;)ve=Oo(ve),w--;for(;0<I-w;)N=Oo(N),I--;for(;w--;){if(ve===N||N!==null&&ve===N.alternate)break t;ve=Oo(ve),N=Oo(N)}ve=null}else ve=null;de!==null&&Td(K,q,de,ve,!1),xe!==null&&wt!==null&&Td(K,wt,xe,ve,!0)}}e:{if(q=T?Do(T):window,de=q.nodeName&&q.nodeName.toLowerCase(),de==="select"||de==="input"&&q.type==="file")var we=Xm;else if(dd(q))if(pd)we=tg;else{we=Zm;var Ie=Jm}else(de=q.nodeName)&&de.toLowerCase()==="input"&&(q.type==="checkbox"||q.type==="radio")&&(we=eg);if(we&&(we=we(e,T))){fd(K,we,r,Y);break e}Ie&&Ie(e,q,T),e==="focusout"&&(Ie=q._wrapperState)&&Ie.controlled&&q.type==="number"&&Ut(q,"number",q.value)}switch(Ie=T?Do(T):window,e){case"focusin":(dd(Ie)||Ie.contentEditable==="true")&&(Po=Ie,wl=T,zs=null);break;case"focusout":zs=wl=Po=null;break;case"mousedown":Sl=!0;break;case"contextmenu":case"mouseup":case"dragend":Sl=!1,wd(K,r,Y);break;case"selectionchange":if(og)break;case"keydown":case"keyup":wd(K,r,Y)}var $e;if(xl)e:{switch(e){case"compositionstart":var ze="onCompositionStart";break e;case"compositionend":ze="onCompositionEnd";break e;case"compositionupdate":ze="onCompositionUpdate";break e}ze=void 0}else zo?cd(e,r)&&(ze="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(ze="onCompositionStart");ze&&(id&&r.locale!=="ko"&&(zo||ze!=="onCompositionStart"?ze==="onCompositionEnd"&&zo&&($e=td()):(Lr=Y,dl="value"in Lr?Lr.value:Lr.textContent,zo=!0)),Ie=Di(T,ze),0<Ie.length&&(ze=new od(ze,e,null,r,Y),K.push({event:ze,listeners:Ie}),$e?ze.data=$e:($e=ud(r),$e!==null&&(ze.data=$e)))),($e=Gm?qm(e,r):Ym(e,r))&&(T=Di(T,"onBeforeInput"),0<T.length&&(Y=new od("onBeforeInput","beforeinput",null,r,Y),K.push({event:Y,listeners:T}),Y.data=$e))}$d(K,n)})}function Os(e,n,r){return{instance:e,listener:n,currentTarget:r}}function Di(e,n){for(var r=n+"Capture",i=[];e!==null;){var c=e,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=en(e,r),u!=null&&i.unshift(Os(e,u,c)),u=en(e,n),u!=null&&i.push(Os(e,u,c))),e=e.return}return i}function Oo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Td(e,n,r,i,c){for(var u=n._reactName,f=[];r!==null&&r!==i;){var m=r,v=m.alternate,T=m.stateNode;if(v!==null&&v===i)break;m.tag===5&&T!==null&&(m=T,c?(v=en(r,u),v!=null&&f.unshift(Os(r,v,m))):c||(v=en(r,u),v!=null&&f.push(Os(r,v,m)))),r=r.return}f.length!==0&&e.push({event:n,listeners:f})}var lg=/\r\n?/g,cg=/\u0000|\uFFFD/g;function Ad(e){return(typeof e=="string"?e:""+e).replace(lg,`
`).replace(cg,"")}function Bi(e,n,r){if(n=Ad(n),Ad(e)!==n&&r)throw Error(a(425))}function Hi(){}var _l=null,Il=null;function $l(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Rl=typeof setTimeout=="function"?setTimeout:void 0,ug=typeof clearTimeout=="function"?clearTimeout:void 0,Md=typeof Promise=="function"?Promise:void 0,dg=typeof queueMicrotask=="function"?queueMicrotask:typeof Md<"u"?function(e){return Md.resolve(null).then(e).catch(fg)}:Rl;function fg(e){setTimeout(function(){throw e})}function Tl(e,n){var r=n,i=0;do{var c=r.nextSibling;if(e.removeChild(r),c&&c.nodeType===8)if(r=c.data,r==="/$"){if(i===0){e.removeChild(c),_s(n);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=c}while(r);_s(n)}function Fr(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function zd(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var Fo=Math.random().toString(36).slice(2),dr="__reactFiber$"+Fo,Fs="__reactProps$"+Fo,kr="__reactContainer$"+Fo,Al="__reactEvents$"+Fo,pg="__reactListeners$"+Fo,hg="__reactHandles$"+Fo;function ao(e){var n=e[dr];if(n)return n;for(var r=e.parentNode;r;){if(n=r[kr]||r[dr]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=zd(e);e!==null;){if(r=e[dr])return r;e=zd(e)}return n}e=r,r=e.parentNode}return null}function Ds(e){return e=e[dr]||e[kr],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Do(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function Ui(e){return e[Fs]||null}var Ml=[],Bo=-1;function Dr(e){return{current:e}}function at(e){0>Bo||(e.current=Ml[Bo],Ml[Bo]=null,Bo--)}function ot(e,n){Bo++,Ml[Bo]=e.current,e.current=n}var Br={},Yt=Dr(Br),dn=Dr(!1),lo=Br;function Ho(e,n){var r=e.type.contextTypes;if(!r)return Br;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===n)return i.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in r)c[u]=n[u];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=c),c}function fn(e){return e=e.childContextTypes,e!=null}function Vi(){at(dn),at(Yt)}function Pd(e,n,r){if(Yt.current!==Br)throw Error(a(168));ot(Yt,n),ot(dn,r)}function Ld(e,n,r){var i=e.stateNode;if(n=n.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var c in i)if(!(c in n))throw Error(a(108,Z(e)||"Unknown",c));return G({},r,i)}function Wi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Br,lo=Yt.current,ot(Yt,e),ot(dn,dn.current),!0}function Od(e,n,r){var i=e.stateNode;if(!i)throw Error(a(169));r?(e=Ld(e,n,lo),i.__reactInternalMemoizedMergedChildContext=e,at(dn),at(Yt),ot(Yt,e)):at(dn),ot(dn,r)}var jr=null,Gi=!1,zl=!1;function Fd(e){jr===null?jr=[e]:jr.push(e)}function mg(e){Gi=!0,Fd(e)}function Hr(){if(!zl&&jr!==null){zl=!0;var e=0,n=Ge;try{var r=jr;for(Ge=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}jr=null,Gi=!1}catch(c){throw jr!==null&&(jr=jr.slice(e+1)),br(A,Hr),c}finally{Ge=n,zl=!1}}return null}var Uo=[],Vo=0,qi=null,Yi=0,Mn=[],zn=0,co=null,Er=1,Cr="";function uo(e,n){Uo[Vo++]=Yi,Uo[Vo++]=qi,qi=e,Yi=n}function Dd(e,n,r){Mn[zn++]=Er,Mn[zn++]=Cr,Mn[zn++]=co,co=e;var i=Er;e=Cr;var c=32-Ke(i)-1;i&=~(1<<c),r+=1;var u=32-Ke(n)+c;if(30<u){var f=c-c%5;u=(i&(1<<f)-1).toString(32),i>>=f,c-=f,Er=1<<32-Ke(n)+c|r<<c|i,Cr=u+e}else Er=1<<u|r<<c|i,Cr=e}function Pl(e){e.return!==null&&(uo(e,1),Dd(e,1,0))}function Ll(e){for(;e===qi;)qi=Uo[--Vo],Uo[Vo]=null,Yi=Uo[--Vo],Uo[Vo]=null;for(;e===co;)co=Mn[--zn],Mn[zn]=null,Cr=Mn[--zn],Mn[zn]=null,Er=Mn[--zn],Mn[zn]=null}var Nn=null,_n=null,ut=!1,Yn=null;function Bd(e,n){var r=Fn(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function Hd(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Nn=e,_n=Fr(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Nn=e,_n=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=co!==null?{id:Er,overflow:Cr}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=Fn(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,Nn=e,_n=null,!0):!1;default:return!1}}function Ol(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Fl(e){if(ut){var n=_n;if(n){var r=n;if(!Hd(e,n)){if(Ol(e))throw Error(a(418));n=Fr(r.nextSibling);var i=Nn;n&&Hd(e,n)?Bd(i,r):(e.flags=e.flags&-4097|2,ut=!1,Nn=e)}}else{if(Ol(e))throw Error(a(418));e.flags=e.flags&-4097|2,ut=!1,Nn=e}}}function Ud(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Nn=e}function Ki(e){if(e!==Nn)return!1;if(!ut)return Ud(e),ut=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!$l(e.type,e.memoizedProps)),n&&(n=_n)){if(Ol(e))throw Vd(),Error(a(418));for(;n;)Bd(e,n),n=Fr(n.nextSibling)}if(Ud(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){_n=Fr(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}_n=null}}else _n=Nn?Fr(e.stateNode.nextSibling):null;return!0}function Vd(){for(var e=_n;e;)e=Fr(e.nextSibling)}function Wo(){_n=Nn=null,ut=!1}function Dl(e){Yn===null?Yn=[e]:Yn.push(e)}var gg=re.ReactCurrentBatchConfig;function Bs(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(a(309));var i=r.stateNode}if(!i)throw Error(a(147,e));var c=i,u=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var m=c.refs;f===null?delete m[u]:m[u]=f},n._stringRef=u,n)}if(typeof e!="string")throw Error(a(284));if(!r._owner)throw Error(a(290,e))}return e}function Qi(e,n){throw e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Wd(e){var n=e._init;return n(e._payload)}function Gd(e){function n(N,w){if(e){var I=N.deletions;I===null?(N.deletions=[w],N.flags|=16):I.push(w)}}function r(N,w){if(!e)return null;for(;w!==null;)n(N,w),w=w.sibling;return null}function i(N,w){for(N=new Map;w!==null;)w.key!==null?N.set(w.key,w):N.set(w.index,w),w=w.sibling;return N}function c(N,w){return N=Qr(N,w),N.index=0,N.sibling=null,N}function u(N,w,I){return N.index=I,e?(I=N.alternate,I!==null?(I=I.index,I<w?(N.flags|=2,w):I):(N.flags|=2,w)):(N.flags|=1048576,w)}function f(N){return e&&N.alternate===null&&(N.flags|=2),N}function m(N,w,I,J){return w===null||w.tag!==6?(w=Rc(I,N.mode,J),w.return=N,w):(w=c(w,I),w.return=N,w)}function v(N,w,I,J){var we=I.type;return we===U?Y(N,w,I.props.children,J,I.key):w!==null&&(w.elementType===we||typeof we=="object"&&we!==null&&we.$$typeof===He&&Wd(we)===w.type)?(J=c(w,I.props),J.ref=Bs(N,w,I),J.return=N,J):(J=va(I.type,I.key,I.props,null,N.mode,J),J.ref=Bs(N,w,I),J.return=N,J)}function T(N,w,I,J){return w===null||w.tag!==4||w.stateNode.containerInfo!==I.containerInfo||w.stateNode.implementation!==I.implementation?(w=Tc(I,N.mode,J),w.return=N,w):(w=c(w,I.children||[]),w.return=N,w)}function Y(N,w,I,J,we){return w===null||w.tag!==7?(w=bo(I,N.mode,J,we),w.return=N,w):(w=c(w,I),w.return=N,w)}function K(N,w,I){if(typeof w=="string"&&w!==""||typeof w=="number")return w=Rc(""+w,N.mode,I),w.return=N,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case H:return I=va(w.type,w.key,w.props,null,N.mode,I),I.ref=Bs(N,null,w),I.return=N,I;case ie:return w=Tc(w,N.mode,I),w.return=N,w;case He:var J=w._init;return K(N,J(w._payload),I)}if(vt(w)||R(w))return w=bo(w,N.mode,I,null),w.return=N,w;Qi(N,w)}return null}function q(N,w,I,J){var we=w!==null?w.key:null;if(typeof I=="string"&&I!==""||typeof I=="number")return we!==null?null:m(N,w,""+I,J);if(typeof I=="object"&&I!==null){switch(I.$$typeof){case H:return I.key===we?v(N,w,I,J):null;case ie:return I.key===we?T(N,w,I,J):null;case He:return we=I._init,q(N,w,we(I._payload),J)}if(vt(I)||R(I))return we!==null?null:Y(N,w,I,J,null);Qi(N,I)}return null}function de(N,w,I,J,we){if(typeof J=="string"&&J!==""||typeof J=="number")return N=N.get(I)||null,m(w,N,""+J,we);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case H:return N=N.get(J.key===null?I:J.key)||null,v(w,N,J,we);case ie:return N=N.get(J.key===null?I:J.key)||null,T(w,N,J,we);case He:var Ie=J._init;return de(N,w,I,Ie(J._payload),we)}if(vt(J)||R(J))return N=N.get(I)||null,Y(w,N,J,we,null);Qi(w,J)}return null}function xe(N,w,I,J){for(var we=null,Ie=null,$e=w,ze=w=0,Dt=null;$e!==null&&ze<I.length;ze++){$e.index>ze?(Dt=$e,$e=null):Dt=$e.sibling;var Ye=q(N,$e,I[ze],J);if(Ye===null){$e===null&&($e=Dt);break}e&&$e&&Ye.alternate===null&&n(N,$e),w=u(Ye,w,ze),Ie===null?we=Ye:Ie.sibling=Ye,Ie=Ye,$e=Dt}if(ze===I.length)return r(N,$e),ut&&uo(N,ze),we;if($e===null){for(;ze<I.length;ze++)$e=K(N,I[ze],J),$e!==null&&(w=u($e,w,ze),Ie===null?we=$e:Ie.sibling=$e,Ie=$e);return ut&&uo(N,ze),we}for($e=i(N,$e);ze<I.length;ze++)Dt=de($e,N,ze,I[ze],J),Dt!==null&&(e&&Dt.alternate!==null&&$e.delete(Dt.key===null?ze:Dt.key),w=u(Dt,w,ze),Ie===null?we=Dt:Ie.sibling=Dt,Ie=Dt);return e&&$e.forEach(function(Xr){return n(N,Xr)}),ut&&uo(N,ze),we}function ve(N,w,I,J){var we=R(I);if(typeof we!="function")throw Error(a(150));if(I=we.call(I),I==null)throw Error(a(151));for(var Ie=we=null,$e=w,ze=w=0,Dt=null,Ye=I.next();$e!==null&&!Ye.done;ze++,Ye=I.next()){$e.index>ze?(Dt=$e,$e=null):Dt=$e.sibling;var Xr=q(N,$e,Ye.value,J);if(Xr===null){$e===null&&($e=Dt);break}e&&$e&&Xr.alternate===null&&n(N,$e),w=u(Xr,w,ze),Ie===null?we=Xr:Ie.sibling=Xr,Ie=Xr,$e=Dt}if(Ye.done)return r(N,$e),ut&&uo(N,ze),we;if($e===null){for(;!Ye.done;ze++,Ye=I.next())Ye=K(N,Ye.value,J),Ye!==null&&(w=u(Ye,w,ze),Ie===null?we=Ye:Ie.sibling=Ye,Ie=Ye);return ut&&uo(N,ze),we}for($e=i(N,$e);!Ye.done;ze++,Ye=I.next())Ye=de($e,N,ze,Ye.value,J),Ye!==null&&(e&&Ye.alternate!==null&&$e.delete(Ye.key===null?ze:Ye.key),w=u(Ye,w,ze),Ie===null?we=Ye:Ie.sibling=Ye,Ie=Ye);return e&&$e.forEach(function(Kg){return n(N,Kg)}),ut&&uo(N,ze),we}function wt(N,w,I,J){if(typeof I=="object"&&I!==null&&I.type===U&&I.key===null&&(I=I.props.children),typeof I=="object"&&I!==null){switch(I.$$typeof){case H:e:{for(var we=I.key,Ie=w;Ie!==null;){if(Ie.key===we){if(we=I.type,we===U){if(Ie.tag===7){r(N,Ie.sibling),w=c(Ie,I.props.children),w.return=N,N=w;break e}}else if(Ie.elementType===we||typeof we=="object"&&we!==null&&we.$$typeof===He&&Wd(we)===Ie.type){r(N,Ie.sibling),w=c(Ie,I.props),w.ref=Bs(N,Ie,I),w.return=N,N=w;break e}r(N,Ie);break}else n(N,Ie);Ie=Ie.sibling}I.type===U?(w=bo(I.props.children,N.mode,J,I.key),w.return=N,N=w):(J=va(I.type,I.key,I.props,null,N.mode,J),J.ref=Bs(N,w,I),J.return=N,N=J)}return f(N);case ie:e:{for(Ie=I.key;w!==null;){if(w.key===Ie)if(w.tag===4&&w.stateNode.containerInfo===I.containerInfo&&w.stateNode.implementation===I.implementation){r(N,w.sibling),w=c(w,I.children||[]),w.return=N,N=w;break e}else{r(N,w);break}else n(N,w);w=w.sibling}w=Tc(I,N.mode,J),w.return=N,N=w}return f(N);case He:return Ie=I._init,wt(N,w,Ie(I._payload),J)}if(vt(I))return xe(N,w,I,J);if(R(I))return ve(N,w,I,J);Qi(N,I)}return typeof I=="string"&&I!==""||typeof I=="number"?(I=""+I,w!==null&&w.tag===6?(r(N,w.sibling),w=c(w,I),w.return=N,N=w):(r(N,w),w=Rc(I,N.mode,J),w.return=N,N=w),f(N)):r(N,w)}return wt}var Go=Gd(!0),qd=Gd(!1),Xi=Dr(null),Ji=null,qo=null,Bl=null;function Hl(){Bl=qo=Ji=null}function Ul(e){var n=Xi.current;at(Xi),e._currentValue=n}function Vl(e,n,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,i!==null&&(i.childLanes|=n)):i!==null&&(i.childLanes&n)!==n&&(i.childLanes|=n),e===r)break;e=e.return}}function Yo(e,n){Ji=e,Bl=qo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(pn=!0),e.firstContext=null)}function Pn(e){var n=e._currentValue;if(Bl!==e)if(e={context:e,memoizedValue:n,next:null},qo===null){if(Ji===null)throw Error(a(308));qo=e,Ji.dependencies={lanes:0,firstContext:e}}else qo=qo.next=e;return n}var fo=null;function Wl(e){fo===null?fo=[e]:fo.push(e)}function Yd(e,n,r,i){var c=n.interleaved;return c===null?(r.next=r,Wl(n)):(r.next=c.next,c.next=r),n.interleaved=r,Nr(e,i)}function Nr(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Ur=!1;function Gl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function _r(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Vr(e,n,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(qe&2)!==0){var c=i.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),i.pending=n,Nr(e,r)}return c=i.interleaved,c===null?(n.next=n,Wl(i)):(n.next=c.next,c.next=n),i.interleaved=n,Nr(e,r)}function Zi(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,io(e,r)}}function Qd(e,n){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var c=null,u=null;if(r=r.firstBaseUpdate,r!==null){do{var f={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};u===null?c=u=f:u=u.next=f,r=r.next}while(r!==null);u===null?c=u=n:u=u.next=n}else c=u=n;r={baseState:i.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function ea(e,n,r,i){var c=e.updateQueue;Ur=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,m=c.shared.pending;if(m!==null){c.shared.pending=null;var v=m,T=v.next;v.next=null,f===null?u=T:f.next=T,f=v;var Y=e.alternate;Y!==null&&(Y=Y.updateQueue,m=Y.lastBaseUpdate,m!==f&&(m===null?Y.firstBaseUpdate=T:m.next=T,Y.lastBaseUpdate=v))}if(u!==null){var K=c.baseState;f=0,Y=T=v=null,m=u;do{var q=m.lane,de=m.eventTime;if((i&q)===q){Y!==null&&(Y=Y.next={eventTime:de,lane:0,tag:m.tag,payload:m.payload,callback:m.callback,next:null});e:{var xe=e,ve=m;switch(q=n,de=r,ve.tag){case 1:if(xe=ve.payload,typeof xe=="function"){K=xe.call(de,K,q);break e}K=xe;break e;case 3:xe.flags=xe.flags&-65537|128;case 0:if(xe=ve.payload,q=typeof xe=="function"?xe.call(de,K,q):xe,q==null)break e;K=G({},K,q);break e;case 2:Ur=!0}}m.callback!==null&&m.lane!==0&&(e.flags|=64,q=c.effects,q===null?c.effects=[m]:q.push(m))}else de={eventTime:de,lane:q,tag:m.tag,payload:m.payload,callback:m.callback,next:null},Y===null?(T=Y=de,v=K):Y=Y.next=de,f|=q;if(m=m.next,m===null){if(m=c.shared.pending,m===null)break;q=m,m=q.next,q.next=null,c.lastBaseUpdate=q,c.shared.pending=null}}while(!0);if(Y===null&&(v=K),c.baseState=v,c.firstBaseUpdate=T,c.lastBaseUpdate=Y,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);mo|=f,e.lanes=f,e.memoizedState=K}}function Xd(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var i=e[n],c=i.callback;if(c!==null){if(i.callback=null,i=r,typeof c!="function")throw Error(a(191,c));c.call(i)}}}var Hs={},fr=Dr(Hs),Us=Dr(Hs),Vs=Dr(Hs);function po(e){if(e===Hs)throw Error(a(174));return e}function ql(e,n){switch(ot(Vs,n),ot(Us,e),ot(fr,Hs),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Zt(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Zt(n,e)}at(fr),ot(fr,n)}function Ko(){at(fr),at(Us),at(Vs)}function Jd(e){po(Vs.current);var n=po(fr.current),r=Zt(n,e.type);n!==r&&(ot(Us,e),ot(fr,r))}function Yl(e){Us.current===e&&(at(fr),at(Us))}var ht=Dr(0);function ta(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Kl=[];function Ql(){for(var e=0;e<Kl.length;e++)Kl[e]._workInProgressVersionPrimary=null;Kl.length=0}var na=re.ReactCurrentDispatcher,Xl=re.ReactCurrentBatchConfig,ho=0,mt=null,Tt=null,Ot=null,ra=!1,Ws=!1,Gs=0,xg=0;function Kt(){throw Error(a(321))}function Jl(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!qn(e[r],n[r]))return!1;return!0}function Zl(e,n,r,i,c,u){if(ho=u,mt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,na.current=e===null||e.memoizedState===null?wg:Sg,e=r(i,c),Ws){u=0;do{if(Ws=!1,Gs=0,25<=u)throw Error(a(301));u+=1,Ot=Tt=null,n.updateQueue=null,na.current=kg,e=r(i,c)}while(Ws)}if(na.current=ia,n=Tt!==null&&Tt.next!==null,ho=0,Ot=Tt=mt=null,ra=!1,n)throw Error(a(300));return e}function ec(){var e=Gs!==0;return Gs=0,e}function pr(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ot===null?mt.memoizedState=Ot=e:Ot=Ot.next=e,Ot}function Ln(){if(Tt===null){var e=mt.alternate;e=e!==null?e.memoizedState:null}else e=Tt.next;var n=Ot===null?mt.memoizedState:Ot.next;if(n!==null)Ot=n,Tt=e;else{if(e===null)throw Error(a(310));Tt=e,e={memoizedState:Tt.memoizedState,baseState:Tt.baseState,baseQueue:Tt.baseQueue,queue:Tt.queue,next:null},Ot===null?mt.memoizedState=Ot=e:Ot=Ot.next=e}return Ot}function qs(e,n){return typeof n=="function"?n(e):n}function tc(e){var n=Ln(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=Tt,c=i.baseQueue,u=r.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}i.baseQueue=c=u,r.pending=null}if(c!==null){u=c.next,i=i.baseState;var m=f=null,v=null,T=u;do{var Y=T.lane;if((ho&Y)===Y)v!==null&&(v=v.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),i=T.hasEagerState?T.eagerState:e(i,T.action);else{var K={lane:Y,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};v===null?(m=v=K,f=i):v=v.next=K,mt.lanes|=Y,mo|=Y}T=T.next}while(T!==null&&T!==u);v===null?f=i:v.next=m,qn(i,n.memoizedState)||(pn=!0),n.memoizedState=i,n.baseState=f,n.baseQueue=v,r.lastRenderedState=i}if(e=r.interleaved,e!==null){c=e;do u=c.lane,mt.lanes|=u,mo|=u,c=c.next;while(c!==e)}else c===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function nc(e){var n=Ln(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=r.dispatch,c=r.pending,u=n.memoizedState;if(c!==null){r.pending=null;var f=c=c.next;do u=e(u,f.action),f=f.next;while(f!==c);qn(u,n.memoizedState)||(pn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),r.lastRenderedState=u}return[u,i]}function Zd(){}function ef(e,n){var r=mt,i=Ln(),c=n(),u=!qn(i.memoizedState,c);if(u&&(i.memoizedState=c,pn=!0),i=i.queue,rc(rf.bind(null,r,i,e),[e]),i.getSnapshot!==n||u||Ot!==null&&Ot.memoizedState.tag&1){if(r.flags|=2048,Ys(9,nf.bind(null,r,i,c,n),void 0,null),Ft===null)throw Error(a(349));(ho&30)!==0||tf(r,n,c)}return c}function tf(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=mt.updateQueue,n===null?(n={lastEffect:null,stores:null},mt.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function nf(e,n,r,i){n.value=r,n.getSnapshot=i,of(n)&&sf(e)}function rf(e,n,r){return r(function(){of(n)&&sf(e)})}function of(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!qn(e,r)}catch{return!0}}function sf(e){var n=Nr(e,1);n!==null&&Jn(n,e,1,-1)}function af(e){var n=pr();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:qs,lastRenderedState:e},n.queue=e,e=e.dispatch=vg.bind(null,mt,e),[n.memoizedState,e]}function Ys(e,n,r,i){return e={tag:e,create:n,destroy:r,deps:i,next:null},n=mt.updateQueue,n===null?(n={lastEffect:null,stores:null},mt.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,n.lastEffect=e)),e}function lf(){return Ln().memoizedState}function oa(e,n,r,i){var c=pr();mt.flags|=e,c.memoizedState=Ys(1|n,r,void 0,i===void 0?null:i)}function sa(e,n,r,i){var c=Ln();i=i===void 0?null:i;var u=void 0;if(Tt!==null){var f=Tt.memoizedState;if(u=f.destroy,i!==null&&Jl(i,f.deps)){c.memoizedState=Ys(n,r,u,i);return}}mt.flags|=e,c.memoizedState=Ys(1|n,r,u,i)}function cf(e,n){return oa(8390656,8,e,n)}function rc(e,n){return sa(2048,8,e,n)}function uf(e,n){return sa(4,2,e,n)}function df(e,n){return sa(4,4,e,n)}function ff(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function pf(e,n,r){return r=r!=null?r.concat([e]):null,sa(4,4,ff.bind(null,n,e),r)}function oc(){}function hf(e,n){var r=Ln();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Jl(n,i[1])?i[0]:(r.memoizedState=[e,n],e)}function mf(e,n){var r=Ln();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Jl(n,i[1])?i[0]:(e=e(),r.memoizedState=[e,n],e)}function gf(e,n,r){return(ho&21)===0?(e.baseState&&(e.baseState=!1,pn=!0),e.memoizedState=r):(qn(r,n)||(r=Pt(),mt.lanes|=r,mo|=r,e.baseState=!0),n)}function yg(e,n){var r=Ge;Ge=r!==0&&4>r?r:4,e(!0);var i=Xl.transition;Xl.transition={};try{e(!1),n()}finally{Ge=r,Xl.transition=i}}function xf(){return Ln().memoizedState}function bg(e,n,r){var i=Yr(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},yf(e))bf(n,r);else if(r=Yd(e,n,r,i),r!==null){var c=on();Jn(r,e,i,c),vf(r,n,i)}}function vg(e,n,r){var i=Yr(e),c={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(yf(e))bf(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,m=u(f,r);if(c.hasEagerState=!0,c.eagerState=m,qn(m,f)){var v=n.interleaved;v===null?(c.next=c,Wl(n)):(c.next=v.next,v.next=c),n.interleaved=c;return}}catch{}finally{}r=Yd(e,n,c,i),r!==null&&(c=on(),Jn(r,e,i,c),vf(r,n,i))}}function yf(e){var n=e.alternate;return e===mt||n!==null&&n===mt}function bf(e,n){Ws=ra=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function vf(e,n,r){if((r&4194240)!==0){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,io(e,r)}}var ia={readContext:Pn,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},wg={readContext:Pn,useCallback:function(e,n){return pr().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:cf,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,oa(4194308,4,ff.bind(null,n,e),r)},useLayoutEffect:function(e,n){return oa(4194308,4,e,n)},useInsertionEffect:function(e,n){return oa(4,2,e,n)},useMemo:function(e,n){var r=pr();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var i=pr();return n=r!==void 0?r(n):n,i.memoizedState=i.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=bg.bind(null,mt,e),[i.memoizedState,e]},useRef:function(e){var n=pr();return e={current:e},n.memoizedState=e},useState:af,useDebugValue:oc,useDeferredValue:function(e){return pr().memoizedState=e},useTransition:function(){var e=af(!1),n=e[0];return e=yg.bind(null,e[1]),pr().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var i=mt,c=pr();if(ut){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),Ft===null)throw Error(a(349));(ho&30)!==0||tf(i,n,r)}c.memoizedState=r;var u={value:r,getSnapshot:n};return c.queue=u,cf(rf.bind(null,i,u,e),[e]),i.flags|=2048,Ys(9,nf.bind(null,i,u,r,n),void 0,null),r},useId:function(){var e=pr(),n=Ft.identifierPrefix;if(ut){var r=Cr,i=Er;r=(i&~(1<<32-Ke(i)-1)).toString(32)+r,n=":"+n+"R"+r,r=Gs++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=xg++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Sg={readContext:Pn,useCallback:hf,useContext:Pn,useEffect:rc,useImperativeHandle:pf,useInsertionEffect:uf,useLayoutEffect:df,useMemo:mf,useReducer:tc,useRef:lf,useState:function(){return tc(qs)},useDebugValue:oc,useDeferredValue:function(e){var n=Ln();return gf(n,Tt.memoizedState,e)},useTransition:function(){var e=tc(qs)[0],n=Ln().memoizedState;return[e,n]},useMutableSource:Zd,useSyncExternalStore:ef,useId:xf,unstable_isNewReconciler:!1},kg={readContext:Pn,useCallback:hf,useContext:Pn,useEffect:rc,useImperativeHandle:pf,useInsertionEffect:uf,useLayoutEffect:df,useMemo:mf,useReducer:nc,useRef:lf,useState:function(){return nc(qs)},useDebugValue:oc,useDeferredValue:function(e){var n=Ln();return Tt===null?n.memoizedState=e:gf(n,Tt.memoizedState,e)},useTransition:function(){var e=nc(qs)[0],n=Ln().memoizedState;return[e,n]},useMutableSource:Zd,useSyncExternalStore:ef,useId:xf,unstable_isNewReconciler:!1};function Kn(e,n){if(e&&e.defaultProps){n=G({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function sc(e,n,r,i){n=e.memoizedState,r=r(i,n),r=r==null?n:G({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var aa={isMounted:function(e){return(e=e._reactInternals)?Vt(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var i=on(),c=Yr(e),u=_r(i,c);u.payload=n,r!=null&&(u.callback=r),n=Vr(e,u,c),n!==null&&(Jn(n,e,c,i),Zi(n,e,c))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var i=on(),c=Yr(e),u=_r(i,c);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=Vr(e,u,c),n!==null&&(Jn(n,e,c,i),Zi(n,e,c))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=on(),i=Yr(e),c=_r(r,i);c.tag=2,n!=null&&(c.callback=n),n=Vr(e,c,i),n!==null&&(Jn(n,e,i,r),Zi(n,e,i))}};function wf(e,n,r,i,c,u,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,u,f):n.prototype&&n.prototype.isPureReactComponent?!Ms(r,i)||!Ms(c,u):!0}function Sf(e,n,r){var i=!1,c=Br,u=n.contextType;return typeof u=="object"&&u!==null?u=Pn(u):(c=fn(n)?lo:Yt.current,i=n.contextTypes,u=(i=i!=null)?Ho(e,c):Br),n=new n(r,u),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=aa,e.stateNode=n,n._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=c,e.__reactInternalMemoizedMaskedChildContext=u),n}function kf(e,n,r,i){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,i),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,i),n.state!==e&&aa.enqueueReplaceState(n,n.state,null)}function ic(e,n,r,i){var c=e.stateNode;c.props=r,c.state=e.memoizedState,c.refs={},Gl(e);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Pn(u):(u=fn(n)?lo:Yt.current,c.context=Ho(e,u)),c.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(sc(e,n,u,r),c.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&aa.enqueueReplaceState(c,c.state,null),ea(e,r,c,i),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308)}function Qo(e,n){try{var r="",i=n;do r+=ge(i),i=i.return;while(i);var c=r}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:n,stack:c,digest:null}}function ac(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function lc(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var jg=typeof WeakMap=="function"?WeakMap:Map;function jf(e,n,r){r=_r(-1,r),r.tag=3,r.payload={element:null};var i=n.value;return r.callback=function(){ha||(ha=!0,kc=i),lc(e,n)},r}function Ef(e,n,r){r=_r(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var c=n.value;r.payload=function(){return i(c)},r.callback=function(){lc(e,n)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){lc(e,n),typeof i!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),r}function Cf(e,n,r){var i=e.pingCache;if(i===null){i=e.pingCache=new jg;var c=new Set;i.set(n,c)}else c=i.get(n),c===void 0&&(c=new Set,i.set(n,c));c.has(r)||(c.add(r),e=Og.bind(null,e,n,r),n.then(e,e))}function Nf(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function _f(e,n,r,i,c){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=_r(-1,1),n.tag=2,Vr(r,n,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=c,e)}var Eg=re.ReactCurrentOwner,pn=!1;function rn(e,n,r,i){n.child=e===null?qd(n,null,r,i):Go(n,e.child,r,i)}function If(e,n,r,i,c){r=r.render;var u=n.ref;return Yo(n,c),i=Zl(e,n,r,i,u,c),r=ec(),e!==null&&!pn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,Ir(e,n,c)):(ut&&r&&Pl(n),n.flags|=1,rn(e,n,i,c),n.child)}function $f(e,n,r,i,c){if(e===null){var u=r.type;return typeof u=="function"&&!$c(u)&&u.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=u,Rf(e,n,u,i,c)):(e=va(r.type,null,i,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,(e.lanes&c)===0){var f=u.memoizedProps;if(r=r.compare,r=r!==null?r:Ms,r(f,i)&&e.ref===n.ref)return Ir(e,n,c)}return n.flags|=1,e=Qr(u,i),e.ref=n.ref,e.return=n,n.child=e}function Rf(e,n,r,i,c){if(e!==null){var u=e.memoizedProps;if(Ms(u,i)&&e.ref===n.ref)if(pn=!1,n.pendingProps=i=u,(e.lanes&c)!==0)(e.flags&131072)!==0&&(pn=!0);else return n.lanes=e.lanes,Ir(e,n,c)}return cc(e,n,r,i,c)}function Tf(e,n,r){var i=n.pendingProps,c=i.children,u=e!==null?e.memoizedState:null;if(i.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ot(Jo,In),In|=r;else{if((r&1073741824)===0)return e=u!==null?u.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,ot(Jo,In),In|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=u!==null?u.baseLanes:r,ot(Jo,In),In|=i}else u!==null?(i=u.baseLanes|r,n.memoizedState=null):i=r,ot(Jo,In),In|=i;return rn(e,n,c,r),n.child}function Af(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function cc(e,n,r,i,c){var u=fn(r)?lo:Yt.current;return u=Ho(n,u),Yo(n,c),r=Zl(e,n,r,i,u,c),i=ec(),e!==null&&!pn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,Ir(e,n,c)):(ut&&i&&Pl(n),n.flags|=1,rn(e,n,r,c),n.child)}function Mf(e,n,r,i,c){if(fn(r)){var u=!0;Wi(n)}else u=!1;if(Yo(n,c),n.stateNode===null)ca(e,n),Sf(n,r,i),ic(n,r,i,c),i=!0;else if(e===null){var f=n.stateNode,m=n.memoizedProps;f.props=m;var v=f.context,T=r.contextType;typeof T=="object"&&T!==null?T=Pn(T):(T=fn(r)?lo:Yt.current,T=Ho(n,T));var Y=r.getDerivedStateFromProps,K=typeof Y=="function"||typeof f.getSnapshotBeforeUpdate=="function";K||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(m!==i||v!==T)&&kf(n,f,i,T),Ur=!1;var q=n.memoizedState;f.state=q,ea(n,i,f,c),v=n.memoizedState,m!==i||q!==v||dn.current||Ur?(typeof Y=="function"&&(sc(n,r,Y,i),v=n.memoizedState),(m=Ur||wf(n,r,m,i,q,v,T))?(K||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=i,n.memoizedState=v),f.props=i,f.state=v,f.context=T,i=m):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),i=!1)}else{f=n.stateNode,Kd(e,n),m=n.memoizedProps,T=n.type===n.elementType?m:Kn(n.type,m),f.props=T,K=n.pendingProps,q=f.context,v=r.contextType,typeof v=="object"&&v!==null?v=Pn(v):(v=fn(r)?lo:Yt.current,v=Ho(n,v));var de=r.getDerivedStateFromProps;(Y=typeof de=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(m!==K||q!==v)&&kf(n,f,i,v),Ur=!1,q=n.memoizedState,f.state=q,ea(n,i,f,c);var xe=n.memoizedState;m!==K||q!==xe||dn.current||Ur?(typeof de=="function"&&(sc(n,r,de,i),xe=n.memoizedState),(T=Ur||wf(n,r,T,i,q,xe,v)||!1)?(Y||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(i,xe,v),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(i,xe,v)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||m===e.memoizedProps&&q===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&q===e.memoizedState||(n.flags|=1024),n.memoizedProps=i,n.memoizedState=xe),f.props=i,f.state=xe,f.context=v,i=T):(typeof f.componentDidUpdate!="function"||m===e.memoizedProps&&q===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&q===e.memoizedState||(n.flags|=1024),i=!1)}return uc(e,n,r,i,u,c)}function uc(e,n,r,i,c,u){Af(e,n);var f=(n.flags&128)!==0;if(!i&&!f)return c&&Od(n,r,!1),Ir(e,n,u);i=n.stateNode,Eg.current=n;var m=f&&typeof r.getDerivedStateFromError!="function"?null:i.render();return n.flags|=1,e!==null&&f?(n.child=Go(n,e.child,null,u),n.child=Go(n,null,m,u)):rn(e,n,m,u),n.memoizedState=i.state,c&&Od(n,r,!0),n.child}function zf(e){var n=e.stateNode;n.pendingContext?Pd(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Pd(e,n.context,!1),ql(e,n.containerInfo)}function Pf(e,n,r,i,c){return Wo(),Dl(c),n.flags|=256,rn(e,n,r,i),n.child}var dc={dehydrated:null,treeContext:null,retryLane:0};function fc(e){return{baseLanes:e,cachePool:null,transitions:null}}function Lf(e,n,r){var i=n.pendingProps,c=ht.current,u=!1,f=(n.flags&128)!==0,m;if((m=f)||(m=e!==null&&e.memoizedState===null?!1:(c&2)!==0),m?(u=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(c|=1),ot(ht,c&1),e===null)return Fl(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=i.children,e=i.fallback,u?(i=n.mode,u=n.child,f={mode:"hidden",children:f},(i&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=wa(f,i,0,null),e=bo(e,i,r,null),u.return=n,e.return=n,u.sibling=e,n.child=u,n.child.memoizedState=fc(r),n.memoizedState=dc,e):pc(n,f));if(c=e.memoizedState,c!==null&&(m=c.dehydrated,m!==null))return Cg(e,n,f,i,m,c,r);if(u){u=i.fallback,f=n.mode,c=e.child,m=c.sibling;var v={mode:"hidden",children:i.children};return(f&1)===0&&n.child!==c?(i=n.child,i.childLanes=0,i.pendingProps=v,n.deletions=null):(i=Qr(c,v),i.subtreeFlags=c.subtreeFlags&14680064),m!==null?u=Qr(m,u):(u=bo(u,f,r,null),u.flags|=2),u.return=n,i.return=n,i.sibling=u,n.child=i,i=u,u=n.child,f=e.child.memoizedState,f=f===null?fc(r):{baseLanes:f.baseLanes|r,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=e.childLanes&~r,n.memoizedState=dc,i}return u=e.child,e=u.sibling,i=Qr(u,{mode:"visible",children:i.children}),(n.mode&1)===0&&(i.lanes=r),i.return=n,i.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=i,n.memoizedState=null,i}function pc(e,n){return n=wa({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function la(e,n,r,i){return i!==null&&Dl(i),Go(n,e.child,null,r),e=pc(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Cg(e,n,r,i,c,u,f){if(r)return n.flags&256?(n.flags&=-257,i=ac(Error(a(422))),la(e,n,f,i)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(u=i.fallback,c=n.mode,i=wa({mode:"visible",children:i.children},c,0,null),u=bo(u,c,f,null),u.flags|=2,i.return=n,u.return=n,i.sibling=u,n.child=i,(n.mode&1)!==0&&Go(n,e.child,null,f),n.child.memoizedState=fc(f),n.memoizedState=dc,u);if((n.mode&1)===0)return la(e,n,f,null);if(c.data==="$!"){if(i=c.nextSibling&&c.nextSibling.dataset,i)var m=i.dgst;return i=m,u=Error(a(419)),i=ac(u,i,void 0),la(e,n,f,i)}if(m=(f&e.childLanes)!==0,pn||m){if(i=Ft,i!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(i.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Nr(e,c),Jn(i,e,c,-1))}return Ic(),i=ac(Error(a(421))),la(e,n,f,i)}return c.data==="$?"?(n.flags|=128,n.child=e.child,n=Fg.bind(null,e),c._reactRetry=n,null):(e=u.treeContext,_n=Fr(c.nextSibling),Nn=n,ut=!0,Yn=null,e!==null&&(Mn[zn++]=Er,Mn[zn++]=Cr,Mn[zn++]=co,Er=e.id,Cr=e.overflow,co=n),n=pc(n,i.children),n.flags|=4096,n)}function Of(e,n,r){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n),Vl(e.return,n,r)}function hc(e,n,r,i,c){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=i,u.tail=r,u.tailMode=c)}function Ff(e,n,r){var i=n.pendingProps,c=i.revealOrder,u=i.tail;if(rn(e,n,i.children,r),i=ht.current,(i&2)!==0)i=i&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Of(e,r,n);else if(e.tag===19)Of(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(ot(ht,i),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(r=n.child,c=null;r!==null;)e=r.alternate,e!==null&&ta(e)===null&&(c=r),r=r.sibling;r=c,r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null),hc(n,!1,c,r,u);break;case"backwards":for(r=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&ta(e)===null){n.child=c;break}e=c.sibling,c.sibling=r,r=c,c=e}hc(n,!0,r,null,u);break;case"together":hc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ca(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Ir(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),mo|=n.lanes,(r&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=Qr(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Qr(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function Ng(e,n,r){switch(n.tag){case 3:zf(n),Wo();break;case 5:Jd(n);break;case 1:fn(n.type)&&Wi(n);break;case 4:ql(n,n.stateNode.containerInfo);break;case 10:var i=n.type._context,c=n.memoizedProps.value;ot(Xi,i._currentValue),i._currentValue=c;break;case 13:if(i=n.memoizedState,i!==null)return i.dehydrated!==null?(ot(ht,ht.current&1),n.flags|=128,null):(r&n.child.childLanes)!==0?Lf(e,n,r):(ot(ht,ht.current&1),e=Ir(e,n,r),e!==null?e.sibling:null);ot(ht,ht.current&1);break;case 19:if(i=(r&n.childLanes)!==0,(e.flags&128)!==0){if(i)return Ff(e,n,r);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ot(ht,ht.current),i)break;return null;case 22:case 23:return n.lanes=0,Tf(e,n,r)}return Ir(e,n,r)}var Df,mc,Bf,Hf;Df=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},mc=function(){},Bf=function(e,n,r,i){var c=e.memoizedProps;if(c!==i){e=n.stateNode,po(fr.current);var u=null;switch(r){case"input":c=Jt(e,c),i=Jt(e,i),u=[];break;case"select":c=G({},c,{value:void 0}),i=G({},i,{value:void 0}),u=[];break;case"textarea":c=It(e,c),i=It(e,i),u=[];break;default:typeof c.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=Hi)}un(r,i);var f;r=null;for(T in c)if(!i.hasOwnProperty(T)&&c.hasOwnProperty(T)&&c[T]!=null)if(T==="style"){var m=c[T];for(f in m)m.hasOwnProperty(f)&&(r||(r={}),r[f]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(d.hasOwnProperty(T)?u||(u=[]):(u=u||[]).push(T,null));for(T in i){var v=i[T];if(m=c!=null?c[T]:void 0,i.hasOwnProperty(T)&&v!==m&&(v!=null||m!=null))if(T==="style")if(m){for(f in m)!m.hasOwnProperty(f)||v&&v.hasOwnProperty(f)||(r||(r={}),r[f]="");for(f in v)v.hasOwnProperty(f)&&m[f]!==v[f]&&(r||(r={}),r[f]=v[f])}else r||(u||(u=[]),u.push(T,r)),r=v;else T==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,m=m?m.__html:void 0,v!=null&&m!==v&&(u=u||[]).push(T,v)):T==="children"?typeof v!="string"&&typeof v!="number"||(u=u||[]).push(T,""+v):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(d.hasOwnProperty(T)?(v!=null&&T==="onScroll"&&it("scroll",e),u||m===v||(u=[])):(u=u||[]).push(T,v))}r&&(u=u||[]).push("style",r);var T=u;(n.updateQueue=T)&&(n.flags|=4)}},Hf=function(e,n,r,i){r!==i&&(n.flags|=4)};function Ks(e,n){if(!ut)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Qt(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(n)for(var c=e.child;c!==null;)r|=c.lanes|c.childLanes,i|=c.subtreeFlags&14680064,i|=c.flags&14680064,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)r|=c.lanes|c.childLanes,i|=c.subtreeFlags,i|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=i,e.childLanes=r,n}function _g(e,n,r){var i=n.pendingProps;switch(Ll(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(n),null;case 1:return fn(n.type)&&Vi(),Qt(n),null;case 3:return i=n.stateNode,Ko(),at(dn),at(Yt),Ql(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(Ki(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Yn!==null&&(Cc(Yn),Yn=null))),mc(e,n),Qt(n),null;case 5:Yl(n);var c=po(Vs.current);if(r=n.type,e!==null&&n.stateNode!=null)Bf(e,n,r,i,c),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!i){if(n.stateNode===null)throw Error(a(166));return Qt(n),null}if(e=po(fr.current),Ki(n)){i=n.stateNode,r=n.type;var u=n.memoizedProps;switch(i[dr]=n,i[Fs]=u,e=(n.mode&1)!==0,r){case"dialog":it("cancel",i),it("close",i);break;case"iframe":case"object":case"embed":it("load",i);break;case"video":case"audio":for(c=0;c<Ps.length;c++)it(Ps[c],i);break;case"source":it("error",i);break;case"img":case"image":case"link":it("error",i),it("load",i);break;case"details":it("toggle",i);break;case"input":Le(i,u),it("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!u.multiple},it("invalid",i);break;case"textarea":Hn(i,u),it("invalid",i)}un(r,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var m=u[f];f==="children"?typeof m=="string"?i.textContent!==m&&(u.suppressHydrationWarning!==!0&&Bi(i.textContent,m,e),c=["children",m]):typeof m=="number"&&i.textContent!==""+m&&(u.suppressHydrationWarning!==!0&&Bi(i.textContent,m,e),c=["children",""+m]):d.hasOwnProperty(f)&&m!=null&&f==="onScroll"&&it("scroll",i)}switch(r){case"input":dt(i),Ht(i,u,!0);break;case"textarea":dt(i),xn(i);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(i.onclick=Hi)}i=c,n.updateQueue=i,i!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ft(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=f.createElement(r,{is:i.is}):(e=f.createElement(r),r==="select"&&(f=e,i.multiple?f.multiple=!0:i.size&&(f.size=i.size))):e=f.createElementNS(e,r),e[dr]=n,e[Fs]=i,Df(e,n,!1,!1),n.stateNode=e;e:{switch(f=wn(r,i),r){case"dialog":it("cancel",e),it("close",e),c=i;break;case"iframe":case"object":case"embed":it("load",e),c=i;break;case"video":case"audio":for(c=0;c<Ps.length;c++)it(Ps[c],e);c=i;break;case"source":it("error",e),c=i;break;case"img":case"image":case"link":it("error",e),it("load",e),c=i;break;case"details":it("toggle",e),c=i;break;case"input":Le(e,i),c=Jt(e,i),it("invalid",e);break;case"option":c=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},c=G({},i,{value:void 0}),it("invalid",e);break;case"textarea":Hn(e,i),c=It(e,i),it("invalid",e);break;default:c=i}un(r,c),m=c;for(u in m)if(m.hasOwnProperty(u)){var v=m[u];u==="style"?X(e,v):u==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,v!=null&&$t(e,v)):u==="children"?typeof v=="string"?(r!=="textarea"||v!=="")&&Rt(e,v):typeof v=="number"&&Rt(e,""+v):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?v!=null&&u==="onScroll"&&it("scroll",e):v!=null&&$(e,u,v,f))}switch(r){case"input":dt(e),Ht(e,i,!1);break;case"textarea":dt(e),xn(e);break;case"option":i.value!=null&&e.setAttribute("value",""+fe(i.value));break;case"select":e.multiple=!!i.multiple,u=i.value,u!=null?kt(e,!!i.multiple,u,!1):i.defaultValue!=null&&kt(e,!!i.multiple,i.defaultValue,!0);break;default:typeof c.onClick=="function"&&(e.onclick=Hi)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Qt(n),null;case 6:if(e&&n.stateNode!=null)Hf(e,n,e.memoizedProps,i);else{if(typeof i!="string"&&n.stateNode===null)throw Error(a(166));if(r=po(Vs.current),po(fr.current),Ki(n)){if(i=n.stateNode,r=n.memoizedProps,i[dr]=n,(u=i.nodeValue!==r)&&(e=Nn,e!==null))switch(e.tag){case 3:Bi(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Bi(i.nodeValue,r,(e.mode&1)!==0)}u&&(n.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[dr]=n,n.stateNode=i}return Qt(n),null;case 13:if(at(ht),i=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ut&&_n!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Vd(),Wo(),n.flags|=98560,u=!1;else if(u=Ki(n),i!==null&&i.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[dr]=n}else Wo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qt(n),u=!1}else Yn!==null&&(Cc(Yn),Yn=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=r,n):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(ht.current&1)!==0?At===0&&(At=3):Ic())),n.updateQueue!==null&&(n.flags|=4),Qt(n),null);case 4:return Ko(),mc(e,n),e===null&&Ls(n.stateNode.containerInfo),Qt(n),null;case 10:return Ul(n.type._context),Qt(n),null;case 17:return fn(n.type)&&Vi(),Qt(n),null;case 19:if(at(ht),u=n.memoizedState,u===null)return Qt(n),null;if(i=(n.flags&128)!==0,f=u.rendering,f===null)if(i)Ks(u,!1);else{if(At!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=ta(e),f!==null){for(n.flags|=128,Ks(u,!1),i=f.updateQueue,i!==null&&(n.updateQueue=i,n.flags|=4),n.subtreeFlags=0,i=r,r=n.child;r!==null;)u=r,e=i,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,e=f.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return ot(ht,ht.current&1|2),n.child}e=e.sibling}u.tail!==null&&nt()>Zo&&(n.flags|=128,i=!0,Ks(u,!1),n.lanes=4194304)}else{if(!i)if(e=ta(f),e!==null){if(n.flags|=128,i=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),Ks(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!ut)return Qt(n),null}else 2*nt()-u.renderingStartTime>Zo&&r!==1073741824&&(n.flags|=128,i=!0,Ks(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(r=u.last,r!==null?r.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=nt(),n.sibling=null,r=ht.current,ot(ht,i?r&1|2:r&1),n):(Qt(n),null);case 22:case 23:return _c(),i=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(n.flags|=8192),i&&(n.mode&1)!==0?(In&1073741824)!==0&&(Qt(n),n.subtreeFlags&6&&(n.flags|=8192)):Qt(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function Ig(e,n){switch(Ll(n),n.tag){case 1:return fn(n.type)&&Vi(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ko(),at(dn),at(Yt),Ql(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Yl(n),null;case 13:if(at(ht),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));Wo()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return at(ht),null;case 4:return Ko(),null;case 10:return Ul(n.type._context),null;case 22:case 23:return _c(),null;case 24:return null;default:return null}}var ua=!1,Xt=!1,$g=typeof WeakSet=="function"?WeakSet:Set,he=null;function Xo(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){bt(e,n,i)}else r.current=null}function gc(e,n,r){try{r()}catch(i){bt(e,n,i)}}var Uf=!1;function Rg(e,n){if(_l=$i,e=vd(),vl(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var c=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{r.nodeType,u.nodeType}catch{r=null;break e}var f=0,m=-1,v=-1,T=0,Y=0,K=e,q=null;t:for(;;){for(var de;K!==r||c!==0&&K.nodeType!==3||(m=f+c),K!==u||i!==0&&K.nodeType!==3||(v=f+i),K.nodeType===3&&(f+=K.nodeValue.length),(de=K.firstChild)!==null;)q=K,K=de;for(;;){if(K===e)break t;if(q===r&&++T===c&&(m=f),q===u&&++Y===i&&(v=f),(de=K.nextSibling)!==null)break;K=q,q=K.parentNode}K=de}r=m===-1||v===-1?null:{start:m,end:v}}else r=null}r=r||{start:0,end:0}}else r=null;for(Il={focusedElem:e,selectionRange:r},$i=!1,he=n;he!==null;)if(n=he,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,he=e;else for(;he!==null;){n=he;try{var xe=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(xe!==null){var ve=xe.memoizedProps,wt=xe.memoizedState,N=n.stateNode,w=N.getSnapshotBeforeUpdate(n.elementType===n.type?ve:Kn(n.type,ve),wt);N.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var I=n.stateNode.containerInfo;I.nodeType===1?I.textContent="":I.nodeType===9&&I.documentElement&&I.removeChild(I.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(J){bt(n,n.return,J)}if(e=n.sibling,e!==null){e.return=n.return,he=e;break}he=n.return}return xe=Uf,Uf=!1,xe}function Qs(e,n,r){var i=n.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var c=i=i.next;do{if((c.tag&e)===e){var u=c.destroy;c.destroy=void 0,u!==void 0&&gc(n,r,u)}c=c.next}while(c!==i)}}function da(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==n)}}function xc(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function Vf(e){var n=e.alternate;n!==null&&(e.alternate=null,Vf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[dr],delete n[Fs],delete n[Al],delete n[pg],delete n[hg])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Wf(e){return e.tag===5||e.tag===3||e.tag===4}function Gf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yc(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=Hi));else if(i!==4&&(e=e.child,e!==null))for(yc(e,n,r),e=e.sibling;e!==null;)yc(e,n,r),e=e.sibling}function bc(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(bc(e,n,r),e=e.sibling;e!==null;)bc(e,n,r),e=e.sibling}var Wt=null,Qn=!1;function Wr(e,n,r){for(r=r.child;r!==null;)qf(e,n,r),r=r.sibling}function qf(e,n,r){if(yt&&typeof yt.onCommitFiberUnmount=="function")try{yt.onCommitFiberUnmount(zt,r)}catch{}switch(r.tag){case 5:Xt||Xo(r,n);case 6:var i=Wt,c=Qn;Wt=null,Wr(e,n,r),Wt=i,Qn=c,Wt!==null&&(Qn?(e=Wt,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Wt.removeChild(r.stateNode));break;case 18:Wt!==null&&(Qn?(e=Wt,r=r.stateNode,e.nodeType===8?Tl(e.parentNode,r):e.nodeType===1&&Tl(e,r),_s(e)):Tl(Wt,r.stateNode));break;case 4:i=Wt,c=Qn,Wt=r.stateNode.containerInfo,Qn=!0,Wr(e,n,r),Wt=i,Qn=c;break;case 0:case 11:case 14:case 15:if(!Xt&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){c=i=i.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&gc(r,n,f),c=c.next}while(c!==i)}Wr(e,n,r);break;case 1:if(!Xt&&(Xo(r,n),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(m){bt(r,n,m)}Wr(e,n,r);break;case 21:Wr(e,n,r);break;case 22:r.mode&1?(Xt=(i=Xt)||r.memoizedState!==null,Wr(e,n,r),Xt=i):Wr(e,n,r);break;default:Wr(e,n,r)}}function Yf(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new $g),n.forEach(function(i){var c=Dg.bind(null,e,i);r.has(i)||(r.add(i),i.then(c,c))})}}function Xn(e,n){var r=n.deletions;if(r!==null)for(var i=0;i<r.length;i++){var c=r[i];try{var u=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 5:Wt=m.stateNode,Qn=!1;break e;case 3:Wt=m.stateNode.containerInfo,Qn=!0;break e;case 4:Wt=m.stateNode.containerInfo,Qn=!0;break e}m=m.return}if(Wt===null)throw Error(a(160));qf(u,f,c),Wt=null,Qn=!1;var v=c.alternate;v!==null&&(v.return=null),c.return=null}catch(T){bt(c,n,T)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Kf(n,e),n=n.sibling}function Kf(e,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Xn(n,e),hr(e),i&4){try{Qs(3,e,e.return),da(3,e)}catch(ve){bt(e,e.return,ve)}try{Qs(5,e,e.return)}catch(ve){bt(e,e.return,ve)}}break;case 1:Xn(n,e),hr(e),i&512&&r!==null&&Xo(r,r.return);break;case 5:if(Xn(n,e),hr(e),i&512&&r!==null&&Xo(r,r.return),e.flags&32){var c=e.stateNode;try{Rt(c,"")}catch(ve){bt(e,e.return,ve)}}if(i&4&&(c=e.stateNode,c!=null)){var u=e.memoizedProps,f=r!==null?r.memoizedProps:u,m=e.type,v=e.updateQueue;if(e.updateQueue=null,v!==null)try{m==="input"&&u.type==="radio"&&u.name!=null&&ct(c,u),wn(m,f);var T=wn(m,u);for(f=0;f<v.length;f+=2){var Y=v[f],K=v[f+1];Y==="style"?X(c,K):Y==="dangerouslySetInnerHTML"?$t(c,K):Y==="children"?Rt(c,K):$(c,Y,K,T)}switch(m){case"input":ln(c,u);break;case"textarea":cn(c,u);break;case"select":var q=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var de=u.value;de!=null?kt(c,!!u.multiple,de,!1):q!==!!u.multiple&&(u.defaultValue!=null?kt(c,!!u.multiple,u.defaultValue,!0):kt(c,!!u.multiple,u.multiple?[]:"",!1))}c[Fs]=u}catch(ve){bt(e,e.return,ve)}}break;case 6:if(Xn(n,e),hr(e),i&4){if(e.stateNode===null)throw Error(a(162));c=e.stateNode,u=e.memoizedProps;try{c.nodeValue=u}catch(ve){bt(e,e.return,ve)}}break;case 3:if(Xn(n,e),hr(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{_s(n.containerInfo)}catch(ve){bt(e,e.return,ve)}break;case 4:Xn(n,e),hr(e);break;case 13:Xn(n,e),hr(e),c=e.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Sc=nt())),i&4&&Yf(e);break;case 22:if(Y=r!==null&&r.memoizedState!==null,e.mode&1?(Xt=(T=Xt)||Y,Xn(n,e),Xt=T):Xn(n,e),hr(e),i&8192){if(T=e.memoizedState!==null,(e.stateNode.isHidden=T)&&!Y&&(e.mode&1)!==0)for(he=e,Y=e.child;Y!==null;){for(K=he=Y;he!==null;){switch(q=he,de=q.child,q.tag){case 0:case 11:case 14:case 15:Qs(4,q,q.return);break;case 1:Xo(q,q.return);var xe=q.stateNode;if(typeof xe.componentWillUnmount=="function"){i=q,r=q.return;try{n=i,xe.props=n.memoizedProps,xe.state=n.memoizedState,xe.componentWillUnmount()}catch(ve){bt(i,r,ve)}}break;case 5:Xo(q,q.return);break;case 22:if(q.memoizedState!==null){Jf(K);continue}}de!==null?(de.return=q,he=de):Jf(K)}Y=Y.sibling}e:for(Y=null,K=e;;){if(K.tag===5){if(Y===null){Y=K;try{c=K.stateNode,T?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(m=K.stateNode,v=K.memoizedProps.style,f=v!=null&&v.hasOwnProperty("display")?v.display:null,m.style.display=bn("display",f))}catch(ve){bt(e,e.return,ve)}}}else if(K.tag===6){if(Y===null)try{K.stateNode.nodeValue=T?"":K.memoizedProps}catch(ve){bt(e,e.return,ve)}}else if((K.tag!==22&&K.tag!==23||K.memoizedState===null||K===e)&&K.child!==null){K.child.return=K,K=K.child;continue}if(K===e)break e;for(;K.sibling===null;){if(K.return===null||K.return===e)break e;Y===K&&(Y=null),K=K.return}Y===K&&(Y=null),K.sibling.return=K.return,K=K.sibling}}break;case 19:Xn(n,e),hr(e),i&4&&Yf(e);break;case 21:break;default:Xn(n,e),hr(e)}}function hr(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if(Wf(r)){var i=r;break e}r=r.return}throw Error(a(160))}switch(i.tag){case 5:var c=i.stateNode;i.flags&32&&(Rt(c,""),i.flags&=-33);var u=Gf(e);bc(e,u,c);break;case 3:case 4:var f=i.stateNode.containerInfo,m=Gf(e);yc(e,m,f);break;default:throw Error(a(161))}}catch(v){bt(e,e.return,v)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Tg(e,n,r){he=e,Qf(e)}function Qf(e,n,r){for(var i=(e.mode&1)!==0;he!==null;){var c=he,u=c.child;if(c.tag===22&&i){var f=c.memoizedState!==null||ua;if(!f){var m=c.alternate,v=m!==null&&m.memoizedState!==null||Xt;m=ua;var T=Xt;if(ua=f,(Xt=v)&&!T)for(he=c;he!==null;)f=he,v=f.child,f.tag===22&&f.memoizedState!==null?Zf(c):v!==null?(v.return=f,he=v):Zf(c);for(;u!==null;)he=u,Qf(u),u=u.sibling;he=c,ua=m,Xt=T}Xf(e)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,he=u):Xf(e)}}function Xf(e){for(;he!==null;){var n=he;if((n.flags&8772)!==0){var r=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Xt||da(5,n);break;case 1:var i=n.stateNode;if(n.flags&4&&!Xt)if(r===null)i.componentDidMount();else{var c=n.elementType===n.type?r.memoizedProps:Kn(n.type,r.memoizedProps);i.componentDidUpdate(c,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Xd(n,u,i);break;case 3:var f=n.updateQueue;if(f!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}Xd(n,f,r)}break;case 5:var m=n.stateNode;if(r===null&&n.flags&4){r=m;var v=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":v.autoFocus&&r.focus();break;case"img":v.src&&(r.src=v.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var T=n.alternate;if(T!==null){var Y=T.memoizedState;if(Y!==null){var K=Y.dehydrated;K!==null&&_s(K)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}Xt||n.flags&512&&xc(n)}catch(q){bt(n,n.return,q)}}if(n===e){he=null;break}if(r=n.sibling,r!==null){r.return=n.return,he=r;break}he=n.return}}function Jf(e){for(;he!==null;){var n=he;if(n===e){he=null;break}var r=n.sibling;if(r!==null){r.return=n.return,he=r;break}he=n.return}}function Zf(e){for(;he!==null;){var n=he;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{da(4,n)}catch(v){bt(n,r,v)}break;case 1:var i=n.stateNode;if(typeof i.componentDidMount=="function"){var c=n.return;try{i.componentDidMount()}catch(v){bt(n,c,v)}}var u=n.return;try{xc(n)}catch(v){bt(n,u,v)}break;case 5:var f=n.return;try{xc(n)}catch(v){bt(n,f,v)}}}catch(v){bt(n,n.return,v)}if(n===e){he=null;break}var m=n.sibling;if(m!==null){m.return=n.return,he=m;break}he=n.return}}var Ag=Math.ceil,fa=re.ReactCurrentDispatcher,vc=re.ReactCurrentOwner,On=re.ReactCurrentBatchConfig,qe=0,Ft=null,Et=null,Gt=0,In=0,Jo=Dr(0),At=0,Xs=null,mo=0,pa=0,wc=0,Js=null,hn=null,Sc=0,Zo=1/0,$r=null,ha=!1,kc=null,Gr=null,ma=!1,qr=null,ga=0,Zs=0,jc=null,xa=-1,ya=0;function on(){return(qe&6)!==0?nt():xa!==-1?xa:xa=nt()}function Yr(e){return(e.mode&1)===0?1:(qe&2)!==0&&Gt!==0?Gt&-Gt:gg.transition!==null?(ya===0&&(ya=Pt()),ya):(e=Ge,e!==0||(e=window.event,e=e===void 0?16:ed(e.type)),e)}function Jn(e,n,r,i){if(50<Zs)throw Zs=0,jc=null,Error(a(185));ur(e,r,i),((qe&2)===0||e!==Ft)&&(e===Ft&&((qe&2)===0&&(pa|=r),At===4&&Kr(e,Gt)),mn(e,i),r===1&&qe===0&&(n.mode&1)===0&&(Zo=nt()+500,Gi&&Hr()))}function mn(e,n){var r=e.callbackNode;oo(e,n);var i=vr(e,e===Ft?Gt:0);if(i===0)r!==null&&Pr(r),e.callbackNode=null,e.callbackPriority=0;else if(n=i&-i,e.callbackPriority!==n){if(r!=null&&Pr(r),n===1)e.tag===0?mg(tp.bind(null,e)):Fd(tp.bind(null,e)),dg(function(){(qe&6)===0&&Hr()}),r=null;else{switch(Ss(i)){case 1:r=A;break;case 4:r=ee;break;case 16:r=ye;break;case 536870912:r=Ue;break;default:r=ye}r=cp(r,ep.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function ep(e,n){if(xa=-1,ya=0,(qe&6)!==0)throw Error(a(327));var r=e.callbackNode;if(es()&&e.callbackNode!==r)return null;var i=vr(e,e===Ft?Gt:0);if(i===0)return null;if((i&30)!==0||(i&e.expiredLanes)!==0||n)n=ba(e,i);else{n=i;var c=qe;qe|=2;var u=rp();(Ft!==e||Gt!==n)&&($r=null,Zo=nt()+500,xo(e,n));do try{Pg();break}catch(m){np(e,m)}while(!0);Hl(),fa.current=u,qe=c,Et!==null?n=0:(Ft=null,Gt=0,n=At)}if(n!==0){if(n===2&&(c=st(e),c!==0&&(i=c,n=Ec(e,c))),n===1)throw r=Xs,xo(e,0),Kr(e,i),mn(e,nt()),r;if(n===6)Kr(e,i);else{if(c=e.current.alternate,(i&30)===0&&!Mg(c)&&(n=ba(e,i),n===2&&(u=st(e),u!==0&&(i=u,n=Ec(e,u))),n===1))throw r=Xs,xo(e,0),Kr(e,i),mn(e,nt()),r;switch(e.finishedWork=c,e.finishedLanes=i,n){case 0:case 1:throw Error(a(345));case 2:yo(e,hn,$r);break;case 3:if(Kr(e,i),(i&130023424)===i&&(n=Sc+500-nt(),10<n)){if(vr(e,0)!==0)break;if(c=e.suspendedLanes,(c&i)!==i){on(),e.pingedLanes|=e.suspendedLanes&c;break}e.timeoutHandle=Rl(yo.bind(null,e,hn,$r),n);break}yo(e,hn,$r);break;case 4:if(Kr(e,i),(i&4194240)===i)break;for(n=e.eventTimes,c=-1;0<i;){var f=31-Ke(i);u=1<<f,f=n[f],f>c&&(c=f),i&=~u}if(i=c,i=nt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Ag(i/1960))-i,10<i){e.timeoutHandle=Rl(yo.bind(null,e,hn,$r),i);break}yo(e,hn,$r);break;case 5:yo(e,hn,$r);break;default:throw Error(a(329))}}}return mn(e,nt()),e.callbackNode===r?ep.bind(null,e):null}function Ec(e,n){var r=Js;return e.current.memoizedState.isDehydrated&&(xo(e,n).flags|=256),e=ba(e,n),e!==2&&(n=hn,hn=r,n!==null&&Cc(n)),e}function Cc(e){hn===null?hn=e:hn.push.apply(hn,e)}function Mg(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var c=r[i],u=c.getSnapshot;c=c.value;try{if(!qn(u(),c))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Kr(e,n){for(n&=~wc,n&=~pa,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-Ke(n),i=1<<r;e[r]=-1,n&=~i}}function tp(e){if((qe&6)!==0)throw Error(a(327));es();var n=vr(e,0);if((n&1)===0)return mn(e,nt()),null;var r=ba(e,n);if(e.tag!==0&&r===2){var i=st(e);i!==0&&(n=i,r=Ec(e,i))}if(r===1)throw r=Xs,xo(e,0),Kr(e,n),mn(e,nt()),r;if(r===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,yo(e,hn,$r),mn(e,nt()),null}function Nc(e,n){var r=qe;qe|=1;try{return e(n)}finally{qe=r,qe===0&&(Zo=nt()+500,Gi&&Hr())}}function go(e){qr!==null&&qr.tag===0&&(qe&6)===0&&es();var n=qe;qe|=1;var r=On.transition,i=Ge;try{if(On.transition=null,Ge=1,e)return e()}finally{Ge=i,On.transition=r,qe=n,(qe&6)===0&&Hr()}}function _c(){In=Jo.current,at(Jo)}function xo(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,ug(r)),Et!==null)for(r=Et.return;r!==null;){var i=r;switch(Ll(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Vi();break;case 3:Ko(),at(dn),at(Yt),Ql();break;case 5:Yl(i);break;case 4:Ko();break;case 13:at(ht);break;case 19:at(ht);break;case 10:Ul(i.type._context);break;case 22:case 23:_c()}r=r.return}if(Ft=e,Et=e=Qr(e.current,null),Gt=In=n,At=0,Xs=null,wc=pa=mo=0,hn=Js=null,fo!==null){for(n=0;n<fo.length;n++)if(r=fo[n],i=r.interleaved,i!==null){r.interleaved=null;var c=i.next,u=r.pending;if(u!==null){var f=u.next;u.next=c,i.next=f}r.pending=i}fo=null}return e}function np(e,n){do{var r=Et;try{if(Hl(),na.current=ia,ra){for(var i=mt.memoizedState;i!==null;){var c=i.queue;c!==null&&(c.pending=null),i=i.next}ra=!1}if(ho=0,Ot=Tt=mt=null,Ws=!1,Gs=0,vc.current=null,r===null||r.return===null){At=1,Xs=n,Et=null;break}e:{var u=e,f=r.return,m=r,v=n;if(n=Gt,m.flags|=32768,v!==null&&typeof v=="object"&&typeof v.then=="function"){var T=v,Y=m,K=Y.tag;if((Y.mode&1)===0&&(K===0||K===11||K===15)){var q=Y.alternate;q?(Y.updateQueue=q.updateQueue,Y.memoizedState=q.memoizedState,Y.lanes=q.lanes):(Y.updateQueue=null,Y.memoizedState=null)}var de=Nf(f);if(de!==null){de.flags&=-257,_f(de,f,m,u,n),de.mode&1&&Cf(u,T,n),n=de,v=T;var xe=n.updateQueue;if(xe===null){var ve=new Set;ve.add(v),n.updateQueue=ve}else xe.add(v);break e}else{if((n&1)===0){Cf(u,T,n),Ic();break e}v=Error(a(426))}}else if(ut&&m.mode&1){var wt=Nf(f);if(wt!==null){(wt.flags&65536)===0&&(wt.flags|=256),_f(wt,f,m,u,n),Dl(Qo(v,m));break e}}u=v=Qo(v,m),At!==4&&(At=2),Js===null?Js=[u]:Js.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var N=jf(u,v,n);Qd(u,N);break e;case 1:m=v;var w=u.type,I=u.stateNode;if((u.flags&128)===0&&(typeof w.getDerivedStateFromError=="function"||I!==null&&typeof I.componentDidCatch=="function"&&(Gr===null||!Gr.has(I)))){u.flags|=65536,n&=-n,u.lanes|=n;var J=Ef(u,m,n);Qd(u,J);break e}}u=u.return}while(u!==null)}sp(r)}catch(we){n=we,Et===r&&r!==null&&(Et=r=r.return);continue}break}while(!0)}function rp(){var e=fa.current;return fa.current=ia,e===null?ia:e}function Ic(){(At===0||At===3||At===2)&&(At=4),Ft===null||(mo&268435455)===0&&(pa&268435455)===0||Kr(Ft,Gt)}function ba(e,n){var r=qe;qe|=2;var i=rp();(Ft!==e||Gt!==n)&&($r=null,xo(e,n));do try{zg();break}catch(c){np(e,c)}while(!0);if(Hl(),qe=r,fa.current=i,Et!==null)throw Error(a(261));return Ft=null,Gt=0,At}function zg(){for(;Et!==null;)op(Et)}function Pg(){for(;Et!==null&&!_o();)op(Et)}function op(e){var n=lp(e.alternate,e,In);e.memoizedProps=e.pendingProps,n===null?sp(e):Et=n,vc.current=null}function sp(e){var n=e;do{var r=n.alternate;if(e=n.return,(n.flags&32768)===0){if(r=_g(r,n,In),r!==null){Et=r;return}}else{if(r=Ig(r,n),r!==null){r.flags&=32767,Et=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{At=6,Et=null;return}}if(n=n.sibling,n!==null){Et=n;return}Et=n=e}while(n!==null);At===0&&(At=5)}function yo(e,n,r){var i=Ge,c=On.transition;try{On.transition=null,Ge=1,Lg(e,n,r,i)}finally{On.transition=c,Ge=i}return null}function Lg(e,n,r,i){do es();while(qr!==null);if((qe&6)!==0)throw Error(a(327));r=e.finishedWork;var c=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var u=r.lanes|r.childLanes;if(so(e,u),e===Ft&&(Et=Ft=null,Gt=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||ma||(ma=!0,cp(ye,function(){return es(),null})),u=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||u){u=On.transition,On.transition=null;var f=Ge;Ge=1;var m=qe;qe|=4,vc.current=null,Rg(e,r),Kf(r,e),rg(Il),$i=!!_l,Il=_l=null,e.current=r,Tg(r),Io(),qe=m,Ge=f,On.transition=u}else e.current=r;if(ma&&(ma=!1,qr=e,ga=c),u=e.pendingLanes,u===0&&(Gr=null),jn(r.stateNode),mn(e,nt()),n!==null)for(i=e.onRecoverableError,r=0;r<n.length;r++)c=n[r],i(c.value,{componentStack:c.stack,digest:c.digest});if(ha)throw ha=!1,e=kc,kc=null,e;return(ga&1)!==0&&e.tag!==0&&es(),u=e.pendingLanes,(u&1)!==0?e===jc?Zs++:(Zs=0,jc=e):Zs=0,Hr(),null}function es(){if(qr!==null){var e=Ss(ga),n=On.transition,r=Ge;try{if(On.transition=null,Ge=16>e?16:e,qr===null)var i=!1;else{if(e=qr,qr=null,ga=0,(qe&6)!==0)throw Error(a(331));var c=qe;for(qe|=4,he=e.current;he!==null;){var u=he,f=u.child;if((he.flags&16)!==0){var m=u.deletions;if(m!==null){for(var v=0;v<m.length;v++){var T=m[v];for(he=T;he!==null;){var Y=he;switch(Y.tag){case 0:case 11:case 15:Qs(8,Y,u)}var K=Y.child;if(K!==null)K.return=Y,he=K;else for(;he!==null;){Y=he;var q=Y.sibling,de=Y.return;if(Vf(Y),Y===T){he=null;break}if(q!==null){q.return=de,he=q;break}he=de}}}var xe=u.alternate;if(xe!==null){var ve=xe.child;if(ve!==null){xe.child=null;do{var wt=ve.sibling;ve.sibling=null,ve=wt}while(ve!==null)}}he=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,he=f;else e:for(;he!==null;){if(u=he,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Qs(9,u,u.return)}var N=u.sibling;if(N!==null){N.return=u.return,he=N;break e}he=u.return}}var w=e.current;for(he=w;he!==null;){f=he;var I=f.child;if((f.subtreeFlags&2064)!==0&&I!==null)I.return=f,he=I;else e:for(f=w;he!==null;){if(m=he,(m.flags&2048)!==0)try{switch(m.tag){case 0:case 11:case 15:da(9,m)}}catch(we){bt(m,m.return,we)}if(m===f){he=null;break e}var J=m.sibling;if(J!==null){J.return=m.return,he=J;break e}he=m.return}}if(qe=c,Hr(),yt&&typeof yt.onPostCommitFiberRoot=="function")try{yt.onPostCommitFiberRoot(zt,e)}catch{}i=!0}return i}finally{Ge=r,On.transition=n}}return!1}function ip(e,n,r){n=Qo(r,n),n=jf(e,n,1),e=Vr(e,n,1),n=on(),e!==null&&(ur(e,1,n),mn(e,n))}function bt(e,n,r){if(e.tag===3)ip(e,e,r);else for(;n!==null;){if(n.tag===3){ip(n,e,r);break}else if(n.tag===1){var i=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Gr===null||!Gr.has(i))){e=Qo(r,e),e=Ef(n,e,1),n=Vr(n,e,1),e=on(),n!==null&&(ur(n,1,e),mn(n,e));break}}n=n.return}}function Og(e,n,r){var i=e.pingCache;i!==null&&i.delete(n),n=on(),e.pingedLanes|=e.suspendedLanes&r,Ft===e&&(Gt&r)===r&&(At===4||At===3&&(Gt&130023424)===Gt&&500>nt()-Sc?xo(e,0):wc|=r),mn(e,n)}function ap(e,n){n===0&&((e.mode&1)===0?n=1:(n=nn,nn<<=1,(nn&130023424)===0&&(nn=4194304)));var r=on();e=Nr(e,n),e!==null&&(ur(e,n,r),mn(e,r))}function Fg(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),ap(e,r)}function Dg(e,n){var r=0;switch(e.tag){case 13:var i=e.stateNode,c=e.memoizedState;c!==null&&(r=c.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(a(314))}i!==null&&i.delete(n),ap(e,r)}var lp;lp=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||dn.current)pn=!0;else{if((e.lanes&r)===0&&(n.flags&128)===0)return pn=!1,Ng(e,n,r);pn=(e.flags&131072)!==0}else pn=!1,ut&&(n.flags&1048576)!==0&&Dd(n,Yi,n.index);switch(n.lanes=0,n.tag){case 2:var i=n.type;ca(e,n),e=n.pendingProps;var c=Ho(n,Yt.current);Yo(n,r),c=Zl(null,n,i,e,c,r);var u=ec();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,fn(i)?(u=!0,Wi(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Gl(n),c.updater=aa,n.stateNode=c,c._reactInternals=n,ic(n,i,e,r),n=uc(null,n,i,!0,u,r)):(n.tag=0,ut&&u&&Pl(n),rn(null,n,c,r),n=n.child),n;case 16:i=n.elementType;e:{switch(ca(e,n),e=n.pendingProps,c=i._init,i=c(i._payload),n.type=i,c=n.tag=Hg(i),e=Kn(i,e),c){case 0:n=cc(null,n,i,e,r);break e;case 1:n=Mf(null,n,i,e,r);break e;case 11:n=If(null,n,i,e,r);break e;case 14:n=$f(null,n,i,Kn(i.type,e),r);break e}throw Error(a(306,i,""))}return n;case 0:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Kn(i,c),cc(e,n,i,c,r);case 1:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Kn(i,c),Mf(e,n,i,c,r);case 3:e:{if(zf(n),e===null)throw Error(a(387));i=n.pendingProps,u=n.memoizedState,c=u.element,Kd(e,n),ea(n,i,null,r);var f=n.memoizedState;if(i=f.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Qo(Error(a(423)),n),n=Pf(e,n,i,r,c);break e}else if(i!==c){c=Qo(Error(a(424)),n),n=Pf(e,n,i,r,c);break e}else for(_n=Fr(n.stateNode.containerInfo.firstChild),Nn=n,ut=!0,Yn=null,r=qd(n,null,i,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Wo(),i===c){n=Ir(e,n,r);break e}rn(e,n,i,r)}n=n.child}return n;case 5:return Jd(n),e===null&&Fl(n),i=n.type,c=n.pendingProps,u=e!==null?e.memoizedProps:null,f=c.children,$l(i,c)?f=null:u!==null&&$l(i,u)&&(n.flags|=32),Af(e,n),rn(e,n,f,r),n.child;case 6:return e===null&&Fl(n),null;case 13:return Lf(e,n,r);case 4:return ql(n,n.stateNode.containerInfo),i=n.pendingProps,e===null?n.child=Go(n,null,i,r):rn(e,n,i,r),n.child;case 11:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Kn(i,c),If(e,n,i,c,r);case 7:return rn(e,n,n.pendingProps,r),n.child;case 8:return rn(e,n,n.pendingProps.children,r),n.child;case 12:return rn(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(i=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,ot(Xi,i._currentValue),i._currentValue=f,u!==null)if(qn(u.value,f)){if(u.children===c.children&&!dn.current){n=Ir(e,n,r);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var m=u.dependencies;if(m!==null){f=u.child;for(var v=m.firstContext;v!==null;){if(v.context===i){if(u.tag===1){v=_r(-1,r&-r),v.tag=2;var T=u.updateQueue;if(T!==null){T=T.shared;var Y=T.pending;Y===null?v.next=v:(v.next=Y.next,Y.next=v),T.pending=v}}u.lanes|=r,v=u.alternate,v!==null&&(v.lanes|=r),Vl(u.return,r,n),m.lanes|=r;break}v=v.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(a(341));f.lanes|=r,m=f.alternate,m!==null&&(m.lanes|=r),Vl(f,r,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}rn(e,n,c.children,r),n=n.child}return n;case 9:return c=n.type,i=n.pendingProps.children,Yo(n,r),c=Pn(c),i=i(c),n.flags|=1,rn(e,n,i,r),n.child;case 14:return i=n.type,c=Kn(i,n.pendingProps),c=Kn(i.type,c),$f(e,n,i,c,r);case 15:return Rf(e,n,n.type,n.pendingProps,r);case 17:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Kn(i,c),ca(e,n),n.tag=1,fn(i)?(e=!0,Wi(n)):e=!1,Yo(n,r),Sf(n,i,c),ic(n,i,c,r),uc(null,n,i,!0,e,r);case 19:return Ff(e,n,r);case 22:return Tf(e,n,r)}throw Error(a(156,n.tag))};function cp(e,n){return br(e,n)}function Bg(e,n,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fn(e,n,r,i){return new Bg(e,n,r,i)}function $c(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hg(e){if(typeof e=="function")return $c(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ee)return 11;if(e===Te)return 14}return 2}function Qr(e,n){var r=e.alternate;return r===null?(r=Fn(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function va(e,n,r,i,c,u){var f=2;if(i=e,typeof e=="function")$c(e)&&(f=1);else if(typeof e=="string")f=5;else e:switch(e){case U:return bo(r.children,c,u,n);case pe:f=8,c|=8;break;case S:return e=Fn(12,r,n,c|2),e.elementType=S,e.lanes=u,e;case ae:return e=Fn(13,r,n,c),e.elementType=ae,e.lanes=u,e;case Pe:return e=Fn(19,r,n,c),e.elementType=Pe,e.lanes=u,e;case Ce:return wa(r,c,u,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Se:f=10;break e;case Re:f=9;break e;case Ee:f=11;break e;case Te:f=14;break e;case He:f=16,i=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return n=Fn(f,r,n,c),n.elementType=e,n.type=i,n.lanes=u,n}function bo(e,n,r,i){return e=Fn(7,e,i,n),e.lanes=r,e}function wa(e,n,r,i){return e=Fn(22,e,i,n),e.elementType=Ce,e.lanes=r,e.stateNode={isHidden:!1},e}function Rc(e,n,r){return e=Fn(6,e,null,n),e.lanes=r,e}function Tc(e,n,r){return n=Fn(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Ug(e,n,r,i,c){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wr(0),this.expirationTimes=wr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wr(0),this.identifierPrefix=i,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Ac(e,n,r,i,c,u,f,m,v){return e=new Ug(e,n,r,m,v),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Fn(3,null,null,n),e.current=u,u.stateNode=e,u.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gl(u),e}function Vg(e,n,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ie,key:i==null?null:""+i,children:e,containerInfo:n,implementation:r}}function up(e){if(!e)return Br;e=e._reactInternals;e:{if(Vt(e)!==e||e.tag!==1)throw Error(a(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(fn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(a(171))}if(e.tag===1){var r=e.type;if(fn(r))return Ld(e,r,n)}return n}function dp(e,n,r,i,c,u,f,m,v){return e=Ac(r,i,!0,e,c,u,f,m,v),e.context=up(null),r=e.current,i=on(),c=Yr(r),u=_r(i,c),u.callback=n??null,Vr(r,u,c),e.current.lanes=c,ur(e,c,i),mn(e,i),e}function Sa(e,n,r,i){var c=n.current,u=on(),f=Yr(c);return r=up(r),n.context===null?n.context=r:n.pendingContext=r,n=_r(u,f),n.payload={element:e},i=i===void 0?null:i,i!==null&&(n.callback=i),e=Vr(c,n,f),e!==null&&(Jn(e,c,f,u),Zi(e,c,f)),f}function ka(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function fp(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function Mc(e,n){fp(e,n),(e=e.alternate)&&fp(e,n)}function Wg(){return null}var pp=typeof reportError=="function"?reportError:function(e){console.error(e)};function zc(e){this._internalRoot=e}ja.prototype.render=zc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));Sa(e,n,null,null)},ja.prototype.unmount=zc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;go(function(){Sa(null,e,null,null)}),n[kr]=null}};function ja(e){this._internalRoot=e}ja.prototype.unstable_scheduleHydration=function(e){if(e){var n=Es();e={blockedOn:null,target:e,priority:n};for(var r=0;r<Lt.length&&n!==0&&n<Lt[r].priority;r++);Lt.splice(r,0,e),r===0&&To(e)}};function Pc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ea(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function hp(){}function Gg(e,n,r,i,c){if(c){if(typeof i=="function"){var u=i;i=function(){var T=ka(f);u.call(T)}}var f=dp(n,i,e,0,null,!1,!1,"",hp);return e._reactRootContainer=f,e[kr]=f.current,Ls(e.nodeType===8?e.parentNode:e),go(),f}for(;c=e.lastChild;)e.removeChild(c);if(typeof i=="function"){var m=i;i=function(){var T=ka(v);m.call(T)}}var v=Ac(e,0,!1,null,null,!1,!1,"",hp);return e._reactRootContainer=v,e[kr]=v.current,Ls(e.nodeType===8?e.parentNode:e),go(function(){Sa(n,v,r,i)}),v}function Ca(e,n,r,i,c){var u=r._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var m=c;c=function(){var v=ka(f);m.call(v)}}Sa(n,f,e,c)}else f=Gg(r,n,e,c,i);return ka(f)}ks=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=cr(n.pendingLanes);r!==0&&(io(n,r|1),mn(n,nt()),(qe&6)===0&&(Zo=nt()+500,Hr()))}break;case 13:go(function(){var i=Nr(e,1);if(i!==null){var c=on();Jn(i,e,1,c)}}),Mc(e,1)}},Ro=function(e){if(e.tag===13){var n=Nr(e,134217728);if(n!==null){var r=on();Jn(n,e,134217728,r)}Mc(e,134217728)}},js=function(e){if(e.tag===13){var n=Yr(e),r=Nr(e,n);if(r!==null){var i=on();Jn(r,e,n,i)}Mc(e,n)}},Es=function(){return Ge},Cs=function(e,n){var r=Ge;try{return Ge=e,n()}finally{Ge=r}},V=function(e,n,r){switch(n){case"input":if(ln(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var i=r[n];if(i!==e&&i.form===e.form){var c=Ui(i);if(!c)throw Error(a(90));St(i),ln(i,c)}}}break;case"textarea":cn(e,r);break;case"select":n=r.value,n!=null&&kt(e,!!r.multiple,n,!1)}},xr=Nc,Rn=go;var qg={usingClientEntryPoint:!1,Events:[Ds,Do,Ui,Co,or,Nc]},ei={findFiberByHostInstance:ao,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Yg={bundleType:ei.bundleType,version:ei.version,rendererPackageName:ei.rendererPackageName,rendererConfig:ei.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:re.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Wn(e),e===null?null:e.stateNode},findFiberByHostInstance:ei.findFiberByHostInstance||Wg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Na=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Na.isDisabled&&Na.supportsFiber)try{zt=Na.inject(Yg),yt=Na}catch{}}return gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qg,gn.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pc(n))throw Error(a(200));return Vg(e,n,null,r)},gn.createRoot=function(e,n){if(!Pc(e))throw Error(a(299));var r=!1,i="",c=pp;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Ac(e,1,!1,null,null,r,!1,i,c),e[kr]=n.current,Ls(e.nodeType===8?e.parentNode:e),new zc(n)},gn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=Wn(n),e=e===null?null:e.stateNode,e},gn.flushSync=function(e){return go(e)},gn.hydrate=function(e,n,r){if(!Ea(n))throw Error(a(200));return Ca(null,e,n,!0,r)},gn.hydrateRoot=function(e,n,r){if(!Pc(e))throw Error(a(405));var i=r!=null&&r.hydratedSources||null,c=!1,u="",f=pp;if(r!=null&&(r.unstable_strictMode===!0&&(c=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),n=dp(n,null,e,1,r??null,c,!1,u,f),e[kr]=n.current,Ls(e),i)for(e=0;e<i.length;e++)r=i[e],c=r._getVersion,c=c(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,c]:n.mutableSourceEagerHydrationData.push(r,c);return new ja(n)},gn.render=function(e,n,r){if(!Ea(n))throw Error(a(200));return Ca(null,e,n,!1,r)},gn.unmountComponentAtNode=function(e){if(!Ea(e))throw Error(a(40));return e._reactRootContainer?(go(function(){Ca(null,null,e,!1,function(){e._reactRootContainer=null,e[kr]=null})}),!0):!1},gn.unstable_batchedUpdates=Nc,gn.unstable_renderSubtreeIntoContainer=function(e,n,r,i){if(!Ea(r))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return Ca(e,n,r,!1,i)},gn.version="18.3.1-next-f1338f8080-20240426",gn}var Sp;function r0(){if(Sp)return Fc.exports;Sp=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(o){console.error(o)}}return t(),Fc.exports=n0(),Fc.exports}var kp;function o0(){if(kp)return _a;kp=1;var t=r0();return _a.createRoot=t.createRoot,_a.hydrateRoot=t.hydrateRoot,_a}var s0=o0();const i0="modulepreload",a0=function(t){return"/"+t},jp={},Eo=function(o,a,l){let d=Promise.resolve();if(a&&a.length>0){let h=function(P){return Promise.all(P.map(z=>Promise.resolve(z).then(L=>({status:"fulfilled",value:L}),L=>({status:"rejected",reason:L}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),y=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=h(a.map(P=>{if(P=a0(P),P in jp)return;jp[P]=!0;const z=P.endsWith(".css"),L=z?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${P}"]${L}`))return;const F=document.createElement("link");if(F.rel=z?"stylesheet":i0,z||(F.as="script"),F.crossOrigin="",F.href=P,y&&F.setAttribute("nonce",y),document.head.appendChild(F),z)return new Promise((te,ne)=>{F.addEventListener("load",te),F.addEventListener("error",()=>ne(new Error(`Unable to preload CSS for ${P}`)))})}))}function p(h){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=h,window.dispatchEvent(g),!g.defaultPrevented)throw h}return d.then(h=>{for(const g of h||[])g.status==="rejected"&&p(g.reason);return o().catch(p)})};var lt="-ms-",wi="-moz-",Qe="-webkit-",bh="comm",nl="rule",Pu="decl",l0="@import",c0="@namespace",vh="@keyframes",u0="@layer",wh=Math.abs,Lu=String.fromCharCode,hu=Object.assign;function d0(t,o){return Mt(t,0)^45?(((o<<2^Mt(t,0))<<2^Mt(t,1))<<2^Mt(t,2))<<2^Mt(t,3):0}function Sh(t){return t.trim()}function Rr(t,o){return(t=o.exec(t))?t[0]:t}function Fe(t,o,a){return t.replace(o,a)}function Da(t,o,a){return t.indexOf(o,a)}function Mt(t,o){return t.charCodeAt(o)|0}function jo(t,o,a){return t.slice(o,a)}function er(t){return t.length}function kh(t){return t.length}function pi(t,o){return o.push(t),t}function f0(t,o){return t.map(o).join("")}function Ep(t,o){return t.filter(function(a){return!Rr(a,o)})}var rl=1,gs=1,jh=0,Bn=0,Ct=0,bs="";function ol(t,o,a,l,d,p,h,g){return{value:t,root:o,parent:a,type:l,props:d,children:p,line:rl,column:gs,length:h,return:"",siblings:g}}function eo(t,o){return hu(ol("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},o)}function ts(t){for(;t.root;)t=eo(t.root,{children:[t]});pi(t,t.siblings)}function p0(){return Ct}function h0(){return Ct=Bn>0?Mt(bs,--Bn):0,gs--,Ct===10&&(gs=1,rl--),Ct}function rr(){return Ct=Bn<jh?Mt(bs,Bn++):0,gs++,Ct===10&&(gs=1,rl++),Ct}function to(){return Mt(bs,Bn)}function Ba(){return Bn}function sl(t,o){return jo(bs,t,o)}function ki(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function m0(t){return rl=gs=1,jh=er(bs=t),Bn=0,[]}function g0(t){return bs="",t}function Hc(t){return Sh(sl(Bn-1,mu(t===91?t+2:t===40?t+1:t)))}function x0(t){for(;(Ct=to())&&Ct<33;)rr();return ki(t)>2||ki(Ct)>3?"":" "}function y0(t,o){for(;--o&&rr()&&!(Ct<48||Ct>102||Ct>57&&Ct<65||Ct>70&&Ct<97););return sl(t,Ba()+(o<6&&to()==32&&rr()==32))}function mu(t){for(;rr();)switch(Ct){case t:return Bn;case 34:case 39:t!==34&&t!==39&&mu(Ct);break;case 40:t===41&&mu(t);break;case 92:rr();break}return Bn}function b0(t,o){for(;rr()&&t+Ct!==57;)if(t+Ct===84&&to()===47)break;return"/*"+sl(o,Bn-1)+"*"+Lu(t===47?t:rr())}function v0(t){for(;!ki(to());)rr();return sl(t,Bn)}function w0(t){return g0(Ha("",null,null,null,[""],t=m0(t),0,[0],t))}function Ha(t,o,a,l,d,p,h,g,y){for(var P=0,z=0,L=h,F=0,te=0,ne=0,Q=1,O=1,W=1,j=0,$="",re=d,H=p,ie=l,U=$;O;)switch(ne=j,j=rr()){case 40:if(ne!=108&&Mt(U,L-1)==58){Da(U+=Fe(Hc(j),"&","&\f"),"&\f",wh(P?g[P-1]:0))!=-1&&(W=-1);break}case 34:case 39:case 91:U+=Hc(j);break;case 9:case 10:case 13:case 32:U+=x0(ne);break;case 92:U+=y0(Ba()-1,7);continue;case 47:switch(to()){case 42:case 47:pi(S0(b0(rr(),Ba()),o,a,y),y),(ki(ne||1)==5||ki(to()||1)==5)&&er(U)&&jo(U,-1,void 0)!==" "&&(U+=" ");break;default:U+="/"}break;case 123*Q:g[P++]=er(U)*W;case 125*Q:case 59:case 0:switch(j){case 0:case 125:O=0;case 59+z:W==-1&&(U=Fe(U,/\f/g,"")),te>0&&(er(U)-L||Q===0&&ne===47)&&pi(te>32?Np(U+";",l,a,L-1,y):Np(Fe(U," ","")+";",l,a,L-2,y),y);break;case 59:U+=";";default:if(pi(ie=Cp(U,o,a,P,z,d,g,$,re=[],H=[],L,p),p),j===123)if(z===0)Ha(U,o,ie,ie,re,p,L,g,H);else{switch(F){case 99:if(Mt(U,3)===110)break;case 108:if(Mt(U,2)===97)break;default:z=0;case 100:case 109:case 115:}z?Ha(t,ie,ie,l&&pi(Cp(t,ie,ie,0,0,d,g,$,d,re=[],L,H),H),d,H,L,g,l?re:H):Ha(U,ie,ie,ie,[""],H,0,g,H)}}P=z=te=0,Q=W=1,$=U="",L=h;break;case 58:L=1+er(U),te=ne;default:if(Q<1){if(j==123)--Q;else if(j==125&&Q++==0&&h0()==125)continue}switch(U+=Lu(j),j*Q){case 38:W=z>0?1:(U+="\f",-1);break;case 44:g[P++]=(er(U)-1)*W,W=1;break;case 64:to()===45&&(U+=Hc(rr())),F=to(),z=L=er($=U+=v0(Ba())),j++;break;case 45:ne===45&&er(U)==2&&(Q=0)}}return p}function Cp(t,o,a,l,d,p,h,g,y,P,z,L){for(var F=d-1,te=d===0?p:[""],ne=kh(te),Q=0,O=0,W=0;Q<l;++Q)for(var j=0,$=jo(t,F+1,F=wh(O=h[Q])),re=t;j<ne;++j)(re=Sh(O>0?te[j]+" "+$:Fe($,/&\f/g,te[j])))&&(y[W++]=re);return ol(t,o,a,d===0?nl:g,y,P,z,L)}function S0(t,o,a,l){return ol(t,o,a,bh,Lu(p0()),jo(t,2,-2),0,l)}function Np(t,o,a,l,d){return ol(t,o,a,Pu,jo(t,0,l),jo(t,l+1,-1),l,d)}function Eh(t,o,a){switch(d0(t,o)){case 5103:return Qe+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Qe+t+t;case 4855:return Qe+t.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+t;case 4789:return wi+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Qe+t+wi+t+lt+t+t;case 5936:switch(Mt(t,o+11)){case 114:return Qe+t+lt+Fe(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Qe+t+lt+Fe(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Qe+t+lt+Fe(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Qe+t+lt+t+t;case 6165:return Qe+t+lt+"flex-"+t+t;case 5187:return Qe+t+Fe(t,/(\w+).+(:[^]+)/,Qe+"box-$1$2"+lt+"flex-$1$2")+t;case 5443:return Qe+t+lt+"flex-item-"+Fe(t,/flex-|-self/g,"")+(Rr(t,/flex-|baseline/)?"":lt+"grid-row-"+Fe(t,/flex-|-self/g,""))+t;case 4675:return Qe+t+lt+"flex-line-pack"+Fe(t,/align-content|flex-|-self/g,"")+t;case 5548:return Qe+t+lt+Fe(t,"shrink","negative")+t;case 5292:return Qe+t+lt+Fe(t,"basis","preferred-size")+t;case 6060:return Qe+"box-"+Fe(t,"-grow","")+Qe+t+lt+Fe(t,"grow","positive")+t;case 4554:return Qe+Fe(t,/([^-])(transform)/g,"$1"+Qe+"$2")+t;case 6187:return Fe(Fe(Fe(t,/(zoom-|grab)/,Qe+"$1"),/(image-set)/,Qe+"$1"),t,"")+t;case 5495:case 3959:return Fe(t,/(image-set\([^]*)/,Qe+"$1$`$1");case 4968:return Fe(Fe(t,/(.+:)(flex-)?(.*)/,Qe+"box-pack:$3"+lt+"flex-pack:$3"),/space-between/,"justify")+Qe+t+t;case 4200:if(!Rr(t,/flex-|baseline/))return lt+"grid-column-align"+jo(t,o)+t;break;case 2592:case 3360:return lt+Fe(t,"template-","")+t;case 4384:case 3616:return a&&a.some(function(l,d){return o=d,Rr(l.props,/grid-\w+-end/)})?~Da(t+(a=a[o].value),"span",0)?t:lt+Fe(t,"-start","")+t+lt+"grid-row-span:"+(~Da(a,"span",0)?Rr(a,/\d+/):+Rr(a,/\d+/)-+Rr(t,/\d+/))+";":lt+Fe(t,"-start","")+t;case 4896:case 4128:return a&&a.some(function(l){return Rr(l.props,/grid-\w+-start/)})?t:lt+Fe(Fe(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Fe(t,/(.+)-inline(.+)/,Qe+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(er(t)-1-o>6)switch(Mt(t,o+1)){case 109:if(Mt(t,o+4)!==45)break;case 102:return Fe(t,/(.+:)(.+)-([^]+)/,"$1"+Qe+"$2-$3$1"+wi+(Mt(t,o+3)==108?"$3":"$2-$3"))+t;case 115:return~Da(t,"stretch",0)?Eh(Fe(t,"stretch","fill-available"),o,a)+t:t}break;case 5152:case 5920:return Fe(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,h,g,y,P){return lt+d+":"+p+P+(h?lt+d+"-span:"+(g?y:+y-+p)+P:"")+t});case 4949:if(Mt(t,o+6)===121)return Fe(t,":",":"+Qe)+t;break;case 6444:switch(Mt(t,Mt(t,14)===45?18:11)){case 120:return Fe(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Qe+(Mt(t,14)===45?"inline-":"")+"box$3$1"+Qe+"$2$3$1"+lt+"$2box$3")+t;case 100:return Fe(t,":",":"+lt)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Fe(t,"scroll-","scroll-snap-")+t}return t}function Za(t,o){for(var a="",l=0;l<t.length;l++)a+=o(t[l],l,t,o)||"";return a}function k0(t,o,a,l){switch(t.type){case u0:if(t.children.length)break;case l0:case c0:case Pu:return t.return=t.return||t.value;case bh:return"";case vh:return t.return=t.value+"{"+Za(t.children,l)+"}";case nl:if(!er(t.value=t.props.join(",")))return""}return er(a=Za(t.children,l))?t.return=t.value+"{"+a+"}":""}function j0(t){var o=kh(t);return function(a,l,d,p){for(var h="",g=0;g<o;g++)h+=t[g](a,l,d,p)||"";return h}}function E0(t){return function(o){o.root||(o=o.return)&&t(o)}}function C0(t,o,a,l){if(t.length>-1&&!t.return)switch(t.type){case Pu:t.return=Eh(t.value,t.length,a);return;case vh:return Za([eo(t,{value:Fe(t.value,"@","@"+Qe)})],l);case nl:if(t.length)return f0(a=t.props,function(d){switch(Rr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":ts(eo(t,{props:[Fe(d,/:(read-\w+)/,":"+wi+"$1")]})),ts(eo(t,{props:[d]})),hu(t,{props:Ep(a,l)});break;case"::placeholder":ts(eo(t,{props:[Fe(d,/:(plac\w+)/,":"+Qe+"input-$1")]})),ts(eo(t,{props:[Fe(d,/:(plac\w+)/,":"+wi+"$1")]})),ts(eo(t,{props:[Fe(d,/:(plac\w+)/,lt+"input-$1")]})),ts(eo(t,{props:[d]})),hu(t,{props:Ep(a,l)});break}return""})}}var fs={};function Tr(t,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${t} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var Uc,Vc;const xs=typeof process<"u"&&fs!==void 0&&(fs.REACT_APP_SC_ATTR||fs.SC_ATTR)||"data-styled",Ch="active",Nh="data-styled-version",il="6.6.0",Ou=`/*!sc*/
`,Si=typeof window<"u"&&typeof document<"u";if(!Bt.createContext)throw Tr(19);function _p(t){if(typeof process<"u"&&fs!==void 0){const o=fs[t];if(o!==void 0&&o!=="")return o!=="false"}}const N0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Vc=(Uc=_p("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Uc!==void 0?Uc:_p("SC_DISABLE_SPEEDY"))!==null&&Vc!==void 0?Vc:typeof process<"u"&&fs!==void 0&&!1),_h="sc-keyframes-",_0={};let Ua=new Map,el=new Map,Va=1;const hi=t=>{if(Ua.has(t))return Ua.get(t);for(;el.has(Va);)Va++;const o=Va++;return Ua.set(t,o),el.set(o,t),o},I0=t=>el.get(t),$0=(t,o)=>{Va=o+1,Ua.set(t,o),el.set(o,t)},Fu=Object.freeze([]),ys=Object.freeze({});function Ih(t,o,a=ys){return t.theme!==a.theme&&t.theme||o||a.theme}const R0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,T0=/(^-|-$)/g;function $h(t){return t.replace(R0,"-").replace(T0,"")}const A0=/(a)(d)/gi,Ip=t=>String.fromCharCode(t+(t>25?39:97));function Du(t){let o,a="";for(o=Math.abs(t);o>52;o=o/52|0)a=Ip(o%52)+a;return(Ip(o%52)+a).replace(A0,"$1-$2")}const gu=5381,So=(t,o)=>{let a=o.length;for(;a;)t=33*t^o.charCodeAt(--a);return t},Rh=t=>So(gu,t);function Bu(t){return Du(Rh(t)>>>0)}function M0(t){return t.displayName||t.name||"Component"}function xu(t){return typeof t=="string"&&!0}function z0(t){return xu(t)?`styled.${t}`:`Styled(${M0(t)})`}const Th=Symbol.for("react.memo"),P0=Symbol.for("react.forward_ref"),L0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},O0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Ah={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},F0={[P0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Th]:Ah};function $p(t){return("type"in(o=t)&&o.type.$$typeof)===Th?Ah:"$$typeof"in t?F0[t.$$typeof]:L0;var o}const D0=Object.defineProperty,B0=Object.getOwnPropertyNames,H0=Object.getOwnPropertySymbols,U0=Object.getOwnPropertyDescriptor,V0=Object.getPrototypeOf,W0=Object.prototype;function Mh(t,o,a){if(typeof o!="string"){const l=V0(o);l&&l!==W0&&Mh(t,l,a);const d=B0(o).concat(H0(o)),p=$p(t),h=$p(o);for(let g=0;g<d.length;++g){const y=d[g];if(!(y in O0||a&&a[y]||h&&y in h||p&&y in p)){const P=U0(o,y);try{D0(t,y,P)}catch{}}}}return t}function vs(t){return typeof t=="function"}const G0=Symbol.for("react.forward_ref");function Hu(t){return t!=null&&(typeof t=="object"||typeof t=="function")&&t.$$typeof===G0&&"styledComponentId"in t}function mi(t,o){return t&&o?t+" "+o:t||o||""}function tl(t,o){return t.join("")}function ji(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function yu(t,o,a=!1){if(!a&&!ji(t)&&!Array.isArray(t))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)t[l]=yu(t[l],o[l]);else if(ji(o))for(const l in o)t[l]=yu(t[l],o[l]);return t}function Uu(t,o){Object.defineProperty(t,"toString",{value:o})}const q0=class{constructor(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t,this._cGroup=0,this._cIndex=0}indexOfGroup(t){if(t===this._cGroup)return this._cIndex;let o=this._cIndex;if(t>this._cGroup)for(let a=this._cGroup;a<t;a++)o+=this.groupSizes[a];else for(let a=this._cGroup-1;a>=t;a--)o-=this.groupSizes[a];return this._cGroup=t,this._cIndex=o,o}insertRules(t,o){if(t>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let h=p;for(;t>=h;)if(h<<=1,h<0)throw Tr(16,`${t}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let g=p;g<h;g++)this.groupSizes[g]=0}let a=this.indexOfGroup(t+1),l=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(a,o[d])&&(this.groupSizes[t]++,a++,l++);l>0&&this._cGroup>t&&(this._cIndex+=l)}clearGroup(t){if(t<this.length){const o=this.groupSizes[t],a=this.indexOfGroup(t),l=a+o;this.groupSizes[t]=0;for(let d=a;d<l;d++)this.tag.deleteRule(a);o>0&&this._cGroup>t&&(this._cIndex-=o)}}getGroup(t){let o="";if(t>=this.length||this.groupSizes[t]===0)return o;const a=this.groupSizes[t],l=this.indexOfGroup(t),d=l+a;for(let p=l;p<d;p++)o+=this.tag.getRule(p)+Ou;return o}},Y0=`style[${xs}][${Nh}="${il}"]`,K0=new RegExp(`^${xs}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Rp=t=>typeof ShadowRoot<"u"&&t instanceof ShadowRoot||"host"in t&&t.nodeType===11,bu=t=>{if(!t)return document;if(Rp(t))return t;if("getRootNode"in t){const o=t.getRootNode();if(Rp(o))return o}return document},Q0=(t,o,a)=>{const l=a.split(",");let d;for(let p=0,h=l.length;p<h;p++)(d=l[p])&&t.registerName(o,d)},X0=(t,o)=>{var a;const l=((a=o.textContent)!==null&&a!==void 0?a:"").split(Ou),d=[];for(let p=0,h=l.length;p<h;p++){const g=l[p].trim();if(!g)continue;const y=g.match(K0);if(y){const P=0|parseInt(y[1],10),z=y[2];P!==0&&($0(z,P),Q0(t,z,y[3]),t.getTag().insertRules(P,d)),d.length=0}else d.push(g)}},Wc=t=>{const a=bu(t.options.target).querySelectorAll(Y0);for(let l=0,d=a.length;l<d;l++){const p=a[l];p&&p.getAttribute(xs)!==Ch&&(X0(t,p),p.parentNode&&p.parentNode.removeChild(p))}};let ni=!1;function J0(){if(ni!==!1)return ni;if(typeof document<"u"){const t=document.head.querySelector('meta[property="csp-nonce"]');if(t)return ni=t.nonce||t.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return ni=o.getAttribute("content")||void 0}return ni=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const zh=(t,o)=>{if(typeof document>"u")throw Tr(20);const a=document.head,l=t||a,d=document.createElement("style"),p=(y=>{const P=Array.from(y.querySelectorAll(`style[${xs}]`));return P[P.length-1]})(l),h=p!==void 0?p.nextSibling:null;d.setAttribute(xs,Ch),d.setAttribute(Nh,il);const g=o||J0();return g&&d.setAttribute("nonce",g),l.insertBefore(d,h),d},Z0=class{constructor(t,o){this.element=zh(t,o),this.element.appendChild(document.createTextNode("")),this.sheet=(a=>{var l;if(a.sheet)return a.sheet;const d=(l=a.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,h=d.length;p<h;p++){const g=d[p];if(g.ownerNode===a)return g}throw Tr(17)})(this.element),this.length=0}insertRule(t,o){try{return this.sheet.insertRule(o,t),this.length++,!0}catch{return!1}}deleteRule(t){this.sheet.deleteRule(t),this.length--}getRule(t){const o=this.sheet.cssRules[t];return o&&o.cssText?o.cssText:""}},ex=class{constructor(t,o){this.element=zh(t,o),this.nodes=this.element.childNodes,this.length=0}insertRule(t,o){if(t<=this.length&&t>=0){const a=document.createTextNode(o);return this.element.insertBefore(a,this.nodes[t]||null),this.length++,!0}return!1}deleteRule(t){this.element.removeChild(this.nodes[t]),this.length--}getRule(t){return t<this.length?this.nodes[t].textContent:""}};let Tp=Si;const tx={isServer:!Si,useCSSOMInjection:!N0};class Ni{static registerId(o){return hi(o)}constructor(o=ys,a={},l){this.options=Object.assign(Object.assign({},tx),o),this.gs=a,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&Si&&Tp&&(Tp=!1,Wc(this)),Uu(this,()=>(d=>{const p=d.getTag(),{length:h}=p;let g="";for(let y=0;y<h;y++){const P=I0(y);if(P===void 0)continue;const z=d.names.get(P);if(z===void 0||!z.size)continue;const L=p.getGroup(y);if(L.length===0)continue;const F=xs+".g"+y+'[id="'+P+'"]';let te="";for(const ne of z)ne.length>0&&(te+=ne+",");g+=L+F+'{content:"'+te+'"}'+Ou}return g})(this))}rehydrate(){!this.server&&Si&&Wc(this)}reconstructWithOptions(o,a=!0){const l=new Ni(Object.assign(Object.assign({},this.options),o),this.gs,a&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Si&&o.target!==this.options.target&&bu(this.options.target)!==bu(o.target)&&Wc(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:a,target:l,nonce:d})=>a?new Z0(l,d):new ex(l,d))(this.options),new q0(o)));var o}hasNameForId(o,a){var l,d;return(d=(l=this.names.get(o))===null||l===void 0?void 0:l.has(a))!==null&&d!==void 0&&d}registerName(o,a){hi(o),o.startsWith(_h)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(a):this.names.set(o,new Set([a]))}insertRules(o,a,l){this.registerName(o,a),this.getTag().insertRules(hi(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(hi(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const Ph=new WeakSet,nx={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function rx(t,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||t in nx||t.startsWith("--")?String(o).trim():o+"px"}const wo=47;function Ap(t){if(t.charCodeAt(0)===45&&t.charCodeAt(1)===45)return t;let o="";for(let a=0;a<t.length;a++){const l=t.charCodeAt(a);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):t[a]}return o.startsWith("ms-")?"-"+o:o}const Lh=Symbol.for("sc-keyframes");function ox(t){return typeof t=="object"&&t!==null&&Lh in t}function Oh(t){return vs(t)&&!(t.prototype&&t.prototype.isReactComponent)}const Fh=t=>t==null||t===!1||t==="",sx=Symbol.for("react.client.reference");function Mp(t){return t.$$typeof===sx}function Dh(t,o){for(const a in t){const l=t[a];t.hasOwnProperty(a)&&!Fh(l)&&(Array.isArray(l)&&Ph.has(l)||vs(l)?o.push(Ap(a)+":",l,";"):ji(l)?(o.push(a+" {"),Dh(l,o),o.push("}")):o.push(Ap(a)+": "+rx(a,l)+";"))}}function no(t,o,a,l,d=[]){if(Fh(t))return d;const p=typeof t;if(p==="string")return d.push(t),d;if(p==="function"){if(Mp(t))return d;if(Oh(t)&&o){const h=t(o);return no(h,o,a,l,d)}return d.push(t),d}if(Array.isArray(t)){for(let h=0;h<t.length;h++)no(t[h],o,a,l,d);return d}return Hu(t)?(d.push(`.${t.styledComponentId}`),d):ox(t)?(a?(t.inject(a,l),d.push(t.getName(l))):d.push(t),d):Mp(t)?d:ji(t)?t.toString!==Object.prototype.toString?(d.push(t.toString()),d):(Dh(t,d),d):(d.push(t.toString()),d)}const ix=Rh(il);class ax{constructor(o,a,l){this.rules=o,this.componentId=a,this.baseHash=So(ix,a),this.baseStyle=l,Ni.registerId(a)}generateAndInjectStyles(o,a,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,a,l):"";{let p="";for(let h=0;h<this.rules.length;h++){const g=this.rules[h];if(typeof g=="string")p+=g;else if(g)if(Oh(g)){const y=g(o);typeof y=="string"?p+=y:y!=null&&y!==!1&&(p+=tl(no(y,o,a,l)))}else p+=tl(no(g,o,a,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+p:p;let g=this.dynamicNameCache.get(h);if(!g){if(g=Du(So(So(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const y=this.dynamicNameCache.keys().next().value;y!==void 0&&this.dynamicNameCache.delete(y)}this.dynamicNameCache.set(h,g)}if(!a.hasNameForId(this.componentId,g)){const y=l(p,"."+g,void 0,this.componentId);a.insertRules(this.componentId,g,y)}d=mi(d,g)}}return d}}const lx=/&/g;function Bh(t,o){let a=0;for(;--o>=0&&t.charCodeAt(o)===92;)a++;return!(1&~a)}function Gc(t){const o=t.length;let a="",l=0,d=0,p=0,h=!1,g=!1;for(let y=0;y<o;y++){const P=t.charCodeAt(y);if(p!==0||h||P!==wo||t.charCodeAt(y+1)!==42)if(h)P===42&&t.charCodeAt(y+1)===wo&&(h=!1,y++);else if(P!==34&&P!==39||Bh(t,y)){if(p===0)if(P===123)d++;else if(P===125){if(d--,d<0){g=!0;let z=y+1;for(;z<o;){const L=t.charCodeAt(z);if(L===59||L===10)break;z++}z<o&&t.charCodeAt(z)===59&&z++,d=0,y=z-1,l=z;continue}d===0&&(a+=t.substring(l,y+1),l=y+1)}else P===59&&d===0&&(a+=t.substring(l,y+1),l=y+1)}else p===0?p=P:p===P&&(p=0);else h=!0,y++}return g||d!==0||p!==0?(l<o&&d===0&&p===0&&(a+=t.substring(l)),a):t}function Hh(t,o){const a=o+" ",l=","+a;for(let d=0;d<t.length;d++){const p=t[d];if(p.type==="rule"){p.value=(a+p.value).replaceAll(",",l);const h=p.props,g=[];for(let y=0;y<h.length;y++)g[y]=a+h[y];p.props=g}Array.isArray(p.children)&&p.type!=="@keyframes"&&Hh(p.children,o)}return t}function cx({options:t=ys,plugins:o=Fu}=ys){let a,l,d;const p=(F,te,ne)=>ne.startsWith(l)&&ne.endsWith(l)&&ne.replaceAll(l,"").length>0?`.${a}`:F,h=o.slice();h.push(F=>{F.type===nl&&F.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),F.props[0]=F.props[0].replace(lx,l).replace(d,p))}),t.prefix&&h.push(C0),h.push(k0);let g=[];const y=j0(h.concat(E0(F=>g.push(F)))),P=(F,te="",ne="",Q="&")=>{a=Q,l=te,d=void 0;const O=(function(j){const $=j.indexOf("//")!==-1,re=j.indexOf("}")!==-1;if(!$&&!re)return j;if(!$)return Gc(j);const H=j.length;let ie="",U=0,pe=0,S=0,Se=0,Re=0,Ee=!1;for(;pe<H;){const ae=j.charCodeAt(pe);if(ae!==34&&ae!==39||Bh(j,pe))if(S===0)if(ae===wo&&pe+1<H&&j.charCodeAt(pe+1)===42){for(pe+=2;pe+1<H&&(j.charCodeAt(pe)!==42||j.charCodeAt(pe+1)!==wo);)pe++;pe+=2}else if(ae!==40)if(ae!==41)if(Se>0)pe++;else if(ae===42&&pe+1<H&&j.charCodeAt(pe+1)===wo)ie+=j.substring(U,pe),pe+=2,U=pe,Ee=!0;else if(ae===wo&&pe+1<H&&j.charCodeAt(pe+1)===wo){for(ie+=j.substring(U,pe);pe<H&&j.charCodeAt(pe)!==10;)pe++;U=pe,Ee=!0}else ae===123?Re++:ae===125&&Re--,pe++;else Se>0&&Se--,pe++;else Se++,pe++;else pe++;else S===0?S=ae:S===ae&&(S=0),pe++}return Ee?(U<H&&(ie+=j.substring(U)),Re===0?ie:Gc(ie)):Re===0?j:Gc(j)})(F);let W=w0(ne||te?ne+" "+te+" { "+O+" }":O);return t.namespace&&(W=Hh(W,t.namespace)),g=[],Za(W,y),g},z=t;let L=gu;for(let F=0;F<o.length;F++)o[F].name||Tr(15),L=So(L,o[F].name);return z!=null&&z.namespace&&(L=So(L,z.namespace)),z!=null&&z.prefix&&(L=So(L,"p")),P.hash=L!==gu?L.toString():"",P}const ux=new Ni,vu=cx(),Uh=Bt.createContext({shouldForwardProp:void 0,styleSheet:ux,stylis:vu,stylisPlugins:void 0});Uh.Consumer;function Vh(){return Bt.useContext(Uh)}const Ei=Bt.createContext(void 0);Ei.Consumer;function Wa(t){const o=Bt.useContext(Ei),a=Bt.useMemo(()=>(function(l,d){if(!l)throw Tr(14);if(vs(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw Tr(8);return d?Object.assign(Object.assign({},d),l):l})(t.theme,o),[t.theme,o]);return t.children?Bt.createElement(Ei.Provider,{value:a},t.children):null}const qc={};function dx(t,o){const a=typeof t!="string"?"sc":$h(t);qc[a]=(qc[a]||0)+1;const l=a+"-"+Bu(il+a+qc[a]);return o?o+"-"+l:l}function fx(t,o,a){const l=Hu(t),d=t,p=!xu(t),{attrs:h=Fu,componentId:g=dx(o.displayName,o.parentComponentId),displayName:y=z0(t)}=o,P=o.displayName&&o.componentId?$h(o.displayName)+"-"+o.componentId:o.componentId||g,z=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:L}=o;if(l&&d.shouldForwardProp){const Q=d.shouldForwardProp;if(o.shouldForwardProp){const O=o.shouldForwardProp;L=(W,j)=>Q(W,j)&&O(W,j)}else L=Q}const F=new ax(a,P,l?d.componentStyle:void 0);function te(Q,O){return(function(W,j,$){const{attrs:re,componentStyle:H,defaultProps:ie,foldedComponentIds:U,styledComponentId:pe,target:S}=W,Se=Bt.useContext(Ei),Re=Vh(),Ee=W.shouldForwardProp||Re.shouldForwardProp,ae=Ih(j,Se,ie)||ys,[Pe,Te]=(function(b,M,me){const se=Object.assign(Object.assign({},M),{className:void 0,theme:me});let ge=null;const ue=b.length>1;for(let Z=0;Z<b.length;Z++){const fe=b[Z],Ne=vs(fe)?fe(ue?Object.assign({},se):se):fe;for(const Oe in Ne)Oe==="className"?se.className=mi(se.className,Ne[Oe]):Oe==="style"?se.style=Object.assign(Object.assign({},se.style),Ne[Oe]):Ne[Oe]===void 0?Oe in se&&(se[Oe]!==void 0&&(ge||(ge=[])).push(Oe),se[Oe]=void 0):se[Oe]=Ne[Oe]}return"className"in M&&typeof M.className=="string"&&(se.className=mi(se.className,M.className)),[se,ge]})(re,j,ae),He=H.generateAndInjectStyles(Pe,Re.styleSheet,Re.stylis),Ce=Pe.as||S,C=xu(Ce),R=(function(b,M,me,se,ge,ue){const Z={};for(const fe in b)fe[0]==="$"||fe==="as"||fe==="theme"&&b.theme===me||(fe==="forwardedAs"?b.forwardedAs!==void 0&&(Z.as=b.forwardedAs):b[fe]===void 0?fe==="className"||ge||ue!==null&&ue.indexOf(fe)!==-1||se&&!se(fe,M)||(Z[fe]=void 0):se&&!se(fe,M)||(Z[fe]=b[fe]));return Z})(Pe,Ce,ae,Ee,C,Te);let G=mi(U,pe);return He&&(G+=" "+He),Pe.className&&(G+=" "+Pe.className),R[C&&Ce.includes("-")?"class":"className"]=G,$&&(R.ref=$),k.createElement(Ce,R)})(ne,Q,O)}te.displayName=y;let ne=Bt.forwardRef(te);return ne.attrs=z,ne.componentStyle=F,ne.displayName=y,ne.shouldForwardProp=L,ne.foldedComponentIds=l?mi(d.foldedComponentIds,d.styledComponentId):"",ne.styledComponentId=P,ne.target=l?d.target:t,Object.defineProperty(ne,"defaultProps",{get(){return this._foldedDefaultProps},set(Q){this._foldedDefaultProps=l?(function(O,...W){for(const j of W)yu(O,j,!0);return O})({},d.defaultProps,Q):Q}}),Uu(ne,()=>`.${ne.styledComponentId}`),p&&Mh(ne,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),ne}var px=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function zp(t,o){const a=[t[0]];for(let l=0,d=o.length;l<d;l+=1)a.push(o[l],t[l+1]);return a}const Pp=t=>(Ph.add(t),t);function Vu(t,...o){if(vs(t)||ji(t))return Pp(no(zp(Fu,[t,...o])));const a=t;return o.length===0&&a.length===1&&typeof a[0]=="string"?no(a):Pp(no(zp(a,o)))}function wu(t,o,a=ys){if(!o)throw Tr(1,o);const l=(d,...p)=>t(o,a,Vu(d,...p));return l.attrs=d=>wu(t,o,Object.assign(Object.assign({},a),{attrs:Array.prototype.concat(a.attrs,d).filter(Boolean)})),l.withConfig=d=>wu(t,o,Object.assign(Object.assign({},a),d)),l}const Wh=t=>wu(fx,t),_=Wh;px.forEach(t=>{_[t]=Wh(t)});class hx{constructor(o,a){this.instanceRules=new Map,this.rules=o,this.componentId=a,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(vs(p)&&!Hu(p))return!1}return!0})(o),Ni.registerId(this.componentId)}removeStyles(o,a){this.instanceRules.delete(o),this.rebuildGroup(a)}renderStyles(o,a,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,a,l,d);else{const g=this.computeRules(o,a,l,d);l.insertRules(p,g.name,g.rules)}return}const h=this.instanceRules.get(o);if(this.computeRules(o,a,l,d),!l.server&&h){const g=h.rules,y=this.instanceRules.get(o).rules;if(g.length===y.length){let P=!0;for(let z=0;z<g.length;z++)if(g[z]!==y[z]){P=!1;break}if(P)return}}this.rebuildGroup(l)}computeRules(o,a,l,d){const p=tl(no(this.rules,a,l,d)),h={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,h),h}rebuildGroup(o){const a=this.componentId;o.clearRules(a);for(const l of this.instanceRules.values())o.insertRules(a,l.name,l.rules)}}function mx(t,...o){const a=Vu(t,...o),l=`sc-global-${Bu(JSON.stringify(a))}`,d=new hx(a,l),p=g=>{const y=Vh(),P=Bt.useContext(Ei);let z;{const L=Bt.useRef(null);L.current===null&&(L.current=y.styleSheet.allocateGSInstance(l)),z=L.current}y.styleSheet.server&&h(z,g,y.styleSheet,P,y.stylis);{const L=d.isStatic?[z,y.styleSheet,d]:[z,g,y.styleSheet,P,y.stylis,d],F=Bt.useRef(d);Bt.useLayoutEffect(()=>{y.styleSheet.server||(F.current!==d&&(y.styleSheet.clearRules(l),F.current=d),h(z,g,y.styleSheet,P,y.stylis))},L),Bt.useLayoutEffect(()=>()=>{y.styleSheet.server||d.removeStyles(z,y.styleSheet)},[z,y.styleSheet,d])}return y.styleSheet.server&&d.instanceRules.delete(z),null};function h(g,y,P,z,L){if(d.isStatic)d.renderStyles(g,_0,P,L);else{const F=Object.assign(Object.assign({},y),{theme:Ih(y,z,p.defaultProps)});d.renderStyles(g,F,P,L)}}return Bt.memo(p)}var Gh;class gx{constructor(o,a){this[Gh]=!0,this.inject=(l,d=vu)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const h=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,h)}},this.name=o,this.id=_h+o,this.rules=a,hi(this.id),Uu(this,()=>{throw Tr(12,String(this.name))})}getName(o=vu){return o.hash?this.name+Du(+o.hash>>>0):this.name}}function _i(t,...o){const a=tl(Vu(t,...o)),l=Bu(a);return new gx(l,a)}Gh=Lh;const le={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},xx={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Wu(t,o="2.3.0"){if(!t||typeof t!="string")return!1;const a=p=>{const h=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=a(t),d=a(o);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}function ce(t){if(!t||typeof t!="string")return t||"";if(!t.includes("Ã")&&!t.includes("Â"))return t;try{const o=new Uint8Array(t.length);for(let l=0;l<t.length;l++)o[l]=t.charCodeAt(l)&255;const a=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!a.includes("�"))return a}catch{}return t.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Ga=mx`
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
`,gr=Object.create(null);gr.open="0";gr.close="1";gr.ping="2";gr.pong="3";gr.message="4";gr.upgrade="5";gr.noop="6";const qa=Object.create(null);Object.keys(gr).forEach(t=>{qa[gr[t]]=t});const Su={type:"error",data:"parser error"},qh=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Yh=typeof ArrayBuffer=="function",Kh=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,Gu=({type:t,data:o},a,l)=>qh&&o instanceof Blob?a?l(o):Lp(o,l):Yh&&(o instanceof ArrayBuffer||Kh(o))?a?l(o):Lp(new Blob([o]),l):l(gr[t]+(o||"")),Lp=(t,o)=>{const a=new FileReader;return a.onload=function(){const l=a.result.split(",")[1];o("b"+(l||""))},a.readAsDataURL(t)};function Op(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let Yc;function yx(t,o){if(qh&&t.data instanceof Blob)return t.data.arrayBuffer().then(Op).then(o);if(Yh&&(t.data instanceof ArrayBuffer||Kh(t.data)))return o(Op(t.data));Gu(t,!1,a=>{Yc||(Yc=new TextEncoder),o(Yc.encode(a))})}const Fp="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",gi=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<Fp.length;t++)gi[Fp.charCodeAt(t)]=t;const bx=t=>{let o=t.length*.75,a=t.length,l,d=0,p,h,g,y;t[t.length-1]==="="&&(o--,t[t.length-2]==="="&&o--);const P=new ArrayBuffer(o),z=new Uint8Array(P);for(l=0;l<a;l+=4)p=gi[t.charCodeAt(l)],h=gi[t.charCodeAt(l+1)],g=gi[t.charCodeAt(l+2)],y=gi[t.charCodeAt(l+3)],z[d++]=p<<2|h>>4,z[d++]=(h&15)<<4|g>>2,z[d++]=(g&3)<<6|y&63;return P},vx=typeof ArrayBuffer=="function",qu=(t,o)=>{if(typeof t!="string")return{type:"message",data:Qh(t,o)};const a=t.charAt(0);return a==="b"?{type:"message",data:wx(t.substring(1),o)}:qa[a]?t.length>1?{type:qa[a],data:t.substring(1)}:{type:qa[a]}:Su},wx=(t,o)=>{if(vx){const a=bx(t);return Qh(a,o)}else return{base64:!0,data:t}},Qh=(t,o)=>{switch(o){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},Xh="",Sx=(t,o)=>{const a=t.length,l=new Array(a);let d=0;t.forEach((p,h)=>{Gu(p,!1,g=>{l[h]=g,++d===a&&o(l.join(Xh))})})},kx=(t,o)=>{const a=t.split(Xh),l=[];for(let d=0;d<a.length;d++){const p=qu(a[d],o);if(l.push(p),p.type==="error")break}return l};function jx(){return new TransformStream({transform(t,o){yx(t,a=>{const l=a.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}t.data&&typeof t.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(a)})}})}let Kc;function Ia(t){return t.reduce((o,a)=>o+a.length,0)}function $a(t,o){if(t[0].length===o)return t.shift();const a=new Uint8Array(o);let l=0;for(let d=0;d<o;d++)a[d]=t[0][l++],l===t[0].length&&(t.shift(),l=0);return t.length&&l<t[0].length&&(t[0]=t[0].slice(l)),a}function Ex(t,o){Kc||(Kc=new TextDecoder);const a=[];let l=0,d=-1,p=!1;return new TransformStream({transform(h,g){for(a.push(h);;){if(l===0){if(Ia(a)<1)break;const y=$a(a,1);p=(y[0]&128)===128,d=y[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(Ia(a)<2)break;const y=$a(a,2);d=new DataView(y.buffer,y.byteOffset,y.length).getUint16(0),l=3}else if(l===2){if(Ia(a)<8)break;const y=$a(a,8),P=new DataView(y.buffer,y.byteOffset,y.length),z=P.getUint32(0);if(z>Math.pow(2,21)-1){g.enqueue(Su);break}d=z*Math.pow(2,32)+P.getUint32(4),l=3}else{if(Ia(a)<d)break;const y=$a(a,d);g.enqueue(qu(p?y:Kc.decode(y),o)),l=0}if(d===0||d>t){g.enqueue(Su);break}}}})}const Jh=4;function Nt(t){if(t)return Cx(t)}function Cx(t){for(var o in Nt.prototype)t[o]=Nt.prototype[o];return t}Nt.prototype.on=Nt.prototype.addEventListener=function(t,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(o),this};Nt.prototype.once=function(t,o){function a(){this.off(t,a),o.apply(this,arguments)}return a.fn=o,this.on(t,a),this};Nt.prototype.off=Nt.prototype.removeListener=Nt.prototype.removeAllListeners=Nt.prototype.removeEventListener=function(t,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var a=this._callbacks["$"+t];if(!a)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var l,d=0;d<a.length;d++)if(l=a[d],l===o||l.fn===o){a.splice(d,1);break}return a.length===0&&delete this._callbacks["$"+t],this};Nt.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),a=this._callbacks["$"+t],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(a){a=a.slice(0);for(var l=0,d=a.length;l<d;++l)a[l].apply(this,o)}return this};Nt.prototype.emitReserved=Nt.prototype.emit;Nt.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};Nt.prototype.hasListeners=function(t){return!!this.listeners(t).length};const al=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,a)=>a(o,0),Dn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Nx="arraybuffer";function Zh(t,...o){return o.reduce((a,l)=>(t.hasOwnProperty(l)&&(a[l]=t[l]),a),{})}const _x=Dn.setTimeout,Ix=Dn.clearTimeout;function ll(t,o){o.useNativeTimers?(t.setTimeoutFn=_x.bind(Dn),t.clearTimeoutFn=Ix.bind(Dn)):(t.setTimeoutFn=Dn.setTimeout.bind(Dn),t.clearTimeoutFn=Dn.clearTimeout.bind(Dn))}const $x=1.33;function Rx(t){return typeof t=="string"?Tx(t):Math.ceil((t.byteLength||t.size)*$x)}function Tx(t){let o=0,a=0;for(let l=0,d=t.length;l<d;l++)o=t.charCodeAt(l),o<128?a+=1:o<2048?a+=2:o<55296||o>=57344?a+=3:(l++,a+=4);return a}function em(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Ax(t){let o="";for(let a in t)t.hasOwnProperty(a)&&(o.length&&(o+="&"),o+=encodeURIComponent(a)+"="+encodeURIComponent(t[a]));return o}function Mx(t){let o={},a=t.split("&");for(let l=0,d=a.length;l<d;l++){let p=a[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class zx extends Error{constructor(o,a,l){super(o),this.description=a,this.context=l,this.type="TransportError"}}class Yu extends Nt{constructor(o){super(),this.writable=!1,ll(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,a,l){return super.emitReserved("error",new zx(o,a,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const a=qu(o,this.socket.binaryType);this.onPacket(a)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,a={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(a)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const a=Ax(o);return a.length?"?"+a:""}}class Px extends Yu{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const a=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||a()})),this.writable||(l++,this.once("drain",function(){--l||a()}))}else a()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const a=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};kx(o,this.socket.binaryType).forEach(a),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,Sx(o,a=>{this.doWrite(a,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",a=this.query||{};return this.opts.timestampRequests!==!1&&(a[this.opts.timestampParam]=em()),!this.supportsBinary&&!a.sid&&(a.b64=1),this.createUri(o,a)}}let tm=!1;try{tm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Lx=tm;function Ox(){}class Fx extends Px{constructor(o){if(super(o),typeof location<"u"){const a=location.protocol==="https:";let l=location.port;l||(l=a?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,a){const l=this.request({method:"POST",data:o});l.on("success",a),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(a,l)=>{this.onError("xhr poll error",a,l)}),this.pollXhr=o}}class mr extends Nt{constructor(o,a,l){super(),this.createRequest=o,ll(this,l),this._opts=l,this._method=l.method||"GET",this._uri=a,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const a=Zh(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");a.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(a);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=mr.requestsCount++,mr.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ox,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete mr.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}mr.requestsCount=0;mr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Dp);else if(typeof addEventListener=="function"){const t="onpagehide"in Dn?"pagehide":"unload";addEventListener(t,Dp,!1)}}function Dp(){for(let t in mr.requests)mr.requests.hasOwnProperty(t)&&mr.requests[t].abort()}const Dx=(function(){const t=nm({xdomain:!1});return t&&t.responseType!==null})();class Bx extends Fx{constructor(o){super(o);const a=o&&o.forceBase64;this.supportsBinary=Dx&&!a}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new mr(nm,this.uri(),o)}}function nm(t){const o=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Lx))return new XMLHttpRequest}catch{}if(!o)try{return new Dn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const rm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Hx extends Yu{get name(){return"websocket"}doOpen(){const o=this.uri(),a=this.opts.protocols,l=rm?{}:Zh(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,a,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const l=o[a],d=a===o.length-1;Gu(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&al(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",a=this.query||{};return this.opts.timestampRequests&&(a[this.opts.timestampParam]=em()),this.supportsBinary||(a.b64=1),this.createUri(o,a)}}const Qc=Dn.WebSocket||Dn.MozWebSocket;class Ux extends Hx{createSocket(o,a,l){return rm?new Qc(o,a,l):a?new Qc(o,a):new Qc(o)}doWrite(o,a){this.ws.send(a)}}class Vx extends Yu{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const a=Ex(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(a).getReader(),d=jx();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:g,value:y})=>{g||(this.onPacket(y),p())}).catch(g=>{})};p();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const l=o[a],d=a===o.length-1;this._writer.write(l).then(()=>{d&&al(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Wx={websocket:Ux,webtransport:Vx,polling:Bx},Gx=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,qx=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function ku(t){if(t.length>8e3)throw"URI too long";const o=t,a=t.indexOf("["),l=t.indexOf("]");a!=-1&&l!=-1&&(t=t.substring(0,a)+t.substring(a,l).replace(/:/g,";")+t.substring(l,t.length));let d=Gx.exec(t||""),p={},h=14;for(;h--;)p[qx[h]]=d[h]||"";return a!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Yx(p,p.path),p.queryKey=Kx(p,p.query),p}function Yx(t,o){const a=/\/{2,9}/g,l=o.replace(a,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Kx(t,o){const a={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(a[d]=p)}),a}const ju=typeof addEventListener=="function"&&typeof removeEventListener=="function",Ya=[];ju&&addEventListener("offline",()=>{Ya.forEach(t=>t())},!1);let om=class cs extends Nt{constructor(o,a={}){var l,d;if(super(),this.binaryType=Nx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(a=o,o=null),o){const p=ku(o);a.hostname=p.host,a.secure=p.protocol==="https"||p.protocol==="wss",a.port=p.port,p.query&&(a.query=p.query)}else a.host&&(a.hostname=ku(a.host).host);if(ll(this,a),this.secure=a.secure!=null?a.secure:typeof location<"u"&&location.protocol==="https:",a.hostname&&!a.port&&(a.port=this.secure?"443":"80"),this.hostname=a.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=a.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),a.transportImplementations&&a.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");a.transportImplementations||!((l=a.transports)===null||l===void 0)&&l.length&&typeof a.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=a.transportImplementations)!==null&&d!==void 0?d:a.transports).forEach(p=>{const h=p.prototype.name;this.transports.push(h),this._transportsByName[h]=p})):(this.transports=a.transports?[...a.transports]:["polling","websocket","webtransport"],this._transportsByName=Wx),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},a),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Mx(this.opts.query)),ju&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Ya.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const a=Object.assign({},this.opts.query);a.EIO=Jh,a.transport=o,this.id&&(a.sid=this.id);const l=Object.assign({},this.opts,{query:a,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&cs.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const a=this.createTransport(o);a.open(),this.setTransport(a)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",a=>this._onClose("transport close",a))}_probe(o){let a=this.createTransport(o),l=!1;cs.priorWebsocketSuccess=!1;const d=()=>{l||(a.send([{type:"ping",data:"probe"}]),a.once("packet",L=>{if(!l)if(L.type==="pong"&&L.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",a),!a)return;cs.priorWebsocketSuccess=a.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(z(),this.setTransport(a),a.send([{type:"upgrade"}]),this.emitReserved("upgrade",a),a=null,this.upgrading=!1,this.flush())})}else{const F=new Error("probe error");F.transport=a.name,this.emitReserved("upgradeError",F)}}))};function p(){l||(l=!0,z(),a.close(),a=null)}const h=L=>{const F=new Error("probe error: "+L);F.transport=a.name,p(),this.emitReserved("upgradeError",F)};function g(){h("transport closed")}function y(){h("socket closed")}function P(L){a&&L.name!==a.name&&p()}const z=()=>{a.removeListener("open",d),a.removeListener("error",h),a.removeListener("close",g),this.off("close",y),this.off("upgrading",P)};a.once("open",d),a.once("error",h),a.once("close",g),this.once("close",y),this.once("upgrading",P),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||a.open()},200):a.open()}onOpen(){if(this.readyState="open",cs.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const a=new Error("server error");a.code=o.data,this._onError(a);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let a=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(a+=Rx(d)),l>0&&a>this._maxPayload)return this.writeBuffer.slice(0,l);a+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,al(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,a,l){return this._sendPacket("message",o,a,l),this}send(o,a,l){return this._sendPacket("message",o,a,l),this}_sendPacket(o,a,l,d){if(typeof a=="function"&&(d=a,a=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:a,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},a=()=>{this.off("upgrade",a),this.off("upgradeError",a),o()},l=()=>{this.once("upgrade",a),this.once("upgradeError",a)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(cs.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,a){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),ju&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Ya.indexOf(this._offlineEventListener);l!==-1&&Ya.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,a),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const a=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&a.push(o[l]);return a}};om.protocol=Jh;function Qx(t,o="",a){let l=t;a=a||typeof location<"u"&&location,t==null&&(t=a.protocol+"//"+a.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=a.protocol+t:t=a.host+t),/^(https?|wss?):\/\//.test(t)||(typeof a<"u"?t=a.protocol+"//"+t:t="https://"+t),l=ku(t)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(a&&a.port===l.port?"":":"+l.port),l}const Xx=typeof ArrayBuffer=="function",Jx=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,sm=Object.prototype.toString,Zx=typeof Blob=="function"||typeof Blob<"u"&&sm.call(Blob)==="[object BlobConstructor]",e1=typeof File=="function"||typeof File<"u"&&sm.call(File)==="[object FileConstructor]";function Ku(t){return Xx&&(t instanceof ArrayBuffer||Jx(t))||Zx&&t instanceof Blob||e1&&t instanceof File}function Ka(t,o){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let a=0,l=t.length;a<l;a++)if(Ka(t[a]))return!0;return!1}if(Ku(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&arguments.length===1)return Ka(t.toJSON(),!0);for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&Ka(t[a]))return!0;return!1}function t1(t){const o=[],a=t.data,l=t;return l.data=Qa(a,o),l.attachments=o.length,{packet:l,buffers:o}}function Qa(t,o,a){if(!t)return t;if(Ku(t)){const l={_placeholder:!0,num:o.length};return o.push(t),l}else if(Array.isArray(t)){const l=new Array(t.length);for(let d=0;d<t.length;d++)l[d]=Qa(t[d],o);return l}else if(typeof t=="object"&&!(t instanceof Date)){if(t.toJSON&&typeof t.toJSON=="function"&&!a)return Qa(t.toJSON(),o,!0);const l={};for(const d in t)Object.prototype.hasOwnProperty.call(t,d)&&(l[d]=Qa(t[d],o));return l}return t}function n1(t,o){return t.data=Eu(t.data,o),delete t.attachments,t}function Eu(t,o){if(!t)return t;if(t&&t._placeholder===!0){if(typeof t.num=="number"&&t.num>=0&&t.num<o.length)return o[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let a=0;a<t.length;a++)t[a]=Eu(t[a],o);else if(typeof t=="object")for(const a in t)Object.prototype.hasOwnProperty.call(t,a)&&(t[a]=Eu(t[a],o));return t}const r1=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ve;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})(Ve||(Ve={}));class o1{constructor(o){this.replacer=o}encode(o){return(o.type===Ve.EVENT||o.type===Ve.ACK)&&Ka(o)?this.encodeAsBinary({type:o.type===Ve.EVENT?Ve.BINARY_EVENT:Ve.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let a=""+o.type;return(o.type===Ve.BINARY_EVENT||o.type===Ve.BINARY_ACK)&&(a+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(a+=o.nsp+","),o.id!=null&&(a+=o.id),o.data!=null&&(a+=JSON.stringify(o.data,this.replacer)),a}encodeAsBinary(o){const a=t1(o),l=this.encodeAsString(a.packet),d=a.buffers;return d.unshift(l),d}}class Qu extends Nt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let a;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");a=this.decodeString(o);const l=a.type===Ve.BINARY_EVENT;l||a.type===Ve.BINARY_ACK?(a.type=l?Ve.EVENT:Ve.ACK,this.reconstructor=new s1(a)):super.emitReserved("decoded",a)}else if(Ku(o)||o.base64)if(this.reconstructor)a=this.reconstructor.takeBinaryData(o),a&&(this.reconstructor=null,super.emitReserved("decoded",a));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let a=0;const l={type:Number(o.charAt(0))};if(Ve[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ve.BINARY_EVENT||l.type===Ve.BINARY_ACK){const p=a+1;for(;o.charAt(++a)!=="-"&&a!=o.length;);const h=o.substring(p,a);if(h!=Number(h)||o.charAt(a)!=="-")throw new Error("Illegal attachments");const g=Number(h);if(!i1(g)||g<1)throw new Error("Illegal attachments");if(g>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=g}if(o.charAt(a+1)==="/"){const p=a+1;for(;++a&&!(o.charAt(a)===","||a===o.length););l.nsp=o.substring(p,a)}else l.nsp="/";const d=o.charAt(a+1);if(d!==""&&Number(d)==d){const p=a+1;for(;++a;){const h=o.charAt(a);if(h==null||Number(h)!=h){--a;break}if(a===o.length)break}l.id=Number(o.substring(p,a+1))}if(o.charAt(++a)){const p=this.tryParse(o.substr(a));if(Qu.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,a){switch(o){case Ve.CONNECT:return Bp(a);case Ve.DISCONNECT:return a===void 0;case Ve.CONNECT_ERROR:return typeof a=="string"||Bp(a);case Ve.EVENT:case Ve.BINARY_EVENT:return Array.isArray(a)&&(typeof a[0]=="number"||typeof a[0]=="string"&&r1.indexOf(a[0])===-1);case Ve.ACK:case Ve.BINARY_ACK:return Array.isArray(a)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class s1{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const a=n1(this.reconPack,this.buffers);return this.finishedReconstruction(),a}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const i1=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function Bp(t){return Object.prototype.toString.call(t)==="[object Object]"}const a1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Qu,Encoder:o1,get PacketType(){return Ve}},Symbol.toStringTag,{value:"Module"}));function tr(t,o,a){return t.on(o,a),function(){t.off(o,a)}}const l1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class im extends Nt{constructor(o,a,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=a,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[tr(o,"open",this.onopen.bind(this)),tr(o,"packet",this.onpacket.bind(this)),tr(o,"error",this.onerror.bind(this)),tr(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...a){var l,d,p;if(l1.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(a.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(a),this;const h={type:Ve.EVENT,data:a};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof a[a.length-1]=="function"){const z=this.ids++,L=a.pop();this._registerAckCallback(z,L),h.id=z}const g=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,y=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!g||(y?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(o,a){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[o]=a;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let g=0;g<this.sendBuffer.length;g++)this.sendBuffer[g].id===o&&this.sendBuffer.splice(g,1);a.call(this,new Error("operation has timed out"))},d),h=(...g)=>{this.io.clearTimeoutFn(p),a.apply(this,g)};h.withError=!0,this.acks[o]=h}emitWithAck(o,...a){return new Promise((l,d)=>{const p=(h,g)=>h?d(h):l(g);p.withError=!0,a.push(p),this.emit(o,...a)})}_addToQueue(o){let a;typeof o[o.length-1]=="function"&&(a=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),a&&a(d)):(this._queue.shift(),a&&a(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const a=this._queue[0];a.pending&&!o||(a.pending=!0,a.tryCount++,this.flags=a.flags,this.emit.apply(this,a.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:Ve.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,a){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,a),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case Ve.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ve.EVENT:case Ve.BINARY_EVENT:this.onevent(o);break;case Ve.ACK:case Ve.BINARY_ACK:this.onack(o);break;case Ve.DISCONNECT:this.ondisconnect();break;case Ve.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const a=o.data||[];o.id!=null&&a.push(this.ack(o.id)),this.connected?this.emitEvent(a):this.receiveBuffer.push(Object.freeze(a))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const a=this._anyListeners.slice();for(const l of a)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const a=this;let l=!1;return function(...d){l||(l=!0,a.packet({type:Ve.ACK,id:o,data:d}))}}onack(o){const a=this.acks[o.id];typeof a=="function"&&(delete this.acks[o.id],a.withError&&o.data.unshift(null),a.apply(this,o.data))}onconnect(o,a){this.id=o,this.recovered=a&&this._pid===a,this._pid=a,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ve.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const a=this._anyListeners;for(let l=0;l<a.length;l++)if(o===a[l])return a.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const a=this._anyOutgoingListeners;for(let l=0;l<a.length;l++)if(o===a[l])return a.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const a=this._anyOutgoingListeners.slice();for(const l of a)l.apply(this,o.data)}}}function ws(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}ws.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),a=Math.floor(o*this.jitter*t);t=(Math.floor(o*10)&1)==0?t-a:t+a}return Math.min(t,this.max)|0};ws.prototype.reset=function(){this.attempts=0};ws.prototype.setMin=function(t){this.ms=t};ws.prototype.setMax=function(t){this.max=t};ws.prototype.setJitter=function(t){this.jitter=t};class Cu extends Nt{constructor(o,a){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(a=o,o=void 0),a=a||{},a.path=a.path||"/socket.io",this.opts=a,ll(this,a),this.reconnection(a.reconnection!==!1),this.reconnectionAttempts(a.reconnectionAttempts||1/0),this.reconnectionDelay(a.reconnectionDelay||1e3),this.reconnectionDelayMax(a.reconnectionDelayMax||5e3),this.randomizationFactor((l=a.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new ws({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(a.timeout==null?2e4:a.timeout),this._readyState="closed",this.uri=o;const d=a.parser||a1;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=a.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var a;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(a=this.backoff)===null||a===void 0||a.setMin(o),this)}randomizationFactor(o){var a;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(a=this.backoff)===null||a===void 0||a.setJitter(o),this)}reconnectionDelayMax(o){var a;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(a=this.backoff)===null||a===void 0||a.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new om(this.uri,this.opts);const a=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=tr(a,"open",function(){l.onopen(),o&&o()}),p=g=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",g),o?o(g):this.maybeReconnectOnOpen()},h=tr(a,"error",p);if(this._timeout!==!1){const g=this._timeout,y=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),a.close()},g);this.opts.autoUnref&&y.unref(),this.subs.push(()=>{this.clearTimeoutFn(y)})}return this.subs.push(d),this.subs.push(h),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(tr(o,"ping",this.onping.bind(this)),tr(o,"data",this.ondata.bind(this)),tr(o,"error",this.onerror.bind(this)),tr(o,"close",this.onclose.bind(this)),tr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(a){this.onclose("parse error",a)}}ondecoded(o){al(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,a){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new im(this,o,a),this.nsps[o]=l),l}_destroy(o){const a=Object.keys(this.nsps);for(const l of a)if(this.nsps[l].active)return;this._close()}_packet(o){const a=this.encoder.encode(o);for(let l=0;l<a.length;l++)this.engine.write(a[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,a){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,a),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const a=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},a);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const ri={};function Xa(t,o){typeof t=="object"&&(o=t,t=void 0),o=o||{};const a=Qx(t,o.path||"/socket.io"),l=a.source,d=a.id,p=a.path,h=ri[d]&&p in ri[d].nsps,g=o.forceNew||o["force new connection"]||o.multiplex===!1||h;let y;return g?y=new Cu(l,o):(ri[d]||(ri[d]=new Cu(l,o)),y=ri[d]),a.query&&!o.query&&(o.query=a.queryKey),y.socket(a.path,o)}Object.assign(Xa,{Manager:Cu,Socket:im,io:Xa,connect:Xa});const Nu="";async function _e(t,{method:o="GET",token:a,body:l,headers:d={}}={}){const p=await fetch(`${Nu}${t}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...a?{Authorization:`Bearer ${a}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await p.json().catch(()=>({}));if(!p.ok){const g=new Error(h.error||`Falha na requisição (${p.status})`);throw g.status=p.status,g}return h}const De={login(t,o){return _e("/api/auth/login",{method:"POST",body:{email:t,password:o}})},getMe(t){return _e("/api/auth/me",{token:t})},logout(t){return t?_e("/api/auth/logout",{method:"POST",token:t}).catch(()=>{}):Promise.resolve()},changePassword(t,{currentPassword:o,newPassword:a}){return _e("/api/auth/change-password",{method:"POST",token:t,body:{current_password:o,new_password:a}})},getUsers(t){return _e("/api/users",{token:t})},createUser(t,{name:o,email:a,password:l,role:d}){return _e("/api/users",{method:"POST",token:t,body:{name:o,email:a,password:l,role:d}})},updateUser(t,o,a){return _e(`/api/users/${o}`,{method:"PUT",token:t,body:a})},deleteUser(t,o){return _e(`/api/users/${o}`,{method:"DELETE",token:t})},getAuditLogs(t){return _e("/api/audit-logs",{token:t})},getInventoryChanges(t,{machineId:o,limit:a=120}={}){const l=new URLSearchParams;o&&l.set("machine_id",o),a&&l.set("limit",a);const d=l.toString();return _e(`/api/inventory/changes${d?`?${d}`:""}`,{token:t})},async downloadAgentInstaller(t){const o=await fetch(`${Nu}/api/agent/download`,{method:"GET",headers:t?{Authorization:`Bearer ${t}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),h=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw h.status=o.status,h}const a=await o.blob(),l=window.URL.createObjectURL(a),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(t,o,a=!0,l=""){return _e(`/api/machines/${o}/revoke`,{method:"POST",token:t,body:{revoked:a,reason:l}})},getUnits(t){return _e("/api/units",{token:t})},createUnit(t,o){return _e("/api/units",{method:"POST",token:t,body:o})},updateUnit(t,o,a){return _e(`/api/units/${o}`,{method:"PUT",token:t,body:a})},applyCorporateTemplate(t,o){return _e(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:t})},reorganizeUnitLayout(t,o,{floorLevel:a=null}={}){return _e(`/api/units/${o}/reorganize-layout`,{method:"POST",token:t,body:a?{floor_level:Number(a)}:{}})},deleteUnit(t,o,a={}){const l=new URLSearchParams;a.target_unit_id&&l.set("target_unit_id",a.target_unit_id),a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return _e(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},createSector(t,o,a){return _e(`/api/units/${o}/sectors`,{method:"POST",token:t,body:a})},updateSector(t,o,a){return _e(`/api/sectors/${o}`,{method:"PUT",token:t,body:a})},deleteSector(t,o,a={}){const l=new URLSearchParams;a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return _e(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},getMachines(t,{unitId:o,status:a}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),a&&l.set("status",a);const d=l.toString();return _e(`/api/machines${d?`?${d}`:""}`,{token:t})},getMachineDiagnostics(t,o){return _e(`/api/machines/${o}/diagnostics`,{token:t})},refreshMachineTelemetryNow(t,o){return _e(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:t})},deleteMachine(t,o){return _e(`/api/machines/${o}`,{method:"DELETE",token:t})},getAgentVersionInfo(){return _e("/api/agent/version")},updateMachineAgent(t,o){return _e(`/api/machines/${o}/update-agent`,{method:"POST",token:t})},updateAllAgents(t){return _e("/api/agent/update-all",{method:"POST",token:t})},getMessagesInbox(t,{filter:o,unitId:a,neighborhood:l,q:d,sort:p,limit:h}={}){const g=new URLSearchParams;o&&o!=="ALL"&&g.set("filter",o),a&&g.set("unit_id",String(a)),l&&g.set("neighborhood",l),d&&g.set("q",d),p&&g.set("sort",p),h&&g.set("limit",String(h));const y=g.toString();return _e(`/api/messages/inbox${y?`?${y}`:""}`,{token:t})},getMachineMessages(t,o){return _e(`/api/machines/${o}/messages`,{token:t})},sendMachineMessage(t,o,a){return _e(`/api/machines/${o}/messages`,{method:"POST",token:t,body:{message:a}})},ackMachineMessages(t,o){return _e(`/api/machines/${o}/messages/ack`,{method:"POST",token:t})},updateMachineLocation(t,o,{unitId:a,sectorId:l}){return _e(`/api/machines/${o}/location`,{method:"POST",token:t,body:{unit_id:a,sector_id:l}})},getTaskCatalog(t){return _e("/api/catalog/tasks",{token:t})},getApprovedPrinters(t,o,a){const l=new URLSearchParams;o&&l.set("unit_id",o),a&&l.set("machine_id",a);const d=l.toString()?`?${l.toString()}`:"";return _e(`/api/printers${d}`,{token:t})},dispatchAuthorizedTask(t,{machineId:o,taskCode:a,parameters:l,reason:d}){return _e("/api/command",{method:"POST",token:t,body:{machine_id:o,task_code:a,parameters:l,reason:d}})},getAlerts(t){return _e("/api/alerts",{token:t})},getPolicyCatalog(t){return _e("/api/policies/catalog",{token:t})},createPolicyCategory(t,o){return _e("/api/policies/categories",{method:"POST",token:t,body:o})},updatePolicyCategory(t,o,a){return _e(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:t,body:a})},resetPolicyCategory(t,o){return _e(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:t})},deletePolicyCategory(t,o){return _e(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:t})},getPolicies(t){return _e("/api/policies",{token:t})},createPolicy(t,o){return _e("/api/policies",{method:"POST",token:t,body:o})},updatePolicy(t,o,a){return _e(`/api/policies/${o}`,{method:"PUT",token:t,body:a})},deletePolicy(t,o){return _e(`/api/policies/${o}`,{method:"DELETE",token:t})},getMachineEffectivePolicy(t,o){return _e(`/api/machines/${o}/effective-policy`,{token:t})},getRemoteConfig(t){return _e("/api/remote/config",{token:t})},updateRemoteConfig(t,o){return _e("/api/remote/config",{method:"PUT",token:t,body:o})},async downloadTechnicianSetupScript(t){const o=await fetch(`${Nu}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:t?{Authorization:`Bearer ${t}`}:{}});if(!o.ok){const h=await o.json().catch(()=>({})),g=new Error(h.error||`Falha ao baixar script (${o.status})`);throw g.status=o.status,g}const a=await o.text(),l=new Blob([a],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:a.length}},getRemoteSessions(t,{machineId:o,limit:a=40}={}){const l=new URLSearchParams;o&&l.set("machine_id",String(o)),a&&l.set("limit",String(a));const d=l.toString();return _e(`/api/remote/sessions${d?`?${d}`:""}`,{token:t})},getMachineRemoteStatus(t,o){return _e(`/api/machines/${o}/remote-status`,{token:t})},startRemoteSession(t,o,{reason:a=""}={}){return _e(`/api/machines/${o}/remote-sessions`,{method:"POST",token:t,body:{reason:a}})},endRemoteSession(t,o){return _e(`/api/remote/sessions/${encodeURIComponent(o)}/end`,{method:"POST",token:t})},simulateAgentHeartbeat({agentUuid:t,agentToken:o,inventory:a,metrics:l}){return _e("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":t,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:a,metrics:l}})}};function c1(t,o={}){const l=Xa("/dashboard",{auth:{token:t},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onRemoteConfigUpdated&&l.on("remote:config_updated",o.onRemoteConfigUpdated),o.onRemoteSessionUpdated&&l.on("remote:session_updated",o.onRemoteSessionUpdated),o.onRemoteMachineUpdated&&l.on("remote:machine_updated",o.onRemoteMachineUpdated),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function ke({size:t=15,strokeWidth:o=1.65,children:a,...l}){return s.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:a})}function _u({size:t=24}){return s.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Hp(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Up(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Iu(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function us(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Ja(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function Xu(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function $u(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Vp(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function u1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function am(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function d1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function lm(t){return s.jsxs(ke,{...t,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function f1(t){return s.jsxs(ke,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function ps(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Ru(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function cm(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function p1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function h1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Ci(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function m1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function g1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function x1(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function um(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function dm(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function fm(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Xc(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function oi(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Zn(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Tu(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function xi(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function yi(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function y1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function b1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function v1(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function pm(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function hs(t){return s.jsxs(ke,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function w1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function S1(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function k1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function j1(t){return s.jsxs(ke,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function iv(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function E1(t){return s.jsxs(ke,{...t,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function C1(t){return s.jsxs(ke,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function av(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function N1(t){return s.jsxs(ke,{...t,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Wp(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function lv(t){return s.jsxs(ke,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Ra(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function cv(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function uv(t){return s.jsx(ke,{...t,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function dv(t){return s.jsxs(ke,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function fv(t){return s.jsx(ke,{...t,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Gp(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function _1(t){return s.jsxs(ke,{...t,children:[s.jsx("path",{d:"M18 6L7 17l-5-5"}),s.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function pv(t){return s.jsxs(ke,{...t,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),s.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function hv(t){return s.jsxs(ke,{...t,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function mv(t){return s.jsxs(ke,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M15 4v16"})]})}const I1=_i`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,$1=_.div`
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
`,R1=_.section`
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
`,T1=_.header`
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
`,A1=_.div`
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
`,M1=_.div`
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
`,z1=_.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,P1=_.div`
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
`,L1=_.svg`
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
    animation: ${I1} 3.2s linear infinite;
  }
`,O1=_.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Jc=_.div`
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
`,F1=_.div`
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
`,D1=_.main`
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
`,B1=_.header`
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
`,H1=_.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,U1=_.div`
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
`,V1=_.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,qp=_.div`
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
`,W1=_.button`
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
`,G1=_.div`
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
`;_.div`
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
`;const q1=_.footer`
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
`;function Y1({onAuthenticated:t,sessionNotice:o=""}){const[a,l]=k.useState(""),[d,p]=k.useState(""),[h,g]=k.useState(!1),[y,P]=k.useState(!1),[z,L]=k.useState(""),[F,te]=k.useState("checking"),ne=!1;k.useEffect(()=>{let W=!0;const j=new AbortController;return fetch("/api/health",{signal:j.signal}).then($=>$.ok?$.json():Promise.reject(new Error("HTTP"))).then($=>{W&&te(($==null?void 0:$.status)==="ok"?"ok":"down")}).catch(()=>{W&&te("down")}),()=>{W=!1,j.abort()}},[]);async function Q(W){W.preventDefault(),L("");const j=a.trim();if(!j||!d){L("Informe seu e-mail e senha para continuar.");return}P(!0);try{await t(j,d)}catch($){L(($==null?void 0:$.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{P(!1)}}const O=F==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:F==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs($1,{children:[s.jsxs(R1,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(T1,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(_u,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(A1,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(M1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(z1,{children:[s.jsxs(P1,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(fm,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(L1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(O1,{children:[s.jsxs(Jc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Xc,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(Jc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Xc,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(Jc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Xc,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(F1,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(D1,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(B1,{children:[s.jsx(_u,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(H1,{children:[s.jsxs(U1,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(z||o)&&s.jsxs(G1,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(Ci,{size:16})}),s.jsx("span",{children:z||o})]}),s.jsxs(V1,{onSubmit:Q,noValidate:!0,children:[s.jsxs(qp,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:a,onChange:W=>l(W.target.value),disabled:y,required:!0})})]}),s.jsxs(qp,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:W=>p(W.target.value),disabled:y,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>g(W=>!W),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:y,children:h?s.jsx(dm,{size:17}):s.jsx(um,{size:17})})]})]}),s.jsx(W1,{type:"submit",disabled:y,children:y?"Validando credenciais...":"Entrar no painel"})]}),ne]}),s.jsxs(q1,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:O.color}}),s.jsx("span",{children:O.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Yp=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],K1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:cm},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:b1},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:y1},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:v1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:ps},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:pm},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Ru},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:am},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:ps},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:yi}};function si(t){const o=K1[t==null?void 0:t.code];return o||{group:(t==null?void 0:t.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ce((t==null?void 0:t.title)||(t==null?void 0:t.code)||"Tarefa remota"),subtitle:ce((t==null?void 0:t.description)||"Comando remoto homologado"),Icon:p1}}const Q1=_i`
  from { opacity: 0; }
  to { opacity: 1; }
`,X1=_i`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ju=_i`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,J1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Kp(t){const o=String(t||"2.3.0").trim(),a=o.match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:`v${o}`}function Ta(t,o=80,a=92){return t>=a?le.colors.status.CRITICAL:t>=o?le.colors.status.WARNING:le.colors.textPrimary}function Aa(t,o=80,a=92,l=le.colors.brandPrimary){return t>=a?le.colors.status.CRITICAL:t>=o?le.colors.status.WARNING:l}const Qp=_.aside`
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
`,Xp=_.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,Z1=_.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,ey=_.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Jp=_.span`
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.textSecondary};
  white-space: nowrap;
`,Zp=_.span`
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
`,ty=_.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Jr=_.button`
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
`,eh=_.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:t})=>t.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,th=_.div`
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
`,ny=_.button`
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
`,ry=_.select`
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
`,oy=_.div`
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
`,sy=_.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,Zc=_.button`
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
`,iy=_.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,eu=_.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,ay=_.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,Ma=_.div`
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
`,ly=_.div`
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
`,cy=_.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Zr=_.div`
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
`,tu=_.button`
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
`,uy=_.div`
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
`,dy=_.button`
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
`,fy=_.div`
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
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
    color: ${({theme:t})=>t.colors.textPrimary};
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
    color: ${({theme:t})=>t.colors.textSecondary};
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
    color: ${({theme:t})=>t.colors.textMuted};
  }
  .ps-link {
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    background: #ffffff;
    color: ${({theme:t})=>t.colors.brandPrimary};
    border-radius: 6px;
    padding: 4px 8px;
    font-size: 0.69rem;
    font-weight: 700;
    cursor: pointer;

    &:hover {
      background: ${({theme:t})=>t.colors.brandPrimarySubtle};
    }
  }
`,py=_.div`
  border: 1px solid ${({$active:t,theme:o})=>t?"rgba(37, 99, 235, 0.36)":o.colors.borderSubtle};
  background: ${({$active:t,theme:o})=>t?"rgba(37, 99, 235, 0.04)":o.colors.bgSurfaceSubtle};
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
    color: ${({theme:t})=>t.colors.textPrimary};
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
    color: ${({theme:t})=>t.colors.textSecondary};
    line-height: 1.4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .ra-id {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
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
    background: ${({theme:t})=>t.colors.brandPrimary};
    color: #ffffff;
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.brandPrimaryHover};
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
`,hy=_.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  input {
    width: 100%;
    height: 36px;
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    border-radius: 7px;
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.8rem;
    padding: 0 11px;

    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }
  }
`,my=_.div`
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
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
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .rc-v {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    letter-spacing: 0.03em;
  }

  .rc-btns {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`,gy=_.div`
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
    background: ${({theme:t})=>t.colors.brandPrimary};
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 700;
    text-decoration: none;

    &:hover {
      background: ${({theme:t})=>t.colors.brandPrimaryHover};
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
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.75rem;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    }
  }
`,xy=_.div`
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
`,yy=_.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,nh=_.button`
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
`,by=_.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,vy=_.div`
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
`,wy=_.div`
  display: flex;
  flex-direction: column;
`,Sy=_.button`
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
      animation: ${Ju} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:t})=>t.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,ky=_.div`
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
    animation: ${({$pulsing:t})=>t?Ju:"none"} 1.2s ease-in-out infinite;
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
`,jy=_.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,Ey=_.div`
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
`,Cy=_.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:t})=>t?"flex-end":"flex-start"};
`,Ny=_.div`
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
`,_y=_.form`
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
`,ii=_.div`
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
  animation: ${Q1} 160ms ease-out;
`,ai=_.div`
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
  animation: ${X1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,li=_.div`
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
`,ci=_.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:t,theme:o})=>t==="danger"?"rgba(200, 30, 30, 0.09)":t==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,Iy=_.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,nu=_.li`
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
    animation: ${({$state:t})=>t==="active"?Ju:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:t})=>t==="pending"?500:600};
    color: ${({$state:t,theme:o})=>t==="error"?o.colors.status.CRITICAL:t==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,ru=_.div`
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
`,rh=_.div`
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
`,$y=_.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,Ry=_.div`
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
`,Ty=_.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,Ay=_.label`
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
`,ns=_.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="ok"||t==="brand"?o.colors.brandPrimary:o.colors.status.WARNING};
  background: ${({$tone:t})=>t==="danger"?"rgba(200, 30, 30, 0.06)":t==="ok"||t==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":t==="ok"||t==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,rs=_.div`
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
`,sn=_.button`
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
`;function ui(t,o=!0){const a=Math.max(0,Math.floor(Number(t||0)));if(a<60)return`${a}s`;const l=Math.floor(a/60),d=a%60;if(l<60)return o&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),h=l%60;if(p<24)return h>0?`${p}h ${h}m`:`${p}h`;const g=Math.floor(p/24),y=p%24;return y>0?`${g}d ${y}h`:`${g} dia(s)`}function My(t){const o=ce(t||"").trim();if(!o)return{structured:!1,items:[],message:""};const a=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=a.length>=2;for(const p of a){const h=p.indexOf(":");h>0&&h<36&&h<p.length-1?l.push({label:p.slice(0,h).trim(),value:p.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function oh(t){return t==="FAILED"?{label:"Falha",tone:"danger",color:le.colors.status.CRITICAL,bg:le.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:t==="EXPIRED"?{label:"Expirado",tone:"danger",color:le.colors.status.CRITICAL,bg:le.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:t==="RUNNING"?{label:"Executando",tone:"brand",color:le.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:t==="DISPATCHED"||t==="PENDING"?{label:"Na fila do agente",tone:"warning",color:le.colors.status.WARNING,bg:le.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:le.colors.status.NORMAL,bg:le.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function zy({telemetryHistory:t=[]}){const o=Array.isArray(t)&&t.length>=2,{cpuPath:a,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=k.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=t.slice(0,14).reverse(),g=400,y=36,P=(g-6)/Math.max(1,h.length-1),z=O=>h.map((W,j)=>{const $=Math.min(100,Math.max(0,Number(W[O]||0)));return{x:Number((j*P+2).toFixed(1)),y:Number((y-$/100*(y-8)-4).toFixed(1))}}),L=z("cpu_usage_pct"),F=z("ram_usage_pct"),te=O=>O.map((W,j)=>`${j===0?"M":"L"}${W.x},${W.y}`).join(" "),ne=te(L),Q=`${ne} L${L[L.length-1].x},${y} L${L[0].x},${y} Z`;return{cpuPath:ne,cpuAreaPath:Q,ramPath:te(F),lastCpuPt:L[L.length-1]}},[o,t]);return s.jsxs(ly,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",t.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:le.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:le.colors.status.OFFLINE}})," RAM"]})]})]}),o?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:a,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&s.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function za(t){const o=String(t||"").replace(/\s+/g,"");return o?/^\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,6)} ${o.slice(6)}`:o:"—"}function Py({token:t=null,diagnostics:o,units:a=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:h=null,policySyncNonce:g=0,remoteSyncNonce:y=0,onManageMachinePolicies:P=null,onOpenRemoteSettings:z=null,onDispatchTask:L,onLoadPrinters:F,onRefreshTelemetryNow:te,onUpdateMachineAgent:ne,onSendMessage:Q,onUpdateLocation:O,onDeleteMachine:W,onFocusCamera:j}){var zr,lr,Wn,Je,br,Pr,_o,Io,nt,$o;const[$,re]=k.useState(null),[H,ie]=k.useState(null),[U,pe]=k.useState(null),[S,Se]=k.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[Re,Ee]=k.useState(!1),[ae,Pe]=k.useState(""),[Te,He]=k.useState(!1),[Ce,C]=k.useState(null),[R,G]=k.useState(null),[b,M]=k.useState(null),[me,se]=k.useState("ALL"),[ge,ue]=k.useState(!1),[Z,fe]=k.useState("DIAG"),[Ne,Oe]=k.useState(!1),[dt,St]=k.useState(null),[_t,Jt]=k.useState(Date.now()),[Le,ct]=k.useState(null),[ln,Ht]=k.useState({open:!1,task:null}),[Ut,vt]=k.useState(!1),kt=k.useRef(null),It=k.useRef(null),Hn=k.useRef(0),cn=k.useRef(0);function xn(){cn.current=Hn.current,G(null)}k.useEffect(()=>{const A=setInterval(()=>Jt(Date.now()),1e3);return()=>clearInterval(A)},[]);const ft=((zr=o==null?void 0:o.machine)==null?void 0:zr.id)||null;k.useEffect(()=>{if(!t||!ft){ie(null);return}let A=!1;return De.getMachineEffectivePolicy(t,ft).then(ee=>{A||ie(ee||null)}).catch(()=>{A||ie(null)}),()=>{A=!0}},[t,ft,g]),k.useEffect(()=>{if(!t||!ft){pe(null);return}let A=!1;return De.getMachineRemoteStatus(t,ft).then(ee=>{A||(pe(ee||null),ee&&!ee.active_session&&Se(ye=>ye.open&&ye.step==="ACTIVE"&&!ye.busy?(C({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ye))}).catch(()=>{A||pe(null)}),()=>{A=!0}},[t,ft,y]),k.useEffect(()=>{Se({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[ft]);async function Zt(){if(!(!t||!ft))try{const A=await De.getMachineRemoteStatus(t,ft);pe(A||null)}catch{}}async function yn(A){var ee,ye;if(A&&A.preventDefault&&A.preventDefault(),!(!t||!ft)){Se(Ae=>({...Ae,busy:!0,error:""}));try{const Ae=await De.startRemoteSession(t,ft,{reason:S.reason.trim()});if(Se(Ue=>({...Ue,open:!0,step:"ACTIVE",busy:!1,error:"",session:Ae.session||null,connection:Ae.connection||null,showPassword:!1,copiedPass:!1})),Zt(),(ee=Ae==null?void 0:Ae.connection)!=null&&ee.launch_uri&&typeof window<"u"&&!((ye=window.navigator)!=null&&ye.webdriver))try{const Ue=document.createElement("iframe");Ue.style.display="none",Ue.src=Ae.connection.launch_uri,document.body.appendChild(Ue),setTimeout(()=>{try{Ue.remove()}catch{}},2500)}catch{}}catch(Ae){Se(Ue=>({...Ue,busy:!1,error:Ae.message}))}}}async function $t(A){if(!(!t||!A)){Se(ee=>({...ee,ending:!0,error:""}));try{await De.endRemoteSession(t,A),pe(ee=>ee&&{...ee,active_session:null}),Se({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),C({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),Zt()}catch(ee){Se(ye=>({...ye,ending:!1,error:ee.message}))}}}k.useEffect(()=>()=>{It.current&&clearTimeout(It.current)},[]);const Rt=!!(R||Le!=null&&Le.open||ln.open||Ut||S.open);k.useEffect(()=>{if(!Rt)return;function A(ee){ee.key==="Escape"&&(R?xn():S.open?Se(ye=>({...ye,open:!1})):Le!=null&&Le.open?ct(null):ln.open?Ht({open:!1,task:null}):Ut&&vt(!1))}return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[Rt,R,Le==null?void 0:Le.open,ln.open,Ut]),k.useEffect(()=>{Z==="CHAT"&&kt.current&&(kt.current.scrollTop=kt.current.scrollHeight)},[l.length,Z]);const pt=((lr=o==null?void 0:o.machine)==null?void 0:lr.id)||null;k.useEffect(()=>{Oe(!1),M(null)},[pt]),k.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(fe(h.tab),ue(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const tt=((Wn=o==null?void 0:o.tasks)==null?void 0:Wn[0])||null;k.useEffect(()=>{if(!(!tt||!R)&&(R.taskId===tt.task_id||R.taskCode===tt.task_code&&R.status==="RUNNING")&&tt.output_summary){const A={...R,taskId:tt.task_id,status:tt.status||"COMPLETED",summary:ce(tt.output_summary),timestamp:new Date(tt.completed_at||tt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};G(A),M(A),C({type:"ok",text:`${R.title}: ${ce(tt.output_summary)}`})}},[tt==null?void 0:tt.task_id,tt==null?void 0:tt.status,tt==null?void 0:tt.output_summary]);function bn(A,ee){var Ae;const ye=String(ee||"").trim();ye&&((Ae=navigator==null?void 0:navigator.clipboard)!=null&&Ae.writeText&&navigator.clipboard.writeText(ye).catch(()=>{}),St(A),It.current&&clearTimeout(It.current),It.current=setTimeout(()=>St(null),1800))}const X=(o==null?void 0:o.machine)||null;if(!X)return s.jsx(Qp,{$collapsed:ge,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(Xp,{style:{borderBottom:"none"},children:[s.jsx(Jp,{children:"Aguardando agentes"}),s.jsx(eh,{children:"Nenhuma estação selecionada"}),s.jsx(th,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:vn=[],telemetry:un=[],telemetryHistory:wn=[]}=o,Sn=un.length>0?un:wn,et=Sn[0]||null,V=Number(X.cpu_usage_pct)>0?Number(X.cpu_usage_pct):Number((et==null?void 0:et.cpu_usage_pct)||0),We=Number(X.ram_usage_pct)>0?Number(X.ram_usage_pct):Number((et==null?void 0:et.ram_usage_pct)||0),xt=Number(X.disk_usage_pct)>0?Number(X.disk_usage_pct):Number((et==null?void 0:et.disk_usage_pct)||0),qt=Number(X.temperature_c)>0?Number(X.temperature_c):Number((et==null?void 0:et.temperature_c)||0),Co=le.colors.status[X.health_status]||le.colors.status.NORMAL,or=le.colors.statusBg[X.health_status]||"rgba(30, 36, 32, 0.06)",xr=Math.max(0,Number(X.idle_seconds||0)),Rn=X.health_status==="OFFLINE",Un=X.last_seen_at?Math.max(0,Math.floor((_t-new Date(X.last_seen_at).getTime())/1e3)):0,No=X.last_seen_at?Math.max(0,Math.floor((_t-new Date(X.last_seen_at).getTime())/1e3)):0,en=!Rn&&xr>0?xr+Math.min(No,3):xr,Vn=Wu(X.agent_version,"2.3.0"),sr=ui(X.uptime_seconds||0,!1),ir=Rn?Un>=86400?{badge:"Inativo >24h",alertIcon:!0,color:le.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${ui(Un)}`}:{badge:"Offline",alertIcon:!1,color:le.colors.status.OFFLINE,bg:le.colors.bgSurfaceSubtle,headline:`Desligado há ${ui(Un)}`}:en>=86400?{badge:"Inativo >24h",alertIcon:!0,color:le.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${ui(en)}`}:Vn?{badge:Kp(X.agent_version||"2.2.0"),alertIcon:!1,color:le.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:en<180?{badge:`Ligado ${sr}`,alertIcon:!1,color:le.colors.status.NORMAL,bg:le.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${sr}`,alertIcon:!1,color:le.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${ui(en)}`};async function Xe(){Ee(!0),C(null);try{const A=await te(X.id);C({type:"ok",text:A.message||"Telemetria atualizada em tempo real."})}catch(A){C({type:"err",text:`Falha na coleta: ${A.message}`})}finally{Ee(!1)}}async function jt(A){if(A.preventDefault(),!(!ae.trim()||!Q)){He(!0);try{await Q(X.id,ae.trim()),C({type:"ok",text:`Mensagem enviada para ${X.hostname}.`}),Pe("")}catch(ee){C({type:"err",text:`Falha ao enviar mensagem: ${ee.message}`})}finally{He(!1)}}}async function je(A){const ee=A.target.value;if(!ee||!O)return;const[ye,Ae]=ee.split(":").map(Number);if(!(!ye||!Ae))try{await O(X.id,{unitId:ye,sectorId:Ae}),Oe(!1),C({type:"ok",text:"Localização da estação atualizada."})}catch(Ue){C({type:"err",text:`Erro ao mover estação: ${Ue.message}`})}}async function kn(A){if(A.code==="INSTALL_APPROVED_PRINTER"){Ar(A);return}if(A.code==="REBOOT_WORKSTATION"){Ht({open:!0,task:A});return}await ar(A)}async function ar(A,ee={}){var jn,Ke;const Ae=si(A).label||ce(A.title),Ue=++Hn.current,zt=Ze=>{M(Ze),cn.current!==Ue&&G(Ze)};re(A.code),C({type:"busy",text:`Executando "${Ae}" em ${X.hostname}...`});const yt={taskId:null,taskCode:A.code,title:Ae,status:"RUNNING",summary:`Enviando "${Ae}" para o Agente Windows (${X.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:A,paramsRef:ee};G(yt),M(yt);try{if(A.code==="SYNC_TELEMETRY_NOW"&&te){const Tn=await te(X.id),nn=`Estação: ${X.hostname} | IPv4: ${X.ip_address} | CPU: ${V.toFixed(1)}% | RAM: ${We.toFixed(1)}% | Disco: ${xt.toFixed(1)}% | Temperatura: ${qt>0?`${qt.toFixed(1)}°C`:"N/D"}`;C({type:"ok",text:Tn.message||nn}),zt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:A.code,title:Ae,status:"COMPLETED",summary:nn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:A,paramsRef:ee});return}if(A.code==="UPDATE_AGENT"&&ne){const nn=(await ne(X.id)).message||"Atualização OTA silenciosa despachada para o computador.";C({type:"ok",text:`${Ae}: ${nn}`}),zt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:A.code,title:Ae,status:"COMPLETED",summary:nn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:A,paramsRef:ee});return}const Ze=await L({machineId:X.id,taskCode:A.code,parameters:ee}),tn=((jn=Ze==null?void 0:Ze.task)==null?void 0:jn.status)||"DISPATCHED",En=tn==="DISPATCHED"||tn==="PENDING";C({type:En?"busy":tn==="FAILED"?"err":"ok",text:En?`Ordem enfileirada para ${X.hostname} (aguardando execução real do agente).`:`Retorno de ${X.hostname}: ${ce(((Ke=Ze==null?void 0:Ze.task)==null?void 0:Ke.output_summary)||tn)}`}),Ze!=null&&Ze.task&&zt({taskId:Ze.task.task_id,taskCode:Ze.task.task_code,title:Ae,status:tn,summary:ce(Ze.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ze.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:A,paramsRef:ee})}catch(Ze){C({type:"err",text:`Falha: ${Ze.message}`}),zt({taskId:null,taskCode:A.code,title:Ae,status:"FAILED",summary:`Erro ao despachar comando: ${Ze.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:A,paramsRef:ee})}finally{re(null)}}async function Ar(A){ct({open:!0,task:A,loading:!0,printers:[],selectedId:null,error:null});try{const ee=F?await F(X.unit_id,X.id):[];ct(ye=>{var Ae;return ye&&{...ye,loading:!1,printers:ee,selectedId:((Ae=ee[0])==null?void 0:Ae.id)??null,error:ee.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(ee){const ye=String((ee==null?void 0:ee.message)||""),Ae=/Rota n[ãa]o encontrada|404/i.test(ye);ct(Ue=>Ue&&{...Ue,loading:!1,error:Ae?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ye}`})}}async function yr(){if(!Le)return;const A=Le.printers.find(ye=>ye.id===Le.selectedId);if(!A)return;const ee=Le.task;ct(null),await ar(ee,{printer_ip:A.ip_address,printer_name:A.name})}async function Vt(){const A=ln.task;Ht({open:!1,task:null}),A&&await ar(A)}const Mr=a.length>0&&!!O&&(p==null?void 0:p.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(Qp,{$collapsed:ge,"aria-label":"Painel inspetor do computador",children:[s.jsxs(Xp,{children:[s.jsxs(Z1,{children:[s.jsxs(ey,{children:[s.jsxs(Jp,{children:["#",X.id," · ",Kp(X.agent_version)]}),s.jsxs(Zp,{$color:Co,$bgColor:or,children:[s.jsx("span",{className:"dot"}),J1[X.health_status]||X.health_status]})]}),s.jsxs(ty,{children:[s.jsx(Jr,{type:"button",onClick:j,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(f1,{size:15})}),s.jsx(Jr,{type:"button",onClick:()=>ue(A=>!A),title:ge?"Expandir painel":"Recolher painel","aria-label":ge?"Expandir painel":"Recolher painel",children:ge?s.jsx(Xu,{size:15}):s.jsx($u,{size:15})}),W&&(p==null?void 0:p.role)!=="VIEWER"&&s.jsx(Jr,{type:"button",$danger:!0,onClick:()=>vt(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(Iu,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(eh,{children:ce(X.hostname)}),s.jsxs(th,{children:[s.jsxs("span",{className:"loc-text",title:`${ce(X.unit_name)} · ${ce(X.sector_name)}`,children:[ce(X.unit_name)," · ",ce(X.sector_name)]}),Mr&&!ge&&s.jsxs(ny,{type:"button",$open:Ne,onClick:()=>Oe(A=>!A),"aria-expanded":Ne,title:"Mover estação para outra unidade ou setor",children:[s.jsx(Tu,{size:11}),s.jsx("span",{children:Ne?"Fechar":"Mover"})]})]})]}),Ne&&Mr&&!ge&&s.jsx(ry,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${X.unit_id}:${X.sector_id}`,onChange:je,children:a.map(A=>(A.sectors||[]).map(ee=>s.jsxs("option",{value:`${A.id}:${ee.id}`,children:[ce(A.name)," — ",ce(ee.name)]},`${A.id}:${ee.id}`)))}),s.jsxs(oy,{$bg:ir.bg,$color:ir.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:ir.headline})]}),s.jsxs("span",{className:"act-right",children:[ir.alertIcon&&s.jsx(Ci,{size:12}),s.jsx("span",{children:ir.badge})]})]})]}),!ge&&s.jsxs(sy,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(Zc,{type:"button",role:"tab","aria-selected":Z==="DIAG",$active:Z==="DIAG",onClick:()=>fe("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(Zc,{type:"button",role:"tab","aria-selected":Z==="ACTIONS",$active:Z==="ACTIONS",onClick:()=>fe("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:d.length})]}),Q&&s.jsxs(Zc,{type:"button",role:"tab","aria-selected":Z==="CHAT",$active:Z==="CHAT",$highlight:l.length>0,onClick:()=>fe("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:l.length})]})]}),s.jsxs(iy,{ref:Z==="CHAT"?kt:null,children:[(ge||Z==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(ay,{children:[s.jsxs(Ma,{$tone:Ta(V,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[V.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,V)}%`,background:Aa(V,80,92)}})})]}),s.jsxs(Ma,{$tone:Ta(We,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[We.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,We)}%`,background:Aa(We,80,92,le.colors.brandPrimaryLight)}})})]}),s.jsxs(Ma,{$tone:Ta(xt,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[xt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,xt)}%`,background:Aa(xt,82,92,le.colors.status.OFFLINE)}})})]}),s.jsxs(Ma,{$tone:qt>0?Ta(qt,75,85):le.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:qt>0?`${qt.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${qt>0?Math.min(100,qt/95*100):0}%`,background:Aa(qt,75,85,le.colors.brandPrimaryLight)}})})]})]}),Rn&&s.jsxs(uy,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",X.last_seen_at?new Date(X.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!ge&&s.jsxs(s.Fragment,{children:[s.jsx(zy,{telemetryHistory:Sn}),s.jsxs(cy,{children:[s.jsxs(Zr,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(tu,{type:"button",$copied:dt==="ip",onClick:()=>bn("ip",X.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:X.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:dt==="ip"?s.jsx(Zn,{size:13}):s.jsx(oi,{size:12})})]})})]}),s.jsxs(Zr,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:X.mac_address?s.jsxs(tu,{type:"button",$copied:dt==="mac",onClick:()=>bn("mac",X.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:X.mac_address}),s.jsx("span",{className:"copy-ico",children:dt==="mac"?s.jsx(Zn,{size:13}):s.jsx(oi,{size:12})})]}):s.jsx("span",{style:{color:le.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Zr,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:X.spooler_running?le.colors.status.NORMAL:le.colors.status.CRITICAL},children:[s.jsx(ps,{size:13}),s.jsx("span",{children:X.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(Zr,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[ce(X.manufacturer||"N/D")," ",ce(X.model||"")]})]}),s.jsxs(Zr,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:X.serial_number?s.jsxs(tu,{type:"button",$copied:dt==="serial",onClick:()=>bn("serial",X.serial_number),title:`Copiar serial (confiança ${X.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:X.serial_number}),s.jsx("span",{style:{color:le.colors.textMuted,fontSize:"0.68rem"},children:X.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:dt==="serial"?s.jsx(Zn,{size:13}):s.jsx(oi,{size:12})})]}):s.jsx("span",{style:{color:le.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Zr,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:ce(X.cpu_model||X.processor||"Não informado")})]}),s.jsxs(Zr,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(X.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",X.disk_total_gb||0," GB ",X.disk_type||"N/D"]})]}),s.jsxs(Zr,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:ce(X.os_version||"Windows")})]})]})]})]}),!ge&&Z==="ACTIONS"&&(()=>{var Tn,nn,cr,vr,ro,oo;const A=Yp.map(st=>({...st,items:d.filter(Pt=>si(Pt).group===st.id)})).filter(st=>st.items.length>0&&(me==="ALL"||me===st.id)),ee=((Tn=H==null?void 0:H.sync)==null?void 0:Tn.status)||"NONE",ye=ee==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:ee==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:ee==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ae=((nn=H==null?void 0:H.blocked_domains)==null?void 0:nn.length)||0,Ue=((cr=H==null?void 0:H.blocked_apps)==null?void 0:cr.length)||0,zt=((vr=H==null?void 0:H.allowed_domains)==null?void 0:vr.length)||0,yt=(p==null?void 0:p.role)==="ADMIN_N2"&&!!P,jn=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",Ke=(U==null?void 0:U.active_session)||null,Ze=!!(U!=null&&U.can_connect),tn=!!(U!=null&&U.config_enabled),En=Ke?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:tn?U!=null&&U.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ze?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return s.jsxs(s.Fragment,{children:[U&&s.jsxs(py,{$active:!!Ke,"data-machine-remote-card":"true",children:[s.jsxs("div",{className:"ra-top",children:[s.jsxs("span",{className:"ra-title",children:[s.jsx(Ra,{size:13}),s.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),s.jsx("span",{className:"ra-pill","data-machine-remote-state":Ke?"ACTIVE":tn?Ze?"READY":U.last_error?"ERROR":"PENDING":"DISABLED",style:{background:En.bg,color:En.color},children:En.label})]}),s.jsx("div",{className:"ra-meta",children:Ze?s.jsxs(s.Fragment,{children:[s.jsxs("span",{children:["ID:"," ",s.jsx("span",{className:"ra-id",children:za(U.rustdesk_id)}),U.rustdesk_version?` · v${U.rustdesk_version}`:""]}),s.jsx("span",{children:"Cofre AES-256-GCM"})]}):tn?s.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):s.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),U.last_error&&s.jsx("div",{className:"ra-error",children:ce(U.last_error)}),Ke&&s.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",s.jsx("strong",{children:ce(Ke.user_name||"TI")}),Ke.reason?` · ${ce(Ke.reason)}`:""]}),s.jsx("div",{className:"ra-actions",children:jn?s.jsxs(s.Fragment,{children:[Ze?s.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>Se({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[s.jsx(Ra,{size:13}),s.jsx("span",{children:"Acesso Remoto"})]}):z&&s.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:le.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>z(),children:"Configurar Acesso Remoto"}),Ke&&s.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:S.ending,onClick:()=>$t(Ke.session_uuid),children:[s.jsx(yi,{size:12}),s.jsx("span",{children:S.ending?"Encerrando...":"Encerrar sessão"})]})]}):s.jsx("span",{style:{fontSize:"0.69rem",color:le.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),H&&s.jsxs(fy,{"data-machine-policy-card":"true",children:[s.jsxs("div",{className:"ps-top",children:[s.jsxs("span",{className:"ps-title",children:[Ae+Ue>0?s.jsx(C1,{size:13}):s.jsx(fm,{size:13}),s.jsx("span",{children:"Bloqueios nesta estação"})]}),s.jsx("span",{className:"ps-pill","data-machine-policy-sync":ee,style:{background:ye.bg,color:ye.color},children:ye.label})]}),s.jsx("div",{className:"ps-counts",children:Ae+Ue>0?s.jsxs(s.Fragment,{children:[s.jsx("strong",{children:Ae})," ",Ae===1?"site bloqueado":"sites bloqueados"," ·"," ",s.jsx("strong",{children:Ue})," ",Ue===1?"programa bloqueado":"programas bloqueados",zt>0?` · ${zt} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),ee==="ERROR"&&((ro=H.sync)==null?void 0:ro.last_error)&&s.jsx("div",{className:"ps-error",children:ce(H.sync.last_error)}),((oo=H.sync)==null?void 0:oo.last_blocked_event)&&s.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ce(H.sync.last_blocked_event)]}),s.jsxs("div",{className:"ps-foot",children:[s.jsx("span",{children:(H.matched_policies||[]).length>0?`Regras: ${H.matched_policies.map(st=>ce(st.name)).slice(0,2).join(", ")}${H.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),yt&&s.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>P(X),children:"Gerenciar bloqueios"})]})]}),s.jsxs(xy,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(yy,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(nh,{type:"button",$active:me==="ALL",onClick:()=>se("ALL"),children:["Todas (",d.length,")"]}),Yp.map(st=>s.jsx(nh,{type:"button",$active:me===st.id,onClick:()=>se(st.id),children:st.id==="SYSTEM"?"Sistema":st.label},st.id))]}),A.map(st=>s.jsxs(by,{children:[s.jsxs(vy,{children:[s.jsx("span",{children:st.label}),s.jsx("span",{className:"grp-count",children:st.items.length})]}),s.jsx(wy,{children:st.items.map(Pt=>{const wr=Pt.permittedForCurrentUser,ur=$===Pt.code,so=si(Pt),io=so.Icon,Ge=Pt.riskLevel==="MEDIUM"||Pt.riskLevel==="HIGH";return s.jsxs(Sy,{type:"button",$risk:Pt.riskLevel,disabled:!wr||ur,onClick:()=>kn(Pt),title:ce(Pt.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(io,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:so.label}),s.jsx("span",{className:"act-sub",children:so.subtitle})]}),s.jsx("span",{className:"act-trail",children:wr?ur?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[Ge&&s.jsx("span",{className:"act-risk-pill",children:xx[Pt.riskLevel]||Pt.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx($u,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},Pt.code)})})]},st.id))]})})(),!ge&&Z==="CHAT"&&Q&&s.jsx(jy,{children:l.length===0?s.jsxs(Ey,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(A=>{const ee=A.direction==="SERVER_TO_CLIENT",ye=A.created_at?new Date(A.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(Cy,{$fromTi:ee,children:s.jsxs(Ny,{$fromTi:ee,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:ce(A.sender)}),ye&&s.jsx("span",{className:"cb-time",children:ye})]}),s.jsx("div",{children:ce(A.message)}),ee&&s.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(A.delivered_to_agent)?s.jsxs(s.Fragment,{children:[s.jsx(_1,{size:11}),s.jsx("span",{children:"Entregue no PC"})]}):s.jsxs(s.Fragment,{children:[s.jsx(hs,{size:10}),s.jsx("span",{children:"Na fila do agente"})]})})]})},A.id)})})]}),!ge&&Z==="DIAG"&&s.jsx(eu,{children:s.jsxs(dy,{type:"button",onClick:Xe,disabled:Re,children:[s.jsx(Ru,{size:14}),s.jsx("span",{children:Re?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!ge&&Z==="ACTIONS"&&(()=>{const A=vn[0]||null,ee=b||(A?{taskId:A.task_id,taskCode:A.task_code,title:si({code:A.task_code,title:A.task_code}).label,status:A.status||"COMPLETED",summary:ce(A.output_summary||"Execução registrada no histórico."),timestamp:new Date(A.completed_at||A.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Ue=>Ue.code===A.task_code)||null}:null),ye=ee?oh(ee.status):null,Ae=ee&&(ee.status==="RUNNING"||ee.status==="DISPATCHED"||ee.status==="PENDING");return s.jsx(eu,{children:s.jsxs(ky,{$tone:ye?ye.color:le.colors.textMuted,$pulsing:!!Ae,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:ee?`Última ação: ${ee.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:ee?`${ye.label} · ${ee.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),ee&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>G(ee),children:"Ver retorno"})]})})})(),!ge&&Z==="CHAT"&&Q&&s.jsx(eu,{children:(p==null?void 0:p.role)!=="VIEWER"?s.jsxs(_y,{onSubmit:jt,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:ae,onChange:A=>Pe(A.target.value)}),s.jsxs("button",{type:"submit",disabled:Te||!ae.trim(),children:[s.jsx(h1,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:le.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Le==null?void 0:Le.open)&&s.jsx(ii,{onClick:()=>ct(null),children:s.jsxs(ai,{onClick:A=>A.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(li,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ci,{$tone:"brand",children:s.jsx(ps,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ce(X.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:X.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Jr,{type:"button",onClick:()=>ct(null),"aria-label":"Fechar",children:s.jsx(us,{size:15})})})]}),Le.loading&&s.jsxs(rh,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(hs,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Le.error&&s.jsx(ns,{$tone:"danger",children:Le.error}),!Le.loading&&Le.printers.length>0&&s.jsx(Ty,{children:Le.printers.map(A=>{const ee=A.id===Le.selectedId;return s.jsxs(Ay,{$selected:ee,$source:A.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:ee,onChange:()=>ct(ye=>ye&&{...ye,selectedId:A.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(ps,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:A.name}),s.jsx("span",{className:"pr-tag",children:A.source==="NETWORK"?"Rede":A.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[A.ip_address,A.model?` · ${A.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:ee&&s.jsx(Zn,{size:11,strokeWidth:2.4})})]},A.id)})}),s.jsxs(rs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:le.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(sn,{type:"button",onClick:()=>ct(null),children:"Cancelar"}),s.jsx(sn,{type:"button",$variant:"primary",disabled:!Le.selectedId,onClick:yr,children:"Instalar impressora"})]})]})]})}),ln.open&&s.jsx(ii,{onClick:()=>Ht({open:!1,task:null}),children:s.jsxs(ai,{onClick:A=>A.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(li,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ci,{$tone:"danger",children:s.jsx(yi,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Jr,{type:"button",onClick:()=>Ht({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(us,{size:15})})})]}),s.jsxs(ru,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ce(X.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:X.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(ns,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(rs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:le.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(sn,{type:"button",onClick:()=>Ht({open:!1,task:null}),children:"Cancelar"}),s.jsxs(sn,{type:"button",$variant:"danger",onClick:Vt,children:[s.jsx(yi,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),R&&(()=>{const ee=si({code:R.taskCode,title:R.title}).Icon,ye=oh(R.status),Ae=My(R.summary),Ue=R.status==="RUNNING"||R.status==="DISPATCHED"||R.status==="PENDING",zt=R.status==="FAILED"||R.status==="EXPIRED",yt=zt?"error":Ue?"active":"done",jn=zt?"error":Ue?"pending":"done";return s.jsx(ii,{onClick:xn,children:s.jsxs(ai,{onClick:Ke=>Ke.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${R.title}`,children:[s.jsxs(li,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ci,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:s.jsx(ee,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:R.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ce(X.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:X.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:R.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(Zp,{$color:ye.color,$bgColor:ye.bg,children:[s.jsx("span",{className:"dot"}),ye.label]}),s.jsx(Jr,{type:"button",onClick:xn,"aria-label":"Fechar",children:s.jsx(us,{size:15})})]})]}),s.jsxs(Iy,{"aria-label":"Etapas da execução remota",children:[s.jsxs(nu,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Zn,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(nu,{$state:yt,children:[s.jsx("span",{className:"st-mark",children:yt==="done"?s.jsx(Zn,{size:10,strokeWidth:2.5}):yt==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:yt==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(nu,{$state:jn,children:[s.jsx("span",{className:"st-mark",children:jn==="done"?s.jsx(Zn,{size:10,strokeWidth:2.5}):jn==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:jn==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ae.structured?s.jsx($y,{children:Ae.items.map((Ke,Ze)=>s.jsxs(Ry,{children:[s.jsx("dt",{children:Ke.label}),s.jsx("dd",{children:Ke.value})]},Ze))}):s.jsxs(rh,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:zt?s.jsx(Ci,{size:16}):Ue?s.jsx(hs,{size:16}):s.jsx(Zn,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:ye.lead}),s.jsx("span",{className:"on-msg",children:Ae.message})]})]}),s.jsxs(rs,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(sn,{type:"button",$variant:"ghost",$copied:dt==="report",onClick:()=>bn("report",Ae.message),title:"Copiar saída completa da tarefa",children:[dt==="report"?s.jsx(Zn,{size:13}):s.jsx(oi,{size:13}),s.jsx("span",{children:dt==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[R.taskRef&&!Ue&&s.jsxs(sn,{type:"button",onClick:()=>ar(R.taskRef,R.paramsRef||{}),children:[s.jsx(Ru,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(sn,{type:"button",$variant:"primary",onClick:xn,children:"Fechar"})]})]})]})})})(),Ut&&s.jsx(ii,{onClick:()=>vt(!1),children:s.jsxs(ai,{onClick:A=>A.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(li,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ci,{$tone:"danger",children:s.jsx(Iu,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Jr,{type:"button",onClick:()=>vt(!1),"aria-label":"Fechar",children:s.jsx(us,{size:15})})})]}),s.jsxs(ru,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ce(X.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:X.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:ce(X.sector_name||"N/D")})]})]}),s.jsx(ns,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(rs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:le.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(sn,{type:"button",onClick:()=>vt(!1),children:"Cancelar"}),s.jsx(sn,{type:"button",$variant:"danger",onClick:async()=>{vt(!1),W&&await W(X.id)},children:"Confirmar remoção"})]})]})]})}),S.open&&s.jsx(ii,{onClick:()=>!S.busy&&!S.ending&&Se(A=>({...A,open:!1})),children:s.jsxs(ai,{onClick:A=>A.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[s.jsxs(li,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ci,{$tone:"brand",children:s.jsx(Ra,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:S.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ce(X.hostname)}),s.jsx("span",{children:"·"}),s.jsxs("span",{className:"m-mono",children:["ID ",za(((Je=S.connection)==null?void 0:Je.rustdesk_id)||(U==null?void 0:U.rustdesk_id))]})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Jr,{type:"button",onClick:()=>Se(A=>({...A,open:!1})),"aria-label":"Fechar",children:s.jsx(us,{size:15})})})]}),S.error&&s.jsx(ns,{$tone:"danger",children:S.error}),S.step==="CONFIRM"?s.jsxs("form",{onSubmit:yn,style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs(ru,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ce(X.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"RustDesk ID"}),s.jsx("span",{className:"ts-v",children:za(U==null?void 0:U.rustdesk_id)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Servidor"}),s.jsx("span",{className:"ts-v",children:(U==null?void 0:U.server_host)||"Self-Hosted"})]})]}),s.jsxs(hy,{children:[s.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),s.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:S.reason,onChange:A=>Se(ee=>({...ee,reason:A.target.value}))})]}),s.jsx(ns,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),s.jsxs(rs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:le.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(sn,{type:"button",disabled:S.busy,onClick:()=>Se(A=>({...A,open:!1})),children:"Cancelar"}),s.jsx(sn,{type:"submit",$variant:"primary",disabled:S.busy,"data-remote-confirm-connect":"true",children:S.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsx(ns,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),s.jsxs(gy,{children:[s.jsxs("a",{className:"ra-launch-primary",href:((br=S.connection)==null?void 0:br.launch_uri)||"#","data-remote-launch-uri":((Pr=S.connection)==null?void 0:Pr.launch_uri)||"",children:[s.jsx(Ra,{size:14}),s.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),s.jsx("a",{className:"ra-launch-secondary",href:((_o=S.connection)==null?void 0:_o.fallback_uri)||"#",children:s.jsx("span",{children:"Abrir rustdesk://"})})]}),s.jsxs(my,{children:[s.jsxs("div",{className:"rc-row",children:[s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"ID da estação"}),s.jsx("div",{className:"rc-v",children:za((Io=S.connection)==null?void 0:Io.rustdesk_id)})]}),s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"Servidor institucional"}),s.jsx("div",{className:"rc-v",children:((nt=S.connection)==null?void 0:nt.server_host)||"—"})]})]}),s.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[s.jsxs("div",{children:[s.jsxs("div",{className:"rc-k",children:[s.jsx(E1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),s.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:S.showPassword?(($o=S.connection)==null?void 0:$o.session_password)||"—":"••••••••••••••••••••"})]}),s.jsxs("div",{className:"rc-btns",children:[s.jsxs(sn,{type:"button",onClick:()=>Se(A=>({...A,showPassword:!A.showPassword})),children:[S.showPassword?s.jsx(dm,{size:13}):s.jsx(um,{size:13}),s.jsx("span",{children:S.showPassword?"Ocultar":"Mostrar"})]}),s.jsxs(sn,{type:"button",$copied:S.copiedPass,onClick:()=>{var A,ee;(A=S.connection)!=null&&A.session_password&&((ee=navigator.clipboard)==null||ee.writeText(S.connection.session_password).catch(()=>{}),Se(ye=>({...ye,copiedPass:!0})),setTimeout(()=>Se(ye=>({...ye,copiedPass:!1})),1800))},children:[S.copiedPass?s.jsx(Zn,{size:13}):s.jsx(oi,{size:13}),s.jsx("span",{children:S.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),s.jsxs(rs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:le.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(sn,{type:"button",disabled:S.ending,onClick:()=>Se(A=>({...A,open:!1})),children:"Manter aberta"}),s.jsxs(sn,{type:"button",$variant:"danger",disabled:S.ending,"data-remote-end-session":"true",onClick:()=>{var A;return $t((A=S.session)==null?void 0:A.session_uuid)},children:[s.jsx(yi,{size:13}),s.jsx("span",{children:S.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const sh=86400,Ly=180,Oy=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],gt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},gv="#2563EB",bi="#0F766E",xv="#475569";function ou(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return"<1M";const a=Math.floor(o/60);if(a<60)return`${a}M`;const l=Math.floor(a/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function yv(t,o=14){const a=String(t||"ESTAÇÃO").trim();if(a.length<=o)return a;const l=a.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,o-d.length-1);return`${a.slice(0,p)}…${d}`}return`${a.slice(0,o-1)}…`}function hm(t,o=Date.now()){const a=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(t==null?void 0:t.health_status)?t.health_status:"NORMAL",l=a==="OFFLINE",d=t!=null&&t.last_seen_at?Date.parse(t.last_seen_at):NaN,p=Number.isFinite(d),h=l&&p?Math.max(0,Math.floor((o-d)/1e3)):null,g=!!(l&&p&&h>=sh),y=Wu(t==null?void 0:t.agent_version,"2.3.0"),P=t==null?void 0:t.idle_seconds,z=!l&&!y&&P!==null&&P!==void 0&&Number.isFinite(Number(P)),L=z?Math.max(0,Math.floor(Number(P))):null,F=!!(z&&L>=Ly),te=!!(z&&L>=sh),ne=Math.max(0,Math.floor(Number((t==null?void 0:t.pending_messages_count)||0))),Q=g?"OFFLINE_24H":a,O=gt[Q]||gt.NORMAL;let W="ONLINE",j="ONLINE";if(a==="CRITICAL")W="CRÍTICO",j="CRÍTICO";else if(a==="WARNING")W="ATENÇÃO",j="ATENÇÃO";else if(l)if(p){const re=ou(h);W=`OFFLINE · ${re}`,j=g?`OFF · ${re}`:`OFFLINE · ${re}`}else W="OFFLINE",j="OFFLINE";else F&&(W="ONLINE · OCIOSO",j="OCIOSO");let $=15;return a==="CRITICAL"?$=90:g?$=72:a==="WARNING"?$=58:l?$=34:F&&($=24),ne>0&&($+=50+Math.min(20,ne*4)),{rawHealth:a,visualKey:Q,visual:O,isOnline:!l,isOffline:l,isOffline24h:g,hasValidLastSeen:p,offlineSeconds:h,offlineDurationShort:l&&p?ou(h):null,hasReliableIdle:z,idleSeconds:L,idleDurationShort:z&&L>=60?ou(L):null,isOnlineIdle:F,isIdle24h:te,pendingMessages:ne,statusLabel:W,compactStatusLabel:j,priority:$}}function Fy(t,o="ALL",a=Date.now()){if(!o||o==="ALL")return!0;const l=hm(t,a);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function Dy(t=[],o=Date.now()){const a={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of t){const d=hm(l,o);a.total+=1,d.isOnline&&(a.online+=1),d.rawHealth==="NORMAL"?a.normal+=1:d.rawHealth==="WARNING"?a.warning+=1:d.rawHealth==="CRITICAL"?a.critical+=1:d.rawHealth==="OFFLINE"&&(a.offline+=1),d.isOffline24h&&(a.offline24h+=1),d.hasReliableIdle&&(a.supportsIdleCount+=1),d.isOnlineIdle&&(a.idle+=1),d.pendingMessages>0&&(a.withMessages+=1,a.totalPendingMessages+=d.pendingMessages)}return a}const ds="__NO_NEIGHBORHOOD__",By=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],ih={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function ko(t){return ce(String((t==null?void 0:t.neighborhood)||"").trim())}function ms(t){return ko(t)||ds}function Pa(t){return t===ds?"Sem bairro":t}function ah(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Hy=_i`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Uy=_.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,Vy=_.button`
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
    background: ${({$dotColor:t})=>t||gt.CRITICAL.accent};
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
`,Wy=_.div`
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
`,lh=_.button`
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
`,Gy=_.div`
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
  animation: ${Hy} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,qy=_.div`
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
`,Yy=_.button`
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
`,Ky=_.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
`,ch=_.button`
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
    background: ${gt.CRITICAL.accent};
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
`,Qy=_.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Xy=_.div`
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
`,Jy=_.button`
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
    color: ${gt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${gt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${bi};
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
`,Zy=_.div`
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
`,eb=_.div`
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
`;function tb({units:t=[],selectedUnitId:o=null,neighborhoodFilter:a="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Te,He,Ce;const[p,h]=k.useState(!1),[g,y]=k.useState(""),[P,z]=k.useState(0),L=k.useRef(null),F=k.useRef(null),te=k.useMemo(()=>t.find(C=>Number(C.id)===Number(o))||t[0]||null,[t,o]),ne=k.useMemo(()=>{var R,G;const C=new Map;for(const b of t){const M=ms(b),me=C.get(M)||{key:M,label:Pa(M),count:0,criticalCount:0,totalMachines:0};me.count+=1,me.criticalCount+=Number(((R=b.summary)==null?void 0:R.CRITICAL)||0),me.totalMachines+=Number(((G=b.summary)==null?void 0:G.total)||0),C.set(M,me)}return[...C.values()].sort((b,M)=>b.key===ds?1:M.key===ds?-1:b.label.localeCompare(M.label,"pt-BR"))},[t]),Q=k.useMemo(()=>a==="ALL"?"ALL":ne.some(C=>C.key===a)?a:"ALL",[a,ne]),O=k.useMemo(()=>Q==="ALL"?t:t.filter(C=>ms(C)===Q),[t,Q]),W=k.useMemo(()=>{const C=ah(g.trim());return C?O.filter(R=>ah(`${ce(R.name)} ${R.code||""} ${ko(R)} ${ih[R.unit_type]||R.unit_type||""}`).includes(C)):O},[O,g]),j=k.useMemo(()=>{if(!(Q==="ALL"&&!g.trim()&&ne.length>1))return[{key:"FLAT",label:null,items:W}];const R=new Map;for(const G of W){const b=ms(G);R.has(b)||R.set(b,{key:b,label:Pa(b),items:[]}),R.get(b).items.push(G)}return[...R.values()].sort((G,b)=>G.key===ds?1:b.key===ds?-1:G.label.localeCompare(b.label,"pt-BR"))},[W,Q,g,ne.length]),$=k.useMemo(()=>j.flatMap(C=>C.items),[j]);k.useEffect(()=>{if(!p)return;const C=R=>{L.current&&!L.current.contains(R.target)&&h(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p]),k.useEffect(()=>{const C=R=>{var G,b;if((R.ctrlKey||R.metaKey)&&R.key.toLowerCase()==="k"){const M=String(((G=document.activeElement)==null?void 0:G.tagName)||"").toLowerCase();if(!!((b=document.activeElement)!=null&&b.closest('[role="dialog"]'))&&(M==="input"||M==="textarea"||M==="select"))return;R.preventDefault(),h(se=>!se)}else R.key==="Escape"&&p&&h(!1)};return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[p]),k.useEffect(()=>{if(p){const C=$.findIndex(R=>Number(R.id)===Number(o));z(C>=0?C:0),setTimeout(()=>{var R;return(R=F.current)==null?void 0:R.focus()},20)}else y("")},[p]),k.useEffect(()=>{z(0)},[Q,g]);const re=C=>{C&&(d&&d(C.id),h(!1))},H=C=>{if(O.length<=1)return;const R=O.findIndex(b=>Number(b.id)===Number(o)),G=R<0?0:(R+C+O.length)%O.length;d&&d(O[G].id)},ie=C=>{if(C.key==="ArrowDown")C.preventDefault(),$.length>0&&z(R=>(R+1)%$.length);else if(C.key==="ArrowUp")C.preventDefault(),$.length>0&&z(R=>(R-1+$.length)%$.length);else if(C.key==="Enter"){C.preventDefault();const R=$[P];R&&re(R)}else C.key==="Escape"&&(C.preventDefault(),h(!1))},U=Q!=="ALL"?Pa(Q):ko(te)||"Todas",pe=ce((te==null?void 0:te.name)||"Selecionar unidade"),S=Number(((Te=te==null?void 0:te.summary)==null?void 0:Te.total)||0),Se=Number(((He=te==null?void 0:te.summary)==null?void 0:He.CRITICAL)||0)>0,Re=Number(((Ce=te==null?void 0:te.summary)==null?void 0:Ce.OFFLINE_24H)||0)>0,Ee=Se?gt.CRITICAL.accent:Re?gt.OFFLINE_24H.accent:null,ae=O.findIndex(C=>Number(C.id)===Number(o)),Pe=Q==="ALL"?"todas as unidades":`bairro ${Pa(Q)}`;return s.jsxs(Uy,{ref:L,"data-unit-picker":"root",children:[s.jsxs(Vy,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:Q!=="ALL",$dotColor:Ee,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${pe} · ${U} (${S} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(C=>!C),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(Tu,{size:12}),s.jsx("span",{children:U})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:pe}),s.jsx("span",{className:"p-cnt",children:S}),Ee&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(Ja,{size:13})})]}),O.length>1&&s.jsxs(Wy,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(lh,{type:"button","data-unit-picker":"prev",onClick:()=>H(-1),title:`Unidade anterior em ${Pe} (${ae>=0?`${ae+1}/${O.length}`:O.length})`,"aria-label":`Unidade anterior em ${Pe}`,children:s.jsx(Xu,{size:13})}),s.jsx(lh,{type:"button","data-unit-picker":"next",onClick:()=>H(1),title:`Próxima unidade em ${Pe} (${ae>=0?`${ae+1}/${O.length}`:O.length})`,"aria-label":`Próxima unidade em ${Pe}`,children:s.jsx($u,{size:13})})]}),p&&s.jsxs(Gy,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(qy,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(lm,{size:14})}),s.jsx("input",{ref:F,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:g,onChange:C=>y(C.target.value),onKeyDown:ie}),g&&s.jsx(Yy,{type:"button",onClick:()=>y(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(us,{size:13})})]}),s.jsxs(Ky,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(ch,{type:"button",role:"tab","aria-selected":Q==="ALL","data-neighborhood-chip":"ALL",$active:Q==="ALL",onClick:()=>l&&l("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:t.length})]}),ne.map(C=>{const R=Q===C.key;return s.jsxs(ch,{type:"button",role:"tab","aria-selected":R,"data-neighborhood-chip":C.key,$active:R,onClick:()=>l&&l(R?"ALL":C.key),title:`${C.label}: ${C.count} ${C.count===1?"unidade":"unidades"} (${C.totalMachines} PCs)`,children:[C.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:C.label}),s.jsx("span",{className:"n-cnt",children:C.count})]},C.key)})]}),s.jsx(Qy,{role:"listbox","aria-label":"Lista de unidades de saúde",children:$.length===0?s.jsxs(Zy,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{y(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):j.map(C=>s.jsxs(Bt.Fragment,{children:[C.label&&s.jsxs(Xy,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(Tu,{size:11}),s.jsx("span",{children:C.label})]}),s.jsxs("span",{className:"g-cnt",children:[C.items.length," ",C.items.length===1?"unidade":"unidades"]})]}),C.items.map(R=>{var Oe,dt,St,_t;const G=$.findIndex(Jt=>Number(Jt.id)===Number(R.id)),b=Number(R.id)===Number(o),M=G===P,me=ce(R.name),se=ko(R),ge=ih[R.unit_type]||R.unit_type||"USF",ue=Number(((Oe=R.summary)==null?void 0:Oe.total)||0),Z=Number(((dt=R.summary)==null?void 0:dt.CRITICAL)||0),fe=Number(((St=R.summary)==null?void 0:St.OFFLINE_24H)||0),Ne=Number(((_t=R.summary)==null?void 0:_t.pending_messages)||0);return s.jsxs(Jy,{type:"button",role:"option","aria-selected":b,"data-unit-option":R.id,$selected:b,$highlighted:M,onMouseEnter:()=>z(G),onClick:()=>re(R),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:me})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:ge}),R.code&&s.jsxs("span",{children:["· ",R.code]}),!C.label&&se&&s.jsxs("span",{children:["· ",se]})]})]}),s.jsxs("div",{className:"u-right",children:[Z>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${Z} em estado crítico`,children:["● ",Z]}),fe>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${fe} offline há mais de 24h`,children:[s.jsx(hs,{size:10}),fe]}),Ne>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${Ne} mensagem(ns) pendente(s)`,children:[s.jsx(xi,{size:10}),Ne]}),s.jsxs("span",{className:"u-pcs",children:[ue," ",ue===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:b&&s.jsx(Zn,{size:13,strokeWidth:2.4})})]})]},R.id)})]},C.key))}),s.jsxs(eb,{children:[s.jsxs("span",{children:[$.length," de ",t.length," ",t.length===1?"unidade":"unidades"," · ",ne.length," ",ne.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const nb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],su=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],rb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function uh(t,o="SETOR"){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function dh(t,o=""){const a=String((t==null?void 0:t.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(a))return a;const l=`${(t==null?void 0:t.code)||""} ${(t==null?void 0:t.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(t==null?void 0:t.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(t==null?void 0:t.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(t==null?void 0:t.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(t==null?void 0:t.id)===3?"FARM":"ADM"}const ob=_.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,sb=_.div`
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
`,ib=_.div`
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
`,ab=_.button`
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
`,fh=_.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,os=_.button`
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
`,lb=_.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,ss=_.div`
  display: grid;
  grid-template-columns: ${({$cols:t})=>t||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,an=_.div`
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
`,cb=_.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,ub=_.button`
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
`,iu=_.label`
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
`,db=_.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,fb=_.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,di=_.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
`,pb=_.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,ph=_.button`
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
`;function hb({isOpen:t,initialMode:o="CREATE_UNIT",units:a=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:h,onCreateUnit:g,onUpdateUnit:y,onDeleteUnit:P,onCreateSector:z,onUpdateSector:L,onDeleteSector:F,onApplyCorporateTemplate:te=null,onReorganizeUnitLayout:ne=null,defaultFloorLevel:Q=1}){var et;const[O,W]=k.useState(o),[j,$]=k.useState(!1),[re,H]=k.useState(""),[ie,U]=k.useState(""),[pe,S]=k.useState(""),[Se,Re]=k.useState(!1),[Ee,ae]=k.useState("USF"),[Pe,Te]=k.useState(""),[He,Ce]=k.useState(""),[C,R]=k.useState(!0),[G,b]=k.useState(""),M=k.useMemo(()=>{const V=new Set(By);for(const We of a){const xt=ko(We);xt&&V.add(xt)}return[...V].sort((We,xt)=>We.localeCompare(xt,"pt-BR"))},[a]),[me,se]=k.useState(""),[ge,ue]=k.useState(""),[Z,fe]=k.useState(!1),[Ne,Oe]=k.useState("CONS"),[dt,St]=k.useState(1),[_t,Jt]=k.useState(!0),[Le,ct]=k.useState(!0),[ln,Ht]=k.useState(!1),[Ut,vt]=k.useState(""),[kt,It]=k.useState(""),[Hn,cn]=k.useState("9"),[xn,ft]=k.useState("5"),[Zt,yn]=k.useState(""),$t=k.useMemo(()=>a.filter(V=>Number(V.id)!==Number(l==null?void 0:l.id)),[a,l]),Rt=k.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(V=>Number(V.id)!==Number(d==null?void 0:d.id)),[l,d]),pt=k.useMemo(()=>d?p.filter(V=>Number(V.sector_id)===Number(d.id)).length:0,[p,d]),tt=Number(((et=l==null?void 0:l.summary)==null?void 0:et.total)??p.length??0),bn=l==null?void 0:l.id,X=d==null?void 0:d.id;if(k.useEffect(()=>{var V,We;t&&(W(o),H(""),$(!1),o==="CREATE_UNIT"?(U(""),S(""),Re(!1),ae("USF"),Te(""),Ce(""),R(!0)):o==="EDIT_UNIT"&&l?(U(ce(l.name||"")),S(l.code||""),Re(!0),ae(l.unit_type||"USF"),Te(ko(l)),Ce(ce(l.address||""))):o==="DELETE_UNIT"?b((V=$t[0])!=null&&V.id?String($t[0].id):""):o==="CREATE_SECTOR"?(se(""),ue(""),fe(!1),Oe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),St(Math.max(1,Number(Q||1))),Jt(!0),ct(!0),Ht(!1),vt(""),It(""),cn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),ft((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&d?(se(ce(d.name||"")),ue(d.code||""),fe(!0),Oe(dh(d,l==null?void 0:l.unit_type)),St(Math.max(1,Number(d.floor_level||1))),Jt(!1),Ht(!1),vt(String(d.bounds_x??0)),It(String(d.bounds_z??0)),cn(String(d.width_3d??9)),ft(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&yn((We=Rt[0])!=null&&We.id?String(Rt[0].id):""))},[t,o,bn,X]),!t)return null;const vn=V=>{var We,xt;H(""),W(V),V==="CREATE_UNIT"?(U(""),S(""),Re(!1),ae("USF"),Te(""),Ce(""),R(!0)):V==="EDIT_UNIT"&&l?(U(ce(l.name||"")),S(l.code||""),Re(!0),ae(l.unit_type||"USF"),Te(ko(l)),Ce(ce(l.address||""))):V==="DELETE_UNIT"?b((We=$t[0])!=null&&We.id?String($t[0].id):""):V==="CREATE_SECTOR"?(se(""),ue(""),fe(!1),Oe((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),St(Math.max(1,Number(Q||1))),Jt(!0),ct(!0),Ht(!1),vt(""),It(""),cn((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),ft((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):V==="EDIT_SECTOR"&&d?(se(ce(d.name||"")),ue(d.code||""),fe(!0),Oe(dh(d,l==null?void 0:l.unit_type)),St(Math.max(1,Number(d.floor_level||1))),Jt(!1),Ht(!1),vt(String(d.bounds_x??0)),It(String(d.bounds_z??0)),cn(String(d.width_3d??9)),ft(String(d.depth_3d??5))):V==="DELETE_SECTOR"&&yn((xt=Rt[0])!=null&&xt.id?String(Rt[0].id):"")},un=async V=>{V.preventDefault(),H(""),$(!0);try{O==="CREATE_UNIT"?await g({name:ie,code:pe,unit_type:Ee,neighborhood:Pe,address:He,create_default_sectors:C,corporate_template:Ee==="SEDE"?C:!1}):O==="EDIT_UNIT"&&l?await y(l.id,{name:ie,code:pe,unit_type:Ee,neighborhood:Pe,address:He}):O==="DELETE_UNIT"&&l?await P(l.id,{target_unit_id:G?Number(G):void 0}):O==="CREATE_SECTOR"&&l?await z(l.id,{name:me,code:ge,room_theme:Ne,floor_level:Number(dt||1),auto_size:Le,...Le?{}:{width_3d:Number(Hn||9),depth_3d:Number(xn||5)},..._t?{}:{bounds_x:Ut===""?void 0:Number(Ut),bounds_z:kt===""?void 0:Number(kt)}}):O==="EDIT_SECTOR"&&d?await L(d.id,{name:me,code:ge,room_theme:Ne,floor_level:Number(dt||1),width_3d:Number(Hn||9),depth_3d:Number(xn||5),bounds_x:Ut===""?void 0:Number(Ut),bounds_z:kt===""?void 0:Number(kt)}):O==="DELETE_SECTOR"&&d&&await F(d.id,{target_sector_id:Zt?Number(Zt):void 0}),h()}catch(We){H((We==null?void 0:We.message)||"Não foi possível concluir a operação.")}finally{$(!1)}},wn=O==="EDIT_SECTOR"||O==="DELETE_SECTOR",Sn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ce((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ce((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ce((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ce((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ce((d==null?void 0:d.name)||"")}`}[O];return s.jsx(ob,{onClick:()=>!j&&h(),children:s.jsxs(sb,{onClick:V=>V.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(ib,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ce(l.code):"RMM"]}),s.jsx("div",{className:"m-title",children:Sn})]}),s.jsx(ab,{type:"button",onClick:()=>!j&&h(),title:"Fechar",children:"✕"})]}),wn?s.jsxs(fh,{children:[s.jsx(os,{type:"button",$active:O==="EDIT_SECTOR",onClick:()=>vn("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(os,{type:"button",$danger:!0,$active:O==="DELETE_SECTOR",onClick:()=>vn("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(fh,{children:[s.jsx(os,{type:"button",$active:O==="CREATE_UNIT",onClick:()=>vn("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&s.jsxs(s.Fragment,{children:[s.jsx(os,{type:"button",$active:O==="CREATE_SECTOR",onClick:()=>vn("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(os,{type:"button",$active:O==="EDIT_UNIT",onClick:()=>vn("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(os,{type:"button",$danger:!0,$active:O==="DELETE_UNIT",onClick:()=>vn("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(lb,{onSubmit:un,children:[re&&s.jsx(di,{$tone:"danger",children:re}),(O==="CREATE_UNIT"||O==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(ss,{$cols:"2fr 1fr",children:[s.jsxs(an,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ie,onChange:V=>{const We=V.target.value;U(We),!Se&&O==="CREATE_UNIT"&&S(uh(We,"UNI"))}})]}),s.jsxs(an,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:pe,onChange:V=>{Re(!0),S(V.target.value.toUpperCase())}})]})]}),s.jsxs(ss,{$cols:"1fr 1fr",children:[s.jsxs(an,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:Ee,onChange:V=>ae(V.target.value),children:nb.map(V=>s.jsx("option",{value:V.value,children:V.label},V.value))})]}),s.jsxs(an,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Pe,onChange:V=>Te(V.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:M.map(V=>s.jsx("option",{value:V},V))})]})]}),s.jsxs(an,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:He,onChange:V=>Ce(V.target.value)})]}),O==="CREATE_UNIT"&&s.jsxs(iu,{children:[s.jsx("input",{type:"checkbox",checked:C,onChange:V=>R(V.target.checked)}),s.jsx("span",{children:Ee==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),O==="EDIT_UNIT"&&l&&te&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",s.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),s.jsx("button",{type:"button",disabled:j,onClick:async()=>{$(!0),H("");try{await te(l.id),h()}catch(V){H((V==null?void 0:V.message)||"Falha ao aplicar planta empresarial.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),O==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&ne&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),s.jsx("button",{type:"button",disabled:j,"data-modal-reorganize":"true",onClick:async()=>{$(!0),H("");try{await ne(l.id),h()}catch(V){H((V==null?void 0:V.message)||"Falha ao reorganizar corredores da planta.")}finally{$(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),O==="DELETE_UNIT"&&l&&s.jsxs(s.Fragment,{children:[$t.length===0?s.jsxs(di,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:ce(l.name)}),"."]}):s.jsxs(di,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:ce(l.name)})," possui"," ",s.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[tt," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),$t.length>0&&tt>0&&s.jsxs(an,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:G,onChange:V=>b(V.target.value),required:!0,children:$t.map(V=>s.jsxs("option",{value:V.id,children:["[",V.code,"] ",ce(V.name)]},V.id))})]})]}),(O==="CREATE_SECTOR"||O==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(ss,{$cols:"2fr 1fr",children:[s.jsxs(an,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:me,onChange:V=>{const We=V.target.value;se(We),!Z&&O==="CREATE_SECTOR"&&ue(uh(We,"SETOR"))}})]}),s.jsxs(an,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:ge,onChange:V=>{fe(!0),ue(V.target.value.toUpperCase())}})]})]}),s.jsx(ss,{$cols:"1fr",children:s.jsxs(an,{children:[s.jsxs("label",{children:["Pavimento (Andar)",s.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),s.jsx("select",{value:dt,onChange:V=>St(Number(V.target.value)),children:rb.map(V=>s.jsx("option",{value:V.value,children:V.label},V.value))})]})}),s.jsxs(an,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),s.jsx(cb,{children:((l==null?void 0:l.unit_type)==="SEDE"?su:[...su.filter(V=>V.group==="CLINIC"),...su.filter(V=>V.group==="CORP")]).map(V=>s.jsxs(ub,{type:"button",$selected:Ne===V.value,onClick:()=>Oe(V.value),children:[s.jsx("div",{className:"t-code",children:V.value}),s.jsx("div",{className:"t-name",children:V.label}),s.jsx("div",{className:"t-desc",children:V.desc})]},V.value))})]}),s.jsx(fb,{type:"button",onClick:()=>Ht(V=>!V),children:ln?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),ln&&s.jsxs(db,{children:[O==="CREATE_SECTOR"&&s.jsxs(iu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:_t,onChange:V=>Jt(V.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),O==="CREATE_SECTOR"&&s.jsxs(iu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:Le,onChange:V=>ct(V.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(ss,{$cols:"repeat(2, 1fr)",children:[s.jsxs(an,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:Hn,disabled:O==="CREATE_SECTOR"&&Le,onChange:V=>cn(V.target.value)})]}),s.jsxs(an,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:xn,disabled:O==="CREATE_SECTOR"&&Le,onChange:V=>ft(V.target.value)})]})]}),(!_t||O==="EDIT_SECTOR")&&s.jsxs(ss,{$cols:"repeat(2, 1fr)",children:[s.jsxs(an,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Ut,placeholder:"-4.5, 4.5, 13.5...",onChange:V=>vt(V.target.value)})]}),s.jsxs(an,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:kt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:V=>It(V.target.value)})]})]})]})]}),O==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[Rt.length===0&&pt>0?s.jsxs(di,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:ce(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[pt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(di,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:ce(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:ce((l==null?void 0:l.name)||"")}),"?",pt>0?` Os ${pt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Rt.length>0&&pt>0&&s.jsxs(an,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:Zt,onChange:V=>yn(V.target.value),required:!0,children:Rt.map(V=>s.jsxs("option",{value:V.id,children:["[",V.code,"] ",ce(V.name)]},V.id))})]})]}),s.jsxs(pb,{children:[s.jsx(ph,{type:"button",onClick:()=>!j&&h(),disabled:j,children:"Cancelar"}),s.jsx(ph,{type:"submit",$variant:O==="DELETE_UNIT"||O==="DELETE_SECTOR"?"danger":"primary",disabled:j||O==="DELETE_UNIT"&&$t.length===0||O==="DELETE_SECTOR"&&Rt.length===0&&pt>0,children:j?"Processando...":O==="CREATE_UNIT"?"Criar Unidade":O==="EDIT_UNIT"?"Salvar Unidade":O==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":O==="CREATE_SECTOR"?"Criar Setor 3D":O==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const La=.38,hh=.35,mm=1.24,mb=.18,gb=3.25;function nr(t){const o=Math.round(Number((t==null?void 0:t.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function gm(t=1){return(Math.max(1,Math.round(Number(t||1))||1)-1)*gb}function is(t=[]){const o=new Set;for(const a of t)o.add(nr(a));return o.size===0?[1]:Array.from(o).sort((a,l)=>a-l)}function xm(t){const o=Number(t.bounds_x||0),a=Number(t.bounds_z||0),l=Number(t.width_3d||9),d=Number(t.depth_3d||5),p=l/2,h=d/2,g=nr(t);return{id:Number(t.id),name:t.name||t.code||`Setor ${t.id}`,roomTheme:String(t.room_theme||"").trim().toUpperCase(),floorLevel:g,floorY:gm(g),bx:o,bz:a,w:l,d,hw:p,hd:h,x0:o-p,x1:o+p,z0:a-h,z1:a+h}}function vi(t,o,a,l){return Math.min(o,l)-Math.max(t,a)}function au(t,o,a=[]){const l=a.map(([h,g])=>[Math.max(t,h),Math.min(o,g)]).filter(([h,g])=>g-h>.04).sort((h,g)=>h[0]-g[0]),d=[];let p=t;for(const[h,g]of l)h-p>.04&&d.push([p,h]),p=Math.max(p,g);return o-p>.04&&d.push([p,o]),d}function ym(t=[],o=1){var W;if(!t.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const a=t.map(xm),l=((W=a[0])==null?void 0:W.floorLevel)||Number(o||1),d=new Map;for(const j of a){let $=!1,re=!1,H=!1,ie=!1;for(const U of a)U.id!==j.id&&(vi(j.x0,j.x1,U.x0,U.x1)>hh&&(Math.abs(U.z1-j.z0)<La&&($=!0),Math.abs(U.z0-j.z1)<La&&(re=!0)),vi(j.z0,j.z1,U.z0,U.z1)>hh&&(Math.abs(U.x1-j.x0)<La&&(H=!0),Math.abs(U.x0-j.x1)<La&&(ie=!0)));d.set(j.id,{north:$,south:re,west:H,east:ie})}const p=[...a].sort((j,$)=>j.bz-$.bz||j.bx-$.bx),h=[];for(const j of p){let $=h.find(re=>Math.abs(re.bz-j.bz)<.45);$||($={bz:j.bz,z0:j.z0,z1:j.z1,x0:j.x0,x1:j.x1,boxes:[]},h.push($)),$.boxes.push(j),$.z0=Math.min($.z0,j.z0),$.z1=Math.max($.z1,j.z1),$.x0=Math.min($.x0,j.x0),$.x1=Math.max($.x1,j.x1)}h.sort((j,$)=>j.z0-$.z0);const g=a.reduce((j,$)=>Math.min(j,$.x0),1/0),y=[];for(let j=0;j<h.length-1;j+=1){const $=h[j],re=h[j+1],H=re.z0-$.z1;H>=.8&&y.push({kind:"horizontal",x0:Math.min($.x0,re.x0),x1:Math.max($.x1,re.x1),z0:$.z1,z1:re.z0,width:H,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const P=y.length>0?Math.min(2.8,Math.max(1.8,y[0].width)):a.some(j=>j.w>=10)?2.2:2;if(h.length>=2)for(let j=0;j<h.length;j+=1){const $=h[j];if(y.some(U=>Math.abs($.z0-U.z1)<.55||Math.abs($.z1-U.z0)<.55))continue;const H=j>0&&Math.abs($.z0-h[j-1].z1)<.55,ie=j<h.length-1&&Math.abs(h[j+1].z0-$.z1)<.55;H&&!ie?y.push({kind:"horizontal",x0:Math.min(g,$.x0),x1:$.x1,z0:$.z1,z1:$.z1+P,width:P,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ie&&!H&&y.push({kind:"horizontal",x0:Math.min(g,$.x0),x1:$.x1,z0:$.z0-P,z1:$.z0,width:P,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}y.sort((j,$)=>j.z0-$.z0),y.forEach((j,$)=>{j.index=$,y.length===1?j.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":j.label=l>1?`Corredor ${$+1} (${l}º Andar)`:`Corredor ${$+1}`});const z=a.some(j=>{const $=d.get(j.id);return($==null?void 0:$.north)&&($==null?void 0:$.south)}),L=[];if(y.length>=2||y.length>=1&&z){const j=Math.min(2.5,Math.max(2,P));for(const H of y)H.x0=Math.min(H.x0,g);let $=Math.min(...y.map(H=>H.z0)),re=Math.max(...y.map(H=>H.z1));if(z)for(const H of a){const ie=d.get(H.id);ie!=null&&ie.north&&(ie!=null&&ie.south)&&($=Math.min($,H.z0),re=Math.max(re,H.z1))}L.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:g-j,x1:g,z0:$,z1:re,width:j})}const F=[...y,...L],te=[],ne=new Map;for(const j of a){const $=d.get(j.id)||{north:!1,south:!1,west:!1};let re=null;for(const H of y)if(!(vi(j.x0,j.x1,H.x0,H.x1)<.5)){if(!$.south){const ie=Math.abs(j.z1-H.z0);ie<.6&&(!re||ie<re.distance)&&(re={distance:ie,side:"north",wallSide:"south",x:(j.x0+j.x1)/2,z:j.z1,corridorIndex:H.index})}if(!$.north){const ie=Math.abs(j.z0-H.z1);ie<.6&&(!re||ie<re.distance)&&(re={distance:ie,side:"south",wallSide:"north",x:(j.x0+j.x1)/2,z:j.z0,corridorIndex:H.index})}}if(!re&&!$.west&&L.length>0){const H=L[0];Math.abs(j.x0-H.x1)<.6&&vi(j.z0,j.z1,H.z0,H.z1)>mm&&(re={distance:Math.abs(j.x0-H.x1),side:"east",wallSide:"west",x:j.x0,z:(j.z0+j.z1)/2,corridorIndex:-1})}if(re){const H={id:j.id,x:re.x,z:re.z,side:re.side,wallSide:re.wallSide,corridorIndex:re.corridorIndex};te.push(H),ne.set(j.id,H)}}let Q=!1,O="";if(z)Q=!0,O="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(a.length>=2&&te.length<a.length)Q=!0,O="Algumas salas estão sem acesso direto a um corredor.";else if(a.length>=4)for(const j of y){const $=te.filter(H=>H.corridorIndex===j.index&&H.wallSide==="south").length,re=te.filter(H=>H.corridorIndex===j.index&&H.wallSide==="north").length;if(Math.abs($-re)>=2){Q=!0,O="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:a,neighborsBySector:d,horizontalBands:y,transversalBands:L,corridorBands:F,doors:te,doorBySector:ne,hasLayoutWarning:Q,layoutWarningReason:O}}function bv(t=[],o=null,a=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=t.filter(S=>nr(S)===d),h=p.length>0?p:t,g=gm(d),y=ym(h,d),{boxes:P,horizontalBands:z,transversalBands:L,corridorBands:F,doors:te,doorBySector:ne}=y,Q=[],O=new Map,W=mb/2,j=mm/2,$=(S,Se,Re,Ee)=>{Se-S>.04&&Ee-Re>.04&&Q.push({minX:S,maxX:Se,minZ:Re,maxZ:Ee})};for(const S of P){const Se=ne.get(S.id)||null,Re=(Se==null?void 0:Se.wallSide)||null,Ee=Re==="south",ae=Re==="north",Pe=Re==="west";if(ae){const G=Se.x;$(S.x0,G-j,S.z0-W,S.z0+W),$(G+j,S.x1,S.z0-W,S.z0+W)}else $(S.x0,S.x1,S.z0-W,S.z0+W);if(Ee){const G=Se.x;$(S.x0,G-j,S.z1-W,S.z1+W),$(G+j,S.x1,S.z1-W,S.z1+W)}else $(S.x0,S.x1,S.z1-W,S.z1+W);if(Pe){const G=Se.z;$(S.x0-W,S.x0+W,S.z0,G-j),$(S.x0-W,S.x0+W,G+j,S.z1)}else $(S.x0-W,S.x0+W,S.z0,S.z1);$(S.x1-W,S.x1+W,S.z0,S.z1);const Te=S.roomTheme==="MEET";let He=S.bx,Ce=S.bz,C=S.bx,R=S.bz;Pe?(He=S.x0+Math.min(1.02,S.w*.2),Ce=S.bz,C=S.bx+S.w*.25,R=S.bz):ae?(He=Se?Se.x:S.bx,Ce=S.z0+Math.min(1.02,S.d*.22),C=Te?S.bx:He,R=S.bz+S.d*.28):(He=Se?Se.x:S.bx,Ce=S.z1-Math.min(1.02,S.d*.22),C=Te?S.bx:He,R=S.bz-S.d*.28),O.set(S.id,{sectorId:S.id,name:S.name,floorLevel:S.floorLevel,floorY:S.floorY,doorWallSide:Re,entry:[He,S.floorY+1.62,Ce],lookAt:[C,S.floorY+1.32,R],box:S})}const re=L[0]||null;for(const S of z){!!re&&Math.abs(S.x0-re.x1)<.45&&vi(S.z0,S.z1,re.z0,re.z1)>.6||$(S.x0-W,S.x0+W,S.z0,S.z1),$(S.x1-W,S.x1+W,S.z0,S.z1);const Re=P.filter(ae=>Math.abs(ae.z1-S.z0)<.45).map(ae=>[ae.x0,ae.x1]);for(const[ae,Pe]of au(S.x0,S.x1,Re))$(ae,Pe,S.z0-W,S.z0+W);const Ee=P.filter(ae=>Math.abs(ae.z0-S.z1)<.45).map(ae=>[ae.x0,ae.x1]);for(const[ae,Pe]of au(S.x0,S.x1,Ee))$(ae,Pe,S.z1-W,S.z1+W)}for(const S of L){$(S.x0-W,S.x0+W,S.z0,S.z1),$(S.x0,S.x1,S.z0-W,S.z0+W),$(S.x0,S.x1,S.z1-W,S.z1+W);const Se=[...z.filter(Re=>Math.abs(Re.x0-S.x1)<.45).map(Re=>[Re.z0,Re.z1]),...P.filter(Re=>Math.abs(Re.x0-S.x1)<.45).map(Re=>[Re.z0,Re.z1])];for(const[Re,Ee]of au(S.z0,S.z1,Se))$(S.x1-W,S.x1+W,Re,Ee)}let H=1/0,ie=-1/0,U=1/0,pe=-1/0;for(const S of P)H=Math.min(H,S.x0),ie=Math.max(ie,S.x1),U=Math.min(U,S.z0),pe=Math.max(pe,S.z1);for(const S of F)H=Math.min(H,S.x0),ie=Math.max(ie,S.x1),U=Math.min(U,S.z0),pe=Math.max(pe,S.z1);return Number.isFinite(H)||(H=-9,ie=9,U=-6,pe=6),{floorLevel:d,baseY:g,topology:y,horizontalBands:z,transversalBands:L,corridorBands:F,doors:te,wallColliders:Q,roomEntries:O,roomBoxes:P,walkBounds:{minX:H+.32,maxX:ie-.32,minZ:U+.32,maxZ:pe-.32}}}function vv(t,o,a=[],l=[],d=null){const p=d!=null?a.filter(h=>nr(h)===Number(d)):a;for(const h of p){const g=xm(h);if(t>=g.x0&&t<=g.x1&&o>=g.z0&&o<=g.z1)return{type:"SECTOR",sectorId:g.id,name:g.name,floorLevel:g.floorLevel}}for(const h of l)if(t>=h.x0&&t<=h.x1&&o>=h.z0&&o<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const xb=k.lazy(()=>Eo(()=>import("./DigitalTwin3D-DYopfY5p.js"),__vite__mapDeps([0,1])).then(t=>({default:t.DigitalTwin3D}))),yb=k.lazy(()=>Eo(()=>import("./ModelShowcase-EkEsAaRM.js"),__vite__mapDeps([2,1]))),bb=k.lazy(()=>Eo(()=>import("./InventoryView-LJdlo1pA.js"),[]).then(t=>({default:t.InventoryView}))),vb=k.lazy(()=>Eo(()=>import("./MonitoringAuditView-CXcJz5wF.js"),[]).then(t=>({default:t.MonitoringAuditView}))),wb=k.lazy(()=>Eo(()=>import("./SettingsView-DdbZPMin.js"),[]).then(t=>({default:t.SettingsView}))),Sb=k.lazy(()=>Eo(()=>import("./NetworkOverviewView-DLzPsFAF.js"),[]).then(t=>({default:t.NetworkOverviewView}))),kb=k.lazy(()=>Eo(()=>import("./MessagesInboxView-BG1bkc9o.js"),[])),jb={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function bm(t){return String(t||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function Eb(t){const o=bm(t).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Cb=_.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Nb=_.header`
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
`,_b=_.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,as=_.button`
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
`,Ib=_.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:t})=>t?"hidden":"auto"};
  background: ${({theme:t})=>t.colors.bgCanvas};
`,$b=_.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,Rb=_.div`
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
`,mh=_.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:t})=>t||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Tb=_.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;_.div`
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
`;const Ab=_.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`;_.button`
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
`;const Oa=_.button`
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
`,Mb=_.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,vo=_.span`
  width: 1px;
  height: 20px;
  background: ${({theme:t})=>t.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,zb=_.div`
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
`,Pb=_.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,Lb=_.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Ob=_.div`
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
`,Fb=_.button`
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
`,Db=_.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,lu=_.button`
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
`,Bb=_.div`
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
`,$n=_.button`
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
`,Hb=_.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Ub=_.button`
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
`,Vb=_.aside`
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
`,cu=_.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,uu=_.div`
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
`,Wb=_.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Fa=_.div`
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
`,du=_.button`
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
`,fi=_.button`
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
`,Gb=_.div`
  display: flex;
  flex-direction: column;
`,qb=_.div`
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
`,Yb=_.button`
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
`,gh=_.p`
  font-size: 0.76rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  line-height: 1.45;
`,Kb=_.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Qb=_.button`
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
`,Xb=_.footer`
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
`,Jb=_.div`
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
`,Zb=_.button`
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
`,ev=_.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,tv=_.div`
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
`,nv=_.button`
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
`,rv=_.button`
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
`,Au=_.div`
  position: fixed;
  inset: 0;
  background: ${({theme:t})=>t.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,xh=86400;function fu(t,o){if(!t)return{isInactive24h:!1,mode:null,seconds:0};const a=t.health_status==="OFFLINE",l=t.last_seen_at?Math.max(0,Math.floor((o-new Date(t.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(t.idle_seconds||0)));return a&&l>=xh?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!a&&d>=xh?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:a?l:d}}function ls(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return`${o}s`;const a=Math.floor(o/60);if(a<60)return`${a}m`;const l=Math.floor(a/60);return l<24?`${l}h ${a%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Mu="rmm.authToken";function yh(){try{return window.sessionStorage.getItem(Mu)||null}catch{return null}}function pu(t){try{t?window.sessionStorage.setItem(Mu,t):window.sessionStorage.removeItem(Mu)}catch{}}function ov(){const t=k.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return t?s.jsxs(Wa,{theme:le,children:[s.jsx(Ga,{}),s.jsx(k.Suspense,{fallback:s.jsx(Au,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(yb,{angle:t.angle})})]}):s.jsx(sv,{})}function sv(){var Ss,ks,Ro,js,Es,Cs;const[t,o]=k.useState({token:null,user:null,checking:!0}),[a,l]=k.useState(""),[d,p]=k.useState({open:!1,busy:!1,resultMsg:""}),[h,g]=k.useState([]),[y,P]=k.useState(1),[z,L]=k.useState([]),[F,te]=k.useState("MAP"),[ne,Q]=k.useState(null),[O,W]=k.useState(null),[j,$]=k.useState(null),[re,H]=k.useState(null),[ie,U]=k.useState(null),[pe,S]=k.useState(null),[Se,Re]=k.useState(null),[Ee,ae]=k.useState(null),[Pe,Te]=k.useState(null),[He,Ce]=k.useState(null),[C,R]=k.useState([]),[G,b]=k.useState([]),[M,me]=k.useState([]),[se,ge]=k.useState(!1),[ue,Z]=k.useState("ISO"),[fe,Ne]=k.useState("ALL"),[Oe,dt]=k.useState(0),St=k.useRef(ue);St.current=ue;const[_t,Jt]=k.useState(()=>{var x;try{const D=window.localStorage.getItem("rmm.twinQuality");if(D==="FAST"||D==="BALANCED"||D==="HIGH")return D;const E=Number(((x=window.navigator)==null?void 0:x.hardwareConcurrency)||8);return E<=2?"FAST":E<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Le,ct]=k.useState("ALL"),[ln,Ht]=k.useState(null),[Ut,vt]=k.useState(0),[kt,It]=k.useState(0),[Hn,cn]=k.useState(null),[xn,ft]=k.useState(null),[Zt,yn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[$t,Rt]=k.useState(""),[pt,tt]=k.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[bn,X]=k.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),vn=k.useRef(y),un=k.useRef(Ee);k.useEffect(()=>{vn.current=y},[y]),k.useEffect(()=>{un.current=Ee},[Ee]);const[wn,Sn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});k.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",wn||"ALL")}catch{}},[wn]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",pt?"1":"0")}catch{}},[pt]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Zt?"1":"0")}catch{}},[Zt]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",bn?"1":"0")}catch{}},[bn]);const[et,V]=k.useState(Date.now()),[We,xt]=k.useState(()=>Date.now()),[qt,Co]=k.useState({furniture:!0,labels:!0}),[or,xr]=k.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Rn=k.useCallback((x="")=>{const D=yh();D&&De.logout(D),pu(null),o({token:null,user:null,checking:!1}),ge(!1),g([]),L([]),te("MAP"),Ce(null),R([]),me([]),l(x)},[]),Un=k.useCallback(async()=>{if(t.token)try{await De.downloadAgentInstaller(t.token)}catch(x){(x==null?void 0:x.status)===401&&Rn("Sua sessão expirou. Faça login novamente.")}},[t.token,Rn]),No=k.useCallback(async(x,D)=>{const E=await De.login(x,D);return pu(E.token),l(""),o({token:E.token,user:E.user,checking:!1}),E},[]);k.useEffect(()=>{const x=yh();if(!x){o({token:null,user:null,checking:!1});return}De.getMe(x).then(D=>{o({token:x,user:D.user,checking:!1})}).catch(()=>{pu(null),o({token:null,user:null,checking:!1})})},[]);const en=((Ss=t.user)==null?void 0:Ss.role)==="ADMIN_N2"||((ks=t.user)==null?void 0:ks.role)==="TECH_N1",Vn=(x,D=null)=>{xr({isOpen:!0,mode:x,targetSector:D})},sr=()=>{xr(x=>({...x,isOpen:!1}))};k.useEffect(()=>{const x=setInterval(()=>V(Date.now()),1e3),D=setInterval(()=>xt(Date.now()),3e4);return()=>{clearInterval(x),clearInterval(D)}},[]);const ir=x=>{Co(D=>({...D,[x]:!D[x]}))},Xe=k.useCallback(async(x,D,E)=>{var B;try{const[oe,be,Me,Lt]=await Promise.all([De.getUnits(x),De.getMachines(x),De.getTaskCatalog(x),De.getAlerts(x)]),rt=be.machines||[],An=rt.filter(Sr=>Number(Sr.unit_id)===Number(D));g(oe.units||[]),L(rt),b(Me.tasks||[]),me(Lt.alerts||[]);const Gn=E&&An.some(Sr=>Sr.id===Number(E))?E:((B=An[0])==null?void 0:B.id)||null;if(Gn){const[Sr,To]=await Promise.all([De.getMachineDiagnostics(x,Gn),De.getMachineMessages(x,Gn).catch(()=>({messages:[]}))]);Ce(Sr),R(To.messages||[])}else Ce(null),R([])}catch(oe){if((oe==null?void 0:oe.status)===401){Rn("Sua sessão expirou. Faça login novamente.");return}throw oe}},[Rn]);k.useEffect(()=>{t.token&&De.getAgentVersionInfo().then(x=>Q(x)).catch(()=>{})},[t.token]),k.useEffect(()=>{if(!t.token)return;const x=t.token,D=c1(x,{onConnect:()=>ge(!0),onDisconnect:()=>ge(!1),onMachineUpdated:E=>{const B=Number(vn.current),oe=Number(E.unit_id),be=B>0&&oe===B;L(Me=>Me.some(rt=>rt.id===E.id)?Me.map(rt=>rt.id===E.id?E:rt):[...Me,E]),Ce(Me=>!Me||!Me.machine?Me:Me.machine.id===E.id?be?{...Me,machine:E}:null:Me),De.getUnits(x).then(Me=>g(Me.units||[])).catch(()=>{})},onMachineDeleted:({id:E})=>{L(B=>B.filter(oe=>oe.id!==Number(E))),Ce(B=>{var oe;return((oe=B==null?void 0:B.machine)==null?void 0:oe.id)===Number(E)?null:B}),De.getUnits(x).then(B=>g(B.units||[])).catch(()=>{})},onAlertTriggered:E=>{me(B=>[E,...B.filter(oe=>oe.id!==E.id).slice(0,99)])},onTaskUpdated:E=>{E&&Re({event:E,nonce:Date.now()});const B=un.current;E&&E.machine_id&&Ce(oe=>{var rt;if(!oe||Number((rt=oe.machine)==null?void 0:rt.id)!==Number(E.machine_id))return oe;const be=oe.tasks||[],Lt=be.some(An=>An.task_id===E.task_id)?be.map(An=>An.task_id===E.task_id?E:An):[E,...be];return{...oe,tasks:Lt}}),E!=null&&E.machine_id&&Number(E.machine_id)===Number(B)&&De.getMachineDiagnostics(x,E.machine_id).then(oe=>{Number(un.current)===Number(E.machine_id)&&Ce(oe)}).catch(()=>{})},onAgentMessage:E=>{if(!E||!E.machine_id)return;const B=Number(E.machine_id);H({event:E,nonce:Date.now()}),L(be=>be.map(Me=>Number(Me.id)!==B?Me:E.direction==="CLIENT_TO_SERVER"?{...Me,pending_messages_count:Math.max(0,Number(Me.pending_messages_count||0))+1,last_client_message_at:E.created_at||new Date().toISOString(),last_client_message_id:E.id||Me.last_client_message_id||null}:E.direction==="SERVER_TO_CLIENT"?{...Me,pending_messages_count:0}:Me)),De.getUnits(x).then(be=>g(be.units||[])).catch(()=>{});const oe=Number(un.current);!oe||B!==oe||R(be=>E.id!==void 0&&be.some(Me=>Me.id===E.id)?be:[...be,E])},onAgentMessagesAck:E=>{if(!E||!E.machine_id)return;const B=Number(E.machine_id);U({event:E,nonce:Date.now()}),L(oe=>oe.map(be=>Number(be.id)===B?{...be,pending_messages_count:0}:be)),De.getUnits(x).then(oe=>g(oe.units||[])).catch(()=>{})},onAgentMessagesDelivered:E=>{if(!E||!E.machine_id)return;const B=Number(E.machine_id);if(S({event:E,nonce:Date.now()}),Number(un.current)===B&&Array.isArray(E.message_ids)){const oe=new Set(E.message_ids.map(be=>Number(be)));R(be=>be.map(Me=>oe.has(Number(Me.id))?{...Me,delivered_to_agent:1}:Me))}},onUnitsUpdated:E=>{Array.isArray(E==null?void 0:E.units)&&g(E.units)},onAuditCreated:E=>{E&&E.id&&W(E)},onPoliciesUpdated:()=>{vt(E=>E+1)},onPolicyMachineSynced:()=>{vt(E=>E+1)},onRemoteConfigUpdated:()=>{It(E=>E+1)},onRemoteSessionUpdated:()=>{It(E=>E+1)},onRemoteMachineUpdated:()=>{It(E=>E+1)}});return()=>{D.close()}},[t.token]),k.useEffect(()=>{if(!t.token)return;Xe(t.token,y,Ee).catch(()=>{});const x=setInterval(()=>{Xe(t.token,y,Ee).catch(()=>{})},12e3);return()=>clearInterval(x)},[t.token,y,Ee,Xe]),k.useEffect(()=>{h.length>0&&!h.some(x=>x.id===Number(y))&&(P(h[0].id),Te(null),ae(null),Ce(null))},[h,y]);const jt=k.useMemo(()=>z.filter(x=>Number(x.unit_id)===Number(y)),[z,y]),je=h.find(x=>x.id===Number(y))||h[0],kn=k.useMemo(()=>is((je==null?void 0:je.sectors)||[]),[je==null?void 0:je.sectors]),ar=kn.length>1,Ar=k.useRef(je);Ar.current=je,k.useEffect(()=>{Ne(kn.length>1?"ALL":kn[0]||1)},[je==null?void 0:je.id,kn.length]);const yr=k.useCallback(x=>{var B;if(!(x!=null&&x.sector_id))return;const D=((B=Ar.current)==null?void 0:B.sectors)||[];if(is(D).length<=1)return;const E=D.find(oe=>Number(oe.id)===Number(x.sector_id));E&&Ne(nr(E))},[]),Vt=jt.find(x=>x.id===Number(Ee))||jt[0]||null,Mr=k.useMemo(()=>((je==null?void 0:je.sectors)||[]).find(x=>x.id===Number(Pe))||null,[je,Pe]),zr=k.useMemo(()=>{const x=M.filter(E=>E.status!=="RESOLVED").length,D=z.filter(E=>fu(E,et).isInactive24h?!M.some(oe=>Number(oe.machine_id)===Number(E.id)&&oe.metric_name==="INACTIVITY_24H"&&oe.status!=="RESOLVED"):!1).length;return x+D},[M,z,et]),lr=k.useMemo(()=>z.reduce((x,D)=>x+Math.max(0,Number(D.pending_messages_count||0)),0),[z]);k.useEffect(()=>{document.title=lr>0?`(${lr}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[lr]);const Wn=We,Je=k.useMemo(()=>Dy(jt,Wn),[jt,Wn]),br=k.useMemo(()=>{let x=jt;if(Le!=="ALL"&&(x=x.filter(E=>Fy(E,Le,Wn))),!$t.trim())return x;const D=$t.toLowerCase();return x.filter(E=>String(E.hostname||"").toLowerCase().includes(D)||String(E.ip_address||"").toLowerCase().includes(D)||String(E.sector_name||"").toLowerCase().includes(D))},[jt,Le,Wn,$t]),Pr=h.reduce((x,D)=>{var E,B,oe,be,Me;return{total:x.total+(((E=D.summary)==null?void 0:E.total)||0),NORMAL:x.NORMAL+(((B=D.summary)==null?void 0:B.NORMAL)||0),WARNING:x.WARNING+(((oe=D.summary)==null?void 0:oe.WARNING)||0),CRITICAL:x.CRITICAL+(((be=D.summary)==null?void 0:be.CRITICAL)||0),OFFLINE:x.OFFLINE+(((Me=D.summary)==null?void 0:Me.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function _o(x){const D=await De.dispatchAuthorizedTask(t.token,x);return await Xe(t.token,y,x.machineId),D}async function Io(x,D){return(await De.getApprovedPrinters(t.token,x,D)).printers||[]}async function nt(x){const D=await De.refreshMachineTelemetryNow(t.token,x);return await Xe(t.token,y,x),D}async function $o(x){const D=await De.updateMachineAgent(t.token,x);return await Xe(t.token,y,x),D}async function A(){p(x=>({...x,busy:!0,resultMsg:""}));try{const x=await De.updateAllAgents(t.token);await Xe(t.token,y,Ee),p({open:!0,busy:!1,resultMsg:x.message||"Ordem de atualização enviada para todas as máquinas."})}catch(x){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${x.message}`})}}async function ee(x,D){const E=await De.sendMachineMessage(t.token,x,D);return await Xe(t.token,y,x),E}async function ye(x,{unitId:D,sectorId:E}){const B=await De.updateMachineLocation(t.token,x,{unitId:D,sectorId:E}),oe=F==="MAP"?Number(D):y;return F==="MAP"&&P(Number(D)),await Xe(t.token,oe,x),B}async function Ae(x,D){const E=await De.revokeMachine(t.token,x,D,D?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Xe(t.token,y,Ee),E}function Ue(x){if(!x)return;const D=h.find(E=>Number(E.id)===Number(x.unit_id));if(x.unit_id&&P(Number(x.unit_id)),D&&is(D.sectors||[]).length>1){const E=(D.sectors||[]).find(B=>Number(B.id)===Number(x.sector_id));E&&setTimeout(()=>Ne(nr(E)),0)}ae(Number(x.id)),Te(null),Z("FOCUS"),te("MAP")}function zt(x){x&&(P(Number(x.id)),Sn(ms(x)),ae(null),Te(null),ct("ALL"),Ce(null),Z("ISO"),te("MAP"))}function yt(x,D){!x||!D||(P(Number(x.id)),Sn(ms(x)),ae(Number(D.id)),$({machineId:Number(D.id),nonce:Date.now()}),te("MESSAGES"))}const jn=k.useCallback(x=>{x&&(ae(x.id),yr(x),St.current!=="FIRST_PERSON"&&(Te(null),Z("FOCUS")))},[yr]),Ke=k.useCallback(x=>{x&&(ae(x.id),yr(x),St.current!=="FIRST_PERSON"&&(Te(null),Z("FOCUS")),Ht({tab:"CHAT",nonce:Date.now()}))},[yr]),Ze=k.useCallback(x=>{var D;x&&(is(((D=Ar.current)==null?void 0:D.sectors)||[]).length>1&&Ne(nr(x)),Te(Number(x.id)),Z("SECTOR"))},[]),tn=k.useCallback(x=>{var D;x!=null&&x.id&&(Te(Number(x.id)),is(((D=Ar.current)==null?void 0:D.sectors)||[]).length>1&&Ne(nr(x))),dt(E=>E+1),Z("FIRST_PERSON")},[]),En=k.useCallback(()=>{Te(null),Z("ISO")},[]),Tn=k.useCallback(()=>{St.current!=="FREE"&&St.current!=="FIRST_PERSON"&&Z("FREE")},[]);k.useEffect(()=>{if(F!=="MAP"||ue!=="FIRST_PERSON")return;const x=D=>{var B;if(D.key!=="Escape")return;const E=(((B=document.activeElement)==null?void 0:B.tagName)||"").toUpperCase();E==="INPUT"||E==="TEXTAREA"||E==="SELECT"||or.open||d.open||(D.preventDefault(),En())};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[F,ue,or.open,d.open,En]);async function nn(x){await De.deleteMachine(t.token,x),ae(null),await Xe(t.token,y,null)}async function cr(x){var B;const D=await De.createUnit(t.token,x);Array.isArray(D.units)&&g(D.units);const E=((B=D.unit)==null?void 0:B.id)||y;if(D.unit&&wn!=="ALL"){const oe=ms(D.unit);oe!==wn&&Sn(oe)}return P(E),ae(null),Te(null),Ce(null),Z("ISO"),await Xe(t.token,E,null),D}async function vr(x,D){const E=await De.updateUnit(t.token,x,D);return Array.isArray(E.units)&&g(E.units),await Xe(t.token,y,Ee),E}const[ro,oo]=k.useState(!1),st=k.useMemo(()=>{const x=(je==null?void 0:je.sectors)||[];if(x.length<2)return{hasWarning:!1,reason:""};const D=is(x);for(const E of D){const B=x.filter(be=>nr(be)===E),oe=ym(B,E);if(oe.hasLayoutWarning)return{hasWarning:!0,reason:oe.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[je]);async function Pt(x){const D=await De.applyCorporateTemplate(t.token,x);return Array.isArray(D.units)&&g(D.units),Ne("ALL"),Te(null),Z("ISO"),await Xe(t.token,Number(x),null),D}async function wr(x,D=null){oo(!0);try{const E=await De.reorganizeUnitLayout(t.token,x,{floorLevel:D});return Array.isArray(E.units)&&g(E.units),Te(null),ue==="FIRST_PERSON"&&Z("ISO"),await Xe(t.token,Number(x),Ee),E}finally{oo(!1)}}async function ur(x,D){var be;const E=await De.deleteUnit(t.token,x,D),B=Array.isArray(E.units)?E.units:[];g(B);const oe=E.target_unit_id||((be=B[0])==null?void 0:be.id)||1;return P(oe),ae(null),Te(null),Ce(null),Z("ISO"),await Xe(t.token,oe,null),E}async function so(x,D){var B;const E=await De.createSector(t.token,x,D);return Array.isArray(E.units)&&g(E.units),(B=E.sector)!=null&&B.id&&(Te(E.sector.id),Z("SECTOR")),await Xe(t.token,y,Ee),E}async function io(x,D){const E=await De.updateSector(t.token,x,D);return Array.isArray(E.units)&&g(E.units),await Xe(t.token,y,Ee),E}async function Ge(x,D){const E=await De.deleteSector(t.token,x,D);return Array.isArray(E.units)&&g(E.units),Number(Pe)===Number(x)&&(Te(null),Z("ISO")),await Xe(t.token,y,Ee),E}return t.checking?s.jsxs(Wa,{theme:le,children:[s.jsx(Ga,{}),s.jsx(Au,{children:"Validando sessão Pulso RMM..."})]}):!t.token||!t.user?s.jsxs(Wa,{theme:le,children:[s.jsx(Ga,{}),s.jsx(Y1,{onAuthenticated:No,sessionNotice:a})]}):s.jsxs(Wa,{theme:le,children:[s.jsx(Ga,{}),F==="MAP"&&s.jsx(k.Suspense,{fallback:s.jsx(Au,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(xb,{activeUnit:je,machines:jt,selectedMachine:Vt,selectedSector:Mr,activeFloor:fe,activeFilter:Le,nowTimestamp:Wn,cameraMode:ue,fpEntryNonce:Oe,qualityMode:_t,sceneLayers:qt,onUserOrbit:Tn,onSelectMachine:jn,onOpenMachineChat:Ke,onSelectSector:Ze,onEnterSector:tn,onExitToOverview:En})}),s.jsxs(Cb,{children:[s.jsxs(Nb,{children:[s.jsxs(Rb,{children:[s.jsx(_u,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(mh,{$color:se?le.colors.status.NORMAL:le.colors.status.WARNING}),s.jsx("span",{children:se?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(vo,{"aria-hidden":"true"}),s.jsxs(_b,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs(as,{type:"button",$active:F==="NETWORK","aria-current":F==="NETWORK"?"page":void 0,onClick:()=>te("NETWORK"),children:[s.jsx(cm,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs(as,{type:"button",$active:F==="MAP","aria-current":F==="MAP"?"page":void 0,onClick:()=>te("MAP"),children:[s.jsx(w1,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs(as,{type:"button",$active:F==="MESSAGES","aria-current":F==="MESSAGES"?"page":void 0,onClick:()=>te("MESSAGES"),"data-testid":"nav-messages-tab",children:[s.jsx(xi,{size:13}),s.jsx("span",{children:"Mensagens"}),lr>0&&s.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:lr})]}),s.jsxs(as,{type:"button",$active:F==="INVENTORY","aria-current":F==="INVENTORY"?"page":void 0,onClick:()=>te("INVENTORY"),children:[s.jsx(S1,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs(as,{type:"button",$active:F==="MONITORING","aria-current":F==="MONITORING"?"page":void 0,onClick:()=>te("MONITORING"),children:[s.jsx(k1,{size:13}),s.jsx("span",{children:"Monitoramento"}),zr>0&&s.jsx("span",{className:"m-badge",children:zr})]}),s.jsxs(as,{type:"button",$active:F==="SETTINGS","aria-current":F==="SETTINGS"?"page":void 0,onClick:()=>te("SETTINGS"),children:[s.jsx(j1,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),F==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(vo,{"aria-hidden":"true"}),s.jsxs(Tb,{"aria-label":"Unidades de Saúde",children:[s.jsx(tb,{units:h,selectedUnitId:y,neighborhoodFilter:wn,onNeighborhoodFilterChange:Sn,onSelectUnit:x=>{P(x),ae(null),Te(null),ct("ALL"),Ce(null),Z("ISO")}}),en&&s.jsxs(Ab,{children:[s.jsx(Oa,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Vn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(Hp,{size:14})}),je&&s.jsx(Oa,{type:"button",$iconOnly:!0,onClick:()=>Vn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Up,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(Mb,{children:[s.jsxs(Oa,{type:"button",onClick:Un,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(u1,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Ro=t.user)==null?void 0:Ro.role)==="ADMIN_N2"&&s.jsxs(Oa,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(am,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(vo,{"aria-hidden":"true"}),s.jsxs(zb,{title:t.user.email,children:[s.jsx("span",{className:"u-avatar",children:Eb(t.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:bm(t.user.name)}),s.jsx("span",{className:"u-role",children:jb[t.user.role]||t.user.role})]}),s.jsx(fi,{type:"button",$danger:!0,onClick:()=>Rn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(d1,{size:14})})]})]})]}),F==="MAP"?s.jsxs(Pb,{children:[s.jsxs(Lb,{children:[s.jsx(Bb,{children:Zt?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:le.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:le.colors.textSecondary,padding:"0 8px"},children:`3D · ${ue}`}),s.jsxs($n,{type:"button",onClick:()=>yn(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(Ja,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx($n,{type:"button",$active:ue==="ISO",onClick:()=>{Te(null),Z("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx($n,{type:"button",$active:ue==="TOP",onClick:()=>Z("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs($n,{type:"button",$active:ue==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(ue==="FIRST_PERSON")En();else{const x=Mr||((je==null?void 0:je.sectors)||[]).find(D=>Number(D.id)===Number(Vt==null?void 0:Vt.sector_id))||((je==null?void 0:je.sectors)||[])[0]||null;tn(x)}},title:ue==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(Gp,{size:13}),s.jsx("span",{children:ue==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx($n,{type:"button",$active:ue==="FOCUS",onClick:()=>Z("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx($n,{type:"button",$active:ue==="ORBIT",onClick:()=>Z(x=>x==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),ar&&s.jsxs(s.Fragment,{children:[s.jsx(vo,{"aria-hidden":"true"}),s.jsxs($n,{type:"button","data-floor-btn":"ALL",$active:fe==="ALL",onClick:()=>{Ne("ALL"),Te(null),(ue==="FIRST_PERSON"||ue==="SECTOR")&&Z("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",kn.length,")"]}),kn.map(x=>s.jsxs($n,{type:"button","data-floor-btn":String(x),$active:Number(fe)===x,onClick:()=>{Ne(x),Te(null),(ue==="FIRST_PERSON"||ue==="SECTOR")&&Z("ISO")},title:`Exibir ${x}º andar em corte aberto`,children:[x,"º Andar"]},`fl-btn-${x}`))]}),s.jsx(vo,{"aria-hidden":"true"}),s.jsxs($n,{type:"button",$active:qt.furniture,onClick:()=>ir("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(m1,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs($n,{type:"button",$active:qt.labels,onClick:()=>ir("labels"),title:"Alternar rótulos das estações",children:[s.jsx(g1,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs($n,{type:"button","data-quality-toggle":"true",$active:_t==="HIGH",onClick:()=>{Jt(x=>{const D=x==="HIGH"?"BALANCED":x==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",D)}catch{}return D})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[s.jsx(pm,{size:13}),s.jsx("span",{children:_t==="HIGH"?"Realista":_t==="BALANCED"?"Equilibrado":"Fluido"})]}),((js=t.user)==null?void 0:js.role)==="ADMIN_N2"&&je&&st.hasWarning&&s.jsxs(s.Fragment,{children:[s.jsx(vo,{"aria-hidden":"true"}),s.jsxs($n,{type:"button","data-reorganize-layout":"true",disabled:ro,onClick:()=>wr(je.id),title:`${st.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[s.jsx(Ci,{size:13}),s.jsx("span",{children:ro?"Organizando...":"Organizar corredores"})]})]}),s.jsx(vo,{"aria-hidden":"true"}),s.jsx($n,{type:"button",onClick:()=>yn(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(Ja,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Zt||Le!=="ALL")&&s.jsxs(Ob,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[Oy.filter(x=>x.id!=="IDLE"||Je.supportsIdleCount>0||Je.idle>0).map(x=>{const D={ALL:Je.total,ONLINE:Je.online,WARNING:Je.warning,CRITICAL:Je.critical,OFFLINE:Je.offline,OFFLINE_24H:Je.offline24h,IDLE:Je.idle,MESSAGES:Je.withMessages},E={ALL:{dot:le.colors.textSecondary,tone:le.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:gt.NORMAL.accent,tone:gt.NORMAL.text,bg:gt.NORMAL.pillBg},WARNING:{dot:gt.WARNING.accent,tone:gt.WARNING.text,bg:gt.WARNING.pillBg},CRITICAL:{dot:gt.CRITICAL.accent,tone:gt.CRITICAL.text,bg:gt.CRITICAL.pillBg},OFFLINE:{dot:gt.OFFLINE.accent,tone:gt.OFFLINE.text,bg:gt.OFFLINE.pillBg},OFFLINE_24H:{dot:gt.OFFLINE_24H.accent,tone:gt.OFFLINE_24H.text,bg:gt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:bi,tone:bi,bg:"rgba(15, 118, 110, 0.12)"}},B=E[x.id]||E.ALL,oe=D[x.id]??0,be=Le===x.id;return s.jsxs(Fb,{type:"button","data-map-filter":x.id,$active:be,$zero:oe===0&&x.id!=="ALL",$dot:B.dot,$tone:B.tone,$activeBg:B.bg,"aria-pressed":be,onClick:()=>ct(Me=>Me===x.id&&x.id!=="ALL"?"ALL":x.id),children:[x.id==="MESSAGES"?s.jsx(xi,{size:11}):x.id==="OFFLINE_24H"?s.jsx(hs,{size:11}):x.id==="IDLE"?s.jsx(Wp,{size:11}):x.id==="CRITICAL"?s.jsx(N1,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:x.label}),s.jsx("span",{className:"f-cnt",children:oe})]},x.id)}),Le!=="ALL"&&s.jsxs(du,{type:"button",onClick:()=>ct("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Vp,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(Hb,{children:[(()=>{const D=[...jt.map(B=>({machine:B,info:fu(B,et)})).filter(({info:B})=>B.isInactive24h).filter(({machine:B})=>!M.some(oe=>Number(oe.machine_id)===Number(B.id)&&oe.metric_name==="INACTIVITY_24H"&&oe.status!=="RESOLVED")).map(({machine:B,info:oe})=>({id:`live-inact-${B.id}`,machine_id:B.id,hostname:B.hostname,unit_name:B.unit_name||(je==null?void 0:je.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:oe.mode==="OFFLINE"?`Sem comunicação há ${ls(oe.seconds)} (>24h).`:`Ligado sem interação há ${ls(oe.seconds)} (>24h).`})),...M],E=D.filter(B=>B.status!=="RESOLVED").length;return bn?s.jsxs(Ub,{type:"button",onClick:()=>X(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(x1,{size:15}),s.jsx("span",{children:"Painel"}),E>0&&s.jsx("span",{className:"alert-pill",children:E})]}):s.jsxs(Vb,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(cu,{children:[s.jsxs(uu,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${Pr.total} PCs`,children:[Je.total," PCs"]}),s.jsx(fi,{type:"button",onClick:()=>X(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(Xu,{size:14})})]})]}),s.jsxs(Wb,{children:[s.jsxs(Fa,{$color:le.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:Je.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(Fa,{$color:le.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:Je.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(Fa,{$color:le.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:Je.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(Fa,{$color:le.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:Je.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Je.offline24h>0||Je.totalPendingMessages>0||Je.idle>0)&&s.jsxs(Db,{children:[Je.offline24h>0&&s.jsxs(lu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>ct(B=>B==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(hs,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:Je.offline24h})]})]}),Je.totalPendingMessages>0&&s.jsxs(lu,{type:"button",$color:bi,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>ct(B=>B==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(xi,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:Je.totalPendingMessages})]})]}),Je.idle>0&&s.jsxs(lu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>ct(B=>B==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(Wp,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:Je.idle})]})]})]})]}),s.jsxs(cu,{children:[s.jsxs(uu,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",((je==null?void 0:je.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[Pe&&s.jsxs(du,{type:"button",onClick:()=>{Te(null),Z("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Vp,{size:12}),s.jsx("span",{children:"Geral"})]}),en&&je&&s.jsxs(du,{type:"button",onClick:()=>Vn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(Hp,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),((je==null?void 0:je.sectors)||[]).length===0?s.jsxs(gh,{children:["Nenhum setor cadastrado."," ",en&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(Gb,{children:(ar?kn:[null]).map(B=>{const oe=B===null?(je==null?void 0:je.sectors)||[]:((je==null?void 0:je.sectors)||[]).filter(be=>nr(be)===B);return s.jsxs(Bt.Fragment,{children:[B!==null&&s.jsxs("button",{type:"button",onClick:()=>{Ne(B),Te(null),Z("ISO")},style:{border:"none",background:Number(fe)===B?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(fe)===B?le.colors.brandPrimary:le.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:B>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[s.jsx("span",{children:B===1?"1º Andar (Térreo)":`${B}º Andar`}),s.jsxs("span",{children:[oe.length," salas"]})]}),oe.map(be=>{const Me=jt.filter(rt=>Number(rt.sector_id)===Number(be.id)),Lt=Pe===be.id;return s.jsxs(qb,{$selected:Lt,onClick:()=>{Lt?(Te(null),Z("ISO")):(ar&&Ne(nr(be)),Te(be.id),Z("SECTOR"))},title:`Filtrar e aproximar no setor ${ce(be.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:ce(be.name)}),s.jsx("div",{className:"s-code",children:be.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:Me.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(fi,{type:"button",title:`Entrar em ${ce(be.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ce(be.name)} em primeira pessoa`,onClick:rt=>{rt.stopPropagation(),tn(be)},children:s.jsx(Gp,{size:13})}),en&&s.jsxs(s.Fragment,{children:[s.jsx(fi,{type:"button",title:`Editar setor ${ce(be.name)}`,"aria-label":`Editar setor ${ce(be.name)}`,onClick:rt=>{rt.stopPropagation(),Vn("EDIT_SECTOR",be)},children:s.jsx(Up,{size:13})}),s.jsx(fi,{type:"button",$danger:!0,title:`Excluir setor ${ce(be.name)}`,"aria-label":`Excluir setor ${ce(be.name)}`,onClick:rt=>{rt.stopPropagation(),Vn("DELETE_SECTOR",be)},children:s.jsx(Iu,{size:13})})]})]})]})]},be.id)})]},`rail-fl-${B??"all"}`)})})]}),s.jsxs(cu,{children:[s.jsxs(uu,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[E," ",E===1?"ativo":"ativos"]})]}),D.length===0?s.jsx(gh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):D.slice(0,5).map(B=>s.jsxs(Yb,{type:"button",$severity:B.severity,$clickable:!!B.machine_id,onClick:()=>{B.machine_id&&(ae(Number(B.machine_id)),Z("FOCUS"))},title:B.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:ce(B.hostname||`PC #${B.machine_id}`)}),s.jsx("span",{className:"a-tag",children:B.metric_name==="INACTIVITY_24H"&&B.status!=="RESOLVED"?"Inativo >24h":B.status||B.severity})]}),s.jsx("div",{className:"a-msg",children:ce(B.message)}),s.jsxs("div",{className:"a-meta",children:[ce(B.unit_name||""),B.external_ticket_id?` · #${B.external_ticket_id}`:""]})]},B.id||B.incident_key))]})]})})(),s.jsx(Py,{token:t.token,diagnostics:He,units:h,chatMessages:C,taskCatalog:G,currentUser:t.user||{name:"Operador",role:"VIEWER"},requestedTab:ln,policySyncNonce:Ut,remoteSyncNonce:kt,onManageMachinePolicies:x=>{cn("POLICIES"),ft(x||null),te("SETTINGS")},onOpenRemoteSettings:()=>{cn("REMOTE"),te("SETTINGS")},onDispatchTask:_o,onLoadPrinters:Io,onRefreshTelemetryNow:nt,onUpdateMachineAgent:$o,onSendMessage:ee,onUpdateLocation:ye,onDeleteMachine:nn,onFocusCamera:()=>Z("FOCUS")})]}),s.jsxs(Kb,{children:[s.jsxs(Qb,{type:"button",$collapsed:pt,onClick:()=>tt(x=>!x),"aria-expanded":!pt,"aria-controls":"rmm-bottom-dock","aria-label":pt?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(Ja,{size:13})}),s.jsx("span",{children:pt?`${jt.length} ${jt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(Xb,{id:"rmm-bottom-dock",$collapsed:pt,"aria-hidden":pt,children:[s.jsxs(Jb,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:ce((je==null?void 0:je.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[br.length," de ",jt.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(lm,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:$t,onChange:x=>Rt(x.target.value)})]})]}),br.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:le.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:Un,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:le.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),br.map(x=>{const D=le.colors.status[x.health_status]||le.colors.status.NORMAL,E=(Vt==null?void 0:Vt.id)===x.id,B=Math.min(100,Math.max(0,Number(x.cpu_usage_pct||0))),oe=Math.min(100,Math.max(0,Number(x.ram_usage_pct||0))),be=Math.min(100,Math.max(0,Number(x.disk_usage_pct||0))),Me=Math.max(0,Math.floor(Number(x.idle_seconds||0))),Lt=Wu(x.agent_version,"2.3.0"),rt=fu(x,et),An=x.last_seen_at?Math.max(0,Math.floor((et-new Date(x.last_seen_at).getTime())/1e3)):0,Gn=rt.isInactive24h?`Inativo >24h (${ls(rt.seconds)})`:x.health_status==="OFFLINE"?`Desligado há ${ls(An)}`:Lt?`Ativo (${x.agent_version||"2.2.0"})`:Me<180?`Em uso (${ls(Me)})`:`Ocioso há ${ls(Me)}`,Sr=rt.isInactive24h?le.colors.status.CRITICAL:x.health_status==="OFFLINE"?le.colors.status.OFFLINE:Me<180?le.colors.status.NORMAL:le.colors.status.WARNING,To=x.health_status==="NORMAL"?"Online":x.health_status==="WARNING"?"Atenção":x.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(Zb,{type:"button",$selected:E,$inact:rt.isInactive24h,$prnOk:!!x.spooler_running,onClick:()=>{ae(x.id),yr(x),Z("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(mh,{$color:D}),x.sector_code]}),s.jsx("span",{children:To})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:x.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(x.pending_messages_count||0)>0&&s.jsxs("span",{title:`${x.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:bi,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(xi,{size:10}),x.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:x.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(ps,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",B.toFixed(0),"% · RAM ",oe.toFixed(0),"% · ",x.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:Sr},children:[rt.isInactive24h&&s.jsx(Ci,{size:12}),s.jsx("span",{children:Gn})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${B.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${B}%`,background:le.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${oe.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${oe}%`,background:le.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${be.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${be}%`,background:le.colors.status.OFFLINE}})})]})]},x.id)})]})]})]}):s.jsx(Ib,{$lockScroll:F==="MESSAGES",children:s.jsxs(k.Suspense,{fallback:s.jsx($b,{children:"Carregando módulo..."}),children:[F==="NETWORK"&&s.jsx(Sb,{units:h,allMachines:z,nowTimestamp:et,socketConnected:se,onOpenUnitInMap:zt,onOpenMachineChatInMap:yt,onRefreshFleet:()=>Xe(t.token,y,Ee)}),F==="MESSAGES"&&s.jsx(kb,{token:t.token,currentUser:t.user,units:h,allMachines:z,alerts:M,nowTimestamp:et,targetMachineRequest:j,latestMessageEvent:re,latestAckEvent:ie,latestDeliveredEvent:pe,latestTaskEvent:Se,onOpenMachineInMap:Ue,onRefreshUnits:()=>De.getUnits(t.token).then(x=>g(x.units||[])).catch(()=>{})}),F==="INVENTORY"&&s.jsx(bb,{token:t.token,units:h,allMachines:z,currentUser:t.user,latestAgentVersion:(ne==null?void 0:ne.latest_version)||"2.7.0-native-exe",onOpenMachineInMap:Ue,onUpdateLocation:ye,onRevokeMachine:Ae,onRefreshFleet:()=>Xe(t.token,y,Ee)}),F==="MONITORING"&&s.jsx(vb,{token:t.token,units:h,allMachines:z,alerts:M,currentUser:t.user,latestAuditEvent:O,onOpenMachineInMap:Ue,onRefreshFleet:()=>Xe(t.token,y,Ee)}),F==="SETTINGS"&&s.jsx(wb,{token:t.token,currentUser:t.user,units:h,allMachines:z,agentInfo:ne,onDownloadAgent:Un,onRevokeMachine:Ae,initialSection:Hn,policySyncNonce:Ut,remoteSyncNonce:kt,policyTargetMachine:xn,onClearPolicyTarget:()=>ft(null)})]})})]}),s.jsx(hb,{isOpen:or.isOpen,initialMode:or.mode,units:h,activeUnit:je,targetSector:or.targetSector,machines:jt,onClose:sr,onCreateUnit:cr,onUpdateUnit:vr,onDeleteUnit:ur,onCreateSector:so,onUpdateSector:io,onDeleteSector:Ge,onApplyCorporateTemplate:((Es=t.user)==null?void 0:Es.role)==="ADMIN_N2"?Pt:null,onReorganizeUnitLayout:((Cs=t.user)==null?void 0:Cs.role)==="ADMIN_N2"?wr:null,defaultFloorLevel:fe!=="ALL"?Number(fe):1}),d.open&&s.jsx(ev,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(tv,{onClick:x=>x.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[Pr.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(rv,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(nv,{type:"button",disabled:d.busy,onClick:A,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}s0.createRoot(document.getElementById("root")).render(s.jsx(Bt.StrictMode,{children:s.jsx(ov,{})}));export{Ra as $,ko as A,Wu as B,Ru as C,mm as D,u1 as E,gb as F,av as G,m1 as H,Wp as I,lm as J,Zn as K,oi as L,bi as M,ds as N,Tu as O,Up as P,fm as Q,Bt as R,gv as S,C1 as T,us as U,De as V,mb as W,Pa as X,Hp as Y,Iu as Z,um as _,yv as a,p1 as a0,E1 as a1,iv as a2,dm as a3,Dy as a4,_u as a5,gt as a6,dv as a7,Xu as a8,uv as a9,cv as aa,$u as ab,fv as ac,pv as ad,hv as ae,le as af,w1 as ag,mv as ah,_1 as ai,h1 as aj,ou as ak,cm as al,ps as am,b1 as an,pm as ao,xi as b,xv as c,hm as d,N1 as e,ce as f,_ as g,Ci as h,hs as i,s as j,yi as k,lv as l,is as m,nr as n,ym as o,gm as p,vv as q,k as r,Gp as s,Vp as t,bv as u,Fy as v,s0 as w,zu as x,Qg as y,ms as z};
