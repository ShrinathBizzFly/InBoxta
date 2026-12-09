(function(){const x=document.createElement("link").relList;if(x&&x.supports&&x.supports("modulepreload"))return;for(const b of document.querySelectorAll('link[rel="modulepreload"]'))z(b);new MutationObserver(b=>{for(const C of b)if(C.type==="childList")for(const E of C.addedNodes)E.tagName==="LINK"&&E.rel==="modulepreload"&&z(E)}).observe(document,{childList:!0,subtree:!0});function d(b){const C={};return b.integrity&&(C.integrity=b.integrity),b.referrerPolicy&&(C.referrerPolicy=b.referrerPolicy),b.crossOrigin==="use-credentials"?C.credentials="include":b.crossOrigin==="anonymous"?C.credentials="omit":C.credentials="same-origin",C}function z(b){if(b.ep)return;b.ep=!0;const C=d(b);fetch(b.href,C)}})();function eu(p){return p&&p.__esModule&&Object.prototype.hasOwnProperty.call(p,"default")?p.default:p}var _a={exports:{}},bn={},Ma={exports:{}},U={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oc;function op(){if(Oc)return U;Oc=1;var p=Symbol.for("react.element"),x=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),E=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),H=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),V=Symbol.iterator;function D(f){return f===null||typeof f!="object"?null:(f=V&&f[V]||f["@@iterator"],typeof f=="function"?f:null)}var Q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ne=Object.assign,re={};function J(f,v,W){this.props=f,this.context=v,this.refs=re,this.updater=W||Q}J.prototype.isReactComponent={},J.prototype.setState=function(f,v){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,v,"setState")},J.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function rt(){}rt.prototype=J.prototype;function Ye(f,v,W){this.props=f,this.context=v,this.refs=re,this.updater=W||Q}var nt=Ye.prototype=new rt;nt.constructor=Ye,ne(nt,J.prototype),nt.isPureReactComponent=!0;var Se=Array.isArray,it=Object.prototype.hasOwnProperty,_e={current:null},Ie={key:!0,ref:!0,__self:!0,__source:!0};function Ke(f,v,W){var G,K={},X=null,ie=null;if(v!=null)for(G in v.ref!==void 0&&(ie=v.ref),v.key!==void 0&&(X=""+v.key),v)it.call(v,G)&&!Ie.hasOwnProperty(G)&&(K[G]=v[G]);var ee=arguments.length-2;if(ee===1)K.children=W;else if(1<ee){for(var se=Array(ee),Ue=0;Ue<ee;Ue++)se[Ue]=arguments[Ue+2];K.children=se}if(f&&f.defaultProps)for(G in ee=f.defaultProps,ee)K[G]===void 0&&(K[G]=ee[G]);return{$$typeof:p,type:f,key:X,ref:ie,props:K,_owner:_e.current}}function Pt(f,v){return{$$typeof:p,type:f.type,key:v,ref:f.ref,props:f.props,_owner:f._owner}}function wt(f){return typeof f=="object"&&f!==null&&f.$$typeof===p}function Xt(f){var v={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(W){return v[W]})}var ft=/\/+/g;function We(f,v){return typeof f=="object"&&f!==null&&f.key!=null?Xt(""+f.key):v.toString(36)}function ot(f,v,W,G,K){var X=typeof f;(X==="undefined"||X==="boolean")&&(f=null);var ie=!1;if(f===null)ie=!0;else switch(X){case"string":case"number":ie=!0;break;case"object":switch(f.$$typeof){case p:case x:ie=!0}}if(ie)return ie=f,K=K(ie),f=G===""?"."+We(ie,0):G,Se(K)?(W="",f!=null&&(W=f.replace(ft,"$&/")+"/"),ot(K,v,W,"",function(Ue){return Ue})):K!=null&&(wt(K)&&(K=Pt(K,W+(!K.key||ie&&ie.key===K.key?"":(""+K.key).replace(ft,"$&/")+"/")+f)),v.push(K)),1;if(ie=0,G=G===""?".":G+":",Se(f))for(var ee=0;ee<f.length;ee++){X=f[ee];var se=G+We(X,ee);ie+=ot(X,v,W,se,K)}else if(se=D(f),typeof se=="function")for(f=se.call(f),ee=0;!(X=f.next()).done;)X=X.value,se=G+We(X,ee++),ie+=ot(X,v,W,se,K);else if(X==="object")throw v=String(f),Error("Objects are not valid as a React child (found: "+(v==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":v)+"). If you meant to render a collection of children, use an array instead.");return ie}function mt(f,v,W){if(f==null)return f;var G=[],K=0;return ot(f,G,"","",function(X){return v.call(W,X,K++)}),G}function De(f){if(f._status===-1){var v=f._result;v=v(),v.then(function(W){(f._status===0||f._status===-1)&&(f._status=1,f._result=W)},function(W){(f._status===0||f._status===-1)&&(f._status=2,f._result=W)}),f._status===-1&&(f._status=0,f._result=v)}if(f._status===1)return f._result.default;throw f._result}var fe={current:null},S={transition:null},B={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:S,ReactCurrentOwner:_e};function _(){throw Error("act(...) is not supported in production builds of React.")}return U.Children={map:mt,forEach:function(f,v,W){mt(f,function(){v.apply(this,arguments)},W)},count:function(f){var v=0;return mt(f,function(){v++}),v},toArray:function(f){return mt(f,function(v){return v})||[]},only:function(f){if(!wt(f))throw Error("React.Children.only expected to receive a single React element child.");return f}},U.Component=J,U.Fragment=d,U.Profiler=b,U.PureComponent=Ye,U.StrictMode=z,U.Suspense=A,U.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=B,U.act=_,U.cloneElement=function(f,v,W){if(f==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+f+".");var G=ne({},f.props),K=f.key,X=f.ref,ie=f._owner;if(v!=null){if(v.ref!==void 0&&(X=v.ref,ie=_e.current),v.key!==void 0&&(K=""+v.key),f.type&&f.type.defaultProps)var ee=f.type.defaultProps;for(se in v)it.call(v,se)&&!Ie.hasOwnProperty(se)&&(G[se]=v[se]===void 0&&ee!==void 0?ee[se]:v[se])}var se=arguments.length-2;if(se===1)G.children=W;else if(1<se){ee=Array(se);for(var Ue=0;Ue<se;Ue++)ee[Ue]=arguments[Ue+2];G.children=ee}return{$$typeof:p,type:f.type,key:K,ref:X,props:G,_owner:ie}},U.createContext=function(f){return f={$$typeof:E,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},f.Provider={$$typeof:C,_context:f},f.Consumer=f},U.createElement=Ke,U.createFactory=function(f){var v=Ke.bind(null,f);return v.type=f,v},U.createRef=function(){return{current:null}},U.forwardRef=function(f){return{$$typeof:N,render:f}},U.isValidElement=wt,U.lazy=function(f){return{$$typeof:T,_payload:{_status:-1,_result:f},_init:De}},U.memo=function(f,v){return{$$typeof:H,type:f,compare:v===void 0?null:v}},U.startTransition=function(f){var v=S.transition;S.transition={};try{f()}finally{S.transition=v}},U.unstable_act=_,U.useCallback=function(f,v){return fe.current.useCallback(f,v)},U.useContext=function(f){return fe.current.useContext(f)},U.useDebugValue=function(){},U.useDeferredValue=function(f){return fe.current.useDeferredValue(f)},U.useEffect=function(f,v){return fe.current.useEffect(f,v)},U.useId=function(){return fe.current.useId()},U.useImperativeHandle=function(f,v,W){return fe.current.useImperativeHandle(f,v,W)},U.useInsertionEffect=function(f,v){return fe.current.useInsertionEffect(f,v)},U.useLayoutEffect=function(f,v){return fe.current.useLayoutEffect(f,v)},U.useMemo=function(f,v){return fe.current.useMemo(f,v)},U.useReducer=function(f,v,W){return fe.current.useReducer(f,v,W)},U.useRef=function(f){return fe.current.useRef(f)},U.useState=function(f){return fe.current.useState(f)},U.useSyncExternalStore=function(f,v,W){return fe.current.useSyncExternalStore(f,v,W)},U.useTransition=function(){return fe.current.useTransition()},U.version="18.3.1",U}var Tc;function Ba(){return Tc||(Tc=1,Ma.exports=op()),Ma.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bc;function ap(){if(Bc)return bn;Bc=1;var p=Ba(),x=Symbol.for("react.element"),d=Symbol.for("react.fragment"),z=Object.prototype.hasOwnProperty,b=p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,C={key:!0,ref:!0,__self:!0,__source:!0};function E(N,A,H){var T,V={},D=null,Q=null;H!==void 0&&(D=""+H),A.key!==void 0&&(D=""+A.key),A.ref!==void 0&&(Q=A.ref);for(T in A)z.call(A,T)&&!C.hasOwnProperty(T)&&(V[T]=A[T]);if(N&&N.defaultProps)for(T in A=N.defaultProps,A)V[T]===void 0&&(V[T]=A[T]);return{$$typeof:x,type:N,key:D,ref:Q,props:V,_owner:b.current}}return bn.Fragment=d,bn.jsx=E,bn.jsxs=E,bn}var $c;function lp(){return $c||($c=1,_a.exports=ap()),_a.exports}var o=lp(),Z=Ba();const sp=eu(Z);var Li={},La={exports:{}},$e={},Ia={exports:{}},Da={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wc;function cp(){return Wc||(Wc=1,(function(p){function x(S,B){var _=S.length;S.push(B);e:for(;0<_;){var f=_-1>>>1,v=S[f];if(0<b(v,B))S[f]=B,S[_]=v,_=f;else break e}}function d(S){return S.length===0?null:S[0]}function z(S){if(S.length===0)return null;var B=S[0],_=S.pop();if(_!==B){S[0]=_;e:for(var f=0,v=S.length,W=v>>>1;f<W;){var G=2*(f+1)-1,K=S[G],X=G+1,ie=S[X];if(0>b(K,_))X<v&&0>b(ie,K)?(S[f]=ie,S[X]=_,f=X):(S[f]=K,S[G]=_,f=G);else if(X<v&&0>b(ie,_))S[f]=ie,S[X]=_,f=X;else break e}}return B}function b(S,B){var _=S.sortIndex-B.sortIndex;return _!==0?_:S.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var C=performance;p.unstable_now=function(){return C.now()}}else{var E=Date,N=E.now();p.unstable_now=function(){return E.now()-N}}var A=[],H=[],T=1,V=null,D=3,Q=!1,ne=!1,re=!1,J=typeof setTimeout=="function"?setTimeout:null,rt=typeof clearTimeout=="function"?clearTimeout:null,Ye=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function nt(S){for(var B=d(H);B!==null;){if(B.callback===null)z(H);else if(B.startTime<=S)z(H),B.sortIndex=B.expirationTime,x(A,B);else break;B=d(H)}}function Se(S){if(re=!1,nt(S),!ne)if(d(A)!==null)ne=!0,De(it);else{var B=d(H);B!==null&&fe(Se,B.startTime-S)}}function it(S,B){ne=!1,re&&(re=!1,rt(Ke),Ke=-1),Q=!0;var _=D;try{for(nt(B),V=d(A);V!==null&&(!(V.expirationTime>B)||S&&!Xt());){var f=V.callback;if(typeof f=="function"){V.callback=null,D=V.priorityLevel;var v=f(V.expirationTime<=B);B=p.unstable_now(),typeof v=="function"?V.callback=v:V===d(A)&&z(A),nt(B)}else z(A);V=d(A)}if(V!==null)var W=!0;else{var G=d(H);G!==null&&fe(Se,G.startTime-B),W=!1}return W}finally{V=null,D=_,Q=!1}}var _e=!1,Ie=null,Ke=-1,Pt=5,wt=-1;function Xt(){return!(p.unstable_now()-wt<Pt)}function ft(){if(Ie!==null){var S=p.unstable_now();wt=S;var B=!0;try{B=Ie(!0,S)}finally{B?We():(_e=!1,Ie=null)}}else _e=!1}var We;if(typeof Ye=="function")We=function(){Ye(ft)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,mt=ot.port2;ot.port1.onmessage=ft,We=function(){mt.postMessage(null)}}else We=function(){J(ft,0)};function De(S){Ie=S,_e||(_e=!0,We())}function fe(S,B){Ke=J(function(){S(p.unstable_now())},B)}p.unstable_IdlePriority=5,p.unstable_ImmediatePriority=1,p.unstable_LowPriority=4,p.unstable_NormalPriority=3,p.unstable_Profiling=null,p.unstable_UserBlockingPriority=2,p.unstable_cancelCallback=function(S){S.callback=null},p.unstable_continueExecution=function(){ne||Q||(ne=!0,De(it))},p.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Pt=0<S?Math.floor(1e3/S):5},p.unstable_getCurrentPriorityLevel=function(){return D},p.unstable_getFirstCallbackNode=function(){return d(A)},p.unstable_next=function(S){switch(D){case 1:case 2:case 3:var B=3;break;default:B=D}var _=D;D=B;try{return S()}finally{D=_}},p.unstable_pauseExecution=function(){},p.unstable_requestPaint=function(){},p.unstable_runWithPriority=function(S,B){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var _=D;D=S;try{return B()}finally{D=_}},p.unstable_scheduleCallback=function(S,B,_){var f=p.unstable_now();switch(typeof _=="object"&&_!==null?(_=_.delay,_=typeof _=="number"&&0<_?f+_:f):_=f,S){case 1:var v=-1;break;case 2:v=250;break;case 5:v=1073741823;break;case 4:v=1e4;break;default:v=5e3}return v=_+v,S={id:T++,callback:B,priorityLevel:S,startTime:_,expirationTime:v,sortIndex:-1},_>f?(S.sortIndex=_,x(H,S),d(A)===null&&S===d(H)&&(re?(rt(Ke),Ke=-1):re=!0,fe(Se,_-f))):(S.sortIndex=v,x(A,S),ne||Q||(ne=!0,De(it))),S},p.unstable_shouldYield=Xt,p.unstable_wrapCallback=function(S){var B=D;return function(){var _=D;D=B;try{return S.apply(this,arguments)}finally{D=_}}}})(Da)),Da}var Uc;function up(){return Uc||(Uc=1,Ia.exports=cp()),Ia.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hc;function dp(){if(Hc)return $e;Hc=1;var p=Ba(),x=up();function d(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var z=new Set,b={};function C(e,t){E(e,t),E(e+"Capture",t)}function E(e,t){for(b[e]=t,e=0;e<t.length;e++)z.add(t[e])}var N=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),A=Object.prototype.hasOwnProperty,H=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,T={},V={};function D(e){return A.call(V,e)?!0:A.call(T,e)?!1:H.test(e)?V[e]=!0:(T[e]=!0,!1)}function Q(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ne(e,t,r,n){if(t===null||typeof t>"u"||Q(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function re(e,t,r,n,i,a,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=i,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=l}var J={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){J[e]=new re(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];J[t]=new re(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){J[e]=new re(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){J[e]=new re(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){J[e]=new re(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){J[e]=new re(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){J[e]=new re(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){J[e]=new re(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){J[e]=new re(e,5,!1,e.toLowerCase(),null,!1,!1)});var rt=/[\-:]([a-z])/g;function Ye(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(rt,Ye);J[t]=new re(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(rt,Ye);J[t]=new re(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(rt,Ye);J[t]=new re(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){J[e]=new re(e,1,!1,e.toLowerCase(),null,!1,!1)}),J.xlinkHref=new re("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){J[e]=new re(e,1,!1,e.toLowerCase(),null,!0,!0)});function nt(e,t,r,n){var i=J.hasOwnProperty(t)?J[t]:null;(i!==null?i.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(ne(t,r,i,n)&&(r=null),n||i===null?D(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):i.mustUseProperty?e[i.propertyName]=r===null?i.type===3?!1:"":r:(t=i.attributeName,n=i.attributeNamespace,r===null?e.removeAttribute(t):(i=i.type,r=i===3||i===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var Se=p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,it=Symbol.for("react.element"),_e=Symbol.for("react.portal"),Ie=Symbol.for("react.fragment"),Ke=Symbol.for("react.strict_mode"),Pt=Symbol.for("react.profiler"),wt=Symbol.for("react.provider"),Xt=Symbol.for("react.context"),ft=Symbol.for("react.forward_ref"),We=Symbol.for("react.suspense"),ot=Symbol.for("react.suspense_list"),mt=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),S=Symbol.iterator;function B(e){return e===null||typeof e!="object"?null:(e=S&&e[S]||e["@@iterator"],typeof e=="function"?e:null)}var _=Object.assign,f;function v(e){if(f===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);f=t&&t[1]||""}return`
`+f+e}var W=!1;function G(e,t){if(!e||W)return"";W=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(y){var n=y}Reflect.construct(e,[],t)}else{try{t.call()}catch(y){n=y}e.call(t.prototype)}else{try{throw Error()}catch(y){n=y}e()}}catch(y){if(y&&n&&typeof y.stack=="string"){for(var i=y.stack.split(`
`),a=n.stack.split(`
`),l=i.length-1,s=a.length-1;1<=l&&0<=s&&i[l]!==a[s];)s--;for(;1<=l&&0<=s;l--,s--)if(i[l]!==a[s]){if(l!==1||s!==1)do if(l--,s--,0>s||i[l]!==a[s]){var c=`
`+i[l].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=l&&0<=s);break}}}finally{W=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?v(e):""}function K(e){switch(e.tag){case 5:return v(e.type);case 16:return v("Lazy");case 13:return v("Suspense");case 19:return v("SuspenseList");case 0:case 2:case 15:return e=G(e.type,!1),e;case 11:return e=G(e.type.render,!1),e;case 1:return e=G(e.type,!0),e;default:return""}}function X(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ie:return"Fragment";case _e:return"Portal";case Pt:return"Profiler";case Ke:return"StrictMode";case We:return"Suspense";case ot:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Xt:return(e.displayName||"Context")+".Consumer";case wt:return(e._context.displayName||"Context")+".Provider";case ft:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mt:return t=e.displayName||null,t!==null?t:X(e.type)||"Memo";case De:t=e._payload,e=e._init;try{return X(e(t))}catch{}}return null}function ie(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return X(t);case 8:return t===Ke?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ee(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function se(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ue(e){var t=se(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){n=""+l,a.call(this,l)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function jn(e){e._valueTracker||(e._valueTracker=Ue(e))}function Ha(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=se(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Cn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ri(e,t){var r=t.checked;return _({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Va(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=ee(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ga(e,t){t=t.checked,t!=null&&nt(e,"checked",t,!1)}function Oi(e,t){Ga(e,t);var r=ee(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ti(e,t.type,r):t.hasOwnProperty("defaultValue")&&Ti(e,t.type,ee(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Qa(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Ti(e,t,r){(t!=="number"||Cn(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Ar=Array.isArray;function dr(e,t,r,n){if(e=e.options,t){t={};for(var i=0;i<r.length;i++)t["$"+r[i]]=!0;for(r=0;r<e.length;r++)i=t.hasOwnProperty("$"+e[r].value),e[r].selected!==i&&(e[r].selected=i),i&&n&&(e[r].defaultSelected=!0)}else{for(r=""+ee(r),t=null,i=0;i<e.length;i++){if(e[i].value===r){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Bi(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(d(91));return _({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ya(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(d(92));if(Ar(r)){if(1<r.length)throw Error(d(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:ee(r)}}function Ka(e,t){var r=ee(t.value),n=ee(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function Xa(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function qa(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $i(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?qa(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Nn,Za=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,i){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,i)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Nn=Nn||document.createElement("div"),Nn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Nn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Rr(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var Or={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cu=["Webkit","ms","Moz","O"];Object.keys(Or).forEach(function(e){cu.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Or[t]=Or[e]})});function Ja(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||Or.hasOwnProperty(e)&&Or[e]?(""+t).trim():t+"px"}function el(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,i=Ja(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,i):e[r]=i}}var uu=_({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Wi(e,t){if(t){if(uu[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(d(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(d(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(d(61))}if(t.style!=null&&typeof t.style!="object")throw Error(d(62))}}function Ui(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hi=null;function Vi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Gi=null,pr=null,fr=null;function tl(e){if(e=ln(e)){if(typeof Gi!="function")throw Error(d(280));var t=e.stateNode;t&&(t=Yn(t),Gi(e.stateNode,e.type,t))}}function rl(e){pr?fr?fr.push(e):fr=[e]:pr=e}function nl(){if(pr){var e=pr,t=fr;if(fr=pr=null,tl(e),t)for(e=0;e<t.length;e++)tl(t[e])}}function il(e,t){return e(t)}function ol(){}var Qi=!1;function al(e,t,r){if(Qi)return e(t,r);Qi=!0;try{return il(e,t,r)}finally{Qi=!1,(pr!==null||fr!==null)&&(ol(),nl())}}function Tr(e,t){var r=e.stateNode;if(r===null)return null;var n=Yn(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(d(231,t,typeof r));return r}var Yi=!1;if(N)try{var Br={};Object.defineProperty(Br,"passive",{get:function(){Yi=!0}}),window.addEventListener("test",Br,Br),window.removeEventListener("test",Br,Br)}catch{Yi=!1}function du(e,t,r,n,i,a,l,s,c){var y=Array.prototype.slice.call(arguments,3);try{t.apply(r,y)}catch(w){this.onError(w)}}var $r=!1,Sn=null,Fn=!1,Ki=null,pu={onError:function(e){$r=!0,Sn=e}};function fu(e,t,r,n,i,a,l,s,c){$r=!1,Sn=null,du.apply(pu,arguments)}function mu(e,t,r,n,i,a,l,s,c){if(fu.apply(this,arguments),$r){if($r){var y=Sn;$r=!1,Sn=null}else throw Error(d(198));Fn||(Fn=!0,Ki=y)}}function qt(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function ll(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function sl(e){if(qt(e)!==e)throw Error(d(188))}function hu(e){var t=e.alternate;if(!t){if(t=qt(e),t===null)throw Error(d(188));return t!==e?null:e}for(var r=e,n=t;;){var i=r.return;if(i===null)break;var a=i.alternate;if(a===null){if(n=i.return,n!==null){r=n;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===r)return sl(i),e;if(a===n)return sl(i),t;a=a.sibling}throw Error(d(188))}if(r.return!==n.return)r=i,n=a;else{for(var l=!1,s=i.child;s;){if(s===r){l=!0,r=i,n=a;break}if(s===n){l=!0,n=i,r=a;break}s=s.sibling}if(!l){for(s=a.child;s;){if(s===r){l=!0,r=a,n=i;break}if(s===n){l=!0,n=a,r=i;break}s=s.sibling}if(!l)throw Error(d(189))}}if(r.alternate!==n)throw Error(d(190))}if(r.tag!==3)throw Error(d(188));return r.stateNode.current===r?e:t}function cl(e){return e=hu(e),e!==null?ul(e):null}function ul(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ul(e);if(t!==null)return t;e=e.sibling}return null}var dl=x.unstable_scheduleCallback,pl=x.unstable_cancelCallback,yu=x.unstable_shouldYield,xu=x.unstable_requestPaint,he=x.unstable_now,gu=x.unstable_getCurrentPriorityLevel,Xi=x.unstable_ImmediatePriority,fl=x.unstable_UserBlockingPriority,En=x.unstable_NormalPriority,vu=x.unstable_LowPriority,ml=x.unstable_IdlePriority,zn=null,ht=null;function wu(e){if(ht&&typeof ht.onCommitFiberRoot=="function")try{ht.onCommitFiberRoot(zn,e,void 0,(e.current.flags&128)===128)}catch{}}var at=Math.clz32?Math.clz32:ju,ku=Math.log,bu=Math.LN2;function ju(e){return e>>>=0,e===0?32:31-(ku(e)/bu|0)|0}var Pn=64,_n=4194304;function Wr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Mn(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,i=e.suspendedLanes,a=e.pingedLanes,l=r&268435455;if(l!==0){var s=l&~i;s!==0?n=Wr(s):(a&=l,a!==0&&(n=Wr(a)))}else l=r&~i,l!==0?n=Wr(l):a!==0&&(n=Wr(a));if(n===0)return 0;if(t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===16&&(a&4194240)!==0))return t;if((n&4)!==0&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-at(t),i=1<<r,n|=e[r],t&=~i;return n}function Cu(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nu(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var l=31-at(a),s=1<<l,c=i[l];c===-1?((s&r)===0||(s&n)!==0)&&(i[l]=Cu(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}}function qi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function hl(){var e=Pn;return Pn<<=1,(Pn&4194240)===0&&(Pn=64),e}function Zi(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Ur(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-at(t),e[t]=r}function Su(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var i=31-at(r),a=1<<i;t[i]=0,n[i]=-1,e[i]=-1,r&=~a}}function Ji(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-at(r),i=1<<n;i&t|e[n]&t&&(e[n]|=t),r&=~i}}var te=0;function yl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var xl,eo,gl,vl,wl,to=!1,Ln=[],_t=null,Mt=null,Lt=null,Hr=new Map,Vr=new Map,It=[],Fu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function kl(e,t){switch(e){case"focusin":case"focusout":_t=null;break;case"dragenter":case"dragleave":Mt=null;break;case"mouseover":case"mouseout":Lt=null;break;case"pointerover":case"pointerout":Hr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vr.delete(t.pointerId)}}function Gr(e,t,r,n,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:a,targetContainers:[i]},t!==null&&(t=ln(t),t!==null&&eo(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Eu(e,t,r,n,i){switch(t){case"focusin":return _t=Gr(_t,e,t,r,n,i),!0;case"dragenter":return Mt=Gr(Mt,e,t,r,n,i),!0;case"mouseover":return Lt=Gr(Lt,e,t,r,n,i),!0;case"pointerover":var a=i.pointerId;return Hr.set(a,Gr(Hr.get(a)||null,e,t,r,n,i)),!0;case"gotpointercapture":return a=i.pointerId,Vr.set(a,Gr(Vr.get(a)||null,e,t,r,n,i)),!0}return!1}function bl(e){var t=Zt(e.target);if(t!==null){var r=qt(t);if(r!==null){if(t=r.tag,t===13){if(t=ll(r),t!==null){e.blockedOn=t,wl(e.priority,function(){gl(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function In(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=no(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);Hi=n,r.target.dispatchEvent(n),Hi=null}else return t=ln(r),t!==null&&eo(t),e.blockedOn=r,!1;t.shift()}return!0}function jl(e,t,r){In(e)&&r.delete(t)}function zu(){to=!1,_t!==null&&In(_t)&&(_t=null),Mt!==null&&In(Mt)&&(Mt=null),Lt!==null&&In(Lt)&&(Lt=null),Hr.forEach(jl),Vr.forEach(jl)}function Qr(e,t){e.blockedOn===t&&(e.blockedOn=null,to||(to=!0,x.unstable_scheduleCallback(x.unstable_NormalPriority,zu)))}function Yr(e){function t(i){return Qr(i,e)}if(0<Ln.length){Qr(Ln[0],e);for(var r=1;r<Ln.length;r++){var n=Ln[r];n.blockedOn===e&&(n.blockedOn=null)}}for(_t!==null&&Qr(_t,e),Mt!==null&&Qr(Mt,e),Lt!==null&&Qr(Lt,e),Hr.forEach(t),Vr.forEach(t),r=0;r<It.length;r++)n=It[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<It.length&&(r=It[0],r.blockedOn===null);)bl(r),r.blockedOn===null&&It.shift()}var mr=Se.ReactCurrentBatchConfig,Dn=!0;function Pu(e,t,r,n){var i=te,a=mr.transition;mr.transition=null;try{te=1,ro(e,t,r,n)}finally{te=i,mr.transition=a}}function _u(e,t,r,n){var i=te,a=mr.transition;mr.transition=null;try{te=4,ro(e,t,r,n)}finally{te=i,mr.transition=a}}function ro(e,t,r,n){if(Dn){var i=no(e,t,r,n);if(i===null)ko(e,t,n,An,r),kl(e,n);else if(Eu(i,e,t,r,n))n.stopPropagation();else if(kl(e,n),t&4&&-1<Fu.indexOf(e)){for(;i!==null;){var a=ln(i);if(a!==null&&xl(a),a=no(e,t,r,n),a===null&&ko(e,t,n,An,r),a===i)break;i=a}i!==null&&n.stopPropagation()}else ko(e,t,n,null,r)}}var An=null;function no(e,t,r,n){if(An=null,e=Vi(n),e=Zt(e),e!==null)if(t=qt(e),t===null)e=null;else if(r=t.tag,r===13){if(e=ll(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return An=e,null}function Cl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(gu()){case Xi:return 1;case fl:return 4;case En:case vu:return 16;case ml:return 536870912;default:return 16}default:return 16}}var Dt=null,io=null,Rn=null;function Nl(){if(Rn)return Rn;var e,t=io,r=t.length,n,i="value"in Dt?Dt.value:Dt.textContent,a=i.length;for(e=0;e<r&&t[e]===i[e];e++);var l=r-e;for(n=1;n<=l&&t[r-n]===i[a-n];n++);return Rn=i.slice(e,1<n?1-n:void 0)}function On(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Tn(){return!0}function Sl(){return!1}function He(e){function t(r,n,i,a,l){this._reactName=r,this._targetInst=i,this.type=n,this.nativeEvent=a,this.target=l,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(r=e[s],this[s]=r?r(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Tn:Sl,this.isPropagationStopped=Sl,this}return _(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Tn)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Tn)},persist:function(){},isPersistent:Tn}),t}var hr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},oo=He(hr),Kr=_({},hr,{view:0,detail:0}),Mu=He(Kr),ao,lo,Xr,Bn=_({},Kr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:co,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Xr&&(Xr&&e.type==="mousemove"?(ao=e.screenX-Xr.screenX,lo=e.screenY-Xr.screenY):lo=ao=0,Xr=e),ao)},movementY:function(e){return"movementY"in e?e.movementY:lo}}),Fl=He(Bn),Lu=_({},Bn,{dataTransfer:0}),Iu=He(Lu),Du=_({},Kr,{relatedTarget:0}),so=He(Du),Au=_({},hr,{animationName:0,elapsedTime:0,pseudoElement:0}),Ru=He(Au),Ou=_({},hr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Tu=He(Ou),Bu=_({},hr,{data:0}),El=He(Bu),$u={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wu={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Uu={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hu(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Uu[e])?!!t[e]:!1}function co(){return Hu}var Vu=_({},Kr,{key:function(e){if(e.key){var t=$u[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=On(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Wu[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:co,charCode:function(e){return e.type==="keypress"?On(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?On(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Gu=He(Vu),Qu=_({},Bn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zl=He(Qu),Yu=_({},Kr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:co}),Ku=He(Yu),Xu=_({},hr,{propertyName:0,elapsedTime:0,pseudoElement:0}),qu=He(Xu),Zu=_({},Bn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ju=He(Zu),ed=[9,13,27,32],uo=N&&"CompositionEvent"in window,qr=null;N&&"documentMode"in document&&(qr=document.documentMode);var td=N&&"TextEvent"in window&&!qr,Pl=N&&(!uo||qr&&8<qr&&11>=qr),_l=" ",Ml=!1;function Ll(e,t){switch(e){case"keyup":return ed.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Il(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yr=!1;function rd(e,t){switch(e){case"compositionend":return Il(t);case"keypress":return t.which!==32?null:(Ml=!0,_l);case"textInput":return e=t.data,e===_l&&Ml?null:e;default:return null}}function nd(e,t){if(yr)return e==="compositionend"||!uo&&Ll(e,t)?(e=Nl(),Rn=io=Dt=null,yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Pl&&t.locale!=="ko"?null:t.data;default:return null}}var id={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!id[e.type]:t==="textarea"}function Al(e,t,r,n){rl(n),t=Vn(t,"onChange"),0<t.length&&(r=new oo("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var Zr=null,Jr=null;function od(e){es(e,0)}function $n(e){var t=kr(e);if(Ha(t))return e}function ad(e,t){if(e==="change")return t}var Rl=!1;if(N){var po;if(N){var fo="oninput"in document;if(!fo){var Ol=document.createElement("div");Ol.setAttribute("oninput","return;"),fo=typeof Ol.oninput=="function"}po=fo}else po=!1;Rl=po&&(!document.documentMode||9<document.documentMode)}function Tl(){Zr&&(Zr.detachEvent("onpropertychange",Bl),Jr=Zr=null)}function Bl(e){if(e.propertyName==="value"&&$n(Jr)){var t=[];Al(t,Jr,e,Vi(e)),al(od,t)}}function ld(e,t,r){e==="focusin"?(Tl(),Zr=t,Jr=r,Zr.attachEvent("onpropertychange",Bl)):e==="focusout"&&Tl()}function sd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $n(Jr)}function cd(e,t){if(e==="click")return $n(t)}function ud(e,t){if(e==="input"||e==="change")return $n(t)}function dd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var lt=typeof Object.is=="function"?Object.is:dd;function en(e,t){if(lt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var i=r[n];if(!A.call(t,i)||!lt(e[i],t[i]))return!1}return!0}function $l(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wl(e,t){var r=$l(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=$l(r)}}function Ul(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ul(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Hl(){for(var e=window,t=Cn();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Cn(e.document)}return t}function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function pd(e){var t=Hl(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&Ul(r.ownerDocument.documentElement,r)){if(n!==null&&mo(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=r.textContent.length,a=Math.min(n.start,i);n=n.end===void 0?a:Math.min(n.end,i),!e.extend&&a>n&&(i=n,n=a,a=i),i=Wl(r,a);var l=Wl(r,n);i&&l&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var fd=N&&"documentMode"in document&&11>=document.documentMode,xr=null,ho=null,tn=null,yo=!1;function Vl(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;yo||xr==null||xr!==Cn(n)||(n=xr,"selectionStart"in n&&mo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),tn&&en(tn,n)||(tn=n,n=Vn(ho,"onSelect"),0<n.length&&(t=new oo("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=xr)))}function Wn(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var gr={animationend:Wn("Animation","AnimationEnd"),animationiteration:Wn("Animation","AnimationIteration"),animationstart:Wn("Animation","AnimationStart"),transitionend:Wn("Transition","TransitionEnd")},xo={},Gl={};N&&(Gl=document.createElement("div").style,"AnimationEvent"in window||(delete gr.animationend.animation,delete gr.animationiteration.animation,delete gr.animationstart.animation),"TransitionEvent"in window||delete gr.transitionend.transition);function Un(e){if(xo[e])return xo[e];if(!gr[e])return e;var t=gr[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in Gl)return xo[e]=t[r];return e}var Ql=Un("animationend"),Yl=Un("animationiteration"),Kl=Un("animationstart"),Xl=Un("transitionend"),ql=new Map,Zl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function At(e,t){ql.set(e,t),C(t,[e])}for(var go=0;go<Zl.length;go++){var vo=Zl[go],md=vo.toLowerCase(),hd=vo[0].toUpperCase()+vo.slice(1);At(md,"on"+hd)}At(Ql,"onAnimationEnd"),At(Yl,"onAnimationIteration"),At(Kl,"onAnimationStart"),At("dblclick","onDoubleClick"),At("focusin","onFocus"),At("focusout","onBlur"),At(Xl,"onTransitionEnd"),E("onMouseEnter",["mouseout","mouseover"]),E("onMouseLeave",["mouseout","mouseover"]),E("onPointerEnter",["pointerout","pointerover"]),E("onPointerLeave",["pointerout","pointerover"]),C("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),C("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),C("onBeforeInput",["compositionend","keypress","textInput","paste"]),C("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),C("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),C("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yd=new Set("cancel close invalid load scroll toggle".split(" ").concat(rn));function Jl(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,mu(n,t,void 0,e),e.currentTarget=null}function es(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],i=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var l=n.length-1;0<=l;l--){var s=n[l],c=s.instance,y=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;Jl(i,s,y),a=c}else for(l=0;l<n.length;l++){if(s=n[l],c=s.instance,y=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;Jl(i,s,y),a=c}}}if(Fn)throw e=Ki,Fn=!1,Ki=null,e}function ae(e,t){var r=t[Fo];r===void 0&&(r=t[Fo]=new Set);var n=e+"__bubble";r.has(n)||(ts(t,e,2,!1),r.add(n))}function wo(e,t,r){var n=0;t&&(n|=4),ts(r,e,n,t)}var Hn="_reactListening"+Math.random().toString(36).slice(2);function nn(e){if(!e[Hn]){e[Hn]=!0,z.forEach(function(r){r!=="selectionchange"&&(yd.has(r)||wo(r,!1,e),wo(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hn]||(t[Hn]=!0,wo("selectionchange",!1,t))}}function ts(e,t,r,n){switch(Cl(t)){case 1:var i=Pu;break;case 4:i=_u;break;default:i=ro}r=i.bind(null,t,r,e),i=void 0,!Yi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,r,{capture:!0,passive:i}):e.addEventListener(t,r,!0):i!==void 0?e.addEventListener(t,r,{passive:i}):e.addEventListener(t,r,!1)}function ko(e,t,r,n,i){var a=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var l=n.tag;if(l===3||l===4){var s=n.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(l===4)for(l=n.return;l!==null;){var c=l.tag;if((c===3||c===4)&&(c=l.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;l=l.return}for(;s!==null;){if(l=Zt(s),l===null)return;if(c=l.tag,c===5||c===6){n=a=l;continue e}s=s.parentNode}}n=n.return}al(function(){var y=a,w=Vi(r),k=[];e:{var g=ql.get(e);if(g!==void 0){var F=oo,M=e;switch(e){case"keypress":if(On(r)===0)break e;case"keydown":case"keyup":F=Gu;break;case"focusin":M="focus",F=so;break;case"focusout":M="blur",F=so;break;case"beforeblur":case"afterblur":F=so;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":F=Fl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":F=Iu;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":F=Ku;break;case Ql:case Yl:case Kl:F=Ru;break;case Xl:F=qu;break;case"scroll":F=Mu;break;case"wheel":F=Ju;break;case"copy":case"cut":case"paste":F=Tu;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":F=zl}var L=(t&4)!==0,ye=!L&&e==="scroll",m=L?g!==null?g+"Capture":null:g;L=[];for(var u=y,h;u!==null;){h=u;var j=h.stateNode;if(h.tag===5&&j!==null&&(h=j,m!==null&&(j=Tr(u,m),j!=null&&L.push(on(u,j,h)))),ye)break;u=u.return}0<L.length&&(g=new F(g,M,null,r,w),k.push({event:g,listeners:L}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",F=e==="mouseout"||e==="pointerout",g&&r!==Hi&&(M=r.relatedTarget||r.fromElement)&&(Zt(M)||M[kt]))break e;if((F||g)&&(g=w.window===w?w:(g=w.ownerDocument)?g.defaultView||g.parentWindow:window,F?(M=r.relatedTarget||r.toElement,F=y,M=M?Zt(M):null,M!==null&&(ye=qt(M),M!==ye||M.tag!==5&&M.tag!==6)&&(M=null)):(F=null,M=y),F!==M)){if(L=Fl,j="onMouseLeave",m="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(L=zl,j="onPointerLeave",m="onPointerEnter",u="pointer"),ye=F==null?g:kr(F),h=M==null?g:kr(M),g=new L(j,u+"leave",F,r,w),g.target=ye,g.relatedTarget=h,j=null,Zt(w)===y&&(L=new L(m,u+"enter",M,r,w),L.target=h,L.relatedTarget=ye,j=L),ye=j,F&&M)t:{for(L=F,m=M,u=0,h=L;h;h=vr(h))u++;for(h=0,j=m;j;j=vr(j))h++;for(;0<u-h;)L=vr(L),u--;for(;0<h-u;)m=vr(m),h--;for(;u--;){if(L===m||m!==null&&L===m.alternate)break t;L=vr(L),m=vr(m)}L=null}else L=null;F!==null&&rs(k,g,F,L,!1),M!==null&&ye!==null&&rs(k,ye,M,L,!0)}}e:{if(g=y?kr(y):window,F=g.nodeName&&g.nodeName.toLowerCase(),F==="select"||F==="input"&&g.type==="file")var I=ad;else if(Dl(g))if(Rl)I=ud;else{I=sd;var R=ld}else(F=g.nodeName)&&F.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(I=cd);if(I&&(I=I(e,y))){Al(k,I,r,w);break e}R&&R(e,g,y),e==="focusout"&&(R=g._wrapperState)&&R.controlled&&g.type==="number"&&Ti(g,"number",g.value)}switch(R=y?kr(y):window,e){case"focusin":(Dl(R)||R.contentEditable==="true")&&(xr=R,ho=y,tn=null);break;case"focusout":tn=ho=xr=null;break;case"mousedown":yo=!0;break;case"contextmenu":case"mouseup":case"dragend":yo=!1,Vl(k,r,w);break;case"selectionchange":if(fd)break;case"keydown":case"keyup":Vl(k,r,w)}var O;if(uo)e:{switch(e){case"compositionstart":var $="onCompositionStart";break e;case"compositionend":$="onCompositionEnd";break e;case"compositionupdate":$="onCompositionUpdate";break e}$=void 0}else yr?Ll(e,r)&&($="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&($="onCompositionStart");$&&(Pl&&r.locale!=="ko"&&(yr||$!=="onCompositionStart"?$==="onCompositionEnd"&&yr&&(O=Nl()):(Dt=w,io="value"in Dt?Dt.value:Dt.textContent,yr=!0)),R=Vn(y,$),0<R.length&&($=new El($,e,null,r,w),k.push({event:$,listeners:R}),O?$.data=O:(O=Il(r),O!==null&&($.data=O)))),(O=td?rd(e,r):nd(e,r))&&(y=Vn(y,"onBeforeInput"),0<y.length&&(w=new El("onBeforeInput","beforeinput",null,r,w),k.push({event:w,listeners:y}),w.data=O))}es(k,t)})}function on(e,t,r){return{instance:e,listener:t,currentTarget:r}}function Vn(e,t){for(var r=t+"Capture",n=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=Tr(e,r),a!=null&&n.unshift(on(e,a,i)),a=Tr(e,t),a!=null&&n.push(on(e,a,i))),e=e.return}return n}function vr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function rs(e,t,r,n,i){for(var a=t._reactName,l=[];r!==null&&r!==n;){var s=r,c=s.alternate,y=s.stateNode;if(c!==null&&c===n)break;s.tag===5&&y!==null&&(s=y,i?(c=Tr(r,a),c!=null&&l.unshift(on(r,c,s))):i||(c=Tr(r,a),c!=null&&l.push(on(r,c,s)))),r=r.return}l.length!==0&&e.push({event:t,listeners:l})}var xd=/\r\n?/g,gd=/\u0000|\uFFFD/g;function ns(e){return(typeof e=="string"?e:""+e).replace(xd,`
`).replace(gd,"")}function Gn(e,t,r){if(t=ns(t),ns(e)!==t&&r)throw Error(d(425))}function Qn(){}var bo=null,jo=null;function Co(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var No=typeof setTimeout=="function"?setTimeout:void 0,vd=typeof clearTimeout=="function"?clearTimeout:void 0,is=typeof Promise=="function"?Promise:void 0,wd=typeof queueMicrotask=="function"?queueMicrotask:typeof is<"u"?function(e){return is.resolve(null).then(e).catch(kd)}:No;function kd(e){setTimeout(function(){throw e})}function So(e,t){var r=t,n=0;do{var i=r.nextSibling;if(e.removeChild(r),i&&i.nodeType===8)if(r=i.data,r==="/$"){if(n===0){e.removeChild(i),Yr(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=i}while(r);Yr(t)}function Rt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function os(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var wr=Math.random().toString(36).slice(2),yt="__reactFiber$"+wr,an="__reactProps$"+wr,kt="__reactContainer$"+wr,Fo="__reactEvents$"+wr,bd="__reactListeners$"+wr,jd="__reactHandles$"+wr;function Zt(e){var t=e[yt];if(t)return t;for(var r=e.parentNode;r;){if(t=r[kt]||r[yt]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=os(e);e!==null;){if(r=e[yt])return r;e=os(e)}return t}e=r,r=e.parentNode}return null}function ln(e){return e=e[yt]||e[kt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function kr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(d(33))}function Yn(e){return e[an]||null}var Eo=[],br=-1;function Ot(e){return{current:e}}function le(e){0>br||(e.current=Eo[br],Eo[br]=null,br--)}function oe(e,t){br++,Eo[br]=e.current,e.current=t}var Tt={},Fe=Ot(Tt),Ae=Ot(!1),Jt=Tt;function jr(e,t){var r=e.type.contextTypes;if(!r)return Tt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in r)i[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function Re(e){return e=e.childContextTypes,e!=null}function Kn(){le(Ae),le(Fe)}function as(e,t,r){if(Fe.current!==Tt)throw Error(d(168));oe(Fe,t),oe(Ae,r)}function ls(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var i in n)if(!(i in t))throw Error(d(108,ie(e)||"Unknown",i));return _({},r,n)}function Xn(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Tt,Jt=Fe.current,oe(Fe,e),oe(Ae,Ae.current),!0}function ss(e,t,r){var n=e.stateNode;if(!n)throw Error(d(169));r?(e=ls(e,t,Jt),n.__reactInternalMemoizedMergedChildContext=e,le(Ae),le(Fe),oe(Fe,e)):le(Ae),oe(Ae,r)}var bt=null,qn=!1,zo=!1;function cs(e){bt===null?bt=[e]:bt.push(e)}function Cd(e){qn=!0,cs(e)}function Bt(){if(!zo&&bt!==null){zo=!0;var e=0,t=te;try{var r=bt;for(te=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}bt=null,qn=!1}catch(i){throw bt!==null&&(bt=bt.slice(e+1)),dl(Xi,Bt),i}finally{te=t,zo=!1}}return null}var Cr=[],Nr=0,Zn=null,Jn=0,Xe=[],qe=0,er=null,jt=1,Ct="";function tr(e,t){Cr[Nr++]=Jn,Cr[Nr++]=Zn,Zn=e,Jn=t}function us(e,t,r){Xe[qe++]=jt,Xe[qe++]=Ct,Xe[qe++]=er,er=e;var n=jt;e=Ct;var i=32-at(n)-1;n&=~(1<<i),r+=1;var a=32-at(t)+i;if(30<a){var l=i-i%5;a=(n&(1<<l)-1).toString(32),n>>=l,i-=l,jt=1<<32-at(t)+i|r<<i|n,Ct=a+e}else jt=1<<a|r<<i|n,Ct=e}function Po(e){e.return!==null&&(tr(e,1),us(e,1,0))}function _o(e){for(;e===Zn;)Zn=Cr[--Nr],Cr[Nr]=null,Jn=Cr[--Nr],Cr[Nr]=null;for(;e===er;)er=Xe[--qe],Xe[qe]=null,Ct=Xe[--qe],Xe[qe]=null,jt=Xe[--qe],Xe[qe]=null}var Ve=null,Ge=null,ce=!1,st=null;function ds(e,t){var r=tt(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function ps(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ve=e,Ge=Rt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ve=e,Ge=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=er!==null?{id:jt,overflow:Ct}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=tt(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,Ve=e,Ge=null,!0):!1;default:return!1}}function Mo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Lo(e){if(ce){var t=Ge;if(t){var r=t;if(!ps(e,t)){if(Mo(e))throw Error(d(418));t=Rt(r.nextSibling);var n=Ve;t&&ps(e,t)?ds(n,r):(e.flags=e.flags&-4097|2,ce=!1,Ve=e)}}else{if(Mo(e))throw Error(d(418));e.flags=e.flags&-4097|2,ce=!1,Ve=e}}}function fs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ve=e}function ei(e){if(e!==Ve)return!1;if(!ce)return fs(e),ce=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Co(e.type,e.memoizedProps)),t&&(t=Ge)){if(Mo(e))throw ms(),Error(d(418));for(;t;)ds(e,t),t=Rt(t.nextSibling)}if(fs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){Ge=Rt(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}Ge=null}}else Ge=Ve?Rt(e.stateNode.nextSibling):null;return!0}function ms(){for(var e=Ge;e;)e=Rt(e.nextSibling)}function Sr(){Ge=Ve=null,ce=!1}function Io(e){st===null?st=[e]:st.push(e)}var Nd=Se.ReactCurrentBatchConfig;function sn(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(d(309));var n=r.stateNode}if(!n)throw Error(d(147,e));var i=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(l){var s=i.refs;l===null?delete s[a]:s[a]=l},t._stringRef=a,t)}if(typeof e!="string")throw Error(d(284));if(!r._owner)throw Error(d(290,e))}return e}function ti(e,t){throw e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function hs(e){var t=e._init;return t(e._payload)}function ys(e){function t(m,u){if(e){var h=m.deletions;h===null?(m.deletions=[u],m.flags|=16):h.push(u)}}function r(m,u){if(!e)return null;for(;u!==null;)t(m,u),u=u.sibling;return null}function n(m,u){for(m=new Map;u!==null;)u.key!==null?m.set(u.key,u):m.set(u.index,u),u=u.sibling;return m}function i(m,u){return m=Yt(m,u),m.index=0,m.sibling=null,m}function a(m,u,h){return m.index=h,e?(h=m.alternate,h!==null?(h=h.index,h<u?(m.flags|=2,u):h):(m.flags|=2,u)):(m.flags|=1048576,u)}function l(m){return e&&m.alternate===null&&(m.flags|=2),m}function s(m,u,h,j){return u===null||u.tag!==6?(u=Na(h,m.mode,j),u.return=m,u):(u=i(u,h),u.return=m,u)}function c(m,u,h,j){var I=h.type;return I===Ie?w(m,u,h.props.children,j,h.key):u!==null&&(u.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===De&&hs(I)===u.type)?(j=i(u,h.props),j.ref=sn(m,u,h),j.return=m,j):(j=Ni(h.type,h.key,h.props,null,m.mode,j),j.ref=sn(m,u,h),j.return=m,j)}function y(m,u,h,j){return u===null||u.tag!==4||u.stateNode.containerInfo!==h.containerInfo||u.stateNode.implementation!==h.implementation?(u=Sa(h,m.mode,j),u.return=m,u):(u=i(u,h.children||[]),u.return=m,u)}function w(m,u,h,j,I){return u===null||u.tag!==7?(u=cr(h,m.mode,j,I),u.return=m,u):(u=i(u,h),u.return=m,u)}function k(m,u,h){if(typeof u=="string"&&u!==""||typeof u=="number")return u=Na(""+u,m.mode,h),u.return=m,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case it:return h=Ni(u.type,u.key,u.props,null,m.mode,h),h.ref=sn(m,null,u),h.return=m,h;case _e:return u=Sa(u,m.mode,h),u.return=m,u;case De:var j=u._init;return k(m,j(u._payload),h)}if(Ar(u)||B(u))return u=cr(u,m.mode,h,null),u.return=m,u;ti(m,u)}return null}function g(m,u,h,j){var I=u!==null?u.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return I!==null?null:s(m,u,""+h,j);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case it:return h.key===I?c(m,u,h,j):null;case _e:return h.key===I?y(m,u,h,j):null;case De:return I=h._init,g(m,u,I(h._payload),j)}if(Ar(h)||B(h))return I!==null?null:w(m,u,h,j,null);ti(m,h)}return null}function F(m,u,h,j,I){if(typeof j=="string"&&j!==""||typeof j=="number")return m=m.get(h)||null,s(u,m,""+j,I);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case it:return m=m.get(j.key===null?h:j.key)||null,c(u,m,j,I);case _e:return m=m.get(j.key===null?h:j.key)||null,y(u,m,j,I);case De:var R=j._init;return F(m,u,h,R(j._payload),I)}if(Ar(j)||B(j))return m=m.get(h)||null,w(u,m,j,I,null);ti(u,j)}return null}function M(m,u,h,j){for(var I=null,R=null,O=u,$=u=0,je=null;O!==null&&$<h.length;$++){O.index>$?(je=O,O=null):je=O.sibling;var q=g(m,O,h[$],j);if(q===null){O===null&&(O=je);break}e&&O&&q.alternate===null&&t(m,O),u=a(q,u,$),R===null?I=q:R.sibling=q,R=q,O=je}if($===h.length)return r(m,O),ce&&tr(m,$),I;if(O===null){for(;$<h.length;$++)O=k(m,h[$],j),O!==null&&(u=a(O,u,$),R===null?I=O:R.sibling=O,R=O);return ce&&tr(m,$),I}for(O=n(m,O);$<h.length;$++)je=F(O,m,$,h[$],j),je!==null&&(e&&je.alternate!==null&&O.delete(je.key===null?$:je.key),u=a(je,u,$),R===null?I=je:R.sibling=je,R=je);return e&&O.forEach(function(Kt){return t(m,Kt)}),ce&&tr(m,$),I}function L(m,u,h,j){var I=B(h);if(typeof I!="function")throw Error(d(150));if(h=I.call(h),h==null)throw Error(d(151));for(var R=I=null,O=u,$=u=0,je=null,q=h.next();O!==null&&!q.done;$++,q=h.next()){O.index>$?(je=O,O=null):je=O.sibling;var Kt=g(m,O,q.value,j);if(Kt===null){O===null&&(O=je);break}e&&O&&Kt.alternate===null&&t(m,O),u=a(Kt,u,$),R===null?I=Kt:R.sibling=Kt,R=Kt,O=je}if(q.done)return r(m,O),ce&&tr(m,$),I;if(O===null){for(;!q.done;$++,q=h.next())q=k(m,q.value,j),q!==null&&(u=a(q,u,$),R===null?I=q:R.sibling=q,R=q);return ce&&tr(m,$),I}for(O=n(m,O);!q.done;$++,q=h.next())q=F(O,m,$,q.value,j),q!==null&&(e&&q.alternate!==null&&O.delete(q.key===null?$:q.key),u=a(q,u,$),R===null?I=q:R.sibling=q,R=q);return e&&O.forEach(function(ip){return t(m,ip)}),ce&&tr(m,$),I}function ye(m,u,h,j){if(typeof h=="object"&&h!==null&&h.type===Ie&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case it:e:{for(var I=h.key,R=u;R!==null;){if(R.key===I){if(I=h.type,I===Ie){if(R.tag===7){r(m,R.sibling),u=i(R,h.props.children),u.return=m,m=u;break e}}else if(R.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===De&&hs(I)===R.type){r(m,R.sibling),u=i(R,h.props),u.ref=sn(m,R,h),u.return=m,m=u;break e}r(m,R);break}else t(m,R);R=R.sibling}h.type===Ie?(u=cr(h.props.children,m.mode,j,h.key),u.return=m,m=u):(j=Ni(h.type,h.key,h.props,null,m.mode,j),j.ref=sn(m,u,h),j.return=m,m=j)}return l(m);case _e:e:{for(R=h.key;u!==null;){if(u.key===R)if(u.tag===4&&u.stateNode.containerInfo===h.containerInfo&&u.stateNode.implementation===h.implementation){r(m,u.sibling),u=i(u,h.children||[]),u.return=m,m=u;break e}else{r(m,u);break}else t(m,u);u=u.sibling}u=Sa(h,m.mode,j),u.return=m,m=u}return l(m);case De:return R=h._init,ye(m,u,R(h._payload),j)}if(Ar(h))return M(m,u,h,j);if(B(h))return L(m,u,h,j);ti(m,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,u!==null&&u.tag===6?(r(m,u.sibling),u=i(u,h),u.return=m,m=u):(r(m,u),u=Na(h,m.mode,j),u.return=m,m=u),l(m)):r(m,u)}return ye}var Fr=ys(!0),xs=ys(!1),ri=Ot(null),ni=null,Er=null,Do=null;function Ao(){Do=Er=ni=null}function Ro(e){var t=ri.current;le(ri),e._currentValue=t}function Oo(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function zr(e,t){ni=e,Do=Er=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Oe=!0),e.firstContext=null)}function Ze(e){var t=e._currentValue;if(Do!==e)if(e={context:e,memoizedValue:t,next:null},Er===null){if(ni===null)throw Error(d(308));Er=e,ni.dependencies={lanes:0,firstContext:e}}else Er=Er.next=e;return t}var rr=null;function To(e){rr===null?rr=[e]:rr.push(e)}function gs(e,t,r,n){var i=t.interleaved;return i===null?(r.next=r,To(t)):(r.next=i.next,i.next=r),t.interleaved=r,Nt(e,n)}function Nt(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var $t=!1;function Bo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function St(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Wt(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Y&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,Nt(e,r)}return i=n.interleaved,i===null?(t.next=t,To(n)):(t.next=i.next,i.next=t),n.interleaved=t,Nt(e,r)}function ii(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,Ji(e,r)}}function ws(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var i=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var l={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?i=a=l:a=a.next=l,r=r.next}while(r!==null);a===null?i=a=t:a=a.next=t}else i=a=t;r={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function oi(e,t,r,n){var i=e.updateQueue;$t=!1;var a=i.firstBaseUpdate,l=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,y=c.next;c.next=null,l===null?a=y:l.next=y,l=c;var w=e.alternate;w!==null&&(w=w.updateQueue,s=w.lastBaseUpdate,s!==l&&(s===null?w.firstBaseUpdate=y:s.next=y,w.lastBaseUpdate=c))}if(a!==null){var k=i.baseState;l=0,w=y=c=null,s=a;do{var g=s.lane,F=s.eventTime;if((n&g)===g){w!==null&&(w=w.next={eventTime:F,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var M=e,L=s;switch(g=t,F=r,L.tag){case 1:if(M=L.payload,typeof M=="function"){k=M.call(F,k,g);break e}k=M;break e;case 3:M.flags=M.flags&-65537|128;case 0:if(M=L.payload,g=typeof M=="function"?M.call(F,k,g):M,g==null)break e;k=_({},k,g);break e;case 2:$t=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,g=i.effects,g===null?i.effects=[s]:g.push(s))}else F={eventTime:F,lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},w===null?(y=w=F,c=k):w=w.next=F,l|=g;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;g=s,s=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(w===null&&(c=k),i.baseState=c,i.firstBaseUpdate=y,i.lastBaseUpdate=w,t=i.shared.interleaved,t!==null){i=t;do l|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);or|=l,e.lanes=l,e.memoizedState=k}}function ks(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],i=n.callback;if(i!==null){if(n.callback=null,n=r,typeof i!="function")throw Error(d(191,i));i.call(n)}}}var cn={},xt=Ot(cn),un=Ot(cn),dn=Ot(cn);function nr(e){if(e===cn)throw Error(d(174));return e}function $o(e,t){switch(oe(dn,t),oe(un,e),oe(xt,cn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:$i(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=$i(t,e)}le(xt),oe(xt,t)}function Pr(){le(xt),le(un),le(dn)}function bs(e){nr(dn.current);var t=nr(xt.current),r=$i(t,e.type);t!==r&&(oe(un,e),oe(xt,r))}function Wo(e){un.current===e&&(le(xt),le(un))}var ue=Ot(0);function ai(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=[];function Ho(){for(var e=0;e<Uo.length;e++)Uo[e]._workInProgressVersionPrimary=null;Uo.length=0}var li=Se.ReactCurrentDispatcher,Vo=Se.ReactCurrentBatchConfig,ir=0,de=null,ge=null,ke=null,si=!1,pn=!1,fn=0,Sd=0;function Ee(){throw Error(d(321))}function Go(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!lt(e[r],t[r]))return!1;return!0}function Qo(e,t,r,n,i,a){if(ir=a,de=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,li.current=e===null||e.memoizedState===null?Pd:_d,e=r(n,i),pn){a=0;do{if(pn=!1,fn=0,25<=a)throw Error(d(301));a+=1,ke=ge=null,t.updateQueue=null,li.current=Md,e=r(n,i)}while(pn)}if(li.current=di,t=ge!==null&&ge.next!==null,ir=0,ke=ge=de=null,si=!1,t)throw Error(d(300));return e}function Yo(){var e=fn!==0;return fn=0,e}function gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ke===null?de.memoizedState=ke=e:ke=ke.next=e,ke}function Je(){if(ge===null){var e=de.alternate;e=e!==null?e.memoizedState:null}else e=ge.next;var t=ke===null?de.memoizedState:ke.next;if(t!==null)ke=t,ge=e;else{if(e===null)throw Error(d(310));ge=e,e={memoizedState:ge.memoizedState,baseState:ge.baseState,baseQueue:ge.baseQueue,queue:ge.queue,next:null},ke===null?de.memoizedState=ke=e:ke=ke.next=e}return ke}function mn(e,t){return typeof t=="function"?t(e):t}function Ko(e){var t=Je(),r=t.queue;if(r===null)throw Error(d(311));r.lastRenderedReducer=e;var n=ge,i=n.baseQueue,a=r.pending;if(a!==null){if(i!==null){var l=i.next;i.next=a.next,a.next=l}n.baseQueue=i=a,r.pending=null}if(i!==null){a=i.next,n=n.baseState;var s=l=null,c=null,y=a;do{var w=y.lane;if((ir&w)===w)c!==null&&(c=c.next={lane:0,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),n=y.hasEagerState?y.eagerState:e(n,y.action);else{var k={lane:w,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null};c===null?(s=c=k,l=n):c=c.next=k,de.lanes|=w,or|=w}y=y.next}while(y!==null&&y!==a);c===null?l=n:c.next=s,lt(n,t.memoizedState)||(Oe=!0),t.memoizedState=n,t.baseState=l,t.baseQueue=c,r.lastRenderedState=n}if(e=r.interleaved,e!==null){i=e;do a=i.lane,de.lanes|=a,or|=a,i=i.next;while(i!==e)}else i===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function Xo(e){var t=Je(),r=t.queue;if(r===null)throw Error(d(311));r.lastRenderedReducer=e;var n=r.dispatch,i=r.pending,a=t.memoizedState;if(i!==null){r.pending=null;var l=i=i.next;do a=e(a,l.action),l=l.next;while(l!==i);lt(a,t.memoizedState)||(Oe=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,n]}function js(){}function Cs(e,t){var r=de,n=Je(),i=t(),a=!lt(n.memoizedState,i);if(a&&(n.memoizedState=i,Oe=!0),n=n.queue,qo(Fs.bind(null,r,n,e),[e]),n.getSnapshot!==t||a||ke!==null&&ke.memoizedState.tag&1){if(r.flags|=2048,hn(9,Ss.bind(null,r,n,i,t),void 0,null),be===null)throw Error(d(349));(ir&30)!==0||Ns(r,t,i)}return i}function Ns(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=de.updateQueue,t===null?(t={lastEffect:null,stores:null},de.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function Ss(e,t,r,n){t.value=r,t.getSnapshot=n,Es(t)&&zs(e)}function Fs(e,t,r){return r(function(){Es(t)&&zs(e)})}function Es(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!lt(e,r)}catch{return!0}}function zs(e){var t=Nt(e,1);t!==null&&pt(t,e,1,-1)}function Ps(e){var t=gt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:mn,lastRenderedState:e},t.queue=e,e=e.dispatch=zd.bind(null,de,e),[t.memoizedState,e]}function hn(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=de.updateQueue,t===null?(t={lastEffect:null,stores:null},de.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function _s(){return Je().memoizedState}function ci(e,t,r,n){var i=gt();de.flags|=e,i.memoizedState=hn(1|t,r,void 0,n===void 0?null:n)}function ui(e,t,r,n){var i=Je();n=n===void 0?null:n;var a=void 0;if(ge!==null){var l=ge.memoizedState;if(a=l.destroy,n!==null&&Go(n,l.deps)){i.memoizedState=hn(t,r,a,n);return}}de.flags|=e,i.memoizedState=hn(1|t,r,a,n)}function Ms(e,t){return ci(8390656,8,e,t)}function qo(e,t){return ui(2048,8,e,t)}function Ls(e,t){return ui(4,2,e,t)}function Is(e,t){return ui(4,4,e,t)}function Ds(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function As(e,t,r){return r=r!=null?r.concat([e]):null,ui(4,4,Ds.bind(null,t,e),r)}function Zo(){}function Rs(e,t){var r=Je();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Go(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function Os(e,t){var r=Je();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Go(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function Ts(e,t,r){return(ir&21)===0?(e.baseState&&(e.baseState=!1,Oe=!0),e.memoizedState=r):(lt(r,t)||(r=hl(),de.lanes|=r,or|=r,e.baseState=!0),t)}function Fd(e,t){var r=te;te=r!==0&&4>r?r:4,e(!0);var n=Vo.transition;Vo.transition={};try{e(!1),t()}finally{te=r,Vo.transition=n}}function Bs(){return Je().memoizedState}function Ed(e,t,r){var n=Gt(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},$s(e))Ws(t,r);else if(r=gs(e,t,r,n),r!==null){var i=Le();pt(r,e,n,i),Us(r,t,n)}}function zd(e,t,r){var n=Gt(e),i={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if($s(e))Ws(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var l=t.lastRenderedState,s=a(l,r);if(i.hasEagerState=!0,i.eagerState=s,lt(s,l)){var c=t.interleaved;c===null?(i.next=i,To(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}finally{}r=gs(e,t,i,n),r!==null&&(i=Le(),pt(r,e,n,i),Us(r,t,n))}}function $s(e){var t=e.alternate;return e===de||t!==null&&t===de}function Ws(e,t){pn=si=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Us(e,t,r){if((r&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,Ji(e,r)}}var di={readContext:Ze,useCallback:Ee,useContext:Ee,useEffect:Ee,useImperativeHandle:Ee,useInsertionEffect:Ee,useLayoutEffect:Ee,useMemo:Ee,useReducer:Ee,useRef:Ee,useState:Ee,useDebugValue:Ee,useDeferredValue:Ee,useTransition:Ee,useMutableSource:Ee,useSyncExternalStore:Ee,useId:Ee,unstable_isNewReconciler:!1},Pd={readContext:Ze,useCallback:function(e,t){return gt().memoizedState=[e,t===void 0?null:t],e},useContext:Ze,useEffect:Ms,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,ci(4194308,4,Ds.bind(null,t,e),r)},useLayoutEffect:function(e,t){return ci(4194308,4,e,t)},useInsertionEffect:function(e,t){return ci(4,2,e,t)},useMemo:function(e,t){var r=gt();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=gt();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=Ed.bind(null,de,e),[n.memoizedState,e]},useRef:function(e){var t=gt();return e={current:e},t.memoizedState=e},useState:Ps,useDebugValue:Zo,useDeferredValue:function(e){return gt().memoizedState=e},useTransition:function(){var e=Ps(!1),t=e[0];return e=Fd.bind(null,e[1]),gt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=de,i=gt();if(ce){if(r===void 0)throw Error(d(407));r=r()}else{if(r=t(),be===null)throw Error(d(349));(ir&30)!==0||Ns(n,t,r)}i.memoizedState=r;var a={value:r,getSnapshot:t};return i.queue=a,Ms(Fs.bind(null,n,a,e),[e]),n.flags|=2048,hn(9,Ss.bind(null,n,a,r,t),void 0,null),r},useId:function(){var e=gt(),t=be.identifierPrefix;if(ce){var r=Ct,n=jt;r=(n&~(1<<32-at(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=fn++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=Sd++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},_d={readContext:Ze,useCallback:Rs,useContext:Ze,useEffect:qo,useImperativeHandle:As,useInsertionEffect:Ls,useLayoutEffect:Is,useMemo:Os,useReducer:Ko,useRef:_s,useState:function(){return Ko(mn)},useDebugValue:Zo,useDeferredValue:function(e){var t=Je();return Ts(t,ge.memoizedState,e)},useTransition:function(){var e=Ko(mn)[0],t=Je().memoizedState;return[e,t]},useMutableSource:js,useSyncExternalStore:Cs,useId:Bs,unstable_isNewReconciler:!1},Md={readContext:Ze,useCallback:Rs,useContext:Ze,useEffect:qo,useImperativeHandle:As,useInsertionEffect:Ls,useLayoutEffect:Is,useMemo:Os,useReducer:Xo,useRef:_s,useState:function(){return Xo(mn)},useDebugValue:Zo,useDeferredValue:function(e){var t=Je();return ge===null?t.memoizedState=e:Ts(t,ge.memoizedState,e)},useTransition:function(){var e=Xo(mn)[0],t=Je().memoizedState;return[e,t]},useMutableSource:js,useSyncExternalStore:Cs,useId:Bs,unstable_isNewReconciler:!1};function ct(e,t){if(e&&e.defaultProps){t=_({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function Jo(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:_({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var pi={isMounted:function(e){return(e=e._reactInternals)?qt(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=Le(),i=Gt(e),a=St(n,i);a.payload=t,r!=null&&(a.callback=r),t=Wt(e,a,i),t!==null&&(pt(t,e,i,n),ii(t,e,i))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=Le(),i=Gt(e),a=St(n,i);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=Wt(e,a,i),t!==null&&(pt(t,e,i,n),ii(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=Le(),n=Gt(e),i=St(r,n);i.tag=2,t!=null&&(i.callback=t),t=Wt(e,i,n),t!==null&&(pt(t,e,n,r),ii(t,e,n))}};function Hs(e,t,r,n,i,a,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,l):t.prototype&&t.prototype.isPureReactComponent?!en(r,n)||!en(i,a):!0}function Vs(e,t,r){var n=!1,i=Tt,a=t.contextType;return typeof a=="object"&&a!==null?a=Ze(a):(i=Re(t)?Jt:Fe.current,n=t.contextTypes,a=(n=n!=null)?jr(e,i):Tt),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=pi,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function Gs(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&pi.enqueueReplaceState(t,t.state,null)}function ea(e,t,r,n){var i=e.stateNode;i.props=r,i.state=e.memoizedState,i.refs={},Bo(e);var a=t.contextType;typeof a=="object"&&a!==null?i.context=Ze(a):(a=Re(t)?Jt:Fe.current,i.context=jr(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Jo(e,t,a,r),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&pi.enqueueReplaceState(i,i.state,null),oi(e,r,i,n),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function _r(e,t){try{var r="",n=t;do r+=K(n),n=n.return;while(n);var i=r}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:i,digest:null}}function ta(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function ra(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var Ld=typeof WeakMap=="function"?WeakMap:Map;function Qs(e,t,r){r=St(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){vi||(vi=!0,xa=n),ra(e,t)},r}function Ys(e,t,r){r=St(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var i=t.value;r.payload=function(){return n(i)},r.callback=function(){ra(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){ra(e,t),typeof n!="function"&&(Ht===null?Ht=new Set([this]):Ht.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),r}function Ks(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new Ld;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(r)||(i.add(r),e=Qd.bind(null,e,t,r),t.then(e,e))}function Xs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function qs(e,t,r,n,i){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=St(-1,1),t.tag=2,Wt(r,t,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var Id=Se.ReactCurrentOwner,Oe=!1;function Me(e,t,r,n){t.child=e===null?xs(t,null,r,n):Fr(t,e.child,r,n)}function Zs(e,t,r,n,i){r=r.render;var a=t.ref;return zr(t,i),n=Qo(e,t,r,n,a,i),r=Yo(),e!==null&&!Oe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ft(e,t,i)):(ce&&r&&Po(t),t.flags|=1,Me(e,t,n,i),t.child)}function Js(e,t,r,n,i){if(e===null){var a=r.type;return typeof a=="function"&&!Ca(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,ec(e,t,a,n,i)):(e=Ni(r.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&i)===0){var l=a.memoizedProps;if(r=r.compare,r=r!==null?r:en,r(l,n)&&e.ref===t.ref)return Ft(e,t,i)}return t.flags|=1,e=Yt(a,n),e.ref=t.ref,e.return=t,t.child=e}function ec(e,t,r,n,i){if(e!==null){var a=e.memoizedProps;if(en(a,n)&&e.ref===t.ref)if(Oe=!1,t.pendingProps=n=a,(e.lanes&i)!==0)(e.flags&131072)!==0&&(Oe=!0);else return t.lanes=e.lanes,Ft(e,t,i)}return na(e,t,r,n,i)}function tc(e,t,r){var n=t.pendingProps,i=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},oe(Lr,Qe),Qe|=r;else{if((r&1073741824)===0)return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,oe(Lr,Qe),Qe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:r,oe(Lr,Qe),Qe|=n}else a!==null?(n=a.baseLanes|r,t.memoizedState=null):n=r,oe(Lr,Qe),Qe|=n;return Me(e,t,i,r),t.child}function rc(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function na(e,t,r,n,i){var a=Re(r)?Jt:Fe.current;return a=jr(t,a),zr(t,i),r=Qo(e,t,r,n,a,i),n=Yo(),e!==null&&!Oe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ft(e,t,i)):(ce&&n&&Po(t),t.flags|=1,Me(e,t,r,i),t.child)}function nc(e,t,r,n,i){if(Re(r)){var a=!0;Xn(t)}else a=!1;if(zr(t,i),t.stateNode===null)mi(e,t),Vs(t,r,n),ea(t,r,n,i),n=!0;else if(e===null){var l=t.stateNode,s=t.memoizedProps;l.props=s;var c=l.context,y=r.contextType;typeof y=="object"&&y!==null?y=Ze(y):(y=Re(r)?Jt:Fe.current,y=jr(t,y));var w=r.getDerivedStateFromProps,k=typeof w=="function"||typeof l.getSnapshotBeforeUpdate=="function";k||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==n||c!==y)&&Gs(t,l,n,y),$t=!1;var g=t.memoizedState;l.state=g,oi(t,n,l,i),c=t.memoizedState,s!==n||g!==c||Ae.current||$t?(typeof w=="function"&&(Jo(t,r,w,n),c=t.memoizedState),(s=$t||Hs(t,r,s,n,g,c,y))?(k||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=c),l.props=n,l.state=c,l.context=y,n=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,vs(e,t),s=t.memoizedProps,y=t.type===t.elementType?s:ct(t.type,s),l.props=y,k=t.pendingProps,g=l.context,c=r.contextType,typeof c=="object"&&c!==null?c=Ze(c):(c=Re(r)?Jt:Fe.current,c=jr(t,c));var F=r.getDerivedStateFromProps;(w=typeof F=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==k||g!==c)&&Gs(t,l,n,c),$t=!1,g=t.memoizedState,l.state=g,oi(t,n,l,i);var M=t.memoizedState;s!==k||g!==M||Ae.current||$t?(typeof F=="function"&&(Jo(t,r,F,n),M=t.memoizedState),(y=$t||Hs(t,r,y,n,g,M,c)||!1)?(w||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,M,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,M,c)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=M),l.props=n,l.state=M,l.context=c,n=y):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),n=!1)}return ia(e,t,r,n,a,i)}function ia(e,t,r,n,i,a){rc(e,t);var l=(t.flags&128)!==0;if(!n&&!l)return i&&ss(t,r,!1),Ft(e,t,a);n=t.stateNode,Id.current=t;var s=l&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&l?(t.child=Fr(t,e.child,null,a),t.child=Fr(t,null,s,a)):Me(e,t,s,a),t.memoizedState=n.state,i&&ss(t,r,!0),t.child}function ic(e){var t=e.stateNode;t.pendingContext?as(e,t.pendingContext,t.pendingContext!==t.context):t.context&&as(e,t.context,!1),$o(e,t.containerInfo)}function oc(e,t,r,n,i){return Sr(),Io(i),t.flags|=256,Me(e,t,r,n),t.child}var oa={dehydrated:null,treeContext:null,retryLane:0};function aa(e){return{baseLanes:e,cachePool:null,transitions:null}}function ac(e,t,r){var n=t.pendingProps,i=ue.current,a=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),oe(ue,i&1),e===null)return Lo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=n.children,e=n.fallback,a?(n=t.mode,a=t.child,l={mode:"hidden",children:l},(n&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=l):a=Si(l,n,0,null),e=cr(e,n,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=aa(r),t.memoizedState=oa,e):la(t,l));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return Dd(e,t,l,n,s,i,r);if(a){a=n.fallback,l=t.mode,i=e.child,s=i.sibling;var c={mode:"hidden",children:n.children};return(l&1)===0&&t.child!==i?(n=t.child,n.childLanes=0,n.pendingProps=c,t.deletions=null):(n=Yt(i,c),n.subtreeFlags=i.subtreeFlags&14680064),s!==null?a=Yt(s,a):(a=cr(a,l,r,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,l=e.child.memoizedState,l=l===null?aa(r):{baseLanes:l.baseLanes|r,cachePool:null,transitions:l.transitions},a.memoizedState=l,a.childLanes=e.childLanes&~r,t.memoizedState=oa,n}return a=e.child,e=a.sibling,n=Yt(a,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function la(e,t){return t=Si({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function fi(e,t,r,n){return n!==null&&Io(n),Fr(t,e.child,null,r),e=la(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Dd(e,t,r,n,i,a,l){if(r)return t.flags&256?(t.flags&=-257,n=ta(Error(d(422))),fi(e,t,l,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,i=t.mode,n=Si({mode:"visible",children:n.children},i,0,null),a=cr(a,i,l,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,(t.mode&1)!==0&&Fr(t,e.child,null,l),t.child.memoizedState=aa(l),t.memoizedState=oa,a);if((t.mode&1)===0)return fi(e,t,l,null);if(i.data==="$!"){if(n=i.nextSibling&&i.nextSibling.dataset,n)var s=n.dgst;return n=s,a=Error(d(419)),n=ta(a,n,void 0),fi(e,t,l,n)}if(s=(l&e.childLanes)!==0,Oe||s){if(n=be,n!==null){switch(l&-l){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=(i&(n.suspendedLanes|l))!==0?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Nt(e,i),pt(n,e,i,-1))}return ja(),n=ta(Error(d(421))),fi(e,t,l,n)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Yd.bind(null,e),i._reactRetry=t,null):(e=a.treeContext,Ge=Rt(i.nextSibling),Ve=t,ce=!0,st=null,e!==null&&(Xe[qe++]=jt,Xe[qe++]=Ct,Xe[qe++]=er,jt=e.id,Ct=e.overflow,er=t),t=la(t,n.children),t.flags|=4096,t)}function lc(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Oo(e.return,t,r)}function sa(e,t,r,n,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=r,a.tailMode=i)}function sc(e,t,r){var n=t.pendingProps,i=n.revealOrder,a=n.tail;if(Me(e,t,n.children,r),n=ue.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&lc(e,r,t);else if(e.tag===19)lc(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(oe(ue,n),(t.mode&1)===0)t.memoizedState=null;else switch(i){case"forwards":for(r=t.child,i=null;r!==null;)e=r.alternate,e!==null&&ai(e)===null&&(i=r),r=r.sibling;r=i,r===null?(i=t.child,t.child=null):(i=r.sibling,r.sibling=null),sa(t,!1,i,r,a);break;case"backwards":for(r=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ai(e)===null){t.child=i;break}e=i.sibling,i.sibling=r,r=i,i=e}sa(t,!0,r,null,a);break;case"together":sa(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function mi(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ft(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),or|=t.lanes,(r&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,r=Yt(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=Yt(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Ad(e,t,r){switch(t.tag){case 3:ic(t),Sr();break;case 5:bs(t);break;case 1:Re(t.type)&&Xn(t);break;case 4:$o(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,i=t.memoizedProps.value;oe(ri,n._currentValue),n._currentValue=i;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(oe(ue,ue.current&1),t.flags|=128,null):(r&t.child.childLanes)!==0?ac(e,t,r):(oe(ue,ue.current&1),e=Ft(e,t,r),e!==null?e.sibling:null);oe(ue,ue.current&1);break;case 19:if(n=(r&t.childLanes)!==0,(e.flags&128)!==0){if(n)return sc(e,t,r);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),oe(ue,ue.current),n)break;return null;case 22:case 23:return t.lanes=0,tc(e,t,r)}return Ft(e,t,r)}var cc,ca,uc,dc;cc=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},ca=function(){},uc=function(e,t,r,n){var i=e.memoizedProps;if(i!==n){e=t.stateNode,nr(xt.current);var a=null;switch(r){case"input":i=Ri(e,i),n=Ri(e,n),a=[];break;case"select":i=_({},i,{value:void 0}),n=_({},n,{value:void 0}),a=[];break;case"textarea":i=Bi(e,i),n=Bi(e,n),a=[];break;default:typeof i.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Qn)}Wi(r,n);var l;r=null;for(y in i)if(!n.hasOwnProperty(y)&&i.hasOwnProperty(y)&&i[y]!=null)if(y==="style"){var s=i[y];for(l in s)s.hasOwnProperty(l)&&(r||(r={}),r[l]="")}else y!=="dangerouslySetInnerHTML"&&y!=="children"&&y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(b.hasOwnProperty(y)?a||(a=[]):(a=a||[]).push(y,null));for(y in n){var c=n[y];if(s=i!=null?i[y]:void 0,n.hasOwnProperty(y)&&c!==s&&(c!=null||s!=null))if(y==="style")if(s){for(l in s)!s.hasOwnProperty(l)||c&&c.hasOwnProperty(l)||(r||(r={}),r[l]="");for(l in c)c.hasOwnProperty(l)&&s[l]!==c[l]&&(r||(r={}),r[l]=c[l])}else r||(a||(a=[]),a.push(y,r)),r=c;else y==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,s=s?s.__html:void 0,c!=null&&s!==c&&(a=a||[]).push(y,c)):y==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(y,""+c):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&(b.hasOwnProperty(y)?(c!=null&&y==="onScroll"&&ae("scroll",e),a||s===c||(a=[])):(a=a||[]).push(y,c))}r&&(a=a||[]).push("style",r);var y=a;(t.updateQueue=y)&&(t.flags|=4)}},dc=function(e,t,r,n){r!==n&&(t.flags|=4)};function yn(e,t){if(!ce)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function ze(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags&14680064,n|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function Rd(e,t,r){var n=t.pendingProps;switch(_o(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ze(t),null;case 1:return Re(t.type)&&Kn(),ze(t),null;case 3:return n=t.stateNode,Pr(),le(Ae),le(Fe),Ho(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ei(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,st!==null&&(wa(st),st=null))),ca(e,t),ze(t),null;case 5:Wo(t);var i=nr(dn.current);if(r=t.type,e!==null&&t.stateNode!=null)uc(e,t,r,n,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(d(166));return ze(t),null}if(e=nr(xt.current),ei(t)){n=t.stateNode,r=t.type;var a=t.memoizedProps;switch(n[yt]=t,n[an]=a,e=(t.mode&1)!==0,r){case"dialog":ae("cancel",n),ae("close",n);break;case"iframe":case"object":case"embed":ae("load",n);break;case"video":case"audio":for(i=0;i<rn.length;i++)ae(rn[i],n);break;case"source":ae("error",n);break;case"img":case"image":case"link":ae("error",n),ae("load",n);break;case"details":ae("toggle",n);break;case"input":Va(n,a),ae("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},ae("invalid",n);break;case"textarea":Ya(n,a),ae("invalid",n)}Wi(r,a),i=null;for(var l in a)if(a.hasOwnProperty(l)){var s=a[l];l==="children"?typeof s=="string"?n.textContent!==s&&(a.suppressHydrationWarning!==!0&&Gn(n.textContent,s,e),i=["children",s]):typeof s=="number"&&n.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&Gn(n.textContent,s,e),i=["children",""+s]):b.hasOwnProperty(l)&&s!=null&&l==="onScroll"&&ae("scroll",n)}switch(r){case"input":jn(n),Qa(n,a,!0);break;case"textarea":jn(n),Xa(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=Qn)}n=i,t.updateQueue=n,n!==null&&(t.flags|=4)}else{l=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=qa(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=l.createElement(r,{is:n.is}):(e=l.createElement(r),r==="select"&&(l=e,n.multiple?l.multiple=!0:n.size&&(l.size=n.size))):e=l.createElementNS(e,r),e[yt]=t,e[an]=n,cc(e,t,!1,!1),t.stateNode=e;e:{switch(l=Ui(r,n),r){case"dialog":ae("cancel",e),ae("close",e),i=n;break;case"iframe":case"object":case"embed":ae("load",e),i=n;break;case"video":case"audio":for(i=0;i<rn.length;i++)ae(rn[i],e);i=n;break;case"source":ae("error",e),i=n;break;case"img":case"image":case"link":ae("error",e),ae("load",e),i=n;break;case"details":ae("toggle",e),i=n;break;case"input":Va(e,n),i=Ri(e,n),ae("invalid",e);break;case"option":i=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},i=_({},n,{value:void 0}),ae("invalid",e);break;case"textarea":Ya(e,n),i=Bi(e,n),ae("invalid",e);break;default:i=n}Wi(r,i),s=i;for(a in s)if(s.hasOwnProperty(a)){var c=s[a];a==="style"?el(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Za(e,c)):a==="children"?typeof c=="string"?(r!=="textarea"||c!=="")&&Rr(e,c):typeof c=="number"&&Rr(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(b.hasOwnProperty(a)?c!=null&&a==="onScroll"&&ae("scroll",e):c!=null&&nt(e,a,c,l))}switch(r){case"input":jn(e),Qa(e,n,!1);break;case"textarea":jn(e),Xa(e);break;case"option":n.value!=null&&e.setAttribute("value",""+ee(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?dr(e,!!n.multiple,a,!1):n.defaultValue!=null&&dr(e,!!n.multiple,n.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Qn)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ze(t),null;case 6:if(e&&t.stateNode!=null)dc(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(r=nr(dn.current),nr(xt.current),ei(t)){if(n=t.stateNode,r=t.memoizedProps,n[yt]=t,(a=n.nodeValue!==r)&&(e=Ve,e!==null))switch(e.tag){case 3:Gn(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Gn(n.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[yt]=t,t.stateNode=n}return ze(t),null;case 13:if(le(ue),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ce&&Ge!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ms(),Sr(),t.flags|=98560,a=!1;else if(a=ei(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(d(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(d(317));a[yt]=t}else Sr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ze(t),a=!1}else st!==null&&(wa(st),st=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ue.current&1)!==0?ve===0&&(ve=3):ja())),t.updateQueue!==null&&(t.flags|=4),ze(t),null);case 4:return Pr(),ca(e,t),e===null&&nn(t.stateNode.containerInfo),ze(t),null;case 10:return Ro(t.type._context),ze(t),null;case 17:return Re(t.type)&&Kn(),ze(t),null;case 19:if(le(ue),a=t.memoizedState,a===null)return ze(t),null;if(n=(t.flags&128)!==0,l=a.rendering,l===null)if(n)yn(a,!1);else{if(ve!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=ai(e),l!==null){for(t.flags|=128,yn(a,!1),n=l.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)a=r,e=n,a.flags&=14680066,l=a.alternate,l===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,a.type=l.type,e=l.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return oe(ue,ue.current&1|2),t.child}e=e.sibling}a.tail!==null&&he()>Ir&&(t.flags|=128,n=!0,yn(a,!1),t.lanes=4194304)}else{if(!n)if(e=ai(l),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),yn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!l.alternate&&!ce)return ze(t),null}else 2*he()-a.renderingStartTime>Ir&&r!==1073741824&&(t.flags|=128,n=!0,yn(a,!1),t.lanes=4194304);a.isBackwards?(l.sibling=t.child,t.child=l):(r=a.last,r!==null?r.sibling=l:t.child=l,a.last=l)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=he(),t.sibling=null,r=ue.current,oe(ue,n?r&1|2:r&1),t):(ze(t),null);case 22:case 23:return ba(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(Qe&1073741824)!==0&&(ze(t),t.subtreeFlags&6&&(t.flags|=8192)):ze(t),null;case 24:return null;case 25:return null}throw Error(d(156,t.tag))}function Od(e,t){switch(_o(t),t.tag){case 1:return Re(t.type)&&Kn(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Pr(),le(Ae),le(Fe),Ho(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Wo(t),null;case 13:if(le(ue),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));Sr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return le(ue),null;case 4:return Pr(),null;case 10:return Ro(t.type._context),null;case 22:case 23:return ba(),null;case 24:return null;default:return null}}var hi=!1,Pe=!1,Td=typeof WeakSet=="function"?WeakSet:Set,P=null;function Mr(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){me(e,t,n)}else r.current=null}function ua(e,t,r){try{r()}catch(n){me(e,t,n)}}var pc=!1;function Bd(e,t){if(bo=Dn,e=Hl(),mo(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var i=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var l=0,s=-1,c=-1,y=0,w=0,k=e,g=null;t:for(;;){for(var F;k!==r||i!==0&&k.nodeType!==3||(s=l+i),k!==a||n!==0&&k.nodeType!==3||(c=l+n),k.nodeType===3&&(l+=k.nodeValue.length),(F=k.firstChild)!==null;)g=k,k=F;for(;;){if(k===e)break t;if(g===r&&++y===i&&(s=l),g===a&&++w===n&&(c=l),(F=k.nextSibling)!==null)break;k=g,g=k.parentNode}k=F}r=s===-1||c===-1?null:{start:s,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(jo={focusedElem:e,selectionRange:r},Dn=!1,P=t;P!==null;)if(t=P,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,P=e;else for(;P!==null;){t=P;try{var M=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(M!==null){var L=M.memoizedProps,ye=M.memoizedState,m=t.stateNode,u=m.getSnapshotBeforeUpdate(t.elementType===t.type?L:ct(t.type,L),ye);m.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(d(163))}}catch(j){me(t,t.return,j)}if(e=t.sibling,e!==null){e.return=t.return,P=e;break}P=t.return}return M=pc,pc=!1,M}function xn(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var i=n=n.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&ua(t,r,a)}i=i.next}while(i!==n)}}function yi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function da(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function fc(e){var t=e.alternate;t!==null&&(e.alternate=null,fc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[yt],delete t[an],delete t[Fo],delete t[bd],delete t[jd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function mc(e){return e.tag===5||e.tag===3||e.tag===4}function hc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||mc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pa(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Qn));else if(n!==4&&(e=e.child,e!==null))for(pa(e,t,r),e=e.sibling;e!==null;)pa(e,t,r),e=e.sibling}function fa(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(fa(e,t,r),e=e.sibling;e!==null;)fa(e,t,r),e=e.sibling}var Ce=null,ut=!1;function Ut(e,t,r){for(r=r.child;r!==null;)yc(e,t,r),r=r.sibling}function yc(e,t,r){if(ht&&typeof ht.onCommitFiberUnmount=="function")try{ht.onCommitFiberUnmount(zn,r)}catch{}switch(r.tag){case 5:Pe||Mr(r,t);case 6:var n=Ce,i=ut;Ce=null,Ut(e,t,r),Ce=n,ut=i,Ce!==null&&(ut?(e=Ce,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Ce.removeChild(r.stateNode));break;case 18:Ce!==null&&(ut?(e=Ce,r=r.stateNode,e.nodeType===8?So(e.parentNode,r):e.nodeType===1&&So(e,r),Yr(e)):So(Ce,r.stateNode));break;case 4:n=Ce,i=ut,Ce=r.stateNode.containerInfo,ut=!0,Ut(e,t,r),Ce=n,ut=i;break;case 0:case 11:case 14:case 15:if(!Pe&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){i=n=n.next;do{var a=i,l=a.destroy;a=a.tag,l!==void 0&&((a&2)!==0||(a&4)!==0)&&ua(r,t,l),i=i.next}while(i!==n)}Ut(e,t,r);break;case 1:if(!Pe&&(Mr(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(s){me(r,t,s)}Ut(e,t,r);break;case 21:Ut(e,t,r);break;case 22:r.mode&1?(Pe=(n=Pe)||r.memoizedState!==null,Ut(e,t,r),Pe=n):Ut(e,t,r);break;default:Ut(e,t,r)}}function xc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Td),t.forEach(function(n){var i=Kd.bind(null,e,n);r.has(n)||(r.add(n),n.then(i,i))})}}function dt(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var i=r[n];try{var a=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 5:Ce=s.stateNode,ut=!1;break e;case 3:Ce=s.stateNode.containerInfo,ut=!0;break e;case 4:Ce=s.stateNode.containerInfo,ut=!0;break e}s=s.return}if(Ce===null)throw Error(d(160));yc(a,l,i),Ce=null,ut=!1;var c=i.alternate;c!==null&&(c.return=null),i.return=null}catch(y){me(i,t,y)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)gc(t,e),t=t.sibling}function gc(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(dt(t,e),vt(e),n&4){try{xn(3,e,e.return),yi(3,e)}catch(L){me(e,e.return,L)}try{xn(5,e,e.return)}catch(L){me(e,e.return,L)}}break;case 1:dt(t,e),vt(e),n&512&&r!==null&&Mr(r,r.return);break;case 5:if(dt(t,e),vt(e),n&512&&r!==null&&Mr(r,r.return),e.flags&32){var i=e.stateNode;try{Rr(i,"")}catch(L){me(e,e.return,L)}}if(n&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,l=r!==null?r.memoizedProps:a,s=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&Ga(i,a),Ui(s,l);var y=Ui(s,a);for(l=0;l<c.length;l+=2){var w=c[l],k=c[l+1];w==="style"?el(i,k):w==="dangerouslySetInnerHTML"?Za(i,k):w==="children"?Rr(i,k):nt(i,w,k,y)}switch(s){case"input":Oi(i,a);break;case"textarea":Ka(i,a);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var F=a.value;F!=null?dr(i,!!a.multiple,F,!1):g!==!!a.multiple&&(a.defaultValue!=null?dr(i,!!a.multiple,a.defaultValue,!0):dr(i,!!a.multiple,a.multiple?[]:"",!1))}i[an]=a}catch(L){me(e,e.return,L)}}break;case 6:if(dt(t,e),vt(e),n&4){if(e.stateNode===null)throw Error(d(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(L){me(e,e.return,L)}}break;case 3:if(dt(t,e),vt(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{Yr(t.containerInfo)}catch(L){me(e,e.return,L)}break;case 4:dt(t,e),vt(e);break;case 13:dt(t,e),vt(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(ya=he())),n&4&&xc(e);break;case 22:if(w=r!==null&&r.memoizedState!==null,e.mode&1?(Pe=(y=Pe)||w,dt(t,e),Pe=y):dt(t,e),vt(e),n&8192){if(y=e.memoizedState!==null,(e.stateNode.isHidden=y)&&!w&&(e.mode&1)!==0)for(P=e,w=e.child;w!==null;){for(k=P=w;P!==null;){switch(g=P,F=g.child,g.tag){case 0:case 11:case 14:case 15:xn(4,g,g.return);break;case 1:Mr(g,g.return);var M=g.stateNode;if(typeof M.componentWillUnmount=="function"){n=g,r=g.return;try{t=n,M.props=t.memoizedProps,M.state=t.memoizedState,M.componentWillUnmount()}catch(L){me(n,r,L)}}break;case 5:Mr(g,g.return);break;case 22:if(g.memoizedState!==null){kc(k);continue}}F!==null?(F.return=g,P=F):kc(k)}w=w.sibling}e:for(w=null,k=e;;){if(k.tag===5){if(w===null){w=k;try{i=k.stateNode,y?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=k.stateNode,c=k.memoizedProps.style,l=c!=null&&c.hasOwnProperty("display")?c.display:null,s.style.display=Ja("display",l))}catch(L){me(e,e.return,L)}}}else if(k.tag===6){if(w===null)try{k.stateNode.nodeValue=y?"":k.memoizedProps}catch(L){me(e,e.return,L)}}else if((k.tag!==22&&k.tag!==23||k.memoizedState===null||k===e)&&k.child!==null){k.child.return=k,k=k.child;continue}if(k===e)break e;for(;k.sibling===null;){if(k.return===null||k.return===e)break e;w===k&&(w=null),k=k.return}w===k&&(w=null),k.sibling.return=k.return,k=k.sibling}}break;case 19:dt(t,e),vt(e),n&4&&xc(e);break;case 21:break;default:dt(t,e),vt(e)}}function vt(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(mc(r)){var n=r;break e}r=r.return}throw Error(d(160))}switch(n.tag){case 5:var i=n.stateNode;n.flags&32&&(Rr(i,""),n.flags&=-33);var a=hc(e);fa(e,a,i);break;case 3:case 4:var l=n.stateNode.containerInfo,s=hc(e);pa(e,s,l);break;default:throw Error(d(161))}}catch(c){me(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function $d(e,t,r){P=e,vc(e)}function vc(e,t,r){for(var n=(e.mode&1)!==0;P!==null;){var i=P,a=i.child;if(i.tag===22&&n){var l=i.memoizedState!==null||hi;if(!l){var s=i.alternate,c=s!==null&&s.memoizedState!==null||Pe;s=hi;var y=Pe;if(hi=l,(Pe=c)&&!y)for(P=i;P!==null;)l=P,c=l.child,l.tag===22&&l.memoizedState!==null?bc(i):c!==null?(c.return=l,P=c):bc(i);for(;a!==null;)P=a,vc(a),a=a.sibling;P=i,hi=s,Pe=y}wc(e)}else(i.subtreeFlags&8772)!==0&&a!==null?(a.return=i,P=a):wc(e)}}function wc(e){for(;P!==null;){var t=P;if((t.flags&8772)!==0){var r=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Pe||yi(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Pe)if(r===null)n.componentDidMount();else{var i=t.elementType===t.type?r.memoizedProps:ct(t.type,r.memoizedProps);n.componentDidUpdate(i,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&ks(t,a,n);break;case 3:var l=t.updateQueue;if(l!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}ks(t,l,r)}break;case 5:var s=t.stateNode;if(r===null&&t.flags&4){r=s;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&r.focus();break;case"img":c.src&&(r.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var y=t.alternate;if(y!==null){var w=y.memoizedState;if(w!==null){var k=w.dehydrated;k!==null&&Yr(k)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(d(163))}Pe||t.flags&512&&da(t)}catch(g){me(t,t.return,g)}}if(t===e){P=null;break}if(r=t.sibling,r!==null){r.return=t.return,P=r;break}P=t.return}}function kc(e){for(;P!==null;){var t=P;if(t===e){P=null;break}var r=t.sibling;if(r!==null){r.return=t.return,P=r;break}P=t.return}}function bc(e){for(;P!==null;){var t=P;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{yi(4,t)}catch(c){me(t,r,c)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var i=t.return;try{n.componentDidMount()}catch(c){me(t,i,c)}}var a=t.return;try{da(t)}catch(c){me(t,a,c)}break;case 5:var l=t.return;try{da(t)}catch(c){me(t,l,c)}}}catch(c){me(t,t.return,c)}if(t===e){P=null;break}var s=t.sibling;if(s!==null){s.return=t.return,P=s;break}P=t.return}}var Wd=Math.ceil,xi=Se.ReactCurrentDispatcher,ma=Se.ReactCurrentOwner,et=Se.ReactCurrentBatchConfig,Y=0,be=null,xe=null,Ne=0,Qe=0,Lr=Ot(0),ve=0,gn=null,or=0,gi=0,ha=0,vn=null,Te=null,ya=0,Ir=1/0,Et=null,vi=!1,xa=null,Ht=null,wi=!1,Vt=null,ki=0,wn=0,ga=null,bi=-1,ji=0;function Le(){return(Y&6)!==0?he():bi!==-1?bi:bi=he()}function Gt(e){return(e.mode&1)===0?1:(Y&2)!==0&&Ne!==0?Ne&-Ne:Nd.transition!==null?(ji===0&&(ji=hl()),ji):(e=te,e!==0||(e=window.event,e=e===void 0?16:Cl(e.type)),e)}function pt(e,t,r,n){if(50<wn)throw wn=0,ga=null,Error(d(185));Ur(e,r,n),((Y&2)===0||e!==be)&&(e===be&&((Y&2)===0&&(gi|=r),ve===4&&Qt(e,Ne)),Be(e,n),r===1&&Y===0&&(t.mode&1)===0&&(Ir=he()+500,qn&&Bt()))}function Be(e,t){var r=e.callbackNode;Nu(e,t);var n=Mn(e,e===be?Ne:0);if(n===0)r!==null&&pl(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&pl(r),t===1)e.tag===0?Cd(Cc.bind(null,e)):cs(Cc.bind(null,e)),wd(function(){(Y&6)===0&&Bt()}),r=null;else{switch(yl(n)){case 1:r=Xi;break;case 4:r=fl;break;case 16:r=En;break;case 536870912:r=ml;break;default:r=En}r=Mc(r,jc.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function jc(e,t){if(bi=-1,ji=0,(Y&6)!==0)throw Error(d(327));var r=e.callbackNode;if(Dr()&&e.callbackNode!==r)return null;var n=Mn(e,e===be?Ne:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Ci(e,n);else{t=n;var i=Y;Y|=2;var a=Sc();(be!==e||Ne!==t)&&(Et=null,Ir=he()+500,lr(e,t));do try{Vd();break}catch(s){Nc(e,s)}while(!0);Ao(),xi.current=a,Y=i,xe!==null?t=0:(be=null,Ne=0,t=ve)}if(t!==0){if(t===2&&(i=qi(e),i!==0&&(n=i,t=va(e,i))),t===1)throw r=gn,lr(e,0),Qt(e,n),Be(e,he()),r;if(t===6)Qt(e,n);else{if(i=e.current.alternate,(n&30)===0&&!Ud(i)&&(t=Ci(e,n),t===2&&(a=qi(e),a!==0&&(n=a,t=va(e,a))),t===1))throw r=gn,lr(e,0),Qt(e,n),Be(e,he()),r;switch(e.finishedWork=i,e.finishedLanes=n,t){case 0:case 1:throw Error(d(345));case 2:sr(e,Te,Et);break;case 3:if(Qt(e,n),(n&130023424)===n&&(t=ya+500-he(),10<t)){if(Mn(e,0)!==0)break;if(i=e.suspendedLanes,(i&n)!==n){Le(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=No(sr.bind(null,e,Te,Et),t);break}sr(e,Te,Et);break;case 4:if(Qt(e,n),(n&4194240)===n)break;for(t=e.eventTimes,i=-1;0<n;){var l=31-at(n);a=1<<l,l=t[l],l>i&&(i=l),n&=~a}if(n=i,n=he()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Wd(n/1960))-n,10<n){e.timeoutHandle=No(sr.bind(null,e,Te,Et),n);break}sr(e,Te,Et);break;case 5:sr(e,Te,Et);break;default:throw Error(d(329))}}}return Be(e,he()),e.callbackNode===r?jc.bind(null,e):null}function va(e,t){var r=vn;return e.current.memoizedState.isDehydrated&&(lr(e,t).flags|=256),e=Ci(e,t),e!==2&&(t=Te,Te=r,t!==null&&wa(t)),e}function wa(e){Te===null?Te=e:Te.push.apply(Te,e)}function Ud(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var i=r[n],a=i.getSnapshot;i=i.value;try{if(!lt(a(),i))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Qt(e,t){for(t&=~ha,t&=~gi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-at(t),n=1<<r;e[r]=-1,t&=~n}}function Cc(e){if((Y&6)!==0)throw Error(d(327));Dr();var t=Mn(e,0);if((t&1)===0)return Be(e,he()),null;var r=Ci(e,t);if(e.tag!==0&&r===2){var n=qi(e);n!==0&&(t=n,r=va(e,n))}if(r===1)throw r=gn,lr(e,0),Qt(e,t),Be(e,he()),r;if(r===6)throw Error(d(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,sr(e,Te,Et),Be(e,he()),null}function ka(e,t){var r=Y;Y|=1;try{return e(t)}finally{Y=r,Y===0&&(Ir=he()+500,qn&&Bt())}}function ar(e){Vt!==null&&Vt.tag===0&&(Y&6)===0&&Dr();var t=Y;Y|=1;var r=et.transition,n=te;try{if(et.transition=null,te=1,e)return e()}finally{te=n,et.transition=r,Y=t,(Y&6)===0&&Bt()}}function ba(){Qe=Lr.current,le(Lr)}function lr(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,vd(r)),xe!==null)for(r=xe.return;r!==null;){var n=r;switch(_o(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Kn();break;case 3:Pr(),le(Ae),le(Fe),Ho();break;case 5:Wo(n);break;case 4:Pr();break;case 13:le(ue);break;case 19:le(ue);break;case 10:Ro(n.type._context);break;case 22:case 23:ba()}r=r.return}if(be=e,xe=e=Yt(e.current,null),Ne=Qe=t,ve=0,gn=null,ha=gi=or=0,Te=vn=null,rr!==null){for(t=0;t<rr.length;t++)if(r=rr[t],n=r.interleaved,n!==null){r.interleaved=null;var i=n.next,a=r.pending;if(a!==null){var l=a.next;a.next=i,n.next=l}r.pending=n}rr=null}return e}function Nc(e,t){do{var r=xe;try{if(Ao(),li.current=di,si){for(var n=de.memoizedState;n!==null;){var i=n.queue;i!==null&&(i.pending=null),n=n.next}si=!1}if(ir=0,ke=ge=de=null,pn=!1,fn=0,ma.current=null,r===null||r.return===null){ve=1,gn=t,xe=null;break}e:{var a=e,l=r.return,s=r,c=t;if(t=Ne,s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var y=c,w=s,k=w.tag;if((w.mode&1)===0&&(k===0||k===11||k===15)){var g=w.alternate;g?(w.updateQueue=g.updateQueue,w.memoizedState=g.memoizedState,w.lanes=g.lanes):(w.updateQueue=null,w.memoizedState=null)}var F=Xs(l);if(F!==null){F.flags&=-257,qs(F,l,s,a,t),F.mode&1&&Ks(a,y,t),t=F,c=y;var M=t.updateQueue;if(M===null){var L=new Set;L.add(c),t.updateQueue=L}else M.add(c);break e}else{if((t&1)===0){Ks(a,y,t),ja();break e}c=Error(d(426))}}else if(ce&&s.mode&1){var ye=Xs(l);if(ye!==null){(ye.flags&65536)===0&&(ye.flags|=256),qs(ye,l,s,a,t),Io(_r(c,s));break e}}a=c=_r(c,s),ve!==4&&(ve=2),vn===null?vn=[a]:vn.push(a),a=l;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var m=Qs(a,c,t);ws(a,m);break e;case 1:s=c;var u=a.type,h=a.stateNode;if((a.flags&128)===0&&(typeof u.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Ht===null||!Ht.has(h)))){a.flags|=65536,t&=-t,a.lanes|=t;var j=Ys(a,s,t);ws(a,j);break e}}a=a.return}while(a!==null)}Ec(r)}catch(I){t=I,xe===r&&r!==null&&(xe=r=r.return);continue}break}while(!0)}function Sc(){var e=xi.current;return xi.current=di,e===null?di:e}function ja(){(ve===0||ve===3||ve===2)&&(ve=4),be===null||(or&268435455)===0&&(gi&268435455)===0||Qt(be,Ne)}function Ci(e,t){var r=Y;Y|=2;var n=Sc();(be!==e||Ne!==t)&&(Et=null,lr(e,t));do try{Hd();break}catch(i){Nc(e,i)}while(!0);if(Ao(),Y=r,xi.current=n,xe!==null)throw Error(d(261));return be=null,Ne=0,ve}function Hd(){for(;xe!==null;)Fc(xe)}function Vd(){for(;xe!==null&&!yu();)Fc(xe)}function Fc(e){var t=_c(e.alternate,e,Qe);e.memoizedProps=e.pendingProps,t===null?Ec(e):xe=t,ma.current=null}function Ec(e){var t=e;do{var r=t.alternate;if(e=t.return,(t.flags&32768)===0){if(r=Rd(r,t,Qe),r!==null){xe=r;return}}else{if(r=Od(r,t),r!==null){r.flags&=32767,xe=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ve=6,xe=null;return}}if(t=t.sibling,t!==null){xe=t;return}xe=t=e}while(t!==null);ve===0&&(ve=5)}function sr(e,t,r){var n=te,i=et.transition;try{et.transition=null,te=1,Gd(e,t,r,n)}finally{et.transition=i,te=n}return null}function Gd(e,t,r,n){do Dr();while(Vt!==null);if((Y&6)!==0)throw Error(d(327));r=e.finishedWork;var i=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(d(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(Su(e,a),e===be&&(xe=be=null,Ne=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||wi||(wi=!0,Mc(En,function(){return Dr(),null})),a=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||a){a=et.transition,et.transition=null;var l=te;te=1;var s=Y;Y|=4,ma.current=null,Bd(e,r),gc(r,e),pd(jo),Dn=!!bo,jo=bo=null,e.current=r,$d(r),xu(),Y=s,te=l,et.transition=a}else e.current=r;if(wi&&(wi=!1,Vt=e,ki=i),a=e.pendingLanes,a===0&&(Ht=null),wu(r.stateNode),Be(e,he()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)i=t[r],n(i.value,{componentStack:i.stack,digest:i.digest});if(vi)throw vi=!1,e=xa,xa=null,e;return(ki&1)!==0&&e.tag!==0&&Dr(),a=e.pendingLanes,(a&1)!==0?e===ga?wn++:(wn=0,ga=e):wn=0,Bt(),null}function Dr(){if(Vt!==null){var e=yl(ki),t=et.transition,r=te;try{if(et.transition=null,te=16>e?16:e,Vt===null)var n=!1;else{if(e=Vt,Vt=null,ki=0,(Y&6)!==0)throw Error(d(331));var i=Y;for(Y|=4,P=e.current;P!==null;){var a=P,l=a.child;if((P.flags&16)!==0){var s=a.deletions;if(s!==null){for(var c=0;c<s.length;c++){var y=s[c];for(P=y;P!==null;){var w=P;switch(w.tag){case 0:case 11:case 15:xn(8,w,a)}var k=w.child;if(k!==null)k.return=w,P=k;else for(;P!==null;){w=P;var g=w.sibling,F=w.return;if(fc(w),w===y){P=null;break}if(g!==null){g.return=F,P=g;break}P=F}}}var M=a.alternate;if(M!==null){var L=M.child;if(L!==null){M.child=null;do{var ye=L.sibling;L.sibling=null,L=ye}while(L!==null)}}P=a}}if((a.subtreeFlags&2064)!==0&&l!==null)l.return=a,P=l;else e:for(;P!==null;){if(a=P,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:xn(9,a,a.return)}var m=a.sibling;if(m!==null){m.return=a.return,P=m;break e}P=a.return}}var u=e.current;for(P=u;P!==null;){l=P;var h=l.child;if((l.subtreeFlags&2064)!==0&&h!==null)h.return=l,P=h;else e:for(l=u;P!==null;){if(s=P,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:yi(9,s)}}catch(I){me(s,s.return,I)}if(s===l){P=null;break e}var j=s.sibling;if(j!==null){j.return=s.return,P=j;break e}P=s.return}}if(Y=i,Bt(),ht&&typeof ht.onPostCommitFiberRoot=="function")try{ht.onPostCommitFiberRoot(zn,e)}catch{}n=!0}return n}finally{te=r,et.transition=t}}return!1}function zc(e,t,r){t=_r(r,t),t=Qs(e,t,1),e=Wt(e,t,1),t=Le(),e!==null&&(Ur(e,1,t),Be(e,t))}function me(e,t,r){if(e.tag===3)zc(e,e,r);else for(;t!==null;){if(t.tag===3){zc(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ht===null||!Ht.has(n))){e=_r(r,e),e=Ys(t,e,1),t=Wt(t,e,1),e=Le(),t!==null&&(Ur(t,1,e),Be(t,e));break}}t=t.return}}function Qd(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=Le(),e.pingedLanes|=e.suspendedLanes&r,be===e&&(Ne&r)===r&&(ve===4||ve===3&&(Ne&130023424)===Ne&&500>he()-ya?lr(e,0):ha|=r),Be(e,t)}function Pc(e,t){t===0&&((e.mode&1)===0?t=1:(t=_n,_n<<=1,(_n&130023424)===0&&(_n=4194304)));var r=Le();e=Nt(e,t),e!==null&&(Ur(e,t,r),Be(e,r))}function Yd(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Pc(e,r)}function Kd(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(r=i.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(d(314))}n!==null&&n.delete(t),Pc(e,r)}var _c;_c=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ae.current)Oe=!0;else{if((e.lanes&r)===0&&(t.flags&128)===0)return Oe=!1,Ad(e,t,r);Oe=(e.flags&131072)!==0}else Oe=!1,ce&&(t.flags&1048576)!==0&&us(t,Jn,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;mi(e,t),e=t.pendingProps;var i=jr(t,Fe.current);zr(t,r),i=Qo(null,t,n,e,i,r);var a=Yo();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Re(n)?(a=!0,Xn(t)):a=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Bo(t),i.updater=pi,t.stateNode=i,i._reactInternals=t,ea(t,n,e,r),t=ia(null,t,n,!0,a,r)):(t.tag=0,ce&&a&&Po(t),Me(null,t,i,r),t=t.child),t;case 16:n=t.elementType;e:{switch(mi(e,t),e=t.pendingProps,i=n._init,n=i(n._payload),t.type=n,i=t.tag=qd(n),e=ct(n,e),i){case 0:t=na(null,t,n,e,r);break e;case 1:t=nc(null,t,n,e,r);break e;case 11:t=Zs(null,t,n,e,r);break e;case 14:t=Js(null,t,n,ct(n.type,e),r);break e}throw Error(d(306,n,""))}return t;case 0:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:ct(n,i),na(e,t,n,i,r);case 1:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:ct(n,i),nc(e,t,n,i,r);case 3:e:{if(ic(t),e===null)throw Error(d(387));n=t.pendingProps,a=t.memoizedState,i=a.element,vs(e,t),oi(t,n,null,r);var l=t.memoizedState;if(n=l.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){i=_r(Error(d(423)),t),t=oc(e,t,n,r,i);break e}else if(n!==i){i=_r(Error(d(424)),t),t=oc(e,t,n,r,i);break e}else for(Ge=Rt(t.stateNode.containerInfo.firstChild),Ve=t,ce=!0,st=null,r=xs(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Sr(),n===i){t=Ft(e,t,r);break e}Me(e,t,n,r)}t=t.child}return t;case 5:return bs(t),e===null&&Lo(t),n=t.type,i=t.pendingProps,a=e!==null?e.memoizedProps:null,l=i.children,Co(n,i)?l=null:a!==null&&Co(n,a)&&(t.flags|=32),rc(e,t),Me(e,t,l,r),t.child;case 6:return e===null&&Lo(t),null;case 13:return ac(e,t,r);case 4:return $o(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Fr(t,null,n,r):Me(e,t,n,r),t.child;case 11:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:ct(n,i),Zs(e,t,n,i,r);case 7:return Me(e,t,t.pendingProps,r),t.child;case 8:return Me(e,t,t.pendingProps.children,r),t.child;case 12:return Me(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,i=t.pendingProps,a=t.memoizedProps,l=i.value,oe(ri,n._currentValue),n._currentValue=l,a!==null)if(lt(a.value,l)){if(a.children===i.children&&!Ae.current){t=Ft(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){l=a.child;for(var c=s.firstContext;c!==null;){if(c.context===n){if(a.tag===1){c=St(-1,r&-r),c.tag=2;var y=a.updateQueue;if(y!==null){y=y.shared;var w=y.pending;w===null?c.next=c:(c.next=w.next,w.next=c),y.pending=c}}a.lanes|=r,c=a.alternate,c!==null&&(c.lanes|=r),Oo(a.return,r,t),s.lanes|=r;break}c=c.next}}else if(a.tag===10)l=a.type===t.type?null:a.child;else if(a.tag===18){if(l=a.return,l===null)throw Error(d(341));l.lanes|=r,s=l.alternate,s!==null&&(s.lanes|=r),Oo(l,r,t),l=a.sibling}else l=a.child;if(l!==null)l.return=a;else for(l=a;l!==null;){if(l===t){l=null;break}if(a=l.sibling,a!==null){a.return=l.return,l=a;break}l=l.return}a=l}Me(e,t,i.children,r),t=t.child}return t;case 9:return i=t.type,n=t.pendingProps.children,zr(t,r),i=Ze(i),n=n(i),t.flags|=1,Me(e,t,n,r),t.child;case 14:return n=t.type,i=ct(n,t.pendingProps),i=ct(n.type,i),Js(e,t,n,i,r);case 15:return ec(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:ct(n,i),mi(e,t),t.tag=1,Re(n)?(e=!0,Xn(t)):e=!1,zr(t,r),Vs(t,n,i),ea(t,n,i,r),ia(null,t,n,!0,e,r);case 19:return sc(e,t,r);case 22:return tc(e,t,r)}throw Error(d(156,t.tag))};function Mc(e,t){return dl(e,t)}function Xd(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function tt(e,t,r,n){return new Xd(e,t,r,n)}function Ca(e){return e=e.prototype,!(!e||!e.isReactComponent)}function qd(e){if(typeof e=="function")return Ca(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ft)return 11;if(e===mt)return 14}return 2}function Yt(e,t){var r=e.alternate;return r===null?(r=tt(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Ni(e,t,r,n,i,a){var l=2;if(n=e,typeof e=="function")Ca(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Ie:return cr(r.children,i,a,t);case Ke:l=8,i|=8;break;case Pt:return e=tt(12,r,t,i|2),e.elementType=Pt,e.lanes=a,e;case We:return e=tt(13,r,t,i),e.elementType=We,e.lanes=a,e;case ot:return e=tt(19,r,t,i),e.elementType=ot,e.lanes=a,e;case fe:return Si(r,i,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case wt:l=10;break e;case Xt:l=9;break e;case ft:l=11;break e;case mt:l=14;break e;case De:l=16,n=null;break e}throw Error(d(130,e==null?e:typeof e,""))}return t=tt(l,r,t,i),t.elementType=e,t.type=n,t.lanes=a,t}function cr(e,t,r,n){return e=tt(7,e,n,t),e.lanes=r,e}function Si(e,t,r,n){return e=tt(22,e,n,t),e.elementType=fe,e.lanes=r,e.stateNode={isHidden:!1},e}function Na(e,t,r){return e=tt(6,e,null,t),e.lanes=r,e}function Sa(e,t,r){return t=tt(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Zd(e,t,r,n,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zi(0),this.expirationTimes=Zi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zi(0),this.identifierPrefix=n,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Fa(e,t,r,n,i,a,l,s,c){return e=new Zd(e,t,r,s,c),t===1?(t=1,a===!0&&(t|=8)):t=0,a=tt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Bo(a),e}function Jd(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:_e,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function Lc(e){if(!e)return Tt;e=e._reactInternals;e:{if(qt(e)!==e||e.tag!==1)throw Error(d(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Re(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(d(171))}if(e.tag===1){var r=e.type;if(Re(r))return ls(e,r,t)}return t}function Ic(e,t,r,n,i,a,l,s,c){return e=Fa(r,n,!0,e,i,a,l,s,c),e.context=Lc(null),r=e.current,n=Le(),i=Gt(r),a=St(n,i),a.callback=t??null,Wt(r,a,i),e.current.lanes=i,Ur(e,i,n),Be(e,n),e}function Fi(e,t,r,n){var i=t.current,a=Le(),l=Gt(i);return r=Lc(r),t.context===null?t.context=r:t.pendingContext=r,t=St(a,l),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Wt(i,t,l),e!==null&&(pt(e,i,l,a),ii(e,i,l)),l}function Ei(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Dc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Ea(e,t){Dc(e,t),(e=e.alternate)&&Dc(e,t)}function ep(){return null}var Ac=typeof reportError=="function"?reportError:function(e){console.error(e)};function za(e){this._internalRoot=e}zi.prototype.render=za.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));Fi(e,t,null,null)},zi.prototype.unmount=za.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ar(function(){Fi(null,e,null,null)}),t[kt]=null}};function zi(e){this._internalRoot=e}zi.prototype.unstable_scheduleHydration=function(e){if(e){var t=vl();e={blockedOn:null,target:e,priority:t};for(var r=0;r<It.length&&t!==0&&t<It[r].priority;r++);It.splice(r,0,e),r===0&&bl(e)}};function Pa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Pi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Rc(){}function tp(e,t,r,n,i){if(i){if(typeof n=="function"){var a=n;n=function(){var y=Ei(l);a.call(y)}}var l=Ic(t,n,e,0,null,!1,!1,"",Rc);return e._reactRootContainer=l,e[kt]=l.current,nn(e.nodeType===8?e.parentNode:e),ar(),l}for(;i=e.lastChild;)e.removeChild(i);if(typeof n=="function"){var s=n;n=function(){var y=Ei(c);s.call(y)}}var c=Fa(e,0,!1,null,null,!1,!1,"",Rc);return e._reactRootContainer=c,e[kt]=c.current,nn(e.nodeType===8?e.parentNode:e),ar(function(){Fi(t,c,r,n)}),c}function _i(e,t,r,n,i){var a=r._reactRootContainer;if(a){var l=a;if(typeof i=="function"){var s=i;i=function(){var c=Ei(l);s.call(c)}}Fi(t,l,e,i)}else l=tp(r,t,e,i,n);return Ei(l)}xl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=Wr(t.pendingLanes);r!==0&&(Ji(t,r|1),Be(t,he()),(Y&6)===0&&(Ir=he()+500,Bt()))}break;case 13:ar(function(){var n=Nt(e,1);if(n!==null){var i=Le();pt(n,e,1,i)}}),Ea(e,1)}},eo=function(e){if(e.tag===13){var t=Nt(e,134217728);if(t!==null){var r=Le();pt(t,e,134217728,r)}Ea(e,134217728)}},gl=function(e){if(e.tag===13){var t=Gt(e),r=Nt(e,t);if(r!==null){var n=Le();pt(r,e,t,n)}Ea(e,t)}},vl=function(){return te},wl=function(e,t){var r=te;try{return te=e,t()}finally{te=r}},Gi=function(e,t,r){switch(t){case"input":if(Oi(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var i=Yn(n);if(!i)throw Error(d(90));Ha(n),Oi(n,i)}}}break;case"textarea":Ka(e,r);break;case"select":t=r.value,t!=null&&dr(e,!!r.multiple,t,!1)}},il=ka,ol=ar;var rp={usingClientEntryPoint:!1,Events:[ln,kr,Yn,rl,nl,ka]},kn={findFiberByHostInstance:Zt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},np={bundleType:kn.bundleType,version:kn.version,rendererPackageName:kn.rendererPackageName,rendererConfig:kn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Se.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=cl(e),e===null?null:e.stateNode},findFiberByHostInstance:kn.findFiberByHostInstance||ep,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Mi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Mi.isDisabled&&Mi.supportsFiber)try{zn=Mi.inject(np),ht=Mi}catch{}}return $e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rp,$e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pa(t))throw Error(d(200));return Jd(e,t,null,r)},$e.createRoot=function(e,t){if(!Pa(e))throw Error(d(299));var r=!1,n="",i=Ac;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Fa(e,1,!1,null,null,r,!1,n,i),e[kt]=t.current,nn(e.nodeType===8?e.parentNode:e),new za(t)},$e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=cl(t),e=e===null?null:e.stateNode,e},$e.flushSync=function(e){return ar(e)},$e.hydrate=function(e,t,r){if(!Pi(t))throw Error(d(200));return _i(null,e,t,!0,r)},$e.hydrateRoot=function(e,t,r){if(!Pa(e))throw Error(d(405));var n=r!=null&&r.hydratedSources||null,i=!1,a="",l=Ac;if(r!=null&&(r.unstable_strictMode===!0&&(i=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(l=r.onRecoverableError)),t=Ic(t,null,e,1,r??null,i,!1,a,l),e[kt]=t.current,nn(e),n)for(e=0;e<n.length;e++)r=n[e],i=r._getVersion,i=i(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,i]:t.mutableSourceEagerHydrationData.push(r,i);return new zi(t)},$e.render=function(e,t,r){if(!Pi(t))throw Error(d(200));return _i(null,e,t,!1,r)},$e.unmountComponentAtNode=function(e){if(!Pi(e))throw Error(d(40));return e._reactRootContainer?(ar(function(){_i(null,null,e,!1,function(){e._reactRootContainer=null,e[kt]=null})}),!0):!1},$e.unstable_batchedUpdates=ka,$e.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!Pi(r))throw Error(d(200));if(e==null||e._reactInternals===void 0)throw Error(d(38));return _i(e,t,r,!1,n)},$e.version="18.3.1-next-f1338f8080-20240426",$e}var Vc;function pp(){if(Vc)return La.exports;Vc=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(x){console.error(x)}}return p(),La.exports=dp(),La.exports}var Gc;function fp(){if(Gc)return Li;Gc=1;var p=pp();return Li.createRoot=p.createRoot,Li.hydrateRoot=p.hydrateRoot,Li}var mp=fp();const hp=eu(mp);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=p=>p.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),tu=(...p)=>p.filter((x,d,z)=>!!x&&x.trim()!==""&&z.indexOf(x)===d).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=Z.forwardRef(({color:p="currentColor",size:x=24,strokeWidth:d=2,absoluteStrokeWidth:z,className:b="",children:C,iconNode:E,...N},A)=>Z.createElement("svg",{ref:A,...xp,width:x,height:x,stroke:p,strokeWidth:z?Number(d)*24/Number(x):d,className:tu("lucide",b),...N},[...E.map(([H,T])=>Z.createElement(H,T)),...Array.isArray(C)?C:[C]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=(p,x)=>{const d=Z.forwardRef(({className:z,...b},C)=>Z.createElement(gp,{ref:C,iconNode:x,className:tu(`lucide-${yp(p)}`,z),...b}));return d.displayName=`${p}`,d};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ru=pe("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=pe("BellRing",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=pe("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nu=pe("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Di=pe("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iu=pe("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $a=pe("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kp=pe("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bp=pe("Inbox",[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ou=pe("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const au=pe("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ai=pe("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=pe("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cp=pe("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Np=pe("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sp=pe("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=pe("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wa=pe("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=pe("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ur=pe("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zp=pe("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qc=pe("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lu=pe("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function Ua({size:p=28,wordmark:x=!0,decorative:d=!1}){const z=p*1.31,b=z*(x?445/140:1);return o.jsxs("svg",{className:"inboxta-logo inline-block shrink-0",width:b,height:z,viewBox:x?"0 0 445 140":"0 0 140 140",fill:"none",role:d?void 0:"img","aria-label":d?void 0:"InBoxta","aria-hidden":d||void 0,xmlns:"http://www.w3.org/2000/svg",children:[o.jsx("path",{d:"M28 62v35a20 20 0 0 0 20 20h39",stroke:"#5145E8",strokeWidth:"21",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:"M87 117h23a20 20 0 0 0 20-20V62",stroke:"#08A8E2",strokeWidth:"21",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:"m46 39 20 20",stroke:"#F43E67",strokeWidth:"21",strokeLinecap:"round"}),o.jsx("path",{d:"m66 59 50-45",stroke:"#F5A000",strokeWidth:"21",strokeLinecap:"round",strokeLinejoin:"round"}),x&&o.jsx("text",{className:"inboxta-logo-wordmark",x:"194",y:"101",fill:"#46566F",fontFamily:"Arial, Helvetica, sans-serif",fontSize:"69",fontWeight:"400",letterSpacing:"-1.5",children:"InBoxta"})]})}const Ta=p=>`translate3d(0, calc(${p} * var(--peek) * -1), calc(${p} * -60px)) scale(calc(1 - ${p} * 0.04))`,Pp=["a","b"].map(p=>`
    @keyframes hiw-card-enter-${p} {
      0% { transform: ${Ta("var(--d-from)")}; z-index: calc(10 - var(--d-from)); }
      49% { z-index: calc(10 - var(--d-from)); }
      50% { transform: translate3d(0, 26px, 0) scale(0.975); z-index: 12; }
      100% { transform: translate3d(0, 0, 0) scale(1); z-index: 12; }
    }
    @keyframes hiw-card-leave-${p} {
      0% { transform: translate3d(0, 0, 0) scale(1); z-index: 12; }
      49% { z-index: 12; }
      50% { transform: translate3d(0, -14px, -70px) scale(0.95); z-index: calc(10 - var(--d)); }
      100% { transform: ${Ta("var(--d)")}; z-index: calc(10 - var(--d)); }
    }`).join(`
`),_p=()=>o.jsx("style",{children:`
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
      transform: ${Ta("var(--d)")};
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

    ${Pp}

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
    .tb-hero { overflow: hidden; min-height: calc(100vh - 4.0625rem); min-height: calc(100svh - 4.0625rem); display: flex; flex-direction: column; justify-content: center; }
    .product-showcase-section { display: flex; flex-direction: column; justify-content: center; }
    @media (min-width: 768px) {
      .product-showcase-section { min-height: calc(100vh - 4.0625rem); min-height: calc(100svh - 4.0625rem); }
    }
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
  `}),Yc=({theme:p,toggleTheme:x})=>o.jsx("button",{type:"button",onClick:x,"aria-label":`Switch to ${p==="light"?"dark":"light"} theme`,title:`Switch to ${p==="light"?"Dark":"Light"} mode`,className:"surface-transition relative inline-flex items-center justify-center w-9 h-9 rounded-lg border cursor-pointer focus:outline-none focus-visible:ring-2",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:p==="light"?o.jsx(Cp,{className:"w-4 h-4",style:{color:"var(--text-primary)"}}):o.jsx(zp,{className:"w-4 h-4",style:{color:"var(--accent-soft)"}})}),Mp=({theme:p,toggleTheme:x,onOpenModal:d})=>{const[z,b]=Z.useState(!1),C=[{label:"Product",href:"#product"},{label:"How It Works",href:"#how-it-works"},{label:"Features",href:"#features"},{label:"Security",href:"#security"},{label:"Pricing",href:"#pricing"}],E=()=>{b(!1)};return o.jsxs("header",{"data-theme":"dark",className:"sticky top-0 z-50 border-b backdrop-blur-md surface-transition",style:{backgroundColor:"var(--nav-bg)",borderColor:"var(--border-subtle)"},children:[o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between",children:[o.jsx("a",{href:"#",className:"flex items-center rounded-md focus:outline-none focus-visible:ring-2","aria-label":"InBoxta Home",children:o.jsx(Ua,{size:30})}),o.jsx("nav",{className:"hidden md:flex items-center gap-7","aria-label":"Primary Navigation",children:C.map(N=>o.jsx("a",{href:N.href,className:"rounded-sm text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2",style:{color:"var(--text-secondary)"},onMouseEnter:A=>A.currentTarget.style.color="var(--text-primary)",onMouseLeave:A=>A.currentTarget.style.color="var(--text-secondary)",children:N.label},N.href))}),o.jsxs("div",{className:"hidden md:flex items-center gap-3",children:[o.jsx(Yc,{theme:p,toggleTheme:x}),o.jsx("button",{type:"button",onClick:()=>d("login"),className:"px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2",style:{color:"var(--text-primary)"},children:"Log In"}),o.jsx("button",{type:"button",onClick:()=>d("signup"),className:"btn-accent px-4 py-2 text-sm font-semibold rounded-lg cursor-pointer focus:outline-none focus-visible:ring-2",children:"Start Free"})]}),o.jsxs("div",{className:"flex md:hidden items-center gap-2",children:[o.jsx(Yc,{theme:p,toggleTheme:x}),o.jsx("button",{type:"button",onClick:()=>b(!z),"aria-label":"Toggle navigation menu","aria-expanded":z,className:"p-2 rounded-lg border cursor-pointer focus:outline-none focus-visible:ring-2",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:z?o.jsx(lu,{className:"w-5 h-5"}):o.jsx(jp,{className:"w-5 h-5"})})]})]}),z&&o.jsxs("div",{className:"md:hidden border-b px-4 pt-3 pb-5 space-y-3",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:[o.jsx("div",{className:"flex flex-col space-y-2",children:C.map(N=>o.jsx("a",{href:N.href,onClick:E,className:"px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--surface-secondary)] focus:outline-none focus-visible:ring-2",style:{color:"var(--text-primary)"},children:N.label},N.href))}),o.jsxs("div",{className:"pt-3 border-t flex flex-col sm:flex-row gap-2.5",style:{borderColor:"var(--border-subtle)"},children:[o.jsx("button",{type:"button",onClick:()=>{b(!1),d("login")},className:"w-full py-2.5 px-4 rounded-lg border text-sm font-medium text-center cursor-pointer focus:outline-none focus-visible:ring-2",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:"Log In"}),o.jsx("button",{type:"button",onClick:()=>{b(!1),d("signup")},className:"btn-accent w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-center cursor-pointer focus:outline-none focus-visible:ring-2",children:"Start Free"})]})]})]})},Aa=1620,Ra=872,zt=p=>({"--d":`${p}s`}),Lp="M205 575 V625 Q205 660 240 660 H310 Q345 660 345 625 V495 Q345 462 378 462 H440",Ip="M530 463 H634",Dp=[{d:"M712 548 Q632 570 625 628",delay:1.9},{d:"M958 388 Q1005 372 1005 330 V285 Q1005 253 1037 253 H1082",delay:2},{d:"M905 528 Q960 560 1010 572 H1088",delay:2.15},{d:"M948 590 Q975 600 975 630 V680 Q975 707 1002 707 H1078",delay:2.3}],Ap=[{x:425,y:643,w:442,h:197,r:16,delay:2.5},{x:1096,y:194,w:508,h:134,r:14,delay:2.65},{x:1119,y:438,w:465,h:60,r:10,delay:2.85},{x:1119,y:511,w:465,h:58,r:10,delay:3.05},{x:1119,y:582,w:465,h:60,r:10,delay:3.25},{x:1096,y:663,w:507,h:87,r:14,delay:3.55}],Rp=[{x:708,y:272,s:1,delay:0},{x:895,y:345,s:.8,delay:.9},{x:748,y:184,s:.6,delay:1.6},{x:834,y:190,s:.55,delay:.4},{x:925,y:220,s:.6,delay:2.1},{x:640,y:255,s:.5,delay:1.2}],Op=[427,447,478,496],Oa=({d:p,delay:x,className:d=""})=>o.jsxs("g",{className:`hf-seq ${d}`,style:zt(x),children:[o.jsx("path",{className:"hf-pulse hf-pulse-glow",d:p,pathLength:1}),o.jsx("path",{className:"hf-pulse hf-pulse-core",d:p,pathLength:1})]}),Tp=()=>o.jsxs("div",{className:"hf relative w-full",style:{aspectRatio:`${Aa} / ${Ra}`},children:[o.jsx("img",{src:"/assets/inboxta-hero-flow.webp",width:Aa,height:Ra,alt:"InBoxta workflow: Gmail and Outlook emails flow through AI into drafts ready to approve, prioritized tasks, and Pending Work Zero achieved.",className:"absolute inset-0 block h-full w-full",fetchPriority:"high",decoding:"async"}),o.jsxs("svg",{"aria-hidden":"true",className:"hf-overlay absolute inset-0 h-full w-full",viewBox:`0 0 ${Aa} ${Ra}`,preserveAspectRatio:"none",children:[o.jsxs("defs",{children:[o.jsxs("radialGradient",{id:"hf-core-glow",children:[o.jsx("stop",{offset:"0%",stopColor:"#FFE680",stopOpacity:"0.95"}),o.jsx("stop",{offset:"45%",stopColor:"#FFD21F",stopOpacity:"0.35"}),o.jsx("stop",{offset:"100%",stopColor:"#FFD21F",stopOpacity:"0"})]}),o.jsxs("radialGradient",{id:"hf-chip-glow",children:[o.jsx("stop",{offset:"0%",stopColor:"#9BE7FF",stopOpacity:"0.9"}),o.jsx("stop",{offset:"100%",stopColor:"#9BE7FF",stopOpacity:"0"})]}),o.jsxs("linearGradient",{id:"hf-shine",x1:"0",x2:"1",y1:"0",y2:"0",children:[o.jsx("stop",{offset:"0%",stopColor:"#FFFFFF",stopOpacity:"0"}),o.jsx("stop",{offset:"50%",stopColor:"#FFFFFF",stopOpacity:"0.85"}),o.jsx("stop",{offset:"100%",stopColor:"#FFFFFF",stopOpacity:"0"})]}),o.jsx("clipPath",{id:"hf-bar-clip",children:o.jsx("rect",{x:"1187",y:"719",width:"396",height:"13",rx:"6.5"})})]}),[0,1.1,2.2].map(p=>o.jsxs("g",{className:"hf-env",style:zt(p),children:[o.jsx("rect",{x:"-30",y:"-21",width:"60",height:"42",rx:"5",fill:"#F2F4F7",stroke:"#C9CED6",strokeWidth:"1.5"}),o.jsx("path",{d:"M-28 -18 L0 5 L28 -18",fill:"none",stroke:"#AEB5BF",strokeWidth:"2",strokeLinejoin:"round"})]},p)),o.jsx(Oa,{d:Lp,delay:0,className:"hf-slow"}),o.jsx("circle",{className:"hf-seq hf-flash",style:zt(1.05),cx:"483",cy:"463",r:"62",fill:"url(#hf-chip-glow)"}),o.jsx(Oa,{d:Ip,delay:1.15}),Op.map((p,x)=>o.jsx("circle",{className:"hf-stream",style:zt(x*.3),cx:"540",cy:p,r:"3.5",fill:"#C4B5FD"},p)),o.jsx("circle",{className:"hf-core-breathe",cx:"808",cy:"410",r:"150",fill:"url(#hf-core-glow)"}),o.jsx("circle",{className:"hf-seq hf-flash",style:zt(1.45),cx:"808",cy:"410",r:"210",fill:"url(#hf-core-glow)"}),Dp.map(p=>o.jsx(Oa,{d:p.d,delay:p.delay},p.d)),Ap.map(p=>o.jsxs("g",{className:"hf-seq hf-card",style:zt(p.delay),children:[o.jsx("rect",{x:p.x,y:p.y,width:p.w,height:p.h,rx:p.r,className:"hf-card-halo"}),o.jsx("rect",{x:p.x,y:p.y,width:p.w,height:p.h,rx:p.r,className:"hf-card-line"})]},`${p.x}-${p.y}`)),o.jsx("rect",{className:"hf-seq hf-ring",style:zt(3),x:"1193",y:"258",width:"188",height:"49",rx:"7"}),o.jsx("g",{clipPath:"url(#hf-bar-clip)",children:o.jsx("rect",{className:"hf-seq hf-shine",style:zt(3.8),x:"1100",y:"716",width:"90",height:"19",fill:"url(#hf-shine)"})}),Rp.map(p=>o.jsx("path",{className:"hf-sparkle",style:zt(p.delay),transform:`translate(${p.x} ${p.y}) scale(${p.s})`,d:"M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14 Z",fill:"#FFF3B0"},`${p.x}-${p.y}`))]})]}),Kc=1800,Xc=1080,qc="(prefers-reduced-motion: reduce)",Bp=()=>{const p=Z.useRef(null),[x,d]=Z.useState(!1),[z,b]=Z.useState(()=>typeof window<"u"&&window.matchMedia(qc).matches);return Z.useEffect(()=>{const C=window.matchMedia(qc),E=N=>b(N.matches);return C.addEventListener("change",E),()=>C.removeEventListener("change",E)},[]),Z.useEffect(()=>{const C=p.current;if(C){if(z){C.pause();return}C.play().catch(E=>{E instanceof DOMException&&E.name})}},[z]),x?o.jsx(Tp,{}):o.jsx("video",{ref:p,src:"/assets/inboxta-hero-flow-video-replacement.mp4",poster:"/assets/inboxta-hero-flow-video-poster.jpg",width:Kc,height:Xc,autoPlay:!z,loop:!0,muted:!0,playsInline:!0,disablePictureInPicture:!0,disableRemotePlayback:!0,preload:z?"none":"auto",onError:()=>d(!0),"aria-label":"InBoxta workflow: Gmail and Outlook emails flow through AI into drafts ready to approve or edit, prioritized tasks, and Pending Work Zero achieved.",className:"hero-video-blend block h-auto w-full object-contain",style:{aspectRatio:`${Kc} / ${Xc}`}})},$p=({onOpenModal:p})=>o.jsxs("section",{"data-theme":"dark",className:"tb-hero relative border-b subtle-grid-bg pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24",style:{borderColor:"var(--border-subtle)"},children:[o.jsx("span",{"aria-hidden":"true",className:"hero-rings"}),o.jsx("div",{className:"relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:o.jsxs("div",{className:"grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10",children:[o.jsxs("div",{className:"lg:col-span-6 text-left",children:[o.jsxs("div",{className:"inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-6",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)",boxShadow:"var(--shadow-sm)"},children:[o.jsxs("span",{className:"inline-flex items-center gap-1.5 font-semibold",style:{color:"var(--accent-primary)"},children:[o.jsx(Ai,{className:"w-3.5 h-3.5"}),"Works with Gmail"]}),o.jsx("span",{children:"•"}),o.jsx("span",{children:"Outlook coming soon"}),o.jsx("span",{className:"hidden sm:inline",children:"•"}),o.jsx("span",{className:"hidden sm:inline font-mono-code text-[11px]",style:{color:"var(--text-primary)"},children:"Pending Work Zero"})]}),o.jsxs("h1",{className:"font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] sm:leading-[1.08] lg:leading-[1.05] tracking-tight",style:{color:"var(--text-primary)"},children:["Your inbox is full.",o.jsx("br",{}),o.jsx("span",{className:"hero-gold",children:"Your work shouldn’t be."})]}),o.jsx("p",{className:"mt-5 max-w-lg text-base leading-relaxed sm:mt-6 sm:text-lg",style:{color:"var(--text-secondary)"},children:"InBoxta turns your emails into organized actions, intelligent follow-ups, and clear priorities — so you always know what needs to get done."}),o.jsxs("div",{className:"mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5",children:[o.jsxs("button",{type:"button",onClick:()=>p("signup"),className:"btn-accent btn-pulse flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base",children:["Start Free",o.jsx(ru,{className:"w-4 h-4"})]}),o.jsx("a",{href:"#how-it-works",className:"flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-base",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)",boxShadow:"var(--shadow-sm)"},children:"Explore How It Works"})]}),o.jsxs("p",{className:"mt-4 text-xs flex items-center gap-2",style:{color:"var(--text-secondary)"},children:[o.jsx(Wa,{className:"w-4 h-4 shrink-0",style:{color:"var(--accent-primary)"}}),o.jsx("span",{children:"AI prepares. You approve. Nothing is sent without your explicit click."})]}),o.jsxs("div",{className:"mt-8 grid grid-cols-1 gap-0 border-t pt-6 sm:grid-cols-3",style:{borderColor:"var(--border-subtle)"},children:[o.jsxs("div",{className:"pb-3 sm:pr-4 sm:pb-0",children:[o.jsx("div",{className:"text-xs font-semibold",style:{color:"var(--text-primary)"},children:"Pending Work Zero"}),o.jsx("div",{className:"text-xs mt-0.5",style:{color:"var(--text-secondary)"},children:"Tracks commitments, not unread badges"})]}),o.jsxs("div",{className:"border-t py-3 sm:border-l sm:border-t-0 sm:px-4 sm:py-0",style:{borderColor:"var(--border-subtle)"},children:[o.jsx("div",{className:"text-xs font-semibold",style:{color:"var(--text-primary)"},children:"Strict Mailbox Privacy"}),o.jsx("div",{className:"text-xs mt-0.5",style:{color:"var(--text-secondary)"},children:"Admins never see user email content"})]}),o.jsxs("div",{className:"border-t pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0",style:{borderColor:"var(--border-subtle)"},children:[o.jsx("div",{className:"text-xs font-semibold",style:{color:"var(--text-primary)"},children:"Human-in-the-Loop AI"}),o.jsx("div",{className:"text-xs mt-0.5",style:{color:"var(--text-secondary)"},children:"Full control over every outgoing reply"})]})]})]}),o.jsx("div",{className:"lg:col-span-6",children:o.jsx("div",{className:"hero-video-wrap -mx-4 w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-3xl",children:o.jsx(Bp,{})})})]})})]}),we=(p=0)=>({"--d":`${p}s`}),Ii=({children:p,className:x="",d=0})=>o.jsx("div",{className:`pj-window pj-in rounded-2xl border ${x}`,style:{...we(d),backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:p}),su=({icon:p,tone:x="neutral"})=>o.jsx("span",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",style:x==="accent"?{backgroundColor:"var(--accent-tint-strong)",color:"var(--accent-primary)"}:{backgroundColor:"var(--surface-secondary)",color:"var(--text-secondary)"},children:o.jsx(p,{className:"h-3.5 w-3.5"})}),Wp=[{icon:kp,from:"Weekly Newsletter",subject:"Your product updates",time:"9:12"},{icon:$a,from:"Approval Request",subject:"Q4 budget sign-off",time:"10:05",important:!0},{icon:vp,from:"Automated Notification",subject:"Payment processed",time:"10:21"}],Up=()=>o.jsxs(Ii,{className:"w-full p-3.5",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 px-1",children:[o.jsxs("span",{className:"flex items-center gap-2 text-[13px] font-bold",style:{color:"var(--text-primary)"},children:[o.jsx(bp,{className:"h-4 w-4",style:{color:"var(--accent-primary)"}}),"Inbox"]}),o.jsx("span",{className:"rounded-full px-2 py-0.5 font-mono-code text-[10px] font-semibold",style:{backgroundColor:"var(--surface-secondary)",color:"var(--text-secondary)"},children:"128 messages"})]}),o.jsx("ul",{className:"mt-3 space-y-1.5",children:Wp.map((p,x)=>o.jsxs("li",{className:`pj-in flex items-center gap-2.5 rounded-xl border px-2.5 py-2 ${p.important?"pj-hl":""}`,style:{...we(.25+x*.14),borderColor:p.important?"var(--accent-soft)":"transparent",backgroundColor:p.important?"var(--accent-tint)":"transparent"},children:[o.jsx(su,{icon:p.icon,tone:p.important?"accent":"neutral"}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"flex items-center gap-1.5",children:o.jsx("span",{className:"truncate text-[11px] font-semibold",style:{color:"var(--text-primary)"},children:p.from})}),o.jsx("span",{className:"block truncate text-[10px]",style:{color:"var(--text-secondary)"},children:p.subject})]}),p.important?o.jsxs("span",{className:"pj-pop pj-tag-important inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold",style:we(1.35),children:[o.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-current"}),"Important"]}):o.jsx("span",{className:"shrink-0 font-mono-code text-[9px]",style:{color:"var(--text-secondary)"},children:p.time})]},p.from))})]}),Hp=()=>o.jsxs(Ii,{className:"w-full p-4",d:.1,children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("span",{className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",style:{backgroundImage:"linear-gradient(135deg, var(--accent-fill), var(--accent-secondary))",color:"var(--on-accent)"},children:"JD"}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"block truncate text-[12px] font-bold",style:{color:"var(--text-primary)"},children:"John Developer"}),o.jsx("span",{className:"block truncate text-[10px]",style:{color:"var(--text-secondary)"},children:"to me"})]}),o.jsx(Ai,{className:"h-4 w-4 shrink-0",style:{color:"var(--text-secondary)"}})]}),o.jsx("p",{className:"mt-3 text-[12px] font-semibold",style:{color:"var(--text-primary)"},children:"Re: Project Update"}),o.jsx("p",{className:"mt-1 text-[11px] leading-relaxed",style:{color:"var(--text-secondary)"},children:"Can you share the latest version?"}),o.jsxs("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3",style:{borderColor:"var(--border-subtle)"},children:[o.jsxs("span",{className:"flex items-center gap-1.5 text-[10px]",style:{color:"var(--text-secondary)"},children:[o.jsx(iu,{className:"h-3.5 w-3.5",style:{color:"var(--accent-primary)"}}),"Sent 3 days ago"]}),o.jsxs("span",{className:"pj-pop pj-tag-followup inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold",style:we(1.1),children:[o.jsxs("span",{className:"relative flex h-1.5 w-1.5",children:[o.jsx("span",{className:"pj-ping absolute inset-0 rounded-full bg-current"}),o.jsx("span",{className:"relative h-1.5 w-1.5 rounded-full bg-current"})]}),"Follow-up needed"]})]})]}),Vp=()=>o.jsxs("div",{className:"flex w-full flex-col",children:[o.jsxs(Ii,{className:"w-[90%] self-start p-3.5",d:.1,children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx(su,{icon:Ai}),o.jsx("span",{className:"text-[12px] font-bold",style:{color:"var(--text-primary)"},children:"Project discussion"})]}),o.jsxs("p",{className:"mt-2 text-[11px] leading-relaxed",style:{color:"var(--text-secondary)"},children:["Please send the ",o.jsx("span",{className:"pj-mark",children:"revised proposal"})," by"," ",o.jsx("span",{className:"pj-mark",children:"Friday"}),"."]})]}),o.jsxs("svg",{className:"pj-curve -my-1 ml-[22%] h-11 w-20",viewBox:"0 0 80 44",fill:"none","aria-hidden":"true",children:[o.jsx("path",{className:"pj-draw",style:we(.75),pathLength:1,d:"M6 3 C 6 26, 40 34, 68 36",stroke:"var(--accent-soft)",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{className:"pj-pop",style:we(1.15),d:"M62 30 L69 36 L61 41",stroke:"var(--accent-primary)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),o.jsx(Ii,{className:"w-[82%] self-end px-3 py-2.5",d:1.2,children:o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("span",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-full",style:{backgroundColor:"var(--accent-tint-strong)",color:"var(--accent-primary)"},children:o.jsx(au,{className:"h-3.5 w-3.5"})}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"block truncate text-[11px] font-bold",style:{color:"var(--text-primary)"},children:"Task to review"}),o.jsxs("span",{className:"flex items-center gap-1 text-[10px]",style:{color:"var(--text-secondary)"},children:[o.jsx(nu,{className:"h-3 w-3"}),"Due: Friday"]})]}),o.jsx(Di,{className:"pj-pop h-4 w-4 shrink-0",style:{...we(1.6),color:"var(--accent-primary)"}})]})})]}),Gp={right:{viewBox:"0 0 72 28",line:"M3 18 C 22 4, 46 4, 64 15",head:"M58 9 L65 15.5 L57 19"},down:{viewBox:"0 0 28 48",line:"M14 3 C 4 16, 24 28, 14 42",head:"M9 37 L14 43 L19 37"}},Zc=({direction:p,d:x=0,absolute:d=!1})=>{const{viewBox:z,line:b,head:C}=Gp[p];return o.jsxs("svg",{className:p==="right"?"pj-connector-h":"pj-connector-v",style:d?{"--pj-base":"0s"}:void 0,viewBox:z,fill:"none","aria-hidden":"true",children:[o.jsx("path",{className:"pj-draw",style:we(x),pathLength:1,d:b,stroke:"var(--accent-soft)",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{className:"pj-trail",style:we(x+.9),pathLength:1,d:b,stroke:"var(--accent-primary)",strokeWidth:"2",strokeLinecap:"round"}),o.jsx("path",{className:"pj-pop",style:we(x+.85),d:C,stroke:"var(--accent-primary)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})},Jc=[{num:"01",title:"Important Emails Get Lost",desc:"Important messages get buried under newsletters, notifications, and everyday emails.",Visual:Up,popup:{icon:$a,tone:"pj-tag-important",title:"Important email buried",detail:"Q4 budget sign-off · 1 of 128 messages"}},{num:"02",title:"Replies Get Forgotten",desc:"You wait for responses, forget to follow up, and lose track of conversations that need attention.",Visual:Hp,popup:{icon:iu,tone:"pj-tag-followup",title:"No reply for 3 days",detail:"Re: Project Update · John Developer"}},{num:"03",title:"Tasks Hide Inside Emails",desc:"Deadlines, requests, and commitments stay buried in email conversations instead of becoming actionable work.",Visual:Vp,popup:{icon:au,tone:"pj-tag-accent",title:"Request hidden in a thread",detail:"Revised proposal · due Friday"}}],Qp=({icon:p,tone:x,title:d,detail:z})=>o.jsx("div",{className:"pj-popup rounded-xl border px-3 py-2",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("span",{className:`${x} flex h-7 w-7 shrink-0 items-center justify-center rounded-lg`,children:o.jsx(p,{className:"h-3.5 w-3.5"})}),o.jsxs("span",{className:"min-w-0 text-left",children:[o.jsx("span",{className:"block truncate text-[11px] font-bold",style:{color:"var(--text-primary)"},children:d}),o.jsx("span",{className:"block truncate text-[10px]",style:{color:"var(--text-secondary)"},children:z})]})]})}),Yp=[{icon:Fp,text:"Find Important Conversations Faster"},{icon:wp,text:"Keep Pending Conversations Visible"},{icon:Di,text:"Turn Requests Into Trackable Work"}],Kp=()=>{const[p,x]=Z.useState(!1),d=Z.useRef(null),[z,b]=Z.useState(null),C=Z.useRef("mouse");return Z.useEffect(()=>{if(z===null)return;const E=A=>{var T,V;const H=(V=(T=A.target)==null?void 0:T.closest)==null?void 0:V.call(T,"[data-pj-stage]");(!H||Number(H.getAttribute("data-pj-stage"))!==z)&&b(null)},N=A=>{A.key==="Escape"&&b(null)};return document.addEventListener("pointerdown",E),document.addEventListener("keydown",N),()=>{document.removeEventListener("pointerdown",E),document.removeEventListener("keydown",N)}},[z]),Z.useEffect(()=>{const E=d.current;if(!E)return;const N=Array.from(E.querySelectorAll("[data-pj-reveal]"));if(typeof IntersectionObserver>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){N.forEach(T=>T.classList.add("is-in"));return}const A=new IntersectionObserver((T,V)=>{T.forEach(D=>{D.isIntersecting&&(D.target.classList.add("is-in"),V.unobserve(D.target))})},{threshold:.2,rootMargin:"0px 0px -8% 0px"});N.forEach(T=>A.observe(T));const H=new IntersectionObserver(T=>{x(T.some(V=>V.isIntersecting))});return H.observe(E),()=>{A.disconnect(),H.disconnect()}},[]),o.jsxs("section",{id:"product",ref:d,className:`pj relative isolate overflow-hidden border-b py-14 lg:py-20 ${p?"is-playing":""}`,style:{borderColor:"var(--border-subtle)"},children:[o.jsxs("div",{"aria-hidden":"true",className:"pj-bg pointer-events-none absolute inset-0 -z-10",children:[o.jsx("span",{className:"pj-shape pj-shape-tl"}),o.jsx("span",{className:"pj-shape pj-shape-br"}),o.jsx("span",{className:"pj-dots"})]}),o.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"pj-zone mx-auto max-w-3xl text-center","data-pj-reveal":!0,children:[o.jsx("span",{className:"pj-in inline-block text-xs font-mono-code font-semibold uppercase tracking-widest",style:{color:"var(--accent-primary)"},children:"THE PROBLEM WITH EMAIL"}),o.jsxs("h2",{className:"font-display mt-3 text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]",style:{color:"var(--text-primary)"},children:[o.jsx("span",{className:"pj-mask",children:o.jsx("span",{className:"pj-line-in",style:we(.12),children:"Your inbox creates work."})}),o.jsx("span",{className:"pj-mask",children:o.jsxs("span",{className:"pj-line-in",style:we(.26),children:["InBoxta helps you ",o.jsx("span",{className:"pj-sheen",style:we(.75),children:"stay on top"})," of it."]})})]}),o.jsx("p",{className:"pj-in mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed sm:text-base",style:{...we(.5),color:"var(--text-secondary)"},children:"Important emails, pending replies, and hidden tasks shouldn't get lost in your inbox."})]}),o.jsx("ol",{className:"pj-list mt-10 lg:mt-14",children:Jc.map((E,N)=>{const A=E.Visual,H=N===Jc.length-1;return o.jsxs("li",{className:"pj-stage pj-zone","data-active":z===N?"":void 0,"data-pj-reveal":!0,"data-pj-stage":N,style:{"--pj-base":`${N*.15}s`},onPointerEnter:T=>{C.current=T.pointerType,T.pointerType!=="touch"&&b(N)},onPointerLeave:T=>{T.pointerType!=="touch"&&b(V=>V===N?null:V)},onPointerDown:T=>{C.current=T.pointerType},onClick:()=>{C.current==="touch"&&b(T=>T===N?null:N)},children:[o.jsxs("div",{className:"pj-text pj-in",children:[o.jsxs("span",{className:"font-mono-code text-[11px] font-semibold tracking-[0.18em]",style:{color:"var(--accent-primary)"},children:[o.jsx("span",{className:"sr-only",children:"Problem "}),E.num]}),o.jsx("h3",{className:"font-display mt-1.5 text-lg font-bold sm:text-xl",style:{color:"var(--text-primary)"},children:E.title}),o.jsx("p",{className:"mt-2 text-sm leading-relaxed",style:{color:"var(--text-secondary)"},children:E.desc})]}),o.jsxs("div",{className:"pj-visual","aria-hidden":"true",children:[o.jsx(ur,{className:"pj-twinkle pj-twinkle-a h-3.5 w-3.5"}),o.jsx(ur,{className:"pj-twinkle pj-twinkle-b h-2.5 w-2.5"}),o.jsx("div",{className:"pj-float w-full",children:o.jsxs("div",{className:"pj-lift",children:[o.jsx(Qp,{...E.popup}),o.jsx(A,{})]})}),!H&&o.jsx(Zc,{direction:"right",d:1.1+N*1.15,absolute:!0})]}),!H&&o.jsx("div",{className:"pj-vconnector","aria-hidden":"true",children:o.jsx(Zc,{direction:"down",d:.9})})]},E.num)})}),o.jsxs("div",{className:"pj-zone mx-auto mt-12 max-w-4xl lg:mt-16","data-pj-reveal":!0,children:[o.jsxs("div",{className:"flex items-center gap-4","aria-hidden":"true",children:[o.jsx("span",{className:"pj-grow-l h-px flex-1",style:{backgroundImage:"linear-gradient(90deg, transparent, var(--accent-soft))"}}),o.jsx("span",{className:"pj-spin-in flex h-8 w-8 items-center justify-center rounded-full",style:{...we(.3),backgroundColor:"var(--accent-tint)",color:"var(--accent-primary)"},children:o.jsx(ur,{className:"h-4 w-4"})}),o.jsx("span",{className:"pj-grow-r h-px flex-1",style:{backgroundImage:"linear-gradient(90deg, var(--accent-soft), transparent)"}})]}),o.jsx("h3",{className:"pj-in font-display mt-5 text-balance text-center text-lg font-bold sm:text-xl",style:{...we(.45),color:"var(--text-primary)"},children:"A more organized way to manage email work"}),o.jsx("ul",{className:"pj-benefits mt-6",children:Yp.map(({icon:E,text:N},A)=>o.jsxs("li",{className:"pj-benefit pj-in",style:we(.65+A*.14),children:[o.jsx("span",{className:"pj-pop flex h-10 w-10 shrink-0 items-center justify-center rounded-full",style:{...we(.75+A*.14),backgroundColor:"var(--accent-tint-strong)",color:"var(--accent-primary)"},children:o.jsx(E,{className:"h-[18px] w-[18px]","aria-hidden":"true"})}),o.jsx("span",{className:"text-sm font-semibold leading-snug",style:{color:"var(--text-primary)"},children:N})]},N))}),o.jsx("p",{className:"pj-in mt-8 text-center text-xs",style:{...we(1.1),color:"var(--text-secondary)"},children:"Interface previews are illustrative examples of the intended experience."})]})]})]})},Xp={1:{light:"#F1DFB8",mid:"#D9BC85",deep:"#B8955E",glow:"#E7C98F"},2:{light:"#E3E9F3",mid:"#B9C6DA",deep:"#8E9FBA",glow:"#B8C7E6"},3:{light:"#DCE7D6",mid:"#AFC5A7",deep:"#839F7B",glow:"#A9C6A0"},4:{light:"#D4E5D9",mid:"#9DBFA8",deep:"#6F967D",glow:"#6DB38A"}},qp=({stage:p})=>{const x=`hiw-iso-${p}`,d=Xp[p],z="rotate(-7 120 111)";return o.jsxs("svg",{className:`hiw-flow-art hiw-flow-art--${p}`,viewBox:"0 0 240 220",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:`${x}-top`,x1:"60",y1:"124",x2:"170",y2:"192",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#FFFFFF"}),o.jsx("stop",{offset:".55",stopColor:"#FBF8F1"}),o.jsx("stop",{offset:"1",stopColor:"#EEE8DC"})]}),o.jsxs("linearGradient",{id:`${x}-inset`,x1:"80",y1:"132",x2:"150",y2:"184",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#F6F2EA"}),o.jsx("stop",{offset:"1",stopColor:"#FFFFFF"})]}),o.jsxs("linearGradient",{id:`${x}-side-a`,x1:"30",y1:"160",x2:"120",y2:"205",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:d.light}),o.jsx("stop",{offset:".6",stopColor:d.mid}),o.jsx("stop",{offset:"1",stopColor:d.deep})]}),o.jsxs("linearGradient",{id:`${x}-side-b`,x1:"120",y1:"200",x2:"210",y2:"160",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:d.deep}),o.jsx("stop",{offset:".45",stopColor:d.mid}),o.jsx("stop",{offset:"1",stopColor:d.light})]}),o.jsxs("linearGradient",{id:`${x}-orbit`,x1:"24",y1:"90",x2:"216",y2:"130",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"var(--hiw-orbit-a)"}),o.jsx("stop",{offset:".5",stopColor:"var(--hiw-orbit-b)"}),o.jsx("stop",{offset:"1",stopColor:"var(--hiw-orbit-a)"})]}),o.jsxs("radialGradient",{id:`${x}-bead`,cx:".35",cy:".3",r:".75",children:[o.jsx("stop",{stopColor:"#FFFBEF"}),o.jsx("stop",{offset:".45",stopColor:"#EBD3A2"}),o.jsx("stop",{offset:"1",stopColor:"#B38B52"})]}),o.jsx("clipPath",{id:`${x}-front`,children:o.jsx("rect",{x:"-20",y:"111",width:"280",height:"80",transform:z})}),o.jsxs("linearGradient",{id:`${x}-ivory`,x1:"80",y1:"52",x2:"150",y2:"132",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#FFFFFF"}),o.jsx("stop",{offset:".6",stopColor:"#FBF8F2"}),o.jsx("stop",{offset:"1",stopColor:"#ECE6DA"})]}),o.jsxs("linearGradient",{id:`${x}-silver`,x1:"90",y1:"64",x2:"140",y2:"100",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#EEF0F4"}),o.jsx("stop",{offset:"1",stopColor:"#BCC2CE"})]}),o.jsxs("linearGradient",{id:`${x}-silver-low`,x1:"90",y1:"90",x2:"150",y2:"122",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#F4F5F8"}),o.jsx("stop",{offset:"1",stopColor:"#D8DCE4"})]}),o.jsxs("linearGradient",{id:`${x}-champ`,x1:"0",y1:"0",x2:"1",y2:"1",children:[o.jsx("stop",{stopColor:"#FAEBC6"}),o.jsx("stop",{offset:".5",stopColor:"#DFBF83"}),o.jsx("stop",{offset:"1",stopColor:"#B68E56"})]}),o.jsxs("linearGradient",{id:`${x}-lav`,x1:"124",y1:"82",x2:"166",y2:"122",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#F3EEFC"}),o.jsx("stop",{offset:".55",stopColor:"#D9CCF4"}),o.jsx("stop",{offset:"1",stopColor:"#B7A2E4"})]}),o.jsxs("linearGradient",{id:`${x}-violet`,x1:"134",y1:"92",x2:"156",y2:"112",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#8B6AD6"}),o.jsx("stop",{offset:"1",stopColor:"#5B3FA6"})]}),o.jsxs("linearGradient",{id:`${x}-sage`,x1:"0",y1:"0",x2:"1",y2:"1",children:[o.jsx("stop",{stopColor:"#B9D1B1"}),o.jsx("stop",{offset:"1",stopColor:"#6F946A"})]}),o.jsxs("linearGradient",{id:`${x}-emerald`,x1:"100",y1:"58",x2:"142",y2:"150",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#4FA578"}),o.jsx("stop",{offset:".55",stopColor:"#2C7A53"}),o.jsx("stop",{offset:"1",stopColor:"#175538"})]}),o.jsxs("linearGradient",{id:`${x}-shield`,x1:"78",y1:"44",x2:"164",y2:"160",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#FBEFCF"}),o.jsx("stop",{offset:".45",stopColor:"#E2C387"}),o.jsx("stop",{offset:"1",stopColor:"#B08750"})]}),o.jsxs("linearGradient",{id:`${x}-gloss`,x1:"0",y1:"0",x2:"0",y2:"1",children:[o.jsx("stop",{stopColor:"#FFFFFF",stopOpacity:".75"}),o.jsx("stop",{offset:"1",stopColor:"#FFFFFF",stopOpacity:"0"})]}),o.jsxs("radialGradient",{id:`${x}-glow`,cx:".5",cy:".5",r:".5",children:[o.jsx("stop",{stopColor:d.glow,stopOpacity:".55"}),o.jsx("stop",{offset:"1",stopColor:d.glow,stopOpacity:"0"})]}),o.jsxs("filter",{id:`${x}-shadow`,x:"20",y:"20",width:"200",height:"190",colorInterpolationFilters:"sRGB",filterUnits:"userSpaceOnUse",children:[o.jsx("feDropShadow",{dx:"0",dy:"7",stdDeviation:"6",floodColor:"var(--hiw-shadow)",floodOpacity:".24"}),o.jsx("feDropShadow",{dx:"0",dy:"1.5",stdDeviation:"1.2",floodColor:"var(--hiw-shadow)",floodOpacity:".16"})]}),o.jsx("filter",{id:`${x}-soft`,x:"0",y:"100",width:"240",height:"120",colorInterpolationFilters:"sRGB",filterUnits:"userSpaceOnUse",children:o.jsx("feGaussianBlur",{stdDeviation:"7"})}),o.jsx("filter",{id:`${x}-ao`,x:"40",y:"120",width:"160",height:"60",colorInterpolationFilters:"sRGB",filterUnits:"userSpaceOnUse",children:o.jsx("feGaussianBlur",{stdDeviation:"5"})})]}),o.jsx("ellipse",{cx:"120",cy:"190",rx:"86",ry:"15",fill:"var(--hiw-shadow)",opacity:".2",filter:`url(#${x}-soft)`}),o.jsx("ellipse",{cx:"120",cy:"188",rx:"74",ry:"11",fill:d.glow,opacity:".16",filter:`url(#${x}-soft)`}),o.jsx("path",{d:"m30 157 90 35v13l-90-35z",fill:`url(#${x}-side-a)`}),o.jsx("path",{d:"m120 192 90-35v13l-90 35z",fill:`url(#${x}-side-b)`}),o.jsx("path",{d:"m30 157 90 35 90-35",stroke:"#FFFFFF",strokeOpacity:".85",strokeWidth:"1.1"}),o.jsx("path",{d:"m30 170 90 35 90-35",stroke:d.deep,strokeOpacity:".5",strokeWidth:".8"}),o.jsx("path",{d:"m30 157 90-35 90 35-90 35z",fill:`url(#${x}-top)`,stroke:d.mid,strokeOpacity:".7",strokeWidth:".9"}),o.jsx("path",{d:"m46 157 74-28.8 74 28.8-74 28.8z",fill:`url(#${x}-inset)`,stroke:"#FFFFFF",strokeWidth:"1"}),o.jsx("path",{d:"m46 157 74-28.8 74 28.8",stroke:d.mid,strokeOpacity:".32",strokeWidth:".7"}),o.jsx("path",{d:"m32 157 88-34",stroke:"#FFFFFF",strokeWidth:"1.2",strokeLinecap:"round"}),o.jsx("ellipse",{cx:"120",cy:"153",rx:"40",ry:"9",fill:"var(--hiw-shadow)",opacity:".2",filter:`url(#${x}-ao)`}),p===4&&o.jsx("ellipse",{cx:"120",cy:"150",rx:"56",ry:"16",fill:`url(#${x}-glow)`}),o.jsx("ellipse",{cx:"120",cy:"111",rx:"96",ry:"35",stroke:`url(#${x}-orbit)`,strokeOpacity:"var(--hiw-orbit-back)",strokeWidth:"1.15",transform:z}),p===1&&o.jsxs("g",{className:"hiw-flow-object",filter:`url(#${x}-shadow)`,children:[o.jsx("path",{d:"M86 70c0-5 4-9 9-9h62c5 0 9 4 9 9v48c0 5-4 9-9 9H95c-5 0-9-4-9-9V70Z",fill:"#C9CED8"}),o.jsx("path",{d:"M80 66c0-5 4-9 9-9h62c5 0 9 4 9 9v48c0 5-4 9-9 9H89c-5 0-9-4-9-9V66Z",fill:`url(#${x}-ivory)`,stroke:"#E3DCCB",strokeWidth:".8"}),o.jsx("path",{d:"M81.5 119.5 113 93.5c4-3.3 10-3.3 14 0l31.5 26",fill:`url(#${x}-silver-low)`,stroke:"#CDD2DC",strokeWidth:".8",strokeLinejoin:"round"}),o.jsx("path",{d:"M82 62.5 115.2 91c2.8 2.4 6.8 2.4 9.6 0L158 62.5c-1.4-3.4-4.6-5.5-8.4-5.5H90.4c-3.8 0-7 2.1-8.4 5.5Z",fill:`url(#${x}-silver)`}),o.jsx("path",{d:"M82 62.5 115.2 91c2.8 2.4 6.8 2.4 9.6 0L158 62.5",stroke:"#C9A467",strokeWidth:"1.6",strokeLinejoin:"round",strokeLinecap:"round"}),o.jsx("path",{d:"M88 59.5h62",stroke:"#FFFFFF",strokeOpacity:".9",strokeWidth:"1.2",strokeLinecap:"round"}),o.jsx("circle",{cx:"157",cy:"58",r:"12.5",fill:"#B68E56",opacity:".35",transform:"translate(1.5 2)"}),o.jsx("circle",{cx:"157",cy:"58",r:"12",fill:`url(#${x}-champ)`,stroke:"#FFFFFF",strokeWidth:"2"}),o.jsx("path",{d:"M151.5 58h11m-5.5-5.5v11",stroke:"#FFFFFF",strokeWidth:"2.6",strokeLinecap:"round"}),o.jsx("ellipse",{cx:"153",cy:"52.5",rx:"4.5",ry:"2.2",fill:"#FFFFFF",opacity:".55"})]}),p===2&&o.jsxs("g",{className:"hiw-flow-object",filter:`url(#${x}-shadow)`,children:[o.jsxs("g",{transform:"rotate(-7 98 92)",children:[o.jsx("rect",{x:"72",y:"60",width:"52",height:"64",rx:"6",fill:"#C7CEDB",transform:"translate(3 3)"}),o.jsx("rect",{x:"72",y:"60",width:"52",height:"64",rx:"6",fill:`url(#${x}-silver-low)`,stroke:"#D3D9E3",strokeWidth:".8"})]}),o.jsx("rect",{x:"88",y:"54",width:"56",height:"70",rx:"6.5",fill:"#CBD2DE",transform:"translate(3.5 3.5)"}),o.jsx("rect",{x:"88",y:"54",width:"56",height:"70",rx:"6.5",fill:`url(#${x}-ivory)`,stroke:"#DCE1EA",strokeWidth:".8"}),o.jsx("path",{d:"M97 66h30m-30 9h38m-38 9h26m-26 9h33m-33 9h20",stroke:"#C6D3E8",strokeWidth:"3",strokeLinecap:"round"}),o.jsx("path",{d:"M97 66h18",stroke:"#A9BCDD",strokeWidth:"3",strokeLinecap:"round"}),o.jsx("path",{d:"M91 56.5h50",stroke:"#FFFFFF",strokeWidth:"1.2",strokeLinecap:"round"}),o.jsx("rect",{x:"125",y:"86",width:"42",height:"38",rx:"10",fill:"#A28CD6",transform:"translate(2.5 3.5)"}),o.jsx("rect",{x:"125",y:"86",width:"42",height:"38",rx:"10",fill:`url(#${x}-lav)`,stroke:"#B7A3E5",strokeWidth:"1"}),o.jsx("rect",{x:"127",y:"88",width:"38",height:"14",rx:"7",fill:`url(#${x}-gloss)`,opacity:".7"}),o.jsx("text",{x:"146",y:"111.5",textAnchor:"middle",fontFamily:"'Plus Jakarta Sans', Inter, sans-serif",fontSize:"17",fontWeight:"800",letterSpacing:"-.5",fill:`url(#${x}-violet)`,children:"AI"}),o.jsx("path",{d:"m168 58 2.2 6.3 6.3 2.2-6.3 2.2-2.2 6.3-2.2-6.3-6.3-2.2 6.3-2.2 2.2-6.3Z",fill:"#C9D7EE",stroke:"#FFFFFF",strokeWidth:".8"}),o.jsx("path",{d:"m178 78 1.3 3.7 3.7 1.3-3.7 1.3-1.3 3.7-1.3-3.7-3.7-1.3 3.7-1.3 1.3-3.7Z",fill:"#B7C3D6"}),o.jsx("path",{d:"m172 104 1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1 1.1-3Z",fill:"#C8B9EC"})]}),p===3&&o.jsxs("g",{className:"hiw-flow-object",filter:`url(#${x}-shadow)`,children:[o.jsx("rect",{x:"76",y:"54",width:"64",height:"72",rx:"8",fill:"#D8D2C4",transform:"translate(4 4)"}),o.jsx("rect",{x:"76",y:"54",width:"64",height:"72",rx:"8",fill:`url(#${x}-ivory)`,stroke:"#E2DBCB",strokeWidth:".8"}),o.jsx("path",{d:"M80 56.5h56",stroke:"#FFFFFF",strokeWidth:"1.2",strokeLinecap:"round"}),[66,85,104].map(b=>o.jsxs("g",{children:[o.jsx("rect",{x:"85",y:b,width:"13",height:"13",rx:"3.4",fill:"#5F8459",opacity:".35",transform:"translate(.8 1.2)"}),o.jsx("rect",{x:"85",y:b,width:"13",height:"13",rx:"3.4",fill:`url(#${x}-sage)`}),o.jsx("path",{d:`m88.3 ${b+6.8} 2.4 2.4 4.6-5`,stroke:"#FFFFFF",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:`M104 ${b+4.5}h26m-26 5.5h17`,stroke:"#D3D5D9",strokeWidth:"2.6",strokeLinecap:"round"})]},b)),o.jsx("rect",{x:"124",y:"82",width:"44",height:"42",rx:"8",fill:"#B89660",opacity:".45",transform:"translate(3 3.5)"}),o.jsx("rect",{x:"124",y:"82",width:"44",height:"42",rx:"8",fill:`url(#${x}-ivory)`,stroke:"#E0D4BC",strokeWidth:".8"}),o.jsx("path",{d:"M124 90c0-4.4 3.6-8 8-8h28c4.4 0 8 3.6 8 8v6h-44v-6Z",fill:`url(#${x}-champ)`}),o.jsx("path",{d:"M128 84.5h36",stroke:"#FFFFFF",strokeOpacity:".7",strokeWidth:"1.1",strokeLinecap:"round"}),o.jsx("rect",{x:"133",y:"77",width:"4.4",height:"10",rx:"2.2",fill:"#B08750"}),o.jsx("rect",{x:"154.6",y:"77",width:"4.4",height:"10",rx:"2.2",fill:"#B08750"}),[[134,103],[146,103],[158,103],[134,114],[146,114]].map(([b,C])=>o.jsx("rect",{x:b-3,y:C-3,width:"6",height:"6",rx:"1.6",fill:"#D7CDBB"},`${b}-${C}`)),o.jsx("rect",{x:"155",y:"111",width:"6",height:"6",rx:"1.6",fill:"#D2AC6A"})]}),p===4&&o.jsxs("g",{className:"hiw-flow-object",filter:`url(#${x}-shadow)`,children:[o.jsx("ellipse",{cx:"120",cy:"100",rx:"44",ry:"48",fill:`url(#${x}-glow)`,opacity:".7"}),o.jsx("path",{d:"m120 42 45 16.5v34.5c0 30-18 50.5-45 68-27-17.5-45-38-45-68V58.5L120 42Z",fill:"#9E7845",transform:"translate(2.5 3)"}),o.jsx("path",{d:"m120 42 45 16.5v34.5c0 30-18 50.5-45 68-27-17.5-45-38-45-68V58.5L120 42Z",fill:`url(#${x}-shield)`,stroke:"#F6E6C2",strokeWidth:"1"}),o.jsx("path",{d:"m120 53.5 34.5 12.6v27.5c0 23.4-13.6 39.6-34.5 53.6-20.9-14-34.5-30.2-34.5-53.6V66.1L120 53.5Z",fill:`url(#${x}-emerald)`,stroke:"#1D5E3E",strokeOpacity:".55",strokeWidth:"1"}),o.jsx("path",{d:"m120 53.5 34.5 12.6v14c-11-6-24-8.5-34.5-8.5S96.5 74 85.5 80.1v-14L120 53.5Z",fill:"#FFFFFF",opacity:".14"}),o.jsx("path",{d:"m104 98.5 11 11 22-25",stroke:"#123F29",strokeOpacity:".45",strokeWidth:"8",strokeLinecap:"round",strokeLinejoin:"round",transform:"translate(0 2)"}),o.jsx("path",{d:"m104 98.5 11 11 22-25",stroke:"#FBF7EC",strokeWidth:"7.2",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:"m167 44 3-6m3.5 12 6-3m-4 11.5 6.5.5",stroke:"#5FA47D",strokeWidth:"2.6",strokeLinecap:"round"})]}),o.jsx("ellipse",{cx:"120",cy:"111",rx:"96",ry:"35",stroke:`url(#${x}-orbit)`,strokeOpacity:"var(--hiw-orbit-front)",strokeWidth:"1.3",transform:z,clipPath:`url(#${x}-front)`}),o.jsx("circle",{cx:"24",cy:"100",r:"4.4",fill:`url(#${x}-bead)`}),o.jsx("circle",{cx:"22.8",cy:"98.6",r:"1.2",fill:"#FFFFFF",opacity:".85"}),o.jsx("circle",{cx:"216",cy:"122",r:"4.4",fill:`url(#${x}-bead)`}),o.jsx("circle",{cx:"214.8",cy:"120.6",r:"1.2",fill:"#FFFFFF",opacity:".85"})]})},Zp=()=>{const p=[{num:"01",title:"Connect Your Inbox",desc:"Bring your email conversations into one organized workspace."},{num:"02",title:"AI Understands Your Emails",desc:"Identify important requests, deadlines, and commitments."},{num:"03",title:"Review Suggested Actions",desc:"Check suggested tasks, deadlines, and reply drafts."},{num:"04",title:"Stay in Control",desc:"Approve suggested actions before anything proceeds."}],[x,d]=Z.useState(!1),z=Z.useRef(null);return Z.useEffect(()=>{if(typeof IntersectionObserver>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){d(!0);return}const b=z.current;if(!b)return;const C=new IntersectionObserver(E=>{E.some(N=>N.isIntersecting)&&(d(!0),C.disconnect())},{threshold:.08,rootMargin:"0px 0px -10% 0px"});return C.observe(b),()=>C.disconnect()},[]),o.jsxs("section",{id:"how-it-works",ref:z,className:`hiw-isometric-section border-t border-b py-12 lg:py-16 ${x?"is-revealed":""}`,style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[o.jsx("style",{children:`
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
      `}),o.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[o.jsxs("header",{className:"hiw-isometric-header",children:[o.jsx("span",{className:"hiw-isometric-kicker",children:"How It Works"}),o.jsxs("h2",{className:"font-display hiw-isometric-title text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]",children:["From inbox to ",o.jsx("span",{className:"hl-mark",children:"organized"})," work – in just a few steps."]}),o.jsx("p",{className:"hiw-isometric-intro",children:"Let InBoxta turn email chaos into focused productivity."})]}),o.jsxs("div",{className:`hiw-flow-canvas ${x?"is-revealed":""}`,children:[o.jsxs("svg",{className:"hiw-flow-connectors hiw-flow-connectors--desktop",viewBox:"0 0 1480 328",preserveAspectRatio:"none","aria-hidden":"true",children:[o.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"420ms"},d:"M300 166 C330 127 395 127 425 166"}),o.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"980ms"},d:"m417 160 10 6-10 6z"}),o.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"650ms"},d:"M670 166 C700 127 765 127 795 166"}),o.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"1210ms"},d:"m787 160 10 6-10 6z"}),o.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"880ms"},d:"M1040 166 C1070 127 1135 127 1165 166"}),o.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"1440ms"},d:"m1157 160 10 6-10 6z"})]}),o.jsxs("svg",{className:"hiw-flow-connectors hiw-flow-connectors--tablet",viewBox:"0 0 1000 560",preserveAspectRatio:"none","aria-hidden":"true",children:[o.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"420ms"},d:"M340 143 C430 112 570 112 660 143"}),o.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"980ms"},d:"m652 137 10 6-10 6z"}),o.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"680ms"},d:"M750 205 C800 255 800 325 750 375"}),o.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"1240ms"},d:"m744 367 6 10 6-10z"}),o.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"920ms"},d:"M660 417 C570 448 430 448 340 417"}),o.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"1480ms"},d:"m348 411-10 6 10 6z"})]}),o.jsxs("svg",{className:"hiw-flow-connectors hiw-flow-connectors--mobile",viewBox:"0 0 142 704",preserveAspectRatio:"none","aria-hidden":"true",children:[o.jsx("path",{className:"hiw-flow-connector",style:{"--connector-delay":"350ms"},d:"M71 126 C92 158 50 270 71 302 C92 334 50 446 71 478 C92 510 50 622 71 654"}),[126,302,478,654].map((b,C)=>o.jsx("circle",{cx:"71",cy:b,r:"3.5",fill:"var(--accent-fill)",style:{opacity:x?1:0,transition:`opacity .3s ease ${C*180}ms`}},b)),o.jsx("path",{className:"hiw-flow-arrow",style:{"--connector-delay":"760ms"},d:"m65 646 6 10 6-10z"})]}),p.map((b,C)=>o.jsxs("article",{className:"hiw-flow-stage",style:{"--stage-delay":`${C*140}ms`,"--float-delay":`${-C*1.1}s`},children:[o.jsx("div",{className:"hiw-flow-art-wrap",children:o.jsx(qp,{stage:C+1})}),o.jsxs("div",{className:"hiw-flow-copy",children:[o.jsx("div",{className:"hiw-flow-meta",children:o.jsx("span",{className:"hiw-flow-num",children:b.num})}),o.jsx("h3",{className:"font-display hiw-flow-title",children:b.title}),o.jsx("p",{className:"hiw-flow-desc",children:b.desc})]})]},b.num))]})]})]})},Jp=()=>o.jsx("section",{className:"product-showcase-section py-8 sm:py-10 lg:py-12",children:o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"max-w-3xl mb-5",children:[o.jsx("span",{className:"text-xs font-mono-code uppercase tracking-widest font-semibold",style:{color:"var(--accent-primary)"},children:"Product Demonstration"}),o.jsxs("h2",{className:"font-display font-bold text-balance text-2xl leading-tight sm:text-3xl lg:text-[2.125rem] mt-2",style:{color:"var(--text-primary)"},children:["Manage ",o.jsx("span",{className:"hl-mark",children:"pending work"}),", not unread counts."]}),o.jsx("p",{className:"mt-3 text-sm leading-relaxed sm:text-base",style:{color:"var(--text-secondary)"},children:"Watch a short demonstration of the InBoxta workspace, from incoming email to prioritized work and ready-to-approve drafts."})]}),o.jsx("div",{className:"mx-auto w-full max-w-[600px] overflow-hidden rounded-xl border surface-transition",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",boxShadow:"var(--shadow-md)"},children:o.jsx("video",{src:"/assets/video.mp4",poster:"/assets/inboxta-hero-flow-video-poster.jpg",width:1280,height:720,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata","aria-label":"InBoxta product demonstration",className:"block h-auto w-full",style:{aspectRatio:"16 / 9",filter:"brightness(1.05) contrast(1.08) saturate(1.12)"}})})]})}),ef=()=>{const p=[{num:"01",title:"Smart Email Categorization",desc:"Organize important emails automatically.",icon:ou},{num:"02",title:"Request and Action Detection",desc:"Turn email requests into trackable actions.",icon:Di},{num:"03",title:"Intelligent Deadline Detection",desc:"Identify deadlines and important dates.",icon:nu},{num:"04",title:"AI Reply Drafts",desc:"Generate replies for your approval.",icon:Np},{num:"05",title:"Follow-up Intelligence",desc:"Track pending replies and follow-ups.",icon:Wa},{num:"06",title:"Ask AI Assistant",desc:"Find answers from your mailbox.",icon:ur},{num:"07",title:"Reply Completeness Checker",desc:"Check drafts for unanswered questions.",icon:$a},{num:"08",title:"Commitment Tracker",desc:"Track promises made in emails.",icon:Sp}],x=[[120,145],[400,125],[680,145],[960,125],[1080,300],[800,320],[520,300],[240,320]],d=[[110,145],[370,125],[630,145],[890,125],[890,300],[630,320],[370,300],[110,320]],z=[30,12,30,12,4,21,4,35],b=[30,12,28,12,4,17,4,35],C=[44,132,220,308,396,484,572,660],[E,N]=Z.useState(!1),[A,H]=Z.useState(null),T=Z.useRef(null);Z.useEffect(()=>{if(typeof IntersectionObserver>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){N(!0);return}const D=T.current;if(!D)return;const Q=new IntersectionObserver(ne=>{ne.some(re=>re.isIntersecting)&&(N(!0),Q.disconnect())},{threshold:.12});return Q.observe(D),()=>Q.disconnect()},[]);const V=()=>p.map((D,Q)=>{const ne=D.icon,[re,J]=x[Q],[rt,Ye]=d[Q];return o.jsxs("article",{className:`feature-ribbon-item ${Q<4?"feature-ribbon-item--top":"feature-ribbon-item--bottom"}`,style:{"--point-x":`${re/1200*100}%`,"--point-y":`${J/390*100}%`,"--tablet-point-x":`${rt/1e3*100}%`,"--tablet-point-y":`${Ye/390*100}%`,"--info-dy":`${z[Q]}px`,"--tablet-info-dy":`${b[Q]}px`,"--feature-delay":`${Q*110}ms`},onMouseEnter:()=>H(D.num),onMouseLeave:()=>H(null),onFocus:()=>H(D.num),onBlur:()=>H(null),tabIndex:0,"aria-label":`${D.num}. ${D.title}. ${D.desc}`,children:[o.jsxs("div",{className:"feature-ribbon-info",children:[o.jsx("span",{className:"feature-ribbon-number",children:D.num}),o.jsx("h3",{className:"font-display feature-ribbon-title",children:D.title}),o.jsx("p",{className:"feature-ribbon-desc",children:D.desc})]}),o.jsx("span",{className:"feature-ribbon-icon-surface","aria-hidden":"true",children:o.jsx(ne,{className:"feature-ribbon-icon",strokeWidth:2.1})})]},D.num)});return o.jsxs("section",{id:"features",ref:T,className:`features-ribbon-section border-t py-7 lg:py-9 ${E?"is-revealed":""}`,style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[o.jsx("style",{children:`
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
      `}),o.jsxs("div",{className:"features-ribbon-shell",children:[o.jsxs("header",{className:"features-ribbon-heading",children:[o.jsxs("span",{className:"features-ribbon-eyebrow",children:[o.jsx(ur,{size:13,strokeWidth:2,"aria-hidden":"true"}),"InBoxta Capabilities"]}),o.jsxs("h2",{className:"font-display features-ribbon-title text-balance text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.15]",children:["More than an inbox. Your ",o.jsx("span",{className:"hl-mark",children:"intelligent"})," work assistant."]}),o.jsx("p",{className:"features-ribbon-intro",children:"Turn email into organized action with AI."})]}),o.jsxs("div",{className:"features-ribbon-canvas",children:[o.jsxs("svg",{className:"features-ribbon-svg features-ribbon--desktop",viewBox:"0 0 1200 390",preserveAspectRatio:"none","aria-hidden":"true",children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:"featureRibbonGradient",x1:"0",y1:"0",x2:"1200",y2:"0",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"var(--features-ribbon-start)"}),o.jsx("stop",{offset:".52",stopColor:"var(--features-ribbon-mid)"}),o.jsx("stop",{offset:"1",stopColor:"var(--features-ribbon-end)"})]}),o.jsx("filter",{id:"featureRibbonBlur",children:o.jsx("feGaussianBlur",{stdDeviation:"3.2"})})]}),o.jsx("path",{className:"features-ribbon-underlay",d:"M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300"}),o.jsx("path",{className:"features-ribbon-glow",d:"M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300"}),o.jsx("path",{className:"features-ribbon-stroke",d:"M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300"}),o.jsx("path",{className:"features-ribbon-highlight",d:"M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243 1160 300 1080 300 C990 300 900 360 800 320 C700 280 620 260 520 300 C420 340 330 245 240 320 C150 395 75 275 10 300"}),x.map(([D,Q],ne)=>o.jsx("circle",{className:`feature-ribbon-dot ${A===p[ne].num?"is-active":""}`,cx:D,cy:Q,r:"4.5",style:{"--feature-delay":`${ne*90}ms`}},p[ne].num))]}),o.jsxs("svg",{className:"features-ribbon-svg features-ribbon--tablet",viewBox:"0 0 1000 390",preserveAspectRatio:"none","aria-hidden":"true",children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:"featureRibbonGradientTablet",x1:"0",y1:"0",x2:"1000",y2:"0",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"var(--features-ribbon-start)"}),o.jsx("stop",{offset:".52",stopColor:"var(--features-ribbon-mid)"}),o.jsx("stop",{offset:"1",stopColor:"var(--features-ribbon-end)"})]}),o.jsx("filter",{id:"featureRibbonBlurTablet",children:o.jsx("feGaussianBlur",{stdDeviation:"3.2"})})]}),o.jsx("path",{className:"features-ribbon-underlay",d:"M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300"}),o.jsx("path",{className:"features-ribbon-glow",d:"M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300"}),o.jsx("path",{className:"features-ribbon-stroke",d:"M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300"}),o.jsx("path",{className:"features-ribbon-highlight",d:"M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260 C975 300 960 300 890 300 C800 300 730 360 630 320 C530 280 470 260 370 300 C270 340 200 245 110 320 C70 350 45 275 10 300"}),d.map(([D,Q],ne)=>o.jsx("circle",{className:`feature-ribbon-dot ${A===p[ne].num?"is-active":""}`,cx:D,cy:Q,r:"4.5",style:{"--feature-delay":`${ne*90}ms`}},p[ne].num))]}),o.jsx("div",{className:"features-ribbon-mobile",children:o.jsxs("svg",{className:"features-ribbon-svg",viewBox:"0 0 42 704",preserveAspectRatio:"none","aria-hidden":"true",children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:"featureRibbonGradientMobile",x1:"0",y1:"0",x2:"0",y2:"704",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"var(--features-ribbon-start)"}),o.jsx("stop",{offset:".52",stopColor:"var(--features-ribbon-mid)"}),o.jsx("stop",{offset:"1",stopColor:"var(--features-ribbon-end)"})]}),o.jsx("filter",{id:"featureRibbonBlurMobile",children:o.jsx("feGaussianBlur",{stdDeviation:"2.5"})})]}),o.jsx("path",{className:"features-ribbon-underlay",d:"M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660"}),o.jsx("path",{className:"features-ribbon-glow",d:"M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660"}),o.jsx("path",{className:"features-ribbon-stroke",d:"M21 44 C5 65 37 111 21 132 C5 153 37 199 21 220 C5 241 37 287 21 308 C5 329 37 375 21 396 C5 417 37 463 21 484 C5 505 37 551 21 572 C5 593 37 639 21 660"}),C.map((D,Q)=>o.jsx("circle",{className:`feature-ribbon-dot ${A===p[Q].num?"is-active":""}`,cx:"21",cy:D,r:"4.5",style:{"--feature-delay":`${Q*90}ms`}},p[Q].num))]})}),V(),o.jsx("div",{className:"features-ribbon-mobile-list",children:p.map((D,Q)=>{const ne=D.icon;return o.jsxs("article",{className:"features-ribbon-mobile-item",style:{"--feature-delay":`${Q*90}ms`},onMouseEnter:()=>H(D.num),onMouseLeave:()=>H(null),onFocus:()=>H(D.num),onBlur:()=>H(null),tabIndex:0,children:[o.jsx("span",{className:"features-ribbon-mobile-icon","aria-hidden":"true",children:o.jsx(ne,{strokeWidth:2.1})}),o.jsxs("div",{children:[o.jsxs("div",{className:"features-ribbon-mobile-meta",children:[o.jsx("span",{children:D.num}),o.jsx("span",{className:"features-ribbon-mobile-dot"})]}),o.jsx("h3",{className:"font-display features-ribbon-mobile-title",children:D.title}),o.jsx("p",{className:"features-ribbon-mobile-desc",children:D.desc})]})]},D.num)})})]})]})]})},tf=()=>{const p=[{number:"01",title:"Ownership & Control",desc:"You control your mailbox and approvals.",note:"Your mailbox and approval decisions remain yours.",icon:Qc},{number:"02",title:"Secure Workspace",desc:"Role-based access and organization isolation.",note:"A guiding principle for workspace boundaries.",icon:Wa},{number:"03",title:"Privacy-Conscious AI",desc:"Responsible use of email context for AI suggestions.",note:"AI suggestions are intended to use permitted email context.",icon:ur}],x=[{role:"Mailbox Owner",access:"Personal mailbox & approvals.",icon:Qc},{role:"Workspace Admin",access:"Workspace administration.",icon:Ep},{role:"Super Admin",access:"Platform administration.",icon:ou},{role:"InBoxta AI",access:"Permitted email context.",icon:ur}];return o.jsxs("section",{id:"security",className:"privacy-orbit-section border-t py-14 lg:py-20",style:{backgroundColor:"var(--bg-canvas)",borderColor:"var(--border-subtle)"},children:[o.jsx("style",{children:`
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
      `}),o.jsxs("div",{className:"privacy-orbit-shell",children:[o.jsxs("header",{className:"privacy-orbit-header",children:[o.jsx("div",{className:"privacy-orbit-eyebrow",children:"Privacy & Control"}),o.jsxs("h2",{className:"font-display privacy-orbit-heading",children:["Your inbox. Your data. Your ",o.jsx("span",{className:"hl-mark",children:"control."})]}),o.jsx("p",{className:"privacy-orbit-intro",children:"Privacy-focused principles designed to keep email access clear and controlled."})]}),o.jsxs("div",{className:"privacy-orbit-stage",children:[o.jsx("div",{className:"privacy-orbit-ring privacy-orbit-ring--outer","aria-hidden":"true"}),o.jsx("div",{className:"privacy-orbit-ring privacy-orbit-ring--inner","aria-hidden":"true"}),o.jsxs("div",{className:"privacy-orbit-center","aria-hidden":"true",children:[o.jsx("div",{className:"privacy-orbit-halo"}),o.jsx("div",{className:"privacy-orbit-shadow"}),o.jsxs("svg",{className:"privacy-orbit-shield",viewBox:"0 0 220 250",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:"privacyShieldFace",x1:"30",y1:"20",x2:"195",y2:"220",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#FFF3C4"}),o.jsx("stop",{offset:".42",stopColor:"#E8B84F"}),o.jsx("stop",{offset:"1",stopColor:"#9B6822"})]}),o.jsxs("linearGradient",{id:"privacyShieldSide",x1:"110",y1:"28",x2:"190",y2:"220",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#F7D77F"}),o.jsx("stop",{offset:"1",stopColor:"#6F4A1D"})]}),o.jsxs("linearGradient",{id:"privacyLockFace",x1:"75",y1:"115",x2:"146",y2:"190",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{stopColor:"#FFFDF4"}),o.jsx("stop",{offset:"1",stopColor:"#D9CDAE"})]}),o.jsx("filter",{id:"privacyShieldBlur",x:"25",y:"22",width:"170",height:"205",colorInterpolationFilters:"sRGB",filterUnits:"userSpaceOnUse",children:o.jsx("feGaussianBlur",{stdDeviation:"8"})})]}),o.jsx("path",{d:"M110 24 180 52v58c0 47-29 83-70 108-41-25-70-61-70-108V52l70-28Z",fill:"#DFAF47",opacity:".26",filter:"url(#privacyShieldBlur)"}),o.jsx("path",{d:"m110 20 68 27v60c0 45-26 79-68 104-42-25-68-59-68-104V47l68-27Z",fill:"#65491F",opacity:".6",transform:"translate(0 7)"}),o.jsx("path",{d:"m110 14 68 27v60c0 45-26 79-68 104-42-25-68-59-68-104V41l68-27Z",fill:"url(#privacyShieldFace)",stroke:"#FFE6A0",strokeWidth:"2.5"}),o.jsx("path",{d:"m110 14 68 27v60c0 45-26 79-68 104V14Z",fill:"url(#privacyShieldSide)",opacity:".48"}),o.jsx("path",{d:"m110 29 54 21v51c0 36-20 64-54 86-34-22-54-50-54-86V50l54-21Z",stroke:"#FFF3CF",strokeOpacity:".68",strokeWidth:"1.5"}),o.jsx("path",{d:"M86 105V91a24 24 0 0 1 48 0v14",stroke:"#71511F",strokeWidth:"11",strokeLinecap:"round"}),o.jsx("path",{d:"M86 105V91a24 24 0 0 1 48 0v14",stroke:"#FFF9E9",strokeWidth:"7",strokeLinecap:"round"}),o.jsx("rect",{x:"72",y:"106",width:"76",height:"64",rx:"14",fill:"#9B702C",opacity:".34",transform:"translate(0 5)"}),o.jsx("rect",{x:"72",y:"101",width:"76",height:"64",rx:"14",fill:"url(#privacyLockFace)",stroke:"#FFF8E6",strokeWidth:"2"}),o.jsx("circle",{cx:"110",cy:"127",r:"7",fill:"#8B6429"}),o.jsx("path",{d:"M110 133v13",stroke:"#8B6429",strokeWidth:"5",strokeLinecap:"round"}),o.jsx("path",{d:"m88 157 22 7 22-7",stroke:"#B98A3C",strokeOpacity:".55",strokeWidth:"2",strokeLinecap:"round"})]})]}),p.map(({number:d,title:z,desc:b,note:C,icon:E},N)=>o.jsxs("article",{className:`privacy-orbit-pillar ${N===0?"privacy-orbit-pillar--owner":N===1?"privacy-orbit-pillar--workspace":"privacy-orbit-pillar--ai"}`,tabIndex:0,"aria-label":`${d}. ${z}. ${b}`,children:[o.jsxs("div",{className:"privacy-orbit-pillar-top",children:[o.jsx("span",{className:"privacy-orbit-icon",children:o.jsx(E,{size:21,strokeWidth:1.6,"aria-hidden":"true"})}),o.jsx("span",{className:"privacy-orbit-number",children:d})]}),o.jsx("h3",{className:"font-display privacy-orbit-title",children:z}),o.jsx("p",{className:"privacy-orbit-desc",children:b}),o.jsxs("span",{className:"privacy-orbit-tooltip",role:"tooltip",children:[C," Illustrative, not a verified live control."]})]},d))]}),o.jsxs("div",{className:"privacy-boundary",children:[o.jsxs("div",{className:"privacy-boundary-head",children:[o.jsx("h3",{className:"privacy-boundary-title",children:"Data Visibility Boundary"}),o.jsxs("span",{className:"privacy-boundary-indicator",children:[o.jsx("span",{"aria-hidden":"true"}),"Illustrative – Not Yet Live"]})]}),o.jsx("div",{className:"privacy-boundary-roles",role:"list","aria-label":"Conceptual data visibility roles",children:x.map(({role:d,access:z,icon:b})=>o.jsxs("div",{className:"privacy-boundary-role",role:"listitem",children:[o.jsx(b,{className:"privacy-boundary-icon",size:17,strokeWidth:1.7,"aria-hidden":"true"}),o.jsxs("div",{children:[o.jsx("div",{className:"privacy-boundary-name",children:d}),o.jsx("p",{className:"privacy-boundary-access",children:z})]})]},d))})]})]})]})},rf=({onOpenModal:p})=>{const x=[{name:"Individual Free",tagline:"Get started with smarter email organization.",pricePlaceholder:"$0 / Free Tier",priceNote:"Configurable starter allowance",highlighted:!1,cta:"Start Free",specs:["1 Gmail mailbox","Starter monthly AI quota","Standard AI reply drafts","Email categorization","Action & deadline detection","Individual workspace"]},{name:"Individual Pro",tagline:"Advanced AI assistance for busy professionals.",pricePlaceholder:"$[Configurable] / mo",priceNote:"Managed AI quota included",highlighted:!0,badge:"Most Popular",cta:"Start Pro Trial",specs:["1 Gmail mailbox","Expanded high-volume AI quota","Full AI reply drafts","Reply Completeness Checker","Follow-ups & commitment tracking","Ask AI capabilities"]},{name:"Individual BYOK",tagline:"Use your own API key with greater billing control.",pricePlaceholder:"$[Configurable] / mo",priceNote:"Platform license + your API key",highlighted:!1,cta:"Select BYOK",specs:["1 Gmail mailbox","Bring your own API key","Limits based on your API key","Full AI reply drafts","Reply Completeness Checker","Encrypted API key storage"]},{name:"Business",tagline:"Coordinate team email and project work in one place.",pricePlaceholder:"Custom / Per Seat",priceNote:"Configurable workspace limits",highlighted:!1,cta:"Contact Sales",specs:["Multi-mailbox team support","Organization-wide AI usage limits","Full AI reply drafts","Blocker & decision tracking","Role-based admin controls","Optional Managed AI or Organization BYOK"]}];return o.jsx("section",{id:"pricing",className:"py-14 lg:py-20 border-t",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"text-center max-w-2xl mx-auto",children:[o.jsx("span",{className:"text-xs font-mono-code uppercase tracking-widest font-semibold",style:{color:"var(--accent-primary)"},children:"Plans & Architecture"}),o.jsxs("h2",{className:"font-display font-bold text-balance text-2xl leading-tight sm:text-3xl lg:text-[2.125rem] mt-2",style:{color:"var(--text-primary)"},children:[o.jsx("span",{className:"hl-mark",children:"Flexible plans"})," for individuals and teams"]}),o.jsx("p",{className:"mt-3 text-sm leading-relaxed sm:text-base",style:{color:"var(--text-secondary)"},children:"Choose managed AI quotas or bring your own API key. Commercial pricing tiers are configurable per workspace deployment."})]}),o.jsx("div",{className:"mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 items-stretch",children:x.map(d=>o.jsxs("div",{className:"surface-transition rounded-2xl border p-5 flex flex-col justify-between relative",style:{backgroundColor:"var(--surface-primary)",borderColor:d.highlighted?"var(--accent-primary)":"var(--border-subtle)",boxShadow:d.highlighted?"var(--shadow-lg)":"var(--shadow-sm)"},children:[d.badge&&o.jsx("span",{className:"absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-semibold",style:{backgroundColor:"var(--accent-fill)",color:"var(--on-accent)"},children:d.badge}),o.jsxs("div",{children:[o.jsx("h3",{className:"font-display font-bold text-lg",style:{color:"var(--text-primary)"},children:d.name}),o.jsx("p",{className:"text-xs mt-1.5 leading-relaxed min-h-[36px]",style:{color:"var(--text-secondary)"},children:d.tagline}),o.jsxs("div",{className:"mt-4 pt-4 pb-4 border-t border-b",style:{borderColor:"var(--border-subtle)"},children:[o.jsx("div",{className:"font-display font-bold text-xl",style:{color:"var(--text-primary)"},children:d.pricePlaceholder}),o.jsx("div",{className:"text-[11px] font-mono-code mt-0.5",style:{color:"var(--text-secondary)"},children:d.priceNote})]}),o.jsx("ul",{className:"mt-4 space-y-2.5",children:d.specs.map((z,b)=>o.jsx("li",{className:"text-xs font-semibold leading-relaxed",style:{color:"var(--text-primary)"},children:z},b))})]}),o.jsx("button",{type:"button",onClick:()=>p(d.name==="Business"?"contact":"signup",d.name),className:"mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer border",style:{backgroundColor:d.highlighted?"var(--accent-fill)":"var(--surface-secondary)",borderColor:d.highlighted?"var(--accent-fill)":"var(--border-subtle)",color:d.highlighted?"var(--on-accent)":"var(--text-primary)"},children:d.cta})]},d.name))})]})})},nf=({onOpenModal:p})=>o.jsxs("section",{className:"cta-section relative isolate overflow-x-clip py-16 sm:py-20 lg:py-24",children:[o.jsxs("div",{"aria-hidden":"true",className:"cta-art -z-10",children:[o.jsx("div",{className:"cta-base"}),o.jsx("div",{className:"cta-monitor"}),o.jsx("div",{className:"cta-veil"}),o.jsx("span",{className:"cta-ring"})]}),o.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center",children:[o.jsx("div",{className:"cta-chip inline-flex items-center rounded-full px-4 py-1.5 text-xs sm:text-sm font-mono-code font-semibold uppercase tracking-wide",children:"Pending Work Zero, not Inbox Zero"}),o.jsxs("h2",{className:"font-display mt-5 font-extrabold text-balance text-3xl leading-[1.1] sm:text-5xl lg:text-[3.25rem] tracking-tight max-w-3xl lg:max-w-none mx-auto",style:{color:"var(--cta-ink)"},children:["Make every email move ",o.jsx("span",{className:"hl-mark",children:"work forward"}),"."]}),o.jsx("p",{className:"mt-5 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto text-balance",style:{color:"var(--cta-body)"},children:"Connect your Gmail inbox in seconds, extract your real commitments, and stay in complete control of every reply."}),o.jsx("div",{className:"mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5",children:o.jsxs("button",{type:"button",onClick:()=>p("signup"),className:"cta-button w-full sm:w-auto px-9 py-3.5 sm:py-4 rounded-2xl text-base sm:text-lg font-semibold flex items-center justify-center gap-2.5 cursor-pointer",children:["Start Free",o.jsx(ru,{className:"w-5 h-5"})]})}),o.jsx("p",{className:"mt-6 text-xs sm:text-sm",style:{color:"var(--cta-body)"},children:"Gmail supported today • Outlook coming soon • AI never sends without your approval"})]})]}),of=({onOpenInfoModal:p})=>{const x={Product:[{label:"Product",href:"#product"},{label:"Features",href:"#features"},{label:"Security",href:"#security"},{label:"Pricing",href:"#pricing"}],Resources:[{label:"Documentation",modalKey:"documentation"},{label:"Contact",modalKey:"contact"}],Legal:[{label:"Privacy Policy",modalKey:"privacy"},{label:"Terms of Service",modalKey:"terms"}]};return o.jsx("footer",{"data-theme":"dark",className:"tb-footer relative border-t py-10",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)"},children:o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b",style:{borderColor:"var(--border-subtle)"},children:[o.jsxs("div",{className:"md:col-span-5",children:[o.jsx("div",{className:"flex items-center gap-2.5",children:o.jsx(Ua,{size:26})}),o.jsx("p",{className:"mt-3 text-sm leading-relaxed max-w-sm",style:{color:"var(--text-secondary)"},children:"AI-powered email and work management built for Pending Work Zero. Turn inbox conversations into clear actions while keeping complete human control."}),o.jsx("div",{className:"mt-4 text-xs font-mono-code",style:{color:"var(--text-secondary)"},children:"Gmail Integration Available • Outlook Planned"})]}),o.jsx("div",{className:"md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8",children:Object.entries(x).map(([d,z])=>o.jsxs("div",{children:[o.jsx("h3",{className:"text-xs font-mono-code uppercase tracking-wider font-semibold mb-3.5",style:{color:"var(--text-primary)"},children:d}),o.jsx("ul",{className:"space-y-2.5",children:z.map(b=>o.jsx("li",{children:b.href?o.jsx("a",{href:b.href,className:"text-sm transition-opacity hover:opacity-80",style:{color:"var(--text-secondary)"},children:b.label}):o.jsx("button",{type:"button",onClick:()=>p(b.modalKey),className:"text-sm transition-opacity hover:opacity-80 cursor-pointer text-left",style:{color:"var(--text-secondary)"},children:b.label})},b.label))})]},d))})]}),o.jsxs("div",{className:"pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs",style:{color:"var(--text-secondary)"},children:[o.jsxs("div",{children:["© ",new Date().getFullYear()," InBoxta. All rights reserved."]}),o.jsx("div",{children:"Pending Work Zero • Human-Approved AI Execution"})]})]})})},af=({modalState:p,onClose:x})=>{const[d,z]=Z.useState(""),[b,C]=Z.useState(!1);if(Z.useEffect(()=>{C(!1),z("")},[p]),!p.open)return null;const{type:E,plan:N}=p,A={documentation:{title:"InBoxta Product Documentation",subtitle:"Architecture & Workspace Guide",body:["1. Connecting Gmail: Authenticate via scoped Google OAuth 2.0. InBoxta indexes incoming threads to extract actionable requests, deadlines, and follow-up obligations.","2. Pending Work Zero Workflow: Instead of archiving messages prematurely, work items remain visible in your dashboard until resolved or marked complete.","3. Reply Completeness & Approval: AI prepares draft replies and checks them against every question asked in the thread. Outgoing mail is only sent when you click Approve & Send.","4. BYOK Configuration: Individual BYOK and Business workspaces can configure encrypted model provider keys directly in Workspace Settings."]},privacy:{title:"Privacy Policy Overview",subtitle:"Mailbox Ownership & Data Isolation",body:["Mailbox Ownership: Every connected mailbox belongs exclusively to its individual account owner.","Strict Access Controls: Organization Admins cannot read other users’ email content. Super Admins only access platform-level operational metadata, never user email bodies.","Credential Protection: OAuth tokens and optional BYOK API keys are encrypted at rest and in transit."]},terms:{title:"Terms of Service Overview",subtitle:"Human-in-the-Loop Responsibility",body:["User Control: InBoxta acts as an AI preparation and organization assistant. You retain full responsibility and approval authority over all outgoing communications.","Workspace Usage: Accounts are governed by fair-use AI analysis quotas corresponding to your selected plan (Individual Free, Pro, BYOK, or Business)."]}},H=E==="documentation"||E==="privacy"||E==="terms";return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs",role:"dialog","aria-modal":"true",onClick:x,children:o.jsxs("div",{className:"w-full max-w-md rounded-2xl border p-6 sm:p-7 relative surface-transition",style:{backgroundColor:"var(--surface-primary)",borderColor:"var(--border-subtle)",boxShadow:"var(--shadow-lg)"},onClick:T=>T.stopPropagation(),children:[o.jsx("button",{type:"button",onClick:x,"aria-label":"Close modal",className:"absolute top-4 right-4 p-1.5 rounded-lg border cursor-pointer",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)",color:"var(--text-secondary)"},children:o.jsx(lu,{className:"w-4 h-4"})}),H?o.jsxs("div",{children:[o.jsx("div",{className:"text-xs font-mono-code uppercase",style:{color:"var(--accent-primary)"},children:A[E].subtitle}),o.jsx("h3",{className:"font-display font-bold text-xl mt-1",style:{color:"var(--text-primary)"},children:A[E].title}),o.jsx("div",{className:"mt-4 space-y-3",children:A[E].body.map((T,V)=>o.jsx("p",{className:"text-xs leading-relaxed",style:{color:"var(--text-secondary)"},children:T},V))}),o.jsx("button",{type:"button",onClick:x,className:"btn-accent mt-6 w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer",children:"Close"})]}):o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2.5 mb-4",children:[o.jsx(Ua,{size:28,wordmark:!1,decorative:!0}),o.jsx("span",{className:"font-display font-bold text-lg",style:{color:"var(--text-primary)"},children:E==="login"?"Log in to InBoxta":E==="contact"?"Contact InBoxta Business":`Start Free${N?` — ${N}`:""}`})]}),b?o.jsxs("div",{className:"p-4 rounded-xl border text-center space-y-2",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)"},children:[o.jsx(Di,{className:"w-8 h-8 text-emerald-500 mx-auto"}),o.jsx("h4",{className:"text-sm font-bold",style:{color:"var(--text-primary)"},children:E==="contact"?"Inquiry Received":"Workspace Session Ready"}),o.jsx("p",{className:"text-xs leading-relaxed",style:{color:"var(--text-secondary)"},children:E==="contact"?"Our team will reach out regarding multi-mailbox Business workspace setup and custom quotas.":"Your Gmail OAuth connection preview is verified. Your mailbox remains private and human-approved."}),o.jsx("button",{type:"button",onClick:x,className:"btn-accent mt-3 px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer",children:"Return to Page"})]}):o.jsxs("form",{onSubmit:T=>{T.preventDefault(),C(!0)},className:"space-y-4",children:[o.jsx("p",{className:"text-xs leading-relaxed",style:{color:"var(--text-secondary)"},children:E==="login"?"Sign in with your connected Google Workspace or Gmail account.":E==="contact"?"Tell us about your team size and workspace requirements.":"Connect your Gmail account to transform buried requests into Pending Work Zero."}),E!=="contact"&&o.jsxs("button",{type:"button",onClick:()=>C(!0),className:"w-full py-2.5 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"},children:[o.jsx(Ai,{className:"w-4 h-4",style:{color:"var(--accent-primary)"}}),"Continue with Google (Gmail OAuth)"]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{className:"text-xs font-medium block",style:{color:"var(--text-primary)"},children:"Work Email"}),o.jsx("input",{type:"email",required:!0,value:d,onChange:T=>z(T.target.value),placeholder:"you@company.com",className:"w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none",style:{backgroundColor:"var(--surface-secondary)",borderColor:"var(--border-subtle)",color:"var(--text-primary)"}})]}),o.jsx("button",{type:"submit",className:"btn-accent w-full py-2.5 px-4 rounded-xl text-xs font-semibold cursor-pointer",children:E==="login"?"Continue":E==="contact"?"Request Business Access":"Create Free Workspace"}),o.jsx("p",{className:"text-[11px] text-center",style:{color:"var(--text-secondary)"},children:"AI never sends an email without your explicit approval."})]})]})]})})};function lf(){const[p,x]=Z.useState(()=>{try{const N=localStorage.getItem("inboxta-theme");if(N==="light"||N==="dark")return N;if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"dark"}catch{}return"light"}),[d,z]=Z.useState({open:!1,type:"signup",plan:null});Z.useEffect(()=>{document.documentElement.setAttribute("data-theme",p);try{localStorage.setItem("inboxta-theme",p)}catch{}},[p]);const b=()=>{x(N=>N==="light"?"dark":"light")},C=(N,A=null)=>{z({open:!0,type:N,plan:A})},E=()=>{z(N=>({...N,open:!1}))};return o.jsxs("div",{className:"min-h-screen flex flex-col",children:[o.jsx(_p,{}),o.jsx(Mp,{theme:p,toggleTheme:b,onOpenModal:C}),o.jsxs("main",{className:"flex-1",children:[o.jsx($p,{onOpenModal:C}),o.jsx(Kp,{}),o.jsx(Zp,{}),o.jsx(Jp,{}),o.jsx(ef,{}),o.jsx(tf,{}),o.jsx(rf,{onOpenModal:C}),o.jsx(nf,{onOpenModal:C})]}),o.jsx(of,{onOpenInfoModal:N=>C(N)}),o.jsx(af,{modalState:d,onClose:E})]})}hp.createRoot(document.getElementById("root")).render(o.jsx(sp.StrictMode,{children:o.jsx(lf,{})}));
