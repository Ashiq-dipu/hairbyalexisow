(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))u(m);new MutationObserver(m=>{for(const p of m)if(p.type==="childList")for(const E of p.addedNodes)E.tagName==="LINK"&&E.rel==="modulepreload"&&u(E)}).observe(document,{childList:!0,subtree:!0});function r(m){const p={};return m.integrity&&(p.integrity=m.integrity),m.referrerPolicy&&(p.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?p.credentials="include":m.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function u(m){if(m.ep)return;m.ep=!0;const p=r(m);fetch(m.href,p)}})();function Dy(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Pc={exports:{}},Hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xv;function By(){if(Xv)return Hl;Xv=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function r(u,m,p){var E=null;if(p!==void 0&&(E=""+p),m.key!==void 0&&(E=""+m.key),"key"in m){p={};for(var A in m)A!=="key"&&(p[A]=m[A])}else p=m;return m=p.ref,{$$typeof:o,type:u,key:E,ref:m!==void 0?m:null,props:p}}return Hl.Fragment=c,Hl.jsx=r,Hl.jsxs=r,Hl}var Qv;function Ry(){return Qv||(Qv=1,Pc.exports=By()),Pc.exports}var z=Ry(),Fc={exports:{}},be={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function Hy(){if(Kv)return be;Kv=1;var o=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),E=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),f=Symbol.for("react.activity"),g=Symbol.for("react.view_transition"),$=Symbol.iterator;function K(h){return h===null||typeof h!="object"?null:(h=$&&h[$]||h["@@iterator"],typeof h=="function"?h:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j=Object.assign,I={};function ae(h,Y,ee){this.props=h,this.context=Y,this.refs=I,this.updater=ee||R}ae.prototype.isReactComponent={},ae.prototype.setState=function(h,Y){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,Y,"setState")},ae.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function ne(){}ne.prototype=ae.prototype;function Te(h,Y,ee){this.props=h,this.context=Y,this.refs=I,this.updater=ee||R}var xe=Te.prototype=new ne;xe.constructor=Te,j(xe,ae.prototype),xe.isPureReactComponent=!0;var we=Array.isArray;function fe(){}var oe={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function G(h,Y,ee){var le=ee.ref;return{$$typeof:o,type:h,key:Y,ref:le!==void 0?le:null,props:ee}}function V(h,Y){return G(h.type,Y,h.props)}function W(h){return typeof h=="object"&&h!==null&&h.$$typeof===o}function re(h){var Y={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(ee){return Y[ee]})}var pe=/\/+/g;function ie(h,Y){return typeof h=="object"&&h!==null&&h.key!=null?re(""+h.key):Y.toString(36)}function U(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(fe,fe):(h.status="pending",h.then(function(Y){h.status==="pending"&&(h.status="fulfilled",h.value=Y)},function(Y){h.status==="pending"&&(h.status="rejected",h.reason=Y)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function Z(h,Y,ee,le,he){var Se=typeof h;(Se==="undefined"||Se==="boolean")&&(h=null);var ye=!1;if(h===null)ye=!0;else switch(Se){case"bigint":case"string":case"number":ye=!0;break;case"object":switch(h.$$typeof){case o:case c:ye=!0;break;case T:return ye=h._init,Z(ye(h._payload),Y,ee,le,he)}}if(ye)return he=he(h),ye=le===""?"."+ie(h,0):le,we(he)?(ee="",ye!=null&&(ee=ye.replace(pe,"$&/")+"/"),Z(he,Y,ee,"",function(ke){return ke})):he!=null&&(W(he)&&(he=V(he,ee+(he.key==null||h&&h.key===he.key?"":(""+he.key).replace(pe,"$&/")+"/")+ye)),Y.push(he)),1;ye=0;var te=le===""?".":le+":";if(we(h))for(var ce=0;ce<h.length;ce++)le=h[ce],Se=te+ie(le,ce),ye+=Z(le,Y,ee,Se,he);else if(ce=K(h),typeof ce=="function")for(h=ce.call(h),ce=0;!(le=h.next()).done;)le=le.value,Se=te+ie(le,ce++),ye+=Z(le,Y,ee,Se,he);else if(Se==="object"){if(typeof h.then=="function")return Z(U(h),Y,ee,le,he);throw Y=String(h),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return ye}function J(h,Y,ee){if(h==null)return h;var le=[],he=0;return Z(h,le,"","",function(Se){return Y.call(ee,Se,he++)}),le}function de(h){if(h._status===-1){var Y=h._result,ee=Y();ee.then(function(le){(h._status===0||h._status===-1)&&(h._status=1,h._result=le,ee.status===void 0&&(ee.status="fulfilled",ee.value=le))},function(le){(h._status===0||h._status===-1)&&(h._status=2,h._result=le,ee.status===void 0&&(ee.status="rejected",ee.reason=le))}),h._status===-1&&(h._status=0,h._result=ee)}if(h._status===1)return h._result.default;throw h._result}var F=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)};function Ce(h){var Y=oe.T,ee={};ee.types=Y!==null?Y.types:null,oe.T=ee;try{var le=h(),he=oe.S;he!==null&&he(ee,le),typeof le=="object"&&le!==null&&typeof le.then=="function"&&le.then(fe,F)}catch(Se){F(Se)}finally{Y!==null&&ee.types!==null&&(Y.types=ee.types),oe.T=Y}}function ze(h){var Y=oe.T;if(Y!==null){var ee=Y.types;ee===null?Y.types=[h]:ee.indexOf(h)===-1&&ee.push(h)}else Ce(ze.bind(null,h))}var Fe={map:J,forEach:function(h,Y,ee){J(h,function(){Y.apply(this,arguments)},ee)},count:function(h){var Y=0;return J(h,function(){Y++}),Y},toArray:function(h){return J(h,function(Y){return Y})||[]},only:function(h){if(!W(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return be.Activity=f,be.Children=Fe,be.Component=ae,be.Fragment=r,be.Profiler=m,be.PureComponent=Te,be.StrictMode=u,be.Suspense=S,be.ViewTransition=g,be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=oe,be.__COMPILER_RUNTIME={__proto__:null,c:function(h){return oe.H.useMemoCache(h)}},be.addTransitionType=ze,be.cache=function(h){return function(){return h.apply(null,arguments)}},be.cacheSignal=function(){return null},be.cloneElement=function(h,Y,ee){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var le=j({},h.props),he=h.key;if(Y!=null)for(Se in Y.key!==void 0&&(he=""+Y.key),Y)!D.call(Y,Se)||Se==="key"||Se==="__self"||Se==="__source"||Se==="ref"&&Y.ref===void 0||(le[Se]=Y[Se]);var Se=arguments.length-2;if(Se===1)le.children=ee;else if(1<Se){for(var ye=Array(Se),te=0;te<Se;te++)ye[te]=arguments[te+2];le.children=ye}return G(h.type,he,le)},be.createContext=function(h){return h={$$typeof:E,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:p,_context:h},h},be.createElement=function(h,Y,ee){var le,he={},Se=null;if(Y!=null)for(le in Y.key!==void 0&&(Se=""+Y.key),Y)D.call(Y,le)&&le!=="key"&&le!=="__self"&&le!=="__source"&&(he[le]=Y[le]);var ye=arguments.length-2;if(ye===1)he.children=ee;else if(1<ye){for(var te=Array(ye),ce=0;ce<ye;ce++)te[ce]=arguments[ce+2];he.children=te}if(h&&h.defaultProps)for(le in ye=h.defaultProps,ye)he[le]===void 0&&(he[le]=ye[le]);return G(h,Se,he)},be.createRef=function(){return{current:null}},be.forwardRef=function(h){return{$$typeof:A,render:h}},be.isValidElement=W,be.lazy=function(h){return{$$typeof:T,_payload:{_status:-1,_result:h},_init:de}},be.memo=function(h,Y){return{$$typeof:b,type:h,compare:Y===void 0?null:Y}},be.startTransition=Ce,be.unstable_useCacheRefresh=function(){return oe.H.useCacheRefresh()},be.use=function(h){return oe.H.use(h)},be.useActionState=function(h,Y,ee){return oe.H.useActionState(h,Y,ee)},be.useCallback=function(h,Y){return oe.H.useCallback(h,Y)},be.useContext=function(h){return oe.H.useContext(h)},be.useDebugValue=function(){},be.useDeferredValue=function(h,Y){return oe.H.useDeferredValue(h,Y)},be.useEffect=function(h,Y){return oe.H.useEffect(h,Y)},be.useEffectEvent=function(h){return oe.H.useEffectEvent(h)},be.useId=function(){return oe.H.useId()},be.useImperativeHandle=function(h,Y,ee){return oe.H.useImperativeHandle(h,Y,ee)},be.useInsertionEffect=function(h,Y){return oe.H.useInsertionEffect(h,Y)},be.useLayoutEffect=function(h,Y){return oe.H.useLayoutEffect(h,Y)},be.useMemo=function(h,Y){return oe.H.useMemo(h,Y)},be.useOptimistic=function(h,Y){return oe.H.useOptimistic(h,Y)},be.useReducer=function(h,Y,ee){return oe.H.useReducer(h,Y,ee)},be.useRef=function(h){return oe.H.useRef(h)},be.useState=function(h){return oe.H.useState(h)},be.useSyncExternalStore=function(h,Y,ee){return oe.H.useSyncExternalStore(h,Y,ee)},be.useTransition=function(){return oe.H.useTransition()},be.version="19.3.1",be}var Zv;function fu(){return Zv||(Zv=1,Fc.exports=Hy()),Fc.exports}var M=fu();const My=Dy(M);var Wc={exports:{}},Ml={},eu={exports:{}},tu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv;function _y(){return Jv||(Jv=1,(function(o){function c(U,Z){var J=U.length;U.push(Z);e:for(;0<J;){var de=J-1>>>1,F=U[de];if(0<m(F,Z))U[de]=Z,U[J]=F,J=de;else break e}}function r(U){return U.length===0?null:U[0]}function u(U){if(U.length===0)return null;var Z=U[0],J=U.pop();if(J!==Z){U[0]=J;e:for(var de=0,F=U.length,Ce=F>>>1;de<Ce;){var ze=2*(de+1)-1,Fe=U[ze],h=ze+1,Y=U[h];if(0>m(Fe,J))h<F&&0>m(Y,Fe)?(U[de]=Y,U[h]=J,de=h):(U[de]=Fe,U[ze]=J,de=ze);else if(h<F&&0>m(Y,J))U[de]=Y,U[h]=J,de=h;else break e}}return Z}function m(U,Z){var J=U.sortIndex-Z.sortIndex;return J!==0?J:U.id-Z.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;o.unstable_now=function(){return p.now()}}else{var E=Date,A=E.now();o.unstable_now=function(){return E.now()-A}}var S=[],b=[],T=1,f=null,g=3,$=!1,K=!1,R=!1,j=!1,I=typeof setTimeout=="function"?setTimeout:null,ae=typeof clearTimeout=="function"?clearTimeout:null,ne=typeof setImmediate<"u"?setImmediate:null;function Te(U){for(var Z=r(b);Z!==null;){if(Z.callback===null)u(b);else if(Z.startTime<=U)u(b),Z.sortIndex=Z.expirationTime,c(S,Z);else break;Z=r(b)}}function xe(U){if(R=!1,Te(U),!K)if(r(S)!==null)K=!0,we||(we=!0,W());else{var Z=r(b);Z!==null&&ie(xe,Z.startTime-U)}}var we=!1,fe=-1,oe=5,D=-1;function G(){return j?!0:!(o.unstable_now()-D<oe)}function V(){if(j=!1,we){var U=o.unstable_now();D=U;var Z=!0;try{e:{K=!1,R&&(R=!1,ae(fe),fe=-1),$=!0;var J=g;try{t:{for(Te(U),f=r(S);f!==null&&!(f.expirationTime>U&&G());){var de=f.callback;if(typeof de=="function"){f.callback=null,g=f.priorityLevel;var F=de(f.expirationTime<=U);if(U=o.unstable_now(),typeof F=="function"){f.callback=F,Te(U),Z=!0;break t}f===r(S)&&u(S),Te(U)}else u(S);f=r(S)}if(f!==null)Z=!0;else{var Ce=r(b);Ce!==null&&ie(xe,Ce.startTime-U),Z=!1}}break e}finally{f=null,g=J,$=!1}Z=void 0}}finally{Z?W():we=!1}}}var W;if(typeof ne=="function")W=function(){ne(V)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,pe=re.port2;re.port1.onmessage=V,W=function(){pe.postMessage(null)}}else W=function(){I(V,0)};function ie(U,Z){fe=I(function(){U(o.unstable_now())},Z)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(U){U.callback=null},o.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):oe=0<U?Math.floor(1e3/U):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_next=function(U){switch(g){case 1:case 2:case 3:var Z=3;break;default:Z=g}var J=g;g=Z;try{return U()}finally{g=J}},o.unstable_requestPaint=function(){j=!0},o.unstable_runWithPriority=function(U,Z){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var J=g;g=U;try{return Z()}finally{g=J}},o.unstable_scheduleCallback=function(U,Z,J){var de=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?de+J:de):J=de,U){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=J+F,U={id:T++,callback:Z,priorityLevel:U,startTime:J,expirationTime:F,sortIndex:-1},J>de?(U.sortIndex=J,c(b,U),r(S)===null&&U===r(b)&&(R?(ae(fe),fe=-1):R=!0,ie(xe,J-de))):(U.sortIndex=F,c(S,U),K||$||(K=!0,we||(we=!0,W()))),U},o.unstable_shouldYield=G,o.unstable_wrapCallback=function(U){var Z=g;return function(){var J=g;g=Z;try{return U.apply(this,arguments)}finally{g=J}}}})(tu)),tu}var Pv;function Ly(){return Pv||(Pv=1,eu.exports=_y()),eu.exports}var au={exports:{}},kt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function jy(){if(Fv)return kt;Fv=1;var o=fu();function c(T){var f="https://react.dev/errors/"+T;if(1<arguments.length){f+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)f+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+T+"; visit "+f+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(){}var u={d:{f:r,r:function(){throw Error(c(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},m=Symbol.for("react.portal"),p=Symbol.for("react.recoverable"),E=Symbol.for("react.optimistic_key");function A(T,f,g){var $=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:$==null?null:$===E?E:""+$,children:T,containerInfo:f,implementation:g}}var S=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function b(T,f){if(T==="font")return"";if(typeof f=="string")return f==="use-credentials"?f:""}return kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,kt.browser=function(T){return{$$typeof:p,_reason:T}},kt.createPortal=function(T,f){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!f||f.nodeType!==1&&f.nodeType!==9&&f.nodeType!==11)throw Error(c(299));return A(T,f,null,g)},kt.flushSync=function(T){var f=S.T,g=u.p;try{if(S.T=null,u.p=2,T)return T()}finally{S.T=f,u.p=g,u.d.f()}},kt.preconnect=function(T,f){typeof T=="string"&&(f?(f=f.crossOrigin,f=typeof f=="string"?f==="use-credentials"?f:"":void 0):f=null,u.d.C(T,f))},kt.prefetchDNS=function(T){typeof T=="string"&&u.d.D(T)},kt.preinit=function(T,f){if(typeof T=="string"&&f&&typeof f.as=="string"){var g=f.as,$=b(g,f.crossOrigin),K=typeof f.integrity=="string"?f.integrity:void 0,R=typeof f.fetchPriority=="string"?f.fetchPriority:void 0;g==="style"?u.d.S(T,typeof f.precedence=="string"?f.precedence:void 0,{crossOrigin:$,integrity:K,fetchPriority:R}):g==="script"&&u.d.X(T,{crossOrigin:$,integrity:K,fetchPriority:R,nonce:typeof f.nonce=="string"?f.nonce:void 0})}},kt.preinitModule=function(T,f){if(typeof T=="string")if(typeof f=="object"&&f!==null){if(f.as==null||f.as==="script"){var g=b(f.as,f.crossOrigin);u.d.M(T,{crossOrigin:g,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0,fetchPriority:typeof f.fetchPriority=="string"?f.fetchPriority:void 0})}}else f==null&&u.d.M(T)},kt.preload=function(T,f){if(typeof T=="string"&&typeof f=="object"&&f!==null&&typeof f.as=="string"){var g=f.as,$=b(g,f.crossOrigin);u.d.L(T,g,{crossOrigin:$,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0,type:typeof f.type=="string"?f.type:void 0,fetchPriority:typeof f.fetchPriority=="string"?f.fetchPriority:void 0,referrerPolicy:typeof f.referrerPolicy=="string"?f.referrerPolicy:void 0,imageSrcSet:typeof f.imageSrcSet=="string"?f.imageSrcSet:void 0,imageSizes:typeof f.imageSizes=="string"?f.imageSizes:void 0,media:typeof f.media=="string"?f.media:void 0})}},kt.preloadModule=function(T,f){if(typeof T=="string")if(f){var g=b(f.as,f.crossOrigin);u.d.m(T,{as:typeof f.as=="string"&&f.as!=="script"?f.as:void 0,crossOrigin:g,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0,fetchPriority:typeof f.fetchPriority=="string"?f.fetchPriority:void 0})}else u.d.m(T)},kt.requestFormReset=function(T){u.d.r(T)},kt.unstable_batchedUpdates=function(T,f){return T(f)},kt.useFormState=function(T,f,g){return S.H.useFormState(T,f,g)},kt.useFormStatus=function(){return S.H.useHostTransitionStatus()},kt.version="19.3.1",kt}var Wv;function Uy(){if(Wv)return au.exports;Wv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),au.exports=jy(),au.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ep;function qy(){if(ep)return Ml;ep=1;var o=Ly(),c=fu(),r=Uy();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function E(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function S(e){if(p(e)!==e)throw Error(u(188))}function b(e){var t=e.alternate;if(!t){if(t=p(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var l=i.alternate;if(l===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===a)return S(i),e;if(l===n)return S(i),t;l=l.sibling}throw Error(u(188))}if(a.return!==n.return)a=i,n=l;else{for(var s=!1,d=i.child;d;){if(d===a){s=!0,a=i,n=l;break}if(d===n){s=!0,n=i,a=l;break}d=d.sibling}if(!s){for(d=l.child;d;){if(d===a){s=!0,a=l,n=i;break}if(d===n){s=!0,n=l,a=i;break}d=d.sibling}if(!s)throw Error(u(189))}}if(a.alternate!==n)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function T(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=T(e),t!==null)return t;e=e.sibling}return null}function f(e,t,a,n,i,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,i,l)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,a,n,i,l))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function $(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function K(e){var t=[null,null],a=g(e);return a===null||R(t,e,a.child,{foundSelf:!1}),t}function R(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(e,t,a.child,n))return!0;a=a.sibling}return!1}function j(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var I=null,ae=null;function ne(e,t,a){return e===a?!0:e===t?(I=e,!0):!1}function Te(e,t,a){return e===a?(ae=e,!1):e===t?(ae!==null&&(I=e),!0):!1}function xe(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function we(e,t,a){for(var n=0,i=e;i;i=a(i))n++;i=0;for(var l=t;l;l=a(l))i++;for(;0<n-i;)e=a(e),n--;for(;0<i-n;)t=a(t),i--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var fe=Object.assign,oe=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),G=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),re=Symbol.for("react.profiler"),pe=Symbol.for("react.consumer"),ie=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),Ce=Symbol.for("react.activity"),ze=Symbol.for("react.legacy_hidden"),Fe=Symbol.for("react.memo_cache_sentinel"),h=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),ee=Symbol.iterator;function le(e){return e===null||typeof e!="object"?null:(e=ee&&e[ee]||e["@@iterator"],typeof e=="function"?e:null)}var he=Symbol.for("react.client.reference");function Se(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===he?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case V:return"Fragment";case re:return"Profiler";case W:return"StrictMode";case Z:return"Suspense";case J:return"SuspenseList";case Ce:return"Activity";case h:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case G:return"Portal";case ie:return e.displayName||"Context";case pe:return(e._context.displayName||"Context")+".Consumer";case U:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case de:return t=e.displayName||null,t!==null?t:Se(e.type)||"Memo";case F:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var ye=Array.isArray,te=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ke={pending:!1,data:null,method:null,action:null},Le=[],Xe=-1;function Ze(e){return{current:e}}function Ue(e){0>Xe||(e.current=Le[Xe],Le[Xe]=null,Xe--)}function Oe(e,t){Xe++,Le[Xe]=e.current,e.current=t}var ut=Ze(null),dt=Ze(null),yt=Ze(null),ra=Ze(null);function Da(e,t){switch(Oe(yt,t),Oe(dt,e),Oe(ut,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?tv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=tv(t),e=av(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ue(ut),Oe(ut,e)}function Ut(){Ue(ut),Ue(dt),Ue(yt)}function Ka(e){var t=e.memoizedState;t!==null&&(Ri._currentValue=t.memoizedState,Oe(ra,e)),t=ut.current;var a=av(t,e.type);t!==a&&(Oe(dt,e),Oe(ut,a))}function O(e){dt.current===e&&(Ue(ut),Ue(dt)),ra.current===e&&(Ue(ra),Ri._currentValue=ke)}var H,q;function X(e){if(H===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);H=t&&t[1]||"",q=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+H+e+q}var ve=!1;function De(e,t){if(!e||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var L=function(){throw Error()};if(Object.defineProperty(L.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(L,[])}catch(P){var w=P}Reflect.construct(e,[],L)}else{try{L.call()}catch(P){w=P}L=!1;try{var N=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),L=!0,new e}finally{L&&(N!==void 0?Object.defineProperty(e.prototype,"props",N):delete e.prototype.props)}}}else{try{throw Error()}catch(P){w=P}(L=e())&&typeof L.catch=="function"&&L.catch(function(){})}}catch(P){if(P&&w&&typeof P.stack=="string")return[P.stack,w.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),s=l[0],d=l[1];if(s&&d){var v=s.split(`
`),C=d.split(`
`);for(i=n=0;n<v.length&&!v[n].includes("DetermineComponentFrameRoot");)n++;for(;i<C.length&&!C[i].includes("DetermineComponentFrameRoot");)i++;if(n===v.length||i===C.length)for(n=v.length-1,i=C.length-1;1<=n&&0<=i&&v[n]!==C[i];)i--;for(;1<=n&&0<=i;n--,i--)if(v[n]!==C[i]){if(n!==1||i!==1)do if(n--,i--,0>i||v[n]!==C[i]){var B=`
`+v[n].replace(" at new "," at ");return e.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",e.displayName)),B}while(1<=n&&0<=i);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?X(a):""}function Bt(e,t){switch(e.tag){case 26:case 27:case 5:return X(e.type);case 16:return X("Lazy");case 13:return e.child!==t&&t!==null?X("Suspense Fallback"):X("Suspense");case 19:return X("SuspenseList");case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return X("Activity");case 30:return X("ViewTransition");default:return""}}function mt(e){try{var t="",a=null;do t+=Bt(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var bt=Object.prototype.hasOwnProperty,qi=o.unstable_scheduleCallback,Co=o.unstable_cancelCallback,_p=o.unstable_shouldYield,Lp=o.unstable_requestPaint,qt=o.unstable_now,jp=o.unstable_getCurrentPriorityLevel,Cu=o.unstable_ImmediatePriority,Eu=o.unstable_UserBlockingPriority,Ul=o.unstable_NormalPriority,Up=o.unstable_LowPriority,Au=o.unstable_IdlePriority,qp=o.log,Yp=o.unstable_setDisableYieldValue,Yi=null,Yt=null;function Za(e){if(typeof qp=="function"&&Yp(e),Yt&&typeof Yt.setStrictMode=="function")try{Yt.setStrictMode(Yi,e)}catch{}}var Gt=Math.clz32?Math.clz32:Vp,Gp=Math.log,$p=Math.LN2;function Vp(e){return e>>>=0,e===0?32:31-(Gp(e)/$p|0)|0}var ql=256,Yl=262144,Gl=4194304;function Cn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $l(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,l=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var d=n&134217727;return d!==0?(n=d&~l,n!==0?i=Cn(n):(s&=d,s!==0?i=Cn(s):a||(a=d&~e,a!==0&&(i=Cn(a))))):(d=n&~l,d!==0?i=Cn(d):s!==0?i=Cn(s):a||(a=n&~e,a!==0&&(i=Cn(a)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:i}function Gi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ku(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-Gt(a),i=1<<n;t|=e[n],a&=~i}return t}function Ip(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tu(){var e=Gl;return Gl<<=1,(Gl&62914560)===0&&(Gl=4194304),e}function Eo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function $i(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Xp(e,t,a,n,i,l){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var d=e.entanglements,v=e.expirationTimes,C=e.hiddenUpdates;for(a=s&~a;0<a;){var B=31-Gt(a),L=1<<B;d[B]=0,v[B]=-1;var w=C[B];if(w!==null)for(C[B]=null,B=0;B<w.length;B++){var N=w[B];N!==null&&(N.lane&=-536870913)}a&=~L}n!==0&&zu(e,n,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(s&~t))}function zu(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Gt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function Nu(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Gt(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function Ou(e,t){var a=t&-t;return a=(a&42)!==0?1:Ao(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ao(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ko(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Du(){var e=ce.p;return e!==0?e:(e=window.event,e===void 0?32:Uv(e.type))}function Bu(e,t){var a=ce.p;try{return ce.p=e,t()}finally{ce.p=a}}var Ba=Math.random().toString(36).slice(2),wt="__reactFiber$"+Ba,Rt="__reactProps$"+Ba,Qn="__reactContainer$"+Ba,Ru="__reactEvents$"+Ba,Qp="__reactListeners$"+Ba,Kp="__reactHandles$"+Ba,Hu="__reactResources$"+Ba,Vi="__reactMarker$"+Ba,Vl="__reactLoad$"+Ba;function Il(e){delete e[wt],delete e[Rt],delete e[Qp],delete e[Kp]}function En(e){var t;if(t=e[wt])return t;for(var a=e.parentNode;a;){if(t=a[Qn]||a[wt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=bv(e);e!==null;){if(a=e[wt])return a;e=bv(e)}return t}e=a,a=e.parentNode}return null}function Kn(e){if(e=e[wt]||e[Qn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ii(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Zn(e){var t=e[Hu];return t||(t=e[Hu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function vt(e){e[Vi]=!0}function Mu(e){e[Vl]=void 0}var _u=new Set,Lu={};function An(e,t){Jn(e,t),Jn(e+"Capture",t)}function Jn(e,t){for(Lu[e]=t,e=0;e<t.length;e++)_u.add(t[e])}var Zp=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ju={},Uu={};function Jp(e){return bt.call(Uu,e)?!0:bt.call(ju,e)?!1:Zp.test(e)?Uu[e]=!0:(ju[e]=!0,!1)}var je=!1;function qu(){var e=je;return je=!1,e}function Xl(e,t,a){if(Jp(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Ql(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ra(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function $t(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Yu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Pp(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(s){a=""+s,l.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function To(e){if(!e._valueTracker){var t=Yu(e)?"checked":"value";e._valueTracker=Pp(e,t,""+e[t])}}function Gu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Yu(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var Fp=/[\n"\\]/g;function Wt(e){return e.replace(Fp,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function zo(e,t,a,n,i,l,s,d){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$t(t)):e.value!==""+$t(t)&&(e.value=""+$t(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?No(e,$t(e.value)):No(e,$t(t)):a!=null?No(e,$t(a)):n!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.name=""+$t(d):e.removeAttribute("name")}function $u(e,t,a,n,i,l,s,d){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){To(e);return}a=a!=null?""+$t(a):"",t=t!=null?""+$t(t):a,d||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=d?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),To(e)}function No(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Pn(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+$t(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Vu(e,t,a){if(t!=null&&(t=""+$t(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+$t(a):""}function Iu(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(u(92));if(ye(n)){if(1<n.length)throw Error(u(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=$t(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),To(e)}function Fn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Wp=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xu(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Wp.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Qu(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",je=!0);for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&(Xu(e,i,n),je=!0)}else for(var l in t)t.hasOwnProperty(l)&&Xu(e,l,t[l])}function Oo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var eh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),th=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Kl(e){return th.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ba(){}var Do=null;function Bo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Wn=null,ei=null;function Ku(e){var t=Kn(e);if(t&&(e=t.stateNode)){var a=e[Rt]||null;e:switch(e=t.stateNode,t.type){case"input":if(zo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Wt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[Rt]||null;if(!i)throw Error(u(90));zo(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Gu(n)}break e;case"textarea":Vu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Pn(e,!!a.multiple,t,!1)}}}var Ro=!1;function Zu(e,t,a){if(Ro)return e(t,a);Ro=!0;try{var n=e(t);return n}finally{if(Ro=!1,(Wn!==null||ei!==null)&&(Ks(),Wn&&(t=Wn,e=ei,ei=Wn=null,Ku(t),e)))for(t=0;t<e.length;t++)Ku(e[t])}}function Xi(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Rt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var Ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ho=!1;if(Ha)try{var Qi={};Object.defineProperty(Qi,"passive",{get:function(){Ho=!0}}),window.addEventListener("test",Qi,Qi),window.removeEventListener("test",Qi,Qi)}catch{Ho=!1}var Ja=null,Mo=null,Zl=null;function Ju(){if(Zl)return Zl;var e,t=Mo,a=t.length,n,i="value"in Ja?Ja.value:Ja.textContent,l=i.length;for(e=0;e<a&&t[e]===i[e];e++);var s=a-e;for(n=1;n<=s&&t[a-n]===i[l-n];n++);return Zl=i.slice(e,1<n?1-n:void 0)}function Jl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pl(){return!0}function Pu(){return!1}function zt(e){function t(a,n,i,l,s){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=l,this.target=s,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(a=e[d],this[d]=a?a(l):l[d]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Pl:Pu,this.isPropagationStopped=Pu,this}return fe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),t}var Pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fl=zt(Pa),Ki=fe({},Pa,{view:0,detail:0}),ah=zt(Ki),_o,Lo,Zi,Wl=fe({},Ki,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Zi&&(Zi&&e.type==="mousemove"?(_o=e.screenX-Zi.screenX,Lo=e.screenY-Zi.screenY):Lo=_o=0,Zi=e),_o)},movementY:function(e){return"movementY"in e?e.movementY:Lo}}),Fu=zt(Wl),nh=fe({},Wl,{dataTransfer:0}),ih=zt(nh),lh=fe({},Ki,{relatedTarget:0}),jo=zt(lh),sh=fe({},Pa,{animationName:0,elapsedTime:0,pseudoElement:0}),oh=zt(sh),rh=fe({},Pa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ch=zt(rh),uh=fe({},Pa,{data:0}),Wu=zt(uh),dh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=mh[e])?!!t[e]:!1}function Uo(){return vh}var ph=fe({},Ki,{key:function(e){if(e.key){var t=dh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Jl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?fh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uo,charCode:function(e){return e.type==="keypress"?Jl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hh=zt(ph),gh=fe({},Wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ed=zt(gh),yh=fe({},Pa,{submitter:0}),bh=zt(yh),wh=fe({},Ki,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uo}),Sh=zt(wh),xh=fe({},Pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ch=zt(xh),Eh=fe({},Wl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ah=zt(Eh),kh=fe({},Pa,{newState:0,oldState:0,source:0}),Th=zt(kh),zh=[9,13,27,32],qo=Ha&&"CompositionEvent"in window,Ji=null;Ha&&"documentMode"in document&&(Ji=document.documentMode);var Nh=Ha&&"TextEvent"in window&&!Ji,td=Ha&&(!qo||Ji&&8<Ji&&11>=Ji),ad=" ",nd=!1;function id(e,t){switch(e){case"keyup":return zh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ld(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ti=!1;function Oh(e,t){switch(e){case"compositionend":return ld(t);case"keypress":return t.which!==32?null:(nd=!0,ad);case"textInput":return e=t.data,e===ad&&nd?null:e;default:return null}}function Dh(e,t){if(ti)return e==="compositionend"||!qo&&id(e,t)?(e=Ju(),Zl=Mo=Ja=null,ti=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return td&&t.locale!=="ko"?null:t.data;default:return null}}var Bh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Bh[e.type]:t==="textarea"}function od(e,t,a,n){Wn?ei?ei.push(n):ei=[n]:Wn=n,t=eo(t,"onChange"),0<t.length&&(a=new Fl("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Pi=null,Fi=null;function Rh(e){Zm(e,0)}function es(e){var t=Ii(e);if(Gu(t))return e}function rd(e,t){if(e==="change")return t}var cd=!1;if(Ha){var Yo;if(Ha){var Go="oninput"in document;if(!Go){var ud=document.createElement("div");ud.setAttribute("oninput","return;"),Go=typeof ud.oninput=="function"}Yo=Go}else Yo=!1;cd=Yo&&(!document.documentMode||9<document.documentMode)}function dd(){Pi&&(Pi.detachEvent("onpropertychange",fd),Fi=Pi=null)}function fd(e){if(e.propertyName==="value"&&es(Fi)){var t=[];od(t,Fi,e,Bo(e)),Zu(Rh,t)}}function Hh(e,t,a){e==="focusin"?(dd(),Pi=t,Fi=a,Pi.attachEvent("onpropertychange",fd)):e==="focusout"&&dd()}function Mh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return es(Fi)}function _h(e,t){if(e==="click")return es(t)}function Lh(e,t){if(e==="input"||e==="change")return es(t)}function jh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Vt=typeof Object.is=="function"?Object.is:jh;function Wi(e,t){if(Vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!bt.call(t,i)||!Vt(e[i],t[i]))return!1}return!0}function $o(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function md(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vd(e,t){var a=md(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=md(a)}}function pd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?pd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=$o(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=$o(e.document)}return t}function Vo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Uh=Ha&&"documentMode"in document&&11>=document.documentMode,ai=null,Io=null,el=null,Xo=!1;function gd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Xo||ai==null||ai!==$o(n)||(n=ai,"selectionStart"in n&&Vo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),el&&Wi(el,n)||(el=n,n=eo(Io,"onSelect"),0<n.length&&(t=new Fl("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=ai)))}function kn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var ni={animationend:kn("Animation","AnimationEnd"),animationiteration:kn("Animation","AnimationIteration"),animationstart:kn("Animation","AnimationStart"),transitionrun:kn("Transition","TransitionRun"),transitionstart:kn("Transition","TransitionStart"),transitioncancel:kn("Transition","TransitionCancel"),transitionend:kn("Transition","TransitionEnd")},Qo={},yd={};Ha&&(yd=document.createElement("div").style,"AnimationEvent"in window||(delete ni.animationend.animation,delete ni.animationiteration.animation,delete ni.animationstart.animation),"TransitionEvent"in window||delete ni.transitionend.transition);function Tn(e){if(Qo[e])return Qo[e];if(!ni[e])return e;var t=ni[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in yd)return Qo[e]=t[a];return e}var bd=Tn("animationend"),wd=Tn("animationiteration"),Sd=Tn("animationstart"),qh=Tn("transitionrun"),Yh=Tn("transitionstart"),Gh=Tn("transitioncancel"),xd=Tn("transitionend"),Cd=new Map,Ko="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ko.push("scrollEnd");function ca(e,t){Cd.set(e,t),An(t,[e])}var $h=0;function Ma(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ma.identifierPrefix;var a=$h++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Ed(e){if(e==null||typeof e=="string")return e;var t=null,a=Ci;if(a!==null)for(var n=0;n<a.length;n++){var i=e[a[n]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function _a(e,t){return e=Ed(e),t=Ed(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ts=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ea=[],ii=0,Zo=0;function as(){for(var e=ii,t=Zo=ii=0;t<e;){var a=ea[t];ea[t++]=null;var n=ea[t];ea[t++]=null;var i=ea[t];ea[t++]=null;var l=ea[t];if(ea[t++]=null,n!==null&&i!==null){var s=n.pending;s===null?i.next=i:(i.next=s.next,s.next=i),n.pending=i}l!==0&&Ad(a,i,l)}}function ns(e,t,a,n){ea[ii++]=e,ea[ii++]=t,ea[ii++]=a,ea[ii++]=n,Zo|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Jo(e,t,a,n){return ns(e,t,a,n),is(e)}function zn(e,t){return ns(e,null,null,t),is(e)}function Ad(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,l=e.return;l!==null;)l.childLanes|=a,n=l.alternate,n!==null&&(n.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-Gt(a),e=l.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),l):null}function is(e){if(50<xl)throw xl=0,Qs=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var li={};function Vh(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ht(e,t,a,n){return new Vh(e,t,a,n)}function Po(e){return e=e.prototype,!(!e||!e.isReactComponent)}function La(e,t){var a=e.alternate;return a===null?(a=Ht(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function kd(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ls(e,t,a,n,i,l){var s=0;if(n=e,typeof n=="function")Po(n)&&(s=1);else if(typeof n=="string")s=yy(e,a,ut.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case Ce:return e=Ht(31,a,t,i),e.elementType=Ce,e.lanes=l,e;case V:return Nn(a.children,i,l,t);case W:s=8,i|=24;break;case re:return e=Ht(12,a,t,i|2),e.elementType=re,e.lanes=l,e;case Z:return e=Ht(13,a,t,i),e.elementType=Z,e.lanes=l,e;case J:return e=Ht(19,a,t,i),e.elementType=J,e.lanes=l,e;case ze:case h:return e=i|32,e=Ht(30,a,t,e),e.elementType=h,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case ie:s=10;break e;case pe:s=9;break e;case U:s=11;break e;case de:s=14;break e;case F:s=16,n=null;break e}s=29,a=Error(u(130,e===null?"null":typeof e,"")),n=null}return t=Ht(s,a,t,i),t.elementType=e,t.type=n,t.lanes=l,t}function Nn(e,t,a,n){return e=Ht(7,e,n,t),e.lanes=a,e}function Fo(e,t,a){return e=Ht(6,e,null,t),e.lanes=a,e}function Td(e){var t=Ht(18,null,null,0);return t.stateNode=e,t}function Wo(e,t,a){return t=Ht(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var zd=new WeakMap;function ta(e,t){if(typeof e=="object"&&e!==null){var a=zd.get(e);return a!==void 0?a:(t={value:e,source:t,stack:mt(t)},zd.set(e,t),t)}return{value:e,source:t,stack:mt(t)}}var si=[],oi=0,ss=null,tl=0,aa=[],na=0,Fa=null,wa=1,Sa="";function ja(e,t){si[oi++]=tl,si[oi++]=ss,ss=e,tl=t}function Nd(e,t,a){aa[na++]=wa,aa[na++]=Sa,aa[na++]=Fa,Fa=e;var n=wa;e=Sa;var i=32-Gt(n)-1;n&=~(1<<i),a+=1;var l=32-Gt(t)+i;if(30<l){var s=i-i%5;l=(n&(1<<s)-1).toString(32),n>>=s,i-=s,wa=1<<32-Gt(t)+i|a<<i|n,Sa=l+e}else wa=1<<l|a<<i|n,Sa=e}function os(e){e.return!==null&&(ja(e,1),Nd(e,1,0))}function er(e){for(;e===ss;)ss=si[--oi],si[oi]=null,tl=si[--oi],si[oi]=null;for(;e===Fa;)Fa=aa[--na],aa[na]=null,Sa=aa[--na],aa[na]=null,wa=aa[--na],aa[na]=null}function Od(e,t){aa[na++]=wa,aa[na++]=Sa,aa[na++]=Fa,wa=t.id,Sa=t.overflow,Fa=e}var pt=null,Je=null,Ne=!1,Wa=null,ia=!1,tr=Error(u(519));function en(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw al(ta(t,e)),tr}function Dd(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[wt]=e,t[Rt]=n,a){case"dialog":Re("cancel",t),Re("close",t);break;case"iframe":case"object":case"embed":Re("load",t);break;case"video":case"audio":for(a=0;a<El.length;a++)Re(El[a],t);break;case"source":Re("error",t);break;case"img":case"image":case"link":Re("error",t),Re("load",t);break;case"details":Re("toggle",t);break;case"input":Re("invalid",t),$u(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Re("invalid",t);break;case"textarea":Re("invalid",t),Iu(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Wm(t.textContent,a)?(n.popover!=null&&(Re("beforetoggle",t),Re("toggle",t)),n.onScroll!=null&&Re("scroll",t),n.onScrollEnd!=null&&Re("scrollend",t),n.onClick!=null&&(t.onclick=ba),t=!0):t=!1,t||en(e,!0)}function rs(e){for(pt=e.return;pt;)switch(pt.tag){case 5:case 31:case 13:ia=!1;return;case 27:case 3:ia=!0;return;default:pt=pt.return}}function ri(e){if(e!==pt)return!1;if(!Ne)return rs(e),Ne=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Dc(e.type,e.memoizedProps)),a=!a),a&&Je&&en(e),rs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Je=yv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Je=yv(e)}else t===27?(t=Je,gn(e.type)?(e=qc,qc=null,Je=e):Je=t):Je=pt?sa(e.stateNode.nextSibling):null;return!0}function On(){Je=pt=null,Ne=!1}function ar(){var e=Wa;return e!==null&&(Lt===null?Lt=e:Lt.push.apply(Lt,e),Wa=null),e}function al(e){Wa===null?Wa=[e]:Wa.push(e)}var nr=Ze(null),Dn=null,Ua=null;function tn(e,t,a){Oe(nr,t._currentValue),t._currentValue=a}function qa(e){e._currentValue=nr.current,Ue(nr)}function cs(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function ir(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var s=i.child;l=l.firstContext;e:for(;l!==null;){var d=l;l=i;for(var v=0;v<t.length;v++)if(d.context===t[v]){l.lanes|=a,d=l.alternate,d!==null&&(d.lanes|=a),cs(l.return,a,e),n||(s=null);break e}l=d.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(u(341));s.lanes|=a,l=s.alternate,l!==null&&(l.lanes|=a),cs(s,a,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,s=i.alternate,s!==null&&(s.lanes|=a),cs(i.return,a,e),s=i.child,s=s!==null?s.sibling:null):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function Bn(e,t,a,n){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var d=i.type;Vt(i.pendingProps.value,s.value)||(e!==null?e.push(d):e=[d])}}else if(i===ra.current){if(s=i.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Ri):e=[Ri])}i=i.return}return e!==null&&ir(t,e,a,n),t.flags|=262144,e!==null}function us(e){for(e=e.firstContext;e!==null;){if(!Vt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Rn(e){Dn=e,Ua=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function St(e){return Bd(Dn,e)}function ds(e,t){return Dn===null&&Rn(e),Bd(e,t)}function Bd(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ua===null){if(e===null)throw Error(u(308));Ua=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ua=Ua.next=t;return a}var Ih=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Xh=o.unstable_scheduleCallback,Qh=o.unstable_NormalPriority,st={$$typeof:ie,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function lr(){return{controller:new Ih,data:new Map,refCount:0}}function nl(e){e.refCount--,e.refCount===0&&Xh(Qh,function(){e.controller.abort()})}function Rd(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var il=null;function Kh(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ll=null,sr=0,Hn=0,ci=null;function Zh(e,t){if(ll===null){var a=ll=[];sr=0,Hn=xc(),ci={status:"pending",value:void 0,then:function(n){a.push(n)}}}return sr++,t.then(Hd,Hd),t}function Hd(){if(--sr===0&&(il=null,ll!==null)){ci!==null&&(ci.status="fulfilled");var e=ll;ll=null,Hn=0,ci=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Jh(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var Md=te.S;te.S=function(e,t){if(zm=qt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Zh(e,t),il!==null)for(var a=Ti;a!==null;)Rd(a,il),a=a.next;if(a=e.types,a!==null){for(var n=Ti;n!==null;)Rd(n,a),n=n.next;if(Hn!==0){n=il,n===null&&(n=il=[]);for(var i=0;i<a.length;i++){var l=a[i];n.indexOf(l)===-1&&n.push(l)}}}Md!==null&&Md(e,t)};var Mn=Ze(null);function or(){var e=Mn.current;return e!==null?e:Ke.pooledCache}function fs(e,t){t===null?Oe(Mn,Mn.current):Oe(Mn,t.pool)}function _d(){var e=or();return e===null?null:{parent:st._currentValue,pool:e}}var ui=Error(u(460)),rr=Error(u(474)),ms=Error(u(542)),vs={then:function(){}};function Ld(e){return e=e.status,e==="fulfilled"||e==="rejected"}function jd(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ba,ba),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,qd(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(ba,ba);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,qd(e),e}throw Ln=t,ui}}function _n(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ln=a,ui):a}}var Ln=null;function Ud(){if(Ln===null)throw Error(u(459));var e=Ln;return Ln=null,e}function qd(e){if(e===ui||e===ms)throw Error(u(483))}var di=null,sl=0;function ps(e){var t=sl;return sl+=1,di===null&&(di=[]),jd(di,e,t)}function an(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function hs(e,t){throw t.$$typeof===oe?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Yd(e){function t(x,y){if(e){var k=x.deletions;k===null?(x.deletions=[y],x.flags|=16):k.push(y)}}function a(x,y){if(!e)return null;for(;y!==null;)t(x,y),y=y.sibling;return null}function n(x){for(var y=new Map;x!==null;)x.key===null?y.set(x.index,x):y.set(x.key,x),x=x.sibling;return y}function i(x,y){return x=La(x,y),x.index=0,x.sibling=null,x}function l(x,y,k){return x.index=k,e?(k=x.alternate,k!==null?(k=k.index,k<y?(x.flags|=2,y):k):(x.flags|=134217730,y)):(x.flags|=1048576,y)}function s(x){return e&&x.alternate===null&&(x.flags|=134217730),x}function d(x,y,k,_){return y===null||y.tag!==6?(y=Fo(k,x.mode,_),y.return=x,y):(y=i(y,k),y.return=x,y)}function v(x,y,k,_){var se=k.type;return se===V?(x=B(x,y,k.props.children,_,k.key),an(x,k),x):y!==null&&(y.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===F&&_n(se)===y.type)?(y=i(y,k.props),an(y,k),y.return=x,y):(y=ls(k.type,k.key,k.props,null,x.mode,_),an(y,k),y.return=x,y)}function C(x,y,k,_){return y===null||y.tag!==4||y.stateNode.containerInfo!==k.containerInfo||y.stateNode.implementation!==k.implementation?(y=Wo(k,x.mode,_),y.return=x,y):(y=i(y,k.children||[]),y.return=x,y)}function B(x,y,k,_,se){return y===null||y.tag!==7?(y=Nn(k,x.mode,_,se),y.return=x,y):(y=i(y,k),y.return=x,y)}function L(x,y,k){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=Fo(""+y,x.mode,k),y.return=x,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case D:return k=ls(y.type,y.key,y.props,null,x.mode,k),an(k,y),k.return=x,k;case G:return y=Wo(y,x.mode,k),y.return=x,y;case F:return y=_n(y),L(x,y,k)}if(ye(y)||le(y))return y=Nn(y,x.mode,k,null),y.return=x,y;if(typeof y.then=="function")return L(x,ps(y),k);if(y.$$typeof===ie)return L(x,ds(x,y),k);hs(x,y)}return null}function w(x,y,k,_){var se=y!==null?y.key:null;if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return se!==null?null:d(x,y,""+k,_);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case D:return k.key===se?v(x,y,k,_):null;case G:return k.key===se?C(x,y,k,_):null;case F:return k=_n(k),w(x,y,k,_)}if(ye(k)||le(k))return se!==null?null:B(x,y,k,_,null);if(typeof k.then=="function")return w(x,y,ps(k),_);if(k.$$typeof===ie)return w(x,y,ds(x,k),_);hs(x,k)}return null}function N(x,y,k,_,se){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return x=x.get(k)||null,d(y,x,""+_,se);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case D:return x=x.get(_.key===null?k:_.key)||null,v(y,x,_,se);case G:return x=x.get(_.key===null?k:_.key)||null,C(y,x,_,se);case F:return _=_n(_),N(x,y,k,_,se)}if(ye(_)||le(_))return x=x.get(k)||null,B(y,x,_,se,null);if(typeof _.then=="function")return N(x,y,k,ps(_),se);if(_.$$typeof===ie)return N(x,y,k,ds(y,_),se);hs(y,_)}return null}function P(x,y,k,_){for(var se=null,Me=null,me=y,ge=y=0,ct=null;me!==null&&ge<k.length;ge++){me.index>ge?(ct=me,me=null):ct=me.sibling;var _e=w(x,me,k[ge],_);if(_e===null){me===null&&(me=ct);break}e&&me&&_e.alternate===null&&t(x,me),y=l(_e,y,ge),Me===null?se=_e:Me.sibling=_e,Me=_e,me=ct}if(ge===k.length)return a(x,me),Ne&&ja(x,ge),se;if(me===null){for(;ge<k.length;ge++)me=L(x,k[ge],_),me!==null&&(y=l(me,y,ge),Me===null?se=me:Me.sibling=me,Me=me);return Ne&&ja(x,ge),se}for(me=n(me);ge<k.length;ge++)ct=N(me,x,ge,k[ge],_),ct!==null&&(e&&(_e=ct.alternate,_e!==null&&me.delete(_e.key===null?ge:_e.key)),y=l(ct,y,ge),Me===null?se=ct:Me.sibling=ct,Me=ct);return e&&me.forEach(function(xn){return t(x,xn)}),Ne&&ja(x,ge),se}function ue(x,y,k,_){if(k==null)throw Error(u(151));for(var se=null,Me=null,me=y,ge=y=0,ct=null,_e=k.next();me!==null&&!_e.done;ge++,_e=k.next()){me.index>ge?(ct=me,me=null):ct=me.sibling;var xn=w(x,me,_e.value,_);if(xn===null){me===null&&(me=ct);break}e&&me&&xn.alternate===null&&t(x,me),y=l(xn,y,ge),Me===null?se=xn:Me.sibling=xn,Me=xn,me=ct}if(_e.done)return a(x,me),Ne&&ja(x,ge),se;if(me===null){for(;!_e.done;ge++,_e=k.next())_e=L(x,_e.value,_),_e!==null&&(y=l(_e,y,ge),Me===null?se=_e:Me.sibling=_e,Me=_e);return Ne&&ja(x,ge),se}for(me=n(me);!_e.done;ge++,_e=k.next())_e=N(me,x,ge,_e.value,_),_e!==null&&(e&&(ct=_e.alternate,ct!==null&&me.delete(ct.key===null?ge:ct.key)),y=l(_e,y,ge),Me===null?se=_e:Me.sibling=_e,Me=_e);return e&&me.forEach(function(Oy){return t(x,Oy)}),Ne&&ja(x,ge),se}function Ae(x,y,k,_){if(typeof k=="object"&&k!==null&&k.type===V&&k.key===null&&k.props.ref===void 0&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case D:e:{for(var se=k.key;y!==null;){if(y.key===se){if(se=k.type,se===V){if(y.tag===7){a(x,y.sibling),_=i(y,k.props.children),an(_,k),_.return=x,x=_;break e}}else if(y.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===F&&_n(se)===y.type){a(x,y.sibling),_=i(y,k.props),an(_,k),_.return=x,x=_;break e}a(x,y);break}else t(x,y);y=y.sibling}k.type===V?(_=Nn(k.props.children,x.mode,_,k.key),an(_,k),_.return=x,x=_):(_=ls(k.type,k.key,k.props,null,x.mode,_),an(_,k),_.return=x,x=_)}return s(x);case G:e:{for(se=k.key;y!==null;){if(y.key===se)if(y.tag===4&&y.stateNode.containerInfo===k.containerInfo&&y.stateNode.implementation===k.implementation){a(x,y.sibling),_=i(y,k.children||[]),_.return=x,x=_;break e}else{a(x,y);break}else t(x,y);y=y.sibling}_=Wo(k,x.mode,_),_.return=x,x=_}return s(x);case F:return k=_n(k),Ae(x,y,k,_)}if(ye(k))return P(x,y,k,_);if(le(k)){if(se=le(k),typeof se!="function")throw Error(u(150));return k=se.call(k),ue(x,y,k,_)}if(typeof k.then=="function")return Ae(x,y,ps(k),_);if(k.$$typeof===ie)return Ae(x,y,ds(x,k),_);hs(x,k)}return typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint"?(k=""+k,y!==null&&y.tag===6?(a(x,y.sibling),_=i(y,k),_.return=x,x=_):(a(x,y),_=Fo(k,x.mode,_),_.return=x,x=_),s(x)):a(x,y)}return function(x,y,k,_){try{sl=0;var se=Ae(x,y,k,_);return di=null,se}catch(me){if(me===ui||me===ms)throw me;var Me=Ht(29,me,null,x.mode);return Me.lanes=_,Me.return=x,Me}finally{}}}var jn=Yd(!0),Gd=Yd(!1),nn=!1;function cr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ur(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ln(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function sn(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(qe&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=is(e),Ad(e,null,a),t}return ns(e,n,t,a),is(e)}function ol(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Nu(e,a)}}function dr(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?i=l=s:l=l.next=s,a=a.next}while(a!==null);l===null?i=l=t:l=l.next=t}else i=l=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var fr=!1;function rl(){if(fr){var e=ci;if(e!==null)throw e}}function cl(e,t,a,n){fr=!1;var i=e.updateQueue;nn=!1;var l=i.firstBaseUpdate,s=i.lastBaseUpdate,d=i.shared.pending;if(d!==null){i.shared.pending=null;var v=d,C=v.next;v.next=null,s===null?l=C:s.next=C,s=v;var B=e.alternate;B!==null&&(B=B.updateQueue,d=B.lastBaseUpdate,d!==s&&(d===null?B.firstBaseUpdate=C:d.next=C,B.lastBaseUpdate=v))}if(l!==null){var L=i.baseState;s=0,B=C=v=null,d=l;do{var w=d.lane&-536870913,N=w!==d.lane;if(N?(He&w)===w:(n&w)===w){w!==0&&w===Hn&&(fr=!0),B!==null&&(B=B.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});e:{var P=e,ue=d;w=t;var Ae=a;switch(ue.tag){case 1:if(P=ue.payload,typeof P=="function"){L=P.call(Ae,L,w);break e}L=P;break e;case 3:P.flags=P.flags&-65537|128;case 0:if(P=ue.payload,w=typeof P=="function"?P.call(Ae,L,w):P,w==null)break e;L=fe({},L,w);break e;case 2:nn=!0}}w=d.callback,w!==null&&(e.flags|=64,N&&(e.flags|=8192),N=i.callbacks,N===null?i.callbacks=[w]:N.push(w))}else N={lane:w,tag:d.tag,payload:d.payload,callback:d.callback,next:null},B===null?(C=B=N,v=L):B=B.next=N,s|=w;if(d=d.next,d===null){if(d=i.shared.pending,d===null)break;N=d,d=N.next,N.next=null,i.lastBaseUpdate=N,i.shared.pending=null}}while(!0);B===null&&(v=L),i.baseState=v,i.firstBaseUpdate=C,i.lastBaseUpdate=B,l===null&&(i.shared.lanes=0),mn|=s,e.lanes=s,e.memoizedState=L}}function $d(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function Vd(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)$d(a[e],t)}var on=Ze(null),gs=Ze(0);function Id(e,t){e=Ia,Oe(gs,e),Oe(on,t),Ia=e|t.baseLanes}function mr(){Oe(gs,Ia),Oe(on,on.current)}function vr(){Ia=gs.current,Ue(on),Ue(gs)}var xt=Ze(null),Tt=null;function rn(e){var t=e.alternate;Oe(Ct,Ct.current&1),Oe(xt,e),Tt===null&&(t===null||on.current!==null||t.memoizedState!==null)&&(Tt=e)}function pr(e){Oe(Ct,Ct.current),Oe(xt,e),Tt===null&&(Tt=e)}function Xd(e){e.tag===22?(Oe(Ct,Ct.current),Oe(xt,e),Tt===null&&(Tt=e)):cn()}function cn(){Oe(Ct,Ct.current),Oe(xt,xt.current)}function It(e){Ue(xt),Tt===e&&(Tt=null),Ue(Ct)}var Ct=Ze(0);function ul(e,t){Oe(xt,xt.current),Oe(Ct,t)}function hr(e){Ue(Ct),Ue(xt),Tt===e&&(Tt=null)}function ys(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||jc(a)||Uc(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ya=0,Ee=null,Qe=null,ot=null,bs=!1,fi=!1,Un=!1,ws=0,dl=0,mi=null,Ph=0;function nt(){throw Error(u(321))}function gr(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Vt(e[a],t[a]))return!1;return!0}function yr(e,t,a,n,i,l){return Ya=l,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,te.H=e===null||e.memoizedState===null?Of:Df,Un=!1,l=a(n,i),Un=!1,fi&&(l=Kd(t,a,n,i)),Qd(e),l}function Qd(e){te.H=Ts;var t=Qe!==null&&Qe.next!==null;if(Ya=0,ot=Qe=Ee=null,bs=!1,dl=0,mi=null,t)throw Error(u(300));e===null||rt||(e=e.dependencies,e!==null&&us(e)&&(rt=!0))}function Kd(e,t,a,n){Ee=e;var i=0;do{if(fi&&(mi=null),dl=0,fi=!1,25<=i)throw Error(u(301));if(i+=1,ot=Qe=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}te.H=lg,l=t(a,n)}while(fi);return l}function Fh(){var e=te.H,t=e.useState()[0];return t=typeof t.then=="function"?fl(t):t,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(Ee.flags|=1024),t}function br(){var e=ws!==0;return ws=0,e}function wr(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Sr(e){if(bs){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}bs=!1}Ya=0,ot=Qe=Ee=null,fi=!1,dl=ws=0,mi=null}function Nt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ot===null?Ee.memoizedState=ot=e:ot=ot.next=e,ot}function lt(){if(Qe===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var t=ot===null?Ee.memoizedState:ot.next;if(t!==null)ot=t,Qe=e;else{if(e===null)throw Ee.alternate===null?Error(u(467)):Error(u(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},ot===null?Ee.memoizedState=ot=e:ot=ot.next=e}return ot}function Ss(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fl(e){var t=dl;return dl+=1,mi===null&&(mi=[]),e=jd(mi,e,t),t=Ee,(ot===null?t.memoizedState:ot.next)===null&&(t=t.alternate,te.H=t===null||t.memoizedState===null?Of:Df),e}function xs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return fl(e);if(e.$$typeof===Y)return;if(e.$$typeof===ie)return St(e)}throw Error(u(438,String(e)))}function xr(e){var t=null,a=Ee.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=Ee.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Ss(),Ee.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=Fe;return t.index++,a}function Ga(e,t){return typeof t=="function"?t(e):t}function Cs(e){var t=lt();return Cr(t,Qe,e)}function Cr(e,t,a){var n=e.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=a;var i=e.baseQueue,l=n.pending;if(l!==null){if(i!==null){var s=i.next;i.next=l.next,l.next=s}t.baseQueue=i=l,n.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var d=s=null,v=null,C=t,B=!1;do{var L=C.lane&-536870913;if(L!==C.lane?(He&L)===L:(Ya&L)===L){var w=C.revertLane;if(w===0)v!==null&&(v=v.next={lane:0,revertLane:0,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),L===Hn&&(B=!0);else if((Ya&w)===w){C=C.next,w===Hn&&(B=!0);continue}else L={lane:0,revertLane:C.revertLane,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},v===null?(d=v=L,s=l):v=v.next=L,Ee.lanes|=w,mn|=w;L=C.action,Un&&a(l,L),l=C.hasEagerState?C.eagerState:a(l,L)}else w={lane:L,revertLane:C.revertLane,gesture:C.gesture,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},v===null?(d=v=w,s=l):v=v.next=w,Ee.lanes|=L,mn|=L;C=C.next}while(C!==null&&C!==t);if(v===null?s=l:v.next=d,!Vt(l,e.memoizedState)&&(rt=!0,B&&(a=ci,a!==null)))throw a;e.memoizedState=l,e.baseState=s,e.baseQueue=v,n.lastRenderedState=l}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Er(e){var t=lt(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,l=t.memoizedState;if(i!==null){a.pending=null;var s=i=i.next;do l=e(l,s.action),s=s.next;while(s!==i);Vt(l,t.memoizedState)||(rt=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function Zd(e,t,a){var n=Ee,i=lt(),l=Ne;if(l){if(a===void 0)throw Error(u(407));a=a()}else a=t();var s=!Vt((Qe||i).memoizedState,a);if(s&&(i.memoizedState=a,rt=!0),i=i.queue,Tr(Fd.bind(null,n,i,e),[e]),e=i.getSnapshot!==t||s||ot!==null&&(ot.memoizedState.tag&1)!==0,vi(e?9:8,{destroy:void 0},Pd.bind(null,n,i,a,t),null),e){if(n.flags|=2048,Ke===null)throw Error(u(349));l||(Ya&127)!==0||Jd(n,t,a)}return a}function Jd(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=Ee.updateQueue,t===null?(t=Ss(),Ee.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Pd(e,t,a,n){t.value=a,t.getSnapshot=n,Wd(t)&&ef(e)}function Fd(e,t,a){return a(function(){Wd(t)&&ef(e)})}function Wd(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Vt(e,a)}catch{return!0}}function ef(e){var t=zn(e,2);t!==null&&jt(t,e,2)}function Ar(e){var t=Nt();if(typeof e=="function"){var a=e;if(e=a(),Un){Za(!0);try{a()}finally{Za(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:e},t}function tf(e,t,a,n){return e.baseState=a,Cr(e,Qe,typeof n=="function"?n:Ga)}function Wh(e,t,a,n,i){if(ks(e))throw Error(u(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){l.listeners.push(s)}};te.T!==null?a(!0):l.isTransition=!1,n(l),a=t.pending,a===null?(l.next=t.pending=l,af(t,l)):(l.next=a.next,t.pending=a.next=l)}}function af(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var l=te.T,s={};s.types=l!==null?l.types:null,te.T=s;try{var d=a(i,n),v=te.S;v!==null&&v(s,d),nf(e,t,d)}catch(C){kr(e,t,C)}finally{l!==null&&s.types!==null&&(l.types=s.types),te.T=l}}else try{l=a(i,n),nf(e,t,l)}catch(C){kr(e,t,C)}}function nf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){lf(e,t,n)},function(n){return kr(e,t,n)}):lf(e,t,a)}function lf(e,t,a){t.status="fulfilled",t.value=a,sf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,af(e,a)))}function kr(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,sf(t),t=t.next;while(t!==n)}e.action=null}function sf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function of(e,t){return t}function rf(e,t){if(Ne){var a=Ke.formState;if(a!==null){e:{var n=Ee;if(Ne){if(Je){t:{for(var i=Je,l=ia;i.nodeType!==8;){if(!l){i=null;break t}if(i=sa(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){Je=sa(i.nextSibling),n=i.data==="F!";break e}}en(n)}n=!1}n&&(t=a[0])}}return a=Nt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:of,lastRenderedState:t},a.queue=n,a=Tf.bind(null,Ee,n),n.dispatch=a,n=Ar(!1),l=Br.bind(null,Ee,!1,n.queue),n=Nt(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=Wh.bind(null,Ee,i,l,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function cf(e){var t=lt();return uf(t,Qe,e)}function uf(e,t,a){if(t=Cr(e,t,of)[0],e=Cs(Ga)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=fl(t)}catch(s){throw s===ui?ms:s}else n=t;t=lt();var i=t.queue,l=i.dispatch;return a!==t.memoizedState&&(Ee.flags|=2048,vi(9,{destroy:void 0},eg.bind(null,i,a),null)),[n,l,e]}function eg(e,t){e.action=t}function df(e){var t=lt(),a=Qe;if(a!==null)return uf(t,a,e);lt(),t=t.memoizedState,a=lt();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function vi(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=Ee.updateQueue,t===null&&(t=Ss(),Ee.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function ff(){return lt().memoizedState}function Es(e,t,a,n){var i=Nt();Ee.flags|=e,i.memoizedState=vi(1|t,{destroy:void 0},a,n===void 0?null:n)}function As(e,t,a,n){var i=lt();n=n===void 0?null:n;var l=i.memoizedState.inst;Qe!==null&&n!==null&&gr(n,Qe.memoizedState.deps)?i.memoizedState=vi(t,l,a,n):(Ee.flags|=e,i.memoizedState=vi(1|t,l,a,n))}function mf(e,t){Es(8390656,8,e,t)}function Tr(e,t){As(2048,8,e,t)}function tg(e){Ee.flags|=4;var t=Ee.updateQueue;if(t===null)t=Ss(),Ee.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function vf(e){var t=lt().memoizedState;return tg({ref:t,nextImpl:e}),function(){if((qe&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function pf(e,t){return As(4,2,e,t)}function hf(e,t){return As(4,4,e,t)}function gf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function yf(e,t,a){a=a!=null?a.concat([e]):null,As(4,4,gf.bind(null,t,e),a)}function zr(){}function bf(e,t){var a=lt();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&gr(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function wf(e,t){var a=lt();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&gr(t,n[1]))return n[0];if(n=e(),Un){Za(!0);try{e()}finally{Za(!1)}}return a.memoizedState=[n,t],n}function Nr(e,t,a){return a===void 0||(Ya&1073741824)!==0&&(He&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Om(),Ee.lanes|=e,mn|=e,a)}function Sf(e,t,a,n){return Vt(a,t)?a:on.current!==null?(e=Nr(e,a,n),Vt(e,t)||(rt=!0),e):(Ya&106)===0||(Ya&1073741824)!==0&&(He&261930)===0?(rt=!0,e.memoizedState=a):(e=Om(),Ee.lanes|=e,mn|=e,t)}function xf(e,t,a,n,i){var l=ce.p;ce.p=l!==0&&8>l?l:8;var s=te.T,d={};d.types=s!==null?s.types:null,te.T=d,Br(e,!1,t,a);try{var v=i(),C=te.S;if(C!==null&&C(d,v),v!==null&&typeof v=="object"&&typeof v.then=="function"){var B=Jh(v,n);ml(e,t,B,Zt(e))}else ml(e,t,n,Zt(e))}catch(L){ml(e,t,{then:function(){},status:"rejected",reason:L},Zt())}finally{ce.p=l,s!==null&&d.types!==null&&(s.types=d.types),te.T=s}}function ag(){}function Or(e,t,a,n){if(e.tag!==5)throw Error(u(476));var i=Cf(e).queue;xf(e,i,t,ke,a===null?ag:function(){return Ef(e),a(n)})}function Cf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ke,baseState:ke,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:ke},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ef(e){var t=Cf(e);t.next===null&&(t=e.alternate.memoizedState),ml(e,t.next.queue,{},Zt())}function Dr(){return St(Ri)}function Af(){return lt().memoizedState}function kf(){return lt().memoizedState}function ng(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Zt();e=ln(a);var n=sn(t,e,a);n!==null&&(jt(n,t,a),ol(n,t,a)),t={cache:lr()},e.payload=t;return}t=t.return}}function ig(e,t,a){var n=Zt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ks(e)?zf(t,a):(a=Jo(e,t,a,n),a!==null&&(jt(a,e,n),Nf(a,t,n)))}function Tf(e,t,a){var n=Zt();ml(e,t,a,n)}function ml(e,t,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ks(e))zf(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var s=t.lastRenderedState,d=l(s,a);if(i.hasEagerState=!0,i.eagerState=d,Vt(d,s))return ns(e,t,i,0),Ke===null&&as(),!1}catch{}finally{}if(a=Jo(e,t,i,n),a!==null)return jt(a,e,n),Nf(a,t,n),!0}return!1}function Br(e,t,a,n){if(n={lane:2,revertLane:xc(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ks(e)){if(t)throw Error(u(479))}else t=Jo(e,a,n,2),t!==null&&jt(t,e,2)}function ks(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function zf(e,t){fi=bs=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Nf(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Nu(e,a)}}var Ts={readContext:St,use:xs,useCallback:nt,useContext:nt,useEffect:nt,useImperativeHandle:nt,useLayoutEffect:nt,useInsertionEffect:nt,useMemo:nt,useReducer:nt,useRef:nt,useState:nt,useDebugValue:nt,useDeferredValue:nt,useTransition:nt,useSyncExternalStore:nt,useId:nt,useHostTransitionStatus:nt,useFormState:nt,useActionState:nt,useOptimistic:nt,useMemoCache:nt,useCacheRefresh:nt,useEffectEvent:nt},Of={readContext:St,use:xs,useCallback:function(e,t){return Nt().memoizedState=[e,t===void 0?null:t],e},useContext:St,useEffect:mf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Es(4194308,4,gf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Es(4194308,4,e,t)},useInsertionEffect:function(e,t){Es(4,2,e,t)},useMemo:function(e,t){var a=Nt();t=t===void 0?null:t;var n=e();if(Un){Za(!0);try{e()}finally{Za(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=Nt();if(a!==void 0){var i=a(t);if(Un){Za(!0);try{a(t)}finally{Za(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=ig.bind(null,Ee,e),[n.memoizedState,e]},useRef:function(e){var t=Nt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ar(e);var t=e.queue,a=Tf.bind(null,Ee,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:zr,useDeferredValue:function(e,t){var a=Nt();return Nr(a,e,t)},useTransition:function(){var e=Ar(!1);return e=xf.bind(null,Ee,e.queue,!0,!1),Nt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=Ee,i=Nt();if(Ne){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),Ke===null)throw Error(u(349));(He&127)!==0||Jd(n,t,a)}i.memoizedState=a;var l={value:a,getSnapshot:t};return i.queue=l,mf(Fd.bind(null,n,l,e),[e]),n.flags|=2048,vi(9,{destroy:void 0},Pd.bind(null,n,l,a,t),null),a},useId:function(){var e=Nt(),t=Ke.identifierPrefix;if(Ne){var a=Sa,n=wa;a=(n&~(1<<32-Gt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=ws++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Ph++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Dr,useFormState:rf,useActionState:rf,useOptimistic:function(e){var t=Nt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Br.bind(null,Ee,!0,a),a.dispatch=t,[e,t]},useMemoCache:xr,useCacheRefresh:function(){return Nt().memoizedState=ng.bind(null,Ee)},useEffectEvent:function(e){var t=Nt(),a={impl:e};return t.memoizedState=a,function(){if((qe&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}},Df={readContext:St,use:xs,useCallback:bf,useContext:St,useEffect:Tr,useImperativeHandle:yf,useInsertionEffect:pf,useLayoutEffect:hf,useMemo:wf,useReducer:Cs,useRef:ff,useState:function(){return Cs(Ga)},useDebugValue:zr,useDeferredValue:function(e,t){var a=lt();return Sf(a,Qe.memoizedState,e,t)},useTransition:function(){var e=Cs(Ga)[0],t=lt().memoizedState;return[typeof e=="boolean"?e:fl(e),t]},useSyncExternalStore:Zd,useId:Af,useHostTransitionStatus:Dr,useFormState:cf,useActionState:cf,useOptimistic:function(e,t){var a=lt();return tf(a,Qe,e,t)},useMemoCache:xr,useCacheRefresh:kf,useEffectEvent:vf},lg={readContext:St,use:xs,useCallback:bf,useContext:St,useEffect:Tr,useImperativeHandle:yf,useInsertionEffect:pf,useLayoutEffect:hf,useMemo:wf,useReducer:Er,useRef:ff,useState:function(){return Er(Ga)},useDebugValue:zr,useDeferredValue:function(e,t){var a=lt();return Qe===null?Nr(a,e,t):Sf(a,Qe.memoizedState,e,t)},useTransition:function(){var e=Er(Ga)[0],t=lt().memoizedState;return[typeof e=="boolean"?e:fl(e),t]},useSyncExternalStore:Zd,useId:Af,useHostTransitionStatus:Dr,useFormState:df,useActionState:df,useOptimistic:function(e,t){var a=lt();return Qe!==null?tf(a,Qe,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:xr,useCacheRefresh:kf,useEffectEvent:vf};function Rr(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:fe({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Hr={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Zt(),i=ln(n);i.payload=t,a!=null&&(i.callback=a),t=sn(e,i,n),t!==null&&(jt(t,e,n),ol(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Zt(),i=ln(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=sn(e,i,n),t!==null&&(jt(t,e,n),ol(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Zt(),n=ln(a);n.tag=2,t!=null&&(n.callback=t),t=sn(e,n,a),t!==null&&(jt(t,e,a),ol(t,e,a))}};function Bf(e,t,a,n,i,l,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,s):t.prototype&&t.prototype.isPureReactComponent?!Wi(a,n)||!Wi(i,l):!0}function Rf(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Hr.enqueueReplaceState(t,t.state,null)}function qn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=fe({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}function Hf(e){ts(e)}function Mf(e){console.error(e)}function _f(e){ts(e)}function zs(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Lf(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Mr(e,t,a){return a=ln(a),a.tag=3,a.payload={element:null},a.callback=function(){zs(e,t)},a}function jf(e){return e=ln(e),e.tag=3,e}function Uf(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var l=n.value;e.payload=function(){return i(l)},e.callback=function(){Lf(t,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){Lf(t,a,n),typeof i!="function"&&(vn===null?vn=new Set([this]):vn.add(this));var d=n.stack;this.componentDidCatch(n.value,{componentStack:d!==null?d:""})})}function sg(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Bn(t,a,i,!0),a=xt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Tt===null?Zs():a.alternate===null&&it===0&&(it=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===vs?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),bc(e,n,i)),!1;case 22:return a.flags|=65536,n===vs?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),bc(e,n,i)),!1}throw Error(u(435,a.tag))}return bc(e,n,i),Zs(),!1}if(Ne)return t=xt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==tr&&(e=Error(u(422),{cause:n}),al(ta(e,a)))):(n!==tr&&(t=Error(u(423),{cause:n}),al(ta(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=ta(n,a),i=Mr(e.stateNode,n,i),dr(e,i),it!==4&&(it=2)),!1;var l=Error(u(520),{cause:n});if(l=ta(l,a),Sl===null?Sl=[l]:Sl.push(l),it!==4&&(it=2),t===null)return!0;n=ta(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=Mr(a.stateNode,n,e),dr(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(vn===null||!vn.has(l))))return a.flags|=65536,i&=-i,a.lanes|=i,i=jf(i),Uf(i,e,a,n),dr(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _r=Error(u(461)),rt=!1;function ft(e,t,a,n){t.child=e===null?Gd(t,null,a,n):jn(t,e.child,a,n)}function qf(e,t,a,n,i){a=a.render;var l=t.ref;if("ref"in n){var s={};for(var d in n)d!=="ref"&&(s[d]=n[d])}else s=n;return Rn(t),n=yr(e,t,a,s,l,i),d=br(),e!==null&&!rt?(wr(e,t,i),$a(e,t,i)):(Ne&&d&&os(t),t.flags|=1,ft(e,t,n,i),t.child)}function Yf(e,t,a,n,i){if(e===null){var l=a.type;return typeof l=="function"&&!Po(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,Gf(e,t,l,n,i)):(e=ls(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!Vr(e,i)){var s=l.memoizedProps;if(a=a.compare,a=a!==null?a:Wi,a(s,n)&&e.ref===t.ref)return $a(e,t,i)}return t.flags|=1,e=La(l,n),e.ref=t.ref,e.return=t,t.child=e}function Gf(e,t,a,n,i){if(e!==null){var l=e.memoizedProps;if(Wi(l,n)&&e.ref===t.ref)if(rt=!1,t.pendingProps=n=l,Vr(e,i))(e.flags&131072)!==0&&(rt=!0);else return t.lanes=e.lanes,$a(e,t,i)}return Lr(e,t,a,n,i)}function $f(e,t,a,n){var i=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~l}else n=0,t.child=null;return Vf(e,t,l,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&fs(t,l!==null?l.cachePool:null),l!==null?Id(t,l):mr(),Xd(t);else return n=t.lanes=536870912,Vf(e,t,l!==null?l.baseLanes|a:a,a,n)}else l!==null?(fs(t,l.cachePool),Id(t,l),cn(),t.memoizedState=null):(e!==null&&fs(t,null),mr(),cn());return ft(e,t,i,a),t.child}function vl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Vf(e,t,a,n,i){var l=or();return l=l===null?null:{parent:st._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&fs(t,null),mr(),Xd(t),e!==null&&Bn(e,t,n,!0),t.childLanes=i,null}function Ns(e,t){return t=Os({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function If(e,t,a){return jn(t,e.child,null,a),e=Ns(t,t.pendingProps),e.flags|=2,It(t),t.memoizedState=null,e}function og(e,t,a){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ne){if(n.mode==="hidden")return e=Ns(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},vl(null,e);if(pr(t),(e=Je)?(e=gv(e,ia),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Fa!==null?{id:wa,overflow:Sa}:null,retryLane:536870912,hydrationErrors:null},a=Td(e),a.return=t,t.child=a,pt=t,Je=null)):e=null,e===null)throw en(t);return t.lanes=536870912,null}return Ns(t,n)}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(pr(t),i)if(t.flags&256)t.flags&=-257,t=If(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(rt||Bn(e,t,a,!1),i=(a&e.childLanes)!==0,rt||i){if(on.current===null){if(n=Ke,n!==null&&(s=Ou(n,a),s!==0&&s!==l.retryLane))throw l.retryLane=s,zn(e,s),jt(n,e,s),_r;Zs()}t=If(e,t,a)}else e=l.treeContext,Je=sa(s.nextSibling),pt=t,Ne=!0,Wa=null,ia=!1,e!==null&&Od(t,e),t=Ns(t,n),t.flags|=134221824;return t}return e=La(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Lr(e,t,a,n,i){return Rn(t),a=yr(e,t,a,n,void 0,i),n=br(),e!==null&&!rt?(wr(e,t,i),$a(e,t,i)):(Ne&&n&&os(t),t.flags|=1,ft(e,t,a,i),t.child)}function Xf(e,t,a,n,i,l){return Rn(t),t.updateQueue=null,a=Kd(t,n,a,i),Qd(e),n=br(),e!==null&&!rt?(wr(e,t,l),$a(e,t,l)):(Ne&&n&&os(t),t.flags|=1,ft(e,t,a,l),t.child)}function Qf(e,t,a,n,i){if(Rn(t),t.stateNode===null){var l=li,s=a.contextType;typeof s=="object"&&s!==null&&(l=St(s)),l=new a(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Hr,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},cr(t),s=a.contextType,l.context=typeof s=="object"&&s!==null?St(s):li,l.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Rr(t,a,s,n),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(s=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),s!==l.state&&Hr.enqueueReplaceState(l,l.state,null),cl(t,n,l,i),rl(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var d=t.memoizedProps,v=qn(a,d);l.props=v;var C=l.context,B=a.contextType;s=li,typeof B=="object"&&B!==null&&(s=St(B));var L=a.getDerivedStateFromProps;B=typeof L=="function"||typeof l.getSnapshotBeforeUpdate=="function",d=t.pendingProps!==d,B||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(d||C!==s)&&Rf(t,l,n,s),nn=!1;var w=t.memoizedState;l.state=w,cl(t,n,l,i),rl(),C=t.memoizedState,d||w!==C||nn?(typeof L=="function"&&(Rr(t,a,L,n),C=t.memoizedState),(v=nn||Bf(t,a,v,n,w,C,s))?(B||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=C),l.props=n,l.state=C,l.context=s,n=v):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,ur(e,t),s=t.memoizedProps,B=qn(a,s),l.props=B,L=t.pendingProps,w=l.context,C=a.contextType,v=li,typeof C=="object"&&C!==null&&(v=St(C)),d=a.getDerivedStateFromProps,(C=typeof d=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==L||w!==v)&&Rf(t,l,n,v),nn=!1,w=t.memoizedState,l.state=w,cl(t,n,l,i),rl();var N=t.memoizedState;s!==L||w!==N||nn||e!==null&&e.dependencies!==null&&us(e.dependencies)?(typeof d=="function"&&(Rr(t,a,d,n),N=t.memoizedState),(B=nn||Bf(t,a,B,n,w,N,v)||e!==null&&e.dependencies!==null&&us(e.dependencies))?(C||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,N,v),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,N,v)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&w===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&w===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=N),l.props=n,l.state=N,l.context=v,n=B):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&w===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&w===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,pi(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=jn(t,e.child,null,i),t.child=jn(t,null,a,i)):ft(e,t,a,i),t.memoizedState=l.state,e=t.child):e=$a(e,t,i),e}function Kf(e,t,a,n){return On(),t.flags|=256,ft(e,t,a,n),t.child}var jr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ur(e){return{baseLanes:e,cachePool:_d()}}function qr(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Kt),e}function Zf(e,t,a){var n=t.pendingProps,i=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(Ct.current&2)!==0),s&&(i=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ne){if(i?rn(t):cn(),(e=Je)?(e=gv(e,ia),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Fa!==null?{id:wa,overflow:Sa}:null,retryLane:536870912,hydrationErrors:null},a=Td(e),a.return=t,t.child=a,pt=t,Je=null)):e=null,e===null)throw en(t);return Uc(e)?t.lanes=32:t.lanes=536870912,null}return l=n.children,n=n.fallback,i?(cn(),i=t.mode,l=Os({mode:"hidden",children:l},i),n=Nn(n,i,a,null),l.return=t,n.return=t,l.sibling=n,t.child=l,n=t.child,n.memoizedState=Ur(a),n.childLanes=qr(e,s,a),t.memoizedState=jr,vl(null,n)):(rn(t),Yr(t,l))}var d=e.memoizedState;if(d!==null){var v=d.dehydrated;if(v!==null)return rg(e,t,l,s,n,v,d,a)}return i?(cn(),i=n.fallback,l=t.mode,d=e.child,v=d.sibling,n=La(d,{mode:"hidden",children:n.children}),n.subtreeFlags=d.subtreeFlags&1206910976,v!==null?i=La(v,i):(i=Nn(i,l,a,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,vl(null,n),n=t.child,i=e.child.memoizedState,i===null?i=Ur(a):(l=i.cachePool,l!==null?(d=st._currentValue,l=l.parent!==d?{parent:d,pool:d}:l):l=_d(),i={baseLanes:i.baseLanes|a,cachePool:l}),n.memoizedState=i,n.childLanes=qr(e,s,a),t.memoizedState=jr,vl(e.child,n)):(rn(t),a=e.child,e=a.sibling,a=La(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function Yr(e,t){return t=Os({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Os(e,t){return e=Ht(22,e,null,t),e.lanes=0,e}function Ds(e,t,a){return jn(t,e.child,null,a),e=Yr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function rg(e,t,a,n,i,l,s,d){if(a)return t.flags&256?(rn(t),t.flags&=-257,Ds(e,t,d)):t.memoizedState!==null?(cn(),t.child=e.child,t.flags|=128,null):(cn(),l=i.fallback,s=t.mode,i=Os({mode:"visible",children:i.children},s),l=Nn(l,s,d,null),l.flags|=2,i.return=t,l.return=t,i.sibling=l,t.child=i,jn(t,e.child,null,d),i=t.child,i.memoizedState=Ur(d),i.childLanes=qr(e,n,d),t.memoizedState=jr,vl(null,i));if(rn(t),Uc(l)){if(n=l.nextSibling&&l.nextSibling.dataset,n)var v=n.dgst;return n=v,n!==""&&(i=Error(u(419)),i.stack="",i.digest=n,al({value:i,source:null,stack:null})),Ds(e,t,d)}if(rt||Bn(e,t,d,!1),n=(d&e.childLanes)!==0,rt||n){if(on.current!==null)return Ds(e,t,d);if(n=Ke,n!==null&&(i=Ou(n,d),i!==0&&i!==s.retryLane))throw s.retryLane=i,zn(e,i),jt(n,e,i),_r;return jc(l)||Zs(),Ds(e,t,d)}return jc(l)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Je=sa(l.nextSibling),pt=t,Ne=!0,Wa=null,ia=!1,e!==null&&Od(t,e),t=Yr(t,i.children),t.flags|=134221824,t)}function Jf(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),cs(e.return,t,a)}function Pf(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&ys(a)===null&&(t=e),e=e.sibling}return t}function Bs(e,t,a,n,i,l){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:l}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=i,s.treeForkCount=l)}function Gr(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function $r(e,t,a){var n=t.pendingProps,i=n.revealOrder,l=n.tail;n=n.children;var s=Ct.current;if(t.flags&128)return ul(t,s),null;var d=(s&2)!==0;if(d?(s=s&1|2,t.flags|=128):s&=1,ul(t,s),i==="backwards"&&e!==null?(Gr(e),ft(e,t,n,a),Gr(e)):ft(e,t,n,a),n=Ne?tl:0,!d&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Jf(e,a,t);else if(e.tag===19)Jf(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":a=Pf(t.child),a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null,Gr(t)),Bs(t,!0,i,null,l,n);break;case"unstable_legacy-backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ys(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}Bs(t,!0,a,null,l,n);break;case"together":Bs(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=Pf(t.child),a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),Bs(t,!1,i,a,l,n)}return t.child}function Ff(e,t,a){var n=t.pendingProps;return tn(t,t.type,n.value),ft(e,t,n.children,a),t.child}function $a(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),mn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Bn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=La(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=La(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Vr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&us(e)))}function cg(e,t,a){switch(t.tag){case 3:Da(t,t.stateNode.containerInfo),tn(t,st,e.memoizedState.cache),On();break;case 27:case 5:Ka(t);break;case 4:Da(t,t.stateNode.containerInfo);break;case 10:tn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,pr(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return rn(t),t.flags|=128,null;n=Bn(e,t,a,!1);var i=t.child.childLanes;return n||(a&i)!==0?Zf(e,t,a):(rn(t),e=$a(e,t,a),e!==null?e.sibling:null)}rn(t);break;case 19:if(t.flags&128)return $r(e,t,a);if(i=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(Bn(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return $r(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ul(t,Ct.current),n)break;return null;case 22:return t.lanes=0,$f(e,t,a,t.pendingProps);case 24:tn(t,st,e.memoizedState.cache)}return $a(e,t,a)}function Wf(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)rt=!0;else{if(!Vr(e,a)&&(t.flags&128)===0)return rt=!1,cg(e,t,a);rt=(e.flags&131072)!==0}else rt=!1,Ne&&(t.flags&1048576)!==0&&Nd(t,tl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=_n(t.elementType),t.type=e,typeof e=="function")Po(e)?(n=qn(e,n),t.tag=1,t=Qf(null,t,e,n,a)):(t.tag=0,t=Lr(null,t,e,n,a));else{if(e!=null){var i=e.$$typeof;if(i===U){t.tag=11,t=qf(null,t,e,n,a);break e}else if(i===de){t.tag=14,t=Yf(null,t,e,n,a);break e}else if(i===ie){t.tag=10,t.type=e,t=Ff(null,t,a);break e}}throw t=Se(e)||e,Error(u(306,t,""))}}return t;case 0:return Lr(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=qn(n,t.pendingProps),Qf(e,t,n,i,a);case 3:e:{if(Da(t,t.stateNode.containerInfo),e===null)throw Error(u(387));n=t.pendingProps;var l=t.memoizedState;i=l.element,ur(e,t),cl(t,n,null,a);var s=t.memoizedState;if(n=s.cache,tn(t,st,n),n!==l.cache&&ir(t,[st],a,!0),rl(),n=s.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Kf(e,t,n,a);break e}else if(n!==i){i=ta(Error(u(424)),t),al(i),t=Kf(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Je=sa(e.firstChild),pt=t,Ne=!0,Wa=null,ia=!0,a=Gd(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(On(),n===i){t=$a(e,t,a);break e}ft(e,t,n,a)}t=t.child}return t;case 26:return pi(e,t),e===null?(a=Ev(t.type,null,t.pendingProps,null))?t.memoizedState=a:Ne||(t.stateNode=nv(t.type,t.pendingProps,yt.current,t)):t.memoizedState=Ev(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ka(t),e===null&&Ne&&(n=t.stateNode=wv(t.type,t.pendingProps,yt.current),pt=t,ia=!0,i=Je,gn(t.type)?(qc=i,Je=sa(n.firstChild)):Je=i),ft(e,t,t.pendingProps.children,a),pi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ne&&((i=n=Je)&&(n=ny(n,t.type,t.pendingProps,ia),n!==null?(t.stateNode=n,pt=t,Je=sa(n.firstChild),ia=!1,i=!0):i=!1),i||en(t)),Ka(t),i=t.type,l=t.pendingProps,s=e!==null?e.memoizedProps:null,n=l.children,Dc(i,l)?n=null:s!==null&&Dc(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=yr(e,t,Fh,null,null,a),Ri._currentValue=i),pi(e,t),ft(e,t,n,a),t.child;case 6:return e===null&&Ne&&((e=a=Je)&&(a=iy(a,t.pendingProps,ia),a!==null?(t.stateNode=a,pt=t,Je=null,e=!0):e=!1),e||en(t)),null;case 13:return Zf(e,t,a);case 4:return Da(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=jn(t,null,n,a):ft(e,t,n,a),t.child;case 11:return qf(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,pi(e,t),ft(e,t,n,a),t.child;case 8:return ft(e,t,t.pendingProps.children,a),t.child;case 12:return ft(e,t,t.pendingProps.children,a),t.child;case 10:return Ff(e,t,a);case 9:return i=t.type._context,n=t.pendingProps.children,Rn(t),i=St(i),n=n(i),t.flags|=1,ft(e,t,n,a),t.child;case 14:return Yf(e,t,t.type,t.pendingProps,a);case 15:return Gf(e,t,t.type,t.pendingProps,a);case 19:return $r(e,t,a);case 31:return og(e,t,a);case 22:return $f(e,t,a,t.pendingProps);case 24:return Rn(t),n=St(st),e===null?(i=or(),i===null&&(i=Ke,l=lr(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=a),i=l),t.memoizedState={parent:n,cache:i},cr(t),tn(t,st,i)):((e.lanes&a)!==0&&(ur(e,t),cl(t,null,null,a),rl()),i=e.memoizedState,l=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),tn(t,st,n)):(n=l.cache,tn(t,st,n),n!==i.cache&&ir(t,[st],a,!0))),ft(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:Ne&&os(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:pi(e,t),ft(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function Va(e){e.flags|=4}function Ir(e,t,a,n,i){var l;if((l=(e.mode&32)!==0)&&(l=a===null?zv(t,n):zv(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),l){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Hm())e.flags|=8192;else throw Ln=vs,rr}else e.flags&=-16777217}function em(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Nv(t))if(Hm())e.flags|=8192;else throw Ln=vs,rr}function Rs(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Tu():536870912,e.lanes|=t,wi|=t)}function pl(e,t){if(!Ne)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Pe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function ug(e,t,a){var n=t.pendingProps;switch(er(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pe(t),null;case 1:return Pe(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),qa(st),Ut(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ri(t)?Va(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ar())),Pe(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(Va(t),l!==null?(Pe(t),em(t,l)):(Pe(t),Ir(t,i,null,n,a))):l?l!==e.memoizedState?(Va(t),Pe(t),em(t,l)):(Pe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Va(t),Pe(t),Ir(t,i,e,n,a)),null;case 27:if(O(t),a=yt.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Va(t);else{if(!n){if(t.stateNode===null)throw Error(u(166));return Pe(t),t.subtreeFlags&=-33554433,null}e=ut.current,ri(t)?Dd(t):(e=wv(i,n,a),t.stateNode=e,Va(t))}return Pe(t),t.subtreeFlags&=-33554433,null;case 5:if(O(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Va(t);else{if(!n){if(t.stateNode===null)throw Error(u(166));return Pe(t),t.subtreeFlags&=-33554433,null}if(l=ut.current,ri(t))Dd(t);else{var s=kl(yt.current);switch(l){case 1:l=s.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=s.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=s.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=s.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=s.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?s.createElement(i,{is:n.is}):s.createElement(i)}}l[wt]=t,l[Rt]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)l.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=l;e:switch(At(l,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Va(t)}}return Pe(t),t.subtreeFlags&=-33554433,Ir(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Va(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(u(166));if(e=yt.current,ri(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=pt,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[wt]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Wm(e.nodeValue,a)),e||en(t,!0)}else e=kl(e).createTextNode(n),e[wt]=t,t.stateNode=e}return Pe(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=ri(t),a!==null){if(e===null){if(!n)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[wt]=t}else On(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),e=!1}else a=ar(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(It(t),t):(It(t),null);if((t.flags&128)!==0)throw Error(u(558))}return Pe(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ri(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(u(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(u(317));i[wt]=t}else On(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),i=!1}else i=ar(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(It(t),t):(It(t),null)}return It(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==i&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Rs(t,t.updateQueue),Pe(t),null);case 4:return Ut(),e===null&&kc(t.stateNode.containerInfo),t.flags|=67108864,Pe(t),null;case 10:return qa(t.type),Pe(t),null;case 19:if(hr(t),n=t.memoizedState,n===null)return Pe(t),null;if(i=(t.flags&128)!==0,l=n.rendering,l===null)if(i)pl(n,!1);else{if(it!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=ys(e),l!==null){for(t.flags|=128,pl(n,!1),e=l.updateQueue,t.updateQueue=e,Rs(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)kd(a,e),a=a.sibling;return ul(t,Ct.current&1|2),Ne&&ja(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&qt()>Is&&(t.flags|=128,i=!0,pl(n,!1),t.lanes=4194304)}else{if(!i)if(e=ys(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Rs(t,e),pl(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!l.alternate&&!Ne)return Pe(t),null}else 2*qt()-n.renderingStartTime>Is&&a!==536870912&&(t.flags|=128,i=!0,pl(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=qt(),e.sibling=null,l=Ct.current,l=i?l&1|2:l&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||Ne?ul(t,l):(a=l,Oe(xt,t),Oe(Ct,a),Tt===null&&(Tt=t)),Ne&&ja(t,n.treeForkCount),e}return Pe(t),null;case 22:case 23:return It(t),vr(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Pe(t),t.subtreeFlags&6&&(t.flags|=8192)):Pe(t),a=t.updateQueue,a!==null&&Rs(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&Ue(Mn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),qa(st),Pe(t),null;case 25:return null;case 30:return t.flags|=33554432,Pe(t),null}throw Error(u(156,t.tag))}function dg(e,t){switch(er(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return qa(st),Ut(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return O(t),null;case 31:if(t.memoizedState!==null){if(It(t),t.alternate===null)throw Error(u(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(It(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return hr(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ut(),null;case 10:return qa(t.type),null;case 22:case 23:return It(t),vr(),e!==null&&Ue(Mn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return qa(st),null;case 25:return null;default:return null}}function tm(e,t){switch(er(t),t.tag){case 3:qa(st),Ut();break;case 26:case 27:case 5:O(t);break;case 4:Ut();break;case 31:t.memoizedState!==null&&It(t);break;case 13:It(t);break;case 19:hr(t);break;case 10:qa(t.type);break;case 22:case 23:It(t),vr(),e!==null&&Ue(Mn);break;case 24:qa(st)}}function hl(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var l=a.create,s=a.inst;n=l(),s.destroy=n}a=a.next}while(a!==i)}}catch(d){Ve(t,t.return,d)}}function un(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var l=i.next;n=l;do{if((n.tag&e)===e){var s=n.inst,d=s.destroy;if(d!==void 0){s.destroy=void 0,i=t;var v=a,C=d;try{C()}catch(B){Ve(i,v,B)}}}n=n.next}while(n!==l)}}catch(B){Ve(t,t.return,B)}}function am(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Vd(t,a)}catch(n){Ve(e,e.return,n)}}}function nm(e,t,a){a.props=qn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Ve(e,t,n)}}function xa(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var i=e.stateNode,l=Ma(e.memoizedProps,i);(i.ref===null||i.ref.name!==l)&&(i.ref=uv(l)),n=i.ref;break;case 7:if(e.stateNode===null){var s=new Jt(e);f(e.child,!1,ty,s,void 0,void 0),e.stateNode=s}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(d){Ve(e,t,d)}}function Et(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){Ve(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){Ve(e,t,i)}else a.current=null}function Hs(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)hv(e.stateNode,t[a])}function im(e){for(var t=e.return;t!==null&&(Qr(t)&&hv(e.stateNode,t.stateNode),!Xr(t));)t=t.return}function gl(e){for(var t=e.return;t!==null&&(Qr(t)&&ay(e.stateNode,t.stateNode),!Xr(t));)t=t.return}function Xr(e){return e.tag===5||e.tag===3||e.tag===27}function Qr(e){return e&&e.tag===7&&e.stateNode!==null}function Kr(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){Ve(e,e.return,i)}}function Zr(e,t,a){try{var n=e.stateNode;Lg(n,e.type,a,t),n[Rt]=t}catch(i){Ve(e,e.return,i)}}function lm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&gn(e.type)||e.tag===4}function Jr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||lm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&gn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Pr(e,t,a,n){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(i),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ba)),Hs(e,n),je=!0;else if(i!==4&&(i===27&&(Hs(e,n),n=null,gn(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Pr(e,t,a,n),e=e.sibling;e!==null;)Pr(e,t,a,n),e=e.sibling}function Ms(e,t,a,n){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?a.insertBefore(i,t):a.appendChild(i),Hs(e,n),je=!0;else if(i!==4&&(i===27&&(Hs(e,n),n=null,gn(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Ms(e,t,a,n),e=e.sibling;e!==null;)Ms(e,t,a,n),e=e.sibling}function sm(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);At(t,n,a),t[wt]=e,t[Rt]=a}catch(l){Ve(e,e.return,l)}}var _s=!1,Xt=null;function om(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(_s=!0)}var Ca=null;function rm(){var e=Ca;return Ca=null,e}var Mt=0;function hi(e,t,a,n,i){return Mt=0,cm(e.child,t,a,n,i)}function cm(e,t,a,n,i){for(var l=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(n!==null){var d=Hc(s);n.push(d),d.view&&(l=!0)}else l||Hc(s).view&&(l=!0);_s=!0,rv(s,Mt===0?t:t+"_"+Mt,a),Mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||cm(e.child,t,a,n,i)&&(l=!0));e=e.sibling}return l}function Ea(e,t){for(;e!==null;)e.tag===5?cv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ea(e.child,t)),e=e.sibling}function Ls(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ls(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var a=t.name;t=_a(t.default,t.share),t!=="none"&&(hi(e,a,t,null,!1)||Ea(e.child,!1))}e=e.sibling}}function Fr(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,i=Ma(n,a),l=_a(n.default,a.paired?n.share:n.enter);l!=="none"?hi(e,i,l,null,!1)?(Ls(e),a.paired||t||Ei(e,n.onEnter)):Ea(e.child,!1):Ls(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fr(e,t),e=e.sibling;else Ls(e)}function Wr(e){if(Xt!==null&&Xt.size!==0){var t=Xt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=t.get(n);if(i!==void 0){var l=_a(a.default,a.share);if(l!=="none"&&(hi(e,n,l,null,!1)?(l=e.stateNode,i.paired=l,l.paired=i,Ei(e,a.onShare)):Ea(e.child,!1)),t.delete(n),t.size===0)break}}}Wr(e)}e=e.sibling}}}function ec(e){if(e.tag===30){var t=e.memoizedProps,a=Ma(t,e.stateNode),n=Xt!==null?Xt.get(a):void 0,i=_a(t.default,n!==void 0?t.share:t.exit);i!=="none"&&(hi(e,a,i,null,!1)?n!==void 0?(i=e.stateNode,n.paired=i,i.paired=n,Xt.delete(a),Ei(e,t.onShare)):Ei(e,t.onExit):Ea(e.child,!1)),Xt!==null&&Wr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ec(e),e=e.sibling;else Xt!==null&&Wr(e)}function um(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Ma(t,e.stateNode);t=_a(t.default,t.update),e.flags&=-5,t!=="none"&&hi(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&um(e);e=e.sibling}}function tc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ea(e.child,!1))}tc(e)}e=e.sibling}}function js(e){if(e.tag===30)e.stateNode.paired=null,Ea(e.child,!1),tc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)js(e),e=e.sibling;else tc(e)}function dm(e){for(e=e.child;e!==null;)e.tag===30?Ea(e.child,!1):(e.subtreeFlags&33554432)!==0&&dm(e),e=e.sibling}function ac(e,t,a,n,i,l,s){for(var d=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(l!==null&&Mt<l.length){var C=l[Mt],B=Hc(v);(C.view||B.view)&&(d=!0);var L;if(L=(e.flags&4)===0)if(B.clip)L=!0;else{L=C.rect;var w=B.rect;L=L.y!==w.y||L.x!==w.x||L.height!==w.height||L.width!==w.width}L&&(e.flags|=4),B.abs?B=!C.abs:(C=C.rect,B=B.rect,B=C.height!==B.height||C.width!==B.width),B&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&rv(v,Mt===0?a:a+"_"+Mt,i),d&&(e.flags&4)!==0||(Ca===null&&(Ca=[]),Ca.push(v,Mt===0?n:n+"_"+Mt,t.memoizedProps)),Mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:ac(e,t.child,a,n,i,l,s)&&(d=!0));t=t.sibling}return d}function fm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,i=Ma(a,n),l=_a(a.default,a.update),s;s=e.memoizedState,e.memoizedState=null,n=e;var d=e.child;Mt=0,i=ac(n,d,i,i,l,s,!1),(e.flags&4)!==0&&i&&Ei(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&fm(e);e=e.sibling}}var ht=!1,Ye=!1,Aa=!1,nc=!1,mm=typeof WeakSet=="function"?WeakSet:Set,gt=null,ka=!1,yl=!1,Us=!1,ic=!1;function fg(e,t,a){if(e=e.containerInfo,Nc=Hi,e=hd(e),Vo(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var l=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var d=0,v=-1,C=-1,B=0,L=0,w=e,N=null;t:for(;;){for(var P;w!==n||l!==0&&w.nodeType!==3||(v=d+l),w!==s||i!==0&&w.nodeType!==3||(C=d+i),w.nodeType===3&&(d+=w.nodeValue.length),(P=w.firstChild)!==null;)N=w,w=P;for(;;){if(w===e)break t;if(N===n&&++B===l&&(v=d),N===s&&++L===i&&(C=d),(P=w.nextSibling)!==null)break;w=N,N=w.parentNode}w=P}n=v===-1||C===-1?null:{start:v,end:C}}else n=null}n=n||{start:0,end:0}}else n=null;for(Oc={focusedElem:e,selectionRange:n},Hi=!1,a=(a&335544064)===a,gt=t,t=a?9270:1024;gt!==null;){if(e=gt,a&&(n=e.deletions,n!==null))for(l=0;l<n.length;l++)a&&ec(n[l]);if(e.alternate===null&&(e.flags&2)!==0)a&&om(e),qs(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&ec(n),qs(a);continue}else if(n!==null&&n.memoizedState!==null){a&&om(e),qs(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,gt=n):(a&&um(e),qs(a))}}Xt=null}function qs(e){for(;gt!==null;){var t=gt,a=e,n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var l=t.stateNode;try{var s=qn(t.type,i);a=l.getSnapshotBeforeUpdate(s,n),l.__reactInternalSnapshotBeforeUpdate=a}catch(d){Ve(t,t.return,d)}}break;case 3:if((i&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)Lc(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":Lc(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Ma(n.memoizedProps,n.stateNode),i=t.memoizedProps,i=_a(i.default,i.update),i!=="none"&&hi(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(u(163))}if(n=t.sibling,n!==null){n.return=t.return,gt=n;break}gt=t.return}}function vm(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ta(e,a),n&4&&hl(5,a);break;case 1:if(Ta(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){Ve(a,a.return,s)}else{var i=qn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Ve(a,a.return,s)}}n&64&&am(a),n&512&&xa(a,a.return);break;case 3:if(Ta(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Vd(e,t)}catch(s){Ve(a,a.return,s)}}break;case 27:t===null&&n&4&&sm(a);case 26:case 5:Ta(e,a),t===null&&n&4&&Kr(a),n&512&&xa(a,a.return);break;case 12:Ta(e,a);break;case 31:Ta(e,a),n&4&&ym(e,a);break;case 13:Ta(e,a),n&4&&bm(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Eg.bind(null,a),ly(e,a))));break;case 22:if(n=a.memoizedState!==null||ht,!n){var l=t!==null&&t.memoizedState!==null||Ye;t=ht,i=Ye,ht=n,(Ye=l)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),fa(e,a,n)):Ta(e,a),ht=t,Ye=i}break;case 30:Ta(e,a),n&512&&xa(a,a.return);break;case 7:n&512&&xa(a,a.return);default:Ta(e,a)}}function lc(e,t){for(e=e.child;e!==null;)pm(e,t),e=e.sibling}function pm(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=e.stateNode,l=e.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null;i.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(v){Ve(e,e.return,v)}sc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,je=!0}catch(v){Ve(e,e.return,v)}break;case 18:try{var d=e.stateNode;t?ov(d,!0):ov(e.stateNode,!1)}catch(v){Ve(e,e.return,v)}break;case 22:case 23:e.memoizedState===null&&lc(e,t);break;default:lc(e,t)}}function sc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:pm(a,n);break e;case 22:a.memoizedState===null&&sc(a,n);break e;default:sc(a,n)}}e=e.sibling}}function hm(e){var t=e.alternate;t!==null&&(e.alternate=null,hm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Il(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tt=null,_t=!1;function ua(e,t,a){for(a=a.child;a!==null;)gm(e,t,a),a=a.sibling}function gm(e,t,a){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(Yi,a)}catch{}switch(a.tag){case 26:Ye||Et(a,t),ua(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ye&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ye||Et(a,t),gl(a);var n=tt,i=_t;gn(a.type)&&(tt=a.stateNode,_t=!1),ua(e,t,a),Sv(a.stateNode,a.type,a.memoizedProps),tt=n,_t=i;break;case 5:Ye||Et(a,t),gl(a);case 6:if(a.tag===6&&gl(a),n=tt,i=_t,tt=null,ua(e,t,a),tt=n,_t=i,tt!==null)if(_t)try{(tt.nodeType===9?tt.body:tt.nodeName==="HTML"?tt.ownerDocument.body:tt).removeChild(a.stateNode),je=!0}catch(l){Ve(a,t,l)}else try{tt.removeChild(a.stateNode),je=!0}catch(l){Ve(a,t,l)}break;case 18:tt!==null&&(_t?(e=tt,sv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Mi(e)):sv(tt,a.stateNode));break;case 4:n=tt,i=_t,tt=a.stateNode.containerInfo,_t=!0,ua(e,t,a),tt=n,_t=i;break;case 0:case 11:case 14:case 15:un(2,a,t),Ye||un(4,a,t),ua(e,t,a);break;case 1:Ye||(Et(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&nm(a,t,n)),ua(e,t,a);break;case 21:ua(e,t,a);break;case 22:Ye=(n=Ye)||a.memoizedState!==null,ua(e,t,a),Ye=n;break;case 30:Et(a,t),ua(e,t,a);break;case 7:Ye||Et(a,t),ua(e,t,a);break;default:ua(e,t,a)}}function ym(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Mi(e)}catch(a){Ve(t,t.return,a)}}}function bm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Mi(e)}catch(a){Ve(t,t.return,a)}}function mg(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new mm),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new mm),t;default:throw Error(u(435,e.tag))}}function Ys(e,t){var a=mg(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var i=Ag.bind(null,e,n);n.then(i,i)}})}function Ot(e,t,a){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var l=n[i],s=e,d=t,v=d;e:for(;v!==null;){switch(v.tag){case 27:if(gn(v.type)){tt=v.stateNode,_t=!1;break e}break;case 5:tt=v.stateNode,_t=!1;break e;case 3:case 4:tt=v.stateNode.containerInfo,_t=!0;break e}v=v.return}if(tt===null)throw Error(u(160));gm(s,d,l),tt=null,_t=!1,s=l.alternate,s!==null&&(s.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wm(t,e,a),t=t.sibling}var da=null;function wm(e,t,a){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var l=0;l<n.length;l++){var s=n[l];s.ref.impl=s.nextImpl}Ot(t,e,a),Dt(e),i&4&&(un(3,e,e.return),hl(3,e),un(5,e,e.return));break;case 1:Ot(t,e,a),Dt(e),i&512&&(Ye||n===null||Et(n,n.return)),i&64&&ht&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(l=da,Ot(t,e,a),Dt(e),i&512&&(Ye||n===null||Et(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(ht)e.stateNode=nv(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,i=l.ownerDocument||l;t:switch(t){case"title":n=i.getElementsByTagName("title")[0],(!n||n[Vi]||n[wt]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(t),i.head.insertBefore(n,i.querySelector("head > title"))),At(n,t,a),n[wt]=e,vt(n),t=n;break e;case"link":if(l=Tv("link","href",i).get(t+(a.href||""))){for(s=0;s<l.length;s++)if(n=l[s],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){l.splice(s,1);break t}}n=i.createElement(t),At(n,t,a),i.head.appendChild(n);break;case"meta":if(l=Tv("meta","content",i).get(t+(a.content||""))){for(s=0;s<l.length;s++)if(n=l[s],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){l.splice(s,1);break t}}n=i.createElement(t),At(n,t,a),i.head.appendChild(n);break;default:throw Error(u(468,t))}n[wt]=e,vt(n),t=n}e.stateNode=t}else ht||Vc(l,e.type,e.stateNode);else e.stateNode=kv(l,a,e.memoizedProps);else i!==a?(i===null?(t=n.stateNode,t===null||Ye||t.parentNode.removeChild(t)):i.count--,a===null?ht||Vc(l,e.type,e.stateNode):kv(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Zr(e,e.memoizedProps,n.memoizedProps);break;case 27:Ot(t,e,a),Dt(e),i&512&&(Ye||n===null||Et(n,n.return)),n!==null&&i&4&&Zr(e,e.memoizedProps,n.memoizedProps);break;case 5:if(l=Aa,Aa=!1,Ot(t,e,a),Aa=l,Dt(e),i&512&&(Ye||n===null||Et(n,n.return)),e.flags&32){t=e.stateNode;try{Fn(t,""),je=!0}catch(B){Ve(e,e.return,B)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Zr(e,t,n!==null?n.memoizedProps:t)),i&1024&&(nc=!0);break;case 6:if(Ot(t,e,a),Dt(e),i&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,je=!0}catch(B){Ve(e,e.return,B)}}break;case 3:if(je=!1,ao=null,l=da,da=Tl(t.containerInfo),Ot(t,e,a),da=l,Dt(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Mi(t.containerInfo)}catch(B){Ve(e,e.return,B)}nc&&(nc=!1,Sm(e)),je=!1;break;case 4:i=Aa,Aa=ht,n=qu(),l=da,da=Tl(e.stateNode.containerInfo),Ot(t,e,a),Dt(e),da=l,je&&yl&&(Us=!0),je=n,Aa=i;break;case 12:Ot(t,e,a),Dt(e);break;case 31:Ot(t,e,a),Dt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ys(e,t)));break;case 13:Ot(t,e,a),Dt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Vs=qt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ys(e,t)));break;case 22:l=e.memoizedState!==null,s=n!==null&&n.memoizedState!==null;var d=ht,v=Ye,C=Aa;ht=d||l,Aa=C||l,Ye=v||s,Ot(t,e,a),Ye=v,Aa=C,ht=d,Dt(e),i&8192&&(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,!l||n===null||s||ht||Ye||(t=s||Ye,a=ht,n=Ye,ht=l||ht,Ye=t,dn(e,2),ht=a,Ye=n),!l&&Aa||lc(e,l)),i&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Ys(e,a))));break;case 19:Ot(t,e,a),Dt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ys(e,t)));break;case 30:i&512&&(Ye||n===null||Et(n,n.return)),i=qu(),l=yl,s=(a&335544064)===a,d=e.memoizedProps,yl=s&&_a(d.default,d.update)!=="none",Ot(t,e,a),Dt(e),s&&n!==null&&je&&(e.flags|=4),yl=l,je=i;break;case 21:break;case 7:i&512&&(Ye||n===null||Et(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:Ot(t,e,a),Dt(e)}}function Dt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(lm(n)){a=n;break}n=n.return}n=null;for(var i=e.return;i!==null;){if(Qr(i)){var l=i.stateNode;n===null?n=[l]:n.push(l)}if(Xr(i))break;i=i.return}var s=n;if(a==null)throw Error(u(160));switch(a.tag){case 27:var d=a.stateNode,v=Jr(e);Ms(e,v,d,s);break;case 5:var C=a.stateNode;a.flags&32&&(Fn(C,""),a.flags&=-33);var B=Jr(e);Ms(e,B,C,s);break;case 3:case 4:var L=a.stateNode.containerInfo,w=Jr(e);Pr(e,w,L,s);break;default:throw Error(u(161))}}catch(N){Ve(e,e.return,N)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Sm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Sm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Hi=!0,t.reset(),Hi=!1),e=e.sibling}}function gi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)xm(t,e),t=t.sibling;else fm(t)}function xm(e,t){var a=e.alternate;if(a===null)Fr(e,!1);else switch(e.tag){case 3:if(ic=ka=!1,rm(),gi(t,e),!ka&&!Us){if(e=Ca,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var i=e[n+1];cv(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ic=!0}Ca=null;break;case 5:gi(t,e);break;case 4:n=ka,ka=!1,gi(t,e),ka&&(Us=!0),ka=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Fr(e,!1):gi(t,e));break;case 30:n=ka,i=rm(),ka=!1,gi(t,e),ka&&(e.flags|=4);var l=e.memoizedProps,s=e.stateNode;t=Ma(l,s),s=Ma(a.memoizedProps,s);var d=_a(l.default,l.update);d==="none"?t=!1:(l=a.memoizedState,a.memoizedState=null,a=e.child,Mt=0,t=ac(e,a,t,s,d,l,!0),Mt!==(l===null?0:l.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Ei(e,e.memoizedProps.onUpdate),Ca=i):i!==null&&(i.push.apply(i,Ca),Ca=i),ka=(e.flags&32)!==0?!0:n;break;default:gi(t,e)}}function Ta(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vm(e,t.alternate,t),t=t.sibling}function dn(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:un(4,a,a.return),dn(a,n);break;case 1:Et(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&nm(a,a.return,i),dn(a,n);break;case 27:(n&2)!==0&&Sv(a.stateNode,a.type,a.memoizedProps);case 5:Et(a,a.return),a.tag!==5&&a.tag!==27||gl(a),dn(a,n);break;case 6:gl(a);break;case 26:Et(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||Ye||i.parentNode.removeChild(i),dn(a,n);break;case 22:a.memoizedState===null&&dn(a,n);break;case 30:Et(a,a.return),dn(a,n);break;case 7:Et(a,a.return);default:dn(a,n)}e=e.sibling}}function fa(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,i=e,l=t,s=l.flags,d=(a&1)!==0;switch(l.tag){case 0:case 11:case 15:fa(i,l,a),hl(4,l);break;case 1:if(fa(i,l,a),n=l,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(B){Ve(n,n.return,B)}if(n=l,i=n.updateQueue,i!==null){var v=n.stateNode;try{var C=i.shared.hiddenCallbacks;if(C!==null)for(i.shared.hiddenCallbacks=null,i=0;i<C.length;i++)$d(C[i],v)}catch(B){Ve(n,n.return,B)}}d&&s&64&&am(l),xa(l,l.return);break;case 27:(a&2)!==0&&sm(l);case 5:l.tag!==5&&l.tag!==27||im(l),fa(i,l,a),d&&n===null&&s&4&&Kr(l),xa(l,l.return);break;case 6:im(l);break;case 26:v=l.stateNode,l.memoizedState!==null||v===null||ht||Vc(Tl(v.ownerDocument),l.type,v),fa(i,l,a),d&&n===null&&s&4&&Kr(l),xa(l,l.return);break;case 12:fa(i,l,a);break;case 31:fa(i,l,a),d&&s&4&&ym(i,l);break;case 13:fa(i,l,a),d&&s&4&&bm(i,l);break;case 22:l.memoizedState===null&&fa(i,l,a),xa(l,l.return);break;case 30:fa(i,l,a),xa(l,l.return);break;case 7:xa(l,l.return);default:fa(i,l,a)}t=t.sibling}}function oc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&nl(a))}function rc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&nl(e))}function la(e,t,a,n){var i=(a&335544064)===a;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Cm(e,t,a,n),t=t.sibling;else i&&dm(t)}function Cm(e,t,a,n){var i=(a&335544064)===a;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&js(t);var l=t.flags;switch(t.tag){case 0:case 11:case 15:la(e,t,a,n),l&2048&&hl(9,t);break;case 1:la(e,t,a,n);break;case 3:la(e,t,a,n),i&&ic&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&nl(l)));break;case 12:if(l&2048){la(e,t,a,n),l=t.stateNode;try{var s=t.memoizedProps,d=s.id,v=s.onPostCommit;typeof v=="function"&&v(d,t.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(C){Ve(t,t.return,C)}}else la(e,t,a,n);break;case 31:la(e,t,a,n);break;case 13:la(e,t,a,n);break;case 23:break;case 22:s=t.stateNode,d=t.alternate,t.memoizedState!==null?(i&&d!==null&&d.memoizedState===null&&js(d),s._visibility&2?la(e,t,a,n):bl(e,t)):(i&&d!==null&&d.memoizedState!==null&&js(t),s._visibility&2?la(e,t,a,n):(s._visibility|=2,yi(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),l&2048&&oc(d,t);break;case 24:la(e,t,a,n),l&2048&&rc(t.alternate,t);break;case 30:i&&(l=t.alternate,l!==null&&(Ea(l.child,!0),Ea(t.child,!0))),la(e,t,a,n);break;default:la(e,t,a,n)}}function yi(e,t,a,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,s=t,d=a,v=n,C=s.flags;switch(s.tag){case 0:case 11:case 15:yi(l,s,d,v,i),hl(8,s);break;case 23:break;case 22:var B=s.stateNode;s.memoizedState!==null?B._visibility&2?yi(l,s,d,v,i):bl(l,s):(B._visibility|=2,yi(l,s,d,v,i)),i&&C&2048&&oc(s.alternate,s);break;case 24:yi(l,s,d,v,i),i&&C&2048&&rc(s.alternate,s);break;default:yi(l,s,d,v,i)}t=t.sibling}}function bl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:bl(a,n),i&2048&&oc(n.alternate,n);break;case 24:bl(a,n),i&2048&&rc(n.alternate,n);break;default:bl(a,n)}t=t.sibling}}var Yn=8192;function Gn(e,t,a){if(e.subtreeFlags&Yn)for(e=e.child;e!==null;)Em(e,t,a),e=e.sibling}function Em(e,t,a){switch(e.tag){case 26:Gn(e,t,a),e.flags&Yn&&(e.memoizedState!==null?by(a,da,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Dv(a,e)));break;case 5:Gn(e,t,a),e.flags&Yn&&(e=e.stateNode,(t&335544128)===t&&Dv(a,e));break;case 3:case 4:var n=da;da=Tl(e.stateNode.containerInfo),Gn(e,t,a),da=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Yn,Yn=16777216,Gn(e,t,a),Yn=n):Gn(e,t,a));break;case 30:if((e.flags&Yn)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var i=e.stateNode;i.paired=null,Xt===null&&(Xt=new Map),Xt.set(n,i)}Gn(e,t,a);break;default:Gn(e,t,a)}}function Am(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function wl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];gt=n,Tm(n,e)}Am(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)km(e),e=e.sibling}function km(e){switch(e.tag){case 0:case 11:case 15:wl(e),e.flags&2048&&un(9,e,e.return);break;case 3:wl(e);break;case 12:wl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Gs(e)):wl(e);break;default:wl(e)}}function Gs(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];gt=n,Tm(n,e)}Am(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:un(8,t,t.return),Gs(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Gs(t));break;default:Gs(t)}e=e.sibling}}function Tm(e,t){for(;gt!==null;){var a=gt;switch(a.tag){case 0:case 11:case 15:un(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:nl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,gt=n;else e:for(a=e;gt!==null;){n=gt;var i=n.sibling,l=n.return;if(hm(n),n===a){gt=null;break e}if(i!==null){i.return=l,gt=i;break e}gt=l}}}var vg={getCacheForType:function(e){var t=St(st),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return St(st).controller.signal}},pg=typeof WeakMap=="function"?WeakMap:Map,qe=0,Ke=null,Be=null,He=0,$e=0,Qt=null,fn=!1,bi=!1,cc=!1,Ia=0,it=0,mn=0,$n=0,$s=0,Kt=0,wi=0,Sl=null,Lt=null,uc=!1,Vs=0,zm=0,Is=1/0,Xs=null,vn=null,at=0,ma=null,Vn=null,za=0,dc=0,fc=null,Nm=null,Si=null,xi=null,Ci=null,xl=0,Qs=null;function Zt(){return(qe&2)!==0&&He!==0?He&-He:te.T!==null?xc():Du()}function Om(){if(Kt===0)if((He&536870912)===0||Ne){var e=Yl;Yl<<=1,(Yl&3932160)===0&&(Yl=262144),Kt=e}else Kt=536870912;return e=xt.current,e!==null&&(e.flags|=32),Kt}function Ei(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=uv(Ma(e.memoizedProps,a))),xi===null&&(xi=[]),xi.push(t.bind(null,n))}}function jt(e,t,a){(e===Ke&&($e===2||$e===9)||e.cancelPendingCommit!==null)&&(Ai(e,0),pn(e,He,Kt,!1)),$i(e,a),((qe&2)===0||e!==Ke)&&(e===Ke&&((qe&2)===0&&($n|=a),it===4&&pn(e,He,Kt,!1)),Na(e))}function Dm(e,t,a){if((qe&6)!==0)throw Error(u(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Gi(e,t),i=n?yg(e,t):vc(e,t,!0),l=n;do{if(i===0){bi&&!n&&pn(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!hg(a)){i=vc(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var d=e;i=Sl;var v=d.current.memoizedState.isDehydrated;if(v&&(Ai(d,s).flags|=256),s=vc(d,s,!1),s!==2&&s!==6){if(cc&&!v){d.errorRecoveryDisabledLanes|=l,$n|=l,i=4;break e}l=Lt,Lt=i,l!==null&&(Lt===null?Lt=l:Lt.push.apply(Lt,l))}i=s}if(l=!1,i!==2)continue}}if(i===1){Ai(e,0),pn(e,t,0,!0);break}e:{switch(n=e,l=i,l){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:pn(n,t,Kt,!fn);break e;case 2:Lt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(i=Vs+300-qt(),10<i)){if(pn(n,t,Kt,!fn),$l(n,0,!0)!==0)break e;za=t,n.timeoutHandle=Rc(Bm.bind(null,n,a,Lt,Xs,uc,t,Kt,$n,wi,fn,l,"Throttled",-0,0),i);break e}Bm(n,a,Lt,Xs,uc,t,Kt,$n,wi,fn,l,null,-0,0)}}break}while(!0);Na(e)}function Bm(e,t,a,n,i,l,s,d,v,C,B,L,w,N){e.timeoutHandle=-1;var P=t.subtreeFlags,ue=(l&335544064)===l;if(L=null,(ue||P&8192||(P&16785408)===16785408)&&(L={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ba},Xt=null,Em(t,l,L),ue&&(P=L,ue=e.containerInfo,ue=(ue.nodeType===9?ue:ue.ownerDocument).__reactViewTransition,ue!=null&&(P.count++,P.waitingForViewTransition=!0,P=Ol.bind(P),ue.finished.then(P,P))),P=(l&62914560)===l?Vs-qt():(l&4194048)===l?zm-qt():0,P=wy(L,P),P!==null)){za=l,e.cancelPendingCommit=P(qm.bind(null,e,t,l,a,n,i,s,d,v,C,B,L,null,w,N)),pn(e,l,s,!C);return}qm(e,t,l,a,n,i,s,d,v,C,B,L)}function hg(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],l=i.getSnapshot;i=i.value;try{if(!Vt(l(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pn(e,t,a,n){t=ku(e,t),t&=~$s,t&=~$n,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var l=31-Gt(i),s=1<<l;n[l]=-1,i&=~s}a!==0&&zu(e,a,t)}function Ks(){return(qe&6)===0?(Cl(0),!1):!0}function mc(){if(Be!==null){if($e===0)var e=Be.return;else e=Be,Ua=Dn=null,Sr(e),di=null,sl=0,e=Be;for(;e!==null;)tm(e.alternate,e),e=e.return;Be=null}}function Ai(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,qg(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),za=0,mc(),Ke=e,Be=a=La(e.current,null),He=t,$e=0,Qt=null,fn=!1,bi=Gi(e,t),cc=!1,wi=Kt=$s=$n=mn=it=0,Lt=Sl=null,uc=!1,Ia=ku(e,t),as(),a}function Rm(e,t){Ee=null,te.H=Ts,t===ui||t===ms?(t=Ud(),$e=3):t===rr?(t=Ud(),$e=4):$e=t===_r?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Qt=t,Be===null&&(it=1,zs(e,ta(t,e.current)))}function Hm(){var e=xt.current;return e===null?!0:(He&4194048)===He?Tt===null:(He&62914560)===He||(He&536870912)!==0?e===Tt:!1}function Mm(){var e=te.H;return te.H=Ts,e===null?Ts:e}function _m(){var e=te.A;return te.A=vg,e}function Zs(){it=4,fn||(He&4194048)!==He&&xt.current!==null||(bi=!0),(mn&134217727)===0&&($n&134217727)===0||Ke===null||pn(Ke,He,Kt,!1)}function vc(e,t,a){var n=qe;qe|=2;var i=Mm(),l=_m();(Ke!==e||He!==t)&&(Xs=null,Ai(e,t)),t=!1;var s=it;e:do try{if($e!==0&&Be!==null){var d=Be,v=Qt;switch($e){case 8:mc(),s=6;break e;case 3:case 2:case 9:case 6:xt.current===null&&(t=!0);var C=$e;if($e=0,Qt=null,ki(e,d,v,C),a&&bi){s=0;break e}break;default:C=$e,$e=0,Qt=null,ki(e,d,v,C)}}gg(),s=it;break}catch(B){Rm(e,B)}while(!0);return t&&e.shellSuspendCounter++,Ua=Dn=null,qe=n,te.H=i,te.A=l,Be===null&&(Ke=null,He=0,as()),s}function gg(){for(;Be!==null;)Lm(Be)}function yg(e,t){var a=qe;qe|=2;var n=Mm(),i=_m();Ke!==e||He!==t?(Xs=null,Is=qt()+500,Ai(e,t)):bi=Gi(e,t);e:do try{if($e!==0&&Be!==null){t=Be;var l=Qt;t:switch($e){case 1:$e=0,Qt=null,ki(e,t,l,1);break;case 2:case 9:if(Ld(l)){$e=0,Qt=null,jm(t);break}t=function(){$e!==2&&$e!==9||Ke!==e||($e=7),Na(e)},l.then(t,t);break e;case 3:$e=7;break e;case 4:$e=5;break e;case 7:Ld(l)?($e=0,Qt=null,jm(t)):($e=0,Qt=null,ki(e,t,l,7));break;case 5:var s=null;switch(Be.tag){case 26:s=Be.memoizedState;case 5:case 27:var d=Be;if(s?Nv(s):d.stateNode.complete){$e=0,Qt=null;var v=d.sibling;if(v!==null)Be=v;else{var C=d.return;C!==null?(Be=C,Js(C)):Be=null}break t}}$e=0,Qt=null,ki(e,t,l,5);break;case 6:$e=0,Qt=null,ki(e,t,l,6);break;case 8:mc(),it=6;break e;default:throw Error(u(462))}}bg();break}catch(B){Rm(e,B)}while(!0);return Ua=Dn=null,te.H=n,te.A=i,qe=a,Be!==null?0:(Ke=null,He=0,as(),it)}function bg(){for(;Be!==null&&!_p();)Lm(Be)}function Lm(e){var t=Wf(e.alternate,e,Ia);e.memoizedProps=e.pendingProps,t===null?Js(e):Be=t}function jm(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Xf(a,t,t.pendingProps,t.type,void 0,He);break;case 11:t=Xf(a,t,t.pendingProps,t.type.render,t.ref,He);break;case 5:Sr(t);var n=t;n===pt&&(Ne?(rs(n),n.tag===5&&n.stateNode!=null&&(Je=n.stateNode)):(rs(n),Ne=!0));default:tm(a,t),t=Be=kd(t,Ia),t=Wf(a,t,Ia)}e.memoizedProps=e.pendingProps,t===null?Js(e):Be=t}function ki(e,t,a,n){Ua=Dn=null,Sr(t),di=null,sl=0;var i=t.return;try{if(sg(e,i,t,a,He)){it=1,zs(e,ta(a,e.current)),Be=null;return}}catch(l){if(i!==null)throw Be=i,l;it=1,zs(e,ta(a,e.current)),Be=null;return}t.flags&32768?(Ne||n===1?e=!0:bi||(He&536870912)!==0?e=!1:(fn=e=!0,(n===2||n===9||n===3||n===6)&&(n=xt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Um(t,e)):Js(t)}function Js(e){var t=e;do{if((t.flags&32768)!==0){Um(t,fn);return}e=t.return;var a=ug(t.alternate,t,Ia);if(a!==null){Be=a;return}if(t=t.sibling,t!==null){Be=t;return}Be=t=e}while(t!==null);it===0&&(it=5)}function Um(e,t){do{var a=dg(e.alternate,e);if(a!==null){a.flags&=32767,Be=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Be=e;return}Be=e=a}while(e!==null);it=6,Be=null}function qm(e,t,a,n,i,l,s,d,v,C,B,L){e.cancelPendingCommit=null;do Ps();while(at!==0);if((qe&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===Ke&&(Be=Ke=null,He=0),Vn=t,ma=e,za=a,fc=i,Nm=n,wg(e,t,a,s,d,v,L)}}function wg(e,t,a,n,i,l,s){var d=t.lanes|t.childLanes;if(dc=d,d|=Zo,Xp(e,a,d,n,i,l),xi=null,(a&335544064)===a?(Ci=Kh(e),n=10262):(Ci=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,kg(Ul,function(){return yc(),null})):(e.callbackNode=null,e.callbackPriority=0),_s=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=te.T,te.T=null,i=ce.p,ce.p=2,l=qe,qe|=4;try{fg(e,t,a)}finally{qe=l,ce.p=i,te.T=n}}at=1,_s?Si=Xg(s,e.containerInfo,Ci,pc,hc,xg,gc,yc,Sg):(pc(),hc(),gc())}function Sg(e){if(at!==0){var t=ma.onRecoverableError;t(e,{componentStack:null})}}function xg(){at===3&&(at=0,xm(Vn,ma),at=4)}function pc(){if(at===1){at=0;var e=ma,t=Vn,a=za,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=te.T,te.T=null;var i=ce.p;ce.p=2;var l=qe;qe|=4;try{yl=Us=!1,wm(t,e,a),a=Oc;var s=hd(e.containerInfo),d=a.focusedElem,v=a.selectionRange;if(s!==d&&d&&d.ownerDocument&&pd(d.ownerDocument.documentElement,d)){if(v!==null&&Vo(d)){var C=v.start,B=v.end;if(B===void 0&&(B=C),"selectionStart"in d)d.selectionStart=C,d.selectionEnd=Math.min(B,d.value.length);else{var L=d.ownerDocument||document,w=L&&L.defaultView||window;if(w.getSelection){var N=w.getSelection(),P=d.textContent.length,ue=Math.min(v.start,P),Ae=v.end===void 0?ue:Math.min(v.end,P);!N.extend&&ue>Ae&&(s=Ae,Ae=ue,ue=s);var x=vd(d,ue),y=vd(d,Ae);if(x&&y&&(N.rangeCount!==1||N.anchorNode!==x.node||N.anchorOffset!==x.offset||N.focusNode!==y.node||N.focusOffset!==y.offset)){var k=L.createRange();k.setStart(x.node,x.offset),N.removeAllRanges(),ue>Ae?(N.addRange(k),N.extend(y.node,y.offset)):(k.setEnd(y.node,y.offset),N.addRange(k))}}}}for(L=[],N=d;N=N.parentNode;)N.nodeType===1&&L.push({element:N,left:N.scrollLeft,top:N.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<L.length;d++){var _=L[d];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}Hi=!!Nc,Oc=Nc=null}finally{qe=l,ce.p=i,te.T=n}}e.current=t,at=2}}function hc(){if(at===2){at=0;var e=ma,t=Vn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=te.T,te.T=null;var n=ce.p;ce.p=2;var i=qe;qe|=4;try{vm(e,t.alternate,t)}finally{qe=i,ce.p=n,te.T=a}}at=3}}function gc(){if(at===4||at===3){at=0;var e=Si;Si=null,Lp();var t=ma,a=Vn,n=za,i=Nm,l=(n&335544064)===n?10262:10256;if((a.subtreeFlags&l)!==0||(a.flags&l)!==0?at=5:(at=0,Vn=ma=null,Ym(t,t.pendingLanes)),l=t.pendingLanes,l===0&&(vn=null),ko(n),a=a.stateNode,Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(Yi,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=te.T,l=ce.p,ce.p=2,te.T=null;try{for(var s=t.onRecoverableError,d=0;d<i.length;d++){var v=i[d];s(v.value,{componentStack:v.stack})}}finally{te.T=a,ce.p=l}}if(i=xi,s=Ci,Ci=null,i!==null&&(xi=null,s===null&&(s=[]),e!==null))for(v=0;v<i.length;v++)a=(0,i[v])(s),a!==void 0&&e.finished.finally(a);(za&3)!==0&&Ps(),Na(t),l=t.pendingLanes,(n&261930)!==0&&(l&42)!==0?t===Qs?xl++:(xl=0,Qs=t):(xl=0,Qs=null),Cl(0)}}function Ym(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,nl(t)))}function Ps(){return Si!==null&&(Si.skipTransition(),Si=null),pc(),hc(),gc(),yc()}function yc(){if(at!==5)return!1;var e=ma,t=dc;dc=0;var a=ko(za),n=te.T,i=ce.p;try{ce.p=32>a?32:a,te.T=null,a=fc,fc=null;var l=ma,s=za;if(at=0,Vn=ma=null,za=0,(qe&6)!==0)throw Error(u(331));var d=qe;if(qe|=4,km(l.current),Cm(l,l.current,s,a),qe=d,Cl(0,!1),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(Yi,l)}catch{}return!0}finally{ce.p=i,te.T=n,Ym(e,t)}}function Gm(e,t,a){t=ta(a,t),t=Mr(e.stateNode,t,2),e=sn(e,t,2),e!==null&&($i(e,2),Na(e))}function Ve(e,t,a){if(e.tag===3)Gm(e,e,a);else for(;t!==null;){if(t.tag===3){Gm(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(vn===null||!vn.has(n))){e=ta(a,e),a=jf(2),n=sn(t,a,2),n!==null&&(Uf(a,n,t,e),$i(n,2),Na(n));break}}t=t.return}}function bc(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new pg;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(cc=!0,i.add(a),e=Cg.bind(null,e,t,a),t.then(e,e))}function Cg(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ke===e&&(He&a)===a&&((it===4||it===3&&(He&62914560)===He&&300>qt()-Vs)&&(qe&2)===0?Ai(e,0):$s|=a,wi===He&&(wi=0)),Na(e)}function $m(e,t){t===0&&(t=Tu()),e=zn(e,t),e!==null&&($i(e,t),Na(e))}function Eg(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),$m(e,a)}function Ag(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(u(314))}n!==null&&n.delete(t),$m(e,a)}function kg(e,t){return qi(e,t)}var Ti=null,zi=null,wc=!1,Fs=!1,Sc=!1,hn=0;function Na(e){e!==zi&&e.next===null&&(zi===null?Ti=zi=e:zi=zi.next=e),Fs=!0,wc||(wc=!0,zg())}function Cl(e,t){if(!Sc&&Fs){Sc=!0;do for(var a=!1,n=Ti;n!==null;){if(e!==0){var i=n.pendingLanes;if(i===0)var l=0;else{var s=n.suspendedLanes,d=n.pingedLanes;l=(1<<31-Gt(42|e)+1)-1,l&=i&~(s&~d),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,Qm(n,l))}else l=He,l=$l(n,n===Ke?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||Gi(n,l)||(a=!0,Qm(n,l));n=n.next}while(a);Sc=!1}}function Tg(){Vm()}function Vm(){Fs=wc=!1;var e=0;hn!==0&&Ug()&&(e=hn);for(var t=qt(),a=null,n=Ti;n!==null;){var i=n.next,l=Im(n,t);l===0?(n.next=null,a===null?Ti=i:a.next=i,i===null&&(zi=a)):(a=n,(e!==0||(l&3)!==0)&&(Fs=!0)),n=i}at!==0&&at!==5||Cl(e),hn!==0&&(hn=0)}function Im(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var s=31-Gt(l),d=1<<s,v=i[s];v===-1?((d&a)===0||(d&n)!==0)&&(i[s]=Ip(d,t)):v<=t&&(e.expiredLanes|=d),l&=~d}if(t=Ke,a=He,a=$l(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&($e===2||$e===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Co(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Gi(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Co(n),ko(a)){case 2:case 8:a=Eu;break;case 32:a=Ul;break;case 268435456:a=Au;break;default:a=Ul}return n=Xm.bind(null,e),a=qi(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Co(n),e.callbackPriority=2,e.callbackNode=null,2}function Xm(e,t){if(at!==0&&at!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ps()&&e.callbackNode!==a)return null;var n=He;return n=$l(e,e===Ke?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Dm(e,n,t),Im(e,qt()),e.callbackNode!=null&&e.callbackNode===a?Xm.bind(null,e):null)}function Qm(e,t){if(Ps())return null;Dm(e,t,!0)}function zg(){Yg(function(){(qe&6)!==0?qi(Cu,Tg):Vm()})}function xc(){if(hn===0){var e=Hn;e===0&&(e=ql,ql<<=1,(ql&261888)===0&&(ql=256)),hn=e}return hn}function Km(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Kl(e)}function Ng(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var l=Km((i[Rt]||null).action),s=n.submitter;s&&(t=(t=s[Rt]||null)?Km(t.formAction):s.getAttribute("formAction"),t!==null&&(l=t,s=null));var d=new Fl("action","action",null,n,i);e.push({event:d,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(hn!==0){var v=new FormData(i,s);Or(a,{pending:!0,data:v,method:i.method,action:l},null,v)}}else typeof l=="function"&&(d.preventDefault(),v=new FormData(i,s),Or(a,{pending:!0,data:v,method:i.method,action:l},l,v))},currentTarget:i}]})}}for(var Cc=0;Cc<Ko.length;Cc++){var Ec=Ko[Cc],Og=Ec.toLowerCase(),Dg=Ec[0].toUpperCase()+Ec.slice(1);ca(Og,"on"+Dg)}ca(bd,"onAnimationEnd"),ca(wd,"onAnimationIteration"),ca(Sd,"onAnimationStart"),ca("dblclick","onDoubleClick"),ca("focusin","onFocus"),ca("focusout","onBlur"),ca(qh,"onTransitionRun"),ca(Yh,"onTransitionStart"),ca(Gh,"onTransitionCancel"),ca(xd,"onTransitionEnd"),Jn("onMouseEnter",["mouseout","mouseover"]),Jn("onMouseLeave",["mouseout","mouseover"]),Jn("onPointerEnter",["pointerout","pointerover"]),Jn("onPointerLeave",["pointerout","pointerover"]),An("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),An("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),An("onBeforeInput",["compositionend","keypress","textInput","paste"]),An("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),An("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),An("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var El="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(El));function Zm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var s=n.length-1;0<=s;s--){var d=n[s],v=d.instance,C=d.currentTarget;if(d=d.listener,v!==l&&i.isPropagationStopped())break e;l=d,i.currentTarget=C;try{l(i)}catch(B){ts(B)}i.currentTarget=null,l=v}else for(s=0;s<n.length;s++){if(d=n[s],v=d.instance,C=d.currentTarget,d=d.listener,v!==l&&i.isPropagationStopped())break e;l=d,i.currentTarget=C;try{l(i)}catch(B){ts(B)}i.currentTarget=null,l=v}}}}function Re(e,t){var a=t[Ru];a===void 0&&(a=t[Ru]=new Set);var n=e+"__bubble";a.has(n)||(Jm(t,e,2,!1),a.add(n))}function Ac(e,t,a){var n=0;t&&(n|=4),Jm(a,e,n,t)}var Ws="_reactListening"+Math.random().toString(36).slice(2);function kc(e){if(!e[Ws]){e[Ws]=!0,_u.forEach(function(a){a!=="selectionchange"&&(Bg.has(a)||Ac(a,!1,e),Ac(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ws]||(t[Ws]=!0,Ac("selectionchange",!1,t))}}function Jm(e,t,a,n){switch(Uv(t)){case 2:var i=Ey;break;case 8:i=Ay;break;default:i=Xc}a=i.bind(null,t,a,e),i=void 0,!Ho||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function Tc(e,t,a,n,i){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var d=n.stateNode.containerInfo;if(d===i)break;if(s===4)for(s=n.return;s!==null;){var v=s.tag;if((v===3||v===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;d!==null;){if(s=En(d),s===null)return;if(v=s.tag,v===5||v===6||v===26||v===27){n=l=s;continue e}d=d.parentNode}}n=n.return}Zu(function(){var C=l,B=Bo(a),L=[];e:{var w=Cd.get(e);if(w!==void 0){var N=Fl,P=e;switch(e){case"keypress":if(Jl(a)===0)break e;case"keydown":case"keyup":N=hh;break;case"focusin":P="focus",N=jo;break;case"focusout":P="blur",N=jo;break;case"beforeblur":case"afterblur":N=jo;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=Fu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=ih;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=Sh;break;case bd:case wd:case Sd:N=oh;break;case xd:N=Ch;break;case"scroll":case"scrollend":N=ah;break;case"wheel":N=Ah;break;case"copy":case"cut":case"paste":N=ch;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=ed;break;case"submit":N=bh;break;case"toggle":case"beforetoggle":N=Th}var ue=(t&4)!==0,Ae=!ue&&(e==="scroll"||e==="scrollend"),x=ue?w!==null?w+"Capture":null:w;ue=[];for(var y=C,k;y!==null;){var _=y;if(k=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||k===null||x===null||(_=Xi(y,x),_!=null&&ue.push(Al(y,_,k))),Ae)break;y=y.return}0<ue.length&&(w=new N(w,P,null,a,B),L.push({event:w,listeners:ue}))}}if((t&7)===0){e:{if(N=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",N&&a!==Do&&(P=a.relatedTarget||a.fromElement)&&(En(P)||P[Qn]))break e;(w||N)&&(P=B.window===B?B:(N=B.ownerDocument)?N.defaultView||N.parentWindow:window,w?(N=a.relatedTarget||a.toElement,w=C,N=N?En(N):null,N!==null&&(Ae=p(N),ue=N.tag,N!==Ae||ue!==5&&ue!==27&&ue!==6)&&(N=null)):(w=null,N=C),w!==N&&(ue=Fu,_="onMouseLeave",x="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(ue=ed,_="onPointerLeave",x="onPointerEnter",y="pointer"),Ae=w==null?P:Ii(w),k=N==null?P:Ii(N),P=new ue(_,y+"leave",w,a,B),P.target=Ae,P.relatedTarget=k,_=null,En(B)===C&&(ue=new ue(x,y+"enter",N,a,B),ue.target=k,ue.relatedTarget=Ae,_=ue),Ae=_,ue=w&&N?we(w,N,Rg):null,w!==null&&Pm(L,P,w,ue,!1),N!==null&&Ae!==null&&Pm(L,Ae,N,ue,!0)))}e:{if(w=C?Ii(C):window,N=w.nodeName&&w.nodeName.toLowerCase(),N==="select"||N==="input"&&w.type==="file")var se=rd;else if(sd(w))if(cd)se=Lh;else{se=Mh;var Me=Hh}else N=w.nodeName,!N||N.toLowerCase()!=="input"||w.type!=="checkbox"&&w.type!=="radio"?C&&Oo(C.elementType)&&(se=rd):se=_h;if(se&&(se=se(e,C))){od(L,se,a,B);break e}Me&&Me(e,w,C)}switch(Me=C?Ii(C):window,e){case"focusin":(sd(Me)||Me.contentEditable==="true")&&(ai=Me,Io=C,el=null);break;case"focusout":el=Io=ai=null;break;case"mousedown":Xo=!0;break;case"contextmenu":case"mouseup":case"dragend":Xo=!1,gd(L,a,B);break;case"selectionchange":if(Uh)break;case"keydown":case"keyup":gd(L,a,B)}var me;if(qo)e:{switch(e){case"compositionstart":var ge="onCompositionStart";break e;case"compositionend":ge="onCompositionEnd";break e;case"compositionupdate":ge="onCompositionUpdate";break e}ge=void 0}else ti?id(e,a)&&(ge="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ge="onCompositionStart");ge&&(td&&a.locale!=="ko"&&(ti||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&ti&&(me=Ju()):(Ja=B,Mo="value"in Ja?Ja.value:Ja.textContent,ti=!0)),Me=eo(C,ge),0<Me.length&&(ge=new Wu(ge,e,null,a,B),L.push({event:ge,listeners:Me}),me?ge.data=me:(me=ld(a),me!==null&&(ge.data=me)))),(me=Nh?Oh(e,a):Dh(e,a))&&(ge=eo(C,"onBeforeInput"),0<ge.length&&(Me=new Wu("onBeforeInput","beforeinput",null,a,B),L.push({event:Me,listeners:ge}),Me.data=me)),Ng(L,e,C,a,B)}Zm(L,t)})}function Al(e,t,a){return{instance:e,listener:t,currentTarget:a}}function eo(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=Xi(e,a),i!=null&&n.unshift(Al(e,i,l)),i=Xi(e,t),i!=null&&n.push(Al(e,i,l))),e.tag===3)return n;e=e.return}return[]}function Rg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Pm(e,t,a,n,i){for(var l=t._reactName,s=[];a!==null&&a!==n;){var d=a,v=d.alternate,C=d.stateNode;if(d=d.tag,v!==null&&v===n)break;d!==5&&d!==26&&d!==27||C===null||(v=C,i?(C=Xi(a,l),C!=null&&s.unshift(Al(a,C,v))):i||(C=Xi(a,l),C!=null&&s.push(Al(a,C,v)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Hg=/\r\n?/g,Mg=/\u0000|\uFFFD/g;function Fm(e){return(typeof e=="string"?e:""+e).replace(Hg,`
`).replace(Mg,"")}function Wm(e,t){return t=Fm(t),Fm(e)===t}function Ie(e,t,a,n,i,l){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||Fn(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&Fn(e,""+n);else return;break;case"className":Ql(e,"class",n);break;case"tabIndex":Ql(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Ql(e,a,n);break;case"style":Qu(e,n,l);return;case"data":if(t!=="object"){Ql(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Kl(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&Ie(e,t,"name",i.name,i,null),Ie(e,t,"formEncType",i.formEncType,i,null),Ie(e,t,"formMethod",i.formMethod,i,null),Ie(e,t,"formTarget",i.formTarget,i,null)):(Ie(e,t,"encType",i.encType,i,null),Ie(e,t,"method",i.method,i,null),Ie(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Kl(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=ba);return;case"onScroll":n!=null&&Re("scroll",e);return;case"onScrollEnd":n!=null&&Re("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(u(60));(l!=null?l.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Kl(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":Re("beforetoggle",e),Re("toggle",e),Xl(e,"popover",n);break;case"xlinkActuate":Ra(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ra(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ra(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ra(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ra(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ra(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Xl(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=eh.get(a)||a,Xl(e,a,n);else return}je=!0}function zc(e,t,a,n,i,l){switch(a){case"style":Qu(e,n,l);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(u(60));(l!=null?l.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")Fn(e,n);else if(typeof n=="number"||typeof n=="bigint")Fn(e,""+n);else return;break;case"onScroll":n!=null&&Re("scroll",e);return;case"onScrollEnd":n!=null&&Re("scrollend",e);return;case"onClick":n!=null&&(e.onclick=ba);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Lu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),l=a.slice(2,i?a.length-7:void 0),t=e[Rt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(l,t,i),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(l,n,i);break e}je=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):Xl(e,a,n)}return}je=!0}function At(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",e),Re("load",e);var n=!1,i=!1,l;for(l in a)if(a.hasOwnProperty(l)){var s=a[l];if(s!=null)switch(l){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Ie(e,t,l,s,a,null)}}i&&Ie(e,t,"srcSet",a.srcSet,a,null),n&&Ie(e,t,"src",a.src,a,null);return;case"input":Re("invalid",e);var d=l=s=i=null,v=null,C=null;for(n in a)if(a.hasOwnProperty(n)){var B=a[n];if(B!=null)switch(n){case"name":i=B;break;case"type":s=B;break;case"checked":v=B;break;case"defaultChecked":C=B;break;case"value":l=B;break;case"defaultValue":d=B;break;case"children":case"dangerouslySetInnerHTML":if(B!=null)throw Error(u(137,t));break;default:Ie(e,t,n,B,a,null)}}$u(e,l,d,v,C,s,i,!1);return;case"select":Re("invalid",e),n=s=l=null;for(i in a)if(a.hasOwnProperty(i)&&(d=a[i],d!=null))switch(i){case"value":l=d;break;case"defaultValue":s=d;break;case"multiple":n=d;default:Ie(e,t,i,d,a,null)}t=l,a=s,e.multiple=!!n,t!=null?Pn(e,!!n,t,!1):a!=null&&Pn(e,!!n,a,!0);return;case"textarea":Re("invalid",e),l=i=n=null;for(s in a)if(a.hasOwnProperty(s)&&(d=a[s],d!=null))switch(s){case"value":n=d;break;case"defaultValue":i=d;break;case"children":l=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(u(91));break;default:Ie(e,t,s,d,a,null)}Iu(e,n,i,l);return;case"option":for(v in a)if(a.hasOwnProperty(v)&&(n=a[v],n!=null))switch(v){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Ie(e,t,v,n,a,null)}return;case"dialog":Re("beforetoggle",e),Re("toggle",e),Re("cancel",e),Re("close",e);break;case"iframe":case"object":Re("load",e);break;case"video":case"audio":for(n=0;n<El.length;n++)Re(El[n],e);break;case"image":Re("error",e),Re("load",e);break;case"details":Re("toggle",e);break;case"embed":case"source":case"link":Re("error",e),Re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(C in a)if(a.hasOwnProperty(C)&&(n=a[C],n!=null))switch(C){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Ie(e,t,C,n,a,null)}return;default:if(Oo(t)){for(B in a)a.hasOwnProperty(B)&&(n=a[B],n!==void 0&&zc(e,t,B,n,a,void 0));return}}for(d in a)a.hasOwnProperty(d)&&(n=a[d],n!=null&&Ie(e,t,d,n,a,null))}var _g={};function Lg(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,s=null,d=null,v=null,C=null,B=null;for(N in a){var L=a[N];if(a.hasOwnProperty(N)&&L!=null)switch(N){case"checked":break;case"value":break;case"defaultValue":v=L;default:n.hasOwnProperty(N)||Ie(e,t,N,null,n,L)}}for(var w in n){var N=n[w];if(L=a[w],n.hasOwnProperty(w)&&(N!=null||L!=null))switch(w){case"type":N!==L&&(je=!0),l=N;break;case"name":N!==L&&(je=!0),i=N;break;case"checked":N!==L&&(je=!0),C=N;break;case"defaultChecked":N!==L&&(je=!0),B=N;break;case"value":N!==L&&(je=!0),s=N;break;case"defaultValue":N!==L&&(je=!0),d=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(u(137,t));break;default:N!==L&&Ie(e,t,w,N,n,L)}}zo(e,s,d,v,C,B,l,i);return;case"select":N=s=d=w=null;for(l in a)if(v=a[l],a.hasOwnProperty(l)&&v!=null)switch(l){case"value":break;case"multiple":N=v;default:n.hasOwnProperty(l)||Ie(e,t,l,null,n,v)}for(i in n)if(l=n[i],v=a[i],n.hasOwnProperty(i)&&(l!=null||v!=null))switch(i){case"value":l!==v&&(je=!0),w=l;break;case"defaultValue":l!==v&&(je=!0),d=l;break;case"multiple":l!==v&&(je=!0),s=l;default:l!==v&&Ie(e,t,i,l,n,v)}t=d,a=s,n=N,w!=null?Pn(e,!!a,w,!1):!!n!=!!a&&(t!=null?Pn(e,!!a,t,!0):Pn(e,!!a,a?[]:"",!1));return;case"textarea":N=w=null;for(d in a)if(i=a[d],a.hasOwnProperty(d)&&i!=null&&!n.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:Ie(e,t,d,null,n,i)}for(s in n)if(i=n[s],l=a[s],n.hasOwnProperty(s)&&(i!=null||l!=null))switch(s){case"value":i!==l&&(je=!0),w=i;break;case"defaultValue":i!==l&&(je=!0),N=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(u(91));break;default:i!==l&&Ie(e,t,s,i,n,l)}Vu(e,w,N);return;case"option":for(var P in a)if(w=a[P],a.hasOwnProperty(P)&&w!=null&&!n.hasOwnProperty(P))switch(P){case"selected":e.selected=!1;break;default:Ie(e,t,P,null,n,w)}for(v in n)if(w=n[v],N=a[v],n.hasOwnProperty(v)&&w!==N&&(w!=null||N!=null))switch(v){case"selected":w!==N&&(je=!0),e.selected=w&&typeof w!="function"&&typeof w!="symbol";break;default:Ie(e,t,v,w,n,N)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ue in a)w=a[ue],a.hasOwnProperty(ue)&&w!=null&&!n.hasOwnProperty(ue)&&Ie(e,t,ue,null,n,w);for(C in n)if(w=n[C],N=a[C],n.hasOwnProperty(C)&&w!==N&&(w!=null||N!=null))switch(C){case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(u(137,t));break;default:Ie(e,t,C,w,n,N)}return;default:if(Oo(t)){for(var Ae in a)w=a[Ae],a.hasOwnProperty(Ae)&&w!==void 0&&!n.hasOwnProperty(Ae)&&zc(e,t,Ae,void 0,n,w);for(B in n)w=n[B],N=a[B],!n.hasOwnProperty(B)||w===N||w===void 0&&N===void 0||zc(e,t,B,w,n,N);return}}for(var x in a)w=a[x],a.hasOwnProperty(x)&&w!=null&&!n.hasOwnProperty(x)&&Ie(e,t,x,null,n,w);for(L in n)w=n[L],N=a[L],!n.hasOwnProperty(L)||w===N||w==null&&N==null||Ie(e,t,L,w,n,N)}function ev(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function jg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],l=i.transferSize,s=i.initiatorType,d=i.duration;if(l&&d&&ev(s)){for(s=0,d=i.responseEnd,n+=1;n<a.length;n++){var v=a[n],C=v.startTime;if(C>d)break;var B=v.transferSize,L=v.initiatorType;B&&ev(L)&&(v=v.responseEnd,s+=B*(v<d?1:(d-C)/(v-C)))}if(--n,t+=8*(l+s)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Nc=null,Oc=null;function kl(e){return e.nodeType===9?e:e.ownerDocument}function tv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function av(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function nv(e,t,a,n){return a=kl(a).createElement(e),a[wt]=n,a[Rt]=t,At(a,e,t),vt(a),a}function Dc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Bc=null;function Ug(){var e=window.event;return e&&e.type==="popstate"?e===Bc?!1:(Bc=e,!0):(Bc=null,!1)}var Rc=typeof setTimeout=="function"?setTimeout:void 0,qg=typeof clearTimeout=="function"?clearTimeout:void 0,iv=typeof Promise=="function"?Promise:void 0,lv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Rc,Yg=typeof queueMicrotask=="function"?queueMicrotask:typeof iv<"u"?function(e){return iv.resolve(null).then(e).catch(Gg)}:Rc;function Gg(e){setTimeout(function(){throw e})}function gn(e){return e==="head"}function sv(e,t){var a=t,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(i),Mi(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Yc(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Yc(a);for(var l=a.firstChild;l;){var s=l.nextSibling,d=l.nodeName;l[Vi]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=s}}else a==="body"&&Yc(e.ownerDocument.body);a=i}while(a);Mi(t)}function ov(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function rv(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var i=n=0;i<t.length;i++){var l=t[i];0<l.width&&0<l.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function cv(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function $g(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Hc(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return $g(t,a,e)}function Vg(e){return e.documentElement.clientHeight}function Ig(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Xg(e,t,a,n,i,l,s,d,v){var C=t.nodeType===9?t:t.ownerDocument;try{var B=C.startViewTransition({update:function(){var w=C.defaultView,N=w.navigation&&w.navigation.transition,P=C.fonts.status;n();var ue=[];if(P==="loaded"&&(Vg(C),C.fonts.status==="loading"&&ue.push(C.fonts.ready)),P=ue.length,e!==null)for(var Ae=e.suspenseyImages,x=0,y=0;y<Ae.length;y++){var k=Ae[y];if(!k.complete){var _=k.getBoundingClientRect();if(0<_.bottom&&0<_.right&&_.top<w.innerHeight&&_.left<w.innerWidth){if(x+=Ov(k),x>no){ue.length=P;break}k=new Promise(Ig.bind(k)),ue.push(k)}}}if(0<ue.length)return w=Promise.race([Promise.all(ue),new Promise(function(se){return setTimeout(se,500)})]).then(i,i),(N?Promise.allSettled([N.finished,w]):w).then(l,l);if(i(),N)return N.finished.then(l,l);l()},types:a});C.__reactViewTransition=B;var L=[];return B.ready.then(function(){for(var w=C.documentElement.getAnimations({subtree:!0}),N=0;N<w.length;N++){var P=w[N],ue=P.effect,Ae=ue.pseudoElement;if(Ae!=null&&Ae.startsWith("::view-transition")){L.push(P),P=ue.getKeyframes();for(var x=Ae=void 0,y=!0,k=0;k<P.length;k++){var _=P[k],se=_.width;if(Ae===void 0)Ae=se;else if(Ae!==se){y=!1;break}if(se=_.height,x===void 0)x=se;else if(x!==se){y=!1;break}delete _.width,delete _.height,_.transform==="none"&&delete _.transform}y&&Ae!==void 0&&x!==void 0&&(ue.setKeyframes(P),y=getComputedStyle(ue.target,ue.pseudoElement),y.width!==Ae||y.height!==x)&&(y=P[0],y.width=Ae,y.height=x,y=P[P.length-1],y.width=Ae,y.height=x,ue.setKeyframes(P))}}s()},function(w){C.__reactViewTransition===B&&(C.__reactViewTransition=null);try{if(typeof w=="object"&&w!==null)switch(w.name){case"InvalidStateError":(w.message==="View transition was skipped because document visibility state is hidden."||w.message==="Skipping view transition because document visibility state has become hidden."||w.message==="Skipping view transition because viewport size changed."||w.message==="Transition was aborted because of invalid state")&&(w=null)}w!==null&&v(w)}finally{n(),i(),s()}}),B.finished.finally(function(){for(var w=0;w<L.length;w++)L[w].cancel();C.__reactViewTransition===B&&(C.__reactViewTransition=null),d()}),B}catch{return n(),i(),s(),null}}function In(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}In.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:fe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},In.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var l=a[i].effect;l!==null&&l.target===e&&l.pseudoElement===t&&n.push(a[i])}return n},In.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function uv(e){return{name:e,group:new In("group",e),imagePair:new In("image-pair",e),old:new In("old",e),new:new In("new",e)}}function Jt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Jt.prototype.addEventListener=function(e,t,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(fv(l,e,t,a)===-1){var s=this,d=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(d=function(v){s.removeEventListener(e,t,a),typeof t=="function"?t.call(this,v):t.handleEvent(v)}),n!==null&&(i=s.removeEventListener.bind(s,e,t,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=Ni(a),l.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:d,cleanup:i}),f(this._fragmentFiber.child,!1,Qg,e,d,n)}this._eventListeners=l}};function Qg(e,t,a,n){return j(e).addEventListener(t,a,n),!1}Jt.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=fv(n,e,t,a),t!==-1)){var i=n[t];a=i.attachedListener;var l=i.cleanup;i=Ni(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,Kg,e,a,i),n.splice(t,1),l!==null&&l()}};function Kg(e,t,a,n){return j(e).removeEventListener(t,a,n),!1}function Ni(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function dv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function fv(e,t,a,n){if(e.length===0)return-1;n=dv(n);for(var i=0;i<e.length;i++){var l=e[i];if(l.type===t&&l.listener===a&&dv(l.optionsOrUseCapture)===n)return i}return-1}Jt.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=j(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var l=a[i];n.addEventListener(l.type,l.attachedListener,Ni(l.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(i=0;i<a.length;i++)l=a[i],n.removeEventListener(l.type,l.attachedListener,Ni(l.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)},Jt.prototype.focus=function(e){f(this._fragmentFiber.child,!0,mv,e,void 0,void 0)};function mv(e,t){return e.tag===6?!1:(e=j(e),sy(e,t))}Jt.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,Mc,t,void 0,void 0);for(var a=t.length-1;0<=a&&!mv(t[a],e);a--);};function Mc(e,t){return t.push(e),!1}Jt.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=j(e),e=kl(e).activeElement,e!==null&&f(this._fragmentFiber.child,!1,Zg,e,void 0,void 0))};function Zg(e,t){return e.tag===6?!1:(e=j(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Jt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,Jg,e,void 0,void 0)};function Jg(e,t){return e.tag===6||(e=j(e),t.observe(e)),!1}Jt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,Pg,e,void 0,void 0);for(var a=t=0;a<va.length;a++){var n=va[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):va[t++]=n}va.length=t}};function Pg(e,t){return e.tag===6||(e=j(e),t.unobserve(e)),!1}var va=[],_c=!1;function Fg(e,t,a){va.push({fragmentInstance:e,observer:t,instance:a}),_c||(_c=!0,oy(function(){_c=!1;var n=va;va=[];for(var i=0;i<n.length;i++){var l=n[i];l.observer.unobserve(l.instance)}}))}Jt.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,Wg,e,void 0,void 0),e};function Wg(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=j(e),t.push.apply(t,e.getClientRects());return!1}Jt.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:j(t).getRootNode(e)},Jt.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];f(this._fragmentFiber.child,!1,Mc,a,void 0,void 0);var n=j(t);if(a.length===0){if(a=n,$(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var i=n=a.compareDocumentPosition(e);return a===e?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=K(t)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=j(a).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=j(a[0]),i=j(a[a.length-1]);var l=$(this._fragmentFiber)?t.parentElement:n;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=l.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),d=i.compareDocumentPosition(e),v=s&Node.DOCUMENT_POSITION_CONTAINED_BY||d&Node.DOCUMENT_POSITION_CONTAINED_BY;return d=n&&l&&s&Node.DOCUMENT_POSITION_FOLLOWING&&d&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||l&&i===e||v||d?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!l&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ey(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ey(e,t,a,n,i){var l=En(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===t||l.alternate===t)){a=!0;break e}l=l.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=i.ownerDocument,i===l||i===l.documentElement||i===l.body;e:{for(l=t,t=g(t);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==t&&l.alternate!==t)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!l)&&!(t=l===a)&&(t=we(a,l,xe),t===null?t=!1:(f(t,!0,ne,l,a),l=I,I=null,t=l!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!l)&&!(t=l===n)&&(t=we(n,l,xe),t===null?t=!1:(f(t,!0,Te,l,n),l=I,ae=I=null,t=l!==null)),t):!1}function vv(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Jt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];f(this._fragmentFiber.child,!1,Mc,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=K(this._fragmentFiber);if(n=a?n[1]||n[0]||g(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=j(n),vv(e,a);return}if(n=j(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var i=t[n];i.tag===6?(i=j(i),vv(i,a)):j(i).scrollIntoView(e),n+=a?-1:1}};function ty(e,t){return e=j(e),pv(e,t),!1}function pv(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function hv(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];e.addEventListener(i.type,i.attachedListener,Ni(i.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(l){for(var s=0,d=0;d<va.length;d++){var v=va[d];(v.fragmentInstance!==t||v.observer!==l||v.instance!==e)&&(va[s++]=v)}va.length=s,l.observe(e)}),pv(e,t))}function ay(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];e.removeEventListener(i.type,i.attachedListener,Ni(i.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(l){typeof l.rootMargin=="string"?Fg(t,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Lc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Lc(a),Il(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ny(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Vi])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=sa(e.nextSibling),e===null)break}return null}function iy(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=sa(e.nextSibling),e===null))return null;return e}function gv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=sa(e.nextSibling),e===null))return null;return e}function jc(e){return e.data==="$?"||e.data==="$~"}function Uc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ly(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function sa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var qc=null;function yv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return sa(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function bv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function sy(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function oy(e){lv(function(){lv(function(t){return e(t)})})}function wv(e,t,a){switch(t=kl(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function Sv(e,t,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&Ie(e,t,n,null,_g,i)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ba&&(e.onclick=null),Il(e)}function Yc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Il(e)}var oa=new Map,xv=new Set;function Tl(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Xa=ce.d;ce.d={f:ry,r:cy,D:uy,C:dy,L:fy,m:my,X:py,S:vy,M:hy};function ry(){var e=Xa.f(),t=Ks();return e||t}function cy(e){var t=Kn(e);t!==null&&t.tag===5&&t.type==="form"?Ef(t):Xa.r(e)}var Oi=typeof document>"u"?null:document;function Cv(e,t,a){var n=Oi;if(n&&typeof t=="string"&&t){var i=Wt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),xv.has(i)||(xv.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),At(t,"link",e),vt(t),n.head.appendChild(t)))}}function uy(e){Xa.D(e),Cv("dns-prefetch",e,null)}function dy(e,t){Xa.C(e,t),Cv("preconnect",e,t)}function fy(e,t,a){Xa.L(e,t,a);var n=Oi;if(n&&e&&t){var i='link[rel="preload"][as="'+Wt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Wt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Wt(a.imageSizes)+'"]')):i+='[href="'+Wt(e)+'"]';var l=i;switch(t){case"style":l=Di(e);break;case"script":l=Bi(e)}if(!(oa.has(l)||(e=fe({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),oa.set(l,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(zl(l))||t==="script"&&n.querySelector(Nl(l))))){var s=n.createElement("link");At(s,"link",e),t==="style"&&(s[Vl]=!0,s.onload=s.onerror=function(){Mu(s)}),vt(s),n.head.appendChild(s)}}}function my(e,t){Xa.m(e,t);var a=Oi;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Wt(n)+'"][href="'+Wt(e)+'"]',l=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Bi(e)}if(!oa.has(l)&&(e=fe({rel:"modulepreload",href:e},t),oa.set(l,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Nl(l)))return}n=a.createElement("link"),At(n,"link",e),vt(n),a.head.appendChild(n)}}}function vy(e,t,a){Xa.S(e,t,a);var n=Oi;if(n&&e){var i=Zn(n).hoistableStyles,l=Di(e);t=t||"default";var s=i.get(l);if(!s){var d={loading:0,preload:null};if(s=n.querySelector(zl(l)))d.loading=5;else{e=fe({rel:"stylesheet",href:e,"data-precedence":t},a),(a=oa.get(l))&&Gc(e,a);var v=s=n.createElement("link");vt(v),At(v,"link",e),v._p=new Promise(function(C,B){v.onload=C,v.onerror=B}),v.addEventListener("load",function(){d.loading|=1}),v.addEventListener("error",function(){d.loading|=2}),d.loading|=4,to(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:d},i.set(l,s)}}}function py(e,t){Xa.X(e,t);var a=Oi;if(a&&e){var n=Zn(a).hoistableScripts,i=Bi(e),l=n.get(i);l||(l=a.querySelector(Nl(i)),l||(e=fe({src:e,async:!0},t),(t=oa.get(i))&&$c(e,t),l=a.createElement("script"),vt(l),At(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function hy(e,t){Xa.M(e,t);var a=Oi;if(a&&e){var n=Zn(a).hoistableScripts,i=Bi(e),l=n.get(i);l||(l=a.querySelector(Nl(i)),l||(e=fe({src:e,async:!0,type:"module"},t),(t=oa.get(i))&&$c(e,t),l=a.createElement("script"),vt(l),At(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function Ev(e,t,a,n){var i=(i=yt.current)?Tl(i):null;if(!i)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Di(a.href),t=Zn(i).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Di(a.href);var l=Zn(i).hoistableStyles,s=l.get(e);if(s||(i=i.ownerDocument||i,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,s),(l=i.querySelector(zl(e)))?l._p||(s.instance=l,s.state.loading=5):(l=oa.get(e),l||(l={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},oa.set(e,l)),gy(i,e,l,s.state))),t&&n===null)throw Error(u(528,""));return s}if(t&&n!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Bi(a),t=Zn(i).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function Di(e){return'href="'+Wt(e)+'"'}function zl(e){return'link[rel="stylesheet"]['+e+"]"}function Av(e){return fe({},e,{"data-precedence":e.precedence,precedence:null})}function gy(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Vl]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[Vl]=!0,t.onload=t.onerror=Mu.bind(null,t),At(t,"link",a),vt(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function Bi(e){return'[src="'+Wt(e)+'"]'}function Nl(e){return"script[async]"+e}function kv(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Wt(a.href)+'"]');if(n)return t.instance=n,vt(n),n;var i=fe({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),vt(n),At(n,"style",i),to(n,a.precedence,e),t.instance=n;case"stylesheet":i=Di(a.href);var l=e.querySelector(zl(i));if(l)return t.state.loading|=4,t.instance=l,vt(l),l;n=Av(a),(i=oa.get(i))&&Gc(n,i),l=(e.ownerDocument||e).createElement("link"),vt(l);var s=l;return s._p=new Promise(function(d,v){s.onload=d,s.onerror=v}),At(l,"link",n),t.state.loading|=4,to(l,a.precedence,e),t.instance=l;case"script":return l=Bi(a.src),(i=e.querySelector(Nl(l)))?(t.instance=i,vt(i),i):(n=a,(i=oa.get(l))&&(n=fe({},a),$c(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),vt(i),At(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,to(n,a.precedence,e));return t.instance}function to(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,l=i,s=0;s<n.length;s++){var d=n[s];if(d.dataset.precedence===t)l=d;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Gc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function $c(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ao=null;function Tv(e,t,a){if(ao===null){var n=new Map,i=ao=new Map;i.set(a,n)}else i=ao,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var l=a[i];if(!(l[Vi]||l[wt]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var s=l.getAttribute(t)||"";s=e+s;var d=n.get(s);d?d.push(l):n.set(s,[l])}}return n}function Vc(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function yy(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function zv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Nv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Ov(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Dv(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Ov(t),e.suspenseyImages.push(t)),e=Sy.bind(e),t.decode().then(e,e))}function by(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Di(n.href),l=t.querySelector(zl(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ol.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,vt(l);return}l=t.ownerDocument||t,n=Av(n),(i=oa.get(i))&&Gc(n,i),l=l.createElement("link"),vt(l);var s=l;s._p=new Promise(function(d,v){s.onload=d,s.onerror=v}),At(l,"link",n),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ol.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var no=0;function wy(e,t){return e.stylesheets&&e.count===0&&lo(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&lo(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&no===0&&(no=62500*jg());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&lo(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>no?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Bv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)lo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ol(){this.count--,Bv(this)}function Sy(){this.imgCount--,Bv(this)}var io=null;function lo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,io=new Map,t.forEach(xy,e),io=null,Ol.call(e))}function xy(e,t){if(!(t.state.loading&4)){var a=io.get(e);if(a)var n=a.get(null);else{a=new Map,io.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var s=i[l];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}i=t.instance,s=i.getAttribute("data-precedence"),l=a.get(s)||n,l===n&&a.set(null,i),a.set(s,i),this.count++,n=Ol.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Ri={$$typeof:ie,Provider:null,Consumer:null,_currentValue:ke,_currentValue2:ke,_threadCount:0};function Cy(e,t,a,n,i,l,s,d,v){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=v,this.transitionTypes=null,this.incompleteTransitions=new Map}function Rv(e,t,a,n,i,l,s,d,v,C,B,L){return e=new Cy(e,t,a,s,v,C,B,L,d),t=1,l===!0&&(t|=24),l=Ht(3,null,null,t),e.current=l,l.stateNode=e,t=lr(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:a,cache:t},cr(l),e}function Hv(e){return e?(e=li,e):li}function Mv(e,t,a,n,i,l){i=Hv(i),n.context===null?n.context=i:n.pendingContext=i,n=ln(t),n.payload={element:a},l=l===void 0?null:l,l!==null&&(n.callback=l),a=sn(e,n,t),a!==null&&(jt(a,e,t),ol(a,e,t))}function _v(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Ic(e,t){_v(e,t),(e=e.alternate)&&_v(e,t)}function Lv(e){if(e.tag===13||e.tag===31){var t=zn(e,67108864);t!==null&&jt(t,e,67108864),Ic(e,67108864)}}function jv(e){if(e.tag===13||e.tag===31){var t=Zt();t=Ao(t);var a=zn(e,t);a!==null&&jt(a,e,t),Ic(e,t)}}var Hi=!0;function Ey(e,t,a,n){var i=te.T;te.T=null;var l=ce.p;try{ce.p=2,Xc(e,t,a,n)}finally{ce.p=l,te.T=i}}function Ay(e,t,a,n){var i=te.T;te.T=null;var l=ce.p;try{ce.p=8,Xc(e,t,a,n)}finally{ce.p=l,te.T=i}}function Xc(e,t,a,n){if(Hi){var i=Qc(n);if(i===null)Tc(e,t,n,so,a),qv(e,n);else if(Ty(i,e,t,a,n))n.stopPropagation();else if(qv(e,n),t&4&&-1<ky.indexOf(e)){for(;i!==null;){var l=Kn(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var s=Cn(l.pendingLanes);if(s!==0){var d=l;for(d.pendingLanes|=2,d.entangledLanes|=2;s;){var v=1<<31-Gt(s);d.entanglements[1]|=v,s&=~v}Na(l),(qe&6)===0&&(Is=qt()+500,Cl(0))}}break;case 31:case 13:d=zn(l,2),d!==null&&jt(d,l,2),Ks(),Ic(l,2)}if(l=Qc(n),l===null&&Tc(e,t,n,so,a),l===i)break;i=l}i!==null&&n.stopPropagation()}else Tc(e,t,n,null,a)}}function Qc(e){return e=Bo(e),Kc(e)}var so=null;function Kc(e){if(so=null,e=En(e),e!==null){var t=p(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=E(t),e!==null)return e;e=null}else if(a===31){if(e=A(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return so=e,null}function Uv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(jp()){case Cu:return 2;case Eu:return 8;case Ul:case Up:return 32;case Au:return 268435456;default:return 32}default:return 32}}var Zc=!1,yn=null,bn=null,wn=null,Dl=new Map,Bl=new Map,Sn=[],ky="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function qv(e,t){switch(e){case"focusin":case"focusout":yn=null;break;case"dragenter":case"dragleave":bn=null;break;case"mouseover":case"mouseout":wn=null;break;case"pointerover":case"pointerout":Dl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bl.delete(t.pointerId)}}function Rl(e,t,a,n,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[i]},t!==null&&(t=Kn(t),t!==null&&Lv(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ty(e,t,a,n,i){switch(t){case"focusin":return yn=Rl(yn,e,t,a,n,i),!0;case"dragenter":return bn=Rl(bn,e,t,a,n,i),!0;case"mouseover":return wn=Rl(wn,e,t,a,n,i),!0;case"pointerover":var l=i.pointerId;return Dl.set(l,Rl(Dl.get(l)||null,e,t,a,n,i)),!0;case"gotpointercapture":return l=i.pointerId,Bl.set(l,Rl(Bl.get(l)||null,e,t,a,n,i)),!0}return!1}function Yv(e){var t=En(e.target);if(t!==null){var a=p(t);if(a!==null){if(t=a.tag,t===13){if(t=E(a),t!==null){e.blockedOn=t,Bu(e.priority,function(){jv(a)});return}}else if(t===31){if(t=A(a),t!==null){e.blockedOn=t,Bu(e.priority,function(){jv(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function oo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Qc(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Do=n,a.target.dispatchEvent(n),Do=null}else return t=Kn(a),t!==null&&Lv(t),e.blockedOn=a,!1;t.shift()}return!0}function Gv(e,t,a){oo(e)&&a.delete(t)}function zy(){Zc=!1,yn!==null&&oo(yn)&&(yn=null),bn!==null&&oo(bn)&&(bn=null),wn!==null&&oo(wn)&&(wn=null),Dl.forEach(Gv),Bl.forEach(Gv)}function ro(e,t){e.blockedOn===t&&(e.blockedOn=null,Zc||(Zc=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,zy)))}var co=null;function $v(e){co!==e&&(co=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){co===e&&(co=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(Kc(n||a)===null)continue;break}var l=Kn(a);l!==null&&(e.splice(t,3),t-=3,Or(l,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Mi(e){function t(v){return ro(v,e)}yn!==null&&ro(yn,e),bn!==null&&ro(bn,e),wn!==null&&ro(wn,e),Dl.forEach(t),Bl.forEach(t);for(var a=0;a<Sn.length;a++){var n=Sn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Sn.length&&(a=Sn[0],a.blockedOn===null);)Yv(a),a.blockedOn===null&&Sn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],l=a[n+1],s=i[Rt]||null;if(typeof l=="function")s||$v(a);else if(s){var d=null;if(l&&l.hasAttribute("formAction")){if(i=l,s=l[Rt]||null)d=s.formAction;else if(Kc(i)!==null)continue}else d=s.action;typeof d=="function"?a[n+1]=d:(a.splice(n,3),n-=3),$v(a)}}}function Vv(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(s){return i=s})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Jc(e){this._internalRoot=e}uo.prototype.render=Jc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,n=Zt();Mv(a,n,e,t,null,null)},uo.prototype.unmount=Jc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mv(e.current,2,null,e,null,null),Ks(),t[Qn]=null}};function uo(e){this._internalRoot=e}uo.prototype.unstable_scheduleHydration=function(e){if(e){var t=Du();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Sn.length&&t!==0&&t<Sn[a].priority;a++);Sn.splice(a,0,e),a===0&&Yv(e)}};var Iv=c.version;if(Iv!=="19.3.1")throw Error(u(527,Iv,"19.3.1"));ce.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=b(t),e=e!==null?T(e):null,e=e===null?null:e.stateNode,e};var Ny={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:te,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fo.isDisabled&&fo.supportsFiber)try{Yi=fo.inject(Ny),Yt=fo}catch{}}return Ml.createRoot=function(e,t){if(!m(e))throw Error(u(299));var a=!1,n="",i=Hf,l=Mf,s=_f;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Rv(e,1,!1,null,null,a,n,null,i,l,s,Vv),e[Qn]=t.current,kc(e),new Jc(t)},Ml.hydrateRoot=function(e,t,a){if(!m(e))throw Error(u(299));var n=!1,i="",l=Hf,s=Mf,d=_f,v=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(d=a.onRecoverableError),a.formState!==void 0&&(v=a.formState)),t=Rv(e,1,!0,t,a??null,n,i,v,l,s,d,Vv),t.context=Hv(null),a=t.current,n=Zt(),n=Ao(n),i=ln(n),i.callback=null,sn(a,i,n),a=n,t.current.lanes=a,$i(t,a),Na(t),e[Qn]=t.current,kc(e),new uo(t)},Ml.version="19.3.1",Ml}var tp;function Yy(){if(tp)return Wc.exports;tp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(c){console.error(c)}}return o(),Wc.exports=qy(),Wc.exports}var Gy=Yy();/**
 * react-router v7.18.8
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var yo=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,fp=/^[\\/]{2}/;function $y(o,c){return c+o.replace(/\\/g,"/")}var ap="popstate";function np(o){return typeof o=="object"&&o!=null&&"pathname"in o&&"search"in o&&"hash"in o&&"state"in o&&"key"in o}function Vy(o={}){function c(u,m){var b;let p=(b=m.state)==null?void 0:b.masked,{pathname:E,search:A,hash:S}=p||u.location;return ru("",{pathname:E,search:A,hash:S},m.state&&m.state.usr||null,m.state&&m.state.key||"default",p?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function r(u,m){return typeof m=="string"?m:Xn(m)}return Xy(c,r,null,o)}function et(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function ga(o,c){if(!o){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Iy(){return Math.random().toString(36).substring(2,10)}function ip(o,c){return{usr:o.state,key:o.key,idx:c,masked:o.mask?{pathname:o.pathname,search:o.search,hash:o.hash}:void 0}}function ru(o,c,r=null,u,m){return{pathname:typeof o=="string"?o:o.pathname,search:"",hash:"",...typeof c=="string"?Li(c):c,state:r,key:c&&c.key||u||Iy(),mask:m}}function Xn({pathname:o="/",search:c="",hash:r=""}){return c&&c!=="?"&&(o+=c.charAt(0)==="?"?c:"?"+c),r&&r!=="#"&&(o+=r.charAt(0)==="#"?r:"#"+r),o}function Li(o){let c={};if(o){let r=o.indexOf("#");r>=0&&(c.hash=o.substring(r),o=o.substring(0,r));let u=o.indexOf("?");u>=0&&(c.search=o.substring(u),o=o.substring(0,u)),o&&(c.pathname=o)}return c}function Xy(o,c,r,u={}){let{window:m=document.defaultView,v5Compat:p=!1}=u,E=m.history,A="POP",S=null,b=T();b==null&&(b=0,E.replaceState({...E.state,idx:b},""));function T(){return(E.state||{idx:null}).idx}function f(){A="POP";let j=T(),I=j==null?null:j-b;b=j,S&&S({action:A,location:R.location,delta:I})}function g(j,I){A="PUSH";let ae=np(j)?j:ru(R.location,j,I);b=T()+1;let ne=ip(ae,b),Te=R.createHref(ae.mask||ae);try{E.pushState(ne,"",Te)}catch(xe){if(xe instanceof DOMException&&xe.name==="DataCloneError")throw xe;m.location.assign(Te)}p&&S&&S({action:A,location:R.location,delta:1})}function $(j,I){A="REPLACE";let ae=np(j)?j:ru(R.location,j,I);b=T();let ne=ip(ae,b),Te=R.createHref(ae.mask||ae);E.replaceState(ne,"",Te),p&&S&&S({action:A,location:R.location,delta:0})}function K(j){return Qy(m,j)}let R={get action(){return A},get location(){return o(m,E)},listen(j){if(S)throw new Error("A history only accepts one active listener");return m.addEventListener(ap,f),S=j,()=>{m.removeEventListener(ap,f),S=null}},createHref(j){return c(m,j)},createURL:K,encodeLocation(j){let I=K(j);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:g,replace:$,go(j){return E.go(j)}};return R}function Qy(o,c,r=!1){let u="http://localhost";o&&(u=o.location.origin!=="null"?o.location.origin:o.location.href),et(u,"No window.location.(origin|href) available to create URL");let m=typeof c=="string"?c:Xn(c);return m=m.replace(/ $/,"%20"),!r&&fp.test(m)&&(m=u+m),new URL(m,u)}var cu=new URL("http://localhost");function mu(o){if(o.createURL)return o.createURL("/");try{return new URL(o.createHref("/"),cu)}catch{return cu}}function nu(o,c){return o.origin===c.origin&&(o.origin!=="null"||o.protocol===c.protocol&&o.host===c.host)}var Ky=/^\/\/[^\\/]/;function lp(o){return Ky.test(o.replace(/[\t\n\r]/g,""))}function mp(o,c){if(o.startsWith("//"))return lp(o);let r=c.protocol.toLowerCase();if(!o.toLowerCase().startsWith(r))return!1;let u=o.slice(r.length);return c.host===""||u.startsWith("//")&&lp(u)}function vp(o){let c=o.replace(/[\t\n\r]/g,""),r=0;for(;c.charCodeAt(r)<=32;)r++;if(c=c.slice(r),!yo.test(c))return;let u;try{u=new URL(o,cu)}catch{return}if(!mp(o,u))throw new Error("External navigation is not allowed")}function vu(o,c,r,u){let m=null;try{m=o==null?null:new URL(o,r)}catch{}let p=new URL(c,r),E=m!=null&&!nu(m,r),A=!nu(p,r);if(u==="reject"){if(E||A)throw new Error("External navigation is not allowed")}else if(A&&(m==null||!mp(o,m)||!nu(m,p)))throw new Error("External navigation is not allowed")}function pp(o,c,r="/"){return Zy(o,c,r,!1)}function Zy(o,c,r,u,m){let p=typeof c=="string"?Li(c):c,E=Qa(p.pathname||"/",r);if(E==null)return null;let A=Jy(o),S=null,b=rb(E);for(let T=0;S==null&&T<A.length;++T)S=sb(A[T],b,u);return S}function Jy(o){let c=hp(o);return Py(c),c}function hp(o,c=[],r=[],u="",m=!1){let p=(E,A,S=m,b)=>{let T={relativePath:b===void 0?E.path||"":b,caseSensitive:E.caseSensitive===!0,childrenIndex:A,route:E};if(T.relativePath.startsWith("/")){if(!T.relativePath.startsWith(u)&&S)return;et(T.relativePath.startsWith(u),`Absolute route path "${T.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),T.relativePath=T.relativePath.slice(u.length)}let f=ha([u,T.relativePath]),g=r.concat(T);E.children&&E.children.length>0&&(et(E.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${f}".`),hp(E.children,c,g,f,S)),!(E.path==null&&!E.index)&&c.push({path:f,score:ib(f,E.index),routesMeta:g.map(($,K)=>{let[R,j]=bp($.relativePath,$.caseSensitive,K===g.length-1);return{...$,matcher:R,compiledParams:j}})})};return o.forEach((E,A)=>{var S;if(ob(E,r),E.path===""||!((S=E.path)!=null&&S.includes("?")))p(E,A);else for(let b of gp(E.path))p(E,A,!0,b)}),c}function gp(o){let c=o.split("/");if(c.length===0)return[];let[r,...u]=c,m=r.endsWith("?"),p=r.replace(/\?$/,"");if(u.length===0)return m?[p,""]:[p];let E=gp(u.join("/")),A=[];return A.push(...E.map(S=>S===""?p:[p,S].join("/"))),m&&A.push(...E),A.map(S=>o.startsWith("/")&&S===""?"/":S)}function Py(o){o.sort((c,r)=>c.score!==r.score?r.score-c.score:lb(c.routesMeta.map(u=>u.childrenIndex),r.routesMeta.map(u=>u.childrenIndex)))}var Fy=/^:[\w-]+$/,Wy=3,eb=2,tb=1,ab=10,nb=-2,sp=o=>o==="*";function ib(o,c){let r=o.split("/"),u=r.length;return r.some(sp)&&(u+=nb),c&&(u+=eb),r.filter(m=>!sp(m)).reduce((m,p)=>m+(Fy.test(p)?Wy:p===""?tb:ab),u)}function lb(o,c){return o.length===c.length&&o.slice(0,-1).every((u,m)=>u===c[m])?o[o.length-1]-c[c.length-1]:0}function sb(o,c,r=!1){let{routesMeta:u}=o,m={},p="/",E=[];for(let A=0;A<u.length;++A){let S=u[A],b=A===u.length-1,T=p==="/"?c:c.slice(p.length)||"/",f={path:S.relativePath,caseSensitive:S.caseSensitive,end:b},g=S.matcher&&S.compiledParams?yp(f,T,S.matcher,S.compiledParams):go(f,T),$=S.route;if(!g&&b&&r&&!u[u.length-1].route.index&&(g=go({path:S.relativePath,caseSensitive:S.caseSensitive,end:!1},T)),!g)return null;Object.assign(m,g.params),E.push({params:m,pathname:ha([p,g.pathname]),pathnameBase:db(ha([p,g.pathnameBase])),route:$}),g.pathnameBase!=="/"&&(p=ha([p,g.pathnameBase]))}return E}var ho=12;function ob(o,c){let r=uu(o.path);for(let u of c)r+=uu(u.route.path);et(r<=ho,`Route path ${JSON.stringify(o.path)} exceeds the limit of ${ho} optional segments, counting its parent routes.`)}function uu(o){return o?o.split("?").length-1:0}function go(o,c){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let{path:r}=o;if(uu(r)>ho)throw new Error(`Path pattern ${JSON.stringify(r)} exceeds the limit of ${ho} optional segments.`);let[u,m]=bp(r,o.caseSensitive,o.end);return yp(o,c,u,m)}function yp(o,c,r,u){let m=c.match(r);if(!m)return null;let p=m[0],E=_i(p,1),A=m.slice(1);return{params:u.reduce((b,{paramName:T,isOptional:f},g)=>{if(T==="*"){let K=A[g]||"";E=_i(p.slice(0,p.length-K.length),1)}const $=A[g];return f&&!$?b[T]=void 0:b[T]=($||"").replace(/%2F/g,"/"),b},{}),pathname:p,pathnameBase:E,pattern:o}}function bp(o,c=!1,r=!0){ga(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let u=[],m="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(E,A,S,b,T)=>{if(u.push({paramName:A,isOptional:S!=null}),S){let f=T.charAt(b+E.length);return f&&f!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(u.push({paramName:"*"}),m+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?m+="\\/*$":o!==""&&o!=="/"&&(m+="(?:(?=\\/|$))"),[new RegExp(m,c?void 0:"i"),u]}function rb(o){try{return o.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return ga(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),o}}function Qa(o,c){if(c==="/")return o;if(!o.toLowerCase().startsWith(c.toLowerCase()))return null;let r=c.endsWith("/")?c.length-1:c.length,u=o.charAt(r);return u&&u!=="/"?null:o.slice(r)||"/"}function cb(o,c="/"){let{pathname:r,search:u="",hash:m=""}=typeof o=="string"?Li(o):o,p;return r?(r=wp(r),r.startsWith("/")||r.startsWith("\\")?p=op(r.substring(1),"/"):p=op(r,c)):p=c,{pathname:p,search:fb(u),hash:mb(m)}}function op(o,c){let r=_i(c).split("/");return o.split("/").forEach(m=>{m===".."?r.length>1&&r.pop():m!=="."&&r.push(m)}),r.length>1?r.join("/"):"/"}function iu(o,c,r,u){return`Cannot include a '${o}' character in a manually specified \`to.${c}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ub(o){return o.filter((c,r)=>r===0||c.route.path&&c.route.path.length>0)}function pu(o){let c=ub(o);return c.map((r,u)=>u===c.length-1?r.pathname:r.pathnameBase)}function bo(o,c,r,u=!1){let m;typeof o=="string"?m=Li(o):(m={...o},et(!m.pathname||!m.pathname.includes("?"),iu("?","pathname","search",m)),et(!m.pathname||!m.pathname.includes("#"),iu("#","pathname","hash",m)),et(!m.search||!m.search.includes("#"),iu("#","search","hash",m)));let p=o===""||m.pathname==="",E=p?"/":m.pathname,A;if(E==null)A=r;else{let f=c.length-1;if(!u&&E.startsWith("..")){let g=E.split("/");for(;g[0]==="..";)g.shift(),f-=1;m.pathname=g.join("/")}A=f>=0?c[f]:"/"}let S=cb(m,A),b=E&&E!=="/"&&E.endsWith("/"),T=(p||E===".")&&r.endsWith("/");return!S.pathname.endsWith("/")&&(b||T)&&(S.pathname+="/"),S}var wp=o=>o.replace(/[\\/]{2,}/g,"/"),ha=o=>wp(o.join("/"));function _i(o,c=0){let r=o.length;for(;r>c&&o.charCodeAt(r-1)===47;)r--;return r===o.length?o:o.slice(0,r)}var db=o=>_i(o).replace(/^\/*/,"/"),fb=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,mb=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o,vb=class{constructor(o,c,r,u=!1){this.status=o,this.statusText=c||"",this.internal=u,r instanceof Error?(this.data=r.toString(),this.error=r):this.data=r}};function pb(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}function hb(o){let c=o.map(r=>r.route.path).filter(Boolean);return ha(c)||"/"}var Sp=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function xp(o,c){let r=o;if(typeof r!="string"||!yo.test(r))return{absoluteURL:void 0,isExternal:!1,to:r};let u=r,m=!1;if(Sp)try{let p=new URL(window.location.href),E=fp.test(r)?new URL($y(r,p.protocol)):new URL(r),A=Qa(E.pathname,c);E.origin===p.origin&&A!=null?r=A+E.search+E.hash:m=!0}catch{ga(!1,`<Link to="${r}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:m,to:r}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Cp=["POST","PUT","PATCH","DELETE"];new Set(Cp);var gb=["GET",...Cp];new Set(gb);var yb=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function bb(o){try{return yb.includes(new URL(o).protocol)}catch{return!1}}var ji=M.createContext(null);ji.displayName="DataRouter";var wo=M.createContext(null);wo.displayName="DataRouterState";var Ep=M.createContext(!1);function wb(){return M.useContext(Ep)}var Ap=M.createContext({isTransitioning:!1});Ap.displayName="ViewTransition";var Sb=M.createContext(new Map);Sb.displayName="Fetchers";var xb=M.createContext(null);xb.displayName="Await";var Ft=M.createContext(null);Ft.displayName="Navigation";var Ll=M.createContext(null);Ll.displayName="Location";var Oa=M.createContext({outlet:null,matches:[],isDataRoute:!1});Oa.displayName="Route";var hu=M.createContext(null);hu.displayName="RouteError";var kp="REACT_ROUTER_ERROR",Cb="REDIRECT",Eb="ROUTE_ERROR_RESPONSE";function Ab(o){if(o.startsWith(`${kp}:${Cb}:{`))try{let c=JSON.parse(o.slice(28));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.location=="string"&&typeof c.reloadDocument=="boolean"&&typeof c.replace=="boolean")return c}catch{}}function kb(o){if(o.startsWith(`${kp}:${Eb}:{`))try{let c=JSON.parse(o.slice(40));if(typeof c=="object"&&c&&typeof c.status=="number"&&typeof c.statusText=="string")return new vb(c.status,c.statusText,c.data)}catch{}}function Tb(o,{relative:c}={}){et(Ui(),"useHref() may be used only in the context of a <Router> component.");let{basename:r,navigator:u}=M.useContext(Ft),{hash:m,pathname:p,search:E}=jl(o,{relative:c}),A=p;return r!=="/"&&(A=p==="/"?r:ha([r,p])),u.createHref({pathname:A,search:E,hash:m})}function Ui(){return M.useContext(Ll)!=null}function ya(){return et(Ui(),"useLocation() may be used only in the context of a <Router> component."),M.useContext(Ll).location}var Tp="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function zp(o){M.useContext(Ft).static||M.useLayoutEffect(o)}function gu(){let{isDataRoute:o}=M.useContext(Oa);return o?qb():zb()}function zb(){et(Ui(),"useNavigate() may be used only in the context of a <Router> component.");let o=M.useContext(ji),{basename:c,navigator:r}=M.useContext(Ft),{matches:u}=M.useContext(Oa),{pathname:m}=ya(),p=JSON.stringify(pu(u)),E=M.useRef(!1);return zp(()=>{E.current=!0}),M.useCallback((S,b={})=>{if(ga(E.current,Tp),!E.current)return;if(typeof S=="number"){r.go(S);return}let T=bo(S,JSON.parse(p),m,b.relative==="path");o==null&&c!=="/"&&(T.pathname=T.pathname==="/"?c:ha([c,T.pathname])),vu(typeof S=="string"?S:Xn(S),r.createHref(T),mu(r),"reject"),(b.replace?r.replace:r.push)(T,b.state,b)},[c,r,p,m,o])}M.createContext(null);function jl(o,{relative:c}={}){let{matches:r}=M.useContext(Oa),{pathname:u}=ya(),m=JSON.stringify(pu(r));return M.useMemo(()=>bo(o,JSON.parse(m),u,c==="path"),[o,m,u,c])}function Nb(o,c){return Np(o,c)}function Np(o,c,r){var j;et(Ui(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=M.useContext(Ft),{matches:m}=M.useContext(Oa),p=m[m.length-1],E=p?p.params:{},A=p?p.pathname:"/",S=p?p.pathnameBase:"/",b=p&&p.route;{let I=b&&b.path||"";Dp(A,!b||I.endsWith("*")||I.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${A}" (under <Route path="${I}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${I}"> to <Route path="${I==="/"?"*":`${I}/*`}">.`)}let T=ya(),f;if(c){let I=typeof c=="string"?Li(c):c;et(S==="/"||((j=I.pathname)==null?void 0:j.startsWith(S)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${S}" but pathname "${I.pathname}" was given in the \`location\` prop.`),f=I}else f=T;let g=f.pathname||"/",$=g;if(S!=="/"){let I=S.replace(/^\//,"").split("/");$="/"+g.replace(/^\//,"").split("/").slice(I.length).join("/")}let K=r&&r.state.matches.length?r.state.matches.map(I=>Object.assign(I,{route:r.manifest[I.route.id]||I.route})):pp(o,{pathname:$});ga(b||K!=null,`No routes matched location "${f.pathname}${f.search}${f.hash}" `),ga(K==null||K[K.length-1].route.element!==void 0||K[K.length-1].route.Component!==void 0||K[K.length-1].route.lazy!==void 0,`Matched leaf route at location "${f.pathname}${f.search}${f.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let R=Hb(K&&K.map(I=>Object.assign({},I,{params:Object.assign({},E,I.params),pathname:ha([S,u.encodeLocation?u.encodeLocation(I.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:I.pathname]),pathnameBase:I.pathnameBase==="/"?S:ha([S,u.encodeLocation?u.encodeLocation(I.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:I.pathnameBase])})),m,r);return c&&R?M.createElement(Ll.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...f},navigationType:"POP"}},R):R}function Ob(){let o=Ub(),c=pb(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),r=o instanceof Error?o.stack:null,u="rgba(200,200,200, 0.5)",m={padding:"0.5rem",backgroundColor:u},p={padding:"2px 4px",backgroundColor:u},E=null;return console.error("Error handled by React Router default ErrorBoundary:",o),E=M.createElement(M.Fragment,null,M.createElement("p",null,"💿 Hey developer 👋"),M.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",M.createElement("code",{style:p},"ErrorBoundary")," or"," ",M.createElement("code",{style:p},"errorElement")," prop on your route.")),M.createElement(M.Fragment,null,M.createElement("h2",null,"Unexpected Application Error!"),M.createElement("h3",{style:{fontStyle:"italic"}},c),r?M.createElement("pre",{style:m},r):null,E)}var Db=M.createElement(Ob,null),Op=class extends M.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,c){return c.location!==o.location||c.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:c.error,location:c.location,revalidation:o.revalidation||c.revalidation}}componentDidCatch(o,c){this.props.onError?this.props.onError(o,c):console.error("React Router caught the following error during render",o)}render(){let o=this.state.error;if(this.context&&typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){const r=kb(o.digest);r&&(o=r)}let c=o!==void 0?M.createElement(Oa.Provider,{value:this.props.routeContext},M.createElement(hu.Provider,{value:o,children:this.props.component})):this.props.children;return this.context?M.createElement(Bb,{error:o},c):c}};Op.contextType=Ep;var lu=new WeakMap;function Bb({children:o,error:c}){let{basename:r,navigator:u}=M.useContext(Ft);if(typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){let m=Ab(c.digest);if(m){let p=lu.get(c);if(p)throw p;let E=xp(m.location,r),A=E.absoluteURL||E.to;if(vu(m.location,A,mu(u),"allow-explicit"),bb(A))throw new Error("Invalid redirect location");if(Sp&&!lu.get(c))if(E.isExternal||m.reloadDocument)window.location.href=A;else{const S=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(E.to,{replace:m.replace}));throw lu.set(c,S),S}return M.createElement("meta",{httpEquiv:"refresh",content:`0;url=${A}`})}}return o}function Rb({routeContext:o,match:c,children:r}){let u=M.useContext(ji);return u&&u.static&&u.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=c.route.id),M.createElement(Oa.Provider,{value:o},r)}function Hb(o,c=[],r){let u=r==null?void 0:r.state;if(o==null){if(!u)return null;if(u.errors)o=u.matches;else if(c.length===0&&!u.initialized&&u.matches.length>0)o=u.matches;else return null}let m=o,p=u==null?void 0:u.errors;if(p!=null){let T=m.findIndex(f=>f.route.id&&(p==null?void 0:p[f.route.id])!==void 0);et(T>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(p).join(",")}`),m=m.slice(0,Math.min(m.length,T+1))}let E=!1,A=-1;if(r&&u){E=u.renderFallback;for(let T=0;T<m.length;T++){let f=m[T];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(A=T),f.route.id){let{loaderData:g,errors:$}=u,K=f.route.loader&&!g.hasOwnProperty(f.route.id)&&(!$||$[f.route.id]===void 0);if(f.route.lazy||K){r.isStatic&&(E=!0),A>=0?m=m.slice(0,A+1):m=[m[0]];break}}}}let S=r==null?void 0:r.onError,b=u&&S?(T,f)=>{var g,$;S(T,{location:u.location,params:(($=(g=u.matches)==null?void 0:g[0])==null?void 0:$.params)??{},pattern:hb(u.matches),errorInfo:f})}:void 0;return m.reduceRight((T,f,g)=>{let $,K=!1,R=null,j=null;u&&($=p&&f.route.id?p[f.route.id]:void 0,R=f.route.errorElement||Db,E&&(A<0&&g===0?(Dp("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),K=!0,j=null):A===g&&(K=!0,j=f.route.hydrateFallbackElement||null)));let I=c.concat(m.slice(0,g+1)),ae=()=>{let ne;return $?ne=R:K?ne=j:f.route.Component?ne=M.createElement(f.route.Component,null):f.route.element?ne=f.route.element:ne=T,M.createElement(Rb,{match:f,routeContext:{outlet:T,matches:I,isDataRoute:u!=null},children:ne})};return u&&(f.route.ErrorBoundary||f.route.errorElement||g===0)?M.createElement(Op,{location:u.location,revalidation:u.revalidation,component:R,error:$,children:ae(),routeContext:{outlet:null,matches:I,isDataRoute:!0},onError:b}):ae()},null)}function yu(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Mb(o){let c=M.useContext(ji);return et(c,yu(o)),c}function _b(o){let c=M.useContext(wo);return et(c,yu(o)),c}function Lb(o){let c=M.useContext(Oa);return et(c,yu(o)),c}function bu(o){let c=Lb(o),r=c.matches[c.matches.length-1];return et(r.route.id,`${o} can only be used on routes that contain a unique "id"`),r.route.id}function jb(){return bu("useRouteId")}function Ub(){var u;let o=M.useContext(hu),c=_b("useRouteError"),r=bu("useRouteError");return o!==void 0?o:(u=c.errors)==null?void 0:u[r]}function qb(){let{router:o}=Mb("useNavigate"),c=bu("useNavigate"),r=M.useRef(!1);return zp(()=>{r.current=!0}),M.useCallback(async(m,p={})=>{ga(r.current,Tp),r.current&&(typeof m=="number"?await o.navigate(m):await o.navigate(m,{fromRouteId:c,...p}))},[o,c])}var rp={};function Dp(o,c,r){!c&&!rp[o]&&(rp[o]=!0,ga(!1,r))}M.memo(Yb);function Yb({routes:o,manifest:c,future:r,state:u,isStatic:m,onError:p}){return Np(o,void 0,{manifest:c,state:u,isStatic:m,onError:p})}function Pt({to:o,replace:c,state:r,relative:u}){et(Ui(),"<Navigate> may be used only in the context of a <Router> component.");let{static:m,navigator:p}=M.useContext(Ft);ga(!m,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:E}=M.useContext(Oa),{pathname:A}=ya(),S=gu(),b=bo(o,pu(E),A,u==="path");vu(typeof o=="string"?o:Xn(o),p.createHref(b),mu(p),"reject");let T=JSON.stringify(b);return M.useEffect(()=>{S(JSON.parse(T),{replace:c,state:r,relative:u})},[S,T,u,c,r]),null}function Ge(o){et(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Gb({basename:o="/",children:c=null,location:r,navigationType:u="POP",navigator:m,static:p=!1,useTransitions:E}){et(!Ui(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let A=o.replace(/^\/*/,"/"),S=M.useMemo(()=>({basename:A,navigator:m,static:p,useTransitions:E,future:{}}),[A,m,p,E]);typeof r=="string"&&(r=Li(r));let{pathname:b="/",search:T="",hash:f="",state:g=null,key:$="default",mask:K}=r,R=M.useMemo(()=>{let j=Qa(b,A);return j==null?null:{location:{pathname:j,search:T,hash:f,state:g,key:$,mask:K},navigationType:u}},[A,b,T,f,g,$,u,K]);return ga(R!=null,`<Router basename="${A}"> is not able to match the URL "${b}${T}${f}" because it does not start with the basename, so the <Router> won't render anything.`),R==null?null:M.createElement(Ft.Provider,{value:S},M.createElement(Ll.Provider,{children:c,value:R}))}function $b({children:o,location:c}){return Nb(du(o),c)}function du(o,c=[]){let r=[];return M.Children.forEach(o,(u,m)=>{if(!M.isValidElement(u))return;let p=[...c,m];if(u.type===M.Fragment){r.push.apply(r,du(u.props.children,p));return}et(u.type===Ge,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),et(!u.props.index||!u.props.children,"An index route cannot have child routes.");let E={id:u.props.id||p.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(E.children=du(u.props.children,p)),r.push(E)}),r}var vo="get",po="application/x-www-form-urlencoded";function So(o){return typeof HTMLElement<"u"&&o instanceof HTMLElement}function Vb(o){return So(o)&&o.tagName.toLowerCase()==="button"}function Ib(o){return So(o)&&o.tagName.toLowerCase()==="form"}function Xb(o){return So(o)&&o.tagName.toLowerCase()==="input"}function Qb(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function Kb(o,c){return o.button===0&&(!c||c==="_self")&&!Qb(o)}var mo=null;function Zb(){if(mo===null)try{new FormData(document.createElement("form"),0),mo=!1}catch{mo=!0}return mo}var Jb=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function su(o){return o!=null&&!Jb.has(o)?(ga(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${po}"`),null):o}function Pb(o,c){let r,u,m,p,E;if(Ib(o)){let A=o.getAttribute("action");u=A?Qa(A,c):null,r=o.getAttribute("method")||vo,m=su(o.getAttribute("enctype"))||po,p=new FormData(o)}else if(Vb(o)||Xb(o)&&(o.type==="submit"||o.type==="image")){let A=o.form;if(A==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let S=o.getAttribute("formaction")||A.getAttribute("action");if(u=S?Qa(S,c):null,r=o.getAttribute("formmethod")||A.getAttribute("method")||vo,m=su(o.getAttribute("formenctype"))||su(A.getAttribute("enctype"))||po,p=new FormData(A,o),!Zb()){let{name:b,type:T,value:f}=o;if(T==="image"){let g=b?`${b}.`:"";p.append(`${g}x`,"0"),p.append(`${g}y`,"0")}else b&&p.append(b,f)}}else{if(So(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');r=vo,u=null,m=po,E=o}return p&&m==="text/plain"&&(E=p,p=void 0),{action:u,method:r.toLowerCase(),encType:m,formData:p,body:E}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function wu(o,c){if(o===!1||o===null||typeof o>"u")throw new Error(c)}function Bp(o,c,r,u){let m=typeof o=="string"?new URL(o,typeof window>"u"?"server://singlefetch/":window.location.origin):o;return r?m.pathname.endsWith("/")?m.pathname=`${m.pathname}_.${u}`:m.pathname=`${m.pathname}.${u}`:m.pathname==="/"?m.pathname=`_root.${u}`:c&&Qa(m.pathname,c)==="/"?m.pathname=`${_i(c)}/_root.${u}`:m.pathname=`${_i(m.pathname)}.${u}`,m}async function Fb(o,c){if(o.id in c)return c[o.id];try{let r=await import(o.module);return c[o.id]=r,r}catch(r){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(r),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Wb(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}async function e0(o,c,r){let u=await Promise.all(o.map(async m=>{let p=c.routes[m.route.id];if(p){let E=await Fb(p,r);return E.links?E.links():[]}return[]}));return i0(u.flat(1).filter(Wb).filter(m=>m.rel==="stylesheet"||m.rel==="preload").map(m=>m.rel==="stylesheet"?{...m,rel:"prefetch",as:"style"}:{...m,rel:"prefetch"}))}function cp(o,c,r,u,m,p){let E=(S,b)=>r[b]?S.route.id!==r[b].route.id:!0,A=(S,b)=>{var T;return r[b].pathname!==S.pathname||((T=r[b].route.path)==null?void 0:T.endsWith("*"))&&r[b].params["*"]!==S.params["*"]};return p==="assets"?c.filter((S,b)=>E(S,b)||A(S,b)):p==="data"?c.filter((S,b)=>{var f;let T=u.routes[S.route.id];if(!T||!T.hasLoader)return!1;if(E(S,b)||A(S,b))return!0;if(S.route.shouldRevalidate){let g=S.route.shouldRevalidate({currentUrl:new URL(m.pathname+m.search+m.hash,window.origin),currentParams:((f=r[0])==null?void 0:f.params)||{},nextUrl:new URL(o,window.origin),nextParams:S.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function t0(o,c,{includeHydrateFallback:r}={}){return a0(o.map(u=>{let m=c.routes[u.route.id];if(!m)return[];let p=[m.module];return m.clientActionModule&&(p=p.concat(m.clientActionModule)),m.clientLoaderModule&&(p=p.concat(m.clientLoaderModule)),r&&m.hydrateFallbackModule&&(p=p.concat(m.hydrateFallbackModule)),m.imports&&(p=p.concat(m.imports)),p}).flat(1))}function a0(o){return[...new Set(o)]}function n0(o){let c={},r=Object.keys(o).sort();for(let u of r)c[u]=o[u];return c}function i0(o,c){let r=new Set;return new Set(c),o.reduce((u,m)=>{let p=JSON.stringify(n0(m));return r.has(p)||(r.add(p),u.push({key:p,link:m})),u},[])}function Su(){let o=M.useContext(ji);return wu(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function l0(){let o=M.useContext(wo);return wu(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var xu=M.createContext(void 0);xu.displayName="FrameworkContext";function xo(){let o=M.useContext(xu);return wu(o,"You must render this element inside a <HydratedRouter> element"),o}function s0(o,c){let r=M.useContext(xu),[u,m]=M.useState(!1),[p,E]=M.useState(!1),{onFocus:A,onBlur:S,onMouseEnter:b,onMouseLeave:T,onTouchStart:f}=c,g=M.useRef(null);M.useEffect(()=>{if(o==="render"&&E(!0),o==="viewport"){let R=I=>{I.forEach(ae=>{E(ae.isIntersecting)})},j=new IntersectionObserver(R,{threshold:.5});return g.current&&j.observe(g.current),()=>{j.disconnect()}}},[o]),M.useEffect(()=>{if(u){let R=setTimeout(()=>{E(!0)},100);return()=>{clearTimeout(R)}}},[u]);let $=()=>{m(!0)},K=()=>{m(!1),E(!1)};return r?o!=="intent"?[p,g,{}]:[p,g,{onFocus:_l(A,$),onBlur:_l(S,K),onMouseEnter:_l(b,$),onMouseLeave:_l(T,K),onTouchStart:_l(f,$)}]:[!1,g,{}]}function _l(o,c){return r=>{o&&o(r),r.defaultPrevented||c(r)}}function o0({page:o,...c}){let r=wb(),{nonce:u}=xo(),{router:m}=Su(),p=M.useMemo(()=>pp(m.routes,o,m.basename),[m.routes,o,m.basename]);return p?(c.nonce==null&&u&&(c={...c,nonce:u}),r?M.createElement(c0,{page:o,matches:p,...c}):M.createElement(u0,{page:o,matches:p,...c})):null}function r0(o){let{manifest:c,routeModules:r}=xo(),[u,m]=M.useState([]);return M.useEffect(()=>{let p=!1;return e0(o,c,r).then(E=>{p||m(E)}),()=>{p=!0}},[o,c,r]),u}function c0({page:o,matches:c,...r}){let u=ya(),{future:m}=xo(),{basename:p}=Su(),E=M.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let A=Bp(o,p,m.v8_trailingSlashAwareDataRequests,"rsc"),S=!1,b=[];for(let T of c)typeof T.route.shouldRevalidate=="function"?S=!0:b.push(T.route.id);return S&&b.length>0&&A.searchParams.set("_routes",b.join(",")),[A.pathname+A.search]},[p,m.v8_trailingSlashAwareDataRequests,o,u,c]);return M.createElement(M.Fragment,null,E.map(A=>M.createElement("link",{key:A,rel:"prefetch",as:"fetch",href:A,...r})))}function u0({page:o,matches:c,...r}){let u=ya(),{future:m,manifest:p,routeModules:E}=xo(),{basename:A}=Su(),{loaderData:S,matches:b}=l0(),T=M.useMemo(()=>cp(o,c,b,p,u,"data"),[o,c,b,p,u]),f=M.useMemo(()=>cp(o,c,b,p,u,"assets"),[o,c,b,p,u]),g=M.useMemo(()=>{if(o===u.pathname+u.search+u.hash)return[];let R=new Set,j=!1;if(c.forEach(ae=>{var Te;let ne=p.routes[ae.route.id];!ne||!ne.hasLoader||(!T.some(xe=>xe.route.id===ae.route.id)&&ae.route.id in S&&((Te=E[ae.route.id])!=null&&Te.shouldRevalidate)||ne.hasClientLoader?j=!0:R.add(ae.route.id))}),R.size===0)return[];let I=Bp(o,A,m.v8_trailingSlashAwareDataRequests,"data");return j&&R.size>0&&I.searchParams.set("_routes",c.filter(ae=>R.has(ae.route.id)).map(ae=>ae.route.id).join(",")),[I.pathname+I.search]},[A,m.v8_trailingSlashAwareDataRequests,S,u,p,T,c,o,E]),$=M.useMemo(()=>t0(f,p),[f,p]),K=r0(f);return M.createElement(M.Fragment,null,g.map(R=>M.createElement("link",{key:R,rel:"prefetch",as:"fetch",href:R,...r})),$.map(R=>M.createElement("link",{key:R,rel:"modulepreload",href:R,...r})),K.map(({key:R,link:j})=>M.createElement("link",{key:R,nonce:r.nonce,...j,crossOrigin:j.crossOrigin??r.crossOrigin})))}function d0(...o){return c=>{o.forEach(r=>{typeof r=="function"?r(c):r!=null&&(r.current=c)})}}var f0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{f0&&(window.__reactRouterVersion="7.18.8")}catch{}function m0({basename:o,children:c,useTransitions:r,window:u}){let m=M.useRef();m.current==null&&(m.current=Vy({window:u,v5Compat:!0}));let p=m.current,[E,A]=M.useState({action:p.action,location:p.location}),S=M.useCallback(b=>{r===!1?A(b):M.startTransition(()=>A(b))},[r]);return M.useLayoutEffect(()=>p.listen(S),[p,S]),M.createElement(Gb,{basename:o,children:c,location:E.location,navigationType:E.action,navigator:p,useTransitions:r})}var We=M.forwardRef(function({onClick:c,discover:r="render",prefetch:u="none",relative:m,reloadDocument:p,replace:E,mask:A,state:S,target:b,to:T,preventScrollReset:f,viewTransition:g,defaultShouldRevalidate:$,...K},R){let{basename:j,navigator:I,useTransitions:ae}=M.useContext(Ft),ne=typeof T=="string"&&yo.test(T),Te=xp(T,j);T=Te.to;let xe=Tb(T,{relative:m}),we=ya(),fe=null;if(A){let U=bo(A,[],we.mask?we.mask.pathname:"/",!0);j!=="/"&&(U.pathname=U.pathname==="/"?j:ha([j,U.pathname])),fe=I.createHref(U)}let[oe,D,G]=s0(u,K),V=g0(T,{replace:E,mask:A,state:S,target:b,preventScrollReset:f,relative:m,viewTransition:g,defaultShouldRevalidate:$,useTransitions:ae});function W(U){c&&c(U),U.defaultPrevented||V(U)}let re=!(Te.isExternal||p),pe=(re?fe:void 0)||Te.absoluteURL||xe;vp(pe);let ie=M.createElement("a",{...K,...G,href:pe,onClick:re?W:c,ref:d0(R,D),target:b,"data-discover":!ne&&r==="render"?"true":void 0});return oe&&!ne?M.createElement(M.Fragment,null,ie,M.createElement(o0,{page:xe})):ie});We.displayName="Link";var v0=M.forwardRef(function({"aria-current":c="page",caseSensitive:r=!1,className:u="",end:m=!1,style:p,to:E,viewTransition:A,children:S,...b},T){let f=jl(E,{relative:b.relative}),g=ya(),$=M.useContext(wo),{navigator:K,basename:R}=M.useContext(Ft),j=$!=null&&x0(f)&&A===!0,I=K.encodeLocation?K.encodeLocation(f).pathname:f.pathname,ae=g.pathname,ne=$&&$.navigation&&$.navigation.location?$.navigation.location.pathname:null;r||(ae=ae.toLowerCase(),ne=ne?ne.toLowerCase():null,I=I.toLowerCase()),ne&&R&&(ne=Qa(ne,R)||ne);const Te=I!=="/"&&I.endsWith("/")?I.length-1:I.length;let xe=ae===I||!m&&ae.startsWith(I)&&ae.charAt(Te)==="/",we=ne!=null&&(ne===I||!m&&ne.startsWith(I)&&ne.charAt(I.length)==="/"),fe={isActive:xe,isPending:we,isTransitioning:j},oe=xe?c:void 0,D;typeof u=="function"?D=u(fe):D=[u,xe?"active":null,we?"pending":null,j?"transitioning":null].filter(Boolean).join(" ");let G=typeof p=="function"?p(fe):p;return M.createElement(We,{...b,"aria-current":oe,className:D,ref:T,style:G,to:E,viewTransition:A},typeof S=="function"?S(fe):S)});v0.displayName="NavLink";var p0=M.forwardRef(({discover:o="render",fetcherKey:c,navigate:r,reloadDocument:u,replace:m,state:p,method:E=vo,action:A,onSubmit:S,relative:b,preventScrollReset:T,viewTransition:f,defaultShouldRevalidate:g,...$},K)=>{let{useTransitions:R}=M.useContext(Ft),j=w0(),I=S0(A,{relative:b}),ae=E.toLowerCase()==="get"?"get":"post",ne=typeof A=="string"&&yo.test(A),Te=xe=>{if(S&&S(xe),xe.defaultPrevented)return;xe.preventDefault();let we=xe.nativeEvent.submitter,fe=(we==null?void 0:we.getAttribute("formmethod"))||E,oe=()=>j(we||xe.currentTarget,{fetcherKey:c,method:fe,navigate:r,replace:m,state:p,relative:b,preventScrollReset:T,viewTransition:f,defaultShouldRevalidate:g});R&&r!==!1?M.startTransition(()=>oe()):oe()};return M.createElement("form",{ref:K,method:ae,action:I,onSubmit:u?S:Te,...$,"data-discover":!ne&&o==="render"?"true":void 0})});p0.displayName="Form";function h0(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Rp(o){let c=M.useContext(ji);return et(c,h0(o)),c}function g0(o,{target:c,replace:r,mask:u,state:m,preventScrollReset:p,relative:E,viewTransition:A,defaultShouldRevalidate:S,useTransitions:b}={}){let T=gu(),f=ya(),g=jl(o,{relative:E});return M.useCallback($=>{if(Kb($,c)){$.preventDefault();let K=r!==void 0?r:Xn(f)===Xn(g),R=()=>T(o,{replace:K,mask:u,state:m,preventScrollReset:p,relative:E,viewTransition:A,defaultShouldRevalidate:S});b?M.startTransition(()=>R()):R()}},[f,T,g,r,u,m,c,o,p,E,A,S,b])}var y0=0,b0=()=>`__${String(++y0)}__`;function w0(){let{router:o}=Rp("useSubmit"),{basename:c}=M.useContext(Ft),r=jb(),u=o.fetch,m=o.navigate;return M.useCallback(async(p,E={})=>{let{action:A,method:S,encType:b,formData:T,body:f}=Pb(p,c);if(E.navigate===!1){let g=E.fetcherKey||b0();await u(g,r,E.action||A,{defaultShouldRevalidate:E.defaultShouldRevalidate,preventScrollReset:E.preventScrollReset,formData:T,body:f,formMethod:E.method||S,formEncType:E.encType||b,flushSync:E.flushSync})}else await m(E.action||A,{defaultShouldRevalidate:E.defaultShouldRevalidate,preventScrollReset:E.preventScrollReset,formData:T,body:f,formMethod:E.method||S,formEncType:E.encType||b,replace:E.replace,state:E.state,fromRouteId:r,flushSync:E.flushSync,viewTransition:E.viewTransition})},[u,m,c,r])}function S0(o,{relative:c}={}){let{basename:r}=M.useContext(Ft),u=M.useContext(Oa);et(u,"useFormAction must be used inside a RouteContext");let[m]=u.matches.slice(-1),p={...jl(o||".",{relative:c})},E=ya();if(o==null){p.search=E.search;let S=new URLSearchParams(p.search),b=S.getAll("index");if(b.some(f=>f==="")){S.delete("index"),b.filter(g=>g).forEach(g=>S.append("index",g));let f=S.toString();p.search=f?`?${f}`:""}}(!o||o===".")&&m.route.index&&(p.search=p.search?p.search.replace(/^\?/,"?index&"):"?index"),r!=="/"&&(p.pathname=p.pathname==="/"?r:ha([r,p.pathname]));let A=Xn(p);return vp(A),A}function x0(o,{relative:c}={}){let r=M.useContext(Ap);et(r!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=Rp("useViewTransitionState"),m=jl(o,{relative:c});if(!r.isTransitioning)return!1;let p=Qa(r.currentLocation.pathname,u)||r.currentLocation.pathname,E=Qa(r.nextLocation.pathname,u)||r.nextLocation.pathname;return go(m.pathname,E)!=null||go(m.pathname,p)!=null}const up={home:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link active" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>

    <!-- HERO — full-width photo banner with elegant overlay text -->
    <section class="hero-banner-fullwidth">
      <div class="hero-banner-media">
        <img class="hero-banner-img" src="/assets/images/hero-model-front.webp" alt="Alexis client with voluminous healthy curls in Charlotte">
      </div>
      <div class="hero-banner-overlay"></div>
      <div class="hero-banner-text">
        <span class="hero-banner-eyebrow">Healthy Hair &bull; Timeless Beauty</span>
        <h1 class="hero-banner-headline">Hair by Alexis</h1>
        <p class="hero-banner-sub">Effortless confidence, one appointment at a time.</p>
        <a href="/book" class="hero-fb-cta-pill hero-banner-btn" data-route="book/calendar">
          <span>BOOK YOUR APPOINTMENT</span>
        </a>
      </div>
    </section>

    <!-- MEET ALEXIS — section 2, white full-width, single photo, no card/border/shadow -->
    <section class="section-spacing" id="home-stylist-section" style="background:#ffffff;">
      <div class="container">
        <div class="editorial-split-grid editorial-stylist-grid">
          <div>
            <div class="hero-fb-eyebrow">• Meet Alexis</div>
            <h2 style="font-family: var(--font-serif); font-size: clamp(2.2rem, 3.8vw, 3.2rem); font-weight: 600; line-height: 1.1; color: #1A1310; margin-bottom: 1.8rem;">
              Welcome,<br>
              <span class="editorial-accent-rose">I'm Alexis</span>
            </h2>
            <p class="text-sub" style="margin-bottom: 1.2rem; font-size: 1.05rem;">
              Hair has been my passion for as long as I can remember, and for over 20 years, I've been blessed to turn that passion into a career I truly love.
            </p>
            <p class="text-sub" style="margin-bottom: 1.2rem; font-size: 1.05rem;">
              One of my favorite parts of being a hairstylist is getting to know the women who sit in my chair. I love hearing your stories, learning about your lifestyle, and understanding what makes you feel beautiful. Because to me, doing your hair is about so much more than creating a pretty style — it's about helping you feel confident, comfortable, and beautiful in your own skin.
            </p>
            <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.05rem;">
              I specialize in healthy hair care, precision cuts, curly hair, silk presses, extensions, and customized color. I want your look to feel like you.
            </p>
            <div class="stylist-stat-badges">
              <div style="background: #faf6f3; border: 1px solid rgba(220, 205, 195, 0.6); padding: 0.8rem 1.4rem; border-radius: 18px;">
                <div style="font-weight: 700; font-size: 1.3rem; color: #1A1310; font-family: var(--font-serif);">20+ Years</div>
                <div style="font-size: 0.78rem; color: #855343;">Healthy Hair Care</div>
              </div>
              <div style="background: #faf6f3; border: 1px solid rgba(220, 205, 195, 0.6); padding: 0.8rem 1.4rem; border-radius: 18px;">
                <div style="font-weight: 700; font-size: 1.3rem; color: #1A1310; font-family: var(--font-serif);">200+ Reviews</div>
                <div style="font-size: 0.78rem; color: #855343;">5-Star Rated Charlotte</div>
              </div>
            </div>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
              <a href="/about" class="btn-pill btn-secondary" data-route="about">
                <span>Learn More About Alexis</span>
              </a>
              <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
                <span>LET'S GET YOU BOOKED</span>
                <span class="hero-fb-cta-bubble">↗</span>
              </a>
            </div>
          </div>
          <div id="meet-alexis-photo" style="position: relative;">
            <img src="/assets/images/alexis-standing-full-length.jpg" alt="Alexis, master stylist in Charlotte, NC" style="width: 100%; aspect-ratio: 4/5; object-fit: cover; object-position: top center;">
            <div style="position: absolute; bottom: 16px; left: 16px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); padding: 0.5rem 1rem; border-radius: 999px; font-size: 0.8rem; font-weight: 600; color: #1A1310;">
              Licensed Cosmetologist • Charlotte, NC
            </div>
          </div>
        </div>
      </div>
    </section>


    <!-- BEFORE & AFTER SLIDER — Proven Results -->
    
    <!-- SEE IT IN MOTION — horizontal video reel scroller -->
    <section class="section-spacing section-tone-sand-3" id="home-test-reel-section">
      <div class="container">
        <div style="text-align: center; max-width: 680px; margin: 0 auto 2.5rem;">
          <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.8vw, 3rem); font-weight: 700; line-height: 1.1; color: #1a1310; margin-top: 0.3rem;">
            See It In <span class="editorial-accent-rose">Motion</span>
          </h2>
          <p class="text-sub" style="margin-top: 0.8rem; font-size: 1.05rem;">
            Hover to play. A live look at the real-client transformations straight from my chair — silk presses, curl cuts, color, and the moments that make me love what I do.
          </p>
        </div>
        <div class="video-reel-scroller">
          <div class="video-reel-track">
          <div class="video-reel-card" tabindex="0">
            <video class="video-reel-media"
              src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad6210f989628c77a7dc3a7.mp4"
              poster="https://vibe.filesafe.space/1791816243800870204/attachments/652f1290-f066-4e14-8fd5-1a408e558c70.jpg"
              muted loop playsinline preload="metadata"></video>
            <div class="video-reel-scrim"></div>
            <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
            <div class="video-reel-body">
              <div class="editorial-human-reel-tagline">Signature Silk Press</div>
              <div class="editorial-human-reel-title">Liquid Gloss In Motion</div>
              <div class="editorial-human-reel-caption">"Mirror shine and feather-light bounce — watch the press come to life."</div>
              <a href="/book?service=signature-silk-press" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-silk-press">
                <span>Book This Look ($150)</span>
                <span>→</span>
              </a>
            </div>
          </div>
          <div class="video-reel-card" tabindex="0">
            <video class="video-reel-media"
              src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad6210937e95771882ca76d.mp4"
              poster="https://vibe.filesafe.space/1791816243800870204/attachments/748c053f-5459-4362-870d-a94bcbc98c6c.jpg"
              muted loop playsinline preload="metadata"></video>
            <div class="video-reel-scrim"></div>
            <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
            <div class="video-reel-body">
              <div class="editorial-human-reel-tagline">Signature Curl Cut</div>
              <div class="editorial-human-reel-title">Curls Celebrated, Not Tamed</div>
              <div class="editorial-human-reel-caption">"Sculpted curl-by-curl — the reveal gets me every single time."</div>
              <a href="/book?service=signature-curl-cut" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-curl-cut">
                <span>Book This Look ($250)</span>
                <span>→</span>
              </a>
            </div>
          </div>
          <div class="video-reel-card" tabindex="0">
            <video class="video-reel-media"
              src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad621093b8fa9783e66f936.mp4"
              poster="https://vibe.filesafe.space/1791816243800870204/attachments/98e469f8-eeaa-42dd-ad95-25f3e6704212.jpg"
              muted loop playsinline preload="metadata"></video>
            <div class="video-reel-scrim"></div>
            <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
            <div class="video-reel-body">
              <div class="editorial-human-reel-tagline">Custom Color</div>
              <div class="editorial-human-reel-title">Honey Dimension Glow-Up</div>
              <div class="editorial-human-reel-caption">"Months of brassiness softened into seamless honey-gold dimension."</div>
              <a href="/book?service=full-highlights" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=full-highlights">
                <span>Book This Look ($275)</span>
                <span>→</span>
              </a>
            </div>
          </div>
          <div class="video-reel-card" tabindex="0">
            <video class="video-reel-media"
              src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad6210931abbf1c24f6c92e.mp4"
              poster="https://vibe.filesafe.space/1791816243800870204/attachments/f482e153-873a-40dd-a806-b7acf297f45c.jpg"
              muted loop playsinline preload="metadata"></video>
            <div class="video-reel-scrim"></div>
            <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
            <div class="video-reel-body">
              <div class="editorial-human-reel-tagline">Silk Press Bounce Check</div>
              <div class="editorial-human-reel-title">The Movement Reveal</div>
              <div class="editorial-human-reel-caption">"Wait till you see the movement at the end — pure body and shine."</div>
              <a href="/book?service=signature-silk-press" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-silk-press">
                <span>Book This Look ($150)</span>
                <span>→</span>
              </a>
            </div>
          </div>
          <div class="video-reel-card" tabindex="0">
            <video class="video-reel-media"
              src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad62109436f78fefb98fb2e.mp4"
              poster="https://vibe.filesafe.space/1791816243800870204/attachments/31c541e4-028a-4800-aed9-f6aa6ad2e049.jpg"
              muted loop playsinline preload="metadata"></video>
            <div class="video-reel-scrim"></div>
            <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
            <div class="video-reel-body">
              <div class="editorial-human-reel-tagline">Healthy Hair Ritual</div>
              <div class="editorial-human-reel-title">Deep Conditioning Session</div>
              <div class="editorial-human-reel-caption">"Patience and hydration before any heat ever touches your hair."</div>
              <a href="/book?service=hair-gloss-treatment" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=hair-gloss-treatment">
                <span>Book This Look ($80)</span>
                <span>→</span>
              </a>
            </div>
          </div>
          <div class="video-reel-card" tabindex="0">
            <video class="video-reel-media"
              src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad62109cd7225ed37eb56ac.mp4"
              poster="https://vibe.filesafe.space/1791816243800870204/attachments/cd5b0bd0-4c79-4b5a-9e8b-79d6512e8473.jpg"
              muted loop playsinline preload="metadata"></video>
            <div class="video-reel-scrim"></div>
            <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
            <div class="video-reel-body">
              <div class="editorial-human-reel-tagline">Balayage Transformation</div>
              <div class="editorial-human-reel-title">Soft Sunlit Dimension</div>
              <div class="editorial-human-reel-caption">"Light woven through the ends for a lived-in, natural glow."</div>
              <a href="/book?service=full-highlights" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=full-highlights">
                <span>Book This Look ($275)</span>
                <span>→</span>
              </a>
            </div>
          </div>
          <div class="video-reel-card" tabindex="0">
            <video class="video-reel-media"
              src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad62109cd7225ed37eb56ad.mp4"
              poster="https://vibe.filesafe.space/1791816243800870204/attachments/9fee4da5-b7cc-48ed-bb9c-60045a2f07a4.jpg"
              muted loop playsinline preload="metadata"></video>
            <div class="video-reel-scrim"></div>
            <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
            <div class="video-reel-body">
              <div class="editorial-human-reel-tagline">Precision Cut & Style</div>
              <div class="editorial-human-reel-title">The Finished Look</div>
              <div class="editorial-human-reel-caption">"The smile in the mirror — the part I look forward to most."</div>
              <a href="/book?service=signature-haircut" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-haircut">
                <span>Book This Look ($100)</span>
                <span>→</span>
              </a>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-spacing section-tone-sand-5" id="home-transformations-section">
      <div class="container">
        <div class="section-header" style="text-align: center; margin-bottom: 2.5rem;">
          <h2 class="heading-lg">Transformations That <span class="italic">Speak Volumes</span></h2>
          <p class="text-sub">Drag the interactive slider to see how I created this dimensional balayage color.</p>
        </div>
        <div style="max-width: 920px; margin: 0 auto;">
          <div class="before-after-card">
            <div class="split-slider-container">
              <img src="/assets/images/transformation-magenta-after.jpg" alt="After vibrant magenta balayage waves in Charlotte">
              <div class="split-slider-after">
                <img src="/assets/images/transformation-magenta-before.jpg" alt="Before color transformation in Charlotte">
              </div>
              <div class="slider-divider-line"></div>
              <div class="slider-handle-button">&#x2194;</div>
              <span class="slider-badge badge-before">Before: Natural Brunette</span>
              <span class="slider-badge badge-after">After: Vibrant Magenta Balayage</span>
            </div>
            <div class="before-after-details">
              <div>
                <h3 class="heading-sm" style="font-size: 1.3rem;">Natural Brunette to Vibrant Magenta Balayage</h3>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 4px;">
                  Hand-painted dimensional magenta balayage paired with bouncy ribbon curls and high-gloss shine.
                </p>
                <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 6px; font-weight: 600;">
                  Session time: 3.5 Hours &nbsp;|&nbsp; Service: Single Process Color / Highlights
                </p>
              </div>
              <div class="before-after-actions">
                <a href="/before-and-afters" class="btn-pill btn-secondary" data-route="before-and-afters">
                  <span>More Transformations</span>
                </a>
                <a href="/book?service=single-process-color" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=single-process-color">
                  <span>Book This Look</span>
                  <span class="btn-arrow-circle">&#x2197;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SALON POLICIES SUMMARY — replaces "Your Time to Feel Beautiful" -->
    <section class="section-spacing" id="home-policies-summary" style="background:#ffffff;">
      <div class="container">
        <div class="editorial-split-grid" style="align-items: center;">
          <div>
            <div class="hero-fb-eyebrow">• Salon Policies</div>
            <h2 style="font-family: var(--font-serif); font-size: clamp(2.2rem, 3.8vw, 3.2rem); font-weight: 600; line-height: 1.12; color: #1a1310; margin: 0.4rem 0 1.4rem;">
              Before Your<br>
              <span class="editorial-accent-rose">Appointment</span>
            </h2>
            <p class="text-sub" style="margin-bottom: 1rem; font-size: 1.05rem;">
              To reserve your appointment, a non-refundable deposit is required — most services require $25, while select services require $50. Your deposit is applied toward the total cost of your service.
            </p>
            <p class="text-sub" style="margin-bottom: 1rem; font-size: 1.05rem;">
              If you need to cancel or reschedule, please provide at least 48 hours' notice. Each appointment may be rescheduled one time, and your deposit can transfer to the new date when the required notice is given.
            </p>
            <p class="text-sub" style="margin-bottom: 1rem; font-size: 1.05rem;">
              Please arrive on time — arrivals more than 15 minutes late are considered a no-show. To keep every visit peaceful and personal, I kindly ask that you attend your appointment alone; I'm unable to accommodate additional guests, including children, family, or friends.
            </p>
            <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.05rem;">
              If you have a concern about a completed service, please reach out within 72 hours and I'll be happy to discuss it and offer an appropriate complimentary solution.
            </p>
            <a href="/policies" class="btn-pill btn-secondary" data-route="policies">
              <span>View Full Policies</span>
            </a>
          </div>
          <div>
            <img src="/assets/images/client-rich-espresso-curls.jpg" alt="Healthy hair care at Hair by Alexis in Charlotte" style="width: 100%; border-radius: 24px; aspect-ratio: 4 / 5; object-fit: cover;">
          </div>
        </div>
      </div>
    </section>


    <!-- FAQ -->
    <section class="section-spacing section-tone-sand-3" id="home-faq-section">
      <div class="container">
        <div style="display: flex; justify-content: flex-end; margin-bottom: 2rem;">
          <h2 style="font-family: var(--font-serif); font-size: clamp(2.2rem, 3.8vw, 3.4rem); font-weight: 600; line-height: 1.1; color: #1A1310; text-align: right;">
            A Few Things You May<br>
            <span class="editorial-accent-rose">Be Wondering...</span>
          </h2>
        </div>
        <div class="editorial-faq-list">
          <div class="editorial-faq-item active">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>How do I book an appointment?</span></div>
              <div class="editorial-faq-icon">−</div>
            </div>
            <div class="editorial-faq-body">It's simple, beautiful! Just click the Book Now button, explore my services, and choose the appointment that's right for you.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>Is a deposit required?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">Yes. A non-refundable deposit of $25 or $50, depending on the service, is required to secure your appointment. That amount will be applied toward your service.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>What if I need to reschedule?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">I understand that plans sometimes change. Please give me at least 48 hours' notice. You're welcome to reschedule once and transfer your deposit to the new appointment.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>What if I'm not sure which service to book?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">Don't worry, beautiful. You don't have to figure it out on your own. Reach out before scheduling, and I'll be happy to help you choose the right service for your hair.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>Do you work with curly hair?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">Absolutely! I love working with curls and helping you find a cut that enhances your natural texture, shape, and movement.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>Can I bring my children or a friend?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">I kindly ask that you come alone so we can maintain a peaceful, comfortable salon experience for everyone.</div>
          </div>
        </div>
        <div style="text-align: center; margin-top: 3rem;">
          <a href="/faqs" class="btn-pill btn-secondary" data-route="faqs">
            <span>View All FAQs</span>
          </a>
        </div>
      </div>
    </section>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,about:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle active" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link active" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-about" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">I'm Alexis</h1>
        <p class="text-sub">Hair has been my passion for as long as I can remember — and for over 20 years, I've been blessed to turn that passion into a career I truly love.</p>
      </div>
    </div>

    <!-- STORY -->
    <div class="container section-spacing-sm">
      <div class="editorial-split-grid editorial-stylist-grid">
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div style="position: relative; border-radius: 26px; overflow: hidden; box-shadow: var(--shadow-md);">
            <img src="/assets/images/alexis-salon-suite-look-aside.jpg" alt="Alexis, master stylist — Hair by Alexis, Charlotte NC" style="width: 100%; aspect-ratio: 4/5; object-fit: cover;">
            <div style="position: absolute; bottom: 16px; left: 16px; right: 16px; background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(10px); padding: 0.8rem 1.2rem; border-radius: 14px; font-size: 0.85rem; font-weight: 600; color: #1A1310;">
              “I want your look to feel like you.”
            </div>
          </div>
        </div>
        <div>
          <div class="hero-fb-eyebrow" style="margin-bottom: 1.2rem;">• My Story</div>
          <p class="text-sub" style="margin-bottom: 1.2rem; font-size: 1.08rem;">
            One of my favorite parts of being a hairstylist is getting to know the women who sit in my chair. I love hearing your stories, learning about your lifestyle, and understanding what makes you feel beautiful.
          </p>
          <p class="text-sub" style="margin-bottom: 1.2rem; font-size: 1.08rem;">
            Because to me, doing your hair is about so much more than creating a pretty style. It's about helping you feel confident, comfortable, and beautiful in your own skin.
          </p>
          <p class="text-sub" style="margin-bottom: 1.2rem; font-size: 1.08rem;">
            I specialize in healthy hair care, precision cuts, curly hair, silk presses, extensions, and customized color. Whether you're looking for something soft and natural or you're ready for a complete transformation, I want your look to feel like you.
          </p>
          <p class="text-sub" style="margin-bottom: 1.2rem; font-size: 1.08rem;">
            Throughout my career, I've continued investing in advanced education and specialized training because I believe you deserve a stylist who is just as committed to learning as she is to creating beautiful hair.
          </p>
          <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.08rem;">
            And while I love a gorgeous finished style, the health of your hair will always be my priority. When you sit in my chair, I want you to feel heard, cared for, and confident that your hair is in good hands.
          </p>
          <p style="font-family: var(--font-serif); font-style: italic; font-size: 1.15rem; color: #1A1310; margin-bottom: 2rem;">
            I look forward to getting to know you and creating something beautiful together. With love, Alexis
          </p>
          <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
            <span>LET'S GET YOU BOOKED</span>
            <span class="hero-fb-cta-bubble">↗</span>
          </a>
        </div>
      </div>
    </div>

    <!-- VALUES -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div class="editorial-container-card">
          <div style="text-align: center; max-width: 640px; margin: 0 auto 2.5rem;">
            <div class="handwritten-accent">What I believe ⤹</div>
            <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2.2rem, 3.8vw, 3.2rem); font-weight: 700; line-height: 1.15; color: #1A1310; margin-top: 0.3rem;">
              The Health of Your Hair<br>
              <span class="editorial-accent-rose">Will Always Be My Priority</span>
            </h2>
          </div>
          <div class="editorial-pillars-grid">
            <div class="editorial-pillar-card">
              <img src="/assets/images/client-warm-caramel-curls.jpg" alt="Healthy hair first">
              <div class="editorial-pillar-overlay">
                <div class="editorial-pillar-title">Hair Health First</div>
                <div class="editorial-pillar-desc">I never want the style to be more important than the hair underneath it.</div>
              </div>
            </div>
            <div class="editorial-pillar-card">
              <img src="/assets/images/client-sunlit-curly-glam.jpg" alt="Personalized care">
              <div class="editorial-pillar-overlay">
                <div class="editorial-pillar-title">Personalized Care</div>
                <div class="editorial-pillar-desc">What works for one woman may not be what's best for you — and that's okay.</div>
              </div>
            </div>
            <div class="editorial-pillar-card">
              <img src="/assets/images/client-rich-espresso-curls.jpg" alt="Advanced training">
              <div class="editorial-pillar-overlay">
                <div class="editorial-pillar-title">Advanced Education</div>
                <div class="editorial-pillar-desc">20+ years of training, with continued investment in every texture and technique.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CREDENTIALS -->
    <section class="section-spacing section-tone-sand-1">
      <div class="container">
        <div class="editorial-split-grid editorial-stylist-grid">
          <div>
            <div class="hero-fb-eyebrow" style="margin-bottom: 1rem;">• Training &amp; Credentials</div>
            <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.6vw, 2.8rem); font-weight: 700; line-height: 1.1; color: #1A1310; margin-bottom: 1.8rem;">
              Committed to Learning<br>
              <span class="editorial-accent-rose">As Much as Creating</span>
            </h2>
            <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.05rem;">
              I believe you deserve a stylist who is just as committed to learning as she is to creating beautiful hair. Here's a little of what I bring to every appointment:
            </p>
          </div>
          <div>
            <div class="editorial-benefit-rows">
              <div class="editorial-benefit-row">
                <span class="editorial-benefit-star">✳</span>
                <div>
                  <div class="editorial-benefit-title">Licensed Cosmetologist</div>
                  <div class="editorial-benefit-desc">Licensed professional, proudly serving Charlotte, NC.</div>
                </div>
              </div>
              <div class="editorial-benefit-row">
                <span class="editorial-benefit-star">✳</span>
                <div>
                  <div class="editorial-benefit-title">20+ Years Experience</div>
                  <div class="editorial-benefit-desc">Two decades dedicated to healthy hair care and transformation.</div>
                </div>
              </div>
              <div class="editorial-benefit-row">
                <span class="editorial-benefit-star">✳</span>
                <div>
                  <div class="editorial-benefit-title">Specialized Texture Training</div>
                  <div class="editorial-benefit-desc">Curly hair, silk presses, and natural texture mastery.</div>
                </div>
              </div>
              <div class="editorial-benefit-row">
                <span class="editorial-benefit-star">✳</span>
                <div>
                  <div class="editorial-benefit-title">Advanced Color Education</div>
                  <div class="editorial-benefit-desc">Customized color, highlights, and dimensional balayage.</div>
                </div>
              </div>
              <div class="editorial-benefit-row">
                <span class="editorial-benefit-star">✳</span>
                <div>
                  <div class="editorial-benefit-title">Extensions &amp; Smoothing</div>
                  <div class="editorial-benefit-desc">Sew-ins, K-Tip removal, and Cezanne smoothing treatments.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CLOSING LEAD BANNER — "A Little Something Beautiful Is Waiting for You" -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div class="editorial-lead-banner">
          <div class="editorial-lead-content">
            <div class="hero-fb-eyebrow" style="color: #F4ECE6; justify-content: center;">• A Little Something Beautiful</div>
            <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2.4rem, 4vw, 3.6rem); font-weight: 700; color: white; line-height: 1.1; margin-top: 0.5rem;">
              A Little Something Beautiful<br>
              <span style="font-family: var(--font-serif); font-style: italic; color: #EAD2C6;">Is Waiting for You</span>
            </h2>
            <p style="font-size: 1rem; color: rgba(255,255,255,0.9); max-width: 480px; margin: 1.5rem auto 2rem; line-height: 1.6;">
              Whether you're ready for a completely new look or simply want to refresh the style you already love, I'd be honored to be part of your hair journey. Whenever you're ready, beautiful, my chair is waiting for you.
            </p>
            <div style="text-align: center;">
              <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar" style="background: white; color: #1a1310;">
                <span>BOOK YOUR EXPERIENCE</span>
                <span class="hero-fb-cta-bubble" style="background: #1a1310; color: white;">↗</span>
              </a>
            </div>
            <p style="font-family: var(--font-serif); font-style: italic; color: #EAD2C6; font-size: 1.1rem; text-align: center; margin-top: 1.5rem;">
              With love, Alexis
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,services:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link active" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>

  <main id="view-services-menu" class="page-view service-menu-page">
    <div class="service-menu-hero">
      <div class="container" style="max-width: 920px;">
        <!-- Top Editorial Brand Banner -->
        <div class="service-menu-brand-card">
          <div class="service-menu-brand-header">
            <h1 class="service-menu-salon-name">Hair by Alexis</h1>
            <p class="service-menu-tagline">Healthy Hair • Timeless Beauty • Effortless Confidence</p>
          </div>

          <!-- Highlight Policy Strip: 48-hr cancellation notice -->
          <div class="service-menu-policy-highlight">
            <div class="policy-highlight-icon">⚠️</div>
            <div class="policy-highlight-text">
              <strong>Please Note:</strong> All cancellations or rescheduling require at least <strong>48 hours' notice</strong>.
            </div>
          </div>

          <!-- 3-Column Salon Guidelines & Info (Acuity Banner Style) -->
          <div class="service-menu-salon-info-grid">
            <div class="salon-info-box">
              <div class="salon-info-icon">✳</div>
              <div class="salon-info-title">A Little Time for You</div>
              <div class="salon-info-text">
                Please attend your appointment alone. To maintain a peaceful, relaxing environment, extra guests, children, and pets cannot be accommodated.
              </div>
            </div>

            <div class="salon-info-box">
              <div class="salon-info-icon">✳</div>
              <div class="salon-info-title">Charlotte, NC</div>
              <div class="salon-info-text">
                8324-503 Pineville-Matthews Rd, Suite 104, Charlotte, NC 28226. Located in the private salon suites.
              </div>
            </div>

            <div class="salon-info-box">
              <div class="salon-info-icon">✳</div>
              <div class="salon-info-title">Questions?</div>
              <div class="salon-info-text">
                Not sure what to book? Call or text <strong>(704) 891-3420</strong> or message Alexis before booking.
              </div>
            </div>
          </div>

          <!-- Quick Navigation Anchor Chips -->
          <div class="service-menu-nav-chips">
            <span class="chips-label">Jump to:</span>
            <a href="#cat-haircuts-styling" class="chip-anchor">Haircuts &amp; Styling</a>
            <a href="#cat-color-highlights" class="chip-anchor">Color &amp; Highlights</a>
            <a href="#cat-treatments" class="chip-anchor">Treatments</a>
            <a href="#cat-extensions-removals" class="chip-anchor">Extensions &amp; Removals</a>
          </div>
        </div>

        <!-- Appointment Category List Header -->
        <div class="service-menu-list-header">
          <div style="display: flex; align-items: center; gap: 0.6rem;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #965d4b;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            <h2 style="font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: #1A1310; margin: 0;">Select an Appointment</h2>
          </div>
          <span style="font-size: 0.85rem; color: #645851;">Choose a service to view availability</span>
        </div>

        <!-- THE SERVICE CATEGORIES LIST -->
        <div class="service-menu-categories-container">
          
    <section class="service-menu-category-section" id="cat-haircuts-styling">
      <div class="service-menu-category-header">
        <h2 class="service-menu-category-title">Haircuts & Styling</h2>
        <p class="service-menu-category-subtitle">Precision cuts, custom curly shaping, silk presses and blowouts</p>
      </div>
      <ul class="service-menu-items-list">
        
    <li class="service-menu-card" data-service-id="pixie-cut">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/5db1b947-fc29-4f49-8e96-1aebd779ae88.jpg" alt="Pixie Cut at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Pixie Cut</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="90 min">90 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$75.00">$75.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Pixie short cut.</p>
            <p class="service-menu-desc-full" style="display: none;">Pixie short cut tailored to your facial contours and personal style.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=pixie-cut" class="service-menu-book-btn" data-route="book/calendar" data-param="service=pixie-cut" data-service-id="pixie-cut">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="haircut">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/c162dd20-87cc-4358-b20c-2b4dbc87ea00.jpg" alt="Haircut at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Haircut</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="90 min">90 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$95.00">$95.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Transform your look with a personalized haircut and styling session...</p>
            <p class="service-menu-desc-full" style="display: none;">Transform your look with a personalized haircut and styling session, tailored to enhance your features, complement your hair texture, and achieve the desired aesthetic.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=haircut" class="service-menu-book-btn" data-route="book/calendar" data-param="service=haircut" data-service-id="haircut">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="curl-cut">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/22e5b2ac-d5c6-4180-91d1-d950af410b32.jpg" alt="Curl Cut at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Curl Cut</h3>
                <span class="service-menu-badge">Specialty</span>
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="180 min">180 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$250.00">$250.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Customized cut and style for your head shape and curl pattern...</p>
            <p class="service-menu-desc-full" style="display: none;">This service is a customized cut and style for the guest head shape and curl pattern. GUEST MUST COME IN WITH THEIR HAIR CLEANSED, WITH HAIR FREE OF PRODUCT, DETANGLED, DRY and Down. This is to make sure curls are in its most natural state and not altered by product or indentations made by hair ties. After the cut, guest will have their hair cleansed and styled.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            <div class="service-menu-note"><strong>Note:</strong> IMPORTANT: Arrive with cleansed, product-free, detangled, completely dry hair worn down in its natural pattern.</div>
            
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=curl-cut" class="service-menu-book-btn" data-route="book/calendar" data-param="service=curl-cut" data-service-id="curl-cut">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="blowdry">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/8448fe06-1914-4961-a9de-70e2346a23c4.jpg" alt="Blowdry at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Blowdry</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="60 min">60 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$50.00">$50.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Wash and blowdry.</p>
            <p class="service-menu-desc-full" style="display: none;">Professional wash and signature blowdry style for everyday polish and bouncy volume.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=blowdry" class="service-menu-book-btn" data-route="book/calendar" data-param="service=blowdry" data-service-id="blowdry">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="silk-press">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/d744de46-34f8-45bf-92d4-2a638231fb7b.png" alt="Silk Press at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Silk Press</h3>
                <span class="service-menu-badge">Signature</span>
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="120 min">120 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$125.00">$125.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Non-chemical straightening service for textured, curly, or coily hair...</p>
            <p class="service-menu-desc-full" style="display: none;">Silk press is a non-chemical hair straightening service for textured, curly, or coily hair that results in a sleek, smooth, and glossy finish without permanently altering the natural curl pattern. Clarifying, deep conditioning, blowdry and flat iron.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=silk-press" class="service-menu-book-btn" data-route="book/calendar" data-param="service=silk-press" data-service-id="silk-press">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  
      </ul>
    </section>
  

    <section class="service-menu-category-section" id="cat-color-highlights">
      <div class="service-menu-category-header">
        <h2 class="service-menu-category-title">Color & Highlights</h2>
        <p class="service-menu-category-subtitle">Custom blonding, face frame foils, dimensional color and gloss refreshes</p>
      </div>
      <ul class="service-menu-items-list">
        
    <li class="service-menu-card" data-service-id="single-process-color">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/87b1e043-b695-494e-a4e9-3e2a6489619b.jpg" alt="Single Process Color at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Single Process Color</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="100 min">100 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$150.00">$150.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Application of color from root to end...</p>
            <p class="service-menu-desc-full" style="display: none;">This service is for an application of color from root to end. $10 dollars is added for guest with hair past the shoulders.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            <div class="service-menu-note"><strong>Note:</strong> $10 added for hair past the shoulders.</div>
            
      <div class="service-menu-addon-row">
        <button
          type="button"
          class="service-menu-haircut-toggle"
          data-service-id="single-process-color"
          data-addon-price="50"
          aria-pressed="false"
        >
          <span class="addon-toggle-icon">+</span>
          <span class="addon-toggle-label">Add a Haircut — $50</span>
        </button>
      </div>
    
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=single-process-color" class="service-menu-book-btn" data-route="book/calendar" data-param="service=single-process-color" data-service-id="single-process-color">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="hair-gloss-treatment">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/72c74cb9-2b1b-4202-9a8b-493883956829.jpg" alt="Hair Gloss Treatment at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Hair Gloss Treatment</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="30–45 minutes">30–45 minutes</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$80.00">$80.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Add shine and vibrancy to your hair with a gloss treatment that enhances color...</p>
            <p class="service-menu-desc-full" style="display: none;">Add shine and vibrancy to your hair with a gloss treatment that enhances color, seals cuticles, and revitalizes dull and lackluster hair for a glossy finish.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
      <div class="service-menu-addon-row">
        <button
          type="button"
          class="service-menu-haircut-toggle"
          data-service-id="hair-gloss-treatment"
          data-addon-price="50"
          aria-pressed="false"
        >
          <span class="addon-toggle-icon">+</span>
          <span class="addon-toggle-label">Add a Haircut — $50</span>
        </button>
      </div>
    
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=hair-gloss-treatment" class="service-menu-book-btn" data-route="book/calendar" data-param="service=hair-gloss-treatment" data-service-id="hair-gloss-treatment">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="face-frame-foil">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/b18011ed-de4e-4140-813e-b9a9a30ee219.jpg" alt="Face Frame Foil at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Face Frame Foil</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="90 min">90 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$150.00">$150.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">For the guest who will just like to be brighter around the face...</p>
            <p class="service-menu-desc-full" style="display: none;">For the guest who will just like to be brighter around the face. 12 foils or less. Blowdry and style included.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
      <div class="service-menu-addon-row">
        <button
          type="button"
          class="service-menu-haircut-toggle"
          data-service-id="face-frame-foil"
          data-addon-price="50"
          aria-pressed="false"
        >
          <span class="addon-toggle-icon">+</span>
          <span class="addon-toggle-label">Add a Haircut — $50</span>
        </button>
      </div>
    
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=face-frame-foil" class="service-menu-book-btn" data-route="book/calendar" data-param="service=face-frame-foil" data-service-id="face-frame-foil">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="half-head-highlights">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/b5f4df12-08a9-47bb-bf54-2a5828a167e2.jpg" alt="Half Head Highlights at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Half Head Highlights</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="150 min">150 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$200.00">$200.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Enhance your natural beauty with subtle highlights that add dimension and depth...</p>
            <p class="service-menu-desc-full" style="display: none;">Enhance your natural beauty with subtle, highlights that add dimension and depth to your hair!</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
      <div class="service-menu-addon-row">
        <button
          type="button"
          class="service-menu-haircut-toggle"
          data-service-id="half-head-highlights"
          data-addon-price="50"
          aria-pressed="false"
        >
          <span class="addon-toggle-icon">+</span>
          <span class="addon-toggle-label">Add a Haircut — $50</span>
        </button>
      </div>
    
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=half-head-highlights" class="service-menu-book-btn" data-route="book/calendar" data-param="service=half-head-highlights" data-service-id="half-head-highlights">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="full-highlight">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/52b7dfe2-bcc3-404d-9c45-91e0f52d5106.jpg" alt="Full Highlight at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Full Highlight</h3>
                <span class="service-menu-badge">Most Popular</span>
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="3 hours and up">3 hours and up</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$275.00">$275.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Full head highlight. Toner and basic blowdry included...</p>
            <p class="service-menu-desc-full" style="display: none;">This service is a full head highlight. Toner and Basic Blow dry is included in this service.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
      <div class="service-menu-addon-row">
        <button
          type="button"
          class="service-menu-haircut-toggle"
          data-service-id="full-highlight"
          data-addon-price="50"
          aria-pressed="false"
        >
          <span class="addon-toggle-icon">+</span>
          <span class="addon-toggle-label">Add a Haircut — $50</span>
        </button>
      </div>
    
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=full-highlight" class="service-menu-book-btn" data-route="book/calendar" data-param="service=full-highlight" data-service-id="full-highlight">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  
      </ul>
    </section>
  

    <section class="service-menu-category-section" id="cat-treatments">
      <div class="service-menu-category-header">
        <h2 class="service-menu-category-title">Treatments</h2>
        <p class="service-menu-category-subtitle">Deep hydration and professional formaldehyde-free smoothing</p>
      </div>
      <ul class="service-menu-items-list">
        
    <li class="service-menu-card" data-service-id="moisturizing-treatment">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-placeholder"><span>✂</span></div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Moisturizing Treatment</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="20 min">20 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$30.00">$30.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Deep hydrating treatment to replenish moisture and restore soft elasticity.</p>
            <p class="service-menu-desc-full" style="display: none;">Deep hydrating treatment designed to replenish thirsty strands, restore essential moisture, and leave hair soft, supple, and revitalized.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=moisturizing-treatment" class="service-menu-book-btn" data-route="book/calendar" data-param="service=moisturizing-treatment" data-service-id="moisturizing-treatment">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="cezanne-smoothing">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/4c89f16e-f675-4502-b503-8929ac28ba8a.jpg" alt="Cezanne Smoothing Treatment at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Cezanne Smoothing Treatment</h3>
                <span class="service-menu-badge">Frizz-Free</span>
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="3 hours and up">3 hours and up</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$300.00">$300.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Formaldehyde-free treatment to eliminate frizz, strengthen hair and soften curls...</p>
            <p class="service-menu-desc-full" style="display: none;">Formaldehyde free. For the guest who wants to eliminate frizz, make hair stronger and soften curl (does not make hair completely straight).</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
      <div class="service-menu-addon-row">
        <button
          type="button"
          class="service-menu-haircut-toggle"
          data-service-id="cezanne-smoothing"
          data-addon-price="50"
          aria-pressed="false"
        >
          <span class="addon-toggle-icon">+</span>
          <span class="addon-toggle-label">Add a Haircut — $50</span>
        </button>
      </div>
    
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=cezanne-smoothing" class="service-menu-book-btn" data-route="book/calendar" data-param="service=cezanne-smoothing" data-service-id="cezanne-smoothing">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  
      </ul>
    </section>
  

    <section class="service-menu-category-section" id="cat-extensions-removals">
      <div class="service-menu-category-header">
        <h2 class="service-menu-category-title">Extensions & Removals</h2>
        <p class="service-menu-category-subtitle">Gentle, safe removal methods that protect your natural hair</p>
      </div>
      <ul class="service-menu-items-list">
        
    <li class="service-menu-card" data-service-id="ktip-removal">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-wrap">
        <img src="https://vibe.filesafe.space/1791816243800870204/assets/f1490126-4b34-4fdd-8d14-338cefa26282.jpg" alt="Ktip Removal at Hair by Alexis in Charlotte, NC" class="service-menu-thumb" loading="lazy">
      </div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Ktip Removal</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="180 min">180 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$250.00">$250.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Removal of keratin bonds extensions. Wash, deep conditioning and drying...</p>
            <p class="service-menu-desc-full" style="display: none;">KTIP removal. Removal of keratin bonds extensions. Wash, deep conditioning and drying.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=ktip-removal" class="service-menu-book-btn" data-route="book/calendar" data-param="service=ktip-removal" data-service-id="ktip-removal">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  

    <li class="service-menu-card" data-service-id="sew-in-removal">
      <div class="service-menu-card-inner">
        <div class="service-menu-thumb-placeholder"><span>✂</span></div>
        <div class="service-menu-card-content">
          <div class="service-menu-card-header">
            <div>
              <div class="service-menu-name-row">
                <h3 class="service-menu-title">Sew In Removal</h3>
                
              </div>
              <p class="service-menu-meta">
                <span class="service-menu-duration-text" data-base-duration="40 min">40 min</span>
                <span class="service-menu-meta-bullet">•</span>
                <span class="service-menu-price-text" data-base-price="$55.00">$55.00</span>
              </p>
            </div>
          </div>

          <div class="service-menu-desc-wrap">
            <p class="service-menu-desc-short">Seamless and stress-free removal process for sew-in hair extensions...</p>
            <p class="service-menu-desc-full" style="display: none;">Experience a seamless and stress-free removal process for your sew-in hair extensions, ensuring the health and integrity of your natural hair.</p>
            <button type="button" class="service-menu-toggle-desc" aria-expanded="false">
              <span>Show All</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>
            </button>
            
            
          </div>
        </div>
        <div class="service-menu-card-action">
          <a href="/book?service=sew-in-removal" class="service-menu-book-btn" data-route="book/calendar" data-param="service=sew-in-removal" data-service-id="sew-in-removal">
            <span>Book</span>
          </a>
        </div>
      </div>
    </li>
  
      </ul>
    </section>
  
        </div>

        <!-- Bottom Assistance Card -->
        <div class="service-menu-bottom-card">
          <div style="font-family: var(--font-serif); font-size: 2rem; margin-bottom: 0.5rem; color: var(--accent-rose);">✳</div>
          <h3 style="font-family: var(--font-serif); font-size: 1.3rem; font-weight: 700; color: #1A1310; margin-bottom: 0.4rem;">
            Not Sure Which Service to Choose?
          </h3>
          <p style="font-size: 0.92rem; color: #645851; max-width: 520px; margin: 0 auto 1.4rem; line-height: 1.55;">
            Don't worry, beautiful. You don't have to figure it all out on your own. Reach out to Alexis and let's talk about your hair goals before booking.
          </p>
          <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
            <a href="/contact" class="btn-pill btn-secondary" data-route="contact">
              <span>Ask Alexis a Question</span>
            </a>
            <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
              <span>Open Booking Wizard</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </main>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,pricing:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link active" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-services" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">Let's Find the Perfect Look for You</h1>
        <p class="text-sub">Your hair is as unique as you are, and I believe your style should reflect that. Whether you're maintaining a look you already love or trying something completely new, I'll take the time to understand your vision and help you achieve a result that complements your beauty and lifestyle.</p>
        <div style="margin-top: 1.5rem; display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
          <a href="/services" class="hero-fb-cta-pill" data-route="services">
            <span>Open Appointment Menu</span>
            <span class="hero-fb-cta-bubble">↗</span>
          </a>
          <a href="/book" class="btn-pill btn-secondary" data-route="book/calendar">
            <span>Book Your Appointment</span>
          </a>
        </div>
      </div>
    </div>

    <!-- SERVICES GRID -->
    <div class="container section-spacing-sm">
      <div class="services-grid">
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/client-blunt-french-bob-profile.jpg" alt="Signature Haircut">
              <span class="service-card-badge">$100</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Signature Haircut</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                60 minutes &nbsp;•&nbsp; $25 deposit
              </div>
              <p class="service-card-desc">A beautiful haircut should feel like it was made just for you. I'll create a personalized cut that complements your features, texture, and lifestyle, leaving you with a fresh look you'll love.</p>
              
              <div class="service-card-footer">
                <a href="/book?service=signature-haircut" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=signature-haircut">
                  <span>BOOK YOUR HAIRCUT</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/client-golden-curly-crown.jpg" alt="Signature Curl Cut">
              <span class="service-card-badge">$250</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Signature Curl Cut</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                180 minutes &nbsp;•&nbsp; $25 deposit
              </div>
              <p class="service-card-desc">Your curls are beautiful, and they deserve a cut that's as unique as you are. Every curl has its own personality, and my goal is to help yours look and feel their absolute best — with more definition, beautiful shape, added movement, or a fresh new look.</p>
              <div style="margin-bottom: 1.2rem; padding: 0.8rem 1rem; background: var(--bg-sand); border-radius: 10px; font-size: 0.82rem; color: #5F4F48; line-height: 1.5;"><strong style="color: #965d4b;">Important Preparation:</strong> Please arrive with your hair clean, completely dry, detangled, worn down, and free of products, ponytails, or hair-tie indentations. This allows me to see your curls in their most natural state. Cleansing and styling are included after the cut.</div>
              <div class="service-card-footer">
                <a href="/book?service=signature-curl-cut" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=signature-curl-cut">
                  <span>BOOK YOUR CURLY CUT</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/client-warm-honey-dimensional-layers.jpg" alt="Single Process Color">
              <span class="service-card-badge">$150</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Single Process Color</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                90 minutes &nbsp;•&nbsp; $25 deposit
              </div>
              <p class="service-card-desc">Sometimes a fresh color is all you need to feel renewed. Whether you're refreshing your current shade or looking for a beautiful, even color from roots to ends, I'll help you achieve a look that feels polished and uniquely yours.</p>
              <div style="margin-bottom: 1.2rem; padding: 0.8rem 1rem; background: var(--bg-sand); border-radius: 10px; font-size: 0.82rem; color: #5F4F48; line-height: 1.5;"><strong style="color: #965d4b;">Note:</strong> Additional $10 for hair past the shoulders.</div>
              <div class="service-card-footer">
                <a href="/book?service=single-process-color" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=single-process-color">
                  <span>BOOK YOUR COLOR</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/client-ash-balayage-waves.jpg" alt="Hair Gloss Treatment">
              <span class="service-card-badge">$80</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Hair Gloss Treatment</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                75 minutes &nbsp;•&nbsp; $25 deposit
              </div>
              <p class="service-card-desc">If your hair needs a little extra shine and vibrancy, this treatment may be just what you're looking for. I love how a beautiful gloss can refresh the appearance of your color and leave your hair looking radiant and beautifully polished.</p>
              
              <div class="service-card-footer">
                <a href="/book?service=hair-gloss-treatment" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=hair-gloss-treatment">
                  <span>BOOK YOUR GLOSS TREATMENT</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/client-sunlit-moneypiece.jpg" alt="Full Highlights">
              <span class="service-card-badge">$275</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Full Highlights</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                150 minutes &nbsp;•&nbsp; $25 deposit
              </div>
              <p class="service-card-desc">Ready to brighten things up? I'll create beautiful highlights that add light, dimension, and movement throughout your hair. This service includes toner and a basic blow-dry for a beautifully refreshed finish.</p>
              
              <div class="service-card-footer">
                <a href="/book?service=full-highlights" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=full-highlights">
                  <span>BOOK YOUR HIGHLIGHTS</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/knotless-braids.jpg" alt="Traditional Sew-In">
              <span class="service-card-badge">$250</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Traditional Sew-In</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                180 minutes &nbsp;•&nbsp; $25 deposit
              </div>
              <p class="service-card-desc">Looking for added length, fullness, or a fresh new style? I'll create a beautiful traditional sew-in with leave-out for a natural-looking finish. Your service includes a wash, treatment, and braid-down.</p>
              
              <div class="service-card-footer">
                <a href="/book?service=traditional-sew-in" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=traditional-sew-in">
                  <span>BOOK YOUR SEW-IN</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/after-silkpress.jpg" alt="Signature Silk Press">
              <span class="service-card-badge">$150</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Signature Silk Press</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                90 minutes &nbsp;•&nbsp; $25 deposit
              </div>
              <p class="service-card-desc">There's something so beautiful about soft, silky hair with effortless movement. I'll gently transform your natural texture into a sleek, polished style without chemically changing your curl pattern. Your experience includes clarifying, deep conditioning, blow-drying, and flat ironing. Ready for a little extra shine? I'd love to create your next beautiful look.</p>
              
              <div class="service-card-footer">
                <a href="/book?service=signature-silk-press" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=signature-silk-press">
                  <span>BOOK YOUR SILK PRESS</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/client-glossy-press-glam.jpg" alt="Cezanne Smoothing Treatment">
              <span class="service-card-badge">$300</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Cezanne Smoothing Treatment</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                Confirm at booking &nbsp;•&nbsp; $50 deposit
              </div>
              <p class="service-card-desc">Dreaming of smoother, more manageable hair? This professional smoothing treatment is designed to help reduce frizz and create a softer, sleeker finish, making everyday styling feel a little easier.</p>
              
              <div class="service-card-footer">
                <a href="/book?service=cezanne-smoothing" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=cezanne-smoothing">
                  <span>BOOK YOUR SMOOTHING TREATMENT</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/client-silky-finishing-touch.jpg" alt="K-Tip Extension Removal">
              <span class="service-card-badge">$250</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">K-Tip Extension Removal</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                185 minutes &nbsp;•&nbsp; $50 deposit
              </div>
              <p class="service-card-desc">When it's time to remove your extensions, I want your natural hair to receive the same attention and care. This service includes removal of keratin-bond extensions, followed by cleansing, deep conditioning, and drying.</p>
              
              <div class="service-card-footer">
                <a href="/book?service=k-tip-removal" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=k-tip-removal">
                  <span>BOOK EXTENSION REMOVAL</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div class="service-card">
            <div class="service-card-image">
              <img src="/assets/images/client-rich-plum-magenta-balayage.jpg" alt="Partial Highlights">
              <span class="service-card-badge">Confirm at booking</span>
            </div>
            <div class="service-card-body">
              <div class="service-card-icon"></div>
              <h3 class="service-card-title">Partial Highlights</h3>
              <div style="font-size: 0.8rem; font-weight: 600; color: var(--accent-rose-dark); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.8rem;">
                Confirm at booking &nbsp;•&nbsp; $25 deposit
              </div>
              <p class="service-card-desc">Sometimes a little brightness makes all the difference. I'll add thoughtfully placed highlights to create beautiful dimension, depth, and a soft, refreshed look that complements your natural beauty.</p>
              
              <div class="service-card-footer">
                <a href="/book?service=partial-highlights" class="hero-fb-cta-pill" data-route="book/calendar" data-param="service=partial-highlights">
                  <span>BOOK PARTIAL HIGHLIGHTS</span>
                  <span class="hero-fb-cta-bubble">↗</span>
                </a>
              </div>
            </div>
          </div>
      </div>
    </div>

    <!-- NOT SURE WHAT TO BOOK -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div class="editorial-container-card" style="text-align: center; max-width: 760px; margin: 0 auto;">
          <div class="handwritten-accent" style="margin-bottom: 0.8rem;">Not sure? ⤹</div>
          <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.6vw, 2.8rem); font-weight: 700; color: #1A1310; margin-bottom: 1rem;">
            Not Sure What to Book?
          </h2>
          <p class="text-sub" style="max-width: 560px; margin: 0 auto 2rem; font-size: 1.05rem;">
            Don't worry, beautiful. You don't have to figure it all out on your own. If you're unsure which service is right for your hair, I'm happy to help guide you in the right direction.
          </p>
          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <a href="/contact" class="btn-pill btn-secondary" data-route="contact">
              <span>GET IN TOUCH</span>
            </a>
            <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
              <span>EXPLORE &amp; BOOK</span>
              <span class="hero-fb-cta-bubble">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- THE EXPERIENCE -->
    <section class="section-spacing section-tone-sand-1">
      <div class="container">
        <div class="editorial-split-grid editorial-craft-grid">
          <div>
            <img src="/assets/images/alexis-client-silk-waves.jpg" alt="The Hair by Alexis experience" style="width: 100%; border-radius: 26px; box-shadow: var(--shadow-md); object-fit: cover; aspect-ratio: 4/5;">
          </div>
          <div>
            <div class="hero-fb-eyebrow">• Your Time to Feel Beautiful</div>
            <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.6vw, 2.8rem); font-weight: 700; line-height: 1.1; color: #1A1310; margin-bottom: 1.5rem;">
              Your Time to<br>
              <span class="editorial-accent-rose">Feel Beautiful</span>
            </h2>
            <p class="text-sub" style="margin-bottom: 1rem; font-size: 1.05rem;">
              I know how busy life can get. Between work, family, and everything else on your plate, it's easy to put yourself last. That's why I want your appointment to feel like a little moment that's just for you.
            </p>
            <p class="text-sub" style="margin-bottom: 1rem; font-size: 1.05rem;">
              When you sit in my chair, I want you to feel comfortable enough to relax, share your ideas, ask questions, and simply enjoy being taken care of. I'll take the time to listen to what you want, understand your hair, and create a look that feels right for you.
            </p>
            <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.05rem;">
              And when we're finished, I want you to look in the mirror and smile — not just because your hair looks beautiful, but because you feel beautiful, too. You deserve that feeling, beautiful.
            </p>
            <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
              <span>RESERVE YOUR TIME WITH ME</span>
              <span class="hero-fb-cta-bubble">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- HEALTHY HAIR PHILOSOPHY -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div class="editorial-container-card">
          <div style="text-align: center; max-width: 640px; margin: 0 auto 2.5rem;">
            <div class="handwritten-accent">With care ⤹</div>
            <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.6vw, 2.8rem); font-weight: 700; line-height: 1.15; color: #1A1310; margin-top: 0.3rem;">
              Healthy Hair Will Always Be<br>
              <span class="editorial-accent-rose">Beautiful Hair</span>
            </h2>
            <p class="text-sub" style="margin-top: 1rem; font-size: 1.05rem;">
              I love creating beautiful styles, but I never want the style to be more important than the hair underneath it. We'll talk about your hair goals, your concerns, and the styles you love — and I'll use my experience and training to help you make choices that support both your desired look and the health of your hair.
            </p>
          </div>
          <div style="text-align: center;">
            <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
              <span>BEGIN YOUR HEALTHY HAIR JOURNEY</span>
              <span class="hero-fb-cta-bubble">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,portfolio:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link active" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-portfolio" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">A Gallery of <span class="italic">Beautiful Hair</span></h1>
        <p class="text-sub">One of the things I love most about my work is that no two women are exactly alike. Every client brings her own personality, style, and vision into my chair.</p>
      </div>
    </div>

    <!-- GALLERY INTRO -->
    <div class="container section-spacing-sm" style="max-width: 820px; text-align: center;">
      <p class="text-sub" style="font-size: 1.1rem; line-height: 1.7; margin-bottom: 1rem;">
        Some of my favorite transformations are the simplest ones. A fresh cut, a little movement, a beautiful color, or a style that brings someone's confidence back to life.
      </p>
      <p class="text-sub" style="font-size: 1.1rem; line-height: 1.7; margin-bottom: 2.5rem;">
        Take a look at some of the beautiful hair I've had the pleasure of creating. And who knows? You might just find the inspiration for your next look. I'd love for your hair to be part of this beautiful collection.
      </p>
    </div>

    <!-- FILTER + GRID -->
    <div class="container" style="padding-bottom: 4rem;">
      <div class="filter-tabs">
        <button class="filter-tab active" data-filter="all">All</button>
        <button class="filter-tab" data-filter="Silk Press">Silk Press</button>
        <button class="filter-tab" data-filter="Color">Color</button>
        <button class="filter-tab" data-filter="Cuts">Cuts</button>
        <button class="filter-tab" data-filter="Natural Hair">Natural Hair</button>
        <button class="filter-tab" data-filter="Braids">Braids</button>
        <button class="filter-tab" data-filter="Special Occasion">Special Occasion</button>
      </div>
      <div class="portfolio-grid" id="portfolio-grid">
          <div class="portfolio-item" data-category="Cuts" data-img="assets/images/alexis-salon-suite-look-aside.jpg" data-title="Signature Textured Pixie Crop" data-tag="Cuts">
            <img src="/assets/images/alexis-salon-suite-look-aside.jpg" alt="Signature Textured Pixie Crop" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Signature Textured Pixie Crop</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Precision Cut</span><span class="portfolio-tag">Pixie Styling</span><span class="portfolio-tag">Charlotte NC</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Cuts" data-img="assets/images/alexis-salon-suite-three-quarter.jpg" data-title="Editorial Pixie & Dimensional Texture" data-tag="Cuts">
            <img src="/assets/images/alexis-salon-suite-three-quarter.jpg" alt="Editorial Pixie & Dimensional Texture" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Editorial Pixie & Dimensional Texture</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Pixie Cut</span><span class="portfolio-tag">Texture & Shape</span><span class="portfolio-tag">Healthy Finish</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Cuts" data-img="assets/images/alexis-salon-suite-downcast.jpg" data-title="Sculpted Salon Suite Silhouette" data-tag="Cuts">
            <img src="/assets/images/alexis-salon-suite-downcast.jpg" alt="Sculpted Salon Suite Silhouette" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Sculpted Salon Suite Silhouette</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Sculpted Cut</span><span class="portfolio-tag">Salon Suite</span><span class="portfolio-tag">Editorial Styling</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Cuts" data-img="assets/images/client-golden-curly-crown.jpg" data-title="Signature Curly Cut & Golden Ringlets" data-tag="Cuts">
            <img src="/assets/images/client-golden-curly-crown.jpg" alt="Signature Curly Cut & Golden Ringlets" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Signature Curly Cut & Golden Ringlets</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Signature Curl Cut</span><span class="portfolio-tag">Natural Texture</span><span class="portfolio-tag">Charlotte NC</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Color" data-img="assets/images/client-rich-plum-magenta-balayage.jpg" data-title="Vibrant Plum & Magenta Balayage Waves" data-tag="Color">
            <img src="/assets/images/client-rich-plum-magenta-balayage.jpg" alt="Vibrant Plum & Magenta Balayage Waves" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Vibrant Plum & Magenta Balayage Waves</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Creative Color</span><span class="portfolio-tag">Dimensional Balayage</span><span class="portfolio-tag">High Gloss</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Color" data-img="assets/images/client-warm-honey-dimensional-layers.jpg" data-title="Warm Caramel & Honey Dimensional Layers" data-tag="Color">
            <img src="/assets/images/client-warm-honey-dimensional-layers.jpg" alt="Warm Caramel & Honey Dimensional Layers" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Warm Caramel & Honey Dimensional Layers</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Custom Color</span><span class="portfolio-tag">Face-Framing Layers</span><span class="portfolio-tag">Healthy Hair</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Color" data-img="assets/images/client-ash-balayage-waves.jpg" data-title="Lustrous Ash Balayage & Beach Waves" data-tag="Color">
            <img src="/assets/images/client-ash-balayage-waves.jpg" alt="Lustrous Ash Balayage & Beach Waves" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Lustrous Ash Balayage & Beach Waves</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Balayage</span><span class="portfolio-tag">Toned Blonde</span><span class="portfolio-tag">Soft Movement</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Special Occasion" data-img="assets/images/client-long-blonde-ribbon-curls.jpg" data-title="Golden Ribbon Curls on Sunlit Blonde" data-tag="Special Occasion">
            <img src="/assets/images/client-long-blonde-ribbon-curls.jpg" alt="Golden Ribbon Curls on Sunlit Blonde" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Golden Ribbon Curls on Sunlit Blonde</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Event Styling</span><span class="portfolio-tag">Long Curls</span><span class="portfolio-tag">Hydrated Finish</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Special Occasion" data-img="assets/images/client-hollywood-retro-glam.jpg" data-title="Vintage Hollywood Glam Waves" data-tag="Special Occasion">
            <img src="/assets/images/client-hollywood-retro-glam.jpg" alt="Vintage Hollywood Glam Waves" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Vintage Hollywood Glam Waves</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Hollywood Waves</span><span class="portfolio-tag">Red Carpet Glam</span><span class="portfolio-tag">Event Hair</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Silk Press" data-img="assets/images/client-black-silkpress.jpg" data-title="Weightless Silk Press & High-Gloss Finish" data-tag="Silk Press">
            <img src="/assets/images/client-black-silkpress.jpg" alt="Weightless Silk Press & High-Gloss Finish" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Weightless Silk Press & High-Gloss Finish</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Signature Silk Press</span><span class="portfolio-tag">Mirror Shine</span><span class="portfolio-tag">Zero Heat Damage</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Color" data-img="assets/images/client-golden-moneypiece-lob.jpg" data-title="Golden Honey Lob & Money Piece Dimension" data-tag="Color">
            <img src="/assets/images/client-golden-moneypiece-lob.jpg" alt="Golden Honey Lob & Money Piece Dimension" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Golden Honey Lob & Money Piece Dimension</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Money Piece</span><span class="portfolio-tag">Textured Lob</span><span class="portfolio-tag">Seamless Blend</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Natural Hair" data-img="assets/images/client-sunlit-curly-glam.jpg" data-title="Sunlit Hydrated Curls & Shape Definition" data-tag="Natural Hair">
            <img src="/assets/images/client-sunlit-curly-glam.jpg" alt="Sunlit Hydrated Curls & Shape Definition" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Sunlit Hydrated Curls & Shape Definition</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Curl Definition</span><span class="portfolio-tag">Hydration Routine</span><span class="portfolio-tag">Healthy Curls</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Cuts" data-img="assets/images/client-side-caramel-lob.jpg" data-title="Warm Caramel Textured Bob" data-tag="Cuts">
            <img src="/assets/images/client-side-caramel-lob.jpg" alt="Warm Caramel Textured Bob" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Warm Caramel Textured Bob</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Precision Bob</span><span class="portfolio-tag">Caramel Tones</span><span class="portfolio-tag">Effortless Movement</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Natural Hair" data-img="assets/images/client-rich-espresso-curls.jpg" data-title="Deep Espresso Voluminous Ringlets" data-tag="Natural Hair">
            <img src="/assets/images/client-rich-espresso-curls.jpg" alt="Deep Espresso Voluminous Ringlets" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Deep Espresso Voluminous Ringlets</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Type 3/4 Curls</span><span class="portfolio-tag">Bouncy Shape</span><span class="portfolio-tag">Moisture Retention</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Silk Press" data-img="assets/images/client-glossy-press-glam.jpg" data-title="Glossy Silk Press & Soft Movement" data-tag="Silk Press">
            <img src="/assets/images/client-glossy-press-glam.jpg" alt="Glossy Silk Press & Soft Movement" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Glossy Silk Press & Soft Movement</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Silk Press</span><span class="portfolio-tag">Mirror Shine</span><span class="portfolio-tag">Charlotte Stylist</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Natural Hair" data-img="assets/images/client-warm-caramel-curls.jpg" data-title="Radiant Caramel Coils & Volume" data-tag="Natural Hair">
            <img src="/assets/images/client-warm-caramel-curls.jpg" alt="Radiant Caramel Coils & Volume" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Radiant Caramel Coils & Volume</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Curly Cut</span><span class="portfolio-tag">Natural Haircare</span><span class="portfolio-tag">Full Volume</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Cuts" data-img="assets/images/client-honey-dimension.jpg" data-title="Honey Blonde Layered Movement" data-tag="Cuts">
            <img src="/assets/images/client-honey-dimension.jpg" alt="Honey Blonde Layered Movement" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Honey Blonde Layered Movement</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Layered Cut</span><span class="portfolio-tag">Honey Blonde</span><span class="portfolio-tag">Healthy Shine</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Color" data-img="assets/images/client-rich-copper-balayage.jpg" data-title="Rich Copper Balayage & Luminous Shine" data-tag="Color">
            <img src="/assets/images/client-rich-copper-balayage.jpg" alt="Rich Copper Balayage & Luminous Shine" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Rich Copper Balayage & Luminous Shine</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Balayage</span><span class="portfolio-tag">Copper Tones</span><span class="portfolio-tag">Dimensional Color</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Natural Hair" data-img="assets/images/client-voluminous-curls.jpg" data-title="Defined Spiral Crown & Healthy Bounce" data-tag="Natural Hair">
            <img src="/assets/images/client-voluminous-curls.jpg" alt="Defined Spiral Crown & Healthy Bounce" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Defined Spiral Crown & Healthy Bounce</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Botanical Hydration</span><span class="portfolio-tag">Spiral Definition</span><span class="portfolio-tag">Curl Love</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Braids" data-img="assets/images/knotless-braids.jpg" data-title="Medium Knotless Box Braids with Golden Accents" data-tag="Braids">
            <img src="/assets/images/knotless-braids.jpg" alt="Medium Knotless Box Braids with Golden Accents" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Medium Knotless Box Braids with Golden Accents</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Knotless Braids</span><span class="portfolio-tag">Protective Style</span><span class="portfolio-tag">Clean Edges</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Special Occasion" data-img="assets/images/bridal-glam.jpg" data-title="Romantic Bridal Low Chignon with Pearl Pins" data-tag="Special Occasion">
            <img src="/assets/images/bridal-glam.jpg" alt="Romantic Bridal Low Chignon with Pearl Pins" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Romantic Bridal Low Chignon with Pearl Pins</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Bridal Glam</span><span class="portfolio-tag">Updo</span><span class="portfolio-tag">Wedding Day</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Color" data-img="assets/images/client-straight-honey-layers-profile.jpg" data-title="Sleek Caramel Honey Balayage & Soft Face Frame" data-tag="Color">
            <img src="/assets/images/client-straight-honey-layers-profile.jpg" alt="Sleek Caramel Honey Balayage & Soft Face Frame" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Sleek Caramel Honey Balayage & Soft Face Frame</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Honey Balayage</span><span class="portfolio-tag">Smooth Finish</span><span class="portfolio-tag">Healthy Shine</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Color" data-img="assets/images/client-vibrant-magenta-spiral-curls.jpg" data-title="Rich Plum & Vibrant Violet Cascading Curls" data-tag="Color">
            <img src="/assets/images/client-vibrant-magenta-spiral-curls.jpg" alt="Rich Plum & Vibrant Violet Cascading Curls" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Rich Plum & Vibrant Violet Cascading Curls</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Vibrant Color</span><span class="portfolio-tag">Spiral Definition</span><span class="portfolio-tag">Plum Balayage</span>
              </div>
            </div>
          </div>
          <div class="portfolio-item" data-category="Cuts" data-img="assets/images/client-blunt-french-bob-profile.jpg" data-title="Precision French Bob & Glass-Hair Shine" data-tag="Cuts">
            <img src="/assets/images/client-blunt-french-bob-profile.jpg" alt="Precision French Bob & Glass-Hair Shine" class="portfolio-thumb" loading="lazy">
            <div class="portfolio-overlay">
              <div class="portfolio-item-title">Precision French Bob & Glass-Hair Shine</div>
              <div class="portfolio-tags">
                <span class="portfolio-tag">Precision Cut</span><span class="portfolio-tag">Blunt Bob</span><span class="portfolio-tag">Glass Hair</span>
              </div>
            </div>
          </div>
      </div>
    </div>

    <!-- CTA -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div style="text-align: center; max-width: 620px; margin: 0 auto;">
          <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.6vw, 2.8rem); font-weight: 700; color: #1A1310; margin-bottom: 1rem;">
            I'd Love for Your Hair to Be<br><span class="editorial-accent-rose">Part of This Collection</span>
          </h2>
          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 2rem;">
            <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
              <span>BOOK YOUR NEXT LOOK</span>
              <span class="hero-fb-cta-bubble">↗</span>
            </a>
            <a href="/before-and-afters" class="btn-pill btn-secondary" data-route="before-and-afters">
              <span>SEE BEFORE &amp; AFTERS</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
  <!-- LIGHTBOX MODAL -->
  <div class="modal-backdrop" id="lightbox-modal">
    <div class="lightbox-dialog">
      <button type="button" class="modal-close-btn" id="lightbox-close" aria-label="Close dialog">✕</button>
      <img src="" id="lightbox-image" alt="Enlarged view" style="width: 100%; aspect-ratio: 4/3; object-fit: cover;">
      <div style="padding: 1.8rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h3 id="lightbox-title" class="heading-sm" style="font-size: 1.3rem;">Look Title</h3>
        </div>
        <a href="/book" class="btn-pill btn-primary modal-close-btn-action" data-route="book/calendar">
          <span>Book This Look</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
      </div>
    </div>
  </div>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,"before-and-afters":`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-before-and-afters" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">Before &amp; After <span class="italic">Transformations</span></h1>
        <p class="text-sub">Drag the slider to see how I help your hair look and feel its absolute best — with the health of your hair always in mind.</p>
      </div>
    </div>

    <div class="container section-spacing-sm">
      <div style="max-width: 820px; margin: 0 auto 3rem; text-align: center;">
        <p class="text-sub" style="font-size: 1.1rem; line-height: 1.7;">
          One of the things I love most about my work is that no two women are exactly alike. Every client brings her own personality, style, and vision into my chair. Some of my favorite transformations are the simplest ones — a fresh cut, a little movement, a beautiful color, or a style that brings someone's confidence back to life.
        </p>
        <p class="text-sub" style="font-size: 1.1rem; line-height: 1.7; margin-top: 1rem;">
          Take a look at some of the beautiful hair I've had the pleasure of creating. And who knows? You might just find the inspiration for your next look. I'd love for your hair to be part of this beautiful collection.
        </p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 4rem; max-width: 900px; margin: 0 auto;">
        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/transformation-magenta-after.jpg" alt="After Color transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/transformation-magenta-before.jpg" alt="Before Color transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Natural Brunette to Vibrant Magenta Balayage</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">Hand-painted dimensional magenta ribbons melted into natural dark hair, styled with luminous ribbon curls.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 3.5 Hours</p>
            </div>
            <a href="/book?service=single-process-color" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=single-process-color">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>

        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/after-silkpress.jpg" alt="After Silk Press transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/before-curly.jpg" alt="Before Silk Press transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Natural Curls to Signature Silk Press</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">Natural 4A texture to featherweight, mirror-shine silk press with zero heat damage.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 2.5 Hours</p>
            </div>
            <a href="/book?service=signature-silk-press" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=signature-silk-press">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>

        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/client-sleek-volume-glam.jpg" alt="After Silk Press transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/before-curly.jpg" alt="Before Silk Press transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Natural Curls to Sleek, Voluminous Silk Press</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">Coily texture smoothed into a sleek, body-full press with a glossy, weightless finish.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 2.5 Hours</p>
            </div>
            <a href="/book?service=signature-silk-press" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=signature-silk-press">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>

        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/client-glossy-press-glam.jpg" alt="After Silk Press transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/before-curly.jpg" alt="Before Silk Press transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Natural Texture to Glossy Silky Finish</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">A deep-conditioning silk press that left natural curls radiant and full of movement.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 90 Minutes</p>
            </div>
            <a href="/book?service=signature-silk-press" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=signature-silk-press">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>

        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/knotless-braids.jpg" alt="After Braids transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/before-curly.jpg" alt="Before Braids transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Protective Style Install — Knotless Braids</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">Clean square parts, custom honey-blonde blend, weightless tension-free install.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 4 Hours</p>
            </div>
            <a href="/book?service=traditional-sew-in" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=traditional-sew-in">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>

        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/client-warm-toffee-layers.jpg" alt="After Color transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/before-curly.jpg" alt="Before Color transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Warm Toffee Balayage Glow-Up</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">Soft hand-painted toffee ribbons on a natural base with a glass-finish shine glaze.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 3.5 Hours</p>
            </div>
            <a href="/book?service=single-process-color" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=single-process-color">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>

        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/client-warm-honey-dimensional-layers.jpg" alt="After Color transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/before-curly.jpg" alt="Before Color transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Warm Honey Dimensional Layers</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">Face-framing honey dimension hand-painted to complement her natural texture and glow.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 3 Hours</p>
            </div>
            <a href="/book?service=full-highlights" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=full-highlights">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>

        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/client-rich-copper-balayage.jpg" alt="After Color transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/before-curly.jpg" alt="Before Color transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Rich Copper Balayage Transformation</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">Dimensional copper melt with soft root shadow and a luminous, healthy shine finish.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 3.5 Hours</p>
            </div>
            <a href="/book?service=single-process-color" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=single-process-color">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>

        <div class="before-after-card">
          <div class="split-slider-container">
            <img src="/assets/images/client-defined-spiral-curls.jpg" alt="After Natural Hair transformation in Charlotte">
            <div class="split-slider-after">
              <img src="/assets/images/before-curly.jpg" alt="Before Natural Hair transformation in Charlotte">
            </div>
            <div class="slider-divider-line"></div>
            <div class="slider-handle-button">↔</div>
            <span class="slider-badge badge-before">Before</span>
            <span class="slider-badge badge-after">After</span>
          </div>
          <div class="before-after-details">
            <div>
              <h3 class="heading-sm" style="font-size: 1.35rem;">Defined Spiral Curls & Healthy Bounce</h3>
              <p style="font-size: 0.92rem; color: var(--text-muted); margin-top: 6px; line-height: 1.6; max-width: 520px;">A signature curl cut that brought out definition, shape, and a beautiful, healthy bounce.</p>
              <p style="font-size: 0.82rem; color: var(--accent-rose-dark); margin-top: 8px; font-weight: 600;">Session time: 180 Minutes</p>
            </div>
            <a href="/book?service=signature-curl-cut" class="btn-pill btn-primary" data-route="book/calendar" data-param="service=signature-curl-cut">
              <span>Book This Look</span>
              <span class="btn-arrow-circle">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div style="text-align: center; max-width: 620px; margin: 0 auto;">
          <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.6vw, 2.8rem); font-weight: 700; color: #1A1310; margin-bottom: 1rem;">
            Ready for Your Own <span class="editorial-accent-rose">Beautiful Transformation?</span>
          </h2>
          <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.05rem;">
            I'd love to help you fall in love with your hair, one appointment at a time.
          </p>
          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
              <span>BOOK YOUR APPOINTMENT</span>
              <span class="hero-fb-cta-bubble">↗</span>
            </a>
            <a href="/portfolio" class="btn-pill btn-secondary" data-route="portfolio">
              <span>VIEW MY WORK</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
  <!-- LIGHTBOX MODAL -->
  <div class="modal-backdrop" id="lightbox-modal">
    <div class="lightbox-dialog">
      <button type="button" class="modal-close-btn" id="lightbox-close" aria-label="Close dialog">✕</button>
      <img src="" id="lightbox-image" alt="Enlarged view" style="width: 100%; aspect-ratio: 4/3; object-fit: cover;">
      <div style="padding: 1.8rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h3 id="lightbox-title" class="heading-sm" style="font-size: 1.3rem;">Look Title</h3>
        </div>
        <a href="/book" class="btn-pill btn-primary modal-close-btn-action" data-route="book/calendar">
          <span>Book This Look</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
      </div>
    </div>
  </div>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,reviews:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link active" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-reviews" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">What My Clients Are <span class="italic">Saying</span></h1>
        <div style="display: flex; justify-content: center; align-items: center; gap: 0.8rem; margin-top: 1.2rem; flex-wrap: wrap;">
          <span style="color: var(--accent-gold); font-size: 1.4rem;">★★★★★</span>
          <span style="font-weight: 700; font-size: 1.2rem; color: var(--text-dark);">5.0 / 5.0</span>
          <span style="color: var(--text-muted);">— based on 200+ verified reviews</span>
        </div>
      </div>
    </div>

    <div class="container section-spacing-sm">
      <div style="max-width: 760px; margin: 0 auto 2.5rem; text-align: center;">
        <p class="text-sub" style="font-size: 1.1rem; line-height: 1.7;">
          There's no greater joy than helping a woman look and feel her absolute best. Every woman who sits in my chair is part of the Hair by Alexis family — and these are just a few of their kind words. I'm so grateful for every single one of you.
        </p>
      </div>

      <!-- Social proof & real client reels (moved from home page) -->
      <div style="text-align: center; max-width: 720px; margin: 0 auto 2.5rem;">
        <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2.2rem, 3.8vw, 3.4rem); font-weight: 700; line-height: 1.15; color: #1A1310; margin-top: 0.4rem;">
          Real Hair. Real Women.<br>
          <span class="brush-underline">Charlotte Love</span>
        </h2>
        <p class="text-sub" style="margin-top: 0.8rem; font-size: 1.05rem;">
          Every appointment is personal. From liquid silk presses to dimension-rich curls, take a peek at real client transformations straight from my suite.
        </p>
      </div>

      <!-- Social Profile Quick Links -->
      <div class="social-profile-bar">
        <a href="https://www.instagram.com/hairbyalexisort?exln=cmh2aW4xa3IyOXNq&utm_source=qr" target="_blank" rel="noopener noreferrer" class="social-profile-chip">
          <i class="fab fa-instagram" style="color: #E1306C;"></i>
          <div class="chip-label">
            <span class="chip-title">@hairbyalexisort</span>
            <span class="chip-sub">Watch daily reels &amp; transformations</span>
          </div>
          <span style="font-size: 0.85rem; opacity: 0.6; margin-left: 0.2rem;">↗</span>
        </a>
        <a href="https://www.tiktok.com/@alexisortizhair?_r=1&_t=ZT-9AVF1mKvE6g" target="_blank" rel="noopener noreferrer" class="social-profile-chip">
          <i class="fab fa-tiktok" style="color: #000000;"></i>
          <div class="chip-label">
            <span class="chip-title">@alexisortizhair</span>
            <span class="chip-sub">Hair routines, tips &amp; ASMR</span>
          </div>
          <span style="font-size: 0.85rem; opacity: 0.6; margin-left: 0.2rem;">↗</span>
        </a>
      </div>

      <!-- 3 Real Client Reels / Cards from Alexis -->
      <div class="editorial-human-reel-grid" style="margin-bottom: 3rem;">
        <!-- Card 1: Black Silk Press -->
        <div class="editorial-human-reel-card">
          <img src="/assets/images/client-black-silkpress.jpg" alt="Signature Silk Press with mirror shine by Alexis Ortiz">
          <div class="editorial-human-reel-scrim"></div>
          <div class="editorial-human-reel-badge-top">
            <span class="editorial-human-reel-handle">
              <i class="fab fa-instagram" style="color: #E1306C;"></i>
              @hairbyalexisort
            </span>
            <span class="editorial-human-reel-icon">
              <i class="fas fa-play" style="font-size: 0.75rem;"></i>
            </span>
          </div>
          <div class="editorial-human-reel-body">
            <div class="editorial-human-reel-tagline">Signature Silk Press</div>
            <div class="editorial-human-reel-title">Liquid Gloss &amp; Soft Body</div>
            <div class="editorial-human-reel-caption">
              "Mirror shine, zero weight, and feather-light bounce — achieved with deep hydration and zero heat damage."
            </div>
            <a href="/book?service=signature-silk-press" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-silk-press">
              <span>Book This Look ($150)</span>
              <span>→</span>
            </a>
          </div>
        </div>

        <!-- Card 2: Warm Caramel Curls & Cut -->
        <div class="editorial-human-reel-card">
          <img src="/assets/images/client-warm-caramel-curls.jpg" alt="Warm Caramel Curls and Dimension by Alexis Ortiz">
          <div class="editorial-human-reel-scrim"></div>
          <div class="editorial-human-reel-badge-top">
            <span class="editorial-human-reel-handle">
              <i class="fab fa-instagram" style="color: #E1306C;"></i>
              @hairbyalexisort
            </span>
            <span class="editorial-human-reel-icon">
              <i class="fas fa-play" style="font-size: 0.75rem;"></i>
            </span>
          </div>
          <div class="editorial-human-reel-body">
            <div class="editorial-human-reel-tagline">Signature Curl Cut &amp; Color</div>
            <div class="editorial-human-reel-title">Warm Caramel Layers &amp; Definition</div>
            <div class="editorial-human-reel-caption">
              "Sculpted curl-by-curl so each spiral falls with bounce, volume, and seamless honey-gold dimension."
            </div>
            <a href="/book?service=signature-curl-cut" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-curl-cut">
              <span>Book Your Curl Cut ($250)</span>
              <span>→</span>
            </a>
          </div>
        </div>

        <!-- Card 3: Sunlit Money-Piece Balayage -->
        <div class="editorial-human-reel-card">
          <img src="/assets/images/client-sunlit-moneypiece.jpg" alt="Sunlit Face-Framing Balayage by Alexis Ortiz">
          <div class="editorial-human-reel-scrim"></div>
          <div class="editorial-human-reel-badge-top">
            <span class="editorial-human-reel-handle">
              <i class="fab fa-tiktok" style="color: #000000;"></i>
              @alexisortizhair
            </span>
            <span class="editorial-human-reel-icon">
              <i class="fas fa-play" style="font-size: 0.75rem;"></i>
            </span>
          </div>
          <div class="editorial-human-reel-body">
            <div class="editorial-human-reel-tagline">Highlights &amp; Precision Cut</div>
            <div class="editorial-human-reel-title">Golden Glow Around The Face</div>
            <div class="editorial-human-reel-caption">
              "Subtle sunlit pieces that light up the face while keeping the base rich, natural, and low-maintenance."
            </div>
            <a href="/book?service=full-highlights" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=full-highlights">
              <span>Book Highlights ($275)</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>

      <div class="filter-tabs">
        <button type="button" class="filter-tab review-filter-tab active" data-filter="All">All Reviews</button>
        <button type="button" class="filter-tab review-filter-tab" data-filter="Silk Press">Silk Press</button>
        <button type="button" class="filter-tab review-filter-tab" data-filter="Color">Color</button>
        <button type="button" class="filter-tab review-filter-tab" data-filter="Braids">Braids</button>
        <button type="button" class="filter-tab review-filter-tab" data-filter="Natural">Natural Hair</button>
      </div>

      <div class="reviews-grid">
        <div class="review-card" data-service="Silk Press">
          <div class="review-header">
            <div class="review-stars">★★★★★</div>
            <div class="review-platform">Google</div>
          </div>
          <p class="review-text">"Alexis is AMAZING. I've been going to her for 2 years and she never misses. My silk press always lasts 3+ weeks and looks like liquid silk. Book her NOW before her calendar fills!"</p>
          <div class="review-author">
            <div class="review-avatar">JT</div>
            <div>
              <div class="review-name">Jasmine T.</div>
              <div class="review-location">Charlotte, NC • Silk Press</div>
            </div>
          </div>
        </div>
        <div class="review-card" data-service="Color & Balayage">
          <div class="review-header">
            <div class="review-stars">★★★★★</div>
            <div class="review-platform">Google</div>
          </div>
          <p class="review-text">"I was so nervous about coloring my natural hair but Alexis walked me through every single step. The result was STUNNING and my curls did not lose their elasticity at all. She's the only one touching my hair!"</p>
          <div class="review-author">
            <div class="review-avatar">BM</div>
            <div>
              <div class="review-name">Brianna M.</div>
              <div class="review-location">Charlotte, NC • Color & Balayage</div>
            </div>
          </div>
        </div>
        <div class="review-card" data-service="Knotless Braids">
          <div class="review-header">
            <div class="review-stars">★★★★★</div>
            <div class="review-platform">Facebook</div>
          </div>
          <p class="review-text">"Best hairstylist in Charlotte, period. She's fast, professional, and my braids are always on point without any tension on my edges. My go-to every single time."</p>
          <div class="review-author">
            <div class="review-avatar">KR</div>
            <div>
              <div class="review-name">Keisha R.</div>
              <div class="review-location">Charlotte, NC • Knotless Braids</div>
            </div>
          </div>
        </div>
        <div class="review-card" data-service="Silk Press + Trim">
          <div class="review-header">
            <div class="review-stars">★★★★★</div>
            <div class="review-platform">Google</div>
          </div>
          <p class="review-text">"I drove 45 minutes from Concord just to see Alexis and I'd do it again every single time. She's that good. Punctual, respectful of my schedule, and an absolute hair wizard."</p>
          <div class="review-author">
            <div class="review-avatar">TW</div>
            <div>
              <div class="review-name">Tanya W.</div>
              <div class="review-location">Concord, NC • Silk Press + Trim</div>
            </div>
          </div>
        </div>
        <div class="review-card" data-service="Natural Hair">
          <div class="review-header">
            <div class="review-stars">★★★★★</div>
            <div class="review-platform">Google</div>
          </div>
          <p class="review-text">"My natural hair has never looked this healthy. Alexis really takes her time, explains what products work for my porosity, and never pushes heat when my hair needs rest."</p>
          <div class="review-author">
            <div class="review-avatar">MD</div>
            <div>
              <div class="review-name">Monique D.</div>
              <div class="review-location">Matthews, NC • Natural Hair</div>
            </div>
          </div>
        </div>
        <div class="review-card" data-service="Silk Press">
          <div class="review-header">
            <div class="review-stars">★★★★★</div>
            <div class="review-platform">Vagaro</div>
          </div>
          <p class="review-text">"Booked online, showed up, and left with the most gorgeous silk press of my life. Zero smoke, zero burnt smell, just healthy movement. 10/10 recommend."</p>
          <div class="review-author">
            <div class="review-avatar">AP</div>
            <div>
              <div class="review-name">Ashley P.</div>
              <div class="review-location">Huntersville, NC • Silk Press</div>
            </div>
          </div>
        </div>
        <div class="review-card" data-service="Prom / Special Occasion">
          <div class="review-header">
            <div class="review-stars">★★★★★</div>
            <div class="review-platform">Google</div>
          </div>
          <p class="review-text">"She did my daughter's hair for prom and we both cried when we saw the final result in the mirror. Absolutely stunning, stayed all night through dancing!"</p>
          <div class="review-author">
            <div class="review-avatar">SL</div>
            <div>
              <div class="review-name">Sandra L.</div>
              <div class="review-location">Ballantyne, NC • Prom / Special Occasion</div>
            </div>
          </div>
        </div>
        <div class="review-card" data-service="Precision Cut">
          <div class="review-header">
            <div class="review-stars">★★★★★</div>
            <div class="review-platform">GlossGenius</div>
          </div>
          <p class="review-text">"Finding a stylist who understands diverse textures in Charlotte can be hard. Alexis is a master. My haircut has shape, volume, and grows out gracefully."</p>
          <div class="review-author">
            <div class="review-avatar">CB</div>
            <div>
              <div class="review-name">Courtney B.</div>
              <div class="review-location">Uptown Charlotte, NC • Precision Cut</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div style="text-align: center; max-width: 620px; margin: 0 auto;">
          <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.6vw, 2.8rem); font-weight: 700; color: #1A1310; margin-bottom: 1rem;">
            I'd Love to Welcome You <span class="editorial-accent-rose">Into My Chair</span>
          </h2>
          <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.05rem;">
            I'd love to add your beautiful transformation to this collection. Whenever you're ready, my chair is waiting for you.
          </p>
          <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
            <span>BOOK YOUR APPOINTMENT</span>
            <span class="hero-fb-cta-bubble">↗</span>
          </a>
        </div>
      </div>
    </section>
  </main>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,videos:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link active" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-videos" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">Videos & <span class="italic">Reels</span></h1>
        <p class="text-sub">A little behind-the-scenes look at the beautiful hair I get to create every day — transformations, styling, and those satisfying little moments I love sharing with you.</p>
      </div>
    </div>

    <div class="container section-spacing-sm">
      <div style="max-width: 820px; margin: 0 auto 2.5rem; text-align: center;">
        <p class="text-sub" style="font-size: 1.1rem; line-height: 1.7;">
          I love sharing the magic that happens in my chair — from the first curl to the final bounce check. These are just a few of my favorite moments. I hope they bring you a little inspiration for your own beautiful look.
        </p>
      </div>

      <div class="video-reel-grid">
        <div class="video-reel-card video-reel-card--grid" tabindex="0">
          <video class="video-reel-media"
            src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad6210f989628c77a7dc3a7.mp4"
            poster="https://vibe.filesafe.space/1791816243800870204/attachments/652f1290-f066-4e14-8fd5-1a408e558c70.jpg"
            muted loop playsinline preload="metadata"></video>
          <div class="video-reel-scrim"></div>
          <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
          <div class="video-reel-body">
            <div class="editorial-human-reel-tagline">Signature Silk Press</div>
            <div class="editorial-human-reel-title">Liquid Gloss In Motion</div>
            <div class="editorial-human-reel-caption">"Mirror shine and feather-light bounce — watch the press come to life."</div>
            <a href="/book?service=signature-silk-press" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-silk-press">
              <span>Book This Look ($150)</span>
              <span>→</span>
            </a>
          </div>
        </div>
        <div class="video-reel-card video-reel-card--grid" tabindex="0">
          <video class="video-reel-media"
            src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad6210937e95771882ca76d.mp4"
            poster="https://vibe.filesafe.space/1791816243800870204/attachments/748c053f-5459-4362-870d-a94bcbc98c6c.jpg"
            muted loop playsinline preload="metadata"></video>
          <div class="video-reel-scrim"></div>
          <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
          <div class="video-reel-body">
            <div class="editorial-human-reel-tagline">Signature Curl Cut</div>
            <div class="editorial-human-reel-title">Curls Celebrated, Not Tamed</div>
            <div class="editorial-human-reel-caption">"Sculpted curl-by-curl — the reveal gets me every single time."</div>
            <a href="/book?service=signature-curl-cut" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-curl-cut">
              <span>Book This Look ($250)</span>
              <span>→</span>
            </a>
          </div>
        </div>
        <div class="video-reel-card video-reel-card--grid" tabindex="0">
          <video class="video-reel-media"
            src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad621093b8fa9783e66f936.mp4"
            poster="https://vibe.filesafe.space/1791816243800870204/attachments/98e469f8-eeaa-42dd-ad95-25f3e6704212.jpg"
            muted loop playsinline preload="metadata"></video>
          <div class="video-reel-scrim"></div>
          <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
          <div class="video-reel-body">
            <div class="editorial-human-reel-tagline">Custom Color</div>
            <div class="editorial-human-reel-title">Honey Dimension Glow-Up</div>
            <div class="editorial-human-reel-caption">"Months of brassiness softened into seamless honey-gold dimension."</div>
            <a href="/book?service=full-highlights" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=full-highlights">
              <span>Book This Look ($275)</span>
              <span>→</span>
            </a>
          </div>
        </div>
        <div class="video-reel-card video-reel-card--grid" tabindex="0">
          <video class="video-reel-media"
            src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad6210931abbf1c24f6c92e.mp4"
            poster="https://vibe.filesafe.space/1791816243800870204/attachments/f482e153-873a-40dd-a806-b7acf297f45c.jpg"
            muted loop playsinline preload="metadata"></video>
          <div class="video-reel-scrim"></div>
          <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
          <div class="video-reel-body">
            <div class="editorial-human-reel-tagline">Silk Press Bounce Check</div>
            <div class="editorial-human-reel-title">The Movement Reveal</div>
            <div class="editorial-human-reel-caption">"Wait till you see the movement at the end — pure body and shine."</div>
            <a href="/book?service=signature-silk-press" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-silk-press">
              <span>Book This Look ($150)</span>
              <span>→</span>
            </a>
          </div>
        </div>
        <div class="video-reel-card video-reel-card--grid" tabindex="0">
          <video class="video-reel-media"
            src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad62109436f78fefb98fb2e.mp4"
            poster="https://vibe.filesafe.space/1791816243800870204/attachments/31c541e4-028a-4800-aed9-f6aa6ad2e049.jpg"
            muted loop playsinline preload="metadata"></video>
          <div class="video-reel-scrim"></div>
          <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
          <div class="video-reel-body">
            <div class="editorial-human-reel-tagline">Healthy Hair Ritual</div>
            <div class="editorial-human-reel-title">Deep Conditioning Session</div>
            <div class="editorial-human-reel-caption">"Patience and hydration before any heat ever touches your hair."</div>
            <a href="/book?service=hair-gloss-treatment" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=hair-gloss-treatment">
              <span>Book This Look ($80)</span>
              <span>→</span>
            </a>
          </div>
        </div>
        <div class="video-reel-card video-reel-card--grid" tabindex="0">
          <video class="video-reel-media"
            src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad62109cd7225ed37eb56ac.mp4"
            poster="https://vibe.filesafe.space/1791816243800870204/attachments/cd5b0bd0-4c79-4b5a-9e8b-79d6512e8473.jpg"
            muted loop playsinline preload="metadata"></video>
          <div class="video-reel-scrim"></div>
          <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
          <div class="video-reel-body">
            <div class="editorial-human-reel-tagline">Balayage Transformation</div>
            <div class="editorial-human-reel-title">Soft Sunlit Dimension</div>
            <div class="editorial-human-reel-caption">"Light woven through the ends for a lived-in, natural glow."</div>
            <a href="/book?service=full-highlights" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=full-highlights">
              <span>Book This Look ($275)</span>
              <span>→</span>
            </a>
          </div>
        </div>
        <div class="video-reel-card video-reel-card--grid" tabindex="0">
          <video class="video-reel-media"
            src="https://assets.cdn.filesafe.space/L5BpLVNmenwjnHQMdUML/media/6ad62109cd7225ed37eb56ad.mp4"
            poster="https://vibe.filesafe.space/1791816243800870204/attachments/9fee4da5-b7cc-48ed-bb9c-60045a2f07a4.jpg"
            muted loop playsinline preload="metadata"></video>
          <div class="video-reel-scrim"></div>
          <div class="video-reel-play-badge"><i class="fas fa-play"></i></div>
          <div class="video-reel-body">
            <div class="editorial-human-reel-tagline">Precision Cut & Style</div>
            <div class="editorial-human-reel-title">The Finished Look</div>
            <div class="editorial-human-reel-caption">"The smile in the mirror — the part I look forward to most."</div>
            <a href="/book?service=signature-haircut" class="editorial-human-reel-action" data-route="book/calendar" data-param="service=signature-haircut">
              <span>Book This Look ($100)</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
      <p class="text-sub" style="text-align: center; margin-top: 1.5rem; font-size: 0.9rem; opacity: 0.8;">
        Hover (or tap) any reel to play it.
      </p>
    </div>

    <!-- CTA -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div style="text-align: center; max-width: 620px; margin: 0 auto;">
          <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(2rem, 3.6vw, 2.8rem); font-weight: 700; color: #1A1310; margin-bottom: 1rem;">
            Ready to Be <span class="editorial-accent-rose">My Next Reel?</span>
          </h2>
          <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.05rem;">
            I'd love to create something beautiful with you. Whenever you're ready, my chair is waiting.
          </p>
          <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
            <span>BOOK YOUR APPOINTMENT</span>
            <span class="hero-fb-cta-bubble">↗</span>
          </a>
        </div>
      </div>
    </section>
  </main>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,policies:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link active" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-policies" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">A Few Things Before We Meet, Beautiful</h1>
        <p class="text-sub">I truly appreciate you choosing me to care for your hair. To make sure every guest enjoys a relaxing, personalized, and uninterrupted experience, I've created a few simple policies. Thank you for taking a moment to review them.</p>
      </div>
    </div>

    <div class="container section-spacing-sm" style="max-width: 860px;">

      <!-- Booking & Deposits -->
      <div class="editorial-container-card" style="margin-bottom: 2rem;">
        <h2 class="heading-md" style="font-size: 1.6rem; margin-bottom: 1rem;">Booking &amp; Deposits</h2>
        <p class="text-sub" style="font-size: 1.02rem; line-height: 1.7;">
          To reserve your appointment, a non-refundable deposit is required. Most services require a $25 deposit, while select services require a $50 deposit. Your deposit will be applied toward the total cost of your service. If you need to reschedule, your deposit may be transferred to your new appointment as long as you provide the required notice and follow my rescheduling policy.
        </p>
      </div>

      <!-- Cancellations & Rescheduling -->
      <div class="editorial-container-card" style="margin-bottom: 2rem;">
        <h2 class="heading-md" style="font-size: 1.6rem; margin-bottom: 1rem;">Cancellations &amp; Rescheduling</h2>
        <p class="text-sub" style="font-size: 1.02rem; line-height: 1.7;">
          I completely understand that life happens and sometimes plans change. If you need to cancel or reschedule your appointment, I kindly ask that you provide at least 48 hours' notice. Each appointment may be rescheduled one time. Your deposit can be transferred to the new appointment when the required notice is provided.
        </p>
      </div>

      <!-- Late Arrivals -->
      <div class="editorial-container-card" style="margin-bottom: 2rem;">
        <h2 class="heading-md" style="font-size: 1.6rem; margin-bottom: 1rem;">Late Arrivals</h2>
        <p class="text-sub" style="font-size: 1.02rem; line-height: 1.7;">
          I want us to enjoy every minute of your appointment without feeling rushed. Please make every effort to arrive on time. If you arrive more than 15 minutes late, your appointment will be considered a no-show. This policy allows me to respect the time of every guest.
        </p>
      </div>

      <!-- A Little Time Just for You -->
      <div class="editorial-container-card" style="margin-bottom: 2rem;">
        <h2 class="heading-md" style="font-size: 1.6rem; margin-bottom: 1rem;">A Little Time Just for You</h2>
        <p class="text-sub" style="font-size: 1.02rem; line-height: 1.7;">
          I want your salon visit to be a peaceful moment where you can relax and enjoy being pampered. For that reason, I kindly ask that you attend your appointment alone. Unfortunately, I cannot accommodate additional guests, including children, family members, or friends. Pets are not permitted in the salon. Thank you for helping me maintain a calm and comfortable environment.
        </p>
      </div>

      <!-- Refunds & Service Satisfaction -->
      <div class="editorial-container-card" style="margin-bottom: 2rem;">
        <h2 class="heading-md" style="font-size: 1.6rem; margin-bottom: 1rem;">Refunds &amp; Service Satisfaction</h2>
        <p class="text-sub" style="font-size: 1.02rem; line-height: 1.7;">
          Your satisfaction is incredibly important to me. While refunds are not offered for completed services, I always want you to feel comfortable sharing any concerns about your experience. If you have a concern about your completed service, please contact me within 72 hours of your appointment. I'll be happy to discuss your concerns and offer an appropriate complimentary solution. I take pride in my work, and I want you to feel beautiful and confident with your hair.
        </p>
      </div>

      <!-- Thank You -->
      <div class="editorial-container-card" style="margin-bottom: 2rem; text-align: center; background: var(--bg-sand);">
        <div class="handwritten-accent" style="margin-bottom: 0.6rem;">Thank you, beautiful ⤹</div>
        <p class="text-sub" style="font-size: 1.02rem; line-height: 1.7; margin-bottom: 1rem;">
          I truly appreciate your trust, your time, and your support. Thank you for allowing me to do something I love while helping you look and feel your best. I look forward to seeing you soon.
        </p>
        <p style="font-family: var(--font-serif); font-style: italic; font-size: 1.2rem; color: #1A1310;">
          With love, Alexis
        </p>
      </div>

      <div style="text-align: center;">
        <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
          <span>BOOK YOUR APPOINTMENT</span>
          <span class="hero-fb-cta-bubble">↗</span>
        </a>
      </div>
    </div>
  </main>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,faqs:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-faqs" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">A Few Things You May Be Wondering...</h1>
        <p class="text-sub">Everything you need to know before your visit — in my own words.</p>
      </div>
    </div>

    <div class="container section-spacing-sm">
      <div class="editorial-faq-list">
          <div class="editorial-faq-item active">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>How do I book an appointment?</span></div>
              <div class="editorial-faq-icon">−</div>
            </div>
            <div class="editorial-faq-body">It's simple, beautiful! Just click the Book Now button, explore my services, and choose the appointment that's right for you.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>Is a deposit required?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">Yes. A non-refundable deposit of $25 or $50, depending on the service, is required to secure your appointment. That amount will be applied toward your service.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>What if I need to reschedule?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">I understand that plans sometimes change. Please give me at least 48 hours' notice. You're welcome to reschedule once and transfer your deposit to the new appointment.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>What if I'm not sure which service to book?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">Don't worry, beautiful. You don't have to figure it out on your own. Reach out before scheduling, and I'll be happy to help you choose the right service for your hair.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>Do you work with curly hair?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">Absolutely! I love working with curls and helping you find a cut that enhances your natural texture, shape, and movement.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>How should I prepare for my curly cut?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">Please arrive with clean, dry, detangled hair that's free of styling products and worn down in its natural curl pattern. Avoid ponytails or anything that may alter your natural curl shape.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>Can I bring my children or a friend?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">I kindly ask that you come alone so we can maintain a peaceful, comfortable salon experience for everyone.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>What if I have concerns after my appointment?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">Please reach out within 72 hours of your completed service. I'll be happy to discuss your concerns and offer an appropriate complimentary solution.</div>
          </div>
          <div class="editorial-faq-item">
            <div class="editorial-faq-header">
              <div class="editorial-faq-question"><span>How can I maintain my style between appointments?</span></div>
              <div class="editorial-faq-icon">+</div>
            </div>
            <div class="editorial-faq-body">I'll be happy to share personalized recommendations based on your hair, your style, and your daily routine. I want you to enjoy your beautiful hair even after you've left my chair.</div>
          </div>
      </div>
    </div>

    <!-- STILL HAVE QUESTIONS CTA -->
    <section class="section-spacing section-tone-sand-2">
      <div class="container">
        <div style="text-align: center; max-width: 620px; margin: 0 auto;">
          <div class="handwritten-accent" style="margin-bottom: 0.6rem;">Still wondering? ⤹</div>
          <h2 style="font-family: 'Syne', sans-serif; font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 700; color: #1A1310; margin-bottom: 1rem;">
            I'm Always Happy to Help
          </h2>
          <p class="text-sub" style="margin-bottom: 2rem; font-size: 1.05rem;">
            If you have a question that isn't answered here, I'd love to hear from you. Don't hesitate to reach out — I'm here to help.
          </p>
          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <a href="/contact" class="btn-pill btn-secondary" data-route="contact">
              <span>GET IN TOUCH</span>
            </a>
            <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar">
              <span>BOOK YOUR APPOINTMENT</span>
              <span class="hero-fb-cta-bubble">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`,contact:`<div>  <!-- HEADER & NAVIGATION -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="/" class="brand-logo" data-route="home">
        <span class="brand-title">Hair by Alexis</span>
        <span class="brand-subtitle">Charlotte, NC</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="/" class="nav-link" data-route="home">Home</a></li>
          <li class="nav-item-dropdown">
            <a href="/about" class="nav-link nav-dropdown-toggle" data-route="about">
              <span>About</span>
              <svg class="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5"/></svg>
            </a>
            <ul class="nav-dropdown-menu">
              <li><a href="/about" class="nav-dropdown-link" data-route="about">About Alexis <span>⟶</span></a></li>
              <li><a href="/pricing" class="nav-dropdown-link" data-route="services-old">Services Overview <span>⟶</span></a></li>
              <li><a href="/reviews" class="nav-dropdown-link" data-route="reviews">Client Reviews <span>⟶</span></a></li>
              <li><a href="/videos" class="nav-dropdown-link" data-route="videos">Videos &amp; Reels <span>⟶</span></a></li>
            </ul>
          </li>
          <li><a href="/services" class="nav-link" data-route="services">Services</a></li>
          <li><a href="/portfolio" class="nav-link" data-route="portfolio">Gallery</a></li>
          <li><a href="/policies" class="nav-link" data-route="policies">Policies</a></li>
          <li><a href="/contact" class="nav-link active" data-route="contact">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
          <span>Book Now</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE NAVIGATION DRAWER -->
  <div class="modal-backdrop" id="mobile-nav-drawer" style="align-items: flex-start;">
    <div style="background: var(--bg-main); width: 85%; max-width: 360px; height: 100vh; padding: 2.5rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
      <button type="button" id="mobile-nav-close" style="position: absolute; top: 20px; right: 20px; font-size: 1.5rem; color: var(--text-dark);">✕</button>
      <div>
        <div class="brand-title" style="margin-bottom: 1.8rem;">Hair by Alexis</div>
        <div style="display: flex; flex-direction: column; gap: 0.9rem; font-size: 1.05rem; font-weight: 600;">
          <a href="/" class="mobile-drawer-link" data-route="home">Home</a>
          <a href="/about" class="mobile-drawer-link" data-route="about">About Alexis</a>
          <a href="/services" class="mobile-drawer-link" data-route="services">Services</a>
          <a href="/portfolio" class="mobile-drawer-link" data-route="portfolio">Gallery</a>
          <a href="/policies" class="mobile-drawer-link" data-route="policies">Salon Policies</a>
          <a href="/contact" class="mobile-drawer-link" data-route="contact">Contact</a>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.8rem;">
        <a href="/book" class="btn-pill btn-primary mobile-drawer-link" data-route="book/calendar" style="justify-content: center;">
          <span>Book Your Appointment</span>
          <span class="btn-arrow-circle">↗</span>
        </a>
        <div style="font-size: 0.82rem; color: var(--text-muted); text-align: center;">
          📞 (704) 891-3420 &nbsp;|&nbsp; Charlotte, NC
        </div>
      </div>
    </div>
  </div>
  <main id="view-contact" class="page-view">
    <div class="hero-section">
      <div class="container text-center">
        <h1 class="heading-xl">Let's Talk About Your Hair, Beautiful</h1>
        <p class="text-sub">Have a question about a service? Thinking about trying something new? Or maybe you're not quite sure what your hair needs? I'd love to hear from you.</p>
      </div>
    </div>

    <div class="container section-spacing-sm">
      <p class="text-sub" style="max-width: 760px; margin: 0 auto 2.5rem; font-size: 1.08rem; line-height: 1.7; text-align: center;">
        I believe that getting to know your hair starts with getting to know you, and I'm always happy to help guide you in the right direction. Send me a message, and let's talk about how I can help you achieve the look you're dreaming of. I look forward to connecting with you. <em style="font-family: var(--font-serif); color: var(--accent-rose-dark);">With love, Alexis</em>
      </p>

      <div class="editorial-split-grid editorial-contact-grid">
        <!-- Contact Form -->
        <div style="background: var(--bg-card); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); padding: clamp(1.8rem, 3.5vw, 2.8rem); box-shadow: var(--shadow-sm);">
          <h3 class="heading-md" style="margin-bottom: 0.6rem;">Send Me a Message</h3>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1.8rem;">Fill out this quick form and I'll get back to you within 24 hours.</p>

          <form id="contact-main-form" class="form-grid">
            <div class="form-group form-full">
              <label class="form-label" for="contact-name">Your Full Name</label>
              <input type="text" id="contact-name" class="form-input" placeholder="Your full name" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="contact-email">Email Address</label>
              <input type="email" id="contact-email" class="form-input" placeholder="you@example.com" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="contact-phone">Phone Number</label>
              <input type="tel" id="contact-phone" class="form-input" placeholder="(704) 555-0199">
            </div>
            <div class="form-group form-full">
              <label class="form-label" for="contact-service">Service Interested In</label>
              <select id="contact-service" class="form-select">
                <option value="Silk Press">Signature Silk Press</option>
                <option value="Curl Cut">Signature Curl Cut</option>
                <option value="Color">Single Process Color</option>
                <option value="Highlights">Full / Partial Highlights</option>
                <option value="Gloss">Hair Gloss Treatment</option>
                <option value="Sew-In">Traditional Sew-In</option>
                <option value="Smoothing">Cezanne Smoothing</option>
                <option value="Extensions">K-Tip Removal</option>
                <option value="Consultation">Not Sure — Help Me Choose</option>
              </select>
            </div>
            <div class="form-group form-full">
              <label class="form-label" for="contact-message">Your Message</label>
              <textarea id="contact-message" class="form-textarea" rows="4" placeholder="Tell me about your hair goals or any questions you have..." required></textarea>
            </div>
            <div class="form-group form-full" style="margin-top: 0.8rem;">
              <button type="submit" class="btn-pill btn-primary" style="justify-content: center; width: 100%;">
                <span>GET IN TOUCH</span>
                <span class="btn-arrow-circle">↗</span>
              </button>
            </div>
          </form>
        </div>

        <!-- Studio Details -->
        <div style="display: flex; flex-direction: column; gap: 1.8rem;">
          <div style="background: var(--bg-card); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); padding: 2rem; box-shadow: var(--shadow-sm);">
            <h3 class="heading-sm" style="margin-bottom: 1.2rem; font-size: 1.25rem;">Studio Details</h3>
            <div style="display: flex; flex-direction: column; gap: 1.2rem; font-size: 0.95rem;">
              <div style="display: flex; gap: 1rem; align-items: flex-start;">
                <span style="font-size: 1.2rem; color: var(--accent-rose);">📍</span>
                <div>
                  <strong>Location</strong>
                  <div style="color: var(--text-muted);">Charlotte, NC • South End</div>
                </div>
              </div>
              <div style="display: flex; gap: 1rem; align-items: flex-start;">
                <span style="font-size: 1.2rem; color: var(--accent-rose);">📞</span>
                <div>
                  <strong>Phone</strong>
                  <div><a href="tel:+17048913420" style="color: var(--accent-rose-dark); font-weight: 600;">(704) 891-3420</a></div>
                </div>
              </div>
              <div style="display: flex; gap: 1rem; align-items: flex-start;">
                <span style="font-size: 1.2rem; color: var(--accent-rose);">📧</span>
                <div>
                  <strong>Email</strong>
                  <div><a href="mailto:hello@hairbyalexis.com" style="color: var(--accent-rose-dark);">hello@hairbyalexis.com</a></div>
                </div>
              </div>
              <div style="display: flex; gap: 1rem; align-items: flex-start;">
                <span style="font-size: 1.2rem; color: var(--accent-rose);">⏰</span>
                <div>
                  <strong>Hours</strong>
                  <div style="color: var(--text-muted);">Tue – Sat: 9:00 AM – 6:00 PM<br>(Closed Sunday &amp; Monday)</div>
                </div>
              </div>
            </div>
          </div>
          <div style="background: var(--bg-card); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); overflow: hidden; box-shadow: var(--shadow-sm);">
            <div style="background: #E5E0D8; height: 180px; display: flex; align-items: center; justify-content: center; position: relative;">
              <div style="text-align: center; z-index: 2;">
                <div style="font-size: 2.2rem;">📍</div>
                <strong style="color: var(--text-dark);">South End • Charlotte, NC</strong>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Convenient access from I-77 &amp; Light Rail</div>
              </div>
              <div style="position: absolute; inset: 0; background: radial-gradient(circle, transparent 30%, rgba(200, 155, 99, 0.2) 100%);"></div>
            </div>
            <div style="padding: 1.2rem; text-align: center;">
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" class="btn-pill btn-secondary" style="font-size: 0.85rem; padding: 0.6rem 1.2rem;">
                Open in Google Maps ↗
              </a>
            </div>
          </div>
          <a href="/book" class="hero-fb-cta-pill" data-route="book/calendar" style="justify-content: center;">
            <span>BOOK YOUR APPOINTMENT</span>
            <span class="hero-fb-cta-bubble">↗</span>
          </a>
        </div>
      </div>
    </div>
  </main>
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">Hair by Alexis</div>
          <p style="font-size: 0.92rem; color: #A99C94; margin-bottom: 0.8rem; line-height: 1.6; font-style: italic;">
            Healthy Hair. Timeless Beauty. Effortless Confidence.
          </p>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1.5rem; line-height: 1.6;">
            For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you.
          </p>
          <div style="font-size: 0.88rem; color: #D8CCC5;">
            <div>📍 Charlotte, NC • South End</div>
            <div style="margin-top: 4px;">📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
          </div>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Explore</div>
          <ul class="footer-nav-list">
            <li><a href="/" data-route="home">Home</a></li>
            <li><a href="/about" data-route="about">About Me</a></li>
            <li><a href="/services" data-route="services">Appointment Menu</a></li>
            <li><a href="/pricing" data-route="services-old">Services Overview</a></li>
            <li><a href="/portfolio" data-route="portfolio">Gallery</a></li>
            <li><a href="/book" data-route="book/calendar">Book Now</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Client Care</div>
          <ul class="footer-nav-list">
            <li><a href="/policies" data-route="policies">Salon Policies</a></li>
            <li><a href="/faqs" data-route="faqs">FAQs</a></li>
            <li><a href="/contact" data-route="contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <div style="font-weight: 700; font-size: 1rem; color: white; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 0.08em;">Connect</div>
          <p style="font-size: 0.88rem; color: #A99C94; margin-bottom: 1rem;">
            Follow the latest transformations, tutorials, and appointment openings:
          </p>
          <div style="display: flex; gap: 0.8rem; font-size: 1.2rem; margin-bottom: 1.2rem;">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style="color: #E2D7D0;">📸 Instagram</a>
          </div>
          <a href="/book" class="btn-pill btn-primary" data-route="book/calendar">
            <span>Book Your Appointment</span>
            <span class="btn-arrow-circle">↗</span>
          </a>
        </div>
      </div>
      <div class="footer-seo-strip">
        <p style="margin-bottom: 0.6rem; font-style: italic;">
          Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
        </p>
        <p style="font-size: 0.78rem; opacity: 0.7;">
          © Hair by Alexis. All rights reserved.
        </p>
      </div>
    </div>
    <div class="footer-brand-watermark">HAIR BY ALEXIS</div>
  </footer>
</div>`};function C0(){const o=document.getElementById("mobile-menu-toggle"),c=document.getElementById("mobile-nav-drawer"),r=document.getElementById("mobile-nav-close");if(o&&c&&!o.dataset.bound){o.dataset.bound="true";const A=()=>{c.classList.add("active"),c.style.display="flex"},S=()=>{c.classList.remove("active"),c.style.display="none"};o.addEventListener("click",A),r&&r.addEventListener("click",S),c.addEventListener("click",b=>{b.target===c&&S()})}document.querySelectorAll(".video-reel-card").forEach(A=>{if(A.dataset.bound)return;A.dataset.bound="true";const S=A.querySelector("video");if(!S)return;let b=!1;const T=()=>{const g=S.play();g&&typeof g.then=="function"?g.then(()=>{b=!0,A.classList.add("is-playing")}).catch(()=>{}):(b=!0,A.classList.add("is-playing"))},f=()=>{S.pause(),b=!1,A.classList.remove("is-playing")};A.addEventListener("mouseenter",T),A.addEventListener("mouseleave",f),A.addEventListener("click",g=>{g.target.closest("a")||(b?f():T())}),S.addEventListener("ended",()=>{b=!1,A.classList.remove("is-playing")})});const u=document.querySelector(".video-reel-scroller");if(u&&!u.dataset.bound&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){u.dataset.bound="true";let A=!1,S=!1,b=null;const T=()=>{if(document.body.contains(u)){if(!A){const f=u.scrollWidth-u.clientWidth;f>0&&(S=!0,u.scrollLeft=u.scrollLeft>=f-1?0:u.scrollLeft+.4)}requestAnimationFrame(T)}};u.addEventListener("mouseenter",()=>{A=!0}),u.addEventListener("mouseleave",()=>{A=!1}),u.addEventListener("touchstart",()=>{A=!0},{passive:!0}),u.addEventListener("touchend",()=>{clearTimeout(b),b=setTimeout(()=>{A=!1},1800)},{passive:!0}),u.addEventListener("scroll",()=>{if(S){S=!1;return}A=!0,clearTimeout(b),b=setTimeout(()=>{A=!1},2600)},{passive:!0}),requestAnimationFrame(T)}const m=document.querySelector(".editorial-reels-reviews-grid");if(m&&!m.querySelector(".editorial-reviews-marquee-track")){const A=Array.from(m.querySelectorAll(".editorial-quote-card"));if(A.length>0){const S=document.createElement("div");if(S.className="editorial-reviews-marquee-track",A.forEach(b=>S.appendChild(b)),A.forEach(b=>S.appendChild(b.cloneNode(!0))),m.style.overflow="hidden",m.style.scrollSnapType="none",m.appendChild(S),!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let b=0,T=!1;const f=()=>{if(document.body.contains(S)){if(!T){b+=1.15;const g=(S.scrollWidth||S.offsetWidth)/2;g>0&&b>=g&&(b-=g),S.style.transform=`translate3d(${-b}px, 0, 0)`}requestAnimationFrame(f)}};m.addEventListener("mouseenter",()=>{T=!0}),m.addEventListener("mouseleave",()=>{T=!1}),requestAnimationFrame(f)}}}document.querySelectorAll(".split-slider-container").forEach(A=>{if(A.dataset.bound)return;A.dataset.bound="true";const S=A.querySelector(".split-slider-after"),b=A.querySelector(".slider-divider-line"),T=A.querySelector(".slider-handle-button");if(!S||!b||!T)return;let f=!1;const g=$=>{const K=A.getBoundingClientRect(),R=Math.max(5,Math.min(95,($-K.left)/K.width*100));S.style.width=`${R}%`,b.style.left=`${R}%`,T.style.left=`${R}%`};A.addEventListener("mousedown",$=>{f=!0,g($.clientX)}),window.addEventListener("mousemove",$=>{f&&g($.clientX)}),window.addEventListener("mouseup",()=>{f=!1}),A.addEventListener("touchstart",$=>{f=!0,$.touches[0]&&g($.touches[0].clientX)},{passive:!0}),window.addEventListener("touchmove",$=>{f&&$.touches[0]&&g($.touches[0].clientX)},{passive:!0}),window.addEventListener("touchend",()=>{f=!1})}),document.querySelectorAll(".faq-question, [data-faq-toggle]").forEach(A=>{A.dataset.bound||(A.dataset.bound="true",A.addEventListener("click",()=>{const S=A.closest(".faq-item");S&&S.classList.toggle("active")}))});const p=document.querySelectorAll("[data-filter], .filter-btn"),E=document.querySelectorAll("[data-category], .portfolio-item");p.length&&E.length&&p.forEach(A=>{A.dataset.bound||(A.dataset.bound="true",A.addEventListener("click",()=>{const S=A.getAttribute("data-filter")||A.textContent.trim().toLowerCase();p.forEach(b=>b.classList.remove("active")),A.classList.add("active"),E.forEach(b=>{const T=(b.getAttribute("data-category")||"").toLowerCase();b.style.display=S==="all"||T.includes(S)?"":"none"})}))})}function pa({pageKey:o}){const c=M.useRef(null),r=gu();M.useEffect(()=>{window.scrollTo(0,0),C0()},[o]);const u=m=>{const p=m.target.closest("a");if(!p)return;const E=p.getAttribute("href");!E||E.startsWith("http")||E.startsWith("tel:")||E.startsWith("mailto:")||E.startsWith("#")||E.startsWith("/")&&(m.preventDefault(),r(E))};return z.jsx("div",{ref:c,onClick:u,dangerouslySetInnerHTML:{__html:up[o]||up.home}})}function Hp({active:o=""}){return z.jsx("header",{className:"site-header",children:z.jsxs("div",{className:"container nav-container",children:[z.jsxs(We,{to:"/",className:"brand-logo",children:[z.jsx("span",{className:"brand-title",children:"Hair by Alexis"}),z.jsx("span",{className:"brand-subtitle",children:"Charlotte, NC"})]}),z.jsx("nav",{children:z.jsxs("ul",{className:"nav-links",children:[z.jsx("li",{children:z.jsx(We,{to:"/",className:`nav-link${o==="home"?" active":""}`,children:"Home"})}),z.jsxs("li",{className:"nav-item-dropdown",children:[z.jsxs(We,{to:"/about",className:`nav-link nav-dropdown-toggle${o==="about"?" active":""}`,children:[z.jsx("span",{children:"About"}),z.jsx("svg",{className:"nav-dropdown-arrow",width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:z.jsx("path",{d:"M2.5 4.5L6 8L9.5 4.5"})})]}),z.jsxs("ul",{className:"nav-dropdown-menu",children:[z.jsx("li",{children:z.jsxs(We,{to:"/about",className:"nav-dropdown-link",children:["About Alexis ",z.jsx("span",{children:"⟶"})]})}),z.jsx("li",{children:z.jsxs(We,{to:"/pricing",className:"nav-dropdown-link",children:["Services Overview ",z.jsx("span",{children:"⟶"})]})}),z.jsx("li",{children:z.jsxs(We,{to:"/reviews",className:"nav-dropdown-link",children:["Client Reviews ",z.jsx("span",{children:"⟶"})]})}),z.jsx("li",{children:z.jsxs(We,{to:"/videos",className:"nav-dropdown-link",children:["Videos & Reels ",z.jsx("span",{children:"⟶"})]})})]})]}),z.jsx("li",{children:z.jsx(We,{to:"/services",className:`nav-link${o==="services"?" active":""}`,children:"Services"})}),z.jsx("li",{children:z.jsx(We,{to:"/portfolio",className:`nav-link${o==="portfolio"?" active":""}`,children:"Gallery"})}),z.jsx("li",{children:z.jsx(We,{to:"/policies",className:`nav-link${o==="policies"?" active":""}`,children:"Policies"})}),z.jsx("li",{children:z.jsx(We,{to:"/contact",className:`nav-link${o==="contact"?" active":""}`,children:"Contact"})})]})}),z.jsx("div",{className:"nav-actions",children:z.jsxs(We,{to:"/book",className:"btn-pill btn-primary",children:[z.jsx("span",{children:"Book Now"}),z.jsx("span",{className:"btn-arrow-circle",children:"↗"})]})})]})})}function Mp(){return z.jsxs("footer",{className:"site-footer",children:[z.jsxs("div",{className:"container",children:[z.jsxs("div",{className:"footer-grid",children:[z.jsxs("div",{children:[z.jsx("div",{className:"footer-brand-name",children:"Hair by Alexis"}),z.jsx("p",{style:{fontSize:"0.92rem",color:"#A99C94",marginBottom:"0.8rem",lineHeight:1.6,fontStyle:"italic"},children:"Healthy Hair. Timeless Beauty. Effortless Confidence."}),z.jsx("p",{style:{fontSize:"0.88rem",color:"#A99C94",marginBottom:"1.5rem",lineHeight:1.6},children:"For over 20 years, I've been helping women embrace their beauty through healthy hair care and personalized styling. I'd love to do the same for you."}),z.jsxs("div",{style:{fontSize:"0.88rem",color:"#D8CCC5"},children:[z.jsx("div",{children:"📍 Charlotte, NC • South End"}),z.jsx("div",{style:{marginTop:"4px"},children:"📞 (704) 891-3420  |  📧 hello@hairbyalexis.com"})]})]}),z.jsxs("div",{children:[z.jsx("div",{style:{fontWeight:700,fontSize:"1rem",color:"white",marginBottom:"1.2rem",textTransform:"uppercase",letterSpacing:"0.08em"},children:"Explore"}),z.jsxs("ul",{className:"footer-nav-list",children:[z.jsx("li",{children:z.jsx(We,{to:"/",children:"Home"})}),z.jsx("li",{children:z.jsx(We,{to:"/about",children:"About Me"})}),z.jsx("li",{children:z.jsx(We,{to:"/services",children:"Appointment Menu"})}),z.jsx("li",{children:z.jsx(We,{to:"/pricing",children:"Services Overview"})}),z.jsx("li",{children:z.jsx(We,{to:"/portfolio",children:"Gallery"})}),z.jsx("li",{children:z.jsx(We,{to:"/book",children:"Book Now"})}),z.jsx("li",{children:z.jsx(We,{to:"/admin",children:"Admin Dashboard"})})]})]}),z.jsxs("div",{children:[z.jsx("div",{style:{fontWeight:700,fontSize:"1rem",color:"white",marginBottom:"1.2rem",textTransform:"uppercase",letterSpacing:"0.08em"},children:"Client Care"}),z.jsxs("ul",{className:"footer-nav-list",children:[z.jsx("li",{children:z.jsx(We,{to:"/policies",children:"Salon Policies"})}),z.jsx("li",{children:z.jsx(We,{to:"/faqs",children:"FAQs"})}),z.jsx("li",{children:z.jsx(We,{to:"/contact",children:"Contact"})})]})]}),z.jsxs("div",{children:[z.jsx("div",{style:{fontWeight:700,fontSize:"1rem",color:"white",marginBottom:"1.2rem",textTransform:"uppercase",letterSpacing:"0.08em"},children:"Connect"}),z.jsx("p",{style:{fontSize:"0.88rem",color:"#A99C94",marginBottom:"1rem"},children:"Follow the latest transformations, tutorials, and appointment openings:"}),z.jsx("div",{style:{display:"flex",gap:"0.8rem",fontSize:"1.2rem",marginBottom:"1.2rem"},children:z.jsx("a",{href:"https://instagram.com",target:"_blank",rel:"noopener noreferrer",style:{color:"#E2D7D0"},children:"📸 Instagram"})}),z.jsxs(We,{to:"/book",className:"btn-pill btn-primary",children:[z.jsx("span",{children:"Book Your Appointment"}),z.jsx("span",{className:"btn-arrow-circle",children:"↗"})]})]})]}),z.jsxs("div",{className:"footer-seo-strip",children:[z.jsx("p",{style:{marginBottom:"0.6rem",fontStyle:"italic"},children:"Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures."}),z.jsx("p",{style:{fontSize:"0.78rem",opacity:.7},children:"© Hair by Alexis. All rights reserved."})]})]}),z.jsx("div",{className:"footer-brand-watermark",children:"HAIR BY ALEXIS"})]})}(function(o){const c={BOOKINGS:"alexis_bookings_v2",SCHEDULE:"alexis_schedule_v2",OVERRIDES:"alexis_date_overrides_v2",PAYMENT:"alexis_payment_config_v1",SERVICES:"alexis_services_v1",ADMIN_PASS:"alexis_admin_pass_v1"},r="alexis_admin_authed_v1",u="alexis2026",m={paypalEnabled:!0,paypalClientId:"",paypalSecret:"",paypalEnv:"sandbox",currency:"USD",cardEnabled:!0,salonPayEnabled:!0,backendApiUrl:"",ghlWebhookUrl:""},p={haircut:{minutes:90,name:"Haircut",displayDuration:"90 min",price:"$95",deposit:"$25",category:"Haircuts & Styling"},"pixie-cut":{minutes:90,name:"Pixie Cut",displayDuration:"90 min",price:"$75",deposit:"None",category:"Haircuts & Styling"},"curl-cut":{minutes:180,name:"Curl Cut",displayDuration:"180 min",price:"$250",deposit:"$25",category:"Haircuts & Styling"},blowdry:{minutes:60,name:"Blowdry",displayDuration:"60 min",price:"$50",deposit:"None",category:"Haircuts & Styling"},"silk-press":{minutes:120,name:"Silk Press",displayDuration:"120 min",price:"$125",deposit:"$25",category:"Haircuts & Styling"},"single-process-color":{minutes:100,name:"Single Process Color",displayDuration:"100 min",price:"$150",deposit:"$25",category:"Color & Highlights"},"hair-gloss-treatment":{minutes:45,name:"Hair Gloss Treatment",displayDuration:"30–45 minutes",price:"$80",deposit:"$25",category:"Color & Highlights"},"face-frame-foil":{minutes:90,name:"Face Frame Foil",displayDuration:"90 min",price:"$150",deposit:"None",category:"Color & Highlights"},"half-head-highlights":{minutes:150,name:"Half Head Highlights",displayDuration:"150 min",price:"$200",deposit:"$25",category:"Color & Highlights"},"full-highlight":{minutes:180,name:"Full Highlight",displayDuration:"3 hours and up",price:"$275",deposit:"$25",category:"Color & Highlights"},"moisturizing-treatment":{minutes:20,name:"Moisturizing Treatment",displayDuration:"20 min",price:"$30",deposit:"None",category:"Treatments"},"cezanne-smoothing":{minutes:180,name:"Cezanne Smoothing Treatment",displayDuration:"3 hours and up",price:"$300",deposit:"$50",category:"Treatments"},"ktip-removal":{minutes:180,name:"K-Tip Removal",displayDuration:"180 min",price:"$250",deposit:"$50",category:"Extensions & Removals"},"sew-in-removal":{minutes:40,name:"Sew In Removal",displayDuration:"40 min",price:"$55",deposit:"None",category:"Extensions & Removals"}},E={"single-process-color":{minutes:130,price:"$200",displayDuration:"130 min"},"face-frame-foil":{minutes:120,price:"$200",displayDuration:"120 min"},"hair-gloss-treatment":{minutes:75,price:"$130",displayDuration:"75 min"},"half-head-highlights":{minutes:180,price:"$250",displayDuration:"180 min"},"full-highlight":{minutes:210,price:"$325",displayDuration:"3.5 hours and up"},"cezanne-smoothing":{minutes:210,price:"$350",displayDuration:"3.5 hours and up"}},A={"signature-haircut":"haircut","signature-curl-cut":"curl-cut","signature-silk-press":"silk-press","full-highlights":"full-highlight","partial-highlights":"half-head-highlights","k-tip-removal":"ktip-removal"},S=[{title:"Haircuts & Styling",slugs:["pixie-cut","haircut","curl-cut","blowdry","silk-press"]},{title:"Color & Highlights",slugs:["single-process-color","hair-gloss-treatment","face-frame-foil","half-head-highlights","full-highlight"]},{title:"Treatments",slugs:["moisturizing-treatment","cezanne-smoothing"]},{title:"Extensions & Removals",slugs:["ktip-removal","sew-in-removal"]}],b={openDays:[2,3,4,5,6],openMin:540,closeMin:1080,stepMin:30};function T(O,H){try{const q=localStorage.getItem(O);return q?JSON.parse(q):H}catch{return H}}function f(O,H){try{localStorage.setItem(O,JSON.stringify(H))}catch{}}function g(O){const H=Number(String(O||"0").replace(/[^0-9.]/g,""));return Number.isFinite(H)?H:0}function $(O){const H=O.getFullYear(),q=String(O.getMonth()+1).padStart(2,"0"),X=String(O.getDate()).padStart(2,"0");return`${H}-${q}-${X}`}function K(O){const[H,q,X]=String(O).split("-").map(Number);return new Date(H,q-1,X)}function R(O){return K(O).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})}function j(O){const H=Math.floor(O/60),q=O%60,X=H>=12?"PM":"AM";return`${H%12===0?12:H%12}:${String(q).padStart(2,"0")} ${X}`}function I(O){if(!O||!O.includes(":"))return null;const[H,q]=O.split(":").map(Number);return!Number.isFinite(H)||!Number.isFinite(q)?null:H*60+q}function ae(O){const H=String(Math.floor(O/60)).padStart(2,"0"),q=String(O%60).padStart(2,"0");return`${H}:${q}`}function ne(){const O=T(c.SCHEDULE,null);return O?{openDays:Array.isArray(O.openDays)?O.openDays:[...b.openDays],openMin:Number.isFinite(O.openMin)?O.openMin:b.openMin,closeMin:Number.isFinite(O.closeMin)?O.closeMin:b.closeMin,stepMin:Number.isFinite(O.stepMin)?O.stepMin:b.stepMin}:{...b,openDays:[...b.openDays]}}function Te(O){f(c.SCHEDULE,O)}function xe(){return T(c.OVERRIDES,{})}function we(O){const q=xe()[O]||{};return{closed:q.closed===!0?!0:q.closed===!1?!1:null,addedSlots:Array.isArray(q.addedSlots)?[...q.addedSlots]:[],blockedSlots:Array.isArray(q.blockedSlots)?[...q.blockedSlots]:[]}}function fe(O,H){const q=xe();q[O]=H,f(c.OVERRIDES,q)}function oe(O){const H=we(O);if(H.closed===!0)return!1;if(H.closed===!1)return!0;const q=ne(),X=K(O).getDay();return q.openDays.includes(X)||H.addedSlots.length>0}function D(O){const H=[],q=new Date;q.setHours(0,0,0,0);for(let X=1;X<=45&&H.length<O;X++){const ve=new Date(q);ve.setDate(q.getDate()+X);const De=$(ve);oe(De)&&H.push(De)}for(;H.length<O;)H.push($(q));return H}function G(){const[O,H,q]=D(3),X=new Date().toISOString();return[{id:"bk_demo_1",refCode:"ALX-482910",status:"pending",createdAt:X,serviceSlug:"curl-cut",serviceName:"Curl Cut",addon:!1,dateISO:O,timeMin:600,minutes:180,displayDuration:"180 min",price:"$250",deposit:"$25",clientName:"Maya Lin",phone:"(704) 555-0192",email:"maya.lin@example.com",texture:"Type 3: Curly / Corkscrew (3A, 3B, 3C)",notes:"First-time curl cut! Wearing hair down and clean as requested.",paymentStatus:"deposit_paid",paymentMethod:"PayPal",amountPaid:25,paypalOrderId:"5O190127TN364715T"},{id:"bk_demo_2",refCode:"ALX-519304",status:"pending",createdAt:X,serviceSlug:"single-process-color",serviceName:"Single Process Color + Haircut",addon:!0,dateISO:H,timeMin:810,minutes:130,displayDuration:"130 min",price:"$200",deposit:"$25",clientName:"Jasmine Carter",phone:"(704) 555-0148",email:"jasmine.carter@example.com",texture:"Type 4: Coily / Kinky (4A, 4B, 4C)",notes:"Looking for warm espresso gloss + trim.",paymentStatus:"unpaid",paymentMethod:"Pay at Salon",amountPaid:0,paypalOrderId:""},{id:"bk_demo_3",refCode:"ALX-603821",status:"approved",createdAt:X,serviceSlug:"silk-press",serviceName:"Silk Press",addon:!1,dateISO:H,timeMin:600,minutes:120,displayDuration:"120 min",price:"$125",deposit:"$25",clientName:"Brianna Brooks",phone:"(980) 555-0177",email:"brianna.brooks@example.com",texture:"Type 4: Coily / Kinky (4A, 4B, 4C)",notes:"Prefers light bounce and minimal heat.",paymentStatus:"paid_in_full",paymentMethod:"PayPal",amountPaid:125,paypalOrderId:"8XY29104AB881203K"},{id:"bk_demo_4",refCode:"ALX-774120",status:"disapproved",createdAt:X,serviceSlug:"blowdry",serviceName:"Blowdry",addon:!1,dateISO:q,timeMin:900,minutes:60,displayDuration:"60 min",price:"$50",deposit:"None",clientName:"Taylor Morgan",phone:"(704) 555-0115",email:"taylor.morgan@example.com",texture:"Type 2: Wavy (2A, 2B, 2C)",notes:"Requested same-day slot outside availability.",paymentStatus:"unpaid",paymentMethod:"Pay at Salon",amountPaid:0,paypalOrderId:""}]}function V(){try{const O=localStorage.getItem(c.BOOKINGS);if(O===null){const H=G();return f(c.BOOKINGS,H),H}return JSON.parse(O)||[]}catch{return[]}}function W(){const O=V(),H=G(),q=new Set(O.map(ve=>ve.id)),X=[...H.filter(ve=>!q.has(ve.id)),...O];return re(X),X}function re(O){f(c.BOOKINGS,O)}function pe(O){try{return`${window.location.origin}/admin?booking=${encodeURIComponent(O)}`}catch{return`/admin?booking=${encodeURIComponent(O)}`}}function ie(O,H){const X=(he().ghlWebhookUrl||"").trim();if(!X||!H)return;const ve={event:O,bookingId:H.id,refCode:H.refCode,status:H.status,clientName:H.clientName,phone:H.phone,email:H.email,serviceName:H.serviceName,dateISO:H.dateISO,time:j(H.timeMin),displayDuration:H.displayDuration,price:H.price,paymentStatus:H.paymentStatus,paymentMethod:H.paymentMethod,amountPaid:H.amountPaid,reviewUrl:pe(H.id)};fetch(X,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ve)}).catch(()=>{})}function U(O){const H=V(),q="ALX-"+Math.floor(1e5+Math.random()*9e5),X={id:"bk_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),refCode:q,status:"pending",createdAt:new Date().toISOString(),...O};return H.unshift(X),re(H),ie("booking.created",X),X}function Z(O,H){const q=V(),X=q.findIndex(De=>De.id===O);return X===-1?null:(q[X].status=H,q[X].updatedAt=new Date().toISOString(),re(q),ie(H==="approved"?"booking.approved":H==="disapproved"?"booking.denied":"booking.updated",q[X]),q[X])}function J(O,H,q){const X=V(),ve=X.findIndex(De=>De.id===O);return ve===-1?null:(X[ve].dateISO=H,X[ve].timeMin=q,X[ve].updatedAt=new Date().toISOString(),re(X),X[ve])}function de(O){const H=V().filter(q=>q.id!==O);re(H)}function F(O,H,q){const X=V().filter(De=>De.dateISO===O&&De.status!=="disapproved"),ve=H+q;return X.some(De=>{const Bt=Number(De.timeMin),mt=Bt+Number(De.minutes||60);return H<mt&&ve>Bt})}function Ce(O){const H=ne(),q=we(O),X=K(O).getDay(),ve=q.closed===!1||q.closed!==!0&&H.openDays.includes(X),De=new Set;if(ve)for(let bt=H.openMin;bt<H.closeMin;bt+=H.stepMin)De.add(bt);q.addedSlots.forEach(bt=>De.add(Number(bt)));const Bt=new Set(q.blockedSlots.map(Number)),mt=new Set(q.addedSlots.map(Number));return Array.from(De).sort((bt,qi)=>bt-qi).map(bt=>({minutes:bt,label:j(bt),isCustom:mt.has(bt),isBlocked:Bt.has(bt),isBooked:F(O,bt,H.stepMin)}))}function ze(O,H){if(!oe(O))return[];const q=ne();we(O);const X=Ce(O),ve=new Date,De=$(ve),Bt=ve.getHours()*60+ve.getMinutes();return X.filter(mt=>!(mt.isBlocked||!mt.isCustom&&mt.minutes+H>q.closeMin||O===De&&mt.minutes<=Bt+60)).map(mt=>({minutes:mt.minutes,label:mt.label,booked:F(O,mt.minutes,H)}))}function Fe(O,H){const q=we(O);q.addedSlots.includes(H)||q.addedSlots.push(H),q.blockedSlots=q.blockedSlots.filter(X=>X!==H),q.closed===!0&&(q.closed=!1),fe(O,q)}function h(O,H,q){const X=we(O);X.addedSlots.includes(H)?X.addedSlots=X.addedSlots.filter(ve=>ve!==H):X.blockedSlots.includes(H)||X.blockedSlots.push(H),X.addedSlots.includes(q)||X.addedSlots.push(q),X.blockedSlots=X.blockedSlots.filter(ve=>ve!==q),fe(O,X)}function Y(O,H){const q=we(O);q.blockedSlots.includes(H)?q.blockedSlots=q.blockedSlots.filter(X=>X!==H):q.blockedSlots.push(H),fe(O,q)}function ee(O,H){const q=we(O);q.addedSlots.includes(H)?q.addedSlots=q.addedSlots.filter(X=>X!==H):q.blockedSlots.includes(H)||q.blockedSlots.push(H),fe(O,q)}function le(O){const H=we(O),q=oe(O);H.closed=!!q,fe(O,H)}function he(){const O=T(c.PAYMENT,null);return{...m,...O||{}}}function Se(O){f(c.PAYMENT,{...m,...O||{}})}function ye(){const O={};return Object.entries(p).forEach(([H,q])=>{O[H]={slug:H,...q,haircutAddon:!!E[H]}}),O}function te(){const O=T(c.SERVICES,null);return!O||typeof O!="object"||Array.isArray(O)?ye():O}function ce(O){f(c.SERVICES,O)}function ke(){const O=te(),H=S.map(ve=>ve.title),q=new Map;H.forEach(ve=>q.set(ve,[])),Object.entries(O).forEach(([ve,De])=>{const Bt=(De.category||"Other Services").trim();q.has(Bt)||q.set(Bt,[]),q.get(Bt).push(ve)});const X=[];return q.forEach((ve,De)=>{ve.length>0&&X.push({title:De,slugs:ve})}),X}function Le(O){return String(O||"service").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"service"}function Xe(O){const H=String(O||"").trim();return H?H.startsWith("$")?H:`$${H}`:"$0"}function Ze(O){const H=te(),q=Le(O.name);let X=q,ve=2;for(;H[X];)X=`${q}-${ve++}`;const De=Math.max(15,Number(O.minutes)||60),Bt=(O.displayDuration||"").trim()||`${De} min`,mt=(O.deposit||"").trim()||"None";return H[X]={slug:X,name:String(O.name||"").trim(),category:String(O.category||"Haircuts & Styling").trim(),minutes:De,displayDuration:Bt,price:Xe(O.price),deposit:mt.toLowerCase()==="none"?"None":Xe(mt),haircutAddon:!!O.haircutAddon},ce(H),H[X]}function Ue(O,H){const q=te();if(!q[O])return null;const X=Math.max(15,Number(H.minutes)||q[O].minutes),ve=(H.displayDuration||"").trim()||`${X} min`,De=(H.deposit||"").trim()||"None";return q[O]={...q[O],name:String(H.name??q[O].name).trim(),category:String(H.category??q[O].category).trim(),minutes:X,displayDuration:ve,price:Xe(H.price??q[O].price),deposit:De.toLowerCase()==="none"?"None":Xe(De),haircutAddon:typeof H.haircutAddon=="boolean"?H.haircutAddon:!!q[O].haircutAddon},ce(q),q[O]}function Oe(O){const H=te();H[O]&&(delete H[O],ce(H))}function ut(){const O=ye();return ce(O),O}function dt(O){let H=2166136261;const q=String(O||"");for(let X=0;X<q.length;X++)H^=q.charCodeAt(X),H=Math.imul(H,16777619);return"h_"+(H>>>0).toString(16)}function yt(){try{return localStorage.getItem(c.ADMIN_PASS)||dt(u)}catch{return dt(u)}}function ra(O){const H=dt(O)===yt();if(H)try{sessionStorage.setItem(r,"true")}catch{}return H}function Da(O){try{localStorage.setItem(c.ADMIN_PASS,dt(O))}catch{}}function Ut(){try{return sessionStorage.getItem(r)==="true"}catch{return!1}}function Ka(){try{sessionStorage.removeItem(r)}catch{}}o.AlexisBookingStore={SERVICES:p,HAIRCUT_ADDONS:E,SLUG_ALIASES:A,SERVICE_GROUPS:S,parsePriceNumber:g,toISODate:$,parseISODate:K,formatDisplayDate:R,formatTime:j,timeInputToMinutes:I,minutesToTimeInput:ae,getScheduleConfig:ne,saveScheduleConfig:Te,getPaymentConfig:he,savePaymentConfig:Se,getServices:te,getServiceGroups:ke,addService:Ze,updateService:Ue,deleteService:Oe,resetDefaultServices:ut,getDateOverride:we,isDateOpen:oe,getBookings:V,seedDemoBookings:W,getBookingReviewUrl:pe,addBooking:U,updateBookingStatus:Z,rescheduleBooking:J,deleteBooking:de,getRawSlotsForDate:Ce,getAvailableSlotsForService:ze,addCustomSlot:Fe,editSlotTime:h,toggleSlotBlocked:Y,removeSlot:ee,toggleDateClosed:le,verifyAdminPassword:ra,setAdminPassword:Da,isAdminAuthenticated:Ut,logoutAdmin:Ka}})(window);const Q=window.AlexisBookingStore;(function(){if(!Q){console.error("AlexisBookingStore is required before custom-booking.js");return}const o=["January","February","March","April","May","June","July","August","September","October","November","December"],c=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],r={viewYear:new Date().getFullYear(),viewMonth:new Date().getMonth(),selectedDateISO:null,selectedTimeMin:null,step:"calendar",paymentChoice:"salon",earlyMethod:"paypal",draft:{name:"",phone:"",email:"",texture:"Type 4: Coily / Kinky (4A, 4B, 4C)",notes:"",policy:!1},confirmation:null};let u="";function m(D){if(!D)return"";const G=String(D).trim().toLowerCase();return Q.SLUG_ALIASES[G]||G}function p(D){var V;return!!((V=Q.getServices()[m(D)])!=null&&V.haircutAddon)}function E(D,G){var ie,U,Z;const V=m(D);if(!V)return{valid:!1};const re=Q.getServices()[V];if(!re)return{valid:!1,slug:V};if((String(G??"").trim().toLowerCase()==="yes"||G===!0)&&re.haircutAddon){const J=Q.HAIRCUT_ADDONS[V],de=Number(re.minutes)||60,F=Q.parsePriceNumber(re.price),Ce=J&&de===((ie=Q.SERVICES[V])==null?void 0:ie.minutes)?J.minutes:de+30,ze=J&&F===Q.parsePriceNumber((U=Q.SERVICES[V])==null?void 0:U.price)?J.price:`$${F+50}`,Fe=J&&de===((Z=Q.SERVICES[V])==null?void 0:Z.minutes)?J.displayDuration:`${Ce} min`;return{valid:!0,slug:V,name:re.name,addon:!0,minutes:Ce,price:ze,displayDuration:Fe,deposit:re.deposit}}return{valid:!0,slug:V,name:re.name,addon:!1,minutes:Number(re.minutes)||60,price:re.price,displayDuration:re.displayDuration,deposit:re.deposit}}function A(){const D=new URLSearchParams(window.location.search);return{service:(D.get("service")||"").trim(),haircut:(D.get("haircut")||"").trim()}}function S(D,G){const V=new URL(window.location.href);return V.search="",D&&(V.searchParams.set("service",D),G&&V.searchParams.set("haircut","yes")),V.pathname+V.search}function b(D,G){window.history.pushState({},"",S(D,G)),r.step="calendar",r.selectedTimeMin=null,r.paymentChoice="salon",r.confirmation=null,oe(),window.scrollTo({top:0,behavior:"smooth"})}function T(){const D=new Date;D.setHours(0,0,0,0);for(let G=0;G<60;G++){const V=new Date(D);V.setDate(D.getDate()+G);const W=Q.toISODate(V);if(Q.isDateOpen(W))return W}return Q.toISODate(D)}function f(){const D=new Date;if(D.setHours(0,0,0,0),r.selectedDateISO&&Q.parseISODate(r.selectedDateISO)>=D&&Q.isDateOpen(r.selectedDateISO))return;const G=T(),V=Q.parseISODate(G);r.selectedDateISO=G,r.viewYear=V.getFullYear(),r.viewMonth=V.getMonth()}function g(){const D=Q.getServices();return`
      <div class="fostio-selector-wrap">
        <div class="fostio-selector-intro">
          <h1 class="heading-lg">Choose Your Service</h1>
          <p class="text-sub">Select a service to view live availability and reserve your appointment with Hair by Alexis.</p>
        </div>
        <div class="fostio-selector-grid">${Q.getServiceGroups().map(W=>{const re=W.slugs.map(pe=>{const ie=D[pe];if(!ie)return"";const U=ie.haircutAddon?'<span class="fostio-selector-addon-hint">Add a Haircut — $50 available</span>':"";return`
            <li class="fostio-selector-item" data-service-slug="${pe}">
              <div class="fostio-selector-item-info">
                <span class="fostio-selector-name">${ae(ie.name)}</span>
                <span class="fostio-selector-meta">${ae(ie.displayDuration)} • ${ae(ie.price)}</span>
                ${U}
              </div>
              <a class="fostio-selector-choose-btn" href="${S(pe,!1)}" data-custom-choose="${pe}">Choose</a>
            </li>
          `}).join("");return`
        <div class="fostio-selector-group">
          <h3 class="fostio-selector-group-title">${W.title}</h3>
          <ul class="fostio-selector-list">${re}</ul>
        </div>
      `}).join("")}</div>
      </div>
    `}function $(D){const G=p(D.slug)?`
        <button type="button" class="fostio-summary-haircut-toggle" data-haircut-active="${D.addon?"true":"false"}" aria-pressed="${D.addon?"true":"false"}">
          <span class="fostio-summary-haircut-box" aria-hidden="true">${D.addon?"✓":""}</span>
          <span class="fostio-summary-haircut-label">${D.addon?"Haircut add-on included — Unselect":"Add a Haircut — $50"}</span>
        </button>
      `:"";return`
      <div class="fostio-summary" data-service-slug="${D.slug}">
        <div class="fostio-summary-main">
          <div class="fostio-summary-service">
            <span class="fostio-summary-label">Selected service</span>
            <span class="fostio-summary-name">${D.name}${D.addon?" + Haircut":""}</span>
          </div>
          <div class="fostio-summary-stats">
            <div class="fostio-summary-stat">
              <span class="fostio-summary-label">Total</span>
              <span class="fostio-summary-value">${D.price}</span>
            </div>
            <div class="fostio-summary-stat">
              <span class="fostio-summary-label">Reserved time</span>
              <span class="fostio-summary-value">${D.displayDuration}</span>
            </div>
          </div>
        </div>
        <div class="fostio-summary-actions">
          <a class="fostio-summary-change" href="${S("",!1)}" data-custom-change>Change service</a>
          ${G}
        </div>
      </div>
    `}function K(D){f();const G=new Date;G.setHours(0,0,0,0);const V=Q.toISODate(G),W=Q.getScheduleConfig(),pe=new Date(r.viewYear,r.viewMonth,1).getDay(),ie=new Date(r.viewYear,r.viewMonth+1,0).getDate(),U=r.viewYear===G.getFullYear()&&r.viewMonth===G.getMonth();let Z="";for(let F=0;F<pe;F++)Z+='<span class="custom-cal-day empty" aria-hidden="true"></span>';for(let F=1;F<=ie;F++){const Ce=new Date(r.viewYear,r.viewMonth,F),ze=Q.toISODate(Ce),Fe=Ce<G,h=Q.isDateOpen(ze),Y=Fe||!h,ee=ze===r.selectedDateISO;Z+=`
        <button
          type="button"
          class="custom-cal-day${ee?" selected":""}${ze===V?" today":""}"
          data-cal-date="${ze}"
          ${Y?"disabled":""}
          aria-label="${Q.formatDisplayDate(ze)}"
          aria-pressed="${ee?"true":"false"}"
        >${F}</button>
      `}const J=Q.getAvailableSlotsForService(r.selectedDateISO,D.minutes),de=J.length?J.map(F=>{const Ce=r.selectedTimeMin===F.minutes;return`
              <button
                type="button"
                class="custom-slot-btn${Ce?" selected":""}"
                data-cal-slot="${F.minutes}"
                ${F.booked?"disabled":""}
                aria-pressed="${Ce?"true":"false"}"
              >${F.label}</button>
            `}).join(""):`<div class="custom-slots-empty">No remaining slots on this date for a ${D.displayDuration} service. Please pick another day.</div>`;return`
      <div class="custom-cal-card">
        <div class="custom-cal-grid">
          <div class="custom-cal-left">
            <div class="custom-cal-header">
              <div class="custom-cal-month">${o[r.viewMonth]} ${r.viewYear}</div>
              <div class="custom-cal-nav">
                <button type="button" class="custom-cal-nav-btn" data-cal-prev ${U?"disabled":""} aria-label="Previous month">‹</button>
                <button type="button" class="custom-cal-nav-btn" data-cal-next aria-label="Next month">›</button>
              </div>
            </div>
            <div class="custom-cal-weekdays">
              ${c.map(F=>`<span class="custom-cal-weekday">${F}</span>`).join("")}
            </div>
            <div class="custom-cal-days">${Z}</div>
            <div class="custom-cal-hours-note">
              <span>Hours: ${Q.formatTime(W.openMin)} – ${Q.formatTime(W.closeMin)}</span>
              <span>Admin-managed availability</span>
            </div>
          </div>

          <div class="custom-cal-right">
            <div>
              <div class="custom-slots-header">
                <div class="custom-slots-date">${Q.formatDisplayDate(r.selectedDateISO)}</div>
                <div class="custom-slots-tz">Eastern Time (Charlotte, NC) • ${D.displayDuration}</div>
              </div>
              <div class="custom-slots-list">${de}</div>
            </div>

            <div class="custom-cal-actions">
              <button type="button" class="btn-pill btn-primary" data-cal-continue ${r.selectedTimeMin===null?"disabled":""}>
                <span>Continue to Your Details</span>
                <span class="btn-arrow-circle">⟶</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `}function R(){var G,V,W,re,pe;const D=document.getElementById("cb-name");D&&(r.draft={name:D.value||"",phone:((G=document.getElementById("cb-phone"))==null?void 0:G.value)||"",email:((V=document.getElementById("cb-email"))==null?void 0:V.value)||"",texture:((W=document.getElementById("cb-texture"))==null?void 0:W.value)||r.draft.texture,notes:((re=document.getElementById("cb-notes"))==null?void 0:re.value)||"",policy:!!((pe=document.getElementById("cb-policy"))!=null&&pe.checked)})}function j(D){const G=Q.getPaymentConfig(),V=`${D.name}${D.addon?" + Haircut":""}`,W=D.deposit&&D.deposit!=="None",re=Q.parsePriceNumber(D.deposit),pe=Q.parsePriceNumber(D.price),ie=G.paypalEnabled||G.cardEnabled;!G.salonPayEnabled&&r.paymentChoice==="salon"&&ie&&(r.paymentChoice=W?"deposit":"full"),r.earlyMethod==="paypal"&&!G.paypalEnabled&&G.cardEnabled?r.earlyMethod="card":r.earlyMethod==="card"&&!G.cardEnabled&&G.paypalEnabled&&(r.earlyMethod="paypal");const U=(r.paymentChoice==="deposit"||r.paymentChoice==="full")&&ie,J=`$${r.paymentChoice==="full"?pe:r.paymentChoice==="deposit"&&W?re:0}`,de=U&&r.earlyMethod==="paypal"&&G.paypalEnabled,F=U&&r.earlyMethod==="card"&&G.cardEnabled,Ce=!!(G.paypalClientId&&G.paypalClientId.trim());return`
      <div class="custom-cal-card custom-form-card">
        <div class="custom-form-header">
          <div>
            <h2 class="heading-md" style="margin-bottom: 0.25rem;">Your Details & Payment</h2>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Complete your information and optionally pay your deposit or full total early.</p>
          </div>
          <div class="custom-form-pill">
            <strong>${V}</strong> (${D.price})<br>
            <span>${Q.formatDisplayDate(r.selectedDateISO)} at ${Q.formatTime(r.selectedTimeMin)}</span>
          </div>
        </div>

        <form id="custom-booking-form" novalidate>
          <div class="custom-form-grid">
            <div class="form-group">
              <label class="form-label" for="cb-name">Full Name *</label>
              <input type="text" id="cb-name" class="form-input" placeholder="e.g. Maya Lin" value="${ae(r.draft.name)}" required>
            </div>

            <div class="form-group">
              <label class="form-label" for="cb-phone">Phone Number *</label>
              <input type="tel" id="cb-phone" class="form-input" placeholder="(704) 555-0199" value="${ae(r.draft.phone)}" required>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="cb-email">Email Address *</label>
              <input type="email" id="cb-email" class="form-input" placeholder="maya@example.com" value="${ae(r.draft.email)}" required>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="cb-texture">Natural Hair Texture / Pattern</label>
              <select id="cb-texture" class="form-select">
                ${["Type 4: Coily / Kinky (4A, 4B, 4C)","Type 3: Curly / Corkscrew (3A, 3B, 3C)","Type 2: Wavy (2A, 2B, 2C)","Type 1: Straight","Locs / Interlocked"].map(ze=>`<option value="${ze}" ${r.draft.texture===ze?"selected":""}>${ze}</option>`).join("")}
              </select>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="cb-notes">Hair History, Allergies, or Notes (Optional)</label>
              <textarea id="cb-notes" class="form-textarea" rows="3" placeholder="Tell Alexis about any color history, scalp sensitivities, or goals...">${ae(r.draft.notes)}</textarea>
            </div>

            <!-- Payment Amount Choice -->
            <div class="form-group custom-form-full">
              <label class="form-label">Payment Option</label>
              <div class="custom-pay-options">
                ${G.salonPayEnabled?`<label class="custom-pay-option${r.paymentChoice==="salon"?" active":""}">
                        <input type="radio" name="cb-pay-choice" value="salon" ${r.paymentChoice==="salon"?"checked":""}>
                        <div>
                          <strong>Pay at Salon</strong>
                          <span>$0 due now — pay at checkout</span>
                        </div>
                      </label>`:""}
                ${W&&ie?`<label class="custom-pay-option${r.paymentChoice==="deposit"?" active":""}">
                        <input type="radio" name="cb-pay-choice" value="deposit" ${r.paymentChoice==="deposit"?"checked":""}>
                        <div>
                          <strong>Pay Deposit Early</strong>
                          <span>${D.deposit} due today</span>
                        </div>
                      </label>`:""}
                ${ie?`<label class="custom-pay-option${r.paymentChoice==="full"?" active":""}">
                        <input type="radio" name="cb-pay-choice" value="full" ${r.paymentChoice==="full"?"checked":""}>
                        <div>
                          <strong>Pay Full Amount Early</strong>
                          <span>${D.price} due today</span>
                        </div>
                      </label>`:""}
              </div>
            </div>

            ${U?`
              <div class="custom-form-full custom-card-box">
                <div class="custom-card-box-head">
                  <strong>Choose Early Payment Method</strong>
                  <span class="custom-card-due">Due Now: ${J} (${G.currency||"USD"})</span>
                </div>

                <div class="custom-pay-options" style="margin-top: 0.9rem;">
                  ${G.paypalEnabled?`<label class="custom-pay-option${r.earlyMethod==="paypal"?" active":""}">
                          <input type="radio" name="cb-early-method" value="paypal" ${r.earlyMethod==="paypal"?"checked":""}>
                          <div>
                            <strong>PayPal</strong>
                            <span>Pay securely with PayPal</span>
                          </div>
                        </label>`:""}
                  ${G.cardEnabled?`<label class="custom-pay-option${r.earlyMethod==="card"?" active":""}">
                          <input type="radio" name="cb-early-method" value="card" ${r.earlyMethod==="card"?"checked":""}>
                          <div>
                            <strong>Credit / Debit Card</strong>
                            <span>Enter card details below</span>
                          </div>
                        </label>`:""}
                </div>

                ${de?`
                  <div style="margin-top: 1rem;">
                    ${Ce?`<div id="paypal-button-container"></div>
                           <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.5rem;">Fill in your details and check the policy box above, then click PayPal to complete payment.</p>`:`<div style="padding: 0.9rem 1rem; border-radius: 10px; background: #fff4e5; border: 1px solid #f0c36d; color: #7a4b00; font-size: 0.86rem;">
                            PayPal Client ID is not configured yet. Go to <a href="admin.html" style="text-decoration: underline; font-weight: 600;">Admin Dashboard → Payment &amp; API Settings</a> to enter your PayPal API Client ID.
                          </div>`}
                  </div>
                  `:""}

                ${F?`
                  <div class="custom-form-grid" style="margin-top: 0.9rem;">
                    <div class="form-group custom-form-full">
                      <label class="form-label" for="cb-card-name">Name on Card *</label>
                      <input type="text" id="cb-card-name" class="form-input" placeholder="Maya Lin">
                    </div>
                    <div class="form-group custom-form-full">
                      <label class="form-label" for="cb-card-num">Card Number *</label>
                      <input type="text" id="cb-card-num" class="form-input" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456">
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="cb-card-exp">Expiry (MM/YY) *</label>
                      <input type="text" id="cb-card-exp" class="form-input" maxlength="5" placeholder="08/28">
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="cb-card-cvc">CVC *</label>
                      <input type="text" id="cb-card-cvc" class="form-input" inputmode="numeric" maxlength="4" placeholder="123">
                    </div>
                  </div>
                  `:""}
              </div>
              `:""}

            <div class="custom-form-full">
              <label class="custom-policy-check">
                <input type="checkbox" id="cb-policy" ${r.draft.policy?"checked":""} required>
                <span>I understand that my appointment is <strong>pending salon approval</strong> and cancellations require <strong>48 hours notice</strong>.</span>
              </label>
            </div>
          </div>

          <div id="cb-error" class="custom-form-error" style="display: none;"></div>

          <div class="custom-form-footer">
            <button type="button" class="btn-pill btn-secondary" data-cal-back>← Change Date & Time</button>
            ${de?'<span style="font-size: 0.84rem; color: var(--text-muted);">Complete payment using the PayPal button above.</span>':`<button type="submit" class="btn-pill btn-primary">
                    <span>${U?`Pay ${J} & Request Booking`:"Request Appointment"}</span>
                    <span class="btn-arrow-circle">✓</span>
                  </button>`}
          </div>
        </form>
      </div>
    `}function I(D){const G=D.paymentStatus==="paid_in_full"?`Paid in Full ($${D.amountPaid})`:D.paymentStatus==="deposit_paid"?`Deposit Paid ($${D.amountPaid})`:"Pay at Salon ($0 paid online)";return`
      <div class="custom-confirm-card">
        <div class="custom-confirm-badge">✓</div>
        <div class="custom-confirm-ref">REFERENCE #${D.refCode} • PENDING APPROVAL</div>
        <h2 class="heading-lg" style="margin-bottom: 0.5rem;">Booking Request Submitted</h2>
        <p style="font-size: 0.96rem; color: var(--text-muted); margin-bottom: 1.6rem;">
          Thank you, <strong>${ae(D.clientName)}</strong>. Your request has been sent to the admin dashboard for approval.
        </p>

        <div class="custom-confirm-details">
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Service</span>
            <strong>${ae(D.serviceName)}</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Date</span>
            <strong>${Q.formatDisplayDate(D.dateISO)}</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Time</span>
            <strong>${Q.formatTime(D.timeMin)} (${D.displayDuration})</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Payment</span>
            <strong>${G}</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Status</span>
            <strong style="color: var(--accent-rose-dark);">Pending Admin Approval</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Location</span>
            <strong>2205 South Blvd, Suite 104, Charlotte, NC</strong>
          </div>
        </div>

        <div class="custom-confirm-actions">
          <button type="button" class="btn-pill btn-secondary" data-cal-ics>📅 Add to Calendar (.ics)</button>
          <a href="/admin" class="btn-pill btn-secondary">Open Admin Dashboard</a>
          <a href="${S("",!1)}" class="btn-pill btn-primary" data-custom-change>Book Another Service</a>
        </div>
      </div>
    `}function ae(D){return String(D).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ne(D){const G=Q.parseISODate(D.dateISO);G.setHours(Math.floor(D.timeMin/60),D.timeMin%60,0,0);const V=new Date(G.getTime()+D.minutes*6e4),W=Z=>Z.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z",re=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Hair by Alexis//Booking//EN","BEGIN:VEVENT",`UID:${D.refCode}@hairbyalexis.com`,`DTSTAMP:${W(new Date)}`,`DTSTART:${W(G)}`,`DTEND:${W(V)}`,`SUMMARY:${D.serviceName} - Hair by Alexis`,"LOCATION:2205 South Blvd, Suite 104, Charlotte, NC 28203",`DESCRIPTION:Reference #${D.refCode}. Total: ${D.price}.`,"END:VEVENT","END:VCALENDAR"].join(`\r
`),pe=new Blob([re],{type:"text/calendar;charset=utf-8"}),ie=URL.createObjectURL(pe),U=document.createElement("a");U.href=ie,U.download=`hair-by-alexis-${D.refCode.toLowerCase()}.ics`,document.body.appendChild(U),U.click(),U.remove(),URL.revokeObjectURL(ie)}function Te(D,G){const V=`${D}_${G}`;if(window.paypal&&u===V)return Promise.resolve(window.paypal);const W=document.querySelector("script[data-paypal-sdk]");return W&&W.remove(),new Promise((re,pe)=>{const ie=document.createElement("script");ie.src=`https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(D)}&currency=${encodeURIComponent(G)}`,ie.setAttribute("data-paypal-sdk","true"),ie.async=!0,ie.onload=()=>{u=V,re(window.paypal)},ie.onerror=()=>pe(new Error("Failed to load PayPal SDK. Check your Client ID.")),document.body.appendChild(ie)})}function xe(){var ie,U,Z,J,de,F;const D=((ie=document.getElementById("cb-name"))==null?void 0:ie.value.trim())||"",G=((U=document.getElementById("cb-phone"))==null?void 0:U.value.trim())||"",V=((Z=document.getElementById("cb-email"))==null?void 0:Z.value.trim())||"",W=((J=document.getElementById("cb-policy"))==null?void 0:J.checked)||!1,re=document.getElementById("cb-error"),pe=Ce=>{re&&(re.textContent=Ce,re.style.display="block")};return!D||!G||!V||!V.includes("@")?(pe("Please enter your full name, phone number, and a valid email address."),null):W?(re&&(re.style.display="none"),{name:D,phone:G,email:V,texture:((de=document.getElementById("cb-texture"))==null?void 0:de.value)||"",notes:((F=document.getElementById("cb-notes"))==null?void 0:F.value.trim())||""}):(pe("Please acknowledge the 48-hour cancellation policy to continue."),null)}function we(D,G,V){const W=Q.addBooking({serviceSlug:D.slug,serviceName:`${D.name}${D.addon?" + Haircut":""}`,addon:D.addon,dateISO:r.selectedDateISO,timeMin:r.selectedTimeMin,minutes:D.minutes,displayDuration:D.displayDuration,price:D.price,deposit:D.deposit,clientName:G.name,phone:G.phone,email:G.email,texture:G.texture,notes:G.notes,paymentStatus:V.paymentStatus,paymentMethod:V.paymentMethod,amountPaid:V.amountPaid,paypalOrderId:V.paypalOrderId||""}),re=Q.getPaymentConfig();re.backendApiUrl&&fetch(re.backendApiUrl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(W)}).catch(()=>{}),r.confirmation=W,r.step="confirmed",oe(),window.scrollTo({top:0,behavior:"smooth"})}function fe(D){const G=document.getElementById("paypal-button-container");if(!G)return;const V=Q.getPaymentConfig(),W=(V.paypalClientId||"").trim();if(!W)return;const re=Q.parsePriceNumber(D.price),pe=Q.parsePriceNumber(D.deposit),ie=r.paymentChoice==="full"?"paid_in_full":"deposit_paid",U=ie==="paid_in_full"?re:pe,Z=V.currency||"USD";Te(W,Z).then(J=>{document.getElementById("paypal-button-container")&&(G.innerHTML="",J.Buttons({style:{layout:"vertical",color:"gold",shape:"rect",label:"paypal"},onClick:(de,F)=>xe()?F.resolve():F.reject(),createOrder:(de,F)=>F.order.create({purchase_units:[{description:`${D.name}${D.addon?" + Haircut":""} (${ie==="paid_in_full"?"Full Payment":"Deposit"})`,amount:{currency_code:Z,value:U.toFixed(2)}}]}),onApprove:(de,F)=>F.order.capture().then(Ce=>{const ze=xe()||r.draft;we(D,ze,{paymentStatus:ie,paymentMethod:"PayPal",amountPaid:U,paypalOrderId:(Ce==null?void 0:Ce.id)||""})}),onError:()=>{const de=document.getElementById("cb-error");de&&(de.textContent="PayPal checkout encountered an error. Please verify your PayPal Client ID in Admin Dashboard.",de.style.display="block")}}).render("#paypal-button-container"))}).catch(J=>{G.innerHTML=`<div class="custom-form-error">${ae(J.message)}</div>`})}function oe(){const D=document.getElementById("fostio-booking-root");if(!D)return;const{service:G,haircut:V}=A(),W=E(G,V);if(!W.valid){D.innerHTML=g();return}if(r.step==="confirmed"&&r.confirmation){D.innerHTML=I(r.confirmation);return}const re=r.step==="details"?j(W):K(W);D.innerHTML=$(W)+re,r.step==="details"&&fe(W)}document.addEventListener("change",D=>{var G,V;if(((G=D.target)==null?void 0:G.name)==="cb-pay-choice"){R(),r.paymentChoice=D.target.value,oe();return}((V=D.target)==null?void 0:V.name)==="cb-early-method"&&(R(),r.earlyMethod=D.target.value,oe())}),document.addEventListener("input",D=>{var G,V;if(((G=D.target)==null?void 0:G.id)==="cb-card-num"){const W=D.target.value.replace(/\D/g,"").slice(0,16);D.target.value=W.replace(/(.{4})/g,"$1 ").trim()}if(((V=D.target)==null?void 0:V.id)==="cb-card-exp"){const W=D.target.value.replace(/\D/g,"").slice(0,4);D.target.value=W.length>2?`${W.slice(0,2)}/${W.slice(2)}`:W}}),document.addEventListener("click",D=>{var ie,U,Z,J,de,F,Ce,ze,Fe,h,Y,ee,le,he,Se,ye,te,ce,ke,Le,Xe;const G=(U=(ie=D.target)==null?void 0:ie.closest)==null?void 0:U.call(ie,"[data-custom-choose]");if(G){D.preventDefault(),b(G.getAttribute("data-custom-choose"),!1);return}if((J=(Z=D.target)==null?void 0:Z.closest)==null?void 0:J.call(Z,"[data-custom-change]")){D.preventDefault(),b("",!1);return}const W=(F=(de=D.target)==null?void 0:de.closest)==null?void 0:F.call(de,".fostio-summary-haircut-toggle");if(W){const Ze=(Ce=W.closest(".fostio-summary"))==null?void 0:Ce.getAttribute("data-service-slug");if(!Ze)return;const Ue=W.getAttribute("aria-pressed")==="true";window.history.pushState({},"",S(Ze,!Ue)),r.selectedTimeMin=null,oe();return}if((Fe=(ze=D.target)==null?void 0:ze.closest)!=null&&Fe.call(ze,"[data-cal-prev]")){r.viewMonth-=1,r.viewMonth<0&&(r.viewMonth=11,r.viewYear-=1),oe();return}if((Y=(h=D.target)==null?void 0:h.closest)!=null&&Y.call(h,"[data-cal-next]")){r.viewMonth+=1,r.viewMonth>11&&(r.viewMonth=0,r.viewYear+=1),oe();return}const re=(le=(ee=D.target)==null?void 0:ee.closest)==null?void 0:le.call(ee,"[data-cal-date]");if(re&&!re.disabled){r.selectedDateISO=re.getAttribute("data-cal-date"),r.selectedTimeMin=null,oe();return}const pe=(Se=(he=D.target)==null?void 0:he.closest)==null?void 0:Se.call(he,"[data-cal-slot]");if(pe&&!pe.disabled){r.selectedTimeMin=Number(pe.getAttribute("data-cal-slot")),oe();return}if((te=(ye=D.target)==null?void 0:ye.closest)!=null&&te.call(ye,"[data-cal-continue]")){r.selectedDateISO&&r.selectedTimeMin!==null&&(r.step="details",oe(),window.scrollTo({top:0,behavior:"smooth"}));return}if((ke=(ce=D.target)==null?void 0:ce.closest)!=null&&ke.call(ce,"[data-cal-back]")){r.step="calendar",oe();return}(Xe=(Le=D.target)==null?void 0:Le.closest)!=null&&Xe.call(Le,"[data-cal-ics]")&&r.confirmation&&ne(r.confirmation)}),document.addEventListener("submit",D=>{var Fe,h,Y,ee,le;if(((Fe=D.target)==null?void 0:Fe.id)!=="custom-booking-form")return;D.preventDefault();const G=xe();if(!G)return;const V=Q.getPaymentConfig(),re=(r.paymentChoice==="deposit"||r.paymentChoice==="full")&&(V.paypalEnabled||V.cardEnabled)&&r.earlyMethod==="card"&&V.cardEnabled,pe=document.getElementById("cb-error");if(re){const he=((h=document.getElementById("cb-card-name"))==null?void 0:h.value.trim())||"",Se=(((Y=document.getElementById("cb-card-num"))==null?void 0:Y.value)||"").replace(/\s+/g,""),ye=((ee=document.getElementById("cb-card-exp"))==null?void 0:ee.value.trim())||"",te=((le=document.getElementById("cb-card-cvc"))==null?void 0:le.value.trim())||"";if(!he||Se.length<13||!/^\d{2}\/\d{2}$/.test(ye)||te.length<3){pe&&(pe.textContent="Please enter valid early payment card details (name, card number, MM/YY, and CVC).",pe.style.display="block");return}}const{service:ie,haircut:U}=A(),Z=E(ie,U);if(!Z.valid||!r.selectedDateISO||r.selectedTimeMin===null)return;const J=Q.parsePriceNumber(Z.price),de=Q.parsePriceNumber(Z.deposit),F=r.paymentChoice==="full"?"paid_in_full":r.paymentChoice==="deposit"?"deposit_paid":"unpaid";we(Z,G,{paymentStatus:F,paymentMethod:re?"Card (Early Payment)":"Pay at Salon",amountPaid:F==="paid_in_full"?J:F==="deposit_paid"?de:0})}),window.addEventListener("popstate",()=>{r.step="calendar",r.selectedTimeMin=null,r.paymentChoice="salon",r.confirmation=null,oe()}),window.addEventListener("storage",()=>{document.getElementById("fostio-booking-root")&&r.step==="calendar"&&oe()}),window.__alexisRenderBooking=oe,document.getElementById("fostio-booking-root")&&oe()})();function E0(){window.__alexisRenderBooking&&window.__alexisRenderBooking()}function ou(){const o=ya();return M.useEffect(()=>{window.scrollTo(0,0),E0()},[o.pathname,o.search]),z.jsxs(z.Fragment,{children:[z.jsx(Hp,{}),z.jsx("main",{id:"view-book-calendar",className:"page-view",children:z.jsx("div",{className:"container section-spacing-sm",children:z.jsx("div",{id:"fostio-booking-root"})})}),z.jsx(Mp,{})]})}(function(){if(!Q){console.error("AlexisBookingStore is required before admin-dashboard.js");return}const o=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],c={tab:"bookings",filter:"pending",search:"",selectedDateISO:Q.toISODate(new Date),editingBookingId:null,expandedBookingId:null,copiedBookingId:null,editingSlotMin:null,editingServiceSlug:null,serviceNotice:"",paymentSavedNotice:!1,authError:"",passwordNotice:"",passwordError:""};function r(f){return String(f??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function u(f){const g=f.filter(R=>R.status==="pending").length,$=f.filter(R=>R.status==="approved").length,K=f.filter(R=>R.status!=="disapproved").reduce((R,j)=>R+Number(j.amountPaid||0),0);return`
      <div class="admin-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Pending Approval</div>
          <div class="admin-kpi-value" style="color: #a65b00;">${g}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Approved Bookings</div>
          <div class="admin-kpi-value" style="color: #2e7d32;">${$}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Early Payments Collected</div>
          <div class="admin-kpi-value">$${K.toLocaleString()}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Total Requests</div>
          <div class="admin-kpi-value">${f.length}</div>
        </div>
      </div>
    `}function m(f){const g=c.search.trim().toLowerCase(),$=f.filter(R=>c.filter!=="all"&&R.status!==c.filter?!1:g?(R.clientName||"").toLowerCase().includes(g)||(R.refCode||"").toLowerCase().includes(g)||(R.serviceName||"").toLowerCase().includes(g)||(R.email||"").toLowerCase().includes(g):!0),K=$.length?$.map(R=>{const j=R.paymentStatus==="paid_in_full"?`<span class="admin-badge paid">Paid in Full ($${R.amountPaid})</span>`:R.paymentStatus==="deposit_paid"?`<span class="admin-badge paid">Deposit Paid ($${R.amountPaid})</span>`:'<span class="admin-badge unpaid">Pay at Salon</span>',ae=c.editingBookingId===R.id?`
                <form class="admin-reschedule-form" data-reschedule-id="${R.id}" style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;padding-top:0.6rem;border-top:1px solid var(--border-light);">
                  <input type="date" name="dateISO" class="form-input" style="width:auto;padding:0.4rem 0.7rem;" value="${R.dateISO}" required>
                  <input type="time" name="timeHHMM" class="form-input" style="width:auto;padding:0.4rem 0.7rem;" value="${Q.minutesToTimeInput(R.timeMin)}" required>
                  <button type="submit" class="admin-btn primary">Save New Time</button>
                  <button type="button" class="admin-btn" data-cancel-reschedule>Cancel</button>
                </form>
              `:"",ne=c.expandedBookingId===R.id||c.editingBookingId===R.id,Te=R.status==="approved"?"Booked":R.status==="disapproved"?"Denied":"Pending",xe=Q.getBookingReviewUrl(R.id),we=c.copiedBookingId===R.id;return`
              <div class="admin-booking-card admin-accordion-item${ne?" is-open":""}">
                <div class="admin-accordion-header" data-bk-toggle="${R.id}">
                  <div class="admin-accordion-summary">
                    <div class="admin-accordion-title">
                      <strong>${r(R.clientName)}</strong>
                      <span class="admin-accordion-ref">#${r(R.refCode)}</span>
                    </div>
                    <div class="admin-accordion-sub">
                      ${r(R.serviceName)} • ${Q.formatDisplayDate(R.dateISO)} at ${Q.formatTime(R.timeMin)}
                    </div>
                  </div>
                  <div class="admin-accordion-right">
                    <div class="admin-badges">
                      <span class="admin-badge ${R.status}">${Te}</span>
                      ${j}
                    </div>
                    <div class="admin-accordion-quick" data-stop-toggle>
                      ${R.status!=="approved"?`<button type="button" class="admin-btn approve" data-bk-approve="${R.id}">✓ Approve</button>`:""}
                      ${R.status!=="disapproved"?`<button type="button" class="admin-btn disapprove" data-bk-disapprove="${R.id}">✕ Deny</button>`:""}
                      <button type="button" class="admin-btn" data-bk-toggle="${R.id}" aria-expanded="${ne?"true":"false"}">
                        ${ne?"Hide ▴":"Details ▾"}
                      </button>
                    </div>
                  </div>
                </div>

                ${ne?`
                  <div class="admin-accordion-body">
                    <div class="admin-booking-meta">
                      <div>
                        <span>Client Contact</span>
                        <strong>${r(R.phone)}</strong>
                        <span style="font-size:0.82rem;">${r(R.email)}</span>
                      </div>
                      <div>
                        <span>Service &amp; Duration</span>
                        <strong>${r(R.serviceName)}</strong>
                        <span style="font-size:0.82rem;">${r(R.displayDuration)} • ${r(R.price)}</span>
                      </div>
                      <div>
                        <span>Payment</span>
                        <strong>${r(R.paymentMethod||"Pay at Salon")}</strong>
                        <span style="font-size:0.82rem;">Paid: $${Number(R.amountPaid||0)}</span>
                      </div>
                      <div>
                        <span>Hair Texture</span>
                        <strong>${r(R.texture||"Not specified")}</strong>
                      </div>
                    </div>

                    ${R.paypalOrderId?`<div style="font-size:0.84rem;color:#1b5e20;"><strong>PayPal Order ID:</strong> ${r(R.paypalOrderId)}</div>`:""}
                    ${R.notes?`<div style="font-size:0.86rem;color:var(--text-muted);"><strong>Client Notes:</strong> ${r(R.notes)}</div>`:""}

                    <div class="admin-booking-actions">
                      ${R.status!=="approved"?`<button type="button" class="admin-btn approve" data-bk-approve="${R.id}">✓ Approve &amp; Book</button>`:""}
                      ${R.status!=="disapproved"?`<button type="button" class="admin-btn disapprove" data-bk-disapprove="${R.id}">✕ Deny Booking</button>`:""}
                      <button type="button" class="admin-btn" data-bk-copy-link="${r(xe)}" data-bk-copy-id="${R.id}">
                        ${we?"✓ Link Copied":"🔗 Copy Approve Link"}
                      </button>
                      <button type="button" class="admin-btn" data-bk-reschedule="${R.id}">✎ Change Time Slot</button>
                      <button type="button" class="admin-btn" data-bk-delete="${R.id}" style="color:#b3261e;">Delete</button>
                    </div>
                    ${ae}
                  </div>
                `:""}
              </div>
            `}).join(""):'<div class="admin-panel" style="text-align:center;color:var(--text-muted);">No bookings match the current filter.</div>';return`
      <div class="admin-toolbar">
        <div class="admin-filter-chips">
          ${["all","pending","approved","disapproved"].map(R=>`
              <button type="button" class="admin-chip${c.filter===R?" active":""}" data-bk-filter="${R}">
                ${R==="approved"?"Booked":R==="disapproved"?"Denied":R.charAt(0).toUpperCase()+R.slice(1)}
              </button>
            `).join("")}
        </div>
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;align-items:center;">
          <input type="search" id="admin-bk-search" class="admin-search-input" placeholder="Search client, service, or ref..." value="${r(c.search)}">
          <button type="button" class="admin-btn" data-bk-seed-demo>+ Load Demo Bookings</button>
        </div>
      </div>
      <div class="admin-booking-list">${K}</div>
    `}function p(){const f=c.selectedDateISO,g=Q.isDateOpen(f),$=Q.getRawSlotsForDate(f),K=Q.getScheduleConfig(),R=$.length?$.map(j=>{const I=c.editingSlotMin===j.minutes;return`
              <div class="admin-slot-tile${j.isBlocked?" blocked":""}">
                <div class="admin-slot-tile-top">
                  <span>${j.label}</span>
                  <span style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:${j.isBooked?"#a65b00":j.isBlocked?"#b3261e":j.isCustom?"#2e7d32":"var(--text-light)"};">
                    ${j.isBooked?"Booked":j.isBlocked?"Blocked":j.isCustom?"Custom":"Open"}
                  </span>
                </div>
                ${I?`
                      <form class="admin-slot-edit-form" data-edit-old-min="${j.minutes}" style="display:flex;gap:0.4rem;align-items:center;">
                        <input type="time" name="newTime" class="form-input" style="padding:0.3rem 0.5rem;font-size:0.82rem;" value="${Q.minutesToTimeInput(j.minutes)}" required>
                        <button type="submit" class="admin-mini-btn">Save</button>
                        <button type="button" class="admin-mini-btn" data-slot-edit-cancel>Cancel</button>
                      </form>
                    `:`
                      <div class="admin-slot-tile-actions">
                        <button type="button" class="admin-mini-btn" data-slot-edit="${j.minutes}">Edit Time</button>
                        <button type="button" class="admin-mini-btn" data-slot-toggle="${j.minutes}">${j.isBlocked?"Restore":"Block"}</button>
                        <button type="button" class="admin-mini-btn danger" data-slot-remove="${j.minutes}">Remove</button>
                      </div>
                    `}
              </div>
            `}).join(""):'<div style="color:var(--text-muted);font-size:0.9rem;margin-top:1rem;">No time slots on this date. Use "Add Time Slot" above or reopen the date.</div>';return`
      <div class="admin-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <div>
            <h3 class="heading-md" style="margin-bottom:0.2rem;">Manage Date Time Slots</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);">${Q.formatDisplayDate(f)} — Status: <strong>${g?"Open":"Closed"}</strong></p>
          </div>
          <div style="display:flex;gap:0.6rem;align-items:center;flex-wrap:wrap;">
            <input type="date" id="admin-slot-date" class="form-input" style="width:auto;padding:0.5rem 0.8rem;" value="${f}">
            <button type="button" class="admin-btn ${g?"disapprove":"approve"}" data-date-toggle-closed>
              ${g?"Close This Date":"Reopen This Date"}
            </button>
          </div>
        </div>

        <form id="admin-add-slot-form" style="display:flex;gap:0.6rem;align-items:center;flex-wrap:wrap;margin-top:1.2rem;padding-top:1rem;border-top:1px solid var(--border-light);">
          <label for="admin-new-slot-time" style="font-size:0.86rem;font-weight:600;color:var(--text-dark);">Add Custom Time Slot:</label>
          <input type="time" id="admin-new-slot-time" class="form-input" style="width:auto;padding:0.45rem 0.8rem;" value="18:30" required>
          <button type="submit" class="admin-btn primary">+ Add Time Slot</button>
        </form>

        <div class="admin-slots-grid">${R}</div>
      </div>

      <div class="admin-panel">
        <h3 class="heading-md" style="margin-bottom:0.3rem;">Default Weekly Salon Hours</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);">Changes apply to all future dates unless overridden above.</p>

        <form id="admin-weekly-form">
          <div class="admin-days-row">
            ${o.map((j,I)=>`
              <label class="admin-day-pill">
                <input type="checkbox" name="openDays" value="${I}" ${K.openDays.includes(I)?"checked":""}>
                <span>${j}</span>
              </label>
            `).join("")}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-end;">
            <div>
              <label class="form-label" for="admin-open-time">Open Time</label>
              <input type="time" id="admin-open-time" class="form-input" style="width:auto;" value="${Q.minutesToTimeInput(K.openMin)}" required>
            </div>
            <div>
              <label class="form-label" for="admin-close-time">Close Time</label>
              <input type="time" id="admin-close-time" class="form-input" style="width:auto;" value="${Q.minutesToTimeInput(K.closeMin)}" required>
            </div>
            <div>
              <label class="form-label" for="admin-step-min">Slot Interval</label>
              <select id="admin-step-min" class="form-select" style="width:auto;">
                <option value="15" ${K.stepMin===15?"selected":""}>15 minutes</option>
                <option value="30" ${K.stepMin===30?"selected":""}>30 minutes</option>
                <option value="60" ${K.stepMin===60?"selected":""}>60 minutes</option>
              </select>
            </div>
            <button type="submit" class="admin-btn primary" style="padding:0.65rem 1.3rem;">Save Weekly Hours</button>
          </div>
        </form>
      </div>
    `}function E(){const f=Q.getServices(),g=Q.getServiceGroups(),$=Object.keys(f).length,K=["Haircuts & Styling","Color & Highlights","Treatments","Extensions & Removals"],R=g.length?g.map(j=>{const I=j.slugs.map(ae=>{const ne=f[ae];return ne?c.editingServiceSlug===ae?`
                    <form class="admin-booking-card admin-service-edit-form" data-edit-svc-slug="${r(ae)}">
                      <div class="custom-form-grid">
                        <div class="form-group">
                          <label class="form-label">Service Name *</label>
                          <input type="text" name="name" class="form-input" value="${r(ne.name)}" required>
                        </div>
                        <div class="form-group">
                          <label class="form-label">Category *</label>
                          <input type="text" name="category" list="admin-svc-categories" class="form-input" value="${r(ne.category)}" required>
                        </div>
                        <div class="form-group">
                          <label class="form-label">Duration (minutes) *</label>
                          <input type="number" name="minutes" min="15" step="5" class="form-input" value="${Number(ne.minutes)}" required>
                        </div>
                        <div class="form-group">
                          <label class="form-label">Display Duration</label>
                          <input type="text" name="displayDuration" class="form-input" value="${r(ne.displayDuration)}" placeholder="e.g. 90 min">
                        </div>
                        <div class="form-group">
                          <label class="form-label">Price *</label>
                          <input type="text" name="price" class="form-input" value="${r(ne.price)}" required>
                        </div>
                        <div class="form-group">
                          <label class="form-label">Deposit</label>
                          <input type="text" name="deposit" class="form-input" value="${r(ne.deposit)}" placeholder="$25 or None">
                        </div>
                        <div class="form-group custom-form-full">
                          <label class="admin-day-pill">
                            <input type="checkbox" name="haircutAddon" ${ne.haircutAddon?"checked":""}>
                            <span>Allow "Add a Haircut — $50" add-on</span>
                          </label>
                        </div>
                      </div>
                      <div class="admin-booking-actions">
                        <button type="submit" class="admin-btn primary">Save Changes</button>
                        <button type="button" class="admin-btn" data-svc-edit-cancel>Cancel</button>
                      </div>
                    </form>
                  `:`
                  <div class="admin-booking-card" style="padding:1.1rem 1.35rem;">
                    <div class="admin-booking-top" style="align-items:center;">
                      <div>
                        <div style="font-family:var(--font-serif);font-size:1.25rem;font-weight:600;color:var(--text-dark);">
                          ${r(ne.name)}
                        </div>
                        <div style="font-size:0.84rem;color:var(--text-muted);">
                          ${r(ne.displayDuration)} (${Number(ne.minutes)} min) • Price: <strong>${r(ne.price)}</strong> • Deposit: <strong>${r(ne.deposit)}</strong>
                        </div>
                      </div>
                      <div class="admin-booking-actions">
                        ${ne.haircutAddon?'<span class="admin-badge approved">+ Haircut $50</span>':""}
                        <button type="button" class="admin-btn" data-svc-edit="${r(ae)}">✎ Edit</button>
                        <button type="button" class="admin-btn" data-svc-delete="${r(ae)}" style="color:#b3261e;">Delete</button>
                      </div>
                    </div>
                  </div>
                `:""}).join("");return`
              <div style="margin-bottom:1.4rem;">
                <h4 class="fostio-selector-group-title" style="margin-bottom:0.8rem;">${r(j.title)}</h4>
                <div class="admin-booking-list">${I}</div>
              </div>
            `}).join(""):'<div class="admin-panel" style="text-align:center;color:var(--text-muted);">No services yet. Add one above or restore defaults.</div>';return`
      <datalist id="admin-svc-categories">
        ${K.map(j=>`<option value="${j}"></option>`).join("")}
      </datalist>

      ${c.serviceNotice?`<div style="margin-bottom:1rem;padding:0.75rem 1rem;border-radius:10px;background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20;font-size:0.88rem;font-weight:600;">
              ✓ ${r(c.serviceNotice)}
            </div>`:""}

      <div class="admin-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1rem;">
          <div>
            <h3 class="heading-md" style="margin-bottom:0.2rem;">Add New Service</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);">Any service added, edited, or deleted here syncs immediately with <code>book.html</code>.</p>
          </div>
          <button type="button" class="admin-btn" data-svc-reset>Reset Default Services</button>
        </div>

        <form id="admin-add-service-form">
          <div class="custom-form-grid">
            <div class="form-group">
              <label class="form-label" for="svc-add-name">Service Name *</label>
              <input type="text" id="svc-add-name" class="form-input" placeholder="e.g. Hydration Steam Mask" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-category">Category *</label>
              <input type="text" id="svc-add-category" list="admin-svc-categories" class="form-input" value="Treatments" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-minutes">Duration (minutes) *</label>
              <input type="number" id="svc-add-minutes" min="15" step="5" class="form-input" value="60" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-display">Display Duration (optional)</label>
              <input type="text" id="svc-add-display" class="form-input" placeholder="e.g. 60 min">
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-price">Price *</label>
              <input type="text" id="svc-add-price" class="form-input" placeholder="e.g. $85" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-deposit">Deposit</label>
              <input type="text" id="svc-add-deposit" class="form-input" value="$25" placeholder="$25 or None">
            </div>
            <div class="form-group custom-form-full">
              <label class="admin-day-pill">
                <input type="checkbox" id="svc-add-addon">
                <span>Allow "Add a Haircut — $50" add-on</span>
              </label>
            </div>
          </div>

          <div style="margin-top:1rem;display:flex;justify-content:flex-end;">
            <button type="submit" class="admin-btn primary" style="padding:0.65rem 1.4rem;">+ Add Service</button>
          </div>
        </form>
      </div>

      <div class="admin-panel">
        <h3 class="heading-md" style="margin-bottom:1rem;">All Services (${$})</h3>
        ${R}
      </div>
    `}function A(){const f=Q.getPaymentConfig(),g=!!(f.paypalClientId&&f.paypalClientId.trim());return`
      <div class="admin-panel">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;margin-bottom:1.2rem;">
          <div>
            <h3 class="heading-md" style="margin-bottom:0.25rem;">PayPal &amp; Payment API Settings</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);">
              Enter your PayPal API credentials below to enable live PayPal checkout on the client booking page.
            </p>
          </div>
          <span class="admin-badge ${g&&f.paypalEnabled?"approved":"unpaid"}">
            ${g&&f.paypalEnabled?`PayPal Connected (${f.paypalEnv})`:"PayPal Client ID Not Set"}
          </span>
        </div>

        ${c.paymentSavedNotice?`<div style="margin-bottom:1rem;padding:0.75rem 1rem;border-radius:10px;background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20;font-size:0.88rem;font-weight:600;">
                ✓ Payment &amp; API settings saved. Client booking page updated immediately.
              </div>`:""}

        <form id="admin-payment-form">
          <div class="custom-form-grid">
            <div class="form-group custom-form-full">
              <label class="form-label">Enabled Client Payment Methods</label>
              <div class="admin-days-row" style="margin:0.4rem 0 0;">
                <label class="admin-day-pill">
                  <input type="checkbox" id="pay-paypal-enabled" ${f.paypalEnabled?"checked":""}>
                  <span>PayPal Checkout</span>
                </label>
                <label class="admin-day-pill">
                  <input type="checkbox" id="pay-card-enabled" ${f.cardEnabled?"checked":""}>
                  <span>Credit / Debit Card</span>
                </label>
                <label class="admin-day-pill">
                  <input type="checkbox" id="pay-salon-enabled" ${f.salonPayEnabled?"checked":""}>
                  <span>Pay at Salon</span>
                </label>
              </div>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="pay-paypal-client-id">PayPal Client ID *</label>
              <input type="text" id="pay-paypal-client-id" class="form-input" placeholder="e.g. AZDxjDScFpQtjWTOUtWKbyN_bDt4OgqaF4eYXlewfBP4-8aqX3PiV8e1GWU6liB2CUXlkA59kJXE7M6R" value="${r(f.paypalClientId)}">
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;margin-top:0.35rem;">
                Get this from <strong>developer.paypal.com → Apps &amp; Credentials</strong>. Used by the live PayPal Checkout SDK on <code>book.html</code>.
              </span>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="pay-paypal-secret">PayPal Client Secret (for Backend Server Capture)</label>
              <input type="password" id="pay-paypal-secret" class="form-input" placeholder="Optional — required only if using a custom backend API for server-side capture" value="${r(f.paypalSecret)}">
            </div>

            <div class="form-group">
              <label class="form-label" for="pay-paypal-env">PayPal Environment</label>
              <select id="pay-paypal-env" class="form-select">
                <option value="sandbox" ${f.paypalEnv==="sandbox"?"selected":""}>Sandbox (Testing)</option>
                <option value="live" ${f.paypalEnv==="live"?"selected":""}>Live (Production)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="pay-currency">Currency</label>
              <select id="pay-currency" class="form-select">
                <option value="USD" ${f.currency==="USD"?"selected":""}>USD ($)</option>
                <option value="CAD" ${f.currency==="CAD"?"selected":""}>CAD ($)</option>
                <option value="GBP" ${f.currency==="GBP"?"selected":""}>GBP (£)</option>
                <option value="EUR" ${f.currency==="EUR"?"selected":""}>EUR (€)</option>
              </select>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="pay-backend-url">Optional Backend API Endpoint URL</label>
              <input type="url" id="pay-backend-url" class="form-input" placeholder="https://api.yourdomain.com/bookings (leave blank for local mode)" value="${r(f.backendApiUrl)}">
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="pay-ghl-webhook">GoHighLevel Webhook URL (Automation)</label>
              <input type="url" id="pay-ghl-webhook" class="form-input" placeholder="https://services.leadconnectorhq.com/hooks/..." value="${r(f.ghlWebhookUrl||"")}">
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;margin-top:0.35rem;">
                Fires automatically on <code>booking.created</code>, <code>booking.approved</code>, and <code>booking.denied</code> with full booking data &amp; review link.
              </span>
            </div>
          </div>

          <div style="margin-top:1.4rem;padding-top:1rem;border-top:1px solid var(--border-light);display:flex;justify-content:flex-end;">
            <button type="submit" class="admin-btn primary" style="padding:0.7rem 1.5rem;">Save Payment &amp; API Settings</button>
          </div>
        </form>
      </div>

      <div class="admin-panel">
        <h3 class="heading-md" style="margin-bottom:0.25rem;">Admin Password &amp; Security</h3>
        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:1.2rem;">Update the password used to unlock this Admin Dashboard.</p>
        ${c.passwordNotice?`<div style="margin-bottom:1rem;padding:0.75rem 1rem;border-radius:10px;background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20;font-size:0.88rem;font-weight:600;">✓ ${r(c.passwordNotice)}</div>`:""}
        ${c.passwordError?`<div class="custom-form-error" style="margin-bottom:1rem;">${r(c.passwordError)}</div>`:""}
        <form id="admin-change-pass-form">
          <div class="custom-form-grid">
            <div class="form-group">
              <label class="form-label" for="admin-new-pass">New Password (min 6 chars) *</label>
              <input type="password" id="admin-new-pass" class="form-input" minlength="6" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="admin-confirm-pass">Confirm New Password *</label>
              <input type="password" id="admin-confirm-pass" class="form-input" minlength="6" required>
            </div>
          </div>
          <div style="margin-top:1.1rem;display:flex;justify-content:flex-end;">
            <button type="submit" class="admin-btn primary">Update Admin Password</button>
          </div>
        </form>
      </div>
    `}function S(){return`
      <div class="custom-cal-card custom-form-card" style="max-width:480px;margin:2rem auto;">
        <h1 class="heading-lg" style="margin-bottom:0.4rem;">Admin Login</h1>
        <p style="font-size:0.92rem;color:var(--text-muted);margin-bottom:1.5rem;">
          Enter your admin password to manage bookings, time slots, services, and payment settings.
        </p>

        ${c.authError?`<div class="custom-form-error" style="margin-bottom:1rem;">${r(c.authError)}</div>`:""}

        <form id="admin-login-form">
          <div class="form-group">
            <label class="form-label" for="admin-login-pass">Password</label>
            <input type="password" id="admin-login-pass" class="form-input" placeholder="Enter admin password" autocomplete="current-password" required autofocus>
          </div>
          <div style="margin-top:1.4rem;display:flex;justify-content:space-between;align-items:center;gap:1rem;">
            <a href="/book" style="font-size:0.86rem;color:var(--accent-rose-dark);text-decoration:underline;">← Back to Booking</a>
            <button type="submit" class="btn-pill btn-primary">
              <span>Unlock Dashboard</span>
              <span class="btn-arrow-circle">→</span>
            </button>
          </div>
        </form>
      </div>
    `}function b(){const f=document.getElementById("admin-dashboard-root");if(!f)return;if(!Q.isAdminAuthenticated()){f.innerHTML=S();return}const g=Q.getBookings();f.innerHTML=`
      <div class="admin-shell">
        <div class="admin-header-bar">
          <div>
            <h1 class="heading-lg">Admin Booking Dashboard</h1>
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
            <a href="/book" class="btn-pill btn-secondary">Open Client Booking ↗</a>
            <button type="button" class="admin-btn" data-admin-logout>🔒 Lock Admin</button>
          </div>
        </div>

        ${u(g)}

        <div class="admin-tabs">
          <button type="button" class="admin-tab-btn${c.tab==="bookings"?" active":""}" data-admin-tab="bookings">
            Bookings &amp; Approvals (${g.length})
          </button>
          <button type="button" class="admin-tab-btn${c.tab==="slots"?" active":""}" data-admin-tab="slots">
            Time Slots &amp; Schedule
          </button>
          <button type="button" class="admin-tab-btn${c.tab==="services"?" active":""}" data-admin-tab="services">
            Services Menu (${Object.keys(Q.getServices()).length})
          </button>
          <button type="button" class="admin-tab-btn${c.tab==="payments"?" active":""}" data-admin-tab="payments">
            Payment &amp; API Settings
          </button>
        </div>

        ${c.tab==="bookings"?m(g):c.tab==="slots"?p():c.tab==="services"?E():A()}
      </div>
    `}document.addEventListener("click",f=>{var oe,D,G,V,W,re,pe,ie,U,Z,J,de,F,Ce,ze,Fe,h,Y,ee,le,he,Se,ye,te,ce,ke,Le,Xe,Ze,Ue,Oe,ut,dt,yt,ra,Da,Ut,Ka,O,H,q,X;if((D=(oe=f.target)==null?void 0:oe.closest)!=null&&D.call(oe,"[data-admin-logout]")){Q.logoutAdmin(),c.authError="",b();return}const g=(V=(G=f.target)==null?void 0:G.closest)==null?void 0:V.call(G,"[data-admin-tab]");if(g){c.tab=g.getAttribute("data-admin-tab"),c.paymentSavedNotice=!1,c.serviceNotice="",b();return}if((re=(W=f.target)==null?void 0:W.closest)!=null&&re.call(W,"[data-bk-seed-demo]")){Q.seedDemoBookings(),b();return}const $=(ie=(pe=f.target)==null?void 0:pe.closest)==null?void 0:ie.call(pe,"[data-bk-filter]");if($){c.filter=$.getAttribute("data-bk-filter"),b();return}const K=(Z=(U=f.target)==null?void 0:U.closest)==null?void 0:Z.call(U,"[data-bk-copy-link]");if(K){const ve=K.getAttribute("data-bk-copy-link"),De=K.getAttribute("data-bk-copy-id");ve&&navigator.clipboard&&navigator.clipboard.writeText(ve).catch(()=>{}),c.copiedBookingId=De,b();return}if(!((de=(J=f.target)==null?void 0:J.closest)!=null&&de.call(J,"[data-stop-toggle] button:not([data-bk-toggle])"))){const ve=(Ce=(F=f.target)==null?void 0:F.closest)==null?void 0:Ce.call(F,"[data-bk-toggle]");if(ve){const De=ve.getAttribute("data-bk-toggle");c.expandedBookingId=c.expandedBookingId===De?null:De,b();return}}const R=(Fe=(ze=f.target)==null?void 0:ze.closest)==null?void 0:Fe.call(ze,"[data-bk-approve]");if(R){Q.updateBookingStatus(R.getAttribute("data-bk-approve"),"approved"),b();return}const j=(Y=(h=f.target)==null?void 0:h.closest)==null?void 0:Y.call(h,"[data-bk-disapprove]");if(j){Q.updateBookingStatus(j.getAttribute("data-bk-disapprove"),"disapproved"),b();return}const I=(le=(ee=f.target)==null?void 0:ee.closest)==null?void 0:le.call(ee,"[data-bk-reschedule]");if(I){c.editingBookingId=I.getAttribute("data-bk-reschedule"),b();return}if((Se=(he=f.target)==null?void 0:he.closest)!=null&&Se.call(he,"[data-cancel-reschedule]")){c.editingBookingId=null,b();return}const ae=(te=(ye=f.target)==null?void 0:ye.closest)==null?void 0:te.call(ye,"[data-bk-delete]");if(ae){Q.deleteBooking(ae.getAttribute("data-bk-delete")),b();return}if((ke=(ce=f.target)==null?void 0:ce.closest)!=null&&ke.call(ce,"[data-date-toggle-closed]")){Q.toggleDateClosed(c.selectedDateISO),b();return}const ne=(Xe=(Le=f.target)==null?void 0:Le.closest)==null?void 0:Xe.call(Le,"[data-slot-edit]");if(ne){c.editingSlotMin=Number(ne.getAttribute("data-slot-edit")),b();return}if((Ue=(Ze=f.target)==null?void 0:Ze.closest)!=null&&Ue.call(Ze,"[data-slot-edit-cancel]")){c.editingSlotMin=null,b();return}const Te=(ut=(Oe=f.target)==null?void 0:Oe.closest)==null?void 0:ut.call(Oe,"[data-slot-toggle]");if(Te){Q.toggleSlotBlocked(c.selectedDateISO,Number(Te.getAttribute("data-slot-toggle"))),b();return}const xe=(yt=(dt=f.target)==null?void 0:dt.closest)==null?void 0:yt.call(dt,"[data-slot-remove]");if(xe){Q.removeSlot(c.selectedDateISO,Number(xe.getAttribute("data-slot-remove"))),b();return}const we=(Da=(ra=f.target)==null?void 0:ra.closest)==null?void 0:Da.call(ra,"[data-svc-edit]");if(we){c.editingServiceSlug=we.getAttribute("data-svc-edit"),c.serviceNotice="",b();return}if((Ka=(Ut=f.target)==null?void 0:Ut.closest)!=null&&Ka.call(Ut,"[data-svc-edit-cancel]")){c.editingServiceSlug=null,b();return}const fe=(H=(O=f.target)==null?void 0:O.closest)==null?void 0:H.call(O,"[data-svc-delete]");if(fe){const ve=fe.getAttribute("data-svc-delete");Q.deleteService(ve),c.editingServiceSlug=null,c.serviceNotice="Service deleted and synced to booking page.",b();return}(X=(q=f.target)==null?void 0:q.closest)!=null&&X.call(q,"[data-svc-reset]")&&(Q.resetDefaultServices(),c.editingServiceSlug=null,c.serviceNotice="Restored default 14 services.",b())}),document.addEventListener("input",f=>{var g;((g=f.target)==null?void 0:g.id)==="admin-bk-search"&&(c.search=f.target.value,b())}),document.addEventListener("change",f=>{var g;((g=f.target)==null?void 0:g.id)==="admin-slot-date"&&f.target.value&&(c.selectedDateISO=f.target.value,c.editingSlotMin=null,b())}),document.addEventListener("submit",f=>{var $,K,R,j,I,ae,ne,Te,xe,we,fe,oe,D,G,V,W,re,pe,ie,U,Z,J,de,F,Ce,ze,Fe,h,Y,ee,le,he,Se,ye,te,ce;const g=f.target;if(($=g==null?void 0:g.classList)!=null&&$.contains("admin-reschedule-form")){f.preventDefault();const ke=g.getAttribute("data-reschedule-id"),Le=(K=g.querySelector('input[name="dateISO"]'))==null?void 0:K.value,Xe=Q.timeInputToMinutes((R=g.querySelector('input[name="timeHHMM"]'))==null?void 0:R.value);ke&&Le&&Xe!==null&&(Q.rescheduleBooking(ke,Le,Xe),c.editingBookingId=null,b());return}if((g==null?void 0:g.id)==="admin-add-slot-form"){f.preventDefault();const ke=Q.timeInputToMinutes((j=document.getElementById("admin-new-slot-time"))==null?void 0:j.value);ke!==null&&(Q.addCustomSlot(c.selectedDateISO,ke),b());return}if((I=g==null?void 0:g.classList)!=null&&I.contains("admin-slot-edit-form")){f.preventDefault();const ke=Number(g.getAttribute("data-edit-old-min")),Le=Q.timeInputToMinutes((ae=g.querySelector('input[name="newTime"]'))==null?void 0:ae.value);Le!==null&&(Q.editSlotTime(c.selectedDateISO,ke,Le),c.editingSlotMin=null,b());return}if((g==null?void 0:g.id)==="admin-weekly-form"){f.preventDefault();const ke=Array.from(g.querySelectorAll('input[name="openDays"]:checked')).map(Ue=>Number(Ue.value)),Le=Q.timeInputToMinutes((ne=document.getElementById("admin-open-time"))==null?void 0:ne.value),Xe=Q.timeInputToMinutes((Te=document.getElementById("admin-close-time"))==null?void 0:Te.value),Ze=Number(((xe=document.getElementById("admin-step-min"))==null?void 0:xe.value)||30);Le!==null&&Xe!==null&&Xe>Le&&(Q.saveScheduleConfig({openDays:ke,openMin:Le,closeMin:Xe,stepMin:Ze}),b());return}if((g==null?void 0:g.id)==="admin-add-service-form"){f.preventDefault();const ke=(we=document.getElementById("svc-add-name"))==null?void 0:we.value.trim(),Le=(fe=document.getElementById("svc-add-category"))==null?void 0:fe.value.trim(),Xe=Number(((oe=document.getElementById("svc-add-minutes"))==null?void 0:oe.value)||60),Ze=(D=document.getElementById("svc-add-display"))==null?void 0:D.value.trim(),Ue=(G=document.getElementById("svc-add-price"))==null?void 0:G.value.trim(),Oe=(V=document.getElementById("svc-add-deposit"))==null?void 0:V.value.trim(),ut=!!((W=document.getElementById("svc-add-addon"))!=null&&W.checked);if(ke&&Ue){const dt=Q.addService({name:ke,category:Le,minutes:Xe,displayDuration:Ze,price:Ue,deposit:Oe,haircutAddon:ut});c.serviceNotice=`Added "${dt.name}" and synced to booking page.`,b()}return}if((re=g==null?void 0:g.classList)!=null&&re.contains("admin-service-edit-form")){f.preventDefault();const ke=g.getAttribute("data-edit-svc-slug"),Le=(pe=g.querySelector('input[name="name"]'))==null?void 0:pe.value.trim(),Xe=(ie=g.querySelector('input[name="category"]'))==null?void 0:ie.value.trim(),Ze=Number(((U=g.querySelector('input[name="minutes"]'))==null?void 0:U.value)||60),Ue=(Z=g.querySelector('input[name="displayDuration"]'))==null?void 0:Z.value.trim(),Oe=(J=g.querySelector('input[name="price"]'))==null?void 0:J.value.trim(),ut=(de=g.querySelector('input[name="deposit"]'))==null?void 0:de.value.trim(),dt=!!((F=g.querySelector('input[name="haircutAddon"]'))!=null&&F.checked);if(ke&&Le&&Oe){const yt=Q.updateService(ke,{name:Le,category:Xe,minutes:Ze,displayDuration:Ue,price:Oe,deposit:ut,haircutAddon:dt});c.editingServiceSlug=null,c.serviceNotice=`Updated "${(yt==null?void 0:yt.name)||ke}" and synced to booking page.`,b()}return}if((g==null?void 0:g.id)==="admin-login-form"){f.preventDefault();const ke=((Ce=document.getElementById("admin-login-pass"))==null?void 0:Ce.value)||"";Q.verifyAdminPassword(ke)?(c.authError="",b()):(c.authError="Incorrect password. Please try again.",b());return}if((g==null?void 0:g.id)==="admin-change-pass-form"){f.preventDefault();const ke=((ze=document.getElementById("admin-new-pass"))==null?void 0:ze.value)||"",Le=((Fe=document.getElementById("admin-confirm-pass"))==null?void 0:Fe.value)||"";c.passwordNotice="",c.passwordError="",ke.length<6?c.passwordError="Password must be at least 6 characters.":ke!==Le?c.passwordError="Passwords do not match.":(Q.setAdminPassword(ke),c.passwordNotice="Admin password updated successfully."),b();return}(g==null?void 0:g.id)==="admin-payment-form"&&(f.preventDefault(),Q.savePaymentConfig({paypalEnabled:!!((h=document.getElementById("pay-paypal-enabled"))!=null&&h.checked),cardEnabled:!!((Y=document.getElementById("pay-card-enabled"))!=null&&Y.checked),salonPayEnabled:!!((ee=document.getElementById("pay-salon-enabled"))!=null&&ee.checked),paypalClientId:((le=document.getElementById("pay-paypal-client-id"))==null?void 0:le.value.trim())||"",paypalSecret:((he=document.getElementById("pay-paypal-secret"))==null?void 0:he.value.trim())||"",paypalEnv:((Se=document.getElementById("pay-paypal-env"))==null?void 0:Se.value)||"sandbox",currency:((ye=document.getElementById("pay-currency"))==null?void 0:ye.value)||"USD",backendApiUrl:((te=document.getElementById("pay-backend-url"))==null?void 0:te.value.trim())||"",ghlWebhookUrl:((ce=document.getElementById("pay-ghl-webhook"))==null?void 0:ce.value.trim())||""}),c.paymentSavedNotice=!0,b())}),window.addEventListener("storage",()=>{b()});function T(){try{const g=new URLSearchParams(window.location.search).get("booking");g&&(c.tab="bookings",c.filter="all",c.expandedBookingId=g)}catch{}}window.__alexisRenderAdmin=()=>{T(),b()},T(),document.getElementById("admin-dashboard-root")&&b()})();function A0(){window.__alexisRenderAdmin&&window.__alexisRenderAdmin()}function dp(){return M.useEffect(()=>{window.scrollTo(0,0),A0()},[]),z.jsxs(z.Fragment,{children:[z.jsx(Hp,{}),z.jsx("main",{id:"view-admin-dashboard",className:"page-view",children:z.jsx("div",{className:"container section-spacing-sm",children:z.jsx("div",{id:"admin-dashboard-root"})})}),z.jsx(Mp,{})]})}function k0(){return z.jsx(m0,{children:z.jsxs($b,{children:[z.jsx(Ge,{path:"/",element:z.jsx(pa,{pageKey:"home"})}),z.jsx(Ge,{path:"/index.html",element:z.jsx(Pt,{to:"/",replace:!0})}),z.jsx(Ge,{path:"/about",element:z.jsx(pa,{pageKey:"about"})}),z.jsx(Ge,{path:"/about.html",element:z.jsx(Pt,{to:"/about",replace:!0})}),z.jsx(Ge,{path:"/services",element:z.jsx(pa,{pageKey:"services"})}),z.jsx(Ge,{path:"/services.html",element:z.jsx(Pt,{to:"/services",replace:!0})}),z.jsx(Ge,{path:"/pricing",element:z.jsx(pa,{pageKey:"pricing"})}),z.jsx(Ge,{path:"/pricing.html",element:z.jsx(Pt,{to:"/pricing",replace:!0})}),z.jsx(Ge,{path:"/services-old",element:z.jsx(Pt,{to:"/pricing",replace:!0})}),z.jsx(Ge,{path:"/portfolio",element:z.jsx(pa,{pageKey:"portfolio"})}),z.jsx(Ge,{path:"/portfolio.html",element:z.jsx(Pt,{to:"/portfolio",replace:!0})}),z.jsx(Ge,{path:"/before-and-afters",element:z.jsx(pa,{pageKey:"before-and-afters"})}),z.jsx(Ge,{path:"/before-and-afters.html",element:z.jsx(Pt,{to:"/before-and-afters",replace:!0})}),z.jsx(Ge,{path:"/reviews",element:z.jsx(pa,{pageKey:"reviews"})}),z.jsx(Ge,{path:"/reviews.html",element:z.jsx(Pt,{to:"/reviews",replace:!0})}),z.jsx(Ge,{path:"/videos",element:z.jsx(pa,{pageKey:"videos"})}),z.jsx(Ge,{path:"/videos.html",element:z.jsx(Pt,{to:"/videos",replace:!0})}),z.jsx(Ge,{path:"/policies",element:z.jsx(pa,{pageKey:"policies"})}),z.jsx(Ge,{path:"/policies.html",element:z.jsx(Pt,{to:"/policies",replace:!0})}),z.jsx(Ge,{path:"/faqs",element:z.jsx(pa,{pageKey:"faqs"})}),z.jsx(Ge,{path:"/faqs.html",element:z.jsx(Pt,{to:"/faqs",replace:!0})}),z.jsx(Ge,{path:"/contact",element:z.jsx(pa,{pageKey:"contact"})}),z.jsx(Ge,{path:"/contact.html",element:z.jsx(Pt,{to:"/contact",replace:!0})}),z.jsx(Ge,{path:"/book",element:z.jsx(ou,{})}),z.jsx(Ge,{path:"/book.html",element:z.jsx(ou,{})}),z.jsx(Ge,{path:"/book/calendar",element:z.jsx(ou,{})}),z.jsx(Ge,{path:"/admin",element:z.jsx(dp,{})}),z.jsx(Ge,{path:"/admin.html",element:z.jsx(dp,{})}),z.jsx(Ge,{path:"*",element:z.jsx(Pt,{to:"/",replace:!0})})]})})}Gy.createRoot(document.getElementById("root")).render(z.jsx(My.StrictMode,{children:z.jsx(k0,{})}));
