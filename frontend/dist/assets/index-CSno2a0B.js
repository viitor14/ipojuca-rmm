const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-C9eG1T_C.js","assets/Gltf-Br-XTk5_.js","assets/ModelShowcase-CA0YEsKE.js"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function a(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=a(d);fetch(d.href,p)}})();function Y0(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Cc={exports:{}},Es={},Ec={exports:{}},Me={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var up;function q0(){if(up)return Me;up=1;var t=Symbol.for("react.element"),o=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),A=Symbol.iterator;function L(x){return x===null||typeof x!="object"?null:(x=A&&x[A]||x["@@iterator"],typeof x=="function"?x:null)}var O={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},J=Object.assign,Y={};function Z(x,$,ue){this.props=x,this.context=$,this.refs=Y,this.updater=ue||O}Z.prototype.isReactComponent={},Z.prototype.setState=function(x,$){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,$,"setState")},Z.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function ee(){}ee.prototype=Z.prototype;function z(x,$,ue){this.props=x,this.context=$,this.refs=Y,this.updater=ue||O}var X=z.prototype=new ee;X.constructor=z,J(X,Z.prototype),X.isPureReactComponent=!0;var Ee=Array.isArray,ve=Object.prototype.hasOwnProperty,Ie={current:null},K={key:!0,ref:!0,__self:!0,__source:!0};function Q(x,$,ue){var H,he={},be=null,ke=null;if($!=null)for(H in $.ref!==void 0&&(ke=$.ref),$.key!==void 0&&(be=""+$.key),$)ve.call($,H)&&!K.hasOwnProperty(H)&&(he[H]=$[H]);var q=arguments.length-2;if(q===1)he.children=ue;else if(1<q){for(var we=Array(q),Te=0;Te<q;Te++)we[Te]=arguments[Te+2];he.children=we}if(x&&x.defaultProps)for(H in q=x.defaultProps,q)he[H]===void 0&&(he[H]=q[H]);return{$$typeof:t,type:x,key:be,ref:ke,props:he,_owner:Ie.current}}function Pe(x,$){return{$$typeof:t,type:x.type,key:$,ref:x.ref,props:x.props,_owner:x._owner}}function oe(x){return typeof x=="object"&&x!==null&&x.$$typeof===t}function ye(x){var $={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(ue){return $[ue]})}var te=/\/+/g;function ie(x,$){return typeof x=="object"&&x!==null&&x.key!=null?ye(""+x.key):$.toString(36)}function de(x,$,ue,H,he){var be=typeof x;(be==="undefined"||be==="boolean")&&(x=null);var ke=!1;if(x===null)ke=!0;else switch(be){case"string":case"number":ke=!0;break;case"object":switch(x.$$typeof){case t:case o:ke=!0}}if(ke)return ke=x,he=he(ke),x=H===""?"."+ie(ke,0):H,Ee(he)?(ue="",x!=null&&(ue=x.replace(te,"$&/")+"/"),de(he,$,ue,"",function(Te){return Te})):he!=null&&(oe(he)&&(he=Pe(he,ue+(!he.key||ke&&ke.key===he.key?"":(""+he.key).replace(te,"$&/")+"/")+x)),$.push(he)),1;if(ke=0,H=H===""?".":H+":",Ee(x))for(var q=0;q<x.length;q++){be=x[q];var we=H+ie(be,q);ke+=de(be,$,ue,we,he)}else if(we=L(x),typeof we=="function")for(x=we.call(x),q=0;!(be=x.next()).done;)be=be.value,we=H+ie(be,q++),ke+=de(be,$,ue,we,he);else if(be==="object")throw $=String(x),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return ke}function Oe(x,$,ue){if(x==null)return x;var H=[],he=0;return de(x,H,"","",function(be){return $.call(ue,be,he++)}),H}function Ce(x){if(x._status===-1){var $=x._result;$=$(),$.then(function(ue){(x._status===0||x._status===-1)&&(x._status=1,x._result=ue)},function(ue){(x._status===0||x._status===-1)&&(x._status=2,x._result=ue)}),x._status===-1&&(x._status=0,x._result=$)}if(x._status===1)return x._result.default;throw x._result}var ae={current:null},k={transition:null},R={ReactCurrentDispatcher:ae,ReactCurrentBatchConfig:k,ReactCurrentOwner:Ie};function T(){throw Error("act(...) is not supported in production builds of React.")}return Me.Children={map:Oe,forEach:function(x,$,ue){Oe(x,function(){$.apply(this,arguments)},ue)},count:function(x){var $=0;return Oe(x,function(){$++}),$},toArray:function(x){return Oe(x,function($){return $})||[]},only:function(x){if(!oe(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},Me.Component=Z,Me.Fragment=a,Me.Profiler=d,Me.PureComponent=z,Me.StrictMode=l,Me.Suspense=g,Me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=R,Me.act=T,Me.cloneElement=function(x,$,ue){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var H=J({},x.props),he=x.key,be=x.ref,ke=x._owner;if($!=null){if($.ref!==void 0&&(be=$.ref,ke=Ie.current),$.key!==void 0&&(he=""+$.key),x.type&&x.type.defaultProps)var q=x.type.defaultProps;for(we in $)ve.call($,we)&&!K.hasOwnProperty(we)&&(H[we]=$[we]===void 0&&q!==void 0?q[we]:$[we])}var we=arguments.length-2;if(we===1)H.children=ue;else if(1<we){q=Array(we);for(var Te=0;Te<we;Te++)q[Te]=arguments[Te+2];H.children=q}return{$$typeof:t,type:x.type,key:he,ref:be,props:H,_owner:ke}},Me.createContext=function(x){return x={$$typeof:m,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:p,_context:x},x.Consumer=x},Me.createElement=Q,Me.createFactory=function(x){var $=Q.bind(null,x);return $.type=x,$},Me.createRef=function(){return{current:null}},Me.forwardRef=function(x){return{$$typeof:y,render:x}},Me.isValidElement=oe,Me.lazy=function(x){return{$$typeof:I,_payload:{_status:-1,_result:x},_init:Ce}},Me.memo=function(x,$){return{$$typeof:_,type:x,compare:$===void 0?null:$}},Me.startTransition=function(x){var $=k.transition;k.transition={};try{x()}finally{k.transition=$}},Me.unstable_act=T,Me.useCallback=function(x,$){return ae.current.useCallback(x,$)},Me.useContext=function(x){return ae.current.useContext(x)},Me.useDebugValue=function(){},Me.useDeferredValue=function(x){return ae.current.useDeferredValue(x)},Me.useEffect=function(x,$){return ae.current.useEffect(x,$)},Me.useId=function(){return ae.current.useId()},Me.useImperativeHandle=function(x,$,ue){return ae.current.useImperativeHandle(x,$,ue)},Me.useInsertionEffect=function(x,$){return ae.current.useInsertionEffect(x,$)},Me.useLayoutEffect=function(x,$){return ae.current.useLayoutEffect(x,$)},Me.useMemo=function(x,$){return ae.current.useMemo(x,$)},Me.useReducer=function(x,$,ue){return ae.current.useReducer(x,$,ue)},Me.useRef=function(x){return ae.current.useRef(x)},Me.useState=function(x){return ae.current.useState(x)},Me.useSyncExternalStore=function(x,$,ue){return ae.current.useSyncExternalStore(x,$,ue)},Me.useTransition=function(){return ae.current.useTransition()},Me.version="18.3.1",Me}var dp;function wu(){return dp||(dp=1,Ec.exports=q0()),Ec.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fp;function K0(){if(fp)return Es;fp=1;var t=wu(),o=Symbol.for("react.element"),a=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(y,g,_){var I,A={},L=null,O=null;_!==void 0&&(L=""+_),g.key!==void 0&&(L=""+g.key),g.ref!==void 0&&(O=g.ref);for(I in g)l.call(g,I)&&!p.hasOwnProperty(I)&&(A[I]=g[I]);if(y&&y.defaultProps)for(I in g=y.defaultProps,g)A[I]===void 0&&(A[I]=g[I]);return{$$typeof:o,type:y,key:L,ref:O,props:A,_owner:d.current}}return Es.Fragment=a,Es.jsx=m,Es.jsxs=m,Es}var pp;function Q0(){return pp||(pp=1,Cc.exports=K0()),Cc.exports}var s=Q0(),C=wu();const zt=Y0(C);var ea={},jc={exports:{}},rn={},Nc={exports:{}},_c={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hp;function X0(){return hp||(hp=1,(function(t){function o(k,R){var T=k.length;k.push(R);e:for(;0<T;){var x=T-1>>>1,$=k[x];if(0<d($,R))k[x]=R,k[T]=$,T=x;else break e}}function a(k){return k.length===0?null:k[0]}function l(k){if(k.length===0)return null;var R=k[0],T=k.pop();if(T!==R){k[0]=T;e:for(var x=0,$=k.length,ue=$>>>1;x<ue;){var H=2*(x+1)-1,he=k[H],be=H+1,ke=k[be];if(0>d(he,T))be<$&&0>d(ke,he)?(k[x]=ke,k[be]=T,x=be):(k[x]=he,k[H]=T,x=H);else if(be<$&&0>d(ke,T))k[x]=ke,k[be]=T,x=be;else break e}}return R}function d(k,R){var T=k.sortIndex-R.sortIndex;return T!==0?T:k.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;t.unstable_now=function(){return p.now()}}else{var m=Date,y=m.now();t.unstable_now=function(){return m.now()-y}}var g=[],_=[],I=1,A=null,L=3,O=!1,J=!1,Y=!1,Z=typeof setTimeout=="function"?setTimeout:null,ee=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function X(k){for(var R=a(_);R!==null;){if(R.callback===null)l(_);else if(R.startTime<=k)l(_),R.sortIndex=R.expirationTime,o(g,R);else break;R=a(_)}}function Ee(k){if(Y=!1,X(k),!J)if(a(g)!==null)J=!0,Ce(ve);else{var R=a(_);R!==null&&ae(Ee,R.startTime-k)}}function ve(k,R){J=!1,Y&&(Y=!1,ee(Q),Q=-1),O=!0;var T=L;try{for(X(R),A=a(g);A!==null&&(!(A.expirationTime>R)||k&&!ye());){var x=A.callback;if(typeof x=="function"){A.callback=null,L=A.priorityLevel;var $=x(A.expirationTime<=R);R=t.unstable_now(),typeof $=="function"?A.callback=$:A===a(g)&&l(g),X(R)}else l(g);A=a(g)}if(A!==null)var ue=!0;else{var H=a(_);H!==null&&ae(Ee,H.startTime-R),ue=!1}return ue}finally{A=null,L=T,O=!1}}var Ie=!1,K=null,Q=-1,Pe=5,oe=-1;function ye(){return!(t.unstable_now()-oe<Pe)}function te(){if(K!==null){var k=t.unstable_now();oe=k;var R=!0;try{R=K(!0,k)}finally{R?ie():(Ie=!1,K=null)}}else Ie=!1}var ie;if(typeof z=="function")ie=function(){z(te)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,Oe=de.port2;de.port1.onmessage=te,ie=function(){Oe.postMessage(null)}}else ie=function(){Z(te,0)};function Ce(k){K=k,Ie||(Ie=!0,ie())}function ae(k,R){Q=Z(function(){k(t.unstable_now())},R)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(k){k.callback=null},t.unstable_continueExecution=function(){J||O||(J=!0,Ce(ve))},t.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Pe=0<k?Math.floor(1e3/k):5},t.unstable_getCurrentPriorityLevel=function(){return L},t.unstable_getFirstCallbackNode=function(){return a(g)},t.unstable_next=function(k){switch(L){case 1:case 2:case 3:var R=3;break;default:R=L}var T=L;L=R;try{return k()}finally{L=T}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(k,R){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var T=L;L=k;try{return R()}finally{L=T}},t.unstable_scheduleCallback=function(k,R,T){var x=t.unstable_now();switch(typeof T=="object"&&T!==null?(T=T.delay,T=typeof T=="number"&&0<T?x+T:x):T=x,k){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=T+$,k={id:I++,callback:R,priorityLevel:k,startTime:T,expirationTime:$,sortIndex:-1},T>x?(k.sortIndex=T,o(_,k),a(g)===null&&k===a(_)&&(Y?(ee(Q),Q=-1):Y=!0,ae(Ee,T-x))):(k.sortIndex=$,o(g,k),J||O||(J=!0,Ce(ve))),k},t.unstable_shouldYield=ye,t.unstable_wrapCallback=function(k){var R=L;return function(){var T=L;L=R;try{return k.apply(this,arguments)}finally{L=T}}}})(_c)),_c}var mp;function J0(){return mp||(mp=1,Nc.exports=X0()),Nc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gp;function Z0(){if(gp)return rn;gp=1;var t=wu(),o=J0();function a(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(e,n){m(e,n),m(e+"Capture",n)}function m(e,n){for(d[e]=n,e=0;e<n.length;e++)l.add(n[e])}var y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),g=Object.prototype.hasOwnProperty,_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,I={},A={};function L(e){return g.call(A,e)?!0:g.call(I,e)?!1:_.test(e)?A[e]=!0:(I[e]=!0,!1)}function O(e,n,r,i){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function J(e,n,r,i){if(n===null||typeof n>"u"||O(e,n,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Y(e,n,r,i,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=i,this.attributeNamespace=c,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var Z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Z[e]=new Y(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];Z[n]=new Y(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){Z[e]=new Y(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Z[e]=new Y(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Z[e]=new Y(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){Z[e]=new Y(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){Z[e]=new Y(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){Z[e]=new Y(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){Z[e]=new Y(e,5,!1,e.toLowerCase(),null,!1,!1)});var ee=/[\-:]([a-z])/g;function z(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(ee,z);Z[n]=new Y(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(ee,z);Z[n]=new Y(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(ee,z);Z[n]=new Y(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){Z[e]=new Y(e,1,!1,e.toLowerCase(),null,!1,!1)}),Z.xlinkHref=new Y("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){Z[e]=new Y(e,1,!1,e.toLowerCase(),null,!0,!0)});function X(e,n,r,i){var c=Z.hasOwnProperty(n)?Z[n]:null;(c!==null?c.type!==0:i||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(J(n,r,c,i)&&(r=null),i||c===null?L(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):c.mustUseProperty?e[c.propertyName]=r===null?c.type===3?!1:"":r:(n=c.attributeName,i=c.attributeNamespace,r===null?e.removeAttribute(n):(c=c.type,r=c===3||c===4&&r===!0?"":""+r,i?e.setAttributeNS(i,n,r):e.setAttribute(n,r))))}var Ee=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ve=Symbol.for("react.element"),Ie=Symbol.for("react.portal"),K=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),Pe=Symbol.for("react.profiler"),oe=Symbol.for("react.provider"),ye=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),Oe=Symbol.for("react.memo"),Ce=Symbol.for("react.lazy"),ae=Symbol.for("react.offscreen"),k=Symbol.iterator;function R(e){return e===null||typeof e!="object"?null:(e=k&&e[k]||e["@@iterator"],typeof e=="function"?e:null)}var T=Object.assign,x;function $(e){if(x===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);x=n&&n[1]||""}return`
`+x+e}var ue=!1;function H(e,n){if(!e||ue)return"";ue=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(N){var i=N}Reflect.construct(e,[],n)}else{try{n.call()}catch(N){i=N}e.call(n.prototype)}else{try{throw Error()}catch(N){i=N}e()}}catch(N){if(N&&i&&typeof N.stack=="string"){for(var c=N.stack.split(`
`),u=i.stack.split(`
`),f=c.length-1,h=u.length-1;1<=f&&0<=h&&c[f]!==u[h];)h--;for(;1<=f&&0<=h;f--,h--)if(c[f]!==u[h]){if(f!==1||h!==1)do if(f--,h--,0>h||c[f]!==u[h]){var v=`
`+c[f].replace(" at new "," at ");return e.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",e.displayName)),v}while(1<=f&&0<=h);break}}}finally{ue=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?$(e):""}function he(e){switch(e.tag){case 5:return $(e.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return e=H(e.type,!1),e;case 11:return e=H(e.type.render,!1),e;case 1:return e=H(e.type,!0),e;default:return""}}function be(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case K:return"Fragment";case Ie:return"Portal";case Pe:return"Profiler";case Q:return"StrictMode";case ie:return"Suspense";case de:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ye:return(e.displayName||"Context")+".Consumer";case oe:return(e._context.displayName||"Context")+".Provider";case te:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Oe:return n=e.displayName||null,n!==null?n:be(e.type)||"Memo";case Ce:n=e._payload,e=e._init;try{return be(e(n))}catch{}}return null}function ke(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return be(n);case 8:return n===Q?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function q(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function we(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Te(e){var n=we(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),i=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){i=""+f,u.call(this,f)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(f){i=""+f},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function lt(e){e._valueTracker||(e._valueTracker=Te(e))}function Qt(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),i="";return e&&(i=we(e)?e.checked?"true":"false":e.value),e=i,e!==r?(n.setValue(e),!0):!1}function gt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ft(e,n){var r=n.checked;return T({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Xt(e,n){var r=n.defaultValue==null?"":n.defaultValue,i=n.checked!=null?n.checked:n.defaultChecked;r=q(n.value!=null?n.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Ft(e,n){n=n.checked,n!=null&&X(e,"checked",n,!1)}function We(e,n){Ft(e,n);var r=q(n.value),i=n.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?W(e,n.type,r):n.hasOwnProperty("defaultValue")&&W(e,n.type,q(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function sn(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var i=n.type;if(!(i!=="submit"&&i!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function W(e,n,r){(n!=="number"||gt(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Wt=Array.isArray;function At(e,n,r,i){if(e=e.options,n){n={};for(var c=0;c<r.length;c++)n["$"+r[c]]=!0;for(r=0;r<e.length;r++)c=n.hasOwnProperty("$"+e[r].value),e[r].selected!==c&&(e[r].selected=c),c&&i&&(e[r].defaultSelected=!0)}else{for(r=""+q(r),n=null,c=0;c<e.length;c++){if(e[c].value===r){e[c].selected=!0,i&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function an(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(a(91));return T({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function hn(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(a(92));if(Wt(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:q(r)}}function Xe(e,n){var r=q(n.value),i=q(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function xt(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Rt(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Lt(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Rt(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var pt,cr=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,i,c){MSApp.execUnsafeLocalFunction(function(){return e(n,r,i,c)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(pt=pt||document.createElement("div"),pt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=pt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Pt(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var Ge={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ht=["Webkit","ms","Moz","O"];Object.keys(Ge).forEach(function(e){ht.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Ge[n]=Ge[e]})});function De(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||Ge.hasOwnProperty(e)&&Ge[e]?(""+n).trim():n+"px"}function ln(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var i=r.indexOf("--")===0,c=De(r,n[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,c):e[r]=c}}var V=T({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function et(e,n){if(n){if(V[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(a(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(n.style!=null&&typeof n.style!="object")throw Error(a(62))}}function vt(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fe=null;function qn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ur=null,Pn=null,On=null;function Kn(e){if(e=us(e)){if(typeof ur!="function")throw Error(a(280));var n=e.stateNode;n&&(n=mi(n),ur(e.stateNode,e.type,n))}}function ro(e){Pn?On?On.push(e):On=[e]:Pn=e}function oo(){if(Pn){var e=Pn,n=On;if(On=Pn=null,Kn(e),n)for(e=0;e<n.length;e++)Kn(n[e])}}function so(e,n){return e(n)}function dr(){}var Qn=!1;function fr(e,n,r){if(Qn)return e(n,r);Qn=!0;try{return so(e,n,r)}finally{Qn=!1,(Pn!==null||On!==null)&&(dr(),oo())}}function M(e,n){var r=e.stateNode;if(r===null)return null;var i=mi(r);if(i===null)return null;r=i[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var re=!1;if(y)try{var Se={};Object.defineProperty(Se,"passive",{get:function(){re=!0}}),window.addEventListener("test",Se,Se),window.removeEventListener("test",Se,Se)}catch{re=!1}function Be(e,n,r,i,c,u,f,h,v){var N=Array.prototype.slice.call(arguments,3);try{n.apply(r,N)}catch(D){this.onError(D)}}var rt=!1,Ct=null,Dt=!1,Gt=null,kn={onError:function(e){rt=!0,Ct=e}};function tt(e,n,r,i,c,u,f,h,v){rt=!1,Ct=null,Be.apply(kn,arguments)}function Mn(e,n,r,i,c,u,f,h,v){if(tt.apply(this,arguments),rt){if(rt){var N=Ct;rt=!1,Ct=null}else throw Error(a(198));Dt||(Dt=!0,Gt=N)}}function cn(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function w(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ne(e){if(cn(e)!==e)throw Error(a(188))}function P(e){var n=e.alternate;if(!n){if(n=cn(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,i=n;;){var c=r.return;if(c===null)break;var u=c.alternate;if(u===null){if(i=c.return,i!==null){r=i;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===r)return ne(c),e;if(u===i)return ne(c),n;u=u.sibling}throw Error(a(188))}if(r.return!==i.return)r=c,i=u;else{for(var f=!1,h=c.child;h;){if(h===r){f=!0,r=c,i=u;break}if(h===i){f=!0,i=c,r=u;break}h=h.sibling}if(!f){for(h=u.child;h;){if(h===r){f=!0,r=u,i=c;break}if(h===i){f=!0,i=u,r=c;break}h=h.sibling}if(!f)throw Error(a(189))}}if(r.alternate!==i)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function B(e){return e=P(e),e!==null?me(e):null}function me(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=me(e);if(n!==null)return n;e=e.sibling}return null}var Ye=o.unstable_scheduleCallback,Ae=o.unstable_cancelCallback,pr=o.unstable_shouldYield,_t=o.unstable_requestPaint,qe=o.unstable_now,zr=o.unstable_getCurrentPriorityLevel,Cn=o.unstable_ImmediatePriority,io=o.unstable_UserBlockingPriority,Ks=o.unstable_NormalPriority,am=o.unstable_LowPriority,Fu=o.unstable_IdlePriority,Qs=null,zn=null;function lm(e){if(zn&&typeof zn.onCommitFiberRoot=="function")try{zn.onCommitFiberRoot(Qs,e,void 0,(e.current.flags&128)===128)}catch{}}var En=Math.clz32?Math.clz32:dm,cm=Math.log,um=Math.LN2;function dm(e){return e>>>=0,e===0?32:31-(cm(e)/um|0)|0}var Xs=64,Js=4194304;function Go(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Zs(e,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,c=e.suspendedLanes,u=e.pingedLanes,f=r&268435455;if(f!==0){var h=f&~c;h!==0?i=Go(h):(u&=f,u!==0&&(i=Go(u)))}else f=r&~c,f!==0?i=Go(f):u!==0&&(i=Go(u));if(i===0)return 0;if(n!==0&&n!==i&&(n&c)===0&&(c=i&-i,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((i&4)!==0&&(i|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=i;0<n;)r=31-En(n),c=1<<r,i|=e[r],n&=~c;return i}function fm(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pm(e,n){for(var r=e.suspendedLanes,i=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes;0<u;){var f=31-En(u),h=1<<f,v=c[f];v===-1?((h&r)===0||(h&i)!==0)&&(c[f]=fm(h,n)):v<=n&&(e.expiredLanes|=h),u&=~h}}function Wa(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Du(){var e=Xs;return Xs<<=1,(Xs&4194240)===0&&(Xs=64),e}function Ga(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function Yo(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-En(n),e[n]=r}function hm(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var c=31-En(r),u=1<<c;n[c]=0,i[c]=-1,e[c]=-1,r&=~u}}function Ya(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var i=31-En(r),c=1<<i;c&n|e[i]&n&&(e[i]|=n),r&=~c}}var Je=0;function Bu(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Hu,qa,Uu,Vu,Wu,Ka=!1,ei=[],hr=null,mr=null,gr=null,qo=new Map,Ko=new Map,xr=[],mm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gu(e,n){switch(e){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":qo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ko.delete(n.pointerId)}}function Qo(e,n,r,i,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:r,eventSystemFlags:i,nativeEvent:u,targetContainers:[c]},n!==null&&(n=us(n),n!==null&&qa(n)),e):(e.eventSystemFlags|=i,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function gm(e,n,r,i,c){switch(n){case"focusin":return hr=Qo(hr,e,n,r,i,c),!0;case"dragenter":return mr=Qo(mr,e,n,r,i,c),!0;case"mouseover":return gr=Qo(gr,e,n,r,i,c),!0;case"pointerover":var u=c.pointerId;return qo.set(u,Qo(qo.get(u)||null,e,n,r,i,c)),!0;case"gotpointercapture":return u=c.pointerId,Ko.set(u,Qo(Ko.get(u)||null,e,n,r,i,c)),!0}return!1}function Yu(e){var n=Fr(e.target);if(n!==null){var r=cn(n);if(r!==null){if(n=r.tag,n===13){if(n=w(r),n!==null){e.blockedOn=n,Wu(e.priority,function(){Uu(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ti(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=Xa(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);Fe=i,r.target.dispatchEvent(i),Fe=null}else return n=us(r),n!==null&&qa(n),e.blockedOn=r,!1;n.shift()}return!0}function qu(e,n,r){ti(e)&&r.delete(n)}function xm(){Ka=!1,hr!==null&&ti(hr)&&(hr=null),mr!==null&&ti(mr)&&(mr=null),gr!==null&&ti(gr)&&(gr=null),qo.forEach(qu),Ko.forEach(qu)}function Xo(e,n){e.blockedOn===n&&(e.blockedOn=null,Ka||(Ka=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,xm)))}function Jo(e){function n(c){return Xo(c,e)}if(0<ei.length){Xo(ei[0],e);for(var r=1;r<ei.length;r++){var i=ei[r];i.blockedOn===e&&(i.blockedOn=null)}}for(hr!==null&&Xo(hr,e),mr!==null&&Xo(mr,e),gr!==null&&Xo(gr,e),qo.forEach(n),Ko.forEach(n),r=0;r<xr.length;r++)i=xr[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<xr.length&&(r=xr[0],r.blockedOn===null);)Yu(r),r.blockedOn===null&&xr.shift()}var ao=Ee.ReactCurrentBatchConfig,ni=!0;function ym(e,n,r,i){var c=Je,u=ao.transition;ao.transition=null;try{Je=1,Qa(e,n,r,i)}finally{Je=c,ao.transition=u}}function vm(e,n,r,i){var c=Je,u=ao.transition;ao.transition=null;try{Je=4,Qa(e,n,r,i)}finally{Je=c,ao.transition=u}}function Qa(e,n,r,i){if(ni){var c=Xa(e,n,r,i);if(c===null)hl(e,n,i,ri,r),Gu(e,i);else if(gm(c,e,n,r,i))i.stopPropagation();else if(Gu(e,i),n&4&&-1<mm.indexOf(e)){for(;c!==null;){var u=us(c);if(u!==null&&Hu(u),u=Xa(e,n,r,i),u===null&&hl(e,n,i,ri,r),u===c)break;c=u}c!==null&&i.stopPropagation()}else hl(e,n,i,null,r)}}var ri=null;function Xa(e,n,r,i){if(ri=null,e=qn(i),e=Fr(e),e!==null)if(n=cn(e),n===null)e=null;else if(r=n.tag,r===13){if(e=w(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return ri=e,null}function Ku(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zr()){case Cn:return 1;case io:return 4;case Ks:case am:return 16;case Fu:return 536870912;default:return 16}default:return 16}}var yr=null,Ja=null,oi=null;function Qu(){if(oi)return oi;var e,n=Ja,r=n.length,i,c="value"in yr?yr.value:yr.textContent,u=c.length;for(e=0;e<r&&n[e]===c[e];e++);var f=r-e;for(i=1;i<=f&&n[r-i]===c[u-i];i++);return oi=c.slice(e,1<i?1-i:void 0)}function si(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ii(){return!0}function Xu(){return!1}function un(e){function n(r,i,c,u,f){this._reactName=r,this._targetInst=c,this.type=i,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(r=e[h],this[h]=r?r(u):u[h]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ii:Xu,this.isPropagationStopped=Xu,this}return T(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=ii)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=ii)},persist:function(){},isPersistent:ii}),n}var lo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Za=un(lo),Zo=T({},lo,{view:0,detail:0}),bm=un(Zo),el,tl,es,ai=T({},Zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==es&&(es&&e.type==="mousemove"?(el=e.screenX-es.screenX,tl=e.screenY-es.screenY):tl=el=0,es=e),el)},movementY:function(e){return"movementY"in e?e.movementY:tl}}),Ju=un(ai),wm=T({},ai,{dataTransfer:0}),Sm=un(wm),km=T({},Zo,{relatedTarget:0}),nl=un(km),Cm=T({},lo,{animationName:0,elapsedTime:0,pseudoElement:0}),Em=un(Cm),jm=T({},lo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Nm=un(jm),_m=T({},lo,{data:0}),Zu=un(_m),Im={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$m={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Tm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Am(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Tm[e])?!!n[e]:!1}function rl(){return Am}var Rm=T({},Zo,{key:function(e){if(e.key){var n=Im[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=si(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$m[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rl,charCode:function(e){return e.type==="keypress"?si(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?si(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Lm=un(Rm),Pm=T({},ai,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ed=un(Pm),Om=T({},Zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rl}),Mm=un(Om),zm=T({},lo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fm=un(zm),Dm=T({},ai,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Bm=un(Dm),Hm=[9,13,27,32],ol=y&&"CompositionEvent"in window,ts=null;y&&"documentMode"in document&&(ts=document.documentMode);var Um=y&&"TextEvent"in window&&!ts,td=y&&(!ol||ts&&8<ts&&11>=ts),nd=" ",rd=!1;function od(e,n){switch(e){case"keyup":return Hm.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var co=!1;function Vm(e,n){switch(e){case"compositionend":return sd(n);case"keypress":return n.which!==32?null:(rd=!0,nd);case"textInput":return e=n.data,e===nd&&rd?null:e;default:return null}}function Wm(e,n){if(co)return e==="compositionend"||!ol&&od(e,n)?(e=Qu(),oi=Ja=yr=null,co=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return td&&n.locale!=="ko"?null:n.data;default:return null}}var Gm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function id(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Gm[e.type]:n==="textarea"}function ad(e,n,r,i){ro(i),n=fi(n,"onChange"),0<n.length&&(r=new Za("onChange","change",null,r,i),e.push({event:r,listeners:n}))}var ns=null,rs=null;function Ym(e){Ed(e,0)}function li(e){var n=mo(e);if(Qt(n))return e}function qm(e,n){if(e==="change")return n}var ld=!1;if(y){var sl;if(y){var il="oninput"in document;if(!il){var cd=document.createElement("div");cd.setAttribute("oninput","return;"),il=typeof cd.oninput=="function"}sl=il}else sl=!1;ld=sl&&(!document.documentMode||9<document.documentMode)}function ud(){ns&&(ns.detachEvent("onpropertychange",dd),rs=ns=null)}function dd(e){if(e.propertyName==="value"&&li(rs)){var n=[];ad(n,rs,e,qn(e)),fr(Ym,n)}}function Km(e,n,r){e==="focusin"?(ud(),ns=n,rs=r,ns.attachEvent("onpropertychange",dd)):e==="focusout"&&ud()}function Qm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return li(rs)}function Xm(e,n){if(e==="click")return li(n)}function Jm(e,n){if(e==="input"||e==="change")return li(n)}function Zm(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var jn=typeof Object.is=="function"?Object.is:Zm;function os(e,n){if(jn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),i=Object.keys(n);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var c=r[i];if(!g.call(n,c)||!jn(e[c],n[c]))return!1}return!0}function fd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function pd(e,n){var r=fd(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=n&&i>=n)return{node:r,offset:n-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=fd(r)}}function hd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?hd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function md(){for(var e=window,n=gt();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=gt(e.document)}return n}function al(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function e0(e){var n=md(),r=e.focusedElem,i=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&hd(r.ownerDocument.documentElement,r)){if(i!==null&&al(r)){if(n=i.start,e=i.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var c=r.textContent.length,u=Math.min(i.start,c);i=i.end===void 0?u:Math.min(i.end,c),!e.extend&&u>i&&(c=i,i=u,u=c),c=pd(r,u);var f=pd(r,i);c&&f&&(e.rangeCount!==1||e.anchorNode!==c.node||e.anchorOffset!==c.offset||e.focusNode!==f.node||e.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),e.removeAllRanges(),u>i?(e.addRange(n),e.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var t0=y&&"documentMode"in document&&11>=document.documentMode,uo=null,ll=null,ss=null,cl=!1;function gd(e,n,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;cl||uo==null||uo!==gt(i)||(i=uo,"selectionStart"in i&&al(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ss&&os(ss,i)||(ss=i,i=fi(ll,"onSelect"),0<i.length&&(n=new Za("onSelect","select",null,n,r),e.push({event:n,listeners:i}),n.target=uo)))}function ci(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var fo={animationend:ci("Animation","AnimationEnd"),animationiteration:ci("Animation","AnimationIteration"),animationstart:ci("Animation","AnimationStart"),transitionend:ci("Transition","TransitionEnd")},ul={},xd={};y&&(xd=document.createElement("div").style,"AnimationEvent"in window||(delete fo.animationend.animation,delete fo.animationiteration.animation,delete fo.animationstart.animation),"TransitionEvent"in window||delete fo.transitionend.transition);function ui(e){if(ul[e])return ul[e];if(!fo[e])return e;var n=fo[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in xd)return ul[e]=n[r];return e}var yd=ui("animationend"),vd=ui("animationiteration"),bd=ui("animationstart"),wd=ui("transitionend"),Sd=new Map,kd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vr(e,n){Sd.set(e,n),p(n,[e])}for(var dl=0;dl<kd.length;dl++){var fl=kd[dl],n0=fl.toLowerCase(),r0=fl[0].toUpperCase()+fl.slice(1);vr(n0,"on"+r0)}vr(yd,"onAnimationEnd"),vr(vd,"onAnimationIteration"),vr(bd,"onAnimationStart"),vr("dblclick","onDoubleClick"),vr("focusin","onFocus"),vr("focusout","onBlur"),vr(wd,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var is="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),o0=new Set("cancel close invalid load scroll toggle".split(" ").concat(is));function Cd(e,n,r){var i=e.type||"unknown-event";e.currentTarget=r,Mn(i,n,void 0,e),e.currentTarget=null}function Ed(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],c=i.event;i=i.listeners;e:{var u=void 0;if(n)for(var f=i.length-1;0<=f;f--){var h=i[f],v=h.instance,N=h.currentTarget;if(h=h.listener,v!==u&&c.isPropagationStopped())break e;Cd(c,h,N),u=v}else for(f=0;f<i.length;f++){if(h=i[f],v=h.instance,N=h.currentTarget,h=h.listener,v!==u&&c.isPropagationStopped())break e;Cd(c,h,N),u=v}}}if(Dt)throw e=Gt,Dt=!1,Gt=null,e}function ot(e,n){var r=n[bl];r===void 0&&(r=n[bl]=new Set);var i=e+"__bubble";r.has(i)||(jd(n,e,2,!1),r.add(i))}function pl(e,n,r){var i=0;n&&(i|=4),jd(r,e,i,n)}var di="_reactListening"+Math.random().toString(36).slice(2);function as(e){if(!e[di]){e[di]=!0,l.forEach(function(r){r!=="selectionchange"&&(o0.has(r)||pl(r,!1,e),pl(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[di]||(n[di]=!0,pl("selectionchange",!1,n))}}function jd(e,n,r,i){switch(Ku(n)){case 1:var c=ym;break;case 4:c=vm;break;default:c=Qa}r=c.bind(null,n,r,e),c=void 0,!re||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),i?c!==void 0?e.addEventListener(n,r,{capture:!0,passive:c}):e.addEventListener(n,r,!0):c!==void 0?e.addEventListener(n,r,{passive:c}):e.addEventListener(n,r,!1)}function hl(e,n,r,i,c){var u=i;if((n&1)===0&&(n&2)===0&&i!==null)e:for(;;){if(i===null)return;var f=i.tag;if(f===3||f===4){var h=i.stateNode.containerInfo;if(h===c||h.nodeType===8&&h.parentNode===c)break;if(f===4)for(f=i.return;f!==null;){var v=f.tag;if((v===3||v===4)&&(v=f.stateNode.containerInfo,v===c||v.nodeType===8&&v.parentNode===c))return;f=f.return}for(;h!==null;){if(f=Fr(h),f===null)return;if(v=f.tag,v===5||v===6){i=u=f;continue e}h=h.parentNode}}i=i.return}fr(function(){var N=u,D=qn(r),U=[];e:{var F=Sd.get(e);if(F!==void 0){var se=Za,fe=e;switch(e){case"keypress":if(si(r)===0)break e;case"keydown":case"keyup":se=Lm;break;case"focusin":fe="focus",se=nl;break;case"focusout":fe="blur",se=nl;break;case"beforeblur":case"afterblur":se=nl;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":se=Ju;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":se=Sm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":se=Mm;break;case yd:case vd:case bd:se=Em;break;case wd:se=Fm;break;case"scroll":se=bm;break;case"wheel":se=Bm;break;case"copy":case"cut":case"paste":se=Nm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":se=ed}var pe=(n&4)!==0,yt=!pe&&e==="scroll",S=pe?F!==null?F+"Capture":null:F;pe=[];for(var b=N,j;b!==null;){j=b;var G=j.stateNode;if(j.tag===5&&G!==null&&(j=G,S!==null&&(G=M(b,S),G!=null&&pe.push(ls(b,G,j)))),yt)break;b=b.return}0<pe.length&&(F=new se(F,fe,null,r,D),U.push({event:F,listeners:pe}))}}if((n&7)===0){e:{if(F=e==="mouseover"||e==="pointerover",se=e==="mouseout"||e==="pointerout",F&&r!==Fe&&(fe=r.relatedTarget||r.fromElement)&&(Fr(fe)||fe[Xn]))break e;if((se||F)&&(F=D.window===D?D:(F=D.ownerDocument)?F.defaultView||F.parentWindow:window,se?(fe=r.relatedTarget||r.toElement,se=N,fe=fe?Fr(fe):null,fe!==null&&(yt=cn(fe),fe!==yt||fe.tag!==5&&fe.tag!==6)&&(fe=null)):(se=null,fe=N),se!==fe)){if(pe=Ju,G="onMouseLeave",S="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(pe=ed,G="onPointerLeave",S="onPointerEnter",b="pointer"),yt=se==null?F:mo(se),j=fe==null?F:mo(fe),F=new pe(G,b+"leave",se,r,D),F.target=yt,F.relatedTarget=j,G=null,Fr(D)===N&&(pe=new pe(S,b+"enter",fe,r,D),pe.target=j,pe.relatedTarget=yt,G=pe),yt=G,se&&fe)t:{for(pe=se,S=fe,b=0,j=pe;j;j=po(j))b++;for(j=0,G=S;G;G=po(G))j++;for(;0<b-j;)pe=po(pe),b--;for(;0<j-b;)S=po(S),j--;for(;b--;){if(pe===S||S!==null&&pe===S.alternate)break t;pe=po(pe),S=po(S)}pe=null}else pe=null;se!==null&&Nd(U,F,se,pe,!1),fe!==null&&yt!==null&&Nd(U,yt,fe,pe,!0)}}e:{if(F=N?mo(N):window,se=F.nodeName&&F.nodeName.toLowerCase(),se==="select"||se==="input"&&F.type==="file")var xe=qm;else if(id(F))if(ld)xe=Jm;else{xe=Qm;var je=Km}else(se=F.nodeName)&&se.toLowerCase()==="input"&&(F.type==="checkbox"||F.type==="radio")&&(xe=Xm);if(xe&&(xe=xe(e,N))){ad(U,xe,r,D);break e}je&&je(e,F,N),e==="focusout"&&(je=F._wrapperState)&&je.controlled&&F.type==="number"&&W(F,"number",F.value)}switch(je=N?mo(N):window,e){case"focusin":(id(je)||je.contentEditable==="true")&&(uo=je,ll=N,ss=null);break;case"focusout":ss=ll=uo=null;break;case"mousedown":cl=!0;break;case"contextmenu":case"mouseup":case"dragend":cl=!1,gd(U,r,D);break;case"selectionchange":if(t0)break;case"keydown":case"keyup":gd(U,r,D)}var Ne;if(ol)e:{switch(e){case"compositionstart":var $e="onCompositionStart";break e;case"compositionend":$e="onCompositionEnd";break e;case"compositionupdate":$e="onCompositionUpdate";break e}$e=void 0}else co?od(e,r)&&($e="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&($e="onCompositionStart");$e&&(td&&r.locale!=="ko"&&(co||$e!=="onCompositionStart"?$e==="onCompositionEnd"&&co&&(Ne=Qu()):(yr=D,Ja="value"in yr?yr.value:yr.textContent,co=!0)),je=fi(N,$e),0<je.length&&($e=new Zu($e,e,null,r,D),U.push({event:$e,listeners:je}),Ne?$e.data=Ne:(Ne=sd(r),Ne!==null&&($e.data=Ne)))),(Ne=Um?Vm(e,r):Wm(e,r))&&(N=fi(N,"onBeforeInput"),0<N.length&&(D=new Zu("onBeforeInput","beforeinput",null,r,D),U.push({event:D,listeners:N}),D.data=Ne))}Ed(U,n)})}function ls(e,n,r){return{instance:e,listener:n,currentTarget:r}}function fi(e,n){for(var r=n+"Capture",i=[];e!==null;){var c=e,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=M(e,r),u!=null&&i.unshift(ls(e,u,c)),u=M(e,n),u!=null&&i.push(ls(e,u,c))),e=e.return}return i}function po(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Nd(e,n,r,i,c){for(var u=n._reactName,f=[];r!==null&&r!==i;){var h=r,v=h.alternate,N=h.stateNode;if(v!==null&&v===i)break;h.tag===5&&N!==null&&(h=N,c?(v=M(r,u),v!=null&&f.unshift(ls(r,v,h))):c||(v=M(r,u),v!=null&&f.push(ls(r,v,h)))),r=r.return}f.length!==0&&e.push({event:n,listeners:f})}var s0=/\r\n?/g,i0=/\u0000|\uFFFD/g;function _d(e){return(typeof e=="string"?e:""+e).replace(s0,`
`).replace(i0,"")}function pi(e,n,r){if(n=_d(n),_d(e)!==n&&r)throw Error(a(425))}function hi(){}var ml=null,gl=null;function xl(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var yl=typeof setTimeout=="function"?setTimeout:void 0,a0=typeof clearTimeout=="function"?clearTimeout:void 0,Id=typeof Promise=="function"?Promise:void 0,l0=typeof queueMicrotask=="function"?queueMicrotask:typeof Id<"u"?function(e){return Id.resolve(null).then(e).catch(c0)}:yl;function c0(e){setTimeout(function(){throw e})}function vl(e,n){var r=n,i=0;do{var c=r.nextSibling;if(e.removeChild(r),c&&c.nodeType===8)if(r=c.data,r==="/$"){if(i===0){e.removeChild(c),Jo(n);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=c}while(r);Jo(n)}function br(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function $d(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var ho=Math.random().toString(36).slice(2),Fn="__reactFiber$"+ho,cs="__reactProps$"+ho,Xn="__reactContainer$"+ho,bl="__reactEvents$"+ho,u0="__reactListeners$"+ho,d0="__reactHandles$"+ho;function Fr(e){var n=e[Fn];if(n)return n;for(var r=e.parentNode;r;){if(n=r[Xn]||r[Fn]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=$d(e);e!==null;){if(r=e[Fn])return r;e=$d(e)}return n}e=r,r=e.parentNode}return null}function us(e){return e=e[Fn]||e[Xn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function mo(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function mi(e){return e[cs]||null}var wl=[],go=-1;function wr(e){return{current:e}}function st(e){0>go||(e.current=wl[go],wl[go]=null,go--)}function nt(e,n){go++,wl[go]=e.current,e.current=n}var Sr={},Bt=wr(Sr),Jt=wr(!1),Dr=Sr;function xo(e,n){var r=e.type.contextTypes;if(!r)return Sr;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===n)return i.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in r)c[u]=n[u];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=c),c}function Zt(e){return e=e.childContextTypes,e!=null}function gi(){st(Jt),st(Bt)}function Td(e,n,r){if(Bt.current!==Sr)throw Error(a(168));nt(Bt,n),nt(Jt,r)}function Ad(e,n,r){var i=e.stateNode;if(n=n.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var c in i)if(!(c in n))throw Error(a(108,ke(e)||"Unknown",c));return T({},r,i)}function xi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Sr,Dr=Bt.current,nt(Bt,e),nt(Jt,Jt.current),!0}function Rd(e,n,r){var i=e.stateNode;if(!i)throw Error(a(169));r?(e=Ad(e,n,Dr),i.__reactInternalMemoizedMergedChildContext=e,st(Jt),st(Bt),nt(Bt,e)):st(Jt),nt(Jt,r)}var Jn=null,yi=!1,Sl=!1;function Ld(e){Jn===null?Jn=[e]:Jn.push(e)}function f0(e){yi=!0,Ld(e)}function kr(){if(!Sl&&Jn!==null){Sl=!0;var e=0,n=Je;try{var r=Jn;for(Je=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}Jn=null,yi=!1}catch(c){throw Jn!==null&&(Jn=Jn.slice(e+1)),Ye(Cn,kr),c}finally{Je=n,Sl=!1}}return null}var yo=[],vo=0,vi=null,bi=0,mn=[],gn=0,Br=null,Zn=1,er="";function Hr(e,n){yo[vo++]=bi,yo[vo++]=vi,vi=e,bi=n}function Pd(e,n,r){mn[gn++]=Zn,mn[gn++]=er,mn[gn++]=Br,Br=e;var i=Zn;e=er;var c=32-En(i)-1;i&=~(1<<c),r+=1;var u=32-En(n)+c;if(30<u){var f=c-c%5;u=(i&(1<<f)-1).toString(32),i>>=f,c-=f,Zn=1<<32-En(n)+c|r<<c|i,er=u+e}else Zn=1<<u|r<<c|i,er=e}function kl(e){e.return!==null&&(Hr(e,1),Pd(e,1,0))}function Cl(e){for(;e===vi;)vi=yo[--vo],yo[vo]=null,bi=yo[--vo],yo[vo]=null;for(;e===Br;)Br=mn[--gn],mn[gn]=null,er=mn[--gn],mn[gn]=null,Zn=mn[--gn],mn[gn]=null}var dn=null,fn=null,at=!1,Nn=null;function Od(e,n){var r=bn(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function Md(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,dn=e,fn=br(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,dn=e,fn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=Br!==null?{id:Zn,overflow:er}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=bn(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,dn=e,fn=null,!0):!1;default:return!1}}function El(e){return(e.mode&1)!==0&&(e.flags&128)===0}function jl(e){if(at){var n=fn;if(n){var r=n;if(!Md(e,n)){if(El(e))throw Error(a(418));n=br(r.nextSibling);var i=dn;n&&Md(e,n)?Od(i,r):(e.flags=e.flags&-4097|2,at=!1,dn=e)}}else{if(El(e))throw Error(a(418));e.flags=e.flags&-4097|2,at=!1,dn=e}}}function zd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;dn=e}function wi(e){if(e!==dn)return!1;if(!at)return zd(e),at=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!xl(e.type,e.memoizedProps)),n&&(n=fn)){if(El(e))throw Fd(),Error(a(418));for(;n;)Od(e,n),n=br(n.nextSibling)}if(zd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){fn=br(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}fn=null}}else fn=dn?br(e.stateNode.nextSibling):null;return!0}function Fd(){for(var e=fn;e;)e=br(e.nextSibling)}function bo(){fn=dn=null,at=!1}function Nl(e){Nn===null?Nn=[e]:Nn.push(e)}var p0=Ee.ReactCurrentBatchConfig;function ds(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(a(309));var i=r.stateNode}if(!i)throw Error(a(147,e));var c=i,u=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var h=c.refs;f===null?delete h[u]:h[u]=f},n._stringRef=u,n)}if(typeof e!="string")throw Error(a(284));if(!r._owner)throw Error(a(290,e))}return e}function Si(e,n){throw e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Dd(e){var n=e._init;return n(e._payload)}function Bd(e){function n(S,b){if(e){var j=S.deletions;j===null?(S.deletions=[b],S.flags|=16):j.push(b)}}function r(S,b){if(!e)return null;for(;b!==null;)n(S,b),b=b.sibling;return null}function i(S,b){for(S=new Map;b!==null;)b.key!==null?S.set(b.key,b):S.set(b.index,b),b=b.sibling;return S}function c(S,b){return S=Tr(S,b),S.index=0,S.sibling=null,S}function u(S,b,j){return S.index=j,e?(j=S.alternate,j!==null?(j=j.index,j<b?(S.flags|=2,b):j):(S.flags|=2,b)):(S.flags|=1048576,b)}function f(S){return e&&S.alternate===null&&(S.flags|=2),S}function h(S,b,j,G){return b===null||b.tag!==6?(b=yc(j,S.mode,G),b.return=S,b):(b=c(b,j),b.return=S,b)}function v(S,b,j,G){var xe=j.type;return xe===K?D(S,b,j.props.children,G,j.key):b!==null&&(b.elementType===xe||typeof xe=="object"&&xe!==null&&xe.$$typeof===Ce&&Dd(xe)===b.type)?(G=c(b,j.props),G.ref=ds(S,b,j),G.return=S,G):(G=Gi(j.type,j.key,j.props,null,S.mode,G),G.ref=ds(S,b,j),G.return=S,G)}function N(S,b,j,G){return b===null||b.tag!==4||b.stateNode.containerInfo!==j.containerInfo||b.stateNode.implementation!==j.implementation?(b=vc(j,S.mode,G),b.return=S,b):(b=c(b,j.children||[]),b.return=S,b)}function D(S,b,j,G,xe){return b===null||b.tag!==7?(b=Qr(j,S.mode,G,xe),b.return=S,b):(b=c(b,j),b.return=S,b)}function U(S,b,j){if(typeof b=="string"&&b!==""||typeof b=="number")return b=yc(""+b,S.mode,j),b.return=S,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ve:return j=Gi(b.type,b.key,b.props,null,S.mode,j),j.ref=ds(S,null,b),j.return=S,j;case Ie:return b=vc(b,S.mode,j),b.return=S,b;case Ce:var G=b._init;return U(S,G(b._payload),j)}if(Wt(b)||R(b))return b=Qr(b,S.mode,j,null),b.return=S,b;Si(S,b)}return null}function F(S,b,j,G){var xe=b!==null?b.key:null;if(typeof j=="string"&&j!==""||typeof j=="number")return xe!==null?null:h(S,b,""+j,G);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case ve:return j.key===xe?v(S,b,j,G):null;case Ie:return j.key===xe?N(S,b,j,G):null;case Ce:return xe=j._init,F(S,b,xe(j._payload),G)}if(Wt(j)||R(j))return xe!==null?null:D(S,b,j,G,null);Si(S,j)}return null}function se(S,b,j,G,xe){if(typeof G=="string"&&G!==""||typeof G=="number")return S=S.get(j)||null,h(b,S,""+G,xe);if(typeof G=="object"&&G!==null){switch(G.$$typeof){case ve:return S=S.get(G.key===null?j:G.key)||null,v(b,S,G,xe);case Ie:return S=S.get(G.key===null?j:G.key)||null,N(b,S,G,xe);case Ce:var je=G._init;return se(S,b,j,je(G._payload),xe)}if(Wt(G)||R(G))return S=S.get(j)||null,D(b,S,G,xe,null);Si(b,G)}return null}function fe(S,b,j,G){for(var xe=null,je=null,Ne=b,$e=b=0,Tt=null;Ne!==null&&$e<j.length;$e++){Ne.index>$e?(Tt=Ne,Ne=null):Tt=Ne.sibling;var Ve=F(S,Ne,j[$e],G);if(Ve===null){Ne===null&&(Ne=Tt);break}e&&Ne&&Ve.alternate===null&&n(S,Ne),b=u(Ve,b,$e),je===null?xe=Ve:je.sibling=Ve,je=Ve,Ne=Tt}if($e===j.length)return r(S,Ne),at&&Hr(S,$e),xe;if(Ne===null){for(;$e<j.length;$e++)Ne=U(S,j[$e],G),Ne!==null&&(b=u(Ne,b,$e),je===null?xe=Ne:je.sibling=Ne,je=Ne);return at&&Hr(S,$e),xe}for(Ne=i(S,Ne);$e<j.length;$e++)Tt=se(Ne,S,$e,j[$e],G),Tt!==null&&(e&&Tt.alternate!==null&&Ne.delete(Tt.key===null?$e:Tt.key),b=u(Tt,b,$e),je===null?xe=Tt:je.sibling=Tt,je=Tt);return e&&Ne.forEach(function(Ar){return n(S,Ar)}),at&&Hr(S,$e),xe}function pe(S,b,j,G){var xe=R(j);if(typeof xe!="function")throw Error(a(150));if(j=xe.call(j),j==null)throw Error(a(151));for(var je=xe=null,Ne=b,$e=b=0,Tt=null,Ve=j.next();Ne!==null&&!Ve.done;$e++,Ve=j.next()){Ne.index>$e?(Tt=Ne,Ne=null):Tt=Ne.sibling;var Ar=F(S,Ne,Ve.value,G);if(Ar===null){Ne===null&&(Ne=Tt);break}e&&Ne&&Ar.alternate===null&&n(S,Ne),b=u(Ar,b,$e),je===null?xe=Ar:je.sibling=Ar,je=Ar,Ne=Tt}if(Ve.done)return r(S,Ne),at&&Hr(S,$e),xe;if(Ne===null){for(;!Ve.done;$e++,Ve=j.next())Ve=U(S,Ve.value,G),Ve!==null&&(b=u(Ve,b,$e),je===null?xe=Ve:je.sibling=Ve,je=Ve);return at&&Hr(S,$e),xe}for(Ne=i(S,Ne);!Ve.done;$e++,Ve=j.next())Ve=se(Ne,S,$e,Ve.value,G),Ve!==null&&(e&&Ve.alternate!==null&&Ne.delete(Ve.key===null?$e:Ve.key),b=u(Ve,b,$e),je===null?xe=Ve:je.sibling=Ve,je=Ve);return e&&Ne.forEach(function(G0){return n(S,G0)}),at&&Hr(S,$e),xe}function yt(S,b,j,G){if(typeof j=="object"&&j!==null&&j.type===K&&j.key===null&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case ve:e:{for(var xe=j.key,je=b;je!==null;){if(je.key===xe){if(xe=j.type,xe===K){if(je.tag===7){r(S,je.sibling),b=c(je,j.props.children),b.return=S,S=b;break e}}else if(je.elementType===xe||typeof xe=="object"&&xe!==null&&xe.$$typeof===Ce&&Dd(xe)===je.type){r(S,je.sibling),b=c(je,j.props),b.ref=ds(S,je,j),b.return=S,S=b;break e}r(S,je);break}else n(S,je);je=je.sibling}j.type===K?(b=Qr(j.props.children,S.mode,G,j.key),b.return=S,S=b):(G=Gi(j.type,j.key,j.props,null,S.mode,G),G.ref=ds(S,b,j),G.return=S,S=G)}return f(S);case Ie:e:{for(je=j.key;b!==null;){if(b.key===je)if(b.tag===4&&b.stateNode.containerInfo===j.containerInfo&&b.stateNode.implementation===j.implementation){r(S,b.sibling),b=c(b,j.children||[]),b.return=S,S=b;break e}else{r(S,b);break}else n(S,b);b=b.sibling}b=vc(j,S.mode,G),b.return=S,S=b}return f(S);case Ce:return je=j._init,yt(S,b,je(j._payload),G)}if(Wt(j))return fe(S,b,j,G);if(R(j))return pe(S,b,j,G);Si(S,j)}return typeof j=="string"&&j!==""||typeof j=="number"?(j=""+j,b!==null&&b.tag===6?(r(S,b.sibling),b=c(b,j),b.return=S,S=b):(r(S,b),b=yc(j,S.mode,G),b.return=S,S=b),f(S)):r(S,b)}return yt}var wo=Bd(!0),Hd=Bd(!1),ki=wr(null),Ci=null,So=null,_l=null;function Il(){_l=So=Ci=null}function $l(e){var n=ki.current;st(ki),e._currentValue=n}function Tl(e,n,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,i!==null&&(i.childLanes|=n)):i!==null&&(i.childLanes&n)!==n&&(i.childLanes|=n),e===r)break;e=e.return}}function ko(e,n){Ci=e,_l=So=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(en=!0),e.firstContext=null)}function xn(e){var n=e._currentValue;if(_l!==e)if(e={context:e,memoizedValue:n,next:null},So===null){if(Ci===null)throw Error(a(308));So=e,Ci.dependencies={lanes:0,firstContext:e}}else So=So.next=e;return n}var Ur=null;function Al(e){Ur===null?Ur=[e]:Ur.push(e)}function Ud(e,n,r,i){var c=n.interleaved;return c===null?(r.next=r,Al(n)):(r.next=c.next,c.next=r),n.interleaved=r,tr(e,i)}function tr(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Cr=!1;function Rl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function nr(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Er(e,n,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(He&2)!==0){var c=i.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),i.pending=n,tr(e,r)}return c=i.interleaved,c===null?(n.next=n,Al(i)):(n.next=c.next,c.next=n),i.interleaved=n,tr(e,r)}function Ei(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,Ya(e,r)}}function Wd(e,n){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var c=null,u=null;if(r=r.firstBaseUpdate,r!==null){do{var f={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};u===null?c=u=f:u=u.next=f,r=r.next}while(r!==null);u===null?c=u=n:u=u.next=n}else c=u=n;r={baseState:i.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function ji(e,n,r,i){var c=e.updateQueue;Cr=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,h=c.shared.pending;if(h!==null){c.shared.pending=null;var v=h,N=v.next;v.next=null,f===null?u=N:f.next=N,f=v;var D=e.alternate;D!==null&&(D=D.updateQueue,h=D.lastBaseUpdate,h!==f&&(h===null?D.firstBaseUpdate=N:h.next=N,D.lastBaseUpdate=v))}if(u!==null){var U=c.baseState;f=0,D=N=v=null,h=u;do{var F=h.lane,se=h.eventTime;if((i&F)===F){D!==null&&(D=D.next={eventTime:se,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,next:null});e:{var fe=e,pe=h;switch(F=n,se=r,pe.tag){case 1:if(fe=pe.payload,typeof fe=="function"){U=fe.call(se,U,F);break e}U=fe;break e;case 3:fe.flags=fe.flags&-65537|128;case 0:if(fe=pe.payload,F=typeof fe=="function"?fe.call(se,U,F):fe,F==null)break e;U=T({},U,F);break e;case 2:Cr=!0}}h.callback!==null&&h.lane!==0&&(e.flags|=64,F=c.effects,F===null?c.effects=[h]:F.push(h))}else se={eventTime:se,lane:F,tag:h.tag,payload:h.payload,callback:h.callback,next:null},D===null?(N=D=se,v=U):D=D.next=se,f|=F;if(h=h.next,h===null){if(h=c.shared.pending,h===null)break;F=h,h=F.next,F.next=null,c.lastBaseUpdate=F,c.shared.pending=null}}while(!0);if(D===null&&(v=U),c.baseState=v,c.firstBaseUpdate=N,c.lastBaseUpdate=D,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Gr|=f,e.lanes=f,e.memoizedState=U}}function Gd(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var i=e[n],c=i.callback;if(c!==null){if(i.callback=null,i=r,typeof c!="function")throw Error(a(191,c));c.call(i)}}}var fs={},Dn=wr(fs),ps=wr(fs),hs=wr(fs);function Vr(e){if(e===fs)throw Error(a(174));return e}function Ll(e,n){switch(nt(hs,n),nt(ps,e),nt(Dn,fs),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Lt(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Lt(n,e)}st(Dn),nt(Dn,n)}function Co(){st(Dn),st(ps),st(hs)}function Yd(e){Vr(hs.current);var n=Vr(Dn.current),r=Lt(n,e.type);n!==r&&(nt(ps,e),nt(Dn,r))}function Pl(e){ps.current===e&&(st(Dn),st(ps))}var ct=wr(0);function Ni(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ol=[];function Ml(){for(var e=0;e<Ol.length;e++)Ol[e]._workInProgressVersionPrimary=null;Ol.length=0}var _i=Ee.ReactCurrentDispatcher,zl=Ee.ReactCurrentBatchConfig,Wr=0,ut=null,Et=null,It=null,Ii=!1,ms=!1,gs=0,h0=0;function Ht(){throw Error(a(321))}function Fl(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!jn(e[r],n[r]))return!1;return!0}function Dl(e,n,r,i,c,u){if(Wr=u,ut=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,_i.current=e===null||e.memoizedState===null?y0:v0,e=r(i,c),ms){u=0;do{if(ms=!1,gs=0,25<=u)throw Error(a(301));u+=1,It=Et=null,n.updateQueue=null,_i.current=b0,e=r(i,c)}while(ms)}if(_i.current=Ai,n=Et!==null&&Et.next!==null,Wr=0,It=Et=ut=null,Ii=!1,n)throw Error(a(300));return e}function Bl(){var e=gs!==0;return gs=0,e}function Bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return It===null?ut.memoizedState=It=e:It=It.next=e,It}function yn(){if(Et===null){var e=ut.alternate;e=e!==null?e.memoizedState:null}else e=Et.next;var n=It===null?ut.memoizedState:It.next;if(n!==null)It=n,Et=e;else{if(e===null)throw Error(a(310));Et=e,e={memoizedState:Et.memoizedState,baseState:Et.baseState,baseQueue:Et.baseQueue,queue:Et.queue,next:null},It===null?ut.memoizedState=It=e:It=It.next=e}return It}function xs(e,n){return typeof n=="function"?n(e):n}function Hl(e){var n=yn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=Et,c=i.baseQueue,u=r.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}i.baseQueue=c=u,r.pending=null}if(c!==null){u=c.next,i=i.baseState;var h=f=null,v=null,N=u;do{var D=N.lane;if((Wr&D)===D)v!==null&&(v=v.next={lane:0,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),i=N.hasEagerState?N.eagerState:e(i,N.action);else{var U={lane:D,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null};v===null?(h=v=U,f=i):v=v.next=U,ut.lanes|=D,Gr|=D}N=N.next}while(N!==null&&N!==u);v===null?f=i:v.next=h,jn(i,n.memoizedState)||(en=!0),n.memoizedState=i,n.baseState=f,n.baseQueue=v,r.lastRenderedState=i}if(e=r.interleaved,e!==null){c=e;do u=c.lane,ut.lanes|=u,Gr|=u,c=c.next;while(c!==e)}else c===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function Ul(e){var n=yn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=r.dispatch,c=r.pending,u=n.memoizedState;if(c!==null){r.pending=null;var f=c=c.next;do u=e(u,f.action),f=f.next;while(f!==c);jn(u,n.memoizedState)||(en=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),r.lastRenderedState=u}return[u,i]}function qd(){}function Kd(e,n){var r=ut,i=yn(),c=n(),u=!jn(i.memoizedState,c);if(u&&(i.memoizedState=c,en=!0),i=i.queue,Vl(Jd.bind(null,r,i,e),[e]),i.getSnapshot!==n||u||It!==null&&It.memoizedState.tag&1){if(r.flags|=2048,ys(9,Xd.bind(null,r,i,c,n),void 0,null),$t===null)throw Error(a(349));(Wr&30)!==0||Qd(r,n,c)}return c}function Qd(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=ut.updateQueue,n===null?(n={lastEffect:null,stores:null},ut.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function Xd(e,n,r,i){n.value=r,n.getSnapshot=i,Zd(n)&&ef(e)}function Jd(e,n,r){return r(function(){Zd(n)&&ef(e)})}function Zd(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!jn(e,r)}catch{return!0}}function ef(e){var n=tr(e,1);n!==null&&Tn(n,e,1,-1)}function tf(e){var n=Bn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xs,lastRenderedState:e},n.queue=e,e=e.dispatch=x0.bind(null,ut,e),[n.memoizedState,e]}function ys(e,n,r,i){return e={tag:e,create:n,destroy:r,deps:i,next:null},n=ut.updateQueue,n===null?(n={lastEffect:null,stores:null},ut.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,n.lastEffect=e)),e}function nf(){return yn().memoizedState}function $i(e,n,r,i){var c=Bn();ut.flags|=e,c.memoizedState=ys(1|n,r,void 0,i===void 0?null:i)}function Ti(e,n,r,i){var c=yn();i=i===void 0?null:i;var u=void 0;if(Et!==null){var f=Et.memoizedState;if(u=f.destroy,i!==null&&Fl(i,f.deps)){c.memoizedState=ys(n,r,u,i);return}}ut.flags|=e,c.memoizedState=ys(1|n,r,u,i)}function rf(e,n){return $i(8390656,8,e,n)}function Vl(e,n){return Ti(2048,8,e,n)}function of(e,n){return Ti(4,2,e,n)}function sf(e,n){return Ti(4,4,e,n)}function af(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function lf(e,n,r){return r=r!=null?r.concat([e]):null,Ti(4,4,af.bind(null,n,e),r)}function Wl(){}function cf(e,n){var r=yn();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Fl(n,i[1])?i[0]:(r.memoizedState=[e,n],e)}function uf(e,n){var r=yn();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Fl(n,i[1])?i[0]:(e=e(),r.memoizedState=[e,n],e)}function df(e,n,r){return(Wr&21)===0?(e.baseState&&(e.baseState=!1,en=!0),e.memoizedState=r):(jn(r,n)||(r=Du(),ut.lanes|=r,Gr|=r,e.baseState=!0),n)}function m0(e,n){var r=Je;Je=r!==0&&4>r?r:4,e(!0);var i=zl.transition;zl.transition={};try{e(!1),n()}finally{Je=r,zl.transition=i}}function ff(){return yn().memoizedState}function g0(e,n,r){var i=Ir(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},pf(e))hf(n,r);else if(r=Ud(e,n,r,i),r!==null){var c=qt();Tn(r,e,i,c),mf(r,n,i)}}function x0(e,n,r){var i=Ir(e),c={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(pf(e))hf(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,h=u(f,r);if(c.hasEagerState=!0,c.eagerState=h,jn(h,f)){var v=n.interleaved;v===null?(c.next=c,Al(n)):(c.next=v.next,v.next=c),n.interleaved=c;return}}catch{}finally{}r=Ud(e,n,c,i),r!==null&&(c=qt(),Tn(r,e,i,c),mf(r,n,i))}}function pf(e){var n=e.alternate;return e===ut||n!==null&&n===ut}function hf(e,n){ms=Ii=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function mf(e,n,r){if((r&4194240)!==0){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,Ya(e,r)}}var Ai={readContext:xn,useCallback:Ht,useContext:Ht,useEffect:Ht,useImperativeHandle:Ht,useInsertionEffect:Ht,useLayoutEffect:Ht,useMemo:Ht,useReducer:Ht,useRef:Ht,useState:Ht,useDebugValue:Ht,useDeferredValue:Ht,useTransition:Ht,useMutableSource:Ht,useSyncExternalStore:Ht,useId:Ht,unstable_isNewReconciler:!1},y0={readContext:xn,useCallback:function(e,n){return Bn().memoizedState=[e,n===void 0?null:n],e},useContext:xn,useEffect:rf,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,$i(4194308,4,af.bind(null,n,e),r)},useLayoutEffect:function(e,n){return $i(4194308,4,e,n)},useInsertionEffect:function(e,n){return $i(4,2,e,n)},useMemo:function(e,n){var r=Bn();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var i=Bn();return n=r!==void 0?r(n):n,i.memoizedState=i.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=g0.bind(null,ut,e),[i.memoizedState,e]},useRef:function(e){var n=Bn();return e={current:e},n.memoizedState=e},useState:tf,useDebugValue:Wl,useDeferredValue:function(e){return Bn().memoizedState=e},useTransition:function(){var e=tf(!1),n=e[0];return e=m0.bind(null,e[1]),Bn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var i=ut,c=Bn();if(at){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),$t===null)throw Error(a(349));(Wr&30)!==0||Qd(i,n,r)}c.memoizedState=r;var u={value:r,getSnapshot:n};return c.queue=u,rf(Jd.bind(null,i,u,e),[e]),i.flags|=2048,ys(9,Xd.bind(null,i,u,r,n),void 0,null),r},useId:function(){var e=Bn(),n=$t.identifierPrefix;if(at){var r=er,i=Zn;r=(i&~(1<<32-En(i)-1)).toString(32)+r,n=":"+n+"R"+r,r=gs++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=h0++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},v0={readContext:xn,useCallback:cf,useContext:xn,useEffect:Vl,useImperativeHandle:lf,useInsertionEffect:of,useLayoutEffect:sf,useMemo:uf,useReducer:Hl,useRef:nf,useState:function(){return Hl(xs)},useDebugValue:Wl,useDeferredValue:function(e){var n=yn();return df(n,Et.memoizedState,e)},useTransition:function(){var e=Hl(xs)[0],n=yn().memoizedState;return[e,n]},useMutableSource:qd,useSyncExternalStore:Kd,useId:ff,unstable_isNewReconciler:!1},b0={readContext:xn,useCallback:cf,useContext:xn,useEffect:Vl,useImperativeHandle:lf,useInsertionEffect:of,useLayoutEffect:sf,useMemo:uf,useReducer:Ul,useRef:nf,useState:function(){return Ul(xs)},useDebugValue:Wl,useDeferredValue:function(e){var n=yn();return Et===null?n.memoizedState=e:df(n,Et.memoizedState,e)},useTransition:function(){var e=Ul(xs)[0],n=yn().memoizedState;return[e,n]},useMutableSource:qd,useSyncExternalStore:Kd,useId:ff,unstable_isNewReconciler:!1};function _n(e,n){if(e&&e.defaultProps){n=T({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function Gl(e,n,r,i){n=e.memoizedState,r=r(i,n),r=r==null?n:T({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ri={isMounted:function(e){return(e=e._reactInternals)?cn(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var i=qt(),c=Ir(e),u=nr(i,c);u.payload=n,r!=null&&(u.callback=r),n=Er(e,u,c),n!==null&&(Tn(n,e,c,i),Ei(n,e,c))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var i=qt(),c=Ir(e),u=nr(i,c);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=Er(e,u,c),n!==null&&(Tn(n,e,c,i),Ei(n,e,c))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=qt(),i=Ir(e),c=nr(r,i);c.tag=2,n!=null&&(c.callback=n),n=Er(e,c,i),n!==null&&(Tn(n,e,i,r),Ei(n,e,i))}};function gf(e,n,r,i,c,u,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,u,f):n.prototype&&n.prototype.isPureReactComponent?!os(r,i)||!os(c,u):!0}function xf(e,n,r){var i=!1,c=Sr,u=n.contextType;return typeof u=="object"&&u!==null?u=xn(u):(c=Zt(n)?Dr:Bt.current,i=n.contextTypes,u=(i=i!=null)?xo(e,c):Sr),n=new n(r,u),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ri,e.stateNode=n,n._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=c,e.__reactInternalMemoizedMaskedChildContext=u),n}function yf(e,n,r,i){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,i),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,i),n.state!==e&&Ri.enqueueReplaceState(n,n.state,null)}function Yl(e,n,r,i){var c=e.stateNode;c.props=r,c.state=e.memoizedState,c.refs={},Rl(e);var u=n.contextType;typeof u=="object"&&u!==null?c.context=xn(u):(u=Zt(n)?Dr:Bt.current,c.context=xo(e,u)),c.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Gl(e,n,u,r),c.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ri.enqueueReplaceState(c,c.state,null),ji(e,r,c,i),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308)}function Eo(e,n){try{var r="",i=n;do r+=he(i),i=i.return;while(i);var c=r}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:n,stack:c,digest:null}}function ql(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function Kl(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var w0=typeof WeakMap=="function"?WeakMap:Map;function vf(e,n,r){r=nr(-1,r),r.tag=3,r.payload={element:null};var i=n.value;return r.callback=function(){Di||(Di=!0,uc=i),Kl(e,n)},r}function bf(e,n,r){r=nr(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var c=n.value;r.payload=function(){return i(c)},r.callback=function(){Kl(e,n)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){Kl(e,n),typeof i!="function"&&(Nr===null?Nr=new Set([this]):Nr.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),r}function wf(e,n,r){var i=e.pingCache;if(i===null){i=e.pingCache=new w0;var c=new Set;i.set(n,c)}else c=i.get(n),c===void 0&&(c=new Set,i.set(n,c));c.has(r)||(c.add(r),e=P0.bind(null,e,n,r),n.then(e,e))}function Sf(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function kf(e,n,r,i,c){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=nr(-1,1),n.tag=2,Er(r,n,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=c,e)}var S0=Ee.ReactCurrentOwner,en=!1;function Yt(e,n,r,i){n.child=e===null?Hd(n,null,r,i):wo(n,e.child,r,i)}function Cf(e,n,r,i,c){r=r.render;var u=n.ref;return ko(n,c),i=Dl(e,n,r,i,u,c),r=Bl(),e!==null&&!en?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,rr(e,n,c)):(at&&r&&kl(n),n.flags|=1,Yt(e,n,i,c),n.child)}function Ef(e,n,r,i,c){if(e===null){var u=r.type;return typeof u=="function"&&!xc(u)&&u.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=u,jf(e,n,u,i,c)):(e=Gi(r.type,null,i,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,(e.lanes&c)===0){var f=u.memoizedProps;if(r=r.compare,r=r!==null?r:os,r(f,i)&&e.ref===n.ref)return rr(e,n,c)}return n.flags|=1,e=Tr(u,i),e.ref=n.ref,e.return=n,n.child=e}function jf(e,n,r,i,c){if(e!==null){var u=e.memoizedProps;if(os(u,i)&&e.ref===n.ref)if(en=!1,n.pendingProps=i=u,(e.lanes&c)!==0)(e.flags&131072)!==0&&(en=!0);else return n.lanes=e.lanes,rr(e,n,c)}return Ql(e,n,r,i,c)}function Nf(e,n,r){var i=n.pendingProps,c=i.children,u=e!==null?e.memoizedState:null;if(i.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},nt(No,pn),pn|=r;else{if((r&1073741824)===0)return e=u!==null?u.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,nt(No,pn),pn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=u!==null?u.baseLanes:r,nt(No,pn),pn|=i}else u!==null?(i=u.baseLanes|r,n.memoizedState=null):i=r,nt(No,pn),pn|=i;return Yt(e,n,c,r),n.child}function _f(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function Ql(e,n,r,i,c){var u=Zt(r)?Dr:Bt.current;return u=xo(n,u),ko(n,c),r=Dl(e,n,r,i,u,c),i=Bl(),e!==null&&!en?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,rr(e,n,c)):(at&&i&&kl(n),n.flags|=1,Yt(e,n,r,c),n.child)}function If(e,n,r,i,c){if(Zt(r)){var u=!0;xi(n)}else u=!1;if(ko(n,c),n.stateNode===null)Pi(e,n),xf(n,r,i),Yl(n,r,i,c),i=!0;else if(e===null){var f=n.stateNode,h=n.memoizedProps;f.props=h;var v=f.context,N=r.contextType;typeof N=="object"&&N!==null?N=xn(N):(N=Zt(r)?Dr:Bt.current,N=xo(n,N));var D=r.getDerivedStateFromProps,U=typeof D=="function"||typeof f.getSnapshotBeforeUpdate=="function";U||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(h!==i||v!==N)&&yf(n,f,i,N),Cr=!1;var F=n.memoizedState;f.state=F,ji(n,i,f,c),v=n.memoizedState,h!==i||F!==v||Jt.current||Cr?(typeof D=="function"&&(Gl(n,r,D,i),v=n.memoizedState),(h=Cr||gf(n,r,h,i,F,v,N))?(U||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=i,n.memoizedState=v),f.props=i,f.state=v,f.context=N,i=h):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),i=!1)}else{f=n.stateNode,Vd(e,n),h=n.memoizedProps,N=n.type===n.elementType?h:_n(n.type,h),f.props=N,U=n.pendingProps,F=f.context,v=r.contextType,typeof v=="object"&&v!==null?v=xn(v):(v=Zt(r)?Dr:Bt.current,v=xo(n,v));var se=r.getDerivedStateFromProps;(D=typeof se=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(h!==U||F!==v)&&yf(n,f,i,v),Cr=!1,F=n.memoizedState,f.state=F,ji(n,i,f,c);var fe=n.memoizedState;h!==U||F!==fe||Jt.current||Cr?(typeof se=="function"&&(Gl(n,r,se,i),fe=n.memoizedState),(N=Cr||gf(n,r,N,i,F,fe,v)||!1)?(D||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(i,fe,v),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(i,fe,v)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||h===e.memoizedProps&&F===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&F===e.memoizedState||(n.flags|=1024),n.memoizedProps=i,n.memoizedState=fe),f.props=i,f.state=fe,f.context=v,i=N):(typeof f.componentDidUpdate!="function"||h===e.memoizedProps&&F===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&F===e.memoizedState||(n.flags|=1024),i=!1)}return Xl(e,n,r,i,u,c)}function Xl(e,n,r,i,c,u){_f(e,n);var f=(n.flags&128)!==0;if(!i&&!f)return c&&Rd(n,r,!1),rr(e,n,u);i=n.stateNode,S0.current=n;var h=f&&typeof r.getDerivedStateFromError!="function"?null:i.render();return n.flags|=1,e!==null&&f?(n.child=wo(n,e.child,null,u),n.child=wo(n,null,h,u)):Yt(e,n,h,u),n.memoizedState=i.state,c&&Rd(n,r,!0),n.child}function $f(e){var n=e.stateNode;n.pendingContext?Td(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Td(e,n.context,!1),Ll(e,n.containerInfo)}function Tf(e,n,r,i,c){return bo(),Nl(c),n.flags|=256,Yt(e,n,r,i),n.child}var Jl={dehydrated:null,treeContext:null,retryLane:0};function Zl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Af(e,n,r){var i=n.pendingProps,c=ct.current,u=!1,f=(n.flags&128)!==0,h;if((h=f)||(h=e!==null&&e.memoizedState===null?!1:(c&2)!==0),h?(u=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(c|=1),nt(ct,c&1),e===null)return jl(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=i.children,e=i.fallback,u?(i=n.mode,u=n.child,f={mode:"hidden",children:f},(i&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=Yi(f,i,0,null),e=Qr(e,i,r,null),u.return=n,e.return=n,u.sibling=e,n.child=u,n.child.memoizedState=Zl(r),n.memoizedState=Jl,e):ec(n,f));if(c=e.memoizedState,c!==null&&(h=c.dehydrated,h!==null))return k0(e,n,f,i,h,c,r);if(u){u=i.fallback,f=n.mode,c=e.child,h=c.sibling;var v={mode:"hidden",children:i.children};return(f&1)===0&&n.child!==c?(i=n.child,i.childLanes=0,i.pendingProps=v,n.deletions=null):(i=Tr(c,v),i.subtreeFlags=c.subtreeFlags&14680064),h!==null?u=Tr(h,u):(u=Qr(u,f,r,null),u.flags|=2),u.return=n,i.return=n,i.sibling=u,n.child=i,i=u,u=n.child,f=e.child.memoizedState,f=f===null?Zl(r):{baseLanes:f.baseLanes|r,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=e.childLanes&~r,n.memoizedState=Jl,i}return u=e.child,e=u.sibling,i=Tr(u,{mode:"visible",children:i.children}),(n.mode&1)===0&&(i.lanes=r),i.return=n,i.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=i,n.memoizedState=null,i}function ec(e,n){return n=Yi({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Li(e,n,r,i){return i!==null&&Nl(i),wo(n,e.child,null,r),e=ec(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function k0(e,n,r,i,c,u,f){if(r)return n.flags&256?(n.flags&=-257,i=ql(Error(a(422))),Li(e,n,f,i)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(u=i.fallback,c=n.mode,i=Yi({mode:"visible",children:i.children},c,0,null),u=Qr(u,c,f,null),u.flags|=2,i.return=n,u.return=n,i.sibling=u,n.child=i,(n.mode&1)!==0&&wo(n,e.child,null,f),n.child.memoizedState=Zl(f),n.memoizedState=Jl,u);if((n.mode&1)===0)return Li(e,n,f,null);if(c.data==="$!"){if(i=c.nextSibling&&c.nextSibling.dataset,i)var h=i.dgst;return i=h,u=Error(a(419)),i=ql(u,i,void 0),Li(e,n,f,i)}if(h=(f&e.childLanes)!==0,en||h){if(i=$t,i!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(i.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,tr(e,c),Tn(i,e,c,-1))}return gc(),i=ql(Error(a(421))),Li(e,n,f,i)}return c.data==="$?"?(n.flags|=128,n.child=e.child,n=O0.bind(null,e),c._reactRetry=n,null):(e=u.treeContext,fn=br(c.nextSibling),dn=n,at=!0,Nn=null,e!==null&&(mn[gn++]=Zn,mn[gn++]=er,mn[gn++]=Br,Zn=e.id,er=e.overflow,Br=n),n=ec(n,i.children),n.flags|=4096,n)}function Rf(e,n,r){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n),Tl(e.return,n,r)}function tc(e,n,r,i,c){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=i,u.tail=r,u.tailMode=c)}function Lf(e,n,r){var i=n.pendingProps,c=i.revealOrder,u=i.tail;if(Yt(e,n,i.children,r),i=ct.current,(i&2)!==0)i=i&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Rf(e,r,n);else if(e.tag===19)Rf(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(nt(ct,i),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(r=n.child,c=null;r!==null;)e=r.alternate,e!==null&&Ni(e)===null&&(c=r),r=r.sibling;r=c,r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null),tc(n,!1,c,r,u);break;case"backwards":for(r=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&Ni(e)===null){n.child=c;break}e=c.sibling,c.sibling=r,r=c,c=e}tc(n,!0,r,null,u);break;case"together":tc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Pi(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function rr(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Gr|=n.lanes,(r&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=Tr(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Tr(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function C0(e,n,r){switch(n.tag){case 3:$f(n),bo();break;case 5:Yd(n);break;case 1:Zt(n.type)&&xi(n);break;case 4:Ll(n,n.stateNode.containerInfo);break;case 10:var i=n.type._context,c=n.memoizedProps.value;nt(ki,i._currentValue),i._currentValue=c;break;case 13:if(i=n.memoizedState,i!==null)return i.dehydrated!==null?(nt(ct,ct.current&1),n.flags|=128,null):(r&n.child.childLanes)!==0?Af(e,n,r):(nt(ct,ct.current&1),e=rr(e,n,r),e!==null?e.sibling:null);nt(ct,ct.current&1);break;case 19:if(i=(r&n.childLanes)!==0,(e.flags&128)!==0){if(i)return Lf(e,n,r);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),nt(ct,ct.current),i)break;return null;case 22:case 23:return n.lanes=0,Nf(e,n,r)}return rr(e,n,r)}var Pf,nc,Of,Mf;Pf=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},nc=function(){},Of=function(e,n,r,i){var c=e.memoizedProps;if(c!==i){e=n.stateNode,Vr(Dn.current);var u=null;switch(r){case"input":c=ft(e,c),i=ft(e,i),u=[];break;case"select":c=T({},c,{value:void 0}),i=T({},i,{value:void 0}),u=[];break;case"textarea":c=an(e,c),i=an(e,i),u=[];break;default:typeof c.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=hi)}et(r,i);var f;r=null;for(N in c)if(!i.hasOwnProperty(N)&&c.hasOwnProperty(N)&&c[N]!=null)if(N==="style"){var h=c[N];for(f in h)h.hasOwnProperty(f)&&(r||(r={}),r[f]="")}else N!=="dangerouslySetInnerHTML"&&N!=="children"&&N!=="suppressContentEditableWarning"&&N!=="suppressHydrationWarning"&&N!=="autoFocus"&&(d.hasOwnProperty(N)?u||(u=[]):(u=u||[]).push(N,null));for(N in i){var v=i[N];if(h=c!=null?c[N]:void 0,i.hasOwnProperty(N)&&v!==h&&(v!=null||h!=null))if(N==="style")if(h){for(f in h)!h.hasOwnProperty(f)||v&&v.hasOwnProperty(f)||(r||(r={}),r[f]="");for(f in v)v.hasOwnProperty(f)&&h[f]!==v[f]&&(r||(r={}),r[f]=v[f])}else r||(u||(u=[]),u.push(N,r)),r=v;else N==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,h=h?h.__html:void 0,v!=null&&h!==v&&(u=u||[]).push(N,v)):N==="children"?typeof v!="string"&&typeof v!="number"||(u=u||[]).push(N,""+v):N!=="suppressContentEditableWarning"&&N!=="suppressHydrationWarning"&&(d.hasOwnProperty(N)?(v!=null&&N==="onScroll"&&ot("scroll",e),u||h===v||(u=[])):(u=u||[]).push(N,v))}r&&(u=u||[]).push("style",r);var N=u;(n.updateQueue=N)&&(n.flags|=4)}},Mf=function(e,n,r,i){r!==i&&(n.flags|=4)};function vs(e,n){if(!at)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Ut(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(n)for(var c=e.child;c!==null;)r|=c.lanes|c.childLanes,i|=c.subtreeFlags&14680064,i|=c.flags&14680064,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)r|=c.lanes|c.childLanes,i|=c.subtreeFlags,i|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=i,e.childLanes=r,n}function E0(e,n,r){var i=n.pendingProps;switch(Cl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ut(n),null;case 1:return Zt(n.type)&&gi(),Ut(n),null;case 3:return i=n.stateNode,Co(),st(Jt),st(Bt),Ml(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(wi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Nn!==null&&(pc(Nn),Nn=null))),nc(e,n),Ut(n),null;case 5:Pl(n);var c=Vr(hs.current);if(r=n.type,e!==null&&n.stateNode!=null)Of(e,n,r,i,c),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!i){if(n.stateNode===null)throw Error(a(166));return Ut(n),null}if(e=Vr(Dn.current),wi(n)){i=n.stateNode,r=n.type;var u=n.memoizedProps;switch(i[Fn]=n,i[cs]=u,e=(n.mode&1)!==0,r){case"dialog":ot("cancel",i),ot("close",i);break;case"iframe":case"object":case"embed":ot("load",i);break;case"video":case"audio":for(c=0;c<is.length;c++)ot(is[c],i);break;case"source":ot("error",i);break;case"img":case"image":case"link":ot("error",i),ot("load",i);break;case"details":ot("toggle",i);break;case"input":Xt(i,u),ot("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!u.multiple},ot("invalid",i);break;case"textarea":hn(i,u),ot("invalid",i)}et(r,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var h=u[f];f==="children"?typeof h=="string"?i.textContent!==h&&(u.suppressHydrationWarning!==!0&&pi(i.textContent,h,e),c=["children",h]):typeof h=="number"&&i.textContent!==""+h&&(u.suppressHydrationWarning!==!0&&pi(i.textContent,h,e),c=["children",""+h]):d.hasOwnProperty(f)&&h!=null&&f==="onScroll"&&ot("scroll",i)}switch(r){case"input":lt(i),sn(i,u,!0);break;case"textarea":lt(i),xt(i);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(i.onclick=hi)}i=c,n.updateQueue=i,i!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Rt(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=f.createElement(r,{is:i.is}):(e=f.createElement(r),r==="select"&&(f=e,i.multiple?f.multiple=!0:i.size&&(f.size=i.size))):e=f.createElementNS(e,r),e[Fn]=n,e[cs]=i,Pf(e,n,!1,!1),n.stateNode=e;e:{switch(f=vt(r,i),r){case"dialog":ot("cancel",e),ot("close",e),c=i;break;case"iframe":case"object":case"embed":ot("load",e),c=i;break;case"video":case"audio":for(c=0;c<is.length;c++)ot(is[c],e);c=i;break;case"source":ot("error",e),c=i;break;case"img":case"image":case"link":ot("error",e),ot("load",e),c=i;break;case"details":ot("toggle",e),c=i;break;case"input":Xt(e,i),c=ft(e,i),ot("invalid",e);break;case"option":c=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},c=T({},i,{value:void 0}),ot("invalid",e);break;case"textarea":hn(e,i),c=an(e,i),ot("invalid",e);break;default:c=i}et(r,c),h=c;for(u in h)if(h.hasOwnProperty(u)){var v=h[u];u==="style"?ln(e,v):u==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,v!=null&&cr(e,v)):u==="children"?typeof v=="string"?(r!=="textarea"||v!=="")&&Pt(e,v):typeof v=="number"&&Pt(e,""+v):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?v!=null&&u==="onScroll"&&ot("scroll",e):v!=null&&X(e,u,v,f))}switch(r){case"input":lt(e),sn(e,i,!1);break;case"textarea":lt(e),xt(e);break;case"option":i.value!=null&&e.setAttribute("value",""+q(i.value));break;case"select":e.multiple=!!i.multiple,u=i.value,u!=null?At(e,!!i.multiple,u,!1):i.defaultValue!=null&&At(e,!!i.multiple,i.defaultValue,!0);break;default:typeof c.onClick=="function"&&(e.onclick=hi)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Ut(n),null;case 6:if(e&&n.stateNode!=null)Mf(e,n,e.memoizedProps,i);else{if(typeof i!="string"&&n.stateNode===null)throw Error(a(166));if(r=Vr(hs.current),Vr(Dn.current),wi(n)){if(i=n.stateNode,r=n.memoizedProps,i[Fn]=n,(u=i.nodeValue!==r)&&(e=dn,e!==null))switch(e.tag){case 3:pi(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&pi(i.nodeValue,r,(e.mode&1)!==0)}u&&(n.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[Fn]=n,n.stateNode=i}return Ut(n),null;case 13:if(st(ct),i=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(at&&fn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Fd(),bo(),n.flags|=98560,u=!1;else if(u=wi(n),i!==null&&i.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[Fn]=n}else bo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ut(n),u=!1}else Nn!==null&&(pc(Nn),Nn=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=r,n):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(ct.current&1)!==0?jt===0&&(jt=3):gc())),n.updateQueue!==null&&(n.flags|=4),Ut(n),null);case 4:return Co(),nc(e,n),e===null&&as(n.stateNode.containerInfo),Ut(n),null;case 10:return $l(n.type._context),Ut(n),null;case 17:return Zt(n.type)&&gi(),Ut(n),null;case 19:if(st(ct),u=n.memoizedState,u===null)return Ut(n),null;if(i=(n.flags&128)!==0,f=u.rendering,f===null)if(i)vs(u,!1);else{if(jt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Ni(e),f!==null){for(n.flags|=128,vs(u,!1),i=f.updateQueue,i!==null&&(n.updateQueue=i,n.flags|=4),n.subtreeFlags=0,i=r,r=n.child;r!==null;)u=r,e=i,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,e=f.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return nt(ct,ct.current&1|2),n.child}e=e.sibling}u.tail!==null&&qe()>_o&&(n.flags|=128,i=!0,vs(u,!1),n.lanes=4194304)}else{if(!i)if(e=Ni(f),e!==null){if(n.flags|=128,i=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),vs(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!at)return Ut(n),null}else 2*qe()-u.renderingStartTime>_o&&r!==1073741824&&(n.flags|=128,i=!0,vs(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(r=u.last,r!==null?r.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=qe(),n.sibling=null,r=ct.current,nt(ct,i?r&1|2:r&1),n):(Ut(n),null);case 22:case 23:return mc(),i=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(n.flags|=8192),i&&(n.mode&1)!==0?(pn&1073741824)!==0&&(Ut(n),n.subtreeFlags&6&&(n.flags|=8192)):Ut(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function j0(e,n){switch(Cl(n),n.tag){case 1:return Zt(n.type)&&gi(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Co(),st(Jt),st(Bt),Ml(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Pl(n),null;case 13:if(st(ct),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));bo()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return st(ct),null;case 4:return Co(),null;case 10:return $l(n.type._context),null;case 22:case 23:return mc(),null;case 24:return null;default:return null}}var Oi=!1,Vt=!1,N0=typeof WeakSet=="function"?WeakSet:Set,ce=null;function jo(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){mt(e,n,i)}else r.current=null}function rc(e,n,r){try{r()}catch(i){mt(e,n,i)}}var zf=!1;function _0(e,n){if(ml=ni,e=md(),al(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var c=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{r.nodeType,u.nodeType}catch{r=null;break e}var f=0,h=-1,v=-1,N=0,D=0,U=e,F=null;t:for(;;){for(var se;U!==r||c!==0&&U.nodeType!==3||(h=f+c),U!==u||i!==0&&U.nodeType!==3||(v=f+i),U.nodeType===3&&(f+=U.nodeValue.length),(se=U.firstChild)!==null;)F=U,U=se;for(;;){if(U===e)break t;if(F===r&&++N===c&&(h=f),F===u&&++D===i&&(v=f),(se=U.nextSibling)!==null)break;U=F,F=U.parentNode}U=se}r=h===-1||v===-1?null:{start:h,end:v}}else r=null}r=r||{start:0,end:0}}else r=null;for(gl={focusedElem:e,selectionRange:r},ni=!1,ce=n;ce!==null;)if(n=ce,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,ce=e;else for(;ce!==null;){n=ce;try{var fe=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(fe!==null){var pe=fe.memoizedProps,yt=fe.memoizedState,S=n.stateNode,b=S.getSnapshotBeforeUpdate(n.elementType===n.type?pe:_n(n.type,pe),yt);S.__reactInternalSnapshotBeforeUpdate=b}break;case 3:var j=n.stateNode.containerInfo;j.nodeType===1?j.textContent="":j.nodeType===9&&j.documentElement&&j.removeChild(j.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(G){mt(n,n.return,G)}if(e=n.sibling,e!==null){e.return=n.return,ce=e;break}ce=n.return}return fe=zf,zf=!1,fe}function bs(e,n,r){var i=n.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var c=i=i.next;do{if((c.tag&e)===e){var u=c.destroy;c.destroy=void 0,u!==void 0&&rc(n,r,u)}c=c.next}while(c!==i)}}function Mi(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==n)}}function oc(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function Ff(e){var n=e.alternate;n!==null&&(e.alternate=null,Ff(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Fn],delete n[cs],delete n[bl],delete n[u0],delete n[d0])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Df(e){return e.tag===5||e.tag===3||e.tag===4}function Bf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Df(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function sc(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=hi));else if(i!==4&&(e=e.child,e!==null))for(sc(e,n,r),e=e.sibling;e!==null;)sc(e,n,r),e=e.sibling}function ic(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(ic(e,n,r),e=e.sibling;e!==null;)ic(e,n,r),e=e.sibling}var Ot=null,In=!1;function jr(e,n,r){for(r=r.child;r!==null;)Hf(e,n,r),r=r.sibling}function Hf(e,n,r){if(zn&&typeof zn.onCommitFiberUnmount=="function")try{zn.onCommitFiberUnmount(Qs,r)}catch{}switch(r.tag){case 5:Vt||jo(r,n);case 6:var i=Ot,c=In;Ot=null,jr(e,n,r),Ot=i,In=c,Ot!==null&&(In?(e=Ot,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Ot.removeChild(r.stateNode));break;case 18:Ot!==null&&(In?(e=Ot,r=r.stateNode,e.nodeType===8?vl(e.parentNode,r):e.nodeType===1&&vl(e,r),Jo(e)):vl(Ot,r.stateNode));break;case 4:i=Ot,c=In,Ot=r.stateNode.containerInfo,In=!0,jr(e,n,r),Ot=i,In=c;break;case 0:case 11:case 14:case 15:if(!Vt&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){c=i=i.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&rc(r,n,f),c=c.next}while(c!==i)}jr(e,n,r);break;case 1:if(!Vt&&(jo(r,n),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(h){mt(r,n,h)}jr(e,n,r);break;case 21:jr(e,n,r);break;case 22:r.mode&1?(Vt=(i=Vt)||r.memoizedState!==null,jr(e,n,r),Vt=i):jr(e,n,r);break;default:jr(e,n,r)}}function Uf(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new N0),n.forEach(function(i){var c=M0.bind(null,e,i);r.has(i)||(r.add(i),i.then(c,c))})}}function $n(e,n){var r=n.deletions;if(r!==null)for(var i=0;i<r.length;i++){var c=r[i];try{var u=e,f=n,h=f;e:for(;h!==null;){switch(h.tag){case 5:Ot=h.stateNode,In=!1;break e;case 3:Ot=h.stateNode.containerInfo,In=!0;break e;case 4:Ot=h.stateNode.containerInfo,In=!0;break e}h=h.return}if(Ot===null)throw Error(a(160));Hf(u,f,c),Ot=null,In=!1;var v=c.alternate;v!==null&&(v.return=null),c.return=null}catch(N){mt(c,n,N)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Vf(n,e),n=n.sibling}function Vf(e,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if($n(n,e),Hn(e),i&4){try{bs(3,e,e.return),Mi(3,e)}catch(pe){mt(e,e.return,pe)}try{bs(5,e,e.return)}catch(pe){mt(e,e.return,pe)}}break;case 1:$n(n,e),Hn(e),i&512&&r!==null&&jo(r,r.return);break;case 5:if($n(n,e),Hn(e),i&512&&r!==null&&jo(r,r.return),e.flags&32){var c=e.stateNode;try{Pt(c,"")}catch(pe){mt(e,e.return,pe)}}if(i&4&&(c=e.stateNode,c!=null)){var u=e.memoizedProps,f=r!==null?r.memoizedProps:u,h=e.type,v=e.updateQueue;if(e.updateQueue=null,v!==null)try{h==="input"&&u.type==="radio"&&u.name!=null&&Ft(c,u),vt(h,f);var N=vt(h,u);for(f=0;f<v.length;f+=2){var D=v[f],U=v[f+1];D==="style"?ln(c,U):D==="dangerouslySetInnerHTML"?cr(c,U):D==="children"?Pt(c,U):X(c,D,U,N)}switch(h){case"input":We(c,u);break;case"textarea":Xe(c,u);break;case"select":var F=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var se=u.value;se!=null?At(c,!!u.multiple,se,!1):F!==!!u.multiple&&(u.defaultValue!=null?At(c,!!u.multiple,u.defaultValue,!0):At(c,!!u.multiple,u.multiple?[]:"",!1))}c[cs]=u}catch(pe){mt(e,e.return,pe)}}break;case 6:if($n(n,e),Hn(e),i&4){if(e.stateNode===null)throw Error(a(162));c=e.stateNode,u=e.memoizedProps;try{c.nodeValue=u}catch(pe){mt(e,e.return,pe)}}break;case 3:if($n(n,e),Hn(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Jo(n.containerInfo)}catch(pe){mt(e,e.return,pe)}break;case 4:$n(n,e),Hn(e);break;case 13:$n(n,e),Hn(e),c=e.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(cc=qe())),i&4&&Uf(e);break;case 22:if(D=r!==null&&r.memoizedState!==null,e.mode&1?(Vt=(N=Vt)||D,$n(n,e),Vt=N):$n(n,e),Hn(e),i&8192){if(N=e.memoizedState!==null,(e.stateNode.isHidden=N)&&!D&&(e.mode&1)!==0)for(ce=e,D=e.child;D!==null;){for(U=ce=D;ce!==null;){switch(F=ce,se=F.child,F.tag){case 0:case 11:case 14:case 15:bs(4,F,F.return);break;case 1:jo(F,F.return);var fe=F.stateNode;if(typeof fe.componentWillUnmount=="function"){i=F,r=F.return;try{n=i,fe.props=n.memoizedProps,fe.state=n.memoizedState,fe.componentWillUnmount()}catch(pe){mt(i,r,pe)}}break;case 5:jo(F,F.return);break;case 22:if(F.memoizedState!==null){Yf(U);continue}}se!==null?(se.return=F,ce=se):Yf(U)}D=D.sibling}e:for(D=null,U=e;;){if(U.tag===5){if(D===null){D=U;try{c=U.stateNode,N?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(h=U.stateNode,v=U.memoizedProps.style,f=v!=null&&v.hasOwnProperty("display")?v.display:null,h.style.display=De("display",f))}catch(pe){mt(e,e.return,pe)}}}else if(U.tag===6){if(D===null)try{U.stateNode.nodeValue=N?"":U.memoizedProps}catch(pe){mt(e,e.return,pe)}}else if((U.tag!==22&&U.tag!==23||U.memoizedState===null||U===e)&&U.child!==null){U.child.return=U,U=U.child;continue}if(U===e)break e;for(;U.sibling===null;){if(U.return===null||U.return===e)break e;D===U&&(D=null),U=U.return}D===U&&(D=null),U.sibling.return=U.return,U=U.sibling}}break;case 19:$n(n,e),Hn(e),i&4&&Uf(e);break;case 21:break;default:$n(n,e),Hn(e)}}function Hn(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if(Df(r)){var i=r;break e}r=r.return}throw Error(a(160))}switch(i.tag){case 5:var c=i.stateNode;i.flags&32&&(Pt(c,""),i.flags&=-33);var u=Bf(e);ic(e,u,c);break;case 3:case 4:var f=i.stateNode.containerInfo,h=Bf(e);sc(e,h,f);break;default:throw Error(a(161))}}catch(v){mt(e,e.return,v)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function I0(e,n,r){ce=e,Wf(e)}function Wf(e,n,r){for(var i=(e.mode&1)!==0;ce!==null;){var c=ce,u=c.child;if(c.tag===22&&i){var f=c.memoizedState!==null||Oi;if(!f){var h=c.alternate,v=h!==null&&h.memoizedState!==null||Vt;h=Oi;var N=Vt;if(Oi=f,(Vt=v)&&!N)for(ce=c;ce!==null;)f=ce,v=f.child,f.tag===22&&f.memoizedState!==null?qf(c):v!==null?(v.return=f,ce=v):qf(c);for(;u!==null;)ce=u,Wf(u),u=u.sibling;ce=c,Oi=h,Vt=N}Gf(e)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,ce=u):Gf(e)}}function Gf(e){for(;ce!==null;){var n=ce;if((n.flags&8772)!==0){var r=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Vt||Mi(5,n);break;case 1:var i=n.stateNode;if(n.flags&4&&!Vt)if(r===null)i.componentDidMount();else{var c=n.elementType===n.type?r.memoizedProps:_n(n.type,r.memoizedProps);i.componentDidUpdate(c,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Gd(n,u,i);break;case 3:var f=n.updateQueue;if(f!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}Gd(n,f,r)}break;case 5:var h=n.stateNode;if(r===null&&n.flags&4){r=h;var v=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":v.autoFocus&&r.focus();break;case"img":v.src&&(r.src=v.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var N=n.alternate;if(N!==null){var D=N.memoizedState;if(D!==null){var U=D.dehydrated;U!==null&&Jo(U)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}Vt||n.flags&512&&oc(n)}catch(F){mt(n,n.return,F)}}if(n===e){ce=null;break}if(r=n.sibling,r!==null){r.return=n.return,ce=r;break}ce=n.return}}function Yf(e){for(;ce!==null;){var n=ce;if(n===e){ce=null;break}var r=n.sibling;if(r!==null){r.return=n.return,ce=r;break}ce=n.return}}function qf(e){for(;ce!==null;){var n=ce;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{Mi(4,n)}catch(v){mt(n,r,v)}break;case 1:var i=n.stateNode;if(typeof i.componentDidMount=="function"){var c=n.return;try{i.componentDidMount()}catch(v){mt(n,c,v)}}var u=n.return;try{oc(n)}catch(v){mt(n,u,v)}break;case 5:var f=n.return;try{oc(n)}catch(v){mt(n,f,v)}}}catch(v){mt(n,n.return,v)}if(n===e){ce=null;break}var h=n.sibling;if(h!==null){h.return=n.return,ce=h;break}ce=n.return}}var $0=Math.ceil,zi=Ee.ReactCurrentDispatcher,ac=Ee.ReactCurrentOwner,vn=Ee.ReactCurrentBatchConfig,He=0,$t=null,bt=null,Mt=0,pn=0,No=wr(0),jt=0,ws=null,Gr=0,Fi=0,lc=0,Ss=null,tn=null,cc=0,_o=1/0,or=null,Di=!1,uc=null,Nr=null,Bi=!1,_r=null,Hi=0,ks=0,dc=null,Ui=-1,Vi=0;function qt(){return(He&6)!==0?qe():Ui!==-1?Ui:Ui=qe()}function Ir(e){return(e.mode&1)===0?1:(He&2)!==0&&Mt!==0?Mt&-Mt:p0.transition!==null?(Vi===0&&(Vi=Du()),Vi):(e=Je,e!==0||(e=window.event,e=e===void 0?16:Ku(e.type)),e)}function Tn(e,n,r,i){if(50<ks)throw ks=0,dc=null,Error(a(185));Yo(e,r,i),((He&2)===0||e!==$t)&&(e===$t&&((He&2)===0&&(Fi|=r),jt===4&&$r(e,Mt)),nn(e,i),r===1&&He===0&&(n.mode&1)===0&&(_o=qe()+500,yi&&kr()))}function nn(e,n){var r=e.callbackNode;pm(e,n);var i=Zs(e,e===$t?Mt:0);if(i===0)r!==null&&Ae(r),e.callbackNode=null,e.callbackPriority=0;else if(n=i&-i,e.callbackPriority!==n){if(r!=null&&Ae(r),n===1)e.tag===0?f0(Qf.bind(null,e)):Ld(Qf.bind(null,e)),l0(function(){(He&6)===0&&kr()}),r=null;else{switch(Bu(i)){case 1:r=Cn;break;case 4:r=io;break;case 16:r=Ks;break;case 536870912:r=Fu;break;default:r=Ks}r=op(r,Kf.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function Kf(e,n){if(Ui=-1,Vi=0,(He&6)!==0)throw Error(a(327));var r=e.callbackNode;if(Io()&&e.callbackNode!==r)return null;var i=Zs(e,e===$t?Mt:0);if(i===0)return null;if((i&30)!==0||(i&e.expiredLanes)!==0||n)n=Wi(e,i);else{n=i;var c=He;He|=2;var u=Jf();($t!==e||Mt!==n)&&(or=null,_o=qe()+500,qr(e,n));do try{R0();break}catch(h){Xf(e,h)}while(!0);Il(),zi.current=u,He=c,bt!==null?n=0:($t=null,Mt=0,n=jt)}if(n!==0){if(n===2&&(c=Wa(e),c!==0&&(i=c,n=fc(e,c))),n===1)throw r=ws,qr(e,0),$r(e,i),nn(e,qe()),r;if(n===6)$r(e,i);else{if(c=e.current.alternate,(i&30)===0&&!T0(c)&&(n=Wi(e,i),n===2&&(u=Wa(e),u!==0&&(i=u,n=fc(e,u))),n===1))throw r=ws,qr(e,0),$r(e,i),nn(e,qe()),r;switch(e.finishedWork=c,e.finishedLanes=i,n){case 0:case 1:throw Error(a(345));case 2:Kr(e,tn,or);break;case 3:if($r(e,i),(i&130023424)===i&&(n=cc+500-qe(),10<n)){if(Zs(e,0)!==0)break;if(c=e.suspendedLanes,(c&i)!==i){qt(),e.pingedLanes|=e.suspendedLanes&c;break}e.timeoutHandle=yl(Kr.bind(null,e,tn,or),n);break}Kr(e,tn,or);break;case 4:if($r(e,i),(i&4194240)===i)break;for(n=e.eventTimes,c=-1;0<i;){var f=31-En(i);u=1<<f,f=n[f],f>c&&(c=f),i&=~u}if(i=c,i=qe()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*$0(i/1960))-i,10<i){e.timeoutHandle=yl(Kr.bind(null,e,tn,or),i);break}Kr(e,tn,or);break;case 5:Kr(e,tn,or);break;default:throw Error(a(329))}}}return nn(e,qe()),e.callbackNode===r?Kf.bind(null,e):null}function fc(e,n){var r=Ss;return e.current.memoizedState.isDehydrated&&(qr(e,n).flags|=256),e=Wi(e,n),e!==2&&(n=tn,tn=r,n!==null&&pc(n)),e}function pc(e){tn===null?tn=e:tn.push.apply(tn,e)}function T0(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var c=r[i],u=c.getSnapshot;c=c.value;try{if(!jn(u(),c))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function $r(e,n){for(n&=~lc,n&=~Fi,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-En(n),i=1<<r;e[r]=-1,n&=~i}}function Qf(e){if((He&6)!==0)throw Error(a(327));Io();var n=Zs(e,0);if((n&1)===0)return nn(e,qe()),null;var r=Wi(e,n);if(e.tag!==0&&r===2){var i=Wa(e);i!==0&&(n=i,r=fc(e,i))}if(r===1)throw r=ws,qr(e,0),$r(e,n),nn(e,qe()),r;if(r===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Kr(e,tn,or),nn(e,qe()),null}function hc(e,n){var r=He;He|=1;try{return e(n)}finally{He=r,He===0&&(_o=qe()+500,yi&&kr())}}function Yr(e){_r!==null&&_r.tag===0&&(He&6)===0&&Io();var n=He;He|=1;var r=vn.transition,i=Je;try{if(vn.transition=null,Je=1,e)return e()}finally{Je=i,vn.transition=r,He=n,(He&6)===0&&kr()}}function mc(){pn=No.current,st(No)}function qr(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,a0(r)),bt!==null)for(r=bt.return;r!==null;){var i=r;switch(Cl(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&gi();break;case 3:Co(),st(Jt),st(Bt),Ml();break;case 5:Pl(i);break;case 4:Co();break;case 13:st(ct);break;case 19:st(ct);break;case 10:$l(i.type._context);break;case 22:case 23:mc()}r=r.return}if($t=e,bt=e=Tr(e.current,null),Mt=pn=n,jt=0,ws=null,lc=Fi=Gr=0,tn=Ss=null,Ur!==null){for(n=0;n<Ur.length;n++)if(r=Ur[n],i=r.interleaved,i!==null){r.interleaved=null;var c=i.next,u=r.pending;if(u!==null){var f=u.next;u.next=c,i.next=f}r.pending=i}Ur=null}return e}function Xf(e,n){do{var r=bt;try{if(Il(),_i.current=Ai,Ii){for(var i=ut.memoizedState;i!==null;){var c=i.queue;c!==null&&(c.pending=null),i=i.next}Ii=!1}if(Wr=0,It=Et=ut=null,ms=!1,gs=0,ac.current=null,r===null||r.return===null){jt=1,ws=n,bt=null;break}e:{var u=e,f=r.return,h=r,v=n;if(n=Mt,h.flags|=32768,v!==null&&typeof v=="object"&&typeof v.then=="function"){var N=v,D=h,U=D.tag;if((D.mode&1)===0&&(U===0||U===11||U===15)){var F=D.alternate;F?(D.updateQueue=F.updateQueue,D.memoizedState=F.memoizedState,D.lanes=F.lanes):(D.updateQueue=null,D.memoizedState=null)}var se=Sf(f);if(se!==null){se.flags&=-257,kf(se,f,h,u,n),se.mode&1&&wf(u,N,n),n=se,v=N;var fe=n.updateQueue;if(fe===null){var pe=new Set;pe.add(v),n.updateQueue=pe}else fe.add(v);break e}else{if((n&1)===0){wf(u,N,n),gc();break e}v=Error(a(426))}}else if(at&&h.mode&1){var yt=Sf(f);if(yt!==null){(yt.flags&65536)===0&&(yt.flags|=256),kf(yt,f,h,u,n),Nl(Eo(v,h));break e}}u=v=Eo(v,h),jt!==4&&(jt=2),Ss===null?Ss=[u]:Ss.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var S=vf(u,v,n);Wd(u,S);break e;case 1:h=v;var b=u.type,j=u.stateNode;if((u.flags&128)===0&&(typeof b.getDerivedStateFromError=="function"||j!==null&&typeof j.componentDidCatch=="function"&&(Nr===null||!Nr.has(j)))){u.flags|=65536,n&=-n,u.lanes|=n;var G=bf(u,h,n);Wd(u,G);break e}}u=u.return}while(u!==null)}ep(r)}catch(xe){n=xe,bt===r&&r!==null&&(bt=r=r.return);continue}break}while(!0)}function Jf(){var e=zi.current;return zi.current=Ai,e===null?Ai:e}function gc(){(jt===0||jt===3||jt===2)&&(jt=4),$t===null||(Gr&268435455)===0&&(Fi&268435455)===0||$r($t,Mt)}function Wi(e,n){var r=He;He|=2;var i=Jf();($t!==e||Mt!==n)&&(or=null,qr(e,n));do try{A0();break}catch(c){Xf(e,c)}while(!0);if(Il(),He=r,zi.current=i,bt!==null)throw Error(a(261));return $t=null,Mt=0,jt}function A0(){for(;bt!==null;)Zf(bt)}function R0(){for(;bt!==null&&!pr();)Zf(bt)}function Zf(e){var n=rp(e.alternate,e,pn);e.memoizedProps=e.pendingProps,n===null?ep(e):bt=n,ac.current=null}function ep(e){var n=e;do{var r=n.alternate;if(e=n.return,(n.flags&32768)===0){if(r=E0(r,n,pn),r!==null){bt=r;return}}else{if(r=j0(r,n),r!==null){r.flags&=32767,bt=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{jt=6,bt=null;return}}if(n=n.sibling,n!==null){bt=n;return}bt=n=e}while(n!==null);jt===0&&(jt=5)}function Kr(e,n,r){var i=Je,c=vn.transition;try{vn.transition=null,Je=1,L0(e,n,r,i)}finally{vn.transition=c,Je=i}return null}function L0(e,n,r,i){do Io();while(_r!==null);if((He&6)!==0)throw Error(a(327));r=e.finishedWork;var c=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var u=r.lanes|r.childLanes;if(hm(e,u),e===$t&&(bt=$t=null,Mt=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||Bi||(Bi=!0,op(Ks,function(){return Io(),null})),u=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||u){u=vn.transition,vn.transition=null;var f=Je;Je=1;var h=He;He|=4,ac.current=null,_0(e,r),Vf(r,e),e0(gl),ni=!!ml,gl=ml=null,e.current=r,I0(r),_t(),He=h,Je=f,vn.transition=u}else e.current=r;if(Bi&&(Bi=!1,_r=e,Hi=c),u=e.pendingLanes,u===0&&(Nr=null),lm(r.stateNode),nn(e,qe()),n!==null)for(i=e.onRecoverableError,r=0;r<n.length;r++)c=n[r],i(c.value,{componentStack:c.stack,digest:c.digest});if(Di)throw Di=!1,e=uc,uc=null,e;return(Hi&1)!==0&&e.tag!==0&&Io(),u=e.pendingLanes,(u&1)!==0?e===dc?ks++:(ks=0,dc=e):ks=0,kr(),null}function Io(){if(_r!==null){var e=Bu(Hi),n=vn.transition,r=Je;try{if(vn.transition=null,Je=16>e?16:e,_r===null)var i=!1;else{if(e=_r,_r=null,Hi=0,(He&6)!==0)throw Error(a(331));var c=He;for(He|=4,ce=e.current;ce!==null;){var u=ce,f=u.child;if((ce.flags&16)!==0){var h=u.deletions;if(h!==null){for(var v=0;v<h.length;v++){var N=h[v];for(ce=N;ce!==null;){var D=ce;switch(D.tag){case 0:case 11:case 15:bs(8,D,u)}var U=D.child;if(U!==null)U.return=D,ce=U;else for(;ce!==null;){D=ce;var F=D.sibling,se=D.return;if(Ff(D),D===N){ce=null;break}if(F!==null){F.return=se,ce=F;break}ce=se}}}var fe=u.alternate;if(fe!==null){var pe=fe.child;if(pe!==null){fe.child=null;do{var yt=pe.sibling;pe.sibling=null,pe=yt}while(pe!==null)}}ce=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,ce=f;else e:for(;ce!==null;){if(u=ce,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:bs(9,u,u.return)}var S=u.sibling;if(S!==null){S.return=u.return,ce=S;break e}ce=u.return}}var b=e.current;for(ce=b;ce!==null;){f=ce;var j=f.child;if((f.subtreeFlags&2064)!==0&&j!==null)j.return=f,ce=j;else e:for(f=b;ce!==null;){if(h=ce,(h.flags&2048)!==0)try{switch(h.tag){case 0:case 11:case 15:Mi(9,h)}}catch(xe){mt(h,h.return,xe)}if(h===f){ce=null;break e}var G=h.sibling;if(G!==null){G.return=h.return,ce=G;break e}ce=h.return}}if(He=c,kr(),zn&&typeof zn.onPostCommitFiberRoot=="function")try{zn.onPostCommitFiberRoot(Qs,e)}catch{}i=!0}return i}finally{Je=r,vn.transition=n}}return!1}function tp(e,n,r){n=Eo(r,n),n=vf(e,n,1),e=Er(e,n,1),n=qt(),e!==null&&(Yo(e,1,n),nn(e,n))}function mt(e,n,r){if(e.tag===3)tp(e,e,r);else for(;n!==null;){if(n.tag===3){tp(n,e,r);break}else if(n.tag===1){var i=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Nr===null||!Nr.has(i))){e=Eo(r,e),e=bf(n,e,1),n=Er(n,e,1),e=qt(),n!==null&&(Yo(n,1,e),nn(n,e));break}}n=n.return}}function P0(e,n,r){var i=e.pingCache;i!==null&&i.delete(n),n=qt(),e.pingedLanes|=e.suspendedLanes&r,$t===e&&(Mt&r)===r&&(jt===4||jt===3&&(Mt&130023424)===Mt&&500>qe()-cc?qr(e,0):lc|=r),nn(e,n)}function np(e,n){n===0&&((e.mode&1)===0?n=1:(n=Js,Js<<=1,(Js&130023424)===0&&(Js=4194304)));var r=qt();e=tr(e,n),e!==null&&(Yo(e,n,r),nn(e,r))}function O0(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),np(e,r)}function M0(e,n){var r=0;switch(e.tag){case 13:var i=e.stateNode,c=e.memoizedState;c!==null&&(r=c.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(a(314))}i!==null&&i.delete(n),np(e,r)}var rp;rp=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||Jt.current)en=!0;else{if((e.lanes&r)===0&&(n.flags&128)===0)return en=!1,C0(e,n,r);en=(e.flags&131072)!==0}else en=!1,at&&(n.flags&1048576)!==0&&Pd(n,bi,n.index);switch(n.lanes=0,n.tag){case 2:var i=n.type;Pi(e,n),e=n.pendingProps;var c=xo(n,Bt.current);ko(n,r),c=Dl(null,n,i,e,c,r);var u=Bl();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Zt(i)?(u=!0,xi(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Rl(n),c.updater=Ri,n.stateNode=c,c._reactInternals=n,Yl(n,i,e,r),n=Xl(null,n,i,!0,u,r)):(n.tag=0,at&&u&&kl(n),Yt(null,n,c,r),n=n.child),n;case 16:i=n.elementType;e:{switch(Pi(e,n),e=n.pendingProps,c=i._init,i=c(i._payload),n.type=i,c=n.tag=F0(i),e=_n(i,e),c){case 0:n=Ql(null,n,i,e,r);break e;case 1:n=If(null,n,i,e,r);break e;case 11:n=Cf(null,n,i,e,r);break e;case 14:n=Ef(null,n,i,_n(i.type,e),r);break e}throw Error(a(306,i,""))}return n;case 0:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:_n(i,c),Ql(e,n,i,c,r);case 1:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:_n(i,c),If(e,n,i,c,r);case 3:e:{if($f(n),e===null)throw Error(a(387));i=n.pendingProps,u=n.memoizedState,c=u.element,Vd(e,n),ji(n,i,null,r);var f=n.memoizedState;if(i=f.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Eo(Error(a(423)),n),n=Tf(e,n,i,r,c);break e}else if(i!==c){c=Eo(Error(a(424)),n),n=Tf(e,n,i,r,c);break e}else for(fn=br(n.stateNode.containerInfo.firstChild),dn=n,at=!0,Nn=null,r=Hd(n,null,i,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(bo(),i===c){n=rr(e,n,r);break e}Yt(e,n,i,r)}n=n.child}return n;case 5:return Yd(n),e===null&&jl(n),i=n.type,c=n.pendingProps,u=e!==null?e.memoizedProps:null,f=c.children,xl(i,c)?f=null:u!==null&&xl(i,u)&&(n.flags|=32),_f(e,n),Yt(e,n,f,r),n.child;case 6:return e===null&&jl(n),null;case 13:return Af(e,n,r);case 4:return Ll(n,n.stateNode.containerInfo),i=n.pendingProps,e===null?n.child=wo(n,null,i,r):Yt(e,n,i,r),n.child;case 11:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:_n(i,c),Cf(e,n,i,c,r);case 7:return Yt(e,n,n.pendingProps,r),n.child;case 8:return Yt(e,n,n.pendingProps.children,r),n.child;case 12:return Yt(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(i=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,nt(ki,i._currentValue),i._currentValue=f,u!==null)if(jn(u.value,f)){if(u.children===c.children&&!Jt.current){n=rr(e,n,r);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var h=u.dependencies;if(h!==null){f=u.child;for(var v=h.firstContext;v!==null;){if(v.context===i){if(u.tag===1){v=nr(-1,r&-r),v.tag=2;var N=u.updateQueue;if(N!==null){N=N.shared;var D=N.pending;D===null?v.next=v:(v.next=D.next,D.next=v),N.pending=v}}u.lanes|=r,v=u.alternate,v!==null&&(v.lanes|=r),Tl(u.return,r,n),h.lanes|=r;break}v=v.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(a(341));f.lanes|=r,h=f.alternate,h!==null&&(h.lanes|=r),Tl(f,r,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}Yt(e,n,c.children,r),n=n.child}return n;case 9:return c=n.type,i=n.pendingProps.children,ko(n,r),c=xn(c),i=i(c),n.flags|=1,Yt(e,n,i,r),n.child;case 14:return i=n.type,c=_n(i,n.pendingProps),c=_n(i.type,c),Ef(e,n,i,c,r);case 15:return jf(e,n,n.type,n.pendingProps,r);case 17:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:_n(i,c),Pi(e,n),n.tag=1,Zt(i)?(e=!0,xi(n)):e=!1,ko(n,r),xf(n,i,c),Yl(n,i,c,r),Xl(null,n,i,!0,e,r);case 19:return Lf(e,n,r);case 22:return Nf(e,n,r)}throw Error(a(156,n.tag))};function op(e,n){return Ye(e,n)}function z0(e,n,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bn(e,n,r,i){return new z0(e,n,r,i)}function xc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function F0(e){if(typeof e=="function")return xc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===te)return 11;if(e===Oe)return 14}return 2}function Tr(e,n){var r=e.alternate;return r===null?(r=bn(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Gi(e,n,r,i,c,u){var f=2;if(i=e,typeof e=="function")xc(e)&&(f=1);else if(typeof e=="string")f=5;else e:switch(e){case K:return Qr(r.children,c,u,n);case Q:f=8,c|=8;break;case Pe:return e=bn(12,r,n,c|2),e.elementType=Pe,e.lanes=u,e;case ie:return e=bn(13,r,n,c),e.elementType=ie,e.lanes=u,e;case de:return e=bn(19,r,n,c),e.elementType=de,e.lanes=u,e;case ae:return Yi(r,c,u,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case oe:f=10;break e;case ye:f=9;break e;case te:f=11;break e;case Oe:f=14;break e;case Ce:f=16,i=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return n=bn(f,r,n,c),n.elementType=e,n.type=i,n.lanes=u,n}function Qr(e,n,r,i){return e=bn(7,e,i,n),e.lanes=r,e}function Yi(e,n,r,i){return e=bn(22,e,i,n),e.elementType=ae,e.lanes=r,e.stateNode={isHidden:!1},e}function yc(e,n,r){return e=bn(6,e,null,n),e.lanes=r,e}function vc(e,n,r){return n=bn(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function D0(e,n,r,i,c){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ga(0),this.expirationTimes=Ga(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ga(0),this.identifierPrefix=i,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function bc(e,n,r,i,c,u,f,h,v){return e=new D0(e,n,r,h,v),n===1?(n=1,u===!0&&(n|=8)):n=0,u=bn(3,null,null,n),e.current=u,u.stateNode=e,u.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rl(u),e}function B0(e,n,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ie,key:i==null?null:""+i,children:e,containerInfo:n,implementation:r}}function sp(e){if(!e)return Sr;e=e._reactInternals;e:{if(cn(e)!==e||e.tag!==1)throw Error(a(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Zt(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(a(171))}if(e.tag===1){var r=e.type;if(Zt(r))return Ad(e,r,n)}return n}function ip(e,n,r,i,c,u,f,h,v){return e=bc(r,i,!0,e,c,u,f,h,v),e.context=sp(null),r=e.current,i=qt(),c=Ir(r),u=nr(i,c),u.callback=n??null,Er(r,u,c),e.current.lanes=c,Yo(e,c,i),nn(e,i),e}function qi(e,n,r,i){var c=n.current,u=qt(),f=Ir(c);return r=sp(r),n.context===null?n.context=r:n.pendingContext=r,n=nr(u,f),n.payload={element:e},i=i===void 0?null:i,i!==null&&(n.callback=i),e=Er(c,n,f),e!==null&&(Tn(e,c,f,u),Ei(e,c,f)),f}function Ki(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ap(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function wc(e,n){ap(e,n),(e=e.alternate)&&ap(e,n)}function H0(){return null}var lp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Sc(e){this._internalRoot=e}Qi.prototype.render=Sc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));qi(e,n,null,null)},Qi.prototype.unmount=Sc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Yr(function(){qi(null,e,null,null)}),n[Xn]=null}};function Qi(e){this._internalRoot=e}Qi.prototype.unstable_scheduleHydration=function(e){if(e){var n=Vu();e={blockedOn:null,target:e,priority:n};for(var r=0;r<xr.length&&n!==0&&n<xr[r].priority;r++);xr.splice(r,0,e),r===0&&Yu(e)}};function kc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Xi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function cp(){}function U0(e,n,r,i,c){if(c){if(typeof i=="function"){var u=i;i=function(){var N=Ki(f);u.call(N)}}var f=ip(n,i,e,0,null,!1,!1,"",cp);return e._reactRootContainer=f,e[Xn]=f.current,as(e.nodeType===8?e.parentNode:e),Yr(),f}for(;c=e.lastChild;)e.removeChild(c);if(typeof i=="function"){var h=i;i=function(){var N=Ki(v);h.call(N)}}var v=bc(e,0,!1,null,null,!1,!1,"",cp);return e._reactRootContainer=v,e[Xn]=v.current,as(e.nodeType===8?e.parentNode:e),Yr(function(){qi(n,v,r,i)}),v}function Ji(e,n,r,i,c){var u=r._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var h=c;c=function(){var v=Ki(f);h.call(v)}}qi(n,f,e,c)}else f=U0(r,n,e,c,i);return Ki(f)}Hu=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=Go(n.pendingLanes);r!==0&&(Ya(n,r|1),nn(n,qe()),(He&6)===0&&(_o=qe()+500,kr()))}break;case 13:Yr(function(){var i=tr(e,1);if(i!==null){var c=qt();Tn(i,e,1,c)}}),wc(e,1)}},qa=function(e){if(e.tag===13){var n=tr(e,134217728);if(n!==null){var r=qt();Tn(n,e,134217728,r)}wc(e,134217728)}},Uu=function(e){if(e.tag===13){var n=Ir(e),r=tr(e,n);if(r!==null){var i=qt();Tn(r,e,n,i)}wc(e,n)}},Vu=function(){return Je},Wu=function(e,n){var r=Je;try{return Je=e,n()}finally{Je=r}},ur=function(e,n,r){switch(n){case"input":if(We(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var i=r[n];if(i!==e&&i.form===e.form){var c=mi(i);if(!c)throw Error(a(90));Qt(i),We(i,c)}}}break;case"textarea":Xe(e,r);break;case"select":n=r.value,n!=null&&At(e,!!r.multiple,n,!1)}},so=hc,dr=Yr;var V0={usingClientEntryPoint:!1,Events:[us,mo,mi,ro,oo,hc]},Cs={findFiberByHostInstance:Fr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},W0={bundleType:Cs.bundleType,version:Cs.version,rendererPackageName:Cs.rendererPackageName,rendererConfig:Cs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ee.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=B(e),e===null?null:e.stateNode},findFiberByHostInstance:Cs.findFiberByHostInstance||H0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zi.isDisabled&&Zi.supportsFiber)try{Qs=Zi.inject(W0),zn=Zi}catch{}}return rn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=V0,rn.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kc(n))throw Error(a(200));return B0(e,n,null,r)},rn.createRoot=function(e,n){if(!kc(e))throw Error(a(299));var r=!1,i="",c=lp;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=bc(e,1,!1,null,null,r,!1,i,c),e[Xn]=n.current,as(e.nodeType===8?e.parentNode:e),new Sc(n)},rn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=B(n),e=e===null?null:e.stateNode,e},rn.flushSync=function(e){return Yr(e)},rn.hydrate=function(e,n,r){if(!Xi(n))throw Error(a(200));return Ji(null,e,n,!0,r)},rn.hydrateRoot=function(e,n,r){if(!kc(e))throw Error(a(405));var i=r!=null&&r.hydratedSources||null,c=!1,u="",f=lp;if(r!=null&&(r.unstable_strictMode===!0&&(c=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),n=ip(n,null,e,1,r??null,c,!1,u,f),e[Xn]=n.current,as(e),i)for(e=0;e<i.length;e++)r=i[e],c=r._getVersion,c=c(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,c]:n.mutableSourceEagerHydrationData.push(r,c);return new Qi(n)},rn.render=function(e,n,r){if(!Xi(n))throw Error(a(200));return Ji(null,e,n,!1,r)},rn.unmountComponentAtNode=function(e){if(!Xi(e))throw Error(a(40));return e._reactRootContainer?(Yr(function(){Ji(null,null,e,!1,function(){e._reactRootContainer=null,e[Xn]=null})}),!0):!1},rn.unstable_batchedUpdates=hc,rn.unstable_renderSubtreeIntoContainer=function(e,n,r,i){if(!Xi(r))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return Ji(e,n,r,!1,i)},rn.version="18.3.1-next-f1338f8080-20240426",rn}var xp;function eg(){if(xp)return jc.exports;xp=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(o){console.error(o)}}return t(),jc.exports=Z0(),jc.exports}var yp;function tg(){if(yp)return ea;yp=1;var t=eg();return ea.createRoot=t.createRoot,ea.hydrateRoot=t.hydrateRoot,ea}var ng=tg();const rg="modulepreload",og=function(t){return"/"+t},vp={},Gs=function(o,a,l){let d=Promise.resolve();if(a&&a.length>0){let m=function(_){return Promise.all(_.map(I=>Promise.resolve(I).then(A=>({status:"fulfilled",value:A}),A=>({status:"rejected",reason:A}))))};document.getElementsByTagName("link");const y=document.querySelector("meta[property=csp-nonce]"),g=(y==null?void 0:y.nonce)||(y==null?void 0:y.getAttribute("nonce"));d=m(a.map(_=>{if(_=og(_),_ in vp)return;vp[_]=!0;const I=_.endsWith(".css"),A=I?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${_}"]${A}`))return;const L=document.createElement("link");if(L.rel=I?"stylesheet":rg,I||(L.as="script"),L.crossOrigin="",L.href=_,g&&L.setAttribute("nonce",g),document.head.appendChild(L),I)return new Promise((O,J)=>{L.addEventListener("load",O),L.addEventListener("error",()=>J(new Error(`Unable to preload CSS for ${_}`)))})}))}function p(m){const y=new Event("vite:preloadError",{cancelable:!0});if(y.payload=m,window.dispatchEvent(y),!y.defaultPrevented)throw m}return d.then(m=>{for(const y of m||[])y.status==="rejected"&&p(y.reason);return o().catch(p)})};var it="-ms-",zs="-moz-",Ke="-webkit-",hh="comm",za="rule",Su="decl",sg="@import",ig="@namespace",mh="@keyframes",ag="@layer",gh=Math.abs,ku=String.fromCharCode,eu=Object.assign;function lg(t,o){return Nt(t,0)^45?(((o<<2^Nt(t,0))<<2^Nt(t,1))<<2^Nt(t,2))<<2^Nt(t,3):0}function xh(t){return t.trim()}function ar(t,o){return(t=o.exec(t))?t[0]:t}function Re(t,o,a){return t.replace(o,a)}function va(t,o,a){return t.indexOf(o,a)}function Nt(t,o){return t.charCodeAt(o)|0}function no(t,o,a){return t.slice(o,a)}function An(t){return t.length}function yh(t){return t.length}function As(t,o){return o.push(t),t}function cg(t,o){return t.map(o).join("")}function bp(t,o){return t.filter(function(a){return!ar(a,o)})}var Fa=1,Do=1,vh=0,Sn=0,St=0,Uo="";function Da(t,o,a,l,d,p,m,y){return{value:t,root:o,parent:a,type:l,props:d,children:p,line:Fa,column:Do,length:m,return:"",siblings:y}}function Pr(t,o){return eu(Da("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},o)}function $o(t){for(;t.root;)t=Pr(t.root,{children:[t]});As(t,t.siblings)}function ug(){return St}function dg(){return St=Sn>0?Nt(Uo,--Sn):0,Do--,St===10&&(Do=1,Fa--),St}function Ln(){return St=Sn<vh?Nt(Uo,Sn++):0,Do++,St===10&&(Do=1,Fa++),St}function Or(){return Nt(Uo,Sn)}function ba(){return Sn}function Ba(t,o){return no(Uo,t,o)}function Hs(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function fg(t){return Fa=Do=1,vh=An(Uo=t),Sn=0,[]}function pg(t){return Uo="",t}function Ic(t){return xh(Ba(Sn-1,tu(t===91?t+2:t===40?t+1:t)))}function hg(t){for(;(St=Or())&&St<33;)Ln();return Hs(t)>2||Hs(St)>3?"":" "}function mg(t,o){for(;--o&&Ln()&&!(St<48||St>102||St>57&&St<65||St>70&&St<97););return Ba(t,ba()+(o<6&&Or()==32&&Ln()==32))}function tu(t){for(;Ln();)switch(St){case t:return Sn;case 34:case 39:t!==34&&t!==39&&tu(St);break;case 40:t===41&&tu(t);break;case 92:Ln();break}return Sn}function gg(t,o){for(;Ln()&&t+St!==57;)if(t+St===84&&Or()===47)break;return"/*"+Ba(o,Sn-1)+"*"+ku(t===47?t:Ln())}function xg(t){for(;!Hs(Or());)Ln();return Ba(t,Sn)}function yg(t){return pg(wa("",null,null,null,[""],t=fg(t),0,[0],t))}function wa(t,o,a,l,d,p,m,y,g){for(var _=0,I=0,A=m,L=0,O=0,J=0,Y=1,Z=1,ee=1,z=0,X="",Ee=d,ve=p,Ie=l,K=X;Z;)switch(J=z,z=Ln()){case 40:if(J!=108&&Nt(K,A-1)==58){va(K+=Re(Ic(z),"&","&\f"),"&\f",gh(_?y[_-1]:0))!=-1&&(ee=-1);break}case 34:case 39:case 91:K+=Ic(z);break;case 9:case 10:case 13:case 32:K+=hg(J);break;case 92:K+=mg(ba()-1,7);continue;case 47:switch(Or()){case 42:case 47:As(vg(gg(Ln(),ba()),o,a,g),g),(Hs(J||1)==5||Hs(Or()||1)==5)&&An(K)&&no(K,-1,void 0)!==" "&&(K+=" ");break;default:K+="/"}break;case 123*Y:y[_++]=An(K)*ee;case 125*Y:case 59:case 0:switch(z){case 0:case 125:Z=0;case 59+I:ee==-1&&(K=Re(K,/\f/g,"")),O>0&&(An(K)-A||Y===0&&J===47)&&As(O>32?Sp(K+";",l,a,A-1,g):Sp(Re(K," ","")+";",l,a,A-2,g),g);break;case 59:K+=";";default:if(As(Ie=wp(K,o,a,_,I,d,y,X,Ee=[],ve=[],A,p),p),z===123)if(I===0)wa(K,o,Ie,Ie,Ee,p,A,y,ve);else{switch(L){case 99:if(Nt(K,3)===110)break;case 108:if(Nt(K,2)===97)break;default:I=0;case 100:case 109:case 115:}I?wa(t,Ie,Ie,l&&As(wp(t,Ie,Ie,0,0,d,y,X,d,Ee=[],A,ve),ve),d,ve,A,y,l?Ee:ve):wa(K,Ie,Ie,Ie,[""],ve,0,y,ve)}}_=I=O=0,Y=ee=1,X=K="",A=m;break;case 58:A=1+An(K),O=J;default:if(Y<1){if(z==123)--Y;else if(z==125&&Y++==0&&dg()==125)continue}switch(K+=ku(z),z*Y){case 38:ee=I>0?1:(K+="\f",-1);break;case 44:y[_++]=(An(K)-1)*ee,ee=1;break;case 64:Or()===45&&(K+=Ic(Ln())),L=Or(),I=A=An(X=K+=xg(ba())),z++;break;case 45:J===45&&An(K)==2&&(Y=0)}}return p}function wp(t,o,a,l,d,p,m,y,g,_,I,A){for(var L=d-1,O=d===0?p:[""],J=yh(O),Y=0,Z=0,ee=0;Y<l;++Y)for(var z=0,X=no(t,L+1,L=gh(Z=m[Y])),Ee=t;z<J;++z)(Ee=xh(Z>0?O[z]+" "+X:Re(X,/&\f/g,O[z])))&&(g[ee++]=Ee);return Da(t,o,a,d===0?za:y,g,_,I,A)}function vg(t,o,a,l){return Da(t,o,a,hh,ku(ug()),no(t,2,-2),0,l)}function Sp(t,o,a,l,d){return Da(t,o,a,Su,no(t,0,l),no(t,l+1,-1),l,d)}function bh(t,o,a){switch(lg(t,o)){case 5103:return Ke+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Ke+t+t;case 4855:return Ke+t.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+t;case 4789:return zs+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Ke+t+zs+t+it+t+t;case 5936:switch(Nt(t,o+11)){case 114:return Ke+t+it+Re(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Ke+t+it+Re(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Ke+t+it+Re(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Ke+t+it+t+t;case 6165:return Ke+t+it+"flex-"+t+t;case 5187:return Ke+t+Re(t,/(\w+).+(:[^]+)/,Ke+"box-$1$2"+it+"flex-$1$2")+t;case 5443:return Ke+t+it+"flex-item-"+Re(t,/flex-|-self/g,"")+(ar(t,/flex-|baseline/)?"":it+"grid-row-"+Re(t,/flex-|-self/g,""))+t;case 4675:return Ke+t+it+"flex-line-pack"+Re(t,/align-content|flex-|-self/g,"")+t;case 5548:return Ke+t+it+Re(t,"shrink","negative")+t;case 5292:return Ke+t+it+Re(t,"basis","preferred-size")+t;case 6060:return Ke+"box-"+Re(t,"-grow","")+Ke+t+it+Re(t,"grow","positive")+t;case 4554:return Ke+Re(t,/([^-])(transform)/g,"$1"+Ke+"$2")+t;case 6187:return Re(Re(Re(t,/(zoom-|grab)/,Ke+"$1"),/(image-set)/,Ke+"$1"),t,"")+t;case 5495:case 3959:return Re(t,/(image-set\([^]*)/,Ke+"$1$`$1");case 4968:return Re(Re(t,/(.+:)(flex-)?(.*)/,Ke+"box-pack:$3"+it+"flex-pack:$3"),/space-between/,"justify")+Ke+t+t;case 4200:if(!ar(t,/flex-|baseline/))return it+"grid-column-align"+no(t,o)+t;break;case 2592:case 3360:return it+Re(t,"template-","")+t;case 4384:case 3616:return a&&a.some(function(l,d){return o=d,ar(l.props,/grid-\w+-end/)})?~va(t+(a=a[o].value),"span",0)?t:it+Re(t,"-start","")+t+it+"grid-row-span:"+(~va(a,"span",0)?ar(a,/\d+/):+ar(a,/\d+/)-+ar(t,/\d+/))+";":it+Re(t,"-start","")+t;case 4896:case 4128:return a&&a.some(function(l){return ar(l.props,/grid-\w+-start/)})?t:it+Re(Re(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Re(t,/(.+)-inline(.+)/,Ke+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(An(t)-1-o>6)switch(Nt(t,o+1)){case 109:if(Nt(t,o+4)!==45)break;case 102:return Re(t,/(.+:)(.+)-([^]+)/,"$1"+Ke+"$2-$3$1"+zs+(Nt(t,o+3)==108?"$3":"$2-$3"))+t;case 115:return~va(t,"stretch",0)?bh(Re(t,"stretch","fill-available"),o,a)+t:t}break;case 5152:case 5920:return Re(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,m,y,g,_){return it+d+":"+p+_+(m?it+d+"-span:"+(y?g:+g-+p)+_:"")+t});case 4949:if(Nt(t,o+6)===121)return Re(t,":",":"+Ke)+t;break;case 6444:switch(Nt(t,Nt(t,14)===45?18:11)){case 120:return Re(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ke+(Nt(t,14)===45?"inline-":"")+"box$3$1"+Ke+"$2$3$1"+it+"$2box$3")+t;case 100:return Re(t,":",":"+it)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Re(t,"scroll-","scroll-snap-")+t}return t}function La(t,o){for(var a="",l=0;l<t.length;l++)a+=o(t[l],l,t,o)||"";return a}function bg(t,o,a,l){switch(t.type){case ag:if(t.children.length)break;case sg:case ig:case Su:return t.return=t.return||t.value;case hh:return"";case mh:return t.return=t.value+"{"+La(t.children,l)+"}";case za:if(!An(t.value=t.props.join(",")))return""}return An(a=La(t.children,l))?t.return=t.value+"{"+a+"}":""}function wg(t){var o=yh(t);return function(a,l,d,p){for(var m="",y=0;y<o;y++)m+=t[y](a,l,d,p)||"";return m}}function Sg(t){return function(o){o.root||(o=o.return)&&t(o)}}function kg(t,o,a,l){if(t.length>-1&&!t.return)switch(t.type){case Su:t.return=bh(t.value,t.length,a);return;case mh:return La([Pr(t,{value:Re(t.value,"@","@"+Ke)})],l);case za:if(t.length)return cg(a=t.props,function(d){switch(ar(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":$o(Pr(t,{props:[Re(d,/:(read-\w+)/,":"+zs+"$1")]})),$o(Pr(t,{props:[d]})),eu(t,{props:bp(a,l)});break;case"::placeholder":$o(Pr(t,{props:[Re(d,/:(plac\w+)/,":"+Ke+"input-$1")]})),$o(Pr(t,{props:[Re(d,/:(plac\w+)/,":"+zs+"$1")]})),$o(Pr(t,{props:[Re(d,/:(plac\w+)/,it+"input-$1")]})),$o(Pr(t,{props:[d]})),eu(t,{props:bp(a,l)});break}return""})}}var Mo={};function lr(t,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${t} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var $c,Tc;const Bo=typeof process<"u"&&Mo!==void 0&&(Mo.REACT_APP_SC_ATTR||Mo.SC_ATTR)||"data-styled",wh="active",Sh="data-styled-version",Ha="6.6.0",Cu=`/*!sc*/
`,Fs=typeof window<"u"&&typeof document<"u";if(!zt.createContext)throw lr(19);function kp(t){if(typeof process<"u"&&Mo!==void 0){const o=Mo[t];if(o!==void 0&&o!=="")return o!=="false"}}const Cg=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Tc=($c=kp("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&$c!==void 0?$c:kp("SC_DISABLE_SPEEDY"))!==null&&Tc!==void 0?Tc:typeof process<"u"&&Mo!==void 0&&!1),kh="sc-keyframes-",Eg={};let Sa=new Map,Pa=new Map,ka=1;const Rs=t=>{if(Sa.has(t))return Sa.get(t);for(;Pa.has(ka);)ka++;const o=ka++;return Sa.set(t,o),Pa.set(o,t),o},jg=t=>Pa.get(t),Ng=(t,o)=>{ka=o+1,Sa.set(t,o),Pa.set(o,t)},Eu=Object.freeze([]),Ho=Object.freeze({});function Ch(t,o,a=Ho){return t.theme!==a.theme&&t.theme||o||a.theme}const _g=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Ig=/(^-|-$)/g;function Eh(t){return t.replace(_g,"-").replace(Ig,"")}const $g=/(a)(d)/gi,Cp=t=>String.fromCharCode(t+(t>25?39:97));function ju(t){let o,a="";for(o=Math.abs(t);o>52;o=o/52|0)a=Cp(o%52)+a;return(Cp(o%52)+a).replace($g,"$1-$2")}const nu=5381,eo=(t,o)=>{let a=o.length;for(;a;)t=33*t^o.charCodeAt(--a);return t},jh=t=>eo(nu,t);function Nu(t){return ju(jh(t)>>>0)}function Tg(t){return t.displayName||t.name||"Component"}function ru(t){return typeof t=="string"&&!0}function Ag(t){return ru(t)?`styled.${t}`:`Styled(${Tg(t)})`}const Nh=Symbol.for("react.memo"),Rg=Symbol.for("react.forward_ref"),Lg={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Pg={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},_h={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Og={[Rg]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Nh]:_h};function Ep(t){return("type"in(o=t)&&o.type.$$typeof)===Nh?_h:"$$typeof"in t?Og[t.$$typeof]:Lg;var o}const Mg=Object.defineProperty,zg=Object.getOwnPropertyNames,Fg=Object.getOwnPropertySymbols,Dg=Object.getOwnPropertyDescriptor,Bg=Object.getPrototypeOf,Hg=Object.prototype;function Ih(t,o,a){if(typeof o!="string"){const l=Bg(o);l&&l!==Hg&&Ih(t,l,a);const d=zg(o).concat(Fg(o)),p=Ep(t),m=Ep(o);for(let y=0;y<d.length;++y){const g=d[y];if(!(g in Pg||a&&a[g]||m&&g in m||p&&g in p)){const _=Dg(o,g);try{Mg(t,g,_)}catch{}}}}return t}function Vo(t){return typeof t=="function"}const Ug=Symbol.for("react.forward_ref");function _u(t){return t!=null&&(typeof t=="object"||typeof t=="function")&&t.$$typeof===Ug&&"styledComponentId"in t}function Ls(t,o){return t&&o?t+" "+o:t||o||""}function Oa(t,o){return t.join("")}function Us(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function ou(t,o,a=!1){if(!a&&!Us(t)&&!Array.isArray(t))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)t[l]=ou(t[l],o[l]);else if(Us(o))for(const l in o)t[l]=ou(t[l],o[l]);return t}function Iu(t,o){Object.defineProperty(t,"toString",{value:o})}const Vg=class{constructor(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t,this._cGroup=0,this._cIndex=0}indexOfGroup(t){if(t===this._cGroup)return this._cIndex;let o=this._cIndex;if(t>this._cGroup)for(let a=this._cGroup;a<t;a++)o+=this.groupSizes[a];else for(let a=this._cGroup-1;a>=t;a--)o-=this.groupSizes[a];return this._cGroup=t,this._cIndex=o,o}insertRules(t,o){if(t>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let m=p;for(;t>=m;)if(m<<=1,m<0)throw lr(16,`${t}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(d),this.length=m;for(let y=p;y<m;y++)this.groupSizes[y]=0}let a=this.indexOfGroup(t+1),l=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(a,o[d])&&(this.groupSizes[t]++,a++,l++);l>0&&this._cGroup>t&&(this._cIndex+=l)}clearGroup(t){if(t<this.length){const o=this.groupSizes[t],a=this.indexOfGroup(t),l=a+o;this.groupSizes[t]=0;for(let d=a;d<l;d++)this.tag.deleteRule(a);o>0&&this._cGroup>t&&(this._cIndex-=o)}}getGroup(t){let o="";if(t>=this.length||this.groupSizes[t]===0)return o;const a=this.groupSizes[t],l=this.indexOfGroup(t),d=l+a;for(let p=l;p<d;p++)o+=this.tag.getRule(p)+Cu;return o}},Wg=`style[${Bo}][${Sh}="${Ha}"]`,Gg=new RegExp(`^${Bo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),jp=t=>typeof ShadowRoot<"u"&&t instanceof ShadowRoot||"host"in t&&t.nodeType===11,su=t=>{if(!t)return document;if(jp(t))return t;if("getRootNode"in t){const o=t.getRootNode();if(jp(o))return o}return document},Yg=(t,o,a)=>{const l=a.split(",");let d;for(let p=0,m=l.length;p<m;p++)(d=l[p])&&t.registerName(o,d)},qg=(t,o)=>{var a;const l=((a=o.textContent)!==null&&a!==void 0?a:"").split(Cu),d=[];for(let p=0,m=l.length;p<m;p++){const y=l[p].trim();if(!y)continue;const g=y.match(Gg);if(g){const _=0|parseInt(g[1],10),I=g[2];_!==0&&(Ng(I,_),Yg(t,I,g[3]),t.getTag().insertRules(_,d)),d.length=0}else d.push(y)}},Ac=t=>{const a=su(t.options.target).querySelectorAll(Wg);for(let l=0,d=a.length;l<d;l++){const p=a[l];p&&p.getAttribute(Bo)!==wh&&(qg(t,p),p.parentNode&&p.parentNode.removeChild(p))}};let js=!1;function Kg(){if(js!==!1)return js;if(typeof document<"u"){const t=document.head.querySelector('meta[property="csp-nonce"]');if(t)return js=t.nonce||t.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return js=o.getAttribute("content")||void 0}return js=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const $h=(t,o)=>{if(typeof document>"u")throw lr(20);const a=document.head,l=t||a,d=document.createElement("style"),p=(g=>{const _=Array.from(g.querySelectorAll(`style[${Bo}]`));return _[_.length-1]})(l),m=p!==void 0?p.nextSibling:null;d.setAttribute(Bo,wh),d.setAttribute(Sh,Ha);const y=o||Kg();return y&&d.setAttribute("nonce",y),l.insertBefore(d,m),d},Qg=class{constructor(t,o){this.element=$h(t,o),this.element.appendChild(document.createTextNode("")),this.sheet=(a=>{var l;if(a.sheet)return a.sheet;const d=(l=a.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,m=d.length;p<m;p++){const y=d[p];if(y.ownerNode===a)return y}throw lr(17)})(this.element),this.length=0}insertRule(t,o){try{return this.sheet.insertRule(o,t),this.length++,!0}catch{return!1}}deleteRule(t){this.sheet.deleteRule(t),this.length--}getRule(t){const o=this.sheet.cssRules[t];return o&&o.cssText?o.cssText:""}},Xg=class{constructor(t,o){this.element=$h(t,o),this.nodes=this.element.childNodes,this.length=0}insertRule(t,o){if(t<=this.length&&t>=0){const a=document.createTextNode(o);return this.element.insertBefore(a,this.nodes[t]||null),this.length++,!0}return!1}deleteRule(t){this.element.removeChild(this.nodes[t]),this.length--}getRule(t){return t<this.length?this.nodes[t].textContent:""}};let Np=Fs;const Jg={isServer:!Fs,useCSSOMInjection:!Cg};class Ys{static registerId(o){return Rs(o)}constructor(o=Ho,a={},l){this.options=Object.assign(Object.assign({},Jg),o),this.gs=a,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&Fs&&Np&&(Np=!1,Ac(this)),Iu(this,()=>(d=>{const p=d.getTag(),{length:m}=p;let y="";for(let g=0;g<m;g++){const _=jg(g);if(_===void 0)continue;const I=d.names.get(_);if(I===void 0||!I.size)continue;const A=p.getGroup(g);if(A.length===0)continue;const L=Bo+".g"+g+'[id="'+_+'"]';let O="";for(const J of I)J.length>0&&(O+=J+",");y+=A+L+'{content:"'+O+'"}'+Cu}return y})(this))}rehydrate(){!this.server&&Fs&&Ac(this)}reconstructWithOptions(o,a=!0){const l=new Ys(Object.assign(Object.assign({},this.options),o),this.gs,a&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Fs&&o.target!==this.options.target&&su(this.options.target)!==su(o.target)&&Ac(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:a,target:l,nonce:d})=>a?new Qg(l,d):new Xg(l,d))(this.options),new Vg(o)));var o}hasNameForId(o,a){var l,d;return(d=(l=this.names.get(o))===null||l===void 0?void 0:l.has(a))!==null&&d!==void 0&&d}registerName(o,a){Rs(o),o.startsWith(kh)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(a):this.names.set(o,new Set([a]))}insertRules(o,a,l){this.registerName(o,a),this.getTag().insertRules(Rs(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(Rs(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const Th=new WeakSet,Zg={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function ex(t,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||t in Zg||t.startsWith("--")?String(o).trim():o+"px"}const Jr=47;function _p(t){if(t.charCodeAt(0)===45&&t.charCodeAt(1)===45)return t;let o="";for(let a=0;a<t.length;a++){const l=t.charCodeAt(a);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):t[a]}return o.startsWith("ms-")?"-"+o:o}const Ah=Symbol.for("sc-keyframes");function tx(t){return typeof t=="object"&&t!==null&&Ah in t}function Rh(t){return Vo(t)&&!(t.prototype&&t.prototype.isReactComponent)}const Lh=t=>t==null||t===!1||t==="",nx=Symbol.for("react.client.reference");function Ip(t){return t.$$typeof===nx}function Ph(t,o){for(const a in t){const l=t[a];t.hasOwnProperty(a)&&!Lh(l)&&(Array.isArray(l)&&Th.has(l)||Vo(l)?o.push(_p(a)+":",l,";"):Us(l)?(o.push(a+" {"),Ph(l,o),o.push("}")):o.push(_p(a)+": "+ex(a,l)+";"))}}function Mr(t,o,a,l,d=[]){if(Lh(t))return d;const p=typeof t;if(p==="string")return d.push(t),d;if(p==="function"){if(Ip(t))return d;if(Rh(t)&&o){const m=t(o);return Mr(m,o,a,l,d)}return d.push(t),d}if(Array.isArray(t)){for(let m=0;m<t.length;m++)Mr(t[m],o,a,l,d);return d}return _u(t)?(d.push(`.${t.styledComponentId}`),d):tx(t)?(a?(t.inject(a,l),d.push(t.getName(l))):d.push(t),d):Ip(t)?d:Us(t)?t.toString!==Object.prototype.toString?(d.push(t.toString()),d):(Ph(t,d),d):(d.push(t.toString()),d)}const rx=jh(Ha);class ox{constructor(o,a,l){this.rules=o,this.componentId=a,this.baseHash=eo(rx,a),this.baseStyle=l,Ys.registerId(a)}generateAndInjectStyles(o,a,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,a,l):"";{let p="";for(let m=0;m<this.rules.length;m++){const y=this.rules[m];if(typeof y=="string")p+=y;else if(y)if(Rh(y)){const g=y(o);typeof g=="string"?p+=g:g!=null&&g!==!1&&(p+=Oa(Mr(g,o,a,l)))}else p+=Oa(Mr(y,o,a,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+p:p;let y=this.dynamicNameCache.get(m);if(!y){if(y=ju(eo(eo(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const g=this.dynamicNameCache.keys().next().value;g!==void 0&&this.dynamicNameCache.delete(g)}this.dynamicNameCache.set(m,y)}if(!a.hasNameForId(this.componentId,y)){const g=l(p,"."+y,void 0,this.componentId);a.insertRules(this.componentId,y,g)}d=Ls(d,y)}}return d}}const sx=/&/g;function Oh(t,o){let a=0;for(;--o>=0&&t.charCodeAt(o)===92;)a++;return!(1&~a)}function Rc(t){const o=t.length;let a="",l=0,d=0,p=0,m=!1,y=!1;for(let g=0;g<o;g++){const _=t.charCodeAt(g);if(p!==0||m||_!==Jr||t.charCodeAt(g+1)!==42)if(m)_===42&&t.charCodeAt(g+1)===Jr&&(m=!1,g++);else if(_!==34&&_!==39||Oh(t,g)){if(p===0)if(_===123)d++;else if(_===125){if(d--,d<0){y=!0;let I=g+1;for(;I<o;){const A=t.charCodeAt(I);if(A===59||A===10)break;I++}I<o&&t.charCodeAt(I)===59&&I++,d=0,g=I-1,l=I;continue}d===0&&(a+=t.substring(l,g+1),l=g+1)}else _===59&&d===0&&(a+=t.substring(l,g+1),l=g+1)}else p===0?p=_:p===_&&(p=0);else m=!0,g++}return y||d!==0||p!==0?(l<o&&d===0&&p===0&&(a+=t.substring(l)),a):t}function Mh(t,o){const a=o+" ",l=","+a;for(let d=0;d<t.length;d++){const p=t[d];if(p.type==="rule"){p.value=(a+p.value).replaceAll(",",l);const m=p.props,y=[];for(let g=0;g<m.length;g++)y[g]=a+m[g];p.props=y}Array.isArray(p.children)&&p.type!=="@keyframes"&&Mh(p.children,o)}return t}function ix({options:t=Ho,plugins:o=Eu}=Ho){let a,l,d;const p=(L,O,J)=>J.startsWith(l)&&J.endsWith(l)&&J.replaceAll(l,"").length>0?`.${a}`:L,m=o.slice();m.push(L=>{L.type===za&&L.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),L.props[0]=L.props[0].replace(sx,l).replace(d,p))}),t.prefix&&m.push(kg),m.push(bg);let y=[];const g=wg(m.concat(Sg(L=>y.push(L)))),_=(L,O="",J="",Y="&")=>{a=Y,l=O,d=void 0;const Z=(function(z){const X=z.indexOf("//")!==-1,Ee=z.indexOf("}")!==-1;if(!X&&!Ee)return z;if(!X)return Rc(z);const ve=z.length;let Ie="",K=0,Q=0,Pe=0,oe=0,ye=0,te=!1;for(;Q<ve;){const ie=z.charCodeAt(Q);if(ie!==34&&ie!==39||Oh(z,Q))if(Pe===0)if(ie===Jr&&Q+1<ve&&z.charCodeAt(Q+1)===42){for(Q+=2;Q+1<ve&&(z.charCodeAt(Q)!==42||z.charCodeAt(Q+1)!==Jr);)Q++;Q+=2}else if(ie!==40)if(ie!==41)if(oe>0)Q++;else if(ie===42&&Q+1<ve&&z.charCodeAt(Q+1)===Jr)Ie+=z.substring(K,Q),Q+=2,K=Q,te=!0;else if(ie===Jr&&Q+1<ve&&z.charCodeAt(Q+1)===Jr){for(Ie+=z.substring(K,Q);Q<ve&&z.charCodeAt(Q)!==10;)Q++;K=Q,te=!0}else ie===123?ye++:ie===125&&ye--,Q++;else oe>0&&oe--,Q++;else oe++,Q++;else Q++;else Pe===0?Pe=ie:Pe===ie&&(Pe=0),Q++}return te?(K<ve&&(Ie+=z.substring(K)),ye===0?Ie:Rc(Ie)):ye===0?z:Rc(z)})(L);let ee=yg(J||O?J+" "+O+" { "+Z+" }":Z);return t.namespace&&(ee=Mh(ee,t.namespace)),y=[],La(ee,g),y},I=t;let A=nu;for(let L=0;L<o.length;L++)o[L].name||lr(15),A=eo(A,o[L].name);return I!=null&&I.namespace&&(A=eo(A,I.namespace)),I!=null&&I.prefix&&(A=eo(A,"p")),_.hash=A!==nu?A.toString():"",_}const ax=new Ys,iu=ix(),zh=zt.createContext({shouldForwardProp:void 0,styleSheet:ax,stylis:iu,stylisPlugins:void 0});zh.Consumer;function Fh(){return zt.useContext(zh)}const Vs=zt.createContext(void 0);Vs.Consumer;function Ca(t){const o=zt.useContext(Vs),a=zt.useMemo(()=>(function(l,d){if(!l)throw lr(14);if(Vo(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw lr(8);return d?Object.assign(Object.assign({},d),l):l})(t.theme,o),[t.theme,o]);return t.children?zt.createElement(Vs.Provider,{value:a},t.children):null}const Lc={};function lx(t,o){const a=typeof t!="string"?"sc":Eh(t);Lc[a]=(Lc[a]||0)+1;const l=a+"-"+Nu(Ha+a+Lc[a]);return o?o+"-"+l:l}function cx(t,o,a){const l=_u(t),d=t,p=!ru(t),{attrs:m=Eu,componentId:y=lx(o.displayName,o.parentComponentId),displayName:g=Ag(t)}=o,_=o.displayName&&o.componentId?Eh(o.displayName)+"-"+o.componentId:o.componentId||y,I=l&&d.attrs?d.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:A}=o;if(l&&d.shouldForwardProp){const Y=d.shouldForwardProp;if(o.shouldForwardProp){const Z=o.shouldForwardProp;A=(ee,z)=>Y(ee,z)&&Z(ee,z)}else A=Y}const L=new ox(a,_,l?d.componentStyle:void 0);function O(Y,Z){return(function(ee,z,X){const{attrs:Ee,componentStyle:ve,defaultProps:Ie,foldedComponentIds:K,styledComponentId:Q,target:Pe}=ee,oe=zt.useContext(Vs),ye=Fh(),te=ee.shouldForwardProp||ye.shouldForwardProp,ie=Ch(z,oe,Ie)||Ho,[de,Oe]=(function(x,$,ue){const H=Object.assign(Object.assign({},$),{className:void 0,theme:ue});let he=null;const be=x.length>1;for(let ke=0;ke<x.length;ke++){const q=x[ke],we=Vo(q)?q(be?Object.assign({},H):H):q;for(const Te in we)Te==="className"?H.className=Ls(H.className,we[Te]):Te==="style"?H.style=Object.assign(Object.assign({},H.style),we[Te]):we[Te]===void 0?Te in H&&(H[Te]!==void 0&&(he||(he=[])).push(Te),H[Te]=void 0):H[Te]=we[Te]}return"className"in $&&typeof $.className=="string"&&(H.className=Ls(H.className,$.className)),[H,he]})(Ee,z,ie),Ce=ve.generateAndInjectStyles(de,ye.styleSheet,ye.stylis),ae=de.as||Pe,k=ru(ae),R=(function(x,$,ue,H,he,be){const ke={};for(const q in x)q[0]==="$"||q==="as"||q==="theme"&&x.theme===ue||(q==="forwardedAs"?x.forwardedAs!==void 0&&(ke.as=x.forwardedAs):x[q]===void 0?q==="className"||he||be!==null&&be.indexOf(q)!==-1||H&&!H(q,$)||(ke[q]=void 0):H&&!H(q,$)||(ke[q]=x[q]));return ke})(de,ae,ie,te,k,Oe);let T=Ls(K,Q);return Ce&&(T+=" "+Ce),de.className&&(T+=" "+de.className),R[k&&ae.includes("-")?"class":"className"]=T,X&&(R.ref=X),C.createElement(ae,R)})(J,Y,Z)}O.displayName=g;let J=zt.forwardRef(O);return J.attrs=I,J.componentStyle=L,J.displayName=g,J.shouldForwardProp=A,J.foldedComponentIds=l?Ls(d.foldedComponentIds,d.styledComponentId):"",J.styledComponentId=_,J.target=l?d.target:t,Object.defineProperty(J,"defaultProps",{get(){return this._foldedDefaultProps},set(Y){this._foldedDefaultProps=l?(function(Z,...ee){for(const z of ee)ou(Z,z,!0);return Z})({},d.defaultProps,Y):Y}}),Iu(J,()=>`.${J.styledComponentId}`),p&&Ih(J,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),J}var ux=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function $p(t,o){const a=[t[0]];for(let l=0,d=o.length;l<d;l+=1)a.push(o[l],t[l+1]);return a}const Tp=t=>(Th.add(t),t);function $u(t,...o){if(Vo(t)||Us(t))return Tp(Mr($p(Eu,[t,...o])));const a=t;return o.length===0&&a.length===1&&typeof a[0]=="string"?Mr(a):Tp(Mr($p(a,o)))}function au(t,o,a=Ho){if(!o)throw lr(1,o);const l=(d,...p)=>t(o,a,$u(d,...p));return l.attrs=d=>au(t,o,Object.assign(Object.assign({},a),{attrs:Array.prototype.concat(a.attrs,d).filter(Boolean)})),l.withConfig=d=>au(t,o,Object.assign(Object.assign({},a),d)),l}const Dh=t=>au(cx,t),E=Dh;ux.forEach(t=>{E[t]=Dh(t)});class dx{constructor(o,a){this.instanceRules=new Map,this.rules=o,this.componentId=a,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(Vo(p)&&!_u(p))return!1}return!0})(o),Ys.registerId(this.componentId)}removeStyles(o,a){this.instanceRules.delete(o),this.rebuildGroup(a)}renderStyles(o,a,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,a,l,d);else{const y=this.computeRules(o,a,l,d);l.insertRules(p,y.name,y.rules)}return}const m=this.instanceRules.get(o);if(this.computeRules(o,a,l,d),!l.server&&m){const y=m.rules,g=this.instanceRules.get(o).rules;if(y.length===g.length){let _=!0;for(let I=0;I<y.length;I++)if(y[I]!==g[I]){_=!1;break}if(_)return}}this.rebuildGroup(l)}computeRules(o,a,l,d){const p=Oa(Mr(this.rules,a,l,d)),m={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,m),m}rebuildGroup(o){const a=this.componentId;o.clearRules(a);for(const l of this.instanceRules.values())o.insertRules(a,l.name,l.rules)}}function fx(t,...o){const a=$u(t,...o),l=`sc-global-${Nu(JSON.stringify(a))}`,d=new dx(a,l),p=y=>{const g=Fh(),_=zt.useContext(Vs);let I;{const A=zt.useRef(null);A.current===null&&(A.current=g.styleSheet.allocateGSInstance(l)),I=A.current}g.styleSheet.server&&m(I,y,g.styleSheet,_,g.stylis);{const A=d.isStatic?[I,g.styleSheet,d]:[I,y,g.styleSheet,_,g.stylis,d],L=zt.useRef(d);zt.useLayoutEffect(()=>{g.styleSheet.server||(L.current!==d&&(g.styleSheet.clearRules(l),L.current=d),m(I,y,g.styleSheet,_,g.stylis))},A),zt.useLayoutEffect(()=>()=>{g.styleSheet.server||d.removeStyles(I,g.styleSheet)},[I,g.styleSheet,d])}return g.styleSheet.server&&d.instanceRules.delete(I),null};function m(y,g,_,I,A){if(d.isStatic)d.renderStyles(y,Eg,_,A);else{const L=Object.assign(Object.assign({},g),{theme:Ch(g,I,p.defaultProps)});d.renderStyles(y,L,_,A)}}return zt.memo(p)}var Bh;class px{constructor(o,a){this[Bh]=!0,this.inject=(l,d=iu)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const m=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,m)}},this.name=o,this.id=kh+o,this.rules=a,Rs(this.id),Iu(this,()=>{throw lr(12,String(this.name))})}getName(o=iu){return o.hash?this.name+ju(+o.hash>>>0):this.name}}function qs(t,...o){const a=Oa($u(t,...o)),l=Nu(a);return new px(l,a)}Bh=Ah;const le={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},hx={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Tu(t,o="2.3.0"){if(!t||typeof t!="string")return!1;const a=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=a(t),d=a(o);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}function ge(t){if(!t||typeof t!="string")return t||"";if(!t.includes("Ã")&&!t.includes("Â"))return t;try{const o=new Uint8Array(t.length);for(let l=0;l<t.length;l++)o[l]=t.charCodeAt(l)&255;const a=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!a.includes("�"))return a}catch{}return t.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Ea=fx`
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
`,Yn=Object.create(null);Yn.open="0";Yn.close="1";Yn.ping="2";Yn.pong="3";Yn.message="4";Yn.upgrade="5";Yn.noop="6";const ja=Object.create(null);Object.keys(Yn).forEach(t=>{ja[Yn[t]]=t});const lu={type:"error",data:"parser error"},Hh=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Uh=typeof ArrayBuffer=="function",Vh=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,Au=({type:t,data:o},a,l)=>Hh&&o instanceof Blob?a?l(o):Ap(o,l):Uh&&(o instanceof ArrayBuffer||Vh(o))?a?l(o):Ap(new Blob([o]),l):l(Yn[t]+(o||"")),Ap=(t,o)=>{const a=new FileReader;return a.onload=function(){const l=a.result.split(",")[1];o("b"+(l||""))},a.readAsDataURL(t)};function Rp(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let Pc;function mx(t,o){if(Hh&&t.data instanceof Blob)return t.data.arrayBuffer().then(Rp).then(o);if(Uh&&(t.data instanceof ArrayBuffer||Vh(t.data)))return o(Rp(t.data));Au(t,!1,a=>{Pc||(Pc=new TextEncoder),o(Pc.encode(a))})}const Lp="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ps=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<Lp.length;t++)Ps[Lp.charCodeAt(t)]=t;const gx=t=>{let o=t.length*.75,a=t.length,l,d=0,p,m,y,g;t[t.length-1]==="="&&(o--,t[t.length-2]==="="&&o--);const _=new ArrayBuffer(o),I=new Uint8Array(_);for(l=0;l<a;l+=4)p=Ps[t.charCodeAt(l)],m=Ps[t.charCodeAt(l+1)],y=Ps[t.charCodeAt(l+2)],g=Ps[t.charCodeAt(l+3)],I[d++]=p<<2|m>>4,I[d++]=(m&15)<<4|y>>2,I[d++]=(y&3)<<6|g&63;return _},xx=typeof ArrayBuffer=="function",Ru=(t,o)=>{if(typeof t!="string")return{type:"message",data:Wh(t,o)};const a=t.charAt(0);return a==="b"?{type:"message",data:yx(t.substring(1),o)}:ja[a]?t.length>1?{type:ja[a],data:t.substring(1)}:{type:ja[a]}:lu},yx=(t,o)=>{if(xx){const a=gx(t);return Wh(a,o)}else return{base64:!0,data:t}},Wh=(t,o)=>{switch(o){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},Gh="",vx=(t,o)=>{const a=t.length,l=new Array(a);let d=0;t.forEach((p,m)=>{Au(p,!1,y=>{l[m]=y,++d===a&&o(l.join(Gh))})})},bx=(t,o)=>{const a=t.split(Gh),l=[];for(let d=0;d<a.length;d++){const p=Ru(a[d],o);if(l.push(p),p.type==="error")break}return l};function wx(){return new TransformStream({transform(t,o){mx(t,a=>{const l=a.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}t.data&&typeof t.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(a)})}})}let Oc;function ta(t){return t.reduce((o,a)=>o+a.length,0)}function na(t,o){if(t[0].length===o)return t.shift();const a=new Uint8Array(o);let l=0;for(let d=0;d<o;d++)a[d]=t[0][l++],l===t[0].length&&(t.shift(),l=0);return t.length&&l<t[0].length&&(t[0]=t[0].slice(l)),a}function Sx(t,o){Oc||(Oc=new TextDecoder);const a=[];let l=0,d=-1,p=!1;return new TransformStream({transform(m,y){for(a.push(m);;){if(l===0){if(ta(a)<1)break;const g=na(a,1);p=(g[0]&128)===128,d=g[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(ta(a)<2)break;const g=na(a,2);d=new DataView(g.buffer,g.byteOffset,g.length).getUint16(0),l=3}else if(l===2){if(ta(a)<8)break;const g=na(a,8),_=new DataView(g.buffer,g.byteOffset,g.length),I=_.getUint32(0);if(I>Math.pow(2,21)-1){y.enqueue(lu);break}d=I*Math.pow(2,32)+_.getUint32(4),l=3}else{if(ta(a)<d)break;const g=na(a,d);y.enqueue(Ru(p?g:Oc.decode(g),o)),l=0}if(d===0||d>t){y.enqueue(lu);break}}}})}const Yh=4;function kt(t){if(t)return kx(t)}function kx(t){for(var o in kt.prototype)t[o]=kt.prototype[o];return t}kt.prototype.on=kt.prototype.addEventListener=function(t,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(o),this};kt.prototype.once=function(t,o){function a(){this.off(t,a),o.apply(this,arguments)}return a.fn=o,this.on(t,a),this};kt.prototype.off=kt.prototype.removeListener=kt.prototype.removeAllListeners=kt.prototype.removeEventListener=function(t,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var a=this._callbacks["$"+t];if(!a)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var l,d=0;d<a.length;d++)if(l=a[d],l===o||l.fn===o){a.splice(d,1);break}return a.length===0&&delete this._callbacks["$"+t],this};kt.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),a=this._callbacks["$"+t],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(a){a=a.slice(0);for(var l=0,d=a.length;l<d;++l)a[l].apply(this,o)}return this};kt.prototype.emitReserved=kt.prototype.emit;kt.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};kt.prototype.hasListeners=function(t){return!!this.listeners(t).length};const Ua=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,a)=>a(o,0),wn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Cx="arraybuffer";function qh(t,...o){return o.reduce((a,l)=>(t.hasOwnProperty(l)&&(a[l]=t[l]),a),{})}const Ex=wn.setTimeout,jx=wn.clearTimeout;function Va(t,o){o.useNativeTimers?(t.setTimeoutFn=Ex.bind(wn),t.clearTimeoutFn=jx.bind(wn)):(t.setTimeoutFn=wn.setTimeout.bind(wn),t.clearTimeoutFn=wn.clearTimeout.bind(wn))}const Nx=1.33;function _x(t){return typeof t=="string"?Ix(t):Math.ceil((t.byteLength||t.size)*Nx)}function Ix(t){let o=0,a=0;for(let l=0,d=t.length;l<d;l++)o=t.charCodeAt(l),o<128?a+=1:o<2048?a+=2:o<55296||o>=57344?a+=3:(l++,a+=4);return a}function Kh(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function $x(t){let o="";for(let a in t)t.hasOwnProperty(a)&&(o.length&&(o+="&"),o+=encodeURIComponent(a)+"="+encodeURIComponent(t[a]));return o}function Tx(t){let o={},a=t.split("&");for(let l=0,d=a.length;l<d;l++){let p=a[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class Ax extends Error{constructor(o,a,l){super(o),this.description=a,this.context=l,this.type="TransportError"}}class Lu extends kt{constructor(o){super(),this.writable=!1,Va(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,a,l){return super.emitReserved("error",new Ax(o,a,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const a=Ru(o,this.socket.binaryType);this.onPacket(a)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,a={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(a)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const a=$x(o);return a.length?"?"+a:""}}class Rx extends Lu{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const a=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||a()})),this.writable||(l++,this.once("drain",function(){--l||a()}))}else a()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const a=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};bx(o,this.socket.binaryType).forEach(a),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,vx(o,a=>{this.doWrite(a,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",a=this.query||{};return this.opts.timestampRequests!==!1&&(a[this.opts.timestampParam]=Kh()),!this.supportsBinary&&!a.sid&&(a.b64=1),this.createUri(o,a)}}let Qh=!1;try{Qh=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Lx=Qh;function Px(){}class Ox extends Rx{constructor(o){if(super(o),typeof location<"u"){const a=location.protocol==="https:";let l=location.port;l||(l=a?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,a){const l=this.request({method:"POST",data:o});l.on("success",a),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(a,l)=>{this.onError("xhr poll error",a,l)}),this.pollXhr=o}}class Gn extends kt{constructor(o,a,l){super(),this.createRequest=o,Va(this,l),this._opts=l,this._method=l.method||"GET",this._uri=a,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const a=qh(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");a.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(a);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Gn.requestsCount++,Gn.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Px,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Gn.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Gn.requestsCount=0;Gn.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Pp);else if(typeof addEventListener=="function"){const t="onpagehide"in wn?"pagehide":"unload";addEventListener(t,Pp,!1)}}function Pp(){for(let t in Gn.requests)Gn.requests.hasOwnProperty(t)&&Gn.requests[t].abort()}const Mx=(function(){const t=Xh({xdomain:!1});return t&&t.responseType!==null})();class zx extends Ox{constructor(o){super(o);const a=o&&o.forceBase64;this.supportsBinary=Mx&&!a}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Gn(Xh,this.uri(),o)}}function Xh(t){const o=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Lx))return new XMLHttpRequest}catch{}if(!o)try{return new wn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Jh=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Fx extends Lu{get name(){return"websocket"}doOpen(){const o=this.uri(),a=this.opts.protocols,l=Jh?{}:qh(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,a,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const l=o[a],d=a===o.length-1;Au(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&Ua(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",a=this.query||{};return this.opts.timestampRequests&&(a[this.opts.timestampParam]=Kh()),this.supportsBinary||(a.b64=1),this.createUri(o,a)}}const Mc=wn.WebSocket||wn.MozWebSocket;class Dx extends Fx{createSocket(o,a,l){return Jh?new Mc(o,a,l):a?new Mc(o,a):new Mc(o)}doWrite(o,a){this.ws.send(a)}}class Bx extends Lu{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const a=Sx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(a).getReader(),d=wx();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:y,value:g})=>{y||(this.onPacket(g),p())}).catch(y=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const l=o[a],d=a===o.length-1;this._writer.write(l).then(()=>{d&&Ua(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Hx={websocket:Dx,webtransport:Bx,polling:zx},Ux=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Vx=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function cu(t){if(t.length>8e3)throw"URI too long";const o=t,a=t.indexOf("["),l=t.indexOf("]");a!=-1&&l!=-1&&(t=t.substring(0,a)+t.substring(a,l).replace(/:/g,";")+t.substring(l,t.length));let d=Ux.exec(t||""),p={},m=14;for(;m--;)p[Vx[m]]=d[m]||"";return a!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Wx(p,p.path),p.queryKey=Gx(p,p.query),p}function Wx(t,o){const a=/\/{2,9}/g,l=o.replace(a,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Gx(t,o){const a={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(a[d]=p)}),a}const uu=typeof addEventListener=="function"&&typeof removeEventListener=="function",Na=[];uu&&addEventListener("offline",()=>{Na.forEach(t=>t())},!1);let Zh=class Po extends kt{constructor(o,a={}){var l,d;if(super(),this.binaryType=Cx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(a=o,o=null),o){const p=cu(o);a.hostname=p.host,a.secure=p.protocol==="https"||p.protocol==="wss",a.port=p.port,p.query&&(a.query=p.query)}else a.host&&(a.hostname=cu(a.host).host);if(Va(this,a),this.secure=a.secure!=null?a.secure:typeof location<"u"&&location.protocol==="https:",a.hostname&&!a.port&&(a.port=this.secure?"443":"80"),this.hostname=a.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=a.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),a.transportImplementations&&a.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");a.transportImplementations||!((l=a.transports)===null||l===void 0)&&l.length&&typeof a.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=a.transportImplementations)!==null&&d!==void 0?d:a.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=a.transports?[...a.transports]:["polling","websocket","webtransport"],this._transportsByName=Hx),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},a),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Tx(this.opts.query)),uu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Na.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const a=Object.assign({},this.opts.query);a.EIO=Yh,a.transport=o,this.id&&(a.sid=this.id);const l=Object.assign({},this.opts,{query:a,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&Po.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const a=this.createTransport(o);a.open(),this.setTransport(a)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",a=>this._onClose("transport close",a))}_probe(o){let a=this.createTransport(o),l=!1;Po.priorWebsocketSuccess=!1;const d=()=>{l||(a.send([{type:"ping",data:"probe"}]),a.once("packet",A=>{if(!l)if(A.type==="pong"&&A.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",a),!a)return;Po.priorWebsocketSuccess=a.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(I(),this.setTransport(a),a.send([{type:"upgrade"}]),this.emitReserved("upgrade",a),a=null,this.upgrading=!1,this.flush())})}else{const L=new Error("probe error");L.transport=a.name,this.emitReserved("upgradeError",L)}}))};function p(){l||(l=!0,I(),a.close(),a=null)}const m=A=>{const L=new Error("probe error: "+A);L.transport=a.name,p(),this.emitReserved("upgradeError",L)};function y(){m("transport closed")}function g(){m("socket closed")}function _(A){a&&A.name!==a.name&&p()}const I=()=>{a.removeListener("open",d),a.removeListener("error",m),a.removeListener("close",y),this.off("close",g),this.off("upgrading",_)};a.once("open",d),a.once("error",m),a.once("close",y),this.once("close",g),this.once("upgrading",_),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||a.open()},200):a.open()}onOpen(){if(this.readyState="open",Po.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const a=new Error("server error");a.code=o.data,this._onError(a);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let a=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(a+=_x(d)),l>0&&a>this._maxPayload)return this.writeBuffer.slice(0,l);a+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Ua(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,a,l){return this._sendPacket("message",o,a,l),this}send(o,a,l){return this._sendPacket("message",o,a,l),this}_sendPacket(o,a,l,d){if(typeof a=="function"&&(d=a,a=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:a,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},a=()=>{this.off("upgrade",a),this.off("upgradeError",a),o()},l=()=>{this.once("upgrade",a),this.once("upgradeError",a)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(Po.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,a){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),uu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Na.indexOf(this._offlineEventListener);l!==-1&&Na.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,a),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const a=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&a.push(o[l]);return a}};Zh.protocol=Yh;function Yx(t,o="",a){let l=t;a=a||typeof location<"u"&&location,t==null&&(t=a.protocol+"//"+a.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=a.protocol+t:t=a.host+t),/^(https?|wss?):\/\//.test(t)||(typeof a<"u"?t=a.protocol+"//"+t:t="https://"+t),l=cu(t)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(a&&a.port===l.port?"":":"+l.port),l}const qx=typeof ArrayBuffer=="function",Kx=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,em=Object.prototype.toString,Qx=typeof Blob=="function"||typeof Blob<"u"&&em.call(Blob)==="[object BlobConstructor]",Xx=typeof File=="function"||typeof File<"u"&&em.call(File)==="[object FileConstructor]";function Pu(t){return qx&&(t instanceof ArrayBuffer||Kx(t))||Qx&&t instanceof Blob||Xx&&t instanceof File}function _a(t,o){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let a=0,l=t.length;a<l;a++)if(_a(t[a]))return!0;return!1}if(Pu(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&arguments.length===1)return _a(t.toJSON(),!0);for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&_a(t[a]))return!0;return!1}function Jx(t){const o=[],a=t.data,l=t;return l.data=Ia(a,o),l.attachments=o.length,{packet:l,buffers:o}}function Ia(t,o,a){if(!t)return t;if(Pu(t)){const l={_placeholder:!0,num:o.length};return o.push(t),l}else if(Array.isArray(t)){const l=new Array(t.length);for(let d=0;d<t.length;d++)l[d]=Ia(t[d],o);return l}else if(typeof t=="object"&&!(t instanceof Date)){if(t.toJSON&&typeof t.toJSON=="function"&&!a)return Ia(t.toJSON(),o,!0);const l={};for(const d in t)Object.prototype.hasOwnProperty.call(t,d)&&(l[d]=Ia(t[d],o));return l}return t}function Zx(t,o){return t.data=du(t.data,o),delete t.attachments,t}function du(t,o){if(!t)return t;if(t&&t._placeholder===!0){if(typeof t.num=="number"&&t.num>=0&&t.num<o.length)return o[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let a=0;a<t.length;a++)t[a]=du(t[a],o);else if(typeof t=="object")for(const a in t)Object.prototype.hasOwnProperty.call(t,a)&&(t[a]=du(t[a],o));return t}const ey=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var ze;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})(ze||(ze={}));class ty{constructor(o){this.replacer=o}encode(o){return(o.type===ze.EVENT||o.type===ze.ACK)&&_a(o)?this.encodeAsBinary({type:o.type===ze.EVENT?ze.BINARY_EVENT:ze.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let a=""+o.type;return(o.type===ze.BINARY_EVENT||o.type===ze.BINARY_ACK)&&(a+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(a+=o.nsp+","),o.id!=null&&(a+=o.id),o.data!=null&&(a+=JSON.stringify(o.data,this.replacer)),a}encodeAsBinary(o){const a=Jx(o),l=this.encodeAsString(a.packet),d=a.buffers;return d.unshift(l),d}}class Ou extends kt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let a;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");a=this.decodeString(o);const l=a.type===ze.BINARY_EVENT;l||a.type===ze.BINARY_ACK?(a.type=l?ze.EVENT:ze.ACK,this.reconstructor=new ny(a)):super.emitReserved("decoded",a)}else if(Pu(o)||o.base64)if(this.reconstructor)a=this.reconstructor.takeBinaryData(o),a&&(this.reconstructor=null,super.emitReserved("decoded",a));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let a=0;const l={type:Number(o.charAt(0))};if(ze[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===ze.BINARY_EVENT||l.type===ze.BINARY_ACK){const p=a+1;for(;o.charAt(++a)!=="-"&&a!=o.length;);const m=o.substring(p,a);if(m!=Number(m)||o.charAt(a)!=="-")throw new Error("Illegal attachments");const y=Number(m);if(!ry(y)||y<1)throw new Error("Illegal attachments");if(y>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=y}if(o.charAt(a+1)==="/"){const p=a+1;for(;++a&&!(o.charAt(a)===","||a===o.length););l.nsp=o.substring(p,a)}else l.nsp="/";const d=o.charAt(a+1);if(d!==""&&Number(d)==d){const p=a+1;for(;++a;){const m=o.charAt(a);if(m==null||Number(m)!=m){--a;break}if(a===o.length)break}l.id=Number(o.substring(p,a+1))}if(o.charAt(++a)){const p=this.tryParse(o.substr(a));if(Ou.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,a){switch(o){case ze.CONNECT:return Op(a);case ze.DISCONNECT:return a===void 0;case ze.CONNECT_ERROR:return typeof a=="string"||Op(a);case ze.EVENT:case ze.BINARY_EVENT:return Array.isArray(a)&&(typeof a[0]=="number"||typeof a[0]=="string"&&ey.indexOf(a[0])===-1);case ze.ACK:case ze.BINARY_ACK:return Array.isArray(a)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class ny{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const a=Zx(this.reconPack,this.buffers);return this.finishedReconstruction(),a}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const ry=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function Op(t){return Object.prototype.toString.call(t)==="[object Object]"}const oy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Ou,Encoder:ty,get PacketType(){return ze}},Symbol.toStringTag,{value:"Module"}));function Rn(t,o,a){return t.on(o,a),function(){t.off(o,a)}}const sy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class tm extends kt{constructor(o,a,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=a,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Rn(o,"open",this.onopen.bind(this)),Rn(o,"packet",this.onpacket.bind(this)),Rn(o,"error",this.onerror.bind(this)),Rn(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...a){var l,d,p;if(sy.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(a.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(a),this;const m={type:ze.EVENT,data:a};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof a[a.length-1]=="function"){const I=this.ids++,A=a.pop();this._registerAckCallback(I,A),m.id=I}const y=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,g=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!y||(g?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(o,a){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[o]=a;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let y=0;y<this.sendBuffer.length;y++)this.sendBuffer[y].id===o&&this.sendBuffer.splice(y,1);a.call(this,new Error("operation has timed out"))},d),m=(...y)=>{this.io.clearTimeoutFn(p),a.apply(this,y)};m.withError=!0,this.acks[o]=m}emitWithAck(o,...a){return new Promise((l,d)=>{const p=(m,y)=>m?d(m):l(y);p.withError=!0,a.push(p),this.emit(o,...a)})}_addToQueue(o){let a;typeof o[o.length-1]=="function"&&(a=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),a&&a(d)):(this._queue.shift(),a&&a(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const a=this._queue[0];a.pending&&!o||(a.pending=!0,a.tryCount++,this.flags=a.flags,this.emit.apply(this,a.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:ze.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,a){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,a),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case ze.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case ze.EVENT:case ze.BINARY_EVENT:this.onevent(o);break;case ze.ACK:case ze.BINARY_ACK:this.onack(o);break;case ze.DISCONNECT:this.ondisconnect();break;case ze.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const a=o.data||[];o.id!=null&&a.push(this.ack(o.id)),this.connected?this.emitEvent(a):this.receiveBuffer.push(Object.freeze(a))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const a=this._anyListeners.slice();for(const l of a)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const a=this;let l=!1;return function(...d){l||(l=!0,a.packet({type:ze.ACK,id:o,data:d}))}}onack(o){const a=this.acks[o.id];typeof a=="function"&&(delete this.acks[o.id],a.withError&&o.data.unshift(null),a.apply(this,o.data))}onconnect(o,a){this.id=o,this.recovered=a&&this._pid===a,this._pid=a,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:ze.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const a=this._anyListeners;for(let l=0;l<a.length;l++)if(o===a[l])return a.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const a=this._anyOutgoingListeners;for(let l=0;l<a.length;l++)if(o===a[l])return a.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const a=this._anyOutgoingListeners.slice();for(const l of a)l.apply(this,o.data)}}}function Wo(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}Wo.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),a=Math.floor(o*this.jitter*t);t=(Math.floor(o*10)&1)==0?t-a:t+a}return Math.min(t,this.max)|0};Wo.prototype.reset=function(){this.attempts=0};Wo.prototype.setMin=function(t){this.ms=t};Wo.prototype.setMax=function(t){this.max=t};Wo.prototype.setJitter=function(t){this.jitter=t};class fu extends kt{constructor(o,a){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(a=o,o=void 0),a=a||{},a.path=a.path||"/socket.io",this.opts=a,Va(this,a),this.reconnection(a.reconnection!==!1),this.reconnectionAttempts(a.reconnectionAttempts||1/0),this.reconnectionDelay(a.reconnectionDelay||1e3),this.reconnectionDelayMax(a.reconnectionDelayMax||5e3),this.randomizationFactor((l=a.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Wo({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(a.timeout==null?2e4:a.timeout),this._readyState="closed",this.uri=o;const d=a.parser||oy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=a.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var a;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(a=this.backoff)===null||a===void 0||a.setMin(o),this)}randomizationFactor(o){var a;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(a=this.backoff)===null||a===void 0||a.setJitter(o),this)}reconnectionDelayMax(o){var a;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(a=this.backoff)===null||a===void 0||a.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Zh(this.uri,this.opts);const a=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=Rn(a,"open",function(){l.onopen(),o&&o()}),p=y=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",y),o?o(y):this.maybeReconnectOnOpen()},m=Rn(a,"error",p);if(this._timeout!==!1){const y=this._timeout,g=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),a.close()},y);this.opts.autoUnref&&g.unref(),this.subs.push(()=>{this.clearTimeoutFn(g)})}return this.subs.push(d),this.subs.push(m),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Rn(o,"ping",this.onping.bind(this)),Rn(o,"data",this.ondata.bind(this)),Rn(o,"error",this.onerror.bind(this)),Rn(o,"close",this.onclose.bind(this)),Rn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(a){this.onclose("parse error",a)}}ondecoded(o){Ua(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,a){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new tm(this,o,a),this.nsps[o]=l),l}_destroy(o){const a=Object.keys(this.nsps);for(const l of a)if(this.nsps[l].active)return;this._close()}_packet(o){const a=this.encoder.encode(o);for(let l=0;l<a.length;l++)this.engine.write(a[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,a){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,a),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const a=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},a);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const Ns={};function $a(t,o){typeof t=="object"&&(o=t,t=void 0),o=o||{};const a=Yx(t,o.path||"/socket.io"),l=a.source,d=a.id,p=a.path,m=Ns[d]&&p in Ns[d].nsps,y=o.forceNew||o["force new connection"]||o.multiplex===!1||m;let g;return y?g=new fu(l,o):(Ns[d]||(Ns[d]=new fu(l,o)),g=Ns[d]),a.query&&!o.query&&(o.query=a.queryKey),g.socket(a.path,o)}Object.assign($a,{Manager:fu,Socket:tm,io:$a,connect:$a});const nm="";async function Ue(t,{method:o="GET",token:a,body:l,headers:d={}}={}){const p=await fetch(`${nm}${t}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...a?{Authorization:`Bearer ${a}`}:{},...d},body:l?JSON.stringify(l):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const y=new Error(m.error||`Falha na requisição (${p.status})`);throw y.status=p.status,y}return m}const Ze={login(t,o){return Ue("/api/auth/login",{method:"POST",body:{email:t,password:o}})},getMe(t){return Ue("/api/auth/me",{token:t})},logout(t){return t?Ue("/api/auth/logout",{method:"POST",token:t}).catch(()=>{}):Promise.resolve()},changePassword(t,{currentPassword:o,newPassword:a}){return Ue("/api/auth/change-password",{method:"POST",token:t,body:{current_password:o,new_password:a}})},getUsers(t){return Ue("/api/users",{token:t})},createUser(t,{name:o,email:a,password:l,role:d}){return Ue("/api/users",{method:"POST",token:t,body:{name:o,email:a,password:l,role:d}})},updateUser(t,o,a){return Ue(`/api/users/${o}`,{method:"PUT",token:t,body:a})},deleteUser(t,o){return Ue(`/api/users/${o}`,{method:"DELETE",token:t})},getAuditLogs(t){return Ue("/api/audit-logs",{token:t})},getInventoryChanges(t,{machineId:o,limit:a=120}={}){const l=new URLSearchParams;o&&l.set("machine_id",o),a&&l.set("limit",a);const d=l.toString();return Ue(`/api/inventory/changes${d?`?${d}`:""}`,{token:t})},async downloadAgentInstaller(t){const o=await fetch(`${nm}/api/agent/download`,{method:"GET",headers:t?{Authorization:`Bearer ${t}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw m.status=o.status,m}const a=await o.blob(),l=window.URL.createObjectURL(a),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(t,o,a=!0,l=""){return Ue(`/api/machines/${o}/revoke`,{method:"POST",token:t,body:{revoked:a,reason:l}})},getUnits(t){return Ue("/api/units",{token:t})},createUnit(t,o){return Ue("/api/units",{method:"POST",token:t,body:o})},updateUnit(t,o,a){return Ue(`/api/units/${o}`,{method:"PUT",token:t,body:a})},deleteUnit(t,o,a={}){const l=new URLSearchParams;a.target_unit_id&&l.set("target_unit_id",a.target_unit_id),a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return Ue(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},createSector(t,o,a){return Ue(`/api/units/${o}/sectors`,{method:"POST",token:t,body:a})},updateSector(t,o,a){return Ue(`/api/sectors/${o}`,{method:"PUT",token:t,body:a})},deleteSector(t,o,a={}){const l=new URLSearchParams;a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return Ue(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},getMachines(t,{unitId:o,status:a}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),a&&l.set("status",a);const d=l.toString();return Ue(`/api/machines${d?`?${d}`:""}`,{token:t})},getMachineDiagnostics(t,o){return Ue(`/api/machines/${o}/diagnostics`,{token:t})},refreshMachineTelemetryNow(t,o){return Ue(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:t})},deleteMachine(t,o){return Ue(`/api/machines/${o}`,{method:"DELETE",token:t})},getAgentVersionInfo(){return Ue("/api/agent/version")},updateMachineAgent(t,o){return Ue(`/api/machines/${o}/update-agent`,{method:"POST",token:t})},updateAllAgents(t){return Ue("/api/agent/update-all",{method:"POST",token:t})},getMachineMessages(t,o){return Ue(`/api/machines/${o}/messages`,{token:t})},sendMachineMessage(t,o,a){return Ue(`/api/machines/${o}/messages`,{method:"POST",token:t,body:{message:a}})},updateMachineLocation(t,o,{unitId:a,sectorId:l}){return Ue(`/api/machines/${o}/location`,{method:"POST",token:t,body:{unit_id:a,sector_id:l}})},getTaskCatalog(t){return Ue("/api/catalog/tasks",{token:t})},getApprovedPrinters(t,o,a){const l=new URLSearchParams;o&&l.set("unit_id",o),a&&l.set("machine_id",a);const d=l.toString()?`?${l.toString()}`:"";return Ue(`/api/printers${d}`,{token:t})},dispatchAuthorizedTask(t,{machineId:o,taskCode:a,parameters:l,reason:d}){return Ue("/api/command",{method:"POST",token:t,body:{machine_id:o,task_code:a,parameters:l,reason:d}})},getAlerts(t){return Ue("/api/alerts",{token:t})},simulateAgentHeartbeat({agentUuid:t,agentToken:o,inventory:a,metrics:l}){return Ue("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":t,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:a,metrics:l}})}};function iy(t,o={}){const l=$a("/dashboard",{auth:{token:t},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}const ir=480,Rr=300,To=3,ay=30,Mp=15,ly=ir/2,cy=62,Ds=12,Zr=9,ra=2.2,Le={floorA:"#F2E4CC",floorB:"#E7D5B6",floorEdge:"#C9AE86",wallSouth:"#F0DFC4",wallEast:"#DCC7A6",wallCap:"#9C6B4A",rug:"#7FB069",rugBorder:"#F2C14E",woodTop:"#C98A4B",woodSouth:"#A96C33",deskTop:"#E0A458",deskSouth:"#BE8038",metal:"#B7C4CE",metalDark:"#7C8B96",plastic:"#F4F8FB",plasticDark:"#CBD6DE",paper:"#FFFDF7",plant:"#3E9B4F",plantDark:"#2C7A3B",pot:"#C4693F",glass:"#BFE6F5",glassFrame:"#6E8A96",ink:"#1F2933",inkSoft:"#52606D"},Wn={NORMAL:"#12B76A",WARNING:"#F79009",CRITICAL:"#F04438",OFFLINE:"#98A2B3"},uy={NORMAL:"ONLINE",WARNING:"ATENÇÃO",CRITICAL:"CRÍTICO",OFFLINE:"OFFLINE"};function Bs(t,o){const a=parseInt(t.slice(1),16),l=Math.max(0,Math.min(255,Math.round((a>>16&255)*o))),d=Math.max(0,Math.min(255,Math.round((a>>8&255)*o))),p=Math.max(0,Math.min(255,Math.round((a&255)*o)));return`#${(l<<16|d<<8|p).toString(16).padStart(6,"0")}`}function Qe(t,o,a=0){return{sx:ly+(t-o)*(ay/2),sy:cy+(t+o)*(Mp/2)-a*Mp}}function zo(t,o,a){t.fillStyle=a,t.beginPath(),t.moveTo(Math.round(o[0].sx),Math.round(o[0].sy));for(let l=1;l<o.length;l+=1)t.lineTo(Math.round(o[l].sx),Math.round(o[l].sy));t.closePath(),t.fill()}function dy(t,o,a,l,d){const p=Qe(o,a,l),m=Qe(o+1,a,l),y=Qe(o+1,a+1,l),g=Qe(o,a+1,l);zo(t,[p,m,y,g],d)}function Kt(t,o,a,l,d,p,m,y){const g=Bs(y,1),_=Bs(y,.82),I=Bs(y,.68);zo(t,[Qe(o,a+p,l+m),Qe(o+d,a+p,l+m),Qe(o+d,a+p,l),Qe(o,a+p,l)],_),zo(t,[Qe(o+d,a,l+m),Qe(o+d,a+p,l+m),Qe(o+d,a+p,l),Qe(o+d,a,l)],I),zo(t,[Qe(o,a,l+m),Qe(o+d,a,l+m),Qe(o+d,a+p,l+m),Qe(o,a+p,l+m)],g)}function wt(t,o,a,l,d,p,m){zo(t,[Qe(o,a,l),Qe(o+d,a,l),Qe(o+d,a+p,l),Qe(o,a+p,l)],m)}function fy(t){for(let o=0;o<Ds;o+=1)for(let a=0;a<Zr;a+=1){const l=(o+a)%2===0;dy(t,o,a,0,l?Le.floorA:Le.floorB)}zo(t,[Qe(0,Zr,0),Qe(Ds,Zr,0),Qe(Ds,Zr,-.12),Qe(0,Zr,-.12)],Le.floorEdge)}function py(t){Kt(t,-.3,-.3,0,Ds+.6,.3,ra,Le.wallSouth),Kt(t,-.3,0,0,.3,Zr,ra,Le.wallEast),wt(t,-.3,-.3,ra,Ds+.6,.3,Le.wallCap),wt(t,-.3,0,ra,.3,Zr,Le.wallCap);const o=4.2,a=.02;wt(t,o,a,1.05,2.6,.02,Le.glassFrame),wt(t,o+.12,a+.01,1.15,2.36,.02,Le.glass),wt(t,o+1.26,a+.01,1.15,.08,.02,Le.glassFrame),wt(t,.02,6,0,.02,1.5,Le.woodSouth),wt(t,.03,6.1,0,.02,1.3,Le.woodTop),wt(t,.04,7.2,.95,.02,.12,"#D9B44A")}function hy(t){wt(t,4.4,4.1,.015,3.4,2.2,Le.rugBorder),wt(t,4.55,4.25,.02,3.1,1.9,Le.rug)}function my(t){Kt(t,7.4,6,0,3.6,.9,1.05,Le.woodSouth),wt(t,7.35,5.95,1.05,3.7,1,Le.woodTop),wt(t,7.45,6.05,1.07,3.5,.8,"#E7D9C3")}function gy(t){Kt(t,2.1,2.5,0,2.4,1.2,.82,Le.deskSouth),wt(t,2.05,2.45,.82,2.5,1.3,Le.deskTop)}function xy(t){Kt(t,5,2.2,0,2.2,1.1,.82,Le.deskSouth),wt(t,4.95,2.15,.82,2.3,1.2,Le.deskTop)}function yy(t){Kt(t,2.7,4,0,.9,.9,.45,Le.metalDark),Kt(t,2.7,4.75,.45,.9,.18,.55,Le.metal)}function vy(t){Kt(t,9.4,1.9,0,1.5,1.2,.62,Le.metalDark),wt(t,9.35,1.85,.62,1.6,1.3,Le.metal),Kt(t,9.55,2.05,.62,1.15,.85,.55,Le.plasticDark),wt(t,9.6,2.1,1.17,1.05,.3,Le.plastic),wt(t,9.7,2.45,1.19,.85,.35,Le.paper)}function by(t){Kt(t,.55,.9,0,.55,.55,.4,Le.pot),Kt(t,.62,.97,.4,.4,.4,.45,Le.plantDark),Kt(t,.7,1.05,.85,.24,.24,.3,Le.plant)}const zc=[{x:2.95,y:2.85,label:"MESA 01",labelOffset:-2},{x:5.55,y:2.55,label:"MESA 02",labelOffset:-16},{x:8.15,y:6.25,label:"BALCÃO",labelOffset:-2}];function wy(t){return t?t.health_status==="OFFLINE"?t.last_seen_at?(Date.now()-new Date(t.last_seen_at).getTime())/1e3>=86400:!1:Number(t.idle_seconds||0)>=86400:!1}function Sy(t,o,a,l,d,p){const m=(a==null?void 0:a.health_status)||"OFFLINE",y=Wn[m]||Wn.OFFLINE;Kt(t,o.x,o.y,.82,.85,.3,.12,Le.metalDark),Kt(t,o.x+.34,o.y+.08,.94,.16,.12,.28,Le.metal),Kt(t,o.x-.02,o.y+.02,1.2,.9,.14,.62,Le.plasticDark),wt(t,o.x+.04,o.y+.03,1.78,.78,.12,y),wt(t,o.x+.1,o.y+.05,1.79,.3,.06,Bs(y,1.35)),wt(t,o.x+.05,o.y+.42,.84,.7,.28,Le.plasticDark);const g=Qe(o.x+.86,o.y+.1,1.86);if(t.fillStyle=p||m!=="NORMAL"?y:Bs(y,.6),t.fillRect(Math.round(g.sx)-1,Math.round(g.sy)-1,3,3),l||d){const _=Qe(o.x-.25,o.y-.25,.03),I=Qe(o.x+1.15,o.y-.25,.03),A=Qe(o.x+1.15,o.y+.85,.03),L=Qe(o.x-.25,o.y+.85,.03);t.strokeStyle=l?"#1F2937":"#52796B",t.lineWidth=l?1.4:1,t.beginPath(),t.moveTo(Math.round(_.sx),Math.round(_.sy)),t.lineTo(Math.round(I.sx),Math.round(I.sy)),t.lineTo(Math.round(A.sx),Math.round(A.sy)),t.lineTo(Math.round(L.sx),Math.round(L.sy)),t.closePath(),t.stroke()}}function ky(t,o,a,l,d=[]){const p=(a==null?void 0:a.health_status)||"OFFLINE",m=wy(a),y=Qe(o.x+.45,o.y+.2,2.15),g=(a==null?void 0:a.hostname)||"SEM AGENTE",_=m?`${g} !24h`:g;t.font='8px "Courier New", monospace';const I=Math.max(t.measureText(_).width+18,46),A=Math.round(y.sx-I/2);let L=Math.round(y.sy-13+(o.labelOffset||0));const O=Z=>d.some(ee=>A<ee.x+ee.w&&A+I>ee.x&&Z<ee.y+ee.h&&Z+12>ee.y);let J=0;for(;O(L)&&J<8;)L+=14,J+=1;const Y={x:A,y:L,w:I,h:12};return d.push(Y),t.fillStyle=l?"#1F2937":m?"#FEF2F2":"rgba(255,255,255,0.96)",t.fillRect(A,L,I,12),t.strokeStyle=l?"#1F2937":m?"#DC2626":"rgba(31,41,55,0.3)",t.lineWidth=1,t.strokeRect(A+.5,L+.5,I-1,11),t.fillStyle=m?"#DC2626":Wn[p]||Wn.OFFLINE,t.fillRect(A+4,L+4,4,4),t.fillStyle=l?"#FFFFFF":m?"#991B1B":Le.ink,t.textBaseline="middle",t.fillText(_,A+11,L+6.5),Y}function Cy(t,o,a,l){if(!o)return;const d=o.health_status||"OFFLINE",p=Wn[d]||Wn.OFFLINE,m=16,y=236,g=74,_=l-g-18;t.fillStyle="rgba(255,255,255,0.96)",t.fillRect(m,_,y,g),t.strokeStyle="rgba(31,41,55,0.35)",t.lineWidth=1,t.strokeRect(m+.5,_+.5,y-1,g-1),t.fillStyle=p,t.fillRect(m,_,3,g),t.textBaseline="alphabetic",t.font='bold 11px "Courier New", monospace',t.fillStyle=Le.ink,t.fillText(o.hostname||"SEM AGENTE",m+12,_+18),t.font='9px "Courier New", monospace',t.fillStyle=p,t.fillText(uy[d]||d,m+12,_+32),t.fillStyle=Le.inkSoft,t.fillText(`IP ${o.ip_address||"—"}`,m+12,_+45),t.fillText(`CPU ${Number(o.cpu_usage_pct??0).toFixed(0)}%   RAM ${Number(o.ram_usage_pct??0).toFixed(0)}%`,m+12,_+57);const I=Number(o.temperature_c)>0?`${Number(o.temperature_c).toFixed(0)}°C`:"N/D";t.fillText(`DISCO ${Number(o.disk_usage_pct??0).toFixed(0)}%   TEMP ${I}`,m+12,_+69)}const Ey=E.div`
  position: fixed;
  inset: 0;
  background:
    radial-gradient(circle at 50% 38%, #f7f4ec 0%, #e7e3d8 58%, #d8d4c7 100%);
  overflow: hidden;
  z-index: 0;
`,jy=E.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  cursor: ${({$dragging:t,$hover:o})=>t?"grabbing":o?"pointer":"grab"};
  image-rendering: auto;
`,Ny=E.div`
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
`,oa=E.span`
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: ${({$color:t})=>t};
  margin-right: 4px;
`,_y=E.div`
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
`;function Iy({activeUnit:t,machines:o=[],selectedMachine:a,selectedSector:l,onSelectMachine:d}){const p=C.useRef(null),m=C.useRef(null),y=C.useRef([]),g=C.useRef({active:!1,x:0,y:0,panX:0,panY:0}),[_,I]=C.useState({zoom:1.28,panX:0,panY:0}),[A,L]=C.useState(!1),[O,J]=C.useState(null),[Y,Z]=C.useState(!0),ee=C.useMemo(()=>{const oe=(o||[]).filter(te=>!(t!=null&&t.id)||Number(te.unit_id)===Number(t.id));return[...l!=null&&l.id?oe.filter(te=>Number(te.sector_id)===Number(l.id)):oe].sort((te,ie)=>Number(te.id)-Number(ie.id))},[o,t==null?void 0:t.id,l==null?void 0:l.id]),z=C.useMemo(()=>ee.map((oe,ye)=>({...zc[ye]||{x:2.2+(ye-zc.length)%4*2.1,y:5.2+Math.floor((ye-zc.length)/4)*1.6,label:`POSTO ${String(ye+1).padStart(2,"0")}`,labelOffset:-6},machine:oe})),[ee]);C.useEffect(()=>{const oe=setInterval(()=>Z(ye=>!ye),700);return()=>clearInterval(oe)},[]);const X=C.useCallback(()=>{const oe=p.current;if(!oe)return;if(!m.current){const q=document.createElement("canvas");q.width=ir*To,q.height=Rr*To,m.current=q}const ye=m.current,te=ye.getContext("2d");te.setTransform(To,0,0,To,0,0),te.imageSmoothingEnabled=!0,te.clearRect(0,0,ir,Rr),fy(te),py(te),hy(te),my(te),gy(te),xy(te),yy(te),vy(te),by(te);const ie=[];z.forEach(q=>{if(!q.machine)return;const we=!!(a!=null&&a.id)&&a.id===q.machine.id,Te=!!O&&O===q.machine.id;Sy(te,q,q.machine,we,Te,Y);const lt=Qe(q.x+.45,q.y+.2,1.2);ie.push({id:q.machine.id,x:lt.sx-26,y:lt.sy-30,w:52,h:48})});const de=[];z.forEach(q=>{if(!q.machine)return;const we=ky(te,q,q.machine,!!(a!=null&&a.id)&&a.id===q.machine.id,de);we&&ie.push({id:q.machine.id,x:we.x-2,y:we.y-2,w:we.w+4,h:we.h+4})}),y.current=ie;const Oe=window.devicePixelRatio||1,Ce=oe.clientWidth||ir,ae=oe.clientHeight||Rr,k=Math.round(Ce*Oe),R=Math.round(ae*Oe);(oe.width!==k||oe.height!==R)&&(oe.width=k,oe.height=R);const T=oe.getContext("2d");T.imageSmoothingEnabled=!0,T.imageSmoothingQuality="high",T.setTransform(1,0,0,1,0,0),T.clearRect(0,0,k,R);const $=Math.min(Ce/ir,ae/Rr)*_.zoom*Oe,ue=ir*$,H=Rr*$,he=(k-ue)/2+_.panX*Oe,be=(R-H)/2+_.panY*Oe;T.drawImage(ye,0,0,ir*To,Rr*To,he,be,ue,H),T.setTransform(Oe,0,0,Oe,0,0),T.imageSmoothingEnabled=!0,T.textBaseline="alphabetic",T.font='bold 11px "Courier New", monospace',T.fillStyle=Le.ink;const ke=`${(t==null?void 0:t.code)||"USF"} // ${(l==null?void 0:l.name)||"VISÃO GERAL DA UNIDADE"}`;T.fillText(ke.toUpperCase(),16,26),T.font='9px "Courier New", monospace',T.fillStyle=Le.inkSoft,T.fillText(`${ee.length} ESTAÇÃO(ÕES) • PIXEL ART • CANVAS 2D`,16,40),Cy(T,a,Ce,ae)},[z,a,O,Y,_,t==null?void 0:t.code,l==null?void 0:l.name,ee.length]);C.useEffect(()=>{X()},[X]),C.useEffect(()=>{const oe=()=>X();return window.addEventListener("resize",oe),()=>window.removeEventListener("resize",oe)},[X]);const Ee=C.useCallback((oe,ye)=>{const te=p.current;if(!te)return null;const ie=te.getBoundingClientRect(),de=ie.width,Oe=ie.height,ae=Math.min(de/ir,Oe/Rr)*_.zoom,k=ir*ae,R=Rr*ae,T=(de-k)/2+_.panX,x=(Oe-R)/2+_.panY;return{x:(oe-ie.left-T)/ae,y:(ye-ie.top-x)/ae}},[_]),ve=C.useCallback((oe,ye)=>{const te=Ee(oe,ye);if(!te)return null;const ie=y.current.find(de=>te.x>=de.x&&te.x<=de.x+de.w&&te.y>=de.y&&te.y<=de.y+de.h);return(ie==null?void 0:ie.id)??null},[Ee]),Ie=oe=>{var ye,te;g.current={active:!0,x:oe.clientX,y:oe.clientY,panX:_.panX,panY:_.panY,moved:!1},L(!0),(te=(ye=oe.currentTarget).setPointerCapture)==null||te.call(ye,oe.pointerId)},K=oe=>{const ye=g.current;if(ye.active){const ie=oe.clientX-ye.x,de=oe.clientY-ye.y;(Math.abs(ie)>3||Math.abs(de)>3)&&(ye.moved=!0),I(Oe=>({...Oe,panX:ye.panX+ie,panY:ye.panY+de}));return}const te=ve(oe.clientX,oe.clientY);J(ie=>ie===te?ie:te)},Q=oe=>{const ye=g.current;if(g.current={...ye,active:!1},L(!1),ye.moved)return;const te=ve(oe.clientX,oe.clientY);if(te&&d){const ie=ee.find(de=>de.id===te);ie&&d(ie)}},Pe=C.useCallback(oe=>{oe.preventDefault();const ye=oe.deltaY<0?1.12:.89;I(te=>({...te,zoom:Math.min(4,Math.max(.6,te.zoom*ye))}))},[]);return C.useEffect(()=>{const oe=p.current;if(oe)return oe.addEventListener("wheel",Pe,{passive:!1}),()=>oe.removeEventListener("wheel",Pe)},[Pe]),s.jsxs(Ey,{children:[s.jsx(jy,{ref:p,$dragging:A,$hover:!!O,onPointerDown:Ie,onPointerMove:K,onPointerUp:Q,onPointerLeave:()=>{g.current={...g.current,active:!1},L(!1),J(null)},onDoubleClick:()=>I({zoom:1.28,panX:0,panY:0}),title:O?"Clique para abrir o diagnóstico":"Arraste para mover • roda para zoom"}),s.jsxs(Ny,{children:[s.jsxs("span",{children:[s.jsx(oa,{$color:Wn.NORMAL}),"ONLINE"]}),s.jsxs("span",{children:[s.jsx(oa,{$color:Wn.WARNING}),"ATENÇÃO"]}),s.jsxs("span",{children:[s.jsx(oa,{$color:Wn.CRITICAL}),"CRÍTICO"]}),s.jsxs("span",{children:[s.jsx(oa,{$color:Wn.OFFLINE}),"OFFLINE"]})]}),s.jsx(_y,{children:"ARRASTE • RODA = ZOOM • DUPLO CLIQUE = CENTRALIZAR"})]})}function _e({size:t=15,strokeWidth:o=1.65,children:a,...l}){return s.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:a})}function pu({size:t=24}){return s.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function zp(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Fp(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function hu(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Os(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Ta(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function Mu(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function mu(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Dp(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function $y(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function rm(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function Ty(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function om(t){return s.jsxs(_e,{...t,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Ay(t){return s.jsxs(_e,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Fo(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function gu(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function Ry(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Ly(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function Py(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Ma(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Oy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function My(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function zy(t){return s.jsxs(_e,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function Fy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"}),s.jsx("path",{d:"M12 12l8-4.5M12 12v9M12 12L4 7.5"})]})}function Dy(t){return s.jsxs(_e,{...t,children:[s.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.2"}),s.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.2"}),s.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.2"}),s.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.2"})]})}function By(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Hy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function Uy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Fc(t){return s.jsxs(_e,{...t,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function sa(t){return s.jsxs(_e,{...t,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Vn(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function xu(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Aa(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function yu(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Vy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Wy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Gy(t){return s.jsxs(_e,{...t,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Yy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Ws(t){return s.jsxs(_e,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function qy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Ky(t){return s.jsxs(_e,{...t,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Qy(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Xy(t){return s.jsxs(_e,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function kb(t){return s.jsxs(_e,{...t,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Cb(t){return s.jsxs(_e,{...t,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Eb(t){return s.jsxs(_e,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function jb(t){return s.jsxs(_e,{...t,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Jy(t){return s.jsxs(_e,{...t,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Bp(t){return s.jsx(_e,{...t,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Nb(t){return s.jsxs(_e,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}const Zy=qs`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,e1=E.div`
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
`,t1=E.section`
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
`,n1=E.header`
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
`,r1=E.div`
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
`,o1=E.div`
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
`,s1=E.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,i1=E.div`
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
`,a1=E.svg`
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
    animation: ${Zy} 3.2s linear infinite;
  }
`,l1=E.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Dc=E.div`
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
`,c1=E.div`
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
`,u1=E.main`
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
`,d1=E.header`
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
`,f1=E.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,p1=E.div`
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
`,h1=E.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Hp=E.div`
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
`,m1=E.button`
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
`,g1=E.div`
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
`;const x1=E.footer`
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
`;function y1({onAuthenticated:t,sessionNotice:o=""}){const[a,l]=C.useState(""),[d,p]=C.useState(""),[m,y]=C.useState(!1),[g,_]=C.useState(!1),[I,A]=C.useState(""),[L,O]=C.useState("checking"),J=!1;C.useEffect(()=>{let ee=!0;const z=new AbortController;return fetch("/api/health",{signal:z.signal}).then(X=>X.ok?X.json():Promise.reject(new Error("HTTP"))).then(X=>{ee&&O((X==null?void 0:X.status)==="ok"?"ok":"down")}).catch(()=>{ee&&O("down")}),()=>{ee=!1,z.abort()}},[]);async function Y(ee){ee.preventDefault(),A("");const z=a.trim();if(!z||!d){A("Informe seu e-mail e senha para continuar.");return}_(!0);try{await t(z,d)}catch(X){A((X==null?void 0:X.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{_(!1)}}const Z=L==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:L==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(e1,{children:[s.jsxs(t1,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(n1,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(pu,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(r1,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(o1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(s1,{children:[s.jsxs(i1,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(Uy,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(a1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(l1,{children:[s.jsxs(Dc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Fc,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(Dc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Fc,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(Dc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Fc,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(c1,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(u1,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(d1,{children:[s.jsx(pu,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(f1,{children:[s.jsxs(p1,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(I||o)&&s.jsxs(g1,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(Ma,{size:16})}),s.jsx("span",{children:I||o})]}),s.jsxs(h1,{onSubmit:Y,noValidate:!0,children:[s.jsxs(Hp,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:a,onChange:ee=>l(ee.target.value),disabled:g,required:!0})})]}),s.jsxs(Hp,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:ee=>p(ee.target.value),disabled:g,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>y(ee=>!ee),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:g,children:m?s.jsx(Hy,{size:17}):s.jsx(By,{size:17})})]})]}),s.jsx(m1,{type:"submit",disabled:g,children:g?"Validando credenciais...":"Entrar no painel"})]}),J]}),s.jsxs(x1,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:Z.color}}),s.jsx("span",{children:Z.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const v1={B:{id:"B",name:"Institucional Sereno",tagline:"Porcelanato claro, azul institucional e verde vivo",swatches:["#F6F8F3","#CFE3DC","#2E8B74","#1F5F8B"],room:{wallColor:"#F6F8F3",wallCapColor:"#2E6B7A",baseboardColor:"#2C5F73",accentColor:"#E4A11B",floorType:"porcelain",rugColor:"#6FA88F",rugBorderColor:"#EAF2EC",hasRug:!1,rugSize:[2.4,1.5],rugPos:[.5,0,-.2]},lighting:{background:"#E9F0EA",ambient:{intensity:.42,color:"#FFFFFF"},hemisphere:{sky:"#F7FBFF",ground:"#D6E4DC",intensity:.34},key:{intensity:2.15,color:"#FFF6E6"},fill:{intensity:.26,color:"#DCEBF2"}}}};function b1(){return v1.B}const Up=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],w1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Ry},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Wy},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Vy},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Gy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Fo},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Yy},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:gu},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:rm},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Fo},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:yu}};function _s(t){const o=w1[t==null?void 0:t.code];return o||{group:(t==null?void 0:t.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ge((t==null?void 0:t.title)||(t==null?void 0:t.code)||"Tarefa remota"),subtitle:ge((t==null?void 0:t.description)||"Comando remoto homologado"),Icon:Ly}}const S1=qs`
  from { opacity: 0; }
  to { opacity: 1; }
`,k1=qs`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,zu=qs`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,C1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Vp(t){const o=String(t||"2.3.0").trim(),a=o.match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:`v${o}`}function ia(t,o=80,a=92){return t>=a?le.colors.status.CRITICAL:t>=o?le.colors.status.WARNING:le.colors.textPrimary}function aa(t,o=80,a=92,l=le.colors.brandPrimary){return t>=a?le.colors.status.CRITICAL:t>=o?le.colors.status.WARNING:l}const Wp=E.aside`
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
`,Gp=E.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,E1=E.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,j1=E.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Yp=E.span`
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.textSecondary};
  white-space: nowrap;
`,qp=E.span`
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
`,N1=E.div`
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
`,Kp=E.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:t})=>t.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,Qp=E.div`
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
`,_1=E.button`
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
`,I1=E.select`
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
`,$1=E.div`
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
`,T1=E.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,Bc=E.button`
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
`,A1=E.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Hc=E.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,R1=E.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,la=E.div`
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
`,L1=E.div`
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
`,P1=E.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Lr=E.div`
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
`,Uc=E.button`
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
`,O1=E.div`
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
`,M1=E.button`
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
`,z1=E.div`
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
`,F1=E.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Xp=E.button`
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
`,D1=E.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,B1=E.div`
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
`,H1=E.div`
  display: flex;
  flex-direction: column;
`,U1=E.button`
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
      animation: ${zu} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:t})=>t.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,V1=E.div`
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
    animation: ${({$pulsing:t})=>t?zu:"none"} 1.2s ease-in-out infinite;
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
`,W1=E.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,G1=E.div`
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
`,Y1=E.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:t})=>t?"flex-end":"flex-start"};
`,q1=E.div`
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
`,K1=E.form`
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
`,ca=E.div`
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
`,ua=E.div`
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
  animation: ${k1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,da=E.div`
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
`,fa=E.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:t,theme:o})=>t==="danger"?"rgba(200, 30, 30, 0.09)":t==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,Q1=E.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Vc=E.li`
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
    animation: ${({$state:t})=>t==="active"?zu:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:t})=>t==="pending"?500:600};
    color: ${({$state:t,theme:o})=>t==="error"?o.colors.status.CRITICAL:t==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Jp=E.div`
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
`,Zp=E.div`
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
`,X1=E.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,J1=E.div`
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
`,Z1=E.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,ev=E.label`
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
`,Wc=E.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  background: ${({$tone:t})=>t==="danger"?"rgba(200, 30, 30, 0.06)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,pa=E.div`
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
`,sr=E.button`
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
`;function Is(t,o=!0){const a=Math.max(0,Math.floor(Number(t||0)));if(a<60)return`${a}s`;const l=Math.floor(a/60),d=a%60;if(l<60)return o&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),m=l%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const y=Math.floor(p/24),g=p%24;return g>0?`${y}d ${g}h`:`${y} dia(s)`}function tv(t){const o=ge(t||"").trim();if(!o)return{structured:!1,items:[],message:""};const a=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=a.length>=2;for(const p of a){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?l.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function eh(t){return t==="FAILED"?{label:"Falha",tone:"danger",color:le.colors.status.CRITICAL,bg:le.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:t==="EXPIRED"?{label:"Expirado",tone:"danger",color:le.colors.status.CRITICAL,bg:le.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:t==="RUNNING"?{label:"Executando",tone:"brand",color:le.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:t==="DISPATCHED"||t==="PENDING"?{label:"Na fila do agente",tone:"warning",color:le.colors.status.WARNING,bg:le.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:le.colors.status.NORMAL,bg:le.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function nv({telemetryHistory:t=[]}){const o=Array.isArray(t)&&t.length>=2,{cpuPath:a,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=C.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=t.slice(0,14).reverse(),y=400,g=36,_=(y-6)/Math.max(1,m.length-1),I=Z=>m.map((ee,z)=>{const X=Math.min(100,Math.max(0,Number(ee[Z]||0)));return{x:Number((z*_+2).toFixed(1)),y:Number((g-X/100*(g-8)-4).toFixed(1))}}),A=I("cpu_usage_pct"),L=I("ram_usage_pct"),O=Z=>Z.map((ee,z)=>`${z===0?"M":"L"}${ee.x},${ee.y}`).join(" "),J=O(A),Y=`${J} L${A[A.length-1].x},${g} L${A[0].x},${g} Z`;return{cpuPath:J,cpuAreaPath:Y,ramPath:O(L),lastCpuPt:A[A.length-1]}},[o,t]);return s.jsxs(L1,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",t.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:le.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:le.colors.status.OFFLINE}})," RAM"]})]})]}),o?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:a,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&s.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function rv({diagnostics:t,units:o=[],chatMessages:a=[],taskCatalog:l=[],currentUser:d,requestedTab:p=null,onDispatchTask:m,onLoadPrinters:y,onRefreshTelemetryNow:g,onUpdateMachineAgent:_,onSendMessage:I,onUpdateLocation:A,onDeleteMachine:L,onFocusCamera:O}){var Qn,fr;const[J,Y]=C.useState(null),[Z,ee]=C.useState(!1),[z,X]=C.useState(""),[Ee,ve]=C.useState(!1),[Ie,K]=C.useState(null),[Q,Pe]=C.useState(null),[oe,ye]=C.useState(null),[te,ie]=C.useState("ALL"),[de,Oe]=C.useState(!1),[Ce,ae]=C.useState("DIAG"),[k,R]=C.useState(!1),[T,x]=C.useState(null),[$,ue]=C.useState(Date.now()),[H,he]=C.useState(null),[be,ke]=C.useState({open:!1,task:null}),[q,we]=C.useState(!1),Te=C.useRef(null),lt=C.useRef(null),Qt=C.useRef(0),gt=C.useRef(0);function ft(){gt.current=Qt.current,Pe(null)}C.useEffect(()=>{const M=setInterval(()=>ue(Date.now()),1e3);return()=>clearInterval(M)},[]),C.useEffect(()=>()=>{lt.current&&clearTimeout(lt.current)},[]);const Xt=!!(Q||H!=null&&H.open||be.open||q);C.useEffect(()=>{if(!Xt)return;function M(re){re.key==="Escape"&&(Q?ft():H!=null&&H.open?he(null):be.open?ke({open:!1,task:null}):q&&we(!1))}return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)},[Xt,Q,H==null?void 0:H.open,be.open,q]),C.useEffect(()=>{Ce==="CHAT"&&Te.current&&(Te.current.scrollTop=Te.current.scrollHeight)},[a.length,Ce]);const Ft=((Qn=t==null?void 0:t.machine)==null?void 0:Qn.id)||null;C.useEffect(()=>{R(!1),ye(null)},[Ft]),C.useEffect(()=>{p!=null&&p.tab&&["DIAG","ACTIONS","CHAT"].includes(p.tab)&&(ae(p.tab),Oe(!1))},[p==null?void 0:p.nonce,p==null?void 0:p.tab]);const We=((fr=t==null?void 0:t.tasks)==null?void 0:fr[0])||null;C.useEffect(()=>{if(!(!We||!Q)&&(Q.taskId===We.task_id||Q.taskCode===We.task_code&&Q.status==="RUNNING")&&We.output_summary){const M={...Q,taskId:We.task_id,status:We.status||"COMPLETED",summary:ge(We.output_summary),timestamp:new Date(We.completed_at||We.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Pe(M),ye(M),K({type:"ok",text:`${Q.title}: ${ge(We.output_summary)}`})}},[We==null?void 0:We.task_id,We==null?void 0:We.status,We==null?void 0:We.output_summary]);function sn(M,re){var Be;const Se=String(re||"").trim();Se&&((Be=navigator==null?void 0:navigator.clipboard)!=null&&Be.writeText&&navigator.clipboard.writeText(Se).catch(()=>{}),x(M),lt.current&&clearTimeout(lt.current),lt.current=setTimeout(()=>x(null),1800))}const W=(t==null?void 0:t.machine)||null;if(!W)return s.jsx(Wp,{$collapsed:de,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(Gp,{style:{borderBottom:"none"},children:[s.jsx(Yp,{children:"Aguardando agentes"}),s.jsx(Kp,{children:"Nenhuma estação selecionada"}),s.jsx(Qp,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Wt=[],telemetry:At=[],telemetryHistory:an=[]}=t,hn=At.length>0?At:an,Xe=hn[0]||null,xt=Number(W.cpu_usage_pct)>0?Number(W.cpu_usage_pct):Number((Xe==null?void 0:Xe.cpu_usage_pct)||0),Rt=Number(W.ram_usage_pct)>0?Number(W.ram_usage_pct):Number((Xe==null?void 0:Xe.ram_usage_pct)||0),Lt=Number(W.disk_usage_pct)>0?Number(W.disk_usage_pct):Number((Xe==null?void 0:Xe.disk_usage_pct)||0),pt=Number(W.temperature_c)>0?Number(W.temperature_c):Number((Xe==null?void 0:Xe.temperature_c)||0),cr=le.colors.status[W.health_status]||le.colors.status.NORMAL,Pt=le.colors.statusBg[W.health_status]||"rgba(30, 36, 32, 0.06)",Ge=Math.max(0,Number(W.idle_seconds||0)),ht=W.health_status==="OFFLINE",De=W.last_seen_at?Math.max(0,Math.floor(($-new Date(W.last_seen_at).getTime())/1e3)):0,ln=W.last_seen_at?Math.max(0,Math.floor(($-new Date(W.last_seen_at).getTime())/1e3)):0,V=!ht&&Ge>0?Ge+Math.min(ln,3):Ge,et=Tu(W.agent_version,"2.3.0"),vt=Is(W.uptime_seconds||0,!1),Fe=ht?De>=86400?{badge:"Inativo >24h",alertIcon:!0,color:le.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Is(De)}`}:{badge:"Offline",alertIcon:!1,color:le.colors.status.OFFLINE,bg:le.colors.bgSurfaceSubtle,headline:`Desligado há ${Is(De)}`}:V>=86400?{badge:"Inativo >24h",alertIcon:!0,color:le.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Is(V)}`}:et?{badge:Vp(W.agent_version||"2.2.0"),alertIcon:!1,color:le.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:V<180?{badge:`Ligado ${vt}`,alertIcon:!1,color:le.colors.status.NORMAL,bg:le.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${vt}`,alertIcon:!1,color:le.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Is(V)}`};async function qn(){ee(!0),K(null);try{const M=await g(W.id);K({type:"ok",text:M.message||"Telemetria atualizada em tempo real."})}catch(M){K({type:"err",text:`Falha na coleta: ${M.message}`})}finally{ee(!1)}}async function ur(M){if(M.preventDefault(),!(!z.trim()||!I)){ve(!0);try{await I(W.id,z.trim()),K({type:"ok",text:`Mensagem enviada para ${W.hostname}.`}),X("")}catch(re){K({type:"err",text:`Falha ao enviar mensagem: ${re.message}`})}finally{ve(!1)}}}async function Pn(M){const re=M.target.value;if(!re||!A)return;const[Se,Be]=re.split(":").map(Number);if(!(!Se||!Be))try{await A(W.id,{unitId:Se,sectorId:Be}),R(!1),K({type:"ok",text:"Localização da estação atualizada."})}catch(rt){K({type:"err",text:`Erro ao mover estação: ${rt.message}`})}}async function On(M){if(M.code==="INSTALL_APPROVED_PRINTER"){ro(M);return}if(M.code==="REBOOT_WORKSTATION"){ke({open:!0,task:M});return}await Kn(M)}async function Kn(M,re={}){var Gt,kn;const Be=_s(M).label||ge(M.title),rt=++Qt.current,Ct=tt=>{ye(tt),gt.current!==rt&&Pe(tt)};Y(M.code),K({type:"busy",text:`Executando "${Be}" em ${W.hostname}...`});const Dt={taskId:null,taskCode:M.code,title:Be,status:"RUNNING",summary:`Enviando "${Be}" para o Agente Windows (${W.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:re};Pe(Dt),ye(Dt);try{if(M.code==="SYNC_TELEMETRY_NOW"&&g){const w=await g(W.id),ne=`Estação: ${W.hostname} | IPv4: ${W.ip_address} | CPU: ${xt.toFixed(1)}% | RAM: ${Rt.toFixed(1)}% | Disco: ${Lt.toFixed(1)}% | Temperatura: ${pt>0?`${pt.toFixed(1)}°C`:"N/D"}`;K({type:"ok",text:w.message||ne}),Ct({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:M.code,title:Be,status:"COMPLETED",summary:ne,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:re});return}if(M.code==="UPDATE_AGENT"&&_){const ne=(await _(W.id)).message||"Atualização OTA silenciosa despachada para o computador.";K({type:"ok",text:`${Be}: ${ne}`}),Ct({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:M.code,title:Be,status:"COMPLETED",summary:ne,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:re});return}const tt=await m({machineId:W.id,taskCode:M.code,parameters:re}),Mn=((Gt=tt==null?void 0:tt.task)==null?void 0:Gt.status)||"DISPATCHED",cn=Mn==="DISPATCHED"||Mn==="PENDING";K({type:cn?"busy":Mn==="FAILED"?"err":"ok",text:cn?`Ordem enfileirada para ${W.hostname} (aguardando execução real do agente).`:`Retorno de ${W.hostname}: ${ge(((kn=tt==null?void 0:tt.task)==null?void 0:kn.output_summary)||Mn)}`}),tt!=null&&tt.task&&Ct({taskId:tt.task.task_id,taskCode:tt.task.task_code,title:Be,status:Mn,summary:ge(tt.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(tt.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:re})}catch(tt){K({type:"err",text:`Falha: ${tt.message}`}),Ct({taskId:null,taskCode:M.code,title:Be,status:"FAILED",summary:`Erro ao despachar comando: ${tt.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:re})}finally{Y(null)}}async function ro(M){he({open:!0,task:M,loading:!0,printers:[],selectedId:null,error:null});try{const re=y?await y(W.unit_id,W.id):[];he(Se=>{var Be;return Se&&{...Se,loading:!1,printers:re,selectedId:((Be=re[0])==null?void 0:Be.id)??null,error:re.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(re){const Se=String((re==null?void 0:re.message)||""),Be=/Rota n[ãa]o encontrada|404/i.test(Se);he(rt=>rt&&{...rt,loading:!1,error:Be?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${Se}`})}}async function oo(){if(!H)return;const M=H.printers.find(Se=>Se.id===H.selectedId);if(!M)return;const re=H.task;he(null),await Kn(re,{printer_ip:M.ip_address,printer_name:M.name})}async function so(){const M=be.task;ke({open:!1,task:null}),M&&await Kn(M)}const dr=o.length>0&&!!A&&(d==null?void 0:d.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(Wp,{$collapsed:de,"aria-label":"Painel inspetor do computador",children:[s.jsxs(Gp,{children:[s.jsxs(E1,{children:[s.jsxs(j1,{children:[s.jsxs(Yp,{children:["#",W.id," · ",Vp(W.agent_version)]}),s.jsxs(qp,{$color:cr,$bgColor:Pt,children:[s.jsx("span",{className:"dot"}),C1[W.health_status]||W.health_status]})]}),s.jsxs(N1,{children:[s.jsx(Xr,{type:"button",onClick:O,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(Ay,{size:15})}),s.jsx(Xr,{type:"button",onClick:()=>Oe(M=>!M),title:de?"Expandir painel":"Recolher painel","aria-label":de?"Expandir painel":"Recolher painel",children:de?s.jsx(Mu,{size:15}):s.jsx(mu,{size:15})}),L&&(d==null?void 0:d.role)!=="VIEWER"&&s.jsx(Xr,{type:"button",$danger:!0,onClick:()=>we(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(hu,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(Kp,{children:ge(W.hostname)}),s.jsxs(Qp,{children:[s.jsxs("span",{className:"loc-text",title:`${ge(W.unit_name)} · ${ge(W.sector_name)}`,children:[ge(W.unit_name)," · ",ge(W.sector_name)]}),dr&&!de&&s.jsxs(_1,{type:"button",$open:k,onClick:()=>R(M=>!M),"aria-expanded":k,title:"Mover estação para outra unidade ou setor",children:[s.jsx(xu,{size:11}),s.jsx("span",{children:k?"Fechar":"Mover"})]})]})]}),k&&dr&&!de&&s.jsx(I1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${W.unit_id}:${W.sector_id}`,onChange:Pn,children:o.map(M=>(M.sectors||[]).map(re=>s.jsxs("option",{value:`${M.id}:${re.id}`,children:[ge(M.name)," — ",ge(re.name)]},`${M.id}:${re.id}`)))}),s.jsxs($1,{$bg:Fe.bg,$color:Fe.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:Fe.headline})]}),s.jsxs("span",{className:"act-right",children:[Fe.alertIcon&&s.jsx(Ma,{size:12}),s.jsx("span",{children:Fe.badge})]})]})]}),!de&&s.jsxs(T1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(Bc,{type:"button",role:"tab","aria-selected":Ce==="DIAG",$active:Ce==="DIAG",onClick:()=>ae("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(Bc,{type:"button",role:"tab","aria-selected":Ce==="ACTIONS",$active:Ce==="ACTIONS",onClick:()=>ae("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:l.length})]}),I&&s.jsxs(Bc,{type:"button",role:"tab","aria-selected":Ce==="CHAT",$active:Ce==="CHAT",$highlight:a.length>0,onClick:()=>ae("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:a.length})]})]}),s.jsxs(A1,{ref:Ce==="CHAT"?Te:null,children:[(de||Ce==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(R1,{children:[s.jsxs(la,{$tone:ia(xt,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[xt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,xt)}%`,background:aa(xt,80,92)}})})]}),s.jsxs(la,{$tone:ia(Rt,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[Rt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Rt)}%`,background:aa(Rt,80,92,le.colors.brandPrimaryLight)}})})]}),s.jsxs(la,{$tone:ia(Lt,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[Lt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Lt)}%`,background:aa(Lt,82,92,le.colors.status.OFFLINE)}})})]}),s.jsxs(la,{$tone:pt>0?ia(pt,75,85):le.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:pt>0?`${pt.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${pt>0?Math.min(100,pt/95*100):0}%`,background:aa(pt,75,85,le.colors.brandPrimaryLight)}})})]})]}),ht&&s.jsxs(O1,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",W.last_seen_at?new Date(W.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!de&&s.jsxs(s.Fragment,{children:[s.jsx(nv,{telemetryHistory:hn}),s.jsxs(P1,{children:[s.jsxs(Lr,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(Uc,{type:"button",$copied:T==="ip",onClick:()=>sn("ip",W.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:W.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:T==="ip"?s.jsx(Vn,{size:13}):s.jsx(sa,{size:12})})]})})]}),s.jsxs(Lr,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:W.mac_address?s.jsxs(Uc,{type:"button",$copied:T==="mac",onClick:()=>sn("mac",W.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:W.mac_address}),s.jsx("span",{className:"copy-ico",children:T==="mac"?s.jsx(Vn,{size:13}):s.jsx(sa,{size:12})})]}):s.jsx("span",{style:{color:le.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Lr,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:W.spooler_running?le.colors.status.NORMAL:le.colors.status.CRITICAL},children:[s.jsx(Fo,{size:13}),s.jsx("span",{children:W.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(Lr,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[ge(W.manufacturer||"N/D")," ",ge(W.model||"")]})]}),s.jsxs(Lr,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:W.serial_number?s.jsxs(Uc,{type:"button",$copied:T==="serial",onClick:()=>sn("serial",W.serial_number),title:`Copiar serial (confiança ${W.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:W.serial_number}),s.jsx("span",{style:{color:le.colors.textMuted,fontSize:"0.68rem"},children:W.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:T==="serial"?s.jsx(Vn,{size:13}):s.jsx(sa,{size:12})})]}):s.jsx("span",{style:{color:le.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Lr,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:ge(W.cpu_model||W.processor||"Não informado")})]}),s.jsxs(Lr,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(W.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",W.disk_total_gb||0," GB ",W.disk_type||"N/D"]})]}),s.jsxs(Lr,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:ge(W.os_version||"Windows")})]})]})]})]}),!de&&Ce==="ACTIONS"&&(()=>{const M=Up.map(re=>({...re,items:l.filter(Se=>_s(Se).group===re.id)})).filter(re=>re.items.length>0&&(te==="ALL"||te===re.id));return s.jsxs(s.Fragment,{children:[s.jsxs(z1,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(F1,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(Xp,{type:"button",$active:te==="ALL",onClick:()=>ie("ALL"),children:["Todas (",l.length,")"]}),Up.map(re=>s.jsx(Xp,{type:"button",$active:te===re.id,onClick:()=>ie(re.id),children:re.id==="SYSTEM"?"Sistema":re.label},re.id))]}),M.map(re=>s.jsxs(D1,{children:[s.jsxs(B1,{children:[s.jsx("span",{children:re.label}),s.jsx("span",{className:"grp-count",children:re.items.length})]}),s.jsx(H1,{children:re.items.map(Se=>{const Be=Se.permittedForCurrentUser,rt=J===Se.code,Ct=_s(Se),Dt=Ct.Icon,Gt=Se.riskLevel==="MEDIUM"||Se.riskLevel==="HIGH";return s.jsxs(U1,{type:"button",$risk:Se.riskLevel,disabled:!Be||rt,onClick:()=>On(Se),title:ge(Se.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(Dt,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:Ct.label}),s.jsx("span",{className:"act-sub",children:Ct.subtitle})]}),s.jsx("span",{className:"act-trail",children:Be?rt?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[Gt&&s.jsx("span",{className:"act-risk-pill",children:hx[Se.riskLevel]||Se.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(mu,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},Se.code)})})]},re.id))]})})(),!de&&Ce==="CHAT"&&I&&s.jsx(W1,{children:a.length===0?s.jsxs(G1,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):a.slice(-40).map(M=>{const re=M.direction==="SERVER_TO_CLIENT",Se=M.created_at?new Date(M.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(Y1,{$fromTi:re,children:s.jsxs(q1,{$fromTi:re,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:ge(M.sender)}),Se&&s.jsx("span",{className:"cb-time",children:Se})]}),s.jsx("div",{children:ge(M.message)})]})},M.id)})})]}),!de&&Ce==="DIAG"&&s.jsx(Hc,{children:s.jsxs(M1,{type:"button",onClick:qn,disabled:Z,children:[s.jsx(gu,{size:14}),s.jsx("span",{children:Z?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!de&&Ce==="ACTIONS"&&(()=>{const M=Wt[0]||null,re=oe||(M?{taskId:M.task_id,taskCode:M.task_code,title:_s({code:M.task_code,title:M.task_code}).label,status:M.status||"COMPLETED",summary:ge(M.output_summary||"Execução registrada no histórico."),timestamp:new Date(M.completed_at||M.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:l.find(rt=>rt.code===M.task_code)||null}:null),Se=re?eh(re.status):null,Be=re&&(re.status==="RUNNING"||re.status==="DISPATCHED"||re.status==="PENDING");return s.jsx(Hc,{children:s.jsxs(V1,{$tone:Se?Se.color:le.colors.textMuted,$pulsing:!!Be,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:re?`Última ação: ${re.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:re?`${Se.label} · ${re.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),re&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>Pe(re),children:"Ver retorno"})]})})})(),!de&&Ce==="CHAT"&&I&&s.jsx(Hc,{children:(d==null?void 0:d.role)!=="VIEWER"?s.jsxs(K1,{onSubmit:ur,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:z,onChange:M=>X(M.target.value)}),s.jsxs("button",{type:"submit",disabled:Ee||!z.trim(),children:[s.jsx(Py,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:le.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(H==null?void 0:H.open)&&s.jsx(ca,{onClick:()=>he(null),children:s.jsxs(ua,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(da,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(fa,{$tone:"brand",children:s.jsx(Fo,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(W.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:W.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>he(null),"aria-label":"Fechar",children:s.jsx(Os,{size:15})})})]}),H.loading&&s.jsxs(Zp,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(Ws,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),H.error&&s.jsx(Wc,{$tone:"danger",children:H.error}),!H.loading&&H.printers.length>0&&s.jsx(Z1,{children:H.printers.map(M=>{const re=M.id===H.selectedId;return s.jsxs(ev,{$selected:re,$source:M.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:re,onChange:()=>he(Se=>Se&&{...Se,selectedId:M.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(Fo,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:M.name}),s.jsx("span",{className:"pr-tag",children:M.source==="NETWORK"?"Rede":M.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[M.ip_address,M.model?` · ${M.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:re&&s.jsx(Vn,{size:11,strokeWidth:2.4})})]},M.id)})}),s.jsxs(pa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:le.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(sr,{type:"button",onClick:()=>he(null),children:"Cancelar"}),s.jsx(sr,{type:"button",$variant:"primary",disabled:!H.selectedId,onClick:oo,children:"Instalar impressora"})]})]})]})}),be.open&&s.jsx(ca,{onClick:()=>ke({open:!1,task:null}),children:s.jsxs(ua,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(da,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(fa,{$tone:"danger",children:s.jsx(yu,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>ke({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(Os,{size:15})})})]}),s.jsxs(Jp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(W.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:W.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(Wc,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(pa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:le.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(sr,{type:"button",onClick:()=>ke({open:!1,task:null}),children:"Cancelar"}),s.jsxs(sr,{type:"button",$variant:"danger",onClick:so,children:[s.jsx(yu,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Q&&(()=>{const re=_s({code:Q.taskCode,title:Q.title}).Icon,Se=eh(Q.status),Be=tv(Q.summary),rt=Q.status==="RUNNING"||Q.status==="DISPATCHED"||Q.status==="PENDING",Ct=Q.status==="FAILED"||Q.status==="EXPIRED",Dt=Ct?"error":rt?"active":"done",Gt=Ct?"error":rt?"pending":"done";return s.jsx(ca,{onClick:ft,children:s.jsxs(ua,{onClick:kn=>kn.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Q.title}`,children:[s.jsxs(da,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(fa,{$tone:Se.tone==="danger"?"danger":Se.tone==="warning"?"warning":"brand",children:s.jsx(re,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:Q.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(W.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:W.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:Q.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(qp,{$color:Se.color,$bgColor:Se.bg,children:[s.jsx("span",{className:"dot"}),Se.label]}),s.jsx(Xr,{type:"button",onClick:ft,"aria-label":"Fechar",children:s.jsx(Os,{size:15})})]})]}),s.jsxs(Q1,{"aria-label":"Etapas da execução remota",children:[s.jsxs(Vc,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Vn,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(Vc,{$state:Dt,children:[s.jsx("span",{className:"st-mark",children:Dt==="done"?s.jsx(Vn,{size:10,strokeWidth:2.5}):Dt==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:Dt==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(Vc,{$state:Gt,children:[s.jsx("span",{className:"st-mark",children:Gt==="done"?s.jsx(Vn,{size:10,strokeWidth:2.5}):Gt==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:Gt==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Be.structured?s.jsx(X1,{children:Be.items.map((kn,tt)=>s.jsxs(J1,{children:[s.jsx("dt",{children:kn.label}),s.jsx("dd",{children:kn.value})]},tt))}):s.jsxs(Zp,{$tone:Se.tone==="danger"?"danger":Se.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:Ct?s.jsx(Ma,{size:16}):rt?s.jsx(Ws,{size:16}):s.jsx(Vn,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:Se.lead}),s.jsx("span",{className:"on-msg",children:Be.message})]})]}),s.jsxs(pa,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(sr,{type:"button",$variant:"ghost",$copied:T==="report",onClick:()=>sn("report",Be.message),title:"Copiar saída completa da tarefa",children:[T==="report"?s.jsx(Vn,{size:13}):s.jsx(sa,{size:13}),s.jsx("span",{children:T==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[Q.taskRef&&!rt&&s.jsxs(sr,{type:"button",onClick:()=>Kn(Q.taskRef,Q.paramsRef||{}),children:[s.jsx(gu,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(sr,{type:"button",$variant:"primary",onClick:ft,children:"Fechar"})]})]})]})})})(),q&&s.jsx(ca,{onClick:()=>we(!1),children:s.jsxs(ua,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(da,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(fa,{$tone:"danger",children:s.jsx(hu,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>we(!1),"aria-label":"Fechar",children:s.jsx(Os,{size:15})})})]}),s.jsxs(Jp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(W.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:W.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:ge(W.sector_name||"N/D")})]})]}),s.jsx(Wc,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(pa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:le.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(sr,{type:"button",onClick:()=>we(!1),children:"Cancelar"}),s.jsx(sr,{type:"button",$variant:"danger",onClick:async()=>{we(!1),L&&await L(W.id)},children:"Confirmar remoção"})]})]})]})})]})}const th=86400,ov=180,sv=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],dt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},_b="#2563EB",Ms="#0F766E",Ib="#475569";function Gc(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return"<1M";const a=Math.floor(o/60);if(a<60)return`${a}M`;const l=Math.floor(a/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function $b(t,o=14){const a=String(t||"ESTAÇÃO").trim();if(a.length<=o)return a;const l=a.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,o-d.length-1);return`${a.slice(0,p)}…${d}`}return`${a.slice(0,o-1)}…`}function sm(t,o=Date.now()){const a=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(t==null?void 0:t.health_status)?t.health_status:"NORMAL",l=a==="OFFLINE",d=t!=null&&t.last_seen_at?Date.parse(t.last_seen_at):NaN,p=Number.isFinite(d),m=l&&p?Math.max(0,Math.floor((o-d)/1e3)):null,y=!!(l&&p&&m>=th),g=Tu(t==null?void 0:t.agent_version,"2.3.0"),_=t==null?void 0:t.idle_seconds,I=!l&&!g&&_!==null&&_!==void 0&&Number.isFinite(Number(_)),A=I?Math.max(0,Math.floor(Number(_))):null,L=!!(I&&A>=ov),O=!!(I&&A>=th),J=Math.max(0,Math.floor(Number((t==null?void 0:t.pending_messages_count)||0))),Y=y?"OFFLINE_24H":a,Z=dt[Y]||dt.NORMAL;let ee="ONLINE",z="ONLINE";if(a==="CRITICAL")ee="CRÍTICO",z="CRÍTICO";else if(a==="WARNING")ee="ATENÇÃO",z="ATENÇÃO";else if(l)if(p){const Ee=Gc(m);ee=`OFFLINE · ${Ee}`,z=y?`OFF · ${Ee}`:`OFFLINE · ${Ee}`}else ee="OFFLINE",z="OFFLINE";else L&&(ee="ONLINE · OCIOSO",z="OCIOSO");let X=15;return a==="CRITICAL"?X=90:y?X=72:a==="WARNING"?X=58:l?X=34:L&&(X=24),J>0&&(X+=50+Math.min(20,J*4)),{rawHealth:a,visualKey:Y,visual:Z,isOnline:!l,isOffline:l,isOffline24h:y,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:l&&p?Gc(m):null,hasReliableIdle:I,idleSeconds:A,idleDurationShort:I&&A>=60?Gc(A):null,isOnlineIdle:L,isIdle24h:O,pendingMessages:J,statusLabel:ee,compactStatusLabel:z,priority:X}}function iv(t,o="ALL",a=Date.now()){if(!o||o==="ALL")return!0;const l=sm(t,a);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function av(t=[],o=Date.now()){const a={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of t){const d=sm(l,o);a.total+=1,d.isOnline&&(a.online+=1),d.rawHealth==="NORMAL"?a.normal+=1:d.rawHealth==="WARNING"?a.warning+=1:d.rawHealth==="CRITICAL"?a.critical+=1:d.rawHealth==="OFFLINE"&&(a.offline+=1),d.isOffline24h&&(a.offline24h+=1),d.hasReliableIdle&&(a.supportsIdleCount+=1),d.isOnlineIdle&&(a.idle+=1),d.pendingMessages>0&&(a.withMessages+=1,a.totalPendingMessages+=d.pendingMessages)}return a}const Oo="__NO_NEIGHBORHOOD__",lv=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],nh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function to(t){return ge(String((t==null?void 0:t.neighborhood)||"").trim())}function Ra(t){return to(t)||Oo}function ha(t){return t===Oo?"Sem bairro":t}function rh(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const cv=qs`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,uv=E.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,dv=E.button`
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
    max-width: 152px;
    min-width: 0;
    flex-shrink: 1;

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
    background: ${({$dotColor:t})=>t||dt.CRITICAL.accent};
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
`,fv=E.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  background: ${({theme:t})=>t.colors.bgSurface};
  flex-shrink: 0;
`,oh=E.button`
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
`,pv=E.div`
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
  animation: ${cv} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,hv=E.div`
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
`,mv=E.button`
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
`,gv=E.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
`,sh=E.button`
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
    background: ${dt.CRITICAL.accent};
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
`,xv=E.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,yv=E.div`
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
`,vv=E.button`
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
    color: ${dt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${dt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${Ms};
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
`,bv=E.div`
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
`,wv=E.div`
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
`;function Sv({units:t=[],selectedUnitId:o=null,neighborhoodFilter:a="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Oe,Ce,ae;const[p,m]=C.useState(!1),[y,g]=C.useState(""),[_,I]=C.useState(0),A=C.useRef(null),L=C.useRef(null),O=C.useMemo(()=>t.find(k=>Number(k.id)===Number(o))||t[0]||null,[t,o]),J=C.useMemo(()=>{var R,T;const k=new Map;for(const x of t){const $=Ra(x),ue=k.get($)||{key:$,label:ha($),count:0,criticalCount:0,totalMachines:0};ue.count+=1,ue.criticalCount+=Number(((R=x.summary)==null?void 0:R.CRITICAL)||0),ue.totalMachines+=Number(((T=x.summary)==null?void 0:T.total)||0),k.set($,ue)}return[...k.values()].sort((x,$)=>x.key===Oo?1:$.key===Oo?-1:x.label.localeCompare($.label,"pt-BR"))},[t]),Y=C.useMemo(()=>a==="ALL"?"ALL":J.some(k=>k.key===a)?a:"ALL",[a,J]),Z=C.useMemo(()=>Y==="ALL"?t:t.filter(k=>Ra(k)===Y),[t,Y]),ee=C.useMemo(()=>{const k=rh(y.trim());return k?Z.filter(R=>rh(`${ge(R.name)} ${R.code||""} ${to(R)} ${nh[R.unit_type]||R.unit_type||""}`).includes(k)):Z},[Z,y]),z=C.useMemo(()=>{if(!(Y==="ALL"&&!y.trim()&&J.length>1))return[{key:"FLAT",label:null,items:ee}];const R=new Map;for(const T of ee){const x=Ra(T);R.has(x)||R.set(x,{key:x,label:ha(x),items:[]}),R.get(x).items.push(T)}return[...R.values()].sort((T,x)=>T.key===Oo?1:x.key===Oo?-1:T.label.localeCompare(x.label,"pt-BR"))},[ee,Y,y,J.length]),X=C.useMemo(()=>z.flatMap(k=>k.items),[z]);C.useEffect(()=>{if(!p)return;const k=R=>{A.current&&!A.current.contains(R.target)&&m(!1)};return document.addEventListener("mousedown",k),()=>document.removeEventListener("mousedown",k)},[p]),C.useEffect(()=>{const k=R=>{var T,x;if((R.ctrlKey||R.metaKey)&&R.key.toLowerCase()==="k"){const $=String(((T=document.activeElement)==null?void 0:T.tagName)||"").toLowerCase();if(!!((x=document.activeElement)!=null&&x.closest('[role="dialog"]'))&&($==="input"||$==="textarea"||$==="select"))return;R.preventDefault(),m(H=>!H)}else R.key==="Escape"&&p&&m(!1)};return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[p]),C.useEffect(()=>{if(p){const k=X.findIndex(R=>Number(R.id)===Number(o));I(k>=0?k:0),setTimeout(()=>{var R;return(R=L.current)==null?void 0:R.focus()},20)}else g("")},[p]),C.useEffect(()=>{I(0)},[Y,y]);const Ee=k=>{k&&(d&&d(k.id),m(!1))},ve=k=>{if(Z.length<=1)return;const R=Z.findIndex(x=>Number(x.id)===Number(o)),T=R<0?0:(R+k+Z.length)%Z.length;d&&d(Z[T].id)},Ie=k=>{if(k.key==="ArrowDown")k.preventDefault(),X.length>0&&I(R=>(R+1)%X.length);else if(k.key==="ArrowUp")k.preventDefault(),X.length>0&&I(R=>(R-1+X.length)%X.length);else if(k.key==="Enter"){k.preventDefault();const R=X[_];R&&Ee(R)}else k.key==="Escape"&&(k.preventDefault(),m(!1))},K=Y!=="ALL"?ha(Y):to(O)||"Todas",Q=ge((O==null?void 0:O.name)||"Selecionar unidade"),Pe=Number(((Oe=O==null?void 0:O.summary)==null?void 0:Oe.total)||0),oe=Number(((Ce=O==null?void 0:O.summary)==null?void 0:Ce.CRITICAL)||0)>0,ye=Number(((ae=O==null?void 0:O.summary)==null?void 0:ae.OFFLINE_24H)||0)>0,te=oe?dt.CRITICAL.accent:ye?dt.OFFLINE_24H.accent:null,ie=Z.findIndex(k=>Number(k.id)===Number(o)),de=Y==="ALL"?"todas as unidades":`bairro ${ha(Y)}`;return s.jsxs(uv,{ref:A,"data-unit-picker":"root",children:[s.jsxs(dv,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:Y!=="ALL",$dotColor:te,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${Q} · ${K} (${Pe} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(k=>!k),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(xu,{size:12}),s.jsx("span",{children:K})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:Q}),s.jsx("span",{className:"p-cnt",children:Pe}),te&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(Ta,{size:13})})]}),Z.length>1&&s.jsxs(fv,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(oh,{type:"button","data-unit-picker":"prev",onClick:()=>ve(-1),title:`Unidade anterior em ${de} (${ie>=0?`${ie+1}/${Z.length}`:Z.length})`,"aria-label":`Unidade anterior em ${de}`,children:s.jsx(Mu,{size:13})}),s.jsx(oh,{type:"button","data-unit-picker":"next",onClick:()=>ve(1),title:`Próxima unidade em ${de} (${ie>=0?`${ie+1}/${Z.length}`:Z.length})`,"aria-label":`Próxima unidade em ${de}`,children:s.jsx(mu,{size:13})})]}),p&&s.jsxs(pv,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(hv,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(om,{size:14})}),s.jsx("input",{ref:L,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:y,onChange:k=>g(k.target.value),onKeyDown:Ie}),y&&s.jsx(mv,{type:"button",onClick:()=>g(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(Os,{size:13})})]}),s.jsxs(gv,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(sh,{type:"button",role:"tab","aria-selected":Y==="ALL","data-neighborhood-chip":"ALL",$active:Y==="ALL",onClick:()=>l&&l("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:t.length})]}),J.map(k=>{const R=Y===k.key;return s.jsxs(sh,{type:"button",role:"tab","aria-selected":R,"data-neighborhood-chip":k.key,$active:R,onClick:()=>l&&l(R?"ALL":k.key),title:`${k.label}: ${k.count} ${k.count===1?"unidade":"unidades"} (${k.totalMachines} PCs)`,children:[k.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:k.label}),s.jsx("span",{className:"n-cnt",children:k.count})]},k.key)})]}),s.jsx(xv,{role:"listbox","aria-label":"Lista de unidades de saúde",children:X.length===0?s.jsxs(bv,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{g(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):z.map(k=>s.jsxs(zt.Fragment,{children:[k.label&&s.jsxs(yv,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(xu,{size:11}),s.jsx("span",{children:k.label})]}),s.jsxs("span",{className:"g-cnt",children:[k.items.length," ",k.items.length===1?"unidade":"unidades"]})]}),k.items.map(R=>{var Te,lt,Qt,gt;const T=X.findIndex(ft=>Number(ft.id)===Number(R.id)),x=Number(R.id)===Number(o),$=T===_,ue=ge(R.name),H=to(R),he=nh[R.unit_type]||R.unit_type||"USF",be=Number(((Te=R.summary)==null?void 0:Te.total)||0),ke=Number(((lt=R.summary)==null?void 0:lt.CRITICAL)||0),q=Number(((Qt=R.summary)==null?void 0:Qt.OFFLINE_24H)||0),we=Number(((gt=R.summary)==null?void 0:gt.pending_messages)||0);return s.jsxs(vv,{type:"button",role:"option","aria-selected":x,"data-unit-option":R.id,$selected:x,$highlighted:$,onMouseEnter:()=>I(T),onClick:()=>Ee(R),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:ue})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:he}),R.code&&s.jsxs("span",{children:["· ",R.code]}),!k.label&&H&&s.jsxs("span",{children:["· ",H]})]})]}),s.jsxs("div",{className:"u-right",children:[ke>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${ke} em estado crítico`,children:["● ",ke]}),q>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${q} offline há mais de 24h`,children:[s.jsx(Ws,{size:10}),q]}),we>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${we} mensagem(ns) pendente(s)`,children:[s.jsx(Aa,{size:10}),we]}),s.jsxs("span",{className:"u-pcs",children:[be," ",be===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:x&&s.jsx(Vn,{size:13,strokeWidth:2.4})})]})]},R.id)})]},k.key))}),s.jsxs(wv,{children:[s.jsxs("span",{children:[X.length," de ",t.length," ",t.length===1?"unidade":"unidades"," · ",J.length," ",J.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const kv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Cv=[{value:"REC",label:"Recepção",desc:"Balcão em L, longarina e madeira"},{value:"CONS",label:"Consultório",desc:"Maca clínica, soro e biombo"},{value:"FARM",label:"Farmácia / Vacina",desc:"Estantes médicas e piso xadrez"},{value:"ADM",label:"Admin / Enfermagem",desc:"Mural de avisos e área clínica"},{value:"TI",label:"Sala Técnica / TI",desc:"Rack de servidor e infraestrutura"}];function ih(t,o="SETOR"){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function ah(t){const o=String((t==null?void 0:t.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI"].includes(o))return o;const a=`${(t==null?void 0:t.code)||""} ${(t==null?void 0:t.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return a.includes("REC")||a.includes("ACOLH")||(t==null?void 0:t.id)===1?"REC":a.includes("CONS")||a.includes("MED")||a.includes("PSI")||(t==null?void 0:t.id)===2?"CONS":a.includes("FAR")||a.includes("VAC")||a.includes("LAB")||(t==null?void 0:t.id)===3?"FARM":a.includes("TI")||a.includes("CPD")||(t==null?void 0:t.id)===8?"TI":"ADM"}const Ev=E.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,jv=E.div`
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
`,Nv=E.div`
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
`,_v=E.button`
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
`,lh=E.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Ao=E.button`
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
`,Iv=E.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,$s=E.div`
  display: grid;
  grid-template-columns: ${({$cols:t})=>t||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,on=E.div`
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
`,$v=E.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Tv=E.button`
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
`,Yc=E.label`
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
`,Av=E.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Rv=E.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,Ts=E.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
`,Lv=E.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,ch=E.button`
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
`;function Pv({isOpen:t,initialMode:o="CREATE_UNIT",units:a=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:m,onCreateUnit:y,onUpdateUnit:g,onDeleteUnit:_,onCreateSector:I,onUpdateSector:A,onDeleteSector:L}){var ln;const[O,J]=C.useState(o),[Y,Z]=C.useState(!1),[ee,z]=C.useState(""),[X,Ee]=C.useState(""),[ve,Ie]=C.useState(""),[K,Q]=C.useState(!1),[Pe,oe]=C.useState("USF"),[ye,te]=C.useState(""),[ie,de]=C.useState(""),[Oe,Ce]=C.useState(!0),[ae,k]=C.useState(""),R=C.useMemo(()=>{const V=new Set(lv);for(const et of a){const vt=to(et);vt&&V.add(vt)}return[...V].sort((et,vt)=>et.localeCompare(vt,"pt-BR"))},[a]),[T,x]=C.useState(""),[$,ue]=C.useState(""),[H,he]=C.useState(!1),[be,ke]=C.useState("CONS"),[q,we]=C.useState(!0),[Te,lt]=C.useState(!0),[Qt,gt]=C.useState(!1),[ft,Xt]=C.useState(""),[Ft,We]=C.useState(""),[sn,W]=C.useState("9"),[Wt,At]=C.useState("5"),[an,hn]=C.useState(""),Xe=C.useMemo(()=>a.filter(V=>Number(V.id)!==Number(l==null?void 0:l.id)),[a,l]),xt=C.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(V=>Number(V.id)!==Number(d==null?void 0:d.id)),[l,d]),Rt=C.useMemo(()=>d?p.filter(V=>Number(V.sector_id)===Number(d.id)).length:0,[p,d]),Lt=Number(((ln=l==null?void 0:l.summary)==null?void 0:ln.total)??p.length??0),pt=l==null?void 0:l.id,cr=d==null?void 0:d.id;if(C.useEffect(()=>{var V,et;t&&(J(o),z(""),Z(!1),o==="CREATE_UNIT"?(Ee(""),Ie(""),Q(!1),oe("USF"),te(""),de(""),Ce(!0)):o==="EDIT_UNIT"&&l?(Ee(ge(l.name||"")),Ie(l.code||""),Q(!0),oe(l.unit_type||"USF"),te(to(l)),de(ge(l.address||""))):o==="DELETE_UNIT"?k((V=Xe[0])!=null&&V.id?String(Xe[0].id):""):o==="CREATE_SECTOR"?(x(""),ue(""),he(!1),ke("CONS"),we(!0),lt(!0),gt(!1),Xt(""),We(""),W("9"),At("5")):o==="EDIT_SECTOR"&&d?(x(ge(d.name||"")),ue(d.code||""),he(!0),ke(ah(d)),we(!1),gt(!1),Xt(String(d.bounds_x??0)),We(String(d.bounds_z??0)),W(String(d.width_3d??9)),At(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&hn((et=xt[0])!=null&&et.id?String(xt[0].id):""))},[t,o,pt,cr]),!t)return null;const Pt=V=>{var et,vt;z(""),J(V),V==="CREATE_UNIT"?(Ee(""),Ie(""),Q(!1),oe("USF"),te(""),de(""),Ce(!0)):V==="EDIT_UNIT"&&l?(Ee(ge(l.name||"")),Ie(l.code||""),Q(!0),oe(l.unit_type||"USF"),te(to(l)),de(ge(l.address||""))):V==="DELETE_UNIT"?k((et=Xe[0])!=null&&et.id?String(Xe[0].id):""):V==="CREATE_SECTOR"?(x(""),ue(""),he(!1),ke("CONS"),we(!0),lt(!0),gt(!1),Xt(""),We(""),W("9"),At("5")):V==="EDIT_SECTOR"&&d?(x(ge(d.name||"")),ue(d.code||""),he(!0),ke(ah(d)),we(!1),gt(!1),Xt(String(d.bounds_x??0)),We(String(d.bounds_z??0)),W(String(d.width_3d??9)),At(String(d.depth_3d??5))):V==="DELETE_SECTOR"&&hn((vt=xt[0])!=null&&vt.id?String(xt[0].id):"")},Ge=async V=>{V.preventDefault(),z(""),Z(!0);try{O==="CREATE_UNIT"?await y({name:X,code:ve,unit_type:Pe,neighborhood:ye,address:ie,create_default_sectors:Oe}):O==="EDIT_UNIT"&&l?await g(l.id,{name:X,code:ve,unit_type:Pe,neighborhood:ye,address:ie}):O==="DELETE_UNIT"&&l?await _(l.id,{target_unit_id:ae?Number(ae):void 0}):O==="CREATE_SECTOR"&&l?await I(l.id,{name:T,code:$,room_theme:be,auto_size:Te,...Te?{}:{width_3d:Number(sn||9),depth_3d:Number(Wt||5)},...q?{}:{bounds_x:ft===""?void 0:Number(ft),bounds_z:Ft===""?void 0:Number(Ft)}}):O==="EDIT_SECTOR"&&d?await A(d.id,{name:T,code:$,room_theme:be,width_3d:Number(sn||9),depth_3d:Number(Wt||5),bounds_x:ft===""?void 0:Number(ft),bounds_z:Ft===""?void 0:Number(Ft)}):O==="DELETE_SECTOR"&&d&&await L(d.id,{target_sector_id:an?Number(an):void 0}),m()}catch(et){z((et==null?void 0:et.message)||"Não foi possível concluir a operação.")}finally{Z(!1)}},ht=O==="EDIT_SECTOR"||O==="DELETE_SECTOR",De={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ge((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ge((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ge((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ge((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ge((d==null?void 0:d.name)||"")}`}[O];return s.jsx(Ev,{onClick:()=>!Y&&m(),children:s.jsxs(jv,{onClick:V=>V.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(Nv,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ge(l.code):"RMM"]}),s.jsx("div",{className:"m-title",children:De})]}),s.jsx(_v,{type:"button",onClick:()=>!Y&&m(),title:"Fechar",children:"✕"})]}),ht?s.jsxs(lh,{children:[s.jsx(Ao,{type:"button",$active:O==="EDIT_SECTOR",onClick:()=>Pt("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(Ao,{type:"button",$danger:!0,$active:O==="DELETE_SECTOR",onClick:()=>Pt("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(lh,{children:[s.jsx(Ao,{type:"button",$active:O==="CREATE_UNIT",onClick:()=>Pt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&s.jsxs(s.Fragment,{children:[s.jsx(Ao,{type:"button",$active:O==="CREATE_SECTOR",onClick:()=>Pt("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(Ao,{type:"button",$active:O==="EDIT_UNIT",onClick:()=>Pt("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(Ao,{type:"button",$danger:!0,$active:O==="DELETE_UNIT",onClick:()=>Pt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(Iv,{onSubmit:Ge,children:[ee&&s.jsx(Ts,{$tone:"danger",children:ee}),(O==="CREATE_UNIT"||O==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs($s,{$cols:"2fr 1fr",children:[s.jsxs(on,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:X,onChange:V=>{const et=V.target.value;Ee(et),!K&&O==="CREATE_UNIT"&&Ie(ih(et,"UNI"))}})]}),s.jsxs(on,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ve,onChange:V=>{Q(!0),Ie(V.target.value.toUpperCase())}})]})]}),s.jsxs($s,{$cols:"1fr 1fr",children:[s.jsxs(on,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:Pe,onChange:V=>oe(V.target.value),children:kv.map(V=>s.jsx("option",{value:V.value,children:V.label},V.value))})]}),s.jsxs(on,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ye,onChange:V=>te(V.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:R.map(V=>s.jsx("option",{value:V},V))})]})]}),s.jsxs(on,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:ie,onChange:V=>de(V.target.value)})]}),O==="CREATE_UNIT"&&s.jsxs(Yc,{children:[s.jsx("input",{type:"checkbox",checked:Oe,onChange:V=>Ce(V.target.checked)}),s.jsx("span",{children:"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]})]}),O==="DELETE_UNIT"&&l&&s.jsxs(s.Fragment,{children:[Xe.length===0?s.jsxs(Ts,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:ge(l.name)}),"."]}):s.jsxs(Ts,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:ge(l.name)})," possui"," ",s.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[Lt," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Xe.length>0&&Lt>0&&s.jsxs(on,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:ae,onChange:V=>k(V.target.value),required:!0,children:Xe.map(V=>s.jsxs("option",{value:V.id,children:["[",V.code,"] ",ge(V.name)]},V.id))})]})]}),(O==="CREATE_SECTOR"||O==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs($s,{$cols:"2fr 1fr",children:[s.jsxs(on,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:T,onChange:V=>{const et=V.target.value;x(et),!H&&O==="CREATE_SECTOR"&&ue(ih(et,"SETOR"))}})]}),s.jsxs(on,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:$,onChange:V=>{he(!0),ue(V.target.value.toUpperCase())}})]})]}),s.jsxs(on,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Define móveis e piso na maquete"})]}),s.jsx($v,{children:Cv.map(V=>s.jsxs(Tv,{type:"button",$selected:be===V.value,onClick:()=>ke(V.value),children:[s.jsx("div",{className:"t-code",children:V.value}),s.jsx("div",{className:"t-name",children:V.label}),s.jsx("div",{className:"t-desc",children:V.desc})]},V.value))})]}),s.jsx(Rv,{type:"button",onClick:()=>gt(V=>!V),children:Qt?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Qt&&s.jsxs(Av,{children:[O==="CREATE_SECTOR"&&s.jsxs(Yc,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:q,onChange:V=>we(V.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),O==="CREATE_SECTOR"&&s.jsxs(Yc,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:Te,onChange:V=>lt(V.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs($s,{$cols:"repeat(2, 1fr)",children:[s.jsxs(on,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:sn,disabled:O==="CREATE_SECTOR"&&Te,onChange:V=>W(V.target.value)})]}),s.jsxs(on,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Wt,disabled:O==="CREATE_SECTOR"&&Te,onChange:V=>At(V.target.value)})]})]}),(!q||O==="EDIT_SECTOR")&&s.jsxs($s,{$cols:"repeat(2, 1fr)",children:[s.jsxs(on,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:ft,placeholder:"-4.5, 4.5, 13.5...",onChange:V=>Xt(V.target.value)})]}),s.jsxs(on,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Ft,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:V=>We(V.target.value)})]})]})]})]}),O==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[xt.length===0&&Rt>0?s.jsxs(Ts,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:ge(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[Rt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(Ts,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:ge(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:ge((l==null?void 0:l.name)||"")}),"?",Rt>0?` Os ${Rt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),xt.length>0&&Rt>0&&s.jsxs(on,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:an,onChange:V=>hn(V.target.value),required:!0,children:xt.map(V=>s.jsxs("option",{value:V.id,children:["[",V.code,"] ",ge(V.name)]},V.id))})]})]}),s.jsxs(Lv,{children:[s.jsx(ch,{type:"button",onClick:()=>!Y&&m(),disabled:Y,children:"Cancelar"}),s.jsx(ch,{type:"submit",$variant:O==="DELETE_UNIT"||O==="DELETE_SECTOR"?"danger":"primary",disabled:Y||O==="DELETE_UNIT"&&Xe.length===0||O==="DELETE_SECTOR"&&xt.length===0&&Rt>0,children:Y?"Processando...":O==="CREATE_UNIT"?"Criar Unidade":O==="EDIT_UNIT"?"Salvar Unidade":O==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":O==="CREATE_SECTOR"?"Criar Setor 3D":O==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Ov=C.lazy(()=>Gs(()=>import("./DigitalTwin3D-C9eG1T_C.js"),__vite__mapDeps([0,1])).then(t=>({default:t.DigitalTwin3D}))),Mv=C.lazy(()=>Gs(()=>import("./ModelShowcase-CA0YEsKE.js"),__vite__mapDeps([2,1]))),zv=C.lazy(()=>Gs(()=>import("./InventoryView-CbM8wB-G.js"),[]).then(t=>({default:t.InventoryView}))),Fv=C.lazy(()=>Gs(()=>import("./MonitoringAuditView-CqdlRxbj.js"),[]).then(t=>({default:t.MonitoringAuditView}))),Dv=C.lazy(()=>Gs(()=>import("./SettingsView-DLo6C4We.js"),[]).then(t=>({default:t.SettingsView}))),Bv={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function im(t){return String(t||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function Hv(t){const o=im(t).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const Uv=E.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Vv=E.header`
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
  gap: 12px;
`,Wv=E.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,ma=E.button`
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
`,Gv=E.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.bgCanvas};
`,Yv=E.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,qv=E.div`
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
`,uh=E.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:t})=>t||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Kv=E.nav`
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
`;const Qv=E.div`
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
`;const ga=E.button`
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
`,Xv=E.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,Ro=E.span`
  width: 1px;
  height: 20px;
  background: ${({theme:t})=>t.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,Jv=E.div`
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
`,Zv=E.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,eb=E.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,tb=E.div`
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
`,nb=E.button`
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
`,rb=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,qc=E.button`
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
`,ob=E.div`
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
`,sb=E.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,ib=E.button`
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
`,ab=E.aside`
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
`,Kc=E.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Qc=E.div`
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
`,lb=E.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,xa=E.div`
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
`,Xc=E.button`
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
`,ya=E.button`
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
`,cb=E.div`
  display: flex;
  flex-direction: column;
`,ub=E.div`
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
`,db=E.button`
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
`,dh=E.p`
  font-size: 0.76rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  line-height: 1.45;
`,fb=E.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,pb=E.button`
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
`,hb=E.footer`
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
`,mb=E.div`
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
`,gb=E.button`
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
`,xb=E.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,yb=E.div`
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
`,vb=E.button`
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
`,bb=E.button`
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
`,vu=E.div`
  position: fixed;
  inset: 0;
  background: ${({theme:t})=>t.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,fh=86400;function Jc(t,o){if(!t)return{isInactive24h:!1,mode:null,seconds:0};const a=t.health_status==="OFFLINE",l=t.last_seen_at?Math.max(0,Math.floor((o-new Date(t.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(t.idle_seconds||0)));return a&&l>=fh?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!a&&d>=fh?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:a?l:d}}function Lo(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return`${o}s`;const a=Math.floor(o/60);if(a<60)return`${a}m`;const l=Math.floor(a/60);return l<24?`${l}h ${a%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const bu="rmm.authToken";function ph(){try{return window.sessionStorage.getItem(bu)||null}catch{return null}}function Zc(t){try{t?window.sessionStorage.setItem(bu,t):window.sessionStorage.removeItem(bu)}catch{}}function wb(){const t=C.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return t?s.jsxs(Ca,{theme:le,children:[s.jsx(Ea,{}),s.jsx(C.Suspense,{fallback:s.jsx(vu,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(Mv,{angle:t.angle})})]}):s.jsx(Sb,{})}function Sb(){var tt,Mn,cn;const[t,o]=C.useState({token:null,user:null,checking:!0}),[a,l]=C.useState(""),[d,p]=C.useState({open:!1,busy:!1,resultMsg:""}),[m,y]=C.useState([]),[g,_]=C.useState(1),[I,A]=C.useState([]),[L,O]=C.useState("MAP"),[J,Y]=C.useState(null),[Z,ee]=C.useState(null),[z,X]=C.useState(null),[Ee,ve]=C.useState(null),[Ie,K]=C.useState(null),[Q,Pe]=C.useState([]),[oe,ye]=C.useState([]),[te,ie]=C.useState([]),[de,Oe]=C.useState(!1),[Ce,ae]=C.useState("ISO"),[k,R]=C.useState("PIXEL"),[T,x]=C.useState("ALL"),[$,ue]=C.useState(null),[H,he]=C.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[be,ke]=C.useState(""),[q,we]=C.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[Te,lt]=C.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),Qt=C.useRef(g),gt=C.useRef(z);C.useEffect(()=>{Qt.current=g},[g]),C.useEffect(()=>{gt.current=z},[z]);const[ft,Xt]=C.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});C.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",ft||"ALL")}catch{}},[ft]),C.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",q?"1":"0")}catch{}},[q]),C.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",H?"1":"0")}catch{}},[H]),C.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Te?"1":"0")}catch{}},[Te]);const[Ft,We]=C.useState(Date.now()),[sn,W]=C.useState(()=>Date.now()),[Wt,At]=C.useState({furniture:!0,labels:!0}),[an,hn]=C.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Xe=C.useCallback((w="")=>{const ne=ph();ne&&Ze.logout(ne),Zc(null),o({token:null,user:null,checking:!1}),Oe(!1),y([]),A([]),O("MAP"),K(null),Pe([]),ie([]),l(w)},[]),xt=C.useCallback(async()=>{if(t.token)try{await Ze.downloadAgentInstaller(t.token)}catch(w){(w==null?void 0:w.status)===401&&Xe("Sua sessão expirou. Faça login novamente.")}},[t.token,Xe]),Rt=C.useCallback(async(w,ne)=>{const P=await Ze.login(w,ne);return Zc(P.token),l(""),o({token:P.token,user:P.user,checking:!1}),P},[]);C.useEffect(()=>{const w=ph();if(!w){o({token:null,user:null,checking:!1});return}Ze.getMe(w).then(ne=>{o({token:w,user:ne.user,checking:!1})}).catch(()=>{Zc(null),o({token:null,user:null,checking:!1})})},[]);const Lt=((tt=t.user)==null?void 0:tt.role)==="ADMIN_N2"||((Mn=t.user)==null?void 0:Mn.role)==="TECH_N1",pt=(w,ne=null)=>{hn({isOpen:!0,mode:w,targetSector:ne})},cr=()=>{hn(w=>({...w,isOpen:!1}))};C.useEffect(()=>{const w=setInterval(()=>We(Date.now()),1e3),ne=setInterval(()=>W(Date.now()),3e4);return()=>{clearInterval(w),clearInterval(ne)}},[]);const Pt=w=>{At(ne=>({...ne,[w]:!ne[w]}))},Ge=C.useCallback(async(w,ne,P)=>{var B;try{const[me,Ye,Ae,pr]=await Promise.all([Ze.getUnits(w),Ze.getMachines(w),Ze.getTaskCatalog(w),Ze.getAlerts(w)]),_t=Ye.machines||[],qe=_t.filter(Cn=>Number(Cn.unit_id)===Number(ne));y(me.units||[]),A(_t),ye(Ae.tasks||[]),ie(pr.alerts||[]);const zr=P&&qe.some(Cn=>Cn.id===Number(P))?P:((B=qe[0])==null?void 0:B.id)||null;if(zr){const[Cn,io]=await Promise.all([Ze.getMachineDiagnostics(w,zr),Ze.getMachineMessages(w,zr).catch(()=>({messages:[]}))]);K(Cn),Pe(io.messages||[])}else K(null),Pe([])}catch(me){if((me==null?void 0:me.status)===401){Xe("Sua sessão expirou. Faça login novamente.");return}throw me}},[Xe]);C.useEffect(()=>{t.token&&Ze.getAgentVersionInfo().then(w=>Y(w)).catch(()=>{})},[t.token]),C.useEffect(()=>{if(!t.token)return;const w=t.token,ne=iy(w,{onConnect:()=>Oe(!0),onDisconnect:()=>Oe(!1),onMachineUpdated:P=>{const B=Number(Qt.current),me=Number(P.unit_id),Ye=B>0&&me===B;A(Ae=>Ae.some(_t=>_t.id===P.id)?Ae.map(_t=>_t.id===P.id?P:_t):[...Ae,P]),K(Ae=>!Ae||!Ae.machine?Ae:Ae.machine.id===P.id?Ye?{...Ae,machine:P}:null:Ae),Ze.getUnits(w).then(Ae=>y(Ae.units||[])).catch(()=>{})},onMachineDeleted:({id:P})=>{A(B=>B.filter(me=>me.id!==Number(P))),K(B=>{var me;return((me=B==null?void 0:B.machine)==null?void 0:me.id)===Number(P)?null:B}),Ze.getUnits(w).then(B=>y(B.units||[])).catch(()=>{})},onAlertTriggered:P=>{ie(B=>[P,...B.filter(me=>me.id!==P.id).slice(0,99)])},onTaskUpdated:P=>{const B=gt.current;P&&P.machine_id&&K(me=>{var _t;if(!me||Number((_t=me.machine)==null?void 0:_t.id)!==Number(P.machine_id))return me;const Ye=me.tasks||[],pr=Ye.some(qe=>qe.task_id===P.task_id)?Ye.map(qe=>qe.task_id===P.task_id?P:qe):[P,...Ye];return{...me,tasks:pr}}),P!=null&&P.machine_id&&Number(P.machine_id)===Number(B)&&Ze.getMachineDiagnostics(w,P.machine_id).then(me=>{Number(gt.current)===Number(P.machine_id)&&K(me)}).catch(()=>{})},onAgentMessage:P=>{if(!P||!P.machine_id)return;const B=Number(P.machine_id);A(Ye=>Ye.map(Ae=>Number(Ae.id)!==B?Ae:P.direction==="CLIENT_TO_SERVER"?{...Ae,pending_messages_count:Math.max(0,Number(Ae.pending_messages_count||0))+1,last_client_message_at:P.created_at||new Date().toISOString(),last_client_message_id:P.id||Ae.last_client_message_id||null}:P.direction==="SERVER_TO_CLIENT"?{...Ae,pending_messages_count:0}:Ae));const me=Number(gt.current);!me||B!==me||Pe(Ye=>P.id!==void 0&&Ye.some(Ae=>Ae.id===P.id)?Ye:[...Ye,P])},onUnitsUpdated:P=>{Array.isArray(P==null?void 0:P.units)&&y(P.units)},onAuditCreated:P=>{P&&P.id&&ee(P)}});return()=>{ne.close()}},[t.token]),C.useEffect(()=>{if(!t.token)return;Ge(t.token,g,z).catch(()=>{});const w=setInterval(()=>{Ge(t.token,g,z).catch(()=>{})},12e3);return()=>clearInterval(w)},[t.token,g,z,Ge]),C.useEffect(()=>{m.length>0&&!m.some(w=>w.id===Number(g))&&(_(m[0].id),ve(null),X(null),K(null))},[m,g]);const ht=C.useMemo(()=>I.filter(w=>Number(w.unit_id)===Number(g)),[I,g]),De=m.find(w=>w.id===Number(g))||m[0],ln=ht.find(w=>w.id===Number(z))||ht[0]||null,V=C.useMemo(()=>((De==null?void 0:De.sectors)||[]).find(w=>w.id===Number(Ee))||null,[De,Ee]),et=C.useMemo(()=>{const w=te.filter(P=>P.status!=="RESOLVED").length,ne=I.filter(P=>Jc(P,Ft).isInactive24h?!te.some(me=>Number(me.machine_id)===Number(P.id)&&me.metric_name==="INACTIVITY_24H"&&me.status!=="RESOLVED"):!1).length;return w+ne},[te,I,Ft]),vt=sn,Fe=C.useMemo(()=>av(ht,vt),[ht,vt]),qn=C.useMemo(()=>{let w=ht;if(T!=="ALL"&&(w=w.filter(P=>iv(P,T,vt))),!be.trim())return w;const ne=be.toLowerCase();return w.filter(P=>String(P.hostname||"").toLowerCase().includes(ne)||String(P.ip_address||"").toLowerCase().includes(ne)||String(P.sector_name||"").toLowerCase().includes(ne))},[ht,T,vt,be]),ur=m.reduce((w,ne)=>{var P,B,me,Ye,Ae;return{total:w.total+(((P=ne.summary)==null?void 0:P.total)||0),NORMAL:w.NORMAL+(((B=ne.summary)==null?void 0:B.NORMAL)||0),WARNING:w.WARNING+(((me=ne.summary)==null?void 0:me.WARNING)||0),CRITICAL:w.CRITICAL+(((Ye=ne.summary)==null?void 0:Ye.CRITICAL)||0),OFFLINE:w.OFFLINE+(((Ae=ne.summary)==null?void 0:Ae.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Pn(w){const ne=await Ze.dispatchAuthorizedTask(t.token,w);return await Ge(t.token,g,w.machineId),ne}async function On(w,ne){return(await Ze.getApprovedPrinters(t.token,w,ne)).printers||[]}async function Kn(w){const ne=await Ze.refreshMachineTelemetryNow(t.token,w);return await Ge(t.token,g,w),ne}async function ro(w){const ne=await Ze.updateMachineAgent(t.token,w);return await Ge(t.token,g,w),ne}async function oo(){p(w=>({...w,busy:!0,resultMsg:""}));try{const w=await Ze.updateAllAgents(t.token);await Ge(t.token,g,z),p({open:!0,busy:!1,resultMsg:w.message||"Ordem de atualização enviada para todas as máquinas."})}catch(w){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${w.message}`})}}async function so(w,ne){const P=await Ze.sendMachineMessage(t.token,w,ne);return await Ge(t.token,g,w),P}async function dr(w,{unitId:ne,sectorId:P}){const B=await Ze.updateMachineLocation(t.token,w,{unitId:ne,sectorId:P}),me=L==="MAP"?Number(ne):g;return L==="MAP"&&_(Number(ne)),await Ge(t.token,me,w),B}async function Qn(w,ne){const P=await Ze.revokeMachine(t.token,w,ne,ne?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Ge(t.token,g,z),P}function fr(w){w&&(w.unit_id&&_(Number(w.unit_id)),X(Number(w.id)),ve(null),ae("FOCUS"),O("MAP"))}const M=C.useCallback(w=>{w&&(X(w.id),ve(null),ae("FOCUS"))},[]),re=C.useCallback(w=>{w&&(X(w.id),ve(null),ae("FOCUS"),ue({tab:"CHAT",nonce:Date.now()}))},[]);async function Se(w){await Ze.deleteMachine(t.token,w),X(null),await Ge(t.token,g,null)}async function Be(w){var B;const ne=await Ze.createUnit(t.token,w);Array.isArray(ne.units)&&y(ne.units);const P=((B=ne.unit)==null?void 0:B.id)||g;if(ne.unit&&ft!=="ALL"){const me=Ra(ne.unit);me!==ft&&Xt(me)}return _(P),X(null),ve(null),K(null),ae("ISO"),await Ge(t.token,P,null),ne}async function rt(w,ne){const P=await Ze.updateUnit(t.token,w,ne);return Array.isArray(P.units)&&y(P.units),await Ge(t.token,g,z),P}async function Ct(w,ne){var Ye;const P=await Ze.deleteUnit(t.token,w,ne),B=Array.isArray(P.units)?P.units:[];y(B);const me=P.target_unit_id||((Ye=B[0])==null?void 0:Ye.id)||1;return _(me),X(null),ve(null),K(null),ae("ISO"),await Ge(t.token,me,null),P}async function Dt(w,ne){var B;const P=await Ze.createSector(t.token,w,ne);return Array.isArray(P.units)&&y(P.units),(B=P.sector)!=null&&B.id&&(ve(P.sector.id),ae("SECTOR")),await Ge(t.token,g,z),P}async function Gt(w,ne){const P=await Ze.updateSector(t.token,w,ne);return Array.isArray(P.units)&&y(P.units),await Ge(t.token,g,z),P}async function kn(w,ne){const P=await Ze.deleteSector(t.token,w,ne);return Array.isArray(P.units)&&y(P.units),Number(Ee)===Number(w)&&(ve(null),ae("ISO")),await Ge(t.token,g,z),P}return t.checking?s.jsxs(Ca,{theme:le,children:[s.jsx(Ea,{}),s.jsx(vu,{children:"Validando sessão Pulso RMM..."})]}):!t.token||!t.user?s.jsxs(Ca,{theme:le,children:[s.jsx(Ea,{}),s.jsx(y1,{onAuthenticated:Rt,sessionNotice:a})]}):s.jsxs(Ca,{theme:le,children:[s.jsx(Ea,{}),L==="MAP"&&(k==="PIXEL"?s.jsx(Iy,{activeUnit:De,machines:ht,selectedMachine:ln,selectedSector:V,onSelectMachine:w=>{X(w.id),ve(null)}}):s.jsx(C.Suspense,{fallback:s.jsx(vu,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(Ov,{activeUnit:De,machines:ht,selectedMachine:ln,selectedSector:V,activeFilter:T,nowTimestamp:vt,cameraMode:Ce,roomVariant:b1(),sceneLayers:Wt,onUserOrbit:()=>{Ce!=="FREE"&&ae("FREE")},onSelectMachine:M,onOpenMachineChat:re})})),s.jsxs(Uv,{children:[s.jsxs(Vv,{children:[s.jsxs(qv,{children:[s.jsx(pu,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(uh,{$color:de?le.colors.status.NORMAL:le.colors.status.WARNING}),s.jsx("span",{children:de?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(Ro,{"aria-hidden":"true"}),s.jsxs(Wv,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs(ma,{type:"button",$active:L==="MAP","aria-current":L==="MAP"?"page":void 0,onClick:()=>O("MAP"),children:[s.jsx(qy,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs(ma,{type:"button",$active:L==="INVENTORY","aria-current":L==="INVENTORY"?"page":void 0,onClick:()=>O("INVENTORY"),children:[s.jsx(Ky,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs(ma,{type:"button",$active:L==="MONITORING","aria-current":L==="MONITORING"?"page":void 0,onClick:()=>O("MONITORING"),children:[s.jsx(Qy,{size:13}),s.jsx("span",{children:"Monitoramento"}),et>0&&s.jsx("span",{className:"m-badge",children:et})]}),s.jsxs(ma,{type:"button",$active:L==="SETTINGS","aria-current":L==="SETTINGS"?"page":void 0,onClick:()=>O("SETTINGS"),children:[s.jsx(Xy,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),L==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(Ro,{"aria-hidden":"true"}),s.jsxs(Kv,{"aria-label":"Unidades de Saúde",children:[s.jsx(Sv,{units:m,selectedUnitId:g,neighborhoodFilter:ft,onNeighborhoodFilterChange:Xt,onSelectUnit:w=>{_(w),X(null),ve(null),x("ALL"),K(null),ae("ISO")}}),Lt&&s.jsxs(Qv,{children:[s.jsx(ga,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>pt("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(zp,{size:14})}),De&&s.jsx(ga,{type:"button",$iconOnly:!0,onClick:()=>pt("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Fp,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(Xv,{children:[s.jsxs(ga,{type:"button",onClick:xt,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx($y,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((cn=t.user)==null?void 0:cn.role)==="ADMIN_N2"&&s.jsxs(ga,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(rm,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(Ro,{"aria-hidden":"true"}),s.jsxs(Jv,{title:t.user.email,children:[s.jsx("span",{className:"u-avatar",children:Hv(t.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:im(t.user.name)}),s.jsx("span",{className:"u-role",children:Bv[t.user.role]||t.user.role})]}),s.jsx(ya,{type:"button",$danger:!0,onClick:()=>Xe(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(Ty,{size:14})})]})]})]}),L==="MAP"?s.jsxs(Zv,{children:[s.jsxs(eb,{children:[s.jsx(ob,{children:H?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:le.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:le.colors.textSecondary,padding:"0 8px"},children:k==="PIXEL"?"Pixel Art":`3D · ${Ce}`}),s.jsxs(Un,{type:"button",onClick:()=>he(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(Ta,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsxs(Un,{type:"button",$active:k==="PIXEL",onClick:()=>R("PIXEL"),title:"Planta isométrica em Pixel Art",children:[s.jsx(Dy,{size:13}),s.jsx("span",{children:"Pixel Art"})]}),s.jsxs(Un,{type:"button",$active:k==="3D",onClick:()=>R("3D"),title:"Maquete tridimensional interativa",children:[s.jsx(Fy,{size:13}),s.jsx("span",{children:"3D"})]}),k==="3D"&&s.jsxs(s.Fragment,{children:[s.jsx(Ro,{"aria-hidden":"true"}),s.jsx(Un,{type:"button",$active:Ce==="ISO",onClick:()=>{ve(null),ae("ISO")},children:"ISO"}),s.jsx(Un,{type:"button",$active:Ce==="TOP",onClick:()=>ae("TOP"),children:"Topo"}),s.jsx(Un,{type:"button",$active:Ce==="FOCUS",onClick:()=>ae("FOCUS"),children:"Foco"}),s.jsx(Un,{type:"button",$active:Ce==="ORBIT",onClick:()=>ae(w=>w==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da maquete",children:"360°"}),s.jsx(Ro,{"aria-hidden":"true"}),s.jsxs(Un,{type:"button",$active:Wt.furniture,onClick:()=>Pt("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(Oy,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(Un,{type:"button",$active:Wt.labels,onClick:()=>Pt("labels"),title:"Alternar rótulos das estações",children:[s.jsx(My,{size:13}),s.jsx("span",{children:"Rótulos"})]})]}),s.jsx(Ro,{"aria-hidden":"true"}),s.jsx(Un,{type:"button",onClick:()=>he(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(Ta,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!H||T!=="ALL")&&s.jsxs(tb,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[sv.filter(w=>w.id!=="IDLE"||Fe.supportsIdleCount>0||Fe.idle>0).map(w=>{const ne={ALL:Fe.total,ONLINE:Fe.online,WARNING:Fe.warning,CRITICAL:Fe.critical,OFFLINE:Fe.offline,OFFLINE_24H:Fe.offline24h,IDLE:Fe.idle,MESSAGES:Fe.withMessages},P={ALL:{dot:le.colors.textSecondary,tone:le.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:dt.NORMAL.accent,tone:dt.NORMAL.text,bg:dt.NORMAL.pillBg},WARNING:{dot:dt.WARNING.accent,tone:dt.WARNING.text,bg:dt.WARNING.pillBg},CRITICAL:{dot:dt.CRITICAL.accent,tone:dt.CRITICAL.text,bg:dt.CRITICAL.pillBg},OFFLINE:{dot:dt.OFFLINE.accent,tone:dt.OFFLINE.text,bg:dt.OFFLINE.pillBg},OFFLINE_24H:{dot:dt.OFFLINE_24H.accent,tone:dt.OFFLINE_24H.text,bg:dt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ms,tone:Ms,bg:"rgba(15, 118, 110, 0.12)"}},B=P[w.id]||P.ALL,me=ne[w.id]??0,Ye=T===w.id;return s.jsxs(nb,{type:"button","data-map-filter":w.id,$active:Ye,$zero:me===0&&w.id!=="ALL",$dot:B.dot,$tone:B.tone,$activeBg:B.bg,"aria-pressed":Ye,onClick:()=>x(Ae=>Ae===w.id&&w.id!=="ALL"?"ALL":w.id),children:[w.id==="MESSAGES"?s.jsx(Aa,{size:11}):w.id==="OFFLINE_24H"?s.jsx(Ws,{size:11}):w.id==="IDLE"?s.jsx(Bp,{size:11}):w.id==="CRITICAL"?s.jsx(Jy,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:w.label}),s.jsx("span",{className:"f-cnt",children:me})]},w.id)}),T!=="ALL"&&s.jsxs(Xc,{type:"button",onClick:()=>x("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Dp,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(sb,{children:[(()=>{const ne=[...ht.map(B=>({machine:B,info:Jc(B,Ft)})).filter(({info:B})=>B.isInactive24h).filter(({machine:B})=>!te.some(me=>Number(me.machine_id)===Number(B.id)&&me.metric_name==="INACTIVITY_24H"&&me.status!=="RESOLVED")).map(({machine:B,info:me})=>({id:`live-inact-${B.id}`,machine_id:B.id,hostname:B.hostname,unit_name:B.unit_name||(De==null?void 0:De.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:me.mode==="OFFLINE"?`Sem comunicação há ${Lo(me.seconds)} (>24h).`:`Ligado sem interação há ${Lo(me.seconds)} (>24h).`})),...te],P=ne.filter(B=>B.status!=="RESOLVED").length;return Te?s.jsxs(ib,{type:"button",onClick:()=>lt(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(zy,{size:15}),s.jsx("span",{children:"Painel"}),P>0&&s.jsx("span",{className:"alert-pill",children:P})]}):s.jsxs(ab,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(Kc,{children:[s.jsxs(Qc,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${ur.total} PCs`,children:[Fe.total," PCs"]}),s.jsx(ya,{type:"button",onClick:()=>lt(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(Mu,{size:14})})]})]}),s.jsxs(lb,{children:[s.jsxs(xa,{$color:le.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:Fe.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(xa,{$color:le.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:Fe.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(xa,{$color:le.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:Fe.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(xa,{$color:le.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:Fe.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Fe.offline24h>0||Fe.totalPendingMessages>0||Fe.idle>0)&&s.jsxs(rb,{children:[Fe.offline24h>0&&s.jsxs(qc,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>x(B=>B==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(Ws,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:Fe.offline24h})]})]}),Fe.totalPendingMessages>0&&s.jsxs(qc,{type:"button",$color:Ms,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>x(B=>B==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(Aa,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:Fe.totalPendingMessages})]})]}),Fe.idle>0&&s.jsxs(qc,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>x(B=>B==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(Bp,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:Fe.idle})]})]})]})]}),s.jsxs(Kc,{children:[s.jsxs(Qc,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",((De==null?void 0:De.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[Ee&&s.jsxs(Xc,{type:"button",onClick:()=>{ve(null),ae("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Dp,{size:12}),s.jsx("span",{children:"Geral"})]}),Lt&&De&&s.jsxs(Xc,{type:"button",onClick:()=>pt("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(zp,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),((De==null?void 0:De.sectors)||[]).length===0?s.jsxs(dh,{children:["Nenhum setor cadastrado."," ",Lt&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(cb,{children:((De==null?void 0:De.sectors)||[]).map(B=>{const me=ht.filter(Ae=>Number(Ae.sector_id)===Number(B.id)),Ye=Ee===B.id;return s.jsxs(ub,{$selected:Ye,onClick:()=>{Ye?(ve(null),ae("ISO")):(ve(B.id),ae("SECTOR"))},title:`Filtrar e aproximar no setor ${ge(B.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:ge(B.name)}),s.jsx("div",{className:"s-code",children:B.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:me.length}),Lt&&s.jsxs("div",{className:"s-controls",children:[s.jsx(ya,{type:"button",title:`Editar setor ${ge(B.name)}`,"aria-label":`Editar setor ${ge(B.name)}`,onClick:Ae=>{Ae.stopPropagation(),pt("EDIT_SECTOR",B)},children:s.jsx(Fp,{size:13})}),s.jsx(ya,{type:"button",$danger:!0,title:`Excluir setor ${ge(B.name)}`,"aria-label":`Excluir setor ${ge(B.name)}`,onClick:Ae=>{Ae.stopPropagation(),pt("DELETE_SECTOR",B)},children:s.jsx(hu,{size:13})})]})]})]},B.id)})})]}),s.jsxs(Kc,{children:[s.jsxs(Qc,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[P," ",P===1?"ativo":"ativos"]})]}),ne.length===0?s.jsx(dh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):ne.slice(0,5).map(B=>s.jsxs(db,{type:"button",$severity:B.severity,$clickable:!!B.machine_id,onClick:()=>{B.machine_id&&(X(Number(B.machine_id)),ae("FOCUS"))},title:B.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:ge(B.hostname||`PC #${B.machine_id}`)}),s.jsx("span",{className:"a-tag",children:B.metric_name==="INACTIVITY_24H"&&B.status!=="RESOLVED"?"Inativo >24h":B.status||B.severity})]}),s.jsx("div",{className:"a-msg",children:ge(B.message)}),s.jsxs("div",{className:"a-meta",children:[ge(B.unit_name||""),B.external_ticket_id?` · #${B.external_ticket_id}`:""]})]},B.id||B.incident_key))]})]})})(),s.jsx(rv,{diagnostics:Ie,units:m,chatMessages:Q,taskCatalog:oe,currentUser:t.user||{name:"Operador",role:"VIEWER"},requestedTab:$,onDispatchTask:Pn,onLoadPrinters:On,onRefreshTelemetryNow:Kn,onUpdateMachineAgent:ro,onSendMessage:so,onUpdateLocation:dr,onDeleteMachine:Se,onFocusCamera:()=>ae("FOCUS")})]}),s.jsxs(fb,{children:[s.jsxs(pb,{type:"button",$collapsed:q,onClick:()=>we(w=>!w),"aria-expanded":!q,"aria-controls":"rmm-bottom-dock","aria-label":q?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(Ta,{size:13})}),s.jsx("span",{children:q?`${ht.length} ${ht.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(hb,{id:"rmm-bottom-dock",$collapsed:q,"aria-hidden":q,children:[s.jsxs(mb,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:ge((De==null?void 0:De.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[qn.length," de ",ht.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(om,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:be,onChange:w=>ke(w.target.value)})]})]}),qn.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:le.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:xt,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:le.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),qn.map(w=>{const ne=le.colors.status[w.health_status]||le.colors.status.NORMAL,P=(ln==null?void 0:ln.id)===w.id,B=Math.min(100,Math.max(0,Number(w.cpu_usage_pct||0))),me=Math.min(100,Math.max(0,Number(w.ram_usage_pct||0))),Ye=Math.min(100,Math.max(0,Number(w.disk_usage_pct||0))),Ae=Math.max(0,Math.floor(Number(w.idle_seconds||0))),pr=Tu(w.agent_version,"2.3.0"),_t=Jc(w,Ft),qe=w.last_seen_at?Math.max(0,Math.floor((Ft-new Date(w.last_seen_at).getTime())/1e3)):0,zr=_t.isInactive24h?`Inativo >24h (${Lo(_t.seconds)})`:w.health_status==="OFFLINE"?`Desligado há ${Lo(qe)}`:pr?`Ativo (${w.agent_version||"2.2.0"})`:Ae<180?`Em uso (${Lo(Ae)})`:`Ocioso há ${Lo(Ae)}`,Cn=_t.isInactive24h?le.colors.status.CRITICAL:w.health_status==="OFFLINE"?le.colors.status.OFFLINE:Ae<180?le.colors.status.NORMAL:le.colors.status.WARNING,io=w.health_status==="NORMAL"?"Online":w.health_status==="WARNING"?"Atenção":w.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(gb,{type:"button",$selected:P,$inact:_t.isInactive24h,$prnOk:!!w.spooler_running,onClick:()=>{X(w.id),ae("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(uh,{$color:ne}),w.sector_code]}),s.jsx("span",{children:io})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:w.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(w.pending_messages_count||0)>0&&s.jsxs("span",{title:`${w.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ms,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(Aa,{size:10}),w.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:w.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(Fo,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",B.toFixed(0),"% · RAM ",me.toFixed(0),"% · ",w.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:Cn},children:[_t.isInactive24h&&s.jsx(Ma,{size:12}),s.jsx("span",{children:zr})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${B.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${B}%`,background:le.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${me.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${me}%`,background:le.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${Ye.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${Ye}%`,background:le.colors.status.OFFLINE}})})]})]},w.id)})]})]})]}):s.jsx(Gv,{children:s.jsxs(C.Suspense,{fallback:s.jsx(Yv,{children:"Carregando módulo..."}),children:[L==="INVENTORY"&&s.jsx(zv,{token:t.token,units:m,allMachines:I,currentUser:t.user,latestAgentVersion:(J==null?void 0:J.latest_version)||"2.7.0-native-exe",onOpenMachineInMap:fr,onUpdateLocation:dr,onRevokeMachine:Qn,onRefreshFleet:()=>Ge(t.token,g,z)}),L==="MONITORING"&&s.jsx(Fv,{token:t.token,units:m,allMachines:I,alerts:te,currentUser:t.user,latestAuditEvent:Z,onOpenMachineInMap:fr,onRefreshFleet:()=>Ge(t.token,g,z)}),L==="SETTINGS"&&s.jsx(Dv,{token:t.token,currentUser:t.user,allMachines:I,agentInfo:J,onDownloadAgent:xt,onRevokeMachine:Qn})]})})]}),s.jsx(Pv,{isOpen:an.isOpen,initialMode:an.mode,units:m,activeUnit:De,targetSector:an.targetSector,machines:ht,onClose:cr,onCreateUnit:Be,onUpdateUnit:rt,onDeleteUnit:Ct,onCreateSector:Dt,onUpdateSector:Gt,onDeleteSector:kn}),d.open&&s.jsx(xb,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(yb,{onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[ur.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(bb,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(vb,{type:"button",disabled:d.busy,onClick:oo,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}ng.createRoot(document.getElementById("root")).render(s.jsx(zt.StrictMode,{children:s.jsx(wb,{})}));export{sa as A,xu as B,Fp as C,Uy as D,Eb as E,Os as F,Ze as G,ha as H,Bp as I,Cb as J,kb as K,Hy as L,Ms as M,Oo as N,By as O,zp as P,hu as Q,zt as R,_b as S,$b as a,Aa as b,Ib as c,sm as d,Jy as e,ge as f,E as g,Ma as h,Ws as i,s as j,yu as k,Nb as l,iv as m,ng as n,wu as o,Y0 as p,Ra as q,C as r,to as s,Tu as t,gu as u,$y as v,jb as w,Oy as x,om as y,Vn as z};
