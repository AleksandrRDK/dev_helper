(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const x of document.querySelectorAll('link[rel="modulepreload"]'))d(x);new MutationObserver(x=>{for(const m of x)if(m.type==="childList")for(const y of m.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&d(y)}).observe(document,{childList:!0,subtree:!0});function o(x){const m={};return x.integrity&&(m.integrity=x.integrity),x.referrerPolicy&&(m.referrerPolicy=x.referrerPolicy),x.crossOrigin==="use-credentials"?m.credentials="include":x.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function d(x){if(x.ep)return;x.ep=!0;const m=o(x);fetch(x.href,m)}})();var Nr={exports:{}},Oa={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zu;function Lm(){if(zu)return Oa;zu=1;var c=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function o(d,x,m){var y=null;if(m!==void 0&&(y=""+m),x.key!==void 0&&(y=""+x.key),"key"in x){m={};for(var E in x)E!=="key"&&(m[E]=x[E])}else m=x;return x=m.ref,{$$typeof:c,type:d,key:y,ref:x!==void 0?x:null,props:m}}return Oa.Fragment=u,Oa.jsx=o,Oa.jsxs=o,Oa}var Bu;function km(){return Bu||(Bu=1,Nr.exports=Lm()),Nr.exports}var e=km(),br={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lu;function Gm(){if(Lu)return le;Lu=1;var c=Symbol.for("react.transitional.element"),u=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),y=Symbol.for("react.context"),E=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),A=Symbol.iterator;function w(_){return _===null||typeof _!="object"?null:(_=A&&_[A]||_["@@iterator"],typeof _=="function"?_:null)}var k={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},F=Object.assign,V={};function G(_,H,L){this.props=_,this.context=H,this.refs=V,this.updater=L||k}G.prototype.isReactComponent={},G.prototype.setState=function(_,H){if(typeof _!="object"&&typeof _!="function"&&_!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,_,H,"setState")},G.prototype.forceUpdate=function(_){this.updater.enqueueForceUpdate(this,_,"forceUpdate")};function I(){}I.prototype=G.prototype;function Y(_,H,L){this.props=_,this.context=H,this.refs=V,this.updater=L||k}var K=Y.prototype=new I;K.constructor=Y,F(K,G.prototype),K.isPureReactComponent=!0;var fe=Array.isArray,W={H:null,A:null,T:null,S:null,V:null},Te=Object.prototype.hasOwnProperty;function Re(_,H,L,z,Q,ce){return L=ce.ref,{$$typeof:c,type:_,key:H,ref:L!==void 0?L:null,props:ce}}function Ae(_,H){return Re(_.type,H,void 0,void 0,void 0,_.props)}function Le(_){return typeof _=="object"&&_!==null&&_.$$typeof===c}function hl(_){var H={"=":"=0",":":"=2"};return"$"+_.replace(/[=:]/g,function(L){return H[L]})}var Dl=/\/+/g;function Ye(_,H){return typeof _=="object"&&_!==null&&_.key!=null?hl(""+_.key):H.toString(36)}function vs(){}function Ss(_){switch(_.status){case"fulfilled":return _.value;case"rejected":throw _.reason;default:switch(typeof _.status=="string"?_.then(vs,vs):(_.status="pending",_.then(function(H){_.status==="pending"&&(_.status="fulfilled",_.value=H)},function(H){_.status==="pending"&&(_.status="rejected",_.reason=H)})),_.status){case"fulfilled":return _.value;case"rejected":throw _.reason}}throw _}function Xe(_,H,L,z,Q){var ce=typeof _;(ce==="undefined"||ce==="boolean")&&(_=null);var ee=!1;if(_===null)ee=!0;else switch(ce){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(_.$$typeof){case c:case u:ee=!0;break;case R:return ee=_._init,Xe(ee(_._payload),H,L,z,Q)}}if(ee)return Q=Q(_),ee=z===""?"."+Ye(_,0):z,fe(Q)?(L="",ee!=null&&(L=ee.replace(Dl,"$&/")+"/"),Xe(Q,H,L,"",function(Wl){return Wl})):Q!=null&&(Le(Q)&&(Q=Ae(Q,L+(Q.key==null||_&&_.key===Q.key?"":(""+Q.key).replace(Dl,"$&/")+"/")+ee)),H.push(Q)),1;ee=0;var Ie=z===""?".":z+":";if(fe(_))for(var pe=0;pe<_.length;pe++)z=_[pe],ce=Ie+Ye(z,pe),ee+=Xe(z,H,L,ce,Q);else if(pe=w(_),typeof pe=="function")for(_=pe.call(_),pe=0;!(z=_.next()).done;)z=z.value,ce=Ie+Ye(z,pe++),ee+=Xe(z,H,L,ce,Q);else if(ce==="object"){if(typeof _.then=="function")return Xe(Ss(_),H,L,z,Q);throw H=String(_),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(_).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return ee}function M(_,H,L){if(_==null)return _;var z=[],Q=0;return Xe(_,z,"","",function(ce){return H.call(L,ce,Q++)}),z}function B(_){if(_._status===-1){var H=_._result;H=H(),H.then(function(L){(_._status===0||_._status===-1)&&(_._status=1,_._result=L)},function(L){(_._status===0||_._status===-1)&&(_._status=2,_._result=L)}),_._status===-1&&(_._status=0,_._result=H)}if(_._status===1)return _._result.default;throw _._result}var P=typeof reportError=="function"?reportError:function(_){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof _=="object"&&_!==null&&typeof _.message=="string"?String(_.message):String(_),error:_});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",_);return}console.error(_)};function me(){}return le.Children={map:M,forEach:function(_,H,L){M(_,function(){H.apply(this,arguments)},L)},count:function(_){var H=0;return M(_,function(){H++}),H},toArray:function(_){return M(_,function(H){return H})||[]},only:function(_){if(!Le(_))throw Error("React.Children.only expected to receive a single React element child.");return _}},le.Component=G,le.Fragment=o,le.Profiler=x,le.PureComponent=Y,le.StrictMode=d,le.Suspense=v,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,le.__COMPILER_RUNTIME={__proto__:null,c:function(_){return W.H.useMemoCache(_)}},le.cache=function(_){return function(){return _.apply(null,arguments)}},le.cloneElement=function(_,H,L){if(_==null)throw Error("The argument must be a React element, but you passed "+_+".");var z=F({},_.props),Q=_.key,ce=void 0;if(H!=null)for(ee in H.ref!==void 0&&(ce=void 0),H.key!==void 0&&(Q=""+H.key),H)!Te.call(H,ee)||ee==="key"||ee==="__self"||ee==="__source"||ee==="ref"&&H.ref===void 0||(z[ee]=H[ee]);var ee=arguments.length-2;if(ee===1)z.children=L;else if(1<ee){for(var Ie=Array(ee),pe=0;pe<ee;pe++)Ie[pe]=arguments[pe+2];z.children=Ie}return Re(_.type,Q,void 0,void 0,ce,z)},le.createContext=function(_){return _={$$typeof:y,_currentValue:_,_currentValue2:_,_threadCount:0,Provider:null,Consumer:null},_.Provider=_,_.Consumer={$$typeof:m,_context:_},_},le.createElement=function(_,H,L){var z,Q={},ce=null;if(H!=null)for(z in H.key!==void 0&&(ce=""+H.key),H)Te.call(H,z)&&z!=="key"&&z!=="__self"&&z!=="__source"&&(Q[z]=H[z]);var ee=arguments.length-2;if(ee===1)Q.children=L;else if(1<ee){for(var Ie=Array(ee),pe=0;pe<ee;pe++)Ie[pe]=arguments[pe+2];Q.children=Ie}if(_&&_.defaultProps)for(z in ee=_.defaultProps,ee)Q[z]===void 0&&(Q[z]=ee[z]);return Re(_,ce,void 0,void 0,null,Q)},le.createRef=function(){return{current:null}},le.forwardRef=function(_){return{$$typeof:E,render:_}},le.isValidElement=Le,le.lazy=function(_){return{$$typeof:R,_payload:{_status:-1,_result:_},_init:B}},le.memo=function(_,H){return{$$typeof:f,type:_,compare:H===void 0?null:H}},le.startTransition=function(_){var H=W.T,L={};W.T=L;try{var z=_(),Q=W.S;Q!==null&&Q(L,z),typeof z=="object"&&z!==null&&typeof z.then=="function"&&z.then(me,P)}catch(ce){P(ce)}finally{W.T=H}},le.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},le.use=function(_){return W.H.use(_)},le.useActionState=function(_,H,L){return W.H.useActionState(_,H,L)},le.useCallback=function(_,H){return W.H.useCallback(_,H)},le.useContext=function(_){return W.H.useContext(_)},le.useDebugValue=function(){},le.useDeferredValue=function(_,H){return W.H.useDeferredValue(_,H)},le.useEffect=function(_,H,L){var z=W.H;if(typeof L=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return z.useEffect(_,H)},le.useId=function(){return W.H.useId()},le.useImperativeHandle=function(_,H,L){return W.H.useImperativeHandle(_,H,L)},le.useInsertionEffect=function(_,H){return W.H.useInsertionEffect(_,H)},le.useLayoutEffect=function(_,H){return W.H.useLayoutEffect(_,H)},le.useMemo=function(_,H){return W.H.useMemo(_,H)},le.useOptimistic=function(_,H){return W.H.useOptimistic(_,H)},le.useReducer=function(_,H,L){return W.H.useReducer(_,H,L)},le.useRef=function(_){return W.H.useRef(_)},le.useState=function(_){return W.H.useState(_)},le.useSyncExternalStore=function(_,H,L){return W.H.useSyncExternalStore(_,H,L)},le.useTransition=function(){return W.H.useTransition()},le.version="19.1.1",le}var ku;function Hr(){return ku||(ku=1,br.exports=Gm()),br.exports}var C=Hr(),vr={exports:{}},Da={},Sr={exports:{}},Tr={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gu;function qm(){return Gu||(Gu=1,(function(c){function u(M,B){var P=M.length;M.push(B);e:for(;0<P;){var me=P-1>>>1,_=M[me];if(0<x(_,B))M[me]=B,M[P]=_,P=me;else break e}}function o(M){return M.length===0?null:M[0]}function d(M){if(M.length===0)return null;var B=M[0],P=M.pop();if(P!==B){M[0]=P;e:for(var me=0,_=M.length,H=_>>>1;me<H;){var L=2*(me+1)-1,z=M[L],Q=L+1,ce=M[Q];if(0>x(z,P))Q<_&&0>x(ce,z)?(M[me]=ce,M[Q]=P,me=Q):(M[me]=z,M[L]=P,me=L);else if(Q<_&&0>x(ce,P))M[me]=ce,M[Q]=P,me=Q;else break e}}return B}function x(M,B){var P=M.sortIndex-B.sortIndex;return P!==0?P:M.id-B.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;c.unstable_now=function(){return m.now()}}else{var y=Date,E=y.now();c.unstable_now=function(){return y.now()-E}}var v=[],f=[],R=1,A=null,w=3,k=!1,F=!1,V=!1,G=!1,I=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate<"u"?setImmediate:null;function fe(M){for(var B=o(f);B!==null;){if(B.callback===null)d(f);else if(B.startTime<=M)d(f),B.sortIndex=B.expirationTime,u(v,B);else break;B=o(f)}}function W(M){if(V=!1,fe(M),!F)if(o(v)!==null)F=!0,Te||(Te=!0,Ye());else{var B=o(f);B!==null&&Xe(W,B.startTime-M)}}var Te=!1,Re=-1,Ae=5,Le=-1;function hl(){return G?!0:!(c.unstable_now()-Le<Ae)}function Dl(){if(G=!1,Te){var M=c.unstable_now();Le=M;var B=!0;try{e:{F=!1,V&&(V=!1,Y(Re),Re=-1),k=!0;var P=w;try{l:{for(fe(M),A=o(v);A!==null&&!(A.expirationTime>M&&hl());){var me=A.callback;if(typeof me=="function"){A.callback=null,w=A.priorityLevel;var _=me(A.expirationTime<=M);if(M=c.unstable_now(),typeof _=="function"){A.callback=_,fe(M),B=!0;break l}A===o(v)&&d(v),fe(M)}else d(v);A=o(v)}if(A!==null)B=!0;else{var H=o(f);H!==null&&Xe(W,H.startTime-M),B=!1}}break e}finally{A=null,w=P,k=!1}B=void 0}}finally{B?Ye():Te=!1}}}var Ye;if(typeof K=="function")Ye=function(){K(Dl)};else if(typeof MessageChannel<"u"){var vs=new MessageChannel,Ss=vs.port2;vs.port1.onmessage=Dl,Ye=function(){Ss.postMessage(null)}}else Ye=function(){I(Dl,0)};function Xe(M,B){Re=I(function(){M(c.unstable_now())},B)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(M){M.callback=null},c.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ae=0<M?Math.floor(1e3/M):5},c.unstable_getCurrentPriorityLevel=function(){return w},c.unstable_next=function(M){switch(w){case 1:case 2:case 3:var B=3;break;default:B=w}var P=w;w=B;try{return M()}finally{w=P}},c.unstable_requestPaint=function(){G=!0},c.unstable_runWithPriority=function(M,B){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var P=w;w=M;try{return B()}finally{w=P}},c.unstable_scheduleCallback=function(M,B,P){var me=c.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?me+P:me):P=me,M){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=P+_,M={id:R++,callback:B,priorityLevel:M,startTime:P,expirationTime:_,sortIndex:-1},P>me?(M.sortIndex=P,u(f,M),o(v)===null&&M===o(f)&&(V?(Y(Re),Re=-1):V=!0,Xe(W,P-me))):(M.sortIndex=_,u(v,M),F||k||(F=!0,Te||(Te=!0,Ye()))),M},c.unstable_shouldYield=hl,c.unstable_wrapCallback=function(M){var B=w;return function(){var P=w;w=B;try{return M.apply(this,arguments)}finally{w=P}}}})(Tr)),Tr}var qu;function Ym(){return qu||(qu=1,Sr.exports=qm()),Sr.exports}var Rr={exports:{}},Je={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yu;function Xm(){if(Yu)return Je;Yu=1;var c=Hr();function u(v){var f="https://react.dev/errors/"+v;if(1<arguments.length){f+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)f+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+v+"; visit "+f+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(){}var d={d:{f:o,r:function(){throw Error(u(522))},D:o,C:o,L:o,m:o,X:o,S:o,M:o},p:0,findDOMNode:null},x=Symbol.for("react.portal");function m(v,f,R){var A=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:x,key:A==null?null:""+A,children:v,containerInfo:f,implementation:R}}var y=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function E(v,f){if(v==="font")return"";if(typeof f=="string")return f==="use-credentials"?f:""}return Je.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,Je.createPortal=function(v,f){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!f||f.nodeType!==1&&f.nodeType!==9&&f.nodeType!==11)throw Error(u(299));return m(v,f,null,R)},Je.flushSync=function(v){var f=y.T,R=d.p;try{if(y.T=null,d.p=2,v)return v()}finally{y.T=f,d.p=R,d.d.f()}},Je.preconnect=function(v,f){typeof v=="string"&&(f?(f=f.crossOrigin,f=typeof f=="string"?f==="use-credentials"?f:"":void 0):f=null,d.d.C(v,f))},Je.prefetchDNS=function(v){typeof v=="string"&&d.d.D(v)},Je.preinit=function(v,f){if(typeof v=="string"&&f&&typeof f.as=="string"){var R=f.as,A=E(R,f.crossOrigin),w=typeof f.integrity=="string"?f.integrity:void 0,k=typeof f.fetchPriority=="string"?f.fetchPriority:void 0;R==="style"?d.d.S(v,typeof f.precedence=="string"?f.precedence:void 0,{crossOrigin:A,integrity:w,fetchPriority:k}):R==="script"&&d.d.X(v,{crossOrigin:A,integrity:w,fetchPriority:k,nonce:typeof f.nonce=="string"?f.nonce:void 0})}},Je.preinitModule=function(v,f){if(typeof v=="string")if(typeof f=="object"&&f!==null){if(f.as==null||f.as==="script"){var R=E(f.as,f.crossOrigin);d.d.M(v,{crossOrigin:R,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0})}}else f==null&&d.d.M(v)},Je.preload=function(v,f){if(typeof v=="string"&&typeof f=="object"&&f!==null&&typeof f.as=="string"){var R=f.as,A=E(R,f.crossOrigin);d.d.L(v,R,{crossOrigin:A,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0,type:typeof f.type=="string"?f.type:void 0,fetchPriority:typeof f.fetchPriority=="string"?f.fetchPriority:void 0,referrerPolicy:typeof f.referrerPolicy=="string"?f.referrerPolicy:void 0,imageSrcSet:typeof f.imageSrcSet=="string"?f.imageSrcSet:void 0,imageSizes:typeof f.imageSizes=="string"?f.imageSizes:void 0,media:typeof f.media=="string"?f.media:void 0})}},Je.preloadModule=function(v,f){if(typeof v=="string")if(f){var R=E(f.as,f.crossOrigin);d.d.m(v,{as:typeof f.as=="string"&&f.as!=="script"?f.as:void 0,crossOrigin:R,integrity:typeof f.integrity=="string"?f.integrity:void 0})}else d.d.m(v)},Je.requestFormReset=function(v){d.d.r(v)},Je.unstable_batchedUpdates=function(v,f){return v(f)},Je.useFormState=function(v,f,R){return y.H.useFormState(v,f,R)},Je.useFormStatus=function(){return y.H.useHostTransitionStatus()},Je.version="19.1.1",Je}var Xu;function Vm(){if(Xu)return Rr.exports;Xu=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(u){console.error(u)}}return c(),Rr.exports=Xm(),Rr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vu;function Qm(){if(Vu)return Da;Vu=1;var c=Ym(),u=Hr(),o=Vm();function d(l){var s="https://react.dev/errors/"+l;if(1<arguments.length){s+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)s+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+l+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function x(l){return!(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)}function m(l){var s=l,n=l;if(l.alternate)for(;s.return;)s=s.return;else{l=s;do s=l,(s.flags&4098)!==0&&(n=s.return),l=s.return;while(l)}return s.tag===3?n:null}function y(l){if(l.tag===13){var s=l.memoizedState;if(s===null&&(l=l.alternate,l!==null&&(s=l.memoizedState)),s!==null)return s.dehydrated}return null}function E(l){if(m(l)!==l)throw Error(d(188))}function v(l){var s=l.alternate;if(!s){if(s=m(l),s===null)throw Error(d(188));return s!==l?null:l}for(var n=l,a=s;;){var t=n.return;if(t===null)break;var i=t.alternate;if(i===null){if(a=t.return,a!==null){n=a;continue}break}if(t.child===i.child){for(i=t.child;i;){if(i===n)return E(t),l;if(i===a)return E(t),s;i=i.sibling}throw Error(d(188))}if(n.return!==a.return)n=t,a=i;else{for(var r=!1,h=t.child;h;){if(h===n){r=!0,n=t,a=i;break}if(h===a){r=!0,a=t,n=i;break}h=h.sibling}if(!r){for(h=i.child;h;){if(h===n){r=!0,n=i,a=t;break}if(h===a){r=!0,a=i,n=t;break}h=h.sibling}if(!r)throw Error(d(189))}}if(n.alternate!==a)throw Error(d(190))}if(n.tag!==3)throw Error(d(188));return n.stateNode.current===n?l:s}function f(l){var s=l.tag;if(s===5||s===26||s===27||s===6)return l;for(l=l.child;l!==null;){if(s=f(l),s!==null)return s;l=l.sibling}return null}var R=Object.assign,A=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),G=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),Y=Symbol.for("react.consumer"),K=Symbol.for("react.context"),fe=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),Te=Symbol.for("react.suspense_list"),Re=Symbol.for("react.memo"),Ae=Symbol.for("react.lazy"),Le=Symbol.for("react.activity"),hl=Symbol.for("react.memo_cache_sentinel"),Dl=Symbol.iterator;function Ye(l){return l===null||typeof l!="object"?null:(l=Dl&&l[Dl]||l["@@iterator"],typeof l=="function"?l:null)}var vs=Symbol.for("react.client.reference");function Ss(l){if(l==null)return null;if(typeof l=="function")return l.$$typeof===vs?null:l.displayName||l.name||null;if(typeof l=="string")return l;switch(l){case F:return"Fragment";case G:return"Profiler";case V:return"StrictMode";case W:return"Suspense";case Te:return"SuspenseList";case Le:return"Activity"}if(typeof l=="object")switch(l.$$typeof){case k:return"Portal";case K:return(l.displayName||"Context")+".Provider";case Y:return(l._context.displayName||"Context")+".Consumer";case fe:var s=l.render;return l=l.displayName,l||(l=s.displayName||s.name||"",l=l!==""?"ForwardRef("+l+")":"ForwardRef"),l;case Re:return s=l.displayName||null,s!==null?s:Ss(l.type)||"Memo";case Ae:s=l._payload,l=l._init;try{return Ss(l(s))}catch{}}return null}var Xe=Array.isArray,M=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B=o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P={pending:!1,data:null,method:null,action:null},me=[],_=-1;function H(l){return{current:l}}function L(l){0>_||(l.current=me[_],me[_]=null,_--)}function z(l,s){_++,me[_]=l.current,l.current=s}var Q=H(null),ce=H(null),ee=H(null),Ie=H(null);function pe(l,s){switch(z(ee,s),z(ce,l),z(Q,null),s.nodeType){case 9:case 11:l=(l=s.documentElement)&&(l=l.namespaceURI)?hu(l):0;break;default:if(l=s.tagName,s=s.namespaceURI)s=hu(s),l=ou(s,l);else switch(l){case"svg":l=1;break;case"math":l=2;break;default:l=0}}L(Q),z(Q,l)}function Wl(){L(Q),L(ce),L(ee)}function ii(l){l.memoizedState!==null&&z(Ie,l);var s=Q.current,n=ou(s,l.type);s!==n&&(z(ce,l),z(Q,n))}function La(l){ce.current===l&&(L(Q),L(ce)),Ie.current===l&&(L(Ie),Ea._currentValue=P)}var ci=Object.prototype.hasOwnProperty,ri=c.unstable_scheduleCallback,di=c.unstable_cancelCallback,_x=c.unstable_shouldYield,gx=c.unstable_requestPaint,Tl=c.unstable_now,fx=c.unstable_getCurrentPriorityLevel,Xr=c.unstable_ImmediatePriority,Vr=c.unstable_UserBlockingPriority,ka=c.unstable_NormalPriority,px=c.unstable_LowPriority,Qr=c.unstable_IdlePriority,yx=c.log,Nx=c.unstable_setDisableYieldValue,wn=null,el=null;function $l(l){if(typeof yx=="function"&&Nx(l),el&&typeof el.setStrictMode=="function")try{el.setStrictMode(wn,l)}catch{}}var ll=Math.clz32?Math.clz32:Sx,bx=Math.log,vx=Math.LN2;function Sx(l){return l>>>=0,l===0?32:31-(bx(l)/vx|0)|0}var Ga=256,qa=4194304;function Ts(l){var s=l&42;if(s!==0)return s;switch(l&-l){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return l&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return l&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return l}}function Ya(l,s,n){var a=l.pendingLanes;if(a===0)return 0;var t=0,i=l.suspendedLanes,r=l.pingedLanes;l=l.warmLanes;var h=a&134217727;return h!==0?(a=h&~i,a!==0?t=Ts(a):(r&=h,r!==0?t=Ts(r):n||(n=h&~l,n!==0&&(t=Ts(n))))):(h=a&~i,h!==0?t=Ts(h):r!==0?t=Ts(r):n||(n=a&~l,n!==0&&(t=Ts(n)))),t===0?0:s!==0&&s!==t&&(s&i)===0&&(i=t&-t,n=s&-s,i>=n||i===32&&(n&4194048)!==0)?s:t}function zn(l,s){return(l.pendingLanes&~(l.suspendedLanes&~l.pingedLanes)&s)===0}function Tx(l,s){switch(l){case 1:case 2:case 4:case 8:case 64:return s+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jr(){var l=Ga;return Ga<<=1,(Ga&4194048)===0&&(Ga=256),l}function Zr(){var l=qa;return qa<<=1,(qa&62914560)===0&&(qa=4194304),l}function hi(l){for(var s=[],n=0;31>n;n++)s.push(l);return s}function Bn(l,s){l.pendingLanes|=s,s!==268435456&&(l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0)}function Rx(l,s,n,a,t,i){var r=l.pendingLanes;l.pendingLanes=n,l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0,l.expiredLanes&=n,l.entangledLanes&=n,l.errorRecoveryDisabledLanes&=n,l.shellSuspendCounter=0;var h=l.entanglements,j=l.expirationTimes,b=l.hiddenUpdates;for(n=r&~n;0<n;){var U=31-ll(n),D=1<<U;h[U]=0,j[U]=-1;var S=b[U];if(S!==null)for(b[U]=null,U=0;U<S.length;U++){var T=S[U];T!==null&&(T.lane&=-536870913)}n&=~D}a!==0&&Kr(l,a,0),i!==0&&t===0&&l.tag!==0&&(l.suspendedLanes|=i&~(r&~s))}function Kr(l,s,n){l.pendingLanes|=s,l.suspendedLanes&=~s;var a=31-ll(s);l.entangledLanes|=s,l.entanglements[a]=l.entanglements[a]|1073741824|n&4194090}function Pr(l,s){var n=l.entangledLanes|=s;for(l=l.entanglements;n;){var a=31-ll(n),t=1<<a;t&s|l[a]&s&&(l[a]|=s),n&=~t}}function oi(l){switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=128;break;case 268435456:l=134217728;break;default:l=0}return l}function ui(l){return l&=-l,2<l?8<l?(l&134217727)!==0?32:268435456:8:2}function Fr(){var l=B.p;return l!==0?l:(l=window.event,l===void 0?32:Uu(l.type))}function Ex(l,s){var n=B.p;try{return B.p=l,s()}finally{B.p=n}}var Il=Math.random().toString(36).slice(2),Ve="__reactFiber$"+Il,Ke="__reactProps$"+Il,Js="__reactContainer$"+Il,xi="__reactEvents$"+Il,Cx="__reactListeners$"+Il,Ax="__reactHandles$"+Il,Wr="__reactResources$"+Il,Ln="__reactMarker$"+Il;function ji(l){delete l[Ve],delete l[Ke],delete l[xi],delete l[Cx],delete l[Ax]}function Zs(l){var s=l[Ve];if(s)return s;for(var n=l.parentNode;n;){if(s=n[Js]||n[Ve]){if(n=s.alternate,s.child!==null||n!==null&&n.child!==null)for(l=mu(l);l!==null;){if(n=l[Ve])return n;l=mu(l)}return s}l=n,n=l.parentNode}return null}function Ks(l){if(l=l[Ve]||l[Js]){var s=l.tag;if(s===5||s===6||s===13||s===26||s===27||s===3)return l}return null}function kn(l){var s=l.tag;if(s===5||s===26||s===27||s===6)return l.stateNode;throw Error(d(33))}function Ps(l){var s=l[Wr];return s||(s=l[Wr]={hoistableStyles:new Map,hoistableScripts:new Map}),s}function He(l){l[Ln]=!0}var $r=new Set,Ir={};function Rs(l,s){Fs(l,s),Fs(l+"Capture",s)}function Fs(l,s){for(Ir[l]=s,l=0;l<s.length;l++)$r.add(s[l])}var Ux=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ed={},ld={};function Mx(l){return ci.call(ld,l)?!0:ci.call(ed,l)?!1:Ux.test(l)?ld[l]=!0:(ed[l]=!0,!1)}function Xa(l,s,n){if(Mx(s))if(n===null)l.removeAttribute(s);else{switch(typeof n){case"undefined":case"function":case"symbol":l.removeAttribute(s);return;case"boolean":var a=s.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){l.removeAttribute(s);return}}l.setAttribute(s,""+n)}}function Va(l,s,n){if(n===null)l.removeAttribute(s);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(s);return}l.setAttribute(s,""+n)}}function Hl(l,s,n,a){if(a===null)l.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(n);return}l.setAttributeNS(s,n,""+a)}}var mi,sd;function Ws(l){if(mi===void 0)try{throw Error()}catch(n){var s=n.stack.trim().match(/\n( *(at )?)/);mi=s&&s[1]||"",sd=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+mi+l+sd}var _i=!1;function gi(l,s){if(!l||_i)return"";_i=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(s){var D=function(){throw Error()};if(Object.defineProperty(D.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(D,[])}catch(T){var S=T}Reflect.construct(l,[],D)}else{try{D.call()}catch(T){S=T}l.call(D.prototype)}}else{try{throw Error()}catch(T){S=T}(D=l())&&typeof D.catch=="function"&&D.catch(function(){})}}catch(T){if(T&&S&&typeof T.stack=="string")return[T.stack,S.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var t=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");t&&t.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),r=i[0],h=i[1];if(r&&h){var j=r.split(`
`),b=h.split(`
`);for(t=a=0;a<j.length&&!j[a].includes("DetermineComponentFrameRoot");)a++;for(;t<b.length&&!b[t].includes("DetermineComponentFrameRoot");)t++;if(a===j.length||t===b.length)for(a=j.length-1,t=b.length-1;1<=a&&0<=t&&j[a]!==b[t];)t--;for(;1<=a&&0<=t;a--,t--)if(j[a]!==b[t]){if(a!==1||t!==1)do if(a--,t--,0>t||j[a]!==b[t]){var U=`
`+j[a].replace(" at new "," at ");return l.displayName&&U.includes("<anonymous>")&&(U=U.replace("<anonymous>",l.displayName)),U}while(1<=a&&0<=t);break}}}finally{_i=!1,Error.prepareStackTrace=n}return(n=l?l.displayName||l.name:"")?Ws(n):""}function Ox(l){switch(l.tag){case 26:case 27:case 5:return Ws(l.type);case 16:return Ws("Lazy");case 13:return Ws("Suspense");case 19:return Ws("SuspenseList");case 0:case 15:return gi(l.type,!1);case 11:return gi(l.type.render,!1);case 1:return gi(l.type,!0);case 31:return Ws("Activity");default:return""}}function nd(l){try{var s="";do s+=Ox(l),l=l.return;while(l);return s}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function ol(l){switch(typeof l){case"bigint":case"boolean":case"number":case"string":case"undefined":return l;case"object":return l;default:return""}}function ad(l){var s=l.type;return(l=l.nodeName)&&l.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Dx(l){var s=ad(l)?"checked":"value",n=Object.getOwnPropertyDescriptor(l.constructor.prototype,s),a=""+l[s];if(!l.hasOwnProperty(s)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var t=n.get,i=n.set;return Object.defineProperty(l,s,{configurable:!0,get:function(){return t.call(this)},set:function(r){a=""+r,i.call(this,r)}}),Object.defineProperty(l,s,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){l._valueTracker=null,delete l[s]}}}}function Qa(l){l._valueTracker||(l._valueTracker=Dx(l))}function td(l){if(!l)return!1;var s=l._valueTracker;if(!s)return!0;var n=s.getValue(),a="";return l&&(a=ad(l)?l.checked?"true":"false":l.value),l=a,l!==n?(s.setValue(l),!0):!1}function Ja(l){if(l=l||(typeof document<"u"?document:void 0),typeof l>"u")return null;try{return l.activeElement||l.body}catch{return l.body}}var Hx=/[\n"\\]/g;function ul(l){return l.replace(Hx,function(s){return"\\"+s.charCodeAt(0).toString(16)+" "})}function fi(l,s,n,a,t,i,r,h){l.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?l.type=r:l.removeAttribute("type"),s!=null?r==="number"?(s===0&&l.value===""||l.value!=s)&&(l.value=""+ol(s)):l.value!==""+ol(s)&&(l.value=""+ol(s)):r!=="submit"&&r!=="reset"||l.removeAttribute("value"),s!=null?pi(l,r,ol(s)):n!=null?pi(l,r,ol(n)):a!=null&&l.removeAttribute("value"),t==null&&i!=null&&(l.defaultChecked=!!i),t!=null&&(l.checked=t&&typeof t!="function"&&typeof t!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?l.name=""+ol(h):l.removeAttribute("name")}function id(l,s,n,a,t,i,r,h){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(l.type=i),s!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||s!=null))return;n=n!=null?""+ol(n):"",s=s!=null?""+ol(s):n,h||s===l.value||(l.value=s),l.defaultValue=s}a=a??t,a=typeof a!="function"&&typeof a!="symbol"&&!!a,l.checked=h?l.checked:!!a,l.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(l.name=r)}function pi(l,s,n){s==="number"&&Ja(l.ownerDocument)===l||l.defaultValue===""+n||(l.defaultValue=""+n)}function $s(l,s,n,a){if(l=l.options,s){s={};for(var t=0;t<n.length;t++)s["$"+n[t]]=!0;for(n=0;n<l.length;n++)t=s.hasOwnProperty("$"+l[n].value),l[n].selected!==t&&(l[n].selected=t),t&&a&&(l[n].defaultSelected=!0)}else{for(n=""+ol(n),s=null,t=0;t<l.length;t++){if(l[t].value===n){l[t].selected=!0,a&&(l[t].defaultSelected=!0);return}s!==null||l[t].disabled||(s=l[t])}s!==null&&(s.selected=!0)}}function cd(l,s,n){if(s!=null&&(s=""+ol(s),s!==l.value&&(l.value=s),n==null)){l.defaultValue!==s&&(l.defaultValue=s);return}l.defaultValue=n!=null?""+ol(n):""}function rd(l,s,n,a){if(s==null){if(a!=null){if(n!=null)throw Error(d(92));if(Xe(a)){if(1<a.length)throw Error(d(93));a=a[0]}n=a}n==null&&(n=""),s=n}n=ol(s),l.defaultValue=n,a=l.textContent,a===n&&a!==""&&a!==null&&(l.value=a)}function Is(l,s){if(s){var n=l.firstChild;if(n&&n===l.lastChild&&n.nodeType===3){n.nodeValue=s;return}}l.textContent=s}var wx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dd(l,s,n){var a=s.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?l.setProperty(s,""):s==="float"?l.cssFloat="":l[s]="":a?l.setProperty(s,n):typeof n!="number"||n===0||wx.has(s)?s==="float"?l.cssFloat=n:l[s]=(""+n).trim():l[s]=n+"px"}function hd(l,s,n){if(s!=null&&typeof s!="object")throw Error(d(62));if(l=l.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||s!=null&&s.hasOwnProperty(a)||(a.indexOf("--")===0?l.setProperty(a,""):a==="float"?l.cssFloat="":l[a]="");for(var t in s)a=s[t],s.hasOwnProperty(t)&&n[t]!==a&&dd(l,t,a)}else for(var i in s)s.hasOwnProperty(i)&&dd(l,i,s[i])}function yi(l){if(l.indexOf("-")===-1)return!1;switch(l){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var zx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Bx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Za(l){return Bx.test(""+l)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":l}var Ni=null;function bi(l){return l=l.target||l.srcElement||window,l.correspondingUseElement&&(l=l.correspondingUseElement),l.nodeType===3?l.parentNode:l}var en=null,ln=null;function od(l){var s=Ks(l);if(s&&(l=s.stateNode)){var n=l[Ke]||null;e:switch(l=s.stateNode,s.type){case"input":if(fi(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),s=n.name,n.type==="radio"&&s!=null){for(n=l;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ul(""+s)+'"][type="radio"]'),s=0;s<n.length;s++){var a=n[s];if(a!==l&&a.form===l.form){var t=a[Ke]||null;if(!t)throw Error(d(90));fi(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name)}}for(s=0;s<n.length;s++)a=n[s],a.form===l.form&&td(a)}break e;case"textarea":cd(l,n.value,n.defaultValue);break e;case"select":s=n.value,s!=null&&$s(l,!!n.multiple,s,!1)}}}var vi=!1;function ud(l,s,n){if(vi)return l(s,n);vi=!0;try{var a=l(s);return a}finally{if(vi=!1,(en!==null||ln!==null)&&(Ot(),en&&(s=en,l=ln,ln=en=null,od(s),l)))for(s=0;s<l.length;s++)od(l[s])}}function Gn(l,s){var n=l.stateNode;if(n===null)return null;var a=n[Ke]||null;if(a===null)return null;n=a[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(l=l.type,a=!(l==="button"||l==="input"||l==="select"||l==="textarea")),l=!a;break e;default:l=!1}if(l)return null;if(n&&typeof n!="function")throw Error(d(231,s,typeof n));return n}var wl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Si=!1;if(wl)try{var qn={};Object.defineProperty(qn,"passive",{get:function(){Si=!0}}),window.addEventListener("test",qn,qn),window.removeEventListener("test",qn,qn)}catch{Si=!1}var es=null,Ti=null,Ka=null;function xd(){if(Ka)return Ka;var l,s=Ti,n=s.length,a,t="value"in es?es.value:es.textContent,i=t.length;for(l=0;l<n&&s[l]===t[l];l++);var r=n-l;for(a=1;a<=r&&s[n-a]===t[i-a];a++);return Ka=t.slice(l,1<a?1-a:void 0)}function Pa(l){var s=l.keyCode;return"charCode"in l?(l=l.charCode,l===0&&s===13&&(l=13)):l=s,l===10&&(l=13),32<=l||l===13?l:0}function Fa(){return!0}function jd(){return!1}function Pe(l){function s(n,a,t,i,r){this._reactName=n,this._targetInst=t,this.type=a,this.nativeEvent=i,this.target=r,this.currentTarget=null;for(var h in l)l.hasOwnProperty(h)&&(n=l[h],this[h]=n?n(i):i[h]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Fa:jd,this.isPropagationStopped=jd,this}return R(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Fa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Fa)},persist:function(){},isPersistent:Fa}),s}var Es={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(l){return l.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wa=Pe(Es),Yn=R({},Es,{view:0,detail:0}),Lx=Pe(Yn),Ri,Ei,Xn,$a=R({},Yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ai,button:0,buttons:0,relatedTarget:function(l){return l.relatedTarget===void 0?l.fromElement===l.srcElement?l.toElement:l.fromElement:l.relatedTarget},movementX:function(l){return"movementX"in l?l.movementX:(l!==Xn&&(Xn&&l.type==="mousemove"?(Ri=l.screenX-Xn.screenX,Ei=l.screenY-Xn.screenY):Ei=Ri=0,Xn=l),Ri)},movementY:function(l){return"movementY"in l?l.movementY:Ei}}),md=Pe($a),kx=R({},$a,{dataTransfer:0}),Gx=Pe(kx),qx=R({},Yn,{relatedTarget:0}),Ci=Pe(qx),Yx=R({},Es,{animationName:0,elapsedTime:0,pseudoElement:0}),Xx=Pe(Yx),Vx=R({},Es,{clipboardData:function(l){return"clipboardData"in l?l.clipboardData:window.clipboardData}}),Qx=Pe(Vx),Jx=R({},Es,{data:0}),_d=Pe(Jx),Zx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Px={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fx(l){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(l):(l=Px[l])?!!s[l]:!1}function Ai(){return Fx}var Wx=R({},Yn,{key:function(l){if(l.key){var s=Zx[l.key]||l.key;if(s!=="Unidentified")return s}return l.type==="keypress"?(l=Pa(l),l===13?"Enter":String.fromCharCode(l)):l.type==="keydown"||l.type==="keyup"?Kx[l.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ai,charCode:function(l){return l.type==="keypress"?Pa(l):0},keyCode:function(l){return l.type==="keydown"||l.type==="keyup"?l.keyCode:0},which:function(l){return l.type==="keypress"?Pa(l):l.type==="keydown"||l.type==="keyup"?l.keyCode:0}}),$x=Pe(Wx),Ix=R({},$a,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gd=Pe(Ix),ej=R({},Yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ai}),lj=Pe(ej),sj=R({},Es,{propertyName:0,elapsedTime:0,pseudoElement:0}),nj=Pe(sj),aj=R({},$a,{deltaX:function(l){return"deltaX"in l?l.deltaX:"wheelDeltaX"in l?-l.wheelDeltaX:0},deltaY:function(l){return"deltaY"in l?l.deltaY:"wheelDeltaY"in l?-l.wheelDeltaY:"wheelDelta"in l?-l.wheelDelta:0},deltaZ:0,deltaMode:0}),tj=Pe(aj),ij=R({},Es,{newState:0,oldState:0}),cj=Pe(ij),rj=[9,13,27,32],Ui=wl&&"CompositionEvent"in window,Vn=null;wl&&"documentMode"in document&&(Vn=document.documentMode);var dj=wl&&"TextEvent"in window&&!Vn,fd=wl&&(!Ui||Vn&&8<Vn&&11>=Vn),pd=" ",yd=!1;function Nd(l,s){switch(l){case"keyup":return rj.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bd(l){return l=l.detail,typeof l=="object"&&"data"in l?l.data:null}var sn=!1;function hj(l,s){switch(l){case"compositionend":return bd(s);case"keypress":return s.which!==32?null:(yd=!0,pd);case"textInput":return l=s.data,l===pd&&yd?null:l;default:return null}}function oj(l,s){if(sn)return l==="compositionend"||!Ui&&Nd(l,s)?(l=xd(),Ka=Ti=es=null,sn=!1,l):null;switch(l){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return fd&&s.locale!=="ko"?null:s.data;default:return null}}var uj={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vd(l){var s=l&&l.nodeName&&l.nodeName.toLowerCase();return s==="input"?!!uj[l.type]:s==="textarea"}function Sd(l,s,n,a){en?ln?ln.push(a):ln=[a]:en=a,s=Lt(s,"onChange"),0<s.length&&(n=new Wa("onChange","change",null,n,a),l.push({event:n,listeners:s}))}var Qn=null,Jn=null;function xj(l){tu(l,0)}function Ia(l){var s=kn(l);if(td(s))return l}function Td(l,s){if(l==="change")return s}var Rd=!1;if(wl){var Mi;if(wl){var Oi="oninput"in document;if(!Oi){var Ed=document.createElement("div");Ed.setAttribute("oninput","return;"),Oi=typeof Ed.oninput=="function"}Mi=Oi}else Mi=!1;Rd=Mi&&(!document.documentMode||9<document.documentMode)}function Cd(){Qn&&(Qn.detachEvent("onpropertychange",Ad),Jn=Qn=null)}function Ad(l){if(l.propertyName==="value"&&Ia(Jn)){var s=[];Sd(s,Jn,l,bi(l)),ud(xj,s)}}function jj(l,s,n){l==="focusin"?(Cd(),Qn=s,Jn=n,Qn.attachEvent("onpropertychange",Ad)):l==="focusout"&&Cd()}function mj(l){if(l==="selectionchange"||l==="keyup"||l==="keydown")return Ia(Jn)}function _j(l,s){if(l==="click")return Ia(s)}function gj(l,s){if(l==="input"||l==="change")return Ia(s)}function fj(l,s){return l===s&&(l!==0||1/l===1/s)||l!==l&&s!==s}var sl=typeof Object.is=="function"?Object.is:fj;function Zn(l,s){if(sl(l,s))return!0;if(typeof l!="object"||l===null||typeof s!="object"||s===null)return!1;var n=Object.keys(l),a=Object.keys(s);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var t=n[a];if(!ci.call(s,t)||!sl(l[t],s[t]))return!1}return!0}function Ud(l){for(;l&&l.firstChild;)l=l.firstChild;return l}function Md(l,s){var n=Ud(l);l=0;for(var a;n;){if(n.nodeType===3){if(a=l+n.textContent.length,l<=s&&a>=s)return{node:n,offset:s-l};l=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ud(n)}}function Od(l,s){return l&&s?l===s?!0:l&&l.nodeType===3?!1:s&&s.nodeType===3?Od(l,s.parentNode):"contains"in l?l.contains(s):l.compareDocumentPosition?!!(l.compareDocumentPosition(s)&16):!1:!1}function Dd(l){l=l!=null&&l.ownerDocument!=null&&l.ownerDocument.defaultView!=null?l.ownerDocument.defaultView:window;for(var s=Ja(l.document);s instanceof l.HTMLIFrameElement;){try{var n=typeof s.contentWindow.location.href=="string"}catch{n=!1}if(n)l=s.contentWindow;else break;s=Ja(l.document)}return s}function Di(l){var s=l&&l.nodeName&&l.nodeName.toLowerCase();return s&&(s==="input"&&(l.type==="text"||l.type==="search"||l.type==="tel"||l.type==="url"||l.type==="password")||s==="textarea"||l.contentEditable==="true")}var pj=wl&&"documentMode"in document&&11>=document.documentMode,nn=null,Hi=null,Kn=null,wi=!1;function Hd(l,s,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wi||nn==null||nn!==Ja(a)||(a=nn,"selectionStart"in a&&Di(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Kn&&Zn(Kn,a)||(Kn=a,a=Lt(Hi,"onSelect"),0<a.length&&(s=new Wa("onSelect","select",null,s,n),l.push({event:s,listeners:a}),s.target=nn)))}function Cs(l,s){var n={};return n[l.toLowerCase()]=s.toLowerCase(),n["Webkit"+l]="webkit"+s,n["Moz"+l]="moz"+s,n}var an={animationend:Cs("Animation","AnimationEnd"),animationiteration:Cs("Animation","AnimationIteration"),animationstart:Cs("Animation","AnimationStart"),transitionrun:Cs("Transition","TransitionRun"),transitionstart:Cs("Transition","TransitionStart"),transitioncancel:Cs("Transition","TransitionCancel"),transitionend:Cs("Transition","TransitionEnd")},zi={},wd={};wl&&(wd=document.createElement("div").style,"AnimationEvent"in window||(delete an.animationend.animation,delete an.animationiteration.animation,delete an.animationstart.animation),"TransitionEvent"in window||delete an.transitionend.transition);function As(l){if(zi[l])return zi[l];if(!an[l])return l;var s=an[l],n;for(n in s)if(s.hasOwnProperty(n)&&n in wd)return zi[l]=s[n];return l}var zd=As("animationend"),Bd=As("animationiteration"),Ld=As("animationstart"),yj=As("transitionrun"),Nj=As("transitionstart"),bj=As("transitioncancel"),kd=As("transitionend"),Gd=new Map,Bi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bi.push("scrollEnd");function bl(l,s){Gd.set(l,s),Rs(s,[l])}var qd=new WeakMap;function xl(l,s){if(typeof l=="object"&&l!==null){var n=qd.get(l);return n!==void 0?n:(s={value:l,source:s,stack:nd(s)},qd.set(l,s),s)}return{value:l,source:s,stack:nd(s)}}var jl=[],tn=0,Li=0;function et(){for(var l=tn,s=Li=tn=0;s<l;){var n=jl[s];jl[s++]=null;var a=jl[s];jl[s++]=null;var t=jl[s];jl[s++]=null;var i=jl[s];if(jl[s++]=null,a!==null&&t!==null){var r=a.pending;r===null?t.next=t:(t.next=r.next,r.next=t),a.pending=t}i!==0&&Yd(n,t,i)}}function lt(l,s,n,a){jl[tn++]=l,jl[tn++]=s,jl[tn++]=n,jl[tn++]=a,Li|=a,l.lanes|=a,l=l.alternate,l!==null&&(l.lanes|=a)}function ki(l,s,n,a){return lt(l,s,n,a),st(l)}function cn(l,s){return lt(l,null,null,s),st(l)}function Yd(l,s,n){l.lanes|=n;var a=l.alternate;a!==null&&(a.lanes|=n);for(var t=!1,i=l.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(l=i.stateNode,l===null||l._visibility&1||(t=!0)),l=i,i=i.return;return l.tag===3?(i=l.stateNode,t&&s!==null&&(t=31-ll(n),l=i.hiddenUpdates,a=l[t],a===null?l[t]=[s]:a.push(s),s.lane=n|536870912),i):null}function st(l){if(50<pa)throw pa=0,Qc=null,Error(d(185));for(var s=l.return;s!==null;)l=s,s=l.return;return l.tag===3?l.stateNode:null}var rn={};function vj(l,s,n,a){this.tag=l,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nl(l,s,n,a){return new vj(l,s,n,a)}function Gi(l){return l=l.prototype,!(!l||!l.isReactComponent)}function zl(l,s){var n=l.alternate;return n===null?(n=nl(l.tag,s,l.key,l.mode),n.elementType=l.elementType,n.type=l.type,n.stateNode=l.stateNode,n.alternate=l,l.alternate=n):(n.pendingProps=s,n.type=l.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=l.flags&65011712,n.childLanes=l.childLanes,n.lanes=l.lanes,n.child=l.child,n.memoizedProps=l.memoizedProps,n.memoizedState=l.memoizedState,n.updateQueue=l.updateQueue,s=l.dependencies,n.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},n.sibling=l.sibling,n.index=l.index,n.ref=l.ref,n.refCleanup=l.refCleanup,n}function Xd(l,s){l.flags&=65011714;var n=l.alternate;return n===null?(l.childLanes=0,l.lanes=s,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,l.type=n.type,s=n.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext}),l}function nt(l,s,n,a,t,i){var r=0;if(a=l,typeof l=="function")Gi(l)&&(r=1);else if(typeof l=="string")r=Tm(l,n,Q.current)?26:l==="html"||l==="head"||l==="body"?27:5;else e:switch(l){case Le:return l=nl(31,n,s,t),l.elementType=Le,l.lanes=i,l;case F:return Us(n.children,t,i,s);case V:r=8,t|=24;break;case G:return l=nl(12,n,s,t|2),l.elementType=G,l.lanes=i,l;case W:return l=nl(13,n,s,t),l.elementType=W,l.lanes=i,l;case Te:return l=nl(19,n,s,t),l.elementType=Te,l.lanes=i,l;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case I:case K:r=10;break e;case Y:r=9;break e;case fe:r=11;break e;case Re:r=14;break e;case Ae:r=16,a=null;break e}r=29,n=Error(d(130,l===null?"null":typeof l,"")),a=null}return s=nl(r,n,s,t),s.elementType=l,s.type=a,s.lanes=i,s}function Us(l,s,n,a){return l=nl(7,l,a,s),l.lanes=n,l}function qi(l,s,n){return l=nl(6,l,null,s),l.lanes=n,l}function Yi(l,s,n){return s=nl(4,l.children!==null?l.children:[],l.key,s),s.lanes=n,s.stateNode={containerInfo:l.containerInfo,pendingChildren:null,implementation:l.implementation},s}var dn=[],hn=0,at=null,tt=0,ml=[],_l=0,Ms=null,Bl=1,Ll="";function Os(l,s){dn[hn++]=tt,dn[hn++]=at,at=l,tt=s}function Vd(l,s,n){ml[_l++]=Bl,ml[_l++]=Ll,ml[_l++]=Ms,Ms=l;var a=Bl;l=Ll;var t=32-ll(a)-1;a&=~(1<<t),n+=1;var i=32-ll(s)+t;if(30<i){var r=t-t%5;i=(a&(1<<r)-1).toString(32),a>>=r,t-=r,Bl=1<<32-ll(s)+t|n<<t|a,Ll=i+l}else Bl=1<<i|n<<t|a,Ll=l}function Xi(l){l.return!==null&&(Os(l,1),Vd(l,1,0))}function Vi(l){for(;l===at;)at=dn[--hn],dn[hn]=null,tt=dn[--hn],dn[hn]=null;for(;l===Ms;)Ms=ml[--_l],ml[_l]=null,Ll=ml[--_l],ml[_l]=null,Bl=ml[--_l],ml[_l]=null}var Ze=null,ve=null,de=!1,Ds=null,Rl=!1,Qi=Error(d(519));function Hs(l){var s=Error(d(418,""));throw Wn(xl(s,l)),Qi}function Qd(l){var s=l.stateNode,n=l.type,a=l.memoizedProps;switch(s[Ve]=l,s[Ke]=a,n){case"dialog":te("cancel",s),te("close",s);break;case"iframe":case"object":case"embed":te("load",s);break;case"video":case"audio":for(n=0;n<Na.length;n++)te(Na[n],s);break;case"source":te("error",s);break;case"img":case"image":case"link":te("error",s),te("load",s);break;case"details":te("toggle",s);break;case"input":te("invalid",s),id(s,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0),Qa(s);break;case"select":te("invalid",s);break;case"textarea":te("invalid",s),rd(s,a.value,a.defaultValue,a.children),Qa(s)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||s.textContent===""+n||a.suppressHydrationWarning===!0||du(s.textContent,n)?(a.popover!=null&&(te("beforetoggle",s),te("toggle",s)),a.onScroll!=null&&te("scroll",s),a.onScrollEnd!=null&&te("scrollend",s),a.onClick!=null&&(s.onclick=kt),s=!0):s=!1,s||Hs(l)}function Jd(l){for(Ze=l.return;Ze;)switch(Ze.tag){case 5:case 13:Rl=!1;return;case 27:case 3:Rl=!0;return;default:Ze=Ze.return}}function Pn(l){if(l!==Ze)return!1;if(!de)return Jd(l),de=!0,!1;var s=l.tag,n;if((n=s!==3&&s!==27)&&((n=s===5)&&(n=l.type,n=!(n!=="form"&&n!=="button")||cr(l.type,l.memoizedProps)),n=!n),n&&ve&&Hs(l),Jd(l),s===13){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(d(317));e:{for(l=l.nextSibling,s=0;l;){if(l.nodeType===8)if(n=l.data,n==="/$"){if(s===0){ve=Sl(l.nextSibling);break e}s--}else n!=="$"&&n!=="$!"&&n!=="$?"||s++;l=l.nextSibling}ve=null}}else s===27?(s=ve,_s(l.type)?(l=or,or=null,ve=l):ve=s):ve=Ze?Sl(l.stateNode.nextSibling):null;return!0}function Fn(){ve=Ze=null,de=!1}function Zd(){var l=Ds;return l!==null&&($e===null?$e=l:$e.push.apply($e,l),Ds=null),l}function Wn(l){Ds===null?Ds=[l]:Ds.push(l)}var Ji=H(null),ws=null,kl=null;function ls(l,s,n){z(Ji,s._currentValue),s._currentValue=n}function Gl(l){l._currentValue=Ji.current,L(Ji)}function Zi(l,s,n){for(;l!==null;){var a=l.alternate;if((l.childLanes&s)!==s?(l.childLanes|=s,a!==null&&(a.childLanes|=s)):a!==null&&(a.childLanes&s)!==s&&(a.childLanes|=s),l===n)break;l=l.return}}function Ki(l,s,n,a){var t=l.child;for(t!==null&&(t.return=l);t!==null;){var i=t.dependencies;if(i!==null){var r=t.child;i=i.firstContext;e:for(;i!==null;){var h=i;i=t;for(var j=0;j<s.length;j++)if(h.context===s[j]){i.lanes|=n,h=i.alternate,h!==null&&(h.lanes|=n),Zi(i.return,n,l),a||(r=null);break e}i=h.next}}else if(t.tag===18){if(r=t.return,r===null)throw Error(d(341));r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),Zi(r,n,l),r=null}else r=t.child;if(r!==null)r.return=t;else for(r=t;r!==null;){if(r===l){r=null;break}if(t=r.sibling,t!==null){t.return=r.return,r=t;break}r=r.return}t=r}}function $n(l,s,n,a){l=null;for(var t=s,i=!1;t!==null;){if(!i){if((t.flags&524288)!==0)i=!0;else if((t.flags&262144)!==0)break}if(t.tag===10){var r=t.alternate;if(r===null)throw Error(d(387));if(r=r.memoizedProps,r!==null){var h=t.type;sl(t.pendingProps.value,r.value)||(l!==null?l.push(h):l=[h])}}else if(t===Ie.current){if(r=t.alternate,r===null)throw Error(d(387));r.memoizedState.memoizedState!==t.memoizedState.memoizedState&&(l!==null?l.push(Ea):l=[Ea])}t=t.return}l!==null&&Ki(s,l,n,a),s.flags|=262144}function it(l){for(l=l.firstContext;l!==null;){if(!sl(l.context._currentValue,l.memoizedValue))return!0;l=l.next}return!1}function zs(l){ws=l,kl=null,l=l.dependencies,l!==null&&(l.firstContext=null)}function Qe(l){return Kd(ws,l)}function ct(l,s){return ws===null&&zs(l),Kd(l,s)}function Kd(l,s){var n=s._currentValue;if(s={context:s,memoizedValue:n,next:null},kl===null){if(l===null)throw Error(d(308));kl=s,l.dependencies={lanes:0,firstContext:s},l.flags|=524288}else kl=kl.next=s;return n}var Sj=typeof AbortController<"u"?AbortController:function(){var l=[],s=this.signal={aborted:!1,addEventListener:function(n,a){l.push(a)}};this.abort=function(){s.aborted=!0,l.forEach(function(n){return n()})}},Tj=c.unstable_scheduleCallback,Rj=c.unstable_NormalPriority,Oe={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Pi(){return{controller:new Sj,data:new Map,refCount:0}}function In(l){l.refCount--,l.refCount===0&&Tj(Rj,function(){l.controller.abort()})}var ea=null,Fi=0,on=0,un=null;function Ej(l,s){if(ea===null){var n=ea=[];Fi=0,on=$c(),un={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Fi++,s.then(Pd,Pd),s}function Pd(){if(--Fi===0&&ea!==null){un!==null&&(un.status="fulfilled");var l=ea;ea=null,on=0,un=null;for(var s=0;s<l.length;s++)(0,l[s])()}}function Cj(l,s){var n=[],a={status:"pending",value:null,reason:null,then:function(t){n.push(t)}};return l.then(function(){a.status="fulfilled",a.value=s;for(var t=0;t<n.length;t++)(0,n[t])(s)},function(t){for(a.status="rejected",a.reason=t,t=0;t<n.length;t++)(0,n[t])(void 0)}),a}var Fd=M.S;M.S=function(l,s){typeof s=="object"&&s!==null&&typeof s.then=="function"&&Ej(l,s),Fd!==null&&Fd(l,s)};var Bs=H(null);function Wi(){var l=Bs.current;return l!==null?l:ge.pooledCache}function rt(l,s){s===null?z(Bs,Bs.current):z(Bs,s.pool)}function Wd(){var l=Wi();return l===null?null:{parent:Oe._currentValue,pool:l}}var la=Error(d(460)),$d=Error(d(474)),dt=Error(d(542)),$i={then:function(){}};function Id(l){return l=l.status,l==="fulfilled"||l==="rejected"}function ht(){}function eh(l,s,n){switch(n=l[n],n===void 0?l.push(s):n!==s&&(s.then(ht,ht),s=n),s.status){case"fulfilled":return s.value;case"rejected":throw l=s.reason,sh(l),l;default:if(typeof s.status=="string")s.then(ht,ht);else{if(l=ge,l!==null&&100<l.shellSuspendCounter)throw Error(d(482));l=s,l.status="pending",l.then(function(a){if(s.status==="pending"){var t=s;t.status="fulfilled",t.value=a}},function(a){if(s.status==="pending"){var t=s;t.status="rejected",t.reason=a}})}switch(s.status){case"fulfilled":return s.value;case"rejected":throw l=s.reason,sh(l),l}throw sa=s,la}}var sa=null;function lh(){if(sa===null)throw Error(d(459));var l=sa;return sa=null,l}function sh(l){if(l===la||l===dt)throw Error(d(483))}var ss=!1;function Ii(l){l.updateQueue={baseState:l.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ec(l,s){l=l.updateQueue,s.updateQueue===l&&(s.updateQueue={baseState:l.baseState,firstBaseUpdate:l.firstBaseUpdate,lastBaseUpdate:l.lastBaseUpdate,shared:l.shared,callbacks:null})}function ns(l){return{lane:l,tag:0,payload:null,callback:null,next:null}}function as(l,s,n){var a=l.updateQueue;if(a===null)return null;if(a=a.shared,(he&2)!==0){var t=a.pending;return t===null?s.next=s:(s.next=t.next,t.next=s),a.pending=s,s=st(l),Yd(l,null,n),s}return lt(l,a,s,n),st(l)}function na(l,s,n){if(s=s.updateQueue,s!==null&&(s=s.shared,(n&4194048)!==0)){var a=s.lanes;a&=l.pendingLanes,n|=a,s.lanes=n,Pr(l,n)}}function lc(l,s){var n=l.updateQueue,a=l.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var t=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?t=i=r:i=i.next=r,n=n.next}while(n!==null);i===null?t=i=s:i=i.next=s}else t=i=s;n={baseState:a.baseState,firstBaseUpdate:t,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},l.updateQueue=n;return}l=n.lastBaseUpdate,l===null?n.firstBaseUpdate=s:l.next=s,n.lastBaseUpdate=s}var sc=!1;function aa(){if(sc){var l=un;if(l!==null)throw l}}function ta(l,s,n,a){sc=!1;var t=l.updateQueue;ss=!1;var i=t.firstBaseUpdate,r=t.lastBaseUpdate,h=t.shared.pending;if(h!==null){t.shared.pending=null;var j=h,b=j.next;j.next=null,r===null?i=b:r.next=b,r=j;var U=l.alternate;U!==null&&(U=U.updateQueue,h=U.lastBaseUpdate,h!==r&&(h===null?U.firstBaseUpdate=b:h.next=b,U.lastBaseUpdate=j))}if(i!==null){var D=t.baseState;r=0,U=b=j=null,h=i;do{var S=h.lane&-536870913,T=S!==h.lane;if(T?(ie&S)===S:(a&S)===S){S!==0&&S===on&&(sc=!0),U!==null&&(U=U.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});e:{var $=l,J=h;S=s;var je=n;switch(J.tag){case 1:if($=J.payload,typeof $=="function"){D=$.call(je,D,S);break e}D=$;break e;case 3:$.flags=$.flags&-65537|128;case 0:if($=J.payload,S=typeof $=="function"?$.call(je,D,S):$,S==null)break e;D=R({},D,S);break e;case 2:ss=!0}}S=h.callback,S!==null&&(l.flags|=64,T&&(l.flags|=8192),T=t.callbacks,T===null?t.callbacks=[S]:T.push(S))}else T={lane:S,tag:h.tag,payload:h.payload,callback:h.callback,next:null},U===null?(b=U=T,j=D):U=U.next=T,r|=S;if(h=h.next,h===null){if(h=t.shared.pending,h===null)break;T=h,h=T.next,T.next=null,t.lastBaseUpdate=T,t.shared.pending=null}}while(!0);U===null&&(j=D),t.baseState=j,t.firstBaseUpdate=b,t.lastBaseUpdate=U,i===null&&(t.shared.lanes=0),us|=r,l.lanes=r,l.memoizedState=D}}function nh(l,s){if(typeof l!="function")throw Error(d(191,l));l.call(s)}function ah(l,s){var n=l.callbacks;if(n!==null)for(l.callbacks=null,l=0;l<n.length;l++)nh(n[l],s)}var xn=H(null),ot=H(0);function th(l,s){l=Zl,z(ot,l),z(xn,s),Zl=l|s.baseLanes}function nc(){z(ot,Zl),z(xn,xn.current)}function ac(){Zl=ot.current,L(xn),L(ot)}var ts=0,se=null,ue=null,Ue=null,ut=!1,jn=!1,Ls=!1,xt=0,ia=0,mn=null,Aj=0;function Ee(){throw Error(d(321))}function tc(l,s){if(s===null)return!1;for(var n=0;n<s.length&&n<l.length;n++)if(!sl(l[n],s[n]))return!1;return!0}function ic(l,s,n,a,t,i){return ts=i,se=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,M.H=l===null||l.memoizedState===null?Yh:Xh,Ls=!1,i=n(a,t),Ls=!1,jn&&(i=ch(s,n,a,t)),ih(l),i}function ih(l){M.H=pt;var s=ue!==null&&ue.next!==null;if(ts=0,Ue=ue=se=null,ut=!1,ia=0,mn=null,s)throw Error(d(300));l===null||we||(l=l.dependencies,l!==null&&it(l)&&(we=!0))}function ch(l,s,n,a){se=l;var t=0;do{if(jn&&(mn=null),ia=0,jn=!1,25<=t)throw Error(d(301));if(t+=1,Ue=ue=null,l.updateQueue!=null){var i=l.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}M.H=zj,i=s(n,a)}while(jn);return i}function Uj(){var l=M.H,s=l.useState()[0];return s=typeof s.then=="function"?ca(s):s,l=l.useState()[0],(ue!==null?ue.memoizedState:null)!==l&&(se.flags|=1024),s}function cc(){var l=xt!==0;return xt=0,l}function rc(l,s,n){s.updateQueue=l.updateQueue,s.flags&=-2053,l.lanes&=~n}function dc(l){if(ut){for(l=l.memoizedState;l!==null;){var s=l.queue;s!==null&&(s.pending=null),l=l.next}ut=!1}ts=0,Ue=ue=se=null,jn=!1,ia=xt=0,mn=null}function Fe(){var l={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ue===null?se.memoizedState=Ue=l:Ue=Ue.next=l,Ue}function Me(){if(ue===null){var l=se.alternate;l=l!==null?l.memoizedState:null}else l=ue.next;var s=Ue===null?se.memoizedState:Ue.next;if(s!==null)Ue=s,ue=l;else{if(l===null)throw se.alternate===null?Error(d(467)):Error(d(310));ue=l,l={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},Ue===null?se.memoizedState=Ue=l:Ue=Ue.next=l}return Ue}function hc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ca(l){var s=ia;return ia+=1,mn===null&&(mn=[]),l=eh(mn,l,s),s=se,(Ue===null?s.memoizedState:Ue.next)===null&&(s=s.alternate,M.H=s===null||s.memoizedState===null?Yh:Xh),l}function jt(l){if(l!==null&&typeof l=="object"){if(typeof l.then=="function")return ca(l);if(l.$$typeof===K)return Qe(l)}throw Error(d(438,String(l)))}function oc(l){var s=null,n=se.updateQueue;if(n!==null&&(s=n.memoCache),s==null){var a=se.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(s={data:a.data.map(function(t){return t.slice()}),index:0})))}if(s==null&&(s={data:[],index:0}),n===null&&(n=hc(),se.updateQueue=n),n.memoCache=s,n=s.data[s.index],n===void 0)for(n=s.data[s.index]=Array(l),a=0;a<l;a++)n[a]=hl;return s.index++,n}function ql(l,s){return typeof s=="function"?s(l):s}function mt(l){var s=Me();return uc(s,ue,l)}function uc(l,s,n){var a=l.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=n;var t=l.baseQueue,i=a.pending;if(i!==null){if(t!==null){var r=t.next;t.next=i.next,i.next=r}s.baseQueue=t=i,a.pending=null}if(i=l.baseState,t===null)l.memoizedState=i;else{s=t.next;var h=r=null,j=null,b=s,U=!1;do{var D=b.lane&-536870913;if(D!==b.lane?(ie&D)===D:(ts&D)===D){var S=b.revertLane;if(S===0)j!==null&&(j=j.next={lane:0,revertLane:0,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null}),D===on&&(U=!0);else if((ts&S)===S){b=b.next,S===on&&(U=!0);continue}else D={lane:0,revertLane:b.revertLane,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},j===null?(h=j=D,r=i):j=j.next=D,se.lanes|=S,us|=S;D=b.action,Ls&&n(i,D),i=b.hasEagerState?b.eagerState:n(i,D)}else S={lane:D,revertLane:b.revertLane,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},j===null?(h=j=S,r=i):j=j.next=S,se.lanes|=D,us|=D;b=b.next}while(b!==null&&b!==s);if(j===null?r=i:j.next=h,!sl(i,l.memoizedState)&&(we=!0,U&&(n=un,n!==null)))throw n;l.memoizedState=i,l.baseState=r,l.baseQueue=j,a.lastRenderedState=i}return t===null&&(a.lanes=0),[l.memoizedState,a.dispatch]}function xc(l){var s=Me(),n=s.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=l;var a=n.dispatch,t=n.pending,i=s.memoizedState;if(t!==null){n.pending=null;var r=t=t.next;do i=l(i,r.action),r=r.next;while(r!==t);sl(i,s.memoizedState)||(we=!0),s.memoizedState=i,s.baseQueue===null&&(s.baseState=i),n.lastRenderedState=i}return[i,a]}function rh(l,s,n){var a=se,t=Me(),i=de;if(i){if(n===void 0)throw Error(d(407));n=n()}else n=s();var r=!sl((ue||t).memoizedState,n);r&&(t.memoizedState=n,we=!0),t=t.queue;var h=oh.bind(null,a,t,l);if(ra(2048,8,h,[l]),t.getSnapshot!==s||r||Ue!==null&&Ue.memoizedState.tag&1){if(a.flags|=2048,_n(9,_t(),hh.bind(null,a,t,n,s),null),ge===null)throw Error(d(349));i||(ts&124)!==0||dh(a,s,n)}return n}function dh(l,s,n){l.flags|=16384,l={getSnapshot:s,value:n},s=se.updateQueue,s===null?(s=hc(),se.updateQueue=s,s.stores=[l]):(n=s.stores,n===null?s.stores=[l]:n.push(l))}function hh(l,s,n,a){s.value=n,s.getSnapshot=a,uh(s)&&xh(l)}function oh(l,s,n){return n(function(){uh(s)&&xh(l)})}function uh(l){var s=l.getSnapshot;l=l.value;try{var n=s();return!sl(l,n)}catch{return!0}}function xh(l){var s=cn(l,2);s!==null&&rl(s,l,2)}function jc(l){var s=Fe();if(typeof l=="function"){var n=l;if(l=n(),Ls){$l(!0);try{n()}finally{$l(!1)}}}return s.memoizedState=s.baseState=l,s.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ql,lastRenderedState:l},s}function jh(l,s,n,a){return l.baseState=n,uc(l,ue,typeof a=="function"?a:ql)}function Mj(l,s,n,a,t){if(ft(l))throw Error(d(485));if(l=s.action,l!==null){var i={payload:t,action:l,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){i.listeners.push(r)}};M.T!==null?n(!0):i.isTransition=!1,a(i),n=s.pending,n===null?(i.next=s.pending=i,mh(s,i)):(i.next=n.next,s.pending=n.next=i)}}function mh(l,s){var n=s.action,a=s.payload,t=l.state;if(s.isTransition){var i=M.T,r={};M.T=r;try{var h=n(t,a),j=M.S;j!==null&&j(r,h),_h(l,s,h)}catch(b){mc(l,s,b)}finally{M.T=i}}else try{i=n(t,a),_h(l,s,i)}catch(b){mc(l,s,b)}}function _h(l,s,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){gh(l,s,a)},function(a){return mc(l,s,a)}):gh(l,s,n)}function gh(l,s,n){s.status="fulfilled",s.value=n,fh(s),l.state=n,s=l.pending,s!==null&&(n=s.next,n===s?l.pending=null:(n=n.next,s.next=n,mh(l,n)))}function mc(l,s,n){var a=l.pending;if(l.pending=null,a!==null){a=a.next;do s.status="rejected",s.reason=n,fh(s),s=s.next;while(s!==a)}l.action=null}function fh(l){l=l.listeners;for(var s=0;s<l.length;s++)(0,l[s])()}function ph(l,s){return s}function yh(l,s){if(de){var n=ge.formState;if(n!==null){e:{var a=se;if(de){if(ve){l:{for(var t=ve,i=Rl;t.nodeType!==8;){if(!i){t=null;break l}if(t=Sl(t.nextSibling),t===null){t=null;break l}}i=t.data,t=i==="F!"||i==="F"?t:null}if(t){ve=Sl(t.nextSibling),a=t.data==="F!";break e}}Hs(a)}a=!1}a&&(s=n[0])}}return n=Fe(),n.memoizedState=n.baseState=s,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ph,lastRenderedState:s},n.queue=a,n=kh.bind(null,se,a),a.dispatch=n,a=jc(!1),i=yc.bind(null,se,!1,a.queue),a=Fe(),t={state:s,dispatch:null,action:l,pending:null},a.queue=t,n=Mj.bind(null,se,t,i,n),t.dispatch=n,a.memoizedState=l,[s,n,!1]}function Nh(l){var s=Me();return bh(s,ue,l)}function bh(l,s,n){if(s=uc(l,s,ph)[0],l=mt(ql)[0],typeof s=="object"&&s!==null&&typeof s.then=="function")try{var a=ca(s)}catch(r){throw r===la?dt:r}else a=s;s=Me();var t=s.queue,i=t.dispatch;return n!==s.memoizedState&&(se.flags|=2048,_n(9,_t(),Oj.bind(null,t,n),null)),[a,i,l]}function Oj(l,s){l.action=s}function vh(l){var s=Me(),n=ue;if(n!==null)return bh(s,n,l);Me(),s=s.memoizedState,n=Me();var a=n.queue.dispatch;return n.memoizedState=l,[s,a,!1]}function _n(l,s,n,a){return l={tag:l,create:n,deps:a,inst:s,next:null},s=se.updateQueue,s===null&&(s=hc(),se.updateQueue=s),n=s.lastEffect,n===null?s.lastEffect=l.next=l:(a=n.next,n.next=l,l.next=a,s.lastEffect=l),l}function _t(){return{destroy:void 0,resource:void 0}}function Sh(){return Me().memoizedState}function gt(l,s,n,a){var t=Fe();a=a===void 0?null:a,se.flags|=l,t.memoizedState=_n(1|s,_t(),n,a)}function ra(l,s,n,a){var t=Me();a=a===void 0?null:a;var i=t.memoizedState.inst;ue!==null&&a!==null&&tc(a,ue.memoizedState.deps)?t.memoizedState=_n(s,i,n,a):(se.flags|=l,t.memoizedState=_n(1|s,i,n,a))}function Th(l,s){gt(8390656,8,l,s)}function Rh(l,s){ra(2048,8,l,s)}function Eh(l,s){return ra(4,2,l,s)}function Ch(l,s){return ra(4,4,l,s)}function Ah(l,s){if(typeof s=="function"){l=l();var n=s(l);return function(){typeof n=="function"?n():s(null)}}if(s!=null)return l=l(),s.current=l,function(){s.current=null}}function Uh(l,s,n){n=n!=null?n.concat([l]):null,ra(4,4,Ah.bind(null,s,l),n)}function _c(){}function Mh(l,s){var n=Me();s=s===void 0?null:s;var a=n.memoizedState;return s!==null&&tc(s,a[1])?a[0]:(n.memoizedState=[l,s],l)}function Oh(l,s){var n=Me();s=s===void 0?null:s;var a=n.memoizedState;if(s!==null&&tc(s,a[1]))return a[0];if(a=l(),Ls){$l(!0);try{l()}finally{$l(!1)}}return n.memoizedState=[a,s],a}function gc(l,s,n){return n===void 0||(ts&1073741824)!==0?l.memoizedState=s:(l.memoizedState=n,l=zo(),se.lanes|=l,us|=l,n)}function Dh(l,s,n,a){return sl(n,s)?n:xn.current!==null?(l=gc(l,n,a),sl(l,s)||(we=!0),l):(ts&42)===0?(we=!0,l.memoizedState=n):(l=zo(),se.lanes|=l,us|=l,s)}function Hh(l,s,n,a,t){var i=B.p;B.p=i!==0&&8>i?i:8;var r=M.T,h={};M.T=h,yc(l,!1,s,n);try{var j=t(),b=M.S;if(b!==null&&b(h,j),j!==null&&typeof j=="object"&&typeof j.then=="function"){var U=Cj(j,a);da(l,s,U,cl(l))}else da(l,s,a,cl(l))}catch(D){da(l,s,{then:function(){},status:"rejected",reason:D},cl())}finally{B.p=i,M.T=r}}function Dj(){}function fc(l,s,n,a){if(l.tag!==5)throw Error(d(476));var t=wh(l).queue;Hh(l,t,s,P,n===null?Dj:function(){return zh(l),n(a)})}function wh(l){var s=l.memoizedState;if(s!==null)return s;s={memoizedState:P,baseState:P,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ql,lastRenderedState:P},next:null};var n={};return s.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ql,lastRenderedState:n},next:null},l.memoizedState=s,l=l.alternate,l!==null&&(l.memoizedState=s),s}function zh(l){var s=wh(l).next.queue;da(l,s,{},cl())}function pc(){return Qe(Ea)}function Bh(){return Me().memoizedState}function Lh(){return Me().memoizedState}function Hj(l){for(var s=l.return;s!==null;){switch(s.tag){case 24:case 3:var n=cl();l=ns(n);var a=as(s,l,n);a!==null&&(rl(a,s,n),na(a,s,n)),s={cache:Pi()},l.payload=s;return}s=s.return}}function wj(l,s,n){var a=cl();n={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},ft(l)?Gh(s,n):(n=ki(l,s,n,a),n!==null&&(rl(n,l,a),qh(n,s,a)))}function kh(l,s,n){var a=cl();da(l,s,n,a)}function da(l,s,n,a){var t={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(ft(l))Gh(s,t);else{var i=l.alternate;if(l.lanes===0&&(i===null||i.lanes===0)&&(i=s.lastRenderedReducer,i!==null))try{var r=s.lastRenderedState,h=i(r,n);if(t.hasEagerState=!0,t.eagerState=h,sl(h,r))return lt(l,s,t,0),ge===null&&et(),!1}catch{}finally{}if(n=ki(l,s,t,a),n!==null)return rl(n,l,a),qh(n,s,a),!0}return!1}function yc(l,s,n,a){if(a={lane:2,revertLane:$c(),action:a,hasEagerState:!1,eagerState:null,next:null},ft(l)){if(s)throw Error(d(479))}else s=ki(l,n,a,2),s!==null&&rl(s,l,2)}function ft(l){var s=l.alternate;return l===se||s!==null&&s===se}function Gh(l,s){jn=ut=!0;var n=l.pending;n===null?s.next=s:(s.next=n.next,n.next=s),l.pending=s}function qh(l,s,n){if((n&4194048)!==0){var a=s.lanes;a&=l.pendingLanes,n|=a,s.lanes=n,Pr(l,n)}}var pt={readContext:Qe,use:jt,useCallback:Ee,useContext:Ee,useEffect:Ee,useImperativeHandle:Ee,useLayoutEffect:Ee,useInsertionEffect:Ee,useMemo:Ee,useReducer:Ee,useRef:Ee,useState:Ee,useDebugValue:Ee,useDeferredValue:Ee,useTransition:Ee,useSyncExternalStore:Ee,useId:Ee,useHostTransitionStatus:Ee,useFormState:Ee,useActionState:Ee,useOptimistic:Ee,useMemoCache:Ee,useCacheRefresh:Ee},Yh={readContext:Qe,use:jt,useCallback:function(l,s){return Fe().memoizedState=[l,s===void 0?null:s],l},useContext:Qe,useEffect:Th,useImperativeHandle:function(l,s,n){n=n!=null?n.concat([l]):null,gt(4194308,4,Ah.bind(null,s,l),n)},useLayoutEffect:function(l,s){return gt(4194308,4,l,s)},useInsertionEffect:function(l,s){gt(4,2,l,s)},useMemo:function(l,s){var n=Fe();s=s===void 0?null:s;var a=l();if(Ls){$l(!0);try{l()}finally{$l(!1)}}return n.memoizedState=[a,s],a},useReducer:function(l,s,n){var a=Fe();if(n!==void 0){var t=n(s);if(Ls){$l(!0);try{n(s)}finally{$l(!1)}}}else t=s;return a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l,lastRenderedState:t},a.queue=l,l=l.dispatch=wj.bind(null,se,l),[a.memoizedState,l]},useRef:function(l){var s=Fe();return l={current:l},s.memoizedState=l},useState:function(l){l=jc(l);var s=l.queue,n=kh.bind(null,se,s);return s.dispatch=n,[l.memoizedState,n]},useDebugValue:_c,useDeferredValue:function(l,s){var n=Fe();return gc(n,l,s)},useTransition:function(){var l=jc(!1);return l=Hh.bind(null,se,l.queue,!0,!1),Fe().memoizedState=l,[!1,l]},useSyncExternalStore:function(l,s,n){var a=se,t=Fe();if(de){if(n===void 0)throw Error(d(407));n=n()}else{if(n=s(),ge===null)throw Error(d(349));(ie&124)!==0||dh(a,s,n)}t.memoizedState=n;var i={value:n,getSnapshot:s};return t.queue=i,Th(oh.bind(null,a,i,l),[l]),a.flags|=2048,_n(9,_t(),hh.bind(null,a,i,n,s),null),n},useId:function(){var l=Fe(),s=ge.identifierPrefix;if(de){var n=Ll,a=Bl;n=(a&~(1<<32-ll(a)-1)).toString(32)+n,s="«"+s+"R"+n,n=xt++,0<n&&(s+="H"+n.toString(32)),s+="»"}else n=Aj++,s="«"+s+"r"+n.toString(32)+"»";return l.memoizedState=s},useHostTransitionStatus:pc,useFormState:yh,useActionState:yh,useOptimistic:function(l){var s=Fe();s.memoizedState=s.baseState=l;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return s.queue=n,s=yc.bind(null,se,!0,n),n.dispatch=s,[l,s]},useMemoCache:oc,useCacheRefresh:function(){return Fe().memoizedState=Hj.bind(null,se)}},Xh={readContext:Qe,use:jt,useCallback:Mh,useContext:Qe,useEffect:Rh,useImperativeHandle:Uh,useInsertionEffect:Eh,useLayoutEffect:Ch,useMemo:Oh,useReducer:mt,useRef:Sh,useState:function(){return mt(ql)},useDebugValue:_c,useDeferredValue:function(l,s){var n=Me();return Dh(n,ue.memoizedState,l,s)},useTransition:function(){var l=mt(ql)[0],s=Me().memoizedState;return[typeof l=="boolean"?l:ca(l),s]},useSyncExternalStore:rh,useId:Bh,useHostTransitionStatus:pc,useFormState:Nh,useActionState:Nh,useOptimistic:function(l,s){var n=Me();return jh(n,ue,l,s)},useMemoCache:oc,useCacheRefresh:Lh},zj={readContext:Qe,use:jt,useCallback:Mh,useContext:Qe,useEffect:Rh,useImperativeHandle:Uh,useInsertionEffect:Eh,useLayoutEffect:Ch,useMemo:Oh,useReducer:xc,useRef:Sh,useState:function(){return xc(ql)},useDebugValue:_c,useDeferredValue:function(l,s){var n=Me();return ue===null?gc(n,l,s):Dh(n,ue.memoizedState,l,s)},useTransition:function(){var l=xc(ql)[0],s=Me().memoizedState;return[typeof l=="boolean"?l:ca(l),s]},useSyncExternalStore:rh,useId:Bh,useHostTransitionStatus:pc,useFormState:vh,useActionState:vh,useOptimistic:function(l,s){var n=Me();return ue!==null?jh(n,ue,l,s):(n.baseState=l,[l,n.queue.dispatch])},useMemoCache:oc,useCacheRefresh:Lh},gn=null,ha=0;function yt(l){var s=ha;return ha+=1,gn===null&&(gn=[]),eh(gn,l,s)}function oa(l,s){s=s.props.ref,l.ref=s!==void 0?s:null}function Nt(l,s){throw s.$$typeof===A?Error(d(525)):(l=Object.prototype.toString.call(s),Error(d(31,l==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":l)))}function Vh(l){var s=l._init;return s(l._payload)}function Qh(l){function s(p,g){if(l){var N=p.deletions;N===null?(p.deletions=[g],p.flags|=16):N.push(g)}}function n(p,g){if(!l)return null;for(;g!==null;)s(p,g),g=g.sibling;return null}function a(p){for(var g=new Map;p!==null;)p.key!==null?g.set(p.key,p):g.set(p.index,p),p=p.sibling;return g}function t(p,g){return p=zl(p,g),p.index=0,p.sibling=null,p}function i(p,g,N){return p.index=N,l?(N=p.alternate,N!==null?(N=N.index,N<g?(p.flags|=67108866,g):N):(p.flags|=67108866,g)):(p.flags|=1048576,g)}function r(p){return l&&p.alternate===null&&(p.flags|=67108866),p}function h(p,g,N,O){return g===null||g.tag!==6?(g=qi(N,p.mode,O),g.return=p,g):(g=t(g,N),g.return=p,g)}function j(p,g,N,O){var q=N.type;return q===F?U(p,g,N.props.children,O,N.key):g!==null&&(g.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===Ae&&Vh(q)===g.type)?(g=t(g,N.props),oa(g,N),g.return=p,g):(g=nt(N.type,N.key,N.props,null,p.mode,O),oa(g,N),g.return=p,g)}function b(p,g,N,O){return g===null||g.tag!==4||g.stateNode.containerInfo!==N.containerInfo||g.stateNode.implementation!==N.implementation?(g=Yi(N,p.mode,O),g.return=p,g):(g=t(g,N.children||[]),g.return=p,g)}function U(p,g,N,O,q){return g===null||g.tag!==7?(g=Us(N,p.mode,O,q),g.return=p,g):(g=t(g,N),g.return=p,g)}function D(p,g,N){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=qi(""+g,p.mode,N),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case w:return N=nt(g.type,g.key,g.props,null,p.mode,N),oa(N,g),N.return=p,N;case k:return g=Yi(g,p.mode,N),g.return=p,g;case Ae:var O=g._init;return g=O(g._payload),D(p,g,N)}if(Xe(g)||Ye(g))return g=Us(g,p.mode,N,null),g.return=p,g;if(typeof g.then=="function")return D(p,yt(g),N);if(g.$$typeof===K)return D(p,ct(p,g),N);Nt(p,g)}return null}function S(p,g,N,O){var q=g!==null?g.key:null;if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return q!==null?null:h(p,g,""+N,O);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case w:return N.key===q?j(p,g,N,O):null;case k:return N.key===q?b(p,g,N,O):null;case Ae:return q=N._init,N=q(N._payload),S(p,g,N,O)}if(Xe(N)||Ye(N))return q!==null?null:U(p,g,N,O,null);if(typeof N.then=="function")return S(p,g,yt(N),O);if(N.$$typeof===K)return S(p,g,ct(p,N),O);Nt(p,N)}return null}function T(p,g,N,O,q){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return p=p.get(N)||null,h(g,p,""+O,q);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case w:return p=p.get(O.key===null?N:O.key)||null,j(g,p,O,q);case k:return p=p.get(O.key===null?N:O.key)||null,b(g,p,O,q);case Ae:var ne=O._init;return O=ne(O._payload),T(p,g,N,O,q)}if(Xe(O)||Ye(O))return p=p.get(N)||null,U(g,p,O,q,null);if(typeof O.then=="function")return T(p,g,N,yt(O),q);if(O.$$typeof===K)return T(p,g,N,ct(g,O),q);Nt(g,O)}return null}function $(p,g,N,O){for(var q=null,ne=null,X=g,Z=g=0,Be=null;X!==null&&Z<N.length;Z++){X.index>Z?(Be=X,X=null):Be=X.sibling;var re=S(p,X,N[Z],O);if(re===null){X===null&&(X=Be);break}l&&X&&re.alternate===null&&s(p,X),g=i(re,g,Z),ne===null?q=re:ne.sibling=re,ne=re,X=Be}if(Z===N.length)return n(p,X),de&&Os(p,Z),q;if(X===null){for(;Z<N.length;Z++)X=D(p,N[Z],O),X!==null&&(g=i(X,g,Z),ne===null?q=X:ne.sibling=X,ne=X);return de&&Os(p,Z),q}for(X=a(X);Z<N.length;Z++)Be=T(X,p,Z,N[Z],O),Be!==null&&(l&&Be.alternate!==null&&X.delete(Be.key===null?Z:Be.key),g=i(Be,g,Z),ne===null?q=Be:ne.sibling=Be,ne=Be);return l&&X.forEach(function(Ns){return s(p,Ns)}),de&&Os(p,Z),q}function J(p,g,N,O){if(N==null)throw Error(d(151));for(var q=null,ne=null,X=g,Z=g=0,Be=null,re=N.next();X!==null&&!re.done;Z++,re=N.next()){X.index>Z?(Be=X,X=null):Be=X.sibling;var Ns=S(p,X,re.value,O);if(Ns===null){X===null&&(X=Be);break}l&&X&&Ns.alternate===null&&s(p,X),g=i(Ns,g,Z),ne===null?q=Ns:ne.sibling=Ns,ne=Ns,X=Be}if(re.done)return n(p,X),de&&Os(p,Z),q;if(X===null){for(;!re.done;Z++,re=N.next())re=D(p,re.value,O),re!==null&&(g=i(re,g,Z),ne===null?q=re:ne.sibling=re,ne=re);return de&&Os(p,Z),q}for(X=a(X);!re.done;Z++,re=N.next())re=T(X,p,Z,re.value,O),re!==null&&(l&&re.alternate!==null&&X.delete(re.key===null?Z:re.key),g=i(re,g,Z),ne===null?q=re:ne.sibling=re,ne=re);return l&&X.forEach(function(Bm){return s(p,Bm)}),de&&Os(p,Z),q}function je(p,g,N,O){if(typeof N=="object"&&N!==null&&N.type===F&&N.key===null&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case w:e:{for(var q=N.key;g!==null;){if(g.key===q){if(q=N.type,q===F){if(g.tag===7){n(p,g.sibling),O=t(g,N.props.children),O.return=p,p=O;break e}}else if(g.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===Ae&&Vh(q)===g.type){n(p,g.sibling),O=t(g,N.props),oa(O,N),O.return=p,p=O;break e}n(p,g);break}else s(p,g);g=g.sibling}N.type===F?(O=Us(N.props.children,p.mode,O,N.key),O.return=p,p=O):(O=nt(N.type,N.key,N.props,null,p.mode,O),oa(O,N),O.return=p,p=O)}return r(p);case k:e:{for(q=N.key;g!==null;){if(g.key===q)if(g.tag===4&&g.stateNode.containerInfo===N.containerInfo&&g.stateNode.implementation===N.implementation){n(p,g.sibling),O=t(g,N.children||[]),O.return=p,p=O;break e}else{n(p,g);break}else s(p,g);g=g.sibling}O=Yi(N,p.mode,O),O.return=p,p=O}return r(p);case Ae:return q=N._init,N=q(N._payload),je(p,g,N,O)}if(Xe(N))return $(p,g,N,O);if(Ye(N)){if(q=Ye(N),typeof q!="function")throw Error(d(150));return N=q.call(N),J(p,g,N,O)}if(typeof N.then=="function")return je(p,g,yt(N),O);if(N.$$typeof===K)return je(p,g,ct(p,N),O);Nt(p,N)}return typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint"?(N=""+N,g!==null&&g.tag===6?(n(p,g.sibling),O=t(g,N),O.return=p,p=O):(n(p,g),O=qi(N,p.mode,O),O.return=p,p=O),r(p)):n(p,g)}return function(p,g,N,O){try{ha=0;var q=je(p,g,N,O);return gn=null,q}catch(X){if(X===la||X===dt)throw X;var ne=nl(29,X,null,p.mode);return ne.lanes=O,ne.return=p,ne}finally{}}}var fn=Qh(!0),Jh=Qh(!1),gl=H(null),El=null;function is(l){var s=l.alternate;z(De,De.current&1),z(gl,l),El===null&&(s===null||xn.current!==null||s.memoizedState!==null)&&(El=l)}function Zh(l){if(l.tag===22){if(z(De,De.current),z(gl,l),El===null){var s=l.alternate;s!==null&&s.memoizedState!==null&&(El=l)}}else cs()}function cs(){z(De,De.current),z(gl,gl.current)}function Yl(l){L(gl),El===l&&(El=null),L(De)}var De=H(0);function bt(l){for(var s=l;s!==null;){if(s.tag===13){var n=s.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||hr(n)))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===l)break;for(;s.sibling===null;){if(s.return===null||s.return===l)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}function Nc(l,s,n,a){s=l.memoizedState,n=n(a,s),n=n==null?s:R({},s,n),l.memoizedState=n,l.lanes===0&&(l.updateQueue.baseState=n)}var bc={enqueueSetState:function(l,s,n){l=l._reactInternals;var a=cl(),t=ns(a);t.payload=s,n!=null&&(t.callback=n),s=as(l,t,a),s!==null&&(rl(s,l,a),na(s,l,a))},enqueueReplaceState:function(l,s,n){l=l._reactInternals;var a=cl(),t=ns(a);t.tag=1,t.payload=s,n!=null&&(t.callback=n),s=as(l,t,a),s!==null&&(rl(s,l,a),na(s,l,a))},enqueueForceUpdate:function(l,s){l=l._reactInternals;var n=cl(),a=ns(n);a.tag=2,s!=null&&(a.callback=s),s=as(l,a,n),s!==null&&(rl(s,l,n),na(s,l,n))}};function Kh(l,s,n,a,t,i,r){return l=l.stateNode,typeof l.shouldComponentUpdate=="function"?l.shouldComponentUpdate(a,i,r):s.prototype&&s.prototype.isPureReactComponent?!Zn(n,a)||!Zn(t,i):!0}function Ph(l,s,n,a){l=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(n,a),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(n,a),s.state!==l&&bc.enqueueReplaceState(s,s.state,null)}function ks(l,s){var n=s;if("ref"in s){n={};for(var a in s)a!=="ref"&&(n[a]=s[a])}if(l=l.defaultProps){n===s&&(n=R({},n));for(var t in l)n[t]===void 0&&(n[t]=l[t])}return n}var vt=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var s=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(s))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)};function Fh(l){vt(l)}function Wh(l){console.error(l)}function $h(l){vt(l)}function St(l,s){try{var n=l.onUncaughtError;n(s.value,{componentStack:s.stack})}catch(a){setTimeout(function(){throw a})}}function Ih(l,s,n){try{var a=l.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:s.tag===1?s.stateNode:null})}catch(t){setTimeout(function(){throw t})}}function vc(l,s,n){return n=ns(n),n.tag=3,n.payload={element:null},n.callback=function(){St(l,s)},n}function eo(l){return l=ns(l),l.tag=3,l}function lo(l,s,n,a){var t=n.type.getDerivedStateFromError;if(typeof t=="function"){var i=a.value;l.payload=function(){return t(i)},l.callback=function(){Ih(s,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(l.callback=function(){Ih(s,n,a),typeof t!="function"&&(xs===null?xs=new Set([this]):xs.add(this));var h=a.stack;this.componentDidCatch(a.value,{componentStack:h!==null?h:""})})}function Bj(l,s,n,a,t){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(s=n.alternate,s!==null&&$n(s,n,t,!0),n=gl.current,n!==null){switch(n.tag){case 13:return El===null?Zc():n.alternate===null&&Se===0&&(Se=3),n.flags&=-257,n.flags|=65536,n.lanes=t,a===$i?n.flags|=16384:(s=n.updateQueue,s===null?n.updateQueue=new Set([a]):s.add(a),Pc(l,a,t)),!1;case 22:return n.flags|=65536,a===$i?n.flags|=16384:(s=n.updateQueue,s===null?(s={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=s):(n=s.retryQueue,n===null?s.retryQueue=new Set([a]):n.add(a)),Pc(l,a,t)),!1}throw Error(d(435,n.tag))}return Pc(l,a,t),Zc(),!1}if(de)return s=gl.current,s!==null?((s.flags&65536)===0&&(s.flags|=256),s.flags|=65536,s.lanes=t,a!==Qi&&(l=Error(d(422),{cause:a}),Wn(xl(l,n)))):(a!==Qi&&(s=Error(d(423),{cause:a}),Wn(xl(s,n))),l=l.current.alternate,l.flags|=65536,t&=-t,l.lanes|=t,a=xl(a,n),t=vc(l.stateNode,a,t),lc(l,t),Se!==4&&(Se=2)),!1;var i=Error(d(520),{cause:a});if(i=xl(i,n),fa===null?fa=[i]:fa.push(i),Se!==4&&(Se=2),s===null)return!0;a=xl(a,n),n=s;do{switch(n.tag){case 3:return n.flags|=65536,l=t&-t,n.lanes|=l,l=vc(n.stateNode,a,l),lc(n,l),!1;case 1:if(s=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof s.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(xs===null||!xs.has(i))))return n.flags|=65536,t&=-t,n.lanes|=t,t=eo(t),lo(t,l,n,a),lc(n,t),!1}n=n.return}while(n!==null);return!1}var so=Error(d(461)),we=!1;function ke(l,s,n,a){s.child=l===null?Jh(s,null,n,a):fn(s,l.child,n,a)}function no(l,s,n,a,t){n=n.render;var i=s.ref;if("ref"in a){var r={};for(var h in a)h!=="ref"&&(r[h]=a[h])}else r=a;return zs(s),a=ic(l,s,n,r,i,t),h=cc(),l!==null&&!we?(rc(l,s,t),Xl(l,s,t)):(de&&h&&Xi(s),s.flags|=1,ke(l,s,a,t),s.child)}function ao(l,s,n,a,t){if(l===null){var i=n.type;return typeof i=="function"&&!Gi(i)&&i.defaultProps===void 0&&n.compare===null?(s.tag=15,s.type=i,to(l,s,i,a,t)):(l=nt(n.type,null,a,s,s.mode,t),l.ref=s.ref,l.return=s,s.child=l)}if(i=l.child,!Mc(l,t)){var r=i.memoizedProps;if(n=n.compare,n=n!==null?n:Zn,n(r,a)&&l.ref===s.ref)return Xl(l,s,t)}return s.flags|=1,l=zl(i,a),l.ref=s.ref,l.return=s,s.child=l}function to(l,s,n,a,t){if(l!==null){var i=l.memoizedProps;if(Zn(i,a)&&l.ref===s.ref)if(we=!1,s.pendingProps=a=i,Mc(l,t))(l.flags&131072)!==0&&(we=!0);else return s.lanes=l.lanes,Xl(l,s,t)}return Sc(l,s,n,a,t)}function io(l,s,n){var a=s.pendingProps,t=a.children,i=l!==null?l.memoizedState:null;if(a.mode==="hidden"){if((s.flags&128)!==0){if(a=i!==null?i.baseLanes|n:n,l!==null){for(t=s.child=l.child,i=0;t!==null;)i=i|t.lanes|t.childLanes,t=t.sibling;s.childLanes=i&~a}else s.childLanes=0,s.child=null;return co(l,s,a,n)}if((n&536870912)!==0)s.memoizedState={baseLanes:0,cachePool:null},l!==null&&rt(s,i!==null?i.cachePool:null),i!==null?th(s,i):nc(),Zh(s);else return s.lanes=s.childLanes=536870912,co(l,s,i!==null?i.baseLanes|n:n,n)}else i!==null?(rt(s,i.cachePool),th(s,i),cs(),s.memoizedState=null):(l!==null&&rt(s,null),nc(),cs());return ke(l,s,t,n),s.child}function co(l,s,n,a){var t=Wi();return t=t===null?null:{parent:Oe._currentValue,pool:t},s.memoizedState={baseLanes:n,cachePool:t},l!==null&&rt(s,null),nc(),Zh(s),l!==null&&$n(l,s,a,!0),null}function Tt(l,s){var n=s.ref;if(n===null)l!==null&&l.ref!==null&&(s.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(d(284));(l===null||l.ref!==n)&&(s.flags|=4194816)}}function Sc(l,s,n,a,t){return zs(s),n=ic(l,s,n,a,void 0,t),a=cc(),l!==null&&!we?(rc(l,s,t),Xl(l,s,t)):(de&&a&&Xi(s),s.flags|=1,ke(l,s,n,t),s.child)}function ro(l,s,n,a,t,i){return zs(s),s.updateQueue=null,n=ch(s,a,n,t),ih(l),a=cc(),l!==null&&!we?(rc(l,s,i),Xl(l,s,i)):(de&&a&&Xi(s),s.flags|=1,ke(l,s,n,i),s.child)}function ho(l,s,n,a,t){if(zs(s),s.stateNode===null){var i=rn,r=n.contextType;typeof r=="object"&&r!==null&&(i=Qe(r)),i=new n(a,i),s.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=bc,s.stateNode=i,i._reactInternals=s,i=s.stateNode,i.props=a,i.state=s.memoizedState,i.refs={},Ii(s),r=n.contextType,i.context=typeof r=="object"&&r!==null?Qe(r):rn,i.state=s.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Nc(s,n,r,a),i.state=s.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(r=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),r!==i.state&&bc.enqueueReplaceState(i,i.state,null),ta(s,a,i,t),aa(),i.state=s.memoizedState),typeof i.componentDidMount=="function"&&(s.flags|=4194308),a=!0}else if(l===null){i=s.stateNode;var h=s.memoizedProps,j=ks(n,h);i.props=j;var b=i.context,U=n.contextType;r=rn,typeof U=="object"&&U!==null&&(r=Qe(U));var D=n.getDerivedStateFromProps;U=typeof D=="function"||typeof i.getSnapshotBeforeUpdate=="function",h=s.pendingProps!==h,U||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(h||b!==r)&&Ph(s,i,a,r),ss=!1;var S=s.memoizedState;i.state=S,ta(s,a,i,t),aa(),b=s.memoizedState,h||S!==b||ss?(typeof D=="function"&&(Nc(s,n,D,a),b=s.memoizedState),(j=ss||Kh(s,n,j,a,S,b,r))?(U||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(s.flags|=4194308)):(typeof i.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=a,s.memoizedState=b),i.props=a,i.state=b,i.context=r,a=j):(typeof i.componentDidMount=="function"&&(s.flags|=4194308),a=!1)}else{i=s.stateNode,ec(l,s),r=s.memoizedProps,U=ks(n,r),i.props=U,D=s.pendingProps,S=i.context,b=n.contextType,j=rn,typeof b=="object"&&b!==null&&(j=Qe(b)),h=n.getDerivedStateFromProps,(b=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(r!==D||S!==j)&&Ph(s,i,a,j),ss=!1,S=s.memoizedState,i.state=S,ta(s,a,i,t),aa();var T=s.memoizedState;r!==D||S!==T||ss||l!==null&&l.dependencies!==null&&it(l.dependencies)?(typeof h=="function"&&(Nc(s,n,h,a),T=s.memoizedState),(U=ss||Kh(s,n,U,a,S,T,j)||l!==null&&l.dependencies!==null&&it(l.dependencies))?(b||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,T,j),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,T,j)),typeof i.componentDidUpdate=="function"&&(s.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof i.componentDidUpdate!="function"||r===l.memoizedProps&&S===l.memoizedState||(s.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===l.memoizedProps&&S===l.memoizedState||(s.flags|=1024),s.memoizedProps=a,s.memoizedState=T),i.props=a,i.state=T,i.context=j,a=U):(typeof i.componentDidUpdate!="function"||r===l.memoizedProps&&S===l.memoizedState||(s.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===l.memoizedProps&&S===l.memoizedState||(s.flags|=1024),a=!1)}return i=a,Tt(l,s),a=(s.flags&128)!==0,i||a?(i=s.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),s.flags|=1,l!==null&&a?(s.child=fn(s,l.child,null,t),s.child=fn(s,null,n,t)):ke(l,s,n,t),s.memoizedState=i.state,l=s.child):l=Xl(l,s,t),l}function oo(l,s,n,a){return Fn(),s.flags|=256,ke(l,s,n,a),s.child}var Tc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Rc(l){return{baseLanes:l,cachePool:Wd()}}function Ec(l,s,n){return l=l!==null?l.childLanes&~n:0,s&&(l|=fl),l}function uo(l,s,n){var a=s.pendingProps,t=!1,i=(s.flags&128)!==0,r;if((r=i)||(r=l!==null&&l.memoizedState===null?!1:(De.current&2)!==0),r&&(t=!0,s.flags&=-129),r=(s.flags&32)!==0,s.flags&=-33,l===null){if(de){if(t?is(s):cs(),de){var h=ve,j;if(j=h){e:{for(j=h,h=Rl;j.nodeType!==8;){if(!h){h=null;break e}if(j=Sl(j.nextSibling),j===null){h=null;break e}}h=j}h!==null?(s.memoizedState={dehydrated:h,treeContext:Ms!==null?{id:Bl,overflow:Ll}:null,retryLane:536870912,hydrationErrors:null},j=nl(18,null,null,0),j.stateNode=h,j.return=s,s.child=j,Ze=s,ve=null,j=!0):j=!1}j||Hs(s)}if(h=s.memoizedState,h!==null&&(h=h.dehydrated,h!==null))return hr(h)?s.lanes=32:s.lanes=536870912,null;Yl(s)}return h=a.children,a=a.fallback,t?(cs(),t=s.mode,h=Rt({mode:"hidden",children:h},t),a=Us(a,t,n,null),h.return=s,a.return=s,h.sibling=a,s.child=h,t=s.child,t.memoizedState=Rc(n),t.childLanes=Ec(l,r,n),s.memoizedState=Tc,a):(is(s),Cc(s,h))}if(j=l.memoizedState,j!==null&&(h=j.dehydrated,h!==null)){if(i)s.flags&256?(is(s),s.flags&=-257,s=Ac(l,s,n)):s.memoizedState!==null?(cs(),s.child=l.child,s.flags|=128,s=null):(cs(),t=a.fallback,h=s.mode,a=Rt({mode:"visible",children:a.children},h),t=Us(t,h,n,null),t.flags|=2,a.return=s,t.return=s,a.sibling=t,s.child=a,fn(s,l.child,null,n),a=s.child,a.memoizedState=Rc(n),a.childLanes=Ec(l,r,n),s.memoizedState=Tc,s=t);else if(is(s),hr(h)){if(r=h.nextSibling&&h.nextSibling.dataset,r)var b=r.dgst;r=b,a=Error(d(419)),a.stack="",a.digest=r,Wn({value:a,source:null,stack:null}),s=Ac(l,s,n)}else if(we||$n(l,s,n,!1),r=(n&l.childLanes)!==0,we||r){if(r=ge,r!==null&&(a=n&-n,a=(a&42)!==0?1:oi(a),a=(a&(r.suspendedLanes|n))!==0?0:a,a!==0&&a!==j.retryLane))throw j.retryLane=a,cn(l,a),rl(r,l,a),so;h.data==="$?"||Zc(),s=Ac(l,s,n)}else h.data==="$?"?(s.flags|=192,s.child=l.child,s=null):(l=j.treeContext,ve=Sl(h.nextSibling),Ze=s,de=!0,Ds=null,Rl=!1,l!==null&&(ml[_l++]=Bl,ml[_l++]=Ll,ml[_l++]=Ms,Bl=l.id,Ll=l.overflow,Ms=s),s=Cc(s,a.children),s.flags|=4096);return s}return t?(cs(),t=a.fallback,h=s.mode,j=l.child,b=j.sibling,a=zl(j,{mode:"hidden",children:a.children}),a.subtreeFlags=j.subtreeFlags&65011712,b!==null?t=zl(b,t):(t=Us(t,h,n,null),t.flags|=2),t.return=s,a.return=s,a.sibling=t,s.child=a,a=t,t=s.child,h=l.child.memoizedState,h===null?h=Rc(n):(j=h.cachePool,j!==null?(b=Oe._currentValue,j=j.parent!==b?{parent:b,pool:b}:j):j=Wd(),h={baseLanes:h.baseLanes|n,cachePool:j}),t.memoizedState=h,t.childLanes=Ec(l,r,n),s.memoizedState=Tc,a):(is(s),n=l.child,l=n.sibling,n=zl(n,{mode:"visible",children:a.children}),n.return=s,n.sibling=null,l!==null&&(r=s.deletions,r===null?(s.deletions=[l],s.flags|=16):r.push(l)),s.child=n,s.memoizedState=null,n)}function Cc(l,s){return s=Rt({mode:"visible",children:s},l.mode),s.return=l,l.child=s}function Rt(l,s){return l=nl(22,l,null,s),l.lanes=0,l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},l}function Ac(l,s,n){return fn(s,l.child,null,n),l=Cc(s,s.pendingProps.children),l.flags|=2,s.memoizedState=null,l}function xo(l,s,n){l.lanes|=s;var a=l.alternate;a!==null&&(a.lanes|=s),Zi(l.return,s,n)}function Uc(l,s,n,a,t){var i=l.memoizedState;i===null?l.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:t}:(i.isBackwards=s,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=t)}function jo(l,s,n){var a=s.pendingProps,t=a.revealOrder,i=a.tail;if(ke(l,s,a.children,n),a=De.current,(a&2)!==0)a=a&1|2,s.flags|=128;else{if(l!==null&&(l.flags&128)!==0)e:for(l=s.child;l!==null;){if(l.tag===13)l.memoizedState!==null&&xo(l,n,s);else if(l.tag===19)xo(l,n,s);else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break e;for(;l.sibling===null;){if(l.return===null||l.return===s)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}a&=1}switch(z(De,a),t){case"forwards":for(n=s.child,t=null;n!==null;)l=n.alternate,l!==null&&bt(l)===null&&(t=n),n=n.sibling;n=t,n===null?(t=s.child,s.child=null):(t=n.sibling,n.sibling=null),Uc(s,!1,t,n,i);break;case"backwards":for(n=null,t=s.child,s.child=null;t!==null;){if(l=t.alternate,l!==null&&bt(l)===null){s.child=t;break}l=t.sibling,t.sibling=n,n=t,t=l}Uc(s,!0,n,null,i);break;case"together":Uc(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Xl(l,s,n){if(l!==null&&(s.dependencies=l.dependencies),us|=s.lanes,(n&s.childLanes)===0)if(l!==null){if($n(l,s,n,!1),(n&s.childLanes)===0)return null}else return null;if(l!==null&&s.child!==l.child)throw Error(d(153));if(s.child!==null){for(l=s.child,n=zl(l,l.pendingProps),s.child=n,n.return=s;l.sibling!==null;)l=l.sibling,n=n.sibling=zl(l,l.pendingProps),n.return=s;n.sibling=null}return s.child}function Mc(l,s){return(l.lanes&s)!==0?!0:(l=l.dependencies,!!(l!==null&&it(l)))}function Lj(l,s,n){switch(s.tag){case 3:pe(s,s.stateNode.containerInfo),ls(s,Oe,l.memoizedState.cache),Fn();break;case 27:case 5:ii(s);break;case 4:pe(s,s.stateNode.containerInfo);break;case 10:ls(s,s.type,s.memoizedProps.value);break;case 13:var a=s.memoizedState;if(a!==null)return a.dehydrated!==null?(is(s),s.flags|=128,null):(n&s.child.childLanes)!==0?uo(l,s,n):(is(s),l=Xl(l,s,n),l!==null?l.sibling:null);is(s);break;case 19:var t=(l.flags&128)!==0;if(a=(n&s.childLanes)!==0,a||($n(l,s,n,!1),a=(n&s.childLanes)!==0),t){if(a)return jo(l,s,n);s.flags|=128}if(t=s.memoizedState,t!==null&&(t.rendering=null,t.tail=null,t.lastEffect=null),z(De,De.current),a)break;return null;case 22:case 23:return s.lanes=0,io(l,s,n);case 24:ls(s,Oe,l.memoizedState.cache)}return Xl(l,s,n)}function mo(l,s,n){if(l!==null)if(l.memoizedProps!==s.pendingProps)we=!0;else{if(!Mc(l,n)&&(s.flags&128)===0)return we=!1,Lj(l,s,n);we=(l.flags&131072)!==0}else we=!1,de&&(s.flags&1048576)!==0&&Vd(s,tt,s.index);switch(s.lanes=0,s.tag){case 16:e:{l=s.pendingProps;var a=s.elementType,t=a._init;if(a=t(a._payload),s.type=a,typeof a=="function")Gi(a)?(l=ks(a,l),s.tag=1,s=ho(null,s,a,l,n)):(s.tag=0,s=Sc(null,s,a,l,n));else{if(a!=null){if(t=a.$$typeof,t===fe){s.tag=11,s=no(null,s,a,l,n);break e}else if(t===Re){s.tag=14,s=ao(null,s,a,l,n);break e}}throw s=Ss(a)||a,Error(d(306,s,""))}}return s;case 0:return Sc(l,s,s.type,s.pendingProps,n);case 1:return a=s.type,t=ks(a,s.pendingProps),ho(l,s,a,t,n);case 3:e:{if(pe(s,s.stateNode.containerInfo),l===null)throw Error(d(387));a=s.pendingProps;var i=s.memoizedState;t=i.element,ec(l,s),ta(s,a,null,n);var r=s.memoizedState;if(a=r.cache,ls(s,Oe,a),a!==i.cache&&Ki(s,[Oe],n,!0),aa(),a=r.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:r.cache},s.updateQueue.baseState=i,s.memoizedState=i,s.flags&256){s=oo(l,s,a,n);break e}else if(a!==t){t=xl(Error(d(424)),s),Wn(t),s=oo(l,s,a,n);break e}else{switch(l=s.stateNode.containerInfo,l.nodeType){case 9:l=l.body;break;default:l=l.nodeName==="HTML"?l.ownerDocument.body:l}for(ve=Sl(l.firstChild),Ze=s,de=!0,Ds=null,Rl=!0,n=Jh(s,null,a,n),s.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Fn(),a===t){s=Xl(l,s,n);break e}ke(l,s,a,n)}s=s.child}return s;case 26:return Tt(l,s),l===null?(n=pu(s.type,null,s.pendingProps,null))?s.memoizedState=n:de||(n=s.type,l=s.pendingProps,a=Gt(ee.current).createElement(n),a[Ve]=s,a[Ke]=l,qe(a,n,l),He(a),s.stateNode=a):s.memoizedState=pu(s.type,l.memoizedProps,s.pendingProps,l.memoizedState),null;case 27:return ii(s),l===null&&de&&(a=s.stateNode=_u(s.type,s.pendingProps,ee.current),Ze=s,Rl=!0,t=ve,_s(s.type)?(or=t,ve=Sl(a.firstChild)):ve=t),ke(l,s,s.pendingProps.children,n),Tt(l,s),l===null&&(s.flags|=4194304),s.child;case 5:return l===null&&de&&((t=a=ve)&&(a=um(a,s.type,s.pendingProps,Rl),a!==null?(s.stateNode=a,Ze=s,ve=Sl(a.firstChild),Rl=!1,t=!0):t=!1),t||Hs(s)),ii(s),t=s.type,i=s.pendingProps,r=l!==null?l.memoizedProps:null,a=i.children,cr(t,i)?a=null:r!==null&&cr(t,r)&&(s.flags|=32),s.memoizedState!==null&&(t=ic(l,s,Uj,null,null,n),Ea._currentValue=t),Tt(l,s),ke(l,s,a,n),s.child;case 6:return l===null&&de&&((l=n=ve)&&(n=xm(n,s.pendingProps,Rl),n!==null?(s.stateNode=n,Ze=s,ve=null,l=!0):l=!1),l||Hs(s)),null;case 13:return uo(l,s,n);case 4:return pe(s,s.stateNode.containerInfo),a=s.pendingProps,l===null?s.child=fn(s,null,a,n):ke(l,s,a,n),s.child;case 11:return no(l,s,s.type,s.pendingProps,n);case 7:return ke(l,s,s.pendingProps,n),s.child;case 8:return ke(l,s,s.pendingProps.children,n),s.child;case 12:return ke(l,s,s.pendingProps.children,n),s.child;case 10:return a=s.pendingProps,ls(s,s.type,a.value),ke(l,s,a.children,n),s.child;case 9:return t=s.type._context,a=s.pendingProps.children,zs(s),t=Qe(t),a=a(t),s.flags|=1,ke(l,s,a,n),s.child;case 14:return ao(l,s,s.type,s.pendingProps,n);case 15:return to(l,s,s.type,s.pendingProps,n);case 19:return jo(l,s,n);case 31:return a=s.pendingProps,n=s.mode,a={mode:a.mode,children:a.children},l===null?(n=Rt(a,n),n.ref=s.ref,s.child=n,n.return=s,s=n):(n=zl(l.child,a),n.ref=s.ref,s.child=n,n.return=s,s=n),s;case 22:return io(l,s,n);case 24:return zs(s),a=Qe(Oe),l===null?(t=Wi(),t===null&&(t=ge,i=Pi(),t.pooledCache=i,i.refCount++,i!==null&&(t.pooledCacheLanes|=n),t=i),s.memoizedState={parent:a,cache:t},Ii(s),ls(s,Oe,t)):((l.lanes&n)!==0&&(ec(l,s),ta(s,null,null,n),aa()),t=l.memoizedState,i=s.memoizedState,t.parent!==a?(t={parent:a,cache:a},s.memoizedState=t,s.lanes===0&&(s.memoizedState=s.updateQueue.baseState=t),ls(s,Oe,a)):(a=i.cache,ls(s,Oe,a),a!==t.cache&&Ki(s,[Oe],n,!0))),ke(l,s,s.pendingProps.children,n),s.child;case 29:throw s.pendingProps}throw Error(d(156,s.tag))}function Vl(l){l.flags|=4}function _o(l,s){if(s.type!=="stylesheet"||(s.state.loading&4)!==0)l.flags&=-16777217;else if(l.flags|=16777216,!Su(s)){if(s=gl.current,s!==null&&((ie&4194048)===ie?El!==null:(ie&62914560)!==ie&&(ie&536870912)===0||s!==El))throw sa=$i,$d;l.flags|=8192}}function Et(l,s){s!==null&&(l.flags|=4),l.flags&16384&&(s=l.tag!==22?Zr():536870912,l.lanes|=s,bn|=s)}function ua(l,s){if(!de)switch(l.tailMode){case"hidden":s=l.tail;for(var n=null;s!==null;)s.alternate!==null&&(n=s),s=s.sibling;n===null?l.tail=null:n.sibling=null;break;case"collapsed":n=l.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?s||l.tail===null?l.tail=null:l.tail.sibling=null:a.sibling=null}}function be(l){var s=l.alternate!==null&&l.alternate.child===l.child,n=0,a=0;if(s)for(var t=l.child;t!==null;)n|=t.lanes|t.childLanes,a|=t.subtreeFlags&65011712,a|=t.flags&65011712,t.return=l,t=t.sibling;else for(t=l.child;t!==null;)n|=t.lanes|t.childLanes,a|=t.subtreeFlags,a|=t.flags,t.return=l,t=t.sibling;return l.subtreeFlags|=a,l.childLanes=n,s}function kj(l,s,n){var a=s.pendingProps;switch(Vi(s),s.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return be(s),null;case 1:return be(s),null;case 3:return n=s.stateNode,a=null,l!==null&&(a=l.memoizedState.cache),s.memoizedState.cache!==a&&(s.flags|=2048),Gl(Oe),Wl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(l===null||l.child===null)&&(Pn(s)?Vl(s):l===null||l.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Zd())),be(s),null;case 26:return n=s.memoizedState,l===null?(Vl(s),n!==null?(be(s),_o(s,n)):(be(s),s.flags&=-16777217)):n?n!==l.memoizedState?(Vl(s),be(s),_o(s,n)):(be(s),s.flags&=-16777217):(l.memoizedProps!==a&&Vl(s),be(s),s.flags&=-16777217),null;case 27:La(s),n=ee.current;var t=s.type;if(l!==null&&s.stateNode!=null)l.memoizedProps!==a&&Vl(s);else{if(!a){if(s.stateNode===null)throw Error(d(166));return be(s),null}l=Q.current,Pn(s)?Qd(s):(l=_u(t,a,n),s.stateNode=l,Vl(s))}return be(s),null;case 5:if(La(s),n=s.type,l!==null&&s.stateNode!=null)l.memoizedProps!==a&&Vl(s);else{if(!a){if(s.stateNode===null)throw Error(d(166));return be(s),null}if(l=Q.current,Pn(s))Qd(s);else{switch(t=Gt(ee.current),l){case 1:l=t.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:l=t.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":l=t.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":l=t.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":l=t.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof a.is=="string"?t.createElement("select",{is:a.is}):t.createElement("select"),a.multiple?l.multiple=!0:a.size&&(l.size=a.size);break;default:l=typeof a.is=="string"?t.createElement(n,{is:a.is}):t.createElement(n)}}l[Ve]=s,l[Ke]=a;e:for(t=s.child;t!==null;){if(t.tag===5||t.tag===6)l.appendChild(t.stateNode);else if(t.tag!==4&&t.tag!==27&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===s)break e;for(;t.sibling===null;){if(t.return===null||t.return===s)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}s.stateNode=l;e:switch(qe(l,n,a),n){case"button":case"input":case"select":case"textarea":l=!!a.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Vl(s)}}return be(s),s.flags&=-16777217,null;case 6:if(l&&s.stateNode!=null)l.memoizedProps!==a&&Vl(s);else{if(typeof a!="string"&&s.stateNode===null)throw Error(d(166));if(l=ee.current,Pn(s)){if(l=s.stateNode,n=s.memoizedProps,a=null,t=Ze,t!==null)switch(t.tag){case 27:case 5:a=t.memoizedProps}l[Ve]=s,l=!!(l.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||du(l.nodeValue,n)),l||Hs(s)}else l=Gt(l).createTextNode(a),l[Ve]=s,s.stateNode=l}return be(s),null;case 13:if(a=s.memoizedState,l===null||l.memoizedState!==null&&l.memoizedState.dehydrated!==null){if(t=Pn(s),a!==null&&a.dehydrated!==null){if(l===null){if(!t)throw Error(d(318));if(t=s.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));t[Ve]=s}else Fn(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;be(s),t=!1}else t=Zd(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=t),t=!0;if(!t)return s.flags&256?(Yl(s),s):(Yl(s),null)}if(Yl(s),(s.flags&128)!==0)return s.lanes=n,s;if(n=a!==null,l=l!==null&&l.memoizedState!==null,n){a=s.child,t=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(t=a.alternate.memoizedState.cachePool.pool);var i=null;a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==t&&(a.flags|=2048)}return n!==l&&n&&(s.child.flags|=8192),Et(s,s.updateQueue),be(s),null;case 4:return Wl(),l===null&&sr(s.stateNode.containerInfo),be(s),null;case 10:return Gl(s.type),be(s),null;case 19:if(L(De),t=s.memoizedState,t===null)return be(s),null;if(a=(s.flags&128)!==0,i=t.rendering,i===null)if(a)ua(t,!1);else{if(Se!==0||l!==null&&(l.flags&128)!==0)for(l=s.child;l!==null;){if(i=bt(l),i!==null){for(s.flags|=128,ua(t,!1),l=i.updateQueue,s.updateQueue=l,Et(s,l),s.subtreeFlags=0,l=n,n=s.child;n!==null;)Xd(n,l),n=n.sibling;return z(De,De.current&1|2),s.child}l=l.sibling}t.tail!==null&&Tl()>Ut&&(s.flags|=128,a=!0,ua(t,!1),s.lanes=4194304)}else{if(!a)if(l=bt(i),l!==null){if(s.flags|=128,a=!0,l=l.updateQueue,s.updateQueue=l,Et(s,l),ua(t,!0),t.tail===null&&t.tailMode==="hidden"&&!i.alternate&&!de)return be(s),null}else 2*Tl()-t.renderingStartTime>Ut&&n!==536870912&&(s.flags|=128,a=!0,ua(t,!1),s.lanes=4194304);t.isBackwards?(i.sibling=s.child,s.child=i):(l=t.last,l!==null?l.sibling=i:s.child=i,t.last=i)}return t.tail!==null?(s=t.tail,t.rendering=s,t.tail=s.sibling,t.renderingStartTime=Tl(),s.sibling=null,l=De.current,z(De,a?l&1|2:l&1),s):(be(s),null);case 22:case 23:return Yl(s),ac(),a=s.memoizedState!==null,l!==null?l.memoizedState!==null!==a&&(s.flags|=8192):a&&(s.flags|=8192),a?(n&536870912)!==0&&(s.flags&128)===0&&(be(s),s.subtreeFlags&6&&(s.flags|=8192)):be(s),n=s.updateQueue,n!==null&&Et(s,n.retryQueue),n=null,l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(n=l.memoizedState.cachePool.pool),a=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(a=s.memoizedState.cachePool.pool),a!==n&&(s.flags|=2048),l!==null&&L(Bs),null;case 24:return n=null,l!==null&&(n=l.memoizedState.cache),s.memoizedState.cache!==n&&(s.flags|=2048),Gl(Oe),be(s),null;case 25:return null;case 30:return null}throw Error(d(156,s.tag))}function Gj(l,s){switch(Vi(s),s.tag){case 1:return l=s.flags,l&65536?(s.flags=l&-65537|128,s):null;case 3:return Gl(Oe),Wl(),l=s.flags,(l&65536)!==0&&(l&128)===0?(s.flags=l&-65537|128,s):null;case 26:case 27:case 5:return La(s),null;case 13:if(Yl(s),l=s.memoizedState,l!==null&&l.dehydrated!==null){if(s.alternate===null)throw Error(d(340));Fn()}return l=s.flags,l&65536?(s.flags=l&-65537|128,s):null;case 19:return L(De),null;case 4:return Wl(),null;case 10:return Gl(s.type),null;case 22:case 23:return Yl(s),ac(),l!==null&&L(Bs),l=s.flags,l&65536?(s.flags=l&-65537|128,s):null;case 24:return Gl(Oe),null;case 25:return null;default:return null}}function go(l,s){switch(Vi(s),s.tag){case 3:Gl(Oe),Wl();break;case 26:case 27:case 5:La(s);break;case 4:Wl();break;case 13:Yl(s);break;case 19:L(De);break;case 10:Gl(s.type);break;case 22:case 23:Yl(s),ac(),l!==null&&L(Bs);break;case 24:Gl(Oe)}}function xa(l,s){try{var n=s.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var t=a.next;n=t;do{if((n.tag&l)===l){a=void 0;var i=n.create,r=n.inst;a=i(),r.destroy=a}n=n.next}while(n!==t)}}catch(h){_e(s,s.return,h)}}function rs(l,s,n){try{var a=s.updateQueue,t=a!==null?a.lastEffect:null;if(t!==null){var i=t.next;a=i;do{if((a.tag&l)===l){var r=a.inst,h=r.destroy;if(h!==void 0){r.destroy=void 0,t=s;var j=n,b=h;try{b()}catch(U){_e(t,j,U)}}}a=a.next}while(a!==i)}}catch(U){_e(s,s.return,U)}}function fo(l){var s=l.updateQueue;if(s!==null){var n=l.stateNode;try{ah(s,n)}catch(a){_e(l,l.return,a)}}}function po(l,s,n){n.props=ks(l.type,l.memoizedProps),n.state=l.memoizedState;try{n.componentWillUnmount()}catch(a){_e(l,s,a)}}function ja(l,s){try{var n=l.ref;if(n!==null){switch(l.tag){case 26:case 27:case 5:var a=l.stateNode;break;case 30:a=l.stateNode;break;default:a=l.stateNode}typeof n=="function"?l.refCleanup=n(a):n.current=a}}catch(t){_e(l,s,t)}}function Cl(l,s){var n=l.ref,a=l.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(t){_e(l,s,t)}finally{l.refCleanup=null,l=l.alternate,l!=null&&(l.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(t){_e(l,s,t)}else n.current=null}function yo(l){var s=l.type,n=l.memoizedProps,a=l.stateNode;try{e:switch(s){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(t){_e(l,l.return,t)}}function Oc(l,s,n){try{var a=l.stateNode;cm(a,l.type,n,s),a[Ke]=s}catch(t){_e(l,l.return,t)}}function No(l){return l.tag===5||l.tag===3||l.tag===26||l.tag===27&&_s(l.type)||l.tag===4}function Dc(l){e:for(;;){for(;l.sibling===null;){if(l.return===null||No(l.return))return null;l=l.return}for(l.sibling.return=l.return,l=l.sibling;l.tag!==5&&l.tag!==6&&l.tag!==18;){if(l.tag===27&&_s(l.type)||l.flags&2||l.child===null||l.tag===4)continue e;l.child.return=l,l=l.child}if(!(l.flags&2))return l.stateNode}}function Hc(l,s,n){var a=l.tag;if(a===5||a===6)l=l.stateNode,s?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,s):(s=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,s.appendChild(l),n=n._reactRootContainer,n!=null||s.onclick!==null||(s.onclick=kt));else if(a!==4&&(a===27&&_s(l.type)&&(n=l.stateNode,s=null),l=l.child,l!==null))for(Hc(l,s,n),l=l.sibling;l!==null;)Hc(l,s,n),l=l.sibling}function Ct(l,s,n){var a=l.tag;if(a===5||a===6)l=l.stateNode,s?n.insertBefore(l,s):n.appendChild(l);else if(a!==4&&(a===27&&_s(l.type)&&(n=l.stateNode),l=l.child,l!==null))for(Ct(l,s,n),l=l.sibling;l!==null;)Ct(l,s,n),l=l.sibling}function bo(l){var s=l.stateNode,n=l.memoizedProps;try{for(var a=l.type,t=s.attributes;t.length;)s.removeAttributeNode(t[0]);qe(s,a,n),s[Ve]=l,s[Ke]=n}catch(i){_e(l,l.return,i)}}var Ql=!1,Ce=!1,wc=!1,vo=typeof WeakSet=="function"?WeakSet:Set,ze=null;function qj(l,s){if(l=l.containerInfo,tr=Jt,l=Dd(l),Di(l)){if("selectionStart"in l)var n={start:l.selectionStart,end:l.selectionEnd};else e:{n=(n=l.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var t=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var r=0,h=-1,j=-1,b=0,U=0,D=l,S=null;l:for(;;){for(var T;D!==n||t!==0&&D.nodeType!==3||(h=r+t),D!==i||a!==0&&D.nodeType!==3||(j=r+a),D.nodeType===3&&(r+=D.nodeValue.length),(T=D.firstChild)!==null;)S=D,D=T;for(;;){if(D===l)break l;if(S===n&&++b===t&&(h=r),S===i&&++U===a&&(j=r),(T=D.nextSibling)!==null)break;D=S,S=D.parentNode}D=T}n=h===-1||j===-1?null:{start:h,end:j}}else n=null}n=n||{start:0,end:0}}else n=null;for(ir={focusedElem:l,selectionRange:n},Jt=!1,ze=s;ze!==null;)if(s=ze,l=s.child,(s.subtreeFlags&1024)!==0&&l!==null)l.return=s,ze=l;else for(;ze!==null;){switch(s=ze,i=s.alternate,l=s.flags,s.tag){case 0:break;case 11:case 15:break;case 1:if((l&1024)!==0&&i!==null){l=void 0,n=s,t=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var $=ks(n.type,t,n.elementType===n.type);l=a.getSnapshotBeforeUpdate($,i),a.__reactInternalSnapshotBeforeUpdate=l}catch(J){_e(n,n.return,J)}}break;case 3:if((l&1024)!==0){if(l=s.stateNode.containerInfo,n=l.nodeType,n===9)dr(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":dr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((l&1024)!==0)throw Error(d(163))}if(l=s.sibling,l!==null){l.return=s.return,ze=l;break}ze=s.return}}function So(l,s,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:ds(l,n),a&4&&xa(5,n);break;case 1:if(ds(l,n),a&4)if(l=n.stateNode,s===null)try{l.componentDidMount()}catch(r){_e(n,n.return,r)}else{var t=ks(n.type,s.memoizedProps);s=s.memoizedState;try{l.componentDidUpdate(t,s,l.__reactInternalSnapshotBeforeUpdate)}catch(r){_e(n,n.return,r)}}a&64&&fo(n),a&512&&ja(n,n.return);break;case 3:if(ds(l,n),a&64&&(l=n.updateQueue,l!==null)){if(s=null,n.child!==null)switch(n.child.tag){case 27:case 5:s=n.child.stateNode;break;case 1:s=n.child.stateNode}try{ah(l,s)}catch(r){_e(n,n.return,r)}}break;case 27:s===null&&a&4&&bo(n);case 26:case 5:ds(l,n),s===null&&a&4&&yo(n),a&512&&ja(n,n.return);break;case 12:ds(l,n);break;case 13:ds(l,n),a&4&&Eo(l,n),a&64&&(l=n.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(n=Fj.bind(null,n),jm(l,n))));break;case 22:if(a=n.memoizedState!==null||Ql,!a){s=s!==null&&s.memoizedState!==null||Ce,t=Ql;var i=Ce;Ql=a,(Ce=s)&&!i?hs(l,n,(n.subtreeFlags&8772)!==0):ds(l,n),Ql=t,Ce=i}break;case 30:break;default:ds(l,n)}}function To(l){var s=l.alternate;s!==null&&(l.alternate=null,To(s)),l.child=null,l.deletions=null,l.sibling=null,l.tag===5&&(s=l.stateNode,s!==null&&ji(s)),l.stateNode=null,l.return=null,l.dependencies=null,l.memoizedProps=null,l.memoizedState=null,l.pendingProps=null,l.stateNode=null,l.updateQueue=null}var ye=null,We=!1;function Jl(l,s,n){for(n=n.child;n!==null;)Ro(l,s,n),n=n.sibling}function Ro(l,s,n){if(el&&typeof el.onCommitFiberUnmount=="function")try{el.onCommitFiberUnmount(wn,n)}catch{}switch(n.tag){case 26:Ce||Cl(n,s),Jl(l,s,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ce||Cl(n,s);var a=ye,t=We;_s(n.type)&&(ye=n.stateNode,We=!1),Jl(l,s,n),va(n.stateNode),ye=a,We=t;break;case 5:Ce||Cl(n,s);case 6:if(a=ye,t=We,ye=null,Jl(l,s,n),ye=a,We=t,ye!==null)if(We)try{(ye.nodeType===9?ye.body:ye.nodeName==="HTML"?ye.ownerDocument.body:ye).removeChild(n.stateNode)}catch(i){_e(n,s,i)}else try{ye.removeChild(n.stateNode)}catch(i){_e(n,s,i)}break;case 18:ye!==null&&(We?(l=ye,ju(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,n.stateNode),Ma(l)):ju(ye,n.stateNode));break;case 4:a=ye,t=We,ye=n.stateNode.containerInfo,We=!0,Jl(l,s,n),ye=a,We=t;break;case 0:case 11:case 14:case 15:Ce||rs(2,n,s),Ce||rs(4,n,s),Jl(l,s,n);break;case 1:Ce||(Cl(n,s),a=n.stateNode,typeof a.componentWillUnmount=="function"&&po(n,s,a)),Jl(l,s,n);break;case 21:Jl(l,s,n);break;case 22:Ce=(a=Ce)||n.memoizedState!==null,Jl(l,s,n),Ce=a;break;default:Jl(l,s,n)}}function Eo(l,s){if(s.memoizedState===null&&(l=s.alternate,l!==null&&(l=l.memoizedState,l!==null&&(l=l.dehydrated,l!==null))))try{Ma(l)}catch(n){_e(s,s.return,n)}}function Yj(l){switch(l.tag){case 13:case 19:var s=l.stateNode;return s===null&&(s=l.stateNode=new vo),s;case 22:return l=l.stateNode,s=l._retryCache,s===null&&(s=l._retryCache=new vo),s;default:throw Error(d(435,l.tag))}}function zc(l,s){var n=Yj(l);s.forEach(function(a){var t=Wj.bind(null,l,a);n.has(a)||(n.add(a),a.then(t,t))})}function al(l,s){var n=s.deletions;if(n!==null)for(var a=0;a<n.length;a++){var t=n[a],i=l,r=s,h=r;e:for(;h!==null;){switch(h.tag){case 27:if(_s(h.type)){ye=h.stateNode,We=!1;break e}break;case 5:ye=h.stateNode,We=!1;break e;case 3:case 4:ye=h.stateNode.containerInfo,We=!0;break e}h=h.return}if(ye===null)throw Error(d(160));Ro(i,r,t),ye=null,We=!1,i=t.alternate,i!==null&&(i.return=null),t.return=null}if(s.subtreeFlags&13878)for(s=s.child;s!==null;)Co(s,l),s=s.sibling}var vl=null;function Co(l,s){var n=l.alternate,a=l.flags;switch(l.tag){case 0:case 11:case 14:case 15:al(s,l),tl(l),a&4&&(rs(3,l,l.return),xa(3,l),rs(5,l,l.return));break;case 1:al(s,l),tl(l),a&512&&(Ce||n===null||Cl(n,n.return)),a&64&&Ql&&(l=l.updateQueue,l!==null&&(a=l.callbacks,a!==null&&(n=l.shared.hiddenCallbacks,l.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var t=vl;if(al(s,l),tl(l),a&512&&(Ce||n===null||Cl(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=l.memoizedState,n===null)if(a===null)if(l.stateNode===null){e:{a=l.type,n=l.memoizedProps,t=t.ownerDocument||t;l:switch(a){case"title":i=t.getElementsByTagName("title")[0],(!i||i[Ln]||i[Ve]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=t.createElement(a),t.head.insertBefore(i,t.querySelector("head > title"))),qe(i,a,n),i[Ve]=l,He(i),a=i;break e;case"link":var r=bu("link","href",t).get(a+(n.href||""));if(r){for(var h=0;h<r.length;h++)if(i=r[h],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(h,1);break l}}i=t.createElement(a),qe(i,a,n),t.head.appendChild(i);break;case"meta":if(r=bu("meta","content",t).get(a+(n.content||""))){for(h=0;h<r.length;h++)if(i=r[h],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(h,1);break l}}i=t.createElement(a),qe(i,a,n),t.head.appendChild(i);break;default:throw Error(d(468,a))}i[Ve]=l,He(i),a=i}l.stateNode=a}else vu(t,l.type,l.stateNode);else l.stateNode=Nu(t,a,l.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?vu(t,l.type,l.stateNode):Nu(t,a,l.memoizedProps)):a===null&&l.stateNode!==null&&Oc(l,l.memoizedProps,n.memoizedProps)}break;case 27:al(s,l),tl(l),a&512&&(Ce||n===null||Cl(n,n.return)),n!==null&&a&4&&Oc(l,l.memoizedProps,n.memoizedProps);break;case 5:if(al(s,l),tl(l),a&512&&(Ce||n===null||Cl(n,n.return)),l.flags&32){t=l.stateNode;try{Is(t,"")}catch(T){_e(l,l.return,T)}}a&4&&l.stateNode!=null&&(t=l.memoizedProps,Oc(l,t,n!==null?n.memoizedProps:t)),a&1024&&(wc=!0);break;case 6:if(al(s,l),tl(l),a&4){if(l.stateNode===null)throw Error(d(162));a=l.memoizedProps,n=l.stateNode;try{n.nodeValue=a}catch(T){_e(l,l.return,T)}}break;case 3:if(Xt=null,t=vl,vl=qt(s.containerInfo),al(s,l),vl=t,tl(l),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Ma(s.containerInfo)}catch(T){_e(l,l.return,T)}wc&&(wc=!1,Ao(l));break;case 4:a=vl,vl=qt(l.stateNode.containerInfo),al(s,l),tl(l),vl=a;break;case 12:al(s,l),tl(l);break;case 13:al(s,l),tl(l),l.child.flags&8192&&l.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Yc=Tl()),a&4&&(a=l.updateQueue,a!==null&&(l.updateQueue=null,zc(l,a)));break;case 22:t=l.memoizedState!==null;var j=n!==null&&n.memoizedState!==null,b=Ql,U=Ce;if(Ql=b||t,Ce=U||j,al(s,l),Ce=U,Ql=b,tl(l),a&8192)e:for(s=l.stateNode,s._visibility=t?s._visibility&-2:s._visibility|1,t&&(n===null||j||Ql||Ce||Gs(l)),n=null,s=l;;){if(s.tag===5||s.tag===26){if(n===null){j=n=s;try{if(i=j.stateNode,t)r=i.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{h=j.stateNode;var D=j.memoizedProps.style,S=D!=null&&D.hasOwnProperty("display")?D.display:null;h.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(T){_e(j,j.return,T)}}}else if(s.tag===6){if(n===null){j=s;try{j.stateNode.nodeValue=t?"":j.memoizedProps}catch(T){_e(j,j.return,T)}}}else if((s.tag!==22&&s.tag!==23||s.memoizedState===null||s===l)&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===l)break e;for(;s.sibling===null;){if(s.return===null||s.return===l)break e;n===s&&(n=null),s=s.return}n===s&&(n=null),s.sibling.return=s.return,s=s.sibling}a&4&&(a=l.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,zc(l,n))));break;case 19:al(s,l),tl(l),a&4&&(a=l.updateQueue,a!==null&&(l.updateQueue=null,zc(l,a)));break;case 30:break;case 21:break;default:al(s,l),tl(l)}}function tl(l){var s=l.flags;if(s&2){try{for(var n,a=l.return;a!==null;){if(No(a)){n=a;break}a=a.return}if(n==null)throw Error(d(160));switch(n.tag){case 27:var t=n.stateNode,i=Dc(l);Ct(l,i,t);break;case 5:var r=n.stateNode;n.flags&32&&(Is(r,""),n.flags&=-33);var h=Dc(l);Ct(l,h,r);break;case 3:case 4:var j=n.stateNode.containerInfo,b=Dc(l);Hc(l,b,j);break;default:throw Error(d(161))}}catch(U){_e(l,l.return,U)}l.flags&=-3}s&4096&&(l.flags&=-4097)}function Ao(l){if(l.subtreeFlags&1024)for(l=l.child;l!==null;){var s=l;Ao(s),s.tag===5&&s.flags&1024&&s.stateNode.reset(),l=l.sibling}}function ds(l,s){if(s.subtreeFlags&8772)for(s=s.child;s!==null;)So(l,s.alternate,s),s=s.sibling}function Gs(l){for(l=l.child;l!==null;){var s=l;switch(s.tag){case 0:case 11:case 14:case 15:rs(4,s,s.return),Gs(s);break;case 1:Cl(s,s.return);var n=s.stateNode;typeof n.componentWillUnmount=="function"&&po(s,s.return,n),Gs(s);break;case 27:va(s.stateNode);case 26:case 5:Cl(s,s.return),Gs(s);break;case 22:s.memoizedState===null&&Gs(s);break;case 30:Gs(s);break;default:Gs(s)}l=l.sibling}}function hs(l,s,n){for(n=n&&(s.subtreeFlags&8772)!==0,s=s.child;s!==null;){var a=s.alternate,t=l,i=s,r=i.flags;switch(i.tag){case 0:case 11:case 15:hs(t,i,n),xa(4,i);break;case 1:if(hs(t,i,n),a=i,t=a.stateNode,typeof t.componentDidMount=="function")try{t.componentDidMount()}catch(b){_e(a,a.return,b)}if(a=i,t=a.updateQueue,t!==null){var h=a.stateNode;try{var j=t.shared.hiddenCallbacks;if(j!==null)for(t.shared.hiddenCallbacks=null,t=0;t<j.length;t++)nh(j[t],h)}catch(b){_e(a,a.return,b)}}n&&r&64&&fo(i),ja(i,i.return);break;case 27:bo(i);case 26:case 5:hs(t,i,n),n&&a===null&&r&4&&yo(i),ja(i,i.return);break;case 12:hs(t,i,n);break;case 13:hs(t,i,n),n&&r&4&&Eo(t,i);break;case 22:i.memoizedState===null&&hs(t,i,n),ja(i,i.return);break;case 30:break;default:hs(t,i,n)}s=s.sibling}}function Bc(l,s){var n=null;l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(n=l.memoizedState.cachePool.pool),l=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(l=s.memoizedState.cachePool.pool),l!==n&&(l!=null&&l.refCount++,n!=null&&In(n))}function Lc(l,s){l=null,s.alternate!==null&&(l=s.alternate.memoizedState.cache),s=s.memoizedState.cache,s!==l&&(s.refCount++,l!=null&&In(l))}function Al(l,s,n,a){if(s.subtreeFlags&10256)for(s=s.child;s!==null;)Uo(l,s,n,a),s=s.sibling}function Uo(l,s,n,a){var t=s.flags;switch(s.tag){case 0:case 11:case 15:Al(l,s,n,a),t&2048&&xa(9,s);break;case 1:Al(l,s,n,a);break;case 3:Al(l,s,n,a),t&2048&&(l=null,s.alternate!==null&&(l=s.alternate.memoizedState.cache),s=s.memoizedState.cache,s!==l&&(s.refCount++,l!=null&&In(l)));break;case 12:if(t&2048){Al(l,s,n,a),l=s.stateNode;try{var i=s.memoizedProps,r=i.id,h=i.onPostCommit;typeof h=="function"&&h(r,s.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(j){_e(s,s.return,j)}}else Al(l,s,n,a);break;case 13:Al(l,s,n,a);break;case 23:break;case 22:i=s.stateNode,r=s.alternate,s.memoizedState!==null?i._visibility&2?Al(l,s,n,a):ma(l,s):i._visibility&2?Al(l,s,n,a):(i._visibility|=2,pn(l,s,n,a,(s.subtreeFlags&10256)!==0)),t&2048&&Bc(r,s);break;case 24:Al(l,s,n,a),t&2048&&Lc(s.alternate,s);break;default:Al(l,s,n,a)}}function pn(l,s,n,a,t){for(t=t&&(s.subtreeFlags&10256)!==0,s=s.child;s!==null;){var i=l,r=s,h=n,j=a,b=r.flags;switch(r.tag){case 0:case 11:case 15:pn(i,r,h,j,t),xa(8,r);break;case 23:break;case 22:var U=r.stateNode;r.memoizedState!==null?U._visibility&2?pn(i,r,h,j,t):ma(i,r):(U._visibility|=2,pn(i,r,h,j,t)),t&&b&2048&&Bc(r.alternate,r);break;case 24:pn(i,r,h,j,t),t&&b&2048&&Lc(r.alternate,r);break;default:pn(i,r,h,j,t)}s=s.sibling}}function ma(l,s){if(s.subtreeFlags&10256)for(s=s.child;s!==null;){var n=l,a=s,t=a.flags;switch(a.tag){case 22:ma(n,a),t&2048&&Bc(a.alternate,a);break;case 24:ma(n,a),t&2048&&Lc(a.alternate,a);break;default:ma(n,a)}s=s.sibling}}var _a=8192;function yn(l){if(l.subtreeFlags&_a)for(l=l.child;l!==null;)Mo(l),l=l.sibling}function Mo(l){switch(l.tag){case 26:yn(l),l.flags&_a&&l.memoizedState!==null&&Em(vl,l.memoizedState,l.memoizedProps);break;case 5:yn(l);break;case 3:case 4:var s=vl;vl=qt(l.stateNode.containerInfo),yn(l),vl=s;break;case 22:l.memoizedState===null&&(s=l.alternate,s!==null&&s.memoizedState!==null?(s=_a,_a=16777216,yn(l),_a=s):yn(l));break;default:yn(l)}}function Oo(l){var s=l.alternate;if(s!==null&&(l=s.child,l!==null)){s.child=null;do s=l.sibling,l.sibling=null,l=s;while(l!==null)}}function ga(l){var s=l.deletions;if((l.flags&16)!==0){if(s!==null)for(var n=0;n<s.length;n++){var a=s[n];ze=a,Ho(a,l)}Oo(l)}if(l.subtreeFlags&10256)for(l=l.child;l!==null;)Do(l),l=l.sibling}function Do(l){switch(l.tag){case 0:case 11:case 15:ga(l),l.flags&2048&&rs(9,l,l.return);break;case 3:ga(l);break;case 12:ga(l);break;case 22:var s=l.stateNode;l.memoizedState!==null&&s._visibility&2&&(l.return===null||l.return.tag!==13)?(s._visibility&=-3,At(l)):ga(l);break;default:ga(l)}}function At(l){var s=l.deletions;if((l.flags&16)!==0){if(s!==null)for(var n=0;n<s.length;n++){var a=s[n];ze=a,Ho(a,l)}Oo(l)}for(l=l.child;l!==null;){switch(s=l,s.tag){case 0:case 11:case 15:rs(8,s,s.return),At(s);break;case 22:n=s.stateNode,n._visibility&2&&(n._visibility&=-3,At(s));break;default:At(s)}l=l.sibling}}function Ho(l,s){for(;ze!==null;){var n=ze;switch(n.tag){case 0:case 11:case 15:rs(8,n,s);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:In(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ze=a;else e:for(n=l;ze!==null;){a=ze;var t=a.sibling,i=a.return;if(To(a),a===n){ze=null;break e}if(t!==null){t.return=i,ze=t;break e}ze=i}}}var Xj={getCacheForType:function(l){var s=Qe(Oe),n=s.data.get(l);return n===void 0&&(n=l(),s.data.set(l,n)),n}},Vj=typeof WeakMap=="function"?WeakMap:Map,he=0,ge=null,ae=null,ie=0,oe=0,il=null,os=!1,Nn=!1,kc=!1,Zl=0,Se=0,us=0,qs=0,Gc=0,fl=0,bn=0,fa=null,$e=null,qc=!1,Yc=0,Ut=1/0,Mt=null,xs=null,Ge=0,js=null,vn=null,Sn=0,Xc=0,Vc=null,wo=null,pa=0,Qc=null;function cl(){if((he&2)!==0&&ie!==0)return ie&-ie;if(M.T!==null){var l=on;return l!==0?l:$c()}return Fr()}function zo(){fl===0&&(fl=(ie&536870912)===0||de?Jr():536870912);var l=gl.current;return l!==null&&(l.flags|=32),fl}function rl(l,s,n){(l===ge&&(oe===2||oe===9)||l.cancelPendingCommit!==null)&&(Tn(l,0),ms(l,ie,fl,!1)),Bn(l,n),((he&2)===0||l!==ge)&&(l===ge&&((he&2)===0&&(qs|=n),Se===4&&ms(l,ie,fl,!1)),Ul(l))}function Bo(l,s,n){if((he&6)!==0)throw Error(d(327));var a=!n&&(s&124)===0&&(s&l.expiredLanes)===0||zn(l,s),t=a?Zj(l,s):Kc(l,s,!0),i=a;do{if(t===0){Nn&&!a&&ms(l,s,0,!1);break}else{if(n=l.current.alternate,i&&!Qj(n)){t=Kc(l,s,!1),i=!1;continue}if(t===2){if(i=s,l.errorRecoveryDisabledLanes&i)var r=0;else r=l.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){s=r;e:{var h=l;t=fa;var j=h.current.memoizedState.isDehydrated;if(j&&(Tn(h,r).flags|=256),r=Kc(h,r,!1),r!==2){if(kc&&!j){h.errorRecoveryDisabledLanes|=i,qs|=i,t=4;break e}i=$e,$e=t,i!==null&&($e===null?$e=i:$e.push.apply($e,i))}t=r}if(i=!1,t!==2)continue}}if(t===1){Tn(l,0),ms(l,s,0,!0);break}e:{switch(a=l,i=t,i){case 0:case 1:throw Error(d(345));case 4:if((s&4194048)!==s)break;case 6:ms(a,s,fl,!os);break e;case 2:$e=null;break;case 3:case 5:break;default:throw Error(d(329))}if((s&62914560)===s&&(t=Yc+300-Tl(),10<t)){if(ms(a,s,fl,!os),Ya(a,0,!0)!==0)break e;a.timeoutHandle=uu(Lo.bind(null,a,n,$e,Mt,qc,s,fl,qs,bn,os,i,2,-0,0),t);break e}Lo(a,n,$e,Mt,qc,s,fl,qs,bn,os,i,0,-0,0)}}break}while(!0);Ul(l)}function Lo(l,s,n,a,t,i,r,h,j,b,U,D,S,T){if(l.timeoutHandle=-1,D=s.subtreeFlags,(D&8192||(D&16785408)===16785408)&&(Ra={stylesheets:null,count:0,unsuspend:Rm},Mo(s),D=Cm(),D!==null)){l.cancelPendingCommit=D(Qo.bind(null,l,s,i,n,a,t,r,h,j,U,1,S,T)),ms(l,i,r,!b);return}Qo(l,s,i,n,a,t,r,h,j)}function Qj(l){for(var s=l;;){var n=s.tag;if((n===0||n===11||n===15)&&s.flags&16384&&(n=s.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var t=n[a],i=t.getSnapshot;t=t.value;try{if(!sl(i(),t))return!1}catch{return!1}}if(n=s.child,s.subtreeFlags&16384&&n!==null)n.return=s,s=n;else{if(s===l)break;for(;s.sibling===null;){if(s.return===null||s.return===l)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function ms(l,s,n,a){s&=~Gc,s&=~qs,l.suspendedLanes|=s,l.pingedLanes&=~s,a&&(l.warmLanes|=s),a=l.expirationTimes;for(var t=s;0<t;){var i=31-ll(t),r=1<<i;a[i]=-1,t&=~r}n!==0&&Kr(l,n,s)}function Ot(){return(he&6)===0?(ya(0),!1):!0}function Jc(){if(ae!==null){if(oe===0)var l=ae.return;else l=ae,kl=ws=null,dc(l),gn=null,ha=0,l=ae;for(;l!==null;)go(l.alternate,l),l=l.return;ae=null}}function Tn(l,s){var n=l.timeoutHandle;n!==-1&&(l.timeoutHandle=-1,dm(n)),n=l.cancelPendingCommit,n!==null&&(l.cancelPendingCommit=null,n()),Jc(),ge=l,ae=n=zl(l.current,null),ie=s,oe=0,il=null,os=!1,Nn=zn(l,s),kc=!1,bn=fl=Gc=qs=us=Se=0,$e=fa=null,qc=!1,(s&8)!==0&&(s|=s&32);var a=l.entangledLanes;if(a!==0)for(l=l.entanglements,a&=s;0<a;){var t=31-ll(a),i=1<<t;s|=l[t],a&=~i}return Zl=s,et(),n}function ko(l,s){se=null,M.H=pt,s===la||s===dt?(s=lh(),oe=3):s===$d?(s=lh(),oe=4):oe=s===so?8:s!==null&&typeof s=="object"&&typeof s.then=="function"?6:1,il=s,ae===null&&(Se=1,St(l,xl(s,l.current)))}function Go(){var l=M.H;return M.H=pt,l===null?pt:l}function qo(){var l=M.A;return M.A=Xj,l}function Zc(){Se=4,os||(ie&4194048)!==ie&&gl.current!==null||(Nn=!0),(us&134217727)===0&&(qs&134217727)===0||ge===null||ms(ge,ie,fl,!1)}function Kc(l,s,n){var a=he;he|=2;var t=Go(),i=qo();(ge!==l||ie!==s)&&(Mt=null,Tn(l,s)),s=!1;var r=Se;e:do try{if(oe!==0&&ae!==null){var h=ae,j=il;switch(oe){case 8:Jc(),r=6;break e;case 3:case 2:case 9:case 6:gl.current===null&&(s=!0);var b=oe;if(oe=0,il=null,Rn(l,h,j,b),n&&Nn){r=0;break e}break;default:b=oe,oe=0,il=null,Rn(l,h,j,b)}}Jj(),r=Se;break}catch(U){ko(l,U)}while(!0);return s&&l.shellSuspendCounter++,kl=ws=null,he=a,M.H=t,M.A=i,ae===null&&(ge=null,ie=0,et()),r}function Jj(){for(;ae!==null;)Yo(ae)}function Zj(l,s){var n=he;he|=2;var a=Go(),t=qo();ge!==l||ie!==s?(Mt=null,Ut=Tl()+500,Tn(l,s)):Nn=zn(l,s);e:do try{if(oe!==0&&ae!==null){s=ae;var i=il;l:switch(oe){case 1:oe=0,il=null,Rn(l,s,i,1);break;case 2:case 9:if(Id(i)){oe=0,il=null,Xo(s);break}s=function(){oe!==2&&oe!==9||ge!==l||(oe=7),Ul(l)},i.then(s,s);break e;case 3:oe=7;break e;case 4:oe=5;break e;case 7:Id(i)?(oe=0,il=null,Xo(s)):(oe=0,il=null,Rn(l,s,i,7));break;case 5:var r=null;switch(ae.tag){case 26:r=ae.memoizedState;case 5:case 27:var h=ae;if(!r||Su(r)){oe=0,il=null;var j=h.sibling;if(j!==null)ae=j;else{var b=h.return;b!==null?(ae=b,Dt(b)):ae=null}break l}}oe=0,il=null,Rn(l,s,i,5);break;case 6:oe=0,il=null,Rn(l,s,i,6);break;case 8:Jc(),Se=6;break e;default:throw Error(d(462))}}Kj();break}catch(U){ko(l,U)}while(!0);return kl=ws=null,M.H=a,M.A=t,he=n,ae!==null?0:(ge=null,ie=0,et(),Se)}function Kj(){for(;ae!==null&&!_x();)Yo(ae)}function Yo(l){var s=mo(l.alternate,l,Zl);l.memoizedProps=l.pendingProps,s===null?Dt(l):ae=s}function Xo(l){var s=l,n=s.alternate;switch(s.tag){case 15:case 0:s=ro(n,s,s.pendingProps,s.type,void 0,ie);break;case 11:s=ro(n,s,s.pendingProps,s.type.render,s.ref,ie);break;case 5:dc(s);default:go(n,s),s=ae=Xd(s,Zl),s=mo(n,s,Zl)}l.memoizedProps=l.pendingProps,s===null?Dt(l):ae=s}function Rn(l,s,n,a){kl=ws=null,dc(s),gn=null,ha=0;var t=s.return;try{if(Bj(l,t,s,n,ie)){Se=1,St(l,xl(n,l.current)),ae=null;return}}catch(i){if(t!==null)throw ae=t,i;Se=1,St(l,xl(n,l.current)),ae=null;return}s.flags&32768?(de||a===1?l=!0:Nn||(ie&536870912)!==0?l=!1:(os=l=!0,(a===2||a===9||a===3||a===6)&&(a=gl.current,a!==null&&a.tag===13&&(a.flags|=16384))),Vo(s,l)):Dt(s)}function Dt(l){var s=l;do{if((s.flags&32768)!==0){Vo(s,os);return}l=s.return;var n=kj(s.alternate,s,Zl);if(n!==null){ae=n;return}if(s=s.sibling,s!==null){ae=s;return}ae=s=l}while(s!==null);Se===0&&(Se=5)}function Vo(l,s){do{var n=Gj(l.alternate,l);if(n!==null){n.flags&=32767,ae=n;return}if(n=l.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!s&&(l=l.sibling,l!==null)){ae=l;return}ae=l=n}while(l!==null);Se=6,ae=null}function Qo(l,s,n,a,t,i,r,h,j){l.cancelPendingCommit=null;do Ht();while(Ge!==0);if((he&6)!==0)throw Error(d(327));if(s!==null){if(s===l.current)throw Error(d(177));if(i=s.lanes|s.childLanes,i|=Li,Rx(l,n,i,r,h,j),l===ge&&(ae=ge=null,ie=0),vn=s,js=l,Sn=n,Xc=i,Vc=t,wo=a,(s.subtreeFlags&10256)!==0||(s.flags&10256)!==0?(l.callbackNode=null,l.callbackPriority=0,$j(ka,function(){return Fo(),null})):(l.callbackNode=null,l.callbackPriority=0),a=(s.flags&13878)!==0,(s.subtreeFlags&13878)!==0||a){a=M.T,M.T=null,t=B.p,B.p=2,r=he,he|=4;try{qj(l,s,n)}finally{he=r,B.p=t,M.T=a}}Ge=1,Jo(),Zo(),Ko()}}function Jo(){if(Ge===1){Ge=0;var l=js,s=vn,n=(s.flags&13878)!==0;if((s.subtreeFlags&13878)!==0||n){n=M.T,M.T=null;var a=B.p;B.p=2;var t=he;he|=4;try{Co(s,l);var i=ir,r=Dd(l.containerInfo),h=i.focusedElem,j=i.selectionRange;if(r!==h&&h&&h.ownerDocument&&Od(h.ownerDocument.documentElement,h)){if(j!==null&&Di(h)){var b=j.start,U=j.end;if(U===void 0&&(U=b),"selectionStart"in h)h.selectionStart=b,h.selectionEnd=Math.min(U,h.value.length);else{var D=h.ownerDocument||document,S=D&&D.defaultView||window;if(S.getSelection){var T=S.getSelection(),$=h.textContent.length,J=Math.min(j.start,$),je=j.end===void 0?J:Math.min(j.end,$);!T.extend&&J>je&&(r=je,je=J,J=r);var p=Md(h,J),g=Md(h,je);if(p&&g&&(T.rangeCount!==1||T.anchorNode!==p.node||T.anchorOffset!==p.offset||T.focusNode!==g.node||T.focusOffset!==g.offset)){var N=D.createRange();N.setStart(p.node,p.offset),T.removeAllRanges(),J>je?(T.addRange(N),T.extend(g.node,g.offset)):(N.setEnd(g.node,g.offset),T.addRange(N))}}}}for(D=[],T=h;T=T.parentNode;)T.nodeType===1&&D.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<D.length;h++){var O=D[h];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}Jt=!!tr,ir=tr=null}finally{he=t,B.p=a,M.T=n}}l.current=s,Ge=2}}function Zo(){if(Ge===2){Ge=0;var l=js,s=vn,n=(s.flags&8772)!==0;if((s.subtreeFlags&8772)!==0||n){n=M.T,M.T=null;var a=B.p;B.p=2;var t=he;he|=4;try{So(l,s.alternate,s)}finally{he=t,B.p=a,M.T=n}}Ge=3}}function Ko(){if(Ge===4||Ge===3){Ge=0,gx();var l=js,s=vn,n=Sn,a=wo;(s.subtreeFlags&10256)!==0||(s.flags&10256)!==0?Ge=5:(Ge=0,vn=js=null,Po(l,l.pendingLanes));var t=l.pendingLanes;if(t===0&&(xs=null),ui(n),s=s.stateNode,el&&typeof el.onCommitFiberRoot=="function")try{el.onCommitFiberRoot(wn,s,void 0,(s.current.flags&128)===128)}catch{}if(a!==null){s=M.T,t=B.p,B.p=2,M.T=null;try{for(var i=l.onRecoverableError,r=0;r<a.length;r++){var h=a[r];i(h.value,{componentStack:h.stack})}}finally{M.T=s,B.p=t}}(Sn&3)!==0&&Ht(),Ul(l),t=l.pendingLanes,(n&4194090)!==0&&(t&42)!==0?l===Qc?pa++:(pa=0,Qc=l):pa=0,ya(0)}}function Po(l,s){(l.pooledCacheLanes&=s)===0&&(s=l.pooledCache,s!=null&&(l.pooledCache=null,In(s)))}function Ht(l){return Jo(),Zo(),Ko(),Fo()}function Fo(){if(Ge!==5)return!1;var l=js,s=Xc;Xc=0;var n=ui(Sn),a=M.T,t=B.p;try{B.p=32>n?32:n,M.T=null,n=Vc,Vc=null;var i=js,r=Sn;if(Ge=0,vn=js=null,Sn=0,(he&6)!==0)throw Error(d(331));var h=he;if(he|=4,Do(i.current),Uo(i,i.current,r,n),he=h,ya(0,!1),el&&typeof el.onPostCommitFiberRoot=="function")try{el.onPostCommitFiberRoot(wn,i)}catch{}return!0}finally{B.p=t,M.T=a,Po(l,s)}}function Wo(l,s,n){s=xl(n,s),s=vc(l.stateNode,s,2),l=as(l,s,2),l!==null&&(Bn(l,2),Ul(l))}function _e(l,s,n){if(l.tag===3)Wo(l,l,n);else for(;s!==null;){if(s.tag===3){Wo(s,l,n);break}else if(s.tag===1){var a=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(xs===null||!xs.has(a))){l=xl(n,l),n=eo(2),a=as(s,n,2),a!==null&&(lo(n,a,s,l),Bn(a,2),Ul(a));break}}s=s.return}}function Pc(l,s,n){var a=l.pingCache;if(a===null){a=l.pingCache=new Vj;var t=new Set;a.set(s,t)}else t=a.get(s),t===void 0&&(t=new Set,a.set(s,t));t.has(n)||(kc=!0,t.add(n),l=Pj.bind(null,l,s,n),s.then(l,l))}function Pj(l,s,n){var a=l.pingCache;a!==null&&a.delete(s),l.pingedLanes|=l.suspendedLanes&n,l.warmLanes&=~n,ge===l&&(ie&n)===n&&(Se===4||Se===3&&(ie&62914560)===ie&&300>Tl()-Yc?(he&2)===0&&Tn(l,0):Gc|=n,bn===ie&&(bn=0)),Ul(l)}function $o(l,s){s===0&&(s=Zr()),l=cn(l,s),l!==null&&(Bn(l,s),Ul(l))}function Fj(l){var s=l.memoizedState,n=0;s!==null&&(n=s.retryLane),$o(l,n)}function Wj(l,s){var n=0;switch(l.tag){case 13:var a=l.stateNode,t=l.memoizedState;t!==null&&(n=t.retryLane);break;case 19:a=l.stateNode;break;case 22:a=l.stateNode._retryCache;break;default:throw Error(d(314))}a!==null&&a.delete(s),$o(l,n)}function $j(l,s){return ri(l,s)}var wt=null,En=null,Fc=!1,zt=!1,Wc=!1,Ys=0;function Ul(l){l!==En&&l.next===null&&(En===null?wt=En=l:En=En.next=l),zt=!0,Fc||(Fc=!0,em())}function ya(l,s){if(!Wc&&zt){Wc=!0;do for(var n=!1,a=wt;a!==null;){if(l!==0){var t=a.pendingLanes;if(t===0)var i=0;else{var r=a.suspendedLanes,h=a.pingedLanes;i=(1<<31-ll(42|l)+1)-1,i&=t&~(r&~h),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,su(a,i))}else i=ie,i=Ya(a,a===ge?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||zn(a,i)||(n=!0,su(a,i));a=a.next}while(n);Wc=!1}}function Ij(){Io()}function Io(){zt=Fc=!1;var l=0;Ys!==0&&(rm()&&(l=Ys),Ys=0);for(var s=Tl(),n=null,a=wt;a!==null;){var t=a.next,i=eu(a,s);i===0?(a.next=null,n===null?wt=t:n.next=t,t===null&&(En=n)):(n=a,(l!==0||(i&3)!==0)&&(zt=!0)),a=t}ya(l)}function eu(l,s){for(var n=l.suspendedLanes,a=l.pingedLanes,t=l.expirationTimes,i=l.pendingLanes&-62914561;0<i;){var r=31-ll(i),h=1<<r,j=t[r];j===-1?((h&n)===0||(h&a)!==0)&&(t[r]=Tx(h,s)):j<=s&&(l.expiredLanes|=h),i&=~h}if(s=ge,n=ie,n=Ya(l,l===s?n:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a=l.callbackNode,n===0||l===s&&(oe===2||oe===9)||l.cancelPendingCommit!==null)return a!==null&&a!==null&&di(a),l.callbackNode=null,l.callbackPriority=0;if((n&3)===0||zn(l,n)){if(s=n&-n,s===l.callbackPriority)return s;switch(a!==null&&di(a),ui(n)){case 2:case 8:n=Vr;break;case 32:n=ka;break;case 268435456:n=Qr;break;default:n=ka}return a=lu.bind(null,l),n=ri(n,a),l.callbackPriority=s,l.callbackNode=n,s}return a!==null&&a!==null&&di(a),l.callbackPriority=2,l.callbackNode=null,2}function lu(l,s){if(Ge!==0&&Ge!==5)return l.callbackNode=null,l.callbackPriority=0,null;var n=l.callbackNode;if(Ht()&&l.callbackNode!==n)return null;var a=ie;return a=Ya(l,l===ge?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a===0?null:(Bo(l,a,s),eu(l,Tl()),l.callbackNode!=null&&l.callbackNode===n?lu.bind(null,l):null)}function su(l,s){if(Ht())return null;Bo(l,s,!0)}function em(){hm(function(){(he&6)!==0?ri(Xr,Ij):Io()})}function $c(){return Ys===0&&(Ys=Jr()),Ys}function nu(l){return l==null||typeof l=="symbol"||typeof l=="boolean"?null:typeof l=="function"?l:Za(""+l)}function au(l,s){var n=s.ownerDocument.createElement("input");return n.name=s.name,n.value=s.value,l.id&&n.setAttribute("form",l.id),s.parentNode.insertBefore(n,s),l=new FormData(l),n.parentNode.removeChild(n),l}function lm(l,s,n,a,t){if(s==="submit"&&n&&n.stateNode===t){var i=nu((t[Ke]||null).action),r=a.submitter;r&&(s=(s=r[Ke]||null)?nu(s.formAction):r.getAttribute("formAction"),s!==null&&(i=s,r=null));var h=new Wa("action","action",null,a,t);l.push({event:h,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ys!==0){var j=r?au(t,r):new FormData(t);fc(n,{pending:!0,data:j,method:t.method,action:i},null,j)}}else typeof i=="function"&&(h.preventDefault(),j=r?au(t,r):new FormData(t),fc(n,{pending:!0,data:j,method:t.method,action:i},i,j))},currentTarget:t}]})}}for(var Ic=0;Ic<Bi.length;Ic++){var er=Bi[Ic],sm=er.toLowerCase(),nm=er[0].toUpperCase()+er.slice(1);bl(sm,"on"+nm)}bl(zd,"onAnimationEnd"),bl(Bd,"onAnimationIteration"),bl(Ld,"onAnimationStart"),bl("dblclick","onDoubleClick"),bl("focusin","onFocus"),bl("focusout","onBlur"),bl(yj,"onTransitionRun"),bl(Nj,"onTransitionStart"),bl(bj,"onTransitionCancel"),bl(kd,"onTransitionEnd"),Fs("onMouseEnter",["mouseout","mouseover"]),Fs("onMouseLeave",["mouseout","mouseover"]),Fs("onPointerEnter",["pointerout","pointerover"]),Fs("onPointerLeave",["pointerout","pointerover"]),Rs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Rs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Rs("onBeforeInput",["compositionend","keypress","textInput","paste"]),Rs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Rs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Rs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Na="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),am=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Na));function tu(l,s){s=(s&4)!==0;for(var n=0;n<l.length;n++){var a=l[n],t=a.event;a=a.listeners;e:{var i=void 0;if(s)for(var r=a.length-1;0<=r;r--){var h=a[r],j=h.instance,b=h.currentTarget;if(h=h.listener,j!==i&&t.isPropagationStopped())break e;i=h,t.currentTarget=b;try{i(t)}catch(U){vt(U)}t.currentTarget=null,i=j}else for(r=0;r<a.length;r++){if(h=a[r],j=h.instance,b=h.currentTarget,h=h.listener,j!==i&&t.isPropagationStopped())break e;i=h,t.currentTarget=b;try{i(t)}catch(U){vt(U)}t.currentTarget=null,i=j}}}}function te(l,s){var n=s[xi];n===void 0&&(n=s[xi]=new Set);var a=l+"__bubble";n.has(a)||(iu(s,l,2,!1),n.add(a))}function lr(l,s,n){var a=0;s&&(a|=4),iu(n,l,a,s)}var Bt="_reactListening"+Math.random().toString(36).slice(2);function sr(l){if(!l[Bt]){l[Bt]=!0,$r.forEach(function(n){n!=="selectionchange"&&(am.has(n)||lr(n,!1,l),lr(n,!0,l))});var s=l.nodeType===9?l:l.ownerDocument;s===null||s[Bt]||(s[Bt]=!0,lr("selectionchange",!1,s))}}function iu(l,s,n,a){switch(Uu(s)){case 2:var t=Mm;break;case 8:t=Om;break;default:t=_r}n=t.bind(null,s,n,l),t=void 0,!Si||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(t=!0),a?t!==void 0?l.addEventListener(s,n,{capture:!0,passive:t}):l.addEventListener(s,n,!0):t!==void 0?l.addEventListener(s,n,{passive:t}):l.addEventListener(s,n,!1)}function nr(l,s,n,a,t){var i=a;if((s&1)===0&&(s&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var h=a.stateNode.containerInfo;if(h===t)break;if(r===4)for(r=a.return;r!==null;){var j=r.tag;if((j===3||j===4)&&r.stateNode.containerInfo===t)return;r=r.return}for(;h!==null;){if(r=Zs(h),r===null)return;if(j=r.tag,j===5||j===6||j===26||j===27){a=i=r;continue e}h=h.parentNode}}a=a.return}ud(function(){var b=i,U=bi(n),D=[];e:{var S=Gd.get(l);if(S!==void 0){var T=Wa,$=l;switch(l){case"keypress":if(Pa(n)===0)break e;case"keydown":case"keyup":T=$x;break;case"focusin":$="focus",T=Ci;break;case"focusout":$="blur",T=Ci;break;case"beforeblur":case"afterblur":T=Ci;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=md;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=Gx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=lj;break;case zd:case Bd:case Ld:T=Xx;break;case kd:T=nj;break;case"scroll":case"scrollend":T=Lx;break;case"wheel":T=tj;break;case"copy":case"cut":case"paste":T=Qx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=gd;break;case"toggle":case"beforetoggle":T=cj}var J=(s&4)!==0,je=!J&&(l==="scroll"||l==="scrollend"),p=J?S!==null?S+"Capture":null:S;J=[];for(var g=b,N;g!==null;){var O=g;if(N=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||N===null||p===null||(O=Gn(g,p),O!=null&&J.push(ba(g,O,N))),je)break;g=g.return}0<J.length&&(S=new T(S,$,null,n,U),D.push({event:S,listeners:J}))}}if((s&7)===0){e:{if(S=l==="mouseover"||l==="pointerover",T=l==="mouseout"||l==="pointerout",S&&n!==Ni&&($=n.relatedTarget||n.fromElement)&&(Zs($)||$[Js]))break e;if((T||S)&&(S=U.window===U?U:(S=U.ownerDocument)?S.defaultView||S.parentWindow:window,T?($=n.relatedTarget||n.toElement,T=b,$=$?Zs($):null,$!==null&&(je=m($),J=$.tag,$!==je||J!==5&&J!==27&&J!==6)&&($=null)):(T=null,$=b),T!==$)){if(J=md,O="onMouseLeave",p="onMouseEnter",g="mouse",(l==="pointerout"||l==="pointerover")&&(J=gd,O="onPointerLeave",p="onPointerEnter",g="pointer"),je=T==null?S:kn(T),N=$==null?S:kn($),S=new J(O,g+"leave",T,n,U),S.target=je,S.relatedTarget=N,O=null,Zs(U)===b&&(J=new J(p,g+"enter",$,n,U),J.target=N,J.relatedTarget=je,O=J),je=O,T&&$)l:{for(J=T,p=$,g=0,N=J;N;N=Cn(N))g++;for(N=0,O=p;O;O=Cn(O))N++;for(;0<g-N;)J=Cn(J),g--;for(;0<N-g;)p=Cn(p),N--;for(;g--;){if(J===p||p!==null&&J===p.alternate)break l;J=Cn(J),p=Cn(p)}J=null}else J=null;T!==null&&cu(D,S,T,J,!1),$!==null&&je!==null&&cu(D,je,$,J,!0)}}e:{if(S=b?kn(b):window,T=S.nodeName&&S.nodeName.toLowerCase(),T==="select"||T==="input"&&S.type==="file")var q=Td;else if(vd(S))if(Rd)q=gj;else{q=mj;var ne=jj}else T=S.nodeName,!T||T.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?b&&yi(b.elementType)&&(q=Td):q=_j;if(q&&(q=q(l,b))){Sd(D,q,n,U);break e}ne&&ne(l,S,b),l==="focusout"&&b&&S.type==="number"&&b.memoizedProps.value!=null&&pi(S,"number",S.value)}switch(ne=b?kn(b):window,l){case"focusin":(vd(ne)||ne.contentEditable==="true")&&(nn=ne,Hi=b,Kn=null);break;case"focusout":Kn=Hi=nn=null;break;case"mousedown":wi=!0;break;case"contextmenu":case"mouseup":case"dragend":wi=!1,Hd(D,n,U);break;case"selectionchange":if(pj)break;case"keydown":case"keyup":Hd(D,n,U)}var X;if(Ui)e:{switch(l){case"compositionstart":var Z="onCompositionStart";break e;case"compositionend":Z="onCompositionEnd";break e;case"compositionupdate":Z="onCompositionUpdate";break e}Z=void 0}else sn?Nd(l,n)&&(Z="onCompositionEnd"):l==="keydown"&&n.keyCode===229&&(Z="onCompositionStart");Z&&(fd&&n.locale!=="ko"&&(sn||Z!=="onCompositionStart"?Z==="onCompositionEnd"&&sn&&(X=xd()):(es=U,Ti="value"in es?es.value:es.textContent,sn=!0)),ne=Lt(b,Z),0<ne.length&&(Z=new _d(Z,l,null,n,U),D.push({event:Z,listeners:ne}),X?Z.data=X:(X=bd(n),X!==null&&(Z.data=X)))),(X=dj?hj(l,n):oj(l,n))&&(Z=Lt(b,"onBeforeInput"),0<Z.length&&(ne=new _d("onBeforeInput","beforeinput",null,n,U),D.push({event:ne,listeners:Z}),ne.data=X)),lm(D,l,b,n,U)}tu(D,s)})}function ba(l,s,n){return{instance:l,listener:s,currentTarget:n}}function Lt(l,s){for(var n=s+"Capture",a=[];l!==null;){var t=l,i=t.stateNode;if(t=t.tag,t!==5&&t!==26&&t!==27||i===null||(t=Gn(l,n),t!=null&&a.unshift(ba(l,t,i)),t=Gn(l,s),t!=null&&a.push(ba(l,t,i))),l.tag===3)return a;l=l.return}return[]}function Cn(l){if(l===null)return null;do l=l.return;while(l&&l.tag!==5&&l.tag!==27);return l||null}function cu(l,s,n,a,t){for(var i=s._reactName,r=[];n!==null&&n!==a;){var h=n,j=h.alternate,b=h.stateNode;if(h=h.tag,j!==null&&j===a)break;h!==5&&h!==26&&h!==27||b===null||(j=b,t?(b=Gn(n,i),b!=null&&r.unshift(ba(n,b,j))):t||(b=Gn(n,i),b!=null&&r.push(ba(n,b,j)))),n=n.return}r.length!==0&&l.push({event:s,listeners:r})}var tm=/\r\n?/g,im=/\u0000|\uFFFD/g;function ru(l){return(typeof l=="string"?l:""+l).replace(tm,`
`).replace(im,"")}function du(l,s){return s=ru(s),ru(l)===s}function kt(){}function xe(l,s,n,a,t,i){switch(n){case"children":typeof a=="string"?s==="body"||s==="textarea"&&a===""||Is(l,a):(typeof a=="number"||typeof a=="bigint")&&s!=="body"&&Is(l,""+a);break;case"className":Va(l,"class",a);break;case"tabIndex":Va(l,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Va(l,n,a);break;case"style":hd(l,a,i);break;case"data":if(s!=="object"){Va(l,"data",a);break}case"src":case"href":if(a===""&&(s!=="a"||n!=="href")){l.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(n);break}a=Za(""+a),l.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){l.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(s!=="input"&&xe(l,s,"name",t.name,t,null),xe(l,s,"formEncType",t.formEncType,t,null),xe(l,s,"formMethod",t.formMethod,t,null),xe(l,s,"formTarget",t.formTarget,t,null)):(xe(l,s,"encType",t.encType,t,null),xe(l,s,"method",t.method,t,null),xe(l,s,"target",t.target,t,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(n);break}a=Za(""+a),l.setAttribute(n,a);break;case"onClick":a!=null&&(l.onclick=kt);break;case"onScroll":a!=null&&te("scroll",l);break;case"onScrollEnd":a!=null&&te("scrollend",l);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(n=a.__html,n!=null){if(t.children!=null)throw Error(d(60));l.innerHTML=n}}break;case"multiple":l.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":l.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){l.removeAttribute("xlink:href");break}n=Za(""+a),l.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(n,""+a):l.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(n,""):l.removeAttribute(n);break;case"capture":case"download":a===!0?l.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(n,a):l.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?l.setAttribute(n,a):l.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?l.removeAttribute(n):l.setAttribute(n,a);break;case"popover":te("beforetoggle",l),te("toggle",l),Xa(l,"popover",a);break;case"xlinkActuate":Hl(l,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Hl(l,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Hl(l,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Hl(l,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Hl(l,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Hl(l,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Hl(l,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Hl(l,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Hl(l,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Xa(l,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=zx.get(n)||n,Xa(l,n,a))}}function ar(l,s,n,a,t,i){switch(n){case"style":hd(l,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(n=a.__html,n!=null){if(t.children!=null)throw Error(d(60));l.innerHTML=n}}break;case"children":typeof a=="string"?Is(l,a):(typeof a=="number"||typeof a=="bigint")&&Is(l,""+a);break;case"onScroll":a!=null&&te("scroll",l);break;case"onScrollEnd":a!=null&&te("scrollend",l);break;case"onClick":a!=null&&(l.onclick=kt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ir.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(t=n.endsWith("Capture"),s=n.slice(2,t?n.length-7:void 0),i=l[Ke]||null,i=i!=null?i[n]:null,typeof i=="function"&&l.removeEventListener(s,i,t),typeof a=="function")){typeof i!="function"&&i!==null&&(n in l?l[n]=null:l.hasAttribute(n)&&l.removeAttribute(n)),l.addEventListener(s,a,t);break e}n in l?l[n]=a:a===!0?l.setAttribute(n,""):Xa(l,n,a)}}}function qe(l,s,n){switch(s){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":te("error",l),te("load",l);var a=!1,t=!1,i;for(i in n)if(n.hasOwnProperty(i)){var r=n[i];if(r!=null)switch(i){case"src":a=!0;break;case"srcSet":t=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,s));default:xe(l,s,i,r,n,null)}}t&&xe(l,s,"srcSet",n.srcSet,n,null),a&&xe(l,s,"src",n.src,n,null);return;case"input":te("invalid",l);var h=i=r=t=null,j=null,b=null;for(a in n)if(n.hasOwnProperty(a)){var U=n[a];if(U!=null)switch(a){case"name":t=U;break;case"type":r=U;break;case"checked":j=U;break;case"defaultChecked":b=U;break;case"value":i=U;break;case"defaultValue":h=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(d(137,s));break;default:xe(l,s,a,U,n,null)}}id(l,i,h,j,b,r,t,!1),Qa(l);return;case"select":te("invalid",l),a=r=i=null;for(t in n)if(n.hasOwnProperty(t)&&(h=n[t],h!=null))switch(t){case"value":i=h;break;case"defaultValue":r=h;break;case"multiple":a=h;default:xe(l,s,t,h,n,null)}s=i,n=r,l.multiple=!!a,s!=null?$s(l,!!a,s,!1):n!=null&&$s(l,!!a,n,!0);return;case"textarea":te("invalid",l),i=t=a=null;for(r in n)if(n.hasOwnProperty(r)&&(h=n[r],h!=null))switch(r){case"value":a=h;break;case"defaultValue":t=h;break;case"children":i=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(d(91));break;default:xe(l,s,r,h,n,null)}rd(l,a,t,i),Qa(l);return;case"option":for(j in n)if(n.hasOwnProperty(j)&&(a=n[j],a!=null))switch(j){case"selected":l.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:xe(l,s,j,a,n,null)}return;case"dialog":te("beforetoggle",l),te("toggle",l),te("cancel",l),te("close",l);break;case"iframe":case"object":te("load",l);break;case"video":case"audio":for(a=0;a<Na.length;a++)te(Na[a],l);break;case"image":te("error",l),te("load",l);break;case"details":te("toggle",l);break;case"embed":case"source":case"link":te("error",l),te("load",l);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(b in n)if(n.hasOwnProperty(b)&&(a=n[b],a!=null))switch(b){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,s));default:xe(l,s,b,a,n,null)}return;default:if(yi(s)){for(U in n)n.hasOwnProperty(U)&&(a=n[U],a!==void 0&&ar(l,s,U,a,n,void 0));return}}for(h in n)n.hasOwnProperty(h)&&(a=n[h],a!=null&&xe(l,s,h,a,n,null))}function cm(l,s,n,a){switch(s){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var t=null,i=null,r=null,h=null,j=null,b=null,U=null;for(T in n){var D=n[T];if(n.hasOwnProperty(T)&&D!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":j=D;default:a.hasOwnProperty(T)||xe(l,s,T,null,a,D)}}for(var S in a){var T=a[S];if(D=n[S],a.hasOwnProperty(S)&&(T!=null||D!=null))switch(S){case"type":i=T;break;case"name":t=T;break;case"checked":b=T;break;case"defaultChecked":U=T;break;case"value":r=T;break;case"defaultValue":h=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(d(137,s));break;default:T!==D&&xe(l,s,S,T,a,D)}}fi(l,r,h,j,b,U,i,t);return;case"select":T=r=h=S=null;for(i in n)if(j=n[i],n.hasOwnProperty(i)&&j!=null)switch(i){case"value":break;case"multiple":T=j;default:a.hasOwnProperty(i)||xe(l,s,i,null,a,j)}for(t in a)if(i=a[t],j=n[t],a.hasOwnProperty(t)&&(i!=null||j!=null))switch(t){case"value":S=i;break;case"defaultValue":h=i;break;case"multiple":r=i;default:i!==j&&xe(l,s,t,i,a,j)}s=h,n=r,a=T,S!=null?$s(l,!!n,S,!1):!!a!=!!n&&(s!=null?$s(l,!!n,s,!0):$s(l,!!n,n?[]:"",!1));return;case"textarea":T=S=null;for(h in n)if(t=n[h],n.hasOwnProperty(h)&&t!=null&&!a.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:xe(l,s,h,null,a,t)}for(r in a)if(t=a[r],i=n[r],a.hasOwnProperty(r)&&(t!=null||i!=null))switch(r){case"value":S=t;break;case"defaultValue":T=t;break;case"children":break;case"dangerouslySetInnerHTML":if(t!=null)throw Error(d(91));break;default:t!==i&&xe(l,s,r,t,a,i)}cd(l,S,T);return;case"option":for(var $ in n)if(S=n[$],n.hasOwnProperty($)&&S!=null&&!a.hasOwnProperty($))switch($){case"selected":l.selected=!1;break;default:xe(l,s,$,null,a,S)}for(j in a)if(S=a[j],T=n[j],a.hasOwnProperty(j)&&S!==T&&(S!=null||T!=null))switch(j){case"selected":l.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:xe(l,s,j,S,a,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in n)S=n[J],n.hasOwnProperty(J)&&S!=null&&!a.hasOwnProperty(J)&&xe(l,s,J,null,a,S);for(b in a)if(S=a[b],T=n[b],a.hasOwnProperty(b)&&S!==T&&(S!=null||T!=null))switch(b){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(d(137,s));break;default:xe(l,s,b,S,a,T)}return;default:if(yi(s)){for(var je in n)S=n[je],n.hasOwnProperty(je)&&S!==void 0&&!a.hasOwnProperty(je)&&ar(l,s,je,void 0,a,S);for(U in a)S=a[U],T=n[U],!a.hasOwnProperty(U)||S===T||S===void 0&&T===void 0||ar(l,s,U,S,a,T);return}}for(var p in n)S=n[p],n.hasOwnProperty(p)&&S!=null&&!a.hasOwnProperty(p)&&xe(l,s,p,null,a,S);for(D in a)S=a[D],T=n[D],!a.hasOwnProperty(D)||S===T||S==null&&T==null||xe(l,s,D,S,a,T)}var tr=null,ir=null;function Gt(l){return l.nodeType===9?l:l.ownerDocument}function hu(l){switch(l){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ou(l,s){if(l===0)switch(s){case"svg":return 1;case"math":return 2;default:return 0}return l===1&&s==="foreignObject"?0:l}function cr(l,s){return l==="textarea"||l==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.children=="bigint"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var rr=null;function rm(){var l=window.event;return l&&l.type==="popstate"?l===rr?!1:(rr=l,!0):(rr=null,!1)}var uu=typeof setTimeout=="function"?setTimeout:void 0,dm=typeof clearTimeout=="function"?clearTimeout:void 0,xu=typeof Promise=="function"?Promise:void 0,hm=typeof queueMicrotask=="function"?queueMicrotask:typeof xu<"u"?function(l){return xu.resolve(null).then(l).catch(om)}:uu;function om(l){setTimeout(function(){throw l})}function _s(l){return l==="head"}function ju(l,s){var n=s,a=0,t=0;do{var i=n.nextSibling;if(l.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(0<a&&8>a){n=a;var r=l.ownerDocument;if(n&1&&va(r.documentElement),n&2&&va(r.body),n&4)for(n=r.head,va(n),r=n.firstChild;r;){var h=r.nextSibling,j=r.nodeName;r[Ln]||j==="SCRIPT"||j==="STYLE"||j==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=h}}if(t===0){l.removeChild(i),Ma(s);return}t--}else n==="$"||n==="$?"||n==="$!"?t++:a=n.charCodeAt(0)-48;else a=0;n=i}while(n);Ma(s)}function dr(l){var s=l.firstChild;for(s&&s.nodeType===10&&(s=s.nextSibling);s;){var n=s;switch(s=s.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":dr(n),ji(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}l.removeChild(n)}}function um(l,s,n,a){for(;l.nodeType===1;){var t=n;if(l.nodeName.toLowerCase()!==s.toLowerCase()){if(!a&&(l.nodeName!=="INPUT"||l.type!=="hidden"))break}else if(a){if(!l[Ln])switch(s){case"meta":if(!l.hasAttribute("itemprop"))break;return l;case"link":if(i=l.getAttribute("rel"),i==="stylesheet"&&l.hasAttribute("data-precedence"))break;if(i!==t.rel||l.getAttribute("href")!==(t.href==null||t.href===""?null:t.href)||l.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin)||l.getAttribute("title")!==(t.title==null?null:t.title))break;return l;case"style":if(l.hasAttribute("data-precedence"))break;return l;case"script":if(i=l.getAttribute("src"),(i!==(t.src==null?null:t.src)||l.getAttribute("type")!==(t.type==null?null:t.type)||l.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin))&&i&&l.hasAttribute("async")&&!l.hasAttribute("itemprop"))break;return l;default:return l}}else if(s==="input"&&l.type==="hidden"){var i=t.name==null?null:""+t.name;if(t.type==="hidden"&&l.getAttribute("name")===i)return l}else return l;if(l=Sl(l.nextSibling),l===null)break}return null}function xm(l,s,n){if(s==="")return null;for(;l.nodeType!==3;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!n||(l=Sl(l.nextSibling),l===null))return null;return l}function hr(l){return l.data==="$!"||l.data==="$?"&&l.ownerDocument.readyState==="complete"}function jm(l,s){var n=l.ownerDocument;if(l.data!=="$?"||n.readyState==="complete")s();else{var a=function(){s(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),l._reactRetry=a}}function Sl(l){for(;l!=null;l=l.nextSibling){var s=l.nodeType;if(s===1||s===3)break;if(s===8){if(s=l.data,s==="$"||s==="$!"||s==="$?"||s==="F!"||s==="F")break;if(s==="/$")return null}}return l}var or=null;function mu(l){l=l.previousSibling;for(var s=0;l;){if(l.nodeType===8){var n=l.data;if(n==="$"||n==="$!"||n==="$?"){if(s===0)return l;s--}else n==="/$"&&s++}l=l.previousSibling}return null}function _u(l,s,n){switch(s=Gt(n),l){case"html":if(l=s.documentElement,!l)throw Error(d(452));return l;case"head":if(l=s.head,!l)throw Error(d(453));return l;case"body":if(l=s.body,!l)throw Error(d(454));return l;default:throw Error(d(451))}}function va(l){for(var s=l.attributes;s.length;)l.removeAttributeNode(s[0]);ji(l)}var pl=new Map,gu=new Set;function qt(l){return typeof l.getRootNode=="function"?l.getRootNode():l.nodeType===9?l:l.ownerDocument}var Kl=B.d;B.d={f:mm,r:_m,D:gm,C:fm,L:pm,m:ym,X:bm,S:Nm,M:vm};function mm(){var l=Kl.f(),s=Ot();return l||s}function _m(l){var s=Ks(l);s!==null&&s.tag===5&&s.type==="form"?zh(s):Kl.r(l)}var An=typeof document>"u"?null:document;function fu(l,s,n){var a=An;if(a&&typeof s=="string"&&s){var t=ul(s);t='link[rel="'+l+'"][href="'+t+'"]',typeof n=="string"&&(t+='[crossorigin="'+n+'"]'),gu.has(t)||(gu.add(t),l={rel:l,crossOrigin:n,href:s},a.querySelector(t)===null&&(s=a.createElement("link"),qe(s,"link",l),He(s),a.head.appendChild(s)))}}function gm(l){Kl.D(l),fu("dns-prefetch",l,null)}function fm(l,s){Kl.C(l,s),fu("preconnect",l,s)}function pm(l,s,n){Kl.L(l,s,n);var a=An;if(a&&l&&s){var t='link[rel="preload"][as="'+ul(s)+'"]';s==="image"&&n&&n.imageSrcSet?(t+='[imagesrcset="'+ul(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(t+='[imagesizes="'+ul(n.imageSizes)+'"]')):t+='[href="'+ul(l)+'"]';var i=t;switch(s){case"style":i=Un(l);break;case"script":i=Mn(l)}pl.has(i)||(l=R({rel:"preload",href:s==="image"&&n&&n.imageSrcSet?void 0:l,as:s},n),pl.set(i,l),a.querySelector(t)!==null||s==="style"&&a.querySelector(Sa(i))||s==="script"&&a.querySelector(Ta(i))||(s=a.createElement("link"),qe(s,"link",l),He(s),a.head.appendChild(s)))}}function ym(l,s){Kl.m(l,s);var n=An;if(n&&l){var a=s&&typeof s.as=="string"?s.as:"script",t='link[rel="modulepreload"][as="'+ul(a)+'"][href="'+ul(l)+'"]',i=t;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Mn(l)}if(!pl.has(i)&&(l=R({rel:"modulepreload",href:l},s),pl.set(i,l),n.querySelector(t)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ta(i)))return}a=n.createElement("link"),qe(a,"link",l),He(a),n.head.appendChild(a)}}}function Nm(l,s,n){Kl.S(l,s,n);var a=An;if(a&&l){var t=Ps(a).hoistableStyles,i=Un(l);s=s||"default";var r=t.get(i);if(!r){var h={loading:0,preload:null};if(r=a.querySelector(Sa(i)))h.loading=5;else{l=R({rel:"stylesheet",href:l,"data-precedence":s},n),(n=pl.get(i))&&ur(l,n);var j=r=a.createElement("link");He(j),qe(j,"link",l),j._p=new Promise(function(b,U){j.onload=b,j.onerror=U}),j.addEventListener("load",function(){h.loading|=1}),j.addEventListener("error",function(){h.loading|=2}),h.loading|=4,Yt(r,s,a)}r={type:"stylesheet",instance:r,count:1,state:h},t.set(i,r)}}}function bm(l,s){Kl.X(l,s);var n=An;if(n&&l){var a=Ps(n).hoistableScripts,t=Mn(l),i=a.get(t);i||(i=n.querySelector(Ta(t)),i||(l=R({src:l,async:!0},s),(s=pl.get(t))&&xr(l,s),i=n.createElement("script"),He(i),qe(i,"link",l),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(t,i))}}function vm(l,s){Kl.M(l,s);var n=An;if(n&&l){var a=Ps(n).hoistableScripts,t=Mn(l),i=a.get(t);i||(i=n.querySelector(Ta(t)),i||(l=R({src:l,async:!0,type:"module"},s),(s=pl.get(t))&&xr(l,s),i=n.createElement("script"),He(i),qe(i,"link",l),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(t,i))}}function pu(l,s,n,a){var t=(t=ee.current)?qt(t):null;if(!t)throw Error(d(446));switch(l){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(s=Un(n.href),n=Ps(t).hoistableStyles,a=n.get(s),a||(a={type:"style",instance:null,count:0,state:null},n.set(s,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){l=Un(n.href);var i=Ps(t).hoistableStyles,r=i.get(l);if(r||(t=t.ownerDocument||t,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(l,r),(i=t.querySelector(Sa(l)))&&!i._p&&(r.instance=i,r.state.loading=5),pl.has(l)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},pl.set(l,n),i||Sm(t,l,n,r.state))),s&&a===null)throw Error(d(528,""));return r}if(s&&a!==null)throw Error(d(529,""));return null;case"script":return s=n.async,n=n.src,typeof n=="string"&&s&&typeof s!="function"&&typeof s!="symbol"?(s=Mn(n),n=Ps(t).hoistableScripts,a=n.get(s),a||(a={type:"script",instance:null,count:0,state:null},n.set(s,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,l))}}function Un(l){return'href="'+ul(l)+'"'}function Sa(l){return'link[rel="stylesheet"]['+l+"]"}function yu(l){return R({},l,{"data-precedence":l.precedence,precedence:null})}function Sm(l,s,n,a){l.querySelector('link[rel="preload"][as="style"]['+s+"]")?a.loading=1:(s=l.createElement("link"),a.preload=s,s.addEventListener("load",function(){return a.loading|=1}),s.addEventListener("error",function(){return a.loading|=2}),qe(s,"link",n),He(s),l.head.appendChild(s))}function Mn(l){return'[src="'+ul(l)+'"]'}function Ta(l){return"script[async]"+l}function Nu(l,s,n){if(s.count++,s.instance===null)switch(s.type){case"style":var a=l.querySelector('style[data-href~="'+ul(n.href)+'"]');if(a)return s.instance=a,He(a),a;var t=R({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(l.ownerDocument||l).createElement("style"),He(a),qe(a,"style",t),Yt(a,n.precedence,l),s.instance=a;case"stylesheet":t=Un(n.href);var i=l.querySelector(Sa(t));if(i)return s.state.loading|=4,s.instance=i,He(i),i;a=yu(n),(t=pl.get(t))&&ur(a,t),i=(l.ownerDocument||l).createElement("link"),He(i);var r=i;return r._p=new Promise(function(h,j){r.onload=h,r.onerror=j}),qe(i,"link",a),s.state.loading|=4,Yt(i,n.precedence,l),s.instance=i;case"script":return i=Mn(n.src),(t=l.querySelector(Ta(i)))?(s.instance=t,He(t),t):(a=n,(t=pl.get(i))&&(a=R({},n),xr(a,t)),l=l.ownerDocument||l,t=l.createElement("script"),He(t),qe(t,"link",a),l.head.appendChild(t),s.instance=t);case"void":return null;default:throw Error(d(443,s.type))}else s.type==="stylesheet"&&(s.state.loading&4)===0&&(a=s.instance,s.state.loading|=4,Yt(a,n.precedence,l));return s.instance}function Yt(l,s,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),t=a.length?a[a.length-1]:null,i=t,r=0;r<a.length;r++){var h=a[r];if(h.dataset.precedence===s)i=h;else if(i!==t)break}i?i.parentNode.insertBefore(l,i.nextSibling):(s=n.nodeType===9?n.head:n,s.insertBefore(l,s.firstChild))}function ur(l,s){l.crossOrigin==null&&(l.crossOrigin=s.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=s.referrerPolicy),l.title==null&&(l.title=s.title)}function xr(l,s){l.crossOrigin==null&&(l.crossOrigin=s.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=s.referrerPolicy),l.integrity==null&&(l.integrity=s.integrity)}var Xt=null;function bu(l,s,n){if(Xt===null){var a=new Map,t=Xt=new Map;t.set(n,a)}else t=Xt,a=t.get(n),a||(a=new Map,t.set(n,a));if(a.has(l))return a;for(a.set(l,null),n=n.getElementsByTagName(l),t=0;t<n.length;t++){var i=n[t];if(!(i[Ln]||i[Ve]||l==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var r=i.getAttribute(s)||"";r=l+r;var h=a.get(r);h?h.push(i):a.set(r,[i])}}return a}function vu(l,s,n){l=l.ownerDocument||l,l.head.insertBefore(n,s==="title"?l.querySelector("head > title"):null)}function Tm(l,s,n){if(n===1||s.itemProp!=null)return!1;switch(l){case"meta":case"title":return!0;case"style":if(typeof s.precedence!="string"||typeof s.href!="string"||s.href==="")break;return!0;case"link":if(typeof s.rel!="string"||typeof s.href!="string"||s.href===""||s.onLoad||s.onError)break;switch(s.rel){case"stylesheet":return l=s.disabled,typeof s.precedence=="string"&&l==null;default:return!0}case"script":if(s.async&&typeof s.async!="function"&&typeof s.async!="symbol"&&!s.onLoad&&!s.onError&&s.src&&typeof s.src=="string")return!0}return!1}function Su(l){return!(l.type==="stylesheet"&&(l.state.loading&3)===0)}var Ra=null;function Rm(){}function Em(l,s,n){if(Ra===null)throw Error(d(475));var a=Ra;if(s.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var t=Un(n.href),i=l.querySelector(Sa(t));if(i){l=i._p,l!==null&&typeof l=="object"&&typeof l.then=="function"&&(a.count++,a=Vt.bind(a),l.then(a,a)),s.state.loading|=4,s.instance=i,He(i);return}i=l.ownerDocument||l,n=yu(n),(t=pl.get(t))&&ur(n,t),i=i.createElement("link"),He(i);var r=i;r._p=new Promise(function(h,j){r.onload=h,r.onerror=j}),qe(i,"link",n),s.instance=i}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(s,l),(l=s.state.preload)&&(s.state.loading&3)===0&&(a.count++,s=Vt.bind(a),l.addEventListener("load",s),l.addEventListener("error",s))}}function Cm(){if(Ra===null)throw Error(d(475));var l=Ra;return l.stylesheets&&l.count===0&&jr(l,l.stylesheets),0<l.count?function(s){var n=setTimeout(function(){if(l.stylesheets&&jr(l,l.stylesheets),l.unsuspend){var a=l.unsuspend;l.unsuspend=null,a()}},6e4);return l.unsuspend=s,function(){l.unsuspend=null,clearTimeout(n)}}:null}function Vt(){if(this.count--,this.count===0){if(this.stylesheets)jr(this,this.stylesheets);else if(this.unsuspend){var l=this.unsuspend;this.unsuspend=null,l()}}}var Qt=null;function jr(l,s){l.stylesheets=null,l.unsuspend!==null&&(l.count++,Qt=new Map,s.forEach(Am,l),Qt=null,Vt.call(l))}function Am(l,s){if(!(s.state.loading&4)){var n=Qt.get(l);if(n)var a=n.get(null);else{n=new Map,Qt.set(l,n);for(var t=l.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<t.length;i++){var r=t[i];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}t=s.instance,r=t.getAttribute("data-precedence"),i=n.get(r)||a,i===a&&n.set(null,t),n.set(r,t),this.count++,a=Vt.bind(this),t.addEventListener("load",a),t.addEventListener("error",a),i?i.parentNode.insertBefore(t,i.nextSibling):(l=l.nodeType===9?l.head:l,l.insertBefore(t,l.firstChild)),s.state.loading|=4}}var Ea={$$typeof:K,Provider:null,Consumer:null,_currentValue:P,_currentValue2:P,_threadCount:0};function Um(l,s,n,a,t,i,r,h){this.tag=1,this.containerInfo=l,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=hi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hi(0),this.hiddenUpdates=hi(null),this.identifierPrefix=a,this.onUncaughtError=t,this.onCaughtError=i,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.incompleteTransitions=new Map}function Tu(l,s,n,a,t,i,r,h,j,b,U,D){return l=new Um(l,s,n,r,h,j,b,D),s=1,i===!0&&(s|=24),i=nl(3,null,null,s),l.current=i,i.stateNode=l,s=Pi(),s.refCount++,l.pooledCache=s,s.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:s},Ii(i),l}function Ru(l){return l?(l=rn,l):rn}function Eu(l,s,n,a,t,i){t=Ru(t),a.context===null?a.context=t:a.pendingContext=t,a=ns(s),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=as(l,a,s),n!==null&&(rl(n,l,s),na(n,l,s))}function Cu(l,s){if(l=l.memoizedState,l!==null&&l.dehydrated!==null){var n=l.retryLane;l.retryLane=n!==0&&n<s?n:s}}function mr(l,s){Cu(l,s),(l=l.alternate)&&Cu(l,s)}function Au(l){if(l.tag===13){var s=cn(l,67108864);s!==null&&rl(s,l,67108864),mr(l,67108864)}}var Jt=!0;function Mm(l,s,n,a){var t=M.T;M.T=null;var i=B.p;try{B.p=2,_r(l,s,n,a)}finally{B.p=i,M.T=t}}function Om(l,s,n,a){var t=M.T;M.T=null;var i=B.p;try{B.p=8,_r(l,s,n,a)}finally{B.p=i,M.T=t}}function _r(l,s,n,a){if(Jt){var t=gr(a);if(t===null)nr(l,s,a,Zt,n),Mu(l,a);else if(Hm(t,l,s,n,a))a.stopPropagation();else if(Mu(l,a),s&4&&-1<Dm.indexOf(l)){for(;t!==null;){var i=Ks(t);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var r=Ts(i.pendingLanes);if(r!==0){var h=i;for(h.pendingLanes|=2,h.entangledLanes|=2;r;){var j=1<<31-ll(r);h.entanglements[1]|=j,r&=~j}Ul(i),(he&6)===0&&(Ut=Tl()+500,ya(0))}}break;case 13:h=cn(i,2),h!==null&&rl(h,i,2),Ot(),mr(i,2)}if(i=gr(a),i===null&&nr(l,s,a,Zt,n),i===t)break;t=i}t!==null&&a.stopPropagation()}else nr(l,s,a,null,n)}}function gr(l){return l=bi(l),fr(l)}var Zt=null;function fr(l){if(Zt=null,l=Zs(l),l!==null){var s=m(l);if(s===null)l=null;else{var n=s.tag;if(n===13){if(l=y(s),l!==null)return l;l=null}else if(n===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;l=null}else s!==l&&(l=null)}}return Zt=l,null}function Uu(l){switch(l){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(fx()){case Xr:return 2;case Vr:return 8;case ka:case px:return 32;case Qr:return 268435456;default:return 32}default:return 32}}var pr=!1,gs=null,fs=null,ps=null,Ca=new Map,Aa=new Map,ys=[],Dm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Mu(l,s){switch(l){case"focusin":case"focusout":gs=null;break;case"dragenter":case"dragleave":fs=null;break;case"mouseover":case"mouseout":ps=null;break;case"pointerover":case"pointerout":Ca.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Aa.delete(s.pointerId)}}function Ua(l,s,n,a,t,i){return l===null||l.nativeEvent!==i?(l={blockedOn:s,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[t]},s!==null&&(s=Ks(s),s!==null&&Au(s)),l):(l.eventSystemFlags|=a,s=l.targetContainers,t!==null&&s.indexOf(t)===-1&&s.push(t),l)}function Hm(l,s,n,a,t){switch(s){case"focusin":return gs=Ua(gs,l,s,n,a,t),!0;case"dragenter":return fs=Ua(fs,l,s,n,a,t),!0;case"mouseover":return ps=Ua(ps,l,s,n,a,t),!0;case"pointerover":var i=t.pointerId;return Ca.set(i,Ua(Ca.get(i)||null,l,s,n,a,t)),!0;case"gotpointercapture":return i=t.pointerId,Aa.set(i,Ua(Aa.get(i)||null,l,s,n,a,t)),!0}return!1}function Ou(l){var s=Zs(l.target);if(s!==null){var n=m(s);if(n!==null){if(s=n.tag,s===13){if(s=y(n),s!==null){l.blockedOn=s,Ex(l.priority,function(){if(n.tag===13){var a=cl();a=oi(a);var t=cn(n,a);t!==null&&rl(t,n,a),mr(n,a)}});return}}else if(s===3&&n.stateNode.current.memoizedState.isDehydrated){l.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}l.blockedOn=null}function Kt(l){if(l.blockedOn!==null)return!1;for(var s=l.targetContainers;0<s.length;){var n=gr(l.nativeEvent);if(n===null){n=l.nativeEvent;var a=new n.constructor(n.type,n);Ni=a,n.target.dispatchEvent(a),Ni=null}else return s=Ks(n),s!==null&&Au(s),l.blockedOn=n,!1;s.shift()}return!0}function Du(l,s,n){Kt(l)&&n.delete(s)}function wm(){pr=!1,gs!==null&&Kt(gs)&&(gs=null),fs!==null&&Kt(fs)&&(fs=null),ps!==null&&Kt(ps)&&(ps=null),Ca.forEach(Du),Aa.forEach(Du)}function Pt(l,s){l.blockedOn===s&&(l.blockedOn=null,pr||(pr=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,wm)))}var Ft=null;function Hu(l){Ft!==l&&(Ft=l,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){Ft===l&&(Ft=null);for(var s=0;s<l.length;s+=3){var n=l[s],a=l[s+1],t=l[s+2];if(typeof a!="function"){if(fr(a||n)===null)continue;break}var i=Ks(n);i!==null&&(l.splice(s,3),s-=3,fc(i,{pending:!0,data:t,method:n.method,action:a},a,t))}}))}function Ma(l){function s(j){return Pt(j,l)}gs!==null&&Pt(gs,l),fs!==null&&Pt(fs,l),ps!==null&&Pt(ps,l),Ca.forEach(s),Aa.forEach(s);for(var n=0;n<ys.length;n++){var a=ys[n];a.blockedOn===l&&(a.blockedOn=null)}for(;0<ys.length&&(n=ys[0],n.blockedOn===null);)Ou(n),n.blockedOn===null&&ys.shift();if(n=(l.ownerDocument||l).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var t=n[a],i=n[a+1],r=t[Ke]||null;if(typeof i=="function")r||Hu(n);else if(r){var h=null;if(i&&i.hasAttribute("formAction")){if(t=i,r=i[Ke]||null)h=r.formAction;else if(fr(t)!==null)continue}else h=r.action;typeof h=="function"?n[a+1]=h:(n.splice(a,3),a-=3),Hu(n)}}}function yr(l){this._internalRoot=l}Wt.prototype.render=yr.prototype.render=function(l){var s=this._internalRoot;if(s===null)throw Error(d(409));var n=s.current,a=cl();Eu(n,a,l,s,null,null)},Wt.prototype.unmount=yr.prototype.unmount=function(){var l=this._internalRoot;if(l!==null){this._internalRoot=null;var s=l.containerInfo;Eu(l.current,2,null,l,null,null),Ot(),s[Js]=null}};function Wt(l){this._internalRoot=l}Wt.prototype.unstable_scheduleHydration=function(l){if(l){var s=Fr();l={blockedOn:null,target:l,priority:s};for(var n=0;n<ys.length&&s!==0&&s<ys[n].priority;n++);ys.splice(n,0,l),n===0&&Ou(l)}};var wu=u.version;if(wu!=="19.1.1")throw Error(d(527,wu,"19.1.1"));B.findDOMNode=function(l){var s=l._reactInternals;if(s===void 0)throw typeof l.render=="function"?Error(d(188)):(l=Object.keys(l).join(","),Error(d(268,l)));return l=v(s),l=l!==null?f(l):null,l=l===null?null:l.stateNode,l};var zm={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $t=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$t.isDisabled&&$t.supportsFiber)try{wn=$t.inject(zm),el=$t}catch{}}return Da.createRoot=function(l,s){if(!x(l))throw Error(d(299));var n=!1,a="",t=Fh,i=Wh,r=$h,h=null;return s!=null&&(s.unstable_strictMode===!0&&(n=!0),s.identifierPrefix!==void 0&&(a=s.identifierPrefix),s.onUncaughtError!==void 0&&(t=s.onUncaughtError),s.onCaughtError!==void 0&&(i=s.onCaughtError),s.onRecoverableError!==void 0&&(r=s.onRecoverableError),s.unstable_transitionCallbacks!==void 0&&(h=s.unstable_transitionCallbacks)),s=Tu(l,1,!1,null,null,n,a,t,i,r,h,null),l[Js]=s.current,sr(l),new yr(s)},Da.hydrateRoot=function(l,s,n){if(!x(l))throw Error(d(299));var a=!1,t="",i=Fh,r=Wh,h=$h,j=null,b=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(t=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(h=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(j=n.unstable_transitionCallbacks),n.formState!==void 0&&(b=n.formState)),s=Tu(l,1,!0,s,n??null,a,t,i,r,h,j,b),s.context=Ru(null),n=s.current,a=cl(),a=oi(a),t=ns(a),t.callback=null,as(n,t,a),n=a,s.current.lanes=n,Bn(s,n),Ul(s),l[Js]=s.current,sr(l),new Wt(s)},Da.version="19.1.1",Da}var Qu;function Jm(){if(Qu)return vr.exports;Qu=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(u){console.error(u)}}return c(),vr.exports=Qm(),vr.exports}var Zm=Jm();/**
 * react-router v7.12.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Ju="popstate";function Km(c={}){function u(d,x){let{pathname:m,search:y,hash:E}=d.location;return Mr("",{pathname:m,search:y,hash:E},x.state&&x.state.usr||null,x.state&&x.state.key||"default")}function o(d,x){return typeof x=="string"?x:wa(x)}return Fm(u,o,null,c)}function Ne(c,u){if(c===!1||c===null||typeof c>"u")throw new Error(u)}function Nl(c,u){if(!c){typeof console<"u"&&console.warn(u);try{throw new Error(u)}catch{}}}function Pm(){return Math.random().toString(36).substring(2,10)}function Zu(c,u){return{usr:c.state,key:c.key,idx:u}}function Mr(c,u,o=null,d){return{pathname:typeof c=="string"?c:c.pathname,search:"",hash:"",...typeof u=="string"?On(u):u,state:o,key:u&&u.key||d||Pm()}}function wa({pathname:c="/",search:u="",hash:o=""}){return u&&u!=="?"&&(c+=u.charAt(0)==="?"?u:"?"+u),o&&o!=="#"&&(c+=o.charAt(0)==="#"?o:"#"+o),c}function On(c){let u={};if(c){let o=c.indexOf("#");o>=0&&(u.hash=c.substring(o),c=c.substring(0,o));let d=c.indexOf("?");d>=0&&(u.search=c.substring(d),c=c.substring(0,d)),c&&(u.pathname=c)}return u}function Fm(c,u,o,d={}){let{window:x=document.defaultView,v5Compat:m=!1}=d,y=x.history,E="POP",v=null,f=R();f==null&&(f=0,y.replaceState({...y.state,idx:f},""));function R(){return(y.state||{idx:null}).idx}function A(){E="POP";let G=R(),I=G==null?null:G-f;f=G,v&&v({action:E,location:V.location,delta:I})}function w(G,I){E="PUSH";let Y=Mr(V.location,G,I);f=R()+1;let K=Zu(Y,f),fe=V.createHref(Y);try{y.pushState(K,"",fe)}catch(W){if(W instanceof DOMException&&W.name==="DataCloneError")throw W;x.location.assign(fe)}m&&v&&v({action:E,location:V.location,delta:1})}function k(G,I){E="REPLACE";let Y=Mr(V.location,G,I);f=R();let K=Zu(Y,f),fe=V.createHref(Y);y.replaceState(K,"",fe),m&&v&&v({action:E,location:V.location,delta:0})}function F(G){return Wm(G)}let V={get action(){return E},get location(){return c(x,y)},listen(G){if(v)throw new Error("A history only accepts one active listener");return x.addEventListener(Ju,A),v=G,()=>{x.removeEventListener(Ju,A),v=null}},createHref(G){return u(x,G)},createURL:F,encodeLocation(G){let I=F(G);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:w,replace:k,go(G){return y.go(G)}};return V}function Wm(c,u=!1){let o="http://localhost";typeof window<"u"&&(o=window.location.origin!=="null"?window.location.origin:window.location.href),Ne(o,"No window.location.(origin|href) available to create URL");let d=typeof c=="string"?c:wa(c);return d=d.replace(/ $/,"%20"),!u&&d.startsWith("//")&&(d=o+d),new URL(d,o)}function $u(c,u,o="/"){return $m(c,u,o,!1)}function $m(c,u,o,d){let x=typeof u=="string"?On(u):u,m=Fl(x.pathname||"/",o);if(m==null)return null;let y=Iu(c);Im(y);let E=null;for(let v=0;E==null&&v<y.length;++v){let f=h_(m);E=r_(y[v],f,d)}return E}function Iu(c,u=[],o=[],d="",x=!1){let m=(y,E,v=x,f)=>{let R={relativePath:f===void 0?y.path||"":f,caseSensitive:y.caseSensitive===!0,childrenIndex:E,route:y};if(R.relativePath.startsWith("/")){if(!R.relativePath.startsWith(d)&&v)return;Ne(R.relativePath.startsWith(d),`Absolute route path "${R.relativePath}" nested under path "${d}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),R.relativePath=R.relativePath.slice(d.length)}let A=Pl([d,R.relativePath]),w=o.concat(R);y.children&&y.children.length>0&&(Ne(y.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${A}".`),Iu(y.children,u,w,A,v)),!(y.path==null&&!y.index)&&u.push({path:A,score:i_(A,y.index),routesMeta:w})};return c.forEach((y,E)=>{if(y.path===""||!y.path?.includes("?"))m(y,E);else for(let v of ex(y.path))m(y,E,!0,v)}),u}function ex(c){let u=c.split("/");if(u.length===0)return[];let[o,...d]=u,x=o.endsWith("?"),m=o.replace(/\?$/,"");if(d.length===0)return x?[m,""]:[m];let y=ex(d.join("/")),E=[];return E.push(...y.map(v=>v===""?m:[m,v].join("/"))),x&&E.push(...y),E.map(v=>c.startsWith("/")&&v===""?"/":v)}function Im(c){c.sort((u,o)=>u.score!==o.score?o.score-u.score:c_(u.routesMeta.map(d=>d.childrenIndex),o.routesMeta.map(d=>d.childrenIndex)))}var e_=/^:[\w-]+$/,l_=3,s_=2,n_=1,a_=10,t_=-2,Ku=c=>c==="*";function i_(c,u){let o=c.split("/"),d=o.length;return o.some(Ku)&&(d+=t_),u&&(d+=s_),o.filter(x=>!Ku(x)).reduce((x,m)=>x+(e_.test(m)?l_:m===""?n_:a_),d)}function c_(c,u){return c.length===u.length&&c.slice(0,-1).every((d,x)=>d===u[x])?c[c.length-1]-u[u.length-1]:0}function r_(c,u,o=!1){let{routesMeta:d}=c,x={},m="/",y=[];for(let E=0;E<d.length;++E){let v=d[E],f=E===d.length-1,R=m==="/"?u:u.slice(m.length)||"/",A=si({path:v.relativePath,caseSensitive:v.caseSensitive,end:f},R),w=v.route;if(!A&&f&&o&&!d[d.length-1].route.index&&(A=si({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},R)),!A)return null;Object.assign(x,A.params),y.push({params:x,pathname:Pl([m,A.pathname]),pathnameBase:j_(Pl([m,A.pathnameBase])),route:w}),A.pathnameBase!=="/"&&(m=Pl([m,A.pathnameBase]))}return y}function si(c,u){typeof c=="string"&&(c={path:c,caseSensitive:!1,end:!0});let[o,d]=d_(c.path,c.caseSensitive,c.end),x=u.match(o);if(!x)return null;let m=x[0],y=m.replace(/(.)\/+$/,"$1"),E=x.slice(1);return{params:d.reduce((f,{paramName:R,isOptional:A},w)=>{if(R==="*"){let F=E[w]||"";y=m.slice(0,m.length-F.length).replace(/(.)\/+$/,"$1")}const k=E[w];return A&&!k?f[R]=void 0:f[R]=(k||"").replace(/%2F/g,"/"),f},{}),pathname:m,pathnameBase:y,pattern:c}}function d_(c,u=!1,o=!0){Nl(c==="*"||!c.endsWith("*")||c.endsWith("/*"),`Route path "${c}" will be treated as if it were "${c.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${c.replace(/\*$/,"/*")}".`);let d=[],x="^"+c.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(y,E,v)=>(d.push({paramName:E,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return c.endsWith("*")?(d.push({paramName:"*"}),x+=c==="*"||c==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):o?x+="\\/*$":c!==""&&c!=="/"&&(x+="(?:(?=\\/|$))"),[new RegExp(x,u?void 0:"i"),d]}function h_(c){try{return c.split("/").map(u=>decodeURIComponent(u).replace(/\//g,"%2F")).join("/")}catch(u){return Nl(!1,`The URL path "${c}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${u}).`),c}}function Fl(c,u){if(u==="/")return c;if(!c.toLowerCase().startsWith(u.toLowerCase()))return null;let o=u.endsWith("/")?u.length-1:u.length,d=c.charAt(o);return d&&d!=="/"?null:c.slice(o)||"/"}var lx=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,o_=c=>lx.test(c);function u_(c,u="/"){let{pathname:o,search:d="",hash:x=""}=typeof c=="string"?On(c):c,m;if(o)if(o_(o))m=o;else{if(o.includes("//")){let y=o;o=o.replace(/\/\/+/g,"/"),Nl(!1,`Pathnames cannot have embedded double slashes - normalizing ${y} -> ${o}`)}o.startsWith("/")?m=Pu(o.substring(1),"/"):m=Pu(o,u)}else m=u;return{pathname:m,search:m_(d),hash:__(x)}}function Pu(c,u){let o=u.replace(/\/+$/,"").split("/");return c.split("/").forEach(x=>{x===".."?o.length>1&&o.pop():x!=="."&&o.push(x)}),o.length>1?o.join("/"):"/"}function Er(c,u,o,d){return`Cannot include a '${c}' character in a manually specified \`to.${u}\` field [${JSON.stringify(d)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function x_(c){return c.filter((u,o)=>o===0||u.route.path&&u.route.path.length>0)}function wr(c){let u=x_(c);return u.map((o,d)=>d===u.length-1?o.pathname:o.pathnameBase)}function zr(c,u,o,d=!1){let x;typeof c=="string"?x=On(c):(x={...c},Ne(!x.pathname||!x.pathname.includes("?"),Er("?","pathname","search",x)),Ne(!x.pathname||!x.pathname.includes("#"),Er("#","pathname","hash",x)),Ne(!x.search||!x.search.includes("#"),Er("#","search","hash",x)));let m=c===""||x.pathname==="",y=m?"/":x.pathname,E;if(y==null)E=o;else{let A=u.length-1;if(!d&&y.startsWith("..")){let w=y.split("/");for(;w[0]==="..";)w.shift(),A-=1;x.pathname=w.join("/")}E=A>=0?u[A]:"/"}let v=u_(x,E),f=y&&y!=="/"&&y.endsWith("/"),R=(m||y===".")&&o.endsWith("/");return!v.pathname.endsWith("/")&&(f||R)&&(v.pathname+="/"),v}var Pl=c=>c.join("/").replace(/\/\/+/g,"/"),j_=c=>c.replace(/\/+$/,"").replace(/^\/*/,"/"),m_=c=>!c||c==="?"?"":c.startsWith("?")?c:"?"+c,__=c=>!c||c==="#"?"":c.startsWith("#")?c:"#"+c,g_=class{constructor(c,u,o,d=!1){this.status=c,this.statusText=u||"",this.internal=d,o instanceof Error?(this.data=o.toString(),this.error=o):this.data=o}};function f_(c){return c!=null&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.internal=="boolean"&&"data"in c}function p_(c){return c.map(u=>u.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var sx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function nx(c,u){let o=c;if(typeof o!="string"||!lx.test(o))return{absoluteURL:void 0,isExternal:!1,to:o};let d=o,x=!1;if(sx)try{let m=new URL(window.location.href),y=o.startsWith("//")?new URL(m.protocol+o):new URL(o),E=Fl(y.pathname,u);y.origin===m.origin&&E!=null?o=E+y.search+y.hash:x=!0}catch{Nl(!1,`<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:d,isExternal:x,to:o}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var ax=["POST","PUT","PATCH","DELETE"];new Set(ax);var y_=["GET",...ax];new Set(y_);var Dn=C.createContext(null);Dn.displayName="DataRouter";var ni=C.createContext(null);ni.displayName="DataRouterState";var N_=C.createContext(!1),tx=C.createContext({isTransitioning:!1});tx.displayName="ViewTransition";var b_=C.createContext(new Map);b_.displayName="Fetchers";var v_=C.createContext(null);v_.displayName="Await";var dl=C.createContext(null);dl.displayName="Navigation";var za=C.createContext(null);za.displayName="Location";var Ol=C.createContext({outlet:null,matches:[],isDataRoute:!1});Ol.displayName="Route";var Br=C.createContext(null);Br.displayName="RouteError";var ix="REACT_ROUTER_ERROR",S_="REDIRECT",T_="ROUTE_ERROR_RESPONSE";function R_(c){if(c.startsWith(`${ix}:${S_}:{`))try{let u=JSON.parse(c.slice(28));if(typeof u=="object"&&u&&typeof u.status=="number"&&typeof u.statusText=="string"&&typeof u.location=="string"&&typeof u.reloadDocument=="boolean"&&typeof u.replace=="boolean")return u}catch{}}function E_(c){if(c.startsWith(`${ix}:${T_}:{`))try{let u=JSON.parse(c.slice(40));if(typeof u=="object"&&u&&typeof u.status=="number"&&typeof u.statusText=="string")return new g_(u.status,u.statusText,u.data)}catch{}}function C_(c,{relative:u}={}){Ne(Hn(),"useHref() may be used only in the context of a <Router> component.");let{basename:o,navigator:d}=C.useContext(dl),{hash:x,pathname:m,search:y}=Ba(c,{relative:u}),E=m;return o!=="/"&&(E=m==="/"?o:Pl([o,m])),d.createHref({pathname:E,search:y,hash:x})}function Hn(){return C.useContext(za)!=null}function bs(){return Ne(Hn(),"useLocation() may be used only in the context of a <Router> component."),C.useContext(za).location}var cx="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function rx(c){C.useContext(dl).static||C.useLayoutEffect(c)}function Lr(){let{isDataRoute:c}=C.useContext(Ol);return c?q_():A_()}function A_(){Ne(Hn(),"useNavigate() may be used only in the context of a <Router> component.");let c=C.useContext(Dn),{basename:u,navigator:o}=C.useContext(dl),{matches:d}=C.useContext(Ol),{pathname:x}=bs(),m=JSON.stringify(wr(d)),y=C.useRef(!1);return rx(()=>{y.current=!0}),C.useCallback((v,f={})=>{if(Nl(y.current,cx),!y.current)return;if(typeof v=="number"){o.go(v);return}let R=zr(v,JSON.parse(m),x,f.relative==="path");c==null&&u!=="/"&&(R.pathname=R.pathname==="/"?u:Pl([u,R.pathname])),(f.replace?o.replace:o.push)(R,f.state,f)},[u,o,m,x,c])}C.createContext(null);function Ba(c,{relative:u}={}){let{matches:o}=C.useContext(Ol),{pathname:d}=bs(),x=JSON.stringify(wr(o));return C.useMemo(()=>zr(c,JSON.parse(x),d,u==="path"),[c,x,d,u])}function U_(c,u){return dx(c,u)}function dx(c,u,o,d,x){Ne(Hn(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:m}=C.useContext(dl),{matches:y}=C.useContext(Ol),E=y[y.length-1],v=E?E.params:{},f=E?E.pathname:"/",R=E?E.pathnameBase:"/",A=E&&E.route;{let Y=A&&A.path||"";ox(f,!A||Y.endsWith("*")||Y.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${f}" (under <Route path="${Y}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${Y}"> to <Route path="${Y==="/"?"*":`${Y}/*`}">.`)}let w=bs(),k;if(u){let Y=typeof u=="string"?On(u):u;Ne(R==="/"||Y.pathname?.startsWith(R),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${R}" but pathname "${Y.pathname}" was given in the \`location\` prop.`),k=Y}else k=w;let F=k.pathname||"/",V=F;if(R!=="/"){let Y=R.replace(/^\//,"").split("/");V="/"+F.replace(/^\//,"").split("/").slice(Y.length).join("/")}let G=$u(c,{pathname:V});Nl(A||G!=null,`No routes matched location "${k.pathname}${k.search}${k.hash}" `),Nl(G==null||G[G.length-1].route.element!==void 0||G[G.length-1].route.Component!==void 0||G[G.length-1].route.lazy!==void 0,`Matched leaf route at location "${k.pathname}${k.search}${k.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let I=w_(G&&G.map(Y=>Object.assign({},Y,{params:Object.assign({},v,Y.params),pathname:Pl([R,m.encodeLocation?m.encodeLocation(Y.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:Y.pathname]),pathnameBase:Y.pathnameBase==="/"?R:Pl([R,m.encodeLocation?m.encodeLocation(Y.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:Y.pathnameBase])})),y,o,d,x);return u&&I?C.createElement(za.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...k},navigationType:"POP"}},I):I}function M_(){let c=G_(),u=f_(c)?`${c.status} ${c.statusText}`:c instanceof Error?c.message:JSON.stringify(c),o=c instanceof Error?c.stack:null,d="rgba(200,200,200, 0.5)",x={padding:"0.5rem",backgroundColor:d},m={padding:"2px 4px",backgroundColor:d},y=null;return console.error("Error handled by React Router default ErrorBoundary:",c),y=C.createElement(C.Fragment,null,C.createElement("p",null,"💿 Hey developer 👋"),C.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",C.createElement("code",{style:m},"ErrorBoundary")," or"," ",C.createElement("code",{style:m},"errorElement")," prop on your route.")),C.createElement(C.Fragment,null,C.createElement("h2",null,"Unexpected Application Error!"),C.createElement("h3",{style:{fontStyle:"italic"}},u),o?C.createElement("pre",{style:x},o):null,y)}var O_=C.createElement(M_,null),hx=class extends C.Component{constructor(c){super(c),this.state={location:c.location,revalidation:c.revalidation,error:c.error}}static getDerivedStateFromError(c){return{error:c}}static getDerivedStateFromProps(c,u){return u.location!==c.location||u.revalidation!=="idle"&&c.revalidation==="idle"?{error:c.error,location:c.location,revalidation:c.revalidation}:{error:c.error!==void 0?c.error:u.error,location:u.location,revalidation:c.revalidation||u.revalidation}}componentDidCatch(c,u){this.props.onError?this.props.onError(c,u):console.error("React Router caught the following error during render",c)}render(){let c=this.state.error;if(this.context&&typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){const o=E_(c.digest);o&&(c=o)}let u=c!==void 0?C.createElement(Ol.Provider,{value:this.props.routeContext},C.createElement(Br.Provider,{value:c,children:this.props.component})):this.props.children;return this.context?C.createElement(D_,{error:c},u):u}};hx.contextType=N_;var Cr=new WeakMap;function D_({children:c,error:u}){let{basename:o}=C.useContext(dl);if(typeof u=="object"&&u&&"digest"in u&&typeof u.digest=="string"){let d=R_(u.digest);if(d){let x=Cr.get(u);if(x)throw x;let m=nx(d.location,o);if(sx&&!Cr.get(u))if(m.isExternal||d.reloadDocument)window.location.href=m.absoluteURL||m.to;else{const y=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(m.to,{replace:d.replace}));throw Cr.set(u,y),y}return C.createElement("meta",{httpEquiv:"refresh",content:`0;url=${m.absoluteURL||m.to}`})}}return c}function H_({routeContext:c,match:u,children:o}){let d=C.useContext(Dn);return d&&d.static&&d.staticContext&&(u.route.errorElement||u.route.ErrorBoundary)&&(d.staticContext._deepestRenderedBoundaryId=u.route.id),C.createElement(Ol.Provider,{value:c},o)}function w_(c,u=[],o=null,d=null,x=null){if(c==null){if(!o)return null;if(o.errors)c=o.matches;else if(u.length===0&&!o.initialized&&o.matches.length>0)c=o.matches;else return null}let m=c,y=o?.errors;if(y!=null){let R=m.findIndex(A=>A.route.id&&y?.[A.route.id]!==void 0);Ne(R>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(y).join(",")}`),m=m.slice(0,Math.min(m.length,R+1))}let E=!1,v=-1;if(o)for(let R=0;R<m.length;R++){let A=m[R];if((A.route.HydrateFallback||A.route.hydrateFallbackElement)&&(v=R),A.route.id){let{loaderData:w,errors:k}=o,F=A.route.loader&&!w.hasOwnProperty(A.route.id)&&(!k||k[A.route.id]===void 0);if(A.route.lazy||F){E=!0,v>=0?m=m.slice(0,v+1):m=[m[0]];break}}}let f=o&&d?(R,A)=>{d(R,{location:o.location,params:o.matches?.[0]?.params??{},unstable_pattern:p_(o.matches),errorInfo:A})}:void 0;return m.reduceRight((R,A,w)=>{let k,F=!1,V=null,G=null;o&&(k=y&&A.route.id?y[A.route.id]:void 0,V=A.route.errorElement||O_,E&&(v<0&&w===0?(ox("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),F=!0,G=null):v===w&&(F=!0,G=A.route.hydrateFallbackElement||null)));let I=u.concat(m.slice(0,w+1)),Y=()=>{let K;return k?K=V:F?K=G:A.route.Component?K=C.createElement(A.route.Component,null):A.route.element?K=A.route.element:K=R,C.createElement(H_,{match:A,routeContext:{outlet:R,matches:I,isDataRoute:o!=null},children:K})};return o&&(A.route.ErrorBoundary||A.route.errorElement||w===0)?C.createElement(hx,{location:o.location,revalidation:o.revalidation,component:V,error:k,children:Y(),routeContext:{outlet:null,matches:I,isDataRoute:!0},onError:f}):Y()},null)}function kr(c){return`${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function z_(c){let u=C.useContext(Dn);return Ne(u,kr(c)),u}function B_(c){let u=C.useContext(ni);return Ne(u,kr(c)),u}function L_(c){let u=C.useContext(Ol);return Ne(u,kr(c)),u}function Gr(c){let u=L_(c),o=u.matches[u.matches.length-1];return Ne(o.route.id,`${c} can only be used on routes that contain a unique "id"`),o.route.id}function k_(){return Gr("useRouteId")}function G_(){let c=C.useContext(Br),u=B_("useRouteError"),o=Gr("useRouteError");return c!==void 0?c:u.errors?.[o]}function q_(){let{router:c}=z_("useNavigate"),u=Gr("useNavigate"),o=C.useRef(!1);return rx(()=>{o.current=!0}),C.useCallback(async(x,m={})=>{Nl(o.current,cx),o.current&&(typeof x=="number"?await c.navigate(x):await c.navigate(x,{fromRouteId:u,...m}))},[c,u])}var Fu={};function ox(c,u,o){!u&&!Fu[c]&&(Fu[c]=!0,Nl(!1,o))}C.memo(Y_);function Y_({routes:c,future:u,state:o,onError:d}){return dx(c,void 0,o,d,u)}function X_({to:c,replace:u,state:o,relative:d}){Ne(Hn(),"<Navigate> may be used only in the context of a <Router> component.");let{static:x}=C.useContext(dl);Nl(!x,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:m}=C.useContext(Ol),{pathname:y}=bs(),E=Lr(),v=zr(c,wr(m),y,d==="path"),f=JSON.stringify(v);return C.useEffect(()=>{E(JSON.parse(f),{replace:u,state:o,relative:d})},[E,f,d,u,o]),null}function yl(c){Ne(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function V_({basename:c="/",children:u=null,location:o,navigationType:d="POP",navigator:x,static:m=!1,unstable_useTransitions:y}){Ne(!Hn(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let E=c.replace(/^\/*/,"/"),v=C.useMemo(()=>({basename:E,navigator:x,static:m,unstable_useTransitions:y,future:{}}),[E,x,m,y]);typeof o=="string"&&(o=On(o));let{pathname:f="/",search:R="",hash:A="",state:w=null,key:k="default"}=o,F=C.useMemo(()=>{let V=Fl(f,E);return V==null?null:{location:{pathname:V,search:R,hash:A,state:w,key:k},navigationType:d}},[E,f,R,A,w,k,d]);return Nl(F!=null,`<Router basename="${E}"> is not able to match the URL "${f}${R}${A}" because it does not start with the basename, so the <Router> won't render anything.`),F==null?null:C.createElement(dl.Provider,{value:v},C.createElement(za.Provider,{children:u,value:F}))}function Q_({children:c,location:u}){return U_(Or(c),u)}function Or(c,u=[]){let o=[];return C.Children.forEach(c,(d,x)=>{if(!C.isValidElement(d))return;let m=[...u,x];if(d.type===C.Fragment){o.push.apply(o,Or(d.props.children,m));return}Ne(d.type===yl,`[${typeof d.type=="string"?d.type:d.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ne(!d.props.index||!d.props.children,"An index route cannot have child routes.");let y={id:d.props.id||m.join("-"),caseSensitive:d.props.caseSensitive,element:d.props.element,Component:d.props.Component,index:d.props.index,path:d.props.path,middleware:d.props.middleware,loader:d.props.loader,action:d.props.action,hydrateFallbackElement:d.props.hydrateFallbackElement,HydrateFallback:d.props.HydrateFallback,errorElement:d.props.errorElement,ErrorBoundary:d.props.ErrorBoundary,hasErrorBoundary:d.props.hasErrorBoundary===!0||d.props.ErrorBoundary!=null||d.props.errorElement!=null,shouldRevalidate:d.props.shouldRevalidate,handle:d.props.handle,lazy:d.props.lazy};d.props.children&&(y.children=Or(d.props.children,m)),o.push(y)}),o}var ei="get",li="application/x-www-form-urlencoded";function ai(c){return typeof HTMLElement<"u"&&c instanceof HTMLElement}function J_(c){return ai(c)&&c.tagName.toLowerCase()==="button"}function Z_(c){return ai(c)&&c.tagName.toLowerCase()==="form"}function K_(c){return ai(c)&&c.tagName.toLowerCase()==="input"}function P_(c){return!!(c.metaKey||c.altKey||c.ctrlKey||c.shiftKey)}function F_(c,u){return c.button===0&&(!u||u==="_self")&&!P_(c)}var It=null;function W_(){if(It===null)try{new FormData(document.createElement("form"),0),It=!1}catch{It=!0}return It}var $_=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Ar(c){return c!=null&&!$_.has(c)?(Nl(!1,`"${c}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${li}"`),null):c}function I_(c,u){let o,d,x,m,y;if(Z_(c)){let E=c.getAttribute("action");d=E?Fl(E,u):null,o=c.getAttribute("method")||ei,x=Ar(c.getAttribute("enctype"))||li,m=new FormData(c)}else if(J_(c)||K_(c)&&(c.type==="submit"||c.type==="image")){let E=c.form;if(E==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=c.getAttribute("formaction")||E.getAttribute("action");if(d=v?Fl(v,u):null,o=c.getAttribute("formmethod")||E.getAttribute("method")||ei,x=Ar(c.getAttribute("formenctype"))||Ar(E.getAttribute("enctype"))||li,m=new FormData(E,c),!W_()){let{name:f,type:R,value:A}=c;if(R==="image"){let w=f?`${f}.`:"";m.append(`${w}x`,"0"),m.append(`${w}y`,"0")}else f&&m.append(f,A)}}else{if(ai(c))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');o=ei,d=null,x=li,y=c}return m&&x==="text/plain"&&(y=m,m=void 0),{action:d,method:o.toLowerCase(),encType:x,formData:m,body:y}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function qr(c,u){if(c===!1||c===null||typeof c>"u")throw new Error(u)}function eg(c,u,o,d){let x=typeof c=="string"?new URL(c,typeof window>"u"?"server://singlefetch/":window.location.origin):c;return o?x.pathname.endsWith("/")?x.pathname=`${x.pathname}_.${d}`:x.pathname=`${x.pathname}.${d}`:x.pathname==="/"?x.pathname=`_root.${d}`:u&&Fl(x.pathname,u)==="/"?x.pathname=`${u.replace(/\/$/,"")}/_root.${d}`:x.pathname=`${x.pathname.replace(/\/$/,"")}.${d}`,x}async function lg(c,u){if(c.id in u)return u[c.id];try{let o=await import(c.module);return u[c.id]=o,o}catch(o){return console.error(`Error loading route module \`${c.module}\`, reloading page...`),console.error(o),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function sg(c){return c==null?!1:c.href==null?c.rel==="preload"&&typeof c.imageSrcSet=="string"&&typeof c.imageSizes=="string":typeof c.rel=="string"&&typeof c.href=="string"}async function ng(c,u,o){let d=await Promise.all(c.map(async x=>{let m=u.routes[x.route.id];if(m){let y=await lg(m,o);return y.links?y.links():[]}return[]}));return cg(d.flat(1).filter(sg).filter(x=>x.rel==="stylesheet"||x.rel==="preload").map(x=>x.rel==="stylesheet"?{...x,rel:"prefetch",as:"style"}:{...x,rel:"prefetch"}))}function Wu(c,u,o,d,x,m){let y=(v,f)=>o[f]?v.route.id!==o[f].route.id:!0,E=(v,f)=>o[f].pathname!==v.pathname||o[f].route.path?.endsWith("*")&&o[f].params["*"]!==v.params["*"];return m==="assets"?u.filter((v,f)=>y(v,f)||E(v,f)):m==="data"?u.filter((v,f)=>{let R=d.routes[v.route.id];if(!R||!R.hasLoader)return!1;if(y(v,f)||E(v,f))return!0;if(v.route.shouldRevalidate){let A=v.route.shouldRevalidate({currentUrl:new URL(x.pathname+x.search+x.hash,window.origin),currentParams:o[0]?.params||{},nextUrl:new URL(c,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof A=="boolean")return A}return!0}):[]}function ag(c,u,{includeHydrateFallback:o}={}){return tg(c.map(d=>{let x=u.routes[d.route.id];if(!x)return[];let m=[x.module];return x.clientActionModule&&(m=m.concat(x.clientActionModule)),x.clientLoaderModule&&(m=m.concat(x.clientLoaderModule)),o&&x.hydrateFallbackModule&&(m=m.concat(x.hydrateFallbackModule)),x.imports&&(m=m.concat(x.imports)),m}).flat(1))}function tg(c){return[...new Set(c)]}function ig(c){let u={},o=Object.keys(c).sort();for(let d of o)u[d]=c[d];return u}function cg(c,u){let o=new Set;return new Set(u),c.reduce((d,x)=>{let m=JSON.stringify(ig(x));return o.has(m)||(o.add(m),d.push({key:m,link:x})),d},[])}function ux(){let c=C.useContext(Dn);return qr(c,"You must render this element inside a <DataRouterContext.Provider> element"),c}function rg(){let c=C.useContext(ni);return qr(c,"You must render this element inside a <DataRouterStateContext.Provider> element"),c}var Yr=C.createContext(void 0);Yr.displayName="FrameworkContext";function xx(){let c=C.useContext(Yr);return qr(c,"You must render this element inside a <HydratedRouter> element"),c}function dg(c,u){let o=C.useContext(Yr),[d,x]=C.useState(!1),[m,y]=C.useState(!1),{onFocus:E,onBlur:v,onMouseEnter:f,onMouseLeave:R,onTouchStart:A}=u,w=C.useRef(null);C.useEffect(()=>{if(c==="render"&&y(!0),c==="viewport"){let V=I=>{I.forEach(Y=>{y(Y.isIntersecting)})},G=new IntersectionObserver(V,{threshold:.5});return w.current&&G.observe(w.current),()=>{G.disconnect()}}},[c]),C.useEffect(()=>{if(d){let V=setTimeout(()=>{y(!0)},100);return()=>{clearTimeout(V)}}},[d]);let k=()=>{x(!0)},F=()=>{x(!1),y(!1)};return o?c!=="intent"?[m,w,{}]:[m,w,{onFocus:Ha(E,k),onBlur:Ha(v,F),onMouseEnter:Ha(f,k),onMouseLeave:Ha(R,F),onTouchStart:Ha(A,k)}]:[!1,w,{}]}function Ha(c,u){return o=>{c&&c(o),o.defaultPrevented||u(o)}}function hg({page:c,...u}){let{router:o}=ux(),d=C.useMemo(()=>$u(o.routes,c,o.basename),[o.routes,c,o.basename]);return d?C.createElement(ug,{page:c,matches:d,...u}):null}function og(c){let{manifest:u,routeModules:o}=xx(),[d,x]=C.useState([]);return C.useEffect(()=>{let m=!1;return ng(c,u,o).then(y=>{m||x(y)}),()=>{m=!0}},[c,u,o]),d}function ug({page:c,matches:u,...o}){let d=bs(),{future:x,manifest:m,routeModules:y}=xx(),{basename:E}=ux(),{loaderData:v,matches:f}=rg(),R=C.useMemo(()=>Wu(c,u,f,m,d,"data"),[c,u,f,m,d]),A=C.useMemo(()=>Wu(c,u,f,m,d,"assets"),[c,u,f,m,d]),w=C.useMemo(()=>{if(c===d.pathname+d.search+d.hash)return[];let V=new Set,G=!1;if(u.forEach(Y=>{let K=m.routes[Y.route.id];!K||!K.hasLoader||(!R.some(fe=>fe.route.id===Y.route.id)&&Y.route.id in v&&y[Y.route.id]?.shouldRevalidate||K.hasClientLoader?G=!0:V.add(Y.route.id))}),V.size===0)return[];let I=eg(c,E,x.unstable_trailingSlashAwareDataRequests,"data");return G&&V.size>0&&I.searchParams.set("_routes",u.filter(Y=>V.has(Y.route.id)).map(Y=>Y.route.id).join(",")),[I.pathname+I.search]},[E,x.unstable_trailingSlashAwareDataRequests,v,d,m,R,u,c,y]),k=C.useMemo(()=>ag(A,m),[A,m]),F=og(A);return C.createElement(C.Fragment,null,w.map(V=>C.createElement("link",{key:V,rel:"prefetch",as:"fetch",href:V,...o})),k.map(V=>C.createElement("link",{key:V,rel:"modulepreload",href:V,...o})),F.map(({key:V,link:G})=>C.createElement("link",{key:V,nonce:o.nonce,...G})))}function xg(...c){return u=>{c.forEach(o=>{typeof o=="function"?o(u):o!=null&&(o.current=u)})}}var jg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{jg&&(window.__reactRouterVersion="7.12.0")}catch{}function mg({basename:c,children:u,unstable_useTransitions:o,window:d}){let x=C.useRef();x.current==null&&(x.current=Km({window:d,v5Compat:!0}));let m=x.current,[y,E]=C.useState({action:m.action,location:m.location}),v=C.useCallback(f=>{o===!1?E(f):C.startTransition(()=>E(f))},[o]);return C.useLayoutEffect(()=>m.listen(v),[m,v]),C.createElement(V_,{basename:c,children:u,location:y.location,navigationType:y.action,navigator:m,unstable_useTransitions:o})}var jx=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ti=C.forwardRef(function({onClick:u,discover:o="render",prefetch:d="none",relative:x,reloadDocument:m,replace:y,state:E,target:v,to:f,preventScrollReset:R,viewTransition:A,unstable_defaultShouldRevalidate:w,...k},F){let{basename:V,unstable_useTransitions:G}=C.useContext(dl),I=typeof f=="string"&&jx.test(f),Y=nx(f,V);f=Y.to;let K=C_(f,{relative:x}),[fe,W,Te]=dg(d,k),Re=fg(f,{replace:y,state:E,target:v,preventScrollReset:R,relative:x,viewTransition:A,unstable_defaultShouldRevalidate:w,unstable_useTransitions:G});function Ae(hl){u&&u(hl),hl.defaultPrevented||Re(hl)}let Le=C.createElement("a",{...k,...Te,href:Y.absoluteURL||K,onClick:Y.isExternal||m?u:Ae,ref:xg(F,W),target:v,"data-discover":!I&&o==="render"?"true":void 0});return fe&&!I?C.createElement(C.Fragment,null,Le,C.createElement(hg,{page:K})):Le});ti.displayName="Link";var Dr=C.forwardRef(function({"aria-current":u="page",caseSensitive:o=!1,className:d="",end:x=!1,style:m,to:y,viewTransition:E,children:v,...f},R){let A=Ba(y,{relative:f.relative}),w=bs(),k=C.useContext(ni),{navigator:F,basename:V}=C.useContext(dl),G=k!=null&&vg(A)&&E===!0,I=F.encodeLocation?F.encodeLocation(A).pathname:A.pathname,Y=w.pathname,K=k&&k.navigation&&k.navigation.location?k.navigation.location.pathname:null;o||(Y=Y.toLowerCase(),K=K?K.toLowerCase():null,I=I.toLowerCase()),K&&V&&(K=Fl(K,V)||K);const fe=I!=="/"&&I.endsWith("/")?I.length-1:I.length;let W=Y===I||!x&&Y.startsWith(I)&&Y.charAt(fe)==="/",Te=K!=null&&(K===I||!x&&K.startsWith(I)&&K.charAt(I.length)==="/"),Re={isActive:W,isPending:Te,isTransitioning:G},Ae=W?u:void 0,Le;typeof d=="function"?Le=d(Re):Le=[d,W?"active":null,Te?"pending":null,G?"transitioning":null].filter(Boolean).join(" ");let hl=typeof m=="function"?m(Re):m;return C.createElement(ti,{...f,"aria-current":Ae,className:Le,ref:R,style:hl,to:y,viewTransition:E},typeof v=="function"?v(Re):v)});Dr.displayName="NavLink";var _g=C.forwardRef(({discover:c="render",fetcherKey:u,navigate:o,reloadDocument:d,replace:x,state:m,method:y=ei,action:E,onSubmit:v,relative:f,preventScrollReset:R,viewTransition:A,unstable_defaultShouldRevalidate:w,...k},F)=>{let{unstable_useTransitions:V}=C.useContext(dl),G=Ng(),I=bg(E,{relative:f}),Y=y.toLowerCase()==="get"?"get":"post",K=typeof E=="string"&&jx.test(E),fe=W=>{if(v&&v(W),W.defaultPrevented)return;W.preventDefault();let Te=W.nativeEvent.submitter,Re=Te?.getAttribute("formmethod")||y,Ae=()=>G(Te||W.currentTarget,{fetcherKey:u,method:Re,navigate:o,replace:x,state:m,relative:f,preventScrollReset:R,viewTransition:A,unstable_defaultShouldRevalidate:w});V&&o!==!1?C.startTransition(()=>Ae()):Ae()};return C.createElement("form",{ref:F,method:Y,action:I,onSubmit:d?v:fe,...k,"data-discover":!K&&c==="render"?"true":void 0})});_g.displayName="Form";function gg(c){return`${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function mx(c){let u=C.useContext(Dn);return Ne(u,gg(c)),u}function fg(c,{target:u,replace:o,state:d,preventScrollReset:x,relative:m,viewTransition:y,unstable_defaultShouldRevalidate:E,unstable_useTransitions:v}={}){let f=Lr(),R=bs(),A=Ba(c,{relative:m});return C.useCallback(w=>{if(F_(w,u)){w.preventDefault();let k=o!==void 0?o:wa(R)===wa(A),F=()=>f(c,{replace:k,state:d,preventScrollReset:x,relative:m,viewTransition:y,unstable_defaultShouldRevalidate:E});v?C.startTransition(()=>F()):F()}},[R,f,A,o,d,u,c,x,m,y,E,v])}var pg=0,yg=()=>`__${String(++pg)}__`;function Ng(){let{router:c}=mx("useSubmit"),{basename:u}=C.useContext(dl),o=k_(),d=c.fetch,x=c.navigate;return C.useCallback(async(m,y={})=>{let{action:E,method:v,encType:f,formData:R,body:A}=I_(m,u);if(y.navigate===!1){let w=y.fetcherKey||yg();await d(w,o,y.action||E,{unstable_defaultShouldRevalidate:y.unstable_defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:R,body:A,formMethod:y.method||v,formEncType:y.encType||f,flushSync:y.flushSync})}else await x(y.action||E,{unstable_defaultShouldRevalidate:y.unstable_defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:R,body:A,formMethod:y.method||v,formEncType:y.encType||f,replace:y.replace,state:y.state,fromRouteId:o,flushSync:y.flushSync,viewTransition:y.viewTransition})},[d,x,u,o])}function bg(c,{relative:u}={}){let{basename:o}=C.useContext(dl),d=C.useContext(Ol);Ne(d,"useFormAction must be used inside a RouteContext");let[x]=d.matches.slice(-1),m={...Ba(c||".",{relative:u})},y=bs();if(c==null){m.search=y.search;let E=new URLSearchParams(m.search),v=E.getAll("index");if(v.some(R=>R==="")){E.delete("index"),v.filter(A=>A).forEach(A=>E.append("index",A));let R=E.toString();m.search=R?`?${R}`:""}}return(!c||c===".")&&x.route.index&&(m.search=m.search?m.search.replace(/^\?/,"?index&"):"?index"),o!=="/"&&(m.pathname=m.pathname==="/"?o:Pl([o,m.pathname])),wa(m)}function vg(c,{relative:u}={}){let o=C.useContext(tx);Ne(o!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:d}=mx("useViewTransitionState"),x=Ba(c,{relative:u});if(!o.isTransitioning)return!1;let m=Fl(o.currentLocation.pathname,d)||o.currentLocation.pathname,y=Fl(o.nextLocation.pathname,d)||o.nextLocation.pathname;return si(x.pathname,y)!=null||si(x.pathname,m)!=null}function Sg(){return e.jsxs("nav",{className:"header__nav",children:[e.jsx(Dr,{to:"/",className:({isActive:c})=>c?"header__link header__link--active":"header__link",children:"Home"}),e.jsx(Dr,{to:"/frontend",className:({isActive:c})=>c?"header__link header__link--active":"header__link",children:"road to frontend"})]})}function Tg(){return e.jsx("header",{className:"header",children:e.jsx("div",{className:"container",children:e.jsxs("div",{className:"header__wrapper",children:[e.jsx("h1",{className:"header__title",children:"Helper"}),e.jsx("hr",{className:"header__hr"}),e.jsx(Sg,{})]})})})}const Rg=()=>e.jsx("main",{className:"not-found",children:e.jsxs("div",{className:"not-found__card",children:[e.jsx("h1",{className:"not-found__title",children:"404"}),e.jsx("p",{className:"not-found__subtitle",children:"Страница не найдена"}),e.jsx("p",{className:"not-found__description",children:"Похоже, вы перешли по неверному адресу или страница была удалена."}),e.jsxs("ul",{className:"not-found__reasons",children:[e.jsx("li",{children:"— опечатка в адресе"}),e.jsx("li",{children:"— устаревшая ссылка"}),e.jsx("li",{children:"— страница ещё в разработке"})]}),e.jsx(ti,{to:"/",className:"not-found__button",children:"Вернуться на главную"})]})});function Ml({code:c}){const[u,o]=C.useState(!1),d=()=>{navigator.clipboard.writeText(c),o(!0),setTimeout(()=>o(!1),1500)};return e.jsxs("div",{className:"codeblock",children:[e.jsx("button",{className:"codeblock__copy",onClick:d,children:u?"Скопировано!":"Копировать"}),e.jsx("pre",{children:e.jsx("code",{children:c})})]})}function Eg(){return e.jsx("div",{className:"container",children:e.jsxs("section",{className:"createsection",children:[e.jsxs("div",{className:"createsection__column createsection__column--vite",children:[e.jsxs("div",{className:"createsection__subsection",children:[e.jsx("h2",{className:"createsection__title",children:"⚡ Vite + React"}),e.jsxs("ol",{className:"createsection__steps",children:[e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 1:"})," ","Создать папку проекта и перейти в неё"]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 2:"})," ","В терминале выполнить:",e.jsx(Ml,{code:"npm create vite@latest . -- --template react"})]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 3:"})," ","Установить зависимости:",e.jsx(Ml,{code:"npm install"})]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 4:"})," ","Удалить лишние файлы: src/assets/react.svg, очистить App.css , почистить App.jsx"]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 5:"})," ","В файле vite.config.js можно настроить алиасы и SCSS:",e.jsx(Ml,{code:`import { defineConfig } from 'vite';
  import react from '@vitejs/plugin-react';
  import path, { dirname } from 'path';
  import { fileURLToPath } from 'url';

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  export default defineConfig({
	plugins: [react()],
	resolve: {
	  alias: {
		'@': path.resolve(__dirname, './src'),
	  },
	},
	css: {
	  preprocessorOptions: {
		scss: {
		  additionalData: \`@use "@/styles/_variables.scss";\`,
		},
	  },
	},
  });`})]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 6:"})," ","Установить Sass:",e.jsx(Ml,{code:"npm install sass"})]})]})]}),e.jsx("div",{className:"createsection__divider"}),e.jsxs("div",{className:"createsection__subsection",children:[e.jsx("h2",{className:"createsection__title",children:"⚡ Vite + React + TS"}),e.jsx("ol",{className:"createsection__steps",children:e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 1:"})," ","В терминале выполнить:",e.jsx(Ml,{code:"npm create vite@latest . -- --template react-ts"})]})})]})]}),e.jsxs("div",{className:"createsection__column createsection__column--cra",children:[e.jsxs("div",{className:"createsection__subsection",children:[e.jsx("h2",{className:"createsection__title",children:"⚛ CRA (Create React App)"}),e.jsxs("ol",{className:"createsection__steps",children:[e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 1:"})," ","В терминале выполнить:",e.jsx(Ml,{code:"npx create-react-app my-app"})]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 2:"})," ","Перейти в папку проекта:",e.jsx(Ml,{code:"cd my-app"})]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 3:"})," ","Удалить лишние файлы: src/logo.svg, очистить App.css, App.js"]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 4:"})," ","Установить Sass:",e.jsx(Ml,{code:"npm install sass"})]}),e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 5:"})," ","Запустить проект:",e.jsx(Ml,{code:"npm start"})]})]})]}),e.jsx("div",{className:"createsection__divider"}),e.jsxs("div",{className:"createsection__subsection",children:[e.jsx("h2",{className:"createsection__title",children:"⚛ CRA + TS"}),e.jsx("ol",{className:"createsection__steps",children:e.jsxs("li",{children:[e.jsx("span",{className:"createsection__step-label",children:"Шаг 1:"})," ","В терминале выполнить:",e.jsx(Ml,{code:"npx create-react-app my-app --template typescript"})]})})]})]})]})})}function Cg({isOpen:c,onClose:u,width:o=500,className:d="",children:x}){return c?e.jsx("div",{className:"modal",onClick:u,children:e.jsx("div",{className:`modal__content ${d}`,style:{width:o},onClick:m=>m.stopPropagation(),children:x})}):null}const Ur=["todo","progress","done"],Ag={todo:"не выучено",progress:"в процессе",done:"выучено"};function Xs({title:c,stackItems:u,onProgressChange:o,className:d="",modalWidth:x="80%"}){const[m,y]=C.useState(!1),[E,v]=C.useState(u.map(A=>({...A,status:A.status||"todo"}))),f=A=>{v(w=>w.map(k=>k.title!==A?k:{...k,status:Ur[(Ur.indexOf(k.status)+1)%Ur.length]}))},R=()=>{const A=E.filter(w=>w.status==="done").length;return Math.round(A/E.length*100)};return C.useEffect(()=>{o&&o(R())},[E]),e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`box ${d}`,onClick:()=>y(!0),children:[e.jsx(ti,{className:"box__info",to:`/frontend/${c.toLowerCase()}`,onClick:A=>A.stopPropagation(),children:"info"}),c,e.jsx("div",{className:"box__progress",children:e.jsx("div",{className:"box__progress-bar",style:{width:`${R()}%`}})})]}),e.jsx(Cg,{isOpen:m,onClose:()=>y(!1),width:x,children:e.jsx("div",{className:"stack",children:E.map(A=>e.jsxs("div",{className:`box__mini box__mini--${A.status}`,children:[e.jsx("span",{className:"box__title",children:A.title}),e.jsx("button",{className:"box__status-btn",onClick:()=>f(A.title),children:Ag[A.status]})]},A.title))})})]})}function Ug(){const[c,u]=C.useState({}),o=(x,m)=>{u(y=>({...y,[x]:m}))},d=Object.values(c).length>0?Math.round(Object.values(c).reduce((x,m)=>x+m,0)/Object.values(c).length):0;return e.jsx("div",{className:"container",children:e.jsxs("section",{className:"frontend",children:[e.jsxs("div",{className:"overall-progress",children:[e.jsxs("span",{children:["Общий прогресс: ",d,"%"]}),e.jsx("div",{className:"overall-progress__bar",children:e.jsx("div",{className:"overall-progress__bar-fill",style:{width:`${d}%`}})})]}),e.jsx("div",{className:"box box__frontend",children:"Frontend"}),e.jsxs("div",{className:"frontend__wrapper",children:[e.jsx(Xs,{title:"React",className:"box__react",stackItems:[{title:"Hooks",status:"todo"},{title:"Controlled / uncontrolled components",status:"todo"},{title:"Lifting state up",status:"todo"},{title:"Props drilling vs Context",status:"todo"},{title:"Conditional rendering",status:"todo"},{title:"Lists & keys",status:"todo"},{title:"Error boundaries",status:"todo"}],onProgressChange:x=>o("React",x)}),e.jsx(Xs,{title:"TypeScript",className:"box__typescript",stackItems:[{title:"Типизация функций",status:"todo"},{title:"Interfaces vs Types",status:"todo"},{title:"Generics",status:"todo"},{title:"Utility types (Partial, Pick, Omit, Record)",status:"todo"},{title:"Narrowing",status:"todo"},{title:"unknown vs any",status:"todo"},{title:"Enum",status:"todo"},{title:"Типизация API-ответов",status:"todo"},{title:"Типизация React компонентов",status:"todo"}],onProgressChange:x=>o("TypeScript",x)}),e.jsx(Xs,{title:"JavaScript",className:"box__javascript",stackItems:[{title:"Типы данных",status:"done"},{title:"Scope(область видимости), hoisting",status:"done"},{title:"регулярные выражения",status:"done"},{title:"this",status:"done"},{title:"Closures",status:"done"},{title:"Prototypes",status:"done"},{title:"Event loop",status:"done"},{title:"Microtasks / Macrotasks",status:"done"},{title:"Garbage collection (на уровне понимания)",status:"done"},{title:"Promises",status:"done"},{title:"async/await",status:"done"},{title:"Promise.all / race / allSettled",status:"done"},{title:"Обработка ошибок",status:"done"},{title:"Array methods (map, filter, reduce)",status:"done"},{title:"Immutable подход",status:"done"},{title:"Deep / shallow copy",status:"done"},{title:"DOM API",status:"done"},{title:"Events (bubbling / capturing)",status:"done"},{title:"Fetch / AbortController",status:"done"},{title:"коды ошибок 4хх/5хх",status:"done"},{title:"Web Storage",status:"done"},{title:"IntersectionObserver / ResizeObserver",status:"done"}],onProgressChange:x=>o("JavaScript",x)}),e.jsx(Xs,{title:"Testing",className:"box__github",modalWidth:"40%",stackItems:[{title:"Jest",status:"done"},{title:"React Testing Library",status:"todo"},{title:"Playwright",status:"todo"}],onProgressChange:x=>o("Testing",x)}),e.jsx(Xs,{title:"Seo",className:"box__github",modalWidth:"40%",stackItems:[{title:"Основы SEO",status:"todo"},{title:"Ключевые слова",status:"todo"},{title:"Метатеги (title, description)",status:"todo"},{title:"URL структура",status:"todo"},{title:"Внутренняя перелинковка",status:"todo"},{title:"robots.txt / sitemap.xml",status:"todo"},{title:"Скорость загрузки страницы",status:"todo"},{title:"Мобильная адаптивность",status:"todo"},{title:"Аналитика (Google Search Console)",status:"todo"}],onProgressChange:x=>o("Seo",x)}),e.jsx(Xs,{title:"GitHub",className:"box__github",modalWidth:"60%",stackItems:[{title:"Git базовые команды",status:"todo"},{title:"Создание репозитория",status:"todo"},{title:"Клонирование репозитория",status:"todo"},{title:"Коммиты и история",status:"todo"},{title:"Ветки (branch)",status:"todo"},{title:"Merge / Pull Request",status:"todo"},{title:"Решение конфликтов",status:"todo"},{title:"GitHub Issues",status:"todo"},{title:"GitHub Actions (CI/CD)",status:"todo"},{title:"GitHub Pages / деплой",status:"todo"}],onProgressChange:x=>o("GitHub",x)}),e.jsx(Xs,{title:"Next",className:"box__next",modalWidth:"60%",stackItems:[{title:"Git базовые команды",status:"todo"}],onProgressChange:x=>o("Next",x)})]})]})})}const Vs=()=>{const c=Lr();return e.jsx("button",{className:"back-button",onClick:()=>c(-1),children:"← Назад"})};function Qs(){const[c,u]=C.useState(!1);C.useEffect(()=>{const d=()=>{u(window.scrollY>300)};return window.addEventListener("scroll",d),()=>window.removeEventListener("scroll",d)},[]);const o=()=>{window.scrollTo({top:0,behavior:"smooth"})};return e.jsx("button",{className:`scroll-top ${c?"scroll-top--visible":""}`,onClick:o,"aria-label":"Наверх",children:"↑"})}function Mg({scrollToId:c}){const u=[{id:"matchers",label:"Matchers"},{id:"mock",label:"Mock / Spy"},{id:"lifecycle",label:"Lifecycle"},{id:"async",label:"Async / Errors"},{id:"react",label:"React / DOM"}];return e.jsxs("section",{className:"lang__section",children:[e.jsx("h2",{className:"lang__header",id:"jest",children:"JEST — Полная шпаргалка"}),e.jsx("nav",{className:"lang__mini-nav",children:u.map((o,d)=>e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:x=>c(x,o.id),children:o.label},o.id),d<u.length-1&&" | "]}))}),e.jsx("h3",{className:"lang__subheader",id:"matchers",children:"Базовые Matchers"}),e.jsx("h4",{className:"lang__h4",children:"Примитивы"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Matcher"}),e.jsx("th",{children:"Когда использовать"}),e.jsx("th",{children:"Что делает"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"toBe(value)"}),e.jsx("td",{children:"Для примитивов (number, string, boolean)"}),e.jsx("td",{children:"Строгое сравнение (===)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeTruthy()"}),e.jsx("td",{children:"Когда нужно проверить, что значение истинно"}),e.jsx("td",{children:"Проверяет true-like значение"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeFalsy()"}),e.jsx("td",{children:"Когда нужно проверить, что значение ложно"}),e.jsx("td",{children:"Проверяет false-like значение"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeNull()"}),e.jsx("td",{children:"Проверка на null"}),e.jsx("td",{children:"Сравнение с null"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeUndefined()"}),e.jsx("td",{children:"Проверка на undefined"}),e.jsx("td",{children:"Сравнение с undefined"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Массивы и строки"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Matcher"}),e.jsx("th",{children:"Когда использовать"}),e.jsx("th",{children:"Что делает"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"toContain(item)"}),e.jsx("td",{children:"Проверка, что массив содержит элемент"}),e.jsx("td",{children:"Возвращает true, если элемент найден в массиве"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toMatch(regexp)"}),e.jsx("td",{children:"Проверка строки с регулярным выражением"}),e.jsx("td",{children:"Сравнивает строку с регуляркой"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Числа"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Matcher"}),e.jsx("th",{children:"Когда использовать"}),e.jsx("th",{children:"Что делает"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"toBeCloseTo(number, numDigits?)"}),e.jsx("td",{children:"Для чисел с плавающей точкой"}),e.jsx("td",{children:"Сравнение с округлением, избегает ошибок 0.1 + 0.2"})]})})]}),e.jsx("h4",{className:"lang__h4",children:"Объекты"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Matcher"}),e.jsx("th",{children:"Когда использовать"}),e.jsx("th",{children:"Что делает"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"toEqual(obj)"}),e.jsx("td",{children:"Для объектов и массивов"}),e.jsx("td",{children:"Глубокое сравнение структуры и значений"})]})})]}),e.jsx("h3",{className:"lang__subheader",id:"mock",children:"Mock / Spy"}),e.jsx("pre",{className:"lang__body",children:`// Mock функции
const mockFn = jest.fn();
mockFn(1);
mockFn(2);
expect(mockFn).toHaveBeenCalledTimes(2);
expect(mockFn).toHaveBeenCalledWith(1);

// Mock с возвращаемым значением
mockFn.mockReturnValue(10);
expect(mockFn()).toBe(10);

// Mock один раз
mockFn.mockReturnValueOnce(1).mockReturnValueOnce(2);
expect(mockFn()).toBe(1);
expect(mockFn()).toBe(2);

// Spy
const user = { login: () => "ok" };
const spy = jest.spyOn(user, "login");
user.login();
expect(spy).toHaveBeenCalled();
spy.mockReturnValue("mocked");`}),e.jsx("h3",{className:"lang__subheader",id:"lifecycle",children:"Lifecycle"}),e.jsx("pre",{className:"lang__body",children:`beforeEach(() => { /* перед каждым тестом */ });
afterEach(() => { jest.clearAllMocks(); /* очищаем моки */ });
beforeAll(() => { /* один раз перед всеми тестами */ });
afterAll(() => { /* один раз после всех тестов */ });`}),e.jsx("h3",{className:"lang__subheader",id:"async",children:"Async / Errors"}),e.jsx("pre",{className:"lang__body",children:`// Проверка reject
await expect(Promise.reject("error")).rejects.toBe("error");

// Через try/catch
try {
  await fetchData();
} catch (e) {
  expect(e).toBe("Network error");
}`}),e.jsx("h3",{className:"lang__subheader",id:"react",children:"React / DOM"}),e.jsx("pre",{className:"lang__body",children:`import { render, screen } from "@testing-library/react";
import Button from "./Button";

test("renders button text", () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText("Click me")).toBeInTheDocument();
});`})]})}function Og({scrollToId:c}){const u=[{id:"installation",label:"Установка"},{id:"render-screen",label:"render / screen"},{id:"get-query-find",label:"getBy / queryBy / findBy"},{id:"priority",label:"Приоритет поиска"},{id:"user-actions",label:"Действия пользователя"},{id:"async",label:"Async / waitFor"},{id:"matchers",label:"Matchers / jest-dom"},{id:"mocking",label:"Mock / API"}];return e.jsxs("section",{className:"lang__section",children:[e.jsx("h2",{className:"lang__header",id:"rtl",children:"React Testing Library — Полная шпаргалка"}),e.jsx("nav",{className:"lang__mini-nav",children:u.map((o,d)=>e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:x=>c(x,o.id),children:o.label},o.id),d<u.length-1&&" | "]}))}),e.jsx("h3",{className:"lang__subheader",id:"installation",children:"Установка"}),e.jsx("pre",{className:"lang__body",children:`
  npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
		`}),e.jsx("h3",{className:"lang__subheader",id:"render-screen",children:"render и screen"}),e.jsx("pre",{className:"lang__body",children:`
  import { render, screen } from "@testing-library/react";

  const Hello = () => <h1>Hello world</h1>;

  test("renders hello text", () => {
	render(<Hello />);
	expect(screen.getByText("Hello world")).toBeInTheDocument();
  });
		`}),e.jsx("div",{className:"lang__text",children:"❗ Полезно:"}),e.jsxs("div",{className:"lang__text",children:[e.jsx("code",{children:"screen.debug()"})," — покажет текущий DOM,"," "]}),e.jsxs("div",{className:"lang__text",children:[e.jsx("code",{children:"screen.logTestingPlaygroundURL()"})," — даст ссылку для быстрого поиска селекторов"]}),e.jsx("h3",{className:"lang__subheader",id:"get-query-find",children:"getBy / queryBy / findBy"}),e.jsx("div",{className:"lang__table",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Когда использовать"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:"getBy"}),e.jsx("td",{children:"Элемент обязан быть в DOM"})]}),e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:"queryBy"}),e.jsx("td",{children:"Элемент может отсутствовать"})]}),e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:"findBy"}),e.jsx("td",{children:"Асинхронный поиск"})]})]})]})}),e.jsx("pre",{className:"lang__body",children:`
  screen.getByText("Submit");   // ❌ упадёт, если нет
  screen.queryByText("Submit"); // ✅ вернёт null
  await screen.findByText("Submit"); // ⏳ ждёт появления
		`}),e.jsx("div",{className:"lang__text",children:"✔️ queryBy — когда проверяем, что элемента НЕТ"}),e.jsx("h3",{className:"lang__subheader",id:"priority",children:"Приоритет поиска элементов (🔥 на собесе)"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"getByRole"}),e.jsx("li",{className:"lang__li",children:"getByLabelText"}),e.jsx("li",{className:"lang__li",children:"getByPlaceholderText"}),e.jsx("li",{className:"lang__li",children:"getByText"}),e.jsx("li",{className:"lang__li",children:"getByTestId ❌ (только в крайнем случае)"})]}),e.jsx("h4",{className:"lang__h4",children:"Пример getByRole"}),e.jsx("pre",{className:"lang__body",children:`
  <button>Save</button>
  screen.getByRole("button", { name: "Save" });
		`}),e.jsx("h3",{className:"lang__subheader",id:"user-actions",children:"Пользовательские действия"}),e.jsx("h4",{className:"lang__h4",children:"fireEvent"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Синтетический"}),e.jsx("li",{className:"lang__li",children:"Устаревший подход"})]}),e.jsx("h4",{className:"lang__h4",children:"userEvent"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Имитирует реального пользователя"}),e.jsx("li",{className:"lang__li",children:"Асинхронный"})]}),e.jsx("pre",{className:"lang__body",children:`
  import userEvent from "@testing-library/user-event";

  const user = userEvent.setup();
  await user.click(button);
  await user.type(input, "hello");
		`}),e.jsx("h3",{className:"lang__subheader",id:"async",children:"Async / waitFor"}),e.jsx("pre",{className:"lang__body",children:`
  await screen.findByText("Loaded"); // ждём появления
  await waitFor(() => expect(screen.queryByText("Loading")).not.toBeInTheDocument()); // ждём исчезновения
  await waitFor(() => expect(button).toBeEnabled()); // ждём состояния
		`}),e.jsx("h3",{className:"lang__subheader",id:"matchers",children:"Matchers / jest-dom"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Matcher"}),e.jsx("th",{children:"Что проверяет"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"toBeInTheDocument()"}),e.jsx("td",{children:"Элемент присутствует в DOM"}),e.jsx("td",{children:e.jsx("code",{children:"expect(el).toBeInTheDocument()"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeVisible()"}),e.jsx("td",{children:"Элемент видим пользователю"}),e.jsx("td",{children:e.jsx("code",{children:"expect(el).toBeVisible()"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeDisabled()"}),e.jsx("td",{children:"Элемент задизейблен"}),e.jsx("td",{children:e.jsx("code",{children:"expect(button).toBeDisabled()"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeEnabled()"}),e.jsx("td",{children:"Элемент активен"}),e.jsx("td",{children:e.jsx("code",{children:"expect(button).toBeEnabled()"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveValue(value)"}),e.jsx("td",{children:"Значение input / textarea"}),e.jsx("td",{children:e.jsx("code",{children:'expect(input).toHaveValue("text")'})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeChecked()"}),e.jsx("td",{children:"Checkbox / radio отмечен"}),e.jsx("td",{children:e.jsx("code",{children:"expect(checkbox).toBeChecked()"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveTextContent(text)"}),e.jsx("td",{children:"Элемент содержит текст"}),e.jsx("td",{children:e.jsx("code",{children:'expect(div).toHaveTextContent("Hello")'})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveClass(className)"}),e.jsx("td",{children:"У элемента есть CSS-класс"}),e.jsx("td",{children:e.jsx("code",{children:'expect(div).toHaveClass("active")'})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveAttribute(attr, value?)"}),e.jsx("td",{children:"Проверка HTML-атрибута"}),e.jsx("td",{children:e.jsx("code",{children:'expect(input).toHaveAttribute("type", "email")'})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toBeEmptyDOMElement()"}),e.jsx("td",{children:"Элемент пустой"}),e.jsx("td",{children:e.jsx("code",{children:"expect(div).toBeEmptyDOMElement()"})})]})]})]}),e.jsx("h3",{className:"lang__subheader",id:"mocking",children:"Mock / API"}),e.jsx("pre",{className:"lang__body",children:`
  // Мок fetch
  global.fetch = jest.fn(() =>
	Promise.resolve({ json: () => Promise.resolve({ data: 123 }) })
  );
  expect(fetch).toHaveBeenCalledWith("/api/data");

  // MSW для мокинга API
  import { rest } from "msw";
  import { setupServer } from "msw/node";

  const server = setupServer(
	rest.get("/api/data", (req, res, ctx) => {
	  return res(ctx.json({ data: 123 }));
	})
  );

  beforeAll(() => server.listen());
  afterAll(() => server.close());
  afterEach(() => server.resetHandlers());
		`}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Matcher"}),e.jsx("th",{children:"Что проверяет"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveBeenCalled()"}),e.jsx("td",{children:"Функция была вызвана хотя бы один раз"}),e.jsx("td",{children:e.jsx("code",{children:"expect(mockFn).toHaveBeenCalled()"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveBeenCalledTimes(n)"}),e.jsx("td",{children:"Сколько раз вызвали функцию"}),e.jsx("td",{children:e.jsx("code",{children:"expect(mockFn).toHaveBeenCalledTimes(2)"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveBeenCalledWith(...args)"}),e.jsx("td",{children:"Функция была вызвана с аргументами"}),e.jsx("td",{children:e.jsx("code",{children:'expect(mockFn).toHaveBeenCalledWith(1, "test")'})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveBeenLastCalledWith(...args)"}),e.jsx("td",{children:"Аргументы последнего вызова"}),e.jsx("td",{children:e.jsx("code",{children:"expect(mockFn).toHaveBeenLastCalledWith(2)"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveBeenNthCalledWith(n, ...args)"}),e.jsx("td",{children:"Аргументы n-го вызова"}),e.jsx("td",{children:e.jsx("code",{children:"expect(mockFn).toHaveBeenNthCalledWith(1, 10)"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveReturned()"}),e.jsx("td",{children:"Функция что-то вернула"}),e.jsx("td",{children:e.jsx("code",{children:"expect(mockFn).toHaveReturned()"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveReturnedWith(value)"}),e.jsx("td",{children:"Функция вернула конкретное значение"}),e.jsx("td",{children:e.jsx("code",{children:"expect(mockFn).toHaveReturnedWith(42)"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toHaveLastReturnedWith(value)"}),e.jsx("td",{children:"Последнее возвращаемое значение"}),e.jsx("td",{children:e.jsx("code",{children:'expect(mockFn).toHaveLastReturnedWith("ok")'})})]})]})]}),e.jsx("h3",{className:"lang__subheader",children:"Пример комплексного теста"}),e.jsx("pre",{className:"lang__body",children:`
  import { render, screen, waitFor } from "@testing-library/react";
  import userEvent from "@testing-library/user-event";
  import MyForm from "./MyForm";

  test("submit form with async validation", async () => {
	render(<MyForm />);
	const user = userEvent.setup();

	await user.type(screen.getByLabelText(/name/i), "Alex");
	await user.click(screen.getByRole("button", { name: /submit/i }));

	await waitFor(() =>
	  expect(screen.getByText(/success/i)).toBeInTheDocument()
	);
  });
		`})]})}function Dg(){const[c,u]=C.useState("jest"),o={jest:Mg,rtl:Og},d=(m,y)=>{m.preventDefault();const E=document.getElementById(y);E&&E.scrollIntoView({behavior:"smooth"})},x=o[c];return e.jsxs("div",{className:"container lang",children:[e.jsx(Vs,{}),e.jsx("div",{className:"lang__switch",children:Object.entries(o).map(([m])=>e.jsx("div",{className:`lang__switch-item ${c===m?"lang__active":""}`,onClick:()=>u(m),children:m==="jest"?"Jest":m==="rtl"?"React Testing Library":m},m))}),e.jsx(x,{scrollToId:d}),e.jsx(Qs,{})]})}function Hg(){const c=(o,d)=>{o.preventDefault();const x=document.getElementById(d);x&&x.scrollIntoView({behavior:"smooth"})},u=[{id:"types",label:"Types"},{id:"variables",label:"Variables"},{id:"coercion",label:"Type Coercion"},{id:"equality",label:"Equality"},{id:"conditions",label:"Conditions"},{id:"loops",label:"Loops"},{id:"functions",label:"Functions"},{id:"scope",label:"Scope"},{id:"this",label:"this"},{id:"objects",label:"Objects"},{id:"arrays",label:"Arrays"},{id:"methods",label:"Methods"},{id:"map-set",label:"Map / Set"},{id:"weakmap-weakset",label:"WeakMap / WeakSet"},{id:"math",label:"Math"},{id:"json",label:"JSON"},{id:"deep-copy",label:"Deep Copy"},{id:"promises",label:"Promises"},{id:"prototype",label:"Prototype"},{id:"event-loop",label:"Event Loop"},{id:"memory-leaks",label:"Memory Leaks"},{id:"http-codes",label:"HTTP Codes"},{id:"web-storage",label:"Web Storage"}];return e.jsx("nav",{className:"lang__mini-nav",children:u.map((o,d)=>e.jsxs("div",{children:[e.jsx("button",{onClick:x=>c(x,o.id),children:o.label}),d<u.length-1&&" | "]},o.id))})}function wg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"types",children:"Типы данных"}),e.jsx("h4",{className:"lang__h4",children:"Примитивы"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тип"}),e.jsx("th",{children:"Пример"}),e.jsx("th",{children:"Особенности"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"string"}),e.jsx("td",{children:'"hello"'}),e.jsx("td",{children:"Иммутабельный"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"number"}),e.jsx("td",{children:"42, NaN"}),e.jsx("td",{children:"NaN !== NaN"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"boolean"}),e.jsx("td",{children:"true / false"}),e.jsx("td",{children:"Логический тип"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"null"}),e.jsx("td",{children:"null"}),e.jsx("td",{children:"Явное отсутствие значения"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"undefined"}),e.jsx("td",{children:"undefined"}),e.jsx("td",{children:"Значение не задано"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"symbol"}),e.jsx("td",{children:"Symbol()"}),e.jsx("td",{children:"Уникальный идентификатор"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"bigint"}),e.jsx("td",{children:"123n"}),e.jsx("td",{children:"Большие числа"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Ссылочные типы (Object)"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тип"}),e.jsx("th",{children:"Пример"}),e.jsx("th",{children:"typeof"}),e.jsx("th",{children:"Особенности"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"object"}),e.jsx("td",{children:"{}"}),e.jsx("td",{children:'"object"'}),e.jsx("td",{children:"Пары ключ-значение"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"array"}),e.jsx("td",{children:"[]"}),e.jsx("td",{children:'"object"'}),e.jsx("td",{children:"Упорядоченная коллекция"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"function"}),e.jsx("td",{children:"() => "}),e.jsx("td",{children:'"function"'}),e.jsx("td",{children:"Вызываемый объект"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"date"}),e.jsx("td",{children:"new Date()"}),e.jsx("td",{children:'"object"'}),e.jsx("td",{children:"Работа с датой"})]})]})]}),e.jsx("pre",{className:"lang__body",children:`typeof [] // "object"
Array.isArray([]) // true

typeof null // "object" (исторический баг JS)`})]})}function zg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"variables",children:"Переменные"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Ключевое слово"}),e.jsx("th",{children:"Можно переопределять"}),e.jsx("th",{children:"Scope"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"var"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"Function"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"let"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"Block"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"const"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"Block"})]})]})]}),e.jsx("pre",{className:"lang__body",children:`const user = {};
user.name = "Alex"; // OK
user = {}; // Error`})]})}function Bg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"coercion",children:"Приведение типов"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Выражение"}),e.jsx("th",{children:"Результат"}),e.jsx("th",{children:"Причина"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:'"5" + 1'}),e.jsx("td",{children:'"51"'}),e.jsx("td",{children:"Конкатенация"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:'"5" - 1'}),e.jsx("td",{children:"4"}),e.jsx("td",{children:"Приведение к number"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"true + 1"}),e.jsx("td",{children:"2"}),e.jsx("td",{children:"true → 1"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"null + 1"}),e.jsx("td",{children:"1"}),e.jsx("td",{children:"null → 0"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"undefined + 1"}),e.jsx("td",{children:"NaN"}),e.jsx("td",{children:"undefined"})]})]})]})]})}function Lg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"equality",children:"== vs ==="}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Оператор"}),e.jsx("th",{children:"Что сравнивает"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"=="}),e.jsx("td",{children:"Значение с приведением типов"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"==="}),e.jsx("td",{children:"Значение и тип"})]})]})]}),e.jsx("pre",{className:"lang__body",children:`0 == false  // true
0 === false // false`})]})}function kg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"conditions",children:"Условия в JavaScript"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Условные конструкции"})," позволяют выполнять код в зависимости от логического выражения (",e.jsx("code",{children:"true / false"}),")."]}),e.jsx("h4",{className:"lang__h4",children:"if / else"}),e.jsx("pre",{className:"lang__body",children:`const age = 18;

if (age >= 18) {
    console.log("Доступ разрешён");
} else {
    console.log("Доступ запрещён");
}`}),e.jsx("div",{className:"lang__body",children:"Используется, когда условий немного и логика понятна."}),e.jsx("h4",{className:"lang__h4",children:"else if"}),e.jsx("pre",{className:"lang__body",children:`const score = 75;

if (score >= 90) {
    console.log("A");
} else if (score >= 70) {
    console.log("B");
} else {
    console.log("C");
}`}),e.jsx("h4",{className:"lang__h4",children:"Тернарный оператор"}),e.jsx("pre",{className:"lang__body",children:`const isAuth = true;

const message = isAuth
    ? "Пользователь авторизован"
    : "Гость";`}),e.jsxs("div",{className:"lang__body",children:["Короткая форма ",e.jsx("strong",{children:"if / else"}),".",e.jsx("br",{}),"⚠️ Используй только для ",e.jsx("strong",{children:"простых условий"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"Логические операторы"}),e.jsx("pre",{className:"lang__body",children:`true && false; // false
true || false; // true
!true;         // false`}),e.jsx("div",{className:"lang__body",children:e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"&&"})," — И"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"||"})," — ИЛИ"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"!"})," — НЕ"]})]})}),e.jsx("h4",{className:"lang__h4",children:"Short-circuit (короткое вычисление)"}),e.jsx("pre",{className:"lang__body",children:`const isAdmin = true;

isAdmin && console.log("Админ");

const name = user.name || "Аноним";`}),e.jsxs("div",{className:"lang__body",children:["Часто используется в React:",e.jsx("br",{}),e.jsx("code",{children:"condition && <Component />"})]}),e.jsx("h4",{className:"lang__h4",children:"switch / case"}),e.jsx("pre",{className:"lang__body",children:`const role = "admin";

switch (role) {
    case "admin":
        console.log("Полный доступ");
        break;
    case "user":
        console.log("Ограниченный доступ");
        break;
    default:
        console.log("Гость");
}`}),e.jsxs("div",{className:"lang__body",children:["Используется, когда:",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"много вариантов одного значения"}),e.jsx("li",{className:"lang__li",children:"нужно улучшить читаемость"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Guard clauses (ранний выход)"}),e.jsx("pre",{className:"lang__body",children:`function checkAccess(user) {
    if (!user) return;
    if (!user.isAdmin) return;

    console.log("Доступ разрешён");
}`}),e.jsxs("div",{className:"lang__body",children:["Предпочтительный стиль в профессиональном коде:",e.jsx("br",{}),"уменьшает вложенность ",e.jsx("strong",{children:"if"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"Что и когда использовать"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Ситуация"}),e.jsx("th",{children:"Решение"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"1–2 простых условия"}),e.jsx("td",{children:"if / else"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Простое присваивание"}),e.jsx("td",{children:"Тернарный оператор"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Много вариантов значения"}),e.jsx("td",{children:"switch"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Проверки в начале функции"}),e.jsx("td",{children:"Guard clauses"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Nullish coalescing (??)"}),e.jsx("pre",{className:"lang__body",children:`const username = null;

const name1 = username || "Гость";   // "Гость"
const name2 = username ?? "Гость";   // "Гость"

const count = 0;
const value = count || 10; // 10 ❌
const safe = count ?? 10;  // 0 ✅`}),e.jsxs("div",{className:"lang__body",children:["Оператор ",e.jsx("strong",{children:"??"})," использует значение справа",e.jsx("strong",{children:"только если слева null или undefined"}),".",e.jsx("br",{}),"🔥 Очень важен при работе с API и формами."]}),e.jsx("h4",{className:"lang__h4",children:"Optional chaining (?.)"}),e.jsx("pre",{className:"lang__body",children:`const user = {};

console.log(user.profile?.email); // undefined
console.log(user.orders?.[0]?.price);
console.log(user.getName?.());`}),e.jsxs("div",{className:"lang__body",children:["Безопасно обращается к вложенным свойствам.",e.jsx("br",{}),"❌ Без ",e.jsx("strong",{children:"?."})," был бы runtime error."]}),e.jsx("h4",{className:"lang__h4",children:"Логическое присваивание"}),e.jsx("pre",{className:"lang__body",children:`let a = null;
let b = 0;
let c = false;

a ??= 10; // 10
b ||= 5;  // 5
c &&= true; // false`}),e.jsxs("div",{className:"lang__body",children:["Короткая форма:",e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"||="})," если слева falsy"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"&&="})," если слева truthy"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"??="})," если слева null/undefined"]})]})]}),e.jsx("h4",{className:"lang__h4",children:"|| vs ??"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Значение"}),e.jsx("th",{children:"||"}),e.jsx("th",{children:"??"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"0"}),e.jsx("td",{children:"❌ заменит"}),e.jsx("td",{children:"✅ оставит"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:'""'}),e.jsx("td",{children:"❌ заменит"}),e.jsx("td",{children:"✅ оставит"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"false"}),e.jsx("td",{children:"❌ заменит"}),e.jsx("td",{children:"✅ оставит"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"null / undefined"}),e.jsx("td",{children:"✅ заменит"}),e.jsx("td",{children:"✅ заменит"})]})]})]})]})}function Gg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"loops",children:"Циклы в JavaScript"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Циклы"})," позволяют выполнять один и тот же код несколько раз. Используются для перебора массивов, объектов, строк, числовых диапазонов и т.д."]}),e.jsx("h4",{className:"lang__h4",children:"for"}),e.jsx("pre",{className:"lang__body",children:`for (let i = 0; i < 5; i++) {
    console.log(i);
}`}),e.jsxs("div",{className:"lang__body",children:["Классический цикл.",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Когда нужен контроль над индексом"}),e.jsx("li",{className:"lang__li",children:"Когда нужен break / continue"}),e.jsx("li",{className:"lang__li",children:"Когда важно количество итераций"})]})]}),e.jsx("h4",{className:"lang__h4",children:"while"}),e.jsx("pre",{className:"lang__body",children:`let i = 0;

while (i < 3) {
    console.log(i);
    i++;
}`}),e.jsx("div",{className:"lang__body",children:"Выполняется, пока условие истинно. Используется, когда количество итераций заранее неизвестно."}),e.jsx("h4",{className:"lang__h4",children:"do...while"}),e.jsx("pre",{className:"lang__body",children:`let i = 0;

do {
    console.log(i);
    i++;
} while (i < 3);`}),e.jsxs("div",{className:"lang__body",children:["Отличие от ",e.jsx("strong",{children:"while"}),": тело цикла выполнится"," ",e.jsx("strong",{children:"минимум один раз"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"for...of"}),e.jsx("pre",{className:"lang__body",children:`const arr = [1, 2, 3];

for (const value of arr) {
    console.log(value);
}`}),e.jsxs("div",{className:"lang__body",children:["Перебирает ",e.jsx("strong",{children:"значения"}),". Работает с массивами, строками, Map, Set.",e.jsx("br",{}),"🔹 Лучший выбор для массивов, если индекс не нужен."]}),e.jsx("h4",{className:"lang__h4",children:"for...in"}),e.jsx("pre",{className:"lang__body",children:`const obj = { a: 1, b: 2 };

for (const key in obj) {
    console.log(key, obj[key]);
}`}),e.jsxs("div",{className:"lang__body",children:["Перебирает ",e.jsx("strong",{children:"ключи объекта"}),".",e.jsx("br",{}),"⚠️ Не рекомендуется для массивов."]}),e.jsx("h4",{className:"lang__h4",children:"Методы массивов (альтернатива циклам)"}),e.jsx("pre",{className:"lang__body",children:`const numbers = [1, 2, 3, 4];

numbers.forEach(n => console.log(n));

const doubled = numbers.map(n => n * 2);

const even = numbers.filter(n => n % 2 === 0);

const sum = numbers.reduce((acc, n) => acc + n, 0);`}),e.jsxs("div",{className:"lang__body",children:["В современном JS чаще используют"," ",e.jsx("strong",{children:"методы массивов"})," вместо обычных циклов:",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"forEach — перебор"}),e.jsx("li",{className:"lang__li",children:"map — преобразование"}),e.jsx("li",{className:"lang__li",children:"filter — фильтрация"}),e.jsx("li",{className:"lang__li",children:"reduce — агрегация"})]})]}),e.jsx("h4",{className:"lang__h4",children:"break и continue"}),e.jsx("pre",{className:"lang__body",children:`for (let i = 0; i < 5; i++) {
    if (i === 2) continue;
    if (i === 4) break;
    console.log(i);
}`}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"continue"})," — пропустить итерацию",e.jsx("br",{}),e.jsx("strong",{children:"break"})," — выйти из цикла"]}),e.jsx("h4",{className:"lang__h4",children:"Когда что использовать"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Ситуация"}),e.jsx("th",{children:"Лучший вариант"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Массив, нужен индекс"}),e.jsx("td",{children:"for"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Массив, только значения"}),e.jsx("td",{children:"for...of / map"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Объект"}),e.jsx("td",{children:"for...in / Object.keys"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Неизвестное число итераций"}),e.jsx("td",{children:"while"})]})]})]})]})}function qg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"functions",children:"Функции"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тип"}),e.jsx("th",{children:"Пример"}),e.jsx("th",{children:"Особенности"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Declaration"}),e.jsx("td",{children:"function a() "}),e.jsx("td",{children:"Hoisting"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Expression"}),e.jsx("td",{children:"const a = function()"}),e.jsx("td",{children:"Нет hoisting"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Arrow"}),e.jsx("td",{children:"() => "}),e.jsx("td",{children:"Нет this"})]})]})]})]})}function Yg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"scope",children:"Scope & Hoisting"}),e.jsx("pre",{className:"lang__body",children:`console.log(a); // undefined
var a = 5;`})]})}function Xg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"this",children:"Ключевое слово this"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Контекст"}),e.jsx("th",{children:"Значение this"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Метод объекта"}),e.jsx("td",{children:"Сам объект"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Arrow function"}),e.jsx("td",{children:"Внешний scope"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Class"}),e.jsx("td",{children:"Экземпляр"})]})]})]})]})}function Vg(){return e.jsxs(e.Fragment,{children:[e.jsx("h2",{className:"lang__header",id:"methods",children:"Методы"}),e.jsx("h3",{className:"lang__subheader",children:"String — методы"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Меняет строку"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"toUpperCase()"}),e.jsx("td",{children:"Переводит в верхний регистр"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"'hi'.toUpperCase() → 'HI'"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toLowerCase()"}),e.jsx("td",{children:"Переводит в нижний регистр"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"'Hi'.toLowerCase() → 'hi'"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"includes(str)"}),e.jsx("td",{children:"Проверяет вхождение"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"'hello'.includes('he') → true"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"slice(start, end)"}),e.jsx("td",{children:"Возвращает часть строки"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"'hello'.slice(0, 2) → 'he'"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"replace(a, b)"}),e.jsx("td",{children:"Заменяет подстроку"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"'hi'.replace('i','ey') → 'hey'"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"trim()"}),e.jsx("td",{children:"Удаляет пробелы"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"' hi '.trim() → 'hi'"})]})]})]}),e.jsx("h3",{className:"lang__subheader",children:"Number — методы"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Меняет число"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"toFixed(n)"}),e.jsx("td",{children:"Округляет до n знаков"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"(1.234).toFixed(2) → '1.23'"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Number.isNaN()"}),e.jsx("td",{children:"Проверка на NaN"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"Number.isNaN(NaN) → true"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Number.isInteger()"}),e.jsx("td",{children:"Проверка на целое"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"Number.isInteger(5) → true"})]})]})]}),e.jsx("h3",{className:"lang__subheader",children:"Array — методы"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что реально делает"}),e.jsx("th",{children:"Меняет массив"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"map()"}),e.jsxs("td",{children:["Проходит по каждому элементу массива, применяет функцию и возвращает"," ",e.jsx("b",{children:"новый массив той же длины"})]}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"[1,2].map(x => x * 2) → [2,4]"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"filter()"}),e.jsxs("td",{children:["Возвращает ",e.jsx("b",{children:"новый массив"})," только с теми элементами, для которых функция вернула true"]}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"[1,2,3].filter(x => x > 1) → [2,3]"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"reduce()"}),e.jsx("td",{children:"Последовательно объединяет элементы массива в одно значение (число, объект, строку и т.д.)"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"[1,2,3].reduce((a,b)=>a+b,0) → 6"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"forEach()"}),e.jsx("td",{children:"Просто перебирает массив для побочных эффектов (логирование, мутации, вызовы)"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"[1,2].forEach(x => console.log(x))"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"find()"}),e.jsxs("td",{children:["Возвращает ",e.jsx("b",{children:"первый элемент"}),", подходящий под условие, или undefined"]}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"[1,2,3].find(x => x > 1) → 2"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"some()"}),e.jsxs("td",{children:["Проверяет, существует ли ",e.jsx("b",{children:"хотя бы один"})," ","элемент, удовлетворяющий условию"]}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"[1,2].some(x => x > 1) → true"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"every()"}),e.jsxs("td",{children:["Проверяет, что ",e.jsx("b",{children:"все элементы"})," массива соответствуют условию"]}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"[1,2].every(x => x > 0) → true"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"push()"}),e.jsx("td",{children:"Добавляет элемент в конец массива и возвращает новую длину"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"arr.push(4)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"pop()"}),e.jsx("td",{children:"Удаляет последний элемент массива и возвращает его"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"arr.pop() → 3"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"splice()"}),e.jsx("td",{children:"Удаляет, заменяет или добавляет элементы по индексу (универсальный, но опасный метод)"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"arr.splice(1, 1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"slice()"}),e.jsx("td",{children:"Возвращает копию части массива, не затрагивая исходный"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"arr.slice(0, 2)"})]})]})]}),e.jsx("h3",{className:"lang__subheader",children:"Object — методы"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что реально делает"}),e.jsx("th",{children:"Меняет объект"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Object.keys()"}),e.jsx("td",{children:"Возвращает массив всех собственных ключей объекта (без значений)"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"Object.keys({a:1,b:2}) → ['a','b']"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Object.values()"}),e.jsx("td",{children:"Возвращает массив всех собственных значений объекта"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"Object.values({a:1,b:2}) → [1,2]"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Object.entries()"}),e.jsx("td",{children:"Возвращает массив пар [ключ, значение], удобно для перебора"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"Object.entries({a:1}) → [['a',1]]"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Object.assign()"}),e.jsx("td",{children:"Копирует свойства из одного или нескольких объектов в целевой объект (поверхностно)"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"Object.assign({}, a, b)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"spread ..."}),e.jsx("td",{children:"Создаёт поверхностную копию объекта или объединяет объекты"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"{ ...user, age: 20 }"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"hasOwnProperty()"}),e.jsx("td",{children:"Проверяет, является ли свойство собственным, а не унаследованным"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"obj.hasOwnProperty('a') → true"})]})]})]}),e.jsx("h3",{className:"lang__subheader",children:"Date — методы"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Меняет дату"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"getFullYear()"}),e.jsx("td",{children:"Год"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"new Date().getFullYear()"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"getMonth()"}),e.jsx("td",{children:"Месяц (0–11)"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"new Date().getMonth()"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"toISOString()"}),e.jsx("td",{children:"ISO-строка"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"new Date().toISOString()"})]})]})]}),e.jsx("h3",{className:"lang__subheader",id:"math",children:"Math"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Math.round()"}),e.jsx("td",{children:"Округляет до ближайшего целого"}),e.jsx("td",{children:"Math.round(1.6) → 2"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Math.floor()"}),e.jsx("td",{children:"Округляет вниз"}),e.jsx("td",{children:"Math.floor(1.9) → 1"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Math.ceil()"}),e.jsx("td",{children:"Округляет вверх"}),e.jsx("td",{children:"Math.ceil(1.1) → 2"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Math.random()"}),e.jsx("td",{children:"Случайное число от 0 до 1"}),e.jsx("td",{children:"Math.random()"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Math.max()"}),e.jsx("td",{children:"Максимум из чисел"}),e.jsx("td",{children:"Math.max(1,5,3) → 5"})]})]})]})]})}function Qg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"map-set",children:"Map / Set"}),e.jsxs("p",{className:"lang__text",children:[e.jsx("b",{children:"Map"})," — это коллекция пар ",e.jsx("i",{children:"ключ → значение"}),", похожая на объект, но с важным отличием:"," ",e.jsx("b",{children:"ключом может быть любой тип данных"}),"."]}),e.jsx("pre",{className:"lang__body",children:`const map = new Map();
const obj = {};

map.set(obj, "value");
map.set(1, "number key");
map.set(true, "boolean key");`}),e.jsxs("p",{className:"lang__text",children:[e.jsx("b",{children:"Ключи:"})," любые типы (object, array, function, primitive)",e.jsx("br",{}),e.jsx("b",{children:"Значения:"})," любые типы"]}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Меняет Map"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"set(key, value)"}),e.jsx("td",{children:"Добавляет или обновляет значение"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"map.set({}, 1)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"get(key)"}),e.jsx("td",{children:"Получает значение по ключу"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"map.get(obj)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"has(key)"}),e.jsx("td",{children:"Проверяет наличие ключа"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"map.has(obj)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"delete(key)"}),e.jsx("td",{children:"Удаляет элемент"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"map.delete(obj)"})]})]})]}),e.jsx("hr",{}),e.jsxs("p",{className:"lang__text",children:[e.jsx("b",{children:"Set"})," — коллекция ",e.jsx("b",{children:"уникальных значений"}),". Дубликаты автоматически игнорируются."]}),e.jsx("pre",{className:"lang__body",children:`const set = new Set([1, 1, 2, 3]);
console.log(set); // {1, 2, 3}`}),e.jsxs("p",{className:"lang__text",children:[e.jsx("b",{children:"Значения:"})," любые типы",e.jsx("br",{}),e.jsx("b",{children:"Ключей нет"})]}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Меняет Set"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"add(value)"}),e.jsx("td",{children:"Добавляет значение, если его нет"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"set.add(5)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"has(value)"}),e.jsx("td",{children:"Проверяет наличие"}),e.jsx("td",{children:"Нет"}),e.jsx("td",{children:"set.has(2)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"delete(value)"}),e.jsx("td",{children:"Удаляет значение"}),e.jsx("td",{children:"Да"}),e.jsx("td",{children:"set.delete(1)"})]})]})]})]})}function Jg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"weakmap-weakset",children:"WeakMap / WeakSet"}),e.jsxs("p",{className:"lang__text",children:[e.jsx("b",{children:"WeakMap"})," — это Map, где ключами могут быть"," ",e.jsx("b",{children:"только объекты"}),", и если объект больше нигде не используется, он автоматически удаляется сборщиком мусора."]}),e.jsx("pre",{className:"lang__body",children:`let user = { name: "Alex" };
const wm = new WeakMap();

wm.set(user, "private data");
user = null;`}),e.jsxs("p",{className:"lang__text",children:[e.jsx("b",{children:"Ключи:"})," только объекты",e.jsx("br",{}),e.jsx("b",{children:"Значения:"})," любые типы",e.jsx("br",{}),"❗ Нельзя перебрать, нет size"]}),e.jsx("hr",{}),e.jsxs("p",{className:"lang__text",children:[e.jsx("b",{children:"WeakSet"})," — Set, который хранит ",e.jsx("b",{children:"только объекты"}),"и не мешает сборке мусора."]}),e.jsx("pre",{className:"lang__body",children:`let obj = {};
const ws = new WeakSet();

ws.add(obj);
obj = null;`}),e.jsx("p",{className:"lang__text",children:'Используется для отслеживания объектов (например: "объект уже был обработан")'})]})}function Zg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"json",children:"JSON"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"JSON.stringify()"}),e.jsx("td",{children:"Преобразует объект в JSON-строку (теряет функции и undefined)"}),e.jsx("td",{children:"JSON.stringify({a:1})"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"JSON.parse()"}),e.jsx("td",{children:"Преобразует JSON-строку в объект"}),e.jsx("td",{children:`JSON.parse('{"a":1}')`})]})]})]})]})}function Kg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"promises",children:"Promises / async-await"}),e.jsxs("p",{className:"lang__text",children:["Promise — объект, представляющий результат асинхронной операции. Может находиться в трёх состояниях: ",e.jsx("b",{children:"pending"}),","," ",e.jsx("b",{children:"fulfilled"}),", ",e.jsx("b",{children:"rejected"}),"."]}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод / Конструктор"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"new Promise(executor)"}),e.jsx("td",{children:"Создаёт промис. Executor получает resolve и reject"}),e.jsx("td",{children:"new Promise((resolve, reject) => resolve(42))"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"then(onFulfilled)"}),e.jsx("td",{children:"Обрабатывает успешное выполнение"}),e.jsx("td",{children:"Promise.resolve(1).then(res => console.log(res))"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"catch(onRejected)"}),e.jsx("td",{children:"Обрабатывает ошибку"}),e.jsx("td",{children:'Promise.reject("err").catch(console.error)'})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"finally(callback)"}),e.jsx("td",{children:"Выполняется всегда, после then/catch"}),e.jsx("td",{children:'Promise.resolve(1).finally(() => console.log("done"))'})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Promise.all"}),e.jsx("td",{children:"Ждёт выполнения всех промисов, если хотя бы один отклонён — отклоняет"}),e.jsx("td",{children:"Promise.all([Promise.resolve(1), Promise.resolve(2)])"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Promise.race"}),e.jsx("td",{children:"Возвращает первый выполненный промис (успех или ошибка)"}),e.jsx("td",{children:'Promise.race([Promise.resolve(1), Promise.reject("err")])'})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Promise.any"}),e.jsx("td",{children:"Возвращает первый успешный промис, игнорирует ошибки"}),e.jsx("td",{children:'Promise.any([Promise.reject("err"), Promise.resolve(2)])'})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Promise.allSettled"}),e.jsx("td",{children:"Ждёт завершения всех промисов и возвращает их статусы"}),e.jsx("td",{children:'Promise.allSettled([Promise.resolve(1), Promise.reject("err")])'})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Цепочки промисов"}),e.jsx("p",{className:"lang__text",children:"Можно создавать цепочки из нескольких .then() и обрабатывать ошибки через .catch(). .finally() выполняется всегда."}),e.jsx("pre",{className:"lang__body",children:`Promise.resolve(10)
    .then(val => {
        console.log(val); // 10
        return val * 2;
    })
    .then(val => {
        console.log(val); // 20
        throw new Error("Oops");
    })
    .catch(err => {
        console.error(err.message); // "Oops"
    })
    .finally(() => {
        console.log("Finished"); // всегда выполняется
    });`}),e.jsx("h4",{className:"lang__h4",children:"Пример с Promise.resolve и Promise.reject"}),e.jsx("pre",{className:"lang__body",children:`Promise.resolve("Success")
    .then(res => console.log("Resolved:", res));

Promise.reject("Fail")
    .catch(err => console.log("Rejected:", err));`}),e.jsx("h4",{className:"lang__h4",children:"Async / await"}),e.jsx("p",{className:"lang__text",children:"Синтаксический сахар над промисами. Позволяет писать асинхронный код как синхронный."}),e.jsx("pre",{className:"lang__body",children:`async function fetchData() {
    try {
        const data = await Promise.resolve([1, 2, 3]);
        console.log("Data:", data);
    } catch (err) {
        console.error(err);
    } finally {
        console.log("Done");
    }
}

fetchData();`}),e.jsx("h4",{className:"lang__h4",children:"Пояснения к async/await"}),e.jsxs("ul",{className:"lang__list",children:[e.jsx("li",{children:"await ожидает выполнения промиса"}),e.jsx("li",{children:"try/catch заменяет .then/.catch"}),e.jsx("li",{children:"finally работает как обычный finally у промисов"}),e.jsx("li",{children:"Если await получает не-промис — сразу возвращает значение"})]}),e.jsx("h3",{className:"lang__subheader",id:"prototype",children:"Prototype / __proto__"}),e.jsxs("p",{className:"lang__text",children:["В JavaScript объекты наследуют свойства друг от друга через"," ",e.jsx("b",{children:"прототипную цепочку"}),"."]}),e.jsxs("ul",{className:"lang__list",children:[e.jsxs("li",{children:[e.jsx("b",{children:"[[Prototype]]"})," — скрытая ссылка на другой объект"]}),e.jsxs("li",{children:[e.jsx("b",{children:"__proto__"})," — доступ к [[Prototype]]"]}),e.jsxs("li",{children:[e.jsx("b",{children:"prototype"})," — свойство функций-конструкторов"]})]}),e.jsx("pre",{className:"lang__body",children:`function User(name) {
    this.name = name;
}

User.prototype.sayHi = function () {
    return this.name;
};

const user = new User("Alex");`}),e.jsxs("p",{className:"lang__text",children:["Когда вызывается ",e.jsx("code",{children:"user.sayHi()"}),", JS:",e.jsx("br",{}),"1️⃣ ищет метод в объекте",e.jsx("br",{}),"2️⃣ не находит — идёт в prototype",e.jsx("br",{}),"3️⃣ поднимается по цепочке до Object.prototype"]}),e.jsx("pre",{className:"lang__body",children:`function User(name) {
  this.name = name;
}

User.prototype.sayHi = function() {
  return this.name;
};

const u = new User("Alex");
u.sayHi(); // "Alex"`})]})}function Pg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"event-loop",children:"Event Loop — подробно"}),e.jsx("p",{className:"lang__text",children:"Event Loop — механизм JavaScript, который управляет выполнением синхронного и асинхронного кода в однопоточном языке."}),e.jsx("h4",{className:"lang__h4",children:"Call Stack"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Что входит"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Синхронный код"}),e.jsx("td",{children:"console.log, условия, циклы, вычисления"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Вызовы функций"}),e.jsx("td",{children:"fn(), Math.max(), пользовательские функции"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Создание Promise"}),e.jsx("td",{children:"new Promise (executor выполняется сразу)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"async await"}),e.jsx("td",{children:"до await"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Microtask Queue"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Что входит"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Promise.then / catch / finally"}),e.jsx("td",{children:"Обработчики завершения промисов"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"queueMicrotask"}),e.jsx("td",{children:"Прямая постановка микротаски"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"async await"}),e.jsx("td",{children:"после await"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"MutationObserver"}),e.jsx("td",{children:"Реакция на изменения DOM"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Macrotask Queue"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Что входит"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"setTimeout / setInterval"}),e.jsx("td",{children:"Таймеры"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"DOM события"}),e.jsx("td",{children:"click, scroll, input"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Network callbacks"}),e.jsx("td",{children:"fetch, XMLHttpRequest"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Порядок выполнения"}),e.jsxs("p",{className:"lang__text",children:["1. Выполняется весь Call Stack",e.jsx("br",{}),"2. Выполняются все Microtasks",e.jsx("br",{}),"3. Выполняется одна Macrotask",e.jsx("br",{}),"4. Цикл повторяется"]}),e.jsx("pre",{className:"lang__body",children:`console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve()
    .then(() => {
        console.log("C");
        return Promise.resolve("D");
    })
    .then(console.log);

console.log("E");`}),e.jsx("pre",{className:"lang__body",children:`// Результат:
// A
// E
// C
// D
// B`}),e.jsx("p",{className:"lang__text",children:"Сначала выполняется синхронный код, затем все микротаски, и только после этого макротаски."})]})}function Fg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"memory-leaks",children:"Memory Leaks — утечки памяти"}),e.jsx("p",{className:"lang__text",children:"Утечка памяти — это ситуация, когда объекты больше не используются, но остаются в памяти из-за сохранённых ссылок."}),e.jsx("h4",{className:"lang__h4",children:"Сборка мусора"}),e.jsx("p",{className:"lang__text",children:"В JavaScript очисткой памяти занимается Garbage Collector, встроенный в движок (V8, SpiderMonkey)."}),e.jsx("p",{className:"lang__text",children:"Основной алгоритм — Mark and Sweep:"}),e.jsxs("ul",{className:"lang__list",children:[e.jsx("li",{children:"Помечаются все достижимые объекты"}),e.jsx("li",{children:"Недостижимые объекты удаляются"})]}),e.jsx("p",{className:"lang__text",children:"Если объект достижим из глобального контекста — он не будет удалён."}),e.jsx("h4",{className:"lang__h4",children:"Основные причины утечек"}),e.jsx("pre",{className:"lang__body",children:`// 1. Глобальные переменные
data = new Array(1000000);`}),e.jsx("pre",{className:"lang__body",children:`// 2. Забытые таймеры
setInterval(() => {
    console.log("tick");
}, 1000);`}),e.jsx("pre",{className:"lang__body",children:`// 3. Замыкания
function createHandler() {
    const largeData = new Array(1000000);
    return () => console.log(largeData.length);
}`}),e.jsx("pre",{className:"lang__body",children:`// 4. DOM + JS ссылки
const element = document.getElementById("btn");
element.onclick = () => {
    console.log(element);
};`}),e.jsx("h4",{className:"lang__h4",children:"Как избегать утечек"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Проблема"}),e.jsx("th",{children:"Решение"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Кэш объектов"}),e.jsx("td",{children:"WeakMap / WeakSet"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Таймеры"}),e.jsx("td",{children:"clearTimeout / clearInterval"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Слушатели событий"}),e.jsx("td",{children:"removeEventListener"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Лишние ссылки"}),e.jsx("td",{children:"Присваивать null"})]})]})]}),e.jsx("p",{className:"lang__text",children:"Garbage Collector не знает, нужен ли объект логически — он ориентируется только на наличие ссылок."})]})}function Wg(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"http-codes",children:"HTTP Status Codes — подробная таблица"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Код"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsx("tr",{children:e.jsx("td",{colSpan:2,children:e.jsx("b",{children:"1xx — Informational (информационные)"})})}),e.jsxs("tr",{children:[e.jsx("td",{children:"100"}),e.jsx("td",{children:"Continue — клиент может продолжать запрос"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"101"}),e.jsx("td",{children:"Switching Protocols — сервер переключает протокол"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"102"}),e.jsx("td",{children:"Processing — сервер принял запрос и продолжает обработку (WebDAV)"})]}),e.jsx("tr",{children:e.jsx("td",{colSpan:2,children:e.jsx("b",{children:"2xx — Success (успешные запросы)"})})}),e.jsxs("tr",{children:[e.jsx("td",{children:"200"}),e.jsx("td",{children:"OK — запрос успешно выполнен"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"201"}),e.jsx("td",{children:"Created — ресурс успешно создан"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"202"}),e.jsx("td",{children:"Accepted — запрос принят, но не обработан"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"204"}),e.jsx("td",{children:"No Content — успешный запрос, тело ответа отсутствует"})]}),e.jsx("tr",{children:e.jsx("td",{colSpan:2,children:e.jsx("b",{children:"3xx — Redirection (перенаправления)"})})}),e.jsxs("tr",{children:[e.jsx("td",{children:"301"}),e.jsx("td",{children:"Moved Permanently — ресурс перемещён навсегда"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"302"}),e.jsx("td",{children:"Found — ресурс временно доступен по другому URL"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"304"}),e.jsx("td",{children:"Not Modified — ресурс не изменился, использовать кэш"})]}),e.jsx("tr",{children:e.jsx("td",{colSpan:2,children:e.jsx("b",{children:"4xx — Client Error (ошибки клиента)"})})}),e.jsxs("tr",{children:[e.jsx("td",{children:"400"}),e.jsx("td",{children:"Bad Request — неверный запрос"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"401"}),e.jsx("td",{children:"Unauthorized — требуется аутентификация"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"403"}),e.jsx("td",{children:"Forbidden — доступ запрещён"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"404"}),e.jsx("td",{children:"Not Found — ресурс не найден"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"409"}),e.jsx("td",{children:"Conflict — конфликт запроса с текущим состоянием ресурса"})]}),e.jsx("tr",{children:e.jsx("td",{colSpan:2,children:e.jsx("b",{children:"5xx — Server Error (ошибки сервера)"})})}),e.jsxs("tr",{children:[e.jsx("td",{children:"500"}),e.jsx("td",{children:"Internal Server Error — внутренняя ошибка сервера"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"501"}),e.jsx("td",{children:"Not Implemented — сервер не поддерживает функциональность"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"502"}),e.jsx("td",{children:"Bad Gateway — сервер получил некорректный ответ от другого сервера"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"503"}),e.jsx("td",{children:"Service Unavailable — сервис временно недоступен"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"504"}),e.jsx("td",{children:"Gateway Timeout — таймаут при запросе к другому серверу"})]})]})]})]})}function $g(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"web-storage",children:"Web Storage — localStorage / sessionStorage / другие хранилища"}),e.jsx("p",{className:"lang__text",children:"В браузере есть несколько способов хранить данные на клиенте:"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Хранилище"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Особенности"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"localStorage"}),e.jsx("td",{children:"Хранение ключ-значение, сохраняется между сессиями"}),e.jsx("td",{children:"Данные доступны во всех вкладках одного домена, размер ~5-10 МБ"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"sessionStorage"}),e.jsx("td",{children:"Хранение ключ-значение, удаляется после закрытия вкладки"}),e.jsx("td",{children:"Доступ только в текущей вкладке, размер ~5 МБ"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Cookies"}),e.jsx("td",{children:"Хранение небольших данных, отправляются на сервер с каждым запросом"}),e.jsx("td",{children:"Макс. размер ~4 КБ, поддержка expires и secure флагов"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"IndexedDB"}),e.jsx("td",{children:"База данных на клиенте, позволяет хранить структурированные объекты"}),e.jsx("td",{children:"Подходит для больших объёмов и сложных данных, асинхронный доступ"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Основные методы localStorage / sessionStorage"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод / свойство"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"setItem(key, value)"}),e.jsx("td",{children:"Сохраняет значение по ключу"}),e.jsx("td",{children:'localStorage.setItem("token", "123")'})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"getItem(key)"}),e.jsx("td",{children:"Возвращает значение по ключу"}),e.jsx("td",{children:'localStorage.getItem("token")'})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"removeItem(key)"}),e.jsx("td",{children:"Удаляет значение по ключу"}),e.jsx("td",{children:'localStorage.removeItem("token")'})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"clear()"}),e.jsx("td",{children:"Очищает все хранилище"}),e.jsx("td",{children:"localStorage.clear()"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"key(index)"}),e.jsx("td",{children:"Возвращает ключ по индексу"}),e.jsx("td",{children:"localStorage.key(0)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"length"}),e.jsx("td",{children:"Количество элементов в хранилище"}),e.jsx("td",{children:"localStorage.length"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Примеры использования"}),e.jsx("pre",{className:"lang__body",children:`// localStorage
localStorage.setItem("user", JSON.stringify({ name: "Alex" }));
const user = JSON.parse(localStorage.getItem("user"));
console.log(user.name); // "Alex"
localStorage.removeItem("user");
localStorage.clear();

// sessionStorage
sessionStorage.setItem("sessionId", "abc123");
console.log(sessionStorage.getItem("sessionId"));
sessionStorage.clear();

// Cookies
document.cookie = "token=12345; path=/; max-age=3600; secure";
console.log(document.cookie);

// IndexedDB
const request = indexedDB.open("MyDB", 1);
request.onsuccess = event => console.log("DB opened", event.target.result);
request.onupgradeneeded = event => {
    const db = event.target.result;
    db.createObjectStore("users", { keyPath: "id" });
};`}),e.jsx("p",{className:"lang__text",children:"💡 Вывод: localStorage и sessionStorage — для простых ключ-значение задач, Cookies — для передачи данных на сервер, IndexedDB — для больших структурированных данных на клиенте."})]})}function Ig(){return e.jsxs("div",{className:"container lang",children:[e.jsx(Vs,{}),e.jsxs("section",{className:"lang__section",children:[e.jsx("h2",{className:"lang__header",id:"js",children:"JavaScript — Полная шпаргалка"}),e.jsx(Hg,{}),e.jsx(wg,{}),e.jsx(zg,{}),e.jsx(Bg,{}),e.jsx(Lg,{}),e.jsx(kg,{}),e.jsx(Gg,{}),e.jsx(qg,{}),e.jsx(Yg,{}),e.jsx(Xg,{}),e.jsx(Vg,{}),e.jsx(Qg,{}),e.jsx(Jg,{}),e.jsx(Zg,{}),e.jsx(Kg,{}),e.jsx(Pg,{}),e.jsx(Fg,{}),e.jsx(Wg,{}),e.jsx($g,{})]}),e.jsx(Qs,{})]})}function ef(){const c=(o,d)=>{o.preventDefault();const x=document.getElementById(d);x&&x.scrollIntoView({behavior:"smooth"})},u=[{id:"intro",label:"Основы"},{id:"jsx",label:"JSX"},{id:"components",label:"Components"},{id:"props",label:"Props"},{id:"state",label:"State"},{id:"events",label:"Events"},{id:"conditional",label:"Conditional Render"},{id:"lists",label:"Lists & Keys"},{id:"hooks",label:"Hooks"},{id:"useState",label:"useState"},{id:"useEffect",label:"useEffect"},{id:"useRef",label:"useRef"},{id:"useMemoCallback",label:"useMemo / useCallback"},{id:"context",label:"Context"},{id:"customHooks",label:"Custom Hooks"},{id:"forms",label:"Forms"},{id:"controlled-uncontrolled",label:"Controlled / Uncontrolled"},{id:"lifting-state",label:"Lifting State"},{id:"composition",label:"Composition"},{id:"memo",label:"Memo"},{id:"error-boundary",label:"Error Boundary"},{id:"strict-mode",label:"Strict Mode"},{id:"react-patterns",label:"Patterns"},{id:"common-mistakes",label:"Mistakes"}];return e.jsx("nav",{className:"lang__mini-nav",children:u.map((o,d)=>e.jsxs("div",{children:[e.jsx("button",{onClick:x=>c(x,o.id),children:o.label}),d<u.length-1&&" | "]},o.id))})}function lf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"intro",children:"Основы React"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"React"})," — это JavaScript-библиотека для создания пользовательских интерфейсов, основанная на"," ",e.jsx("strong",{children:"компонентном подходе"}),". Интерфейс описывается как функция от состояния."]}),e.jsx("h4",{className:"lang__h4",children:"Ключевые идеи"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Компоненты — независимые и переиспользуемые части UI"}),e.jsx("li",{className:"lang__li",children:"Декларативный подход (что показать, а не как)"}),e.jsx("li",{className:"lang__li",children:"Однонаправленный поток данных"}),e.jsx("li",{className:"lang__li",children:"UI = f(state)"})]}),e.jsx("h4",{className:"lang__h4",children:"SPA (Single Page Application)"}),e.jsxs("div",{className:"lang__body",children:["React чаще всего используется для создания ",e.jsx("strong",{children:"SPA"})," ","— приложений, где загрузка страницы происходит один раз, а дальнейшая навигация выполняется без перезагрузки браузера."]}),e.jsx("h4",{className:"lang__h4",children:"Virtual DOM"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Virtual DOM"})," — это легковесная копия реального DOM, которая хранится в памяти.",e.jsx("br",{}),e.jsx("br",{}),"При изменении состояния React:",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"создаёт новое Virtual DOM-дерево"}),e.jsx("li",{className:"lang__li",children:"сравнивает его с предыдущим (diffing)"}),e.jsx("li",{className:"lang__li",children:"обновляет только изменённые части реального DOM"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Почему React быстрый"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Минимальные обновления DOM"}),e.jsx("li",{className:"lang__li",children:"Эффективный алгоритм сравнения"}),e.jsx("li",{className:"lang__li",children:"Пакетирование обновлений (batching)"})]}),e.jsx("h4",{className:"lang__h4",children:"React ≠ Framework"}),e.jsxs("div",{className:"lang__body",children:["React — это ",e.jsx("strong",{children:"библиотека"}),", а не фреймворк.",e.jsx("br",{}),"Он отвечает только за UI.",e.jsx("br",{}),e.jsx("br",{}),"Для полноценного приложения обычно используют:",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"React Router — маршрутизация"}),e.jsx("li",{className:"lang__li",children:"Redux / Zustand — состояние"}),e.jsx("li",{className:"lang__li",children:"Axios / Fetch — запросы"})]})]})]})}function sf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"jsx",children:"JSX"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"JSX (JavaScript XML)"})," — это синтаксическое расширение JavaScript, которое позволяет писать разметку, похожую на HTML, прямо в коде.",e.jsx("br",{}),e.jsx("br",{}),"JSX — это не HTML. Под капотом он компилируется в вызовы",e.jsx("strong",{children:" React.createElement"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"Как JSX выглядит после компиляции"}),e.jsx("pre",{className:"lang__body",children:`// JSX
const element = <h1>Hello</h1>;

// После компиляции
const element = React.createElement('h1', null, 'Hello');`}),e.jsx("h4",{className:"lang__h4",children:"JSX — это выражение"}),e.jsxs("div",{className:"lang__body",children:["В JSX можно использовать любые"," ",e.jsx("strong",{children:"JavaScript-выражения"}),", оборачивая их в фигурные скобки ",e.jsx("strong",{children:"{ }"}),"."]}),e.jsx("pre",{className:"lang__body",children:`const name = 'Alex';

return <h1>Hello, {name}</h1>;`}),e.jsx("h4",{className:"lang__h4",children:"Отличия JSX от HTML"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"HTML"}),e.jsx("th",{children:"JSX"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"class"}),e.jsx("td",{children:"className"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"for"}),e.jsx("td",{children:"htmlFor"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"onclick"}),e.jsx("td",{children:"onClick"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:'style="color: red"'}),e.jsx("td",{children:"style={{ color: 'red' }}"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Один корневой элемент"}),e.jsxs("div",{className:"lang__body",children:["JSX должен возвращать ",e.jsx("strong",{children:"один корневой элемент"}),".",e.jsx("br",{}),"Для этого используют:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"<div>"}),e.jsx("li",{className:"lang__li",children:"<React.Fragment>"}),e.jsx("li",{className:"lang__li",children:"<>...</>"})]}),e.jsx("pre",{className:"lang__body",children:`return (
    <>
        <Header />
        <Content />
    </>
);`}),e.jsx("h4",{className:"lang__h4",children:"Условия в JSX"}),e.jsxs("div",{className:"lang__body",children:["В JSX нельзя использовать ",e.jsx("strong",{children:"if"})," напрямую. Используются логические выражения и тернарный оператор."]}),e.jsx("pre",{className:"lang__body",children:`{isAuth && <Profile />}

{isLoading ? <Loader /> : <Content />}`}),e.jsx("h4",{className:"lang__h4",children:"Что нельзя делать в JSX"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Использовать if / for напрямую"}),e.jsx("li",{className:"lang__li",children:"Возвращать несколько корневых элементов"}),e.jsx("li",{className:"lang__li",children:"Передавать объекты напрямую в разметку"})]}),e.jsx("h4",{className:"lang__h4",children:"JSX — это не шаблоны"}),e.jsxs("div",{className:"lang__body",children:["JSX — это ",e.jsx("strong",{children:"обычный JavaScript"}),".",e.jsx("br",{}),"Можно использовать переменные, функции, map, фильтрацию и т.д."]})]})}function nf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"components",children:"Components"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Компонент"})," — это независимый, переиспользуемый кусок пользовательского интерфейса.",e.jsx("br",{}),"В React всё является компонентами."]}),e.jsx("h4",{className:"lang__h4",children:"Функциональные компоненты"}),e.jsxs("div",{className:"lang__body",children:["В современном React используются"," ",e.jsx("strong",{children:"функциональные компоненты"}),".",e.jsx("br",{}),"Компонент — это обычная функция, которая возвращает JSX."]}),e.jsx("pre",{className:"lang__body",children:`function Hello() {
    return <h1>Hello, React!</h1>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Правила компонентов"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Название компонента — с заглавной буквы"}),e.jsx("li",{className:"lang__li",children:"Компонент должен возвращать JSX"}),e.jsx("li",{className:"lang__li",children:"Компонент — чистая функция (по возможности)"})]}),e.jsx("h4",{className:"lang__h4",children:"Использование компонентов"}),e.jsx("pre",{className:"lang__body",children:`function App() {
    return (
        <div>
            <Header />
            <Main />
            <Footer />
        </div>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Композиция компонентов"}),e.jsxs("div",{className:"lang__body",children:["React поощряет ",e.jsx("strong",{children:"композицию"}),", а не наследование.",e.jsx("br",{}),"Компоненты вкладываются друг в друга."]}),e.jsx("pre",{className:"lang__body",children:`function Layout() {
    return (
        <>
            <Header />
            <Content />
        </>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Условный рендер компонента"}),e.jsx("pre",{className:"lang__body",children:"{isAuth && <Profile />}"}),e.jsx("h4",{className:"lang__h4",children:"Компоненты как функции"}),e.jsxs("div",{className:"lang__body",children:["Компоненты — это ",e.jsx("strong",{children:"обычные JavaScript-функции"}),".",e.jsx("br",{}),"Можно передавать их как значения, возвращать и оборачивать."]}),e.jsx("pre",{className:"lang__body",children:`const Component = isAuth ? Profile : Login;

return <Component />;`}),e.jsx("h4",{className:"lang__h4",children:"Чего не должно быть в компоненте"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Прямого изменения DOM"}),e.jsx("li",{className:"lang__li",children:"Сложной бизнес-логики"}),e.jsx("li",{className:"lang__li",children:"Побочных эффектов без useEffect"})]}),e.jsx("h4",{className:"lang__h4",children:"Один компонент — одна задача"}),e.jsxs("div",{className:"lang__body",children:["Хороший компонент:",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"делает одну вещь"}),e.jsx("li",{className:"lang__li",children:"легко тестируется"}),e.jsx("li",{className:"lang__li",children:"легко переиспользуется"})]})]})]})}function af(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"props",children:"Props"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Props (properties)"})," — это входные данные компонента.",e.jsx("br",{}),"Они передаются от родительского компонента к дочернему и используются для настройки поведения и отображения."]}),e.jsx("h4",{className:"lang__h4",children:"Основные свойства props"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Передаются сверху вниз (parent → child)"}),e.jsxs("li",{className:"lang__li",children:["Являются ",e.jsx("strong",{children:"read-only"})]}),e.jsx("li",{className:"lang__li",children:"Нельзя изменять внутри компонента"})]}),e.jsx("h4",{className:"lang__h4",children:"Пример передачи props"}),e.jsx("pre",{className:"lang__body",children:`// Родитель
<User name="Alex" age={19} />

// Дочерний компонент
function User(props) {
    return (
        <p>
            {props.name}, {props.age}
        </p>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Деструктуризация props"}),e.jsx("div",{className:"lang__body",children:"Чаще всего props деструктурируют прямо в аргументах функции."}),e.jsx("pre",{className:"lang__body",children:`function User({ name, age }) {
    return <p>{name}, {age}</p>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Props.children"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"children"})," — это специальный проп, который содержит вложенный JSX."]}),e.jsx("pre",{className:"lang__body",children:`<Card>
    <h3>Title</h3>
    <p>Text</p>
</Card>

function Card({ children }) {
    return <div className="card">{children}</div>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Значения по умолчанию"}),e.jsx("div",{className:"lang__body",children:"Можно задавать значения по умолчанию через параметры функции."}),e.jsx("pre",{className:"lang__body",children:`function Button({ type = 'button' }) {
    return <button type={type}>Click</button>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Передача функций через props"}),e.jsxs("div",{className:"lang__body",children:["Через props можно передавать ",e.jsx("strong",{children:"callback-функции"}),"для общения с родительским компонентом."]}),e.jsx("pre",{className:"lang__body",children:`function Parent() {
    const handleClick = () => {
        console.log('Clicked');
    };

    return <Button onClick={handleClick} />;
}

function Button({ onClick }) {
    return <button onClick={onClick}>Click</button>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Что нельзя делать с props"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Изменять props напрямую"}),e.jsx("li",{className:"lang__li",children:"Переопределять props внутри компонента"}),e.jsx("li",{className:"lang__li",children:"Использовать props как state"})]})]})}function tf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"state",children:"State"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"State"})," — это внутреннее состояние компонента, которое определяет,"," ",e.jsx("strong",{children:"как он выглядит и ведёт себя"}),".",e.jsx("br",{}),"При изменении state компонент ",e.jsx("strong",{children:"перерендеривается"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"useState"}),e.jsxs("div",{className:"lang__body",children:["Для работы со state в функциональных компонентах используется хук",e.jsx("strong",{children:" useState"}),"."]}),e.jsx("pre",{className:"lang__body",children:`import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Что возвращает useState"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Текущее значение состояния"}),e.jsx("li",{className:"lang__li",children:"Функцию для его обновления"})]}),e.jsx("h4",{className:"lang__h4",children:"State vs Props"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"State"}),e.jsx("th",{children:"Props"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Внутреннее состояние"}),e.jsx("td",{children:"Входные данные"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Можно изменять"}),e.jsx("td",{children:"Только для чтения"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Принадлежит компоненту"}),e.jsx("td",{children:"Передаются от родителя"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Асинхронность обновления state"}),e.jsxs("div",{className:"lang__body",children:["Обновление state может быть ",e.jsx("strong",{children:"асинхронным"}),".",e.jsx("br",{}),"Нельзя полагаться на старое значение сразу после setState."]}),e.jsx("pre",{className:"lang__body",children:`// ❌ Плохо
setCount(count + 1);
setCount(count + 1);

// ✅ Правильно
setCount(prev => prev + 1);
setCount(prev => prev + 1);`}),e.jsx("h4",{className:"lang__h4",children:"Функциональное обновление"}),e.jsxs("div",{className:"lang__body",children:["Если новое состояние зависит от предыдущего — используй"," ",e.jsx("strong",{children:"функциональную форму"}),"."]}),e.jsx("pre",{className:"lang__body",children:"setCount(prevCount => prevCount + 1);"}),e.jsx("h4",{className:"lang__h4",children:"Объекты и массивы в state"}),e.jsxs("div",{className:"lang__body",children:["State нельзя мутировать напрямую.",e.jsx("br",{}),"Всегда создавай ",e.jsx("strong",{children:"новую копию"}),"."]}),e.jsx("pre",{className:"lang__body",children:`// ❌ Нельзя
user.age = 20;
setUser(user);

// ✅ Правильно
setUser({ ...user, age: 20 });

// Массивы
setItems([...items, newItem]);`}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать state"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Данные меняются со временем"}),e.jsx("li",{className:"lang__li",children:"Данные влияют на UI"}),e.jsx("li",{className:"lang__li",children:"Данные принадлежат компоненту"})]}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Прямое изменение state"}),e.jsx("li",{className:"lang__li",children:"Использование state вместо props"}),e.jsx("li",{className:"lang__li",children:"Обновление state в render"})]})]})}function cf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"events",children:"Events"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"События в React"})," обрабатываются похоже на обычный DOM, но имеют некоторые отличия.",e.jsx("br",{}),"React использует ",e.jsx("strong",{children:"SyntheticEvent"})," — кроссбраузерную обёртку над нативными событиями."]}),e.jsx("h4",{className:"lang__h4",children:"Обработка событий"}),e.jsx("pre",{className:"lang__body",children:`function Button() {
    const handleClick = () => {
        console.log('Clicked');
    };

    return <button onClick={handleClick}>Click</button>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Передача аргументов"}),e.jsx("div",{className:"lang__body",children:"Если нужно передать аргументы, используют стрелочную функцию."}),e.jsx("pre",{className:"lang__body",children:`<button onClick={() => handleClick(id)}>
    Click
</button>`}),e.jsx("h4",{className:"lang__h4",children:"SyntheticEvent"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"SyntheticEvent"})," — это объект события, который работает одинаково во всех браузерах.",e.jsx("br",{}),"Его API почти полностью повторяет нативные события."]}),e.jsx("pre",{className:"lang__body",children:`function Input() {
    const handleChange = (e) => {
        console.log(e.target.value);
    };

    return <input onChange={handleChange} />;
}`}),e.jsx("h4",{className:"lang__h4",children:"preventDefault"}),e.jsxs("div",{className:"lang__body",children:["Для предотвращения стандартного поведения используется",e.jsx("strong",{children:" e.preventDefault()"}),"."]}),e.jsx("pre",{className:"lang__body",children:`function Form() {
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted');
    };

    return (
        <form onSubmit={handleSubmit}>
            <button type="submit">Send</button>
        </form>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Разница с нативным DOM"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"DOM"}),e.jsx("th",{children:"React"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"onclick"}),e.jsx("td",{children:"onClick"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"addEventListener"}),e.jsx("td",{children:"JSX-обработчик"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"event"}),e.jsx("td",{children:"SyntheticEvent"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Вызов функции вместо передачи ссылки"}),e.jsx("li",{className:"lang__li",children:"Забытый preventDefault в формах"}),e.jsx("li",{className:"lang__li",children:"Лишние анонимные функции без необходимости"})]})]})}function rf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"conditional",children:"Conditional Rendering"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Условный рендеринг"})," — это отображение компонентов или элементов в зависимости от условий.",e.jsx("br",{}),"В JSX нельзя использовать ",e.jsx("strong",{children:"if"})," напрямую, поэтому применяются выражения."]}),e.jsx("h4",{className:"lang__h4",children:"Логический оператор &&"}),e.jsx("div",{className:"lang__body",children:"Используется, когда нужно показать элемент только при истинном условии."}),e.jsx("pre",{className:"lang__body",children:"{isAuth && <Profile />}"}),e.jsx("h4",{className:"lang__h4",children:"Тернарный оператор"}),e.jsx("div",{className:"lang__body",children:"Подходит, когда есть два варианта отображения."}),e.jsx("pre",{className:"lang__body",children:"{isLoading ? <Loader /> : <Content />}"}),e.jsx("h4",{className:"lang__h4",children:"Ранний return"}),e.jsxs("div",{className:"lang__body",children:["Условия можно выносить ",e.jsx("strong",{children:"до JSX"}),", что делает код чище и читаемее."]}),e.jsx("pre",{className:"lang__body",children:`function Page({ isAuth }) {
    if (!isAuth) {
        return <Login />;
    }

    return <Dashboard />;
}`}),e.jsx("h4",{className:"lang__h4",children:"Несколько условий"}),e.jsx("div",{className:"lang__body",children:"Для сложной логики лучше использовать переменные или функции."}),e.jsx("pre",{className:"lang__body",children:`let content;

if (isLoading) {
    content = <Loader />;
} else if (error) {
    content = <Error />;
} else {
    content = <Data />;
}

return <div>{content}</div>;`}),e.jsx("h4",{className:"lang__h4",children:"Условный рендер и null"}),e.jsxs("div",{className:"lang__body",children:["Если компонент возвращает ",e.jsx("strong",{children:"null"}),", он ничего не рендерит."]}),e.jsx("pre",{className:"lang__body",children:`function Warning({ show }) {
    if (!show) {
        return null;
    }

    return <p>Warning!</p>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Использование if прямо в JSX"}),e.jsx("li",{className:"lang__li",children:"Сложная логика внутри JSX"}),e.jsx("li",{className:"lang__li",children:"Забытый return в компоненте"})]})]})}function df(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"lists",children:"Lists & Keys"}),e.jsxs("div",{className:"lang__body",children:["В React списки рендерятся с помощью метода ",e.jsx("strong",{children:"map"}),". Каждый элемент списка должен иметь"," ",e.jsx("strong",{children:"уникальный key"}),", чтобы React мог эффективно обновлять DOM."]}),e.jsx("h4",{className:"lang__h4",children:"Рендер списка"}),e.jsx("pre",{className:"lang__body",children:`const items = ['Apple', 'Banana', 'Cherry'];

function FruitList() {
    return (
        <ul>
            {items.map((item, index) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Почему нужен key"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Позволяет React отслеживать элементы между рендерами"}),e.jsx("li",{className:"lang__li",children:"Ускоряет повторный рендер"}),e.jsx("li",{className:"lang__li",children:"Избегает лишних перерисовок и потери состояния"})]}),e.jsx("h4",{className:"lang__h4",children:"Что нельзя делать с key"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Использовать индекс массива как ключ (если элементы могут меняться)"}),e.jsx("li",{className:"lang__li",children:"Дублировать ключи внутри одного списка"}),e.jsx("li",{className:"lang__li",children:"Менять ключи динамически без необходимости"})]}),e.jsx("h4",{className:"lang__h4",children:"Правильное использование key"}),e.jsx("pre",{className:"lang__body",children:`const todos = [
    { id: 1, text: 'Buy milk' },
    { id: 2, text: 'Walk dog' },
];

function TodoList() {
    return (
        <ul>
            {todos.map(todo => (
                <li key={todo.id}>{todo.text}</li>
            ))}
        </ul>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Забыли key → предупреждение в консоли"}),e.jsx("li",{className:"lang__li",children:"Используют index при динамических изменениях"}),e.jsx("li",{className:"lang__li",children:"Повторяющиеся ключи внутри одного списка"})]})]})}function hf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"hooks",children:"Hooks — Введение"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Hooks"})," — это функции, которые позволяют использовать state и другие возможности React в функциональных компонентах.",e.jsx("br",{}),"До появления хуков для этого приходилось использовать классовые компоненты."]}),e.jsx("h4",{className:"lang__h4",children:"Основные правила хуков"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Вызывать только в верхнем уровне компонента или пользовательского хука"}),e.jsx("li",{className:"lang__li",children:"Нельзя вызывать внутри условий, циклов или вложенных функций"}),e.jsxs("li",{className:"lang__li",children:["Начинаются с «use», например:"," ",e.jsx("strong",{children:"useState, useEffect"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Почему хуки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Позволяют использовать state и lifecycle в функциональных компонентах"}),e.jsx("li",{className:"lang__li",children:"Упрощают повторное использование логики (custom hooks)"}),e.jsx("li",{className:"lang__li",children:"Делают код более чистым и декларативным"})]}),e.jsx("h4",{className:"lang__h4",children:"Пример useState"}),e.jsx("pre",{className:"lang__body",children:`import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Пример useEffect"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"useEffect"})," позволяет выполнять побочные эффекты: запросы, таймеры, подписки и т.д."]}),e.jsx("pre",{className:"lang__body",children:`import { useState, useEffect } from 'react';

function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval); // очистка эффекта
    }, []);

    return <div>{seconds} seconds</div>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Custom Hooks"}),e.jsxs("div",{className:"lang__body",children:["Можно создавать свои хуки для повторного использования логики.",e.jsx("br",{}),"Они тоже должны начинаться с ",e.jsx("strong",{children:"use"}),"."]}),e.jsx("pre",{className:"lang__body",children:`function useCounter(initial = 0) {
    const [count, setCount] = useState(initial);
    const increment = () => setCount(prev => prev + 1);
    return { count, increment };
}

function Counter() {
    const { count, increment } = useCounter();
    return <button onClick={increment}>{count}</button>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Вызывать хуки внутри условий или циклов"}),e.jsx("li",{className:"lang__li",children:"Неправильно очищать эффекты"}),e.jsx("li",{className:"lang__li",children:"Использовать классовый lifecycle вместо useEffect"})]})]})}function of(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"useState",children:"useState"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"useState"})," — это хук для добавления локального состояния в функциональный компонент.",e.jsx("br",{}),"Он возвращает массив из ",e.jsx("strong",{children:"текущего значения"})," и",e.jsx("strong",{children:"функции для обновления"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"Пример базового использования"}),e.jsx("pre",{className:"lang__body",children:`import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Функциональное обновление state"}),e.jsxs("div",{className:"lang__body",children:["Если новое значение зависит от предыдущего — используйте",e.jsx("strong",{children:"функцию"})," в setState."]}),e.jsx("pre",{className:"lang__body",children:"setCount(prevCount => prevCount + 1);"}),e.jsx("h4",{className:"lang__h4",children:"State с объектами"}),e.jsx("div",{className:"lang__body",children:"State объекты не мутируются напрямую."}),e.jsx("pre",{className:"lang__body",children:`const [user, setUser] = useState({ name: 'Alex', age: 19 });

// ❌ Нельзя
user.age = 20;
setUser(user);

// ✅ Правильно
setUser({ ...user, age: 20 });`}),e.jsx("h4",{className:"lang__h4",children:"State с массивами"}),e.jsx("pre",{className:"lang__body",children:`const [items, setItems] = useState(['Apple', 'Banana']);

// Добавление элемента
setItems([...items, 'Cherry']);

// Удаление элемента
setItems(items.filter(item => item !== 'Banana'));

// Изменение элемента
setItems(items.map(item => item === 'Apple' ? 'Mango' : item));`}),e.jsx("h4",{className:"lang__h4",children:"Lazy initialization"}),e.jsx("div",{className:"lang__body",children:"Если вычисление начального state тяжёлое, можно передать функцию."}),e.jsx("pre",{className:"lang__body",children:"const [value, setValue] = useState(() => computeInitialValue());"}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Прямое изменение state"}),e.jsx("li",{className:"lang__li",children:"Не использовать функциональную форму при зависимости от предыдущего значения"}),e.jsx("li",{className:"lang__li",children:"Ставить useState внутри условий или циклов"})]})]})}function uf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"useEffect",children:"useEffect"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"useEffect"})," — это хук для выполнения побочных эффектов в функциональных компонентах.",e.jsx("br",{}),"К побочным эффектам относятся: запросы к API, таймеры, подписки, манипуляции с DOM и т.д."]}),e.jsx("h4",{className:"lang__h4",children:"Синтаксис"}),e.jsx("pre",{className:"lang__body",children:`useEffect(() => {
    // код эффекта
    return () => {
        // очистка эффекта (опционально)
    };
}, [dependencies]);`}),e.jsx("h4",{className:"lang__h4",children:"Пример: компонент с таймером"}),e.jsx("pre",{className:"lang__body",children:`import { useState, useEffect } from 'react';

function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval); // очистка эффекта
    }, []); // пустой массив — эффект выполнится один раз при монтировании

    return <div>{seconds} seconds</div>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Зависимости (dependencies)"}),e.jsx("div",{className:"lang__body",children:"Массив зависимостей определяет, когда хук будет вызываться снова."}),e.jsx("pre",{className:"lang__body",children:`useEffect(() => {
    console.log('Count changed:', count);
}, [count]); // выполняется при изменении count`}),e.jsx("h4",{className:"lang__h4",children:"Эффект без зависимостей"}),e.jsx("div",{className:"lang__body",children:"Если массив зависимостей пустой — эффект выполнится только один раз."}),e.jsx("h4",{className:"lang__h4",children:"Эффект без массива зависимостей"}),e.jsx("div",{className:"lang__body",children:"Если dependencies не указаны — эффект будет выполняться после каждого рендера."}),e.jsx("h4",{className:"lang__h4",children:"Очистка эффекта"}),e.jsx("div",{className:"lang__body",children:"Очистка используется для таймеров, подписок и других ресурсов, чтобы избежать утечек памяти."}),e.jsx("pre",{className:"lang__body",children:`useEffect(() => {
    const subscription = subscribeToSomething();
    return () => unsubscribe(subscription);
}, []);`}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Забыть массив зависимостей → лишние вызовы"}),e.jsx("li",{className:"lang__li",children:"Использовать старое значение state без функциональной формы"}),e.jsx("li",{className:"lang__li",children:"Не очищать подписки и таймеры"}),e.jsx("li",{className:"lang__li",children:"Вызов useEffect внутри условий или циклов"})]})]})}function xf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"useRef",children:"useRef"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"useRef"})," — это хук, который возвращает объект с единственным свойством ",e.jsx("strong",{children:"current"}),".",e.jsx("br",{}),"Используется для:",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Ссылки на DOM-элементы"}),e.jsx("li",{className:"lang__li",children:"Сохранения значения между рендерами без повторного рендера"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Ссылка на DOM элемент"}),e.jsx("pre",{className:"lang__body",children:`import { useRef } from 'react';

function InputFocus() {
    const inputRef = useRef(null);

    const handleClick = () => {
        inputRef.current.focus(); // фокус на input
    };

    return (
        <>
            <input ref={inputRef} type="text" />
            <button onClick={handleClick}>Focus</button>
        </>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Сохранение значения между рендерами"}),e.jsx("div",{className:"lang__body",children:'useRef можно использовать как "мутируемый контейнер", который не вызывает повторного рендера.'}),e.jsx("pre",{className:"lang__body",children:`function Timer() {
    const countRef = useRef(0);

    const handleClick = () => {
        countRef.current += 1;
        console.log(countRef.current);
    };

    return <button onClick={handleClick}>Click</button>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Сравнение с state"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"State вызывает перерендер компонента"}),e.jsx("li",{className:"lang__li",children:"useRef не вызывает ререндер"}),e.jsx("li",{className:"lang__li",children:"useRef идеально для хранения mutable значений"})]}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Изменение DOM напрямую без useRef"}),e.jsx("li",{className:"lang__li",children:"Использование useRef как обычного state"}),e.jsx("li",{className:"lang__li",children:"Неинициализированный ref (current = null) и обращение к нему сразу"})]})]})}function jf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"useMemoCallback",children:"useMemo & useCallback"}),e.jsxs("div",{className:"lang__body",children:["Эти хуки помогают"," ",e.jsx("strong",{children:"оптимизировать производительность"}),"React-компонентов.",e.jsx("br",{}),e.jsx("strong",{children:"useMemo"})," — мемоизация вычисленного значения,",e.jsx("strong",{children:"useCallback"})," — мемоизация функции."]}),e.jsx("h4",{className:"lang__h4",children:"useMemo"}),e.jsx("div",{className:"lang__body",children:"Используется для кеширования результата вычислений между рендерами."}),e.jsx("pre",{className:"lang__body",children:`import { useMemo, useState } from 'react';

function ExpensiveComponent({ num }) {
    const squared = useMemo(() => {
        console.log('Calculating...');
        return num * num;
    }, [num]); // пересчёт только если num изменился

    return <div>Square: {squared}</div>;
}`}),e.jsx("h4",{className:"lang__h4",children:"useCallback"}),e.jsx("div",{className:"lang__body",children:"Используется для мемоизации функций, чтобы не создавать новую функцию при каждом рендере (важно при передаче callback в дочерние компоненты)."}),e.jsx("pre",{className:"lang__body",children:`import { useCallback, useState } from 'react';

function Parent() {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log('Clicked');
    }, []); // функция не пересоздаётся между рендерами

    return <Child onClick={handleClick} />;
}

function Child({ onClick }) {
    console.log('Child rendered');
    return <button onClick={onClick}>Click</button>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Разница между useMemo и useCallback"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"useMemo"}),e.jsx("th",{children:"useCallback"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Мемоизирует значение"}),e.jsx("td",{children:"Мемоизирует функцию"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Возвращает результат вычисления"}),e.jsx("td",{children:"Возвращает саму функцию"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Пересчитывается только при изменении зависимостей"}),e.jsx("td",{children:"Пересоздаётся только при изменении зависимостей"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Использовать хуки без необходимости (преждевременная оптимизация)"}),e.jsx("li",{className:"lang__li",children:"Неправильные зависимости → stale closures"}),e.jsx("li",{className:"lang__li",children:"Мемоизация функций, которые не передаются дочерним компонентам"})]})]})}function mf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"context",children:"Context"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Context"})," позволяет передавать данные через дерево компонентов без необходимости пробрасывать props на каждом уровне (no props drilling)."]}),e.jsx("h4",{className:"lang__h4",children:"Создание Context"}),e.jsx("pre",{className:"lang__body",children:`import { createContext } from 'react';

const ThemeContext = createContext('light'); // 'light' — значение по умолчанию
`}),e.jsx("h4",{className:"lang__h4",children:"Provider"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Provider"})," оборачивает компоненты и предоставляет значение контекста."]}),e.jsx("pre",{className:"lang__body",children:`function App() {
    const [theme, setTheme] = useState('light');

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <Toolbar />
        </ThemeContext.Provider>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"useContext"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"useContext"})," позволяет получить значение контекста внутри компонента."]}),e.jsx("pre",{className:"lang__body",children:`function Toolbar() {
    const { theme, setTheme } = useContext(ThemeContext);

    return (
        <div>
            <p>Current theme: {theme}</p>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                Toggle Theme
            </button>
        </div>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Забыть обернуть компонент в Provider → значение по умолчанию используется"}),e.jsx("li",{className:"lang__li",children:"Создавать новый контекст каждый рендер → теряется подписка"}),e.jsx("li",{className:"lang__li",children:"Передавать слишком часто меняющиеся объекты → лишние перерендеры"})]}),e.jsx("h4",{className:"lang__h4",children:"Советы для собеса"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Используй Context для глобального состояния или темы"}),e.jsx("li",{className:"lang__li",children:"Не злоупотребляй Context для всего подряд"}),e.jsx("li",{className:"lang__li",children:"Для сложного состояния лучше комбинировать с useReducer"})]})]})}function _f(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"customHooks",children:"Custom Hooks"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Custom Hooks"})," — это функции, которые используют другие хуки и позволяют переиспользовать логику между компонентами.",e.jsx("br",{}),"Они должны начинаться с ",e.jsx("strong",{children:"use"})," по правилам React."]}),e.jsx("h4",{className:"lang__h4",children:"Пример: useCounter"}),e.jsx("pre",{className:"lang__body",children:`function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => prev - 1);
    const reset = () => setCount(initialValue);

    return { count, increment, decrement, reset };
}

function Counter() {
    const { count, increment, decrement, reset } = useCounter(5);

    return (
        <div>
            <p>{count}</p>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Правила для Custom Hooks"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Имя должно начинаться с ",e.jsx("strong",{children:"use"})]}),e.jsx("li",{className:"lang__li",children:"Можно использовать любые стандартные хуки внутри"}),e.jsx("li",{className:"lang__li",children:"Нельзя вызывать хуки условно или в циклах внутри custom hook"})]}),e.jsx("h4",{className:"lang__h4",children:"Пример: useFetch"}),e.jsx("pre",{className:"lang__body",children:`function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        fetch(url)
            .then(res => res.json())
            .then(setData)
            .catch(setError)
            .finally(() => setLoading(false));
    }, [url]);

    return { data, loading, error };
}

// Использование
function Users() {
    const { data, loading, error } = useFetch('https://api.example.com/users');

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error!</p>;

    return (
        <ul>
            {data.map(user => <li key={user.id}>{user.name}</li>)}
        </ul>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Не начинать имя с use → React не распознаёт как хук"}),e.jsx("li",{className:"lang__li",children:"Вызывать хуки условно внутри custom hook"}),e.jsx("li",{className:"lang__li",children:"Смешивать логику разных concerns внутри одного хука"})]})]})}function gf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"forms",children:"Forms"}),e.jsxs("div",{className:"lang__body",children:["В React формы обычно делаются как"," ",e.jsx("strong",{children:"controlled components"}),", где значение элементов формы хранится в состоянии компонента."]}),e.jsx("h4",{className:"lang__h4",children:"Пример простого контролируемого input"}),e.jsx("pre",{className:"lang__body",children:`function NameForm() {
    const [name, setName] = useState('');

    const handleChange = (e) => setName(e.target.value);
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted name:', name);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} onChange={handleChange} />
            <button type="submit">Submit</button>
        </form>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Textarea"}),e.jsx("pre",{className:"lang__body",children:`const [message, setMessage] = useState('');

<textarea value={message} onChange={(e) => setMessage(e.target.value)} />`}),e.jsx("h4",{className:"lang__h4",children:"Select"}),e.jsx("pre",{className:"lang__body",children:`const [fruit, setFruit] = useState('apple');

<select value={fruit} onChange={(e) => setFruit(e.target.value)}>
    <option value="apple">Apple</option>
    <option value="banana">Banana</option>
</select>`}),e.jsx("h4",{className:"lang__h4",children:"Обработка нескольких полей"}),e.jsx("pre",{className:"lang__body",children:`const [form, setForm] = useState({ name: '', email: '' });

const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
};

<input name="name" value={form.name} onChange={handleChange} />
<input name="email" value={form.email} onChange={handleChange} />`}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Забыть value → uncontrolled input"}),e.jsx("li",{className:"lang__li",children:"Забыть onChange → input не редактируется"}),e.jsx("li",{className:"lang__li",children:"Не использовать preventDefault на submit → страница перезагружается"})]}),e.jsx("h4",{className:"lang__h4",children:"Советы для собеса"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Использовать controlled компоненты для предсказуемости"}),e.jsx("li",{className:"lang__li",children:"Для больших форм удобно использовать общий объект состояния"}),e.jsx("li",{className:"lang__li",children:"Можно использовать библиотеки (Formik, React Hook Form) для упрощения"})]})]})}function ff(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"controlled-uncontrolled",children:"Controlled vs Uncontrolled Components"}),e.jsxs("div",{className:"lang__body",children:["В React формы бывают ",e.jsx("strong",{children:"controlled"})," и"," ",e.jsx("strong",{children:"uncontrolled"}),".",e.jsx("br",{}),"Разница в том, кто управляет состоянием input."]}),e.jsx("h4",{className:"lang__h4",children:"Controlled Component"}),e.jsxs("div",{className:"lang__body",children:["Значение input хранится в ",e.jsx("strong",{children:"state"})," и обновляется через onChange."]}),e.jsx("pre",{className:"lang__body",children:`import { useState } from 'react';

function ControlledInput() {
    const [value, setValue] = useState('');

    return (
        <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
        />
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Uncontrolled Component"}),e.jsxs("div",{className:"lang__body",children:["Значение input хранится в DOM, React его не контролирует. Для доступа используют ",e.jsx("strong",{children:"ref"}),"."]}),e.jsx("pre",{className:"lang__body",children:`import { useRef } from 'react';

function UncontrolledInput() {
    const inputRef = useRef(null);

    const handleSubmit = () => {
        console.log('Value:', inputRef.current.value);
    };

    return (
        <>
            <input type="text" ref={inputRef} />
            <button onClick={handleSubmit}>Submit</button>
        </>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Сравнение"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Controlled"}),e.jsx("th",{children:"Uncontrolled"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"React управляет значением"}),e.jsx("td",{children:"DOM управляет значением"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Используется state и onChange"}),e.jsx("td",{children:"Используется ref"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Проще валидировать и обрабатывать данные"}),e.jsx("td",{children:"Нужно получать значение через ref при необходимости"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Более предсказуемо"}),e.jsx("td",{children:"Менее предсказуемо"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Controlled — почти всегда для форм с валидацией"}),e.jsx("li",{className:"lang__li",children:"Uncontrolled — когда нужно быстро получить значение, без управления state"})]}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Смешивать controlled и uncontrolled для одного input"}),e.jsx("li",{className:"lang__li",children:"Забыть про value или ref → input не работает корректно"}),e.jsx("li",{className:"lang__li",children:"Использовать ref для всего подряд вместо state"})]})]})}function pf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"lifting-state",children:"Lifting State Up"}),e.jsx("div",{className:"lang__body",children:"Иногда несколько компонентов должны использовать одно и то же состояние. В таких случаях состояние поднимают в ближайший общий родительский компонент."}),e.jsx("h4",{className:"lang__h4",children:"Пример: два инпута делят состояние"}),e.jsx("pre",{className:"lang__body",children:`function TemperatureInput({ temperature, onTemperatureChange }) {
    return (
        <input
            value={temperature}
            onChange={(e) => onTemperatureChange(e.target.value)}
        />
    );
}

function Calculator() {
    const [temperature, setTemperature] = useState('');

    return (
        <>
            <TemperatureInput
                temperature={temperature}
                onTemperatureChange={setTemperature}
            />
            <TemperatureInput
                temperature={temperature}
                onTemperatureChange={setTemperature}
            />
            <p>Current temperature: {temperature}</p>
        </>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Пошагово"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Определяем общее состояние в родительском компоненте"}),e.jsx("li",{className:"lang__li",children:"Передаем значение через props дочерним компонентам"}),e.jsx("li",{className:"lang__li",children:"Дочерние компоненты уведомляют родителя через callback (onChange)"}),e.jsx("li",{className:"lang__li",children:"Родитель обновляет состояние → обновляются все дочерние компоненты"})]}),e.jsx("h4",{className:"lang__h4",children:"Почему это важно"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Обеспечивает синхронизацию данных между компонентами"}),e.jsx("li",{className:"lang__li",children:"Избегает дублирования состояния"}),e.jsx("li",{className:"lang__li",children:"Поддерживает один источник правды (single source of truth)"})]}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Создавать локальные состояния в каждом дочернем компоненте"}),e.jsx("li",{className:"lang__li",children:"Не передавать callback для обновления родителя"}),e.jsx("li",{className:"lang__li",children:"Передавать слишком много пропсов, вместо поднятия state ближе к нужным компонентам"})]})]})}function yf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"composition",children:"Component Composition"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"Композиция компонентов"})," — это способ строить сложные интерфейсы из маленьких, переиспользуемых компонентов.",e.jsx("br",{}),"В React предпочтительнее композиция вместо наследования."]}),e.jsx("h4",{className:"lang__h4",children:"Пример: вложенные компоненты через props.children"}),e.jsx("pre",{className:"lang__body",children:`function Card({ children }) {
    return <div className="card">{children}</div>;
}

function App() {
    return (
        <Card>
            <h2>Title</h2>
            <p>Content inside the card.</p>
        </Card>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Контроль контента через props"}),e.jsx("pre",{className:"lang__body",children:`function Dialog({ title, message, footer }) {
    return (
        <div className="dialog">
            <h2>{title}</h2>
            <p>{message}</p>
            <div>{footer}</div>
        </div>
    );
}

function App() {
    return (
        <Dialog
            title="Hello"
            message="This is a dialog"
            footer={<button>Close</button>}
        />
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Композиция вместо наследования"}),e.jsx("div",{className:"lang__body",children:"В React не используют классовое наследование для UI. Вместо этого:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Создают маленькие компоненты"}),e.jsx("li",{className:"lang__li",children:"Комбинируют их через props и children"}),e.jsx("li",{className:"lang__li",children:"Можно передавать функции, JSX или другие компоненты как пропсы"})]}),e.jsx("h4",{className:"lang__h4",children:"Пример: компонент с функцией как child"}),e.jsx("pre",{className:"lang__body",children:`function List({ items, renderItem }) {
    return <ul>{items.map((item, i) => <li key={i}>{renderItem(item)}</li>)}</ul>;
}

function App() {
    const users = ['Alice', 'Bob'];
    return <List items={users} renderItem={(user) => <strong>{user}</strong>} />;
}`}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Слишком большая вложенность JSX"}),e.jsx("li",{className:"lang__li",children:"Использовать наследование вместо композиции"}),e.jsx("li",{className:"lang__li",children:"Не использовать children, когда нужен flexible content"})]})]})}function Nf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"memo",children:"React.memo"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"React.memo"})," — это HOC (Higher-Order Component), который мемоизирует функциональный компонент.",e.jsx("br",{}),"Он предотвращает повторный рендер компонента, если props не изменились."]}),e.jsx("h4",{className:"lang__h4",children:"Пример базового использования"}),e.jsx("pre",{className:"lang__body",children:`const Child = React.memo(function Child({ name }) {
    console.log('Child rendered');
    return <div>Child: {name}</div>;
});

function Parent() {
    const [count, setCount] = useState(0);

    return (
        <>
            <button onClick={() => setCount(count + 1)}>Parent count: {count}</button>
            <Child name="Alice" />
        </>
    );
}`}),e.jsx("h4",{className:"lang__h4",children:"Что происходит"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Parent рендерится → Child тоже рендерится"}),e.jsx("li",{className:"lang__li",children:"Если props Child не изменились → повторный рендер не происходит"}),e.jsx("li",{className:"lang__li",children:"React.memo сравнивает props поверхностно (shallow comparison)"})]}),e.jsx("h4",{className:"lang__h4",children:"С пользовательской функцией сравнения"}),e.jsx("pre",{className:"lang__body",children:`const Child = React.memo(
    function Child({ user }) {
        console.log('Child rendered');
        return <div>{user.name}</div>;
    },
    (prevProps, nextProps) => prevProps.user.id === nextProps.user.id
);`}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Компоненты с тяжёлым рендером"}),e.jsx("li",{className:"lang__li",children:"Компоненты, которые часто получают одни и те же props"}),e.jsx("li",{className:"lang__li",children:"Когда родитель рендерится часто, а дочерний нет необходимости обновлять"})]}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Использовать React.memo на лёгких компонентах → преждевременная оптимизация"}),e.jsx("li",{className:"lang__li",children:"Не использовать callback memoization для props-функций → Child всё равно рендерится"}),e.jsx("li",{className:"lang__li",children:"Ожидать глубокое сравнение объектов → React.memo делает shallow comparison"})]})]})}function bf(){return e.jsxs("div",{className:"lang__section",id:"error-boundary",children:[e.jsx("h2",{className:"lang__header",children:"Error Boundaries"}),e.jsx("p",{className:"lang__body",children:"В React **Error Boundary** — это компонент, который ловит ошибки JavaScript в дочерних компонентах, логирует их и отображает запасной UI вместо сломавшегося компонента."}),e.jsx("h3",{className:"lang__subheader",children:"Когда использовать"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Ловить ошибки в рендере, методах жизненного цикла и конструкторах дочерних компонентов."}),e.jsx("li",{className:"lang__li",children:"Предотвращать падение всего приложения при ошибке одного компонента."})]}),e.jsx("h3",{className:"lang__subheader",children:"Важно"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Error Boundaries **не ловят** ошибки внутри событий, асинхронного кода, setTimeout или серверного рендера."}),e.jsx("li",{className:"lang__li",children:"Используются только классовые компоненты."})]}),e.jsx("h3",{className:"lang__subheader",children:"Пример реализации"}),e.jsx("pre",{className:"lang__body",children:`import React, { Component } from 'react';

class MyErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Обновляем состояние, чтобы показать запасной UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Можно логировать ошибку на сервер
    console.error('Caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Что-то пошло не так.</h2>;
    }

    return this.props.children;
  }
}

export default MyErrorBoundary;`}),e.jsx("h3",{className:"lang__subheader",children:"Использование"}),e.jsx("pre",{className:"lang__body",children:`<MyErrorBoundary>
  <SomeComponent />
</MyErrorBoundary>`}),e.jsx("h3",{className:"lang__subheader",children:"Пример с несколькими Error Boundaries"}),e.jsx("p",{className:"lang__body",children:"Можно оборачивать разные части приложения в отдельные Error Boundaries, чтобы ошибки не влияли на другие разделы."}),e.jsx("pre",{className:"lang__body",children:`<MyErrorBoundary>
  <Header />
</MyErrorBoundary>
<AnotherErrorBoundary>
  <Content />
</AnotherErrorBoundary>`})]})}function vf(){return e.jsxs("div",{className:"lang__section",id:"strict-mode",children:[e.jsx("h2",{className:"lang__header",children:"React Strict Mode"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"StrictMode"})," — это инструмент для разработки в React. Он помогает находить потенциальные проблемы, предупреждает о небезопасных методах жизненного цикла, устаревших API и выявляет неожиданные побочные эффекты."]}),e.jsx("h3",{className:"lang__subheader",children:"Когда использовать"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Разработка нового кода для выявления проблем на ранних стадиях."}),e.jsx("li",{className:"lang__li",children:"Проверка использования небезопасных методов жизненного цикла."}),e.jsx("li",{className:"lang__li",children:"Отладка компонентов с побочными эффектами (например, в useEffect)."})]}),e.jsx("h3",{className:"lang__subheader",children:"Важно знать"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Работает только в ",e.jsx("strong",{children:"development mode"}),", не влияет на production."]}),e.jsx("li",{className:"lang__li",children:"Некоторые функции могут выполняться дважды в Strict Mode для обнаружения побочных эффектов."}),e.jsx("li",{className:"lang__li",children:"Не рендерит UI по-другому — это только проверка и предупреждения."})]}),e.jsx("h3",{className:"lang__subheader",children:"Пример использования"}),e.jsx("pre",{className:"lang__body",children:`import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`}),e.jsx("h3",{className:"lang__subheader",children:"Что проверяет StrictMode"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Использование устаревших методов жизненного цикла (например, componentWillMount)."}),e.jsx("li",{className:"lang__li",children:"Наличие побочных эффектов в рендере компонентов."}),e.jsx("li",{className:"lang__li",children:"Некорректные ключи при рендере списков."}),e.jsx("li",{className:"lang__li",children:"Дублирование вызовов методов для проверки чистоты функций."})]}),e.jsx("h3",{className:"lang__subheader",children:"Пример с компонентом"}),e.jsx("pre",{className:"lang__body",children:`function Example() {
  React.useEffect(() => {
    console.log('Mounted');
    return () => {
      console.log('Unmounted');
    };
  }, []);

  return <div>Hello StrictMode!</div>;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Example />
  </React.StrictMode>
);`}),e.jsx("p",{className:"lang__body",children:"В этом примере в режиме StrictMode React дважды вызовет эффекты для проверки корректного очищения."})]})}function Sf(){return e.jsxs("div",{className:"lang__section",id:"react-patterns",children:[e.jsx("h2",{className:"lang__header",children:"React Patterns"}),e.jsx("p",{className:"lang__body",children:"В React существуют общие **паттерны разработки**, которые помогают писать чистый, повторно используемый и масштабируемый код."}),e.jsx("h3",{className:"lang__subheader",children:"1. Container / Presentational Components"}),e.jsx("p",{className:"lang__body",children:"Разделение компонентов на:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Container"})," — отвечает за логику и состояние."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Presentational"})," — отвечает только за отображение UI."]})]}),e.jsx("pre",{className:"lang__body",children:`// Presentational
function Button({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

// Container
function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <p>{count}</p>
      <Button label="Increment" onClick={() => setCount(count + 1)} />
    </div>
  );
}`}),e.jsx("h3",{className:"lang__subheader",children:"2. Compound Components"}),e.jsx("p",{className:"lang__body",children:"Позволяют компонентам работать вместе через общий контекст."}),e.jsx("pre",{className:"lang__body",children:`function Tabs({ children }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  return React.Children.map(children, (child, index) =>
    React.cloneElement(child, { isActive: index === activeIndex, onSelect: () => setActiveIndex(index) })
  );
}

function Tab({ isActive, onSelect, children }) {
  return <button style={{ fontWeight: isActive ? 'bold' : 'normal' }} onClick={onSelect}>{children}</button>;
}

// Использование
<Tabs>
  <Tab>Tab 1</Tab>
  <Tab>Tab 2</Tab>
</Tabs>`}),e.jsx("h3",{className:"lang__subheader",children:"3. Render Props"}),e.jsx("p",{className:"lang__body",children:"Компонент принимает функцию как пропс и рендерит её, передавая данные."}),e.jsx("pre",{className:"lang__body",children:`function MouseTracker({ render }) {
  const [x, setX] = React.useState(0);
  const [y, setY] = React.useState(0);

  React.useEffect(() => {
    const handleMouseMove = e => {
      setX(e.clientX);
      setY(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return render({ x, y });
}

// Использование
<MouseTracker render={({ x, y }) => <p>Mouse at ({x}, {y})</p>} />`}),e.jsx("h3",{className:"lang__subheader",children:"4. Higher-Order Components (HOC)"}),e.jsx("p",{className:"lang__body",children:"Функция, которая принимает компонент и возвращает новый с расширенной функциональностью."}),e.jsx("pre",{className:"lang__body",children:`function withLogger(WrappedComponent) {
  return function(props) {
    console.log('Props:', props);
    return <WrappedComponent {...props} />;
  };
}

// Использование
const LoggedButton = withLogger(Button);`}),e.jsx("h3",{className:"lang__subheader",children:"5. Custom Hooks"}),e.jsx("p",{className:"lang__body",children:"Позволяют вынести повторяемую логику в отдельные функции."}),e.jsx("pre",{className:"lang__body",children:`function useCounter(initialValue = 0) {
  const [count, setCount] = React.useState(initialValue);
  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  return { count, increment, decrement };
}

// Использование
function Counter() {
  const { count, increment, decrement } = useCounter();
  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}`}),e.jsx("p",{className:"lang__body",children:"Эти паттерны помогают делать код **чистым, модульным и легко поддерживаемым**."})]})}function Tf(){return e.jsxs("div",{className:"lang__section",id:"common-mistakes",children:[e.jsx("h2",{className:"lang__header",children:"Common Mistakes in React"}),e.jsx("p",{className:"lang__body",children:"Даже опытные разработчики иногда делают ошибки в React. Ниже собраны самые типичные проблемы и советы, как их избежать."}),e.jsx("h3",{className:"lang__subheader",children:"1. Неправильное обновление состояния"}),e.jsx("p",{className:"lang__body",children:"Частая ошибка — напрямую изменять состояние или использовать устаревшее значение в setState."}),e.jsx("pre",{className:"lang__body",children:`// ❌ Не делаем так
const [count, setCount] = React.useState(0);
setCount(count + 1); // если несколько вызовов подряд, может быть баг

// ✅ Правильно использовать функцию
setCount(prev => prev + 1);`}),e.jsx("h3",{className:"lang__subheader",children:"2. Ключи в списках"}),e.jsx("p",{className:"lang__body",children:"Ошибка: использовать индексы массива как ключи. Это может вызвать неправильное обновление элементов."}),e.jsx("pre",{className:"lang__body",children:`// ❌ Не используем индекс
{items.map((item, index) => <li key={index}>{item}</li>)}

// ✅ Используем уникальный идентификатор
{items.map(item => <li key={item.id}>{item.name}</li>)} `}),e.jsx("h3",{className:"lang__subheader",children:"3. Неоптимальные эффекты в useEffect"}),e.jsx("p",{className:"lang__body",children:"Ошибки: забыли зависимости, вызываем лишние рендеры или бесконечные циклы."}),e.jsx("pre",{className:"lang__body",children:`// ❌ Бесконечный цикл
React.useEffect(() => {
  setCount(c => c + 1);
}, []);

// ✅ Правильное использование зависимостей
React.useEffect(() => {
  console.log('Count changed:', count);
}, [count]);`}),e.jsx("h3",{className:"lang__subheader",children:"4. Прямое изменение DOM"}),e.jsx("p",{className:"lang__body",children:"В React не стоит напрямую изменять DOM через document.querySelector или innerHTML. Это ломает виртуальный DOM."}),e.jsx("pre",{className:"lang__body",children:`// ❌ Не делаем так
document.getElementById('myDiv').innerText = 'Hello';

// ✅ Используем состояние
const [text, setText] = React.useState('');
<div>{text}</div>`}),e.jsx("h3",{className:"lang__subheader",children:"5. Неоптимизированные рендеры"}),e.jsx("p",{className:"lang__body",children:"Ошибки: передавать новые объекты или функции без memo, что вызывает лишние рендеры."}),e.jsx("pre",{className:"lang__body",children:`// ❌ Каждый раз создаётся новая функция
<Child onClick={() => doSomething()} />

// ✅ Используем useCallback
const handleClick = React.useCallback(() => doSomething(), []);
<Child onClick={handleClick} />`}),e.jsx("h3",{className:"lang__subheader",children:"6. Неправильное использование useRef"}),e.jsx("p",{className:"lang__body",children:"Ошибка: думать, что изменение ref вызывает ререндер. useRef хранит mutable значение, но не триггерит обновление UI."}),e.jsx("pre",{className:"lang__body",children:`const countRef = React.useRef(0);
countRef.current += 1; // UI не обновится
console.log(countRef.current);`}),e.jsx("p",{className:"lang__body",children:"Избегая этих ошибок, вы сможете писать более стабильный и предсказуемый код на React."})]})}function Rf(){return e.jsxs("div",{className:"container lang",children:[e.jsx(Vs,{}),e.jsxs("section",{className:"lang__section",children:[e.jsx("h2",{className:"lang__header",id:"react",children:"React — Полная шпаргалка"}),e.jsx(ef,{}),e.jsx(lf,{}),e.jsx(sf,{}),e.jsx(nf,{}),e.jsx(af,{}),e.jsx(tf,{}),e.jsx(cf,{}),e.jsx(rf,{}),e.jsx(df,{}),e.jsx(hf,{}),e.jsx(of,{}),e.jsx(uf,{}),e.jsx(xf,{}),e.jsx(jf,{}),e.jsx(mf,{}),e.jsx(_f,{}),e.jsx(gf,{}),e.jsx(ff,{}),e.jsx(pf,{}),e.jsx(yf,{}),e.jsx(Nf,{}),e.jsx(bf,{}),e.jsx(vf,{}),e.jsx(Sf,{}),e.jsx(Tf,{})]}),e.jsx(Qs,{})]})}function Ef(){const c=(o,d)=>{o.preventDefault();const x=document.getElementById(d);x&&x.scrollIntoView({behavior:"smooth"})},u=[{id:"why-ts",label:"Зачем TypeScript"},{id:"basic-types",label:"Базовые типы"},{id:"type-inference",label:"Вывод типов"},{id:"union-intersection",label:"Union / Intersection"},{id:"type-aliases",label:"Type Alias"},{id:"interfaces",label:"Interfaces"},{id:"enums",label:"Enums"},{id:"functions",label:"Функции"},{id:"objects",label:"Объекты"},{id:"arrays-tuples",label:"Массивы / Tuple"},{id:"literal-types",label:"Literal Types"},{id:"generics",label:"Generics"},{id:"utility-types",label:"Utility Types"},{id:"narrowing",label:"Narrowing"},{id:"type-guards",label:"Type Guards"},{id:"classes",label:"Классы"},{id:"readonly",label:"Readonly"},{id:"keyof",label:"keyof"},{id:"index-signature",label:"Index Signature"},{id:"mapped-types",label:"Mapped Types"},{id:"conditional-types",label:"Conditional Types"},{id:"modules",label:"Модули"},{id:"namespaces",label:"Namespaces"},{id:"declaration-files",label:"Declaration Files (.d.ts)"},{id:"tsconfig",label:"tsconfig"},{id:"react-with-ts",label:"React + TS"},{id:"common-mistakes",label:"Ошибки"}];return e.jsx("nav",{className:"lang__mini-nav",children:u.map((o,d)=>e.jsxs("div",{children:[e.jsx("button",{onClick:x=>c(x,o.id),children:o.label}),d<u.length-1&&" | "]},o.id))})}function Cf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"why-ts",children:"Зачем нужен TypeScript"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"TypeScript"})," — это надстройка над JavaScript, которая добавляет ",e.jsx("strong",{children:"статическую типизацию"}),". Код по-прежнему выполняется как обычный JavaScript, но множество ошибок можно поймать"," ",e.jsx("strong",{children:"ещё на этапе разработки"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Проблемы JavaScript"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Ошибки типов во время выполнения"}),e.jsx("li",{className:"lang__li",children:"Слабая самодокументируемость кода"}),e.jsx("li",{className:"lang__li",children:"Опасные и сложные рефакторинги"}),e.jsx("li",{className:"lang__li",children:"Плохие подсказки в больших проектах"})]}),e.jsx("pre",{className:"lang__body",children:`function sum(a, b) {
    return a + b;
}

sum(5, "10"); // "510" 😬 ошибка проявится только во время выполнения`}),e.jsx("h4",{className:"lang__h4",children:"Что даёт TypeScript"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Проверку типов на этапе разработки"}),e.jsx("li",{className:"lang__li",children:"Мощное автодополнение в IDE"}),e.jsx("li",{className:"lang__li",children:"Безопасный рефакторинг"}),e.jsx("li",{className:"lang__li",children:"Явную структуру данных"}),e.jsx("li",{className:"lang__li",children:"Быстрое понимание чужого кода"})]}),e.jsx("pre",{className:"lang__body",children:`function sum(a: number, b: number) {
    return a + b;
}

sum(5, "10"); // ❌ ошибка видна сразу в редакторе`}),e.jsx("h4",{className:"lang__h4",children:"Важно помнить"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"TypeScript не заменяет JavaScript"}),e.jsx("li",{className:"lang__li",children:"В браузере выполняется только JS"}),e.jsx("li",{className:"lang__li",children:"TypeScript компилируется в JavaScript"}),e.jsx("li",{className:"lang__li",children:"Типы существуют только во время разработки"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Вывод:"})," TypeScript особенно полезен в средних и больших проектах, где важны читаемость, масштабируемость и надёжность кода."]})]})}function Af(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"basic-types",children:"Базовые типы TypeScript"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["TypeScript добавляет типы поверх JavaScript.",e.jsx("strong",{children:" Базовые типы"})," используются для описания примитивных значений и являются основой всей типизации."]})}),e.jsx("h4",{className:"lang__h4",children:"Основные примитивные типы"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"string"})," — строки"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"number"})," — числа"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"boolean"})," — true / false"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"null"})," — отсутствие значения"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"undefined"})," — неинициализированное значение"]})]}),e.jsx("pre",{className:"lang__body",children:`let username: string = "Alex";
let age: number = 19;
let isOnline: boolean = true;

let nothing: null = null;
let notDefined: undefined = undefined;`}),e.jsx("h4",{className:"lang__h4",children:"Специальные типы"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"any"})," — отключает проверку типов"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"unknown"})," — безопасная альтернатива any"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"void"})," — отсутствие возвращаемого значения"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"never"})," — код, который никогда не выполнится"]})]}),e.jsx("pre",{className:"lang__body",children:`let value: any = 10;
value = "text"; // ❌ без ошибок

let safeValue: unknown = 10;
// safeValue.toUpperCase(); ❌ нельзя без проверки

function logMessage(msg: string): void {
    console.log(msg);
}

function throwError(): never {
    throw new Error("Ошибка");
}`}),e.jsx("h4",{className:"lang__h4",children:"Тип object"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Тип ",e.jsx("strong",{children:"object"})," описывает любые не-примитивные значения, но ",e.jsx("strong",{children:"почти не используется напрямую"}),". Обычно вместо него применяют ",e.jsx("strong",{children:"interface"})," ","или ",e.jsx("strong",{children:"type"}),"."]})}),e.jsx("pre",{className:"lang__body",children:`let user: object = {
    name: "Alex",
    age: 19,
};

// user.name ❌ TS не знает структуру`}),e.jsx("h4",{className:"lang__h4",children:"Вывод"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Используй примитивные типы всегда явно"}),e.jsxs("li",{className:"lang__li",children:["Избегай ",e.jsx("strong",{children:"any"})]}),e.jsxs("li",{className:"lang__li",children:["Предпочитай ",e.jsx("strong",{children:"unknown"})," вместо any"]}),e.jsx("li",{className:"lang__li",children:"Для объектов используй interface или type"})]})]})}function Uf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"type-inference",children:"Вывод типов (Type Inference)"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Type Inference"})," — это способность TypeScript автоматически определять типы переменных, функций и выражений",e.jsx("strong",{children:" без явного указания типов"}),"."]}),e.jsx("p",{children:"В большинстве случаев TypeScript сам понимает, с какими типами ты работаешь, и явная аннотация не требуется."})]}),e.jsx("h4",{className:"lang__h4",children:"Вывод типа переменной"}),e.jsx("pre",{className:"lang__body",children:`let count = 10;
// count: number

count = 20;     // ✅
count = "10";   // ❌ ошибка

const name = "Alex";
// name: "Alex" (литеральный тип)`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["TypeScript анализирует начальное значение и",e.jsx("strong",{children:" навсегда закрепляет тип"})," за переменной."]})}),e.jsx("h4",{className:"lang__h4",children:"let vs const"}),e.jsx("pre",{className:"lang__body",children:`let theme = "dark";
// theme: string

const mode = "dark";
// mode: "dark"`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"const"})," создаёт более узкий (литеральный) тип, потому что значение не может измениться."]})}),e.jsx("h4",{className:"lang__h4",children:"Вывод типов в функциях"}),e.jsx("pre",{className:"lang__body",children:`function sum(a: number, b: number) {
    return a + b;
}

// тип возвращаемого значения: number`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Если параметры функции типизированы, TypeScript",e.jsx("strong",{children:" сам выведет тип возвращаемого значения"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Вывод типов в массивах"}),e.jsx("pre",{className:"lang__body",children:`const numbers = [1, 2, 3];
// number[]

numbers.push(4);     // ✅
numbers.push("4");   // ❌`}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Тип массива определяется на основе элементов, которые находятся в нём при инициализации."})}),e.jsx("h4",{className:"lang__h4",children:"Вывод типов в объектах"}),e.jsx("pre",{className:"lang__body",children:`const user = {
    name: "Alex",
    age: 19,
};

// user: { name: string; age: number }

user.age = 20;       // ✅
user.age = "20";     // ❌`}),e.jsx("h4",{className:"lang__h4",children:"Контекстный вывод типов"}),e.jsx("pre",{className:"lang__body",children:`window.addEventListener("click", (event) => {
    event.clientX; // number
    event.clientY; // number
});`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["TypeScript умеет выводить типы ",e.jsx("strong",{children:"из контекста"}),", например, из сигнатур функций или API браузера."]})}),e.jsx("h4",{className:"lang__h4",children:"Когда inference НЕ работает"}),e.jsx("pre",{className:"lang__body",children:`let value;
// value: any ❌`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Если переменная объявлена без значения, TypeScript"," ",e.jsx("strong",{children:"не может вывести тип"}),"и присваивает"," ",e.jsx("strong",{children:"any"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Когда нужно указывать тип явно"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Переменная объявляется без значения"}),e.jsx("li",{className:"lang__li",children:"Сложные структуры данных"}),e.jsx("li",{className:"lang__li",children:"Публичные API и функции"}),e.jsx("li",{className:"lang__li",children:"Возвращаемые значения функций"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," доверяй TypeScript вывод типов, но всегда типизируй публичные интерфейсы и сложную логику."]})]})}function Mf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"union-intersection",children:"Union и Intersection типы"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Union"})," и ",e.jsx("strong",{children:"Intersection"})," — это базовые инструменты TypeScript для работы с несколькими типами одновременно."]})}),e.jsx("h4",{className:"lang__h4",children:"Union типы ( | )"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Union тип"})," означает, что значение может быть",e.jsx("strong",{children:" одним из нескольких типов"}),"."]})}),e.jsx("pre",{className:"lang__body",children:`let id: number | string;

id = 10;      // ✅
id = "10";    // ✅
id = true;    // ❌`}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Union часто используется для:"})}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"альтернативных типов значений"}),e.jsx("li",{className:"lang__li",children:"API-ответов"}),e.jsx("li",{className:"lang__li",children:"необязательных параметров"})]}),e.jsx("h4",{className:"lang__h4",children:"Union и литеральные типы"}),e.jsx("pre",{className:"lang__body",children:`type Status = "loading" | "success" | "error";

let state: Status;

state = "loading"; // ✅
state = "done";    // ❌`}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Это один из самых популярных паттернов в TypeScript и React."})}),e.jsx("h4",{className:"lang__h4",children:"Проблема Union без проверки"}),e.jsx("pre",{className:"lang__body",children:`function printId(id: number | string) {
    // id.toUpperCase(); ❌
}`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Когда используется union, TypeScript разрешает обращаться",e.jsx("strong",{children:" только к общим свойствам"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Сужение Union (Narrowing)"}),e.jsx("pre",{className:"lang__body",children:`function printId(id: number | string) {
    if (typeof id === "string") {
        id.toUpperCase(); // string
    } else {
        id.toFixed();     // number
    }
}`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Для работы с union типами почти всегда используется",e.jsx("strong",{children:" сужение типов"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Intersection типы ( & )"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Intersection"})," объединяет несколько типов в"," ",e.jsx("strong",{children:"один"}),". Объект должен содержать"," ",e.jsx("strong",{children:"все свойства"}),"пересекаемых типов."]})}),e.jsx("pre",{className:"lang__body",children:`type User = {
    id: number;
    name: string;
};

type Admin = {
    role: "admin";
};

type AdminUser = User & Admin;

const admin: AdminUser = {
    id: 1,
    name: "Alex",
    role: "admin",
};`}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать Intersection"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"расширение существующих типов"}),e.jsx("li",{className:"lang__li",children:"комбинация моделей данных"}),e.jsx("li",{className:"lang__li",children:"props компонентов в React"})]}),e.jsx("h4",{className:"lang__h4",children:"Union vs Intersection"}),e.jsx("pre",{className:"lang__body",children:`// Union — ИЛИ
type A = { a: number };
type B = { b: string };

type Union = A | B;

// Intersection — И
type Intersection = A & B;`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Union"})," — значение может быть",e.jsx("em",{children:"одним из"})," типов.",e.jsx("br",{}),e.jsx("strong",{children:"Intersection"})," — значение должно",e.jsx("em",{children:"содержать всё сразу"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Частые ошибки"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Использовать union без narrowing"}),e.jsx("li",{className:"lang__li",children:"Путать union и intersection"}),e.jsx("li",{className:"lang__li",children:"Слишком большие union типы"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Union — для вариантов, Intersection — для расширения и композиции."]})]})}function Of(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"type-aliases",children:"Type Alias (Псевдонимы типов)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Type Alias"})," — это способ дать имя любому типу в TypeScript. Он используется для упрощения, переиспользования и повышения читаемости кода."]})}),e.jsx("h4",{className:"lang__h4",children:"Создание type alias"}),e.jsx("pre",{className:"lang__body",children:`type User = {
    id: number;
    name: string;
    isOnline: boolean;
};`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["После объявления alias можно использовать его",e.jsx("strong",{children:" как обычный тип"}),"."]})}),e.jsx("pre",{className:"lang__body",children:`const user: User = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}),e.jsx("h4",{className:"lang__h4",children:"Type alias для примитивов"}),e.jsx("pre",{className:"lang__body",children:`type ID = number | string;

let userId: ID;

userId = 10;     // ✅
userId = "10";   // ✅`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Alias часто используют для объединения",e.jsx("strong",{children:" union типов"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Type alias и литеральные типы"}),e.jsx("pre",{className:"lang__body",children:`type Theme = "light" | "dark";

const currentTheme: Theme = "dark";`}),e.jsx("h4",{className:"lang__h4",children:"Type alias для функций"}),e.jsx("pre",{className:"lang__body",children:`type Callback = (value: number) => void;

const logValue: Callback = (value) => {
    console.log(value);
};`}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Удобно выносить сигнатуры функций в отдельные типы."})}),e.jsx("h4",{className:"lang__h4",children:"Type alias и Intersection"}),e.jsx("pre",{className:"lang__body",children:`type User = {
    id: number;
    name: string;
};

type WithTimestamps = {
    createdAt: string;
    updatedAt: string;
};

type FullUser = User & WithTimestamps;`}),e.jsx("h4",{className:"lang__h4",children:"Type alias и Generics"}),e.jsx("pre",{className:"lang__body",children:`type ApiResponse<T> = {
    data: T;
    error: string | null;
};

type UserResponse = ApiResponse<User>;`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Type alias отлично сочетается с ",e.jsx("strong",{children:"дженериками"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Ограничения type alias"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Нельзя расширять повторным объявлением"}),e.jsx("li",{className:"lang__li",children:"Нельзя использовать implements"}),e.jsx("li",{className:"lang__li",children:"Нет декларативного merging"})]}),e.jsx("pre",{className:"lang__body",children:`type User = { name: string };
// type User = { age: number }; ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать type alias"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Union и Intersection типы"}),e.jsx("li",{className:"lang__li",children:"Литеральные типы"}),e.jsx("li",{className:"lang__li",children:"Функциональные типы"}),e.jsx("li",{className:"lang__li",children:"Дженерики"}),e.jsx("li",{className:"lang__li",children:"Utility Types"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Если тип сложный, использует union / generics или utility types — почти всегда лучше выбирать"," ",e.jsx("strong",{children:"type"}),"."]})]})}function Df(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"interfaces",children:"Interfaces (Интерфейсы)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Interface"})," — это способ описания структуры объекта в TypeScript. Он определяет, какие свойства и методы объект",e.jsx("strong",{children:"обязан иметь"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Объявление интерфейса"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    isOnline: boolean;
}`}),e.jsx("pre",{className:"lang__body",children:`const user: User = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}),e.jsx("h4",{className:"lang__h4",children:"Необязательные свойства"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    age?: number;
}`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Свойство с ",e.jsx("strong",{children:"?"})," может отсутствовать, но если присутствует — должно соответствовать типу."]})}),e.jsx("h4",{className:"lang__h4",children:"Readonly свойства"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    readonly id: number;
    name: string;
}`}),e.jsx("pre",{className:"lang__body",children:"user.id = 2; // ❌ ошибка"}),e.jsx("h4",{className:"lang__h4",children:"Методы в интерфейсе"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    greet(): string;
}`}),e.jsx("pre",{className:"lang__body",children:`const user: User = {
    id: 1,
    name: "Alex",
    greet() {
        return "Hello!";
    },
};`}),e.jsx("h4",{className:"lang__h4",children:"Расширение интерфейсов (extends)"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
}

interface Admin extends User {
    role: "admin";
}`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Интерфейсы отлично подходят для",e.jsx("strong",{children:"наследования и расширения"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Объединение интерфейсов (Declaration Merging)"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    name: string;
}

interface User {
    age: number;
}

// User = { name: string; age: number }`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Это уникальная особенность интерфейсов —",e.jsx("strong",{children:"автоматическое объединение"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Интерфейсы и классы"}),e.jsx("pre",{className:"lang__body",children:`interface Person {
    name: string;
    greet(): void;
}

class User implements Person {
    constructor(public name: string) {}

    greet() {
        console.log("Hello");
    }
}`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Классы могут ",e.jsx("strong",{children:"реализовывать интерфейсы"}),", гарантируя соблюдение контракта."]})}),e.jsx("h4",{className:"lang__h4",children:"Interface vs Type"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Interface можно расширять"}),e.jsx("li",{className:"lang__li",children:"Interface поддерживает merging"}),e.jsx("li",{className:"lang__li",children:"Type поддерживает union и intersection"}),e.jsx("li",{className:"lang__li",children:"Type мощнее для сложных типов"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Используй ",e.jsx("strong",{children:"interface"}),"для описания объектов и публичных API, а ",e.jsx("strong",{children:"type"})," — для сложных и составных типов."]})]})}function Hf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"enums",children:"Enums (Перечисления)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Enum"})," — это способ задать набор именованных констант. Они позволяют ограничить возможные значения и сделать код более читаемым."]})}),e.jsx("h4",{className:"lang__h4",children:"Числовые enum"}),e.jsx("pre",{className:"lang__body",children:`enum Status {
    Loading,
    Success,
    Error,
}

Status.Loading; // 0
Status.Success; // 1`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["По умолчанию значения enum —",e.jsx("strong",{children:"числа"}),", начиная с 0."]})}),e.jsx("h4",{className:"lang__h4",children:"Явные значения"}),e.jsx("pre",{className:"lang__body",children:`enum Status {
    Loading = 1,
    Success = 2,
    Error = 3,
}`}),e.jsx("h4",{className:"lang__h4",children:"Строковые enum"}),e.jsx("pre",{className:"lang__body",children:`enum Status {
    Loading = "loading",
    Success = "success",
    Error = "error",
}`}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Строковые enum читаемее и безопаснее, но всё равно компилируются в объект."})}),e.jsx("h4",{className:"lang__h4",children:"Использование enum"}),e.jsx("pre",{className:"lang__body",children:`function setStatus(status: Status) {
    if (status === Status.Loading) {
        console.log("Загрузка...");
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Enum в runtime"}),e.jsx("pre",{className:"lang__body",children:`console.log(Status);
// { Loading: 0, Success: 1, Error: 2 }`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Enum ",e.jsx("strong",{children:"существуют в runtime"}),", в отличие от type или interface."]})}),e.jsx("h4",{className:"lang__h4",children:"Минусы enum"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Увеличивают размер бандла"}),e.jsx("li",{className:"lang__li",children:"Менее гибкие, чем union типы"}),e.jsx("li",{className:"lang__li",children:"Сложнее tree-shaking"}),e.jsx("li",{className:"lang__li",children:"Могут вести к неожиданному поведению"})]}),e.jsx("h4",{className:"lang__h4",children:"Альтернатива: Union + const"}),e.jsx("pre",{className:"lang__body",children:`const STATUSES = {
    LOADING: "loading",
    SUCCESS: "success",
    ERROR: "error",
} as const;

type Status = typeof STATUSES[keyof typeof STATUSES];`}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Такой подход:"})}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Не добавляет runtime-кода"}),e.jsx("li",{className:"lang__li",children:"Лучше tree-shaking"}),e.jsx("li",{className:"lang__li",children:"Часто используется в React"})]}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать enum"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Когда нужен объект в runtime"}),e.jsx("li",{className:"lang__li",children:"В legacy-проектах"}),e.jsx("li",{className:"lang__li",children:"Когда enum используется на бэкенде"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Вывод:"})," В современных frontend-проектах чаще используют ",e.jsx("strong",{children:"union типы"})," или",e.jsx("strong",{children:"const + as const"}),", а enum применяют осознанно."]})]})}function wf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"functions",children:"Функции в TypeScript"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"TypeScript позволяет строго типизировать функции: параметры, возвращаемые значения и саму сигнатуру функции. Это делает код безопаснее и понятнее."})}),e.jsx("h4",{className:"lang__h4",children:"Типизация параметров"}),e.jsx("pre",{className:"lang__body",children:`function sum(a: number, b: number) {
    return a + b;
}

sum(1, 2);      // ✅
sum(1, "2");    // ❌`}),e.jsx("h4",{className:"lang__h4",children:"Тип возвращаемого значения"}),e.jsx("pre",{className:"lang__body",children:`function multiply(a: number, b: number): number {
    return a * b;
}`}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Обычно TypeScript сам выводит тип возвращаемого значения, но для публичных функций его лучше указывать явно."})}),e.jsx("h4",{className:"lang__h4",children:"Стрелочные функции"}),e.jsx("pre",{className:"lang__body",children:`const greet = (name: string): string => {
    return "Hello, " + name;
};`}),e.jsx("h4",{className:"lang__h4",children:"Void функции"}),e.jsx("pre",{className:"lang__body",children:`function logMessage(message: string): void {
    console.log(message);
}`}),e.jsx("h4",{className:"lang__h4",children:"Необязательные параметры"}),e.jsx("pre",{className:"lang__body",children:`function printName(firstName: string, lastName?: string) {
    console.log(firstName, lastName);
}`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Необязательные параметры всегда должны идти",e.jsx("strong",{children:"после обязательных"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Значения по умолчанию"}),e.jsx("pre",{className:"lang__body",children:`function setTheme(theme: string = "light") {
    console.log(theme);
}`}),e.jsx("h4",{className:"lang__h4",children:"Rest-параметры"}),e.jsx("pre",{className:"lang__body",children:`function sumAll(...numbers: number[]) {
    return numbers.reduce((a, b) => a + b, 0);
}`}),e.jsx("h4",{className:"lang__h4",children:"Функции как типы"}),e.jsx("pre",{className:"lang__body",children:`type Callback = (value: number) => void;

const handleValue: Callback = (value) => {
    console.log(value);
};`}),e.jsx("h4",{className:"lang__h4",children:"Перегрузка функций"}),e.jsx("pre",{className:"lang__body",children:`function format(value: string): string;
function format(value: number): string;
function format(value: string | number) {
    return String(value);
}`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Перегрузка позволяет описать",e.jsx("strong",{children:"несколько сигнатур"}),"для одной функции."]})}),e.jsx("h4",{className:"lang__h4",children:"this в функциях"}),e.jsx("pre",{className:"lang__body",children:`function sayHello(this: { name: string }) {
    console.log(this.name);
}`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["В TypeScript можно явно типизировать контекст"," ",e.jsx("strong",{children:"this"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Когда типизировать явно"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Публичные API"}),e.jsx("li",{className:"lang__li",children:"Callback-функции"}),e.jsx("li",{className:"lang__li",children:"Сложная бизнес-логика"}),e.jsx("li",{className:"lang__li",children:"Экспортируемые функции"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Типизируй входные данные функций всегда, а возвращаемое значение — когда функция используется извне."]})]})}function zf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"objects",children:"Объекты в TypeScript"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["В TypeScript объекты можно типизировать с помощью",e.jsx("strong",{children:" type alias"})," или ",e.jsx("strong",{children:"interface"}),". Это помогает избежать ошибок и сделать код понятным."]})}),e.jsx("h4",{className:"lang__h4",children:"Типизация объекта"}),e.jsx("pre",{className:"lang__body",children:`const user: { id: number; name: string; isOnline: boolean } = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}),e.jsx("h4",{className:"lang__h4",children:"Type alias для объектов"}),e.jsx("pre",{className:"lang__body",children:`type User = {
    id: number;
    name: string;
    isOnline: boolean;
};

const user: User = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}),e.jsx("h4",{className:"lang__h4",children:"Interface для объектов"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    isOnline: boolean;
}

const user: User = {
    id: 1,
    name: "Alex",
    isOnline: true,
};`}),e.jsx("h4",{className:"lang__h4",children:"Необязательные свойства"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    age?: number;
}

const user: User = {
    id: 1,
    name: "Alex",
}; // ✅ age может отсутствовать`}),e.jsx("h4",{className:"lang__h4",children:"Readonly свойства"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    readonly id: number;
    name: string;
}

const user: User = { id: 1, name: "Alex" };
user.id = 2; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Объект с индексными подтипами"}),e.jsx("pre",{className:"lang__body",children:`interface Scores {
    [key: string]: number;
}

const playerScores: Scores = {
    alice: 10,
    bob: 15,
};`}),e.jsx("h4",{className:"lang__h4",children:"Nested объекты"}),e.jsx("pre",{className:"lang__body",children:`interface Address {
    street: string;
    city: string;
}

interface User {
    id: number;
    name: string;
    address: Address;
}

const user: User = {
    id: 1,
    name: "Alex",
    address: {
        street: "Main St",
        city: "NY",
    },
};`}),e.jsx("h4",{className:"lang__h4",children:"Объединение объектов (Intersection)"}),e.jsx("pre",{className:"lang__body",children:`type User = {
    id: number;
    name: string;
};

type Timestamps = {
    createdAt: string;
    updatedAt: string;
};

type FullUser = User & Timestamps;

const user: FullUser = {
    id: 1,
    name: "Alex",
    createdAt: "2026-01-15",
    updatedAt: "2026-01-15",
};`}),e.jsx("h4",{className:"lang__h4",children:"Объект как параметр функции"}),e.jsx("pre",{className:"lang__body",children:`function printUser(user: User) {
    console.log(user.name, user.id);
}

printUser({ id: 1, name: "Alex" });`}),e.jsx("h4",{className:"lang__h4",children:"Когда типизировать объект явно"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Объекты с внешнего API"}),e.jsx("li",{className:"lang__li",children:"Сложные структуры данных"}),e.jsx("li",{className:"lang__li",children:"Nested объекты и массивы"}),e.jsx("li",{className:"lang__li",children:"Poco объекты для React props"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Для объектов выбирай либо"," ",e.jsx("strong",{children:"interface"}),"(для публичных API и наследования), либо"," ",e.jsx("strong",{children:"type alias"}),"(для union, intersection или generics)."]})]})}function Bf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"arrays-tuples",children:"Массивы и кортежи (Arrays & Tuples)"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"TypeScript позволяет строго типизировать коллекции: массивы и кортежи. Это предотвращает ошибки при доступе к элементам и упрощает работу с данными."})}),e.jsx("h4",{className:"lang__h4",children:"Массивы"}),e.jsx("pre",{className:"lang__body",children:`const numbers: number[] = [1, 2, 3];
const strings: string[] = ["a", "b", "c"];
const booleans: boolean[] = [true, false];`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Массивы можно типизировать через ",e.jsx("strong",{children:"[]"})," или через ",e.jsx("strong",{children:"Array<type>"}),"."]})}),e.jsx("pre",{className:"lang__body",children:"const numbers: Array<number> = [1, 2, 3];"}),e.jsx("h4",{className:"lang__h4",children:"Union в массивах"}),e.jsx("pre",{className:"lang__body",children:'const values: (number | string)[] = [1, "two", 3];'}),e.jsx("h4",{className:"lang__h4",children:"Кортежи (Tuples)"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Кортежи — это массивы с фиксированной длиной и определёнными типами элементов."})}),e.jsx("pre",{className:"lang__body",children:'const user: [number, string, boolean] = [1, "Alex", true];'}),e.jsx("h4",{className:"lang__h4",children:"Часто используемые операции с кортежами"}),e.jsx("pre",{className:"lang__body",children:`const point: [number, number] = [10, 20];

const x = point[0]; // number
const y = point[1]; // number

point.push(30);     // ✅ (не строгая проверка push в TS)
point[2];           // number | undefined`}),e.jsx("h4",{className:"lang__h4",children:"Readonly массивы и кортежи"}),e.jsx("pre",{className:"lang__body",children:`const numbers: readonly number[] = [1, 2, 3];
numbers.push(4); // ❌ ошибка

const tuple: readonly [number, string] = [1, "Alex"];
tuple[0] = 2;    // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Массивы объектов"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
}

const users: User[] = [
    { id: 1, name: "Alex" },
    { id: 2, name: "Maria" },
];`}),e.jsx("h4",{className:"lang__h4",children:"Tuple с объектами"}),e.jsx("pre",{className:"lang__body",children:`type UserTuple = [number, string, boolean];

const user1: UserTuple = [1, "Alex", true];`}),e.jsx("h4",{className:"lang__h4",children:"Деструктуризация кортежей"}),e.jsx("pre",{className:"lang__body",children:`const point: [number, number] = [10, 20];
const [x, y] = point;`}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать массивы vs кортежи"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Массивы — для однотипных данных"}),e.jsx("li",{className:"lang__li",children:"Кортежи — для фиксированных структур (например, координаты, пары значений)"}),e.jsx("li",{className:"lang__li",children:"Readonly массивы — для неизменяемых коллекций"}),e.jsx("li",{className:"lang__li",children:"Tuple с union — удобно для разных типов на фиксированных позициях"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Кортежи удобны для функций, которые возвращают несколько значений фиксированного типа."]})]})}function Lf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"literal-types",children:"Литеральные типы (Literal Types)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Literal Types"})," — это типы, которые ограничены",e.jsx("strong",{children:" конкретным значением"})," вместо общего типа. Они позволяют создавать более строгую типизацию."]})}),e.jsx("h4",{className:"lang__h4",children:"Строковые литералы"}),e.jsx("pre",{className:"lang__body",children:`let direction: "left" | "right";

direction = "left";  // ✅
direction = "right"; // ✅
direction = "up";    // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Числовые литералы"}),e.jsx("pre",{className:"lang__body",children:`let quantity: 1 | 2 | 3;

quantity = 2; // ✅
quantity = 5; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Булевы литералы"}),e.jsx("pre",{className:"lang__body",children:`let isVisible: true;

isVisible = true;  // ✅
isVisible = false; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Литеральные типы с union"}),e.jsx("pre",{className:"lang__body",children:`type Status = "loading" | "success" | "error";

let state: Status;

state = "loading"; // ✅
state = "done";    // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Использование с const"}),e.jsx("pre",{className:"lang__body",children:`const theme = "dark";
// theme: "dark" (литеральный тип)

let currentTheme: "light" | "dark" = theme; // ✅`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Если переменная объявлена с ",e.jsx("strong",{children:"const"}),", TypeScript выводит её литеральный тип."]})}),e.jsx("h4",{className:"lang__h4",children:"Функции с literal types"}),e.jsx("pre",{className:"lang__body",children:`function setDirection(dir: "left" | "right") {
    console.log("Move", dir);
}

setDirection("left");  // ✅
setDirection("up");    // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Типизация через type alias"}),e.jsx("pre",{className:"lang__body",children:`type Theme = "light" | "dark";

function setTheme(theme: Theme) {
    console.log(theme);
}

setTheme("dark");  // ✅
setTheme("blue");  // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Комбинация literal + union"}),e.jsx("pre",{className:"lang__body",children:`type Status = "pending" | "done" | 0 | 1;

let value: Status;

value = "done"; // ✅
value = 1;      // ✅
value = 2;      // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества literal types"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Строгая типизация конкретных значений"}),e.jsx("li",{className:"lang__li",children:"Отсутствие magic strings / чисел"}),e.jsx("li",{className:"lang__li",children:"Совместимость с union и type alias"}),e.jsx("li",{className:"lang__li",children:"Безопасный API для функций и компонентов"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Используй literal types для статичных значений, флагов, состояний и параметров функций."]})]})}function kf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"generics",children:"Дженерики (Generics)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Generics"})," позволяют создавать функции, интерфейсы и типы, которые работают с разными типами данных, сохраняя строгую типизацию."]})}),e.jsx("h4",{className:"lang__h4",children:"Простая generic функция"}),e.jsx("pre",{className:"lang__body",children:`function identity<T>(value: T): T {
    return value;
}

const num = identity<number>(42);
const str = identity<string>("hello");`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"T"})," — это параметр типа. Он может называться любым идентификатором."]})}),e.jsx("h4",{className:"lang__h4",children:"Generic с type inference"}),e.jsx("pre",{className:"lang__body",children:`function identity<T>(value: T): T {
    return value;
}

const num = identity(42);    // TS сам выводит T = number
const str = identity("hi");  // T = string`}),e.jsx("h4",{className:"lang__h4",children:"Generic в интерфейсах"}),e.jsx("pre",{className:"lang__body",children:`interface ApiResponse<T> {
    data: T;
    error: string | null;
}

const response: ApiResponse<{ id: number; name: string }> = {
    data: { id: 1, name: "Alex" },
    error: null,
};`}),e.jsx("h4",{className:"lang__h4",children:"Generic в type alias"}),e.jsx("pre",{className:"lang__body",children:`type Box<T> = {
    value: T;
};

const box: Box<number> = { value: 100 };`}),e.jsx("h4",{className:"lang__h4",children:"Generic с несколькими параметрами"}),e.jsx("pre",{className:"lang__body",children:`function merge<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const result = merge({ id: 1 }, { name: "Alex" });
// result: { id: number; name: string }`}),e.jsx("h4",{className:"lang__h4",children:"Ограничения generic (extends)"}),e.jsx("pre",{className:"lang__body",children:`function getLength<T extends { length: number }>(value: T) {
    return value.length;
}

getLength([1,2,3]);      // ✅ 3
getLength("hello");       // ✅ 5
getLength(10);            // ❌ ошибка`}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Ограничения позволяют работать только с типами, у которых есть определённые свойства или методы."})}),e.jsx("h4",{className:"lang__h4",children:"Generic в классах"}),e.jsx("pre",{className:"lang__body",children:`class Box<T> {
    value: T;
    constructor(value: T) {
        this.value = value;
    }

    getValue(): T {
        return this.value;
    }
}

const numBox = new Box<number>(123);
const strBox = new Box<string>("hello");`}),e.jsx("h4",{className:"lang__h4",children:"Generic в React компонентах"}),e.jsx("pre",{className:"lang__body",children:`type ListProps<T> = {
    items: T[];
    renderItem: (item: T) => JSX.Element;
};

function List<T>({ items, renderItem }: ListProps<T>) {
    return <>{items.map(renderItem)}</>;
}

// Использование
<List items={[1,2,3]} renderItem={n => <div>{n}</div>} />`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества generics"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Повторное использование кода"}),e.jsx("li",{className:"lang__li",children:"Строгая типизация для любых типов"}),e.jsx("li",{className:"lang__li",children:"Снижение дублирования type alias / интерфейсов"}),e.jsx("li",{className:"lang__li",children:"Совместимость с React, API, Redux"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Используй generics всегда, когда функция, класс или компонент должны быть независимыми от конкретного типа, но при этом строго типизированными."]})]})}function Gf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"utility-types",children:"Utility Types (Встроенные утилиты TypeScript)"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"TypeScript предоставляет встроенные типы-утилиты, которые помогают трансформировать существующие типы. Это сокращает дублирование кода и повышает читаемость."})}),e.jsx("h4",{className:"lang__h4",children:"Partial<T>"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    age: number;
}

const updateUser: Partial<User> = {
    name: "Alex",
}; // все свойства необязательны`}),e.jsx("h4",{className:"lang__h4",children:"Required<T>"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id?: number;
    name?: string;
}

const user: Required<User> = {
    id: 1,
    name: "Alex",
}; // все свойства обязательны`}),e.jsx("h4",{className:"lang__h4",children:"Readonly<T>"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
}

const user: Readonly<User> = { id: 1, name: "Alex" };
user.id = 2; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Pick<T, K>"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    age: number;
}

type UserPreview = Pick<User, "id" | "name">;

const preview: UserPreview = {
    id: 1,
    name: "Alex",
};`}),e.jsx("h4",{className:"lang__h4",children:"Omit<T, K>"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    age: number;
}

type UserWithoutAge = Omit<User, "age">;

const user: UserWithoutAge = {
    id: 1,
    name: "Alex",
};`}),e.jsx("h4",{className:"lang__h4",children:"Record<K, T>"}),e.jsx("pre",{className:"lang__body",children:`type Roles = "admin" | "user" | "guest";

const permissions: Record<Roles, string[]> = {
    admin: ["read", "write", "delete"],
    user: ["read"],
    guest: [],
};`}),e.jsx("h4",{className:"lang__h4",children:"Exclude<T, U>"}),e.jsx("pre",{className:"lang__body",children:`type Status = "loading" | "success" | "error";

type NonErrorStatus = Exclude<Status, "error">;
// "loading" | "success"`}),e.jsx("h4",{className:"lang__h4",children:"Extract<T, U>"}),e.jsx("pre",{className:"lang__body",children:`type Status = "loading" | "success" | "error";

type ErrorStatus = Extract<Status, "error" | "loading">;
// "loading" | "error"`}),e.jsx("h4",{className:"lang__h4",children:"NonNullable<T>"}),e.jsx("pre",{className:"lang__body",children:`type User = string | null | undefined;

type CleanUser = NonNullable<User>;
// string`}),e.jsx("h4",{className:"lang__h4",children:"ReturnType<T>"}),e.jsx("pre",{className:"lang__body",children:`function getUser() {
    return { id: 1, name: "Alex" };
}

type UserType = ReturnType<typeof getUser>;
// { id: number; name: string }`}),e.jsx("h4",{className:"lang__h4",children:"Parameters<T>"}),e.jsx("pre",{className:"lang__body",children:`function log(message: string, level: number) {}

type Params = Parameters<typeof log>;
// [string, number]`}),e.jsx("h4",{className:"lang__h4",children:"Partial + Generics"}),e.jsx("pre",{className:"lang__body",children:`function updateObject<T>(obj: T, fields: Partial<T>): T {
    return { ...obj, ...fields };
}

const user = { id: 1, name: "Alex", age: 25 };
const updated = updateObject(user, { age: 26 });`}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать Utility Types"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Для обновления объектов (Partial)"}),e.jsx("li",{className:"lang__li",children:"Для создания API типов (Pick/Omit/Record)"}),e.jsx("li",{className:"lang__li",children:"Для работы с optional/nullable свойствами"}),e.jsx("li",{className:"lang__li",children:"Для реиспользования существующих интерфейсов"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Utility Types делают код компактным, читаемым и безопасным. Часто комбинируются с Generics."]})]})}function qf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"narrowing",children:"Narrowing / Type Guards (Сужение типов)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Narrowing"})," — это процесс, когда TypeScript уточняет (сужает) тип переменной в определённом блоке кода. Это особенно важно для",e.jsx("strong",{children:"union types"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Простое сужение через typeof"}),e.jsx("pre",{className:"lang__body",children:`function printValue(value: string | number) {
    if (typeof value === "string") {
        console.log("String:", value.toUpperCase());
    } else {
        console.log("Number:", value.toFixed(2));
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Сужение через instanceof"}),e.jsx("pre",{className:"lang__body",children:`class User {
    name: string;
    constructor(name: string) { this.name = name; }
}

class Admin extends User {
    role: string;
    constructor(name: string, role: string) {
        super(name);
        this.role = role;
    }
}

function printUser(u: User) {
    if (u instanceof Admin) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Сужение через проверку наличия свойства (in)"}),e.jsx("pre",{className:"lang__body",children:`interface User { name: string }
interface Admin { name: string; role: string }

function print(u: User | Admin) {
    if ("role" in u) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Сужение через литеральные типы"}),e.jsx("pre",{className:"lang__body",children:`type Status = "loading" | "success" | "error";

function handleStatus(s: Status) {
    if (s === "loading") {
        console.log("Loading...");
    } else if (s === "success") {
        console.log("Success!");
    } else {
        console.log("Error!");
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Пользовательские type guards"}),e.jsx("pre",{className:"lang__body",children:`interface User { name: string }
interface Admin { name: string; role: string }

function isAdmin(u: User | Admin): u is Admin {
    return (u as Admin).role !== undefined;
}

function print(u: User | Admin) {
    if (isAdmin(u)) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Narrowing через условие truthy/falsy"}),e.jsx("pre",{className:"lang__body",children:`function greet(name: string | null) {
    if (name) {
        console.log("Hello", name);
    } else {
        console.log("Hello, guest");
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Narrowing через switch"}),e.jsx("pre",{className:"lang__body",children:`type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(shape: Shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.size ** 2;
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества Narrowing"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Безопасная работа с union types"}),e.jsx("li",{className:"lang__li",children:"Минимизация ошибок доступа к свойствам"}),e.jsx("li",{className:"lang__li",children:"Чистый и читаемый код"}),e.jsx("li",{className:"lang__li",children:"Позволяет писать кастомные type guards"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Всегда уточняй тип переменной перед обращением к свойствам или вызовом методов, особенно для union типов."]})]})}function Yf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"type-guards",children:"Type Guards (Проверка типов)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Type Guards"})," — это конструкции и функции, которые помогают TypeScript точно определить тип переменной в блоке кода. Они позволяют безопасно работать с union types и сложными объектами."]})}),e.jsx("h4",{className:"lang__h4",children:"Проверка через typeof"}),e.jsx("pre",{className:"lang__body",children:`function print(value: string | number) {
    if (typeof value === "string") {
        console.log("String:", value.toUpperCase());
    } else {
        console.log("Number:", value.toFixed(2));
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Проверка через instanceof"}),e.jsx("pre",{className:"lang__body",children:`class User { name: string = ""; }
class Admin extends User { role: string = ""; }

function check(u: User | Admin) {
    if (u instanceof Admin) {
        console.log(u.role);
    } else {
        console.log(u.name);
    }
}`}),e.jsx("h4",{className:"lang__h4",children:'Проверка через "in"'}),e.jsx("pre",{className:"lang__body",children:`interface User { name: string }
interface Admin { name: string; role: string }

function check(u: User | Admin) {
    if ("role" in u) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Пользовательские type guards"}),e.jsx("pre",{className:"lang__body",children:`interface User { name: string }
interface Admin { name: string; role: string }

function isAdmin(u: User | Admin): u is Admin {
    return (u as Admin).role !== undefined;
}

function check(u: User | Admin) {
    if (isAdmin(u)) {
        console.log("Admin role:", u.role);
    } else {
        console.log("User name:", u.name);
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Сужение через литеральные типы"}),e.jsx("pre",{className:"lang__body",children:`type Status = "loading" | "success" | "error";

function handleStatus(s: Status) {
    if (s === "loading") {
        console.log("Loading...");
    } else if (s === "success") {
        console.log("Success!");
    } else {
        console.log("Error!");
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Сужение через null / undefined"}),e.jsx("pre",{className:"lang__body",children:`function greet(name: string | null) {
    if (name != null) {
        console.log("Hello", name);
    } else {
        console.log("Hello, guest");
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Сужение через массивы / объекты"}),e.jsx("pre",{className:"lang__body",children:`function process(input: string | string[]) {
    if (Array.isArray(input)) {
        console.log("Array length:", input.length);
    } else {
        console.log("String length:", input.length);
    }
}`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества Type Guards"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Позволяют безопасно работать с union types"}),e.jsx("li",{className:"lang__li",children:"Устраняют ошибки доступа к свойствам"}),e.jsx("li",{className:"lang__li",children:"Дают гибкость для кастомных проверок"}),e.jsx("li",{className:"lang__li",children:"Используются в функциях, классах, React props и API"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Используй встроенные проверки (typeof, instanceof, in) для простых случаев и пользовательские type guards для сложных объектов и union типов."]})]})}function Xf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"classes",children:"Классы (Classes)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["В TypeScript классы работают так же, как в JavaScript, но добавляются",e.jsxs("strong",{children:[" ","типизация, модификаторы доступа и readonly свойства"]}),". Это делает объектно-ориентированное программирование безопаснее."]})}),e.jsx("h4",{className:"lang__h4",children:"Простой класс"}),e.jsx("pre",{className:"lang__body",children:`class User {
    id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    greet() {
        console.log("Hello", this.name);
    }
}

const user = new User(1, "Alex");
user.greet(); // Hello Alex`}),e.jsx("h4",{className:"lang__h4",children:"Модификаторы доступа"}),e.jsx("pre",{className:"lang__body",children:`class User {
    public name: string;
    private id: number;
    protected role: string;

    constructor(id: number, name: string, role: string) {
        this.id = id;
        this.name = name;
        this.role = role;
    }

    getId() {
        return this.id; // доступно внутри класса
    }
}

const user = new User(1, "Alex", "admin");
console.log(user.name); // ✅ public
console.log(user.id);   // ❌ private
console.log(user.role); // ❌ protected`}),e.jsx("h4",{className:"lang__h4",children:"Readonly свойства"}),e.jsx("pre",{className:"lang__body",children:`class User {
    readonly id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }
}

const user = new User(1, "Alex");
user.id = 2; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Сокращённая запись в конструкторе"}),e.jsx("pre",{className:"lang__body",children:`class User {
    constructor(
        public id: number,
        public name: string,
        private role: string
    ) {}

    getRole() {
        return this.role;
    }
}

const user = new User(1, "Alex", "admin");`}),e.jsx("h4",{className:"lang__h4",children:"Наследование"}),e.jsx("pre",{className:"lang__body",children:`class Person {
    name: string;
    constructor(name: string) {
        this.name = name;
    }

    greet() {
        console.log("Hello", this.name);
    }
}

class Admin extends Person {
    role: string;

    constructor(name: string, role: string) {
        super(name);
        this.role = role;
    }

    showRole() {
        console.log(this.role);
    }
}

const admin = new Admin("Alex", "admin");
admin.greet();     // Hello Alex
admin.showRole();  // admin`}),e.jsx("h4",{className:"lang__h4",children:"Абстрактные классы"}),e.jsx("pre",{className:"lang__body",children:`abstract class Animal {
    abstract makeSound(): void;

    move() {
        console.log("Moving...");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Woof!");
    }
}

const dog = new Dog();
dog.makeSound(); // Woof!
dog.move();      // Moving...`}),e.jsx("h4",{className:"lang__h4",children:"Статические свойства и методы"}),e.jsx("pre",{className:"lang__body",children:`class Helper {
    static version = "1.0";

    static log(message: string) {
        console.log(message);
    }
}

console.log(Helper.version); // 1.0
Helper.log("Hello");          // Hello`}),e.jsx("h4",{className:"lang__h4",children:"Generic классы"}),e.jsx("pre",{className:"lang__body",children:`class Box<T> {
    value: T;
    constructor(value: T) {
        this.value = value;
    }

    getValue(): T {
        return this.value;
    }
}

const numBox = new Box<number>(123);
const strBox = new Box<string>("hello");`}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать классы"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Когда нужны объекты с методами и состоянием"}),e.jsx("li",{className:"lang__li",children:"Для наследования и полиморфизма"}),e.jsx("li",{className:"lang__li",children:"Для абстрактных базовых классов и интерфейсов"}),e.jsx("li",{className:"lang__li",children:"Для Generic структур"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," В TypeScript классы часто комбинируют с интерфейсами и generics для безопасного, расширяемого OOP-кода."]})]})}function Vf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"readonly",children:"Readonly (Неизменяемые свойства)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Readonly"})," — это модификатор, который делает свойства объектов или массивов"," ",e.jsx("strong",{children:"только для чтения"}),". Любая попытка изменения приведёт к ошибке на этапе компиляции."]})}),e.jsx("h4",{className:"lang__h4",children:"Readonly свойства объектов"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    readonly id: number;
    name: string;
}

const user: User = { id: 1, name: "Alex" };
user.name = "Maria"; // ✅ можно изменить
user.id = 2;         // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Readonly массивы"}),e.jsx("pre",{className:"lang__body",children:`const numbers: readonly number[] = [1, 2, 3];

numbers.push(4);    // ❌ ошибка
numbers[0] = 10;    // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Readonly с type alias"}),e.jsx("pre",{className:"lang__body",children:`type Point = readonly [number, number];

const point: Point = [10, 20];
point[0] = 30; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Readonly + Generic"}),e.jsx("pre",{className:"lang__body",children:`function freezeArray<T>(arr: T[]): ReadonlyArray<T> {
    return arr;
}

const nums = freezeArray([1,2,3]);
nums[0] = 10; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Readonly vs const"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"const"})," защищает саму переменную от переназначения, а ",e.jsx("strong",{children:"readonly"})," — свойства объекта или элементы массива."]})}),e.jsx("pre",{className:"lang__body",children:`const obj = { id: 1, name: "Alex" };
obj = { id: 2, name: "Maria" }; // ❌ const не позволяет переназначить

interface User {
    readonly id: number;
    name: string;
}

const user: User = { id: 1, name: "Alex" };
user.id = 2; // ❌ readonly запрещает изменение свойства`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества использования Readonly"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Предотвращает случайное изменение данных"}),e.jsx("li",{className:"lang__li",children:"Повышает предсказуемость кода"}),e.jsx("li",{className:"lang__li",children:"Работает с объектами, массивами и кортежами"}),e.jsx("li",{className:"lang__li",children:"Отлично сочетается с Generic и Utility Types"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Используйте readonly всегда, когда объект или массив не должен изменяться после создания, особенно для props, state и конфигураций."]})]})}function Qf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"keyof",children:"keyof (Ключи объекта как тип)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"keyof"})," — оператор TypeScript, который возвращает union всех ключей объекта как литеральные типы. Очень полезен для безопасного доступа к свойствам объектов."]})}),e.jsx("h4",{className:"lang__h4",children:"Простой пример"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    age: number;
}

type UserKeys = keyof User;
// "id" | "name" | "age"`}),e.jsx("h4",{className:"lang__h4",children:"Использование keyof с Generic"}),e.jsx("pre",{className:"lang__body",children:`function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const user = { id: 1, name: "Alex", age: 25 };

const name = getProp(user, "name"); // тип string
const age = getProp(user, "age");   // тип number
// const error = getProp(user, "role"); // ❌ ошибка: "role" нет в ключах User`}),e.jsx("h4",{className:"lang__h4",children:"Keyof с union типов объектов"}),e.jsx("pre",{className:"lang__body",children:`type A = { id: number; name: string };
type B = { age: number; name: string };

type Keys = keyof A | keyof B;
// "id" | "name" | "age"`}),e.jsx("h4",{className:"lang__h4",children:"Keyof с keyof typeof"}),e.jsx("pre",{className:"lang__body",children:`const ROLES = {
    ADMIN: "admin",
    USER: "user",
    GUEST: "guest"
} as const;

type Role = keyof typeof ROLES;
// "ADMIN" | "USER" | "GUEST"`}),e.jsx("h4",{className:"lang__h4",children:"Применение в Utility Types"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"keyof"})," используется внутри встроенных утилит TypeScript:"]})}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Pick<T, K extends keyof T>"}),e.jsx("li",{className:"lang__li",children:"Omit<T, K extends keyof T>"}),e.jsx("li",{className:"lang__li",children:"Record<K extends keyof any, T>"})]}),e.jsx("h4",{className:"lang__h4",children:"Безопасный доступ к объекту через keyof"}),e.jsx("pre",{className:"lang__body",children:`function updateObject<T, K extends keyof T>(obj: T, key: K, value: T[K]) {
    obj[key] = value;
}

const user = { id: 1, name: "Alex", age: 25 };
updateObject(user, "name", "Maria"); // ✅
updateObject(user, "id", 2);         // ✅
// updateObject(user, "role", "admin"); // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества использования keyof"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Безопасный доступ к ключам объекта"}),e.jsx("li",{className:"lang__li",children:"Комбинируется с Generics для гибких функций"}),e.jsx("li",{className:"lang__li",children:"Основа многих Utility Types"}),e.jsx("li",{className:"lang__li",children:"Снижает количество магических строк в коде"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Используй ",e.jsx("strong",{children:"keyof"})," ","вместе с Generic-функциями и типами, чтобы получить строгую проверку ключей объектов."]})]})}function Jf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"index-signature",children:"Index Signature (Индексная сигнатура)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Index Signature"})," позволяет описывать объекты с динамическими ключами, когда точные имена ключей неизвестны заранее. Это особенно полезно для словарей, мапов и динамических свойств."]})}),e.jsx("h4",{className:"lang__h4",children:"Простой пример"}),e.jsx("pre",{className:"lang__body",children:`interface Dictionary {
    [key: string]: string;
}

const dict: Dictionary = {};
dict["hello"] = "world";
dict["foo"] = "bar";`}),e.jsx("h4",{className:"lang__h4",children:"Ограничение типов значений"}),e.jsx("pre",{className:"lang__body",children:`interface NumberDictionary {
    [key: string]: number;
}

const scores: NumberDictionary = {};
scores["Alice"] = 10;
scores["Bob"] = 20;
// scores["Charlie"] = "high"; // ❌ ошибка, только number`}),e.jsx("h4",{className:"lang__h4",children:"Ограничение типов ключей"}),e.jsx("pre",{className:"lang__body",children:`interface Flags {
    [key: "isOn" | "isOff"]: boolean;
}

const flags: Flags = {
    isOn: true,
    isOff: false,
};
// flags["other"] = true; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Index Signature + другие свойства"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    [key: string]: string | number; // динамические ключи
}

const user: User = {
    id: 1,
    name: "Alex",
    age: 25,
    role: "admin"
};`}),e.jsx("h4",{className:"lang__h4",children:"Readonly Index Signature"}),e.jsx("pre",{className:"lang__body",children:`interface ReadonlyDict {
    readonly [key: string]: number;
}

const scores: ReadonlyDict = { Alice: 10 };
scores["Alice"] = 20; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Использование с Generic"}),e.jsx("pre",{className:"lang__body",children:`interface GenericDict<T> {
    [key: string]: T;
}

const stringDict: GenericDict<string> = { a: "hello", b: "world" };
const numberDict: GenericDict<number> = { x: 1, y: 2 };`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества Index Signature"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Позволяет описывать динамические ключи объектов"}),e.jsx("li",{className:"lang__li",children:"Поддерживает строго типизированные значения"}),e.jsx("li",{className:"lang__li",children:"Можно комбинировать с обычными свойствами"}),e.jsx("li",{className:"lang__li",children:"Работает с readonly и Generic для гибкости"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Используй индексные сигнатуры для словарей, динамических объектов и любых структур, где ключи заранее неизвестны."]})]})}function Zf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"mapped-types",children:"Mapped Types (Отображаемые типы)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Mapped Types"}),' позволяют создавать новые типы на основе существующих, "проходя" по всем ключам исходного типа. Часто используются вместе с ',e.jsx("strong",{children:"keyof"})," и Utility Types."]})}),e.jsx("h4",{className:"lang__h4",children:"Простой пример"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    age: number;
}

// делаем все свойства readonly
type ReadonlyUser = {
    readonly [K in keyof User]: User[K];
};

const user: ReadonlyUser = { id: 1, name: "Alex", age: 25 };
// user.id = 2; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Сделать все свойства optional"}),e.jsx("pre",{className:"lang__body",children:`type PartialUser = {
    [K in keyof User]?: User[K];
};

const partial: PartialUser = { name: "Maria" }; // ✅ остальные свойства необязательны`}),e.jsx("h4",{className:"lang__h4",children:"Generic Mapped Type"}),e.jsx("pre",{className:"lang__body",children:`type ReadonlyType<T> = {
    readonly [K in keyof T]: T[K];
};

type ReadonlyUserGeneric = ReadonlyType<User>;`}),e.jsx("h4",{className:"lang__h4",children:"Комбинирование с keyof и union types"}),e.jsx("pre",{className:"lang__body",children:`type OptionsFlags<T> = {
    [K in keyof T]: boolean;
};

type UserFlags = OptionsFlags<User>;
// { id: boolean; name: boolean; age: boolean }`}),e.jsx("h4",{className:"lang__h4",children:"Удаление или переименование свойств"}),e.jsx("pre",{className:"lang__body",children:`type RenameAge<T> = {
    [K in keyof T as K extends "age" ? "years" : K]: T[K];
};

type UserRenamed = RenameAge<User>;
// { id: number; name: string; years: number }`}),e.jsx("h4",{className:"lang__h4",children:"Mapped Types с readonly и optional одновременно"}),e.jsx("pre",{className:"lang__body",children:`type ReadonlyPartial<T> = {
    readonly [K in keyof T]?: T[K];
};

const rp: ReadonlyPartial<User> = { name: "Alex" };
// rp.id = 10; // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"Utility Types через Mapped Types"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Встроенные типы TypeScript, такие как:"})}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Partial<T>"})," — делает все свойства необязательными"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Readonly<T>"})," — делает все свойства readonly"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Pick<T, K>"})," — выбирает подмножество свойств"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Record<K, T>"})," — создаёт тип с ключами K и значениями T"]})]}),e.jsx("h4",{className:"lang__h4",children:"Преимущества Mapped Types"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Позволяют создавать новые типы на основе существующих"}),e.jsx("li",{className:"lang__li",children:"Мощный инструмент для Generic и Utility Types"}),e.jsx("li",{className:"lang__li",children:"Позволяют переименовывать, делать свойства readonly или optional"}),e.jsx("li",{className:"lang__li",children:"Повышают читаемость и повторное использование кода"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Используйте Mapped Types для динамического создания типов, особенно при работе с API, формами и конфигурациями."]})]})}function Kf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"conditional-types",children:"Conditional Types (Условные типы)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Conditional Types"})," позволяют выбирать один тип или другой в зависимости от условия. Синтаксис:"]})}),e.jsx("pre",{className:"lang__body",children:"T extends U ? X : Y"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Если ",e.jsx("strong",{children:"T"})," является подтипом ",e.jsx("strong",{children:"U"}),", возвращается ",e.jsx("strong",{children:"X"}),", иначе ",e.jsx("strong",{children:"Y"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Простой пример"}),e.jsx("pre",{className:"lang__body",children:`type CheckString<T> = T extends string ? "yes" : "no";

type A = CheckString<string>; // "yes"
type B = CheckString<number>; // "no"`}),e.jsx("h4",{className:"lang__h4",children:"Использование с Generic"}),e.jsx("pre",{className:"lang__body",children:`function process<T>(value: T): T extends string ? string : number {
    return (typeof value === "string" ? value.toUpperCase() : 0) as any;
}

const str = process("hello"); // string
const num = process(123);     // number`}),e.jsx("h4",{className:"lang__h4",children:"Conditional Types + keyof"}),e.jsx("pre",{className:"lang__body",children:`type User = { id: number; name: string; active: boolean };

type StringKeys<T> = {
    [K in keyof T]: T[K] extends string ? K : never
}[keyof T];

type UserStringKeys = StringKeys<User>; // "name"`}),e.jsx("h4",{className:"lang__h4",children:"Exclude / Extract через Conditional Types"}),e.jsx("pre",{className:"lang__body",children:`type Status = "loading" | "success" | "error";

// Exclude реализован как условный тип
type NonErrorStatus = Exclude<Status, "error">; // "loading" | "success"

// Extract реализован как условный тип
type ErrorStatus = Extract<Status, "error" | "loading">; // "loading" | "error"`}),e.jsx("h4",{className:"lang__h4",children:"Conditional Types с Generic и массивами"}),e.jsx("pre",{className:"lang__body",children:`type ElementType<T> = T extends (infer U)[] ? U : T;

type A = ElementType<number[]>; // number
type B = ElementType<string>;   // string`}),e.jsx("h4",{className:"lang__h4",children:"Distributive Conditional Types"}),e.jsx("pre",{className:"lang__body",children:`type ToArray<T> = T extends any ? T[] : never;

type A = ToArray<string | number>; // string[] | number[]`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества Conditional Types"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Позволяют строить сложные типы на основе условий"}),e.jsx("li",{className:"lang__li",children:"Основа для большинства Utility Types TypeScript"}),e.jsx("li",{className:"lang__li",children:"Позволяют безопасно работать с Generics и union types"}),e.jsx("li",{className:"lang__li",children:"Снижают дублирование и повышают читаемость кода"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Conditional Types идеально подходят для создания универсальных и безопасных типов, особенно в библиотеках, API и Generic-функциях."]})]})}function Pf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"modules",children:"Modules (Модули)"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"В TypeScript модули помогают организовать код, разделяя его на отдельные файлы. Модуль — это любой файл, который экспортирует что-то и/или импортирует что-то."})}),e.jsx("h4",{className:"lang__h4",children:"Экспорт переменных, функций, классов"}),e.jsx("pre",{className:"lang__body",children:`// user.ts
export const name = "Alex";

export function greet() {
    console.log("Hello", name);
}

export class User {
    constructor(public id: number, public name: string) {}
}`}),e.jsx("h4",{className:"lang__h4",children:"Импорт из другого модуля"}),e.jsx("pre",{className:"lang__body",children:`// main.ts
import { name, greet, User } from "./user";

console.log(name); // Alex
greet();           // Hello Alex
const user = new User(1, "Maria");`}),e.jsx("h4",{className:"lang__h4",children:"Экспорт по умолчанию (default)"}),e.jsx("pre",{className:"lang__body",children:`// math.ts
export default function sum(a: number, b: number) {
    return a + b;
}

// main.ts
import sum from "./math";

console.log(sum(2, 3)); // 5`}),e.jsx("h4",{className:"lang__h4",children:"Импорт всего как namespace"}),e.jsx("pre",{className:"lang__body",children:`// utils.ts
export function log(msg: string) { console.log(msg); }
export const version = "1.0";

// main.ts
import * as Utils from "./utils";

Utils.log("Hello");       // Hello
console.log(Utils.version); // 1.0`}),e.jsx("h4",{className:"lang__h4",children:"Re-export (перепродажа модулей)"}),e.jsx("pre",{className:"lang__body",children:`// user.ts
export const name = "Alex";

// index.ts
export * from "./user";

// main.ts
import { name } from "./index";
console.log(name); // Alex`}),e.jsx("h4",{className:"lang__h4",children:"Модули и типы"}),e.jsx("pre",{className:"lang__body",children:`// types.ts
export interface User {
    id: number;
    name: string;
}

// main.ts
import { User } from "./types";

const user: User = { id: 1, name: "Alex" };`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества использования модулей"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Организация кода по функциональности"}),e.jsx("li",{className:"lang__li",children:"Повторное использование функций, классов и типов"}),e.jsx("li",{className:"lang__li",children:"Изоляция области видимости (не засоряет глобальный namespace)"}),e.jsx("li",{className:"lang__li",children:"Совместимость с ES Modules и современными сборщиками (Vite, Webpack, etc.)"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Всегда разделяйте код на модули, экспортируйте только то, что нужно, и используйте default для главного экспорта модуля."]})]})}function Ff(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"namespaces",children:"Namespaces (Пространства имён)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Namespace"})," позволяет объединять связанные функции, классы, интерфейсы и константы в одно пространство имён, чтобы не засорять глобальный scope."]})}),e.jsx("h4",{className:"lang__h4",children:"Создание простого namespace"}),e.jsx("pre",{className:"lang__body",children:`namespace MathUtils {
    export function sum(a: number, b: number) {
        return a + b;
    }

    export function multiply(a: number, b: number) {
        return a * b;
    }
}

// Использование
const result = MathUtils.sum(2, 3);       // 5
const product = MathUtils.multiply(2, 3); // 6`}),e.jsx("h4",{className:"lang__h4",children:"Namespace с классами"}),e.jsx("pre",{className:"lang__body",children:`namespace Models {
    export class User {
        constructor(public id: number, public name: string) {}
    }
}

const user = new Models.User(1, "Alex");`}),e.jsx("h4",{className:"lang__h4",children:"Вложенные namespaces"}),e.jsx("pre",{className:"lang__body",children:`namespace App {
    export namespace Utils {
        export function log(msg: string) {
            console.log(msg);
        }
    }
}

App.Utils.log("Hello"); // Hello`}),e.jsx("h4",{className:"lang__h4",children:"Экспорт и импорт внутри namespaces"}),e.jsx("pre",{className:"lang__body",children:`// utils.ts
namespace Utils {
    export function greet(name: string) {
        return "Hello " + name;
    }
}

// main.ts
/// <reference path="utils.ts" />
console.log(Utils.greet("Alex")); // Hello Alex`}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать namespaces"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Для старых проектов без ES Modules"}),e.jsx("li",{className:"lang__li",children:"Для глобальных библиотек и пакетов"}),e.jsx("li",{className:"lang__li",children:"Чтобы сгруппировать связанные функции, классы и интерфейсы"})]}),e.jsx("h4",{className:"lang__h4",children:"Преимущества и ограничения"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"✅ Организуют код и избегают глобальных конфликтов"}),e.jsx("li",{className:"lang__li",children:"✅ Поддержка вложенных пространств имён"}),e.jsx("li",{className:"lang__li",children:"❌ Современные проекты чаще используют ES Modules вместо namespaces"}),e.jsx("li",{className:"lang__li",children:"❌ Требуют `<reference path>` при разделении на несколько файлов"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," В новых проектах лучше использовать модули (import/export), а namespaces оставлять для библиотек и старого кода."]})]})}function Wf(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"declaration-files",children:"Declaration Files (.d.ts) (Файлы объявлений)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Declaration Files"})," — это файлы с расширением"," ",e.jsx("code",{children:".d.ts"}),", которые содержат только типы, интерфейсы и объявления модулей, но не выполняемый код. Они нужны для того, чтобы TypeScript понимал структуру библиотек и кода без типов."]})}),e.jsx("h4",{className:"lang__h4",children:"Простой пример: объявление глобальной функции"}),e.jsx("pre",{className:"lang__body",children:`// globals.d.ts
declare function greet(name: string): void;

// main.ts
greet("Alex"); // TypeScript знает, что greet принимает string`}),e.jsx("h4",{className:"lang__h4",children:"Объявление глобального объекта"}),e.jsx("pre",{className:"lang__body",children:`// globals.d.ts
interface Window {
    myLib: {
        version: string;
        init(): void;
    };
}

// main.ts
console.log(window.myLib.version);
window.myLib.init();`}),e.jsx("h4",{className:"lang__h4",children:"Объявление модуля без типов"}),e.jsx("pre",{className:"lang__body",children:`// myLib.d.ts
declare module "my-lib" {
    export function greet(name: string): void;
    export const version: string;
}

// main.ts
import { greet, version } from "my-lib";
greet("Alex");
console.log(version);`}),e.jsx("h4",{className:"lang__h4",children:"Объявление типов для существующего JS-кода"}),e.jsx("pre",{className:"lang__body",children:`// utils.js
function sum(a, b) {
    return a + b;
}

// utils.d.ts
declare function sum(a: number, b: number): number;`}),e.jsx("h4",{className:"lang__h4",children:"Файлы типов для npm пакетов"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Если пакет не написан на TypeScript, можно использовать @types:"})}),e.jsx("pre",{className:"lang__body",children:`npm install --save-dev @types/lodash
import _ from "lodash";
_.map([1,2,3], x => x * 2);`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества Declaration Files"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Позволяют использовать JS-библиотеки в TypeScript безопасно"}),e.jsx("li",{className:"lang__li",children:"Обеспечивают автодополнение и проверку типов"}),e.jsx("li",{className:"lang__li",children:"Используются для глобальных объектов, функций и модулей"}),e.jsx("li",{className:"lang__li",children:"Позволяют описывать интерфейсы для стороннего кода"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Всегда добавляйте файлы"," ",e.jsx("code",{children:".d.ts"})," для JS-библиотек или глобальных объектов, чтобы TypeScript мог проверять типы и выдавать подсказки."]})]})}function $f(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"tsconfig",children:"TSConfig (Конфигурация TypeScript)"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"tsconfig.json"})," — это файл конфигурации TypeScript, который определяет:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Какие файлы компилировать"}),e.jsx("li",{className:"lang__li",children:"Какие правила компиляции использовать"}),e.jsx("li",{className:"lang__li",children:"Куда выводить скомпилированный код"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Простой пример tsconfig.json"}),e.jsx("pre",{className:"lang__body",children:`{
  "compilerOptions": {
    "target": "ES6",
    "module": "ESNext",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "skipLibCheck": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}`}),e.jsx("h4",{className:"lang__h4",children:"Основные опции compilerOptions"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"target"})," — версия JS для компиляции (ES5, ES6/ES2015, ESNext)"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"module"})," — тип модулей (CommonJS, ESNext, UMD)"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"strict"})," — включает все строгие проверки типов"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"esModuleInterop"})," — позволяет использовать default import для CommonJS"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"forceConsistentCasingInFileNames"})," — проверяет регистр файлов"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"outDir"})," — папка для компилированного кода"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"rootDir"})," — исходная папка проекта"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"skipLibCheck"})," — пропускает проверку типов в библиотеках"]})]}),e.jsx("h4",{className:"lang__h4",children:"Include и exclude"}),e.jsx("pre",{className:"lang__body",children:`{
  "include": ["src"],        // включаем все файлы из src
  "exclude": ["node_modules", "dist"] // исключаем node_modules и dist
}`}),e.jsx("h4",{className:"lang__h4",children:"Полезные флаги strict"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"noImplicitAny"})," — запрещает неявный тип any"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"strictNullChecks"})," — проверка null и undefined"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"strictFunctionTypes"})," — проверка сигнатур функций"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"strictBindCallApply"})," — проверка методов bind, call, apply"]})]}),e.jsx("h4",{className:"lang__h4",children:"Пути и alias"}),e.jsx("pre",{className:"lang__body",children:`{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "@components/*": ["components/*"],
      "@utils/*": ["utils/*"]
    }
  }
}`}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Настройка tsconfig.json позволяет адаптировать TypeScript под любой проект, повышает строгую проверку типов и улучшает совместимость с сборщиками."]})]})}function If(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"react-with-ts",children:"React + TypeScript (Типизация React)"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("p",{children:"Использование TypeScript в React позволяет строго типизировать:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Props компонентов"}),e.jsx("li",{className:"lang__li",children:"State через useState"}),e.jsx("li",{className:"lang__li",children:"Контекст (Context)"}),e.jsx("li",{className:"lang__li",children:"Refs"}),e.jsx("li",{className:"lang__li",children:"События (Events)"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Типизация Props"}),e.jsx("pre",{className:"lang__body",children:`interface ButtonProps {
    label: string;
    onClick: () => void;
}

const Button: React.FC<ButtonProps> = ({ label, onClick }) => {
    return <button onClick={onClick}>{label}</button>;
};`}),e.jsx("h4",{className:"lang__h4",children:"useState с типами"}),e.jsx("pre",{className:"lang__body",children:`const [count, setCount] = React.useState<number>(0);

// TypeScript проверяет, что setCount принимает только number
setCount(5);    // ✅
setCount("5");  // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"useRef с типами"}),e.jsx("pre",{className:"lang__body",children:`const inputRef = React.useRef<HTMLInputElement>(null);

React.useEffect(() => {
    if (inputRef.current) {
        inputRef.current.focus(); // ✅ inputRef корректно типизирован
    }
}, []);`}),e.jsx("h4",{className:"lang__h4",children:"Типизация событий"}),e.jsx("pre",{className:"lang__body",children:`const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
};

<input type="text" onChange={handleChange} />`}),e.jsx("h4",{className:"lang__h4",children:"Типизация Context"}),e.jsx("pre",{className:"lang__body",children:`interface AuthContextType {
    user: string | null;
    login: (name: string) => void;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

const useAuth = () => {
    const context = React.useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};`}),e.jsx("h4",{className:"lang__h4",children:"Типизация Children"}),e.jsx("pre",{className:"lang__body",children:`interface CardProps {
    children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children }) => {
    return <div className="card">{children}</div>;
};`}),e.jsx("h4",{className:"lang__h4",children:"Преимущества TypeScript в React"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Автодополнение и проверка типов для props, state и событий"}),e.jsx("li",{className:"lang__li",children:"Снижение ошибок на этапе компиляции"}),e.jsx("li",{className:"lang__li",children:"Повышает читаемость и поддержку кода"}),e.jsx("li",{className:"lang__li",children:"Позволяет создавать безопасные и масштабируемые компоненты"})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Всегда типизируйте props, state и события в компонентах React, особенно при работе с большими проектами."]})]})}function ep(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"common-mistakes",children:"Common Mistakes (Частые ошибки в TypeScript)"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Даже опытные разработчики совершают типичные ошибки в TypeScript. Вот список самых распространённых и как их избегать:"})}),e.jsxs("h4",{className:"lang__h4",children:["1. Использование ",e.jsx("code",{children:"any"})," без необходимости"]}),e.jsx("pre",{className:"lang__body",children:`let data: any;
data = 10;
data = "string"; // ❌ теряется безопасность типов
// Вместо any лучше использовать unknown или конкретные типы`}),e.jsxs("h4",{className:"lang__h4",children:["2. Игнорирование ",e.jsx("code",{children:"null"})," и ",e.jsx("code",{children:"undefined"})]}),e.jsx("pre",{className:"lang__body",children:`let name: string;
name = null; // ❌ ошибка с strictNullChecks
// Нужно явно использовать union
let username: string | null = null;`}),e.jsx("h4",{className:"lang__h4",children:"3. Неправильная типизация функций"}),e.jsx("pre",{className:"lang__body",children:`function sum(a, b) {
    return a + b; // ❌ a и b имеют any
}

function sumTyped(a: number, b: number): number {
    return a + b; // ✅ правильно типизировано`}),e.jsx("h4",{className:"lang__h4",children:"4. Неправильная типизация объектов и массивов"}),e.jsx("pre",{className:"lang__body",children:`const user = { id: 1, name: "Alex" };
user.age = 25; // ❌ TS выдаст ошибку, если age не описан

const numbers: number[] = [1,2,3];
numbers.push("4"); // ❌ ошибка`}),e.jsx("h4",{className:"lang__h4",children:"5. Игнорирование Generic"}),e.jsx("pre",{className:"lang__body",children:`function identity(value) {
    return value; // ❌ value имеет any
}

function identityGeneric<T>(value: T): T {
    return value; // ✅ безопасно и универсально
}

const num = identityGeneric(10); // T = number
const str = identityGeneric("hello"); // T = string`}),e.jsx("h4",{className:"lang__h4",children:"6. Не использовать Utility Types"}),e.jsx("pre",{className:"lang__body",children:`interface User {
    id: number;
    name: string;
    age: number;
}

// ❌ вручную делаем все свойства optional
type PartialUser = {
    id?: number;
    name?: string;
    age?: number;
};

// ✅ используем встроенный тип
type PartialUser2 = Partial<User>;`}),e.jsxs("h4",{className:"lang__h4",children:["7. Неправильная работа с ",e.jsx("code",{children:"readonly"})]}),e.jsx("pre",{className:"lang__body",children:`interface Point {
    readonly x: number;
    readonly y: number;
}

const point: Point = { x: 10, y: 20 };
point.x = 15; // ❌ нельзя изменить`}),e.jsx("h4",{className:"lang__h4",children:"8. Игнорирование Discriminated Unions"}),e.jsx("pre",{className:"lang__body",children:`type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(shape: Shape) {
    if (shape.kind === "circle") return Math.PI * shape.radius ** 2;
    if (shape.kind === "square") return shape.size ** 2;
    // ❌ без проверки всех вариантов TS может не предупредить
}`}),e.jsx("h4",{className:"lang__h4",children:"9. Игнорирование Index Signature"}),e.jsx("pre",{className:"lang__body",children:`interface Dict {
    [key: string]: string;
}

const dict: Dict = {};
dict["name"] = "Alex"; // ✅ нужно использовать индексные сигнатуры для динамических ключей
dict[0] = "number";    // ❌ ключи должны быть string`}),e.jsx("h4",{className:"lang__h4",children:"10. Не использовать strict режим"}),e.jsx("pre",{className:"lang__body",children:`// tsconfig.json
{
  "compilerOptions": {
    "strict": true // ✅ включает все строгие проверки типов
  }
}`}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Включайте ",e.jsx("code",{children:"strict"}),", избегайте any без необходимости, всегда явно указывайте типы функций, props, state и объектов."]})]})}function lp(){return e.jsxs("div",{className:"container lang",children:[e.jsx(Vs,{}),e.jsxs("section",{className:"lang__section",children:[e.jsx("h2",{className:"lang__header",id:"ts",children:"TypeScript — Полная шпаргалка"}),e.jsx(Ef,{}),e.jsx(Cf,{}),e.jsx(Af,{}),e.jsx(Uf,{}),e.jsx(Mf,{}),e.jsx(Of,{}),e.jsx(Df,{}),e.jsx(Hf,{}),e.jsx(wf,{}),e.jsx(zf,{}),e.jsx(Bf,{}),e.jsx(Lf,{}),e.jsx(kf,{}),e.jsx(Gf,{}),e.jsx(qf,{}),e.jsx(Yf,{}),e.jsx(Xf,{}),e.jsx(Vf,{}),e.jsx(Qf,{}),e.jsx(Jf,{}),e.jsx(Zf,{}),e.jsx(Kf,{}),e.jsx(Pf,{}),e.jsx(Ff,{}),e.jsx(Wf,{}),e.jsx($f,{}),e.jsx(If,{}),e.jsx(ep,{})]}),e.jsx(Qs,{})]})}function sp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"html-head",children:"HTML документ: <html> и <head>"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["SEO начинается ",e.jsx("strong",{children:"не с React"}),", а с корректной структуры HTML-документа. Поисковые системы анализируют теги"," ",e.jsx("strong",{children:"<html>"})," и",e.jsx("strong",{children:" <head>"})," в первую очередь, ещё до выполнения JavaScript."]})}),e.jsx("h4",{className:"lang__h4",children:"<html> — корневой тег документа"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:["Тег ",e.jsx("strong",{children:"<html>"})," оборачивает весь документ и сообщает браузеру и поисковым роботам:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"на каком языке контент"}),e.jsx("li",{className:"lang__li",children:"как правильно индексировать страницу"}),e.jsx("li",{className:"lang__li",children:"как озвучивать текст для screen reader’ов"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Атрибут lang (ОБЯЗАТЕЛЕН)"}),e.jsx("pre",{className:"lang__body",children:`<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8" />
    <title>Пример страницы</title>
</head>
<body></body>
</html>`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"lang"})," — критически важен для SEO и accessibility:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"помогает Google правильно определять язык страницы"}),e.jsx("li",{className:"lang__li",children:"улучшает ранжирование в региональной выдаче"}),e.jsx("li",{className:"lang__li",children:"необходим для экранных читалок (a11y)"})]})]}),e.jsx("h4",{className:"lang__h4",children:"<head> — SEO-сердце страницы"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Тег ",e.jsx("strong",{children:"<head>"})," содержит метаданные — информацию ",e.jsx("strong",{children:"о странице"}),", а не её контент. Почти всё, что влияет на SEO напрямую, находится здесь."]})}),e.jsx("h4",{className:"lang__h4",children:"meta charset"}),e.jsx("pre",{className:"lang__body",children:'<meta charset="UTF-8" />'}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:["Указывает кодировку. ",e.jsx("strong",{children:"UTF-8"})," — стандарт. Ошибочная кодировка может привести к:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"нечитаемому тексту"}),e.jsx("li",{className:"lang__li",children:"проблемам с индексацией"})]})]}),e.jsx("h4",{className:"lang__h4",children:"meta viewport — адаптивность и Mobile SEO"}),e.jsx("pre",{className:"lang__body",children:'<meta name="viewport" content="width=device-width, initial-scale=1" />'}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"viewport"})," сообщает браузеру, как масштабировать страницу на мобильных устройствах. Google использует",e.jsx("strong",{children:" mobile-first indexing"}),", поэтому отсутствие viewport — серьёзная SEO-ошибка."]})}),e.jsx("h4",{className:"lang__h4",children:"Что означает каждая часть"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Параметр"}),e.jsx("th",{children:"Значение"}),e.jsx("th",{children:"Зачем нужен"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"width"}),e.jsx("td",{children:"device-width"}),e.jsx("td",{children:"Ширина страницы равна ширине экрана устройства"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"initial-scale"}),e.jsx("td",{children:"1"}),e.jsx("td",{children:"Масштаб 1:1 при загрузке страницы"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"maximum-scale"}),e.jsx("td",{children:"1"}),e.jsx("td",{children:"Ограничивает зум (❌ не рекомендуется)"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"user-scalable"}),e.jsx("td",{children:"no"}),e.jsx("td",{children:"Запрещает масштабирование (❌ плохо для a11y)"})]})]})]}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["❗ ",e.jsx("strong",{children:"Не рекомендуется"})," запрещать масштабирование — это ухудшает доступность и может негативно повлиять на оценку качества страницы."]})}),e.jsx("h4",{className:"lang__h4",children:"<title> — самый важный SEO-тег"}),e.jsx("pre",{className:"lang__body",children:"<title>PlantExplorer — поиск и определение растений</title>"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"<title>"}),":"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"отображается в поисковой выдаче"}),e.jsx("li",{className:"lang__li",children:"влияет на CTR (кликабельность)"}),e.jsx("li",{className:"lang__li",children:"является сильным SEO-фактором"})]}),e.jsx("p",{children:"Рекомендации:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"50–60 символов"}),e.jsx("li",{className:"lang__li",children:"ключевые слова ближе к началу"}),e.jsx("li",{className:"lang__li",children:"уникальный для каждой страницы"})]})]}),e.jsx("h4",{className:"lang__h4",children:"meta description"}),e.jsx("pre",{className:"lang__body",children:`<meta
    name="description"
    content="PlantExplorer — приложение для поиска и определения растений по фото."
/>`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:["Не влияет напрямую на ранжирование, но сильно влияет на",e.jsxs("strong",{children:[" ","CTR (Click-Through Rate) это процент пользователей, которые кликнули по ссылке после того, как её увидели."]}),"."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"120–160 символов"}),e.jsx("li",{className:"lang__li",children:"кратко описывает пользу страницы"})]})]}),e.jsx("h4",{className:"lang__h4",children:"canonical — основная версия страницы"}),e.jsx("pre",{className:"lang__body",children:'<link rel="canonical" href="https://example.com/plants/rose" />'}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"canonical"})," указывает поисковику, какая версия страницы является основной, если существует несколько URL с одинаковым контентом."]})}),e.jsx("h4",{className:"lang__h4",children:"Когда canonical обязателен"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"фильтры и параметры (?sort=, ?page=)"}),e.jsx("li",{className:"lang__li",children:"http / https"}),e.jsx("li",{className:"lang__li",children:"www / без www"}),e.jsx("li",{className:"lang__li",children:"SPA с разными роутами"})]}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Ситуация"}),e.jsx("th",{children:"Решение"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"/page?sort=asc"}),e.jsx("td",{children:"canonical → /page"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"/page?page=2"}),e.jsx("td",{children:"canonical → /page"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"http://site"}),e.jsx("td",{children:"canonical → https://site"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Open Graph — превью в соцсетях"}),e.jsx("pre",{className:"lang__body",children:`<!-- Обязательный минимум Open Graph -->
<meta property="og:title" content="PlantExplorer" />
<meta
    property="og:description"
    content="Определение растений по фото"
/>
<meta property="og:type" content="website" />
<meta property="og:url" content="https://example.com" />

<!-- Превью-картинка -->
<meta
    property="og:image"
    content="https://example.com/og-preview.png"
/>
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta
    property="og:image:alt"
    content="Растение на фоне леса"
/>

<!-- Язык -->
<meta property="og:locale" content="ru_RU" />`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Open Graph"})," управляет тем, как ссылка выглядит при расшаривании в соцсетях и мессенджерах:",e.jsx("strong",{children:" VK, Telegram, Facebook, Discord, LinkedIn"}),"."]}),e.jsxs("p",{children:["OG-теги ",e.jsx("strong",{children:"не влияют напрямую на ранжирование"}),", но сильно влияют на ",e.jsx("strong",{children:"CTR"})," и кликабельность ссылки."]})]}),e.jsx("h4",{className:"lang__h4",children:"Основные Open Graph теги"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тег"}),e.jsx("th",{children:"Описание"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"og:title"}),e.jsx("td",{children:"Заголовок карточки"}),e.jsx("td",{children:"PlantExplorer"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"og:description"}),e.jsx("td",{children:"Описание страницы"}),e.jsx("td",{children:"Определение растений по фото"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"og:image"}),e.jsx("td",{children:"Картинка превью (рек. 1200×630)"}),e.jsx("td",{children:"og-preview.png"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"og:url"}),e.jsx("td",{children:"Канонический URL"}),e.jsx("td",{children:"https://example.com"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"og:type"}),e.jsx("td",{children:"Тип контента"}),e.jsx("td",{children:"website / article"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"og:locale"}),e.jsx("td",{children:"Язык страницы"}),e.jsx("td",{children:"ru_RU"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"OG-теги для статей"}),e.jsx("pre",{className:"lang__body",children:`<meta property="og:type" content="article" />
<meta property="article:author" content="https://example.com/about" />
<meta property="article:section" content="Ботаника" />
<meta property="article:tag" content="растения" />
<meta
    property="article:published_time"
    content="2024-06-01T12:00:00Z"
/>
<meta
    property="article:modified_time"
    content="2024-06-10T18:00:00Z"
/>`}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Важно:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["og:image должен быть ",e.jsx("strong",{children:"абсолютным URL"})]}),e.jsxs("li",{className:"lang__li",children:["Размер картинки — не меньше ",e.jsx("strong",{children:"600px"})," по ширине"]}),e.jsxs("li",{className:"lang__li",children:["og:url должен совпадать с ",e.jsx("strong",{children:"canonical"})]}),e.jsx("li",{className:"lang__li",children:"Соцсети кешируют OG — изменения видны не сразу"})]})]}),e.jsx("h4",{className:"lang__h4",id:"social-cards",children:"Social Cards — превью ссылок в соцсетях"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Social Cards"})," — это мета-теги (Open Graph, Twitter Cards), которые управляют внешним видом ссылки при расшаривании."]}),e.jsxs("p",{children:["Они ",e.jsx("strong",{children:"не участвуют напрямую в SEO"}),", но напрямую влияют на",e.jsx("strong",{children:" CTR"})," — кликабельность ссылки."]})]}),e.jsx("h4",{className:"lang__h4",children:"Twitter Cards (X)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Twitter Cards"})," — собственный стандарт Twitter (X). Если их нет, Twitter может взять данные из Open Graph, но результат часто хуже."]})}),e.jsx("pre",{className:"lang__body",children:`<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="PlantExplorer" />
<meta
    name="twitter:description"
    content="Определение растений по фото"
/>
<meta
    name="twitter:image"
    content="https://example.com/og-preview.png"
/>`}),e.jsx("h4",{className:"lang__h4",children:"Типы Twitter Cards"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тип"}),e.jsx("th",{children:"Описание"}),e.jsx("th",{children:"Использование"}),e.jsx("th",{children:"Пример в коде"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"summary"}),e.jsx("td",{children:"Маленькая карточка с иконкой"}),e.jsx("td",{children:"Статьи, документация"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:`<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="Документация React" />
<meta name="twitter:description" content="Гайд по React" />
<meta name="twitter:image" content="https://example.com/icon.png" />`})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"summary_large_image"}),e.jsx("td",{children:"Большая картинка"}),e.jsx("td",{children:"Лендинги, продукты"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:`<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="PlantExplorer" />
<meta name="twitter:description" content="Определение растений по фото" />
<meta name="twitter:image" content="https://example.com/og.png" />`})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"player"}),e.jsx("td",{children:"Видео или аудио"}),e.jsx("td",{children:"Медиа-сервисы"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:`<meta name="twitter:card" content="player" />
<meta name="twitter:title" content="Видеообзор сервиса" />
<meta name="twitter:player" content="https://example.com/player.html" />
<meta name="twitter:player:width" content="1280" />
<meta name="twitter:player:height" content="720" />`})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"app"}),e.jsx("td",{children:"Карточка приложения"}),e.jsx("td",{children:"Мобильные приложения"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:`<meta name="twitter:card" content="app" />
<meta name="twitter:app:name:iphone" content="MyApp" />
<meta name="twitter:app:id:iphone" content="123456789" />
<meta name="twitter:app:url:iphone" content="myapp://home" />`})})]})]})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," В 90% случаев используй",e.jsx("strong",{children:" summary_large_image"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"Telegram — есть ли Telegram Cards?"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:["❌ У Telegram"," ",e.jsx("strong",{children:"нет собственного стандарта карточек"}),"."]}),e.jsxs("p",{children:["✅ Telegram полностью использует",e.jsx("strong",{children:" Open Graph"}),"."]})]}),e.jsx("pre",{className:"lang__body",children:`<meta property="og:title" content="PlantExplorer" />
<meta
    property="og:description"
    content="Определение растений по фото"
/>
<meta
    property="og:image"
    content="https://example.com/og-preview.png"
/>
<meta property="og:url" content="https://example.com" />`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Twitter meta-теги Telegram игнорирует"}),". Если есть Open Graph — превью будет."]})}),e.jsx("h4",{className:"lang__h4",children:"ВКонтакте — VK Cards"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["У ВКонтакте тоже ",e.jsx("strong",{children:"нет отдельного стандарта"}),". Используется ",e.jsx("strong",{children:"Open Graph"}),"."]})}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Параметр"}),e.jsx("th",{children:"Рекомендация"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"og:image"}),e.jsx("td",{children:"1200×630 (лучший вариант)"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Минимальный размер"}),e.jsx("td",{children:"537×240"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Формат"}),e.jsx("td",{children:"JPG / PNG"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"URL картинки"}),e.jsx("td",{children:"Абсолютный"})]})]})]}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["⚠️ VK кэширует превью — изменения могут появляться",e.jsx("strong",{children:" не сразу"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Кто какие теги использует"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Платформа"}),e.jsx("th",{children:"Open Graph"}),e.jsx("th",{children:"Twitter Cards"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"Telegram"}),e.jsx("td",{children:"✅"}),e.jsx("td",{children:"❌"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"VK"}),e.jsx("td",{children:"✅"}),e.jsx("td",{children:"❌"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Facebook"}),e.jsx("td",{children:"✅"}),e.jsx("td",{children:"❌"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Discord"}),e.jsx("td",{children:"✅"}),e.jsx("td",{children:"❌"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Twitter (X)"}),e.jsx("td",{children:"✅ (fallback)"}),e.jsx("td",{children:"✅"})]})]})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Итог:"})," Всегда добавляй Open Graph, а Twitter Cards — как улучшение."]}),e.jsx("h4",{className:"lang__h4",children:"Важно для React"}),e.jsxs("div",{className:"lang__body",children:[e.jsx("p",{children:"В SPA без SSR поисковик может не дождаться выполнения JS. Поэтому:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"критичные теги должны быть в index.html"}),e.jsx("li",{className:"lang__li",children:"для динамики используют react-helmet"})]})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"})," Всегда проверяй страницу через Google Lighthouse и Rich Results Test."]})]})}function np(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"html-body",children:"HTML <body> — SEO и контент страницы"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:["Если ",e.jsx("strong",{children:"<head>"})," — это метаданные, то",e.jsx("strong",{children:" <body>"})," — это то, что поисковик",e.jsx("strong",{children:" реально индексирует"}),"."]}),e.jsx("p",{children:"Google анализирует структуру, заголовки, текст, ссылки, изображения и семантику HTML."})]}),e.jsx("h4",{className:"lang__h4",children:"Заголовки: h1–h6 (КРИТИЧНО)"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Заголовки формируют ",e.jsx("strong",{children:"иерархию контента"})," и помогают поисковику понять, о чём страница."]})}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тег"}),e.jsx("th",{children:"Назначение"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"h1"}),e.jsx("td",{children:"Главная тема страницы (1 раз)"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:"<h1>Определение растений по фото</h1>"})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"h2"}),e.jsx("td",{children:"Основные разделы"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:"<h2>Как работает PlantExplorer</h2>"})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"h3–h6"}),e.jsx("td",{children:"Подразделы"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:"<h3>Загрузка изображения</h3>"})})]})]})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Правила:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Один h1 на страницу"}),e.jsx("li",{className:"lang__li",children:"Без пропусков уровней"}),e.jsx("li",{className:"lang__li",children:"Ключевые слова — естественно"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Текстовые теги: p, strong, em"}),e.jsx("div",{className:"lang__body",children:e.jsx("p",{children:"Текст — главный источник SEO-сигналов. Поисковик анализирует смысл, структуру и выделения."})}),e.jsx("pre",{className:"lang__body",children:`<p>
    PlantExplorer позволяет
    <strong>определять растения по фото</strong>
    с высокой точностью.
</p>`}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тег"}),e.jsx("th",{children:"SEO-роль"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"p"}),e.jsx("td",{children:"Основной текст контента"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"strong"}),e.jsx("td",{children:"Семантический акцент (важно для SEO)"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"em"}),e.jsx("td",{children:"Смысловое выделение"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Ссылки: a (внутренние и внешние)"}),e.jsx("pre",{className:"lang__body",children:'<a href="/plants/rose">Описание розы</a>'}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Атрибут"}),e.jsx("th",{children:"Значение"}),e.jsx("th",{children:"SEO-влияние"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"href"}),e.jsx("td",{children:"URL"}),e.jsx("td",{children:"Связывает страницы"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"anchor text"}),e.jsx("td",{children:"Текст ссылки"}),e.jsx("td",{children:"Передаёт смысл"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:'rel="nofollow"'}),e.jsx("td",{children:"Не передаёт вес"}),e.jsx("td",{children:"Контроль ссылок"})]})]})]}),e.jsxs("div",{className:"lang__body",children:["❗ ",e.jsx("strong",{children:"Плохо:"})," «кликни здесь»",e.jsx("br",{}),"✅ ",e.jsx("strong",{children:"Хорошо:"})," «определение растений по фото»"]}),e.jsx("h4",{className:"lang__h4",children:"Изображения: img и alt"}),e.jsx("pre",{className:"lang__body",children:`<img
    src="/rose.jpg"
    alt="Красная роза в саду"
/>`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"alt"}),":"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"используется в Google Images"}),e.jsx("li",{className:"lang__li",children:"важен для accessibility"}),e.jsx("li",{className:"lang__li",children:"описание, а не ключевой спам"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Списки: ul / ol / li"}),e.jsx("pre",{className:"lang__body",children:`<ul>
    <li>Загрузка фото</li>
    <li>Анализ изображения</li>
    <li>Результат</li>
</ul>`}),e.jsxs("div",{className:"lang__body",children:["Списки:",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"улучшают читаемость"}),e.jsx("li",{className:"lang__li",children:"попадают в featured snippets"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Семантические теги (ОЧЕНЬ ВАЖНО)"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тег"}),e.jsx("th",{children:"Зачем"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"header"}),e.jsx("td",{children:"Верх страницы"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:"<header>Навигация</header>"})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"main"}),e.jsx("td",{children:"Основной контент"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:"<main>Контент страницы</main>"})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"section"}),e.jsx("td",{children:"Логические блоки"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:"<section>Описание</section>"})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"article"}),e.jsx("td",{children:"Самостоятельный контент"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:"<article>Статья</article>"})})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"footer"}),e.jsx("td",{children:"Подвал"}),e.jsx("td",{children:e.jsx("pre",{className:"lang__body",children:"<footer>Контакты</footer>"})})]})]})]}),e.jsx("h2",{className:"lang__subheader",children:"<section> и заголовки"}),e.jsxs("p",{children:["По правилам HTML5 и best practices для SEO и accessibility, каждый ",e.jsx("code",{children:"<section>"})," должен иметь доступное имя — чаще всего это заголовок ",e.jsx("code",{children:"h1–h6"}),"."]}),e.jsxs("p",{children:["Если у секции нет заголовка — это повод использовать",e.jsx("code",{children:"<div>"}),", а не ",e.jsx("code",{children:"<section>"}),"."]}),e.jsx("h3",{children:"❌ Неправильно"}),e.jsx("pre",{className:"lang__body",children:`<section>
    <p>Описание проекта PlantExplorer</p>
</section>`}),e.jsx("h3",{children:"✅ Правильно"}),e.jsx("pre",{className:"lang__body",children:`<section>
    <h2>О проекте PlantExplorer</h2>
    <p>Описание проекта PlantExplorer</p>
</section>`}),e.jsx("h3",{children:"Если заголовок не нужен визуально"}),e.jsx("pre",{className:"lang__body",children:`<section>
    <h2 class="visually-hidden">Основной контент</h2>
    <p>Контент секции</p>
</section>`}),e.jsx("h3",{children:"Таблица: требования к семантическим тегам"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тег"}),e.jsx("th",{children:"Нужен заголовок"}),e.jsx("th",{children:"Комментарий"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"section"}),e.jsx("td",{children:"✅ Да"}),e.jsx("td",{children:"Обязателен h1–h6 или aria-label"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"article"}),e.jsx("td",{children:"✅ Да"}),e.jsx("td",{children:"Самостоятельный контент (статья, карточка)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"main"}),e.jsx("td",{children:"❌ Нет"}),e.jsx("td",{children:"Может содержать h1, но не обязан"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"header"}),e.jsx("td",{children:"❌ Нет"}),e.jsx("td",{children:"Часто содержит заголовки, но не требует их"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"footer"}),e.jsx("td",{children:"❌ Нет"}),e.jsx("td",{children:"Обычно мета-информация"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"div"}),e.jsx("td",{children:"❌ Нет"}),e.jsx("td",{children:"Используется для layout и стилей"})]})]})]}),e.jsxs("p",{className:"cheatsheet__note",children:["💡 Если у блока нет заголовка — это не ",e.jsx("code",{children:"section"}),"."]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Итог:"})," SEO в <body> — это структура, смысл и доступность, а не хаотичный div-спам."]})]})}function ap(){return e.jsxs(e.Fragment,{children:[e.jsx("h4",{className:"lang__h4",children:"meta robots — управление индексацией"}),e.jsx("pre",{className:"lang__body",children:`<!-- Общие правила для всех поисковых роботов -->
<meta name="robots" content="index, follow" />

<!-- Отдельно для Google -->
<meta name="googlebot" content="index, follow" />

<!-- Отдельно для Яндекса -->
<meta name="yandex" content="index, follow" />`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"meta robots"})," управляет тем, как поисковые роботы:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"индексируют страницу"}),e.jsx("li",{className:"lang__li",children:"переходят по ссылкам"}),e.jsx("li",{className:"lang__li",children:"показывают сниппет"}),e.jsx("li",{className:"lang__li",children:"отображают изображения и видео"})]}),e.jsxs("p",{children:["Эти директивы читаются поисковыми ботами при загрузке HTML и имеют",e.jsx("strong",{children:"приоритет над JS и CSS"}),"."]})]}),e.jsx("h4",{className:"lang__h4",children:"Основные директивы meta robots"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Директива"}),e.jsx("th",{children:"Описание"}),e.jsx("th",{children:"Когда использовать"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"all"}),e.jsx("td",{children:"Разрешает всё (index, follow)"}),e.jsx("td",{children:"По умолчанию, можно не указывать"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"index"}),e.jsx("td",{children:"Разрешает индексацию страницы"}),e.jsx("td",{children:"Обычные публичные страницы"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"noindex"}),e.jsx("td",{children:"Запрещает индексацию страницы"}),e.jsx("td",{children:"Личный кабинет, админка, черновики"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"follow"}),e.jsx("td",{children:"Разрешает переход по ссылкам"}),e.jsx("td",{children:"Почти всегда"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"nofollow"}),e.jsx("td",{children:"Запрещает переход по ссылкам"}),e.jsx("td",{children:"UGC, сомнительные ссылки"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"none"}),e.jsx("td",{children:"Эквивалент noindex, nofollow"}),e.jsx("td",{children:"Полный запрет"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"noimageindex"}),e.jsx("td",{children:"Запрещает индексировать изображения"}),e.jsx("td",{children:"Частный или платный контент"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"nosnippet"}),e.jsx("td",{children:"Запрещает текстовый сниппет"}),e.jsx("td",{children:"Юридические или спец-страницы"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"max-snippet"}),e.jsx("td",{children:"Максимальная длина сниппета"}),e.jsx("td",{children:"Контроль отображения"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"max-image-preview"}),e.jsx("td",{children:"Размер превью изображения"}),e.jsx("td",{children:"Для CTR и визуала"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"max-video-preview"}),e.jsx("td",{children:"Длина видео-превью"}),e.jsx("td",{children:"Видео-контент"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Управление сниппетом (Google)"}),e.jsx("pre",{className:"lang__body",children:`<meta
name="googlebot"
content="index, follow, max-snippet:-1, max-image-preview:large"
/>`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Эти директивы позволяют управлять тем,",e.jsx("strong",{children:"как страница выглядит в выдаче Google"}),"."]})}),e.jsx("h4",{className:"lang__h4",children:"Отдельные правила для Google и Яндекса"}),e.jsx("pre",{className:"lang__body",children:`<!-- Только Google -->
<meta name="googlebot" content="noindex, follow" />

<!-- Только Яндекс -->
<meta name="yandex" content="index, nofollow" />`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Если указаны ",e.jsx("code",{children:"robots"})," и"," ",e.jsx("code",{children:"googlebot / yandex"}),", поисковик использует"," ",e.jsx("strong",{children:"свой специализированный тег"}),"."]})}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Важно помнить:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"all"})," — значение по умолчанию"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"noindex"})," лучше, чем скрытие через JS или CSS"]}),e.jsxs("li",{className:"lang__li",children:["meta robots работает ",e.jsx("strong",{children:"быстрее"}),", чем robots.txt"]}),e.jsxs("li",{className:"lang__li",children:["для удаления из индекса нужна именно директива"," ",e.jsx("code",{children:"noindex"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"robots.txt — управление обходом сайта"}),e.jsx("pre",{className:"lang__body",children:`# robots.txt располагается в корне сайта
# https://example.com/robots.txt

User-agent: *
Allow: /`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"robots.txt"})," — это файл с инструкциями для поисковых роботов, который определяет:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"какие страницы можно обходить"}),e.jsx("li",{className:"lang__li",children:"какие разделы запрещены"}),e.jsx("li",{className:"lang__li",children:"где находится sitemap"})]}),e.jsxs("p",{children:["Файл читается ",e.jsx("strong",{children:"до загрузки HTML"})," и влияет на краулинг, но"," ",e.jsx("strong",{children:"не управляет индексацией напрямую"}),"."]})]}),e.jsx("h4",{className:"lang__h4",children:"Основные директивы robots.txt"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Директива"}),e.jsx("th",{children:"Описание"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"User-agent"}),e.jsx("td",{children:"Для какого бота действует правило"}),e.jsx("td",{children:"* / Googlebot / Yandex"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Allow"}),e.jsx("td",{children:"Разрешает обход пути"}),e.jsx("td",{children:"/blog/"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Disallow"}),e.jsx("td",{children:"Запрещает обход пути"}),e.jsx("td",{children:"/admin/"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Sitemap"}),e.jsx("td",{children:"Путь к карте сайта"}),e.jsx("td",{children:"sitemap.xml"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Crawl-delay"}),e.jsx("td",{children:"Задержка между запросами"}),e.jsx("td",{children:"5"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Host"}),e.jsx("td",{children:"Основное зеркало (Яндекс)"}),e.jsx("td",{children:"example.com"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Пример: закрыть админку"}),e.jsx("pre",{className:"lang__body",children:`User-agent: *
Disallow: /admin/
Disallow: /profile/`}),e.jsx("h4",{className:"lang__h4",children:"Пример: закрыть всё, кроме одной папки"}),e.jsx("pre",{className:"lang__body",children:`User-agent: *
Disallow: /
Allow: /public/`}),e.jsx("h4",{className:"lang__h4",children:"Отдельные правила для Google и Яндекса"}),e.jsx("pre",{className:"lang__body",children:`# Google
User-agent: Googlebot
Disallow: /private/

# Яндекс
User-agent: Yandex
Disallow: /tmp/
Host: example.com
Crawl-delay: 10`}),e.jsx("h4",{className:"lang__h4",children:"Sitemap в robots.txt"}),e.jsx("pre",{className:"lang__body",children:`User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml`}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:["Указывать ",e.jsx("strong",{children:"Sitemap"})," в robots.txt — хорошая практика, даже если карта отправлена в Google Search Console."]})}),e.jsx("h4",{className:"lang__h4",children:"robots.txt vs meta robots"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Файл"}),e.jsx("th",{children:"За что отвечает"}),e.jsx("th",{children:"Что не может"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"robots.txt"}),e.jsx("td",{children:"Управляет обходом страниц"}),e.jsx("td",{children:"Запретить индексацию"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"meta robots"}),e.jsx("td",{children:"Управляет индексацией"}),e.jsx("td",{children:"Запретить обход"})]})]})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"⚠ Важно помнить:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Disallow ",e.jsx("strong",{children:"не скрывает"})," страницу из индекса"]}),e.jsxs("li",{className:"lang__li",children:["robots.txt — ",e.jsx("strong",{children:"публичный файл"})]}),e.jsxs("li",{className:"lang__li",children:["для удаления страницы нужен ",e.jsx("code",{children:"noindex"})]}),e.jsxs("li",{className:"lang__li",children:["ошибка в robots.txt может закрыть"," ",e.jsx("strong",{children:"весь сайт"})]})]})]})]})}function tp(){return e.jsxs(e.Fragment,{children:[e.jsx("h4",{className:"lang__h4",children:"sitemap.xml — карта сайта для поисковых роботов"}),e.jsx("pre",{className:"lang__body",children:`<!-- Пример sitemap.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset
    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
>
    <url>
        <loc>https://example.com/</loc>
        <lastmod>2024-06-10</lastmod>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>

    <url>
        <loc>https://example.com/blog</loc>
        <lastmod>2024-06-08</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>
</urlset>`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"sitemap.xml"})," — это файл, который помогает поисковым роботам быстрее находить и понимать структуру сайта."]}),e.jsx("p",{children:"Sitemap особенно важен для:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"больших сайтов"}),e.jsx("li",{className:"lang__li",children:"SPA и React-приложений"}),e.jsx("li",{className:"lang__li",children:"новых сайтов без ссылок"}),e.jsx("li",{className:"lang__li",children:"глубоко вложенных страниц"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Основные теги sitemap.xml"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тег"}),e.jsx("th",{children:"Описание"}),e.jsx("th",{children:"Обязателен"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"<urlset>"}),e.jsx("td",{children:"Корневой элемент карты сайта"}),e.jsx("td",{children:"✅ Да"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"<url>"}),e.jsx("td",{children:"Описание одной страницы"}),e.jsx("td",{children:"✅ Да"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"<loc>"}),e.jsx("td",{children:"Абсолютный URL страницы"}),e.jsx("td",{children:"✅ Да"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"<lastmod>"}),e.jsx("td",{children:"Дата последнего изменения"}),e.jsx("td",{children:"❌ Нет"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"<changefreq>"}),e.jsx("td",{children:"Частота изменений"}),e.jsx("td",{children:"❌ Нет"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"<priority>"}),e.jsx("td",{children:"Относительный приоритет (0.0–1.0)"}),e.jsx("td",{children:"❌ Нет"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Как sitemap работает с robots.txt"}),e.jsx("pre",{className:"lang__body",children:`# robots.txt

User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:["Связка ",e.jsx("strong",{children:"robots.txt + sitemap.xml"})," — стандартная и рекомендуемая практика."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["robots.txt — говорит ",e.jsx("strong",{children:"где можно ходить"})]}),e.jsxs("li",{className:"lang__li",children:["sitemap.xml — говорит"," ",e.jsx("strong",{children:"что важно обходить"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Важные правила sitemap.xml"}),e.jsx("div",{className:"lang__body",children:e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["В sitemap добавляют"," ",e.jsx("strong",{children:"только indexable страницы"})]}),e.jsxs("li",{className:"lang__li",children:["URL в sitemap ",e.jsx("strong",{children:"не должны быть запрещены"})," ","в robots.txt"]}),e.jsxs("li",{className:"lang__li",children:["Sitemap ",e.jsx("strong",{children:"не гарантирует индексацию"})]}),e.jsxs("li",{className:"lang__li",children:["Максимум ",e.jsx("strong",{children:"50 000 URL"})," или 50MB на файл"]})]})}),e.jsx("h4",{className:"lang__h4",children:"Типы sitemap"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тип"}),e.jsx("th",{children:"Назначение"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"URL sitemap"}),e.jsx("td",{children:"Обычные страницы"}),e.jsx("td",{children:"sitemap.xml"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Image sitemap"}),e.jsx("td",{children:"Изображения"}),e.jsx("td",{children:"sitemap-images.xml"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Video sitemap"}),e.jsx("td",{children:"Видео"}),e.jsx("td",{children:"sitemap-video.xml"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Index sitemap"}),e.jsx("td",{children:"Объединяет несколько sitemap"}),e.jsx("td",{children:"sitemap-index.xml"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"sitemap.xml vs meta robots"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Инструмент"}),e.jsx("th",{children:"Что делает"}),e.jsx("th",{children:"Чего не делает"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"sitemap.xml"}),e.jsx("td",{children:"Помогает найти страницы"}),e.jsx("td",{children:"Не управляет индексацией"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"meta robots"}),e.jsx("td",{children:"Управляет индексацией"}),e.jsx("td",{children:"Не ускоряет обход"})]})]})]}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"}),"sitemap.xml — это подсказка поисковику, а не приказ. Для индексации всегда важнее ",e.jsx("strong",{children:"meta robots"})," и качество страницы."]})]})}function ip(){return e.jsxs(e.Fragment,{children:[e.jsx("h4",{className:"lang__h4",children:"Core Web Vitals — показатели производительности"}),e.jsx("pre",{className:"lang__body",children:`// Core Web Vitals — реальные метрики пользовательского опыта
// учитываются Google при ранжировании`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Core Web Vitals"})," — это набор метрик от Google, которые оценивают"," ",e.jsx("strong",{children:"реальный пользовательский опыт"}),": скорость загрузки, интерактивность и визуальную стабильность."]}),e.jsxs("p",{children:["Они ",e.jsx("strong",{children:"являются SEO-фактором"})," и влияют на позиции сайта в Google."]})]}),e.jsx("h4",{className:"lang__h4",children:"Основные метрики Core Web Vitals"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метрика"}),e.jsx("th",{children:"Что измеряет"}),e.jsx("th",{children:"Хорошо"}),e.jsx("th",{children:"Плохо"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"LCP"}),e.jsx("td",{children:"Время загрузки основного контента"}),e.jsx("td",{children:"≤ 2.5 сек"}),e.jsx("td",{children:"> 4 сек"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"INP"}),e.jsx("td",{children:"Задержка реакции на действия"}),e.jsx("td",{children:"≤ 200 мс"}),e.jsx("td",{children:"> 500 мс"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"CLS"}),e.jsx("td",{children:"Визуальные сдвиги контента"}),e.jsx("td",{children:"≤ 0.1"}),e.jsx("td",{children:"> 0.25"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"LCP — Largest Contentful Paint"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"LCP"})," показывает, когда загрузился",e.jsx("strong",{children:"основной видимый элемент"})," страницы: изображение, заголовок или блок."]}),e.jsx("p",{children:"Чаще всего LCP — это:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"hero-изображение"}),e.jsx("li",{className:"lang__li",children:"h1"}),e.jsx("li",{className:"lang__li",children:"крупный баннер"})]})]}),e.jsx("pre",{className:"lang__body",children:`<!-- Улучшение LCP -->
<link rel="preload" as="image" href="/hero.webp" />
<img src="/hero.webp" width="1200" height="600" />`}),e.jsx("h4",{className:"lang__h4",children:"INP — Interaction to Next Paint"}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"INP"})," показывает, насколько быстро страница реагирует на действия пользователя: клик, ввод, свайп."]}),e.jsxs("p",{children:["INP заменил ",e.jsx("strong",{children:"FID"})," как основную метрику интерактивности."]})]}),e.jsx("pre",{className:"lang__body",children:`// Плохо: тяжёлый обработчик
button.onclick = () => {
    heavyCalculation();
};

// Хорошо: разбивка задач
button.onclick = () => {
    requestIdleCallback(() => heavyCalculation());
};`}),e.jsx("h4",{className:"lang__h4",children:"CLS — Cumulative Layout Shift"}),e.jsx("div",{className:"lang__body",children:e.jsxs("p",{children:[e.jsx("strong",{children:"CLS"}),' измеряет, насколько сильно контент "прыгает" во время загрузки страницы.']})}),e.jsx("pre",{className:"lang__body",children:`<!-- Плохо -->
<img src="/image.jpg" />

<!-- Хорошо -->
<img src="/image.jpg" width="600" height="400" />`}),e.jsx("h4",{className:"lang__h4",children:"Core Web Vitals и SEO"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Фактор"}),e.jsx("th",{children:"Влияет на SEO"}),e.jsx("th",{children:"Комментарий"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"Core Web Vitals"}),e.jsx("td",{children:"✅ Да"}),e.jsx("td",{children:"Сигнал ранжирования Google"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Page Speed"}),e.jsx("td",{children:"⚠ Частично"}),e.jsx("td",{children:"Влияет через CWV"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"UX"}),e.jsx("td",{children:"⚠ Косвенно"}),e.jsx("td",{children:"Через поведенческие факторы"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Как измерять Core Web Vitals"}),e.jsx("div",{className:"lang__body",children:e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Google Search Console"}),e.jsx("li",{className:"lang__li",children:"PageSpeed Insights --- его лучше всего наверное"}),e.jsx("li",{className:"lang__li",children:"Chrome DevTools"}),e.jsx("li",{className:"lang__li",children:"Lighthouse"})]})}),e.jsxs("div",{className:"lang__body",children:[e.jsx("strong",{children:"💡 Совет:"}),"Web Vitals измеряются по ",e.jsx("strong",{children:"реальным пользователям"}),", а не только по лабораторным тестам."]})]})}function cp(){return e.jsxs(e.Fragment,{children:[e.jsx("h4",{className:"lang__h4",children:"Микроразметка (Schema.org) — структурированные данные"}),e.jsx("pre",{className:"lang__body",children:`<!-- JSON-LD — рекомендуемый формат -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "PlantExplorer — определение растений по фото",
  "author": {
    "@type": "Person",
    "name": "Александр"
  },
  "datePublished": "2024-06-01",
  "image": "https://example.com/og-preview.png",
  "publisher": {
    "@type": "Organization",
    "name": "PlantExplorer",
    "logo": {
      "@type": "ImageObject",
      "url": "https://example.com/logo.png"
    }
  }
}
<\/script>`}),e.jsxs("div",{className:"lang__body",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Микроразметка"})," — это способ сообщить поисковым системам структуру и смысл контента на странице. Google, Яндекс и другие используют её для:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Отображения Rich Snippets"}),e.jsx("li",{className:"lang__li",children:"Карточек с рейтингами, отзывами, событиями"}),e.jsx("li",{className:"lang__li",children:"Локальных бизнес-карт"}),e.jsx("li",{className:"lang__li",children:"FAQ и How-to сниппетов"})]})]}),e.jsx("h4",{className:"lang__h4",children:"Популярные типы микроразметки"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Тип"}),e.jsx("th",{children:"Описание"}),e.jsx("th",{children:"Пример"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"Article"}),e.jsx("td",{children:"Статьи, блоги"}),e.jsx("td",{children:"Новостная статья, блог-пост"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Product"}),e.jsx("td",{children:"Товар"}),e.jsx("td",{children:"Интернет-магазин, цена, рейтинг"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Event"}),e.jsx("td",{children:"События"}),e.jsx("td",{children:"Концерт, выставка, онлайн-вебинар"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"FAQPage"}),e.jsx("td",{children:"Вопрос-ответ"}),e.jsx("td",{children:"Раздел с часто задаваемыми вопросами"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"HowTo"}),e.jsx("td",{children:"Пошаговые инструкции"}),e.jsx("td",{children:"Как посадить растение"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Organization / LocalBusiness"}),e.jsx("td",{children:"Компания или локальный бизнес"}),e.jsx("td",{children:"Контакты, адрес, часы работы"})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Recipe"}),e.jsx("td",{children:"Рецепты"}),e.jsx("td",{children:"Ингредиенты, время готовки, рейтинг"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Пример микроразметки товара"}),e.jsx("pre",{className:"lang__body",children:`<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Садовые перчатки",
  "image": "https://example.com/gloves.jpg",
  "description": "Прочные перчатки для работы в саду",
  "sku": "12345",
  "brand": {
    "@type": "Brand",
    "name": "GardenPro"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/gloves",
    "priceCurrency": "RUB",
    "price": "499",
    "availability": "https://schema.org/InStock"
  }
}
<\/script>`}),e.jsx("h4",{className:"lang__h4",children:"Советы по микроразметке"}),e.jsx("div",{className:"lang__body",children:e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Используй ",e.jsx("strong",{children:"JSON-LD"})," — Google рекомендует"]}),e.jsx("li",{className:"lang__li",children:"Не дублируй контент — данные должны совпадать с видимым текстом"}),e.jsxs("li",{className:"lang__li",children:["Проверяй через"," ",e.jsx("a",{href:"https://search.google.com/test/rich-results",target:"_blank",rel:"noreferrer",children:"Rich Results Test"})]}),e.jsx("li",{className:"lang__li",children:"Можно комбинировать несколько типов (например, Article + FAQ)"}),e.jsxs("li",{className:"lang__li",children:["Следи за актуальной схемой на"," ",e.jsx("a",{href:"https://schema.org",target:"_blank",rel:"noreferrer",children:"schema.org"})]})]})})]})}function rp(){return e.jsxs("div",{className:"container lang",children:[e.jsx(Vs,{}),e.jsxs("section",{className:"lang__section",children:[e.jsx("h2",{className:"lang__header",id:"ts",children:"SEO — Полная шпаргалка"}),e.jsx(sp,{}),e.jsx(ap,{}),e.jsx(tp,{}),e.jsx(ip,{}),e.jsx(cp,{}),e.jsx(np,{})]}),e.jsx(Qs,{})]})}function dp(){const c=(o,d)=>{o.preventDefault();const x=document.getElementById(d);x&&x.scrollIntoView({behavior:"smooth"})},u=[{id:"intro",label:"Основы Git"},{id:"setup",label:"Настройка"},{id:"repo",label:"Репозитории"},{id:"branch",label:"Ветки"},{id:"commit",label:"Коммиты"},{id:"sync",label:"Pull / Push / Fetch"},{id:"merge",label:"Merge / Rebase"},{id:"conflict",label:"Конфликты и откаты"},{id:"github",label:"GitHub"},{id:"tips",label:"Советы"},{id:"examples",label:"Примеры"}];return e.jsx("nav",{className:"lang__mini-nav",children:u.map((o,d)=>e.jsxs("div",{children:[e.jsx("button",{onClick:x=>c(x,o.id),children:o.label}),d<u.length-1&&" | "]},o.id))})}function hp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"intro",children:"Основы Git"}),e.jsx("p",{className:"lang__body",children:"Git — это распределённая система контроля версий, которая позволяет отслеживать изменения в коде, работать в команде и вести историю проекта. GitHub — это облачный сервис для хранения Git-репозиториев и совместной работы над проектами."}),e.jsx("p",{className:"lang__body",children:"Основное отличие Git и GitHub: Git работает локально на вашем компьютере, а GitHub хранит удалённые репозитории и позволяет синхронизировать изменения между разработчиками."}),e.jsx("h4",{className:"lang__h4",children:"Базовые команды Git"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Команда"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"git init"}),e.jsx("td",{children:"Создать новый локальный репозиторий"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git status"}),e.jsx("td",{children:"Показать статус файлов и изменений"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git log"}),e.jsx("td",{children:"Просмотр истории коммитов"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git diff"}),e.jsx("td",{children:"Показать различия между изменениями"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git clone <url>"}),e.jsx("td",{children:"Скопировать удалённый репозиторий на локальный компьютер"})]})]})]}),e.jsx("pre",{className:"lang__body",children:`# Создать новый репозиторий
git init

# Проверить статус файлов
git status

# Просмотреть историю коммитов
git log

# Показать различия в коде
git diff

# Клонировать удалённый репозиторий
git clone <url>`})]})}function op(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"setup",children:"Настройка Git и GitHub"}),e.jsxs("p",{className:"lang__body",children:["Перед началом работы с Git важно настроить своё имя и электронную почту, чтобы коммиты отображались корректно. Это делается с помощью команды ",e.jsx("strong",{children:"git config"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"Настройка имени и почты"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Команда"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:'git config --global user.name "Ваше имя"'}),e.jsx("td",{children:"Установить глобальное имя пользователя"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:'git config --global user.email "email@example.com"'}),e.jsx("td",{children:"Установить глобальный email пользователя"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git config --list"}),e.jsx("td",{children:"Проверить текущие настройки Git"})]})]})]}),e.jsx("pre",{className:"lang__body",children:`# Установить имя пользователя
git config --global user.name "Aleksandr"

# Установить email
git config --global user.email "alex@example.com"

# Проверить настройки
git config --list`}),e.jsx("h4",{className:"lang__h4",children:"Настройка подключения к GitHub"}),e.jsx("p",{className:"lang__body",children:"Для работы с удалёнными репозиториями GitHub можно использовать HTTPS или SSH. Рекомендуется настроить SSH-ключ для удобного и безопасного доступа без ввода пароля."}),e.jsx("pre",{className:"lang__body",children:`# Проверка подключения к GitHub по SSH
ssh -T git@github.com

# Если всё настроено правильно, увидите сообщение приветствия от GitHub`}),e.jsxs("p",{className:"lang__body",children:["Для проверки списка подключённых удалённых репозиториев используется команда ",e.jsx("strong",{children:"git remote -v"}),"."]}),e.jsx("pre",{className:"lang__body",children:`# Показать подключённые удалённые репозитории
git remote -v`})]})}function up(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"repo",children:"Работа с репозиториями"}),e.jsx("p",{className:"lang__body",children:"Репозиторий — это место, где хранится весь код проекта с историей изменений. Git позволяет работать с локальными репозиториями, а GitHub — с удалёнными."}),e.jsx("h4",{className:"lang__h4",children:"Клонирование удалённого репозитория"}),e.jsxs("p",{className:"lang__body",children:["Чтобы получить копию существующего репозитория на локальный компьютер, используется команда ",e.jsx("strong",{children:"git clone"}),"."]}),e.jsx("pre",{className:"lang__body",children:`# Клонировать репозиторий с GitHub
git clone https://github.com/username/repo.git`}),e.jsx("h4",{className:"lang__h4",children:"Создание нового локального репозитория и привязка к GitHub"}),e.jsx("p",{className:"lang__body",children:"Для создания нового репозитория сначала инициализируем локальный репозиторий и связываем его с удалённым."}),e.jsx("pre",{className:"lang__body",children:`# Создать новый локальный репозиторий
git init

# Добавить удалённый репозиторий
git remote add origin https://github.com/username/new-repo.git

# Проверить подключение к удалённому репозиторию
git remote -v`}),e.jsx("h4",{className:"lang__h4",children:"Проверка удалённых репозиториев"}),e.jsxs("p",{className:"lang__body",children:["Чтобы узнать, какие удалённые репозитории подключены к вашему локальному репозиторию, используется команда"," ",e.jsx("strong",{children:"git remote -v"}),"."]}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Команда"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"git clone <url>"}),e.jsx("td",{children:"Скопировать удалённый репозиторий на локальный компьютер"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git init"}),e.jsx("td",{children:"Создать новый локальный репозиторий"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git remote add origin <url>"}),e.jsx("td",{children:"Привязать локальный репозиторий к удалённому"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git remote -v"}),e.jsx("td",{children:"Проверить список подключённых удалённых репозиториев"})]})]})]})]})}function xp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"branch",children:"Ветки (Branch)"}),e.jsxs("p",{className:"lang__body",children:["Ветки позволяют работать над разными фичами или исправлениями одновременно, не мешая основной версии проекта. Обычно основная ветка называется ",e.jsx("strong",{children:"main"})," или"," ",e.jsx("strong",{children:"master"}),", а для новых функций создаются отдельные ветки."]}),e.jsxs("p",{className:"lang__body",children:["В Git есть две основные команды для переключения веток:",e.jsx("strong",{children:"git checkout"})," (старый способ) и"," ",e.jsx("strong",{children:"git switch"})," (современный вариант).",e.jsx("br",{}),e.jsx("strong",{children:"git checkout"})," использовалась долгое время и выполняет сразу несколько действий: переключение ветки и восстановление файлов. Иногда это может быть запутанно для новичков.",e.jsx("br",{}),e.jsx("strong",{children:"git switch"})," введена в новых версиях Git и предназначена только для переключения веток — это безопаснее и понятнее."]}),e.jsxs("p",{className:"lang__body",children:["Аналогично, для создания новой ветки и сразу перехода на неё:",e.jsx("strong",{children:"git checkout -b <name>"})," — старый способ,",e.jsx("strong",{children:"git switch -c <name>"})," — современный и рекомендуемый вариант.",e.jsx("br",{}),"Рекомендуется использовать ",e.jsx("strong",{children:"git switch"})," и"," ",e.jsx("strong",{children:"git switch -c"})," для новых проектов, так как синтаксис проще, меньше риск случайно изменить файлы и история команд становится более читаемой."]}),e.jsx("h4",{className:"lang__h4",children:"Создание и переключение веток"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Команда"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"git branch <name>"}),e.jsx("td",{children:"Создать новую ветку"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git checkout <name>"}),e.jsx("td",{children:"Переключиться на существующую ветку (старый способ)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git switch <name>"}),e.jsx("td",{children:"Переключиться на ветку (современный вариант, рекомендуется)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git checkout -b <name>"}),e.jsx("td",{children:"Создать новую ветку и сразу на неё переключиться (старый способ)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git switch -c <name>"}),e.jsx("td",{children:"Создать и переключиться на новую ветку (современный вариант, рекомендуется)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git branch"}),e.jsx("td",{children:"Показать список локальных веток"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git branch -a"}),e.jsx("td",{children:"Показать все ветки, включая удалённые"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git branch -d <name>"}),e.jsx("td",{children:"Удалить локальную ветку"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Примеры команд"}),e.jsx("pre",{className:"lang__body",children:`# Создать новую ветку
git branch feature-login

# Переключиться на ветку
git checkout feature-login   # старый способ
git switch feature-login     # современный вариант (рекомендуется)

# Создать и сразу перейти на ветку
git checkout -b feature-header   # старый способ
git switch -c feature-header     # современный вариант (рекомендуется)

# Просмотреть все локальные ветки
git branch

# Просмотреть все ветки, включая удалённые
git branch -a

# Удалить ветку
git branch -d feature-login`})]})}function jp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"commit",children:"Коммиты (Commits)"}),e.jsx("p",{className:"lang__body",children:"Коммит — это сохранение состояния проекта в истории Git. Каждый коммит имеет уникальный идентификатор и содержит информацию о том, какие изменения были внесены, кем и когда."}),e.jsx("h4",{className:"lang__h4",children:"Добавление изменений и создание коммитов"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Команда"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"git add <file>"}),e.jsx("td",{children:"Добавить конкретный файл в индекс (staging area)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git add ."}),e.jsx("td",{children:"Добавить все изменения в текущей директории"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:'git commit -m "сообщение"'}),e.jsx("td",{children:"Создать коммит с описанием изменений"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git commit --amend"}),e.jsx("td",{children:"Редактировать последний коммит (например, исправить сообщение или добавить изменения)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git log"}),e.jsx("td",{children:"Посмотреть историю коммитов"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git log --oneline --graph --all"}),e.jsx("td",{children:"Сокращённая графическая история всех веток"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Примеры команд"}),e.jsx("pre",{className:"lang__body",children:`# Добавить конкретный файл в индекс
git add index.html

# Добавить все изменения в текущей директории
git add .

# Создать коммит с сообщением
git commit -m "Добавил главную страницу"

# Изменить последний коммит
git commit --amend -m "Исправил сообщение коммита"

# Просмотреть историю коммитов
git log

# Сокращённая графическая история
git log --oneline --graph --all`})]})}function mp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"sync",children:"Синхронизация с GitHub (Pull / Push / Fetch)"}),e.jsx("p",{className:"lang__body",children:"Чтобы работать с удалённым репозиторием на GitHub, необходимо синхронизировать изменения. Git предоставляет команды для отправки и получения изменений между локальной и удалённой версиями."}),e.jsx("h4",{className:"lang__h4",children:"Основные команды синхронизации"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Команда"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"git push origin <branch>"}),e.jsx("td",{children:"Отправить локальные изменения на удалённый репозиторий"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git pull"}),e.jsx("td",{children:"Получить изменения с удалённого репозитория и автоматически слить с локальными"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git fetch"}),e.jsx("td",{children:"Получить изменения с удалённого репозитория без слияния"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git pull --rebase"}),e.jsx("td",{children:"Получить изменения и переместить локальные коммиты поверх удалённых"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Примеры команд"}),e.jsx("pre",{className:"lang__body",children:`# Отправить текущую ветку на GitHub
git push origin main

# Получить изменения с удалённого репозитория и слить с локальными
git pull

# Получить изменения без слияния (только обновление информации о ветках)
git fetch

# Получить изменения и применить rebase для локальных коммитов
git pull --rebase`}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Совет:"})," при совместной работе рекомендуется использовать ",e.jsx("code",{children:"git pull --rebase"}),", чтобы история коммитов оставалась линейной и проще было отслеживать изменения."]})]})}function _p(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"merge",children:"Merge / Rebase"}),e.jsxs("p",{className:"lang__body",children:["Когда работа над функцией закончена, изменения из отдельной ветки необходимо объединить с основной веткой. Git предоставляет два способа объединения: ",e.jsx("strong",{children:"merge"})," и"," ",e.jsx("strong",{children:"rebase"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"Merge (слияние)"}),e.jsx("p",{className:"lang__body",children:"Merge объединяет изменения из одной ветки в другую, создавая новый коммит слияния."}),e.jsx("pre",{className:"lang__body",children:`# Переключаемся на основную ветку
git checkout main

# Сливаем изменения из ветки feature
git merge feature-login`}),e.jsx("h4",{className:"lang__h4",children:"Rebase"}),e.jsx("p",{className:"lang__body",children:"Rebase переносит ваши локальные коммиты поверх изменений из другой ветки, делая историю проекта более линейной."}),e.jsx("pre",{className:"lang__body",children:`# Переключаемся на ветку с изменениями
git checkout feature-login

# Применяем rebase на основе main
git rebase main`}),e.jsx("h4",{className:"lang__h4",children:"Разрешение конфликтов"}),e.jsx("p",{className:"lang__body",children:"При слиянии или rebase могут возникнуть конфликты, если изменения в одной и той же строке файла отличаются. Git помечает конфликтные участки, и их нужно исправить вручную."}),e.jsx("pre",{className:"lang__body",children:`# Проверка статуса после конфликта
git status

# Просмотр различий
git diff

# После исправления конфликта добавляем файл в индекс
git add <file>

# Для merge: создаём коммит слияния
git commit

# Для rebase: продолжаем процесс
git rebase --continue

# Отмена merge в случае ошибки
git merge --abort`}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Совет:"})," использовать ",e.jsx("code",{children:"rebase"})," удобно для линейной истории, а ",e.jsx("code",{children:"merge"})," — для сохранения информации о ветках и объединений."]})]})}function gp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"conflict",children:"Конфликты и откаты"}),e.jsx("p",{className:"lang__body",children:"При совместной работе над проектом могут возникать конфликты, если разные ветки изменяли одни и те же строки кода. Git помечает эти конфликты, и их нужно исправлять вручную. Также важно уметь откатывать изменения, если что-то пошло не так."}),e.jsx("h4",{className:"lang__h4",children:"Работа с конфликтами"}),e.jsx("p",{className:"lang__body",children:"После слияния или rebase Git покажет конфликтные файлы. Их можно проверить и исправить с помощью:"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Команда"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"git status"}),e.jsx("td",{children:"Показать файлы с конфликтами"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git diff"}),e.jsx("td",{children:"Посмотреть различия в файлах с конфликтами"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git add <file>"}),e.jsx("td",{children:"После исправления конфликта добавить файл в индекс"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git merge --abort"}),e.jsx("td",{children:"Отменить процесс слияния при ошибке"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"git rebase --continue"}),e.jsx("td",{children:"Продолжить rebase после разрешения конфликта"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Откат изменений"}),e.jsx("p",{className:"lang__body",children:"Git позволяет отменять изменения на разных этапах работы: в рабочей директории, в индексе или в истории коммитов."}),e.jsx("pre",{className:"lang__body",children:`# Отменить изменения в рабочей директории
git restore <file>

# Убрать файл из staged (индекса)
git reset HEAD <file>

# Создать новый коммит, отменяющий предыдущий
git revert <commit>

# Жёсткий откат к определённому коммиту (все изменения будут потеряны)
git reset --hard <commit>`}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Совет:"})," Перед применением"," ",e.jsx("code",{children:"git reset --hard"})," убедитесь, что вы не потеряете нужные изменения."]})]})}function fp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"github",children:"GitHub специфично"}),e.jsx("p",{className:"lang__body",children:"GitHub — это облачный сервис для хранения Git-репозиториев и совместной работы над проектами. Он предоставляет удобные инструменты для командной работы, контроля версий и код-ревью."}),e.jsx("h4",{className:"lang__h4",children:"Основные возможности GitHub"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Функция"}),e.jsx("th",{children:"Описание"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Fork"}),e.jsx("td",{children:"Создать свою копию чужого репозитория для внесения изменений"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Pull Request (PR)"}),e.jsx("td",{children:"Предложить изменения из своей ветки или форка в основной репозиторий"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Issues"}),e.jsx("td",{children:"Отслеживание багов, задач и идей для проекта"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Review"}),e.jsx("td",{children:"Просмотр и проверка изменений, предложенных в Pull Request"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Projects / Boards"}),e.jsx("td",{children:"Управление задачами и прогрессом команды"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Branch Protection"}),e.jsx("td",{children:"Защита веток от прямых изменений без review"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Actions / CI"}),e.jsx("td",{children:"Автоматизация процессов: сборка, тестирование, деплой"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"Примеры работы с Pull Request"}),e.jsx("pre",{className:"lang__body",children:`# 1. Создать новую ветку для изменения
git checkout -b feature-login

# 2. Внести изменения, добавить и закоммитить их
git add .
git commit -m "Добавил страницу логина"

# 3. Отправить ветку на GitHub
git push origin feature-login

# 4. Создать Pull Request через веб-интерфейс GitHub
#    или использовать gh CLI: gh pr create`}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Совет:"})," для командной работы всегда создавайте отдельные ветки для фич и используйте Pull Request для объединения с основной веткой. Это позволяет вести чистую историю и делать ревью кода."]})]})}function pp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"tips",children:"Советы фронтендеру"}),e.jsx("p",{className:"lang__body",children:"Вот несколько практических советов по работе с Git и GitHub, которые помогут поддерживать чистую историю и удобную командную работу:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Делайте маленькие коммиты:"})," так легче отслеживать изменения и при необходимости откатывать их."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Пишите понятные сообщения коммитов:"})," ","описывайте суть изменений, чтобы коллеги понимали, что было сделано."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Работайте через feature-ветки:"})," каждая новая фича или исправление ошибок должны быть в отдельной ветке."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Используйте .gitignore:"})," исключайте из репозитория лишние файлы, такие как node_modules, сборки, временные файлы."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Обновляйте локальный main:"})," регулярно подтягивайте изменения с основной ветки через"," ",e.jsx("code",{children:"git pull --rebase origin main"}),"."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Разрешайте конфликты аккуратно:"})," всегда проверяйте, что вы не потеряли нужный код при слиянии или rebase."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Используйте Pull Request для объединения веток:"})," ","это позволяет делать ревью кода и вести чистую историю проекта."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Смотрите граф истории:"})," ",e.jsx("code",{children:"git log --oneline --graph --all"})," помогает видеть, как ветки сливаются и развиваются."]})]}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Совет:"})," регулярно практикуйтесь с Git, создавайте тестовые ветки, сливайте их и откатывайте изменения — это поможет чувствовать себя уверенно при работе в реальных проектах."]})]})}function yp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"examples",children:"Примеры работы с Git"}),e.jsx("p",{className:"lang__body",children:"Ниже показан полный workflow с ветками и GitHub, как это делается в реальных проектах. Мы создаём ветку, делаем изменения, пушим на GitHub и объединяем с основной веткой."}),e.jsx("h4",{className:"lang__h4",children:"1. Создание новой ветки и работа в ней"}),e.jsx("pre",{className:"lang__body",children:`# Перейти на основную ветку
git switch main

# Создать новую ветку для фичи и сразу перейти на неё
git switch -c feature-login

# Проверить текущую ветку
git branch
# => main
# => feature-login (выбрана)`}),e.jsxs("p",{className:"lang__body",children:["Теперь мы находимся в ветке ",e.jsx("code",{children:"feature-login"})," и можем делать изменения в коде."]}),e.jsx("h4",{className:"lang__h4",children:"2. Добавление изменений и коммит"}),e.jsx("pre",{className:"lang__body",children:`# Посмотреть статус изменений
git status

# Добавить изменённые файлы в staging
git add .

# Создать коммит с описанием
git commit -m "Добавил страницу логина"`}),e.jsx("h4",{className:"lang__h4",children:"3. Отправка ветки на GitHub"}),e.jsx("pre",{className:"lang__body",children:`# Отправить ветку на GitHub
git push origin feature-login

# Проверить удалённые ветки
git branch -r
# => origin/main
# => origin/feature-login`}),e.jsx("h4",{className:"lang__h4",children:"4. Слияние ветки с main"}),e.jsx("pre",{className:"lang__body",children:`# Перейти на основную ветку
git switch main

# Обновить локальную main
git pull origin main

# Слить изменения из feature-login
git merge feature-login

# Если всё ок, пушим изменения в GitHub
git push origin main`}),e.jsx("h4",{className:"lang__h4",children:"5. Удаление локальной и удалённой ветки"}),e.jsx("pre",{className:"lang__body",children:`# Удалить локальную ветку
git branch -d feature-login

# Удалить ветку на GitHub
git push origin --delete feature-login`}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Совет:"})," такой workflow — это базовая практика командной работы. Создаём отдельные ветки для фич, делаем коммиты, пушим на GitHub, а потом объединяем с основной веткой через merge или Pull Request."]}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Комментарий при merge:"})," ",e.jsx("br",{}),"- Если вы делаете"," ",e.jsx("code",{children:"git merge <ветка>"})," и **конфликтов нет**, Git автоматически создаёт коммит слияния с сообщением вроде: ",e.jsx("br",{}),e.jsx("code",{children:"Merge branch 'feature-login' into main"}),". Писать своё сообщение вручную **не нужно**. ",e.jsx("br",{}),"- Если есть **конфликты**, после их разрешения используйте:"," ",e.jsx("code",{children:"git add <файл>"})," и ",e.jsx("code",{children:"git commit"}),", где можно написать **своё сообщение коммита слияния**, чтобы пояснить изменения."]})]})}function Np(){return e.jsxs("div",{className:"container lang",children:[e.jsx(Vs,{}),e.jsxs("section",{className:"lang__section",children:[e.jsx("h2",{className:"lang__header",id:"Github",children:"Git — Полная шпаргалка"}),e.jsx(dp,{}),e.jsx(hp,{}),e.jsx(op,{}),e.jsx(up,{}),e.jsx(xp,{}),e.jsx(jp,{}),e.jsx(mp,{}),e.jsx(_p,{}),e.jsx(gp,{}),e.jsx(fp,{}),e.jsx(pp,{}),e.jsx(yp,{})]}),e.jsx(Qs,{})]})}function bp(){const c=(o,d)=>{o.preventDefault();const x=document.getElementById(d);x&&x.scrollIntoView({behavior:"smooth"})},u=[{id:"intro",label:"Введение"},{id:"advantages",label:"Преимущества Next.js"},{id:"pages",label:"Pages vs App Router"},{id:"metadata",label:"Метаданные"},{id:"routing",label:"Маршрутизация"},{id:"data-fetching",label:"Загрузка данных"},{id:"params-searchparams",label:"Params и SearchParams"},{id:"hierarchy",label:"Иерархия компонентов"},{id:"parallel-routes",label:"Parallel Routes"},{id:"intercepting-routes",label:"Intercepting Routes"},{id:"caching",label:"Кэширование"},{id:"rsc-lifecycle",label:"Жизненный цикл RSC"},{id:"generate-static-params",label:"generateStaticParams"},{id:"api-routes",label:"API Routes"},{id:"deployment",label:"Деплой"},{id:"tips",label:"Советы"},{id:"examples",label:"Примеры"}];return e.jsx("nav",{className:"lang__mini-nav",children:u.map((o,d)=>e.jsxs("div",{children:[e.jsx("button",{onClick:x=>c(x,o.id),children:o.label}),d<u.length-1&&" | "]},o.id))})}function vp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"intro",children:"Введение в Next.js"}),e.jsx("p",{className:"lang__body",children:'Next.js — это фреймворк поверх React, который добавляет серверный рендеринг, статическую генерацию страниц, маршрутизацию, API-роуты и оптимизацию производительности "из коробки".'}),e.jsx("p",{className:"lang__body",children:"Основное отличие Next.js от обычного React:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"React:"})," библиотека для построения UI. Нужно самому настраивать роутинг, сборку, SSR или SSG."]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"Next.js:"})," фреймворк, который готов сразу для production: маршрутизация по файлам, серверная генерация, оптимизация изображений, API-роуты."]})]}),e.jsx("h4",{className:"lang__h4",children:"Когда использовать Next.js"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Проекты, где важен SEO (страницы рендерятся на сервере)."}),e.jsx("li",{className:"lang__li",children:"Сайты с динамическим контентом и API (например, блоги, маркетплейсы)."}),e.jsx("li",{className:"lang__li",children:"Проекты с высокой производительностью и быстрым Time-to-Interactive."})]}),e.jsx("h4",{className:"lang__h4",children:"Структура проекта Next.js"}),e.jsx("pre",{className:"lang__body",children:`my-app/
├─ pages/          # Страницы приложения, каждая .js/.jsx файл = маршрут
│  ├─ index.js     # Главная страница (/)
│  ├─ about.js     # Пример страницы (/about)
│  └─ api/         # API роуты (/api/...)
├─ public/         # Статические файлы (картинки, favicon)
├─ styles/         # CSS / Sass стили
├─ components/     # Компоненты React
├─ node_modules/
├─ package.json
└─ next.config.js  # Настройки Next.js`}),e.jsxs("p",{className:"lang__body",children:["Основная идея: файлы в папке ",e.jsx("strong",{children:"pages"})," ","автоматически становятся маршрутами. Например,"," ",e.jsx("strong",{children:"pages/about.js"})," доступна по адресу"," ",e.jsx("code",{children:"/about"}),"."]}),e.jsx("p",{className:"lang__body",children:"Мы выбираем Next.js, потому что он делает React-приложение полноценным веб-сайтом: есть автоматическая маршрутизация, рендеринг на сервере или генерация статических страниц для скорости и SEO, встроенные API роуты и готовые оптимизации. То есть вместо того, чтобы самому настраивать всё это в React, Next.js даёт “готовый каркас” и ускоряет разработку."})]})}function Sp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"advantages",children:"Преимущества Next.js"}),e.jsx("p",{className:"lang__body",children:"Next.js предоставляет множество возможностей, которые делают разработку удобнее и проекты более производительными. Рассмотрим основные преимущества."}),e.jsx("h4",{className:"lang__h4",children:"1. Серверный рендеринг (SSR)"}),e.jsx("p",{className:"lang__body",children:"В обычном React все рендерится на стороне клиента. В Next.js можно рендерить страницы на сервере, что ускоряет первую загрузку и улучшает SEO."}),e.jsx("pre",{className:"lang__body",children:`export async function getServerSideProps(context) {
  // Данные будут загружены на сервере при каждом запросе
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return { props: { data } };
}

export default function Page({ data }) {
  return <div>{JSON.stringify(data)}</div>;
}`}),e.jsx("h4",{className:"lang__h4",children:"2. Статическая генерация (SSG)"}),e.jsx("p",{className:"lang__body",children:"Страницы можно генерировать заранее на этапе сборки, что делает сайт максимально быстрым."}),e.jsx("pre",{className:"lang__body",children:`export async function getStaticProps() {
  // Данные будут загружены во время сборки проекта
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return { props: { data } };
}

export default function Page({ data }) {
  return <div>{JSON.stringify(data)}</div>;
}`}),e.jsx("h4",{className:"lang__h4",children:"3. Incremental Static Regeneration (ISR)"}),e.jsx("p",{className:"lang__body",children:"Позволяет обновлять статические страницы после сборки через определённый интервал, не перестраивая весь сайт."}),e.jsx("pre",{className:"lang__body",children:`export async function getStaticProps() {
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return {
    props: { data },
    revalidate: 60, // обновление страницы раз в 60 секунд
  };
}`}),e.jsx("h4",{className:"lang__h4",children:"4. Автоматическая маршрутизация"}),e.jsxs("p",{className:"lang__body",children:["Файлы в папке ",e.jsx("strong",{children:"pages"})," автоматически становятся маршрутами. Поддерживаются динамические маршруты, catch-all routes и nested routes."]}),e.jsx("pre",{className:"lang__body",children:`pages/
├─ index.js       // /
├─ about.js       // /about
├─ blog/[id].js   // /blog/1, /blog/2
└─ dashboard/settings.js // /dashboard/settings`}),e.jsx("h4",{className:"lang__h4",children:"5. Оптимизация изображений"}),e.jsxs("p",{className:"lang__body",children:["Next.js предоставляет компонент ",e.jsx("code",{children:"<Image>"}),", который автоматически оптимизирует изображения, lazy-loading и поддерживает responsive размеры."]}),e.jsx("pre",{className:"lang__body",children:`import Image from 'next/image';

export default function MyImage() {
  return (
    <Image
      src="/example.jpg"
      alt="Пример изображения"
      width={600}
      height={400}
    />
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"6. Производительность и SEO"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"SSR и SSG ускоряют первую загрузку страниц."}),e.jsx("li",{className:"lang__li",children:"Автоматическая оптимизация JavaScript и CSS."}),e.jsx("li",{className:"lang__li",children:"SEO улучшается за счет серверного рендеринга и статических страниц."})]}),e.jsx("h4",{className:"lang__h4",children:"7. Поддержка API роутов"}),e.jsxs("p",{className:"lang__body",children:["Можно создавать серверные функции прямо в проекте через"," ",e.jsx("strong",{children:"pages/api"}),", без отдельного бэкенда."]}),e.jsx("pre",{className:"lang__body",children:`// pages/api/hello.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js API!' });
}`})]})}function Tp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"pages",children:"Страницы и маршруты в Next.js (App Router)"}),e.jsxs("p",{className:"lang__body",children:["В Next.js 13+ с App Router все страницы находятся в папке"," ",e.jsx("strong",{children:"app"}),". Каждый сегмент маршрута представляет собой папку, а внутри обязательно ",e.jsx("code",{children:"page.js"})," для страницы. Дополнительно можно создавать ",e.jsx("code",{children:"layout.js"}),","," ",e.jsx("code",{children:"loading.js"}),", ",e.jsx("code",{children:"error.js"}),","," ",e.jsx("code",{children:"not-found.js"})," и ",e.jsx("code",{children:"route.js"})," для API."]}),e.jsx("h4",{className:"lang__h4",children:"Структура страниц (с пояснениями)"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Файл"}),e.jsx("th",{children:"Назначение"}),e.jsx("th",{children:"Пример URL"}),e.jsx("th",{children:"Объяснение"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"app/page.js"}),e.jsx("td",{children:"Главная страница"}),e.jsx("td",{children:"/"}),e.jsx("td",{children:"Просто главная страница приложения"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"app/about/page.js"}),e.jsx("td",{children:'Страница "О нас"'}),e.jsx("td",{children:"/about"}),e.jsx("td",{children:"Статическая страница, легко добавить новые страницы"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"app/products/[productid]/page.js"}),e.jsx("td",{children:"Динамическая страница продукта"}),e.jsx("td",{children:"/products/1"}),e.jsx("td",{children:"Маршрут с переменной: [productid] подставляется в URL"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"app/docs/[...slug]/page.js"}),e.jsx("td",{children:"Catch-all маршрут"}),e.jsx("td",{children:"/docs/section1/subsection2"}),e.jsx("td",{children:"Позволяет обрабатывать несколько уровней вложенности в одном файле. slug = ['section1', 'subsection2'] → легко строить документацию или каталоги"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"app/docs/[[...slug]]/page.js"}),e.jsx("td",{children:"Optional catch-all"}),e.jsx("td",{children:"/docs или /docs/section1/subsection2"}),e.jsx("td",{children:"Такой маршрут работает как catch-all, но ещё допускает отсутствие параметров. Например, можно открыть /docs без slug"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"app/(auth)/login/page.js"}),e.jsx("td",{children:"Группировка маршрутов с layout"}),e.jsx("td",{children:"/login"}),e.jsx("td",{children:"Папка с круглым названием (например, auth) используется для общих layout’ов для всех страниц внутри"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"layout.js"}),e.jsx("td",{children:"Лейаут сегмента маршрута"}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Можно добавить общие шапку, футер, навигацию для всех страниц сегмента"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"loading.js"}),e.jsx("td",{children:"Компонент загрузки"}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Показывается, пока серверный компонент загружается"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"error.js"}),e.jsx("td",{children:"Обработка ошибок"}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Если что-то упадёт внутри сегмента, отобразится этот компонент"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"not-found.js"}),e.jsx("td",{children:"Компонент 404"}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Если страница не найдена, показываем кастомную 404"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"template.js"}),e.jsx("td",{children:"Повторное использование layout"}),e.jsx("td",{children:"—"}),e.jsx("td",{children:"Можно использовать один layout для разных страниц, не дублируя код"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"route.js"}),e.jsx("td",{children:"API маршруты в App Router"}),e.jsx("td",{children:"/api/..."}),e.jsx("td",{children:"Позволяет создавать серверные функции прямо внутри app, без pages/api"})]})]})]}),e.jsx("h4",{className:"lang__h4",children:"not-found.js — обработка 404 страниц"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"not-found.js"})," используется в Next.js 13+ с App Router для отображения страниц, которые не найдены. Он может быть глобальным (в корне ",e.jsx("code",{children:"app/not-found.js"}),") или локальным в сегменте маршрута (например,"," ",e.jsx("code",{children:"app/blog/not-found.js"}),")."]}),e.jsxs("p",{className:"lang__body",children:["В серверных компонентах можно вызвать функцию"," ",e.jsx("code",{children:"notFound()"})," из ",e.jsx("code",{children:"next/navigation"}),", чтобы автоматически показать соответствующий ",e.jsx("code",{children:"not-found.js"}),"."]}),e.jsx("pre",{className:"lang__body",children:`// app/not-found.js
export default function NotFound() {
  return (
    <div>
      <h1>404 — Страница не найдена</h1>
      <p>Извините, такой страницы не существует.</p>
    </div>
  );
}

// app/products/[productid]/page.js
import { notFound } from 'next/navigation';

export default async function ProductPage({ params }) {
  const res = await fetch(\`https://api.example.com/products/\${params.productid}\`);
  const product = await res.json();

  if (!product) {
    notFound(); // покажет not-found.js
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </div>
  );
}`}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Можно делать глобальный 404 для всего приложения"}),e.jsx("li",{className:"lang__li",children:"Можно делать локальный 404 для отдельных сегментов"}),e.jsx("li",{className:"lang__li",children:"Работает с async fetch, SSR и SSG"}),e.jsx("li",{className:"lang__li",children:"Удобно для страниц, которых нет или данные отсутствуют"})]}),e.jsx("h4",{className:"lang__h4",children:"loading.js — индикатор загрузки"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"loading.js"})," используется в Next.js 13+ App Router для отображения состояния загрузки серверных компонентов. Он автоматически рендерится, пока серверный компонент загружается."]}),e.jsx("pre",{className:"lang__body",children:`// app/products/loading.js
export default function Loading() {
  return (
    <div>
      <p>Загрузка данных продукта...</p>
    </div>
  );
}`}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Отображается автоматически при SSR или SSG"}),e.jsx("li",{className:"lang__li",children:"Можно делать глобальный loading.js или локальный для сегмента"}),e.jsx("li",{className:"lang__li",children:"Удобно для больших страниц или slow fetch запросов"})]}),e.jsx("hr",{}),e.jsx("h4",{className:"lang__h4",children:"error.js — обработка ошибок"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"error.js"})," используется для перехвата ошибок в сегменте маршрута. Если что-то падает в серверном компоненте, Next.js покажет этот компонент."]}),e.jsx("pre",{className:"lang__body",children:`// app/products/error.js
'use client'; // error.js всегда клиентский компонент

export default function Error({ error, reset }) {
  return (
    <div>
      <h1>Ошибка загрузки</h1>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Попробовать снова</button>
    </div>
  );
}`}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Позволяет локально обрабатывать ошибки сегмента"}),e.jsx("li",{className:"lang__li",children:"Можно использовать глобальный error.js в корне app/"}),e.jsx("li",{className:"lang__li",children:"Кнопка reset() перезапускает серверный компонент"})]}),e.jsx("hr",{}),e.jsx("h4",{className:"lang__h4",children:"template.js — повторное использование layout"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"template.js"})," позволяет создавать шаблон layout’а, который можно использовать на нескольких страницах, чтобы не дублировать код."]}),e.jsx("pre",{className:"lang__body",children:`// app/dashboard/template.js
import Sidebar from './Sidebar';

export default function DashboardTemplate({ children }) {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main>{children}</main>
    </div>
  );
}

// app/dashboard/settings/page.js
import DashboardTemplate from '../template';

export default function SettingsPage() {
  return (
    <DashboardTemplate>
      <h1>Настройки</h1>
    </DashboardTemplate>
  );
}`}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Шаблон используется для повторного layout’а"}),e.jsx("li",{className:"lang__li",children:"Можно применять на нескольких страницах одного сегмента"}),e.jsx("li",{className:"lang__li",children:"Отличие от layout.js: layout.js применяется автоматически ко всем страницам сегмента"})]}),e.jsx("h4",{className:"lang__h4",children:"Серверные и клиентские компоненты"}),e.jsxs("p",{className:"lang__body",children:["В Next.js 13+ по умолчанию все компоненты — это"," ",e.jsx("strong",{children:"серверные компоненты"})," (Server Components). Они выполняются на сервере и не отправляют лишний JS на клиент."]}),e.jsx("strong",{children:"Серверные компоненты:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Стоят по умолчанию в App Router"}),e.jsx("li",{className:"lang__li",children:"Могут выполнять задачи на стороне сервера: читать файлы, обращаться напрямую к базе данных или API"}),e.jsx("li",{className:"lang__li",children:"Можно использовать async/await и fetch прямо внутри компонента"}),e.jsx("li",{className:"lang__li",children:"Не могут использовать React хуки (useState, useEffect) и обрабатывать пользовательское взаимодействие"}),e.jsx("li",{className:"lang__li",children:"Оптимизируют передачу JS на клиент и ускоряют загрузку страниц"})]}),e.jsxs("p",{className:"lang__body",children:["Чтобы сделать компонент ",e.jsx("strong",{children:"клиентским"})," (Client Component), необходимо добавить в начале файла директиву"," ",e.jsx("code",{children:"'use client'"}),". Клиентские компоненты — это привычные React-компоненты с состоянием и эффектами."]}),e.jsx("strong",{children:"Клиентские компоненты:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Должны начинаться с ",e.jsx("code",{children:"'use client'"})]}),e.jsx("li",{className:"lang__li",children:"можно считать традиционными компонентами React"})]}),e.jsx("pre",{className:"lang__body",children:`// app/components/Counter.js
'use client'; // делаем компонент клиентским

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Счётчик: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
    </div>
  );
}

// Пример серверного компонента, который использует клиентский внутри
// app/products/[productid]/page.js
import Counter from '@/components/Counter';

export default async function ProductPage({ params }) {
  const res = await fetch(\`https://api.example.com/products/\${params.productid}\`);
  const product = await res.json();

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <Counter /> {/* клиентский компонент */}
    </div>
  );
}`})]})}function Rp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"metadata",children:"Метаданные (Metadata) в Next.js"}),e.jsxs("p",{className:"lang__body",children:["В Next.js 13+ можно задавать метаданные для страниц и лейаутов. Метаданные управляют ",e.jsx("strong",{children:"title"}),",",e.jsx("strong",{children:"description"}),", ",e.jsx("strong",{children:"keywords"}),", Open Graph, Twitter Card и другими тегами в <head>."]}),e.jsx("h4",{className:"lang__h4",children:"Основные правила"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Метаданные, заданные в ",e.jsx("code",{children:"page.js"}),", имеют приоритет над метаданными в ",e.jsx("code",{children:"layout.js"}),"."]}),e.jsxs("li",{className:"lang__li",children:["Метаданные ",e.jsx("strong",{children:"не работают"})," в клиентских компонентах (",e.jsx("code",{children:"'use client'"}),"). Если нужно использовать их вместе с клиентскими компонентами, нужно разделять на серверный и клиентский компонент: серверный принимает клиентский и использует метаданные."]}),e.jsxs("li",{className:"lang__li",children:["Можно задавать статические метаданные прямо в файле страницы через экспорт ",e.jsx("code",{children:"metadata"}),"."]})]}),e.jsx("h4",{className:"lang__h4",children:"Пример базовых метаданных"}),e.jsx("pre",{className:"lang__body",children:`// app/page.js
export const metadata = {
  title: 'Мой сайт',
  description: 'Описание моего сайта',
  keywords: ['nextjs', 'react', 'app-router']
};

export default function HomePage() {
  return <h1>Главная страница</h1>;
}`}),e.jsx("h4",{className:"lang__h4",children:"Пример с шаблоном и абсолютным title"}),e.jsx("pre",{className:"lang__body",children:`export const metadata = {
  title: {
    default: 'Главная страница',
    template: '%s | Мой сайт', // шаблон: заменяет %s на title страницы
    absolute: 'Мой сайт — полный заголовок' // можно задать абсолютный title
  },
  description: 'Подробное описание сайта'
};`}),e.jsx("h4",{className:"lang__h4",children:"Объяснение"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"title.default"})," — стандартный заголовок для страницы, если не используется шаблон"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"title.template"})," — позволяет автоматически подставлять название страницы в шаблон, например '%s | Мой сайт'"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("strong",{children:"title.absolute"})," — абсолютный заголовок, который полностью заменяет шаблон"]}),e.jsx("li",{className:"lang__li",children:"description и keywords — обычные метаданные для SEO"})]}),e.jsx("h4",{className:"lang__h4",children:"Совет для использования с клиентскими компонентами"}),e.jsx("p",{className:"lang__body",children:"Если нужно, чтобы клиентский компонент менял какие-то данные, влияющие на метаданные, делаем так:"}),e.jsx("pre",{className:"lang__body",children:`// app/page.js (серверный)
import ClientComponent from './ClientComponent';

export const metadata = {
  title: 'Главная',
  description: 'Описание страницы'
};

export default function Page() {
  return <ClientComponent />;
}

// ClientComponent.js
'use client';

export default function ClientComponent() {
  // интерактивность, useState, useEffect и т.д.
  return <div>Клиентский компонент внутри страницы с метаданными</div>;
}`})]})}function Ep(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"routing",children:"Маршрутизация в Next.js"}),e.jsxs("p",{className:"lang__body",children:["Next.js предоставляет встроенную маршрутизацию, основанную на файловой структуре папки ",e.jsx("strong",{children:"pages"}),". Для навигации между страницами используется компонент"," ",e.jsx("code",{children:"<Link>"})," и хук ",e.jsx("code",{children:"useRouter"}),"."]}),e.jsx("h4",{className:"lang__h4",children:"1. Компонент <Link>"}),e.jsxs("p",{className:"lang__body",children:["Для перехода между страницами без перезагрузки используем"," ",e.jsx("code",{children:"<Link>"})," из 'next/link'."]}),e.jsx("pre",{className:"lang__body",children:`import Link from 'next/link';

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Главная</Link>
      <Link href="/about">О нас</Link>
      <Link href="/blog/1">Блог 1</Link>
    </nav>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"Компонент <Link> с подсветкой активного"}),e.jsxs("p",{className:"lang__body",children:["Для перехода между страницами без перезагрузки используем"," ",e.jsx("code",{children:"<Link>"})," из 'next/link'. Если нужно подсвечивать текущий активный пункт меню, компонент должен быть"," ",e.jsx("strong",{children:"клиентским"}),"."]}),e.jsx("pre",{className:"lang__body",children:`'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './Navbar.css'; // например для стилей

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Главная' },
    { href: '/about', label: 'О нас' },
    { href: '/blog/1', label: 'Блог 1' },
  ];

  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', backgroundColor: '#eee' }}>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          style={{
            textDecoration: pathname === link.href ? 'underline' : 'none',
            color: pathname === link.href ? 'blue' : 'black',
            fontWeight: pathname === link.href ? 'bold' : 'normal'
          }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}`}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Используем ",e.jsx("code",{children:"next/link"})," для переходов без полной перезагрузки страницы"]}),e.jsxs("li",{className:"lang__li",children:["Для подсветки активного пункта используем"," ",e.jsx("code",{children:"usePathname()"})," из 'next/navigation'"]}),e.jsxs("li",{className:"lang__li",children:["Такой компонент должен быть ",e.jsx("code",{children:"'use client'"}),", потому что работает с состоянием URL"]}),e.jsx("li",{className:"lang__li",children:"Пример шапки: горизонтальное меню с отступами и подсветкой текущей страницы"})]}),e.jsx("h4",{className:"lang__h4",children:"2. useRouter"}),e.jsxs("p",{className:"lang__body",children:["Хук ",e.jsx("code",{children:"useRouter"})," позволяет получать текущий маршрут, параметры и выполнять программную навигацию."]}),e.jsx("pre",{className:"lang__body",children:`import { useRouter } from 'next/router';

export default function BlogPost() {
  const router = useRouter();
  const { id } = router.query; // Получаем динамический параметр

  const goHome = () => {
    router.push('/'); // Программная навигация
  };

  return (
    <div>
      <h1>Блог пост: {id}</h1>
      <button onClick={goHome}>На главную</button>
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"3. Query-параметры"}),e.jsxs("p",{className:"lang__body",children:["В Next.js можно передавать параметры через URL, и они будут доступны через ",e.jsx("code",{children:"router.query"}),"."]}),e.jsx("pre",{className:"lang__body",children:`// Переход с query-параметром
<Link href={{ pathname: '/search', query: { q: 'plants' } }}>Поиск растений</Link>

// Получение параметра на странице
import { useRouter } from 'next/router';
const router = useRouter();
const { q } = router.query; // q = 'plants'`}),e.jsx("h4",{className:"lang__h4",children:"4. Динамические маршруты с Link"}),e.jsxs("p",{className:"lang__body",children:["Динамические маршруты легко использовать с"," ",e.jsx("code",{children:"<Link>"}),"."]}),e.jsx("pre",{className:"lang__body",children:`// Переход к блогу с id 5
<Link href="/blog/5">Блог 5</Link>

// Или с объектом
<Link href={{ pathname: '/blog/[id]', query: { id: 5 } }}>Блог 5</Link>`}),e.jsx("h4",{className:"lang__h4",children:"5. Навигация программно"}),e.jsxs("p",{className:"lang__body",children:["Через ",e.jsx("code",{children:"router.push"})," или ",e.jsx("code",{children:"router.replace"})," ","можно менять маршрут программно, например, после формы или редиректа."]}),e.jsx("pre",{className:"lang__body",children:`import { useRouter } from 'next/router';

const router = useRouter();

// Переход с добавлением в историю
router.push('/about');

// Переход без добавления в историю (замена текущего URL)
router.replace('/about');`}),e.jsx("h4",{className:"lang__h4",children:"6. Вложенные маршруты и навигация"}),e.jsx("p",{className:"lang__body",children:"Навигация работает для nested routes так же просто:"}),e.jsx("pre",{className:"lang__body",children:`// Переход к /dashboard/settings
<Link href="/dashboard/settings">Настройки</Link>`}),e.jsx("h4",{className:"lang__h4",children:"Примечания"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Используйте ",e.jsx("strong",{children:"Link"})," для всех внутренних переходов — это быстрее, чем обычный ",e.jsx("code",{children:"<a>"}),"."]}),e.jsxs("li",{className:"lang__li",children:["Хук ",e.jsx("strong",{children:"useRouter"})," удобен для работы с динамическими маршрутами и query-параметрами."]}),e.jsxs("li",{className:"lang__li",children:["Программная навигация через ",e.jsx("code",{children:"router.push"})," полезна для редиректов и действий после событий."]})]})]})}function Cp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"data-fetching",children:"Загрузка данных в Next.js"}),e.jsx("p",{className:"lang__body",children:"Next.js предоставляет несколько способов получения данных для страниц, в зависимости от того, когда и как нужно их загружать."}),e.jsx("h4",{className:"lang__h4",children:"1. getStaticProps (SSG)"}),e.jsx("p",{className:"lang__body",children:"Статическая генерация. Данные загружаются на этапе сборки проекта и страница становится статической."}),e.jsx("pre",{className:"lang__body",children:`export async function getStaticProps() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return {
    props: { posts }, // Передается в компонент страницы
    revalidate: 60,   // Перегенерация страницы каждые 60 секунд (ISR)
  };
}

export default function PostsPage({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"2. getServerSideProps (SSR)"}),e.jsx("p",{className:"lang__body",children:"Серверный рендеринг. Данные загружаются на сервере при каждом запросе пользователя."}),e.jsx("pre",{className:"lang__body",children:`export async function getServerSideProps(context) {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return { props: { posts } };
}

export default function PostsPage({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"3. getStaticPaths (для динамических маршрутов)"}),e.jsxs("p",{className:"lang__body",children:["Используется вместе с ",e.jsx("code",{children:"getStaticProps"})," для генерации динамических маршрутов заранее."]}),e.jsx("pre",{className:"lang__body",children:`// pages/posts/[id].js
export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  const paths = posts.map(post => ({
    params: { id: post.id.toString() }
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const res = await fetch(\`https://api.example.com/posts/\${params.id}\`);
  const post = await res.json();

  return { props: { post } };
}

export default function Post({ post }) {
  return <div>{post.title}</div>;
}`}),e.jsx("h4",{className:"lang__h4",children:"4. Клиентская загрузка данных (SWR / fetch)"}),e.jsx("p",{className:"lang__body",children:"Для интерактивного контента можно загружать данные на клиенте, например с помощью SWR."}),e.jsx("pre",{className:"lang__body",children:`import useSWR from 'swr';

const fetcher = url => fetch(url).then(res => res.json());

export default function PostsClient() {
  const { data, error } = useSWR('/api/posts', fetcher);

  if (error) return <div>Ошибка загрузки</div>;
  if (!data) return <div>Загрузка...</div>;

  return (
    <div>
      {data.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"Сравнение способов"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Метод"}),e.jsx("th",{children:"Когда использовать"}),e.jsx("th",{children:"Особенности"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"getStaticProps"}),e.jsx("td",{children:"Страницы с данными, которые редко меняются"}),e.jsx("td",{children:"Статическая генерация, быстрый load, поддержка ISR"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"getServerSideProps"}),e.jsx("td",{children:"Динамические страницы, данные меняются часто"}),e.jsx("td",{children:"SSR, данные загружаются на сервере при каждом запросе"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"getStaticPaths"}),e.jsx("td",{children:"Динамические маршруты с SSG"}),e.jsx("td",{children:"Генерация всех возможных путей на этапе сборки"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Клиентская загрузка (SWR/fetch)"}),e.jsx("td",{children:"Интерактивный контент, real-time данные"}),e.jsx("td",{children:"Загрузка на клиенте, не блокирует рендер страницы"})]})]})]})]})}function Ap(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"params-searchparams",children:"Params и SearchParams в Next.js"}),e.jsxs("p",{className:"lang__body",children:["В App Router Next.js данные из URL приходят в компонент страницы автоматически через пропсы",e.jsx("code",{children:" params "})," и ",e.jsx("code",{children:" searchParams "}),"."]}),e.jsx("h4",{className:"lang__h4",children:"1. params — параметры маршрута"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"params"})," — это динамические сегменты пути, которые мы описываем в структуре папок, например ",e.jsx("code",{children:"[id]"})," или"," ",e.jsx("code",{children:"[slug]"}),"."]}),e.jsx("p",{className:"lang__body",children:"Пример структуры:"}),e.jsx("pre",{className:"lang__body",children:"app/blog/[id]/page.js"}),e.jsx("pre",{className:"lang__body",children:`export default function BlogPage({ params }) {
  return <h1>Пост с id: {params.id}</h1>;
}`}),e.jsxs("p",{className:"lang__body",children:["Если пользователь откроет ",e.jsx("code",{children:"/blog/42"}),", то"," ",e.jsx("code",{children:"params"})," будет:"]}),e.jsx("pre",{className:"lang__body",children:"{ id: '42' }"}),e.jsx("h4",{className:"lang__h4",children:"2. searchParams — query-параметры"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"searchParams"})," — это параметры строки запроса (query string), то есть всё, что идёт после ",e.jsx("code",{children:"?"}),"."]}),e.jsx("p",{className:"lang__body",children:"Пример URL:"}),e.jsx("pre",{className:"lang__body",children:"/products?category=books&page=2"}),e.jsx("pre",{className:"lang__body",children:`export default function ProductsPage({ searchParams }) {
  return (
    <div>
      <p>Категория: {searchParams.category}</p>
      <p>Страница: {searchParams.page}</p>
    </div>
  );
}`}),e.jsxs("p",{className:"lang__body",children:["В этом случае ",e.jsx("code",{children:"searchParams"})," будет:"]}),e.jsx("pre",{className:"lang__body",children:`{
  category: 'books',
  page: '2'
}`}),e.jsx("h4",{className:"lang__h4",children:"3. Доступность в page и layout"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["В ",e.jsx("strong",{children:"page.js"})," доступны ",e.jsx("code",{children:"params"})," ",e.jsx("strong",{children:"и"})," ",e.jsx("code",{children:"searchParams"})]}),e.jsxs("li",{className:"lang__li",children:["В ",e.jsx("strong",{children:"layout.js"})," доступен"," ",e.jsx("strong",{children:"только"})," ",e.jsx("code",{children:"params"})]})]}),e.jsx("pre",{className:"lang__body",children:`// page.js
export default function Page({ params, searchParams }) {
  console.log(params);        // ✅ доступно
  console.log(searchParams);  // ✅ доступно
}`}),e.jsx("pre",{className:"lang__body",children:`// layout.js
export default function Layout({ params, children }) {
  console.log(params);        // ✅ доступно
  // searchParams ❌ недоступны
  return children;
}`}),e.jsx("h4",{className:"lang__h4",children:"Зачем это нужно"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"params"})," — для загрузки данных по конкретному ресурсу (товар, пост, пользователь)"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"searchParams"})," — для фильтров, сортировки, пагинации, поиска"]}),e.jsxs("li",{className:"lang__li",children:["Удобно использовать без ",e.jsx("code",{children:"useRouter"})," и"," ",e.jsx("code",{children:"useSearchParams"})," в серверных компонентах"]})]})]})}function Up(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"hierarchy",children:"Иерархия компонентов в App Router"}),e.jsx("p",{className:"lang__body",children:"В Next.js (App Router) страница собирается из нескольких специальных файлов. Они образуют строгую иерархию — от общего к частному."}),e.jsx("h4",{className:"lang__h4",children:"Общая иерархия"}),e.jsx("pre",{className:"lang__body",children:`
layout.js
 └─ template.js
     └─ error.js
         └─ loading.js
             └─ not-found.js
                 └─ page.js
`}),e.jsx("p",{className:"lang__body",children:"Не все файлы обязательны, но если они существуют — Next.js подключает их автоматически."}),"---",e.jsx("h4",{className:"lang__h4",children:"1. layout.js — постоянная оболочка"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"layout.js"})," — это общий каркас страницы. Он"," ",e.jsx("strong",{children:"не пересоздаётся"})," при переходе между вложенными страницами."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Используется для шапки, футера, сайдбара"}),e.jsx("li",{className:"lang__li",children:"Хранит состояние между переходами"}),e.jsx("li",{className:"lang__li",children:"Может быть вложенным (layout внутри layout)"})]}),e.jsx("pre",{className:"lang__body",children:`// app/layout.js
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"2. template.js — пересоздаётся при навигации"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"template.js"})," похож на ",e.jsx("code",{children:"layout"}),", но ключевое отличие — он"," ",e.jsx("strong",{children:"перемонтируется при каждом переходе"}),"."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Подходит для анимаций переходов"}),e.jsx("li",{className:"lang__li",children:"Состояние внутри сбрасывается"}),e.jsx("li",{className:"lang__li",children:"Используется реже, чем layout"})]}),e.jsx("pre",{className:"lang__body",children:`// app/template.js
export default function Template({ children }) {
  return <div className="page-transition">{children}</div>;
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"3. error.js — обработка ошибок"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"error.js"})," показывает UI при ошибках рендеринга или загрузки данных."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Это ",e.jsx("strong",{children:"клиентский компонент"})]}),e.jsx("li",{className:"lang__li",children:"Ловит ошибки внутри текущего сегмента"}),e.jsx("li",{className:"lang__li",children:"Можно перезагрузить страницу через reset()"})]}),e.jsx("pre",{className:"lang__body",children:`'use client';

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Произошла ошибка</h2>
      <button onClick={reset}>Попробовать снова</button>
    </div>
  );
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"4. loading.js — состояние загрузки"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"loading.js"})," автоматически показывается, пока загружается страница или данные."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Работает через Suspense"}),e.jsx("li",{className:"lang__li",children:"Показывается мгновенно"}),e.jsx("li",{className:"lang__li",children:"Отлично подходит для скелетонов"})]}),e.jsx("pre",{className:"lang__body",children:`// app/loading.js
export default function Loading() {
  return <p>Загрузка...</p>;
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"5. not-found.js — страница 404"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"not-found.js"})," отображается, когда страница не найдена или вызвана функция ",e.jsx("code",{children:"notFound()"}),"."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Может быть в корне или в сегменте"}),e.jsx("li",{className:"lang__li",children:"Используется для кастомного 404"})]}),e.jsx("pre",{className:"lang__body",children:`import { notFound } from 'next/navigation';

export default function Page({ params }) {
  if (!params.id) {
    notFound();
  }

  return <div>Контент</div>;
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"6. page.js — основное содержимое"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"page.js"})," — обязательный файл, который представляет саму страницу."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"По умолчанию серверный компонент"}),e.jsx("li",{className:"lang__li",children:"Имеет доступ к params и searchParams"}),e.jsx("li",{className:"lang__li",children:"Может быть async"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Краткая таблица"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Файл"}),e.jsx("th",{children:"Назначение"}),e.jsx("th",{children:"Особенность"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"layout.js"}),e.jsx("td",{children:"Общий каркас"}),e.jsx("td",{children:"Не пересоздаётся"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"template.js"}),e.jsx("td",{children:"Оболочка"}),e.jsx("td",{children:"Пересоздаётся"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"error.js"}),e.jsx("td",{children:"Ошибки"}),e.jsx("td",{children:"Client Component"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"loading.js"}),e.jsx("td",{children:"Загрузка"}),e.jsx("td",{children:"Suspense"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"not-found.js"}),e.jsx("td",{children:"404"}),e.jsx("td",{children:"notFound()"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"page.js"}),e.jsx("td",{children:"Контент"}),e.jsx("td",{children:"Страница"})]})]})]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Каждый сегмент маршрута может иметь свою иерархию"}),e.jsx("li",{className:"lang__li",children:"layout — для структуры, template — для анимаций"}),e.jsx("li",{className:"lang__li",children:"page — финальный рендер страницы"})]})]})}function Mp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"parallel-routes",children:"Parallel Routes (Параллельные маршруты)"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Parallel Routes"})," позволяют рендерить несколько независимых участков интерфейса ",e.jsx("strong",{children:"одновременно"})," в одном layout."]}),e.jsx("p",{className:"lang__body",children:"Они используются, когда страница состоит из нескольких логически независимых зон: например, основной контент + сайдбар + модальное окно."}),"---",e.jsx("h4",{className:"lang__h4",children:"Основная идея"}),e.jsxs("p",{className:"lang__body",children:["Parallel Routes реализуются с помощью ",e.jsx("strong",{children:"слотов"})," — папок, начинающихся с символа ",e.jsx("code",{children:"@"}),"."]}),e.jsx("pre",{className:"lang__body",children:`
app/dashboard/layout.js
app/dashboard/@content/page.js
app/dashboard/@sidebar/page.js
`}),e.jsxs("p",{className:"lang__body",children:["Каждый ",e.jsx("code",{children:"@slot"})," — это отдельный маршрут, который рендерится параллельно внутри одного layout."]}),"---",e.jsx("h4",{className:"lang__h4",children:"Пример структуры"}),e.jsx("pre",{className:"lang__body",children:`
app/dashboard/
├─ layout.js
├─ @content/
│  └─ page.js
├─ @sidebar/
│  └─ page.js
`}),"---",e.jsx("h4",{className:"lang__h4",children:"layout.js с параллельными слотами"}),e.jsx("pre",{className:"lang__body",children:`// app/dashboard/layout.js
export default function DashboardLayout({
  content,
  sidebar
}) {
  return (
    <div style={{ display: 'flex' }}>
      <main style={{ flex: 3 }}>{content}</main>
      <aside style={{ flex: 1 }}>{sidebar}</aside>
    </div>
  );
}`}),e.jsxs("p",{className:"lang__body",children:["Имена пропсов в ",e.jsx("code",{children:"layout"})," должны совпадать с названиями слотов (",e.jsx("code",{children:"@content"})," → ",e.jsx("code",{children:"content"}),")."]}),"---",e.jsx("h4",{className:"lang__h4",children:"Контент слота"}),e.jsx("pre",{className:"lang__body",children:`// app/dashboard/@content/page.js
export default function ContentPage() {
  return <h2>Основной контент</h2>;
}`}),e.jsx("pre",{className:"lang__body",children:`// app/dashboard/@sidebar/page.js
export default function SidebarPage() {
  return <p>Сайдбар</p>;
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"Загрузка и ошибки для каждого слота"}),e.jsxs("p",{className:"lang__body",children:["Каждый слот может иметь свои ",e.jsx("code",{children:"loading.js"})," и"," ",e.jsx("code",{children:"error.js"}),"."]}),e.jsx("pre",{className:"lang__body",children:`
app/dashboard/@content/loading.js
app/dashboard/@sidebar/error.js
`}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Загрузка одного слота не блокирует остальные"}),e.jsx("li",{className:"lang__li",children:"Ошибка в сайдбаре не ломает основной контент"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Fallback через default.js"}),e.jsxs("p",{className:"lang__body",children:["Если слот не активен для текущего маршрута, можно указать",e.jsx("code",{children:"default.js"}),"."]}),e.jsx("pre",{className:"lang__body",children:`
app/dashboard/@sidebar/default.js
`}),e.jsx("pre",{className:"lang__body",children:`export default function DefaultSidebar() {
  return <p>Сайдбар по умолчанию</p>;
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"Зачем нужны Parallel Routes"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Сложные layout'ы (панели, админки, дашборды)"}),e.jsx("li",{className:"lang__li",children:"Модальные окна как маршруты"}),e.jsx("li",{className:"lang__li",children:"Независимая загрузка частей страницы"}),e.jsx("li",{className:"lang__li",children:"Лучший UX без блокировок"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Parallel Routes vs Nested Routes"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Nested Routes"}),e.jsx("th",{children:"Parallel Routes"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Один основной поток"}),e.jsx("td",{children:"Несколько независимых зон"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Рендер по очереди"}),e.jsx("td",{children:"Рендер одновременно"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Простые страницы"}),e.jsx("td",{children:"Сложные интерфейсы"})]})]})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Как сказать на собеседовании"}),e.jsxs("p",{className:"lang__body",children:["Parallel Routes позволяют рендерить несколько маршрутов одновременно внутри одного layout с помощью слотов"," ",e.jsx("code",{children:"@"}),". Это удобно для дашбордов, сайдбаров и модальных окон."]})]})}function Op(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"intercepting-routes",children:"Intercepting Routes (Перехватывающие маршруты)"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"Intercepting Routes"})," позволяют открыть один маршрут",e.jsx("strong",{children:"поверх другого"}),", не покидая текущую страницу."]}),e.jsxs("p",{className:"lang__body",children:["Чаще всего используются для ",e.jsx("strong",{children:"модальных окон"}),", которые имеют собственный URL и могут открываться как отдельная страница."]}),"---",e.jsx("h4",{className:"lang__h4",children:"Зачем нужны Intercepting Routes"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Открывать модалки с URL (например, товар, пост, фото)"}),e.jsx("li",{className:"lang__li",children:"Сохранять текущую страницу на фоне"}),e.jsx("li",{className:"lang__li",children:"Поддерживать переходы назад/вперёд в браузере"}),e.jsx("li",{className:"lang__li",children:"Позволять открывать страницу напрямую без модалки"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Основная идея"}),e.jsx("p",{className:"lang__body",children:"Intercepting Routes используют специальные папки:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"(.)"})," — перехват маршрута на том же уровне"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"(..)"})," — перехват маршрута уровнем выше"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"(...)"})," — перехват маршрута из корня"]})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Пример: модалка товара"}),e.jsxs("p",{className:"lang__body",children:["Есть список товаров ",e.jsx("code",{children:"/products"})," и страница товара",e.jsx("code",{children:"/products/[id]"}),"."]}),e.jsx("p",{className:"lang__body",children:"При клике из списка товар открывается в модалке, при прямом переходе — как обычная страница."}),"---",e.jsx("h4",{className:"lang__h4",children:"Структура проекта"}),e.jsx("pre",{className:"lang__body",children:`
app/
├─ products/
│  ├─ page.js                // /products
│  ├─ [id]/
│  │  └─ page.js             // обычная страница товара
│  └─ (.)[id]/
│     └─ page.js             // модалка товара
`}),"---",e.jsx("h4",{className:"lang__h4",children:"Модальный маршрут"}),e.jsx("pre",{className:"lang__body",children:`// app/products/(.)[id]/page.js
export default function ProductModal({ params }) {
  return (
    <div className="modal">
      <h2>Товар #{params.id}</h2>
      <p>Модальное окно</p>
    </div>
  );
}`}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"(.)"})," означает: «перехвати маршрут"," ",e.jsx("code",{children:"[id]"}),", но отрисуй его поверх текущей страницы»."]}),"---",e.jsx("h4",{className:"lang__h4",children:"Обычная страница товара"}),e.jsx("pre",{className:"lang__body",children:`// app/products/[id]/page.js
export default function ProductPage({ params }) {
  return (
    <div>
      <h1>Страница товара {params.id}</h1>
      <p>Полноценная страница</p>
    </div>
  );
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"Как это работает"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Переход с ",e.jsx("code",{children:"/products"})," → ",e.jsx("code",{children:"/products/1"})," ","→ модалка"]}),e.jsxs("li",{className:"lang__li",children:["Прямой заход на ",e.jsx("code",{children:"/products/1"})," → обычная страница"]}),e.jsx("li",{className:"lang__li",children:"URL одинаковый, поведение разное"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Связь с Parallel Routes"}),e.jsxs("p",{className:"lang__body",children:["Intercepting Routes почти всегда используются вместе с",e.jsx("strong",{children:"Parallel Routes"})," — модалка рендерится в отдельном слоте."]}),e.jsx("pre",{className:"lang__body",children:`
app/products/layout.js
app/products/@modal/(.)[id]/page.js
`}),"---",e.jsx("h4",{className:"lang__h4",children:"Как сказать на собеседовании"}),e.jsx("p",{className:"lang__body",children:"Intercepting Routes позволяют перехватывать маршруты и отображать их поверх текущей страницы, чаще всего для модальных окон с URL. При прямом переходе маршрут открывается как обычная страница."})]})}function Dp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"caching",children:"Кэширование и динамичность в Next.js"}),e.jsxs("p",{className:"lang__body",children:["В Next.js 13+ кэширование работает ",e.jsx("strong",{children:"по умолчанию"})," ","и тесно связано с серверными компонентами и методом"," ",e.jsx("code",{children:"fetch"}),"."]}),e.jsxs("p",{className:"lang__body",children:["По умолчанию Next.js пытается сделать страницу"," ",e.jsx("strong",{children:"статической"}),", если это возможно."]}),"---",e.jsx("h4",{className:"lang__h4",children:"1. export const dynamic"}),e.jsxs("p",{className:"lang__body",children:["Переменная ",e.jsx("code",{children:"dynamic"})," управляет тем, будет ли маршрут статическим или динамическим."]}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Значение"}),e.jsx("th",{children:"Поведение"}),e.jsx("th",{children:"Когда использовать"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:'"auto"'})}),e.jsx("td",{children:"Next.js решает сам (по умолчанию)"}),e.jsx("td",{children:"В большинстве случаев"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:'"force-static"'})}),e.jsx("td",{children:"Принудительно статическая страница"}),e.jsx("td",{children:"Контент редко меняется"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:'"force-dynamic"'})}),e.jsx("td",{children:"Всегда рендерить на сервере"}),e.jsx("td",{children:"Данные зависят от запроса"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:'"error"'})}),e.jsx("td",{children:"Ошибка, если маршрут стал динамичным"}),e.jsx("td",{children:"Контроль чистого SSG"})]})]})]}),e.jsx("pre",{className:"lang__body",children:`// app/blog/page.js
export const dynamic = "force-static";

export default async function BlogPage() {
  const posts = await fetch("https://api.example.com/posts");
  return <div>Блог</div>;
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"2. Кэширование fetch"}),e.jsxs("p",{className:"lang__body",children:["В Next.js ",e.jsx("code",{children:"fetch"})," по умолчанию"," ",e.jsx("strong",{children:"кэшируется"}),", если используется в серверном компоненте."]}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Опция"}),e.jsx("th",{children:"Поведение"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:'cache: "force-cache"'})}),e.jsx("td",{children:"Кэшировать (по умолчанию)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:'cache: "no-store"'})}),e.jsx("td",{children:"Не кэшировать (всегда свежие данные)"})]})]})]}),e.jsx("pre",{className:"lang__body",children:`// Всегда из кэша
await fetch(url, { cache: "force-cache" });

// Всегда новый запрос
await fetch(url, { cache: "no-store" });
`}),"---",e.jsx("h4",{className:"lang__h4",children:"3. revalidate — Incremental Static Regeneration"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("code",{children:"revalidate"})," позволяет пересобирать страницу",e.jsx("strong",{children:"после заданного времени"}),"."]}),e.jsx("pre",{className:"lang__body",children:`// app/news/page.js
export const revalidate = 60; // сек

export default async function NewsPage() {
  const news = await fetch("https://api.example.com/news");
  return <div>Новости</div>;
}`}),e.jsx("p",{className:"lang__body",children:"Страница будет обновляться не чаще, чем раз в 60 секунд."}),"---",e.jsx("h4",{className:"lang__h4",children:"4. Важно: только GET-запросы"}),e.jsxs("p",{className:"lang__body",children:["Кэширование в Next.js работает"," ",e.jsx("strong",{children:"только для GET-запросов"}),"."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"POST / PUT / PATCH / DELETE — не кэшируются"}),e.jsx("li",{className:"lang__li",children:"Используются для мутаций данных"}),e.jsxs("li",{className:"lang__li",children:["Обычно применяются в ",e.jsx("code",{children:"route.js"})]})]}),e.jsx("pre",{className:"lang__body",children:`// app/api/posts/route.js
export async function POST(request) {
  // ❌ не кэшируется
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"5. Сравнение подходов"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Подход"}),e.jsx("th",{children:"Когда использовать"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"SSG (force-static)"}),e.jsx("td",{children:"Маркетинговые страницы, лендинги"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"ISR (revalidate)"}),e.jsx("td",{children:"Новости, блоги"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"SSR (force-dynamic)"}),e.jsx("td",{children:"Профили, авторизация"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"no-store"}),e.jsx("td",{children:"Всегда актуальные данные"})]})]})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Как сказать на собеседовании"}),e.jsxs("p",{className:"lang__body",children:["В Next.js кэширование включено по умолчанию. Через"," ",e.jsx("code",{children:"dynamic"}),", ",e.jsx("code",{children:"revalidate"})," и настройки"," ",e.jsx("code",{children:"fetch"}),"можно управлять статикой, SSR и обновлением данных. Кэш работает только для GET-запросов."]})]})}function Hp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"rsc-lifecycle",children:"Жизненный цикл React Server Components (RSC)"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"React Server Components (RSC)"})," — это компоненты, которые выполняются ",e.jsx("strong",{children:"только на сервере"})," и не отправляют свой JavaScript в браузер."]}),e.jsxs("p",{className:"lang__body",children:["В Next.js 13+"," ",e.jsx("strong",{children:"все компоненты по умолчанию — серверные"}),"."]}),"---",e.jsx("h4",{className:"lang__h4",children:"Общий поток жизненного цикла"}),e.jsx("pre",{className:"lang__body",children:`
Запрос пользователя
        ↓
Server Components выполняются на сервере
        ↓
Данные загружаются (fetch / DB / FS)
        ↓
Формируется RSC payload (не HTML)
        ↓
Отправка результата на клиент
        ↓
Client Components гидратируются
`}),"---",e.jsx("h4",{className:"lang__h4",children:"1. Запрос страницы"}),e.jsxs("p",{className:"lang__body",children:["Пользователь открывает страницу или переходит по"," ",e.jsx("code",{children:"<Link>"}),". Next.js определяет, какие сегменты нужно перерендерить."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Полная перезагрузка → сервер"}),e.jsx("li",{className:"lang__li",children:"Клиентская навигация → частичный запрос"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"2. Выполнение Server Components"}),e.jsxs("p",{className:"lang__body",children:["Все Server Components выполняются ",e.jsx("strong",{children:"на сервере"}),"."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Можно читать файлы"}),e.jsx("li",{className:"lang__li",children:"Можно обращаться к базе данных"}),e.jsxs("li",{className:"lang__li",children:["Можно делать ",e.jsx("code",{children:"fetch"})]}),e.jsxs("li",{className:"lang__li",children:["Можно использовать ",e.jsx("code",{children:"async / await"})]})]}),e.jsx("pre",{className:"lang__body",children:`// Server Component
export default async function Page() {
  const data = await fetch("https://api.example.com/data");
  return <div>Данные загружены</div>;
}`}),"---",e.jsx("h4",{className:"lang__h4",children:"3. Формирование RSC Payload"}),e.jsxs("p",{className:"lang__body",children:["Сервер ",e.jsx("strong",{children:"не отправляет JS компонентов"}),". Он отправляет специальный ",e.jsx("strong",{children:"RSC payload"})," — описание UI и данных."]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Это не HTML"}),e.jsx("li",{className:"lang__li",children:"Это не JSON"}),e.jsx("li",{className:"lang__li",children:"Это внутренний формат React"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"4. Передача на клиент"}),e.jsx("p",{className:"lang__body",children:"Клиент получает RSC payload и собирает UI дерево."}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Без лишнего JS"}),e.jsx("li",{className:"lang__li",children:"Минимальный bundle"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"5. Гидратация Client Components"}),e.jsxs("p",{className:"lang__body",children:["Только компоненты с директивой ",e.jsx("code",{children:"'use client'"}),"отправляют JS в браузер и проходят гидратацию."]}),e.jsx("pre",{className:"lang__body",children:`'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Только они интерактивны"}),e.jsx("li",{className:"lang__li",children:"Только они используют хуки"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"6. Повторные навигации"}),e.jsx("p",{className:"lang__body",children:"При переходах между страницами:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Не перезагружается весь документ"}),e.jsx("li",{className:"lang__li",children:"Запрашиваются только изменённые Server Components"}),e.jsx("li",{className:"lang__li",children:"Client Components сохраняют состояние"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Связь с кэшированием"}),e.jsx("p",{className:"lang__body",children:"RSC тесно связаны с кэшированием:"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"fetch"})," может быть закэширован"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"revalidate"})," управляет обновлением"]}),e.jsx("li",{className:"lang__li",children:"Серверные компоненты могут быть полностью статическими"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Главные ограничения RSC"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Нельзя использовать useState / useEffect"}),e.jsx("li",{className:"lang__li",children:"Нельзя использовать события (onClick)"}),e.jsx("li",{className:"lang__li",children:"Нельзя обращаться к window / document"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Как сказать на собеседовании"}),e.jsx("p",{className:"lang__body",children:"React Server Components выполняются на сервере, загружают данные и формируют RSC payload. На клиент отправляется только результат и JS клиентских компонентов, что уменьшает bundle и ускоряет загрузку."})]})}function wp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"generate-static-params",children:"generateStaticParams — статическая генерация динамических маршрутов"}),e.jsxs("p",{className:"lang__body",children:[e.jsx("strong",{children:"generateStaticParams"})," используется для",e.jsx("strong",{children:"предварительной генерации"})," динамических страниц во время билда."]}),e.jsxs("p",{className:"lang__body",children:["Это современная замена ",e.jsx("code",{children:"getStaticPaths"})," из старого",e.jsx("strong",{children:"pages router"}),"."]}),"---",e.jsx("h4",{className:"lang__h4",children:"Когда используется"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Есть динамический маршрут (",e.jsx("code",{children:"[id]"}),","," ",e.jsx("code",{children:"[slug]"}),")"]}),e.jsx("li",{className:"lang__li",children:"Контент известен заранее (блог, товары, документация)"}),e.jsx("li",{className:"lang__li",children:"Нужно максимальное SEO и скорость"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Пример структуры"}),e.jsx("pre",{className:"lang__body",children:`
app/blog/[slug]/page.js
`}),"---",e.jsx("h4",{className:"lang__h4",children:"Базовый пример"}),e.jsx("pre",{className:"lang__body",children:`// app/blog/[slug]/page.js
export async function generateStaticParams() {
  const posts = await fetch("https://api.example.com/posts").then(res => res.json());

  return posts.map(post => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }) {
  return <h1>Пост: {params.slug}</h1>;
}`}),e.jsxs("p",{className:"lang__body",children:["Next.js во время ",e.jsx("strong",{children:"build"})," создаст HTML для каждого"," ",e.jsx("code",{children:"slug"}),"."]}),"---",e.jsx("h4",{className:"lang__h4",children:"Что возвращает generateStaticParams"}),e.jsx("p",{className:"lang__body",children:"Функция должна вернуть массив объектов, где ключи соответствуют названиям динамических сегментов."}),e.jsx("pre",{className:"lang__body",children:`[
  { slug: 'react' },
  { slug: 'nextjs' },
  { slug: 'javascript' }
]`}),"---",e.jsx("h4",{className:"lang__h4",children:"Связь с dynamicParams"}),e.jsxs("p",{className:"lang__body",children:["По умолчанию Next.js позволяет рендерить"," ",e.jsx("strong",{children:"неизвестные"}),"параметры динамически."]}),e.jsxs("p",{className:"lang__body",children:["Если нужно разрешить ",e.jsx("strong",{children:"только"})," параметры из",e.jsx("code",{children:"generateStaticParams"}),", используется:"]}),e.jsx("pre",{className:"lang__body",children:"export const dynamicParams = false;"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"false"})," → 404 для неизвестных маршрутов"]}),e.jsxs("li",{className:"lang__li",children:[e.jsx("code",{children:"true"})," (по умолчанию) → SSR для новых параметров"]})]}),"---",e.jsx("h4",{className:"lang__h4",children:"generateStaticParams + ISR"}),e.jsxs("p",{className:"lang__body",children:["Можно сочетать с ",e.jsx("code",{children:"revalidate"}),"."]}),e.jsx("pre",{className:"lang__body",children:`export const revalidate = 60;

export async function generateStaticParams() {
  return [{ slug: 'news' }];
}`}),e.jsx("p",{className:"lang__body",children:"Страница будет обновляться каждые 60 секунд."}),"---",e.jsx("h4",{className:"lang__h4",children:"Важно помнить"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Работает только в ",e.jsx("strong",{children:"Server Components"})]}),e.jsxs("li",{className:"lang__li",children:["Выполняется ",e.jsx("strong",{children:"на этапе сборки"})]}),e.jsxs("li",{className:"lang__li",children:["Нельзя использовать в ",e.jsx("code",{children:"'use client'"})]}),e.jsx("li",{className:"lang__li",children:"Отлично для SEO"})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Сравнение со старым подходом"}),e.jsxs("table",{className:"lang__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Pages Router"}),e.jsx("th",{children:"App Router"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"getStaticPaths"}),e.jsx("td",{children:"generateStaticParams"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"getStaticProps"}),e.jsx("td",{children:"fetch + RSC"})]})]})]}),"---",e.jsx("h4",{className:"lang__h4",children:"Как сказать на собеседовании"}),e.jsx("p",{className:"lang__body",children:"generateStaticParams используется для предварительной генерации динамических страниц на этапе билда. Это современная замена getStaticPaths и основа SSG в App Router."})]})}function zp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"api-routes",children:"API Routes в Next.js"}),e.jsxs("p",{className:"lang__body",children:["Next.js позволяет создавать серверные функции прямо в проекте через папку ",e.jsx("strong",{children:"pages/api"}),". Каждая функция автоматически становится API-эндпоинтом."]}),e.jsx("h4",{className:"lang__h4",children:"1. Создание простого API роута"}),e.jsxs("p",{className:"lang__body",children:["Файл ",e.jsx("code",{children:"pages/api/hello.js"})," создаст эндпоинт"," ",e.jsx("code",{children:"/api/hello"}),"."]}),e.jsx("pre",{className:"lang__body",children:`// pages/api/hello.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js API!' });
}`}),e.jsx("h4",{className:"lang__h4",children:"2. Использование методов запроса"}),e.jsx("p",{className:"lang__body",children:"В API маршрутах можно обрабатывать разные HTTP методы: GET, POST, PUT, DELETE."}),e.jsx("pre",{className:"lang__body",children:`// pages/api/posts.js
let posts = [];

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(posts);
  } else if (req.method === 'POST') {
    const newPost = req.body;
    posts.push(newPost);
    res.status(201).json(newPost);
  } else {
    res.status(405).json({ message: 'Метод не разрешен' });
  }
}`}),e.jsx("h4",{className:"lang__h4",children:"3. Динамические API роуты"}),e.jsx("p",{className:"lang__body",children:"Можно создавать динамические API роуты через квадратные скобки."}),e.jsx("pre",{className:"lang__body",children:`// pages/api/posts/[id].js
let posts = [
  { id: 1, title: 'Первый пост' },
  { id: 2, title: 'Второй пост' }
];

export default function handler(req, res) {
  const { id } = req.query;
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) {
    res.status(404).json({ message: 'Пост не найден' });
    return;
  }

  if (req.method === 'GET') {
    res.status(200).json(post);
  } else if (req.method === 'DELETE') {
    posts = posts.filter(p => p.id !== parseInt(id));
    res.status(200).json({ message: 'Пост удален' });
  } else {
    res.status(405).json({ message: 'Метод не разрешен' });
  }
}`}),e.jsx("h4",{className:"lang__h4",children:"4. Пример вызова API из компонента"}),e.jsx("p",{className:"lang__body",children:"Можно использовать fetch или SWR для получения данных с API роутов."}),e.jsx("pre",{className:"lang__body",children:`import useSWR from 'swr';

const fetcher = url => fetch(url).then(res => res.json());

export default function Posts() {
  const { data, error } = useSWR('/api/posts', fetcher);

  if (error) return <div>Ошибка загрузки</div>;
  if (!data) return <div>Загрузка...</div>;

  return (
    <div>
      {data.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"5. Примечания"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"API роуты живут только на сервере и не попадают в бандл клиента."}),e.jsx("li",{className:"lang__li",children:"Можно использовать любую серверную логику, подключение к базе данных, сторонние API."}),e.jsx("li",{className:"lang__li",children:"Динамические маршруты позволяют создавать REST-подобные эндпоинты."})]})]})}function Bp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"deployment",children:"Деплой и публикация Next.js"}),e.jsx("p",{className:"lang__body",children:"Next.js легко деплоится на разные платформы, благодаря встроенной оптимизации. Рассмотрим основные варианты."}),e.jsx("h4",{className:"lang__h4",children:"1. Деплой на Vercel"}),e.jsx("p",{className:"lang__body",children:'Vercel — официальная платформа для Next.js, поддерживает все функции фреймворка "из коробки".'}),e.jsx("pre",{className:"lang__body",children:`# 1. Установите Vercel CLI
npm i -g vercel

# 2. Авторизация
vercel login

# 3. Деплой проекта
vercel

# 4. После первого деплоя достаточно
vercel --prod
`}),e.jsxs("div",{className:"lang__body",children:["Vercel автоматически настраивает:",e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"SSR, SSG, ISR"}),e.jsx("li",{className:"lang__li",children:"API Routes"}),e.jsx("li",{className:"lang__li",children:"Оптимизацию изображений и сборку проекта"})]})]}),e.jsx("h4",{className:"lang__h4",children:"2. Деплой на Netlify"}),e.jsxs("p",{className:"lang__body",children:["Можно использовать ",e.jsx("strong",{children:"next-on-netlify"})," для деплоя Next.js проектов на Netlify."]}),e.jsx("pre",{className:"lang__body",children:`# Установка адаптера
npm install --save next-on-netlify

# В package.json заменить скрипт сборки
"scripts": {
  "build": "next build && next-on-netlify"
}

# Затем деплой через Netlify CLI
netlify deploy --prod`}),e.jsx("h4",{className:"lang__h4",children:"3. Деплой через Docker"}),e.jsx("p",{className:"lang__body",children:"Можно упаковать проект в Docker контейнер для гибкости и использования на любом сервере."}),e.jsx("pre",{className:"lang__body",children:`# Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]

# Сборка контейнера
docker build -t my-next-app .

# Запуск контейнера
docker run -p 3000:3000 my-next-app`}),e.jsx("h4",{className:"lang__h4",children:"4. Оптимизация перед деплоем"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Удалите неиспользуемые пакеты и компоненты"}),e.jsxs("li",{className:"lang__li",children:["Используйте ",e.jsx("code",{children:"next/image"})," для оптимизации картинок"]}),e.jsxs("li",{className:"lang__li",children:["Настройте ",e.jsx("code",{children:"next.config.js"})," для кэширования и оптимизации сборки"]}),e.jsx("li",{className:"lang__li",children:"Проверяйте Lighthouse и Next.js Analytics для производительности"})]}),e.jsx("h4",{className:"lang__h4",children:"5. Примечания"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Vercel — самый простой способ с нативной поддержкой Next.js"}),e.jsx("li",{className:"lang__li",children:"Netlify и Docker дают больше контроля над окружением"}),e.jsx("li",{className:"lang__li",children:"Обязательно проверяйте работу SSR, SSG и API роутов после деплоя"})]})]})}function Lp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"tips",children:"Советы и лучшие практики Next.js"}),e.jsx("p",{className:"lang__body",children:"Вот подборка полезных советов и подходов, которые помогут писать более производительный и удобный код на Next.js."}),e.jsxs("h4",{className:"lang__h4",children:["1. Используйте ",e.jsx("code",{children:"next/image"})," для всех изображений"]}),e.jsxs("p",{className:"lang__body",children:["Компонент ",e.jsx("code",{children:"<Image>"})," автоматически оптимизирует картинки, добавляет lazy-loading и поддерживает responsive размеры."]}),e.jsxs("h4",{className:"lang__h4",children:["2. Используйте ",e.jsx("code",{children:"next/link"})," для навигации"]}),e.jsxs("p",{className:"lang__body",children:["Внутренние переходы должны выполняться через"," ",e.jsx("code",{children:"<Link>"}),", чтобы не перезагружать страницу."]}),e.jsx("h4",{className:"lang__h4",children:"3. Статическая генерация + ISR"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsxs("li",{className:"lang__li",children:["Используйте ",e.jsx("code",{children:"getStaticProps"})," для страниц, которые редко меняются."]}),e.jsxs("li",{className:"lang__li",children:["Добавляйте ",e.jsx("code",{children:"revalidate"})," для автоматического обновления страницы (ISR)."]})]}),e.jsx("h4",{className:"lang__h4",children:"4. Минимизируйте размер бандла"}),e.jsxs("p",{className:"lang__body",children:["- Разбивайте код через dynamic imports (",e.jsx("code",{children:"next/dynamic"}),") для больших компонентов.",e.jsx("br",{}),"- Не импортируйте библиотеки глобально, если они нужны только на одной странице."]}),e.jsx("h4",{className:"lang__h4",children:"5. SEO и метатеги"}),e.jsxs("p",{className:"lang__body",children:["Используйте ",e.jsx("code",{children:"<Head>"})," из 'next/head' для установки метатегов, заголовков страниц и фавиконов."]}),e.jsx("pre",{className:"lang__body",children:`import Head from 'next/head';

export default function About() {
  return (
    <>
      <Head>
        <title>О нас | MySite</title>
        <meta name="description" content="Описание страницы О нас" />
      </Head>
      <h1>О нас</h1>
    </>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"6. Работа с API Routes"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Используйте их для небольших серверных функций и интеграции с базой данных."}),e.jsx("li",{className:"lang__li",children:"Следите за методами запросов и кодами статуса HTTP."}),e.jsx("li",{className:"lang__li",children:"Динамические API Routes помогают создавать REST-подобные эндпоинты."})]}),e.jsx("h4",{className:"lang__h4",children:"7. Используйте SWR для интерактивного контента"}),e.jsx("p",{className:"lang__body",children:"SWR — удобный хук для клиентской загрузки данных с кэшированием и автообновлением."}),e.jsx("h4",{className:"lang__h4",children:"8. Настройка next.config.js"}),e.jsxs("p",{className:"lang__body",children:["Через ",e.jsx("strong",{children:"next.config.js"})," можно настроить:"]}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Оптимизацию изображений"}),e.jsx("li",{className:"lang__li",children:"Кэширование страниц и данных"}),e.jsx("li",{className:"lang__li",children:"Перенаправления и rewrites"})]}),e.jsx("h4",{className:"lang__h4",children:"9. Логи и мониторинг"}),e.jsx("p",{className:"lang__body",children:"Следите за логами на сервере и используйте Next.js Analytics или Lighthouse для анализа производительности."}),e.jsx("h4",{className:"lang__h4",children:"10. Разделяйте компоненты"}),e.jsx("p",{className:"lang__body",children:"Делайте подкомпоненты для сложных страниц, чтобы код оставался читаемым и масштабируемым."}),e.jsx("h4",{className:"lang__h4",children:"Примечания"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"Следите за размером JS и CSS бандлов"}),e.jsx("li",{className:"lang__li",children:"Используйте ISR там, где нужно обновление данных, но не при каждом запросе"}),e.jsx("li",{className:"lang__li",children:"Комбинируйте SSR и SSG в зависимости от страницы"})]})]})}function kp(){return e.jsxs(e.Fragment,{children:[e.jsx("h3",{className:"lang__subheader",id:"examples",children:"Примеры кода Next.js"}),e.jsx("h4",{className:"lang__h4",children:"1. Статическая генерация страницы (SSG)"}),e.jsx("pre",{className:"lang__body",children:`// pages/posts.js
export async function getStaticProps() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return { props: { posts } };
}

export default function PostsPage({ posts }) {
  return (
    <div>
      <h1>Блог посты</h1>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"2. Серверный рендеринг страницы (SSR)"}),e.jsx("pre",{className:"lang__body",children:`// pages/dashboard.js
export async function getServerSideProps(context) {
  const res = await fetch('https://api.example.com/dashboard');
  const data = await res.json();

  return { props: { data } };
}

export default function Dashboard({ data }) {
  return (
    <div>
      <h1>Панель управления</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"3. Динамические маршруты"}),e.jsx("pre",{className:"lang__body",children:`// pages/blog/[id].js
import { useRouter } from 'next/router';

export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  const paths = posts.map(post => ({ params: { id: post.id.toString() } }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const res = await fetch(\`https://api.example.com/posts/\${params.id}\`);
  const post = await res.json();

  return { props: { post } };
}

export default function BlogPost({ post }) {
  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"4. API Routes"}),e.jsx("pre",{className:"lang__body",children:`// pages/api/posts.js
let posts = [
  { id: 1, title: 'Первый пост' },
  { id: 2, title: 'Второй пост' }
];

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(posts);
  } else if (req.method === 'POST') {
    const newPost = req.body;
    posts.push(newPost);
    res.status(201).json(newPost);
  } else {
    res.status(405).json({ message: 'Метод не разрешен' });
  }
}`}),e.jsx("h4",{className:"lang__h4",children:"5. Клиентская загрузка данных с SWR"}),e.jsx("pre",{className:"lang__body",children:`import useSWR from 'swr';

const fetcher = url => fetch(url).then(res => res.json());

export default function PostsClient() {
  const { data, error } = useSWR('/api/posts', fetcher);

  if (error) return <div>Ошибка загрузки</div>;
  if (!data) return <div>Загрузка...</div>;

  return (
    <div>
      <h1>Блог посты (клиент)</h1>
      {data.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"6. Пример навигации с Link и useRouter"}),e.jsx("pre",{className:"lang__body",children:`import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();

  const goToAbout = () => {
    router.push('/about');
  };

  return (
    <nav>
      <Link href="/">Главная</Link> |
      <Link href="/blog/1">Блог 1</Link> |
      <button onClick={goToAbout}>О нас (программно)</button>
    </nav>
  );
}`}),e.jsx("h4",{className:"lang__h4",children:"Примечания"}),e.jsxs("ul",{className:"lang__ul",children:[e.jsx("li",{className:"lang__li",children:"SSG хорошо подходит для статического контента и страниц с SEO."}),e.jsx("li",{className:"lang__li",children:"SSR нужен для страниц с данными, которые часто меняются."}),e.jsx("li",{className:"lang__li",children:"Динамические маршруты помогают создавать блоги, товары, профили пользователей."}),e.jsx("li",{className:"lang__li",children:"API Routes позволяют создавать мини-бэкенд прямо в проекте."}),e.jsx("li",{className:"lang__li",children:"SWR удобен для клиентских запросов и интерактивного контента."})]})]})}function Gp(){return e.jsxs("div",{className:"container lang",children:[e.jsx(Vs,{}),e.jsxs("section",{className:"lang__section",children:[e.jsx("h2",{className:"lang__header",id:"NextJS",children:"Next.js — Полная шпаргалка"}),e.jsx(bp,{}),e.jsx(vp,{}),e.jsx(Sp,{}),e.jsx(Tp,{}),e.jsx(Rp,{}),e.jsx(Ep,{}),e.jsx(Cp,{}),e.jsx(Ap,{}),e.jsx(Up,{}),e.jsx(Mp,{}),e.jsx(Op,{}),e.jsx(Dp,{}),e.jsx(Hp,{}),e.jsx(wp,{}),e.jsx(zp,{}),e.jsx(Bp,{}),e.jsx(Lp,{}),e.jsx(kp,{})]}),e.jsx(Qs,{})]})}function qp(){return e.jsxs(e.Fragment,{children:[e.jsx(Tg,{}),e.jsxs(Q_,{children:[e.jsx(yl,{path:"/",element:e.jsx(Eg,{})}),e.jsx(yl,{path:"/frontend",element:e.jsx(Ug,{})}),e.jsx(yl,{path:"/frontend/testing",element:e.jsx(Dg,{})}),e.jsx(yl,{path:"/frontend/javascript",element:e.jsx(Ig,{})}),e.jsx(yl,{path:"/frontend/react",element:e.jsx(Rf,{})}),e.jsx(yl,{path:"/frontend/typescript",element:e.jsx(lp,{})}),e.jsx(yl,{path:"/frontend/seo",element:e.jsx(rp,{})}),e.jsx(yl,{path:"/frontend/github",element:e.jsx(Np,{})}),e.jsx(yl,{path:"/frontend/next",element:e.jsx(Gp,{})}),e.jsx(yl,{path:"/404",element:e.jsx(Rg,{})}),e.jsx(yl,{path:"*",element:e.jsx(X_,{to:"/404",replace:!0})})]})]})}Zm.createRoot(document.getElementById("root")).render(e.jsx(C.StrictMode,{children:e.jsx(mg,{children:e.jsx(qp,{})})}));
