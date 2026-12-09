(function(){const x=document.createElement("link").relList;if(x&&x.supports&&x.supports("modulepreload"))return;for(const k of document.querySelectorAll('link[rel="modulepreload"]'))z(k);new MutationObserver(k=>{for(const N of k)if(N.type==="childList")for(const S of N.addedNodes)S.tagName==="LINK"&&S.rel==="modulepreload"&&z(S)}).observe(document,{childList:!0,subtree:!0});function u(k){const N={};return k.integrity&&(N.integrity=k.integrity),k.referrerPolicy&&(N.referrerPolicy=k.referrerPolicy),k.crossOrigin==="use-credentials"?N.credentials="include":k.crossOrigin==="anonymous"?N.credentials="omit":N.credentials="same-origin",N}function z(k){if(k.ep)return;k.ep=!0;const N=u(k);fetch(k.href,N)}})();function iu(p){return p&&p.__esModule&&Object.prototype.hasOwnProperty.call(p,"default")?p.default:p}var Da={exports:{}},kn={},_a={exports:{}},Y={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $c;function cp(){if($c)return Y;$c=1;var p=Symbol.for("react.element"),x=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),S=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),U=Symbol.for("react.memo"),O=Symbol.for("react.lazy"),H=Symbol.iterator;function R(f){return f===null||typeof f!="object"?null:(f=H&&f[H]||f["@@iterator"],typeof f=="function"?f:null)}var G={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},te=Object.assign,ne={};function re(f,g,Q){this.props=f,this.context=g,this.refs=ne,this.updater=Q||G}re.prototype.isReactComponent={},re.prototype.setState=function(f,g){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,g,"setState")},re.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function ve(){}ve.prototype=re.prototype;function _e(f,g,Q){this.props=f,this.context=g,this.refs=ne,this.updater=Q||G}var le=_e.prototype=new ve;le.constructor=_e,te(le,re.prototype),le.isPureReactComponent=!0;var Fe=Array.isArray,Ke=Object.prototype.hasOwnProperty,Ae={current:null},Ie={key:!0,ref:!0,__self:!0,__source:!0};function C(f,g,Q){var K,X={},J=null,ce=null;if(g!=null)for(K in g.ref!==void 0&&(ce=g.ref),g.key!==void 0&&(J=""+g.key),g)Ke.call(g,K)&&!Ie.hasOwnProperty(K)&&(X[K]=g[K]);var ie=arguments.length-2;if(ie===1)X.children=Q;else if(1<ie){for(var me=Array(ie),qe=0;qe<ie;qe++)me[qe]=arguments[qe+2];X.children=me}if(f&&f.defaultProps)for(K in ie=f.defaultProps,ie)X[K]===void 0&&(X[K]=ie[K]);return{$$typeof:p,type:f,key:J,ref:ce,props:X,_owner:Ae.current}}function q(f,g){return{$$typeof:p,type:f.type,key:g,ref:f.ref,props:f.props,_owner:f._owner}}function fe(f){return typeof f=="object"&&f!==null&&f.$$typeof===p}function st(f){var g={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(Q){return g[Q]})}var tt=/\/+/g;function se(f,g){return typeof f=="object"&&f!==null&&f.key!=null?st(""+f.key):g.toString(36)}function ct(f,g,Q,K,X){var J=typeof f;(J==="undefined"||J==="boolean")&&(f=null);var ce=!1;if(f===null)ce=!0;else switch(J){case"string":case"number":ce=!0;break;case"object":switch(f.$$typeof){case p:case x:ce=!0}}if(ce)return ce=f,X=X(ce),f=K===""?"."+se(ce,0):K,Fe(X)?(Q="",f!=null&&(Q=f.replace(tt,"$&/")+"/"),ct(X,g,Q,"",function(qe){return qe})):X!=null&&(fe(X)&&(X=q(X,Q+(!X.key||ce&&ce.key===X.key?"":(""+X.key).replace(tt,"$&/")+"/")+f)),g.push(X)),1;if(ce=0,K=K===""?".":K+":",Fe(f))for(var ie=0;ie<f.length;ie++){J=f[ie];var me=K+se(J,ie);ce+=ct(J,g,Q,me,X)}else if(me=R(f),typeof me=="function")for(f=me.call(f),ie=0;!(J=f.next()).done;)J=J.value,me=K+se(J,ie++),ce+=ct(J,g,Q,me,X);else if(J==="object")throw g=String(f),Error("Objects are not valid as a React child (found: "+(g==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":g)+"). If you meant to render a collection of children, use an array instead.");return ce}function xt(f,g,Q){if(f==null)return f;var K=[],X=0;return ct(f,K,"","",function(J){return g.call(Q,J,X++)}),K}function We(f){if(f._status===-1){var g=f._result;g=g(),g.then(function(Q){(f._status===0||f._status===-1)&&(f._status=1,f._result=Q)},function(Q){(f._status===0||f._status===-1)&&(f._status=2,f._result=Q)}),f._status===-1&&(f._status=0,f._result=g)}if(f._status===1)return f._result.default;throw f._result}var ge={current:null},E={transition:null},$={ReactCurrentDispatcher:ge,ReactCurrentBatchConfig:E,ReactCurrentOwner:Ae};function M(){throw Error("act(...) is not supported in production builds of React.")}return Y.Children={map:xt,forEach:function(f,g,Q){xt(f,function(){g.apply(this,arguments)},Q)},count:function(f){var g=0;return xt(f,function(){g++}),g},toArray:function(f){return xt(f,function(g){return g})||[]},only:function(f){if(!fe(f))throw Error("React.Children.only expected to receive a single React element child.");return f}},Y.Component=re,Y.Fragment=u,Y.Profiler=k,Y.PureComponent=_e,Y.StrictMode=z,Y.Suspense=L,Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,Y.act=M,Y.cloneElement=function(f,g,Q){if(f==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+f+".");var K=te({},f.props),X=f.key,J=f.ref,ce=f._owner;if(g!=null){if(g.ref!==void 0&&(J=g.ref,ce=Ae.current),g.key!==void 0&&(X=""+g.key),f.type&&f.type.defaultProps)var ie=f.type.defaultProps;for(me in g)Ke.call(g,me)&&!Ie.hasOwnProperty(me)&&(K[me]=g[me]===void 0&&ie!==void 0?ie[me]:g[me])}var me=arguments.length-2;if(me===1)K.children=Q;else if(1<me){ie=Array(me);for(var qe=0;qe<me;qe++)ie[qe]=arguments[qe+2];K.children=ie}return{$$typeof:p,type:f.type,key:X,ref:J,props:K,_owner:ce}},Y.createContext=function(f){return f={$$typeof:S,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},f.Provider={$$typeof:N,_context:f},f.Consumer=f},Y.createElement=C,Y.createFactory=function(f){var g=C.bind(null,f);return g.type=f,g},Y.createRef=function(){return{current:null}},Y.forwardRef=function(f){return{$$typeof:F,render:f}},Y.isValidElement=fe,Y.lazy=function(f){return{$$typeof:O,_payload:{_status:-1,_result:f},_init:We}},Y.memo=function(f,g){return{$$typeof:U,type:f,compare:g===void 0?null:g}},Y.startTransition=function(f){var g=E.transition;E.transition={};try{f()}finally{E.transition=g}},Y.unstable_act=M,Y.useCallback=function(f,g){return ge.current.useCallback(f,g)},Y.useContext=function(f){return ge.current.useContext(f)},Y.useDebugValue=function(){},Y.useDeferredValue=function(f){return ge.current.useDeferredValue(f)},Y.useEffect=function(f,g){return ge.current.useEffect(f,g)},Y.useId=function(){return ge.current.useId()},Y.useImperativeHandle=function(f,g,Q){return ge.current.useImperativeHandle(f,g,Q)},Y.useInsertionEffect=function(f,g){return ge.current.useInsertionEffect(f,g)},Y.useLayoutEffect=function(f,g){return ge.current.useLayoutEffect(f,g)},Y.useMemo=function(f,g){return ge.current.useMemo(f,g)},Y.useReducer=function(f,g,Q){return ge.current.useReducer(f,g,Q)},Y.useRef=function(f){return ge.current.useRef(f)},Y.useState=function(f){return ge.current.useState(f)},Y.useSyncExternalStore=function(f,g,Q){return ge.current.useSyncExternalStore(f,g,Q)},Y.useTransition=function(){return ge.current.useTransition()},Y.version="18.3.1",Y}var Wc;function Wa(){return Wc||(Wc=1,_a.exports=cp()),_a.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uc;function up(){if(Uc)return kn;Uc=1;var p=Wa(),x=Symbol.for("react.element"),u=Symbol.for("react.fragment"),z=Object.prototype.hasOwnProperty,k=p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,N={key:!0,ref:!0,__self:!0,__source:!0};function S(F,L,U){var O,H={},R=null,G=null;U!==void 0&&(R=""+U),L.key!==void 0&&(R=""+L.key),L.ref!==void 0&&(G=L.ref);for(O in L)z.call(L,O)&&!N.hasOwnProperty(O)&&(H[O]=L[O]);if(F&&F.defaultProps)for(O in L=F.defaultProps,L)H[O]===void 0&&(H[O]=L[O]);return{$$typeof:x,type:F,key:R,ref:G,props:H,_owner:k.current}}return kn.Fragment=u,kn.jsx=S,kn.jsxs=S,kn}var Hc;function dp(){return Hc||(Hc=1,Da.exports=up()),Da.exports}var i=dp(),V=Wa();const pp=iu(V);var Lo={},Ia={exports:{}},Ge={},La={exports:{}},Ra={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vc;function fp(){return Vc||(Vc=1,(function(p){function x(E,$){var M=E.length;E.push($);e:for(;0<M;){var f=M-1>>>1,g=E[f];if(0<k(g,$))E[f]=$,E[M]=g,M=f;else break e}}function u(E){return E.length===0?null:E[0]}function z(E){if(E.length===0)return null;var $=E[0],M=E.pop();if(M!==$){E[0]=M;e:for(var f=0,g=E.length,Q=g>>>1;f<Q;){var K=2*(f+1)-1,X=E[K],J=K+1,ce=E[J];if(0>k(X,M))J<g&&0>k(ce,X)?(E[f]=ce,E[J]=M,f=J):(E[f]=X,E[K]=M,f=K);else if(J<g&&0>k(ce,M))E[f]=ce,E[J]=M,f=J;else break e}}return $}function k(E,$){var M=E.sortIndex-$.sortIndex;return M!==0?M:E.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var N=performance;p.unstable_now=function(){return N.now()}}else{var S=Date,F=S.now();p.unstable_now=function(){return S.now()-F}}var L=[],U=[],O=1,H=null,R=3,G=!1,te=!1,ne=!1,re=typeof setTimeout=="function"?setTimeout:null,ve=typeof clearTimeout=="function"?clearTimeout:null,_e=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function le(E){for(var $=u(U);$!==null;){if($.callback===null)z(U);else if($.startTime<=E)z(U),$.sortIndex=$.expirationTime,x(L,$);else break;$=u(U)}}function Fe(E){if(ne=!1,le(E),!te)if(u(L)!==null)te=!0,We(Ke);else{var $=u(U);$!==null&&ge(Fe,$.startTime-E)}}function Ke(E,$){te=!1,ne&&(ne=!1,ve(C),C=-1),G=!0;var M=R;try{for(le($),H=u(L);H!==null&&(!(H.expirationTime>$)||E&&!st());){var f=H.callback;if(typeof f=="function"){H.callback=null,R=H.priorityLevel;var g=f(H.expirationTime<=$);$=p.unstable_now(),typeof g=="function"?H.callback=g:H===u(L)&&z(L),le($)}else z(L);H=u(L)}if(H!==null)var Q=!0;else{var K=u(U);K!==null&&ge(Fe,K.startTime-$),Q=!1}return Q}finally{H=null,R=M,G=!1}}var Ae=!1,Ie=null,C=-1,q=5,fe=-1;function st(){return!(p.unstable_now()-fe<q)}function tt(){if(Ie!==null){var E=p.unstable_now();fe=E;var $=!0;try{$=Ie(!0,E)}finally{$?se():(Ae=!1,Ie=null)}}else Ae=!1}var se;if(typeof _e=="function")se=function(){_e(tt)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,xt=ct.port2;ct.port1.onmessage=tt,se=function(){xt.postMessage(null)}}else se=function(){re(tt,0)};function We(E){Ie=E,Ae||(Ae=!0,se())}function ge(E,$){C=re(function(){E(p.unstable_now())},$)}p.unstable_IdlePriority=5,p.unstable_ImmediatePriority=1,p.unstable_LowPriority=4,p.unstable_NormalPriority=3,p.unstable_Profiling=null,p.unstable_UserBlockingPriority=2,p.unstable_cancelCallback=function(E){E.callback=null},p.unstable_continueExecution=function(){te||G||(te=!0,We(Ke))},p.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<E?Math.floor(1e3/E):5},p.unstable_getCurrentPriorityLevel=function(){return R},p.unstable_getFirstCallbackNode=function(){return u(L)},p.unstable_next=function(E){switch(R){case 1:case 2:case 3:var $=3;break;default:$=R}var M=R;R=$;try{return E()}finally{R=M}},p.unstable_pauseExecution=function(){},p.unstable_requestPaint=function(){},p.unstable_runWithPriority=function(E,$){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var M=R;R=E;try{return $()}finally{R=M}},p.unstable_scheduleCallback=function(E,$,M){var f=p.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?f+M:f):M=f,E){case 1:var g=-1;break;case 2:g=250;break;case 5:g=1073741823;break;case 4:g=1e4;break;default:g=5e3}return g=M+g,E={id:O++,callback:$,priorityLevel:E,startTime:M,expirationTime:g,sortIndex:-1},M>f?(E.sortIndex=M,x(U,E),u(L)===null&&E===u(U)&&(ne?(ve(C),C=-1):ne=!0,ge(Fe,M-f))):(E.sortIndex=g,x(L,E),te||G||(te=!0,We(Ke))),E},p.unstable_shouldYield=st,p.unstable_wrapCallback=function(E){var $=R;return function(){var M=R;R=$;try{return E.apply(this,arguments)}finally{R=M}}}})(Ra)),Ra}var Qc;function mp(){return Qc||(Qc=1,La.exports=fp()),La.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yc;function hp(){if(Yc)return Ge;Yc=1;var p=Wa(),x=mp();function u(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var z=new Set,k={};function N(e,t){S(e,t),S(e+"Capture",t)}function S(e,t){for(k[e]=t,e=0;e<t.length;e++)z.add(t[e])}var F=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),L=Object.prototype.hasOwnProperty,U=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,O={},H={};function R(e){return L.call(H,e)?!0:L.call(O,e)?!1:U.test(e)?H[e]=!0:(O[e]=!0,!1)}function G(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function te(e,t,r,n){if(t===null||typeof t>"u"||G(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ne(e,t,r,n,o,a,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=o,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=l}var re={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){re[e]=new ne(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];re[t]=new ne(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){re[e]=new ne(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){re[e]=new ne(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){re[e]=new ne(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){re[e]=new ne(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){re[e]=new ne(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){re[e]=new ne(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){re[e]=new ne(e,5,!1,e.toLowerCase(),null,!1,!1)});var ve=/[\-:]([a-z])/g;function _e(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ve,_e);re[t]=new ne(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ve,_e);re[t]=new ne(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ve,_e);re[t]=new ne(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){re[e]=new ne(e,1,!1,e.toLowerCase(),null,!1,!1)}),re.xlinkHref=new ne("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){re[e]=new ne(e,1,!1,e.toLowerCase(),null,!0,!0)});function le(e,t,r,n){var o=re.hasOwnProperty(t)?re[t]:null;(o!==null?o.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(te(t,r,o,n)&&(r=null),n||o===null?R(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):o.mustUseProperty?e[o.propertyName]=r===null?o.type===3?!1:"":r:(t=o.attributeName,n=o.attributeNamespace,r===null?e.removeAttribute(t):(o=o.type,r=o===3||o===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var Fe=p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ke=Symbol.for("react.element"),Ae=Symbol.for("react.portal"),Ie=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),q=Symbol.for("react.profiler"),fe=Symbol.for("react.provider"),st=Symbol.for("react.context"),tt=Symbol.for("react.forward_ref"),se=Symbol.for("react.suspense"),ct=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),We=Symbol.for("react.lazy"),ge=Symbol.for("react.offscreen"),E=Symbol.iterator;function $(e){return e===null||typeof e!="object"?null:(e=E&&e[E]||e["@@iterator"],typeof e=="function"?e:null)}var M=Object.assign,f;function g(e){if(f===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);f=t&&t[1]||""}return`
`+f+e}var Q=!1;function K(e,t){if(!e||Q)return"";Q=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(y){var n=y}Reflect.construct(e,[],t)}else{try{t.call()}catch(y){n=y}e.call(t.prototype)}else{try{throw Error()}catch(y){n=y}e()}}catch(y){if(y&&n&&typeof y.stack=="string"){for(var o=y.stack.split(`
`),a=n.stack.split(`
`),l=o.length-1,s=a.length-1;1<=l&&0<=s&&o[l]!==a[s];)s--;for(;1<=l&&0<=s;l--,s--)if(o[l]!==a[s]){if(l!==1||s!==1)do if(l--,s--,0>s||o[l]!==a[s]){var c=`
`+o[l].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=l&&0<=s);break}}}finally{Q=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?g(e):""}function X(e){switch(e.tag){case 5:return g(e.type);case 16:return g("Lazy");case 13:return g("Suspense");case 19:return g("SuspenseList");case 0:case 2:case 15:return e=K(e.type,!1),e;case 11:return e=K(e.type.render,!1),e;case 1:return e=K(e.type,!0),e;default:return""}}function J(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ie:return"Fragment";case Ae:return"Portal";case q:return"Profiler";case C:return"StrictMode";case se:return"Suspense";case ct:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case st:return(e.displayName||"Context")+".Consumer";case fe:return(e._context.displayName||"Context")+".Provider";case tt:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xt:return t=e.displayName||null,t!==null?t:J(e.type)||"Memo";case We:t=e._payload,e=e._init;try{return J(e(t))}catch{}}return null}function ce(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return J(t);case 8:return t===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ie(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function me(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function qe(e){var t=me(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var o=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(l){n=""+l,a.call(this,l)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Nn(e){e._valueTracker||(e._valueTracker=qe(e))}function Ya(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=me(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Sn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Bo(e,t){var r=t.checked;return M({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Ga(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=ie(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ka(e,t){t=t.checked,t!=null&&le(e,"checked",t,!1)}function $o(e,t){Ka(e,t);var r=ie(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Wo(e,t.type,r):t.hasOwnProperty("defaultValue")&&Wo(e,t.type,ie(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function qa(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Wo(e,t,r){(t!=="number"||Sn(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Lr=Array.isArray;function dr(e,t,r,n){if(e=e.options,t){t={};for(var o=0;o<r.length;o++)t["$"+r[o]]=!0;for(r=0;r<e.length;r++)o=t.hasOwnProperty("$"+e[r].value),e[r].selected!==o&&(e[r].selected=o),o&&n&&(e[r].defaultSelected=!0)}else{for(r=""+ie(r),t=null,o=0;o<e.length;o++){if(e[o].value===r){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Uo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(u(91));return M({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Za(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(u(92));if(Lr(r)){if(1<r.length)throw Error(u(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:ie(r)}}function Xa(e,t){var r=ie(t.value),n=ie(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function Ja(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function el(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ho(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?el(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Fn,tl=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,o){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Fn=Fn||document.createElement("div"),Fn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Fn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Rr(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var Or={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},fu=["Webkit","ms","Moz","O"];Object.keys(Or).forEach(function(e){fu.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Or[t]=Or[e]})});function rl(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||Or.hasOwnProperty(e)&&Or[e]?(""+t).trim():t+"px"}function nl(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,o=rl(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,o):e[r]=o}}var mu=M({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Vo(e,t){if(t){if(mu[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(u(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(u(61))}if(t.style!=null&&typeof t.style!="object")throw Error(u(62))}}function Qo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yo=null;function Go(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ko=null,pr=null,fr=null;function ol(e){if(e=ln(e)){if(typeof Ko!="function")throw Error(u(280));var t=e.stateNode;t&&(t=qn(t),Ko(e.stateNode,e.type,t))}}function il(e){pr?fr?fr.push(e):fr=[e]:pr=e}function al(){if(pr){var e=pr,t=fr;if(fr=pr=null,ol(e),t)for(e=0;e<t.length;e++)ol(t[e])}}function ll(e,t){return e(t)}function sl(){}var qo=!1;function cl(e,t,r){if(qo)return e(t,r);qo=!0;try{return ll(e,t,r)}finally{qo=!1,(pr!==null||fr!==null)&&(sl(),al())}}function Tr(e,t){var r=e.stateNode;if(r===null)return null;var n=qn(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(u(231,t,typeof r));return r}var Zo=!1;if(F)try{var Br={};Object.defineProperty(Br,"passive",{get:function(){Zo=!0}}),window.addEventListener("test",Br,Br),window.removeEventListener("test",Br,Br)}catch{Zo=!1}function hu(e,t,r,n,o,a,l,s,c){var y=Array.prototype.slice.call(arguments,3);try{t.apply(r,y)}catch(w){this.onError(w)}}var $r=!1,En=null,zn=!1,Xo=null,yu={onError:function(e){$r=!0,En=e}};function xu(e,t,r,n,o,a,l,s,c){$r=!1,En=null,hu.apply(yu,arguments)}function vu(e,t,r,n,o,a,l,s,c){if(xu.apply(this,arguments),$r){if($r){var y=En;$r=!1,En=null}else throw Error(u(198));zn||(zn=!0,Xo=y)}}function Xt(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function ul(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function dl(e){if(Xt(e)!==e)throw Error(u(188))}function gu(e){var t=e.alternate;if(!t){if(t=Xt(e),t===null)throw Error(u(188));return t!==e?null:e}for(var r=e,n=t;;){var o=r.return;if(o===null)break;var a=o.alternate;if(a===null){if(n=o.return,n!==null){r=n;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===r)return dl(o),e;if(a===n)return dl(o),t;a=a.sibling}throw Error(u(188))}if(r.return!==n.return)r=o,n=a;else{for(var l=!1,s=o.child;s;){if(s===r){l=!0,r=o,n=a;break}if(s===n){l=!0,n=o,r=a;break}s=s.sibling}if(!l){for(s=a.child;s;){if(s===r){l=!0,r=a,n=o;break}if(s===n){l=!0,n=a,r=o;break}s=s.sibling}if(!l)throw Error(u(189))}}if(r.alternate!==n)throw Error(u(190))}if(r.tag!==3)throw Error(u(188));return r.stateNode.current===r?e:t}function pl(e){return e=gu(e),e!==null?fl(e):null}function fl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=fl(e);if(t!==null)return t;e=e.sibling}return null}var ml=x.unstable_scheduleCallback,hl=x.unstable_cancelCallback,wu=x.unstable_shouldYield,bu=x.unstable_requestPaint,be=x.unstable_now,ku=x.unstable_getCurrentPriorityLevel,Jo=x.unstable_ImmediatePriority,yl=x.unstable_UserBlockingPriority,Pn=x.unstable_NormalPriority,ju=x.unstable_LowPriority,xl=x.unstable_IdlePriority,An=null,vt=null;function Cu(e){if(vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(An,e,void 0,(e.current.flags&128)===128)}catch{}}var ut=Math.clz32?Math.clz32:Fu,Nu=Math.log,Su=Math.LN2;function Fu(e){return e>>>=0,e===0?32:31-(Nu(e)/Su|0)|0}var Mn=64,Dn=4194304;function Wr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function _n(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,o=e.suspendedLanes,a=e.pingedLanes,l=r&268435455;if(l!==0){var s=l&~o;s!==0?n=Wr(s):(a&=l,a!==0&&(n=Wr(a)))}else l=r&~o,l!==0?n=Wr(l):a!==0&&(n=Wr(a));if(n===0)return 0;if(t!==0&&t!==n&&(t&o)===0&&(o=n&-n,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if((n&4)!==0&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-ut(t),o=1<<r,n|=e[r],t&=~o;return n}function Eu(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zu(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var l=31-ut(a),s=1<<l,c=o[l];c===-1?((s&r)===0||(s&n)!==0)&&(o[l]=Eu(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}}function ei(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function vl(){var e=Mn;return Mn<<=1,(Mn&4194240)===0&&(Mn=64),e}function ti(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Ur(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ut(t),e[t]=r}function Pu(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var o=31-ut(r),a=1<<o;t[o]=0,n[o]=-1,e[o]=-1,r&=~a}}function ri(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-ut(r),o=1<<n;o&t|e[n]&t&&(e[n]|=t),r&=~o}}var ae=0;function gl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var wl,ni,bl,kl,jl,oi=!1,In=[],Mt=null,Dt=null,_t=null,Hr=new Map,Vr=new Map,It=[],Au="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cl(e,t){switch(e){case"focusin":case"focusout":Mt=null;break;case"dragenter":case"dragleave":Dt=null;break;case"mouseover":case"mouseout":_t=null;break;case"pointerover":case"pointerout":Hr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vr.delete(t.pointerId)}}function Qr(e,t,r,n,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:a,targetContainers:[o]},t!==null&&(t=ln(t),t!==null&&ni(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Mu(e,t,r,n,o){switch(t){case"focusin":return Mt=Qr(Mt,e,t,r,n,o),!0;case"dragenter":return Dt=Qr(Dt,e,t,r,n,o),!0;case"mouseover":return _t=Qr(_t,e,t,r,n,o),!0;case"pointerover":var a=o.pointerId;return Hr.set(a,Qr(Hr.get(a)||null,e,t,r,n,o)),!0;case"gotpointercapture":return a=o.pointerId,Vr.set(a,Qr(Vr.get(a)||null,e,t,r,n,o)),!0}return!1}function Nl(e){var t=Jt(e.target);if(t!==null){var r=Xt(t);if(r!==null){if(t=r.tag,t===13){if(t=ul(r),t!==null){e.blockedOn=t,jl(e.priority,function(){bl(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ln(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=ai(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);Yo=n,r.target.dispatchEvent(n),Yo=null}else return t=ln(r),t!==null&&ni(t),e.blockedOn=r,!1;t.shift()}return!0}function Sl(e,t,r){Ln(e)&&r.delete(t)}function Du(){oi=!1,Mt!==null&&Ln(Mt)&&(Mt=null),Dt!==null&&Ln(Dt)&&(Dt=null),_t!==null&&Ln(_t)&&(_t=null),Hr.forEach(Sl),Vr.forEach(Sl)}function Yr(e,t){e.blockedOn===t&&(e.blockedOn=null,oi||(oi=!0,x.unstable_scheduleCallback(x.unstable_NormalPriority,Du)))}function Gr(e){function t(o){return Yr(o,e)}if(0<In.length){Yr(In[0],e);for(var r=1;r<In.length;r++){var n=In[r];n.blockedOn===e&&(n.blockedOn=null)}}for(Mt!==null&&Yr(Mt,e),Dt!==null&&Yr(Dt,e),_t!==null&&Yr(_t,e),Hr.forEach(t),Vr.forEach(t),r=0;r<It.length;r++)n=It[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<It.length&&(r=It[0],r.blockedOn===null);)Nl(r),r.blockedOn===null&&It.shift()}var mr=Fe.ReactCurrentBatchConfig,Rn=!0;function _u(e,t,r,n){var o=ae,a=mr.transition;mr.transition=null;try{ae=1,ii(e,t,r,n)}finally{ae=o,mr.transition=a}}function Iu(e,t,r,n){var o=ae,a=mr.transition;mr.transition=null;try{ae=4,ii(e,t,r,n)}finally{ae=o,mr.transition=a}}function ii(e,t,r,n){if(Rn){var o=ai(e,t,r,n);if(o===null)ji(e,t,n,On,r),Cl(e,n);else if(Mu(o,e,t,r,n))n.stopPropagation();else if(Cl(e,n),t&4&&-1<Au.indexOf(e)){for(;o!==null;){var a=ln(o);if(a!==null&&wl(a),a=ai(e,t,r,n),a===null&&ji(e,t,n,On,r),a===o)break;o=a}o!==null&&n.stopPropagation()}else ji(e,t,n,null,r)}}var On=null;function ai(e,t,r,n){if(On=null,e=Go(n),e=Jt(e),e!==null)if(t=Xt(e),t===null)e=null;else if(r=t.tag,r===13){if(e=ul(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return On=e,null}function Fl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ku()){case Jo:return 1;case yl:return 4;case Pn:case ju:return 16;case xl:return 536870912;default:return 16}default:return 16}}var Lt=null,li=null,Tn=null;function El(){if(Tn)return Tn;var e,t=li,r=t.length,n,o="value"in Lt?Lt.value:Lt.textContent,a=o.length;for(e=0;e<r&&t[e]===o[e];e++);var l=r-e;for(n=1;n<=l&&t[r-n]===o[a-n];n++);return Tn=o.slice(e,1<n?1-n:void 0)}function Bn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function $n(){return!0}function zl(){return!1}function Ze(e){function t(r,n,o,a,l){this._reactName=r,this._targetInst=o,this.type=n,this.nativeEvent=a,this.target=l,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(r=e[s],this[s]=r?r(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?$n:zl,this.isPropagationStopped=zl,this}return M(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=$n)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=$n)},persist:function(){},isPersistent:$n}),t}var hr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},si=Ze(hr),Kr=M({},hr,{view:0,detail:0}),Lu=Ze(Kr),ci,ui,qr,Wn=M({},Kr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qr&&(qr&&e.type==="mousemove"?(ci=e.screenX-qr.screenX,ui=e.screenY-qr.screenY):ui=ci=0,qr=e),ci)},movementY:function(e){return"movementY"in e?e.movementY:ui}}),Pl=Ze(Wn),Ru=M({},Wn,{dataTransfer:0}),Ou=Ze(Ru),Tu=M({},Kr,{relatedTarget:0}),di=Ze(Tu),Bu=M({},hr,{animationName:0,elapsedTime:0,pseudoElement:0}),$u=Ze(Bu),Wu=M({},hr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Uu=Ze(Wu),Hu=M({},hr,{data:0}),Al=Ze(Hu),Vu={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qu={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yu={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gu(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Yu[e])?!!t[e]:!1}function pi(){return Gu}var Ku=M({},Kr,{key:function(e){if(e.key){var t=Vu[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Bn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Qu[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pi,charCode:function(e){return e.type==="keypress"?Bn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qu=Ze(Ku),Zu=M({},Wn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ml=Ze(Zu),Xu=M({},Kr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pi}),Ju=Ze(Xu),ed=M({},hr,{propertyName:0,elapsedTime:0,pseudoElement:0}),td=Ze(ed),rd=M({},Wn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),nd=Ze(rd),od=[9,13,27,32],fi=F&&"CompositionEvent"in window,Zr=null;F&&"documentMode"in document&&(Zr=document.documentMode);var id=F&&"TextEvent"in window&&!Zr,Dl=F&&(!fi||Zr&&8<Zr&&11>=Zr),_l=" ",Il=!1;function Ll(e,t){switch(e){case"keyup":return od.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yr=!1;function ad(e,t){switch(e){case"compositionend":return Rl(t);case"keypress":return t.which!==32?null:(Il=!0,_l);case"textInput":return e=t.data,e===_l&&Il?null:e;default:return null}}function ld(e,t){if(yr)return e==="compositionend"||!fi&&Ll(e,t)?(e=El(),Tn=li=Lt=null,yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Dl&&t.locale!=="ko"?null:t.data;default:return null}}var sd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ol(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!sd[e.type]:t==="textarea"}function Tl(e,t,r,n){il(n),t=Yn(t,"onChange"),0<t.length&&(r=new si("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var Xr=null,Jr=null;function cd(e){ns(e,0)}function Un(e){var t=br(e);if(Ya(t))return e}function ud(e,t){if(e==="change")return t}var Bl=!1;if(F){var mi;if(F){var hi="oninput"in document;if(!hi){var $l=document.createElement("div");$l.setAttribute("oninput","return;"),hi=typeof $l.oninput=="function"}mi=hi}else mi=!1;Bl=mi&&(!document.documentMode||9<document.documentMode)}function Wl(){Xr&&(Xr.detachEvent("onpropertychange",Ul),Jr=Xr=null)}function Ul(e){if(e.propertyName==="value"&&Un(Jr)){var t=[];Tl(t,Jr,e,Go(e)),cl(cd,t)}}function dd(e,t,r){e==="focusin"?(Wl(),Xr=t,Jr=r,Xr.attachEvent("onpropertychange",Ul)):e==="focusout"&&Wl()}function pd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Un(Jr)}function fd(e,t){if(e==="click")return Un(t)}function md(e,t){if(e==="input"||e==="change")return Un(t)}function hd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var dt=typeof Object.is=="function"?Object.is:hd;function en(e,t){if(dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var o=r[n];if(!L.call(t,o)||!dt(e[o],t[o]))return!1}return!0}function Hl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vl(e,t){var r=Hl(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Hl(r)}}function Ql(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ql(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yl(){for(var e=window,t=Sn();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Sn(e.document)}return t}function yi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function yd(e){var t=Yl(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&Ql(r.ownerDocument.documentElement,r)){if(n!==null&&yi(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=r.textContent.length,a=Math.min(n.start,o);n=n.end===void 0?a:Math.min(n.end,o),!e.extend&&a>n&&(o=n,n=a,a=o),o=Vl(r,a);var l=Vl(r,n);o&&l&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var xd=F&&"documentMode"in document&&11>=document.documentMode,xr=null,xi=null,tn=null,vi=!1;function Gl(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;vi||xr==null||xr!==Sn(n)||(n=xr,"selectionStart"in n&&yi(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),tn&&en(tn,n)||(tn=n,n=Yn(xi,"onSelect"),0<n.length&&(t=new si("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=xr)))}function Hn(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var vr={animationend:Hn("Animation","AnimationEnd"),animationiteration:Hn("Animation","AnimationIteration"),animationstart:Hn("Animation","AnimationStart"),transitionend:Hn("Transition","TransitionEnd")},gi={},Kl={};F&&(Kl=document.createElement("div").style,"AnimationEvent"in window||(delete vr.animationend.animation,delete vr.animationiteration.animation,delete vr.animationstart.animation),"TransitionEvent"in window||delete vr.transitionend.transition);function Vn(e){if(gi[e])return gi[e];if(!vr[e])return e;var t=vr[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in Kl)return gi[e]=t[r];return e}var ql=Vn("animationend"),Zl=Vn("animationiteration"),Xl=Vn("animationstart"),Jl=Vn("transitionend"),es=new Map,ts="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Rt(e,t){es.set(e,t),N(t,[e])}for(var wi=0;wi<ts.length;wi++){var bi=ts[wi],vd=bi.toLowerCase(),gd=bi[0].toUpperCase()+bi.slice(1);Rt(vd,"on"+gd)}Rt(ql,"onAnimationEnd"),Rt(Zl,"onAnimationIteration"),Rt(Xl,"onAnimationStart"),Rt("dblclick","onDoubleClick"),Rt("focusin","onFocus"),Rt("focusout","onBlur"),Rt(Jl,"onTransitionEnd"),S("onMouseEnter",["mouseout","mouseover"]),S("onMouseLeave",["mouseout","mouseover"]),S("onPointerEnter",["pointerout","pointerover"]),S("onPointerLeave",["pointerout","pointerover"]),N("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),N("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),N("onBeforeInput",["compositionend","keypress","textInput","paste"]),N("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),N("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),N("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wd=new Set("cancel close invalid load scroll toggle".split(" ").concat(rn));function rs(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,vu(n,t,void 0,e),e.currentTarget=null}function ns(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],o=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var l=n.length-1;0<=l;l--){var s=n[l],c=s.instance,y=s.currentTarget;if(s=s.listener,c!==a&&o.isPropagationStopped())break e;rs(o,s,y),a=c}else for(l=0;l<n.length;l++){if(s=n[l],c=s.instance,y=s.currentTarget,s=s.listener,c!==a&&o.isPropagationStopped())break e;rs(o,s,y),a=c}}}if(zn)throw e=Xo,zn=!1,Xo=null,e}function de(e,t){var r=t[zi];r===void 0&&(r=t[zi]=new Set);var n=e+"__bubble";r.has(n)||(os(t,e,2,!1),r.add(n))}function ki(e,t,r){var n=0;t&&(n|=4),os(r,e,n,t)}var Qn="_reactListening"+Math.random().toString(36).slice(2);function nn(e){if(!e[Qn]){e[Qn]=!0,z.forEach(function(r){r!=="selectionchange"&&(wd.has(r)||ki(r,!1,e),ki(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Qn]||(t[Qn]=!0,ki("selectionchange",!1,t))}}function os(e,t,r,n){switch(Fl(t)){case 1:var o=_u;break;case 4:o=Iu;break;default:o=ii}r=o.bind(null,t,r,e),o=void 0,!Zo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,r,{capture:!0,passive:o}):e.addEventListener(t,r,!0):o!==void 0?e.addEventListener(t,r,{passive:o}):e.addEventListener(t,r,!1)}function ji(e,t,r,n,o){var a=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var l=n.tag;if(l===3||l===4){var s=n.stateNode.containerInfo;if(s===o||s.nodeType===8&&s.parentNode===o)break;if(l===4)for(l=n.return;l!==null;){var c=l.tag;if((c===3||c===4)&&(c=l.stateNode.containerInfo,c===o||c.nodeType===8&&c.parentNode===o))return;l=l.return}for(;s!==null;){if(l=Jt(s),l===null)return;if(c=l.tag,c===5||c===6){n=a=l;continue e}s=s.parentNode}}n=n.return}cl(function(){var y=a,w=Go(r),b=[];e:{var v=es.get(e);if(v!==void 0){var P=si,D=e;switch(e){case"keypress":if(Bn(r)===0)break e;case"keydown":case"keyup":P=qu;break;case"focusin":D="focus",P=di;break;case"focusout":D="blur",P=di;break;case"beforeblur":case"afterblur":P=di;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":P=Pl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":P=Ou;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":P=Ju;break;case ql:case Zl:case Xl:P=$u;break;case Jl:P=td;break;case"scroll":P=Lu;break;case"wheel":P=nd;break;case"copy":case"cut":case"paste":P=Uu;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":P=Ml}var _=(t&4)!==0,ke=!_&&e==="scroll",m=_?v!==null?v+"Capture":null:v;_=[];for(var d=y,h;d!==null;){h=d;var j=h.stateNode;if(h.tag===5&&j!==null&&(h=j,m!==null&&(j=Tr(d,m),j!=null&&_.push(on(d,j,h)))),ke)break;d=d.return}0<_.length&&(v=new P(v,D,null,r,w),b.push({event:v,listeners:_}))}}if((t&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",P=e==="mouseout"||e==="pointerout",v&&r!==Yo&&(D=r.relatedTarget||r.fromElement)&&(Jt(D)||D[jt]))break e;if((P||v)&&(v=w.window===w?w:(v=w.ownerDocument)?v.defaultView||v.parentWindow:window,P?(D=r.relatedTarget||r.toElement,P=y,D=D?Jt(D):null,D!==null&&(ke=Xt(D),D!==ke||D.tag!==5&&D.tag!==6)&&(D=null)):(P=null,D=y),P!==D)){if(_=Pl,j="onMouseLeave",m="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(_=Ml,j="onPointerLeave",m="onPointerEnter",d="pointer"),ke=P==null?v:br(P),h=D==null?v:br(D),v=new _(j,d+"leave",P,r,w),v.target=ke,v.relatedTarget=h,j=null,Jt(w)===y&&(_=new _(m,d+"enter",D,r,w),_.target=h,_.relatedTarget=ke,j=_),ke=j,P&&D)t:{for(_=P,m=D,d=0,h=_;h;h=gr(h))d++;for(h=0,j=m;j;j=gr(j))h++;for(;0<d-h;)_=gr(_),d--;for(;0<h-d;)m=gr(m),h--;for(;d--;){if(_===m||m!==null&&_===m.alternate)break t;_=gr(_),m=gr(m)}_=null}else _=null;P!==null&&is(b,v,P,_,!1),D!==null&&ke!==null&&is(b,ke,D,_,!0)}}e:{if(v=y?br(y):window,P=v.nodeName&&v.nodeName.toLowerCase(),P==="select"||P==="input"&&v.type==="file")var I=ud;else if(Ol(v))if(Bl)I=md;else{I=pd;var T=dd}else(P=v.nodeName)&&P.toLowerCase()==="input"&&(v.type==="checkbox"||v.type==="radio")&&(I=fd);if(I&&(I=I(e,y))){Tl(b,I,r,w);break e}T&&T(e,v,y),e==="focusout"&&(T=v._wrapperState)&&T.controlled&&v.type==="number"&&Wo(v,"number",v.value)}switch(T=y?br(y):window,e){case"focusin":(Ol(T)||T.contentEditable==="true")&&(xr=T,xi=y,tn=null);break;case"focusout":tn=xi=xr=null;break;case"mousedown":vi=!0;break;case"contextmenu":case"mouseup":case"dragend":vi=!1,Gl(b,r,w);break;case"selectionchange":if(xd)break;case"keydown":case"keyup":Gl(b,r,w)}var B;if(fi)e:{switch(e){case"compositionstart":var W="onCompositionStart";break e;case"compositionend":W="onCompositionEnd";break e;case"compositionupdate":W="onCompositionUpdate";break e}W=void 0}else yr?Ll(e,r)&&(W="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(W="onCompositionStart");W&&(Dl&&r.locale!=="ko"&&(yr||W!=="onCompositionStart"?W==="onCompositionEnd"&&yr&&(B=El()):(Lt=w,li="value"in Lt?Lt.value:Lt.textContent,yr=!0)),T=Yn(y,W),0<T.length&&(W=new Al(W,e,null,r,w),b.push({event:W,listeners:T}),B?W.data=B:(B=Rl(r),B!==null&&(W.data=B)))),(B=id?ad(e,r):ld(e,r))&&(y=Yn(y,"onBeforeInput"),0<y.length&&(w=new Al("onBeforeInput","beforeinput",null,r,w),b.push({event:w,listeners:y}),w.data=B))}ns(b,t)})}function on(e,t,r){return{instance:e,listener:t,currentTarget:r}}function Yn(e,t){for(var r=t+"Capture",n=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=Tr(e,r),a!=null&&n.unshift(on(e,a,o)),a=Tr(e,t),a!=null&&n.push(on(e,a,o))),e=e.return}return n}function gr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function is(e,t,r,n,o){for(var a=t._reactName,l=[];r!==null&&r!==n;){var s=r,c=s.alternate,y=s.stateNode;if(c!==null&&c===n)break;s.tag===5&&y!==null&&(s=y,o?(c=Tr(r,a),c!=null&&l.unshift(on(r,c,s))):o||(c=Tr(r,a),c!=null&&l.push(on(r,c,s)))),r=r.return}l.length!==0&&e.push({event:t,listeners:l})}var bd=/\r\n?/g,kd=/\u0000|\uFFFD/g;function as(e){return(typeof e=="string"?e:""+e).replace(bd,`
`).replace(kd,"")}function Gn(e,t,r){if(t=as(t),as(e)!==t&&r)throw Error(u(425))}function Kn(){}var Ci=null,Ni=null;function Si(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Fi=typeof setTimeout=="function"?setTimeout:void 0,jd=typeof clearTimeout=="function"?clearTimeout:void 0,ls=typeof Promise=="function"?Promise:void 0,Cd=typeof queueMicrotask=="function"?queueMicrotask:typeof ls<"u"?function(e){return ls.resolve(null).then(e).catch(Nd)}:Fi;function Nd(e){setTimeout(function(){throw e})}function Ei(e,t){var r=t,n=0;do{var o=r.nextSibling;if(e.removeChild(r),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(n===0){e.removeChild(o),Gr(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=o}while(r);Gr(t)}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ss(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var wr=Math.random().toString(36).slice(2),gt="__reactFiber$"+wr,an="__reactProps$"+wr,jt="__reactContainer$"+wr,zi="__reactEvents$"+wr,Sd="__reactListeners$"+wr,Fd="__reactHandles$"+wr;function Jt(e){var t=e[gt];if(t)return t;for(var r=e.parentNode;r;){if(t=r[jt]||r[gt]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=ss(e);e!==null;){if(r=e[gt])return r;e=ss(e)}return t}e=r,r=e.parentNode}return null}function ln(e){return e=e[gt]||e[jt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function br(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function qn(e){return e[an]||null}var Pi=[],kr=-1;function Tt(e){return{current:e}}function pe(e){0>kr||(e.current=Pi[kr],Pi[kr]=null,kr--)}function ue(e,t){kr++,Pi[kr]=e.current,e.current=t}var Bt={},Le=Tt(Bt),Ue=Tt(!1),er=Bt;function jr(e,t){var r=e.type.contextTypes;if(!r)return Bt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in r)o[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function He(e){return e=e.childContextTypes,e!=null}function Zn(){pe(Ue),pe(Le)}function cs(e,t,r){if(Le.current!==Bt)throw Error(u(168));ue(Le,t),ue(Ue,r)}function us(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var o in n)if(!(o in t))throw Error(u(108,ce(e)||"Unknown",o));return M({},r,n)}function Xn(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Bt,er=Le.current,ue(Le,e),ue(Ue,Ue.current),!0}function ds(e,t,r){var n=e.stateNode;if(!n)throw Error(u(169));r?(e=us(e,t,er),n.__reactInternalMemoizedMergedChildContext=e,pe(Ue),pe(Le),ue(Le,e)):pe(Ue),ue(Ue,r)}var Ct=null,Jn=!1,Ai=!1;function ps(e){Ct===null?Ct=[e]:Ct.push(e)}function Ed(e){Jn=!0,ps(e)}function $t(){if(!Ai&&Ct!==null){Ai=!0;var e=0,t=ae;try{var r=Ct;for(ae=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}Ct=null,Jn=!1}catch(o){throw Ct!==null&&(Ct=Ct.slice(e+1)),ml(Jo,$t),o}finally{ae=t,Ai=!1}}return null}var Cr=[],Nr=0,eo=null,to=0,rt=[],nt=0,tr=null,Nt=1,St="";function rr(e,t){Cr[Nr++]=to,Cr[Nr++]=eo,eo=e,to=t}function fs(e,t,r){rt[nt++]=Nt,rt[nt++]=St,rt[nt++]=tr,tr=e;var n=Nt;e=St;var o=32-ut(n)-1;n&=~(1<<o),r+=1;var a=32-ut(t)+o;if(30<a){var l=o-o%5;a=(n&(1<<l)-1).toString(32),n>>=l,o-=l,Nt=1<<32-ut(t)+o|r<<o|n,St=a+e}else Nt=1<<a|r<<o|n,St=e}function Mi(e){e.return!==null&&(rr(e,1),fs(e,1,0))}function Di(e){for(;e===eo;)eo=Cr[--Nr],Cr[Nr]=null,to=Cr[--Nr],Cr[Nr]=null;for(;e===tr;)tr=rt[--nt],rt[nt]=null,St=rt[--nt],rt[nt]=null,Nt=rt[--nt],rt[nt]=null}var Xe=null,Je=null,he=!1,pt=null;function ms(e,t){var r=lt(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function hs(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Xe=e,Je=Ot(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Xe=e,Je=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=tr!==null?{id:Nt,overflow:St}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=lt(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,Xe=e,Je=null,!0):!1;default:return!1}}function _i(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ii(e){if(he){var t=Je;if(t){var r=t;if(!hs(e,t)){if(_i(e))throw Error(u(418));t=Ot(r.nextSibling);var n=Xe;t&&hs(e,t)?ms(n,r):(e.flags=e.flags&-4097|2,he=!1,Xe=e)}}else{if(_i(e))throw Error(u(418));e.flags=e.flags&-4097|2,he=!1,Xe=e}}}function ys(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Xe=e}function ro(e){if(e!==Xe)return!1;if(!he)return ys(e),he=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Si(e.type,e.memoizedProps)),t&&(t=Je)){if(_i(e))throw xs(),Error(u(418));for(;t;)ms(e,t),t=Ot(t.nextSibling)}if(ys(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){Je=Ot(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}Je=null}}else Je=Xe?Ot(e.stateNode.nextSibling):null;return!0}function xs(){for(var e=Je;e;)e=Ot(e.nextSibling)}function Sr(){Je=Xe=null,he=!1}function Li(e){pt===null?pt=[e]:pt.push(e)}var zd=Fe.ReactCurrentBatchConfig;function sn(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(u(309));var n=r.stateNode}if(!n)throw Error(u(147,e));var o=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(l){var s=o.refs;l===null?delete s[a]:s[a]=l},t._stringRef=a,t)}if(typeof e!="string")throw Error(u(284));if(!r._owner)throw Error(u(290,e))}return e}function no(e,t){throw e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function vs(e){var t=e._init;return t(e._payload)}function gs(e){function t(m,d){if(e){var h=m.deletions;h===null?(m.deletions=[d],m.flags|=16):h.push(d)}}function r(m,d){if(!e)return null;for(;d!==null;)t(m,d),d=d.sibling;return null}function n(m,d){for(m=new Map;d!==null;)d.key!==null?m.set(d.key,d):m.set(d.index,d),d=d.sibling;return m}function o(m,d){return m=Kt(m,d),m.index=0,m.sibling=null,m}function a(m,d,h){return m.index=h,e?(h=m.alternate,h!==null?(h=h.index,h<d?(m.flags|=2,d):h):(m.flags|=2,d)):(m.flags|=1048576,d)}function l(m){return e&&m.alternate===null&&(m.flags|=2),m}function s(m,d,h,j){return d===null||d.tag!==6?(d=Fa(h,m.mode,j),d.return=m,d):(d=o(d,h),d.return=m,d)}function c(m,d,h,j){var I=h.type;return I===Ie?w(m,d,h.props.children,j,h.key):d!==null&&(d.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===We&&vs(I)===d.type)?(j=o(d,h.props),j.ref=sn(m,d,h),j.return=m,j):(j=Eo(h.type,h.key,h.props,null,m.mode,j),j.ref=sn(m,d,h),j.return=m,j)}function y(m,d,h,j){return d===null||d.tag!==4||d.stateNode.containerInfo!==h.containerInfo||d.stateNode.implementation!==h.implementation?(d=Ea(h,m.mode,j),d.return=m,d):(d=o(d,h.children||[]),d.return=m,d)}function w(m,d,h,j,I){return d===null||d.tag!==7?(d=ur(h,m.mode,j,I),d.return=m,d):(d=o(d,h),d.return=m,d)}function b(m,d,h){if(typeof d=="string"&&d!==""||typeof d=="number")return d=Fa(""+d,m.mode,h),d.return=m,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Ke:return h=Eo(d.type,d.key,d.props,null,m.mode,h),h.ref=sn(m,null,d),h.return=m,h;case Ae:return d=Ea(d,m.mode,h),d.return=m,d;case We:var j=d._init;return b(m,j(d._payload),h)}if(Lr(d)||$(d))return d=ur(d,m.mode,h,null),d.return=m,d;no(m,d)}return null}function v(m,d,h,j){var I=d!==null?d.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return I!==null?null:s(m,d,""+h,j);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Ke:return h.key===I?c(m,d,h,j):null;case Ae:return h.key===I?y(m,d,h,j):null;case We:return I=h._init,v(m,d,I(h._payload),j)}if(Lr(h)||$(h))return I!==null?null:w(m,d,h,j,null);no(m,h)}return null}function P(m,d,h,j,I){if(typeof j=="string"&&j!==""||typeof j=="number")return m=m.get(h)||null,s(d,m,""+j,I);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Ke:return m=m.get(j.key===null?h:j.key)||null,c(d,m,j,I);case Ae:return m=m.get(j.key===null?h:j.key)||null,y(d,m,j,I);case We:var T=j._init;return P(m,d,h,T(j._payload),I)}if(Lr(j)||$(j))return m=m.get(h)||null,w(d,m,j,I,null);no(d,j)}return null}function D(m,d,h,j){for(var I=null,T=null,B=d,W=d=0,Pe=null;B!==null&&W<h.length;W++){B.index>W?(Pe=B,B=null):Pe=B.sibling;var ee=v(m,B,h[W],j);if(ee===null){B===null&&(B=Pe);break}e&&B&&ee.alternate===null&&t(m,B),d=a(ee,d,W),T===null?I=ee:T.sibling=ee,T=ee,B=Pe}if(W===h.length)return r(m,B),he&&rr(m,W),I;if(B===null){for(;W<h.length;W++)B=b(m,h[W],j),B!==null&&(d=a(B,d,W),T===null?I=B:T.sibling=B,T=B);return he&&rr(m,W),I}for(B=n(m,B);W<h.length;W++)Pe=P(B,m,W,h[W],j),Pe!==null&&(e&&Pe.alternate!==null&&B.delete(Pe.key===null?W:Pe.key),d=a(Pe,d,W),T===null?I=Pe:T.sibling=Pe,T=Pe);return e&&B.forEach(function(qt){return t(m,qt)}),he&&rr(m,W),I}function _(m,d,h,j){var I=$(h);if(typeof I!="function")throw Error(u(150));if(h=I.call(h),h==null)throw Error(u(151));for(var T=I=null,B=d,W=d=0,Pe=null,ee=h.next();B!==null&&!ee.done;W++,ee=h.next()){B.index>W?(Pe=B,B=null):Pe=B.sibling;var qt=v(m,B,ee.value,j);if(qt===null){B===null&&(B=Pe);break}e&&B&&qt.alternate===null&&t(m,B),d=a(qt,d,W),T===null?I=qt:T.sibling=qt,T=qt,B=Pe}if(ee.done)return r(m,B),he&&rr(m,W),I;if(B===null){for(;!ee.done;W++,ee=h.next())ee=b(m,ee.value,j),ee!==null&&(d=a(ee,d,W),T===null?I=ee:T.sibling=ee,T=ee);return he&&rr(m,W),I}for(B=n(m,B);!ee.done;W++,ee=h.next())ee=P(B,m,W,ee.value,j),ee!==null&&(e&&ee.alternate!==null&&B.delete(ee.key===null?W:ee.key),d=a(ee,d,W),T===null?I=ee:T.sibling=ee,T=ee);return e&&B.forEach(function(sp){return t(m,sp)}),he&&rr(m,W),I}function ke(m,d,h,j){if(typeof h=="object"&&h!==null&&h.type===Ie&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Ke:e:{for(var I=h.key,T=d;T!==null;){if(T.key===I){if(I=h.type,I===Ie){if(T.tag===7){r(m,T.sibling),d=o(T,h.props.children),d.return=m,m=d;break e}}else if(T.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===We&&vs(I)===T.type){r(m,T.sibling),d=o(T,h.props),d.ref=sn(m,T,h),d.return=m,m=d;break e}r(m,T);break}else t(m,T);T=T.sibling}h.type===Ie?(d=ur(h.props.children,m.mode,j,h.key),d.return=m,m=d):(j=Eo(h.type,h.key,h.props,null,m.mode,j),j.ref=sn(m,d,h),j.return=m,m=j)}return l(m);case Ae:e:{for(T=h.key;d!==null;){if(d.key===T)if(d.tag===4&&d.stateNode.containerInfo===h.containerInfo&&d.stateNode.implementation===h.implementation){r(m,d.sibling),d=o(d,h.children||[]),d.return=m,m=d;break e}else{r(m,d);break}else t(m,d);d=d.sibling}d=Ea(h,m.mode,j),d.return=m,m=d}return l(m);case We:return T=h._init,ke(m,d,T(h._payload),j)}if(Lr(h))return D(m,d,h,j);if($(h))return _(m,d,h,j);no(m,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,d!==null&&d.tag===6?(r(m,d.sibling),d=o(d,h),d.return=m,m=d):(r(m,d),d=Fa(h,m.mode,j),d.return=m,m=d),l(m)):r(m,d)}return ke}var Fr=gs(!0),ws=gs(!1),oo=Tt(null),io=null,Er=null,Ri=null;function Oi(){Ri=Er=io=null}function Ti(e){var t=oo.current;pe(oo),e._currentValue=t}function Bi(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function zr(e,t){io=e,Ri=Er=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ve=!0),e.firstContext=null)}function ot(e){var t=e._currentValue;if(Ri!==e)if(e={context:e,memoizedValue:t,next:null},Er===null){if(io===null)throw Error(u(308));Er=e,io.dependencies={lanes:0,firstContext:e}}else Er=Er.next=e;return t}var nr=null;function $i(e){nr===null?nr=[e]:nr.push(e)}function bs(e,t,r,n){var o=t.interleaved;return o===null?(r.next=r,$i(t)):(r.next=o.next,o.next=r),t.interleaved=r,Ft(e,n)}function Ft(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Wt=!1;function Wi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ks(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Et(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Ut(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Z&2)!==0){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,Ft(e,r)}return o=n.interleaved,o===null?(t.next=t,$i(n)):(t.next=o.next,o.next=t),n.interleaved=t,Ft(e,r)}function ao(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,ri(e,r)}}function js(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var o=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var l={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?o=a=l:a=a.next=l,r=r.next}while(r!==null);a===null?o=a=t:a=a.next=t}else o=a=t;r={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function lo(e,t,r,n){var o=e.updateQueue;Wt=!1;var a=o.firstBaseUpdate,l=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var c=s,y=c.next;c.next=null,l===null?a=y:l.next=y,l=c;var w=e.alternate;w!==null&&(w=w.updateQueue,s=w.lastBaseUpdate,s!==l&&(s===null?w.firstBaseUpdate=y:s.next=y,w.lastBaseUpdate=c))}if(a!==null){var b=o.baseState;l=0,w=y=c=null,s=a;do{var v=s.lane,P=s.eventTime;if((n&v)===v){w!==null&&(w=w.next={eventTime:P,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var D=e,_=s;switch(v=t,P=r,_.tag){case 1:if(D=_.payload,typeof D=="function"){b=D.call(P,b,v);break e}b=D;break e;case 3:D.flags=D.flags&-65537|128;case 0:if(D=_.payload,v=typeof D=="function"?D.call(P,b,v):D,v==null)break e;b=M({},b,v);break e;case 2:Wt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,v=o.effects,v===null?o.effects=[s]:v.push(s))}else P={eventTime:P,lane:v,tag:s.tag,payload:s.payload,callback:s.callback,next:null},w===null?(y=w=P,c=b):w=w.next=P,l|=v;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;v=s,s=v.next,v.next=null,o.lastBaseUpdate=v,o.shared.pending=null}}while(!0);if(w===null&&(c=b),o.baseState=c,o.firstBaseUpdate=y,o.lastBaseUpdate=w,t=o.shared.interleaved,t!==null){o=t;do l|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);ar|=l,e.lanes=l,e.memoizedState=b}}function Cs(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],o=n.callback;if(o!==null){if(n.callback=null,n=r,typeof o!="function")throw Error(u(191,o));o.call(n)}}}var cn={},wt=Tt(cn),un=Tt(cn),dn=Tt(cn);function or(e){if(e===cn)throw Error(u(174));return e}function Ui(e,t){switch(ue(dn,t),ue(un,e),ue(wt,cn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ho(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ho(t,e)}pe(wt),ue(wt,t)}function Pr(){pe(wt),pe(un),pe(dn)}function Ns(e){or(dn.current);var t=or(wt.current),r=Ho(t,e.type);t!==r&&(ue(un,e),ue(wt,r))}function Hi(e){un.current===e&&(pe(wt),pe(un))}var ye=Tt(0);function so(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vi=[];function Qi(){for(var e=0;e<Vi.length;e++)Vi[e]._workInProgressVersionPrimary=null;Vi.length=0}var co=Fe.ReactCurrentDispatcher,Yi=Fe.ReactCurrentBatchConfig,ir=0,xe=null,Ce=null,Ee=null,uo=!1,pn=!1,fn=0,Pd=0;function Re(){throw Error(u(321))}function Gi(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!dt(e[r],t[r]))return!1;return!0}function Ki(e,t,r,n,o,a){if(ir=a,xe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,co.current=e===null||e.memoizedState===null?_d:Id,e=r(n,o),pn){a=0;do{if(pn=!1,fn=0,25<=a)throw Error(u(301));a+=1,Ee=Ce=null,t.updateQueue=null,co.current=Ld,e=r(n,o)}while(pn)}if(co.current=mo,t=Ce!==null&&Ce.next!==null,ir=0,Ee=Ce=xe=null,uo=!1,t)throw Error(u(300));return e}function qi(){var e=fn!==0;return fn=0,e}function bt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ee===null?xe.memoizedState=Ee=e:Ee=Ee.next=e,Ee}function it(){if(Ce===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=Ee===null?xe.memoizedState:Ee.next;if(t!==null)Ee=t,Ce=e;else{if(e===null)throw Error(u(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},Ee===null?xe.memoizedState=Ee=e:Ee=Ee.next=e}return Ee}function mn(e,t){return typeof t=="function"?t(e):t}function Zi(e){var t=it(),r=t.queue;if(r===null)throw Error(u(311));r.lastRenderedReducer=e;var n=Ce,o=n.baseQueue,a=r.pending;if(a!==null){if(o!==null){var l=o.next;o.next=a.next,a.next=l}n.baseQueue=o=a,r.pending=null}if(o!==null){a=o.next,n=n.baseState;var s=l=null,c=null,y=a;do{var w=y.lane;if((ir&w)===w)c!==null&&(c=c.next={lane:0,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),n=y.hasEagerState?y.eagerState:e(n,y.action);else{var b={lane:w,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null};c===null?(s=c=b,l=n):c=c.next=b,xe.lanes|=w,ar|=w}y=y.next}while(y!==null&&y!==a);c===null?l=n:c.next=s,dt(n,t.memoizedState)||(Ve=!0),t.memoizedState=n,t.baseState=l,t.baseQueue=c,r.lastRenderedState=n}if(e=r.interleaved,e!==null){o=e;do a=o.lane,xe.lanes|=a,ar|=a,o=o.next;while(o!==e)}else o===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function Xi(e){var t=it(),r=t.queue;if(r===null)throw Error(u(311));r.lastRenderedReducer=e;var n=r.dispatch,o=r.pending,a=t.memoizedState;if(o!==null){r.pending=null;var l=o=o.next;do a=e(a,l.action),l=l.next;while(l!==o);dt(a,t.memoizedState)||(Ve=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,n]}function Ss(){}function Fs(e,t){var r=xe,n=it(),o=t(),a=!dt(n.memoizedState,o);if(a&&(n.memoizedState=o,Ve=!0),n=n.queue,Ji(Ps.bind(null,r,n,e),[e]),n.getSnapshot!==t||a||Ee!==null&&Ee.memoizedState.tag&1){if(r.flags|=2048,hn(9,zs.bind(null,r,n,o,t),void 0,null),ze===null)throw Error(u(349));(ir&30)!==0||Es(r,t,o)}return o}function Es(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=xe.updateQueue,t===null?(t={lastEffect:null,stores:null},xe.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function zs(e,t,r,n){t.value=r,t.getSnapshot=n,As(t)&&Ms(e)}function Ps(e,t,r){return r(function(){As(t)&&Ms(e)})}function As(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!dt(e,r)}catch{return!0}}function Ms(e){var t=Ft(e,1);t!==null&&yt(t,e,1,-1)}function Ds(e){var t=bt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:mn,lastRenderedState:e},t.queue=e,e=e.dispatch=Dd.bind(null,xe,e),[t.memoizedState,e]}function hn(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=xe.updateQueue,t===null?(t={lastEffect:null,stores:null},xe.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function _s(){return it().memoizedState}function po(e,t,r,n){var o=bt();xe.flags|=e,o.memoizedState=hn(1|t,r,void 0,n===void 0?null:n)}function fo(e,t,r,n){var o=it();n=n===void 0?null:n;var a=void 0;if(Ce!==null){var l=Ce.memoizedState;if(a=l.destroy,n!==null&&Gi(n,l.deps)){o.memoizedState=hn(t,r,a,n);return}}xe.flags|=e,o.memoizedState=hn(1|t,r,a,n)}function Is(e,t){return po(8390656,8,e,t)}function Ji(e,t){return fo(2048,8,e,t)}function Ls(e,t){return fo(4,2,e,t)}function Rs(e,t){return fo(4,4,e,t)}function Os(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ts(e,t,r){return r=r!=null?r.concat([e]):null,fo(4,4,Os.bind(null,t,e),r)}function ea(){}function Bs(e,t){var r=it();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Gi(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function $s(e,t){var r=it();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Gi(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function Ws(e,t,r){return(ir&21)===0?(e.baseState&&(e.baseState=!1,Ve=!0),e.memoizedState=r):(dt(r,t)||(r=vl(),xe.lanes|=r,ar|=r,e.baseState=!0),t)}function Ad(e,t){var r=ae;ae=r!==0&&4>r?r:4,e(!0);var n=Yi.transition;Yi.transition={};try{e(!1),t()}finally{ae=r,Yi.transition=n}}function Us(){return it().memoizedState}function Md(e,t,r){var n=Yt(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},Hs(e))Vs(t,r);else if(r=bs(e,t,r,n),r!==null){var o=$e();yt(r,e,n,o),Qs(r,t,n)}}function Dd(e,t,r){var n=Yt(e),o={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(Hs(e))Vs(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var l=t.lastRenderedState,s=a(l,r);if(o.hasEagerState=!0,o.eagerState=s,dt(s,l)){var c=t.interleaved;c===null?(o.next=o,$i(t)):(o.next=c.next,c.next=o),t.interleaved=o;return}}catch{}finally{}r=bs(e,t,o,n),r!==null&&(o=$e(),yt(r,e,n,o),Qs(r,t,n))}}function Hs(e){var t=e.alternate;return e===xe||t!==null&&t===xe}function Vs(e,t){pn=uo=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Qs(e,t,r){if((r&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,ri(e,r)}}var mo={readContext:ot,useCallback:Re,useContext:Re,useEffect:Re,useImperativeHandle:Re,useInsertionEffect:Re,useLayoutEffect:Re,useMemo:Re,useReducer:Re,useRef:Re,useState:Re,useDebugValue:Re,useDeferredValue:Re,useTransition:Re,useMutableSource:Re,useSyncExternalStore:Re,useId:Re,unstable_isNewReconciler:!1},_d={readContext:ot,useCallback:function(e,t){return bt().memoizedState=[e,t===void 0?null:t],e},useContext:ot,useEffect:Is,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,po(4194308,4,Os.bind(null,t,e),r)},useLayoutEffect:function(e,t){return po(4194308,4,e,t)},useInsertionEffect:function(e,t){return po(4,2,e,t)},useMemo:function(e,t){var r=bt();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=bt();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=Md.bind(null,xe,e),[n.memoizedState,e]},useRef:function(e){var t=bt();return e={current:e},t.memoizedState=e},useState:Ds,useDebugValue:ea,useDeferredValue:function(e){return bt().memoizedState=e},useTransition:function(){var e=Ds(!1),t=e[0];return e=Ad.bind(null,e[1]),bt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=xe,o=bt();if(he){if(r===void 0)throw Error(u(407));r=r()}else{if(r=t(),ze===null)throw Error(u(349));(ir&30)!==0||Es(n,t,r)}o.memoizedState=r;var a={value:r,getSnapshot:t};return o.queue=a,Is(Ps.bind(null,n,a,e),[e]),n.flags|=2048,hn(9,zs.bind(null,n,a,r,t),void 0,null),r},useId:function(){var e=bt(),t=ze.identifierPrefix;if(he){var r=St,n=Nt;r=(n&~(1<<32-ut(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=fn++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=Pd++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Id={readContext:ot,useCallback:Bs,useContext:ot,useEffect:Ji,useImperativeHandle:Ts,useInsertionEffect:Ls,useLayoutEffect:Rs,useMemo:$s,useReducer:Zi,useRef:_s,useState:function(){return Zi(mn)},useDebugValue:ea,useDeferredValue:function(e){var t=it();return Ws(t,Ce.memoizedState,e)},useTransition:function(){var e=Zi(mn)[0],t=it().memoizedState;return[e,t]},useMutableSource:Ss,useSyncExternalStore:Fs,useId:Us,unstable_isNewReconciler:!1},Ld={readContext:ot,useCallback:Bs,useContext:ot,useEffect:Ji,useImperativeHandle:Ts,useInsertionEffect:Ls,useLayoutEffect:Rs,useMemo:$s,useReducer:Xi,useRef:_s,useState:function(){return Xi(mn)},useDebugValue:ea,useDeferredValue:function(e){var t=it();return Ce===null?t.memoizedState=e:Ws(t,Ce.memoizedState,e)},useTransition:function(){var e=Xi(mn)[0],t=it().memoizedState;return[e,t]},useMutableSource:Ss,useSyncExternalStore:Fs,useId:Us,unstable_isNewReconciler:!1};function ft(e,t){if(e&&e.defaultProps){t=M({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function ta(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:M({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ho={isMounted:function(e){return(e=e._reactInternals)?Xt(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=$e(),o=Yt(e),a=Et(n,o);a.payload=t,r!=null&&(a.callback=r),t=Ut(e,a,o),t!==null&&(yt(t,e,o,n),ao(t,e,o))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=$e(),o=Yt(e),a=Et(n,o);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=Ut(e,a,o),t!==null&&(yt(t,e,o,n),ao(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=$e(),n=Yt(e),o=Et(r,n);o.tag=2,t!=null&&(o.callback=t),t=Ut(e,o,n),t!==null&&(yt(t,e,n,r),ao(t,e,n))}};function Ys(e,t,r,n,o,a,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,l):t.prototype&&t.prototype.isPureReactComponent?!en(r,n)||!en(o,a):!0}function Gs(e,t,r){var n=!1,o=Bt,a=t.contextType;return typeof a=="object"&&a!==null?a=ot(a):(o=He(t)?er:Le.current,n=t.contextTypes,a=(n=n!=null)?jr(e,o):Bt),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ho,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function Ks(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&ho.enqueueReplaceState(t,t.state,null)}function ra(e,t,r,n){var o=e.stateNode;o.props=r,o.state=e.memoizedState,o.refs={},Wi(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=ot(a):(a=He(t)?er:Le.current,o.context=jr(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(ta(e,t,a,r),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&ho.enqueueReplaceState(o,o.state,null),lo(e,r,o,n),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Ar(e,t){try{var r="",n=t;do r+=X(n),n=n.return;while(n);var o=r}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function na(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function oa(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var Rd=typeof WeakMap=="function"?WeakMap:Map;function qs(e,t,r){r=Et(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){ko||(ko=!0,ga=n),oa(e,t)},r}function Zs(e,t,r){r=Et(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var o=t.value;r.payload=function(){return n(o)},r.callback=function(){oa(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){oa(e,t),typeof n!="function"&&(Vt===null?Vt=new Set([this]):Vt.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),r}function Xs(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new Rd;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(r)||(o.add(r),e=Zd.bind(null,e,t,r),t.then(e,e))}function Js(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function ec(e,t,r,n,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=Et(-1,1),t.tag=2,Ut(r,t,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Od=Fe.ReactCurrentOwner,Ve=!1;function Be(e,t,r,n){t.child=e===null?ws(t,null,r,n):Fr(t,e.child,r,n)}function tc(e,t,r,n,o){r=r.render;var a=t.ref;return zr(t,o),n=Ki(e,t,r,n,a,o),r=qi(),e!==null&&!Ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,zt(e,t,o)):(he&&r&&Mi(t),t.flags|=1,Be(e,t,n,o),t.child)}function rc(e,t,r,n,o){if(e===null){var a=r.type;return typeof a=="function"&&!Sa(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,nc(e,t,a,n,o)):(e=Eo(r.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&o)===0){var l=a.memoizedProps;if(r=r.compare,r=r!==null?r:en,r(l,n)&&e.ref===t.ref)return zt(e,t,o)}return t.flags|=1,e=Kt(a,n),e.ref=t.ref,e.return=t,t.child=e}function nc(e,t,r,n,o){if(e!==null){var a=e.memoizedProps;if(en(a,n)&&e.ref===t.ref)if(Ve=!1,t.pendingProps=n=a,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Ve=!0);else return t.lanes=e.lanes,zt(e,t,o)}return ia(e,t,r,n,o)}function oc(e,t,r){var n=t.pendingProps,o=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ue(Dr,et),et|=r;else{if((r&1073741824)===0)return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ue(Dr,et),et|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:r,ue(Dr,et),et|=n}else a!==null?(n=a.baseLanes|r,t.memoizedState=null):n=r,ue(Dr,et),et|=n;return Be(e,t,o,r),t.child}function ic(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function ia(e,t,r,n,o){var a=He(r)?er:Le.current;return a=jr(t,a),zr(t,o),r=Ki(e,t,r,n,a,o),n=qi(),e!==null&&!Ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,zt(e,t,o)):(he&&n&&Mi(t),t.flags|=1,Be(e,t,r,o),t.child)}function ac(e,t,r,n,o){if(He(r)){var a=!0;Xn(t)}else a=!1;if(zr(t,o),t.stateNode===null)xo(e,t),Gs(t,r,n),ra(t,r,n,o),n=!0;else if(e===null){var l=t.stateNode,s=t.memoizedProps;l.props=s;var c=l.context,y=r.contextType;typeof y=="object"&&y!==null?y=ot(y):(y=He(r)?er:Le.current,y=jr(t,y));var w=r.getDerivedStateFromProps,b=typeof w=="function"||typeof l.getSnapshotBeforeUpdate=="function";b||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==n||c!==y)&&Ks(t,l,n,y),Wt=!1;var v=t.memoizedState;l.state=v,lo(t,n,l,o),c=t.memoizedState,s!==n||v!==c||Ue.current||Wt?(typeof w=="function"&&(ta(t,r,w,n),c=t.memoizedState),(s=Wt||Ys(t,r,s,n,v,c,y))?(b||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=c),l.props=n,l.state=c,l.context=y,n=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,ks(e,t),s=t.memoizedProps,y=t.type===t.elementType?s:ft(t.type,s),l.props=y,b=t.pendingProps,v=l.context,c=r.contextType,typeof c=="object"&&c!==null?c=ot(c):(c=He(r)?er:Le.current,c=jr(t,c));var P=r.getDerivedStateFromProps;(w=typeof P=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==b||v!==c)&&Ks(t,l,n,c),Wt=!1,v=t.memoizedState,l.state=v,lo(t,n,l,o);var D=t.memoizedState;s!==b||v!==D||Ue.current||Wt?(typeof P=="function"&&(ta(t,r,P,n),D=t.memoizedState),(y=Wt||Ys(t,r,y,n,v,D,c)||!1)?(w||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,D,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,D,c)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=D),l.props=n,l.state=D,l.context=c,n=y):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),n=!1)}return aa(e,t,r,n,a,o)}function aa(e,t,r,n,o,a){ic(e,t);var l=(t.flags&128)!==0;if(!n&&!l)return o&&ds(t,r,!1),zt(e,t,a);n=t.stateNode,Od.current=t;var s=l&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&l?(t.child=Fr(t,e.child,null,a),t.child=Fr(t,null,s,a)):Be(e,t,s,a),t.memoizedState=n.state,o&&ds(t,r,!0),t.child}function lc(e){var t=e.stateNode;t.pendingContext?cs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&cs(e,t.context,!1),Ui(e,t.containerInfo)}function sc(e,t,r,n,o){return Sr(),Li(o),t.flags|=256,Be(e,t,r,n),t.child}var la={dehydrated:null,treeContext:null,retryLane:0};function sa(e){return{baseLanes:e,cachePool:null,transitions:null}}function cc(e,t,r){var n=t.pendingProps,o=ye.current,a=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(o&2)!==0),s?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),ue(ye,o&1),e===null)return Ii(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=n.children,e=n.fallback,a?(n=t.mode,a=t.child,l={mode:"hidden",children:l},(n&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=l):a=zo(l,n,0,null),e=ur(e,n,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=sa(r),t.memoizedState=la,e):ca(t,l));if(o=e.memoizedState,o!==null&&(s=o.dehydrated,s!==null))return Td(e,t,l,n,s,o,r);if(a){a=n.fallback,l=t.mode,o=e.child,s=o.sibling;var c={mode:"hidden",children:n.children};return(l&1)===0&&t.child!==o?(n=t.child,n.childLanes=0,n.pendingProps=c,t.deletions=null):(n=Kt(o,c),n.subtreeFlags=o.subtreeFlags&14680064),s!==null?a=Kt(s,a):(a=ur(a,l,r,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,l=e.child.memoizedState,l=l===null?sa(r):{baseLanes:l.baseLanes|r,cachePool:null,transitions:l.transitions},a.memoizedState=l,a.childLanes=e.childLanes&~r,t.memoizedState=la,n}return a=e.child,e=a.sibling,n=Kt(a,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function ca(e,t){return t=zo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function yo(e,t,r,n){return n!==null&&Li(n),Fr(t,e.child,null,r),e=ca(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Td(e,t,r,n,o,a,l){if(r)return t.flags&256?(t.flags&=-257,n=na(Error(u(422))),yo(e,t,l,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,o=t.mode,n=zo({mode:"visible",children:n.children},o,0,null),a=ur(a,o,l,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,(t.mode&1)!==0&&Fr(t,e.child,null,l),t.child.memoizedState=sa(l),t.memoizedState=la,a);if((t.mode&1)===0)return yo(e,t,l,null);if(o.data==="$!"){if(n=o.nextSibling&&o.nextSibling.dataset,n)var s=n.dgst;return n=s,a=Error(u(419)),n=na(a,n,void 0),yo(e,t,l,n)}if(s=(l&e.childLanes)!==0,Ve||s){if(n=ze,n!==null){switch(l&-l){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(n.suspendedLanes|l))!==0?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,Ft(e,o),yt(n,e,o,-1))}return Na(),n=na(Error(u(421))),yo(e,t,l,n)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Xd.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,Je=Ot(o.nextSibling),Xe=t,he=!0,pt=null,e!==null&&(rt[nt++]=Nt,rt[nt++]=St,rt[nt++]=tr,Nt=e.id,St=e.overflow,tr=t),t=ca(t,n.children),t.flags|=4096,t)}function uc(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Bi(e.return,t,r)}function ua(e,t,r,n,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=r,a.tailMode=o)}function dc(e,t,r){var n=t.pendingProps,o=n.revealOrder,a=n.tail;if(Be(e,t,n.children,r),n=ye.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&uc(e,r,t);else if(e.tag===19)uc(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(ue(ye,n),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(r=t.child,o=null;r!==null;)e=r.alternate,e!==null&&so(e)===null&&(o=r),r=r.sibling;r=o,r===null?(o=t.child,t.child=null):(o=r.sibling,r.sibling=null),ua(t,!1,o,r,a);break;case"backwards":for(r=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&so(e)===null){t.child=o;break}e=o.sibling,o.sibling=r,r=o,o=e}ua(t,!0,r,null,a);break;case"together":ua(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function xo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function zt(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),ar|=t.lanes,(r&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,r=Kt(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=Kt(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Bd(e,t,r){switch(t.tag){case 3:lc(t),Sr();break;case 5:Ns(t);break;case 1:He(t.type)&&Xn(t);break;case 4:Ui(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,o=t.memoizedProps.value;ue(oo,n._currentValue),n._currentValue=o;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(ue(ye,ye.current&1),t.flags|=128,null):(r&t.child.childLanes)!==0?cc(e,t,r):(ue(ye,ye.current&1),e=zt(e,t,r),e!==null?e.sibling:null);ue(ye,ye.current&1);break;case 19:if(n=(r&t.childLanes)!==0,(e.flags&128)!==0){if(n)return dc(e,t,r);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ue(ye,ye.current),n)break;return null;case 22:case 23:return t.lanes=0,oc(e,t,r)}return zt(e,t,r)}var pc,da,fc,mc;pc=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},da=function(){},fc=function(e,t,r,n){var o=e.memoizedProps;if(o!==n){e=t.stateNode,or(wt.current);var a=null;switch(r){case"input":o=Bo(e,o),n=Bo(e,n),a=[];break;case"select":o=M({},o,{value:void 0}),n=M({},n,{value:void 0}),a=[];break;case"textarea":o=Uo(e,o),n=Uo(e,n),a=[];break;default:typeof o.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Kn)}Vo(r,n);var l;r=null;for(y in o)if(!n.hasOwnProperty(y)&&o.hasOwnProperty(y)&&o[y]!=null)if(y==="style"){var s=o[y];for(l in s)s.hasOwnProperty(l)&&(r||(r={}),r[l]="")}else y!=="dangerouslySetInnerHTML"&&y!=="children"&&y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(k.hasOwnProperty(y)?a||(a=[]):(a=a||[]).push(y,null));for(y in n){var c=n[y];if(s=o!=null?o[y]:void 0,n.hasOwnProperty(y)&&c!==s&&(c!=null||s!=null))if(y==="style")if(s){for(l in s)!s.hasOwnProperty(l)||c&&c.hasOwnProperty(l)||(r||(r={}),r[l]="");for(l in c)c.hasOwnProperty(l)&&s[l]!==c[l]&&(r||(r={}),r[l]=c[l])}else r||(a||(a=[]),a.push(y,r)),r=c;else y==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,s=s?s.__html:void 0,c!=null&&s!==c&&(a=a||[]).push(y,c)):y==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(y,""+c):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&(k.hasOwnProperty(y)?(c!=null&&y==="onScroll"&&de("scroll",e),a||s===c||(a=[])):(a=a||[]).push(y,c))}r&&(a=a||[]).push("style",r);var y=a;(t.updateQueue=y)&&(t.flags|=4)}},mc=function(e,t,r,n){r!==n&&(t.flags|=4)};function yn(e,t){if(!he)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var o=e.child;o!==null;)r|=o.lanes|o.childLanes,n|=o.subtreeFlags&14680064,n|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)r|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function $d(e,t,r){var n=t.pendingProps;switch(Di(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return He(t.type)&&Zn(),Oe(t),null;case 3:return n=t.stateNode,Pr(),pe(Ue),pe(Le),Qi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ro(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,pt!==null&&(ka(pt),pt=null))),da(e,t),Oe(t),null;case 5:Hi(t);var o=or(dn.current);if(r=t.type,e!==null&&t.stateNode!=null)fc(e,t,r,n,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(u(166));return Oe(t),null}if(e=or(wt.current),ro(t)){n=t.stateNode,r=t.type;var a=t.memoizedProps;switch(n[gt]=t,n[an]=a,e=(t.mode&1)!==0,r){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(o=0;o<rn.length;o++)de(rn[o],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":Ga(n,a),de("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},de("invalid",n);break;case"textarea":Za(n,a),de("invalid",n)}Vo(r,a),o=null;for(var l in a)if(a.hasOwnProperty(l)){var s=a[l];l==="children"?typeof s=="string"?n.textContent!==s&&(a.suppressHydrationWarning!==!0&&Gn(n.textContent,s,e),o=["children",s]):typeof s=="number"&&n.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&Gn(n.textContent,s,e),o=["children",""+s]):k.hasOwnProperty(l)&&s!=null&&l==="onScroll"&&de("scroll",n)}switch(r){case"input":Nn(n),qa(n,a,!0);break;case"textarea":Nn(n),Ja(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=Kn)}n=o,t.updateQueue=n,n!==null&&(t.flags|=4)}else{l=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=el(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=l.createElement(r,{is:n.is}):(e=l.createElement(r),r==="select"&&(l=e,n.multiple?l.multiple=!0:n.size&&(l.size=n.size))):e=l.createElementNS(e,r),e[gt]=t,e[an]=n,pc(e,t,!1,!1),t.stateNode=e;e:{switch(l=Qo(r,n),r){case"dialog":de("cancel",e),de("close",e),o=n;break;case"iframe":case"object":case"embed":de("load",e),o=n;break;case"video":case"audio":for(o=0;o<rn.length;o++)de(rn[o],e);o=n;break;case"source":de("error",e),o=n;break;case"img":case"image":case"link":de("error",e),de("load",e),o=n;break;case"details":de("toggle",e),o=n;break;case"input":Ga(e,n),o=Bo(e,n),de("invalid",e);break;case"option":o=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},o=M({},n,{value:void 0}),de("invalid",e);break;case"textarea":Za(e,n),o=Uo(e,n),de("invalid",e);break;default:o=n}Vo(r,o),s=o;for(a in s)if(s.hasOwnProperty(a)){var c=s[a];a==="style"?nl(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&tl(e,c)):a==="children"?typeof c=="string"?(r!=="textarea"||c!=="")&&Rr(e,c):typeof c=="number"&&Rr(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(k.hasOwnProperty(a)?c!=null&&a==="onScroll"&&de("scroll",e):c!=null&&le(e,a,c,l))}switch(r){case"input":Nn(e),qa(e,n,!1);break;case"textarea":Nn(e),Ja(e);break;case"option":n.value!=null&&e.setAttribute("value",""+ie(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?dr(e,!!n.multiple,a,!1):n.defaultValue!=null&&dr(e,!!n.multiple,n.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Kn)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Oe(t),null;case 6:if(e&&t.stateNode!=null)mc(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(u(166));if(r=or(dn.current),or(wt.current),ro(t)){if(n=t.stateNode,r=t.memoizedProps,n[gt]=t,(a=n.nodeValue!==r)&&(e=Xe,e!==null))switch(e.tag){case 3:Gn(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Gn(n.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[gt]=t,t.stateNode=n}return Oe(t),null;case 13:if(pe(ye),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(he&&Je!==null&&(t.mode&1)!==0&&(t.flags&128)===0)xs(),Sr(),t.flags|=98560,a=!1;else if(a=ro(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(u(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));a[gt]=t}else Sr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),a=!1}else pt!==null&&(ka(pt),pt=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ye.current&1)!==0?Ne===0&&(Ne=3):Na())),t.updateQueue!==null&&(t.flags|=4),Oe(t),null);case 4:return Pr(),da(e,t),e===null&&nn(t.stateNode.containerInfo),Oe(t),null;case 10:return Ti(t.type._context),Oe(t),null;case 17:return He(t.type)&&Zn(),Oe(t),null;case 19:if(pe(ye),a=t.memoizedState,a===null)return Oe(t),null;if(n=(t.flags&128)!==0,l=a.rendering,l===null)if(n)yn(a,!1);else{if(Ne!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=so(e),l!==null){for(t.flags|=128,yn(a,!1),n=l.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)a=r,e=n,a.flags&=14680066,l=a.alternate,l===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,a.type=l.type,e=l.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return ue(ye,ye.current&1|2),t.child}e=e.sibling}a.tail!==null&&be()>_r&&(t.flags|=128,n=!0,yn(a,!1),t.lanes=4194304)}else{if(!n)if(e=so(l),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),yn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!l.alternate&&!he)return Oe(t),null}else 2*be()-a.renderingStartTime>_r&&r!==1073741824&&(t.flags|=128,n=!0,yn(a,!1),t.lanes=4194304);a.isBackwards?(l.sibling=t.child,t.child=l):(r=a.last,r!==null?r.sibling=l:t.child=l,a.last=l)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=be(),t.sibling=null,r=ye.current,ue(ye,n?r&1|2:r&1),t):(Oe(t),null);case 22:case 23:return Ca(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(et&1073741824)!==0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),null;case 24:return null;case 25:return null}throw Error(u(156,t.tag))}function Wd(e,t){switch(Di(t),t.tag){case 1:return He(t.type)&&Zn(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Pr(),pe(Ue),pe(Le),Qi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Hi(t),null;case 13:if(pe(ye),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Sr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pe(ye),null;case 4:return Pr(),null;case 10:return Ti(t.type._context),null;case 22:case 23:return Ca(),null;case 24:return null;default:return null}}var vo=!1,Te=!1,Ud=typeof WeakSet=="function"?WeakSet:Set,A=null;function Mr(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){we(e,t,n)}else r.current=null}function pa(e,t,r){try{r()}catch(n){we(e,t,n)}}var hc=!1;function Hd(e,t){if(Ci=Rn,e=Yl(),yi(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var o=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var l=0,s=-1,c=-1,y=0,w=0,b=e,v=null;t:for(;;){for(var P;b!==r||o!==0&&b.nodeType!==3||(s=l+o),b!==a||n!==0&&b.nodeType!==3||(c=l+n),b.nodeType===3&&(l+=b.nodeValue.length),(P=b.firstChild)!==null;)v=b,b=P;for(;;){if(b===e)break t;if(v===r&&++y===o&&(s=l),v===a&&++w===n&&(c=l),(P=b.nextSibling)!==null)break;b=v,v=b.parentNode}b=P}r=s===-1||c===-1?null:{start:s,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(Ni={focusedElem:e,selectionRange:r},Rn=!1,A=t;A!==null;)if(t=A,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,A=e;else for(;A!==null;){t=A;try{var D=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(D!==null){var _=D.memoizedProps,ke=D.memoizedState,m=t.stateNode,d=m.getSnapshotBeforeUpdate(t.elementType===t.type?_:ft(t.type,_),ke);m.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(j){we(t,t.return,j)}if(e=t.sibling,e!==null){e.return=t.return,A=e;break}A=t.return}return D=hc,hc=!1,D}function xn(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&pa(t,r,a)}o=o.next}while(o!==n)}}function go(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function fa(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function yc(e){var t=e.alternate;t!==null&&(e.alternate=null,yc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[gt],delete t[an],delete t[zi],delete t[Sd],delete t[Fd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function xc(e){return e.tag===5||e.tag===3||e.tag===4}function vc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||xc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ma(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Kn));else if(n!==4&&(e=e.child,e!==null))for(ma(e,t,r),e=e.sibling;e!==null;)ma(e,t,r),e=e.sibling}function ha(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(ha(e,t,r),e=e.sibling;e!==null;)ha(e,t,r),e=e.sibling}var Me=null,mt=!1;function Ht(e,t,r){for(r=r.child;r!==null;)gc(e,t,r),r=r.sibling}function gc(e,t,r){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(An,r)}catch{}switch(r.tag){case 5:Te||Mr(r,t);case 6:var n=Me,o=mt;Me=null,Ht(e,t,r),Me=n,mt=o,Me!==null&&(mt?(e=Me,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Me.removeChild(r.stateNode));break;case 18:Me!==null&&(mt?(e=Me,r=r.stateNode,e.nodeType===8?Ei(e.parentNode,r):e.nodeType===1&&Ei(e,r),Gr(e)):Ei(Me,r.stateNode));break;case 4:n=Me,o=mt,Me=r.stateNode.containerInfo,mt=!0,Ht(e,t,r),Me=n,mt=o;break;case 0:case 11:case 14:case 15:if(!Te&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){o=n=n.next;do{var a=o,l=a.destroy;a=a.tag,l!==void 0&&((a&2)!==0||(a&4)!==0)&&pa(r,t,l),o=o.next}while(o!==n)}Ht(e,t,r);break;case 1:if(!Te&&(Mr(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(s){we(r,t,s)}Ht(e,t,r);break;case 21:Ht(e,t,r);break;case 22:r.mode&1?(Te=(n=Te)||r.memoizedState!==null,Ht(e,t,r),Te=n):Ht(e,t,r);break;default:Ht(e,t,r)}}function wc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Ud),t.forEach(function(n){var o=Jd.bind(null,e,n);r.has(n)||(r.add(n),n.then(o,o))})}}function ht(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var o=r[n];try{var a=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 5:Me=s.stateNode,mt=!1;break e;case 3:Me=s.stateNode.containerInfo,mt=!0;break e;case 4:Me=s.stateNode.containerInfo,mt=!0;break e}s=s.return}if(Me===null)throw Error(u(160));gc(a,l,o),Me=null,mt=!1;var c=o.alternate;c!==null&&(c.return=null),o.return=null}catch(y){we(o,t,y)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)bc(t,e),t=t.sibling}function bc(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ht(t,e),kt(e),n&4){try{xn(3,e,e.return),go(3,e)}catch(_){we(e,e.return,_)}try{xn(5,e,e.return)}catch(_){we(e,e.return,_)}}break;case 1:ht(t,e),kt(e),n&512&&r!==null&&Mr(r,r.return);break;case 5:if(ht(t,e),kt(e),n&512&&r!==null&&Mr(r,r.return),e.flags&32){var o=e.stateNode;try{Rr(o,"")}catch(_){we(e,e.return,_)}}if(n&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,l=r!==null?r.memoizedProps:a,s=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&Ka(o,a),Qo(s,l);var y=Qo(s,a);for(l=0;l<c.length;l+=2){var w=c[l],b=c[l+1];w==="style"?nl(o,b):w==="dangerouslySetInnerHTML"?tl(o,b):w==="children"?Rr(o,b):le(o,w,b,y)}switch(s){case"input":$o(o,a);break;case"textarea":Xa(o,a);break;case"select":var v=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var P=a.value;P!=null?dr(o,!!a.multiple,P,!1):v!==!!a.multiple&&(a.defaultValue!=null?dr(o,!!a.multiple,a.defaultValue,!0):dr(o,!!a.multiple,a.multiple?[]:"",!1))}o[an]=a}catch(_){we(e,e.return,_)}}break;case 6:if(ht(t,e),kt(e),n&4){if(e.stateNode===null)throw Error(u(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(_){we(e,e.return,_)}}break;case 3:if(ht(t,e),kt(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{Gr(t.containerInfo)}catch(_){we(e,e.return,_)}break;case 4:ht(t,e),kt(e);break;case 13:ht(t,e),kt(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(va=be())),n&4&&wc(e);break;case 22:if(w=r!==null&&r.memoizedState!==null,e.mode&1?(Te=(y=Te)||w,ht(t,e),Te=y):ht(t,e),kt(e),n&8192){if(y=e.memoizedState!==null,(e.stateNode.isHidden=y)&&!w&&(e.mode&1)!==0)for(A=e,w=e.child;w!==null;){for(b=A=w;A!==null;){switch(v=A,P=v.child,v.tag){case 0:case 11:case 14:case 15:xn(4,v,v.return);break;case 1:Mr(v,v.return);var D=v.stateNode;if(typeof D.componentWillUnmount=="function"){n=v,r=v.return;try{t=n,D.props=t.memoizedProps,D.state=t.memoizedState,D.componentWillUnmount()}catch(_){we(n,r,_)}}break;case 5:Mr(v,v.return);break;case 22:if(v.memoizedState!==null){Cc(b);continue}}P!==null?(P.return=v,A=P):Cc(b)}w=w.sibling}e:for(w=null,b=e;;){if(b.tag===5){if(w===null){w=b;try{o=b.stateNode,y?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=b.stateNode,c=b.memoizedProps.style,l=c!=null&&c.hasOwnProperty("display")?c.display:null,s.style.display=rl("display",l))}catch(_){we(e,e.return,_)}}}else if(b.tag===6){if(w===null)try{b.stateNode.nodeValue=y?"":b.memoizedProps}catch(_){we(e,e.return,_)}}else if((b.tag!==22&&b.tag!==23||b.memoizedState===null||b===e)&&b.child!==null){b.child.return=b,b=b.child;continue}if(b===e)break e;for(;b.sibling===null;){if(b.return===null||b.return===e)break e;w===b&&(w=null),b=b.return}w===b&&(w=null),b.sibling.return=b.return,b=b.sibling}}break;case 19:ht(t,e),kt(e),n&4&&wc(e);break;case 21:break;default:ht(t,e),kt(e)}}function kt(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(xc(r)){var n=r;break e}r=r.return}throw Error(u(160))}switch(n.tag){case 5:var o=n.stateNode;n.flags&32&&(Rr(o,""),n.flags&=-33);var a=vc(e);ha(e,a,o);break;case 3:case 4:var l=n.stateNode.containerInfo,s=vc(e);ma(e,s,l);break;default:throw Error(u(161))}}catch(c){we(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Vd(e,t,r){A=e,kc(e)}function kc(e,t,r){for(var n=(e.mode&1)!==0;A!==null;){var o=A,a=o.child;if(o.tag===22&&n){var l=o.memoizedState!==null||vo;if(!l){var s=o.alternate,c=s!==null&&s.memoizedState!==null||Te;s=vo;var y=Te;if(vo=l,(Te=c)&&!y)for(A=o;A!==null;)l=A,c=l.child,l.tag===22&&l.memoizedState!==null?Nc(o):c!==null?(c.return=l,A=c):Nc(o);for(;a!==null;)A=a,kc(a),a=a.sibling;A=o,vo=s,Te=y}jc(e)}else(o.subtreeFlags&8772)!==0&&a!==null?(a.return=o,A=a):jc(e)}}function jc(e){for(;A!==null;){var t=A;if((t.flags&8772)!==0){var r=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Te||go(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Te)if(r===null)n.componentDidMount();else{var o=t.elementType===t.type?r.memoizedProps:ft(t.type,r.memoizedProps);n.componentDidUpdate(o,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Cs(t,a,n);break;case 3:var l=t.updateQueue;if(l!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}Cs(t,l,r)}break;case 5:var s=t.stateNode;if(r===null&&t.flags&4){r=s;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&r.focus();break;case"img":c.src&&(r.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var y=t.alternate;if(y!==null){var w=y.memoizedState;if(w!==null){var b=w.dehydrated;b!==null&&Gr(b)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}Te||t.flags&512&&fa(t)}catch(v){we(t,t.return,v)}}if(t===e){A=null;break}if(r=t.sibling,r!==null){r.return=t.return,A=r;break}A=t.return}}function Cc(e){for(;A!==null;){var t=A;if(t===e){A=null;break}var r=t.sibling;if(r!==null){r.return=t.return,A=r;break}A=t.return}}function Nc(e){for(;A!==null;){var t=A;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{go(4,t)}catch(c){we(t,r,c)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var o=t.return;try{n.componentDidMount()}catch(c){we(t,o,c)}}var a=t.return;try{fa(t)}catch(c){we(t,a,c)}break;case 5:var l=t.return;try{fa(t)}catch(c){we(t,l,c)}}}catch(c){we(t,t.return,c)}if(t===e){A=null;break}var s=t.sibling;if(s!==null){s.return=t.return,A=s;break}A=t.return}}var Qd=Math.ceil,wo=Fe.ReactCurrentDispatcher,ya=Fe.ReactCurrentOwner,at=Fe.ReactCurrentBatchConfig,Z=0,ze=null,je=null,De=0,et=0,Dr=Tt(0),Ne=0,vn=null,ar=0,bo=0,xa=0,gn=null,Qe=null,va=0,_r=1/0,Pt=null,ko=!1,ga=null,Vt=null,jo=!1,Qt=null,Co=0,wn=0,wa=null,No=-1,So=0;function $e(){return(Z&6)!==0?be():No!==-1?No:No=be()}function Yt(e){return(e.mode&1)===0?1:(Z&2)!==0&&De!==0?De&-De:zd.transition!==null?(So===0&&(So=vl()),So):(e=ae,e!==0||(e=window.event,e=e===void 0?16:Fl(e.type)),e)}function yt(e,t,r,n){if(50<wn)throw wn=0,wa=null,Error(u(185));Ur(e,r,n),((Z&2)===0||e!==ze)&&(e===ze&&((Z&2)===0&&(bo|=r),Ne===4&&Gt(e,De)),Ye(e,n),r===1&&Z===0&&(t.mode&1)===0&&(_r=be()+500,Jn&&$t()))}function Ye(e,t){var r=e.callbackNode;zu(e,t);var n=_n(e,e===ze?De:0);if(n===0)r!==null&&hl(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&hl(r),t===1)e.tag===0?Ed(Fc.bind(null,e)):ps(Fc.bind(null,e)),Cd(function(){(Z&6)===0&&$t()}),r=null;else{switch(gl(n)){case 1:r=Jo;break;case 4:r=yl;break;case 16:r=Pn;break;case 536870912:r=xl;break;default:r=Pn}r=Ic(r,Sc.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function Sc(e,t){if(No=-1,So=0,(Z&6)!==0)throw Error(u(327));var r=e.callbackNode;if(Ir()&&e.callbackNode!==r)return null;var n=_n(e,e===ze?De:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Fo(e,n);else{t=n;var o=Z;Z|=2;var a=zc();(ze!==e||De!==t)&&(Pt=null,_r=be()+500,sr(e,t));do try{Kd();break}catch(s){Ec(e,s)}while(!0);Oi(),wo.current=a,Z=o,je!==null?t=0:(ze=null,De=0,t=Ne)}if(t!==0){if(t===2&&(o=ei(e),o!==0&&(n=o,t=ba(e,o))),t===1)throw r=vn,sr(e,0),Gt(e,n),Ye(e,be()),r;if(t===6)Gt(e,n);else{if(o=e.current.alternate,(n&30)===0&&!Yd(o)&&(t=Fo(e,n),t===2&&(a=ei(e),a!==0&&(n=a,t=ba(e,a))),t===1))throw r=vn,sr(e,0),Gt(e,n),Ye(e,be()),r;switch(e.finishedWork=o,e.finishedLanes=n,t){case 0:case 1:throw Error(u(345));case 2:cr(e,Qe,Pt);break;case 3:if(Gt(e,n),(n&130023424)===n&&(t=va+500-be(),10<t)){if(_n(e,0)!==0)break;if(o=e.suspendedLanes,(o&n)!==n){$e(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Fi(cr.bind(null,e,Qe,Pt),t);break}cr(e,Qe,Pt);break;case 4:if(Gt(e,n),(n&4194240)===n)break;for(t=e.eventTimes,o=-1;0<n;){var l=31-ut(n);a=1<<l,l=t[l],l>o&&(o=l),n&=~a}if(n=o,n=be()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Qd(n/1960))-n,10<n){e.timeoutHandle=Fi(cr.bind(null,e,Qe,Pt),n);break}cr(e,Qe,Pt);break;case 5:cr(e,Qe,Pt);break;default:throw Error(u(329))}}}return Ye(e,be()),e.callbackNode===r?Sc.bind(null,e):null}function ba(e,t){var r=gn;return e.current.memoizedState.isDehydrated&&(sr(e,t).flags|=256),e=Fo(e,t),e!==2&&(t=Qe,Qe=r,t!==null&&ka(t)),e}function ka(e){Qe===null?Qe=e:Qe.push.apply(Qe,e)}function Yd(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var o=r[n],a=o.getSnapshot;o=o.value;try{if(!dt(a(),o))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Gt(e,t){for(t&=~xa,t&=~bo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-ut(t),n=1<<r;e[r]=-1,t&=~n}}function Fc(e){if((Z&6)!==0)throw Error(u(327));Ir();var t=_n(e,0);if((t&1)===0)return Ye(e,be()),null;var r=Fo(e,t);if(e.tag!==0&&r===2){var n=ei(e);n!==0&&(t=n,r=ba(e,n))}if(r===1)throw r=vn,sr(e,0),Gt(e,t),Ye(e,be()),r;if(r===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,cr(e,Qe,Pt),Ye(e,be()),null}function ja(e,t){var r=Z;Z|=1;try{return e(t)}finally{Z=r,Z===0&&(_r=be()+500,Jn&&$t())}}function lr(e){Qt!==null&&Qt.tag===0&&(Z&6)===0&&Ir();var t=Z;Z|=1;var r=at.transition,n=ae;try{if(at.transition=null,ae=1,e)return e()}finally{ae=n,at.transition=r,Z=t,(Z&6)===0&&$t()}}function Ca(){et=Dr.current,pe(Dr)}function sr(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,jd(r)),je!==null)for(r=je.return;r!==null;){var n=r;switch(Di(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Zn();break;case 3:Pr(),pe(Ue),pe(Le),Qi();break;case 5:Hi(n);break;case 4:Pr();break;case 13:pe(ye);break;case 19:pe(ye);break;case 10:Ti(n.type._context);break;case 22:case 23:Ca()}r=r.return}if(ze=e,je=e=Kt(e.current,null),De=et=t,Ne=0,vn=null,xa=bo=ar=0,Qe=gn=null,nr!==null){for(t=0;t<nr.length;t++)if(r=nr[t],n=r.interleaved,n!==null){r.interleaved=null;var o=n.next,a=r.pending;if(a!==null){var l=a.next;a.next=o,n.next=l}r.pending=n}nr=null}return e}function Ec(e,t){do{var r=je;try{if(Oi(),co.current=mo,uo){for(var n=xe.memoizedState;n!==null;){var o=n.queue;o!==null&&(o.pending=null),n=n.next}uo=!1}if(ir=0,Ee=Ce=xe=null,pn=!1,fn=0,ya.current=null,r===null||r.return===null){Ne=1,vn=t,je=null;break}e:{var a=e,l=r.return,s=r,c=t;if(t=De,s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var y=c,w=s,b=w.tag;if((w.mode&1)===0&&(b===0||b===11||b===15)){var v=w.alternate;v?(w.updateQueue=v.updateQueue,w.memoizedState=v.memoizedState,w.lanes=v.lanes):(w.updateQueue=null,w.memoizedState=null)}var P=Js(l);if(P!==null){P.flags&=-257,ec(P,l,s,a,t),P.mode&1&&Xs(a,y,t),t=P,c=y;var D=t.updateQueue;if(D===null){var _=new Set;_.add(c),t.updateQueue=_}else D.add(c);break e}else{if((t&1)===0){Xs(a,y,t),Na();break e}c=Error(u(426))}}else if(he&&s.mode&1){var ke=Js(l);if(ke!==null){(ke.flags&65536)===0&&(ke.flags|=256),ec(ke,l,s,a,t),Li(Ar(c,s));break e}}a=c=Ar(c,s),Ne!==4&&(Ne=2),gn===null?gn=[a]:gn.push(a),a=l;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var m=qs(a,c,t);js(a,m);break e;case 1:s=c;var d=a.type,h=a.stateNode;if((a.flags&128)===0&&(typeof d.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Vt===null||!Vt.has(h)))){a.flags|=65536,t&=-t,a.lanes|=t;var j=Zs(a,s,t);js(a,j);break e}}a=a.return}while(a!==null)}Ac(r)}catch(I){t=I,je===r&&r!==null&&(je=r=r.return);continue}break}while(!0)}function zc(){var e=wo.current;return wo.current=mo,e===null?mo:e}function Na(){(Ne===0||Ne===3||Ne===2)&&(Ne=4),ze===null||(ar&268435455)===0&&(bo&268435455)===0||Gt(ze,De)}function Fo(e,t){var r=Z;Z|=2;var n=zc();(ze!==e||De!==t)&&(Pt=null,sr(e,t));do try{Gd();break}catch(o){Ec(e,o)}while(!0);if(Oi(),Z=r,wo.current=n,je!==null)throw Error(u(261));return ze=null,De=0,Ne}function Gd(){for(;je!==null;)Pc(je)}function Kd(){for(;je!==null&&!wu();)Pc(je)}function Pc(e){var t=_c(e.alternate,e,et);e.memoizedProps=e.pendingProps,t===null?Ac(e):je=t,ya.current=null}function Ac(e){var t=e;do{var r=t.alternate;if(e=t.return,(t.flags&32768)===0){if(r=$d(r,t,et),r!==null){je=r;return}}else{if(r=Wd(r,t),r!==null){r.flags&=32767,je=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ne=6,je=null;return}}if(t=t.sibling,t!==null){je=t;return}je=t=e}while(t!==null);Ne===0&&(Ne=5)}function cr(e,t,r){var n=ae,o=at.transition;try{at.transition=null,ae=1,qd(e,t,r,n)}finally{at.transition=o,ae=n}return null}function qd(e,t,r,n){do Ir();while(Qt!==null);if((Z&6)!==0)throw Error(u(327));r=e.finishedWork;var o=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(Pu(e,a),e===ze&&(je=ze=null,De=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||jo||(jo=!0,Ic(Pn,function(){return Ir(),null})),a=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||a){a=at.transition,at.transition=null;var l=ae;ae=1;var s=Z;Z|=4,ya.current=null,Hd(e,r),bc(r,e),yd(Ni),Rn=!!Ci,Ni=Ci=null,e.current=r,Vd(r),bu(),Z=s,ae=l,at.transition=a}else e.current=r;if(jo&&(jo=!1,Qt=e,Co=o),a=e.pendingLanes,a===0&&(Vt=null),Cu(r.stateNode),Ye(e,be()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)o=t[r],n(o.value,{componentStack:o.stack,digest:o.digest});if(ko)throw ko=!1,e=ga,ga=null,e;return(Co&1)!==0&&e.tag!==0&&Ir(),a=e.pendingLanes,(a&1)!==0?e===wa?wn++:(wn=0,wa=e):wn=0,$t(),null}function Ir(){if(Qt!==null){var e=gl(Co),t=at.transition,r=ae;try{if(at.transition=null,ae=16>e?16:e,Qt===null)var n=!1;else{if(e=Qt,Qt=null,Co=0,(Z&6)!==0)throw Error(u(331));var o=Z;for(Z|=4,A=e.current;A!==null;){var a=A,l=a.child;if((A.flags&16)!==0){var s=a.deletions;if(s!==null){for(var c=0;c<s.length;c++){var y=s[c];for(A=y;A!==null;){var w=A;switch(w.tag){case 0:case 11:case 15:xn(8,w,a)}var b=w.child;if(b!==null)b.return=w,A=b;else for(;A!==null;){w=A;var v=w.sibling,P=w.return;if(yc(w),w===y){A=null;break}if(v!==null){v.return=P,A=v;break}A=P}}}var D=a.alternate;if(D!==null){var _=D.child;if(_!==null){D.child=null;do{var ke=_.sibling;_.sibling=null,_=ke}while(_!==null)}}A=a}}if((a.subtreeFlags&2064)!==0&&l!==null)l.return=a,A=l;else e:for(;A!==null;){if(a=A,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:xn(9,a,a.return)}var m=a.sibling;if(m!==null){m.return=a.return,A=m;break e}A=a.return}}var d=e.current;for(A=d;A!==null;){l=A;var h=l.child;if((l.subtreeFlags&2064)!==0&&h!==null)h.return=l,A=h;else e:for(l=d;A!==null;){if(s=A,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:go(9,s)}}catch(I){we(s,s.return,I)}if(s===l){A=null;break e}var j=s.sibling;if(j!==null){j.return=s.return,A=j;break e}A=s.return}}if(Z=o,$t(),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(An,e)}catch{}n=!0}return n}finally{ae=r,at.transition=t}}return!1}function Mc(e,t,r){t=Ar(r,t),t=qs(e,t,1),e=Ut(e,t,1),t=$e(),e!==null&&(Ur(e,1,t),Ye(e,t))}function we(e,t,r){if(e.tag===3)Mc(e,e,r);else for(;t!==null;){if(t.tag===3){Mc(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Vt===null||!Vt.has(n))){e=Ar(r,e),e=Zs(t,e,1),t=Ut(t,e,1),e=$e(),t!==null&&(Ur(t,1,e),Ye(t,e));break}}t=t.return}}function Zd(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=$e(),e.pingedLanes|=e.suspendedLanes&r,ze===e&&(De&r)===r&&(Ne===4||Ne===3&&(De&130023424)===De&&500>be()-va?sr(e,0):xa|=r),Ye(e,t)}function Dc(e,t){t===0&&((e.mode&1)===0?t=1:(t=Dn,Dn<<=1,(Dn&130023424)===0&&(Dn=4194304)));var r=$e();e=Ft(e,t),e!==null&&(Ur(e,t,r),Ye(e,r))}function Xd(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Dc(e,r)}function Jd(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(r=o.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(u(314))}n!==null&&n.delete(t),Dc(e,r)}var _c;_c=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ue.current)Ve=!0;else{if((e.lanes&r)===0&&(t.flags&128)===0)return Ve=!1,Bd(e,t,r);Ve=(e.flags&131072)!==0}else Ve=!1,he&&(t.flags&1048576)!==0&&fs(t,to,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;xo(e,t),e=t.pendingProps;var o=jr(t,Le.current);zr(t,r),o=Ki(null,t,n,e,o,r);var a=qi();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,He(n)?(a=!0,Xn(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Wi(t),o.updater=ho,t.stateNode=o,o._reactInternals=t,ra(t,n,e,r),t=aa(null,t,n,!0,a,r)):(t.tag=0,he&&a&&Mi(t),Be(null,t,o,r),t=t.child),t;case 16:n=t.elementType;e:{switch(xo(e,t),e=t.pendingProps,o=n._init,n=o(n._payload),t.type=n,o=t.tag=tp(n),e=ft(n,e),o){case 0:t=ia(null,t,n,e,r);break e;case 1:t=ac(null,t,n,e,r);break e;case 11:t=tc(null,t,n,e,r);break e;case 14:t=rc(null,t,n,ft(n.type,e),r);break e}throw Error(u(306,n,""))}return t;case 0:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:ft(n,o),ia(e,t,n,o,r);case 1:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:ft(n,o),ac(e,t,n,o,r);case 3:e:{if(lc(t),e===null)throw Error(u(387));n=t.pendingProps,a=t.memoizedState,o=a.element,ks(e,t),lo(t,n,null,r);var l=t.memoizedState;if(n=l.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=Ar(Error(u(423)),t),t=sc(e,t,n,r,o);break e}else if(n!==o){o=Ar(Error(u(424)),t),t=sc(e,t,n,r,o);break e}else for(Je=Ot(t.stateNode.containerInfo.firstChild),Xe=t,he=!0,pt=null,r=ws(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Sr(),n===o){t=zt(e,t,r);break e}Be(e,t,n,r)}t=t.child}return t;case 5:return Ns(t),e===null&&Ii(t),n=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,l=o.children,Si(n,o)?l=null:a!==null&&Si(n,a)&&(t.flags|=32),ic(e,t),Be(e,t,l,r),t.child;case 6:return e===null&&Ii(t),null;case 13:return cc(e,t,r);case 4:return Ui(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Fr(t,null,n,r):Be(e,t,n,r),t.child;case 11:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:ft(n,o),tc(e,t,n,o,r);case 7:return Be(e,t,t.pendingProps,r),t.child;case 8:return Be(e,t,t.pendingProps.children,r),t.child;case 12:return Be(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,o=t.pendingProps,a=t.memoizedProps,l=o.value,ue(oo,n._currentValue),n._currentValue=l,a!==null)if(dt(a.value,l)){if(a.children===o.children&&!Ue.current){t=zt(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){l=a.child;for(var c=s.firstContext;c!==null;){if(c.context===n){if(a.tag===1){c=Et(-1,r&-r),c.tag=2;var y=a.updateQueue;if(y!==null){y=y.shared;var w=y.pending;w===null?c.next=c:(c.next=w.next,w.next=c),y.pending=c}}a.lanes|=r,c=a.alternate,c!==null&&(c.lanes|=r),Bi(a.return,r,t),s.lanes|=r;break}c=c.next}}else if(a.tag===10)l=a.type===t.type?null:a.child;else if(a.tag===18){if(l=a.return,l===null)throw Error(u(341));l.lanes|=r,s=l.alternate,s!==null&&(s.lanes|=r),Bi(l,r,t),l=a.sibling}else l=a.child;if(l!==null)l.return=a;else for(l=a;l!==null;){if(l===t){l=null;break}if(a=l.sibling,a!==null){a.return=l.return,l=a;break}l=l.return}a=l}Be(e,t,o.children,r),t=t.child}return t;case 9:return o=t.type,n=t.pendingProps.children,zr(t,r),o=ot(o),n=n(o),t.flags|=1,Be(e,t,n,r),t.child;case 14:return n=t.type,o=ft(n,t.pendingProps),o=ft(n.type,o),rc(e,t,n,o,r);case 15:return nc(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:ft(n,o),xo(e,t),t.tag=1,He(n)?(e=!0,Xn(t)):e=!1,zr(t,r),Gs(t,n,o),ra(t,n,o,r),aa(null,t,n,!0,e,r);case 19:return dc(e,t,r);case 22:return oc(e,t,r)}throw Error(u(156,t.tag))};function Ic(e,t){return ml(e,t)}function ep(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function lt(e,t,r,n){return new ep(e,t,r,n)}function Sa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function tp(e){if(typeof e=="function")return Sa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===tt)return 11;if(e===xt)return 14}return 2}function Kt(e,t){var r=e.alternate;return r===null?(r=lt(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Eo(e,t,r,n,o,a){var l=2;if(n=e,typeof e=="function")Sa(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Ie:return ur(r.children,o,a,t);case C:l=8,o|=8;break;case q:return e=lt(12,r,t,o|2),e.elementType=q,e.lanes=a,e;case se:return e=lt(13,r,t,o),e.elementType=se,e.lanes=a,e;case ct:return e=lt(19,r,t,o),e.elementType=ct,e.lanes=a,e;case ge:return zo(r,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case fe:l=10;break e;case st:l=9;break e;case tt:l=11;break e;case xt:l=14;break e;case We:l=16,n=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return t=lt(l,r,t,o),t.elementType=e,t.type=n,t.lanes=a,t}function ur(e,t,r,n){return e=lt(7,e,n,t),e.lanes=r,e}function zo(e,t,r,n){return e=lt(22,e,n,t),e.elementType=ge,e.lanes=r,e.stateNode={isHidden:!1},e}function Fa(e,t,r){return e=lt(6,e,null,t),e.lanes=r,e}function Ea(e,t,r){return t=lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function rp(e,t,r,n,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ti(0),this.expirationTimes=ti(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ti(0),this.identifierPrefix=n,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function za(e,t,r,n,o,a,l,s,c){return e=new rp(e,t,r,s,c),t===1?(t=1,a===!0&&(t|=8)):t=0,a=lt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Wi(a),e}function np(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ae,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function Lc(e){if(!e)return Bt;e=e._reactInternals;e:{if(Xt(e)!==e||e.tag!==1)throw Error(u(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(He(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(u(171))}if(e.tag===1){var r=e.type;if(He(r))return us(e,r,t)}return t}function Rc(e,t,r,n,o,a,l,s,c){return e=za(r,n,!0,e,o,a,l,s,c),e.context=Lc(null),r=e.current,n=$e(),o=Yt(r),a=Et(n,o),a.callback=t??null,Ut(r,a,o),e.current.lanes=o,Ur(e,o,n),Ye(e,n),e}function Po(e,t,r,n){var o=t.current,a=$e(),l=Yt(o);return r=Lc(r),t.context===null?t.context=r:t.pendingContext=r,t=Et(a,l),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Ut(o,t,l),e!==null&&(yt(e,o,l,a),ao(e,o,l)),l}function Ao(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Oc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Pa(e,t){Oc(e,t),(e=e.alternate)&&Oc(e,t)}function op(){return null}var Tc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Aa(e){this._internalRoot=e}Mo.prototype.render=Aa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));Po(e,t,null,null)},Mo.prototype.unmount=Aa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;lr(function(){Po(null,e,null,null)}),t[jt]=null}};function Mo(e){this._internalRoot=e}Mo.prototype.unstable_scheduleHydration=function(e){if(e){var t=kl();e={blockedOn:null,target:e,priority:t};for(var r=0;r<It.length&&t!==0&&t<It[r].priority;r++);It.splice(r,0,e),r===0&&Nl(e)}};function Ma(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Do(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Bc(){}function ip(e,t,r,n,o){if(o){if(typeof n=="function"){var a=n;n=function(){var y=Ao(l);a.call(y)}}var l=Rc(t,n,e,0,null,!1,!1,"",Bc);return e._reactRootContainer=l,e[jt]=l.current,nn(e.nodeType===8?e.parentNode:e),lr(),l}for(;o=e.lastChild;)e.removeChild(o);if(typeof n=="function"){var s=n;n=function(){var y=Ao(c);s.call(y)}}var c=za(e,0,!1,null,null,!1,!1,"",Bc);return e._reactRootContainer=c,e[jt]=c.current,nn(e.nodeType===8?e.parentNode:e),lr(function(){Po(t,c,r,n)}),c}function _o(e,t,r,n,o){var a=r._reactRootContainer;if(a){var l=a;if(typeof o=="function"){var s=o;o=function(){var c=Ao(l);s.call(c)}}Po(t,l,e,o)}else l=ip(r,t,e,o,n);return Ao(l)}wl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=Wr(t.pendingLanes);r!==0&&(ri(t,r|1),Ye(t,be()),(Z&6)===0&&(_r=be()+500,$t()))}break;case 13:lr(function(){var n=Ft(e,1);if(n!==null){var o=$e();yt(n,e,1,o)}}),Pa(e,1)}},ni=function(e){if(e.tag===13){var t=Ft(e,134217728);if(t!==null){var r=$e();yt(t,e,134217728,r)}Pa(e,134217728)}},bl=function(e){if(e.tag===13){var t=Yt(e),r=Ft(e,t);if(r!==null){var n=$e();yt(r,e,t,n)}Pa(e,t)}},kl=function(){return ae},jl=function(e,t){var r=ae;try{return ae=e,t()}finally{ae=r}},Ko=function(e,t,r){switch(t){case"input":if($o(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var o=qn(n);if(!o)throw Error(u(90));Ya(n),$o(n,o)}}}break;case"textarea":Xa(e,r);break;case"select":t=r.value,t!=null&&dr(e,!!r.multiple,t,!1)}},ll=ja,sl=lr;var ap={usingClientEntryPoint:!1,Events:[ln,br,qn,il,al,ja]},bn={findFiberByHostInstance:Jt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},lp={bundleType:bn.bundleType,version:bn.version,rendererPackageName:bn.rendererPackageName,rendererConfig:bn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Fe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=pl(e),e===null?null:e.stateNode},findFiberByHostInstance:bn.findFiberByHostInstance||op,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Io=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Io.isDisabled&&Io.supportsFiber)try{An=Io.inject(lp),vt=Io}catch{}}return Ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ap,Ge.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ma(t))throw Error(u(200));return np(e,t,null,r)},Ge.createRoot=function(e,t){if(!Ma(e))throw Error(u(299));var r=!1,n="",o=Tc;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=za(e,1,!1,null,null,r,!1,n,o),e[jt]=t.current,nn(e.nodeType===8?e.parentNode:e),new Aa(t)},Ge.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=pl(t),e=e===null?null:e.stateNode,e},Ge.flushSync=function(e){return lr(e)},Ge.hydrate=function(e,t,r){if(!Do(t))throw Error(u(200));return _o(null,e,t,!0,r)},Ge.hydrateRoot=function(e,t,r){if(!Ma(e))throw Error(u(405));var n=r!=null&&r.hydratedSources||null,o=!1,a="",l=Tc;if(r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(l=r.onRecoverableError)),t=Rc(t,null,e,1,r??null,o,!1,a,l),e[jt]=t.current,nn(e),n)for(e=0;e<n.length;e++)r=n[e],o=r._getVersion,o=o(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,o]:t.mutableSourceEagerHydrationData.push(r,o);return new Mo(t)},Ge.render=function(e,t,r){if(!Do(t))throw Error(u(200));return _o(null,e,t,!1,r)},Ge.unmountComponentAtNode=function(e){if(!Do(e))throw Error(u(40));return e._reactRootContainer?(lr(function(){_o(null,null,e,!1,function(){e._reactRootContainer=null,e[jt]=null})}),!0):!1},Ge.unstable_batchedUpdates=ja,Ge.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!Do(r))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return _o(e,t,r,!1,n)},Ge.version="18.3.1-next-f1338f8080-20240426",Ge}var Gc;function yp(){if(Gc)return Ia.exports;Gc=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(x){console.error(x)}}return p(),Ia.exports=hp(),Ia.exports}var Kc;function xp(){if(Kc)return Lo;Kc=1;var p=yp();return Lo.createRoot=p.createRoot,Lo.hydrateRoot=p.hydrateRoot,Lo}var vp=xp();const gp=iu(vp);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=p=>p.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),au=(...p)=>p.filter((x,u,z)=>!!x&&x.trim()!==""&&z.indexOf(x)===u).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kp=V.forwardRef(({color:p="currentColor",size:x=24,strokeWidth:u=2,absoluteStrokeWidth:z,className:k="",children:N,iconNode:S,...F},L)=>V.createElement("svg",{ref:L,...bp,width:x,height:x,stroke:p,strokeWidth:z?Number(u)*24/Number(x):u,className:au("lucide",k),...F},[...S.map(([U,O])=>V.createElement(U,O)),...Array.isArray(N)?N:[N]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=(p,x)=>{const u=V.forwardRef(({className:z,...k},N)=>V.createElement(kp,{ref:N,iconNode:x,className:au(`lucide-${wp(p)}`,z),...k}));return u.displayName=`${p}`,u};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lu=oe("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const su=oe("BellRing",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=oe("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cp=oe("BookmarkCheck",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z",key:"169p4p"}],["path",{d:"m9 10 2 2 4-4",key:"1gnqz4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qc=oe("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ua=oe("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zc=oe("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Np=oe("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cn=oe("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ha=oe("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jn=oe("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sp=oe("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=oe("FolderKanban",[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",key:"1fr9dc"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M12 10v2",key:"hh53o1"}],["path",{d:"M16 10v6",key:"1d6xys"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=oe("Inbox",[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=oe("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cu=oe("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oo=oe("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zp=oe("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=oe("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=oe("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uu=oe("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=oe("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=oe("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qa=oe("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=oe("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=oe("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=oe("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=oe("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xc=oe("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const du=oe("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function To({size:p=28,wordmark:x=!0,decorative:u=!1}){const z=p*1.31,k=z*(x?445/140:1);return i.jsxs("svg",{className:"inboxta-logo inline-block shrink-0",width:k,height:z,viewBox:x?"0 0 445 140":"0 0 140 140",fill:"none",role:u?void 0:"img","aria-label":u?void 0:"InBoxta","aria-hidden":u||void 0,xmlns:"http://www.w3.org/2000/svg",children:[i.jsx("path",{d:"M28 62v35a20 20 0 0 0 20 20h39",stroke:"#5145E8",strokeWidth:"21",strokeLinecap:"round",strokeLinejoin:"round"}),i.jsx("path",{d:"M87 117h23a20 20 0 0 0 20-20V62",stroke:"#08A8E2",strokeWidth:"21",strokeLinecap:"round",strokeLinejoin:"round"}),i.jsx("path",{d:"m46 39 20 20",stroke:"#F43E67",strokeWidth:"21",strokeLinecap:"round"}),i.jsx("path",{d:"m66 59 50-45",stroke:"#F5A000",strokeWidth:"21",strokeLinecap:"round",strokeLinejoin:"round"}),x&&i.jsx("text",{className:"inboxta-logo-wordmark",x:"194",y:"101",fill:"#46566F",fontFamily:"Arial, Helvetica, sans-serif",fontSize:"69",fontWeight:"400",letterSpacing:"-1.5",children:"InBoxta"})]})}const $a=p=>`translate3d(0, calc(${p} * var(--peek) * -1), calc(${p} * -60px)) scale(calc(1 - ${p} * 0.04))`,Rp=["a","b"].map(p=>`
    @keyframes hiw-card-enter-${p} {
      0% { transform: ${$a("var(--d-from)")}; z-index: calc(10 - var(--d-from)); }
      49% { z-index: calc(10 - var(--d-from)); }
      50% { transform: translate3d(0, 26px, 0) scale(0.975); z-index: 12; }
      100% { transform: translate3d(0, 0, 0) scale(1); z-index: 12; }
    }
    @keyframes hiw-card-leave-${p} {
      0% { transform: translate3d(0, 0, 0) scale(1); z-index: 12; }
      49% { z-index: 12; }
      50% { transform: translate3d(0, -14px, -70px) scale(0.95); z-index: calc(10 - var(--d)); }
      100% { transform: ${$a("var(--d)")}; z-index: calc(10 - var(--d)); }
    }`).join(`
`),Op=()=>i.jsx("style",{children:`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');

    /* Ink black, warm cream and one signature yellow.
       --accent-fill is the yellow used for surfaces (buttons, badges, highlights) and always carries
       --on-accent (ink) text; --accent-primary is the accent for text and icons, which on cream is a
       deep gold so it stays readable, and on black is the yellow itself. */
    :root, [data-theme="light"] {
      --bg-canvas: #FAF8F2;
      --surface-primary: #FFFFFF;
      --surface-secondary: #F5F1E6;
      --accent-primary: #8A6500;
      --accent-primary-hover: #6B4E00;
      --accent-secondary: #F5B800;
      --accent-soft: #EFCB4F;
      --accent-fill: #FFD21F;
      --accent-fill-hover: #F5C400;
      --on-accent: #0A0A0A;
      --text-primary: #0B0B0A;
      --text-secondary: #5C584E;
      --border-subtle: #EAE4D3;
      --shadow-sm: 0 2px 8px -2px rgba(28, 24, 12, 0.06), 0 1px 3px -1px rgba(28, 24, 12, 0.04);
      --shadow-md: 0 12px 28px -6px rgba(28, 24, 12, 0.1), 0 4px 12px -2px rgba(28, 24, 12, 0.05);
      --shadow-lg: 0 24px 48px -12px rgba(28, 24, 12, 0.14), 0 8px 20px -4px rgba(245, 184, 0, 0.12);
      --nav-bg: rgba(10, 10, 10, 0.95);
      --accent-tint: rgba(255, 210, 31, 0.14);
      --accent-tint-strong: rgba(255, 200, 0, 0.24);
      --accent-glow: rgba(255, 200, 0, 0.42);
      --grid-line: rgba(28, 24, 12, 0.045);
    }

    [data-theme="dark"] {
      --bg-canvas: #0A0A0A;
      --surface-primary: #141414;
      --surface-secondary: #1C1C1B;
      --accent-primary: #FFD21F;
      --accent-primary-hover: #FFE066;
      --accent-secondary: #FFE680;
      --accent-soft: #C9A227;
      --accent-fill: #FFD21F;
      --accent-fill-hover: #FFDF4D;
      --on-accent: #0A0A0A;
      --text-primary: #F7F5EE;
      --text-secondary: #A9A496;
      --border-subtle: #2B2A26;
      --shadow-sm: 0 2px 8px -2px rgba(0, 0, 0, 0.3), 0 1px 3px -1px rgba(0, 0, 0, 0.25);
      --shadow-md: 0 14px 32px -6px rgba(0, 0, 0, 0.45), 0 4px 12px -2px rgba(0, 0, 0, 0.3);
      --shadow-lg: 0 28px 56px -12px rgba(0, 0, 0, 0.6), 0 8px 24px -4px rgba(255, 210, 31, 0.08);
      --nav-bg: rgba(10, 10, 10, 0.95);
      --accent-tint: rgba(255, 210, 31, 0.1);
      --accent-tint-strong: rgba(255, 210, 31, 0.18);
      --accent-glow: rgba(255, 210, 31, 0.5);
      --grid-line: rgba(255, 248, 220, 0.04);
    }

    html {
      scroll-behavior: smooth;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--bg-canvas);
      color: var(--text-primary);
    }

    body {
      background-color: var(--bg-canvas);
      color: var(--text-primary);
      transition: background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1), color 0.28s cubic-bezier(0.16, 1, 0.3, 1);
      overflow-x: hidden;
      margin: 0;
    }

    .font-display {
      font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
      letter-spacing: -0.025em;
    }

    /* Headlines (h1/h2) use a high-contrast serif, like an editorial SaaS brand. */
    h1.font-display,
    h2.font-display {
      font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
      font-weight: 600;
      letter-spacing: -0.015em;
      font-feature-settings: 'lnum' 1, 'kern' 1;
    }
    h1.font-display { font-weight: 700; letter-spacing: -0.02em; }
    h2.font-display { line-height: 1.22; }

    ::selection { background-color: var(--accent-fill); color: var(--on-accent); }

    /* Signature highlight: a yellow marker sweeps behind a key word as it scrolls into view. */
    .hl-mark {
      color: var(--on-accent);
      background-image: linear-gradient(var(--accent-fill), var(--accent-fill));
      background-repeat: no-repeat;
      background-size: 100% 100%;
      background-position: 0 0;
      border-radius: 0.18em;
      padding: 0 0.16em;
      margin: 0 -0.04em;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
    }
    @supports (animation-timeline: view()) {
      .hl-mark {
        animation: hl-sweep linear both;
        animation-timeline: view();
        animation-range: entry 60% cover 42%;
      }
    }
    @keyframes hl-sweep {
      0% { background-size: 0% 100%; color: var(--text-primary); }
      55% { color: var(--text-primary); }
      100% { background-size: 100% 100%; color: var(--on-accent); }
    }

    /* Hero headline: a slow gold sheen travels across the accent line. */
    .hero-gold {
      background-image: linear-gradient(100deg, var(--accent-fill) 0%, var(--accent-fill) 38%, #FFF3B0 50%, var(--accent-fill) 62%, var(--accent-fill) 100%);
      background-size: 250% 100%;
      background-position: 100% 0;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation: hero-gold 6s ease-in-out 1s infinite;
    }
    @keyframes hero-gold {
      0% { background-position: 100% 0; }
      45%, 100% { background-position: 0% 0; }
    }

    /* Primary yellow buttons: soft glow, light sheen on hover. */
    .btn-accent {
      position: relative;
      overflow: hidden;
      isolation: isolate;
      background-color: var(--accent-fill);
      color: var(--on-accent);
      box-shadow: 0 10px 24px -12px var(--accent-glow);
      transition: transform 0.2s ease, box-shadow 0.25s ease, background-color 0.2s ease;
    }
    .btn-accent::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.55) 50%, transparent 70%);
      transform: translateX(-120%);
    }
    .btn-accent:hover {
      background-color: var(--accent-fill-hover);
      box-shadow: 0 16px 32px -12px var(--accent-glow);
    }
    .btn-accent:hover::after { transition: transform 0.7s ease; transform: translateX(120%); }

    /* The hero's primary CTA breathes a yellow ring every few seconds. */
    .btn-pulse { animation: btn-pulse 3.2s ease-out 1.5s infinite; }
    @keyframes btn-pulse {
      0% { box-shadow: 0 10px 24px -12px var(--accent-glow), 0 0 0 0 rgba(255, 210, 31, 0.55); }
      45%, 100% { box-shadow: 0 10px 24px -12px var(--accent-glow), 0 0 0 14px rgba(255, 210, 31, 0); }
    }

    /* Concentric rings in the hero corner, echoing the brand's circular motif. */
    .hero-rings {
      position: absolute;
      top: -9rem;
      right: -9rem;
      width: 26rem;
      height: 26rem;
      border-radius: 9999px;
      pointer-events: none;
      background:
        radial-gradient(circle, transparent 0 34%, rgba(255, 210, 31, 0.9) 34% 40%, transparent 40% 52%, rgba(255, 210, 31, 0.55) 52% 56%, transparent 56% 68%, rgba(255, 210, 31, 0.28) 68% 70%, transparent 70%);
      opacity: 0.32;
      animation: rings-breathe 9s ease-in-out infinite;
    }
    .hero-rings::after {
      content: '';
      position: absolute;
      inset: -6%;
      border-radius: inherit;
      border: 1.5px dashed rgba(255, 210, 31, 0.35);
      animation: rings-spin 40s linear infinite;
    }
    @media (max-width: 767px) {
      .hero-rings { width: 15rem; height: 15rem; top: -6rem; right: -6rem; opacity: 0.4; }
    }
    @keyframes rings-breathe {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    @keyframes rings-spin { to { transform: rotate(360deg); } }

    .font-mono-code {
      font-family: 'JetBrains Mono', monospace;
    }

    .surface-transition {
      transition: background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  border-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .capability-card {
      background-color: var(--surface-primary);
      border-color: var(--border-subtle);
      box-shadow: var(--shadow-sm);
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.45s ease, transform 0.28s ease, border-color 0.24s ease, box-shadow 0.24s ease;
    }

    .capability-card.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    .capability-card.is-visible:hover {
      border-color: var(--accent-soft);
      box-shadow: var(--shadow-md);
      transform: translateY(-3px);
    }

    .capability-icon {
      background-color: var(--accent-fill);
      color: var(--on-accent);
      transition: background-color 0.24s ease, transform 0.24s ease, box-shadow 0.24s ease;
    }

    /* Problem section — three connected problem demonstrations + benefits row (no cards) */
    .pj-bg {
      background-image: linear-gradient(180deg, var(--surface-primary) 0%, var(--bg-canvas) 55%, var(--accent-tint) 100%);
    }

    .pj-shape {
      position: absolute;
      border-radius: 9999px;
    }

    .pj-shape::after {
      content: '';
      position: absolute;
      inset: 14%;
      border-radius: inherit;
      border: 1px solid var(--accent-tint-strong);
    }

    .pj-shape-tl {
      width: 30rem;
      height: 30rem;
      left: -15rem;
      top: -15rem;
      background: radial-gradient(circle at 65% 65%, var(--accent-tint-strong), transparent 62%);
    }

    .pj-shape-br {
      width: 36rem;
      height: 36rem;
      right: -18rem;
      bottom: -18rem;
      background: radial-gradient(circle at 35% 35%, var(--accent-tint-strong), transparent 62%);
    }

    .pj-dots {
      position: absolute;
      top: 2.5rem;
      right: 2.5rem;
      width: 9rem;
      height: 6.5rem;
      background-image: radial-gradient(var(--accent-soft) 1.2px, transparent 1.7px);
      background-size: 14px 14px;
      opacity: 0.55;
      -webkit-mask-image: linear-gradient(225deg, #000 30%, transparent 85%);
      mask-image: linear-gradient(225deg, #000 30%, transparent 85%);
    }

    .pj-list {
      --pj-gap: 3rem;
      display: flex;
      flex-direction: column;
      list-style: none;
      padding: 0;
    }

    .pj-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.25rem;
      text-align: center;
    }

    .pj-text {
      max-width: 26rem;
    }

    .pj-visual {
      position: relative;
      display: flex;
      justify-content: center;
      width: 100%;
      padding: 0.5rem 0;
    }

    .pj-float {
      max-width: 19rem;
    }

    .pj-window {
      text-align: left;
      box-shadow: 0 20px 44px -20px rgba(180, 140, 0, 0.3), 0 6px 16px -8px rgba(28, 24, 12, 0.1);
    }

    [data-theme="dark"] .pj-window {
      box-shadow: var(--shadow-lg);
    }

    .pj-mark {
      color: var(--accent-primary);
      font-weight: 600;
      background-color: var(--accent-tint-strong);
      border-radius: 4px;
      padding: 0 3px;
    }

    .pj-tag-important { background-color: rgba(249, 115, 22, 0.12); color: #EA580C; }
    .pj-tag-followup { background-color: rgba(244, 63, 94, 0.1); color: #E11D48; }
    [data-theme="dark"] .pj-tag-important { background-color: rgba(251, 146, 60, 0.16); color: #FDBA74; }
    [data-theme="dark"] .pj-tag-followup { background-color: rgba(251, 113, 133, 0.16); color: #FDA4AF; }
    .pj-tag-accent { background-color: var(--accent-tint-strong); color: var(--accent-primary); }

    /* Hover / tap detail: the preview lifts and a popup emerges from its top edge. --pj-out is how
       far the popup reaches above the preview's resting top; it stays inside the free space between
       the problem text and its preview at every breakpoint, so no other content is covered. */
    .pj-stage { --pj-out: 16px; --pj-lift: 4px; }
    .pj-lift {
      position: relative;
      transition: transform 0.55s cubic-bezier(0.34, 1.4, 0.64, 1);
    }
    .pj-stage[data-active] .pj-lift { transform: translateY(calc(-1 * var(--pj-lift))); }
    .pj-lift .pj-window {
      transition: box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.45s ease;
    }
    .pj-stage[data-active] .pj-lift .pj-window {
      border-color: var(--accent-soft) !important;
      box-shadow: 0 30px 56px -22px rgba(200, 150, 0, 0.42), 0 12px 26px -14px rgba(28, 24, 12, 0.18);
    }
    [data-theme="dark"] .pj-stage[data-active] .pj-lift .pj-window {
      box-shadow: 0 30px 56px -20px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 210, 31, 0.22);
    }
    .pj-popup {
      position: absolute;
      z-index: 2;
      left: 50%;
      top: calc(var(--pj-lift) - var(--pj-out));
      width: max-content;
      max-width: calc(100% - 12px);
      pointer-events: none;
      opacity: 0;
      transform: translate(-50%, 10px) scale(0.9);
      transform-origin: 50% 100%;
      box-shadow: 0 18px 36px -16px rgba(200, 150, 0, 0.38), 0 4px 12px -6px rgba(28, 24, 12, 0.12);
      transition: opacity 0.22s ease, transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    [data-theme="dark"] .pj-popup { box-shadow: 0 18px 36px -14px rgba(0, 0, 0, 0.7); }
    .pj-stage[data-active] .pj-popup {
      opacity: 1;
      transform: translate(-50%, 0) scale(1);
      transition: opacity 0.3s ease 0.06s, transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) 0.06s;
    }
    .pj-connector-h { pointer-events: none; }

    @media (min-width: 768px) { .pj-stage { --pj-out: 24px; --pj-lift: 6px; } }
    /* Wide screens have room for the popup to sit fully above the lifted preview. */
    @media (min-width: 1280px) { .pj-stage { --pj-out: 56px; } }

    .pj-twinkle {
      position: absolute;
      z-index: 1;
      color: var(--accent-soft);
      opacity: 0.7;
    }

    .pj-twinkle-a { top: -0.35rem; left: 8%; }
    .pj-twinkle-b { bottom: 0.25rem; right: 6%; }

    .pj-vconnector {
      display: flex;
      justify-content: center;
      padding: 0.25rem 0 1rem;
    }

    .pj-connector-v { width: 28px; height: 48px; }
    .pj-connector-h { display: none; }

    .pj-benefits {
      display: grid;
      gap: 1rem;
      list-style: none;
      margin-left: auto;
      margin-right: auto;
      padding: 0;
      max-width: 20rem;
    }

    .pj-benefit {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    @media (min-width: 640px) {
      .pj-benefits {
        max-width: none;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0;
      }
      .pj-benefit {
        flex-direction: column;
        justify-content: flex-start;
        text-align: center;
        padding: 0 1.25rem;
      }
      .pj-benefit + .pj-benefit {
        border-left: 1px solid var(--border-subtle);
      }
    }

    @media (min-width: 1024px) {
      .pj-benefit {
        flex-direction: row;
        justify-content: center;
        text-align: left;
      }
    }

    /* Tablet: each problem sits beside its demonstration, linked by vertical connectors. */
    @media (min-width: 768px) and (max-width: 1023px) {
      .pj-stage {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 19rem);
        grid-template-areas: "text visual" "conn conn";
        column-gap: 3rem;
        row-gap: 0.75rem;
        align-items: center;
        text-align: left;
        width: 100%;
        max-width: 46rem;
        margin: 0 auto;
      }
      .pj-text { grid-area: text; max-width: none; }
      .pj-visual { grid-area: visual; }
      .pj-vconnector { grid-area: conn; }
    }

    /* Desktop: three columns joined by horizontal arrows. */
    @media (min-width: 1024px) {
      .pj-list {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        column-gap: var(--pj-gap);
        row-gap: 1.75rem;
      }
      .pj-stage {
        display: grid;
        grid-row: span 2;
        grid-template-rows: subgrid;
        grid-template-columns: minmax(0, 1fr);
        row-gap: inherit;
        align-items: start;
        justify-items: center;
      }
      .pj-visual {
        align-self: center;
      }
      .pj-float {
        max-width: 16.5rem;
      }
      .pj-vconnector {
        display: none;
      }
      .pj-connector-h {
        display: block;
        position: absolute;
        top: 50%;
        right: calc(var(--pj-gap) / -2);
        width: 3rem;
        height: auto;
        transform: translate(50%, -50%);
      }
    }

    @media (min-width: 1280px) {
      .pj-float { max-width: 19rem; }
      .pj-connector-h { width: 4.5rem; }
    }

    @media (max-width: 639px) {
      .pj-dots { width: 6rem; height: 4.5rem; right: 1rem; top: 1.5rem; }
    }

    /* Entrance — each [data-pj-reveal] zone (header, each column, benefits) plays once when it
       scrolls into view. Only opacity and transform change, so nothing shifts the layout; resting
       styles are the final state, which is what reduced motion shows. */
    .pj-pop { transform-box: fill-box; transform-origin: center; }
    .pj-draw { stroke-dasharray: 1; stroke-dashoffset: 0; }
    .pj-ping { opacity: 0; }
    .pj-trail {
      stroke-dasharray: 0.16 1.2;
      stroke-dashoffset: -1;
      opacity: 0;
      filter: drop-shadow(0 0 3px var(--accent-soft));
    }

    /* Heading lines rise out of a mask; the padding keeps descenders from being clipped. */
    .pj-mask { display: block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; }
    .pj-line-in { display: block; }
    .pj-sheen {
      color: var(--on-accent);
      background-image: linear-gradient(var(--accent-fill), var(--accent-fill));
      background-repeat: no-repeat;
      background-size: 100% 100%;
      border-radius: 0.18em;
      padding: 0 0.16em;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
    }
    .pj-grow-l { transform-origin: right center; }
    .pj-grow-r { transform-origin: left center; }

    .pj-zone:not(.is-in) .pj-in,
    .pj-zone:not(.is-in) .pj-pop,
    .pj-zone:not(.is-in) .pj-spin-in {
      opacity: 0;
    }
    .pj-zone:not(.is-in) .pj-draw { stroke-dashoffset: 1; }
    .pj-zone:not(.is-in) .pj-line-in { transform: translateY(105%); }
    .pj-zone:not(.is-in) .pj-grow-l,
    .pj-zone:not(.is-in) .pj-grow-r { transform: scaleX(0); }

    .pj-zone.is-in .pj-in {
      animation: pj-rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both;
    }
    .pj-zone.is-in .pj-window.pj-in {
      animation-name: pj-scale-in;
      animation-duration: 0.8s;
    }
    .pj-zone.is-in .pj-hl {
      animation:
        pj-rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both,
        pj-hl 0.7s ease calc(var(--pj-base, 0s) + 1s) both;
    }
    .pj-zone.is-in .pj-pop {
      animation: pj-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both;
    }
    .pj-zone.is-in .pj-draw {
      animation: pj-draw 1s cubic-bezier(0.65, 0, 0.35, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both;
    }
    .pj-zone.is-in .pj-trail {
      animation: pj-trail 0.9s cubic-bezier(0.4, 0, 0.2, 1) calc(var(--pj-base, 0s) + var(--d, 0s)) both;
    }
    .pj-zone.is-in .pj-line-in {
      animation: pj-line 0.8s cubic-bezier(0.16, 1, 0.3, 1) var(--d, 0s) both;
    }
    .pj-zone.is-in .pj-sheen {
      animation: pj-sheen 1.6s cubic-bezier(0.4, 0, 0.2, 1) var(--d, 0s) both;
    }
    .pj-zone.is-in .pj-grow-l,
    .pj-zone.is-in .pj-grow-r {
      animation: pj-grow 0.9s cubic-bezier(0.65, 0, 0.35, 1) var(--d, 0s) both;
    }
    .pj-zone.is-in .pj-spin-in {
      animation: pj-spin-in 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) var(--d, 0s) both;
    }

    /* Ambient motion — only while the section is on screen. */
    .pj.is-playing .pj-float {
      animation: pj-float 7s ease-in-out infinite;
      animation-delay: calc(var(--pj-base, 0s) * -6);
    }

    .pj.is-playing .pj-twinkle {
      animation: pj-twinkle 3.2s ease-in-out infinite;
    }

    .pj.is-playing .pj-twinkle-b {
      animation-delay: 1.6s;
    }

    .pj.is-playing .pj-ping {
      animation: pj-ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    @keyframes pj-rise {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: none; }
    }

    @keyframes pj-hl {
      from { border-color: transparent; background-color: transparent; }
    }

    @keyframes pj-scale-in {
      from { opacity: 0; transform: translateY(14px) scale(0.94); }
      to { opacity: 1; transform: none; }
    }

    @keyframes pj-line { from { transform: translateY(105%); } }
    @keyframes pj-sheen { from { background-size: 0% 100%; color: var(--text-primary); } 50% { color: var(--text-primary); } }
    @keyframes pj-grow { from { transform: scaleX(0); } }
    @keyframes pj-spin-in { from { opacity: 0; transform: scale(0.4) rotate(-120deg); } }

    /* A short bright segment runs along a finished arrow: information moving to the next step. */
    @keyframes pj-trail {
      0% { stroke-dashoffset: 0.16; opacity: 0; }
      12%, 85% { opacity: 1; }
      100% { stroke-dashoffset: -1; opacity: 0; }
    }

    @keyframes pj-pop {
      from { opacity: 0; transform: scale(0.7); }
      to { opacity: 1; transform: none; }
    }

    @keyframes pj-draw {
      from { stroke-dashoffset: 1; }
      to { stroke-dashoffset: 0; }
    }

    @keyframes pj-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    @keyframes pj-twinkle {
      0%, 100% { opacity: 0.3; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1); }
    }

    @keyframes pj-ping {
      0% { opacity: 0.6; transform: scale(1); }
      80%, 100% { opacity: 0; transform: scale(2.6); }
    }

    /* Final CTA — open layout over a lavender backdrop. The monitor photo is screen-blended onto a
       white-to-lavender gradient, so its dark surroundings turn lavender while the screen stays bright;
       the art runs down behind the (translucent) footer and fades out. */
    .cta-section { --cta-bleed: 140px; }
    .cta-art {
      position: absolute;
      inset: 0 0 calc(-1 * var(--cta-bleed)) 0;
      overflow: hidden;
      isolation: isolate;
      pointer-events: none;
      -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%);
      mask-image: linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%);
    }
    .cta-base {
      position: absolute;
      inset: 0;
      background: linear-gradient(100deg, #FFFDF6 0%, #FBF6E4 38%, #F9ECB8 58%, #F8DE7C 78%, #F6CF45 100%);
    }
    .cta-monitor {
      position: absolute;
      left: 8%;
      top: 52%;
      width: 125%;
      aspect-ratio: 4 / 3;
      background: url('/assets/inboxta-monitor.webp') center / cover no-repeat;
      mix-blend-mode: screen;
      opacity: 0.95;
      /* Feather the photo's edges so no seam shows against the gradient. */
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 22%), linear-gradient(to bottom, #000 80%, transparent 100%);
      -webkit-mask-composite: source-in;
      mask-image: linear-gradient(to right, transparent 0%, #000 22%), linear-gradient(to bottom, #000 80%, transparent 100%);
      mask-composite: intersect;
    }
    .cta-veil {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 85% 48% at 50% 30%, rgba(255, 253, 246, 0.9) 0%, rgba(255, 253, 246, 0.55) 55%, transparent 85%);
    }
    .cta-ring {
      position: absolute;
      width: 34rem;
      height: 34rem;
      left: -20rem;
      top: -22rem;
      border-radius: 9999px;
      background: radial-gradient(circle at 70% 70%, rgba(255, 200, 0, 0.22), rgba(255, 200, 0, 0.05) 70%);
      animation: rings-breathe 9s ease-in-out infinite;
    }
    .cta-ring::after {
      content: '';
      position: absolute;
      inset: 9%;
      border-radius: inherit;
      border: 1.5px solid rgba(220, 170, 0, 0.5);
    }
    .cta-section {
      --cta-ink: #0B0B0A;
      --cta-body: #3A372F;
      --cta-chip: #0A0A0A;
    }
    .cta-chip { background-color: var(--accent-fill); color: var(--cta-chip); box-shadow: 0 8px 20px -10px var(--accent-glow); }
    .cta-button {
      background-color: #0A0A0A;
      color: #FFD21F;
      box-shadow: 0 16px 32px -12px rgba(10, 10, 10, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .cta-button:hover { transform: translateY(-2px); box-shadow: 0 22px 40px -12px rgba(10, 10, 10, 0.6), 0 0 0 4px rgba(255, 210, 31, 0.45); }
    .cta-button svg { transition: transform 0.25s ease; }
    .cta-button:hover svg { transform: translateX(4px); }
    .cta-footer-glass { position: relative; background-color: rgba(255, 253, 246, 0.72) !important; }

    [data-theme="dark"] .cta-section { --cta-ink: var(--text-primary); --cta-body: #CFC9B8; --cta-chip: #0A0A0A; }
    [data-theme="dark"] .cta-base { background: linear-gradient(100deg, #0A0A0A 0%, #0D0C0A 40%, #17140A 62%, #231C07 82%, #2E2406 100%); }
    [data-theme="dark"] .cta-button { background-color: var(--accent-fill); color: var(--on-accent); box-shadow: 0 16px 32px -12px var(--accent-glow); }
    [data-theme="dark"] .cta-button:hover { box-shadow: 0 22px 40px -12px var(--accent-glow), 0 0 0 4px rgba(255, 210, 31, 0.25); }
    [data-theme="dark"] .cta-monitor { opacity: 0.32; }
    [data-theme="dark"] .cta-veil { background: radial-gradient(ellipse 85% 48% at 50% 30%, rgba(10, 10, 10, 0.88) 0%, rgba(10, 10, 10, 0.5) 55%, transparent 85%); }
    [data-theme="dark"] .cta-ring { background: radial-gradient(circle at 70% 70%, rgba(255, 210, 31, 0.1), rgba(255, 210, 31, 0.02) 70%); }
    [data-theme="dark"] .cta-ring::after { border-color: rgba(255, 210, 31, 0.3); }
    [data-theme="dark"] .cta-footer-glass { background-color: rgba(14, 13, 10, 0.8) !important; }

    /* Tablet+: the monitor moves to the right-hand side, as in the reference composition. */
    @media (min-width: 768px) {
      .cta-section { --cta-bleed: 200px; }
      .cta-monitor { left: 50%; top: -4%; width: 78%; }
      .cta-veil { background: radial-gradient(ellipse 52% 60% at 42% 42%, rgba(255, 253, 246, 0.92) 0%, rgba(255, 253, 246, 0.5) 60%, transparent 90%); }
      [data-theme="dark"] .cta-veil { background: radial-gradient(ellipse 52% 60% at 42% 42%, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.45) 60%, transparent 90%); }
    }
    @media (min-width: 1024px) {
      .cta-section { --cta-bleed: 260px; }
      .cta-monitor { left: 54%; top: -8%; width: 56%; }
      .cta-veil { background: radial-gradient(ellipse 40% 58% at 46% 44%, rgba(255, 253, 246, 0.88) 0%, rgba(255, 253, 246, 0.35) 60%, transparent 90%); }
      [data-theme="dark"] .cta-veil { background: radial-gradient(ellipse 42% 62% at 46% 44%, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.4) 60%, transparent 92%); }
    }
    @media (min-width: 1536px) {
      .cta-monitor { width: 52%; left: 58%; }
    }

    /* How It Works — minimal navigation + open presentation area */
    .hiw-reveal {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .hiw-reveal.is-visible {
      opacity: 1;
      transform: none;
    }

    .hiw-reveal-delay-1 { transition-delay: 0.12s; }
    .hiw-reveal-delay-2 { transition-delay: 0.22s; }

    .hiw-step-label {
      transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .hiw-step:hover:not(.is-active) .hiw-step-label {
      transform: translateX(4px);
    }


    .hiw-step-title {
      color: var(--text-secondary);
      transition: color 0.24s ease;
    }

    .hiw-step:hover .hiw-step-title {
      color: var(--text-primary);
    }

    .hiw-step-num {
      color: var(--text-secondary);
      border-radius: 6px;
      padding: 2px 6px;
      transition: color 0.24s ease, background-color 0.24s ease;
    }

    .hiw-step.is-active .hiw-step-num {
      color: var(--on-accent);
      background-color: var(--accent-fill);
    }

    .hiw-step.is-active .hiw-step-title {
      color: var(--text-primary);
    }

    .hiw-dot {
      background-color: var(--surface-secondary);
      border-color: var(--border-subtle);
      transition: background-color 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease, transform 0.28s ease;
    }

    .hiw-step:hover .hiw-dot {
      border-color: var(--accent-soft);
    }

    .hiw-step.is-active .hiw-dot {
      background-color: var(--accent-fill);
      border-color: var(--on-accent);
      box-shadow: 0 0 0 5px var(--accent-tint-strong);
      transform: scale(1.05);
    }

    .hiw-progress-fill {
      width: var(--hiw-ph);
      height: 100%;
      transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1), height 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @media (min-width: 768px) {
      .hiw-progress-fill {
        width: 100%;
        height: var(--hiw-pv);
      }
    }

    /* How It Works — stacked 3D cards. --d is a card's depth (0 = foreground). */
    .hiw-stack {
      --peek: 9px;
      display: grid;
      padding-top: calc(var(--peek) * 3);
      perspective: 1800px;
      perspective-origin: 50% 0%;
    }

    @media (min-width: 768px) {
      .hiw-stack { --peek: 14px; }
    }

    .hiw-card {
      grid-area: 1 / 1;
      transform-origin: 50% 0%;
      transform: ${$a("var(--d)")};
      filter: blur(calc(var(--d) * 1.2px));
      opacity: calc(1 - var(--d) * 0.2);
      z-index: calc(10 - var(--d));
      pointer-events: none;
      user-select: none;
      box-shadow: var(--shadow-sm);
      backface-visibility: hidden;
      will-change: transform;
      transition:
        transform 0.7s cubic-bezier(0.65, 0, 0.35, 1),
        filter 0.7s ease-in-out,
        opacity 0.7s ease-in-out,
        box-shadow 0.7s ease-in-out;
      animation-duration: 0.72s;
      animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
      animation-fill-mode: both;
    }

    /* A card going back stays solid while it swings out, then softens into the stack. */
    .hiw-card:not(.is-active) {
      transition-delay: 0s, 0.25s, 0.25s, 0s;
    }

    .hiw-card.is-active {
      transform: none;
      filter: none;
      opacity: 1;
      pointer-events: auto;
      user-select: auto;
      box-shadow: var(--shadow-md);
      /* The card coming forward turns solid and sharp early, so nothing shows through it. */
      transition:
        transform 0.7s cubic-bezier(0.65, 0, 0.35, 1),
        filter 0.3s ease-out,
        opacity 0.25s ease-out,
        box-shadow 0.7s ease-in-out;
    }

    /* Background cards show their scene's finished frame; only the foreground card animates. */
    .hiw-static .hiw-anim {
      animation: none !important;
    }

    .hiw-stage {
      background-color: var(--surface-primary);
    }

    /* How It Works — step animations. Each element's resting style is its final state;
       keyframes only describe how it gets there, so disabling animation shows the end result. */
    .hiw-anim {
      animation-duration: 0.6s;
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      animation-fill-mode: both;
    }
    .hiw-a-fade { animation-name: hiw-fade; }
    .hiw-a-fade-up { animation-name: hiw-fade-up; }
    .hiw-a-pop { animation-name: hiw-pop; }
    .hiw-a-extract { animation-name: hiw-extract; }
    .hiw-a-mark { animation-name: hiw-mark; background-size: 100% 100%; }
    .hiw-a-type { animation-name: hiw-type; animation-timing-function: steps(32, end); }
    .hiw-a-out { animation-name: hiw-out; animation-timing-function: ease; opacity: 0; }
    .hiw-a-draw { animation-name: hiw-draw; stroke-dasharray: 16; stroke-dashoffset: 0; }
    .hiw-a-glow {
      animation-name: hiw-pop, hiw-glow;
      animation-duration: 0.6s, 1.6s;
      animation-iteration-count: 1, 2;
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1), ease-out;
    }

    /* How It Works — per-step accent colours, applied only inside each demonstration card.
       --hc-lav is the brand accent (signature yellow); --hc the step's accent hue (fills and glows);
       --hc-ink a text-safe shade of it; --hc2 an optional second accent; --hc-solid a solid
       shade that white text can sit on. */
    .hiw-t1, .hiw-t2, .hiw-t3, .hiw-t4 { --hc-lav: #FFD21F; }
    .hiw-t1 { --hc: #FFC21A; --hc-ink: #8A6500; --hc-tint: rgba(255, 200, 0, 0.18); }
    .hiw-t2 {
      --hc: #FFB81C; --hc-ink: #855A00; --hc-tint: rgba(255, 184, 28, 0.18);
      --hc2: #1F1F1C; --hc2-ink: #3A372F; --hc2-tint: rgba(31, 31, 28, 0.08);
    }
    .hiw-t3 {
      --hc: #FFC933; --hc-ink: #8A6500; --hc-tint: rgba(255, 201, 51, 0.2);
      --hc2: #F59E0B; --hc2-ink: #92400E; --hc2-tint: rgba(245, 158, 11, 0.16);
    }
    .hiw-t4 { --hc: #FFC21A; --hc-ink: #8A6500; --hc-solid: #1F8A4C; --hc-tint: rgba(255, 200, 0, 0.18); }

    [data-theme="dark"] .hiw-t1 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 210, 31, 0.08); }
    [data-theme="dark"] .hiw-t2 { --hc-ink: #FFD66B; --hc-tint: rgba(255, 184, 28, 0.08); --hc2: #E9E4D4; --hc2-ink: #D6D0BE; --hc2-tint: rgba(233, 228, 212, 0.12); }
    [data-theme="dark"] .hiw-t3 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 201, 51, 0.08); --hc2-ink: #FCD34D; --hc2-tint: rgba(245, 158, 11, 0.2); }
    [data-theme="dark"] .hiw-t4 { --hc-ink: #FFDD55; --hc-tint: rgba(255, 210, 31, 0.08); }

    .hiw-card-icon {
      background-image: linear-gradient(135deg, var(--hc-lav), var(--hc));
      color: var(--on-accent);
    }

    /* The foreground card's demonstration fades and slides in as the card settles, and its
       sequence starts once the card is in front (--hiw-t0 offsets every scene delay). */
    .hiw-scene:not(.hiw-static) { --hiw-t0: 360ms; }
    .hiw-card.is-active .hiw-scene:not(.hiw-static) {
      animation: hiw-scene-in 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s both;
    }

    .hiw-a-fly { animation-name: hiw-fly; animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1); opacity: 0; top: 50%; left: 100%; }
    .hiw-a-sweep { animation-name: hiw-sweep; animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); opacity: 0; }
    .hiw-a-slide-l { animation-name: hiw-slide-l; }
    .hiw-a-slide-r { animation-name: hiw-slide-r; }
    /* Short, finite loops: they support the sequence, then come to rest. */
    .hiw-loop-dash { animation: hiw-dash 0.9s linear 3; animation-delay: calc(var(--hiw-t0, 0ms) + 500ms); }
    .hiw-loop-spin { animation: hiw-spin 0.9s linear 3; }
    .hiw-loop-pulse { animation-name: hiw-dot-pulse; animation-duration: 1.6s; animation-timing-function: ease-out; animation-iteration-count: 3; }
    .hiw-loop-halo { animation: hiw-halo 2s ease-out 4; animation-delay: calc(var(--hiw-t0, 0ms) + 1200ms); }

    .hiw-approve {
      background-color: var(--hc-lav);
      color: var(--on-accent);
      cursor: pointer;
      transition: background-color 0.35s ease, box-shadow 0.35s ease, transform 0.2s ease;
    }
    .hiw-approve:not(.is-approved):hover { transform: translateY(-1px); background-color: var(--accent-fill-hover); }
    .hiw-approve:not(.is-approved):active { transform: scale(0.96); }
    .hiw-approve.is-approved { background-color: var(--hc-solid); color: #FFFFFF; cursor: default; }
    .hiw-approval { transition: border-color 0.4s ease, box-shadow 0.4s ease; }

    @keyframes hiw-scene-in { from { opacity: 0; transform: translateY(14px); } }
    /* Messages wait beside the mailbox (staggered by --y0), then glide into the inbox. */
    @keyframes hiw-fly {
      0% { left: 14px; top: var(--y0, 50%); opacity: 1; transform: translateY(-50%) scale(1); }
      55% { top: 30%; opacity: 1; }
      85% { opacity: 1; }
      100% { left: 100%; top: 50%; opacity: 0; transform: translateY(-50%) scale(0.6); }
    }
    @keyframes hiw-sweep {
      0% { left: 0; opacity: 0; }
      8% { opacity: 1; }
      92% { opacity: 1; }
      100% { left: 100%; opacity: 0; }
    }
    @keyframes hiw-slide-l { from { opacity: 0; transform: translateX(-18px); } }
    @keyframes hiw-slide-r { from { opacity: 0; transform: translateX(18px); } }
    @keyframes hiw-dash { to { background-position-x: 8px; } }
    @keyframes hiw-spin { to { transform: rotate(360deg); } }
    @keyframes hiw-dot-pulse {
      0% { box-shadow: 0 0 0 0 var(--hc2-tint); }
      100% { box-shadow: 0 0 0 6px rgba(0, 0, 0, 0); }
    }
    @keyframes hiw-halo {
      0% { box-shadow: 0 0 0 0 var(--accent-tint-strong); }
      70%, 100% { box-shadow: 0 0 0 10px rgba(0, 0, 0, 0); }
    }

    /* Scenes are sized for the desktop media area; when the tablet layout makes that area
       narrow, scale the whole scene down proportionally instead of letting it reflow. */
    .hiw-media {
      container: hiw-media / size;
    }
    @media (min-width: 640px) {
      @container hiw-media (max-width: 500px) {
        .hiw-scene > * { zoom: 0.76; }
      }
    }
    @container hiw-media (max-width: 300px) {
      .hiw-scene > * { zoom: 0.84; }
    }
    /* On short screens the media area is height-capped; shrink desktop-sized scenes to match. */
    @container hiw-media (min-width: 501px) and (max-height: 300px) {
      .hiw-scene > * { zoom: 0.88; }
    }
    @container hiw-media (min-width: 501px) and (max-height: 266px) {
      .hiw-scene > * { zoom: 0.78; }
    }
    @container hiw-media (min-width: 501px) and (max-height: 240px) {
      .hiw-scene > * { zoom: 0.68; }
    }
    @container hiw-media (min-width: 501px) and (max-height: 214px) {
      .hiw-scene > * { zoom: 0.6; }
    }

    @keyframes hiw-fade { from { opacity: 0; } }
    @keyframes hiw-fade-up { from { opacity: 0; transform: translateY(10px); } }
    @keyframes hiw-pop {
      0% { opacity: 0; transform: scale(0.7); }
      70% { opacity: 1; transform: scale(1.04); }
    }
    @keyframes hiw-extract { from { opacity: 0; transform: translateY(-12px) scale(0.97); } }
    @keyframes hiw-mark { from { background-size: 0% 100%; } }
    @keyframes hiw-type { from { clip-path: inset(0 100% 0 0); } }
    @keyframes hiw-out { from { opacity: 1; } to { opacity: 0; } }
    @keyframes hiw-draw { from { stroke-dashoffset: 16; } }
    @keyframes hiw-glow {
      0% { box-shadow: 0 0 0 0 var(--accent-tint-strong); }
      100% { box-shadow: 0 0 0 12px rgba(0, 0, 0, 0); }
    }

    ${Rp}

    .security-card {
      transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
    }

    .security-card:hover {
      border-color: var(--accent-soft) !important;
      box-shadow: var(--shadow-md) !important;
      transform: translateY(-2px);
    }

    .capability-card:hover .capability-icon {
      background-color: var(--accent-fill-hover);
      box-shadow: 0 8px 18px -8px var(--accent-glow);
      transform: translateY(-2px) rotate(-4deg);
    }

    .advanced-capabilities-panel {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      visibility: hidden;
      transition: grid-template-rows 0.4s ease, opacity 0.28s ease, visibility 0s linear 0.4s;
    }

    .advanced-capabilities-panel.is-open {
      grid-template-rows: 1fr;
      opacity: 1;
      visibility: visible;
      transition: grid-template-rows 0.4s ease, opacity 0.28s ease, visibility 0s;
    }

    .advanced-capabilities-inner {
      min-height: 0;
      overflow: hidden;
    }

    .capability-chevron {
      transition: transform 0.24s ease;
    }

    .subtle-grid-bg {
      background-image: 
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
      background-size: 44px 44px;
    }

    /* Ink black hero with a warm yellow glow rising from the bottom; ink black footer. */
    .tb-hero { overflow: hidden; }
    /* Hero video without a frame: its edges fade into the hero background, so no rectangle shows. */
    .hero-video-blend {
      mix-blend-mode: lighten;
      -webkit-mask-image:
        linear-gradient(to right, transparent, #000 2.5%, #000 97.5%, transparent),
        linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent);
      -webkit-mask-composite: source-in;
      mask-image:
        linear-gradient(to right, transparent, #000 2.5%, #000 97.5%, transparent),
        linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent);
      mask-composite: intersect;
    }
    /* Desktop: the video grows past its column toward the page edge, never beyond the viewport. */
    @media (min-width: 1024px) {
      .tb-hero .hero-video-wrap { width: calc(100% + min(5.5rem, max(1.5rem, (100vw - 80rem) / 2 + 1.5rem))); max-width: none; margin: 0; }
    }
    .tb-hero.subtle-grid-bg {
      background-color: #0A0A0A;
      background-image:
        radial-gradient(ellipse 75% 60% at 50% 100%, rgba(255, 200, 0, 0.2), rgba(60, 46, 0, 0.35) 45%, transparent 75%),
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
      background-size: 100% 100%, 44px 44px, 44px 44px;
    }
    .tb-footer {
      background-color: #0A0A0A !important;
      background-image: linear-gradient(to top, #1C1707 0%, #0A0A0A 70%);
    }

    /* Hero flow animation. Sequenced pieces (.hf-seq) all run on one 6.5s cycle, offset by --d.
       Travel, flash and highlight happen early in each piece's own cycle; the rest is rest. */
    .hf-overlay { pointer-events: none; overflow: visible; }
    .hf-overlay * { transform-box: fill-box; }
    .hf-seq { animation-duration: 6.5s; animation-iteration-count: infinite; animation-delay: var(--d, 0s); animation-fill-mode: both; }

    .hf-pulse { fill: none; stroke-linecap: round; stroke-dasharray: 0.16 1.3; stroke-dashoffset: 0.16; opacity: 0; }
    .hf-pulse-glow { stroke: #FFE680; stroke-width: 26; stroke-opacity: 0.45; }
    .hf-pulse-core { stroke: #FFFFFF; stroke-width: 8; }
    .hf-seq .hf-pulse { animation: hf-travel 6.5s cubic-bezier(0.45, 0, 0.35, 1) var(--d, 0s) infinite both; }
    .hf-slow .hf-pulse { stroke-dasharray: 0.12 1.3; animation-name: hf-travel-long; }
    @keyframes hf-travel {
      0% { stroke-dashoffset: 0.16; opacity: 0; }
      2% { opacity: 1; }
      13% { opacity: 1; }
      16%, 100% { stroke-dashoffset: -1; opacity: 0; }
    }
    @keyframes hf-travel-long {
      0% { stroke-dashoffset: 0.12; opacity: 0; }
      2% { opacity: 1; }
      19% { opacity: 1; }
      22%, 100% { stroke-dashoffset: -1; opacity: 0; }
    }

    .hf-flash { animation-name: hf-flash; animation-timing-function: ease-out; transform-origin: center; opacity: 0; }
    @keyframes hf-flash {
      0% { opacity: 0; transform: scale(0.6); }
      5% { opacity: 1; transform: scale(1); }
      18%, 100% { opacity: 0; transform: scale(1.15); }
    }

    .hf-core-breathe { transform-origin: center; animation: hf-breathe 3.25s ease-in-out infinite; opacity: 0.35; }
    @keyframes hf-breathe {
      0%, 100% { opacity: 0.28; transform: scale(0.94); }
      50% { opacity: 0.5; transform: scale(1.04); }
    }

    .hf-card { animation-name: hf-card; animation-timing-function: ease-out; opacity: 0; }
    .hf-card-halo { fill: rgba(255, 210, 31, 0.06); stroke: #FFD21F; stroke-width: 10; stroke-opacity: 0.22; }
    .hf-card-line { fill: none; stroke: #FFD21F; stroke-width: 2.5; }
    @keyframes hf-card {
      0% { opacity: 0; }
      4% { opacity: 1; }
      22% { opacity: 0.85; }
      34%, 100% { opacity: 0; }
    }

    .hf-ring { fill: none; stroke: #4ADE80; stroke-width: 3; transform-origin: center; animation-name: hf-ring; animation-timing-function: ease-out; opacity: 0; }
    @keyframes hf-ring {
      0% { opacity: 0.9; transform: scale(1); }
      14%, 100% { opacity: 0; transform: scale(1.18, 1.5); }
    }

    .hf-shine { animation-name: hf-shine; animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1); opacity: 0; }
    @keyframes hf-shine {
      0% { transform: translateX(0); opacity: 1; }
      16% { transform: translateX(520px); opacity: 1; }
      17%, 100% { transform: translateX(520px); opacity: 0; }
    }

    .hf-env { opacity: 0; animation: hf-env 3.3s cubic-bezier(0.45, 0, 0.55, 1) var(--d, 0s) infinite both; }
    @keyframes hf-env {
      0% { opacity: 0; transform: translate(-50px, 335px) rotate(-18deg) scale(1); }
      15% { opacity: 1; }
      65% { opacity: 1; transform: translate(130px, 340px) rotate(6deg) scale(0.8); }
      85%, 100% { opacity: 0; transform: translate(200px, 395px) rotate(0deg) scale(0.35); }
    }

    .hf-stream { opacity: 0; animation: hf-stream 1.2s linear var(--d, 0s) infinite both; }
    @keyframes hf-stream {
      0% { opacity: 0; transform: translateX(0); }
      20% { opacity: 1; }
      80% { opacity: 1; }
      100% { opacity: 0; transform: translateX(72px); }
    }

    .hf-sparkle { transform-box: view-box; transform-origin: 0 0; opacity: 0; animation: hf-twinkle 2.6s ease-in-out var(--d, 0s) infinite both; }
    @keyframes hf-twinkle {
      0%, 100% { opacity: 0; }
      50% { opacity: 1; }
    }

    @media (prefers-reduced-motion: reduce) {
      html {
        scroll-behavior: auto;
      }
      .surface-transition {
        transition: none !important;
      }
      .capability-card {
        opacity: 1;
        transform: none;
        transition: none !important;
      }
      .pj-in,
      .pj-hl,
      .pj-pop,
      .pj-draw,
      .pj-trail,
      .pj-line-in,
      .pj-sheen,
      .pj-grow-l,
      .pj-grow-r,
      .pj-spin-in,
      .pj-float,
      .pj-twinkle,
      .pj-ping {
        animation: none !important;
      }
      .pj-lift,
      .pj-lift .pj-window,
      .pj-popup {
        transition: none !important;
      }
      .pj-stage[data-active] .pj-lift {
        transform: none;
      }
      .hiw-reveal {
        opacity: 1;
        transform: none !important;
        transition: none !important;
      }
      .hiw-step-label,
      .hiw-step-num,
      .hiw-step-title,
      .hiw-dot,
      .hiw-progress-fill {
        transition: none !important;
      }
      .hiw-step:hover:not(.is-active) .hiw-step-label,
      .hiw-step.is-active .hiw-dot {
        transform: none !important;
      }
      .hiw-anim,
      .hiw-card,
      .hiw-scene {
        animation: none !important;
      }
      .hiw-approve,
      .hiw-approval {
        transition: none !important;
      }
      .hiw-card {
        transition: none !important;
      }
      .hiw-replay {
        display: none;
      }
      .security-card {
        transition: none !important;
      }
      .security-card:hover {
        transform: none !important;
      }
      .capability-icon,
      .capability-chevron,
      .advanced-capabilities-panel {
        transition: none !important;
      }
      .hl-mark,
      .hero-gold,
      .btn-pulse,
      .hero-rings,
      .hero-rings::after,
      .cta-ring {
        animation: none !important;
      }
      .btn-accent::after { display: none; }
      .hf-overlay { display: none; }
    }
  `}),Jc=({theme:p,toggleTheme:x})=>i.jsx("button",{type:"button",onClick:x,"aria-label":`Switch to ${p==="light"?"dark":"light"} theme`,title:`Switch to ${p==="light"?"Dark":"Light"} mode`,className:"surface-transition relative inline-flex items-center justify-center w-9 h-9 rounded-lg border cursor-pointer focus:outline-none focus-visible:ring-2",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:p==="light"?i.jsx(Pp,{className:"w-4 h-4",style:{color:"var(--text-primary)"}}):i.jsx(Ip,{className:"w-4 h-4",style:{color:"var(--accent-soft)"}})}),Tp=({theme:p,toggleTheme:x,onOpenModal:u})=>{const[z,k]=V.useState(!1),N=[{label:"Product",href:"#product"},{label:"How It Works",href:"#how-it-works"},{label:"Features",href:"#features"},{label:"Security",href:"#security"},{label:"Pricing",href:"#pricing"}],S=()=>{k(!1)};return i.jsxs("header",{"data-theme":"dark",className:"sticky top-0 z-50 border-b backdrop-blur-md surface-transition",style:{backgroundColor:"var(--nav-bg)",borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between",children:[i.jsx("a",{href:"#",className:"flex items-center rounded-md focus:outline-none focus-visible:ring-2","aria-label":"InBoxta Home",children:i.jsx(To,{size:30})}),i.jsx("nav",{className:"hidden md:flex items-center gap-7","aria-label":"Primary Navigation",children:N.map(F=>i.jsx("a",{href:F.href,className:"rounded-sm text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2",style:{color:"var(--text-secondary)"},onMouseEnter:L=>L.currentTarget.style.color="var(--text-primary)",onMouseLeave:L=>L.currentTarget.style.color="var(--text-secondary)",children:F.label},F.href))}),i.jsxs("div",{className:"hidden md:flex items-center gap-3",children:[i.jsx(Jc,{theme:p,toggleTheme:x}),i.jsx("button",{type:"button",onClick:()=>u("login"),className:"px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2",style:{color:"var(--text-primary)"},children:"Log In"}),i.jsx("button",{type:"button",onClick:()=>u("signup"),className:"btn-accent px-4 py-2 text-sm font-semibold rounded-lg cursor-pointer focus:outline-none focus-visible:ring-2",children:"Start Free"})]}),i.jsxs("div",{className:"flex md:hidden items-center gap-2",children:[i.jsx(Jc,{theme:p,toggleTheme:x}),i.jsx("button",{type:"button",onClick:()=>k(!z),"aria-label":"Toggle navigation menu","aria-expanded":z,className:"p-2 rounded-lg border cursor-pointer focus:outline-none focus-visible:ring-2",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:z?i.jsx(du,{className:"w-5 h-5"}):i.jsx(zp,{className:"w-5 h-5"})})]})]}),z&&i.jsxs("div",{className:"md:hidden border-b px-4 pt-3 pb-5 space-y-3",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:[i.jsx("div",{className:"flex flex-col space-y-2",children:N.map(F=>i.jsx("a",{href:F.href,onClick:S,className:"px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--surface-secondary)] focus:outline-none focus-visible:ring-2",style:{color:"var(--text-primary)"},children:F.label},F.href))}),i.jsxs("div",{className:"pt-3 border-t flex flex-col sm:flex-row gap-2.5",style:{borderColor:"var(--border-subtle)"},children:[i.jsx("button",{type:"button",onClick:()=>{k(!1),u("login")},className:"w-full py-2.5 px-4 rounded-lg border text-sm font-medium text-center cursor-pointer focus:outline-none focus-visible:ring-2",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:"Log In"}),i.jsx("button",{type:"button",onClick:()=>{k(!1),u("signup")},className:"btn-accent w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-center cursor-pointer focus:outline-none focus-visible:ring-2",children:"Start Free"})]})]})]})},Oa=1620,Ta=872,At=p=>({"--d":`${p}s`}),Bp="M205 575 V625 Q205 660 240 660 H310 Q345 660 345 625 V495 Q345 462 378 462 H440",$p="M530 463 H634",Wp=[{d:"M712 548 Q632 570 625 628",delay:1.9},{d:"M958 388 Q1005 372 1005 330 V285 Q1005 253 1037 253 H1082",delay:2},{d:"M905 528 Q960 560 1010 572 H1088",delay:2.15},{d:"M948 590 Q975 600 975 630 V680 Q975 707 1002 707 H1078",delay:2.3}],Up=[{x:425,y:643,w:442,h:197,r:16,delay:2.5},{x:1096,y:194,w:508,h:134,r:14,delay:2.65},{x:1119,y:438,w:465,h:60,r:10,delay:2.85},{x:1119,y:511,w:465,h:58,r:10,delay:3.05},{x:1119,y:582,w:465,h:60,r:10,delay:3.25},{x:1096,y:663,w:507,h:87,r:14,delay:3.55}],Hp=[{x:708,y:272,s:1,delay:0},{x:895,y:345,s:.8,delay:.9},{x:748,y:184,s:.6,delay:1.6},{x:834,y:190,s:.55,delay:.4},{x:925,y:220,s:.6,delay:2.1},{x:640,y:255,s:.5,delay:1.2}],Vp=[427,447,478,496],Ba=({d:p,delay:x,className:u=""})=>i.jsxs("g",{className:`hf-seq ${u}`,style:At(x),children:[i.jsx("path",{className:"hf-pulse hf-pulse-glow",d:p,pathLength:1}),i.jsx("path",{className:"hf-pulse hf-pulse-core",d:p,pathLength:1})]}),Qp=()=>i.jsxs("div",{className:"hf relative w-full",style:{aspectRatio:`${Oa} / ${Ta}`},children:[i.jsx("img",{src:"/assets/inboxta-hero-flow.webp",width:Oa,height:Ta,alt:"InBoxta workflow: Gmail and Outlook emails flow through AI into drafts ready to approve, prioritized tasks, and Pending Work Zero achieved.",className:"absolute inset-0 block h-full w-full",fetchPriority:"high",decoding:"async"}),i.jsxs("svg",{"aria-hidden":"true",className:"hf-overlay absolute inset-0 h-full w-full",viewBox:`0 0 ${Oa} ${Ta}`,preserveAspectRatio:"none",children:[i.jsxs("defs",{children:[i.jsxs("radialGradient",{id:"hf-core-glow",children:[i.jsx("stop",{offset:"0%",stopColor:"#FFE680",stopOpacity:"0.95"}),i.jsx("stop",{offset:"45%",stopColor:"#FFD21F",stopOpacity:"0.35"}),i.jsx("stop",{offset:"100%",stopColor:"#FFD21F",stopOpacity:"0"})]}),i.jsxs("radialGradient",{id:"hf-chip-glow",children:[i.jsx("stop",{offset:"0%",stopColor:"#9BE7FF",stopOpacity:"0.9"}),i.jsx("stop",{offset:"100%",stopColor:"#9BE7FF",stopOpacity:"0"})]}),i.jsxs("linearGradient",{id:"hf-shine",x1:"0",x2:"1",y1:"0",y2:"0",children:[i.jsx("stop",{offset:"0%",stopColor:"#FFFFFF",stopOpacity:"0"}),i.jsx("stop",{offset:"50%",stopColor:"#FFFFFF",stopOpacity:"0.85"}),i.jsx("stop",{offset:"100%",stopColor:"#FFFFFF",stopOpacity:"0"})]}),i.jsx("clipPath",{id:"hf-bar-clip",children:i.jsx("rect",{x:"1187",y:"719",width:"396",height:"13",rx:"6.5"})})]}),[0,1.1,2.2].map(p=>i.jsxs("g",{className:"hf-env",style:At(p),children:[i.jsx("rect",{x:"-30",y:"-21",width:"60",height:"42",rx:"5",fill:"#F2F4F7",stroke:"#C9CED6",strokeWidth:"1.5"}),i.jsx("path",{d:"M-28 -18 L0 5 L28 -18",fill:"none",stroke:"#AEB5BF",strokeWidth:"2",strokeLinejoin:"round"})]},p)),i.jsx(Ba,{d:Bp,delay:0,className:"hf-slow"}),i.jsx("circle",{className:"hf-seq hf-flash",style:At(1.05),cx:"483",cy:"463",r:"62",fill:"url(#hf-chip-glow)"}),i.jsx(Ba,{d:$p,delay:1.15}),Vp.map((p,x)=>i.jsx("circle",{className:"hf-stream",style:At(x*.3),cx:"540",cy:p,r:"3.5",fill:"#C4B5FD"},p)),i.jsx("circle",{className:"hf-core-breathe",cx:"808",cy:"410",r:"150",fill:"url(#hf-core-glow)"}),i.jsx("circle",{className:"hf-seq hf-flash",style:At(1.45),cx:"808",cy:"410",r:"210",fill:"url(#hf-core-glow)"}),Wp.map(p=>i.jsx(Ba,{d:p.d,delay:p.delay},p.d)),Up.map(p=>i.jsxs("g",{className:"hf-seq hf-card",style:At(p.delay),children:[i.jsx("rect",{x:p.x,y:p.y,width:p.w,height:p.h,rx:p.r,className:"hf-card-halo"}),i.jsx("rect",{x:p.x,y:p.y,width:p.w,height:p.h,rx:p.r,className:"hf-card-line"})]},`${p.x}-${p.y}`)),i.jsx("rect",{className:"hf-seq hf-ring",style:At(3),x:"1193",y:"258",width:"188",height:"49",rx:"7"}),i.jsx("g",{clipPath:"url(#hf-bar-clip)",children:i.jsx("rect",{className:"hf-seq hf-shine",style:At(3.8),x:"1100",y:"716",width:"90",height:"19",fill:"url(#hf-shine)"})}),Hp.map(p=>i.jsx("path",{className:"hf-sparkle",style:At(p.delay),transform:`translate(${p.x} ${p.y}) scale(${p.s})`,d:"M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14 Z",fill:"#FFF3B0"},`${p.x}-${p.y}`))]})]}),eu=1800,tu=1080,ru="(prefers-reduced-motion: reduce)",Yp=()=>{const p=V.useRef(null),[x,u]=V.useState(!1),[z,k]=V.useState(()=>typeof window<"u"&&window.matchMedia(ru).matches);return V.useEffect(()=>{const N=window.matchMedia(ru),S=F=>k(F.matches);return N.addEventListener("change",S),()=>N.removeEventListener("change",S)},[]),V.useEffect(()=>{const N=p.current;if(N){if(z){N.pause();return}N.play().catch(S=>{S instanceof DOMException&&S.name})}},[z]),x?i.jsx(Qp,{}):i.jsx("video",{ref:p,src:"/assets/inboxta-hero-flow-video.mp4",poster:"/assets/inboxta-hero-flow-video-poster.jpg",width:eu,height:tu,autoPlay:!z,loop:!0,muted:!0,playsInline:!0,disablePictureInPicture:!0,disableRemotePlayback:!0,preload:z?"none":"auto",onError:()=>u(!0),"aria-label":"InBoxta workflow: Gmail and Outlook emails flow through AI into drafts ready to approve or edit, prioritized tasks, and Pending Work Zero achieved.",className:"hero-video-blend block h-auto w-full object-contain",style:{aspectRatio:`${eu} / ${tu}`}})},Gp=({onOpenModal:p})=>i.jsxs("section",{"data-theme":"dark",className:"tb-hero relative border-b subtle-grid-bg pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24",style:{borderColor:"var(--border-subtle)"},children:[i.jsx("span",{"aria-hidden":"true",className:"hero-rings"}),i.jsx("div",{className:"relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:i.jsxs("div",{className:"grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10",children:[i.jsxs("div",{className:"lg:col-span-6 text-left",children:[i.jsxs("div",{className:"inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-6",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)",boxShadow:"var(--shadow-sm)"},children:[i.jsxs("span",{className:"inline-flex items-center gap-1.5 font-semibold",style:{color:"var(--accent-primary)"},children:[i.jsx(Oo,{className:"w-3.5 h-3.5"}),"Works with Gmail"]}),i.jsx("span",{children:"•"}),i.jsx("span",{children:"Outlook coming soon"}),i.jsx("span",{className:"hidden sm:inline",children:"•"}),i.jsx("span",{className:"hidden sm:inline font-mono-code text-[11px]",style:{color:"var(--text-primary)"},children:"Pending Work Zero"})]}),i.jsxs("h1",{className:"font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] sm:leading-[1.08] lg:leading-[1.05] tracking-tight",style:{color:"var(--text-primary)"},children:["Your inbox is full.",i.jsx("br",{}),i.jsx("span",{className:"hero-gold",children:"Your work shouldn’t be."})]}),i.jsx("p",{className:"mt-5 max-w-lg text-base leading-relaxed sm:mt-6 sm:text-lg",style:{color:"var(--text-secondary)"},children:"InBoxta turns your emails into organized actions, intelligent follow-ups, and clear priorities — so you always know what needs to get done."}),i.jsxs("div",{className:"mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5",children:[i.jsxs("button",{type:"button",onClick:()=>p("signup"),className:"btn-accent btn-pulse flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base",children:["Start Free",i.jsx(lu,{className:"w-4 h-4"})]}),i.jsx("a",{href:"#how-it-works",className:"flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)",boxShadow:"var(--shadow-sm)"},children:"Explore How It Works"})]}),i.jsxs("p",{className:"mt-4 text-xs flex items-center gap-2",style:{color:"var(--text-secondary)"},children:[i.jsx(Qa,{className:"w-4 h-4 shrink-0",style:{color:"var(--accent-primary)"}}),i.jsx("span",{children:"AI prepares. You approve. Nothing is sent without your explicit click."})]}),i.jsxs("div",{className:"mt-8 grid grid-cols-1 gap-0 border-t pt-6 sm:grid-cols-3",style:{borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{className:"pb-3 sm:pr-4 sm:pb-0",children:[i.jsx("div",{className:"text-xs font-semibold",style:{color:"var(--text-primary)"},children:"Pending Work Zero"}),i.jsx("div",{className:"text-xs mt-0.5",style:{color:"var(--text-secondary)"},children:"Tracks commitments, not unread badges"})]}),i.jsxs("div",{className:"border-t py-3 sm:border-l sm:border-t-0 sm:px-4 sm:py-0",style:{borderColor:"var(--border-subtle)"},children:[i.jsx("div",{className:"text-xs font-semibold",style:{color:"var(--text-primary)"},children:"Strict Mailbox Privacy"}),i.jsx("div",{className:"text-xs mt-0.5",style:{color:"var(--text-secondary)"},children:"Admins never see user email content"})]}),i.jsxs("div",{className:"border-t pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0",style:{borderColor:"var(--border-subtle)"},children:[i.jsx("div",{className:"text-xs font-semibold",style:{color:"var(--text-primary)"},children:"Human-in-the-Loop AI"}),i.jsx("div",{className:"text-xs mt-0.5",style:{color:"var(--text-secondary)"},children:"Full control over every outgoing reply"})]})]})]}),i.jsx("div",{className:"lg:col-span-6",children:i.jsx("div",{className:"hero-video-wrap -mx-4 w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-3xl",children:i.jsx(Yp,{})})})]})})]}),Se=(p=0)=>({"--d":`${p}s`}),Ro=({children:p,className:x="",d:u=0})=>i.jsx("div",{className:`pj-window pj-in rounded-2xl border ${x}`,style:{...Se(u),backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:p}),pu=({icon:p,tone:x="neutral"})=>i.jsx("span",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",style:x==="accent"?{backgroundColor:"var(--accent-tint-strong)",color:"var(--accent-primary)"}:{backgroundColor:"var(--surface-secondary)",color:"var(--text-secondary)"},children:i.jsx(p,{className:"h-3.5 w-3.5"})}),Kp=[{icon:Sp,from:"Weekly Newsletter",subject:"Your product updates",time:"9:12"},{icon:jn,from:"Approval Request",subject:"Q4 budget sign-off",time:"10:05",important:!0},{icon:su,from:"Automated Notification",subject:"Payment processed",time:"10:21"}],qp=()=>i.jsxs(Ro,{className:"w-full p-3.5",children:[i.jsxs("div",{className:"flex items-center justify-between gap-2 px-1",children:[i.jsxs("span",{className:"flex items-center gap-2 text-[13px] font-bold",style:{color:"var(--text-primary)"},children:[i.jsx(Ep,{className:"h-4 w-4",style:{color:"var(--accent-primary)"}}),"Inbox"]}),i.jsx("span",{className:"rounded-full px-2 py-0.5 font-mono-code text-[10px] font-semibold",style:{backgroundColor:"var(--surface-secondary)",color:"var(--text-secondary)"},children:"128 messages"})]}),i.jsx("ul",{className:"mt-3 space-y-1.5",children:Kp.map((p,x)=>i.jsxs("li",{className:`pj-in flex items-center gap-2.5 rounded-xl border px-2.5 py-2 ${p.important?"pj-hl":""}`,style:{...Se(.25+x*.14),borderColor:p.important?"var(--accent-soft)":"transparent",backgroundColor:p.important?"var(--accent-tint)":"transparent"},children:[i.jsx(pu,{icon:p.icon,tone:p.important?"accent":"neutral"}),i.jsxs("span",{className:"min-w-0 flex-1",children:[i.jsx("span",{className:"flex items-center gap-1.5",children:i.jsx("span",{className:"truncate text-[11px] font-semibold",style:{color:"var(--text-primary)"},children:p.from})}),i.jsx("span",{className:"block truncate text-[10px]",style:{color:"var(--text-secondary)"},children:p.subject})]}),p.important?i.jsxs("span",{className:"pj-pop pj-tag-important inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold",style:Se(1.35),children:[i.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-current"}),"Important"]}):i.jsx("span",{className:"shrink-0 font-mono-code text-[9px]",style:{color:"var(--text-secondary)"},children:p.time})]},p.from))})]}),Zp=()=>i.jsxs(Ro,{className:"w-full p-4",d:.1,children:[i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsx("span",{className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",style:{backgroundImage:"linear-gradient(135deg, var(--accent-fill), var(--accent-secondary))",color:"var(--on-accent)"},children:"JD"}),i.jsxs("span",{className:"min-w-0 flex-1",children:[i.jsx("span",{className:"block truncate text-[12px] font-bold",style:{color:"var(--text-primary)"},children:"John Developer"}),i.jsx("span",{className:"block truncate text-[10px]",style:{color:"var(--text-secondary)"},children:"to me"})]}),i.jsx(Oo,{className:"h-4 w-4 shrink-0",style:{color:"var(--text-secondary)"}})]}),i.jsx("p",{className:"mt-3 text-[12px] font-semibold",style:{color:"var(--text-primary)"},children:"Re: Project Update"}),i.jsx("p",{className:"mt-1 text-[11px] leading-relaxed",style:{color:"var(--text-secondary)"},children:"Can you share the latest version?"}),i.jsxs("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3",style:{borderColor:"var(--border-subtle)"},children:[i.jsxs("span",{className:"flex items-center gap-1.5 text-[10px]",style:{color:"var(--text-secondary)"},children:[i.jsx(Ha,{className:"h-3.5 w-3.5",style:{color:"var(--accent-primary)"}}),"Sent 3 days ago"]}),i.jsxs("span",{className:"pj-pop pj-tag-followup inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold",style:Se(1.1),children:[i.jsxs("span",{className:"relative flex h-1.5 w-1.5",children:[i.jsx("span",{className:"pj-ping absolute inset-0 rounded-full bg-current"}),i.jsx("span",{className:"relative h-1.5 w-1.5 rounded-full bg-current"})]}),"Follow-up needed"]})]})]}),Xp=()=>i.jsxs("div",{className:"flex w-full flex-col",children:[i.jsxs(Ro,{className:"w-[90%] self-start p-3.5",d:.1,children:[i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsx(pu,{icon:Oo}),i.jsx("span",{className:"text-[12px] font-bold",style:{color:"var(--text-primary)"},children:"Project discussion"})]}),i.jsxs("p",{className:"mt-2 text-[11px] leading-relaxed",style:{color:"var(--text-secondary)"},children:["Please send the ",i.jsx("span",{className:"pj-mark",children:"revised proposal"})," by"," ",i.jsx("span",{className:"pj-mark",children:"Friday"}),"."]})]}),i.jsxs("svg",{className:"pj-curve -my-1 ml-[22%] h-11 w-20",viewBox:"0 0 80 44",fill:"none","aria-hidden":"true",children:[i.jsx("path",{className:"pj-draw",style:Se(.75),pathLength:1,d:"M6 3 C 6 26, 40 34, 68 36",stroke:"var(--accent-soft)",strokeWidth:"1.5",strokeLinecap:"round"}),i.jsx("path",{className:"pj-pop",style:Se(1.15),d:"M62 30 L69 36 L61 41",stroke:"var(--accent-primary)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),i.jsx(Ro,{className:"w-[82%] self-end px-3 py-2.5",d:1.2,children:i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsx("span",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-full",style:{backgroundColor:"var(--accent-tint-strong)",color:"var(--accent-primary)"},children:i.jsx(cu,{className:"h-3.5 w-3.5"})}),i.jsxs("span",{className:"min-w-0 flex-1",children:[i.jsx("span",{className:"block truncate text-[11px] font-bold",style:{color:"var(--text-primary)"},children:"Task to review"}),i.jsxs("span",{className:"flex items-center gap-1 text-[10px]",style:{color:"var(--text-secondary)"},children:[i.jsx(Ua,{className:"h-3 w-3"}),"Due: Friday"]})]}),i.jsx(Cn,{className:"pj-pop h-4 w-4 shrink-0",style:{...Se(1.6),color:"var(--accent-primary)"}})]})})]}),Jp={right:{viewBox:"0 0 72 28",line:"M3 18 C 22 4, 46 4, 64 15",head:"M58 9 L65 15.5 L57 19"},down:{viewBox:"0 0 28 48",line:"M14 3 C 4 16, 24 28, 14 42",head:"M9 37 L14 43 L19 37"}},nu=({direction:p,d:x=0,absolute:u=!1})=>{const{viewBox:z,line:k,head:N}=Jp[p];return i.jsxs("svg",{className:p==="right"?"pj-connector-h":"pj-connector-v",style:u?{"--pj-base":"0s"}:void 0,viewBox:z,fill:"none","aria-hidden":"true",children:[i.jsx("path",{className:"pj-draw",style:Se(x),pathLength:1,d:k,stroke:"var(--accent-soft)",strokeWidth:"1.5",strokeLinecap:"round"}),i.jsx("path",{className:"pj-trail",style:Se(x+.9),pathLength:1,d:k,stroke:"var(--accent-primary)",strokeWidth:"2",strokeLinecap:"round"}),i.jsx("path",{className:"pj-pop",style:Se(x+.85),d:N,stroke:"var(--accent-primary)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})},ou=[{num:"01",title:"Important Emails Get Lost",desc:"Important messages get buried under newsletters, notifications, and everyday emails.",Visual:qp,popup:{icon:jn,tone:"pj-tag-important",title:"Important email buried",detail:"Q4 budget sign-off · 1 of 128 messages"}},{num:"02",title:"Replies Get Forgotten",desc:"You wait for responses, forget to follow up, and lose track of conversations that need attention.",Visual:Zp,popup:{icon:Ha,tone:"pj-tag-followup",title:"No reply for 3 days",detail:"Re: Project Update · John Developer"}},{num:"03",title:"Tasks Hide Inside Emails",desc:"Deadlines, requests, and commitments stay buried in email conversations instead of becoming actionable work.",Visual:Xp,popup:{icon:cu,tone:"pj-tag-accent",title:"Request hidden in a thread",detail:"Revised proposal · due Friday"}}],ef=({icon:p,tone:x,title:u,detail:z})=>i.jsx("div",{className:"pj-popup rounded-xl border px-3 py-2",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsx("span",{className:`${x} flex h-7 w-7 shrink-0 items-center justify-center rounded-lg`,children:i.jsx(p,{className:"h-3.5 w-3.5"})}),i.jsxs("span",{className:"min-w-0 text-left",children:[i.jsx("span",{className:"block truncate text-[11px] font-bold",style:{color:"var(--text-primary)"},children:u}),i.jsx("span",{className:"block truncate text-[10px]",style:{color:"var(--text-secondary)"},children:z})]})]})}),tf=[{icon:Mp,text:"Find Important Conversations Faster"},{icon:jp,text:"Keep Pending Conversations Visible"},{icon:Cn,text:"Turn Requests Into Trackable Work"}],rf=()=>{const[p,x]=V.useState(!1),u=V.useRef(null),[z,k]=V.useState(null),N=V.useRef("mouse");return V.useEffect(()=>{if(z===null)return;const S=L=>{var O,H;const U=(H=(O=L.target)==null?void 0:O.closest)==null?void 0:H.call(O,"[data-pj-stage]");(!U||Number(U.getAttribute("data-pj-stage"))!==z)&&k(null)},F=L=>{L.key==="Escape"&&k(null)};return document.addEventListener("pointerdown",S),document.addEventListener("keydown",F),()=>{document.removeEventListener("pointerdown",S),document.removeEventListener("keydown",F)}},[z]),V.useEffect(()=>{const S=u.current;if(!S)return;const F=Array.from(S.querySelectorAll("[data-pj-reveal]"));if(typeof IntersectionObserver>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){F.forEach(O=>O.classList.add("is-in"));return}const L=new IntersectionObserver((O,H)=>{O.forEach(R=>{R.isIntersecting&&(R.target.classList.add("is-in"),H.unobserve(R.target))})},{threshold:.2,rootMargin:"0px 0px -8% 0px"});F.forEach(O=>L.observe(O));const U=new IntersectionObserver(O=>{x(O.some(H=>H.isIntersecting))});return U.observe(S),()=>{L.disconnect(),U.disconnect()}},[]),i.jsxs("section",{id:"product",ref:u,className:`pj relative isolate overflow-hidden border-b py-14 lg:py-20 ${p?"is-playing":""}`,style:{borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{"aria-hidden":"true",className:"pj-bg pointer-events-none absolute inset-0 -z-10",children:[i.jsx("span",{className:"pj-shape pj-shape-tl"}),i.jsx("span",{className:"pj-shape pj-shape-br"}),i.jsx("span",{className:"pj-dots"})]}),i.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[i.jsxs("div",{className:"pj-zone mx-auto max-w-3xl text-center","data-pj-reveal":!0,children:[i.jsx("span",{className:"pj-in inline-block text-xs font-mono-code font-semibold uppercase tracking-widest",style:{color:"var(--accent-primary)"},children:"THE PROBLEM WITH EMAIL"}),i.jsxs("h2",{className:"font-display mt-3 text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]",style:{color:"var(--text-primary)"},children:[i.jsx("span",{className:"pj-mask",children:i.jsx("span",{className:"pj-line-in",style:Se(.12),children:"Your inbox creates work."})}),i.jsx("span",{className:"pj-mask",children:i.jsxs("span",{className:"pj-line-in",style:Se(.26),children:["InBoxta helps you ",i.jsx("span",{className:"pj-sheen",style:Se(.75),children:"stay on top"})," of it."]})})]}),i.jsx("p",{className:"pj-in mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed sm:text-base",style:{...Se(.5),color:"var(--text-secondary)"},children:"Important emails, pending replies, and hidden tasks shouldn't get lost in your inbox."})]}),i.jsx("ol",{className:"pj-list mt-10 lg:mt-14",children:ou.map((S,F)=>{const L=S.Visual,U=F===ou.length-1;return i.jsxs("li",{className:"pj-stage pj-zone","data-active":z===F?"":void 0,"data-pj-reveal":!0,"data-pj-stage":F,style:{"--pj-base":`${F*.15}s`},onPointerEnter:O=>{N.current=O.pointerType,O.pointerType!=="touch"&&k(F)},onPointerLeave:O=>{O.pointerType!=="touch"&&k(H=>H===F?null:H)},onPointerDown:O=>{N.current=O.pointerType},onClick:()=>{N.current==="touch"&&k(O=>O===F?null:F)},children:[i.jsxs("div",{className:"pj-text pj-in",children:[i.jsxs("span",{className:"font-mono-code text-[11px] font-semibold tracking-[0.18em]",style:{color:"var(--accent-primary)"},children:[i.jsx("span",{className:"sr-only",children:"Problem "}),S.num]}),i.jsx("h3",{className:"font-display mt-1.5 text-lg font-bold sm:text-xl",style:{color:"var(--text-primary)"},children:S.title}),i.jsx("p",{className:"mt-2 text-sm leading-relaxed",style:{color:"var(--text-secondary)"},children:S.desc})]}),i.jsxs("div",{className:"pj-visual","aria-hidden":"true",children:[i.jsx(Zt,{className:"pj-twinkle pj-twinkle-a h-3.5 w-3.5"}),i.jsx(Zt,{className:"pj-twinkle pj-twinkle-b h-2.5 w-2.5"}),i.jsx("div",{className:"pj-float w-full",children:i.jsxs("div",{className:"pj-lift",children:[i.jsx(ef,{...S.popup}),i.jsx(L,{})]})}),!U&&i.jsx(nu,{direction:"right",d:1.1+F*1.15,absolute:!0})]}),!U&&i.jsx("div",{className:"pj-vconnector","aria-hidden":"true",children:i.jsx(nu,{direction:"down",d:.9})})]},S.num)})}),i.jsxs("div",{className:"pj-zone mx-auto mt-12 max-w-4xl lg:mt-16","data-pj-reveal":!0,children:[i.jsxs("div",{className:"flex items-center gap-4","aria-hidden":"true",children:[i.jsx("span",{className:"pj-grow-l h-px flex-1",style:{backgroundImage:"linear-gradient(90deg, transparent, var(--accent-soft))"}}),i.jsx("span",{className:"pj-spin-in flex h-8 w-8 items-center justify-center rounded-full",style:{...Se(.3),backgroundColor:"var(--accent-tint)",color:"var(--accent-primary)"},children:i.jsx(Zt,{className:"h-4 w-4"})}),i.jsx("span",{className:"pj-grow-r h-px flex-1",style:{backgroundImage:"linear-gradient(90deg, var(--accent-soft), transparent)"}})]}),i.jsx("h3",{className:"pj-in font-display mt-5 text-balance text-center text-lg font-bold sm:text-xl",style:{...Se(.45),color:"var(--text-primary)"},children:"A more organized way to manage email work"}),i.jsx("ul",{className:"pj-benefits mt-6",children:tf.map(({icon:S,text:F},L)=>i.jsxs("li",{className:"pj-benefit pj-in",style:Se(.65+L*.14),children:[i.jsx("span",{className:"pj-pop flex h-10 w-10 shrink-0 items-center justify-center rounded-full",style:{...Se(.75+L*.14),backgroundColor:"var(--accent-tint-strong)",color:"var(--accent-primary)"},children:i.jsx(S,{className:"h-[18px] w-[18px]","aria-hidden":"true"})}),i.jsx("span",{className:"text-sm font-semibold leading-snug",style:{color:"var(--text-primary)"},children:F})]},F))}),i.jsx("p",{className:"pj-in mt-8 text-center text-xs",style:{...Se(1.1),color:"var(--text-secondary)"},children:"Interface previews are illustrative examples of the intended experience."})]})]})]})},nf={1:{light:"#F1DFB8",mid:"#D9BC85",deep:"#B8955E",glow:"#E7C98F"},2:{light:"#E3E9F3",mid:"#B9C6DA",deep:"#8E9FBA",glow:"#B8C7E6"},3:{light:"#DCE7D6",mid:"#AFC5A7",deep:"#839F7B",glow:"#A9C6A0"},4:{light:"#D4E5D9",mid:"#9DBFA8",deep:"#6F967D",glow:"#6DB38A"}},of=({stage:p})=>{const x=`hiw-iso-${p}`,u=nf[p],z="rotate(-7 120 111)";return i.jsxs("svg",{className:`hiw-flow-art hiw-flow-art--${p}`,viewBox:"0 0 240 220",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[i.jsxs("defs",{children:[i.jsxs("linearGradient",{id:`${x}-top`,x1:"60",y1:"124",x2:"170",y2:"192",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#FFFFFF"}),i.jsx("stop",{offset:".55",stopColor:"#FBF8F1"}),i.jsx("stop",{offset:"1",stopColor:"#EEE8DC"})]}),i.jsxs("linearGradient",{id:`${x}-inset`,x1:"80",y1:"132",x2:"150",y2:"184",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#F6F2EA"}),i.jsx("stop",{offset:"1",stopColor:"#FFFFFF"})]}),i.jsxs("linearGradient",{id:`${x}-side-a`,x1:"30",y1:"160",x2:"120",y2:"205",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:u.light}),i.jsx("stop",{offset:".6",stopColor:u.mid}),i.jsx("stop",{offset:"1",stopColor:u.deep})]}),i.jsxs("linearGradient",{id:`${x}-side-b`,x1:"120",y1:"200",x2:"210",y2:"160",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:u.deep}),i.jsx("stop",{offset:".45",stopColor:u.mid}),i.jsx("stop",{offset:"1",stopColor:u.light})]}),i.jsxs("linearGradient",{id:`${x}-orbit`,x1:"24",y1:"90",x2:"216",y2:"130",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"var(--hiw-orbit-a)"}),i.jsx("stop",{offset:".5",stopColor:"var(--hiw-orbit-b)"}),i.jsx("stop",{offset:"1",stopColor:"var(--hiw-orbit-a)"})]}),i.jsxs("radialGradient",{id:`${x}-bead`,cx:".35",cy:".3",r:".75",children:[i.jsx("stop",{stopColor:"#FFFBEF"}),i.jsx("stop",{offset:".45",stopColor:"#EBD3A2"}),i.jsx("stop",{offset:"1",stopColor:"#B38B52"})]}),i.jsx("clipPath",{id:`${x}-front`,children:i.jsx("rect",{x:"-20",y:"111",width:"280",height:"80",transform:z})}),i.jsxs("linearGradient",{id:`${x}-ivory`,x1:"80",y1:"52",x2:"150",y2:"132",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#FFFFFF"}),i.jsx("stop",{offset:".6",stopColor:"#FBF8F2"}),i.jsx("stop",{offset:"1",stopColor:"#ECE6DA"})]}),i.jsxs("linearGradient",{id:`${x}-silver`,x1:"90",y1:"64",x2:"140",y2:"100",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#EEF0F4"}),i.jsx("stop",{offset:"1",stopColor:"#BCC2CE"})]}),i.jsxs("linearGradient",{id:`${x}-silver-low`,x1:"90",y1:"90",x2:"150",y2:"122",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#F4F5F8"}),i.jsx("stop",{offset:"1",stopColor:"#D8DCE4"})]}),i.jsxs("linearGradient",{id:`${x}-champ`,x1:"0",y1:"0",x2:"1",y2:"1",children:[i.jsx("stop",{stopColor:"#FAEBC6"}),i.jsx("stop",{offset:".5",stopColor:"#DFBF83"}),i.jsx("stop",{offset:"1",stopColor:"#B68E56"})]}),i.jsxs("linearGradient",{id:`${x}-lav`,x1:"124",y1:"82",x2:"166",y2:"122",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#F3EEFC"}),i.jsx("stop",{offset:".55",stopColor:"#D9CCF4"}),i.jsx("stop",{offset:"1",stopColor:"#B7A2E4"})]}),i.jsxs("linearGradient",{id:`${x}-violet`,x1:"134",y1:"92",x2:"156",y2:"112",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#8B6AD6"}),i.jsx("stop",{offset:"1",stopColor:"#5B3FA6"})]}),i.jsxs("linearGradient",{id:`${x}-sage`,x1:"0",y1:"0",x2:"1",y2:"1",children:[i.jsx("stop",{stopColor:"#B9D1B1"}),i.jsx("stop",{offset:"1",stopColor:"#6F946A"})]}),i.jsxs("linearGradient",{id:`${x}-emerald`,x1:"100",y1:"58",x2:"142",y2:"150",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#4FA578"}),i.jsx("stop",{offset:".55",stopColor:"#2C7A53"}),i.jsx("stop",{offset:"1",stopColor:"#175538"})]}),i.jsxs("linearGradient",{id:`${x}-shield`,x1:"78",y1:"44",x2:"164",y2:"160",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#FBEFCF"}),i.jsx("stop",{offset:".45",stopColor:"#E2C387"}),i.jsx("stop",{offset:"1",stopColor:"#B08750"})]}),i.jsxs("linearGradient",{id:`${x}-gloss`,x1:"0",y1:"0",x2:"0",y2:"1",children:[i.jsx("stop",{stopColor:"#FFFFFF",stopOpacity:".75"}),i.jsx("stop",{offset:"1",stopColor:"#FFFFFF",stopOpacity:"0"})]}),i.jsxs("radialGradient",{id:`${x}-glow`,cx:".5",cy:".5",r:".5",children:[i.jsx("stop",{stopColor:u.glow,stopOpacity:".55"}),i.jsx("stop",{offset:"1",stopColor:u.glow,stopOpacity:"0"})]}),i.jsxs("filter",{id:`${x}-shadow`,x:"20",y:"20",width:"200",height:"190",colorInterpolationFilters:"sRGB",filterUnits:"userSpaceOnUse",children:[i.jsx("feDropShadow",{dx:"0",dy:"7",stdDeviation:"6",floodColor:"var(--hiw-shadow)",floodOpacity:".24"}),i.jsx("feDropShadow",{dx:"0",dy:"1.5",stdDeviation:"1.2",floodColor:"var(--hiw-shadow)",floodOpacity:".16"})]}),i.jsx("filter",{id:`${x}-soft`,x:"0",y:"100",width:"240",height:"120",colorInterpolationFilters:"sRGB",filterUnits:"userSpaceOnUse",children:i.jsx("feGaussianBlur",{stdDeviation:"7"})}),i.jsx("filter",{id:`${x}-ao`,x:"40",y:"120",width:"160",height:"60",colorInterpolationFilters:"sRGB",filterUnits:"userSpaceOnUse",children:i.jsx("feGaussianBlur",{stdDeviation:"5"})})]}),i.jsx("ellipse",{cx:"120",cy:"190",rx:"86",ry:"15",fill:"var(--hiw-shadow)",opacity:".2",filter:`url(#${x}-soft)`}),i.jsx("ellipse",{cx:"120",cy:"188",rx:"74",ry:"11",fill:u.glow,opacity:".16",filter:`url(#${x}-soft)`}),i.jsx("path",{d:"m30 157 90 35v13l-90-35z",fill:`url(#${x}-side-a)`}),i.jsx("path",{d:"m120 192 90-35v13l-90 35z",fill:`url(#${x}-side-b)`}),i.jsx("path",{d:"m30 157 90 35 90-35",stroke:"#FFFFFF",strokeOpacity:".85",strokeWidth:"1.1"}),i.jsx("path",{d:"m30 170 90 35 90-35",stroke:u.deep,strokeOpacity:".5",strokeWidth:".8"}),i.jsx("path",{d:"m30 157 90-35 90 35-90 35z",fill:`url(#${x}-top)`,stroke:u.mid,strokeOpacity:".7",strokeWidth:".9"}),i.jsx("path",{d:"m46 157 74-28.8 74 28.8-74 28.8z",fill:`url(#${x}-inset)`,stroke:"#FFFFFF",strokeWidth:"1"}),i.jsx("path",{d:"m46 157 74-28.8 74 28.8",stroke:u.mid,strokeOpacity:".32",strokeWidth:".7"}),i.jsx("path",{d:"m32 157 88-34",stroke:"#FFFFFF",strokeWidth:"1.2",strokeLinecap:"round"}),i.jsx("ellipse",{cx:"120",cy:"153",rx:"40",ry:"9",fill:"var(--hiw-shadow)",opacity:".2",filter:`url(#${x}-ao)`}),p===4&&i.jsx("ellipse",{cx:"120",cy:"150",rx:"56",ry:"16",fill:`url(#${x}-glow)`}),i.jsx("ellipse",{cx:"120",cy:"111",rx:"96",ry:"35",stroke:`url(#${x}-orbit)`,strokeOpacity:"var(--hiw-orbit-back)",strokeWidth:"1.15",transform:z}),p===1&&i.jsxs("g",{className:"hiw-flow-object",filter:`url(#${x}-shadow)`,children:[i.jsx("path",{d:"M86 70c0-5 4-9 9-9h62c5 0 9 4 9 9v48c0 5-4 9-9 9H95c-5 0-9-4-9-9V70Z",fill:"#C9CED8"}),i.jsx("path",{d:"M80 66c0-5 4-9 9-9h62c5 0 9 4 9 9v48c0 5-4 9-9 9H89c-5 0-9-4-9-9V66Z",fill:`url(#${x}-ivory)`,stroke:"#E3DCCB",strokeWidth:".8"}),i.jsx("path",{d:"M81.5 119.5 113 93.5c4-3.3 10-3.3 14 0l31.5 26",fill:`url(#${x}-silver-low)`,stroke:"#CDD2DC",strokeWidth:".8",strokeLinejoin:"round"}),i.jsx("path",{d:"M82 62.5 115.2 91c2.8 2.4 6.8 2.4 9.6 0L158 62.5c-1.4-3.4-4.6-5.5-8.4-5.5H90.4c-3.8 0-7 2.1-8.4 5.5Z",fill:`url(#${x}-silver)`}),i.jsx("path",{d:"M82 62.5 115.2 91c2.8 2.4 6.8 2.4 9.6 0L158 62.5",stroke:"#C9A467",strokeWidth:"1.6",strokeLinejoin:"round",strokeLinecap:"round"}),i.jsx("path",{d:"M88 59.5h62",stroke:"#FFFFFF",strokeOpacity:".9",strokeWidth:"1.2",strokeLinecap:"round"}),i.jsx("circle",{cx:"157",cy:"58",r:"12.5",fill:"#B68E56",opacity:".35",transform:"translate(1.5 2)"}),i.jsx("circle",{cx:"157",cy:"58",r:"12",fill:`url(#${x}-champ)`,stroke:"#FFFFFF",strokeWidth:"2"}),i.jsx("path",{d:"M151.5 58h11m-5.5-5.5v11",stroke:"#FFFFFF",strokeWidth:"2.6",strokeLinecap:"round"}),i.jsx("ellipse",{cx:"153",cy:"52.5",rx:"4.5",ry:"2.2",fill:"#FFFFFF",opacity:".55"})]}),p===2&&i.jsxs("g",{className:"hiw-flow-object",filter:`url(#${x}-shadow)`,children:[i.jsxs("g",{transform:"rotate(-7 98 92)",children:[i.jsx("rect",{x:"72",y:"60",width:"52",height:"64",rx:"6",fill:"#C7CEDB",transform:"translate(3 3)"}),i.jsx("rect",{x:"72",y:"60",width:"52",height:"64",rx:"6",fill:`url(#${x}-silver-low)`,stroke:"#D3D9E3",strokeWidth:".8"})]}),i.jsx("rect",{x:"88",y:"54",width:"56",height:"70",rx:"6.5",fill:"#CBD2DE",transform:"translate(3.5 3.5)"}),i.jsx("rect",{x:"88",y:"54",width:"56",height:"70",rx:"6.5",fill:`url(#${x}-ivory)`,stroke:"#DCE1EA",strokeWidth:".8"}),i.jsx("path",{d:"M97 66h30m-30 9h38m-38 9h26m-26 9h33m-33 9h20",stroke:"#C6D3E8",strokeWidth:"3",strokeLinecap:"round"}),i.jsx("path",{d:"M97 66h18",stroke:"#A9BCDD",strokeWidth:"3",strokeLinecap:"round"}),i.jsx("path",{d:"M91 56.5h50",stroke:"#FFFFFF",strokeWidth:"1.2",strokeLinecap:"round"}),i.jsx("rect",{x:"125",y:"86",width:"42",height:"38",rx:"10",fill:"#A28CD6",transform:"translate(2.5 3.5)"}),i.jsx("rect",{x:"125",y:"86",width:"42",height:"38",rx:"10",fill:`url(#${x}-lav)`,stroke:"#B7A3E5",strokeWidth:"1"}),i.jsx("rect",{x:"127",y:"88",width:"38",height:"14",rx:"7",fill:`url(#${x}-gloss)`,opacity:".7"}),i.jsx("text",{x:"146",y:"111.5",textAnchor:"middle",fontFamily:"'Plus Jakarta Sans', Inter, sans-serif",fontSize:"17",fontWeight:"800",letterSpacing:"-.5",fill:`url(#${x}-violet)`,children:"AI"}),i.jsx("path",{d:"m168 58 2.2 6.3 6.3 2.2-6.3 2.2-2.2 6.3-2.2-6.3-6.3-2.2 6.3-2.2 2.2-6.3Z",fill:"#C9D7EE",stroke:"#FFFFFF",strokeWidth:".8"}),i.jsx("path",{d:"m178 78 1.3 3.7 3.7 1.3-3.7 1.3-1.3 3.7-1.3-3.7-3.7-1.3 3.7-1.3 1.3-3.7Z",fill:"#B7C3D6"}),i.jsx("path",{d:"m172 104 1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1 1.1-3Z",fill:"#C8B9EC"})]}),p===3&&i.jsxs("g",{className:"hiw-flow-object",filter:`url(#${x}-shadow)`,children:[i.jsx("rect",{x:"76",y:"54",width:"64",height:"72",rx:"8",fill:"#D8D2C4",transform:"translate(4 4)"}),i.jsx("rect",{x:"76",y:"54",width:"64",height:"72",rx:"8",fill:`url(#${x}-ivory)`,stroke:"#E2DBCB",strokeWidth:".8"}),i.jsx("path",{d:"M80 56.5h56",stroke:"#FFFFFF",strokeWidth:"1.2",strokeLinecap:"round"}),[66,85,104].map(k=>i.jsxs("g",{children:[i.jsx("rect",{x:"85",y:k,width:"13",height:"13",rx:"3.4",fill:"#5F8459",opacity:".35",transform:"translate(.8 1.2)"}),i.jsx("rect",{x:"85",y:k,width:"13",height:"13",rx:"3.4",fill:`url(#${x}-sage)`}),i.jsx("path",{d:`m88.3 ${k+6.8} 2.4 2.4 4.6-5`,stroke:"#FFFFFF",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"}),i.jsx("path",{d:`M104 ${k+4.5}h26m-26 5.5h17`,stroke:"#D3D5D9",strokeWidth:"2.6",strokeLinecap:"round"})]},k)),i.jsx("rect",{x:"124",y:"82",width:"44",height:"42",rx:"8",fill:"#B89660",opacity:".45",transform:"translate(3 3.5)"}),i.jsx("rect",{x:"124",y:"82",width:"44",height:"42",rx:"8",fill:`url(#${x}-ivory)`,stroke:"#E0D4BC",strokeWidth:".8"}),i.jsx("path",{d:"M124 90c0-4.4 3.6-8 8-8h28c4.4 0 8 3.6 8 8v6h-44v-6Z",fill:`url(#${x}-champ)`}),i.jsx("path",{d:"M128 84.5h36",stroke:"#FFFFFF",strokeOpacity:".7",strokeWidth:"1.1",strokeLinecap:"round"}),i.jsx("rect",{x:"133",y:"77",width:"4.4",height:"10",rx:"2.2",fill:"#B08750"}),i.jsx("rect",{x:"154.6",y:"77",width:"4.4",height:"10",rx:"2.2",fill:"#B08750"}),[[134,103],[146,103],[158,103],[134,114],[146,114]].map(([k,N])=>i.jsx("rect",{x:k-3,y:N-3,width:"6",height:"6",rx:"1.6",fill:"#D7CDBB"},`${k}-${N}`)),i.jsx("rect",{x:"155",y:"111",width:"6",height:"6",rx:"1.6",fill:"#D2AC6A"})]}),p===4&&i.jsxs("g",{className:"hiw-flow-object",filter:`url(#${x}-shadow)`,children:[i.jsx("ellipse",{cx:"120",cy:"100",rx:"44",ry:"48",fill:`url(#${x}-glow)`,opacity:".7"}),i.jsx("path",{d:"m120 42 45 16.5v34.5c0 30-18 50.5-45 68-27-17.5-45-38-45-68V58.5L120 42Z",fill:"#9E7845",transform:"translate(2.5 3)"}),i.jsx("path",{d:"m120 42 45 16.5v34.5c0 30-18 50.5-45 68-27-17.5-45-38-45-68V58.5L120 42Z",fill:`url(#${x}-shield)`,stroke:"#F6E6C2",strokeWidth:"1"}),i.jsx("path",{d:"m120 53.5 34.5 12.6v27.5c0 23.4-13.6 39.6-34.5 53.6-20.9-14-34.5-30.2-34.5-53.6V66.1L120 53.5Z",fill:`url(#${x}-emerald)`,stroke:"#1D5E3E",strokeOpacity:".55",strokeWidth:"1"}),i.jsx("path",{d:"m120 53.5 34.5 12.6v14c-11-6-24-8.5-34.5-8.5S96.5 74 85.5 80.1v-14L120 53.5Z",fill:"#FFFFFF",opacity:".14"}),i.jsx("path",{d:"m104 98.5 11 11 22-25",stroke:"#123F29",strokeOpacity:".45",strokeWidth:"8",strokeLinecap:"round",strokeLinejoin:"round",transform:"translate(0 2)"}),i.jsx("path",{d:"m104 98.5 11 11 22-25",stroke:"#FBF7EC",strokeWidth:"7.2",strokeLinecap:"round",strokeLinejoin:"round"}),i.jsx("path",{d:"m167 44 3-6m3.5 12 6-3m-4 11.5 6.5.5",stroke:"#5FA47D",strokeWidth:"2.6",strokeLinecap:"round"})]}),i.jsx("ellipse",{cx:"120",cy:"111",rx:"96",ry:"35",stroke:`url(#${x}-orbit)`,strokeOpacity:"var(--hiw-orbit-front)",strokeWidth:"1.3",transform:z,clipPath:`url(#${x}-front)`}),i.jsx("circle",{cx:"24",cy:"100",r:"4.4",fill:`url(#${x}-bead)`}),i.jsx("circle",{cx:"22.8",cy:"98.6",r:"1.2",fill:"#FFFFFF",opacity:".85"}),i.jsx("circle",{cx:"216",cy:"122",r:"4.4",fill:`url(#${x}-bead)`}),i.jsx("circle",{cx:"214.8",cy:"120.6",r:"1.2",fill:"#FFFFFF",opacity:".85"})]})},af=()=>{const p=[{num:"01",title:"Connect Your Inbox",desc:"Bring your email conversations into one organized workspace."},{num:"02",title:"AI Understands Your Emails",desc:"Identify important requests, deadlines, and commitments."},{num:"03",title:"Review Suggested Actions",desc:"Check suggested tasks, deadlines, and reply drafts."},{num:"04",title:"Stay in Control",desc:"Approve suggested actions before anything proceeds."}],[x,u]=V.useState(!1),z=V.useRef(null);return V.useEffect(()=>{if(typeof IntersectionObserver>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){u(!0);return}const k=z.current;if(!k)return;const N=new IntersectionObserver(S=>{S.some(F=>F.isIntersecting)&&(u(!0),N.disconnect())},{threshold:.08,rootMargin:"0px 0px -10% 0px"});return N.observe(k),()=>N.disconnect()},[]),i.jsxs("section",{id:"how-it-works",ref:z,className:`hiw-isometric-section border-t border-b py-12 lg:py-16 ${x?"is-revealed":""}`,style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsx("style",{children:`
        .hiw-isometric-section { --hiw-orbit-a: #D8BF8E; --hiw-orbit-b: #A98450; --hiw-orbit-back: .55; --hiw-orbit-front: .9; --hiw-connector: #B38D57; --hiw-platform-face: #FFFDF7; --hiw-platform-side: #D8BD7D; --hiw-platform-deep: #B18A3B; --hiw-paper-shade: #F4EEDF; --hiw-shadow: rgba(65, 47, 15, .3); position: relative; overflow: hidden; background-image: radial-gradient(ellipse at 50% 42%, rgba(255,255,255,.92) 0%, rgba(255,252,244,.76) 50%, transparent 78%), radial-gradient(ellipse at 3% 3%, rgba(255,222,159,.36), transparent 33%), radial-gradient(ellipse at 98% 92%, rgba(255,222,159,.32), transparent 34%); }
        [data-theme='dark'] .hiw-isometric-section { --hiw-orbit-a: #EAD3A0; --hiw-orbit-b: #C9A466; --hiw-orbit-back: .6; --hiw-orbit-front: .95; --hiw-connector: #D4B37A; --hiw-platform-face: #FFFDF7; --hiw-platform-side: #D8BD7D; --hiw-platform-deep: #B18A3B; --hiw-paper-shade: #F4EEDF; --hiw-shadow: rgba(0, 0, 0, .36); background-color: #1C1C1B; background-image: radial-gradient(ellipse 52% 38% at 50% 42%, rgba(194, 145, 54, .075), transparent 76%), radial-gradient(ellipse 28% 25% at 2% 4%, rgba(194, 145, 54, .045), transparent 78%); }
        [data-theme='dark'] .hiw-isometric-section::before, [data-theme='dark'] .hiw-isometric-section::after { background: none; }
        [data-theme='dark'] .hiw-isometric-section .hiw-isometric-title, [data-theme='dark'] .hiw-isometric-section .hiw-flow-title { color: #F7F5EE; }
        [data-theme='dark'] .hiw-isometric-section .hiw-isometric-intro, [data-theme='dark'] .hiw-isometric-section .hiw-flow-desc { color: #CFC9B8; }
        .hiw-isometric-section::before, .hiw-isometric-section::after { content: ''; position: absolute; z-index: 0; pointer-events: none; }
        .hiw-isometric-section::before { inset: -14% -8% auto; height: 39%; border-radius: 0 0 50% 44%; background: linear-gradient(160deg, rgba(255,255,255,.62), rgba(255,238,203,.2)); transform: rotate(-4deg); }
        .hiw-isometric-section::after { inset: auto -7% -26%; height: 37%; border-radius: 48% 52% 0 0; background: linear-gradient(2deg, rgba(255,225,170,.33), rgba(255,255,255,0)); transform: rotate(-2deg); }
        .hiw-isometric-section > .mx-auto { position: relative; z-index: 1; }
        .hiw-isometric-header { max-width: 1440px; margin: 0 auto; text-align: center; }
        .hiw-isometric-kicker { display: inline-flex; align-items: center; justify-content: center; gap: 12px; min-height: 48px; padding: 0 24px; border: 1px solid transparent; border-radius: 999px; color: var(--text-primary); background: transparent; /* typography = THE PROBLEM WITH EMAIL label */ font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; font-weight: 600; line-height: 1rem; letter-spacing: 0.1em; text-transform: uppercase; }
        .hiw-isometric-kicker::before { content: '✦'; color: var(--accent-primary); font-size: 25px; }
        .hiw-isometric-title { margin: 22px 0 0; color: var(--text-primary); white-space: nowrap; }
        .hiw-isometric-title .hl-mark { padding: 0 .12em .04em; border-radius: .16em; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
        .hiw-isometric-intro { margin: 15px auto 0; color: var(--text-secondary); font-size: 14px; line-height: 1.625; }
        .hiw-flow-canvas { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(8px, 1.6vw, 22px); margin: 20px auto 0; max-width: 1480px; isolation: isolate; }
        .hiw-flow-connectors { position: absolute; z-index: 0; inset: 0 auto auto 0; width: 100%; height: 328px; overflow: visible; pointer-events: none; opacity: 0; transition: opacity .3s ease; }
        .is-revealed .hiw-flow-connectors { opacity: 1; }
        .hiw-flow-connectors--tablet, .hiw-flow-connectors--mobile { display: none; }
        .hiw-flow-connector { fill: none; stroke: var(--hiw-connector); stroke-width: 2.2; stroke-linecap: round; stroke-dasharray: 1 0; stroke-dashoffset: 36; opacity: .82; filter: drop-shadow(0 1px 3px rgba(179,141,87,.3)); }
        .hiw-flow-arrow { fill: var(--hiw-connector); opacity: 0; }
        .is-revealed .hiw-flow-connector { animation: hiw-isometric-connect .75s ease var(--connector-delay) both; }
        .is-revealed .hiw-flow-arrow { animation: hiw-isometric-arrow .25s ease var(--connector-delay) both; }
        .hiw-flow-stage { position: relative; z-index: 1; display: flex; min-width: 0; flex-direction: column; align-items: center; text-align: center; opacity: 0; translate: 0 10px; }
        .is-revealed .hiw-flow-stage { animation: hiw-isometric-stage .55s cubic-bezier(.2,.75,.25,1) var(--stage-delay) both; }
        .hiw-flow-copy { width: 100%; text-align: center; }
        .hiw-flow-art-wrap { display: grid; width: min(100%, 340px); height: 328px; place-items: center; }
        .hiw-flow-art { width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 8px 12px color-mix(in srgb, var(--text-primary) 8%, transparent)); transition: filter .25s ease, translate .25s ease; }
        [data-theme='dark'] .hiw-isometric-section .hiw-flow-art { filter: drop-shadow(0 10px 16px rgba(0,0,0,.45)) drop-shadow(0 0 10px rgba(255, 240, 210, .06)); }
        .hiw-flow-object { transform-box: fill-box; transform-origin: center; animation: hiw-isometric-float 6s ease-in-out infinite; animation-delay: var(--float-delay, 0s); }
        .hiw-flow-stage:hover .hiw-flow-art { translate: 0 -3px; filter: drop-shadow(0 12px 14px color-mix(in srgb, var(--accent-primary) 18%, transparent)); }
        .hiw-flow-meta { display: flex; align-items: center; justify-content: center; gap: 9px; margin-top: 1px; }
        .hiw-flow-num { display: grid; width: 28px; height: 28px; place-items: center; border-radius: 50%; color: #151515; background: linear-gradient(145deg, #FFE9A4, #FFD66A); font: 600 12px/1 Inter, sans-serif; letter-spacing: -.02em; box-shadow: 0 2px 9px rgba(231,168,41,.16); }
        .hiw-flow-title { max-width: 340px; margin: 11px 0 0; color: var(--text-primary); font-size: 18px; font-weight: 700; line-height: 1.3; letter-spacing: -.02em; }
        .hiw-flow-desc { max-width: 320px; margin: 11px auto 0; color: var(--text-secondary); font-size: 14px; line-height: 1.625; }
        .hiw-flow-copy::after { content: ''; display: block; width: 92px; height: 4px; margin: 15px auto 0; border-radius: 999px; background: var(--accent-fill); opacity: .86; }
        @keyframes hiw-isometric-stage { from { opacity: 0; translate: 0 10px; } to { opacity: 1; translate: 0 0; } }
        @keyframes hiw-isometric-connect { from { stroke-dashoffset: 36; opacity: 0; } to { stroke-dashoffset: 0; opacity: .78; } }
        @keyframes hiw-isometric-arrow { from { opacity: 0; scale: .7; } to { opacity: .9; scale: 1; } }
        @keyframes hiw-isometric-float { 0%,100% { translate: 0 0; } 50% { translate: 0 -2px; } }
        @media (min-width: 768px) and (max-width: 1023px) {
          .hiw-isometric-title { white-space: normal; }
          .hiw-flow-canvas { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 24px; max-width: 820px; margin-top: 22px; }
          .hiw-flow-connectors--desktop { display: none; }
          .hiw-flow-connectors--tablet { display: block; height: 100%; }
          .hiw-flow-stage { min-height: 330px; }
          .hiw-flow-stage:nth-of-type(3) { grid-column: 2; grid-row: 2; }
          .hiw-flow-stage:nth-of-type(4) { grid-column: 1; grid-row: 2; }
          .hiw-flow-art-wrap { height: 270px; width: min(100%, 290px); }
          .hiw-flow-title, .hiw-flow-desc { max-width: 290px; }
        }
        @media (min-width: 640px) {
          .hiw-isometric-intro { font-size: 16px; }
          .hiw-flow-title { font-size: 20px; }
        }
        @media (min-width: 1024px) {
          .hiw-isometric-title { line-height: 1.15; }
        }
        @media (max-width: 767px) {
          .hiw-isometric-section { padding-top: 36px; padding-bottom: 38px; }
          .hiw-isometric-kicker { min-height: 38px; padding: 0 18px; }
          .hiw-isometric-kicker::before { font-size: 19px; }
          .hiw-isometric-title { margin-top: 15px; white-space: normal; }
          .hiw-isometric-intro { font-size: 14px; }
          .hiw-flow-canvas { display: flex; flex-direction: column; gap: 0; margin-top: 14px; padding: 0; }
          .hiw-flow-connectors--desktop, .hiw-flow-connectors--tablet { display: none; }
          .hiw-flow-connectors--mobile { display: block; left: 0; width: 142px; height: 100%; }
          .hiw-flow-stage { display: grid; grid-template-columns: 142px minmax(0, 1fr); min-height: 180px; align-items: center; gap: 12px; text-align: left; }
          .hiw-flow-art-wrap { width: 142px; height: 160px; }
          .hiw-flow-copy { min-width: 0; text-align: left; }
          .hiw-flow-meta { justify-content: flex-start; margin-top: 0; }
          .hiw-flow-num { width: 26px; height: 26px; font-size: 11px; }
          .hiw-flow-title { max-width: none; margin-top: 7px; font-size: 15px; }
          .hiw-flow-desc { max-width: none; margin: 6px 0 0; font-size: 12px; line-height: 1.55; }
          .hiw-flow-copy::after { width: 55px; height: 3px; margin: 9px 0 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hiw-isometric-section *, .hiw-isometric-section *::before, .hiw-isometric-section *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
          .hiw-isometric-section .hiw-flow-stage, .hiw-isometric-section .hiw-flow-connectors { opacity: 1 !important; translate: none !important; }
          .hiw-isometric-section .hiw-flow-connector { stroke-dashoffset: 0 !important; }
          .hiw-isometric-section .hiw-flow-arrow { opacity: .9 !important; }
        }
      `}),i.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[i.jsxs("header",{className:"hiw-isometric-header",children:[i.jsx("span",{className:"hiw-isometric-kicker",children:"How It Works"}),i.jsxs("h2",{className:"font-display hiw-isometric-title text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]",children:["From inbox to ",i.jsx("span",{className:"hl-mark",children:"organized"})," work – in just a few steps."]}),i.jsx("p",{className:"hiw-isometric-intro",children:"Let InBoxta turn email chaos into focused productivity."})]}),i.jsxs("div",{className:`hiw-flow-canvas ${x?"is-revealed":""}`,children:[i.jsxs("svg",{className:"hiw-flow-connectors hiw-flow-connectors--desktop",viewBox:"0 0 1480 328",preserveAspectRatio:"none","aria-hidden":"true",children:[i.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"420ms"},d:"M300 166 C330 127 395 127 425 166"}),i.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"980ms"},d:"m417 160 10 6-10 6z"}),i.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"650ms"},d:"M670 166 C700 127 765 127 795 166"}),i.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"1210ms"},d:"m787 160 10 6-10 6z"}),i.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"880ms"},d:"M1040 166 C1070 127 1135 127 1165 166"}),i.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"1440ms"},d:"m1157 160 10 6-10 6z"})]}),i.jsxs("svg",{className:"hiw-flow-connectors hiw-flow-connectors--tablet",viewBox:"0 0 1000 560",preserveAspectRatio:"none","aria-hidden":"true",children:[i.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"420ms"},d:"M340 143 C430 112 570 112 660 143"}),i.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"980ms"},d:"m652 137 10 6-10 6z"}),i.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"680ms"},d:"M750 205 C800 255 800 325 750 375"}),i.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"1240ms"},d:"m744 367 6 10 6-10z"}),i.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"920ms"},d:"M660 417 C570 448 430 448 340 417"}),i.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"1480ms"},d:"m348 411-10 6 10 6z"})]}),i.jsxs("svg",{className:"hiw-flow-connectors hiw-flow-connectors--mobile",viewBox:"0 0 142 704",preserveAspectRatio:"none","aria-hidden":"true",children:[i.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"350ms"},d:"M71 126 C92 158 50 270 71 302 C92 334 50 446 71 478 C92 510 50 622 71 654"}),[126,302,478,654].map((k,N)=>i.jsx("circle",{cx:"71",cy:k,r:"3.5",fill:"var(--accent-fill)",style:{opacity:x?1:0,transition:`opacity .3s ease ${N*180}ms`}},k)),i.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"760ms"},d:"m65 646 6 10 6-10z"})]}),p.map((k,N)=>i.jsxs("article",{className:"hiw-flow-stage",style:{"--stage-delay":`${N*140}ms`,"--float-delay":`${-N*1.1}s`},children:[i.jsx("div",{className:"hiw-flow-art-wrap",children:i.jsx(of,{stage:N+1})}),i.jsxs("div",{className:"hiw-flow-copy",children:[i.jsx("div",{className:"hiw-flow-meta",children:i.jsx("span",{className:"hiw-flow-num",children:k.num})}),i.jsx("h3",{className:"font-display hiw-flow-title",children:k.title}),i.jsx("p",{className:"hiw-flow-desc",children:k.desc})]})]},k.num))]})]})]})},lf=()=>{const[p,x]=V.useState("overview"),[u,z]=V.useState("ALL"),[k,N]=V.useState("w-1"),[S,F]=V.useState([]),[L,U]=V.useState([]),[O,H]=V.useState("What commitments did I make to Elena Chen this week?"),[R,G]=V.useState("You made 2 commitments to Elena Chen (VP Finance): (1) Confirm Q4 ARR retention figures by Thursday 4:00 PM, and (2) Loop in Legal prior to locking the board deck."),te=[{id:"w-1",category:"critical",title:"Confirm final Q4 ARR retention metrics & loop in Legal",sender:"Elena Chen",senderRole:"VP Finance",subject:"Q4 Board Deck & Security Review Sign-off",project:"Q4 Board Prep",dueLabel:"Due Today, 4:00 PM",urgency:"Critical",bucket:"Due Today",hasDraft:!0,blocker:"Waiting on Legal review sign-off before final lock",questionsDetected:["Confirmed Q4 net ARR retention metric (118.4%)","Confirmed Legal team CC’d for board packet sign-off"],aiDraft:`Hi Elena,

Confirmed — our final Q4 net ARR retention stands at 118.4%, verified against the finance ledger. I have also looped in Legal on this thread so they can complete their sign-off ahead of Thursday’s 4:00 PM board packet lock.

Best,
Alex`},{id:"w-2",category:"overdue",title:"Complete Section 4 of Enterprise Security Questionnaire",sender:"Priya Nair",senderRole:"Enterprise Solutions",subject:"Fwd: Acme Corp Security Review — Urgent",project:"Acme Corp Deal",dueLabel:"Overdue by 3h",urgency:"Overdue",bucket:"Overdue",hasDraft:!0,blocker:"Blocks Acme Corp procurement approval",questionsDetected:["Clarified OAuth token encryption & tenant isolation","Confirmed human-in-the-loop sending guarantee"],aiDraft:`Hi Priya,

I’ve completed Section 4 of the Acme Corp security questionnaire. Each connected mailbox remains strictly isolated to its owner, credentials are encrypted at rest and in transit, and no outbound messages are ever triggered without explicit user approval.

Best,
Alex`},{id:"w-3",category:"followup",title:"Follow up with Marcus Vance on vendor MSA redlines",sender:"Marcus Vance",senderRole:"Procurement Counsel",subject:"Re: Annual Infrastructure MSA Redlines",project:"Vendor Operations",dueLabel:"Follow-up Due Today",urgency:"High",bucket:"Follow-ups",hasDraft:!0,blocker:"No reply received in 48 hours after your last email",questionsDetected:["Referenced Section 7.2 liability cap update sent Tuesday","Requested confirmation before Friday billing cycle"],aiDraft:`Hi Marcus,

Following up on the updated Section 7.2 redlines sent on Tuesday. Could you confirm if the revised language works on your end so we can finalize prior to Friday’s billing cycle?

Best,
Alex`},{id:"w-4",category:"waiting",title:"Awaiting staging environment sign-off from David Kim",sender:"David Kim",senderRole:"Product Lead",subject:"Client Staging Link & QA Checklist",project:"Client Launch",dueLabel:"Waiting • Due Tomorrow",urgency:"Medium",bucket:"Waiting",hasDraft:!1,blocker:"External response pending from David Kim",questionsDetected:["Commitment tracked: Staging link delivered Oct 18"],aiDraft:""}],ne=[{decision:"Adopted human-only send approval policy across all Workspace roles",source:'Thread: "Security Architecture Sign-off" • Yesterday',project:"Governance"},{decision:"Locked Thursday 4:00 PM cutoff for Q4 Board Deck metrics",source:'Thread: "Q4 Board Deck & Security Review" • Today',project:"Q4 Board Prep"}],re=[{time:"11:30 AM",label:"Acme Security Sec. 4",status:"Overdue"},{time:"04:00 PM",label:"Q4 ARR Board Metrics",status:"Due Today"},{time:"05:30 PM",label:"Marcus MSA Follow-up",status:"Follow-up"},{time:"Tomorrow",label:"Client Staging Sign-off",status:"Scheduled"}],ve=V.useMemo(()=>{const C=te.filter(se=>!L.includes(se.id)),q=C.filter(se=>se.urgency==="Overdue").length,fe=C.filter(se=>se.bucket==="Due Today"||se.urgency==="Critical").length,st=C.filter(se=>se.hasDraft&&!S.includes(se.id)).length,tt=C.filter(se=>se.bucket==="Waiting"||se.bucket==="Follow-ups").length;return{pendingActions:10+C.length,overdue:1+q,dueToday:4+fe,draftsReady:1+st,waitingResponse:5+tt}},[L,S]),_e=V.useMemo(()=>te.filter(C=>!(p==="critical"&&C.urgency!=="Critical"&&C.urgency!=="Overdue"||p==="overdue"&&C.urgency!=="Overdue"&&C.bucket!=="Due Today"||p==="drafts"&&!C.hasDraft||p==="followups"&&C.bucket!=="Follow-ups"&&C.bucket!=="Waiting"||u!=="ALL"&&C.urgency.toUpperCase()!==u)),[p,u]),le=te.find(C=>C.id===k)||_e[0]||te[0],Fe=C=>{U(q=>q.includes(C)?q.filter(fe=>fe!==C):[...q,C])},Ke=C=>{S.includes(C)||F(q=>[...q,C])},Ae=C=>{if(C.preventDefault(),!O.trim())return;const q=O.toLowerCase();q.includes("overdue")||q.includes("blocker")?G('You have 1 urgent overdue action: "Complete Section 4 of Enterprise Security Questionnaire" for Priya Nair, which is currently blocking Acme Corp procurement.'):q.includes("marcus")||q.includes("follow")?G("Marcus Vance has not replied in 48 hours regarding Section 7.2 of the Annual Infrastructure MSA. A follow-up draft is ready for your approval."):G("Based on your connected Gmail workspace, you have 14 total pending actions, 2 overdue items, and 4 AI reply drafts verified complete and awaiting your approval.")},Ie=[{id:"overview",label:"Overview",icon:Va,badge:ve.pendingActions},{id:"critical",label:"Critical Emails",icon:Np,badge:2},{id:"overdue",label:"Overdue & Due Today",icon:Ha,badge:ve.overdue+ve.dueToday},{id:"drafts",label:"AI Drafts Ready",icon:jn,badge:ve.draftsReady},{id:"followups",label:"Follow-ups & Waiting",icon:su,badge:ve.waitingResponse},{id:"projects",label:"Projects & Decisions",icon:Fp,badge:4},{id:"askai",label:"Ask AI Assistant",icon:qc}];return i.jsx("section",{className:"py-14 lg:py-20",children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[i.jsxs("div",{className:"max-w-3xl mb-8",children:[i.jsx("span",{className:"text-xs font-mono-code uppercase tracking-widest font-semibold",style:{color:"var(--accent-primary)"},children:"Interactive Product Preview"}),i.jsxs("h2",{className:"font-display font-bold text-balance text-2xl leading-tight sm:text-3xl lg:text-[2.125rem] mt-2",style:{color:"var(--text-primary)"},children:["Manage ",i.jsx("span",{className:"hl-mark",children:"pending work"}),", not unread counts."]}),i.jsx("p",{className:"mt-3 text-sm leading-relaxed sm:text-base",style:{color:"var(--text-secondary)"},children:"Explore a live interactive preview of the InBoxta workspace. Switch views, inspect extracted deadlines, verify AI reply completeness, and approve drafts."})]}),i.jsxs("div",{className:"rounded-2xl border overflow-hidden surface-transition",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",boxShadow:"var(--shadow-lg)"},children:[i.jsxs("div",{className:"px-4 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-3",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx(To,{size:24,wordmark:!1,decorative:!0}),i.jsx("span",{className:"font-display font-bold text-sm",style:{color:"var(--text-primary)"},children:"InBoxta Command Center"}),i.jsxs("span",{className:"hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono-code px-2 py-0.5 rounded-md border",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)"},children:[i.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-500"}),"alex@company.com (Gmail Synced)"]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("span",{className:"text-xs hidden md:inline",style:{color:"var(--text-secondary)"},children:"Interactive Demo Mode"}),i.jsxs("button",{type:"button",onClick:()=>{U([]),F([]),x("overview"),z("ALL")},className:"px-2.5 py-1 rounded-lg border text-xs font-medium flex items-center gap-1.5 cursor-pointer",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)"},children:[i.jsx(uu,{className:"w-3 h-3"}),"Reset Demo"]})]})]}),i.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12",children:[i.jsxs("aside",{className:"lg:col-span-3 border-b lg:border-b-0 lg:border-r p-3 sm:p-4 lg:max-h-[calc(100svh_-_140px)] lg:overflow-y-auto",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsx("div",{className:"text-[11px] font-mono-code uppercase tracking-wider px-2.5 mb-2",style:{color:"var(--text-secondary)"},children:"Work Queues"}),i.jsx("nav",{className:"flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0","aria-label":"Dashboard Preview Navigation",children:Ie.map(C=>{const q=C.icon,fe=p===C.id;return i.jsxs("button",{type:"button",onClick:()=>x(C.id),className:"flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer",style:{backgroundColor:fe?"var(--accent-fill)":"transparent",color:fe?"var(--on-accent)":"var(--text-secondary)"},children:[i.jsxs("span",{className:"flex items-center gap-2.5",children:[i.jsx(q,{className:"w-4 h-4 shrink-0"}),i.jsx("span",{children:C.label})]}),C.badge!==void 0&&i.jsx("span",{className:"text-[10px] font-mono-code px-1.5 py-0.5 rounded-md",style:{backgroundColor:fe?"rgba(10,10,10,0.12)":"var(--surface-primary)",color:fe?"var(--on-accent)":"var(--text-primary)"},children:C.badge})]},C.id)})}),i.jsxs("div",{className:"hidden lg:block mt-5 pt-4 border-t",style:{borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{className:"text-[11px] font-mono-code uppercase tracking-wider px-1 mb-2.5 flex items-center gap-1.5",style:{color:"var(--text-secondary)"},children:[i.jsx(Cp,{className:"w-3.5 h-3.5",style:{color:"var(--accent-primary)"}}),"Recent Decisions"]}),i.jsx("div",{className:"space-y-2.5",children:ne.map((C,q)=>i.jsxs("div",{className:"p-2.5 rounded-xl border text-xs",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:[i.jsx("p",{className:"font-medium leading-snug",style:{color:"var(--text-primary)"},children:C.decision}),i.jsx("p",{className:"text-[10px] mt-1",style:{color:"var(--text-secondary)"},children:C.source})]},q))})]})]}),i.jsxs("div",{className:"lg:col-span-9 p-4 sm:p-5 space-y-4 lg:max-h-[calc(100svh_-_140px)] lg:overflow-y-auto",children:[i.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-3",children:[{label:"Pending Actions",value:ve.pendingActions,accent:"var(--accent-primary)"},{label:"Overdue",value:ve.overdue,accent:"#EF4444"},{label:"Due Today",value:ve.dueToday,accent:"#D97706"},{label:"AI Drafts Ready",value:ve.draftsReady,accent:"var(--accent-secondary)"},{label:"Waiting Response",value:ve.waitingResponse,accent:"var(--text-primary)"}].map((C,q)=>i.jsxs("div",{className:"p-3 rounded-xl border",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsx("div",{className:"text-[11px] font-medium",style:{color:"var(--text-secondary)"},children:C.label}),i.jsx("div",{className:"font-display font-bold text-xl mt-0.5",style:{color:C.accent},children:C.value})]},q))}),i.jsxs("div",{className:"p-3 rounded-xl border",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{className:"flex items-center justify-between mb-2.5",children:[i.jsxs("span",{className:"text-xs font-semibold flex items-center gap-1.5",style:{color:"var(--text-primary)"},children:[i.jsx(Ua,{className:"w-3.5 h-3.5",style:{color:"var(--accent-primary)"}}),"Extracted Deadline Timeline"]}),i.jsx("span",{className:"text-[11px] font-mono-code",style:{color:"var(--text-secondary)"},children:"Synced from email commitments"})]}),i.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5",children:re.map((C,q)=>i.jsxs("div",{className:"p-2 rounded-lg border flex flex-col justify-between",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{className:"flex items-center justify-between text-[10px] font-mono-code",children:[i.jsx("span",{style:{color:"var(--accent-primary)"},children:C.time}),i.jsx("span",{style:{color:"var(--text-secondary)"},children:C.status})]}),i.jsx("div",{className:"text-xs font-medium mt-1 truncate",style:{color:"var(--text-primary)"},children:C.label})]},q))})]}),p==="askai"?i.jsxs("div",{className:"rounded-xl border p-5 space-y-4",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(qc,{className:"w-5 h-5",style:{color:"var(--accent-primary)"}}),i.jsx("h3",{className:"font-display font-bold text-base",style:{color:"var(--text-primary)"},children:"Ask AI Assistant — Scoped to Your Mailbox"})]}),i.jsx("p",{className:"text-xs",style:{color:"var(--text-secondary)"},children:"Query commitments, deadlines, blockers, or decisions across your email threads."}),i.jsxs("form",{onSubmit:Ae,className:"flex flex-col sm:flex-row gap-2",children:[i.jsx("input",{type:"text",value:O,onChange:C=>H(C.target.value),"aria-label":"Ask AI about your inbox commitments",className:"flex-1 px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"}}),i.jsx("button",{type:"submit",className:"btn-accent px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer",children:"Ask InBoxta"})]}),i.jsx("div",{className:"flex flex-wrap gap-2",children:["What commitments did I make to Elena Chen this week?","Which overdue items are blocking deals?","Summarize Marcus Vance MSA follow-up status"].map(C=>i.jsx("button",{type:"button",onClick:()=>H(C),className:"text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)"},children:C},C))}),i.jsxs("div",{className:"p-4 rounded-xl border text-xs leading-relaxed",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--accent-primary)",color:"var(--text-primary)"},children:[i.jsxs("div",{className:"font-semibold mb-1 flex items-center gap-1.5",style:{color:"var(--accent-primary)"},children:[i.jsx(Zt,{className:"w-3.5 h-3.5"}),"Workspace Answer"]}),R]})]}):i.jsxs("div",{className:"grid grid-cols-1 xl:grid-cols-12 gap-4",children:[i.jsxs("div",{className:"xl:col-span-6 space-y-3",children:[i.jsxs("div",{className:"flex items-center justify-between gap-2",children:[i.jsxs("span",{className:"text-xs font-semibold",style:{color:"var(--text-primary)"},children:["Actionable Queue (",_e.length,")"]}),i.jsx("div",{className:"flex items-center gap-1",children:["ALL","CRITICAL","OVERDUE"].map(C=>i.jsx("button",{type:"button",onClick:()=>z(C),className:"px-2 py-1 rounded-md text-[10px] font-mono-code cursor-pointer border",style:{backgroundColor:u===C?"var(--accent-fill)":"var(--surface-secondary)",borderColor:u===C?"var(--accent-fill)":"var(--border-subtle)",color:u===C?"var(--on-accent)":"var(--text-secondary)"},children:C},C))})]}),i.jsx("div",{className:"space-y-2.5",children:_e.map(C=>{const q=(le==null?void 0:le.id)===C.id,fe=L.includes(C.id);return i.jsx("div",{onClick:()=>N(C.id),className:"p-3 rounded-xl border transition-all cursor-pointer",style:{backgroundColor:q?"var(--accent-tint)":"var(--surface-secondary)",borderColor:q?"var(--accent-primary)":"var(--border-subtle)",opacity:fe?.6:1},children:i.jsxs("div",{className:"flex items-start justify-between gap-2",children:[i.jsxs("div",{className:"flex items-start gap-2.5",children:[i.jsx("button",{type:"button","aria-label":`Mark "${C.title}" complete`,onClick:st=>{st.stopPropagation(),Fe(C.id)},className:"mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer",style:{backgroundColor:fe?"#10B981":"var(--surface-primary)",borderColor:fe?"#10B981":"var(--border-subtle)",color:"#FFFFFF"},children:fe&&i.jsx(Zc,{className:"w-3 h-3"})}),i.jsxs("div",{children:[i.jsx("p",{className:`text-xs font-semibold leading-snug ${fe?"line-through":""}`,style:{color:"var(--text-primary)"},children:C.title}),i.jsxs("p",{className:"text-[11px] mt-1",style:{color:"var(--text-secondary)"},children:["From ",C.sender," • ",C.project]})]})]}),i.jsx("span",{className:"text-[10px] font-mono-code px-2 py-0.5 rounded shrink-0",style:{backgroundColor:C.urgency==="Overdue"?"rgba(239, 68, 68, 0.14)":"var(--surface-primary)",color:C.urgency==="Overdue"?"#EF4444":"var(--accent-primary)"},children:C.dueLabel})]})},C.id)})})]}),i.jsxs("div",{className:"xl:col-span-6 rounded-xl border p-3.5 flex flex-col justify-between",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{children:[i.jsx("div",{className:"flex items-center justify-between gap-2 pb-3 border-b",style:{borderColor:"var(--border-subtle)"},children:i.jsxs("div",{children:[i.jsxs("span",{className:"text-[10px] font-mono-code uppercase",style:{color:"var(--accent-primary)"},children:["Selected Work Item • ",le.project]}),i.jsx("h4",{className:"text-sm font-bold mt-0.5",style:{color:"var(--text-primary)"},children:le.subject})]})}),i.jsxs("div",{className:"mt-3 p-2.5 rounded-lg border text-xs flex items-center gap-2",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)"},children:[i.jsx(Lp,{className:"w-3.5 h-3.5 shrink-0 text-amber-500"}),i.jsx("span",{children:le.blocker})]}),i.jsxs("div",{className:"mt-3.5",children:[i.jsxs("div",{className:"text-[11px] font-semibold mb-1.5 flex items-center gap-1.5",style:{color:"var(--text-primary)"},children:[i.jsx(jn,{className:"w-3.5 h-3.5",style:{color:"var(--accent-primary)"}}),"Reply Completeness Checker"]}),i.jsx("div",{className:"space-y-1",children:le.questionsDetected.map((C,q)=>i.jsxs("div",{className:"flex items-center gap-2 text-[11px]",style:{color:"var(--text-secondary)"},children:[i.jsx(Cn,{className:"w-3.5 h-3.5 text-emerald-500 shrink-0"}),i.jsx("span",{children:C})]},q))})]}),le.hasDraft?i.jsxs("div",{className:"mt-3.5",children:[i.jsxs("div",{className:"flex items-center justify-between text-[11px] mb-1.5",children:[i.jsx("span",{className:"font-semibold",style:{color:"var(--text-primary)"},children:"AI Prepared Reply Draft"}),i.jsx("span",{style:{color:"var(--text-secondary)"},children:"Human approval required"})]}),i.jsx("pre",{className:"p-3 rounded-lg border text-[11px] font-sans whitespace-pre-wrap leading-relaxed",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:le.aiDraft})]}):i.jsx("div",{className:"mt-4 p-3 rounded-lg border text-xs",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)"},children:"No outbound reply needed right now — InBoxta is monitoring for David Kim’s response and will alert you if overdue."})]}),le.hasDraft&&i.jsxs("div",{className:"mt-4 pt-3 border-t flex items-center justify-between gap-2",style:{borderColor:"var(--border-subtle)"},children:[i.jsx("span",{className:"text-[11px]",style:{color:"var(--text-secondary)"},children:"Sends via your connected Gmail"}),i.jsx("button",{type:"button",onClick:()=>Ke(le.id),className:"px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all",style:{color:S.includes(le.id)?"#FFFFFF":"var(--on-accent)",backgroundColor:S.includes(le.id)?"#15803D":"var(--accent-fill)"},children:S.includes(le.id)?i.jsxs(i.Fragment,{children:[i.jsx(Zc,{className:"w-3.5 h-3.5"}),"Approved & Sent"]}):i.jsxs(i.Fragment,{children:[i.jsx(Dp,{className:"w-3.5 h-3.5"}),"Approve & Send Reply"]})})]})]})]})]})]})]})]})})},sf=()=>{const p=[{num:"01",title:"Smart Email Categorization",desc:"Organize important emails automatically.",icon:Va},{num:"02",title:"Request and Action Detection",desc:"Turn email requests into trackable actions.",icon:Cn},{num:"03",title:"Intelligent Deadline Detection",desc:"Identify deadlines and important dates.",icon:Ua},{num:"04",title:"AI Reply Drafts",desc:"Generate replies for your approval.",icon:Ap},{num:"05",title:"Follow-up Intelligence",desc:"Track pending replies and follow-ups.",icon:Qa},{num:"06",title:"Ask AI Assistant",desc:"Find answers from your mailbox.",icon:Zt},{num:"07",title:"Reply Completeness Checker",desc:"Check drafts for unanswered questions.",icon:jn},{num:"08",title:"Commitment Tracker",desc:"Track promises made in emails.",icon:uu}],x=[[120,145],[400,125],[680,145],[960,125],[1080,300],[800,320],[520,300],[240,320]],u=[[110,145],[370,125],[630,145],[890,125],[890,300],[630,320],[370,300],[110,320]],z=[30,12,30,12,4,21,4,35],k=[30,12,28,12,4,17,4,35],N=[44,132,220,308,396,484,572,660],[S,F]=V.useState(!1),[L,U]=V.useState(null),O=V.useRef(null);V.useEffect(()=>{if(typeof IntersectionObserver>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){F(!0);return}const R=O.current;if(!R)return;const G=new IntersectionObserver(te=>{te.some(ne=>ne.isIntersecting)&&(F(!0),G.disconnect())},{threshold:.12});return G.observe(R),()=>G.disconnect()},[]);const H=()=>p.map((R,G)=>{const te=R.icon,[ne,re]=x[G],[ve,_e]=u[G];return i.jsxs("article",{className:`feature-ribbon-item ${G<4?"feature-ribbon-item--top":"feature-ribbon-item--bottom"}`,style:{"--point-x":`${ne/1200*100}%`,"--point-y":`${re/390*100}%`,"--tablet-point-x":`${ve/1e3*100}%`,"--tablet-point-y":`${_e/390*100}%`,"--info-dy":`${z[G]}px`,"--tablet-info-dy":`${k[G]}px`,"--feature-delay":`${G*110}ms`},onMouseEnter:()=>U(R.num),onMouseLeave:()=>U(null),onFocus:()=>U(R.num),onBlur:()=>U(null),tabIndex:0,"aria-label":`${R.num}. ${R.title}. ${R.desc}`,children:[i.jsxs("div",{className:"feature-ribbon-info",children:[i.jsx("span",{className:"feature-ribbon-number",children:R.num}),i.jsx("h3",{className:"font-display feature-ribbon-title",children:R.title}),i.jsx("p",{className:"feature-ribbon-desc",children:R.desc})]}),i.jsx("span",{className:"feature-ribbon-icon-surface","aria-hidden":"true",children:i.jsx(te,{className:"feature-ribbon-icon",strokeWidth:2.1})})]},R.num)});return i.jsxs("section",{id:"features",ref:O,className:`features-ribbon-section border-t py-7 lg:py-9 ${S?"is-revealed":""}`,style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsx("style",{children:`
        .features-ribbon-section { --features-ribbon-start: #C9933D; --features-ribbon-mid: #F3B539; --features-ribbon-end: #B78638; overflow: hidden; background-image: radial-gradient(ellipse 52% 40% at 9% 3%, rgba(255, 212, 133, .21), transparent 74%), radial-gradient(ellipse 45% 38% at 94% 96%, rgba(250, 190, 115, .15), transparent 74%); }
        [data-theme='dark'] .features-ribbon-section { --features-ribbon-start: #A0792D; --features-ribbon-mid: #D5AC4D; --features-ribbon-end: #8F6A2B; background-image: radial-gradient(ellipse 50% 38% at 8% 0%, rgba(181, 128, 48, .09), transparent 74%), radial-gradient(ellipse 44% 38% at 96% 100%, rgba(181, 128, 48, .06), transparent 74%); }
        .features-ribbon-shell { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
        .features-ribbon-heading { max-width: 1180px; margin: 0 auto; text-align: center; }
        .features-ribbon-eyebrow { display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px; border: 1px solid transparent; border-radius: 999px; background: transparent; color: var(--text-primary); /* typography = THE PROBLEM WITH EMAIL label */ font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; font-weight: 600; line-height: 1rem; letter-spacing: 0.1em; text-transform: uppercase; box-shadow: none; }
        .features-ribbon-eyebrow svg { color: var(--accent-primary); }
        .features-ribbon-title { margin: 8px 0 0; color: var(--text-primary); white-space: nowrap; }
        .features-ribbon-title .hl-mark { box-shadow: inset 0 -.76em 0 color-mix(in srgb, var(--accent-fill) 72%, transparent); }
        .features-ribbon-intro { margin: 6px auto 0; color: var(--text-secondary); font-size: 13px; line-height: 1.45; }
        .features-ribbon-canvas { position: relative; height: 350px; margin: 3px auto 0; }
        .features-ribbon-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
        .features-ribbon--tablet, .features-ribbon-mobile { display: none; }
        .features-ribbon-mobile-list { display: none; }
        .features-ribbon-underlay { fill: none; stroke: var(--border-subtle); stroke-width: 8; stroke-linecap: round; opacity: .7; }
        .features-ribbon-glow { fill: none; stroke: url(#featureRibbonGradient); stroke-width: 9; stroke-linecap: round; opacity: .16; filter: url(#featureRibbonBlur); }
        .features-ribbon--tablet .features-ribbon-glow, .features-ribbon--tablet .features-ribbon-stroke { stroke: url(#featureRibbonGradientTablet); }
        .features-ribbon-mobile .features-ribbon-glow, .features-ribbon-mobile .features-ribbon-stroke { stroke: url(#featureRibbonGradientMobile); }
        .features-ribbon-stroke { fill: none; stroke: url(#featureRibbonGradient); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 2600; stroke-dashoffset: 2600; transition: stroke-dashoffset 1.8s cubic-bezier(.22,.7,.25,1); }
        .features-ribbon-highlight { fill: none; stroke: #FFFDF8; stroke-width: .7; stroke-linecap: round; opacity: .8; }
        [data-theme='dark'] .features-ribbon-highlight { stroke: #FFF3D6; opacity: .22; }
        .features-ribbon-section.is-revealed .features-ribbon-stroke { stroke-dashoffset: 0; }
        .feature-ribbon-dot { fill: var(--accent-secondary); stroke: var(--surface-primary); stroke-width: 2; opacity: 0; transform: scale(.55); transform-origin: center; filter: drop-shadow(0 0 4px rgba(238, 171, 47, .45)); }
        .features-ribbon-section.is-revealed .feature-ribbon-dot { animation: feature-dot-in .36s ease var(--feature-delay, 0ms) both; }
        .feature-ribbon-dot.is-active { r: 8; fill: var(--accent-fill); filter: drop-shadow(0 0 8px color-mix(in srgb, var(--accent-primary) 56%, transparent)); }
        .feature-ribbon-item { position: absolute; z-index: 1; top: 0; left: var(--point-x); width: 0; height: 100%; text-align: center; outline: none; opacity: 0; translate: 0 7px; }
        .features-ribbon-section.is-revealed .feature-ribbon-item { animation: feature-milestone-in .42s cubic-bezier(.2,.75,.25,1) var(--feature-delay) both; }
        .feature-ribbon-info { position: absolute; left: 0; width: 168px; transform: translateX(-50%); translate: 0 var(--info-dy, 0px); }
        .feature-ribbon-item--top .feature-ribbon-info { top: 0; }
        .feature-ribbon-item--bottom .feature-ribbon-info { top: 47%; }
        .feature-ribbon-number { display: block; color: #C78108; font: 600 12px/1.15 'JetBrains Mono', monospace; letter-spacing: .06em; }
        [data-theme='dark'] .feature-ribbon-number { color: var(--accent-primary); }
        .feature-ribbon-title { margin: 3px 0 0; color: var(--text-primary); font-size: 12px; font-weight: 700; line-height: 1.25; }
        .feature-ribbon-desc { margin: 3px 0 0; color: var(--text-secondary); font-size: 11px; line-height: 1.38; }
        .feature-ribbon-icon-surface { position: absolute; z-index: 2; left: 0; top: var(--point-y); display: grid; width: 48px; height: 48px; place-items: center; border: 1px solid color-mix(in srgb, var(--accent-secondary) 58%, white); border-radius: 50%; background: color-mix(in srgb, var(--surface-primary) 94%, white); color: #C78108; box-shadow: 0 7px 16px rgba(94, 64, 16, .13), 0 3px 7px rgba(233, 170, 61, .13), inset 0 1px 0 rgba(255,255,255,.9); transform: translate(-50%, -50%); translate: 0 0; animation: feature-icon-float 6s ease-in-out infinite; animation-delay: calc(var(--feature-delay) * -1); transition: box-shadow .25s ease, color .25s ease, translate .25s ease, scale .25s ease; }
        [data-theme='dark'] .feature-ribbon-icon-surface { border-color: color-mix(in srgb, var(--accent-soft) 42%, transparent); background: color-mix(in srgb, var(--surface-primary) 94%, #9B722C); color: var(--accent-primary); box-shadow: 0 7px 18px rgba(0,0,0,.35), 0 0 15px rgba(212, 165, 67, .08), inset 0 1px 0 rgba(255,255,255,.06); }
        .feature-ribbon-icon { width: 21px; height: 21px; }
        .feature-ribbon-item:hover .feature-ribbon-icon-surface, .feature-ribbon-item:focus-visible .feature-ribbon-icon-surface { color: var(--accent-primary); box-shadow: 0 11px 24px rgba(94, 64, 16, .17), 0 0 18px color-mix(in srgb, var(--accent-primary) 30%, transparent); translate: 0 -4px; scale: 1.045; }
        .feature-ribbon-item:hover .feature-ribbon-title, .feature-ribbon-item:focus-visible .feature-ribbon-title { color: var(--accent-primary); }
        @keyframes feature-milestone-in { from { opacity: 0; translate: 0 7px; } to { opacity: 1; translate: 0 0; } }
        @keyframes feature-dot-in { from { opacity: 0; transform: scale(.55); } to { opacity: .95; transform: scale(1); } }
        @keyframes feature-icon-float { 0%,100% { translate: 0 0; } 50% { translate: 0 -2.5px; } }
        @media (min-width: 768px) and (max-width: 1023px) {
          .features-ribbon-canvas { height: 350px; margin-top: 10px; }
          .features-ribbon-title { white-space: normal; }
          .features-ribbon--desktop { display: none; }
          .features-ribbon--tablet { display: block; }
          .feature-ribbon-item { --point-x: var(--tablet-point-x); --point-y: var(--tablet-point-y); }
          .feature-ribbon-info { translate: 0 var(--tablet-info-dy, 0px); }
          .feature-ribbon-item:nth-of-type(1) { left: 11%; }
          .feature-ribbon-item:nth-of-type(2) { left: 37%; }
          .feature-ribbon-item:nth-of-type(3) { left: 63%; }
          .feature-ribbon-item:nth-of-type(4) { left: 89%; }
          .feature-ribbon-item:nth-of-type(5) { left: 89%; }
          .feature-ribbon-item:nth-of-type(6) { left: 63%; }
          .feature-ribbon-item:nth-of-type(7) { left: 37%; }
          .feature-ribbon-item:nth-of-type(8) { left: 11%; }
        }
        @media (max-width: 767px) {
          .features-ribbon-shell { padding: 0 20px; }
          .features-ribbon-title { white-space: normal; }
          .features-ribbon-intro { font-size: 12px; }
          .features-ribbon-canvas { height: auto; margin-top: 20px; }
          .features-ribbon--desktop, .features-ribbon--tablet, .feature-ribbon-item { display: none; }
          .features-ribbon-mobile { position: absolute; inset: 0 auto 0 0; display: block; width: 42px; height: 100%; overflow: visible; }
          .features-ribbon-mobile .features-ribbon-underlay { stroke-width: 8; }
          .features-ribbon-mobile .features-ribbon-glow { stroke-width: 8; }
          .features-ribbon-mobile .features-ribbon-stroke { stroke-width: 2.5; }
          .features-ribbon-mobile-list { position: relative; display: flex; flex-direction: column; }
          .features-ribbon-mobile-item { position: relative; min-height: 88px; display: grid; grid-template-columns: 42px minmax(0, 1fr); align-items: center; gap: 8px; padding: 8px 0; opacity: 0; translate: 0 6px; }
          .features-ribbon-section.is-revealed .features-ribbon-mobile-item { animation: feature-milestone-in .4s ease var(--feature-delay) both; }
          .features-ribbon-mobile-icon { position: relative; z-index: 2; display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid color-mix(in srgb, var(--accent-secondary) 58%, white); border-radius: 50%; background: var(--surface-primary); color: #C78108; box-shadow: 0 5px 13px rgba(94,64,16,.13), 0 0 9px rgba(233,170,61,.1); transition: box-shadow .2s ease, transform .2s ease; }
          [data-theme='dark'] .features-ribbon-mobile-icon { border-color: color-mix(in srgb, var(--accent-soft) 42%, transparent); background: var(--surface-primary); color: var(--accent-primary); box-shadow: 0 5px 13px rgba(0,0,0,.35); }
          .features-ribbon-mobile-item:hover .features-ribbon-mobile-icon, .features-ribbon-mobile-item:focus-visible .features-ribbon-mobile-icon { transform: translateY(-2px); box-shadow: 0 8px 17px rgba(94,64,16,.18), 0 0 14px color-mix(in srgb, var(--accent-primary) 30%, transparent); }
          .features-ribbon-mobile-icon svg { width: 20px; height: 20px; }
          .features-ribbon-mobile-meta { display: flex; align-items: center; gap: 7px; color: #C78108; font: 600 10px/1.2 'JetBrains Mono', monospace; }
          [data-theme='dark'] .features-ribbon-mobile-meta { color: var(--accent-primary); }
          .features-ribbon-mobile-title { margin: 3px 0 0; color: var(--text-primary); font: 700 13px/1.3 'Plus Jakarta Sans', sans-serif; }
          .features-ribbon-mobile-desc { margin: 3px 0 0; color: var(--text-secondary); font-size: 11px; line-height: 1.4; }
        }
        @media (prefers-reduced-motion: reduce) {
          .features-ribbon-section *, .features-ribbon-section *::before, .features-ribbon-section *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
          .features-ribbon-section .features-ribbon-stroke { stroke-dashoffset: 0 !important; }
          .features-ribbon-section .feature-ribbon-item, .features-ribbon-section .features-ribbon-mobile-item { opacity: 1 !important; translate: none !important; }
          .features-ribbon-section .feature-ribbon-dot { opacity: 1 !important; transform: none !important; }
        }
      `}),i.jsxs("div",{className:"features-ribbon-shell",children:[i.jsxs("header",{className:"features-ribbon-heading",children:[i.jsxs("span",{className:"features-ribbon-eyebrow",children:[i.jsx(Zt,{size:13,strokeWidth:2,"aria-hidden":"true"}),"InBoxta Capabilities"]}),i.jsxs("h2",{className:"font-display features-ribbon-title text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]",children:["More than an inbox. Your ",i.jsx("span",{className:"hl-mark",children:"intelligent"})," work assistant."]}),i.jsx("p",{className:"features-ribbon-intro",children:"Turn email into organized action with AI."})]}),i.jsxs("div",{className:"features-ribbon-canvas",children:[i.jsxs("svg",{className:"features-ribbon-svg features-ribbon--desktop",viewBox:"0 0 1200 390",preserveAspectRatio:"none","aria-hidden":"true",children:[i.jsxs("defs",{children:[i.jsxs("linearGradient",{id:"featureRibbonGradient",x1:"0",y1:"0",x2:"1200",y2:"0",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"var(--features-ribbon-start)"}),i.jsx("stop",{offset:".52",stopColor:"var(--features-ribbon-mid)"}),i.jsx("stop",{offset:"1",stopColor:"var(--features-ribbon-end)"})]}),i.jsx("filter",{id:"featureRibbonBlur",children:i.jsx("feGaussianBlur",{stdDeviation:"3.2"})})]}),i.jsx("path",{className:"features-ribbon-underlay",d:"M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300"}),i.jsx("path",{className:"features-ribbon-glow",d:"M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300"}),i.jsx("path",{className:"features-ribbon-stroke",d:"M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300"}),i.jsx("path",{className:"features-ribbon-highlight",d:"M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300"}),x.map(([R,G],te)=>i.jsx("circle",{className:`feature-ribbon-dot ${L===p[te].num?"is-active":""}`,cx:R,cy:G,r:"4.5",style:{"--feature-delay":`${te*90}ms`}},p[te].num))]}),i.jsxs("svg",{className:"features-ribbon-svg features-ribbon--tablet",viewBox:"0 0 1000 390",preserveAspectRatio:"none","aria-hidden":"true",children:[i.jsxs("defs",{children:[i.jsxs("linearGradient",{id:"featureRibbonGradientTablet",x1:"0",y1:"0",x2:"1000",y2:"0",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"var(--features-ribbon-start)"}),i.jsx("stop",{offset:".52",stopColor:"var(--features-ribbon-mid)"}),i.jsx("stop",{offset:"1",stopColor:"var(--features-ribbon-end)"})]}),i.jsx("filter",{id:"featureRibbonBlurTablet",children:i.jsx("feGaussianBlur",{stdDeviation:"3.2"})})]}),i.jsx("path",{className:"features-ribbon-underlay",d:"M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300"}),i.jsx("path",{className:"features-ribbon-glow",d:"M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300"}),i.jsx("path",{className:"features-ribbon-stroke",d:"M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300"}),i.jsx("path",{className:"features-ribbon-highlight",d:"M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300"}),u.map(([R,G],te)=>i.jsx("circle",{className:`feature-ribbon-dot ${L===p[te].num?"is-active":""}`,cx:R,cy:G,r:"4.5",style:{"--feature-delay":`${te*90}ms`}},p[te].num))]}),i.jsx("div",{className:"features-ribbon-mobile",children:i.jsxs("svg",{className:"features-ribbon-svg",viewBox:"0 0 42 704",preserveAspectRatio:"none","aria-hidden":"true",children:[i.jsxs("defs",{children:[i.jsxs("linearGradient",{id:"featureRibbonGradientMobile",x1:"0",y1:"0",x2:"0",y2:"704",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"var(--features-ribbon-start)"}),i.jsx("stop",{offset:".52",stopColor:"var(--features-ribbon-mid)"}),i.jsx("stop",{offset:"1",stopColor:"var(--features-ribbon-end)"})]}),i.jsx("filter",{id:"featureRibbonBlurMobile",children:i.jsx("feGaussianBlur",{stdDeviation:"2.5"})})]}),i.jsx("path",{className:"features-ribbon-underlay",d:"M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660"}),i.jsx("path",{className:"features-ribbon-glow",d:"M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660"}),i.jsx("path",{className:"features-ribbon-stroke",d:"M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660"}),N.map((R,G)=>i.jsx("circle",{className:`feature-ribbon-dot ${L===p[G].num?"is-active":""}`,cx:"21",cy:R,r:"4.5",style:{"--feature-delay":`${G*90}ms`}},p[G].num))]})}),H(),i.jsx("div",{className:"features-ribbon-mobile-list",children:p.map((R,G)=>{const te=R.icon;return i.jsxs("article",{className:"features-ribbon-mobile-item",style:{"--feature-delay":`${G*90}ms`},onMouseEnter:()=>U(R.num),onMouseLeave:()=>U(null),onFocus:()=>U(R.num),onBlur:()=>U(null),tabIndex:0,children:[i.jsx("span",{className:"features-ribbon-mobile-icon","aria-hidden":"true",children:i.jsx(te,{strokeWidth:2.1})}),i.jsxs("div",{children:[i.jsxs("div",{className:"features-ribbon-mobile-meta",children:[i.jsx("span",{children:R.num}),i.jsx("span",{className:"features-ribbon-mobile-dot"})]}),i.jsx("h3",{className:"font-display features-ribbon-mobile-title",children:R.title}),i.jsx("p",{className:"features-ribbon-mobile-desc",children:R.desc})]})]},R.num)})})]})]})]})},cf=()=>{const p=[{number:"01",title:"Ownership & Control",desc:"You control your mailbox and approvals.",note:"Your mailbox and approval decisions remain yours.",icon:Xc},{number:"02",title:"Secure Workspace",desc:"Role-based access and organization isolation.",note:"A guiding principle for workspace boundaries.",icon:Qa},{number:"03",title:"Privacy-Conscious AI",desc:"Responsible use of email context for AI suggestions.",note:"AI suggestions are intended to use permitted email context.",icon:Zt}],x=[{role:"Mailbox Owner",access:"Personal mailbox & approvals.",icon:Xc},{role:"Workspace Admin",access:"Workspace administration.",icon:_p},{role:"Super Admin",access:"Platform administration.",icon:Va},{role:"InBoxta AI",access:"Permitted email context.",icon:Zt}];return i.jsxs("section",{id:"security",className:"privacy-orbit-section border-t py-14 lg:py-20",style:{backgroundColor:"var(--bg-canvas)",borderColor:"var(--border-subtle)"},children:[i.jsx("style",{children:`
        .privacy-orbit-section { overflow: hidden; }
        .privacy-orbit-shell { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
        .privacy-orbit-header { max-width: 760px; margin: 0 auto; text-align: center; }
        .privacy-orbit-eyebrow { display: inline-flex; align-items: center; gap: 8px; color: var(--accent-primary); font: 600 11px/1.4 'JetBrains Mono', monospace; letter-spacing: .16em; text-transform: uppercase; }
        .privacy-orbit-eyebrow::before, .privacy-orbit-eyebrow::after { content: ''; width: 18px; height: 1px; background: var(--accent-soft); }
        .privacy-orbit-heading { margin: 14px 0 0; color: var(--text-primary); /* typography = "Your inbox creates work" heading (24 / 30 / 40px, lh 1.22, -0.015em) */ font-size: 1.5rem; line-height: 1.22; letter-spacing: -0.015em; }
        @media (min-width: 640px) { .privacy-orbit-heading { font-size: 1.875rem; } }
        @media (min-width: 1024px) { .privacy-orbit-heading { font-size: 2.5rem; } }
        .privacy-orbit-intro { max-width: 590px; margin: 16px auto 0; color: var(--text-secondary); font-size: 15px; line-height: 1.7; }
        .privacy-orbit-stage { position: relative; height: 450px; max-width: 980px; margin: 18px auto 0; isolation: isolate; }
        .privacy-orbit-ring { position: absolute; top: 48%; left: 50%; border: 1.25px solid color-mix(in srgb, var(--accent-primary) 30%, transparent); border-radius: 50%; pointer-events: none; filter: drop-shadow(0 0 3px color-mix(in srgb, var(--accent-primary) 16%, transparent)); }
        .privacy-orbit-ring::after { content: ''; position: absolute; top: 50%; left: 50%; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-primary); box-shadow: 0 0 14px color-mix(in srgb, var(--accent-primary) 68%, transparent); offset-path: ellipse(50% 50% at 50% 50%); offset-distance: 0%; }
        .privacy-orbit-ring--outer { width: 690px; height: 300px; margin: -150px 0 0 -345px; transform: rotate(-12deg); }
        .privacy-orbit-ring--inner { width: 555px; height: 226px; margin: -113px 0 0 -277px; border-color: color-mix(in srgb, var(--accent-primary) 22%, transparent); transform: rotate(12deg); }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-ring--outer { border-color: rgba(242, 197, 96, .48); filter: drop-shadow(0 0 6px rgba(222, 171, 63, .16)); }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-ring--inner { border-color: rgba(242, 197, 96, .32); filter: drop-shadow(0 0 5px rgba(222, 171, 63, .12)); }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-ring::after { background: #F2C560; box-shadow: 0 0 10px rgba(242, 197, 96, .58), 0 0 19px rgba(222, 171, 63, .28); }
        .privacy-orbit-ring--outer::after { animation: privacy-orbit-glide 19s linear infinite; }
        .privacy-orbit-ring--inner::after { width: 5px; height: 5px; background: var(--accent-soft); box-shadow: 0 0 10px color-mix(in srgb, var(--accent-primary) 48%, transparent); animation: privacy-orbit-glide 26s linear infinite reverse; }
        .privacy-orbit-center { position: absolute; top: 48%; left: 50%; z-index: 1; width: 236px; height: 250px; margin: -125px 0 0 -118px; display: grid; place-items: center; }
        .privacy-orbit-halo { position: absolute; inset: 20px -10px 0; border-radius: 50%; background: radial-gradient(ellipse, color-mix(in srgb, var(--accent-primary) 19%, transparent), transparent 68%); filter: blur(20px); animation: privacy-halo-breathe 7s ease-in-out infinite; }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-halo { background: radial-gradient(ellipse, rgba(222, 171, 63, .27), rgba(222, 171, 63, .08) 42%, transparent 72%); }
        .privacy-orbit-shadow { position: absolute; bottom: 22px; width: 128px; height: 23px; border-radius: 50%; background: color-mix(in srgb, var(--accent-primary) 20%, transparent); filter: blur(13px); }
        .privacy-orbit-shield { position: relative; width: 176px; height: 202px; overflow: visible; filter: drop-shadow(0 18px 20px rgba(0,0,0,.16)); animation: privacy-shield-float 6.5s ease-in-out infinite; }
        [data-theme='dark'] .privacy-orbit-section .privacy-orbit-shield { filter: brightness(1.12) saturate(1.06) drop-shadow(0 0 12px rgba(222, 171, 63, .3)) drop-shadow(0 18px 20px rgba(0,0,0,.3)); }
        .privacy-orbit-pillar { position: absolute; z-index: 2; width: 250px; outline: none; }
        .privacy-orbit-pillar--owner { top: 12%; left: 1%; text-align: right; }
        .privacy-orbit-pillar--workspace { top: 12%; right: 1%; text-align: left; }
        .privacy-orbit-pillar--ai { bottom: 0; left: 50%; width: 330px; transform: translateX(-50%); text-align: center; }
        .privacy-orbit-pillar-top { display: flex; align-items: center; gap: 11px; }
        .privacy-orbit-pillar--owner .privacy-orbit-pillar-top { justify-content: flex-end; }
        .privacy-orbit-pillar--ai .privacy-orbit-pillar-top { justify-content: center; }
        .privacy-orbit-icon { display: inline-grid; width: 34px; height: 34px; flex: 0 0 34px; place-items: center; color: var(--accent-primary); animation: privacy-icon-drift 5s ease-in-out infinite; }
        .privacy-orbit-pillar--workspace .privacy-orbit-icon { animation-delay: -1.6s; }
        .privacy-orbit-pillar--ai .privacy-orbit-icon { animation-delay: -3.1s; }
        .privacy-orbit-number { color: var(--accent-primary); font: 600 11px/1 'JetBrains Mono', monospace; letter-spacing: .12em; }
        .privacy-orbit-title { margin: 0; color: var(--text-primary); font-size: 15px; font-weight: 700; line-height: 1.35; }
        .privacy-orbit-desc { margin: 7px 0 0; color: var(--text-secondary); font-size: 13px; line-height: 1.6; }
        .privacy-orbit-tooltip { position: absolute; z-index: 5; top: calc(100% + 10px); right: 0; width: max-content; max-width: 230px; padding: 8px 11px; border: 1px solid var(--border-subtle); border-radius: 9px; background: var(--surface-primary); color: var(--text-secondary); box-shadow: var(--shadow-sm); font-size: 11px; line-height: 1.45; text-align: left; opacity: 0; visibility: hidden; transform: translateY(-3px); transition: opacity .2s ease, transform .2s ease, visibility .2s; }
        .privacy-orbit-pillar--workspace .privacy-orbit-tooltip { left: 0; right: auto; }
        .privacy-orbit-pillar--ai .privacy-orbit-tooltip { left: 50%; right: auto; transform: translate(-50%, -3px); }
        .privacy-orbit-pillar:hover .privacy-orbit-tooltip, .privacy-orbit-pillar:focus-visible .privacy-orbit-tooltip { opacity: 1; visibility: visible; transform: translateY(0); }
        .privacy-orbit-pillar--ai:hover .privacy-orbit-tooltip, .privacy-orbit-pillar--ai:focus-visible .privacy-orbit-tooltip { transform: translate(-50%, 0); }
        .privacy-boundary { margin: 0 auto; max-width: 1020px; }
        .privacy-boundary-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 14px; border-bottom: 1px solid var(--border-subtle); }
        .privacy-boundary-title { margin: 0; color: var(--text-primary); font: 700 14px/1.3 'Plus Jakarta Sans', sans-serif; }
        .privacy-boundary-indicator { display: inline-flex; align-items: center; gap: 6px; color: var(--text-secondary); font-size: 10px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
        .privacy-boundary-indicator span { width: 6px; height: 6px; border-radius: 50%; background: var(--accent-primary); box-shadow: 0 0 8px color-mix(in srgb, var(--accent-primary) 50%, transparent); }
        .privacy-boundary-roles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: 15px 0 10px; }
        .privacy-boundary-role { min-width: 0; padding: 0 18px; display: flex; align-items: flex-start; gap: 10px; }
        .privacy-boundary-role:first-child { padding-left: 0; }
        .privacy-boundary-role + .privacy-boundary-role { border-left: 1px solid var(--border-subtle); }
        .privacy-boundary-icon { flex: 0 0 auto; margin-top: 1px; color: var(--accent-primary); }
        .privacy-boundary-name { color: var(--text-primary); font-size: 11px; font-weight: 700; line-height: 1.4; }
        .privacy-boundary-access { margin-top: 3px; color: var(--text-secondary); font-size: 11px; line-height: 1.45; }
        @keyframes privacy-shield-float { 0%,100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-8px) rotate(1deg); } }
        @keyframes privacy-icon-drift { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
        @keyframes privacy-halo-breathe { 0%,100% { opacity: .62; transform: scale(.94); } 50% { opacity: .95; transform: scale(1.04); } }
        @keyframes privacy-orbit-glide { to { offset-distance: 100%; } }
        @media (max-width: 767px) {
          .privacy-orbit-shell { padding: 0 20px; }
          .privacy-orbit-intro { margin-top: 12px; font-size: 14px; }
          .privacy-orbit-stage { display: flex; height: auto; min-height: 0; flex-direction: column; align-items: center; margin-top: 20px; padding-bottom: 8px; }
          .privacy-orbit-ring { display: none; }
          .privacy-orbit-center { position: relative; top: auto; left: auto; width: 190px; height: 206px; margin: 0 auto 4px; }
          .privacy-orbit-shield { width: 150px; height: 174px; }
          .privacy-orbit-shadow { bottom: 17px; }
          .privacy-orbit-pillar, .privacy-orbit-pillar--owner, .privacy-orbit-pillar--workspace, .privacy-orbit-pillar--ai { position: relative; top: auto; right: auto; bottom: auto; left: auto; width: min(100%, 390px); margin: 0; padding: 13px 0; transform: none; text-align: left; border-top: 1px solid var(--border-subtle); }
          .privacy-orbit-pillar-top, .privacy-orbit-pillar--owner .privacy-orbit-pillar-top, .privacy-orbit-pillar--ai .privacy-orbit-pillar-top { justify-content: flex-start; }
          .privacy-orbit-pillar-desc { margin-left: 45px; margin-top: -2px; }
          .privacy-orbit-tooltip { display: none; }
          .privacy-boundary { margin-top: 24px; }
          .privacy-boundary-head { align-items: flex-start; flex-direction: column; gap: 7px; }
          .privacy-boundary-roles { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 16px; }
          .privacy-boundary-role { padding: 0 10px; }
          .privacy-boundary-role:nth-child(odd) { padding-left: 0; }
          .privacy-boundary-role:nth-child(even) { border-left: 1px solid var(--border-subtle); }
        }
        @media (max-width: 380px) { .privacy-boundary-roles { grid-template-columns: 1fr; row-gap: 13px; } .privacy-boundary-role { padding: 0 !important; border-left: 0 !important; } }
        @media (prefers-reduced-motion: reduce) {
          .privacy-orbit-section *, .privacy-orbit-section *::before, .privacy-orbit-section *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
        }
      `}),i.jsxs("div",{className:"privacy-orbit-shell",children:[i.jsxs("header",{className:"privacy-orbit-header",children:[i.jsx("div",{className:"privacy-orbit-eyebrow",children:"Privacy & Control"}),i.jsxs("h2",{className:"font-display privacy-orbit-heading",children:["Your inbox. Your data. Your ",i.jsx("span",{className:"hl-mark",children:"control."})]}),i.jsx("p",{className:"privacy-orbit-intro",children:"Privacy-focused principles designed to keep email access clear and controlled."})]}),i.jsxs("div",{className:"privacy-orbit-stage",children:[i.jsx("div",{className:"privacy-orbit-ring privacy-orbit-ring--outer","aria-hidden":"true"}),i.jsx("div",{className:"privacy-orbit-ring privacy-orbit-ring--inner","aria-hidden":"true"}),i.jsxs("div",{className:"privacy-orbit-center","aria-hidden":"true",children:[i.jsx("div",{className:"privacy-orbit-halo"}),i.jsx("div",{className:"privacy-orbit-shadow"}),i.jsxs("svg",{className:"privacy-orbit-shield",viewBox:"0 0 220 250",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[i.jsxs("defs",{children:[i.jsxs("linearGradient",{id:"privacyShieldFace",x1:"30",y1:"20",x2:"195",y2:"220",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#FFF3C4"}),i.jsx("stop",{offset:".42",stopColor:"#E8B84F"}),i.jsx("stop",{offset:"1",stopColor:"#9B6822"})]}),i.jsxs("linearGradient",{id:"privacyShieldSide",x1:"110",y1:"28",x2:"190",y2:"220",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#F7D77F"}),i.jsx("stop",{offset:"1",stopColor:"#6F4A1D"})]}),i.jsxs("linearGradient",{id:"privacyLockFace",x1:"75",y1:"115",x2:"146",y2:"190",gradientUnits:"userSpaceOnUse",children:[i.jsx("stop",{stopColor:"#FFFDF4"}),i.jsx("stop",{offset:"1",stopColor:"#D9CDAE"})]}),i.jsx("filter",{id:"privacyShieldBlur",x:"25",y:"22",width:"170",height:"205",colorInterpolationFilters:"sRGB",filterUnits:"userSpaceOnUse",children:i.jsx("feGaussianBlur",{stdDeviation:"8"})})]}),i.jsx("path",{d:"M110 24 180 52v58c0 47-29 83-70 108-41-25-70-61-70-108V52l70-28Z",fill:"#DFAF47",opacity:".26",filter:"url(#privacyShieldBlur)"}),i.jsx("path",{d:"m110 20 68 27v60c0 45-26 79-68 104-42-25-68-59-68-104V47l68-27Z",fill:"#65491F",opacity:".6",transform:"translate(0 7)"}),i.jsx("path",{d:"m110 14 68 27v60c0 45-26 79-68 104-42-25-68-59-68-104V41l68-27Z",fill:"url(#privacyShieldFace)",stroke:"#FFE6A0",strokeWidth:"2.5"}),i.jsx("path",{d:"m110 14 68 27v60c0 45-26 79-68 104V14Z",fill:"url(#privacyShieldSide)",opacity:".48"}),i.jsx("path",{d:"m110 29 54 21v51c0 36-20 64-54 86-34-22-54-50-54-86V50l54-21Z",stroke:"#FFF3CF",strokeOpacity:".68",strokeWidth:"1.5"}),i.jsx("path",{d:"M86 105V91a24 24 0 0 1 48 0v14",stroke:"#71511F",strokeWidth:"11",strokeLinecap:"round"}),i.jsx("path",{d:"M86 105V91a24 24 0 0 1 48 0v14",stroke:"#FFF9E9",strokeWidth:"7",strokeLinecap:"round"}),i.jsx("rect",{x:"72",y:"106",width:"76",height:"64",rx:"14",fill:"#9B702C",opacity:".34",transform:"translate(0 5)"}),i.jsx("rect",{x:"72",y:"101",width:"76",height:"64",rx:"14",fill:"url(#privacyLockFace)",stroke:"#FFF8E6",strokeWidth:"2"}),i.jsx("circle",{cx:"110",cy:"127",r:"7",fill:"#8B6429"}),i.jsx("path",{d:"M110 133v13",stroke:"#8B6429",strokeWidth:"5",strokeLinecap:"round"}),i.jsx("path",{d:"m88 157 22 7 22-7",stroke:"#B98A3C",strokeOpacity:".55",strokeWidth:"2",strokeLinecap:"round"})]})]}),p.map(({number:u,title:z,desc:k,note:N,icon:S},F)=>i.jsxs("article",{className:`privacy-orbit-pillar ${F===0?"privacy-orbit-pillar--owner":F===1?"privacy-orbit-pillar--workspace":"privacy-orbit-pillar--ai"}`,tabIndex:0,"aria-label":`${u}. ${z}. ${k}`,children:[i.jsxs("div",{className:"privacy-orbit-pillar-top",children:[i.jsx("span",{className:"privacy-orbit-icon",children:i.jsx(S,{size:21,strokeWidth:1.6,"aria-hidden":"true"})}),i.jsx("span",{className:"privacy-orbit-number",children:u})]}),i.jsx("h3",{className:"font-display privacy-orbit-title",children:z}),i.jsx("p",{className:"privacy-orbit-desc",children:k}),i.jsxs("span",{className:"privacy-orbit-tooltip",role:"tooltip",children:[N," Illustrative, not a verified live control."]})]},u))]}),i.jsxs("div",{className:"privacy-boundary",children:[i.jsxs("div",{className:"privacy-boundary-head",children:[i.jsx("h3",{className:"privacy-boundary-title",children:"Data Visibility Boundary"}),i.jsxs("span",{className:"privacy-boundary-indicator",children:[i.jsx("span",{"aria-hidden":"true"}),"Illustrative – Not Yet Live"]})]}),i.jsx("div",{className:"privacy-boundary-roles",role:"list","aria-label":"Conceptual data visibility roles",children:x.map(({role:u,access:z,icon:k})=>i.jsxs("div",{className:"privacy-boundary-role",role:"listitem",children:[i.jsx(k,{className:"privacy-boundary-icon",size:17,strokeWidth:1.7,"aria-hidden":"true"}),i.jsxs("div",{children:[i.jsx("div",{className:"privacy-boundary-name",children:u}),i.jsx("p",{className:"privacy-boundary-access",children:z})]})]},u))})]})]})]})},uf=({onOpenModal:p})=>{const x=[{name:"Individual Free",tagline:"Start moving from inbox noise to structured actions.",pricePlaceholder:"$0 / Free Tier",priceNote:"Configurable starter allowance",highlighted:!1,cta:"Start Free",specs:[{label:"Mailbox limits",value:"1 Gmail mailbox"},{label:"AI analysis limits",value:"Starter monthly quota"},{label:"AI reply drafts",value:"Standard reply drafts"},{label:"AI capabilities",value:"Categorization, Action & Deadline detection"},{label:"Team features",value:"Individual workspace"},{label:"BYOK availability",value:"Not included"}]},{name:"Individual Pro",tagline:"Full Pending Work Zero intelligence for busy professionals.",pricePlaceholder:"$[Configurable] / mo",priceNote:"Managed AI quota included",highlighted:!0,badge:"Most Popular",cta:"Start Pro Trial",specs:[{label:"Mailbox limits",value:"1 Gmail mailbox"},{label:"AI analysis limits",value:"Expanded high-volume quota"},{label:"AI reply drafts",value:"Full drafts + Reply Completeness Checker"},{label:"AI capabilities",value:"Full suite: Follow-ups, Commitments, Ask AI"},{label:"Team features",value:"Individual workspace"},{label:"BYOK availability",value:"Not included (Managed AI)"}]},{name:"Individual BYOK",tagline:"Bring Your Own API Key for direct model billing & control.",pricePlaceholder:"$[Configurable] / mo",priceNote:"Platform license + your API key",highlighted:!1,cta:"Select BYOK",specs:[{label:"Mailbox limits",value:"1 Gmail mailbox"},{label:"AI analysis limits",value:"Governed by your own API key limits"},{label:"AI reply drafts",value:"Full drafts + Reply Completeness Checker"},{label:"AI capabilities",value:"Full AI work & project suite"},{label:"Team features",value:"Individual workspace"},{label:"BYOK availability",value:"Included (Encrypted key storage)"}]},{name:"Business",tagline:"Shared project alignment with strict private mailbox isolation.",pricePlaceholder:"Custom / Per Seat",priceNote:"Configurable workspace limits",highlighted:!1,cta:"Contact Sales",specs:[{label:"Mailbox limits",value:"Multi-mailbox team seats"},{label:"AI analysis limits",value:"Organization-wide configurable pools"},{label:"AI reply drafts",value:"Full drafts + Completeness Checker"},{label:"AI capabilities",value:"Full suite + Blocker & Decision tracking"},{label:"Team features",value:"Role-based admin controls (zero email reading)"},{label:"BYOK availability",value:"Optional (Managed or Org BYOK)"}]}];return i.jsx("section",{id:"pricing",className:"py-14 lg:py-20 border-t",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[i.jsxs("div",{className:"text-center max-w-2xl mx-auto",children:[i.jsx("span",{className:"text-xs font-mono-code uppercase tracking-widest font-semibold",style:{color:"var(--accent-primary)"},children:"Plans & Architecture"}),i.jsxs("h2",{className:"font-display font-bold text-balance text-2xl leading-tight sm:text-3xl lg:text-[2.125rem] mt-2",style:{color:"var(--text-primary)"},children:[i.jsx("span",{className:"hl-mark",children:"Flexible plans"})," for individuals and teams"]}),i.jsx("p",{className:"mt-3 text-sm leading-relaxed sm:text-base",style:{color:"var(--text-secondary)"},children:"Choose managed AI quotas or bring your own API key. Commercial pricing tiers are configurable per workspace deployment."})]}),i.jsx("div",{className:"mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 items-stretch",children:x.map(u=>i.jsxs("div",{className:"surface-transition rounded-2xl border p-5 flex flex-col justify-between relative",style:{backgroundColor:"var(--surface-primary)",borderColor:u.highlighted?"var(--accent-primary)":"var(--border-subtle)",boxShadow:u.highlighted?"var(--shadow-lg)":"var(--shadow-sm)"},children:[u.badge&&i.jsx("span",{className:"absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-semibold",style:{backgroundColor:"var(--accent-fill)",color:"var(--on-accent)"},children:u.badge}),i.jsxs("div",{children:[i.jsx("h3",{className:"font-display font-bold text-lg",style:{color:"var(--text-primary)"},children:u.name}),i.jsx("p",{className:"text-xs mt-1.5 leading-relaxed min-h-[36px]",style:{color:"var(--text-secondary)"},children:u.tagline}),i.jsxs("div",{className:"mt-4 pt-4 pb-4 border-t border-b",style:{borderColor:"var(--border-subtle)"},children:[i.jsx("div",{className:"font-display font-bold text-xl",style:{color:"var(--text-primary)"},children:u.pricePlaceholder}),i.jsx("div",{className:"text-[11px] font-mono-code mt-0.5",style:{color:"var(--text-secondary)"},children:u.priceNote})]}),i.jsx("ul",{className:"mt-4 space-y-2.5",children:u.specs.map((z,k)=>i.jsxs("li",{className:"text-xs",children:[i.jsx("div",{className:"font-medium",style:{color:"var(--text-secondary)"},children:z.label}),i.jsx("div",{className:"font-semibold mt-0.5",style:{color:"var(--text-primary)"},children:z.value})]},k))})]}),i.jsx("button",{type:"button",onClick:()=>p(u.name==="Business"?"contact":"signup",u.name),className:"mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer border",style:{backgroundColor:u.highlighted?"var(--accent-fill)":"var(--surface-secondary)",borderColor:u.highlighted?"var(--accent-fill)":"var(--border-subtle)",color:u.highlighted?"var(--on-accent)":"var(--text-primary)"},children:u.cta})]},u.name))})]})})},df=({onOpenModal:p})=>i.jsxs("section",{className:"cta-section relative isolate overflow-x-clip py-16 sm:py-20 lg:py-24",children:[i.jsxs("div",{"aria-hidden":"true",className:"cta-art -z-10",children:[i.jsx("div",{className:"cta-base"}),i.jsx("div",{className:"cta-monitor"}),i.jsx("div",{className:"cta-veil"}),i.jsx("span",{className:"cta-ring"})]}),i.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center",children:[i.jsx("div",{className:"cta-chip inline-flex items-center rounded-full px-4 py-1.5 text-xs sm:text-sm font-mono-code font-semibold uppercase tracking-wide",children:"Pending Work Zero, not Inbox Zero"}),i.jsxs("h2",{className:"font-display mt-5 font-extrabold text-balance text-3xl leading-[1.1] sm:text-5xl lg:text-[3.25rem] tracking-tight max-w-3xl lg:max-w-none mx-auto",style:{color:"var(--cta-ink)"},children:["Make every email move ",i.jsx("span",{className:"hl-mark",children:"work forward"}),"."]}),i.jsx("p",{className:"mt-5 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto text-balance",style:{color:"var(--cta-body)"},children:"Connect your Gmail inbox in seconds, extract your real commitments, and stay in complete control of every reply."}),i.jsx("div",{className:"mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5",children:i.jsxs("button",{type:"button",onClick:()=>p("signup"),className:"cta-button w-full sm:w-auto px-9 py-3.5 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold flex items-center justify-center gap-2.5 cursor-pointer",children:["Start Free",i.jsx(lu,{className:"w-5 h-5"})]})}),i.jsx("p",{className:"mt-6 text-xs sm:text-sm",style:{color:"var(--cta-body)"},children:"Gmail supported today • Outlook coming soon • AI never sends without your approval"})]})]}),pf=({onOpenInfoModal:p})=>{const x={Product:[{label:"Product",href:"#product"},{label:"Features",href:"#features"},{label:"Security",href:"#security"},{label:"Pricing",href:"#pricing"}],Resources:[{label:"Documentation",modalKey:"documentation"},{label:"Contact",modalKey:"contact"}],Legal:[{label:"Privacy Policy",modalKey:"privacy"},{label:"Terms of Service",modalKey:"terms"}]};return i.jsx("footer",{"data-theme":"dark",className:"tb-footer relative border-t py-10",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[i.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b",style:{borderColor:"var(--border-subtle)"},children:[i.jsxs("div",{className:"md:col-span-5",children:[i.jsx("div",{className:"flex items-center gap-2.5",children:i.jsx(To,{size:26})}),i.jsx("p",{className:"mt-3 text-sm leading-relaxed max-w-sm",style:{color:"var(--text-secondary)"},children:"AI-powered email and work management built for Pending Work Zero. Turn inbox conversations into clear actions while keeping complete human control."}),i.jsx("div",{className:"mt-4 text-xs font-mono-code",style:{color:"var(--text-secondary)"},children:"Gmail Integration Available • Outlook Planned"})]}),i.jsx("div",{className:"md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8",children:Object.entries(x).map(([u,z])=>i.jsxs("div",{children:[i.jsx("h3",{className:"text-xs font-mono-code uppercase tracking-wider font-semibold mb-3.5",style:{color:"var(--text-primary)"},children:u}),i.jsx("ul",{className:"space-y-2.5",children:z.map(k=>i.jsx("li",{children:k.href?i.jsx("a",{href:k.href,className:"text-sm transition-opacity hover:opacity-80",style:{color:"var(--text-secondary)"},children:k.label}):i.jsx("button",{type:"button",onClick:()=>p(k.modalKey),className:"text-sm transition-opacity hover:opacity-80 cursor-pointer text-left",style:{color:"var(--text-secondary)"},children:k.label})},k.label))})]},u))})]}),i.jsxs("div",{className:"pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs",style:{color:"var(--text-secondary)"},children:[i.jsxs("div",{children:["© ",new Date().getFullYear()," InBoxta. All rights reserved."]}),i.jsx("div",{children:"Pending Work Zero • Human-Approved AI Execution"})]})]})})},ff=({modalState:p,onClose:x})=>{const[u,z]=V.useState(""),[k,N]=V.useState(!1);if(V.useEffect(()=>{N(!1),z("")},[p]),!p.open)return null;const{type:S,plan:F}=p,L={documentation:{title:"InBoxta Product Documentation",subtitle:"Architecture & Workspace Guide",body:["1. Connecting Gmail: Authenticate via scoped Google OAuth 2.0. InBoxta indexes incoming threads to extract actionable requests, deadlines, and follow-up obligations.","2. Pending Work Zero Workflow: Instead of archiving messages prematurely, work items remain visible in your dashboard until resolved or marked complete.","3. Reply Completeness & Approval: AI prepares draft replies and checks them against every question asked in the thread. Outgoing mail is only sent when you click Approve & Send.","4. BYOK Configuration: Individual BYOK and Business workspaces can configure encrypted model provider keys directly in Workspace Settings."]},privacy:{title:"Privacy Policy Overview",subtitle:"Mailbox Ownership & Data Isolation",body:["Mailbox Ownership: Every connected mailbox belongs exclusively to its individual account owner.","Strict Access Controls: Organization Admins cannot read other users’ email content. Super Admins only access platform-level operational metadata, never user email bodies.","Credential Protection: OAuth tokens and optional BYOK API keys are encrypted at rest and in transit."]},terms:{title:"Terms of Service Overview",subtitle:"Human-in-the-Loop Responsibility",body:["User Control: InBoxta acts as an AI preparation and organization assistant. You retain full responsibility and approval authority over all outgoing communications.","Workspace Usage: Accounts are governed by fair-use AI analysis quotas corresponding to your selected plan (Individual Free, Pro, BYOK, or Business)."]}},U=S==="documentation"||S==="privacy"||S==="terms";return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs",role:"dialog","aria-modal":"true",onClick:x,children:i.jsxs("div",{className:"w-full max-w-md rounded-2xl border p-6 sm:p-7 relative surface-transition",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",boxShadow:"var(--shadow-lg)"},onClick:O=>O.stopPropagation(),children:[i.jsx("button",{type:"button",onClick:x,"aria-label":"Close modal",className:"absolute top-4 right-4 p-1.5 rounded-lg border cursor-pointer",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)"},children:i.jsx(du,{className:"w-4 h-4"})}),U?i.jsxs("div",{children:[i.jsx("div",{className:"text-xs font-mono-code uppercase",style:{color:"var(--accent-primary)"},children:L[S].subtitle}),i.jsx("h3",{className:"font-display font-bold text-xl mt-1",style:{color:"var(--text-primary)"},children:L[S].title}),i.jsx("div",{className:"mt-4 space-y-3",children:L[S].body.map((O,H)=>i.jsx("p",{className:"text-xs leading-relaxed",style:{color:"var(--text-secondary)"},children:O},H))}),i.jsx("button",{type:"button",onClick:x,className:"btn-accent mt-6 w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer",children:"Close"})]}):i.jsxs("div",{children:[i.jsxs("div",{className:"flex items-center gap-2.5 mb-4",children:[i.jsx(To,{size:28,wordmark:!1,decorative:!0}),i.jsx("span",{className:"font-display font-bold text-lg",style:{color:"var(--text-primary)"},children:S==="login"?"Log in to InBoxta":S==="contact"?"Contact InBoxta Business":`Start Free${F?` — ${F}`:""}`})]}),k?i.jsxs("div",{className:"p-4 rounded-xl border text-center space-y-2",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[i.jsx(Cn,{className:"w-8 h-8 text-emerald-500 mx-auto"}),i.jsx("h4",{className:"text-sm font-bold",style:{color:"var(--text-primary)"},children:S==="contact"?"Inquiry Received":"Workspace Session Ready"}),i.jsx("p",{className:"text-xs leading-relaxed",style:{color:"var(--text-secondary)"},children:S==="contact"?"Our team will reach out regarding multi-mailbox Business workspace setup and custom quotas.":"Your Gmail OAuth connection preview is verified. Your mailbox remains private and human-approved."}),i.jsx("button",{type:"button",onClick:x,className:"btn-accent mt-3 px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer",children:"Return to Page"})]}):i.jsxs("form",{onSubmit:O=>{O.preventDefault(),N(!0)},className:"space-y-4",children:[i.jsx("p",{className:"text-xs leading-relaxed",style:{color:"var(--text-secondary)"},children:S==="login"?"Sign in with your connected Google Workspace or Gmail account.":S==="contact"?"Tell us about your team size and workspace requirements.":"Connect your Gmail account to transform buried requests into Pending Work Zero."}),S!=="contact"&&i.jsxs("button",{type:"button",onClick:()=>N(!0),className:"w-full py-2.5 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:[i.jsx(Oo,{className:"w-4 h-4",style:{color:"var(--accent-primary)"}}),"Continue with Google (Gmail OAuth)"]}),i.jsxs("div",{className:"space-y-1.5",children:[i.jsx("label",{className:"text-xs font-medium block",style:{color:"var(--text-primary)"},children:"Work Email"}),i.jsx("input",{type:"email",required:!0,value:u,onChange:O=>z(O.target.value),placeholder:"you@company.com",className:"w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"}})]}),i.jsx("button",{type:"submit",className:"btn-accent w-full py-2.5 px-4 rounded-xl text-xs font-semibold cursor-pointer",children:S==="login"?"Continue":S==="contact"?"Request Business Access":"Create Free Workspace"}),i.jsx("p",{className:"text-[11px] text-center",style:{color:"var(--text-secondary)"},children:"AI never sends an email without your explicit approval."})]})]})]})})};function mf(){const[p,x]=V.useState(()=>{try{const F=localStorage.getItem("inboxta-theme");if(F==="light"||F==="dark")return F;if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"dark"}catch{}return"light"}),[u,z]=V.useState({open:!1,type:"signup",plan:null});V.useEffect(()=>{document.documentElement.setAttribute("data-theme",p);try{localStorage.setItem("inboxta-theme",p)}catch{}},[p]);const k=()=>{x(F=>F==="light"?"dark":"light")},N=(F,L=null)=>{z({open:!0,type:F,plan:L})},S=()=>{z(F=>({...F,open:!1}))};return i.jsxs("div",{className:"min-h-screen flex flex-col",children:[i.jsx(Op,{}),i.jsx(Tp,{theme:p,toggleTheme:k,onOpenModal:N}),i.jsxs("main",{className:"flex-1",children:[i.jsx(Gp,{onOpenModal:N}),i.jsx(rf,{}),i.jsx(af,{}),i.jsx(lf,{}),i.jsx(sf,{}),i.jsx(cf,{}),i.jsx(uf,{onOpenModal:N}),i.jsx(df,{onOpenModal:N})]}),i.jsx(pf,{onOpenInfoModal:F=>N(F)}),i.jsx(ff,{modalState:u,onClose:S})]})}gp.createRoot(document.getElementById("root")).render(i.jsx(pp.StrictMode,{children:i.jsx(mf,{})}));
