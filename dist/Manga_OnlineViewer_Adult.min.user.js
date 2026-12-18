// ==UserScript==
// @name          Manga OnlineViewer Adult
// @author        Tago
// @updateURL     https://github.com/TagoDR/MangaOnlineViewer/raw/master/dist/Manga_OnlineViewer_Adult.meta.js
// @downloadURL   https://github.com/TagoDR/MangaOnlineViewer/raw/master/dist/Manga_OnlineViewer_Adult.user.js
// @supportURL    https://github.com/TagoDR/MangaOnlineViewer/issues
// @namespace     https://github.com/TagoDR
// @description   Shows all pages at once in online view for these sites: AkumaMoe, BestPornComix, DoujinMoeNM, Dragon Translation, 8Muses.com, 8Muses.io, ExHentai, e-Hentai, FSIComics, FreeAdultComix, GNTAI.net, HDoujin, Hentai2Read, HentaiEra, HentaiForce, HentaiFox, HentaiHand, nHentai.com, HentaIHere, HentaiNexus, HenTalk, Hitomi, Imhentai, KingComix, Chochox, Comics18, Luscious, MultPorn, MyHentaiGallery, nHentai.net, nHentai.to, nHentai.xxx, 9Hentai, PornComicsHD, Pururin, SchaleNetwork, Simply-Hentai, TMOHentai, 3Hentai, HentaiVox, Tsumino, vermangasporno, vercomicsporno, wnacg, XlecxOne, xyzcomics, Yabai, Madara WordPress Plugin, AllPornComic, Manytoon, Manga District
// @version       2026.12.18.build-2227
// @license       MIT
// @icon          https://cdn-icons-png.flaticon.com/32/9824/9824312.png
// @run-at        document-end
// @grant         unsafeWindow
// @grant         GM_getValue
// @grant         GM_setValue
// @grant         GM_listValues
// @grant         GM_deleteValue
// @grant         GM_xmlhttpRequest
// @grant         GM_addValueChangeListener
// @noframes      on
// @connect       *
// @require       https://cdn.jsdelivr.net/npm/colorjs.io@0.7.1/dist/color.global.min.js
// @require       https://cdnjs.cloudflare.com/ajax/libs/jszip/3.9.1/jszip.min.js
// @require       https://cdnjs.cloudflare.com/ajax/libs/nprogress/0.2.0/nprogress.min.js
// @require       https://cdn.jsdelivr.net/npm/lodash@4.18.1/lodash.min.js
// @require       https://cdn.jsdelivr.net/npm/hotkeys-js@4.1.4/dist/hotkeys-js.min.js
// @require       https://cdn.jsdelivr.net/npm/bowser@2.15.1/bundled.js
// @require       https://cdnjs.cloudflare.com/ajax/libs/blob-util/2.0.2/blob-util.min.js
// @require       https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js
// @include       /https?:\/\/(www\.)?akuma\.moe\/g\/.+\/.+/
// @include       /https?:\/\/(www\.)?bestporncomix.com\/gallery\/.+/
// @include       /https?:\/\/(www\.)?doujins.com\/.+/
// @include       /https?:\/\/(www\.)?dragontranslation.net\/leer\/.+/
// @include       /https?:\/\/(comics.)?8muses.(com|io)\/(comics\/)?picture\/.+/
// @include       /https?:\/\/(g\.)?(exhentai|e-hentai).org\/s\/.+\/.+/
// @include       /https?:\/\/(www\.)?fsicomics.com\/.+/
// @include       /https?:\/\/(www\.)?freeadultcomix.com\/.+/
// @include       /https?:\/\/(www\.)?gntai.net\/(?!(category|tags|autores))[^/]+\/.+/
// @include       /https?:\/\/(www\.)?hdoujin\.org\/.+/
// @include       /https?:\/\/(www\.)?hentai2read.com\/[^/]+\/\d+(.\d+)?\//
// @include       /https?:\/\/(www\.)?hentaiera.com\/view\/.+\/\d+\/?/
// @include       /https?:\/\/(www\.)?hentaiforce.net\/view\/.+\/\d+/
// @include       /https?:\/\/(www\.)?hentaifox.com\/g\/.+/
// @include       /https?:\/\/(www\.)?(hentaihand|nhentai)\.com\/(?:[a-z]{2}\/)?(?:comic|reader)\/.+\/\d+/
// @include       /https?:\/\/(www\.)?hentaihere.com\/.+\/.+\/.+/
// @include       /https?:\/\/(www\.)?hentainexus.com\/read\/.+/
// @include       /https?:\/\/(www.)?hentalk.pw/
// @include       /https?:\/\/hitomi.la\/reader\/.+/
// @include       /https?:\/\/(www\.)?imhentai.xxx\/view\/.+\/.+\//
// @include       /https?:\/\/(www\.)?(kingcomix|chochox|comics18).(com|org)\/.+/
// @include       /https?:\/\/(www\.)?luscious.net\/.+\/read\/.+/
// @include       /https?:\/\/(www\.)?multporn.net\/(comics|hentai_manga)\/.+/
// @include       /https?:\/\/(www\.)?myhentaigallery.com\/g\/.+\/\d+/
// @include       /https?:\/\/(www\.)?nhentai\.net\/g\/.+/
// @include       /https?:\/\/(www\.)?nhentai\.to\/g\/\d+\/\d+/
// @include       /https?:\/\/(www\.)?nhentai\.xxx\/g\/\d+\/\d+/
// @include       /https?:\/\/(www\.)?9hentai.(so)\/g\/.+\/.+/
// @include       /https?:\/\/(www\.)?porncomicshd.com\/es.*/
// @include       /https?:\/\/(www\.)?pururin.me\/(view|read)\/.+\/.+\/.+/
// @include       /https?:\/\/(www\.)?(niyaniya|shupogaki|hoshino).(moe|one)/
// @include       /https?:\/\/(www\.)?simply-hentai.com\/.+\/page\/.+/
// @include       /https?:\/\/(www\.)?tmohentai\.(com|app)\/(reader|library|view_uploads)\/.+/
// @include       /https?:\/\/(www|es|fr|it|pt|ru)?\.?(3hentai|hentaivox).(net|com)\/(d|view)\/.+\/.+/
// @include       /https?:\/\/(www\.)?tsumino.com\/Read\/Index\/\d+(\?page=.+)?/
// @include       /https?:\/\/(www\.)?(vermangasporno|vercomicsporno).com\/.+/
// @include       /https?:\/\/(www\.)?wnacg.com\/photos-view-id-.+/
// @include       /https?:\/\/(www\.)?xlecx.one\/.+/
// @include       /https?:\/\/(www\.)?xyzcomics.com\/.+/
// @include       /https?:\/\/(www\.)?yabai.si\/g\/.+\/read/
// @include       /https?:\/\/.+\/(porncomic|read-scan|title)\/.+\/.+/
// ==/UserScript==
(function(){var kp=Object.create,pa=Object.defineProperty,Ep=Object.getOwnPropertyDescriptor,Sp=Object.getOwnPropertyNames,Mp=Object.getPrototypeOf,Qd=Object.prototype.hasOwnProperty,Zr=(t,e)=>()=>(e||(t((e={exports:{}}).exports,e,e.exports),t=null),e.exports),hn=(t,e)=>{let n=Object.setPrototypeOf({},null);for(var i in t)pa(n,i,{get:t[i],enumerable:!0});return e&1||pa(n,Symbol.toStringTag,{value:"Module"}),e&2?n:Object.preventExtensions(n)},xp=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of Sp(e))!Qd.call(t,a)&&a!==n&&(i=Ep(e,a),pa(t,a,{get:i&&i.get&&!i.configurable?i.get:()=>e[a],enumerable:!i||i.enumerable}));return t},rl=(t,e,n)=>(n=t!=null?kp(Mp(t)):{},xp(e||!t||!t.__esModule||!Qd.call(t,"default")?pa(n,"default",{value:t,enumerable:!0}):n,t)),Ap=Zr(((t,e,n)=>{var i;(function(){var a,s="4.18.1",l=200,d="Unsupported core-js use. Try https://npms.io/search?q=ponyfill.",u="Expected a function",h="Invalid `variable` option passed into `_.template`",p="Invalid `imports` option passed into `_.template`",m="__lodash_hash_undefined__",v=500,y="__lodash_placeholder__",g=1,M=2,S=4,w=1,E=2,A=1,T=2,R=4,D=8,X=16,V=32,se=64,F=128,we=256,Ee=512,$=30,Q="...",k=800,re=16,Pe=1,ce=2,De=3,de=1/0,Me=9007199254740991,j=17976931348623157e292,U=NaN,be=4294967295,ve=be-1,me=be>>>1,bt=[["ary",F],["bind",A],["bindKey",T],["curry",D],["curryRight",X],["flip",Ee],["partial",V],["partialRight",se],["rearg",we]],mt="[object Arguments]",Ve="[object Array]",tt="[object AsyncFunction]",kt="[object Boolean]",dt="[object Date]",Dr="[object DOMException]",Yt="[object Error]",b="[object Function]",ne="[object GeneratorFunction]",Z="[object Map]",O="[object Number]",C="[object Null]",z="[object Object]",ae="[object Promise]",le="[object Proxy]",W="[object RegExp]",he="[object Set]",ge="[object String]",fe="[object Symbol]",Ie="[object Undefined]",rt="[object WeakMap]",Xe="[object WeakSet]",Ft="[object ArrayBuffer]",Br="[object DataView]",lr="[object Float32Array]",yn="[object Float64Array]",wt="[object Int8Array]",Un="[object Int16Array]",mi="[object Int32Array]",Mr="[object Uint8Array]",to="[object Uint8ClampedArray]",Xo="[object Uint16Array]",Jo="[object Uint32Array]",Nc=/\b__p \+= '';/g,ps=/\b(__p \+=) '' \+/g,gi=/(__e\(.*?\)|\b__t\)) \+\n'';/g,vi=/&(?:amp|lt|gt|quot|#39);/g,F1=/[&<>"']/g,T8=RegExp(vi.source),L8=RegExp(F1.source),R8=/<%-([\s\S]+?)%>/g,$8=/<%([\s\S]+?)%>/g,G1=/<%=([\s\S]+?)%>/g,P8=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,D8=/^\w*$/,B8=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,Hc=/[\\^$.*+?()[\]{}|]/g,z8=RegExp(Hc.source),Fc=/^\s+/,N8=/\s/,H8=/\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,F8=/\{\n\/\* \[wrapped with (.+)\] \*/,G8=/,? & /,W8=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,W1=/[()=,{}\[\]\/\s]/,U8=/\\(\\)?/g,V8=/\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,U1=/\w*$/,Z8=/^[-+]0x[0-9a-f]+$/i,j8=/^0b[01]+$/i,q8=/^\[object .+?Constructor\]$/,K8=/^0o[0-7]+$/i,Y8=/^(?:0|[1-9]\d*)$/,X8=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,ms=/($^)/,J8=/['\n\r\u2028\u2029\\]/g,gs="\\ud800-\\udfff",V1="\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff",Z1="\\u2700-\\u27bf",j1="a-z\\xdf-\\xf6\\xf8-\\xff",q1="A-Z\\xc0-\\xd6\\xd8-\\xde",K1="\\ufe0e\\ufe0f",Y1="\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",Gc="['’]",Q8="["+gs+"]",X1="["+Y1+"]",vs="["+V1+"]",J1="\\d+",e_="["+Z1+"]",Q1="["+j1+"]",ef="[^"+gs+Y1+J1+Z1+j1+q1+"]",Wc="\\ud83c[\\udffb-\\udfff]",t_="(?:"+vs+"|"+Wc+")",tf="[^"+gs+"]",Uc="(?:\\ud83c[\\udde6-\\uddff]){2}",Vc="[\\ud800-\\udbff][\\udc00-\\udfff]",ro="["+q1+"]",rf="\\u200d",nf="(?:"+Q1+"|"+ef+")",r_="(?:"+ro+"|"+ef+")",of="(?:"+Gc+"(?:d|ll|m|re|s|t|ve))?",af="(?:"+Gc+"(?:D|LL|M|RE|S|T|VE))?",sf=t_+"?",lf="["+K1+"]?",n_="(?:"+rf+"(?:"+[tf,Uc,Vc].join("|")+")"+lf+sf+")*",i_="\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",o_="\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])",cf=lf+sf+n_,a_="(?:"+[e_,Uc,Vc].join("|")+")"+cf,s_="(?:"+[tf+vs+"?",vs,Uc,Vc,Q8].join("|")+")",l_=RegExp(Gc,"g"),c_=RegExp(vs,"g"),Zc=RegExp(Wc+"(?="+Wc+")|"+s_+cf,"g"),d_=RegExp([ro+"?"+Q1+"+"+of+"(?="+[X1,ro,"$"].join("|")+")",r_+"+"+af+"(?="+[X1,ro+nf,"$"].join("|")+")",ro+"?"+nf+"+"+of,ro+"+"+af,o_,i_,J1,a_].join("|"),"g"),u_=RegExp("["+rf+gs+V1+K1+"]"),h_=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,f_=["Array","Buffer","DataView","Date","Error","Float32Array","Float64Array","Function","Int8Array","Int16Array","Int32Array","Map","Math","Object","Promise","RegExp","Set","String","Symbol","TypeError","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","WeakMap","_","clearTimeout","isFinite","parseInt","setTimeout"],p_=-1,_t={};_t[lr]=_t[yn]=_t[wt]=_t[Un]=_t[mi]=_t[Mr]=_t[to]=_t[Xo]=_t[Jo]=!0,_t[mt]=_t[Ve]=_t[Ft]=_t[kt]=_t[Br]=_t[dt]=_t[Yt]=_t[b]=_t[Z]=_t[O]=_t[z]=_t[W]=_t[he]=_t[ge]=_t[rt]=!1;var gt={};gt[mt]=gt[Ve]=gt[Ft]=gt[Br]=gt[kt]=gt[dt]=gt[lr]=gt[yn]=gt[wt]=gt[Un]=gt[mi]=gt[Z]=gt[O]=gt[z]=gt[W]=gt[he]=gt[ge]=gt[fe]=gt[Mr]=gt[to]=gt[Xo]=gt[Jo]=!0,gt[Yt]=gt[b]=gt[rt]=!1;var m_={À:"A",Á:"A",Â:"A",Ã:"A",Ä:"A",Å:"A",à:"a",á:"a",â:"a",ã:"a",ä:"a",å:"a",Ç:"C",ç:"c",Ð:"D",ð:"d",È:"E",É:"E",Ê:"E",Ë:"E",è:"e",é:"e",ê:"e",ë:"e",Ì:"I",Í:"I",Î:"I",Ï:"I",ì:"i",í:"i",î:"i",ï:"i",Ñ:"N",ñ:"n",Ò:"O",Ó:"O",Ô:"O",Õ:"O",Ö:"O",Ø:"O",ò:"o",ó:"o",ô:"o",õ:"o",ö:"o",ø:"o",Ù:"U",Ú:"U",Û:"U",Ü:"U",ù:"u",ú:"u",û:"u",ü:"u",Ý:"Y",ý:"y",ÿ:"y",Æ:"Ae",æ:"ae",Þ:"Th",þ:"th",ß:"ss",Ā:"A",Ă:"A",Ą:"A",ā:"a",ă:"a",ą:"a",Ć:"C",Ĉ:"C",Ċ:"C",Č:"C",ć:"c",ĉ:"c",ċ:"c",č:"c",Ď:"D",Đ:"D",ď:"d",đ:"d",Ē:"E",Ĕ:"E",Ė:"E",Ę:"E",Ě:"E",ē:"e",ĕ:"e",ė:"e",ę:"e",ě:"e",Ĝ:"G",Ğ:"G",Ġ:"G",Ģ:"G",ĝ:"g",ğ:"g",ġ:"g",ģ:"g",Ĥ:"H",Ħ:"H",ĥ:"h",ħ:"h",Ĩ:"I",Ī:"I",Ĭ:"I",Į:"I",İ:"I",ĩ:"i",ī:"i",ĭ:"i",į:"i",ı:"i",Ĵ:"J",ĵ:"j",Ķ:"K",ķ:"k",ĸ:"k",Ĺ:"L",Ļ:"L",Ľ:"L",Ŀ:"L",Ł:"L",ĺ:"l",ļ:"l",ľ:"l",ŀ:"l",ł:"l",Ń:"N",Ņ:"N",Ň:"N",Ŋ:"N",ń:"n",ņ:"n",ň:"n",ŋ:"n",Ō:"O",Ŏ:"O",Ő:"O",ō:"o",ŏ:"o",ő:"o",Ŕ:"R",Ŗ:"R",Ř:"R",ŕ:"r",ŗ:"r",ř:"r",Ś:"S",Ŝ:"S",Ş:"S",Š:"S",ś:"s",ŝ:"s",ş:"s",š:"s",Ţ:"T",Ť:"T",Ŧ:"T",ţ:"t",ť:"t",ŧ:"t",Ũ:"U",Ū:"U",Ŭ:"U",Ů:"U",Ű:"U",Ų:"U",ũ:"u",ū:"u",ŭ:"u",ů:"u",ű:"u",ų:"u",Ŵ:"W",ŵ:"w",Ŷ:"Y",ŷ:"y",Ÿ:"Y",Ź:"Z",Ż:"Z",Ž:"Z",ź:"z",ż:"z",ž:"z",Ĳ:"IJ",ĳ:"ij",Œ:"Oe",œ:"oe",ŉ:"'n",ſ:"s"},g_={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},v_={"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#39;":"'"},b_={"\\":"\\","'":"'","\n":"n","\r":"r","\u2028":"u2028","\u2029":"u2029"},w_=parseFloat,__=parseInt,df=typeof global=="object"&&global&&global.Object===Object&&global,y_=typeof self=="object"&&self&&self.Object===Object&&self,Gt=df||y_||Function("return this")(),jc=typeof t=="object"&&t&&!t.nodeType&&t,bi=jc&&typeof e=="object"&&e&&!e.nodeType&&e,uf=bi&&bi.exports===jc,qc=uf&&df.process,zr=(function(){try{var N=bi&&bi.require&&bi.require("util").types;return N||qc&&qc.binding&&qc.binding("util")}catch{}})(),hf=zr&&zr.isArrayBuffer,ff=zr&&zr.isDate,pf=zr&&zr.isMap,mf=zr&&zr.isRegExp,gf=zr&&zr.isSet,vf=zr&&zr.isTypedArray;function xr(N,ee,K){switch(K.length){case 0:return N.call(ee);case 1:return N.call(ee,K[0]);case 2:return N.call(ee,K[0],K[1]);case 3:return N.call(ee,K[0],K[1],K[2])}return N.apply(ee,K)}function k_(N,ee,K,ke){for(var He=-1,at=N==null?0:N.length;++He<at;){var Bt=N[He];ee(ke,Bt,K(Bt),N)}return ke}function Ar(N,ee){for(var K=-1,ke=N==null?0:N.length;++K<ke&&ee(N[K],K,N)!==!1;);return N}function E_(N,ee){for(var K=N==null?0:N.length;K--&&ee(N[K],K,N)!==!1;);return N}function bf(N,ee){for(var K=-1,ke=N==null?0:N.length;++K<ke;)if(!ee(N[K],K,N))return!1;return!0}function Vn(N,ee){for(var K=-1,ke=N==null?0:N.length,He=0,at=[];++K<ke;){var Bt=N[K];ee(Bt,K,N)&&(at[He++]=Bt)}return at}function bs(N,ee){return!!(N!=null&&N.length)&&no(N,ee,0)>-1}function Kc(N,ee,K){for(var ke=-1,He=N==null?0:N.length;++ke<He;)if(K(ee,N[ke]))return!0;return!1}function Et(N,ee){for(var K=-1,ke=N==null?0:N.length,He=Array(ke);++K<ke;)He[K]=ee(N[K],K,N);return He}function Zn(N,ee){for(var K=-1,ke=ee.length,He=N.length;++K<ke;)N[He+K]=ee[K];return N}function Yc(N,ee,K,ke){var He=-1,at=N==null?0:N.length;for(ke&&at&&(K=N[++He]);++He<at;)K=ee(K,N[He],He,N);return K}function S_(N,ee,K,ke){var He=N==null?0:N.length;for(ke&&He&&(K=N[--He]);He--;)K=ee(K,N[He],He,N);return K}function Xc(N,ee){for(var K=-1,ke=N==null?0:N.length;++K<ke;)if(ee(N[K],K,N))return!0;return!1}var M_=Jc("length");function x_(N){return N.split("")}function A_(N){return N.match(W8)||[]}function wf(N,ee,K){var ke;return K(N,function(He,at,Bt){if(ee(He,at,Bt))return ke=at,!1}),ke}function ws(N,ee,K,ke){for(var He=N.length,at=K+(ke?1:-1);ke?at--:++at<He;)if(ee(N[at],at,N))return at;return-1}function no(N,ee,K){return ee===ee?N_(N,ee,K):ws(N,_f,K)}function I_(N,ee,K,ke){for(var He=K-1,at=N.length;++He<at;)if(ke(N[He],ee))return He;return-1}function _f(N){return N!==N}function yf(N,ee){var K=N==null?0:N.length;return K?ed(N,ee)/K:U}function Jc(N){return function(ee){return ee==null?a:ee[N]}}function Qc(N){return function(ee){return N==null?a:N[ee]}}function kf(N,ee,K,ke,He){return He(N,function(at,Bt,ut){K=ke?(ke=!1,at):ee(K,at,Bt,ut)}),K}function C_(N,ee){var K=N.length;for(N.sort(ee);K--;)N[K]=N[K].value;return N}function ed(N,ee){for(var K,ke=-1,He=N.length;++ke<He;){var at=ee(N[ke]);at!==a&&(K=K===a?at:K+at)}return K}function td(N,ee){for(var K=-1,ke=Array(N);++K<N;)ke[K]=ee(K);return ke}function O_(N,ee){return Et(ee,function(K){return[K,N[K]]})}function Ef(N){return N&&N.slice(0,Af(N)+1).replace(Fc,"")}function Ir(N){return function(ee){return N(ee)}}function rd(N,ee){return Et(ee,function(K){return N[K]})}function Qo(N,ee){return N.has(ee)}function Sf(N,ee){for(var K=-1,ke=N.length;++K<ke&&no(ee,N[K],0)>-1;);return K}function Mf(N,ee){for(var K=N.length;K--&&no(ee,N[K],0)>-1;);return K}function T_(N,ee){for(var K=N.length,ke=0;K--;)N[K]===ee&&++ke;return ke}var L_=Qc(m_),R_=Qc(g_);function $_(N){return"\\"+b_[N]}function P_(N,ee){return N==null?a:N[ee]}function io(N){return u_.test(N)}function D_(N){return h_.test(N)}function B_(N){for(var ee,K=[];!(ee=N.next()).done;)K.push(ee.value);return K}function nd(N){var ee=-1,K=Array(N.size);return N.forEach(function(ke,He){K[++ee]=[He,ke]}),K}function xf(N,ee){return function(K){return N(ee(K))}}function jn(N,ee){for(var K=-1,ke=N.length,He=0,at=[];++K<ke;){var Bt=N[K];(Bt===ee||Bt===y)&&(N[K]=y,at[He++]=K)}return at}function _s(N){var ee=-1,K=Array(N.size);return N.forEach(function(ke){K[++ee]=ke}),K}function z_(N){var ee=-1,K=Array(N.size);return N.forEach(function(ke){K[++ee]=[ke,ke]}),K}function N_(N,ee,K){for(var ke=K-1,He=N.length;++ke<He;)if(N[ke]===ee)return ke;return-1}function H_(N,ee,K){for(var ke=K+1;ke--;)if(N[ke]===ee)return ke;return ke}function oo(N){return io(N)?G_(N):M_(N)}function Xr(N){return io(N)?W_(N):x_(N)}function Af(N){for(var ee=N.length;ee--&&N8.test(N.charAt(ee)););return ee}var F_=Qc(v_);function G_(N){for(var ee=Zc.lastIndex=0;Zc.test(N);)++ee;return ee}function W_(N){return N.match(Zc)||[]}function U_(N){return N.match(d_)||[]}var qn=(function N(ee){ee=ee==null?Gt:qn.defaults(Gt.Object(),ee,qn.pick(Gt,f_));var K=ee.Array,ke=ee.Date,He=ee.Error,at=ee.Function,Bt=ee.Math,ut=ee.Object,id=ee.RegExp,V_=ee.String,Nr=ee.TypeError,ys=K.prototype,Z_=at.prototype,ao=ut.prototype,ks=ee["__core-js_shared__"],Es=Z_.toString,lt=ao.hasOwnProperty,j_=0,If=(function(){var r=/[^.]+$/.exec(ks&&ks.keys&&ks.keys.IE_PROTO||"");return r?"Symbol(src)_1."+r:""})(),Ss=ao.toString,q_=Es.call(ut),K_=Gt._,Y_=id("^"+Es.call(lt).replace(Hc,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),Ms=uf?ee.Buffer:a,Kn=ee.Symbol,xs=ee.Uint8Array,Cf=Ms?Ms.allocUnsafe:a,As=xf(ut.getPrototypeOf,ut),Of=ut.create,Tf=ao.propertyIsEnumerable,Is=ys.splice,Lf=Kn?Kn.isConcatSpreadable:a,ea=Kn?Kn.iterator:a,wi=Kn?Kn.toStringTag:a,Cs=(function(){try{var r=Si(ut,"defineProperty");return r({},"",{}),r}catch{}})(),X_=ee.clearTimeout!==Gt.clearTimeout&&ee.clearTimeout,J_=ke&&ke.now!==Gt.Date.now&&ke.now,Q_=ee.setTimeout!==Gt.setTimeout&&ee.setTimeout,Os=Bt.ceil,Ts=Bt.floor,od=ut.getOwnPropertySymbols,ey=Ms?Ms.isBuffer:a,Rf=ee.isFinite,ty=ys.join,ry=xf(ut.keys,ut),zt=Bt.max,Xt=Bt.min,ny=ke.now,iy=ee.parseInt,$f=Bt.random,oy=ys.reverse,ad=Si(ee,"DataView"),ta=Si(ee,"Map"),sd=Si(ee,"Promise"),so=Si(ee,"Set"),ra=Si(ee,"WeakMap"),na=Si(ut,"create"),Ls=ra&&new ra,lo={},ay=Mi(ad),sy=Mi(ta),ly=Mi(sd),cy=Mi(so),dy=Mi(ra),Rs=Kn?Kn.prototype:a,ia=Rs?Rs.valueOf:a,Pf=Rs?Rs.toString:a;function x(r){if(xt(r)&&!Ze(r)&&!(r instanceof Je)){if(r instanceof Hr)return r;if(lt.call(r,"__wrapped__"))return D2(r)}return new Hr(r)}var co=(function(){function r(){}return function(o){if(!Mt(o))return{};if(Of)return Of(o);r.prototype=o;var c=new r;return r.prototype=a,c}})();function $s(){}function Hr(r,o){this.__wrapped__=r,this.__actions__=[],this.__chain__=!!o,this.__index__=0,this.__values__=a}x.templateSettings={escape:R8,evaluate:$8,interpolate:G1,variable:"",imports:{_:x}},x.prototype=$s.prototype,x.prototype.constructor=x,Hr.prototype=co($s.prototype),Hr.prototype.constructor=Hr;function Je(r){this.__wrapped__=r,this.__actions__=[],this.__dir__=1,this.__filtered__=!1,this.__iteratees__=[],this.__takeCount__=be,this.__views__=[]}function uy(){var r=new Je(this.__wrapped__);return r.__actions__=cr(this.__actions__),r.__dir__=this.__dir__,r.__filtered__=this.__filtered__,r.__iteratees__=cr(this.__iteratees__),r.__takeCount__=this.__takeCount__,r.__views__=cr(this.__views__),r}function hy(){if(this.__filtered__){var r=new Je(this);r.__dir__=-1,r.__filtered__=!0}else r=this.clone(),r.__dir__*=-1;return r}function fy(){var r=this.__wrapped__.value(),o=this.__dir__,c=Ze(r),f=o<0,_=c?r.length:0,I=Mk(0,_,this.__views__),L=I.start,P=I.end,H=P-L,oe=f?P:L-1,te=this.__iteratees__,ue=te.length,_e=0,Se=Xt(H,this.__takeCount__);if(!c||!f&&_==H&&Se==H)return o2(r,this.__actions__);var Oe=[];e:for(;H--&&_e<Se;){oe+=o;for(var Fe=-1,Te=r[oe];++Fe<ue;){var ht=te[Fe],Qe=ht.iteratee,nr=ht.type,un=Qe(Te);if(nr==ce)Te=un;else if(!un){if(nr==Pe)continue e;break e}}Oe[_e++]=Te}return Oe}Je.prototype=co($s.prototype),Je.prototype.constructor=Je;function _i(r){var o=-1,c=r==null?0:r.length;for(this.clear();++o<c;){var f=r[o];this.set(f[0],f[1])}}function py(){this.__data__=na?na(null):{},this.size=0}function my(r){var o=this.has(r)&&delete this.__data__[r];return this.size-=o?1:0,o}function gy(r){var o=this.__data__;if(na){var c=o[r];return c===m?a:c}return lt.call(o,r)?o[r]:a}function vy(r){var o=this.__data__;return na?o[r]!==a:lt.call(o,r)}function by(r,o){var c=this.__data__;return this.size+=this.has(r)?0:1,c[r]=na&&o===a?m:o,this}_i.prototype.clear=py,_i.prototype.delete=my,_i.prototype.get=gy,_i.prototype.has=vy,_i.prototype.set=by;function kn(r){var o=-1,c=r==null?0:r.length;for(this.clear();++o<c;){var f=r[o];this.set(f[0],f[1])}}function wy(){this.__data__=[],this.size=0}function _y(r){var o=this.__data__,c=Ps(o,r);return c<0?!1:(c==o.length-1?o.pop():Is.call(o,c,1),--this.size,!0)}function yy(r){var o=this.__data__,c=Ps(o,r);return c<0?a:o[c][1]}function ky(r){return Ps(this.__data__,r)>-1}function Ey(r,o){var c=this.__data__,f=Ps(c,r);return f<0?(++this.size,c.push([r,o])):c[f][1]=o,this}kn.prototype.clear=wy,kn.prototype.delete=_y,kn.prototype.get=yy,kn.prototype.has=ky,kn.prototype.set=Ey;function En(r){var o=-1,c=r==null?0:r.length;for(this.clear();++o<c;){var f=r[o];this.set(f[0],f[1])}}function Sy(){this.size=0,this.__data__={hash:new _i,map:new(ta||kn),string:new _i}}function My(r){var o=js(this,r).delete(r);return this.size-=o?1:0,o}function xy(r){return js(this,r).get(r)}function Ay(r){return js(this,r).has(r)}function Iy(r,o){var c=js(this,r),f=c.size;return c.set(r,o),this.size+=c.size==f?0:1,this}En.prototype.clear=Sy,En.prototype.delete=My,En.prototype.get=xy,En.prototype.has=Ay,En.prototype.set=Iy;function yi(r){var o=-1,c=r==null?0:r.length;for(this.__data__=new En;++o<c;)this.add(r[o])}function Cy(r){return this.__data__.set(r,m),this}function Oy(r){return this.__data__.has(r)}yi.prototype.add=yi.prototype.push=Cy,yi.prototype.has=Oy;function Jr(r){var o=this.__data__=new kn(r);this.size=o.size}function Ty(){this.__data__=new kn,this.size=0}function Ly(r){var o=this.__data__,c=o.delete(r);return this.size=o.size,c}function Ry(r){return this.__data__.get(r)}function $y(r){return this.__data__.has(r)}function Py(r,o){var c=this.__data__;if(c instanceof kn){var f=c.__data__;if(!ta||f.length<199)return f.push([r,o]),this.size=++c.size,this;c=this.__data__=new En(f)}return c.set(r,o),this.size=c.size,this}Jr.prototype.clear=Ty,Jr.prototype.delete=Ly,Jr.prototype.get=Ry,Jr.prototype.has=$y,Jr.prototype.set=Py;function Df(r,o){var c=Ze(r),f=!c&&xi(r),_=!c&&!f&&ei(r),I=!c&&!f&&!_&&po(r),L=c||f||_||I,P=L?td(r.length,V_):[],H=P.length;for(var oe in r)(o||lt.call(r,oe))&&!(L&&(oe=="length"||_&&(oe=="offset"||oe=="parent")||I&&(oe=="buffer"||oe=="byteLength"||oe=="byteOffset")||xn(oe,H)))&&P.push(oe);return P}function Bf(r){var o=r.length;return o?r[bd(0,o-1)]:a}function Dy(r,o){return qs(cr(r),ki(o,0,r.length))}function By(r){return qs(cr(r))}function ld(r,o,c){(c!==a&&!en(r[o],c)||c===a&&!(o in r))&&ln(r,o,c)}function oa(r,o,c){var f=r[o];(!(lt.call(r,o)&&en(f,c))||c===a&&!(o in r))&&ln(r,o,c)}function Ps(r,o){for(var c=r.length;c--;)if(en(r[c][0],o))return c;return-1}function zy(r,o,c,f){return Yn(r,function(_,I,L){o(f,_,c(_),L)}),f}function zf(r,o){return r&&dn(o,Wt(o),r)}function Ny(r,o){return r&&dn(o,ur(o),r)}function ln(r,o,c){o=="__proto__"&&Cs?Cs(r,o,{configurable:!0,enumerable:!0,value:c,writable:!0}):r[o]=c}function cd(r,o){for(var c=-1,f=o.length,_=K(f),I=r==null;++c<f;)_[c]=I?a:Ud(r,o[c]);return _}function ki(r,o,c){return r===r&&(c!==a&&(r=r<=c?r:c),o!==a&&(r=r>=o?r:o)),r}function Fr(r,o,c,f,_,I){var L,P=o&g,H=o&M,oe=o&S;if(c&&(L=_?c(r,f,_,I):c(r)),L!==a)return L;if(!Mt(r))return r;var te=Ze(r);if(te){if(L=Ak(r),!P)return cr(r,L)}else{var ue=Jt(r),_e=ue==b||ue==ne;if(ei(r))return l2(r,P);if(ue==z||ue==mt||_e&&!_){if(L=H||_e?{}:A2(r),!P)return H?gk(r,Ny(L,r)):mk(r,zf(L,r))}else{if(!gt[ue])return _?r:{};L=Ik(r,ue,P)}}I||(I=new Jr);var Se=I.get(r);if(Se)return Se;I.set(r,L),rp(r)?r.forEach(function(Fe){L.add(Fr(Fe,o,c,Fe,r,I))}):ep(r)&&r.forEach(function(Fe,Te){L.set(Te,Fr(Fe,o,c,Te,r,I))});var Oe=te?a:(oe?H?Cd:Id:H?ur:Wt)(r);return Ar(Oe||r,function(Fe,Te){Oe&&(Te=Fe,Fe=r[Te]),oa(L,Te,Fr(Fe,o,c,Te,r,I))}),L}function Hy(r){var o=Wt(r);return function(c){return Nf(c,r,o)}}function Nf(r,o,c){var f=c.length;if(r==null)return!f;for(r=ut(r);f--;){var _=c[f],I=o[_],L=r[_];if(L===a&&!(_ in r)||!I(L))return!1}return!0}function Hf(r,o,c){if(typeof r!="function")throw new Nr(u);return ha(function(){r.apply(a,c)},o)}function aa(r,o,c,f){var _=-1,I=bs,L=!0,P=r.length,H=[],oe=o.length;if(!P)return H;c&&(o=Et(o,Ir(c))),f?(I=Kc,L=!1):o.length>=l&&(I=Qo,L=!1,o=new yi(o));e:for(;++_<P;){var te=r[_],ue=c==null?te:c(te);if(te=f||te!==0?te:0,L&&ue===ue){for(var _e=oe;_e--;)if(o[_e]===ue)continue e;H.push(te)}else I(o,ue,f)||H.push(te)}return H}var Yn=f2(cn),Ff=f2(ud,!0);function Fy(r,o){var c=!0;return Yn(r,function(f,_,I){return c=!!o(f,_,I),c}),c}function Ds(r,o,c){for(var f=-1,_=r.length;++f<_;){var I=r[f],L=o(I);if(L!=null&&(P===a?L===L&&!Or(L):c(L,P)))var P=L,H=I}return H}function Gy(r,o,c,f){var _=r.length;for(c=je(c),c<0&&(c=-c>_?0:_+c),f=f===a||f>_?_:je(f),f<0&&(f+=_),f=c>f?0:ip(f);c<f;)r[c++]=o;return r}function Gf(r,o){var c=[];return Yn(r,function(f,_,I){o(f,_,I)&&c.push(f)}),c}function jt(r,o,c,f,_){var I=-1,L=r.length;for(c||(c=Ok),_||(_=[]);++I<L;){var P=r[I];o>0&&c(P)?o>1?jt(P,o-1,c,f,_):Zn(_,P):f||(_[_.length]=P)}return _}var dd=p2(),Wf=p2(!0);function cn(r,o){return r&&dd(r,o,Wt)}function ud(r,o){return r&&Wf(r,o,Wt)}function Bs(r,o){return Vn(o,function(c){return An(r[c])})}function Ei(r,o){o=Jn(o,r);for(var c=0,f=o.length;r!=null&&c<f;)r=r[Qr(o[c++])];return c&&c==f?r:a}function Uf(r,o,c){var f=o(r);return Ze(r)?f:Zn(f,c(r))}function tr(r){return r==null?r===a?Ie:C:wi&&wi in ut(r)?Sk(r):Bk(r)}function hd(r,o){return r>o}function Wy(r,o){return r!=null&&lt.call(r,o)}function Uy(r,o){return r!=null&&o in ut(r)}function Vy(r,o,c){return r>=Xt(o,c)&&r<zt(o,c)}function fd(r,o,c){for(var f=c?Kc:bs,_=r[0].length,I=r.length,L=I,P=K(I),H=1/0,oe=[];L--;){var te=r[L];L&&o&&(te=Et(te,Ir(o))),H=Xt(te.length,H),P[L]=!c&&(o||_>=120&&te.length>=120)?new yi(L&&te):a}te=r[0];var ue=-1,_e=P[0];e:for(;++ue<_&&oe.length<H;){var Se=te[ue],Oe=o?o(Se):Se;if(Se=c||Se!==0?Se:0,!(_e?Qo(_e,Oe):f(oe,Oe,c))){for(L=I;--L;){var Fe=P[L];if(!(Fe?Qo(Fe,Oe):f(r[L],Oe,c)))continue e}_e&&_e.push(Oe),oe.push(Se)}}return oe}function Zy(r,o,c,f){return cn(r,function(_,I,L){o(f,c(_),I,L)}),f}function sa(r,o,c){o=Jn(o,r),r=T2(r,o);var f=r==null?r:r[Qr(Wr(o))];return f==null?a:xr(f,r,c)}function Vf(r){return xt(r)&&tr(r)==mt}function jy(r){return xt(r)&&tr(r)==Ft}function qy(r){return xt(r)&&tr(r)==dt}function la(r,o,c,f,_){return r===o?!0:r==null||o==null||!xt(r)&&!xt(o)?r!==r&&o!==o:Ky(r,o,c,f,la,_)}function Ky(r,o,c,f,_,I){var L=Ze(r),P=Ze(o),H=L?Ve:Jt(r),oe=P?Ve:Jt(o);H=H==mt?z:H,oe=oe==mt?z:oe;var te=H==z,ue=oe==z,_e=H==oe;if(_e&&ei(r)){if(!ei(o))return!1;L=!0,te=!1}if(_e&&!te)return I||(I=new Jr),L||po(r)?S2(r,o,c,f,_,I):kk(r,o,H,c,f,_,I);if(!(c&w)){var Se=te&&lt.call(r,"__wrapped__"),Oe=ue&&lt.call(o,"__wrapped__");if(Se||Oe){var Fe=Se?r.value():r,Te=Oe?o.value():o;return I||(I=new Jr),_(Fe,Te,c,f,I)}}return _e?(I||(I=new Jr),Ek(r,o,c,f,_,I)):!1}function Yy(r){return xt(r)&&Jt(r)==Z}function pd(r,o,c,f){var _=c.length,I=_,L=!f;if(r==null)return!I;for(r=ut(r);_--;){var P=c[_];if(L&&P[2]?P[1]!==r[P[0]]:!(P[0]in r))return!1}for(;++_<I;){P=c[_];var H=P[0],oe=r[H],te=P[1];if(L&&P[2]){if(oe===a&&!(H in r))return!1}else{var ue=new Jr;if(f)var _e=f(oe,te,H,r,o,ue);if(!(_e===a?la(te,oe,3,f,ue):_e))return!1}}return!0}function Zf(r){return!Mt(r)||Lk(r)?!1:(An(r)?Y_:q8).test(Mi(r))}function Xy(r){return xt(r)&&tr(r)==W}function Jy(r){return xt(r)&&Jt(r)==he}function Qy(r){return xt(r)&&el(r.length)&&!!_t[tr(r)]}function jf(r){return typeof r=="function"?r:r==null?hr:typeof r=="object"?Ze(r)?Yf(r[0],r[1]):Kf(r):gp(r)}function md(r){if(!ua(r))return ry(r);var o=[];for(var c in ut(r))lt.call(r,c)&&c!="constructor"&&o.push(c);return o}function ek(r){if(!Mt(r))return Dk(r);var o=ua(r),c=[];for(var f in r)f=="constructor"&&(o||!lt.call(r,f))||c.push(f);return c}function gd(r,o){return r<o}function qf(r,o){var c=-1,f=dr(r)?K(r.length):[];return Yn(r,function(_,I,L){f[++c]=o(_,I,L)}),f}function Kf(r){var o=Td(r);return o.length==1&&o[0][2]?C2(o[0][0],o[0][1]):function(c){return c===r||pd(c,r,o)}}function Yf(r,o){return Rd(r)&&I2(o)?C2(Qr(r),o):function(c){var f=Ud(c,r);return f===a&&f===o?Vd(c,r):la(o,f,3)}}function zs(r,o,c,f,_){r!==o&&dd(o,function(I,L){if(_||(_=new Jr),Mt(I))tk(r,o,L,c,zs,f,_);else{var P=f?f(Pd(r,L),I,L+"",r,o,_):a;P===a&&(P=I),ld(r,L,P)}},ur)}function tk(r,o,c,f,_,I,L){var P=Pd(r,c),H=Pd(o,c),oe=L.get(H);if(oe){ld(r,c,oe);return}var te=I?I(P,H,c+"",r,o,L):a,ue=te===a;if(ue){var _e=Ze(H),Se=!_e&&ei(H),Oe=!_e&&!Se&&po(H);te=H,_e||Se||Oe?Ze(P)?te=P:Ot(P)?te=cr(P):Se?(ue=!1,te=l2(H,!0)):Oe?(ue=!1,te=c2(H,!0)):te=[]:fa(H)||xi(H)?(te=P,xi(P)?te=op(P):(!Mt(P)||An(P))&&(te=A2(H))):ue=!1}ue&&(L.set(H,te),_(te,H,f,I,L),L.delete(H)),ld(r,c,te)}function Xf(r,o){var c=r.length;if(c)return o+=o<0?c:0,xn(o,c)?r[o]:a}function Jf(r,o,c){o.length?o=Et(o,function(_){return Ze(_)?function(I){return Ei(I,_.length===1?_[0]:_)}:_}):o=[hr];var f=-1;return o=Et(o,Ir(Re())),C_(qf(r,function(_,I,L){return{criteria:Et(o,function(P){return P(_)}),index:++f,value:_}}),function(_,I){return pk(_,I,c)})}function rk(r,o){return Qf(r,o,function(c,f){return Vd(r,f)})}function Qf(r,o,c){for(var f=-1,_=o.length,I={};++f<_;){var L=o[f],P=Ei(r,L);c(P,L)&&ca(I,Jn(L,r),P)}return I}function nk(r){return function(o){return Ei(o,r)}}function vd(r,o,c,f){var _=f?I_:no,I=-1,L=o.length,P=r;for(r===o&&(o=cr(o)),c&&(P=Et(r,Ir(c)));++I<L;)for(var H=0,oe=o[I],te=c?c(oe):oe;(H=_(P,te,H,f))>-1;)P!==r&&Is.call(P,H,1),Is.call(r,H,1);return r}function e2(r,o){for(var c=r?o.length:0,f=c-1;c--;){var _=o[c];if(c==f||_!==I){var I=_;xn(_)?Is.call(r,_,1):yd(r,_)}}return r}function bd(r,o){return r+Ts($f()*(o-r+1))}function ik(r,o,c,f){for(var _=-1,I=zt(Os((o-r)/(c||1)),0),L=K(I);I--;)L[f?I:++_]=r,r+=c;return L}function wd(r,o){var c="";if(!r||o<1||o>Me)return c;do o%2&&(c+=r),o=Ts(o/2),o&&(r+=r);while(o);return c}function Ke(r,o){return Dd(O2(r,o,hr),r+"")}function ok(r){return Bf(mo(r))}function ak(r,o){var c=mo(r);return qs(c,ki(o,0,c.length))}function ca(r,o,c,f){if(!Mt(r))return r;o=Jn(o,r);for(var _=-1,I=o.length,L=I-1,P=r;P!=null&&++_<I;){var H=Qr(o[_]),oe=c;if(H==="__proto__"||H==="constructor"||H==="prototype")return r;if(_!=L){var te=P[H];oe=f?f(te,H,P):a,oe===a&&(oe=Mt(te)?te:xn(o[_+1])?[]:{})}oa(P,H,oe),P=P[H]}return r}var t2=Ls?function(r,o){return Ls.set(r,o),r}:hr,sk=Cs?function(r,o){return Cs(r,"toString",{configurable:!0,enumerable:!1,value:jd(o),writable:!0})}:hr;function lk(r){return qs(mo(r))}function Gr(r,o,c){var f=-1,_=r.length;o<0&&(o=-o>_?0:_+o),c=c>_?_:c,c<0&&(c+=_),_=o>c?0:c-o>>>0,o>>>=0;for(var I=K(_);++f<_;)I[f]=r[f+o];return I}function ck(r,o){var c;return Yn(r,function(f,_,I){return c=o(f,_,I),!c}),!!c}function Ns(r,o,c){var f=0,_=r==null?f:r.length;if(typeof o=="number"&&o===o&&_<=me){for(;f<_;){var I=f+_>>>1,L=r[I];L!==null&&!Or(L)&&(c?L<=o:L<o)?f=I+1:_=I}return _}return _d(r,o,hr,c)}function _d(r,o,c,f){var _=0,I=r==null?0:r.length;if(I===0)return 0;o=c(o);for(var L=o!==o,P=o===null,H=Or(o),oe=o===a;_<I;){var te=Ts((_+I)/2),ue=c(r[te]),_e=ue!==a,Se=ue===null,Oe=ue===ue,Fe=Or(ue);if(L)var Te=f||Oe;else oe?Te=Oe&&(f||_e):P?Te=Oe&&_e&&(f||!Se):H?Te=Oe&&_e&&!Se&&(f||!Fe):Se||Fe?Te=!1:Te=f?ue<=o:ue<o;Te?_=te+1:I=te}return Xt(I,ve)}function r2(r,o){for(var c=-1,f=r.length,_=0,I=[];++c<f;){var L=r[c],P=o?o(L):L;if(!c||!en(P,H)){var H=P;I[_++]=L===0?0:L}}return I}function n2(r){return typeof r=="number"?r:Or(r)?U:+r}function Cr(r){if(typeof r=="string")return r;if(Ze(r))return Et(r,Cr)+"";if(Or(r))return Pf?Pf.call(r):"";var o=r+"";return o=="0"&&1/r==-1/0?"-0":o}function Xn(r,o,c){var f=-1,_=bs,I=r.length,L=!0,P=[],H=P;if(c)L=!1,_=Kc;else if(I>=l){var oe=o?null:_k(r);if(oe)return _s(oe);L=!1,_=Qo,H=new yi}else H=o?[]:P;e:for(;++f<I;){var te=r[f],ue=o?o(te):te;if(te=c||te!==0?te:0,L&&ue===ue){for(var _e=H.length;_e--;)if(H[_e]===ue)continue e;o&&H.push(ue),P.push(te)}else _(H,ue,c)||(H!==P&&H.push(ue),P.push(te))}return P}function yd(r,o){o=Jn(o,r);var c=-1,f=o.length;if(!f)return!0;for(;++c<f;){var _=Qr(o[c]);if(_==="__proto__"&&!lt.call(r,"__proto__")||(_==="constructor"||_==="prototype")&&c<f-1)return!1}var I=T2(r,o);return I==null||delete I[Qr(Wr(o))]}function i2(r,o,c,f){return ca(r,o,c(Ei(r,o)),f)}function Hs(r,o,c,f){for(var _=r.length,I=f?_:-1;(f?I--:++I<_)&&o(r[I],I,r););return c?Gr(r,f?0:I,f?I+1:_):Gr(r,f?I+1:0,f?_:I)}function o2(r,o){var c=r;return c instanceof Je&&(c=c.value()),Yc(o,function(f,_){return _.func.apply(_.thisArg,Zn([f],_.args))},c)}function kd(r,o,c){var f=r.length;if(f<2)return f?Xn(r[0]):[];for(var _=-1,I=K(f);++_<f;)for(var L=r[_],P=-1;++P<f;)P!=_&&(I[_]=aa(I[_]||L,r[P],o,c));return Xn(jt(I,1),o,c)}function a2(r,o,c){for(var f=-1,_=r.length,I=o.length,L={};++f<_;){var P=f<I?o[f]:a;c(L,r[f],P)}return L}function Ed(r){return Ot(r)?r:[]}function Sd(r){return typeof r=="function"?r:hr}function Jn(r,o){return Ze(r)?r:Rd(r,o)?[r]:P2(ct(r))}var dk=Ke;function Qn(r,o,c){var f=r.length;return c=c===a?f:c,!o&&c>=f?r:Gr(r,o,c)}var s2=X_||function(r){return Gt.clearTimeout(r)};function l2(r,o){if(o)return r.slice();var c=r.length,f=Cf?Cf(c):new r.constructor(c);return r.copy(f),f}function Md(r){var o=new r.constructor(r.byteLength);return new xs(o).set(new xs(r)),o}function uk(r,o){var c=o?Md(r.buffer):r.buffer;return new r.constructor(c,r.byteOffset,r.byteLength)}function hk(r){var o=new r.constructor(r.source,U1.exec(r));return o.lastIndex=r.lastIndex,o}function fk(r){return ia?ut(ia.call(r)):{}}function c2(r,o){var c=o?Md(r.buffer):r.buffer;return new r.constructor(c,r.byteOffset,r.length)}function d2(r,o){if(r!==o){var c=r!==a,f=r===null,_=r===r,I=Or(r),L=o!==a,P=o===null,H=o===o,oe=Or(o);if(!P&&!oe&&!I&&r>o||I&&L&&H&&!P&&!oe||f&&L&&H||!c&&H||!_)return 1;if(!f&&!I&&!oe&&r<o||oe&&c&&_&&!f&&!I||P&&c&&_||!L&&_||!H)return-1}return 0}function pk(r,o,c){for(var f=-1,_=r.criteria,I=o.criteria,L=_.length,P=c.length;++f<L;){var H=d2(_[f],I[f]);if(H)return f>=P?H:H*(c[f]=="desc"?-1:1)}return r.index-o.index}function u2(r,o,c,f){for(var _=-1,I=r.length,L=c.length,P=-1,H=o.length,oe=zt(I-L,0),te=K(H+oe),ue=!f;++P<H;)te[P]=o[P];for(;++_<L;)(ue||_<I)&&(te[c[_]]=r[_]);for(;oe--;)te[P++]=r[_++];return te}function h2(r,o,c,f){for(var _=-1,I=r.length,L=-1,P=c.length,H=-1,oe=o.length,te=zt(I-P,0),ue=K(te+oe),_e=!f;++_<te;)ue[_]=r[_];for(var Se=_;++H<oe;)ue[Se+H]=o[H];for(;++L<P;)(_e||_<I)&&(ue[Se+c[L]]=r[_++]);return ue}function cr(r,o){var c=-1,f=r.length;for(o||(o=K(f));++c<f;)o[c]=r[c];return o}function dn(r,o,c,f){var _=!c;c||(c={});for(var I=-1,L=o.length;++I<L;){var P=o[I],H=f?f(c[P],r[P],P,c,r):a;H===a&&(H=r[P]),_?ln(c,P,H):oa(c,P,H)}return c}function mk(r,o){return dn(r,Ld(r),o)}function gk(r,o){return dn(r,M2(r),o)}function Fs(r,o){return function(c,f){var _=Ze(c)?k_:zy,I=o?o():{};return _(c,r,Re(f,2),I)}}function uo(r){return Ke(function(o,c){var f=-1,_=c.length,I=_>1?c[_-1]:a,L=_>2?c[2]:a;for(I=r.length>3&&typeof I=="function"?(_--,I):a,L&&rr(c[0],c[1],L)&&(I=_<3?a:I,_=1),o=ut(o);++f<_;){var P=c[f];P&&r(o,P,f,I)}return o})}function f2(r,o){return function(c,f){if(c==null)return c;if(!dr(c))return r(c,f);for(var _=c.length,I=o?_:-1,L=ut(c);(o?I--:++I<_)&&f(L[I],I,L)!==!1;);return c}}function p2(r){return function(o,c,f){for(var _=-1,I=ut(o),L=f(o),P=L.length;P--;){var H=L[r?P:++_];if(c(I[H],H,I)===!1)break}return o}}function vk(r,o,c){var f=o&A,_=da(r);function I(){return(this&&this!==Gt&&this instanceof I?_:r).apply(f?c:this,arguments)}return I}function m2(r){return function(o){o=ct(o);var c=io(o)?Xr(o):a,f=c?c[0]:o.charAt(0),_=c?Qn(c,1).join(""):o.slice(1);return f[r]()+_}}function ho(r){return function(o){return Yc(pp(fp(o).replace(l_,"")),r,"")}}function da(r){return function(){var o=arguments;switch(o.length){case 0:return new r;case 1:return new r(o[0]);case 2:return new r(o[0],o[1]);case 3:return new r(o[0],o[1],o[2]);case 4:return new r(o[0],o[1],o[2],o[3]);case 5:return new r(o[0],o[1],o[2],o[3],o[4]);case 6:return new r(o[0],o[1],o[2],o[3],o[4],o[5]);case 7:return new r(o[0],o[1],o[2],o[3],o[4],o[5],o[6])}var c=co(r.prototype),f=r.apply(c,o);return Mt(f)?f:c}}function bk(r,o,c){var f=da(r);function _(){for(var I=arguments.length,L=K(I),P=I,H=fo(_);P--;)L[P]=arguments[P];var oe=I<3&&L[0]!==H&&L[I-1]!==H?[]:jn(L,H);return I-=oe.length,I<c?_2(r,o,Gs,_.placeholder,a,L,oe,a,a,c-I):xr(this&&this!==Gt&&this instanceof _?f:r,this,L)}return _}function g2(r){return function(o,c,f){var _=ut(o);if(!dr(o)){var I=Re(c,3);o=Wt(o),c=function(P){return I(_[P],P,_)}}var L=r(o,c,f);return L>-1?_[I?o[L]:L]:a}}function v2(r){return Mn(function(o){var c=o.length,f=c,_=Hr.prototype.thru;for(r&&o.reverse();f--;){var I=o[f];if(typeof I!="function")throw new Nr(u);if(_&&!L&&Zs(I)=="wrapper")var L=new Hr([],!0)}for(f=L?f:c;++f<c;){I=o[f];var P=Zs(I),H=P=="wrapper"?Od(I):a;H&&$d(H[0])&&H[1]==424&&!H[4].length&&H[9]==1?L=L[Zs(H[0])].apply(L,H[3]):L=I.length==1&&$d(I)?L[P]():L.thru(I)}return function(){var oe=arguments,te=oe[0];if(L&&oe.length==1&&Ze(te))return L.plant(te).value();for(var ue=0,_e=c?o[ue].apply(this,oe):te;++ue<c;)_e=o[ue].call(this,_e);return _e}})}function Gs(r,o,c,f,_,I,L,P,H,oe){var te=o&F,ue=o&A,_e=o&T,Se=o&24,Oe=o&Ee,Fe=_e?a:da(r);function Te(){for(var ht=arguments.length,Qe=K(ht),nr=ht;nr--;)Qe[nr]=arguments[nr];if(Se)var un=fo(Te),ti=T_(Qe,un);if(f&&(Qe=u2(Qe,f,_,Se)),I&&(Qe=h2(Qe,I,L,Se)),ht-=ti,Se&&ht<oe){var Tt=jn(Qe,un);return _2(r,o,Gs,Te.placeholder,c,Qe,Tt,P,H,oe-ht)}var tn=ue?c:this,Cn=_e?tn[r]:r;return ht=Qe.length,P?Qe=zk(Qe,P):Oe&&ht>1&&Qe.reverse(),te&&H<ht&&(Qe.length=H),this&&this!==Gt&&this instanceof Te&&(Cn=Fe||da(Cn)),Cn.apply(tn,Qe)}return Te}function b2(r,o){return function(c,f){return Zy(c,r,o(f),{})}}function Ws(r,o){return function(c,f){var _;if(c===a&&f===a)return o;if(c!==a&&(_=c),f!==a){if(_===a)return f;typeof c=="string"||typeof f=="string"?(c=Cr(c),f=Cr(f)):(c=n2(c),f=n2(f)),_=r(c,f)}return _}}function xd(r){return Mn(function(o){return o=Et(o,Ir(Re())),Ke(function(c){var f=this;return r(o,function(_){return xr(_,f,c)})})})}function Us(r,o){o=o===a?" ":Cr(o);var c=o.length;if(c<2)return c?wd(o,r):o;var f=wd(o,Os(r/oo(o)));return io(o)?Qn(Xr(f),0,r).join(""):f.slice(0,r)}function wk(r,o,c,f){var _=o&A,I=da(r);function L(){for(var P=-1,H=arguments.length,oe=-1,te=f.length,ue=K(te+H),_e=this&&this!==Gt&&this instanceof L?I:r;++oe<te;)ue[oe]=f[oe];for(;H--;)ue[oe++]=arguments[++P];return xr(_e,_?c:this,ue)}return L}function w2(r){return function(o,c,f){return f&&typeof f!="number"&&rr(o,c,f)&&(c=f=a),o=In(o),c===a?(c=o,o=0):c=In(c),f=f===a?o<c?1:-1:In(f),ik(o,c,f,r)}}function Vs(r){return function(o,c){return typeof o=="string"&&typeof c=="string"||(o=Ur(o),c=Ur(c)),r(o,c)}}function _2(r,o,c,f,_,I,L,P,H,oe){var te=o&D,ue=te?L:a,_e=te?a:L,Se=te?I:a,Oe=te?a:I;o|=te?V:se,o&=~(te?se:V),o&R||(o&=-4);var Fe=[r,o,_,Se,ue,Oe,_e,P,H,oe],Te=c.apply(a,Fe);return $d(r)&&L2(Te,Fe),Te.placeholder=f,R2(Te,r,o)}function Ad(r){var o=Bt[r];return function(c,f){if(c=Ur(c),f=f==null?0:Xt(je(f),292),f&&Rf(c)){var _=(ct(c)+"e").split("e");return _=(ct(o(_[0]+"e"+(+_[1]+f)))+"e").split("e"),+(_[0]+"e"+(+_[1]-f))}return o(c)}}var _k=so&&1/_s(new so([,-0]))[1]==de?function(r){return new so(r)}:Yd;function y2(r){return function(o){var c=Jt(o);return c==Z?nd(o):c==he?z_(o):O_(o,r(o))}}function Sn(r,o,c,f,_,I,L,P){var H=o&T;if(!H&&typeof r!="function")throw new Nr(u);var oe=f?f.length:0;if(oe||(o&=-97,f=_=a),L=L===a?L:zt(je(L),0),P=P===a?P:je(P),oe-=_?_.length:0,o&se){var te=f,ue=_;f=_=a}var _e=H?a:Od(r),Se=[r,o,c,f,_,te,ue,I,L,P];if(_e&&Pk(Se,_e),r=Se[0],o=Se[1],c=Se[2],f=Se[3],_=Se[4],P=Se[9]=Se[9]===a?H?0:r.length:zt(Se[9]-oe,0),!P&&o&24&&(o&=-25),!o||o==A)var Oe=vk(r,o,c);else o==D||o==X?Oe=bk(r,o,P):(o==V||o==33)&&!_.length?Oe=wk(r,o,c,f):Oe=Gs.apply(a,Se);return R2((_e?t2:L2)(Oe,Se),r,o)}function k2(r,o,c,f){return r===a||en(r,ao[c])&&!lt.call(f,c)?o:r}function E2(r,o,c,f,_,I){return Mt(r)&&Mt(o)&&(I.set(o,r),zs(r,o,a,E2,I),I.delete(o)),r}function yk(r){return fa(r)?a:r}function S2(r,o,c,f,_,I){var L=c&w,P=r.length,H=o.length;if(P!=H&&!(L&&H>P))return!1;var oe=I.get(r),te=I.get(o);if(oe&&te)return oe==o&&te==r;var ue=-1,_e=!0,Se=c&E?new yi:a;for(I.set(r,o),I.set(o,r);++ue<P;){var Oe=r[ue],Fe=o[ue];if(f)var Te=L?f(Fe,Oe,ue,o,r,I):f(Oe,Fe,ue,r,o,I);if(Te!==a){if(Te)continue;_e=!1;break}if(Se){if(!Xc(o,function(ht,Qe){if(!Qo(Se,Qe)&&(Oe===ht||_(Oe,ht,c,f,I)))return Se.push(Qe)})){_e=!1;break}}else if(!(Oe===Fe||_(Oe,Fe,c,f,I))){_e=!1;break}}return I.delete(r),I.delete(o),_e}function kk(r,o,c,f,_,I,L){switch(c){case Br:if(r.byteLength!=o.byteLength||r.byteOffset!=o.byteOffset)return!1;r=r.buffer,o=o.buffer;case Ft:return!(r.byteLength!=o.byteLength||!I(new xs(r),new xs(o)));case kt:case dt:case O:return en(+r,+o);case Yt:return r.name==o.name&&r.message==o.message;case W:case ge:return r==o+"";case Z:var P=nd;case he:var H=f&w;if(P||(P=_s),r.size!=o.size&&!H)return!1;var oe=L.get(r);if(oe)return oe==o;f|=E,L.set(r,o);var te=S2(P(r),P(o),f,_,I,L);return L.delete(r),te;case fe:if(ia)return ia.call(r)==ia.call(o)}return!1}function Ek(r,o,c,f,_,I){var L=c&w,P=Id(r),H=P.length;if(H!=Id(o).length&&!L)return!1;for(var oe=H;oe--;){var te=P[oe];if(!(L?te in o:lt.call(o,te)))return!1}var ue=I.get(r),_e=I.get(o);if(ue&&_e)return ue==o&&_e==r;var Se=!0;I.set(r,o),I.set(o,r);for(var Oe=L;++oe<H;){te=P[oe];var Fe=r[te],Te=o[te];if(f)var ht=L?f(Te,Fe,te,o,r,I):f(Fe,Te,te,r,o,I);if(!(ht===a?Fe===Te||_(Fe,Te,c,f,I):ht)){Se=!1;break}Oe||(Oe=te=="constructor")}if(Se&&!Oe){var Qe=r.constructor,nr=o.constructor;Qe!=nr&&"constructor"in r&&"constructor"in o&&!(typeof Qe=="function"&&Qe instanceof Qe&&typeof nr=="function"&&nr instanceof nr)&&(Se=!1)}return I.delete(r),I.delete(o),Se}function Mn(r){return Dd(O2(r,a,N2),r+"")}function Id(r){return Uf(r,Wt,Ld)}function Cd(r){return Uf(r,ur,M2)}var Od=Ls?function(r){return Ls.get(r)}:Yd;function Zs(r){for(var o=r.name+"",c=lo[o],f=lt.call(lo,o)?c.length:0;f--;){var _=c[f],I=_.func;if(I==null||I==r)return _.name}return o}function fo(r){return(lt.call(x,"placeholder")?x:r).placeholder}function Re(){var r=x.iteratee||qd;return r=r===qd?jf:r,arguments.length?r(arguments[0],arguments[1]):r}function js(r,o){var c=r.__data__;return Tk(o)?c[typeof o=="string"?"string":"hash"]:c.map}function Td(r){for(var o=Wt(r),c=o.length;c--;){var f=o[c],_=r[f];o[c]=[f,_,I2(_)]}return o}function Si(r,o){var c=P_(r,o);return Zf(c)?c:a}function Sk(r){var o=lt.call(r,wi),c=r[wi];try{r[wi]=a;var f=!0}catch{}var _=Ss.call(r);return f&&(o?r[wi]=c:delete r[wi]),_}var Ld=od?function(r){return r==null?[]:(r=ut(r),Vn(od(r),function(o){return Tf.call(r,o)}))}:Xd,M2=od?function(r){for(var o=[];r;)Zn(o,Ld(r)),r=As(r);return o}:Xd,Jt=tr;(ad&&Jt(new ad(new ArrayBuffer(1)))!=Br||ta&&Jt(new ta)!=Z||sd&&Jt(sd.resolve())!=ae||so&&Jt(new so)!=he||ra&&Jt(new ra)!=rt)&&(Jt=function(r){var o=tr(r),c=o==z?r.constructor:a,f=c?Mi(c):"";if(f)switch(f){case ay:return Br;case sy:return Z;case ly:return ae;case cy:return he;case dy:return rt}return o});function Mk(r,o,c){for(var f=-1,_=c.length;++f<_;){var I=c[f],L=I.size;switch(I.type){case"drop":r+=L;break;case"dropRight":o-=L;break;case"take":o=Xt(o,r+L);break;case"takeRight":r=zt(r,o-L)}}return{start:r,end:o}}function xk(r){var o=r.match(F8);return o?o[1].split(G8):[]}function x2(r,o,c){o=Jn(o,r);for(var f=-1,_=o.length,I=!1;++f<_;){var L=Qr(o[f]);if(!(I=r!=null&&c(r,L)))break;r=r[L]}return I||++f!=_?I:(_=r==null?0:r.length,!!_&&el(_)&&xn(L,_)&&(Ze(r)||xi(r)))}function Ak(r){var o=r.length,c=new r.constructor(o);return o&&typeof r[0]=="string"&&lt.call(r,"index")&&(c.index=r.index,c.input=r.input),c}function A2(r){return typeof r.constructor=="function"&&!ua(r)?co(As(r)):{}}function Ik(r,o,c){var f=r.constructor;switch(o){case Ft:return Md(r);case kt:case dt:return new f(+r);case Br:return uk(r,c);case lr:case yn:case wt:case Un:case mi:case Mr:case to:case Xo:case Jo:return c2(r,c);case Z:return new f;case O:case ge:return new f(r);case W:return hk(r);case he:return new f;case fe:return fk(r)}}function Ck(r,o){var c=o.length;if(!c)return r;var f=c-1;return o[f]=(c>1?"& ":"")+o[f],o=o.join(c>2?", ":" "),r.replace(H8,`{
/* [wrapped with `+o+`] */
`)}function Ok(r){return Ze(r)||xi(r)||!!(Lf&&r&&r[Lf])}function xn(r,o){var c=typeof r;return o=o??Me,!!o&&(c=="number"||c!="symbol"&&Y8.test(r))&&r>-1&&r%1==0&&r<o}function rr(r,o,c){if(!Mt(c))return!1;var f=typeof o;return(f=="number"?dr(c)&&xn(o,c.length):f=="string"&&o in c)?en(c[o],r):!1}function Rd(r,o){if(Ze(r))return!1;var c=typeof r;return c=="number"||c=="symbol"||c=="boolean"||r==null||Or(r)?!0:D8.test(r)||!P8.test(r)||o!=null&&r in ut(o)}function Tk(r){var o=typeof r;return o=="string"||o=="number"||o=="symbol"||o=="boolean"?r!=="__proto__":r===null}function $d(r){var o=Zs(r),c=x[o];if(typeof c!="function"||!(o in Je.prototype))return!1;if(r===c)return!0;var f=Od(c);return!!f&&r===f[0]}function Lk(r){return!!If&&If in r}var Rk=ks?An:Jd;function ua(r){var o=r&&r.constructor;return r===(typeof o=="function"&&o.prototype||ao)}function I2(r){return r===r&&!Mt(r)}function C2(r,o){return function(c){return c==null?!1:c[r]===o&&(o!==a||r in ut(c))}}function $k(r){var o=Js(r,function(f){return c.size===v&&c.clear(),f}),c=o.cache;return o}function Pk(r,o){var c=r[1],f=o[1],_=c|f,I=_<131,L=f==F&&c==D||f==F&&c==we&&r[7].length<=o[8]||f==384&&o[7].length<=o[8]&&c==D;if(!(I||L))return r;f&A&&(r[2]=o[2],_|=c&A?0:R);var P=o[3];if(P){var H=r[3];r[3]=H?u2(H,P,o[4]):P,r[4]=H?jn(r[3],y):o[4]}return P=o[5],P&&(H=r[5],r[5]=H?h2(H,P,o[6]):P,r[6]=H?jn(r[5],y):o[6]),P=o[7],P&&(r[7]=P),f&F&&(r[8]=r[8]==null?o[8]:Xt(r[8],o[8])),r[9]==null&&(r[9]=o[9]),r[0]=o[0],r[1]=_,r}function Dk(r){var o=[];if(r!=null)for(var c in ut(r))o.push(c);return o}function Bk(r){return Ss.call(r)}function O2(r,o,c){return o=zt(o===a?r.length-1:o,0),function(){for(var f=arguments,_=-1,I=zt(f.length-o,0),L=K(I);++_<I;)L[_]=f[o+_];_=-1;for(var P=K(o+1);++_<o;)P[_]=f[_];return P[o]=c(L),xr(r,this,P)}}function T2(r,o){return o.length<2?r:Ei(r,Gr(o,0,-1))}function zk(r,o){for(var c=r.length,f=Xt(o.length,c),_=cr(r);f--;){var I=o[f];r[f]=xn(I,c)?_[I]:a}return r}function Pd(r,o){if(!(o==="constructor"&&typeof r[o]=="function")&&o!="__proto__")return r[o]}var L2=$2(t2),ha=Q_||function(r,o){return Gt.setTimeout(r,o)},Dd=$2(sk);function R2(r,o,c){var f=o+"";return Dd(r,Ck(f,Nk(xk(f),c)))}function $2(r){var o=0,c=0;return function(){var f=ny(),_=re-(f-c);if(c=f,_>0){if(++o>=k)return arguments[0]}else o=0;return r.apply(a,arguments)}}function qs(r,o){var c=-1,f=r.length,_=f-1;for(o=o===a?f:o;++c<o;){var I=bd(c,_),L=r[I];r[I]=r[c],r[c]=L}return r.length=o,r}var P2=$k(function(r){var o=[];return r.charCodeAt(0)===46&&o.push(""),r.replace(B8,function(c,f,_,I){o.push(_?I.replace(U8,"$1"):f||c)}),o});function Qr(r){if(typeof r=="string"||Or(r))return r;var o=r+"";return o=="0"&&1/r==-1/0?"-0":o}function Mi(r){if(r!=null){try{return Es.call(r)}catch{}try{return r+""}catch{}}return""}function Nk(r,o){return Ar(bt,function(c){var f="_."+c[0];o&c[1]&&!bs(r,f)&&r.push(f)}),r.sort()}function D2(r){if(r instanceof Je)return r.clone();var o=new Hr(r.__wrapped__,r.__chain__);return o.__actions__=cr(r.__actions__),o.__index__=r.__index__,o.__values__=r.__values__,o}function Hk(r,o,c){(c?rr(r,o,c):o===a)?o=1:o=zt(je(o),0);var f=r==null?0:r.length;if(!f||o<1)return[];for(var _=0,I=0,L=K(Os(f/o));_<f;)L[I++]=Gr(r,_,_+=o);return L}function Fk(r){for(var o=-1,c=r==null?0:r.length,f=0,_=[];++o<c;){var I=r[o];I&&(_[f++]=I)}return _}function Gk(){var r=arguments.length;if(!r)return[];for(var o=K(r-1),c=arguments[0],f=r;f--;)o[f-1]=arguments[f];return Zn(Ze(c)?cr(c):[c],jt(o,1))}var Wk=Ke(function(r,o){return Ot(r)?aa(r,jt(o,1,Ot,!0)):[]}),Uk=Ke(function(r,o){var c=Wr(o);return Ot(c)&&(c=a),Ot(r)?aa(r,jt(o,1,Ot,!0),Re(c,2)):[]}),Vk=Ke(function(r,o){var c=Wr(o);return Ot(c)&&(c=a),Ot(r)?aa(r,jt(o,1,Ot,!0),a,c):[]});function Zk(r,o,c){var f=r==null?0:r.length;return f?(o=c||o===a?1:je(o),Gr(r,o<0?0:o,f)):[]}function jk(r,o,c){var f=r==null?0:r.length;return f?(o=c||o===a?1:je(o),o=f-o,Gr(r,0,o<0?0:o)):[]}function qk(r,o){return r&&r.length?Hs(r,Re(o,3),!0,!0):[]}function Kk(r,o){return r&&r.length?Hs(r,Re(o,3),!0):[]}function Yk(r,o,c,f){var _=r==null?0:r.length;return _?(c&&typeof c!="number"&&rr(r,o,c)&&(c=0,f=_),Gy(r,o,c,f)):[]}function B2(r,o,c){var f=r==null?0:r.length;if(!f)return-1;var _=c==null?0:je(c);return _<0&&(_=zt(f+_,0)),ws(r,Re(o,3),_)}function z2(r,o,c){var f=r==null?0:r.length;if(!f)return-1;var _=f-1;return c!==a&&(_=je(c),_=c<0?zt(f+_,0):Xt(_,f-1)),ws(r,Re(o,3),_,!0)}function N2(r){return r!=null&&r.length?jt(r,1):[]}function Xk(r){return r!=null&&r.length?jt(r,de):[]}function Jk(r,o){return r!=null&&r.length?(o=o===a?1:je(o),jt(r,o)):[]}function Qk(r){for(var o=-1,c=r==null?0:r.length,f={};++o<c;){var _=r[o];ln(f,_[0],_[1])}return f}function H2(r){return r&&r.length?r[0]:a}function eE(r,o,c){var f=r==null?0:r.length;if(!f)return-1;var _=c==null?0:je(c);return _<0&&(_=zt(f+_,0)),no(r,o,_)}function tE(r){return r!=null&&r.length?Gr(r,0,-1):[]}var rE=Ke(function(r){var o=Et(r,Ed);return o.length&&o[0]===r[0]?fd(o):[]}),nE=Ke(function(r){var o=Wr(r),c=Et(r,Ed);return o===Wr(c)?o=a:c.pop(),c.length&&c[0]===r[0]?fd(c,Re(o,2)):[]}),iE=Ke(function(r){var o=Wr(r),c=Et(r,Ed);return o=typeof o=="function"?o:a,o&&c.pop(),c.length&&c[0]===r[0]?fd(c,a,o):[]});function oE(r,o){return r==null?"":ty.call(r,o)}function Wr(r){var o=r==null?0:r.length;return o?r[o-1]:a}function aE(r,o,c){var f=r==null?0:r.length;if(!f)return-1;var _=f;return c!==a&&(_=je(c),_=_<0?zt(f+_,0):Xt(_,f-1)),o===o?H_(r,o,_):ws(r,_f,_,!0)}function sE(r,o){return r&&r.length?Xf(r,je(o)):a}var lE=Ke(F2);function F2(r,o){return r&&r.length&&o&&o.length?vd(r,o):r}function cE(r,o,c){return r&&r.length&&o&&o.length?vd(r,o,Re(c,2)):r}function dE(r,o,c){return r&&r.length&&o&&o.length?vd(r,o,a,c):r}var uE=Mn(function(r,o){var c=r==null?0:r.length,f=cd(r,o);return e2(r,Et(o,function(_){return xn(_,c)?+_:_}).sort(d2)),f});function hE(r,o){var c=[];if(!(r&&r.length))return c;var f=-1,_=[],I=r.length;for(o=Re(o,3);++f<I;){var L=r[f];o(L,f,r)&&(c.push(L),_.push(f))}return e2(r,_),c}function Bd(r){return r==null?r:oy.call(r)}function fE(r,o,c){var f=r==null?0:r.length;return f?(c&&typeof c!="number"&&rr(r,o,c)?(o=0,c=f):(o=o==null?0:je(o),c=c===a?f:je(c)),Gr(r,o,c)):[]}function pE(r,o){return Ns(r,o)}function mE(r,o,c){return _d(r,o,Re(c,2))}function gE(r,o){var c=r==null?0:r.length;if(c){var f=Ns(r,o);if(f<c&&en(r[f],o))return f}return-1}function vE(r,o){return Ns(r,o,!0)}function bE(r,o,c){return _d(r,o,Re(c,2),!0)}function wE(r,o){if(r!=null&&r.length){var c=Ns(r,o,!0)-1;if(en(r[c],o))return c}return-1}function _E(r){return r&&r.length?r2(r):[]}function yE(r,o){return r&&r.length?r2(r,Re(o,2)):[]}function kE(r){var o=r==null?0:r.length;return o?Gr(r,1,o):[]}function EE(r,o,c){return r&&r.length?(o=c||o===a?1:je(o),Gr(r,0,o<0?0:o)):[]}function SE(r,o,c){var f=r==null?0:r.length;return f?(o=c||o===a?1:je(o),o=f-o,Gr(r,o<0?0:o,f)):[]}function ME(r,o){return r&&r.length?Hs(r,Re(o,3),!1,!0):[]}function xE(r,o){return r&&r.length?Hs(r,Re(o,3)):[]}var AE=Ke(function(r){return Xn(jt(r,1,Ot,!0))}),IE=Ke(function(r){var o=Wr(r);return Ot(o)&&(o=a),Xn(jt(r,1,Ot,!0),Re(o,2))}),CE=Ke(function(r){var o=Wr(r);return o=typeof o=="function"?o:a,Xn(jt(r,1,Ot,!0),a,o)});function OE(r){return r&&r.length?Xn(r):[]}function TE(r,o){return r&&r.length?Xn(r,Re(o,2)):[]}function LE(r,o){return o=typeof o=="function"?o:a,r&&r.length?Xn(r,a,o):[]}function zd(r){if(!(r&&r.length))return[];var o=0;return r=Vn(r,function(c){if(Ot(c))return o=zt(c.length,o),!0}),td(o,function(c){return Et(r,Jc(c))})}function G2(r,o){if(!(r&&r.length))return[];var c=zd(r);return o==null?c:Et(c,function(f){return xr(o,a,f)})}var RE=Ke(function(r,o){return Ot(r)?aa(r,o):[]}),$E=Ke(function(r){return kd(Vn(r,Ot))}),PE=Ke(function(r){var o=Wr(r);return Ot(o)&&(o=a),kd(Vn(r,Ot),Re(o,2))}),DE=Ke(function(r){var o=Wr(r);return o=typeof o=="function"?o:a,kd(Vn(r,Ot),a,o)}),BE=Ke(zd);function zE(r,o){return a2(r||[],o||[],oa)}function NE(r,o){return a2(r||[],o||[],ca)}var HE=Ke(function(r){var o=r.length,c=o>1?r[o-1]:a;return c=typeof c=="function"?(r.pop(),c):a,G2(r,c)});function W2(r){var o=x(r);return o.__chain__=!0,o}function FE(r,o){return o(r),r}function Ks(r,o){return o(r)}var GE=Mn(function(r){var o=r.length,c=o?r[0]:0,f=this.__wrapped__,_=function(I){return cd(I,r)};return o>1||this.__actions__.length||!(f instanceof Je)||!xn(c)?this.thru(_):(f=f.slice(c,+c+(o?1:0)),f.__actions__.push({func:Ks,args:[_],thisArg:a}),new Hr(f,this.__chain__).thru(function(I){return o&&!I.length&&I.push(a),I}))});function WE(){return W2(this)}function UE(){return new Hr(this.value(),this.__chain__)}function VE(){this.__values__===a&&(this.__values__=np(this.value()));var r=this.__index__>=this.__values__.length;return{done:r,value:r?a:this.__values__[this.__index__++]}}function ZE(){return this}function jE(r){for(var o,c=this;c instanceof $s;){var f=D2(c);f.__index__=0,f.__values__=a,o?_.__wrapped__=f:o=f;var _=f;c=c.__wrapped__}return _.__wrapped__=r,o}function qE(){var r=this.__wrapped__;if(r instanceof Je){var o=r;return this.__actions__.length&&(o=new Je(this)),o=o.reverse(),o.__actions__.push({func:Ks,args:[Bd],thisArg:a}),new Hr(o,this.__chain__)}return this.thru(Bd)}function KE(){return o2(this.__wrapped__,this.__actions__)}var YE=Fs(function(r,o,c){lt.call(r,c)?++r[c]:ln(r,c,1)});function XE(r,o,c){var f=Ze(r)?bf:Fy;return c&&rr(r,o,c)&&(o=a),f(r,Re(o,3))}function JE(r,o){return(Ze(r)?Vn:Gf)(r,Re(o,3))}var QE=g2(B2),eS=g2(z2);function tS(r,o){return jt(Ys(r,o),1)}function rS(r,o){return jt(Ys(r,o),de)}function nS(r,o,c){return c=c===a?1:je(c),jt(Ys(r,o),c)}function U2(r,o){return(Ze(r)?Ar:Yn)(r,Re(o,3))}function V2(r,o){return(Ze(r)?E_:Ff)(r,Re(o,3))}var iS=Fs(function(r,o,c){lt.call(r,c)?r[c].push(o):ln(r,c,[o])});function oS(r,o,c,f){r=dr(r)?r:mo(r),c=c&&!f?je(c):0;var _=r.length;return c<0&&(c=zt(_+c,0)),tl(r)?c<=_&&r.indexOf(o,c)>-1:!!_&&no(r,o,c)>-1}var aS=Ke(function(r,o,c){var f=-1,_=typeof o=="function",I=dr(r)?K(r.length):[];return Yn(r,function(L){I[++f]=_?xr(o,L,c):sa(L,o,c)}),I}),sS=Fs(function(r,o,c){ln(r,c,o)});function Ys(r,o){return(Ze(r)?Et:qf)(r,Re(o,3))}function lS(r,o,c,f){return r==null?[]:(Ze(o)||(o=o==null?[]:[o]),c=f?a:c,Ze(c)||(c=c==null?[]:[c]),Jf(r,o,c))}var cS=Fs(function(r,o,c){r[c?0:1].push(o)},function(){return[[],[]]});function dS(r,o,c){var f=Ze(r)?Yc:kf,_=arguments.length<3;return f(r,Re(o,4),c,_,Yn)}function uS(r,o,c){var f=Ze(r)?S_:kf,_=arguments.length<3;return f(r,Re(o,4),c,_,Ff)}function hS(r,o){return(Ze(r)?Vn:Gf)(r,Qs(Re(o,3)))}function fS(r){return(Ze(r)?Bf:ok)(r)}function pS(r,o,c){return(c?rr(r,o,c):o===a)?o=1:o=je(o),(Ze(r)?Dy:ak)(r,o)}function mS(r){return(Ze(r)?By:lk)(r)}function gS(r){if(r==null)return 0;if(dr(r))return tl(r)?oo(r):r.length;var o=Jt(r);return o==Z||o==he?r.size:md(r).length}function vS(r,o,c){var f=Ze(r)?Xc:ck;return c&&rr(r,o,c)&&(o=a),f(r,Re(o,3))}var bS=Ke(function(r,o){if(r==null)return[];var c=o.length;return c>1&&rr(r,o[0],o[1])?o=[]:c>2&&rr(o[0],o[1],o[2])&&(o=[o[0]]),Jf(r,jt(o,1),[])}),Xs=J_||function(){return Gt.Date.now()};function wS(r,o){if(typeof o!="function")throw new Nr(u);return r=je(r),function(){if(--r<1)return o.apply(this,arguments)}}function Z2(r,o,c){return o=c?a:o,o=r&&o==null?r.length:o,Sn(r,F,a,a,a,a,o)}function j2(r,o){var c;if(typeof o!="function")throw new Nr(u);return r=je(r),function(){return--r>0&&(c=o.apply(this,arguments)),r<=1&&(o=a),c}}var Nd=Ke(function(r,o,c){var f=A;if(c.length){var _=jn(c,fo(Nd));f|=V}return Sn(r,f,o,c,_)}),q2=Ke(function(r,o,c){var f=3;if(c.length){var _=jn(c,fo(q2));f|=V}return Sn(o,f,r,c,_)});function K2(r,o,c){o=c?a:o;var f=Sn(r,D,a,a,a,a,a,o);return f.placeholder=K2.placeholder,f}function Y2(r,o,c){o=c?a:o;var f=Sn(r,X,a,a,a,a,a,o);return f.placeholder=Y2.placeholder,f}function X2(r,o,c){var f,_,I,L,P,H,oe=0,te=!1,ue=!1,_e=!0;if(typeof r!="function")throw new Nr(u);o=Ur(o)||0,Mt(c)&&(te=!!c.leading,ue="maxWait"in c,I=ue?zt(Ur(c.maxWait)||0,o):I,_e="trailing"in c?!!c.trailing:_e);function Se(Tt){var tn=f,Cn=_;return f=_=a,oe=Tt,L=r.apply(Cn,tn),L}function Oe(Tt){return oe=Tt,P=ha(ht,o),te?Se(Tt):L}function Fe(Tt){var tn=Tt-H,Cn=Tt-oe,vp=o-tn;return ue?Xt(vp,I-Cn):vp}function Te(Tt){var tn=Tt-H,Cn=Tt-oe;return H===a||tn>=o||tn<0||ue&&Cn>=I}function ht(){var Tt=Xs();if(Te(Tt))return Qe(Tt);P=ha(ht,Fe(Tt))}function Qe(Tt){return P=a,_e&&f?Se(Tt):(f=_=a,L)}function nr(){P!==a&&s2(P),oe=0,f=H=_=P=a}function un(){return P===a?L:Qe(Xs())}function ti(){var Tt=Xs(),tn=Te(Tt);if(f=arguments,_=this,H=Tt,tn){if(P===a)return Oe(H);if(ue)return s2(P),P=ha(ht,o),Se(H)}return P===a&&(P=ha(ht,o)),L}return ti.cancel=nr,ti.flush=un,ti}var _S=Ke(function(r,o){return Hf(r,1,o)}),yS=Ke(function(r,o,c){return Hf(r,Ur(o)||0,c)});function kS(r){return Sn(r,Ee)}function Js(r,o){if(typeof r!="function"||o!=null&&typeof o!="function")throw new Nr(u);var c=function(){var f=arguments,_=o?o.apply(this,f):f[0],I=c.cache;if(I.has(_))return I.get(_);var L=r.apply(this,f);return c.cache=I.set(_,L)||I,L};return c.cache=new(Js.Cache||En),c}Js.Cache=En;function Qs(r){if(typeof r!="function")throw new Nr(u);return function(){var o=arguments;switch(o.length){case 0:return!r.call(this);case 1:return!r.call(this,o[0]);case 2:return!r.call(this,o[0],o[1]);case 3:return!r.call(this,o[0],o[1],o[2])}return!r.apply(this,o)}}function ES(r){return j2(2,r)}var SS=dk(function(r,o){o=o.length==1&&Ze(o[0])?Et(o[0],Ir(Re())):Et(jt(o,1),Ir(Re()));var c=o.length;return Ke(function(f){for(var _=-1,I=Xt(f.length,c);++_<I;)f[_]=o[_].call(this,f[_]);return xr(r,this,f)})}),Hd=Ke(function(r,o){return Sn(r,V,a,o,jn(o,fo(Hd)))}),J2=Ke(function(r,o){return Sn(r,se,a,o,jn(o,fo(J2)))}),MS=Mn(function(r,o){return Sn(r,we,a,a,a,o)});function xS(r,o){if(typeof r!="function")throw new Nr(u);return o=o===a?o:je(o),Ke(r,o)}function AS(r,o){if(typeof r!="function")throw new Nr(u);return o=o==null?0:zt(je(o),0),Ke(function(c){var f=c[o],_=Qn(c,0,o);return f&&Zn(_,f),xr(r,this,_)})}function IS(r,o,c){var f=!0,_=!0;if(typeof r!="function")throw new Nr(u);return Mt(c)&&(f="leading"in c?!!c.leading:f,_="trailing"in c?!!c.trailing:_),X2(r,o,{leading:f,maxWait:o,trailing:_})}function CS(r){return Z2(r,1)}function OS(r,o){return Hd(Sd(o),r)}function TS(){if(!arguments.length)return[];var r=arguments[0];return Ze(r)?r:[r]}function LS(r){return Fr(r,S)}function RS(r,o){return o=typeof o=="function"?o:a,Fr(r,S,o)}function $S(r){return Fr(r,5)}function PS(r,o){return o=typeof o=="function"?o:a,Fr(r,5,o)}function DS(r,o){return o==null||Nf(r,o,Wt(o))}function en(r,o){return r===o||r!==r&&o!==o}var BS=Vs(hd),zS=Vs(function(r,o){return r>=o}),xi=Vf((function(){return arguments})())?Vf:function(r){return xt(r)&&lt.call(r,"callee")&&!Tf.call(r,"callee")},Ze=K.isArray,NS=hf?Ir(hf):jy;function dr(r){return r!=null&&el(r.length)&&!An(r)}function Ot(r){return xt(r)&&dr(r)}function HS(r){return r===!0||r===!1||xt(r)&&tr(r)==kt}var ei=ey||Jd,FS=ff?Ir(ff):qy;function GS(r){return xt(r)&&r.nodeType===1&&!fa(r)}function WS(r){if(r==null)return!0;if(dr(r)&&(Ze(r)||typeof r=="string"||typeof r.splice=="function"||ei(r)||po(r)||xi(r)))return!r.length;var o=Jt(r);if(o==Z||o==he)return!r.size;if(ua(r))return!md(r).length;for(var c in r)if(lt.call(r,c))return!1;return!0}function US(r,o){return la(r,o)}function VS(r,o,c){c=typeof c=="function"?c:a;var f=c?c(r,o):a;return f===a?la(r,o,a,c):!!f}function Fd(r){if(!xt(r))return!1;var o=tr(r);return o==Yt||o==Dr||typeof r.message=="string"&&typeof r.name=="string"&&!fa(r)}function ZS(r){return typeof r=="number"&&Rf(r)}function An(r){if(!Mt(r))return!1;var o=tr(r);return o==b||o==ne||o==tt||o==le}function Q2(r){return typeof r=="number"&&r==je(r)}function el(r){return typeof r=="number"&&r>-1&&r%1==0&&r<=Me}function Mt(r){var o=typeof r;return r!=null&&(o=="object"||o=="function")}function xt(r){return r!=null&&typeof r=="object"}var ep=pf?Ir(pf):Yy;function jS(r,o){return r===o||pd(r,o,Td(o))}function qS(r,o,c){return c=typeof c=="function"?c:a,pd(r,o,Td(o),c)}function KS(r){return tp(r)&&r!=+r}function YS(r){if(Rk(r))throw new He(d);return Zf(r)}function XS(r){return r===null}function JS(r){return r==null}function tp(r){return typeof r=="number"||xt(r)&&tr(r)==O}function fa(r){if(!xt(r)||tr(r)!=z)return!1;var o=As(r);if(o===null)return!0;var c=lt.call(o,"constructor")&&o.constructor;return typeof c=="function"&&c instanceof c&&Es.call(c)==q_}var Gd=mf?Ir(mf):Xy;function QS(r){return Q2(r)&&r>=-Me&&r<=Me}var rp=gf?Ir(gf):Jy;function tl(r){return typeof r=="string"||!Ze(r)&&xt(r)&&tr(r)==ge}function Or(r){return typeof r=="symbol"||xt(r)&&tr(r)==fe}var po=vf?Ir(vf):Qy;function eM(r){return r===a}function tM(r){return xt(r)&&Jt(r)==rt}function rM(r){return xt(r)&&tr(r)==Xe}var nM=Vs(gd),iM=Vs(function(r,o){return r<=o});function np(r){if(!r)return[];if(dr(r))return tl(r)?Xr(r):cr(r);if(ea&&r[ea])return B_(r[ea]());var o=Jt(r);return(o==Z?nd:o==he?_s:mo)(r)}function In(r){return r?(r=Ur(r),r===de||r===-1/0?(r<0?-1:1)*j:r===r?r:0):r===0?r:0}function je(r){var o=In(r),c=o%1;return o===o?c?o-c:o:0}function ip(r){return r?ki(je(r),0,be):0}function Ur(r){if(typeof r=="number")return r;if(Or(r))return U;if(Mt(r)){var o=typeof r.valueOf=="function"?r.valueOf():r;r=Mt(o)?o+"":o}if(typeof r!="string")return r===0?r:+r;r=Ef(r);var c=j8.test(r);return c||K8.test(r)?__(r.slice(2),c?2:8):Z8.test(r)?U:+r}function op(r){return dn(r,ur(r))}function oM(r){return r?ki(je(r),-Me,Me):r===0?r:0}function ct(r){return r==null?"":Cr(r)}var aM=uo(function(r,o){if(ua(o)||dr(o)){dn(o,Wt(o),r);return}for(var c in o)lt.call(o,c)&&oa(r,c,o[c])}),ap=uo(function(r,o){dn(o,ur(o),r)}),sp=uo(function(r,o,c,f){dn(o,ur(o),r,f)}),Wd=uo(function(r,o,c,f){dn(o,Wt(o),r,f)}),sM=Mn(cd);function lM(r,o){var c=co(r);return o==null?c:zf(c,o)}var cM=Ke(function(r,o){r=ut(r);var c=-1,f=o.length,_=f>2?o[2]:a;for(_&&rr(o[0],o[1],_)&&(f=1);++c<f;)for(var I=o[c],L=ur(I),P=-1,H=L.length;++P<H;){var oe=L[P],te=r[oe];(te===a||en(te,ao[oe])&&!lt.call(r,oe))&&(r[oe]=I[oe])}return r}),dM=Ke(function(r){return r.push(a,E2),xr(lp,a,r)});function uM(r,o){return wf(r,Re(o,3),cn)}function hM(r,o){return wf(r,Re(o,3),ud)}function fM(r,o){return r==null?r:dd(r,Re(o,3),ur)}function pM(r,o){return r==null?r:Wf(r,Re(o,3),ur)}function mM(r,o){return r&&cn(r,Re(o,3))}function gM(r,o){return r&&ud(r,Re(o,3))}function vM(r){return r==null?[]:Bs(r,Wt(r))}function bM(r){return r==null?[]:Bs(r,ur(r))}function Ud(r,o,c){var f=r==null?a:Ei(r,o);return f===a?c:f}function wM(r,o){return r!=null&&x2(r,o,Wy)}function Vd(r,o){return r!=null&&x2(r,o,Uy)}var _M=b2(function(r,o,c){o!=null&&typeof o.toString!="function"&&(o=Ss.call(o)),r[o]=c},jd(hr)),yM=b2(function(r,o,c){o!=null&&typeof o.toString!="function"&&(o=Ss.call(o)),lt.call(r,o)?r[o].push(c):r[o]=[c]},Re),kM=Ke(sa);function Wt(r){return dr(r)?Df(r):md(r)}function ur(r){return dr(r)?Df(r,!0):ek(r)}function EM(r,o){var c={};return o=Re(o,3),cn(r,function(f,_,I){ln(c,o(f,_,I),f)}),c}function SM(r,o){var c={};return o=Re(o,3),cn(r,function(f,_,I){ln(c,_,o(f,_,I))}),c}var MM=uo(function(r,o,c){zs(r,o,c)}),lp=uo(function(r,o,c,f){zs(r,o,c,f)}),xM=Mn(function(r,o){var c={};if(r==null)return c;var f=!1;o=Et(o,function(I){return I=Jn(I,r),f||(f=I.length>1),I}),dn(r,Cd(r),c),f&&(c=Fr(c,7,yk));for(var _=o.length;_--;)yd(c,o[_]);return c});function AM(r,o){return cp(r,Qs(Re(o)))}var IM=Mn(function(r,o){return r==null?{}:rk(r,o)});function cp(r,o){if(r==null)return{};var c=Et(Cd(r),function(f){return[f]});return o=Re(o),Qf(r,c,function(f,_){return o(f,_[0])})}function CM(r,o,c){o=Jn(o,r);var f=-1,_=o.length;for(_||(_=1,r=a);++f<_;){var I=r==null?a:r[Qr(o[f])];I===a&&(f=_,I=c),r=An(I)?I.call(r):I}return r}function OM(r,o,c){return r==null?r:ca(r,o,c)}function TM(r,o,c,f){return f=typeof f=="function"?f:a,r==null?r:ca(r,o,c,f)}var dp=y2(Wt),up=y2(ur);function LM(r,o,c){var f=Ze(r),_=f||ei(r)||po(r);if(o=Re(o,4),c==null){var I=r&&r.constructor;_?c=f?new I:[]:Mt(r)?c=An(I)?co(As(r)):{}:c={}}return(_?Ar:cn)(r,function(L,P,H){return o(c,L,P,H)}),c}function RM(r,o){return r==null?!0:yd(r,o)}function $M(r,o,c){return r==null?r:i2(r,o,Sd(c))}function PM(r,o,c,f){return f=typeof f=="function"?f:a,r==null?r:i2(r,o,Sd(c),f)}function mo(r){return r==null?[]:rd(r,Wt(r))}function DM(r){return r==null?[]:rd(r,ur(r))}function BM(r,o,c){return c===a&&(c=o,o=a),c!==a&&(c=Ur(c),c=c===c?c:0),o!==a&&(o=Ur(o),o=o===o?o:0),ki(Ur(r),o,c)}function zM(r,o,c){return o=In(o),c===a?(c=o,o=0):c=In(c),r=Ur(r),Vy(r,o,c)}function NM(r,o,c){if(c&&typeof c!="boolean"&&rr(r,o,c)&&(o=c=a),c===a&&(typeof o=="boolean"?(c=o,o=a):typeof r=="boolean"&&(c=r,r=a)),r===a&&o===a?(r=0,o=1):(r=In(r),o===a?(o=r,r=0):o=In(o)),r>o){var f=r;r=o,o=f}if(c||r%1||o%1){var _=$f();return Xt(r+_*(o-r+w_("1e-"+((_+"").length-1))),o)}return bd(r,o)}var HM=ho(function(r,o,c){return o=o.toLowerCase(),r+(c?hp(o):o)});function hp(r){return Zd(ct(r).toLowerCase())}function fp(r){return r=ct(r),r&&r.replace(X8,L_).replace(c_,"")}function FM(r,o,c){r=ct(r),o=Cr(o);var f=r.length;c=c===a?f:ki(je(c),0,f);var _=c;return c-=o.length,c>=0&&r.slice(c,_)==o}function WM(r){return r=ct(r),r&&L8.test(r)?r.replace(F1,R_):r}function UM(r){return r=ct(r),r&&z8.test(r)?r.replace(Hc,"\\$&"):r}var VM=ho(function(r,o,c){return r+(c?"-":"")+o.toLowerCase()}),ZM=ho(function(r,o,c){return r+(c?" ":"")+o.toLowerCase()}),jM=m2("toLowerCase");function qM(r,o,c){r=ct(r),o=je(o);var f=o?oo(r):0;if(!o||f>=o)return r;var _=(o-f)/2;return Us(Ts(_),c)+r+Us(Os(_),c)}function KM(r,o,c){r=ct(r),o=je(o);var f=o?oo(r):0;return o&&f<o?r+Us(o-f,c):r}function YM(r,o,c){r=ct(r),o=je(o);var f=o?oo(r):0;return o&&f<o?Us(o-f,c)+r:r}function XM(r,o,c){return c||o==null?o=0:o&&(o=+o),iy(ct(r).replace(Fc,""),o||0)}function JM(r,o,c){return(c?rr(r,o,c):o===a)?o=1:o=je(o),wd(ct(r),o)}function QM(){var r=arguments,o=ct(r[0]);return r.length<3?o:o.replace(r[1],r[2])}var ex=ho(function(r,o,c){return r+(c?"_":"")+o.toLowerCase()});function tx(r,o,c){return c&&typeof c!="number"&&rr(r,o,c)&&(o=c=a),c=c===a?be:c>>>0,c?(r=ct(r),r&&(typeof o=="string"||o!=null&&!Gd(o))&&(o=Cr(o),!o&&io(r))?Qn(Xr(r),0,c):r.split(o,c)):[]}var rx=ho(function(r,o,c){return r+(c?" ":"")+Zd(o)});function nx(r,o,c){return r=ct(r),c=c==null?0:ki(je(c),0,r.length),o=Cr(o),r.slice(c,c+o.length)==o}function ix(r,o,c){var f=x.templateSettings;c&&rr(r,o,c)&&(o=a),r=ct(r),o=Wd({},o,f,k2);var _=Wd({},o.imports,f.imports,k2),I=Wt(_),L=rd(_,I);Ar(I,function(Te){if(W1.test(Te))throw new He(p)});var P,H,oe=0,te=o.interpolate||ms,ue="__p += '",_e=id((o.escape||ms).source+"|"+te.source+"|"+(te===G1?V8:ms).source+"|"+(o.evaluate||ms).source+"|$","g"),Se="//# sourceURL="+(lt.call(o,"sourceURL")?(o.sourceURL+"").replace(/\s/g," "):"lodash.templateSources["+ ++p_+"]")+`
`;r.replace(_e,function(Te,ht,Qe,nr,un,ti){return Qe||(Qe=nr),ue+=r.slice(oe,ti).replace(J8,$_),ht&&(P=!0,ue+=`' +
__e(`+ht+`) +
'`),un&&(H=!0,ue+=`';
`+un+`;
__p += '`),Qe&&(ue+=`' +
((__t = (`+Qe+`)) == null ? '' : __t) +
'`),oe=ti+Te.length,Te}),ue+=`';
`;var Oe=lt.call(o,"variable")&&o.variable;if(!Oe)ue=`with (obj) {
`+ue+`
}
`;else if(W1.test(Oe))throw new He(h);ue=(H?ue.replace(Nc,""):ue).replace(ps,"$1").replace(gi,"$1;"),ue="function("+(Oe||"obj")+`) {
`+(Oe?"":`obj || (obj = {});
`)+"var __t, __p = ''"+(P?", __e = _.escape":"")+(H?`, __j = Array.prototype.join;
function print() { __p += __j.call(arguments, '') }
`:`;
`)+ue+`return __p
}`;var Fe=mp(function(){return at(I,Se+"return "+ue).apply(a,L)});if(Fe.source=ue,Fd(Fe))throw Fe;return Fe}function ox(r){return ct(r).toLowerCase()}function ax(r){return ct(r).toUpperCase()}function sx(r,o,c){if(r=ct(r),r&&(c||o===a))return Ef(r);if(!r||!(o=Cr(o)))return r;var f=Xr(r),_=Xr(o);return Qn(f,Sf(f,_),Mf(f,_)+1).join("")}function lx(r,o,c){if(r=ct(r),r&&(c||o===a))return r.slice(0,Af(r)+1);if(!r||!(o=Cr(o)))return r;var f=Xr(r);return Qn(f,0,Mf(f,Xr(o))+1).join("")}function cx(r,o,c){if(r=ct(r),r&&(c||o===a))return r.replace(Fc,"");if(!r||!(o=Cr(o)))return r;var f=Xr(r);return Qn(f,Sf(f,Xr(o))).join("")}function dx(r,o){var c=$,f=Q;if(Mt(o)){var _="separator"in o?o.separator:_;c="length"in o?je(o.length):c,f="omission"in o?Cr(o.omission):f}r=ct(r);var I=r.length;if(io(r)){var L=Xr(r);I=L.length}if(c>=I)return r;var P=c-oo(f);if(P<1)return f;var H=L?Qn(L,0,P).join(""):r.slice(0,P);if(_===a)return H+f;if(L&&(P+=H.length-P),Gd(_)){if(r.slice(P).search(_)){var oe,te=H;for(_.global||(_=id(_.source,ct(U1.exec(_))+"g")),_.lastIndex=0;oe=_.exec(te);)var ue=oe.index;H=H.slice(0,ue===a?P:ue)}}else if(r.indexOf(Cr(_),P)!=P){var _e=H.lastIndexOf(_);_e>-1&&(H=H.slice(0,_e))}return H+f}function ux(r){return r=ct(r),r&&T8.test(r)?r.replace(vi,F_):r}var hx=ho(function(r,o,c){return r+(c?" ":"")+o.toUpperCase()}),Zd=m2("toUpperCase");function pp(r,o,c){return r=ct(r),o=c?a:o,o===a?D_(r)?U_(r):A_(r):r.match(o)||[]}var mp=Ke(function(r,o){try{return xr(r,a,o)}catch(c){return Fd(c)?c:new He(c)}}),fx=Mn(function(r,o){return Ar(o,function(c){c=Qr(c),ln(r,c,Nd(r[c],r))}),r});function px(r){var o=r==null?0:r.length,c=Re();return r=o?Et(r,function(f){if(typeof f[1]!="function")throw new Nr(u);return[c(f[0]),f[1]]}):[],Ke(function(f){for(var _=-1;++_<o;){var I=r[_];if(xr(I[0],this,f))return xr(I[1],this,f)}})}function mx(r){return Hy(Fr(r,g))}function jd(r){return function(){return r}}function gx(r,o){return r==null||r!==r?o:r}var vx=v2(),bx=v2(!0);function hr(r){return r}function qd(r){return jf(typeof r=="function"?r:Fr(r,g))}function wx(r){return Kf(Fr(r,g))}function _x(r,o){return Yf(r,Fr(o,g))}var yx=Ke(function(r,o){return function(c){return sa(c,r,o)}}),kx=Ke(function(r,o){return function(c){return sa(r,c,o)}});function Kd(r,o,c){var f=Wt(o),_=Bs(o,f);c==null&&!(Mt(o)&&(_.length||!f.length))&&(c=o,o=r,r=this,_=Bs(o,Wt(o)));var I=!(Mt(c)&&"chain"in c)||!!c.chain,L=An(r);return Ar(_,function(P){var H=o[P];r[P]=H,L&&(r.prototype[P]=function(){var oe=this.__chain__;if(I||oe){var te=r(this.__wrapped__);return(te.__actions__=cr(this.__actions__)).push({func:H,args:arguments,thisArg:r}),te.__chain__=oe,te}return H.apply(r,Zn([this.value()],arguments))})}),r}function Ex(){return Gt._===this&&(Gt._=K_),this}function Yd(){}function Sx(r){return r=je(r),Ke(function(o){return Xf(o,r)})}var Mx=xd(Et),xx=xd(bf),Ax=xd(Xc);function gp(r){return Rd(r)?Jc(Qr(r)):nk(r)}function Ix(r){return function(o){return r==null?a:Ei(r,o)}}var Cx=w2(),Ox=w2(!0);function Xd(){return[]}function Jd(){return!1}function Tx(){return{}}function Lx(){return""}function Rx(){return!0}function $x(r,o){if(r=je(r),r<1||r>Me)return[];var c=be,f=Xt(r,be);o=Re(o),r-=be;for(var _=td(f,o);++c<r;)o(c);return _}function Px(r){return Ze(r)?Et(r,Qr):Or(r)?[r]:cr(P2(ct(r)))}function Dx(r){var o=++j_;return ct(r)+o}var Bx=Ws(function(r,o){return r+o},0),zx=Ad("ceil"),Nx=Ws(function(r,o){return r/o},1),Hx=Ad("floor");function Fx(r){return r&&r.length?Ds(r,hr,hd):a}function Gx(r,o){return r&&r.length?Ds(r,Re(o,2),hd):a}function Wx(r){return yf(r,hr)}function Ux(r,o){return yf(r,Re(o,2))}function Vx(r){return r&&r.length?Ds(r,hr,gd):a}function Zx(r,o){return r&&r.length?Ds(r,Re(o,2),gd):a}var jx=Ws(function(r,o){return r*o},1),qx=Ad("round"),Kx=Ws(function(r,o){return r-o},0);function Yx(r){return r&&r.length?ed(r,hr):0}function Xx(r,o){return r&&r.length?ed(r,Re(o,2)):0}return x.after=wS,x.ary=Z2,x.assign=aM,x.assignIn=ap,x.assignInWith=sp,x.assignWith=Wd,x.at=sM,x.before=j2,x.bind=Nd,x.bindAll=fx,x.bindKey=q2,x.castArray=TS,x.chain=W2,x.chunk=Hk,x.compact=Fk,x.concat=Gk,x.cond=px,x.conforms=mx,x.constant=jd,x.countBy=YE,x.create=lM,x.curry=K2,x.curryRight=Y2,x.debounce=X2,x.defaults=cM,x.defaultsDeep=dM,x.defer=_S,x.delay=yS,x.difference=Wk,x.differenceBy=Uk,x.differenceWith=Vk,x.drop=Zk,x.dropRight=jk,x.dropRightWhile=qk,x.dropWhile=Kk,x.fill=Yk,x.filter=JE,x.flatMap=tS,x.flatMapDeep=rS,x.flatMapDepth=nS,x.flatten=N2,x.flattenDeep=Xk,x.flattenDepth=Jk,x.flip=kS,x.flow=vx,x.flowRight=bx,x.fromPairs=Qk,x.functions=vM,x.functionsIn=bM,x.groupBy=iS,x.initial=tE,x.intersection=rE,x.intersectionBy=nE,x.intersectionWith=iE,x.invert=_M,x.invertBy=yM,x.invokeMap=aS,x.iteratee=qd,x.keyBy=sS,x.keys=Wt,x.keysIn=ur,x.map=Ys,x.mapKeys=EM,x.mapValues=SM,x.matches=wx,x.matchesProperty=_x,x.memoize=Js,x.merge=MM,x.mergeWith=lp,x.method=yx,x.methodOf=kx,x.mixin=Kd,x.negate=Qs,x.nthArg=Sx,x.omit=xM,x.omitBy=AM,x.once=ES,x.orderBy=lS,x.over=Mx,x.overArgs=SS,x.overEvery=xx,x.overSome=Ax,x.partial=Hd,x.partialRight=J2,x.partition=cS,x.pick=IM,x.pickBy=cp,x.property=gp,x.propertyOf=Ix,x.pull=lE,x.pullAll=F2,x.pullAllBy=cE,x.pullAllWith=dE,x.pullAt=uE,x.range=Cx,x.rangeRight=Ox,x.rearg=MS,x.reject=hS,x.remove=hE,x.rest=xS,x.reverse=Bd,x.sampleSize=pS,x.set=OM,x.setWith=TM,x.shuffle=mS,x.slice=fE,x.sortBy=bS,x.sortedUniq=_E,x.sortedUniqBy=yE,x.split=tx,x.spread=AS,x.tail=kE,x.take=EE,x.takeRight=SE,x.takeRightWhile=ME,x.takeWhile=xE,x.tap=FE,x.throttle=IS,x.thru=Ks,x.toArray=np,x.toPairs=dp,x.toPairsIn=up,x.toPath=Px,x.toPlainObject=op,x.transform=LM,x.unary=CS,x.union=AE,x.unionBy=IE,x.unionWith=CE,x.uniq=OE,x.uniqBy=TE,x.uniqWith=LE,x.unset=RM,x.unzip=zd,x.unzipWith=G2,x.update=$M,x.updateWith=PM,x.values=mo,x.valuesIn=DM,x.without=RE,x.words=pp,x.wrap=OS,x.xor=$E,x.xorBy=PE,x.xorWith=DE,x.zip=BE,x.zipObject=zE,x.zipObjectDeep=NE,x.zipWith=HE,x.entries=dp,x.entriesIn=up,x.extend=ap,x.extendWith=sp,Kd(x,x),x.add=Bx,x.attempt=mp,x.camelCase=HM,x.capitalize=hp,x.ceil=zx,x.clamp=BM,x.clone=LS,x.cloneDeep=$S,x.cloneDeepWith=PS,x.cloneWith=RS,x.conformsTo=DS,x.deburr=fp,x.defaultTo=gx,x.divide=Nx,x.endsWith=FM,x.eq=en,x.escape=WM,x.escapeRegExp=UM,x.every=XE,x.find=QE,x.findIndex=B2,x.findKey=uM,x.findLast=eS,x.findLastIndex=z2,x.findLastKey=hM,x.floor=Hx,x.forEach=U2,x.forEachRight=V2,x.forIn=fM,x.forInRight=pM,x.forOwn=mM,x.forOwnRight=gM,x.get=Ud,x.gt=BS,x.gte=zS,x.has=wM,x.hasIn=Vd,x.head=H2,x.identity=hr,x.includes=oS,x.indexOf=eE,x.inRange=zM,x.invoke=kM,x.isArguments=xi,x.isArray=Ze,x.isArrayBuffer=NS,x.isArrayLike=dr,x.isArrayLikeObject=Ot,x.isBoolean=HS,x.isBuffer=ei,x.isDate=FS,x.isElement=GS,x.isEmpty=WS,x.isEqual=US,x.isEqualWith=VS,x.isError=Fd,x.isFinite=ZS,x.isFunction=An,x.isInteger=Q2,x.isLength=el,x.isMap=ep,x.isMatch=jS,x.isMatchWith=qS,x.isNaN=KS,x.isNative=YS,x.isNil=JS,x.isNull=XS,x.isNumber=tp,x.isObject=Mt,x.isObjectLike=xt,x.isPlainObject=fa,x.isRegExp=Gd,x.isSafeInteger=QS,x.isSet=rp,x.isString=tl,x.isSymbol=Or,x.isTypedArray=po,x.isUndefined=eM,x.isWeakMap=tM,x.isWeakSet=rM,x.join=oE,x.kebabCase=VM,x.last=Wr,x.lastIndexOf=aE,x.lowerCase=ZM,x.lowerFirst=jM,x.lt=nM,x.lte=iM,x.max=Fx,x.maxBy=Gx,x.mean=Wx,x.meanBy=Ux,x.min=Vx,x.minBy=Zx,x.stubArray=Xd,x.stubFalse=Jd,x.stubObject=Tx,x.stubString=Lx,x.stubTrue=Rx,x.multiply=jx,x.nth=sE,x.noConflict=Ex,x.noop=Yd,x.now=Xs,x.pad=qM,x.padEnd=KM,x.padStart=YM,x.parseInt=XM,x.random=NM,x.reduce=dS,x.reduceRight=uS,x.repeat=JM,x.replace=QM,x.result=CM,x.round=qx,x.runInContext=N,x.sample=fS,x.size=gS,x.snakeCase=ex,x.some=vS,x.sortedIndex=pE,x.sortedIndexBy=mE,x.sortedIndexOf=gE,x.sortedLastIndex=vE,x.sortedLastIndexBy=bE,x.sortedLastIndexOf=wE,x.startCase=rx,x.startsWith=nx,x.subtract=Kx,x.sum=Yx,x.sumBy=Xx,x.template=ix,x.times=$x,x.toFinite=In,x.toInteger=je,x.toLength=ip,x.toLower=ox,x.toNumber=Ur,x.toSafeInteger=oM,x.toString=ct,x.toUpper=ax,x.trim=sx,x.trimEnd=lx,x.trimStart=cx,x.truncate=dx,x.unescape=ux,x.uniqueId=Dx,x.upperCase=hx,x.upperFirst=Zd,x.each=U2,x.eachRight=V2,x.first=H2,Kd(x,(function(){var r={};return cn(x,function(o,c){lt.call(x.prototype,c)||(r[c]=o)}),r})(),{chain:!1}),x.VERSION=s,Ar(["bind","bindKey","curry","curryRight","partial","partialRight"],function(r){x[r].placeholder=x}),Ar(["drop","take"],function(r,o){Je.prototype[r]=function(c){c=c===a?1:zt(je(c),0);var f=this.__filtered__&&!o?new Je(this):this.clone();return f.__filtered__?f.__takeCount__=Xt(c,f.__takeCount__):f.__views__.push({size:Xt(c,be),type:r+(f.__dir__<0?"Right":"")}),f},Je.prototype[r+"Right"]=function(c){return this.reverse()[r](c).reverse()}}),Ar(["filter","map","takeWhile"],function(r,o){var c=o+1,f=c==Pe||c==De;Je.prototype[r]=function(_){var I=this.clone();return I.__iteratees__.push({iteratee:Re(_,3),type:c}),I.__filtered__=I.__filtered__||f,I}}),Ar(["head","last"],function(r,o){var c="take"+(o?"Right":"");Je.prototype[r]=function(){return this[c](1).value()[0]}}),Ar(["initial","tail"],function(r,o){var c="drop"+(o?"":"Right");Je.prototype[r]=function(){return this.__filtered__?new Je(this):this[c](1)}}),Je.prototype.compact=function(){return this.filter(hr)},Je.prototype.find=function(r){return this.filter(r).head()},Je.prototype.findLast=function(r){return this.reverse().find(r)},Je.prototype.invokeMap=Ke(function(r,o){return typeof r=="function"?new Je(this):this.map(function(c){return sa(c,r,o)})}),Je.prototype.reject=function(r){return this.filter(Qs(Re(r)))},Je.prototype.slice=function(r,o){r=je(r);var c=this;return c.__filtered__&&(r>0||o<0)?new Je(c):(r<0?c=c.takeRight(-r):r&&(c=c.drop(r)),o!==a&&(o=je(o),c=o<0?c.dropRight(-o):c.take(o-r)),c)},Je.prototype.takeRightWhile=function(r){return this.reverse().takeWhile(r).reverse()},Je.prototype.toArray=function(){return this.take(be)},cn(Je.prototype,function(r,o){var c=/^(?:filter|find|map|reject)|While$/.test(o),f=/^(?:head|last)$/.test(o),_=x[f?"take"+(o=="last"?"Right":""):o],I=f||/^find/.test(o);_&&(x.prototype[o]=function(){var L=this.__wrapped__,P=f?[1]:arguments,H=L instanceof Je,oe=P[0],te=H||Ze(L),ue=function(ht){var Qe=_.apply(x,Zn([ht],P));return f&&_e?Qe[0]:Qe};te&&c&&typeof oe=="function"&&oe.length!=1&&(H=te=!1);var _e=this.__chain__,Se=!!this.__actions__.length,Oe=I&&!_e,Fe=H&&!Se;if(!I&&te){L=Fe?L:new Je(this);var Te=r.apply(L,P);return Te.__actions__.push({func:Ks,args:[ue],thisArg:a}),new Hr(Te,_e)}return Oe&&Fe?r.apply(this,P):(Te=this.thru(ue),Oe?f?Te.value()[0]:Te.value():Te)})}),Ar(["pop","push","shift","sort","splice","unshift"],function(r){var o=ys[r],c=/^(?:push|sort|unshift)$/.test(r)?"tap":"thru",f=/^(?:pop|shift)$/.test(r);x.prototype[r]=function(){var _=arguments;if(f&&!this.__chain__){var I=this.value();return o.apply(Ze(I)?I:[],_)}return this[c](function(L){return o.apply(Ze(L)?L:[],_)})}}),cn(Je.prototype,function(r,o){var c=x[o];if(c){var f=c.name+"";lt.call(lo,f)||(lo[f]=[]),lo[f].push({name:o,func:c})}}),lo[Gs(a,T).name]=[{name:"wrapper",func:a}],Je.prototype.clone=uy,Je.prototype.reverse=hy,Je.prototype.value=fy,x.prototype.at=GE,x.prototype.chain=WE,x.prototype.commit=UE,x.prototype.next=VE,x.prototype.plant=jE,x.prototype.reverse=qE,x.prototype.toJSON=x.prototype.valueOf=x.prototype.value=KE,x.prototype.first=x.prototype.head,ea&&(x.prototype[ea]=ZE),x})();typeof i=="function"&&typeof i.amd=="object"&&i.amd?(Gt._=qn,i(function(){return qn})):bi?((bi.exports=qn)._=qn,jc._=qn):Gt._=qn}).call(n)})),Ce=rl(Ap(),1);function nl(t){return Ce.default.isEmpty(t)||Ce.default.isNil(t)}function Tr(t){return nl(t)||t===!1||t===0}function e0(t){return"listImages"in t&&!Tr(t.listImages)}function t0(t){return"listPages"in t&&!Tr(t.listPages)}function Ip(t){return"bruteForce"in t&&!Tr(t.bruteForce)}var Ne=(function(t){return t.ENGLISH="English",t.SPANISH="Spanish",t.PORTUGUESE="Portuguese",t.CHINESE="Chinese",t.RAW="Raw",t})({}),Ge=(function(t){return t.MANGA="manga",t.COMIC="comic",t.HENTAI="hentai",t})({});function Cp(t,e){return e in t}var Op={name:["3Hentai","HentaiVox"],url:/https?:\/\/(www|es|fr|it|pt|ru)?\.?(3hentai|hentaivox).(net|com)\/(d|view)\/.+\/.+/,homepage:["https://3hentai.net/","https://hentaivox.com/"],language:[Ne.ENGLISH],category:Ge.HENTAI,waitVar:"readerPages",run(){return{title:unsafeWindow.readerPages.title.replace(/- Page.+/,"").trim(),series:unsafeWindow.readerPages.baseUri.replace("%s",""),pages:unsafeWindow.readerPages.lastPage,prev:"#",next:"#",listImages:Ce.default.keys(unsafeWindow.readerPages.pages).map(t=>unsafeWindow.readerPages.baseUriImg.replace("%s",unsafeWindow.readerPages.pages[t].f))}}},Tp={AmazonBot:"amazonbot","Amazon Silk":"amazon_silk","Android Browser":"android",BaiduSpider:"baiduspider",Bada:"bada","Bertina Browser":"bertina",BingCrawler:"bingcrawler",Brave:"brave",BlackBerry:"blackberry","ChatGPT-User":"chatgpt_user",Chrome:"chrome",ClaudeBot:"claudebot",Chromium:"chromium",Diffbot:"diffbot",DuckDuckBot:"duckduckbot",DuckDuckGo:"duckduckgo",Electron:"electron",Epiphany:"epiphany",FacebookExternalHit:"facebookexternalhit",Firefox:"firefox",Freebox:"freebox",Focus:"focus",Generic:"generic","Google Search":"google_search",Googlebot:"googlebot",GPTBot:"gptbot","HeyTap Browser":"heytap","Internet Explorer":"ie",InternetArchiveCrawler:"internetarchivecrawler","K-Meleon":"k_meleon",Ladybird:"ladybird",LibreWolf:"librewolf",Linespider:"linespider",Maxthon:"maxthon","Meta-ExternalAds":"meta_externalads","Meta-ExternalAgent":"meta_externalagent","Meta-ExternalFetcher":"meta_externalfetcher","Meta-WebIndexer":"meta_webindexer","Microsoft Edge":"edge","MZ Browser":"mz","NAVER Whale Browser":"naver","OAI-SearchBot":"oai_searchbot",Omgilibot:"omgilibot",Opera:"opera","Opera Coast":"opera_coast","Pale Moon":"pale_moon",PerplexityBot:"perplexitybot","Perplexity-User":"perplexity_user",PhantomJS:"phantomjs",PingdomBot:"pingdombot",Puffin:"puffin",QQ:"qq",QQLite:"qqlite",QupZilla:"qupzilla",Roku:"roku",Safari:"safari",Sailfish:"sailfish","Samsung Internet for Android":"samsung_internet",SlackBot:"slackbot",SeaMonkey:"seamonkey",Sleipnir:"sleipnir","Sogou Browser":"sogou",Swing:"swing",Tizen:"tizen","UC Browser":"uc","Vivo Browser":"vivo",Vivaldi:"vivaldi","WebOS Browser":"webos",WeChat:"wechat",YahooSlurp:"yahooslurp","Yandex Browser":"yandex",YandexBot:"yandexbot",YouBot:"youbot"},r0={amazonbot:"AmazonBot",amazon_silk:"Amazon Silk",android:"Android Browser",baiduspider:"BaiduSpider",bada:"Bada",bertina:"Bertina Browser",bingcrawler:"BingCrawler",blackberry:"BlackBerry",brave:"Brave",chatgpt_user:"ChatGPT-User",chrome:"Chrome",claudebot:"ClaudeBot",chromium:"Chromium",diffbot:"Diffbot",duckduckbot:"DuckDuckBot",duckduckgo:"DuckDuckGo",edge:"Microsoft Edge",electron:"Electron",epiphany:"Epiphany",facebookexternalhit:"FacebookExternalHit",firefox:"Firefox",freebox:"Freebox",focus:"Focus",generic:"Generic",google_search:"Google Search",googlebot:"Googlebot",gptbot:"GPTBot",heytap:"HeyTap Browser",ie:"Internet Explorer",internetarchivecrawler:"InternetArchiveCrawler",k_meleon:"K-Meleon",ladybird:"Ladybird",librewolf:"LibreWolf",linespider:"Linespider",maxthon:"Maxthon",meta_externalads:"Meta-ExternalAds",meta_externalagent:"Meta-ExternalAgent",meta_externalfetcher:"Meta-ExternalFetcher",meta_webindexer:"Meta-WebIndexer",mz:"MZ Browser",naver:"NAVER Whale Browser",oai_searchbot:"OAI-SearchBot",omgilibot:"Omgilibot",opera:"Opera",opera_coast:"Opera Coast",pale_moon:"Pale Moon",perplexitybot:"PerplexityBot",perplexity_user:"Perplexity-User",phantomjs:"PhantomJS",pingdombot:"PingdomBot",puffin:"Puffin",qq:"QQ Browser",qqlite:"QQ Browser Lite",qupzilla:"QupZilla",roku:"Roku",safari:"Safari",sailfish:"Sailfish",samsung_internet:"Samsung Internet for Android",seamonkey:"SeaMonkey",slackbot:"SlackBot",sleipnir:"Sleipnir",sogou:"Sogou Browser",swing:"Swing",tizen:"Tizen",uc:"UC Browser",vivo:"Vivo Browser",vivaldi:"Vivaldi",webos:"WebOS Browser",wechat:"WeChat",yahooslurp:"YahooSlurp",yandex:"Yandex Browser",yandexbot:"YandexBot",youbot:"YouBot"},$e={bot:"bot",desktop:"desktop",mobile:"mobile",tablet:"tablet",tv:"tv"},qt={Android:"Android",Bada:"Bada",BlackBerry:"BlackBerry",ChromeOS:"Chrome OS",HarmonyOS:"HarmonyOS",iOS:"iOS",Linux:"Linux",MacOS:"macOS",PlayStation4:"PlayStation 4",Roku:"Roku",Tizen:"Tizen",WebOS:"WebOS",Windows:"Windows",WindowsPhone:"Windows Phone"},rn={Blink:"Blink",EdgeHTML:"EdgeHTML",Gecko:"Gecko",LibWeb:"LibWeb",Presto:"Presto",Trident:"Trident",WebKit:"WebKit"},G=(function(){function t(){}return t.getFirstMatch=function(n,i){var a=i.match(n);return a&&a.length>0&&a[1]||""},t.getSecondMatch=function(n,i){var a=i.match(n);return a&&a.length>1&&a[2]||""},t.matchAndReturnConst=function(n,i,a){if(n.test(i))return a},t.isFirefoxOnIpad=function(n){var i=n.indexOf("Macintosh");if(i===-1)return!1;var a=n.indexOf(" FxiOS",i+9);return a!==-1&&n.indexOf("/",a+6)!==-1},t.getWindowsVersionName=function(n){switch(n){case"NT":return"NT";case"XP":return"XP";case"NT 5.0":return"2000";case"NT 5.1":return"XP";case"NT 5.2":return"2003";case"NT 6.0":return"Vista";case"NT 6.1":return"7";case"NT 6.2":return"8";case"NT 6.3":return"8.1";case"NT 10.0":return"10";default:return}},t.getMacOSVersionName=function(n){var i=n.split(".").splice(0,2).map(function(l){return parseInt(l,10)||0});i.push(0);var a=i[0],s=i[1];if(a===10)switch(s){case 5:return"Leopard";case 6:return"Snow Leopard";case 7:return"Lion";case 8:return"Mountain Lion";case 9:return"Mavericks";case 10:return"Yosemite";case 11:return"El Capitan";case 12:return"Sierra";case 13:return"High Sierra";case 14:return"Mojave";case 15:return"Catalina";default:return}switch(a){case 11:return"Big Sur";case 12:return"Monterey";case 13:return"Ventura";case 14:return"Sonoma";case 15:return"Sequoia";default:return}},t.getAndroidVersionName=function(n){var i=n.split(".").splice(0,2).map(function(a){return parseInt(a,10)||0});if(i.push(0),!(i[0]===1&&i[1]<5)){if(i[0]===1&&i[1]<6)return"Cupcake";if(i[0]===1&&i[1]>=6)return"Donut";if(i[0]===2&&i[1]<2)return"Eclair";if(i[0]===2&&i[1]===2)return"Froyo";if(i[0]===2&&i[1]>2)return"Gingerbread";if(i[0]===3)return"Honeycomb";if(i[0]===4&&i[1]<1)return"Ice Cream Sandwich";if(i[0]===4&&i[1]<4)return"Jelly Bean";if(i[0]===4&&i[1]>=4)return"KitKat";if(i[0]===5)return"Lollipop";if(i[0]===6)return"Marshmallow";if(i[0]===7)return"Nougat";if(i[0]===8)return"Oreo";if(i[0]===9)return"Pie"}},t.getVersionPrecision=function(n){return n.split(".").length},t.compareVersions=function(n,i,a){a===void 0&&(a=!1);var s=t.getVersionPrecision(n),l=t.getVersionPrecision(i),d=Math.max(s,l),u=0,h=t.map([n,i],function(p){var m=d-t.getVersionPrecision(p),v=p+new Array(m+1).join(".0");return t.map(v.split("."),function(y){return new Array(20-y.length).join("0")+y}).reverse()});for(a&&(u=d-Math.min(s,l)),d-=1;d>=u;){if(h[0][d]>h[1][d])return 1;if(h[0][d]===h[1][d]){if(d===u)return 0;d-=1}else if(h[0][d]<h[1][d])return-1}},t.map=function(n,i){var a=[],s;if(Array.prototype.map)return Array.prototype.map.call(n,i);for(s=0;s<n.length;s+=1)a.push(i(n[s]));return a},t.find=function(n,i){var a,s;if(Array.prototype.find)return Array.prototype.find.call(n,i);for(a=0,s=n.length;a<s;a+=1){var l=n[a];if(i(l,a))return l}},t.assign=function(n){for(var i=n,a,s,l=arguments.length,d=new Array(l>1?l-1:0),u=1;u<l;u++)d[u-1]=arguments[u];if(Object.assign)return Object.assign.apply(Object,[n].concat(d));var h=function(){var m=d[a];typeof m=="object"&&m!==null&&Object.keys(m).forEach(function(v){i[v]=m[v]})};for(a=0,s=d.length;a<s;a+=1)h();return n},t.getBrowserAlias=function(n){return Tp[n]},t.getBrowserTypeByAlias=function(n){return r0[n]||""},t})(),Le=/version\/(\d+(\.?_?\d+)+)/i,Lp=[{test:[/gptbot/i],describe:function(e){var n={name:"GPTBot"},i=G.getFirstMatch(/gptbot\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/chatgpt-user/i],describe:function(e){var n={name:"ChatGPT-User"},i=G.getFirstMatch(/chatgpt-user\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/oai-searchbot/i],describe:function(e){var n={name:"OAI-SearchBot"},i=G.getFirstMatch(/oai-searchbot\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/claudebot/i,/claude-web/i,/claude-user/i,/claude-searchbot/i],describe:function(e){var n={name:"ClaudeBot"},i=G.getFirstMatch(/(?:claudebot|claude-web|claude-user|claude-searchbot)\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/omgilibot/i,/webzio-extended/i],describe:function(e){var n={name:"Omgilibot"},i=G.getFirstMatch(/(?:omgilibot|webzio-extended)\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/diffbot/i],describe:function(e){var n={name:"Diffbot"},i=G.getFirstMatch(/diffbot\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/perplexitybot/i],describe:function(e){var n={name:"PerplexityBot"},i=G.getFirstMatch(/perplexitybot\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/perplexity-user/i],describe:function(e){var n={name:"Perplexity-User"},i=G.getFirstMatch(/perplexity-user\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/youbot/i],describe:function(e){var n={name:"YouBot"},i=G.getFirstMatch(/youbot\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/meta-webindexer/i],describe:function(e){var n={name:"Meta-WebIndexer"},i=G.getFirstMatch(/meta-webindexer\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/meta-externalads/i],describe:function(e){var n={name:"Meta-ExternalAds"},i=G.getFirstMatch(/meta-externalads\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/meta-externalagent/i],describe:function(e){var n={name:"Meta-ExternalAgent"},i=G.getFirstMatch(/meta-externalagent\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/meta-externalfetcher/i],describe:function(e){var n={name:"Meta-ExternalFetcher"},i=G.getFirstMatch(/meta-externalfetcher\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/googlebot/i],describe:function(e){var n={name:"Googlebot"},i=G.getFirstMatch(/googlebot\/(\d+(\.\d+))/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/linespider/i],describe:function(e){var n={name:"Linespider"},i=G.getFirstMatch(/(?:linespider)(?:-[-\w]{1,64})?[\s/](\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/amazonbot/i],describe:function(e){var n={name:"AmazonBot"},i=G.getFirstMatch(/amazonbot\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/bingbot/i],describe:function(e){var n={name:"BingCrawler"},i=G.getFirstMatch(/bingbot\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/baiduspider/i],describe:function(e){var n={name:"BaiduSpider"},i=G.getFirstMatch(/baiduspider\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/duckduckbot/i],describe:function(e){var n={name:"DuckDuckBot"},i=G.getFirstMatch(/duckduckbot\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/ia_archiver/i],describe:function(e){var n={name:"InternetArchiveCrawler"},i=G.getFirstMatch(/ia_archiver\/(\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/facebookexternalhit/i,/facebookcatalog/i],describe:function(){return{name:"FacebookExternalHit"}}},{test:[/slackbot/i,/slack-imgProxy/i],describe:function(e){var n={name:"SlackBot"},i=G.getFirstMatch(/(?:slackbot|slack-imgproxy)(?:-[-\w]{1,64})?[\s/](\d+(\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/yahoo!?[\s/]*slurp/i],describe:function(){return{name:"YahooSlurp"}}},{test:[/yandexbot/i,/yandexmobilebot/i],describe:function(){return{name:"YandexBot"}}},{test:[/pingdom/i],describe:function(){return{name:"PingdomBot"}}},{test:[/opera/i],describe:function(e){var n={name:"Opera"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/opr\/|opios/i],describe:function(e){var n={name:"Opera"},i=G.getFirstMatch(/(?:opr|opios)[\s/](\d+(?:\.\d+)*)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/SamsungBrowser/i],describe:function(e){var n={name:"Samsung Internet for Android"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/Whale/i],describe:function(e){var n={name:"NAVER Whale Browser"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/PaleMoon/i],describe:function(e){var n={name:"Pale Moon"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:PaleMoon)[\s/](\d+(?:\.\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/HeyTapBrowser/i],describe:function(e){var n={name:"HeyTap Browser"},i=G.getFirstMatch(/(?:HeyTapBrowser)[\s/](\d+(?:\.\d+)*)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/VivoBrowser/i],describe:function(e){var n={name:"Vivo Browser"},i=G.getFirstMatch(/(?:VivoBrowser)[\s/](\d+(?:\.\d+)*)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/MZBrowser/i],describe:function(e){var n={name:"MZ Browser"},i=G.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/focus/i],describe:function(e){var n={name:"Focus"},i=G.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/swing/i],describe:function(e){var n={name:"Swing"},i=G.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/coast/i],describe:function(e){var n={name:"Opera Coast"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/opt\/\d+(?:.?_?\d+)+/i],describe:function(e){var n={name:"Opera Touch"},i=G.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/\sbertina\//i],describe:function(e){var n={name:"Bertina Browser"},i=G.getFirstMatch(/(?:bertina)\/(\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/yabrowser/i],describe:function(e){var n={name:"Yandex Browser"},i=G.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/ucbrowser|ucmobile\//i,/\bucpc\//i,/\bubrowser\//i],describe:function(e){var n={name:"UC Browser"},i=G.getFirstMatch(/(?:ucbrowser[\s/]?|ucmobile\/|\bucpc\/|\bubrowser\/)(\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/Maxthon|mxios/i],describe:function(e){var n={name:"Maxthon"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/epiphany/i],describe:function(e){var n={name:"Epiphany"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:epiphany)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/puffin/i],describe:function(e){var n={name:"Puffin"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:puffin)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/sleipnir/i],describe:function(e){var n={name:"Sleipnir"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:sleipnir)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/k-meleon/i],describe:function(e){var n={name:"K-Meleon"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:k-meleon)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/micromessenger/i],describe:function(e){var n={name:"WeChat"},i=G.getFirstMatch(/(?:micromessenger)[\s/](\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/qqbrowser/i],describe:function(e){var n={name:/qqbrowserlite/i.test(e)?"QQ Browser Lite":"QQ Browser"},i=G.getFirstMatch(/(?:qqbrowserlite|qqbrowser)[/](\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/msie|trident/i],describe:function(e){var n={name:"Internet Explorer"},i=G.getFirstMatch(/(?:msie |rv:)(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/\sedg\//i],describe:function(e){var n={name:"Microsoft Edge"},i=G.getFirstMatch(/\sedg\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/edg([ea]|ios)\//i],describe:function(e){var n={name:"Microsoft Edge"},i=G.getSecondMatch(/edg([ea]|ios)\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:function(e){return e.hasBrand("Vivaldi")?!0:e.test(/vivaldi/i)},describe:function(e,n){var i={name:"Vivaldi"};if(n){var a=n.getBrandVersion("Vivaldi");if(a)return i.version=a,i}var s=G.getFirstMatch(/vivaldi\/(\d+(\.?_?\d+)+)/i,e);return s&&(i.version=s),i}},{test:[/seamonkey/i],describe:function(e){var n={name:"SeaMonkey"},i=G.getFirstMatch(/seamonkey\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/sailfish/i],describe:function(e){var n={name:"Sailfish"},i=G.getFirstMatch(/sailfish\s?browser\/(\d+(\.\d+)?)/i,e);return i&&(n.version=i),n}},{test:[/silk/i],describe:function(e){var n={name:"Amazon Silk"},i=G.getFirstMatch(/silk\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/phantom/i],describe:function(e){var n={name:"PhantomJS"},i=G.getFirstMatch(/phantomjs\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/slimerjs/i],describe:function(e){var n={name:"SlimerJS"},i=G.getFirstMatch(/slimerjs\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/blackberry|\bbb\d+/i,/rim\stablet/i],describe:function(e){var n={name:"BlackBerry"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/blackberry[\d]+\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/(web|hpw)[o0]s/i],describe:function(e){var n={name:"WebOS Browser"},i=G.getFirstMatch(Le,e)||G.getFirstMatch(/w(?:eb)?[o0]sbrowser\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/bada/i],describe:function(e){var n={name:"Bada"},i=G.getFirstMatch(/dolfin\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/tizen/i],describe:function(e){var n={name:"Tizen"},i=G.getFirstMatch(/(?:tizen\s?)?browser\/(\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/qupzilla/i],describe:function(e){var n={name:"QupZilla"},i=G.getFirstMatch(/(?:qupzilla)[\s/](\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/librewolf/i],describe:function(e){var n={name:"LibreWolf"},i=G.getFirstMatch(/(?:librewolf)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/firefox|iceweasel|fxios/i],describe:function(e){var n={name:"Firefox"},i=G.getFirstMatch(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/electron/i],describe:function(e){var n={name:"Electron"},i=G.getFirstMatch(/(?:electron)\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/sogoumobilebrowser/i,/metasr/i,/se 2\.[x]/i],describe:function(e){var n={name:"Sogou Browser"},i=G.getFirstMatch(/(?:sogoumobilebrowser)[\s/](\d+(\.?_?\d+)+)/i,e),a=G.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i,e),s=G.getFirstMatch(/se ([\d.]+)x/i,e),l=i||a||s;return l&&(n.version=l),n}},{test:[/MiuiBrowser/i],describe:function(e){var n={name:"Miui"},i=G.getFirstMatch(/(?:MiuiBrowser)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:function(e){return e.hasBrand("DuckDuckGo")?!0:e.test(/\sDdg\/[\d.]+$/i)},describe:function(e,n){var i={name:"DuckDuckGo"};if(n){var a=n.getBrandVersion("DuckDuckGo");if(a)return i.version=a,i}var s=G.getFirstMatch(/\sDdg\/([\d.]+)$/i,e);return s&&(i.version=s),i}},{test:function(e){return e.hasBrand("Brave")},describe:function(e,n){var i={name:"Brave"};if(n){var a=n.getBrandVersion("Brave");if(a)return i.version=a,i}return i}},{test:[/chromium/i],describe:function(e){var n={name:"Chromium"},i=G.getFirstMatch(/(?:chromium)[\s/](\d+(\.?_?\d+)+)/i,e)||G.getFirstMatch(Le,e)||G.getFirstMatch(/(?:chrome)\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/ladybird/i],describe:function(e){var n={name:"Ladybird"},i=G.getFirstMatch(/ladybird\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/chrome|crios|crmo/i],describe:function(e){var n={name:"Chrome"},i=G.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/\bGSA\//i],describe:function(e){var n={name:"Google Search"},i=G.getFirstMatch(/(?:GSA)\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:function(e){var n=!e.test(/like android/i),i=e.test(/android/i);return n&&i},describe:function(e){var n={name:"Android Browser"},i=G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/playstation 4/i],describe:function(e){var n={name:"PlayStation 4"},i=G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/freebox/i],describe:function(e){var n={name:"Freebox"},i=G.getFirstMatch(/navigateur web\/(\d+(\.\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/safari|applewebkit/i],describe:function(e){var n={name:"Safari"},i=G.getFirstMatch(Le,e);return i&&(n.version=i),n}},{test:[/.*/i],describe:function(e){var n=e.search("\\(")!==-1?/^(.*)\/([^/]*)[ \t]\((.*)/:/^(.*)\/([^/]*) /;return{name:G.getFirstMatch(n,e),version:G.getSecondMatch(n,e)}}}],Rp=[{test:[/Roku\/DVP/],describe:function(e){var n=G.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i,e);return{name:qt.Roku,version:n}}},{test:[/windows phone/i],describe:function(e){var n=G.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i,e);return{name:qt.WindowsPhone,version:n}}},{test:[/windows /i],describe:function(e){var n=G.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i,e),i=G.getWindowsVersionName(n);return{name:qt.Windows,version:n,versionName:i}}},{test:function(e){return G.isFirefoxOnIpad(e.getUA())},describe:function(e){var n={name:qt.iOS},i=G.getSecondMatch(/(Version\/)(\d[\d.]+)/,e);return i&&(n.version=i),n}},{test:[/macintosh/i],describe:function(e){var n=G.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i,e).replace(/[_\s]/g,"."),i=G.getMacOSVersionName(n),a={name:qt.MacOS,version:n};return i&&(a.versionName=i),a}},{test:[/(ipod|iphone|ipad)/i],describe:function(e){var n=G.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i,e).replace(/[_\s]/g,"."),i=G.getFirstMatch(/version\/(\d+(\.\d+)*) mobile\/\w+ safari\//i,e);return/^18(\.|$)/.test(n)&&parseInt(i,10)>=26&&(n=i),{name:qt.iOS,version:n}}},{test:[/OpenHarmony/i],describe:function(e){var n=G.getFirstMatch(/OpenHarmony\s+(\d+(\.\d+)*)/i,e);return{name:qt.HarmonyOS,version:n}}},{test:function(e){var n=!e.test(/like android/i),i=e.test(/android/i);return n&&i},describe:function(e){var n=G.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i,e),i=G.getAndroidVersionName(n),a={name:qt.Android,version:n};return i&&(a.versionName=i),a}},{test:[/(web|hpw)[o0]s/i],describe:function(e){var n=G.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i,e),i={name:qt.WebOS};return n&&n.length&&(i.version=n),i}},{test:[/blackberry|\bbb\d+/i,/rim\stablet/i],describe:function(e){var n=G.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i,e)||G.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i,e)||G.getFirstMatch(/\bbb(\d+)/i,e);return{name:qt.BlackBerry,version:n}}},{test:[/bada/i],describe:function(e){var n=G.getFirstMatch(/bada\/(\d+(\.\d+)*)/i,e);return{name:qt.Bada,version:n}}},{test:[/tizen/i],describe:function(e){var n=G.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i,e);return{name:qt.Tizen,version:n}}},{test:[/linux/i],describe:function(){return{name:qt.Linux}}},{test:[/CrOS/],describe:function(){return{name:qt.ChromeOS}}},{test:[/PlayStation 4/],describe:function(e){var n=G.getFirstMatch(/PlayStation 4[/\s](\d+(\.\d+)*)/i,e);return{name:qt.PlayStation4,version:n}}}],$p=[{test:[/googlebot/i],describe:function(){return{type:$e.bot,vendor:"Google"}}},{test:[/linespider/i],describe:function(){return{type:$e.bot,vendor:"Line"}}},{test:[/amazonbot/i],describe:function(){return{type:$e.bot,vendor:"Amazon"}}},{test:[/gptbot/i],describe:function(){return{type:$e.bot,vendor:"OpenAI"}}},{test:[/chatgpt-user/i],describe:function(){return{type:$e.bot,vendor:"OpenAI"}}},{test:[/oai-searchbot/i],describe:function(){return{type:$e.bot,vendor:"OpenAI"}}},{test:[/baiduspider/i],describe:function(){return{type:$e.bot,vendor:"Baidu"}}},{test:[/bingbot/i],describe:function(){return{type:$e.bot,vendor:"Bing"}}},{test:[/duckduckbot/i],describe:function(){return{type:$e.bot,vendor:"DuckDuckGo"}}},{test:[/claudebot/i,/claude-web/i,/claude-user/i,/claude-searchbot/i],describe:function(){return{type:$e.bot,vendor:"Anthropic"}}},{test:[/omgilibot/i,/webzio-extended/i],describe:function(){return{type:$e.bot,vendor:"Webz.io"}}},{test:[/diffbot/i],describe:function(){return{type:$e.bot,vendor:"Diffbot"}}},{test:[/perplexitybot/i],describe:function(){return{type:$e.bot,vendor:"Perplexity AI"}}},{test:[/perplexity-user/i],describe:function(){return{type:$e.bot,vendor:"Perplexity AI"}}},{test:[/youbot/i],describe:function(){return{type:$e.bot,vendor:"You.com"}}},{test:[/ia_archiver/i],describe:function(){return{type:$e.bot,vendor:"Internet Archive"}}},{test:[/meta-webindexer/i],describe:function(){return{type:$e.bot,vendor:"Meta"}}},{test:[/meta-externalads/i],describe:function(){return{type:$e.bot,vendor:"Meta"}}},{test:[/meta-externalagent/i],describe:function(){return{type:$e.bot,vendor:"Meta"}}},{test:[/meta-externalfetcher/i],describe:function(){return{type:$e.bot,vendor:"Meta"}}},{test:[/facebookexternalhit/i,/facebookcatalog/i],describe:function(){return{type:$e.bot,vendor:"Meta"}}},{test:[/slackbot/i,/slack-imgProxy/i],describe:function(){return{type:$e.bot,vendor:"Slack"}}},{test:[/yahoo/i],describe:function(){return{type:$e.bot,vendor:"Yahoo"}}},{test:[/yandexbot/i,/yandexmobilebot/i],describe:function(){return{type:$e.bot,vendor:"Yandex"}}},{test:[/pingdom/i],describe:function(){return{type:$e.bot,vendor:"Pingdom"}}},{test:[/huawei/i],describe:function(e){var n=G.getFirstMatch(/(can-l01)/i,e)&&"Nova",i={type:$e.mobile,vendor:"Huawei"};return n&&(i.model=n),i}},{test:[/nexus\s*(?:7|8|9|10).*/i],describe:function(){return{type:$e.tablet,vendor:"Nexus"}}},{test:[/ipad/i],describe:function(){return{type:$e.tablet,vendor:"Apple",model:"iPad"}}},{test:function(e){return G.isFirefoxOnIpad(e.getUA())},describe:function(){return{type:$e.tablet,vendor:"Apple",model:"iPad"}}},{test:[/kftt build/i],describe:function(){return{type:$e.tablet,vendor:"Amazon",model:"Kindle Fire HD 7"}}},{test:[/silk/i],describe:function(){return{type:$e.tablet,vendor:"Amazon"}}},{test:[/tablet(?! pc)/i],describe:function(){return{type:$e.tablet}}},{test:function(e){var n=e.test(/ipod|iphone/i),i=e.test(/like (ipod|iphone)/i);return n&&!i},describe:function(e){var n=G.getFirstMatch(/(ipod|iphone)/i,e);return{type:$e.mobile,vendor:"Apple",model:n}}},{test:[/nexus\s*[0-6].*/i,/galaxy nexus/i],describe:function(){return{type:$e.mobile,vendor:"Nexus"}}},{test:[/Nokia/i],describe:function(e){var n=G.getFirstMatch(/Nokia\s+([0-9]+(\.[0-9]+)?)/i,e),i={type:$e.mobile,vendor:"Nokia"};return n&&(i.model=n),i}},{test:[/[^-]mobi/i],describe:function(){return{type:$e.mobile}}},{test:function(e){return e.getBrowserName(!0)==="blackberry"},describe:function(){return{type:$e.mobile,vendor:"BlackBerry"}}},{test:function(e){return e.getBrowserName(!0)==="bada"},describe:function(){return{type:$e.mobile}}},{test:function(e){return e.getBrowserName()==="windows phone"},describe:function(){return{type:$e.mobile,vendor:"Microsoft"}}},{test:function(e){var n=Number(String(e.getOSVersion()).split(".")[0]);return e.getOSName(!0)==="android"&&n>=3},describe:function(){return{type:$e.tablet}}},{test:function(e){return e.getOSName(!0)==="android"},describe:function(){return{type:$e.mobile}}},{test:[/smart-?tv|smarttv/i],describe:function(){return{type:$e.tv}}},{test:[/netcast/i],describe:function(){return{type:$e.tv}}},{test:function(e){return e.getOSName(!0)==="macos"},describe:function(){return{type:$e.desktop,vendor:"Apple"}}},{test:function(e){return e.getOSName(!0)==="windows"},describe:function(){return{type:$e.desktop}}},{test:function(e){return e.getOSName(!0)==="linux"},describe:function(){return{type:$e.desktop}}},{test:function(e){return e.getOSName(!0)==="chrome os"},describe:function(){return{type:$e.desktop}}},{test:function(e){return e.getOSName(!0)==="playstation 4"},describe:function(){return{type:$e.tv}}},{test:function(e){return e.getOSName(!0)==="roku"},describe:function(){return{type:$e.tv}}}],Pp=[{test:function(e){return e.getBrowserName(!0)==="microsoft edge"},describe:function(e){if(/\sedgios\//i.test(e)){var n={name:rn.WebKit},i=G.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}if(/\sedga?\//i.test(e))return{name:rn.Blink};var a=G.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i,e);return{name:rn.EdgeHTML,version:a}}},{test:function(e){return e.getBrowserName(!0)==="ladybird"},describe:function(){return{name:rn.LibWeb}}},{test:[/trident/i],describe:function(e){var n={name:rn.Trident},i=G.getFirstMatch(/trident\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:function(e){return e.test(/presto/i)},describe:function(e){var n={name:rn.Presto},i=G.getFirstMatch(/presto\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:function(e){var n=e.test(/gecko/i),i=e.test(/like gecko/i);return n&&!i},describe:function(e){var n={name:rn.Gecko},i=G.getFirstMatch(/gecko\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}},{test:[/(apple)?webkit\/537\.36/i],describe:function(){return{name:rn.Blink}}},{test:[/(apple)?webkit/i],describe:function(e){var n={name:rn.WebKit},i=G.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i,e);return i&&(n.version=i),n}}],n0=(function(){function t(n,i,a){if(i===void 0&&(i=!1),a===void 0&&(a=null),n==null||n==="")throw new Error("UserAgent parameter can't be empty");this._ua=n;var s=!1;typeof i=="boolean"?(s=i,this._hints=a):i!=null&&typeof i=="object"?this._hints=i:this._hints=null,this.parsedResult={},s!==!0&&this.parse()}var e=t.prototype;return e.getHints=function(){return this._hints},e.hasBrand=function(i){if(!this._hints||!Array.isArray(this._hints.brands))return!1;var a=i.toLowerCase();return this._hints.brands.some(function(s){return s.brand&&s.brand.toLowerCase()===a})},e.getBrandVersion=function(i){if(!(!this._hints||!Array.isArray(this._hints.brands))){var a=i.toLowerCase(),s=G.find(this._hints.brands,function(l){return l.brand&&l.brand.toLowerCase()===a});return s?s.version:void 0}},e.getUA=function(){return this._ua},e.test=function(i){return i.test(this._ua)},e.parseBrowser=function(){var i=this;this.parsedResult.browser={};var a=G.find(Lp,function(s){if(typeof s.test=="function")return s.test(i);if(Array.isArray(s.test))return s.test.some(function(l){return i.test(l)});throw new Error("Browser's test function is not valid")});return a&&(this.parsedResult.browser=a.describe(this.getUA(),this)),this.parsedResult.browser},e.getBrowser=function(){return this.parsedResult.browser?this.parsedResult.browser:this.parseBrowser()},e.getBrowserName=function(i){return i?String(this.getBrowser().name).toLowerCase()||"":this.getBrowser().name||""},e.getBrowserVersion=function(){return this.getBrowser().version},e.getOS=function(){return this.parsedResult.os?this.parsedResult.os:this.parseOS()},e.parseOS=function(){var i=this;this.parsedResult.os={};var a=G.find(Rp,function(s){if(typeof s.test=="function")return s.test(i);if(Array.isArray(s.test))return s.test.some(function(l){return i.test(l)});throw new Error("Browser's test function is not valid")});return a&&(this.parsedResult.os=a.describe(this.getUA())),this.parsedResult.os},e.getOSName=function(i){var a=this.getOS().name;return i?String(a).toLowerCase()||"":a||""},e.getOSVersion=function(){return this.getOS().version},e.getPlatform=function(){return this.parsedResult.platform?this.parsedResult.platform:this.parsePlatform()},e.getPlatformType=function(i){i===void 0&&(i=!1);var a=this.getPlatform().type;return i?String(a).toLowerCase()||"":a||""},e.parsePlatform=function(){var i=this;this.parsedResult.platform={};var a=G.find($p,function(s){if(typeof s.test=="function")return s.test(i);if(Array.isArray(s.test))return s.test.some(function(l){return i.test(l)});throw new Error("Browser's test function is not valid")});return a&&(this.parsedResult.platform=a.describe(this.getUA())),this.parsedResult.platform},e.getEngine=function(){return this.parsedResult.engine?this.parsedResult.engine:this.parseEngine()},e.getEngineName=function(i){return i?String(this.getEngine().name).toLowerCase()||"":this.getEngine().name||""},e.parseEngine=function(){var i=this;this.parsedResult.engine={};var a=G.find(Pp,function(s){if(typeof s.test=="function")return s.test(i);if(Array.isArray(s.test))return s.test.some(function(l){return i.test(l)});throw new Error("Browser's test function is not valid")});return a&&(this.parsedResult.engine=a.describe(this.getUA())),this.parsedResult.engine},e.parse=function(){return this.parseBrowser(),this.parseOS(),this.parsePlatform(),this.parseEngine(),this},e.getResult=function(){return G.assign({},this.parsedResult)},e.satisfies=function(i){var a=this,s={},l=0,d={},u=0;if(Object.keys(i).forEach(function(S){var w=i[S];typeof w=="string"||Array.isArray(w)?(d[S]=w,u+=1):typeof w=="object"&&(s[S]=w,l+=1)}),l>0){var h=Object.keys(s),p=G.find(h,function(S){return a.isOS(S)});if(p){var m=this.satisfies(s[p]);if(m!==void 0)return m}var v=G.find(h,function(S){return a.isPlatform(S)});if(v){var y=this.satisfies(s[v]);if(y!==void 0)return y}}if(u>0){var g=Object.keys(d),M=G.find(g,function(S){return a.isBrowser(S,!0)});if(M!==void 0)return this.compareVersions(d[M])}},e.isBrowser=function(i,a){a===void 0&&(a=!1);var s=this.getBrowserName().toLowerCase(),l=i.toLowerCase(),d=G.getBrowserTypeByAlias(l);return a&&d&&(l=d.toLowerCase()),l===s},e.compareVersions=function(i){var a=this;return typeof i=="string"?this.compareVersion(i):i.some(function(s){return a.compareVersion(s)})},e.compareVersion=function(i){var a=[0],s=i,l=!1,d=this.getBrowserVersion();if(typeof d=="string")return i[0]===">"||i[0]==="<"?(s=i.substr(1),i[1]==="="?(l=!0,s=i.substr(2)):a=[],i[0]===">"?a.push(1):a.push(-1)):i[0]==="="?s=i.substr(1):i[0]==="~"&&(l=!0,s=i.substr(1)),a.indexOf(G.compareVersions(d,s,l))>-1},e.isOS=function(i){return this.getOSName(!0)===String(i).toLowerCase()},e.isPlatform=function(i){return this.getPlatformType(!0)===String(i).toLowerCase()},e.isEngine=function(i){return this.getEngineName(!0)===String(i).toLowerCase()},e.is=function(i,a){return a===void 0&&(a=!1),this.isBrowser(i,a)||this.isOS(i)||this.isPlatform(i)},e.some=function(i){var a=this;return i===void 0&&(i=[]),i.some(function(s){return a.is(s)})},t})();function i0(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,Bp(i.key),i)}}function Dp(t,e,n){return e&&i0(t.prototype,e),n&&i0(t,n),Object.defineProperty(t,"prototype",{writable:!1}),t}function Bp(t){var e=zp(t,"string");return typeof e=="symbol"?e:e+""}function zp(t,e){if(typeof t!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var i=n.call(t,e||"default");if(typeof i!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}var ma=(function(){function t(){}return t.getParser=function(n,i,a){if(i===void 0&&(i=!1),a===void 0&&(a=null),typeof n!="string")throw new Error("UserAgent should be a string");return new n0(n,i,a)},t.parse=function(n,i){return i===void 0&&(i=null),new n0(n,i).getResult()},Dp(t,null,[{key:"BROWSER_MAP",get:function(){return r0}},{key:"ENGINE_MAP",get:function(){return rn}},{key:"OS_MAP",get:function(){return qt}},{key:"PLATFORMS_MAP",get:function(){return $e}}])})(),Jx=ma.parse,Qx=ma.getParser;function Np(t,e){typeof unsafeWindow<"u"&&(unsafeWindow[t]=e),typeof window<"u"&&(window[t]=e)}function xe(...t){return console.log("MangaOnlineViewer-adult-min: ",...t),t}function Qt(...t){return["dev","development"].includes("adult-min")&&console.info("MangaOnlineViewer: ",...t),t}function o0(t){typeof GM_deleteValue<"u"?GM_deleteValue(t):Qt("Fake Removing: ",t)}var il=typeof GM_info<"u"?GM_info:{scriptHandler:"Console",script:{name:"Debug",version:"Testing"}};function Hp(t,e){return typeof GM_getValue<"u"?GM_getValue(t,e):(Qt("Fake Getting: ",t," = ",e),e)}function a0(t,e){const n=Hp(t,e);if(typeof n=="string"&&n.trim()!=="")try{return JSON.parse(n)}catch(i){return xe("Failed to parse JSON from storage",t,i),e}return n}function Fp(t){return a0("settings",t)}function Gp(t){return a0(window.location.hostname,t)}function s0(t,e){return typeof GM_setValue<"u"?(GM_setValue(t,e),xe("Setting: ",t," = ",e),e.toString()):(Qt("Fake Setting: ",t," = ",e),String(e))}function Wp(t){return s0("settings",t)}function l0(t){return s0(window.location.hostname,t)}function Up(){const t=ma.getParser(window.navigator.userAgent).getBrowser();return`${t.name} ${t.version}`}function Vp(){return il.scriptHandler??"Greasemonkey"}var ga=()=>{const t=ma.getParser(window.navigator.userAgent).getPlatformType(!0);return t==="mobile"||window.matchMedia("screen and (max-width: 600px)").matches?"mobile":t==="tablet"||window.matchMedia("screen and (max-width: 992px)").matches?"tablet":"desktop"},Zp=()=>ga()==="mobile"||ga()==="tablet",ol=()=>window.location.protocol==="file:"||window.location.pathname.endsWith("Manga_Local_Viewer.html"),c0=(t,e="settings")=>{if(typeof GM_addValueChangeListener<"u")try{return GM_addValueChangeListener(e,(n,i,a,s)=>{s&&t(a)})}catch(n){xe("Failed to add settings listener",n)}};function jp(t,e=document.body){return new Promise(n=>{const i=document.querySelector(t);if(i){n(i);return}const a=new MutationObserver(()=>{const s=document.querySelector(t);s&&(n(s),a.disconnect())});a.observe(e,{childList:!0,subtree:!0,attributes:!0})})}function al(t,e=250){return new Promise(n=>{const i=setInterval(()=>{t()&&(clearInterval(i),n(!0))},e)})}function d0(t,e,n=document.body){return new Promise(i=>{const a=n.querySelector(t);if(a?.getAttribute(e)){i(a.getAttribute(e)??"");return}const s=new MutationObserver(()=>{const l=n.querySelector(t);l?.getAttribute(e)&&(i(l.getAttribute(e)??""),s.disconnect())});s.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[e]})})}function u0(t,e=document.body){return new Promise(n=>{if(!Tr(unsafeWindow[t])){n(unsafeWindow[t]);return}const i=new MutationObserver(()=>{Tr(unsafeWindow[t])||(n(unsafeWindow[t]),i.disconnect())});i.observe(e,{childList:!0,subtree:!0,attributes:!0})})}function qp(t=1e3,e){return new Promise(n=>{setTimeout(()=>n(e),t)})}async function Kp(t,e=1e3){const[n]=await Promise.all([t,qp(e)]);return n}async function Yp(t,e=5e3){const n=new Promise((i,a)=>{setTimeout(()=>a(new Error(`Timeout after ${e} ms`)),e)});return Promise.race([t,n])}async function h0(t,e,n,i,a="img",s="src"){const l=document.createElement("div");l.setAttribute("style","height: 100vh;width: 100vw;position: fixed;top: 0;left: 0;z-index: 100000;background: white;opacity: 0.5;"),document.body.append(l),t();const d=document.querySelector(n),u=document.querySelector(i),h=[];for(let p=1;p<=e;p+=1)h[p-1]=await Kp(d0(a,s,u??document.body),100),u?.querySelector(a)?.removeAttribute(s),d?.dispatchEvent(new Event("click"));return h}var Xp={name:["8Muses.com","8Muses.io"],obs:"Slow start, bruteforce may be required",url:/https?:\/\/(comics.)?8muses.(com|io)\/(comics\/)?picture\/.+/,homepage:["https://comics.8muses.com/","https://8muses.io/"],language:[Ne.ENGLISH],category:Ge.HENTAI,async run(){const t=unsafeWindow.link_images?.slice(1,unsafeWindow.link_images.length)??[],e=document.querySelector('link[rel="last"]')?.getAttribute("href")?.match(/\d+$/)?.at(0),n=t?.length??parseInt(e??"0",10),i={title:[...document.querySelectorAll(".top-menu-breadcrumb li:not(:last-child)")].map(a=>a?.textContent?.trim()).join("/"),series:document.querySelector(".top-menu-breadcrumb li:nth-last-child(2) a")?.getAttribute("href"),pages:n,prev:"#",next:"#",lazy:!1,timer:10,listImages:t,async before(){unsafeWindow.link_images?.length||(i.listImages=await h0(()=>{const a=document.querySelector(".page-prev");for(;document.querySelector(".c-dropdown-toggle")?.textContent?.match(/\d+/)?.at(0)!=="1";)a?.dispatchEvent(new Event("click"))},n,".page-next",".p-picture",".photo img","src"))}};return i}},Jp={name:"9Hentai",url:/https?:\/\/(www\.)?9hentai.(so)\/g\/.+\/.+/,homepage:"https://9hentai.so",language:[Ne.ENGLISH],category:Ge.HENTAI,waitAttr:["#jumpPageModal input","max"],async run(){const t={id:parseInt(/\d+/.exec(window.location.pathname)?.at(0)??"0",10)},e={method:"POST",body:JSON.stringify(t),headers:{"Content-Type":"application/json"}},n=await fetch("/api/getBookByID",e).then(async i=>i.json());return{title:n.results.title,series:`/g/${n.results.id}/`,pages:n.results.total_page,prev:"#",next:"#",listImages:Array(n.results.total_page).fill(0).map((i,a)=>`${n.results.image_server.replace(".com",".so")+n.results.id}/${a+1}.jpg`)}}},Qp={name:"AkumaMoe",url:/https?:\/\/(www\.)?akuma\.moe\/g\/.+\/.+/,homepage:"https://akuma.moe",language:[Ne.RAW],category:Ge.HENTAI,waitFunc:()=>unsafeWindow.img_lst?.length===document.querySelectorAll(".reader-nav:first-child .nav-select option")?.length,async run(){return{title:document.querySelector("h1.sr-only")?.textContent?.trim().replace(/^Reading /,""),series:`https://akuma.moe/g/${/\/g\/([^/]+)\//.exec(window.location.pathname)?.[1]}/`,pages:unsafeWindow.img_lst.length,prev:"#",next:"#",listImages:unsafeWindow.img_lst.map(t=>`${unsafeWindow.img_prt}/${t}`)}}},em={name:"BestPornComix",url:/https?:\/\/(www\.)?bestporncomix.com\/gallery\/.+/,homepage:"https://www.bestporncomix.com",language:[Ne.ENGLISH],category:Ge.HENTAI,waitTime:5e3,run(){const t=[...document.querySelectorAll("figure a")];return{title:document.querySelector("h1.entry-title")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listImages:t.map(e=>e.getAttribute("href")??"")}}},tm={name:"DoujinMoeNM",url:/https?:\/\/(www\.)?doujins.com\/.+/,homepage:"https://doujins.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:".doujin",run(){const t=[...document.querySelectorAll(".doujin")];return{title:document.querySelector(".folder-title a:last-child")?.textContent?.trim(),series:document.querySelector(".folder-title a:nth-last-child(2)")?.getAttribute("href"),pages:t.length,prev:"#",next:"#",listImages:t.map(e=>e.getAttribute("data-file")??"")}}},rm={name:"Dragon Translation",url:/https?:\/\/(www\.)?dragontranslation.net\/leer\/.+/,homepage:"https://dragontranslation.net/es",language:[Ne.SPANISH],category:Ge.HENTAI,waitEle:"#chapter_imgs img",run(){const t=[...document.querySelectorAll("#chapter_imgs img")].map(e=>e.getAttribute("src")??"").filter(e=>e&&e!=="/discord2.jpg");return{title:document.querySelector("h1")?.textContent?.trim(),series:document.querySelector("h2 + div a")?.getAttribute("href"),pages:t.length,prev:document.querySelector(".fa-chevron-circle-left")?.parentElement?.getAttribute("href"),next:document.querySelector(".fa-chevron-circle-right")?.parentElement?.getAttribute("href"),listImages:t}}},nm={name:["ExHentai","e-Hentai"],url:/https?:\/\/(g\.)?(exhentai|e-hentai).org\/s\/.+\/.+/,homepage:["https://exhentai.org/","https://e-hentai.org/"],language:[Ne.ENGLISH],obs:"May get your IP Banned, use with moderation",category:Ge.HENTAI,async run(){const t=parseInt(document.querySelector(".sn div span:nth-child(2)")?.textContent??"0",10),e=Math.ceil(t/20),n=document.querySelector(".sb a")?.getAttribute("href")?.replace(/\?p=\d+/,""),i=Array(e).fill(0).map(async(s,l)=>fetch(`${n}?p=${l}`).then(async d=>d.text()).then(d=>new DOMParser().parseFromString(d,"text/html"))),a=(await Promise.all(i)).flatMap(s=>[...s.querySelectorAll("#gdt a")].map(l=>l.getAttribute("href")??""));return{title:document.querySelector("#i1 h1")?.textContent?.trim(),series:n,pages:t,begin:parseInt(document.querySelector("div#i2 span")?.textContent??"1",10),prev:"#",next:"#",listPages:a,img:"#img",lazy:!0,async reload(s){const l=`${a[s-1]}`,d=await fetch(l).then(h=>h.text()).then(h=>/nl\('([\d-]+)'\)/.exec(h)?.[1]),u=`${l}${l.indexOf("?")?"&":"?"}nl=${d}`;return fetch(u).then(h=>h.text()).then(h=>new DOMParser()?.parseFromString(h,"text/html")?.querySelector("#img")?.getAttribute("src")??"")}}}},im={name:"FreeAdultComix",url:/https?:\/\/(www\.)?freeadultcomix.com\/.+/,homepage:"https://www.freeadultcomix.com",language:[Ne.ENGLISH],category:Ge.HENTAI,waitTime:5e3,run(){const t=[...document.querySelectorAll("figure img")];return{title:document.querySelector(".post-conteudo h1")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listImages:t.map(e=>e.getAttribute("src")??"")}}},om={name:"FSIComics",url:/https?:\/\/(www\.)?fsicomics.com\/.+/,homepage:"https://fsicomics.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,run(){const t=[...document.querySelectorAll(".wp-block-gallery img")];return{title:document.querySelector(".s-title")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listImages:t.map(e=>e.getAttribute("data-large-file")??"")}}},am={name:"GNTAI.net",url:/https?:\/\/(www\.)?gntai.net\/(?!(category|tags|autores))[^/]+\/.+/,homepage:"https://www.gntai.net/",language:[Ne.SPANISH],category:Ge.HENTAI,run(){const t=document.querySelector("#main > script")?.innerHTML.match(/var pages = [^;]+/)?.at(0)?.toString().match(/https?[^"]+/g)??[];return{title:document.querySelector(".entry-header h1")?.textContent?.trim(),pages:t?.length,prev:"#",next:"#",listImages:t}}},sm={name:"HDoujin",url:/https?:\/\/(www\.)?hdoujin\.org\/.+/,homepage:"https://hdoujin.org/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:"nav select option",async run(){const t=history.state.memo.gallery,e=t.resolution,{base:n,entries:i}=history.state.memo.data,a=i.map(s=>`${n}/${s.path}?w=${e}`);return{title:t.title,series:`/g/${t.id}/${t.key}/`,pages:a.length,prev:"#",next:"#",fetchOptions:{method:"GET",redirect:"follow"},listImages:a}}},lm={name:"Hentai2Read",url:/https?:\/\/(www\.)?hentai2read.com\/[^/]+\/\d+(.\d+)?\//,homepage:"https://hentai2read.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,run(){return{title:document.querySelector(".reader-left-text")?.textContent?.trim(),series:unsafeWindow.gData.mainURL,pages:unsafeWindow.gData.images.length,prev:unsafeWindow.gData.previousURL,next:unsafeWindow.gData.nextURL,listImages:unsafeWindow.gData.images.map(t=>`https://static.hentaicdn.com/hentai${t}`)}}},cm={name:"HentaiEra",url:/https?:\/\/(www\.)?hentaiera.com\/view\/.+\/\d+\/?/,homepage:"https://hentaiera.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,run(){const t=parseInt(document.querySelector(".total_pages")?.textContent??"0",10);return{title:document.querySelector("h1")?.textContent?.trim().replace(/ - Page .+$/,""),series:document.querySelector(".return_btn ")?.getAttribute("href"),pages:t,prev:"#",next:"#",listPages:Array(t).fill(0).map((e,n)=>window.location.href.replace(/\/\d*\/?$/,`/${n+1}`)),img:"#gimg",lazyAttr:"data-src"}}},dm={name:"HentaiForce",url:/https?:\/\/(www\.)?hentaiforce.net\/view\/.+\/\d+/,homepage:"https://hentaiforce.net/",language:[Ne.ENGLISH],category:Ge.HENTAI,run(){return{title:document.querySelector("h1")?.textContent?.trim().replace(/ - Page .+$/,""),series:document.querySelector(".reader-go-back ")?.getAttribute("href"),pages:unsafeWindow.readerPages.lastPage,prev:"#",next:"#",listImages:Array(unsafeWindow.readerPages.lastPage).fill(0).map((t,e)=>unsafeWindow.readerPages.baseUriImg.replace("%c",unsafeWindow.readerPages.pages[e+1].l).replace("%s",unsafeWindow.readerPages.pages[e+1].f))}}},um=/^blob:(.+?)\/(.+)$/;function hm(t){return/^data:image\/(png|jpg|jpeg|gif|svg)/.test(t)}function fm(t){return um.test(t)}function f0(t){switch(t){case"p":return"png";case"b":return"bmp";case"g":return"gif";case"w":return"webp";default:return"jpg"}}var pm={name:"HentaiFox",url:/https?:\/\/(www\.)?hentaifox.com\/g\/.+/,homepage:"https://www.hentaifox.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitVar:"g_th",waitFunc:()=>document.querySelector("#gimg")?.classList.contains("loaded")??!1,run(){const t=parseInt(document.querySelector(".total_pages")?.textContent??"",10),e=document.querySelector("#gimg")?.getAttribute("src")?.replace(/\d+.\w+$/,"")??"";return{title:document.querySelector("title")?.textContent?.replace(/ - Page .+/,"").trim(),series:document.querySelector(".browse_buttons a")?.getAttribute("href"),pages:t,prev:"#",next:"#",listImages:Array(t).fill(0).map((n,i)=>`${e+(i+1)}.${f0(unsafeWindow.g_th[i+1][0])}`)}}},mm={name:["HentaiHand","nHentai.com"],url:/https?:\/\/(www\.)?(hentaihand|nhentai)\.com\/(?:[a-z]{2}\/)?(?:comic|reader)\/.+\/\d+/,homepage:["https://hentaihand.com/","https://nhentai.com/"],language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:".reader img, #reader img, .comic-page img, .page-image img, #image-container img, .pages-selector, .comic-title",async run(){const t=document.querySelector('.reader-header h5 a, .comic-title a, a.back-to-gallery, a.go-back, a[href*="/comic/"]')?.getAttribute("href")??window.location.href.replace(/\/\d+\/?$/,""),e=document.querySelector(".reader-header h5, .comic-title, h1.title, h1")?.textContent?.trim()??document.querySelector("title")?.textContent?.replace(/\s*-\s*Page.*$/i,"")?.trim(),n=[...document.querySelectorAll(".reader img, #reader img, .comic-page img, .page-image img, .reader-images img")];if(n.length>1)return{title:e,series:t,pages:n.length,prev:"#",next:"#",listImages:n.map(s=>s.getAttribute("data-src")??s.getAttribute("src")??"")};try{const s=t.startsWith("http")?t:`${window.location.origin}${t}`,l=await fetch(s).then(async h=>h.text()),d=new DOMParser().parseFromString(l,"text/html"),u=[...d.querySelectorAll(".comic-thumb, .gallery-thumb, .thumbnails > div, #thumbnail-container .thumb-container, .thumbs > div, .grid > div")];if(u.length>0){const h=u.map(p=>{const m=p.querySelector("img");return(m?.getAttribute("data-src")??m?.getAttribute("src")??"").replace(/\/thumb\//,"/image/").replace(/t\.([a-zA-Z0-9]+)$/,".$1")}).filter(p=>p.length>0);return{title:d.querySelector("h1.title, h1, .comic-title")?.textContent?.trim()??e,series:t,pages:h.length,prev:"#",next:"#",listImages:h}}}catch{}const i=document.querySelectorAll("select.pages-selector option, select.page-select option, .page-dropdown option").length||n.length||1,a=(n[0]?.getAttribute("data-src")??n[0]?.getAttribute("src")??document.querySelector("#image-container img, .reader img")?.getAttribute("src")??"").match(/^(.*\/)(0*1)(\.[a-zA-Z0-9]+)(?:\?.*)?$/);if(a&&i>1){const[,s,l,d]=a,u=l.length;return{title:e,series:t,pages:i,prev:"#",next:"#",listImages:Array.from({length:i},(h,p)=>`${s}${String(p+1).padStart(u,"0")}${d}`)}}return{title:e,series:t,pages:i,prev:"#",next:"#",listImages:n.map(s=>s.getAttribute("data-src")??s.getAttribute("src")??"")}}},gm={name:"HentaIHere",url:/https?:\/\/(www\.)?hentaihere.com\/.+\/.+\/.+/,homepage:"https://www.hentaihere.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitVar:"rff_imageList",run(){const t=document.querySelector("#arf-reader-img")?.getAttribute("src")?.replace(/\d.+/,"");return{title:unsafeWindow.rff_pageTitle.replace(/.+\|/,"").trim(),series:unsafeWindow.rff_thisManga,pages:unsafeWindow.rff_imageList.length,prev:unsafeWindow.rff_previousChapter,next:unsafeWindow.rff_nextChapter,listImages:unsafeWindow.rff_imageList.map(e=>t+e)}}},vm={name:"HentaiNexus",url:/https?:\/\/(www\.)?hentainexus.com\/read\/.+/,homepage:"https://hentainexus.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitVar:"pageData",run(){const t=unsafeWindow.pageData?.map(e=>e.image_avif??e.image_fallback??e.image);return{title:document.querySelector("title")?.textContent?.replace(/^\[[\d/]+\]/,"").trim(),series:document.querySelector("#returnGalleryFooter a")?.getAttribute("href"),pages:t.length,prev:"#",next:"#",listImages:t}}},bm={name:"HenTalk",url:/https?:\/\/(www.)?hentalk.pw/,homepage:"https://hentalk.pw/",language:[Ne.ENGLISH],category:Ge.HENTAI,async run(){const t="https://hentalk.pw",e=await fetch(`${window.location.pathname}/__data.json?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=001`).then(async s=>s.json()).then(s=>s.nodes[2].data),n=e?.[e.find(s=>s?.gallery)?.gallery],i=e?.[n?.hash]||e?.[e.find(s=>s?.hash&&s?.id).hash],a=e?.[n.images].map(s=>e[s]).map(s=>e[s.filename]);return{title:e?.[n.title],series:window.location.href.replace(/read\/.+/,""),pages:a?.length,prev:"#",next:"#",listImages:a?.map(s=>`${t}/image/${i}/${s}`)}}},wm={name:"Hitomi",url:/https?:\/\/hitomi.la\/reader\/.+/,homepage:"https://hitomi.la/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitAttr:["#comicImages img","src"],waitVar:"galleryinfo",run(){return{title:document.querySelector("title")?.textContent?.replace("| Hitomi.la","").trim(),series:document.querySelector(".brand")?.getAttribute("href"),pages:unsafeWindow.galleryinfo.files.length,prev:"#",next:"#",listImages:unsafeWindow.galleryinfo.files.map(t=>unsafeWindow.url_from_url_from_hash(unsafeWindow.galleryinfo,t,"webp"))}}},_m={name:"Imhentai",url:/https?:\/\/(www\.)?imhentai.xxx\/view\/.+\/.+\//,homepage:"https://imhentai.xxx/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitVar:"g_th",async run(){const t=document.querySelector("#gallery_id")?.getAttribute("value"),e=document.querySelector("#image_dir")?.getAttribute("value"),n=parseInt(document.querySelector("#pages")?.getAttribute("value")??"",10),i=await u0("random_server");return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector(".return_btn")?.getAttribute("href"),pages:n,prev:"#",next:"#",listImages:Array(n).fill(0).map((a,s)=>`//${i}/${e}/${t}/${s+1}.${f0(unsafeWindow.g_th[s+1][0])}`)}}},ym={name:["KingComix","Chochox","Comics18"],url:/https?:\/\/(www\.)?(kingcomix|chochox|comics18).(com|org)\/.+/,homepage:["https://kingcomix.com/","https://chochox.com/porno/","https://comics18.org/"],language:[Ne.ENGLISH,Ne.SPANISH],category:Ge.HENTAI,run(){const t=[...document.querySelectorAll("figure img, .entry-content img:not(a img), .wp-content img")];return{title:document.querySelector("h1.singleTitle-h1")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listImages:t.map(e=>e.getAttribute("data-src")??e.getAttribute("data-full-url")??e.getAttribute("data-lazy-src")??e.getAttribute("src")??"")}}},km={name:"Luscious",url:/https?:\/\/(www\.)?luscious.net\/.+\/read\/.+/,homepage:"https://luscious.net/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:".album-info div",async run(){const t=parseInt(document.querySelector('input[name="page_number"] + span')?.textContent?.match(/\d+/)?.pop()??"0",10),e=Math.ceil(t/50),n=parseInt(document.querySelector(".album-heading a")?.getAttribute("href")?.match(/\d+\//)?.toString()??"0",10),i="&query=%20query%20PictureListInsideAlbum(%24input%3A%20PictureListInput!)%20%7B%20picture%20%7B%20list(input%3A%20%24input)%20%7B%20info%20%7B%20...FacetCollectionInfo%20%7D%20items%20%7B%20__typename%20id%20title%20description%20created%20like_status%20number_of_comments%20number_of_favorites%20moderation_status%20width%20height%20resolution%20aspect_ratio%20url_to_original%20url_to_video%20is_animated%20position%20permissions%20url%20tags%20%7B%20category%20text%20url%20%7D%20thumbnails%20%7B%20width%20height%20size%20url%20%7D%20%7D%20%7D%20%7D%20%7D%20fragment%20FacetCollectionInfo%20on%20FacetCollectionInfo%20%7B%20page%20has_next_page%20has_previous_page%20total_items%20total_pages%20items_per_page%20url_complete%20%7D%20",a=Array(e).fill(0).map(async(l,d)=>{const u=`https://apicdn.luscious.net/graphql/nobatch/?operationName=PictureListInsideAlbum&variables={"input":{"filters":[{"name":"album_id","value":"${n}"}],"display":"position","items_per_page":50,"page":${d+1}}}${i}`;return GM.xmlHttpRequest({method:"GET",url:u}).then(h=>JSON.parse(h.responseText))}),s=(await Promise.all(a)).flatMap(l=>l.data.picture.list.items.map(d=>d.url_to_original));return{title:document.querySelector(".album-heading a")?.textContent?.trim(),series:document.querySelector(".album-heading a")?.getAttribute("href"),pages:t,prev:"#",next:"#",listImages:s}}},p0=/^([\t\n])*(https?:\/\/)?.+\.(jpg|jpeg|png|gif|bmp|webp).*$/;function m0(){return[...document.querySelectorAll(".wp-manga-chapter-img, .blocks-gallery-item img, .reading-content img, #chapter-images img, #chapterContent img")].map(t=>{const e=[...t.attributes].filter(n=>/.*(src|url).*/i.test(n.name)&&!/^.*(blank|lazy|loading).*$/.test(n.value));return e.length===0?"":e.find(n=>p0.test(n.value))?.value??t?.getAttribute("src")??""})}var Em={name:["Madara WordPress Plugin","MangaHaus","Isekai Scan","Comic Kiba","Zinmanga","mangatx","Toonily","Mngazuki","JaiminisBox","DisasterScans","ManhuaPlus","TopManhua","NovelMic","Reset-Scans","LeviatanScans","Dragon Tea","SetsuScans","ToonGod","Hades Scans"],url:/https?:\/\/.+\/(manga|series|manhua|comic|ch|novel|webtoon|tmo)\/.+\/.+/,homepage:["https://mangabooth.com/","https://manhuaus.com","https://isekaiscan.com/","https://comickiba.com/","https://zinmanga.com/","https://mangatx.com/","https://toonily.net/","https://mangazuki.me/","https://jaiminisbox.net","https://disasterscans.com/","https://manhuaplus.org/","https://www.topmanhua.com/","https://novelmic.com/","https://reset-scans.com/","https://leviatanscans.com/","https://dragontea.ink/","https://setsuscans.com/","https://toongod.org/home/","https://lectorhades.latamtoon.com"],language:[Ne.ENGLISH],obs:"Any Site that uses Madara WordPress Plugin",category:Ge.MANGA,waitFunc:()=>{const t=m0();return t.length>0&&t.every(e=>e&&p0.test(e))},run(){const t=m0();return{title:document.querySelector("#chapter-heading")?.textContent?.trim(),series:(document.querySelector(".breadcrumb li:nth-child(3) a")??document.querySelector(".breadcrumb li:nth-child(2) a"))?.getAttribute("href"),pages:t.length,prev:document.querySelector(".prev_page")?.getAttribute("href"),next:document.querySelector(".next_page")?.getAttribute("href"),listImages:t}}},Sm={...Em,name:["Madara WordPress Plugin","AllPornComic","Manytoon","Manga District"],url:/https?:\/\/.+\/(porncomic|read-scan|title)\/.+\/.+/,homepage:["#","https://allporncomic.com/","https://manytoon.com/","https://mangadistrict.com/"],category:Ge.HENTAI},Mm={name:"MultPorn",url:/https?:\/\/(www\.)?multporn.net\/(comics|hentai_manga)\/.+/,homepage:"https://multporn.net/",language:[Ne.ENGLISH],category:Ge.HENTAI,async run(){const t=/"configUrl":"(.+?)",/.exec(document.head.textContent)?.at(1)?.replaceAll("\\","")??"",e=[...(await fetch(t).then(async n=>n.text()).then(n=>new DOMParser().parseFromString(n,"text/xml"))).querySelectorAll("image")];return{title:document.querySelector("#page-title")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listImages:e.map(n=>n.getAttribute("imageURL")??"")}}},xm={name:"MyHentaiGallery",url:/https?:\/\/(www\.)?myhentaigallery.com\/g\/.+\/\d+/,homepage:"https://www.myhentaigallery.com",language:[Ne.ENGLISH],category:Ge.HENTAI,run(){const t=document.getElementById("js__pagination__next")?.parentElement?.previousElementSibling?.querySelector("a"),e=parseInt(t?.textContent??"",10);return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector(".back-to-gallery a")?.getAttribute("href"),pages:e,prev:"#",next:"#",listPages:Array(e).fill(0).map((n,i)=>window.location.href.replace(/\/\d+$/,`/${i+1}`)),img:".gallery-slide img"}}},Am={j:"jpg",p:"png",w:"webp",g:"gif"},Im={name:"nHentai.net",url:/https?:\/\/(www\.)?nhentai\.net\/g\/.+/,homepage:"https://nhentai.net/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:"#image-container img",async run(){const t=window.location.pathname.split("/")[2],e=document.querySelector(".go-back, .back_btn")?.getAttribute("href")??`/g/${t}/`,n=document.querySelector("title")?.textContent?.split("- Page")[0]?.trim()??"";try{const l=await fetch(`https://nhentai.net/api/gallery/${t}`).then(async d=>d.json());if(l?.media_id&&Array.isArray(l.images?.pages))return{title:l.title?.pretty??l.title?.english??n,series:e,pages:l.images.pages.length,prev:"#",next:"#",listImages:l.images.pages.map((d,u)=>`https://i.nhentai.net/galleries/${l.media_id}/${u+1}.${Am[d.t]||"jpg"}`)}}catch{}try{const l=await fetch("https://nhentai.net/api/v2/config").then(async u=>u.json()),d=await fetch(`https://nhentai.net/api/v2/galleries/${t}`).then(async u=>u.json());if(Array.isArray(d?.pages)&&Array.isArray(l?.image_servers))return{title:n,series:e,pages:d.pages.length,prev:"#",next:"#",listImages:d.pages.map(u=>`${l.image_servers[Math.floor(Math.random()*l.image_servers.length)]}/${u.path}`)}}catch{}try{const l=await fetch(`https://nhentai.net/g/${t}/`).then(async h=>h.text()),d=new DOMParser().parseFromString(l,"text/html"),u=[...d.querySelectorAll("#thumbnail-container .thumb-container")];if(u.length>0){const h=u.map(p=>{const m=p.querySelector("img");return(m?.getAttribute("data-src")??m?.getAttribute("src")??"").replace(/\/\/t(\d*)\.nhentai\.net/,"//i$1.nhentai.net").replace(/t\.([a-zA-Z0-9]+)$/,".$1")}).filter(p=>p.length>0);return{title:d.querySelector("#info h1")?.textContent?.trim()??n,series:e,pages:h.length,prev:"#",next:"#",listImages:h}}}catch{}const i=document.querySelector("#image-container img")?.getAttribute("src")??"",a=i.match(/^(https?:\/\/.*\/galleries\/[^/]+\/)\d+\.([a-zA-Z0-9]+)$/),s=Number(document.querySelector(".num-pages")?.textContent?.trim()??0)||1;return{title:n,series:e,pages:s,prev:"#",next:"#",listImages:a?Array.from({length:s},(l,d)=>`${a[1]}${d+1}.${a[2]}`):[i]}}},Cm={name:"nHentai.to",url:/https?:\/\/(www\.)?nhentai\.to\/g\/\d+\/\d+/,homepage:"https://nhentai.to/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:"#image-container img",async run(){const t=document.querySelector(".back_btn, .go-back")?.getAttribute("href")??window.location.pathname.replace(/\/\d+\/?$/,"/"),e=document.querySelector("#image-container img")?.getAttribute("src")??"",n=Number(document.querySelector(".num-pages")?.textContent?.trim()??0);try{const s=t.startsWith("http")?t:`${window.location.origin}${t}`,l=await fetch(s).then(async h=>h.text()),d=new DOMParser().parseFromString(l,"text/html"),u=[...d.querySelectorAll("#thumbnail-container .thumb-container")];if(u.length>0){const h=u.map(p=>{const m=p.querySelector("img");return(m?.getAttribute("data-src")??m?.getAttribute("src")??"").replace(/t\.([a-zA-Z0-9]+)$/,".$1")}).filter(p=>p.length>0);return{title:d.querySelector("#info h1")?.textContent?.trim()??document.querySelector("title")?.textContent?.split("> Page")[0]?.trim(),series:t,pages:h.length,prev:"#",next:"#",listImages:h}}}catch{}const i=e.match(/^(https?:\/\/.*\/galleries\/[^/]+\/)\d+\.([a-zA-Z0-9]+)$/),a=n||1;return{title:document.querySelector("title")?.textContent?.split("> Page")[0]?.trim(),series:t,pages:a,prev:"#",next:"#",listImages:i?Array.from({length:a},(s,l)=>`${i[1]}${l+1}.${i[2]}`):[e]}}},Om={name:"nHentai.xxx",url:/https?:\/\/(www\.)?nhentai\.xxx\/g\/\d+\/\d+/,homepage:"https://nhentai.xxx/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:"#pages, #fimg, .reader_wrap",run(){const t=document.querySelector("#server_id")?.value??document.querySelector("#load_server")?.value??"",e=document.querySelector("#image_dir")?.value??document.querySelector("#load_dir")?.value??"",n=document.querySelector("#gallery_id")?.value??document.querySelector("#load_id")?.value??"",i=Number(document.querySelector("#pages")?.value??document.querySelector("#load_pages")?.value??document.querySelector(".pages_btn .tp")?.textContent?.trim()??0),a=document.querySelector("#fimg"),s=a?.getAttribute("data-src")??a?.getAttribute("src")??"",l=s.match(/\.([a-zA-Z0-9]+)(?:\?.*)?$/),d=l?l[1]:"webp",u=s?s.replace(/\/\d+\.[a-zA-Z0-9]+(?:\?.*)?$/,""):t&&e&&n?`https://i${t}.nhentaimg.com/${e}/${n}`:"";return{title:document.querySelector("title")?.textContent?.split("- Page")[0]?.trim()??a?.getAttribute("alt")?.replace(/\s*page\s*\d+\s*full.*$/i,"")?.trim(),series:document.querySelector(".back_btn, .go-back")?.getAttribute("href")??window.location.pathname.replace(/\/\d+\/?$/,"/"),pages:i,prev:"#",next:"#",listImages:Array.from({length:i},(h,p)=>`${u}/${p+1}.${d}`)}}},Tm={name:"PornComicsHD",url:/https?:\/\/(www\.)?porncomicshd.com\/es.*/,homepage:"https://porncomicshd.com/es",language:[Ne.SPANISH],category:Ge.HENTAI,waitEle:"app-comic-reader img",async run(){const t=[...document.querySelectorAll("app-comic-reader img")];return{title:document.querySelector("h1")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",lazy:!1,listImages:t.map(e=>e.getAttribute("src")??"")}}},Lm={name:"Pururin",url:/https?:\/\/(www\.)?pururin.me\/(view|read)\/.+\/.+\/.+/,homepage:"https://pururin.me/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitAttr:[".img-viewer img","src"],run(){const t=document.querySelector(".img-viewer img")?.getAttribute("src")??"",e=[...document.querySelectorAll(".img-select option")];return{title:document.querySelector(".title")?.textContent?.trim(),series:document.querySelector(".breadcrumb-item:nth-child(4) a")?.getAttribute("href"),pages:e.length,prev:"#",next:"#",listImages:e.map((n,i)=>t.replace(/\/\d+\./,`/${i+1}.`))}}},Rm={name:"SchaleNetwork",url:/https?:\/\/(www\.)?(niyaniya|shupogaki|hoshino).(moe|one)/,homepage:"https://schale.network/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:"nav select option",async run(){const t=history.state.memo.gallery,e=t.resolution,{base:n,entries:i}=history.state.memo.data,a=i.map(s=>`${n}/${s.path}?w=${e}`);return{title:t.title,series:`/g/${t.id}/${t.key}/`,pages:a.length,prev:"#",next:"#",fetchOptions:{method:"GET",redirect:"follow"},listImages:a}}},$m={name:"Simply-Hentai",url:/https?:\/\/(www\.)?simply-hentai.com\/.+\/page\/.+/,homepage:"https://simply-hentai.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,waitEle:"#__NEXT_DATA__",async run(){const t=JSON.parse(document.querySelector("#__NEXT_DATA__")?.innerHTML??"").props.pageProps.data.pages.map(e=>e.sizes.full);return{title:document.querySelector(".content-headline a")?.textContent?.trim(),series:document.querySelector(".content-headline a")?.getAttribute("href"),pages:t.length,prev:"#",next:"#",listImages:t}}},Pm={name:"TuMangaOnline",url:/https?:\/\/(www\.)?zonatmo\.(com|org|app)\/(viewer|news|view_uploads|reader|library)\/.+/,homepage:"https://zonatmo.org/",language:[Ne.SPANISH],category:Ge.MANGA,run(){const t=[...document.querySelectorAll(".img-container img, .viewer-container img, .content-image, .viewer-image, .img-fluid, .reader-img-wrap img, .viewer-img, #viewer-container img, .viewer-page")],e=[...document.querySelectorAll("div.container:nth-child(4) select#viewer-pages-select option, #viewer-pages-select option, select#chapter-pages option, select#pages option")],n=t.length>1?t.length:e.length;return{title:document.querySelector("title")?.textContent?.trim(),series:(document.querySelector('a[title="Volver"]')??document.querySelector(".breadcrumb-item:nth-child(2) a")??document.querySelector(".book-name a")??document.querySelector(".breadcrumb-item a"))?.getAttribute("href"),pages:n||1,prev:(document.querySelector(".chapter-prev a")??document.querySelector(".prev_page")??document.querySelector("a.prev-chapter")??document.querySelector(".chapter-prev-btn"))?.getAttribute("href"),next:(document.querySelector(".chapter-next a")??document.querySelector(".next_page")??document.querySelector("a.next-chapter")??document.querySelector(".chapter-next-btn"))?.getAttribute("href"),...t.length<=1&&e.length>1?{listPages:Array(e.length).fill(0).map((i,a)=>`${window.location.href.replace(/\/\d+$/,"")}/${a+1}`)}:{listImages:t.map(i=>i.getAttribute("data-src")??i.getAttribute("data-original")??i.getAttribute("src")??"")},img:"#viewer-container img, .viewer-page, .img-container img, .content-image, .viewer-image, .reader-img-wrap img, .viewer-img",before(){if(window.location.pathname.includes("paginated")&&(window.location.pathname=window.location.pathname.replace(/paginated.*/,"cascade")),window.location.pathname.includes("view_uploads")){const i=document.querySelector("a.btn.btn-primary, .btn-primary a, a.btn-block");i&&i.click()}}}}},Dm={...Pm,name:"TMOHentai",url:/https?:\/\/(www\.)?tmohentai\.(com|app)\/(reader|library|view_uploads)\/.+/,homepage:"https://tmohentai.app/",language:[Ne.SPANISH],category:Ge.HENTAI},Bm={name:"Tsumino",url:/https?:\/\/(www\.)?tsumino.com\/Read\/Index\/\d+(\?page=.+)?/,homepage:"https://tsumino.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,async run(){const t=document.querySelector("#image-container")?.getAttribute("data-opt"),e=document.querySelector("#image-container")?.getAttribute("data-cdn")??"",n=`https://www.tsumino.com/Read/Load?q=${t}`,i=await fetch(n).then(async a=>a.json());return{title:document.querySelector("title")?.textContent?.replace(/.+Read/,"").trim(),series:i.reader_start_url,pages:i.reader_page_total,prev:"#",next:"#",listImages:Array(i.reader_page_total).fill(0).map((a,s)=>e.replace("[PAGE]",`${s+1}`))}}},zm={name:["vermangasporno","vercomicsporno"],url:/https?:\/\/(www\.)?(vermangasporno|vercomicsporno).com\/.+/,homepage:["https://vermangasporno.com/","https://vercomicsporno.com/"],language:[Ne.SPANISH],category:Ge.HENTAI,waitEle:".pp-comic-content img",run(){const t=[...document.querySelectorAll(".pp-comic-content img")];return{title:document.querySelector("h1.titl, title")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listImages:t.map(e=>e.getAttribute("data-lazy-src")??e.getAttribute("data-src")??e.getAttribute("src")??"")}}},Nm={name:"wnacg",url:/https?:\/\/(www\.)?wnacg.com\/photos-view-id-.+/,homepage:"https://wnacg.com/",language:[Ne.ENGLISH,Ne.RAW,Ne.CHINESE],category:Ge.HENTAI,run(){const t=[...document.querySelectorAll(".pageselect option")];return{title:document.querySelector(".bread a:last-of-type")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listPages:t.map(e=>window.location.pathname.replace(/\d+/,e.value)),img:"#picarea"}}},Hm={name:"XlecxOne",url:/https?:\/\/(www\.)?xlecx.one\/.+/,homepage:"https://xlecx.one/",language:[Ne.ENGLISH],category:Ge.HENTAI,run(){const t=[...new Set([...document.querySelectorAll("article .page__text img , article #content-2 img")].map(e=>e.getAttribute("data-src")??e.getAttribute("data-srce")??e.closest("a")?.getAttribute("href")??e.getAttribute("src")??""))];return{title:document.querySelector("title")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listImages:t}}},Fm={name:"xyzcomics",url:/https?:\/\/(www\.)?xyzcomics.com\/.+/,homepage:"https://xyzcomics.com/",language:[Ne.ENGLISH],category:Ge.HENTAI,run(){const t=[...document.querySelectorAll(".jig-link")];return{title:document.querySelector(".entry-title")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listImages:t.map(e=>e.getAttribute("href")??"")}}},Gm={name:"Yabai",url:/https?:\/\/(www\.)?yabai.si\/g\/.+\/read/,homepage:"https://yabai.si/",language:[Ne.ENGLISH],category:Ge.HENTAI,async run(){const t=document.querySelectorAll("nav select option").length,e={title:document.querySelector("title")?.textContent?.trim(),series:"../",pages:t,prev:"#",next:"#",listImages:[""],async before(){e.listImages=await h0(()=>{const n=document.querySelector("select option");n&&(n.selected=!0),document.querySelector("select")?.dispatchEvent(new Event("change"))},t,'button[title="Next"]',"h1 + div","img.mx-auto","src")}};return e}},Wm=[Qp,em,tm,rm,Xp,nm,om,im,am,sm,lm,cm,dm,pm,mm,gm,vm,bm,wm,_m,ym,km,Mm,xm,Im,Cm,Om,Jp,Tm,Lm,Rm,$m,Dm,Op,Bm,zm,Nm,Hm,Fm,Gm,Sm];async function go(t,e,n,i){if(t!==void 0){xe(n);const a=await e(t);xe(i,a)}}async function Um(t){await go(t.waitAttr,e=>d0(e?.[0],e?.[1]),`Waiting for Attribute ${t.waitAttr?.[1]} of ${t.waitAttr?.[0]}`,`Found Attribute ${t.waitAttr?.[1]} of ${t.waitAttr?.[0]} =`),await go(t.waitEle,jp,`Waiting for Element ${t.waitEle}`,"Found Element"),await go(t.waitVar,u0,`Waiting for Variable ${t.waitVar}`,"Found Variable"),await go(t.waitFunc,al,`Waiting to pass Function check ${t.waitFunc}`,"Found Function check"),await go(t.waitTime,e=>new Promise(n=>setTimeout(n,e)),`Waiting for ${t.waitTime} milliseconds`,"Continuing after timer")}var ir=[],vo=0,ri=null,sl=4,va=globalThis.nanostoresGlobal||={epoch:0},Vm=()=>{let t,e;for(;vo<ir.length;){e=vo,vo+=sl;let n=ri?.get(ir[e]);if(n){if(!n.has(ir[e+1]))continue;n.clear()}try{ir[e](ir[e+1].value,ir[e+2],ir[e+3])}catch(i){t=i}}if(ir.length=vo=0,t)throw t},g0=t=>{let e=[],n={eq:Object.is,get(){return n.lc||n.listen(()=>{})(),n.value},init:t,lc:0,listen(i){return n.lc=e.push(i),()=>{ri?.get(i)?.delete(n);for(let s=vo;s<ir.length;)ir[s]===i&&ir[s+1]===n?ir.splice(s,sl):s+=sl;let a=e.indexOf(i);~a&&(e.splice(a,1),--n.lc||n.off())}},notify(i,a){va.epoch++;let s=!ir.length&&!ri;for(let l of e){if(ri){let d=ri.get(l);if(d||ri.set(l,d=new Set),d.has(n))continue;d.add(n)}ir.push(l,n,i,ri?void 0:a)}s&&Vm()},off(){},set(i){let a=n.value;n.eq(a,i)||(n.value=i,n.notify(a))},subscribe(i){let a=n.listen(i);return i(n.value),a},value:t};return n},Zm=5,ba=6,wa=10,jm=(t,e,n,i)=>(t.events=t.events||{},t.events[n+wa]||(t.events[n+wa]=i(a=>{t.events[n].reduceRight((s,l)=>(l(s),s),{shared:{},...a})})),t.events[n]=t.events[n]||[],t.events[n].push(e),()=>{let a=t.events[n],s=a.indexOf(e);~s&&(a.splice(s,1),a.length||(t.events[n+wa](),delete t.events[n+wa]))}),qm=1e3,Km=(t,e)=>jm(t,i=>{let a=e(i);a&&t.events[ba].push(a)},Zm,i=>{let a=t.listen;t.listen=(...l)=>(!t.lc&&!t.active&&(t.active=!0,i()),a(...l));let s=t.off;return t.events[ba]=[],t.off=()=>{s(),setTimeout(()=>{if(t.active&&!t.lc){t.active=!1;for(let l of t.events[ba])l();t.events[ba]=[]}},qm)},()=>{t.listen=a,t.off=s}}),Ym=(t,e,n)=>{Array.isArray(t)||(t=[t]);let i,a,s=()=>{if(a===va.epoch)return;a=va.epoch;let p=t.map(m=>m.get());if(!i?.every((m,v)=>t[v].eq(m,p[v]))){i=p;let m=e(...p);m&&m.then&&m.t?m.then(v=>{i===p&&l.set(v)}):(l.set(m),a=va.epoch)}},l=g0(),d=l.get;l.get=()=>(s(),d());let u,h=n?()=>{clearTimeout(u),u=setTimeout(s)}:s;return Km(l,()=>{let p=t.map(m=>m.listen(h));return s(),()=>{for(let m of p)m()}}),l},Xm=(t,e)=>Ym(t,e),v0=(t={})=>{let e=g0(t);return e.eqKey=Object.is,e.setKey=function(n,i){let a=e.value;typeof i>"u"&&n in e.value?(e.value={...e.value},delete e.value[n],e.notify(a,n)):e.eqKey(e.value[n],i,n)||(e.value={...e.value,[n]:i},e.notify(a,n))},e},ll=globalThis,b0=t=>t,_a=ll.trustedTypes,w0=_a?_a.createPolicy("lit-html",{createHTML:t=>t}):void 0,cl="$lit$",fn=`lit$${Math.random().toFixed(9).slice(2)}$`,dl="?"+fn,Jm=`<${dl}>`,ni=document,bo=()=>ni.createComment(""),wo=t=>t===null||typeof t!="object"&&typeof t!="function",ul=Array.isArray,_0=t=>ul(t)||typeof t?.[Symbol.iterator]=="function",hl=`[ 	
\f\r]`,_o=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,y0=/-->/g,k0=/>/g,ii=RegExp(`>|${hl}(?:([^\\s"'>=/]+)(${hl}*=${hl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),E0=/'/g,S0=/"/g,M0=/^(?:script|style|textarea|title)$/i,fl=t=>(e,...n)=>({_$litType$:t,strings:e,values:n}),ie=fl(1),eA=fl(2),tA=fl(3),pn=Symbol.for("lit-noChange"),We=Symbol.for("lit-nothing"),x0=new WeakMap,oi=ni.createTreeWalker(ni,129);function A0(t,e){if(!ul(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return w0!==void 0?w0.createHTML(e):e}var I0=(t,e)=>{const n=t.length-1,i=[];let a,s=e===2?"<svg>":e===3?"<math>":"",l=_o;for(let d=0;d<n;d++){const u=t[d];let h,p,m=-1,v=0;for(;v<u.length&&(l.lastIndex=v,p=l.exec(u),p!==null);)v=l.lastIndex,l===_o?p[1]==="!--"?l=y0:p[1]!==void 0?l=k0:p[2]!==void 0?(M0.test(p[2])&&(a=RegExp("</"+p[2],"g")),l=ii):p[3]!==void 0&&(l=ii):l===ii?p[0]===">"?(l=a??_o,m=-1):p[1]===void 0?m=-2:(m=l.lastIndex-p[2].length,h=p[1],l=p[3]===void 0?ii:p[3]==='"'?S0:E0):l===S0||l===E0?l=ii:l===y0||l===k0?l=_o:(l=ii,a=void 0);const y=l===ii&&t[d+1].startsWith("/>")?" ":"";s+=l===_o?u+Jm:m>=0?(i.push(h),u.slice(0,m)+cl+u.slice(m)+fn+y):u+fn+(m===-2?d:y)}return[A0(t,s+(t[n]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},pl=class bp{constructor({strings:e,_$litType$:n},i){let a;this.parts=[];let s=0,l=0;const d=e.length-1,u=this.parts,[h,p]=I0(e,n);if(this.el=bp.createElement(h,i),oi.currentNode=this.el.content,n===2||n===3){const m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(a=oi.nextNode())!==null&&u.length<d;){if(a.nodeType===1){if(a.hasAttributes())for(const m of a.getAttributeNames())if(m.endsWith(cl)){const v=p[l++],y=a.getAttribute(m).split(fn),g=/([.?@])?(.*)/.exec(v);u.push({type:1,index:s,name:g[2],strings:y,ctor:g[1]==="."?O0:g[1]==="?"?T0:g[1]==="@"?L0:yo}),a.removeAttribute(m)}else m.startsWith(fn)&&(u.push({type:6,index:s}),a.removeAttribute(m));if(M0.test(a.tagName)){const m=a.textContent.split(fn),v=m.length-1;if(v>0){a.textContent=_a?_a.emptyScript:"";for(let y=0;y<v;y++)a.append(m[y],bo()),oi.nextNode(),u.push({type:2,index:++s});a.append(m[v],bo())}}}else if(a.nodeType===8)if(a.data===dl)u.push({type:2,index:s});else{let m=-1;for(;(m=a.data.indexOf(fn,m+1))!==-1;)u.push({type:7,index:s}),m+=fn.length-1}s++}}static createElement(e,n){const i=ni.createElement("template");return i.innerHTML=e,i}};function ai(t,e,n=t,i){if(e===pn)return e;let a=i!==void 0?n._$Co?.[i]:n._$Cl;const s=wo(e)?void 0:e._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),s===void 0?a=void 0:(a=new s(t),a._$AT(t,n,i)),i!==void 0?(n._$Co??=[])[i]=a:n._$Cl=a),a!==void 0&&(e=ai(t,a._$AS(t,e.values),a,i)),e}var C0=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:n}=this._$AD,i=(t?.creationScope??ni).importNode(e,!0);oi.currentNode=i;let a=oi.nextNode(),s=0,l=0,d=n[0];for(;d!==void 0;){if(s===d.index){let u;d.type===2?u=new ya(a,a.nextSibling,this,t):d.type===1?u=new d.ctor(a,d.name,d.strings,this,t):d.type===6&&(u=new R0(a,this,t)),this._$AV.push(u),d=n[++l]}s!==d?.index&&(a=oi.nextNode(),s++)}return oi.currentNode=ni,i}p(t){let e=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},ya=class wp{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,n,i,a){this.type=2,this._$AH=We,this._$AN=void 0,this._$AA=e,this._$AB=n,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const n=this._$AM;return n!==void 0&&e?.nodeType===11&&(e=n.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,n=this){e=ai(this,e,n),wo(e)?e===We||e==null||e===""?(this._$AH!==We&&this._$AR(),this._$AH=We):e!==this._$AH&&e!==pn&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):_0(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==We&&wo(this._$AH)?this._$AA.nextSibling.data=e:this.T(ni.createTextNode(e)),this._$AH=e}$(e){const{values:n,_$litType$:i}=e,a=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=pl.createElement(A0(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(n);else{const s=new C0(a,this),l=s.u(this.options);s.p(n),this.T(l),this._$AH=s}}_$AC(e){let n=x0.get(e.strings);return n===void 0&&x0.set(e.strings,n=new pl(e)),n}k(e){ul(this._$AH)||(this._$AH=[],this._$AR());const n=this._$AH;let i,a=0;for(const s of e)a===n.length?n.push(i=new wp(this.O(bo()),this.O(bo()),this,this.options)):i=n[a],i._$AI(s),a++;a<n.length&&(this._$AR(i&&i._$AB.nextSibling,a),n.length=a)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){const i=b0(e).nextSibling;b0(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},yo=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,i,a){this.type=1,this._$AH=We,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=We}_$AI(t,e=this,n,i){const a=this.strings;let s=!1;if(a===void 0)t=ai(this,t,e,0),s=!wo(t)||t!==this._$AH&&t!==pn,s&&(this._$AH=t);else{const l=t;let d,u;for(t=a[0],d=0;d<a.length-1;d++)u=ai(this,l[n+d],e,d),u===pn&&(u=this._$AH[d]),s||=!wo(u)||u!==this._$AH[d],u===We?t=We:t!==We&&(t+=(u??"")+a[d+1]),this._$AH[d]=u}s&&!i&&this.j(t)}j(t){t===We?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},O0=class extends yo{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===We?void 0:t}},T0=class extends yo{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==We)}},L0=class extends yo{constructor(t,e,n,i,a){super(t,e,n,i,a),this.type=5}_$AI(t,e=this){if((t=ai(this,t,e,0)??We)===pn)return;const n=this._$AH,i=t===We&&n!==We||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,a=t!==We&&(n===We||i);i&&this.element.removeEventListener(this.name,this,n),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},R0=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){ai(this,t)}},Qm={M:cl,P:fn,A:dl,C:1,L:I0,R:C0,D:_0,V:ai,I:ya,H:yo,N:T0,U:L0,B:O0,F:R0};(0,ll.litHtmlPolyfillSupport)?.(pl,ya),(ll.litHtmlVersions??=[]).push("3.3.3");var eg=(t,e,n)=>{const i=n?.renderBefore??e;let a=i._$litPart$;if(a===void 0){const s=n?.renderBefore??null;i._$litPart$=a=new ya(e.insertBefore(bo(),s),s,void 0,n??{})}return a._$AI(t),a},{I:tg}=Qm,$0=t=>t,rA=t=>t===null||typeof t!="object"&&typeof t!="function",nA={HTML:1,SVG:2,MATHML:3},iA=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e,oA=t=>t?._$litType$?.h!=null,aA=t=>t?._$litDirective$!==void 0,sA=t=>t?._$litDirective$,rg=t=>t.strings===void 0,P0=()=>document.createComment(""),lA=(t,e,n)=>{const i=t._$AA.parentNode,a=e===void 0?t._$AB:e._$AA;if(n===void 0){const s=i.insertBefore(P0(),a),l=i.insertBefore(P0(),a);n=new tg(s,l,t,t.options)}else{const s=n._$AB.nextSibling,l=n._$AM,d=l!==t;if(d){let u;n._$AQ?.(t),n._$AM=t,n._$AP!==void 0&&(u=t._$AU)!==l._$AU&&n._$AP(u)}if(s!==a||d){let u=n._$AA;for(;u!==s;){const h=$0(u).nextSibling;$0(i).insertBefore(u,a),u=h}}}return n},cA=(t,e,n=t)=>(t._$AI(e,n),t),ng={},dA=(t,e=ng)=>t._$AH=e,uA=t=>t._$AH,hA=t=>{t._$AR(),t._$AA.remove()},fA=t=>{t._$AR()},ka={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ko=t=>(...e)=>({_$litDirective$:t,values:e}),Ea=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},Eo=(t,e)=>{const n=t._$AN;if(n===void 0)return!1;for(const i of n)i._$AO?.(e,!1),Eo(i,e);return!0},Sa=t=>{let e,n;do{if((e=t._$AM)===void 0)break;n=e._$AN,n.delete(t),t=e}while(n?.size===0)},D0=t=>{for(let e;e=t._$AM;t=e){let n=e._$AN;if(n===void 0)e._$AN=n=new Set;else if(n.has(t))break;n.add(t),ag(e)}};function ig(t){this._$AN!==void 0?(Sa(this),this._$AM=t,D0(this)):this._$AM=t}function og(t,e=!1,n=0){const i=this._$AH,a=this._$AN;if(a!==void 0&&a.size!==0)if(e)if(Array.isArray(i))for(let s=n;s<i.length;s++)Eo(i[s],!1),Sa(i[s]);else i!=null&&(Eo(i,!1),Sa(i));else Eo(this,t)}var ag=t=>{t.type==ka.CHILD&&(t._$AP??=og,t._$AQ??=ig)},sg=class extends Ea{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,n){super._$AT(t,e,n),D0(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Eo(this,t),Sa(this))}setValue(t){if(rg(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},ml=()=>new lg,lg=class{},gl=new WeakMap,vl=ko(class extends sg{render(t){return We}update(t,[e]){const n=e!==this.G;return n&&this.rt(void 0),(n||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),We}rt(t){if(this.G!==void 0)if(this.isConnected||(t=void 0),typeof this.G=="function"){const e=this.ht??globalThis;let n=gl.get(e);n===void 0&&(n=new WeakMap,gl.set(e,n)),n.get(this.G)!==void 0&&this.G.call(this.ht,void 0),n.set(this.G,t),t!==void 0&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return typeof this.G=="function"?gl.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),cg={ID:"de_DE",NAME:"Deutsch",STARTING:"Starte Manga OnlineViewer",RESUME:"Fortsetzen ab Seite ",WAITING:"Bitte warten, 3 Sekunden...",CHOOSE_BEGINNING:"Wähle die Startseite:",BUTTON_START:"Manga OnlineViewer starten",SETTINGS:"Einstellungen",LANGUAGE:"Sprache",COLOR_SCHEME:"Farbschema",THEME:"Design",THEME_COLOR:"Farbe",THEME_HUE:"Farbton",THEME_SHADE:"Schattierung",DEFAULT_LOAD_MODE:"Standard-Lademodus",DEVICE_MODE:"Gerätemodus",DEVICE_MODE_AUTO:"Automatisch",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Mobil",LOAD_MODE_NORMAL:"Normal (3 Sek. warten)",LOAD_MODE_ALWAYS:"Immer (sofort)",LOAD_MODE_NEVER:"Nie (manuell)",LOAD_SPEED:"Ladegeschwindigkeit",DEFAULT_ZOOM:"Standard-Zoom (zwischen 5 und 200)",DEFAULT_ZOOM_MODE:"Standard-Zoommodus",MINIMUM_ZOOM:"Minimaler Zoom relativ zur Bildschirmbreite (zwischen 30 und 100)",ZOOM_STEP:"Zoom-Schrittgröße (zwischen 5 und 50)",DEFAULT_VIEW_MODE:"Standard-Ansichtsmodus",VIEW_MODE_VERTICAL:"Vertikal",VIEW_MODE_LEFT:"Horizontal - Links nach Rechts",VIEW_MODE_RIGHT:"Horizontal - Rechts nach Links",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Buch - Links nach Rechts",VIEW_MODE_MANGA:"Manga - Rechts nach Links",VIEW_MODE_GALLERY:"Galerie",FIT_WIDTH_OVERSIZED:"Breite anpassen bei Übergröße",SHOW_THUMBNAILS:"Miniaturansichten anzeigen",HIDE_CONTROLS:"Seitensteuerung immer ausblenden",HEADER_TYPE:"Kopfbereichstyp ändern",HEADER_HOVER:"Hover",HEADER_SCROLL:"Scrollen",HEADER_CLICK:"Klicken",HEADER_FIXED:"Fixiert",HEADER_SIMPLE:"Einfach",BUTTON_DOWNLOAD:"Herunterladen",DOWNLOAD_ZIP:"Zip-Datei herunterladen",DOWNLOAD_IMAGES:"Bilder automatisch als Zip herunterladen",DOWNLOAD_PROGRESS:"Herunterladen: ##num## von ##total##",GENERATING_ZIP:"Zip-Datei wird erstellt...",DOWNLOAD_INCOMPLETE:"Download unvollständig",DOWNLOAD_INCOMPLETE_MESSAGE:"Einige Seiten konnten nicht heruntergeladen werden und wurden übersprungen. Eine Liste der fehlgeschlagenen Seiten wurde der ZIP-Datei hinzugefügt.",BUTTON_NEXT:"Weiter",NEXT_CHAPTER:"Nächstes Kapitel",BUTTON_PREVIOUS:"Zurück",PREVIOUS_CHAPTER:"Vorheriges Kapitel",BOOKMARKS:"Lesezeichen",BOOKMARK:"Lesezeichen",BOOKMARK_REMOVED:"Lesezeichen entfernt",BOOKMARK_SAVED:"Lesezeichen gespeichert",BOOKMARK_MESSAGE:"Beim nächsten Öffnen dieses Kapitels wird ab fortgesetzt: Seite ##num## (Nur EINMAL pro Lesezeichen)",KEYBINDINGS:"Tastenkürzel",EDIT_KEYBINDS:"Tastenkürzel bearbeiten",SAVE_KEYBINDS:"Tastenkürzel speichern",BUTTON_EDIT:"Bearbeiten",BUTTON_SAVE:"Speichern",KEYBIND_RULES:`
    <h3>Unterstützte Tasten</h3>
    Erlaubte Modifikatoren: shift, option, alt, ctrl, control, command. <br/>
    Spezielle Tasten: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Beispiele: <kbd>a</kbd>, <kbd>ctrl+a</kbd>, <kbd>shift+a</kbd>, <kbd>num_2</kbd>, <kbd>2</kbd>
  `,ATTENTION:"Achtung",WARNING:"Warnung",BUTTON_RESET_SETTINGS:"Einstellungen zurücksetzen(Reset Settings)",SETTINGS_RESET:"Die Einstellungen wurden zurückgesetzt, bitte Seite neu laden",LANGUAGE_CHANGED:"Die Sprache wurde geändert, bitte Seite neu laden",AUTO_DOWNLOAD:"Beim nächsten Laden eines Kapitels wirst du automatisch gefragt, ob du speichern möchtest",LAZY_LOAD:"Lazy Load ist mit Zip-Download nicht kompatibel, mit dieser Einstellung kannst du nicht herunterladen.<br/> Empfehlung: <span style='color:red;font-weight:bold'>Miniaturansichten deaktivieren</span> um Bandbreite/Speicher zu sparen.",LAZY_LOAD_IMAGES_ENABLE:"Lazy Load Bilder aktivieren",LAZY_LOAD_IMAGES:"Lazy Start ab Seite (zwischen 5 und 100)",RETURN_CHAPTER_LIST:"Zur Kapitelübersicht zurückkehren",PAGES_LOADED:"Seiten geladen",GO_TO_PAGE:"Gehe zu Seite",ENLARGE:"Vergrößern",RESTORE:"Wiederherstellen",REDUCE:"Wiederherstellen",FIT_WIDTH:"Breite anpassen",FIT_HEIGHT:"Höhe anpassen",PERCENT:"Prozent",TOGGLE_CONTROLS:"Seitensteuerung umschalten",ZOOM_IN:"Hineinzoomen",ZOOM_OUT:"Herauszoomen",ZOOM_RESET:"Zoom zurücksetzen",ZOOM_WIDTH:"Auf Breite zoomen",ZOOM_HEIGHT:"Auf Höhe zoomen",HIDE:"Ausblenden",RELOAD:"Neu laden",SLOWLY:"Langsam",NORMAL:"Normal",FAST:"Schnell",EXTREME:"Extrem",ALL_PAGES:"Alle Seiten",SPEED_WARNING:"Ladegeschwindigkeit zu hoch",SPEED_WARNING_MESSAGE:"Diese Geschwindigkeit wird nicht empfohlen.<br/> Sie kann einige Server überlasten oder deine IP als DDoS-Angreifer markieren.<br/> Bitte mit Vorsicht verwenden!",SCROLL_UP:"Nach oben scrollen",SCROLL_DOWN:"Nach unten scrollen",CLOSE:"Schließen",CANCEL:"Abbrechen",LIST_EMPTY:"Liste leer",SCROLL_START:"Auto-Scroll umschalten",INCREASE_SPEED:"Scrollgeschwindigkeit erhöhen",DECREASE_SPEED:"Scrollgeschwindigkeit verringern",AUTO_SCROLL_HEIGHT:"Auto-Scroll-Geschwindigkeit in Pixel",VERTICAL_SEPARATOR:"Vertikale Trenner anzeigen",END:"Ende",SCOPE:"Bereich",GLOBAL:"Global",GENERAL:"Allgemein",LOADING:"Lädt",ZOOM:"Zoom",OTHERS:"Sonstiges",NAVBAR_TYPE:"Navigationsleistentyp ändern",NAVBAR_BOTTOM:"Unten",NAVBAR_LEFT:"Links",NAVBAR_RIGHT:"Rechts",NAVBAR_DISABLED:"Deaktiviert",PAGINATION_TYPE:"Paginierungstyp",PAGINATION_DISABLED:"Deaktiviert",PAGINATION_SLIDER:"Schieberegler",PAGINATION_ARROWS:"Seitenpfeile",PAGINATION_BOTH:"Beides",FILE_MENU:"Hauptmenü",VIEW_MENU:"Menü „Ansicht“",ZOOM_MENU:"Zoom-Menü",DOUBLE_PAGE:"Doppelseite umschalten",CHOOSE_FILE:"Datei auswählen",NO_FILES_SELECTED:"Keine Dateien ausgewählt"},dg={ID:"en_US",NAME:"English (US)",STARTING:"Starting Manga OnlineViewer",RESUME:"Resuming reading from Page ",WAITING:"Please wait, 3 seconds...",CHOOSE_BEGINNING:"Choose the Page to start from:",BUTTON_START:"Start Manga OnlineViewer",SETTINGS:"Settings",LANGUAGE:"Language",COLOR_SCHEME:"Color Scheme",THEME:"Theme",THEME_COLOR:"Color",THEME_HUE:"Color Hue",THEME_SHADE:"Color Shade",DEFAULT_LOAD_MODE:"Default Load Mode",DEVICE_MODE:"Device Mode",DEVICE_MODE_AUTO:"Auto",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Mobile",LOAD_MODE_NORMAL:"Normal(Wait 3 sec)",LOAD_MODE_ALWAYS:"Always(Immediately)",LOAD_MODE_NEVER:"Never(Manually)",LOAD_SPEED:"Load Speed",DEFAULT_ZOOM:"Default Zoom (between 5 and 200)",DEFAULT_ZOOM_MODE:"Default Zoom Mode",MINIMUM_ZOOM:"Minimum Zoom relative to the width of screen (between 30 and 100)",ZOOM_STEP:"Zoom Change Step (between 5 and 50)",DEFAULT_VIEW_MODE:"Default View Mode",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Left to Right",VIEW_MODE_RIGHT:"Horizontal - Right to Left",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Book - Left to Right",VIEW_MODE_MANGA:"Manga - Right to Left",VIEW_MODE_GALLERY:"Gallery",FIT_WIDTH_OVERSIZED:"Fit Width if Oversized",SHOW_THUMBNAILS:"Show Thumbnails",HIDE_CONTROLS:"Always Hide Page Controls",HEADER_TYPE:"Change Header Type",HEADER_HOVER:"Hover",HEADER_SCROLL:"Scroll",HEADER_CLICK:"Click",HEADER_FIXED:"Fixed",HEADER_SIMPLE:"Simple",BUTTON_DOWNLOAD:"Download",DOWNLOAD_ZIP:"Download Zip file",DOWNLOAD_IMAGES:"Download Images as Zip Automatically",DOWNLOAD_PROGRESS:"Downloading: ##num## of ##total##",GENERATING_ZIP:"Generating Zip file...",DOWNLOAD_INCOMPLETE:"Download Incomplete",DOWNLOAD_INCOMPLETE_MESSAGE:"Some pages failed to download and were skipped. A list of failed pages has been added to the ZIP file.",BUTTON_NEXT:"Next",NEXT_CHAPTER:"Next Chapter",BUTTON_PREVIOUS:"Previous",PREVIOUS_CHAPTER:"Previous Chapter",BOOKMARKS:"Bookmarks",BOOKMARK:"Bookmark",BOOKMARK_REMOVED:"Bookmark Removed",BOOKMARK_SAVED:"Bookmark Saved",BOOKMARK_MESSAGE:"Next time you open this chapter it will resume from: Page ##num## (Only ONCE per Bookmark)",KEYBINDINGS:"Keybindings",EDIT_KEYBINDS:"Edit KeyBindings",SAVE_KEYBINDS:"Save KeyBindings",BUTTON_EDIT:"Edit",BUTTON_SAVE:"Save",KEYBIND_RULES:`
    <h3>Supported Keys</h3>
    Allowed modifiers: shift, option, alt, ctrl, control, command. <br/>
    Special keys: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Examples: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Attention",WARNING:"Warning",BUTTON_RESET_SETTINGS:"Reset Settings",SETTINGS_RESET:"Settings have been reset, reload the page to take effect",LANGUAGE_CHANGED:"Language has been changed, reload the page to take effect",AUTO_DOWNLOAD:"Next time a chapter finish loading you will be prompted to save automatically",LAZY_LOAD:"Lazy load is incompatible with zip download, you will not be able to download with this setting ON.<br/> Suggestion: <span style='color:red;font-weight:bold'>Disable Thumbnails</span> to save Bandwidth/Memory.",LAZY_LOAD_IMAGES_ENABLE:"Enable Lazy Load Images",LAZY_LOAD_IMAGES:"Lazy Start From Page (between 5 and 100)",RETURN_CHAPTER_LIST:"Return to Chapter List",PAGES_LOADED:"Pages Loaded",GO_TO_PAGE:"Go to Page",ENLARGE:"Enlarge",RESTORE:"Restore",REDUCE:"Reduce",FIT_WIDTH:"Fit Width",FIT_HEIGHT:"Fit Height",PERCENT:"Percent",TOGGLE_CONTROLS:"Toggle page controls",ZOOM_IN:"Zoom In",ZOOM_OUT:"Zoom Out",ZOOM_RESET:"Zoom Reset",ZOOM_WIDTH:"Zoom to Width",ZOOM_HEIGHT:"Zoom to Height",HIDE:"Hide",RELOAD:"Reload",SLOWLY:"Slowly",NORMAL:"Normal",FAST:"Fast",EXTREME:"Extreme",ALL_PAGES:"All Pages",SPEED_WARNING:"Loading Speed too High",SPEED_WARNING_MESSAGE:"This speed is not recommended.<br/> It may hurt some servers or get your IP marked as DDoS attacker.<br/> Please use with caution!",SCROLL_UP:"Scroll Up",SCROLL_DOWN:"Scroll Down",CLOSE:"Close",CANCEL:"Cancel",LIST_EMPTY:"List Empty",SCROLL_START:"Toggle Auto Scroll",INCREASE_SPEED:"Increase Scroll Speed",DECREASE_SPEED:"Decrease Scroll Speed",AUTO_SCROLL_HEIGHT:"Auto Scroll Speed in Pixels",VERTICAL_SEPARATOR:"Show Vertical Separators",END:"End",SCOPE:"Scope",GLOBAL:"Global",GENERAL:"General",LOADING:"Loading",ZOOM:"Zoom",OTHERS:"Others",NAVBAR_TYPE:"Change Navbar Type",NAVBAR_BOTTOM:"Bottom",NAVBAR_LEFT:"Left",NAVBAR_RIGHT:"Right",NAVBAR_DISABLED:"Disabled",PAGINATION_TYPE:"Pagination Type",PAGINATION_DISABLED:"Disabled",PAGINATION_SLIDER:"Slider",PAGINATION_ARROWS:"Side Arrows",PAGINATION_BOTH:"Both",FILE_MENU:"Main Menu",VIEW_MENU:"View Menu",ZOOM_MENU:"Zoom Menu",DOUBLE_PAGE:"Toggle Double Page",CHOOSE_FILE:"Choose File",NO_FILES_SELECTED:"No files selected"},ug={ID:"es_ES",NAME:"Español (ES)",STARTING:"Iniciando Manga OnlineViewer",RESUME:"Continuando lectura desde la Página ",WAITING:"Por favor espere, 3 segundos...",CHOOSE_BEGINNING:"Elija la página en la que comenzar:",BUTTON_START:"Iniciar Manga OnlineViewer",SETTINGS:"Ajustes",LANGUAGE:"Idioma",COLOR_SCHEME:"Esquema de color",THEME:"Tema",THEME_COLOR:"Color",THEME_HUE:"Matiz del color",THEME_SHADE:"Saturación del color",DEFAULT_LOAD_MODE:"Modo de carga por defecto",DEVICE_MODE:"Modo de dispositivo",DEVICE_MODE_AUTO:"Automático",DEVICE_MODE_DESKTOP:"Escritorio",DEVICE_MODE_TABLET:"Tableta",DEVICE_MODE_MOBILE:"Móvil",LOAD_MODE_NORMAL:"Normal (Espera 3s)",LOAD_MODE_ALWAYS:"Siempre (Inmediatamente)",LOAD_MODE_NEVER:"Nunca (Manualmente)",LOAD_SPEED:"Velocidad carga",DEFAULT_ZOOM:"Zoom por defecto (entre 5 y 200)",DEFAULT_ZOOM_MODE:"Modo de zoom por defecto",MINIMUM_ZOOM:"Zoom mínimo relativo al ancho de la pantalla",ZOOM_STEP:"Paso entre cambios de zoom (entre 5 y 50)",DEFAULT_VIEW_MODE:"Modo de visualización por defecto",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Izquierda a derecha",VIEW_MODE_RIGHT:"Horizontal - Derecha a izquierda",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Libro - Izquierda a derecha",VIEW_MODE_MANGA:"Manga - Derecha a izquierda",VIEW_MODE_GALLERY:"Galería",FIT_WIDTH_OVERSIZED:"Ajustar ancho si es demasiado grande",SHOW_THUMBNAILS:"Mostrar miniaturas",HIDE_CONTROLS:"Ocultar siempre la barra de controles",HEADER_TYPE:"Cambiar tipo de cabecera",HEADER_HOVER:"Pasar por encima",HEADER_SCROLL:"Desplazamiento",HEADER_CLICK:"Hacer click",HEADER_FIXED:"Fijo",HEADER_SIMPLE:"Sencillo",BUTTON_DOWNLOAD:"Descargar",DOWNLOAD_ZIP:"Descargar fichero Zip",DOWNLOAD_IMAGES:"Autodescargar imágenes como Zip",DOWNLOAD_PROGRESS:"Descargando: ##num## de ##total##",GENERATING_ZIP:"Generando archivo Zip...",DOWNLOAD_INCOMPLETE:"Descarga Incompleta",DOWNLOAD_INCOMPLETE_MESSAGE:"Algunas páginas no se pudieron descargar y se saltaron. Se ha añadido una lista de páginas fallidas al archivo ZIP.",BUTTON_NEXT:"Siguiente",NEXT_CHAPTER:"Siguiente capítulo",BUTTON_PREVIOUS:"Anterior",PREVIOUS_CHAPTER:"Capítulo anterior",BOOKMARKS:"Marcadores",BOOKMARK:"Marcador",BOOKMARK_REMOVED:"Marcador eliminado",BOOKMARK_SAVED:"Marcador guardado",BOOKMARK_MESSAGE:"La próxima vez que abra este capítulo, continuará desde la página ##num## (Sólo UNA VEZ por Marcador)",KEYBINDINGS:"Atajos de teclado",EDIT_KEYBINDS:"Editar atajos",SAVE_KEYBINDS:"Guardar atajos",BUTTON_EDIT:"Editar",BUTTON_SAVE:"Guardar",KEYBIND_RULES:`
    <h3>Teclas soportadas</h3>
    Modificadores permitidos: shift, option, alt, ctrl, control, command. <br/>
    Teclas especiales: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Ejemplos: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Atención",WARNING:"Alerta",BUTTON_RESET_SETTINGS:"Reiniciar ajustes(Reset Settings)",SETTINGS_RESET:"Se han restablecido los ajustes, vuelve a cargar la página para que surta efecto",LANGUAGE_CHANGED:"Se ha cambiado el idioma, vuelve a cargar la página para que surta efecto",AUTO_DOWNLOAD:"La próxima vez que termine de cargarse un capítulo, se le pedirá que guarde automáticamente",LAZY_LOAD:"La carga diferida es incompatible con la descarga zip, no podrá descargar con este ajuste activado.<br/> Sugerencia: <span style='color:red;font-weight:bold'>Desactivar miniaturas</span> para ahorrar Ancho de banda/Memoria.",LAZY_LOAD_IMAGES_ENABLE:"Habilitar carga de imágenes diferida",LAZY_LOAD_IMAGES:"Empezar carga diferida a partir de la página (entre 5 y 100)",RETURN_CHAPTER_LIST:"Regresar a la lista de capítulos",PAGES_LOADED:"Páginas cargadas",GO_TO_PAGE:"Ir a página",ENLARGE:"Agrandar",RESTORE:"Restaurar",REDUCE:"Reducir",FIT_WIDTH:"Ajustar al ancho",FIT_HEIGHT:"Ajustar al alto",PERCENT:"Porcentual",TOGGLE_CONTROLS:"Alternar controles de página",ZOOM_IN:"Acercar",ZOOM_OUT:"Alejar",ZOOM_RESET:"Restablecer zoom",ZOOM_WIDTH:"Zoom al ancho",ZOOM_HEIGHT:"Zoom al alto",HIDE:"Ocultar",RELOAD:"Recargar",SLOWLY:"Lento",NORMAL:"Normal",FAST:"Rápido",EXTREME:"Extremo",ALL_PAGES:"Todas las páginas",SPEED_WARNING:"Velocidad de carga muy alta",SPEED_WARNING_MESSAGE:"No se recomienda esta velocidad.<br/> Puede dañar algunos servidores o marcar su IP como atacante DDoS.<br/> ¡Utilícelo con precaución!",SCROLL_UP:"Desplazar arriba",SCROLL_DOWN:"Desplazarse hacia abajo",CLOSE:"Cerrar",CANCEL:"Cancelar",LIST_EMPTY:"Lista vacía",SCROLL_START:"Alternar desplazamiento automático",INCREASE_SPEED:"Aumentar la velocidad de desplazamiento",DECREASE_SPEED:"Disminuir la velocidad de desplazamiento",AUTO_SCROLL_HEIGHT:"Velocidad de desplazamiento automático en píxeles",VERTICAL_SEPARATOR:"Mostrar separadores verticales",END:"Fin",SCOPE:"Alcance",GLOBAL:"Global",GENERAL:"General",LOADING:"Carga",ZOOM:"Zoom",OTHERS:"Otros",NAVBAR_TYPE:"Cambiar el tipo de barra de navegación",NAVBAR_BOTTOM:"Abajo",NAVBAR_LEFT:"Izquierda",NAVBAR_RIGHT:"Derecha",NAVBAR_DISABLED:"Desactivado",PAGINATION_TYPE:"Tipo de paginación",PAGINATION_DISABLED:"Desactivado",PAGINATION_SLIDER:"Control deslizante",PAGINATION_ARROWS:"Flechas laterales",PAGINATION_BOTH:"Ambos",FILE_MENU:"Menú principal",VIEW_MENU:"Ver menú",ZOOM_MENU:"Menú Zoom",DOUBLE_PAGE:"Alternar Página Doble",CHOOSE_FILE:"Elegir archivo",NO_FILES_SELECTED:"No se han seleccionado archivos"},hg={ID:"fr_FR",NAME:"Français (FR)",STARTING:"Démarrage Manga OnlineViewer",RESUME:"Reprise de la lecture à partir de la Page ",WAITING:"Veuillez patienter, 3 secondes...",CHOOSE_BEGINNING:"Choisissez la page par laquelle commencer :",BUTTON_START:"Démarrer Manga OnlineViewer",SETTINGS:"Paramètres",LANGUAGE:"Langue",COLOR_SCHEME:"Palette de couleurs",THEME:"Thème",THEME_COLOR:"Couleur",THEME_HUE:"Teinte de couleur",THEME_SHADE:"Nuance de couleur",DEFAULT_LOAD_MODE:"Mode de chargement par défaut",DEVICE_MODE:"Mode d'appareil",DEVICE_MODE_AUTO:"Automatique",DEVICE_MODE_DESKTOP:"Bureau",DEVICE_MODE_TABLET:"Tablette",DEVICE_MODE_MOBILE:"Mobile",LOAD_MODE_NORMAL:"Normal (attendre 3 s)",LOAD_MODE_ALWAYS:"Toujours (immédiatement)",LOAD_MODE_NEVER:"Jamais (manuellement)",LOAD_SPEED:"Vitesse de chargement",DEFAULT_ZOOM:"Zoom par défaut (entre 5 et 200)",DEFAULT_ZOOM_MODE:"Mode de zoom par défaut",MINIMUM_ZOOM:"Zoom minimum par rapport à la largeur de l'écran (entre 30 et 100)",ZOOM_STEP:"Pas de changement de zoom (entre 5 et 50)",DEFAULT_VIEW_MODE:"Mode d'affichage par défaut",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - De gauche à droite",VIEW_MODE_RIGHT:"Horizontal - De droite à gauche",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Livre - De gauche à droite",VIEW_MODE_MANGA:"Manga - De droite à gauche",VIEW_MODE_GALLERY:"Galerie",FIT_WIDTH_OVERSIZED:"Ajuster à la largeur si surdimensionné",SHOW_THUMBNAILS:"Afficher les vignettes",HIDE_CONTROLS:"Toujours masquer les contrôles de page",HEADER_TYPE:"Changer le type d'en-tête",HEADER_HOVER:"Survol",HEADER_SCROLL:"Défilement",HEADER_CLICK:"Clic",HEADER_FIXED:"Fixe",HEADER_SIMPLE:"Simple",BUTTON_DOWNLOAD:"Télécharger",DOWNLOAD_ZIP:"Télécharger le fichier Zip",DOWNLOAD_IMAGES:"Télécharger les images en Zip automatiquement",DOWNLOAD_PROGRESS:"Téléchargement : ##num## sur ##total##",GENERATING_ZIP:"Génération du fichier Zip...",DOWNLOAD_INCOMPLETE:"Téléchargement incomplet",DOWNLOAD_INCOMPLETE_MESSAGE:"Certaines pages n'ont pas pu être téléchargées et ont été ignorées. Une liste des pages concernées a été ajoutée au fichier ZIP.",BUTTON_NEXT:"Suivant",NEXT_CHAPTER:"Chapitre suivant",BUTTON_PREVIOUS:"Précédent",PREVIOUS_CHAPTER:"Chapitre précédent",BOOKMARKS:"Favoris",BOOKMARK:"Favori",BOOKMARK_REMOVED:"Favori supprimé",BOOKMARK_SAVED:"Favori enregistré",BOOKMARK_MESSAGE:"La prochaine fois que vous ouvrirez ce chapitre, il reprendra à partir de: Page ##num## (Seulement UNE FOIS par favori)",KEYBINDINGS:"Raccourcis clavier",EDIT_KEYBINDS:"Modifier les raccourcis clavier",SAVE_KEYBINDS:"Enregistrer les raccourcis clavier",BUTTON_EDIT:"Modifier",BUTTON_SAVE:"Enregistrer",KEYBIND_RULES:`
    <h3>Touches prises en charge</h3>
    Modificateurs autorisés : shift, option, alt, ctrl, control, command. <br/>
    Touches spéciales : backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Exemples : <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Attention",WARNING:"Avertissement",BUTTON_RESET_SETTINGS:"Réinitialiser les paramètres",SETTINGS_RESET:"Les paramètres ont été réinitialisés, rechargez la page pour prendre effet",LANGUAGE_CHANGED:"La langue a été modifiée, rechargez la page pour prendre effet",AUTO_DOWNLOAD:"La prochaine fois qu'un chapitre finira de se charger, il vous sera proposé de l'enregistrer automatiquement",LAZY_LOAD:"Le chargement paresseux est incompatible avec le téléchargement zip, vous ne pourrez pas télécharger avec ce paramètre activé.<br/> Suggestion : <span style='color:red;font-weight:bold'>Désactivez les vignettes</span> pour économiser de la bande passante/mémoire.",LAZY_LOAD_IMAGES_ENABLE:"Activer le chargement paresseux des images",LAZY_LOAD_IMAGES:"Début du chargement paresseux à partir de la page (entre 5 et 100)",RETURN_CHAPTER_LIST:"Retour à la liste des chapitres",PAGES_LOADED:"Pages chargées",GO_TO_PAGE:"Aller à la page",ENLARGE:"Agrandir",RESTORE:"Restaurer",REDUCE:"Réduire",FIT_WIDTH:"Ajuster à la largeur",FIT_HEIGHT:"Ajuster à la hauteur",PERCENT:"Pourcentage",TOGGLE_CONTROLS:"Basculer les contrôles de page",ZOOM_IN:"Zoom avant",ZOOM_OUT:"Zoom arrière",ZOOM_RESET:"Réinitialiser le zoom",ZOOM_WIDTH:"Zoomer à la largeur",ZOOM_HEIGHT:"Zoomer à la hauteur",HIDE:"Masquer",RELOAD:"Recharger",SLOWLY:"Lentement",NORMAL:"Normal",FAST:"Rapide",EXTREME:"Extrême",ALL_PAGES:"Toutes les pages",SPEED_WARNING:"Vitesse de chargement trop élevée",SPEED_WARNING_MESSAGE:"Cette vitesse n'est pas recommandée.<br/> Elle peut nuire à certains serveurs ou marquer votre IP comme un attaquant DDoS.<br/> Veuillez l'utiliser avec prudence !",SCROLL_UP:"Faire défiler vers le haut",SCROLL_DOWN:"Faire défiler vers le bas",CLOSE:"Fermer",CANCEL:"Annuler",LIST_EMPTY:"Liste vide",SCROLL_START:"Basculer le défilement automatique",INCREASE_SPEED:"Augmenter la vitesse de défilement",DECREASE_SPEED:"Diminuer la vitesse de défilement",AUTO_SCROLL_HEIGHT:"Vitesse de défilement automatique en pixels",VERTICAL_SEPARATOR:"Afficher les séparateurs verticaux",END:"Fin",SCOPE:"Portée",GLOBAL:"Global",GENERAL:"Général",LOADING:"Chargement",ZOOM:"Zoom",OTHERS:"Autres",NAVBAR_TYPE:"Changer le type de barre de navigation",NAVBAR_BOTTOM:"Bas",NAVBAR_LEFT:"Gauche",NAVBAR_RIGHT:"Droite",NAVBAR_DISABLED:"Désactivé",PAGINATION_TYPE:"Type de pagination",PAGINATION_DISABLED:"Désactivé",PAGINATION_SLIDER:"Curseur",PAGINATION_ARROWS:"Flèches latérales",PAGINATION_BOTH:"Les deux",FILE_MENU:"Menu principal",VIEW_MENU:"Menu Affichage",ZOOM_MENU:"Menu Zoom",DOUBLE_PAGE:"Basculer Double Page",CHOOSE_FILE:"Choisir un fichier",NO_FILES_SELECTED:"Aucun fichier sélectionné"},fg={ID:"pt_BR",NAME:"Portugues (Brasil)",STARTING:"Iniciando Manga OnlineViewer",RESUME:"Continuando leitura na Pagina ",WAITING:"Por Favor espere, 3 segundos...",CHOOSE_BEGINNING:"Escolha a pagina de onde começar:",BUTTON_START:"Iniciar Manga OnlineViewer",SETTINGS:"Configurações",LANGUAGE:"Idioma",COLOR_SCHEME:"Esquema de Color",THEME:"Tema",THEME_COLOR:"Cor",THEME_HUE:"Tom da Cor",THEME_SHADE:"Saturação da Cor",DEFAULT_LOAD_MODE:"Forma de Carregamento Padrão",DEVICE_MODE:"Modo de Dispositivo",DEVICE_MODE_AUTO:"Automático",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Celular",LOAD_MODE_NORMAL:"Normal(Esperando 3 sec)",LOAD_MODE_ALWAYS:"Sempre(Imediatamente)",LOAD_MODE_NEVER:"Nunca(Manualmente)",LOAD_SPEED:"Velocidade de Carregamento",DEFAULT_ZOOM:"Zoom padrão (entre 5 e 200)",DEFAULT_ZOOM_MODE:"Modo de Zoom padrão",MINIMUM_ZOOM:"Zoom minimo, relativo ao tamanho da tela (entre 30 e 100)",ZOOM_STEP:"Precisão da Mudança do Zoom (entre 5 e 50)",DEFAULT_VIEW_MODE:"Modo de Visualização Padrão",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Esquerda para Direita",VIEW_MODE_RIGHT:"Horizontal - Direita para Esquerda",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Livro - Esquerda para Direita",VIEW_MODE_MANGA:"Mangá - Direita para Esquerda",VIEW_MODE_GALLERY:"Galeria",FIT_WIDTH_OVERSIZED:"Encher a tela se grande demais",SHOW_THUMBNAILS:"Mostra Miniaturas",HIDE_CONTROLS:"Sempre esconder controles das paginas",HEADER_TYPE:"Mudar Tipo de Cabeçalho",HEADER_HOVER:"Passar por perto",HEADER_SCROLL:"Rolagem do Mouse",HEADER_CLICK:"Click",HEADER_FIXED:"Fixo",HEADER_SIMPLE:"Simples",BUTTON_DOWNLOAD:"Download",DOWNLOAD_ZIP:"Baixar arquivo Zip",DOWNLOAD_IMAGES:"Download das Imagens como Zip Automaticamente",DOWNLOAD_PROGRESS:"Baixando: ##num## de ##total##",GENERATING_ZIP:"Gerando arquivo Zip...",DOWNLOAD_INCOMPLETE:"Download Incompleto",DOWNLOAD_INCOMPLETE_MESSAGE:"Algumas páginas falharam ao baixar e foram puladas. Uma lista de páginas que falharam foi adicionada ao arquivo ZIP.",BUTTON_NEXT:"Proximo",NEXT_CHAPTER:"Proximo Capitulo",BUTTON_PREVIOUS:"Anterior",PREVIOUS_CHAPTER:"Capitulo Anterior",BOOKMARKS:"Marca paginas",BOOKMARK:"Marcar pagina",BOOKMARK_REMOVED:"Marca pagina Removido",BOOKMARK_SAVED:"Marca pagina Salvo",BOOKMARK_MESSAGE:"Proxima vez que abrir este capitulo continuará a partir da Pagina ##num## (Apenas UMA VEZ por marca pagina)",KEYBINDINGS:"Atalhos",EDIT_KEYBINDS:"Editar Atalhos",SAVE_KEYBINDS:"Salvar Atalhos",BUTTON_EDIT:"Editar",BUTTON_SAVE:"Salvar",KEYBIND_RULES:`
    <h3>Teclas Suportadas</h3>
    Modificadores permitidos: shift, option, alt, ctrl, control, command. <br/>
    Teclas Especiais: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide.<br/>
    Exemplos: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Atenção",WARNING:"Alerta",BUTTON_RESET_SETTINGS:"Limpar Configurações(Reset Settings)",SETTINGS_RESET:"Configurações foram limpas, recarregue o site para efetivar a alteração",LANGUAGE_CHANGED:"Idioma foi alterado, recarregue o site para efetivar a alteração",AUTO_DOWNLOAD:"Proxima vez que abrir um capitulo download iniciara automaticamente",LAZY_LOAD:"Carregamento preguiçoso não é compativel com download de zip, não conseguira com essa configuração ativa.<br/> Sugestão: <span style='color:red;font-weight:bold'>Desative Miniaturas</span> para economizar memoria e cota de internet.",LAZY_LOAD_IMAGES_ENABLE:"Ativar Carregamento de imagens preguiçoso",LAZY_LOAD_IMAGES:"Carregamento de paginas preguiçoso começa a partir de (entre 5 e 100)",RETURN_CHAPTER_LIST:"Voltar a lista de Capitulos",PAGES_LOADED:"Paginas Carregadas",GO_TO_PAGE:"Pular para",ENLARGE:"Aumentar",RESTORE:"Restaurar",REDUCE:"Diminuir",FIT_WIDTH:"Preencher Largura",FIT_HEIGHT:"Preencher Altura ",PERCENT:"Percentual",TOGGLE_CONTROLS:"Mostar controles de pagina",ZOOM_IN:"Mais Zoom",ZOOM_OUT:"Menos Zoom",ZOOM_RESET:"Resetar Zoom",ZOOM_WIDTH:"Zoom para Largura",ZOOM_HEIGHT:"Zoom para Altura",HIDE:"Esconder",RELOAD:"Recarregar",SLOWLY:"Devagar",NORMAL:"Normal",FAST:"Rapido",EXTREME:"Extremo",ALL_PAGES:"Todas as Paginas",SPEED_WARNING:"Velocidade de Carregamento muito alta",SPEED_WARNING_MESSAGE:"Essa velocidade não é recomendada.<br/> Ela pode derrubar um servidor or marcar voce como um ataque hacker de DDoS.<br/> Use com cuidado!",SCROLL_UP:"Subir Pagina",SCROLL_DOWN:"Descer Pagina",CLOSE:"Fechar",CANCEL:"Cancelar",LIST_EMPTY:"Lista Vazia",SCROLL_START:"Ativar Rolagem Automatica",INCREASE_SPEED:"Aumentar Valocidade da Rolagem",DECREASE_SPEED:"Diminuir Valocidade da Rolagem",AUTO_SCROLL_HEIGHT:"Velocidade da Rolagem Automatica em Pixels",VERTICAL_SEPARATOR:"Mostrar Separadores Verticais",END:"Fin",SCOPE:"Escopo",GLOBAL:"Global",GENERAL:"Geral",LOADING:"Carregamento",ZOOM:"Zoom",OTHERS:"Outros",NAVBAR_TYPE:"Mudar barra de navegação",NAVBAR_BOTTOM:"Embaixo",NAVBAR_LEFT:"Esquerda",NAVBAR_RIGHT:"Direita",NAVBAR_DISABLED:"Desativado",PAGINATION_TYPE:"Tipo de Paginação",PAGINATION_DISABLED:"Desativado",PAGINATION_SLIDER:"Controle deslizante",PAGINATION_ARROWS:"Setas Laterais",PAGINATION_BOTH:"Ambos",FILE_MENU:"Menu Principal",VIEW_MENU:"Menu de Visualizações",ZOOM_MENU:"Menu de Zoom",DOUBLE_PAGE:"Alternar Página Dupla",CHOOSE_FILE:"Escolher arquivo",NO_FILES_SELECTED:"Nenhum arquivo selecionado"},pg={ID:"zh_CN",NAME:"中文 (简体)",STARTING:"正在启动 Manga OnlineViewer",RESUME:"从页面继续阅读 ",WAITING:"请等待3秒钟...",CHOOSE_BEGINNING:"选择要开始的页数:",BUTTON_START:"启动Manga OnlineViewer",SETTINGS:"设置",LANGUAGE:"语言",COLOR_SCHEME:"配色方案",THEME:"主题",THEME_COLOR:"颜色",THEME_HUE:"色相",THEME_SHADE:"色度",DEFAULT_LOAD_MODE:"默认加载模式",DEVICE_MODE:"设备模式",DEVICE_MODE_AUTO:"自动",DEVICE_MODE_DESKTOP:"桌面",DEVICE_MODE_TABLET:"平板",DEVICE_MODE_MOBILE:"手机",LOAD_MODE_NORMAL:"等待模式(等待3秒自动加载 )",LOAD_MODE_ALWAYS:"自动模式(无需等待)",LOAD_MODE_NEVER:"手动模式(点击启动)",LOAD_SPEED:"加载速度",DEFAULT_ZOOM:"默认缩放 (最小 5 最大 200)",DEFAULT_ZOOM_MODE:"默认缩放模式",MINIMUM_ZOOM:"相对于屏幕宽度的最小缩放 (最小 30 最大 100)",ZOOM_STEP:"缩放级别 (最小 5 最大 50)",DEFAULT_VIEW_MODE:"默认视图模式",VIEW_MODE_VERTICAL:"垂直有缝",VIEW_MODE_LEFT:"横向 - 从左到右",VIEW_MODE_RIGHT:"横向 - 从右到左",VIEW_MODE_WEBCOMIC:"垂直无缝",VIEW_MODE_BOOK:"书籍 - 从左到右",VIEW_MODE_MANGA:"漫画 - 从右到左",VIEW_MODE_GALLERY:"图库",FIT_WIDTH_OVERSIZED:"如果尺寸过大、则适合宽度",SHOW_THUMBNAILS:"显示缩略图",HIDE_CONTROLS:"始终隐藏页面控件",HEADER_TYPE:"更改标题显示方式",HEADER_HOVER:"悬停",HEADER_SCROLL:"滚动",HEADER_CLICK:"点击",HEADER_FIXED:"固定",HEADER_SIMPLE:"简单",BUTTON_DOWNLOAD:"下载",DOWNLOAD_ZIP:"下载压缩文件",DOWNLOAD_IMAGES:"自动将图片下载成ZIP",DOWNLOAD_PROGRESS:"正在下载：第 ##num## 页，共 ##total## 页",GENERATING_ZIP:"正在生成 Zip 文件...",DOWNLOAD_INCOMPLETE:"下载不完整",DOWNLOAD_INCOMPLETE_MESSAGE:"部分页面下载失败并已跳过。失败页面列表已添加到 ZIP 文件中。",BUTTON_NEXT:"下一页",NEXT_CHAPTER:"下一章",BUTTON_PREVIOUS:"上一页",PREVIOUS_CHAPTER:"上一章",BOOKMARKS:"书签",BOOKMARK:"Bookmark",BOOKMARK_REMOVED:"删除书签",BOOKMARK_SAVED:"保存书签",BOOKMARK_MESSAGE:"下次打开本章时，将从: 页码 ##num## (仅一次 每个书签)",KEYBINDINGS:"快捷键",EDIT_KEYBINDS:"编辑键绑定",SAVE_KEYBINDS:"保存键绑定",BUTTON_EDIT:"编辑",BUTTON_SAVE:"救",KEYBIND_RULES:`
    <h3>支持的密钥</h3>
    允许的修饰符: shift, option, alt, ctrl, control, command. <br/>
    特殊键: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide.<br/>
    例子: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"注意",WARNING:"警告",BUTTON_RESET_SETTINGS:"重置设置(Reset Settings)",SETTINGS_RESET:"设置已重置、重新加载页面才能生效",LANGUAGE_CHANGED:"语言已更改、重新加载页面才能生效",AUTO_DOWNLOAD:"下次章节加载完成时、系统将提示您自动保存",LAZY_LOAD:"延迟加载与zip下载不兼容、您将无法使用此设置下载.<br/> 建议: <span style='color:red;font-weight:bold'>禁用缩略图</span> 以节省流量和内存.",LAZY_LOAD_IMAGES_ENABLE:"启用延迟加载图像",LAZY_LOAD_IMAGES:"惰性加载从页面 (最小 5 最大 100)",RETURN_CHAPTER_LIST:"返回章节列表",PAGES_LOADED:"已加载的页数",GO_TO_PAGE:"转到页数",ENLARGE:"放大",RESTORE:"还原",REDUCE:"缩小",FIT_WIDTH:"适合宽度",FIT_HEIGHT:"适合高度",PERCENT:"百分之",TOGGLE_CONTROLS:"显示隐藏页面控件",ZOOM_IN:"放大",ZOOM_OUT:"缩小",ZOOM_RESET:"还原",ZOOM_WIDTH:"适合宽度",ZOOM_HEIGHT:"适合高度",HIDE:"显示隐藏页面控件",RELOAD:"重新加载",SLOWLY:"慢速",NORMAL:"正常",FAST:"快速",EXTREME:"极端",ALL_PAGES:"所有页面",SPEED_WARNING:"加载速度过高",SPEED_WARNING_MESSAGE:"不建议使用此速度.<br/>它可能会伤害某些服务器或将您的 IP 标记为 DDoS 攻击者.<br/>请谨慎使用!",SCROLL_UP:"向上滚动",SCROLL_DOWN:"向下滚动",CLOSE:"关闭",CANCEL:"取消",LIST_EMPTY:"没有收藏书签",SCROLL_START:"切换自动滚动",INCREASE_SPEED:"增加滚动速度",DECREASE_SPEED:"降低滚动速度",AUTO_SCROLL_HEIGHT:"自动滚动速度（以像素为单位）",VERTICAL_SEPARATOR:"显示垂直分隔符",END:"结尾",SCOPE:"范围",GLOBAL:"全球",GENERAL:"常规",LOADING:"装载",ZOOM:"缩放",OTHERS:"别人",NAVBAR_TYPE:"更改导航栏类型",NAVBAR_BOTTOM:"底部",NAVBAR_LEFT:"左边",NAVBAR_RIGHT:"正确的",NAVBAR_DISABLED:"已禁用",PAGINATION_TYPE:"分页类型",PAGINATION_DISABLED:"已禁用",PAGINATION_SLIDER:"滑块",PAGINATION_ARROWS:"侧边箭头",PAGINATION_BOTH:"两者",FILE_MENU:"主菜单",VIEW_MENU:"查看菜单",ZOOM_MENU:"缩放菜单",DOUBLE_PAGE:"切换双页",CHOOSE_FILE:"选择文件",NO_FILES_SELECTED:"未选择任何文件"},Ai=[dg,ug,fg,pg,cg,hg],Ma=globalThis,bl=Ma.ShadowRoot&&(Ma.ShadyCSS===void 0||Ma.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,wl=Symbol(),B0=new WeakMap,z0=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==wl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(bl&&t===void 0){const n=e!==void 0&&e.length===1;n&&(t=B0.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&B0.set(e,t))}return t}toString(){return this.cssText}},Ae=t=>new z0(typeof t=="string"?t:t+"",void 0,wl),At=(t,...e)=>{const n=t.length===1?t[0]:e.reduce((i,a,s)=>i+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+t[s+1],t[0]);return new z0(n,t,wl)},mg=(t,e)=>{if(bl)t.adoptedStyleSheets=e.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(const n of e){const i=document.createElement("style"),a=Ma.litNonce;a!==void 0&&i.setAttribute("nonce",a),i.textContent=n.cssText,t.appendChild(i)}},N0=bl?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let n="";for(const i of e.cssRules)n+=i.cssText;return Ae(n)})(t):t,{is:gg,defineProperty:vg,getOwnPropertyDescriptor:bg,getOwnPropertyNames:wg,getOwnPropertySymbols:_g,getPrototypeOf:yg}=Object,xa=globalThis,H0=xa.trustedTypes,kg=H0?H0.emptyScript:"",Eg=xa.reactiveElementPolyfillSupport,So=(t,e)=>t,Aa={toAttribute(t,e){switch(e){case Boolean:t=t?kg:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let n=t;switch(e){case Boolean:n=t!==null;break;case Number:n=t===null?null:Number(t);break;case Object:case Array:try{n=JSON.parse(t)}catch{n=null}}return n}},_l=(t,e)=>!gg(t,e),F0={attribute:!0,type:String,converter:Aa,reflect:!1,useDefault:!1,hasChanged:_l};Symbol.metadata??=Symbol("metadata"),xa.litPropertyMetadata??=new WeakMap;var Ii=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=F0){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(t,n,e);i!==void 0&&vg(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){const{get:i,set:a}=bg(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){const l=i?.call(this);a?.call(this,s),this.requestUpdate(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??F0}static _$Ei(){if(this.hasOwnProperty(So("elementProperties")))return;const t=yg(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(So("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(So("properties"))){const e=this.properties,n=[...wg(e),..._g(e)];for(const i of n)this.createProperty(i,e[i])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(const[e,n]of this.elementProperties){const i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const i of n)e.unshift(N0(i))}else t!==void 0&&e.push(N0(t));return e}static _$Eu(t,e){const n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return mg(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){const n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===!0){const a=(n.converter?.toAttribute!==void 0?n.converter:Aa).toAttribute(e,n.type);this._$Em=t,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(t,e){const n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const a=n.getPropertyOptions(i),s=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Aa;this._$Em=i;const l=s.fromAttribute(e,a.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,n,i=!1,a){if(t!==void 0){const s=this.constructor;if(i===!1&&(a=this[t]),n??=s.getPropertyOptions(t),!((n.hasChanged??_l)(a,e)||n.useDefault&&n.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:i,wrapped:a},s){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),a!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[i,a]of n){const{wrapped:s}=a,l=this[i];s!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,a,l)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Ii.elementStyles=[],Ii.shadowRootOptions={mode:"open"},Ii[So("elementProperties")]=new Map,Ii[So("finalized")]=new Map,Eg?.({ReactiveElement:Ii}),(xa.reactiveElementVersions??=[]).push("2.1.2");var yl=globalThis,st=class extends Ii{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=eg(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return pn}};st._$litElement$=!0,st.finalized=!0,yl.litElementHydrateSupport?.({LitElement:st}),(0,yl.litElementPolyfillSupport)?.({LitElement:st}),(yl.litElementVersions??=[]).push("4.2.2");var ft=t=>(e,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},Sg={attribute:!0,type:String,converter:Aa,reflect:!1,hasChanged:_l},Mg=(t=Sg,e,n)=>{const{kind:i,metadata:a}=n;let s=globalThis.litPropertyMetadata.get(a);if(s===void 0&&globalThis.litPropertyMetadata.set(a,s=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),s.set(n.name,t),i==="accessor"){const{name:l}=n;return{set(d){const u=e.get.call(this);e.set.call(this,d),this.requestUpdate(l,u,t,!0,d)},init(d){return d!==void 0&&this.C(l,void 0,t,d),d}}}if(i==="setter"){const{name:l}=n;return function(d){const u=this[l];e.call(this,d),this.requestUpdate(l,u,t,!0,d)}}throw Error("Unsupported decorator location: "+i)};function Y(t){return(e,n)=>typeof n=="object"?Mg(t,e,n):((i,a,s)=>{const l=a.hasOwnProperty(s);return a.constructor.createProperty(s,i),l?Object.getOwnPropertyDescriptor(a,s):void 0})(t,e,n)}function Ut(t){return Y({...t,state:!0,attribute:!1})}var G0=(t,e,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,n),n);function On(t,e){return(n,i,a)=>{const s=l=>l.renderRoot?.querySelector(t)??null;if(e){const{get:l,set:d}=typeof i=="object"?n:a??(()=>{const u=Symbol();return{get(){return this[u]},set(h){this[u]=h}}})();return G0(n,i,{get(){let u=l.call(this);return u===void 0&&(u=s(this),(u!==null||this.hasUpdated)&&d.call(this,u)),u}})}return G0(n,i,{get(){return s(this)}})}}var It=ko(class extends Ea{constructor(t){if(super(t),t.type!==ka.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const n=t.element.classList;for(const i of this.st)i in e||(n.remove(i),this.st.delete(i));for(const i in e){const a=!!e[i];a===this.st.has(i)||this.nt?.has(i)||(a?(n.add(i),this.st.add(i)):(n.remove(i),this.st.delete(i)))}return pn}}),Ia=class extends Ea{constructor(t){if(super(t),this.it=We,t.type!==ka.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===We||t==null)return this._t=void 0,this.it=t;if(t===pn)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};Ia.directiveName="unsafeHTML",Ia.resultType=1;var W0=ko(Ia),kl=class extends Ia{};kl.directiveName="unsafeSVG",kl.resultType=2;var U0=ko(kl);function V0(t){if(t.startsWith("Icon")&&!t.includes("-")&&!t.includes("_"))return t;const e=t.startsWith("Icon")?t.substring(4):t;return`Icon${Ce.default.upperFirst(Ce.default.camelCase(e))}`}var xg=".icon-tabler-file-download>:nth-child(n+4){color:gold}.icon-tabler-arrow-autofit-width>:nth-child(n+3),.icon-tabler-arrow-autofit-height>:nth-child(n+3){color:#ff0}.icon-tabler-zoom-in-area>:nth-child(2),.icon-tabler-zoom-in-area>:nth-child(3){color:#0f0}.icon-tabler-zoom-out-area>:nth-child(2){color:red}.icon-tabler-zoom-pan>:nth-child(n+4){color:#96f}.icon-tabler-arrow-autofit-down>:nth-child(n+3),.icon-tabler-arrow-autofit-left>:nth-child(n+3),.icon-tabler-arrow-autofit-right>:nth-child(n+3){color:#28ffbf}.icon-tabler-spacing-vertical>:nth-child(4),.icon-tabler-spacing-horizontal>:nth-child(4){color:#f0f}.icon-tabler-list-numbers>:nth-child(n+5){color:#e48900}.icon-tabler-bookmarks>:nth-child(n+2),.icon-tabler-bookmark>:nth-child(2),.icon-tabler-bookmark-off>:nth-child(2){color:orange}.icon-tabler-bookmark-off>:nth-child(3),.icon-tabler-eye-off>:nth-child(4){color:red}.icon-tabler-zoom-cancel>:nth-child(3),.icon-tabler-zoom-cancel>:nth-child(4){color:#96f}.icon-tabler-zoom-in>:nth-child(3),.icon-tabler-zoom-in>:nth-child(4){color:#0f0}.icon-tabler-zoom-out>:nth-child(3){color:red}.icon-tabler-refresh>:nth-child(n+2){color:#0ff}.icon-tabler-photo>:nth-child(n+2),.icon-tabler-photo-off>:nth-child(n+2){color:silver}.icon-tabler-photo-off>:nth-child(6){color:orange}.icon-tabler-message>:nth-child(2),.icon-tabler-message>:nth-child(3),.icon-tabler-book-arrow-left>:nth-child(7),.icon-tabler-book-arrow-left>:nth-child(8),.icon-tabler-book-arrow-right>:nth-child(7),.icon-tabler-book-arrow-right>:nth-child(8),.icon-tabler-books-return>:nth-child(8),.icon-tabler-books-return>:nth-child(9){color:#adff2f}.icon-tabler-file-percent>:nth-child(2),.icon-tabler-file-percent>:nth-child(5),.icon-tabler-file-percent>:nth-child(6){color:#ff0}.icon-tabler-settings-off>:nth-child(4),.icon-tabler-book-off>:nth-child(7){color:red}",Ag='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-adjustments-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/></svg>',Ig='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-alert-circle"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',Cg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-api-book"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M17.001 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',Og='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-down" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 20h-6a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8"/><path d="M18 4v17"/><path d="M15 18l3 3l3 -3"/></svg>',Tg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-height" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 20h-6a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h6"/><path d="M18 14v7"/><path d="M18 3v7"/><path d="M15 18l3 3l3 -3"/><path d="M15 6l3 -3l3 3"/></svg>',Lg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-left" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8"/><path d="M20 18h-17"/><path d="M6 15l-3 3l3 3"/></svg>',Rg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-right" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 12v-6a2 2 0 0 0 -2 -2h-12a2 2 0 0 0 -2 2v8"/><path d="M4 18h17"/><path d="M18 15l3 3l-3 3"/></svg>',$g='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-width" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"/><path d="M10 18h-7"/><path d="M21 18h-7"/><path d="M6 15l-3 3l3 3"/><path d="M18 15l3 3l-3 3"/></svg>',Pg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-big-left" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 15h-8v3.586a1 1 0 0 1 -1.707 .707l-6.586 -6.586a1 1 0 0 1 0 -1.414l6.586 -6.586a1 1 0 0 1 1.707 .707v3.586h8a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1z"/></svg>',Dg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-big-right" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 9h8v-3.586a1 1 0 0 1 1.707 -.707l6.586 6.586a1 1 0 0 1 0 1.414l-6.586 6.586a1 1 0 0 1 -1.707 -.707v-3.586h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z"/></svg>',Bg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 8l-4 4l4 4"/><path d="M17 8l4 4l-4 4"/><path d="M3 12l18 0"/></svg>',zg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-left-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 17l-18 0"/><path d="M6 10l-3 -3l3 -3"/><path d="M3 7l18 0"/><path d="M18 20l3 -3l-3 -3"/></svg>',Ng='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-move"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 9l3 3l-3 3"/><path d="M15 12h6"/><path d="M6 9l-3 3l3 3"/><path d="M3 12h6"/><path d="M9 18l3 3l3 -3"/><path d="M12 15v6"/><path d="M15 6l-3 -3l-3 3"/><path d="M12 3v6"/></svg>',Hg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-move-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 18l3 3l3 -3"/><path d="M12 15v6"/><path d="M15 6l-3 -3l-3 3"/><path d="M12 3v6"/></svg>',Fg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 7l4 -4l4 4"/><path d="M8 17l4 4l4 -4"/><path d="M12 3l0 18"/></svg>',Gg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg>',Wg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-arrow-left"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M16 19h6"/><path d="M19 16l-3 3l3 3"/></svg>',Ug='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-arrow-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M16 19h6"/><path d="M19 16l3 3l-3 3"/></svg>',Vg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-off"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 5.899 -1.096"/><path d="M3 6a9 9 0 0 1 2.114 -.884m3.8 -.21c1.07 .17 2.116 .534 3.086 1.094a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v2m0 4v7"/><path d="M21 6v11"/><path d="M3 3l18 18"/></svg>',Zg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-upload"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 20h-8a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12v5"/><path d="M11 16h-5a2 2 0 0 0 -2 2"/><path d="M15 16l3 -3l3 3"/><path d="M18 13v9"/></svg>',jg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmark" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4z"/></svg>',qg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmark-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7.708 3.721a3.982 3.982 0 0 1 2.292 -.721h4a4 4 0 0 1 4 4v7m0 4v3l-6 -4l-6 4v-14c0 -.308 .035 -.609 .1 -.897"/><path d="M3 3l18 18"/></svg>',Kg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmarks" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 10v11l-5 -3l-5 3v-11a3 3 0 0 1 3 -3h4a3 3 0 0 1 3 3z"/><path d="M11 3h5a3 3 0 0 1 3 3v11"/></svg>',Yg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-books-return"><defs><mask id="arrow-mask"><rect width="24" height="24" fill="white"/><rect x="15" y="15" width="8" height="8" fill="black"/></mask></defs><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14"/><path d="M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14"/><path d="M5 8h4"/><path d="M9 16h4"/><g mask="url(#arrow-mask)"><path d="M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041"/><path d="M14 9l4 -1"/><path d="M16 16l3.923 -.98"/></g><path d="M16 19h6"/><path d="M19 16l-3 3l3 3"/></svg>',Xg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-box-align-top"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 10.005h16v-5a1 1 0 0 0 -1 -1h-14a1 1 0 0 0 -1 1v5z"/><path d="M4 15.005v-.01"/><path d="M4 20.005v-.01"/><path d="M9 20.005v-.01"/><path d="M15 20.005v-.01"/><path d="M20 20.005v-.01"/><path d="M20 15.005v-.01"/></svg>',Jg='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><g><g><path d="m427.508 512h-343.02c-5.69 0-10.302-4.612-10.302-10.302v-491.396c0-5.69 4.612-10.302 10.302-10.302h343.02c5.69 0 10.302 4.612 10.302 10.302v491.396c-.001 5.69-4.613 10.302-10.302 10.302z" fill="#f2eff2"/></g></g><path d="m427.512 0h-41.238c5.687 0 10.302 4.615 10.302 10.302v41.156l-18.039 71.714 18.039 81.268v46.358l-18.039 45.164 18.039 24.847v46.358l-10.302 61.227 10.302 32.149v41.156c0 5.687-4.615 10.302-10.302 10.302h41.238c5.687 0 10.302-4.615 10.302-10.302v-491.397c0-5.687-4.615-10.302-10.302-10.302z" fill="#e1dde1"/><g><path d="m243.51 273.63-47.48 104.08-80.61-10.85v-315.4c0-2.85 2.31-5.15 5.15-5.15h30.86c2.13 0 4.03 1.29 4.8 3.27z" fill="#3ad1e0"/><path d="m243.51 273.63-16.68 36.56-101.52-260.61c-.76-1.95-2.64-3.25-4.74-3.27h30.86c2.13 0 4.03 1.29 4.8 3.27z" fill="#22c7db"/><path d="m310.81 465.69h-190.24c-2.84 0-5.15-2.3-5.15-5.15v-93.68c25.18-34.92 65.99-57.81 112.19-58.37l-16.07 35.21 74.5 39.08 29.56 75.9c1.32 3.37-1.17 7.01-4.79 7.01z" fill="#fb33a8"/><path d="m310.81 465.69h-30.92c3.61 0 6.11-3.64 4.79-7.01l-12.92-33.17c-1.92 4.55-2.88 9.61-2.61 14.91.01.13.01.25.01.38 0 5.92-7.39 8.87-11.45 4.36-6.77-7.49-16.03-11.24-25.29-11.24s-18.54 3.75-25.29 11.24c-1.36 1.52-3.11 2.19-4.83 2.19-3.48 0-6.84-2.78-6.62-6.93.03-.59.04-1.18.04-1.77 0-19.36-16.23-34.99-35.81-33.99-.12.01-.24.01-.37.01-5.92 0-8.87-7.4-4.37-11.46 7.49-6.76 11.24-16.03 11.24-25.29s-3.75-18.52-11.24-25.29c-1.51-1.36-2.18-3.1-2.18-4.81 0-3.48 2.78-6.84 6.92-6.64.6.04 1.19.05 1.77.05 12.81 0 23.98-7.11 29.79-17.57l34.29-1.12-14.22 31.16 74.5 39.08 29.56 75.9c1.32 3.37-1.17 7.01-4.79 7.01z" fill="#fb33a8"/><path d="m396.58 51.46v152.98c0 2.84-2.31 5.15-5.15 5.15h-32l-40.41-29.31-40.41 29.31h-17.82c-2.12 0-4.03-1.3-4.8-3.28l-59.6-152.98c-1.32-3.38 1.18-7.02 4.79-7.02h190.25c2.84 0 5.15 2.3 5.15 5.15z" fill="#fcb44d"/><path d="m396.576 51.457v152.982c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-152.982c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843.001 5.151 2.308 5.151 5.151z" fill="#fb9927"/><g><path d="m359.428 181.065v28.526h-80.818v-28.526c0-22.324 18.1-40.414 40.414-40.414 11.157 0 21.263 4.522 28.567 11.837 7.314 7.314 11.837 17.409 11.837 28.577z" fill="#ae6ad8"/><path d="m359.43 181.065v28.526h-29.237v-28.526c0-11.167-4.522-21.263-11.837-28.577-3.935-3.935-8.674-7.067-13.949-9.107 4.533-1.762 9.467-2.73 14.618-2.73 11.157 0 21.263 4.522 28.567 11.837 7.316 7.314 11.838 17.409 11.838 28.577z" fill="#975bbb"/><g><g><circle cx="319.023" cy="121.497" fill="#f2eff2" r="26.224"/></g></g></g><path d="m396.576 250.798v70.011c0 2.845-2.306 5.151-5.151 5.151h-85.311c-2.123 0-4.029-1.303-4.8-3.281l-27.273-70.011c-1.316-3.377 1.175-7.021 4.8-7.021h112.585c2.844 0 5.15 2.306 5.15 5.151z" fill="#23f1a8"/><path d="m396.576 250.798v70.011c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-70.011c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843 0 5.151 2.307 5.151 5.151z" fill="#27e19d"/><path d="m324.179 362.016h67.246c2.845 0 5.151 2.306 5.151 5.151v93.376c0 2.845-2.306 5.151-5.151 5.151h-30.866c-2.123 0-4.029-1.303-4.799-3.281l-36.38-93.376c-1.316-3.377 1.175-7.021 4.799-7.021z" fill="#23f1a8"/><path d="m396.576 367.167v93.376c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-93.376c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843 0 5.151 2.308 5.151 5.151z" fill="#27e19d"/></g><g><path d="m269.153 413.978c.01.124.01.247.01.371 0 5.924-7.397 8.87-11.456 4.368-6.768-7.489-16.03-11.239-25.291-11.239s-18.533 3.75-25.291 11.239c-1.36 1.514-3.101 2.184-4.821 2.184-3.482 0-6.84-2.782-6.624-6.923.031-.597.041-1.185.041-1.772 0-19.367-16.236-34.995-35.809-33.996-.124.01-.247.01-.371.01-5.924 0-8.87-7.397-4.368-11.456 7.489-6.758 11.239-16.03 11.239-25.291s-3.75-18.523-11.239-25.291c-1.514-1.36-2.184-3.101-2.184-4.811 0-3.482 2.782-6.84 6.923-6.634.597.031 1.185.041 1.772.041 19.367 0 34.995-16.236 33.996-35.799-.01-.124-.01-.247-.01-.371 0-5.934 7.397-8.87 11.456-4.378 6.758 7.489 16.03 11.239 25.291 11.239 3.76 0 7.51-.618 11.095-1.844l42.526 109.158c-10.591 6.183-17.565 17.916-16.885 31.195z" fill="#fdef63"/><path d="m268.516 417.19c.406-.839.648-1.79.648-2.841 0-.123 0-.247-.01-.371-.68-13.279 6.294-25.013 16.885-31.194l-42.526-109.158c-3.585 1.226-7.335 1.844-11.095 1.844-7.992 0-15.988-2.799-22.374-8.378z" fill="#f3d730"/></g><g><g><path d="m229.374 349.967c-4.267 0-7.726-3.459-7.726-7.726v-29.272c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v29.272c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g><g><path d="m229.374 377.711c-4.267 0-7.726-3.459-7.726-7.726v-2.061c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v2.061c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g></g><g><g><path d="m258.185 86.361h-18.228c-4.267 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h18.228c4.267 0 7.726 3.459 7.726 7.726 0 4.266-3.459 7.726-7.726 7.726z" fill="#f2eff2"/></g><g><path d="m266.269 111.168h-18.229c-4.267 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h18.228c4.267 0 7.726 3.459 7.726 7.726s-3.458 7.726-7.725 7.726z" fill="#f2eff2"/></g></g></g></svg>',Qg=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve" width="512" height="512"><g><g><g><path style="fill: #f2eff2" d="M422.485,504.5H89.515c-5.523,0-10-4.477-10-10v-477c0-5.523,4.477-10,10-10h332.971&#10;&#9;&#9;&#9;&#9;c5.523,0,10,4.477,10,10v477C432.485,500.023,428.008,504.5,422.485,504.5z"/></g></g><g><g><path style="fill: #e1dde1" d="M432.49,17.5v477c0,5.52-4.48,10-10,10h-40.03c5.52,0,10-4.48,10-10v-477c0-5.52-4.48-10-10-10&#10;&#9;&#9;&#9;&#9;h40.03C428.01,7.5,432.49,11.98,432.49,17.5z"/></g></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M334.56,7.5H89.515c-5.523,0-10,4.477-10,10v477c0,5.523,4.477,10,10,10h332.971c5.523,0,10-4.477,10-10v-477&#10;&#9;&#9;&#9;c0-5.523-4.477-10-10-10h-54.763"/></g><g><path style="fill: #3ad1e0" d="M313.86,452.74L159.16,55.63c-0.75-1.92-2.6-3.18-4.66-3.18h-29.96c-2.76,0-5,2.24-5,5v397.1&#10;&#9;&#9;&#9;c0,2.76,2.24,5,5,5h184.67C312.72,459.55,315.14,456.01,313.86,452.74z"/><path style="fill: #22c7db" d="M309.21,459.55h-30.02c3.51,0,5.93-3.54,4.65-6.81L129.14,55.63c-0.74-1.9-2.56-3.16-4.6-3.18&#10;&#9;&#9;&#9;h29.96c2.06,0,3.91,1.26,4.66,3.18l154.7,397.11C315.14,456.01,312.72,459.55,309.21,459.55z"/><path style="fill: #fb33a8" d="M258.193,309.845c-9.05-1.894-18.424-2.909-28.037-2.909c-45.55,0-85.862,22.354-110.616,56.676&#10;&#9;&#9;&#9;v90.938c0,2.76,2.24,5,5,5h184.67c3.51,0,5.93-3.54,4.65-6.81L258.193,309.845z"/><path style="fill: #ee2d9a" d="M193.362,311.966c-5.64,10.161-16.48,17.055-28.912,17.055c-0.57,0-1.14-0.01-1.72-0.04&#10;&#9;&#9;&#9;c-4.02-0.2-6.72,3.06-6.72,6.44c0,1.66,0.65,3.35,2.12,4.67c7.27,6.57,10.91,15.56,10.91,24.55s-3.64,17.99-10.91,24.55&#10;&#9;&#9;&#9;c-4.37,3.94-1.51,11.12,4.24,11.12c0.12,0,0.24,0,0.36-0.01c19-0.97,34.76,14.2,34.76,33c0,0.57-0.01,1.14-0.04,1.72&#10;&#9;&#9;&#9;c-0.21,4.02,3.05,6.72,6.43,6.72c1.67,0,3.36-0.65,4.68-2.12c6.56-7.27,15.56-10.91,24.55-10.91c8.99,0,17.98,3.64,24.55,10.91&#10;&#9;&#9;&#9;c3.94,4.37,11.12,1.51,11.12-4.24c0-0.12,0-0.24-0.01-0.36c-0.264-5.151,0.666-10.058,2.527-14.479l12.543,32.197&#10;&#9;&#9;&#9;c1.28,3.27-1.14,6.81-4.65,6.81h30.02c3.51,0,5.93-3.54,4.65-6.81l-55.667-142.895L193.362,311.966z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M230.156,306.937c-45.55,0-85.862,22.354-110.616,56.676"/><path style="fill: #fcb44d" d="M392.46,57.45v148.5c0,2.76-2.24,5-5,5H260.65c-2.06,0-3.91-1.26-4.66-3.18l-57.85-148.5&#10;&#9;&#9;&#9;c-1.28-3.28,1.14-6.82,4.65-6.82h184.67C390.22,52.45,392.46,54.69,392.46,57.45z"/><path style="fill: #fb9927" d="M392.46,57.45v148.5c0,2.76-2.24,5-5,5h-30.021c2.76,0,5-2.24,5-5V57.45c0-2.76-2.24-5-5-5h30.021&#10;&#9;&#9;&#9;C390.22,52.45,392.46,54.69,392.46,57.45z"/><g><path style="fill: #ae6ad8" d="M356.4,183.26v27.69h-78.45v-27.69c0-21.67,17.57-39.23,39.23-39.23&#10;&#9;&#9;&#9;&#9;c10.83,0,20.64,4.39,27.73,11.49C352.01,162.62,356.4,172.42,356.4,183.26z"/><path style="fill: #975bbb" d="M356.402,183.26v27.69h-28.38v-27.69c0-10.84-4.39-20.64-11.49-27.74&#10;&#9;&#9;&#9;&#9;c-3.82-3.82-8.42-6.86-13.54-8.84c4.4-1.71,9.19-2.65,14.19-2.65c10.83,0,20.64,4.39,27.73,11.49&#10;&#9;&#9;&#9;&#9;C352.012,162.62,356.402,172.42,356.402,183.26z"/><path style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " d="&#10;&#9;&#9;&#9;&#9;M277.95,210.95v-27.69c0-21.67,17.57-39.23,39.23-39.23c10.83,0,20.64,4.39,27.73,11.49c7.1,7.1,11.49,16.9,11.49,27.74v27.69"/><g><circle style="fill: #f2eff2" cx="317.179" cy="125.438" r="25.456"/><circle style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " cx="317.179" cy="125.438" r="25.456"/></g></g><path style="fill: #23f1a8" d="M392.46,250.95v67.96c0,2.761-2.239,5-5,5h-82.812c-2.061,0-3.911-1.265-4.659-3.185l-26.474-67.96&#10;&#9;&#9;&#9;c-1.277-3.278,1.141-6.815,4.659-6.815H387.46C390.221,245.95,392.46,248.189,392.46,250.95z"/><path style="fill: #27e19d" d="M392.46,250.95v67.96c0,2.76-2.24,5-5,5h-30.021c2.76,0,5-2.24,5-5v-67.96c0-2.76-2.24-5-5-5&#10;&#9;&#9;&#9;h30.021C390.22,245.95,392.46,248.19,392.46,250.95z"/><path style="fill: #23f1a8" d="M322.184,358.91h65.276c2.761,0,5,2.239,5,5v90.64c0,2.761-2.239,5-5,5h-29.962&#10;&#9;&#9;&#9;c-2.061,0-3.911-1.265-4.659-3.185l-35.314-90.64C316.248,362.447,318.666,358.91,322.184,358.91z"/><path style="fill: #27e19d" d="M392.46,363.91v90.64c0,2.76-2.24,5-5,5h-30.021c2.76,0,5-2.24,5-5v-90.64c0-2.76-2.24-5-5-5&#10;&#9;&#9;&#9;h30.021C390.22,358.91,392.46,361.15,392.46,363.91z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M119.54,242.003V454.55c0,2.761,2.239,5,5,5h184.666c3.518,0,5.936-3.537,4.659-6.815l-154.704-397.1&#10;&#9;&#9;&#9;c-0.748-1.92-2.598-3.185-4.659-3.185H124.54c-2.761,0-5,2.239-5,5v151.391"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M392.46,57.45v148.5c0,2.761-2.239,5-5,5H260.648c-2.061,0-3.911-1.265-4.659-3.185l-57.854-148.5&#10;&#9;&#9;&#9;c-1.277-3.278,1.141-6.815,4.659-6.815H387.46C390.221,52.45,392.46,54.689,392.46,57.45z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M306.627,245.95h-28.454c-3.518,0-5.936,3.537-4.659,6.815l26.474,67.96c0.748,1.92,2.598,3.185,4.659,3.185h82.812&#10;&#9;&#9;&#9;c2.761,0,5-2.239,5-5v-67.96c0-2.761-2.239-5-5-5h-47.67"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M322.184,358.91h65.276c2.761,0,5,2.239,5,5v90.64c0,2.761-2.239,5-5,5h-29.962c-2.061,0-3.911-1.265-4.659-3.185l-35.314-90.64&#10;&#9;&#9;&#9;C316.248,362.447,318.666,358.91,322.184,358.91z"/></g><g><path style="fill: #fdef63" d="M268.77,409.35c0.01,0.12,0.01,0.24,0.01,0.36c0,5.75-7.18,8.61-11.12,4.24&#10;&#9;&#9;&#9;c-6.57-7.27-15.56-10.91-24.55-10.91c-8.99,0-17.99,3.64-24.55,10.91c-1.32,1.47-3.01,2.12-4.68,2.12c-3.38,0-6.64-2.7-6.43-6.72&#10;&#9;&#9;&#9;c0.03-0.58,0.04-1.15,0.04-1.72c0-18.8-15.76-33.97-34.76-33c-0.12,0.01-0.24,0.01-0.36,0.01c-5.75,0-8.61-7.18-4.24-11.12&#10;&#9;&#9;&#9;c7.27-6.56,10.91-15.56,10.91-24.55s-3.64-17.98-10.91-24.55c-1.47-1.32-2.12-3.01-2.12-4.67c0-3.38,2.7-6.64,6.72-6.44&#10;&#9;&#9;&#9;c0.58,0.03,1.15,0.04,1.72,0.04c18.8,0,33.97-15.76,33-34.75c-0.01-0.12-0.01-0.24-0.01-0.36c0-5.76,7.18-8.61,11.12-4.25&#10;&#9;&#9;&#9;c6.56,7.27,15.56,10.91,24.55,10.91c3.65,0,7.29-0.6,10.77-1.79l41.28,105.96C274.88,385.07,268.11,396.46,268.77,409.35z"/><path style="fill: #f3d730" d="M268.151,412.468c0.394-0.814,0.629-1.738,0.629-2.758c0-0.12,0-0.24-0.01-0.36&#10;&#9;&#9;&#9;c-0.66-12.89,6.11-24.28,16.39-30.28l-41.28-105.96c-3.48,1.19-7.12,1.79-10.77,1.79c-7.758,0-15.52-2.717-21.718-8.132&#10;&#9;&#9;&#9;L268.151,412.468z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M268.77,409.35c0.01,0.12,0.01,0.24,0.01,0.36c0,5.75-7.18,8.61-11.12,4.24c-6.57-7.27-15.56-10.91-24.55-10.91&#10;&#9;&#9;&#9;c-8.99,0-17.99,3.64-24.55,10.91c-1.32,1.47-3.01,2.12-4.68,2.12c-3.38,0-6.64-2.7-6.43-6.72c0.03-0.58,0.04-1.15,0.04-1.72&#10;&#9;&#9;&#9;c0-18.8-15.76-33.97-34.76-33c-0.12,0.01-0.24,0.01-0.36,0.01c-5.75,0-8.61-7.18-4.24-11.12c7.27-6.56,10.91-15.56,10.91-24.55&#10;&#9;&#9;&#9;s-3.64-17.98-10.91-24.55c-1.47-1.32-2.12-3.01-2.12-4.67c0-3.38,2.7-6.64,6.72-6.44c0.58,0.03,1.15,0.04,1.72,0.04&#10;&#9;&#9;&#9;c18.8,0,33.97-15.76,33-34.75c-0.01-0.12-0.01-0.24-0.01-0.36c0-5.76,7.18-8.61,11.12-4.25c6.56,7.27,15.56,10.91,24.55,10.91&#10;&#9;&#9;&#9;c3.65,0,7.29-0.6,10.77-1.79l41.28,105.96C274.88,385.07,268.11,396.46,268.77,409.35z"/></g><g><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="230.156" y1="339.714" x2="230.156" y2="311.299"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="230.156" y1="364.644" x2="230.156" y2="366.646"/></g><g><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="240.429" y1="83.83" x2="258.124" y2="83.83"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="248.276" y1="107.911" x2="265.97" y2="107.911"/></g></g></svg>`,e5=`<?xml version="1.0" encoding="UTF-8"?><svg version="1.1" id="svg3390" xml:space="preserve" width="682.66669" height="682.66669" viewBox="0 0 682.66669 682.66669" xmlns="http://www.w3.org/2000/svg"><defs id="defs3394"><clipPath clipPathUnits="userSpaceOnUse" id="clipPath3404"><path d="M 0,512 H 512 V 0 H 0 Z" id="path3402"/></clipPath></defs><g id="g3396" transform="matrix(1.3333333,0,0,-1.3333333,0,682.66667)"><g id="g3398"><g id="g3400" clip-path="url(#clipPath3404)"><g id="g3406" transform="translate(451.7344)"><path d="m 0,0 h -391.469 c -11.379,0 -20.603,9.225 -20.603,20.604 v 470.792 c 0,11.379 9.224,20.604 20.603,20.604 L 0,512 c 11.379,0 20.604,-9.225 20.604,-20.604 V 20.604 C 20.604,9.225 11.379,0 0,0" style="fill: #efe6e6; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3408"/></g><g id="g3410" transform="translate(472.3376,41.2072)"><path d="m 0,0 c -216.202,0 -391.468,175.266 -391.468,391.468 v 79.325 h -20.604 c -11.379,0 -20.604,-9.225 -20.604,-20.604 V -20.604 c 0,-11.379 9.225,-20.603 20.604,-20.603 H -20.603 C -9.224,-41.207 0,-31.983 0,-20.604 Z" style="fill: #e2d7d7; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3412"/></g><g id="g3414" transform="translate(235.3964,198.1382)"><path d="M 0,0 H 195.734 V 272.655 H 82.414 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3416"/></g><g id="g3418" transform="translate(235.3964,198.1382)"><path d="M 0,0 H 195.734 V 272.655 H 82.414 Z" style="fill: #5ad6ff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3420"/></g><g id="g3422" transform="translate(80.8692,198.1382)"><path d="m 0,0 h 113.32 l 82.414,272.655 H 0 Z" style="fill: #f4e74d; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3424"/></g><g id="g3426" transform="translate(80.8692,432.6757)"><path d="M 0,0 V -234.537 H 78.01 C 29.021,-169.169 0,-87.974 0,0" style="fill: #eedb00; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3428"/></g><path d="M 431.131,41.207 H 80.869 v 115.724 h 350.262 z" style="fill: #b18cd9; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3430"/><g id="g3432" transform="translate(194.475,156.931)"><path d="m 0,0 h -113.606 v -115.724 h 350.262 v 2.149 C 144.487,-103.933 61.838,-62.31 0,0" style="fill: #996acc; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3434"/></g><g id="g3436" transform="translate(213.2632,94.3332)"><path d="m 0,0 c 0,-10.991 -11.188,-19.901 -24.99,-19.901 -13.801,0 -24.989,8.91 -24.989,19.901 0,10.991 11.188,19.9 24.989,19.9 C -11.188,19.9 0,10.991 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3438"/></g><g id="g3440" transform="translate(298.7368,94.3332)"><path d="m 0,0 c 0,-10.991 11.188,-19.901 24.99,-19.901 13.801,0 24.989,8.91 24.989,19.901 0,10.991 -11.188,19.9 -24.989,19.9 C 11.188,19.9 0,10.991 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3442"/></g><g id="g3444" transform="translate(202.8374,123.7057)"><path d="M 0,0 V -10.216" style="\r
              fill: none;\r
              stroke: #3d4751;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path3446"/></g><g id="g3448" transform="translate(309.1625,123.7057)"><path d="M 0,0 V -10.216" style="\r
              fill: none;\r
              stroke: #3d4751;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path3450"/></g><g id="g3452" transform="translate(241.984,113.7942)"><path d="m 0,0 c 3.408,-3.911 8.421,-6.385 14.016,-6.385 5.595,0 10.608,2.474 14.016,6.385" style="\r
              fill: none;\r
              stroke: #3d4751;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path3454"/></g><g id="g3456" transform="translate(150.0629,447.8862)"><path d="m 0,0 33.436,22.907 h -102.63 v -161.294 l 21.382,72.58 59.96,-46.151 -25.363,71.287 75.636,-2.093 z" style="fill: #fd5c6f; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3458"/></g><g id="g3460" transform="translate(80.8692,432.6757)"><path d="m 0,0 v -123.177 l 10.122,34.358 C 3.502,-60.282 0,-30.55 0,0" style="fill: #f6334c; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3462"/></g><g id="g3464" transform="translate(431.1308,271.141)"><path d="m 0,0 -57.698,-44.41 24.406,68.598 -72.782,-2.014 60.066,41.15 -60.066,41.151 72.782,-2.014 -24.406,68.597 L 0,126.649 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3466"/></g></g></g></g></svg>`,t5=`<?xml version="1.0" encoding="UTF-8"?><svg version="1.1" id="svg5007" xml:space="preserve" width="682.66669" height="682.66669" viewBox="0 0 682.66669 682.66669" xmlns="http://www.w3.org/2000/svg"><defs id="defs5011"><clipPath clipPathUnits="userSpaceOnUse" id="clipPath5021"><path d="M 0,512 H 512 V 0 H 0 Z" id="path5019"/></clipPath></defs><g id="g5013" transform="matrix(1.3333333,0,0,-1.3333333,0,682.66667)"><g id="g5015"><g id="g5017" clip-path="url(#clipPath5021)"><g id="g5023" transform="translate(446,7.5)"><path d="m 0,0 h -380 c -11.046,0 -20,8.954 -20,20 v 457 c 0,11.046 8.954,20 20,20 H 0 c 11.046,0 20,-8.954 20,-20 V 20 C 20,8.954 11.046,0 0,0" style="fill: #efe6e6; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5025"/></g><g id="g5027" transform="translate(465.9996,47.5)"><path d="m 0,0 c -209.868,0 -380,170.132 -380,380 v 77 h -20 c -11.045,0 -20,-8.954 -20,-20 V -20 c 0,-11.046 8.955,-20 20,-20 h 380 c 11.046,0 20,8.954 20,20 z" style="fill: #e2d7d7; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5029"/></g><g id="g5031" transform="translate(236,199.8333)"><path d="M 0,0 H 190 V 264.667 H 80 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5033"/></g><g id="g5035" transform="translate(236,199.8333)"><path d="M 0,0 H 190 V 264.667 H 80 Z" style="fill: #5ad6ff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5037"/></g><g id="g5039" transform="translate(86,199.8333)"><path d="m 0,0 h 110 l 80,264.667 H 0 Z" style="fill: #f4e74d; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5041"/></g><g id="g5043" transform="translate(86,427.4996)"><path d="M 0,0 V -227.666 H 75.725 C 28.171,-164.213 0,-85.397 0,0" style="fill: #eedb00; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5045"/></g><path d="M 426,47.5 H 86 v 112.333 h 340 z" style="fill: #b18cd9; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5047"/><g id="g5049" transform="translate(196.2775,159.8334)"><path d="m 0,0 h -110.278 v -112.333 h 340 v 2.085 C 140.254,-100.888 60.026,-60.484 0,0" style="fill: #996acc; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5051"/></g><g id="g5053" transform="translate(214.5152,99.0695)"><path d="m 0,0 c 0,-10.669 -10.861,-19.318 -24.258,-19.318 -13.397,0 -24.257,8.649 -24.257,19.318 0,10.669 10.86,19.317 24.257,19.317 C -10.861,19.317 0,10.669 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5055"/></g><g id="g5057" transform="translate(297.4848,99.0695)"><path d="m 0,0 c 0,-10.669 10.861,-19.318 24.258,-19.318 13.397,0 24.257,8.649 24.257,19.318 0,10.669 -10.86,19.317 -24.257,19.317 C 10.861,19.317 0,10.669 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5059"/></g><g id="g5061" transform="translate(204.3949,127.5815)"><path d="M 0,0 V -9.916" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5063"/></g><g id="g5065" transform="translate(307.605,127.5815)"><path d="M 0,0 V -9.916" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5067"/></g><g id="g5069" transform="translate(242.3946,117.9604)"><path d="m 0,0 c 3.308,-3.796 8.175,-6.198 13.605,-6.198 5.431,0 10.298,2.402 13.606,6.198" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5071"/></g><g id="g5073" transform="translate(153.1665,442.2645)"><path d="m 0,0 32.456,22.235 h -99.623 v -156.568 l 20.756,70.454 58.203,-44.799 -24.62,69.199 73.42,-2.032 z" style="fill: #fd5c6f; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5075"/></g><g id="g5077" transform="translate(86,427.4996)"><path d="m 0,0 v -119.568 l 9.825,33.351 C 3.399,-58.516 0,-29.655 0,0" style="fill: #f6334c; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5079"/></g><g id="g5081" transform="translate(426,270.6974)"><path d="m 0,0 -56.008,-43.108 23.692,66.587 -70.65,-1.955 58.306,39.945 -58.306,39.945 70.65,-1.955 -23.692,66.588 L 0,122.939 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5083"/></g><g id="g5085" transform="translate(446,7.5)"><path d="m 0,0 h -380 c -11.046,0 -20,8.954 -20,20 v 457 c 0,11.046 8.954,20 20,20 H 0 c 11.046,0 20,-8.954 20,-20 V 20 C 20,8.954 11.046,0 0,0 Z" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5087"/></g><g id="g5089" transform="translate(426,346.167)"><path d="m 0,0 v 118.333 h -110 l -80,-264.667 H 0 V -28" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5091"/></g><g id="g5093" transform="translate(86,199.8333)"><path d="m 0,0 h 110 l 80,264.667 H 0 Z" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5095"/></g><g id="g5097" transform="translate(154.0172,159.8334)"><path d="m 0,0 h 271.983 v -112.333 h -340 V 0 H -28" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5099"/></g><g id="g5101" transform="translate(86,307.9314)"><path d="m 0,0 20.756,70.454 58.203,-44.799 -24.62,69.199 73.419,-2.032 -60.591,41.511 32.455,22.236" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5103"/></g><g id="g5105" transform="translate(426,270.6974)"><path d="m 0,0 -56.008,-43.108 23.692,66.587 -70.65,-1.955 58.306,39.945 -58.306,39.945 70.65,-1.955 -23.692,66.588 L 0,122.939" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5107"/></g></g></g></g></svg>`,r5='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><g><g><path d="m427.508 512h-343.02c-5.69 0-10.302-4.612-10.302-10.302v-491.396c0-5.69 4.612-10.302 10.302-10.302h343.02c5.69 0 10.302 4.612 10.302 10.302v491.396c-.001 5.69-4.613 10.302-10.302 10.302z" fill="#f2eff2"/></g></g><path d="m427.512 0h-41.238c5.687 0 10.302 4.615 10.302 10.302v36.12l-18.016 49.462 18.016 36.952v51.701l-13.787 87.003 13.787 55.974v51.669l-18.016 52.406 18.016 34.008v36.1c0 5.687-4.615 10.302-10.302 10.302h41.238c5.687 0 10.302-4.615 10.302-10.302v-491.395c0-5.687-4.615-10.302-10.302-10.302z" fill="#e1dde1"/><path d="m396.6 46.36v86.52c0 2.85-2.31 5.15-5.15 5.15h-110.11l-22.53-48.41 22.53-48.41h110.11c2.84 0 5.15 2.3 5.15 5.15z" fill="#3ad1e0"/><path d="m396.599 46.358v86.525c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#20bfd5"/><path d="m281.34 41.207h-39.904c-2.845 0-5.151 2.306-5.151 5.151v86.525c0 2.845 2.306 5.151 5.151 5.151h39.904z" fill="#23f1a8"/><path d="m304.73 470.79h-77.71l-39.22-20.29-39.23 20.29h-28.03c-2.84 0-5.15-2.3-5.15-5.15v-86.52c0-2.85 2.31-5.15 5.15-5.15h128.92c1.76 0 3.4.89 4.34 2.37l55.27 86.53c2.19 3.43-.27 7.92-4.34 7.92z" fill="#23f1a8"/><g><path d="m227.019 443.104v27.689h-78.446v-27.689c0-21.669 17.569-39.228 39.228-39.228 10.83 0 20.639 4.39 27.729 11.489 7.099 7.1 11.489 16.899 11.489 27.739z" fill="#ae6ad8"/><path d="m227.021 443.101v27.691h-29.061v-27.691c0-10.838-4.389-20.634-11.486-27.732-3.729-3.74-8.211-6.727-13.207-8.715 4.492-1.793 9.406-2.782 14.536-2.782 10.827 0 20.635 4.389 27.732 11.497 7.097 7.098 11.486 16.895 11.486 27.732z" fill="#975bbb"/></g><path d="m304.728 470.793h-30.926c4.069 0 6.531-4.492 4.347-7.922l-55.269-86.525c-.948-1.483-2.586-2.38-4.347-2.38h30.926c1.762 0 3.4.896 4.347 2.38l55.269 86.525c2.184 3.43-.278 7.922-4.347 7.922z" fill="#27e19d"/><path d="m391.448 373.966h-81.106c-4.068 0-6.531 4.495-4.341 7.924l55.269 86.525c.946 1.482 2.583 2.378 4.341 2.378h25.837c2.845 0 5.151-2.306 5.151-5.151v-86.525c0-2.845-2.306-5.151-5.151-5.151z" fill="#ae6ad8"/><path d="m396.599 379.117v86.525c0 2.843-2.308 5.151-5.151 5.151h-25.837c-.907 0-1.772-.237-2.534-.68 1.556-.886 2.596-2.555 2.596-4.471v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#975bbb"/><g><path d="m195.602 46.358v86.525c0 2.845-2.306 5.151-5.151 5.151h-69.91c-2.845 0-5.151-2.306-5.151-5.151v-86.525c0-2.845 2.306-5.151 5.151-5.151h69.91c2.845 0 5.151 2.306 5.151 5.151z" fill="#3ad1e0"/><path d="m195.6 46.358v86.525c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#20bfd5"/></g><g><path d="m396.6 184.39v143.22c0 2.84-2.31 5.15-5.15 5.15h-30.93l-104.53-27.53-104.52 27.53h-30.93c-2.84 0-5.15-2.31-5.15-5.15v-143.22c0-2.84 2.31-5.15 5.15-5.15h47.77l87.68 16.15 87.69-16.15h47.77c2.84 0 5.15 2.31 5.15 5.15z" fill="#fb54b6"/></g><path d="m151.473 332.759c0-57.729 46.798-104.527 104.527-104.527s104.527 46.798 104.527 104.527z" fill="#fb9927"/><path d="m360.522 332.759h-35.397c0-51.694-37.519-94.612-86.824-103.028 5.748-.979 11.662-1.494 17.699-1.494 57.731 0 104.522 46.79 104.522 104.522z" fill="#f98824"/><g><path d="m396.599 184.392v143.216c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-143.216c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#fb33a8"/></g><g><g><path d="m345.43 247.027c-.144 0-.299 0-.453-.01-24.024-1.226-43.947 17.946-43.947 41.722 0 .721.021 1.442.051 2.174.268 5.079-3.853 8.489-8.128 8.489-2.112 0-4.244-.814-5.913-2.678-8.293-9.189-19.676-13.794-31.039-13.794s-22.746 4.605-31.039 13.794c-1.669 1.865-3.801 2.678-5.913 2.678-4.275 0-8.396-3.41-8.128-8.489.031-.731.041-1.453.041-2.174 0-23.777-19.924-42.948-43.937-41.722-.155.01-.309.01-.464.01-7.263 0-10.879-9.076-5.357-14.062 9.189-8.293 13.794-19.666 13.794-31.039 0-7.912-2.225-15.813-6.686-22.685h175.378c-4.461 6.871-6.686 14.773-6.686 22.685 0 11.373 4.605 22.746 13.794 31.039 5.521 4.986 1.905 14.062-5.368 14.062z" fill="#fdef63"/><g><g id="XMLID_00000127012381744132405410000009872483291948348836_"><path d="m280.138 231.696c-4.268 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v.107c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g><g id="XMLID_00000080918978500845250090000017315552773041050031_"><path d="m256 231.696c-4.267 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726 4.268 0 7.726 3.459 7.726 7.726v.107c0 4.267-3.458 7.726-7.726 7.726z" fill="#554e55"/></g><g id="XMLID_00000140711681861242238370000008769002181148908969_"><path d="m231.862 231.696c-4.267 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v.107c.001 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g></g><path d="m345.43 247.037c-.155 0-.299 0-.443-.021-24.034-1.226-43.948 17.956-43.948 41.722 0 .721.01 1.432.052 2.174.258 5.079-3.863 8.499-8.128 8.499-2.122 0-4.255-.824-5.924-2.689-6.954-7.685-16.05-12.167-25.507-13.423 29.968-14.804 50.582-45.678 50.582-81.364 0-7.84-.999-15.442-2.864-22.695h34.429c-4.45 6.871-6.676 14.783-6.676 22.685 0 11.373 4.605 22.757 13.784 31.05 5.532 4.966 1.926 14.062-5.357 14.062z" fill="#f3d730"/></g></g><g><g><g><circle cx="187.8" cy="385.284" fill="#d8b2ec" r="25.455"/></g></g></g><g><g id="XMLID_00000028301319025648580530000009457246182494066313_"><path d="m316.443 111.45c-4.258 0-7.714-3.445-7.726-7.705-.012-4.267 3.438-7.736 7.705-7.747l41.222-.114h.021c4.258 0 7.714 3.445 7.726 7.705.012 4.267-3.438 7.736-7.705 7.747l-41.222.114c-.007 0-.014 0-.021 0z" fill="#f2eff2"/></g><g><path d="m357.665 83.243h-21.761c-4.268 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h21.761c4.268 0 7.726 3.459 7.726 7.726s-3.458 7.726-7.726 7.726z" fill="#f2eff2"/></g></g></g></svg>',n5=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve" width="512" height="512"><g><g><g><path style="fill: #f2eff2" d="M422.485,504.5H89.515c-5.523,0-10-4.477-10-10v-477c0-5.523,4.477-10,10-10h332.971&#10;&#9;&#9;&#9;&#9;c5.523,0,10,4.477,10,10v477C432.485,500.023,428.008,504.5,422.485,504.5z"/></g></g><g><g><path style="fill: #e1dde1" d="M432.49,17.5v477c0,5.52-4.48,10-10,10h-40.03c5.52,0,10-4.48,10-10v-477c0-5.52-4.48-10-10-10&#10;&#9;&#9;&#9;&#9;h40.03C428.01,7.5,432.49,11.98,432.49,17.5z"/></g></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M158.639,7.5H89.515c-5.523,0-10,4.477-10,10v477c0,5.523,4.477,10,10,10h332.971c5.523,0,10-4.477,10-10v-477&#10;&#9;&#9;&#9;c0-5.523-4.477-10-10-10H191.801"/></g><path style="fill: #3ad1e0" d="M392.482,52.5v83.99c0,2.761-2.239,5-5,5H241.866c-2.761,0-5-2.239-5-5V52.5c0-2.761,2.239-5,5-5&#10;&#9;&#9;h145.617C390.244,47.5,392.482,49.739,392.482,52.5z"/><path style="fill: #20bfd5" d="M392.482,52.5v83.99c0,2.76-2.24,5-5,5h-30.02c2.76,0,5-2.24,5-5V52.5c0-2.76-2.24-5-5-5h30.02&#10;&#9;&#9;C390.242,47.5,392.482,49.74,392.482,52.5z"/><path style="fill: #26d192" d="M280.6,47.5h-38.735c-2.761,0-5,2.239-5,5v83.99c0,2.761,2.239,5,5,5H280.6V47.5z"/><line style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " x1="280.6" y1="141.49" x2="280.6" y2="47.5"/><path style="fill: #23f1a8" d="M124.512,370.51h125.143c1.706,0,3.295,0.87,4.214,2.308l53.65,83.99&#10;&#9;&#9;c2.126,3.328-0.264,7.692-4.214,7.692H124.512c-2.761,0-5-2.239-5-5v-83.99C119.512,372.749,121.751,370.51,124.512,370.51z"/><g><path style="fill: #ae6ad8" d="M227.87,437.622V464.5h-76.148v-26.878c0-21.034,17.054-38.079,38.079-38.079&#10;&#9;&#9;&#9;c10.512,0,20.034,4.261,26.916,11.153C223.609,417.588,227.87,427.1,227.87,437.622z"/><path style="fill: #975bbb" d="M227.872,437.62v26.88h-28.21v-26.88c0-10.52-4.26-20.03-11.15-26.92&#10;&#9;&#9;&#9;c-3.62-3.63-7.97-6.53-12.82-8.46c4.36-1.74,9.13-2.7,14.11-2.7c10.51,0,20.03,4.26,26.92,11.16&#10;&#9;&#9;&#9;C223.612,417.59,227.872,427.1,227.872,437.62z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M151.722,464.5v-26.878c0-21.034,17.054-38.079,38.079-38.079c10.512,0,20.034,4.261,26.916,11.153&#10;&#9;&#9;&#9;c6.892,6.892,11.153,16.404,11.153,26.926V464.5"/></g><path style="fill: #27e19d" d="M303.302,464.5h-30.02c3.95,0,6.34-4.36,4.22-7.69l-53.65-83.99c-0.92-1.44-2.51-2.31-4.22-2.31&#10;&#9;&#9;h30.02c1.71,0,3.3,0.87,4.22,2.31l53.65,83.99C309.642,460.14,307.252,464.5,303.302,464.5z"/><path style="fill: #ae6ad8" d="M387.482,370.51h-78.73c-3.949,0-6.34,4.363-4.214,7.692l53.65,83.99&#10;&#9;&#9;c0.919,1.438,2.507,2.308,4.214,2.308h25.08c2.761,0,5-2.239,5-5v-83.99C392.482,372.749,390.244,370.51,387.482,370.51z"/><path style="fill: #975bbb" d="M392.482,375.51v83.99c0,2.76-2.24,5-5,5h-25.08c-0.88,0-1.72-0.23-2.46-0.66&#10;&#9;&#9;c1.51-0.86,2.52-2.48,2.52-4.34v-83.99c0-2.76-2.24-5-5-5h30.02C390.242,370.51,392.482,372.75,392.482,375.51z"/><path style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " d="&#10;&#9;&#9;M392.482,52.5v83.99c0,2.761-2.239,5-5,5H241.866c-2.761,0-5-2.239-5-5V52.5c0-2.761,2.239-5,5-5h145.617&#10;&#9;&#9;C390.244,47.5,392.482,49.739,392.482,52.5z"/><g><path style="fill: #3ad1e0" d="M197.374,52.5v83.99c0,2.761-2.239,5-5,5h-67.862c-2.761,0-5-2.239-5-5V52.5c0-2.761,2.239-5,5-5&#10;&#9;&#9;&#9;h67.862C195.135,47.5,197.374,49.739,197.374,52.5z"/><path style="fill: #20bfd5" d="M197.372,52.5v83.99c0,2.76-2.24,5-5,5h-30.02c2.76,0,5-2.24,5-5V52.5c0-2.76-2.24-5-5-5h30.02&#10;&#9;&#9;&#9;C195.132,47.5,197.372,49.74,197.372,52.5z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M197.374,52.5v83.99c0,2.761-2.239,5-5,5h-67.862c-2.761,0-5-2.239-5-5V52.5c0-2.761,2.239-5,5-5h67.862&#10;&#9;&#9;&#9;C195.135,47.5,197.374,49.739,197.374,52.5z"/></g><g><path style="fill: #fb54b6" d="M124.512,181.49h262.97c2.761,0,5,2.239,5,5v139.02c0,2.761-2.239,5-5,5h-262.97&#10;&#9;&#9;&#9;c-2.761,0-5-2.239-5-5V186.49C119.512,183.729,121.751,181.49,124.512,181.49z"/></g><path style="fill: #fb9927" d="M154.537,330.51c0-56.038,45.427-101.465,101.465-101.465s101.465,45.427,101.465,101.465H154.537z"/><path style="fill: #f98824" d="M357.462,330.51h-34.36c0-50.18-36.42-91.84-84.28-100.01c5.58-0.95,11.32-1.45,17.18-1.45&#10;&#9;&#9;C312.042,229.05,357.462,274.47,357.462,330.51z"/><path style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " d="&#10;&#9;&#9;M154.537,330.51c0-56.038,45.427-101.465,101.465-101.465s101.465,45.427,101.465,101.465"/><g><path style="fill: #fb33a8" d="M392.482,186.49v139.02c0,2.76-2.24,5-5,5h-30.02c2.76,0,5-2.24,5-5V186.49c0-2.76-2.24-5-5-5&#10;&#9;&#9;&#9;h30.02C390.242,181.49,392.482,183.73,392.482,186.49z"/></g><g><g><path style="fill: #fdef63" d="M342.812,247.29c-0.14,0-0.29,0-0.44-0.01c-23.32-1.19-42.66,17.42-42.66,40.5&#10;&#9;&#9;&#9;&#9;c0,0.7,0.02,1.4,0.05,2.11c0.26,4.93-3.74,8.24-7.89,8.24c-2.05,0-4.12-0.79-5.74-2.6c-8.05-8.92-19.1-13.39-30.13-13.39&#10;&#9;&#9;&#9;&#9;s-22.08,4.47-30.13,13.39c-1.62,1.81-3.69,2.6-5.74,2.6c-4.15,0-8.15-3.31-7.89-8.24c0.03-0.71,0.04-1.41,0.04-2.11&#10;&#9;&#9;&#9;&#9;c0-23.08-19.34-41.69-42.65-40.5c-0.15,0.01-0.3,0.01-0.45,0.01c-7.05,0-10.56-8.81-5.2-13.65c8.92-8.05,13.39-19.09,13.39-30.13&#10;&#9;&#9;&#9;&#9;c0-7.68-2.16-15.35-6.49-22.02h170.24c-4.33,6.67-6.49,14.34-6.49,22.02c0,11.04,4.47,22.08,13.39,30.13&#10;&#9;&#9;&#9;&#9;C353.382,238.48,349.872,247.29,342.812,247.29z"/><g><line id="XMLID_00000127012381744132405410000009872483291948348836_" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " x1="279.433" y1="224.908" x2="279.433" y2="224.805"/><line id="XMLID_00000080918978500845250090000017315552773041050031_" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " x1="256.002" y1="224.908" x2="256.002" y2="224.805"/><line id="XMLID_00000140711681861242238370000008769002181148908969_" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " x1="232.572" y1="224.908" x2="232.572" y2="224.805"/></g><path style="fill: #f3d730" d="M342.812,247.3c-0.15,0-0.29,0-0.43-0.02c-23.33-1.19-42.66,17.43-42.66,40.5&#10;&#9;&#9;&#9;&#9;c0,0.7,0.01,1.39,0.05,2.11c0.25,4.93-3.75,8.25-7.89,8.25c-2.06,0-4.13-0.8-5.75-2.61c-6.75-7.46-15.58-11.81-24.76-13.03&#10;&#9;&#9;&#9;&#9;c29.09-14.37,49.1-44.34,49.1-78.98c0-7.61-0.97-14.99-2.78-22.03h33.42c-4.32,6.67-6.48,14.35-6.48,22.02&#10;&#9;&#9;&#9;&#9;c0,11.04,4.47,22.09,13.38,30.14C353.382,238.47,349.882,247.3,342.812,247.3z"/></g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M341.122,181.49c-4.33,6.67-6.49,14.34-6.49,22.02c0,11.04,4.47,22.08,13.39,30.13c5.36,4.84,1.85,13.65-5.21,13.65&#10;&#9;&#9;&#9;c-0.14,0-0.29,0-0.44-0.01c-23.32-1.19-42.66,17.42-42.66,40.5c0,0.7,0.02,1.4,0.05,2.11c0.26,4.93-3.74,8.24-7.89,8.24&#10;&#9;&#9;&#9;c-2.05,0-4.12-0.79-5.74-2.6c-8.05-8.92-19.1-13.39-30.13-13.39s-22.08,4.47-30.13,13.39c-1.62,1.81-3.69,2.6-5.74,2.6&#10;&#9;&#9;&#9;c-4.15,0-8.15-3.31-7.89-8.24c0.03-0.71,0.04-1.41,0.04-2.11c0-23.08-19.34-41.69-42.65-40.5c-0.15,0.01-0.3,0.01-0.45,0.01&#10;&#9;&#9;&#9;c-7.05,0-10.56-8.81-5.2-13.65c8.92-8.05,13.39-19.09,13.39-30.13c0-7.68-2.16-15.35-6.49-22.02"/></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M208.726,181.49h-84.213c-2.761,0-5,2.239-5,5v139.02c0,2.761,2.239,5,5,5h262.97c2.761,0,5-2.239,5-5V186.49c0-2.761-2.239-5-5-5&#10;&#9;&#9;&#9;H241.888"/></g><path style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " d="&#10;&#9;&#9;M124.512,370.51h125.143c1.706,0,3.295,0.87,4.214,2.308l53.65,83.99c2.126,3.328-0.264,7.692-4.214,7.692H124.512&#10;&#9;&#9;c-2.761,0-5-2.239-5-5v-83.99C119.512,372.749,121.751,370.51,124.512,370.51z"/><path style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " d="&#10;&#9;&#9;M392.482,397.976V375.51c0-2.761-2.239-5-5-5h-78.73c-3.949,0-6.34,4.363-4.214,7.692l53.65,83.99&#10;&#9;&#9;c0.919,1.438,2.507,2.308,4.214,2.308h25.08c2.761,0,5-2.239,5-5v-28.362"/><g><g><g><circle style="fill: #d8b2ec" cx="189.8" cy="381.497" r="24.709"/><circle style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " cx="189.8" cy="381.497" r="24.709"/></g></g></g><g><line id="XMLID_00000028301319025648580530000009457246182494066313_" style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="314.674" y1="108.185" x2="354.689" y2="108.075"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="333.566" y1="80.805" x2="354.689" y2="80.805"/></g></g></svg>`,i5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-category" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4h6v6h-6z"/><path d="M14 4h6v6h-6z"/><path d="M4 14h6v6h-6z"/><path d="M17 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/></svg>',o5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-check" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 12l5 5l10 -10"/></svg>',a5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-left"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 6l-6 6l6 6"/></svg>',s5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 6l6 6l-6 6"/></svg>',l5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-circle-check"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 12l2 2l4 -4"/></svg>',c5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-circle-x"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M10 10l4 4m0 -4l-4 4"/></svg>',d5=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-desktop" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M7 20h10"/><path d="M9 16v4"/><path d="M15 16v4"/></svg>\r
`,u5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-floppy" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2"/><path d="M12 14m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M14 4l0 4l-6 0l0 -4"/></svg>',h5=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-mobile" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M11 4h2"/><path d="M12 17v.01"/></svg>\r
`,f5=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-tablet" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 4a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1z"/><path d="M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/></svg>\r
`,p5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-dots-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>',m5='<svg id="Capa_1" enable-background="new 0 0 512 512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><g><g><path d="m369.32 512h-226.64c-45.516 0-82.414-36.898-82.414-82.414v-347.172c0-45.516 36.898-82.414 82.414-82.414h226.64c45.516 0 82.414 36.898 82.414 82.414v347.171c0 45.517-36.898 82.415-82.414 82.415z" fill="#636978"/></g><g><path d="m225.095 450.189v-388.378c0-34.137 27.673-61.811 61.81-61.811h-144.225c-45.516 0-82.414 36.898-82.414 82.414v347.171c0 45.516 36.898 82.414 82.414 82.414h144.225c-34.137.001-61.81-27.673-61.81-61.81z" fill="#555a66"/></g><g><path d="m369.32 61.811h-226.64c-11.379 0-20.604 9.225-20.604 20.604v336.869c0 11.379 9.225 20.604 20.604 20.604h226.64c11.379 0 20.604-9.225 20.604-20.604v-336.87c0-11.379-9.225-20.603-20.604-20.603z" fill="#96e8ff"/></g><g><path d="m122.076 82.414v336.869c0 11.379 9.225 20.604 20.604 20.604h82.414v-378.076h-82.414c-11.379 0-20.604 9.224-20.604 20.603z" fill="#80dbff"/></g><g><path d="m256 111.277c-27.66-8.24-55.124-9.125-82.742-2.655-5.835 1.367-9.975 6.555-9.975 12.548v95.771c0 6.566 6.064 11.463 12.479 10.063 23.872-5.21 47.636-4.921 71.52.866 5.731 1.389 11.704 1.389 17.435 0 23.884-5.788 47.648-6.077 71.52-.866 6.415 1.4 12.479-3.497 12.479-10.063 0-40.343 0-55.429 0-95.771 0-5.993-4.139-11.181-9.975-12.548-27.617-6.471-55.081-5.585-82.741 2.655z" fill="#fff"/></g><g><path d="m173.258 108.622c-5.835 1.367-9.975 6.555-9.975 12.548v95.771c0 6.566 6.064 11.463 12.479 10.063 23.872-5.21 47.636-4.921 71.52.866 2.866.694 5.791 1.041 8.717 1.041v-117.634c-27.659-8.24-55.123-9.126-82.741-2.655z" fill="#f5fafc"/></g><g><path d="m205.037 104.432c-10.584.315-21.171 1.704-31.781 4.19-5.834 1.367-9.973 6.56-9.973 12.552v95.761c0 6.547 6.037 11.478 12.432 10.08 23.888-5.221 47.667-4.935 71.567.856 2.866.694 8.717 1.042 8.717 1.042 0-13.231-13.741-21.854-26.952-27.087-14.54-5.759-24.011-19.905-24.011-35.544v-61.85z" fill="#e1f1fa"/></g><g><g><path d="m338.414 289.266h-164.829c-4.142 0-7.5-3.357-7.5-7.5s3.358-7.5 7.5-7.5h164.829c4.143 0 7.5 3.357 7.5 7.5s-3.357 7.5-7.5 7.5z" fill="#19cffc"/></g><g><path d="m338.414 330.473h-164.829c-4.142 0-7.5-3.357-7.5-7.5s3.358-7.5 7.5-7.5h164.829c4.143 0 7.5 3.357 7.5 7.5s-3.357 7.5-7.5 7.5z" fill="#19cffc"/></g><g><g><path d="m191.667 385.134c-4.142 0-7.5-3.357-7.5-7.5v-12.362c0-4.143 3.358-7.5 7.5-7.5s7.5 3.357 7.5 7.5v12.362c0 4.142-3.358 7.5-7.5 7.5z" fill="#495560"/></g><g><path d="m320.333 385.134c-4.143 0-7.5-3.357-7.5-7.5v-12.362c0-4.143 3.357-7.5 7.5-7.5s7.5 3.357 7.5 7.5v12.362c0 4.142-3.357 7.5-7.5 7.5z" fill="#495560"/></g><g><path d="m256 392.493c-8.668 0-16.911-3.754-22.615-10.3-2.721-3.123-2.396-7.86.727-10.582 3.122-2.721 7.86-2.396 10.582.727 2.855 3.276 6.976 5.155 11.307 5.155s8.452-1.879 11.307-5.155c2.723-3.122 7.457-3.447 10.582-.727 3.122 2.722 3.448 7.459.727 10.582-5.706 6.546-13.949 10.3-22.617 10.3z" fill="#495560"/></g></g></g></g><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/></svg>',g5=`<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve"><g><path style="fill: #636978" d="M366,504.5H146c-44.183,0-80-35.817-80-80v-337c0-44.183,35.817-80,80-80h220&#10;&#9;&#9;c44.183,0,80,35.817,80,80v337C446,468.683,410.183,504.5,366,504.5z"/><path style="fill: #555a66" d="M226,444.5v-377c0-33.137,26.863-60,60-60H146c-44.183,0-80,35.817-80,80v337&#10;&#9;&#9;c0,44.183,35.817,80,80,80h140C252.863,504.5,226,477.637,226,444.5z"/><path style="fill: #96e8ff" d="M366,67.5H146c-11.046,0-20,8.954-20,20v327c0,11.046,8.954,20,20,20h220c11.046,0,20-8.954,20-20&#10;&#9;&#9;v-327C386,76.454,377.046,67.5,366,67.5z"/><path style="fill: #80dbff" d="M126,87.5v327c0,11.046,8.954,20,20,20h80v-367h-80C134.954,67.5,126,76.454,126,87.5z"/><path style="fill: #ffffff" d="M256,115.517c-26.85-7.998-53.509-8.858-80.318-2.577c-5.664,1.327-9.682,6.363-9.682,12.18&#10;&#9;&#9;c0,39.161,0,53.805,0,92.965c0,6.374,5.886,11.128,12.113,9.768c23.172-5.058,46.241-4.777,69.425,0.841&#10;&#9;&#9;c5.563,1.348,11.361,1.348,16.924,0c23.184-5.618,46.252-5.898,69.425-0.841c6.227,1.359,12.113-3.395,12.113-9.768&#10;&#9;&#9;c0-39.161,0-53.805,0-92.965c0-5.818-4.018-10.853-9.682-12.18C309.509,106.659,282.85,107.518,256,115.517z"/><path style="fill: #f5fafc" d="M175.682,112.94c-5.664,1.327-9.682,6.363-9.682,12.18c0,39.161,0,53.805,0,92.965&#10;&#9;&#9;c0,6.374,5.886,11.128,12.113,9.769c23.172-5.058,46.241-4.777,69.425,0.841c2.782,0.674,5.622,1.011,8.462,1.011V115.517&#10;&#9;&#9;C229.15,107.518,202.491,106.659,175.682,112.94z"/><path style="fill: #e1f1fa" d="M206.53,108.873c-10.274,0.306-20.551,1.654-30.85,4.067c-5.663,1.327-9.681,6.368-9.681,12.184&#10;&#9;&#9;c0,39.155,0,53.801,0,92.955c0,6.355,5.86,11.141,12.068,9.785c23.188-5.068,46.271-4.791,69.47,0.831&#10;&#9;&#9;c2.782,0.674,8.462,1.011,8.462,1.011c0-12.844-13.338-21.214-26.163-26.293c-14.114-5.59-23.307-19.322-23.307-34.502V108.873z"/><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M366,504.5H146c-44.183,0-80-35.817-80-80v-337c0-44.183,35.817-80,80-80h220c44.183,0,80,35.817,80,80v337&#10;&#9;&#9;&#9;C446,468.683,410.183,504.5,366,504.5z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M126,398.01v16.49c0,11.046,8.954,20,20,20h220c11.046,0,20-8.954,20-20v-327c0-11.046-8.954-20-20-20H146&#10;&#9;&#9;&#9;c-11.046,0-20,8.954-20,20v280.51"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="176" y1="281.01" x2="336" y2="281.01"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="176" y1="321.01" x2="336" y2="321.01"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M286.144,109.53c-10.033,0.992-20.075,2.987-30.144,5.986c-26.85-7.998-53.509-8.858-80.318-2.577&#10;&#9;&#9;&#9;c-5.664,1.327-9.682,6.363-9.682,12.18c0,39.161,0,53.805,0,92.965c0,6.374,5.886,11.128,12.113,9.768&#10;&#9;&#9;&#9;c23.172-5.058,46.241-4.777,69.425,0.841c5.563,1.348,11.361,1.348,16.924,0c23.184-5.618,46.252-5.898,69.425-0.841&#10;&#9;&#9;&#9;c6.227,1.359,12.113-3.395,12.113-9.768c0-39.161,0-53.805,0-92.965c0-5.818-4.018-10.853-9.682-12.18&#10;&#9;&#9;&#9;c-6.702-1.57-13.395-2.694-20.084-3.372"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="256" y1="115.517" x2="256" y2="229.706"/><g><line style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " x1="193.551" y1="362.07" x2="193.551" y2="374.07"/><line style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " x1="318.449" y1="362.07" x2="318.449" y2="374.07"/><path style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " d="&#10;&#9;&#9;&#9;&#9;M239.536,373.713c4.003,4.594,9.892,7.501,16.464,7.501c6.572,0,12.461-2.907,16.464-7.501"/></g></g></g><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/></svg>`,v5='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><path d="m449.945 61.818v388.363c0 34.144-27.684 61.818-61.818 61.818h-264.254c-34.134 0-61.818-27.674-61.818-61.818v-388.363c0-34.144 27.684-61.818 61.818-61.818h264.253c34.135 0 61.819 27.674 61.819 61.818z" fill="#808fa4"/><path d="m188.464 512h-64.59c-34.134 0-61.818-27.674-61.818-61.818v-388.364c-.001-34.144 27.683-61.818 61.817-61.818h50.341c-7.367 6.574-15.218 18.092-15.218 37.359v423.909c.001 0-.215 30.24 29.468 50.732z" fill="#64768e"/><path d="m418.912 61.942v147.509l-194.274 13.033 77.912-191.451h85.453c17.072 0 30.909 13.837 30.909 30.909z" fill="#c5ced6"/><path d="m271.516 31.033-46.878 191.451-65.641-6.501-65.909-6.532 20.843-140.421 45.365-37.997z" fill="#abb6c4"/><path d="m159.296 31.033c-.196 2.009-.299 4.121-.299 6.326v178.624l-65.909-6.532v-147.509c0-17.072 13.837-30.909 30.909-30.909z" fill="#9ca9ba"/><path d="m313.676 222.484-18.885 196.428h-135.794l-51.732-35.968-14.177-142.46 65.909-5.379z" fill="#c5ced6"/><path d="m93.088 240.484 65.909-5.378v183.807h-35c-17.072 0-30.909-13.837-30.909-30.909z" fill="#abb6c4"/><path d="m418.912 240.484v147.519c0 17.072-13.837 30.909-30.909 30.909h-62.19l-12.137-196.428z" fill="#64768e"/><path d="m287.487 480.971h-62.974c-8.317 0-15.059-6.742-15.059-15.059v-.913c0-8.317 6.742-15.059 15.059-15.059h62.974c8.317 0 15.059 6.742 15.059 15.059v.913c0 8.316-6.743 15.059-15.059 15.059z" fill="#64768e"/><path d="m418.912 209.451v31.033h-77.644c-8.531 0-15.455 6.924-15.455 15.455v162.974h-31.022v-162.975c0-8.531-6.923-15.455-15.455-15.455h-120.34l-13.147-13.27 13.147-17.763h44.138c6.718 0 12.673-4.348 14.723-10.746l53.658-167.672h31.033l-50.65 158.255c-3.183 9.974 4.255 20.163 14.723 20.163h152.291z" fill="#e8ecf9"/><path d="m93.088 209.451h65.909v31.033h-65.909z" fill="#d7ddf5"/><g><g><path d="m129.509 332.474c-4.268 0-7.727-3.459-7.727-7.727v-12.364c0-4.268 3.459-7.727 7.727-7.727s7.727 3.459 7.727 7.727v12.364c0 4.268-3.459 7.727-7.727 7.727z" fill="#495560"/></g><g><path d="m258.191 332.474c-4.268 0-7.727-3.459-7.727-7.727v-12.364c0-4.268 3.459-7.727 7.727-7.727s7.727 3.459 7.727 7.727v12.364c.001 4.268-3.458 7.727-7.727 7.727z" fill="#495560"/></g><path d="m223.825 324.391c-4.268 0-7.727 3.459-7.727 7.727 0 3.952-3.215 7.167-7.166 7.167-3.952 0-7.167-3.215-7.167-7.167 0-4.268-3.459-7.727-7.727-7.727s-7.727 3.459-7.727 7.727c0 3.952-3.215 7.167-7.166 7.167-3.952 0-7.167-3.215-7.167-7.167 0-4.268-3.459-7.727-7.727-7.727s-7.727 3.459-7.727 7.727c0 12.473 10.148 22.621 22.621 22.621 5.7 0 10.911-2.124 14.894-5.616 3.982 3.492 9.193 5.616 14.894 5.616 12.473 0 22.62-10.148 22.62-22.621-.001-4.268-3.46-7.727-7.728-7.727z" fill="#495560"/></g></g></svg>',b5=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 511.941 511.941" xml:space="preserve" width="512" height="512"><g><g><path style="fill: #808fa4" d="M444.211,67.5v376.94c0,33.14-26.87,60-60,60H127.73c-33.13,0-60-26.86-60-60V67.5&#10;&#9;&#9;&#9;c0-33.14,26.87-60,60-60h256.48C417.341,7.5,444.211,34.361,444.211,67.5z"/><path style="fill: #64768e" d="M190.421,504.44h-62.69c-33.13,0-60-26.86-60-60V67.5c0-33.14,26.87-60,60-60h48.86&#10;&#9;&#9;&#9;c-7.15,6.38-14.77,17.56-14.77,36.26v411.44C161.821,455.201,161.611,484.551,190.421,504.44z"/><path style="fill: #c5ced6" d="M414.091,67.62v143.17l-188.56,12.65l75.62-185.82h82.94&#10;&#9;&#9;&#9;C400.661,37.62,414.091,51.051,414.091,67.62z"/><polygon style="fill: #abb6c4" points="271.031,37.62 225.531,223.44 161.821,217.131 97.85,210.79 118.08,74.5 162.111,37.62 &#9;&#9;&#10;&#9;&#9;&#9;"/><path style="fill: #9ca9ba" d="M162.111,37.62c-0.19,1.95-0.29,4-0.29,6.14v173.37l-63.97-6.34V67.62c0-16.57,13.43-30,30-30&#10;&#9;&#9;&#9;H162.111z"/><polygon style="fill: #c5ced6" points="311.951,223.44 293.62,414.091 161.821,414.091 111.611,379.181 97.85,240.911 &#10;&#9;&#9;&#9;161.821,235.69 &#9;&#9;"/><path style="fill: #abb6c4" d="M97.85,240.911l63.97-5.22v178.4h-33.97c-16.57,0-30-13.43-30-30V240.911z"/><path style="fill: #64768e" d="M414.091,240.911v143.18c0,16.57-13.43,30-30,30h-60.36l-11.78-190.65L414.091,240.911z"/><path style="fill: #64768e" d="M286.088,474.324h-60.235c-8.317,0-15.059-6.742-15.059-15.059v0&#10;&#9;&#9;&#9;c0-8.317,6.742-15.059,15.059-15.059h60.235c8.317,0,15.059,6.742,15.059,15.059v0&#10;&#9;&#9;&#9;C301.147,467.581,294.405,474.324,286.088,474.324z"/><path style="fill: #e8ecf9" d="M414.091,210.79v30.12h-75.36c-8.28,0-15,6.72-15,15v158.18h-30.11v-158.18c0-8.28-6.72-15-15-15&#10;&#9;&#9;&#9;h-116.8l-12.76-12.88l12.76-17.24h42.84c6.52,0,12.3-4.22,14.29-10.43l52.08-162.74h30.12l-49.16,153.6&#10;&#9;&#9;&#9;c-3.09,9.68,4.13,19.57,14.29,19.57H414.091z"/><rect x="97.85" y="210.79" style="fill: #d7ddf5" width="63.97" height="30.12"/></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M384.206,504.441H127.735c-33.137,0-60-26.863-60-60V67.5c0-33.137,26.863-60,60-60h256.471c33.137,0,60,26.863,60,60v376.941&#10;&#9;&#9;&#9;C444.206,477.578,417.343,504.441,384.206,504.441z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M384.088,414.088H127.853c-16.569,0-30-13.431-30-30V67.618c0-16.569,13.431-30,30-30h256.235c16.569,0,30,13.431,30,30v316.471&#10;&#9;&#9;&#9;C414.088,400.657,400.657,414.088,384.088,414.088z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M286.088,474.324h-60.235c-8.317,0-15.059-6.742-15.059-15.059c0-8.317,6.742-15.059,15.059-15.059h60.235&#10;&#9;&#9;&#9;c8.317,0,15.059,6.742,15.059,15.059C301.147,467.581,294.405,474.324,286.088,474.324z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M100.85,210.79h103.811c6.523,0,12.298-4.215,14.286-10.428L270.56,39.09"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M293.62,410.091v-154.18c0-8.284-6.716-15-15-15H100.85"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M411.091,240.911h-72.36c-8.284,0-15,6.716-15,15v154.18"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M300.616,39.291l-48.622,151.927c-3.098,9.679,4.124,19.572,14.286,19.572h144.81"/><g><line style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " x1="133.2" y1="310.695" x2="133.2" y2="322.695"/><line style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " x1="258.098" y1="310.695" x2="258.098" y2="322.695"/><g><path style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-miterlimit: 10;\r
            " d="M195.831,329.85&#10;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456s-14.456-6.472-14.456-14.456"/><path style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-miterlimit: 10;\r
            " d="M224.742,329.85&#10;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456s-14.456-6.472-14.456-14.456"/></g></g></g></g></svg>`,w5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-external-link" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/><path d="M11 13l9 -9"/><path d="M15 4h5v5"/></svg>',_5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-eye" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/></svg>',y5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-eye-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/><path d="M3 3l18 18"/></svg>',k5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-file-download" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M12 17v-6"/><path d="M9.5 14.5l2.5 2.5l2.5 -2.5"/></svg>',E5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-file-percent"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 17l4 -4"/><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M10 13h.01"/><path d="M14 17h.01"/></svg>',S5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-folder-open"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 19l2.757 -7.351a1 1 0 0 1 .936 -.649h12.307a1 1 0 0 1 .986 1.164l-.996 5.211a2 2 0 0 1 -1.964 1.625h-14.026a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v2" /></svg>',M5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-hand-click"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5"/><path d="M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5"/><path d="M14 10.5a1.5 1.5 0 0 1 3 0v1.5"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47"/><path d="M5 3l-1 -1"/><path d="M4 7h-1"/><path d="M14 3l1 -1"/><path d="M15 6h1"/></svg>',x5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-help"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 17l0 .01"/><path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"/></svg>',A5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-info-circle"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 9h.01"/><path d="M11 12h1v4h1"/></svg>',I5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-keyboard" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M2 6m0 2a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z"/><path d="M6 10l0 .01"/><path d="M10 10l0 .01"/><path d="M14 10l0 .01"/><path d="M18 10l0 .01"/><path d="M6 14l0 .01"/><path d="M18 14l0 .01"/><path d="M10 14l4 .01"/></svg>',C5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-bottombar"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M4 15l16 0"/></svg>',O5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-bottombar-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M4 15h1"/><path d="M19 15h1"/><path d="M9 15h1"/><path d="M14 15h1"/></svg>',T5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-dashboard"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" /><path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" /><path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" /><path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" /></svg>',L5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M9 4l0 16"/></svg>',R5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M9 4v1"/><path d="M9 9v1"/><path d="M9 14v1"/><path d="M9 19v1"/></svg>',$5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M15 4l0 16"/></svg>',P5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-right-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M15 4v1"/><path d="M15 9v1"/><path d="M15 14v1"/><path d="M15 19v1"/></svg>',D5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-list-numbers" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M11 6h9"/><path d="M11 12h9"/><path d="M12 18h8"/><path d="M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4"/><path d="M6 10v-6l-2 2"/></svg>',B5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-loader-2" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 3a9 9 0 1 0 9 9"/></svg>',z5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-location-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 18l-2 -4l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-3.14 8.697"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',N5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-menu-2" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/></svg>',H5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-menu-deep"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6h16"/><path d="M7 12h13"/><path d="M10 18h10"/></svg>',F5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-message" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 9h8"/><path d="M8 13h6"/><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z"/></svg>',G5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-moon" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/></svg>',W5='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><path d="m449.945 61.818v388.363c0 34.144-27.684 61.818-61.818 61.818h-264.253c-34.134 0-61.818-27.674-61.818-61.818v-388.363c-.001-34.144 27.684-61.818 61.818-61.818h264.253c34.133 0 61.818 27.674 61.818 61.818z" fill="#e8ecf9"/><path d="m207.555 512h-83.681c-34.134 0-61.818-27.674-61.818-61.818v-388.364c-.001-34.144 27.684-61.818 61.818-61.818h79.993c-11.292 3.421-26.809 12.446-26.809 36.256v436.87c0 26.479 19.854 35.783 30.497 38.874z" fill="#d7ddf5"/><path d="m403.396 62.004v139.751c0 8.541-6.924 15.455-15.455 15.455h-210.883l-51.556-21.729v-124.699l51.556-24.233h210.883c8.531 0 15.455 6.913 15.455 15.455z" fill="#c5ced6"/><path d="m177.058 46.549v170.66h-52.999c-8.531 0-15.455-6.913-15.455-15.455v-139.75c0-8.541 6.924-15.455 15.455-15.455z" fill="#abb6c4"/><path d="m217.209 279.213v8.036l-40.151 41.769-8.809 9.17-59.644 4.307 12.333-53.195 56.121-25.541h24.696c8.541-.001 15.454 6.923 15.454 15.454z" fill="#c5ced6"/><path d="m124.059 263.758h52.999v65.26l-8.809 9.17-59.644 4.307v-63.281c-.001-8.532 6.923-15.456 15.454-15.456z" fill="#abb6c4"/><path d="m217.209 334.365v60.407l-40.151 43.438-4.204 4.543-64.25-8.634 8.573-21.379-8.573-26.551 50.743-51.824z" fill="#c5ced6"/><path d="m177.058 334.365v103.845l-4.204 4.543-64.25-8.634v-47.93l50.743-51.824z" fill="#abb6c4"/><path d="m217.209 287.249v47.116c-2.823 1.731-5.121 4.368-6.388 7.696-2.359 6.182-8.253 9.984-14.496 9.984-1.844 0-3.719-.33-5.543-1.03-.546-.206-1.092-.381-1.638-.525-1.298-.34-2.596-.505-3.895-.505-2.916 0-5.749.824-8.191 2.339l-11.045-14.888 11.045-32.29c1.03.165 2.061.433 3.07.824.587.227 1.175.412 1.772.556 1.247.319 2.514.474 3.771.474 6.244 0 12.137-3.802 14.496-9.984.082-.206.165-.412.258-.608 2.493-5.821 8.191-9.376 14.239-9.376.845.001 1.69.073 2.545.217z" fill="#808fa4"/><path d="m177.058 305.146v47.178c-2.782 1.731-5.049 4.348-6.305 7.645-.196.505-.402.989-.649 1.453-2.669 5.316-8.108 8.521-13.847 8.521-.309 0-.618-.01-.927-.031-1.535-.093-3.091-.412-4.605-.999-1.824-.701-3.699-1.03-5.543-1.03-6.244 0-12.137 3.802-14.496 9.984s-8.242 9.984-14.496 9.984c-1.834 0-3.709-.33-5.533-1.03-.68-.258-1.36-.474-2.05-.628v-43.695c5.038-1.02 9.458-4.523 11.426-9.674 2.359-6.182 8.253-9.984 14.496-9.984 1.844 0 3.709.33 5.533 1.03 1.824.701 3.709 1.03 5.553 1.03 1.113 0 2.226-.124 3.297-.361 2.895-.629 5.574-2.081 7.686-4.193 1.494-1.494 2.699-3.318 3.503-5.419 2.359-6.182 8.242-9.984 14.496-9.984.813-.003 1.637.058 2.461.203z" fill="#64768e"/><path d="m217.209 394.772v55.224c0 8.541-6.913 15.455-15.455 15.455h-24.696l-15.516-24.284 15.516-28.426c1.885-1.618 3.4-3.719 4.348-6.202 2.359-6.172 8.253-9.973 14.496-9.973 1.844 0 3.719.33 5.543 1.03 1.824.701 3.689 1.03 5.533 1.03 1.175 0 2.349-.134 3.472-.402h.01c2.494-.578 4.822-1.762 6.749-3.452z" fill="#808fa4"/><path d="m166.91 416.522c3.74 0 7.346-1.36 10.148-3.781v52.71h-52.999c-8.531 0-15.455-6.913-15.455-15.455v-15.877c3.802-1.968 8.397-2.37 12.704-.721 1.824.701 3.699 1.03 5.543 1.03 6.244 0 12.137-3.802 14.496-9.984s8.242-9.984 14.496-9.984c1.834 0 3.709.33 5.533 1.03 1.824.702 3.7 1.032 5.534 1.032z" fill="#64768e"/><path d="m403.396 351.612v98.384c0 8.541-6.924 15.455-15.455 15.455h-69.051l-55.132-93.686v-92.552c0-8.531 6.924-15.455 15.455-15.455h62.91z" fill="#808fa4"/><path d="m380.121 333.572-61.231 131.879h-39.677c-8.531 0-15.455-6.913-15.455-15.455v-78.231l77.572-53.699z" fill="#abb6c4"/><path d="m403.396 279.213v72.4c-7.058 3.359-14.95 5.234-23.275 5.234-3.534 0-6.996-.34-10.344-.989-17.34-3.338-31.744-14.929-38.956-30.518-3.215-6.924-5.007-14.651-5.007-22.79 0-15.197 6.244-28.941 16.31-38.791h45.818c8.53-.001 15.454 6.923 15.454 15.454z" fill="#c5ced6"/><g><g><ellipse cx="172.744" cy="147.233" fill="#fff" rx="30.72" ry="24.464"/><ellipse cx="339.256" cy="147.233" fill="#fff" rx="30.72" ry="24.464"/><path d="m285.787 117.781c-4.268 0-7.727 3.46-7.727 7.727 0 3.952-3.215 7.166-7.166 7.166s-7.166-3.215-7.166-7.166c0-4.268-3.46-7.727-7.727-7.727-4.268 0-7.727 3.46-7.727 7.727 0 3.952-3.215 7.166-7.166 7.166-3.952 0-7.166-3.215-7.166-7.166 0-4.268-3.46-7.727-7.727-7.727-4.268 0-7.727 3.46-7.727 7.727 0 12.473 10.148 22.621 22.621 22.621 5.701 0 10.911-2.124 14.894-5.616 3.982 3.492 9.193 5.616 14.894 5.616 12.473 0 22.621-10.148 22.621-22.621-.003-4.267-3.463-7.727-7.731-7.727z" fill="#495560"/></g><g><path d="m206.795 121.062c-4.268 0-7.727-3.46-7.727-7.727 0-3.559-2.896-6.454-6.455-6.454s-6.455 2.895-6.455 6.454c0 4.268-3.46 7.727-7.727 7.727-4.268 0-7.727-3.46-7.727-7.727 0-12.081 9.829-21.909 21.91-21.909s21.91 9.828 21.91 21.909c-.001 4.267-3.461 7.727-7.729 7.727z" fill="#495560"/></g><g><path d="m333.569 121.062c-4.268 0-7.727-3.46-7.727-7.727 0-3.559-2.896-6.454-6.455-6.454s-6.455 2.895-6.455 6.454c0 4.268-3.46 7.727-7.727 7.727-4.268 0-7.727-3.46-7.727-7.727 0-12.081 9.829-21.909 21.91-21.909s21.91 9.828 21.91 21.909c-.001 4.267-3.461 7.727-7.729 7.727z" fill="#495560"/></g></g></g></svg>',U5=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 511.94 511.94" xml:space="preserve" width="512" height="512"><g><g><path style="fill: #e8ecf9" d="M444.21,67.5v376.94c0,33.14-26.87,60-60,60H127.73c-33.13,0-60-26.86-60-60V67.5&#10;&#9;&#9;&#9;c0-33.14,26.87-60,60-60h256.48C417.34,7.5,444.21,34.36,444.21,67.5z"/><path style="fill: #d7ddf5" d="M208.95,504.44h-81.22c-33.13,0-60-26.86-60-60V67.5c0-33.14,26.87-60,60-60h77.64&#10;&#9;&#9;&#9;c-10.96,3.32-26.02,12.08-26.02,35.19v424.02C179.35,492.41,198.62,501.44,208.95,504.44z"/><path style="fill: #c5ced6" d="M399.03,67.68v135.64c0,8.29-6.72,15-15,15H179.35l-50.04-21.09V76.2l50.04-23.52h204.68&#10;&#9;&#9;&#9;C392.31,52.68,399.03,59.39,399.03,67.68z"/><path style="fill: #abb6c4" d="M179.35,52.68v165.64h-51.44c-8.28,0-15-6.71-15-15V67.68c0-8.29,6.72-15,15-15H179.35z"/><path style="fill: #c5ced6" d="M218.32,278.5v7.8l-38.97,40.54l-8.55,8.9l-57.89,4.18l11.97-51.63l54.47-24.79h23.97&#10;&#9;&#9;&#9;C211.61,263.5,218.32,270.22,218.32,278.5z"/><path style="fill: #abb6c4" d="M127.91,263.5h51.44v63.34l-8.55,8.9l-57.89,4.18V278.5C112.91,270.22,119.63,263.5,127.91,263.5z"/><polygon style="fill: #c5ced6" points="218.32,332.03 218.32,390.66 179.35,432.82 175.27,437.23 112.91,428.85 121.23,408.1 &#10;&#9;&#9;&#9;112.91,382.33 162.16,332.03 &#9;&#9;"/><polygon style="fill: #abb6c4" points="179.35,332.03 179.35,432.82 175.27,437.23 112.91,428.85 112.91,382.33 162.16,332.03 &#9;&#9;&#10;&#9;&#9;&#9;"/><path style="fill: #808fa4" d="M218.32,286.3v45.73c-2.74,1.68-4.97,4.24-6.2,7.47c-2.29,6-8.01,9.69-14.07,9.69&#10;&#9;&#9;&#9;c-1.79,0-3.61-0.32-5.38-1c-0.53-0.2-1.06-0.37-1.59-0.51c-1.26-0.33-2.52-0.49-3.78-0.49c-2.83,0-5.58,0.8-7.95,2.27&#10;&#9;&#9;&#9;l-10.72-14.45l10.72-31.34c1,0.16,2,0.42,2.98,0.8c0.57,0.22,1.14,0.4,1.72,0.54c1.21,0.31,2.44,0.46,3.66,0.46&#10;&#9;&#9;&#9;c6.06,0,11.78-3.69,14.07-9.69c0.08-0.2,0.16-0.4,0.25-0.59c2.42-5.65,7.95-9.1,13.82-9.1&#10;&#9;&#9;&#9;C216.67,286.09,217.49,286.16,218.32,286.3z"/><path style="fill: #64768e" d="M179.35,303.67v45.79c-2.7,1.68-4.9,4.22-6.12,7.42c-0.19,0.49-0.39,0.96-0.63,1.41&#10;&#9;&#9;&#9;c-2.59,5.16-7.87,8.27-13.44,8.27c-0.3,0-0.6-0.01-0.9-0.03c-1.49-0.09-3-0.4-4.47-0.97c-1.77-0.68-3.59-1-5.38-1&#10;&#9;&#9;&#9;c-6.06,0-11.78,3.69-14.07,9.69s-8,9.69-14.07,9.69c-1.78,0-3.6-0.32-5.37-1c-0.66-0.25-1.32-0.46-1.99-0.61v-42.41&#10;&#9;&#9;&#9;c4.89-0.99,9.18-4.39,11.09-9.39c2.29-6,8.01-9.69,14.07-9.69c1.79,0,3.6,0.32,5.37,1c1.77,0.68,3.6,1,5.39,1&#10;&#9;&#9;&#9;c1.08,0,2.16-0.12,3.2-0.35c2.81-0.61,5.41-2.02,7.46-4.07c1.45-1.45,2.62-3.22,3.4-5.26c2.29-6,8-9.69,14.07-9.69&#10;&#9;&#9;&#9;C177.75,303.47,178.55,303.53,179.35,303.67z"/><path style="fill: #808fa4" d="M218.32,390.66v53.6c0,8.29-6.71,15-15,15h-23.97l-15.06-23.57l15.06-27.59&#10;&#9;&#9;&#9;c1.83-1.57,3.3-3.61,4.22-6.02c2.29-5.99,8.01-9.68,14.07-9.68c1.79,0,3.61,0.32,5.38,1c1.77,0.68,3.58,1,5.37,1&#10;&#9;&#9;&#9;c1.14,0,2.28-0.13,3.37-0.39h0.01C214.19,393.45,216.45,392.3,218.32,390.66z"/><path style="fill: #64768e" d="M169.5,411.77c3.63,0,7.13-1.32,9.85-3.67v51.16h-51.44c-8.28,0-15-6.71-15-15v-15.41&#10;&#9;&#9;&#9;c3.69-1.91,8.15-2.3,12.33-0.7c1.77,0.68,3.59,1,5.38,1c6.06,0,11.78-3.69,14.07-9.69c2.29-6,8-9.69,14.07-9.69&#10;&#9;&#9;&#9;c1.78,0,3.6,0.32,5.37,1C165.9,411.45,167.72,411.77,169.5,411.77z"/><path style="fill: #808fa4" d="M399.03,348.77v95.49c0,8.29-6.72,15-15,15h-67.02l-53.51-90.93V278.5c0-8.28,6.72-15,15-15h61.06&#10;&#9;&#9;&#9;L399.03,348.77z"/><path style="fill: #abb6c4" d="M376.44,331.26l-59.43,128H278.5c-8.28,0-15-6.71-15-15v-75.93l75.29-52.12L376.44,331.26z"/><path style="fill: #c5ced6" d="M399.03,278.5v70.27c-6.85,3.26-14.51,5.08-22.59,5.08c-3.43,0-6.79-0.33-10.04-0.96&#10;&#9;&#9;&#9;c-16.83-3.24-30.81-14.49-37.81-29.62c-3.12-6.72-4.86-14.22-4.86-22.12c0-14.75,6.06-28.09,15.83-37.65h44.47&#10;&#9;&#9;&#9;C392.31,263.5,399.03,270.22,399.03,278.5z"/><g><g><ellipse style="fill: #ffffff" cx="175.162" cy="150.402" rx="29.816" ry="23.744"/><ellipse style="fill: #ffffff" cx="336.778" cy="150.402" rx="29.816" ry="23.744"/></g></g></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M67.73,402.54v41.9c0,33.14,26.87,60,60,60h256.48c33.13,0,60-26.86,60-60V67.5c0-33.14-26.87-60-60-60H127.73&#10;&#9;&#9;&#9;c-33.13,0-60,26.86-60,60v300.04"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M359,52.68h25.03c8.28,0,15,6.71,15,15v135.64c0,8.29-6.72,15-15,15H127.91c-8.28,0-15-6.71-15-15V67.68c0-8.29,6.72-15,15-15H324&#10;&#9;&#9;&#9;"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M203.323,459.264h-75.412c-8.284,0-15-6.716-15-15V278.499c0-8.284,6.716-15,15-15h75.412c8.284,0,15,6.716,15,15v165.765&#10;&#9;&#9;&#9;C218.323,452.548,211.607,459.264,203.323,459.264z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M399.03,278.5v165.76c0,8.29-6.72,15-15,15H278.5c-8.28,0-15-6.71-15-15V278.5c0-8.28,6.72-15,15-15h105.53&#10;&#9;&#9;&#9;C392.31,263.5,399.03,270.22,399.03,278.5z"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="264.641" y1="367.54" x2="327.14" y2="324.275"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="335.24" y1="420" x2="317.58" y2="458.04"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="365.42" y1="354.99" x2="349.98" y2="388.25"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M337.07,266.11c-14.481,16.226-16.955,38.907-8.48,57.16c12.198,26.365,43.179,37.557,69.06,26.13"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M114.09,339.63c4.39-1.26,8.16-4.51,9.91-9.1c2.29-6,8.01-9.69,14.07-9.69c4.907,0,5.826,2,10.76,2&#10;&#9;&#9;&#9;c6.016,0,11.752-3.643,14.06-9.68c2.29-6,8-9.69,14.07-9.69c3.551,0,5.135,1.068,7.09,1.54c7.171,1.837,14.948-1.942,17.73-9.23&#10;&#9;&#9;&#9;c2.653-6.632,8.993-10.222,15.36-9.63"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M114.09,382.66c0.973,0.288,2.952,1.28,6.18,1.28c6.07,0,11.78-3.69,14.07-9.69c2.29-6,8.01-9.69,14.07-9.69&#10;&#9;&#9;&#9;c4.605,0,5.534,1.709,9.85,1.97c6.213,0.414,12.476-3.218,14.97-9.65c2.891-7.576,11.422-11.716,19.44-8.69&#10;&#9;&#9;&#9;c7.75,2.977,16.481-0.911,19.45-8.69c1.05-2.75,2.82-5.02,5.02-6.66"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M114.09,428.31c3.44-1.43,7.41-1.59,11.15-0.16c7.75,2.977,16.481-0.911,19.45-8.69c2.29-6,8-9.69,14.07-9.69&#10;&#9;&#9;&#9;c4.886,0,5.854,2,10.74,2c6.07,0,11.78-3.69,14.07-9.69c2.29-5.99,8.01-9.68,14.07-9.68c4.907,0,5.856,2,10.75,2&#10;&#9;&#9;&#9;c3.118,0,6.213-0.998,8.75-2.81"/><g><g><g><path style="\r
                fill: none;\r
                stroke: #000000;\r
                stroke-width: 15;\r
                stroke-linecap: round;\r
                stroke-miterlimit: 10;\r
              " d="M255.97,129.317&#10;&#9;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456c-7.984,0-14.456-6.472-14.456-14.456"/><path style="\r
                fill: none;\r
                stroke: #000000;\r
                stroke-width: 15;\r
                stroke-linecap: round;\r
                stroke-miterlimit: 10;\r
              " d="M284.881,129.317&#10;&#9;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456c-7.984,0-14.456-6.472-14.456-14.456"/></g></g><path style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " d="&#10;&#9;&#9;&#9;&#9;M208.213,117.501c0-7.602-6.163-13.765-13.765-13.765c-7.602,0-13.765,6.163-13.765,13.765"/><path style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " d="&#10;&#9;&#9;&#9;&#9;M303.727,117.501c0-7.602,6.163-13.765,13.765-13.765c7.602,0,13.765,6.163,13.765,13.765"/></g></g></g></svg>`,V5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-palette" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"/><path d="M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>',Z5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-pencil" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/></svg>',j5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-pencil-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',q5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-photo" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/></svg>',K5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-photo-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 8h.01"/><path d="M7 3h11a3 3 0 0 1 3 3v11m-.856 3.099a2.991 2.991 0 0 1 -2.144 .901h-12a3 3 0 0 1 -3 -3v-12c0 -.845 .349 -1.608 .91 -2.153"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M16.33 12.338c.574 -.054 1.155 .166 1.67 .662l3 3"/><path d="M3 3l18 18" color="orange"/></svg>',Y5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-pin"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/></svg>',X5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-player-pause" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/></svg>',J5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-player-play" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 4v16l13 -8z"/></svg>',Q5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-refresh" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>',ev='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-settings" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></svg>',tv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-settings-off"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9.451 5.437c.418 -.218 .75 -.609 .874 -1.12c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35c-.486 .118 -.894 .44 -1.123 .878m-.188 3.803c-.517 .523 -1.349 .734 -2.125 .262a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.472 -.774 -.262 -1.604 .259 -2.121"/><path d="M9.889 9.869a3 3 0 1 0 4.226 4.26m.592 -3.424a3.012 3.012 0 0 0 -1.419 -1.415"/><path d="M3 3l18 18"/></svg>',rv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-spacing-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 20h-2a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h2"/><path d="M4 20h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M12 8v8"/></svg>',nv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-spacing-vertical" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20v-2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2"/><path d="M4 4v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M16 12h-8"/></svg>',iv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-sun" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/></svg>',ov='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-trash" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>',av='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-world-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 12a9 9 0 1 0 -8.979 9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h8.9"/><path d="M11.5 3a17 17 0 0 0 0 18"/><path d="M12.5 3a16.992 16.992 0 0 1 2.522 10.376"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',sv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-x" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>',lv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-zoom"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>',cv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-cancel" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M8 8l4 4"/><path d="M12 8l-4 4"/><path d="M21 21l-6 -6"/></svg>',dv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-in" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M7 10l6 0"/><path d="M10 7l0 6"/><path d="M21 21l-6 -6"/></svg>',uv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-in-area" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 13v4"/><path d="M13 15h4"/><path d="M15 15m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M22 22l-3 -3"/><path d="M6 18h-1a2 2 0 0 1 -2 -2v-1"/><path d="M3 11v-1"/><path d="M3 6v-1a2 2 0 0 1 2 -2h1"/><path d="M10 3h1"/><path d="M15 3h1a2 2 0 0 1 2 2v1"/></svg>',hv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-out" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M7 10l6 0"/><path d="M21 21l-6 -6"/></svg>',fv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-out-area" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13 15h4"/><path d="M15 15m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M22 22l-3 -3"/><path d="M6 18h-1a2 2 0 0 1 -2 -2v-1"/><path d="M3 11v-1"/><path d="M3 6v-1a2 2 0 0 1 2 -2h1"/><path d="M10 3h1"/><path d="M15 3h1a2 2 0 0 1 2 2v1"/></svg>',pv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-pan" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M17 17l-2.5 -2.5"/><path d="M10 5l2 -2l2 2"/><path d="M19 10l2 2l-2 2"/><path d="M5 10l-2 2l2 2"/><path d="M10 19l2 2l2 -2"/></svg>',mv=hn({IconAdjustmentsHorizontal:()=>Ag,IconAlertCircle:()=>Ig,IconApiBook:()=>Cg,IconArrowAutofitDown:()=>Og,IconArrowAutofitHeight:()=>Tg,IconArrowAutofitLeft:()=>Lg,IconArrowAutofitRight:()=>Rg,IconArrowAutofitWidth:()=>$g,IconArrowBigLeft:()=>Pg,IconArrowBigRight:()=>Dg,IconArrowsHorizontal:()=>Bg,IconArrowsLeftRight:()=>zg,IconArrowsMove:()=>Ng,IconArrowsMoveVertical:()=>Hg,IconArrowsVertical:()=>Fg,IconBook:()=>Gg,IconBookArrowLeft:()=>Wg,IconBookArrowRight:()=>Ug,IconBookOff:()=>Vg,IconBookUpload:()=>Zg,IconBookmark:()=>jg,IconBookmarkOff:()=>qg,IconBookmarks:()=>Kg,IconBooksReturn:()=>Yg,IconBoxAlignTop:()=>Xg,IconCategory:()=>i5,IconCheck:()=>o5,IconChevronLeft:()=>a5,IconChevronRight:()=>s5,IconCircleCheck:()=>l5,IconCircleX:()=>c5,IconComic1:()=>Qg,IconComic1Flat:()=>Jg,IconComic2:()=>t5,IconComic2Flat:()=>e5,IconComic3:()=>n5,IconComic3Flat:()=>r5,IconDeviceDesktop:()=>d5,IconDeviceFloppy:()=>u5,IconDeviceMobile:()=>h5,IconDeviceTablet:()=>f5,IconDotsVertical:()=>p5,IconEReader1:()=>g5,IconEReader1Flat:()=>m5,IconEReader2:()=>b5,IconEReader2Flat:()=>v5,IconExternalLink:()=>w5,IconEye:()=>_5,IconEyeOff:()=>y5,IconFileDownload:()=>k5,IconFilePercent:()=>E5,IconFolderOpen:()=>S5,IconHandClick:()=>M5,IconHelp:()=>x5,IconInfoCircle:()=>A5,IconKeyboard:()=>I5,IconLayoutBottombar:()=>C5,IconLayoutBottombarInactive:()=>O5,IconLayoutDashboard:()=>T5,IconLayoutSidebar:()=>L5,IconLayoutSidebarInactive:()=>R5,IconLayoutSidebarRight:()=>$5,IconLayoutSidebarRightInactive:()=>P5,IconListNumbers:()=>D5,IconLoader2:()=>B5,IconLocationCog:()=>z5,IconMenu2:()=>N5,IconMenuDeep:()=>H5,IconMessage:()=>F5,IconMoon:()=>G5,IconPage:()=>U5,IconPageFlat:()=>W5,IconPalette:()=>V5,IconPencil:()=>Z5,IconPencilCog:()=>j5,IconPhoto:()=>q5,IconPhotoOff:()=>K5,IconPin:()=>Y5,IconPlayerPause:()=>X5,IconPlayerPlay:()=>J5,IconRefresh:()=>Q5,IconSettings:()=>ev,IconSettingsOff:()=>tv,IconSpacingHorizontal:()=>rv,IconSpacingVertical:()=>nv,IconSun:()=>iv,IconTrash:()=>ov,IconWorldCog:()=>av,IconX:()=>sv,IconZoom:()=>lv,IconZoomCancel:()=>cv,IconZoomIn:()=>dv,IconZoomInArea:()=>uv,IconZoomOut:()=>hv,IconZoomOutArea:()=>fv,IconZoomPan:()=>pv}),El=hn({IconAdjustmentsHorizontal:()=>kv,IconAlertCircle:()=>Yv,IconApiBook:()=>Ev,IconArrowAutofitDown:()=>xv,IconArrowAutofitHeight:()=>Av,IconArrowAutofitLeft:()=>Iv,IconArrowAutofitRight:()=>Cv,IconArrowAutofitWidth:()=>Ov,IconArrowBigLeft:()=>Tv,IconArrowBigRight:()=>Lv,IconArrowsHorizontal:()=>Sv,IconArrowsLeftRight:()=>Mv,IconArrowsMove:()=>Rv,IconArrowsMoveVertical:()=>$v,IconArrowsVertical:()=>Pv,IconBook:()=>Dv,IconBookArrowLeft:()=>zv,IconBookArrowRight:()=>Nv,IconBookOff:()=>Bv,IconBookUpload:()=>Fv,IconBookmark:()=>Gv,IconBookmarkOff:()=>Wv,IconBookmarks:()=>Uv,IconBooksReturn:()=>Hv,IconBoxAlignTop:()=>Vv,IconCategory:()=>Zv,IconCheck:()=>jv,IconChevronLeft:()=>qv,IconChevronRight:()=>Kv,IconCircleCheck:()=>Xv,IconCircleX:()=>Jv,IconComic1:()=>t4,IconComic1Flat:()=>r4,IconComic2:()=>n4,IconComic2Flat:()=>i4,IconComic3:()=>o4,IconComic3Flat:()=>a4,IconDeviceDesktop:()=>s4,IconDeviceFloppy:()=>l4,IconDeviceMobile:()=>c4,IconDeviceTablet:()=>d4,IconDotsVertical:()=>u4,IconEReader1:()=>h4,IconEReader1Flat:()=>f4,IconEReader2:()=>p4,IconEReader2Flat:()=>m4,IconExternalLink:()=>g4,IconEye:()=>v4,IconEyeOff:()=>b4,IconFileDownload:()=>w4,IconFilePercent:()=>_4,IconFolderOpen:()=>y4,IconHandClick:()=>k4,IconHelp:()=>Qv,IconInfoCircle:()=>e4,IconKeyboard:()=>E4,IconLayoutBottombar:()=>M4,IconLayoutBottombarInactive:()=>x4,IconLayoutDashboard:()=>S4,IconLayoutSidebar:()=>A4,IconLayoutSidebarInactive:()=>I4,IconLayoutSidebarRight:()=>C4,IconLayoutSidebarRightInactive:()=>O4,IconListNumbers:()=>T4,IconLoader2:()=>L4,IconLocationCog:()=>R4,IconMenu2:()=>$4,IconMenuDeep:()=>P4,IconMessage:()=>D4,IconMoon:()=>B4,IconPage:()=>z4,IconPageFlat:()=>N4,IconPalette:()=>H4,IconPencil:()=>F4,IconPencilCog:()=>G4,IconPhoto:()=>Sl,IconPhotoOff:()=>Ml,IconPin:()=>W4,IconPlayerPause:()=>U4,IconPlayerPlay:()=>V4,IconRefresh:()=>Z4,IconSettings:()=>j4,IconSettingsOff:()=>q4,IconSpacingHorizontal:()=>K4,IconSpacingVertical:()=>Y4,IconSun:()=>X4,IconTrash:()=>J4,IconWorldCog:()=>Q4,IconX:()=>e3,IconZoom:()=>t3,IconZoomCancel:()=>r3,IconZoomIn:()=>n3,IconZoomInArea:()=>i3,IconZoomOut:()=>o3,IconZoomOutArea:()=>a3,IconZoomPan:()=>s3});function gv(t){return[...t.matchAll(/([^{}]+)\s*\{([^}]+)\}/g)].map(e=>{const n=e[1].trim(),i=e[2],a=/color:\s*([^;]+)/.exec(i);if(a){const s=a[1].trim();return{selectors:n.split(",").map(l=>l.trim().replace(/\s\s+/g," ")),color:s}}return null}).filter(e=>e!==null)}var vv=gv(xg),Ca=new Map;for(const t of vv)for(const e of t.selectors){const n=e.match(/^\s*\.([^ ]+)\s*(.*)$/);if(!n)continue;const[,i,a]=n;let s=a.trim();s.startsWith(">")&&(s=s.substring(1).trim()),s===""&&(s="*"),Ca.has(i)||Ca.set(i,[]),Ca.get(i)?.push({subSelector:s,color:t.color})}var bv=new DOMParser,wv=new XMLSerializer;function _v(t,e){const n=Ca.get(e);if(!n?.length)return t;const i=bv.parseFromString(t,"image/svg+xml").documentElement;if(i.querySelector("parsererror"))return console.error(`Error parsing SVG for ${e}`),t;for(const{subSelector:a,color:s}of n)try{i.querySelectorAll(a).forEach(l=>{l.setAttribute("stroke",s)})}catch(l){console.error(`Invalid selector "${a}" for ${e}`,l)}return wv.serializeToString(i)}var yv=Ce.default.mapValues(mv,(t,e)=>_v(t,`icon-tabler-${Ce.default.kebabCase(e.replace(/^Icon/,""))}`)),{IconAdjustmentsHorizontal:kv,IconApiBook:Ev,IconArrowsHorizontal:Sv,IconArrowsLeftRight:Mv,IconArrowAutofitDown:xv,IconArrowAutofitHeight:Av,IconArrowAutofitLeft:Iv,IconArrowAutofitRight:Cv,IconArrowAutofitWidth:Ov,IconArrowBigLeft:Tv,IconArrowBigRight:Lv,IconArrowsMove:Rv,IconArrowsMoveVertical:$v,IconArrowsVertical:Pv,IconBook:Dv,IconBookOff:Bv,IconBookArrowLeft:zv,IconBookArrowRight:Nv,IconBooksReturn:Hv,IconBookUpload:Fv,IconBookmark:Gv,IconBookmarkOff:Wv,IconBookmarks:Uv,IconBoxAlignTop:Vv,IconCategory:Zv,IconCheck:jv,IconChevronLeft:qv,IconChevronRight:Kv,IconAlertCircle:Yv,IconCircleCheck:Xv,IconCircleX:Jv,IconHelp:Qv,IconInfoCircle:e4,IconComic1:t4,IconComic1Flat:r4,IconComic2:n4,IconComic2Flat:i4,IconComic3:o4,IconComic3Flat:a4,IconDeviceDesktop:s4,IconDeviceFloppy:l4,IconDeviceMobile:c4,IconDeviceTablet:d4,IconDotsVertical:u4,IconEReader1:h4,IconEReader1Flat:f4,IconEReader2:p4,IconEReader2Flat:m4,IconExternalLink:g4,IconEye:v4,IconEyeOff:b4,IconFileDownload:w4,IconFilePercent:_4,IconFolderOpen:y4,IconHandClick:k4,IconKeyboard:E4,IconLayoutDashboard:S4,IconLayoutBottombar:M4,IconLayoutBottombarInactive:x4,IconLayoutSidebar:A4,IconLayoutSidebarInactive:I4,IconLayoutSidebarRight:C4,IconLayoutSidebarRightInactive:O4,IconListNumbers:T4,IconLoader2:L4,IconLocationCog:R4,IconMenu2:$4,IconMenuDeep:P4,IconMessage:D4,IconMoon:B4,IconPage:z4,IconPageFlat:N4,IconPalette:H4,IconPencil:F4,IconPencilCog:G4,IconPhoto:Sl,IconPhotoOff:Ml,IconPin:W4,IconPlayerPause:U4,IconPlayerPlay:V4,IconRefresh:Z4,IconSettings:j4,IconSettingsOff:q4,IconSpacingHorizontal:K4,IconSpacingVertical:Y4,IconSun:X4,IconTrash:J4,IconWorldCog:Q4,IconX:e3,IconZoom:t3,IconZoomCancel:r3,IconZoomIn:n3,IconZoomInArea:i3,IconZoomOut:o3,IconZoomOutArea:a3,IconZoomPan:s3}=yv;function B(t,e,n,i){var a=arguments.length,s=a<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,n):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(t,e,n,i);else for(var d=t.length-1;d>=0;d--)(l=t[d])&&(s=(a<3?l(s):a>3?l(e,n,s):l(e,n))||s);return a>3&&s&&Object.defineProperty(e,n,s),s}var si=class extends st{constructor(...e){super(...e),this.name="",this.variant="regular",this.family="classic",this.label="",this.size=""}static{this.styles=At`
    :host {
      --mov-icon-size: 1rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      line-height: 1;
    }
    :host([hidden]) {
      display: none;
    }
    svg {
      width: var(--mov-icon-size, 1rem);
      height: var(--mov-icon-size, 1rem);
      display: block;
      color: inherit; /* This will inherit from the host element */
    }
  `}updated(e){if(super.updated(e),e.has("name")){const n=V0(this.name);El[n]?(this.dispatchEvent(new CustomEvent("load",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-load",{bubbles:!0,composed:!0}))):(this.dispatchEvent(new CustomEvent("error",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-error",{bubbles:!0,composed:!0})))}}render(){const e=V0(this.name),n=El[e];if(!n)return We;const i=this.size?`--mov-icon-size: ${this.size};`:"";return ie`<span
      role=${this.label?"img":We}
      aria-label=${this.label||We}
      aria-hidden=${this.label?We:"true"}
      style=${i}
      >${U0(n)}</span
    >`}};B([Y({type:String})],si.prototype,"name",void 0),B([Y({type:String,reflect:!0})],si.prototype,"variant",void 0),B([Y({type:String,reflect:!0})],si.prototype,"family",void 0),B([Y({type:String})],si.prototype,"label",void 0),B([Y({type:String})],si.prototype,"size",void 0),si=B([ft("mov-icon")],si);var l3=(t,...e)=>e.length===0?t[0]:String.raw({raw:t},...e),c3=l3;function d3(t,e){const n=document.createElement("style");return n.id=t,n.appendChild(document.createTextNode(e)),n}function Z0(t,e){document.querySelector(`#${t}`)||(document.head??document.querySelector("head")).appendChild(d3(t,e))}function u3(t){document.querySelectorAll(`style[id="${t}"]`).forEach(e=>{e.remove()})}function h3(t,e){u3(t),Z0(t,e)}function f3(t,e){return c3`
    <style id="${t}">
      ${e}
    </style>
  `}var Oa=".mov-toast-stack{z-index:2000;pointer-events:none;flex-direction:column;gap:.5rem;width:350px;max-width:100vw;max-height:100vh;padding:1rem;display:flex;position:fixed;overflow:hidden}.mov-toast-stack-top-start{top:0;left:0}.mov-toast-stack-top-center{align-items:center;top:0;left:50%;transform:translate(-50%)}.mov-toast-stack-top-end{top:0;right:0}.mov-toast-stack-bottom-start{flex-direction:column-reverse;bottom:0;left:0}.mov-toast-stack-bottom-center{flex-direction:column-reverse;align-items:center;bottom:0;left:50%;transform:translate(-50%)}.mov-toast-stack-bottom-end{flex-direction:column-reverse;bottom:0;right:0}:host{width:100%;display:block}.mov-toast{pointer-events:auto;background-color:var(--theme-background-color);color:var(--theme-text-color);border:1px solid var(--theme-border-color);opacity:0;visibility:hidden;border-radius:.5rem;flex-direction:column;width:100%;transition:transform .3s cubic-bezier(.4,0,.2,1),opacity .3s cubic-bezier(.4,0,.2,1),visibility .3s cubic-bezier(.4,0,.2,1);display:flex;overflow:hidden;box-shadow:0 4px 12px #00000026}:host([placement$=-end]) .mov-toast{transform:translate(110%)}:host([placement$=-start]) .mov-toast{transform:translate(-110%)}:host([placement=top-center]) .mov-toast{transform:translateY(-110%)}:host([placement=bottom-center]) .mov-toast{transform:translateY(110%)}:host([open]) .mov-toast{opacity:1;visibility:visible;transform:translate(0)}.mov-toast-body{align-items:flex-start;gap:.75rem;padding:.75rem 1rem;display:flex}.mov-toast-icon{flex-shrink:0;justify-content:center;align-items:center;margin-top:.125rem;font-size:20px;display:flex}.mov-toast-icon mov-icon{--mov-icon-size:1.25rem}.mov-toast-content{flex-direction:column;flex-grow:1;gap:.125rem;display:flex}.mov-toast-title{font-size:14px;font-weight:600;line-height:1.25}.mov-toast-description{opacity:.8;font-size:13px;line-height:1.4}.mov-toast-close{cursor:pointer;color:inherit;opacity:.5;background:0 0;border:none;flex-shrink:0;justify-content:center;align-items:center;margin-right:-.25rem;padding:.25rem;transition:opacity .2s;display:flex}.mov-toast-close:hover{opacity:1}.mov-toast-variant-primary .mov-toast-icon{color:var(--mov-color-fill-loud)}.mov-toast-variant-success .mov-toast-icon{color:#28a745}.mov-toast-variant-warning .mov-toast-icon{color:#ffc107}.mov-toast-variant-danger .mov-toast-icon{color:#dc3545}.mov-toast-variant-neutral .mov-toast-icon{color:var(--theme-text-color)}.mov-toast-variant-primary{border-left:4px solid var(--mov-color-fill-loud)}.mov-toast-variant-success{border-left:4px solid #28a745}.mov-toast-variant-warning{border-left:4px solid #ffc107}.mov-toast-variant-danger{border-left:4px solid #dc3545}.mov-toast-variant-neutral{border-left:4px solid var(--theme-border-color)}",nn=class extends st{constructor(...e){super(...e),this.open=!1,this.variant="primary",this.duration=3e3,this.closable=!1,this.title="",this.description="",this.placement="bottom-end"}static{this.styles=[Ae(Oa)]}async show(){if(!this.open)return await this.updateComplete,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),this.open=!0,this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.duration)),new Promise(e=>{setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0})),e()},300)})}async hide(){if(this.open)return window.clearTimeout(this.autoHideTimeout),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.open=!1,new Promise(e=>{setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0})),this.remove(),e()},300)})}handleCloseClick(){this.hide()}getDefaultIcon(){if(this.icon)return this.icon;switch(this.variant){case"success":return"IconCircleCheck";case"warning":return"IconAlertCircle";case"danger":return"IconCircleX";default:return"IconInfoCircle"}}render(){return ie`
      <div
        part="base"
        class=${It({"mov-toast":!0,[`mov-toast-variant-${this.variant}`]:!0})}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        aria-hidden=${this.open?"false":"true"}
      >
        <div class="mov-toast-body" part="body">
          <div class="mov-toast-icon" part="icon">
            <slot name="icon">
              <mov-icon name=${this.getDefaultIcon()}></mov-icon>
            </slot>
          </div>

          <div class="mov-toast-content" part="content">
            ${this.title?ie`<div class="mov-toast-title" part="title">${this.title}</div>`:""}
            <div class="mov-toast-description" part="description">
              <slot>${this.description}</slot>
            </div>
          </div>

          <slot name="action"></slot>

          ${this.closable?ie`
                <button
                  type="button"
                  class="mov-toast-close"
                  part="close-button"
                  @click=${this.handleCloseClick}
                  aria-label="Close"
                >
                  <mov-icon name="IconX"></mov-icon>
                </button>
              `:""}
        </div>
      </div>
    `}};B([Y({type:Boolean,reflect:!0})],nn.prototype,"open",void 0),B([Y({reflect:!0})],nn.prototype,"variant",void 0),B([Y({type:Number})],nn.prototype,"duration",void 0),B([Y({type:Boolean})],nn.prototype,"closable",void 0),B([Y()],nn.prototype,"title",void 0),B([Y()],nn.prototype,"description",void 0),B([Y()],nn.prototype,"icon",void 0),B([Y({reflect:!0})],nn.prototype,"placement",void 0),nn=B([ft("mov-toast")],nn);var pr=t=>{const e=t.placement||"bottom-end",n=`mov-toast-stack-${e}`;let i=document.querySelector(`.mov-toast-stack.${n}`);const a=Oa.indexOf(":host"),s=a>-1?Oa.substring(0,a).trim():Oa;Z0("mov-toast-stack-styles",s),i||(i=document.createElement("div"),i.className=`mov-toast-stack ${n}`,document.body.appendChild(i));const l=document.createElement("mov-toast");let d=t.variant||"primary";return d==="info"&&(d="primary"),d==="error"&&(d="danger"),l.variant=d,l.title=t.title||"",l.description=t.description||t.message||"",l.duration=t.duration??3e3,l.closable=t.closable??!0,l.placement=e,t.icon&&(l.icon=t.icon),i.appendChild(l),requestAnimationFrame(()=>{l.show()}),l};pr.info=t=>pr({...t,variant:"primary"}),pr.success=t=>pr({...t,variant:"success"}),pr.warning=t=>pr({...t,variant:"warning"}),pr.error=t=>pr({...t,variant:"danger"});var Mo=(t,e)=>{const n=(i,a)=>Ce.default.transform(i,(s,l,d)=>{Ce.default.isEqual(l,a[d])||(Ce.default.isObject(l)&&Ce.default.isObject(a[d])&&!Ce.default.isArray(l)?s[d]=n(l,a[d]):s[d]=l)});return n(t,e)},p3={bookmarks:[],colorScheme:"dark",deviceMode:"auto",downloadZip:!1,enabled:!1,fitWidthIfOversize:!0,header:"scroll",hidePageControls:!1,lazyLoadImages:!1,lazyStart:50,loadMode:"wait",locale:"en_US",maxReload:5,minZoom:30,navbar:"bottom",pagination:"disabled",scrollHeight:25,theme:"#29487D",loadSpeed:"Extreme",viewMode:"WebComic",zoomMode:"percent",zoomStep:30,zoomValue:100,keybinds:{SCROLL_UP:["up","W","num_8"],SCROLL_DOWN:["down","S","num_2"],NEXT_CHAPTER:["right","/","D","num_6"],PREVIOUS_CHAPTER:["left",";","A","num_4"],RETURN_CHAPTER_LIST:["backspace","del","num_decimal"],ENLARGE:["-","num_add","E"],REDUCE:["=","num_subtract","Q"],RESTORE:["9","num_divide","R"],FIT_WIDTH:["0","num_multiply","F"],FIT_HEIGHT:["H","num_0"],SETTINGS:["num_divide","num_5","X"],VIEW_MODE_WEBCOMIC:["C"],VIEW_MODE_VERTICAL:["V"],VIEW_MODE_LEFT:["N"],VIEW_MODE_RIGHT:["B"],VIEW_MODE_GALLERY:["G"],SCROLL_START:["space"],INCREASE_SPEED:["."],DECREASE_SPEED:[","],TOGGLE_CONTROLS:["L"]}},m3={lazyLoadImages:!0,fitWidthIfOversize:!0,navbar:"disabled",viewMode:"WebComic",header:"scroll",hidePageControls:!0,pagination:"disabled"},g3={loadSpeed:"All",lazyLoadImages:!1,downloadZip:!1,theme:"oklch(44.6% 0.043 257.281)"};function jr(t=!0){const e={...p3,theme:t?"#29487D":"#004526"};let n=Zp()?Ce.default.defaultsDeep(m3,e):e;return ol()&&(n=Ce.default.defaultsDeep(g3,n)),n}function v3(t,e){if(Array.isArray(t)&&Array.isArray(e)){if(t.length!==e.length)return!1;const n=s=>`${s.url}-${s.date}`,i=[...t].sort((s,l)=>n(s).localeCompare(n(l))),a=[...e].sort((s,l)=>n(s).localeCompare(n(l)));return Ce.default.isEqual(i,a)}}function b3(t,e){if(t&&typeof t=="object"&&e&&typeof e=="object"){const n=t,i=e,a=Ce.default.keys(n).sort((l,d)=>l.localeCompare(d)),s=Ce.default.keys(i).sort((l,d)=>l.localeCompare(d));if(!Ce.default.isEqual(a,s))return!1;for(const l of a){const d=n[l]?[...n[l]].sort((h,p)=>h.localeCompare(p)):[],u=i[l]?[...i[l]].sort((h,p)=>h.localeCompare(p)):[];if(!Ce.default.isEqual(d,u))return!1}return!0}}function j0(t,e,n){if(n==="bookmarks")return v3(t,e);if(n==="keybinds")return b3(t,e)}function Ta(t,e,n){if(t===e)return!1;if(n){const i={[n]:t},a={[n]:e};return!Ce.default.isEqualWith(i,a,j0)}return!Ce.default.isEqualWith(t,e,j0)}var or=Ce.default.defaultsDeep(Fp(jr()),jr()),ar=Ce.default.defaultsDeep(Gp(jr(!1)),jr(!1)),li=()=>ar?.enabled===!0,xl=t=>li()&&!["locale","bookmarks","keybinds"].includes(t),Pt=v0(li()?{...ar,locale:or.locale,keybinds:or.keybinds,bookmarks:or.bookmarks}:or),Ci=Xm(Pt,t=>Ai.find(e=>e.ID===t.locale)??Ai[1]);function Al(t=J("deviceMode")){return t==="auto"?ga():t}var sr=v0({autoScroll:!1,chapter:ml(),currentPage:0,device:Al(),manga:void 0,panel:"none",scrollToPage:void 0});function ci(t){if(t){const e=xl(t)?ar[t]:or[t];Ta(Pt.get()?.[t],e,t)&&(Pt.setKey(t,e),xe("Refreshed Settings",t,e));return}for(const e in Pt.get()){const n=Pt.get()[e],i=xl(e)?ar[e]:or[e];Ta(n,i)&&Pt.setKey(e,i)}xe("Refreshed All Settings")}function w3(t){const e=Ce.default.defaultsDeep(t,jr()),n=or?Mo(e,or):e;if(!Tr(n)){xe("Imported Global Settings",n),or=e;for(const i in n)ci(i)}}c0(Ce.default.debounce(w3,300),"settings");function _3(t){const e=Ce.default.defaultsDeep(t,jr(!1)),n=ar?Mo(e,ar):e;if(!Tr(n)){xe("Imported Local Settings",n),ar=e;for(const i in n)ci(i)}}c0(Ce.default.debounce(_3,300),location.hostname);function J(t){return Pt.get()?.[t]}function Oi(t,e){Ta(Pt.get()?.[t],e,t)&&Pt.setKey(t,e)}function Ct(t,e){Ta(J(t),e,t)&&(Pt.setKey(t,e),xl(t)?(ar[t]=e,l0(Mo(ar,jr(!1)))):(or[t]=e,Wp(Mo(or,jr()))))}function Ti(t,e){Oi(t,e(J(t)))}function pe(t){return sr.get()[t]}function ze(t,e){const n=sr.get()[t];Ce.default.isEqual(n,e)||sr.setKey(t,e)}function q0(t,e){const n=sr.get()[t],i=e(n);Ce.default.isEqual(n,i)||sr.setKey(t,i)}function mr(t,e){q0("images",n=>({...n,[t]:{...n?.[t],...e(n?.[t]??{})}}))}function q(t){const e=Ai.find(n=>n.ID===J("locale"))??Ai[1];return Cp(e,t)?e?.[t]??Ai[1]?.[t]:`##MISSING_STRING_${t}##`}function K0(t=!1){return ar.enabled=t,l0(Mo(ar,jr(!1))),xe("Local Settings ",t?"Enabled":"Disabled"),pr.info({title:"Changed Settings to",description:li()?"Local":"Global",duration:2e3}),li()}function y3(){li()?(o0(location.hostname),ar=jr(!1),K0(!1)):(o0("settings"),or=jr(),ci()),xe("Settings Reset")}function Li(t=location.href){return J("bookmarks").find(e=>e.url===t)?.page}function k3(t=null){Qt("Current Settings (Local:",li(),") ",t?Pt.get()[t]:Pt.get(),`
Global Settings`,t?or[t]:or,`
Local Settings`,t?ar[t]:ar,`
AppState`,sr.get())}Np("MOVSettings",k3);var E3=(t,e,n)=>{if(n&&!["bookmarks","zoomValue"].includes(n)){const i=e[n],a=t[n];pr.info({title:`${n} Changed`,description:`from ${JSON.stringify(i)} to ${JSON.stringify(a)}`,duration:2e3})}};Pt.listen(Ce.default.debounce(E3,300));var gr=t=>t??We,S3=":host{--mov-font-size-scale:1;--mov-font-size-m:calc(16px * var(--mov-font-size-scale));--mov-font-size-s:round(calc(var(--mov-font-size-m) / 1.125), 1px);--mov-font-size-l:round(calc(var(--mov-font-size-m) * 1.125 * 1.125), 1px);--mov-border-width-s:.0625rem;--mov-border-radius-pill:9999px;--mov-transition-fast:75ms;--mov-font-weight-action:500;--mov-focus-ring:solid .1875rem var(--mov-color-fill-loud);--mov-focus-ring-offset:.0625rem;--mov-line-height-condensed:1.2;--mov-form-control-padding-block:.75em;--mov-form-control-padding-inline:1em;--mov-form-control-height:round(calc(2 * var(--mov-form-control-padding-block) + 1em * var(--mov-line-height-condensed)), 1px);display:inline-block}:host([size=small]){font-size:var(--mov-font-size-s)}:host([size=medium]){font-size:var(--mov-font-size-m)}:host([size=large]){font-size:var(--mov-font-size-l)}.button{box-sizing:border-box;user-select:none;white-space:nowrap;vertical-align:middle;transition-property:background,border,box-shadow,color;transition-duration:var(--mov-transition-fast);cursor:pointer;padding:0 var(--mov-form-control-padding-inline);font-family:inherit;font-size:inherit;font-weight:var(--mov-font-weight-action);line-height:calc(var(--mov-form-control-height) - var(--mov-border-width-s) * 2);height:var(--mov-form-control-height);border-radius:var(--mov-border-radius-m,.375rem);border-style:solid;border-width:var(--mov-border-width-s);background-color:var(--mov-color-fill-loud);color:var(--mov-color-on-loud);border-color:#0000;justify-content:center;align-items:center;text-decoration:none;display:inline-flex}:host([appearance~=plain]){& .button{color:var(--mov-color-on-quiet);background-color:#0000;border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-quiet);background-color:var(--mov-color-fill-quiet)}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-quiet);background-color:color-mix(in oklab, var(--mov-color-fill-quiet), var(--mov-color-mix-active))}}:host([appearance~=outlined]){& .button{color:var(--mov-color-on-quiet);border-color:var(--mov-color-border-loud);background-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-quiet);background-color:var(--mov-color-fill-quiet)}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-quiet);background-color:color-mix(in oklab, var(--mov-color-fill-quiet), var(--mov-color-mix-active))}}:host([appearance~=filled]){& .button{color:var(--mov-color-on-normal);background-color:var(--mov-color-fill-normal);border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-normal);background-color:color-mix(in oklab, var(--mov-color-fill-normal), var(--mov-color-mix-hover))}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-normal);background-color:color-mix(in oklab, var(--mov-color-fill-normal), var(--mov-color-mix-active))}}:host([appearance~=filled][appearance~=outlined]) .button{border-color:var(--mov-color-border-normal)}:host([appearance~=accent]){& .button{color:var(--mov-color-on-loud);background-color:var(--mov-color-fill-loud);border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{background-color:color-mix(in oklab, var(--mov-color-fill-loud), var(--mov-color-mix-hover))}}& .button:not(.disabled):not(.loading):active{background-color:color-mix(in oklab, var(--mov-color-fill-loud), var(--mov-color-mix-active))}}.button:focus{outline:none}.button:focus-visible{outline:var(--mov-focus-ring);outline-offset:var(--mov-focus-ring-offset)}.button.disabled{opacity:.5;cursor:not-allowed}.button.disabled *{pointer-events:none}.button.is-icon-button{outline-offset:2px;width:var(--mov-form-control-height);aspect-ratio:1}:host([pill]) .button{border-radius:var(--mov-border-radius-pill)}.start,.end{pointer-events:none;flex:none;align-items:center;display:flex}.label{display:inline-block}.is-icon-button .label{display:flex}mov-icon[part~=caret]{align-self:center;align-items:center;display:flex}mov-icon[part~=caret]::part(svg){width:.875em;height:.875em}.loading{cursor:wait;position:relative}.loading .start,.loading .label,.loading .end,.loading .caret{visibility:hidden}.spinner{--indicator-color:currentColor;--track-color:color-mix(in oklab, currentColor, transparent 90%);border:2px solid var(--track-color);border-top-color:var(--indicator-color);border-radius:50%;width:1em;height:1em;font-size:1em;animation:1s linear infinite spin;position:absolute;top:calc(50% - .5em);left:calc(50% - .5em)}@keyframes spin{to{transform:rotate(360deg)}}slot[name=start]::slotted(*){margin-inline-end:.75em}slot[name=end]::slotted(*),.button:not(.visually-hidden-label) [part~=caret]{margin-inline-start:.75em}",yt=class extends st{constructor(...e){super(...e),this.isIconButton=!1,this.hasLabel=!1,this.hasStart=!1,this.hasEnd=!1,this.title="",this.appearance="accent",this.variant="brand",this.size="medium",this.withCaret=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static{this.styles=[Ae(S3)]}handleClick(e){(this.disabled||this.loading)&&(e.preventDefault(),e.stopPropagation())}click(){this.button?.click()}focus(e){this.button?.focus(e)}blur(){this.button?.blur()}render(){const e=!!this.href,n={button:!0,"with-caret":this.withCaret,disabled:this.disabled,loading:this.loading,pill:this.pill,"has-label":this.hasLabel,"has-start":this.hasStart,"has-end":this.hasEnd,"is-icon-button":this.isIconButton},i=ie`
      <slot
        name="start"
        @slotchange=${this.handleLabelSlotChange}
        part="start"
        class="start"
      ></slot>
      <slot
        @slotchange=${this.handleLabelSlotChange}
        part="label"
        class="label"
      ></slot>
      <slot
        name="end"
        @slotchange=${this.handleLabelSlotChange}
        part="end"
        class="end"
      ></slot>
      ${this.withCaret?ie`<mov-icon
            part="caret"
            class="caret"
            name="IconChevronRight"
            style="transform: rotate(90deg)"
          ></mov-icon>`:""}
      ${this.loading?ie`<span
            part="spinner"
            class="spinner"
          ></span>`:""}
    `;return e?ie`
        <a
          part="base"
          class=${It(n)}
          href=${gr(this.href)}
          target=${gr(this.target)}
          title=${gr(this.title)}
          role="button"
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
          download=${gr(this.download)}
          @click=${this.handleClick}
        >
          ${i}
        </a>
      `:ie`
        <button
          part="base"
          class=${It(n)}
          ?disabled=${this.disabled||this.loading}
          type=${gr(this.type)}
          title=${gr(this.title)}
          name=${gr(this.name)}
          value=${gr(this.value)}
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
        >
          ${i}
        </button>
      `}handleLabelSlotChange(){const e=this.labelSlot?.assignedNodes({flatten:!0})??[],n=e.filter(l=>l.nodeType===Node.ELEMENT_NODE),i=e.filter(l=>l.nodeType===Node.TEXT_NODE&&l.textContent?.trim()!==""),a=l=>["wa-icon","mov-icon","svg"].includes(l.localName),s=n.some(a);this.isIconButton=i.length===0&&s}};B([On(".button")],yt.prototype,"button",void 0),B([On("slot:not([name])")],yt.prototype,"labelSlot",void 0),B([Ut()],yt.prototype,"isIconButton",void 0),B([Ut()],yt.prototype,"hasLabel",void 0),B([Ut()],yt.prototype,"hasStart",void 0),B([Ut()],yt.prototype,"hasEnd",void 0),B([Y()],yt.prototype,"title",void 0),B([Y({reflect:!0})],yt.prototype,"appearance",void 0),B([Y({reflect:!0})],yt.prototype,"variant",void 0),B([Y({reflect:!0})],yt.prototype,"size",void 0),B([Y({attribute:"with-caret",type:Boolean,reflect:!0})],yt.prototype,"withCaret",void 0),B([Y({type:Boolean,reflect:!0})],yt.prototype,"disabled",void 0),B([Y({type:Boolean,reflect:!0})],yt.prototype,"loading",void 0),B([Y({type:Boolean,reflect:!0})],yt.prototype,"pill",void 0),B([Y()],yt.prototype,"type",void 0),B([Y({reflect:!0})],yt.prototype,"name",void 0),B([Y({reflect:!0})],yt.prototype,"value",void 0),B([Y({reflect:!0})],yt.prototype,"href",void 0),B([Y()],yt.prototype,"target",void 0),B([Y({reflect:!0})],yt.prototype,"rel",void 0),B([Y()],yt.prototype,"download",void 0),B([Y({reflect:!0})],yt.prototype,"form",void 0),yt=B([ft("mov-button")],yt);var Lr=class extends st{constructor(...e){super(...e),this.mode="burger",this.active=!1,this.label="",this.icon="",this.activeIcon="",this.appearance="accent",this.size="medium",this.disabled=!1,this.loading=!1}static{this.styles=At`
    :host {
      display: inline-flex;
      vertical-align: middle;
      --burger-size: 1.25rem;
      --burger-line-height: 2px;
      --burger-line-color: currentColor;
      --burger-transition-duration: 0.3s;
    }

    /* Base button styling */
    mov-button {
      position: relative;
    }

    /* Single icon modes - simple rotation in place */
    .single-icon-mode mov-icon {
      transition: transform 0.3s ease;
      display: block;
    }

    .chevron-icon {
      transform: rotate(0deg);
    }

    :host([active]) .chevron-icon {
      transform: rotate(90deg);
    }

    .expand-icon {
      transform: rotate(0deg);
    }

    :host([active]) .expand-icon {
      transform: rotate(180deg);
    }

    /* Two icon modes - positioned for smooth swap */
    .two-icon-mode {
      position: relative;
    }

    .two-icon-mode mov-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transition:
        opacity 0.25s ease,
        transform 0.3s ease;
    }

    /* Default state: inactive visible, active hidden */
    .inactive-icon {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }

    .active-icon {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
    }

    /* Active state: inactive hidden, active visible */
    :host([active]) .inactive-icon {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
    }

    :host([active]) .active-icon {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }

    /* Play-pause uses single icon swap without positioning issues */
    .play-pause-icon {
      transition: opacity 0.2s ease;
      display: block;
    }

    /* Burger Mode Styling */
    .burger-mode {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: var(--burger-size);
      height: var(--burger-size);
      position: relative;
    }

    .burger-line {
      width: 100%;
      height: var(--burger-line-height);
      background-color: var(--burger-line-color);
      border-radius: var(--burger-line-height);
      transition: transform var(--burger-transition-duration) ease,
                  opacity var(--burger-transition-duration) ease;
      position: absolute;
    }

    .burger-line:nth-child(1) { transform: translateY(-6px); }
    .burger-line:nth-child(2) { transform: translateY(0); }
    .burger-line:nth-child(3) { transform: translateY(6px); }

    :host([active]) .burger-line:nth-child(1) {
      transform: translateY(0) rotate(45deg);
    }

    :host([active]) .burger-line:nth-child(2) {
      opacity: 0;
      transform: translateX(4px);
    }

    :host([active]) .burger-line:nth-child(3) {
      transform: translateY(0) rotate(-45deg);
    }

    /* Size adjustments for burger */
    :host([size="small"]) { --burger-size: 1rem; }
    :host([size="large"]) { --burger-size: 1.5rem; }

    /* Simple click feedback without disrupting layout */
    mov-button:active {
      transform: scale(0.96);
    }

    /* Loading state */
    :host([loading]) mov-icon {
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    /* Hover effects */
    mov-button:hover:not(:disabled) {
      filter: brightness(1.05);
    }

    /* Focus visible enhancement */
    mov-button:focus-visible {
      outline: 2px solid var(--mov-color-fill-loud, currentColor);
      outline-offset: 2px;
    }

    /* Ensure proper centering for all modes */
    mov-button.single-icon-mode {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Fix icon sizing consistency */
    mov-icon {
      flex-shrink: 0;
    }
  `}connectedCallback(){super.connectedCallback(),this.label||(this.label=this._getDefaultLabel())}render(){const e=this.active?this.activeLabel??this.label:this.label,n={"two-icon-mode":["custom","theme"].includes(this.mode),"single-icon-mode":["chevron","expand","play-pause"].includes(this.mode),"burger-mode-active":this.mode==="burger"};return ie`
      <mov-button
        @click=${this._onClick}
        .appearance=${gr(this.appearance)}
        .size=${gr(this.size)}
        ?disabled=${gr(this.disabled)}
        ?loading=${gr(this.loading)}
        .title=${gr(this.title)}
        class=${It(n)}
        title=${e}
        aria-label=${e}
        aria-pressed=${this.active?"true":"false"}
        icon-only
      >
        ${this._renderIcons()}
      </mov-button>
    `}_getDefaultLabel(){switch(this.mode){case"burger":return"Toggle menu";case"chevron":return"Toggle expand";case"theme":return"Toggle theme";case"play-pause":return"Toggle play";case"expand":return"Toggle expand";case"custom":return"Toggle";default:return"Toggle"}}_getIcons(){switch(this.mode){case"chevron":return{inactive:"chevron-right",active:"chevron-right"};case"theme":return{inactive:"moon",active:"sun"};case"play-pause":return{inactive:"player-play",active:"player-pause"};case"expand":return{inactive:"arrow-autofit-down",active:"arrow-autofit-down"};case"custom":return{inactive:this.icon,active:this.activeIcon};default:return{inactive:"",active:""}}}_renderIcons(){if(this.mode==="burger")return ie`
        <div class="burger-mode">
          <div class="burger-line"></div>
          <div class="burger-line"></div>
          <div class="burger-line"></div>
        </div>
      `;const e=this._getIcons();return e.inactive?this.mode==="chevron"?ie`<mov-icon
        class="chevron-icon"
        name=${e.inactive}
      ></mov-icon>`:this.mode==="expand"?ie`<mov-icon
        class="expand-icon"
        name=${e.inactive}
      ></mov-icon>`:this.mode==="play-pause"?ie`<mov-icon
        class="play-pause-icon"
        name=${this.active?e.active:e.inactive}
      ></mov-icon>`:ie`
      <mov-icon
        class="inactive-icon"
        name=${e.inactive}
      ></mov-icon>
      <mov-icon
        class="active-icon"
        name=${e.active}
      ></mov-icon>
    `:We}_onClick(){if(this.disabled||this.loading)return;const e=this.active;this.active=!this.active,this.dispatchEvent(new CustomEvent("toggle",{detail:{value:this.active,oldValue:e,mode:this.mode},bubbles:!0,composed:!0}))}toggle(){this._onClick()}setActive(e){this.active=e}};B([Y({type:String})],Lr.prototype,"mode",void 0),B([Y({type:Boolean,reflect:!0})],Lr.prototype,"active",void 0),B([Y({type:String})],Lr.prototype,"label",void 0),B([Y({type:String})],Lr.prototype,"activeLabel",void 0),B([Y({type:String})],Lr.prototype,"icon",void 0),B([Y({type:String})],Lr.prototype,"activeIcon",void 0),B([Y({type:String,reflect:!0})],Lr.prototype,"appearance",void 0),B([Y({type:String,reflect:!0})],Lr.prototype,"size",void 0),B([Y({type:Boolean})],Lr.prototype,"disabled",void 0),B([Y({type:Boolean,reflect:!0})],Lr.prototype,"loading",void 0),Lr=B([ft("toggle-button")],Lr);var Y0="important",M3=" !"+Y0,on=ko(class extends Ea{constructor(t){if(super(t),t.type!==ka.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,n)=>{const i=t[n];return i==null?e:e+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(t,[e]){const{style:n}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const i of this.ft)e[i]??(this.ft.delete(i),i.includes("-")?n.removeProperty(i):n[i]=null);for(const i in e){const a=e[i];if(a!=null){this.ft.add(i);const s=typeof a=="string"&&a.endsWith(M3);i.includes("-")||s?n.setProperty(i,s?a.slice(0,-11):a,s?Y0:""):n[i]=a}}return pn}});function xo(t,e){let n=t.length,i,a,s=!1,l=!1;Array.isArray(t[0])?i=t:(i=[t],n=i.length,s=!0),Array.isArray(e[0])?a=e:(a=e.length>0?e.map(p=>[p]):[[]],l=!0);let d=a[0].length,u=a[0].map((p,m)=>a.map(v=>v[m])),h=i.map(p=>u.map(m=>{let v=0;if(!Array.isArray(p)){for(let y of m)v+=p*y;return v}for(let y=0;y<p.length;y++)v+=p[y]*(m[y]||0);return v}));return n===1&&s&&(h=h[0]),d===1&&l?n===1&&s?h[0]:h.map(p=>p[0]):h}function Il(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function et(t,e,n=[0,0,0]){const i=Il(t,e[0]),a=Il(t,e[1]),s=Il(t,e[2]);return n[0]=i,n[1]=a,n[2]=s,n}var x3=hn({bisectLeft:()=>J0,clamp:()=>qr,copySign:()=>La,diag:()=>Rl,interpolate:()=>Ao,interpolateInv:()=>X0,inv:()=>T3,isInstance:()=>di,isNone:()=>Ue,isString:()=>Ri,lu:()=>$l,mapRange:()=>Tl,multiplyMatrices:()=>xo,multiply_v3_m3x3:()=>et,serializeNumber:()=>Cl,skipNone:()=>Lt,solve:()=>L3,spow:()=>pt,toPrecision:()=>Ol,type:()=>Tn,zdiv:()=>Ll});function Ri(t){return Tn(t)==="string"}function Tn(t){return(Object.prototype.toString.call(t).match(/^\[object\s+(.*?)\]$/)[1]||"").toLowerCase()}function Cl(t,{precision:e=16,unit:n}){return Ue(t)?"none":(t=+Ol(t,e),t+(n??""))}function Ue(t){return t===null}function Lt(t){return Ue(t)?0:t}function Ol(t,e){if(t===0)return 0;let n=~~t,i=0;n&&e&&(i=~~Math.log10(Math.abs(n))+1);const a=10**(e-i);return Math.floor(t*a+.5)/a}function Ao(t,e,n){return Ue(t)||isNaN(t)?e:Ue(e)||isNaN(e)?t:t+(e-t)*n}function X0(t,e,n){return(n-t)/(e-t)}function Tl(t,e,n){return!t||!e||t===e||t[0]===e[0]&&t[1]===e[1]||isNaN(n)||n===null?n:Ao(e[0],e[1],X0(t[0],t[1],n))}function qr(t,e,n){return Math.max(Math.min(n,e),t)}function La(t,e){return Math.sign(t)===Math.sign(e)?t:-t}function pt(t,e){return La(Math.abs(t)**e,t)}function Ll(t,e){return e===0?0:t/e}function J0(t,e,n=0,i=t.length){for(;n<i;){const a=n+i>>1;t[a]<e?n=a+1:i=a}return n}function di(t,e){if(t instanceof e)return!0;const n=e.name;for(;t;){const i=Object.getPrototypeOf(t),a=i?.constructor?.name;if(a===n)return!0;if(!a||a==="Object")return!1;t=i}return!1}function Rl(t){const e=t.length,n=[];for(let i=0;i<e;i++){n[i]=[];for(let a=0;a<e;a++)n[i][a]=i===a?t[i]:0}return n}function $l(t,{pIndices:e=!1}={}){let n,i,a,s;const l=t.length;e?(n=Array.from({length:l},(d,u)=>u),a=Rl(new Array(l).fill(1))):(i=Rl(new Array(l).fill(1)),a=structuredClone(i)),s=structuredClone(t);for(let d=0;d<l-1;d++){let u=d,h=Math.abs(s[d][d]);for(let p=d+1;p<l;p++){const m=Math.abs(s[p][d]);m>h&&(u=p,h=m)}if(u!=d){if([s[d],s[u]]=[s[u],s[d]],e?[n[d],n[u]]=[n[u],n[d]]:[i[d],i[u]]=[i[u],i[d]],d)for(let p=0;p<d;p++)[a[d][p],a[u][p]]=[a[u][p],a[d][p]]}else if(!h)continue;for(let p=d+1;p<l;p++){const m=s[p][d]/s[d][d];for(let v=d;v<l;v++)s[p][v]+=-s[d][v]*m,a[p][v]+=a[d][v]*m}}return e?[n,a,s]:[i,a,s]}function A3(t,e,n){for(let i=0;i<n;i++){const a=e[i];for(let s=0;s<i;s++)for(let l=0;l<n;l++)a[l]-=t[i][s]*e[s][l];for(let s=0;s<n;s++)a[s]/=t[i][i]}return e}function I3(t,e,n){for(let a=n-1;a>-1;a--){const s=e[a];for(let l=a+1;l<n;l++)for(var i=0;i<n;i++)s[i]-=t[a][l]*e[l][i];for(let l=0;l<n;l++)e[a][l]/=t[a][a]}return e}function C3(t,e,n){for(let i=0;i<n;i++){let a=e[i];for(let s=0;s<i;s++)a-=t[i][s]*e[s];e[i]=a/t[i][i]}return e}function O3(t,e,n){for(let i=n-1;i>-1;i--){let a=e[i];for(let s=i+1;s<n;s++)a-=t[i][s]*e[s];e[i]=a/t[i][i]}return e}function T3(t){const[e,n,i]=$l(t),a=n.length;if(n.map((s,l)=>s[l]*i[l][l]).reduce((s,l)=>s*l,1)===0)throw new Error("Matrix is singular");return I3(i,A3(n,e,a),a)}function L3(t,e){const[n,i,a]=$l(t,{pIndices:!0}),s=i.length;if(i.map((l,d)=>l[d]*a[d][d]).reduce((l,d)=>l*d,1)===0)throw new Error("Matrix is singular");return O3(a,C3(i,n.map(l=>e[l]),s),s)}var R3=class{add(t,e,n){if(typeof arguments[0]!="string"){for(var t in arguments[0])this.add(t,arguments[0][t],arguments[1]);return}(Array.isArray(t)?t:[t]).forEach(function(i){this[i]=this[i]||[],e&&this[i][n?"unshift":"push"](e)},this)}run(t,e){this[t]=this[t]||[],this[t].forEach(function(n){n.call(e&&e.context?e.context:e,e)})}},Ln=new R3,vr={gamut_mapping:"css",precision:5,deltaE:"76",verbose:!0,warn:function(e){this.verbose&&globalThis?.console?.warn?.(e)}},Q0=class{type;coordMeta;coordRange;range;constructor(t,e){if(typeof t=="object"&&(this.coordMeta=t),e&&(this.coordMeta=e,this.coordRange=e.range??e.refRange),typeof t=="string"){let n=t.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);if(!n)throw new TypeError(`Cannot parse ${t} as a type definition.`);this.type=n.groups.type;let{min:i,max:a}=n.groups;(i||a)&&(this.range=[+i,+a])}}get computedRange(){return this.range?this.range:this.type==="<percentage>"?this.percentageRange():this.type==="<angle>"?[0,360]:null}get unit(){return this.type==="<percentage>"?"%":this.type==="<angle>"?"deg":""}resolve(t){if(this.type==="<angle>")return t;let e=this.computedRange,n=this.coordRange;return this.type==="<percentage>"&&(n??=this.percentageRange()),Tl(e,n,t)}serialize(t,e){let n=this.type==="<percentage>"?this.percentageRange(100):this.computedRange,i=this.unit;return t=Tl(this.coordRange,n,t),Cl(t,{unit:i,precision:e})}toString(){let t=this.type;if(this.range){let[e="",n=""]=this.range;t+=`[${e},${n}]`}return t}percentageRange(t=1){let e;return this.coordMeta&&this.coordMeta.range||this.coordRange&&this.coordRange[0]>=0?e=[0,1]:e=[-1,1],[e[0]*t,e[1]*t]}static get(t,e){return di(t,this)?t:new this(t,e)}},Pl=Symbol("instance"),eu=class _p{type;name;spaceCoords;coords;id;alpha;constructor(e,n=e.space){e[Pl]=this,this.type="function",this.name="color",Object.assign(this,e),this.space=n,this.type!=="custom"&&(this.spaceCoords=Object.values(n.coords),this.coords||(this.coords=this.spaceCoords.map(i=>{let a=["<number>","<percentage>"];return i.type==="angle"&&a.push("<angle>"),a})),this.coords=this.coords.map((i,a)=>{let s=this.spaceCoords[a];return typeof i=="string"&&(i=i.trim().split(/\s*\|\s*/)),i.map(l=>Q0.get(l,s))}))}serializeCoords(e,n,i){return i=e.map((a,s)=>Q0.get(i?.[s]??this.coords[s][0],this.spaceCoords[s])),e.map((a,s)=>i[s].serialize(a,n))}coerceCoords(e,n){return Object.entries(this.space.coords).map(([i,a],s)=>{let l=e[s];if(Ue(l)||isNaN(l))return l;let d=n[s],u=this.coords[s].find(h=>h.type==d);if(!u){let h=a.name||i;throw new TypeError(`${d??l?.raw??l} not allowed for ${h} in ${this.name}()`)}return l=u.resolve(l),u.range&&(n[s]=u.toString()),l})}canSerialize(){return this.type==="function"||this.serialize}parse(e){return null}static get(e,...n){return!e||di(e,this)?e:e[Pl]?e[Pl]:new _p(e,...n)}},er={D50:[.3457/.3585,1,.2958/.3585],D65:[.3127/.329,1,.3583/.329]};function Dl(t){return Array.isArray(t)?t:er[t]}function Ra(t,e,n,i={}){if(t=Dl(t),e=Dl(e),!t||!e)throw new TypeError(`Missing white point to convert ${t?"":"from"}${!t&&!e?"/":""}${e?"":"to"}`);if(t===e)return n;let a={W1:t,W2:e,XYZ:n,options:i};if(Ln.run("chromatic-adaptation-start",a),a.M||(a.W1===er.D65&&a.W2===er.D50?a.M=[[1.0479297925449969,.022946870601609652,-.05019226628920524],[.02962780877005599,.9904344267538799,-.017073799063418826],[-.009243040646204504,.015055191490298152,.7518742814281371]]:a.W1===er.D50&&a.W2===er.D65&&(a.M=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]])),Ln.run("chromatic-adaptation-end",a),a.M)return et(a.XYZ,a.M);throw new TypeError("Only Bradford CAT with white points D50 and D65 supported for now.")}function tu(t,e){let n={str:String(t)?.trim(),options:e};if(Ln.run("parse-start",n),n.color)return n.color;n.parsed=P3(n.str);let i,a=n.options?n.options.parseMeta??n.options.meta:null;if(n.parsed){let s=n.parsed.name,l,d,u=n.parsed.args,h=u.map((v,y)=>n.parsed.argMeta[y]?.type);if(s==="color"){let v=u.shift();h.shift();let y=v.startsWith("--")?v.substring(2):`--${v}`,g=[v,y];if(l=ye.findFormat({name:s,id:g,type:"function"}),!l){let M,S=v in ye.registry?v:y;if(S in ye.registry){let w=ye.registry[S].formats?.color?.id;w&&(M=`Did you mean ${t.replace("color("+v,"color("+w)}?`)}throw new TypeError(`Cannot parse ${n.str}. `+(M??"Missing a plugin?"))}d=l.space,l.id.startsWith("--")&&!v.startsWith("--")&&vr.warn(`${d.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${l.id}) instead of color(${v}).`),v.startsWith("--")&&!l.id.startsWith("--")&&vr.warn(`${d.name} is a standard space and supported in the CSS spec. Use color(${l.id}) instead of prefixed color(${v}).`)}else l=ye.findFormat({name:s,type:"function"}),d=l.space;a&&Object.assign(a,{format:l,formatId:l.name,types:h,commas:n.parsed.commas});let p=1;n.parsed.lastAlpha&&(p=n.parsed.args.pop(),a&&(a.alphaType=h.pop()));let m=l.coords.length;if(u.length!==m)throw new TypeError(`Expected ${m} coordinates for ${d.id} in ${n.str}), got ${u.length}`);u=l.coerceCoords(u,h),i={spaceId:d.id,coords:u,alpha:p}}else e:for(let s of ye.all)for(let l in s.formats){let d=s.formats[l];if(d.type!=="custom"||d.test&&!d.test(n.str))continue;let u=s.getFormat(d),h=u.parse(n.str);if(h){a&&Object.assign(a,{format:u,formatId:l}),i=h;break e}}if(!i)throw new TypeError(`Could not parse ${t} as a color. Missing a plugin?`);return i.alpha=Ue(i.alpha)?i.alpha:i.alpha===void 0?1:qr(0,i.alpha,1),i}var ru={"%":.01,deg:1,grad:.9,rad:180/Math.PI,turn:360},$a={function:/^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,number:/^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,unitValue:RegExp(`(${Object.keys(ru).join("|")})$`),singleArgument:/\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g};function $3(t){let e={},n=t.match($a.unitValue)?.[0],i=e.raw=t;return n?(e.type=n==="%"?"<percentage>":"<angle>",e.unit=n,e.unitless=Number(i.slice(0,-n.length)),i=e.unitless*ru[n]):$a.number.test(i)?(i=Number(i),e.type="<number>"):i==="none"?i=null:i==="NaN"||i==="calc(NaN)"?(i=NaN,e.type="<number>"):e.type="<ident>",{value:i,meta:e}}function P3(t){if(!t)return;t=t.trim();let e=t.match($a.function);if(e){let n=[],i=[],a=!1,s=e[1].toLowerCase(),l=e[2].replace($a.singleArgument,(d,u)=>{let{value:h,meta:p}=$3(u);return(d.startsWith("/")||s!=="color"&&n.length===3)&&(a=!0),n.push(h),i.push(p),""});return{name:s,args:n,argMeta:i,lastAlpha:a,commas:l.includes(","),rawName:e[1],rawArgs:e[2]}}}function Be(t,e){if(Array.isArray(t))return t.map(i=>Be(i,e));if(!t)throw new TypeError("Empty color reference");Ri(t)&&(t=tu(t,e));let n=t.space||t.spaceId;return typeof n=="string"&&(t.space=ye.get(n)),t.alpha===void 0&&(t.alpha=1),t}var D3=75e-6,ye=class Vr{constructor(e){this.id=e.id,this.name=e.name,this.base=e.base?Vr.get(e.base):null,this.aliases=e.aliases,this.displaySpaces=e.displaySpaces?.map(a=>Vr.get(a)),this.bases=[];for(let a=this.base;a;a=a.base)this.bases.push(a);e.rgbGamut&&(this.rgbGamut=e.rgbGamut),e.linearGamut&&(this.linearGamut=e.linearGamut),this.base&&(e.fromBase&&(this.fromBase=e.fromBase),e.toBase&&(this.toBase=e.toBase));let n=e.coords??this.base.coords;for(let a in n)"name"in n[a]||(n[a].name=a);this.coords=n;let i=e.white??this.base.white??"D65";this.white=Dl(i),this.formats=e.formats??{};for(let a in this.formats){let s=this.formats[a];s.type||="function",s.name||=a}this.formats.color?.id||(this.formats.color={...this.formats.color??{},id:e.cssId||this.id}),e.gamutSpace?this.gamutSpace=e.gamutSpace==="self"?this:Vr.get(e.gamutSpace):this.isPolar?this.gamutSpace=this.base:this.gamutSpace=this,this.gamutSpace.isUnbounded&&(this.inGamut=(a,s)=>!0),this.M=e.M??{},this.referred=e.referred,Object.defineProperty(this,"path",{value:B3(this).reverse(),writable:!1,enumerable:!0,configurable:!0}),Ln.run("colorspace-init-end",this)}inGamut(e,{epsilon:n=D3}={}){if(!this.equals(this.gamutSpace))return e=this.to(this.gamutSpace,e),this.gamutSpace.inGamut(e,{epsilon:n});let i=Object.values(this.coords);return e.every((a,s)=>{let l=i[s];if(l.type!=="angle"&&l.range){if(Ue(a))return!0;let[d,u]=l.range;return(d===void 0||a>=d-n)&&(u===void 0||a<=u+n)}return!0})}get isUnbounded(){return Object.values(this.coords).every(e=>!("range"in e))}get cssId(){return this.formats?.color?.id||this.id}get hueId(){for(let e in this.coords)if(this.coords[e].type==="angle")return e;return null}get hueIndex(){return Object.keys(this.coords).findIndex(e=>this.coords[e].type==="angle")}get isPolar(){return this.hueId!==null}getFormat(e){if(!e)return null;e==="default"?e=Object.values(this.formats)[0]:typeof e=="string"&&(e=this.formats[e]);let n=eu.get(e,this);return n!==e&&e.name in this.formats&&(this.formats[e.name]=n),n}equals(e){return e?this===e||this.id===e||this.id===e.id:!1}to(e,n){if(arguments.length===1){const d=Be(e);[e,n]=[d.space,d.coords]}if(e=Vr.get(e),this.equals(e))return n;n=n.map(d=>Ue(d)?0:d);let i=this.path,a=e.path,s,l;for(let d=0;d<i.length&&i[d].equals(a[d]);d++)s=i[d],l=d;if(!s)throw new Error(`Cannot convert between color spaces ${this} and ${e}: no connection space was found`);for(let d=i.length-1;d>l;d--)n=i[d].toBase(n);for(let d=l+1;d<a.length;d++)n=a[d].fromBase(n);return n}from(e,n){if(arguments.length===1){const i=Be(e);[e,n]=[i.space,i.coords]}return e=Vr.get(e),e.to(this,n)}toString(){return`${this.name} (${this.id})`}getMinCoords(){let e=[];for(let n in this.coords){let i=this.coords[n],a=i.range||i.refRange;e.push(a?.min??0)}return e}static registry={};static get all(){return[...new Set(Object.values(Vr.registry))]}static register(e,n){if(arguments.length===1&&(n=arguments[0],e=n.id),n=this.get(n),this.registry[e]&&this.registry[e]!==n)throw new Error(`Duplicate color space registration: '${e}'`);if(this.registry[e]=n,arguments.length===1&&n.aliases)for(let i of n.aliases)this.register(i,n);return n}static get(e,...n){if(!e||di(e,this))return e;if(Tn(e)==="string"){let i=Vr.registry[e.toLowerCase()];if(!i)throw new TypeError(`No color space found with id = "${e}"`);return i}if(n.length)return Vr.get(...n);throw new TypeError(`${e} is not a valid color space`)}static findFormat(e,n=Vr.all){if(!e)return null;typeof e=="string"&&(e={name:e});for(let i of n)for(let[a,s]of Object.entries(i.formats)){s.name??=a,s.type??="function";let l=(!e.name||s.name===e.name)&&(!e.type||s.type===e.type);if(e.id){let d=s.ids||[s.id],u=Array.isArray(e.id)?e.id:[e.id];l&&=u.some(h=>d.includes(h))}if(l){let d=eu.get(s,i);return d!==s&&(i.formats[s.name]=d),d}}return null}static resolveCoord(e,n){let i=Tn(e),a,s;if(i==="string"?e.includes(".")?[a,s]=e.split("."):[a,s]=[,e]:Array.isArray(e)?[a,s]=e:(a=e.space,s=e.coordId),a=Vr.get(a),a||(a=n),!a)throw new TypeError(`Cannot resolve coordinate reference ${e}: No color space specified and relative references are not allowed here`);if(i=Tn(s),i==="number"||i==="string"&&s>=0){let u=Object.entries(a.coords)[s];if(u)return{space:a,id:u[0],index:s,...u[1]}}a=Vr.get(a);let l=s.toLowerCase(),d=0;for(let u in a.coords){let h=a.coords[u];if(u.toLowerCase()===l||h.name?.toLowerCase()===l)return{space:a,id:u,index:d,...h};d++}throw new TypeError(`No "${s}" coordinate found in ${a.name}. Its coordinates are: ${Object.keys(a.coords).join(", ")}`)}static DEFAULT_FORMAT={type:"functions",name:"color"}};function B3(t){let e=[t];for(let n=t;n=n.base;)e.push(n);return e}var Dt=new ye({id:"xyz-d65",name:"XYZ D65",coords:{x:{refRange:[0,1],name:"X"},y:{refRange:[0,1],name:"Y"},z:{refRange:[0,1],name:"Z"}},white:"D65",formats:{color:{ids:["xyz-d65","xyz"]}},aliases:["xyz"]}),Rt=class extends ye{constructor(t){t.coords||(t.coords={r:{range:[0,1],name:"Red"},g:{range:[0,1],name:"Green"},b:{range:[0,1],name:"Blue"}}),t.base||(t.base=Dt);let e=t.toXYZ_M??t.M?.toXYZ,n=t.fromXYZ_M??t.M?.fromXYZ;t.referred??="display",super(t),e&&n&&(this.M.toXYZ=e,this.M.fromXYZ=n)}toBase(t){let e=et(t,this.M.toXYZ);return this.white!==this.base.white&&(e=Ra(this.white,this.base.white,e)),e}fromBase(t){return t=Ra(this.base.white,this.white,t),et(t,this.M.fromXYZ)}},Bl=new ye({id:"xyz-d50",name:"XYZ D50",white:"D50",base:Dt,fromBase:t=>Ra(Dt.white,"D50",t),toBase:t=>Ra("D50",Dt.white,t)}),z3=216/24389,nu=24/116,Pa=24389/27,zl=er.D50,br=new ye({id:"lab",name:"Lab",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:zl,base:Bl,fromBase(t){let e=t.map((n,i)=>n/zl[i]).map(n=>n>z3?Math.cbrt(n):(Pa*n+16)/116);return[116*e[1]-16,500*(e[0]-e[1]),200*(e[1]-e[2])]},toBase(t){let[e,n,i]=t,a=[];return a[1]=(e+16)/116,a[0]=n/500+a[1],a[2]=a[1]-i/200,[a[0]>nu?Math.pow(a[0],3):(116*a[0]-16)/Pa,t[0]>8?Math.pow((t[0]+16)/116,3):t[0]/Pa,a[2]>nu?Math.pow(a[2],3):(116*a[2]-16)/Pa].map((s,l)=>s*zl[l])},formats:{lab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function Rr(t){return typeof t!="number"?t:(t%360+360)%360}function iu(t,e){let[n,i]=e,a=Ue(n),s=Ue(i);if(a&&s)return[n,i];if(a?n=i:s&&(i=n),t==="raw")return e;n=Rr(n),i=Rr(i);let l=i-n;return t==="increasing"?l<0&&(i+=360):t==="decreasing"?l>0&&(n+=360):t==="longer"?-180<l&&l<180&&(l>0?n+=360:i+=360):t==="shorter"&&(l>180?n+=360:l<-180&&(i+=360)),[n,i]}var Nt=new ye({id:"lch",name:"LCH",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,150],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:br,fromBase(t){if(this.ε===void 0){let l=Object.values(this.base.coords)[1].refRange,d=l[1]-l[0];this.ε=d/1e5}let[e,n,i]=t,a=Math.abs(n)<this.ε&&Math.abs(i)<this.ε,s=a?null:Rr(Math.atan2(i,n)*180/Math.PI);return[e,a?0:Math.sqrt(n**2+i**2),s]},toBase(t){let[e,n,i]=t,a=null,s=null;return Ue(i)||(n=n<0?0:n,a=n*Math.cos(i*Math.PI/180),s=n*Math.sin(i*Math.PI/180)),[e,a,s]},formats:{lch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}}),ou=25**7,Da=Math.PI,au=180/Da,$i=Da/180;function su(t){const e=t*t;return e*e*e*t}function lu(t,e,{kL:n=1,kC:i=1,kH:a=1}={}){[t,e]=Be([t,e]);let[s,l,d]=br.from(t),u=Nt.from(br,[s,l,d])[1],[h,p,m]=br.from(e),v=Nt.from(br,[h,p,m])[1];u<0&&(u=0),v<0&&(v=0);let y=su((u+v)/2),g=.5*(1-Math.sqrt(y/(y+ou))),M=(1+g)*l,S=(1+g)*p,w=Math.sqrt(M**2+d**2),E=Math.sqrt(S**2+m**2),A=M===0&&d===0?0:Math.atan2(d,M),T=S===0&&m===0?0:Math.atan2(m,S);A<0&&(A+=2*Da),T<0&&(T+=2*Da),A*=au,T*=au;let R=h-s,D=E-w,X=T-A,V=A+T,se=Math.abs(X),F;w*E===0?F=0:se<=180?F=X:X>180?F=X-360:X<-180?F=X+360:vr.warn("the unthinkable has happened");let we=2*Math.sqrt(E*w)*Math.sin(F*$i/2),Ee=(s+h)/2,$=(w+E)/2,Q=su($),k;w*E===0?k=V:se<=180?k=V/2:V<360?k=(V+360)/2:k=(V-360)/2;let re=(Ee-50)**2,Pe=1+.015*re/Math.sqrt(20+re),ce=1+.045*$,De=1;De-=.17*Math.cos((k-30)*$i),De+=.24*Math.cos(2*k*$i),De+=.32*Math.cos((3*k+6)*$i),De-=.2*Math.cos((4*k-63)*$i);let de=1+.015*$*De,Me=30*Math.exp(-1*((k-275)/25)**2),j=2*Math.sqrt(Q/(Q+ou)),U=-1*Math.sin(2*Me*$i)*j,be=(R/(n*Pe))**2;return be+=(D/(i*ce))**2,be+=(we/(a*de))**2,be+=U*(D/(i*ce))*(we/(a*de)),Math.sqrt(be)}var Io={XYZtoLMS:[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],LMStoXYZ:[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],LMStoLab:[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],LabtoLMS:[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]]},$r=new ye({id:"oklab",name:"Oklab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:Dt,M:Io,fromBase(t){let e=et(t,Io.XYZtoLMS);return e[0]=Math.cbrt(e[0]),e[1]=Math.cbrt(e[1]),e[2]=Math.cbrt(e[2]),et(e,Io.LMStoLab,e)},toBase(t){let e=et(t,Io.LabtoLMS);return e[0]=e[0]**3,e[1]=e[1]**3,e[2]=e[2]**3,et(e,Io.LMStoXYZ,e)},formats:{oklab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function Nl(t,e){[t,e]=Be([t,e]);let[n,i,a]=$r.from(t),[s,l,d]=$r.from(e),u=n-s,h=i-l,p=a-d;return Math.sqrt(u**2+h**2+p**2)}var N3=75e-6;function Pi(t,e,{epsilon:n=N3}={}){t=Be(t),e||(e=t.space),e=ye.get(e);let i=t.coords;return e!==t.space&&(i=e.from(t)),e.inGamut(i,{epsilon:n})}function qe(t,e,{inGamut:n}={}){t=Be(t),e=ye.get(e);let i=e.from(t),a={space:e,coords:i,alpha:t.alpha};return n&&(a=gn(a,n===!0?void 0:n)),a}qe.returns="color";function Co(t,e){t=Be(t);let n=ye.get(e,e?.space),i=e?.precision,a;return!n||t.space.equals(n)?a=t.coords.slice():a=n.from(t),i===void 0?a:a.map(s=>Ol(s,i))}function wr(t,e){if(t=Be(t),e==="alpha")return t.alpha??1;let{space:n,index:i}=ye.resolveCoord(e,t.space);return Co(t,n)[i]}var Rn=new ye({id:"oklch",name:"OkLCh",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:$r,fromBase:Nt.fromBase,toBase:Nt.toBase,formats:{oklch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});function Hl(t,e,n,i){return t=Be(t),Array.isArray(e)&&([e,n,i]=[t.space,e,n]),e=ye.get(e),t.coords=e===t.space?n.slice():e.to(t.space,n),i!==void 0&&(t.alpha=i),t}Hl.returns="color";function mn(t,e,n){if(t=Be(t),arguments.length===2&&Tn(arguments[1])==="object"){let i=arguments[1];for(let a in i)mn(t,a,i[a])}else if(typeof n=="function"&&(n=n(wr(t,e))),e==="alpha")t.alpha=n;else{let{space:i,index:a}=ye.resolveCoord(e,t.space),s=Co(t,i);s[a]=n,Hl(t,i,s)}return t}mn.returns="color";function Di(t){return{space:t.space,coords:t.coords.slice(),alpha:t.alpha}}function cu(t,e,n="lab"){n=ye.get(n);let i=n.from(t),a=n.from(e);return Math.sqrt(i.reduce((s,l,d)=>{let u=a[d];return Ue(l)||Ue(u)?s:s+(u-l)**2},0))}function H3(t,e){return cu(t,e,"lab")}var du=Math.PI/180;function F3(t,e,{l:n=2,c:i=1}={}){[t,e]=Be([t,e]);let[a,s,l]=br.from(t),[,d,u]=Nt.from(br,[a,s,l]),[h,p,m]=br.from(e),v=Nt.from(br,[h,p,m])[1];d<0&&(d=0),v<0&&(v=0);let y=a-h,g=d-v,M=s-p,S=l-m,w=M**2+S**2-g**2,E=.511;a>=16&&(E=.040975*a/(1+.01765*a));let A=.0638*d/(1+.0131*d)+.638,T;Ue(u)&&(u=0),u>=164&&u<=345?T=.56+Math.abs(.2*Math.cos((u+168)*du)):T=.36+Math.abs(.4*Math.cos((u+35)*du));let R=Math.pow(d,4),D=Math.sqrt(R/(R+1900)),X=A*(D*T+1-D),V=(y/(n*E))**2;return V+=(g/(i*A))**2,V+=w/X**2,Math.sqrt(V)}var uu=203,Fl=new ye({id:"xyz-abs-d65",cssId:"--xyz-abs-d65",name:"Absolute XYZ D65",coords:{x:{refRange:[0,9504.7],name:"Xa"},y:{refRange:[0,1e4],name:"Ya"},z:{refRange:[0,10888.3],name:"Za"}},base:Dt,fromBase(t){return t.map(e=>e*uu)},toBase(t){return t.map(e=>e/uu)}}),hu=1.15,fu=.66,pu=2610/2**14,G3=2**14/2610,mu=.8359375,gu=2413/128,vu=18.6875,W3=1.7*2523/32,bu=32/(1.7*2523),wu=-.56,Gl=16295499532821565e-27,Oo={XYZtoCone:[[.41478972,.579999,.014648],[-.20151,1.120649,.0531008],[-.0166008,.2648,.6684799]],ConetoXYZ:[[1.9242264357876067,-1.0047923125953657,.037651404030618],[.35031676209499907,.7264811939316552,-.06538442294808501],[-.09098281098284752,-.3127282905230739,1.5227665613052603]],ConetoIab:[[.5,.5,0],[3.524,-4.066708,.542708],[.199076,1.096799,-1.295875]],IabtoCone:[[1,.13860504327153927,.05804731615611883],[1,-.1386050432715393,-.058047316156118904],[1,-.09601924202631895,-.811891896056039]]},_u=new ye({id:"jzazbz",name:"Jzazbz",coords:{jz:{refRange:[0,1],name:"Jz"},az:{refRange:[-.21,.21]},bz:{refRange:[-.21,.21]}},base:Fl,M:Oo,fromBase(t){let[e,n,i]=t,a=hu*e-.1499999999999999*i,s=fu*n- -.33999999999999997*e,l=et([a,s,i],Oo.XYZtoCone).map(function(p){let m=mu+gu*pt(p/1e4,pu),v=1+vu*pt(p/1e4,pu);return pt(m/v,W3)}),[d,u,h]=et(l,Oo.ConetoIab);return[.43999999999999995*d/(1+wu*d)-Gl,u,h]},toBase(t){let[e,n,i]=t,a=(e+Gl)/(.43999999999999995-wu*(e+Gl)),s=et([a,n,i],Oo.IabtoCone).map(function(p){let m=mu-pt(p,bu),v=vu*pt(p,bu)-gu;return 1e4*pt(m/v,G3)}),[l,d,u]=et(s,Oo.ConetoXYZ),h=(l+.1499999999999999*u)/hu;return[h,(d+-.33999999999999997*h)/fu,u]},formats:{jzazbz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}}),Wl=new ye({id:"jzczhz",name:"JzCzHz",coords:{jz:{refRange:[0,1],name:"Jz"},cz:{refRange:[0,.26],name:"Chroma"},hz:{refRange:[0,360],type:"angle",name:"Hue"}},base:_u,fromBase:Nt.fromBase,toBase:Nt.toBase,formats:{jzczhz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});function U3(t,e){[t,e]=Be([t,e]);let[n,i,a]=Wl.from(t),[s,l,d]=Wl.from(e),u=n-s,h=i-l;Ue(a)&&Ue(d)?(a=0,d=0):Ue(a)?a=d:Ue(d)&&(d=a);let p=a-d,m=2*Math.sqrt(i*l)*Math.sin(p/2*(Math.PI/180));return Math.sqrt(u**2+h**2+m**2)}var yu=.8359375,ku=2413/128,Eu=18.6875,Su=2610/16384,V3=2523/32,Z3=16384/2610,Mu=32/2523,To={XYZtoLMS:[[.3592832590121217,.6976051147779502,-.035891593232029],[-.1920808463704993,1.100476797037432,.0753748658519118],[.0070797844607479,.0748396662186362,.8433265453898765]],LMStoIPT:[[.5,.5,0],[6610/4096,-13613/4096,7003/4096],[17933/4096,-17390/4096,-543/4096]],IPTtoLMS:[[.9999999999999998,.0086090370379328,.111029625003026],[.9999999999999998,-.0086090370379328,-.1110296250030259],[.9999999999999998,.5600313357106791,-.3206271749873188]],LMStoXYZ:[[2.0701522183894223,-1.3263473389671563,.2066510476294053],[.3647385209748072,.6805660249472273,-.0453045459220347],[-.0497472075358123,-.0492609666966131,1.1880659249923042]]},Ul=new ye({id:"ictcp",name:"ICTCP",coords:{i:{refRange:[0,1],name:"I"},ct:{refRange:[-.5,.5],name:"CT"},cp:{refRange:[-.5,.5],name:"CP"}},base:Fl,M:To,fromBase(t){return j3(et(t,To.XYZtoLMS))},toBase(t){let e=q3(t);return et(e,To.LMStoXYZ)},formats:{ictcp:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function j3(t){let e=t.map(function(n){return((yu+ku*(n/1e4)**Su)/(1+Eu*(n/1e4)**Su))**V3});return et(e,To.LMStoIPT)}function q3(t){return et(t,To.IPTtoLMS).map(function(e){return 1e4*(Math.max(e**Mu-yu,0)/(ku-Eu*e**Mu))**Z3})}function K3(t,e){[t,e]=Be([t,e]);let[n,i,a]=Ul.from(t),[s,l,d]=Ul.from(e);return 720*Math.sqrt((n-s)**2+.25*(i-l)**2+(a-d)**2)}function Y3(t,e){[t,e]=Be([t,e]);let n=2,[i,a,s]=$r.from(t),[l,d,u]=$r.from(e),h=i-l,p=n*(a-d),m=n*(s-u);return Math.sqrt(h**2+p**2+m**2)}var X3=er.D65,xu=.42,Au=1/xu,Vl=2*Math.PI,Lo={cat16:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],cat16Inv:[[1.8620678550872327,-1.0112546305316843,.14918677544445175],[.38752654323613717,.6214474419314753,-.008973985167612518],[-.015841498849333856,-.03412293802851557,1.0499644368778496]],m1:[[460,451,288],[460,-891,-261],[460,-220,-6300]]},J3={dark:[.8,.525,.8],dim:[.9,.59,.9],average:[1,.69,1]},ui={h:[20.14,90,164.25,237.53,380.14],e:[.8,.7,1,1.2,.8],H:[0,100,200,300,400]},Q3=180/Math.PI,Iu=Math.PI/180;function Cu(t,e){return t.map(n=>{const i=pt(e*Math.abs(n)*.01,xu);return 400*La(i,n)/(i+27.13)})}function eb(t,e){const n=100/e*27.13**Au;return t.map(i=>{const a=Math.abs(i);return La(n*pt(a/(400-a),Au),i)})}function tb(t){let e=Rr(t);e<=ui.h[0]&&(e+=360);const n=J0(ui.h,e)-1,[i,a]=ui.h.slice(n,n+2),[s,l]=ui.e.slice(n,n+2),d=ui.H[n],u=(e-i)/s;return d+100*u/(u+(a-e)/l)}function rb(t){let e=(t%400+400)%400;const n=Math.floor(.01*e);e=e%100;const[i,a]=ui.h.slice(n,n+2),[s,l]=ui.e.slice(n,n+2);return Rr((e*(l*i-s*a)-100*i*l)/(e*(l-s)-100*l))}function Ou(t,e,n,i,a){const s={};s.discounting=a,s.refWhite=t,s.surround=i;const l=t.map(g=>g*100);s.la=e,s.yb=n;const d=l[1],u=et(l,Lo.cat16);let h=J3[s.surround];const p=h[0];s.c=h[1],s.nc=h[2];const m=(1/(5*s.la+1))**4;s.fl=m*s.la+.1*(1-m)*(1-m)*Math.cbrt(5*s.la),s.flRoot=s.fl**.25,s.n=s.yb/d,s.z=1.48+Math.sqrt(s.n),s.nbb=.725*s.n**-.2,s.ncb=s.nbb;const v=a?1:Math.max(Math.min(p*(1-1/3.6*Math.exp((-s.la-42)/92)),1),0);s.dRgb=u.map(g=>Ao(1,d/g,v)),s.dRgbInv=s.dRgb.map(g=>1/g);const y=Cu(u.map((g,M)=>g*s.dRgb[M]),s.fl);return s.aW=s.nbb*(2*y[0]+y[1]+.05*y[2]),s}var Tu=Ou(X3,64/Math.PI*.2,20,"average",!1);function Lu(t,e){if(!(t.J!==void 0^t.Q!==void 0))throw new Error("Conversion requires one and only one: 'J' or 'Q'");if(!(t.C!==void 0^t.M!==void 0^t.s!==void 0))throw new Error("Conversion requires one and only one: 'C', 'M' or 's'");if(!(t.h!==void 0^t.H!==void 0))throw new Error("Conversion requires one and only one: 'h' or 'H'");if(t.J===0||t.Q===0)return[0,0,0];let n=0;t.h!==void 0?n=Rr(t.h)*Iu:n=rb(t.H)*Iu;const i=Math.cos(n),a=Math.sin(n);let s=0;t.J!==void 0?s=pt(t.J,.5)*.1:t.Q!==void 0&&(s=.25*e.c*t.Q/((e.aW+4)*e.flRoot));let l=0;t.C!==void 0?l=t.C/s:t.M!==void 0?l=t.M/e.flRoot/s:t.s!==void 0&&(l=4e-4*t.s**2*(e.aW+4)/e.c);const d=pt(l*Math.pow(1.64-Math.pow(.29,e.n),-.73),10/9),u=.25*(Math.cos(n+2)+3.8),h=e.aW*pt(s,2/e.c/e.z),p=5e4/13*e.nc*e.ncb*u,m=h/e.nbb,v=23*(m+.305)*Ll(d,23*p+d*(11*i+108*a)),y=v*i,g=v*a,M=eb(et([m,y,g],Lo.m1).map(S=>S*1/1403),e.fl);return et(M.map((S,w)=>S*e.dRgbInv[w]),Lo.cat16Inv).map(S=>S/100)}function Ru(t,e){const n=t.map(E=>E*100),i=Cu(et(n,Lo.cat16).map((E,A)=>E*e.dRgb[A]),e.fl),a=i[0]+(-12*i[1]+i[2])/11,s=(i[0]+i[1]-2*i[2])/9,l=(Math.atan2(s,a)%Vl+Vl)%Vl,d=.25*(Math.cos(l+2)+3.8),u=5e4/13*e.nc*e.ncb*Ll(d*Math.sqrt(a**2+s**2),i[0]+i[1]+1.05*i[2]+.305),h=pt(u,.9)*Math.pow(1.64-Math.pow(.29,e.n),.73),p=e.nbb*(2*i[0]+i[1]+.05*i[2]),m=pt(p/e.aW,.5*e.c*e.z),v=100*pt(m,2),y=4/e.c*m*(e.aW+4)*e.flRoot,g=h*m,M=g*e.flRoot,S=Rr(l*Q3),w=tb(S);return{J:v,C:g,h:S,s:50*pt(e.c*h/(e.aW+4),.5),Q:y,M,H:w}}var nb=new ye({id:"cam16-jmh",cssId:"--cam16-jmh",name:"CAM16-JMh",coords:{j:{refRange:[0,100],name:"J"},m:{refRange:[0,105],name:"Colorfulness"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:Dt,M:Lo,fromBase(t){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);const e=Ru(t,Tu),n=Math.abs(e.M)<this.ε;return[e.J,n?0:e.M,n?null:e.h]},toBase(t){return Lu({J:t[0],M:t[1],h:t[2]},Tu)}}),ib=er.D65,ob=216/24389,$u=24389/27;function ab(t){return 116*(t>ob?Math.cbrt(t):($u*t+16)/116)-16}function Zl(t){return t>8?Math.pow((t+16)/116,3):t/$u}function sb(t,e){let[n,i,a]=t,s=[],l=0;if(a===0)return[0,0,0];let d=Zl(a);a>0?l=.00379058511492914*a**2+.608983189401032*a+.9155088574762233:l=9514440756550361e-21*a**2+.08693057439788597*a-21.928975842194614;const u=2e-12,h=15;let p=0,m=1/0,v=[0,0,0];for(;p<=h;){s=Lu({J:l,C:i,h:n},e);const y=Math.abs(s[1]-d);if(y<m){if(y<=u)return s;v=s,m=y}l=l-(s[1]-d)*l/(2*s[1]),p+=1}return v}function lb(t,e){const n=ab(t[1]);if(n===0)return[0,0,0];const i=Ru(t,Ba);return[Rr(i.h),i.C,n]}var Ba=Ou(ib,200/Math.PI*Zl(50),Zl(50)*100,"average",!1),Ro=new ye({id:"hct",name:"HCT",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},c:{refRange:[0,145],name:"Colorfulness"},t:{refRange:[0,100],name:"Tone"}},base:Dt,fromBase(t){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let e=lb(t,Ba);return e[1]<this.ε&&(e[1]=0,e[0]=null),e},toBase(t){return sb(t,Ba)},formats:{color:{id:"--hct",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),cb=Math.PI/180,Pu=[1,.007,.0228];function Du(t){t[1]<0&&(t=Ro.fromBase(Ro.toBase(t)));const e=Math.log(Math.max(1+Pu[2]*t[1]*Ba.flRoot,1))/Pu[2],n=t[0]*cb,i=e*Math.cos(n),a=e*Math.sin(n);return[t[2],i,a]}function db(t,e){[t,e]=Be([t,e]);let[n,i,a]=Du(Ro.from(t)),[s,l,d]=Du(Ro.from(e));return Math.sqrt((n-s)**2+(i-l)**2+(a-d)**2)}var{cos:nt,sin:it,sqrt:Bi,atan2:Kt,exp:zi,abs:jl,pow:za,PI:ub}=Math,hb=[[1.000042977349746,20718877053183e-18,-4361018085669474e-20],[26946201090235744e-21,.9999906145080147,-14898828405401079e-21],[-7941753620756204e-21,12875204405137254e-21,.9997859822609763]],fb=[[.9999570254019492,-2071874272730964e-20,4361733292468361e-20],[-2694517763358666e-20,1.000009385946497,1490098223546482e-20],[7943459292954202e-21,-1287824596735154e-20,1.000214063706999]],pb=[[.7212986433113499,.45344826541531813,-.19288975751942616],[-.788211869495579,1.795241376757236,.0876172451181785],[-.0917700599912156,.45765588659459255,1.2922045513917677]],mb=[[1.065107295808859,-.3150044075301121,.1803492381741039],[.4721107713837796,.4271995765962455,.04150680489380985],[-.09156391926309541,-.1736709363194979,.7719790382558294]],ql=[.47229813098762524,.5149184096354483,.5113233386366979],Kl=[2.1173067060606283,1.9420552485353544,1.9557096741686448],gb=[[-.26355622180094096,.4168322883703174,.4926763141656403],[1.8897570508777322,-3.1212232034205774,1.0421666921060384],[.3585108617962056,1.7694028193790368,-1.4120626067695372]],vb=[[.9183897822815021,.5232051237088666,.7065804598090856],[1.0899090574433026,.07005324849041904,.4319776874787044],[1.598895729264209,.22061850068770233,.012506037355220951]],hi={CAT_TO_HELM:hb,CAT_FROM_HELM:fb,M1:pb,M1_INV:mb,M2:gb,M2_INV:vb},bb=-.02833024015436984,Bu=-.21131429516166544,zu=.2189784817615645,Nu=-.06871898981942523,Hu=.005506053349515315,Fu=-.0641329861299175,Gu=-.053592461436994296,Wu=-.00954137464208059,Uu=.2676231133101982,Vu=.8934892185255707,Zu=.7173169828841472,ju=.6915224124600773,qu=.48647127559605596,Ku=.9853124591201782,Yl=.5385456675962418,Xl=.12508858146241716,Jl=.6768950256217603,Yu=-.4963251525324449,Xu=-.09564696283240552,Ju=-.029053748937210654,Qu=1.3346761652952872,eh=-.1698908144723919,wb=-.195370576218515,_b=.5330819227283227,yb=.08863325582067766,kb=.9365540137751136,Eb=.13789738139719568,Sb=.061650260197979936,Mb=.0641970862504494,xb=-.027401052793571013,Ab=-.09900209889026965,Ib=.059635520647228726,Cb=-.013586499967803128,Ob=.2253393118474472,Tb=-1.5239477450767043,Lb=-1.751157310240011,Rb=-.43576378069144767,$b=1.060094063845983,Pb=.47931193034584496,Db=-.2622579649434462,Bb=.13610794232685908,zb=.1168702235362288,Nb=-.01617739641422492,Hb=.038145638815030566,th=-28.2*ub/180,Na=nt(th),Ha=it(th);function rh(t){return bb*nt(t)+Bu*it(t)+zu*nt(2*t)+Nu*it(2*t)+Hu*nt(3*t)+Fu*it(3*t)+Gu*nt(4*t)+Wu*it(4*t)}function Fb(t){return .02833024015436984*it(t)+Bu*nt(t)+-2*zu*it(2*t)+2*Nu*nt(2*t)+-3*Hu*it(3*t)+3*Fu*nt(3*t)+-4*Gu*it(4*t)+4*Wu*nt(4*t)}function nh(t){let e=wb*nt(t)+_b*it(t)+yb*nt(2*t)+kb*it(2*t)+Eb*nt(3*t)+Sb*it(3*t)+Mb*nt(4*t)+xb*it(4*t);return zi(e)}function ih(t){let e=t-.5;return zi(qr(-30,Tb*e+Lb*e*e,30))}function oh(t,e){let n=Rb*nt(t)+$b*it(t)+Pb*nt(2*t)+Db*it(2*t);return zi(qr(-30,(e-.5)*n,30))}function ah(t){let e=Bb*nt(t)+zb*it(t)+Nb*nt(2*t)+Hb*it(2*t);return zi(e)}function sh(t){return 1+Ab*nt(t)+Ib*it(t)+Cb*nt(2*t)+Ob*it(2*t)}function Gb(t,e){let n=t*(1-t),i=t+Yl*n+Xl*n*(.5-t)+Jl*n*n;return i+=n*(Yu*nt(e)+Xu*it(e)),i}function Wb(t,e){let n=Yu*nt(e)+Xu*it(e),i=t;for(let a=0;a<15;a++){let s=i*(1-i),l=1-2*i,d=i+(Yl+n)*s+Xl*s*(.5-i)+Jl*s*s-t,u=1+(Yl+n)*l+Xl*(l*(.5-i)-s)+Jl*2*s*l;jl(u)<1e-10&&(u=1),i-=d/u}return i}function Ub(t,e){let n=Ju+Qu*nt(e)+eh*it(e),i=t<1?1-t:0,a=n*t*i*i;return t*zi(qr(-30,a,30))}function Vb(t,e){let n=Ju+Qu*nt(e)+eh*it(e),i=t;for(let a=0;a<12;a++){let s=i<1?1-i:0,l=n*i*s*s,d=zi(qr(-30,l,30)),u=i*d-t,h=n*s*(1-3*i),p=d*(1+i*h);jl(p)<1e-10&&(p=1),i-=u/p}return i}var Zb=function(t){let e=et(t,hi.CAT_TO_HELM),[n,i,a]=et(e,hi.M1),s=pt(n,ql[0]),l=pt(i,ql[1]),d=pt(a,ql[2]),[u,h,p]=et([s,l,d],hi.M2),m=Kt(p,h),v=Bi(h*h+p*p),y=rh(m),g=m+y;h=v*nt(g),p=v*it(g);let M=Bi(h*h+p*p),S=Uu*za(M,qr(.01,Vu,10)),w=Kt(p,h),E=1+Zu*nt(w)+ju*it(w)+qu*nt(2*w)+Ku*it(2*w);u+=S*E,m=Kt(p,h),u=Gb(u,m),m=Kt(p,h),u=Ub(u,m),m=Kt(p,h);let A=nh(m);h*=A,p*=A,m=Kt(p,h),v=Bi(h*h+p*p);let T=sh(m),R=v>0?za(v,T):0;h=R*nt(m),p=R*it(m);let D=ih(u);h*=D,p*=D,m=Kt(p,h);let X=oh(m,u);h*=X,p*=X,m=Kt(p,h),u*=ah(m);let V=h*Na-p*Ha,se=h*Ha+p*Na;return[u,V,se]},jb=function(t){let[e,n,i]=t,a=n*Na+i*Ha,s=-n*Ha+i*Na;n=a,i=s;let l=Kt(i,n);e/=ah(l),l=Kt(i,n);let d=oh(l,e);n/=d,i/=d;let u=ih(e);n/=u,i/=u,l=Kt(i,n);let h=Bi(n*n+i*i),p=sh(l),m=h>0?za(h,1/p):0;n=m*nt(l),i=m*it(l),l=Kt(i,n);let v=nh(l);n/=v,i/=v,l=Kt(i,n),e=Vb(e,l),l=Kt(i,n),e=Wb(e,l);let y=Bi(n*n+i*i),g=Uu*za(y,qr(.01,Vu,10)),M=Kt(i,n),S=1+Zu*nt(M)+ju*it(M)+qu*nt(2*M)+Ku*it(2*M);e-=g*S;let w=Kt(i,n);h=Bi(n*n+i*i);let E=w;for(let F=0;F<8;F++){let we=E+rh(E)-w,Ee=1+Fb(E);jl(Ee)<1e-10&&(Ee=1),E-=we/Ee}n=h*nt(E),i=h*it(E);let[A,T,R]=et([e,n,i],hi.M2_INV),D=pt(A,Kl[0]),X=pt(T,Kl[1]),V=pt(R,Kl[2]),se=et([D,X,V],hi.M1_INV);return et(se,hi.CAT_FROM_HELM)},Ql=new ye({id:"helmlab-metric",name:"Helmlab MetricSpace",cssId:"--helmlab-metric",coords:{l:{refRange:[0,1.6],name:"Lightness"},a:{refRange:[-1.5,1.5]},b:{refRange:[-1.5,1.5]}},white:"D65",base:Dt,M:hi,fromBase(t){return Zb(t)},toBase(t){return jb(t)}}),qb=-.9155125151657894,Kb=2.9268353744941558,Yb=3.966003089807536,Xb=1.9737081170404969,Jb=52.473130649294724,Qb=.47897301074925214;function e6(t,e){[t,e]=Be([t,e]);let[n,i,a]=Ql.from(t),[s,l,d]=Ql.from(e),u=n-s,h=i-l,p=a-d,m=(n+s)*.5,v=1+qb*(m-.5)**2,y=(Math.sqrt(i**2+a**2)+Math.sqrt(l**2+d**2))*.5,g=1+Kb*y,M=(u**2/v**2+Yb*(h**2+p**2)/g**2)**(Xb/2);return(M/(1+Jb*M))**Qb}var Ni={deltaE76:H3,deltaECMC:F3,deltaE2000:lu,deltaEJz:U3,deltaEITP:K3,deltaEOK:Nl,deltaEOK2:Y3,deltaEHCT:db,deltaEHelmlab:e6};function t6(t){return Math.max(parseFloat(`1e${(t?Math.floor(Math.log10(Math.abs(t))):0)-2}`),1e-6)}var lh={hct:{method:"hct.c",jnd:2,deltaEMethod:"hct",blackWhiteClamp:{}},"hct-tonal":{method:"hct.c",jnd:0,deltaEMethod:"hct",blackWhiteClamp:{channel:"hct.t",min:0,max:100}}};function gn(t,{method:e=vr.gamut_mapping,space:n=void 0,deltaEMethod:i="",jnd:a=2,blackWhiteClamp:s=void 0}={}){if(t=Be(t),Ri(arguments[1])?n=arguments[1]:n||(n=t.space),n=ye.get(n),Pi(t,n,{epsilon:0}))return t;let l;if(e==="css")l=r6(t,{space:n});else if(e==="raytrace")l=i6(t,{space:n});else{if(e!=="clip"){Object.prototype.hasOwnProperty.call(lh,e)&&({method:e,jnd:a,deltaEMethod:i,blackWhiteClamp:s}=lh[e]);let d=lu;if(i!==""){for(let h in Ni)if("deltae"+i.toLowerCase()===h.toLowerCase()){d=Ni[h];break}}a===0&&(a=1e-16);let u=gn(qe(t,n),{method:"clip",space:n});if(d(t,u)>a){if(s&&Object.keys(s).length===3){let w=ye.resolveCoord(s.channel),E=wr(qe(t,w.space),w.id);if(Ue(E)&&(E=0),E>=s.max)return qe({space:"xyz-d65",coords:er.D65},t.space);if(E<=s.min)return qe({space:"xyz-d65",coords:[0,0,0]},t.space)}let h=ye.resolveCoord(e),p=h.space,m=h.id,v=qe(t,p);v.coords.forEach((w,E)=>{Ue(w)&&(v.coords[E]=0)});let y=(h.range||h.refRange)[0],g=t6(a),M=y,S=wr(v,m);for(;S-M>g;){let w=Di(v);w=gn(w,{space:n,method:"clip"}),d(v,w)-a<g?M=wr(v,m):S=wr(v,m),mn(v,m,(M+S)/2)}l=qe(v,n)}else l=u}else l=qe(t,n);if(e==="clip"||!Pi(l,n,{epsilon:0})){let d=Object.values(n.coords).map(u=>u.range||[]);l.coords=l.coords.map((u,h)=>{let[p,m]=d[h];return p!==void 0&&(u=Math.max(p,u)),m!==void 0&&(u=Math.min(u,m)),u})}}return n!==t.space&&(l=qe(l,t.space)),t.coords=l.coords,t}gn.returns="color";var Fa={WHITE:{space:$r,coords:[1,0,0],alpha:1},BLACK:{space:$r,coords:[0,0,0],alpha:1}};function r6(t,{space:e}={}){if(t=Be(t),e||(e=t.space),e=ye.get(e),e.isUnbounded)return qe(t,e);const a=qe(t,Rn);let s=a.coords[0];if(s>=1){const y=qe(Fa.WHITE,e);return y.alpha=t.alpha,qe(y,e)}if(s<=0){const y=qe(Fa.BLACK,e);return y.alpha=t.alpha,qe(y,e)}if(Pi(a,e,{epsilon:0}))return qe(a,e);function l(y){const g=qe(y,e),M=Object.values(e.coords);return g.coords=g.coords.map((S,w)=>{if("range"in M[w]){const[E,A]=M[w].range;return qr(E,S,A)}return S}),g}let d=0,u=a.coords[1],h=!0,p=Di(a),m=l(p),v=Nl(m,p);if(v<.02)return m;for(;u-d>1e-4;){const y=(d+u)/2;if(p.coords[1]=y,h&&Pi(p,e,{epsilon:0}))d=y;else if(m=l(p),v=Nl(m,p),v<.02){if(.02-v<1e-4)break;h=!1,d=y}else u=y}return m}function n6(t,e,n=[0,0,0],i=[1,1,1]){let a=1/0,s=-1/0,l=[];for(let d=0;d<3;d++){const u=t[d],h=e[d]-u,p=n[d],m=i[d];if(l.push(h),Math.abs(h)>1e-12){const v=1/h,y=(p-u)*v,g=(m-u)*v;s=Math.max(Math.min(y,g),s),a=Math.min(Math.max(y,g),a)}else if(u<p||u>m)return[]}return s>a||a<0?[]:(s<0&&(s=a),isFinite(s)?[t[0]+l[0]*s,t[1]+l[1]*s,t[2]+l[2]*s]:[])}function i6(t,{space:e}={}){if(t=Be(t),e||(e=t.space),e=ye.get(e),e.isUnbounded)return qe(t,e);let n=qe(t,Rn),[i,a,s]=n.coords;if(i>=1){const M=qe(Fa.WHITE,e);return M.alpha=t.alpha,qe(M,e)}else if(i<=0){const M=qe(Fa.BLACK,e);return M.alpha=t.alpha,qe(M,e)}const l=e,d=e.rgbGamut;if(d!==void 0&&(e=d),!di(e,Rt))throw Error("An RGB gamut is required");let[u,h]=Object.values(e.coords)[0].range,p=[h,h,h];const m=e.linearGamut;m!==void 0&&(h=qe({space:e,coords:p,alpha:t.alpha},m).coords[0],p=[h,h,h],e=m,u=Object.values(e.coords)[0].range[0]);let v=[u,u,u],y=qe(n,e);if(!y.coords.every(M=>u<=M&&M<=h)){let M=qe({space:Rn,coords:[i,0,s]},e).coords;const S=u+1e-12,w=h-1e-12;let E=y.coords;for(let A=0;A<4;A++){if(A){const R=qe(y,Rn);R.coords[0]=i,R.coords[2]=s,y=qe(R,e)}const T=n6(M,y.coords,v,p);if(T.length===0){y.coords=[...E];break}A&&y.coords.every(R=>S<R&&R<w)&&(M=[...y.coords]),E=T,y.coords=[...T]}}y=qe(y,l);const g=Object.values(l.coords);return y.coords=y.coords.map((M,S)=>{if("range"in g[S]){const[w,E]=g[S].range;return qr(w,M,E)}return M}),y}var Hi=class extends ye{constructor(t){let e=ye.get(t.base),n=t.chroma??"c",i=Object.keys(e.coords),a=i.indexOf(n);if(a===-1)throw new TypeError(`GamutRelativeColorSpace needs a "${n}" coordinate, got ${e.id}`);let s=Object.fromEntries(Object.entries(e.coords).map(([d,u])=>[d,{...u}]));s[n].range=[0,1],delete s[n].refRange,t.coords??=s,t.formats??={color:{coords:i.map(d=>{if(e.coords[d].type==="angle")return"<number> | <angle>";let[u,h]=e.coords[d].range??e.coords[d].refRange??[];return d===n||u===0&&h===1?"<percentage> | <number>":"<number> | <percentage>"})}},super(t),this.chromaIndex=a,this.method=`${e.id}.${n}`;let l=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]];this.oogChroma=1.01*Math.max(...l.map(d=>e.from(this.gamutSpace,d)[this.chromaIndex]||0))}maxChroma(t){let e=[...t];return e[this.chromaIndex]=this.oogChroma,gn({space:this.base,coords:e},{space:this.gamutSpace,method:this.method,deltaEMethod:"OK",jnd:0}).coords[this.chromaIndex]}toBase(t){return t=[...t],t.some((e,n)=>n!==this.chromaIndex&&Ue(e))?t[this.chromaIndex]!==0&&(t[this.chromaIndex]=null):Ue(t[this.chromaIndex])||(t[this.chromaIndex]*=this.maxChroma(t)),t}fromBase(t){if(t=[...t],t.some((e,n)=>n!==this.chromaIndex&&Ue(e)))t[this.chromaIndex]!==0&&(t[this.chromaIndex]=null);else if(!Ue(t[this.chromaIndex])){let e=this.maxChroma(t);t[this.chromaIndex]=e?t[this.chromaIndex]/e:0}return t}};function ch(t,e={}){if(Array.isArray(t))return t.map(u=>ch(u,e));let{cssProperty:n="background-color",element:i,...a}=e,s=null;try{return Be(t,a)}catch(u){s=u}let{CSS:l,getComputedStyle:d}=globalThis;if(Ri(t)&&i&&l&&d&&l.supports(n,t)){let u=i.style[n];t!==u&&(i.style[n]=t);let h=d(i).getPropertyValue(n);if(t!==u&&(i.style[n]=u),h!==t)try{return Be(h,a)}catch(p){s=p}else s={message:"Color value is a valid CSS color, but it could not be resolved :("}}return e.errorMeta&&(e.errorMeta.error=s),null}function Fi(t,e={}){let{precision:n=vr.precision,format:i,inGamut:a=!0,coords:s,alpha:l,commas:d}=e,u,h=Be(t),p=i,m=h.parseMeta;m&&!i&&(m.format.canSerialize()&&(i=m.format,p=m.formatId),s??=m.types,l??=m.alphaType,d??=m.commas),p&&(i=h.space.getFormat(i)??ye.findFormat(p)),i||(i=h.space.getFormat("default")??ye.DEFAULT_FORMAT,p=i.name),i&&i.space&&i.space!==h.space&&(h=qe(h,i.space));let v=h.coords.slice();if(a||=i.toGamut,a&&!Pi(h)&&(v=gn(Di(h),a===!0?void 0:a).coords),i.type==="custom")if(i.serialize)u=i.serialize(v,h.alpha,e);else throw new TypeError(`format ${p} can only be used to parse colors, not for serialization`);else{let y=i.name||"color",g=i.serializeCoords(v,n,s);if(y==="color"){let A=i.id||i.ids?.[0]||h.space.cssId||h.space.id;g.unshift(A)}let M=h.alpha;l!==void 0&&typeof l!="object"&&(l=typeof l=="string"?{type:l}:{include:l});let S=l?.type??"<number>",w=l?.include===!0||i.alpha===!0||l?.include!==!1&&i.alpha!==!1&&M<1,E="";if(d??=i.commas,w){if(n!==null){let A;S==="<percentage>"&&(A="%",M*=100),M=Cl(M,{precision:n,unit:A})}E=`${d?",":" /"} ${M}`}u=`${y}(${g.join(d?", ":" ")}${E})`}return u}var dh={toXYZ:[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],fromXYZ:[[1.716651187971268,-.355670783776392,-.25336628137366],[-.666684351832489,1.616481236634939,.0157685458139111],[.017639857445311,-.042770613257809,.942103121235474]]},$o=new Rt({id:"rec2020-linear",cssId:"--rec2020-linear",name:"Linear REC.2020",white:"D65",M:dh}),Gi=new Rt({id:"rec2020",name:"REC.2020",base:$o,linearGamut:$o,toBase(t){return t.map(function(e){let n=e<0?-1:1,i=e*n;return n*Math.pow(i,2.4)})},fromBase(t){return t.map(function(e){let n=e<0?-1:1,i=e*n;return n*Math.pow(i,1/2.4)})}}),o6={toXYZ:[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],fromXYZ:[[2.493496911941425,-.9313836179191239,-.40271078445071684],[-.8294889695615747,1.7626640603183463,.023624685841943577],[.03584583024378447,-.07617238926804182,.9568845240076872]]},ec=new Rt({id:"p3-linear",cssId:"display-p3-linear",name:"Linear P3",white:"D65",M:o6}),tc={toXYZ:[[.41239079926595934,.357584339383878,.1804807884018343],[.21263900587151027,.715168678767756,.07219231536073371],[.01933081871559182,.11919477979462598,.9505321522496607]],fromXYZ:[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]]},rc=new Rt({id:"srgb-linear",name:"Linear sRGB",white:"D65",M:tc}),uh={aliceblue:[240/255,248/255,1],antiquewhite:[250/255,235/255,215/255],aqua:[0,1,1],aquamarine:[127/255,1,212/255],azure:[240/255,1,1],beige:[245/255,245/255,220/255],bisque:[1,228/255,196/255],black:[0,0,0],blanchedalmond:[1,235/255,205/255],blue:[0,0,1],blueviolet:[138/255,43/255,226/255],brown:[165/255,42/255,42/255],burlywood:[222/255,184/255,135/255],cadetblue:[95/255,158/255,160/255],chartreuse:[127/255,1,0],chocolate:[210/255,105/255,30/255],coral:[1,127/255,80/255],cornflowerblue:[100/255,149/255,237/255],cornsilk:[1,248/255,220/255],crimson:[220/255,20/255,60/255],cyan:[0,1,1],darkblue:[0,0,139/255],darkcyan:[0,139/255,139/255],darkgoldenrod:[184/255,134/255,11/255],darkgray:[169/255,169/255,169/255],darkgreen:[0,100/255,0],darkgrey:[169/255,169/255,169/255],darkkhaki:[189/255,183/255,107/255],darkmagenta:[139/255,0,139/255],darkolivegreen:[85/255,107/255,47/255],darkorange:[1,140/255,0],darkorchid:[.6,50/255,.8],darkred:[139/255,0,0],darksalmon:[233/255,150/255,122/255],darkseagreen:[143/255,188/255,143/255],darkslateblue:[72/255,61/255,139/255],darkslategray:[47/255,79/255,79/255],darkslategrey:[47/255,79/255,79/255],darkturquoise:[0,206/255,209/255],darkviolet:[148/255,0,211/255],deeppink:[1,20/255,147/255],deepskyblue:[0,191/255,1],dimgray:[105/255,105/255,105/255],dimgrey:[105/255,105/255,105/255],dodgerblue:[30/255,144/255,1],firebrick:[178/255,34/255,34/255],floralwhite:[1,250/255,240/255],forestgreen:[34/255,139/255,34/255],fuchsia:[1,0,1],gainsboro:[220/255,220/255,220/255],ghostwhite:[248/255,248/255,1],gold:[1,215/255,0],goldenrod:[218/255,165/255,32/255],gray:[128/255,128/255,128/255],green:[0,128/255,0],greenyellow:[173/255,1,47/255],grey:[128/255,128/255,128/255],honeydew:[240/255,1,240/255],hotpink:[1,105/255,180/255],indianred:[205/255,92/255,92/255],indigo:[75/255,0,130/255],ivory:[1,1,240/255],khaki:[240/255,230/255,140/255],lavender:[230/255,230/255,250/255],lavenderblush:[1,240/255,245/255],lawngreen:[124/255,252/255,0],lemonchiffon:[1,250/255,205/255],lightblue:[173/255,216/255,230/255],lightcoral:[240/255,128/255,128/255],lightcyan:[224/255,1,1],lightgoldenrodyellow:[250/255,250/255,210/255],lightgray:[211/255,211/255,211/255],lightgreen:[144/255,238/255,144/255],lightgrey:[211/255,211/255,211/255],lightpink:[1,182/255,193/255],lightsalmon:[1,160/255,122/255],lightseagreen:[32/255,178/255,170/255],lightskyblue:[135/255,206/255,250/255],lightslategray:[119/255,136/255,.6],lightslategrey:[119/255,136/255,.6],lightsteelblue:[176/255,196/255,222/255],lightyellow:[1,1,224/255],lime:[0,1,0],limegreen:[50/255,205/255,50/255],linen:[250/255,240/255,230/255],magenta:[1,0,1],maroon:[128/255,0,0],mediumaquamarine:[.4,205/255,170/255],mediumblue:[0,0,205/255],mediumorchid:[186/255,85/255,211/255],mediumpurple:[147/255,112/255,219/255],mediumseagreen:[60/255,179/255,113/255],mediumslateblue:[123/255,104/255,238/255],mediumspringgreen:[0,250/255,154/255],mediumturquoise:[72/255,209/255,.8],mediumvioletred:[199/255,21/255,133/255],midnightblue:[25/255,25/255,112/255],mintcream:[245/255,1,250/255],mistyrose:[1,228/255,225/255],moccasin:[1,228/255,181/255],navajowhite:[1,222/255,173/255],navy:[0,0,128/255],oldlace:[253/255,245/255,230/255],olive:[128/255,128/255,0],olivedrab:[107/255,142/255,35/255],orange:[1,165/255,0],orangered:[1,69/255,0],orchid:[218/255,112/255,214/255],palegoldenrod:[238/255,232/255,170/255],palegreen:[152/255,251/255,152/255],paleturquoise:[175/255,238/255,238/255],palevioletred:[219/255,112/255,147/255],papayawhip:[1,239/255,213/255],peachpuff:[1,218/255,185/255],peru:[205/255,133/255,63/255],pink:[1,192/255,203/255],plum:[221/255,160/255,221/255],powderblue:[176/255,224/255,230/255],purple:[128/255,0,128/255],rebeccapurple:[.4,.2,.6],red:[1,0,0],rosybrown:[188/255,143/255,143/255],royalblue:[65/255,105/255,225/255],saddlebrown:[139/255,69/255,19/255],salmon:[250/255,128/255,114/255],sandybrown:[244/255,164/255,96/255],seagreen:[46/255,139/255,87/255],seashell:[1,245/255,238/255],sienna:[160/255,82/255,45/255],silver:[192/255,192/255,192/255],skyblue:[135/255,206/255,235/255],slateblue:[106/255,90/255,205/255],slategray:[112/255,128/255,144/255],slategrey:[112/255,128/255,144/255],snow:[1,250/255,250/255],springgreen:[0,1,127/255],steelblue:[70/255,130/255,180/255],tan:[210/255,180/255,140/255],teal:[0,128/255,128/255],thistle:[216/255,191/255,216/255],tomato:[1,99/255,71/255],turquoise:[64/255,224/255,208/255],violet:[238/255,130/255,238/255],wheat:[245/255,222/255,179/255],white:[1,1,1],whitesmoke:[245/255,245/255,245/255],yellow:[1,1,0],yellowgreen:[154/255,205/255,50/255]},hh=Array(3).fill("<percentage> | <number>[0, 255]"),fh=Array(3).fill("<number>[0, 255]"),_r=new Rt({id:"srgb",name:"sRGB",base:rc,linearGamut:rc,fromBase:t=>t.map(e=>{let n=e<0?-1:1,i=e*n;return i>.0031308?n*(1.055*i**(1/2.4)-.055):12.92*e}),toBase:t=>t.map(e=>{let n=e<0?-1:1,i=e*n;return i<=.04045?e/12.92:n*((i+.055)/1.055)**2.4}),formats:{rgb:{coords:hh},rgb_number:{name:"rgb",commas:!0,coords:fh,alpha:!1},color:{},rgba:{coords:hh,commas:!0,alpha:!0},rgba_number:{name:"rgba",commas:!0,coords:fh},hex:{type:"custom",toGamut:!0,test:t=>/^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(t),parse(t){t.length<=5&&(t=t.replace(/[a-f0-9]/gi,"$&$&"));let e=[];return t.replace(/[a-f0-9]{2}/gi,n=>{e.push(parseInt(n,16)/255)}),{spaceId:"srgb",coords:e.slice(0,3),alpha:e.slice(3)[0]}},serialize:(t,e,{collapse:n=!0,alpha:i}={})=>{(i!==!1&&e<1||i===!0)&&t.push(e),t=t.map(s=>Math.round(s*255));let a=n&&t.every(s=>s%17===0);return"#"+t.map(s=>a?(s/17).toString(16):s.toString(16).padStart(2,"0")).join("")}},keyword:{type:"custom",test:t=>/^[a-z]+$/i.test(t),parse(t){t=t.toLowerCase();let e={spaceId:"srgb",coords:null,alpha:1};if(t==="transparent"?(e.coords=uh.black,e.alpha=0):e.coords=uh[t],e.coords)return e}}}}),Wi=new Rt({id:"p3",cssId:"display-p3",name:"P3",base:ec,linearGamut:ec,fromBase:_r.fromBase,toBase:_r.toBase});vr.display_space=_r;var a6;if(typeof CSS<"u"&&CSS.supports)for(let t of[br,Gi,Wi]){let e={space:t,coords:t.getMinCoords(),alpha:1},n=Fi(e);if(CSS.supports("color",n)){vr.display_space=t;break}}function s6(t,{space:e,supports:n=globalThis.CSS?.supports,...i}={}){t=Be(t);let a=Fi(t,i);if(!n||n("color",a)||!vr.display_space)a=new String(a),a.color=t;else{let s=t;if((t.coords.some(Ue)||Ue(t.alpha))&&!(a6??=n("color","hsl(none 50% 50%)"))&&(s=Di(t),s.coords=s.coords.map(Lt),s.alpha=Lt(s.alpha),a=Fi(s,i),n("color",a)))return a=new String(a),a.color=s,a;if(e===void 0){e=s.space;let l=e.displaySpaces??e.bases;!e.displaySpaces&&!e.id.startsWith("xyz-")&&(l=l.filter(d=>!d.id.startsWith("xyz-")));for(let d of l){let u=qe(s,d),h=Fi(u,i);if(n("color",h))return a=new String(h),a.color=u,a}e=vr.display_space}s=qe(s,e),a=new String(Fi(s,i)),a.color=s}return a}function l6(t,e,{space:n,hue:i="shorter"}={}){t=Be(t),n||=t.space,n=ye.get(n);let a=Object.values(n.coords);[t,e]=[t,e].map(h=>qe(h,n));let[s,l]=[t,e].map(h=>h.coords),d=s.map((h,p)=>{let m=a[p],v=l[p];return m.type==="angle"&&([h,v]=iu(i,[h,v])),ph(h,v)}),u=ph(t.alpha,e.alpha);return{space:n,coords:d,alpha:u}}function ph(t,e){return Ue(t)||Ue(e)?t===e?null:0:t-e}function c6(t,e){return t=Be(t),e=Be(e),t.space===e.space&&t.alpha===e.alpha&&t.coords.every((n,i)=>n===e.coords[i])}var d6=hn({getLuminance:()=>$n,register:()=>u6,setLuminance:()=>mh});function $n(t){return wr(t,[Dt,"y"])}function mh(t,e){mn(t,[Dt,"y"],e)}function u6(t){Object.defineProperty(t.prototype,"luminance",{get(){return $n(this)},set(e){mh(this,e)}})}function h6(t,e){t=Be(t),e=Be(e);let n=Math.max($n(t),0),i=Math.max($n(e),0);return i>n&&([n,i]=[i,n]),(n+.05)/(i+.05)}var f6=.56,p6=.57,m6=.62,g6=.65,gh=.022,v6=1.414,b6=.1,w6=5e-4,_6=1.14,vh=.027,y6=1.14;function bh(t){return t>=gh?t:t+(gh-t)**v6}function Ui(t){return(t<0?-1:1)*Math.pow(Math.abs(t),2.4)}function k6(t,e){e=Be(e),t=Be(t);let n,i,a,s,l,d;e=qe(e,"srgb"),[s,l,d]=e.coords.map(y=>Ue(y)?0:y);let u=Ui(s)*.2126729+Ui(l)*.7151522+Ui(d)*.072175;t=qe(t,"srgb"),[s,l,d]=t.coords.map(y=>Ue(y)?0:y);let h=Ui(s)*.2126729+Ui(l)*.7151522+Ui(d)*.072175,p=bh(u),m=bh(h),v=m>p;return Math.abs(m-p)<w6?i=0:v?(n=m**f6-p**p6,i=n*_6):(n=m**g6-p**m6,i=n*y6),Math.abs(i)<b6?a=0:i>0?a=i-vh:a=i+vh,a*100}function E6(t,e){t=Be(t),e=Be(e);let n=Math.max($n(t),0),i=Math.max($n(e),0);i>n&&([n,i]=[i,n]);let a=n+i;return a===0?0:(n-i)/a}var S6=5e4;function M6(t,e){t=Be(t),e=Be(e);let n=Math.max($n(t),0),i=Math.max($n(e),0);return i>n&&([n,i]=[i,n]),i===0?S6:(n-i)/i}function x6(t,e){t=Be(t),e=Be(e);let n=wr(t,[br,"l"]),i=wr(e,[br,"l"]);return Math.abs(n-i)}var A6=216/24389,wh=24/116,Ga=24389/27,nc=er.D65,ic=new ye({id:"lab-d65",name:"Lab D65",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:nc,base:Dt,fromBase(t){let e=t.map((n,i)=>n/nc[i]).map(n=>n>A6?Math.cbrt(n):(Ga*n+16)/116);return[116*e[1]-16,500*(e[0]-e[1]),200*(e[1]-e[2])]},toBase(t){let e=[];return e[1]=(t[0]+16)/116,e[0]=t[1]/500+e[1],e[2]=e[1]-t[2]/200,[e[0]>wh?Math.pow(e[0],3):(116*e[0]-16)/Ga,t[0]>8?Math.pow((t[0]+16)/116,3):t[0]/Ga,e[2]>wh?Math.pow(e[2],3):(116*e[2]-16)/Ga].map((n,i)=>n*nc[i])},formats:{"lab-d65":{coords:["<number> | <percentage>","<number> | <percentage>","<number> | <percentage>"]}}}),oc=Math.pow(5,.5)*.5+.5;function I6(t,e){t=Be(t),e=Be(e);let n=wr(t,[ic,"l"]),i=wr(e,[ic,"l"]),a=Math.abs(Math.pow(n,oc)-Math.pow(i,oc)),s=Math.pow(a,1/oc)*Math.SQRT2-40;return s<7.5?0:s}var Wa=hn({contrastAPCA:()=>k6,contrastDeltaPhi:()=>I6,contrastLstar:()=>x6,contrastMichelson:()=>E6,contrastWCAG21:()=>h6,contrastWeber:()=>M6});function C6(t,e,n){Ri(n)&&(n={algorithm:n});let{algorithm:i,...a}=n||{};if(!i){let s=Object.keys(Wa).map(l=>l.replace(/^contrast/,"")).join(", ");throw new TypeError(`contrast() function needs a contrast algorithm. Please specify one of: ${s}`)}t=Be(t),e=Be(e);for(let s in Wa)if("contrast"+i.toLowerCase()===s.toLowerCase())return Wa[s](t,e,a);throw new TypeError(`Unknown contrast algorithm: ${i}`)}var O6=hn({register:()=>T6,uv:()=>Ua,xy:()=>_h});function Ua(t){let[e,n,i]=Co(t,Dt),a=e+15*n+3*i;return[4*e/a,9*n/a]}function _h(t){let[e,n,i]=Co(t,Dt),a=e+n+i;return[e/a,n/a]}function T6(t){Object.defineProperty(t.prototype,"uv",{get(){return Ua(this)}}),Object.defineProperty(t.prototype,"xy",{get(){return _h(this)}})}function Po(t,e,n={}){Ri(n)&&(n={method:n});let{method:i=vr.deltaE,...a}=n;for(let s in Ni)if("deltae"+i.toLowerCase()===s.toLowerCase())return Ni[s](t,e,a);throw new TypeError(`Unknown deltaE method: ${i}`)}var L6=hn({darken:()=>kh,lighten:()=>yh});function yh(t,e=.25){let n=[ye.get("oklch","lch"),"l"];return mn(t,n,i=>i*(1+e))}function kh(t,e=.25){let n=[ye.get("oklch","lch"),"l"];return mn(t,n,i=>i*(1-e))}yh.returns="color",kh.returns="color";var R6=hn({isRange:()=>sc,mix:()=>Eh,range:()=>Do,register:()=>$6,steps:()=>Sh});function Eh(t,e,n,i={}){return[t,e]=[Be(t),Be(e)],Tn(n)==="object"&&([n,i]=[.5,n]),Do(t,e,i)(n??.5)}function Sh(t,e,n={}){let i;sc(t)&&([i,n]=[t,e],[t,e]=i.rangeArgs.colors);let{maxDeltaE:a,deltaEMethod:s,steps:l=2,maxSteps:d=1e3,...u}=n;i||([t,e]=[Be(t),Be(e)],i=Do(t,e,u));let h=Po(t,e,s),p=a>0?Math.max(l,Math.ceil(h/a)+1):l,m=[];if(d!==void 0&&(p=Math.min(p,d)),p===1)m=[{p:.5,color:i(.5)}];else{let v=1/(p-1);m=Array.from({length:p},(y,g)=>{let M=g*v;return{p:M,color:i(M)}})}if(a>0){let v=m.reduce((y,g,M)=>{if(M===0)return 0;let S=Po(g.color,m[M-1].color,s);return Math.max(y,S)},0);for(;v>a;){v=0;for(let y=1;y<m.length&&m.length<d;y++){let g=m[y-1],M=m[y],S=(M.p+g.p)/2,w=i(S);v=Math.max(v,Po(w,g.color,s),Po(w,M.color,s)),m.splice(y,0,{p:S,color:i(S)}),y++}}}return m=m.map(v=>v.color),m}function Do(t,e,n={}){if(sc(t)){let[p,m]=[t,e];return Do(...p.rangeArgs.colors,{...p.rangeArgs.options,...m})}let{space:i,outputSpace:a,progression:s,premultiplied:l}=n;t=Be(t),e=Be(e),t=Di(t),e=Di(e);let d={colors:[t,e],options:n};i?i=ye.get(i):i=ye.registry[vr.interpolationSpace]||t.space,a=a?ye.get(a):i,t=qe(t,i),e=qe(e,i),t=gn(t),e=gn(e);let u=i.hueId,h=i.hueIndex;if(u){let p=n.hue=n.hue||"shorter",m=[i,u],[v,y]=[wr(t,m),wr(e,m)];Ue(v)&&!Ue(y)?v=y:Ue(y)&&!Ue(v)&&(y=v),[v,y]=iu(p,[v,y]),mn(t,m,v),mn(e,m,y)}return Ue(t.alpha)&&!Ue(e.alpha)?t.alpha=e.alpha:Ue(e.alpha)&&!Ue(t.alpha)&&(e.alpha=t.alpha),l&&(t.coords=ac(t.coords,t.alpha,h),e.coords=ac(e.coords,e.alpha,h)),Object.assign(p=>{p=s?s(p):p;let m=t.coords.map((g,M)=>{let S=e.coords[M];return Ao(g,S,p)}),v=Ao(t.alpha,e.alpha,p),y={space:i,coords:m,alpha:v};return l&&(y.coords=ac(y.coords,v,h,!0)),a!==i&&(y=qe(y,a)),y},{rangeArgs:d})}function ac(t,e,n,i=!1){return Ue(e)||i&&e===0?t:t.map((a,s)=>s===n||Ue(a)?a:i?a/e:a*e)}function sc(t){return Tn(t)==="function"&&!!t.rangeArgs}vr.interpolationSpace="lab";function $6(t){t.defineFunction("mix",Eh,{returns:"color"}),t.defineFunction("range",Do,{returns:"function<color>"}),t.defineFunction("steps",Sh,{returns:"array<color>"})}var Kr=new ye({id:"hsl",name:"HSL",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:_r,rgbGamut:_r,fromBase:t=>{let e=Math.max(...t),n=Math.min(...t),[i,a,s]=t,[l,d,u]=[null,0,(n+e)/2],h=e-n;if(h!==0){switch(d=u===0||u===1?0:(e-u)/Math.min(u,1-u),e){case i:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-i)/h+2;break;case s:l=(i-a)/h+4}l=l*60}return d<0&&(l+=180,d=Math.abs(d)),l>=360&&(l-=360),[l,d*100,u*100]},toBase:t=>{let[e,n,i]=t;e=e%360,e<0&&(e+=360),n/=100,i/=100;function a(s){let l=(s+e/30)%12,d=n*Math.min(i,1-i);return i-d*Math.max(-1,Math.min(l-3,9-l,1))}return[a(0),a(8),a(4)]},formats:{hsl:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]},hsla:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"],commas:!0,alpha:!0}}}),P6=new ye({id:"hsl-p3",cssId:"--hsl-p3",name:"HSL P3",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:Wi,rgbGamut:Wi,fromBase:Kr.fromBase,toBase:Kr.toBase}),D6=new ye({id:"hsl-rec2020",cssId:"--hsl-rec2020",name:"HSL Rec.2020",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:Gi,rgbGamut:Gi,fromBase:Kr.fromBase,toBase:Kr.toBase}),Mh=new ye({id:"hsv",name:"HSV",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},v:{range:[0,100],name:"Value"}},base:_r,rgbGamut:_r,fromBase(t){let e=Math.max(...t),n=Math.min(...t),[i,a,s]=t,[l,d,u]=[null,0,e],h=e-n;if(h!==0){switch(e){case i:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-i)/h+2;break;case s:l=(i-a)/h+4}l=l*60}return u&&(d=h/u),l>=360&&(l-=360),[l,d*100,u*100]},toBase(t){let[e,n,i]=t;e=e%360,e<0&&(e+=360),n/=100,i/=100;function a(s){let l=(s+e/60)%6;return i-i*n*Math.max(0,Math.min(l,4-l,1))}return[a(5),a(3),a(1)]},formats:{color:{id:"--hsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),B6=new ye({id:"hwb",name:"HWB",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},w:{range:[0,100],name:"Whiteness"},b:{range:[0,100],name:"Blackness"}},base:Mh,rgbGamut:_r,fromBase(t){let[e,n,i]=t;return[e,i*(100-n)/100,100-i]},toBase(t){let[e,n,i]=t;n/=100,i/=100;let a=n+i;if(a>=1)return[e,0,n/a*100];let s=1-i;return[e,(s===0?0:1-n/s)*100,s*100]},formats:{hwb:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),z6={toXYZ:[[.5766690429101305,.1855582379065463,.1882286462349947],[.29734497525053605,.6273635662554661,.07529145849399788],[.02703136138641234,.07068885253582723,.9913375368376388]],fromXYZ:[[2.0415879038107465,-.5650069742788596,-.34473135077832956],[-.9692436362808795,1.8759675015077202,.04155505740717557],[.013444280632031142,-.11836239223101838,1.0151749943912054]]},lc=new Rt({id:"a98rgb-linear",cssId:"--a98-rgb-linear",name:"Linear Adobe® 98 RGB compatible",white:"D65",M:z6}),N6=new Rt({id:"a98rgb",cssId:"a98-rgb",name:"Adobe® 98 RGB compatible",base:lc,linearGamut:lc,toBase:t=>t.map(e=>Math.pow(Math.abs(e),563/256)*Math.sign(e)),fromBase:t=>t.map(e=>Math.pow(Math.abs(e),256/563)*Math.sign(e))}),H6={toXYZ:[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],fromXYZ:[[1.3457868816471583,-.25557208737979464,-.05110186497554526],[-.5446307051249019,1.5082477428451468,.02052744743642139],[0,0,1.2119675456389452]]},cc=new Rt({id:"prophoto-linear",cssId:"--prophoto-rgb-linear",name:"Linear ProPhoto",white:"D50",base:Bl,M:H6}),F6=1/512,G6=.03125,W6=new Rt({id:"prophoto",cssId:"prophoto-rgb",name:"ProPhoto",base:cc,linearGamut:cc,toBase(t){return t.map(e=>{let n=e<0?-1:1,i=e*n;return i<G6?e/16:n*i**1.8})},fromBase(t){return t.map(e=>{let n=e<0?-1:1,i=e*n;return i>=F6?n*i**(1/1.8):16*e})}}),dc=1.09929682680944,xh=.018053968510807,U6=new Rt({id:"--rec2020-oetf",name:"REC.2020_Scene_Referred",base:$o,linearGamut:$o,referred:"scene",toBase(t){return t.map(function(e){let n=e<0?-1:1,i=e*n;return i<xh*4.5?e/4.5:n*Math.pow((i+dc-1)/dc,1/.45)})},fromBase(t){return t.map(function(e){let n=e<0?-1:1,i=e*n;return i>=xh?n*(dc*Math.pow(i,.45)-.09929682680944008):4.5*e})}}),V6=new Hi({id:"oklch-p3",cssId:"--oklch-p3",name:"OKLCh P3",base:Rn,gamutSpace:Wi}),Z6=new Hi({id:"oklch-srgb",cssId:"--oklch-srgb",name:"OKLCh sRGB",base:Rn,gamutSpace:_r}),j6=new Hi({id:"oklch-rec2020",cssId:"--oklch-rec2020",name:"OKLCh Rec.2020",base:Rn,gamutSpace:Gi}),q6=new Hi({id:"lch-p3",cssId:"--lch-p3",name:"LCH P3",base:Nt,gamutSpace:Wi}),K6=new Hi({id:"lch-srgb",cssId:"--lch-srgb",name:"LCH sRGB",base:Nt,gamutSpace:_r}),Y6=new Hi({id:"lch-rec2020",cssId:"--lch-rec2020",name:"LCH Rec.2020",base:Nt,gamutSpace:Gi}),Vi=2*Math.PI,an={...$r.M,toLMS:[[.4122214694707629,.5363325372617349,.0514459932675022],[.2119034958178251,.6806995506452344,.1073969535369405],[.0883024591900564,.2817188391361215,.6299787016738222]],toSRGBLinear:[[4.076741636075958,-3.307711539258063,.2309699031821043],[-1.2684379732850315,2.609757349287688,-.341319376002657],[-.0041960761386756,-.7034186179359362,1.7076146940746117]]},Va=[[[-1.8817031,-.80936501],[1.19086277,1.76576728,.59662641,.75515197,.56771245]],[[1.8144408,-1.19445267],[.73956515,-.45954404,.08285427,.12541073,-.14503204]],[[.13110758,1.81333971],[1.35733652,-.00915799,-1.1513021,-.50559606,.00692167]]],uc=Number.MAX_VALUE,Za=.206,Ah=.03,Bo=1.206/1.03;function Vt(t,e){let n=t.length;if(n!==e.length)throw new Error(`Vectors of size ${n} and ${e.length} are not aligned`);let i=0;return t.forEach((a,s)=>{i+=a*e[s]}),i}function zo(t){return .5*(Bo*t-Za+Math.sqrt((Bo*t-Za)*(Bo*t-Za)+4*Ah*Bo*t))}function Zi(t){return(t**2+Za*t)/(Bo*(t+Ah))}function hc(t){let[e,n]=t;return[n/e,n/(1-e)]}function X6(t,e){return[.11516993+1/(7.4477897+4.1590124*e+t*(-2.19557347+1.75198401*e+t*(-2.13704948-10.02301043*e+t*(-4.24894561+5.38770819*e+4.69891013*t)))),.11239642+1/(1.6132032-.68124379*e+t*(.40370612+.90148123*e+t*(-.27087943+.6122399*e+t*(.00299215-.45399568*e-.14661872*t))))]}function fc(t,e){let n=et(t,an.LabtoLMS);return n[0]=n[0]**3,n[1]=n[1]**3,n[2]=n[2]**3,et(n,e,n)}function ja(t,e,n,i){let a=Q6(t,e,n,i),s=fc([1,a*t,a*e],n),l=pt(1/Math.max(...s),1/3);return[l,l*a]}function J6(t,e,n,i,a,s,l,d){let u;if(d===void 0&&(d=ja(t,e,s,l)),(n-a)*d[1]-(d[0]-a)*i<=0)u=d[1]*a/(i*d[0]+d[1]*(a-n));else{u=d[1]*(a-1)/(i*(d[0]-1)+d[1]*(a-n));let h=n-a,p=i,m=Vt(an.LabtoLMS[0].slice(1),[t,e]),v=Vt(an.LabtoLMS[1].slice(1),[t,e]),y=Vt(an.LabtoLMS[2].slice(1),[t,e]),g=h+p*m,M=h+p*v,S=h+p*y,w=a*(1-u)+u*n,E=u*i,A=w+E*m,T=w+E*v,R=w+E*y,D=A**3,X=T**3,V=R**3,se=3*g*A**2,F=3*M*T**2,we=3*S*R**2,Ee=6*g**2*A,$=6*M**2*T,Q=6*S**2*R,k=Vt(s[0],[D,X,V])-1,re=Vt(s[0],[se,F,we]),Pe=Vt(s[0],[Ee,$,Q]),ce=re/(re*re-.5*k*Pe),De=-k*ce,de=Vt(s[1],[D,X,V])-1,Me=Vt(s[1],[se,F,we]),j=Vt(s[1],[Ee,$,Q]),U=Me/(Me*Me-.5*de*j),be=-de*U,ve=Vt(s[2],[D,X,V])-1,me=Vt(s[2],[se,F,we]),bt=Vt(s[2],[Ee,$,Q]),mt=me/(me*me-.5*ve*bt),Ve=-ve*mt;De=ce>=0?De:uc,be=U>=0?be:uc,Ve=mt>=0?Ve:uc,u+=Math.min(De,Math.min(be,Ve))}return u}function Ih(t,e,n){let[i,a,s]=t,l=ja(a,s,e,n),d=J6(a,s,i,1,i,e,n,l),u=hc(l),h=d/Math.min(i*u[0],(1-i)*u[1]),p=X6(a,s),m=i*p[0],v=(1-i)*p[1],y=.9*h*Math.sqrt(Math.sqrt(1/(1/m**4+1/v**4)));return m=i*.4,v=(1-i)*.8,[Math.sqrt(1/(1/m**2+1/v**2)),y,d]}function Q6(t,e,n,i){let a,s,l,d,u,h,p,m;Vt(i[0][0],[t,e])>1?([a,s,l,d,u]=i[0][1],[h,p,m]=n[0]):Vt(i[1][0],[t,e])>1?([a,s,l,d,u]=i[1][1],[h,p,m]=n[1]):([a,s,l,d,u]=i[2][1],[h,p,m]=n[2]);let v=a+s*t+l*e+d*t**2+u*t*e,y=Vt(an.LabtoLMS[0].slice(1),[t,e]),g=Vt(an.LabtoLMS[1].slice(1),[t,e]),M=Vt(an.LabtoLMS[2].slice(1),[t,e]),S=1+v*y,w=1+v*g,E=1+v*M,A=S**3,T=w**3,R=E**3,D=3*y*S**2,X=3*g*w**2,V=3*M*E**2,se=6*y**2*S,F=6*g**2*w,we=6*M**2*E,Ee=h*A+p*T+m*R,$=h*D+p*X+m*V,Q=h*se+p*F+m*we;return v=v-Ee*$/($**2-.5*Ee*Q),v}function e9(t,e,n){let[i,a,s]=t,l=Zi(s),d=null,u=null;if(i=Rr(i)/360,l!==0&&l!==1&&a!==0){let h=Math.cos(Vi*i),p=Math.sin(Vi*i),[m,v,y]=Ih([l,h,p],e,n),g=.8,M=1.25,S,w,E,A;a<g?(S=M*a,w=0,E=g*m,A=1-E/v):(S=5*(a-.8),w=v,E=.2*v**2*1.25**2/m,A=1-E/(y-v));let T=w+S*E/(1-A*S);d=T*h,u=T*p}return[l,d,u]}function t9(t,e,n){let i=1e-7,a=1e-4,s=t[0],l=0,d=zo(s),u=Math.sqrt(t[1]**2+t[2]**2),h=.5+Math.atan2(-t[2],-t[1])/Vi;if(d!==0&&d!==1&&u!==0){let[m,v,y]=Ih([s,t[1]/u,t[2]/u],e,n),g=.8,M=1.25,S,w,E,A;u<v?(w=g*m,E=1-w/v,A=u/(w+E*u),l=A*g):(S=v,w=.2*v**2*M**2/m,E=1-w/(y-v),A=(u-S)/(w+E*(u-S)),l=g+.2*A)}const p=Math.abs(l)<a;return p||d===0||Math.abs(1-d)<i?(h=null,p||(l=0)):h=Rr(h*360),[h,l,d]}var qa=new ye({id:"okhsl",name:"Okhsl",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},l:{range:[0,1],name:"Lightness"}},base:$r,gamutSpace:"self",M:an,fromBase(t){return t9(t,an.toSRGBLinear,Va)},toBase(t){return e9(t,an.toSRGBLinear,Va)},formats:{color:{id:"--okhsl",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});qa.rgbGamut=new Rt({id:"okhsl-prism",cssId:"--okhsl-prism",name:"Okhsl Prism",base:qa,fromBase(t){return Kr.toBase([t[0],t[1]*100,t[2]*100])},toBase(t){const e=Kr.fromBase(t);return e[1]/=100,e[2]/=100,e}});var Ch=new ye({id:"oklrab",name:"Oklrab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:$r,fromBase(t){return[zo(t[0]),t[1],t[2]]},toBase(t){return[Zi(t[0]),t[1],t[2]]},formats:{color:{coords:["<percentage> | <number>","<number> | <percentage>[-1,1]","<number> | <percentage>[-1,1]"]}}}),r9=new ye({id:"oklrch",name:"Oklrch",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:Ch,fromBase:Nt.fromBase,toBase:Nt.toBase,formats:{color:{coords:["<percentage> | <number>","<number> | <percentage>[0,1]","<number> | <angle>"]}}}),pc={toSRGBLinear:qa.M.toSRGBLinear};function n9(t,e,n){let[i,a,s]=t;i=Rr(i)/360;let l=Zi(s),d=null,u=null;if(l!==0&&a!==0){let h=Math.cos(Vi*i),p=Math.sin(Vi*i),m=ja(h,p,e,n),[v,y]=hc(m),g=.5,M=1-g/v,S=1-a*g/(g+y-y*M*a),w=a*y*g/(g+y-y*M*a);l=s*S;let E=s*w,A=Zi(S),T=w*A/S,R=Zi(l);E=E*R/l,l=R;let[D,X,V]=fc([A,h*T,p*T],e),se=pt(1/Math.max(Math.max(D,X),Math.max(V,0)),1/3);l=l*se,E=E*se,d=E*h,u=E*p}return[l,d,u]}function i9(t,e,n){let i=1e-4,a=t[0],s=0,l=zo(a),d=Math.sqrt(t[1]**2+t[2]**2),u=.5+Math.atan2(-t[2],-t[1])/Vi;if(a!==0&&a!==1&&d!==0){let h=t[1]/d,p=t[2]/d,m=ja(h,p,e,n),[v,y]=hc(m),g=.5,M=1-g/v,S=y/(d+a*y),w=S*a,E=S*d,A=Zi(w),T=E*A/w,[R,D,X]=fc([A,h*T,p*T],e),V=pt(1/Math.max(Math.max(R,D),Math.max(X,0)),1/3);a=a/V,d=d/V,d=d*zo(a)/a,a=zo(a),l=a/w,s=(g+y)*E/(y*g+y*M*E)}return Math.abs(s)<i||l===0?u=null:u=Rr(u*360),[u,s,l]}var mc=new ye({id:"okhsv",name:"Okhsv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},v:{range:[0,1],name:"Value"}},base:$r,gamutSpace:"self",M:pc,fromBase(t){return i9(t,pc.toSRGBLinear,Va)},toBase(t){return n9(t,pc.toSRGBLinear,Va)},formats:{color:{id:"--okhsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});mc.rgbGamut=new Rt({id:"okhsv-prism",cssId:"--okhsv-prism",name:"Okhsv Prism",base:mc,fromBase(t){return Kr.toBase([t[0],t[1]*100,t[2]*100])},toBase(t){const e=Kr.fromBase(t);return e[1]/=100,e[2]/=100,e}});var Oh=er.D65,o9=216/24389,Th=24389/27,[Lh,Rh]=Ua({space:Dt,coords:Oh}),$h=new ye({id:"luv",name:"Luv",coords:{l:{refRange:[0,100],name:"Lightness"},u:{refRange:[-215,215]},v:{refRange:[-215,215]}},white:Oh,base:Dt,fromBase(t){let e=[Lt(t[0]),Lt(t[1]),Lt(t[2])],n=e[1],[i,a]=Ua({space:Dt,coords:e});if(!Number.isFinite(i)||!Number.isFinite(a))return[0,0,0];let s=n<=o9?Th*n:116*Math.cbrt(n)-16;return[s,13*s*(i-Lh),13*s*(a-Rh)]},toBase(t){let[e,n,i]=t;if(e===0||Ue(e))return[0,0,0];n=Lt(n),i=Lt(i);let a=n/(13*e)+Lh,s=i/(13*e)+Rh,l=e<=8?e/Th:Math.pow((e+16)/116,3);return[l*(9*a/(4*s)),l,l*((12-3*a-20*s)/(4*s))]},formats:{color:{id:"--luv",coords:["<number> | <percentage>","<number> | <percentage>","<number> | <percentage>"]}}}),gc=new ye({id:"lchuv",name:"LChuv",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,220],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:$h,fromBase:Nt.fromBase,toBase:Nt.toBase,formats:{color:{id:"--lchuv",coords:["<number> | <percentage>","<number> | <percentage>","<number> | <angle>"]}}}),a9=216/24389,s9=24389/27,vn=tc.fromXYZ,Ph=vn[0][0],Dh=vn[0][1],vc=vn[0][2],Bh=vn[1][0],zh=vn[1][1],bc=vn[1][2],Nh=vn[2][0],Hh=vn[2][1],wc=vn[2][2];function ji(t,e,n){const i=e/(Math.sin(n)-t*Math.cos(n));return i<0?1/0:i}function Ka(t){const e=Math.pow(t+16,3)/1560896,n=e>a9?e:t/s9,i=n*(284517*Ph-94839*vc),a=n*(838422*vc+769860*Dh+731718*Ph),s=n*(632260*vc-126452*Dh),l=n*(284517*Bh-94839*bc),d=n*(838422*bc+769860*zh+731718*Bh),u=n*(632260*bc-126452*zh),h=n*(284517*Nh-94839*wc),p=n*(838422*wc+769860*Hh+731718*Nh),m=n*(632260*wc-126452*Hh);return{r0s:i/s,r0i:a*t/s,r1s:i/(s+126452),r1i:(a-769860)*t/(s+126452),g0s:l/u,g0i:d*t/u,g1s:l/(u+126452),g1i:(d-769860)*t/(u+126452),b0s:h/m,b0i:p*t/m,b1s:h/(m+126452),b1i:(p-769860)*t/(m+126452)}}function Fh(t,e){const n=e/360*Math.PI*2,i=ji(t.r0s,t.r0i,n),a=ji(t.r1s,t.r1i,n),s=ji(t.g0s,t.g0i,n),l=ji(t.g1s,t.g1i,n),d=ji(t.b0s,t.b0i,n),u=ji(t.b1s,t.b1i,n);return Math.min(i,a,s,l,d,u)}var l9=new ye({id:"hsluv",name:"HSLuv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:gc,gamutSpace:_r,rgbGamut:_r,fromBase(t){let[e,n,i]=[Lt(t[0]),Lt(t[1]),Lt(t[2])],a;return e>99.9999999?(a=0,e=100):e<1e-8?(a=0,e=0):a=n/Fh(Ka(e),i)*100,[i,a,e]},toBase(t){let[e,n,i]=[Lt(t[0]),Lt(t[1]),Lt(t[2])],a;return i>99.9999999?(i=100,a=0):i<1e-8?(i=0,a=0):a=Fh(Ka(i),e)/100*n,[i,a,e]},formats:{color:{id:"--hsluv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),bn=tc.fromXYZ;bn[0][0],bn[0][1],bn[0][2],bn[1][0],bn[1][1],bn[1][2],bn[2][0],bn[2][1],bn[2][2];function qi(t,e){return Math.abs(e)/Math.sqrt(Math.pow(t,2)+1)}function Gh(t){let e=qi(t.r0s,t.r0i),n=qi(t.r1s,t.r1i),i=qi(t.g0s,t.g0i),a=qi(t.g1s,t.g1i),s=qi(t.b0s,t.b0i),l=qi(t.b1s,t.b1i);return Math.min(e,n,i,a,s,l)}var _c=new ye({id:"hpluv",name:"HPLuv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:gc,gamutSpace:"self",fromBase(t){let[e,n,i]=[Lt(t[0]),Lt(t[1]),Lt(t[2])],a;return e>99.9999999?(a=0,e=100):e<1e-8?(a=0,e=0):a=n/Gh(Ka(e))*100,[i,a,e]},toBase(t){let[e,n,i]=[Lt(t[0]),Lt(t[1]),Lt(t[2])],a;return i>99.9999999?(i=100,a=0):i<1e-8?(i=0,a=0):a=Gh(Ka(i))/100*n,[i,a,e]},formats:{color:{id:"--hpluv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});_c.rgbGamut=new Rt({id:"hpluv-prism",cssId:"--hpluv-prism",name:"HPLuv Prism",base:_c,fromBase(t){return Kr.toBase(t)},toBase(t){return Kr.fromBase(t)}});var Ya=.021,Xa=Math.sqrt(Ya/3),c9=Xa*Xa*Xa,Wh=.978,Uh=.058,Vh=264.5*Math.PI/180,yc=.7,d9=.37,No={M1:[[.8154832155941288,.36033406153856506,-.12434135574228214],[.03301008352745078,.9292865057066169,.03612192716575443],[.04818827356456861,.2642841575338424,.6334971784195534]],M1_INV:[[1.2325947975032656,-.5557590239287523,.2736201534771583],[-.040801327874216024,1.112228863738653,-.07142753586443781],[-.07673825928337766,-.42172784577108585,1.5875238558143416]],M2:[[.21193779684470104,.7992121834263127,-.00410075161564345],[2.4672018828033475,-2.9877348024830788,.520532919679731],[-.11390787868068575,1.3932982808117473,-1.279390402131062]],M2_INV:[[.9930001151336143,.32599327253052285,.1294508563171392],[.9930001151336139,-.08708353111074627,-.03861361743004929],[.9930001151336136,-.12386097008215022,-.8351991365871061]]},Pn=[0,.05,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95,1],wn=[0,.009494013522189627,.02564569838030986,.055259661658689105,.10574901531227408,.16055853320726027,.21405964892993756,.26786230508811226,.3220435246104499,.3739052098520243,.43020997780918835,.4835465162128873,.5399824670411353,.5956710081330342,.6542161666450478,.7115380216519989,.7702762412711669,.8293313467712837,.889406386197059,.9462829573474728,1],kc=Pn.length;function Ec(t){let e=t/(2*c9),n=2*Xa*Math.sinh(Math.asinh(e)/3),i=n*n*n+Ya*n-t,a=3*n*n+Ya,s=6*n,l=2*a*a-i*s;return Math.abs(l)>1e-30&&(n-=2*i*a/l),n}function Sc(t){return t*t*t+Ya*t}function Zh(t){let e=Math.max(0,Math.min(1,(t-d9)/.63));return Math.sin(Math.PI*e)**2}function u9(t,e,n){let i=Math.sqrt(e*e+n*n);if(i<1e-12)return[e,n];let a=Zh(t);if(a<1e-12)return[e,n];let s=Math.atan2(n,e),l=s-Vh;l=l-Math.round(l/(2*Math.PI))*2*Math.PI;let d=Math.exp(-.5*(l/yc)**2),u=s+Uh*a*d;return[i*Math.cos(u),i*Math.sin(u)]}function h9(t,e,n){let i=Math.sqrt(e*e+n*n);if(i<1e-12)return[e,n];let a=Zh(t);if(a<1e-12)return[e,n];let s=Math.atan2(n,e),l=yc*yc,d=Uh*a,u=s;for(let h=0;h<8;h++){let p=u-Vh;p=p-Math.round(p/(2*Math.PI))*2*Math.PI;let m=Math.exp(-.5*p*p/l),v=u+d*m-s,y=1+d*m*(-p/l),g=d*m*(-1/l+p*p/(l*l)),M=2*y*y-v*g;Math.abs(M)>1e-30&&(u-=2*v*y/M)}return[i*Math.cos(u),i*Math.sin(u)]}function f9(t){if(t<=0||t>=1)return t;let e=0,n=kc-1;for(;n-e>1;){let a=e+n>>1;Pn[a]<=t?e=a:n=a}let i=(t-Pn[e])/(Pn[n]-Pn[e]);return wn[e]+i*(wn[n]-wn[e])}function p9(t){if(t<=wn[0]||t>=wn[kc-1])return t;let e=0,n=kc-1;for(;n-e>1;){let a=e+n>>1;wn[a]<=t?e=a:n=a}let i=(t-wn[e])/(wn[n]-wn[e]);return Pn[e]+i*(Pn[n]-Pn[e])}var jh=new ye({id:"helmgen",name:"HelmGen",cssId:"--helmgen",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.6,.6]},b:{refRange:[-.6,.6]}},white:"D65",base:Dt,M:No,fromBase(t){let e=et(t,No.M1),n=Ec(Math.max(e[0],0)),i=Ec(Math.max(e[1],0)),a=Ec(Math.max(e[2],0));{let u=(n+i+a)/3,h=(Math.max(n,i,a)-Math.min(n,i,a))/Math.max(Math.abs(u),1e-30),p=Math.exp(-((h/1e-5)**2));n+=p*(u-n),i+=p*(u-i),a+=p*(u-a)}let[s,l,d]=et([n,i,a],No.M2);{let u=Math.sqrt(l*l+d*d);if(u>1e-12){let h=Math.pow(u,Wh)/u;l*=h,d*=h}}return s=f9(s),[l,d]=u9(s,l,d),[s,l,d]},toBase(t){let[e,n,i]=t;[n,i]=h9(e,n,i),e=p9(e);{let p=Math.sqrt(n*n+i*i);if(p>1e-12){let m=Math.pow(p,1/Wh)/p;n*=m,i*=m}}let[a,s,l]=et([e,n,i],No.M2_INV);{let p=(a+s+l)/3,m=(Math.max(a,s,l)-Math.min(a,s,l))/Math.max(Math.abs(p),1e-30),v=Math.exp(-((m/1e-5)**2));a+=v*(p-a),s+=v*(p-s),l+=v*(p-l)}let d=Sc(a),u=Sc(s),h=Sc(l);return et([d,u,h],No.M1_INV)}}),m9=new ye({id:"helmgenlch",name:"HelmGenLCh",cssId:"--helmgenlch",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.65],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:jh,fromBase:Nt.fromBase,toBase:Nt.toBase}),Ho=new Rt({id:"rec2100-linear",name:"Linear REC.2100",white:"D65",M:dh}),qh=203,Kh=2610/2**14,g9=2**14/2610,v9=2523/32,Yh=32/2523,Xh=.8359375,Jh=2413/128,Qh=18.6875,b9=new Rt({id:"rec2100pq",cssId:"rec2100-pq",name:"REC.2100-PQ",base:Ho,linearGamut:Ho,toBase(t){return t.map(function(e){return(Math.max(e**Yh-Xh,0)/(Jh-Qh*e**Yh))**g9*1e4/qh})},fromBase(t){return t.map(function(e){let n=Math.max(e*qh/1e4,0);return((Xh+Jh*n**Kh)/(1+Qh*n**Kh))**v9})}}),e1=.17883277,t1=.28466892,r1=.55991073,Mc=3.7743,w9=new Rt({id:"rec2100hlg",cssId:"rec2100-hlg",name:"REC.2100-HLG",referred:"scene",base:Ho,linearGamut:Ho,toBase(t){return t.map(function(e){return e<=.5?e**2/3*Mc:(Math.exp((e-r1)/e1)+t1)/12*Mc})},fromBase(t){return t.map(function(e){return e/=Mc,e<=1/12?pt(3*e,.5):e1*Math.log(12*e-t1)+r1})}}),n1={};Ln.add("chromatic-adaptation-start",t=>{t.options.method&&(t.M=i1(t.W1,t.W2,t.options.method))}),Ln.add("chromatic-adaptation-end",t=>{t.M||(t.M=i1(t.W1,t.W2,t.options.method))});function Ja({id:t,toCone_M:e,fromCone_M:n}){n1[t]=arguments[0]}function i1(t,e,n="Bradford"){let i=n1[n],[a,s,l]=xo(i.toCone_M,t),[d,u,h]=xo(i.toCone_M,e),p=[[d/a,0,0],[0,u/s,0],[0,0,h/l]],m=xo(p,i.toCone_M);return xo(i.fromCone_M,m)}Ja({id:"von Kries",toCone_M:[[.40024,.7076,-.08081],[-.2263,1.16532,.0457],[0,0,.91822]],fromCone_M:[[1.8599363874558397,-1.1293816185800916,.21989740959619328],[.3611914362417676,.6388124632850422,-6370596838649899e-21],[0,0,1.0890636230968613]]}),Ja({id:"Bradford",toCone_M:[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],fromCone_M:[[.9869929054667121,-.14705425642099013,.15996265166373122],[.4323052697233945,.5183602715367774,.049291228212855594],[-.00852866457517732,.04004282165408486,.96848669578755]]}),Ja({id:"CAT02",toCone_M:[[.7328,.4296,-.1624],[-.7036,1.6975,.0061],[.003,.0136,.9834]],fromCone_M:[[1.0961238208355142,-.27886900021828726,.18274517938277307],[.4543690419753592,.4735331543074117,.07209780371722911],[-.009627608738429355,-.00569803121611342,1.0153256399545427]]}),Ja({id:"CAT16",toCone_M:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],fromCone_M:[[1.862067855087233,-1.0112546305316845,.14918677544445172],[.3875265432361372,.6214474419314753,-.008973985167612521],[-.01584149884933386,-.03412293802851557,1.0499644368778496]]}),Object.assign(er,{A:[1.0985,1,.35585],C:[.98074,1,1.18232],D55:[.95682,1,.92149],D75:[.94972,1,1.22638],E:[1,1,1],F2:[.99186,1,.67393],F7:[.95041,1,1.08747],F11:[1.00962,1,.6435]}),er.ACES=[.32168/.33767,1,.34065/.33767];var _9={toXYZ:[[.6624541811085053,.13400420645643313,.1561876870049078],[.27222871678091454,.6740817658111484,.05368951740793705],[-.005574649490394108,.004060733528982826,1.0103391003129971]],fromXYZ:[[1.6410233796943257,-.32480329418479,-.23642469523761225],[-.6636628587229829,1.6153315916573379,.016756347685530137],[.011721894328375376,-.008284441996237409,.9883948585390215]]},xc=new Rt({id:"acescg",cssId:"--acescg",name:"ACEScg",coords:{r:{range:[0,65504],name:"Red"},g:{range:[0,65504],name:"Green"},b:{range:[0,65504],name:"Blue"}},referred:"scene",white:er.ACES,M:_9}),Qa=2**-16,Ac=-.35828683,es=(Math.log2(65504)+9.72)/17.52,y9=new Rt({id:"acescc",cssId:"--acescc",name:"ACEScc",coords:{r:{range:[Ac,es],name:"Red"},g:{range:[Ac,es],name:"Green"},b:{range:[Ac,es],name:"Blue"}},referred:"scene",base:xc,linearGamut:xc,toBase(t){const e=-.3013698630136986;return t.map(function(n){return n<=e?(2**(n*17.52-9.72)-Qa)*2:n<es?2**(n*17.52-9.72):65504})},fromBase(t){return t.map(function(e){return e<=0?(Math.log2(Qa)+9.72)/17.52:e<Qa?(Math.log2(Qa+e*.5)+9.72)/17.52:(Math.log2(e)+9.72)/17.52})}}),o1=hn({A98RGB:()=>N6,A98RGB_Linear:()=>lc,ACEScc:()=>y9,ACEScg:()=>xc,CAM16_JMh:()=>nb,HCT:()=>Ro,HPLuv:()=>_c,HSL:()=>Kr,HSL_P3:()=>P6,HSL_REC2020:()=>D6,HSLuv:()=>l9,HSV:()=>Mh,HWB:()=>B6,HelmGen:()=>jh,HelmGenLCh:()=>m9,Helmlab:()=>Ql,ICTCP:()=>Ul,JzCzHz:()=>Wl,Jzazbz:()=>_u,LCH:()=>Nt,LCH_P3:()=>q6,LCH_REC_2020:()=>Y6,LCH_sRGB:()=>K6,LCHuv:()=>gc,Lab:()=>br,Lab_D65:()=>ic,Luv:()=>$h,OKLCH:()=>Rn,OKLCH_P3:()=>V6,OKLCH_REC_2020:()=>j6,OKLCH_sRGB:()=>Z6,OKLab:()=>$r,OKLrCH:()=>r9,OKLrab:()=>Ch,Okhsl:()=>qa,Okhsv:()=>mc,P3:()=>Wi,P3_Linear:()=>ec,ProPhoto:()=>W6,ProPhoto_Linear:()=>cc,REC_2020:()=>Gi,REC_2020_Linear:()=>$o,REC_2020_Scene_Referred:()=>U6,REC_2100_HLG:()=>w9,REC_2100_Linear:()=>Ho,REC_2100_PQ:()=>b9,XYZ_ABS_D65:()=>Fl,XYZ_D50:()=>Bl,XYZ_D65:()=>Dt,sRGB:()=>_r,sRGB_Linear:()=>rc}),yr=class fr{constructor(...e){let n;if(e.length===1){let l={};typeof e[0]=="object"&&Object.getPrototypeOf(e[0]).constructor===Object&&(e[0]={...e[0]}),n=Be(e[0],{parseMeta:l}),l.format&&(this.parseMeta=l)}let i,a,s;n?(i=n.space||n.spaceId,a=n.coords,s=n.alpha):[i,a,s]=e,Object.defineProperty(this,"space",{value:ye.get(i),writable:!1,enumerable:!0,configurable:!0}),this.coords=a?a.slice():[0,0,0],this.alpha=Ue(s)?s:s===void 0?1:qr(0,s,1);for(let l in this.space.coords)Object.defineProperty(this,l,{get:()=>this.get(l),set:d=>this.set(l,d)})}get spaceId(){return this.space.id}clone(){return new fr(this.space,this.coords,this.alpha)}toJSON(){return{spaceId:this.spaceId,coords:this.coords,alpha:this.alpha}}display(...e){let n=s6(this,...e);return n.color=new fr(n.color),n}static get(e,...n){return di(e,this)?e:new fr(e,...n)}static try(e,n){if(di(e,this))return e;let i=ch(e,n);return i?new fr(i):null}static defineFunction(e,n,i=n){let{instance:a=!0,returns:s}=i,l=function(...d){let u=n(...d);if(s==="color")u=fr.get(u);else if(s==="function<color>"){let h=u;u=function(...p){let m=h(...p);return fr.get(m)},Object.assign(u,h)}else s==="array<color>"&&(u=u.map(h=>fr.get(h)));return u};e in fr||(fr[e]=l),a&&(fr.prototype[e]=function(...d){return l(this,...d)})}static defineFunctions(e){for(let n in e)fr.defineFunction(n,e[n],e[n])}static extend(e){if(e.register)e.register(fr);else for(let n in e)fr.defineFunction(n,e[n])}};yr.defineFunctions({get:wr,getAll:Co,set:mn,setAll:Hl,to:qe,equals:c6,inGamut:Pi,toGamut:gn,distance:cu,deltas:l6,toString:Fi}),Object.assign(yr,{util:x3,hooks:Ln,WHITES:er,Space:ye,spaces:ye.registry,parse:tu,defaults:vr});for(let t of Object.keys(o1))ye.register(o1[t]);for(let t in ye.registry)Ic(t,ye.registry[t]);Ln.add("colorspace-init-end",t=>{Ic(t.id,t),t.aliases?.forEach(e=>{Ic(e,t)})});function Ic(t,e){let n=t.replace(/-/g,"_");Object.defineProperty(yr.prototype,n,{get(){let i=this.getAll(t);if(typeof Proxy>"u")return i;let a=new Proxy(i,{has:(s,l)=>{try{return ye.resolveCoord([e,l]),!0}catch{}return Reflect.has(s,l)},get:(s,l,d)=>{if(l&&typeof l!="symbol"&&!(l in s)&&l in a){let{index:u}=ye.resolveCoord([e,l]);if(u>=0)return s[u]}return Reflect.get(s,l,d)},set:(s,l,d,u)=>{if(l&&typeof l!="symbol"&&!(l in s)||Number(l)>=0){let{index:h}=ye.resolveCoord([e,l]);if(h>=0)return s[h]=d,this.setAll(t,s),!0}return Reflect.set(s,l,d,u)}});return a},set(i){this.setAll(t,i)},configurable:!0,enumerable:!0})}yr.extend(Ni),yr.extend({deltaE:Po}),Object.assign(yr,{deltaEMethods:Ni}),yr.extend(L6),yr.extend({contrast:C6}),yr.extend(O6),yr.extend(d6),yr.extend(R6),yr.extend(Wa);var Pr=yr,Cc={navy:"#001f3f",darkblue:"#1e4f7a",blue:"#1A2F4B",darkgreen:"#062925",green:"#1A3636",grass:"#1B3C53",teal:"#044A42",darkpurple:"#1B0044",purple:"#363062",grape:"#31326F",maroon:"#44000D"},$t={dark:{50:"#C1C2C5",100:"#A6A7AB",200:"#909296",300:"#5c5f66",400:"#373A40",500:"#2C2E33",600:"#25262b",700:"#1A1B1E",800:"#141517",900:"#101113",950:"#000000"},slate:{50:"oklch(98.4% 0.003 247.858)",100:"oklch(96.8% 0.007 247.896)",200:"oklch(92.9% 0.013 255.508)",300:"oklch(86.9% 0.022 252.894)",400:"oklch(70.4% 0.04 256.788)",500:"oklch(55.4% 0.046 257.417)",600:"oklch(44.6% 0.043 257.281)",700:"oklch(37.2% 0.044 257.287)",800:"oklch(27.9% 0.041 260.031)",900:"oklch(20.8% 0.042 265.755)",950:"oklch(12.9% 0.042 264.695)"},gray:{50:"oklch(98.5% 0.002 247.839)",100:"oklch(96.7% 0.003 264.542)",200:"oklch(92.8% 0.006 264.531)",300:"oklch(87.2% 0.01 258.338)",400:"oklch(70.7% 0.022 261.325)",500:"oklch(55.1% 0.027 264.364)",600:"oklch(44.6% 0.03 256.802)",700:"oklch(37.3% 0.034 259.733)",800:"oklch(27.8% 0.033 256.848)",900:"oklch(21% 0.034 264.665)",950:"oklch(13% 0.028 261.692)"},zinc:{50:"oklch(98.5% 0 0)",100:"oklch(96.7% 0.001 286.375)",200:"oklch(92% 0.004 286.32)",300:"oklch(87.1% 0.006 286.286)",400:"oklch(70.5% 0.015 286.067)",500:"oklch(55.2% 0.016 285.938)",600:"oklch(44.2% 0.017 285.786)",700:"oklch(37% 0.013 285.805)",800:"oklch(27.4% 0.006 286.033)",900:"oklch(21% 0.006 285.885)",950:"oklch(14.1% 0.005 285.823)"},neutral:{50:"oklch(98.5% 0 0)",100:"oklch(97% 0 0)",200:"oklch(92.2% 0 0)",300:"oklch(87% 0 0)",400:"oklch(70.8% 0 0)",500:"oklch(55.6% 0 0)",600:"oklch(43.9% 0 0)",700:"oklch(37.1% 0 0)",800:"oklch(26.9% 0 0)",900:"oklch(20.5% 0 0)",950:"oklch(14.5% 0 0)"},stone:{50:"oklch(98.5% 0.001 106.423)",100:"oklch(97% 0.001 106.424)",200:"oklch(92.3% 0.003 48.717)",300:"oklch(86.9% 0.005 56.366)",400:"oklch(70.9% 0.01 56.259)",500:"oklch(55.3% 0.013 58.071)",600:"oklch(44.4% 0.011 73.639)",700:"oklch(37.4% 0.01 67.558)",800:"oklch(26.8% 0.007 34.298)",900:"oklch(21.6% 0.006 56.043)",950:"oklch(14.7% 0.004 49.25)"},red:{50:"oklch(97.1% 0.013 17.38)",100:"oklch(93.6% 0.032 17.717)",200:"oklch(88.5% 0.062 18.334)",300:"oklch(80.8% 0.114 19.571)",400:"oklch(70.4% 0.191 22.216)",500:"oklch(63.7% 0.237 25.331)",600:"oklch(57.7% 0.245 27.325)",700:"oklch(50.5% 0.213 27.518)",800:"oklch(44.4% 0.177 26.899)",900:"oklch(39.6% 0.141 25.723)",950:"oklch(25.8% 0.092 26.042)"},orange:{50:"oklch(98% 0.016 73.684)",100:"oklch(95.4% 0.038 75.164)",200:"oklch(90.1% 0.076 70.697)",300:"oklch(83.7% 0.128 66.29)",400:"oklch(75% 0.183 55.934)",500:"oklch(70.5% 0.213 47.604)",600:"oklch(64.6% 0.222 41.116)",700:"oklch(55.3% 0.195 38.402)",800:"oklch(47% 0.157 37.304)",900:"oklch(40.8% 0.123 38.172)",950:"oklch(26.6% 0.079 36.259)"},amber:{50:"oklch(98.7% 0.022 95.277)",100:"oklch(96.2% 0.059 95.617)",200:"oklch(92.4% 0.12 95.746)",300:"oklch(87.9% 0.169 91.605)",400:"oklch(82.8% 0.189 84.429)",500:"oklch(76.9% 0.188 70.08)",600:"oklch(66.6% 0.179 58.318)",700:"oklch(55.5% 0.163 48.998)",800:"oklch(47.3% 0.137 46.201)",900:"oklch(41.4% 0.112 45.904)",950:"oklch(27.9% 0.077 45.635)"},yellow:{50:"oklch(98.7% 0.026 102.212)",100:"oklch(97.3% 0.071 103.193)",200:"oklch(94.5% 0.129 101.54)",300:"oklch(90.5% 0.182 98.111)",400:"oklch(85.2% 0.199 91.936)",500:"oklch(79.5% 0.184 86.047)",600:"oklch(68.1% 0.162 75.834)",700:"oklch(55.4% 0.135 66.442)",800:"oklch(47.6% 0.114 61.907)",900:"oklch(42.1% 0.095 57.708)",950:"oklch(28.6% 0.066 53.813)"},lime:{50:"oklch(98.6% 0.031 120.757)",100:"oklch(96.7% 0.067 122.328)",200:"oklch(93.8% 0.127 124.321)",300:"oklch(89.7% 0.196 126.665)",400:"oklch(84.1% 0.238 128.85)",500:"oklch(76.8% 0.233 130.85)",600:"oklch(64.8% 0.2 131.684)",700:"oklch(53.2% 0.157 131.589)",800:"oklch(45.3% 0.124 130.933)",900:"oklch(40.5% 0.101 131.063)",950:"oklch(27.4% 0.072 132.109)"},green:{50:"oklch(98.2% 0.018 155.826)",100:"oklch(96.2% 0.044 156.743)",200:"oklch(92.5% 0.084 155.995)",300:"oklch(87.1% 0.15 154.449)",400:"oklch(79.2% 0.209 151.711)",500:"oklch(72.3% 0.219 149.579)",600:"oklch(62.7% 0.194 149.214)",700:"oklch(52.7% 0.154 150.069)",800:"oklch(44.8% 0.119 151.328)",900:"oklch(39.3% 0.095 152.535)",950:"oklch(26.6% 0.065 152.934)"},emerald:{50:"oklch(97.9% 0.021 166.113)",100:"oklch(95% 0.052 163.051)",200:"oklch(90.5% 0.093 164.15)",300:"oklch(84.5% 0.143 164.978)",400:"oklch(76.5% 0.177 163.223)",500:"oklch(69.6% 0.17 162.48)",600:"oklch(59.6% 0.145 163.225)",700:"oklch(50.8% 0.118 165.612)",800:"oklch(43.2% 0.095 166.913)",900:"oklch(37.8% 0.077 168.94)",950:"oklch(26.2% 0.051 172.552)"},teal:{50:"oklch(98.4% 0.014 180.72)",100:"oklch(95.3% 0.051 180.801)",200:"oklch(91% 0.096 180.426)",300:"oklch(85.5% 0.138 181.071)",400:"oklch(77.7% 0.152 181.912)",500:"oklch(70.4% 0.14 182.503)",600:"oklch(60% 0.118 184.704)",700:"oklch(51.1% 0.096 186.391)",800:"oklch(43.7% 0.078 188.216)",900:"oklch(38.6% 0.063 188.416)",950:"oklch(27.7% 0.046 192.524)"},cyan:{50:"oklch(98.4% 0.019 200.873)",100:"oklch(95.6% 0.045 203.388)",200:"oklch(91.7% 0.08 205.041)",300:"oklch(86.5% 0.127 207.078)",400:"oklch(78.9% 0.154 211.53)",500:"oklch(71.5% 0.143 215.221)",600:"oklch(60.9% 0.126 221.723)",700:"oklch(52% 0.105 223.128)",800:"oklch(45% 0.085 224.283)",900:"oklch(39.8% 0.07 227.392)",950:"oklch(30.2% 0.056 229.695)"},sky:{50:"oklch(97.7% 0.013 236.62)",100:"oklch(95.1% 0.026 236.824)",200:"oklch(90.1% 0.058 230.902)",300:"oklch(82.8% 0.111 230.318)",400:"oklch(74.6% 0.16 232.661)",500:"oklch(68.5% 0.169 237.323)",600:"oklch(58.8% 0.158 241.966)",700:"oklch(50% 0.134 242.749)",800:"oklch(44.3% 0.11 240.79)",900:"oklch(39.1% 0.09 240.876)",950:"oklch(29.3% 0.066 243.157)"},blue:{50:"oklch(97% 0.014 254.604)",100:"oklch(93.2% 0.032 255.585)",200:"oklch(88.2% 0.059 254.128)",300:"oklch(80.9% 0.105 251.813)",400:"oklch(70.7% 0.165 254.624)",500:"oklch(62.3% 0.214 259.815)",600:"oklch(54.6% 0.245 262.881)",700:"oklch(48.8% 0.243 264.376)",800:"oklch(42.4% 0.199 265.638)",900:"oklch(37.9% 0.146 265.522)",950:"oklch(28.2% 0.091 267.935)"},indigo:{50:"oklch(96.2% 0.018 272.314)",100:"oklch(93% 0.034 272.788)",200:"oklch(87% 0.065 274.039)",300:"oklch(78.5% 0.115 274.713)",400:"oklch(67.3% 0.182 276.935)",500:"oklch(58.5% 0.233 277.117)",600:"oklch(51.1% 0.262 276.966)",700:"oklch(45.7% 0.24 277.023)",800:"oklch(39.8% 0.195 277.366)",900:"oklch(35.9% 0.144 278.697)",950:"oklch(25.7% 0.09 281.288)"},violet:{50:"oklch(96.9% 0.016 293.756)",100:"oklch(94.3% 0.029 294.588)",200:"oklch(89.4% 0.057 293.283)",300:"oklch(81.1% 0.111 293.571)",400:"oklch(70.2% 0.183 293.541)",500:"oklch(60.6% 0.25 292.717)",600:"oklch(54.1% 0.281 293.009)",700:"oklch(49.1% 0.27 292.581)",800:"oklch(43.2% 0.232 292.759)",900:"oklch(38% 0.189 293.745)",950:"oklch(28.3% 0.141 291.089)"},purple:{50:"oklch(97.7% 0.014 308.299)",100:"oklch(94.6% 0.033 307.174)",200:"oklch(90.2% 0.063 306.703)",300:"oklch(82.7% 0.119 306.383)",400:"oklch(71.4% 0.203 305.504)",500:"oklch(62.7% 0.265 303.9)",600:"oklch(55.8% 0.288 302.321)",700:"oklch(49.6% 0.265 301.924)",800:"oklch(43.8% 0.218 303.724)",900:"oklch(38.1% 0.176 304.987)",950:"oklch(29.1% 0.149 302.717)"},fuchsia:{50:"oklch(97.7% 0.017 320.058)",100:"oklch(95.2% 0.037 318.852)",200:"oklch(90.3% 0.076 319.62)",300:"oklch(83.3% 0.145 321.434)",400:"oklch(74% 0.238 322.16)",500:"oklch(66.7% 0.295 322.15)",600:"oklch(59.1% 0.293 322.896)",700:"oklch(51.8% 0.253 323.949)",800:"oklch(45.2% 0.211 324.591)",900:"oklch(40.1% 0.17 325.612)",950:"oklch(29.3% 0.136 325.661)"},pink:{50:"oklch(97.1% 0.014 343.198)",100:"oklch(94.8% 0.028 342.258)",200:"oklch(89.9% 0.061 343.231)",300:"oklch(82.3% 0.12 346.018)",400:"oklch(71.8% 0.202 349.761)",500:"oklch(65.6% 0.241 354.308)",600:"oklch(59.2% 0.249 0.584)",700:"oklch(52.5% 0.223 3.958)",800:"oklch(45.9% 0.187 3.815)",900:"oklch(40.8% 0.153 2.432)",950:"oklch(28.4% 0.109 3.907)"},rose:{50:"oklch(96.9% 0.015 12.422)",100:"oklch(94.1% 0.03 12.58)",200:"oklch(89.2% 0.058 10.001)",300:"oklch(81% 0.117 11.638)",400:"oklch(71.2% 0.194 13.428)",500:"oklch(64.5% 0.246 16.439)",600:"oklch(58.6% 0.253 17.585)",700:"oklch(51.4% 0.222 16.935)",800:"oklch(45.5% 0.188 13.697)",900:"oklch(41% 0.159 10.272)",950:"oklch(27.1% 0.105 12.094)"}};function k9(t){try{Pr.get(t)}catch{return!0}return Pr.contrast(t,"white","Lstar")>Pr.contrast(t,"black","Lstar")}function Ki(t){return k9(t)?"#FFFFFF":"#000000"}var E9=Ce.default.fromPairs(Ce.default.entries(El).map(([t,e])=>[t,U0(e)])),{IconAdjustmentsHorizontal:pA,IconApiBook:mA,IconArrowsHorizontal:gA,IconArrowsLeftRight:vA,IconArrowAutofitDown:bA,IconArrowAutofitHeight:S9,IconArrowAutofitLeft:wA,IconArrowAutofitRight:_A,IconArrowAutofitWidth:M9,IconArrowBigLeft:yA,IconArrowBigRight:kA,IconArrowsMove:EA,IconArrowsMoveVertical:SA,IconArrowsVertical:MA,IconBook:xA,IconBookOff:AA,IconBookArrowLeft:IA,IconBookArrowRight:CA,IconBooksReturn:OA,IconBookUpload:TA,IconBookmark:x9,IconBookmarkOff:A9,IconBookmarks:LA,IconBoxAlignTop:RA,IconCategory:I9,IconCheck:ts,IconChevronLeft:$A,IconChevronRight:PA,IconAlertCircle:DA,IconCircleCheck:BA,IconCircleX:zA,IconHelp:NA,IconInfoCircle:HA,IconComic1:FA,IconComic1Flat:GA,IconComic2:WA,IconComic2Flat:UA,IconComic3:VA,IconComic3Flat:ZA,IconDeviceDesktop:jA,IconDeviceFloppy:qA,IconDeviceMobile:KA,IconDeviceTablet:YA,IconDotsVertical:XA,IconEReader1:JA,IconEReader1Flat:QA,IconEReader2:eI,IconEReader2Flat:tI,IconExternalLink:rI,IconEye:C9,IconEyeOff:O9,IconFileDownload:nI,IconFilePercent:iI,IconFolderOpen:oI,IconHandClick:aI,IconKeyboard:sI,IconLayoutDashboard:lI,IconLayoutBottombar:cI,IconLayoutBottombarInactive:dI,IconLayoutSidebar:uI,IconLayoutSidebarInactive:hI,IconLayoutSidebarRight:fI,IconLayoutSidebarRightInactive:pI,IconListNumbers:mI,IconLoader2:gI,IconLocationCog:vI,IconMenu2:bI,IconMenuDeep:wI,IconMessage:_I,IconMoon:yI,IconPage:kI,IconPageFlat:EI,IconPalette:SI,IconPencil:MI,IconPencilCog:xI,IconPhoto:AI,IconPhotoOff:II,IconPin:CI,IconPlayerPause:OI,IconPlayerPlay:TI,IconRefresh:T9,IconSettings:LI,IconSettingsOff:RI,IconSpacingHorizontal:L9,IconSpacingVertical:$I,IconSun:PI,IconTrash:DI,IconWorldCog:BI,IconX:Oc,IconZoom:zI,IconZoomCancel:R9,IconZoomIn:$9,IconZoomInArea:NI,IconZoomOut:P9,IconZoomOutArea:HI,IconZoomPan:FI}=E9,Dn=class extends st{constructor(...e){super(...e),this.color="#000000",this.size=26,this.radius="50%",this.contrastColor="#FFFFFF",this.checked=!1}static{this.styles=At`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    .swatch {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: var(--radius);
      background-color: var(--color);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.15s ease;
      box-sizing: border-box;
      border: 1px solid var(--theme-border-color, rgba(0, 0, 0, 0.1));
      color: var(--contrast-color);
    }

    :host(:hover) .swatch {
      transform: scale(1.1);
    }

    ::slotted(*) {
      width: 60%;
      height: 60%;
    }

    .check-icon {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      color: var(--contrast-color);
      opacity: 0;
      transition: opacity 0.15s ease;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 16px;
      line-height: 1;
    }

    .check-icon svg {
      width: 60%;
      height: 60%;
    }

    :host([checked]) .check-icon {
      opacity: 1;
    }
  `}willUpdate(e){e.has("color")&&(this.contrastColor=Ki(this.color)),e.has("selected")&&(this.checked=this.color.toLowerCase()===this.selected?.toLowerCase())}handleClick(){this.dispatchEvent(new CustomEvent("input",{detail:{value:this.color},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.color},bubbles:!0,composed:!0}))}render(){const e={width:`${this.size}px`,height:`${this.size}px`},n={"--radius":typeof this.radius=="number"?`${this.radius}px`:this.radius,"--color":this.color,"--contrast-color":this.contrastColor};return ie`
      <div style=${on(e)}>
        <div
          class="swatch"
          style=${on(n)}
          @click=${this.handleClick}
        >
          <slot></slot>
          <span class="check-icon"> ${ts} </span>
        </div>
      </div>
    `}};B([Y({type:String})],Dn.prototype,"color",void 0),B([Y({type:String})],Dn.prototype,"selected",void 0),B([Y({type:Number})],Dn.prototype,"size",void 0),B([Y({type:String})],Dn.prototype,"radius",void 0),B([Y({state:!0})],Dn.prototype,"contrastColor",void 0),B([Y({type:Boolean,reflect:!0})],Dn.prototype,"checked",void 0),Dn=B([ft("color-swatch")],Dn);function D9(t){const[e,n,i]=t.to("oklch").coords.map(u=>u??0),a=[.95,.9,.8,.7,.6,.5,.4,.3,.2,.1,.05],s=a.map(u=>new Pr("oklch",[u,n,i]).toString({format:"hex"}));let l=-1,d=1/0;for(let u=0;u<a.length;u++){const h=Math.abs(a[u]-e);h<d&&(d=h,l=u)}return l!==-1&&(s[l]=t.toString({format:"hex"})),s.map(u=>u.toUpperCase())}function B9(t){const e=t.to("hsl"),n=[.97,.9,.8,.7,.6,.5,.4,.3,.2,.1,.05],i=[];for(const a of n){const s=e.clone();s.coords[2]=a*100;const l=s.coords[1]??0;a>.8?s.coords[1]=l*.4:a>.6?s.coords[1]=l*.8:a<.3&&(s.coords[1]=Math.min(100,l*1.1)),i.push(s.toString({format:"hex"}).toUpperCase())}return i}function z9(t){const e=[],n=[95,90,80,70,60,50,40,30,20,10,5],i=t.to("hsl");for(const a of n){const s=i.clone();s.coords[2]=a,e.push(s.toString({format:"hex"}).toUpperCase())}return e}function N9(t){const e=new Array(11).fill(""),n=t.to("hsl"),i={lightest:{lightness:95,rotate:-10,saturate:-30},darkest:{lightness:10,rotate:10,saturate:10}},a=5,s=5,l=(i.lightest.lightness-50)/a,d=(50-i.darkest.lightness)/s,u=i.lightest.rotate/a,h=i.darkest.rotate/s,p=i.lightest.saturate/a,m=i.darkest.saturate/s;for(let v=1;v<=a;v++){const y=a-v,g=n.clone();g.coords[2]=(g.coords[2]??0)+l*(v-.5),g.coords[0]=(g.coords[0]??0)+u*v,g.coords[1]=(g.coords[1]??0)+p*v,e[y]=g.toString({format:"hex"})}e[5]=n.clone().toString({format:"hex"});for(let v=1;v<=s;v++){const y=a+v,g=n.clone();g.coords[2]=(g.coords[2]??0)-d*(v-.5),g.coords[0]=(g.coords[0]??0)+h*v,g.coords[1]=(g.coords[1]??0)+m*v,e[y]=g.toString({format:"hex"})}return e}function H9(t){const[e,n,i]=t.to("hsl").coords.map(s=>s??0),a=new Array(11);a[5]=t.toString({format:"hex"});for(let s=0;s<5;s++){const l=(5-s)/6,d=i+(100-i)*l,u=n-n*l;a[s]=new Pr("hsl",[e,u,d]).toString({format:"hex"})}for(let s=0;s<5;s++){const l=(s+1)/6,d=i-i*l,u=n+(100-n)*l;a[s+6]=new Pr("hsl",[e,u,d]).toString({format:"hex"})}return a}function a1(t,e="steps"){let n;try{n=Pr.get(t)}catch{n=Pr.get(Cc.navy)}switch(e){case"saturation":return B9(n);case"lightness":return z9(n);case"mantine":return H9(n);case"chakra":return N9(n);default:return D9(n)}}var Bn=class extends st{constructor(...e){super(...e),this.baseColor="#228be6",this.mode="steps",this.orientation="horizontal",this.value="",this.gradient=[]}static{this.styles=At`
    :host {
      display: flex;
      gap: var(--palette-gap, 4px);
      align-items: center;
      justify-content: center;
    }

    .swatch {
      width: var(--swatch-size, 22px);
      height: var(--swatch-size, 22px);
      border-radius: var(--swatch-radius, 4px);
      border: 1px solid var(--theme-border-color, #ccc);
      transition: transform 0.15s ease;
      cursor: pointer;
      background-clip: content-box;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
    }
    .swatch-inner {
      width: 100%;
      height: 100%;
      border-radius: var(--swatch-radius, 4px);
      background-color: var(--color);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .checkmark {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      opacity: 0;
      transition: opacity 0.15s ease;
      width: 100%;
      height: 100%;
      align-items: center;
      justify-content: center;
      display: flex;
      color: var(--text-color);
      font-weight: bold;
      font-size: 16px;
      line-height: 1;
    }

    .checkmark svg {
      width: 60%;
      height: 60%;
    }
    .swatch[checked] .checkmark {
      opacity: 1;
    }
    .swatch:hover {
      transform: scale(1.1);
    }
  `}willUpdate(e){(e.has("baseColor")||e.has("mode"))&&(this.gradient=a1(this.baseColor,this.mode)??[])}handleSwatchClick(e){this.value=e,this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){return ie`
      ${this.gradient.map(e=>{const n=this.selected&&e.toLowerCase()===this.selected.toLowerCase(),i=Ki(e);return ie`
          <div
            class="swatch"
            ?checked=${n}
            title=${e}
            @click=${()=>this.handleSwatchClick(e)}
          >
            <div
              class="swatch-inner"
              style="--color: ${e}; --text-color: ${i}"
            >
              <span class="checkmark">${ts}</span>
            </div>
          </div>
        `})}
    `}};B([Y({type:String})],Bn.prototype,"baseColor",void 0),B([Y({type:String})],Bn.prototype,"mode",void 0),B([Y({type:String,reflect:!0})],Bn.prototype,"orientation",void 0),B([Y({type:String})],Bn.prototype,"selected",void 0),B([Y({type:String,reflect:!0})],Bn.prototype,"value",void 0),B([Ut()],Bn.prototype,"gradient",void 0),Bn=B([ft("color-palette")],Bn);var rs=class extends st{constructor(...e){super(...e),this.value=""}static{this.styles=At`
    :host {
      display: flex;
      flex-direction: column;
      gap: 4px;
      width: 100%;
    }
    .SwatchGroup {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      column-gap: 8px;
    }
    .ColorName {
      font-size: 12px;
      color: var(--theme-text-color);
      text-transform: capitalize;
      min-width: 64px;
    }
    .Swatches {
      display: grid;
      grid-template-columns: repeat(9, 16px);
      gap: 8px;
      align-items: center;
    }
    .ThemeRadio {
      color: var(--mov-color-on-loud);
      height: 20px;
      width: 20px;
      border-radius: 3px;
      margin: 0;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.2);
    }
    .ThemeRadio:hover,
    .ThemeRadio:focus-visible {
      outline: 2px solid var(--theme-border-color);
      outline-offset: 1px;
    }
    .ThemeRadio.selected {
      box-shadow:
        0 0 0 2px var(--theme-body-background),
        0 0 0 3px var(--theme-text-color);
    }
    .ThemeRadio svg {
      width: 10px;
      height: 10px;
    }
    .ThemeRadio.selected .icon-tabler-check {
      display: inline;
    }
    .ThemeRadio:not(.selected) .icon-tabler-check {
      display: none;
    }
  `}handleColorClick(e){this.value=e.currentTarget.title,this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){const e=Ce.default.keys($t).filter(i=>!["dark","gray","zinc","neutral","stone"].includes(i)),n=[200,300,400,500,600,700,800,900,950];return e.map(i=>{const a=n.map(s=>{const l=$t[i][s],d=Ki(l),u=this.selected?.toLowerCase()===l.toLowerCase();return ie`
          <span
            title="${l}"
            class="${It({ThemeRadio:!0,selected:u})}"
            style="background-color: ${l}; color: ${d}"
            @click=${this.handleColorClick}
          >
            ${ts}
          </span>
        `});return ie` <div class="SwatchGroup">
        <span class="ColorName">${i}</span>
        <div class="Swatches">${a}</div>
      </div>`})}};B([Y({type:String,reflect:!0})],rs.prototype,"value",void 0),B([Y({type:String})],rs.prototype,"selected",void 0),rs=B([ft("color-panel")],rs);var Zt=class extends st{constructor(...e){super(...e),this.value="#228be6",this.defaultValue="#228be6",this.label="",this.hint="",this.name="",this.disabled=!1,this.size="medium",this.swatches=null,this.mode="popup",this.opened=!1,this.popupDirection="left",this.sourceSpace="srgb",this.hsv={h:0,s:0,v:0},this.saturationThumbPosition={x:0,y:0},this.hueThumbPosition=0,this.isDraggingSaturation=!1,this.isDraggingHue=!1}static{this.styles=At`
    :host {
      display: inline-block;
      position: relative;
    }

    .picker-container {
      width: 250px;
      box-sizing: border-box;
    }

    .picker-container.popup {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      z-index: 10;
      border: 1px solid var(--theme-border-color);
      border-radius: 8px;
      background: var(--theme-background-color);
      padding: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .picker-container.popup.right {
      left: auto;
      right: 0;
    }

    .saturation-panel {
      position: relative;
      width: 100%;
      height: 180px;
      border-radius: 8px;
      cursor: crosshair;
      -webkit-tap-highlight-color: transparent;
    }

    .saturation-overlay-1,
    .saturation-overlay-2 {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border-radius: inherit;
    }

    .saturation-overlay-1 {
      background: linear-gradient(to right, #fff, transparent);
    }

    .saturation-overlay-2 {
      background: linear-gradient(to top, #000, transparent);
    }

    .saturation-thumb {
      position: absolute;
      width: 16px;
      height: 16px;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
      transform: translate(-8px, -8px);
      pointer-events: none;
    }

    .sliders {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 12px;
    }

    .hue-slider {
      position: relative;
      width: 100%;
      height: 10px;
      border-radius: 5px;
      background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
      cursor: pointer;
    }

    .hue-thumb {
      position: absolute;
      top: 50%;
      width: 16px;
      height: 16px;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
      transform: translate(-8px, -50%);
      pointer-events: none;
    }

    .swatches {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 8px;
      margin-top: 12px;
    }

    .swatch {
      width: 100%;
      aspect-ratio: 1;
      border-radius: 4px;
      border: 1px solid #dee2e6;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform 0.1s;
    }

    .swatch:hover {
      transform: scale(1.1);
    }

    .popup-trigger {
      width: 96px;
      height: 32px;
      border-radius: 4px;
      border: 1px solid var(--theme-background-color);
      padding: 4px;
      box-sizing: border-box;
      cursor: pointer;
      background-color: var(--theme-hightlight-color);
    }

    .preview {
      width: 100%;
      height: 100%;
      border-radius: 2px;
    }
  `}connectedCallback(){super.connectedCallback(),this.updateStateFromValue(this.value),window.addEventListener("mousemove",this.handleDrag.bind(this)),window.addEventListener("mouseup",this.handleDragEnd.bind(this)),window.addEventListener("touchmove",this.handleDrag.bind(this),{passive:!1}),window.addEventListener("touchend",this.handleDragEnd.bind(this))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("mousemove",this.handleDrag.bind(this)),window.removeEventListener("mouseup",this.handleDragEnd.bind(this)),window.removeEventListener("touchmove",this.handleDrag.bind(this)),window.removeEventListener("touchend",this.handleDragEnd.bind(this)),window.removeEventListener("click",this.handleClickOutside.bind(this))}updated(e){e.has("mode")&&(this.mode==="popup"?window.addEventListener("click",this.handleClickOutside.bind(this)):window.removeEventListener("click",this.handleClickOutside.bind(this)))}willUpdate(e){e.has("value")&&this.updateStateFromValue(this.value),e.has("mode")&&this.mode==="inline"&&(this.opened=!1)}handleClickOutside(e){this.opened&&!e.composedPath().includes(this)&&this.hide()}show(){this.disabled||this.opened||(this.opened=!0,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150))}hide(){this.opened&&(this.opened=!1,this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},150))}togglePopup(){if(this.mode==="popup")if(this.opened)this.hide();else{const e=this.getBoundingClientRect(),n=250;let i;const a=this.closest("mov-drawer");if(a?.shadowRoot){const s=a.shadowRoot.querySelector("dialog");s?i=s.getBoundingClientRect():i={left:0,right:window.innerWidth}}else i={left:0,right:window.innerWidth};e.left+n>i.right?e.right-n>i.left?this.popupDirection="right":this.popupDirection="left":this.popupDirection="left",this.show()}}isSameColor(e,n){return!e||!n?!1:Pr.deltaE(e,n,{method:"2000"})<1}renderCheckIcon(e){return ie`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        style=${on({stroke:Ki(e)})}
      >
        <path d="M5 12l5 5l10 -10" />
      </svg>
    `}renderPickerBody(){const e={backgroundColor:`hsl(${this.hsv.h}, 100%, 50%)`},n={h:this.hsv.h,s:this.hsv.s*100,v:this.hsv.v*100},i={top:`${this.saturationThumbPosition.y}%`,left:`${this.saturationThumbPosition.x}%`,backgroundColor:new Pr("hsv",[n.h,n.s,n.v]).toString({format:"hex"})},a={left:`${this.hueThumbPosition}%`};return ie`
      <div
        class="saturation-panel"
        style=${on(e)}
        @mousedown=${this.handleSaturationDragStart.bind(this)}
        @touchstart=${this.handleSaturationDragStart.bind(this)}
      >
        <div class="saturation-overlay-1"></div>
        <div class="saturation-overlay-2"></div>
        <div
          class="saturation-thumb"
          style=${on(i)}
        ></div>
      </div>

      <div class="sliders">
        <div
          class="hue-slider"
          @mousedown=${this.handleHueDragStart.bind(this)}
          @touchstart=${this.handleHueDragStart.bind(this)}
        >
          <div
            class="hue-thumb"
            style=${on(a)}
          ></div>
        </div>
      </div>

      <div class="swatches">
        ${(this.swatches||Ce.default.entries($t).filter(([s])=>!["dark","gray","zinc","neutral","stone"].includes(s)).map(([,s])=>s[600])).map(s=>ie`
            <button
              class="swatch"
              title=${s}
              style=${on({backgroundColor:s})}
              @click=${()=>this.selectSwatch(s)}
            >
              ${this.isSameColor(this.value,s)?this.renderCheckIcon(s):""}
            </button>
          `)}
      </div>
    `}render(){const e={"picker-container":!0,popup:this.mode==="popup",right:this.popupDirection==="right"},n=this.renderPickerBody();return this.mode==="popup"?ie`
        <div
          class="popup-trigger"
          @click=${this.togglePopup}
        >
          <div
            class="preview"
            style=${on({backgroundColor:this.value})}
          ></div>
        </div>
        ${this.opened?ie`<div class=${It(e)}>${n}</div>`:""}
      `:ie`<div class=${It(e)}>${n}</div>`}parseColor(e){try{return Pr.get(e)}catch(n){return console.error(`[mov-color-picker] Invalid color value: "${e}"`,n),null}}colorToHsv(e){let[n,i,a]=e.to("srgb").to("hsv").coords.map(s=>s??0);return Number.isNaN(n)&&(n=this.hsv.h||0,i=0),i=Math.max(0,Math.min(100,i))/100,a=Math.max(0,Math.min(100,a))/100,{h:n,s:i,v:a}}updateStateFromValue(e){const n=this.parseColor(e);if(!n)return;this.sourceSpace=n.space.id;const i=this.colorToHsv(n);(i.h!==this.hsv.h||i.s!==this.hsv.s||i.v!==this.hsv.v)&&(this.hsv=i,this.updateThumbPositions())}dispatchInput(){this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0}))}dispatchChange(){this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}updateValueFromHsv(){const e={h:this.hsv.h,s:this.hsv.s*100,v:this.hsv.v*100},n=new Pr("hsv",[e.h,e.s,e.v]);let i;try{!this.sourceSpace||["srgb","hsl","hsv"].includes(this.sourceSpace)?i=n.to("srgb").toString({format:"hex"}):i=n.to(this.sourceSpace).toString({precision:5})}catch(a){console.error(`[mov-color-picker] Could not convert color to space ${this.sourceSpace}`,a),i=n.to("srgb").toString({format:"hex"})}this.value!==i&&(this.value=i,this.dispatchInput())}updateThumbPositions(){this.saturationThumbPosition={x:this.hsv.s*100,y:(1-this.hsv.v)*100},this.hueThumbPosition=this.hsv.h/360*100}handleSaturationDragStart(e){e.preventDefault(),this.isDraggingSaturation=!0,this.saturationPanel=this.shadowRoot?.querySelector(".saturation-panel"),this.updateSaturation(e)}handleHueDragStart(e){e.preventDefault(),this.isDraggingHue=!0,this.hueSlider=this.shadowRoot?.querySelector(".hue-slider"),this.updateHue(e)}handleDrag(e){this.isDraggingSaturation&&this.updateSaturation(e),this.isDraggingHue&&this.updateHue(e)}handleDragEnd(){(this.isDraggingSaturation||this.isDraggingHue)&&this.dispatchChange(),this.isDraggingSaturation=!1,this.isDraggingHue=!1}getEventPosition(e){return"touches"in e?{clientX:e.touches[0].clientX,clientY:e.touches[0].clientY}:{clientX:e.clientX,clientY:e.clientY}}updateSaturation(e){if(!this.saturationPanel)return;const{clientX:n,clientY:i}=this.getEventPosition(e),a=this.saturationPanel.getBoundingClientRect(),s=Math.max(0,Math.min(n-a.left,a.width)),l=Math.max(0,Math.min(i-a.top,a.height));this.hsv.s=s/a.width,this.hsv.v=1-l/a.height,this.updateValueFromHsv(),this.updateThumbPositions()}updateHue(e){if(!this.hueSlider)return;const{clientX:n}=this.getEventPosition(e),i=this.hueSlider.getBoundingClientRect(),a=Math.max(0,Math.min(n-i.left,i.width));this.hsv.h=a/i.width*360,this.updateValueFromHsv(),this.updateThumbPositions()}selectSwatch(e){this.value=e,this.dispatchInput(),this.dispatchChange()}};B([Y({type:String})],Zt.prototype,"value",void 0),B([Y({type:String,attribute:"default-value"})],Zt.prototype,"defaultValue",void 0),B([Y({type:String})],Zt.prototype,"label",void 0),B([Y({type:String})],Zt.prototype,"hint",void 0),B([Y({type:String})],Zt.prototype,"name",void 0),B([Y({type:Boolean,reflect:!0})],Zt.prototype,"disabled",void 0),B([Y({type:String,reflect:!0})],Zt.prototype,"size",void 0),B([Y({type:Array})],Zt.prototype,"swatches",void 0),B([Y({type:String})],Zt.prototype,"mode",void 0),B([Ut()],Zt.prototype,"opened",void 0),B([Ut()],Zt.prototype,"popupDirection",void 0),B([Ut()],Zt.prototype,"sourceSpace",void 0),B([Ut()],Zt.prototype,"hsv",void 0),B([Ut()],Zt.prototype,"saturationThumbPosition",void 0),B([Ut()],Zt.prototype,"hueThumbPosition",void 0),Zt=B([ft("mov-color-picker")],Zt);var F9=(t,e,n)=>{for(const i of e)if(i[0]===t)return(0,i[1])();return n?.()},zn=class extends st{constructor(...e){super(...e),this.value="",this.labelPosition="side",this.size="medium",this._options=[],this.resizeObserver=new ResizeObserver(()=>this.updateThumbPosition())}static{this.styles=At`
    :host {
      width: 100%;
      display: block;
    }
    .segmented-control {
      position: relative;
      display: flex;
      gap: 0.25rem;
      border-radius: 0.5rem;
      background-color: var(--theme-border-color);
      padding: 0.25rem;
      flex-wrap: wrap;
    }
    .thumb {
      position: absolute;
      top: 0;
      left: 0;
      border-radius: 0.5rem;
      background-color: var(--mov-color-fill-loud);
      transition:
        transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        width 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        height 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 1;
    }
    .option {
      flex: 1;
      text-align: center;
      z-index: 2; /* Ensure button is above thumb */
      position: relative; /* Needed to correctly position the button */
    }

    .button {
      /* The button now acts as the interactive label */
      width: 100%;
      display: flex;
      cursor: pointer;
      align-items: center;
      justify-content: center;
      border-radius: 0.5rem;
      border: none;
      /* Default colors when not selected */
      color: var(--theme-text-color);
      background-color: transparent;
      transition: color 0.15s ease-in-out;
      flex-direction: row;
      gap: 0.25rem;
      padding: 0.5rem 0.75rem; /* Default padding (medium) */
      font-size: 16px; /* Default font-size (medium) */
      box-sizing: border-box; /* Include padding/border in element's total width/height */
    }

    /* Selected State Styles - Driven by the 'selected' class */
    .button.selected {
      color: var(--mov-color-on-loud);
      font-weight: 600;
    }

    /* Size Variations */
    .button.small {
      padding: 0.25rem 0.5rem;
      font-size: 14px;
    }
    .button.large {
      padding: 0.75rem 1rem;
      font-size: 18px;
    }

    /* Label Position Variations */
    .button.bottom {
      flex-direction: column;
    }
    .button.bottom.small {
      padding: 0.25rem;
    }
    .button.bottom.medium {
      padding: 0.5rem;
    }
    .button.bottom.large {
      padding: 0.75rem;
    }
  `}connectedCallback(){super.connectedCallback(),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.unobserve(this)}handleClick(e,n){this.value=n,this.dispatchEvent(new CustomEvent("change",{detail:this.value,bubbles:!0,composed:!0}))}handleSlotChange(){this._options=this._slotEl.assignedNodes({flatten:!0}).filter(e=>e.nodeName==="SEGMENTED-CONTROL-OPTION").map(e=>({value:e.getAttribute("value")??"",label:e.getAttribute("label")??"",icon:e.getAttribute("icon")??void 0}))}firstUpdated(){this.handleSlotChange(),this.updateComplete.then(()=>this.updateThumbPosition())}updated(e){super.updated(e),(e.has("value")||e.has("_options")||e.has("labelPosition")||e.has("size"))&&Promise.resolve().then(()=>this.updateThumbPosition())}updateThumbPosition(){if(!this.thumb)return;const e=this.shadowRoot?.querySelector(".button.selected");if(e){const{offsetWidth:n,offsetHeight:i}=e,a=e.getBoundingClientRect(),s=this.shadowRoot?.querySelector(".segmented-control")?.getBoundingClientRect(),l=a.left-(s?.left??0),d=a.top-(s?.top??0);this.thumb.style.transform=`translate(${l}px, ${d}px)`,this.thumb.style.width=`${n}px`,this.thumb.style.height=`${i}px`}else this.thumb.style.width="0px",this.thumb.style.height="0px"}render(){return ie`
      <div class="segmented-control">
        <div class="thumb"></div>
        ${this._options.map(e=>ie`
            <div
              class="option"
              title="${this.labelPosition==="tooltip"?e.label:We}"
            >
              <button
                class="${It({button:!0,selected:this.value===e.value,bottom:this.labelPosition==="bottom",small:this.size==="small",medium:this.size==="medium",large:this.size==="large"})}"
                @click=${n=>this.handleClick(n,e.value)}
                role="radio"
                aria-checked="${this.value===e.value}"
              >
                ${e.icon?ie`<mov-icon
                      name="${e.icon}"
                      .size=${F9(this.size,[["small",()=>"16px"],["medium",()=>"24px"],["large",()=>"36px"]],()=>this.size)}
                    ></mov-icon>`:We}
                ${this.labelPosition!=="tooltip"?ie`<span>${e.label}</span>`:We}
              </button>
            </div>
          `)}
      </div>
      <div style="display: none;">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};B([Y({type:String,reflect:!0})],zn.prototype,"value",void 0),B([Y({type:String})],zn.prototype,"labelPosition",void 0),B([Y({type:String})],zn.prototype,"size",void 0),B([Ut()],zn.prototype,"_options",void 0),B([On(".thumb")],zn.prototype,"thumb",void 0),B([On("slot")],zn.prototype,"_slotEl",void 0),zn=B([ft("segmented-control")],zn);var Fo=class extends st{constructor(...e){super(...e),this.value="",this.label=""}createRenderRoot(){return this}};B([Y({type:String,reflect:!0})],Fo.prototype,"value",void 0),B([Y({type:String,reflect:!0})],Fo.prototype,"label",void 0),B([Y({type:String,reflect:!0})],Fo.prototype,"icon",void 0),Fo=B([ft("segmented-control-option")],Fo);var kr=class extends st{constructor(...e){super(...e),this.name="",this.value="on",this.checked=!1,this.defaultChecked=!1,this.disabled=!1,this.required=!1,this.size="medium",this.hint="",this.design="graphical",this.textOn="ON",this.textOff="OFF"}static{this.styles=At`
    :host {
      --switch-width: 3rem;
      --switch-height: 1.5rem;
      --knob-size: 1.25rem;
      display: inline-block;
    }

    :host([size='small']) {
      --switch-width: 2.5rem;
      --switch-height: 1.25rem;
      --knob-size: 16px;
    }

    :host([size='large']) {
      --switch-width: 4rem;
      --switch-height: 2rem;
      --knob-size: 1.75rem;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    input {
      display: none;
    }

    .switch {
      display: inline-block;
      position: relative;
      width: var(--switch-width);
      height: var(--switch-height);
      border-radius: var(--switch-height);
      background-color: #d7062a;
      border: 1px solid #d7062a;
      transition:
        background-color 0.3s,
        border-color 0.3s;
      cursor: pointer;
    }

    input:checked + .switch {
      background-color: #50ac5d;
      border-color: #50ac5d;
    }

    .switch.textual {
      background-color: var(--mov-color-on-loud);
      border-color: var(--mov-color-on-loud);
    }

    input:checked + .switch.textual {
      background-color: var(--mov-color-fill-loud);
      border-color: var(--mov-color-fill-loud);
    }

    input:disabled + .switch {
      background-color: #eee;
      border-color: #ccc;
      cursor: not-allowed;
    }

    .knob {
      position: absolute;
      top: 1px;
      left: 1px;
      width: var(--knob-size);
      height: var(--knob-size);
      background-color: #fff;
      border-radius: 50%;
      box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);
      transition: left 0.3s;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      font-weight: bold;
      font-family: Arial;
      color: #333;
    }

    input:checked + .switch .knob {
      left: calc(100% - var(--knob-size) - 1px);
    }

    .switch:focus {
      outline: 2px solid #0a6ed1;
      outline-offset: 2px;
    }

    .icon {
      width: 16px;
      height: 16px;
      fill: none;
    }

    .text {
      font-size: 12px;
      font-weight: bold;
      color: #333;
    }

    .hint {
      font-size: 13px;
      opacity: 0.7;
      margin-top: 0.25rem;
    }
  `}handleChange(e){this.disabled||(this.checked=e.target.checked,this.dispatchEvent(new CustomEvent("change",{detail:{checked:this.checked},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("input",{detail:{checked:this.checked},bubbles:!0,composed:!0})))}render(){const e=this.design.toLowerCase();let n;return e==="graphical"?n=ie`${this.checked?ts:Oc}`:n=ie`<span class="text">${this.checked?this.textOn:this.textOff}</span>`,ie`
      <div class="base">
        <label class="label">
          <slot></slot>
          <input
            type="checkbox"
            .name="${this.name}"
            .value="${this.value}"
            .checked=${this.checked}
            ?disabled=${this.disabled}
            ?required=${this.required}
            @change=${this.handleChange}
          />
          <div
            class="${It({switch:!0,[e]:!0})}"
          >
            <div class="knob">${n}</div>
          </div>
        </label>
        <div class="hint">
          <slot name="hint">${this.hint}</slot>
        </div>
      </div>
    `}};B([Y({type:String})],kr.prototype,"name",void 0),B([Y({type:String})],kr.prototype,"value",void 0),B([Y({type:Boolean,reflect:!0})],kr.prototype,"checked",void 0),B([Y({type:Boolean,reflect:!0,attribute:"default-checked"})],kr.prototype,"defaultChecked",void 0),B([Y({type:Boolean,reflect:!0})],kr.prototype,"disabled",void 0),B([Y({type:Boolean,reflect:!0})],kr.prototype,"required",void 0),B([Y({type:String,reflect:!0})],kr.prototype,"size",void 0),B([Y({type:String})],kr.prototype,"hint",void 0),B([Y({type:String,reflect:!0})],kr.prototype,"design",void 0),B([Y({type:String})],kr.prototype,"textOn",void 0),B([Y({type:String})],kr.prototype,"textOff",void 0),kr=B([ft("mov-switch")],kr);var G9=":host{--mov-slider-track-height:6px;--mov-slider-thumb-size:18px;--mov-slider-tooltip-offset:24px;-webkit-user-select:none;user-select:none;touch-action:none;width:100%;display:block}:host([vertical]){display:inline-block}.mov-slider__container{align-items:center;min-height:24px;display:flex;position:relative}:host([vertical]) .mov-slider__container{flex-direction:column;min-width:24px;min-height:auto}.mov-slider__track{height:var(--mov-slider-track-height);background:var(--theme-border-color,#ccc);cursor:pointer;border-radius:9999px;flex:1;position:relative}:host([vertical]) .mov-slider__track{width:var(--mov-slider-track-height);height:100%;min-height:8rem}.mov-slider__progress{background:var(--mov-color-fill-loud);pointer-events:none;border-radius:9999px;height:100%;transition:background-color .15s;position:absolute}.mov-slider__progress--min-gap{background:#f59e0b;animation:2s ease-in-out infinite pulse-gap}@keyframes pulse-gap{0%,to{opacity:1}50%{opacity:.7}}:host([vertical]) .mov-slider__progress{width:100%;height:auto}.mov-slider__thumb{width:var(--mov-slider-thumb-size);height:var(--mov-slider-thumb-size);border:3px solid var(--mov-color-fill-loud);cursor:grab;touch-action:none;box-sizing:border-box;background:#fff;border-radius:9999px;transition:transform .15s,border-color .15s,box-shadow .15s;position:absolute;top:50%;transform:translate(-50%,-50%);box-shadow:0 1px 3px #0003}.mov-slider__thumb:active{cursor:grabbing;transform:translate(-50%,-50%)scale(1.1)}:host([vertical]) .mov-slider__thumb{inset-inline-start:50%;top:auto;transform:translate(-50%,50%)}:host([vertical]) .mov-slider__thumb:active{transform:translate(-50%,50%)scale(1.1)}.mov-slider__thumb:hover{border-color:var(--mov-color-fill-loud);box-shadow:0 4px 6px -1px #0000001a}.mov-slider__thumb--focused{outline:3px solid var(--mov-color-fill-loud);outline-offset:2px}.mov-slider__thumb--active{z-index:1;transform:translate(-50%,-50%)scale(1.1)}:host([vertical]) .mov-slider__thumb--active{transform:translate(-50%,50%)scale(1.1)}:host([readonly]) .mov-slider__thumb{cursor:default;border-color:var(--theme-border-color)}:host([readonly]) .mov-slider__thumb:active{transform:translate(-50%,-50%)}.mov-slider__input{opacity:0;pointer-events:none;position:absolute}.mov-slider__tooltip{bottom:var(--mov-slider-tooltip-offset);background:var(--theme-hightlight-color,#333);color:#fff;white-space:nowrap;pointer-events:none;opacity:0;z-index:2;border-radius:4px;padding:2px 8px;font-size:14px;transition:opacity .15s;position:absolute;inset-inline-start:50%;transform:translate(-50%)}.mov-slider__thumb:hover .mov-slider__tooltip,.mov-slider__thumb--focused .mov-slider__tooltip,.mov-slider__thumb--active .mov-slider__tooltip{opacity:1}:host([vertical]) .mov-slider__tooltip{bottom:auto;inset-inline-start:var(--mov-slider-tooltip-offset);top:50%;transform:translateY(-50%)}.mov-slider__ticks{top:50%;pointer-events:none;height:8px;position:absolute;inset-inline:0}:host([vertical]) .mov-slider__ticks{top:0;bottom:0;width:8px;height:auto;inset-inline-start:50%}.mov-slider__tick{background:var(--theme-border-color);width:1px;height:8px;position:absolute;transform:translate(-50%)}:host([vertical]) .mov-slider__tick{width:8px;height:1px;transform:translateY(-50%)}.mov-slider__tick-label{color:var(--theme-text-color);opacity:.7;white-space:nowrap;font-size:12px;position:absolute;top:12px;transform:translate(-50%)}:host([vertical]) .mov-slider__tick-label{top:auto;inset-inline-start:12px;transform:translateY(-50%)}:host([size=small]){--mov-slider-track-height:4px;--mov-slider-thumb-size:14px}:host([size=large]){--mov-slider-track-height:10px;--mov-slider-thumb-size:22px}:host([disabled]){opacity:.6;pointer-events:none}:host([disabled]) .mov-slider__thumb{cursor:not-allowed;border-color:var(--theme-border-color);background:#f3f4f6}:host([invalid]) .mov-slider__progress{background:#ef4444}.mov-form-control__label{color:var(--theme-text-color);margin-bottom:.5rem;display:block}.mov-form-control__helper,.mov-form-control__error{margin-top:.5rem;font-size:14px}.mov-form-control__helper{color:var(--theme-text-color);opacity:.8}.mov-form-control__error{color:#ef4444}.mov-slider__live-region{clip:rect(0 0 0 0);border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}:host([show-ticks]){margin-left:5px;margin-right:5px;padding-bottom:15px}:host([filled]) .mov-slider__thumb{background:var(--mov-color-fill-loud);border-color:var(--mov-color-fill-loud)}",St=class extends st{static{this.styles=[Ae(G9)]}constructor(){super(),this.label="",this.helpText="",this.errorMessage="",this.min=0,this.max=100,this.step=1,this.value=0,this.dual=!1,this.vertical=!1,this.filled=!1,this.size="medium",this.disabled=!1,this.readonly=!1,this.invalid=!1,this.showTooltip=!1,this.showTicks=!1,this.tickStep=0,this.tickCount=0,this.focusedThumb=null,this.draggingThumb=null,this.activeDrag=null,this._handlePointerMove=this._handlePointerMove.bind(this),this._handlePointerUp=this._handlePointerUp.bind(this)}get values(){return Array.isArray(this.value)?this.value:[this.min,this.value]}getPercentage(e){return(e-this.min)/(this.max-this.min)*100}getValueFromPercentage(e){const n=this.min+e/100*(this.max-this.min);return this.step?Math.round(n/this.step)*this.step:n}getValueFromPointer(e,n,i){let a;return this.vertical?a=(i.bottom-n)/i.height*100:a=(e-i.left)/i.width*100,a=Math.max(0,Math.min(100,a)),this.getValueFromPercentage(a)}clampValue(e){let n=Math.max(this.min,Math.min(this.max,e));return this.step&&(n=Math.round(n/this.step)*this.step),Number(n.toFixed(10))}handleThumbPointerDown(e,n){this.disabled||this.readonly||!this.track||(e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),this.activeDrag={thumb:n,trackRect:this.track.getBoundingClientRect()},this.draggingThumb=n,document.addEventListener("pointermove",this._handlePointerMove),document.addEventListener("pointerup",this._handlePointerUp),document.addEventListener("pointercancel",this._handlePointerUp))}_handlePointerMove(e){if(!this.activeDrag||this.disabled||this.readonly)return;const{thumb:n,trackRect:i}=this.activeDrag,a=this.getValueFromPointer(e.clientX,e.clientY,i);if(this.dual){const s=this.values;if(n==="min"){const l=Math.min(a,s[1]-(this.step||1));this.updateValue([l,s[1]],"input")}else{const l=Math.max(a,s[0]+(this.step||1));this.updateValue([s[0],l],"input")}}else this.updateValue(a,"input")}_handlePointerUp(e){this.activeDrag&&(this.shadowRoot?.querySelector(".mov-slider__thumb--active")?.releasePointerCapture(e.pointerId),this.updateValue(this.value,"change"),this.activeDrag=null,this.draggingThumb=null,document.removeEventListener("pointermove",this._handlePointerMove),document.removeEventListener("pointerup",this._handlePointerUp),document.removeEventListener("pointercancel",this._handlePointerUp))}updateValue(e,n="change"){this.readonly||this.disabled||(this.dual&&Array.isArray(e)?(e=[this.clampValue(e[0]),this.clampValue(e[1])],e[0]>e[1]&&(e=[e[1],e[0]])):!this.dual&&typeof e=="number"&&(e=this.clampValue(e)),this.value=e,this.dispatchEvent(new CustomEvent(n,{bubbles:!0,composed:!0,detail:{value:e}})))}handleTrackClick(e){if(this.disabled||this.readonly||!this.track)return;const n=this.track.getBoundingClientRect(),i=this.getValueFromPointer(e.clientX,e.clientY,n);if(this.dual){const a=this.values;Math.abs(i-a[0])<Math.abs(i-a[1])?this.updateValue([i,a[1]]):this.updateValue([a[0],i])}else this.updateValue(i)}renderTicks(){if(!this.showTicks)return null;const e=new Set;e.add(this.min),e.add(this.max);let n=this.tickStep;if(this.tickCount>1&&(n=Math.round((this.max-this.min)/(this.tickCount-1))),n>0){const a=Math.floor((this.max-this.min)/n);if(a<=100)for(let s=1;s<=a;s++){const l=this.min+s*n;l<this.max&&e.add(Number(l.toFixed(10)))}}const i=Array.from(e).sort((a,s)=>a-s).map(a=>{const s=this.getPercentage(a),l=this.vertical?`bottom: ${s}%`:`inset-inline-start: ${s}%`;return ie`
        <div class="mov-slider__tick" style="${l}">
          <div class="mov-slider__tick-label">${a}</div>
        </div>
      `});return ie`<div class="mov-slider__ticks">${i}</div>`}renderThumb(e,n){const i=this.getPercentage(e),a=this.focusedThumb===n,s=this.draggingThumb===n,l=this.vertical?`bottom: ${i}%`:`inset-inline-start: ${i}%`;return ie`
      <div
        class="mov-slider__thumb ${a?"mov-slider__thumb--focused":""} ${s?"mov-slider__thumb--active":""}"
        style="${l}"
        @pointerdown=${d=>this.handleThumbPointerDown(d,n)}
      >
        ${this.showTooltip?ie`<div class="mov-slider__tooltip">${e}</div>`:""}
      </div>
    `}renderProgress(){const e=this.values;if(this.dual){const a=this.getPercentage(e[0]),s=this.getPercentage(e[1]),l=this.vertical?`bottom: ${a}%; height: ${s-a}%`:`left: ${a}%; width: ${s-a}%`;return ie`<div
        class="mov-slider__progress"
        style="${l}"
      ></div>`}const n=this.getPercentage(e[1]),i=this.vertical?`bottom: 0; height: ${n}%`:`left: 0; width: ${n}%`;return ie`<div
      class="mov-slider__progress"
      style="${i}"
    ></div>`}render(){const e=this.values;return ie`
      <div
        class="mov-slider"
        part="base"
      >
        ${this.label?ie`<label class="mov-form-control__label">${this.label}</label>`:""}
        <div
          class="mov-slider__container"
          @click=${this.handleTrackClick}
        >
          <div class="mov-slider__track">
            ${this.renderProgress()} ${this.renderTicks()}
            ${this.dual?ie`${this.renderThumb(e[0],"min")}${this.renderThumb(e[1],"max")}`:this.renderThumb(e[1],"single")}
          </div>
        </div>
        ${this.helpText&&!this.invalid?ie`<div class="mov-form-control__helper">${this.helpText}</div>`:""}
        ${this.invalid&&this.errorMessage?ie`<div class="mov-form-control__error">${this.errorMessage}</div>`:""}
      </div>
    `}};B([Y({type:String})],St.prototype,"label",void 0),B([Y({attribute:"help-text"})],St.prototype,"helpText",void 0),B([Y({attribute:"error-message"})],St.prototype,"errorMessage",void 0),B([Y({type:Number})],St.prototype,"min",void 0),B([Y({type:Number})],St.prototype,"max",void 0),B([Y({type:Number})],St.prototype,"step",void 0),B([Y({type:Object})],St.prototype,"value",void 0),B([Y({type:Boolean,reflect:!0})],St.prototype,"dual",void 0),B([Y({type:Boolean,reflect:!0})],St.prototype,"vertical",void 0),B([Y({type:Boolean,reflect:!0})],St.prototype,"filled",void 0),B([Y({reflect:!0})],St.prototype,"size",void 0),B([Y({type:Boolean,reflect:!0})],St.prototype,"disabled",void 0),B([Y({type:Boolean,reflect:!0})],St.prototype,"readonly",void 0),B([Y({type:Boolean,reflect:!0})],St.prototype,"invalid",void 0),B([Y({type:Boolean,attribute:"show-tooltip"})],St.prototype,"showTooltip",void 0),B([Y({type:Boolean,attribute:"show-ticks"})],St.prototype,"showTicks",void 0),B([Y({type:Number,attribute:"tick-step"})],St.prototype,"tickStep",void 0),B([Y({type:Number,attribute:"tick-count"})],St.prototype,"tickCount",void 0),B([Ut()],St.prototype,"focusedThumb",void 0),B([Ut()],St.prototype,"draggingThumb",void 0),B([On(".mov-slider__track")],St.prototype,"track",void 0),St=B([ft("mov-slider")],St);var W9=Zr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.BLANK_URL=t.relativeFirstCharacters=t.whitespaceEscapeCharsRegex=t.urlSchemeRegex=t.ctrlCharactersRegex=t.htmlCtrlEntityRegex=t.htmlEntitiesRegex=t.invalidProtocolRegex=void 0,t.invalidProtocolRegex=/^([^\w]*)(javascript|data|vbscript)/im,t.htmlEntitiesRegex=/&#(\w+)(^\w|;)?/g,t.htmlCtrlEntityRegex=/&(newline|tab);/gi,t.ctrlCharactersRegex=/[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim,t.urlSchemeRegex=/^.+(:|&colon;)/gim,t.whitespaceEscapeCharsRegex=/(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g,t.relativeFirstCharacters=[".","/"],t.BLANK_URL="about:blank"})),U9=Zr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.sanitizeUrl=l;var e=W9();function n(d){return e.relativeFirstCharacters.indexOf(d[0])>-1}function i(d){return d.replace(e.ctrlCharactersRegex,"").replace(e.htmlEntitiesRegex,function(u,h){return String.fromCharCode(h)})}function a(d){return URL.canParse(d)}function s(d){try{return decodeURIComponent(d)}catch{return d}}function l(d){if(!d)return e.BLANK_URL;var u,h=s(d.trim());do h=i(h).replace(e.htmlCtrlEntityRegex,"").replace(e.ctrlCharactersRegex,"").replace(e.whitespaceEscapeCharsRegex,"").trim(),h=s(h),u=h.match(e.ctrlCharactersRegex)||h.match(e.htmlEntitiesRegex)||h.match(e.htmlCtrlEntityRegex)||h.match(e.whitespaceEscapeCharsRegex);while(u&&u.length>0);var p=h;if(!p)return e.BLANK_URL;if(n(p))return p;var m=p.trimStart(),v=m.match(e.urlSchemeRegex);if(!v)return p;var y=v[0].toLowerCase().trim();if(e.invalidProtocolRegex.test(y))return e.BLANK_URL;var g=m.replace(/\\/g,"/");if(y==="mailto:"||y.includes("://"))return g;if(y==="http:"||y==="https:"){if(!a(g))return e.BLANK_URL;var M=new URL(g);return M.protocol=M.protocol.toLowerCase(),M.hostname=M.hostname.toLowerCase(),M.toString()}return g}})),V9=Zr(((t,e,n)=>{var i;(function(a,s){typeof i=="function"&&i.amd?i([],s):typeof t<"u"?s():(s(),a.FileSaver={})})(n,function(){"use strict";function a(m,v){return typeof v>"u"?v={autoBom:!1}:typeof v!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),v={autoBom:!v}),v.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(m.type)?new Blob(["\uFEFF",m],{type:m.type}):m}function s(m,v,y){var g=new XMLHttpRequest;g.open("GET",m),g.responseType="blob",g.onload=function(){p(g.response,v,y)},g.onerror=function(){console.error("could not download file")},g.send()}function l(m){var v=new XMLHttpRequest;v.open("HEAD",m,!1);try{v.send()}catch{}return 200<=v.status&&299>=v.status}function d(m){try{m.dispatchEvent(new MouseEvent("click"))}catch{var v=document.createEvent("MouseEvents");v.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),m.dispatchEvent(v)}}var u=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof global=="object"&&global.global===global?global:void 0,h=u.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),p=u.saveAs||(typeof window!="object"||window!==u?function(){}:"download"in HTMLAnchorElement.prototype&&!h?function(m,v,y){var g=u.URL||u.webkitURL,M=document.createElement("a");v=v||m.name||"download",M.download=v,M.rel="noopener",typeof m=="string"?(M.href=m,M.origin===location.origin?d(M):l(M.href)?s(m,v,y):d(M,M.target="_blank")):(M.href=g.createObjectURL(m),setTimeout(function(){g.revokeObjectURL(M.href)},4e4),setTimeout(function(){d(M)},0))}:"msSaveOrOpenBlob"in navigator?function(m,v,y){if(v=v||m.name||"download",typeof m!="string")navigator.msSaveOrOpenBlob(a(m,y),v);else if(l(m))s(m,v,y);else{var g=document.createElement("a");g.href=m,g.target="_blank",setTimeout(function(){d(g)})}}:function(m,v,y,g){if(g=g||open("","_blank"),g&&(g.document.title=g.document.body.innerText="downloading..."),typeof m=="string")return s(m,v,y);var M=m.type==="application/octet-stream",S=/constructor/i.test(u.HTMLElement)||u.safari,w=/CriOS\/[\d]+/.test(navigator.userAgent);if((w||M&&S||h)&&typeof FileReader<"u"){var E=new FileReader;E.onloadend=function(){var R=E.result;R=w?R:R.replace(/^data:[^;]*;/,"data:attachment/file;"),g?g.location.href=R:location=R,g=null},E.readAsDataURL(m)}else{var A=u.URL||u.webkitURL,T=A.createObjectURL(m);g?g.location=T:location.href=T,g=null,setTimeout(function(){A.revokeObjectURL(T)},4e4)}});u.saveAs=p.saveAs=p,typeof e<"u"&&(e.exports=p)})})),Z9=Zr(((t,e)=>{var n;(function(i){typeof t=="object"&&typeof e<"u"?e.exports=i():typeof n=="function"&&n.amd?n([],i):(typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:this).JSZip=i()})(function(){return(function i(a,s,l){function d(p,m){if(!s[p]){if(!a[p]){var v=typeof require=="function"&&require;if(!m&&v)return v(p,!0);if(u)return u(p,!0);var y=new Error("Cannot find module '"+p+"'");throw y.code="MODULE_NOT_FOUND",y}var g=s[p]={exports:{}};a[p][0].call(g.exports,function(M){return d(a[p][1][M]||M)},g,g.exports,i,a,s,l)}return s[p].exports}for(var u=typeof require=="function"&&require,h=0;h<l.length;h++)d(l[h]);return d})({1:[function(i,a,s){"use strict";var l=i("./utils"),d=i("./support"),u="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";s.encode=function(h){for(var p,m,v,y,g,M,S,w=[],E=0,A=h.length,T=A,R=l.getTypeOf(h)!=="string";E<h.length;)T=A-E,v=R?(p=h[E++],m=E<A?h[E++]:0,E<A?h[E++]:0):(p=h.charCodeAt(E++),m=E<A?h.charCodeAt(E++):0,E<A?h.charCodeAt(E++):0),y=p>>2,g=(3&p)<<4|m>>4,M=1<T?(15&m)<<2|v>>6:64,S=2<T?63&v:64,w.push(u.charAt(y)+u.charAt(g)+u.charAt(M)+u.charAt(S));return w.join("")},s.decode=function(h){var p,m,v,y,g,M,S=0,w=0,E="data:";if(h.substr(0,E.length)===E)throw new Error("Invalid base64 input, it looks like a data url.");var A,T=3*(h=h.replace(/[^A-Za-z0-9\+\/\=]/g,"")).length/4;if(h.charAt(h.length-1)===u.charAt(64)&&T--,h.charAt(h.length-2)===u.charAt(64)&&T--,T%1!=0)throw new Error("Invalid base64 input, bad content length.");for(A=d.uint8array?new Uint8Array(0|T):new Array(0|T);S<h.length;)p=u.indexOf(h.charAt(S++))<<2|(y=u.indexOf(h.charAt(S++)))>>4,m=(15&y)<<4|(g=u.indexOf(h.charAt(S++)))>>2,v=(3&g)<<6|(M=u.indexOf(h.charAt(S++))),A[w++]=p,g!==64&&(A[w++]=m),M!==64&&(A[w++]=v);return A}},{"./support":30,"./utils":32}],2:[function(i,a,s){"use strict";var l=i("./external"),d=i("./stream/DataWorker"),u=i("./stream/Crc32Probe"),h=i("./stream/DataLengthProbe");function p(m,v,y,g,M){this.compressedSize=m,this.uncompressedSize=v,this.crc32=y,this.compression=g,this.compressedContent=M}p.prototype={getContentWorker:function(){var m=new d(l.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new h("data_length")),v=this;return m.on("end",function(){if(this.streamInfo.data_length!==v.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),m},getCompressedWorker:function(){return new d(l.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},p.createWorkerFrom=function(m,v,y){return m.pipe(new u).pipe(new h("uncompressedSize")).pipe(v.compressWorker(y)).pipe(new h("compressedSize")).withStreamInfo("compression",v)},a.exports=p},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(i,a,s){"use strict";var l=i("./stream/GenericWorker");s.STORE={magic:"\0\0",compressWorker:function(d){return new l("STORE compression")},uncompressWorker:function(){return new l("STORE decompression")}},s.DEFLATE=i("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(i,a,s){"use strict";var l=i("./utils"),d=(function(){for(var u,h=[],p=0;p<256;p++){u=p;for(var m=0;m<8;m++)u=1&u?3988292384^u>>>1:u>>>1;h[p]=u}return h})();a.exports=function(u,h){return u!==void 0&&u.length?l.getTypeOf(u)!=="string"?(function(p,m,v,y){var g=d,M=y+v;p^=-1;for(var S=y;S<M;S++)p=p>>>8^g[255&(p^m[S])];return-1^p})(0|h,u,u.length,0):(function(p,m,v,y){var g=d,M=y+v;p^=-1;for(var S=y;S<M;S++)p=p>>>8^g[255&(p^m.charCodeAt(S))];return-1^p})(0|h,u,u.length,0):0}},{"./utils":32}],5:[function(i,a,s){"use strict";s.base64=!1,s.binary=!1,s.dir=!1,s.createFolders=!0,s.date=null,s.compression=null,s.compressionOptions=null,s.comment=null,s.unixPermissions=null,s.dosPermissions=null},{}],6:[function(i,a,s){"use strict";var l=null;l=typeof Promise<"u"?Promise:i("lie"),a.exports={Promise:l}},{lie:37}],7:[function(i,a,s){"use strict";var l=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",d=i("pako"),u=i("./utils"),h=i("./stream/GenericWorker"),p=l?"uint8array":"array";function m(v,y){h.call(this,"FlateWorker/"+v),this._pako=null,this._pakoAction=v,this._pakoOptions=y,this.meta={}}s.magic="\b\0",u.inherits(m,h),m.prototype.processChunk=function(v){this.meta=v.meta,this._pako===null&&this._createPako(),this._pako.push(u.transformTo(p,v.data),!1)},m.prototype.flush=function(){h.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},m.prototype.cleanUp=function(){h.prototype.cleanUp.call(this),this._pako=null},m.prototype._createPako=function(){this._pako=new d[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var v=this;this._pako.onData=function(y){v.push({data:y,meta:v.meta})}},s.compressWorker=function(v){return new m("Deflate",v)},s.uncompressWorker=function(){return new m("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(i,a,s){"use strict";function l(g,M){var S,w="";for(S=0;S<M;S++)w+=String.fromCharCode(255&g),g>>>=8;return w}function d(g,M,S,w,E,A){var T,R,D=g.file,X=g.compression,V=A!==p.utf8encode,se=u.transformTo("string",A(D.name)),F=u.transformTo("string",p.utf8encode(D.name)),we=D.comment,Ee=u.transformTo("string",A(we)),$=u.transformTo("string",p.utf8encode(we)),Q=F.length!==D.name.length,k=$.length!==we.length,re="",Pe="",ce="",De=D.dir,de=D.date,Me={crc32:0,compressedSize:0,uncompressedSize:0};M&&!S||(Me.crc32=g.crc32,Me.compressedSize=g.compressedSize,Me.uncompressedSize=g.uncompressedSize);var j=0;M&&(j|=8),V||!Q&&!k||(j|=2048);var U=0,be=0;De&&(U|=16),E==="UNIX"?(be=798,U|=(function(me,bt){var mt=me;return me||(mt=bt?16893:33204),(65535&mt)<<16})(D.unixPermissions,De)):(be=20,U|=(function(me){return 63&(me||0)})(D.dosPermissions)),T=de.getUTCHours(),T<<=6,T|=de.getUTCMinutes(),T<<=5,T|=de.getUTCSeconds()/2,R=de.getUTCFullYear()-1980,R<<=4,R|=de.getUTCMonth()+1,R<<=5,R|=de.getUTCDate(),Q&&(Pe=l(1,1)+l(m(se),4)+F,re+="up"+l(Pe.length,2)+Pe),k&&(ce=l(1,1)+l(m(Ee),4)+$,re+="uc"+l(ce.length,2)+ce);var ve="";return ve+=`
\0`,ve+=l(j,2),ve+=X.magic,ve+=l(T,2),ve+=l(R,2),ve+=l(Me.crc32,4),ve+=l(Me.compressedSize,4),ve+=l(Me.uncompressedSize,4),ve+=l(se.length,2),ve+=l(re.length,2),{fileRecord:v.LOCAL_FILE_HEADER+ve+se+re,dirRecord:v.CENTRAL_FILE_HEADER+l(be,2)+ve+l(Ee.length,2)+"\0\0\0\0"+l(U,4)+l(w,4)+se+re+Ee}}var u=i("../utils"),h=i("../stream/GenericWorker"),p=i("../utf8"),m=i("../crc32"),v=i("../signature");function y(g,M,S,w){h.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=M,this.zipPlatform=S,this.encodeFileName=w,this.streamFiles=g,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}u.inherits(y,h),y.prototype.push=function(g){var M=g.meta.percent||0,S=this.entriesCount,w=this._sources.length;this.accumulate?this.contentBuffer.push(g):(this.bytesWritten+=g.data.length,h.prototype.push.call(this,{data:g.data,meta:{currentFile:this.currentFile,percent:S?(M+100*(S-w-1))/S:100}}))},y.prototype.openedSource=function(g){this.currentSourceOffset=this.bytesWritten,this.currentFile=g.file.name;var M=this.streamFiles&&!g.file.dir;if(M){var S=d(g,M,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:S.fileRecord,meta:{percent:0}})}else this.accumulate=!0},y.prototype.closedSource=function(g){this.accumulate=!1;var M=this.streamFiles&&!g.file.dir,S=d(g,M,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(S.dirRecord),M)this.push({data:(function(w){return v.DATA_DESCRIPTOR+l(w.crc32,4)+l(w.compressedSize,4)+l(w.uncompressedSize,4)})(g),meta:{percent:100}});else for(this.push({data:S.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},y.prototype.flush=function(){for(var g=this.bytesWritten,M=0;M<this.dirRecords.length;M++)this.push({data:this.dirRecords[M],meta:{percent:100}});var S=this.bytesWritten-g,w=(function(E,A,T,R,D){var X=u.transformTo("string",D(R));return v.CENTRAL_DIRECTORY_END+"\0\0\0\0"+l(E,2)+l(E,2)+l(A,4)+l(T,4)+l(X.length,2)+X})(this.dirRecords.length,S,g,this.zipComment,this.encodeFileName);this.push({data:w,meta:{percent:100}})},y.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},y.prototype.registerPrevious=function(g){this._sources.push(g);var M=this;return g.on("data",function(S){M.processChunk(S)}),g.on("end",function(){M.closedSource(M.previous.streamInfo),M._sources.length?M.prepareNextSource():M.end()}),g.on("error",function(S){M.error(S)}),this},y.prototype.resume=function(){return!!h.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},y.prototype.error=function(g){var M=this._sources;if(!h.prototype.error.call(this,g))return!1;for(var S=0;S<M.length;S++)try{M[S].error(g)}catch{}return!0},y.prototype.lock=function(){h.prototype.lock.call(this);for(var g=this._sources,M=0;M<g.length;M++)g[M].lock()},a.exports=y},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(i,a,s){"use strict";var l=i("../compressions"),d=i("./ZipFileWorker");s.generateWorker=function(u,h,p){var m=new d(h.streamFiles,p,h.platform,h.encodeFileName),v=0;try{u.forEach(function(y,g){v++;var M=(function(A,T){var R=A||T,D=l[R];if(!D)throw new Error(R+" is not a valid compression method !");return D})(g.options.compression,h.compression),S=g.options.compressionOptions||h.compressionOptions||{},w=g.dir,E=g.date;g._compressWorker(M,S).withStreamInfo("file",{name:y,dir:w,date:E,comment:g.comment||"",unixPermissions:g.unixPermissions,dosPermissions:g.dosPermissions}).pipe(m)}),m.entriesCount=v}catch(y){m.error(y)}return m}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(i,a,s){"use strict";function l(){if(!(this instanceof l))return new l;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var d=new l;for(var u in this)typeof this[u]!="function"&&(d[u]=this[u]);return d}}(l.prototype=i("./object")).loadAsync=i("./load"),l.support=i("./support"),l.defaults=i("./defaults"),l.version="3.9.1",l.loadAsync=function(d,u){return new l().loadAsync(d,u)},l.external=i("./external"),a.exports=l},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(i,a,s){"use strict";var l=i("./utils"),d=i("./external"),u=i("./utf8"),h=i("./zipEntries"),p=i("./stream/Crc32Probe"),m=i("./nodejsUtils");function v(y){return new d.Promise(function(g,M){var S=y.decompressed.getContentWorker().pipe(new p);S.on("error",function(w){M(w)}).on("end",function(){S.streamInfo.crc32!==y.decompressed.crc32?M(new Error("Corrupted zip : CRC32 mismatch")):g()}).resume()})}a.exports=function(y,g){var M=this;return g=l.extend(g||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:u.utf8decode}),m.isNode&&m.isStream(y)?d.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):l.prepareContent("the loaded zip file",y,!0,g.optimizedBinaryString,g.base64).then(function(S){var w=new h(g);return w.load(S),w}).then(function(S){var w=[d.Promise.resolve(S)],E=S.files;if(g.checkCRC32)for(var A=0;A<E.length;A++)w.push(v(E[A]));return d.Promise.all(w)}).then(function(S){for(var w=S.shift(),E=w.files,A=0;A<E.length;A++){var T=E[A],R=T.fileNameStr,D=l.resolve(T.fileNameStr);M.file(D,T.decompressed,{binary:!0,optimizedBinaryString:!0,date:T.date,dir:T.dir,comment:T.fileCommentStr.length?T.fileCommentStr:null,unixPermissions:T.unixPermissions,dosPermissions:T.dosPermissions,createFolders:g.createFolders}),T.dir||(M.file(D).unsafeOriginalName=R)}return w.zipComment.length&&(M.comment=w.zipComment),M})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(i,a,s){"use strict";var l=i("../utils"),d=i("../stream/GenericWorker");function u(h,p){d.call(this,"Nodejs stream input adapter for "+h),this._upstreamEnded=!1,this._bindStream(p)}l.inherits(u,d),u.prototype._bindStream=function(h){var p=this;(this._stream=h).pause(),h.on("data",function(m){p.push({data:m,meta:{percent:0}})}).on("error",function(m){p.isPaused?this.generatedError=m:p.error(m)}).on("end",function(){p.isPaused?p._upstreamEnded=!0:p.end()})},u.prototype.pause=function(){return!!d.prototype.pause.call(this)&&(this._stream.pause(),!0)},u.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},a.exports=u},{"../stream/GenericWorker":28,"../utils":32}],13:[function(i,a,s){"use strict";var l=i("readable-stream").Readable;function d(u,h,p){l.call(this,h),this._helper=u;var m=this;u.on("data",function(v,y){m.push(v)||m._helper.pause(),p&&p(y)}).on("error",function(v){m.emit("error",v)}).on("end",function(){m.push(null)})}i("../utils").inherits(d,l),d.prototype._read=function(){this._helper.resume()},a.exports=d},{"../utils":32,"readable-stream":16}],14:[function(i,a,s){"use strict";a.exports={isNode:typeof Buffer<"u",newBufferFrom:function(l,d){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(l,d);if(typeof l=="number")throw new Error('The "data" argument must not be a number');return new Buffer(l,d)},allocBuffer:function(l){if(Buffer.alloc)return Buffer.alloc(l);var d=new Buffer(l);return d.fill(0),d},isBuffer:function(l){return Buffer.isBuffer(l)},isStream:function(l){return l&&typeof l.on=="function"&&typeof l.pause=="function"&&typeof l.resume=="function"}}},{}],15:[function(i,a,s){"use strict";function l(R,D,X){var V,se=u.getTypeOf(D),F=u.extend(X||{},m);F.date=F.date||new Date,F.compression!==null&&(F.compression=F.compression.toUpperCase()),typeof F.unixPermissions=="string"&&(F.unixPermissions=parseInt(F.unixPermissions,8)),F.unixPermissions&&16384&F.unixPermissions&&(F.dir=!0),F.dosPermissions&&16&F.dosPermissions&&(F.dir=!0),F.dir&&(R=E(R)),F.createFolders&&(V=w(R))&&A.call(this,V,!0);var we=se==="string"&&F.binary===!1&&F.base64===!1;X&&X.binary!==void 0||(F.binary=!we),(D instanceof v&&D.uncompressedSize===0||F.dir||!D||D.length===0)&&(F.base64=!1,F.binary=!0,D="",F.compression="STORE",se="string");var Ee=null;Ee=D instanceof v||D instanceof h?D:M.isNode&&M.isStream(D)?new S(R,D):u.prepareContent(R,D,F.binary,F.optimizedBinaryString,F.base64);var $=new y(R,Ee,F);this.files[R]=$}var d=i("./utf8"),u=i("./utils"),h=i("./stream/GenericWorker"),p=i("./stream/StreamHelper"),m=i("./defaults"),v=i("./compressedObject"),y=i("./zipObject"),g=i("./generate"),M=i("./nodejsUtils"),S=i("./nodejs/NodejsStreamInputAdapter"),w=function(R){R.slice(-1)==="/"&&(R=R.substring(0,R.length-1));var D=R.lastIndexOf("/");return 0<D?R.substring(0,D):""},E=function(R){return R.slice(-1)!=="/"&&(R+="/"),R},A=function(R,D){return D=D!==void 0?D:m.createFolders,R=E(R),this.files[R]||l.call(this,R,null,{dir:!0,createFolders:D}),this.files[R]};function T(R){return Object.prototype.toString.call(R)==="[object RegExp]"}a.exports={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(R){var D,X,V;for(D in this.files)V=this.files[D],(X=D.slice(this.root.length,D.length))&&D.slice(0,this.root.length)===this.root&&R(X,V)},filter:function(R){var D=[];return this.forEach(function(X,V){R(X,V)&&D.push(V)}),D},file:function(R,D,X){if(arguments.length!==1)return R=this.root+R,l.call(this,R,D,X),this;if(T(R)){var V=R;return this.filter(function(F,we){return!we.dir&&V.test(F)})}var se=this.files[this.root+R];return se&&!se.dir?se:null},folder:function(R){if(!R)return this;if(T(R))return this.filter(function(se,F){return F.dir&&R.test(se)});var D=this.root+R,X=A.call(this,D),V=this.clone();return V.root=X.name,V},remove:function(R){R=this.root+R;var D=this.files[R];if(D||(R.slice(-1)!=="/"&&(R+="/"),D=this.files[R]),D&&!D.dir)delete this.files[R];else for(var X=this.filter(function(se,F){return F.name.slice(0,R.length)===R}),V=0;V<X.length;V++)delete this.files[X[V].name];return this},generate:function(R){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(R){var D,X={};try{if((X=u.extend(R||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:d.utf8encode})).type=X.type.toLowerCase(),X.compression=X.compression.toUpperCase(),X.type==="binarystring"&&(X.type="string"),!X.type)throw new Error("No output type specified.");u.checkSupport(X.type),X.platform!=="darwin"&&X.platform!=="freebsd"&&X.platform!=="linux"&&X.platform!=="sunos"||(X.platform="UNIX"),X.platform==="win32"&&(X.platform="DOS");var V=X.comment||this.comment||"";D=g.generateWorker(this,X,V)}catch(se){(D=new h("error")).error(se)}return new p(D,X.type||"string",X.mimeType)},generateAsync:function(R,D){return this.generateInternalStream(R).accumulate(D)},generateNodeStream:function(R,D){return(R=R||{}).type||(R.type="nodebuffer"),this.generateInternalStream(R).toNodejsStream(D)}}},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(i,a,s){a.exports=i("stream")},{stream:void 0}],17:[function(i,a,s){"use strict";var l=i("./DataReader");function d(u){l.call(this,u);for(var h=0;h<this.data.length;h++)u[h]=255&u[h]}i("../utils").inherits(d,l),d.prototype.byteAt=function(u){return this.data[this.zero+u]},d.prototype.lastIndexOfSignature=function(u){for(var h=u.charCodeAt(0),p=u.charCodeAt(1),m=u.charCodeAt(2),v=u.charCodeAt(3),y=this.length-4;0<=y;--y)if(this.data[y]===h&&this.data[y+1]===p&&this.data[y+2]===m&&this.data[y+3]===v)return y-this.zero;return-1},d.prototype.readAndCheckSignature=function(u){var h=u.charCodeAt(0),p=u.charCodeAt(1),m=u.charCodeAt(2),v=u.charCodeAt(3),y=this.readData(4);return h===y[0]&&p===y[1]&&m===y[2]&&v===y[3]},d.prototype.readData=function(u){if(this.checkOffset(u),u===0)return[];var h=this.data.slice(this.zero+this.index,this.zero+this.index+u);return this.index+=u,h},a.exports=d},{"../utils":32,"./DataReader":18}],18:[function(i,a,s){"use strict";var l=i("../utils");function d(u){this.data=u,this.length=u.length,this.index=0,this.zero=0}d.prototype={checkOffset:function(u){this.checkIndex(this.index+u)},checkIndex:function(u){if(this.length<this.zero+u||u<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+u+"). Corrupted zip ?")},setIndex:function(u){this.checkIndex(u),this.index=u},skip:function(u){this.setIndex(this.index+u)},byteAt:function(u){},readInt:function(u){var h,p=0;for(this.checkOffset(u),h=this.index+u-1;h>=this.index;h--)p=(p<<8)+this.byteAt(h);return this.index+=u,p},readString:function(u){return l.transformTo("string",this.readData(u))},readData:function(u){},lastIndexOfSignature:function(u){},readAndCheckSignature:function(u){},readDate:function(){var u=this.readInt(4);return new Date(Date.UTC(1980+(u>>25&127),(u>>21&15)-1,u>>16&31,u>>11&31,u>>5&63,(31&u)<<1))}},a.exports=d},{"../utils":32}],19:[function(i,a,s){"use strict";var l=i("./Uint8ArrayReader");function d(u){l.call(this,u)}i("../utils").inherits(d,l),d.prototype.readData=function(u){this.checkOffset(u);var h=this.data.slice(this.zero+this.index,this.zero+this.index+u);return this.index+=u,h},a.exports=d},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(i,a,s){"use strict";var l=i("./DataReader");function d(u){l.call(this,u)}i("../utils").inherits(d,l),d.prototype.byteAt=function(u){return this.data.charCodeAt(this.zero+u)},d.prototype.lastIndexOfSignature=function(u){return this.data.lastIndexOf(u)-this.zero},d.prototype.readAndCheckSignature=function(u){return u===this.readData(4)},d.prototype.readData=function(u){this.checkOffset(u);var h=this.data.slice(this.zero+this.index,this.zero+this.index+u);return this.index+=u,h},a.exports=d},{"../utils":32,"./DataReader":18}],21:[function(i,a,s){"use strict";var l=i("./ArrayReader");function d(u){l.call(this,u)}i("../utils").inherits(d,l),d.prototype.readData=function(u){if(this.checkOffset(u),u===0)return new Uint8Array(0);var h=this.data.subarray(this.zero+this.index,this.zero+this.index+u);return this.index+=u,h},a.exports=d},{"../utils":32,"./ArrayReader":17}],22:[function(i,a,s){"use strict";var l=i("../utils"),d=i("../support"),u=i("./ArrayReader"),h=i("./StringReader"),p=i("./NodeBufferReader"),m=i("./Uint8ArrayReader");a.exports=function(v){var y=l.getTypeOf(v);return l.checkSupport(y),y!=="string"||d.uint8array?y==="nodebuffer"?new p(v):d.uint8array?new m(l.transformTo("uint8array",v)):new u(l.transformTo("array",v)):new h(v)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(i,a,s){"use strict";s.LOCAL_FILE_HEADER="PK",s.CENTRAL_FILE_HEADER="PK",s.CENTRAL_DIRECTORY_END="PK",s.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",s.ZIP64_CENTRAL_DIRECTORY_END="PK",s.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(i,a,s){"use strict";var l=i("./GenericWorker"),d=i("../utils");function u(h){l.call(this,"ConvertWorker to "+h),this.destType=h}d.inherits(u,l),u.prototype.processChunk=function(h){this.push({data:d.transformTo(this.destType,h.data),meta:h.meta})},a.exports=u},{"../utils":32,"./GenericWorker":28}],25:[function(i,a,s){"use strict";var l=i("./GenericWorker"),d=i("../crc32");function u(){l.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}i("../utils").inherits(u,l),u.prototype.processChunk=function(h){this.streamInfo.crc32=d(h.data,this.streamInfo.crc32||0),this.push(h)},a.exports=u},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(i,a,s){"use strict";var l=i("../utils"),d=i("./GenericWorker");function u(h){d.call(this,"DataLengthProbe for "+h),this.propName=h,this.withStreamInfo(h,0)}l.inherits(u,d),u.prototype.processChunk=function(h){if(h){var p=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=p+h.data.length}d.prototype.processChunk.call(this,h)},a.exports=u},{"../utils":32,"./GenericWorker":28}],27:[function(i,a,s){"use strict";var l=i("../utils"),d=i("./GenericWorker");function u(h){d.call(this,"DataWorker");var p=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,h.then(function(m){p.dataIsReady=!0,p.data=m,p.max=m&&m.length||0,p.type=l.getTypeOf(m),p.isPaused||p._tickAndRepeat()},function(m){p.error(m)})}l.inherits(u,d),u.prototype.cleanUp=function(){d.prototype.cleanUp.call(this),this.data=null},u.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,l.delay(this._tickAndRepeat,[],this)),!0)},u.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(l.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},u.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var h=null,p=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":h=this.data.substring(this.index,p);break;case"uint8array":h=this.data.subarray(this.index,p);break;case"array":case"nodebuffer":h=this.data.slice(this.index,p)}return this.index=p,this.push({data:h,meta:{percent:this.max?this.index/this.max*100:0}})},a.exports=u},{"../utils":32,"./GenericWorker":28}],28:[function(i,a,s){"use strict";function l(d){this.name=d||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}l.prototype={push:function(d){this.emit("data",d)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(d){this.emit("error",d)}return!0},error:function(d){return!this.isFinished&&(this.isPaused?this.generatedError=d:(this.isFinished=!0,this.emit("error",d),this.previous&&this.previous.error(d),this.cleanUp()),!0)},on:function(d,u){return this._listeners[d].push(u),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(d,u){if(this._listeners[d])for(var h=0;h<this._listeners[d].length;h++)this._listeners[d][h].call(this,u)},pipe:function(d){return d.registerPrevious(this)},registerPrevious:function(d){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=d.streamInfo,this.mergeStreamInfo(),this.previous=d;var u=this;return d.on("data",function(h){u.processChunk(h)}),d.on("end",function(){u.end()}),d.on("error",function(h){u.error(h)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var d=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),d=!0),this.previous&&this.previous.resume(),!d},flush:function(){},processChunk:function(d){this.push(d)},withStreamInfo:function(d,u){return this.extraStreamInfo[d]=u,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var d in this.extraStreamInfo)this.extraStreamInfo.hasOwnProperty(d)&&(this.streamInfo[d]=this.extraStreamInfo[d])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var d="Worker "+this.name;return this.previous?this.previous+" -> "+d:d}},a.exports=l},{}],29:[function(i,a,s){"use strict";var l=i("../utils"),d=i("./ConvertWorker"),u=i("./GenericWorker"),h=i("../base64"),p=i("../support"),m=i("../external"),v=null;if(p.nodestream)try{v=i("../nodejs/NodejsStreamOutputAdapter")}catch{}function y(M,S){return new m.Promise(function(w,E){var A=[],T=M._internalType,R=M._outputType,D=M._mimeType;M.on("data",function(X,V){A.push(X),S&&S(V)}).on("error",function(X){A=[],E(X)}).on("end",function(){try{w((function(X,V,se){switch(X){case"blob":return l.newBlob(l.transformTo("arraybuffer",V),se);case"base64":return h.encode(V);default:return l.transformTo(X,V)}})(R,(function(X,V){var se,F=0,we=null,Ee=0;for(se=0;se<V.length;se++)Ee+=V[se].length;switch(X){case"string":return V.join("");case"array":return Array.prototype.concat.apply([],V);case"uint8array":for(we=new Uint8Array(Ee),se=0;se<V.length;se++)we.set(V[se],F),F+=V[se].length;return we;case"nodebuffer":return Buffer.concat(V);default:throw new Error("concat : unsupported type '"+X+"'")}})(T,A),D))}catch(X){E(X)}A=[]}).resume()})}function g(M,S,w){var E=S;switch(S){case"blob":case"arraybuffer":E="uint8array";break;case"base64":E="string"}try{this._internalType=E,this._outputType=S,this._mimeType=w,l.checkSupport(E),this._worker=M.pipe(new d(E)),M.lock()}catch(A){this._worker=new u("error"),this._worker.error(A)}}g.prototype={accumulate:function(M){return y(this,M)},on:function(M,S){var w=this;return M==="data"?this._worker.on(M,function(E){S.call(w,E.data,E.meta)}):this._worker.on(M,function(){l.delay(S,arguments,w)}),this},resume:function(){return l.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(M){if(l.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new v(this,{objectMode:this._outputType!=="nodebuffer"},M)}},a.exports=g},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(i,a,s){"use strict";if(s.base64=!0,s.array=!0,s.string=!0,s.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",s.nodebuffer=typeof Buffer<"u",s.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")s.blob=!1;else{var l=new ArrayBuffer(0);try{s.blob=new Blob([l],{type:"application/zip"}).size===0}catch{try{var d=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);d.append(l),s.blob=d.getBlob("application/zip").size===0}catch{s.blob=!1}}}try{s.nodestream=!!i("readable-stream").Readable}catch{s.nodestream=!1}},{"readable-stream":16}],31:[function(i,a,s){"use strict";for(var l=i("./utils"),d=i("./support"),u=i("./nodejsUtils"),h=i("./stream/GenericWorker"),p=new Array(256),m=0;m<256;m++)p[m]=252<=m?6:248<=m?5:240<=m?4:224<=m?3:192<=m?2:1;p[254]=p[254]=1;function v(){h.call(this,"utf-8 decode"),this.leftOver=null}function y(){h.call(this,"utf-8 encode")}s.utf8encode=function(g){return d.nodebuffer?u.newBufferFrom(g,"utf-8"):(function(M){var S,w,E,A,T,R=M.length,D=0;for(A=0;A<R;A++)(64512&(w=M.charCodeAt(A)))==55296&&A+1<R&&(64512&(E=M.charCodeAt(A+1)))==56320&&(w=65536+(w-55296<<10)+(E-56320),A++),D+=w<128?1:w<2048?2:w<65536?3:4;for(S=d.uint8array?new Uint8Array(D):new Array(D),A=T=0;T<D;A++)(64512&(w=M.charCodeAt(A)))==55296&&A+1<R&&(64512&(E=M.charCodeAt(A+1)))==56320&&(w=65536+(w-55296<<10)+(E-56320),A++),w<128?S[T++]=w:(w<2048?S[T++]=192|w>>>6:(w<65536?S[T++]=224|w>>>12:(S[T++]=240|w>>>18,S[T++]=128|w>>>12&63),S[T++]=128|w>>>6&63),S[T++]=128|63&w);return S})(g)},s.utf8decode=function(g){return d.nodebuffer?l.transformTo("nodebuffer",g).toString("utf-8"):(function(M){var S,w,E,A,T=M.length,R=new Array(2*T);for(S=w=0;S<T;)if((E=M[S++])<128)R[w++]=E;else if(4<(A=p[E]))R[w++]=65533,S+=A-1;else{for(E&=A===2?31:A===3?15:7;1<A&&S<T;)E=E<<6|63&M[S++],A--;1<A?R[w++]=65533:E<65536?R[w++]=E:(E-=65536,R[w++]=55296|E>>10&1023,R[w++]=56320|1023&E)}return R.length!==w&&(R.subarray?R=R.subarray(0,w):R.length=w),l.applyFromCharCode(R)})(g=l.transformTo(d.uint8array?"uint8array":"array",g))},l.inherits(v,h),v.prototype.processChunk=function(g){var M=l.transformTo(d.uint8array?"uint8array":"array",g.data);if(this.leftOver&&this.leftOver.length){if(d.uint8array){var S=M;(M=new Uint8Array(S.length+this.leftOver.length)).set(this.leftOver,0),M.set(S,this.leftOver.length)}else M=this.leftOver.concat(M);this.leftOver=null}var w=(function(A,T){var R;for((T=T||A.length)>A.length&&(T=A.length),R=T-1;0<=R&&(192&A[R])==128;)R--;return R<0||R===0?T:R+p[A[R]]>T?R:T})(M),E=M;w!==M.length&&(d.uint8array?(E=M.subarray(0,w),this.leftOver=M.subarray(w,M.length)):(E=M.slice(0,w),this.leftOver=M.slice(w,M.length))),this.push({data:s.utf8decode(E),meta:g.meta})},v.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=v,l.inherits(y,h),y.prototype.processChunk=function(g){this.push({data:s.utf8encode(g.data),meta:g.meta})},s.Utf8EncodeWorker=y},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(i,a,s){"use strict";var l=i("./support"),d=i("./base64"),u=i("./nodejsUtils"),h=i("set-immediate-shim"),p=i("./external");function m(w){return w}function v(w,E){for(var A=0;A<w.length;++A)E[A]=255&w.charCodeAt(A);return E}s.newBlob=function(w,E){s.checkSupport("blob");try{return new Blob([w],{type:E})}catch{try{var A=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return A.append(w),A.getBlob(E)}catch{throw new Error("Bug : can't construct the Blob.")}}};var y={stringifyByChunk:function(w,E,A){var T=[],R=0,D=w.length;if(D<=A)return String.fromCharCode.apply(null,w);for(;R<D;)E==="array"||E==="nodebuffer"?T.push(String.fromCharCode.apply(null,w.slice(R,Math.min(R+A,D)))):T.push(String.fromCharCode.apply(null,w.subarray(R,Math.min(R+A,D)))),R+=A;return T.join("")},stringifyByChar:function(w){for(var E="",A=0;A<w.length;A++)E+=String.fromCharCode(w[A]);return E},applyCanBeUsed:{uint8array:(function(){try{return l.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return l.nodebuffer&&String.fromCharCode.apply(null,u.allocBuffer(1)).length===1}catch{return!1}})()}};function g(w){var E=65536,A=s.getTypeOf(w),T=!0;if(A==="uint8array"?T=y.applyCanBeUsed.uint8array:A==="nodebuffer"&&(T=y.applyCanBeUsed.nodebuffer),T)for(;1<E;)try{return y.stringifyByChunk(w,A,E)}catch{E=Math.floor(E/2)}return y.stringifyByChar(w)}function M(w,E){for(var A=0;A<w.length;A++)E[A]=w[A];return E}s.applyFromCharCode=g;var S={};S.string={string:m,array:function(w){return v(w,new Array(w.length))},arraybuffer:function(w){return S.string.uint8array(w).buffer},uint8array:function(w){return v(w,new Uint8Array(w.length))},nodebuffer:function(w){return v(w,u.allocBuffer(w.length))}},S.array={string:g,array:m,arraybuffer:function(w){return new Uint8Array(w).buffer},uint8array:function(w){return new Uint8Array(w)},nodebuffer:function(w){return u.newBufferFrom(w)}},S.arraybuffer={string:function(w){return g(new Uint8Array(w))},array:function(w){return M(new Uint8Array(w),new Array(w.byteLength))},arraybuffer:m,uint8array:function(w){return new Uint8Array(w)},nodebuffer:function(w){return u.newBufferFrom(new Uint8Array(w))}},S.uint8array={string:g,array:function(w){return M(w,new Array(w.length))},arraybuffer:function(w){return w.buffer},uint8array:m,nodebuffer:function(w){return u.newBufferFrom(w)}},S.nodebuffer={string:g,array:function(w){return M(w,new Array(w.length))},arraybuffer:function(w){return S.nodebuffer.uint8array(w).buffer},uint8array:function(w){return M(w,new Uint8Array(w.length))},nodebuffer:m},s.transformTo=function(w,E){return E=E||"",w?(s.checkSupport(w),S[s.getTypeOf(E)][w](E)):E},s.resolve=function(w){for(var E=w.split("/"),A=[],T=0;T<E.length;T++){var R=E[T];R==="."||R===""&&T!==0&&T!==E.length-1||(R===".."?A.pop():A.push(R))}return A.join("/")},s.getTypeOf=function(w){return typeof w=="string"?"string":Object.prototype.toString.call(w)==="[object Array]"?"array":l.nodebuffer&&u.isBuffer(w)?"nodebuffer":l.uint8array&&w instanceof Uint8Array?"uint8array":l.arraybuffer&&w instanceof ArrayBuffer?"arraybuffer":void 0},s.checkSupport=function(w){if(!l[w.toLowerCase()])throw new Error(w+" is not supported by this platform")},s.MAX_VALUE_16BITS=65535,s.MAX_VALUE_32BITS=-1,s.pretty=function(w){var E,A,T="";for(A=0;A<(w||"").length;A++)T+="\\x"+((E=w.charCodeAt(A))<16?"0":"")+E.toString(16).toUpperCase();return T},s.delay=function(w,E,A){h(function(){w.apply(A||null,E||[])})},s.inherits=function(w,E){function A(){}A.prototype=E.prototype,w.prototype=new A},s.extend=function(){var w,E,A={};for(w=0;w<arguments.length;w++)for(E in arguments[w])arguments[w].hasOwnProperty(E)&&A[E]===void 0&&(A[E]=arguments[w][E]);return A},s.prepareContent=function(w,E,A,T,R){return p.Promise.resolve(E).then(function(D){return l.blob&&(D instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(D))!==-1)&&typeof FileReader<"u"?new p.Promise(function(X,V){var se=new FileReader;se.onload=function(F){X(F.target.result)},se.onerror=function(F){V(F.target.error)},se.readAsArrayBuffer(D)}):D}).then(function(D){var X=s.getTypeOf(D);return X?(X==="arraybuffer"?D=s.transformTo("uint8array",D):X==="string"&&(R?D=d.decode(D):A&&T!==!0&&(D=(function(V){return v(V,l.uint8array?new Uint8Array(V.length):new Array(V.length))})(D))),D):p.Promise.reject(new Error("Can't read the data of '"+w+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,"set-immediate-shim":54}],33:[function(i,a,s){"use strict";var l=i("./reader/readerFor"),d=i("./utils"),u=i("./signature"),h=i("./zipEntry"),p=(i("./utf8"),i("./support"));function m(v){this.files=[],this.loadOptions=v}m.prototype={checkSignature:function(v){if(!this.reader.readAndCheckSignature(v)){this.reader.index-=4;var y=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+d.pretty(y)+", expected "+d.pretty(v)+")")}},isSignature:function(v,y){var g=this.reader.index;this.reader.setIndex(v);var M=this.reader.readString(4)===y;return this.reader.setIndex(g),M},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var v=this.reader.readData(this.zipCommentLength),y=p.uint8array?"uint8array":"array",g=d.transformTo(y,v);this.zipComment=this.loadOptions.decodeFileName(g)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var v,y,g,M=this.zip64EndOfCentralSize-44;0<M;)v=this.reader.readInt(2),y=this.reader.readInt(4),g=this.reader.readData(y),this.zip64ExtensibleData[v]={id:v,length:y,value:g}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){for(var v=0,y;v<this.files.length;v++)y=this.files[v],this.reader.setIndex(y.localHeaderOffset),this.checkSignature(u.LOCAL_FILE_HEADER),y.readLocalPart(this.reader),y.handleUTF8(),y.processAttributes()},readCentralDir:function(){var v;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(u.CENTRAL_FILE_HEADER);)(v=new h({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(v);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var v=this.reader.lastIndexOfSignature(u.CENTRAL_DIRECTORY_END);if(v<0)throw this.isSignature(0,u.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(v);var y=v;if(this.checkSignature(u.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===d.MAX_VALUE_16BITS||this.diskWithCentralDirStart===d.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===d.MAX_VALUE_16BITS||this.centralDirRecords===d.MAX_VALUE_16BITS||this.centralDirSize===d.MAX_VALUE_32BITS||this.centralDirOffset===d.MAX_VALUE_32BITS){if(this.zip64=!0,(v=this.reader.lastIndexOfSignature(u.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(v),this.checkSignature(u.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,u.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(u.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(u.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var g=this.centralDirOffset+this.centralDirSize;this.zip64&&(g+=20,g+=12+this.zip64EndOfCentralSize);var M=y-g;if(0<M)this.isSignature(y,u.CENTRAL_FILE_HEADER)||(this.reader.zero=M);else if(M<0)throw new Error("Corrupted zip: missing "+Math.abs(M)+" bytes.")},prepareReader:function(v){this.reader=l(v)},load:function(v){this.prepareReader(v),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},a.exports=m},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utf8":31,"./utils":32,"./zipEntry":34}],34:[function(i,a,s){"use strict";var l=i("./reader/readerFor"),d=i("./utils"),u=i("./compressedObject"),h=i("./crc32"),p=i("./utf8"),m=i("./compressions"),v=i("./support");function y(g,M){this.options=g,this.loadOptions=M}y.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(g){var M,S;if(g.skip(22),this.fileNameLength=g.readInt(2),S=g.readInt(2),this.fileName=g.readData(this.fileNameLength),g.skip(S),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((M=(function(w){for(var E in m)if(m.hasOwnProperty(E)&&m[E].magic===w)return m[E];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+d.pretty(this.compressionMethod)+" unknown (inner file : "+d.transformTo("string",this.fileName)+")");this.decompressed=new u(this.compressedSize,this.uncompressedSize,this.crc32,M,g.readData(this.compressedSize))},readCentralPart:function(g){this.versionMadeBy=g.readInt(2),g.skip(2),this.bitFlag=g.readInt(2),this.compressionMethod=g.readString(2),this.date=g.readDate(),this.crc32=g.readInt(4),this.compressedSize=g.readInt(4),this.uncompressedSize=g.readInt(4);var M=g.readInt(2);if(this.extraFieldsLength=g.readInt(2),this.fileCommentLength=g.readInt(2),this.diskNumberStart=g.readInt(2),this.internalFileAttributes=g.readInt(2),this.externalFileAttributes=g.readInt(4),this.localHeaderOffset=g.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");g.skip(M),this.readExtraFields(g),this.parseZIP64ExtraField(g),this.fileComment=g.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var g=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),g==0&&(this.dosPermissions=63&this.externalFileAttributes),g==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(g){if(this.extraFields[1]){var M=l(this.extraFields[1].value);this.uncompressedSize===d.MAX_VALUE_32BITS&&(this.uncompressedSize=M.readInt(8)),this.compressedSize===d.MAX_VALUE_32BITS&&(this.compressedSize=M.readInt(8)),this.localHeaderOffset===d.MAX_VALUE_32BITS&&(this.localHeaderOffset=M.readInt(8)),this.diskNumberStart===d.MAX_VALUE_32BITS&&(this.diskNumberStart=M.readInt(4))}},readExtraFields:function(g){var M,S,w,E=g.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});g.index+4<E;)M=g.readInt(2),S=g.readInt(2),w=g.readData(S),this.extraFields[M]={id:M,length:S,value:w};g.setIndex(E)},handleUTF8:function(){var g=v.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=p.utf8decode(this.fileName),this.fileCommentStr=p.utf8decode(this.fileComment);else{var M=this.findExtraFieldUnicodePath();if(M!==null)this.fileNameStr=M;else{var S=d.transformTo(g,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(S)}var w=this.findExtraFieldUnicodeComment();if(w!==null)this.fileCommentStr=w;else{var E=d.transformTo(g,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(E)}}},findExtraFieldUnicodePath:function(){var g=this.extraFields[28789];if(g){var M=l(g.value);return M.readInt(1)!==1||h(this.fileName)!==M.readInt(4)?null:p.utf8decode(M.readData(g.length-5))}return null},findExtraFieldUnicodeComment:function(){var g=this.extraFields[25461];if(g){var M=l(g.value);return M.readInt(1)!==1||h(this.fileComment)!==M.readInt(4)?null:p.utf8decode(M.readData(g.length-5))}return null}},a.exports=y},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(i,a,s){"use strict";function l(M,S,w){this.name=M,this.dir=w.dir,this.date=w.date,this.comment=w.comment,this.unixPermissions=w.unixPermissions,this.dosPermissions=w.dosPermissions,this._data=S,this._dataBinary=w.binary,this.options={compression:w.compression,compressionOptions:w.compressionOptions}}var d=i("./stream/StreamHelper"),u=i("./stream/DataWorker"),h=i("./utf8"),p=i("./compressedObject"),m=i("./stream/GenericWorker");l.prototype={internalStream:function(M){var S=null,w="string";try{if(!M)throw new Error("No output type specified.");var E=(w=M.toLowerCase())==="string"||w==="text";w!=="binarystring"&&w!=="text"||(w="string"),S=this._decompressWorker();var A=!this._dataBinary;A&&!E&&(S=S.pipe(new h.Utf8EncodeWorker)),!A&&E&&(S=S.pipe(new h.Utf8DecodeWorker))}catch(T){(S=new m("error")).error(T)}return new d(S,w,"")},async:function(M,S){return this.internalStream(M).accumulate(S)},nodeStream:function(M,S){return this.internalStream(M||"nodebuffer").toNodejsStream(S)},_compressWorker:function(M,S){if(this._data instanceof p&&this._data.compression.magic===M.magic)return this._data.getCompressedWorker();var w=this._decompressWorker();return this._dataBinary||(w=w.pipe(new h.Utf8EncodeWorker)),p.createWorkerFrom(w,M,S)},_decompressWorker:function(){return this._data instanceof p?this._data.getContentWorker():this._data instanceof m?this._data:new u(this._data)}};for(var v=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],y=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},g=0;g<v.length;g++)l.prototype[v[g]]=y;a.exports=l},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(i,a,s){(function(l){"use strict";var d,u,h=l.MutationObserver||l.WebKitMutationObserver;if(h){var p=0,m=new h(M),v=l.document.createTextNode("");m.observe(v,{characterData:!0}),d=function(){v.data=p=++p%2}}else if(l.setImmediate||l.MessageChannel===void 0)d="document"in l&&"onreadystatechange"in l.document.createElement("script")?function(){var S=l.document.createElement("script");S.onreadystatechange=function(){M(),S.onreadystatechange=null,S.parentNode.removeChild(S),S=null},l.document.documentElement.appendChild(S)}:function(){setTimeout(M,0)};else{var y=new l.MessageChannel;y.port1.onmessage=M,d=function(){y.port2.postMessage(0)}}var g=[];function M(){var S,w;u=!0;for(var E=g.length;E;){for(w=g,g=[],S=-1;++S<E;)w[S]();E=g.length}u=!1}a.exports=function(S){g.push(S)!==1||u||d()}}).call(this,typeof global<"u"?global:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(i,a,s){"use strict";var l=i("immediate");function d(){}var u={},h=["REJECTED"],p=["FULFILLED"],m=["PENDING"];function v(E){if(typeof E!="function")throw new TypeError("resolver must be a function");this.state=m,this.queue=[],this.outcome=void 0,E!==d&&S(this,E)}function y(E,A,T){this.promise=E,typeof A=="function"&&(this.onFulfilled=A,this.callFulfilled=this.otherCallFulfilled),typeof T=="function"&&(this.onRejected=T,this.callRejected=this.otherCallRejected)}function g(E,A,T){l(function(){var R;try{R=A(T)}catch(D){return u.reject(E,D)}R===E?u.reject(E,new TypeError("Cannot resolve promise with itself")):u.resolve(E,R)})}function M(E){var A=E&&E.then;if(E&&(typeof E=="object"||typeof E=="function")&&typeof A=="function")return function(){A.apply(E,arguments)}}function S(E,A){var T=!1;function R(V){T||(T=!0,u.reject(E,V))}function D(V){T||(T=!0,u.resolve(E,V))}var X=w(function(){A(D,R)});X.status==="error"&&R(X.value)}function w(E,A){var T={};try{T.value=E(A),T.status="success"}catch(R){T.status="error",T.value=R}return T}(a.exports=v).prototype.finally=function(E){if(typeof E!="function")return this;var A=this.constructor;return this.then(function(T){return A.resolve(E()).then(function(){return T})},function(T){return A.resolve(E()).then(function(){throw T})})},v.prototype.catch=function(E){return this.then(null,E)},v.prototype.then=function(E,A){if(typeof E!="function"&&this.state===p||typeof A!="function"&&this.state===h)return this;var T=new this.constructor(d);return this.state!==m?g(T,this.state===p?E:A,this.outcome):this.queue.push(new y(T,E,A)),T},y.prototype.callFulfilled=function(E){u.resolve(this.promise,E)},y.prototype.otherCallFulfilled=function(E){g(this.promise,this.onFulfilled,E)},y.prototype.callRejected=function(E){u.reject(this.promise,E)},y.prototype.otherCallRejected=function(E){g(this.promise,this.onRejected,E)},u.resolve=function(E,A){var T=w(M,A);if(T.status==="error")return u.reject(E,T.value);var R=T.value;if(R)S(E,R);else{E.state=p,E.outcome=A;for(var D=-1,X=E.queue.length;++D<X;)E.queue[D].callFulfilled(A)}return E},u.reject=function(E,A){E.state=h,E.outcome=A;for(var T=-1,R=E.queue.length;++T<R;)E.queue[T].callRejected(A);return E},v.resolve=function(E){return E instanceof this?E:u.resolve(new this(d),E)},v.reject=function(E){var A=new this(d);return u.reject(A,E)},v.all=function(E){var A=this;if(Object.prototype.toString.call(E)!=="[object Array]")return this.reject(new TypeError("must be an array"));var T=E.length,R=!1;if(!T)return this.resolve([]);for(var D=new Array(T),X=0,V=-1,se=new this(d);++V<T;)F(E[V],V);return se;function F(we,Ee){A.resolve(we).then(function($){D[Ee]=$,++X!==T||R||(R=!0,u.resolve(se,D))},function($){R||(R=!0,u.reject(se,$))})}},v.race=function(E){var A=this;if(Object.prototype.toString.call(E)!=="[object Array]")return this.reject(new TypeError("must be an array"));var T=E.length,R=!1;if(!T)return this.resolve([]);for(var D=-1,X=new this(d);++D<T;)V=E[D],A.resolve(V).then(function(se){R||(R=!0,u.resolve(X,se))},function(se){R||(R=!0,u.reject(X,se))});var V;return X}},{immediate:36}],38:[function(i,a,s){"use strict";var l={};(0,i("./lib/utils/common").assign)(l,i("./lib/deflate"),i("./lib/inflate"),i("./lib/zlib/constants")),a.exports=l},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(i,a,s){"use strict";var l=i("./zlib/deflate"),d=i("./utils/common"),u=i("./utils/strings"),h=i("./zlib/messages"),p=i("./zlib/zstream"),m=Object.prototype.toString,v=0,y=-1,g=0,M=8;function S(E){if(!(this instanceof S))return new S(E);this.options=d.assign({level:y,method:M,chunkSize:16384,windowBits:15,memLevel:8,strategy:g,to:""},E||{});var A=this.options;A.raw&&0<A.windowBits?A.windowBits=-A.windowBits:A.gzip&&0<A.windowBits&&A.windowBits<16&&(A.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new p,this.strm.avail_out=0;var T=l.deflateInit2(this.strm,A.level,A.method,A.windowBits,A.memLevel,A.strategy);if(T!==v)throw new Error(h[T]);if(A.header&&l.deflateSetHeader(this.strm,A.header),A.dictionary){var R=typeof A.dictionary=="string"?u.string2buf(A.dictionary):m.call(A.dictionary)==="[object ArrayBuffer]"?new Uint8Array(A.dictionary):A.dictionary;if((T=l.deflateSetDictionary(this.strm,R))!==v)throw new Error(h[T]);this._dict_set=!0}}function w(E,A){var T=new S(A);if(T.push(E,!0),T.err)throw T.msg||h[T.err];return T.result}S.prototype.push=function(E,A){var T,R,D=this.strm,X=this.options.chunkSize;if(this.ended)return!1;R=A===~~A?A:A===!0?4:0,typeof E=="string"?D.input=u.string2buf(E):m.call(E)==="[object ArrayBuffer]"?D.input=new Uint8Array(E):D.input=E,D.next_in=0,D.avail_in=D.input.length;do{if(D.avail_out===0&&(D.output=new d.Buf8(X),D.next_out=0,D.avail_out=X),(T=l.deflate(D,R))!==1&&T!==v)return this.onEnd(T),!(this.ended=!0);D.avail_out!==0&&(D.avail_in!==0||R!==4&&R!==2)||(this.options.to==="string"?this.onData(u.buf2binstring(d.shrinkBuf(D.output,D.next_out))):this.onData(d.shrinkBuf(D.output,D.next_out)))}while((0<D.avail_in||D.avail_out===0)&&T!==1);return R===4?(T=l.deflateEnd(this.strm),this.onEnd(T),this.ended=!0,T===v):R!==2||(this.onEnd(v),!(D.avail_out=0))},S.prototype.onData=function(E){this.chunks.push(E)},S.prototype.onEnd=function(E){E===v&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=E,this.msg=this.strm.msg},s.Deflate=S,s.deflate=w,s.deflateRaw=function(E,A){return(A=A||{}).raw=!0,w(E,A)},s.gzip=function(E,A){return(A=A||{}).gzip=!0,w(E,A)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(i,a,s){"use strict";var l=i("./zlib/inflate"),d=i("./utils/common"),u=i("./utils/strings"),h=i("./zlib/constants"),p=i("./zlib/messages"),m=i("./zlib/zstream"),v=i("./zlib/gzheader"),y=Object.prototype.toString;function g(S){if(!(this instanceof g))return new g(S);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},S||{});var w=this.options;w.raw&&0<=w.windowBits&&w.windowBits<16&&(w.windowBits=-w.windowBits,w.windowBits===0&&(w.windowBits=-15)),!(0<=w.windowBits&&w.windowBits<16)||S&&S.windowBits||(w.windowBits+=32),15<w.windowBits&&w.windowBits<48&&(15&w.windowBits)==0&&(w.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new m,this.strm.avail_out=0;var E=l.inflateInit2(this.strm,w.windowBits);if(E!==h.Z_OK)throw new Error(p[E]);this.header=new v,l.inflateGetHeader(this.strm,this.header)}function M(S,w){var E=new g(w);if(E.push(S,!0),E.err)throw E.msg||p[E.err];return E.result}g.prototype.push=function(S,w){var E,A,T,R,D,X,V=this.strm,se=this.options.chunkSize,F=this.options.dictionary,we=!1;if(this.ended)return!1;A=w===~~w?w:w===!0?h.Z_FINISH:h.Z_NO_FLUSH,typeof S=="string"?V.input=u.binstring2buf(S):y.call(S)==="[object ArrayBuffer]"?V.input=new Uint8Array(S):V.input=S,V.next_in=0,V.avail_in=V.input.length;do{if(V.avail_out===0&&(V.output=new d.Buf8(se),V.next_out=0,V.avail_out=se),(E=l.inflate(V,h.Z_NO_FLUSH))===h.Z_NEED_DICT&&F&&(X=typeof F=="string"?u.string2buf(F):y.call(F)==="[object ArrayBuffer]"?new Uint8Array(F):F,E=l.inflateSetDictionary(this.strm,X)),E===h.Z_BUF_ERROR&&we===!0&&(E=h.Z_OK,we=!1),E!==h.Z_STREAM_END&&E!==h.Z_OK)return this.onEnd(E),!(this.ended=!0);V.next_out&&(V.avail_out!==0&&E!==h.Z_STREAM_END&&(V.avail_in!==0||A!==h.Z_FINISH&&A!==h.Z_SYNC_FLUSH)||(this.options.to==="string"?(T=u.utf8border(V.output,V.next_out),R=V.next_out-T,D=u.buf2string(V.output,T),V.next_out=R,V.avail_out=se-R,R&&d.arraySet(V.output,V.output,T,R,0),this.onData(D)):this.onData(d.shrinkBuf(V.output,V.next_out)))),V.avail_in===0&&V.avail_out===0&&(we=!0)}while((0<V.avail_in||V.avail_out===0)&&E!==h.Z_STREAM_END);return E===h.Z_STREAM_END&&(A=h.Z_FINISH),A===h.Z_FINISH?(E=l.inflateEnd(this.strm),this.onEnd(E),this.ended=!0,E===h.Z_OK):A!==h.Z_SYNC_FLUSH||(this.onEnd(h.Z_OK),!(V.avail_out=0))},g.prototype.onData=function(S){this.chunks.push(S)},g.prototype.onEnd=function(S){S===h.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=S,this.msg=this.strm.msg},s.Inflate=g,s.inflate=M,s.inflateRaw=function(S,w){return(w=w||{}).raw=!0,M(S,w)},s.ungzip=M},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(i,a,s){"use strict";var l=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";s.assign=function(h){for(var p=Array.prototype.slice.call(arguments,1);p.length;){var m=p.shift();if(m){if(typeof m!="object")throw new TypeError(m+"must be non-object");for(var v in m)m.hasOwnProperty(v)&&(h[v]=m[v])}}return h},s.shrinkBuf=function(h,p){return h.length===p?h:h.subarray?h.subarray(0,p):(h.length=p,h)};var d={arraySet:function(h,p,m,v,y){if(p.subarray&&h.subarray)h.set(p.subarray(m,m+v),y);else for(var g=0;g<v;g++)h[y+g]=p[m+g]},flattenChunks:function(h){for(var p=v=0,m=h.length,v,y,g,M;p<m;p++)v+=h[p].length;for(M=new Uint8Array(v),p=y=0,m=h.length;p<m;p++)g=h[p],M.set(g,y),y+=g.length;return M}},u={arraySet:function(h,p,m,v,y){for(var g=0;g<v;g++)h[y+g]=p[m+g]},flattenChunks:function(h){return[].concat.apply([],h)}};s.setTyped=function(h){h?(s.Buf8=Uint8Array,s.Buf16=Uint16Array,s.Buf32=Int32Array,s.assign(s,d)):(s.Buf8=Array,s.Buf16=Array,s.Buf32=Array,s.assign(s,u))},s.setTyped(l)},{}],42:[function(i,a,s){"use strict";var l=i("./common"),d=!0,u=!0;try{String.fromCharCode.apply(null,[0])}catch{d=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{u=!1}for(var h=new l.Buf8(256),p=0;p<256;p++)h[p]=252<=p?6:248<=p?5:240<=p?4:224<=p?3:192<=p?2:1;function m(v,y){if(y<65537&&(v.subarray&&u||!v.subarray&&d))return String.fromCharCode.apply(null,l.shrinkBuf(v,y));for(var g="",M=0;M<y;M++)g+=String.fromCharCode(v[M]);return g}h[254]=h[254]=1,s.string2buf=function(v){var y,g,M,S,w,E=v.length,A=0;for(S=0;S<E;S++)(64512&(g=v.charCodeAt(S)))==55296&&S+1<E&&(64512&(M=v.charCodeAt(S+1)))==56320&&(g=65536+(g-55296<<10)+(M-56320),S++),A+=g<128?1:g<2048?2:g<65536?3:4;for(y=new l.Buf8(A),S=w=0;w<A;S++)(64512&(g=v.charCodeAt(S)))==55296&&S+1<E&&(64512&(M=v.charCodeAt(S+1)))==56320&&(g=65536+(g-55296<<10)+(M-56320),S++),g<128?y[w++]=g:(g<2048?y[w++]=192|g>>>6:(g<65536?y[w++]=224|g>>>12:(y[w++]=240|g>>>18,y[w++]=128|g>>>12&63),y[w++]=128|g>>>6&63),y[w++]=128|63&g);return y},s.buf2binstring=function(v){return m(v,v.length)},s.binstring2buf=function(v){for(var y=new l.Buf8(v.length),g=0,M=y.length;g<M;g++)y[g]=v.charCodeAt(g);return y},s.buf2string=function(v,y){var g,M,S,w,E=y||v.length,A=new Array(2*E);for(g=M=0;g<E;)if((S=v[g++])<128)A[M++]=S;else if(4<(w=h[S]))A[M++]=65533,g+=w-1;else{for(S&=w===2?31:w===3?15:7;1<w&&g<E;)S=S<<6|63&v[g++],w--;1<w?A[M++]=65533:S<65536?A[M++]=S:(S-=65536,A[M++]=55296|S>>10&1023,A[M++]=56320|1023&S)}return m(A,M)},s.utf8border=function(v,y){var g;for((y=y||v.length)>v.length&&(y=v.length),g=y-1;0<=g&&(192&v[g])==128;)g--;return g<0||g===0?y:g+h[v[g]]>y?g:y}},{"./common":41}],43:[function(i,a,s){"use strict";a.exports=function(l,d,u,h){for(var p=65535&l|0,m=l>>>16&65535|0,v=0;u!==0;){for(u-=v=2e3<u?2e3:u;m=m+(p=p+d[h++]|0)|0,--v;);p%=65521,m%=65521}return p|m<<16|0}},{}],44:[function(i,a,s){"use strict";a.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(i,a,s){"use strict";var l=(function(){for(var d,u=[],h=0;h<256;h++){d=h;for(var p=0;p<8;p++)d=1&d?3988292384^d>>>1:d>>>1;u[h]=d}return u})();a.exports=function(d,u,h,p){var m=l,v=p+h;d^=-1;for(var y=p;y<v;y++)d=d>>>8^m[255&(d^u[y])];return-1^d}},{}],46:[function(i,a,s){"use strict";var l,d=i("../utils/common"),u=i("./trees"),h=i("./adler32"),p=i("./crc32"),m=i("./messages"),v=0,y=4,g=0,M=-2,S=-1,w=4,E=2,A=8,T=9,R=286,D=30,X=19,V=2*R+1,se=15,F=3,we=258,Ee=we+F+1,$=42,Q=113,k=1,re=2,Pe=3,ce=4;function De(b,ne){return b.msg=m[ne],ne}function de(b){return(b<<1)-(4<b?9:0)}function Me(b){for(var ne=b.length;0<=--ne;)b[ne]=0}function j(b){var ne=b.state,Z=ne.pending;Z>b.avail_out&&(Z=b.avail_out),Z!==0&&(d.arraySet(b.output,ne.pending_buf,ne.pending_out,Z,b.next_out),b.next_out+=Z,ne.pending_out+=Z,b.total_out+=Z,b.avail_out-=Z,ne.pending-=Z,ne.pending===0&&(ne.pending_out=0))}function U(b,ne){u._tr_flush_block(b,0<=b.block_start?b.block_start:-1,b.strstart-b.block_start,ne),b.block_start=b.strstart,j(b.strm)}function be(b,ne){b.pending_buf[b.pending++]=ne}function ve(b,ne){b.pending_buf[b.pending++]=ne>>>8&255,b.pending_buf[b.pending++]=255&ne}function me(b,ne){var Z,O,C=b.max_chain_length,z=b.strstart,ae=b.prev_length,le=b.nice_match,W=b.strstart>b.w_size-Ee?b.strstart-(b.w_size-Ee):0,he=b.window,ge=b.w_mask,fe=b.prev,Ie=b.strstart+we,rt=he[z+ae-1],Xe=he[z+ae];b.prev_length>=b.good_match&&(C>>=2),le>b.lookahead&&(le=b.lookahead);do if(he[(Z=ne)+ae]===Xe&&he[Z+ae-1]===rt&&he[Z]===he[z]&&he[++Z]===he[z+1]){z+=2,Z++;do;while(he[++z]===he[++Z]&&he[++z]===he[++Z]&&he[++z]===he[++Z]&&he[++z]===he[++Z]&&he[++z]===he[++Z]&&he[++z]===he[++Z]&&he[++z]===he[++Z]&&he[++z]===he[++Z]&&z<Ie);if(O=we-(Ie-z),z=Ie-we,ae<O){if(b.match_start=ne,le<=(ae=O))break;rt=he[z+ae-1],Xe=he[z+ae]}}while((ne=fe[ne&ge])>W&&--C!=0);return ae<=b.lookahead?ae:b.lookahead}function bt(b){var ne,Z,O,C,z,ae,le,W,he,ge,fe=b.w_size;do{if(C=b.window_size-b.lookahead-b.strstart,b.strstart>=fe+(fe-Ee)){for(d.arraySet(b.window,b.window,fe,fe,0),b.match_start-=fe,b.strstart-=fe,b.block_start-=fe,ne=Z=b.hash_size;O=b.head[--ne],b.head[ne]=fe<=O?O-fe:0,--Z;);for(ne=Z=fe;O=b.prev[--ne],b.prev[ne]=fe<=O?O-fe:0,--Z;);C+=fe}if(b.strm.avail_in===0)break;if(ae=b.strm,le=b.window,W=b.strstart+b.lookahead,he=C,ge=void 0,ge=ae.avail_in,he<ge&&(ge=he),Z=ge===0?0:(ae.avail_in-=ge,d.arraySet(le,ae.input,ae.next_in,ge,W),ae.state.wrap===1?ae.adler=h(ae.adler,le,ge,W):ae.state.wrap===2&&(ae.adler=p(ae.adler,le,ge,W)),ae.next_in+=ge,ae.total_in+=ge,ge),b.lookahead+=Z,b.lookahead+b.insert>=F)for(z=b.strstart-b.insert,b.ins_h=b.window[z],b.ins_h=(b.ins_h<<b.hash_shift^b.window[z+1])&b.hash_mask;b.insert&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[z+F-1])&b.hash_mask,b.prev[z&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=z,z++,b.insert--,!(b.lookahead+b.insert<F)););}while(b.lookahead<Ee&&b.strm.avail_in!==0)}function mt(b,ne){for(var Z,O;;){if(b.lookahead<Ee){if(bt(b),b.lookahead<Ee&&ne===v)return k;if(b.lookahead===0)break}if(Z=0,b.lookahead>=F&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+F-1])&b.hash_mask,Z=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),Z!==0&&b.strstart-Z<=b.w_size-Ee&&(b.match_length=me(b,Z)),b.match_length>=F)if(O=u._tr_tally(b,b.strstart-b.match_start,b.match_length-F),b.lookahead-=b.match_length,b.match_length<=b.max_lazy_match&&b.lookahead>=F){for(b.match_length--;b.strstart++,b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+F-1])&b.hash_mask,Z=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart,--b.match_length!=0;);b.strstart++}else b.strstart+=b.match_length,b.match_length=0,b.ins_h=b.window[b.strstart],b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+1])&b.hash_mask;else O=u._tr_tally(b,0,b.window[b.strstart]),b.lookahead--,b.strstart++;if(O&&(U(b,!1),b.strm.avail_out===0))return k}return b.insert=b.strstart<F-1?b.strstart:F-1,ne===y?(U(b,!0),b.strm.avail_out===0?Pe:ce):b.last_lit&&(U(b,!1),b.strm.avail_out===0)?k:re}function Ve(b,ne){for(var Z,O,C;;){if(b.lookahead<Ee){if(bt(b),b.lookahead<Ee&&ne===v)return k;if(b.lookahead===0)break}if(Z=0,b.lookahead>=F&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+F-1])&b.hash_mask,Z=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),b.prev_length=b.match_length,b.prev_match=b.match_start,b.match_length=F-1,Z!==0&&b.prev_length<b.max_lazy_match&&b.strstart-Z<=b.w_size-Ee&&(b.match_length=me(b,Z),b.match_length<=5&&(b.strategy===1||b.match_length===F&&4096<b.strstart-b.match_start)&&(b.match_length=F-1)),b.prev_length>=F&&b.match_length<=b.prev_length){for(C=b.strstart+b.lookahead-F,O=u._tr_tally(b,b.strstart-1-b.prev_match,b.prev_length-F),b.lookahead-=b.prev_length-1,b.prev_length-=2;++b.strstart<=C&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+F-1])&b.hash_mask,Z=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),--b.prev_length!=0;);if(b.match_available=0,b.match_length=F-1,b.strstart++,O&&(U(b,!1),b.strm.avail_out===0))return k}else if(b.match_available){if((O=u._tr_tally(b,0,b.window[b.strstart-1]))&&U(b,!1),b.strstart++,b.lookahead--,b.strm.avail_out===0)return k}else b.match_available=1,b.strstart++,b.lookahead--}return b.match_available&&(O=u._tr_tally(b,0,b.window[b.strstart-1]),b.match_available=0),b.insert=b.strstart<F-1?b.strstart:F-1,ne===y?(U(b,!0),b.strm.avail_out===0?Pe:ce):b.last_lit&&(U(b,!1),b.strm.avail_out===0)?k:re}function tt(b,ne,Z,O,C){this.good_length=b,this.max_lazy=ne,this.nice_length=Z,this.max_chain=O,this.func=C}function kt(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=A,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new d.Buf16(2*V),this.dyn_dtree=new d.Buf16(2*(2*D+1)),this.bl_tree=new d.Buf16(2*(2*X+1)),Me(this.dyn_ltree),Me(this.dyn_dtree),Me(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new d.Buf16(se+1),this.heap=new d.Buf16(2*R+1),Me(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new d.Buf16(2*R+1),Me(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function dt(b){var ne;return b&&b.state?(b.total_in=b.total_out=0,b.data_type=E,(ne=b.state).pending=0,ne.pending_out=0,ne.wrap<0&&(ne.wrap=-ne.wrap),ne.status=ne.wrap?$:Q,b.adler=ne.wrap===2?0:1,ne.last_flush=v,u._tr_init(ne),g):De(b,M)}function Dr(b){var ne=dt(b);return ne===g&&(function(Z){Z.window_size=2*Z.w_size,Me(Z.head),Z.max_lazy_match=l[Z.level].max_lazy,Z.good_match=l[Z.level].good_length,Z.nice_match=l[Z.level].nice_length,Z.max_chain_length=l[Z.level].max_chain,Z.strstart=0,Z.block_start=0,Z.lookahead=0,Z.insert=0,Z.match_length=Z.prev_length=F-1,Z.match_available=0,Z.ins_h=0})(b.state),ne}function Yt(b,ne,Z,O,C,z){if(!b)return M;var ae=1;if(ne===S&&(ne=6),O<0?(ae=0,O=-O):15<O&&(ae=2,O-=16),C<1||T<C||Z!==A||O<8||15<O||ne<0||9<ne||z<0||w<z)return De(b,M);O===8&&(O=9);var le=new kt;return(b.state=le).strm=b,le.wrap=ae,le.gzhead=null,le.w_bits=O,le.w_size=1<<le.w_bits,le.w_mask=le.w_size-1,le.hash_bits=C+7,le.hash_size=1<<le.hash_bits,le.hash_mask=le.hash_size-1,le.hash_shift=~~((le.hash_bits+F-1)/F),le.window=new d.Buf8(2*le.w_size),le.head=new d.Buf16(le.hash_size),le.prev=new d.Buf16(le.w_size),le.lit_bufsize=1<<C+6,le.pending_buf_size=4*le.lit_bufsize,le.pending_buf=new d.Buf8(le.pending_buf_size),le.d_buf=1*le.lit_bufsize,le.l_buf=3*le.lit_bufsize,le.level=ne,le.strategy=z,le.method=Z,Dr(b)}l=[new tt(0,0,0,0,function(b,ne){var Z=65535;for(Z>b.pending_buf_size-5&&(Z=b.pending_buf_size-5);;){if(b.lookahead<=1){if(bt(b),b.lookahead===0&&ne===v)return k;if(b.lookahead===0)break}b.strstart+=b.lookahead,b.lookahead=0;var O=b.block_start+Z;if((b.strstart===0||b.strstart>=O)&&(b.lookahead=b.strstart-O,b.strstart=O,U(b,!1),b.strm.avail_out===0)||b.strstart-b.block_start>=b.w_size-Ee&&(U(b,!1),b.strm.avail_out===0))return k}return b.insert=0,ne===y?(U(b,!0),b.strm.avail_out===0?Pe:ce):(b.strstart>b.block_start&&(U(b,!1),b.strm.avail_out),k)}),new tt(4,4,8,4,mt),new tt(4,5,16,8,mt),new tt(4,6,32,32,mt),new tt(4,4,16,16,Ve),new tt(8,16,32,32,Ve),new tt(8,16,128,128,Ve),new tt(8,32,128,256,Ve),new tt(32,128,258,1024,Ve),new tt(32,258,258,4096,Ve)],s.deflateInit=function(b,ne){return Yt(b,ne,A,15,8,0)},s.deflateInit2=Yt,s.deflateReset=Dr,s.deflateResetKeep=dt,s.deflateSetHeader=function(b,ne){return b&&b.state?b.state.wrap!==2?M:(b.state.gzhead=ne,g):M},s.deflate=function(b,ne){var Z,O,C,z;if(!b||!b.state||5<ne||ne<0)return b?De(b,M):M;if(O=b.state,!b.output||!b.input&&b.avail_in!==0||O.status===666&&ne!==y)return De(b,b.avail_out===0?-5:M);if(O.strm=b,Z=O.last_flush,O.last_flush=ne,O.status===$)if(O.wrap===2)b.adler=0,be(O,31),be(O,139),be(O,8),O.gzhead?(be(O,(O.gzhead.text?1:0)+(O.gzhead.hcrc?2:0)+(O.gzhead.extra?4:0)+(O.gzhead.name?8:0)+(O.gzhead.comment?16:0)),be(O,255&O.gzhead.time),be(O,O.gzhead.time>>8&255),be(O,O.gzhead.time>>16&255),be(O,O.gzhead.time>>24&255),be(O,O.level===9?2:2<=O.strategy||O.level<2?4:0),be(O,255&O.gzhead.os),O.gzhead.extra&&O.gzhead.extra.length&&(be(O,255&O.gzhead.extra.length),be(O,O.gzhead.extra.length>>8&255)),O.gzhead.hcrc&&(b.adler=p(b.adler,O.pending_buf,O.pending,0)),O.gzindex=0,O.status=69):(be(O,0),be(O,0),be(O,0),be(O,0),be(O,0),be(O,O.level===9?2:2<=O.strategy||O.level<2?4:0),be(O,3),O.status=Q);else{var ae=A+(O.w_bits-8<<4)<<8;ae|=(2<=O.strategy||O.level<2?0:O.level<6?1:O.level===6?2:3)<<6,O.strstart!==0&&(ae|=32),ae+=31-ae%31,O.status=Q,ve(O,ae),O.strstart!==0&&(ve(O,b.adler>>>16),ve(O,65535&b.adler)),b.adler=1}if(O.status===69)if(O.gzhead.extra){for(C=O.pending;O.gzindex<(65535&O.gzhead.extra.length)&&(O.pending!==O.pending_buf_size||(O.gzhead.hcrc&&O.pending>C&&(b.adler=p(b.adler,O.pending_buf,O.pending-C,C)),j(b),C=O.pending,O.pending!==O.pending_buf_size));)be(O,255&O.gzhead.extra[O.gzindex]),O.gzindex++;O.gzhead.hcrc&&O.pending>C&&(b.adler=p(b.adler,O.pending_buf,O.pending-C,C)),O.gzindex===O.gzhead.extra.length&&(O.gzindex=0,O.status=73)}else O.status=73;if(O.status===73)if(O.gzhead.name){C=O.pending;do{if(O.pending===O.pending_buf_size&&(O.gzhead.hcrc&&O.pending>C&&(b.adler=p(b.adler,O.pending_buf,O.pending-C,C)),j(b),C=O.pending,O.pending===O.pending_buf_size)){z=1;break}z=O.gzindex<O.gzhead.name.length?255&O.gzhead.name.charCodeAt(O.gzindex++):0,be(O,z)}while(z!==0);O.gzhead.hcrc&&O.pending>C&&(b.adler=p(b.adler,O.pending_buf,O.pending-C,C)),z===0&&(O.gzindex=0,O.status=91)}else O.status=91;if(O.status===91)if(O.gzhead.comment){C=O.pending;do{if(O.pending===O.pending_buf_size&&(O.gzhead.hcrc&&O.pending>C&&(b.adler=p(b.adler,O.pending_buf,O.pending-C,C)),j(b),C=O.pending,O.pending===O.pending_buf_size)){z=1;break}z=O.gzindex<O.gzhead.comment.length?255&O.gzhead.comment.charCodeAt(O.gzindex++):0,be(O,z)}while(z!==0);O.gzhead.hcrc&&O.pending>C&&(b.adler=p(b.adler,O.pending_buf,O.pending-C,C)),z===0&&(O.status=103)}else O.status=103;if(O.status===103&&(O.gzhead.hcrc?(O.pending+2>O.pending_buf_size&&j(b),O.pending+2<=O.pending_buf_size&&(be(O,255&b.adler),be(O,b.adler>>8&255),b.adler=0,O.status=Q)):O.status=Q),O.pending!==0){if(j(b),b.avail_out===0)return O.last_flush=-1,g}else if(b.avail_in===0&&de(ne)<=de(Z)&&ne!==y)return De(b,-5);if(O.status===666&&b.avail_in!==0)return De(b,-5);if(b.avail_in!==0||O.lookahead!==0||ne!==v&&O.status!==666){var le=O.strategy===2?(function(W,he){for(var ge;;){if(W.lookahead===0&&(bt(W),W.lookahead===0)){if(he===v)return k;break}if(W.match_length=0,ge=u._tr_tally(W,0,W.window[W.strstart]),W.lookahead--,W.strstart++,ge&&(U(W,!1),W.strm.avail_out===0))return k}return W.insert=0,he===y?(U(W,!0),W.strm.avail_out===0?Pe:ce):W.last_lit&&(U(W,!1),W.strm.avail_out===0)?k:re})(O,ne):O.strategy===3?(function(W,he){for(var ge,fe,Ie,rt,Xe=W.window;;){if(W.lookahead<=we){if(bt(W),W.lookahead<=we&&he===v)return k;if(W.lookahead===0)break}if(W.match_length=0,W.lookahead>=F&&0<W.strstart&&(fe=Xe[Ie=W.strstart-1])===Xe[++Ie]&&fe===Xe[++Ie]&&fe===Xe[++Ie]){rt=W.strstart+we;do;while(fe===Xe[++Ie]&&fe===Xe[++Ie]&&fe===Xe[++Ie]&&fe===Xe[++Ie]&&fe===Xe[++Ie]&&fe===Xe[++Ie]&&fe===Xe[++Ie]&&fe===Xe[++Ie]&&Ie<rt);W.match_length=we-(rt-Ie),W.match_length>W.lookahead&&(W.match_length=W.lookahead)}if(W.match_length>=F?(ge=u._tr_tally(W,1,W.match_length-F),W.lookahead-=W.match_length,W.strstart+=W.match_length,W.match_length=0):(ge=u._tr_tally(W,0,W.window[W.strstart]),W.lookahead--,W.strstart++),ge&&(U(W,!1),W.strm.avail_out===0))return k}return W.insert=0,he===y?(U(W,!0),W.strm.avail_out===0?Pe:ce):W.last_lit&&(U(W,!1),W.strm.avail_out===0)?k:re})(O,ne):l[O.level].func(O,ne);if(le!==Pe&&le!==ce||(O.status=666),le===k||le===Pe)return b.avail_out===0&&(O.last_flush=-1),g;if(le===re&&(ne===1?u._tr_align(O):ne!==5&&(u._tr_stored_block(O,0,0,!1),ne===3&&(Me(O.head),O.lookahead===0&&(O.strstart=0,O.block_start=0,O.insert=0))),j(b),b.avail_out===0))return O.last_flush=-1,g}return ne!==y?g:O.wrap<=0?1:(O.wrap===2?(be(O,255&b.adler),be(O,b.adler>>8&255),be(O,b.adler>>16&255),be(O,b.adler>>24&255),be(O,255&b.total_in),be(O,b.total_in>>8&255),be(O,b.total_in>>16&255),be(O,b.total_in>>24&255)):(ve(O,b.adler>>>16),ve(O,65535&b.adler)),j(b),0<O.wrap&&(O.wrap=-O.wrap),O.pending!==0?g:1)},s.deflateEnd=function(b){var ne;return b&&b.state?(ne=b.state.status)!==$&&ne!==69&&ne!==73&&ne!==91&&ne!==103&&ne!==Q&&ne!==666?De(b,M):(b.state=null,ne===Q?De(b,-3):g):M},s.deflateSetDictionary=function(b,ne){var Z,O,C,z,ae,le,W,he,ge=ne.length;if(!b||!b.state||(z=(Z=b.state).wrap)===2||z===1&&Z.status!==$||Z.lookahead)return M;for(z===1&&(b.adler=h(b.adler,ne,ge,0)),Z.wrap=0,ge>=Z.w_size&&(z===0&&(Me(Z.head),Z.strstart=0,Z.block_start=0,Z.insert=0),he=new d.Buf8(Z.w_size),d.arraySet(he,ne,ge-Z.w_size,Z.w_size,0),ne=he,ge=Z.w_size),ae=b.avail_in,le=b.next_in,W=b.input,b.avail_in=ge,b.next_in=0,b.input=ne,bt(Z);Z.lookahead>=F;){for(O=Z.strstart,C=Z.lookahead-(F-1);Z.ins_h=(Z.ins_h<<Z.hash_shift^Z.window[O+F-1])&Z.hash_mask,Z.prev[O&Z.w_mask]=Z.head[Z.ins_h],Z.head[Z.ins_h]=O,O++,--C;);Z.strstart=O,Z.lookahead=F-1,bt(Z)}return Z.strstart+=Z.lookahead,Z.block_start=Z.strstart,Z.insert=Z.lookahead,Z.lookahead=0,Z.match_length=Z.prev_length=F-1,Z.match_available=0,b.next_in=le,b.input=W,b.avail_in=ae,Z.wrap=z,g},s.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(i,a,s){"use strict";a.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(i,a,s){"use strict";a.exports=function(l,d){var u=l.state,h=l.next_in,p,m,v,y,g,M,S,w,E,A,T,R,D,X,V,se,F,we,Ee,$,Q,k=l.input,re;p=h+(l.avail_in-5),m=l.next_out,re=l.output,v=m-(d-l.avail_out),y=m+(l.avail_out-257),g=u.dmax,M=u.wsize,S=u.whave,w=u.wnext,E=u.window,A=u.hold,T=u.bits,R=u.lencode,D=u.distcode,X=(1<<u.lenbits)-1,V=(1<<u.distbits)-1;e:do{T<15&&(A+=k[h++]<<T,T+=8,A+=k[h++]<<T,T+=8),se=R[A&X];t:for(;;){if(A>>>=F=se>>>24,T-=F,(F=se>>>16&255)===0)re[m++]=65535&se;else{if(!(16&F)){if((64&F)==0){se=R[(65535&se)+(A&(1<<F)-1)];continue t}if(32&F){u.mode=12;break e}l.msg="invalid literal/length code",u.mode=30;break e}we=65535&se,(F&=15)&&(T<F&&(A+=k[h++]<<T,T+=8),we+=A&(1<<F)-1,A>>>=F,T-=F),T<15&&(A+=k[h++]<<T,T+=8,A+=k[h++]<<T,T+=8),se=D[A&V];r:for(;;){if(A>>>=F=se>>>24,T-=F,!(16&(F=se>>>16&255))){if((64&F)==0){se=D[(65535&se)+(A&(1<<F)-1)];continue r}l.msg="invalid distance code",u.mode=30;break e}if(Ee=65535&se,T<(F&=15)&&(A+=k[h++]<<T,(T+=8)<F&&(A+=k[h++]<<T,T+=8)),g<(Ee+=A&(1<<F)-1)){l.msg="invalid distance too far back",u.mode=30;break e}if(A>>>=F,T-=F,(F=m-v)<Ee){if(S<(F=Ee-F)&&u.sane){l.msg="invalid distance too far back",u.mode=30;break e}if(Q=E,($=0)===w){if($+=M-F,F<we){for(we-=F;re[m++]=E[$++],--F;);$=m-Ee,Q=re}}else if(w<F){if($+=M+w-F,(F-=w)<we){for(we-=F;re[m++]=E[$++],--F;);if($=0,w<we){for(we-=F=w;re[m++]=E[$++],--F;);$=m-Ee,Q=re}}}else if($+=w-F,F<we){for(we-=F;re[m++]=E[$++],--F;);$=m-Ee,Q=re}for(;2<we;)re[m++]=Q[$++],re[m++]=Q[$++],re[m++]=Q[$++],we-=3;we&&(re[m++]=Q[$++],1<we&&(re[m++]=Q[$++]))}else{for($=m-Ee;re[m++]=re[$++],re[m++]=re[$++],re[m++]=re[$++],2<(we-=3););we&&(re[m++]=re[$++],1<we&&(re[m++]=re[$++]))}break}}break}}while(h<p&&m<y);h-=we=T>>3,A&=(1<<(T-=we<<3))-1,l.next_in=h,l.next_out=m,l.avail_in=h<p?p-h+5:5-(h-p),l.avail_out=m<y?y-m+257:257-(m-y),u.hold=A,u.bits=T}},{}],49:[function(i,a,s){"use strict";var l=i("../utils/common"),d=i("./adler32"),u=i("./crc32"),h=i("./inffast"),p=i("./inftrees"),m=1,v=2,y=0,g=-2,M=1,S=852,w=592;function E($){return($>>>24&255)+($>>>8&65280)+((65280&$)<<8)+((255&$)<<24)}function A(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new l.Buf16(320),this.work=new l.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function T($){var Q;return $&&$.state?(Q=$.state,$.total_in=$.total_out=Q.total=0,$.msg="",Q.wrap&&($.adler=1&Q.wrap),Q.mode=M,Q.last=0,Q.havedict=0,Q.dmax=32768,Q.head=null,Q.hold=0,Q.bits=0,Q.lencode=Q.lendyn=new l.Buf32(S),Q.distcode=Q.distdyn=new l.Buf32(w),Q.sane=1,Q.back=-1,y):g}function R($){var Q;return $&&$.state?((Q=$.state).wsize=0,Q.whave=0,Q.wnext=0,T($)):g}function D($,Q){var k,re;return $&&$.state?(re=$.state,Q<0?(k=0,Q=-Q):(k=1+(Q>>4),Q<48&&(Q&=15)),Q&&(Q<8||15<Q)?g:(re.window!==null&&re.wbits!==Q&&(re.window=null),re.wrap=k,re.wbits=Q,R($))):g}function X($,Q){var k,re;return $?(re=new A,($.state=re).window=null,(k=D($,Q))!==y&&($.state=null),k):g}var V,se,F=!0;function we($){if(F){var Q;for(V=new l.Buf32(512),se=new l.Buf32(32),Q=0;Q<144;)$.lens[Q++]=8;for(;Q<256;)$.lens[Q++]=9;for(;Q<280;)$.lens[Q++]=7;for(;Q<288;)$.lens[Q++]=8;for(p(m,$.lens,0,288,V,0,$.work,{bits:9}),Q=0;Q<32;)$.lens[Q++]=5;p(v,$.lens,0,32,se,0,$.work,{bits:5}),F=!1}$.lencode=V,$.lenbits=9,$.distcode=se,$.distbits=5}function Ee($,Q,k,re){var Pe,ce=$.state;return ce.window===null&&(ce.wsize=1<<ce.wbits,ce.wnext=0,ce.whave=0,ce.window=new l.Buf8(ce.wsize)),re>=ce.wsize?(l.arraySet(ce.window,Q,k-ce.wsize,ce.wsize,0),ce.wnext=0,ce.whave=ce.wsize):(re<(Pe=ce.wsize-ce.wnext)&&(Pe=re),l.arraySet(ce.window,Q,k-re,Pe,ce.wnext),(re-=Pe)?(l.arraySet(ce.window,Q,k-re,re,0),ce.wnext=re,ce.whave=ce.wsize):(ce.wnext+=Pe,ce.wnext===ce.wsize&&(ce.wnext=0),ce.whave<ce.wsize&&(ce.whave+=Pe))),0}s.inflateReset=R,s.inflateReset2=D,s.inflateResetKeep=T,s.inflateInit=function($){return X($,15)},s.inflateInit2=X,s.inflate=function($,Q){var k,re,Pe,ce,De,de,Me,j,U,be,ve,me,bt,mt,Ve,tt,kt,dt,Dr,Yt,b,ne,Z,O,C=0,z=new l.Buf8(4),ae=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!$||!$.state||!$.output||!$.input&&$.avail_in!==0)return g;(k=$.state).mode===12&&(k.mode=13),De=$.next_out,Pe=$.output,Me=$.avail_out,ce=$.next_in,re=$.input,de=$.avail_in,j=k.hold,U=k.bits,be=de,ve=Me,ne=y;e:for(;;)switch(k.mode){case M:if(k.wrap===0){k.mode=13;break}for(;U<16;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if(2&k.wrap&&j===35615){z[k.check=0]=255&j,z[1]=j>>>8&255,k.check=u(k.check,z,2,0),U=j=0,k.mode=2;break}if(k.flags=0,k.head&&(k.head.done=!1),!(1&k.wrap)||(((255&j)<<8)+(j>>8))%31){$.msg="incorrect header check",k.mode=30;break}if((15&j)!=8){$.msg="unknown compression method",k.mode=30;break}if(U-=4,b=8+(15&(j>>>=4)),k.wbits===0)k.wbits=b;else if(b>k.wbits){$.msg="invalid window size",k.mode=30;break}k.dmax=1<<b,$.adler=k.check=1,k.mode=512&j?10:12,U=j=0;break;case 2:for(;U<16;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if(k.flags=j,(255&k.flags)!=8){$.msg="unknown compression method",k.mode=30;break}if(57344&k.flags){$.msg="unknown header flags set",k.mode=30;break}k.head&&(k.head.text=j>>8&1),512&k.flags&&(z[0]=255&j,z[1]=j>>>8&255,k.check=u(k.check,z,2,0)),U=j=0,k.mode=3;case 3:for(;U<32;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}k.head&&(k.head.time=j),512&k.flags&&(z[0]=255&j,z[1]=j>>>8&255,z[2]=j>>>16&255,z[3]=j>>>24&255,k.check=u(k.check,z,4,0)),U=j=0,k.mode=4;case 4:for(;U<16;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}k.head&&(k.head.xflags=255&j,k.head.os=j>>8),512&k.flags&&(z[0]=255&j,z[1]=j>>>8&255,k.check=u(k.check,z,2,0)),U=j=0,k.mode=5;case 5:if(1024&k.flags){for(;U<16;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}k.length=j,k.head&&(k.head.extra_len=j),512&k.flags&&(z[0]=255&j,z[1]=j>>>8&255,k.check=u(k.check,z,2,0)),U=j=0}else k.head&&(k.head.extra=null);k.mode=6;case 6:if(1024&k.flags&&(de<(me=k.length)&&(me=de),me&&(k.head&&(b=k.head.extra_len-k.length,k.head.extra||(k.head.extra=new Array(k.head.extra_len)),l.arraySet(k.head.extra,re,ce,me,b)),512&k.flags&&(k.check=u(k.check,re,me,ce)),de-=me,ce+=me,k.length-=me),k.length))break e;k.length=0,k.mode=7;case 7:if(2048&k.flags){if(de===0)break e;for(me=0;b=re[ce+me++],k.head&&b&&k.length<65536&&(k.head.name+=String.fromCharCode(b)),b&&me<de;);if(512&k.flags&&(k.check=u(k.check,re,me,ce)),de-=me,ce+=me,b)break e}else k.head&&(k.head.name=null);k.length=0,k.mode=8;case 8:if(4096&k.flags){if(de===0)break e;for(me=0;b=re[ce+me++],k.head&&b&&k.length<65536&&(k.head.comment+=String.fromCharCode(b)),b&&me<de;);if(512&k.flags&&(k.check=u(k.check,re,me,ce)),de-=me,ce+=me,b)break e}else k.head&&(k.head.comment=null);k.mode=9;case 9:if(512&k.flags){for(;U<16;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if(j!==(65535&k.check)){$.msg="header crc mismatch",k.mode=30;break}U=j=0}k.head&&(k.head.hcrc=k.flags>>9&1,k.head.done=!0),$.adler=k.check=0,k.mode=12;break;case 10:for(;U<32;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}$.adler=k.check=E(j),U=j=0,k.mode=11;case 11:if(k.havedict===0)return $.next_out=De,$.avail_out=Me,$.next_in=ce,$.avail_in=de,k.hold=j,k.bits=U,2;$.adler=k.check=1,k.mode=12;case 12:if(Q===5||Q===6)break e;case 13:if(k.last){j>>>=7&U,U-=7&U,k.mode=27;break}for(;U<3;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}switch(k.last=1&j,U-=1,3&(j>>>=1)){case 0:k.mode=14;break;case 1:if(we(k),k.mode=20,Q!==6)break;j>>>=2,U-=2;break e;case 2:k.mode=17;break;case 3:$.msg="invalid block type",k.mode=30}j>>>=2,U-=2;break;case 14:for(j>>>=7&U,U-=7&U;U<32;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if((65535&j)!=(j>>>16^65535)){$.msg="invalid stored block lengths",k.mode=30;break}if(k.length=65535&j,U=j=0,k.mode=15,Q===6)break e;case 15:k.mode=16;case 16:if(me=k.length){if(de<me&&(me=de),Me<me&&(me=Me),me===0)break e;l.arraySet(Pe,re,ce,me,De),de-=me,ce+=me,Me-=me,De+=me,k.length-=me;break}k.mode=12;break;case 17:for(;U<14;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if(k.nlen=257+(31&j),j>>>=5,U-=5,k.ndist=1+(31&j),j>>>=5,U-=5,k.ncode=4+(15&j),j>>>=4,U-=4,286<k.nlen||30<k.ndist){$.msg="too many length or distance symbols",k.mode=30;break}k.have=0,k.mode=18;case 18:for(;k.have<k.ncode;){for(;U<3;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}k.lens[ae[k.have++]]=7&j,j>>>=3,U-=3}for(;k.have<19;)k.lens[ae[k.have++]]=0;if(k.lencode=k.lendyn,k.lenbits=7,Z={bits:k.lenbits},ne=p(0,k.lens,0,19,k.lencode,0,k.work,Z),k.lenbits=Z.bits,ne){$.msg="invalid code lengths set",k.mode=30;break}k.have=0,k.mode=19;case 19:for(;k.have<k.nlen+k.ndist;){for(;tt=(C=k.lencode[j&(1<<k.lenbits)-1])>>>16&255,kt=65535&C,!((Ve=C>>>24)<=U);){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if(kt<16)j>>>=Ve,U-=Ve,k.lens[k.have++]=kt;else{if(kt===16){for(O=Ve+2;U<O;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if(j>>>=Ve,U-=Ve,k.have===0){$.msg="invalid bit length repeat",k.mode=30;break}b=k.lens[k.have-1],me=3+(3&j),j>>>=2,U-=2}else if(kt===17){for(O=Ve+3;U<O;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}U-=Ve,b=0,me=3+(7&(j>>>=Ve)),j>>>=3,U-=3}else{for(O=Ve+7;U<O;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}U-=Ve,b=0,me=11+(127&(j>>>=Ve)),j>>>=7,U-=7}if(k.have+me>k.nlen+k.ndist){$.msg="invalid bit length repeat",k.mode=30;break}for(;me--;)k.lens[k.have++]=b}}if(k.mode===30)break;if(k.lens[256]===0){$.msg="invalid code -- missing end-of-block",k.mode=30;break}if(k.lenbits=9,Z={bits:k.lenbits},ne=p(m,k.lens,0,k.nlen,k.lencode,0,k.work,Z),k.lenbits=Z.bits,ne){$.msg="invalid literal/lengths set",k.mode=30;break}if(k.distbits=6,k.distcode=k.distdyn,Z={bits:k.distbits},ne=p(v,k.lens,k.nlen,k.ndist,k.distcode,0,k.work,Z),k.distbits=Z.bits,ne){$.msg="invalid distances set",k.mode=30;break}if(k.mode=20,Q===6)break e;case 20:k.mode=21;case 21:if(6<=de&&258<=Me){$.next_out=De,$.avail_out=Me,$.next_in=ce,$.avail_in=de,k.hold=j,k.bits=U,h($,ve),De=$.next_out,Pe=$.output,Me=$.avail_out,ce=$.next_in,re=$.input,de=$.avail_in,j=k.hold,U=k.bits,k.mode===12&&(k.back=-1);break}for(k.back=0;tt=(C=k.lencode[j&(1<<k.lenbits)-1])>>>16&255,kt=65535&C,!((Ve=C>>>24)<=U);){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if(tt&&(240&tt)==0){for(dt=Ve,Dr=tt,Yt=kt;tt=(C=k.lencode[Yt+((j&(1<<dt+Dr)-1)>>dt)])>>>16&255,kt=65535&C,!(dt+(Ve=C>>>24)<=U);){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}j>>>=dt,U-=dt,k.back+=dt}if(j>>>=Ve,U-=Ve,k.back+=Ve,k.length=kt,tt===0){k.mode=26;break}if(32&tt){k.back=-1,k.mode=12;break}if(64&tt){$.msg="invalid literal/length code",k.mode=30;break}k.extra=15&tt,k.mode=22;case 22:if(k.extra){for(O=k.extra;U<O;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}k.length+=j&(1<<k.extra)-1,j>>>=k.extra,U-=k.extra,k.back+=k.extra}k.was=k.length,k.mode=23;case 23:for(;tt=(C=k.distcode[j&(1<<k.distbits)-1])>>>16&255,kt=65535&C,!((Ve=C>>>24)<=U);){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if((240&tt)==0){for(dt=Ve,Dr=tt,Yt=kt;tt=(C=k.distcode[Yt+((j&(1<<dt+Dr)-1)>>dt)])>>>16&255,kt=65535&C,!(dt+(Ve=C>>>24)<=U);){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}j>>>=dt,U-=dt,k.back+=dt}if(j>>>=Ve,U-=Ve,k.back+=Ve,64&tt){$.msg="invalid distance code",k.mode=30;break}k.offset=kt,k.extra=15&tt,k.mode=24;case 24:if(k.extra){for(O=k.extra;U<O;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}k.offset+=j&(1<<k.extra)-1,j>>>=k.extra,U-=k.extra,k.back+=k.extra}if(k.offset>k.dmax){$.msg="invalid distance too far back",k.mode=30;break}k.mode=25;case 25:if(Me===0)break e;if(me=ve-Me,k.offset>me){if((me=k.offset-me)>k.whave&&k.sane){$.msg="invalid distance too far back",k.mode=30;break}bt=me>k.wnext?(me-=k.wnext,k.wsize-me):k.wnext-me,me>k.length&&(me=k.length),mt=k.window}else mt=Pe,bt=De-k.offset,me=k.length;for(Me<me&&(me=Me),Me-=me,k.length-=me;Pe[De++]=mt[bt++],--me;);k.length===0&&(k.mode=21);break;case 26:if(Me===0)break e;Pe[De++]=k.length,Me--,k.mode=21;break;case 27:if(k.wrap){for(;U<32;){if(de===0)break e;de--,j|=re[ce++]<<U,U+=8}if(ve-=Me,$.total_out+=ve,k.total+=ve,ve&&($.adler=k.check=k.flags?u(k.check,Pe,ve,De-ve):d(k.check,Pe,ve,De-ve)),ve=Me,(k.flags?j:E(j))!==k.check){$.msg="incorrect data check",k.mode=30;break}U=j=0}k.mode=28;case 28:if(k.wrap&&k.flags){for(;U<32;){if(de===0)break e;de--,j+=re[ce++]<<U,U+=8}if(j!==(4294967295&k.total)){$.msg="incorrect length check",k.mode=30;break}U=j=0}k.mode=29;case 29:ne=1;break e;case 30:ne=-3;break e;case 31:return-4;default:return g}return $.next_out=De,$.avail_out=Me,$.next_in=ce,$.avail_in=de,k.hold=j,k.bits=U,(k.wsize||ve!==$.avail_out&&k.mode<30&&(k.mode<27||Q!==4))&&Ee($,$.output,$.next_out,ve-$.avail_out)?(k.mode=31,-4):(be-=$.avail_in,ve-=$.avail_out,$.total_in+=be,$.total_out+=ve,k.total+=ve,k.wrap&&ve&&($.adler=k.check=k.flags?u(k.check,Pe,ve,$.next_out-ve):d(k.check,Pe,ve,$.next_out-ve)),$.data_type=k.bits+(k.last?64:0)+(k.mode===12?128:0)+(k.mode===20||k.mode===15?256:0),(be==0&&ve===0||Q===4)&&ne===y&&(ne=-5),ne)},s.inflateEnd=function($){if(!$||!$.state)return g;var Q=$.state;return Q.window&&(Q.window=null),$.state=null,y},s.inflateGetHeader=function($,Q){var k;return $&&$.state?(2&(k=$.state).wrap)==0?g:((k.head=Q).done=!1,y):g},s.inflateSetDictionary=function($,Q){var k,re=Q.length;return $&&$.state?(k=$.state).wrap!==0&&k.mode!==11?g:k.mode===11&&d(1,Q,re,0)!==k.check?-3:Ee($,Q,re,re)?(k.mode=31,-4):(k.havedict=1,y):g},s.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(i,a,s){"use strict";var l=i("../utils/common"),d=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],u=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],h=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],p=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];a.exports=function(m,v,y,g,M,S,w,E){var A,T,R,D,X,V,se,F,we,Ee=E.bits,$=0,Q=0,k=0,re=0,Pe=0,ce=0,De=0,de=0,Me=0,j=0,U=null,be=0,ve=new l.Buf16(16),me=new l.Buf16(16),bt=null,mt=0;for($=0;$<=15;$++)ve[$]=0;for(Q=0;Q<g;Q++)ve[v[y+Q]]++;for(Pe=Ee,re=15;1<=re&&ve[re]===0;re--);if(re<Pe&&(Pe=re),re===0)return M[S++]=20971520,M[S++]=20971520,E.bits=1,0;for(k=1;k<re&&ve[k]===0;k++);for(Pe<k&&(Pe=k),$=de=1;$<=15;$++)if(de<<=1,(de-=ve[$])<0)return-1;if(0<de&&(m===0||re!==1))return-1;for(me[1]=0,$=1;$<15;$++)me[$+1]=me[$]+ve[$];for(Q=0;Q<g;Q++)v[y+Q]!==0&&(w[me[v[y+Q]]++]=Q);if(V=m===0?(U=bt=w,19):m===1?(U=d,be-=257,bt=u,mt-=257,256):(U=h,bt=p,-1),$=k,X=S,De=Q=j=0,R=-1,D=(Me=1<<(ce=Pe))-1,m===1&&852<Me||m===2&&592<Me)return 1;for(;;){for(se=$-De,we=w[Q]<V?(F=0,w[Q]):w[Q]>V?(F=bt[mt+w[Q]],U[be+w[Q]]):(F=96,0),A=1<<$-De,k=T=1<<ce;M[X+(j>>De)+(T-=A)]=se<<24|F<<16|we|0,T!==0;);for(A=1<<$-1;j&A;)A>>=1;if(A!==0?(j&=A-1,j+=A):j=0,Q++,--ve[$]==0){if($===re)break;$=v[y+w[Q]]}if(Pe<$&&(j&D)!==R){for(De===0&&(De=Pe),X+=k,de=1<<(ce=$-De);ce+De<re&&!((de-=ve[ce+De])<=0);)ce++,de<<=1;if(Me+=1<<ce,m===1&&852<Me||m===2&&592<Me)return 1;M[R=j&D]=Pe<<24|ce<<16|X-S|0}}return j!==0&&(M[X+j]=$-De<<24|4194304),E.bits=Pe,0}},{"../utils/common":41}],51:[function(i,a,s){"use strict";a.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(i,a,s){"use strict";var l=i("../utils/common"),d=0,u=1;function h(C){for(var z=C.length;0<=--z;)C[z]=0}var p=0,m=29,v=256,y=v+1+m,g=30,M=19,S=2*y+1,w=15,E=16,A=7,T=256,R=16,D=17,X=18,V=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],se=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],F=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],we=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Ee=new Array(2*(y+2));h(Ee);var $=new Array(2*g);h($);var Q=new Array(512);h(Q);var k=new Array(256);h(k);var re=new Array(m);h(re);var Pe,ce,De,de=new Array(g);function Me(C,z,ae,le,W){this.static_tree=C,this.extra_bits=z,this.extra_base=ae,this.elems=le,this.max_length=W,this.has_stree=C&&C.length}function j(C,z){this.dyn_tree=C,this.max_code=0,this.stat_desc=z}function U(C){return C<256?Q[C]:Q[256+(C>>>7)]}function be(C,z){C.pending_buf[C.pending++]=255&z,C.pending_buf[C.pending++]=z>>>8&255}function ve(C,z,ae){C.bi_valid>E-ae?(C.bi_buf|=z<<C.bi_valid&65535,be(C,C.bi_buf),C.bi_buf=z>>E-C.bi_valid,C.bi_valid+=ae-E):(C.bi_buf|=z<<C.bi_valid&65535,C.bi_valid+=ae)}function me(C,z,ae){ve(C,ae[2*z],ae[2*z+1])}function bt(C,z){for(var ae=0;ae|=1&C,C>>>=1,ae<<=1,0<--z;);return ae>>>1}function mt(C,z,ae){var le,W,he=new Array(w+1),ge=0;for(le=1;le<=w;le++)he[le]=ge=ge+ae[le-1]<<1;for(W=0;W<=z;W++){var fe=C[2*W+1];fe!==0&&(C[2*W]=bt(he[fe]++,fe))}}function Ve(C){for(var z=0;z<y;z++)C.dyn_ltree[2*z]=0;for(z=0;z<g;z++)C.dyn_dtree[2*z]=0;for(z=0;z<M;z++)C.bl_tree[2*z]=0;C.dyn_ltree[2*T]=1,C.opt_len=C.static_len=0,C.last_lit=C.matches=0}function tt(C){8<C.bi_valid?be(C,C.bi_buf):0<C.bi_valid&&(C.pending_buf[C.pending++]=C.bi_buf),C.bi_buf=0,C.bi_valid=0}function kt(C,z,ae,le){var W=2*z,he=2*ae;return C[W]<C[he]||C[W]===C[he]&&le[z]<=le[ae]}function dt(C,z,ae){for(var le=C.heap[ae],W=ae<<1;W<=C.heap_len&&(W<C.heap_len&&kt(z,C.heap[W+1],C.heap[W],C.depth)&&W++,!kt(z,le,C.heap[W],C.depth));)C.heap[ae]=C.heap[W],ae=W,W<<=1;C.heap[ae]=le}function Dr(C,z,ae){var le,W,he,ge,fe=0;if(C.last_lit!==0)for(;le=C.pending_buf[C.d_buf+2*fe]<<8|C.pending_buf[C.d_buf+2*fe+1],W=C.pending_buf[C.l_buf+fe],fe++,le===0?me(C,W,z):(me(C,(he=k[W])+v+1,z),(ge=V[he])!==0&&ve(C,W-=re[he],ge),me(C,he=U(--le),ae),(ge=se[he])!==0&&ve(C,le-=de[he],ge)),fe<C.last_lit;);me(C,T,z)}function Yt(C,z){var ae,le,W,he=z.dyn_tree,ge=z.stat_desc.static_tree,fe=z.stat_desc.has_stree,Ie=z.stat_desc.elems,rt=-1;for(C.heap_len=0,C.heap_max=S,ae=0;ae<Ie;ae++)he[2*ae]!==0?(C.heap[++C.heap_len]=rt=ae,C.depth[ae]=0):he[2*ae+1]=0;for(;C.heap_len<2;)he[2*(W=C.heap[++C.heap_len]=rt<2?++rt:0)]=1,C.depth[W]=0,C.opt_len--,fe&&(C.static_len-=ge[2*W+1]);for(z.max_code=rt,ae=C.heap_len>>1;1<=ae;ae--)dt(C,he,ae);for(W=Ie;ae=C.heap[1],C.heap[1]=C.heap[C.heap_len--],dt(C,he,1),le=C.heap[1],C.heap[--C.heap_max]=ae,C.heap[--C.heap_max]=le,he[2*W]=he[2*ae]+he[2*le],C.depth[W]=(C.depth[ae]>=C.depth[le]?C.depth[ae]:C.depth[le])+1,he[2*ae+1]=he[2*le+1]=W,C.heap[1]=W++,dt(C,he,1),2<=C.heap_len;);C.heap[--C.heap_max]=C.heap[1],(function(Xe,Ft){var Br,lr,yn,wt,Un,mi,Mr=Ft.dyn_tree,to=Ft.max_code,Xo=Ft.stat_desc.static_tree,Jo=Ft.stat_desc.has_stree,Nc=Ft.stat_desc.extra_bits,ps=Ft.stat_desc.extra_base,gi=Ft.stat_desc.max_length,vi=0;for(wt=0;wt<=w;wt++)Xe.bl_count[wt]=0;for(Mr[2*Xe.heap[Xe.heap_max]+1]=0,Br=Xe.heap_max+1;Br<S;Br++)gi<(wt=Mr[2*Mr[2*(lr=Xe.heap[Br])+1]+1]+1)&&(wt=gi,vi++),Mr[2*lr+1]=wt,to<lr||(Xe.bl_count[wt]++,Un=0,ps<=lr&&(Un=Nc[lr-ps]),mi=Mr[2*lr],Xe.opt_len+=mi*(wt+Un),Jo&&(Xe.static_len+=mi*(Xo[2*lr+1]+Un)));if(vi!==0){do{for(wt=gi-1;Xe.bl_count[wt]===0;)wt--;Xe.bl_count[wt]--,Xe.bl_count[wt+1]+=2,Xe.bl_count[gi]--,vi-=2}while(0<vi);for(wt=gi;wt!==0;wt--)for(lr=Xe.bl_count[wt];lr!==0;)to<(yn=Xe.heap[--Br])||(Mr[2*yn+1]!==wt&&(Xe.opt_len+=(wt-Mr[2*yn+1])*Mr[2*yn],Mr[2*yn+1]=wt),lr--)}})(C,z),mt(he,rt,C.bl_count)}function b(C,z,ae){var le,W,he=-1,ge=z[1],fe=0,Ie=7,rt=4;for(ge===0&&(Ie=138,rt=3),z[2*(ae+1)+1]=65535,le=0;le<=ae;le++)W=ge,ge=z[2*(le+1)+1],++fe<Ie&&W===ge||(fe<rt?C.bl_tree[2*W]+=fe:W!==0?(W!==he&&C.bl_tree[2*W]++,C.bl_tree[2*R]++):fe<=10?C.bl_tree[2*D]++:C.bl_tree[2*X]++,he=W,rt=(fe=0)===ge?(Ie=138,3):W===ge?(Ie=6,3):(Ie=7,4))}function ne(C,z,ae){var le,W,he=-1,ge=z[1],fe=0,Ie=7,rt=4;for(ge===0&&(Ie=138,rt=3),le=0;le<=ae;le++)if(W=ge,ge=z[2*(le+1)+1],!(++fe<Ie&&W===ge)){if(fe<rt)for(;me(C,W,C.bl_tree),--fe!=0;);else W!==0?(W!==he&&(me(C,W,C.bl_tree),fe--),me(C,R,C.bl_tree),ve(C,fe-3,2)):fe<=10?(me(C,D,C.bl_tree),ve(C,fe-3,3)):(me(C,X,C.bl_tree),ve(C,fe-11,7));he=W,rt=(fe=0)===ge?(Ie=138,3):W===ge?(Ie=6,3):(Ie=7,4)}}h(de);var Z=!1;function O(C,z,ae,le){ve(C,(p<<1)+(le?1:0),3),(function(W,he,ge,fe){tt(W),fe&&(be(W,ge),be(W,~ge)),l.arraySet(W.pending_buf,W.window,he,ge,W.pending),W.pending+=ge})(C,z,ae,!0)}s._tr_init=function(C){Z||((function(){var z,ae,le,W,he,ge=new Array(w+1);for(W=le=0;W<m-1;W++)for(re[W]=le,z=0;z<1<<V[W];z++)k[le++]=W;for(k[le-1]=W,W=he=0;W<16;W++)for(de[W]=he,z=0;z<1<<se[W];z++)Q[he++]=W;for(he>>=7;W<g;W++)for(de[W]=he<<7,z=0;z<1<<se[W]-7;z++)Q[256+he++]=W;for(ae=0;ae<=w;ae++)ge[ae]=0;for(z=0;z<=143;)Ee[2*z+1]=8,z++,ge[8]++;for(;z<=255;)Ee[2*z+1]=9,z++,ge[9]++;for(;z<=279;)Ee[2*z+1]=7,z++,ge[7]++;for(;z<=287;)Ee[2*z+1]=8,z++,ge[8]++;for(mt(Ee,y+1,ge),z=0;z<g;z++)$[2*z+1]=5,$[2*z]=bt(z,5);Pe=new Me(Ee,V,v+1,y,w),ce=new Me($,se,0,g,w),De=new Me(new Array(0),F,0,M,A)})(),Z=!0),C.l_desc=new j(C.dyn_ltree,Pe),C.d_desc=new j(C.dyn_dtree,ce),C.bl_desc=new j(C.bl_tree,De),C.bi_buf=0,C.bi_valid=0,Ve(C)},s._tr_stored_block=O,s._tr_flush_block=function(C,z,ae,le){var W,he,ge=0;0<C.level?(C.strm.data_type===2&&(C.strm.data_type=(function(fe){var Ie,rt=4093624447;for(Ie=0;Ie<=31;Ie++,rt>>>=1)if(1&rt&&fe.dyn_ltree[2*Ie]!==0)return d;if(fe.dyn_ltree[18]!==0||fe.dyn_ltree[20]!==0||fe.dyn_ltree[26]!==0)return u;for(Ie=32;Ie<v;Ie++)if(fe.dyn_ltree[2*Ie]!==0)return u;return d})(C)),Yt(C,C.l_desc),Yt(C,C.d_desc),ge=(function(fe){var Ie;for(b(fe,fe.dyn_ltree,fe.l_desc.max_code),b(fe,fe.dyn_dtree,fe.d_desc.max_code),Yt(fe,fe.bl_desc),Ie=M-1;3<=Ie&&fe.bl_tree[2*we[Ie]+1]===0;Ie--);return fe.opt_len+=3*(Ie+1)+5+5+4,Ie})(C),W=C.opt_len+3+7>>>3,(he=C.static_len+3+7>>>3)<=W&&(W=he)):W=he=ae+5,ae+4<=W&&z!==-1?O(C,z,ae,le):C.strategy===4||he===W?(ve(C,2+(le?1:0),3),Dr(C,Ee,$)):(ve(C,4+(le?1:0),3),(function(fe,Ie,rt,Xe){var Ft;for(ve(fe,Ie-257,5),ve(fe,rt-1,5),ve(fe,Xe-4,4),Ft=0;Ft<Xe;Ft++)ve(fe,fe.bl_tree[2*we[Ft]+1],3);ne(fe,fe.dyn_ltree,Ie-1),ne(fe,fe.dyn_dtree,rt-1)})(C,C.l_desc.max_code+1,C.d_desc.max_code+1,ge+1),Dr(C,C.dyn_ltree,C.dyn_dtree)),Ve(C),le&&tt(C)},s._tr_tally=function(C,z,ae){return C.pending_buf[C.d_buf+2*C.last_lit]=z>>>8&255,C.pending_buf[C.d_buf+2*C.last_lit+1]=255&z,C.pending_buf[C.l_buf+C.last_lit]=255&ae,C.last_lit++,z===0?C.dyn_ltree[2*ae]++:(C.matches++,z--,C.dyn_ltree[2*(k[ae]+v+1)]++,C.dyn_dtree[2*U(z)]++),C.last_lit===C.lit_bufsize-1},s._tr_align=function(C){ve(C,2,3),me(C,T,Ee),(function(z){z.bi_valid===16?(be(z,z.bi_buf),z.bi_buf=0,z.bi_valid=0):8<=z.bi_valid&&(z.pending_buf[z.pending++]=255&z.bi_buf,z.bi_buf>>=8,z.bi_valid-=8)})(C)}},{"../utils/common":41}],53:[function(i,a,s){"use strict";a.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(i,a,s){"use strict";a.exports=typeof setImmediate=="function"?setImmediate:function(){var l=[].slice.apply(arguments);l.splice(1,0,0),setTimeout.apply(null,l)}},{}]},{},[10])(10)})})),s1=U9(),j9=V9(),q9=rl(Z9(),1);function K9(t){switch(t){case"image/jpeg":return"jpg";case"image/png":return"png";case"image/webp":return"webp";case"image/gif":return"gif";case"image/bmp":return"bmp";default:return"png"}}async function Y9(t){if(!t.src)return null;try{const e=await fetch(t.src);if(e.ok)return xe(`Got blob for page ${t.src} from fetch`),await e.blob()}catch(e){xe(`Failed to get blob for page ${t.src} from fetch`,e)}return typeof GM_xmlhttpRequest<"u"?new Promise(e=>{GM_xmlhttpRequest({method:"GET",url:t.src,responseType:"blob",onload:n=>{n.status===200?(xe(`Got blob for page ${t.src} from GM_xmlhttpRequest`),e(n.response)):(xe(`Failed to get blob for page ${t.src} from GM_xmlhttpRequest`,n.statusText),e(null))},onerror:n=>{xe(`Failed to get blob for page ${t.src} from GM_xmlhttpRequest`,n),e(null)}})}):null}async function X9(t){const e=t.ref?.value;if(!e)return null;try{const n=document.createElement("canvas"),i=n.getContext("2d");if(i)return n.width=e.naturalWidth,n.height=e.naturalHeight,i.drawImage(e,0,0),await new Promise(a=>{n.toBlob(s=>{s&&xe(`Got blob for page ${t.src} from canvas`),a(s)},"image/png",1)})}catch(n){xe(`Failed to get blob for page ${t.src} from canvas`,n)}return null}async function J9(t){if(t.blob)return xe(`Got blob for page ${t.src} from cache`),t.blob;const e=await Y9(t)||await X9(t);return e||xe(`Failed to get blob for page ${t.src}`),e}async function Q9(){ze("download","working");const t=new q9.default,e=pe("images")??{},n=pe("manga"),i=n?.pages??0,a=Math.floor(Math.log10(i||1))+1,s=Ce.default.sortBy(Ce.default.entries(e),([h])=>Number(h)),l=[],d=h=>{ze("dialog",{open:!0,title:q("BUTTON_DOWNLOAD"),content:ie`
        <div style='display: flex; flex-direction: column; gap: 10px;'>
          <p>${q("DOWNLOAD_PROGRESS").replace("##num##",h.toString()).replace("##total##",i.toString())}</p>
          <progress value='${h}' max='${i}' style='width: 100%; height: 20px;'></progress>
        </div>
      `,footer:ie`
        <mov-button @click=${()=>ze("download","cancelled")}>
          ${q("CANCEL")}
        </mov-button>
      `})};d(0);let u=0;for(const[h,p]of s){if(pe("download")==="cancelled"){xe("Download cancelled"),ze("dialog",null),ze("download",void 0);return}try{const m=await J9(p);if(m){const v=K9(m.type),y=`Page-${Number(h).toString().padStart(a,"0")}.${v}`;xe(`${y} Added to Zip from Blob`),t.file(y,m,{createFolders:!0,compression:"DEFLATE"})}else l.push(p.src??h)}catch(m){xe(`Error processing page ${h}`,m),l.push(p.src??h)}finally{u+=1,d(u)}}ze("dialog",{open:!0,title:q("BUTTON_DOWNLOAD"),content:ie`
      <div style='display: flex; flex-direction: column; gap: 10px;'>
        <p>${q("GENERATING_ZIP")}</p>
        <progress style='width: 100%; height: 20px;'></progress>
      </div>
    `,footer:ie``}),l.length>0&&(xe("Some images failed to download:",l),t.file("failed_pages.txt",l.join(`
`))),xe("Generating Zip"),t.generateAsync({type:"blob"}).then(h=>{xe("Download Ready");const p=`${n?.title??document.title}.zip`;(0,j9.saveAs)(h,p,{autoBom:!1}),l.length>0?ze("dialog",{open:!0,title:q("DOWNLOAD_INCOMPLETE"),icon:"warning",content:ie`<p>${q("DOWNLOAD_INCOMPLETE_MESSAGE")}</p>`,footer:ie`<mov-button @click=${()=>ze("dialog",null)}>
            ${q("CLOSE")}
          </mov-button>`}):ze("dialog",null)}).catch(h=>{xe("Error generating zip",h),ze("dialog",{open:!0,title:q("WARNING"),icon:"error",content:ie`<p>Error generating zip: ${h.message}</p>`,footer:ie`<mov-button @click=${()=>ze("dialog",null)}>
          ${q("CLOSE")}
        </mov-button>`})}).finally(()=>{ze("download",void 0)})}function l1(){pe("download")!=="working"&&(xe("Downloading Chapter"),Q9().catch(t=>xe("Error downloading chapter",t)))}function e7(){Ti("hidePageControls",t=>!t)}function Go(t){const e=t.currentTarget||t.target,n=e.getAttribute("value")??e.getAttribute("href");t.button!==1&&!t.ctrlKey&&(n&&n!=="#"?window.location.href=(0,s1.sanitizeUrl)(n):e.id==="series"&&(ol()?window.location.href=window.location.pathname:window.history.back()))}function t7(t){if(t)if(J("viewMode").startsWith("Fluid")){const e=pe("chapter").value;if(e){const n=t.getBoundingClientRect(),i=e.getBoundingClientRect();e.scrollBy({left:n.left-i.left,top:n.top-i.top,behavior:"instant"})}}else{const e=t.getBoundingClientRect();window.scrollTo({top:e.top+window.scrollY,left:e.left+window.scrollX,behavior:"instant"})}}sr.listen((t,e,n)=>{n==="scrollToPage"&&t.scrollToPage!==void 0&&(t.scrollToPage<=0?window.scrollTo(0,0):t7(pe("images")?.[t.scrollToPage]?.ref?.value),setTimeout(()=>ze("scrollToPage",void 0),10))});function r7(t){const e=t.detail.value;ze("scrollToPage",typeof e=="string"?parseInt(e,10):e)}function n7(t){ze("scrollToPage",t)}var Tc=typeof navigator<"u"?navigator.userAgent.toLowerCase().indexOf("firefox")>0:!1;function Wo(t,e,n,i){t.addEventListener?t.addEventListener(e,n,i):t.attachEvent&&t.attachEvent(`on${e}`,n)}function fi(t,e,n,i){t&&(t.removeEventListener?t.removeEventListener(e,n,i):t.detachEvent&&t.detachEvent(`on${e}`,n))}function i7(t,e){const n=e.slice(0,e.length-1),i=[];for(let a=0;a<n.length;a++)i.push(t[n[a].toLowerCase()]);return i}function c1(t){typeof t!="string"&&(t=""),t=t.replace(/\s/g,"");const e=t.split(",");let n=e.lastIndexOf("");for(;n>=0;)e[n-1]+=",",e.splice(n,1),n=e.lastIndexOf("");return e}function o7(t,e){const n=t.length>=e.length?t:e,i=t.length>=e.length?e:t;let a=!0;for(let s=0;s<n.length;s++)i.indexOf(n[s])===-1&&(a=!1);return a}function a7(t,e,n){let i=t.keyCode||t.which||t.charCode;if(i&&t.code&&/^Numpad/.test(t.code))return t.code==="NumpadEnter"&&"num_enter"in e?e.num_enter:i;if(t.key){const a=t.key.toLowerCase();if(a in e)return e[a];if(a in n)return n[a];if(/^[0-9]$/.test(t.key))return t.key.charCodeAt(0);if(/^[a-z]$/i.test(t.key))return t.key.toUpperCase().charCodeAt(0)}return t.code&&/^Key[A-Z]$/.test(t.code)&&(i=t.code.charCodeAt(3)),i}var Yi={backspace:8,"⌫":8,tab:9,clear:12,enter:13,"↩":13,return:13,esc:27,escape:27,space:32,left:37,up:38,right:39,down:40,arrowup:38,arrowdown:40,arrowleft:37,arrowright:39,del:46,delete:46,ins:45,insert:45,home:36,end:35,pageup:33,pagedown:34,capslock:20,num_0:96,num_1:97,num_2:98,num_3:99,num_4:100,num_5:101,num_6:102,num_7:103,num_8:104,num_9:105,num_multiply:106,num_add:107,num_enter:108,num_subtract:109,num_decimal:110,num_divide:111,"⇪":20,",":188,".":190,"/":191,"`":192,"-":Tc?173:189,"=":Tc?61:187,";":Tc?59:186,"'":222,"{":219,"}":221,"[":219,"]":221,"\\":220},Ht={"⇧":16,shift:16,"⌥":18,alt:18,option:18,"⌃":17,ctrl:17,control:17,"⌘":91,cmd:91,meta:91,command:91},Uo={16:"shiftKey",18:"altKey",17:"ctrlKey",91:"metaKey",shiftKey:16,ctrlKey:17,altKey:18,metaKey:91},Ye={16:!1,18:!1,17:!1,91:!1},vt={};for(let t=1;t<20;t++)Yi[`f${t}`]=111+t;var ot=[],Vo=new Map,d1=new WeakMap,Zo=null,Xi=null,Ji=null,u1="all",_n=new Map,Yr=t=>Yi[t.toLowerCase()]||Ht[t.toLowerCase()]||t.toUpperCase().charCodeAt(0),s7=t=>Object.keys(Yi).find(e=>Yi[e]===t),l7=t=>Object.keys(Ht).find(e=>Ht[e]===t),h1=t=>{u1=t||"all"},jo=()=>u1||"all",c7=()=>ot.slice(0),d7=()=>ot.map(t=>s7(t)||l7(t)||String.fromCharCode(t)),u7=()=>{const t=[];return Object.keys(vt).forEach(e=>{vt[e].forEach(({key:n,scope:i,mods:a,shortcut:s,splitKey:l})=>{t.push({scope:i,shortcut:s,mods:a,keys:n.split(l).map(d=>Yr(d))})})}),t},f1=t=>{const e=t.composedPath&&t.composedPath()[0]||t.target||t.srcElement,{tagName:n}=e;let i=!0;const a=n==="INPUT"&&!["checkbox","radio","range","button","file","reset","submit","color"].includes(e.type);return(e.isContentEditable||(a||n==="TEXTAREA"||n==="SELECT")&&!e.readOnly)&&(i=!1),i},h7=t=>(typeof t=="string"&&(t=Yr(t)),ot.indexOf(t)!==-1),f7=(t,e)=>{let n,i;t||(t=jo());for(const a in vt)if(Object.prototype.hasOwnProperty.call(vt,a))for(n=vt[a],i=0;i<n.length;)n[i].scope===t?n.splice(i,1).forEach(({element:s})=>Lc(s)):i++;jo()===t&&h1(e||"all")};function qo(){Vo.clear()}function p1(t){const e=d1.get(t);if(e!==void 0)return e;const n=t.code,i=n?Vo.get(n):void 0,a=i!==void 0?i:a7(t,Yi,Ht);return d1.set(t,a),a}function m1(t){let e=p1(t);t.key&&t.key.toLowerCase()==="capslock"&&(e=Yr(t.key));const n=ot.indexOf(e);if(n>=0&&ot.splice(n,1),t.key&&t.key.toLowerCase()==="meta"?(ot.splice(0,ot.length),qo()):t.code&&Vo.delete(t.code),(e===93||e===224)&&(e=91),e in Ye){Ye[e]=!1;for(const i in Ht)Ht[i]===e&&(Er[i]=!1)}}var g1=(t,...e)=>{if(typeof t>"u")Object.keys(vt).forEach(n=>{Array.isArray(vt[n])&&vt[n].forEach(i=>ns(i)),delete vt[n]}),Lc(null);else if(Array.isArray(t))t.forEach(n=>{n.key&&ns(n)});else if(typeof t=="object")t.key&&ns(t);else if(typeof t=="string"){let[n,i]=e;typeof n=="function"&&(i=n,n=""),ns({key:t,scope:n,method:i,splitKey:"+"})}},ns=({key:t,scope:e,method:n,splitKey:i="+"})=>{c1(t).forEach(a=>{const s=a.split(i),l=s[s.length-1],d=l==="*"?"*":Yr(l);if(!vt[d])return;e||(e=jo());const u=s.map(Yr),h=[];vt[d]=vt[d].filter(p=>{const m=(n?p.method===n:!0)&&p.scope===e&&o7(p.key.split(p.splitKey).map(Yr),u);return m&&h.push(p.element),!m}),h.forEach(p=>Lc(p))})};function v1(t,e,n,i,a,s){if(e.element!==i)return;let l;const d=e.mods.length===0&&e.key.split(e.splitKey).length===1&&Yr(e.key)in Ye;if(e.scope===n||e.scope==="all"){l=e.mods.length>0;for(const u in s)Object.prototype.hasOwnProperty.call(s,u)&&(!s[u]&&e.mods.indexOf(+u)>-1||s[u]&&e.mods.indexOf(+u)===-1)&&(l=!1);(e.mods.length===0&&(d||!s[16]&&!s[18]&&!s[17]&&!s[91])||l||e.shortcut==="*")&&(e.keys=[],e.keys=e.keys.concat(a),e.method(t,e)===!1&&(t.preventDefault?t.preventDefault():t.returnValue=!1,t.stopPropagation&&t.stopPropagation(),t.cancelBubble&&(t.cancelBubble=!0)))}}function b1(t,e){const n=vt["*"];let i=p1(t);if(t.key&&t.key.toLowerCase()==="capslock"||!(Er.filter||f1).call(this,t))return;if((i===93||i===224)&&(i=91),t.type==="keydown"&&t.code&&i!==229&&!Vo.has(t.code)&&Vo.set(t.code,i),ot.indexOf(i)===-1&&i!==229&&ot.push(i),["metaKey","ctrlKey","altKey","shiftKey"].forEach(h=>{const p=Uo[h];t[h]&&ot.indexOf(p)===-1?ot.push(p):!t[h]&&ot.indexOf(p)>-1?ot.splice(ot.indexOf(p),1):h==="metaKey"&&t[h]&&(ot=ot.filter(m=>m in Uo||m===i))}),i in Ye){Ye[i]=!0;for(const h in Ht)if(Object.prototype.hasOwnProperty.call(Ht,h)){const p=Uo[Ht[h]];Er[h]=t[p]}if(!n&&!(i in vt))return}for(const h in Ye)Object.prototype.hasOwnProperty.call(Ye,h)&&(Ye[h]=t[Uo[h]]);t.getModifierState&&!(t.altKey&&!t.ctrlKey)&&t.getModifierState("AltGraph")&&(ot.indexOf(17)===-1&&ot.push(17),ot.indexOf(18)===-1&&ot.push(18),Ye[17]=!0,Ye[18]=!0);const a=t.type==="keyup"?ot.slice():ot;let s=Ye;if(t.type==="keyup"){s={};for(const h in Ye)Object.prototype.hasOwnProperty.call(Ye,h)&&(s[h]=Ye[h])}t.type==="keyup"&&i in Ye&&(a.indexOf(i)===-1&&a.push(i),s[i]=!0),t.type==="keyup"&&m1(t);const l=jo();if(n)for(let h=0;h<n.length;h++)(t.type==="keydown"&&n[h].keydown||t.type==="keyup"&&n[h].keyup)&&v1(t,n[h],l,e,a,s);if(!(i in vt))return;const d=vt[i],u=d.length;for(let h=0;h<u;h++)if((t.type==="keydown"&&d[h].keydown||t.type==="keyup"&&d[h].keyup)&&d[h].key){const p=d[h],{splitKey:m}=p,v=p.key.split(m),y=[];for(let g=0;g<v.length;g++)y.push(Yr(v[g]));y.sort().join("")===a.slice().sort().join("")&&v1(t,p,l,e,a,s)}}var Er=function t(e,n,i){ot=[],qo();const a=c1(e);let s=[],l="all",d=document,u=0,h=!1,p=!0,m="+",v=!1,y=!1;if(i===void 0&&typeof n=="function"&&(i=n),Object.prototype.toString.call(n)==="[object Object]"){const g=n;g.scope&&(l=g.scope),g.element&&(d=g.element),g.keyup&&(h=g.keyup),g.keydown!==void 0&&(p=g.keydown),g.capture!==void 0&&(v=g.capture),typeof g.splitKey=="string"&&(m=g.splitKey),g.single===!0&&(y=!0)}for(typeof n=="string"&&(l=n),y&&g1({key:e,scope:l,splitKey:m});u<a.length;u++){const g=a[u].split(m);s=[],g.length>1&&(s=i7(Ht,g));let M=g[g.length-1];M=M==="*"?"*":Yr(M),M in vt||(vt[M]=[]),vt[M].push({keyup:h,keydown:p,scope:l,mods:s,shortcut:a[u],method:i,key:a[u],splitKey:m,element:d})}if(typeof d<"u"&&typeof window<"u"){if(!_n.has(d)){const g=(S=window.event)=>b1(S,d),M=(S=window.event)=>{b1(S,d),m1(S)};_n.set(d,{keydownListener:g,keyupListenr:M,capture:v}),Wo(d,"keydown",g,v),Wo(d,"keyup",M,v)}if(!Zo){const g=M=>{if(M.target===window){ot=[],qo();for(const S in Ye)Ye[S]=!1;for(const S in Ht)t[S]=!1}};Zo={listener:g,capture:v},Wo(window,"focus",g,v),Wo(window,"blur",g,v)}if(!Xi&&typeof document<"u"){const g=()=>{ot=[],qo();for(const w in Ye)Ye[w]=!1;for(const w in Ht)t[w]=!1},M=g,S=g;document.addEventListener("fullscreenchange",M),document.addEventListener("webkitfullscreenchange",S),Xi={fullscreen:M,webkit:S}}Ji||(Ji=()=>{ot=[],qo();for(const g in Ye)Ye[g]=!1;for(const g in Ht)t[g]=!1},Wo(window,"afterprint",Ji))}};function p7(t,e="all"){const n=ot,i={};for(const m in Ye)i[m]=Ye[m];const a={};for(const m in Ht)a[m]=Er[m];const s=Object.values(vt).flat(),l=s.find(m=>m.scope===e&&m.shortcut===t)||s.find(m=>m.scope===e&&m.shortcut==="*"),d=t.split(l?l.splitKey:"+"),u=d[d.length-1],h=Yr(u),p=/^[a-z]$/i.test(u)?`Key${u.toUpperCase()}`:/^[0-9]$/.test(u)?`Digit${u}`:"";try{ot=d.map(Yr);for(const m in Ye)Ye[m]=ot.indexOf(Number(m))!==-1;for(const m in Ht)Er[m]=Ye[Ht[m]];Object.keys(vt).forEach(m=>{vt[m].filter(v=>v.scope===e&&(v.shortcut===t||v.shortcut==="*")).forEach(v=>{if(v&&typeof v.method=="function"){let y;try{y=document.createEvent("KeyboardEvent")}catch{y=document.createEvent("Event")}y.initKeyboardEvent?y.initKeyboardEvent("keydown",!1,!0,window,u,0,Ye[17],Ye[18],Ye[16],Ye[91]):y.initEvent("keydown",!1,!0),Object.defineProperties(y,{key:{value:u},code:{value:p},keyCode:{value:h},which:{value:h},target:{value:v.element},ctrlKey:{value:Ye[17]},altKey:{value:Ye[18]},shiftKey:{value:Ye[16]},metaKey:{value:Ye[91]}}),v.keys=ot.slice(0),v.method(y,v)}})})}finally{ot=n;for(const m in Ye)Ye[m]=i[m];for(const m in Ht)Er[m]=a[m]}}function Lc(t){const e=Object.values(vt).flat(),n=e.findIndex(({element:i})=>i===t);if(e.length<=0||_n.size<=0){if(Array.from(_n.keys()).forEach(i=>{const{keydownListener:a,keyupListenr:s,capture:l}=_n.get(i)||{};a&&s&&(fi(i,"keyup",s,l),fi(i,"keydown",a,l),_n.delete(i))}),_n.clear(),Object.keys(vt).forEach(i=>delete vt[i]),Zo){const{listener:i,capture:a}=Zo;fi(window,"focus",i,a),fi(window,"blur",i,a),Zo=null}Xi&&typeof document<"u"&&(document.removeEventListener("fullscreenchange",Xi.fullscreen),document.removeEventListener("webkitfullscreenchange",Xi.webkit),Xi=null),Ji&&(fi(window,"afterprint",Ji),Ji=null);return}if(n<0&&t){const{keydownListener:i,keyupListenr:a,capture:s}=_n.get(t)||{};i&&a&&(fi(t,"keyup",a,s),fi(t,"keydown",i,s),_n.delete(t))}}var Rc={getPressedKeyString:d7,setScope:h1,getScope:jo,deleteScope:f7,getPressedKeyCodes:c7,getAllKeyCodes:u7,isPressed:h7,filter:f1,trigger:p7,unbind:g1,keyMap:Yi,modifier:Ht,modifierMap:Uo};for(const t in Rc){const e=t;Object.prototype.hasOwnProperty.call(Rc,e)&&(Er[e]=Rc[e])}if(typeof window<"u"){const t=window.hotkeys;Er.noConflict=e=>(e&&window.hotkeys===Er&&(window.hotkeys=t),Er),window.hotkeys=Er}function w1(){const t=pe("chapter").value;if(J("viewMode").startsWith("Fluid")){const e=J("viewMode")==="FluidRTL"?-1:1;t?.scrollBy({top:0,left:J("scrollHeight")*e,behavior:"smooth"}),t&&t.scrollLeft+t.clientWidth>=t.scrollWidth-2&&(ze("autoScroll",!1),xe("Finished auto scroll"))}else window.scrollBy({top:J("scrollHeight"),left:0,behavior:"smooth"}),window.scrollY+window.innerHeight>=document.documentElement.scrollHeight&&(ze("autoScroll",!1),xe("Finished auto scroll"));pe("autoScroll")&&requestAnimationFrame(w1)}function is(){pe("autoScroll")?(ze("autoScroll",!1),xe("Stopped auto scroll")):(ze("autoScroll",!0),requestAnimationFrame(w1),xe("Start auto scroll"))}var os=!1,m7=Ce.default.debounce(()=>{is(),os=!1},500);function g7(){!os&&pe("autoScroll")&&(is(),os=!0),os&&!pe("autoScroll")&&m7()}function v7(){window.addEventListener("wheel",Ce.default.throttle(g7,500))}var sn=class extends st{constructor(...e){super(...e),this.open=!1,this.mode="dialog",this.fullscreen=!1,this.label="",this.withoutHeader=!1,this.lightDismiss=!0}static{this.styles=At`
    :host {
      --panel-overlay-transition: opacity linear 0.25s;
      --panel-overlay-opacity: 0.5;
      --panel-z-index: 1000;
    }

    .backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background-color: #000;
      opacity: 0;
      transition: var(--panel-overlay-transition);
      z-index: var(--panel-z-index);
    }

    :host([open]) .backdrop {
      display: block;
      opacity: var(--panel-overlay-opacity);
    }

    dialog {
      all: unset;
      background-color: var(--theme-background-color, #fff);
      color: var(--theme-text-color, #000);
      z-index: calc(var(--panel-z-index) + 1);
      position: fixed;
      box-shadow: 0 0 25px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      visibility: hidden;
      max-width: 100vw;
      max-height: 100vh;
    }

    :host([open]:not([mode='inline'])) dialog,
    .closing {
      visibility: visible;
    }

    /* Header Styles */
    .header-bar {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--theme-border-color, #e0e0e0);
      flex-shrink: 0;
    }
    .action-item {
      order: 1;
    }
    .header-content {
      order: 2;
      flex-grow: 1;
      text-align: center;
      font-weight: bold;
    }
    .close-button-container {
      order: 3;
      display: flex;
      justify-content: flex-end;
    }
    .action-item,
    .close-button-container {
      min-width: 40px;
    }
    .close-button {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 24px;
      line-height: 1;
      padding: 0;
      color: inherit;
    }
    .content-slot {
      display: block;
      padding: 1rem;
      overflow-y: auto;
      flex-grow: 1;
    }

    .icon-container {
      display: flex;
      justify-content: center;
      padding-block-end: 1rem;
      text-align: center;
    }
    :host([icon='success']) .icon-container mov-icon {
      color: var(--theme-color-success, #28a745);
    }
    :host([icon='error']) .icon-container mov-icon {
      color: var(--theme-color-danger, #dc3545);
    }
    :host([icon='warning']) .icon-container mov-icon {
      color: var(--theme-color-warning, #ffc107);
    }
    :host([icon='info']) .icon-container mov-icon {
      color: var(--theme-color-info, #17a2b8);
    }
    :host([icon='question']) .icon-container mov-icon {
      color: var(--theme-color-secondary, #6c757d);
    }

    /* --- MODE: INLINE --- */
    :host([mode='inline']) {
      display: block;
      width: 500px;
      max-width: 100%;
    }
    :host([mode='inline']) dialog {
      all: unset;
      background-color: var(--theme-background-color, #fff);
      color: var(--theme-text-color, #000);
      box-shadow: none;
      display: flex;
      flex-direction: column;
      visibility: visible;
      position: relative;
      width: 500px;
      max-width: 100%;
      border: 1px solid var(--theme-border-color, #e0e0e0);
      border-radius: 12px;
    }
    :host([mode='inline']) .backdrop {
      display: none;
    }
    :host([mode='inline']) .close-button {
      display: none; /* No close button in inline mode */
    }

    /* --- MODE: DIALOG --- */
    :host([mode='dialog']) {
      --panel-transition: transform 0.15s ease-out, opacity 0.15s ease-out;
    }
    :host([mode='dialog']) dialog {
      opacity: 0;
      transition: var(--panel-transition);
    }
    :host([mode='dialog'][open]) dialog {
      opacity: 1;
    }
    :host([mode='dialog']:not([fullscreen])) dialog {
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.9);
      border-radius: 12px;
      width: var(--dialog-width, 700px);
    }
    :host([mode='dialog']:not([fullscreen])[open]) dialog {
      transform: translate(-50%, -50%) scale(1);
    }
    :host([fullscreen]) {
      --panel-overlay-transition: none;
    }
    :host([fullscreen]) dialog {
      width: 100vw;
      height: 100vh;
      top: 0;
      left: 0;
      transform: translateY(2rem);
      border-radius: 0;
    }
    :host([fullscreen][open]) dialog {
      transform: translateY(0);
    }
  `}close(){this.open=!1}handleCancel(e){e.preventDefault(),this.close()}handleBackdropClick(){this.mode!=="inline"&&this.lightDismiss&&this.close()}handleClick(e){this.mode!=="inline"&&this.lightDismiss&&e.target===this.dialog&&this.close()}updated(e){this.mode!=="inline"&&e.has("open")&&(this.open?(this.dialog.classList.remove("closing"),this.dialog.show(),this.dispatchEvent(new CustomEvent("open",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150)):e.get("open")===!0&&(this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.dialog.classList.add("closing"),setTimeout(()=>{this.dialog.classList.remove("closing"),this.dialog.open&&this.dialog.close(),this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},300)))}render(){return ie`
      <div
        class="backdrop"
        @click=${this.handleBackdropClick}
      ></div>
      <dialog
        part="dialog"
        @cancel=${this.handleCancel}
        @click=${this.handleClick}
      >
        ${this.withoutHeader?"":ie`
          <div
            class="header-bar"
            part="header-bar"
          >
            <div class="action-item">
              <slot name="header-actions"></slot>
            </div>
            <div class="header-content" part="title">
              <slot name="label">${this.label}</slot>
            </div>
            <div
              class="close-button-container"
              part="close-button-container"
            >
              <button
                class="close-button"
                part="close-button"
                @click=${this.close}
                aria-label="Close"
              >
                ${Oc}
              </button>
            </div>
          </div>
        `}
        <div class="content-slot" part="body">
          ${this.icon?ie`
                <div class="icon-container">
                  <mov-icon
                    .name=${b7(this.icon)}
                    size="4rem"
                  ></mov-icon>
                </div>
              `:""}
          <slot></slot>
        </div>
        <slot name="footer" part="footer"></slot>
      </dialog>
    `}};B([Y({type:Boolean,reflect:!0})],sn.prototype,"open",void 0),B([Y({type:String,reflect:!0})],sn.prototype,"mode",void 0),B([Y({type:Boolean,reflect:!0})],sn.prototype,"fullscreen",void 0),B([Y({type:String,reflect:!0})],sn.prototype,"label",void 0),B([Y({type:Boolean,reflect:!0,attribute:"without-header"})],sn.prototype,"withoutHeader",void 0),B([Y({type:Boolean,reflect:!0,attribute:"light-dismiss"})],sn.prototype,"lightDismiss",void 0),B([Y({type:String,reflect:!0})],sn.prototype,"icon",void 0),B([On("dialog")],sn.prototype,"dialog",void 0),sn=B([ft("mov-dialog")],sn);function $c(t){const e=()=>ze("dialog",null);t.timer&&setTimeout(e,t.timer),ze("dialog",{open:!0,icon:t.icon,title:t.title,content:ie`<div style="padding: 1rem;">${W0(t.html)}</div>`,footer:ie`
      <div
        slot="footer"
        style="display: flex; justify-content: flex-end; padding: 0.5rem 1rem 1rem;"
      >
        <mov-button @click=${e}>OK</mov-button>
      </div>
    `})}function b7(t){switch(t){case"info":return"info-circle";case"warning":return"alert-circle";case"success":return"circle-check";case"error":return"circle-x";case"question":return"help";default:return""}}function w7(t){const e=t.currentTarget.value;K0(e==="true")}function _7(t){const e=t.currentTarget.value;Ct("locale",e)}function y7(t){const e=t.currentTarget.value;Ct("loadMode",e)}function k7(t){const e=t.detail.checked;Ct("fitWidthIfOversize",e)}function E7(t){const e=t.currentTarget.value;Ct("navbar",e)}function S7(t){const e=t.currentTarget.value;Ct("pagination",e)}function M7(t){const e=t.detail.checked;Ct("downloadZip",e),e&&$c({title:q("ATTENTION"),html:q("AUTO_DOWNLOAD"),timer:1e4,icon:"info"})}function x7(t){const e=t.detail.checked;Ct("lazyLoadImages",e),e&&$c({title:q("WARNING"),html:q("LAZY_LOAD"),icon:"warning"})}function A7(t){const e=t.detail.value;Ct("lazyStart",typeof e=="string"?parseInt(e,10):e)}function I7(t){const e=t.currentTarget.value;Ct("loadSpeed",e),["Extreme","All"].includes(e)&&$c({title:q("SPEED_WARNING"),html:q("SPEED_WARNING_MESSAGE"),icon:"warning"})}function C7(t){const e=t.detail.value;Ct("zoomStep",typeof e=="string"?parseInt(e,10):e)}function O7(t){const e=t.detail.value,n=typeof e=="string"?parseInt(e,10):e;h3("MinZoom",`#MangaOnlineViewer .PageContent .PageImg {min-width: ${n}vw;}`),Ct("minZoom",n)}function T7(t){const e=t.detail.checked;Ct("hidePageControls",e)}function L7(t){const e=t.currentTarget.value;Ct("header",e)}function R7(t){const e=t.detail.value;Ct("scrollHeight",typeof e=="string"?parseInt(e,10):e)}function _1(t){Ti("scrollHeight",e=>{const n=e+t*25;if(n<=0)return 0;const i=Math.ceil(window.innerHeight/200)*100;return n>=i?i:n})}function $7(t){const e=t.currentTarget.value;Ct("deviceMode",e),ze("device",Al(e))}function P7(){const t=J("navbar");return t==="left"||t==="right"?window.innerWidth-34:window.innerWidth}function D7(){return J("navbar")==="bottom"?window.innerHeight-34:window.innerHeight}function y1(t,e=J("zoomMode"),n=J("zoomValue")){const i=P7(),a=D7();if(e==="width")t.width=i,t.height=void 0;else if(e==="height")t.width=void 0,t.height=a;else if(e==="percent"){const s=t.naturalWidth??t.ref?.value?.naturalWidth;t.width=s?s*(n/100):void 0,t.height=void 0}return t}function Nn(t=J("zoomMode"),e=J("zoomValue")){xe("Zoom",t,e),Oi("zoomMode",t),Oi("zoomValue",e),t==="height"?ze("scrollToPage",pe("currentPage")):ci("header");const n=pe("images"),i=pe("manga"),a={};for(let s=i?.begin??1;s<=(i?.pages??1);s++)a[s]=y1({...n?.[s]},t,e);ze("images",a)}function Qi(t,e=J("zoomValue")){return()=>{Nn(t,e)}}function as(t=1){return()=>{const e=J("zoomValue")+t*J("zoomStep");e>0&&e<500&&Nn("percent",e)}}function B7(t){const e=t.currentTarget.value;Ct("zoomMode",e)}function z7(t){const e=t.detail.value,n=typeof e=="string"?parseInt(e,10):e;Ct("zoomValue",n),Nn("percent",n)}function N7(t){const e=t.detail.value;Nn("percent",typeof e=="string"?parseInt(e,10):e)}function Sr(t){return()=>{Oi("viewMode",t),["FluidLTR","FluidRTL","Book","Manga"].includes(t)?(Oi("zoomMode","height"),Oi("header","click"),Nn("height")):(ci("zoomMode"),ci("zoomValue"),ci("header")),Nn()}}function H7(t){const e=t.currentTarget.value;Ct("viewMode",e),Sr(e)()}function F7(t){const e=J("viewMode")==="FluidRTL"?-1:1;pe("chapter").value?.scrollBy({left:.8*window.innerWidth*t*e,behavior:"smooth"})}function G7(t){const e=pe("currentPage")+t;e<0?ze("scrollToPage",0):e>(pe("manga")?.pages??1)||ze("scrollToPage",e)}function W7(t){window.scrollBy({top:.8*window.innerHeight*t,behavior:"smooth"})}function U7(t){const e=pe("currentPage"),n=pe("manga");if(!n)return;const i=pe("images")??{},a=n.begin??1,s=n.pages??1,l=u=>{if(u<a||u>s)return!1;if(i[u]?.doublePage)return!0;let h=0;for(let p=u-1;p>=a&&!i[p]?.doublePage;p--)h++;return h%2===0};let d;if(t===1)for(d=e+1;d<=s&&!l(d);)d++;else if(l(e))for(d=e-1;d>a&&!l(d);)d--;else for(d=e;d>a&&!l(d);)d--;d<a?ze("scrollToPage",0):d>s?ze("scrollToPage",s):ze("scrollToPage",d)}function k1(t){const e=J("viewMode"),n=J("zoomMode");xe("Scrolling view",e,"zoom",n,"sign",t),e.match(/^(Book|Manga)$/)&&n==="height"?U7(t):e.startsWith("Fluid")?F7(t):n==="height"?G7(t):W7(t)}function Ko(t){const e=pe("manga")?.[t];e&&e!=="#"?window.location.href=(0,s1.sanitizeUrl)(e):t==="series"&&(ol()?window.location.href=window.location.pathname:window.history.back())}var V7={SCROLL_UP(){k1(-1)},SCROLL_DOWN(){k1(1)},NEXT_CHAPTER(){Ko("next")},PREVIOUS_CHAPTER(){Ko("prev")},RETURN_CHAPTER_LIST(){Ko("series")},ENLARGE(){as(1)()},REDUCE(){as(-1)()},RESTORE(){Qi("percent",100)()},FIT_WIDTH(){Qi("width")()},FIT_HEIGHT(){Qi("height")()},SETTINGS(){q0("panel",t=>t==="none"?"settings":"none")},VIEW_MODE_WEBCOMIC(){Sr("WebComic")()},VIEW_MODE_VERTICAL(){Sr("Vertical")()},VIEW_MODE_LEFT(){Sr("FluidRTL")()},VIEW_MODE_RIGHT(){Sr("FluidLTR")()},VIEW_MODE_GALLERY(){Sr("Gallery")()},SCROLL_START(){is()},INCREASE_SPEED(){_1(1)},DECREASE_SPEED(){_1(-1)},TOGGLE_CONTROLS(){Ti("hidePageControls",t=>!t)}};function E1(){document.onkeydown=null,document.onkeyup=null,window.onkeydown=null,window.onkeyup=null,window.onload=null,document.body.onload=null,Er.unbind(),Ce.default.keys(J("keybinds")).forEach(t=>{Er(J("keybinds")[t]?.join(",")??"",Ce.default.throttle(e=>{pe("panel")!=="keybindingsEditor"&&(e.preventDefault(),e.stopImmediatePropagation(),e.stopPropagation(),V7[t]())},100))})}var Hn=class extends st{constructor(...e){super(...e),this.mode="disabled",this.currentPage=1,this.totalPages=1,this.startPage=1}static{this.styles=At`
    :host {
      display: contents; /* Use contents to not interfere with layout */
      font-family:
        system-ui,
        -apple-system,
        sans-serif;
    }

    .slider-pagination {
      display: flex;
      position: fixed;
      bottom: 30px;
      left: 0;
      right: 0;
      background-color: transparent;
      justify-content: center;
      align-items: center;
      gap: 3px;
      width: 100%;
      max-width: 100%;
      z-index: 100;
    }

    .pagination-button {
      background: var(--mov-color-fill-loud);
      border: 1px solid var(--mov-color-fill-loud);
      color: var(--mov-color-on-loud);
      padding: 8px 12px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 36px;
      height: 36px;
    }

    .pagination-button:hover:not(:disabled) {
      opacity: 0.8;
      transform: translateY(-1px);
    }

    .pagination-button:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .pagination-button mov-icon {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .slider-container {
      position: relative;
      max-width: 1000px;
      width: inherit;
      margin: 0 5px;
      --mov-slider-track-height: 4px;
      --mov-slider-thumb-size: 16px;
    }

    .tooltip {
      position: absolute;
      bottom: 45px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--theme-body-background);
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
      z-index: 1001;
    }

    .pagination-button:hover .tooltip {
      opacity: 1;
    }

    .side-arrow {
      position: fixed;
      top: var(--header-height, 50px);
      bottom: 0;
      width: 10vw;
      height: calc(100vh - var(--header-height, 50px));
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 99;
      opacity: 0;
      transition: opacity 0.2s ease-in-out;
      -webkit-tap-highlight-color: transparent;
    }

    .side-arrow:hover {
      background-color: var(--mov-color-primary-alpha-10);
      opacity: 1;
    }

    .side-arrow.left {
      left: 0;
    }

    .side-arrow.right {
      right: 0;
    }

    .side-arrow:active {
      background-color: var(--mov-color-primary-alpha-20);
    }

    .side-arrow mov-icon {
      width: 48px;
      height: 48px;
      fill: var(--mov-color-on-primary);
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5));
    }

    .side-arrow:disabled {
      display: none;
    }
  `}get isFirstPage(){return this.currentPage<=this.startPage}get isLastPage(){return this.currentPage>=this.totalPages-(1-this.startPage)}renderSlider(){return ie`
      <div class="slider-pagination">
        <button
          class="pagination-button"
          @click=${Go}
          value="${this.prev}"
          ?disabled=${Tr(this.prev)||this.prev==="#"}
        >
          <mov-icon name="arrow-big-left"></mov-icon>
          <div class="tooltip">Previous Chapter</div>
        </button>

        <button
          class="pagination-button"
          @click=${this.goToPreviousPage}
          ?disabled=${this.isFirstPage}
        >
          <mov-icon name="chevron-left"></mov-icon>
          <div class="tooltip">Previous Page</div>
        </button>

        <div class="slider-container">
          <mov-slider
            class="pagination-slider"
            min="${this.startPage}"
            max="${this.totalPages}"
            .value="${this.currentPage}"
            show-tooltip
            @input="${r7}"
          ></mov-slider>
        </div>

        <button class="pagination-button" @click=${this.goToNextPage} ?disabled=${this.isLastPage}>
          <mov-icon name="chevron-right"></mov-icon>
          <div class="tooltip">Next Page</div>
        </button>

        <button
          class="pagination-button"
          @click=${Go}
          value="${this.next}"
          ?disabled=${Tr(this.next)||this.next==="#"}
        >
          <mov-icon name="arrow-big-right"></mov-icon>
          <div class="tooltip">Next Chapter</div>
        </button>
      </div>
    `}renderSideArrows(){return ie`
      <div class="arrows-pagination">
        <button
          class="side-arrow left"
          @click=${this.handleLeftArrowClick}
          ?disabled=${this.isFirstPage&&(Tr(this.prev)||this.prev==="#")}
        >
          <mov-icon name="chevron-left"></mov-icon>
        </button>
        <button
          class="side-arrow right"
          @click=${this.handleRightArrowClick}
          ?disabled=${this.isLastPage&&(Tr(this.next)||this.next==="#")}
        >
          <mov-icon name="chevron-right"></mov-icon>
        </button>
      </div>
    `}render(){if(this.mode==="disabled")return We;const e=this.mode==="slider"||this.mode==="both",n=this.mode==="side-arrows"||this.mode==="both";return ie`
      ${e?this.renderSlider():We} ${n?this.renderSideArrows():We}
    `}handleLeftArrowClick(){this.isFirstPage?Ko("prev"):this.goToPreviousPage()}handleRightArrowClick(){this.isLastPage?Ko("next"):this.goToNextPage()}goToPreviousPage(){this.goToPage(this.currentPage-1)}goToNextPage(){this.goToPage(this.currentPage+1)}goToPage(e){ze("scrollToPage",e)}};B([Y({type:String})],Hn.prototype,"mode",void 0),B([Y({type:Number})],Hn.prototype,"currentPage",void 0),B([Y({type:Number})],Hn.prototype,"totalPages",void 0),B([Y({type:Number})],Hn.prototype,"startPage",void 0),B([Y({type:String})],Hn.prototype,"next",void 0),B([Y({type:String})],Hn.prototype,"prev",void 0),Hn=B([ft("manga-pagination")],Hn);var Fn=class extends st{constructor(...e){super(...e),this.open=!1,this.placement="end",this.label="",this.withoutHeader=!1,this.lightDismiss=!0}static{this.styles=At`
    :host {
      --panel-overlay-transition: opacity linear 0.25s;
      --panel-overlay-opacity: 0.5;
      --panel-z-index: 1000;
      --panel-transition: transform 0.25s ease-out;
    }

    .backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background-color: #000;
      opacity: 0;
      transition: var(--panel-overlay-transition);
      z-index: var(--panel-z-index);
    }

    :host([open]) .backdrop {
      display: block;
      opacity: var(--panel-overlay-opacity);
    }

    dialog {
      all: unset;
      background-color: var(--theme-background-color, #fff);
      color: var(--theme-text-color, #000);
      z-index: calc(var(--panel-z-index) + 1);
      position: fixed;
      box-shadow: 0 0 25px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      visibility: hidden;
      max-width: 100vw;
      max-height: 100vh;
      width: 350px;
      top: 0;
      bottom: 0;
      height: 100%;
      transition: var(--panel-transition);
    }

    :host([open]) dialog,
    .closing {
      visibility: visible;
    }

    /* Header Styles */
    .header-bar {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--theme-border-color, #e0e0e0);
      flex-shrink: 0;
    }
    .action-item {
      order: 1;
    }
    .header-content {
      order: 2;
      flex-grow: 1;
      text-align: center;
      font-weight: bold;
    }
    .close-button-container {
      order: 3;
      display: flex;
      justify-content: flex-end;
    }
    .action-item,
    .close-button-container {
      min-width: 40px;
    }
    .close-button {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 24px;
      line-height: 1;
      padding: 0;
      color: inherit;
    }
    .content-slot {
      display: block;
      padding: 1rem;
      overflow-y: auto;
      flex-grow: 1;
    }

    :host([placement='start']) dialog {
      left: 0;
      transform: translateX(-100%);
    }
    :host([placement='end']) dialog {
      right: 0;
      transform: translateX(100%);
    }
    :host([placement='top']) dialog {
      top: 0;
      left: 0;
      width: 100%;
      height: auto;
      transform: translateY(-100%);
    }
    :host([placement='bottom']) dialog {
      bottom: 0;
      left: 0;
      width: 100%;
      height: auto;
      top: auto;
      transform: translateY(100%);
    }
    :host([open]) dialog {
      transform: none;
    }
    :host([placement='end']) .action-item {
      order: 3;
    }
    :host([placement='end']) .header-content {
      order: 2;
    }
    :host([placement='end']) .close-button-container {
      order: 1;
      justify-content: flex-start;
    }
    .footer-slot {
      display: block;
      padding: 1rem;
      border-top: 1px solid var(--theme-border-color, #e0e0e0);
    }
  `}close(){this.open=!1}handleCancel(e){e.preventDefault(),this.close()}handleBackdropClick(){this.lightDismiss&&this.close()}handleClick(e){this.lightDismiss&&e.target===this.dialog&&this.close()}updated(e){e.has("open")&&(this.open?(this.dialog.classList.remove("closing"),this.dialog.show(),this.dispatchEvent(new CustomEvent("open",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},250)):e.get("open")===!0&&(this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.dialog.classList.add("closing"),setTimeout(()=>{this.dialog.classList.remove("closing"),this.dialog.open&&this.dialog.close(),this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},300)))}render(){return ie`
      <div
        class="backdrop"
        @click=${this.handleBackdropClick}
      ></div>
      <dialog
        part="dialog"
        @cancel=${this.handleCancel}
        @click=${this.handleClick}
      >
        ${this.withoutHeader?"":ie`
          <div
            class="header-bar"
            part="header-bar"
          >
            <div class="action-item">
              <slot name="header-actions"></slot>
            </div>
            <div class="header-content" part="title">
              <slot name="label">${this.label}</slot>
            </div>
            <div
              class="close-button-container"
              part="close-button-container"
            >
              <button
                class="close-button"
                part="close-button"
                @click=${this.close}
                aria-label="Close"
              >
                ${Oc}
              </button>
            </div>
          </div>
        `}
        <slot class="content-slot" part="body"></slot>
        <slot name="footer" class="footer-slot" part="footer"></slot>
      </dialog>
    `}};B([Y({type:Boolean,reflect:!0})],Fn.prototype,"open",void 0),B([Y({type:String,reflect:!0})],Fn.prototype,"placement",void 0),B([Y({type:String,reflect:!0})],Fn.prototype,"label",void 0),B([Y({type:Boolean,reflect:!0,attribute:"without-header"})],Fn.prototype,"withoutHeader",void 0),B([Y({type:Boolean,reflect:!0,attribute:"light-dismiss"})],Fn.prototype,"lightDismiss",void 0),B([On("dialog")],Fn.prototype,"dialog",void 0),Fn=B([ft("mov-drawer")],Fn);var pi=class extends st{static{this.styles=At`
    :host {
      position: relative;
      display: inline-block;
    }
    :host([checkable]) {
      --mov-dropdown-item-checkmark-display: inline-block;
    }
    .dropdown-content {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      background-color: var(--theme-background-color, #f9f9f9);
      min-width: 160px;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
      z-index: 100;
      list-style: none;
      padding: 0;
      margin: 4px 0 0;
      border: 1px solid var(--theme-border-color, #ccc);
      border-radius: 5px;
    }
    :host([placement^='top']) .dropdown-content {
      top: auto;
      bottom: 100%;
      margin: 0 0 4px;
    }
    :host([placement$='end']) .dropdown-content {
      left: auto;
      right: 0;
    }
    :host([open]) .dropdown-content {
      display: block;
    }
  `}constructor(){super(),this.open=!1,this.checkable=!1,this.distance=0,this.skidding=0,this.placement="bottom-start",this.boundClickHandler=this.handleClickOutside.bind(this)}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.boundClickHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.boundClickHandler)}handleClickOutside(e){this.open&&!e.composedPath().includes(this)&&this.hide()}show(){this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},150))}toggle(){this.open?this.hide():this.show()}render(){return ie`
      <div
        @click=${this.toggle}
        class="trigger-wrapper"
        part="trigger"
      >
        <slot name="trigger"></slot>
      </div>
      <div
        class="dropdown-content"
        part="menu"
      >
        <slot></slot>
      </div>
    `}};B([Y({type:Boolean,reflect:!0})],pi.prototype,"open",void 0),B([Y({type:Boolean,reflect:!0})],pi.prototype,"checkable",void 0),B([Y({type:Number})],pi.prototype,"distance",void 0),B([Y({type:Number})],pi.prototype,"skidding",void 0),B([Y({type:String})],pi.prototype,"placement",void 0),pi=B([ft("mov-dropdown")],pi);var Gn=class extends st{constructor(...e){super(...e),this.selected=!1,this.checked=!1,this.disabled=!1,this.value="",this.variant="default",this.type="normal"}static{this.styles=At`
    :host {
      display: block;
      min-width: max-content;
    }
    .item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      cursor: pointer;
      color: var(--theme-body-text-color);
      background-color: var(--theme-background-color);
      gap: 10px;
    }
    .item:hover {
      background-color: var(--mov-color-fill-normal);
      color: var(--mov-color-on-normal);
    }
    :host([selected]) .item,
    :host([checked]) .item {
      background-color: var(--mov-color-fill-normal);
      color: var(--mov-color-on-normal);
    }
    :host([disabled]) .item {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }
    :host([variant='danger']) .item {
      color: var(--theme-color-danger, #dc3545);
    }
    .item-content {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .check-icon {
      display: var(--mov-dropdown-item-checkmark-display, none);
      visibility: hidden;
      width: 1.2em;
      height: 1.2em;
    }
    :host([selected]) .check-icon,
    :host([checked]) .check-icon {
      visibility: visible;
    }
    ::slotted([slot='details']) {
      font-size: 0.9em;
      opacity: 0.7;
    }
  `}handleSelect(){this.disabled||this.dispatchEvent(new CustomEvent("wa-select",{detail:{item:this},bubbles:!0,composed:!0}))}render(){return ie`
      <div
        class="item"
        @click=${this.handleSelect}
        part="base"
      >
        <div
          class="item-content"
          part="label"
        >
          <mov-icon
            class="check-icon"
            name="IconCheck"
            part="checkmark"
          ></mov-icon>
          <slot
            name="icon"
            part="icon"
          ></slot>
          <slot></slot>
        </div>
        <slot
          name="details"
          part="details"
        ></slot>
      </div>
    `}};B([Y({type:Boolean,reflect:!0})],Gn.prototype,"selected",void 0),B([Y({type:Boolean,reflect:!0})],Gn.prototype,"checked",void 0),B([Y({type:Boolean,reflect:!0})],Gn.prototype,"disabled",void 0),B([Y({type:String})],Gn.prototype,"value",void 0),B([Y({type:String,reflect:!0})],Gn.prototype,"variant",void 0),B([Y({type:String,reflect:!0})],Gn.prototype,"type",void 0),Gn=B([ft("mov-dropdown-item")],Gn);var Pc=class extends st{constructor(...e){super(...e),this.orientation="horizontal"}static{this.styles=At`
    :host {
      display: block;
    }
    :host([orientation='horizontal']) .divider {
      border-top: 1px solid var(--theme-border-color, #ccc);
      margin: 4px 0;
    }
    :host([orientation='vertical']) .divider {
      border-left: 1px solid var(--theme-border-color, #ccc);
      height: 100%;
      margin: 0 4px;
      display: inline-block;
    }
  `}render(){return ie`<div
      class="divider"
      role="separator"
    ></div>`}};B([Y({type:String,reflect:!0})],Pc.prototype,"orientation",void 0),Pc=B([ft("mov-divider")],Pc);var S1="kbd,.key{white-space:nowrap;text-align:center;background-color:#505050;background-color:gradient(linear, left top, left bottom, from(#3c3c3c), to(#505050));color:#fafafa;text-shadow:-1px -1px #464646;cursor:default;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-size:.85em;font-style:normal;line-height:1;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d;box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d}kbd[title],.key[title]{cursor:help}kbd.dark,.dark-keys kbd,.key.dark,.dark-keys .key{white-space:nowrap;text-align:center;background-color:#505050;background-color:gradient(linear, left top, left bottom, from(#3c3c3c), to(#505050));color:#fafafa;text-shadow:-1px -1px #464646;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-style:normal;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d;box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d}kbd.light,.light-keys kbd,.key.light,.light-keys .key{white-space:nowrap;text-align:center;background-color:#fafafa;background-color:gradient(linear, left top, left bottom, from(#d2d2d2), to(#fff));color:#323232;text-shadow:0 0 2px #fff;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-style:normal;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #fff,inset 0 0 .4em #c8c8c8,0 .1em #828282,0 .11em #0006,0 .1em .11em #000000e6;box-shadow:inset 0 0 1px #fff,inset 0 0 .4em #c8c8c8,0 .1em #828282,0 .11em #0006,0 .1em .11em #000000e6}kbd.so,.so-keys kbd,.key.so,.so-keys .key{white-space:nowrap;text-align:center;color:#242729;text-shadow:0 1px #fff;background-color:#e1e3e5;border:1px solid #adb3b9;border-radius:.272727em;min-width:1em;margin:0 .1em;padding:.1em .6em;font-family:Arial,Helvetica Neue,Helvetica,sans-serif;font-style:normal;line-height:1.4;text-decoration:none;display:inline-block;-webkit-box-shadow:0 1px #0c0d0e33,inset 0 0 0 2px #fff;box-shadow:0 1px #0c0d0e33,inset 0 0 0 2px #fff}kbd.github,.github-keys kbd,.key.github,.github-keys .key{white-space:nowrap;text-align:center;color:#444d56;vertical-align:middle;-webkit-box-sizing:border-box;box-sizing:border-box;min-width:1em;text-shadow:none;background-color:#fafbfc;border:1px solid #c6cbd1;border-bottom-color:#959da5;border-radius:.272727em;padding:.272727em .454545em;font-family:SFMono-Regular,Consolas,Liberation Mono,Menlo,Courier,monospace;font-size:68.75%;font-style:normal;line-height:.909091;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 -1px #959da5;box-shadow:inset 0 -1px #959da5}",Z7=Zr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.StoreController=void 0;var e=class{constructor(n,i){this.host=n,this.atom=i,n.addController(this)}hostConnected(){this.unsubscribe=this.atom.subscribe(()=>{this.host.requestUpdate()})}hostDisconnected(){var n;(n=this.unsubscribe)===null||n===void 0||n.call(this)}get value(){return this.atom.get()}};t.StoreController=e})),Dc=Zr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.MultiStoreController=void 0;var e=class{constructor(n,i){this.host=n,this.atoms=i,n.addController(this)}hostConnected(){this.unsubscribes=this.atoms.map(n=>n.subscribe(()=>this.host.requestUpdate()))}hostDisconnected(){var n;(n=this.unsubscribes)===null||n===void 0||n.forEach(i=>i())}get values(){return this.atoms.map(n=>n.get())}};t.MultiStoreController=e})),j7=Zr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useStores=void 0;var e=Dc();function n(...i){return a=>class extends a{constructor(...s){super(...s),new e.MultiStoreController(this,i)}}}t.useStores=n})),q7=Zr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.withStores=void 0;var e=Dc(),n=(i,a)=>class extends i{constructor(...l){super(...l),new e.MultiStoreController(this,a)}};t.withStores=n})),K7=Zr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.withStores=t.useStores=t.MultiStoreController=t.StoreController=void 0;var e=Z7();Object.defineProperty(t,"StoreController",{enumerable:!0,get:function(){return e.StoreController}});var n=Dc();Object.defineProperty(t,"MultiStoreController",{enumerable:!0,get:function(){return n.MultiStoreController}});var i=j7();Object.defineProperty(t,"useStores",{enumerable:!0,get:function(){return i.useStores}});var a=q7();Object.defineProperty(t,"withStores",{enumerable:!0,get:function(){return a.withStores}})})),eo=K7(),M1=class extends st{static{this.styles=At`
    :host {
      display: inline-flex;
      vertical-align: middle;
      z-index: 100;
    }

    :host(:has(mov-dropdown[open])) {
      z-index: 110;
    }

    .button-group {
      display: flex;
      flex-wrap: wrap;
    }

    ::slotted(mov-button),
    ::slotted(mov-dropdown) {
      margin-inline-start: -1px;
      --mov-border-radius-m: 0;
    }

    ::slotted(mov-button:first-child),
    ::slotted(mov-dropdown:first-child) {
      margin-inline-start: 0;
      --mov-border-radius-m: 0.375rem 0 0 0.375rem;
    }

    ::slotted(mov-button:last-child),
    ::slotted(mov-dropdown:last-child) {
      --mov-border-radius-m: 0 0.375rem 0.375rem 0;
    }

    ::slotted(mov-button:first-child:last-child),
    ::slotted(mov-dropdown:first-child:last-child) {
      --mov-border-radius-m: 0.375rem;
    }

    /* Handling adjacent button groups visual merge */
    :host(.button-group-merged-start) {
      margin-inline-start: -1px;
    }
    :host(.button-group-merged-start) ::slotted(mov-button:first-child),
    :host(.button-group-merged-start) ::slotted(mov-dropdown:first-child) {
      --mov-border-radius-m: 0 0 0 0;
    }

    :host(.button-group-merged-end) ::slotted(mov-button:last-child),
    :host(.button-group-merged-end) ::slotted(mov-dropdown:last-child) {
      --mov-border-radius-m: 0 0 0 0;
    }

    ::slotted(mov-dropdown) {
      display: flex;
    }
  `}render(){return ie`
      <div
        class="button-group"
        role="group"
      >
        <slot></slot>
      </div>
    `}};M1=B([ft("mov-button-group")],M1);var ss=49,Y7=100,X7=class yp{constructor(e){this.prevOffset=0,this.headroom="top",this.headerVisible=!0,this.handleScroll=Ce.default.throttle(()=>{if(this.isAnyDropdownOpen()){this.prevOffset=window.scrollY;return}const i=J("header"),{scrollY:a}=window;let s="none";J("zoomMode")!=="height"&&a+window.innerHeight+Y7>document.body.scrollHeight?s="end":a>this.prevOffset&&a>ss?s="hide":i==="scroll"&&a<this.prevOffset&&a>ss?s="show":i!=="click"&&a<=ss&&(s="top");let l=!1;if(this.headroom!==s&&(this.headroom=s,l=!0),i==="scroll"){const d=s!=="hide";this.headerVisible!==d&&(this.headerVisible=d,l=!0)}l&&this.host.requestUpdate(),this.prevOffset=a},300),this.handleMouseMove=Ce.default.throttle(i=>{if(this.isAnyDropdownOpen()){this.headerVisible||(this.headerVisible=!0,this.host.requestUpdate());return}if(["hover","scroll"].includes(J("header"))){const a=yp.isMouseInsideRegion(i,window.innerWidth,ss*1.5);this.headerVisible!==a&&(this.headerVisible=a,this.host.requestUpdate())}},300),this.toggleHeaderVisibility=()=>{J("header")==="click"&&(this.headerVisible=!this.headerVisible,this.host.requestUpdate())},this.host=e,e.addController(this);const n=J("header");J("zoomMode")==="height"&&["click","hover"].includes(n)&&(this.headerVisible=!1)}hostConnected(){window.addEventListener("scroll",this.handleScroll),window.addEventListener("mousemove",this.handleMouseMove)}hostDisconnected(){window.removeEventListener("scroll",this.handleScroll),window.removeEventListener("mousemove",this.handleMouseMove)}isAnyDropdownOpen(){if(!this.host.shadowRoot)return!1;const e=this.host.shadowRoot.querySelectorAll("mov-dropdown");for(const n of e)if(n.open)return!0;return!1}static isMouseInsideRegion(e,n,i){return e.clientX>=0&&e.clientX<=n&&e.clientY>=0&&e.clientY<=i}},J7=class{constructor(t){this.canvasContext=null,this.host=t,t.addController(this);const e=document.createElement("canvas");this.canvasContext=e.getContext("2d"),this.resizeObserver=new ResizeObserver(()=>this.update())}hostConnected(){}hostDisconnected(){this.resizeObserver.disconnect()}observe(t,e){!t||!e||(this.element=t,this.text=e,this.resizeObserver.disconnect(),this.resizeObserver.observe(this.element),this.update())}update(){if(!this.element||!this.text||!this.canvasContext){this.value=this.text,this.host.requestUpdate();return}const t=window.getComputedStyle(this.element);this.canvasContext.font=`${t.fontWeight} ${t.fontSize} ${t.fontFamily}`;const e=this.text,n=this.element.clientWidth;if(this.canvasContext.measureText(e).width<=n){this.value=e,this.host.requestUpdate();return}const i="...",a=n-this.canvasContext.measureText(i).width;let s="",l="";for(let d=1;d<e.length;d++){const u=e.substring(0,d),h=e.substring(e.length-d);if(this.canvasContext.measureText(u).width+this.canvasContext.measureText(h).width>a)break;s=u,l=h}this.value=`${s}${i}${l}`,this.host.requestUpdate()}};function x1(t=window.location.href){Tr(Li(t))||(xe(`Bookmark Removed ${t}`),Ti("bookmarks",e=>[...e.filter(n=>n.url!==t)]))}function Q7(t){const e=t.currentTarget.value;xe(`Bookmark Removed ${e}`),pr.error({title:q("BOOKMARK_REMOVED"),duration:1e4}),x1(e)}function ew(){ze("panel","bookmarks")}function A1(){const t=pe("currentPage"),e={name:pe("manga")?.title??document.documentElement.title??window.location.hostname,url:window.location.href,page:t,date:new Date().toISOString().slice(0,10)};Li(e.url)?(Ti("bookmarks",n=>[...n.filter(i=>i.url!==e.url)]),pr.error({title:q("BOOKMARK_REMOVED"),duration:1e4})):(Ti("bookmarks",n=>[...n,e]),pr.success({title:q("BOOKMARK_SAVED"),description:q("BOOKMARK_MESSAGE").replace("##num##",t.toString()),duration:1e4}))}function Bc(){ze("panel","none")}function tw(){ze("panel","settings")}function rw(){ze("panel","keybindings")}function nw(t){const e={};Ce.default.keys(t).forEach(n=>{const i=t[n].value;if(i){const a=i.value.split(",").map(s=>s.trim()).filter(s=>s!=="");e[n]=a.length>0?a:void 0}}),Ct("keybinds",e),ze("panel","keybindings"),E1()}function iw(){ze("panel","keybindingsEditor")}var ow="#Header{background-color:var(--theme-background-color);z-index:900;flex-flow:row;justify-content:space-around;align-items:center;gap:10px;padding:0 20px;transition:transform .3s ease-in;display:flex;position:sticky;top:0;left:0;right:0;box-shadow:0 0 25px #00000080}#Header.click{padding-left:60px}@keyframes headroom{0%{transform:translateY(-100%)}to{transform:translateY(0%)}}#Header:not(.visible,.headroom-top,.fixed,.simple){animation:.3s ease-in reverse headroom;position:sticky;top:0;transform:translateY(-100%)}#Header.scroll.headroom-hide:not(.visible){animation:none;position:sticky;top:0;transform:translateY(-100%)}#Header.scroll.headroom-show,#Header.headroom-end,#Header.visible{animation:.3s ease-in headroom;position:sticky;top:0;transform:translateY(0%)}#Header.headroom-top{animation:none}#Header.fixed{animation:none;position:sticky;top:0;transform:translateY(0%)}#Header.simple{animation:none;position:static;top:0;transform:translateY(0%)}#menu{z-index:1;color:var(--theme-body-text-color);width:40px;height:40px;position:fixed}#menu:not(.click),#menu.hide{display:none}#menu.click{z-index:901;opacity:.8;top:25px;left:5px}#Toolbar{order:1}#GlobalFunctions{order:4}#ViewerTitle{order:2;justify-content:center;display:flex}#ZoomControl{flex-direction:column;order:3;align-items:center;gap:3px;min-width:100px;padding:10px 5px;display:flex}#MangaTitle{word-wrap:anywhere;white-space:nowrap;text-overflow:ellipsis;min-width:200px;max-width:40vw;margin:0;padding:2px;font-size:19px;font-weight:400;overflow:hidden}",I1="#Header.mobile,#Header.tablet{flex-flow:wrap;justify-content:center;gap:0;display:flex}.mobile #ViewerTitle,.tablet #ViewerTitle{order:4;min-height:auto}.mobile #Toolbar,.tablet #Toolbar{order:1}#Header.mobile{flex-flow:wrap;justify-content:center;align-items:center}#Header.mobile.click+#Chapter:not(.webcomic,.vertical){position:sticky}.tablet #MangaTitle,.mobile #MangaTitle{max-width:90vw}.mobile #ViewerTitle{order:3;height:auto;margin-top:0;padding:0}.mobile #GlobalFunctions,.tablet #GlobalFunctions{order:2}.mobile .PageFunctions{padding:0}.mobile .PageFunctions .PageButton.Bookmark{opacity:1}.mobile #GlobalFunctions #ZoomSlider,.tablet #GlobalFunctions #ZoomSlider,.mobile .PageFunctions .PageButton:not(.Bookmark),.tablet #Counters,.mobile #ZoomControl,.mobile #ZoomDropdown,.mobile #ViewDropdown,.mobile #FileDropdown :where(:nth-child(3),:nth-child(4)),.mobile #BookMode,.mobile #MangaMode,.tablet #BookMode,.tablet #MangaMode{display:none}",ls=class extends st{static{this.styles=[Ae(ow),Ae(I1),Ae(S1),At``]}constructor(){super(),this.headroomController=new X7(this),this.titleController=new J7(this)}updated(e){super.updated(e),e.has("manga")&&this.manga&&requestAnimationFrame(()=>{this.manga&&this.titleController.observe(this.mangaTitleElement,this.manga?.title??"Manga Online Viewer")})}render(){if(!this.manga)return ie``;const{headroom:e,headerVisible:n}=this.headroomController,i=J("keybinds"),a=s=>{if(pe("device")!=="desktop")return We;const l=i[s];return!l||l.length===0?We:l.map(d=>ie`<kbd slot="details">${d}</kbd>`)};return ie`
      <toggle-button
        id="menu"
        mode="burger"
        class="${It({[J("header")]:!0,hide:["top","end"].includes(e)})}"
        ?active=${n}
        @toggle=${this.headroomController.toggleHeaderVisibility}
      >
      </toggle-button>
      <header
        id="Header"
        class="${It({[J("header")]:!0,[`headroom-${e}`]:!0,visible:n&&["hide","none"].includes(e),[pe("device")]:!0})}"
      >
        <mov-button-group
          id="Toolbar"
          class="${It({"button-group-merged-end":["mobile","tablet"].includes(pe("device"))})}"
        >
          <mov-dropdown id="FileDropdown">
            <mov-button
              slot="trigger"
              title="${q("FILE_MENU")}"
            >
              <mov-icon
                label="File"
                name="IconDotsVertical"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="settings"
              @click=${tw}
            >
              <mov-icon
                slot="icon"
                name="IconSettings"
              ></mov-icon>
              ${q("SETTINGS")} ${a("SETTINGS")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="keybindings"
              @click=${rw}
            >
              <mov-icon
                slot="icon"
                name="IconKeyboard"
              ></mov-icon>
              ${q("KEYBINDINGS")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="bookmarks"
              class="tablets"
              @click=${ew}
            >
              <mov-icon
                slot="icon"
                name="IconBookmarks"
              ></mov-icon>
              ${q("BOOKMARKS")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="AutoScroll"
              class="${It({running:pe("autoScroll")})}"
              @click=${is}
            >
              <mov-icon
                slot="icon"
                name="${pe("autoScroll")?"IconPlayerPause":"IconPlayerPlay"}"
              ></mov-icon>
              ${q("SCROLL_START")} ${a("SCROLL_START")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="pageControls"
              class="tablets phones"
              @click="${e7}"
              ?selected=${J("hidePageControls")}
            >
              <mov-icon
                slot="icon"
                name="IconListNumbers"
              ></mov-icon>
              ${q("TOGGLE_CONTROLS")} ${a("TOGGLE_CONTROLS")}
            </mov-dropdown-item>
          </mov-dropdown>

          <mov-dropdown
            id="ViewDropdown"
            checkable
          >
            <mov-button
              slot="trigger"
              title="${q("VIEW_MENU")}"
            >
              <mov-icon
                label="View"
                name="IconApiBook"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="webComic"
              class="tablets"
              @click="${Sr("WebComic")}"
              ?selected=${J("viewMode")==="WebComic"}
            >
              <mov-icon
                slot="icon"
                name="IconSpacingVertical"
              ></mov-icon>
              ${q("VIEW_MODE_WEBCOMIC")} ${a("VIEW_MODE_WEBCOMIC")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="verticalMode"
              class="tablets"
              @click="${Sr("Vertical")}"
              ?selected=${J("viewMode")==="Vertical"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitDown"
              ></mov-icon>
              ${q("VIEW_MODE_VERTICAL")} ${a("VIEW_MODE_VERTICAL")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="ltrMode"
              @click="${Sr("FluidLTR")}"
              ?selected=${J("viewMode")==="FluidLTR"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitRight"
              ></mov-icon>
              ${q("VIEW_MODE_LEFT")} ${a("VIEW_MODE_LEFT")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="rtlMode"
              @click="${Sr("FluidRTL")}"
              ?selected=${J("viewMode")==="FluidRTL"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitLeft"
              ></mov-icon>
              ${q("VIEW_MODE_RIGHT")} ${a("VIEW_MODE_RIGHT")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="BookMode"
              @click="${Sr("Book")}"
              ?selected=${J("viewMode")==="Book"}
            >
              <mov-icon
                slot="icon"
                name="IconBookArrowRight"
              ></mov-icon>
              ${q("VIEW_MODE_BOOK")} ${a("VIEW_MODE_BOOK")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="MangaMode"
              @click="${Sr("Manga")}"
              ?selected=${J("viewMode")==="Manga"}
            >
              <mov-icon
                slot="icon"
                name="IconBookArrowLeft"
              ></mov-icon>
              ${q("VIEW_MODE_MANGA")} ${a("VIEW_MODE_MANGA")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="GalleryMode"
              @click="${Sr("Gallery")}"
              ?selected=${J("viewMode")==="Gallery"}
            >
              <mov-icon
                slot="icon"
                name="IconLayoutDashboard"
              ></mov-icon>
              ${q("VIEW_MODE_GALLERY")} ${a("VIEW_MODE_GALLERY")}
            </mov-dropdown-item>
          </mov-dropdown>
          <mov-dropdown
            id="ZoomDropdown"
            checkable
          >
            <mov-button
              slot="trigger"
              title="${q("ZOOM_MENU")}"
            >
              <mov-icon
                label="Zoom"
                name="IconZoom"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="enlarge"
              @click="${as()}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomInArea"
              ></mov-icon>
              ${q("ENLARGE")} ${a("ENLARGE")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="restore"
              @click="${Qi("percent",100)}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomPan"
              ></mov-icon>
              ${q("RESTORE")} ${a("RESTORE")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="reduce"
              @click="${as(-1)}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomOutArea"
              ></mov-icon>
              ${q("REDUCE")} ${a("REDUCE")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="fitWidth"
              @click="${Qi("width")}"
              ?selected=${J("zoomMode")==="width"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitWidth"
              ></mov-icon>
              ${q("FIT_WIDTH")} ${a("FIT_WIDTH")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="fitHeight"
              @click="${Qi("height")}"
              ?selected=${J("zoomMode")==="height"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitHeight"
              ></mov-icon>
              ${q("FIT_HEIGHT")} ${a("FIT_HEIGHT")}
            </mov-dropdown-item>
          </mov-dropdown>
        </mov-button-group>
        <mov-button-group
          id="GlobalFunctions"
          class="${It({"button-group-merged-start":["mobile","tablet"].includes(pe("device"))})}"
        >
          <mov-button
            id="series"
            href="${this.manga.series??We}"
            @click=${Go}
            title="${q("RETURN_CHAPTER_LIST")}"
            ?disabled=${!this.manga.series}
          >
            <mov-icon name="IconBooksReturn"></mov-icon>
          </mov-button>
          <mov-button
            id="download"
            title="${q("DOWNLOAD_ZIP")}"
            @click=${l1}
            ?disabled=${pe("download")!=="available"}
            ?loading=${pe("download")==="working"}
          >
            <mov-icon
              name="${pe("download")==="working"?"IconLoader2":"IconFileDownload"}"
            ></mov-icon>
          </mov-button>
          <mov-button
            id="prev"
            href="${this.manga.prev??We}"
            title="${q("PREVIOUS_CHAPTER")}"
            @click=${Go}
            ?disabled=${!this.manga.prev}
          >
            <mov-icon name="IconArrowBigLeft"></mov-icon>
          </mov-button>
          <mov-button
            id="next"
            href="${this.manga.next??We}"
            title="${q("NEXT_CHAPTER")}"
            @click=${Go}
            ?disabled=${!this.manga.next}
          >
            <mov-icon name="IconArrowBigRight"></mov-icon>
          </mov-button>
        </mov-button-group>
        <div id="ViewerTitle">
          <h1
            id="MangaTitle"
            title="${this.manga.title}"
          >
            ${this.titleController.value??this.manga.title}
          </h1>
        </div>
        <div id="ZoomControl">
          <output id="ZoomVal">
            Zoom:
            ${J("zoomMode")==="percent"?`${J("zoomValue")}%`:J("zoomMode")}
          </output>
          <mov-slider
            id="Zoom"
            name="Zoom"
            .value="${J("zoomValue")}"
            min="${J("minZoom")}"
            max="200"
            show-tooltip
            @input=${N7}
          ></mov-slider>
        </div>
      </header>
    `}};B([On("#MangaTitle")],ls.prototype,"mangaTitleElement",void 0),B([Y({type:Object})],ls.prototype,"manga",void 0),ls=B([ft("reader-header"),(0,eo.useStores)(Pt,Ci,sr)],ls);var aw="#BookmarksPanel{text-align:center;--width:100vw}#BookmarksList{flex-direction:column;gap:5px;max-height:60vh;padding:0 5px;display:flex;overflow:auto}.bookmark-item{text-align:left;border-radius:5px;align-items:center;gap:1rem;padding:.75rem 1rem;transition:background-color .15s ease-in-out;display:flex}.bookmark-item:hover{background-color:var(--mov-color-fill-quiet,#8080801a)}.bookmark-info{flex-grow:1;min-width:0}.bookmark-name{font-weight:500}.bookmark-url{white-space:nowrap;text-overflow:ellipsis;color:color-mix(in oklab, var(--theme-body-text-color), transparent 30%);font-size:14px;text-decoration:none;display:block;overflow:hidden}.bookmark-url:hover{text-decoration:underline}.bookmark-details{text-align:right;width:90px;color:color-mix(in oklab, var(--theme-body-text-color), transparent 30%);flex-shrink:0;font-size:14px}.bookmark-details>div{padding:2px 0}.bookmark-actions{flex-shrink:0;gap:.5rem;display:flex}",C1=class extends st{static{this.styles=[Ae(aw)]}listBookmarks(){return nl(J("bookmarks"))?[q("LIST_EMPTY")]:J("bookmarks").map((e,n)=>ie`
        <div
          id="Bookmark${n+1}"
          class="bookmark-item"
        >
          <div class="bookmark-info">
            <div class="bookmark-name">${e.name}</div>
            <a
              class="bookmark-url"
              href="${e.url}"
              target="_blank"
              >${e.url}</a
            >
          </div>
          <div class="bookmark-details">
            <div class="bookmark-date">${new Date(e.date).toISOString().slice(0,10)}</div>
            <div class="bookmark-page">Page: ${e.page}</div>
          </div>
          <div class="bookmark-actions">
            <a
              href="${e.url}"
              target="_blank"
            >
              <mov-button
                title="Open Bookmark"
                size="small"
              >
                <mov-icon
                  name="IconExternalLink"
                  size="16px"
                ></mov-icon>
              </mov-button>
            </a>
            <mov-button
              title="Delete Bookmark"
              size="small"
              value="${e.url}"
              @click=${Q7}
            >
              <mov-icon
                name="IconTrash"
                size="16px"
              ></mov-icon>
            </mov-button>
          </div>
        </div>
      `)}render(){return ie`
      <mov-dialog
        id="BookmarksPanel"
        ?open=${pe("panel")==="bookmarks"}
        light-dismiss
        @close=${Bc}
      >
        <mov-button
          class="Bookmark"
          title="${q("BOOKMARK")}"
          @click=${A1}
          slot="header-actions"
        >
          <mov-icon
            name="${Li()===void 0?"IconBookmark":"IconBookmarkOff"}"
            size="24px"
          ></mov-icon>
        </mov-button>
        <h2 slot="header">${q("BOOKMARKS")}</h2>
        <h2 slot="label">${q("BOOKMARKS")}</h2>
        <div id="BookmarksList">${this.listBookmarks()}</div>
      </mov-dialog>
    `}};C1=B([ft("bookmark-panel"),(0,eo.useStores)(Pt,Ci,sr)],C1);function*sw(t,e){const n=typeof e=="function";if(t!==void 0){let i=-1;for(const a of t)i>-1&&(yield n?e(i):e),i++,yield a}}var lw="#KeybindingsPanel div{line-height:1.5em}#KeybindingsPanel #KeybindingsList{grid-template-columns:1fr 2fr;gap:5px;display:grid}#KeybindingsPanel .ControlButton{justify-content:center;align-items:center;gap:.5em;margin-left:3px;padding:5px 10px}#KeybindingsPanel label{display:ruby}#KeybindingsPanel input{width:100%;display:inline-block}#KeybindingsPanel #HotKeysRules{grid-column:span 2}",O1=class extends st{constructor(...e){super(...e),this.keybindsRefs=Ce.default.keys(J("keybinds")).reduce((n,i)=>(n[i]=ml(),n),{})}static{this.styles=[Ae(lw),Ae(S1)]}keybindList(){const e=J("keybinds");return Ce.default.keys(e).map(n=>{const i=e[n]?.length?sw(e[n]?.map(a=>ie`<kbd class="dark">${a}</kbd>`)," / "):"";return ie`<span>${q(n)}:</span> <span>${i}</span>`})}keybindEditor(){const e=J("keybinds");return Ce.default.keys(e).map(n=>ie`<label for="${n}">${q(n)}:</label>
          <input
            type="text"
            class="KeybindInput"
            id="${n}"
            name="${n}"
            value="${e[n]?.join(" , ")??We}"
            ${vl(this.keybindsRefs[n])}
          />`)}render(){return ie`
      <mov-drawer
        id="KeybindingsPanel"
        ?open=${pe("panel").startsWith("keybindings")}
        placement="end"
        @close=${Bc}
      >
        <h2 slot="label">${q("KEYBINDINGS")}</h2>
        <div
          class="controls"
          slot="header-actions"
        >
          ${pe("panel")==="keybindingsEditor"?ie` <mov-button
                id="SaveKeybindings"
                type="button"
                title="${q("SAVE_KEYBINDS")}"
                @click=${()=>nw(this.keybindsRefs)}
              >
                <mov-icon
                  name="IconDeviceFloppy"
                  size="16px"
                  slot="start"
                ></mov-icon>
                ${q("BUTTON_SAVE")}
              </mov-button>`:ie` <mov-button
                id="EditKeybindings"
                type="button"
                title="${q("EDIT_KEYBINDS")}"
                @click=${iw}
              >
                <mov-icon
                  name="IconPencil"
                  size="16px"
                  slot="start"
                ></mov-icon>
                ${q("BUTTON_EDIT")}
              </mov-button>`}
        </div>
        <div id="KeybindingsList">
          ${pe("panel")==="keybindingsEditor"?this.keybindEditor():this.keybindList()}
        </div>
        <div id="HotKeysRules">${W0(q("KEYBIND_RULES"))}</div>
      </mov-drawer>
    `}};O1=B([ft("keybindings-panel"),(0,eo.useStores)(Pt,Ci,sr)],O1);function*cw(t,e){if(t!==void 0){let n=0;for(const i of t)yield e(i,n++)}}function cs(t,e=1){return Array(t).fill(0).map((n,i)=>i+1).filter(n=>n>=e)}function ds(t){const e=t.replace(/[\t\n\r]/gim,"").replace(/\s\s+/g," ");return`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(e).replace(/\(/g,"%28").replace(/\)/g,"%29")}`}var GI=Ce.default.values($t).map(t=>t[900]);function T1(t){t.deltaY&&(t.currentTarget.scrollLeft+=t.deltaY+t.deltaX,t.preventDefault())}function dw(t){t.deltaY&&(t.currentTarget.scrollLeft-=t.deltaY-t.deltaX,t.preventDefault())}var uw=":host{--nav-collapsed-size:34px;--nav-expanded-size:200px;--header-height:80px}#Navigation{color:var(--theme-text-color);background-color:var(--theme-hightlight-color);box-sizing:border-box;white-space:nowrap;text-align:center;z-index:1000;gap:5px;line-height:0;transition:all .3s;display:flex;position:fixed;overflow:hidden}#Thumbnails{flex-grow:1;justify-content:flex-start;gap:5px;display:flex}#Navigation.horizontal #Thumbnails{flex-direction:row;overflow:auto hidden}#Navigation.vertical #Thumbnails{flex-direction:column;justify-content:flex-start;overflow:hidden auto}#Navigation.left #Thumbnails{direction:rtl}:host(:not([forceExpanded])) #Navigation:not(:hover) #Thumbnails{display:none}#NavigationCounters{text-align:center;white-space:nowrap;flex-shrink:0;justify-content:center;align-items:center;gap:.5rem;padding:5px;line-height:1rem;display:flex}#Navigation.horizontal{height:var(--nav-collapsed-size);flex-direction:column;width:100%;left:0;right:0}:host([forceExpanded]) #Navigation.horizontal,#Navigation.horizontal:hover{height:var(--nav-expanded-size)}#Navigation.bottom{bottom:0}#Navigation.vertical{width:var(--nav-collapsed-size);flex-direction:row;height:100%;transition:top .3s,height .3s,width .3s;bottom:0}:host([forceExpanded]) #Navigation.vertical,#Navigation.vertical:hover{width:var(--nav-expanded-size)}#Navigation.left{flex-direction:row-reverse;left:0}#Navigation.right{right:0}#Navigation.vertical #NavigationCounters{writing-mode:vertical-rl;transform:rotate(180deg)}#Navigation.right #NavigationCounters{transform:rotate(0)}#Navigation.vertical.header{top:var(--header-height);height:calc(100% - var(--header-height))}#Navigation .Thumbnail{justify-content:center;align-items:center;width:150px;height:150px;margin:0 5px;display:inline-flex;position:relative}.ThumbnailIndex{color:var(--mov-color-on-loud);background-color:var(--mov-color-fill-loud);opacity:.9;text-align:center;z-index:1;width:100%;font-weight:600;line-height:1.2rem;display:block;position:absolute;bottom:30%;left:0}.ThumbnailImg{cursor:pointer;background-position:50%;background-repeat:no-repeat;background-size:48px 48px;min-width:80px;max-width:150px;min-height:150px;max-height:150px;display:inline-block}",Yo=class extends st{constructor(...e){super(...e),this.mode="bottom",this.forceExpanded=!1,this.isHiding=!1}static{this.styles=[Ae(uw),At`
      #Navigation {
        transition: opacity 0.2s ease-in-out;
      }
      #Navigation.hiding {
        opacity: 0;
        /* Disable transition during position change to avoid animating the hide */
        transition: none;
      }

      .Thumbnail .ThumbnailImg[src=''],
      .Thumbnail .ThumbnailImg:not([src]) {
        background-image: url('${Ae(ds(Sl))}');
      }

      .Thumbnail .ThumbnailImg.imgBroken {
        background-image: url('${Ae(ds(Ml))}');
      }
    `]}willUpdate(e){e.has("mode")&&(this.isHiding=!0)}updated(e){e.has("mode")&&this.isHiding&&setTimeout(()=>{this.isHiding=!1},50)}render(){if(this.mode==="disabled")return We;const e=pe("manga"),n={horizontal:this.mode==="bottom",vertical:this.mode!=="bottom",left:this.mode==="left",right:this.mode==="right",bottom:this.mode==="bottom",hiding:this.isHiding},i=pe("images")||{},a=Ce.default.keys(i).filter(s=>{const l=parseInt(s,10);return l>=(e?.begin??1)&&l<=(e?.pages??1)&&i[l]?.status==="loaded"}).length;return ie`
      <nav
        id="Navigation"
        class="${It(n)}"
      >
        <div
          id="NavigationCounters"
          class="ControlLabel"
        >
          ${I9}
          <i>${a}</i> /
          <b> ${(e?.pages??1)-((e?.begin??1)-1)} </b>
          ${q("PAGES_LOADED")}
          <span>: ${pe("currentPage")}</span>
        </div>
        <div
          id="Thumbnails"
          @wheel=${this.mode==="bottom"?T1:null}
        >
          ${cw(cs(e?.pages??1,e?.begin??1),s=>ie` <figure
                id="Thumbnail${s}"
                class="Thumbnail"
                role="button"
                tabindex="0"
                title="Go to page ${s}"
                @click=${()=>n7(s)}
              >
                <img
                  id="ThumbnailImg${s}"
                  alt=""
                  class="ThumbnailImg"
                  src=${pe("images")?.[s]?.src??We}
                />
                <figcaption class="ThumbnailIndex">${s}</figcaption>
              </figure>`)}
        </div>
      </nav>
    `}};B([Y({type:String})],Yo.prototype,"mode",void 0),B([Y({type:Boolean})],Yo.prototype,"forceExpanded",void 0),B([Ut()],Yo.prototype,"isHiding",void 0),Yo=B([ft("navbar-thumbnails"),(0,eo.useStores)(Pt,Ci,sr)],Yo);function hw(){const t=li()?"true":"false";return ie` <div class="ControlLabel">
    ${q("SCOPE")}
    <segmented-control
      .value=${t}
      @change=${w7}
    >
      <segmented-control-option
        value="false"
        label=${q("GLOBAL")}
        icon="IconWorldCog"
      ></segmented-control-option>
      <segmented-control-option
        value="true"
        label=${window.location.hostname}
        icon="IconLocationCog"
      ></segmented-control-option>
    </segmented-control>
  </div>`}function fw(){return Ai.map(t=>ie`
      <option
        value="${t.ID}"
        ?selected=${J("locale")===t.ID}
      >
        ${t.NAME}
      </option>
    `)}function pw(){return ie` <div class="ControlLabel locale">
    ${q("LANGUAGE")}
    <select
      id="locale"
      @change="${_7}"
    >
      ${fw()}
    </select>
  </div>`}function mw(){const t=J("deviceMode");return ie` <div class="ControlLabel">
    ${q("DEVICE_MODE")}
    <segmented-control
      .value=${t}
      @change=${$7}
    >
      <segmented-control-option
        value="auto"
        label=${q("DEVICE_MODE_AUTO")}
        icon="IconAdjustmentsHorizontal"
      ></segmented-control-option>
      <segmented-control-option
        value="desktop"
        label=${q("DEVICE_MODE_DESKTOP")}
        icon="IconDeviceDesktop"
      ></segmented-control-option>
      <segmented-control-option
        value="tablet"
        label=${q("DEVICE_MODE_TABLET")}
        icon="IconDeviceTablet"
      ></segmented-control-option>
      <segmented-control-option
        value="mobile"
        label=${q("DEVICE_MODE_MOBILE")}
        icon="IconDeviceMobile"
      ></segmented-control-option>
    </segmented-control>
  </div>`}var gw=()=>ie`${hw()} ${mw()} ${pw()}`;function vw(){return ie`
    <div class="ControlLabel loadMode">
      ${q("DEFAULT_LOAD_MODE")}
      <select
        id="loadMode"
        @change="${y7}"
      >
        <option
          value="wait"
          ?selected=${J("loadMode")==="wait"}
        >
          ${q("LOAD_MODE_NORMAL")}
        </option>
        <option
          value="always"
          ?selected=${J("loadMode")==="always"}
        >
          ${q("LOAD_MODE_ALWAYS")}
        </option>
        <option
          value="never"
          ?selected=${J("loadMode")==="never"}
        >
          ${q("LOAD_MODE_NEVER")}
        </option>
      </select>
    </div>
  `}function bw(){return ie`
    <div class="ControlLabel PagesPerSecond">
      ${q("LOAD_SPEED")}
      <select
        id="PagesPerSecond"
        @change="${I7}"
      >
        <option
          value="Safe"
          ?selected=${J("loadSpeed")==="Safe"}
        >
          ${q("SLOWLY")} (Safe)
        </option>
        <option
          value="Standard"
          ?selected=${J("loadSpeed")==="Standard"}
        >
          ${q("NORMAL")} (Standard)
        </option>
        <option
          value="Faster"
          ?selected=${J("loadSpeed")==="Faster"}
        >
          ${q("FAST")} (Faster)
        </option>
        <option
          value="Extreme"
          ?selected=${J("loadSpeed")==="Extreme"}
        >
          ${q("EXTREME")} (Extreme)
        </option>
        <option
          value="All"
          ?selected=${J("loadSpeed")==="All"}
        >
          ${q("ALL_PAGES")} (All)
        </option>
      </select>
    </div>
  `}var ww=()=>ie`${vw()} ${bw()}`;function _w(){return ie`
    <div class="ControlLabel fitIfOversize">
      ${q("FIT_WIDTH_OVERSIZED")}
      <mov-switch
        name="fitIfOversize"
        ?checked=${J("fitWidthIfOversize")}
        @change=${k7}
      ></mov-switch>
    </div>
    <div class="ControlLabel downloadZip">
      ${q("DOWNLOAD_IMAGES")}
      <mov-switch
        name="downloadZip"
        ?checked=${J("downloadZip")}
        @change=${M7}
      ></mov-switch>
    </div>
    <div class="ControlLabel hidePageControls">
      ${q("HIDE_CONTROLS")}
      <mov-switch
        name="hidePageControls"
        ?checked=${J("hidePageControls")}
        @change=${T7}
      ></mov-switch>
    </div>
    <div class="ControlLabel lazyLoadImages">
      ${q("LAZY_LOAD_IMAGES_ENABLE")}
      <mov-switch
        name="lazyLoadImages"
        ?checked=${J("lazyLoadImages")}
        @change=${x7}
      ></mov-switch>
    </div>
  `}function yw(){return ie`
    <div
      class="${It({ControlLabel:!0,lazyStart:!0,ControlLabelItem:!0,show:J("lazyLoadImages")})}"
    >
      <span>
        ${q("LAZY_LOAD_IMAGES")}
        <output
          id="lazyStartVal"
          class="RangeValue"
          for="lazyStart"
        >
          ${J("lazyStart")}
        </output>
      </span>
      <mov-slider
        name="lazyStart"
        id="lazyStart"
        .value="${J("lazyStart")}"
        min="5"
        max="100"
        step="5"
        show-tooltip
        show-ticks
        tick-count="3"
        @input="${A7}"
      ></mov-slider>
    </div>
  `}function kw(){return ie`
    <div class="ControlLabel headerType">
      ${q("HEADER_TYPE")}
      <segmented-control
        .value=${J("header")}
        @change=${L7}
        labelPosition="bottom"
      >
        <segmented-control-option
          value="hover"
          label=${q("HEADER_HOVER")}
          icon="arrows-move"
        ></segmented-control-option>
        <segmented-control-option
          value="scroll"
          label=${q("HEADER_SCROLL")}
          icon="arrows-vertical"
        ></segmented-control-option>
        <segmented-control-option
          value="click"
          label=${q("HEADER_CLICK")}
          icon="hand-click"
        ></segmented-control-option>
        <segmented-control-option
          value="fixed"
          label=${q("HEADER_FIXED")}
          icon="pin"
        ></segmented-control-option>
        <segmented-control-option
          value="simple"
          label=${q("HEADER_SIMPLE")}
          icon="box-align-top"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}function Ew(){return ie`
    <div class="ControlLabel pagination">
      ${q("PAGINATION_TYPE")}
      <segmented-control
        .value=${J("pagination")}
        @change=${S7}
        labelPosition="side"
      >
        <segmented-control-option
          value="disabled"
          label=${q("PAGINATION_DISABLED")}
          icon="x"
        ></segmented-control-option>
        <segmented-control-option
          value="slider"
          label=${q("PAGINATION_SLIDER")}
          icon="adjustments-horizontal"
        ></segmented-control-option>
        <segmented-control-option
          value="side-arrows"
          label=${q("PAGINATION_ARROWS")}
          icon="arrows-left-right"
        ></segmented-control-option>
        <segmented-control-option
          value="both"
          label=${q("PAGINATION_BOTH")}
          icon="arrows-horizontal"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}function Sw(){return ie`
    <div class="ControlLabel navbarType">
      ${q("NAVBAR_TYPE")}
      <segmented-control
        .value=${J("navbar")}
        @change=${E7}
        labelPosition="tooltip"
      >
        <segmented-control-option
          value="bottom"
          label=${q("NAVBAR_BOTTOM")}
          icon="layout-bottombar"
        ></segmented-control-option>
        <segmented-control-option
          value="left"
          label=${q("NAVBAR_LEFT")}
          icon="layout-sidebar"
        ></segmented-control-option>
        <segmented-control-option
          value="right"
          label=${q("NAVBAR_RIGHT")}
          icon="layout-sidebar-right"
        ></segmented-control-option>
        <segmented-control-option
          value="disabled"
          label=${q("NAVBAR_DISABLED")}
          icon="x"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}function Mw(){return ie`
    <div class="ControlLabel autoScroll">
      <span>
        ${q("AUTO_SCROLL_HEIGHT")}
        <output
          id="scrollHeightVal"
          class="RangeValue"
          for="scrollHeight"
        >
          ${J("scrollHeight")}px
        </output>
      </span>
      <mov-slider
        name="scrollHeight"
        id="scrollHeight"
        .value="${J("scrollHeight")}"
        min="1"
        max="${Math.ceil(window.innerHeight/200)*100}"
        step="1"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${R7}"
      ></mov-slider>
    </div>
  `}var xw=()=>ie`${_w()} ${Ew()} ${yw()} ${kw()} ${Sw()} ${Mw()}`;function Aw(){const t=J("colorScheme")==="dark";Ct("colorScheme",t?"light":"dark"),document.documentElement.classList.remove(t?"dark":"light"),document.documentElement.classList.add(J("colorScheme"))}function us(t){const e=t instanceof CustomEvent?t.detail.value:t.currentTarget.value;Ct("theme",e)}function Iw(){return ie`
    <div class="ControlLabel ColorSchemeSelector">
      <label>${q("COLOR_SCHEME")}</label>
      <toggle-button
        id="ColorScheme"
        mode="theme"
        @click=${Aw}
        ?active=${J("colorScheme")==="dark"}
      >
      </toggle-button>
    </div>
    <div class="ControlLabel ThemeSelector">
      <label>${q("THEME_COLOR")}</label>
      <mov-color-picker
        id="ThemeHex"
        .value="${J("theme")}"
        title="${J("theme")}"
        @input=${us}
        .swatches=${Ce.default.values(Cc)}
      ></mov-color-picker>
    </div>
    <color-palette
      .baseColor="${J("theme")}"
      mode="steps"
      .selected=${J("theme")}
      @change="${us}"
    ></color-palette>
    <span id="ColorRecommendations">
      ${Ce.default.values(Cc).map(t=>ie`<color-swatch
            .color="${t}"
            .selected=${J("theme")}
            @change=${us}
          ></color-swatch>`)}
    </span>
    <details class="ControlLabel">
      <summary>${q("THEME_HUE")} & ${q("THEME_SHADE")}</summary>
      <color-panel
        .selected=${J("theme")}
        @change=${us}
      ></color-panel>
    </details>
  `}function Cw(){return ie` <div class="ControlLabel DefaultZoomMode">
    ${q("DEFAULT_ZOOM_MODE")}
    <segmented-control
      .value=${J("zoomMode")}
      @change=${B7}
      labelPosition="tooltip"
    >
      <segmented-control-option
        value="percent"
        label=${q("PERCENT")}
        icon="file-percent"
      ></segmented-control-option>
      <segmented-control-option
        value="width"
        label=${q("FIT_WIDTH")}
        icon="arrow-autofit-width"
      ></segmented-control-option>
      <segmented-control-option
        value="height"
        label=${q("FIT_HEIGHT")}
        icon="arrow-autofit-height"
      ></segmented-control-option>
    </segmented-control>
  </div>`}function Ow(){return ie`
    <div
      class="${It({ControlLabel:!0,zoomValue:!0,ControlLabelItem:!0,show:J("zoomMode")==="percent"})}"
    >
      <span>
        ${q("DEFAULT_ZOOM")}
        <output
          id="zoomValueVal"
          class="RangeValue"
          for="zoomValue"
        >
          ${J("zoomValue")}%
        </output>
      </span>
      <mov-slider
        name="zoomValue"
        id="zoomValue"
        .value="${J("zoomValue")}"
        min="5"
        max="200"
        step="5"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${z7}"
      ></mov-slider>
    </div>
  `}function Tw(){return ie`
    <div class="ControlLabel minZoom">
      <span>
        ${q("MINIMUM_ZOOM")}
        <output
          id="minZoomVal"
          class="RangeValue"
          for="minZoom"
        >
          ${J("minZoom")}%
        </output>
      </span>
      <mov-slider
        name="minZoom"
        id="minZoom"
        .value="${J("minZoom")}"
        min="25"
        max="100"
        step="5"
        show-tooltip
        show-ticks
        tick-count="4"
        @input="${O7}"
      ></mov-slider>
    </div>
  `}function Lw(){return ie`
    <div class="ControlLabel zoomStep">
      <span>
        ${q("ZOOM_STEP")}
        <output
          id="zoomStepVal"
          class="RangeValue"
          for="zoomStep"
        >
          ${J("zoomStep")}%
        </output>
      </span>
      <mov-slider
        name="zoomStep"
        id="zoomStep"
        .value="${J("zoomStep")}"
        min="10"
        max="50"
        step="5"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${C7}"
      ></mov-slider>
    </div>
  `}function Rw(){return ie`
    <div class="ControlLabel viewMode">
      ${q("DEFAULT_VIEW_MODE")}
      <segmented-control
        .value=${J("viewMode")}
        @change=${H7}
        labelPosition="tooltip"
      >
        <segmented-control-option
          value="Vertical"
          label=${q("VIEW_MODE_VERTICAL")}
          icon="arrow-autofit-down"
        ></segmented-control-option>
        <segmented-control-option
          value="WebComic"
          label=${q("VIEW_MODE_WEBCOMIC")}
          icon="spacing-vertical"
        ></segmented-control-option>
        <segmented-control-option
          value="FluidLTR"
          label=${q("VIEW_MODE_LEFT")}
          icon="arrow-autofit-right"
        ></segmented-control-option>
        <segmented-control-option
          value="FluidRTL"
          label=${q("VIEW_MODE_RIGHT")}
          icon="arrow-autofit-left"
        ></segmented-control-option>
        <segmented-control-option
            value="Book"
            label=${q("VIEW_MODE_BOOK")}
            icon="IconBookArrowRight"
        ></segmented-control-option>
        <segmented-control-option
            value="Manga"
            label=${q("VIEW_MODE_MANGA")}
            icon="IconBookArrowLeft"
        ></segmented-control-option>
        <segmented-control-option
            value="Gallery"
            label=${q("VIEW_MODE_GALLERY")}
            icon="IconLayoutDashboard"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}var $w=()=>ie`${Cw()} ${Ow()} ${Tw()} ${Lw()} ${Rw()}`,Pw="#SettingsPanel{color:var(--theme-text-color)}#SettingsPanel fieldset{border:1px solid var(--theme-body-text-color);border-radius:10px;padding:3px}#SettingsPanel .ControlLabel{flex-flow:wrap;justify-content:space-between;align-items:center;padding:2px;display:flex}#SettingsPanel .ControlLabelItem{justify-content:space-between;align-items:center;display:flex}#SettingsPanel .ControlLabelItem:not(.show){display:none}#SettingsPanel input[type=range]{width:100%}#SettingsPanel .RangeValue{color:var(--mov-color-on-loud);text-align:center;background:var(--mov-color-fill-loud);border-radius:3px;margin-left:8px;padding:2px 5px;line-height:20px;display:inline-block}#SettingsPanel datalist{flex-direction:row;justify-content:space-between;width:100%;display:flex}#SettingsPanel datalist option{writing-mode:vertical-lr;padding:0}#ThemeSelector{width:110px}#ColorRecommendations{flex-flow:wrap;gap:2px;display:flex}#Chapter:not(.Vertical)~#SettingsPanel .verticalSeparator{display:none}#ColorScheme{min-width:28px;min-height:28px;padding:5px}#ResetSettings,#ResetSettings::part(base){width:100%}",L1=class extends st{static{this.styles=[At`
      #SettingsPanel.mobile #SettingsPanelZoom,
      #SettingsPanel.mobile .fitIfOversize,
      #SettingsPanel.mobile .showThumbnails,
      #SettingsPanel.mobile .lazyLoadImages,
      #SettingsPanel.mobile .downloadZip,
      #SettingsPanel.mobile .minZoom,
      #SettingsPanel.mobile .zoomStep,
      #SettingsPanel.mobile .headerType,
      #SettingsPanel.mobile .navbarType,
      #SettingsPanel.mobile .autoScroll {
        display: none;
      }
    `,Ae(Pw)]}render(){return ie`
      <mov-drawer
        id="SettingsPanel"
        ?open=${pe("panel")==="settings"}
        @close=${Bc}
        placement="start"
        class="${pe("device")}"
      >
        <h2 slot="label">${q("SETTINGS")}</h2>
        <mov-button
          id="ResetSettings"
          @click="${y3}"
          title="${q("BUTTON_RESET_SETTINGS")}"
        >
          <mov-icon
            name="IconSettingsOff"
            size="20px"
            slot="start"
          ></mov-icon>
          ${q("BUTTON_RESET_SETTINGS")}
        </mov-button>
        <div class="content">
          <fieldset id="SettingsPanelGeneral">
            <legend>${q("GENERAL")}</legend>
            ${gw()}
          </fieldset>
          <fieldset id="SettingsPanelTheme">
            <legend>${q("THEME")}</legend>
            ${Iw()}
          </fieldset>
          <fieldset id="SettingsPanelLoading">
            <legend>${q("LOADING")}</legend>
            ${ww()}
          </fieldset>
          <fieldset id="SettingsPanelZoom">
            <legend>${q("ZOOM")}</legend>
            ${$w()}
          </fieldset>
          <fieldset id="SettingsPanelOthers">
            <legend>${q("OTHERS")}</legend>
            ${xw()}
          </fieldset>
        </div>
      </mov-drawer>
    `}};L1=B([ft("settings-panel"),(0,eo.useStores)(Pt,Ci,sr)],L1);function Dw(t){return new Promise(function(e,n){var i=new FileReader,a=typeof i.readAsBinaryString=="function";i.onloadend=function(){var s=i.result||"";if(a)return e(s);e(Nw(s))},i.onerror=n,a?i.readAsBinaryString(t):i.readAsArrayBuffer(t)})}function Bw(t){return Dw(t).then(btoa)}function zw(t){return Bw(t).then(function(e){return"data:"+t.type+";base64,"+e})}function Nw(t){for(var e="",n=new Uint8Array(t),i=n.byteLength,a=-1;++a<i;)e+=String.fromCharCode(n[a]);return e}async function Hw(t,e){xe("Fetching page: ",t);try{const n=await(await fetch(t)).text();return new DOMParser().parseFromString(n,e)}catch(n){throw xe("Failed to fetch page: ",n),n}}async function Fw(t){return Hw(t,"text/html")}async function Gw(t,e,n){try{return(await Fw(t)).querySelector(e)?.getAttribute(n)}catch(i){return xe("Failed to get element attribute: ",i),null}}var Ww=class{constructor(t,e){this.queue=[],this.activeCount=0,this.lastRunTime=0;const n={Safe:{concurrency:5,delay:1e3},Standard:{concurrency:5,delay:500},Faster:{concurrency:10,delay:500},Extreme:{concurrency:10,delay:250},All:{concurrency:20,delay:50}}[t];this.maxConcurrency=n.concurrency,this.minDelay=e??n.delay}add(t){this.queue.push(t),this.runNext()}async runNext(){if(this.activeCount>=this.maxConcurrency||this.queue.length===0)return;const t=Date.now()-this.lastRunTime;if(t<this.minDelay){setTimeout(()=>this.runNext(),this.minDelay-t);return}const e=this.queue.shift();if(e){this.activeCount+=1,this.lastRunTime=Date.now();try{await e()}finally{this.activeCount-=1,this.runNext()}}}},zc;function Uw(t){if(t){let e=t.trim();return e.startsWith("//")&&(e=`https:${e}`),e}return""}async function hs(t,e,n){const i=pe("images")?.[e];i?.status&&i.status!=="pending"||(mr(e,()=>({status:"loading"})),zc.add(async()=>{let a=Uw(n),s;try{const l=await fetch(a,t.fetchOptions);if(l.ok){const d=l.headers.get("content-type");d?.startsWith("image/")?(s=await l.blob(),a=await zw(s)):xe("Fetched content is not an image",d)}else xe("Fetch failed with status",l.status)}catch(l){xe("Failed to fetch image",l)}mr(e,()=>({src:a,blob:s,status:"loaded"})),Qt("Loaded Image:",e,"Source:",a)}),t.pages===e&&x1())}async function R1(t,e,n){const i=pe("images")?.[e];i?.status&&i.status!=="pending"||(mr(e,()=>({status:"loading"})),zc.add(async()=>{try{const a=await Gw(n,t.img,t.lazyAttr??"src");a?(mr(e,()=>({status:"pending"})),await hs(t,e,a)):mr(e,()=>({status:"error"}))}catch(a){xe("Failed to get page attribute",a),mr(e,()=>({status:"error"}))}}))}function $1(t,e){cs(e.pages,t).filter((n,i)=>!(e.lazy??J("lazyLoadImages"))||i<=J("lazyStart")).forEach(n=>{R1(e,n,e.listPages[n-1])})}function P1(t,e){cs(e.pages,t).filter((n,i)=>!(e.lazy??J("lazyLoadImages"))||i<=J("lazyStart")).forEach(n=>{hs(e,n,e.listImages[n-1])})}async function Vw(){await al(()=>pe("manga")!==void 0);const t=pe("manga"),e=t.begin??1;zc=new Ww(J("loadSpeed"),t.timer),Qt("Loading Images"),Qt(`Speed: ${J("loadSpeed")}`),Qt(`Lazy: ${t.lazy??J("lazyLoadImages")}, Starting from: ${J("lazyStart")}`),Nn(),e0(t)?(Qt("Method: Images:",t.listImages),P1(e,t)):t0(t)?(Qt("Method: Pages:",t.listPages),$1(e,t)):Ip(t)?(Qt("Method: Brute Force"),t.bruteForce({begin:e,addImg:hs,loadImages(n){P1(e,{...t,listImages:n})},loadPages(n,i,a){$1(e,{...t,listPages:n,img:i,lazyAttr:a})},wait:0})):xe("No Loading Method Found"),sr.listen((n,i,a)=>{if(a==="currentPage"&&n.currentPage>i.currentPage)for(let s=n.currentPage;s<Math.min(n.currentPage+5,t.pages+1);s++)n.images?.[s]?.src!==void 0||n.images?.[s]?.status==="loading"||(e0(t)?hs(t,s,t.listImages[s-1]):t0(t)&&R1(t,s,t.listPages[s-1]))})}function Zw(){const t=pe("images");if(!t)return null;const e=J("viewMode"),n=e==="FluidLTR"||e==="FluidRTL",i=e==="FluidRTL",a=window.innerHeight/2,s=window.innerWidth/2;let l=null;for(const d in t){const u=t[d].ref?.value;if(!u)continue;const h=u?.getBoundingClientRect();let p;n?i?p=h.right:p=h.left:p=h.top,(n?p<=s:p<=a)&&(!l||p>l.edge)&&(l={index:parseInt(d,10),edge:p})}return l?l.index:pe("manga")?.begin??1}function D1(){const t=Zw();t!=null&&pe("currentPage")!==t&&ze("currentPage",t)}function jw(){const t=Ce.default.throttle(()=>{requestAnimationFrame(D1)},100);window.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",t),pe("chapter").value?.addEventListener("scroll",t,{passive:!0}),requestAnimationFrame(D1)}function B1(){if(!pe("chapter").value){setTimeout(B1,50);return}jw()}var z1=Ce.default.debounce(()=>{ze("device",Al()),Nn()},200);async function qw(){await al(()=>pe("manga")!==void 0),E1(),window.addEventListener("resize",z1),window.addEventListener("orientationchange",z1),v7(),B1()}var Kw=Zr(((t,e,n)=>{var i;(function(a,s){typeof i=="function"&&i.amd?i(s):typeof t=="object"?e.exports=s():a.NProgress=s()})(n,function(){var a={};a.version="0.2.0";var s=a.settings={minimum:.08,easing:"ease",positionUsing:"",speed:200,trickle:!0,trickleRate:.02,trickleSpeed:800,showSpinner:!0,barSelector:'[role="bar"]',spinnerSelector:'[role="spinner"]',parent:"body",template:'<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'};a.configure=function(S){var w,E;for(w in S)E=S[w],E!==void 0&&S.hasOwnProperty(w)&&(s[w]=E);return this},a.status=null,a.set=function(S){var w=a.isStarted();S=l(S,s.minimum,1),a.status=S===1?null:S;var E=a.render(!w),A=E.querySelector(s.barSelector),T=s.speed,R=s.easing;return E.offsetWidth,h(function(D){s.positionUsing===""&&(s.positionUsing=a.getPositioningCSS()),p(A,u(S,T,R)),S===1?(p(E,{transition:"none",opacity:1}),E.offsetWidth,setTimeout(function(){p(E,{transition:"all "+T+"ms linear",opacity:0}),setTimeout(function(){a.remove(),D()},T)},T)):setTimeout(D,T)}),this},a.isStarted=function(){return typeof a.status=="number"},a.start=function(){a.status||a.set(0);var S=function(){setTimeout(function(){a.status&&(a.trickle(),S())},s.trickleSpeed)};return s.trickle&&S(),this},a.done=function(S){return!S&&!a.status?this:a.inc(.3+.5*Math.random()).set(1)},a.inc=function(S){var w=a.status;return w?(typeof S!="number"&&(S=(1-w)*l(Math.random()*w,.1,.95)),w=l(w+S,0,.994),a.set(w)):a.start()},a.trickle=function(){return a.inc(Math.random()*s.trickleRate)},(function(){var S=0,w=0;a.promise=function(E){return!E||E.state()==="resolved"?this:(w===0&&a.start(),S++,w++,E.always(function(){w--,w===0?(S=0,a.done()):a.set((S-w)/S)}),this)}})(),a.render=function(S){if(a.isRendered())return document.getElementById("nprogress");v(document.documentElement,"nprogress-busy");var w=document.createElement("div");w.id="nprogress",w.innerHTML=s.template;var E=w.querySelector(s.barSelector),A=S?"-100":d(a.status||0),T=document.querySelector(s.parent),R;return p(E,{transition:"all 0 linear",transform:"translate3d("+A+"%,0,0)"}),s.showSpinner||(R=w.querySelector(s.spinnerSelector),R&&M(R)),T!=document.body&&v(T,"nprogress-custom-parent"),T.appendChild(w),w},a.remove=function(){y(document.documentElement,"nprogress-busy"),y(document.querySelector(s.parent),"nprogress-custom-parent");var S=document.getElementById("nprogress");S&&M(S)},a.isRendered=function(){return!!document.getElementById("nprogress")},a.getPositioningCSS=function(){var S=document.body.style,w="WebkitTransform"in S?"Webkit":"MozTransform"in S?"Moz":"msTransform"in S?"ms":"OTransform"in S?"O":"";return w+"Perspective"in S?"translate3d":w+"Transform"in S?"translate":"margin"};function l(S,w,E){return S<w?w:S>E?E:S}function d(S){return(-1+S)*100}function u(S,w,E){var A;return s.positionUsing==="translate3d"?A={transform:"translate3d("+d(S)+"%,0,0)"}:s.positionUsing==="translate"?A={transform:"translate("+d(S)+"%,0)"}:A={"margin-left":d(S)+"%"},A.transition="all "+w+"ms "+E,A}var h=(function(){var S=[];function w(){var E=S.shift();E&&E(w)}return function(E){S.push(E),S.length==1&&w()}})(),p=(function(){var S=["Webkit","O","Moz","ms"],w={};function E(D){return D.replace(/^-ms-/,"ms-").replace(/-([\da-z])/gi,function(X,V){return V.toUpperCase()})}function A(D){var X=document.body.style;if(D in X)return D;for(var V=S.length,se=D.charAt(0).toUpperCase()+D.slice(1),F;V--;)if(F=S[V]+se,F in X)return F;return D}function T(D){return D=E(D),w[D]||(w[D]=A(D))}function R(D,X,V){X=T(X),D.style[X]=V}return function(D,X){var V=arguments,se,F;if(V.length==2)for(se in X)F=X[se],F!==void 0&&X.hasOwnProperty(se)&&R(D,se,F);else R(D,V[1],V[2])}})();function m(S,w){return(typeof S=="string"?S:g(S)).indexOf(" "+w+" ")>=0}function v(S,w){var E=g(S),A=E+w;m(E,w)||(S.className=A.substring(1))}function y(S,w){var E=g(S),A;m(S,w)&&(A=E.replace(" "+w+" "," "),S.className=A.substring(1,A.length-1))}function g(S){return(" "+(S.className||"")+" ").replace(/\s+/gi," ")}function M(S){S&&S.parentNode&&S.parentNode.removeChild(S)}return a})})),Yw=rl(Kw(),1);function Xw(t,e){const n=t.replace(/[?&]forceReload=\d+$/,"");return`${n+(n.includes("?")?"&":"?")}forceReload=${e}`}function N1(t,e){const n=pe("images")?.[t];if(!n?.src)return;const i=(n.reload??0)+1;if(i>J("maxReload")){xe(`Stopped reloading Page ${t} after ${i} attempts`);return}if(xe(`Reloading Page ${t} (Attempt ${i})`,e),e?.removeAttribute("src"),hm(n.src)||fm(n.src))mr(t,()=>({reload:i})),e?.setAttribute("src",n.src);else{const a=Xw(n.src,i);mr(t,()=>({reload:i,src:a})),e?.setAttribute("src",a)}}function Jw(t){const e=t.currentTarget,n=parseInt(e.value,10),i=pe("images")?.[n]?.ref?.value;i&&N1(n,i)}function Qw(t){const e=t.currentTarget,n=parseInt(e.value,10);mr(n,i=>({hide:!i.hide}))}function e8(t){const e=t.currentTarget,n=parseInt(e.id.replace("PageImg",""),10);mr(n,u=>({...y1({naturalWidth:e.naturalWidth,naturalHeight:e.naturalHeight}),status:"loaded",doublePage:e.naturalWidth>e.naturalHeight}));const i=pe("manga"),a=pe("images")||{},s=Ce.default.keys(a).filter(u=>{const h=parseInt(u,10);return h>=(i?.begin??1)&&h<=(i?.pages??1)&&a[h]?.status==="loaded"}).length,l=(i?.pages??1)-((i?.begin??1)-1),d=Math.floor(s/l*100);document.title=`(${d}%) ${pe("manga")?.title}`,Yw.default.configure({showSpinner:!1}).set(s/l),xe(`Progress: ${d}%`),s===l&&(xe("Images Loading Complete"),ze("download","available"),J("downloadZip")&&l1())}function t8(t){const e=t.currentTarget;if(nl(e.getAttribute("src")))return;const n=parseInt(e.id.replace("PageImg",""),10);mr(n,()=>({status:"error"})),N1(n,e)}function r8(t){const e=t.currentTarget,n=parseInt(e.value,10),i=pe("images"),a=pe("images")?.[n];a?.naturalWidth&&ze("images",{...i,[n]:{...a,width:(a?.width||a?.naturalWidth)*(1+J("zoomStep")/100),height:void 0}})}function n8(t){const e=t.currentTarget,n=parseInt(e.value,10),i=pe("images"),a=pe("images")?.[n];a?.naturalWidth&&ze("images",{...i,[n]:{...a,width:(a?.width||a?.naturalWidth)*(1-J("zoomStep")/100),height:void 0}})}function i8(t){const e=t.currentTarget,n=parseInt(e.value,10),i=pe("images"),a=pe("images")?.[n];a&&ze("images",{...i,[n]:{...a,width:void 0,height:void 0}})}function o8(t){const e=t.currentTarget,n=parseInt(e.value,10),i=pe("images"),a=pe("images")?.[n];a&&ze("images",{...i,[n]:{...a,width:window.innerWidth+(J("navbar")==="left"||J("navbar")==="right"?-34:0),height:void 0}})}function a8(t){const e=t.currentTarget,n=parseInt(e.value,10),i=pe("images"),a=pe("images")?.[n];a&&ze("images",{...i,[n]:{...a,width:void 0,height:window.innerHeight+(J("navbar")==="bottom"?-34:0)}})}function s8(t){const e=pe("images")?.[t],n=J("viewMode").match(/^(Book|Manga)$/),i=J("viewMode")==="Gallery",a=J("viewMode").startsWith("Fluid"),s=J("navbar")==="bottom";return{width:e?.width?`${e.width}px`:"auto",height:e?.height?`${e.height}px`:"auto","max-height":a?`${window.innerHeight+(s?-34:0)}px`:void 0,"min-width":!n&&!i?`${J("minZoom")}vw`:void 0}}var l8=(t,e)=>cs(t,e).map(n=>{pe("images")?.[n]?.ref||mr(n,u=>({ref:ml()}));let i=0;for(let u=n-1;u>=e&&!pe("images")?.[u].doublePage;u--)pe("images")?.[u].doublePage||i++;const a=pe("images")?.[n].doublePage??!1,s=J("viewMode")==="Book",l=!a&&(s?i%2===0:i%2===1),d=!a&&(s?i%2===1:i%2===0);return ie`
      <div
        id="Page${n}"
        class="${It({MangaPage:!0,hide:!!pe("images")?.[n].hide,DoublePage:a,LeftPage:l&&!a,RightPage:d&&!a})}"
      >
        <div class="PageFunctions">
          <button
            class="Bookmark PageButton"
            title="${q("BOOKMARK")}"
            @click=${A1}
            value="${n}"
          >
            ${Li()?A9:x9}
          </button>
          <button
            class="ZoomIn PageButton"
            title="${q("ZOOM_IN")}"
            @click=${r8}
            value="${n}"
          >
            ${$9}
          </button>
          <button
            class="ZoomRestore PageButton"
            title="${q("ZOOM_RESET")}"
            @click=${i8}
            value="${n}"
          >
            ${R9}
          </button>
          <button
            class="ZoomOut PageButton"
            title="${q("ZOOM_OUT")}"
            @click=${n8}
            value="${n}"
          >
            ${P9}
          </button>
          <button
            class="ZoomHeight PageButton"
            title="${q("ZOOM_HEIGHT")}"
            @click=${a8}
            value="${n}"
          >
            ${S9}
          </button>
          ${J("viewMode").match(/^(Book|Manga)$/)?ie`
            <button
              class="DoublePage PageButton"
              title="${q("DOUBLE_PAGE")}"
              @click=${()=>{mr(n,u=>({doublePage:!u.doublePage}))}}
              value="${n}"
            >
              ${L9}
            </button>`:ie`
              <button
                class="ZoomWidth PageButton"
                title="${q("ZOOM_WIDTH")}"
                @click=${o8}
                value="${n}"
              >
                ${M9}
              </button>`}
          <button
            class="Hide PageButton"
            title="${q("HIDE")}"
            @click=${Qw}
            value="${n}"
          >
            ${pe("images")?.[n].hide?C9:O9}
          </button>
          <button
            class="Reload PageButton"
            title="${q("RELOAD")}"
            @click=${Jw}
            value="${n}"
          >
            ${T9}
          </button>
          <span class="PageIndex">${n}</span>
        </div>
        <div class="PageContent">
          <img
            id="PageImg${n}"
            alt="Page ${n}"
            class="${It({PageImg:!0,imgBroken:pe("images")?.[n]?.status==="error"})}"
            src=${pe("images")?.[n]?.src??We}
            style="${on(s8(n))}"
            @load=${e8}
            @error=${t8}
            ${vl(pe("images")?.[n].ref)}
          />
        </div>
      </div>
      <div class="separator">
        [ ${n===t?q("END"):`${n} / ${t}`} ]
      </div>
    `}),c8=t=>ie`
  <main
    id="Chapter"
    ${vl(pe("chapter"))}
    class="${It({fitWidthIfOversize:J("fitWidthIfOversize"),[J("viewMode")]:!0,separator:J("viewMode")==="Vertical"})}"
    @wheel=${e=>{J("viewMode")==="FluidLTR"?T1(e):J("viewMode")==="FluidRTL"&&dw(e)}}
  >
    ${l8(t.pages,t.begin??0)}
  </main>
`,d8=":root:not(.light,.dark){--theme-body-background:#25262b;--theme-body-text-color:#c1c2c5;--theme-text-color:#c1c2c5;--theme-primary-color:#1a1b1e;--theme-primary-text-color:#c1c2c5;--theme-background-color:#25262b;--theme-hightlight-color:#2c2e33;--theme-border-color:#373a40;--theme-secondary-color:#2c2e33;--theme-secondary-text-color:#c1c2c5}:host{all:initial;box-sizing:border-box;display:block}#MangaOnlineViewer{color:var(--theme-body-text-color);background-color:var(--theme-body-background);box-sizing:border-box;--mov-font-size-m:16px;min-height:100vh;text-decoration:none}#Chapter{box-sizing:border-box;grid-template-columns:repeat(1,1fr);min-width:225px;display:grid}#Chapter.Vertical:has(+#Navigation:not(.disabled)),#Chapter.WebComic:has(+#Navigation:not(.disabled)){padding-bottom:31px}#Chapter.Vertical .PageContent{margin-top:8px;margin-bottom:8px}.closeButton{width:fit-content;height:fit-content;position:absolute;top:10px;right:10px}.overlay{z-index:950;cursor:pointer;background-color:#00000080;width:100%;height:100%;display:none;position:fixed;inset:0}.overlay.visible{display:block}select{height:20px;margin:2px}:not(.FluidRTL,.FluidLTR).fitWidthIfOversize .PageContent .PageImg{object-fit:contain;max-width:100%}.hideControls .PageFunctions{visibility:hidden}",u8="@-webkit-keyframes spin{to{transform:rotate(360deg)}}@keyframes spin{to{transform:rotate(360deg)}}@-webkit-keyframes spin-reverse{0%{transform:rotate(360deg)}to{transform:rotate(0)}}@keyframes spin-reverse{0%{transform:rotate(360deg)}to{transform:rotate(0)}}.icon-tabler-loader-2,.animate-spin{-webkit-animation:1s linear infinite spin;animation:1s linear infinite spin}.animate-spin-reverse{-webkit-animation:1s linear infinite spin-reverse;animation:1s linear infinite spin-reverse}",h8="#Chapter:where(.Book,.Manga){grid-template-columns:1fr 1fr;grid-auto-flow:row;gap:0;width:100%;min-width:auto;display:grid}#Chapter:where(.Book,.Manga) .MangaPage{width:100%;min-height:22px;display:block;position:relative;overflow:hidden}#Chapter:where(.Book,.Manga) .MangaPage .PageFunctions{border-radius:0 0 0 4px;flex-direction:row;top:0;left:auto;right:0}#Chapter:where(.Book,.Manga) .MangaPage.LeftPage .PageFunctions{border-radius:0 0 4px;flex-direction:row-reverse;left:0;right:auto}#Chapter:where(.Book,.Manga) .MangaPage.DoublePage{grid-column:span 2}#Chapter:where(.Book,.Manga) .MangaPage .PageContent{flex-shrink:0;justify-content:center;align-items:center;display:flex;overflow:hidden}#Chapter:where(.Book,.Manga) .MangaPage.LeftPage .PageContent{justify-content:flex-end;padding-right:0}#Chapter:where(.Book,.Manga) .MangaPage.RightPage .PageContent{justify-content:flex-start;padding-left:0}#Chapter:where(.Book,.Manga) .MangaPage.DoublePage .PageContent{justify-content:center}#Chapter.Manga{direction:rtl}#Chapter.Manga .MangaPage{direction:ltr}",f8="#Chapter.FluidLTR,#Chapter.FluidRTL{min-width:auto;display:flex;overflow-x:auto;& .ZoomWidth{display:none}& .PageImg{min-width:unset}& .MangaPage{width:initial;min-width:fit-content;position:relative}& .MangaPage.DoublePage{grid-column:span 2}}#Chapter.FluidLTR{flex-direction:row;& .MangaPage .PageFunctions{direction:rtl;left:0;right:auto}}#Chapter.FluidRTL{flex-direction:row-reverse}",p8="#Chapter.Gallery{flex-wrap:wrap;justify-content:center;gap:10px;padding:10px;display:flex}.Gallery .MangaPage{width:auto;min-width:unset;flex:0 auto}.Gallery .MangaPage .PageContent .PageImg{min-width:unset}.Gallery .PageFunctions,.Gallery .separator{display:none}",m8='.PageButton .icon-tabler{vertical-align:sub;width:1rem;height:1rem}.PageButton,.PageButton:visited,.PageButton:link{cursor:pointer;min-height:32px;color:var(--mov-color-on-loud);background-color:var(--mov-color-fill-loud);border-style:solid;border-width:1px;border-color:var(--theme-border-color);border-radius:5px;padding:2px;text-decoration:none}.PageButton:active,.PageButton:hover{opacity:.8}.PageButton[selected]{background-color:var(--mov-color-fill-normal);color:var(--mov-color-on-normal);border:1px solid var(--theme-border-color)}.PageButton.hidden{display:none}.MangaPage{text-align:center;width:100%;min-width:100%;min-height:22px;line-height:0;display:inline-block}.PageContent{text-align:center;max-width:100%;height:100%;transition:all .3s ease-in-out;display:inline-block;overflow:auto hidden}.MangaPage.hide .PageContent{height:0}.PageContent .PageImg[src=""],.PageContent .PageImg:not([src]),.PageContent .PageImg.imgBroken{background-position:50%;background-repeat:no-repeat;background-size:20%;background-color:var(--theme-hightlight-color);text-align:center;vertical-align:top;width:40vw;height:80vh;color:var(--theme-text-color);min-width:40vw;max-width:100%;min-height:50vh;max-height:100%;margin:0;font-size:16px;line-height:80vh;display:inline-block;position:relative}.PageContent .PageImg[src=""]:before,.PageContent .PageImg:not([src]):before,.PageContent .PageImg.imgBroken:before{content:attr(alt);white-space:pre-wrap;text-align:center;color:var(--theme-text-color);font-size:16px;position:absolute;top:40%;left:50%;transform:translate(-50%,-50%)}.PageFunctions{justify-content:flex-end;align-items:center;gap:3px;margin:0;padding:0;font-family:monospace;display:flex;position:absolute;right:0}.PageFunctions>.PageIndex{background-color:var(--mov-color-fill-loud);color:var(--mov-color-on-loud);text-align:center;border-radius:5px;min-width:20px;padding:3px 5px;line-height:1rem;display:inline-block}.PageFunctions .PageButton{opacity:.5;border-width:0;justify-content:center;align-items:center;min-height:auto;margin:0;padding:3px;display:flex}.PageFunctions:hover .PageButton{opacity:1}.PageFunctions .PageButton:hover{opacity:.9}#Chapter.Vertical .separator{text-align:center;align-items:center;font-style:italic;display:flex}#Chapter.Vertical .separator:before,#Chapter.Vertical .separator:after{content:"";border-bottom:1px solid var(--theme-text-color);flex:1}#Chapter.Vertical.separator:not(:empty):before{margin-right:.25em}#Chapter.Vertical.separator:not(:empty):after{margin-left:.25em}#Chapter:not(.separator) .separator,#Chapter:not(.Vertical) .separator{display:none}',g8="#MangaOnlineViewer{color:var(--theme-body-text-color);background-color:var(--theme-body-background);margin:0;padding:0;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:16px;line-height:20px}a,a:link,a:visited,a:active,a:focus{color:var(--theme-body-text-color);text-decoration:none}img{vertical-align:middle;border:0;height:auto}",v8=":root{--theme-primary-color:#007bff;--theme-primary-text-color:#fff;--theme-secondary-color:#6c757d;--theme-secondary-text-color:#fff;--theme-body-background:#212529;--theme-body-text-color:#f8f9fa;--theme-text-color:#f8f9fa;--theme-background-color:#212529;--theme-hightlight-color:#343a40;--theme-border-color:#495057;--mov-color-fill-quiet:#ced4da;--mov-color-fill-normal:#adb5bd;--mov-color-fill-loud:#007bff;--mov-color-border-quiet:#adb5bd;--mov-color-border-normal:#6c757d;--mov-color-border-loud:#495057;--mov-color-on-quiet:#343a40;--mov-color-on-normal:#fff;--mov-color-on-loud:#fff;--mov-color-mix-hover:#00000014;--mov-color-mix-active:#00000029}.light{--theme-body-background:#f8f9fa;--theme-body-text-color:#212529;--theme-text-color:#212529;--theme-background-color:#f8f9fa;--theme-hightlight-color:#e9ecef;--theme-border-color:#dee2e6;--mov-color-fill-quiet:#f8f9fa;--mov-color-fill-normal:#e9ecef;--mov-color-fill-loud:#007bff;--mov-color-border-quiet:#e9ecef;--mov-color-border-normal:#dee2e6;--mov-color-border-loud:#adb5bd;--mov-color-on-quiet:#6c757d;--mov-color-on-normal:#fff;--mov-color-on-loud:#fff;--mov-color-mix-hover:#0000001a;--mov-color-mix-active:#0003}",b8=At`
  .PageContent .PageImg[src=''],
  .PageContent .PageImg:not([src]) {
    background-image: url('${Ae(ds(Sl))}');
  }

  .PageContent .PageImg.imgBroken {
    background-image: url('${Ae(ds(Ml))}');
  }

  ${Ae(v8)}
  ${Ae(g8)}
  ${Ae(d8)}
  ${Ae(m8)}
  ${Ae(f8)}
  ${Ae(h8)}
  ${Ae(p8)}
  ${Ae(I1)}
  ${Ae(u8)}
`,w8=(t="#MangaOnlineViewer",e=J("theme"))=>{const n=a1(e),i=Ki(e),a=J("colorScheme")==="dark"?n[8]:n[2],s=Ki(a);return At`
    :where(:root),
    ${Ae(t)}, .dark,
    ${Ae(t)}.dark {
      --theme-primary-color: ${Ae(e)};;
      --theme-primary-text-color: ${Ae(i)};;
      --theme-secondary-color: ${Ae(a)};;
      --theme-secondary-text-color: ${Ae(s)};;

      color-scheme: dark;
      --theme-body-background: ${Ae($t.dark[600])};;
      --theme-body-text-color: ${Ae($t.dark[50])};;
      --theme-text-color: ${Ae($t.dark[50])};;
      --theme-background-color: ${Ae($t.dark[600])};;
      --theme-hightlight-color: ${Ae($t.dark[500])};;
      --theme-border-color: ${Ae($t.dark[400])};;

      --mov-color-fill-quiet: ${Ae(n[9])};;
      --mov-color-fill-normal: var(--theme-secondary-color, ${Ae(n[8])};);
      --mov-color-fill-loud: var(--theme-primary-color);
      --mov-color-border-quiet: ${Ae(n[8])};;
      --mov-color-border-normal: ${Ae(n[7])};;
      --mov-color-border-loud: ${Ae(n[6])};;
      --mov-color-on-quiet: ${Ae(n[4])};;
      --mov-color-on-normal: var(--theme-secondary-text-color, ${Ae(n[3])};);
      --mov-color-on-loud: var(--theme-primary-text-color, white);

      --mov-color-mix-hover: black 8%;
      --mov-color-mix-active: black 16%;
    }

    .light,
    ${Ae(t)};.light {
      color-scheme: light;
      --theme-body-background: ${Ae($t.gray[50])};;
      --theme-body-text-color: ${Ae($t.gray[900])};;
      --theme-text-color: ${Ae($t.gray[900])};;
      --theme-background-color: ${Ae($t.gray[50])};;
      --theme-hightlight-color: ${Ae($t.gray[500])};;
      --theme-border-color: ${Ae($t.gray[100])};;

      --mov-color-fill-quiet: ${Ae(n[0])};;
      --mov-color-fill-normal: var(--theme-secondary-color, ${Ae(n[1])};);
      --mov-color-fill-loud: var(--theme-primary-color);
      --mov-color-border-quiet: ${Ae(n[1])};;
      --mov-color-border-normal: ${Ae(n[2])};;
      --mov-color-border-loud: ${Ae(n[4])};;
      --mov-color-on-quiet: ${Ae(n[6])};;
      --mov-color-on-normal: var(--theme-secondary-text-color, ${Ae(n[3])};);
      --mov-color-on-loud: var(--theme-primary-text-color, white);

      --mov-color-mix-hover: black 10%;
      --mov-color-mix-active: black 20%;
    }
  `},_8="#StartMOV{all:revert;backface-visibility:hidden;color:#fff;cursor:pointer;text-align:center;z-index:105000;background-image:linear-gradient(90deg,#667eea,#764ba2,#6b8dd6,#8e37d7);background-size:300% 100%;border:none;border-radius:10px;width:80%;min-height:50px;margin:0 auto;padding:.5rem 1rem;font-size:32px;transition:all .4s ease-in-out;position:fixed;bottom:0;left:0;right:0;box-shadow:0 4px 15px #744fa8bf}#StartMOV:hover{background-position:100% 0;transition:all .4s ease-in-out}#StartMOV:focus{outline:none}#pagesSliderVal{text-align:center;margin-top:15px;font-weight:700;display:block}",Wn=class extends st{constructor(...e){super(...e),this.mangaPages=0,this.begin=1,this.timeoutMs=3e3,this.status="initial-prompt"}static{this.styles=[Ae(_8)]}connectedCallback(){super.connectedCallback(),this.status==="initial-prompt"&&(this.timeoutId=window.setTimeout(()=>{this.handleStart()},this.timeoutMs))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timeoutId)}handleStart(){window.clearTimeout(this.timeoutId),this.dispatchEvent(new CustomEvent("start",{detail:null}))}handleLateStart(e,n){this.dispatchEvent(new CustomEvent("start",{detail:{begin:e,end:n}}))}handleButtonCLick(){this.status="late-start-prompt"}handleDialogClose(e){e.stopPropagation(),window.clearTimeout(this.timeoutId),this.status="late-start-button"}render(){switch(this.status){case"late-start-button":return this.renderLateStartButton();case"late-start-prompt":return this.renderLateStartPrompt();default:return this.renderInitialPrompt()}}renderInitialPrompt(){return ie`
      <mov-dialog
        ?open=${this.status==="initial-prompt"}
        icon="info"
        @close=${this.handleDialogClose}
      >
        <span slot="label">${q("STARTING")}</span>
        <div style="padding: 1rem;">${q("WAITING")}</div>
        <div
          slot="footer"
          style="display: flex; justify-content: space-between; padding: 0.5rem 1rem 1rem;"
        >
          <mov-button
            @click=${this.handleDialogClose}
            style="--mov-color-fill-loud: ${$t.red[700]}; --mov-color-on-loud: white;"
          >
            Cancel
          </mov-button>
          <mov-button
            @click=${this.handleStart}
            style="--mov-color-fill-loud: ${$t.green[700]}; --mov-color-on-loud: white;"
          >
            Start Now
          </mov-button>
        </div>
      </mov-dialog>
    `}renderLateStartButton(){return ie`
      <button
        id="StartMOV"
        @click=${this.handleButtonCLick}
      >
        ${q("BUTTON_START")}
      </button>
    `}renderLateStartPrompt(){this.beginPage??=this.begin,this.endPage??=this.mangaPages;const e=n=>{this.beginPage=n.detail.value[0],this.endPage=n.detail.value[1]};return ie`
      <mov-dialog
        ?open=${this.status==="late-start-prompt"}
        icon="question"
        @close=${this.handleDialogClose}
      >
        <span slot="label">${q("STARTING")}</span>
        <div style="padding: 1rem;">
          ${q("CHOOSE_BEGINNING")}
          <div
            id="pageInputGroup"
            style="padding: 1rem 0;"
          >
            <mov-slider
              id="pagesSlider"
              dual
              show-tooltip
              show-ticks
              tick-count="10"
              step="1"
              .value=${[this.beginPage,this.endPage]}
              min="0"
              max="${this.mangaPages}"
              @input=${e}
            ></mov-slider>
            <output
              id="pagesSliderVal"
              class="RangeValue"
              for="pagesSlider"
            >
              [${String(this.beginPage).padStart(3,"0")} ,
              ${String(this.endPage).padStart(3,"0")}]
            </output>
          </div>
        </div>
        <div
          slot="footer"
          style="display: flex; justify-content: flex-end; gap: 0.5rem; padding: 0.5rem 1rem 1rem;"
        >
          <mov-button
            @click=${this.handleDialogClose}
            style="--mov-color-fill-loud: ${$t.red[700]}; --mov-color-on-loud: white;"
          >
            Close
          </mov-button>
          <mov-button
            @click=${()=>this.handleLateStart(this.beginPage??0,this.endPage??this.mangaPages)}
            style="--mov-color-fill-loud: ${$t.green[700]}; --mov-color-on-loud: white;"
          >
            Run
          </mov-button>
        </div>
      </mov-dialog>
    `}};B([Y({type:Number,reflect:!0})],Wn.prototype,"mangaPages",void 0),B([Y({type:Number,reflect:!0})],Wn.prototype,"begin",void 0),B([Y({type:Number})],Wn.prototype,"timeoutMs",void 0),B([Y({type:String,reflect:!0})],Wn.prototype,"status",void 0),B([Ut()],Wn.prototype,"beginPage",void 0),B([Ut()],Wn.prototype,"endPage",void 0),Wn=B([ft("script-startup")],Wn);function y8(t){if(!t?.parentNode)return t;const e=t.cloneNode(!0);return t.parentNode.replaceChild(e,t),e}var k8=t=>{t.getAttributeNames().forEach(e=>{t?.removeAttribute(e)})},E8=(...t)=>{t?.forEach(k8),t?.forEach(y8)};function S8(t,e){return e||(e=t.slice(0)),Object.freeze(Object.defineProperties(t,{raw:{value:Object.freeze(e)}}))}var H1,fs=class extends st{constructor(...e){super(...e),this.loadMode="wait"}static{this.styles=[At``,Ae(b8)]}async start(e,n){this.manga&&(document.documentElement.hasAttribute("mov")||(E8(document.documentElement,document.head,document.body),document.documentElement.setAttribute("mov","")),window.scrollTo(0,0),ze("manga",{...this.manga,begin:e??this.manga.begin,pages:n??this.manga.pages}))}firstUpdated(){this.loadMode==="always"&&this.start(),qw(),Vw()}render(){const e=pe("manga"),n=pe("dialog");return ie`
      <style>
        ${w8()}
      </style>
      <div
        id="MangaOnlineViewer"
        class="${It({[J("colorScheme")]:!0,hideControls:J("hidePageControls"),bookmarked:!!Li(),[pe("device")]:!0})}"
        style="${on({[`padding-${J("navbar")}`]:"34px"})}"
        .locale="${J("locale")}"
      >
        ${e?ie` <reader-header .manga=${e}></reader-header>
              ${c8(e)}
              <navbar-thumbnails .mode=${J("navbar")}></navbar-thumbnails>
              <manga-pagination
                .mode="${J("pagination")}"
                .startPage=${e.begin}
                .totalPages=${e.pages}
                .currentPage=${pe("currentPage")}
                .next=${e.next}
                .prev=${e.prev}
              ></manga-pagination>
              <keybindings-panel></keybindings-panel>
              <bookmark-panel></bookmark-panel>
              <settings-panel></settings-panel>
              <moaqz-toaster dismissable></moaqz-toaster>`:ie(H1||(H1=S8([` <script-startup
              .mangaPages="`,`"
              begin="`,`"
              status="`,`"
              @start=`,`
            ><\/script-startup>`])),this.manga?.pages,this.manga?.begin,this.loadMode==="never"?"late-start-button":"initial-prompt",i=>{this.start(i.detail?.begin,i.detail?.end)})}
        ${n?ie`
              <mov-dialog
                open
                .icon=${n.icon}
                @close=${()=>ze("dialog",null)}
              >
                <span slot="label">${n.title}</span>
                ${n.content} ${n.footer}
              </mov-dialog>
            `:""}
      </div>
    `}};B([Y({type:String,reflect:!0})],fs.prototype,"loadMode",void 0),B([Y({type:Object})],fs.prototype,"manga",void 0),fs=B([ft("manga-online-viewer"),(0,eo.useStores)(Pt,Ci,sr)],fs);var M8=`/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */
html{-webkit-text-size-adjust:100%;line-height:1.15}body{margin:0}main{display:block}h1{margin:.67em 0;font-size:2em}hr{box-sizing:content-box;height:0;overflow:visible}pre{font-family:monospace;font-size:1em}a{background-color:#0000}abbr[title]{border-bottom:none;text-decoration:underline dotted}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace;font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}img{border-style:none}button,input,optgroup,select,textarea{margin:0;font-family:inherit;font-size:100%;line-height:1.15}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted buttontext}fieldset{padding:.35em .75em .625em}legend{box-sizing:border-box;color:inherit;white-space:normal;max-width:100%;padding:0;display:table}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}details{display:block}summary{display:list-item}template,[hidden]{display:none}`,x8="#nprogress{pointer-events:none}#nprogress .bar{z-index:1031;background:#29d;width:100%;height:2px;position:fixed;top:0;left:0}#nprogress .peg{opacity:1;width:100px;height:100%;display:block;position:absolute;right:0;-webkit-transform:rotate(3deg)translateY(-4px);-ms-transform:rotate(3deg)translateY(-4px);transform:rotate(3deg)translateY(-4px);box-shadow:0 0 10px #29d,0 0 5px #29d}#nprogress .spinner{z-index:1031;display:block;position:fixed;top:15px;right:15px}#nprogress .spinner-icon{box-sizing:border-box;border:2px solid #0000;border-color:#29d #0000 #0000 #29d;border-radius:50%;width:18px;height:18px;-webkit-animation:.4s linear infinite nprogress-spinner;animation:.4s linear infinite nprogress-spinner}.nprogress-custom-parent{position:relative;overflow:hidden}.nprogress-custom-parent #nprogress .spinner,.nprogress-custom-parent #nprogress .bar{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0)}to{-webkit-transform:rotate(360deg)}}@keyframes nprogress-spinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}",A8="#nprogress .bar{z-index:1031;background:#29d;width:100%;height:4px;position:fixed;top:0;left:0}html[mov] body>:not(manga-online-viewer,#nprogress){display:none!important}html[mov]{all:unset;font-size:16px}",I8=[M8,x8,A8].join(`
`);async function C8([t,e]){xe(`Found Pages: ${e.pages} in ${t?.name}`),e.title||(e.title=document.querySelector("title")?.textContent?.trim()),e.begin=Li()??e.begin??1,e.before!==void 0&&(Qt("Executing Preparation"),await e.before(e.begin??0)),document.head.innerHTML+=f3("externals",I8),Yp(unsafeWindow.customElements.whenDefined("manga-online-viewer"),1e4).then(()=>{const n=document.createElement("manga-online-viewer");n.loadMode=t?.start??J("loadMode"),n.manga=e,document.body.appendChild(n),xe("Viewer Ready",n)}).catch(n=>xe("Define WebComponent failed",n))}async function O8(t){xe(`Starting ${il.script.name} ${il.script.version} on ${ga()} ${Up()} with ${Vp()}`),xe(t.length,"Known Manga Sites:",t);const e=t.filter(i=>i.url.test(window.location.href));xe(e.length,"Found sites:",e);const n=e.map(async i=>{xe(`Testing site: ${i.name}`),await Um(i),Qt(i.name,"Passed");const a=await i.run();if(Qt("Processed site:",i,a),a.pages>0)return[i,a];throw new Error(`${i.name} found ${a.pages} pages`)});try{const i=await Promise.any(n);Qt("Going with",i[0].name),C8(i)}catch(i){if(i instanceof AggregateError){xe("All sites failed to run:");for(const a of i.errors)xe(a.message)}else xe("An unexpected error occurred:",i)}}O8(Wm).catch(xe)})();
