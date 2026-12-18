// ==UserScript==
// @name          Manga OnlineViewer
// @author        Tago
// @updateURL     https://github.com/TagoDR/MangaOnlineViewer/raw/master/dist/Manga_OnlineViewer.meta.js
// @downloadURL   https://github.com/TagoDR/MangaOnlineViewer/raw/master/dist/Manga_OnlineViewer.user.js
// @supportURL    https://github.com/TagoDR/MangaOnlineViewer/issues
// @namespace     https://github.com/TagoDR
// @description   Shows all pages at once in online view for these sites: Asura Scans, Batoto, BilibiliComics, Comick, Comix.to, DemonicScans, Dynasty-Scans, Flame Comics, Ikigai Mangas - EltaNews, Ikigai Mangas - Ajaco, Kagane, KuManga, LeerCapitulo, LectorXD, LHTranslation, Local Files, M440, MangaBuddy, MangaDex, MangaFox, MangaHere, Mangago, MangaHub, MangaKakalot, NeloManga, MangaNato, NatoManga, MangaBats, MangaBall, MangaOni, MangaPark, MangaReader, MangaToons, MangaTown, ManhwaWeb, MangaGeko.com, MangaGeko.cc, NineAnime, Olympus, Qi Manga, QiManhwa, ReadComicsOnline, ReaperScans, ReiManga, TuMangaOnline, WebNovel, WebToons, WeebCentral, WeebDex, Vortex Scans, ZeroScans, MangaStream WordPress Plugin, Realm Oasis, Voids-Scans, Luminous Scans, Shimada Scans, Night Scans, Manhwa-Freak, OzulScansEn, CypherScans, MangaGalaxy, LuaScans, Drake Scans, Rizzfables, NovatoScans, TresDaos, Lectormiau, NTRGod, Threedaos, FoOlSlide, Kireicake, Madara WordPress Plugin, MangaHaus, Isekai Scan, Comic Kiba, Zinmanga, mangatx, Toonily, Mngazuki, JaiminisBox, DisasterScans, ManhuaPlus, TopManhua, NovelMic, Reset-Scans, LeviatanScans, Dragon Tea, SetsuScans, ToonGod, Hades Scans
// @version       2026.12.18.build-2227
// @license       MIT
// @icon          https://cdn-icons-png.flaticon.com/32/2281/2281832.png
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
// @include       /https?:\/\/(www.)?(asurascans|asuracomics).(com|net)\/.+/
// @include       /https?:\/\/(?:www\.)?(?:fto|jto|hto|dto|mto|wto|bato|battwo|batotwo|comiko|batocomic|readtoto|zbato|xbato|mangatoto)\.(?:to|com|net|org)\/(chapter|title).*/
// @include       /https?:\/\/(www\.)?(bilibilicomics).net\/episode\/.+/
// @include       /https?:\/\/(www\.)?comick.io\/.+/
// @include       /https?:\/\/comix\.to\/(title|comic)\/.+\/.+/
// @include       /https?:\/\/(www\.)?demonicscans\.org\/(title\/.+\/chapter\/.+|chaptered\.php\?manga=\d+&chapter=.+)/
// @include       /https?:\/\/(www\.)?dynasty-scans.com\/chapters\/.+/
// @include       /https?:\/\/(www.)?(flamecomics).(xyz)\/series\/.+/
// @include       /https?:\/\/(visorikigai|visualikigai).(ajaco|eltanews|foodib|jobswu).(com|net|site)\/capitulo\/\d+/
// @include       /https:\/\/(www\.)?kagane\.org\/series\/.+\/reader\/.+/
// @include       /https?:\/\/(www\.)?kumanga.com\/manga\/leer\/.+/
// @include       /https?:\/\/(www\.)?leercapitulo\.co\/leer\/.+/
// @include       /https?:\/\/(www\.)?lectorxd\.com\/.+\/leer\/.+/
// @include       /https?:\/\/(www\.)?lhtranslation.net\/read.+/
// @include       /(file:\/\/\/.+(index)?.html)/
// @include       /https?:\/\/(www\.)?m440.in\/manga\/.+\/.+\/\d+/
// @include       /https?:\/\/(www\.)?mangabuddy.com\/.+\/chapter.+/
// @include       /https?:\/\/(www\.)?mangadex.org/
// @include       /https?:\/\/(www\.)?(fanfox.net|mangahere.cc)\/manga\/.+\/.+\//
// @include       /https?:\/\/(www\.)?mangago.me\/.*\/.*\/.*/
// @include       /https?:\/\/(www\.)?(mangahub).io\/chapter\/.+\/.+/
// @include       /https?:\/\/(www\.)?(read|chap)?(nelomanga|mangakakalot|natomanga|manganato|mangabats|mangakakalove).(com|gg|net).*\/(chapter|manga)\/.+\/.+/
// @include       /https?:\/\/mangaball\.net\/chapter-detail\/.+/
// @include       /https?:\/\/(www\.)?manga-oni.com\/lector\/.+\/\d+\/cascada/
// @include       /https?:\/\/(www\.)?(mangapark|mpark|comicpark|readpark|parkmanga).(com|me|org|net|io|to)\/title\/.+\/.+/
// @include       /https?:\/\/(www\.)?mangareader.to\/read\/.+\/.+\/.+/
// @include       /https?:\/\/.*mangatoon.mobi\/.+\/watch\/.+/
// @include       /https?:\/\/www\.mangatown\.com\/manga\/.+\/.+\//
// @include       /https?:\/\/(www\.)?manhwaweb.com\/leer\/.+/
// @include       /https?:\/\/(www\.)?mgeko.(com|cc)?\/reader\/.*/
// @include       /https?:\/\/(www\.)?nineanime.com\/chapter\/.+/
// @include       /https?:\/\/(www\.)?olympusxyz\.com\/(series\/[^/]+\/)?capitulo\/.+/
// @include       /https?:\/\/(www\.)?qimanga\.com\/series\/[^/]+\/chapter-.+/
// @include       /https?:\/\/qimanhwa\.com\/series\/[^/]+\/chapter-.+/
// @include       /https?:\/\/(www\.)?readcomicsonline.ru\/comic\/.*\/\d*/
// @include       /https?:\/\/(www\.)?reaperscans\.com\/series\/.+\/chapter.+/
// @include       /https?:\/\/(www\.)?reimanga\.com\/manga\/[^/]+-\d+\/\d+/
// @include       /https?:\/\/(www\.)?zonatmo\.(com|org|app)\/(viewer|news|view_uploads|reader|library)\/.+/
// @include       /https?:\/\/(www\.)?webnovel.com\/comic\/.+/
// @include       /https?:\/\/(www\.)?webtoons.com\/.+viewer.+/
// @include       /https?:\/\/(www\.)?(weebcentral).com\/chapters\/.+/
// @include       /https?:\/\/(www\.)?weebdex\.org\/.+/
// @include       /https?:\/\/(www.)?(vortexscans).(org)\/.+/
// @include       /https?:\/\/(www\.)?zscans.com\/comics\/.+/
// @include       /https?:\/\/[^/]*(scans?|comic|realm|rizz|hivetoon|tresdaos|zonamiau|ntrgod|threedaos)[^/]*\/.+/
// @include       /^(?!.*jaiminisbox).*\/read\/.+/
// @include       /https?:\/\/.+\/(manga|series|manhua|comic|ch|novel|webtoon|tmo)\/.+\/.+/
// @exclude       /https?:\/\/(www\.)?tsumino.com\/.+/
// @exclude       /https?:\/\/(www\.)?pururin.io\/.+/
// ==/UserScript==
(function(){var Lp=Object.create,wa=Object.defineProperty,Rp=Object.getOwnPropertyDescriptor,$p=Object.getOwnPropertyNames,Pp=Object.getPrototypeOf,su=Object.prototype.hasOwnProperty,jr=(t,e)=>()=>(e||(t((e={exports:{}}).exports,e,e.exports),t=null),e.exports),pn=(t,e)=>{let r=Object.setPrototypeOf({},null);for(var i in t)wa(r,i,{get:t[i],enumerable:!0});return e&1||wa(r,Symbol.toStringTag,{value:"Module"}),e&2?r:Object.preventExtensions(r)},Dp=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of $p(e))!su.call(t,o)&&o!==r&&(i=Rp(e,o),wa(t,o,{get:i&&i.get&&!i.configurable?i.get:()=>e[o],enumerable:!i||i.enumerable}));return t},ll=(t,e,r)=>(r=t!=null?Lp(Pp(t)):{},Dp(e||!t||!t.__esModule||!su.call(t,"default")?wa(r,"default",{value:t,enumerable:!0}):r,t)),Bp={AmazonBot:"amazonbot","Amazon Silk":"amazon_silk","Android Browser":"android",BaiduSpider:"baiduspider",Bada:"bada","Bertina Browser":"bertina",BingCrawler:"bingcrawler",Brave:"brave",BlackBerry:"blackberry","ChatGPT-User":"chatgpt_user",Chrome:"chrome",ClaudeBot:"claudebot",Chromium:"chromium",Diffbot:"diffbot",DuckDuckBot:"duckduckbot",DuckDuckGo:"duckduckgo",Electron:"electron",Epiphany:"epiphany",FacebookExternalHit:"facebookexternalhit",Firefox:"firefox",Freebox:"freebox",Focus:"focus",Generic:"generic","Google Search":"google_search",Googlebot:"googlebot",GPTBot:"gptbot","HeyTap Browser":"heytap","Internet Explorer":"ie",InternetArchiveCrawler:"internetarchivecrawler","K-Meleon":"k_meleon",Ladybird:"ladybird",LibreWolf:"librewolf",Linespider:"linespider",Maxthon:"maxthon","Meta-ExternalAds":"meta_externalads","Meta-ExternalAgent":"meta_externalagent","Meta-ExternalFetcher":"meta_externalfetcher","Meta-WebIndexer":"meta_webindexer","Microsoft Edge":"edge","MZ Browser":"mz","NAVER Whale Browser":"naver","OAI-SearchBot":"oai_searchbot",Omgilibot:"omgilibot",Opera:"opera","Opera Coast":"opera_coast","Pale Moon":"pale_moon",PerplexityBot:"perplexitybot","Perplexity-User":"perplexity_user",PhantomJS:"phantomjs",PingdomBot:"pingdombot",Puffin:"puffin",QQ:"qq",QQLite:"qqlite",QupZilla:"qupzilla",Roku:"roku",Safari:"safari",Sailfish:"sailfish","Samsung Internet for Android":"samsung_internet",SlackBot:"slackbot",SeaMonkey:"seamonkey",Sleipnir:"sleipnir","Sogou Browser":"sogou",Swing:"swing",Tizen:"tizen","UC Browser":"uc","Vivo Browser":"vivo",Vivaldi:"vivaldi","WebOS Browser":"webos",WeChat:"wechat",YahooSlurp:"yahooslurp","Yandex Browser":"yandex",YandexBot:"yandexbot",YouBot:"youbot"},lu={amazonbot:"AmazonBot",amazon_silk:"Amazon Silk",android:"Android Browser",baiduspider:"BaiduSpider",bada:"Bada",bertina:"Bertina Browser",bingcrawler:"BingCrawler",blackberry:"BlackBerry",brave:"Brave",chatgpt_user:"ChatGPT-User",chrome:"Chrome",claudebot:"ClaudeBot",chromium:"Chromium",diffbot:"Diffbot",duckduckbot:"DuckDuckBot",duckduckgo:"DuckDuckGo",edge:"Microsoft Edge",electron:"Electron",epiphany:"Epiphany",facebookexternalhit:"FacebookExternalHit",firefox:"Firefox",freebox:"Freebox",focus:"Focus",generic:"Generic",google_search:"Google Search",googlebot:"Googlebot",gptbot:"GPTBot",heytap:"HeyTap Browser",ie:"Internet Explorer",internetarchivecrawler:"InternetArchiveCrawler",k_meleon:"K-Meleon",ladybird:"Ladybird",librewolf:"LibreWolf",linespider:"Linespider",maxthon:"Maxthon",meta_externalads:"Meta-ExternalAds",meta_externalagent:"Meta-ExternalAgent",meta_externalfetcher:"Meta-ExternalFetcher",meta_webindexer:"Meta-WebIndexer",mz:"MZ Browser",naver:"NAVER Whale Browser",oai_searchbot:"OAI-SearchBot",omgilibot:"Omgilibot",opera:"Opera",opera_coast:"Opera Coast",pale_moon:"Pale Moon",perplexitybot:"PerplexityBot",perplexity_user:"Perplexity-User",phantomjs:"PhantomJS",pingdombot:"PingdomBot",puffin:"Puffin",qq:"QQ Browser",qqlite:"QQ Browser Lite",qupzilla:"QupZilla",roku:"Roku",safari:"Safari",sailfish:"Sailfish",samsung_internet:"Samsung Internet for Android",seamonkey:"SeaMonkey",slackbot:"SlackBot",sleipnir:"Sleipnir",sogou:"Sogou Browser",swing:"Swing",tizen:"Tizen",uc:"UC Browser",vivo:"Vivo Browser",vivaldi:"Vivaldi",webos:"WebOS Browser",wechat:"WeChat",yahooslurp:"YahooSlurp",yandex:"Yandex Browser",yandexbot:"YandexBot",youbot:"YouBot"},Pe={bot:"bot",desktop:"desktop",mobile:"mobile",tablet:"tablet",tv:"tv"},Kt={Android:"Android",Bada:"Bada",BlackBerry:"BlackBerry",ChromeOS:"Chrome OS",HarmonyOS:"HarmonyOS",iOS:"iOS",Linux:"Linux",MacOS:"macOS",PlayStation4:"PlayStation 4",Roku:"Roku",Tizen:"Tizen",WebOS:"WebOS",Windows:"Windows",WindowsPhone:"Windows Phone"},on={Blink:"Blink",EdgeHTML:"EdgeHTML",Gecko:"Gecko",LibWeb:"LibWeb",Presto:"Presto",Trident:"Trident",WebKit:"WebKit"},W=(function(){function t(){}return t.getFirstMatch=function(r,i){var o=i.match(r);return o&&o.length>0&&o[1]||""},t.getSecondMatch=function(r,i){var o=i.match(r);return o&&o.length>1&&o[2]||""},t.matchAndReturnConst=function(r,i,o){if(r.test(i))return o},t.isFirefoxOnIpad=function(r){var i=r.indexOf("Macintosh");if(i===-1)return!1;var o=r.indexOf(" FxiOS",i+9);return o!==-1&&r.indexOf("/",o+6)!==-1},t.getWindowsVersionName=function(r){switch(r){case"NT":return"NT";case"XP":return"XP";case"NT 5.0":return"2000";case"NT 5.1":return"XP";case"NT 5.2":return"2003";case"NT 6.0":return"Vista";case"NT 6.1":return"7";case"NT 6.2":return"8";case"NT 6.3":return"8.1";case"NT 10.0":return"10";default:return}},t.getMacOSVersionName=function(r){var i=r.split(".").splice(0,2).map(function(l){return parseInt(l,10)||0});i.push(0);var o=i[0],s=i[1];if(o===10)switch(s){case 5:return"Leopard";case 6:return"Snow Leopard";case 7:return"Lion";case 8:return"Mountain Lion";case 9:return"Mavericks";case 10:return"Yosemite";case 11:return"El Capitan";case 12:return"Sierra";case 13:return"High Sierra";case 14:return"Mojave";case 15:return"Catalina";default:return}switch(o){case 11:return"Big Sur";case 12:return"Monterey";case 13:return"Ventura";case 14:return"Sonoma";case 15:return"Sequoia";default:return}},t.getAndroidVersionName=function(r){var i=r.split(".").splice(0,2).map(function(o){return parseInt(o,10)||0});if(i.push(0),!(i[0]===1&&i[1]<5)){if(i[0]===1&&i[1]<6)return"Cupcake";if(i[0]===1&&i[1]>=6)return"Donut";if(i[0]===2&&i[1]<2)return"Eclair";if(i[0]===2&&i[1]===2)return"Froyo";if(i[0]===2&&i[1]>2)return"Gingerbread";if(i[0]===3)return"Honeycomb";if(i[0]===4&&i[1]<1)return"Ice Cream Sandwich";if(i[0]===4&&i[1]<4)return"Jelly Bean";if(i[0]===4&&i[1]>=4)return"KitKat";if(i[0]===5)return"Lollipop";if(i[0]===6)return"Marshmallow";if(i[0]===7)return"Nougat";if(i[0]===8)return"Oreo";if(i[0]===9)return"Pie"}},t.getVersionPrecision=function(r){return r.split(".").length},t.compareVersions=function(r,i,o){o===void 0&&(o=!1);var s=t.getVersionPrecision(r),l=t.getVersionPrecision(i),u=Math.max(s,l),h=0,f=t.map([r,i],function(m){var g=u-t.getVersionPrecision(m),b=m+new Array(g+1).join(".0");return t.map(b.split("."),function(k){return new Array(20-k.length).join("0")+k}).reverse()});for(o&&(h=u-Math.min(s,l)),u-=1;u>=h;){if(f[0][u]>f[1][u])return 1;if(f[0][u]===f[1][u]){if(u===h)return 0;u-=1}else if(f[0][u]<f[1][u])return-1}},t.map=function(r,i){var o=[],s;if(Array.prototype.map)return Array.prototype.map.call(r,i);for(s=0;s<r.length;s+=1)o.push(i(r[s]));return o},t.find=function(r,i){var o,s;if(Array.prototype.find)return Array.prototype.find.call(r,i);for(o=0,s=r.length;o<s;o+=1){var l=r[o];if(i(l,o))return l}},t.assign=function(r){for(var i=r,o,s,l=arguments.length,u=new Array(l>1?l-1:0),h=1;h<l;h++)u[h-1]=arguments[h];if(Object.assign)return Object.assign.apply(Object,[r].concat(u));var f=function(){var g=u[o];typeof g=="object"&&g!==null&&Object.keys(g).forEach(function(b){i[b]=g[b]})};for(o=0,s=u.length;o<s;o+=1)f();return r},t.getBrowserAlias=function(r){return Bp[r]},t.getBrowserTypeByAlias=function(r){return lu[r]||""},t})(),Re=/version\/(\d+(\.?_?\d+)+)/i,zp=[{test:[/gptbot/i],describe:function(e){var r={name:"GPTBot"},i=W.getFirstMatch(/gptbot\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/chatgpt-user/i],describe:function(e){var r={name:"ChatGPT-User"},i=W.getFirstMatch(/chatgpt-user\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/oai-searchbot/i],describe:function(e){var r={name:"OAI-SearchBot"},i=W.getFirstMatch(/oai-searchbot\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/claudebot/i,/claude-web/i,/claude-user/i,/claude-searchbot/i],describe:function(e){var r={name:"ClaudeBot"},i=W.getFirstMatch(/(?:claudebot|claude-web|claude-user|claude-searchbot)\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/omgilibot/i,/webzio-extended/i],describe:function(e){var r={name:"Omgilibot"},i=W.getFirstMatch(/(?:omgilibot|webzio-extended)\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/diffbot/i],describe:function(e){var r={name:"Diffbot"},i=W.getFirstMatch(/diffbot\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/perplexitybot/i],describe:function(e){var r={name:"PerplexityBot"},i=W.getFirstMatch(/perplexitybot\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/perplexity-user/i],describe:function(e){var r={name:"Perplexity-User"},i=W.getFirstMatch(/perplexity-user\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/youbot/i],describe:function(e){var r={name:"YouBot"},i=W.getFirstMatch(/youbot\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/meta-webindexer/i],describe:function(e){var r={name:"Meta-WebIndexer"},i=W.getFirstMatch(/meta-webindexer\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/meta-externalads/i],describe:function(e){var r={name:"Meta-ExternalAds"},i=W.getFirstMatch(/meta-externalads\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/meta-externalagent/i],describe:function(e){var r={name:"Meta-ExternalAgent"},i=W.getFirstMatch(/meta-externalagent\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/meta-externalfetcher/i],describe:function(e){var r={name:"Meta-ExternalFetcher"},i=W.getFirstMatch(/meta-externalfetcher\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/googlebot/i],describe:function(e){var r={name:"Googlebot"},i=W.getFirstMatch(/googlebot\/(\d+(\.\d+))/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/linespider/i],describe:function(e){var r={name:"Linespider"},i=W.getFirstMatch(/(?:linespider)(?:-[-\w]{1,64})?[\s/](\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/amazonbot/i],describe:function(e){var r={name:"AmazonBot"},i=W.getFirstMatch(/amazonbot\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/bingbot/i],describe:function(e){var r={name:"BingCrawler"},i=W.getFirstMatch(/bingbot\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/baiduspider/i],describe:function(e){var r={name:"BaiduSpider"},i=W.getFirstMatch(/baiduspider\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/duckduckbot/i],describe:function(e){var r={name:"DuckDuckBot"},i=W.getFirstMatch(/duckduckbot\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/ia_archiver/i],describe:function(e){var r={name:"InternetArchiveCrawler"},i=W.getFirstMatch(/ia_archiver\/(\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/facebookexternalhit/i,/facebookcatalog/i],describe:function(){return{name:"FacebookExternalHit"}}},{test:[/slackbot/i,/slack-imgProxy/i],describe:function(e){var r={name:"SlackBot"},i=W.getFirstMatch(/(?:slackbot|slack-imgproxy)(?:-[-\w]{1,64})?[\s/](\d+(\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/yahoo!?[\s/]*slurp/i],describe:function(){return{name:"YahooSlurp"}}},{test:[/yandexbot/i,/yandexmobilebot/i],describe:function(){return{name:"YandexBot"}}},{test:[/pingdom/i],describe:function(){return{name:"PingdomBot"}}},{test:[/opera/i],describe:function(e){var r={name:"Opera"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/opr\/|opios/i],describe:function(e){var r={name:"Opera"},i=W.getFirstMatch(/(?:opr|opios)[\s/](\d+(?:\.\d+)*)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/SamsungBrowser/i],describe:function(e){var r={name:"Samsung Internet for Android"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/Whale/i],describe:function(e){var r={name:"NAVER Whale Browser"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/PaleMoon/i],describe:function(e){var r={name:"Pale Moon"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:PaleMoon)[\s/](\d+(?:\.\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/HeyTapBrowser/i],describe:function(e){var r={name:"HeyTap Browser"},i=W.getFirstMatch(/(?:HeyTapBrowser)[\s/](\d+(?:\.\d+)*)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/VivoBrowser/i],describe:function(e){var r={name:"Vivo Browser"},i=W.getFirstMatch(/(?:VivoBrowser)[\s/](\d+(?:\.\d+)*)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/MZBrowser/i],describe:function(e){var r={name:"MZ Browser"},i=W.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/focus/i],describe:function(e){var r={name:"Focus"},i=W.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/swing/i],describe:function(e){var r={name:"Swing"},i=W.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/coast/i],describe:function(e){var r={name:"Opera Coast"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/opt\/\d+(?:.?_?\d+)+/i],describe:function(e){var r={name:"Opera Touch"},i=W.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/\sbertina\//i],describe:function(e){var r={name:"Bertina Browser"},i=W.getFirstMatch(/(?:bertina)\/(\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/yabrowser/i],describe:function(e){var r={name:"Yandex Browser"},i=W.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/ucbrowser|ucmobile\//i,/\bucpc\//i,/\bubrowser\//i],describe:function(e){var r={name:"UC Browser"},i=W.getFirstMatch(/(?:ucbrowser[\s/]?|ucmobile\/|\bucpc\/|\bubrowser\/)(\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/Maxthon|mxios/i],describe:function(e){var r={name:"Maxthon"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/epiphany/i],describe:function(e){var r={name:"Epiphany"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:epiphany)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/puffin/i],describe:function(e){var r={name:"Puffin"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:puffin)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/sleipnir/i],describe:function(e){var r={name:"Sleipnir"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:sleipnir)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/k-meleon/i],describe:function(e){var r={name:"K-Meleon"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:k-meleon)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/micromessenger/i],describe:function(e){var r={name:"WeChat"},i=W.getFirstMatch(/(?:micromessenger)[\s/](\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/qqbrowser/i],describe:function(e){var r={name:/qqbrowserlite/i.test(e)?"QQ Browser Lite":"QQ Browser"},i=W.getFirstMatch(/(?:qqbrowserlite|qqbrowser)[/](\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/msie|trident/i],describe:function(e){var r={name:"Internet Explorer"},i=W.getFirstMatch(/(?:msie |rv:)(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/\sedg\//i],describe:function(e){var r={name:"Microsoft Edge"},i=W.getFirstMatch(/\sedg\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/edg([ea]|ios)\//i],describe:function(e){var r={name:"Microsoft Edge"},i=W.getSecondMatch(/edg([ea]|ios)\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:function(e){return e.hasBrand("Vivaldi")?!0:e.test(/vivaldi/i)},describe:function(e,r){var i={name:"Vivaldi"};if(r){var o=r.getBrandVersion("Vivaldi");if(o)return i.version=o,i}var s=W.getFirstMatch(/vivaldi\/(\d+(\.?_?\d+)+)/i,e);return s&&(i.version=s),i}},{test:[/seamonkey/i],describe:function(e){var r={name:"SeaMonkey"},i=W.getFirstMatch(/seamonkey\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/sailfish/i],describe:function(e){var r={name:"Sailfish"},i=W.getFirstMatch(/sailfish\s?browser\/(\d+(\.\d+)?)/i,e);return i&&(r.version=i),r}},{test:[/silk/i],describe:function(e){var r={name:"Amazon Silk"},i=W.getFirstMatch(/silk\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/phantom/i],describe:function(e){var r={name:"PhantomJS"},i=W.getFirstMatch(/phantomjs\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/slimerjs/i],describe:function(e){var r={name:"SlimerJS"},i=W.getFirstMatch(/slimerjs\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/blackberry|\bbb\d+/i,/rim\stablet/i],describe:function(e){var r={name:"BlackBerry"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/blackberry[\d]+\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/(web|hpw)[o0]s/i],describe:function(e){var r={name:"WebOS Browser"},i=W.getFirstMatch(Re,e)||W.getFirstMatch(/w(?:eb)?[o0]sbrowser\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/bada/i],describe:function(e){var r={name:"Bada"},i=W.getFirstMatch(/dolfin\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/tizen/i],describe:function(e){var r={name:"Tizen"},i=W.getFirstMatch(/(?:tizen\s?)?browser\/(\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/qupzilla/i],describe:function(e){var r={name:"QupZilla"},i=W.getFirstMatch(/(?:qupzilla)[\s/](\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/librewolf/i],describe:function(e){var r={name:"LibreWolf"},i=W.getFirstMatch(/(?:librewolf)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/firefox|iceweasel|fxios/i],describe:function(e){var r={name:"Firefox"},i=W.getFirstMatch(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/electron/i],describe:function(e){var r={name:"Electron"},i=W.getFirstMatch(/(?:electron)\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/sogoumobilebrowser/i,/metasr/i,/se 2\.[x]/i],describe:function(e){var r={name:"Sogou Browser"},i=W.getFirstMatch(/(?:sogoumobilebrowser)[\s/](\d+(\.?_?\d+)+)/i,e),o=W.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i,e),s=W.getFirstMatch(/se ([\d.]+)x/i,e),l=i||o||s;return l&&(r.version=l),r}},{test:[/MiuiBrowser/i],describe:function(e){var r={name:"Miui"},i=W.getFirstMatch(/(?:MiuiBrowser)[\s/](\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:function(e){return e.hasBrand("DuckDuckGo")?!0:e.test(/\sDdg\/[\d.]+$/i)},describe:function(e,r){var i={name:"DuckDuckGo"};if(r){var o=r.getBrandVersion("DuckDuckGo");if(o)return i.version=o,i}var s=W.getFirstMatch(/\sDdg\/([\d.]+)$/i,e);return s&&(i.version=s),i}},{test:function(e){return e.hasBrand("Brave")},describe:function(e,r){var i={name:"Brave"};if(r){var o=r.getBrandVersion("Brave");if(o)return i.version=o,i}return i}},{test:[/chromium/i],describe:function(e){var r={name:"Chromium"},i=W.getFirstMatch(/(?:chromium)[\s/](\d+(\.?_?\d+)+)/i,e)||W.getFirstMatch(Re,e)||W.getFirstMatch(/(?:chrome)\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/ladybird/i],describe:function(e){var r={name:"Ladybird"},i=W.getFirstMatch(/ladybird\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/chrome|crios|crmo/i],describe:function(e){var r={name:"Chrome"},i=W.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/\bGSA\//i],describe:function(e){var r={name:"Google Search"},i=W.getFirstMatch(/(?:GSA)\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:function(e){var r=!e.test(/like android/i),i=e.test(/android/i);return r&&i},describe:function(e){var r={name:"Android Browser"},i=W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/playstation 4/i],describe:function(e){var r={name:"PlayStation 4"},i=W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/freebox/i],describe:function(e){var r={name:"Freebox"},i=W.getFirstMatch(/navigateur web\/(\d+(\.\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/safari|applewebkit/i],describe:function(e){var r={name:"Safari"},i=W.getFirstMatch(Re,e);return i&&(r.version=i),r}},{test:[/.*/i],describe:function(e){var r=e.search("\\(")!==-1?/^(.*)\/([^/]*)[ \t]\((.*)/:/^(.*)\/([^/]*) /;return{name:W.getFirstMatch(r,e),version:W.getSecondMatch(r,e)}}}],Np=[{test:[/Roku\/DVP/],describe:function(e){var r=W.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i,e);return{name:Kt.Roku,version:r}}},{test:[/windows phone/i],describe:function(e){var r=W.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i,e);return{name:Kt.WindowsPhone,version:r}}},{test:[/windows /i],describe:function(e){var r=W.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i,e),i=W.getWindowsVersionName(r);return{name:Kt.Windows,version:r,versionName:i}}},{test:function(e){return W.isFirefoxOnIpad(e.getUA())},describe:function(e){var r={name:Kt.iOS},i=W.getSecondMatch(/(Version\/)(\d[\d.]+)/,e);return i&&(r.version=i),r}},{test:[/macintosh/i],describe:function(e){var r=W.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i,e).replace(/[_\s]/g,"."),i=W.getMacOSVersionName(r),o={name:Kt.MacOS,version:r};return i&&(o.versionName=i),o}},{test:[/(ipod|iphone|ipad)/i],describe:function(e){var r=W.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i,e).replace(/[_\s]/g,"."),i=W.getFirstMatch(/version\/(\d+(\.\d+)*) mobile\/\w+ safari\//i,e);return/^18(\.|$)/.test(r)&&parseInt(i,10)>=26&&(r=i),{name:Kt.iOS,version:r}}},{test:[/OpenHarmony/i],describe:function(e){var r=W.getFirstMatch(/OpenHarmony\s+(\d+(\.\d+)*)/i,e);return{name:Kt.HarmonyOS,version:r}}},{test:function(e){var r=!e.test(/like android/i),i=e.test(/android/i);return r&&i},describe:function(e){var r=W.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i,e),i=W.getAndroidVersionName(r),o={name:Kt.Android,version:r};return i&&(o.versionName=i),o}},{test:[/(web|hpw)[o0]s/i],describe:function(e){var r=W.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i,e),i={name:Kt.WebOS};return r&&r.length&&(i.version=r),i}},{test:[/blackberry|\bbb\d+/i,/rim\stablet/i],describe:function(e){var r=W.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i,e)||W.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i,e)||W.getFirstMatch(/\bbb(\d+)/i,e);return{name:Kt.BlackBerry,version:r}}},{test:[/bada/i],describe:function(e){var r=W.getFirstMatch(/bada\/(\d+(\.\d+)*)/i,e);return{name:Kt.Bada,version:r}}},{test:[/tizen/i],describe:function(e){var r=W.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i,e);return{name:Kt.Tizen,version:r}}},{test:[/linux/i],describe:function(){return{name:Kt.Linux}}},{test:[/CrOS/],describe:function(){return{name:Kt.ChromeOS}}},{test:[/PlayStation 4/],describe:function(e){var r=W.getFirstMatch(/PlayStation 4[/\s](\d+(\.\d+)*)/i,e);return{name:Kt.PlayStation4,version:r}}}],Hp=[{test:[/googlebot/i],describe:function(){return{type:Pe.bot,vendor:"Google"}}},{test:[/linespider/i],describe:function(){return{type:Pe.bot,vendor:"Line"}}},{test:[/amazonbot/i],describe:function(){return{type:Pe.bot,vendor:"Amazon"}}},{test:[/gptbot/i],describe:function(){return{type:Pe.bot,vendor:"OpenAI"}}},{test:[/chatgpt-user/i],describe:function(){return{type:Pe.bot,vendor:"OpenAI"}}},{test:[/oai-searchbot/i],describe:function(){return{type:Pe.bot,vendor:"OpenAI"}}},{test:[/baiduspider/i],describe:function(){return{type:Pe.bot,vendor:"Baidu"}}},{test:[/bingbot/i],describe:function(){return{type:Pe.bot,vendor:"Bing"}}},{test:[/duckduckbot/i],describe:function(){return{type:Pe.bot,vendor:"DuckDuckGo"}}},{test:[/claudebot/i,/claude-web/i,/claude-user/i,/claude-searchbot/i],describe:function(){return{type:Pe.bot,vendor:"Anthropic"}}},{test:[/omgilibot/i,/webzio-extended/i],describe:function(){return{type:Pe.bot,vendor:"Webz.io"}}},{test:[/diffbot/i],describe:function(){return{type:Pe.bot,vendor:"Diffbot"}}},{test:[/perplexitybot/i],describe:function(){return{type:Pe.bot,vendor:"Perplexity AI"}}},{test:[/perplexity-user/i],describe:function(){return{type:Pe.bot,vendor:"Perplexity AI"}}},{test:[/youbot/i],describe:function(){return{type:Pe.bot,vendor:"You.com"}}},{test:[/ia_archiver/i],describe:function(){return{type:Pe.bot,vendor:"Internet Archive"}}},{test:[/meta-webindexer/i],describe:function(){return{type:Pe.bot,vendor:"Meta"}}},{test:[/meta-externalads/i],describe:function(){return{type:Pe.bot,vendor:"Meta"}}},{test:[/meta-externalagent/i],describe:function(){return{type:Pe.bot,vendor:"Meta"}}},{test:[/meta-externalfetcher/i],describe:function(){return{type:Pe.bot,vendor:"Meta"}}},{test:[/facebookexternalhit/i,/facebookcatalog/i],describe:function(){return{type:Pe.bot,vendor:"Meta"}}},{test:[/slackbot/i,/slack-imgProxy/i],describe:function(){return{type:Pe.bot,vendor:"Slack"}}},{test:[/yahoo/i],describe:function(){return{type:Pe.bot,vendor:"Yahoo"}}},{test:[/yandexbot/i,/yandexmobilebot/i],describe:function(){return{type:Pe.bot,vendor:"Yandex"}}},{test:[/pingdom/i],describe:function(){return{type:Pe.bot,vendor:"Pingdom"}}},{test:[/huawei/i],describe:function(e){var r=W.getFirstMatch(/(can-l01)/i,e)&&"Nova",i={type:Pe.mobile,vendor:"Huawei"};return r&&(i.model=r),i}},{test:[/nexus\s*(?:7|8|9|10).*/i],describe:function(){return{type:Pe.tablet,vendor:"Nexus"}}},{test:[/ipad/i],describe:function(){return{type:Pe.tablet,vendor:"Apple",model:"iPad"}}},{test:function(e){return W.isFirefoxOnIpad(e.getUA())},describe:function(){return{type:Pe.tablet,vendor:"Apple",model:"iPad"}}},{test:[/kftt build/i],describe:function(){return{type:Pe.tablet,vendor:"Amazon",model:"Kindle Fire HD 7"}}},{test:[/silk/i],describe:function(){return{type:Pe.tablet,vendor:"Amazon"}}},{test:[/tablet(?! pc)/i],describe:function(){return{type:Pe.tablet}}},{test:function(e){var r=e.test(/ipod|iphone/i),i=e.test(/like (ipod|iphone)/i);return r&&!i},describe:function(e){var r=W.getFirstMatch(/(ipod|iphone)/i,e);return{type:Pe.mobile,vendor:"Apple",model:r}}},{test:[/nexus\s*[0-6].*/i,/galaxy nexus/i],describe:function(){return{type:Pe.mobile,vendor:"Nexus"}}},{test:[/Nokia/i],describe:function(e){var r=W.getFirstMatch(/Nokia\s+([0-9]+(\.[0-9]+)?)/i,e),i={type:Pe.mobile,vendor:"Nokia"};return r&&(i.model=r),i}},{test:[/[^-]mobi/i],describe:function(){return{type:Pe.mobile}}},{test:function(e){return e.getBrowserName(!0)==="blackberry"},describe:function(){return{type:Pe.mobile,vendor:"BlackBerry"}}},{test:function(e){return e.getBrowserName(!0)==="bada"},describe:function(){return{type:Pe.mobile}}},{test:function(e){return e.getBrowserName()==="windows phone"},describe:function(){return{type:Pe.mobile,vendor:"Microsoft"}}},{test:function(e){var r=Number(String(e.getOSVersion()).split(".")[0]);return e.getOSName(!0)==="android"&&r>=3},describe:function(){return{type:Pe.tablet}}},{test:function(e){return e.getOSName(!0)==="android"},describe:function(){return{type:Pe.mobile}}},{test:[/smart-?tv|smarttv/i],describe:function(){return{type:Pe.tv}}},{test:[/netcast/i],describe:function(){return{type:Pe.tv}}},{test:function(e){return e.getOSName(!0)==="macos"},describe:function(){return{type:Pe.desktop,vendor:"Apple"}}},{test:function(e){return e.getOSName(!0)==="windows"},describe:function(){return{type:Pe.desktop}}},{test:function(e){return e.getOSName(!0)==="linux"},describe:function(){return{type:Pe.desktop}}},{test:function(e){return e.getOSName(!0)==="chrome os"},describe:function(){return{type:Pe.desktop}}},{test:function(e){return e.getOSName(!0)==="playstation 4"},describe:function(){return{type:Pe.tv}}},{test:function(e){return e.getOSName(!0)==="roku"},describe:function(){return{type:Pe.tv}}}],Fp=[{test:function(e){return e.getBrowserName(!0)==="microsoft edge"},describe:function(e){if(/\sedgios\//i.test(e)){var r={name:on.WebKit},i=W.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}if(/\sedga?\//i.test(e))return{name:on.Blink};var o=W.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i,e);return{name:on.EdgeHTML,version:o}}},{test:function(e){return e.getBrowserName(!0)==="ladybird"},describe:function(){return{name:on.LibWeb}}},{test:[/trident/i],describe:function(e){var r={name:on.Trident},i=W.getFirstMatch(/trident\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:function(e){return e.test(/presto/i)},describe:function(e){var r={name:on.Presto},i=W.getFirstMatch(/presto\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:function(e){var r=e.test(/gecko/i),i=e.test(/like gecko/i);return r&&!i},describe:function(e){var r={name:on.Gecko},i=W.getFirstMatch(/gecko\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}},{test:[/(apple)?webkit\/537\.36/i],describe:function(){return{name:on.Blink}}},{test:[/(apple)?webkit/i],describe:function(e){var r={name:on.WebKit},i=W.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i,e);return i&&(r.version=i),r}}],cu=(function(){function t(r,i,o){if(i===void 0&&(i=!1),o===void 0&&(o=null),r==null||r==="")throw new Error("UserAgent parameter can't be empty");this._ua=r;var s=!1;typeof i=="boolean"?(s=i,this._hints=o):i!=null&&typeof i=="object"?this._hints=i:this._hints=null,this.parsedResult={},s!==!0&&this.parse()}var e=t.prototype;return e.getHints=function(){return this._hints},e.hasBrand=function(i){if(!this._hints||!Array.isArray(this._hints.brands))return!1;var o=i.toLowerCase();return this._hints.brands.some(function(s){return s.brand&&s.brand.toLowerCase()===o})},e.getBrandVersion=function(i){if(!(!this._hints||!Array.isArray(this._hints.brands))){var o=i.toLowerCase(),s=W.find(this._hints.brands,function(l){return l.brand&&l.brand.toLowerCase()===o});return s?s.version:void 0}},e.getUA=function(){return this._ua},e.test=function(i){return i.test(this._ua)},e.parseBrowser=function(){var i=this;this.parsedResult.browser={};var o=W.find(zp,function(s){if(typeof s.test=="function")return s.test(i);if(Array.isArray(s.test))return s.test.some(function(l){return i.test(l)});throw new Error("Browser's test function is not valid")});return o&&(this.parsedResult.browser=o.describe(this.getUA(),this)),this.parsedResult.browser},e.getBrowser=function(){return this.parsedResult.browser?this.parsedResult.browser:this.parseBrowser()},e.getBrowserName=function(i){return i?String(this.getBrowser().name).toLowerCase()||"":this.getBrowser().name||""},e.getBrowserVersion=function(){return this.getBrowser().version},e.getOS=function(){return this.parsedResult.os?this.parsedResult.os:this.parseOS()},e.parseOS=function(){var i=this;this.parsedResult.os={};var o=W.find(Np,function(s){if(typeof s.test=="function")return s.test(i);if(Array.isArray(s.test))return s.test.some(function(l){return i.test(l)});throw new Error("Browser's test function is not valid")});return o&&(this.parsedResult.os=o.describe(this.getUA())),this.parsedResult.os},e.getOSName=function(i){var o=this.getOS().name;return i?String(o).toLowerCase()||"":o||""},e.getOSVersion=function(){return this.getOS().version},e.getPlatform=function(){return this.parsedResult.platform?this.parsedResult.platform:this.parsePlatform()},e.getPlatformType=function(i){i===void 0&&(i=!1);var o=this.getPlatform().type;return i?String(o).toLowerCase()||"":o||""},e.parsePlatform=function(){var i=this;this.parsedResult.platform={};var o=W.find(Hp,function(s){if(typeof s.test=="function")return s.test(i);if(Array.isArray(s.test))return s.test.some(function(l){return i.test(l)});throw new Error("Browser's test function is not valid")});return o&&(this.parsedResult.platform=o.describe(this.getUA())),this.parsedResult.platform},e.getEngine=function(){return this.parsedResult.engine?this.parsedResult.engine:this.parseEngine()},e.getEngineName=function(i){return i?String(this.getEngine().name).toLowerCase()||"":this.getEngine().name||""},e.parseEngine=function(){var i=this;this.parsedResult.engine={};var o=W.find(Fp,function(s){if(typeof s.test=="function")return s.test(i);if(Array.isArray(s.test))return s.test.some(function(l){return i.test(l)});throw new Error("Browser's test function is not valid")});return o&&(this.parsedResult.engine=o.describe(this.getUA())),this.parsedResult.engine},e.parse=function(){return this.parseBrowser(),this.parseOS(),this.parsePlatform(),this.parseEngine(),this},e.getResult=function(){return W.assign({},this.parsedResult)},e.satisfies=function(i){var o=this,s={},l=0,u={},h=0;if(Object.keys(i).forEach(function(S){var _=i[S];typeof _=="string"||Array.isArray(_)?(u[S]=_,h+=1):typeof _=="object"&&(s[S]=_,l+=1)}),l>0){var f=Object.keys(s),m=W.find(f,function(S){return o.isOS(S)});if(m){var g=this.satisfies(s[m]);if(g!==void 0)return g}var b=W.find(f,function(S){return o.isPlatform(S)});if(b){var k=this.satisfies(s[b]);if(k!==void 0)return k}}if(h>0){var v=Object.keys(u),A=W.find(v,function(S){return o.isBrowser(S,!0)});if(A!==void 0)return this.compareVersions(u[A])}},e.isBrowser=function(i,o){o===void 0&&(o=!1);var s=this.getBrowserName().toLowerCase(),l=i.toLowerCase(),u=W.getBrowserTypeByAlias(l);return o&&u&&(l=u.toLowerCase()),l===s},e.compareVersions=function(i){var o=this;return typeof i=="string"?this.compareVersion(i):i.some(function(s){return o.compareVersion(s)})},e.compareVersion=function(i){var o=[0],s=i,l=!1,u=this.getBrowserVersion();if(typeof u=="string")return i[0]===">"||i[0]==="<"?(s=i.substr(1),i[1]==="="?(l=!0,s=i.substr(2)):o=[],i[0]===">"?o.push(1):o.push(-1)):i[0]==="="?s=i.substr(1):i[0]==="~"&&(l=!0,s=i.substr(1)),o.indexOf(W.compareVersions(u,s,l))>-1},e.isOS=function(i){return this.getOSName(!0)===String(i).toLowerCase()},e.isPlatform=function(i){return this.getPlatformType(!0)===String(i).toLowerCase()},e.isEngine=function(i){return this.getEngineName(!0)===String(i).toLowerCase()},e.is=function(i,o){return o===void 0&&(o=!1),this.isBrowser(i,o)||this.isOS(i)||this.isPlatform(i)},e.some=function(i){var o=this;return i===void 0&&(i=[]),i.some(function(s){return o.is(s)})},t})();function du(t,e){for(var r=0;r<e.length;r++){var i=e[r];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,Wp(i.key),i)}}function Gp(t,e,r){return e&&du(t.prototype,e),r&&du(t,r),Object.defineProperty(t,"prototype",{writable:!1}),t}function Wp(t){var e=Up(t,"string");return typeof e=="symbol"?e:e+""}function Up(t,e){if(typeof t!="object"||!t)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var i=r.call(t,e||"default");if(typeof i!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}var _a=(function(){function t(){}return t.getParser=function(r,i,o){if(i===void 0&&(i=!1),o===void 0&&(o=null),typeof r!="string")throw new Error("UserAgent should be a string");return new cu(r,i,o)},t.parse=function(r,i){return i===void 0&&(i=null),new cu(r,i).getResult()},Gp(t,null,[{key:"BROWSER_MAP",get:function(){return lu}},{key:"ENGINE_MAP",get:function(){return on}},{key:"OS_MAP",get:function(){return Kt}},{key:"PLATFORMS_MAP",get:function(){return Pe}}])})(),AM=_a.parse,MM=_a.getParser;function Vp(t,e){typeof unsafeWindow<"u"&&(unsafeWindow[t]=e),typeof window<"u"&&(window[t]=e)}function Se(...t){return console.log("MangaOnlineViewer-main-min: ",...t),t}function er(...t){return["dev","development"].includes("main-min")&&console.info("MangaOnlineViewer: ",...t),t}function uu(t){typeof GM_deleteValue<"u"?GM_deleteValue(t):er("Fake Removing: ",t)}var cl=typeof GM_info<"u"?GM_info:{scriptHandler:"Console",script:{name:"Debug",version:"Testing"}};function qp(t,e){return typeof GM_getValue<"u"?GM_getValue(t,e):(er("Fake Getting: ",t," = ",e),e)}function hu(t,e){const r=qp(t,e);if(typeof r=="string"&&r.trim()!=="")try{return JSON.parse(r)}catch(i){return Se("Failed to parse JSON from storage",t,i),e}return r}function Zp(t){return hu("settings",t)}function jp(t){return hu(window.location.hostname,t)}function fu(t,e){return typeof GM_setValue<"u"?(GM_setValue(t,e),Se("Setting: ",t," = ",e),e.toString()):(er("Fake Setting: ",t," = ",e),String(e))}function Kp(t){return fu("settings",t)}function pu(t){return fu(window.location.hostname,t)}function Yp(){const t=_a.getParser(window.navigator.userAgent).getBrowser();return`${t.name} ${t.version}`}function Xp(){return cl.scriptHandler??"Greasemonkey"}var ya=()=>{const t=_a.getParser(window.navigator.userAgent).getPlatformType(!0);return t==="mobile"||window.matchMedia("screen and (max-width: 600px)").matches?"mobile":t==="tablet"||window.matchMedia("screen and (max-width: 992px)").matches?"tablet":"desktop"},Jp=()=>ya()==="mobile"||ya()==="tablet",dl=()=>window.location.protocol==="file:"||window.location.pathname.endsWith("Manga_Local_Viewer.html"),mu=(t,e="settings")=>{if(typeof GM_addValueChangeListener<"u")try{return GM_addValueChangeListener(e,(r,i,o,s)=>{s&&t(o)})}catch(r){Se("Failed to add settings listener",r)}},Qp=jr(((t,e,r)=>{var i;(function(){var o,s="4.18.1",l=200,u="Unsupported core-js use. Try https://npms.io/search?q=ponyfill.",h="Expected a function",f="Invalid `variable` option passed into `_.template`",m="Invalid `imports` option passed into `_.template`",g="__lodash_hash_undefined__",b=500,k="__lodash_placeholder__",v=1,A=2,S=4,_=1,E=2,I=1,L=2,$=4,B=8,J=16,q=32,le=64,G=128,_e=256,xe=512,P=30,ee="...",x=800,ne=16,De=1,de=2,Be=3,ue=1/0,Me=9007199254740991,j=17976931348623157e292,V=NaN,we=4294967295,be=we-1,ge=we>>>1,wt=[["ary",G],["bind",I],["bindKey",L],["curry",B],["curryRight",J],["flip",xe],["partial",q],["partialRight",le],["rearg",_e]],gt="[object Arguments]",qe="[object Array]",rt="[object AsyncFunction]",Et="[object Boolean]",ut="[object Date]",zr="[object DOMException]",Xt="[object Error]",w="[object Function]",ie="[object GeneratorFunction]",Z="[object Map]",T="[object Number]",O="[object Null]",N="[object Object]",se="[object Promise]",ce="[object Proxy]",U="[object RegExp]",fe="[object Set]",ve="[object String]",pe="[object Symbol]",Oe="[object Undefined]",nt="[object WeakMap]",Je="[object WeakSet]",Gt="[object ArrayBuffer]",Nr="[object DataView]",dr="[object Float32Array]",En="[object Float64Array]",_t="[object Int8Array]",qn="[object Int16Array]",bi="[object Int32Array]",Mr="[object Uint8Array]",oo="[object Uint8ClampedArray]",ra="[object Uint16Array]",na="[object Uint32Array]",Zc=/\b__p \+= '';/g,_s=/\b(__p \+=) '' \+/g,wi=/(__e\(.*?\)|\b__t\)) \+\n'';/g,_i=/&(?:amp|lt|gt|quot|#39);/g,X1=/[&<>"']/g,a_=RegExp(_i.source),s_=RegExp(X1.source),l_=/<%-([\s\S]+?)%>/g,c_=/<%([\s\S]+?)%>/g,J1=/<%=([\s\S]+?)%>/g,d_=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,u_=/^\w*$/,h_=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,jc=/[\\^$.*+?()[\]{}|]/g,f_=RegExp(jc.source),Kc=/^\s+/,p_=/\s/,m_=/\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,g_=/\{\n\/\* \[wrapped with (.+)\] \*/,v_=/,? & /,b_=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,Q1=/[()=,{}\[\]\/\s]/,w_=/\\(\\)?/g,__=/\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,ef=/\w*$/,y_=/^[-+]0x[0-9a-f]+$/i,k_=/^0b[01]+$/i,E_=/^\[object .+?Constructor\]$/,S_=/^0o[0-7]+$/i,x_=/^(?:0|[1-9]\d*)$/,A_=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,ys=/($^)/,M_=/['\n\r\u2028\u2029\\]/g,ks="\\ud800-\\udfff",tf="\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff",rf="\\u2700-\\u27bf",nf="a-z\\xdf-\\xf6\\xf8-\\xff",of="A-Z\\xc0-\\xd6\\xd8-\\xde",af="\\ufe0e\\ufe0f",sf="\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",Yc="['’]",I_="["+ks+"]",lf="["+sf+"]",Es="["+tf+"]",cf="\\d+",C_="["+rf+"]",df="["+nf+"]",uf="[^"+ks+sf+cf+rf+nf+of+"]",Xc="\\ud83c[\\udffb-\\udfff]",O_="(?:"+Es+"|"+Xc+")",hf="[^"+ks+"]",Jc="(?:\\ud83c[\\udde6-\\uddff]){2}",Qc="[\\ud800-\\udbff][\\udc00-\\udfff]",ao="["+of+"]",ff="\\u200d",pf="(?:"+df+"|"+uf+")",T_="(?:"+ao+"|"+uf+")",mf="(?:"+Yc+"(?:d|ll|m|re|s|t|ve))?",gf="(?:"+Yc+"(?:D|LL|M|RE|S|T|VE))?",vf=O_+"?",bf="["+af+"]?",L_="(?:"+ff+"(?:"+[hf,Jc,Qc].join("|")+")"+bf+vf+")*",R_="\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",$_="\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])",wf=bf+vf+L_,P_="(?:"+[C_,Jc,Qc].join("|")+")"+wf,D_="(?:"+[hf+Es+"?",Es,Jc,Qc,I_].join("|")+")",B_=RegExp(Yc,"g"),z_=RegExp(Es,"g"),ed=RegExp(Xc+"(?="+Xc+")|"+D_+wf,"g"),N_=RegExp([ao+"?"+df+"+"+mf+"(?="+[lf,ao,"$"].join("|")+")",T_+"+"+gf+"(?="+[lf,ao+pf,"$"].join("|")+")",ao+"?"+pf+"+"+mf,ao+"+"+gf,$_,R_,cf,P_].join("|"),"g"),H_=RegExp("["+ff+ks+tf+af+"]"),F_=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,G_=["Array","Buffer","DataView","Date","Error","Float32Array","Float64Array","Function","Int8Array","Int16Array","Int32Array","Map","Math","Object","Promise","RegExp","Set","String","Symbol","TypeError","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","WeakMap","_","clearTimeout","isFinite","parseInt","setTimeout"],W_=-1,yt={};yt[dr]=yt[En]=yt[_t]=yt[qn]=yt[bi]=yt[Mr]=yt[oo]=yt[ra]=yt[na]=!0,yt[gt]=yt[qe]=yt[Gt]=yt[Et]=yt[Nr]=yt[ut]=yt[Xt]=yt[w]=yt[Z]=yt[T]=yt[N]=yt[U]=yt[fe]=yt[ve]=yt[nt]=!1;var vt={};vt[gt]=vt[qe]=vt[Gt]=vt[Nr]=vt[Et]=vt[ut]=vt[dr]=vt[En]=vt[_t]=vt[qn]=vt[bi]=vt[Z]=vt[T]=vt[N]=vt[U]=vt[fe]=vt[ve]=vt[pe]=vt[Mr]=vt[oo]=vt[ra]=vt[na]=!0,vt[Xt]=vt[w]=vt[nt]=!1;var U_={À:"A",Á:"A",Â:"A",Ã:"A",Ä:"A",Å:"A",à:"a",á:"a",â:"a",ã:"a",ä:"a",å:"a",Ç:"C",ç:"c",Ð:"D",ð:"d",È:"E",É:"E",Ê:"E",Ë:"E",è:"e",é:"e",ê:"e",ë:"e",Ì:"I",Í:"I",Î:"I",Ï:"I",ì:"i",í:"i",î:"i",ï:"i",Ñ:"N",ñ:"n",Ò:"O",Ó:"O",Ô:"O",Õ:"O",Ö:"O",Ø:"O",ò:"o",ó:"o",ô:"o",õ:"o",ö:"o",ø:"o",Ù:"U",Ú:"U",Û:"U",Ü:"U",ù:"u",ú:"u",û:"u",ü:"u",Ý:"Y",ý:"y",ÿ:"y",Æ:"Ae",æ:"ae",Þ:"Th",þ:"th",ß:"ss",Ā:"A",Ă:"A",Ą:"A",ā:"a",ă:"a",ą:"a",Ć:"C",Ĉ:"C",Ċ:"C",Č:"C",ć:"c",ĉ:"c",ċ:"c",č:"c",Ď:"D",Đ:"D",ď:"d",đ:"d",Ē:"E",Ĕ:"E",Ė:"E",Ę:"E",Ě:"E",ē:"e",ĕ:"e",ė:"e",ę:"e",ě:"e",Ĝ:"G",Ğ:"G",Ġ:"G",Ģ:"G",ĝ:"g",ğ:"g",ġ:"g",ģ:"g",Ĥ:"H",Ħ:"H",ĥ:"h",ħ:"h",Ĩ:"I",Ī:"I",Ĭ:"I",Į:"I",İ:"I",ĩ:"i",ī:"i",ĭ:"i",į:"i",ı:"i",Ĵ:"J",ĵ:"j",Ķ:"K",ķ:"k",ĸ:"k",Ĺ:"L",Ļ:"L",Ľ:"L",Ŀ:"L",Ł:"L",ĺ:"l",ļ:"l",ľ:"l",ŀ:"l",ł:"l",Ń:"N",Ņ:"N",Ň:"N",Ŋ:"N",ń:"n",ņ:"n",ň:"n",ŋ:"n",Ō:"O",Ŏ:"O",Ő:"O",ō:"o",ŏ:"o",ő:"o",Ŕ:"R",Ŗ:"R",Ř:"R",ŕ:"r",ŗ:"r",ř:"r",Ś:"S",Ŝ:"S",Ş:"S",Š:"S",ś:"s",ŝ:"s",ş:"s",š:"s",Ţ:"T",Ť:"T",Ŧ:"T",ţ:"t",ť:"t",ŧ:"t",Ũ:"U",Ū:"U",Ŭ:"U",Ů:"U",Ű:"U",Ų:"U",ũ:"u",ū:"u",ŭ:"u",ů:"u",ű:"u",ų:"u",Ŵ:"W",ŵ:"w",Ŷ:"Y",ŷ:"y",Ÿ:"Y",Ź:"Z",Ż:"Z",Ž:"Z",ź:"z",ż:"z",ž:"z",Ĳ:"IJ",ĳ:"ij",Œ:"Oe",œ:"oe",ŉ:"'n",ſ:"s"},V_={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},q_={"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#39;":"'"},Z_={"\\":"\\","'":"'","\n":"n","\r":"r","\u2028":"u2028","\u2029":"u2029"},j_=parseFloat,K_=parseInt,_f=typeof global=="object"&&global&&global.Object===Object&&global,Y_=typeof self=="object"&&self&&self.Object===Object&&self,Wt=_f||Y_||Function("return this")(),td=typeof t=="object"&&t&&!t.nodeType&&t,yi=td&&typeof e=="object"&&e&&!e.nodeType&&e,yf=yi&&yi.exports===td,rd=yf&&_f.process,Hr=(function(){try{var H=yi&&yi.require&&yi.require("util").types;return H||rd&&rd.binding&&rd.binding("util")}catch{}})(),kf=Hr&&Hr.isArrayBuffer,Ef=Hr&&Hr.isDate,Sf=Hr&&Hr.isMap,xf=Hr&&Hr.isRegExp,Af=Hr&&Hr.isSet,Mf=Hr&&Hr.isTypedArray;function Ir(H,te,Y){switch(Y.length){case 0:return H.call(te);case 1:return H.call(te,Y[0]);case 2:return H.call(te,Y[0],Y[1]);case 3:return H.call(te,Y[0],Y[1],Y[2])}return H.apply(te,Y)}function X_(H,te,Y,Ee){for(var Ge=-1,st=H==null?0:H.length;++Ge<st;){var zt=H[Ge];te(Ee,zt,Y(zt),H)}return Ee}function Cr(H,te){for(var Y=-1,Ee=H==null?0:H.length;++Y<Ee&&te(H[Y],Y,H)!==!1;);return H}function J_(H,te){for(var Y=H==null?0:H.length;Y--&&te(H[Y],Y,H)!==!1;);return H}function If(H,te){for(var Y=-1,Ee=H==null?0:H.length;++Y<Ee;)if(!te(H[Y],Y,H))return!1;return!0}function Zn(H,te){for(var Y=-1,Ee=H==null?0:H.length,Ge=0,st=[];++Y<Ee;){var zt=H[Y];te(zt,Y,H)&&(st[Ge++]=zt)}return st}function Ss(H,te){return!!(H!=null&&H.length)&&so(H,te,0)>-1}function nd(H,te,Y){for(var Ee=-1,Ge=H==null?0:H.length;++Ee<Ge;)if(Y(te,H[Ee]))return!0;return!1}function St(H,te){for(var Y=-1,Ee=H==null?0:H.length,Ge=Array(Ee);++Y<Ee;)Ge[Y]=te(H[Y],Y,H);return Ge}function jn(H,te){for(var Y=-1,Ee=te.length,Ge=H.length;++Y<Ee;)H[Ge+Y]=te[Y];return H}function id(H,te,Y,Ee){var Ge=-1,st=H==null?0:H.length;for(Ee&&st&&(Y=H[++Ge]);++Ge<st;)Y=te(Y,H[Ge],Ge,H);return Y}function Q_(H,te,Y,Ee){var Ge=H==null?0:H.length;for(Ee&&Ge&&(Y=H[--Ge]);Ge--;)Y=te(Y,H[Ge],Ge,H);return Y}function od(H,te){for(var Y=-1,Ee=H==null?0:H.length;++Y<Ee;)if(te(H[Y],Y,H))return!0;return!1}var ey=ad("length");function ty(H){return H.split("")}function ry(H){return H.match(b_)||[]}function Cf(H,te,Y){var Ee;return Y(H,function(Ge,st,zt){if(te(Ge,st,zt))return Ee=st,!1}),Ee}function xs(H,te,Y,Ee){for(var Ge=H.length,st=Y+(Ee?1:-1);Ee?st--:++st<Ge;)if(te(H[st],st,H))return st;return-1}function so(H,te,Y){return te===te?py(H,te,Y):xs(H,Of,Y)}function ny(H,te,Y,Ee){for(var Ge=Y-1,st=H.length;++Ge<st;)if(Ee(H[Ge],te))return Ge;return-1}function Of(H){return H!==H}function Tf(H,te){var Y=H==null?0:H.length;return Y?ld(H,te)/Y:V}function ad(H){return function(te){return te==null?o:te[H]}}function sd(H){return function(te){return H==null?o:H[te]}}function Lf(H,te,Y,Ee,Ge){return Ge(H,function(st,zt,ht){Y=Ee?(Ee=!1,st):te(Y,st,zt,ht)}),Y}function iy(H,te){var Y=H.length;for(H.sort(te);Y--;)H[Y]=H[Y].value;return H}function ld(H,te){for(var Y,Ee=-1,Ge=H.length;++Ee<Ge;){var st=te(H[Ee]);st!==o&&(Y=Y===o?st:Y+st)}return Y}function cd(H,te){for(var Y=-1,Ee=Array(H);++Y<H;)Ee[Y]=te(Y);return Ee}function oy(H,te){return St(te,function(Y){return[Y,H[Y]]})}function Rf(H){return H&&H.slice(0,Bf(H)+1).replace(Kc,"")}function Or(H){return function(te){return H(te)}}function dd(H,te){return St(te,function(Y){return H[Y]})}function ia(H,te){return H.has(te)}function $f(H,te){for(var Y=-1,Ee=H.length;++Y<Ee&&so(te,H[Y],0)>-1;);return Y}function Pf(H,te){for(var Y=H.length;Y--&&so(te,H[Y],0)>-1;);return Y}function ay(H,te){for(var Y=H.length,Ee=0;Y--;)H[Y]===te&&++Ee;return Ee}var sy=sd(U_),ly=sd(V_);function cy(H){return"\\"+Z_[H]}function dy(H,te){return H==null?o:H[te]}function lo(H){return H_.test(H)}function uy(H){return F_.test(H)}function hy(H){for(var te,Y=[];!(te=H.next()).done;)Y.push(te.value);return Y}function ud(H){var te=-1,Y=Array(H.size);return H.forEach(function(Ee,Ge){Y[++te]=[Ge,Ee]}),Y}function Df(H,te){return function(Y){return H(te(Y))}}function Kn(H,te){for(var Y=-1,Ee=H.length,Ge=0,st=[];++Y<Ee;){var zt=H[Y];(zt===te||zt===k)&&(H[Y]=k,st[Ge++]=Y)}return st}function As(H){var te=-1,Y=Array(H.size);return H.forEach(function(Ee){Y[++te]=Ee}),Y}function fy(H){var te=-1,Y=Array(H.size);return H.forEach(function(Ee){Y[++te]=[Ee,Ee]}),Y}function py(H,te,Y){for(var Ee=Y-1,Ge=H.length;++Ee<Ge;)if(H[Ee]===te)return Ee;return-1}function my(H,te,Y){for(var Ee=Y+1;Ee--;)if(H[Ee]===te)return Ee;return Ee}function co(H){return lo(H)?vy(H):ey(H)}function Qr(H){return lo(H)?by(H):ty(H)}function Bf(H){for(var te=H.length;te--&&p_.test(H.charAt(te)););return te}var gy=sd(q_);function vy(H){for(var te=ed.lastIndex=0;ed.test(H);)++te;return te}function by(H){return H.match(ed)||[]}function wy(H){return H.match(N_)||[]}var Yn=(function H(te){te=te==null?Wt:Yn.defaults(Wt.Object(),te,Yn.pick(Wt,G_));var Y=te.Array,Ee=te.Date,Ge=te.Error,st=te.Function,zt=te.Math,ht=te.Object,hd=te.RegExp,_y=te.String,Fr=te.TypeError,Ms=Y.prototype,yy=st.prototype,uo=ht.prototype,Is=te["__core-js_shared__"],Cs=yy.toString,ct=uo.hasOwnProperty,ky=0,zf=(function(){var n=/[^.]+$/.exec(Is&&Is.keys&&Is.keys.IE_PROTO||"");return n?"Symbol(src)_1."+n:""})(),Os=uo.toString,Ey=Cs.call(ht),Sy=Wt._,xy=hd("^"+Cs.call(ct).replace(jc,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),Ts=yf?te.Buffer:o,Xn=te.Symbol,Ls=te.Uint8Array,Nf=Ts?Ts.allocUnsafe:o,Rs=Df(ht.getPrototypeOf,ht),Hf=ht.create,Ff=uo.propertyIsEnumerable,$s=Ms.splice,Gf=Xn?Xn.isConcatSpreadable:o,oa=Xn?Xn.iterator:o,ki=Xn?Xn.toStringTag:o,Ps=(function(){try{var n=Mi(ht,"defineProperty");return n({},"",{}),n}catch{}})(),Ay=te.clearTimeout!==Wt.clearTimeout&&te.clearTimeout,My=Ee&&Ee.now!==Wt.Date.now&&Ee.now,Iy=te.setTimeout!==Wt.setTimeout&&te.setTimeout,Ds=zt.ceil,Bs=zt.floor,fd=ht.getOwnPropertySymbols,Cy=Ts?Ts.isBuffer:o,Wf=te.isFinite,Oy=Ms.join,Ty=Df(ht.keys,ht),Nt=zt.max,Jt=zt.min,Ly=Ee.now,Ry=te.parseInt,Uf=zt.random,$y=Ms.reverse,pd=Mi(te,"DataView"),aa=Mi(te,"Map"),md=Mi(te,"Promise"),ho=Mi(te,"Set"),sa=Mi(te,"WeakMap"),la=Mi(ht,"create"),zs=sa&&new sa,fo={},Py=Ii(pd),Dy=Ii(aa),By=Ii(md),zy=Ii(ho),Ny=Ii(sa),Ns=Xn?Xn.prototype:o,ca=Ns?Ns.valueOf:o,Vf=Ns?Ns.toString:o;function M(n){if(Mt(n)&&!Ze(n)&&!(n instanceof Qe)){if(n instanceof Gr)return n;if(ct.call(n,"__wrapped__"))return q2(n)}return new Gr(n)}var po=(function(){function n(){}return function(a){if(!At(a))return{};if(Hf)return Hf(a);n.prototype=a;var c=new n;return n.prototype=o,c}})();function Hs(){}function Gr(n,a){this.__wrapped__=n,this.__actions__=[],this.__chain__=!!a,this.__index__=0,this.__values__=o}M.templateSettings={escape:l_,evaluate:c_,interpolate:J1,variable:"",imports:{_:M}},M.prototype=Hs.prototype,M.prototype.constructor=M,Gr.prototype=po(Hs.prototype),Gr.prototype.constructor=Gr;function Qe(n){this.__wrapped__=n,this.__actions__=[],this.__dir__=1,this.__filtered__=!1,this.__iteratees__=[],this.__takeCount__=we,this.__views__=[]}function Hy(){var n=new Qe(this.__wrapped__);return n.__actions__=ur(this.__actions__),n.__dir__=this.__dir__,n.__filtered__=this.__filtered__,n.__iteratees__=ur(this.__iteratees__),n.__takeCount__=this.__takeCount__,n.__views__=ur(this.__views__),n}function Fy(){if(this.__filtered__){var n=new Qe(this);n.__dir__=-1,n.__filtered__=!0}else n=this.clone(),n.__dir__*=-1;return n}function Gy(){var n=this.__wrapped__.value(),a=this.__dir__,c=Ze(n),p=a<0,y=c?n.length:0,C=eE(0,y,this.__views__),R=C.start,D=C.end,F=D-R,ae=p?D:R-1,re=this.__iteratees__,he=re.length,ye=0,Ae=Jt(F,this.__takeCount__);if(!c||!p&&y==F&&Ae==F)return m2(n,this.__actions__);var Te=[];e:for(;F--&&ye<Ae;){ae+=a;for(var We=-1,Le=n[ae];++We<he;){var ft=re[We],et=ft.iteratee,or=ft.type,fn=et(Le);if(or==de)Le=fn;else if(!fn){if(or==De)continue e;break e}}Te[ye++]=Le}return Te}Qe.prototype=po(Hs.prototype),Qe.prototype.constructor=Qe;function Ei(n){var a=-1,c=n==null?0:n.length;for(this.clear();++a<c;){var p=n[a];this.set(p[0],p[1])}}function Wy(){this.__data__=la?la(null):{},this.size=0}function Uy(n){var a=this.has(n)&&delete this.__data__[n];return this.size-=a?1:0,a}function Vy(n){var a=this.__data__;if(la){var c=a[n];return c===g?o:c}return ct.call(a,n)?a[n]:o}function qy(n){var a=this.__data__;return la?a[n]!==o:ct.call(a,n)}function Zy(n,a){var c=this.__data__;return this.size+=this.has(n)?0:1,c[n]=la&&a===o?g:a,this}Ei.prototype.clear=Wy,Ei.prototype.delete=Uy,Ei.prototype.get=Vy,Ei.prototype.has=qy,Ei.prototype.set=Zy;function Sn(n){var a=-1,c=n==null?0:n.length;for(this.clear();++a<c;){var p=n[a];this.set(p[0],p[1])}}function jy(){this.__data__=[],this.size=0}function Ky(n){var a=this.__data__,c=Fs(a,n);return c<0?!1:(c==a.length-1?a.pop():$s.call(a,c,1),--this.size,!0)}function Yy(n){var a=this.__data__,c=Fs(a,n);return c<0?o:a[c][1]}function Xy(n){return Fs(this.__data__,n)>-1}function Jy(n,a){var c=this.__data__,p=Fs(c,n);return p<0?(++this.size,c.push([n,a])):c[p][1]=a,this}Sn.prototype.clear=jy,Sn.prototype.delete=Ky,Sn.prototype.get=Yy,Sn.prototype.has=Xy,Sn.prototype.set=Jy;function xn(n){var a=-1,c=n==null?0:n.length;for(this.clear();++a<c;){var p=n[a];this.set(p[0],p[1])}}function Qy(){this.size=0,this.__data__={hash:new Ei,map:new(aa||Sn),string:new Ei}}function ek(n){var a=Qs(this,n).delete(n);return this.size-=a?1:0,a}function tk(n){return Qs(this,n).get(n)}function rk(n){return Qs(this,n).has(n)}function nk(n,a){var c=Qs(this,n),p=c.size;return c.set(n,a),this.size+=c.size==p?0:1,this}xn.prototype.clear=Qy,xn.prototype.delete=ek,xn.prototype.get=tk,xn.prototype.has=rk,xn.prototype.set=nk;function Si(n){var a=-1,c=n==null?0:n.length;for(this.__data__=new xn;++a<c;)this.add(n[a])}function ik(n){return this.__data__.set(n,g),this}function ok(n){return this.__data__.has(n)}Si.prototype.add=Si.prototype.push=ik,Si.prototype.has=ok;function en(n){var a=this.__data__=new Sn(n);this.size=a.size}function ak(){this.__data__=new Sn,this.size=0}function sk(n){var a=this.__data__,c=a.delete(n);return this.size=a.size,c}function lk(n){return this.__data__.get(n)}function ck(n){return this.__data__.has(n)}function dk(n,a){var c=this.__data__;if(c instanceof Sn){var p=c.__data__;if(!aa||p.length<199)return p.push([n,a]),this.size=++c.size,this;c=this.__data__=new xn(p)}return c.set(n,a),this.size=c.size,this}en.prototype.clear=ak,en.prototype.delete=sk,en.prototype.get=lk,en.prototype.has=ck,en.prototype.set=dk;function qf(n,a){var c=Ze(n),p=!c&&Ci(n),y=!c&&!p&&ri(n),C=!c&&!p&&!y&&bo(n),R=c||p||y||C,D=R?cd(n.length,_y):[],F=D.length;for(var ae in n)(a||ct.call(n,ae))&&!(R&&(ae=="length"||y&&(ae=="offset"||ae=="parent")||C&&(ae=="buffer"||ae=="byteLength"||ae=="byteOffset")||In(ae,F)))&&D.push(ae);return D}function Zf(n){var a=n.length;return a?n[Ad(0,a-1)]:o}function uk(n,a){return el(ur(n),xi(a,0,n.length))}function hk(n){return el(ur(n))}function gd(n,a,c){(c!==o&&!rn(n[a],c)||c===o&&!(a in n))&&dn(n,a,c)}function da(n,a,c){var p=n[a];(!(ct.call(n,a)&&rn(p,c))||c===o&&!(a in n))&&dn(n,a,c)}function Fs(n,a){for(var c=n.length;c--;)if(rn(n[c][0],a))return c;return-1}function fk(n,a,c,p){return Jn(n,function(y,C,R){a(p,y,c(y),R)}),p}function jf(n,a){return n&&hn(a,Ut(a),n)}function pk(n,a){return n&&hn(a,fr(a),n)}function dn(n,a,c){a=="__proto__"&&Ps?Ps(n,a,{configurable:!0,enumerable:!0,value:c,writable:!0}):n[a]=c}function vd(n,a){for(var c=-1,p=a.length,y=Y(p),C=n==null;++c<p;)y[c]=C?o:Jd(n,a[c]);return y}function xi(n,a,c){return n===n&&(c!==o&&(n=n<=c?n:c),a!==o&&(n=n>=a?n:a)),n}function Wr(n,a,c,p,y,C){var R,D=a&v,F=a&A,ae=a&S;if(c&&(R=y?c(n,p,y,C):c(n)),R!==o)return R;if(!At(n))return n;var re=Ze(n);if(re){if(R=rE(n),!D)return ur(n,R)}else{var he=Qt(n),ye=he==w||he==ie;if(ri(n))return b2(n,D);if(he==N||he==gt||ye&&!y){if(R=F||ye?{}:B2(n),!D)return F?Vk(n,pk(R,n)):Uk(n,jf(R,n))}else{if(!vt[he])return y?n:{};R=nE(n,he,D)}}C||(C=new en);var Ae=C.get(n);if(Ae)return Ae;C.set(n,R),hp(n)?n.forEach(function(We){R.add(Wr(We,a,c,We,n,C))}):dp(n)&&n.forEach(function(We,Le){R.set(Le,Wr(We,a,c,Le,n,C))});var Te=re?o:(ae?F?Bd:Dd:F?fr:Ut)(n);return Cr(Te||n,function(We,Le){Te&&(Le=We,We=n[Le]),da(R,Le,Wr(We,a,c,Le,n,C))}),R}function mk(n){var a=Ut(n);return function(c){return Kf(c,n,a)}}function Kf(n,a,c){var p=c.length;if(n==null)return!p;for(n=ht(n);p--;){var y=c[p],C=a[y],R=n[y];if(R===o&&!(y in n)||!C(R))return!1}return!0}function Yf(n,a,c){if(typeof n!="function")throw new Fr(h);return va(function(){n.apply(o,c)},a)}function ua(n,a,c,p){var y=-1,C=Ss,R=!0,D=n.length,F=[],ae=a.length;if(!D)return F;c&&(a=St(a,Or(c))),p?(C=nd,R=!1):a.length>=l&&(C=ia,R=!1,a=new Si(a));e:for(;++y<D;){var re=n[y],he=c==null?re:c(re);if(re=p||re!==0?re:0,R&&he===he){for(var ye=ae;ye--;)if(a[ye]===he)continue e;F.push(re)}else C(a,he,p)||F.push(re)}return F}var Jn=E2(un),Xf=E2(wd,!0);function gk(n,a){var c=!0;return Jn(n,function(p,y,C){return c=!!a(p,y,C),c}),c}function Gs(n,a,c){for(var p=-1,y=n.length;++p<y;){var C=n[p],R=a(C);if(R!=null&&(D===o?R===R&&!Lr(R):c(R,D)))var D=R,F=C}return F}function vk(n,a,c,p){var y=n.length;for(c=je(c),c<0&&(c=-c>y?0:y+c),p=p===o||p>y?y:je(p),p<0&&(p+=y),p=c>p?0:pp(p);c<p;)n[c++]=a;return n}function Jf(n,a){var c=[];return Jn(n,function(p,y,C){a(p,y,C)&&c.push(p)}),c}function jt(n,a,c,p,y){var C=-1,R=n.length;for(c||(c=oE),y||(y=[]);++C<R;){var D=n[C];a>0&&c(D)?a>1?jt(D,a-1,c,p,y):jn(y,D):p||(y[y.length]=D)}return y}var bd=S2(),Qf=S2(!0);function un(n,a){return n&&bd(n,a,Ut)}function wd(n,a){return n&&Qf(n,a,Ut)}function Ws(n,a){return Zn(a,function(c){return Cn(n[c])})}function Ai(n,a){a=ei(a,n);for(var c=0,p=a.length;n!=null&&c<p;)n=n[tn(a[c++])];return c&&c==p?n:o}function e2(n,a,c){var p=a(n);return Ze(n)?p:jn(p,c(n))}function nr(n){return n==null?n===o?Oe:O:ki&&ki in ht(n)?Qk(n):hE(n)}function _d(n,a){return n>a}function bk(n,a){return n!=null&&ct.call(n,a)}function wk(n,a){return n!=null&&a in ht(n)}function _k(n,a,c){return n>=Jt(a,c)&&n<Nt(a,c)}function yd(n,a,c){for(var p=c?nd:Ss,y=n[0].length,C=n.length,R=C,D=Y(C),F=1/0,ae=[];R--;){var re=n[R];R&&a&&(re=St(re,Or(a))),F=Jt(re.length,F),D[R]=!c&&(a||y>=120&&re.length>=120)?new Si(R&&re):o}re=n[0];var he=-1,ye=D[0];e:for(;++he<y&&ae.length<F;){var Ae=re[he],Te=a?a(Ae):Ae;if(Ae=c||Ae!==0?Ae:0,!(ye?ia(ye,Te):p(ae,Te,c))){for(R=C;--R;){var We=D[R];if(!(We?ia(We,Te):p(n[R],Te,c)))continue e}ye&&ye.push(Te),ae.push(Ae)}}return ae}function yk(n,a,c,p){return un(n,function(y,C,R){a(p,c(y),C,R)}),p}function ha(n,a,c){a=ei(a,n),n=F2(n,a);var p=n==null?n:n[tn(Vr(a))];return p==null?o:Ir(p,n,c)}function t2(n){return Mt(n)&&nr(n)==gt}function kk(n){return Mt(n)&&nr(n)==Gt}function Ek(n){return Mt(n)&&nr(n)==ut}function fa(n,a,c,p,y){return n===a?!0:n==null||a==null||!Mt(n)&&!Mt(a)?n!==n&&a!==a:Sk(n,a,c,p,fa,y)}function Sk(n,a,c,p,y,C){var R=Ze(n),D=Ze(a),F=R?qe:Qt(n),ae=D?qe:Qt(a);F=F==gt?N:F,ae=ae==gt?N:ae;var re=F==N,he=ae==N,ye=F==ae;if(ye&&ri(n)){if(!ri(a))return!1;R=!0,re=!1}if(ye&&!re)return C||(C=new en),R||bo(n)?$2(n,a,c,p,y,C):Xk(n,a,F,c,p,y,C);if(!(c&_)){var Ae=re&&ct.call(n,"__wrapped__"),Te=he&&ct.call(a,"__wrapped__");if(Ae||Te){var We=Ae?n.value():n,Le=Te?a.value():a;return C||(C=new en),y(We,Le,c,p,C)}}return ye?(C||(C=new en),Jk(n,a,c,p,y,C)):!1}function xk(n){return Mt(n)&&Qt(n)==Z}function kd(n,a,c,p){var y=c.length,C=y,R=!p;if(n==null)return!C;for(n=ht(n);y--;){var D=c[y];if(R&&D[2]?D[1]!==n[D[0]]:!(D[0]in n))return!1}for(;++y<C;){D=c[y];var F=D[0],ae=n[F],re=D[1];if(R&&D[2]){if(ae===o&&!(F in n))return!1}else{var he=new en;if(p)var ye=p(ae,re,F,n,a,he);if(!(ye===o?fa(re,ae,3,p,he):ye))return!1}}return!0}function r2(n){return!At(n)||sE(n)?!1:(Cn(n)?xy:E_).test(Ii(n))}function Ak(n){return Mt(n)&&nr(n)==U}function Mk(n){return Mt(n)&&Qt(n)==fe}function Ik(n){return Mt(n)&&al(n.length)&&!!yt[nr(n)]}function n2(n){return typeof n=="function"?n:n==null?pr:typeof n=="object"?Ze(n)?a2(n[0],n[1]):o2(n):Ap(n)}function Ed(n){if(!ga(n))return Ty(n);var a=[];for(var c in ht(n))ct.call(n,c)&&c!="constructor"&&a.push(c);return a}function Ck(n){if(!At(n))return uE(n);var a=ga(n),c=[];for(var p in n)p=="constructor"&&(a||!ct.call(n,p))||c.push(p);return c}function Sd(n,a){return n<a}function i2(n,a){var c=-1,p=hr(n)?Y(n.length):[];return Jn(n,function(y,C,R){p[++c]=a(y,C,R)}),p}function o2(n){var a=Nd(n);return a.length==1&&a[0][2]?N2(a[0][0],a[0][1]):function(c){return c===n||kd(c,n,a)}}function a2(n,a){return Fd(n)&&z2(a)?N2(tn(n),a):function(c){var p=Jd(c,n);return p===o&&p===a?Qd(c,n):fa(a,p,3)}}function Us(n,a,c,p,y){n!==a&&bd(a,function(C,R){if(y||(y=new en),At(C))Ok(n,a,R,c,Us,p,y);else{var D=p?p(Wd(n,R),C,R+"",n,a,y):o;D===o&&(D=C),gd(n,R,D)}},fr)}function Ok(n,a,c,p,y,C,R){var D=Wd(n,c),F=Wd(a,c),ae=R.get(F);if(ae){gd(n,c,ae);return}var re=C?C(D,F,c+"",n,a,R):o,he=re===o;if(he){var ye=Ze(F),Ae=!ye&&ri(F),Te=!ye&&!Ae&&bo(F);re=F,ye||Ae||Te?Ze(D)?re=D:Tt(D)?re=ur(D):Ae?(he=!1,re=b2(F,!0)):Te?(he=!1,re=w2(F,!0)):re=[]:ba(F)||Ci(F)?(re=D,Ci(D)?re=mp(D):(!At(D)||Cn(D))&&(re=B2(F))):he=!1}he&&(R.set(F,re),y(re,F,p,C,R),R.delete(F)),gd(n,c,re)}function s2(n,a){var c=n.length;if(c)return a+=a<0?c:0,In(a,c)?n[a]:o}function l2(n,a,c){a.length?a=St(a,function(y){return Ze(y)?function(C){return Ai(C,y.length===1?y[0]:y)}:y}):a=[pr];var p=-1;return a=St(a,Or($e())),iy(i2(n,function(y,C,R){return{criteria:St(a,function(D){return D(y)}),index:++p,value:y}}),function(y,C){return Wk(y,C,c)})}function Tk(n,a){return c2(n,a,function(c,p){return Qd(n,p)})}function c2(n,a,c){for(var p=-1,y=a.length,C={};++p<y;){var R=a[p],D=Ai(n,R);c(D,R)&&pa(C,ei(R,n),D)}return C}function Lk(n){return function(a){return Ai(a,n)}}function xd(n,a,c,p){var y=p?ny:so,C=-1,R=a.length,D=n;for(n===a&&(a=ur(a)),c&&(D=St(n,Or(c)));++C<R;)for(var F=0,ae=a[C],re=c?c(ae):ae;(F=y(D,re,F,p))>-1;)D!==n&&$s.call(D,F,1),$s.call(n,F,1);return n}function d2(n,a){for(var c=n?a.length:0,p=c-1;c--;){var y=a[c];if(c==p||y!==C){var C=y;In(y)?$s.call(n,y,1):Cd(n,y)}}return n}function Ad(n,a){return n+Bs(Uf()*(a-n+1))}function Rk(n,a,c,p){for(var y=-1,C=Nt(Ds((a-n)/(c||1)),0),R=Y(C);C--;)R[p?C:++y]=n,n+=c;return R}function Md(n,a){var c="";if(!n||a<1||a>Me)return c;do a%2&&(c+=n),a=Bs(a/2),a&&(n+=n);while(a);return c}function Ye(n,a){return Ud(H2(n,a,pr),n+"")}function $k(n){return Zf(wo(n))}function Pk(n,a){var c=wo(n);return el(c,xi(a,0,c.length))}function pa(n,a,c,p){if(!At(n))return n;a=ei(a,n);for(var y=-1,C=a.length,R=C-1,D=n;D!=null&&++y<C;){var F=tn(a[y]),ae=c;if(F==="__proto__"||F==="constructor"||F==="prototype")return n;if(y!=R){var re=D[F];ae=p?p(re,F,D):o,ae===o&&(ae=At(re)?re:In(a[y+1])?[]:{})}da(D,F,ae),D=D[F]}return n}var u2=zs?function(n,a){return zs.set(n,a),n}:pr,Dk=Ps?function(n,a){return Ps(n,"toString",{configurable:!0,enumerable:!1,value:tu(a),writable:!0})}:pr;function Bk(n){return el(wo(n))}function Ur(n,a,c){var p=-1,y=n.length;a<0&&(a=-a>y?0:y+a),c=c>y?y:c,c<0&&(c+=y),y=a>c?0:c-a>>>0,a>>>=0;for(var C=Y(y);++p<y;)C[p]=n[p+a];return C}function zk(n,a){var c;return Jn(n,function(p,y,C){return c=a(p,y,C),!c}),!!c}function Vs(n,a,c){var p=0,y=n==null?p:n.length;if(typeof a=="number"&&a===a&&y<=ge){for(;p<y;){var C=p+y>>>1,R=n[C];R!==null&&!Lr(R)&&(c?R<=a:R<a)?p=C+1:y=C}return y}return Id(n,a,pr,c)}function Id(n,a,c,p){var y=0,C=n==null?0:n.length;if(C===0)return 0;a=c(a);for(var R=a!==a,D=a===null,F=Lr(a),ae=a===o;y<C;){var re=Bs((y+C)/2),he=c(n[re]),ye=he!==o,Ae=he===null,Te=he===he,We=Lr(he);if(R)var Le=p||Te;else ae?Le=Te&&(p||ye):D?Le=Te&&ye&&(p||!Ae):F?Le=Te&&ye&&!Ae&&(p||!We):Ae||We?Le=!1:Le=p?he<=a:he<a;Le?y=re+1:C=re}return Jt(C,be)}function h2(n,a){for(var c=-1,p=n.length,y=0,C=[];++c<p;){var R=n[c],D=a?a(R):R;if(!c||!rn(D,F)){var F=D;C[y++]=R===0?0:R}}return C}function f2(n){return typeof n=="number"?n:Lr(n)?V:+n}function Tr(n){if(typeof n=="string")return n;if(Ze(n))return St(n,Tr)+"";if(Lr(n))return Vf?Vf.call(n):"";var a=n+"";return a=="0"&&1/n==-1/0?"-0":a}function Qn(n,a,c){var p=-1,y=Ss,C=n.length,R=!0,D=[],F=D;if(c)R=!1,y=nd;else if(C>=l){var ae=a?null:Kk(n);if(ae)return As(ae);R=!1,y=ia,F=new Si}else F=a?[]:D;e:for(;++p<C;){var re=n[p],he=a?a(re):re;if(re=c||re!==0?re:0,R&&he===he){for(var ye=F.length;ye--;)if(F[ye]===he)continue e;a&&F.push(he),D.push(re)}else y(F,he,c)||(F!==D&&F.push(he),D.push(re))}return D}function Cd(n,a){a=ei(a,n);var c=-1,p=a.length;if(!p)return!0;for(;++c<p;){var y=tn(a[c]);if(y==="__proto__"&&!ct.call(n,"__proto__")||(y==="constructor"||y==="prototype")&&c<p-1)return!1}var C=F2(n,a);return C==null||delete C[tn(Vr(a))]}function p2(n,a,c,p){return pa(n,a,c(Ai(n,a)),p)}function qs(n,a,c,p){for(var y=n.length,C=p?y:-1;(p?C--:++C<y)&&a(n[C],C,n););return c?Ur(n,p?0:C,p?C+1:y):Ur(n,p?C+1:0,p?y:C)}function m2(n,a){var c=n;return c instanceof Qe&&(c=c.value()),id(a,function(p,y){return y.func.apply(y.thisArg,jn([p],y.args))},c)}function Od(n,a,c){var p=n.length;if(p<2)return p?Qn(n[0]):[];for(var y=-1,C=Y(p);++y<p;)for(var R=n[y],D=-1;++D<p;)D!=y&&(C[y]=ua(C[y]||R,n[D],a,c));return Qn(jt(C,1),a,c)}function g2(n,a,c){for(var p=-1,y=n.length,C=a.length,R={};++p<y;){var D=p<C?a[p]:o;c(R,n[p],D)}return R}function Td(n){return Tt(n)?n:[]}function Ld(n){return typeof n=="function"?n:pr}function ei(n,a){return Ze(n)?n:Fd(n,a)?[n]:V2(dt(n))}var Nk=Ye;function ti(n,a,c){var p=n.length;return c=c===o?p:c,!a&&c>=p?n:Ur(n,a,c)}var v2=Ay||function(n){return Wt.clearTimeout(n)};function b2(n,a){if(a)return n.slice();var c=n.length,p=Nf?Nf(c):new n.constructor(c);return n.copy(p),p}function Rd(n){var a=new n.constructor(n.byteLength);return new Ls(a).set(new Ls(n)),a}function Hk(n,a){var c=a?Rd(n.buffer):n.buffer;return new n.constructor(c,n.byteOffset,n.byteLength)}function Fk(n){var a=new n.constructor(n.source,ef.exec(n));return a.lastIndex=n.lastIndex,a}function Gk(n){return ca?ht(ca.call(n)):{}}function w2(n,a){var c=a?Rd(n.buffer):n.buffer;return new n.constructor(c,n.byteOffset,n.length)}function _2(n,a){if(n!==a){var c=n!==o,p=n===null,y=n===n,C=Lr(n),R=a!==o,D=a===null,F=a===a,ae=Lr(a);if(!D&&!ae&&!C&&n>a||C&&R&&F&&!D&&!ae||p&&R&&F||!c&&F||!y)return 1;if(!p&&!C&&!ae&&n<a||ae&&c&&y&&!p&&!C||D&&c&&y||!R&&y||!F)return-1}return 0}function Wk(n,a,c){for(var p=-1,y=n.criteria,C=a.criteria,R=y.length,D=c.length;++p<R;){var F=_2(y[p],C[p]);if(F)return p>=D?F:F*(c[p]=="desc"?-1:1)}return n.index-a.index}function y2(n,a,c,p){for(var y=-1,C=n.length,R=c.length,D=-1,F=a.length,ae=Nt(C-R,0),re=Y(F+ae),he=!p;++D<F;)re[D]=a[D];for(;++y<R;)(he||y<C)&&(re[c[y]]=n[y]);for(;ae--;)re[D++]=n[y++];return re}function k2(n,a,c,p){for(var y=-1,C=n.length,R=-1,D=c.length,F=-1,ae=a.length,re=Nt(C-D,0),he=Y(re+ae),ye=!p;++y<re;)he[y]=n[y];for(var Ae=y;++F<ae;)he[Ae+F]=a[F];for(;++R<D;)(ye||y<C)&&(he[Ae+c[R]]=n[y++]);return he}function ur(n,a){var c=-1,p=n.length;for(a||(a=Y(p));++c<p;)a[c]=n[c];return a}function hn(n,a,c,p){var y=!c;c||(c={});for(var C=-1,R=a.length;++C<R;){var D=a[C],F=p?p(c[D],n[D],D,c,n):o;F===o&&(F=n[D]),y?dn(c,D,F):da(c,D,F)}return c}function Uk(n,a){return hn(n,Hd(n),a)}function Vk(n,a){return hn(n,P2(n),a)}function Zs(n,a){return function(c,p){var y=Ze(c)?X_:fk,C=a?a():{};return y(c,n,$e(p,2),C)}}function mo(n){return Ye(function(a,c){var p=-1,y=c.length,C=y>1?c[y-1]:o,R=y>2?c[2]:o;for(C=n.length>3&&typeof C=="function"?(y--,C):o,R&&ir(c[0],c[1],R)&&(C=y<3?o:C,y=1),a=ht(a);++p<y;){var D=c[p];D&&n(a,D,p,C)}return a})}function E2(n,a){return function(c,p){if(c==null)return c;if(!hr(c))return n(c,p);for(var y=c.length,C=a?y:-1,R=ht(c);(a?C--:++C<y)&&p(R[C],C,R)!==!1;);return c}}function S2(n){return function(a,c,p){for(var y=-1,C=ht(a),R=p(a),D=R.length;D--;){var F=R[n?D:++y];if(c(C[F],F,C)===!1)break}return a}}function qk(n,a,c){var p=a&I,y=ma(n);function C(){return(this&&this!==Wt&&this instanceof C?y:n).apply(p?c:this,arguments)}return C}function x2(n){return function(a){a=dt(a);var c=lo(a)?Qr(a):o,p=c?c[0]:a.charAt(0),y=c?ti(c,1).join(""):a.slice(1);return p[n]()+y}}function go(n){return function(a){return id(Sp(Ep(a).replace(B_,"")),n,"")}}function ma(n){return function(){var a=arguments;switch(a.length){case 0:return new n;case 1:return new n(a[0]);case 2:return new n(a[0],a[1]);case 3:return new n(a[0],a[1],a[2]);case 4:return new n(a[0],a[1],a[2],a[3]);case 5:return new n(a[0],a[1],a[2],a[3],a[4]);case 6:return new n(a[0],a[1],a[2],a[3],a[4],a[5]);case 7:return new n(a[0],a[1],a[2],a[3],a[4],a[5],a[6])}var c=po(n.prototype),p=n.apply(c,a);return At(p)?p:c}}function Zk(n,a,c){var p=ma(n);function y(){for(var C=arguments.length,R=Y(C),D=C,F=vo(y);D--;)R[D]=arguments[D];var ae=C<3&&R[0]!==F&&R[C-1]!==F?[]:Kn(R,F);return C-=ae.length,C<c?O2(n,a,js,y.placeholder,o,R,ae,o,o,c-C):Ir(this&&this!==Wt&&this instanceof y?p:n,this,R)}return y}function A2(n){return function(a,c,p){var y=ht(a);if(!hr(a)){var C=$e(c,3);a=Ut(a),c=function(D){return C(y[D],D,y)}}var R=n(a,c,p);return R>-1?y[C?a[R]:R]:o}}function M2(n){return Mn(function(a){var c=a.length,p=c,y=Gr.prototype.thru;for(n&&a.reverse();p--;){var C=a[p];if(typeof C!="function")throw new Fr(h);if(y&&!R&&Js(C)=="wrapper")var R=new Gr([],!0)}for(p=R?p:c;++p<c;){C=a[p];var D=Js(C),F=D=="wrapper"?zd(C):o;F&&Gd(F[0])&&F[1]==424&&!F[4].length&&F[9]==1?R=R[Js(F[0])].apply(R,F[3]):R=C.length==1&&Gd(C)?R[D]():R.thru(C)}return function(){var ae=arguments,re=ae[0];if(R&&ae.length==1&&Ze(re))return R.plant(re).value();for(var he=0,ye=c?a[he].apply(this,ae):re;++he<c;)ye=a[he].call(this,ye);return ye}})}function js(n,a,c,p,y,C,R,D,F,ae){var re=a&G,he=a&I,ye=a&L,Ae=a&24,Te=a&xe,We=ye?o:ma(n);function Le(){for(var ft=arguments.length,et=Y(ft),or=ft;or--;)et[or]=arguments[or];if(Ae)var fn=vo(Le),ni=ay(et,fn);if(p&&(et=y2(et,p,y,Ae)),C&&(et=k2(et,C,R,Ae)),ft-=ni,Ae&&ft<ae){var Lt=Kn(et,fn);return O2(n,a,js,Le.placeholder,c,et,Lt,D,F,ae-ft)}var nn=he?c:this,Tn=ye?nn[n]:n;return ft=et.length,D?et=fE(et,D):Te&&ft>1&&et.reverse(),re&&F<ft&&(et.length=F),this&&this!==Wt&&this instanceof Le&&(Tn=We||ma(Tn)),Tn.apply(nn,et)}return Le}function I2(n,a){return function(c,p){return yk(c,n,a(p),{})}}function Ks(n,a){return function(c,p){var y;if(c===o&&p===o)return a;if(c!==o&&(y=c),p!==o){if(y===o)return p;typeof c=="string"||typeof p=="string"?(c=Tr(c),p=Tr(p)):(c=f2(c),p=f2(p)),y=n(c,p)}return y}}function $d(n){return Mn(function(a){return a=St(a,Or($e())),Ye(function(c){var p=this;return n(a,function(y){return Ir(y,p,c)})})})}function Ys(n,a){a=a===o?" ":Tr(a);var c=a.length;if(c<2)return c?Md(a,n):a;var p=Md(a,Ds(n/co(a)));return lo(a)?ti(Qr(p),0,n).join(""):p.slice(0,n)}function jk(n,a,c,p){var y=a&I,C=ma(n);function R(){for(var D=-1,F=arguments.length,ae=-1,re=p.length,he=Y(re+F),ye=this&&this!==Wt&&this instanceof R?C:n;++ae<re;)he[ae]=p[ae];for(;F--;)he[ae++]=arguments[++D];return Ir(ye,y?c:this,he)}return R}function C2(n){return function(a,c,p){return p&&typeof p!="number"&&ir(a,c,p)&&(c=p=o),a=On(a),c===o?(c=a,a=0):c=On(c),p=p===o?a<c?1:-1:On(p),Rk(a,c,p,n)}}function Xs(n){return function(a,c){return typeof a=="string"&&typeof c=="string"||(a=qr(a),c=qr(c)),n(a,c)}}function O2(n,a,c,p,y,C,R,D,F,ae){var re=a&B,he=re?R:o,ye=re?o:R,Ae=re?C:o,Te=re?o:C;a|=re?q:le,a&=~(re?le:q),a&$||(a&=-4);var We=[n,a,y,Ae,he,Te,ye,D,F,ae],Le=c.apply(o,We);return Gd(n)&&G2(Le,We),Le.placeholder=p,W2(Le,n,a)}function Pd(n){var a=zt[n];return function(c,p){if(c=qr(c),p=p==null?0:Jt(je(p),292),p&&Wf(c)){var y=(dt(c)+"e").split("e");return y=(dt(a(y[0]+"e"+(+y[1]+p)))+"e").split("e"),+(y[0]+"e"+(+y[1]-p))}return a(c)}}var Kk=ho&&1/As(new ho([,-0]))[1]==ue?function(n){return new ho(n)}:iu;function T2(n){return function(a){var c=Qt(a);return c==Z?ud(a):c==fe?fy(a):oy(a,n(a))}}function An(n,a,c,p,y,C,R,D){var F=a&L;if(!F&&typeof n!="function")throw new Fr(h);var ae=p?p.length:0;if(ae||(a&=-97,p=y=o),R=R===o?R:Nt(je(R),0),D=D===o?D:je(D),ae-=y?y.length:0,a&le){var re=p,he=y;p=y=o}var ye=F?o:zd(n),Ae=[n,a,c,p,y,re,he,C,R,D];if(ye&&dE(Ae,ye),n=Ae[0],a=Ae[1],c=Ae[2],p=Ae[3],y=Ae[4],D=Ae[9]=Ae[9]===o?F?0:n.length:Nt(Ae[9]-ae,0),!D&&a&24&&(a&=-25),!a||a==I)var Te=qk(n,a,c);else a==B||a==J?Te=Zk(n,a,D):(a==q||a==33)&&!y.length?Te=jk(n,a,c,p):Te=js.apply(o,Ae);return W2((ye?u2:G2)(Te,Ae),n,a)}function L2(n,a,c,p){return n===o||rn(n,uo[c])&&!ct.call(p,c)?a:n}function R2(n,a,c,p,y,C){return At(n)&&At(a)&&(C.set(a,n),Us(n,a,o,R2,C),C.delete(a)),n}function Yk(n){return ba(n)?o:n}function $2(n,a,c,p,y,C){var R=c&_,D=n.length,F=a.length;if(D!=F&&!(R&&F>D))return!1;var ae=C.get(n),re=C.get(a);if(ae&&re)return ae==a&&re==n;var he=-1,ye=!0,Ae=c&E?new Si:o;for(C.set(n,a),C.set(a,n);++he<D;){var Te=n[he],We=a[he];if(p)var Le=R?p(We,Te,he,a,n,C):p(Te,We,he,n,a,C);if(Le!==o){if(Le)continue;ye=!1;break}if(Ae){if(!od(a,function(ft,et){if(!ia(Ae,et)&&(Te===ft||y(Te,ft,c,p,C)))return Ae.push(et)})){ye=!1;break}}else if(!(Te===We||y(Te,We,c,p,C))){ye=!1;break}}return C.delete(n),C.delete(a),ye}function Xk(n,a,c,p,y,C,R){switch(c){case Nr:if(n.byteLength!=a.byteLength||n.byteOffset!=a.byteOffset)return!1;n=n.buffer,a=a.buffer;case Gt:return!(n.byteLength!=a.byteLength||!C(new Ls(n),new Ls(a)));case Et:case ut:case T:return rn(+n,+a);case Xt:return n.name==a.name&&n.message==a.message;case U:case ve:return n==a+"";case Z:var D=ud;case fe:var F=p&_;if(D||(D=As),n.size!=a.size&&!F)return!1;var ae=R.get(n);if(ae)return ae==a;p|=E,R.set(n,a);var re=$2(D(n),D(a),p,y,C,R);return R.delete(n),re;case pe:if(ca)return ca.call(n)==ca.call(a)}return!1}function Jk(n,a,c,p,y,C){var R=c&_,D=Dd(n),F=D.length;if(F!=Dd(a).length&&!R)return!1;for(var ae=F;ae--;){var re=D[ae];if(!(R?re in a:ct.call(a,re)))return!1}var he=C.get(n),ye=C.get(a);if(he&&ye)return he==a&&ye==n;var Ae=!0;C.set(n,a),C.set(a,n);for(var Te=R;++ae<F;){re=D[ae];var We=n[re],Le=a[re];if(p)var ft=R?p(Le,We,re,a,n,C):p(We,Le,re,n,a,C);if(!(ft===o?We===Le||y(We,Le,c,p,C):ft)){Ae=!1;break}Te||(Te=re=="constructor")}if(Ae&&!Te){var et=n.constructor,or=a.constructor;et!=or&&"constructor"in n&&"constructor"in a&&!(typeof et=="function"&&et instanceof et&&typeof or=="function"&&or instanceof or)&&(Ae=!1)}return C.delete(n),C.delete(a),Ae}function Mn(n){return Ud(H2(n,o,K2),n+"")}function Dd(n){return e2(n,Ut,Hd)}function Bd(n){return e2(n,fr,P2)}var zd=zs?function(n){return zs.get(n)}:iu;function Js(n){for(var a=n.name+"",c=fo[a],p=ct.call(fo,a)?c.length:0;p--;){var y=c[p],C=y.func;if(C==null||C==n)return y.name}return a}function vo(n){return(ct.call(M,"placeholder")?M:n).placeholder}function $e(){var n=M.iteratee||ru;return n=n===ru?n2:n,arguments.length?n(arguments[0],arguments[1]):n}function Qs(n,a){var c=n.__data__;return aE(a)?c[typeof a=="string"?"string":"hash"]:c.map}function Nd(n){for(var a=Ut(n),c=a.length;c--;){var p=a[c],y=n[p];a[c]=[p,y,z2(y)]}return a}function Mi(n,a){var c=dy(n,a);return r2(c)?c:o}function Qk(n){var a=ct.call(n,ki),c=n[ki];try{n[ki]=o;var p=!0}catch{}var y=Os.call(n);return p&&(a?n[ki]=c:delete n[ki]),y}var Hd=fd?function(n){return n==null?[]:(n=ht(n),Zn(fd(n),function(a){return Ff.call(n,a)}))}:ou,P2=fd?function(n){for(var a=[];n;)jn(a,Hd(n)),n=Rs(n);return a}:ou,Qt=nr;(pd&&Qt(new pd(new ArrayBuffer(1)))!=Nr||aa&&Qt(new aa)!=Z||md&&Qt(md.resolve())!=se||ho&&Qt(new ho)!=fe||sa&&Qt(new sa)!=nt)&&(Qt=function(n){var a=nr(n),c=a==N?n.constructor:o,p=c?Ii(c):"";if(p)switch(p){case Py:return Nr;case Dy:return Z;case By:return se;case zy:return fe;case Ny:return nt}return a});function eE(n,a,c){for(var p=-1,y=c.length;++p<y;){var C=c[p],R=C.size;switch(C.type){case"drop":n+=R;break;case"dropRight":a-=R;break;case"take":a=Jt(a,n+R);break;case"takeRight":n=Nt(n,a-R)}}return{start:n,end:a}}function tE(n){var a=n.match(g_);return a?a[1].split(v_):[]}function D2(n,a,c){a=ei(a,n);for(var p=-1,y=a.length,C=!1;++p<y;){var R=tn(a[p]);if(!(C=n!=null&&c(n,R)))break;n=n[R]}return C||++p!=y?C:(y=n==null?0:n.length,!!y&&al(y)&&In(R,y)&&(Ze(n)||Ci(n)))}function rE(n){var a=n.length,c=new n.constructor(a);return a&&typeof n[0]=="string"&&ct.call(n,"index")&&(c.index=n.index,c.input=n.input),c}function B2(n){return typeof n.constructor=="function"&&!ga(n)?po(Rs(n)):{}}function nE(n,a,c){var p=n.constructor;switch(a){case Gt:return Rd(n);case Et:case ut:return new p(+n);case Nr:return Hk(n,c);case dr:case En:case _t:case qn:case bi:case Mr:case oo:case ra:case na:return w2(n,c);case Z:return new p;case T:case ve:return new p(n);case U:return Fk(n);case fe:return new p;case pe:return Gk(n)}}function iE(n,a){var c=a.length;if(!c)return n;var p=c-1;return a[p]=(c>1?"& ":"")+a[p],a=a.join(c>2?", ":" "),n.replace(m_,`{
/* [wrapped with `+a+`] */
`)}function oE(n){return Ze(n)||Ci(n)||!!(Gf&&n&&n[Gf])}function In(n,a){var c=typeof n;return a=a??Me,!!a&&(c=="number"||c!="symbol"&&x_.test(n))&&n>-1&&n%1==0&&n<a}function ir(n,a,c){if(!At(c))return!1;var p=typeof a;return(p=="number"?hr(c)&&In(a,c.length):p=="string"&&a in c)?rn(c[a],n):!1}function Fd(n,a){if(Ze(n))return!1;var c=typeof n;return c=="number"||c=="symbol"||c=="boolean"||n==null||Lr(n)?!0:u_.test(n)||!d_.test(n)||a!=null&&n in ht(a)}function aE(n){var a=typeof n;return a=="string"||a=="number"||a=="symbol"||a=="boolean"?n!=="__proto__":n===null}function Gd(n){var a=Js(n),c=M[a];if(typeof c!="function"||!(a in Qe.prototype))return!1;if(n===c)return!0;var p=zd(c);return!!p&&n===p[0]}function sE(n){return!!zf&&zf in n}var lE=Is?Cn:au;function ga(n){var a=n&&n.constructor;return n===(typeof a=="function"&&a.prototype||uo)}function z2(n){return n===n&&!At(n)}function N2(n,a){return function(c){return c==null?!1:c[n]===a&&(a!==o||n in ht(c))}}function cE(n){var a=il(n,function(p){return c.size===b&&c.clear(),p}),c=a.cache;return a}function dE(n,a){var c=n[1],p=a[1],y=c|p,C=y<131,R=p==G&&c==B||p==G&&c==_e&&n[7].length<=a[8]||p==384&&a[7].length<=a[8]&&c==B;if(!(C||R))return n;p&I&&(n[2]=a[2],y|=c&I?0:$);var D=a[3];if(D){var F=n[3];n[3]=F?y2(F,D,a[4]):D,n[4]=F?Kn(n[3],k):a[4]}return D=a[5],D&&(F=n[5],n[5]=F?k2(F,D,a[6]):D,n[6]=F?Kn(n[5],k):a[6]),D=a[7],D&&(n[7]=D),p&G&&(n[8]=n[8]==null?a[8]:Jt(n[8],a[8])),n[9]==null&&(n[9]=a[9]),n[0]=a[0],n[1]=y,n}function uE(n){var a=[];if(n!=null)for(var c in ht(n))a.push(c);return a}function hE(n){return Os.call(n)}function H2(n,a,c){return a=Nt(a===o?n.length-1:a,0),function(){for(var p=arguments,y=-1,C=Nt(p.length-a,0),R=Y(C);++y<C;)R[y]=p[a+y];y=-1;for(var D=Y(a+1);++y<a;)D[y]=p[y];return D[a]=c(R),Ir(n,this,D)}}function F2(n,a){return a.length<2?n:Ai(n,Ur(a,0,-1))}function fE(n,a){for(var c=n.length,p=Jt(a.length,c),y=ur(n);p--;){var C=a[p];n[p]=In(C,c)?y[C]:o}return n}function Wd(n,a){if(!(a==="constructor"&&typeof n[a]=="function")&&a!="__proto__")return n[a]}var G2=U2(u2),va=Iy||function(n,a){return Wt.setTimeout(n,a)},Ud=U2(Dk);function W2(n,a,c){var p=a+"";return Ud(n,iE(p,pE(tE(p),c)))}function U2(n){var a=0,c=0;return function(){var p=Ly(),y=ne-(p-c);if(c=p,y>0){if(++a>=x)return arguments[0]}else a=0;return n.apply(o,arguments)}}function el(n,a){var c=-1,p=n.length,y=p-1;for(a=a===o?p:a;++c<a;){var C=Ad(c,y),R=n[C];n[C]=n[c],n[c]=R}return n.length=a,n}var V2=cE(function(n){var a=[];return n.charCodeAt(0)===46&&a.push(""),n.replace(h_,function(c,p,y,C){a.push(y?C.replace(w_,"$1"):p||c)}),a});function tn(n){if(typeof n=="string"||Lr(n))return n;var a=n+"";return a=="0"&&1/n==-1/0?"-0":a}function Ii(n){if(n!=null){try{return Cs.call(n)}catch{}try{return n+""}catch{}}return""}function pE(n,a){return Cr(wt,function(c){var p="_."+c[0];a&c[1]&&!Ss(n,p)&&n.push(p)}),n.sort()}function q2(n){if(n instanceof Qe)return n.clone();var a=new Gr(n.__wrapped__,n.__chain__);return a.__actions__=ur(n.__actions__),a.__index__=n.__index__,a.__values__=n.__values__,a}function mE(n,a,c){(c?ir(n,a,c):a===o)?a=1:a=Nt(je(a),0);var p=n==null?0:n.length;if(!p||a<1)return[];for(var y=0,C=0,R=Y(Ds(p/a));y<p;)R[C++]=Ur(n,y,y+=a);return R}function gE(n){for(var a=-1,c=n==null?0:n.length,p=0,y=[];++a<c;){var C=n[a];C&&(y[p++]=C)}return y}function vE(){var n=arguments.length;if(!n)return[];for(var a=Y(n-1),c=arguments[0],p=n;p--;)a[p-1]=arguments[p];return jn(Ze(c)?ur(c):[c],jt(a,1))}var bE=Ye(function(n,a){return Tt(n)?ua(n,jt(a,1,Tt,!0)):[]}),wE=Ye(function(n,a){var c=Vr(a);return Tt(c)&&(c=o),Tt(n)?ua(n,jt(a,1,Tt,!0),$e(c,2)):[]}),_E=Ye(function(n,a){var c=Vr(a);return Tt(c)&&(c=o),Tt(n)?ua(n,jt(a,1,Tt,!0),o,c):[]});function yE(n,a,c){var p=n==null?0:n.length;return p?(a=c||a===o?1:je(a),Ur(n,a<0?0:a,p)):[]}function kE(n,a,c){var p=n==null?0:n.length;return p?(a=c||a===o?1:je(a),a=p-a,Ur(n,0,a<0?0:a)):[]}function EE(n,a){return n&&n.length?qs(n,$e(a,3),!0,!0):[]}function SE(n,a){return n&&n.length?qs(n,$e(a,3),!0):[]}function xE(n,a,c,p){var y=n==null?0:n.length;return y?(c&&typeof c!="number"&&ir(n,a,c)&&(c=0,p=y),vk(n,a,c,p)):[]}function Z2(n,a,c){var p=n==null?0:n.length;if(!p)return-1;var y=c==null?0:je(c);return y<0&&(y=Nt(p+y,0)),xs(n,$e(a,3),y)}function j2(n,a,c){var p=n==null?0:n.length;if(!p)return-1;var y=p-1;return c!==o&&(y=je(c),y=c<0?Nt(p+y,0):Jt(y,p-1)),xs(n,$e(a,3),y,!0)}function K2(n){return n!=null&&n.length?jt(n,1):[]}function AE(n){return n!=null&&n.length?jt(n,ue):[]}function ME(n,a){return n!=null&&n.length?(a=a===o?1:je(a),jt(n,a)):[]}function IE(n){for(var a=-1,c=n==null?0:n.length,p={};++a<c;){var y=n[a];dn(p,y[0],y[1])}return p}function Y2(n){return n&&n.length?n[0]:o}function CE(n,a,c){var p=n==null?0:n.length;if(!p)return-1;var y=c==null?0:je(c);return y<0&&(y=Nt(p+y,0)),so(n,a,y)}function OE(n){return n!=null&&n.length?Ur(n,0,-1):[]}var TE=Ye(function(n){var a=St(n,Td);return a.length&&a[0]===n[0]?yd(a):[]}),LE=Ye(function(n){var a=Vr(n),c=St(n,Td);return a===Vr(c)?a=o:c.pop(),c.length&&c[0]===n[0]?yd(c,$e(a,2)):[]}),RE=Ye(function(n){var a=Vr(n),c=St(n,Td);return a=typeof a=="function"?a:o,a&&c.pop(),c.length&&c[0]===n[0]?yd(c,o,a):[]});function $E(n,a){return n==null?"":Oy.call(n,a)}function Vr(n){var a=n==null?0:n.length;return a?n[a-1]:o}function PE(n,a,c){var p=n==null?0:n.length;if(!p)return-1;var y=p;return c!==o&&(y=je(c),y=y<0?Nt(p+y,0):Jt(y,p-1)),a===a?my(n,a,y):xs(n,Of,y,!0)}function DE(n,a){return n&&n.length?s2(n,je(a)):o}var BE=Ye(X2);function X2(n,a){return n&&n.length&&a&&a.length?xd(n,a):n}function zE(n,a,c){return n&&n.length&&a&&a.length?xd(n,a,$e(c,2)):n}function NE(n,a,c){return n&&n.length&&a&&a.length?xd(n,a,o,c):n}var HE=Mn(function(n,a){var c=n==null?0:n.length,p=vd(n,a);return d2(n,St(a,function(y){return In(y,c)?+y:y}).sort(_2)),p});function FE(n,a){var c=[];if(!(n&&n.length))return c;var p=-1,y=[],C=n.length;for(a=$e(a,3);++p<C;){var R=n[p];a(R,p,n)&&(c.push(R),y.push(p))}return d2(n,y),c}function Vd(n){return n==null?n:$y.call(n)}function GE(n,a,c){var p=n==null?0:n.length;return p?(c&&typeof c!="number"&&ir(n,a,c)?(a=0,c=p):(a=a==null?0:je(a),c=c===o?p:je(c)),Ur(n,a,c)):[]}function WE(n,a){return Vs(n,a)}function UE(n,a,c){return Id(n,a,$e(c,2))}function VE(n,a){var c=n==null?0:n.length;if(c){var p=Vs(n,a);if(p<c&&rn(n[p],a))return p}return-1}function qE(n,a){return Vs(n,a,!0)}function ZE(n,a,c){return Id(n,a,$e(c,2),!0)}function jE(n,a){if(n!=null&&n.length){var c=Vs(n,a,!0)-1;if(rn(n[c],a))return c}return-1}function KE(n){return n&&n.length?h2(n):[]}function YE(n,a){return n&&n.length?h2(n,$e(a,2)):[]}function XE(n){var a=n==null?0:n.length;return a?Ur(n,1,a):[]}function JE(n,a,c){return n&&n.length?(a=c||a===o?1:je(a),Ur(n,0,a<0?0:a)):[]}function QE(n,a,c){var p=n==null?0:n.length;return p?(a=c||a===o?1:je(a),a=p-a,Ur(n,a<0?0:a,p)):[]}function eS(n,a){return n&&n.length?qs(n,$e(a,3),!1,!0):[]}function tS(n,a){return n&&n.length?qs(n,$e(a,3)):[]}var rS=Ye(function(n){return Qn(jt(n,1,Tt,!0))}),nS=Ye(function(n){var a=Vr(n);return Tt(a)&&(a=o),Qn(jt(n,1,Tt,!0),$e(a,2))}),iS=Ye(function(n){var a=Vr(n);return a=typeof a=="function"?a:o,Qn(jt(n,1,Tt,!0),o,a)});function oS(n){return n&&n.length?Qn(n):[]}function aS(n,a){return n&&n.length?Qn(n,$e(a,2)):[]}function sS(n,a){return a=typeof a=="function"?a:o,n&&n.length?Qn(n,o,a):[]}function qd(n){if(!(n&&n.length))return[];var a=0;return n=Zn(n,function(c){if(Tt(c))return a=Nt(c.length,a),!0}),cd(a,function(c){return St(n,ad(c))})}function J2(n,a){if(!(n&&n.length))return[];var c=qd(n);return a==null?c:St(c,function(p){return Ir(a,o,p)})}var lS=Ye(function(n,a){return Tt(n)?ua(n,a):[]}),cS=Ye(function(n){return Od(Zn(n,Tt))}),dS=Ye(function(n){var a=Vr(n);return Tt(a)&&(a=o),Od(Zn(n,Tt),$e(a,2))}),uS=Ye(function(n){var a=Vr(n);return a=typeof a=="function"?a:o,Od(Zn(n,Tt),o,a)}),hS=Ye(qd);function fS(n,a){return g2(n||[],a||[],da)}function pS(n,a){return g2(n||[],a||[],pa)}var mS=Ye(function(n){var a=n.length,c=a>1?n[a-1]:o;return c=typeof c=="function"?(n.pop(),c):o,J2(n,c)});function Q2(n){var a=M(n);return a.__chain__=!0,a}function gS(n,a){return a(n),n}function tl(n,a){return a(n)}var vS=Mn(function(n){var a=n.length,c=a?n[0]:0,p=this.__wrapped__,y=function(C){return vd(C,n)};return a>1||this.__actions__.length||!(p instanceof Qe)||!In(c)?this.thru(y):(p=p.slice(c,+c+(a?1:0)),p.__actions__.push({func:tl,args:[y],thisArg:o}),new Gr(p,this.__chain__).thru(function(C){return a&&!C.length&&C.push(o),C}))});function bS(){return Q2(this)}function wS(){return new Gr(this.value(),this.__chain__)}function _S(){this.__values__===o&&(this.__values__=fp(this.value()));var n=this.__index__>=this.__values__.length;return{done:n,value:n?o:this.__values__[this.__index__++]}}function yS(){return this}function kS(n){for(var a,c=this;c instanceof Hs;){var p=q2(c);p.__index__=0,p.__values__=o,a?y.__wrapped__=p:a=p;var y=p;c=c.__wrapped__}return y.__wrapped__=n,a}function ES(){var n=this.__wrapped__;if(n instanceof Qe){var a=n;return this.__actions__.length&&(a=new Qe(this)),a=a.reverse(),a.__actions__.push({func:tl,args:[Vd],thisArg:o}),new Gr(a,this.__chain__)}return this.thru(Vd)}function SS(){return m2(this.__wrapped__,this.__actions__)}var xS=Zs(function(n,a,c){ct.call(n,c)?++n[c]:dn(n,c,1)});function AS(n,a,c){var p=Ze(n)?If:gk;return c&&ir(n,a,c)&&(a=o),p(n,$e(a,3))}function MS(n,a){return(Ze(n)?Zn:Jf)(n,$e(a,3))}var IS=A2(Z2),CS=A2(j2);function OS(n,a){return jt(rl(n,a),1)}function TS(n,a){return jt(rl(n,a),ue)}function LS(n,a,c){return c=c===o?1:je(c),jt(rl(n,a),c)}function ep(n,a){return(Ze(n)?Cr:Jn)(n,$e(a,3))}function tp(n,a){return(Ze(n)?J_:Xf)(n,$e(a,3))}var RS=Zs(function(n,a,c){ct.call(n,c)?n[c].push(a):dn(n,c,[a])});function $S(n,a,c,p){n=hr(n)?n:wo(n),c=c&&!p?je(c):0;var y=n.length;return c<0&&(c=Nt(y+c,0)),sl(n)?c<=y&&n.indexOf(a,c)>-1:!!y&&so(n,a,c)>-1}var PS=Ye(function(n,a,c){var p=-1,y=typeof a=="function",C=hr(n)?Y(n.length):[];return Jn(n,function(R){C[++p]=y?Ir(a,R,c):ha(R,a,c)}),C}),DS=Zs(function(n,a,c){dn(n,c,a)});function rl(n,a){return(Ze(n)?St:i2)(n,$e(a,3))}function BS(n,a,c,p){return n==null?[]:(Ze(a)||(a=a==null?[]:[a]),c=p?o:c,Ze(c)||(c=c==null?[]:[c]),l2(n,a,c))}var zS=Zs(function(n,a,c){n[c?0:1].push(a)},function(){return[[],[]]});function NS(n,a,c){var p=Ze(n)?id:Lf,y=arguments.length<3;return p(n,$e(a,4),c,y,Jn)}function HS(n,a,c){var p=Ze(n)?Q_:Lf,y=arguments.length<3;return p(n,$e(a,4),c,y,Xf)}function FS(n,a){return(Ze(n)?Zn:Jf)(n,ol($e(a,3)))}function GS(n){return(Ze(n)?Zf:$k)(n)}function WS(n,a,c){return(c?ir(n,a,c):a===o)?a=1:a=je(a),(Ze(n)?uk:Pk)(n,a)}function US(n){return(Ze(n)?hk:Bk)(n)}function VS(n){if(n==null)return 0;if(hr(n))return sl(n)?co(n):n.length;var a=Qt(n);return a==Z||a==fe?n.size:Ed(n).length}function qS(n,a,c){var p=Ze(n)?od:zk;return c&&ir(n,a,c)&&(a=o),p(n,$e(a,3))}var ZS=Ye(function(n,a){if(n==null)return[];var c=a.length;return c>1&&ir(n,a[0],a[1])?a=[]:c>2&&ir(a[0],a[1],a[2])&&(a=[a[0]]),l2(n,jt(a,1),[])}),nl=My||function(){return Wt.Date.now()};function jS(n,a){if(typeof a!="function")throw new Fr(h);return n=je(n),function(){if(--n<1)return a.apply(this,arguments)}}function rp(n,a,c){return a=c?o:a,a=n&&a==null?n.length:a,An(n,G,o,o,o,o,a)}function np(n,a){var c;if(typeof a!="function")throw new Fr(h);return n=je(n),function(){return--n>0&&(c=a.apply(this,arguments)),n<=1&&(a=o),c}}var Zd=Ye(function(n,a,c){var p=I;if(c.length){var y=Kn(c,vo(Zd));p|=q}return An(n,p,a,c,y)}),ip=Ye(function(n,a,c){var p=3;if(c.length){var y=Kn(c,vo(ip));p|=q}return An(a,p,n,c,y)});function op(n,a,c){a=c?o:a;var p=An(n,B,o,o,o,o,o,a);return p.placeholder=op.placeholder,p}function ap(n,a,c){a=c?o:a;var p=An(n,J,o,o,o,o,o,a);return p.placeholder=ap.placeholder,p}function sp(n,a,c){var p,y,C,R,D,F,ae=0,re=!1,he=!1,ye=!0;if(typeof n!="function")throw new Fr(h);a=qr(a)||0,At(c)&&(re=!!c.leading,he="maxWait"in c,C=he?Nt(qr(c.maxWait)||0,a):C,ye="trailing"in c?!!c.trailing:ye);function Ae(Lt){var nn=p,Tn=y;return p=y=o,ae=Lt,R=n.apply(Tn,nn),R}function Te(Lt){return ae=Lt,D=va(ft,a),re?Ae(Lt):R}function We(Lt){var nn=Lt-F,Tn=Lt-ae,Mp=a-nn;return he?Jt(Mp,C-Tn):Mp}function Le(Lt){var nn=Lt-F,Tn=Lt-ae;return F===o||nn>=a||nn<0||he&&Tn>=C}function ft(){var Lt=nl();if(Le(Lt))return et(Lt);D=va(ft,We(Lt))}function et(Lt){return D=o,ye&&p?Ae(Lt):(p=y=o,R)}function or(){D!==o&&v2(D),ae=0,p=F=y=D=o}function fn(){return D===o?R:et(nl())}function ni(){var Lt=nl(),nn=Le(Lt);if(p=arguments,y=this,F=Lt,nn){if(D===o)return Te(F);if(he)return v2(D),D=va(ft,a),Ae(F)}return D===o&&(D=va(ft,a)),R}return ni.cancel=or,ni.flush=fn,ni}var KS=Ye(function(n,a){return Yf(n,1,a)}),YS=Ye(function(n,a,c){return Yf(n,qr(a)||0,c)});function XS(n){return An(n,xe)}function il(n,a){if(typeof n!="function"||a!=null&&typeof a!="function")throw new Fr(h);var c=function(){var p=arguments,y=a?a.apply(this,p):p[0],C=c.cache;if(C.has(y))return C.get(y);var R=n.apply(this,p);return c.cache=C.set(y,R)||C,R};return c.cache=new(il.Cache||xn),c}il.Cache=xn;function ol(n){if(typeof n!="function")throw new Fr(h);return function(){var a=arguments;switch(a.length){case 0:return!n.call(this);case 1:return!n.call(this,a[0]);case 2:return!n.call(this,a[0],a[1]);case 3:return!n.call(this,a[0],a[1],a[2])}return!n.apply(this,a)}}function JS(n){return np(2,n)}var QS=Nk(function(n,a){a=a.length==1&&Ze(a[0])?St(a[0],Or($e())):St(jt(a,1),Or($e()));var c=a.length;return Ye(function(p){for(var y=-1,C=Jt(p.length,c);++y<C;)p[y]=a[y].call(this,p[y]);return Ir(n,this,p)})}),jd=Ye(function(n,a){return An(n,q,o,a,Kn(a,vo(jd)))}),lp=Ye(function(n,a){return An(n,le,o,a,Kn(a,vo(lp)))}),ex=Mn(function(n,a){return An(n,_e,o,o,o,a)});function tx(n,a){if(typeof n!="function")throw new Fr(h);return a=a===o?a:je(a),Ye(n,a)}function rx(n,a){if(typeof n!="function")throw new Fr(h);return a=a==null?0:Nt(je(a),0),Ye(function(c){var p=c[a],y=ti(c,0,a);return p&&jn(y,p),Ir(n,this,y)})}function nx(n,a,c){var p=!0,y=!0;if(typeof n!="function")throw new Fr(h);return At(c)&&(p="leading"in c?!!c.leading:p,y="trailing"in c?!!c.trailing:y),sp(n,a,{leading:p,maxWait:a,trailing:y})}function ix(n){return rp(n,1)}function ox(n,a){return jd(Ld(a),n)}function ax(){if(!arguments.length)return[];var n=arguments[0];return Ze(n)?n:[n]}function sx(n){return Wr(n,S)}function lx(n,a){return a=typeof a=="function"?a:o,Wr(n,S,a)}function cx(n){return Wr(n,5)}function dx(n,a){return a=typeof a=="function"?a:o,Wr(n,5,a)}function ux(n,a){return a==null||Kf(n,a,Ut(a))}function rn(n,a){return n===a||n!==n&&a!==a}var hx=Xs(_d),fx=Xs(function(n,a){return n>=a}),Ci=t2((function(){return arguments})())?t2:function(n){return Mt(n)&&ct.call(n,"callee")&&!Ff.call(n,"callee")},Ze=Y.isArray,px=kf?Or(kf):kk;function hr(n){return n!=null&&al(n.length)&&!Cn(n)}function Tt(n){return Mt(n)&&hr(n)}function mx(n){return n===!0||n===!1||Mt(n)&&nr(n)==Et}var ri=Cy||au,gx=Ef?Or(Ef):Ek;function vx(n){return Mt(n)&&n.nodeType===1&&!ba(n)}function bx(n){if(n==null)return!0;if(hr(n)&&(Ze(n)||typeof n=="string"||typeof n.splice=="function"||ri(n)||bo(n)||Ci(n)))return!n.length;var a=Qt(n);if(a==Z||a==fe)return!n.size;if(ga(n))return!Ed(n).length;for(var c in n)if(ct.call(n,c))return!1;return!0}function wx(n,a){return fa(n,a)}function _x(n,a,c){c=typeof c=="function"?c:o;var p=c?c(n,a):o;return p===o?fa(n,a,o,c):!!p}function Kd(n){if(!Mt(n))return!1;var a=nr(n);return a==Xt||a==zr||typeof n.message=="string"&&typeof n.name=="string"&&!ba(n)}function yx(n){return typeof n=="number"&&Wf(n)}function Cn(n){if(!At(n))return!1;var a=nr(n);return a==w||a==ie||a==rt||a==ce}function cp(n){return typeof n=="number"&&n==je(n)}function al(n){return typeof n=="number"&&n>-1&&n%1==0&&n<=Me}function At(n){var a=typeof n;return n!=null&&(a=="object"||a=="function")}function Mt(n){return n!=null&&typeof n=="object"}var dp=Sf?Or(Sf):xk;function kx(n,a){return n===a||kd(n,a,Nd(a))}function Ex(n,a,c){return c=typeof c=="function"?c:o,kd(n,a,Nd(a),c)}function Sx(n){return up(n)&&n!=+n}function xx(n){if(lE(n))throw new Ge(u);return r2(n)}function Ax(n){return n===null}function Mx(n){return n==null}function up(n){return typeof n=="number"||Mt(n)&&nr(n)==T}function ba(n){if(!Mt(n)||nr(n)!=N)return!1;var a=Rs(n);if(a===null)return!0;var c=ct.call(a,"constructor")&&a.constructor;return typeof c=="function"&&c instanceof c&&Cs.call(c)==Ey}var Yd=xf?Or(xf):Ak;function Ix(n){return cp(n)&&n>=-Me&&n<=Me}var hp=Af?Or(Af):Mk;function sl(n){return typeof n=="string"||!Ze(n)&&Mt(n)&&nr(n)==ve}function Lr(n){return typeof n=="symbol"||Mt(n)&&nr(n)==pe}var bo=Mf?Or(Mf):Ik;function Cx(n){return n===o}function Ox(n){return Mt(n)&&Qt(n)==nt}function Tx(n){return Mt(n)&&nr(n)==Je}var Lx=Xs(Sd),Rx=Xs(function(n,a){return n<=a});function fp(n){if(!n)return[];if(hr(n))return sl(n)?Qr(n):ur(n);if(oa&&n[oa])return hy(n[oa]());var a=Qt(n);return(a==Z?ud:a==fe?As:wo)(n)}function On(n){return n?(n=qr(n),n===ue||n===-1/0?(n<0?-1:1)*j:n===n?n:0):n===0?n:0}function je(n){var a=On(n),c=a%1;return a===a?c?a-c:a:0}function pp(n){return n?xi(je(n),0,we):0}function qr(n){if(typeof n=="number")return n;if(Lr(n))return V;if(At(n)){var a=typeof n.valueOf=="function"?n.valueOf():n;n=At(a)?a+"":a}if(typeof n!="string")return n===0?n:+n;n=Rf(n);var c=k_.test(n);return c||S_.test(n)?K_(n.slice(2),c?2:8):y_.test(n)?V:+n}function mp(n){return hn(n,fr(n))}function $x(n){return n?xi(je(n),-Me,Me):n===0?n:0}function dt(n){return n==null?"":Tr(n)}var Px=mo(function(n,a){if(ga(a)||hr(a)){hn(a,Ut(a),n);return}for(var c in a)ct.call(a,c)&&da(n,c,a[c])}),gp=mo(function(n,a){hn(a,fr(a),n)}),vp=mo(function(n,a,c,p){hn(a,fr(a),n,p)}),Xd=mo(function(n,a,c,p){hn(a,Ut(a),n,p)}),Dx=Mn(vd);function Bx(n,a){var c=po(n);return a==null?c:jf(c,a)}var zx=Ye(function(n,a){n=ht(n);var c=-1,p=a.length,y=p>2?a[2]:o;for(y&&ir(a[0],a[1],y)&&(p=1);++c<p;)for(var C=a[c],R=fr(C),D=-1,F=R.length;++D<F;){var ae=R[D],re=n[ae];(re===o||rn(re,uo[ae])&&!ct.call(n,ae))&&(n[ae]=C[ae])}return n}),Nx=Ye(function(n){return n.push(o,R2),Ir(bp,o,n)});function Hx(n,a){return Cf(n,$e(a,3),un)}function Fx(n,a){return Cf(n,$e(a,3),wd)}function Gx(n,a){return n==null?n:bd(n,$e(a,3),fr)}function Wx(n,a){return n==null?n:Qf(n,$e(a,3),fr)}function Ux(n,a){return n&&un(n,$e(a,3))}function Vx(n,a){return n&&wd(n,$e(a,3))}function qx(n){return n==null?[]:Ws(n,Ut(n))}function Zx(n){return n==null?[]:Ws(n,fr(n))}function Jd(n,a,c){var p=n==null?o:Ai(n,a);return p===o?c:p}function jx(n,a){return n!=null&&D2(n,a,bk)}function Qd(n,a){return n!=null&&D2(n,a,wk)}var Kx=I2(function(n,a,c){a!=null&&typeof a.toString!="function"&&(a=Os.call(a)),n[a]=c},tu(pr)),Yx=I2(function(n,a,c){a!=null&&typeof a.toString!="function"&&(a=Os.call(a)),ct.call(n,a)?n[a].push(c):n[a]=[c]},$e),Xx=Ye(ha);function Ut(n){return hr(n)?qf(n):Ed(n)}function fr(n){return hr(n)?qf(n,!0):Ck(n)}function Jx(n,a){var c={};return a=$e(a,3),un(n,function(p,y,C){dn(c,a(p,y,C),p)}),c}function Qx(n,a){var c={};return a=$e(a,3),un(n,function(p,y,C){dn(c,y,a(p,y,C))}),c}var eA=mo(function(n,a,c){Us(n,a,c)}),bp=mo(function(n,a,c,p){Us(n,a,c,p)}),tA=Mn(function(n,a){var c={};if(n==null)return c;var p=!1;a=St(a,function(C){return C=ei(C,n),p||(p=C.length>1),C}),hn(n,Bd(n),c),p&&(c=Wr(c,7,Yk));for(var y=a.length;y--;)Cd(c,a[y]);return c});function rA(n,a){return wp(n,ol($e(a)))}var nA=Mn(function(n,a){return n==null?{}:Tk(n,a)});function wp(n,a){if(n==null)return{};var c=St(Bd(n),function(p){return[p]});return a=$e(a),c2(n,c,function(p,y){return a(p,y[0])})}function iA(n,a,c){a=ei(a,n);var p=-1,y=a.length;for(y||(y=1,n=o);++p<y;){var C=n==null?o:n[tn(a[p])];C===o&&(p=y,C=c),n=Cn(C)?C.call(n):C}return n}function oA(n,a,c){return n==null?n:pa(n,a,c)}function aA(n,a,c,p){return p=typeof p=="function"?p:o,n==null?n:pa(n,a,c,p)}var _p=T2(Ut),yp=T2(fr);function sA(n,a,c){var p=Ze(n),y=p||ri(n)||bo(n);if(a=$e(a,4),c==null){var C=n&&n.constructor;y?c=p?new C:[]:At(n)?c=Cn(C)?po(Rs(n)):{}:c={}}return(y?Cr:un)(n,function(R,D,F){return a(c,R,D,F)}),c}function lA(n,a){return n==null?!0:Cd(n,a)}function cA(n,a,c){return n==null?n:p2(n,a,Ld(c))}function dA(n,a,c,p){return p=typeof p=="function"?p:o,n==null?n:p2(n,a,Ld(c),p)}function wo(n){return n==null?[]:dd(n,Ut(n))}function uA(n){return n==null?[]:dd(n,fr(n))}function hA(n,a,c){return c===o&&(c=a,a=o),c!==o&&(c=qr(c),c=c===c?c:0),a!==o&&(a=qr(a),a=a===a?a:0),xi(qr(n),a,c)}function fA(n,a,c){return a=On(a),c===o?(c=a,a=0):c=On(c),n=qr(n),_k(n,a,c)}function pA(n,a,c){if(c&&typeof c!="boolean"&&ir(n,a,c)&&(a=c=o),c===o&&(typeof a=="boolean"?(c=a,a=o):typeof n=="boolean"&&(c=n,n=o)),n===o&&a===o?(n=0,a=1):(n=On(n),a===o?(a=n,n=0):a=On(a)),n>a){var p=n;n=a,a=p}if(c||n%1||a%1){var y=Uf();return Jt(n+y*(a-n+j_("1e-"+((y+"").length-1))),a)}return Ad(n,a)}var mA=go(function(n,a,c){return a=a.toLowerCase(),n+(c?kp(a):a)});function kp(n){return eu(dt(n).toLowerCase())}function Ep(n){return n=dt(n),n&&n.replace(A_,sy).replace(z_,"")}function gA(n,a,c){n=dt(n),a=Tr(a);var p=n.length;c=c===o?p:xi(je(c),0,p);var y=c;return c-=a.length,c>=0&&n.slice(c,y)==a}function vA(n){return n=dt(n),n&&s_.test(n)?n.replace(X1,ly):n}function bA(n){return n=dt(n),n&&f_.test(n)?n.replace(jc,"\\$&"):n}var wA=go(function(n,a,c){return n+(c?"-":"")+a.toLowerCase()}),_A=go(function(n,a,c){return n+(c?" ":"")+a.toLowerCase()}),yA=x2("toLowerCase");function kA(n,a,c){n=dt(n),a=je(a);var p=a?co(n):0;if(!a||p>=a)return n;var y=(a-p)/2;return Ys(Bs(y),c)+n+Ys(Ds(y),c)}function EA(n,a,c){n=dt(n),a=je(a);var p=a?co(n):0;return a&&p<a?n+Ys(a-p,c):n}function SA(n,a,c){n=dt(n),a=je(a);var p=a?co(n):0;return a&&p<a?Ys(a-p,c)+n:n}function xA(n,a,c){return c||a==null?a=0:a&&(a=+a),Ry(dt(n).replace(Kc,""),a||0)}function AA(n,a,c){return(c?ir(n,a,c):a===o)?a=1:a=je(a),Md(dt(n),a)}function MA(){var n=arguments,a=dt(n[0]);return n.length<3?a:a.replace(n[1],n[2])}var IA=go(function(n,a,c){return n+(c?"_":"")+a.toLowerCase()});function CA(n,a,c){return c&&typeof c!="number"&&ir(n,a,c)&&(a=c=o),c=c===o?we:c>>>0,c?(n=dt(n),n&&(typeof a=="string"||a!=null&&!Yd(a))&&(a=Tr(a),!a&&lo(n))?ti(Qr(n),0,c):n.split(a,c)):[]}var OA=go(function(n,a,c){return n+(c?" ":"")+eu(a)});function TA(n,a,c){return n=dt(n),c=c==null?0:xi(je(c),0,n.length),a=Tr(a),n.slice(c,c+a.length)==a}function LA(n,a,c){var p=M.templateSettings;c&&ir(n,a,c)&&(a=o),n=dt(n),a=Xd({},a,p,L2);var y=Xd({},a.imports,p.imports,L2),C=Ut(y),R=dd(y,C);Cr(C,function(Le){if(Q1.test(Le))throw new Ge(m)});var D,F,ae=0,re=a.interpolate||ys,he="__p += '",ye=hd((a.escape||ys).source+"|"+re.source+"|"+(re===J1?__:ys).source+"|"+(a.evaluate||ys).source+"|$","g"),Ae="//# sourceURL="+(ct.call(a,"sourceURL")?(a.sourceURL+"").replace(/\s/g," "):"lodash.templateSources["+ ++W_+"]")+`
`;n.replace(ye,function(Le,ft,et,or,fn,ni){return et||(et=or),he+=n.slice(ae,ni).replace(M_,cy),ft&&(D=!0,he+=`' +
__e(`+ft+`) +
'`),fn&&(F=!0,he+=`';
`+fn+`;
__p += '`),et&&(he+=`' +
((__t = (`+et+`)) == null ? '' : __t) +
'`),ae=ni+Le.length,Le}),he+=`';
`;var Te=ct.call(a,"variable")&&a.variable;if(!Te)he=`with (obj) {
`+he+`
}
`;else if(Q1.test(Te))throw new Ge(f);he=(F?he.replace(Zc,""):he).replace(_s,"$1").replace(wi,"$1;"),he="function("+(Te||"obj")+`) {
`+(Te?"":`obj || (obj = {});
`)+"var __t, __p = ''"+(D?", __e = _.escape":"")+(F?`, __j = Array.prototype.join;
function print() { __p += __j.call(arguments, '') }
`:`;
`)+he+`return __p
}`;var We=xp(function(){return st(C,Ae+"return "+he).apply(o,R)});if(We.source=he,Kd(We))throw We;return We}function RA(n){return dt(n).toLowerCase()}function $A(n){return dt(n).toUpperCase()}function PA(n,a,c){if(n=dt(n),n&&(c||a===o))return Rf(n);if(!n||!(a=Tr(a)))return n;var p=Qr(n),y=Qr(a);return ti(p,$f(p,y),Pf(p,y)+1).join("")}function DA(n,a,c){if(n=dt(n),n&&(c||a===o))return n.slice(0,Bf(n)+1);if(!n||!(a=Tr(a)))return n;var p=Qr(n);return ti(p,0,Pf(p,Qr(a))+1).join("")}function BA(n,a,c){if(n=dt(n),n&&(c||a===o))return n.replace(Kc,"");if(!n||!(a=Tr(a)))return n;var p=Qr(n);return ti(p,$f(p,Qr(a))).join("")}function zA(n,a){var c=P,p=ee;if(At(a)){var y="separator"in a?a.separator:y;c="length"in a?je(a.length):c,p="omission"in a?Tr(a.omission):p}n=dt(n);var C=n.length;if(lo(n)){var R=Qr(n);C=R.length}if(c>=C)return n;var D=c-co(p);if(D<1)return p;var F=R?ti(R,0,D).join(""):n.slice(0,D);if(y===o)return F+p;if(R&&(D+=F.length-D),Yd(y)){if(n.slice(D).search(y)){var ae,re=F;for(y.global||(y=hd(y.source,dt(ef.exec(y))+"g")),y.lastIndex=0;ae=y.exec(re);)var he=ae.index;F=F.slice(0,he===o?D:he)}}else if(n.indexOf(Tr(y),D)!=D){var ye=F.lastIndexOf(y);ye>-1&&(F=F.slice(0,ye))}return F+p}function NA(n){return n=dt(n),n&&a_.test(n)?n.replace(_i,gy):n}var HA=go(function(n,a,c){return n+(c?" ":"")+a.toUpperCase()}),eu=x2("toUpperCase");function Sp(n,a,c){return n=dt(n),a=c?o:a,a===o?uy(n)?wy(n):ry(n):n.match(a)||[]}var xp=Ye(function(n,a){try{return Ir(n,o,a)}catch(c){return Kd(c)?c:new Ge(c)}}),FA=Mn(function(n,a){return Cr(a,function(c){c=tn(c),dn(n,c,Zd(n[c],n))}),n});function GA(n){var a=n==null?0:n.length,c=$e();return n=a?St(n,function(p){if(typeof p[1]!="function")throw new Fr(h);return[c(p[0]),p[1]]}):[],Ye(function(p){for(var y=-1;++y<a;){var C=n[y];if(Ir(C[0],this,p))return Ir(C[1],this,p)}})}function WA(n){return mk(Wr(n,v))}function tu(n){return function(){return n}}function UA(n,a){return n==null||n!==n?a:n}var VA=M2(),qA=M2(!0);function pr(n){return n}function ru(n){return n2(typeof n=="function"?n:Wr(n,v))}function ZA(n){return o2(Wr(n,v))}function jA(n,a){return a2(n,Wr(a,v))}var KA=Ye(function(n,a){return function(c){return ha(c,n,a)}}),YA=Ye(function(n,a){return function(c){return ha(n,c,a)}});function nu(n,a,c){var p=Ut(a),y=Ws(a,p);c==null&&!(At(a)&&(y.length||!p.length))&&(c=a,a=n,n=this,y=Ws(a,Ut(a)));var C=!(At(c)&&"chain"in c)||!!c.chain,R=Cn(n);return Cr(y,function(D){var F=a[D];n[D]=F,R&&(n.prototype[D]=function(){var ae=this.__chain__;if(C||ae){var re=n(this.__wrapped__);return(re.__actions__=ur(this.__actions__)).push({func:F,args:arguments,thisArg:n}),re.__chain__=ae,re}return F.apply(n,jn([this.value()],arguments))})}),n}function XA(){return Wt._===this&&(Wt._=Sy),this}function iu(){}function JA(n){return n=je(n),Ye(function(a){return s2(a,n)})}var QA=$d(St),eM=$d(If),tM=$d(od);function Ap(n){return Fd(n)?ad(tn(n)):Lk(n)}function rM(n){return function(a){return n==null?o:Ai(n,a)}}var nM=C2(),iM=C2(!0);function ou(){return[]}function au(){return!1}function oM(){return{}}function aM(){return""}function sM(){return!0}function lM(n,a){if(n=je(n),n<1||n>Me)return[];var c=we,p=Jt(n,we);a=$e(a),n-=we;for(var y=cd(p,a);++c<n;)a(c);return y}function cM(n){return Ze(n)?St(n,tn):Lr(n)?[n]:ur(V2(dt(n)))}function dM(n){var a=++ky;return dt(n)+a}var uM=Ks(function(n,a){return n+a},0),hM=Pd("ceil"),fM=Ks(function(n,a){return n/a},1),pM=Pd("floor");function mM(n){return n&&n.length?Gs(n,pr,_d):o}function gM(n,a){return n&&n.length?Gs(n,$e(a,2),_d):o}function vM(n){return Tf(n,pr)}function bM(n,a){return Tf(n,$e(a,2))}function wM(n){return n&&n.length?Gs(n,pr,Sd):o}function _M(n,a){return n&&n.length?Gs(n,$e(a,2),Sd):o}var yM=Ks(function(n,a){return n*a},1),kM=Pd("round"),EM=Ks(function(n,a){return n-a},0);function SM(n){return n&&n.length?ld(n,pr):0}function xM(n,a){return n&&n.length?ld(n,$e(a,2)):0}return M.after=jS,M.ary=rp,M.assign=Px,M.assignIn=gp,M.assignInWith=vp,M.assignWith=Xd,M.at=Dx,M.before=np,M.bind=Zd,M.bindAll=FA,M.bindKey=ip,M.castArray=ax,M.chain=Q2,M.chunk=mE,M.compact=gE,M.concat=vE,M.cond=GA,M.conforms=WA,M.constant=tu,M.countBy=xS,M.create=Bx,M.curry=op,M.curryRight=ap,M.debounce=sp,M.defaults=zx,M.defaultsDeep=Nx,M.defer=KS,M.delay=YS,M.difference=bE,M.differenceBy=wE,M.differenceWith=_E,M.drop=yE,M.dropRight=kE,M.dropRightWhile=EE,M.dropWhile=SE,M.fill=xE,M.filter=MS,M.flatMap=OS,M.flatMapDeep=TS,M.flatMapDepth=LS,M.flatten=K2,M.flattenDeep=AE,M.flattenDepth=ME,M.flip=XS,M.flow=VA,M.flowRight=qA,M.fromPairs=IE,M.functions=qx,M.functionsIn=Zx,M.groupBy=RS,M.initial=OE,M.intersection=TE,M.intersectionBy=LE,M.intersectionWith=RE,M.invert=Kx,M.invertBy=Yx,M.invokeMap=PS,M.iteratee=ru,M.keyBy=DS,M.keys=Ut,M.keysIn=fr,M.map=rl,M.mapKeys=Jx,M.mapValues=Qx,M.matches=ZA,M.matchesProperty=jA,M.memoize=il,M.merge=eA,M.mergeWith=bp,M.method=KA,M.methodOf=YA,M.mixin=nu,M.negate=ol,M.nthArg=JA,M.omit=tA,M.omitBy=rA,M.once=JS,M.orderBy=BS,M.over=QA,M.overArgs=QS,M.overEvery=eM,M.overSome=tM,M.partial=jd,M.partialRight=lp,M.partition=zS,M.pick=nA,M.pickBy=wp,M.property=Ap,M.propertyOf=rM,M.pull=BE,M.pullAll=X2,M.pullAllBy=zE,M.pullAllWith=NE,M.pullAt=HE,M.range=nM,M.rangeRight=iM,M.rearg=ex,M.reject=FS,M.remove=FE,M.rest=tx,M.reverse=Vd,M.sampleSize=WS,M.set=oA,M.setWith=aA,M.shuffle=US,M.slice=GE,M.sortBy=ZS,M.sortedUniq=KE,M.sortedUniqBy=YE,M.split=CA,M.spread=rx,M.tail=XE,M.take=JE,M.takeRight=QE,M.takeRightWhile=eS,M.takeWhile=tS,M.tap=gS,M.throttle=nx,M.thru=tl,M.toArray=fp,M.toPairs=_p,M.toPairsIn=yp,M.toPath=cM,M.toPlainObject=mp,M.transform=sA,M.unary=ix,M.union=rS,M.unionBy=nS,M.unionWith=iS,M.uniq=oS,M.uniqBy=aS,M.uniqWith=sS,M.unset=lA,M.unzip=qd,M.unzipWith=J2,M.update=cA,M.updateWith=dA,M.values=wo,M.valuesIn=uA,M.without=lS,M.words=Sp,M.wrap=ox,M.xor=cS,M.xorBy=dS,M.xorWith=uS,M.zip=hS,M.zipObject=fS,M.zipObjectDeep=pS,M.zipWith=mS,M.entries=_p,M.entriesIn=yp,M.extend=gp,M.extendWith=vp,nu(M,M),M.add=uM,M.attempt=xp,M.camelCase=mA,M.capitalize=kp,M.ceil=hM,M.clamp=hA,M.clone=sx,M.cloneDeep=cx,M.cloneDeepWith=dx,M.cloneWith=lx,M.conformsTo=ux,M.deburr=Ep,M.defaultTo=UA,M.divide=fM,M.endsWith=gA,M.eq=rn,M.escape=vA,M.escapeRegExp=bA,M.every=AS,M.find=IS,M.findIndex=Z2,M.findKey=Hx,M.findLast=CS,M.findLastIndex=j2,M.findLastKey=Fx,M.floor=pM,M.forEach=ep,M.forEachRight=tp,M.forIn=Gx,M.forInRight=Wx,M.forOwn=Ux,M.forOwnRight=Vx,M.get=Jd,M.gt=hx,M.gte=fx,M.has=jx,M.hasIn=Qd,M.head=Y2,M.identity=pr,M.includes=$S,M.indexOf=CE,M.inRange=fA,M.invoke=Xx,M.isArguments=Ci,M.isArray=Ze,M.isArrayBuffer=px,M.isArrayLike=hr,M.isArrayLikeObject=Tt,M.isBoolean=mx,M.isBuffer=ri,M.isDate=gx,M.isElement=vx,M.isEmpty=bx,M.isEqual=wx,M.isEqualWith=_x,M.isError=Kd,M.isFinite=yx,M.isFunction=Cn,M.isInteger=cp,M.isLength=al,M.isMap=dp,M.isMatch=kx,M.isMatchWith=Ex,M.isNaN=Sx,M.isNative=xx,M.isNil=Mx,M.isNull=Ax,M.isNumber=up,M.isObject=At,M.isObjectLike=Mt,M.isPlainObject=ba,M.isRegExp=Yd,M.isSafeInteger=Ix,M.isSet=hp,M.isString=sl,M.isSymbol=Lr,M.isTypedArray=bo,M.isUndefined=Cx,M.isWeakMap=Ox,M.isWeakSet=Tx,M.join=$E,M.kebabCase=wA,M.last=Vr,M.lastIndexOf=PE,M.lowerCase=_A,M.lowerFirst=yA,M.lt=Lx,M.lte=Rx,M.max=mM,M.maxBy=gM,M.mean=vM,M.meanBy=bM,M.min=wM,M.minBy=_M,M.stubArray=ou,M.stubFalse=au,M.stubObject=oM,M.stubString=aM,M.stubTrue=sM,M.multiply=yM,M.nth=DE,M.noConflict=XA,M.noop=iu,M.now=nl,M.pad=kA,M.padEnd=EA,M.padStart=SA,M.parseInt=xA,M.random=pA,M.reduce=NS,M.reduceRight=HS,M.repeat=AA,M.replace=MA,M.result=iA,M.round=kM,M.runInContext=H,M.sample=GS,M.size=VS,M.snakeCase=IA,M.some=qS,M.sortedIndex=WE,M.sortedIndexBy=UE,M.sortedIndexOf=VE,M.sortedLastIndex=qE,M.sortedLastIndexBy=ZE,M.sortedLastIndexOf=jE,M.startCase=OA,M.startsWith=TA,M.subtract=EM,M.sum=SM,M.sumBy=xM,M.template=LA,M.times=lM,M.toFinite=On,M.toInteger=je,M.toLength=pp,M.toLower=RA,M.toNumber=qr,M.toSafeInteger=$x,M.toString=dt,M.toUpper=$A,M.trim=PA,M.trimEnd=DA,M.trimStart=BA,M.truncate=zA,M.unescape=NA,M.uniqueId=dM,M.upperCase=HA,M.upperFirst=eu,M.each=ep,M.eachRight=tp,M.first=Y2,nu(M,(function(){var n={};return un(M,function(a,c){ct.call(M.prototype,c)||(n[c]=a)}),n})(),{chain:!1}),M.VERSION=s,Cr(["bind","bindKey","curry","curryRight","partial","partialRight"],function(n){M[n].placeholder=M}),Cr(["drop","take"],function(n,a){Qe.prototype[n]=function(c){c=c===o?1:Nt(je(c),0);var p=this.__filtered__&&!a?new Qe(this):this.clone();return p.__filtered__?p.__takeCount__=Jt(c,p.__takeCount__):p.__views__.push({size:Jt(c,we),type:n+(p.__dir__<0?"Right":"")}),p},Qe.prototype[n+"Right"]=function(c){return this.reverse()[n](c).reverse()}}),Cr(["filter","map","takeWhile"],function(n,a){var c=a+1,p=c==De||c==Be;Qe.prototype[n]=function(y){var C=this.clone();return C.__iteratees__.push({iteratee:$e(y,3),type:c}),C.__filtered__=C.__filtered__||p,C}}),Cr(["head","last"],function(n,a){var c="take"+(a?"Right":"");Qe.prototype[n]=function(){return this[c](1).value()[0]}}),Cr(["initial","tail"],function(n,a){var c="drop"+(a?"":"Right");Qe.prototype[n]=function(){return this.__filtered__?new Qe(this):this[c](1)}}),Qe.prototype.compact=function(){return this.filter(pr)},Qe.prototype.find=function(n){return this.filter(n).head()},Qe.prototype.findLast=function(n){return this.reverse().find(n)},Qe.prototype.invokeMap=Ye(function(n,a){return typeof n=="function"?new Qe(this):this.map(function(c){return ha(c,n,a)})}),Qe.prototype.reject=function(n){return this.filter(ol($e(n)))},Qe.prototype.slice=function(n,a){n=je(n);var c=this;return c.__filtered__&&(n>0||a<0)?new Qe(c):(n<0?c=c.takeRight(-n):n&&(c=c.drop(n)),a!==o&&(a=je(a),c=a<0?c.dropRight(-a):c.take(a-n)),c)},Qe.prototype.takeRightWhile=function(n){return this.reverse().takeWhile(n).reverse()},Qe.prototype.toArray=function(){return this.take(we)},un(Qe.prototype,function(n,a){var c=/^(?:filter|find|map|reject)|While$/.test(a),p=/^(?:head|last)$/.test(a),y=M[p?"take"+(a=="last"?"Right":""):a],C=p||/^find/.test(a);y&&(M.prototype[a]=function(){var R=this.__wrapped__,D=p?[1]:arguments,F=R instanceof Qe,ae=D[0],re=F||Ze(R),he=function(ft){var et=y.apply(M,jn([ft],D));return p&&ye?et[0]:et};re&&c&&typeof ae=="function"&&ae.length!=1&&(F=re=!1);var ye=this.__chain__,Ae=!!this.__actions__.length,Te=C&&!ye,We=F&&!Ae;if(!C&&re){R=We?R:new Qe(this);var Le=n.apply(R,D);return Le.__actions__.push({func:tl,args:[he],thisArg:o}),new Gr(Le,ye)}return Te&&We?n.apply(this,D):(Le=this.thru(he),Te?p?Le.value()[0]:Le.value():Le)})}),Cr(["pop","push","shift","sort","splice","unshift"],function(n){var a=Ms[n],c=/^(?:push|sort|unshift)$/.test(n)?"tap":"thru",p=/^(?:pop|shift)$/.test(n);M.prototype[n]=function(){var y=arguments;if(p&&!this.__chain__){var C=this.value();return a.apply(Ze(C)?C:[],y)}return this[c](function(R){return a.apply(Ze(R)?R:[],y)})}}),un(Qe.prototype,function(n,a){var c=M[a];if(c){var p=c.name+"";ct.call(fo,p)||(fo[p]=[]),fo[p].push({name:a,func:c})}}),fo[js(o,L).name]=[{name:"wrapper",func:o}],Qe.prototype.clone=Hy,Qe.prototype.reverse=Fy,Qe.prototype.value=Gy,M.prototype.at=vS,M.prototype.chain=bS,M.prototype.commit=wS,M.prototype.next=_S,M.prototype.plant=kS,M.prototype.reverse=ES,M.prototype.toJSON=M.prototype.valueOf=M.prototype.value=SS,M.prototype.first=M.prototype.head,oa&&(M.prototype[oa]=yS),M})();typeof i=="function"&&typeof i.amd=="object"&&i.amd?(Wt._=Yn,i(function(){return Yn})):yi?((yi.exports=Yn)._=Yn,td._=Yn):Wt._=Yn}).call(r)})),Ce=ll(Qp(),1);function ul(t){return Ce.default.isEmpty(t)||Ce.default.isNil(t)}function Rr(t){return ul(t)||t===!1||t===0}function em(t,e=document.body){return new Promise(r=>{const i=document.querySelector(t);if(i){r(i);return}const o=new MutationObserver(()=>{const s=document.querySelector(t);s&&(r(s),o.disconnect())});o.observe(e,{childList:!0,subtree:!0,attributes:!0})})}function hl(t,e=250){return new Promise(r=>{const i=setInterval(()=>{t()&&(clearInterval(i),r(!0))},e)})}function tm(t,e,r=document.body){return new Promise(i=>{const o=r.querySelector(t);if(o?.getAttribute(e)){i(o.getAttribute(e)??"");return}const s=new MutationObserver(()=>{const l=r.querySelector(t);l?.getAttribute(e)&&(i(l.getAttribute(e)??""),s.disconnect())});s.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[e]})})}function rm(t,e=document.body){return new Promise(r=>{if(!Rr(unsafeWindow[t])){r(unsafeWindow[t]);return}const i=new MutationObserver(()=>{Rr(unsafeWindow[t])||(r(unsafeWindow[t]),i.disconnect())});i.observe(e,{childList:!0,subtree:!0,attributes:!0})})}async function nm(t,e=5e3){const r=new Promise((i,o)=>{setTimeout(()=>o(new Error(`Timeout after ${e} ms`)),e)});return Promise.race([t,r])}async function _o(t,e,r,i){if(t!==void 0){Se(r);const o=await e(t);Se(i,o)}}async function im(t){await _o(t.waitAttr,e=>tm(e?.[0],e?.[1]),`Waiting for Attribute ${t.waitAttr?.[1]} of ${t.waitAttr?.[0]}`,`Found Attribute ${t.waitAttr?.[1]} of ${t.waitAttr?.[0]} =`),await _o(t.waitEle,em,`Waiting for Element ${t.waitEle}`,"Found Element"),await _o(t.waitVar,rm,`Waiting for Variable ${t.waitVar}`,"Found Variable"),await _o(t.waitFunc,hl,`Waiting to pass Function check ${t.waitFunc}`,"Found Function check"),await _o(t.waitTime,e=>new Promise(r=>setTimeout(r,e)),`Waiting for ${t.waitTime} milliseconds`,"Continuing after timer")}var ar=[],yo=0,ii=null,fl=4,ka=globalThis.nanostoresGlobal||={epoch:0},om=()=>{let t,e;for(;yo<ar.length;){e=yo,yo+=fl;let r=ii?.get(ar[e]);if(r){if(!r.has(ar[e+1]))continue;r.clear()}try{ar[e](ar[e+1].value,ar[e+2],ar[e+3])}catch(i){t=i}}if(ar.length=yo=0,t)throw t},gu=t=>{let e=[],r={eq:Object.is,get(){return r.lc||r.listen(()=>{})(),r.value},init:t,lc:0,listen(i){return r.lc=e.push(i),()=>{ii?.get(i)?.delete(r);for(let s=yo;s<ar.length;)ar[s]===i&&ar[s+1]===r?ar.splice(s,fl):s+=fl;let o=e.indexOf(i);~o&&(e.splice(o,1),--r.lc||r.off())}},notify(i,o){ka.epoch++;let s=!ar.length&&!ii;for(let l of e){if(ii){let u=ii.get(l);if(u||ii.set(l,u=new Set),u.has(r))continue;u.add(r)}ar.push(l,r,i,ii?void 0:o)}s&&om()},off(){},set(i){let o=r.value;r.eq(o,i)||(r.value=i,r.notify(o))},subscribe(i){let o=r.listen(i);return i(r.value),o},value:t};return r},am=5,Ea=6,Sa=10,sm=(t,e,r,i)=>(t.events=t.events||{},t.events[r+Sa]||(t.events[r+Sa]=i(o=>{t.events[r].reduceRight((s,l)=>(l(s),s),{shared:{},...o})})),t.events[r]=t.events[r]||[],t.events[r].push(e),()=>{let o=t.events[r],s=o.indexOf(e);~s&&(o.splice(s,1),o.length||(t.events[r+Sa](),delete t.events[r+Sa]))}),lm=1e3,cm=(t,e)=>sm(t,i=>{let o=e(i);o&&t.events[Ea].push(o)},am,i=>{let o=t.listen;t.listen=(...l)=>(!t.lc&&!t.active&&(t.active=!0,i()),o(...l));let s=t.off;return t.events[Ea]=[],t.off=()=>{s(),setTimeout(()=>{if(t.active&&!t.lc){t.active=!1;for(let l of t.events[Ea])l();t.events[Ea]=[]}},lm)},()=>{t.listen=o,t.off=s}}),dm=(t,e,r)=>{Array.isArray(t)||(t=[t]);let i,o,s=()=>{if(o===ka.epoch)return;o=ka.epoch;let m=t.map(g=>g.get());if(!i?.every((g,b)=>t[b].eq(g,m[b]))){i=m;let g=e(...m);g&&g.then&&g.t?g.then(b=>{i===m&&l.set(b)}):(l.set(g),o=ka.epoch)}},l=gu(),u=l.get;l.get=()=>(s(),u());let h,f=r?()=>{clearTimeout(h),h=setTimeout(s)}:s;return cm(l,()=>{let m=t.map(g=>g.listen(f));return s(),()=>{for(let g of m)g()}}),l},um=(t,e)=>dm(t,e),vu=(t={})=>{let e=gu(t);return e.eqKey=Object.is,e.setKey=function(r,i){let o=e.value;typeof i>"u"&&r in e.value?(e.value={...e.value},delete e.value[r],e.notify(o,r)):e.eqKey(e.value[r],i,r)||(e.value={...e.value,[r]:i},e.notify(o,r))},e},pl=globalThis,bu=t=>t,xa=pl.trustedTypes,wu=xa?xa.createPolicy("lit-html",{createHTML:t=>t}):void 0,ml="$lit$",mn=`lit$${Math.random().toFixed(9).slice(2)}$`,gl="?"+mn,hm=`<${gl}>`,oi=document,ko=()=>oi.createComment(""),Eo=t=>t===null||typeof t!="object"&&typeof t!="function",vl=Array.isArray,_u=t=>vl(t)||typeof t?.[Symbol.iterator]=="function",bl=`[ 	
\f\r]`,So=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,yu=/-->/g,ku=/>/g,ai=RegExp(`>|${bl}(?:([^\\s"'>=/]+)(${bl}*=${bl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Eu=/'/g,Su=/"/g,xu=/^(?:script|style|textarea|title)$/i,wl=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),oe=wl(1),IM=wl(2),CM=wl(3),gn=Symbol.for("lit-noChange"),Ue=Symbol.for("lit-nothing"),Au=new WeakMap,si=oi.createTreeWalker(oi,129);function Mu(t,e){if(!vl(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return wu!==void 0?wu.createHTML(e):e}var Iu=(t,e)=>{const r=t.length-1,i=[];let o,s=e===2?"<svg>":e===3?"<math>":"",l=So;for(let u=0;u<r;u++){const h=t[u];let f,m,g=-1,b=0;for(;b<h.length&&(l.lastIndex=b,m=l.exec(h),m!==null);)b=l.lastIndex,l===So?m[1]==="!--"?l=yu:m[1]!==void 0?l=ku:m[2]!==void 0?(xu.test(m[2])&&(o=RegExp("</"+m[2],"g")),l=ai):m[3]!==void 0&&(l=ai):l===ai?m[0]===">"?(l=o??So,g=-1):m[1]===void 0?g=-2:(g=l.lastIndex-m[2].length,f=m[1],l=m[3]===void 0?ai:m[3]==='"'?Su:Eu):l===Su||l===Eu?l=ai:l===yu||l===ku?l=So:(l=ai,o=void 0);const k=l===ai&&t[u+1].startsWith("/>")?" ":"";s+=l===So?h+hm:g>=0?(i.push(f),h.slice(0,g)+ml+h.slice(g)+mn+k):h+mn+(g===-2?u:k)}return[Mu(t,s+(t[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},_l=class Ip{constructor({strings:e,_$litType$:r},i){let o;this.parts=[];let s=0,l=0;const u=e.length-1,h=this.parts,[f,m]=Iu(e,r);if(this.el=Ip.createElement(f,i),si.currentNode=this.el.content,r===2||r===3){const g=this.el.content.firstChild;g.replaceWith(...g.childNodes)}for(;(o=si.nextNode())!==null&&h.length<u;){if(o.nodeType===1){if(o.hasAttributes())for(const g of o.getAttributeNames())if(g.endsWith(ml)){const b=m[l++],k=o.getAttribute(g).split(mn),v=/([.?@])?(.*)/.exec(b);h.push({type:1,index:s,name:v[2],strings:k,ctor:v[1]==="."?Ou:v[1]==="?"?Tu:v[1]==="@"?Lu:xo}),o.removeAttribute(g)}else g.startsWith(mn)&&(h.push({type:6,index:s}),o.removeAttribute(g));if(xu.test(o.tagName)){const g=o.textContent.split(mn),b=g.length-1;if(b>0){o.textContent=xa?xa.emptyScript:"";for(let k=0;k<b;k++)o.append(g[k],ko()),si.nextNode(),h.push({type:2,index:++s});o.append(g[b],ko())}}}else if(o.nodeType===8)if(o.data===gl)h.push({type:2,index:s});else{let g=-1;for(;(g=o.data.indexOf(mn,g+1))!==-1;)h.push({type:7,index:s}),g+=mn.length-1}s++}}static createElement(e,r){const i=oi.createElement("template");return i.innerHTML=e,i}};function li(t,e,r=t,i){if(e===gn)return e;let o=i!==void 0?r._$Co?.[i]:r._$Cl;const s=Eo(e)?void 0:e._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),s===void 0?o=void 0:(o=new s(t),o._$AT(t,r,i)),i!==void 0?(r._$Co??=[])[i]=o:r._$Cl=o),o!==void 0&&(e=li(t,o._$AS(t,e.values),o,i)),e}var Cu=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??oi).importNode(e,!0);si.currentNode=i;let o=si.nextNode(),s=0,l=0,u=r[0];for(;u!==void 0;){if(s===u.index){let h;u.type===2?h=new Aa(o,o.nextSibling,this,t):u.type===1?h=new u.ctor(o,u.name,u.strings,this,t):u.type===6&&(h=new Ru(o,this,t)),this._$AV.push(h),u=r[++l]}s!==u?.index&&(o=si.nextNode(),s++)}return si.currentNode=oi,i}p(t){let e=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},Aa=class Cp{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,i,o){this.type=2,this._$AH=Ue,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=li(this,e,r),Eo(e)?e===Ue||e==null||e===""?(this._$AH!==Ue&&this._$AR(),this._$AH=Ue):e!==this._$AH&&e!==gn&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):_u(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Ue&&Eo(this._$AH)?this._$AA.nextSibling.data=e:this.T(oi.createTextNode(e)),this._$AH=e}$(e){const{values:r,_$litType$:i}=e,o=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=_l.createElement(Mu(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(r);else{const s=new Cu(o,this),l=s.u(this.options);s.p(r),this.T(l),this._$AH=s}}_$AC(e){let r=Au.get(e.strings);return r===void 0&&Au.set(e.strings,r=new _l(e)),r}k(e){vl(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let i,o=0;for(const s of e)o===r.length?r.push(i=new Cp(this.O(ko()),this.O(ko()),this,this.options)):i=r[o],i._$AI(s),o++;o<r.length&&(this._$AR(i&&i._$AB.nextSibling,o),r.length=o)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){const i=bu(e).nextSibling;bu(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},xo=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,o){this.type=1,this._$AH=Ue,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=Ue}_$AI(t,e=this,r,i){const o=this.strings;let s=!1;if(o===void 0)t=li(this,t,e,0),s=!Eo(t)||t!==this._$AH&&t!==gn,s&&(this._$AH=t);else{const l=t;let u,h;for(t=o[0],u=0;u<o.length-1;u++)h=li(this,l[r+u],e,u),h===gn&&(h=this._$AH[u]),s||=!Eo(h)||h!==this._$AH[u],h===Ue?t=Ue:t!==Ue&&(t+=(h??"")+o[u+1]),this._$AH[u]=h}s&&!i&&this.j(t)}j(t){t===Ue?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ou=class extends xo{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ue?void 0:t}},Tu=class extends xo{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ue)}},Lu=class extends xo{constructor(t,e,r,i,o){super(t,e,r,i,o),this.type=5}_$AI(t,e=this){if((t=li(this,t,e,0)??Ue)===gn)return;const r=this._$AH,i=t===Ue&&r!==Ue||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,o=t!==Ue&&(r===Ue||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Ru=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){li(this,t)}},fm={M:ml,P:mn,A:gl,C:1,L:Iu,R:Cu,D:_u,V:li,I:Aa,H:xo,N:Tu,U:Lu,B:Ou,F:Ru};(0,pl.litHtmlPolyfillSupport)?.(_l,Aa),(pl.litHtmlVersions??=[]).push("3.3.3");var pm=(t,e,r)=>{const i=r?.renderBefore??e;let o=i._$litPart$;if(o===void 0){const s=r?.renderBefore??null;i._$litPart$=o=new Aa(e.insertBefore(ko(),s),s,void 0,r??{})}return o._$AI(t),o},{I:mm}=fm,$u=t=>t,OM=t=>t===null||typeof t!="object"&&typeof t!="function",TM={HTML:1,SVG:2,MATHML:3},LM=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e,RM=t=>t?._$litType$?.h!=null,$M=t=>t?._$litDirective$!==void 0,PM=t=>t?._$litDirective$,gm=t=>t.strings===void 0,Pu=()=>document.createComment(""),DM=(t,e,r)=>{const i=t._$AA.parentNode,o=e===void 0?t._$AB:e._$AA;if(r===void 0){const s=i.insertBefore(Pu(),o),l=i.insertBefore(Pu(),o);r=new mm(s,l,t,t.options)}else{const s=r._$AB.nextSibling,l=r._$AM,u=l!==t;if(u){let h;r._$AQ?.(t),r._$AM=t,r._$AP!==void 0&&(h=t._$AU)!==l._$AU&&r._$AP(h)}if(s!==o||u){let h=r._$AA;for(;h!==s;){const f=$u(h).nextSibling;$u(i).insertBefore(h,o),h=f}}}return r},BM=(t,e,r=t)=>(t._$AI(e,r),t),vm={},zM=(t,e=vm)=>t._$AH=e,NM=t=>t._$AH,HM=t=>{t._$AR(),t._$AA.remove()},FM=t=>{t._$AR()},Ma={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ao=t=>(...e)=>({_$litDirective$:t,values:e}),Ia=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,r){this._$Ct=t,this._$AM=e,this._$Ci=r}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},Mo=(t,e)=>{const r=t._$AN;if(r===void 0)return!1;for(const i of r)i._$AO?.(e,!1),Mo(i,e);return!0},Ca=t=>{let e,r;do{if((e=t._$AM)===void 0)break;r=e._$AN,r.delete(t),t=e}while(r?.size===0)},Du=t=>{for(let e;e=t._$AM;t=e){let r=e._$AN;if(r===void 0)e._$AN=r=new Set;else if(r.has(t))break;r.add(t),_m(e)}};function bm(t){this._$AN!==void 0?(Ca(this),this._$AM=t,Du(this)):this._$AM=t}function wm(t,e=!1,r=0){const i=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(e)if(Array.isArray(i))for(let s=r;s<i.length;s++)Mo(i[s],!1),Ca(i[s]);else i!=null&&(Mo(i,!1),Ca(i));else Mo(this,t)}var _m=t=>{t.type==Ma.CHILD&&(t._$AP??=wm,t._$AQ??=bm)},ym=class extends Ia{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,r){super._$AT(t,e,r),Du(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Mo(this,t),Ca(this))}setValue(t){if(gm(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},yl=()=>new km,km=class{},kl=new WeakMap,El=Ao(class extends ym{render(t){return Ue}update(t,[e]){const r=e!==this.G;return r&&this.rt(void 0),(r||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),Ue}rt(t){if(this.G!==void 0)if(this.isConnected||(t=void 0),typeof this.G=="function"){const e=this.ht??globalThis;let r=kl.get(e);r===void 0&&(r=new WeakMap,kl.set(e,r)),r.get(this.G)!==void 0&&this.G.call(this.ht,void 0),r.set(this.G,t),t!==void 0&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return typeof this.G=="function"?kl.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),Em={ID:"de_DE",NAME:"Deutsch",STARTING:"Starte Manga OnlineViewer",RESUME:"Fortsetzen ab Seite ",WAITING:"Bitte warten, 3 Sekunden...",CHOOSE_BEGINNING:"Wähle die Startseite:",BUTTON_START:"Manga OnlineViewer starten",SETTINGS:"Einstellungen",LANGUAGE:"Sprache",COLOR_SCHEME:"Farbschema",THEME:"Design",THEME_COLOR:"Farbe",THEME_HUE:"Farbton",THEME_SHADE:"Schattierung",DEFAULT_LOAD_MODE:"Standard-Lademodus",DEVICE_MODE:"Gerätemodus",DEVICE_MODE_AUTO:"Automatisch",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Mobil",LOAD_MODE_NORMAL:"Normal (3 Sek. warten)",LOAD_MODE_ALWAYS:"Immer (sofort)",LOAD_MODE_NEVER:"Nie (manuell)",LOAD_SPEED:"Ladegeschwindigkeit",DEFAULT_ZOOM:"Standard-Zoom (zwischen 5 und 200)",DEFAULT_ZOOM_MODE:"Standard-Zoommodus",MINIMUM_ZOOM:"Minimaler Zoom relativ zur Bildschirmbreite (zwischen 30 und 100)",ZOOM_STEP:"Zoom-Schrittgröße (zwischen 5 und 50)",DEFAULT_VIEW_MODE:"Standard-Ansichtsmodus",VIEW_MODE_VERTICAL:"Vertikal",VIEW_MODE_LEFT:"Horizontal - Links nach Rechts",VIEW_MODE_RIGHT:"Horizontal - Rechts nach Links",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Buch - Links nach Rechts",VIEW_MODE_MANGA:"Manga - Rechts nach Links",VIEW_MODE_GALLERY:"Galerie",FIT_WIDTH_OVERSIZED:"Breite anpassen bei Übergröße",SHOW_THUMBNAILS:"Miniaturansichten anzeigen",HIDE_CONTROLS:"Seitensteuerung immer ausblenden",HEADER_TYPE:"Kopfbereichstyp ändern",HEADER_HOVER:"Hover",HEADER_SCROLL:"Scrollen",HEADER_CLICK:"Klicken",HEADER_FIXED:"Fixiert",HEADER_SIMPLE:"Einfach",BUTTON_DOWNLOAD:"Herunterladen",DOWNLOAD_ZIP:"Zip-Datei herunterladen",DOWNLOAD_IMAGES:"Bilder automatisch als Zip herunterladen",DOWNLOAD_PROGRESS:"Herunterladen: ##num## von ##total##",GENERATING_ZIP:"Zip-Datei wird erstellt...",DOWNLOAD_INCOMPLETE:"Download unvollständig",DOWNLOAD_INCOMPLETE_MESSAGE:"Einige Seiten konnten nicht heruntergeladen werden und wurden übersprungen. Eine Liste der fehlgeschlagenen Seiten wurde der ZIP-Datei hinzugefügt.",BUTTON_NEXT:"Weiter",NEXT_CHAPTER:"Nächstes Kapitel",BUTTON_PREVIOUS:"Zurück",PREVIOUS_CHAPTER:"Vorheriges Kapitel",BOOKMARKS:"Lesezeichen",BOOKMARK:"Lesezeichen",BOOKMARK_REMOVED:"Lesezeichen entfernt",BOOKMARK_SAVED:"Lesezeichen gespeichert",BOOKMARK_MESSAGE:"Beim nächsten Öffnen dieses Kapitels wird ab fortgesetzt: Seite ##num## (Nur EINMAL pro Lesezeichen)",KEYBINDINGS:"Tastenkürzel",EDIT_KEYBINDS:"Tastenkürzel bearbeiten",SAVE_KEYBINDS:"Tastenkürzel speichern",BUTTON_EDIT:"Bearbeiten",BUTTON_SAVE:"Speichern",KEYBIND_RULES:`
    <h3>Unterstützte Tasten</h3>
    Erlaubte Modifikatoren: shift, option, alt, ctrl, control, command. <br/>
    Spezielle Tasten: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Beispiele: <kbd>a</kbd>, <kbd>ctrl+a</kbd>, <kbd>shift+a</kbd>, <kbd>num_2</kbd>, <kbd>2</kbd>
  `,ATTENTION:"Achtung",WARNING:"Warnung",BUTTON_RESET_SETTINGS:"Einstellungen zurücksetzen(Reset Settings)",SETTINGS_RESET:"Die Einstellungen wurden zurückgesetzt, bitte Seite neu laden",LANGUAGE_CHANGED:"Die Sprache wurde geändert, bitte Seite neu laden",AUTO_DOWNLOAD:"Beim nächsten Laden eines Kapitels wirst du automatisch gefragt, ob du speichern möchtest",LAZY_LOAD:"Lazy Load ist mit Zip-Download nicht kompatibel, mit dieser Einstellung kannst du nicht herunterladen.<br/> Empfehlung: <span style='color:red;font-weight:bold'>Miniaturansichten deaktivieren</span> um Bandbreite/Speicher zu sparen.",LAZY_LOAD_IMAGES_ENABLE:"Lazy Load Bilder aktivieren",LAZY_LOAD_IMAGES:"Lazy Start ab Seite (zwischen 5 und 100)",RETURN_CHAPTER_LIST:"Zur Kapitelübersicht zurückkehren",PAGES_LOADED:"Seiten geladen",GO_TO_PAGE:"Gehe zu Seite",ENLARGE:"Vergrößern",RESTORE:"Wiederherstellen",REDUCE:"Wiederherstellen",FIT_WIDTH:"Breite anpassen",FIT_HEIGHT:"Höhe anpassen",PERCENT:"Prozent",TOGGLE_CONTROLS:"Seitensteuerung umschalten",ZOOM_IN:"Hineinzoomen",ZOOM_OUT:"Herauszoomen",ZOOM_RESET:"Zoom zurücksetzen",ZOOM_WIDTH:"Auf Breite zoomen",ZOOM_HEIGHT:"Auf Höhe zoomen",HIDE:"Ausblenden",RELOAD:"Neu laden",SLOWLY:"Langsam",NORMAL:"Normal",FAST:"Schnell",EXTREME:"Extrem",ALL_PAGES:"Alle Seiten",SPEED_WARNING:"Ladegeschwindigkeit zu hoch",SPEED_WARNING_MESSAGE:"Diese Geschwindigkeit wird nicht empfohlen.<br/> Sie kann einige Server überlasten oder deine IP als DDoS-Angreifer markieren.<br/> Bitte mit Vorsicht verwenden!",SCROLL_UP:"Nach oben scrollen",SCROLL_DOWN:"Nach unten scrollen",CLOSE:"Schließen",CANCEL:"Abbrechen",LIST_EMPTY:"Liste leer",SCROLL_START:"Auto-Scroll umschalten",INCREASE_SPEED:"Scrollgeschwindigkeit erhöhen",DECREASE_SPEED:"Scrollgeschwindigkeit verringern",AUTO_SCROLL_HEIGHT:"Auto-Scroll-Geschwindigkeit in Pixel",VERTICAL_SEPARATOR:"Vertikale Trenner anzeigen",END:"Ende",SCOPE:"Bereich",GLOBAL:"Global",GENERAL:"Allgemein",LOADING:"Lädt",ZOOM:"Zoom",OTHERS:"Sonstiges",NAVBAR_TYPE:"Navigationsleistentyp ändern",NAVBAR_BOTTOM:"Unten",NAVBAR_LEFT:"Links",NAVBAR_RIGHT:"Rechts",NAVBAR_DISABLED:"Deaktiviert",PAGINATION_TYPE:"Paginierungstyp",PAGINATION_DISABLED:"Deaktiviert",PAGINATION_SLIDER:"Schieberegler",PAGINATION_ARROWS:"Seitenpfeile",PAGINATION_BOTH:"Beides",FILE_MENU:"Hauptmenü",VIEW_MENU:"Menü „Ansicht“",ZOOM_MENU:"Zoom-Menü",DOUBLE_PAGE:"Doppelseite umschalten",CHOOSE_FILE:"Datei auswählen",NO_FILES_SELECTED:"Keine Dateien ausgewählt"},Sm={ID:"en_US",NAME:"English (US)",STARTING:"Starting Manga OnlineViewer",RESUME:"Resuming reading from Page ",WAITING:"Please wait, 3 seconds...",CHOOSE_BEGINNING:"Choose the Page to start from:",BUTTON_START:"Start Manga OnlineViewer",SETTINGS:"Settings",LANGUAGE:"Language",COLOR_SCHEME:"Color Scheme",THEME:"Theme",THEME_COLOR:"Color",THEME_HUE:"Color Hue",THEME_SHADE:"Color Shade",DEFAULT_LOAD_MODE:"Default Load Mode",DEVICE_MODE:"Device Mode",DEVICE_MODE_AUTO:"Auto",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Mobile",LOAD_MODE_NORMAL:"Normal(Wait 3 sec)",LOAD_MODE_ALWAYS:"Always(Immediately)",LOAD_MODE_NEVER:"Never(Manually)",LOAD_SPEED:"Load Speed",DEFAULT_ZOOM:"Default Zoom (between 5 and 200)",DEFAULT_ZOOM_MODE:"Default Zoom Mode",MINIMUM_ZOOM:"Minimum Zoom relative to the width of screen (between 30 and 100)",ZOOM_STEP:"Zoom Change Step (between 5 and 50)",DEFAULT_VIEW_MODE:"Default View Mode",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Left to Right",VIEW_MODE_RIGHT:"Horizontal - Right to Left",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Book - Left to Right",VIEW_MODE_MANGA:"Manga - Right to Left",VIEW_MODE_GALLERY:"Gallery",FIT_WIDTH_OVERSIZED:"Fit Width if Oversized",SHOW_THUMBNAILS:"Show Thumbnails",HIDE_CONTROLS:"Always Hide Page Controls",HEADER_TYPE:"Change Header Type",HEADER_HOVER:"Hover",HEADER_SCROLL:"Scroll",HEADER_CLICK:"Click",HEADER_FIXED:"Fixed",HEADER_SIMPLE:"Simple",BUTTON_DOWNLOAD:"Download",DOWNLOAD_ZIP:"Download Zip file",DOWNLOAD_IMAGES:"Download Images as Zip Automatically",DOWNLOAD_PROGRESS:"Downloading: ##num## of ##total##",GENERATING_ZIP:"Generating Zip file...",DOWNLOAD_INCOMPLETE:"Download Incomplete",DOWNLOAD_INCOMPLETE_MESSAGE:"Some pages failed to download and were skipped. A list of failed pages has been added to the ZIP file.",BUTTON_NEXT:"Next",NEXT_CHAPTER:"Next Chapter",BUTTON_PREVIOUS:"Previous",PREVIOUS_CHAPTER:"Previous Chapter",BOOKMARKS:"Bookmarks",BOOKMARK:"Bookmark",BOOKMARK_REMOVED:"Bookmark Removed",BOOKMARK_SAVED:"Bookmark Saved",BOOKMARK_MESSAGE:"Next time you open this chapter it will resume from: Page ##num## (Only ONCE per Bookmark)",KEYBINDINGS:"Keybindings",EDIT_KEYBINDS:"Edit KeyBindings",SAVE_KEYBINDS:"Save KeyBindings",BUTTON_EDIT:"Edit",BUTTON_SAVE:"Save",KEYBIND_RULES:`
    <h3>Supported Keys</h3>
    Allowed modifiers: shift, option, alt, ctrl, control, command. <br/>
    Special keys: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Examples: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Attention",WARNING:"Warning",BUTTON_RESET_SETTINGS:"Reset Settings",SETTINGS_RESET:"Settings have been reset, reload the page to take effect",LANGUAGE_CHANGED:"Language has been changed, reload the page to take effect",AUTO_DOWNLOAD:"Next time a chapter finish loading you will be prompted to save automatically",LAZY_LOAD:"Lazy load is incompatible with zip download, you will not be able to download with this setting ON.<br/> Suggestion: <span style='color:red;font-weight:bold'>Disable Thumbnails</span> to save Bandwidth/Memory.",LAZY_LOAD_IMAGES_ENABLE:"Enable Lazy Load Images",LAZY_LOAD_IMAGES:"Lazy Start From Page (between 5 and 100)",RETURN_CHAPTER_LIST:"Return to Chapter List",PAGES_LOADED:"Pages Loaded",GO_TO_PAGE:"Go to Page",ENLARGE:"Enlarge",RESTORE:"Restore",REDUCE:"Reduce",FIT_WIDTH:"Fit Width",FIT_HEIGHT:"Fit Height",PERCENT:"Percent",TOGGLE_CONTROLS:"Toggle page controls",ZOOM_IN:"Zoom In",ZOOM_OUT:"Zoom Out",ZOOM_RESET:"Zoom Reset",ZOOM_WIDTH:"Zoom to Width",ZOOM_HEIGHT:"Zoom to Height",HIDE:"Hide",RELOAD:"Reload",SLOWLY:"Slowly",NORMAL:"Normal",FAST:"Fast",EXTREME:"Extreme",ALL_PAGES:"All Pages",SPEED_WARNING:"Loading Speed too High",SPEED_WARNING_MESSAGE:"This speed is not recommended.<br/> It may hurt some servers or get your IP marked as DDoS attacker.<br/> Please use with caution!",SCROLL_UP:"Scroll Up",SCROLL_DOWN:"Scroll Down",CLOSE:"Close",CANCEL:"Cancel",LIST_EMPTY:"List Empty",SCROLL_START:"Toggle Auto Scroll",INCREASE_SPEED:"Increase Scroll Speed",DECREASE_SPEED:"Decrease Scroll Speed",AUTO_SCROLL_HEIGHT:"Auto Scroll Speed in Pixels",VERTICAL_SEPARATOR:"Show Vertical Separators",END:"End",SCOPE:"Scope",GLOBAL:"Global",GENERAL:"General",LOADING:"Loading",ZOOM:"Zoom",OTHERS:"Others",NAVBAR_TYPE:"Change Navbar Type",NAVBAR_BOTTOM:"Bottom",NAVBAR_LEFT:"Left",NAVBAR_RIGHT:"Right",NAVBAR_DISABLED:"Disabled",PAGINATION_TYPE:"Pagination Type",PAGINATION_DISABLED:"Disabled",PAGINATION_SLIDER:"Slider",PAGINATION_ARROWS:"Side Arrows",PAGINATION_BOTH:"Both",FILE_MENU:"Main Menu",VIEW_MENU:"View Menu",ZOOM_MENU:"Zoom Menu",DOUBLE_PAGE:"Toggle Double Page",CHOOSE_FILE:"Choose File",NO_FILES_SELECTED:"No files selected"},xm={ID:"es_ES",NAME:"Español (ES)",STARTING:"Iniciando Manga OnlineViewer",RESUME:"Continuando lectura desde la Página ",WAITING:"Por favor espere, 3 segundos...",CHOOSE_BEGINNING:"Elija la página en la que comenzar:",BUTTON_START:"Iniciar Manga OnlineViewer",SETTINGS:"Ajustes",LANGUAGE:"Idioma",COLOR_SCHEME:"Esquema de color",THEME:"Tema",THEME_COLOR:"Color",THEME_HUE:"Matiz del color",THEME_SHADE:"Saturación del color",DEFAULT_LOAD_MODE:"Modo de carga por defecto",DEVICE_MODE:"Modo de dispositivo",DEVICE_MODE_AUTO:"Automático",DEVICE_MODE_DESKTOP:"Escritorio",DEVICE_MODE_TABLET:"Tableta",DEVICE_MODE_MOBILE:"Móvil",LOAD_MODE_NORMAL:"Normal (Espera 3s)",LOAD_MODE_ALWAYS:"Siempre (Inmediatamente)",LOAD_MODE_NEVER:"Nunca (Manualmente)",LOAD_SPEED:"Velocidad carga",DEFAULT_ZOOM:"Zoom por defecto (entre 5 y 200)",DEFAULT_ZOOM_MODE:"Modo de zoom por defecto",MINIMUM_ZOOM:"Zoom mínimo relativo al ancho de la pantalla",ZOOM_STEP:"Paso entre cambios de zoom (entre 5 y 50)",DEFAULT_VIEW_MODE:"Modo de visualización por defecto",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Izquierda a derecha",VIEW_MODE_RIGHT:"Horizontal - Derecha a izquierda",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Libro - Izquierda a derecha",VIEW_MODE_MANGA:"Manga - Derecha a izquierda",VIEW_MODE_GALLERY:"Galería",FIT_WIDTH_OVERSIZED:"Ajustar ancho si es demasiado grande",SHOW_THUMBNAILS:"Mostrar miniaturas",HIDE_CONTROLS:"Ocultar siempre la barra de controles",HEADER_TYPE:"Cambiar tipo de cabecera",HEADER_HOVER:"Pasar por encima",HEADER_SCROLL:"Desplazamiento",HEADER_CLICK:"Hacer click",HEADER_FIXED:"Fijo",HEADER_SIMPLE:"Sencillo",BUTTON_DOWNLOAD:"Descargar",DOWNLOAD_ZIP:"Descargar fichero Zip",DOWNLOAD_IMAGES:"Autodescargar imágenes como Zip",DOWNLOAD_PROGRESS:"Descargando: ##num## de ##total##",GENERATING_ZIP:"Generando archivo Zip...",DOWNLOAD_INCOMPLETE:"Descarga Incompleta",DOWNLOAD_INCOMPLETE_MESSAGE:"Algunas páginas no se pudieron descargar y se saltaron. Se ha añadido una lista de páginas fallidas al archivo ZIP.",BUTTON_NEXT:"Siguiente",NEXT_CHAPTER:"Siguiente capítulo",BUTTON_PREVIOUS:"Anterior",PREVIOUS_CHAPTER:"Capítulo anterior",BOOKMARKS:"Marcadores",BOOKMARK:"Marcador",BOOKMARK_REMOVED:"Marcador eliminado",BOOKMARK_SAVED:"Marcador guardado",BOOKMARK_MESSAGE:"La próxima vez que abra este capítulo, continuará desde la página ##num## (Sólo UNA VEZ por Marcador)",KEYBINDINGS:"Atajos de teclado",EDIT_KEYBINDS:"Editar atajos",SAVE_KEYBINDS:"Guardar atajos",BUTTON_EDIT:"Editar",BUTTON_SAVE:"Guardar",KEYBIND_RULES:`
    <h3>Teclas soportadas</h3>
    Modificadores permitidos: shift, option, alt, ctrl, control, command. <br/>
    Teclas especiales: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Ejemplos: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Atención",WARNING:"Alerta",BUTTON_RESET_SETTINGS:"Reiniciar ajustes(Reset Settings)",SETTINGS_RESET:"Se han restablecido los ajustes, vuelve a cargar la página para que surta efecto",LANGUAGE_CHANGED:"Se ha cambiado el idioma, vuelve a cargar la página para que surta efecto",AUTO_DOWNLOAD:"La próxima vez que termine de cargarse un capítulo, se le pedirá que guarde automáticamente",LAZY_LOAD:"La carga diferida es incompatible con la descarga zip, no podrá descargar con este ajuste activado.<br/> Sugerencia: <span style='color:red;font-weight:bold'>Desactivar miniaturas</span> para ahorrar Ancho de banda/Memoria.",LAZY_LOAD_IMAGES_ENABLE:"Habilitar carga de imágenes diferida",LAZY_LOAD_IMAGES:"Empezar carga diferida a partir de la página (entre 5 y 100)",RETURN_CHAPTER_LIST:"Regresar a la lista de capítulos",PAGES_LOADED:"Páginas cargadas",GO_TO_PAGE:"Ir a página",ENLARGE:"Agrandar",RESTORE:"Restaurar",REDUCE:"Reducir",FIT_WIDTH:"Ajustar al ancho",FIT_HEIGHT:"Ajustar al alto",PERCENT:"Porcentual",TOGGLE_CONTROLS:"Alternar controles de página",ZOOM_IN:"Acercar",ZOOM_OUT:"Alejar",ZOOM_RESET:"Restablecer zoom",ZOOM_WIDTH:"Zoom al ancho",ZOOM_HEIGHT:"Zoom al alto",HIDE:"Ocultar",RELOAD:"Recargar",SLOWLY:"Lento",NORMAL:"Normal",FAST:"Rápido",EXTREME:"Extremo",ALL_PAGES:"Todas las páginas",SPEED_WARNING:"Velocidad de carga muy alta",SPEED_WARNING_MESSAGE:"No se recomienda esta velocidad.<br/> Puede dañar algunos servidores o marcar su IP como atacante DDoS.<br/> ¡Utilícelo con precaución!",SCROLL_UP:"Desplazar arriba",SCROLL_DOWN:"Desplazarse hacia abajo",CLOSE:"Cerrar",CANCEL:"Cancelar",LIST_EMPTY:"Lista vacía",SCROLL_START:"Alternar desplazamiento automático",INCREASE_SPEED:"Aumentar la velocidad de desplazamiento",DECREASE_SPEED:"Disminuir la velocidad de desplazamiento",AUTO_SCROLL_HEIGHT:"Velocidad de desplazamiento automático en píxeles",VERTICAL_SEPARATOR:"Mostrar separadores verticales",END:"Fin",SCOPE:"Alcance",GLOBAL:"Global",GENERAL:"General",LOADING:"Carga",ZOOM:"Zoom",OTHERS:"Otros",NAVBAR_TYPE:"Cambiar el tipo de barra de navegación",NAVBAR_BOTTOM:"Abajo",NAVBAR_LEFT:"Izquierda",NAVBAR_RIGHT:"Derecha",NAVBAR_DISABLED:"Desactivado",PAGINATION_TYPE:"Tipo de paginación",PAGINATION_DISABLED:"Desactivado",PAGINATION_SLIDER:"Control deslizante",PAGINATION_ARROWS:"Flechas laterales",PAGINATION_BOTH:"Ambos",FILE_MENU:"Menú principal",VIEW_MENU:"Ver menú",ZOOM_MENU:"Menú Zoom",DOUBLE_PAGE:"Alternar Página Doble",CHOOSE_FILE:"Elegir archivo",NO_FILES_SELECTED:"No se han seleccionado archivos"},Am={ID:"fr_FR",NAME:"Français (FR)",STARTING:"Démarrage Manga OnlineViewer",RESUME:"Reprise de la lecture à partir de la Page ",WAITING:"Veuillez patienter, 3 secondes...",CHOOSE_BEGINNING:"Choisissez la page par laquelle commencer :",BUTTON_START:"Démarrer Manga OnlineViewer",SETTINGS:"Paramètres",LANGUAGE:"Langue",COLOR_SCHEME:"Palette de couleurs",THEME:"Thème",THEME_COLOR:"Couleur",THEME_HUE:"Teinte de couleur",THEME_SHADE:"Nuance de couleur",DEFAULT_LOAD_MODE:"Mode de chargement par défaut",DEVICE_MODE:"Mode d'appareil",DEVICE_MODE_AUTO:"Automatique",DEVICE_MODE_DESKTOP:"Bureau",DEVICE_MODE_TABLET:"Tablette",DEVICE_MODE_MOBILE:"Mobile",LOAD_MODE_NORMAL:"Normal (attendre 3 s)",LOAD_MODE_ALWAYS:"Toujours (immédiatement)",LOAD_MODE_NEVER:"Jamais (manuellement)",LOAD_SPEED:"Vitesse de chargement",DEFAULT_ZOOM:"Zoom par défaut (entre 5 et 200)",DEFAULT_ZOOM_MODE:"Mode de zoom par défaut",MINIMUM_ZOOM:"Zoom minimum par rapport à la largeur de l'écran (entre 30 et 100)",ZOOM_STEP:"Pas de changement de zoom (entre 5 et 50)",DEFAULT_VIEW_MODE:"Mode d'affichage par défaut",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - De gauche à droite",VIEW_MODE_RIGHT:"Horizontal - De droite à gauche",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Livre - De gauche à droite",VIEW_MODE_MANGA:"Manga - De droite à gauche",VIEW_MODE_GALLERY:"Galerie",FIT_WIDTH_OVERSIZED:"Ajuster à la largeur si surdimensionné",SHOW_THUMBNAILS:"Afficher les vignettes",HIDE_CONTROLS:"Toujours masquer les contrôles de page",HEADER_TYPE:"Changer le type d'en-tête",HEADER_HOVER:"Survol",HEADER_SCROLL:"Défilement",HEADER_CLICK:"Clic",HEADER_FIXED:"Fixe",HEADER_SIMPLE:"Simple",BUTTON_DOWNLOAD:"Télécharger",DOWNLOAD_ZIP:"Télécharger le fichier Zip",DOWNLOAD_IMAGES:"Télécharger les images en Zip automatiquement",DOWNLOAD_PROGRESS:"Téléchargement : ##num## sur ##total##",GENERATING_ZIP:"Génération du fichier Zip...",DOWNLOAD_INCOMPLETE:"Téléchargement incomplet",DOWNLOAD_INCOMPLETE_MESSAGE:"Certaines pages n'ont pas pu être téléchargées et ont été ignorées. Une liste des pages concernées a été ajoutée au fichier ZIP.",BUTTON_NEXT:"Suivant",NEXT_CHAPTER:"Chapitre suivant",BUTTON_PREVIOUS:"Précédent",PREVIOUS_CHAPTER:"Chapitre précédent",BOOKMARKS:"Favoris",BOOKMARK:"Favori",BOOKMARK_REMOVED:"Favori supprimé",BOOKMARK_SAVED:"Favori enregistré",BOOKMARK_MESSAGE:"La prochaine fois que vous ouvrirez ce chapitre, il reprendra à partir de: Page ##num## (Seulement UNE FOIS par favori)",KEYBINDINGS:"Raccourcis clavier",EDIT_KEYBINDS:"Modifier les raccourcis clavier",SAVE_KEYBINDS:"Enregistrer les raccourcis clavier",BUTTON_EDIT:"Modifier",BUTTON_SAVE:"Enregistrer",KEYBIND_RULES:`
    <h3>Touches prises en charge</h3>
    Modificateurs autorisés : shift, option, alt, ctrl, control, command. <br/>
    Touches spéciales : backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Exemples : <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Attention",WARNING:"Avertissement",BUTTON_RESET_SETTINGS:"Réinitialiser les paramètres",SETTINGS_RESET:"Les paramètres ont été réinitialisés, rechargez la page pour prendre effet",LANGUAGE_CHANGED:"La langue a été modifiée, rechargez la page pour prendre effet",AUTO_DOWNLOAD:"La prochaine fois qu'un chapitre finira de se charger, il vous sera proposé de l'enregistrer automatiquement",LAZY_LOAD:"Le chargement paresseux est incompatible avec le téléchargement zip, vous ne pourrez pas télécharger avec ce paramètre activé.<br/> Suggestion : <span style='color:red;font-weight:bold'>Désactivez les vignettes</span> pour économiser de la bande passante/mémoire.",LAZY_LOAD_IMAGES_ENABLE:"Activer le chargement paresseux des images",LAZY_LOAD_IMAGES:"Début du chargement paresseux à partir de la page (entre 5 et 100)",RETURN_CHAPTER_LIST:"Retour à la liste des chapitres",PAGES_LOADED:"Pages chargées",GO_TO_PAGE:"Aller à la page",ENLARGE:"Agrandir",RESTORE:"Restaurer",REDUCE:"Réduire",FIT_WIDTH:"Ajuster à la largeur",FIT_HEIGHT:"Ajuster à la hauteur",PERCENT:"Pourcentage",TOGGLE_CONTROLS:"Basculer les contrôles de page",ZOOM_IN:"Zoom avant",ZOOM_OUT:"Zoom arrière",ZOOM_RESET:"Réinitialiser le zoom",ZOOM_WIDTH:"Zoomer à la largeur",ZOOM_HEIGHT:"Zoomer à la hauteur",HIDE:"Masquer",RELOAD:"Recharger",SLOWLY:"Lentement",NORMAL:"Normal",FAST:"Rapide",EXTREME:"Extrême",ALL_PAGES:"Toutes les pages",SPEED_WARNING:"Vitesse de chargement trop élevée",SPEED_WARNING_MESSAGE:"Cette vitesse n'est pas recommandée.<br/> Elle peut nuire à certains serveurs ou marquer votre IP comme un attaquant DDoS.<br/> Veuillez l'utiliser avec prudence !",SCROLL_UP:"Faire défiler vers le haut",SCROLL_DOWN:"Faire défiler vers le bas",CLOSE:"Fermer",CANCEL:"Annuler",LIST_EMPTY:"Liste vide",SCROLL_START:"Basculer le défilement automatique",INCREASE_SPEED:"Augmenter la vitesse de défilement",DECREASE_SPEED:"Diminuer la vitesse de défilement",AUTO_SCROLL_HEIGHT:"Vitesse de défilement automatique en pixels",VERTICAL_SEPARATOR:"Afficher les séparateurs verticaux",END:"Fin",SCOPE:"Portée",GLOBAL:"Global",GENERAL:"Général",LOADING:"Chargement",ZOOM:"Zoom",OTHERS:"Autres",NAVBAR_TYPE:"Changer le type de barre de navigation",NAVBAR_BOTTOM:"Bas",NAVBAR_LEFT:"Gauche",NAVBAR_RIGHT:"Droite",NAVBAR_DISABLED:"Désactivé",PAGINATION_TYPE:"Type de pagination",PAGINATION_DISABLED:"Désactivé",PAGINATION_SLIDER:"Curseur",PAGINATION_ARROWS:"Flèches latérales",PAGINATION_BOTH:"Les deux",FILE_MENU:"Menu principal",VIEW_MENU:"Menu Affichage",ZOOM_MENU:"Menu Zoom",DOUBLE_PAGE:"Basculer Double Page",CHOOSE_FILE:"Choisir un fichier",NO_FILES_SELECTED:"Aucun fichier sélectionné"},Mm={ID:"pt_BR",NAME:"Portugues (Brasil)",STARTING:"Iniciando Manga OnlineViewer",RESUME:"Continuando leitura na Pagina ",WAITING:"Por Favor espere, 3 segundos...",CHOOSE_BEGINNING:"Escolha a pagina de onde começar:",BUTTON_START:"Iniciar Manga OnlineViewer",SETTINGS:"Configurações",LANGUAGE:"Idioma",COLOR_SCHEME:"Esquema de Color",THEME:"Tema",THEME_COLOR:"Cor",THEME_HUE:"Tom da Cor",THEME_SHADE:"Saturação da Cor",DEFAULT_LOAD_MODE:"Forma de Carregamento Padrão",DEVICE_MODE:"Modo de Dispositivo",DEVICE_MODE_AUTO:"Automático",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Celular",LOAD_MODE_NORMAL:"Normal(Esperando 3 sec)",LOAD_MODE_ALWAYS:"Sempre(Imediatamente)",LOAD_MODE_NEVER:"Nunca(Manualmente)",LOAD_SPEED:"Velocidade de Carregamento",DEFAULT_ZOOM:"Zoom padrão (entre 5 e 200)",DEFAULT_ZOOM_MODE:"Modo de Zoom padrão",MINIMUM_ZOOM:"Zoom minimo, relativo ao tamanho da tela (entre 30 e 100)",ZOOM_STEP:"Precisão da Mudança do Zoom (entre 5 e 50)",DEFAULT_VIEW_MODE:"Modo de Visualização Padrão",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Esquerda para Direita",VIEW_MODE_RIGHT:"Horizontal - Direita para Esquerda",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Livro - Esquerda para Direita",VIEW_MODE_MANGA:"Mangá - Direita para Esquerda",VIEW_MODE_GALLERY:"Galeria",FIT_WIDTH_OVERSIZED:"Encher a tela se grande demais",SHOW_THUMBNAILS:"Mostra Miniaturas",HIDE_CONTROLS:"Sempre esconder controles das paginas",HEADER_TYPE:"Mudar Tipo de Cabeçalho",HEADER_HOVER:"Passar por perto",HEADER_SCROLL:"Rolagem do Mouse",HEADER_CLICK:"Click",HEADER_FIXED:"Fixo",HEADER_SIMPLE:"Simples",BUTTON_DOWNLOAD:"Download",DOWNLOAD_ZIP:"Baixar arquivo Zip",DOWNLOAD_IMAGES:"Download das Imagens como Zip Automaticamente",DOWNLOAD_PROGRESS:"Baixando: ##num## de ##total##",GENERATING_ZIP:"Gerando arquivo Zip...",DOWNLOAD_INCOMPLETE:"Download Incompleto",DOWNLOAD_INCOMPLETE_MESSAGE:"Algumas páginas falharam ao baixar e foram puladas. Uma lista de páginas que falharam foi adicionada ao arquivo ZIP.",BUTTON_NEXT:"Proximo",NEXT_CHAPTER:"Proximo Capitulo",BUTTON_PREVIOUS:"Anterior",PREVIOUS_CHAPTER:"Capitulo Anterior",BOOKMARKS:"Marca paginas",BOOKMARK:"Marcar pagina",BOOKMARK_REMOVED:"Marca pagina Removido",BOOKMARK_SAVED:"Marca pagina Salvo",BOOKMARK_MESSAGE:"Proxima vez que abrir este capitulo continuará a partir da Pagina ##num## (Apenas UMA VEZ por marca pagina)",KEYBINDINGS:"Atalhos",EDIT_KEYBINDS:"Editar Atalhos",SAVE_KEYBINDS:"Salvar Atalhos",BUTTON_EDIT:"Editar",BUTTON_SAVE:"Salvar",KEYBIND_RULES:`
    <h3>Teclas Suportadas</h3>
    Modificadores permitidos: shift, option, alt, ctrl, control, command. <br/>
    Teclas Especiais: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide.<br/>
    Exemplos: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Atenção",WARNING:"Alerta",BUTTON_RESET_SETTINGS:"Limpar Configurações(Reset Settings)",SETTINGS_RESET:"Configurações foram limpas, recarregue o site para efetivar a alteração",LANGUAGE_CHANGED:"Idioma foi alterado, recarregue o site para efetivar a alteração",AUTO_DOWNLOAD:"Proxima vez que abrir um capitulo download iniciara automaticamente",LAZY_LOAD:"Carregamento preguiçoso não é compativel com download de zip, não conseguira com essa configuração ativa.<br/> Sugestão: <span style='color:red;font-weight:bold'>Desative Miniaturas</span> para economizar memoria e cota de internet.",LAZY_LOAD_IMAGES_ENABLE:"Ativar Carregamento de imagens preguiçoso",LAZY_LOAD_IMAGES:"Carregamento de paginas preguiçoso começa a partir de (entre 5 e 100)",RETURN_CHAPTER_LIST:"Voltar a lista de Capitulos",PAGES_LOADED:"Paginas Carregadas",GO_TO_PAGE:"Pular para",ENLARGE:"Aumentar",RESTORE:"Restaurar",REDUCE:"Diminuir",FIT_WIDTH:"Preencher Largura",FIT_HEIGHT:"Preencher Altura ",PERCENT:"Percentual",TOGGLE_CONTROLS:"Mostar controles de pagina",ZOOM_IN:"Mais Zoom",ZOOM_OUT:"Menos Zoom",ZOOM_RESET:"Resetar Zoom",ZOOM_WIDTH:"Zoom para Largura",ZOOM_HEIGHT:"Zoom para Altura",HIDE:"Esconder",RELOAD:"Recarregar",SLOWLY:"Devagar",NORMAL:"Normal",FAST:"Rapido",EXTREME:"Extremo",ALL_PAGES:"Todas as Paginas",SPEED_WARNING:"Velocidade de Carregamento muito alta",SPEED_WARNING_MESSAGE:"Essa velocidade não é recomendada.<br/> Ela pode derrubar um servidor or marcar voce como um ataque hacker de DDoS.<br/> Use com cuidado!",SCROLL_UP:"Subir Pagina",SCROLL_DOWN:"Descer Pagina",CLOSE:"Fechar",CANCEL:"Cancelar",LIST_EMPTY:"Lista Vazia",SCROLL_START:"Ativar Rolagem Automatica",INCREASE_SPEED:"Aumentar Valocidade da Rolagem",DECREASE_SPEED:"Diminuir Valocidade da Rolagem",AUTO_SCROLL_HEIGHT:"Velocidade da Rolagem Automatica em Pixels",VERTICAL_SEPARATOR:"Mostrar Separadores Verticais",END:"Fin",SCOPE:"Escopo",GLOBAL:"Global",GENERAL:"Geral",LOADING:"Carregamento",ZOOM:"Zoom",OTHERS:"Outros",NAVBAR_TYPE:"Mudar barra de navegação",NAVBAR_BOTTOM:"Embaixo",NAVBAR_LEFT:"Esquerda",NAVBAR_RIGHT:"Direita",NAVBAR_DISABLED:"Desativado",PAGINATION_TYPE:"Tipo de Paginação",PAGINATION_DISABLED:"Desativado",PAGINATION_SLIDER:"Controle deslizante",PAGINATION_ARROWS:"Setas Laterais",PAGINATION_BOTH:"Ambos",FILE_MENU:"Menu Principal",VIEW_MENU:"Menu de Visualizações",ZOOM_MENU:"Menu de Zoom",DOUBLE_PAGE:"Alternar Página Dupla",CHOOSE_FILE:"Escolher arquivo",NO_FILES_SELECTED:"Nenhum arquivo selecionado"},Im={ID:"zh_CN",NAME:"中文 (简体)",STARTING:"正在启动 Manga OnlineViewer",RESUME:"从页面继续阅读 ",WAITING:"请等待3秒钟...",CHOOSE_BEGINNING:"选择要开始的页数:",BUTTON_START:"启动Manga OnlineViewer",SETTINGS:"设置",LANGUAGE:"语言",COLOR_SCHEME:"配色方案",THEME:"主题",THEME_COLOR:"颜色",THEME_HUE:"色相",THEME_SHADE:"色度",DEFAULT_LOAD_MODE:"默认加载模式",DEVICE_MODE:"设备模式",DEVICE_MODE_AUTO:"自动",DEVICE_MODE_DESKTOP:"桌面",DEVICE_MODE_TABLET:"平板",DEVICE_MODE_MOBILE:"手机",LOAD_MODE_NORMAL:"等待模式(等待3秒自动加载 )",LOAD_MODE_ALWAYS:"自动模式(无需等待)",LOAD_MODE_NEVER:"手动模式(点击启动)",LOAD_SPEED:"加载速度",DEFAULT_ZOOM:"默认缩放 (最小 5 最大 200)",DEFAULT_ZOOM_MODE:"默认缩放模式",MINIMUM_ZOOM:"相对于屏幕宽度的最小缩放 (最小 30 最大 100)",ZOOM_STEP:"缩放级别 (最小 5 最大 50)",DEFAULT_VIEW_MODE:"默认视图模式",VIEW_MODE_VERTICAL:"垂直有缝",VIEW_MODE_LEFT:"横向 - 从左到右",VIEW_MODE_RIGHT:"横向 - 从右到左",VIEW_MODE_WEBCOMIC:"垂直无缝",VIEW_MODE_BOOK:"书籍 - 从左到右",VIEW_MODE_MANGA:"漫画 - 从右到左",VIEW_MODE_GALLERY:"图库",FIT_WIDTH_OVERSIZED:"如果尺寸过大、则适合宽度",SHOW_THUMBNAILS:"显示缩略图",HIDE_CONTROLS:"始终隐藏页面控件",HEADER_TYPE:"更改标题显示方式",HEADER_HOVER:"悬停",HEADER_SCROLL:"滚动",HEADER_CLICK:"点击",HEADER_FIXED:"固定",HEADER_SIMPLE:"简单",BUTTON_DOWNLOAD:"下载",DOWNLOAD_ZIP:"下载压缩文件",DOWNLOAD_IMAGES:"自动将图片下载成ZIP",DOWNLOAD_PROGRESS:"正在下载：第 ##num## 页，共 ##total## 页",GENERATING_ZIP:"正在生成 Zip 文件...",DOWNLOAD_INCOMPLETE:"下载不完整",DOWNLOAD_INCOMPLETE_MESSAGE:"部分页面下载失败并已跳过。失败页面列表已添加到 ZIP 文件中。",BUTTON_NEXT:"下一页",NEXT_CHAPTER:"下一章",BUTTON_PREVIOUS:"上一页",PREVIOUS_CHAPTER:"上一章",BOOKMARKS:"书签",BOOKMARK:"Bookmark",BOOKMARK_REMOVED:"删除书签",BOOKMARK_SAVED:"保存书签",BOOKMARK_MESSAGE:"下次打开本章时，将从: 页码 ##num## (仅一次 每个书签)",KEYBINDINGS:"快捷键",EDIT_KEYBINDS:"编辑键绑定",SAVE_KEYBINDS:"保存键绑定",BUTTON_EDIT:"编辑",BUTTON_SAVE:"救",KEYBIND_RULES:`
    <h3>支持的密钥</h3>
    允许的修饰符: shift, option, alt, ctrl, control, command. <br/>
    特殊键: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide.<br/>
    例子: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"注意",WARNING:"警告",BUTTON_RESET_SETTINGS:"重置设置(Reset Settings)",SETTINGS_RESET:"设置已重置、重新加载页面才能生效",LANGUAGE_CHANGED:"语言已更改、重新加载页面才能生效",AUTO_DOWNLOAD:"下次章节加载完成时、系统将提示您自动保存",LAZY_LOAD:"延迟加载与zip下载不兼容、您将无法使用此设置下载.<br/> 建议: <span style='color:red;font-weight:bold'>禁用缩略图</span> 以节省流量和内存.",LAZY_LOAD_IMAGES_ENABLE:"启用延迟加载图像",LAZY_LOAD_IMAGES:"惰性加载从页面 (最小 5 最大 100)",RETURN_CHAPTER_LIST:"返回章节列表",PAGES_LOADED:"已加载的页数",GO_TO_PAGE:"转到页数",ENLARGE:"放大",RESTORE:"还原",REDUCE:"缩小",FIT_WIDTH:"适合宽度",FIT_HEIGHT:"适合高度",PERCENT:"百分之",TOGGLE_CONTROLS:"显示隐藏页面控件",ZOOM_IN:"放大",ZOOM_OUT:"缩小",ZOOM_RESET:"还原",ZOOM_WIDTH:"适合宽度",ZOOM_HEIGHT:"适合高度",HIDE:"显示隐藏页面控件",RELOAD:"重新加载",SLOWLY:"慢速",NORMAL:"正常",FAST:"快速",EXTREME:"极端",ALL_PAGES:"所有页面",SPEED_WARNING:"加载速度过高",SPEED_WARNING_MESSAGE:"不建议使用此速度.<br/>它可能会伤害某些服务器或将您的 IP 标记为 DDoS 攻击者.<br/>请谨慎使用!",SCROLL_UP:"向上滚动",SCROLL_DOWN:"向下滚动",CLOSE:"关闭",CANCEL:"取消",LIST_EMPTY:"没有收藏书签",SCROLL_START:"切换自动滚动",INCREASE_SPEED:"增加滚动速度",DECREASE_SPEED:"降低滚动速度",AUTO_SCROLL_HEIGHT:"自动滚动速度（以像素为单位）",VERTICAL_SEPARATOR:"显示垂直分隔符",END:"结尾",SCOPE:"范围",GLOBAL:"全球",GENERAL:"常规",LOADING:"装载",ZOOM:"缩放",OTHERS:"别人",NAVBAR_TYPE:"更改导航栏类型",NAVBAR_BOTTOM:"底部",NAVBAR_LEFT:"左边",NAVBAR_RIGHT:"正确的",NAVBAR_DISABLED:"已禁用",PAGINATION_TYPE:"分页类型",PAGINATION_DISABLED:"已禁用",PAGINATION_SLIDER:"滑块",PAGINATION_ARROWS:"侧边箭头",PAGINATION_BOTH:"两者",FILE_MENU:"主菜单",VIEW_MENU:"查看菜单",ZOOM_MENU:"缩放菜单",DOUBLE_PAGE:"切换双页",CHOOSE_FILE:"选择文件",NO_FILES_SELECTED:"未选择任何文件"},Oi=[Sm,xm,Mm,Im,Em,Am];function Bu(t){return"listImages"in t&&!Rr(t.listImages)}function zu(t){return"listPages"in t&&!Rr(t.listPages)}function Cm(t){return"bruteForce"in t&&!Rr(t.bruteForce)}var ze=(function(t){return t.ENGLISH="English",t.SPANISH="Spanish",t.PORTUGUESE="Portuguese",t.CHINESE="Chinese",t.RAW="Raw",t})({}),He=(function(t){return t.MANGA="manga",t.COMIC="comic",t.HENTAI="hentai",t})({});function Om(t,e){return e in t}var Oa=globalThis,Sl=Oa.ShadowRoot&&(Oa.ShadyCSS===void 0||Oa.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xl=Symbol(),Nu=new WeakMap,Hu=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==xl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(Sl&&t===void 0){const r=e!==void 0&&e.length===1;r&&(t=Nu.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&Nu.set(e,t))}return t}toString(){return this.cssText}},Ie=t=>new Hu(typeof t=="string"?t:t+"",void 0,xl),It=(t,...e)=>{const r=t.length===1?t[0]:e.reduce((i,o,s)=>i+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+t[s+1],t[0]);return new Hu(r,t,xl)},Tm=(t,e)=>{if(Sl)t.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of e){const i=document.createElement("style"),o=Oa.litNonce;o!==void 0&&i.setAttribute("nonce",o),i.textContent=r.cssText,t.appendChild(i)}},Fu=Sl?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let r="";for(const i of e.cssRules)r+=i.cssText;return Ie(r)})(t):t,{is:Lm,defineProperty:Rm,getOwnPropertyDescriptor:$m,getOwnPropertyNames:Pm,getOwnPropertySymbols:Dm,getPrototypeOf:Bm}=Object,Ta=globalThis,Gu=Ta.trustedTypes,zm=Gu?Gu.emptyScript:"",Nm=Ta.reactiveElementPolyfillSupport,Io=(t,e)=>t,La={toAttribute(t,e){switch(e){case Boolean:t=t?zm:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=t!==null;break;case Number:r=t===null?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch{r=null}}return r}},Al=(t,e)=>!Lm(t,e),Wu={attribute:!0,type:String,converter:La,reflect:!1,useDefault:!1,hasChanged:Al};Symbol.metadata??=Symbol("metadata"),Ta.litPropertyMetadata??=new WeakMap;var Ti=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Wu){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&Rm(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){const{get:i,set:o}=$m(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){const l=i?.call(this);o?.call(this,s),this.requestUpdate(t,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Wu}static _$Ei(){if(this.hasOwnProperty(Io("elementProperties")))return;const t=Bm(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Io("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Io("properties"))){const e=this.properties,r=[...Pm(e),...Dm(e)];for(const i of r)this.createProperty(i,e[i])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(const[e,r]of this.elementProperties){const i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const r=new Set(t.flat(1/0).reverse());for(const i of r)e.unshift(Fu(i))}else t!==void 0&&e.push(Fu(t));return e}static _$Eu(t,e){const r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Tm(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){const r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){const o=(r.converter?.toAttribute!==void 0?r.converter:La).toAttribute(e,r.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){const r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const o=r.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:La;this._$Em=i;const l=s.fromAttribute(e,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,r,i=!1,o){if(t!==void 0){const s=this.constructor;if(i===!1&&(o=this[t]),r??=s.getPropertyOptions(t),!((r.hasChanged??Al)(o,e)||r.useDefault&&r.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:o},s){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),o!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[i,o]of r){const{wrapped:s}=o,l=this[i];s!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Ti.elementStyles=[],Ti.shadowRootOptions={mode:"open"},Ti[Io("elementProperties")]=new Map,Ti[Io("finalized")]=new Map,Nm?.({ReactiveElement:Ti}),(Ta.reactiveElementVersions??=[]).push("2.1.2");var Ml=globalThis,lt=class extends Ti{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=pm(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return gn}};lt._$litElement$=!0,lt.finalized=!0,Ml.litElementHydrateSupport?.({LitElement:lt}),(0,Ml.litElementPolyfillSupport)?.({LitElement:lt}),(Ml.litElementVersions??=[]).push("4.2.2");var pt=t=>(e,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},Hm={attribute:!0,type:String,converter:La,reflect:!1,hasChanged:Al},Fm=(t=Hm,e,r)=>{const{kind:i,metadata:o}=r;let s=globalThis.litPropertyMetadata.get(o);if(s===void 0&&globalThis.litPropertyMetadata.set(o,s=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),s.set(r.name,t),i==="accessor"){const{name:l}=r;return{set(u){const h=e.get.call(this);e.set.call(this,u),this.requestUpdate(l,h,t,!0,u)},init(u){return u!==void 0&&this.C(l,void 0,t,u),u}}}if(i==="setter"){const{name:l}=r;return function(u){const h=this[l];e.call(this,u),this.requestUpdate(l,h,t,!0,u)}}throw Error("Unsupported decorator location: "+i)};function X(t){return(e,r)=>typeof r=="object"?Fm(t,e,r):((i,o,s)=>{const l=o.hasOwnProperty(s);return o.constructor.createProperty(s,i),l?Object.getOwnPropertyDescriptor(o,s):void 0})(t,e,r)}function Vt(t){return X({...t,state:!0,attribute:!1})}var Uu=(t,e,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,r),r);function Ln(t,e){return(r,i,o)=>{const s=l=>l.renderRoot?.querySelector(t)??null;if(e){const{get:l,set:u}=typeof i=="object"?r:o??(()=>{const h=Symbol();return{get(){return this[h]},set(f){this[h]=f}}})();return Uu(r,i,{get(){let h=l.call(this);return h===void 0&&(h=s(this),(h!==null||this.hasUpdated)&&u.call(this,h)),h}})}return Uu(r,i,{get(){return s(this)}})}}var Ct=Ao(class extends Ia{constructor(t){if(super(t),t.type!==Ma.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const r=t.element.classList;for(const i of this.st)i in e||(r.remove(i),this.st.delete(i));for(const i in e){const o=!!e[i];o===this.st.has(i)||this.nt?.has(i)||(o?(r.add(i),this.st.add(i)):(r.remove(i),this.st.delete(i)))}return gn}}),Ra=class extends Ia{constructor(t){if(super(t),this.it=Ue,t.type!==Ma.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ue||t==null)return this._t=void 0,this.it=t;if(t===gn)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};Ra.directiveName="unsafeHTML",Ra.resultType=1;var Vu=Ao(Ra),Il=class extends Ra{};Il.directiveName="unsafeSVG",Il.resultType=2;var qu=Ao(Il);function Zu(t){if(t.startsWith("Icon")&&!t.includes("-")&&!t.includes("_"))return t;const e=t.startsWith("Icon")?t.substring(4):t;return`Icon${Ce.default.upperFirst(Ce.default.camelCase(e))}`}var Gm=".icon-tabler-file-download>:nth-child(n+4){color:gold}.icon-tabler-arrow-autofit-width>:nth-child(n+3),.icon-tabler-arrow-autofit-height>:nth-child(n+3){color:#ff0}.icon-tabler-zoom-in-area>:nth-child(2),.icon-tabler-zoom-in-area>:nth-child(3){color:#0f0}.icon-tabler-zoom-out-area>:nth-child(2){color:red}.icon-tabler-zoom-pan>:nth-child(n+4){color:#96f}.icon-tabler-arrow-autofit-down>:nth-child(n+3),.icon-tabler-arrow-autofit-left>:nth-child(n+3),.icon-tabler-arrow-autofit-right>:nth-child(n+3){color:#28ffbf}.icon-tabler-spacing-vertical>:nth-child(4),.icon-tabler-spacing-horizontal>:nth-child(4){color:#f0f}.icon-tabler-list-numbers>:nth-child(n+5){color:#e48900}.icon-tabler-bookmarks>:nth-child(n+2),.icon-tabler-bookmark>:nth-child(2),.icon-tabler-bookmark-off>:nth-child(2){color:orange}.icon-tabler-bookmark-off>:nth-child(3),.icon-tabler-eye-off>:nth-child(4){color:red}.icon-tabler-zoom-cancel>:nth-child(3),.icon-tabler-zoom-cancel>:nth-child(4){color:#96f}.icon-tabler-zoom-in>:nth-child(3),.icon-tabler-zoom-in>:nth-child(4){color:#0f0}.icon-tabler-zoom-out>:nth-child(3){color:red}.icon-tabler-refresh>:nth-child(n+2){color:#0ff}.icon-tabler-photo>:nth-child(n+2),.icon-tabler-photo-off>:nth-child(n+2){color:silver}.icon-tabler-photo-off>:nth-child(6){color:orange}.icon-tabler-message>:nth-child(2),.icon-tabler-message>:nth-child(3),.icon-tabler-book-arrow-left>:nth-child(7),.icon-tabler-book-arrow-left>:nth-child(8),.icon-tabler-book-arrow-right>:nth-child(7),.icon-tabler-book-arrow-right>:nth-child(8),.icon-tabler-books-return>:nth-child(8),.icon-tabler-books-return>:nth-child(9){color:#adff2f}.icon-tabler-file-percent>:nth-child(2),.icon-tabler-file-percent>:nth-child(5),.icon-tabler-file-percent>:nth-child(6){color:#ff0}.icon-tabler-settings-off>:nth-child(4),.icon-tabler-book-off>:nth-child(7){color:red}",Wm='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-adjustments-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/></svg>',Um='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-alert-circle"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',Vm='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-api-book"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M17.001 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',qm='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-down" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 20h-6a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8"/><path d="M18 4v17"/><path d="M15 18l3 3l3 -3"/></svg>',Zm='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-height" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 20h-6a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h6"/><path d="M18 14v7"/><path d="M18 3v7"/><path d="M15 18l3 3l3 -3"/><path d="M15 6l3 -3l3 3"/></svg>',jm='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-left" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8"/><path d="M20 18h-17"/><path d="M6 15l-3 3l3 3"/></svg>',Km='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-right" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 12v-6a2 2 0 0 0 -2 -2h-12a2 2 0 0 0 -2 2v8"/><path d="M4 18h17"/><path d="M18 15l3 3l-3 3"/></svg>',Ym='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-width" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"/><path d="M10 18h-7"/><path d="M21 18h-7"/><path d="M6 15l-3 3l3 3"/><path d="M18 15l3 3l-3 3"/></svg>',Xm='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-big-left" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 15h-8v3.586a1 1 0 0 1 -1.707 .707l-6.586 -6.586a1 1 0 0 1 0 -1.414l6.586 -6.586a1 1 0 0 1 1.707 .707v3.586h8a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1z"/></svg>',Jm='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-big-right" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 9h8v-3.586a1 1 0 0 1 1.707 -.707l6.586 6.586a1 1 0 0 1 0 1.414l-6.586 6.586a1 1 0 0 1 -1.707 -.707v-3.586h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z"/></svg>',Qm='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 8l-4 4l4 4"/><path d="M17 8l4 4l-4 4"/><path d="M3 12l18 0"/></svg>',eg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-left-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 17l-18 0"/><path d="M6 10l-3 -3l3 -3"/><path d="M3 7l18 0"/><path d="M18 20l3 -3l-3 -3"/></svg>',tg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-move"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 9l3 3l-3 3"/><path d="M15 12h6"/><path d="M6 9l-3 3l3 3"/><path d="M3 12h6"/><path d="M9 18l3 3l3 -3"/><path d="M12 15v6"/><path d="M15 6l-3 -3l-3 3"/><path d="M12 3v6"/></svg>',rg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-move-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 18l3 3l3 -3"/><path d="M12 15v6"/><path d="M15 6l-3 -3l-3 3"/><path d="M12 3v6"/></svg>',ng='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 7l4 -4l4 4"/><path d="M8 17l4 4l4 -4"/><path d="M12 3l0 18"/></svg>',ig='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg>',og='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-arrow-left"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M16 19h6"/><path d="M19 16l-3 3l3 3"/></svg>',ag='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-arrow-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M16 19h6"/><path d="M19 16l3 3l-3 3"/></svg>',sg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-off"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 5.899 -1.096"/><path d="M3 6a9 9 0 0 1 2.114 -.884m3.8 -.21c1.07 .17 2.116 .534 3.086 1.094a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v2m0 4v7"/><path d="M21 6v11"/><path d="M3 3l18 18"/></svg>',lg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-upload"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 20h-8a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12v5"/><path d="M11 16h-5a2 2 0 0 0 -2 2"/><path d="M15 16l3 -3l3 3"/><path d="M18 13v9"/></svg>',cg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmark" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4z"/></svg>',dg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmark-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7.708 3.721a3.982 3.982 0 0 1 2.292 -.721h4a4 4 0 0 1 4 4v7m0 4v3l-6 -4l-6 4v-14c0 -.308 .035 -.609 .1 -.897"/><path d="M3 3l18 18"/></svg>',ug='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmarks" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 10v11l-5 -3l-5 3v-11a3 3 0 0 1 3 -3h4a3 3 0 0 1 3 3z"/><path d="M11 3h5a3 3 0 0 1 3 3v11"/></svg>',hg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-books-return"><defs><mask id="arrow-mask"><rect width="24" height="24" fill="white"/><rect x="15" y="15" width="8" height="8" fill="black"/></mask></defs><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14"/><path d="M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14"/><path d="M5 8h4"/><path d="M9 16h4"/><g mask="url(#arrow-mask)"><path d="M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041"/><path d="M14 9l4 -1"/><path d="M16 16l3.923 -.98"/></g><path d="M16 19h6"/><path d="M19 16l-3 3l3 3"/></svg>',fg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-box-align-top"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 10.005h16v-5a1 1 0 0 0 -1 -1h-14a1 1 0 0 0 -1 1v5z"/><path d="M4 15.005v-.01"/><path d="M4 20.005v-.01"/><path d="M9 20.005v-.01"/><path d="M15 20.005v-.01"/><path d="M20 20.005v-.01"/><path d="M20 15.005v-.01"/></svg>',pg='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><g><g><path d="m427.508 512h-343.02c-5.69 0-10.302-4.612-10.302-10.302v-491.396c0-5.69 4.612-10.302 10.302-10.302h343.02c5.69 0 10.302 4.612 10.302 10.302v491.396c-.001 5.69-4.613 10.302-10.302 10.302z" fill="#f2eff2"/></g></g><path d="m427.512 0h-41.238c5.687 0 10.302 4.615 10.302 10.302v41.156l-18.039 71.714 18.039 81.268v46.358l-18.039 45.164 18.039 24.847v46.358l-10.302 61.227 10.302 32.149v41.156c0 5.687-4.615 10.302-10.302 10.302h41.238c5.687 0 10.302-4.615 10.302-10.302v-491.397c0-5.687-4.615-10.302-10.302-10.302z" fill="#e1dde1"/><g><path d="m243.51 273.63-47.48 104.08-80.61-10.85v-315.4c0-2.85 2.31-5.15 5.15-5.15h30.86c2.13 0 4.03 1.29 4.8 3.27z" fill="#3ad1e0"/><path d="m243.51 273.63-16.68 36.56-101.52-260.61c-.76-1.95-2.64-3.25-4.74-3.27h30.86c2.13 0 4.03 1.29 4.8 3.27z" fill="#22c7db"/><path d="m310.81 465.69h-190.24c-2.84 0-5.15-2.3-5.15-5.15v-93.68c25.18-34.92 65.99-57.81 112.19-58.37l-16.07 35.21 74.5 39.08 29.56 75.9c1.32 3.37-1.17 7.01-4.79 7.01z" fill="#fb33a8"/><path d="m310.81 465.69h-30.92c3.61 0 6.11-3.64 4.79-7.01l-12.92-33.17c-1.92 4.55-2.88 9.61-2.61 14.91.01.13.01.25.01.38 0 5.92-7.39 8.87-11.45 4.36-6.77-7.49-16.03-11.24-25.29-11.24s-18.54 3.75-25.29 11.24c-1.36 1.52-3.11 2.19-4.83 2.19-3.48 0-6.84-2.78-6.62-6.93.03-.59.04-1.18.04-1.77 0-19.36-16.23-34.99-35.81-33.99-.12.01-.24.01-.37.01-5.92 0-8.87-7.4-4.37-11.46 7.49-6.76 11.24-16.03 11.24-25.29s-3.75-18.52-11.24-25.29c-1.51-1.36-2.18-3.1-2.18-4.81 0-3.48 2.78-6.84 6.92-6.64.6.04 1.19.05 1.77.05 12.81 0 23.98-7.11 29.79-17.57l34.29-1.12-14.22 31.16 74.5 39.08 29.56 75.9c1.32 3.37-1.17 7.01-4.79 7.01z" fill="#fb33a8"/><path d="m396.58 51.46v152.98c0 2.84-2.31 5.15-5.15 5.15h-32l-40.41-29.31-40.41 29.31h-17.82c-2.12 0-4.03-1.3-4.8-3.28l-59.6-152.98c-1.32-3.38 1.18-7.02 4.79-7.02h190.25c2.84 0 5.15 2.3 5.15 5.15z" fill="#fcb44d"/><path d="m396.576 51.457v152.982c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-152.982c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843.001 5.151 2.308 5.151 5.151z" fill="#fb9927"/><g><path d="m359.428 181.065v28.526h-80.818v-28.526c0-22.324 18.1-40.414 40.414-40.414 11.157 0 21.263 4.522 28.567 11.837 7.314 7.314 11.837 17.409 11.837 28.577z" fill="#ae6ad8"/><path d="m359.43 181.065v28.526h-29.237v-28.526c0-11.167-4.522-21.263-11.837-28.577-3.935-3.935-8.674-7.067-13.949-9.107 4.533-1.762 9.467-2.73 14.618-2.73 11.157 0 21.263 4.522 28.567 11.837 7.316 7.314 11.838 17.409 11.838 28.577z" fill="#975bbb"/><g><g><circle cx="319.023" cy="121.497" fill="#f2eff2" r="26.224"/></g></g></g><path d="m396.576 250.798v70.011c0 2.845-2.306 5.151-5.151 5.151h-85.311c-2.123 0-4.029-1.303-4.8-3.281l-27.273-70.011c-1.316-3.377 1.175-7.021 4.8-7.021h112.585c2.844 0 5.15 2.306 5.15 5.151z" fill="#23f1a8"/><path d="m396.576 250.798v70.011c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-70.011c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843 0 5.151 2.307 5.151 5.151z" fill="#27e19d"/><path d="m324.179 362.016h67.246c2.845 0 5.151 2.306 5.151 5.151v93.376c0 2.845-2.306 5.151-5.151 5.151h-30.866c-2.123 0-4.029-1.303-4.799-3.281l-36.38-93.376c-1.316-3.377 1.175-7.021 4.799-7.021z" fill="#23f1a8"/><path d="m396.576 367.167v93.376c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-93.376c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843 0 5.151 2.308 5.151 5.151z" fill="#27e19d"/></g><g><path d="m269.153 413.978c.01.124.01.247.01.371 0 5.924-7.397 8.87-11.456 4.368-6.768-7.489-16.03-11.239-25.291-11.239s-18.533 3.75-25.291 11.239c-1.36 1.514-3.101 2.184-4.821 2.184-3.482 0-6.84-2.782-6.624-6.923.031-.597.041-1.185.041-1.772 0-19.367-16.236-34.995-35.809-33.996-.124.01-.247.01-.371.01-5.924 0-8.87-7.397-4.368-11.456 7.489-6.758 11.239-16.03 11.239-25.291s-3.75-18.523-11.239-25.291c-1.514-1.36-2.184-3.101-2.184-4.811 0-3.482 2.782-6.84 6.923-6.634.597.031 1.185.041 1.772.041 19.367 0 34.995-16.236 33.996-35.799-.01-.124-.01-.247-.01-.371 0-5.934 7.397-8.87 11.456-4.378 6.758 7.489 16.03 11.239 25.291 11.239 3.76 0 7.51-.618 11.095-1.844l42.526 109.158c-10.591 6.183-17.565 17.916-16.885 31.195z" fill="#fdef63"/><path d="m268.516 417.19c.406-.839.648-1.79.648-2.841 0-.123 0-.247-.01-.371-.68-13.279 6.294-25.013 16.885-31.194l-42.526-109.158c-3.585 1.226-7.335 1.844-11.095 1.844-7.992 0-15.988-2.799-22.374-8.378z" fill="#f3d730"/></g><g><g><path d="m229.374 349.967c-4.267 0-7.726-3.459-7.726-7.726v-29.272c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v29.272c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g><g><path d="m229.374 377.711c-4.267 0-7.726-3.459-7.726-7.726v-2.061c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v2.061c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g></g><g><g><path d="m258.185 86.361h-18.228c-4.267 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h18.228c4.267 0 7.726 3.459 7.726 7.726 0 4.266-3.459 7.726-7.726 7.726z" fill="#f2eff2"/></g><g><path d="m266.269 111.168h-18.229c-4.267 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h18.228c4.267 0 7.726 3.459 7.726 7.726s-3.458 7.726-7.725 7.726z" fill="#f2eff2"/></g></g></g></svg>',mg=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve" width="512" height="512"><g><g><g><path style="fill: #f2eff2" d="M422.485,504.5H89.515c-5.523,0-10-4.477-10-10v-477c0-5.523,4.477-10,10-10h332.971&#10;&#9;&#9;&#9;&#9;c5.523,0,10,4.477,10,10v477C432.485,500.023,428.008,504.5,422.485,504.5z"/></g></g><g><g><path style="fill: #e1dde1" d="M432.49,17.5v477c0,5.52-4.48,10-10,10h-40.03c5.52,0,10-4.48,10-10v-477c0-5.52-4.48-10-10-10&#10;&#9;&#9;&#9;&#9;h40.03C428.01,7.5,432.49,11.98,432.49,17.5z"/></g></g><g><path style="\r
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
        " x1="248.276" y1="107.911" x2="265.97" y2="107.911"/></g></g></svg>`,gg=`<?xml version="1.0" encoding="UTF-8"?><svg version="1.1" id="svg3390" xml:space="preserve" width="682.66669" height="682.66669" viewBox="0 0 682.66669 682.66669" xmlns="http://www.w3.org/2000/svg"><defs id="defs3394"><clipPath clipPathUnits="userSpaceOnUse" id="clipPath3404"><path d="M 0,512 H 512 V 0 H 0 Z" id="path3402"/></clipPath></defs><g id="g3396" transform="matrix(1.3333333,0,0,-1.3333333,0,682.66667)"><g id="g3398"><g id="g3400" clip-path="url(#clipPath3404)"><g id="g3406" transform="translate(451.7344)"><path d="m 0,0 h -391.469 c -11.379,0 -20.603,9.225 -20.603,20.604 v 470.792 c 0,11.379 9.224,20.604 20.603,20.604 L 0,512 c 11.379,0 20.604,-9.225 20.604,-20.604 V 20.604 C 20.604,9.225 11.379,0 0,0" style="fill: #efe6e6; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3408"/></g><g id="g3410" transform="translate(472.3376,41.2072)"><path d="m 0,0 c -216.202,0 -391.468,175.266 -391.468,391.468 v 79.325 h -20.604 c -11.379,0 -20.604,-9.225 -20.604,-20.604 V -20.604 c 0,-11.379 9.225,-20.603 20.604,-20.603 H -20.603 C -9.224,-41.207 0,-31.983 0,-20.604 Z" style="fill: #e2d7d7; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3412"/></g><g id="g3414" transform="translate(235.3964,198.1382)"><path d="M 0,0 H 195.734 V 272.655 H 82.414 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3416"/></g><g id="g3418" transform="translate(235.3964,198.1382)"><path d="M 0,0 H 195.734 V 272.655 H 82.414 Z" style="fill: #5ad6ff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3420"/></g><g id="g3422" transform="translate(80.8692,198.1382)"><path d="m 0,0 h 113.32 l 82.414,272.655 H 0 Z" style="fill: #f4e74d; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3424"/></g><g id="g3426" transform="translate(80.8692,432.6757)"><path d="M 0,0 V -234.537 H 78.01 C 29.021,-169.169 0,-87.974 0,0" style="fill: #eedb00; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3428"/></g><path d="M 431.131,41.207 H 80.869 v 115.724 h 350.262 z" style="fill: #b18cd9; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3430"/><g id="g3432" transform="translate(194.475,156.931)"><path d="m 0,0 h -113.606 v -115.724 h 350.262 v 2.149 C 144.487,-103.933 61.838,-62.31 0,0" style="fill: #996acc; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3434"/></g><g id="g3436" transform="translate(213.2632,94.3332)"><path d="m 0,0 c 0,-10.991 -11.188,-19.901 -24.99,-19.901 -13.801,0 -24.989,8.91 -24.989,19.901 0,10.991 11.188,19.9 24.989,19.9 C -11.188,19.9 0,10.991 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3438"/></g><g id="g3440" transform="translate(298.7368,94.3332)"><path d="m 0,0 c 0,-10.991 11.188,-19.901 24.99,-19.901 13.801,0 24.989,8.91 24.989,19.901 0,10.991 -11.188,19.9 -24.989,19.9 C 11.188,19.9 0,10.991 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3442"/></g><g id="g3444" transform="translate(202.8374,123.7057)"><path d="M 0,0 V -10.216" style="\r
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
            " id="path3454"/></g><g id="g3456" transform="translate(150.0629,447.8862)"><path d="m 0,0 33.436,22.907 h -102.63 v -161.294 l 21.382,72.58 59.96,-46.151 -25.363,71.287 75.636,-2.093 z" style="fill: #fd5c6f; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3458"/></g><g id="g3460" transform="translate(80.8692,432.6757)"><path d="m 0,0 v -123.177 l 10.122,34.358 C 3.502,-60.282 0,-30.55 0,0" style="fill: #f6334c; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3462"/></g><g id="g3464" transform="translate(431.1308,271.141)"><path d="m 0,0 -57.698,-44.41 24.406,68.598 -72.782,-2.014 60.066,41.15 -60.066,41.151 72.782,-2.014 -24.406,68.597 L 0,126.649 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3466"/></g></g></g></g></svg>`,vg=`<?xml version="1.0" encoding="UTF-8"?><svg version="1.1" id="svg5007" xml:space="preserve" width="682.66669" height="682.66669" viewBox="0 0 682.66669 682.66669" xmlns="http://www.w3.org/2000/svg"><defs id="defs5011"><clipPath clipPathUnits="userSpaceOnUse" id="clipPath5021"><path d="M 0,512 H 512 V 0 H 0 Z" id="path5019"/></clipPath></defs><g id="g5013" transform="matrix(1.3333333,0,0,-1.3333333,0,682.66667)"><g id="g5015"><g id="g5017" clip-path="url(#clipPath5021)"><g id="g5023" transform="translate(446,7.5)"><path d="m 0,0 h -380 c -11.046,0 -20,8.954 -20,20 v 457 c 0,11.046 8.954,20 20,20 H 0 c 11.046,0 20,-8.954 20,-20 V 20 C 20,8.954 11.046,0 0,0" style="fill: #efe6e6; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5025"/></g><g id="g5027" transform="translate(465.9996,47.5)"><path d="m 0,0 c -209.868,0 -380,170.132 -380,380 v 77 h -20 c -11.045,0 -20,-8.954 -20,-20 V -20 c 0,-11.046 8.955,-20 20,-20 h 380 c 11.046,0 20,8.954 20,20 z" style="fill: #e2d7d7; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5029"/></g><g id="g5031" transform="translate(236,199.8333)"><path d="M 0,0 H 190 V 264.667 H 80 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5033"/></g><g id="g5035" transform="translate(236,199.8333)"><path d="M 0,0 H 190 V 264.667 H 80 Z" style="fill: #5ad6ff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5037"/></g><g id="g5039" transform="translate(86,199.8333)"><path d="m 0,0 h 110 l 80,264.667 H 0 Z" style="fill: #f4e74d; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5041"/></g><g id="g5043" transform="translate(86,427.4996)"><path d="M 0,0 V -227.666 H 75.725 C 28.171,-164.213 0,-85.397 0,0" style="fill: #eedb00; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5045"/></g><path d="M 426,47.5 H 86 v 112.333 h 340 z" style="fill: #b18cd9; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5047"/><g id="g5049" transform="translate(196.2775,159.8334)"><path d="m 0,0 h -110.278 v -112.333 h 340 v 2.085 C 140.254,-100.888 60.026,-60.484 0,0" style="fill: #996acc; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5051"/></g><g id="g5053" transform="translate(214.5152,99.0695)"><path d="m 0,0 c 0,-10.669 -10.861,-19.318 -24.258,-19.318 -13.397,0 -24.257,8.649 -24.257,19.318 0,10.669 10.86,19.317 24.257,19.317 C -10.861,19.317 0,10.669 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5055"/></g><g id="g5057" transform="translate(297.4848,99.0695)"><path d="m 0,0 c 0,-10.669 10.861,-19.318 24.258,-19.318 13.397,0 24.257,8.649 24.257,19.318 0,10.669 -10.86,19.317 -24.257,19.317 C 10.861,19.317 0,10.669 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5059"/></g><g id="g5061" transform="translate(204.3949,127.5815)"><path d="M 0,0 V -9.916" style="\r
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
            " id="path5107"/></g></g></g></g></svg>`,bg='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><g><g><path d="m427.508 512h-343.02c-5.69 0-10.302-4.612-10.302-10.302v-491.396c0-5.69 4.612-10.302 10.302-10.302h343.02c5.69 0 10.302 4.612 10.302 10.302v491.396c-.001 5.69-4.613 10.302-10.302 10.302z" fill="#f2eff2"/></g></g><path d="m427.512 0h-41.238c5.687 0 10.302 4.615 10.302 10.302v36.12l-18.016 49.462 18.016 36.952v51.701l-13.787 87.003 13.787 55.974v51.669l-18.016 52.406 18.016 34.008v36.1c0 5.687-4.615 10.302-10.302 10.302h41.238c5.687 0 10.302-4.615 10.302-10.302v-491.395c0-5.687-4.615-10.302-10.302-10.302z" fill="#e1dde1"/><path d="m396.6 46.36v86.52c0 2.85-2.31 5.15-5.15 5.15h-110.11l-22.53-48.41 22.53-48.41h110.11c2.84 0 5.15 2.3 5.15 5.15z" fill="#3ad1e0"/><path d="m396.599 46.358v86.525c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#20bfd5"/><path d="m281.34 41.207h-39.904c-2.845 0-5.151 2.306-5.151 5.151v86.525c0 2.845 2.306 5.151 5.151 5.151h39.904z" fill="#23f1a8"/><path d="m304.73 470.79h-77.71l-39.22-20.29-39.23 20.29h-28.03c-2.84 0-5.15-2.3-5.15-5.15v-86.52c0-2.85 2.31-5.15 5.15-5.15h128.92c1.76 0 3.4.89 4.34 2.37l55.27 86.53c2.19 3.43-.27 7.92-4.34 7.92z" fill="#23f1a8"/><g><path d="m227.019 443.104v27.689h-78.446v-27.689c0-21.669 17.569-39.228 39.228-39.228 10.83 0 20.639 4.39 27.729 11.489 7.099 7.1 11.489 16.899 11.489 27.739z" fill="#ae6ad8"/><path d="m227.021 443.101v27.691h-29.061v-27.691c0-10.838-4.389-20.634-11.486-27.732-3.729-3.74-8.211-6.727-13.207-8.715 4.492-1.793 9.406-2.782 14.536-2.782 10.827 0 20.635 4.389 27.732 11.497 7.097 7.098 11.486 16.895 11.486 27.732z" fill="#975bbb"/></g><path d="m304.728 470.793h-30.926c4.069 0 6.531-4.492 4.347-7.922l-55.269-86.525c-.948-1.483-2.586-2.38-4.347-2.38h30.926c1.762 0 3.4.896 4.347 2.38l55.269 86.525c2.184 3.43-.278 7.922-4.347 7.922z" fill="#27e19d"/><path d="m391.448 373.966h-81.106c-4.068 0-6.531 4.495-4.341 7.924l55.269 86.525c.946 1.482 2.583 2.378 4.341 2.378h25.837c2.845 0 5.151-2.306 5.151-5.151v-86.525c0-2.845-2.306-5.151-5.151-5.151z" fill="#ae6ad8"/><path d="m396.599 379.117v86.525c0 2.843-2.308 5.151-5.151 5.151h-25.837c-.907 0-1.772-.237-2.534-.68 1.556-.886 2.596-2.555 2.596-4.471v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#975bbb"/><g><path d="m195.602 46.358v86.525c0 2.845-2.306 5.151-5.151 5.151h-69.91c-2.845 0-5.151-2.306-5.151-5.151v-86.525c0-2.845 2.306-5.151 5.151-5.151h69.91c2.845 0 5.151 2.306 5.151 5.151z" fill="#3ad1e0"/><path d="m195.6 46.358v86.525c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#20bfd5"/></g><g><path d="m396.6 184.39v143.22c0 2.84-2.31 5.15-5.15 5.15h-30.93l-104.53-27.53-104.52 27.53h-30.93c-2.84 0-5.15-2.31-5.15-5.15v-143.22c0-2.84 2.31-5.15 5.15-5.15h47.77l87.68 16.15 87.69-16.15h47.77c2.84 0 5.15 2.31 5.15 5.15z" fill="#fb54b6"/></g><path d="m151.473 332.759c0-57.729 46.798-104.527 104.527-104.527s104.527 46.798 104.527 104.527z" fill="#fb9927"/><path d="m360.522 332.759h-35.397c0-51.694-37.519-94.612-86.824-103.028 5.748-.979 11.662-1.494 17.699-1.494 57.731 0 104.522 46.79 104.522 104.522z" fill="#f98824"/><g><path d="m396.599 184.392v143.216c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-143.216c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#fb33a8"/></g><g><g><path d="m345.43 247.027c-.144 0-.299 0-.453-.01-24.024-1.226-43.947 17.946-43.947 41.722 0 .721.021 1.442.051 2.174.268 5.079-3.853 8.489-8.128 8.489-2.112 0-4.244-.814-5.913-2.678-8.293-9.189-19.676-13.794-31.039-13.794s-22.746 4.605-31.039 13.794c-1.669 1.865-3.801 2.678-5.913 2.678-4.275 0-8.396-3.41-8.128-8.489.031-.731.041-1.453.041-2.174 0-23.777-19.924-42.948-43.937-41.722-.155.01-.309.01-.464.01-7.263 0-10.879-9.076-5.357-14.062 9.189-8.293 13.794-19.666 13.794-31.039 0-7.912-2.225-15.813-6.686-22.685h175.378c-4.461 6.871-6.686 14.773-6.686 22.685 0 11.373 4.605 22.746 13.794 31.039 5.521 4.986 1.905 14.062-5.368 14.062z" fill="#fdef63"/><g><g id="XMLID_00000127012381744132405410000009872483291948348836_"><path d="m280.138 231.696c-4.268 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v.107c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g><g id="XMLID_00000080918978500845250090000017315552773041050031_"><path d="m256 231.696c-4.267 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726 4.268 0 7.726 3.459 7.726 7.726v.107c0 4.267-3.458 7.726-7.726 7.726z" fill="#554e55"/></g><g id="XMLID_00000140711681861242238370000008769002181148908969_"><path d="m231.862 231.696c-4.267 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v.107c.001 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g></g><path d="m345.43 247.037c-.155 0-.299 0-.443-.021-24.034-1.226-43.948 17.956-43.948 41.722 0 .721.01 1.432.052 2.174.258 5.079-3.863 8.499-8.128 8.499-2.122 0-4.255-.824-5.924-2.689-6.954-7.685-16.05-12.167-25.507-13.423 29.968-14.804 50.582-45.678 50.582-81.364 0-7.84-.999-15.442-2.864-22.695h34.429c-4.45 6.871-6.676 14.783-6.676 22.685 0 11.373 4.605 22.757 13.784 31.05 5.532 4.966 1.926 14.062-5.357 14.062z" fill="#f3d730"/></g></g><g><g><g><circle cx="187.8" cy="385.284" fill="#d8b2ec" r="25.455"/></g></g></g><g><g id="XMLID_00000028301319025648580530000009457246182494066313_"><path d="m316.443 111.45c-4.258 0-7.714-3.445-7.726-7.705-.012-4.267 3.438-7.736 7.705-7.747l41.222-.114h.021c4.258 0 7.714 3.445 7.726 7.705.012 4.267-3.438 7.736-7.705 7.747l-41.222.114c-.007 0-.014 0-.021 0z" fill="#f2eff2"/></g><g><path d="m357.665 83.243h-21.761c-4.268 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h21.761c4.268 0 7.726 3.459 7.726 7.726s-3.458 7.726-7.726 7.726z" fill="#f2eff2"/></g></g></g></svg>',wg=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve" width="512" height="512"><g><g><g><path style="fill: #f2eff2" d="M422.485,504.5H89.515c-5.523,0-10-4.477-10-10v-477c0-5.523,4.477-10,10-10h332.971&#10;&#9;&#9;&#9;&#9;c5.523,0,10,4.477,10,10v477C432.485,500.023,428.008,504.5,422.485,504.5z"/></g></g><g><g><path style="fill: #e1dde1" d="M432.49,17.5v477c0,5.52-4.48,10-10,10h-40.03c5.52,0,10-4.48,10-10v-477c0-5.52-4.48-10-10-10&#10;&#9;&#9;&#9;&#9;h40.03C428.01,7.5,432.49,11.98,432.49,17.5z"/></g></g><g><path style="\r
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
        " x1="333.566" y1="80.805" x2="354.689" y2="80.805"/></g></g></svg>`,_g='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-category" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4h6v6h-6z"/><path d="M14 4h6v6h-6z"/><path d="M4 14h6v6h-6z"/><path d="M17 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/></svg>',yg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-check" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 12l5 5l10 -10"/></svg>',kg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-left"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 6l-6 6l6 6"/></svg>',Eg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 6l6 6l-6 6"/></svg>',Sg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-circle-check"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 12l2 2l4 -4"/></svg>',xg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-circle-x"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M10 10l4 4m0 -4l-4 4"/></svg>',Ag=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-desktop" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M7 20h10"/><path d="M9 16v4"/><path d="M15 16v4"/></svg>\r
`,Mg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-floppy" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2"/><path d="M12 14m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M14 4l0 4l-6 0l0 -4"/></svg>',Ig=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-mobile" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M11 4h2"/><path d="M12 17v.01"/></svg>\r
`,Cg=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-tablet" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 4a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1z"/><path d="M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/></svg>\r
`,Og='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-dots-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>',Tg='<svg id="Capa_1" enable-background="new 0 0 512 512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><g><g><path d="m369.32 512h-226.64c-45.516 0-82.414-36.898-82.414-82.414v-347.172c0-45.516 36.898-82.414 82.414-82.414h226.64c45.516 0 82.414 36.898 82.414 82.414v347.171c0 45.517-36.898 82.415-82.414 82.415z" fill="#636978"/></g><g><path d="m225.095 450.189v-388.378c0-34.137 27.673-61.811 61.81-61.811h-144.225c-45.516 0-82.414 36.898-82.414 82.414v347.171c0 45.516 36.898 82.414 82.414 82.414h144.225c-34.137.001-61.81-27.673-61.81-61.81z" fill="#555a66"/></g><g><path d="m369.32 61.811h-226.64c-11.379 0-20.604 9.225-20.604 20.604v336.869c0 11.379 9.225 20.604 20.604 20.604h226.64c11.379 0 20.604-9.225 20.604-20.604v-336.87c0-11.379-9.225-20.603-20.604-20.603z" fill="#96e8ff"/></g><g><path d="m122.076 82.414v336.869c0 11.379 9.225 20.604 20.604 20.604h82.414v-378.076h-82.414c-11.379 0-20.604 9.224-20.604 20.603z" fill="#80dbff"/></g><g><path d="m256 111.277c-27.66-8.24-55.124-9.125-82.742-2.655-5.835 1.367-9.975 6.555-9.975 12.548v95.771c0 6.566 6.064 11.463 12.479 10.063 23.872-5.21 47.636-4.921 71.52.866 5.731 1.389 11.704 1.389 17.435 0 23.884-5.788 47.648-6.077 71.52-.866 6.415 1.4 12.479-3.497 12.479-10.063 0-40.343 0-55.429 0-95.771 0-5.993-4.139-11.181-9.975-12.548-27.617-6.471-55.081-5.585-82.741 2.655z" fill="#fff"/></g><g><path d="m173.258 108.622c-5.835 1.367-9.975 6.555-9.975 12.548v95.771c0 6.566 6.064 11.463 12.479 10.063 23.872-5.21 47.636-4.921 71.52.866 2.866.694 5.791 1.041 8.717 1.041v-117.634c-27.659-8.24-55.123-9.126-82.741-2.655z" fill="#f5fafc"/></g><g><path d="m205.037 104.432c-10.584.315-21.171 1.704-31.781 4.19-5.834 1.367-9.973 6.56-9.973 12.552v95.761c0 6.547 6.037 11.478 12.432 10.08 23.888-5.221 47.667-4.935 71.567.856 2.866.694 8.717 1.042 8.717 1.042 0-13.231-13.741-21.854-26.952-27.087-14.54-5.759-24.011-19.905-24.011-35.544v-61.85z" fill="#e1f1fa"/></g><g><g><path d="m338.414 289.266h-164.829c-4.142 0-7.5-3.357-7.5-7.5s3.358-7.5 7.5-7.5h164.829c4.143 0 7.5 3.357 7.5 7.5s-3.357 7.5-7.5 7.5z" fill="#19cffc"/></g><g><path d="m338.414 330.473h-164.829c-4.142 0-7.5-3.357-7.5-7.5s3.358-7.5 7.5-7.5h164.829c4.143 0 7.5 3.357 7.5 7.5s-3.357 7.5-7.5 7.5z" fill="#19cffc"/></g><g><g><path d="m191.667 385.134c-4.142 0-7.5-3.357-7.5-7.5v-12.362c0-4.143 3.358-7.5 7.5-7.5s7.5 3.357 7.5 7.5v12.362c0 4.142-3.358 7.5-7.5 7.5z" fill="#495560"/></g><g><path d="m320.333 385.134c-4.143 0-7.5-3.357-7.5-7.5v-12.362c0-4.143 3.357-7.5 7.5-7.5s7.5 3.357 7.5 7.5v12.362c0 4.142-3.357 7.5-7.5 7.5z" fill="#495560"/></g><g><path d="m256 392.493c-8.668 0-16.911-3.754-22.615-10.3-2.721-3.123-2.396-7.86.727-10.582 3.122-2.721 7.86-2.396 10.582.727 2.855 3.276 6.976 5.155 11.307 5.155s8.452-1.879 11.307-5.155c2.723-3.122 7.457-3.447 10.582-.727 3.122 2.722 3.448 7.459.727 10.582-5.706 6.546-13.949 10.3-22.617 10.3z" fill="#495560"/></g></g></g></g><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/></svg>',Lg=`<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve"><g><path style="fill: #636978" d="M366,504.5H146c-44.183,0-80-35.817-80-80v-337c0-44.183,35.817-80,80-80h220&#10;&#9;&#9;c44.183,0,80,35.817,80,80v337C446,468.683,410.183,504.5,366,504.5z"/><path style="fill: #555a66" d="M226,444.5v-377c0-33.137,26.863-60,60-60H146c-44.183,0-80,35.817-80,80v337&#10;&#9;&#9;c0,44.183,35.817,80,80,80h140C252.863,504.5,226,477.637,226,444.5z"/><path style="fill: #96e8ff" d="M366,67.5H146c-11.046,0-20,8.954-20,20v327c0,11.046,8.954,20,20,20h220c11.046,0,20-8.954,20-20&#10;&#9;&#9;v-327C386,76.454,377.046,67.5,366,67.5z"/><path style="fill: #80dbff" d="M126,87.5v327c0,11.046,8.954,20,20,20h80v-367h-80C134.954,67.5,126,76.454,126,87.5z"/><path style="fill: #ffffff" d="M256,115.517c-26.85-7.998-53.509-8.858-80.318-2.577c-5.664,1.327-9.682,6.363-9.682,12.18&#10;&#9;&#9;c0,39.161,0,53.805,0,92.965c0,6.374,5.886,11.128,12.113,9.768c23.172-5.058,46.241-4.777,69.425,0.841&#10;&#9;&#9;c5.563,1.348,11.361,1.348,16.924,0c23.184-5.618,46.252-5.898,69.425-0.841c6.227,1.359,12.113-3.395,12.113-9.768&#10;&#9;&#9;c0-39.161,0-53.805,0-92.965c0-5.818-4.018-10.853-9.682-12.18C309.509,106.659,282.85,107.518,256,115.517z"/><path style="fill: #f5fafc" d="M175.682,112.94c-5.664,1.327-9.682,6.363-9.682,12.18c0,39.161,0,53.805,0,92.965&#10;&#9;&#9;c0,6.374,5.886,11.128,12.113,9.769c23.172-5.058,46.241-4.777,69.425,0.841c2.782,0.674,5.622,1.011,8.462,1.011V115.517&#10;&#9;&#9;C229.15,107.518,202.491,106.659,175.682,112.94z"/><path style="fill: #e1f1fa" d="M206.53,108.873c-10.274,0.306-20.551,1.654-30.85,4.067c-5.663,1.327-9.681,6.368-9.681,12.184&#10;&#9;&#9;c0,39.155,0,53.801,0,92.955c0,6.355,5.86,11.141,12.068,9.785c23.188-5.068,46.271-4.791,69.47,0.831&#10;&#9;&#9;c2.782,0.674,8.462,1.011,8.462,1.011c0-12.844-13.338-21.214-26.163-26.293c-14.114-5.59-23.307-19.322-23.307-34.502V108.873z"/><g><path style="\r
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
          " d="&#10;&#9;&#9;&#9;&#9;M239.536,373.713c4.003,4.594,9.892,7.501,16.464,7.501c6.572,0,12.461-2.907,16.464-7.501"/></g></g></g><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/></svg>`,Rg='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><path d="m449.945 61.818v388.363c0 34.144-27.684 61.818-61.818 61.818h-264.254c-34.134 0-61.818-27.674-61.818-61.818v-388.363c0-34.144 27.684-61.818 61.818-61.818h264.253c34.135 0 61.819 27.674 61.819 61.818z" fill="#808fa4"/><path d="m188.464 512h-64.59c-34.134 0-61.818-27.674-61.818-61.818v-388.364c-.001-34.144 27.683-61.818 61.817-61.818h50.341c-7.367 6.574-15.218 18.092-15.218 37.359v423.909c.001 0-.215 30.24 29.468 50.732z" fill="#64768e"/><path d="m418.912 61.942v147.509l-194.274 13.033 77.912-191.451h85.453c17.072 0 30.909 13.837 30.909 30.909z" fill="#c5ced6"/><path d="m271.516 31.033-46.878 191.451-65.641-6.501-65.909-6.532 20.843-140.421 45.365-37.997z" fill="#abb6c4"/><path d="m159.296 31.033c-.196 2.009-.299 4.121-.299 6.326v178.624l-65.909-6.532v-147.509c0-17.072 13.837-30.909 30.909-30.909z" fill="#9ca9ba"/><path d="m313.676 222.484-18.885 196.428h-135.794l-51.732-35.968-14.177-142.46 65.909-5.379z" fill="#c5ced6"/><path d="m93.088 240.484 65.909-5.378v183.807h-35c-17.072 0-30.909-13.837-30.909-30.909z" fill="#abb6c4"/><path d="m418.912 240.484v147.519c0 17.072-13.837 30.909-30.909 30.909h-62.19l-12.137-196.428z" fill="#64768e"/><path d="m287.487 480.971h-62.974c-8.317 0-15.059-6.742-15.059-15.059v-.913c0-8.317 6.742-15.059 15.059-15.059h62.974c8.317 0 15.059 6.742 15.059 15.059v.913c0 8.316-6.743 15.059-15.059 15.059z" fill="#64768e"/><path d="m418.912 209.451v31.033h-77.644c-8.531 0-15.455 6.924-15.455 15.455v162.974h-31.022v-162.975c0-8.531-6.923-15.455-15.455-15.455h-120.34l-13.147-13.27 13.147-17.763h44.138c6.718 0 12.673-4.348 14.723-10.746l53.658-167.672h31.033l-50.65 158.255c-3.183 9.974 4.255 20.163 14.723 20.163h152.291z" fill="#e8ecf9"/><path d="m93.088 209.451h65.909v31.033h-65.909z" fill="#d7ddf5"/><g><g><path d="m129.509 332.474c-4.268 0-7.727-3.459-7.727-7.727v-12.364c0-4.268 3.459-7.727 7.727-7.727s7.727 3.459 7.727 7.727v12.364c0 4.268-3.459 7.727-7.727 7.727z" fill="#495560"/></g><g><path d="m258.191 332.474c-4.268 0-7.727-3.459-7.727-7.727v-12.364c0-4.268 3.459-7.727 7.727-7.727s7.727 3.459 7.727 7.727v12.364c.001 4.268-3.458 7.727-7.727 7.727z" fill="#495560"/></g><path d="m223.825 324.391c-4.268 0-7.727 3.459-7.727 7.727 0 3.952-3.215 7.167-7.166 7.167-3.952 0-7.167-3.215-7.167-7.167 0-4.268-3.459-7.727-7.727-7.727s-7.727 3.459-7.727 7.727c0 3.952-3.215 7.167-7.166 7.167-3.952 0-7.167-3.215-7.167-7.167 0-4.268-3.459-7.727-7.727-7.727s-7.727 3.459-7.727 7.727c0 12.473 10.148 22.621 22.621 22.621 5.7 0 10.911-2.124 14.894-5.616 3.982 3.492 9.193 5.616 14.894 5.616 12.473 0 22.62-10.148 22.62-22.621-.001-4.268-3.46-7.727-7.728-7.727z" fill="#495560"/></g></g></svg>',$g=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 511.941 511.941" xml:space="preserve" width="512" height="512"><g><g><path style="fill: #808fa4" d="M444.211,67.5v376.94c0,33.14-26.87,60-60,60H127.73c-33.13,0-60-26.86-60-60V67.5&#10;&#9;&#9;&#9;c0-33.14,26.87-60,60-60h256.48C417.341,7.5,444.211,34.361,444.211,67.5z"/><path style="fill: #64768e" d="M190.421,504.44h-62.69c-33.13,0-60-26.86-60-60V67.5c0-33.14,26.87-60,60-60h48.86&#10;&#9;&#9;&#9;c-7.15,6.38-14.77,17.56-14.77,36.26v411.44C161.821,455.201,161.611,484.551,190.421,504.44z"/><path style="fill: #c5ced6" d="M414.091,67.62v143.17l-188.56,12.65l75.62-185.82h82.94&#10;&#9;&#9;&#9;C400.661,37.62,414.091,51.051,414.091,67.62z"/><polygon style="fill: #abb6c4" points="271.031,37.62 225.531,223.44 161.821,217.131 97.85,210.79 118.08,74.5 162.111,37.62 &#9;&#9;&#10;&#9;&#9;&#9;"/><path style="fill: #9ca9ba" d="M162.111,37.62c-0.19,1.95-0.29,4-0.29,6.14v173.37l-63.97-6.34V67.62c0-16.57,13.43-30,30-30&#10;&#9;&#9;&#9;H162.111z"/><polygon style="fill: #c5ced6" points="311.951,223.44 293.62,414.091 161.821,414.091 111.611,379.181 97.85,240.911 &#10;&#9;&#9;&#9;161.821,235.69 &#9;&#9;"/><path style="fill: #abb6c4" d="M97.85,240.911l63.97-5.22v178.4h-33.97c-16.57,0-30-13.43-30-30V240.911z"/><path style="fill: #64768e" d="M414.091,240.911v143.18c0,16.57-13.43,30-30,30h-60.36l-11.78-190.65L414.091,240.911z"/><path style="fill: #64768e" d="M286.088,474.324h-60.235c-8.317,0-15.059-6.742-15.059-15.059v0&#10;&#9;&#9;&#9;c0-8.317,6.742-15.059,15.059-15.059h60.235c8.317,0,15.059,6.742,15.059,15.059v0&#10;&#9;&#9;&#9;C301.147,467.581,294.405,474.324,286.088,474.324z"/><path style="fill: #e8ecf9" d="M414.091,210.79v30.12h-75.36c-8.28,0-15,6.72-15,15v158.18h-30.11v-158.18c0-8.28-6.72-15-15-15&#10;&#9;&#9;&#9;h-116.8l-12.76-12.88l12.76-17.24h42.84c6.52,0,12.3-4.22,14.29-10.43l52.08-162.74h30.12l-49.16,153.6&#10;&#9;&#9;&#9;c-3.09,9.68,4.13,19.57,14.29,19.57H414.091z"/><rect x="97.85" y="210.79" style="fill: #d7ddf5" width="63.97" height="30.12"/></g><g><path style="\r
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
            " d="M224.742,329.85&#10;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456s-14.456-6.472-14.456-14.456"/></g></g></g></g></svg>`,Pg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-external-link" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/><path d="M11 13l9 -9"/><path d="M15 4h5v5"/></svg>',Dg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-eye" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/></svg>',Bg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-eye-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/><path d="M3 3l18 18"/></svg>',zg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-file-download" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M12 17v-6"/><path d="M9.5 14.5l2.5 2.5l2.5 -2.5"/></svg>',Ng='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-file-percent"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 17l4 -4"/><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M10 13h.01"/><path d="M14 17h.01"/></svg>',Hg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-folder-open"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 19l2.757 -7.351a1 1 0 0 1 .936 -.649h12.307a1 1 0 0 1 .986 1.164l-.996 5.211a2 2 0 0 1 -1.964 1.625h-14.026a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v2" /></svg>',Fg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-hand-click"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5"/><path d="M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5"/><path d="M14 10.5a1.5 1.5 0 0 1 3 0v1.5"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47"/><path d="M5 3l-1 -1"/><path d="M4 7h-1"/><path d="M14 3l1 -1"/><path d="M15 6h1"/></svg>',Gg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-help"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 17l0 .01"/><path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"/></svg>',Wg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-info-circle"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 9h.01"/><path d="M11 12h1v4h1"/></svg>',Ug='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-keyboard" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M2 6m0 2a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z"/><path d="M6 10l0 .01"/><path d="M10 10l0 .01"/><path d="M14 10l0 .01"/><path d="M18 10l0 .01"/><path d="M6 14l0 .01"/><path d="M18 14l0 .01"/><path d="M10 14l4 .01"/></svg>',Vg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-bottombar"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M4 15l16 0"/></svg>',qg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-bottombar-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M4 15h1"/><path d="M19 15h1"/><path d="M9 15h1"/><path d="M14 15h1"/></svg>',Zg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-dashboard"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" /><path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" /><path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" /><path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" /></svg>',jg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M9 4l0 16"/></svg>',Kg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M9 4v1"/><path d="M9 9v1"/><path d="M9 14v1"/><path d="M9 19v1"/></svg>',Yg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M15 4l0 16"/></svg>',Xg='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-right-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M15 4v1"/><path d="M15 9v1"/><path d="M15 14v1"/><path d="M15 19v1"/></svg>',Jg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-list-numbers" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M11 6h9"/><path d="M11 12h9"/><path d="M12 18h8"/><path d="M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4"/><path d="M6 10v-6l-2 2"/></svg>',Qg='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-loader-2" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 3a9 9 0 1 0 9 9"/></svg>',e5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-location-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 18l-2 -4l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-3.14 8.697"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',t5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-menu-2" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/></svg>',r5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-menu-deep"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6h16"/><path d="M7 12h13"/><path d="M10 18h10"/></svg>',n5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-message" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 9h8"/><path d="M8 13h6"/><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z"/></svg>',i5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-moon" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/></svg>',o5='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><path d="m449.945 61.818v388.363c0 34.144-27.684 61.818-61.818 61.818h-264.253c-34.134 0-61.818-27.674-61.818-61.818v-388.363c-.001-34.144 27.684-61.818 61.818-61.818h264.253c34.133 0 61.818 27.674 61.818 61.818z" fill="#e8ecf9"/><path d="m207.555 512h-83.681c-34.134 0-61.818-27.674-61.818-61.818v-388.364c-.001-34.144 27.684-61.818 61.818-61.818h79.993c-11.292 3.421-26.809 12.446-26.809 36.256v436.87c0 26.479 19.854 35.783 30.497 38.874z" fill="#d7ddf5"/><path d="m403.396 62.004v139.751c0 8.541-6.924 15.455-15.455 15.455h-210.883l-51.556-21.729v-124.699l51.556-24.233h210.883c8.531 0 15.455 6.913 15.455 15.455z" fill="#c5ced6"/><path d="m177.058 46.549v170.66h-52.999c-8.531 0-15.455-6.913-15.455-15.455v-139.75c0-8.541 6.924-15.455 15.455-15.455z" fill="#abb6c4"/><path d="m217.209 279.213v8.036l-40.151 41.769-8.809 9.17-59.644 4.307 12.333-53.195 56.121-25.541h24.696c8.541-.001 15.454 6.923 15.454 15.454z" fill="#c5ced6"/><path d="m124.059 263.758h52.999v65.26l-8.809 9.17-59.644 4.307v-63.281c-.001-8.532 6.923-15.456 15.454-15.456z" fill="#abb6c4"/><path d="m217.209 334.365v60.407l-40.151 43.438-4.204 4.543-64.25-8.634 8.573-21.379-8.573-26.551 50.743-51.824z" fill="#c5ced6"/><path d="m177.058 334.365v103.845l-4.204 4.543-64.25-8.634v-47.93l50.743-51.824z" fill="#abb6c4"/><path d="m217.209 287.249v47.116c-2.823 1.731-5.121 4.368-6.388 7.696-2.359 6.182-8.253 9.984-14.496 9.984-1.844 0-3.719-.33-5.543-1.03-.546-.206-1.092-.381-1.638-.525-1.298-.34-2.596-.505-3.895-.505-2.916 0-5.749.824-8.191 2.339l-11.045-14.888 11.045-32.29c1.03.165 2.061.433 3.07.824.587.227 1.175.412 1.772.556 1.247.319 2.514.474 3.771.474 6.244 0 12.137-3.802 14.496-9.984.082-.206.165-.412.258-.608 2.493-5.821 8.191-9.376 14.239-9.376.845.001 1.69.073 2.545.217z" fill="#808fa4"/><path d="m177.058 305.146v47.178c-2.782 1.731-5.049 4.348-6.305 7.645-.196.505-.402.989-.649 1.453-2.669 5.316-8.108 8.521-13.847 8.521-.309 0-.618-.01-.927-.031-1.535-.093-3.091-.412-4.605-.999-1.824-.701-3.699-1.03-5.543-1.03-6.244 0-12.137 3.802-14.496 9.984s-8.242 9.984-14.496 9.984c-1.834 0-3.709-.33-5.533-1.03-.68-.258-1.36-.474-2.05-.628v-43.695c5.038-1.02 9.458-4.523 11.426-9.674 2.359-6.182 8.253-9.984 14.496-9.984 1.844 0 3.709.33 5.533 1.03 1.824.701 3.709 1.03 5.553 1.03 1.113 0 2.226-.124 3.297-.361 2.895-.629 5.574-2.081 7.686-4.193 1.494-1.494 2.699-3.318 3.503-5.419 2.359-6.182 8.242-9.984 14.496-9.984.813-.003 1.637.058 2.461.203z" fill="#64768e"/><path d="m217.209 394.772v55.224c0 8.541-6.913 15.455-15.455 15.455h-24.696l-15.516-24.284 15.516-28.426c1.885-1.618 3.4-3.719 4.348-6.202 2.359-6.172 8.253-9.973 14.496-9.973 1.844 0 3.719.33 5.543 1.03 1.824.701 3.689 1.03 5.533 1.03 1.175 0 2.349-.134 3.472-.402h.01c2.494-.578 4.822-1.762 6.749-3.452z" fill="#808fa4"/><path d="m166.91 416.522c3.74 0 7.346-1.36 10.148-3.781v52.71h-52.999c-8.531 0-15.455-6.913-15.455-15.455v-15.877c3.802-1.968 8.397-2.37 12.704-.721 1.824.701 3.699 1.03 5.543 1.03 6.244 0 12.137-3.802 14.496-9.984s8.242-9.984 14.496-9.984c1.834 0 3.709.33 5.533 1.03 1.824.702 3.7 1.032 5.534 1.032z" fill="#64768e"/><path d="m403.396 351.612v98.384c0 8.541-6.924 15.455-15.455 15.455h-69.051l-55.132-93.686v-92.552c0-8.531 6.924-15.455 15.455-15.455h62.91z" fill="#808fa4"/><path d="m380.121 333.572-61.231 131.879h-39.677c-8.531 0-15.455-6.913-15.455-15.455v-78.231l77.572-53.699z" fill="#abb6c4"/><path d="m403.396 279.213v72.4c-7.058 3.359-14.95 5.234-23.275 5.234-3.534 0-6.996-.34-10.344-.989-17.34-3.338-31.744-14.929-38.956-30.518-3.215-6.924-5.007-14.651-5.007-22.79 0-15.197 6.244-28.941 16.31-38.791h45.818c8.53-.001 15.454 6.923 15.454 15.454z" fill="#c5ced6"/><g><g><ellipse cx="172.744" cy="147.233" fill="#fff" rx="30.72" ry="24.464"/><ellipse cx="339.256" cy="147.233" fill="#fff" rx="30.72" ry="24.464"/><path d="m285.787 117.781c-4.268 0-7.727 3.46-7.727 7.727 0 3.952-3.215 7.166-7.166 7.166s-7.166-3.215-7.166-7.166c0-4.268-3.46-7.727-7.727-7.727-4.268 0-7.727 3.46-7.727 7.727 0 3.952-3.215 7.166-7.166 7.166-3.952 0-7.166-3.215-7.166-7.166 0-4.268-3.46-7.727-7.727-7.727-4.268 0-7.727 3.46-7.727 7.727 0 12.473 10.148 22.621 22.621 22.621 5.701 0 10.911-2.124 14.894-5.616 3.982 3.492 9.193 5.616 14.894 5.616 12.473 0 22.621-10.148 22.621-22.621-.003-4.267-3.463-7.727-7.731-7.727z" fill="#495560"/></g><g><path d="m206.795 121.062c-4.268 0-7.727-3.46-7.727-7.727 0-3.559-2.896-6.454-6.455-6.454s-6.455 2.895-6.455 6.454c0 4.268-3.46 7.727-7.727 7.727-4.268 0-7.727-3.46-7.727-7.727 0-12.081 9.829-21.909 21.91-21.909s21.91 9.828 21.91 21.909c-.001 4.267-3.461 7.727-7.729 7.727z" fill="#495560"/></g><g><path d="m333.569 121.062c-4.268 0-7.727-3.46-7.727-7.727 0-3.559-2.896-6.454-6.455-6.454s-6.455 2.895-6.455 6.454c0 4.268-3.46 7.727-7.727 7.727-4.268 0-7.727-3.46-7.727-7.727 0-12.081 9.829-21.909 21.91-21.909s21.91 9.828 21.91 21.909c-.001 4.267-3.461 7.727-7.729 7.727z" fill="#495560"/></g></g></g></svg>',a5=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 511.94 511.94" xml:space="preserve" width="512" height="512"><g><g><path style="fill: #e8ecf9" d="M444.21,67.5v376.94c0,33.14-26.87,60-60,60H127.73c-33.13,0-60-26.86-60-60V67.5&#10;&#9;&#9;&#9;c0-33.14,26.87-60,60-60h256.48C417.34,7.5,444.21,34.36,444.21,67.5z"/><path style="fill: #d7ddf5" d="M208.95,504.44h-81.22c-33.13,0-60-26.86-60-60V67.5c0-33.14,26.87-60,60-60h77.64&#10;&#9;&#9;&#9;c-10.96,3.32-26.02,12.08-26.02,35.19v424.02C179.35,492.41,198.62,501.44,208.95,504.44z"/><path style="fill: #c5ced6" d="M399.03,67.68v135.64c0,8.29-6.72,15-15,15H179.35l-50.04-21.09V76.2l50.04-23.52h204.68&#10;&#9;&#9;&#9;C392.31,52.68,399.03,59.39,399.03,67.68z"/><path style="fill: #abb6c4" d="M179.35,52.68v165.64h-51.44c-8.28,0-15-6.71-15-15V67.68c0-8.29,6.72-15,15-15H179.35z"/><path style="fill: #c5ced6" d="M218.32,278.5v7.8l-38.97,40.54l-8.55,8.9l-57.89,4.18l11.97-51.63l54.47-24.79h23.97&#10;&#9;&#9;&#9;C211.61,263.5,218.32,270.22,218.32,278.5z"/><path style="fill: #abb6c4" d="M127.91,263.5h51.44v63.34l-8.55,8.9l-57.89,4.18V278.5C112.91,270.22,119.63,263.5,127.91,263.5z"/><polygon style="fill: #c5ced6" points="218.32,332.03 218.32,390.66 179.35,432.82 175.27,437.23 112.91,428.85 121.23,408.1 &#10;&#9;&#9;&#9;112.91,382.33 162.16,332.03 &#9;&#9;"/><polygon style="fill: #abb6c4" points="179.35,332.03 179.35,432.82 175.27,437.23 112.91,428.85 112.91,382.33 162.16,332.03 &#9;&#9;&#10;&#9;&#9;&#9;"/><path style="fill: #808fa4" d="M218.32,286.3v45.73c-2.74,1.68-4.97,4.24-6.2,7.47c-2.29,6-8.01,9.69-14.07,9.69&#10;&#9;&#9;&#9;c-1.79,0-3.61-0.32-5.38-1c-0.53-0.2-1.06-0.37-1.59-0.51c-1.26-0.33-2.52-0.49-3.78-0.49c-2.83,0-5.58,0.8-7.95,2.27&#10;&#9;&#9;&#9;l-10.72-14.45l10.72-31.34c1,0.16,2,0.42,2.98,0.8c0.57,0.22,1.14,0.4,1.72,0.54c1.21,0.31,2.44,0.46,3.66,0.46&#10;&#9;&#9;&#9;c6.06,0,11.78-3.69,14.07-9.69c0.08-0.2,0.16-0.4,0.25-0.59c2.42-5.65,7.95-9.1,13.82-9.1&#10;&#9;&#9;&#9;C216.67,286.09,217.49,286.16,218.32,286.3z"/><path style="fill: #64768e" d="M179.35,303.67v45.79c-2.7,1.68-4.9,4.22-6.12,7.42c-0.19,0.49-0.39,0.96-0.63,1.41&#10;&#9;&#9;&#9;c-2.59,5.16-7.87,8.27-13.44,8.27c-0.3,0-0.6-0.01-0.9-0.03c-1.49-0.09-3-0.4-4.47-0.97c-1.77-0.68-3.59-1-5.38-1&#10;&#9;&#9;&#9;c-6.06,0-11.78,3.69-14.07,9.69s-8,9.69-14.07,9.69c-1.78,0-3.6-0.32-5.37-1c-0.66-0.25-1.32-0.46-1.99-0.61v-42.41&#10;&#9;&#9;&#9;c4.89-0.99,9.18-4.39,11.09-9.39c2.29-6,8.01-9.69,14.07-9.69c1.79,0,3.6,0.32,5.37,1c1.77,0.68,3.6,1,5.39,1&#10;&#9;&#9;&#9;c1.08,0,2.16-0.12,3.2-0.35c2.81-0.61,5.41-2.02,7.46-4.07c1.45-1.45,2.62-3.22,3.4-5.26c2.29-6,8-9.69,14.07-9.69&#10;&#9;&#9;&#9;C177.75,303.47,178.55,303.53,179.35,303.67z"/><path style="fill: #808fa4" d="M218.32,390.66v53.6c0,8.29-6.71,15-15,15h-23.97l-15.06-23.57l15.06-27.59&#10;&#9;&#9;&#9;c1.83-1.57,3.3-3.61,4.22-6.02c2.29-5.99,8.01-9.68,14.07-9.68c1.79,0,3.61,0.32,5.38,1c1.77,0.68,3.58,1,5.37,1&#10;&#9;&#9;&#9;c1.14,0,2.28-0.13,3.37-0.39h0.01C214.19,393.45,216.45,392.3,218.32,390.66z"/><path style="fill: #64768e" d="M169.5,411.77c3.63,0,7.13-1.32,9.85-3.67v51.16h-51.44c-8.28,0-15-6.71-15-15v-15.41&#10;&#9;&#9;&#9;c3.69-1.91,8.15-2.3,12.33-0.7c1.77,0.68,3.59,1,5.38,1c6.06,0,11.78-3.69,14.07-9.69c2.29-6,8-9.69,14.07-9.69&#10;&#9;&#9;&#9;c1.78,0,3.6,0.32,5.37,1C165.9,411.45,167.72,411.77,169.5,411.77z"/><path style="fill: #808fa4" d="M399.03,348.77v95.49c0,8.29-6.72,15-15,15h-67.02l-53.51-90.93V278.5c0-8.28,6.72-15,15-15h61.06&#10;&#9;&#9;&#9;L399.03,348.77z"/><path style="fill: #abb6c4" d="M376.44,331.26l-59.43,128H278.5c-8.28,0-15-6.71-15-15v-75.93l75.29-52.12L376.44,331.26z"/><path style="fill: #c5ced6" d="M399.03,278.5v70.27c-6.85,3.26-14.51,5.08-22.59,5.08c-3.43,0-6.79-0.33-10.04-0.96&#10;&#9;&#9;&#9;c-16.83-3.24-30.81-14.49-37.81-29.62c-3.12-6.72-4.86-14.22-4.86-22.12c0-14.75,6.06-28.09,15.83-37.65h44.47&#10;&#9;&#9;&#9;C392.31,263.5,399.03,270.22,399.03,278.5z"/><g><g><ellipse style="fill: #ffffff" cx="175.162" cy="150.402" rx="29.816" ry="23.744"/><ellipse style="fill: #ffffff" cx="336.778" cy="150.402" rx="29.816" ry="23.744"/></g></g></g><g><path style="\r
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
          " d="&#10;&#9;&#9;&#9;&#9;M303.727,117.501c0-7.602,6.163-13.765,13.765-13.765c7.602,0,13.765,6.163,13.765,13.765"/></g></g></g></svg>`,s5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-palette" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"/><path d="M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>',l5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-pencil" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/></svg>',c5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-pencil-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',d5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-photo" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/></svg>',u5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-photo-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 8h.01"/><path d="M7 3h11a3 3 0 0 1 3 3v11m-.856 3.099a2.991 2.991 0 0 1 -2.144 .901h-12a3 3 0 0 1 -3 -3v-12c0 -.845 .349 -1.608 .91 -2.153"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M16.33 12.338c.574 -.054 1.155 .166 1.67 .662l3 3"/><path d="M3 3l18 18" color="orange"/></svg>',h5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-pin"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/></svg>',f5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-player-pause" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/></svg>',p5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-player-play" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 4v16l13 -8z"/></svg>',m5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-refresh" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>',g5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-settings" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></svg>',v5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-settings-off"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9.451 5.437c.418 -.218 .75 -.609 .874 -1.12c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35c-.486 .118 -.894 .44 -1.123 .878m-.188 3.803c-.517 .523 -1.349 .734 -2.125 .262a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.472 -.774 -.262 -1.604 .259 -2.121"/><path d="M9.889 9.869a3 3 0 1 0 4.226 4.26m.592 -3.424a3.012 3.012 0 0 0 -1.419 -1.415"/><path d="M3 3l18 18"/></svg>',b5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-spacing-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 20h-2a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h2"/><path d="M4 20h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M12 8v8"/></svg>',w5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-spacing-vertical" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20v-2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2"/><path d="M4 4v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M16 12h-8"/></svg>',_5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-sun" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/></svg>',y5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-trash" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>',k5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-world-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 12a9 9 0 1 0 -8.979 9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h8.9"/><path d="M11.5 3a17 17 0 0 0 0 18"/><path d="M12.5 3a16.992 16.992 0 0 1 2.522 10.376"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',E5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-x" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>',S5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-zoom"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>',x5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-cancel" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M8 8l4 4"/><path d="M12 8l-4 4"/><path d="M21 21l-6 -6"/></svg>',A5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-in" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M7 10l6 0"/><path d="M10 7l0 6"/><path d="M21 21l-6 -6"/></svg>',M5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-in-area" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 13v4"/><path d="M13 15h4"/><path d="M15 15m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M22 22l-3 -3"/><path d="M6 18h-1a2 2 0 0 1 -2 -2v-1"/><path d="M3 11v-1"/><path d="M3 6v-1a2 2 0 0 1 2 -2h1"/><path d="M10 3h1"/><path d="M15 3h1a2 2 0 0 1 2 2v1"/></svg>',I5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-out" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M7 10l6 0"/><path d="M21 21l-6 -6"/></svg>',C5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-out-area" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13 15h4"/><path d="M15 15m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M22 22l-3 -3"/><path d="M6 18h-1a2 2 0 0 1 -2 -2v-1"/><path d="M3 11v-1"/><path d="M3 6v-1a2 2 0 0 1 2 -2h1"/><path d="M10 3h1"/><path d="M15 3h1a2 2 0 0 1 2 2v1"/></svg>',O5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-pan" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M17 17l-2.5 -2.5"/><path d="M10 5l2 -2l2 2"/><path d="M19 10l2 2l-2 2"/><path d="M5 10l-2 2l2 2"/><path d="M10 19l2 2l2 -2"/></svg>',T5=pn({IconAdjustmentsHorizontal:()=>Wm,IconAlertCircle:()=>Um,IconApiBook:()=>Vm,IconArrowAutofitDown:()=>qm,IconArrowAutofitHeight:()=>Zm,IconArrowAutofitLeft:()=>jm,IconArrowAutofitRight:()=>Km,IconArrowAutofitWidth:()=>Ym,IconArrowBigLeft:()=>Xm,IconArrowBigRight:()=>Jm,IconArrowsHorizontal:()=>Qm,IconArrowsLeftRight:()=>eg,IconArrowsMove:()=>tg,IconArrowsMoveVertical:()=>rg,IconArrowsVertical:()=>ng,IconBook:()=>ig,IconBookArrowLeft:()=>og,IconBookArrowRight:()=>ag,IconBookOff:()=>sg,IconBookUpload:()=>lg,IconBookmark:()=>cg,IconBookmarkOff:()=>dg,IconBookmarks:()=>ug,IconBooksReturn:()=>hg,IconBoxAlignTop:()=>fg,IconCategory:()=>_g,IconCheck:()=>yg,IconChevronLeft:()=>kg,IconChevronRight:()=>Eg,IconCircleCheck:()=>Sg,IconCircleX:()=>xg,IconComic1:()=>mg,IconComic1Flat:()=>pg,IconComic2:()=>vg,IconComic2Flat:()=>gg,IconComic3:()=>wg,IconComic3Flat:()=>bg,IconDeviceDesktop:()=>Ag,IconDeviceFloppy:()=>Mg,IconDeviceMobile:()=>Ig,IconDeviceTablet:()=>Cg,IconDotsVertical:()=>Og,IconEReader1:()=>Lg,IconEReader1Flat:()=>Tg,IconEReader2:()=>$g,IconEReader2Flat:()=>Rg,IconExternalLink:()=>Pg,IconEye:()=>Dg,IconEyeOff:()=>Bg,IconFileDownload:()=>zg,IconFilePercent:()=>Ng,IconFolderOpen:()=>Hg,IconHandClick:()=>Fg,IconHelp:()=>Gg,IconInfoCircle:()=>Wg,IconKeyboard:()=>Ug,IconLayoutBottombar:()=>Vg,IconLayoutBottombarInactive:()=>qg,IconLayoutDashboard:()=>Zg,IconLayoutSidebar:()=>jg,IconLayoutSidebarInactive:()=>Kg,IconLayoutSidebarRight:()=>Yg,IconLayoutSidebarRightInactive:()=>Xg,IconListNumbers:()=>Jg,IconLoader2:()=>Qg,IconLocationCog:()=>e5,IconMenu2:()=>t5,IconMenuDeep:()=>r5,IconMessage:()=>n5,IconMoon:()=>i5,IconPage:()=>a5,IconPageFlat:()=>o5,IconPalette:()=>s5,IconPencil:()=>l5,IconPencilCog:()=>c5,IconPhoto:()=>d5,IconPhotoOff:()=>u5,IconPin:()=>h5,IconPlayerPause:()=>f5,IconPlayerPlay:()=>p5,IconRefresh:()=>m5,IconSettings:()=>g5,IconSettingsOff:()=>v5,IconSpacingHorizontal:()=>b5,IconSpacingVertical:()=>w5,IconSun:()=>_5,IconTrash:()=>y5,IconWorldCog:()=>k5,IconX:()=>E5,IconZoom:()=>S5,IconZoomCancel:()=>x5,IconZoomIn:()=>A5,IconZoomInArea:()=>M5,IconZoomOut:()=>I5,IconZoomOutArea:()=>C5,IconZoomPan:()=>O5}),Cl=pn({IconAdjustmentsHorizontal:()=>z5,IconAlertCircle:()=>hv,IconApiBook:()=>N5,IconArrowAutofitDown:()=>G5,IconArrowAutofitHeight:()=>W5,IconArrowAutofitLeft:()=>U5,IconArrowAutofitRight:()=>V5,IconArrowAutofitWidth:()=>q5,IconArrowBigLeft:()=>Z5,IconArrowBigRight:()=>j5,IconArrowsHorizontal:()=>H5,IconArrowsLeftRight:()=>F5,IconArrowsMove:()=>K5,IconArrowsMoveVertical:()=>Y5,IconArrowsVertical:()=>X5,IconBook:()=>J5,IconBookArrowLeft:()=>ev,IconBookArrowRight:()=>tv,IconBookOff:()=>Q5,IconBookUpload:()=>nv,IconBookmark:()=>iv,IconBookmarkOff:()=>ov,IconBookmarks:()=>av,IconBooksReturn:()=>rv,IconBoxAlignTop:()=>sv,IconCategory:()=>lv,IconCheck:()=>cv,IconChevronLeft:()=>dv,IconChevronRight:()=>uv,IconCircleCheck:()=>fv,IconCircleX:()=>pv,IconComic1:()=>vv,IconComic1Flat:()=>bv,IconComic2:()=>wv,IconComic2Flat:()=>_v,IconComic3:()=>yv,IconComic3Flat:()=>kv,IconDeviceDesktop:()=>Ev,IconDeviceFloppy:()=>Sv,IconDeviceMobile:()=>xv,IconDeviceTablet:()=>Av,IconDotsVertical:()=>Mv,IconEReader1:()=>Iv,IconEReader1Flat:()=>Cv,IconEReader2:()=>Ov,IconEReader2Flat:()=>Tv,IconExternalLink:()=>Lv,IconEye:()=>Rv,IconEyeOff:()=>$v,IconFileDownload:()=>Pv,IconFilePercent:()=>Dv,IconFolderOpen:()=>Bv,IconHandClick:()=>zv,IconHelp:()=>mv,IconInfoCircle:()=>gv,IconKeyboard:()=>Nv,IconLayoutBottombar:()=>Fv,IconLayoutBottombarInactive:()=>Gv,IconLayoutDashboard:()=>Hv,IconLayoutSidebar:()=>Wv,IconLayoutSidebarInactive:()=>Uv,IconLayoutSidebarRight:()=>Vv,IconLayoutSidebarRightInactive:()=>qv,IconListNumbers:()=>Zv,IconLoader2:()=>jv,IconLocationCog:()=>Kv,IconMenu2:()=>Yv,IconMenuDeep:()=>Xv,IconMessage:()=>Jv,IconMoon:()=>Qv,IconPage:()=>e4,IconPageFlat:()=>t4,IconPalette:()=>r4,IconPencil:()=>n4,IconPencilCog:()=>i4,IconPhoto:()=>Ol,IconPhotoOff:()=>Tl,IconPin:()=>o4,IconPlayerPause:()=>a4,IconPlayerPlay:()=>s4,IconRefresh:()=>l4,IconSettings:()=>c4,IconSettingsOff:()=>d4,IconSpacingHorizontal:()=>u4,IconSpacingVertical:()=>h4,IconSun:()=>f4,IconTrash:()=>p4,IconWorldCog:()=>m4,IconX:()=>g4,IconZoom:()=>v4,IconZoomCancel:()=>b4,IconZoomIn:()=>w4,IconZoomInArea:()=>_4,IconZoomOut:()=>y4,IconZoomOutArea:()=>k4,IconZoomPan:()=>E4});function L5(t){return[...t.matchAll(/([^{}]+)\s*\{([^}]+)\}/g)].map(e=>{const r=e[1].trim(),i=e[2],o=/color:\s*([^;]+)/.exec(i);if(o){const s=o[1].trim();return{selectors:r.split(",").map(l=>l.trim().replace(/\s\s+/g," ")),color:s}}return null}).filter(e=>e!==null)}var R5=L5(Gm),$a=new Map;for(const t of R5)for(const e of t.selectors){const r=e.match(/^\s*\.([^ ]+)\s*(.*)$/);if(!r)continue;const[,i,o]=r;let s=o.trim();s.startsWith(">")&&(s=s.substring(1).trim()),s===""&&(s="*"),$a.has(i)||$a.set(i,[]),$a.get(i)?.push({subSelector:s,color:t.color})}var $5=new DOMParser,P5=new XMLSerializer;function D5(t,e){const r=$a.get(e);if(!r?.length)return t;const i=$5.parseFromString(t,"image/svg+xml").documentElement;if(i.querySelector("parsererror"))return console.error(`Error parsing SVG for ${e}`),t;for(const{subSelector:o,color:s}of r)try{i.querySelectorAll(o).forEach(l=>{l.setAttribute("stroke",s)})}catch(l){console.error(`Invalid selector "${o}" for ${e}`,l)}return P5.serializeToString(i)}var B5=Ce.default.mapValues(T5,(t,e)=>D5(t,`icon-tabler-${Ce.default.kebabCase(e.replace(/^Icon/,""))}`)),{IconAdjustmentsHorizontal:z5,IconApiBook:N5,IconArrowsHorizontal:H5,IconArrowsLeftRight:F5,IconArrowAutofitDown:G5,IconArrowAutofitHeight:W5,IconArrowAutofitLeft:U5,IconArrowAutofitRight:V5,IconArrowAutofitWidth:q5,IconArrowBigLeft:Z5,IconArrowBigRight:j5,IconArrowsMove:K5,IconArrowsMoveVertical:Y5,IconArrowsVertical:X5,IconBook:J5,IconBookOff:Q5,IconBookArrowLeft:ev,IconBookArrowRight:tv,IconBooksReturn:rv,IconBookUpload:nv,IconBookmark:iv,IconBookmarkOff:ov,IconBookmarks:av,IconBoxAlignTop:sv,IconCategory:lv,IconCheck:cv,IconChevronLeft:dv,IconChevronRight:uv,IconAlertCircle:hv,IconCircleCheck:fv,IconCircleX:pv,IconHelp:mv,IconInfoCircle:gv,IconComic1:vv,IconComic1Flat:bv,IconComic2:wv,IconComic2Flat:_v,IconComic3:yv,IconComic3Flat:kv,IconDeviceDesktop:Ev,IconDeviceFloppy:Sv,IconDeviceMobile:xv,IconDeviceTablet:Av,IconDotsVertical:Mv,IconEReader1:Iv,IconEReader1Flat:Cv,IconEReader2:Ov,IconEReader2Flat:Tv,IconExternalLink:Lv,IconEye:Rv,IconEyeOff:$v,IconFileDownload:Pv,IconFilePercent:Dv,IconFolderOpen:Bv,IconHandClick:zv,IconKeyboard:Nv,IconLayoutDashboard:Hv,IconLayoutBottombar:Fv,IconLayoutBottombarInactive:Gv,IconLayoutSidebar:Wv,IconLayoutSidebarInactive:Uv,IconLayoutSidebarRight:Vv,IconLayoutSidebarRightInactive:qv,IconListNumbers:Zv,IconLoader2:jv,IconLocationCog:Kv,IconMenu2:Yv,IconMenuDeep:Xv,IconMessage:Jv,IconMoon:Qv,IconPage:e4,IconPageFlat:t4,IconPalette:r4,IconPencil:n4,IconPencilCog:i4,IconPhoto:Ol,IconPhotoOff:Tl,IconPin:o4,IconPlayerPause:a4,IconPlayerPlay:s4,IconRefresh:l4,IconSettings:c4,IconSettingsOff:d4,IconSpacingHorizontal:u4,IconSpacingVertical:h4,IconSun:f4,IconTrash:p4,IconWorldCog:m4,IconX:g4,IconZoom:v4,IconZoomCancel:b4,IconZoomIn:w4,IconZoomInArea:_4,IconZoomOut:y4,IconZoomOutArea:k4,IconZoomPan:E4}=B5;function z(t,e,r,i){var o=arguments.length,s=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(t,e,r,i);else for(var u=t.length-1;u>=0;u--)(l=t[u])&&(s=(o<3?l(s):o>3?l(e,r,s):l(e,r))||s);return o>3&&s&&Object.defineProperty(e,r,s),s}var ci=class extends lt{constructor(...e){super(...e),this.name="",this.variant="regular",this.family="classic",this.label="",this.size=""}static{this.styles=It`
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
  `}updated(e){if(super.updated(e),e.has("name")){const r=Zu(this.name);Cl[r]?(this.dispatchEvent(new CustomEvent("load",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-load",{bubbles:!0,composed:!0}))):(this.dispatchEvent(new CustomEvent("error",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-error",{bubbles:!0,composed:!0})))}}render(){const e=Zu(this.name),r=Cl[e];if(!r)return Ue;const i=this.size?`--mov-icon-size: ${this.size};`:"";return oe`<span
      role=${this.label?"img":Ue}
      aria-label=${this.label||Ue}
      aria-hidden=${this.label?Ue:"true"}
      style=${i}
      >${qu(r)}</span
    >`}};z([X({type:String})],ci.prototype,"name",void 0),z([X({type:String,reflect:!0})],ci.prototype,"variant",void 0),z([X({type:String,reflect:!0})],ci.prototype,"family",void 0),z([X({type:String})],ci.prototype,"label",void 0),z([X({type:String})],ci.prototype,"size",void 0),ci=z([pt("mov-icon")],ci);var S4=(t,...e)=>e.length===0?t[0]:String.raw({raw:t},...e),Li=S4;function x4(t,e){const r=document.createElement("style");return r.id=t,r.appendChild(document.createTextNode(e)),r}function ju(t,e){document.querySelector(`#${t}`)||(document.head??document.querySelector("head")).appendChild(x4(t,e))}function A4(t){document.querySelectorAll(`style[id="${t}"]`).forEach(e=>{e.remove()})}function M4(t,e){A4(t),ju(t,e)}function I4(t,e){return Li`
    <style id="${t}">
      ${e}
    </style>
  `}var Pa=".mov-toast-stack{z-index:2000;pointer-events:none;flex-direction:column;gap:.5rem;width:350px;max-width:100vw;max-height:100vh;padding:1rem;display:flex;position:fixed;overflow:hidden}.mov-toast-stack-top-start{top:0;left:0}.mov-toast-stack-top-center{align-items:center;top:0;left:50%;transform:translate(-50%)}.mov-toast-stack-top-end{top:0;right:0}.mov-toast-stack-bottom-start{flex-direction:column-reverse;bottom:0;left:0}.mov-toast-stack-bottom-center{flex-direction:column-reverse;align-items:center;bottom:0;left:50%;transform:translate(-50%)}.mov-toast-stack-bottom-end{flex-direction:column-reverse;bottom:0;right:0}:host{width:100%;display:block}.mov-toast{pointer-events:auto;background-color:var(--theme-background-color);color:var(--theme-text-color);border:1px solid var(--theme-border-color);opacity:0;visibility:hidden;border-radius:.5rem;flex-direction:column;width:100%;transition:transform .3s cubic-bezier(.4,0,.2,1),opacity .3s cubic-bezier(.4,0,.2,1),visibility .3s cubic-bezier(.4,0,.2,1);display:flex;overflow:hidden;box-shadow:0 4px 12px #00000026}:host([placement$=-end]) .mov-toast{transform:translate(110%)}:host([placement$=-start]) .mov-toast{transform:translate(-110%)}:host([placement=top-center]) .mov-toast{transform:translateY(-110%)}:host([placement=bottom-center]) .mov-toast{transform:translateY(110%)}:host([open]) .mov-toast{opacity:1;visibility:visible;transform:translate(0)}.mov-toast-body{align-items:flex-start;gap:.75rem;padding:.75rem 1rem;display:flex}.mov-toast-icon{flex-shrink:0;justify-content:center;align-items:center;margin-top:.125rem;font-size:20px;display:flex}.mov-toast-icon mov-icon{--mov-icon-size:1.25rem}.mov-toast-content{flex-direction:column;flex-grow:1;gap:.125rem;display:flex}.mov-toast-title{font-size:14px;font-weight:600;line-height:1.25}.mov-toast-description{opacity:.8;font-size:13px;line-height:1.4}.mov-toast-close{cursor:pointer;color:inherit;opacity:.5;background:0 0;border:none;flex-shrink:0;justify-content:center;align-items:center;margin-right:-.25rem;padding:.25rem;transition:opacity .2s;display:flex}.mov-toast-close:hover{opacity:1}.mov-toast-variant-primary .mov-toast-icon{color:var(--mov-color-fill-loud)}.mov-toast-variant-success .mov-toast-icon{color:#28a745}.mov-toast-variant-warning .mov-toast-icon{color:#ffc107}.mov-toast-variant-danger .mov-toast-icon{color:#dc3545}.mov-toast-variant-neutral .mov-toast-icon{color:var(--theme-text-color)}.mov-toast-variant-primary{border-left:4px solid var(--mov-color-fill-loud)}.mov-toast-variant-success{border-left:4px solid #28a745}.mov-toast-variant-warning{border-left:4px solid #ffc107}.mov-toast-variant-danger{border-left:4px solid #dc3545}.mov-toast-variant-neutral{border-left:4px solid var(--theme-border-color)}",an=class extends lt{constructor(...e){super(...e),this.open=!1,this.variant="primary",this.duration=3e3,this.closable=!1,this.title="",this.description="",this.placement="bottom-end"}static{this.styles=[Ie(Pa)]}async show(){if(!this.open)return await this.updateComplete,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),this.open=!0,this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.duration)),new Promise(e=>{setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0})),e()},300)})}async hide(){if(this.open)return window.clearTimeout(this.autoHideTimeout),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.open=!1,new Promise(e=>{setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0})),this.remove(),e()},300)})}handleCloseClick(){this.hide()}getDefaultIcon(){if(this.icon)return this.icon;switch(this.variant){case"success":return"IconCircleCheck";case"warning":return"IconAlertCircle";case"danger":return"IconCircleX";default:return"IconInfoCircle"}}render(){return oe`
      <div
        part="base"
        class=${Ct({"mov-toast":!0,[`mov-toast-variant-${this.variant}`]:!0})}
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
            ${this.title?oe`<div class="mov-toast-title" part="title">${this.title}</div>`:""}
            <div class="mov-toast-description" part="description">
              <slot>${this.description}</slot>
            </div>
          </div>

          <slot name="action"></slot>

          ${this.closable?oe`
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
    `}};z([X({type:Boolean,reflect:!0})],an.prototype,"open",void 0),z([X({reflect:!0})],an.prototype,"variant",void 0),z([X({type:Number})],an.prototype,"duration",void 0),z([X({type:Boolean})],an.prototype,"closable",void 0),z([X()],an.prototype,"title",void 0),z([X()],an.prototype,"description",void 0),z([X()],an.prototype,"icon",void 0),z([X({reflect:!0})],an.prototype,"placement",void 0),an=z([pt("mov-toast")],an);var gr=t=>{const e=t.placement||"bottom-end",r=`mov-toast-stack-${e}`;let i=document.querySelector(`.mov-toast-stack.${r}`);const o=Pa.indexOf(":host"),s=o>-1?Pa.substring(0,o).trim():Pa;ju("mov-toast-stack-styles",s),i||(i=document.createElement("div"),i.className=`mov-toast-stack ${r}`,document.body.appendChild(i));const l=document.createElement("mov-toast");let u=t.variant||"primary";return u==="info"&&(u="primary"),u==="error"&&(u="danger"),l.variant=u,l.title=t.title||"",l.description=t.description||t.message||"",l.duration=t.duration??3e3,l.closable=t.closable??!0,l.placement=e,t.icon&&(l.icon=t.icon),i.appendChild(l),requestAnimationFrame(()=>{l.show()}),l};gr.info=t=>gr({...t,variant:"primary"}),gr.success=t=>gr({...t,variant:"success"}),gr.warning=t=>gr({...t,variant:"warning"}),gr.error=t=>gr({...t,variant:"danger"});var Co=(t,e)=>{const r=(i,o)=>Ce.default.transform(i,(s,l,u)=>{Ce.default.isEqual(l,o[u])||(Ce.default.isObject(l)&&Ce.default.isObject(o[u])&&!Ce.default.isArray(l)?s[u]=r(l,o[u]):s[u]=l)});return r(t,e)},C4={bookmarks:[],colorScheme:"dark",deviceMode:"auto",downloadZip:!1,enabled:!1,fitWidthIfOversize:!0,header:"scroll",hidePageControls:!1,lazyLoadImages:!1,lazyStart:50,loadMode:"wait",locale:"en_US",maxReload:5,minZoom:30,navbar:"bottom",pagination:"disabled",scrollHeight:25,theme:"#29487D",loadSpeed:"Extreme",viewMode:"WebComic",zoomMode:"percent",zoomStep:30,zoomValue:100,keybinds:{SCROLL_UP:["up","W","num_8"],SCROLL_DOWN:["down","S","num_2"],NEXT_CHAPTER:["right","/","D","num_6"],PREVIOUS_CHAPTER:["left",";","A","num_4"],RETURN_CHAPTER_LIST:["backspace","del","num_decimal"],ENLARGE:["-","num_add","E"],REDUCE:["=","num_subtract","Q"],RESTORE:["9","num_divide","R"],FIT_WIDTH:["0","num_multiply","F"],FIT_HEIGHT:["H","num_0"],SETTINGS:["num_divide","num_5","X"],VIEW_MODE_WEBCOMIC:["C"],VIEW_MODE_VERTICAL:["V"],VIEW_MODE_LEFT:["N"],VIEW_MODE_RIGHT:["B"],VIEW_MODE_GALLERY:["G"],SCROLL_START:["space"],INCREASE_SPEED:["."],DECREASE_SPEED:[","],TOGGLE_CONTROLS:["L"]}},O4={lazyLoadImages:!0,fitWidthIfOversize:!0,navbar:"disabled",viewMode:"WebComic",header:"scroll",hidePageControls:!0,pagination:"disabled"},T4={loadSpeed:"All",lazyLoadImages:!1,downloadZip:!1,theme:"oklch(44.6% 0.043 257.281)"};function Kr(t=!0){const e={...C4,theme:t?"#29487D":"#004526"};let r=Jp()?Ce.default.defaultsDeep(O4,e):e;return dl()&&(r=Ce.default.defaultsDeep(T4,r)),r}function L4(t,e){if(Array.isArray(t)&&Array.isArray(e)){if(t.length!==e.length)return!1;const r=s=>`${s.url}-${s.date}`,i=[...t].sort((s,l)=>r(s).localeCompare(r(l))),o=[...e].sort((s,l)=>r(s).localeCompare(r(l)));return Ce.default.isEqual(i,o)}}function R4(t,e){if(t&&typeof t=="object"&&e&&typeof e=="object"){const r=t,i=e,o=Ce.default.keys(r).sort((l,u)=>l.localeCompare(u)),s=Ce.default.keys(i).sort((l,u)=>l.localeCompare(u));if(!Ce.default.isEqual(o,s))return!1;for(const l of o){const u=r[l]?[...r[l]].sort((f,m)=>f.localeCompare(m)):[],h=i[l]?[...i[l]].sort((f,m)=>f.localeCompare(m)):[];if(!Ce.default.isEqual(u,h))return!1}return!0}}function Ku(t,e,r){if(r==="bookmarks")return L4(t,e);if(r==="keybinds")return R4(t,e)}function Da(t,e,r){if(t===e)return!1;if(r){const i={[r]:t},o={[r]:e};return!Ce.default.isEqualWith(i,o,Ku)}return!Ce.default.isEqualWith(t,e,Ku)}var sr=Ce.default.defaultsDeep(Zp(Kr()),Kr()),lr=Ce.default.defaultsDeep(jp(Kr(!1)),Kr(!1)),di=()=>lr?.enabled===!0,Ll=t=>di()&&!["locale","bookmarks","keybinds"].includes(t),Dt=vu(di()?{...lr,locale:sr.locale,keybinds:sr.keybinds,bookmarks:sr.bookmarks}:sr),Ri=um(Dt,t=>Oi.find(e=>e.ID===t.locale)??Oi[1]);function Rl(t=Q("deviceMode")){return t==="auto"?ya():t}var cr=vu({autoScroll:!1,chapter:yl(),currentPage:0,device:Rl(),manga:void 0,panel:"none",scrollToPage:void 0});function ui(t){if(t){const e=Ll(t)?lr[t]:sr[t];Da(Dt.get()?.[t],e,t)&&(Dt.setKey(t,e),Se("Refreshed Settings",t,e));return}for(const e in Dt.get()){const r=Dt.get()[e],i=Ll(e)?lr[e]:sr[e];Da(r,i)&&Dt.setKey(e,i)}Se("Refreshed All Settings")}function $4(t){const e=Ce.default.defaultsDeep(t,Kr()),r=sr?Co(e,sr):e;if(!Rr(r)){Se("Imported Global Settings",r),sr=e;for(const i in r)ui(i)}}mu(Ce.default.debounce($4,300),"settings");function P4(t){const e=Ce.default.defaultsDeep(t,Kr(!1)),r=lr?Co(e,lr):e;if(!Rr(r)){Se("Imported Local Settings",r),lr=e;for(const i in r)ui(i)}}mu(Ce.default.debounce(P4,300),location.hostname);function Q(t){return Dt.get()?.[t]}function $i(t,e){Da(Dt.get()?.[t],e,t)&&Dt.setKey(t,e)}function Ot(t,e){Da(Q(t),e,t)&&(Dt.setKey(t,e),Ll(t)?(lr[t]=e,pu(Co(lr,Kr(!1)))):(sr[t]=e,Kp(Co(sr,Kr()))))}function Pi(t,e){$i(t,e(Q(t)))}function me(t){return cr.get()[t]}function Fe(t,e){const r=cr.get()[t];Ce.default.isEqual(r,e)||cr.setKey(t,e)}function Yu(t,e){const r=cr.get()[t],i=e(r);Ce.default.isEqual(r,i)||cr.setKey(t,i)}function vr(t,e){Yu("images",r=>({...r,[t]:{...r?.[t],...e(r?.[t]??{})}}))}function K(t){const e=Oi.find(r=>r.ID===Q("locale"))??Oi[1];return Om(e,t)?e?.[t]??Oi[1]?.[t]:`##MISSING_STRING_${t}##`}function Xu(t=!1){return lr.enabled=t,pu(Co(lr,Kr(!1))),Se("Local Settings ",t?"Enabled":"Disabled"),gr.info({title:"Changed Settings to",description:di()?"Local":"Global",duration:2e3}),di()}function D4(){di()?(uu(location.hostname),lr=Kr(!1),Xu(!1)):(uu("settings"),sr=Kr(),ui()),Se("Settings Reset")}function Di(t=location.href){return Q("bookmarks").find(e=>e.url===t)?.page}function B4(t=null){er("Current Settings (Local:",di(),") ",t?Dt.get()[t]:Dt.get(),`
Global Settings`,t?sr[t]:sr,`
Local Settings`,t?lr[t]:lr,`
AppState`,cr.get())}Vp("MOVSettings",B4);var z4=(t,e,r)=>{if(r&&!["bookmarks","zoomValue"].includes(r)){const i=e[r],o=t[r];gr.info({title:`${r} Changed`,description:`from ${JSON.stringify(i)} to ${JSON.stringify(o)}`,duration:2e3})}};Dt.listen(Ce.default.debounce(z4,300));var br=t=>t??Ue,N4=":host{--mov-font-size-scale:1;--mov-font-size-m:calc(16px * var(--mov-font-size-scale));--mov-font-size-s:round(calc(var(--mov-font-size-m) / 1.125), 1px);--mov-font-size-l:round(calc(var(--mov-font-size-m) * 1.125 * 1.125), 1px);--mov-border-width-s:.0625rem;--mov-border-radius-pill:9999px;--mov-transition-fast:75ms;--mov-font-weight-action:500;--mov-focus-ring:solid .1875rem var(--mov-color-fill-loud);--mov-focus-ring-offset:.0625rem;--mov-line-height-condensed:1.2;--mov-form-control-padding-block:.75em;--mov-form-control-padding-inline:1em;--mov-form-control-height:round(calc(2 * var(--mov-form-control-padding-block) + 1em * var(--mov-line-height-condensed)), 1px);display:inline-block}:host([size=small]){font-size:var(--mov-font-size-s)}:host([size=medium]){font-size:var(--mov-font-size-m)}:host([size=large]){font-size:var(--mov-font-size-l)}.button{box-sizing:border-box;user-select:none;white-space:nowrap;vertical-align:middle;transition-property:background,border,box-shadow,color;transition-duration:var(--mov-transition-fast);cursor:pointer;padding:0 var(--mov-form-control-padding-inline);font-family:inherit;font-size:inherit;font-weight:var(--mov-font-weight-action);line-height:calc(var(--mov-form-control-height) - var(--mov-border-width-s) * 2);height:var(--mov-form-control-height);border-radius:var(--mov-border-radius-m,.375rem);border-style:solid;border-width:var(--mov-border-width-s);background-color:var(--mov-color-fill-loud);color:var(--mov-color-on-loud);border-color:#0000;justify-content:center;align-items:center;text-decoration:none;display:inline-flex}:host([appearance~=plain]){& .button{color:var(--mov-color-on-quiet);background-color:#0000;border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-quiet);background-color:var(--mov-color-fill-quiet)}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-quiet);background-color:color-mix(in oklab, var(--mov-color-fill-quiet), var(--mov-color-mix-active))}}:host([appearance~=outlined]){& .button{color:var(--mov-color-on-quiet);border-color:var(--mov-color-border-loud);background-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-quiet);background-color:var(--mov-color-fill-quiet)}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-quiet);background-color:color-mix(in oklab, var(--mov-color-fill-quiet), var(--mov-color-mix-active))}}:host([appearance~=filled]){& .button{color:var(--mov-color-on-normal);background-color:var(--mov-color-fill-normal);border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-normal);background-color:color-mix(in oklab, var(--mov-color-fill-normal), var(--mov-color-mix-hover))}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-normal);background-color:color-mix(in oklab, var(--mov-color-fill-normal), var(--mov-color-mix-active))}}:host([appearance~=filled][appearance~=outlined]) .button{border-color:var(--mov-color-border-normal)}:host([appearance~=accent]){& .button{color:var(--mov-color-on-loud);background-color:var(--mov-color-fill-loud);border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{background-color:color-mix(in oklab, var(--mov-color-fill-loud), var(--mov-color-mix-hover))}}& .button:not(.disabled):not(.loading):active{background-color:color-mix(in oklab, var(--mov-color-fill-loud), var(--mov-color-mix-active))}}.button:focus{outline:none}.button:focus-visible{outline:var(--mov-focus-ring);outline-offset:var(--mov-focus-ring-offset)}.button.disabled{opacity:.5;cursor:not-allowed}.button.disabled *{pointer-events:none}.button.is-icon-button{outline-offset:2px;width:var(--mov-form-control-height);aspect-ratio:1}:host([pill]) .button{border-radius:var(--mov-border-radius-pill)}.start,.end{pointer-events:none;flex:none;align-items:center;display:flex}.label{display:inline-block}.is-icon-button .label{display:flex}mov-icon[part~=caret]{align-self:center;align-items:center;display:flex}mov-icon[part~=caret]::part(svg){width:.875em;height:.875em}.loading{cursor:wait;position:relative}.loading .start,.loading .label,.loading .end,.loading .caret{visibility:hidden}.spinner{--indicator-color:currentColor;--track-color:color-mix(in oklab, currentColor, transparent 90%);border:2px solid var(--track-color);border-top-color:var(--indicator-color);border-radius:50%;width:1em;height:1em;font-size:1em;animation:1s linear infinite spin;position:absolute;top:calc(50% - .5em);left:calc(50% - .5em)}@keyframes spin{to{transform:rotate(360deg)}}slot[name=start]::slotted(*){margin-inline-end:.75em}slot[name=end]::slotted(*),.button:not(.visually-hidden-label) [part~=caret]{margin-inline-start:.75em}",kt=class extends lt{constructor(...e){super(...e),this.isIconButton=!1,this.hasLabel=!1,this.hasStart=!1,this.hasEnd=!1,this.title="",this.appearance="accent",this.variant="brand",this.size="medium",this.withCaret=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static{this.styles=[Ie(N4)]}handleClick(e){(this.disabled||this.loading)&&(e.preventDefault(),e.stopPropagation())}click(){this.button?.click()}focus(e){this.button?.focus(e)}blur(){this.button?.blur()}render(){const e=!!this.href,r={button:!0,"with-caret":this.withCaret,disabled:this.disabled,loading:this.loading,pill:this.pill,"has-label":this.hasLabel,"has-start":this.hasStart,"has-end":this.hasEnd,"is-icon-button":this.isIconButton},i=oe`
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
      ${this.withCaret?oe`<mov-icon
            part="caret"
            class="caret"
            name="IconChevronRight"
            style="transform: rotate(90deg)"
          ></mov-icon>`:""}
      ${this.loading?oe`<span
            part="spinner"
            class="spinner"
          ></span>`:""}
    `;return e?oe`
        <a
          part="base"
          class=${Ct(r)}
          href=${br(this.href)}
          target=${br(this.target)}
          title=${br(this.title)}
          role="button"
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
          download=${br(this.download)}
          @click=${this.handleClick}
        >
          ${i}
        </a>
      `:oe`
        <button
          part="base"
          class=${Ct(r)}
          ?disabled=${this.disabled||this.loading}
          type=${br(this.type)}
          title=${br(this.title)}
          name=${br(this.name)}
          value=${br(this.value)}
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
        >
          ${i}
        </button>
      `}handleLabelSlotChange(){const e=this.labelSlot?.assignedNodes({flatten:!0})??[],r=e.filter(l=>l.nodeType===Node.ELEMENT_NODE),i=e.filter(l=>l.nodeType===Node.TEXT_NODE&&l.textContent?.trim()!==""),o=l=>["wa-icon","mov-icon","svg"].includes(l.localName),s=r.some(o);this.isIconButton=i.length===0&&s}};z([Ln(".button")],kt.prototype,"button",void 0),z([Ln("slot:not([name])")],kt.prototype,"labelSlot",void 0),z([Vt()],kt.prototype,"isIconButton",void 0),z([Vt()],kt.prototype,"hasLabel",void 0),z([Vt()],kt.prototype,"hasStart",void 0),z([Vt()],kt.prototype,"hasEnd",void 0),z([X()],kt.prototype,"title",void 0),z([X({reflect:!0})],kt.prototype,"appearance",void 0),z([X({reflect:!0})],kt.prototype,"variant",void 0),z([X({reflect:!0})],kt.prototype,"size",void 0),z([X({attribute:"with-caret",type:Boolean,reflect:!0})],kt.prototype,"withCaret",void 0),z([X({type:Boolean,reflect:!0})],kt.prototype,"disabled",void 0),z([X({type:Boolean,reflect:!0})],kt.prototype,"loading",void 0),z([X({type:Boolean,reflect:!0})],kt.prototype,"pill",void 0),z([X()],kt.prototype,"type",void 0),z([X({reflect:!0})],kt.prototype,"name",void 0),z([X({reflect:!0})],kt.prototype,"value",void 0),z([X({reflect:!0})],kt.prototype,"href",void 0),z([X()],kt.prototype,"target",void 0),z([X({reflect:!0})],kt.prototype,"rel",void 0),z([X()],kt.prototype,"download",void 0),z([X({reflect:!0})],kt.prototype,"form",void 0),kt=z([pt("mov-button")],kt);var $r=class extends lt{constructor(...e){super(...e),this.mode="burger",this.active=!1,this.label="",this.icon="",this.activeIcon="",this.appearance="accent",this.size="medium",this.disabled=!1,this.loading=!1}static{this.styles=It`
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
  `}connectedCallback(){super.connectedCallback(),this.label||(this.label=this._getDefaultLabel())}render(){const e=this.active?this.activeLabel??this.label:this.label,r={"two-icon-mode":["custom","theme"].includes(this.mode),"single-icon-mode":["chevron","expand","play-pause"].includes(this.mode),"burger-mode-active":this.mode==="burger"};return oe`
      <mov-button
        @click=${this._onClick}
        .appearance=${br(this.appearance)}
        .size=${br(this.size)}
        ?disabled=${br(this.disabled)}
        ?loading=${br(this.loading)}
        .title=${br(this.title)}
        class=${Ct(r)}
        title=${e}
        aria-label=${e}
        aria-pressed=${this.active?"true":"false"}
        icon-only
      >
        ${this._renderIcons()}
      </mov-button>
    `}_getDefaultLabel(){switch(this.mode){case"burger":return"Toggle menu";case"chevron":return"Toggle expand";case"theme":return"Toggle theme";case"play-pause":return"Toggle play";case"expand":return"Toggle expand";case"custom":return"Toggle";default:return"Toggle"}}_getIcons(){switch(this.mode){case"chevron":return{inactive:"chevron-right",active:"chevron-right"};case"theme":return{inactive:"moon",active:"sun"};case"play-pause":return{inactive:"player-play",active:"player-pause"};case"expand":return{inactive:"arrow-autofit-down",active:"arrow-autofit-down"};case"custom":return{inactive:this.icon,active:this.activeIcon};default:return{inactive:"",active:""}}}_renderIcons(){if(this.mode==="burger")return oe`
        <div class="burger-mode">
          <div class="burger-line"></div>
          <div class="burger-line"></div>
          <div class="burger-line"></div>
        </div>
      `;const e=this._getIcons();return e.inactive?this.mode==="chevron"?oe`<mov-icon
        class="chevron-icon"
        name=${e.inactive}
      ></mov-icon>`:this.mode==="expand"?oe`<mov-icon
        class="expand-icon"
        name=${e.inactive}
      ></mov-icon>`:this.mode==="play-pause"?oe`<mov-icon
        class="play-pause-icon"
        name=${this.active?e.active:e.inactive}
      ></mov-icon>`:oe`
      <mov-icon
        class="inactive-icon"
        name=${e.inactive}
      ></mov-icon>
      <mov-icon
        class="active-icon"
        name=${e.active}
      ></mov-icon>
    `:Ue}_onClick(){if(this.disabled||this.loading)return;const e=this.active;this.active=!this.active,this.dispatchEvent(new CustomEvent("toggle",{detail:{value:this.active,oldValue:e,mode:this.mode},bubbles:!0,composed:!0}))}toggle(){this._onClick()}setActive(e){this.active=e}};z([X({type:String})],$r.prototype,"mode",void 0),z([X({type:Boolean,reflect:!0})],$r.prototype,"active",void 0),z([X({type:String})],$r.prototype,"label",void 0),z([X({type:String})],$r.prototype,"activeLabel",void 0),z([X({type:String})],$r.prototype,"icon",void 0),z([X({type:String})],$r.prototype,"activeIcon",void 0),z([X({type:String,reflect:!0})],$r.prototype,"appearance",void 0),z([X({type:String,reflect:!0})],$r.prototype,"size",void 0),z([X({type:Boolean})],$r.prototype,"disabled",void 0),z([X({type:Boolean,reflect:!0})],$r.prototype,"loading",void 0),$r=z([pt("toggle-button")],$r);var Ju="important",H4=" !"+Ju,sn=Ao(class extends Ia{constructor(t){if(super(t),t.type!==Ma.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,r)=>{const i=t[r];return i==null?e:e+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(t,[e]){const{style:r}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const i of this.ft)e[i]??(this.ft.delete(i),i.includes("-")?r.removeProperty(i):r[i]=null);for(const i in e){const o=e[i];if(o!=null){this.ft.add(i);const s=typeof o=="string"&&o.endsWith(H4);i.includes("-")||s?r.setProperty(i,s?o.slice(0,-11):o,s?Ju:""):r[i]=o}}return gn}});function Oo(t,e){let r=t.length,i,o,s=!1,l=!1;Array.isArray(t[0])?i=t:(i=[t],r=i.length,s=!0),Array.isArray(e[0])?o=e:(o=e.length>0?e.map(m=>[m]):[[]],l=!0);let u=o[0].length,h=o[0].map((m,g)=>o.map(b=>b[g])),f=i.map(m=>h.map(g=>{let b=0;if(!Array.isArray(m)){for(let k of g)b+=m*k;return b}for(let k=0;k<m.length;k++)b+=m[k]*(g[k]||0);return b}));return r===1&&s&&(f=f[0]),u===1&&l?r===1&&s?f[0]:f.map(m=>m[0]):f}function $l(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function tt(t,e,r=[0,0,0]){const i=$l(t,e[0]),o=$l(t,e[1]),s=$l(t,e[2]);return r[0]=i,r[1]=o,r[2]=s,r}var F4=pn({bisectLeft:()=>e0,clamp:()=>Yr,copySign:()=>Ba,diag:()=>Nl,interpolate:()=>To,interpolateInv:()=>Qu,inv:()=>q4,isInstance:()=>hi,isNone:()=>Ve,isString:()=>Bi,lu:()=>Hl,mapRange:()=>Bl,multiplyMatrices:()=>Oo,multiply_v3_m3x3:()=>tt,serializeNumber:()=>Pl,skipNone:()=>Rt,solve:()=>Z4,spow:()=>mt,toPrecision:()=>Dl,type:()=>Rn,zdiv:()=>zl});function Bi(t){return Rn(t)==="string"}function Rn(t){return(Object.prototype.toString.call(t).match(/^\[object\s+(.*?)\]$/)[1]||"").toLowerCase()}function Pl(t,{precision:e=16,unit:r}){return Ve(t)?"none":(t=+Dl(t,e),t+(r??""))}function Ve(t){return t===null}function Rt(t){return Ve(t)?0:t}function Dl(t,e){if(t===0)return 0;let r=~~t,i=0;r&&e&&(i=~~Math.log10(Math.abs(r))+1);const o=10**(e-i);return Math.floor(t*o+.5)/o}function To(t,e,r){return Ve(t)||isNaN(t)?e:Ve(e)||isNaN(e)?t:t+(e-t)*r}function Qu(t,e,r){return(r-t)/(e-t)}function Bl(t,e,r){return!t||!e||t===e||t[0]===e[0]&&t[1]===e[1]||isNaN(r)||r===null?r:To(e[0],e[1],Qu(t[0],t[1],r))}function Yr(t,e,r){return Math.max(Math.min(r,e),t)}function Ba(t,e){return Math.sign(t)===Math.sign(e)?t:-t}function mt(t,e){return Ba(Math.abs(t)**e,t)}function zl(t,e){return e===0?0:t/e}function e0(t,e,r=0,i=t.length){for(;r<i;){const o=r+i>>1;t[o]<e?r=o+1:i=o}return r}function hi(t,e){if(t instanceof e)return!0;const r=e.name;for(;t;){const i=Object.getPrototypeOf(t),o=i?.constructor?.name;if(o===r)return!0;if(!o||o==="Object")return!1;t=i}return!1}function Nl(t){const e=t.length,r=[];for(let i=0;i<e;i++){r[i]=[];for(let o=0;o<e;o++)r[i][o]=i===o?t[i]:0}return r}function Hl(t,{pIndices:e=!1}={}){let r,i,o,s;const l=t.length;e?(r=Array.from({length:l},(u,h)=>h),o=Nl(new Array(l).fill(1))):(i=Nl(new Array(l).fill(1)),o=structuredClone(i)),s=structuredClone(t);for(let u=0;u<l-1;u++){let h=u,f=Math.abs(s[u][u]);for(let m=u+1;m<l;m++){const g=Math.abs(s[m][u]);g>f&&(h=m,f=g)}if(h!=u){if([s[u],s[h]]=[s[h],s[u]],e?[r[u],r[h]]=[r[h],r[u]]:[i[u],i[h]]=[i[h],i[u]],u)for(let m=0;m<u;m++)[o[u][m],o[h][m]]=[o[h][m],o[u][m]]}else if(!f)continue;for(let m=u+1;m<l;m++){const g=s[m][u]/s[u][u];for(let b=u;b<l;b++)s[m][b]+=-s[u][b]*g,o[m][b]+=o[u][b]*g}}return e?[r,o,s]:[i,o,s]}function G4(t,e,r){for(let i=0;i<r;i++){const o=e[i];for(let s=0;s<i;s++)for(let l=0;l<r;l++)o[l]-=t[i][s]*e[s][l];for(let s=0;s<r;s++)o[s]/=t[i][i]}return e}function W4(t,e,r){for(let o=r-1;o>-1;o--){const s=e[o];for(let l=o+1;l<r;l++)for(var i=0;i<r;i++)s[i]-=t[o][l]*e[l][i];for(let l=0;l<r;l++)e[o][l]/=t[o][o]}return e}function U4(t,e,r){for(let i=0;i<r;i++){let o=e[i];for(let s=0;s<i;s++)o-=t[i][s]*e[s];e[i]=o/t[i][i]}return e}function V4(t,e,r){for(let i=r-1;i>-1;i--){let o=e[i];for(let s=i+1;s<r;s++)o-=t[i][s]*e[s];e[i]=o/t[i][i]}return e}function q4(t){const[e,r,i]=Hl(t),o=r.length;if(r.map((s,l)=>s[l]*i[l][l]).reduce((s,l)=>s*l,1)===0)throw new Error("Matrix is singular");return W4(i,G4(r,e,o),o)}function Z4(t,e){const[r,i,o]=Hl(t,{pIndices:!0}),s=i.length;if(i.map((l,u)=>l[u]*o[u][u]).reduce((l,u)=>l*u,1)===0)throw new Error("Matrix is singular");return V4(o,U4(i,r.map(l=>e[l]),s),s)}var j4=class{add(t,e,r){if(typeof arguments[0]!="string"){for(var t in arguments[0])this.add(t,arguments[0][t],arguments[1]);return}(Array.isArray(t)?t:[t]).forEach(function(i){this[i]=this[i]||[],e&&this[i][r?"unshift":"push"](e)},this)}run(t,e){this[t]=this[t]||[],this[t].forEach(function(r){r.call(e&&e.context?e.context:e,e)})}},$n=new j4,wr={gamut_mapping:"css",precision:5,deltaE:"76",verbose:!0,warn:function(e){this.verbose&&globalThis?.console?.warn?.(e)}},t0=class{type;coordMeta;coordRange;range;constructor(t,e){if(typeof t=="object"&&(this.coordMeta=t),e&&(this.coordMeta=e,this.coordRange=e.range??e.refRange),typeof t=="string"){let r=t.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);if(!r)throw new TypeError(`Cannot parse ${t} as a type definition.`);this.type=r.groups.type;let{min:i,max:o}=r.groups;(i||o)&&(this.range=[+i,+o])}}get computedRange(){return this.range?this.range:this.type==="<percentage>"?this.percentageRange():this.type==="<angle>"?[0,360]:null}get unit(){return this.type==="<percentage>"?"%":this.type==="<angle>"?"deg":""}resolve(t){if(this.type==="<angle>")return t;let e=this.computedRange,r=this.coordRange;return this.type==="<percentage>"&&(r??=this.percentageRange()),Bl(e,r,t)}serialize(t,e){let r=this.type==="<percentage>"?this.percentageRange(100):this.computedRange,i=this.unit;return t=Bl(this.coordRange,r,t),Pl(t,{unit:i,precision:e})}toString(){let t=this.type;if(this.range){let[e="",r=""]=this.range;t+=`[${e},${r}]`}return t}percentageRange(t=1){let e;return this.coordMeta&&this.coordMeta.range||this.coordRange&&this.coordRange[0]>=0?e=[0,1]:e=[-1,1],[e[0]*t,e[1]*t]}static get(t,e){return hi(t,this)?t:new this(t,e)}},Fl=Symbol("instance"),r0=class Op{type;name;spaceCoords;coords;id;alpha;constructor(e,r=e.space){e[Fl]=this,this.type="function",this.name="color",Object.assign(this,e),this.space=r,this.type!=="custom"&&(this.spaceCoords=Object.values(r.coords),this.coords||(this.coords=this.spaceCoords.map(i=>{let o=["<number>","<percentage>"];return i.type==="angle"&&o.push("<angle>"),o})),this.coords=this.coords.map((i,o)=>{let s=this.spaceCoords[o];return typeof i=="string"&&(i=i.trim().split(/\s*\|\s*/)),i.map(l=>t0.get(l,s))}))}serializeCoords(e,r,i){return i=e.map((o,s)=>t0.get(i?.[s]??this.coords[s][0],this.spaceCoords[s])),e.map((o,s)=>i[s].serialize(o,r))}coerceCoords(e,r){return Object.entries(this.space.coords).map(([i,o],s)=>{let l=e[s];if(Ve(l)||isNaN(l))return l;let u=r[s],h=this.coords[s].find(f=>f.type==u);if(!h){let f=o.name||i;throw new TypeError(`${u??l?.raw??l} not allowed for ${f} in ${this.name}()`)}return l=h.resolve(l),h.range&&(r[s]=h.toString()),l})}canSerialize(){return this.type==="function"||this.serialize}parse(e){return null}static get(e,...r){return!e||hi(e,this)?e:e[Fl]?e[Fl]:new Op(e,...r)}},tr={D50:[.3457/.3585,1,.2958/.3585],D65:[.3127/.329,1,.3583/.329]};function Gl(t){return Array.isArray(t)?t:tr[t]}function za(t,e,r,i={}){if(t=Gl(t),e=Gl(e),!t||!e)throw new TypeError(`Missing white point to convert ${t?"":"from"}${!t&&!e?"/":""}${e?"":"to"}`);if(t===e)return r;let o={W1:t,W2:e,XYZ:r,options:i};if($n.run("chromatic-adaptation-start",o),o.M||(o.W1===tr.D65&&o.W2===tr.D50?o.M=[[1.0479297925449969,.022946870601609652,-.05019226628920524],[.02962780877005599,.9904344267538799,-.017073799063418826],[-.009243040646204504,.015055191490298152,.7518742814281371]]:o.W1===tr.D50&&o.W2===tr.D65&&(o.M=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]])),$n.run("chromatic-adaptation-end",o),o.M)return tt(o.XYZ,o.M);throw new TypeError("Only Bradford CAT with white points D50 and D65 supported for now.")}function n0(t,e){let r={str:String(t)?.trim(),options:e};if($n.run("parse-start",r),r.color)return r.color;r.parsed=Y4(r.str);let i,o=r.options?r.options.parseMeta??r.options.meta:null;if(r.parsed){let s=r.parsed.name,l,u,h=r.parsed.args,f=h.map((b,k)=>r.parsed.argMeta[k]?.type);if(s==="color"){let b=h.shift();f.shift();let k=b.startsWith("--")?b.substring(2):`--${b}`,v=[b,k];if(l=ke.findFormat({name:s,id:v,type:"function"}),!l){let A,S=b in ke.registry?b:k;if(S in ke.registry){let _=ke.registry[S].formats?.color?.id;_&&(A=`Did you mean ${t.replace("color("+b,"color("+_)}?`)}throw new TypeError(`Cannot parse ${r.str}. `+(A??"Missing a plugin?"))}u=l.space,l.id.startsWith("--")&&!b.startsWith("--")&&wr.warn(`${u.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${l.id}) instead of color(${b}).`),b.startsWith("--")&&!l.id.startsWith("--")&&wr.warn(`${u.name} is a standard space and supported in the CSS spec. Use color(${l.id}) instead of prefixed color(${b}).`)}else l=ke.findFormat({name:s,type:"function"}),u=l.space;o&&Object.assign(o,{format:l,formatId:l.name,types:f,commas:r.parsed.commas});let m=1;r.parsed.lastAlpha&&(m=r.parsed.args.pop(),o&&(o.alphaType=f.pop()));let g=l.coords.length;if(h.length!==g)throw new TypeError(`Expected ${g} coordinates for ${u.id} in ${r.str}), got ${h.length}`);h=l.coerceCoords(h,f),i={spaceId:u.id,coords:h,alpha:m}}else e:for(let s of ke.all)for(let l in s.formats){let u=s.formats[l];if(u.type!=="custom"||u.test&&!u.test(r.str))continue;let h=s.getFormat(u),f=h.parse(r.str);if(f){o&&Object.assign(o,{format:h,formatId:l}),i=f;break e}}if(!i)throw new TypeError(`Could not parse ${t} as a color. Missing a plugin?`);return i.alpha=Ve(i.alpha)?i.alpha:i.alpha===void 0?1:Yr(0,i.alpha,1),i}var i0={"%":.01,deg:1,grad:.9,rad:180/Math.PI,turn:360},Na={function:/^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,number:/^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,unitValue:RegExp(`(${Object.keys(i0).join("|")})$`),singleArgument:/\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g};function K4(t){let e={},r=t.match(Na.unitValue)?.[0],i=e.raw=t;return r?(e.type=r==="%"?"<percentage>":"<angle>",e.unit=r,e.unitless=Number(i.slice(0,-r.length)),i=e.unitless*i0[r]):Na.number.test(i)?(i=Number(i),e.type="<number>"):i==="none"?i=null:i==="NaN"||i==="calc(NaN)"?(i=NaN,e.type="<number>"):e.type="<ident>",{value:i,meta:e}}function Y4(t){if(!t)return;t=t.trim();let e=t.match(Na.function);if(e){let r=[],i=[],o=!1,s=e[1].toLowerCase(),l=e[2].replace(Na.singleArgument,(u,h)=>{let{value:f,meta:m}=K4(h);return(u.startsWith("/")||s!=="color"&&r.length===3)&&(o=!0),r.push(f),i.push(m),""});return{name:s,args:r,argMeta:i,lastAlpha:o,commas:l.includes(","),rawName:e[1],rawArgs:e[2]}}}function Ne(t,e){if(Array.isArray(t))return t.map(i=>Ne(i,e));if(!t)throw new TypeError("Empty color reference");Bi(t)&&(t=n0(t,e));let r=t.space||t.spaceId;return typeof r=="string"&&(t.space=ke.get(r)),t.alpha===void 0&&(t.alpha=1),t}var X4=75e-6,ke=class Zr{constructor(e){this.id=e.id,this.name=e.name,this.base=e.base?Zr.get(e.base):null,this.aliases=e.aliases,this.displaySpaces=e.displaySpaces?.map(o=>Zr.get(o)),this.bases=[];for(let o=this.base;o;o=o.base)this.bases.push(o);e.rgbGamut&&(this.rgbGamut=e.rgbGamut),e.linearGamut&&(this.linearGamut=e.linearGamut),this.base&&(e.fromBase&&(this.fromBase=e.fromBase),e.toBase&&(this.toBase=e.toBase));let r=e.coords??this.base.coords;for(let o in r)"name"in r[o]||(r[o].name=o);this.coords=r;let i=e.white??this.base.white??"D65";this.white=Gl(i),this.formats=e.formats??{};for(let o in this.formats){let s=this.formats[o];s.type||="function",s.name||=o}this.formats.color?.id||(this.formats.color={...this.formats.color??{},id:e.cssId||this.id}),e.gamutSpace?this.gamutSpace=e.gamutSpace==="self"?this:Zr.get(e.gamutSpace):this.isPolar?this.gamutSpace=this.base:this.gamutSpace=this,this.gamutSpace.isUnbounded&&(this.inGamut=(o,s)=>!0),this.M=e.M??{},this.referred=e.referred,Object.defineProperty(this,"path",{value:J4(this).reverse(),writable:!1,enumerable:!0,configurable:!0}),$n.run("colorspace-init-end",this)}inGamut(e,{epsilon:r=X4}={}){if(!this.equals(this.gamutSpace))return e=this.to(this.gamutSpace,e),this.gamutSpace.inGamut(e,{epsilon:r});let i=Object.values(this.coords);return e.every((o,s)=>{let l=i[s];if(l.type!=="angle"&&l.range){if(Ve(o))return!0;let[u,h]=l.range;return(u===void 0||o>=u-r)&&(h===void 0||o<=h+r)}return!0})}get isUnbounded(){return Object.values(this.coords).every(e=>!("range"in e))}get cssId(){return this.formats?.color?.id||this.id}get hueId(){for(let e in this.coords)if(this.coords[e].type==="angle")return e;return null}get hueIndex(){return Object.keys(this.coords).findIndex(e=>this.coords[e].type==="angle")}get isPolar(){return this.hueId!==null}getFormat(e){if(!e)return null;e==="default"?e=Object.values(this.formats)[0]:typeof e=="string"&&(e=this.formats[e]);let r=r0.get(e,this);return r!==e&&e.name in this.formats&&(this.formats[e.name]=r),r}equals(e){return e?this===e||this.id===e||this.id===e.id:!1}to(e,r){if(arguments.length===1){const u=Ne(e);[e,r]=[u.space,u.coords]}if(e=Zr.get(e),this.equals(e))return r;r=r.map(u=>Ve(u)?0:u);let i=this.path,o=e.path,s,l;for(let u=0;u<i.length&&i[u].equals(o[u]);u++)s=i[u],l=u;if(!s)throw new Error(`Cannot convert between color spaces ${this} and ${e}: no connection space was found`);for(let u=i.length-1;u>l;u--)r=i[u].toBase(r);for(let u=l+1;u<o.length;u++)r=o[u].fromBase(r);return r}from(e,r){if(arguments.length===1){const i=Ne(e);[e,r]=[i.space,i.coords]}return e=Zr.get(e),e.to(this,r)}toString(){return`${this.name} (${this.id})`}getMinCoords(){let e=[];for(let r in this.coords){let i=this.coords[r],o=i.range||i.refRange;e.push(o?.min??0)}return e}static registry={};static get all(){return[...new Set(Object.values(Zr.registry))]}static register(e,r){if(arguments.length===1&&(r=arguments[0],e=r.id),r=this.get(r),this.registry[e]&&this.registry[e]!==r)throw new Error(`Duplicate color space registration: '${e}'`);if(this.registry[e]=r,arguments.length===1&&r.aliases)for(let i of r.aliases)this.register(i,r);return r}static get(e,...r){if(!e||hi(e,this))return e;if(Rn(e)==="string"){let i=Zr.registry[e.toLowerCase()];if(!i)throw new TypeError(`No color space found with id = "${e}"`);return i}if(r.length)return Zr.get(...r);throw new TypeError(`${e} is not a valid color space`)}static findFormat(e,r=Zr.all){if(!e)return null;typeof e=="string"&&(e={name:e});for(let i of r)for(let[o,s]of Object.entries(i.formats)){s.name??=o,s.type??="function";let l=(!e.name||s.name===e.name)&&(!e.type||s.type===e.type);if(e.id){let u=s.ids||[s.id],h=Array.isArray(e.id)?e.id:[e.id];l&&=h.some(f=>u.includes(f))}if(l){let u=r0.get(s,i);return u!==s&&(i.formats[s.name]=u),u}}return null}static resolveCoord(e,r){let i=Rn(e),o,s;if(i==="string"?e.includes(".")?[o,s]=e.split("."):[o,s]=[,e]:Array.isArray(e)?[o,s]=e:(o=e.space,s=e.coordId),o=Zr.get(o),o||(o=r),!o)throw new TypeError(`Cannot resolve coordinate reference ${e}: No color space specified and relative references are not allowed here`);if(i=Rn(s),i==="number"||i==="string"&&s>=0){let h=Object.entries(o.coords)[s];if(h)return{space:o,id:h[0],index:s,...h[1]}}o=Zr.get(o);let l=s.toLowerCase(),u=0;for(let h in o.coords){let f=o.coords[h];if(h.toLowerCase()===l||f.name?.toLowerCase()===l)return{space:o,id:h,index:u,...f};u++}throw new TypeError(`No "${s}" coordinate found in ${o.name}. Its coordinates are: ${Object.keys(o.coords).join(", ")}`)}static DEFAULT_FORMAT={type:"functions",name:"color"}};function J4(t){let e=[t];for(let r=t;r=r.base;)e.push(r);return e}var Bt=new ke({id:"xyz-d65",name:"XYZ D65",coords:{x:{refRange:[0,1],name:"X"},y:{refRange:[0,1],name:"Y"},z:{refRange:[0,1],name:"Z"}},white:"D65",formats:{color:{ids:["xyz-d65","xyz"]}},aliases:["xyz"]}),$t=class extends ke{constructor(t){t.coords||(t.coords={r:{range:[0,1],name:"Red"},g:{range:[0,1],name:"Green"},b:{range:[0,1],name:"Blue"}}),t.base||(t.base=Bt);let e=t.toXYZ_M??t.M?.toXYZ,r=t.fromXYZ_M??t.M?.fromXYZ;t.referred??="display",super(t),e&&r&&(this.M.toXYZ=e,this.M.fromXYZ=r)}toBase(t){let e=tt(t,this.M.toXYZ);return this.white!==this.base.white&&(e=za(this.white,this.base.white,e)),e}fromBase(t){return t=za(this.base.white,this.white,t),tt(t,this.M.fromXYZ)}},Wl=new ke({id:"xyz-d50",name:"XYZ D50",white:"D50",base:Bt,fromBase:t=>za(Bt.white,"D50",t),toBase:t=>za("D50",Bt.white,t)}),Q4=216/24389,o0=24/116,Ha=24389/27,Ul=tr.D50,_r=new ke({id:"lab",name:"Lab",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:Ul,base:Wl,fromBase(t){let e=t.map((r,i)=>r/Ul[i]).map(r=>r>Q4?Math.cbrt(r):(Ha*r+16)/116);return[116*e[1]-16,500*(e[0]-e[1]),200*(e[1]-e[2])]},toBase(t){let[e,r,i]=t,o=[];return o[1]=(e+16)/116,o[0]=r/500+o[1],o[2]=o[1]-i/200,[o[0]>o0?Math.pow(o[0],3):(116*o[0]-16)/Ha,t[0]>8?Math.pow((t[0]+16)/116,3):t[0]/Ha,o[2]>o0?Math.pow(o[2],3):(116*o[2]-16)/Ha].map((s,l)=>s*Ul[l])},formats:{lab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function Pr(t){return typeof t!="number"?t:(t%360+360)%360}function a0(t,e){let[r,i]=e,o=Ve(r),s=Ve(i);if(o&&s)return[r,i];if(o?r=i:s&&(i=r),t==="raw")return e;r=Pr(r),i=Pr(i);let l=i-r;return t==="increasing"?l<0&&(i+=360):t==="decreasing"?l>0&&(r+=360):t==="longer"?-180<l&&l<180&&(l>0?r+=360:i+=360):t==="shorter"&&(l>180?r+=360:l<-180&&(i+=360)),[r,i]}var Ht=new ke({id:"lch",name:"LCH",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,150],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:_r,fromBase(t){if(this.ε===void 0){let l=Object.values(this.base.coords)[1].refRange,u=l[1]-l[0];this.ε=u/1e5}let[e,r,i]=t,o=Math.abs(r)<this.ε&&Math.abs(i)<this.ε,s=o?null:Pr(Math.atan2(i,r)*180/Math.PI);return[e,o?0:Math.sqrt(r**2+i**2),s]},toBase(t){let[e,r,i]=t,o=null,s=null;return Ve(i)||(r=r<0?0:r,o=r*Math.cos(i*Math.PI/180),s=r*Math.sin(i*Math.PI/180)),[e,o,s]},formats:{lch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}}),s0=25**7,Fa=Math.PI,l0=180/Fa,zi=Fa/180;function c0(t){const e=t*t;return e*e*e*t}function d0(t,e,{kL:r=1,kC:i=1,kH:o=1}={}){[t,e]=Ne([t,e]);let[s,l,u]=_r.from(t),h=Ht.from(_r,[s,l,u])[1],[f,m,g]=_r.from(e),b=Ht.from(_r,[f,m,g])[1];h<0&&(h=0),b<0&&(b=0);let k=c0((h+b)/2),v=.5*(1-Math.sqrt(k/(k+s0))),A=(1+v)*l,S=(1+v)*m,_=Math.sqrt(A**2+u**2),E=Math.sqrt(S**2+g**2),I=A===0&&u===0?0:Math.atan2(u,A),L=S===0&&g===0?0:Math.atan2(g,S);I<0&&(I+=2*Fa),L<0&&(L+=2*Fa),I*=l0,L*=l0;let $=f-s,B=E-_,J=L-I,q=I+L,le=Math.abs(J),G;_*E===0?G=0:le<=180?G=J:J>180?G=J-360:J<-180?G=J+360:wr.warn("the unthinkable has happened");let _e=2*Math.sqrt(E*_)*Math.sin(G*zi/2),xe=(s+f)/2,P=(_+E)/2,ee=c0(P),x;_*E===0?x=q:le<=180?x=q/2:q<360?x=(q+360)/2:x=(q-360)/2;let ne=(xe-50)**2,De=1+.015*ne/Math.sqrt(20+ne),de=1+.045*P,Be=1;Be-=.17*Math.cos((x-30)*zi),Be+=.24*Math.cos(2*x*zi),Be+=.32*Math.cos((3*x+6)*zi),Be-=.2*Math.cos((4*x-63)*zi);let ue=1+.015*P*Be,Me=30*Math.exp(-1*((x-275)/25)**2),j=2*Math.sqrt(ee/(ee+s0)),V=-1*Math.sin(2*Me*zi)*j,we=($/(r*De))**2;return we+=(B/(i*de))**2,we+=(_e/(o*ue))**2,we+=V*(B/(i*de))*(_e/(o*ue)),Math.sqrt(we)}var Lo={XYZtoLMS:[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],LMStoXYZ:[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],LMStoLab:[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],LabtoLMS:[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]]},Dr=new ke({id:"oklab",name:"Oklab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:Bt,M:Lo,fromBase(t){let e=tt(t,Lo.XYZtoLMS);return e[0]=Math.cbrt(e[0]),e[1]=Math.cbrt(e[1]),e[2]=Math.cbrt(e[2]),tt(e,Lo.LMStoLab,e)},toBase(t){let e=tt(t,Lo.LabtoLMS);return e[0]=e[0]**3,e[1]=e[1]**3,e[2]=e[2]**3,tt(e,Lo.LMStoXYZ,e)},formats:{oklab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function Vl(t,e){[t,e]=Ne([t,e]);let[r,i,o]=Dr.from(t),[s,l,u]=Dr.from(e),h=r-s,f=i-l,m=o-u;return Math.sqrt(h**2+f**2+m**2)}var e3=75e-6;function Ni(t,e,{epsilon:r=e3}={}){t=Ne(t),e||(e=t.space),e=ke.get(e);let i=t.coords;return e!==t.space&&(i=e.from(t)),e.inGamut(i,{epsilon:r})}function Ke(t,e,{inGamut:r}={}){t=Ne(t),e=ke.get(e);let i=e.from(t),o={space:e,coords:i,alpha:t.alpha};return r&&(o=bn(o,r===!0?void 0:r)),o}Ke.returns="color";function Ro(t,e){t=Ne(t);let r=ke.get(e,e?.space),i=e?.precision,o;return!r||t.space.equals(r)?o=t.coords.slice():o=r.from(t),i===void 0?o:o.map(s=>Dl(s,i))}function yr(t,e){if(t=Ne(t),e==="alpha")return t.alpha??1;let{space:r,index:i}=ke.resolveCoord(e,t.space);return Ro(t,r)[i]}var Pn=new ke({id:"oklch",name:"OkLCh",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:Dr,fromBase:Ht.fromBase,toBase:Ht.toBase,formats:{oklch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});function ql(t,e,r,i){return t=Ne(t),Array.isArray(e)&&([e,r,i]=[t.space,e,r]),e=ke.get(e),t.coords=e===t.space?r.slice():e.to(t.space,r),i!==void 0&&(t.alpha=i),t}ql.returns="color";function vn(t,e,r){if(t=Ne(t),arguments.length===2&&Rn(arguments[1])==="object"){let i=arguments[1];for(let o in i)vn(t,o,i[o])}else if(typeof r=="function"&&(r=r(yr(t,e))),e==="alpha")t.alpha=r;else{let{space:i,index:o}=ke.resolveCoord(e,t.space),s=Ro(t,i);s[o]=r,ql(t,i,s)}return t}vn.returns="color";function Hi(t){return{space:t.space,coords:t.coords.slice(),alpha:t.alpha}}function u0(t,e,r="lab"){r=ke.get(r);let i=r.from(t),o=r.from(e);return Math.sqrt(i.reduce((s,l,u)=>{let h=o[u];return Ve(l)||Ve(h)?s:s+(h-l)**2},0))}function t3(t,e){return u0(t,e,"lab")}var h0=Math.PI/180;function r3(t,e,{l:r=2,c:i=1}={}){[t,e]=Ne([t,e]);let[o,s,l]=_r.from(t),[,u,h]=Ht.from(_r,[o,s,l]),[f,m,g]=_r.from(e),b=Ht.from(_r,[f,m,g])[1];u<0&&(u=0),b<0&&(b=0);let k=o-f,v=u-b,A=s-m,S=l-g,_=A**2+S**2-v**2,E=.511;o>=16&&(E=.040975*o/(1+.01765*o));let I=.0638*u/(1+.0131*u)+.638,L;Ve(h)&&(h=0),h>=164&&h<=345?L=.56+Math.abs(.2*Math.cos((h+168)*h0)):L=.36+Math.abs(.4*Math.cos((h+35)*h0));let $=Math.pow(u,4),B=Math.sqrt($/($+1900)),J=I*(B*L+1-B),q=(k/(r*E))**2;return q+=(v/(i*I))**2,q+=_/J**2,Math.sqrt(q)}var f0=203,Zl=new ke({id:"xyz-abs-d65",cssId:"--xyz-abs-d65",name:"Absolute XYZ D65",coords:{x:{refRange:[0,9504.7],name:"Xa"},y:{refRange:[0,1e4],name:"Ya"},z:{refRange:[0,10888.3],name:"Za"}},base:Bt,fromBase(t){return t.map(e=>e*f0)},toBase(t){return t.map(e=>e/f0)}}),p0=1.15,m0=.66,g0=2610/2**14,n3=2**14/2610,v0=.8359375,b0=2413/128,w0=18.6875,i3=1.7*2523/32,_0=32/(1.7*2523),y0=-.56,jl=16295499532821565e-27,$o={XYZtoCone:[[.41478972,.579999,.014648],[-.20151,1.120649,.0531008],[-.0166008,.2648,.6684799]],ConetoXYZ:[[1.9242264357876067,-1.0047923125953657,.037651404030618],[.35031676209499907,.7264811939316552,-.06538442294808501],[-.09098281098284752,-.3127282905230739,1.5227665613052603]],ConetoIab:[[.5,.5,0],[3.524,-4.066708,.542708],[.199076,1.096799,-1.295875]],IabtoCone:[[1,.13860504327153927,.05804731615611883],[1,-.1386050432715393,-.058047316156118904],[1,-.09601924202631895,-.811891896056039]]},k0=new ke({id:"jzazbz",name:"Jzazbz",coords:{jz:{refRange:[0,1],name:"Jz"},az:{refRange:[-.21,.21]},bz:{refRange:[-.21,.21]}},base:Zl,M:$o,fromBase(t){let[e,r,i]=t,o=p0*e-.1499999999999999*i,s=m0*r- -.33999999999999997*e,l=tt([o,s,i],$o.XYZtoCone).map(function(m){let g=v0+b0*mt(m/1e4,g0),b=1+w0*mt(m/1e4,g0);return mt(g/b,i3)}),[u,h,f]=tt(l,$o.ConetoIab);return[.43999999999999995*u/(1+y0*u)-jl,h,f]},toBase(t){let[e,r,i]=t,o=(e+jl)/(.43999999999999995-y0*(e+jl)),s=tt([o,r,i],$o.IabtoCone).map(function(m){let g=v0-mt(m,_0),b=w0*mt(m,_0)-b0;return 1e4*mt(g/b,n3)}),[l,u,h]=tt(s,$o.ConetoXYZ),f=(l+.1499999999999999*h)/p0;return[f,(u+-.33999999999999997*f)/m0,h]},formats:{jzazbz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}}),Kl=new ke({id:"jzczhz",name:"JzCzHz",coords:{jz:{refRange:[0,1],name:"Jz"},cz:{refRange:[0,.26],name:"Chroma"},hz:{refRange:[0,360],type:"angle",name:"Hue"}},base:k0,fromBase:Ht.fromBase,toBase:Ht.toBase,formats:{jzczhz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});function o3(t,e){[t,e]=Ne([t,e]);let[r,i,o]=Kl.from(t),[s,l,u]=Kl.from(e),h=r-s,f=i-l;Ve(o)&&Ve(u)?(o=0,u=0):Ve(o)?o=u:Ve(u)&&(u=o);let m=o-u,g=2*Math.sqrt(i*l)*Math.sin(m/2*(Math.PI/180));return Math.sqrt(h**2+f**2+g**2)}var E0=.8359375,S0=2413/128,x0=18.6875,A0=2610/16384,a3=2523/32,s3=16384/2610,M0=32/2523,Po={XYZtoLMS:[[.3592832590121217,.6976051147779502,-.035891593232029],[-.1920808463704993,1.100476797037432,.0753748658519118],[.0070797844607479,.0748396662186362,.8433265453898765]],LMStoIPT:[[.5,.5,0],[6610/4096,-13613/4096,7003/4096],[17933/4096,-17390/4096,-543/4096]],IPTtoLMS:[[.9999999999999998,.0086090370379328,.111029625003026],[.9999999999999998,-.0086090370379328,-.1110296250030259],[.9999999999999998,.5600313357106791,-.3206271749873188]],LMStoXYZ:[[2.0701522183894223,-1.3263473389671563,.2066510476294053],[.3647385209748072,.6805660249472273,-.0453045459220347],[-.0497472075358123,-.0492609666966131,1.1880659249923042]]},Yl=new ke({id:"ictcp",name:"ICTCP",coords:{i:{refRange:[0,1],name:"I"},ct:{refRange:[-.5,.5],name:"CT"},cp:{refRange:[-.5,.5],name:"CP"}},base:Zl,M:Po,fromBase(t){return l3(tt(t,Po.XYZtoLMS))},toBase(t){let e=c3(t);return tt(e,Po.LMStoXYZ)},formats:{ictcp:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function l3(t){let e=t.map(function(r){return((E0+S0*(r/1e4)**A0)/(1+x0*(r/1e4)**A0))**a3});return tt(e,Po.LMStoIPT)}function c3(t){return tt(t,Po.IPTtoLMS).map(function(e){return 1e4*(Math.max(e**M0-E0,0)/(S0-x0*e**M0))**s3})}function d3(t,e){[t,e]=Ne([t,e]);let[r,i,o]=Yl.from(t),[s,l,u]=Yl.from(e);return 720*Math.sqrt((r-s)**2+.25*(i-l)**2+(o-u)**2)}function u3(t,e){[t,e]=Ne([t,e]);let r=2,[i,o,s]=Dr.from(t),[l,u,h]=Dr.from(e),f=i-l,m=r*(o-u),g=r*(s-h);return Math.sqrt(f**2+m**2+g**2)}var h3=tr.D65,I0=.42,C0=1/I0,Xl=2*Math.PI,Do={cat16:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],cat16Inv:[[1.8620678550872327,-1.0112546305316843,.14918677544445175],[.38752654323613717,.6214474419314753,-.008973985167612518],[-.015841498849333856,-.03412293802851557,1.0499644368778496]],m1:[[460,451,288],[460,-891,-261],[460,-220,-6300]]},f3={dark:[.8,.525,.8],dim:[.9,.59,.9],average:[1,.69,1]},fi={h:[20.14,90,164.25,237.53,380.14],e:[.8,.7,1,1.2,.8],H:[0,100,200,300,400]},p3=180/Math.PI,O0=Math.PI/180;function T0(t,e){return t.map(r=>{const i=mt(e*Math.abs(r)*.01,I0);return 400*Ba(i,r)/(i+27.13)})}function m3(t,e){const r=100/e*27.13**C0;return t.map(i=>{const o=Math.abs(i);return Ba(r*mt(o/(400-o),C0),i)})}function g3(t){let e=Pr(t);e<=fi.h[0]&&(e+=360);const r=e0(fi.h,e)-1,[i,o]=fi.h.slice(r,r+2),[s,l]=fi.e.slice(r,r+2),u=fi.H[r],h=(e-i)/s;return u+100*h/(h+(o-e)/l)}function v3(t){let e=(t%400+400)%400;const r=Math.floor(.01*e);e=e%100;const[i,o]=fi.h.slice(r,r+2),[s,l]=fi.e.slice(r,r+2);return Pr((e*(l*i-s*o)-100*i*l)/(e*(l-s)-100*l))}function L0(t,e,r,i,o){const s={};s.discounting=o,s.refWhite=t,s.surround=i;const l=t.map(v=>v*100);s.la=e,s.yb=r;const u=l[1],h=tt(l,Do.cat16);let f=f3[s.surround];const m=f[0];s.c=f[1],s.nc=f[2];const g=(1/(5*s.la+1))**4;s.fl=g*s.la+.1*(1-g)*(1-g)*Math.cbrt(5*s.la),s.flRoot=s.fl**.25,s.n=s.yb/u,s.z=1.48+Math.sqrt(s.n),s.nbb=.725*s.n**-.2,s.ncb=s.nbb;const b=o?1:Math.max(Math.min(m*(1-1/3.6*Math.exp((-s.la-42)/92)),1),0);s.dRgb=h.map(v=>To(1,u/v,b)),s.dRgbInv=s.dRgb.map(v=>1/v);const k=T0(h.map((v,A)=>v*s.dRgb[A]),s.fl);return s.aW=s.nbb*(2*k[0]+k[1]+.05*k[2]),s}var R0=L0(h3,64/Math.PI*.2,20,"average",!1);function $0(t,e){if(!(t.J!==void 0^t.Q!==void 0))throw new Error("Conversion requires one and only one: 'J' or 'Q'");if(!(t.C!==void 0^t.M!==void 0^t.s!==void 0))throw new Error("Conversion requires one and only one: 'C', 'M' or 's'");if(!(t.h!==void 0^t.H!==void 0))throw new Error("Conversion requires one and only one: 'h' or 'H'");if(t.J===0||t.Q===0)return[0,0,0];let r=0;t.h!==void 0?r=Pr(t.h)*O0:r=v3(t.H)*O0;const i=Math.cos(r),o=Math.sin(r);let s=0;t.J!==void 0?s=mt(t.J,.5)*.1:t.Q!==void 0&&(s=.25*e.c*t.Q/((e.aW+4)*e.flRoot));let l=0;t.C!==void 0?l=t.C/s:t.M!==void 0?l=t.M/e.flRoot/s:t.s!==void 0&&(l=4e-4*t.s**2*(e.aW+4)/e.c);const u=mt(l*Math.pow(1.64-Math.pow(.29,e.n),-.73),10/9),h=.25*(Math.cos(r+2)+3.8),f=e.aW*mt(s,2/e.c/e.z),m=5e4/13*e.nc*e.ncb*h,g=f/e.nbb,b=23*(g+.305)*zl(u,23*m+u*(11*i+108*o)),k=b*i,v=b*o,A=m3(tt([g,k,v],Do.m1).map(S=>S*1/1403),e.fl);return tt(A.map((S,_)=>S*e.dRgbInv[_]),Do.cat16Inv).map(S=>S/100)}function P0(t,e){const r=t.map(E=>E*100),i=T0(tt(r,Do.cat16).map((E,I)=>E*e.dRgb[I]),e.fl),o=i[0]+(-12*i[1]+i[2])/11,s=(i[0]+i[1]-2*i[2])/9,l=(Math.atan2(s,o)%Xl+Xl)%Xl,u=.25*(Math.cos(l+2)+3.8),h=5e4/13*e.nc*e.ncb*zl(u*Math.sqrt(o**2+s**2),i[0]+i[1]+1.05*i[2]+.305),f=mt(h,.9)*Math.pow(1.64-Math.pow(.29,e.n),.73),m=e.nbb*(2*i[0]+i[1]+.05*i[2]),g=mt(m/e.aW,.5*e.c*e.z),b=100*mt(g,2),k=4/e.c*g*(e.aW+4)*e.flRoot,v=f*g,A=v*e.flRoot,S=Pr(l*p3),_=g3(S);return{J:b,C:v,h:S,s:50*mt(e.c*f/(e.aW+4),.5),Q:k,M:A,H:_}}var b3=new ke({id:"cam16-jmh",cssId:"--cam16-jmh",name:"CAM16-JMh",coords:{j:{refRange:[0,100],name:"J"},m:{refRange:[0,105],name:"Colorfulness"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:Bt,M:Do,fromBase(t){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);const e=P0(t,R0),r=Math.abs(e.M)<this.ε;return[e.J,r?0:e.M,r?null:e.h]},toBase(t){return $0({J:t[0],M:t[1],h:t[2]},R0)}}),w3=tr.D65,_3=216/24389,D0=24389/27;function y3(t){return 116*(t>_3?Math.cbrt(t):(D0*t+16)/116)-16}function Jl(t){return t>8?Math.pow((t+16)/116,3):t/D0}function k3(t,e){let[r,i,o]=t,s=[],l=0;if(o===0)return[0,0,0];let u=Jl(o);o>0?l=.00379058511492914*o**2+.608983189401032*o+.9155088574762233:l=9514440756550361e-21*o**2+.08693057439788597*o-21.928975842194614;const h=2e-12,f=15;let m=0,g=1/0,b=[0,0,0];for(;m<=f;){s=$0({J:l,C:i,h:r},e);const k=Math.abs(s[1]-u);if(k<g){if(k<=h)return s;b=s,g=k}l=l-(s[1]-u)*l/(2*s[1]),m+=1}return b}function E3(t,e){const r=y3(t[1]);if(r===0)return[0,0,0];const i=P0(t,Ga);return[Pr(i.h),i.C,r]}var Ga=L0(w3,200/Math.PI*Jl(50),Jl(50)*100,"average",!1),Bo=new ke({id:"hct",name:"HCT",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},c:{refRange:[0,145],name:"Colorfulness"},t:{refRange:[0,100],name:"Tone"}},base:Bt,fromBase(t){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let e=E3(t,Ga);return e[1]<this.ε&&(e[1]=0,e[0]=null),e},toBase(t){return k3(t,Ga)},formats:{color:{id:"--hct",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),S3=Math.PI/180,B0=[1,.007,.0228];function z0(t){t[1]<0&&(t=Bo.fromBase(Bo.toBase(t)));const e=Math.log(Math.max(1+B0[2]*t[1]*Ga.flRoot,1))/B0[2],r=t[0]*S3,i=e*Math.cos(r),o=e*Math.sin(r);return[t[2],i,o]}function x3(t,e){[t,e]=Ne([t,e]);let[r,i,o]=z0(Bo.from(t)),[s,l,u]=z0(Bo.from(e));return Math.sqrt((r-s)**2+(i-l)**2+(o-u)**2)}var{cos:it,sin:ot,sqrt:Fi,atan2:Yt,exp:Gi,abs:Ql,pow:Wa,PI:A3}=Math,M3=[[1.000042977349746,20718877053183e-18,-4361018085669474e-20],[26946201090235744e-21,.9999906145080147,-14898828405401079e-21],[-7941753620756204e-21,12875204405137254e-21,.9997859822609763]],I3=[[.9999570254019492,-2071874272730964e-20,4361733292468361e-20],[-2694517763358666e-20,1.000009385946497,1490098223546482e-20],[7943459292954202e-21,-1287824596735154e-20,1.000214063706999]],C3=[[.7212986433113499,.45344826541531813,-.19288975751942616],[-.788211869495579,1.795241376757236,.0876172451181785],[-.0917700599912156,.45765588659459255,1.2922045513917677]],O3=[[1.065107295808859,-.3150044075301121,.1803492381741039],[.4721107713837796,.4271995765962455,.04150680489380985],[-.09156391926309541,-.1736709363194979,.7719790382558294]],ec=[.47229813098762524,.5149184096354483,.5113233386366979],tc=[2.1173067060606283,1.9420552485353544,1.9557096741686448],T3=[[-.26355622180094096,.4168322883703174,.4926763141656403],[1.8897570508777322,-3.1212232034205774,1.0421666921060384],[.3585108617962056,1.7694028193790368,-1.4120626067695372]],L3=[[.9183897822815021,.5232051237088666,.7065804598090856],[1.0899090574433026,.07005324849041904,.4319776874787044],[1.598895729264209,.22061850068770233,.012506037355220951]],pi={CAT_TO_HELM:M3,CAT_FROM_HELM:I3,M1:C3,M1_INV:O3,M2:T3,M2_INV:L3},R3=-.02833024015436984,N0=-.21131429516166544,H0=.2189784817615645,F0=-.06871898981942523,G0=.005506053349515315,W0=-.0641329861299175,U0=-.053592461436994296,V0=-.00954137464208059,q0=.2676231133101982,Z0=.8934892185255707,j0=.7173169828841472,K0=.6915224124600773,Y0=.48647127559605596,X0=.9853124591201782,rc=.5385456675962418,nc=.12508858146241716,ic=.6768950256217603,J0=-.4963251525324449,Q0=-.09564696283240552,eh=-.029053748937210654,th=1.3346761652952872,rh=-.1698908144723919,$3=-.195370576218515,P3=.5330819227283227,D3=.08863325582067766,B3=.9365540137751136,z3=.13789738139719568,N3=.061650260197979936,H3=.0641970862504494,F3=-.027401052793571013,G3=-.09900209889026965,W3=.059635520647228726,U3=-.013586499967803128,V3=.2253393118474472,q3=-1.5239477450767043,Z3=-1.751157310240011,j3=-.43576378069144767,K3=1.060094063845983,Y3=.47931193034584496,X3=-.2622579649434462,J3=.13610794232685908,Q3=.1168702235362288,eb=-.01617739641422492,tb=.038145638815030566,nh=-28.2*A3/180,Ua=it(nh),Va=ot(nh);function ih(t){return R3*it(t)+N0*ot(t)+H0*it(2*t)+F0*ot(2*t)+G0*it(3*t)+W0*ot(3*t)+U0*it(4*t)+V0*ot(4*t)}function rb(t){return .02833024015436984*ot(t)+N0*it(t)+-2*H0*ot(2*t)+2*F0*it(2*t)+-3*G0*ot(3*t)+3*W0*it(3*t)+-4*U0*ot(4*t)+4*V0*it(4*t)}function oh(t){let e=$3*it(t)+P3*ot(t)+D3*it(2*t)+B3*ot(2*t)+z3*it(3*t)+N3*ot(3*t)+H3*it(4*t)+F3*ot(4*t);return Gi(e)}function ah(t){let e=t-.5;return Gi(Yr(-30,q3*e+Z3*e*e,30))}function sh(t,e){let r=j3*it(t)+K3*ot(t)+Y3*it(2*t)+X3*ot(2*t);return Gi(Yr(-30,(e-.5)*r,30))}function lh(t){let e=J3*it(t)+Q3*ot(t)+eb*it(2*t)+tb*ot(2*t);return Gi(e)}function ch(t){return 1+G3*it(t)+W3*ot(t)+U3*it(2*t)+V3*ot(2*t)}function nb(t,e){let r=t*(1-t),i=t+rc*r+nc*r*(.5-t)+ic*r*r;return i+=r*(J0*it(e)+Q0*ot(e)),i}function ib(t,e){let r=J0*it(e)+Q0*ot(e),i=t;for(let o=0;o<15;o++){let s=i*(1-i),l=1-2*i,u=i+(rc+r)*s+nc*s*(.5-i)+ic*s*s-t,h=1+(rc+r)*l+nc*(l*(.5-i)-s)+ic*2*s*l;Ql(h)<1e-10&&(h=1),i-=u/h}return i}function ob(t,e){let r=eh+th*it(e)+rh*ot(e),i=t<1?1-t:0,o=r*t*i*i;return t*Gi(Yr(-30,o,30))}function ab(t,e){let r=eh+th*it(e)+rh*ot(e),i=t;for(let o=0;o<12;o++){let s=i<1?1-i:0,l=r*i*s*s,u=Gi(Yr(-30,l,30)),h=i*u-t,f=r*s*(1-3*i),m=u*(1+i*f);Ql(m)<1e-10&&(m=1),i-=h/m}return i}var sb=function(t){let e=tt(t,pi.CAT_TO_HELM),[r,i,o]=tt(e,pi.M1),s=mt(r,ec[0]),l=mt(i,ec[1]),u=mt(o,ec[2]),[h,f,m]=tt([s,l,u],pi.M2),g=Yt(m,f),b=Fi(f*f+m*m),k=ih(g),v=g+k;f=b*it(v),m=b*ot(v);let A=Fi(f*f+m*m),S=q0*Wa(A,Yr(.01,Z0,10)),_=Yt(m,f),E=1+j0*it(_)+K0*ot(_)+Y0*it(2*_)+X0*ot(2*_);h+=S*E,g=Yt(m,f),h=nb(h,g),g=Yt(m,f),h=ob(h,g),g=Yt(m,f);let I=oh(g);f*=I,m*=I,g=Yt(m,f),b=Fi(f*f+m*m);let L=ch(g),$=b>0?Wa(b,L):0;f=$*it(g),m=$*ot(g);let B=ah(h);f*=B,m*=B,g=Yt(m,f);let J=sh(g,h);f*=J,m*=J,g=Yt(m,f),h*=lh(g);let q=f*Ua-m*Va,le=f*Va+m*Ua;return[h,q,le]},lb=function(t){let[e,r,i]=t,o=r*Ua+i*Va,s=-r*Va+i*Ua;r=o,i=s;let l=Yt(i,r);e/=lh(l),l=Yt(i,r);let u=sh(l,e);r/=u,i/=u;let h=ah(e);r/=h,i/=h,l=Yt(i,r);let f=Fi(r*r+i*i),m=ch(l),g=f>0?Wa(f,1/m):0;r=g*it(l),i=g*ot(l),l=Yt(i,r);let b=oh(l);r/=b,i/=b,l=Yt(i,r),e=ab(e,l),l=Yt(i,r),e=ib(e,l);let k=Fi(r*r+i*i),v=q0*Wa(k,Yr(.01,Z0,10)),A=Yt(i,r),S=1+j0*it(A)+K0*ot(A)+Y0*it(2*A)+X0*ot(2*A);e-=v*S;let _=Yt(i,r);f=Fi(r*r+i*i);let E=_;for(let G=0;G<8;G++){let _e=E+ih(E)-_,xe=1+rb(E);Ql(xe)<1e-10&&(xe=1),E-=_e/xe}r=f*it(E),i=f*ot(E);let[I,L,$]=tt([e,r,i],pi.M2_INV),B=mt(I,tc[0]),J=mt(L,tc[1]),q=mt($,tc[2]),le=tt([B,J,q],pi.M1_INV);return tt(le,pi.CAT_FROM_HELM)},oc=new ke({id:"helmlab-metric",name:"Helmlab MetricSpace",cssId:"--helmlab-metric",coords:{l:{refRange:[0,1.6],name:"Lightness"},a:{refRange:[-1.5,1.5]},b:{refRange:[-1.5,1.5]}},white:"D65",base:Bt,M:pi,fromBase(t){return sb(t)},toBase(t){return lb(t)}}),cb=-.9155125151657894,db=2.9268353744941558,ub=3.966003089807536,hb=1.9737081170404969,fb=52.473130649294724,pb=.47897301074925214;function mb(t,e){[t,e]=Ne([t,e]);let[r,i,o]=oc.from(t),[s,l,u]=oc.from(e),h=r-s,f=i-l,m=o-u,g=(r+s)*.5,b=1+cb*(g-.5)**2,k=(Math.sqrt(i**2+o**2)+Math.sqrt(l**2+u**2))*.5,v=1+db*k,A=(h**2/b**2+ub*(f**2+m**2)/v**2)**(hb/2);return(A/(1+fb*A))**pb}var Wi={deltaE76:t3,deltaECMC:r3,deltaE2000:d0,deltaEJz:o3,deltaEITP:d3,deltaEOK:Vl,deltaEOK2:u3,deltaEHCT:x3,deltaEHelmlab:mb};function gb(t){return Math.max(parseFloat(`1e${(t?Math.floor(Math.log10(Math.abs(t))):0)-2}`),1e-6)}var dh={hct:{method:"hct.c",jnd:2,deltaEMethod:"hct",blackWhiteClamp:{}},"hct-tonal":{method:"hct.c",jnd:0,deltaEMethod:"hct",blackWhiteClamp:{channel:"hct.t",min:0,max:100}}};function bn(t,{method:e=wr.gamut_mapping,space:r=void 0,deltaEMethod:i="",jnd:o=2,blackWhiteClamp:s=void 0}={}){if(t=Ne(t),Bi(arguments[1])?r=arguments[1]:r||(r=t.space),r=ke.get(r),Ni(t,r,{epsilon:0}))return t;let l;if(e==="css")l=vb(t,{space:r});else if(e==="raytrace")l=wb(t,{space:r});else{if(e!=="clip"){Object.prototype.hasOwnProperty.call(dh,e)&&({method:e,jnd:o,deltaEMethod:i,blackWhiteClamp:s}=dh[e]);let u=d0;if(i!==""){for(let f in Wi)if("deltae"+i.toLowerCase()===f.toLowerCase()){u=Wi[f];break}}o===0&&(o=1e-16);let h=bn(Ke(t,r),{method:"clip",space:r});if(u(t,h)>o){if(s&&Object.keys(s).length===3){let _=ke.resolveCoord(s.channel),E=yr(Ke(t,_.space),_.id);if(Ve(E)&&(E=0),E>=s.max)return Ke({space:"xyz-d65",coords:tr.D65},t.space);if(E<=s.min)return Ke({space:"xyz-d65",coords:[0,0,0]},t.space)}let f=ke.resolveCoord(e),m=f.space,g=f.id,b=Ke(t,m);b.coords.forEach((_,E)=>{Ve(_)&&(b.coords[E]=0)});let k=(f.range||f.refRange)[0],v=gb(o),A=k,S=yr(b,g);for(;S-A>v;){let _=Hi(b);_=bn(_,{space:r,method:"clip"}),u(b,_)-o<v?A=yr(b,g):S=yr(b,g),vn(b,g,(A+S)/2)}l=Ke(b,r)}else l=h}else l=Ke(t,r);if(e==="clip"||!Ni(l,r,{epsilon:0})){let u=Object.values(r.coords).map(h=>h.range||[]);l.coords=l.coords.map((h,f)=>{let[m,g]=u[f];return m!==void 0&&(h=Math.max(m,h)),g!==void 0&&(h=Math.min(h,g)),h})}}return r!==t.space&&(l=Ke(l,t.space)),t.coords=l.coords,t}bn.returns="color";var qa={WHITE:{space:Dr,coords:[1,0,0],alpha:1},BLACK:{space:Dr,coords:[0,0,0],alpha:1}};function vb(t,{space:e}={}){if(t=Ne(t),e||(e=t.space),e=ke.get(e),e.isUnbounded)return Ke(t,e);const o=Ke(t,Pn);let s=o.coords[0];if(s>=1){const k=Ke(qa.WHITE,e);return k.alpha=t.alpha,Ke(k,e)}if(s<=0){const k=Ke(qa.BLACK,e);return k.alpha=t.alpha,Ke(k,e)}if(Ni(o,e,{epsilon:0}))return Ke(o,e);function l(k){const v=Ke(k,e),A=Object.values(e.coords);return v.coords=v.coords.map((S,_)=>{if("range"in A[_]){const[E,I]=A[_].range;return Yr(E,S,I)}return S}),v}let u=0,h=o.coords[1],f=!0,m=Hi(o),g=l(m),b=Vl(g,m);if(b<.02)return g;for(;h-u>1e-4;){const k=(u+h)/2;if(m.coords[1]=k,f&&Ni(m,e,{epsilon:0}))u=k;else if(g=l(m),b=Vl(g,m),b<.02){if(.02-b<1e-4)break;f=!1,u=k}else h=k}return g}function bb(t,e,r=[0,0,0],i=[1,1,1]){let o=1/0,s=-1/0,l=[];for(let u=0;u<3;u++){const h=t[u],f=e[u]-h,m=r[u],g=i[u];if(l.push(f),Math.abs(f)>1e-12){const b=1/f,k=(m-h)*b,v=(g-h)*b;s=Math.max(Math.min(k,v),s),o=Math.min(Math.max(k,v),o)}else if(h<m||h>g)return[]}return s>o||o<0?[]:(s<0&&(s=o),isFinite(s)?[t[0]+l[0]*s,t[1]+l[1]*s,t[2]+l[2]*s]:[])}function wb(t,{space:e}={}){if(t=Ne(t),e||(e=t.space),e=ke.get(e),e.isUnbounded)return Ke(t,e);let r=Ke(t,Pn),[i,o,s]=r.coords;if(i>=1){const A=Ke(qa.WHITE,e);return A.alpha=t.alpha,Ke(A,e)}else if(i<=0){const A=Ke(qa.BLACK,e);return A.alpha=t.alpha,Ke(A,e)}const l=e,u=e.rgbGamut;if(u!==void 0&&(e=u),!hi(e,$t))throw Error("An RGB gamut is required");let[h,f]=Object.values(e.coords)[0].range,m=[f,f,f];const g=e.linearGamut;g!==void 0&&(f=Ke({space:e,coords:m,alpha:t.alpha},g).coords[0],m=[f,f,f],e=g,h=Object.values(e.coords)[0].range[0]);let b=[h,h,h],k=Ke(r,e);if(!k.coords.every(A=>h<=A&&A<=f)){let A=Ke({space:Pn,coords:[i,0,s]},e).coords;const S=h+1e-12,_=f-1e-12;let E=k.coords;for(let I=0;I<4;I++){if(I){const $=Ke(k,Pn);$.coords[0]=i,$.coords[2]=s,k=Ke($,e)}const L=bb(A,k.coords,b,m);if(L.length===0){k.coords=[...E];break}I&&k.coords.every($=>S<$&&$<_)&&(A=[...k.coords]),E=L,k.coords=[...L]}}k=Ke(k,l);const v=Object.values(l.coords);return k.coords=k.coords.map((A,S)=>{if("range"in v[S]){const[_,E]=v[S].range;return Yr(_,A,E)}return A}),k}var Ui=class extends ke{constructor(t){let e=ke.get(t.base),r=t.chroma??"c",i=Object.keys(e.coords),o=i.indexOf(r);if(o===-1)throw new TypeError(`GamutRelativeColorSpace needs a "${r}" coordinate, got ${e.id}`);let s=Object.fromEntries(Object.entries(e.coords).map(([u,h])=>[u,{...h}]));s[r].range=[0,1],delete s[r].refRange,t.coords??=s,t.formats??={color:{coords:i.map(u=>{if(e.coords[u].type==="angle")return"<number> | <angle>";let[h,f]=e.coords[u].range??e.coords[u].refRange??[];return u===r||h===0&&f===1?"<percentage> | <number>":"<number> | <percentage>"})}},super(t),this.chromaIndex=o,this.method=`${e.id}.${r}`;let l=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]];this.oogChroma=1.01*Math.max(...l.map(u=>e.from(this.gamutSpace,u)[this.chromaIndex]||0))}maxChroma(t){let e=[...t];return e[this.chromaIndex]=this.oogChroma,bn({space:this.base,coords:e},{space:this.gamutSpace,method:this.method,deltaEMethod:"OK",jnd:0}).coords[this.chromaIndex]}toBase(t){return t=[...t],t.some((e,r)=>r!==this.chromaIndex&&Ve(e))?t[this.chromaIndex]!==0&&(t[this.chromaIndex]=null):Ve(t[this.chromaIndex])||(t[this.chromaIndex]*=this.maxChroma(t)),t}fromBase(t){if(t=[...t],t.some((e,r)=>r!==this.chromaIndex&&Ve(e)))t[this.chromaIndex]!==0&&(t[this.chromaIndex]=null);else if(!Ve(t[this.chromaIndex])){let e=this.maxChroma(t);t[this.chromaIndex]=e?t[this.chromaIndex]/e:0}return t}};function uh(t,e={}){if(Array.isArray(t))return t.map(h=>uh(h,e));let{cssProperty:r="background-color",element:i,...o}=e,s=null;try{return Ne(t,o)}catch(h){s=h}let{CSS:l,getComputedStyle:u}=globalThis;if(Bi(t)&&i&&l&&u&&l.supports(r,t)){let h=i.style[r];t!==h&&(i.style[r]=t);let f=u(i).getPropertyValue(r);if(t!==h&&(i.style[r]=h),f!==t)try{return Ne(f,o)}catch(m){s=m}else s={message:"Color value is a valid CSS color, but it could not be resolved :("}}return e.errorMeta&&(e.errorMeta.error=s),null}function Vi(t,e={}){let{precision:r=wr.precision,format:i,inGamut:o=!0,coords:s,alpha:l,commas:u}=e,h,f=Ne(t),m=i,g=f.parseMeta;g&&!i&&(g.format.canSerialize()&&(i=g.format,m=g.formatId),s??=g.types,l??=g.alphaType,u??=g.commas),m&&(i=f.space.getFormat(i)??ke.findFormat(m)),i||(i=f.space.getFormat("default")??ke.DEFAULT_FORMAT,m=i.name),i&&i.space&&i.space!==f.space&&(f=Ke(f,i.space));let b=f.coords.slice();if(o||=i.toGamut,o&&!Ni(f)&&(b=bn(Hi(f),o===!0?void 0:o).coords),i.type==="custom")if(i.serialize)h=i.serialize(b,f.alpha,e);else throw new TypeError(`format ${m} can only be used to parse colors, not for serialization`);else{let k=i.name||"color",v=i.serializeCoords(b,r,s);if(k==="color"){let I=i.id||i.ids?.[0]||f.space.cssId||f.space.id;v.unshift(I)}let A=f.alpha;l!==void 0&&typeof l!="object"&&(l=typeof l=="string"?{type:l}:{include:l});let S=l?.type??"<number>",_=l?.include===!0||i.alpha===!0||l?.include!==!1&&i.alpha!==!1&&A<1,E="";if(u??=i.commas,_){if(r!==null){let I;S==="<percentage>"&&(I="%",A*=100),A=Pl(A,{precision:r,unit:I})}E=`${u?",":" /"} ${A}`}h=`${k}(${v.join(u?", ":" ")}${E})`}return h}var hh={toXYZ:[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],fromXYZ:[[1.716651187971268,-.355670783776392,-.25336628137366],[-.666684351832489,1.616481236634939,.0157685458139111],[.017639857445311,-.042770613257809,.942103121235474]]},zo=new $t({id:"rec2020-linear",cssId:"--rec2020-linear",name:"Linear REC.2020",white:"D65",M:hh}),qi=new $t({id:"rec2020",name:"REC.2020",base:zo,linearGamut:zo,toBase(t){return t.map(function(e){let r=e<0?-1:1,i=e*r;return r*Math.pow(i,2.4)})},fromBase(t){return t.map(function(e){let r=e<0?-1:1,i=e*r;return r*Math.pow(i,1/2.4)})}}),_b={toXYZ:[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],fromXYZ:[[2.493496911941425,-.9313836179191239,-.40271078445071684],[-.8294889695615747,1.7626640603183463,.023624685841943577],[.03584583024378447,-.07617238926804182,.9568845240076872]]},ac=new $t({id:"p3-linear",cssId:"display-p3-linear",name:"Linear P3",white:"D65",M:_b}),sc={toXYZ:[[.41239079926595934,.357584339383878,.1804807884018343],[.21263900587151027,.715168678767756,.07219231536073371],[.01933081871559182,.11919477979462598,.9505321522496607]],fromXYZ:[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]]},lc=new $t({id:"srgb-linear",name:"Linear sRGB",white:"D65",M:sc}),fh={aliceblue:[240/255,248/255,1],antiquewhite:[250/255,235/255,215/255],aqua:[0,1,1],aquamarine:[127/255,1,212/255],azure:[240/255,1,1],beige:[245/255,245/255,220/255],bisque:[1,228/255,196/255],black:[0,0,0],blanchedalmond:[1,235/255,205/255],blue:[0,0,1],blueviolet:[138/255,43/255,226/255],brown:[165/255,42/255,42/255],burlywood:[222/255,184/255,135/255],cadetblue:[95/255,158/255,160/255],chartreuse:[127/255,1,0],chocolate:[210/255,105/255,30/255],coral:[1,127/255,80/255],cornflowerblue:[100/255,149/255,237/255],cornsilk:[1,248/255,220/255],crimson:[220/255,20/255,60/255],cyan:[0,1,1],darkblue:[0,0,139/255],darkcyan:[0,139/255,139/255],darkgoldenrod:[184/255,134/255,11/255],darkgray:[169/255,169/255,169/255],darkgreen:[0,100/255,0],darkgrey:[169/255,169/255,169/255],darkkhaki:[189/255,183/255,107/255],darkmagenta:[139/255,0,139/255],darkolivegreen:[85/255,107/255,47/255],darkorange:[1,140/255,0],darkorchid:[.6,50/255,.8],darkred:[139/255,0,0],darksalmon:[233/255,150/255,122/255],darkseagreen:[143/255,188/255,143/255],darkslateblue:[72/255,61/255,139/255],darkslategray:[47/255,79/255,79/255],darkslategrey:[47/255,79/255,79/255],darkturquoise:[0,206/255,209/255],darkviolet:[148/255,0,211/255],deeppink:[1,20/255,147/255],deepskyblue:[0,191/255,1],dimgray:[105/255,105/255,105/255],dimgrey:[105/255,105/255,105/255],dodgerblue:[30/255,144/255,1],firebrick:[178/255,34/255,34/255],floralwhite:[1,250/255,240/255],forestgreen:[34/255,139/255,34/255],fuchsia:[1,0,1],gainsboro:[220/255,220/255,220/255],ghostwhite:[248/255,248/255,1],gold:[1,215/255,0],goldenrod:[218/255,165/255,32/255],gray:[128/255,128/255,128/255],green:[0,128/255,0],greenyellow:[173/255,1,47/255],grey:[128/255,128/255,128/255],honeydew:[240/255,1,240/255],hotpink:[1,105/255,180/255],indianred:[205/255,92/255,92/255],indigo:[75/255,0,130/255],ivory:[1,1,240/255],khaki:[240/255,230/255,140/255],lavender:[230/255,230/255,250/255],lavenderblush:[1,240/255,245/255],lawngreen:[124/255,252/255,0],lemonchiffon:[1,250/255,205/255],lightblue:[173/255,216/255,230/255],lightcoral:[240/255,128/255,128/255],lightcyan:[224/255,1,1],lightgoldenrodyellow:[250/255,250/255,210/255],lightgray:[211/255,211/255,211/255],lightgreen:[144/255,238/255,144/255],lightgrey:[211/255,211/255,211/255],lightpink:[1,182/255,193/255],lightsalmon:[1,160/255,122/255],lightseagreen:[32/255,178/255,170/255],lightskyblue:[135/255,206/255,250/255],lightslategray:[119/255,136/255,.6],lightslategrey:[119/255,136/255,.6],lightsteelblue:[176/255,196/255,222/255],lightyellow:[1,1,224/255],lime:[0,1,0],limegreen:[50/255,205/255,50/255],linen:[250/255,240/255,230/255],magenta:[1,0,1],maroon:[128/255,0,0],mediumaquamarine:[.4,205/255,170/255],mediumblue:[0,0,205/255],mediumorchid:[186/255,85/255,211/255],mediumpurple:[147/255,112/255,219/255],mediumseagreen:[60/255,179/255,113/255],mediumslateblue:[123/255,104/255,238/255],mediumspringgreen:[0,250/255,154/255],mediumturquoise:[72/255,209/255,.8],mediumvioletred:[199/255,21/255,133/255],midnightblue:[25/255,25/255,112/255],mintcream:[245/255,1,250/255],mistyrose:[1,228/255,225/255],moccasin:[1,228/255,181/255],navajowhite:[1,222/255,173/255],navy:[0,0,128/255],oldlace:[253/255,245/255,230/255],olive:[128/255,128/255,0],olivedrab:[107/255,142/255,35/255],orange:[1,165/255,0],orangered:[1,69/255,0],orchid:[218/255,112/255,214/255],palegoldenrod:[238/255,232/255,170/255],palegreen:[152/255,251/255,152/255],paleturquoise:[175/255,238/255,238/255],palevioletred:[219/255,112/255,147/255],papayawhip:[1,239/255,213/255],peachpuff:[1,218/255,185/255],peru:[205/255,133/255,63/255],pink:[1,192/255,203/255],plum:[221/255,160/255,221/255],powderblue:[176/255,224/255,230/255],purple:[128/255,0,128/255],rebeccapurple:[.4,.2,.6],red:[1,0,0],rosybrown:[188/255,143/255,143/255],royalblue:[65/255,105/255,225/255],saddlebrown:[139/255,69/255,19/255],salmon:[250/255,128/255,114/255],sandybrown:[244/255,164/255,96/255],seagreen:[46/255,139/255,87/255],seashell:[1,245/255,238/255],sienna:[160/255,82/255,45/255],silver:[192/255,192/255,192/255],skyblue:[135/255,206/255,235/255],slateblue:[106/255,90/255,205/255],slategray:[112/255,128/255,144/255],slategrey:[112/255,128/255,144/255],snow:[1,250/255,250/255],springgreen:[0,1,127/255],steelblue:[70/255,130/255,180/255],tan:[210/255,180/255,140/255],teal:[0,128/255,128/255],thistle:[216/255,191/255,216/255],tomato:[1,99/255,71/255],turquoise:[64/255,224/255,208/255],violet:[238/255,130/255,238/255],wheat:[245/255,222/255,179/255],white:[1,1,1],whitesmoke:[245/255,245/255,245/255],yellow:[1,1,0],yellowgreen:[154/255,205/255,50/255]},ph=Array(3).fill("<percentage> | <number>[0, 255]"),mh=Array(3).fill("<number>[0, 255]"),kr=new $t({id:"srgb",name:"sRGB",base:lc,linearGamut:lc,fromBase:t=>t.map(e=>{let r=e<0?-1:1,i=e*r;return i>.0031308?r*(1.055*i**(1/2.4)-.055):12.92*e}),toBase:t=>t.map(e=>{let r=e<0?-1:1,i=e*r;return i<=.04045?e/12.92:r*((i+.055)/1.055)**2.4}),formats:{rgb:{coords:ph},rgb_number:{name:"rgb",commas:!0,coords:mh,alpha:!1},color:{},rgba:{coords:ph,commas:!0,alpha:!0},rgba_number:{name:"rgba",commas:!0,coords:mh},hex:{type:"custom",toGamut:!0,test:t=>/^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(t),parse(t){t.length<=5&&(t=t.replace(/[a-f0-9]/gi,"$&$&"));let e=[];return t.replace(/[a-f0-9]{2}/gi,r=>{e.push(parseInt(r,16)/255)}),{spaceId:"srgb",coords:e.slice(0,3),alpha:e.slice(3)[0]}},serialize:(t,e,{collapse:r=!0,alpha:i}={})=>{(i!==!1&&e<1||i===!0)&&t.push(e),t=t.map(s=>Math.round(s*255));let o=r&&t.every(s=>s%17===0);return"#"+t.map(s=>o?(s/17).toString(16):s.toString(16).padStart(2,"0")).join("")}},keyword:{type:"custom",test:t=>/^[a-z]+$/i.test(t),parse(t){t=t.toLowerCase();let e={spaceId:"srgb",coords:null,alpha:1};if(t==="transparent"?(e.coords=fh.black,e.alpha=0):e.coords=fh[t],e.coords)return e}}}}),Zi=new $t({id:"p3",cssId:"display-p3",name:"P3",base:ac,linearGamut:ac,fromBase:kr.fromBase,toBase:kr.toBase});wr.display_space=kr;var yb;if(typeof CSS<"u"&&CSS.supports)for(let t of[_r,qi,Zi]){let e={space:t,coords:t.getMinCoords(),alpha:1},r=Vi(e);if(CSS.supports("color",r)){wr.display_space=t;break}}function kb(t,{space:e,supports:r=globalThis.CSS?.supports,...i}={}){t=Ne(t);let o=Vi(t,i);if(!r||r("color",o)||!wr.display_space)o=new String(o),o.color=t;else{let s=t;if((t.coords.some(Ve)||Ve(t.alpha))&&!(yb??=r("color","hsl(none 50% 50%)"))&&(s=Hi(t),s.coords=s.coords.map(Rt),s.alpha=Rt(s.alpha),o=Vi(s,i),r("color",o)))return o=new String(o),o.color=s,o;if(e===void 0){e=s.space;let l=e.displaySpaces??e.bases;!e.displaySpaces&&!e.id.startsWith("xyz-")&&(l=l.filter(u=>!u.id.startsWith("xyz-")));for(let u of l){let h=Ke(s,u),f=Vi(h,i);if(r("color",f))return o=new String(f),o.color=h,o}e=wr.display_space}s=Ke(s,e),o=new String(Vi(s,i)),o.color=s}return o}function Eb(t,e,{space:r,hue:i="shorter"}={}){t=Ne(t),r||=t.space,r=ke.get(r);let o=Object.values(r.coords);[t,e]=[t,e].map(f=>Ke(f,r));let[s,l]=[t,e].map(f=>f.coords),u=s.map((f,m)=>{let g=o[m],b=l[m];return g.type==="angle"&&([f,b]=a0(i,[f,b])),gh(f,b)}),h=gh(t.alpha,e.alpha);return{space:r,coords:u,alpha:h}}function gh(t,e){return Ve(t)||Ve(e)?t===e?null:0:t-e}function Sb(t,e){return t=Ne(t),e=Ne(e),t.space===e.space&&t.alpha===e.alpha&&t.coords.every((r,i)=>r===e.coords[i])}var xb=pn({getLuminance:()=>Dn,register:()=>Ab,setLuminance:()=>vh});function Dn(t){return yr(t,[Bt,"y"])}function vh(t,e){vn(t,[Bt,"y"],e)}function Ab(t){Object.defineProperty(t.prototype,"luminance",{get(){return Dn(this)},set(e){vh(this,e)}})}function Mb(t,e){t=Ne(t),e=Ne(e);let r=Math.max(Dn(t),0),i=Math.max(Dn(e),0);return i>r&&([r,i]=[i,r]),(r+.05)/(i+.05)}var Ib=.56,Cb=.57,Ob=.62,Tb=.65,bh=.022,Lb=1.414,Rb=.1,$b=5e-4,Pb=1.14,wh=.027,Db=1.14;function _h(t){return t>=bh?t:t+(bh-t)**Lb}function ji(t){return(t<0?-1:1)*Math.pow(Math.abs(t),2.4)}function Bb(t,e){e=Ne(e),t=Ne(t);let r,i,o,s,l,u;e=Ke(e,"srgb"),[s,l,u]=e.coords.map(k=>Ve(k)?0:k);let h=ji(s)*.2126729+ji(l)*.7151522+ji(u)*.072175;t=Ke(t,"srgb"),[s,l,u]=t.coords.map(k=>Ve(k)?0:k);let f=ji(s)*.2126729+ji(l)*.7151522+ji(u)*.072175,m=_h(h),g=_h(f),b=g>m;return Math.abs(g-m)<$b?i=0:b?(r=g**Ib-m**Cb,i=r*Pb):(r=g**Tb-m**Ob,i=r*Db),Math.abs(i)<Rb?o=0:i>0?o=i-wh:o=i+wh,o*100}function zb(t,e){t=Ne(t),e=Ne(e);let r=Math.max(Dn(t),0),i=Math.max(Dn(e),0);i>r&&([r,i]=[i,r]);let o=r+i;return o===0?0:(r-i)/o}var Nb=5e4;function Hb(t,e){t=Ne(t),e=Ne(e);let r=Math.max(Dn(t),0),i=Math.max(Dn(e),0);return i>r&&([r,i]=[i,r]),i===0?Nb:(r-i)/i}function Fb(t,e){t=Ne(t),e=Ne(e);let r=yr(t,[_r,"l"]),i=yr(e,[_r,"l"]);return Math.abs(r-i)}var Gb=216/24389,yh=24/116,Za=24389/27,cc=tr.D65,dc=new ke({id:"lab-d65",name:"Lab D65",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:cc,base:Bt,fromBase(t){let e=t.map((r,i)=>r/cc[i]).map(r=>r>Gb?Math.cbrt(r):(Za*r+16)/116);return[116*e[1]-16,500*(e[0]-e[1]),200*(e[1]-e[2])]},toBase(t){let e=[];return e[1]=(t[0]+16)/116,e[0]=t[1]/500+e[1],e[2]=e[1]-t[2]/200,[e[0]>yh?Math.pow(e[0],3):(116*e[0]-16)/Za,t[0]>8?Math.pow((t[0]+16)/116,3):t[0]/Za,e[2]>yh?Math.pow(e[2],3):(116*e[2]-16)/Za].map((r,i)=>r*cc[i])},formats:{"lab-d65":{coords:["<number> | <percentage>","<number> | <percentage>","<number> | <percentage>"]}}}),uc=Math.pow(5,.5)*.5+.5;function Wb(t,e){t=Ne(t),e=Ne(e);let r=yr(t,[dc,"l"]),i=yr(e,[dc,"l"]),o=Math.abs(Math.pow(r,uc)-Math.pow(i,uc)),s=Math.pow(o,1/uc)*Math.SQRT2-40;return s<7.5?0:s}var ja=pn({contrastAPCA:()=>Bb,contrastDeltaPhi:()=>Wb,contrastLstar:()=>Fb,contrastMichelson:()=>zb,contrastWCAG21:()=>Mb,contrastWeber:()=>Hb});function Ub(t,e,r){Bi(r)&&(r={algorithm:r});let{algorithm:i,...o}=r||{};if(!i){let s=Object.keys(ja).map(l=>l.replace(/^contrast/,"")).join(", ");throw new TypeError(`contrast() function needs a contrast algorithm. Please specify one of: ${s}`)}t=Ne(t),e=Ne(e);for(let s in ja)if("contrast"+i.toLowerCase()===s.toLowerCase())return ja[s](t,e,o);throw new TypeError(`Unknown contrast algorithm: ${i}`)}var Vb=pn({register:()=>qb,uv:()=>Ka,xy:()=>kh});function Ka(t){let[e,r,i]=Ro(t,Bt),o=e+15*r+3*i;return[4*e/o,9*r/o]}function kh(t){let[e,r,i]=Ro(t,Bt),o=e+r+i;return[e/o,r/o]}function qb(t){Object.defineProperty(t.prototype,"uv",{get(){return Ka(this)}}),Object.defineProperty(t.prototype,"xy",{get(){return kh(this)}})}function No(t,e,r={}){Bi(r)&&(r={method:r});let{method:i=wr.deltaE,...o}=r;for(let s in Wi)if("deltae"+i.toLowerCase()===s.toLowerCase())return Wi[s](t,e,o);throw new TypeError(`Unknown deltaE method: ${i}`)}var Zb=pn({darken:()=>Sh,lighten:()=>Eh});function Eh(t,e=.25){let r=[ke.get("oklch","lch"),"l"];return vn(t,r,i=>i*(1+e))}function Sh(t,e=.25){let r=[ke.get("oklch","lch"),"l"];return vn(t,r,i=>i*(1-e))}Eh.returns="color",Sh.returns="color";var jb=pn({isRange:()=>fc,mix:()=>xh,range:()=>Ho,register:()=>Kb,steps:()=>Ah});function xh(t,e,r,i={}){return[t,e]=[Ne(t),Ne(e)],Rn(r)==="object"&&([r,i]=[.5,r]),Ho(t,e,i)(r??.5)}function Ah(t,e,r={}){let i;fc(t)&&([i,r]=[t,e],[t,e]=i.rangeArgs.colors);let{maxDeltaE:o,deltaEMethod:s,steps:l=2,maxSteps:u=1e3,...h}=r;i||([t,e]=[Ne(t),Ne(e)],i=Ho(t,e,h));let f=No(t,e,s),m=o>0?Math.max(l,Math.ceil(f/o)+1):l,g=[];if(u!==void 0&&(m=Math.min(m,u)),m===1)g=[{p:.5,color:i(.5)}];else{let b=1/(m-1);g=Array.from({length:m},(k,v)=>{let A=v*b;return{p:A,color:i(A)}})}if(o>0){let b=g.reduce((k,v,A)=>{if(A===0)return 0;let S=No(v.color,g[A-1].color,s);return Math.max(k,S)},0);for(;b>o;){b=0;for(let k=1;k<g.length&&g.length<u;k++){let v=g[k-1],A=g[k],S=(A.p+v.p)/2,_=i(S);b=Math.max(b,No(_,v.color,s),No(_,A.color,s)),g.splice(k,0,{p:S,color:i(S)}),k++}}}return g=g.map(b=>b.color),g}function Ho(t,e,r={}){if(fc(t)){let[m,g]=[t,e];return Ho(...m.rangeArgs.colors,{...m.rangeArgs.options,...g})}let{space:i,outputSpace:o,progression:s,premultiplied:l}=r;t=Ne(t),e=Ne(e),t=Hi(t),e=Hi(e);let u={colors:[t,e],options:r};i?i=ke.get(i):i=ke.registry[wr.interpolationSpace]||t.space,o=o?ke.get(o):i,t=Ke(t,i),e=Ke(e,i),t=bn(t),e=bn(e);let h=i.hueId,f=i.hueIndex;if(h){let m=r.hue=r.hue||"shorter",g=[i,h],[b,k]=[yr(t,g),yr(e,g)];Ve(b)&&!Ve(k)?b=k:Ve(k)&&!Ve(b)&&(k=b),[b,k]=a0(m,[b,k]),vn(t,g,b),vn(e,g,k)}return Ve(t.alpha)&&!Ve(e.alpha)?t.alpha=e.alpha:Ve(e.alpha)&&!Ve(t.alpha)&&(e.alpha=t.alpha),l&&(t.coords=hc(t.coords,t.alpha,f),e.coords=hc(e.coords,e.alpha,f)),Object.assign(m=>{m=s?s(m):m;let g=t.coords.map((v,A)=>{let S=e.coords[A];return To(v,S,m)}),b=To(t.alpha,e.alpha,m),k={space:i,coords:g,alpha:b};return l&&(k.coords=hc(k.coords,b,f,!0)),o!==i&&(k=Ke(k,o)),k},{rangeArgs:u})}function hc(t,e,r,i=!1){return Ve(e)||i&&e===0?t:t.map((o,s)=>s===r||Ve(o)?o:i?o/e:o*e)}function fc(t){return Rn(t)==="function"&&!!t.rangeArgs}wr.interpolationSpace="lab";function Kb(t){t.defineFunction("mix",xh,{returns:"color"}),t.defineFunction("range",Ho,{returns:"function<color>"}),t.defineFunction("steps",Ah,{returns:"array<color>"})}var Xr=new ke({id:"hsl",name:"HSL",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:kr,rgbGamut:kr,fromBase:t=>{let e=Math.max(...t),r=Math.min(...t),[i,o,s]=t,[l,u,h]=[null,0,(r+e)/2],f=e-r;if(f!==0){switch(u=h===0||h===1?0:(e-h)/Math.min(h,1-h),e){case i:l=(o-s)/f+(o<s?6:0);break;case o:l=(s-i)/f+2;break;case s:l=(i-o)/f+4}l=l*60}return u<0&&(l+=180,u=Math.abs(u)),l>=360&&(l-=360),[l,u*100,h*100]},toBase:t=>{let[e,r,i]=t;e=e%360,e<0&&(e+=360),r/=100,i/=100;function o(s){let l=(s+e/30)%12,u=r*Math.min(i,1-i);return i-u*Math.max(-1,Math.min(l-3,9-l,1))}return[o(0),o(8),o(4)]},formats:{hsl:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]},hsla:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"],commas:!0,alpha:!0}}}),Yb=new ke({id:"hsl-p3",cssId:"--hsl-p3",name:"HSL P3",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:Zi,rgbGamut:Zi,fromBase:Xr.fromBase,toBase:Xr.toBase}),Xb=new ke({id:"hsl-rec2020",cssId:"--hsl-rec2020",name:"HSL Rec.2020",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:qi,rgbGamut:qi,fromBase:Xr.fromBase,toBase:Xr.toBase}),Mh=new ke({id:"hsv",name:"HSV",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},v:{range:[0,100],name:"Value"}},base:kr,rgbGamut:kr,fromBase(t){let e=Math.max(...t),r=Math.min(...t),[i,o,s]=t,[l,u,h]=[null,0,e],f=e-r;if(f!==0){switch(e){case i:l=(o-s)/f+(o<s?6:0);break;case o:l=(s-i)/f+2;break;case s:l=(i-o)/f+4}l=l*60}return h&&(u=f/h),l>=360&&(l-=360),[l,u*100,h*100]},toBase(t){let[e,r,i]=t;e=e%360,e<0&&(e+=360),r/=100,i/=100;function o(s){let l=(s+e/60)%6;return i-i*r*Math.max(0,Math.min(l,4-l,1))}return[o(5),o(3),o(1)]},formats:{color:{id:"--hsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),Jb=new ke({id:"hwb",name:"HWB",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},w:{range:[0,100],name:"Whiteness"},b:{range:[0,100],name:"Blackness"}},base:Mh,rgbGamut:kr,fromBase(t){let[e,r,i]=t;return[e,i*(100-r)/100,100-i]},toBase(t){let[e,r,i]=t;r/=100,i/=100;let o=r+i;if(o>=1)return[e,0,r/o*100];let s=1-i;return[e,(s===0?0:1-r/s)*100,s*100]},formats:{hwb:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),Qb={toXYZ:[[.5766690429101305,.1855582379065463,.1882286462349947],[.29734497525053605,.6273635662554661,.07529145849399788],[.02703136138641234,.07068885253582723,.9913375368376388]],fromXYZ:[[2.0415879038107465,-.5650069742788596,-.34473135077832956],[-.9692436362808795,1.8759675015077202,.04155505740717557],[.013444280632031142,-.11836239223101838,1.0151749943912054]]},pc=new $t({id:"a98rgb-linear",cssId:"--a98-rgb-linear",name:"Linear Adobe® 98 RGB compatible",white:"D65",M:Qb}),e6=new $t({id:"a98rgb",cssId:"a98-rgb",name:"Adobe® 98 RGB compatible",base:pc,linearGamut:pc,toBase:t=>t.map(e=>Math.pow(Math.abs(e),563/256)*Math.sign(e)),fromBase:t=>t.map(e=>Math.pow(Math.abs(e),256/563)*Math.sign(e))}),t6={toXYZ:[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],fromXYZ:[[1.3457868816471583,-.25557208737979464,-.05110186497554526],[-.5446307051249019,1.5082477428451468,.02052744743642139],[0,0,1.2119675456389452]]},mc=new $t({id:"prophoto-linear",cssId:"--prophoto-rgb-linear",name:"Linear ProPhoto",white:"D50",base:Wl,M:t6}),r6=1/512,n6=.03125,i6=new $t({id:"prophoto",cssId:"prophoto-rgb",name:"ProPhoto",base:mc,linearGamut:mc,toBase(t){return t.map(e=>{let r=e<0?-1:1,i=e*r;return i<n6?e/16:r*i**1.8})},fromBase(t){return t.map(e=>{let r=e<0?-1:1,i=e*r;return i>=r6?r*i**(1/1.8):16*e})}}),gc=1.09929682680944,Ih=.018053968510807,o6=new $t({id:"--rec2020-oetf",name:"REC.2020_Scene_Referred",base:zo,linearGamut:zo,referred:"scene",toBase(t){return t.map(function(e){let r=e<0?-1:1,i=e*r;return i<Ih*4.5?e/4.5:r*Math.pow((i+gc-1)/gc,1/.45)})},fromBase(t){return t.map(function(e){let r=e<0?-1:1,i=e*r;return i>=Ih?r*(gc*Math.pow(i,.45)-.09929682680944008):4.5*e})}}),a6=new Ui({id:"oklch-p3",cssId:"--oklch-p3",name:"OKLCh P3",base:Pn,gamutSpace:Zi}),s6=new Ui({id:"oklch-srgb",cssId:"--oklch-srgb",name:"OKLCh sRGB",base:Pn,gamutSpace:kr}),l6=new Ui({id:"oklch-rec2020",cssId:"--oklch-rec2020",name:"OKLCh Rec.2020",base:Pn,gamutSpace:qi}),c6=new Ui({id:"lch-p3",cssId:"--lch-p3",name:"LCH P3",base:Ht,gamutSpace:Zi}),d6=new Ui({id:"lch-srgb",cssId:"--lch-srgb",name:"LCH sRGB",base:Ht,gamutSpace:kr}),u6=new Ui({id:"lch-rec2020",cssId:"--lch-rec2020",name:"LCH Rec.2020",base:Ht,gamutSpace:qi}),Ki=2*Math.PI,ln={...Dr.M,toLMS:[[.4122214694707629,.5363325372617349,.0514459932675022],[.2119034958178251,.6806995506452344,.1073969535369405],[.0883024591900564,.2817188391361215,.6299787016738222]],toSRGBLinear:[[4.076741636075958,-3.307711539258063,.2309699031821043],[-1.2684379732850315,2.609757349287688,-.341319376002657],[-.0041960761386756,-.7034186179359362,1.7076146940746117]]},Ya=[[[-1.8817031,-.80936501],[1.19086277,1.76576728,.59662641,.75515197,.56771245]],[[1.8144408,-1.19445267],[.73956515,-.45954404,.08285427,.12541073,-.14503204]],[[.13110758,1.81333971],[1.35733652,-.00915799,-1.1513021,-.50559606,.00692167]]],vc=Number.MAX_VALUE,Xa=.206,Ch=.03,Fo=1.206/1.03;function qt(t,e){let r=t.length;if(r!==e.length)throw new Error(`Vectors of size ${r} and ${e.length} are not aligned`);let i=0;return t.forEach((o,s)=>{i+=o*e[s]}),i}function Go(t){return .5*(Fo*t-Xa+Math.sqrt((Fo*t-Xa)*(Fo*t-Xa)+4*Ch*Fo*t))}function Yi(t){return(t**2+Xa*t)/(Fo*(t+Ch))}function bc(t){let[e,r]=t;return[r/e,r/(1-e)]}function h6(t,e){return[.11516993+1/(7.4477897+4.1590124*e+t*(-2.19557347+1.75198401*e+t*(-2.13704948-10.02301043*e+t*(-4.24894561+5.38770819*e+4.69891013*t)))),.11239642+1/(1.6132032-.68124379*e+t*(.40370612+.90148123*e+t*(-.27087943+.6122399*e+t*(.00299215-.45399568*e-.14661872*t))))]}function wc(t,e){let r=tt(t,ln.LabtoLMS);return r[0]=r[0]**3,r[1]=r[1]**3,r[2]=r[2]**3,tt(r,e,r)}function Ja(t,e,r,i){let o=p6(t,e,r,i),s=wc([1,o*t,o*e],r),l=mt(1/Math.max(...s),1/3);return[l,l*o]}function f6(t,e,r,i,o,s,l,u){let h;if(u===void 0&&(u=Ja(t,e,s,l)),(r-o)*u[1]-(u[0]-o)*i<=0)h=u[1]*o/(i*u[0]+u[1]*(o-r));else{h=u[1]*(o-1)/(i*(u[0]-1)+u[1]*(o-r));let f=r-o,m=i,g=qt(ln.LabtoLMS[0].slice(1),[t,e]),b=qt(ln.LabtoLMS[1].slice(1),[t,e]),k=qt(ln.LabtoLMS[2].slice(1),[t,e]),v=f+m*g,A=f+m*b,S=f+m*k,_=o*(1-h)+h*r,E=h*i,I=_+E*g,L=_+E*b,$=_+E*k,B=I**3,J=L**3,q=$**3,le=3*v*I**2,G=3*A*L**2,_e=3*S*$**2,xe=6*v**2*I,P=6*A**2*L,ee=6*S**2*$,x=qt(s[0],[B,J,q])-1,ne=qt(s[0],[le,G,_e]),De=qt(s[0],[xe,P,ee]),de=ne/(ne*ne-.5*x*De),Be=-x*de,ue=qt(s[1],[B,J,q])-1,Me=qt(s[1],[le,G,_e]),j=qt(s[1],[xe,P,ee]),V=Me/(Me*Me-.5*ue*j),we=-ue*V,be=qt(s[2],[B,J,q])-1,ge=qt(s[2],[le,G,_e]),wt=qt(s[2],[xe,P,ee]),gt=ge/(ge*ge-.5*be*wt),qe=-be*gt;Be=de>=0?Be:vc,we=V>=0?we:vc,qe=gt>=0?qe:vc,h+=Math.min(Be,Math.min(we,qe))}return h}function Oh(t,e,r){let[i,o,s]=t,l=Ja(o,s,e,r),u=f6(o,s,i,1,i,e,r,l),h=bc(l),f=u/Math.min(i*h[0],(1-i)*h[1]),m=h6(o,s),g=i*m[0],b=(1-i)*m[1],k=.9*f*Math.sqrt(Math.sqrt(1/(1/g**4+1/b**4)));return g=i*.4,b=(1-i)*.8,[Math.sqrt(1/(1/g**2+1/b**2)),k,u]}function p6(t,e,r,i){let o,s,l,u,h,f,m,g;qt(i[0][0],[t,e])>1?([o,s,l,u,h]=i[0][1],[f,m,g]=r[0]):qt(i[1][0],[t,e])>1?([o,s,l,u,h]=i[1][1],[f,m,g]=r[1]):([o,s,l,u,h]=i[2][1],[f,m,g]=r[2]);let b=o+s*t+l*e+u*t**2+h*t*e,k=qt(ln.LabtoLMS[0].slice(1),[t,e]),v=qt(ln.LabtoLMS[1].slice(1),[t,e]),A=qt(ln.LabtoLMS[2].slice(1),[t,e]),S=1+b*k,_=1+b*v,E=1+b*A,I=S**3,L=_**3,$=E**3,B=3*k*S**2,J=3*v*_**2,q=3*A*E**2,le=6*k**2*S,G=6*v**2*_,_e=6*A**2*E,xe=f*I+m*L+g*$,P=f*B+m*J+g*q,ee=f*le+m*G+g*_e;return b=b-xe*P/(P**2-.5*xe*ee),b}function m6(t,e,r){let[i,o,s]=t,l=Yi(s),u=null,h=null;if(i=Pr(i)/360,l!==0&&l!==1&&o!==0){let f=Math.cos(Ki*i),m=Math.sin(Ki*i),[g,b,k]=Oh([l,f,m],e,r),v=.8,A=1.25,S,_,E,I;o<v?(S=A*o,_=0,E=v*g,I=1-E/b):(S=5*(o-.8),_=b,E=.2*b**2*1.25**2/g,I=1-E/(k-b));let L=_+S*E/(1-I*S);u=L*f,h=L*m}return[l,u,h]}function g6(t,e,r){let i=1e-7,o=1e-4,s=t[0],l=0,u=Go(s),h=Math.sqrt(t[1]**2+t[2]**2),f=.5+Math.atan2(-t[2],-t[1])/Ki;if(u!==0&&u!==1&&h!==0){let[g,b,k]=Oh([s,t[1]/h,t[2]/h],e,r),v=.8,A=1.25,S,_,E,I;h<b?(_=v*g,E=1-_/b,I=h/(_+E*h),l=I*v):(S=b,_=.2*b**2*A**2/g,E=1-_/(k-b),I=(h-S)/(_+E*(h-S)),l=v+.2*I)}const m=Math.abs(l)<o;return m||u===0||Math.abs(1-u)<i?(f=null,m||(l=0)):f=Pr(f*360),[f,l,u]}var Qa=new ke({id:"okhsl",name:"Okhsl",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},l:{range:[0,1],name:"Lightness"}},base:Dr,gamutSpace:"self",M:ln,fromBase(t){return g6(t,ln.toSRGBLinear,Ya)},toBase(t){return m6(t,ln.toSRGBLinear,Ya)},formats:{color:{id:"--okhsl",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});Qa.rgbGamut=new $t({id:"okhsl-prism",cssId:"--okhsl-prism",name:"Okhsl Prism",base:Qa,fromBase(t){return Xr.toBase([t[0],t[1]*100,t[2]*100])},toBase(t){const e=Xr.fromBase(t);return e[1]/=100,e[2]/=100,e}});var Th=new ke({id:"oklrab",name:"Oklrab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:Dr,fromBase(t){return[Go(t[0]),t[1],t[2]]},toBase(t){return[Yi(t[0]),t[1],t[2]]},formats:{color:{coords:["<percentage> | <number>","<number> | <percentage>[-1,1]","<number> | <percentage>[-1,1]"]}}}),v6=new ke({id:"oklrch",name:"Oklrch",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:Th,fromBase:Ht.fromBase,toBase:Ht.toBase,formats:{color:{coords:["<percentage> | <number>","<number> | <percentage>[0,1]","<number> | <angle>"]}}}),_c={toSRGBLinear:Qa.M.toSRGBLinear};function b6(t,e,r){let[i,o,s]=t;i=Pr(i)/360;let l=Yi(s),u=null,h=null;if(l!==0&&o!==0){let f=Math.cos(Ki*i),m=Math.sin(Ki*i),g=Ja(f,m,e,r),[b,k]=bc(g),v=.5,A=1-v/b,S=1-o*v/(v+k-k*A*o),_=o*k*v/(v+k-k*A*o);l=s*S;let E=s*_,I=Yi(S),L=_*I/S,$=Yi(l);E=E*$/l,l=$;let[B,J,q]=wc([I,f*L,m*L],e),le=mt(1/Math.max(Math.max(B,J),Math.max(q,0)),1/3);l=l*le,E=E*le,u=E*f,h=E*m}return[l,u,h]}function w6(t,e,r){let i=1e-4,o=t[0],s=0,l=Go(o),u=Math.sqrt(t[1]**2+t[2]**2),h=.5+Math.atan2(-t[2],-t[1])/Ki;if(o!==0&&o!==1&&u!==0){let f=t[1]/u,m=t[2]/u,g=Ja(f,m,e,r),[b,k]=bc(g),v=.5,A=1-v/b,S=k/(u+o*k),_=S*o,E=S*u,I=Yi(_),L=E*I/_,[$,B,J]=wc([I,f*L,m*L],e),q=mt(1/Math.max(Math.max($,B),Math.max(J,0)),1/3);o=o/q,u=u/q,u=u*Go(o)/o,o=Go(o),l=o/_,s=(v+k)*E/(k*v+k*A*E)}return Math.abs(s)<i||l===0?h=null:h=Pr(h*360),[h,s,l]}var yc=new ke({id:"okhsv",name:"Okhsv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},v:{range:[0,1],name:"Value"}},base:Dr,gamutSpace:"self",M:_c,fromBase(t){return w6(t,_c.toSRGBLinear,Ya)},toBase(t){return b6(t,_c.toSRGBLinear,Ya)},formats:{color:{id:"--okhsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});yc.rgbGamut=new $t({id:"okhsv-prism",cssId:"--okhsv-prism",name:"Okhsv Prism",base:yc,fromBase(t){return Xr.toBase([t[0],t[1]*100,t[2]*100])},toBase(t){const e=Xr.fromBase(t);return e[1]/=100,e[2]/=100,e}});var Lh=tr.D65,_6=216/24389,Rh=24389/27,[$h,Ph]=Ka({space:Bt,coords:Lh}),Dh=new ke({id:"luv",name:"Luv",coords:{l:{refRange:[0,100],name:"Lightness"},u:{refRange:[-215,215]},v:{refRange:[-215,215]}},white:Lh,base:Bt,fromBase(t){let e=[Rt(t[0]),Rt(t[1]),Rt(t[2])],r=e[1],[i,o]=Ka({space:Bt,coords:e});if(!Number.isFinite(i)||!Number.isFinite(o))return[0,0,0];let s=r<=_6?Rh*r:116*Math.cbrt(r)-16;return[s,13*s*(i-$h),13*s*(o-Ph)]},toBase(t){let[e,r,i]=t;if(e===0||Ve(e))return[0,0,0];r=Rt(r),i=Rt(i);let o=r/(13*e)+$h,s=i/(13*e)+Ph,l=e<=8?e/Rh:Math.pow((e+16)/116,3);return[l*(9*o/(4*s)),l,l*((12-3*o-20*s)/(4*s))]},formats:{color:{id:"--luv",coords:["<number> | <percentage>","<number> | <percentage>","<number> | <percentage>"]}}}),kc=new ke({id:"lchuv",name:"LChuv",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,220],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:Dh,fromBase:Ht.fromBase,toBase:Ht.toBase,formats:{color:{id:"--lchuv",coords:["<number> | <percentage>","<number> | <percentage>","<number> | <angle>"]}}}),y6=216/24389,k6=24389/27,wn=sc.fromXYZ,Bh=wn[0][0],zh=wn[0][1],Ec=wn[0][2],Nh=wn[1][0],Hh=wn[1][1],Sc=wn[1][2],Fh=wn[2][0],Gh=wn[2][1],xc=wn[2][2];function Xi(t,e,r){const i=e/(Math.sin(r)-t*Math.cos(r));return i<0?1/0:i}function es(t){const e=Math.pow(t+16,3)/1560896,r=e>y6?e:t/k6,i=r*(284517*Bh-94839*Ec),o=r*(838422*Ec+769860*zh+731718*Bh),s=r*(632260*Ec-126452*zh),l=r*(284517*Nh-94839*Sc),u=r*(838422*Sc+769860*Hh+731718*Nh),h=r*(632260*Sc-126452*Hh),f=r*(284517*Fh-94839*xc),m=r*(838422*xc+769860*Gh+731718*Fh),g=r*(632260*xc-126452*Gh);return{r0s:i/s,r0i:o*t/s,r1s:i/(s+126452),r1i:(o-769860)*t/(s+126452),g0s:l/h,g0i:u*t/h,g1s:l/(h+126452),g1i:(u-769860)*t/(h+126452),b0s:f/g,b0i:m*t/g,b1s:f/(g+126452),b1i:(m-769860)*t/(g+126452)}}function Wh(t,e){const r=e/360*Math.PI*2,i=Xi(t.r0s,t.r0i,r),o=Xi(t.r1s,t.r1i,r),s=Xi(t.g0s,t.g0i,r),l=Xi(t.g1s,t.g1i,r),u=Xi(t.b0s,t.b0i,r),h=Xi(t.b1s,t.b1i,r);return Math.min(i,o,s,l,u,h)}var E6=new ke({id:"hsluv",name:"HSLuv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:kc,gamutSpace:kr,rgbGamut:kr,fromBase(t){let[e,r,i]=[Rt(t[0]),Rt(t[1]),Rt(t[2])],o;return e>99.9999999?(o=0,e=100):e<1e-8?(o=0,e=0):o=r/Wh(es(e),i)*100,[i,o,e]},toBase(t){let[e,r,i]=[Rt(t[0]),Rt(t[1]),Rt(t[2])],o;return i>99.9999999?(i=100,o=0):i<1e-8?(i=0,o=0):o=Wh(es(i),e)/100*r,[i,o,e]},formats:{color:{id:"--hsluv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),_n=sc.fromXYZ;_n[0][0],_n[0][1],_n[0][2],_n[1][0],_n[1][1],_n[1][2],_n[2][0],_n[2][1],_n[2][2];function Ji(t,e){return Math.abs(e)/Math.sqrt(Math.pow(t,2)+1)}function Uh(t){let e=Ji(t.r0s,t.r0i),r=Ji(t.r1s,t.r1i),i=Ji(t.g0s,t.g0i),o=Ji(t.g1s,t.g1i),s=Ji(t.b0s,t.b0i),l=Ji(t.b1s,t.b1i);return Math.min(e,r,i,o,s,l)}var Ac=new ke({id:"hpluv",name:"HPLuv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:kc,gamutSpace:"self",fromBase(t){let[e,r,i]=[Rt(t[0]),Rt(t[1]),Rt(t[2])],o;return e>99.9999999?(o=0,e=100):e<1e-8?(o=0,e=0):o=r/Uh(es(e))*100,[i,o,e]},toBase(t){let[e,r,i]=[Rt(t[0]),Rt(t[1]),Rt(t[2])],o;return i>99.9999999?(i=100,o=0):i<1e-8?(i=0,o=0):o=Uh(es(i))/100*r,[i,o,e]},formats:{color:{id:"--hpluv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});Ac.rgbGamut=new $t({id:"hpluv-prism",cssId:"--hpluv-prism",name:"HPLuv Prism",base:Ac,fromBase(t){return Xr.toBase(t)},toBase(t){return Xr.fromBase(t)}});var ts=.021,rs=Math.sqrt(ts/3),S6=rs*rs*rs,Vh=.978,qh=.058,Zh=264.5*Math.PI/180,Mc=.7,x6=.37,Wo={M1:[[.8154832155941288,.36033406153856506,-.12434135574228214],[.03301008352745078,.9292865057066169,.03612192716575443],[.04818827356456861,.2642841575338424,.6334971784195534]],M1_INV:[[1.2325947975032656,-.5557590239287523,.2736201534771583],[-.040801327874216024,1.112228863738653,-.07142753586443781],[-.07673825928337766,-.42172784577108585,1.5875238558143416]],M2:[[.21193779684470104,.7992121834263127,-.00410075161564345],[2.4672018828033475,-2.9877348024830788,.520532919679731],[-.11390787868068575,1.3932982808117473,-1.279390402131062]],M2_INV:[[.9930001151336143,.32599327253052285,.1294508563171392],[.9930001151336139,-.08708353111074627,-.03861361743004929],[.9930001151336136,-.12386097008215022,-.8351991365871061]]},Bn=[0,.05,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95,1],yn=[0,.009494013522189627,.02564569838030986,.055259661658689105,.10574901531227408,.16055853320726027,.21405964892993756,.26786230508811226,.3220435246104499,.3739052098520243,.43020997780918835,.4835465162128873,.5399824670411353,.5956710081330342,.6542161666450478,.7115380216519989,.7702762412711669,.8293313467712837,.889406386197059,.9462829573474728,1],Ic=Bn.length;function Cc(t){let e=t/(2*S6),r=2*rs*Math.sinh(Math.asinh(e)/3),i=r*r*r+ts*r-t,o=3*r*r+ts,s=6*r,l=2*o*o-i*s;return Math.abs(l)>1e-30&&(r-=2*i*o/l),r}function Oc(t){return t*t*t+ts*t}function jh(t){let e=Math.max(0,Math.min(1,(t-x6)/.63));return Math.sin(Math.PI*e)**2}function A6(t,e,r){let i=Math.sqrt(e*e+r*r);if(i<1e-12)return[e,r];let o=jh(t);if(o<1e-12)return[e,r];let s=Math.atan2(r,e),l=s-Zh;l=l-Math.round(l/(2*Math.PI))*2*Math.PI;let u=Math.exp(-.5*(l/Mc)**2),h=s+qh*o*u;return[i*Math.cos(h),i*Math.sin(h)]}function M6(t,e,r){let i=Math.sqrt(e*e+r*r);if(i<1e-12)return[e,r];let o=jh(t);if(o<1e-12)return[e,r];let s=Math.atan2(r,e),l=Mc*Mc,u=qh*o,h=s;for(let f=0;f<8;f++){let m=h-Zh;m=m-Math.round(m/(2*Math.PI))*2*Math.PI;let g=Math.exp(-.5*m*m/l),b=h+u*g-s,k=1+u*g*(-m/l),v=u*g*(-1/l+m*m/(l*l)),A=2*k*k-b*v;Math.abs(A)>1e-30&&(h-=2*b*k/A)}return[i*Math.cos(h),i*Math.sin(h)]}function I6(t){if(t<=0||t>=1)return t;let e=0,r=Ic-1;for(;r-e>1;){let o=e+r>>1;Bn[o]<=t?e=o:r=o}let i=(t-Bn[e])/(Bn[r]-Bn[e]);return yn[e]+i*(yn[r]-yn[e])}function C6(t){if(t<=yn[0]||t>=yn[Ic-1])return t;let e=0,r=Ic-1;for(;r-e>1;){let o=e+r>>1;yn[o]<=t?e=o:r=o}let i=(t-yn[e])/(yn[r]-yn[e]);return Bn[e]+i*(Bn[r]-Bn[e])}var Kh=new ke({id:"helmgen",name:"HelmGen",cssId:"--helmgen",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.6,.6]},b:{refRange:[-.6,.6]}},white:"D65",base:Bt,M:Wo,fromBase(t){let e=tt(t,Wo.M1),r=Cc(Math.max(e[0],0)),i=Cc(Math.max(e[1],0)),o=Cc(Math.max(e[2],0));{let h=(r+i+o)/3,f=(Math.max(r,i,o)-Math.min(r,i,o))/Math.max(Math.abs(h),1e-30),m=Math.exp(-((f/1e-5)**2));r+=m*(h-r),i+=m*(h-i),o+=m*(h-o)}let[s,l,u]=tt([r,i,o],Wo.M2);{let h=Math.sqrt(l*l+u*u);if(h>1e-12){let f=Math.pow(h,Vh)/h;l*=f,u*=f}}return s=I6(s),[l,u]=A6(s,l,u),[s,l,u]},toBase(t){let[e,r,i]=t;[r,i]=M6(e,r,i),e=C6(e);{let m=Math.sqrt(r*r+i*i);if(m>1e-12){let g=Math.pow(m,1/Vh)/m;r*=g,i*=g}}let[o,s,l]=tt([e,r,i],Wo.M2_INV);{let m=(o+s+l)/3,g=(Math.max(o,s,l)-Math.min(o,s,l))/Math.max(Math.abs(m),1e-30),b=Math.exp(-((g/1e-5)**2));o+=b*(m-o),s+=b*(m-s),l+=b*(m-l)}let u=Oc(o),h=Oc(s),f=Oc(l);return tt([u,h,f],Wo.M1_INV)}}),O6=new ke({id:"helmgenlch",name:"HelmGenLCh",cssId:"--helmgenlch",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.65],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:Kh,fromBase:Ht.fromBase,toBase:Ht.toBase}),Uo=new $t({id:"rec2100-linear",name:"Linear REC.2100",white:"D65",M:hh}),Yh=203,Xh=2610/2**14,T6=2**14/2610,L6=2523/32,Jh=32/2523,Qh=.8359375,e1=2413/128,t1=18.6875,R6=new $t({id:"rec2100pq",cssId:"rec2100-pq",name:"REC.2100-PQ",base:Uo,linearGamut:Uo,toBase(t){return t.map(function(e){return(Math.max(e**Jh-Qh,0)/(e1-t1*e**Jh))**T6*1e4/Yh})},fromBase(t){return t.map(function(e){let r=Math.max(e*Yh/1e4,0);return((Qh+e1*r**Xh)/(1+t1*r**Xh))**L6})}}),r1=.17883277,n1=.28466892,i1=.55991073,Tc=3.7743,$6=new $t({id:"rec2100hlg",cssId:"rec2100-hlg",name:"REC.2100-HLG",referred:"scene",base:Uo,linearGamut:Uo,toBase(t){return t.map(function(e){return e<=.5?e**2/3*Tc:(Math.exp((e-i1)/r1)+n1)/12*Tc})},fromBase(t){return t.map(function(e){return e/=Tc,e<=1/12?mt(3*e,.5):r1*Math.log(12*e-n1)+i1})}}),o1={};$n.add("chromatic-adaptation-start",t=>{t.options.method&&(t.M=a1(t.W1,t.W2,t.options.method))}),$n.add("chromatic-adaptation-end",t=>{t.M||(t.M=a1(t.W1,t.W2,t.options.method))});function ns({id:t,toCone_M:e,fromCone_M:r}){o1[t]=arguments[0]}function a1(t,e,r="Bradford"){let i=o1[r],[o,s,l]=Oo(i.toCone_M,t),[u,h,f]=Oo(i.toCone_M,e),m=[[u/o,0,0],[0,h/s,0],[0,0,f/l]],g=Oo(m,i.toCone_M);return Oo(i.fromCone_M,g)}ns({id:"von Kries",toCone_M:[[.40024,.7076,-.08081],[-.2263,1.16532,.0457],[0,0,.91822]],fromCone_M:[[1.8599363874558397,-1.1293816185800916,.21989740959619328],[.3611914362417676,.6388124632850422,-6370596838649899e-21],[0,0,1.0890636230968613]]}),ns({id:"Bradford",toCone_M:[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],fromCone_M:[[.9869929054667121,-.14705425642099013,.15996265166373122],[.4323052697233945,.5183602715367774,.049291228212855594],[-.00852866457517732,.04004282165408486,.96848669578755]]}),ns({id:"CAT02",toCone_M:[[.7328,.4296,-.1624],[-.7036,1.6975,.0061],[.003,.0136,.9834]],fromCone_M:[[1.0961238208355142,-.27886900021828726,.18274517938277307],[.4543690419753592,.4735331543074117,.07209780371722911],[-.009627608738429355,-.00569803121611342,1.0153256399545427]]}),ns({id:"CAT16",toCone_M:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],fromCone_M:[[1.862067855087233,-1.0112546305316845,.14918677544445172],[.3875265432361372,.6214474419314753,-.008973985167612521],[-.01584149884933386,-.03412293802851557,1.0499644368778496]]}),Object.assign(tr,{A:[1.0985,1,.35585],C:[.98074,1,1.18232],D55:[.95682,1,.92149],D75:[.94972,1,1.22638],E:[1,1,1],F2:[.99186,1,.67393],F7:[.95041,1,1.08747],F11:[1.00962,1,.6435]}),tr.ACES=[.32168/.33767,1,.34065/.33767];var P6={toXYZ:[[.6624541811085053,.13400420645643313,.1561876870049078],[.27222871678091454,.6740817658111484,.05368951740793705],[-.005574649490394108,.004060733528982826,1.0103391003129971]],fromXYZ:[[1.6410233796943257,-.32480329418479,-.23642469523761225],[-.6636628587229829,1.6153315916573379,.016756347685530137],[.011721894328375376,-.008284441996237409,.9883948585390215]]},Lc=new $t({id:"acescg",cssId:"--acescg",name:"ACEScg",coords:{r:{range:[0,65504],name:"Red"},g:{range:[0,65504],name:"Green"},b:{range:[0,65504],name:"Blue"}},referred:"scene",white:tr.ACES,M:P6}),is=2**-16,Rc=-.35828683,os=(Math.log2(65504)+9.72)/17.52,D6=new $t({id:"acescc",cssId:"--acescc",name:"ACEScc",coords:{r:{range:[Rc,os],name:"Red"},g:{range:[Rc,os],name:"Green"},b:{range:[Rc,os],name:"Blue"}},referred:"scene",base:Lc,linearGamut:Lc,toBase(t){const e=-.3013698630136986;return t.map(function(r){return r<=e?(2**(r*17.52-9.72)-is)*2:r<os?2**(r*17.52-9.72):65504})},fromBase(t){return t.map(function(e){return e<=0?(Math.log2(is)+9.72)/17.52:e<is?(Math.log2(is+e*.5)+9.72)/17.52:(Math.log2(e)+9.72)/17.52})}}),s1=pn({A98RGB:()=>e6,A98RGB_Linear:()=>pc,ACEScc:()=>D6,ACEScg:()=>Lc,CAM16_JMh:()=>b3,HCT:()=>Bo,HPLuv:()=>Ac,HSL:()=>Xr,HSL_P3:()=>Yb,HSL_REC2020:()=>Xb,HSLuv:()=>E6,HSV:()=>Mh,HWB:()=>Jb,HelmGen:()=>Kh,HelmGenLCh:()=>O6,Helmlab:()=>oc,ICTCP:()=>Yl,JzCzHz:()=>Kl,Jzazbz:()=>k0,LCH:()=>Ht,LCH_P3:()=>c6,LCH_REC_2020:()=>u6,LCH_sRGB:()=>d6,LCHuv:()=>kc,Lab:()=>_r,Lab_D65:()=>dc,Luv:()=>Dh,OKLCH:()=>Pn,OKLCH_P3:()=>a6,OKLCH_REC_2020:()=>l6,OKLCH_sRGB:()=>s6,OKLab:()=>Dr,OKLrCH:()=>v6,OKLrab:()=>Th,Okhsl:()=>Qa,Okhsv:()=>yc,P3:()=>Zi,P3_Linear:()=>ac,ProPhoto:()=>i6,ProPhoto_Linear:()=>mc,REC_2020:()=>qi,REC_2020_Linear:()=>zo,REC_2020_Scene_Referred:()=>o6,REC_2100_HLG:()=>$6,REC_2100_Linear:()=>Uo,REC_2100_PQ:()=>R6,XYZ_ABS_D65:()=>Zl,XYZ_D50:()=>Wl,XYZ_D65:()=>Bt,sRGB:()=>kr,sRGB_Linear:()=>lc}),Er=class mr{constructor(...e){let r;if(e.length===1){let l={};typeof e[0]=="object"&&Object.getPrototypeOf(e[0]).constructor===Object&&(e[0]={...e[0]}),r=Ne(e[0],{parseMeta:l}),l.format&&(this.parseMeta=l)}let i,o,s;r?(i=r.space||r.spaceId,o=r.coords,s=r.alpha):[i,o,s]=e,Object.defineProperty(this,"space",{value:ke.get(i),writable:!1,enumerable:!0,configurable:!0}),this.coords=o?o.slice():[0,0,0],this.alpha=Ve(s)?s:s===void 0?1:Yr(0,s,1);for(let l in this.space.coords)Object.defineProperty(this,l,{get:()=>this.get(l),set:u=>this.set(l,u)})}get spaceId(){return this.space.id}clone(){return new mr(this.space,this.coords,this.alpha)}toJSON(){return{spaceId:this.spaceId,coords:this.coords,alpha:this.alpha}}display(...e){let r=kb(this,...e);return r.color=new mr(r.color),r}static get(e,...r){return hi(e,this)?e:new mr(e,...r)}static try(e,r){if(hi(e,this))return e;let i=uh(e,r);return i?new mr(i):null}static defineFunction(e,r,i=r){let{instance:o=!0,returns:s}=i,l=function(...u){let h=r(...u);if(s==="color")h=mr.get(h);else if(s==="function<color>"){let f=h;h=function(...m){let g=f(...m);return mr.get(g)},Object.assign(h,f)}else s==="array<color>"&&(h=h.map(f=>mr.get(f)));return h};e in mr||(mr[e]=l),o&&(mr.prototype[e]=function(...u){return l(this,...u)})}static defineFunctions(e){for(let r in e)mr.defineFunction(r,e[r],e[r])}static extend(e){if(e.register)e.register(mr);else for(let r in e)mr.defineFunction(r,e[r])}};Er.defineFunctions({get:yr,getAll:Ro,set:vn,setAll:ql,to:Ke,equals:Sb,inGamut:Ni,toGamut:bn,distance:u0,deltas:Eb,toString:Vi}),Object.assign(Er,{util:F4,hooks:$n,WHITES:tr,Space:ke,spaces:ke.registry,parse:n0,defaults:wr});for(let t of Object.keys(s1))ke.register(s1[t]);for(let t in ke.registry)$c(t,ke.registry[t]);$n.add("colorspace-init-end",t=>{$c(t.id,t),t.aliases?.forEach(e=>{$c(e,t)})});function $c(t,e){let r=t.replace(/-/g,"_");Object.defineProperty(Er.prototype,r,{get(){let i=this.getAll(t);if(typeof Proxy>"u")return i;let o=new Proxy(i,{has:(s,l)=>{try{return ke.resolveCoord([e,l]),!0}catch{}return Reflect.has(s,l)},get:(s,l,u)=>{if(l&&typeof l!="symbol"&&!(l in s)&&l in o){let{index:h}=ke.resolveCoord([e,l]);if(h>=0)return s[h]}return Reflect.get(s,l,u)},set:(s,l,u,h)=>{if(l&&typeof l!="symbol"&&!(l in s)||Number(l)>=0){let{index:f}=ke.resolveCoord([e,l]);if(f>=0)return s[f]=u,this.setAll(t,s),!0}return Reflect.set(s,l,u,h)}});return o},set(i){this.setAll(t,i)},configurable:!0,enumerable:!0})}Er.extend(Wi),Er.extend({deltaE:No}),Object.assign(Er,{deltaEMethods:Wi}),Er.extend(Zb),Er.extend({contrast:Ub}),Er.extend(Vb),Er.extend(xb),Er.extend(jb),Er.extend(ja);var Br=Er,Pc={navy:"#001f3f",darkblue:"#1e4f7a",blue:"#1A2F4B",darkgreen:"#062925",green:"#1A3636",grass:"#1B3C53",teal:"#044A42",darkpurple:"#1B0044",purple:"#363062",grape:"#31326F",maroon:"#44000D"},Pt={dark:{50:"#C1C2C5",100:"#A6A7AB",200:"#909296",300:"#5c5f66",400:"#373A40",500:"#2C2E33",600:"#25262b",700:"#1A1B1E",800:"#141517",900:"#101113",950:"#000000"},slate:{50:"oklch(98.4% 0.003 247.858)",100:"oklch(96.8% 0.007 247.896)",200:"oklch(92.9% 0.013 255.508)",300:"oklch(86.9% 0.022 252.894)",400:"oklch(70.4% 0.04 256.788)",500:"oklch(55.4% 0.046 257.417)",600:"oklch(44.6% 0.043 257.281)",700:"oklch(37.2% 0.044 257.287)",800:"oklch(27.9% 0.041 260.031)",900:"oklch(20.8% 0.042 265.755)",950:"oklch(12.9% 0.042 264.695)"},gray:{50:"oklch(98.5% 0.002 247.839)",100:"oklch(96.7% 0.003 264.542)",200:"oklch(92.8% 0.006 264.531)",300:"oklch(87.2% 0.01 258.338)",400:"oklch(70.7% 0.022 261.325)",500:"oklch(55.1% 0.027 264.364)",600:"oklch(44.6% 0.03 256.802)",700:"oklch(37.3% 0.034 259.733)",800:"oklch(27.8% 0.033 256.848)",900:"oklch(21% 0.034 264.665)",950:"oklch(13% 0.028 261.692)"},zinc:{50:"oklch(98.5% 0 0)",100:"oklch(96.7% 0.001 286.375)",200:"oklch(92% 0.004 286.32)",300:"oklch(87.1% 0.006 286.286)",400:"oklch(70.5% 0.015 286.067)",500:"oklch(55.2% 0.016 285.938)",600:"oklch(44.2% 0.017 285.786)",700:"oklch(37% 0.013 285.805)",800:"oklch(27.4% 0.006 286.033)",900:"oklch(21% 0.006 285.885)",950:"oklch(14.1% 0.005 285.823)"},neutral:{50:"oklch(98.5% 0 0)",100:"oklch(97% 0 0)",200:"oklch(92.2% 0 0)",300:"oklch(87% 0 0)",400:"oklch(70.8% 0 0)",500:"oklch(55.6% 0 0)",600:"oklch(43.9% 0 0)",700:"oklch(37.1% 0 0)",800:"oklch(26.9% 0 0)",900:"oklch(20.5% 0 0)",950:"oklch(14.5% 0 0)"},stone:{50:"oklch(98.5% 0.001 106.423)",100:"oklch(97% 0.001 106.424)",200:"oklch(92.3% 0.003 48.717)",300:"oklch(86.9% 0.005 56.366)",400:"oklch(70.9% 0.01 56.259)",500:"oklch(55.3% 0.013 58.071)",600:"oklch(44.4% 0.011 73.639)",700:"oklch(37.4% 0.01 67.558)",800:"oklch(26.8% 0.007 34.298)",900:"oklch(21.6% 0.006 56.043)",950:"oklch(14.7% 0.004 49.25)"},red:{50:"oklch(97.1% 0.013 17.38)",100:"oklch(93.6% 0.032 17.717)",200:"oklch(88.5% 0.062 18.334)",300:"oklch(80.8% 0.114 19.571)",400:"oklch(70.4% 0.191 22.216)",500:"oklch(63.7% 0.237 25.331)",600:"oklch(57.7% 0.245 27.325)",700:"oklch(50.5% 0.213 27.518)",800:"oklch(44.4% 0.177 26.899)",900:"oklch(39.6% 0.141 25.723)",950:"oklch(25.8% 0.092 26.042)"},orange:{50:"oklch(98% 0.016 73.684)",100:"oklch(95.4% 0.038 75.164)",200:"oklch(90.1% 0.076 70.697)",300:"oklch(83.7% 0.128 66.29)",400:"oklch(75% 0.183 55.934)",500:"oklch(70.5% 0.213 47.604)",600:"oklch(64.6% 0.222 41.116)",700:"oklch(55.3% 0.195 38.402)",800:"oklch(47% 0.157 37.304)",900:"oklch(40.8% 0.123 38.172)",950:"oklch(26.6% 0.079 36.259)"},amber:{50:"oklch(98.7% 0.022 95.277)",100:"oklch(96.2% 0.059 95.617)",200:"oklch(92.4% 0.12 95.746)",300:"oklch(87.9% 0.169 91.605)",400:"oklch(82.8% 0.189 84.429)",500:"oklch(76.9% 0.188 70.08)",600:"oklch(66.6% 0.179 58.318)",700:"oklch(55.5% 0.163 48.998)",800:"oklch(47.3% 0.137 46.201)",900:"oklch(41.4% 0.112 45.904)",950:"oklch(27.9% 0.077 45.635)"},yellow:{50:"oklch(98.7% 0.026 102.212)",100:"oklch(97.3% 0.071 103.193)",200:"oklch(94.5% 0.129 101.54)",300:"oklch(90.5% 0.182 98.111)",400:"oklch(85.2% 0.199 91.936)",500:"oklch(79.5% 0.184 86.047)",600:"oklch(68.1% 0.162 75.834)",700:"oklch(55.4% 0.135 66.442)",800:"oklch(47.6% 0.114 61.907)",900:"oklch(42.1% 0.095 57.708)",950:"oklch(28.6% 0.066 53.813)"},lime:{50:"oklch(98.6% 0.031 120.757)",100:"oklch(96.7% 0.067 122.328)",200:"oklch(93.8% 0.127 124.321)",300:"oklch(89.7% 0.196 126.665)",400:"oklch(84.1% 0.238 128.85)",500:"oklch(76.8% 0.233 130.85)",600:"oklch(64.8% 0.2 131.684)",700:"oklch(53.2% 0.157 131.589)",800:"oklch(45.3% 0.124 130.933)",900:"oklch(40.5% 0.101 131.063)",950:"oklch(27.4% 0.072 132.109)"},green:{50:"oklch(98.2% 0.018 155.826)",100:"oklch(96.2% 0.044 156.743)",200:"oklch(92.5% 0.084 155.995)",300:"oklch(87.1% 0.15 154.449)",400:"oklch(79.2% 0.209 151.711)",500:"oklch(72.3% 0.219 149.579)",600:"oklch(62.7% 0.194 149.214)",700:"oklch(52.7% 0.154 150.069)",800:"oklch(44.8% 0.119 151.328)",900:"oklch(39.3% 0.095 152.535)",950:"oklch(26.6% 0.065 152.934)"},emerald:{50:"oklch(97.9% 0.021 166.113)",100:"oklch(95% 0.052 163.051)",200:"oklch(90.5% 0.093 164.15)",300:"oklch(84.5% 0.143 164.978)",400:"oklch(76.5% 0.177 163.223)",500:"oklch(69.6% 0.17 162.48)",600:"oklch(59.6% 0.145 163.225)",700:"oklch(50.8% 0.118 165.612)",800:"oklch(43.2% 0.095 166.913)",900:"oklch(37.8% 0.077 168.94)",950:"oklch(26.2% 0.051 172.552)"},teal:{50:"oklch(98.4% 0.014 180.72)",100:"oklch(95.3% 0.051 180.801)",200:"oklch(91% 0.096 180.426)",300:"oklch(85.5% 0.138 181.071)",400:"oklch(77.7% 0.152 181.912)",500:"oklch(70.4% 0.14 182.503)",600:"oklch(60% 0.118 184.704)",700:"oklch(51.1% 0.096 186.391)",800:"oklch(43.7% 0.078 188.216)",900:"oklch(38.6% 0.063 188.416)",950:"oklch(27.7% 0.046 192.524)"},cyan:{50:"oklch(98.4% 0.019 200.873)",100:"oklch(95.6% 0.045 203.388)",200:"oklch(91.7% 0.08 205.041)",300:"oklch(86.5% 0.127 207.078)",400:"oklch(78.9% 0.154 211.53)",500:"oklch(71.5% 0.143 215.221)",600:"oklch(60.9% 0.126 221.723)",700:"oklch(52% 0.105 223.128)",800:"oklch(45% 0.085 224.283)",900:"oklch(39.8% 0.07 227.392)",950:"oklch(30.2% 0.056 229.695)"},sky:{50:"oklch(97.7% 0.013 236.62)",100:"oklch(95.1% 0.026 236.824)",200:"oklch(90.1% 0.058 230.902)",300:"oklch(82.8% 0.111 230.318)",400:"oklch(74.6% 0.16 232.661)",500:"oklch(68.5% 0.169 237.323)",600:"oklch(58.8% 0.158 241.966)",700:"oklch(50% 0.134 242.749)",800:"oklch(44.3% 0.11 240.79)",900:"oklch(39.1% 0.09 240.876)",950:"oklch(29.3% 0.066 243.157)"},blue:{50:"oklch(97% 0.014 254.604)",100:"oklch(93.2% 0.032 255.585)",200:"oklch(88.2% 0.059 254.128)",300:"oklch(80.9% 0.105 251.813)",400:"oklch(70.7% 0.165 254.624)",500:"oklch(62.3% 0.214 259.815)",600:"oklch(54.6% 0.245 262.881)",700:"oklch(48.8% 0.243 264.376)",800:"oklch(42.4% 0.199 265.638)",900:"oklch(37.9% 0.146 265.522)",950:"oklch(28.2% 0.091 267.935)"},indigo:{50:"oklch(96.2% 0.018 272.314)",100:"oklch(93% 0.034 272.788)",200:"oklch(87% 0.065 274.039)",300:"oklch(78.5% 0.115 274.713)",400:"oklch(67.3% 0.182 276.935)",500:"oklch(58.5% 0.233 277.117)",600:"oklch(51.1% 0.262 276.966)",700:"oklch(45.7% 0.24 277.023)",800:"oklch(39.8% 0.195 277.366)",900:"oklch(35.9% 0.144 278.697)",950:"oklch(25.7% 0.09 281.288)"},violet:{50:"oklch(96.9% 0.016 293.756)",100:"oklch(94.3% 0.029 294.588)",200:"oklch(89.4% 0.057 293.283)",300:"oklch(81.1% 0.111 293.571)",400:"oklch(70.2% 0.183 293.541)",500:"oklch(60.6% 0.25 292.717)",600:"oklch(54.1% 0.281 293.009)",700:"oklch(49.1% 0.27 292.581)",800:"oklch(43.2% 0.232 292.759)",900:"oklch(38% 0.189 293.745)",950:"oklch(28.3% 0.141 291.089)"},purple:{50:"oklch(97.7% 0.014 308.299)",100:"oklch(94.6% 0.033 307.174)",200:"oklch(90.2% 0.063 306.703)",300:"oklch(82.7% 0.119 306.383)",400:"oklch(71.4% 0.203 305.504)",500:"oklch(62.7% 0.265 303.9)",600:"oklch(55.8% 0.288 302.321)",700:"oklch(49.6% 0.265 301.924)",800:"oklch(43.8% 0.218 303.724)",900:"oklch(38.1% 0.176 304.987)",950:"oklch(29.1% 0.149 302.717)"},fuchsia:{50:"oklch(97.7% 0.017 320.058)",100:"oklch(95.2% 0.037 318.852)",200:"oklch(90.3% 0.076 319.62)",300:"oklch(83.3% 0.145 321.434)",400:"oklch(74% 0.238 322.16)",500:"oklch(66.7% 0.295 322.15)",600:"oklch(59.1% 0.293 322.896)",700:"oklch(51.8% 0.253 323.949)",800:"oklch(45.2% 0.211 324.591)",900:"oklch(40.1% 0.17 325.612)",950:"oklch(29.3% 0.136 325.661)"},pink:{50:"oklch(97.1% 0.014 343.198)",100:"oklch(94.8% 0.028 342.258)",200:"oklch(89.9% 0.061 343.231)",300:"oklch(82.3% 0.12 346.018)",400:"oklch(71.8% 0.202 349.761)",500:"oklch(65.6% 0.241 354.308)",600:"oklch(59.2% 0.249 0.584)",700:"oklch(52.5% 0.223 3.958)",800:"oklch(45.9% 0.187 3.815)",900:"oklch(40.8% 0.153 2.432)",950:"oklch(28.4% 0.109 3.907)"},rose:{50:"oklch(96.9% 0.015 12.422)",100:"oklch(94.1% 0.03 12.58)",200:"oklch(89.2% 0.058 10.001)",300:"oklch(81% 0.117 11.638)",400:"oklch(71.2% 0.194 13.428)",500:"oklch(64.5% 0.246 16.439)",600:"oklch(58.6% 0.253 17.585)",700:"oklch(51.4% 0.222 16.935)",800:"oklch(45.5% 0.188 13.697)",900:"oklch(41% 0.159 10.272)",950:"oklch(27.1% 0.105 12.094)"}};function B6(t){try{Br.get(t)}catch{return!0}return Br.contrast(t,"white","Lstar")>Br.contrast(t,"black","Lstar")}function Qi(t){return B6(t)?"#FFFFFF":"#000000"}var z6=Ce.default.fromPairs(Ce.default.entries(Cl).map(([t,e])=>[t,qu(e)])),{IconAdjustmentsHorizontal:GM,IconApiBook:WM,IconArrowsHorizontal:UM,IconArrowsLeftRight:VM,IconArrowAutofitDown:qM,IconArrowAutofitHeight:N6,IconArrowAutofitLeft:ZM,IconArrowAutofitRight:jM,IconArrowAutofitWidth:H6,IconArrowBigLeft:KM,IconArrowBigRight:YM,IconArrowsMove:XM,IconArrowsMoveVertical:JM,IconArrowsVertical:QM,IconBook:eI,IconBookOff:tI,IconBookArrowLeft:rI,IconBookArrowRight:nI,IconBooksReturn:iI,IconBookUpload:oI,IconBookmark:F6,IconBookmarkOff:G6,IconBookmarks:aI,IconBoxAlignTop:sI,IconCategory:W6,IconCheck:as,IconChevronLeft:lI,IconChevronRight:cI,IconAlertCircle:dI,IconCircleCheck:uI,IconCircleX:hI,IconHelp:fI,IconInfoCircle:pI,IconComic1:mI,IconComic1Flat:gI,IconComic2:vI,IconComic2Flat:bI,IconComic3:wI,IconComic3Flat:_I,IconDeviceDesktop:yI,IconDeviceFloppy:kI,IconDeviceMobile:EI,IconDeviceTablet:SI,IconDotsVertical:xI,IconEReader1:AI,IconEReader1Flat:MI,IconEReader2:II,IconEReader2Flat:CI,IconExternalLink:OI,IconEye:U6,IconEyeOff:V6,IconFileDownload:TI,IconFilePercent:LI,IconFolderOpen:RI,IconHandClick:$I,IconKeyboard:PI,IconLayoutDashboard:DI,IconLayoutBottombar:BI,IconLayoutBottombarInactive:zI,IconLayoutSidebar:NI,IconLayoutSidebarInactive:HI,IconLayoutSidebarRight:FI,IconLayoutSidebarRightInactive:GI,IconListNumbers:WI,IconLoader2:UI,IconLocationCog:VI,IconMenu2:qI,IconMenuDeep:ZI,IconMessage:jI,IconMoon:KI,IconPage:YI,IconPageFlat:XI,IconPalette:JI,IconPencil:QI,IconPencilCog:eC,IconPhoto:tC,IconPhotoOff:rC,IconPin:nC,IconPlayerPause:iC,IconPlayerPlay:oC,IconRefresh:q6,IconSettings:aC,IconSettingsOff:sC,IconSpacingHorizontal:Z6,IconSpacingVertical:lC,IconSun:cC,IconTrash:dC,IconWorldCog:uC,IconX:Dc,IconZoom:hC,IconZoomCancel:j6,IconZoomIn:K6,IconZoomInArea:fC,IconZoomOut:Y6,IconZoomOutArea:pC,IconZoomPan:mC}=z6,zn=class extends lt{constructor(...e){super(...e),this.color="#000000",this.size=26,this.radius="50%",this.contrastColor="#FFFFFF",this.checked=!1}static{this.styles=It`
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
  `}willUpdate(e){e.has("color")&&(this.contrastColor=Qi(this.color)),e.has("selected")&&(this.checked=this.color.toLowerCase()===this.selected?.toLowerCase())}handleClick(){this.dispatchEvent(new CustomEvent("input",{detail:{value:this.color},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.color},bubbles:!0,composed:!0}))}render(){const e={width:`${this.size}px`,height:`${this.size}px`},r={"--radius":typeof this.radius=="number"?`${this.radius}px`:this.radius,"--color":this.color,"--contrast-color":this.contrastColor};return oe`
      <div style=${sn(e)}>
        <div
          class="swatch"
          style=${sn(r)}
          @click=${this.handleClick}
        >
          <slot></slot>
          <span class="check-icon"> ${as} </span>
        </div>
      </div>
    `}};z([X({type:String})],zn.prototype,"color",void 0),z([X({type:String})],zn.prototype,"selected",void 0),z([X({type:Number})],zn.prototype,"size",void 0),z([X({type:String})],zn.prototype,"radius",void 0),z([X({state:!0})],zn.prototype,"contrastColor",void 0),z([X({type:Boolean,reflect:!0})],zn.prototype,"checked",void 0),zn=z([pt("color-swatch")],zn);function X6(t){const[e,r,i]=t.to("oklch").coords.map(h=>h??0),o=[.95,.9,.8,.7,.6,.5,.4,.3,.2,.1,.05],s=o.map(h=>new Br("oklch",[h,r,i]).toString({format:"hex"}));let l=-1,u=1/0;for(let h=0;h<o.length;h++){const f=Math.abs(o[h]-e);f<u&&(u=f,l=h)}return l!==-1&&(s[l]=t.toString({format:"hex"})),s.map(h=>h.toUpperCase())}function J6(t){const e=t.to("hsl"),r=[.97,.9,.8,.7,.6,.5,.4,.3,.2,.1,.05],i=[];for(const o of r){const s=e.clone();s.coords[2]=o*100;const l=s.coords[1]??0;o>.8?s.coords[1]=l*.4:o>.6?s.coords[1]=l*.8:o<.3&&(s.coords[1]=Math.min(100,l*1.1)),i.push(s.toString({format:"hex"}).toUpperCase())}return i}function Q6(t){const e=[],r=[95,90,80,70,60,50,40,30,20,10,5],i=t.to("hsl");for(const o of r){const s=i.clone();s.coords[2]=o,e.push(s.toString({format:"hex"}).toUpperCase())}return e}function e9(t){const e=new Array(11).fill(""),r=t.to("hsl"),i={lightest:{lightness:95,rotate:-10,saturate:-30},darkest:{lightness:10,rotate:10,saturate:10}},o=5,s=5,l=(i.lightest.lightness-50)/o,u=(50-i.darkest.lightness)/s,h=i.lightest.rotate/o,f=i.darkest.rotate/s,m=i.lightest.saturate/o,g=i.darkest.saturate/s;for(let b=1;b<=o;b++){const k=o-b,v=r.clone();v.coords[2]=(v.coords[2]??0)+l*(b-.5),v.coords[0]=(v.coords[0]??0)+h*b,v.coords[1]=(v.coords[1]??0)+m*b,e[k]=v.toString({format:"hex"})}e[5]=r.clone().toString({format:"hex"});for(let b=1;b<=s;b++){const k=o+b,v=r.clone();v.coords[2]=(v.coords[2]??0)-u*(b-.5),v.coords[0]=(v.coords[0]??0)+f*b,v.coords[1]=(v.coords[1]??0)+g*b,e[k]=v.toString({format:"hex"})}return e}function t9(t){const[e,r,i]=t.to("hsl").coords.map(s=>s??0),o=new Array(11);o[5]=t.toString({format:"hex"});for(let s=0;s<5;s++){const l=(5-s)/6,u=i+(100-i)*l,h=r-r*l;o[s]=new Br("hsl",[e,h,u]).toString({format:"hex"})}for(let s=0;s<5;s++){const l=(s+1)/6,u=i-i*l,h=r+(100-r)*l;o[s+6]=new Br("hsl",[e,h,u]).toString({format:"hex"})}return o}function l1(t,e="steps"){let r;try{r=Br.get(t)}catch{r=Br.get(Pc.navy)}switch(e){case"saturation":return J6(r);case"lightness":return Q6(r);case"mantine":return t9(r);case"chakra":return e9(r);default:return X6(r)}}var Nn=class extends lt{constructor(...e){super(...e),this.baseColor="#228be6",this.mode="steps",this.orientation="horizontal",this.value="",this.gradient=[]}static{this.styles=It`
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
  `}willUpdate(e){(e.has("baseColor")||e.has("mode"))&&(this.gradient=l1(this.baseColor,this.mode)??[])}handleSwatchClick(e){this.value=e,this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){return oe`
      ${this.gradient.map(e=>{const r=this.selected&&e.toLowerCase()===this.selected.toLowerCase(),i=Qi(e);return oe`
          <div
            class="swatch"
            ?checked=${r}
            title=${e}
            @click=${()=>this.handleSwatchClick(e)}
          >
            <div
              class="swatch-inner"
              style="--color: ${e}; --text-color: ${i}"
            >
              <span class="checkmark">${as}</span>
            </div>
          </div>
        `})}
    `}};z([X({type:String})],Nn.prototype,"baseColor",void 0),z([X({type:String})],Nn.prototype,"mode",void 0),z([X({type:String,reflect:!0})],Nn.prototype,"orientation",void 0),z([X({type:String})],Nn.prototype,"selected",void 0),z([X({type:String,reflect:!0})],Nn.prototype,"value",void 0),z([Vt()],Nn.prototype,"gradient",void 0),Nn=z([pt("color-palette")],Nn);var ss=class extends lt{constructor(...e){super(...e),this.value=""}static{this.styles=It`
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
  `}handleColorClick(e){this.value=e.currentTarget.title,this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){const e=Ce.default.keys(Pt).filter(i=>!["dark","gray","zinc","neutral","stone"].includes(i)),r=[200,300,400,500,600,700,800,900,950];return e.map(i=>{const o=r.map(s=>{const l=Pt[i][s],u=Qi(l),h=this.selected?.toLowerCase()===l.toLowerCase();return oe`
          <span
            title="${l}"
            class="${Ct({ThemeRadio:!0,selected:h})}"
            style="background-color: ${l}; color: ${u}"
            @click=${this.handleColorClick}
          >
            ${as}
          </span>
        `});return oe` <div class="SwatchGroup">
        <span class="ColorName">${i}</span>
        <div class="Swatches">${o}</div>
      </div>`})}};z([X({type:String,reflect:!0})],ss.prototype,"value",void 0),z([X({type:String})],ss.prototype,"selected",void 0),ss=z([pt("color-panel")],ss);var Zt=class extends lt{constructor(...e){super(...e),this.value="#228be6",this.defaultValue="#228be6",this.label="",this.hint="",this.name="",this.disabled=!1,this.size="medium",this.swatches=null,this.mode="popup",this.opened=!1,this.popupDirection="left",this.sourceSpace="srgb",this.hsv={h:0,s:0,v:0},this.saturationThumbPosition={x:0,y:0},this.hueThumbPosition=0,this.isDraggingSaturation=!1,this.isDraggingHue=!1}static{this.styles=It`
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
  `}connectedCallback(){super.connectedCallback(),this.updateStateFromValue(this.value),window.addEventListener("mousemove",this.handleDrag.bind(this)),window.addEventListener("mouseup",this.handleDragEnd.bind(this)),window.addEventListener("touchmove",this.handleDrag.bind(this),{passive:!1}),window.addEventListener("touchend",this.handleDragEnd.bind(this))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("mousemove",this.handleDrag.bind(this)),window.removeEventListener("mouseup",this.handleDragEnd.bind(this)),window.removeEventListener("touchmove",this.handleDrag.bind(this)),window.removeEventListener("touchend",this.handleDragEnd.bind(this)),window.removeEventListener("click",this.handleClickOutside.bind(this))}updated(e){e.has("mode")&&(this.mode==="popup"?window.addEventListener("click",this.handleClickOutside.bind(this)):window.removeEventListener("click",this.handleClickOutside.bind(this)))}willUpdate(e){e.has("value")&&this.updateStateFromValue(this.value),e.has("mode")&&this.mode==="inline"&&(this.opened=!1)}handleClickOutside(e){this.opened&&!e.composedPath().includes(this)&&this.hide()}show(){this.disabled||this.opened||(this.opened=!0,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150))}hide(){this.opened&&(this.opened=!1,this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},150))}togglePopup(){if(this.mode==="popup")if(this.opened)this.hide();else{const e=this.getBoundingClientRect(),r=250;let i;const o=this.closest("mov-drawer");if(o?.shadowRoot){const s=o.shadowRoot.querySelector("dialog");s?i=s.getBoundingClientRect():i={left:0,right:window.innerWidth}}else i={left:0,right:window.innerWidth};e.left+r>i.right?e.right-r>i.left?this.popupDirection="right":this.popupDirection="left":this.popupDirection="left",this.show()}}isSameColor(e,r){return!e||!r?!1:Br.deltaE(e,r,{method:"2000"})<1}renderCheckIcon(e){return oe`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        style=${sn({stroke:Qi(e)})}
      >
        <path d="M5 12l5 5l10 -10" />
      </svg>
    `}renderPickerBody(){const e={backgroundColor:`hsl(${this.hsv.h}, 100%, 50%)`},r={h:this.hsv.h,s:this.hsv.s*100,v:this.hsv.v*100},i={top:`${this.saturationThumbPosition.y}%`,left:`${this.saturationThumbPosition.x}%`,backgroundColor:new Br("hsv",[r.h,r.s,r.v]).toString({format:"hex"})},o={left:`${this.hueThumbPosition}%`};return oe`
      <div
        class="saturation-panel"
        style=${sn(e)}
        @mousedown=${this.handleSaturationDragStart.bind(this)}
        @touchstart=${this.handleSaturationDragStart.bind(this)}
      >
        <div class="saturation-overlay-1"></div>
        <div class="saturation-overlay-2"></div>
        <div
          class="saturation-thumb"
          style=${sn(i)}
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
            style=${sn(o)}
          ></div>
        </div>
      </div>

      <div class="swatches">
        ${(this.swatches||Ce.default.entries(Pt).filter(([s])=>!["dark","gray","zinc","neutral","stone"].includes(s)).map(([,s])=>s[600])).map(s=>oe`
            <button
              class="swatch"
              title=${s}
              style=${sn({backgroundColor:s})}
              @click=${()=>this.selectSwatch(s)}
            >
              ${this.isSameColor(this.value,s)?this.renderCheckIcon(s):""}
            </button>
          `)}
      </div>
    `}render(){const e={"picker-container":!0,popup:this.mode==="popup",right:this.popupDirection==="right"},r=this.renderPickerBody();return this.mode==="popup"?oe`
        <div
          class="popup-trigger"
          @click=${this.togglePopup}
        >
          <div
            class="preview"
            style=${sn({backgroundColor:this.value})}
          ></div>
        </div>
        ${this.opened?oe`<div class=${Ct(e)}>${r}</div>`:""}
      `:oe`<div class=${Ct(e)}>${r}</div>`}parseColor(e){try{return Br.get(e)}catch(r){return console.error(`[mov-color-picker] Invalid color value: "${e}"`,r),null}}colorToHsv(e){let[r,i,o]=e.to("srgb").to("hsv").coords.map(s=>s??0);return Number.isNaN(r)&&(r=this.hsv.h||0,i=0),i=Math.max(0,Math.min(100,i))/100,o=Math.max(0,Math.min(100,o))/100,{h:r,s:i,v:o}}updateStateFromValue(e){const r=this.parseColor(e);if(!r)return;this.sourceSpace=r.space.id;const i=this.colorToHsv(r);(i.h!==this.hsv.h||i.s!==this.hsv.s||i.v!==this.hsv.v)&&(this.hsv=i,this.updateThumbPositions())}dispatchInput(){this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0}))}dispatchChange(){this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}updateValueFromHsv(){const e={h:this.hsv.h,s:this.hsv.s*100,v:this.hsv.v*100},r=new Br("hsv",[e.h,e.s,e.v]);let i;try{!this.sourceSpace||["srgb","hsl","hsv"].includes(this.sourceSpace)?i=r.to("srgb").toString({format:"hex"}):i=r.to(this.sourceSpace).toString({precision:5})}catch(o){console.error(`[mov-color-picker] Could not convert color to space ${this.sourceSpace}`,o),i=r.to("srgb").toString({format:"hex"})}this.value!==i&&(this.value=i,this.dispatchInput())}updateThumbPositions(){this.saturationThumbPosition={x:this.hsv.s*100,y:(1-this.hsv.v)*100},this.hueThumbPosition=this.hsv.h/360*100}handleSaturationDragStart(e){e.preventDefault(),this.isDraggingSaturation=!0,this.saturationPanel=this.shadowRoot?.querySelector(".saturation-panel"),this.updateSaturation(e)}handleHueDragStart(e){e.preventDefault(),this.isDraggingHue=!0,this.hueSlider=this.shadowRoot?.querySelector(".hue-slider"),this.updateHue(e)}handleDrag(e){this.isDraggingSaturation&&this.updateSaturation(e),this.isDraggingHue&&this.updateHue(e)}handleDragEnd(){(this.isDraggingSaturation||this.isDraggingHue)&&this.dispatchChange(),this.isDraggingSaturation=!1,this.isDraggingHue=!1}getEventPosition(e){return"touches"in e?{clientX:e.touches[0].clientX,clientY:e.touches[0].clientY}:{clientX:e.clientX,clientY:e.clientY}}updateSaturation(e){if(!this.saturationPanel)return;const{clientX:r,clientY:i}=this.getEventPosition(e),o=this.saturationPanel.getBoundingClientRect(),s=Math.max(0,Math.min(r-o.left,o.width)),l=Math.max(0,Math.min(i-o.top,o.height));this.hsv.s=s/o.width,this.hsv.v=1-l/o.height,this.updateValueFromHsv(),this.updateThumbPositions()}updateHue(e){if(!this.hueSlider)return;const{clientX:r}=this.getEventPosition(e),i=this.hueSlider.getBoundingClientRect(),o=Math.max(0,Math.min(r-i.left,i.width));this.hsv.h=o/i.width*360,this.updateValueFromHsv(),this.updateThumbPositions()}selectSwatch(e){this.value=e,this.dispatchInput(),this.dispatchChange()}};z([X({type:String})],Zt.prototype,"value",void 0),z([X({type:String,attribute:"default-value"})],Zt.prototype,"defaultValue",void 0),z([X({type:String})],Zt.prototype,"label",void 0),z([X({type:String})],Zt.prototype,"hint",void 0),z([X({type:String})],Zt.prototype,"name",void 0),z([X({type:Boolean,reflect:!0})],Zt.prototype,"disabled",void 0),z([X({type:String,reflect:!0})],Zt.prototype,"size",void 0),z([X({type:Array})],Zt.prototype,"swatches",void 0),z([X({type:String})],Zt.prototype,"mode",void 0),z([Vt()],Zt.prototype,"opened",void 0),z([Vt()],Zt.prototype,"popupDirection",void 0),z([Vt()],Zt.prototype,"sourceSpace",void 0),z([Vt()],Zt.prototype,"hsv",void 0),z([Vt()],Zt.prototype,"saturationThumbPosition",void 0),z([Vt()],Zt.prototype,"hueThumbPosition",void 0),Zt=z([pt("mov-color-picker")],Zt);var r9=(t,e,r)=>{for(const i of e)if(i[0]===t)return(0,i[1])();return r?.()},Hn=class extends lt{constructor(...e){super(...e),this.value="",this.labelPosition="side",this.size="medium",this._options=[],this.resizeObserver=new ResizeObserver(()=>this.updateThumbPosition())}static{this.styles=It`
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
  `}connectedCallback(){super.connectedCallback(),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.unobserve(this)}handleClick(e,r){this.value=r,this.dispatchEvent(new CustomEvent("change",{detail:this.value,bubbles:!0,composed:!0}))}handleSlotChange(){this._options=this._slotEl.assignedNodes({flatten:!0}).filter(e=>e.nodeName==="SEGMENTED-CONTROL-OPTION").map(e=>({value:e.getAttribute("value")??"",label:e.getAttribute("label")??"",icon:e.getAttribute("icon")??void 0}))}firstUpdated(){this.handleSlotChange(),this.updateComplete.then(()=>this.updateThumbPosition())}updated(e){super.updated(e),(e.has("value")||e.has("_options")||e.has("labelPosition")||e.has("size"))&&Promise.resolve().then(()=>this.updateThumbPosition())}updateThumbPosition(){if(!this.thumb)return;const e=this.shadowRoot?.querySelector(".button.selected");if(e){const{offsetWidth:r,offsetHeight:i}=e,o=e.getBoundingClientRect(),s=this.shadowRoot?.querySelector(".segmented-control")?.getBoundingClientRect(),l=o.left-(s?.left??0),u=o.top-(s?.top??0);this.thumb.style.transform=`translate(${l}px, ${u}px)`,this.thumb.style.width=`${r}px`,this.thumb.style.height=`${i}px`}else this.thumb.style.width="0px",this.thumb.style.height="0px"}render(){return oe`
      <div class="segmented-control">
        <div class="thumb"></div>
        ${this._options.map(e=>oe`
            <div
              class="option"
              title="${this.labelPosition==="tooltip"?e.label:Ue}"
            >
              <button
                class="${Ct({button:!0,selected:this.value===e.value,bottom:this.labelPosition==="bottom",small:this.size==="small",medium:this.size==="medium",large:this.size==="large"})}"
                @click=${r=>this.handleClick(r,e.value)}
                role="radio"
                aria-checked="${this.value===e.value}"
              >
                ${e.icon?oe`<mov-icon
                      name="${e.icon}"
                      .size=${r9(this.size,[["small",()=>"16px"],["medium",()=>"24px"],["large",()=>"36px"]],()=>this.size)}
                    ></mov-icon>`:Ue}
                ${this.labelPosition!=="tooltip"?oe`<span>${e.label}</span>`:Ue}
              </button>
            </div>
          `)}
      </div>
      <div style="display: none;">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};z([X({type:String,reflect:!0})],Hn.prototype,"value",void 0),z([X({type:String})],Hn.prototype,"labelPosition",void 0),z([X({type:String})],Hn.prototype,"size",void 0),z([Vt()],Hn.prototype,"_options",void 0),z([Ln(".thumb")],Hn.prototype,"thumb",void 0),z([Ln("slot")],Hn.prototype,"_slotEl",void 0),Hn=z([pt("segmented-control")],Hn);var Vo=class extends lt{constructor(...e){super(...e),this.value="",this.label=""}createRenderRoot(){return this}};z([X({type:String,reflect:!0})],Vo.prototype,"value",void 0),z([X({type:String,reflect:!0})],Vo.prototype,"label",void 0),z([X({type:String,reflect:!0})],Vo.prototype,"icon",void 0),Vo=z([pt("segmented-control-option")],Vo);var Sr=class extends lt{constructor(...e){super(...e),this.name="",this.value="on",this.checked=!1,this.defaultChecked=!1,this.disabled=!1,this.required=!1,this.size="medium",this.hint="",this.design="graphical",this.textOn="ON",this.textOff="OFF"}static{this.styles=It`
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
  `}handleChange(e){this.disabled||(this.checked=e.target.checked,this.dispatchEvent(new CustomEvent("change",{detail:{checked:this.checked},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("input",{detail:{checked:this.checked},bubbles:!0,composed:!0})))}render(){const e=this.design.toLowerCase();let r;return e==="graphical"?r=oe`${this.checked?as:Dc}`:r=oe`<span class="text">${this.checked?this.textOn:this.textOff}</span>`,oe`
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
            class="${Ct({switch:!0,[e]:!0})}"
          >
            <div class="knob">${r}</div>
          </div>
        </label>
        <div class="hint">
          <slot name="hint">${this.hint}</slot>
        </div>
      </div>
    `}};z([X({type:String})],Sr.prototype,"name",void 0),z([X({type:String})],Sr.prototype,"value",void 0),z([X({type:Boolean,reflect:!0})],Sr.prototype,"checked",void 0),z([X({type:Boolean,reflect:!0,attribute:"default-checked"})],Sr.prototype,"defaultChecked",void 0),z([X({type:Boolean,reflect:!0})],Sr.prototype,"disabled",void 0),z([X({type:Boolean,reflect:!0})],Sr.prototype,"required",void 0),z([X({type:String,reflect:!0})],Sr.prototype,"size",void 0),z([X({type:String})],Sr.prototype,"hint",void 0),z([X({type:String,reflect:!0})],Sr.prototype,"design",void 0),z([X({type:String})],Sr.prototype,"textOn",void 0),z([X({type:String})],Sr.prototype,"textOff",void 0),Sr=z([pt("mov-switch")],Sr);var n9=":host{--mov-slider-track-height:6px;--mov-slider-thumb-size:18px;--mov-slider-tooltip-offset:24px;-webkit-user-select:none;user-select:none;touch-action:none;width:100%;display:block}:host([vertical]){display:inline-block}.mov-slider__container{align-items:center;min-height:24px;display:flex;position:relative}:host([vertical]) .mov-slider__container{flex-direction:column;min-width:24px;min-height:auto}.mov-slider__track{height:var(--mov-slider-track-height);background:var(--theme-border-color,#ccc);cursor:pointer;border-radius:9999px;flex:1;position:relative}:host([vertical]) .mov-slider__track{width:var(--mov-slider-track-height);height:100%;min-height:8rem}.mov-slider__progress{background:var(--mov-color-fill-loud);pointer-events:none;border-radius:9999px;height:100%;transition:background-color .15s;position:absolute}.mov-slider__progress--min-gap{background:#f59e0b;animation:2s ease-in-out infinite pulse-gap}@keyframes pulse-gap{0%,to{opacity:1}50%{opacity:.7}}:host([vertical]) .mov-slider__progress{width:100%;height:auto}.mov-slider__thumb{width:var(--mov-slider-thumb-size);height:var(--mov-slider-thumb-size);border:3px solid var(--mov-color-fill-loud);cursor:grab;touch-action:none;box-sizing:border-box;background:#fff;border-radius:9999px;transition:transform .15s,border-color .15s,box-shadow .15s;position:absolute;top:50%;transform:translate(-50%,-50%);box-shadow:0 1px 3px #0003}.mov-slider__thumb:active{cursor:grabbing;transform:translate(-50%,-50%)scale(1.1)}:host([vertical]) .mov-slider__thumb{inset-inline-start:50%;top:auto;transform:translate(-50%,50%)}:host([vertical]) .mov-slider__thumb:active{transform:translate(-50%,50%)scale(1.1)}.mov-slider__thumb:hover{border-color:var(--mov-color-fill-loud);box-shadow:0 4px 6px -1px #0000001a}.mov-slider__thumb--focused{outline:3px solid var(--mov-color-fill-loud);outline-offset:2px}.mov-slider__thumb--active{z-index:1;transform:translate(-50%,-50%)scale(1.1)}:host([vertical]) .mov-slider__thumb--active{transform:translate(-50%,50%)scale(1.1)}:host([readonly]) .mov-slider__thumb{cursor:default;border-color:var(--theme-border-color)}:host([readonly]) .mov-slider__thumb:active{transform:translate(-50%,-50%)}.mov-slider__input{opacity:0;pointer-events:none;position:absolute}.mov-slider__tooltip{bottom:var(--mov-slider-tooltip-offset);background:var(--theme-hightlight-color,#333);color:#fff;white-space:nowrap;pointer-events:none;opacity:0;z-index:2;border-radius:4px;padding:2px 8px;font-size:14px;transition:opacity .15s;position:absolute;inset-inline-start:50%;transform:translate(-50%)}.mov-slider__thumb:hover .mov-slider__tooltip,.mov-slider__thumb--focused .mov-slider__tooltip,.mov-slider__thumb--active .mov-slider__tooltip{opacity:1}:host([vertical]) .mov-slider__tooltip{bottom:auto;inset-inline-start:var(--mov-slider-tooltip-offset);top:50%;transform:translateY(-50%)}.mov-slider__ticks{top:50%;pointer-events:none;height:8px;position:absolute;inset-inline:0}:host([vertical]) .mov-slider__ticks{top:0;bottom:0;width:8px;height:auto;inset-inline-start:50%}.mov-slider__tick{background:var(--theme-border-color);width:1px;height:8px;position:absolute;transform:translate(-50%)}:host([vertical]) .mov-slider__tick{width:8px;height:1px;transform:translateY(-50%)}.mov-slider__tick-label{color:var(--theme-text-color);opacity:.7;white-space:nowrap;font-size:12px;position:absolute;top:12px;transform:translate(-50%)}:host([vertical]) .mov-slider__tick-label{top:auto;inset-inline-start:12px;transform:translateY(-50%)}:host([size=small]){--mov-slider-track-height:4px;--mov-slider-thumb-size:14px}:host([size=large]){--mov-slider-track-height:10px;--mov-slider-thumb-size:22px}:host([disabled]){opacity:.6;pointer-events:none}:host([disabled]) .mov-slider__thumb{cursor:not-allowed;border-color:var(--theme-border-color);background:#f3f4f6}:host([invalid]) .mov-slider__progress{background:#ef4444}.mov-form-control__label{color:var(--theme-text-color);margin-bottom:.5rem;display:block}.mov-form-control__helper,.mov-form-control__error{margin-top:.5rem;font-size:14px}.mov-form-control__helper{color:var(--theme-text-color);opacity:.8}.mov-form-control__error{color:#ef4444}.mov-slider__live-region{clip:rect(0 0 0 0);border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}:host([show-ticks]){margin-left:5px;margin-right:5px;padding-bottom:15px}:host([filled]) .mov-slider__thumb{background:var(--mov-color-fill-loud);border-color:var(--mov-color-fill-loud)}",xt=class extends lt{static{this.styles=[Ie(n9)]}constructor(){super(),this.label="",this.helpText="",this.errorMessage="",this.min=0,this.max=100,this.step=1,this.value=0,this.dual=!1,this.vertical=!1,this.filled=!1,this.size="medium",this.disabled=!1,this.readonly=!1,this.invalid=!1,this.showTooltip=!1,this.showTicks=!1,this.tickStep=0,this.tickCount=0,this.focusedThumb=null,this.draggingThumb=null,this.activeDrag=null,this._handlePointerMove=this._handlePointerMove.bind(this),this._handlePointerUp=this._handlePointerUp.bind(this)}get values(){return Array.isArray(this.value)?this.value:[this.min,this.value]}getPercentage(e){return(e-this.min)/(this.max-this.min)*100}getValueFromPercentage(e){const r=this.min+e/100*(this.max-this.min);return this.step?Math.round(r/this.step)*this.step:r}getValueFromPointer(e,r,i){let o;return this.vertical?o=(i.bottom-r)/i.height*100:o=(e-i.left)/i.width*100,o=Math.max(0,Math.min(100,o)),this.getValueFromPercentage(o)}clampValue(e){let r=Math.max(this.min,Math.min(this.max,e));return this.step&&(r=Math.round(r/this.step)*this.step),Number(r.toFixed(10))}handleThumbPointerDown(e,r){this.disabled||this.readonly||!this.track||(e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),this.activeDrag={thumb:r,trackRect:this.track.getBoundingClientRect()},this.draggingThumb=r,document.addEventListener("pointermove",this._handlePointerMove),document.addEventListener("pointerup",this._handlePointerUp),document.addEventListener("pointercancel",this._handlePointerUp))}_handlePointerMove(e){if(!this.activeDrag||this.disabled||this.readonly)return;const{thumb:r,trackRect:i}=this.activeDrag,o=this.getValueFromPointer(e.clientX,e.clientY,i);if(this.dual){const s=this.values;if(r==="min"){const l=Math.min(o,s[1]-(this.step||1));this.updateValue([l,s[1]],"input")}else{const l=Math.max(o,s[0]+(this.step||1));this.updateValue([s[0],l],"input")}}else this.updateValue(o,"input")}_handlePointerUp(e){this.activeDrag&&(this.shadowRoot?.querySelector(".mov-slider__thumb--active")?.releasePointerCapture(e.pointerId),this.updateValue(this.value,"change"),this.activeDrag=null,this.draggingThumb=null,document.removeEventListener("pointermove",this._handlePointerMove),document.removeEventListener("pointerup",this._handlePointerUp),document.removeEventListener("pointercancel",this._handlePointerUp))}updateValue(e,r="change"){this.readonly||this.disabled||(this.dual&&Array.isArray(e)?(e=[this.clampValue(e[0]),this.clampValue(e[1])],e[0]>e[1]&&(e=[e[1],e[0]])):!this.dual&&typeof e=="number"&&(e=this.clampValue(e)),this.value=e,this.dispatchEvent(new CustomEvent(r,{bubbles:!0,composed:!0,detail:{value:e}})))}handleTrackClick(e){if(this.disabled||this.readonly||!this.track)return;const r=this.track.getBoundingClientRect(),i=this.getValueFromPointer(e.clientX,e.clientY,r);if(this.dual){const o=this.values;Math.abs(i-o[0])<Math.abs(i-o[1])?this.updateValue([i,o[1]]):this.updateValue([o[0],i])}else this.updateValue(i)}renderTicks(){if(!this.showTicks)return null;const e=new Set;e.add(this.min),e.add(this.max);let r=this.tickStep;if(this.tickCount>1&&(r=Math.round((this.max-this.min)/(this.tickCount-1))),r>0){const o=Math.floor((this.max-this.min)/r);if(o<=100)for(let s=1;s<=o;s++){const l=this.min+s*r;l<this.max&&e.add(Number(l.toFixed(10)))}}const i=Array.from(e).sort((o,s)=>o-s).map(o=>{const s=this.getPercentage(o),l=this.vertical?`bottom: ${s}%`:`inset-inline-start: ${s}%`;return oe`
        <div class="mov-slider__tick" style="${l}">
          <div class="mov-slider__tick-label">${o}</div>
        </div>
      `});return oe`<div class="mov-slider__ticks">${i}</div>`}renderThumb(e,r){const i=this.getPercentage(e),o=this.focusedThumb===r,s=this.draggingThumb===r,l=this.vertical?`bottom: ${i}%`:`inset-inline-start: ${i}%`;return oe`
      <div
        class="mov-slider__thumb ${o?"mov-slider__thumb--focused":""} ${s?"mov-slider__thumb--active":""}"
        style="${l}"
        @pointerdown=${u=>this.handleThumbPointerDown(u,r)}
      >
        ${this.showTooltip?oe`<div class="mov-slider__tooltip">${e}</div>`:""}
      </div>
    `}renderProgress(){const e=this.values;if(this.dual){const o=this.getPercentage(e[0]),s=this.getPercentage(e[1]),l=this.vertical?`bottom: ${o}%; height: ${s-o}%`:`left: ${o}%; width: ${s-o}%`;return oe`<div
        class="mov-slider__progress"
        style="${l}"
      ></div>`}const r=this.getPercentage(e[1]),i=this.vertical?`bottom: 0; height: ${r}%`:`left: 0; width: ${r}%`;return oe`<div
      class="mov-slider__progress"
      style="${i}"
    ></div>`}render(){const e=this.values;return oe`
      <div
        class="mov-slider"
        part="base"
      >
        ${this.label?oe`<label class="mov-form-control__label">${this.label}</label>`:""}
        <div
          class="mov-slider__container"
          @click=${this.handleTrackClick}
        >
          <div class="mov-slider__track">
            ${this.renderProgress()} ${this.renderTicks()}
            ${this.dual?oe`${this.renderThumb(e[0],"min")}${this.renderThumb(e[1],"max")}`:this.renderThumb(e[1],"single")}
          </div>
        </div>
        ${this.helpText&&!this.invalid?oe`<div class="mov-form-control__helper">${this.helpText}</div>`:""}
        ${this.invalid&&this.errorMessage?oe`<div class="mov-form-control__error">${this.errorMessage}</div>`:""}
      </div>
    `}};z([X({type:String})],xt.prototype,"label",void 0),z([X({attribute:"help-text"})],xt.prototype,"helpText",void 0),z([X({attribute:"error-message"})],xt.prototype,"errorMessage",void 0),z([X({type:Number})],xt.prototype,"min",void 0),z([X({type:Number})],xt.prototype,"max",void 0),z([X({type:Number})],xt.prototype,"step",void 0),z([X({type:Object})],xt.prototype,"value",void 0),z([X({type:Boolean,reflect:!0})],xt.prototype,"dual",void 0),z([X({type:Boolean,reflect:!0})],xt.prototype,"vertical",void 0),z([X({type:Boolean,reflect:!0})],xt.prototype,"filled",void 0),z([X({reflect:!0})],xt.prototype,"size",void 0),z([X({type:Boolean,reflect:!0})],xt.prototype,"disabled",void 0),z([X({type:Boolean,reflect:!0})],xt.prototype,"readonly",void 0),z([X({type:Boolean,reflect:!0})],xt.prototype,"invalid",void 0),z([X({type:Boolean,attribute:"show-tooltip"})],xt.prototype,"showTooltip",void 0),z([X({type:Boolean,attribute:"show-ticks"})],xt.prototype,"showTicks",void 0),z([X({type:Number,attribute:"tick-step"})],xt.prototype,"tickStep",void 0),z([X({type:Number,attribute:"tick-count"})],xt.prototype,"tickCount",void 0),z([Vt()],xt.prototype,"focusedThumb",void 0),z([Vt()],xt.prototype,"draggingThumb",void 0),z([Ln(".mov-slider__track")],xt.prototype,"track",void 0),xt=z([pt("mov-slider")],xt);var i9=jr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.BLANK_URL=t.relativeFirstCharacters=t.whitespaceEscapeCharsRegex=t.urlSchemeRegex=t.ctrlCharactersRegex=t.htmlCtrlEntityRegex=t.htmlEntitiesRegex=t.invalidProtocolRegex=void 0,t.invalidProtocolRegex=/^([^\w]*)(javascript|data|vbscript)/im,t.htmlEntitiesRegex=/&#(\w+)(^\w|;)?/g,t.htmlCtrlEntityRegex=/&(newline|tab);/gi,t.ctrlCharactersRegex=/[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim,t.urlSchemeRegex=/^.+(:|&colon;)/gim,t.whitespaceEscapeCharsRegex=/(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g,t.relativeFirstCharacters=[".","/"],t.BLANK_URL="about:blank"})),o9=jr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.sanitizeUrl=l;var e=i9();function r(u){return e.relativeFirstCharacters.indexOf(u[0])>-1}function i(u){return u.replace(e.ctrlCharactersRegex,"").replace(e.htmlEntitiesRegex,function(h,f){return String.fromCharCode(f)})}function o(u){return URL.canParse(u)}function s(u){try{return decodeURIComponent(u)}catch{return u}}function l(u){if(!u)return e.BLANK_URL;var h,f=s(u.trim());do f=i(f).replace(e.htmlCtrlEntityRegex,"").replace(e.ctrlCharactersRegex,"").replace(e.whitespaceEscapeCharsRegex,"").trim(),f=s(f),h=f.match(e.ctrlCharactersRegex)||f.match(e.htmlEntitiesRegex)||f.match(e.htmlCtrlEntityRegex)||f.match(e.whitespaceEscapeCharsRegex);while(h&&h.length>0);var m=f;if(!m)return e.BLANK_URL;if(r(m))return m;var g=m.trimStart(),b=g.match(e.urlSchemeRegex);if(!b)return m;var k=b[0].toLowerCase().trim();if(e.invalidProtocolRegex.test(k))return e.BLANK_URL;var v=g.replace(/\\/g,"/");if(k==="mailto:"||k.includes("://"))return v;if(k==="http:"||k==="https:"){if(!o(v))return e.BLANK_URL;var A=new URL(v);return A.protocol=A.protocol.toLowerCase(),A.hostname=A.hostname.toLowerCase(),A.toString()}return v}})),a9=jr(((t,e,r)=>{var i;(function(o,s){typeof i=="function"&&i.amd?i([],s):typeof t<"u"?s():(s(),o.FileSaver={})})(r,function(){"use strict";function o(g,b){return typeof b>"u"?b={autoBom:!1}:typeof b!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),b={autoBom:!b}),b.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(g.type)?new Blob(["\uFEFF",g],{type:g.type}):g}function s(g,b,k){var v=new XMLHttpRequest;v.open("GET",g),v.responseType="blob",v.onload=function(){m(v.response,b,k)},v.onerror=function(){console.error("could not download file")},v.send()}function l(g){var b=new XMLHttpRequest;b.open("HEAD",g,!1);try{b.send()}catch{}return 200<=b.status&&299>=b.status}function u(g){try{g.dispatchEvent(new MouseEvent("click"))}catch{var b=document.createEvent("MouseEvents");b.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),g.dispatchEvent(b)}}var h=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof global=="object"&&global.global===global?global:void 0,f=h.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),m=h.saveAs||(typeof window!="object"||window!==h?function(){}:"download"in HTMLAnchorElement.prototype&&!f?function(g,b,k){var v=h.URL||h.webkitURL,A=document.createElement("a");b=b||g.name||"download",A.download=b,A.rel="noopener",typeof g=="string"?(A.href=g,A.origin===location.origin?u(A):l(A.href)?s(g,b,k):u(A,A.target="_blank")):(A.href=v.createObjectURL(g),setTimeout(function(){v.revokeObjectURL(A.href)},4e4),setTimeout(function(){u(A)},0))}:"msSaveOrOpenBlob"in navigator?function(g,b,k){if(b=b||g.name||"download",typeof g!="string")navigator.msSaveOrOpenBlob(o(g,k),b);else if(l(g))s(g,b,k);else{var v=document.createElement("a");v.href=g,v.target="_blank",setTimeout(function(){u(v)})}}:function(g,b,k,v){if(v=v||open("","_blank"),v&&(v.document.title=v.document.body.innerText="downloading..."),typeof g=="string")return s(g,b,k);var A=g.type==="application/octet-stream",S=/constructor/i.test(h.HTMLElement)||h.safari,_=/CriOS\/[\d]+/.test(navigator.userAgent);if((_||A&&S||f)&&typeof FileReader<"u"){var E=new FileReader;E.onloadend=function(){var $=E.result;$=_?$:$.replace(/^data:[^;]*;/,"data:attachment/file;"),v?v.location.href=$:location=$,v=null},E.readAsDataURL(g)}else{var I=h.URL||h.webkitURL,L=I.createObjectURL(g);v?v.location=L:location.href=L,v=null,setTimeout(function(){I.revokeObjectURL(L)},4e4)}});h.saveAs=m.saveAs=m,typeof e<"u"&&(e.exports=m)})})),s9=jr(((t,e)=>{var r;(function(i){typeof t=="object"&&typeof e<"u"?e.exports=i():typeof r=="function"&&r.amd?r([],i):(typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:this).JSZip=i()})(function(){return(function i(o,s,l){function u(m,g){if(!s[m]){if(!o[m]){var b=typeof require=="function"&&require;if(!g&&b)return b(m,!0);if(h)return h(m,!0);var k=new Error("Cannot find module '"+m+"'");throw k.code="MODULE_NOT_FOUND",k}var v=s[m]={exports:{}};o[m][0].call(v.exports,function(A){return u(o[m][1][A]||A)},v,v.exports,i,o,s,l)}return s[m].exports}for(var h=typeof require=="function"&&require,f=0;f<l.length;f++)u(l[f]);return u})({1:[function(i,o,s){"use strict";var l=i("./utils"),u=i("./support"),h="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";s.encode=function(f){for(var m,g,b,k,v,A,S,_=[],E=0,I=f.length,L=I,$=l.getTypeOf(f)!=="string";E<f.length;)L=I-E,b=$?(m=f[E++],g=E<I?f[E++]:0,E<I?f[E++]:0):(m=f.charCodeAt(E++),g=E<I?f.charCodeAt(E++):0,E<I?f.charCodeAt(E++):0),k=m>>2,v=(3&m)<<4|g>>4,A=1<L?(15&g)<<2|b>>6:64,S=2<L?63&b:64,_.push(h.charAt(k)+h.charAt(v)+h.charAt(A)+h.charAt(S));return _.join("")},s.decode=function(f){var m,g,b,k,v,A,S=0,_=0,E="data:";if(f.substr(0,E.length)===E)throw new Error("Invalid base64 input, it looks like a data url.");var I,L=3*(f=f.replace(/[^A-Za-z0-9\+\/\=]/g,"")).length/4;if(f.charAt(f.length-1)===h.charAt(64)&&L--,f.charAt(f.length-2)===h.charAt(64)&&L--,L%1!=0)throw new Error("Invalid base64 input, bad content length.");for(I=u.uint8array?new Uint8Array(0|L):new Array(0|L);S<f.length;)m=h.indexOf(f.charAt(S++))<<2|(k=h.indexOf(f.charAt(S++)))>>4,g=(15&k)<<4|(v=h.indexOf(f.charAt(S++)))>>2,b=(3&v)<<6|(A=h.indexOf(f.charAt(S++))),I[_++]=m,v!==64&&(I[_++]=g),A!==64&&(I[_++]=b);return I}},{"./support":30,"./utils":32}],2:[function(i,o,s){"use strict";var l=i("./external"),u=i("./stream/DataWorker"),h=i("./stream/Crc32Probe"),f=i("./stream/DataLengthProbe");function m(g,b,k,v,A){this.compressedSize=g,this.uncompressedSize=b,this.crc32=k,this.compression=v,this.compressedContent=A}m.prototype={getContentWorker:function(){var g=new u(l.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new f("data_length")),b=this;return g.on("end",function(){if(this.streamInfo.data_length!==b.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),g},getCompressedWorker:function(){return new u(l.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},m.createWorkerFrom=function(g,b,k){return g.pipe(new h).pipe(new f("uncompressedSize")).pipe(b.compressWorker(k)).pipe(new f("compressedSize")).withStreamInfo("compression",b)},o.exports=m},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(i,o,s){"use strict";var l=i("./stream/GenericWorker");s.STORE={magic:"\0\0",compressWorker:function(u){return new l("STORE compression")},uncompressWorker:function(){return new l("STORE decompression")}},s.DEFLATE=i("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(i,o,s){"use strict";var l=i("./utils"),u=(function(){for(var h,f=[],m=0;m<256;m++){h=m;for(var g=0;g<8;g++)h=1&h?3988292384^h>>>1:h>>>1;f[m]=h}return f})();o.exports=function(h,f){return h!==void 0&&h.length?l.getTypeOf(h)!=="string"?(function(m,g,b,k){var v=u,A=k+b;m^=-1;for(var S=k;S<A;S++)m=m>>>8^v[255&(m^g[S])];return-1^m})(0|f,h,h.length,0):(function(m,g,b,k){var v=u,A=k+b;m^=-1;for(var S=k;S<A;S++)m=m>>>8^v[255&(m^g.charCodeAt(S))];return-1^m})(0|f,h,h.length,0):0}},{"./utils":32}],5:[function(i,o,s){"use strict";s.base64=!1,s.binary=!1,s.dir=!1,s.createFolders=!0,s.date=null,s.compression=null,s.compressionOptions=null,s.comment=null,s.unixPermissions=null,s.dosPermissions=null},{}],6:[function(i,o,s){"use strict";var l=null;l=typeof Promise<"u"?Promise:i("lie"),o.exports={Promise:l}},{lie:37}],7:[function(i,o,s){"use strict";var l=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",u=i("pako"),h=i("./utils"),f=i("./stream/GenericWorker"),m=l?"uint8array":"array";function g(b,k){f.call(this,"FlateWorker/"+b),this._pako=null,this._pakoAction=b,this._pakoOptions=k,this.meta={}}s.magic="\b\0",h.inherits(g,f),g.prototype.processChunk=function(b){this.meta=b.meta,this._pako===null&&this._createPako(),this._pako.push(h.transformTo(m,b.data),!1)},g.prototype.flush=function(){f.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},g.prototype.cleanUp=function(){f.prototype.cleanUp.call(this),this._pako=null},g.prototype._createPako=function(){this._pako=new u[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var b=this;this._pako.onData=function(k){b.push({data:k,meta:b.meta})}},s.compressWorker=function(b){return new g("Deflate",b)},s.uncompressWorker=function(){return new g("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(i,o,s){"use strict";function l(v,A){var S,_="";for(S=0;S<A;S++)_+=String.fromCharCode(255&v),v>>>=8;return _}function u(v,A,S,_,E,I){var L,$,B=v.file,J=v.compression,q=I!==m.utf8encode,le=h.transformTo("string",I(B.name)),G=h.transformTo("string",m.utf8encode(B.name)),_e=B.comment,xe=h.transformTo("string",I(_e)),P=h.transformTo("string",m.utf8encode(_e)),ee=G.length!==B.name.length,x=P.length!==_e.length,ne="",De="",de="",Be=B.dir,ue=B.date,Me={crc32:0,compressedSize:0,uncompressedSize:0};A&&!S||(Me.crc32=v.crc32,Me.compressedSize=v.compressedSize,Me.uncompressedSize=v.uncompressedSize);var j=0;A&&(j|=8),q||!ee&&!x||(j|=2048);var V=0,we=0;Be&&(V|=16),E==="UNIX"?(we=798,V|=(function(ge,wt){var gt=ge;return ge||(gt=wt?16893:33204),(65535&gt)<<16})(B.unixPermissions,Be)):(we=20,V|=(function(ge){return 63&(ge||0)})(B.dosPermissions)),L=ue.getUTCHours(),L<<=6,L|=ue.getUTCMinutes(),L<<=5,L|=ue.getUTCSeconds()/2,$=ue.getUTCFullYear()-1980,$<<=4,$|=ue.getUTCMonth()+1,$<<=5,$|=ue.getUTCDate(),ee&&(De=l(1,1)+l(g(le),4)+G,ne+="up"+l(De.length,2)+De),x&&(de=l(1,1)+l(g(xe),4)+P,ne+="uc"+l(de.length,2)+de);var be="";return be+=`
\0`,be+=l(j,2),be+=J.magic,be+=l(L,2),be+=l($,2),be+=l(Me.crc32,4),be+=l(Me.compressedSize,4),be+=l(Me.uncompressedSize,4),be+=l(le.length,2),be+=l(ne.length,2),{fileRecord:b.LOCAL_FILE_HEADER+be+le+ne,dirRecord:b.CENTRAL_FILE_HEADER+l(we,2)+be+l(xe.length,2)+"\0\0\0\0"+l(V,4)+l(_,4)+le+ne+xe}}var h=i("../utils"),f=i("../stream/GenericWorker"),m=i("../utf8"),g=i("../crc32"),b=i("../signature");function k(v,A,S,_){f.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=A,this.zipPlatform=S,this.encodeFileName=_,this.streamFiles=v,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}h.inherits(k,f),k.prototype.push=function(v){var A=v.meta.percent||0,S=this.entriesCount,_=this._sources.length;this.accumulate?this.contentBuffer.push(v):(this.bytesWritten+=v.data.length,f.prototype.push.call(this,{data:v.data,meta:{currentFile:this.currentFile,percent:S?(A+100*(S-_-1))/S:100}}))},k.prototype.openedSource=function(v){this.currentSourceOffset=this.bytesWritten,this.currentFile=v.file.name;var A=this.streamFiles&&!v.file.dir;if(A){var S=u(v,A,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:S.fileRecord,meta:{percent:0}})}else this.accumulate=!0},k.prototype.closedSource=function(v){this.accumulate=!1;var A=this.streamFiles&&!v.file.dir,S=u(v,A,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(S.dirRecord),A)this.push({data:(function(_){return b.DATA_DESCRIPTOR+l(_.crc32,4)+l(_.compressedSize,4)+l(_.uncompressedSize,4)})(v),meta:{percent:100}});else for(this.push({data:S.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},k.prototype.flush=function(){for(var v=this.bytesWritten,A=0;A<this.dirRecords.length;A++)this.push({data:this.dirRecords[A],meta:{percent:100}});var S=this.bytesWritten-v,_=(function(E,I,L,$,B){var J=h.transformTo("string",B($));return b.CENTRAL_DIRECTORY_END+"\0\0\0\0"+l(E,2)+l(E,2)+l(I,4)+l(L,4)+l(J.length,2)+J})(this.dirRecords.length,S,v,this.zipComment,this.encodeFileName);this.push({data:_,meta:{percent:100}})},k.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},k.prototype.registerPrevious=function(v){this._sources.push(v);var A=this;return v.on("data",function(S){A.processChunk(S)}),v.on("end",function(){A.closedSource(A.previous.streamInfo),A._sources.length?A.prepareNextSource():A.end()}),v.on("error",function(S){A.error(S)}),this},k.prototype.resume=function(){return!!f.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},k.prototype.error=function(v){var A=this._sources;if(!f.prototype.error.call(this,v))return!1;for(var S=0;S<A.length;S++)try{A[S].error(v)}catch{}return!0},k.prototype.lock=function(){f.prototype.lock.call(this);for(var v=this._sources,A=0;A<v.length;A++)v[A].lock()},o.exports=k},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(i,o,s){"use strict";var l=i("../compressions"),u=i("./ZipFileWorker");s.generateWorker=function(h,f,m){var g=new u(f.streamFiles,m,f.platform,f.encodeFileName),b=0;try{h.forEach(function(k,v){b++;var A=(function(I,L){var $=I||L,B=l[$];if(!B)throw new Error($+" is not a valid compression method !");return B})(v.options.compression,f.compression),S=v.options.compressionOptions||f.compressionOptions||{},_=v.dir,E=v.date;v._compressWorker(A,S).withStreamInfo("file",{name:k,dir:_,date:E,comment:v.comment||"",unixPermissions:v.unixPermissions,dosPermissions:v.dosPermissions}).pipe(g)}),g.entriesCount=b}catch(k){g.error(k)}return g}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(i,o,s){"use strict";function l(){if(!(this instanceof l))return new l;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var u=new l;for(var h in this)typeof this[h]!="function"&&(u[h]=this[h]);return u}}(l.prototype=i("./object")).loadAsync=i("./load"),l.support=i("./support"),l.defaults=i("./defaults"),l.version="3.9.1",l.loadAsync=function(u,h){return new l().loadAsync(u,h)},l.external=i("./external"),o.exports=l},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(i,o,s){"use strict";var l=i("./utils"),u=i("./external"),h=i("./utf8"),f=i("./zipEntries"),m=i("./stream/Crc32Probe"),g=i("./nodejsUtils");function b(k){return new u.Promise(function(v,A){var S=k.decompressed.getContentWorker().pipe(new m);S.on("error",function(_){A(_)}).on("end",function(){S.streamInfo.crc32!==k.decompressed.crc32?A(new Error("Corrupted zip : CRC32 mismatch")):v()}).resume()})}o.exports=function(k,v){var A=this;return v=l.extend(v||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:h.utf8decode}),g.isNode&&g.isStream(k)?u.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):l.prepareContent("the loaded zip file",k,!0,v.optimizedBinaryString,v.base64).then(function(S){var _=new f(v);return _.load(S),_}).then(function(S){var _=[u.Promise.resolve(S)],E=S.files;if(v.checkCRC32)for(var I=0;I<E.length;I++)_.push(b(E[I]));return u.Promise.all(_)}).then(function(S){for(var _=S.shift(),E=_.files,I=0;I<E.length;I++){var L=E[I],$=L.fileNameStr,B=l.resolve(L.fileNameStr);A.file(B,L.decompressed,{binary:!0,optimizedBinaryString:!0,date:L.date,dir:L.dir,comment:L.fileCommentStr.length?L.fileCommentStr:null,unixPermissions:L.unixPermissions,dosPermissions:L.dosPermissions,createFolders:v.createFolders}),L.dir||(A.file(B).unsafeOriginalName=$)}return _.zipComment.length&&(A.comment=_.zipComment),A})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(i,o,s){"use strict";var l=i("../utils"),u=i("../stream/GenericWorker");function h(f,m){u.call(this,"Nodejs stream input adapter for "+f),this._upstreamEnded=!1,this._bindStream(m)}l.inherits(h,u),h.prototype._bindStream=function(f){var m=this;(this._stream=f).pause(),f.on("data",function(g){m.push({data:g,meta:{percent:0}})}).on("error",function(g){m.isPaused?this.generatedError=g:m.error(g)}).on("end",function(){m.isPaused?m._upstreamEnded=!0:m.end()})},h.prototype.pause=function(){return!!u.prototype.pause.call(this)&&(this._stream.pause(),!0)},h.prototype.resume=function(){return!!u.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},o.exports=h},{"../stream/GenericWorker":28,"../utils":32}],13:[function(i,o,s){"use strict";var l=i("readable-stream").Readable;function u(h,f,m){l.call(this,f),this._helper=h;var g=this;h.on("data",function(b,k){g.push(b)||g._helper.pause(),m&&m(k)}).on("error",function(b){g.emit("error",b)}).on("end",function(){g.push(null)})}i("../utils").inherits(u,l),u.prototype._read=function(){this._helper.resume()},o.exports=u},{"../utils":32,"readable-stream":16}],14:[function(i,o,s){"use strict";o.exports={isNode:typeof Buffer<"u",newBufferFrom:function(l,u){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(l,u);if(typeof l=="number")throw new Error('The "data" argument must not be a number');return new Buffer(l,u)},allocBuffer:function(l){if(Buffer.alloc)return Buffer.alloc(l);var u=new Buffer(l);return u.fill(0),u},isBuffer:function(l){return Buffer.isBuffer(l)},isStream:function(l){return l&&typeof l.on=="function"&&typeof l.pause=="function"&&typeof l.resume=="function"}}},{}],15:[function(i,o,s){"use strict";function l($,B,J){var q,le=h.getTypeOf(B),G=h.extend(J||{},g);G.date=G.date||new Date,G.compression!==null&&(G.compression=G.compression.toUpperCase()),typeof G.unixPermissions=="string"&&(G.unixPermissions=parseInt(G.unixPermissions,8)),G.unixPermissions&&16384&G.unixPermissions&&(G.dir=!0),G.dosPermissions&&16&G.dosPermissions&&(G.dir=!0),G.dir&&($=E($)),G.createFolders&&(q=_($))&&I.call(this,q,!0);var _e=le==="string"&&G.binary===!1&&G.base64===!1;J&&J.binary!==void 0||(G.binary=!_e),(B instanceof b&&B.uncompressedSize===0||G.dir||!B||B.length===0)&&(G.base64=!1,G.binary=!0,B="",G.compression="STORE",le="string");var xe=null;xe=B instanceof b||B instanceof f?B:A.isNode&&A.isStream(B)?new S($,B):h.prepareContent($,B,G.binary,G.optimizedBinaryString,G.base64);var P=new k($,xe,G);this.files[$]=P}var u=i("./utf8"),h=i("./utils"),f=i("./stream/GenericWorker"),m=i("./stream/StreamHelper"),g=i("./defaults"),b=i("./compressedObject"),k=i("./zipObject"),v=i("./generate"),A=i("./nodejsUtils"),S=i("./nodejs/NodejsStreamInputAdapter"),_=function($){$.slice(-1)==="/"&&($=$.substring(0,$.length-1));var B=$.lastIndexOf("/");return 0<B?$.substring(0,B):""},E=function($){return $.slice(-1)!=="/"&&($+="/"),$},I=function($,B){return B=B!==void 0?B:g.createFolders,$=E($),this.files[$]||l.call(this,$,null,{dir:!0,createFolders:B}),this.files[$]};function L($){return Object.prototype.toString.call($)==="[object RegExp]"}o.exports={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function($){var B,J,q;for(B in this.files)q=this.files[B],(J=B.slice(this.root.length,B.length))&&B.slice(0,this.root.length)===this.root&&$(J,q)},filter:function($){var B=[];return this.forEach(function(J,q){$(J,q)&&B.push(q)}),B},file:function($,B,J){if(arguments.length!==1)return $=this.root+$,l.call(this,$,B,J),this;if(L($)){var q=$;return this.filter(function(G,_e){return!_e.dir&&q.test(G)})}var le=this.files[this.root+$];return le&&!le.dir?le:null},folder:function($){if(!$)return this;if(L($))return this.filter(function(le,G){return G.dir&&$.test(le)});var B=this.root+$,J=I.call(this,B),q=this.clone();return q.root=J.name,q},remove:function($){$=this.root+$;var B=this.files[$];if(B||($.slice(-1)!=="/"&&($+="/"),B=this.files[$]),B&&!B.dir)delete this.files[$];else for(var J=this.filter(function(le,G){return G.name.slice(0,$.length)===$}),q=0;q<J.length;q++)delete this.files[J[q].name];return this},generate:function($){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function($){var B,J={};try{if((J=h.extend($||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:u.utf8encode})).type=J.type.toLowerCase(),J.compression=J.compression.toUpperCase(),J.type==="binarystring"&&(J.type="string"),!J.type)throw new Error("No output type specified.");h.checkSupport(J.type),J.platform!=="darwin"&&J.platform!=="freebsd"&&J.platform!=="linux"&&J.platform!=="sunos"||(J.platform="UNIX"),J.platform==="win32"&&(J.platform="DOS");var q=J.comment||this.comment||"";B=v.generateWorker(this,J,q)}catch(le){(B=new f("error")).error(le)}return new m(B,J.type||"string",J.mimeType)},generateAsync:function($,B){return this.generateInternalStream($).accumulate(B)},generateNodeStream:function($,B){return($=$||{}).type||($.type="nodebuffer"),this.generateInternalStream($).toNodejsStream(B)}}},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(i,o,s){o.exports=i("stream")},{stream:void 0}],17:[function(i,o,s){"use strict";var l=i("./DataReader");function u(h){l.call(this,h);for(var f=0;f<this.data.length;f++)h[f]=255&h[f]}i("../utils").inherits(u,l),u.prototype.byteAt=function(h){return this.data[this.zero+h]},u.prototype.lastIndexOfSignature=function(h){for(var f=h.charCodeAt(0),m=h.charCodeAt(1),g=h.charCodeAt(2),b=h.charCodeAt(3),k=this.length-4;0<=k;--k)if(this.data[k]===f&&this.data[k+1]===m&&this.data[k+2]===g&&this.data[k+3]===b)return k-this.zero;return-1},u.prototype.readAndCheckSignature=function(h){var f=h.charCodeAt(0),m=h.charCodeAt(1),g=h.charCodeAt(2),b=h.charCodeAt(3),k=this.readData(4);return f===k[0]&&m===k[1]&&g===k[2]&&b===k[3]},u.prototype.readData=function(h){if(this.checkOffset(h),h===0)return[];var f=this.data.slice(this.zero+this.index,this.zero+this.index+h);return this.index+=h,f},o.exports=u},{"../utils":32,"./DataReader":18}],18:[function(i,o,s){"use strict";var l=i("../utils");function u(h){this.data=h,this.length=h.length,this.index=0,this.zero=0}u.prototype={checkOffset:function(h){this.checkIndex(this.index+h)},checkIndex:function(h){if(this.length<this.zero+h||h<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+h+"). Corrupted zip ?")},setIndex:function(h){this.checkIndex(h),this.index=h},skip:function(h){this.setIndex(this.index+h)},byteAt:function(h){},readInt:function(h){var f,m=0;for(this.checkOffset(h),f=this.index+h-1;f>=this.index;f--)m=(m<<8)+this.byteAt(f);return this.index+=h,m},readString:function(h){return l.transformTo("string",this.readData(h))},readData:function(h){},lastIndexOfSignature:function(h){},readAndCheckSignature:function(h){},readDate:function(){var h=this.readInt(4);return new Date(Date.UTC(1980+(h>>25&127),(h>>21&15)-1,h>>16&31,h>>11&31,h>>5&63,(31&h)<<1))}},o.exports=u},{"../utils":32}],19:[function(i,o,s){"use strict";var l=i("./Uint8ArrayReader");function u(h){l.call(this,h)}i("../utils").inherits(u,l),u.prototype.readData=function(h){this.checkOffset(h);var f=this.data.slice(this.zero+this.index,this.zero+this.index+h);return this.index+=h,f},o.exports=u},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(i,o,s){"use strict";var l=i("./DataReader");function u(h){l.call(this,h)}i("../utils").inherits(u,l),u.prototype.byteAt=function(h){return this.data.charCodeAt(this.zero+h)},u.prototype.lastIndexOfSignature=function(h){return this.data.lastIndexOf(h)-this.zero},u.prototype.readAndCheckSignature=function(h){return h===this.readData(4)},u.prototype.readData=function(h){this.checkOffset(h);var f=this.data.slice(this.zero+this.index,this.zero+this.index+h);return this.index+=h,f},o.exports=u},{"../utils":32,"./DataReader":18}],21:[function(i,o,s){"use strict";var l=i("./ArrayReader");function u(h){l.call(this,h)}i("../utils").inherits(u,l),u.prototype.readData=function(h){if(this.checkOffset(h),h===0)return new Uint8Array(0);var f=this.data.subarray(this.zero+this.index,this.zero+this.index+h);return this.index+=h,f},o.exports=u},{"../utils":32,"./ArrayReader":17}],22:[function(i,o,s){"use strict";var l=i("../utils"),u=i("../support"),h=i("./ArrayReader"),f=i("./StringReader"),m=i("./NodeBufferReader"),g=i("./Uint8ArrayReader");o.exports=function(b){var k=l.getTypeOf(b);return l.checkSupport(k),k!=="string"||u.uint8array?k==="nodebuffer"?new m(b):u.uint8array?new g(l.transformTo("uint8array",b)):new h(l.transformTo("array",b)):new f(b)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(i,o,s){"use strict";s.LOCAL_FILE_HEADER="PK",s.CENTRAL_FILE_HEADER="PK",s.CENTRAL_DIRECTORY_END="PK",s.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",s.ZIP64_CENTRAL_DIRECTORY_END="PK",s.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(i,o,s){"use strict";var l=i("./GenericWorker"),u=i("../utils");function h(f){l.call(this,"ConvertWorker to "+f),this.destType=f}u.inherits(h,l),h.prototype.processChunk=function(f){this.push({data:u.transformTo(this.destType,f.data),meta:f.meta})},o.exports=h},{"../utils":32,"./GenericWorker":28}],25:[function(i,o,s){"use strict";var l=i("./GenericWorker"),u=i("../crc32");function h(){l.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}i("../utils").inherits(h,l),h.prototype.processChunk=function(f){this.streamInfo.crc32=u(f.data,this.streamInfo.crc32||0),this.push(f)},o.exports=h},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(i,o,s){"use strict";var l=i("../utils"),u=i("./GenericWorker");function h(f){u.call(this,"DataLengthProbe for "+f),this.propName=f,this.withStreamInfo(f,0)}l.inherits(h,u),h.prototype.processChunk=function(f){if(f){var m=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=m+f.data.length}u.prototype.processChunk.call(this,f)},o.exports=h},{"../utils":32,"./GenericWorker":28}],27:[function(i,o,s){"use strict";var l=i("../utils"),u=i("./GenericWorker");function h(f){u.call(this,"DataWorker");var m=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,f.then(function(g){m.dataIsReady=!0,m.data=g,m.max=g&&g.length||0,m.type=l.getTypeOf(g),m.isPaused||m._tickAndRepeat()},function(g){m.error(g)})}l.inherits(h,u),h.prototype.cleanUp=function(){u.prototype.cleanUp.call(this),this.data=null},h.prototype.resume=function(){return!!u.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,l.delay(this._tickAndRepeat,[],this)),!0)},h.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(l.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},h.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var f=null,m=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":f=this.data.substring(this.index,m);break;case"uint8array":f=this.data.subarray(this.index,m);break;case"array":case"nodebuffer":f=this.data.slice(this.index,m)}return this.index=m,this.push({data:f,meta:{percent:this.max?this.index/this.max*100:0}})},o.exports=h},{"../utils":32,"./GenericWorker":28}],28:[function(i,o,s){"use strict";function l(u){this.name=u||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}l.prototype={push:function(u){this.emit("data",u)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(u){this.emit("error",u)}return!0},error:function(u){return!this.isFinished&&(this.isPaused?this.generatedError=u:(this.isFinished=!0,this.emit("error",u),this.previous&&this.previous.error(u),this.cleanUp()),!0)},on:function(u,h){return this._listeners[u].push(h),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(u,h){if(this._listeners[u])for(var f=0;f<this._listeners[u].length;f++)this._listeners[u][f].call(this,h)},pipe:function(u){return u.registerPrevious(this)},registerPrevious:function(u){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=u.streamInfo,this.mergeStreamInfo(),this.previous=u;var h=this;return u.on("data",function(f){h.processChunk(f)}),u.on("end",function(){h.end()}),u.on("error",function(f){h.error(f)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var u=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),u=!0),this.previous&&this.previous.resume(),!u},flush:function(){},processChunk:function(u){this.push(u)},withStreamInfo:function(u,h){return this.extraStreamInfo[u]=h,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var u in this.extraStreamInfo)this.extraStreamInfo.hasOwnProperty(u)&&(this.streamInfo[u]=this.extraStreamInfo[u])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var u="Worker "+this.name;return this.previous?this.previous+" -> "+u:u}},o.exports=l},{}],29:[function(i,o,s){"use strict";var l=i("../utils"),u=i("./ConvertWorker"),h=i("./GenericWorker"),f=i("../base64"),m=i("../support"),g=i("../external"),b=null;if(m.nodestream)try{b=i("../nodejs/NodejsStreamOutputAdapter")}catch{}function k(A,S){return new g.Promise(function(_,E){var I=[],L=A._internalType,$=A._outputType,B=A._mimeType;A.on("data",function(J,q){I.push(J),S&&S(q)}).on("error",function(J){I=[],E(J)}).on("end",function(){try{_((function(J,q,le){switch(J){case"blob":return l.newBlob(l.transformTo("arraybuffer",q),le);case"base64":return f.encode(q);default:return l.transformTo(J,q)}})($,(function(J,q){var le,G=0,_e=null,xe=0;for(le=0;le<q.length;le++)xe+=q[le].length;switch(J){case"string":return q.join("");case"array":return Array.prototype.concat.apply([],q);case"uint8array":for(_e=new Uint8Array(xe),le=0;le<q.length;le++)_e.set(q[le],G),G+=q[le].length;return _e;case"nodebuffer":return Buffer.concat(q);default:throw new Error("concat : unsupported type '"+J+"'")}})(L,I),B))}catch(J){E(J)}I=[]}).resume()})}function v(A,S,_){var E=S;switch(S){case"blob":case"arraybuffer":E="uint8array";break;case"base64":E="string"}try{this._internalType=E,this._outputType=S,this._mimeType=_,l.checkSupport(E),this._worker=A.pipe(new u(E)),A.lock()}catch(I){this._worker=new h("error"),this._worker.error(I)}}v.prototype={accumulate:function(A){return k(this,A)},on:function(A,S){var _=this;return A==="data"?this._worker.on(A,function(E){S.call(_,E.data,E.meta)}):this._worker.on(A,function(){l.delay(S,arguments,_)}),this},resume:function(){return l.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(A){if(l.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new b(this,{objectMode:this._outputType!=="nodebuffer"},A)}},o.exports=v},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(i,o,s){"use strict";if(s.base64=!0,s.array=!0,s.string=!0,s.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",s.nodebuffer=typeof Buffer<"u",s.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")s.blob=!1;else{var l=new ArrayBuffer(0);try{s.blob=new Blob([l],{type:"application/zip"}).size===0}catch{try{var u=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);u.append(l),s.blob=u.getBlob("application/zip").size===0}catch{s.blob=!1}}}try{s.nodestream=!!i("readable-stream").Readable}catch{s.nodestream=!1}},{"readable-stream":16}],31:[function(i,o,s){"use strict";for(var l=i("./utils"),u=i("./support"),h=i("./nodejsUtils"),f=i("./stream/GenericWorker"),m=new Array(256),g=0;g<256;g++)m[g]=252<=g?6:248<=g?5:240<=g?4:224<=g?3:192<=g?2:1;m[254]=m[254]=1;function b(){f.call(this,"utf-8 decode"),this.leftOver=null}function k(){f.call(this,"utf-8 encode")}s.utf8encode=function(v){return u.nodebuffer?h.newBufferFrom(v,"utf-8"):(function(A){var S,_,E,I,L,$=A.length,B=0;for(I=0;I<$;I++)(64512&(_=A.charCodeAt(I)))==55296&&I+1<$&&(64512&(E=A.charCodeAt(I+1)))==56320&&(_=65536+(_-55296<<10)+(E-56320),I++),B+=_<128?1:_<2048?2:_<65536?3:4;for(S=u.uint8array?new Uint8Array(B):new Array(B),I=L=0;L<B;I++)(64512&(_=A.charCodeAt(I)))==55296&&I+1<$&&(64512&(E=A.charCodeAt(I+1)))==56320&&(_=65536+(_-55296<<10)+(E-56320),I++),_<128?S[L++]=_:(_<2048?S[L++]=192|_>>>6:(_<65536?S[L++]=224|_>>>12:(S[L++]=240|_>>>18,S[L++]=128|_>>>12&63),S[L++]=128|_>>>6&63),S[L++]=128|63&_);return S})(v)},s.utf8decode=function(v){return u.nodebuffer?l.transformTo("nodebuffer",v).toString("utf-8"):(function(A){var S,_,E,I,L=A.length,$=new Array(2*L);for(S=_=0;S<L;)if((E=A[S++])<128)$[_++]=E;else if(4<(I=m[E]))$[_++]=65533,S+=I-1;else{for(E&=I===2?31:I===3?15:7;1<I&&S<L;)E=E<<6|63&A[S++],I--;1<I?$[_++]=65533:E<65536?$[_++]=E:(E-=65536,$[_++]=55296|E>>10&1023,$[_++]=56320|1023&E)}return $.length!==_&&($.subarray?$=$.subarray(0,_):$.length=_),l.applyFromCharCode($)})(v=l.transformTo(u.uint8array?"uint8array":"array",v))},l.inherits(b,f),b.prototype.processChunk=function(v){var A=l.transformTo(u.uint8array?"uint8array":"array",v.data);if(this.leftOver&&this.leftOver.length){if(u.uint8array){var S=A;(A=new Uint8Array(S.length+this.leftOver.length)).set(this.leftOver,0),A.set(S,this.leftOver.length)}else A=this.leftOver.concat(A);this.leftOver=null}var _=(function(I,L){var $;for((L=L||I.length)>I.length&&(L=I.length),$=L-1;0<=$&&(192&I[$])==128;)$--;return $<0||$===0?L:$+m[I[$]]>L?$:L})(A),E=A;_!==A.length&&(u.uint8array?(E=A.subarray(0,_),this.leftOver=A.subarray(_,A.length)):(E=A.slice(0,_),this.leftOver=A.slice(_,A.length))),this.push({data:s.utf8decode(E),meta:v.meta})},b.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=b,l.inherits(k,f),k.prototype.processChunk=function(v){this.push({data:s.utf8encode(v.data),meta:v.meta})},s.Utf8EncodeWorker=k},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(i,o,s){"use strict";var l=i("./support"),u=i("./base64"),h=i("./nodejsUtils"),f=i("set-immediate-shim"),m=i("./external");function g(_){return _}function b(_,E){for(var I=0;I<_.length;++I)E[I]=255&_.charCodeAt(I);return E}s.newBlob=function(_,E){s.checkSupport("blob");try{return new Blob([_],{type:E})}catch{try{var I=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return I.append(_),I.getBlob(E)}catch{throw new Error("Bug : can't construct the Blob.")}}};var k={stringifyByChunk:function(_,E,I){var L=[],$=0,B=_.length;if(B<=I)return String.fromCharCode.apply(null,_);for(;$<B;)E==="array"||E==="nodebuffer"?L.push(String.fromCharCode.apply(null,_.slice($,Math.min($+I,B)))):L.push(String.fromCharCode.apply(null,_.subarray($,Math.min($+I,B)))),$+=I;return L.join("")},stringifyByChar:function(_){for(var E="",I=0;I<_.length;I++)E+=String.fromCharCode(_[I]);return E},applyCanBeUsed:{uint8array:(function(){try{return l.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return l.nodebuffer&&String.fromCharCode.apply(null,h.allocBuffer(1)).length===1}catch{return!1}})()}};function v(_){var E=65536,I=s.getTypeOf(_),L=!0;if(I==="uint8array"?L=k.applyCanBeUsed.uint8array:I==="nodebuffer"&&(L=k.applyCanBeUsed.nodebuffer),L)for(;1<E;)try{return k.stringifyByChunk(_,I,E)}catch{E=Math.floor(E/2)}return k.stringifyByChar(_)}function A(_,E){for(var I=0;I<_.length;I++)E[I]=_[I];return E}s.applyFromCharCode=v;var S={};S.string={string:g,array:function(_){return b(_,new Array(_.length))},arraybuffer:function(_){return S.string.uint8array(_).buffer},uint8array:function(_){return b(_,new Uint8Array(_.length))},nodebuffer:function(_){return b(_,h.allocBuffer(_.length))}},S.array={string:v,array:g,arraybuffer:function(_){return new Uint8Array(_).buffer},uint8array:function(_){return new Uint8Array(_)},nodebuffer:function(_){return h.newBufferFrom(_)}},S.arraybuffer={string:function(_){return v(new Uint8Array(_))},array:function(_){return A(new Uint8Array(_),new Array(_.byteLength))},arraybuffer:g,uint8array:function(_){return new Uint8Array(_)},nodebuffer:function(_){return h.newBufferFrom(new Uint8Array(_))}},S.uint8array={string:v,array:function(_){return A(_,new Array(_.length))},arraybuffer:function(_){return _.buffer},uint8array:g,nodebuffer:function(_){return h.newBufferFrom(_)}},S.nodebuffer={string:v,array:function(_){return A(_,new Array(_.length))},arraybuffer:function(_){return S.nodebuffer.uint8array(_).buffer},uint8array:function(_){return A(_,new Uint8Array(_.length))},nodebuffer:g},s.transformTo=function(_,E){return E=E||"",_?(s.checkSupport(_),S[s.getTypeOf(E)][_](E)):E},s.resolve=function(_){for(var E=_.split("/"),I=[],L=0;L<E.length;L++){var $=E[L];$==="."||$===""&&L!==0&&L!==E.length-1||($===".."?I.pop():I.push($))}return I.join("/")},s.getTypeOf=function(_){return typeof _=="string"?"string":Object.prototype.toString.call(_)==="[object Array]"?"array":l.nodebuffer&&h.isBuffer(_)?"nodebuffer":l.uint8array&&_ instanceof Uint8Array?"uint8array":l.arraybuffer&&_ instanceof ArrayBuffer?"arraybuffer":void 0},s.checkSupport=function(_){if(!l[_.toLowerCase()])throw new Error(_+" is not supported by this platform")},s.MAX_VALUE_16BITS=65535,s.MAX_VALUE_32BITS=-1,s.pretty=function(_){var E,I,L="";for(I=0;I<(_||"").length;I++)L+="\\x"+((E=_.charCodeAt(I))<16?"0":"")+E.toString(16).toUpperCase();return L},s.delay=function(_,E,I){f(function(){_.apply(I||null,E||[])})},s.inherits=function(_,E){function I(){}I.prototype=E.prototype,_.prototype=new I},s.extend=function(){var _,E,I={};for(_=0;_<arguments.length;_++)for(E in arguments[_])arguments[_].hasOwnProperty(E)&&I[E]===void 0&&(I[E]=arguments[_][E]);return I},s.prepareContent=function(_,E,I,L,$){return m.Promise.resolve(E).then(function(B){return l.blob&&(B instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(B))!==-1)&&typeof FileReader<"u"?new m.Promise(function(J,q){var le=new FileReader;le.onload=function(G){J(G.target.result)},le.onerror=function(G){q(G.target.error)},le.readAsArrayBuffer(B)}):B}).then(function(B){var J=s.getTypeOf(B);return J?(J==="arraybuffer"?B=s.transformTo("uint8array",B):J==="string"&&($?B=u.decode(B):I&&L!==!0&&(B=(function(q){return b(q,l.uint8array?new Uint8Array(q.length):new Array(q.length))})(B))),B):m.Promise.reject(new Error("Can't read the data of '"+_+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,"set-immediate-shim":54}],33:[function(i,o,s){"use strict";var l=i("./reader/readerFor"),u=i("./utils"),h=i("./signature"),f=i("./zipEntry"),m=(i("./utf8"),i("./support"));function g(b){this.files=[],this.loadOptions=b}g.prototype={checkSignature:function(b){if(!this.reader.readAndCheckSignature(b)){this.reader.index-=4;var k=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+u.pretty(k)+", expected "+u.pretty(b)+")")}},isSignature:function(b,k){var v=this.reader.index;this.reader.setIndex(b);var A=this.reader.readString(4)===k;return this.reader.setIndex(v),A},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var b=this.reader.readData(this.zipCommentLength),k=m.uint8array?"uint8array":"array",v=u.transformTo(k,b);this.zipComment=this.loadOptions.decodeFileName(v)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var b,k,v,A=this.zip64EndOfCentralSize-44;0<A;)b=this.reader.readInt(2),k=this.reader.readInt(4),v=this.reader.readData(k),this.zip64ExtensibleData[b]={id:b,length:k,value:v}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){for(var b=0,k;b<this.files.length;b++)k=this.files[b],this.reader.setIndex(k.localHeaderOffset),this.checkSignature(h.LOCAL_FILE_HEADER),k.readLocalPart(this.reader),k.handleUTF8(),k.processAttributes()},readCentralDir:function(){var b;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(h.CENTRAL_FILE_HEADER);)(b=new f({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(b);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var b=this.reader.lastIndexOfSignature(h.CENTRAL_DIRECTORY_END);if(b<0)throw this.isSignature(0,h.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(b);var k=b;if(this.checkSignature(h.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===u.MAX_VALUE_16BITS||this.diskWithCentralDirStart===u.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===u.MAX_VALUE_16BITS||this.centralDirRecords===u.MAX_VALUE_16BITS||this.centralDirSize===u.MAX_VALUE_32BITS||this.centralDirOffset===u.MAX_VALUE_32BITS){if(this.zip64=!0,(b=this.reader.lastIndexOfSignature(h.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(b),this.checkSignature(h.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,h.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(h.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(h.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var v=this.centralDirOffset+this.centralDirSize;this.zip64&&(v+=20,v+=12+this.zip64EndOfCentralSize);var A=k-v;if(0<A)this.isSignature(k,h.CENTRAL_FILE_HEADER)||(this.reader.zero=A);else if(A<0)throw new Error("Corrupted zip: missing "+Math.abs(A)+" bytes.")},prepareReader:function(b){this.reader=l(b)},load:function(b){this.prepareReader(b),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},o.exports=g},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utf8":31,"./utils":32,"./zipEntry":34}],34:[function(i,o,s){"use strict";var l=i("./reader/readerFor"),u=i("./utils"),h=i("./compressedObject"),f=i("./crc32"),m=i("./utf8"),g=i("./compressions"),b=i("./support");function k(v,A){this.options=v,this.loadOptions=A}k.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(v){var A,S;if(v.skip(22),this.fileNameLength=v.readInt(2),S=v.readInt(2),this.fileName=v.readData(this.fileNameLength),v.skip(S),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((A=(function(_){for(var E in g)if(g.hasOwnProperty(E)&&g[E].magic===_)return g[E];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+u.pretty(this.compressionMethod)+" unknown (inner file : "+u.transformTo("string",this.fileName)+")");this.decompressed=new h(this.compressedSize,this.uncompressedSize,this.crc32,A,v.readData(this.compressedSize))},readCentralPart:function(v){this.versionMadeBy=v.readInt(2),v.skip(2),this.bitFlag=v.readInt(2),this.compressionMethod=v.readString(2),this.date=v.readDate(),this.crc32=v.readInt(4),this.compressedSize=v.readInt(4),this.uncompressedSize=v.readInt(4);var A=v.readInt(2);if(this.extraFieldsLength=v.readInt(2),this.fileCommentLength=v.readInt(2),this.diskNumberStart=v.readInt(2),this.internalFileAttributes=v.readInt(2),this.externalFileAttributes=v.readInt(4),this.localHeaderOffset=v.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");v.skip(A),this.readExtraFields(v),this.parseZIP64ExtraField(v),this.fileComment=v.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var v=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),v==0&&(this.dosPermissions=63&this.externalFileAttributes),v==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(v){if(this.extraFields[1]){var A=l(this.extraFields[1].value);this.uncompressedSize===u.MAX_VALUE_32BITS&&(this.uncompressedSize=A.readInt(8)),this.compressedSize===u.MAX_VALUE_32BITS&&(this.compressedSize=A.readInt(8)),this.localHeaderOffset===u.MAX_VALUE_32BITS&&(this.localHeaderOffset=A.readInt(8)),this.diskNumberStart===u.MAX_VALUE_32BITS&&(this.diskNumberStart=A.readInt(4))}},readExtraFields:function(v){var A,S,_,E=v.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});v.index+4<E;)A=v.readInt(2),S=v.readInt(2),_=v.readData(S),this.extraFields[A]={id:A,length:S,value:_};v.setIndex(E)},handleUTF8:function(){var v=b.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=m.utf8decode(this.fileName),this.fileCommentStr=m.utf8decode(this.fileComment);else{var A=this.findExtraFieldUnicodePath();if(A!==null)this.fileNameStr=A;else{var S=u.transformTo(v,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(S)}var _=this.findExtraFieldUnicodeComment();if(_!==null)this.fileCommentStr=_;else{var E=u.transformTo(v,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(E)}}},findExtraFieldUnicodePath:function(){var v=this.extraFields[28789];if(v){var A=l(v.value);return A.readInt(1)!==1||f(this.fileName)!==A.readInt(4)?null:m.utf8decode(A.readData(v.length-5))}return null},findExtraFieldUnicodeComment:function(){var v=this.extraFields[25461];if(v){var A=l(v.value);return A.readInt(1)!==1||f(this.fileComment)!==A.readInt(4)?null:m.utf8decode(A.readData(v.length-5))}return null}},o.exports=k},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(i,o,s){"use strict";function l(A,S,_){this.name=A,this.dir=_.dir,this.date=_.date,this.comment=_.comment,this.unixPermissions=_.unixPermissions,this.dosPermissions=_.dosPermissions,this._data=S,this._dataBinary=_.binary,this.options={compression:_.compression,compressionOptions:_.compressionOptions}}var u=i("./stream/StreamHelper"),h=i("./stream/DataWorker"),f=i("./utf8"),m=i("./compressedObject"),g=i("./stream/GenericWorker");l.prototype={internalStream:function(A){var S=null,_="string";try{if(!A)throw new Error("No output type specified.");var E=(_=A.toLowerCase())==="string"||_==="text";_!=="binarystring"&&_!=="text"||(_="string"),S=this._decompressWorker();var I=!this._dataBinary;I&&!E&&(S=S.pipe(new f.Utf8EncodeWorker)),!I&&E&&(S=S.pipe(new f.Utf8DecodeWorker))}catch(L){(S=new g("error")).error(L)}return new u(S,_,"")},async:function(A,S){return this.internalStream(A).accumulate(S)},nodeStream:function(A,S){return this.internalStream(A||"nodebuffer").toNodejsStream(S)},_compressWorker:function(A,S){if(this._data instanceof m&&this._data.compression.magic===A.magic)return this._data.getCompressedWorker();var _=this._decompressWorker();return this._dataBinary||(_=_.pipe(new f.Utf8EncodeWorker)),m.createWorkerFrom(_,A,S)},_decompressWorker:function(){return this._data instanceof m?this._data.getContentWorker():this._data instanceof g?this._data:new h(this._data)}};for(var b=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],k=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},v=0;v<b.length;v++)l.prototype[b[v]]=k;o.exports=l},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(i,o,s){(function(l){"use strict";var u,h,f=l.MutationObserver||l.WebKitMutationObserver;if(f){var m=0,g=new f(A),b=l.document.createTextNode("");g.observe(b,{characterData:!0}),u=function(){b.data=m=++m%2}}else if(l.setImmediate||l.MessageChannel===void 0)u="document"in l&&"onreadystatechange"in l.document.createElement("script")?function(){var S=l.document.createElement("script");S.onreadystatechange=function(){A(),S.onreadystatechange=null,S.parentNode.removeChild(S),S=null},l.document.documentElement.appendChild(S)}:function(){setTimeout(A,0)};else{var k=new l.MessageChannel;k.port1.onmessage=A,u=function(){k.port2.postMessage(0)}}var v=[];function A(){var S,_;h=!0;for(var E=v.length;E;){for(_=v,v=[],S=-1;++S<E;)_[S]();E=v.length}h=!1}o.exports=function(S){v.push(S)!==1||h||u()}}).call(this,typeof global<"u"?global:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(i,o,s){"use strict";var l=i("immediate");function u(){}var h={},f=["REJECTED"],m=["FULFILLED"],g=["PENDING"];function b(E){if(typeof E!="function")throw new TypeError("resolver must be a function");this.state=g,this.queue=[],this.outcome=void 0,E!==u&&S(this,E)}function k(E,I,L){this.promise=E,typeof I=="function"&&(this.onFulfilled=I,this.callFulfilled=this.otherCallFulfilled),typeof L=="function"&&(this.onRejected=L,this.callRejected=this.otherCallRejected)}function v(E,I,L){l(function(){var $;try{$=I(L)}catch(B){return h.reject(E,B)}$===E?h.reject(E,new TypeError("Cannot resolve promise with itself")):h.resolve(E,$)})}function A(E){var I=E&&E.then;if(E&&(typeof E=="object"||typeof E=="function")&&typeof I=="function")return function(){I.apply(E,arguments)}}function S(E,I){var L=!1;function $(q){L||(L=!0,h.reject(E,q))}function B(q){L||(L=!0,h.resolve(E,q))}var J=_(function(){I(B,$)});J.status==="error"&&$(J.value)}function _(E,I){var L={};try{L.value=E(I),L.status="success"}catch($){L.status="error",L.value=$}return L}(o.exports=b).prototype.finally=function(E){if(typeof E!="function")return this;var I=this.constructor;return this.then(function(L){return I.resolve(E()).then(function(){return L})},function(L){return I.resolve(E()).then(function(){throw L})})},b.prototype.catch=function(E){return this.then(null,E)},b.prototype.then=function(E,I){if(typeof E!="function"&&this.state===m||typeof I!="function"&&this.state===f)return this;var L=new this.constructor(u);return this.state!==g?v(L,this.state===m?E:I,this.outcome):this.queue.push(new k(L,E,I)),L},k.prototype.callFulfilled=function(E){h.resolve(this.promise,E)},k.prototype.otherCallFulfilled=function(E){v(this.promise,this.onFulfilled,E)},k.prototype.callRejected=function(E){h.reject(this.promise,E)},k.prototype.otherCallRejected=function(E){v(this.promise,this.onRejected,E)},h.resolve=function(E,I){var L=_(A,I);if(L.status==="error")return h.reject(E,L.value);var $=L.value;if($)S(E,$);else{E.state=m,E.outcome=I;for(var B=-1,J=E.queue.length;++B<J;)E.queue[B].callFulfilled(I)}return E},h.reject=function(E,I){E.state=f,E.outcome=I;for(var L=-1,$=E.queue.length;++L<$;)E.queue[L].callRejected(I);return E},b.resolve=function(E){return E instanceof this?E:h.resolve(new this(u),E)},b.reject=function(E){var I=new this(u);return h.reject(I,E)},b.all=function(E){var I=this;if(Object.prototype.toString.call(E)!=="[object Array]")return this.reject(new TypeError("must be an array"));var L=E.length,$=!1;if(!L)return this.resolve([]);for(var B=new Array(L),J=0,q=-1,le=new this(u);++q<L;)G(E[q],q);return le;function G(_e,xe){I.resolve(_e).then(function(P){B[xe]=P,++J!==L||$||($=!0,h.resolve(le,B))},function(P){$||($=!0,h.reject(le,P))})}},b.race=function(E){var I=this;if(Object.prototype.toString.call(E)!=="[object Array]")return this.reject(new TypeError("must be an array"));var L=E.length,$=!1;if(!L)return this.resolve([]);for(var B=-1,J=new this(u);++B<L;)q=E[B],I.resolve(q).then(function(le){$||($=!0,h.resolve(J,le))},function(le){$||($=!0,h.reject(J,le))});var q;return J}},{immediate:36}],38:[function(i,o,s){"use strict";var l={};(0,i("./lib/utils/common").assign)(l,i("./lib/deflate"),i("./lib/inflate"),i("./lib/zlib/constants")),o.exports=l},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(i,o,s){"use strict";var l=i("./zlib/deflate"),u=i("./utils/common"),h=i("./utils/strings"),f=i("./zlib/messages"),m=i("./zlib/zstream"),g=Object.prototype.toString,b=0,k=-1,v=0,A=8;function S(E){if(!(this instanceof S))return new S(E);this.options=u.assign({level:k,method:A,chunkSize:16384,windowBits:15,memLevel:8,strategy:v,to:""},E||{});var I=this.options;I.raw&&0<I.windowBits?I.windowBits=-I.windowBits:I.gzip&&0<I.windowBits&&I.windowBits<16&&(I.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new m,this.strm.avail_out=0;var L=l.deflateInit2(this.strm,I.level,I.method,I.windowBits,I.memLevel,I.strategy);if(L!==b)throw new Error(f[L]);if(I.header&&l.deflateSetHeader(this.strm,I.header),I.dictionary){var $=typeof I.dictionary=="string"?h.string2buf(I.dictionary):g.call(I.dictionary)==="[object ArrayBuffer]"?new Uint8Array(I.dictionary):I.dictionary;if((L=l.deflateSetDictionary(this.strm,$))!==b)throw new Error(f[L]);this._dict_set=!0}}function _(E,I){var L=new S(I);if(L.push(E,!0),L.err)throw L.msg||f[L.err];return L.result}S.prototype.push=function(E,I){var L,$,B=this.strm,J=this.options.chunkSize;if(this.ended)return!1;$=I===~~I?I:I===!0?4:0,typeof E=="string"?B.input=h.string2buf(E):g.call(E)==="[object ArrayBuffer]"?B.input=new Uint8Array(E):B.input=E,B.next_in=0,B.avail_in=B.input.length;do{if(B.avail_out===0&&(B.output=new u.Buf8(J),B.next_out=0,B.avail_out=J),(L=l.deflate(B,$))!==1&&L!==b)return this.onEnd(L),!(this.ended=!0);B.avail_out!==0&&(B.avail_in!==0||$!==4&&$!==2)||(this.options.to==="string"?this.onData(h.buf2binstring(u.shrinkBuf(B.output,B.next_out))):this.onData(u.shrinkBuf(B.output,B.next_out)))}while((0<B.avail_in||B.avail_out===0)&&L!==1);return $===4?(L=l.deflateEnd(this.strm),this.onEnd(L),this.ended=!0,L===b):$!==2||(this.onEnd(b),!(B.avail_out=0))},S.prototype.onData=function(E){this.chunks.push(E)},S.prototype.onEnd=function(E){E===b&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=u.flattenChunks(this.chunks)),this.chunks=[],this.err=E,this.msg=this.strm.msg},s.Deflate=S,s.deflate=_,s.deflateRaw=function(E,I){return(I=I||{}).raw=!0,_(E,I)},s.gzip=function(E,I){return(I=I||{}).gzip=!0,_(E,I)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(i,o,s){"use strict";var l=i("./zlib/inflate"),u=i("./utils/common"),h=i("./utils/strings"),f=i("./zlib/constants"),m=i("./zlib/messages"),g=i("./zlib/zstream"),b=i("./zlib/gzheader"),k=Object.prototype.toString;function v(S){if(!(this instanceof v))return new v(S);this.options=u.assign({chunkSize:16384,windowBits:0,to:""},S||{});var _=this.options;_.raw&&0<=_.windowBits&&_.windowBits<16&&(_.windowBits=-_.windowBits,_.windowBits===0&&(_.windowBits=-15)),!(0<=_.windowBits&&_.windowBits<16)||S&&S.windowBits||(_.windowBits+=32),15<_.windowBits&&_.windowBits<48&&(15&_.windowBits)==0&&(_.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new g,this.strm.avail_out=0;var E=l.inflateInit2(this.strm,_.windowBits);if(E!==f.Z_OK)throw new Error(m[E]);this.header=new b,l.inflateGetHeader(this.strm,this.header)}function A(S,_){var E=new v(_);if(E.push(S,!0),E.err)throw E.msg||m[E.err];return E.result}v.prototype.push=function(S,_){var E,I,L,$,B,J,q=this.strm,le=this.options.chunkSize,G=this.options.dictionary,_e=!1;if(this.ended)return!1;I=_===~~_?_:_===!0?f.Z_FINISH:f.Z_NO_FLUSH,typeof S=="string"?q.input=h.binstring2buf(S):k.call(S)==="[object ArrayBuffer]"?q.input=new Uint8Array(S):q.input=S,q.next_in=0,q.avail_in=q.input.length;do{if(q.avail_out===0&&(q.output=new u.Buf8(le),q.next_out=0,q.avail_out=le),(E=l.inflate(q,f.Z_NO_FLUSH))===f.Z_NEED_DICT&&G&&(J=typeof G=="string"?h.string2buf(G):k.call(G)==="[object ArrayBuffer]"?new Uint8Array(G):G,E=l.inflateSetDictionary(this.strm,J)),E===f.Z_BUF_ERROR&&_e===!0&&(E=f.Z_OK,_e=!1),E!==f.Z_STREAM_END&&E!==f.Z_OK)return this.onEnd(E),!(this.ended=!0);q.next_out&&(q.avail_out!==0&&E!==f.Z_STREAM_END&&(q.avail_in!==0||I!==f.Z_FINISH&&I!==f.Z_SYNC_FLUSH)||(this.options.to==="string"?(L=h.utf8border(q.output,q.next_out),$=q.next_out-L,B=h.buf2string(q.output,L),q.next_out=$,q.avail_out=le-$,$&&u.arraySet(q.output,q.output,L,$,0),this.onData(B)):this.onData(u.shrinkBuf(q.output,q.next_out)))),q.avail_in===0&&q.avail_out===0&&(_e=!0)}while((0<q.avail_in||q.avail_out===0)&&E!==f.Z_STREAM_END);return E===f.Z_STREAM_END&&(I=f.Z_FINISH),I===f.Z_FINISH?(E=l.inflateEnd(this.strm),this.onEnd(E),this.ended=!0,E===f.Z_OK):I!==f.Z_SYNC_FLUSH||(this.onEnd(f.Z_OK),!(q.avail_out=0))},v.prototype.onData=function(S){this.chunks.push(S)},v.prototype.onEnd=function(S){S===f.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=u.flattenChunks(this.chunks)),this.chunks=[],this.err=S,this.msg=this.strm.msg},s.Inflate=v,s.inflate=A,s.inflateRaw=function(S,_){return(_=_||{}).raw=!0,A(S,_)},s.ungzip=A},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(i,o,s){"use strict";var l=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";s.assign=function(f){for(var m=Array.prototype.slice.call(arguments,1);m.length;){var g=m.shift();if(g){if(typeof g!="object")throw new TypeError(g+"must be non-object");for(var b in g)g.hasOwnProperty(b)&&(f[b]=g[b])}}return f},s.shrinkBuf=function(f,m){return f.length===m?f:f.subarray?f.subarray(0,m):(f.length=m,f)};var u={arraySet:function(f,m,g,b,k){if(m.subarray&&f.subarray)f.set(m.subarray(g,g+b),k);else for(var v=0;v<b;v++)f[k+v]=m[g+v]},flattenChunks:function(f){for(var m=b=0,g=f.length,b,k,v,A;m<g;m++)b+=f[m].length;for(A=new Uint8Array(b),m=k=0,g=f.length;m<g;m++)v=f[m],A.set(v,k),k+=v.length;return A}},h={arraySet:function(f,m,g,b,k){for(var v=0;v<b;v++)f[k+v]=m[g+v]},flattenChunks:function(f){return[].concat.apply([],f)}};s.setTyped=function(f){f?(s.Buf8=Uint8Array,s.Buf16=Uint16Array,s.Buf32=Int32Array,s.assign(s,u)):(s.Buf8=Array,s.Buf16=Array,s.Buf32=Array,s.assign(s,h))},s.setTyped(l)},{}],42:[function(i,o,s){"use strict";var l=i("./common"),u=!0,h=!0;try{String.fromCharCode.apply(null,[0])}catch{u=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{h=!1}for(var f=new l.Buf8(256),m=0;m<256;m++)f[m]=252<=m?6:248<=m?5:240<=m?4:224<=m?3:192<=m?2:1;function g(b,k){if(k<65537&&(b.subarray&&h||!b.subarray&&u))return String.fromCharCode.apply(null,l.shrinkBuf(b,k));for(var v="",A=0;A<k;A++)v+=String.fromCharCode(b[A]);return v}f[254]=f[254]=1,s.string2buf=function(b){var k,v,A,S,_,E=b.length,I=0;for(S=0;S<E;S++)(64512&(v=b.charCodeAt(S)))==55296&&S+1<E&&(64512&(A=b.charCodeAt(S+1)))==56320&&(v=65536+(v-55296<<10)+(A-56320),S++),I+=v<128?1:v<2048?2:v<65536?3:4;for(k=new l.Buf8(I),S=_=0;_<I;S++)(64512&(v=b.charCodeAt(S)))==55296&&S+1<E&&(64512&(A=b.charCodeAt(S+1)))==56320&&(v=65536+(v-55296<<10)+(A-56320),S++),v<128?k[_++]=v:(v<2048?k[_++]=192|v>>>6:(v<65536?k[_++]=224|v>>>12:(k[_++]=240|v>>>18,k[_++]=128|v>>>12&63),k[_++]=128|v>>>6&63),k[_++]=128|63&v);return k},s.buf2binstring=function(b){return g(b,b.length)},s.binstring2buf=function(b){for(var k=new l.Buf8(b.length),v=0,A=k.length;v<A;v++)k[v]=b.charCodeAt(v);return k},s.buf2string=function(b,k){var v,A,S,_,E=k||b.length,I=new Array(2*E);for(v=A=0;v<E;)if((S=b[v++])<128)I[A++]=S;else if(4<(_=f[S]))I[A++]=65533,v+=_-1;else{for(S&=_===2?31:_===3?15:7;1<_&&v<E;)S=S<<6|63&b[v++],_--;1<_?I[A++]=65533:S<65536?I[A++]=S:(S-=65536,I[A++]=55296|S>>10&1023,I[A++]=56320|1023&S)}return g(I,A)},s.utf8border=function(b,k){var v;for((k=k||b.length)>b.length&&(k=b.length),v=k-1;0<=v&&(192&b[v])==128;)v--;return v<0||v===0?k:v+f[b[v]]>k?v:k}},{"./common":41}],43:[function(i,o,s){"use strict";o.exports=function(l,u,h,f){for(var m=65535&l|0,g=l>>>16&65535|0,b=0;h!==0;){for(h-=b=2e3<h?2e3:h;g=g+(m=m+u[f++]|0)|0,--b;);m%=65521,g%=65521}return m|g<<16|0}},{}],44:[function(i,o,s){"use strict";o.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(i,o,s){"use strict";var l=(function(){for(var u,h=[],f=0;f<256;f++){u=f;for(var m=0;m<8;m++)u=1&u?3988292384^u>>>1:u>>>1;h[f]=u}return h})();o.exports=function(u,h,f,m){var g=l,b=m+f;u^=-1;for(var k=m;k<b;k++)u=u>>>8^g[255&(u^h[k])];return-1^u}},{}],46:[function(i,o,s){"use strict";var l,u=i("../utils/common"),h=i("./trees"),f=i("./adler32"),m=i("./crc32"),g=i("./messages"),b=0,k=4,v=0,A=-2,S=-1,_=4,E=2,I=8,L=9,$=286,B=30,J=19,q=2*$+1,le=15,G=3,_e=258,xe=_e+G+1,P=42,ee=113,x=1,ne=2,De=3,de=4;function Be(w,ie){return w.msg=g[ie],ie}function ue(w){return(w<<1)-(4<w?9:0)}function Me(w){for(var ie=w.length;0<=--ie;)w[ie]=0}function j(w){var ie=w.state,Z=ie.pending;Z>w.avail_out&&(Z=w.avail_out),Z!==0&&(u.arraySet(w.output,ie.pending_buf,ie.pending_out,Z,w.next_out),w.next_out+=Z,ie.pending_out+=Z,w.total_out+=Z,w.avail_out-=Z,ie.pending-=Z,ie.pending===0&&(ie.pending_out=0))}function V(w,ie){h._tr_flush_block(w,0<=w.block_start?w.block_start:-1,w.strstart-w.block_start,ie),w.block_start=w.strstart,j(w.strm)}function we(w,ie){w.pending_buf[w.pending++]=ie}function be(w,ie){w.pending_buf[w.pending++]=ie>>>8&255,w.pending_buf[w.pending++]=255&ie}function ge(w,ie){var Z,T,O=w.max_chain_length,N=w.strstart,se=w.prev_length,ce=w.nice_match,U=w.strstart>w.w_size-xe?w.strstart-(w.w_size-xe):0,fe=w.window,ve=w.w_mask,pe=w.prev,Oe=w.strstart+_e,nt=fe[N+se-1],Je=fe[N+se];w.prev_length>=w.good_match&&(O>>=2),ce>w.lookahead&&(ce=w.lookahead);do if(fe[(Z=ie)+se]===Je&&fe[Z+se-1]===nt&&fe[Z]===fe[N]&&fe[++Z]===fe[N+1]){N+=2,Z++;do;while(fe[++N]===fe[++Z]&&fe[++N]===fe[++Z]&&fe[++N]===fe[++Z]&&fe[++N]===fe[++Z]&&fe[++N]===fe[++Z]&&fe[++N]===fe[++Z]&&fe[++N]===fe[++Z]&&fe[++N]===fe[++Z]&&N<Oe);if(T=_e-(Oe-N),N=Oe-_e,se<T){if(w.match_start=ie,ce<=(se=T))break;nt=fe[N+se-1],Je=fe[N+se]}}while((ie=pe[ie&ve])>U&&--O!=0);return se<=w.lookahead?se:w.lookahead}function wt(w){var ie,Z,T,O,N,se,ce,U,fe,ve,pe=w.w_size;do{if(O=w.window_size-w.lookahead-w.strstart,w.strstart>=pe+(pe-xe)){for(u.arraySet(w.window,w.window,pe,pe,0),w.match_start-=pe,w.strstart-=pe,w.block_start-=pe,ie=Z=w.hash_size;T=w.head[--ie],w.head[ie]=pe<=T?T-pe:0,--Z;);for(ie=Z=pe;T=w.prev[--ie],w.prev[ie]=pe<=T?T-pe:0,--Z;);O+=pe}if(w.strm.avail_in===0)break;if(se=w.strm,ce=w.window,U=w.strstart+w.lookahead,fe=O,ve=void 0,ve=se.avail_in,fe<ve&&(ve=fe),Z=ve===0?0:(se.avail_in-=ve,u.arraySet(ce,se.input,se.next_in,ve,U),se.state.wrap===1?se.adler=f(se.adler,ce,ve,U):se.state.wrap===2&&(se.adler=m(se.adler,ce,ve,U)),se.next_in+=ve,se.total_in+=ve,ve),w.lookahead+=Z,w.lookahead+w.insert>=G)for(N=w.strstart-w.insert,w.ins_h=w.window[N],w.ins_h=(w.ins_h<<w.hash_shift^w.window[N+1])&w.hash_mask;w.insert&&(w.ins_h=(w.ins_h<<w.hash_shift^w.window[N+G-1])&w.hash_mask,w.prev[N&w.w_mask]=w.head[w.ins_h],w.head[w.ins_h]=N,N++,w.insert--,!(w.lookahead+w.insert<G)););}while(w.lookahead<xe&&w.strm.avail_in!==0)}function gt(w,ie){for(var Z,T;;){if(w.lookahead<xe){if(wt(w),w.lookahead<xe&&ie===b)return x;if(w.lookahead===0)break}if(Z=0,w.lookahead>=G&&(w.ins_h=(w.ins_h<<w.hash_shift^w.window[w.strstart+G-1])&w.hash_mask,Z=w.prev[w.strstart&w.w_mask]=w.head[w.ins_h],w.head[w.ins_h]=w.strstart),Z!==0&&w.strstart-Z<=w.w_size-xe&&(w.match_length=ge(w,Z)),w.match_length>=G)if(T=h._tr_tally(w,w.strstart-w.match_start,w.match_length-G),w.lookahead-=w.match_length,w.match_length<=w.max_lazy_match&&w.lookahead>=G){for(w.match_length--;w.strstart++,w.ins_h=(w.ins_h<<w.hash_shift^w.window[w.strstart+G-1])&w.hash_mask,Z=w.prev[w.strstart&w.w_mask]=w.head[w.ins_h],w.head[w.ins_h]=w.strstart,--w.match_length!=0;);w.strstart++}else w.strstart+=w.match_length,w.match_length=0,w.ins_h=w.window[w.strstart],w.ins_h=(w.ins_h<<w.hash_shift^w.window[w.strstart+1])&w.hash_mask;else T=h._tr_tally(w,0,w.window[w.strstart]),w.lookahead--,w.strstart++;if(T&&(V(w,!1),w.strm.avail_out===0))return x}return w.insert=w.strstart<G-1?w.strstart:G-1,ie===k?(V(w,!0),w.strm.avail_out===0?De:de):w.last_lit&&(V(w,!1),w.strm.avail_out===0)?x:ne}function qe(w,ie){for(var Z,T,O;;){if(w.lookahead<xe){if(wt(w),w.lookahead<xe&&ie===b)return x;if(w.lookahead===0)break}if(Z=0,w.lookahead>=G&&(w.ins_h=(w.ins_h<<w.hash_shift^w.window[w.strstart+G-1])&w.hash_mask,Z=w.prev[w.strstart&w.w_mask]=w.head[w.ins_h],w.head[w.ins_h]=w.strstart),w.prev_length=w.match_length,w.prev_match=w.match_start,w.match_length=G-1,Z!==0&&w.prev_length<w.max_lazy_match&&w.strstart-Z<=w.w_size-xe&&(w.match_length=ge(w,Z),w.match_length<=5&&(w.strategy===1||w.match_length===G&&4096<w.strstart-w.match_start)&&(w.match_length=G-1)),w.prev_length>=G&&w.match_length<=w.prev_length){for(O=w.strstart+w.lookahead-G,T=h._tr_tally(w,w.strstart-1-w.prev_match,w.prev_length-G),w.lookahead-=w.prev_length-1,w.prev_length-=2;++w.strstart<=O&&(w.ins_h=(w.ins_h<<w.hash_shift^w.window[w.strstart+G-1])&w.hash_mask,Z=w.prev[w.strstart&w.w_mask]=w.head[w.ins_h],w.head[w.ins_h]=w.strstart),--w.prev_length!=0;);if(w.match_available=0,w.match_length=G-1,w.strstart++,T&&(V(w,!1),w.strm.avail_out===0))return x}else if(w.match_available){if((T=h._tr_tally(w,0,w.window[w.strstart-1]))&&V(w,!1),w.strstart++,w.lookahead--,w.strm.avail_out===0)return x}else w.match_available=1,w.strstart++,w.lookahead--}return w.match_available&&(T=h._tr_tally(w,0,w.window[w.strstart-1]),w.match_available=0),w.insert=w.strstart<G-1?w.strstart:G-1,ie===k?(V(w,!0),w.strm.avail_out===0?De:de):w.last_lit&&(V(w,!1),w.strm.avail_out===0)?x:ne}function rt(w,ie,Z,T,O){this.good_length=w,this.max_lazy=ie,this.nice_length=Z,this.max_chain=T,this.func=O}function Et(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=I,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new u.Buf16(2*q),this.dyn_dtree=new u.Buf16(2*(2*B+1)),this.bl_tree=new u.Buf16(2*(2*J+1)),Me(this.dyn_ltree),Me(this.dyn_dtree),Me(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new u.Buf16(le+1),this.heap=new u.Buf16(2*$+1),Me(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new u.Buf16(2*$+1),Me(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function ut(w){var ie;return w&&w.state?(w.total_in=w.total_out=0,w.data_type=E,(ie=w.state).pending=0,ie.pending_out=0,ie.wrap<0&&(ie.wrap=-ie.wrap),ie.status=ie.wrap?P:ee,w.adler=ie.wrap===2?0:1,ie.last_flush=b,h._tr_init(ie),v):Be(w,A)}function zr(w){var ie=ut(w);return ie===v&&(function(Z){Z.window_size=2*Z.w_size,Me(Z.head),Z.max_lazy_match=l[Z.level].max_lazy,Z.good_match=l[Z.level].good_length,Z.nice_match=l[Z.level].nice_length,Z.max_chain_length=l[Z.level].max_chain,Z.strstart=0,Z.block_start=0,Z.lookahead=0,Z.insert=0,Z.match_length=Z.prev_length=G-1,Z.match_available=0,Z.ins_h=0})(w.state),ie}function Xt(w,ie,Z,T,O,N){if(!w)return A;var se=1;if(ie===S&&(ie=6),T<0?(se=0,T=-T):15<T&&(se=2,T-=16),O<1||L<O||Z!==I||T<8||15<T||ie<0||9<ie||N<0||_<N)return Be(w,A);T===8&&(T=9);var ce=new Et;return(w.state=ce).strm=w,ce.wrap=se,ce.gzhead=null,ce.w_bits=T,ce.w_size=1<<ce.w_bits,ce.w_mask=ce.w_size-1,ce.hash_bits=O+7,ce.hash_size=1<<ce.hash_bits,ce.hash_mask=ce.hash_size-1,ce.hash_shift=~~((ce.hash_bits+G-1)/G),ce.window=new u.Buf8(2*ce.w_size),ce.head=new u.Buf16(ce.hash_size),ce.prev=new u.Buf16(ce.w_size),ce.lit_bufsize=1<<O+6,ce.pending_buf_size=4*ce.lit_bufsize,ce.pending_buf=new u.Buf8(ce.pending_buf_size),ce.d_buf=1*ce.lit_bufsize,ce.l_buf=3*ce.lit_bufsize,ce.level=ie,ce.strategy=N,ce.method=Z,zr(w)}l=[new rt(0,0,0,0,function(w,ie){var Z=65535;for(Z>w.pending_buf_size-5&&(Z=w.pending_buf_size-5);;){if(w.lookahead<=1){if(wt(w),w.lookahead===0&&ie===b)return x;if(w.lookahead===0)break}w.strstart+=w.lookahead,w.lookahead=0;var T=w.block_start+Z;if((w.strstart===0||w.strstart>=T)&&(w.lookahead=w.strstart-T,w.strstart=T,V(w,!1),w.strm.avail_out===0)||w.strstart-w.block_start>=w.w_size-xe&&(V(w,!1),w.strm.avail_out===0))return x}return w.insert=0,ie===k?(V(w,!0),w.strm.avail_out===0?De:de):(w.strstart>w.block_start&&(V(w,!1),w.strm.avail_out),x)}),new rt(4,4,8,4,gt),new rt(4,5,16,8,gt),new rt(4,6,32,32,gt),new rt(4,4,16,16,qe),new rt(8,16,32,32,qe),new rt(8,16,128,128,qe),new rt(8,32,128,256,qe),new rt(32,128,258,1024,qe),new rt(32,258,258,4096,qe)],s.deflateInit=function(w,ie){return Xt(w,ie,I,15,8,0)},s.deflateInit2=Xt,s.deflateReset=zr,s.deflateResetKeep=ut,s.deflateSetHeader=function(w,ie){return w&&w.state?w.state.wrap!==2?A:(w.state.gzhead=ie,v):A},s.deflate=function(w,ie){var Z,T,O,N;if(!w||!w.state||5<ie||ie<0)return w?Be(w,A):A;if(T=w.state,!w.output||!w.input&&w.avail_in!==0||T.status===666&&ie!==k)return Be(w,w.avail_out===0?-5:A);if(T.strm=w,Z=T.last_flush,T.last_flush=ie,T.status===P)if(T.wrap===2)w.adler=0,we(T,31),we(T,139),we(T,8),T.gzhead?(we(T,(T.gzhead.text?1:0)+(T.gzhead.hcrc?2:0)+(T.gzhead.extra?4:0)+(T.gzhead.name?8:0)+(T.gzhead.comment?16:0)),we(T,255&T.gzhead.time),we(T,T.gzhead.time>>8&255),we(T,T.gzhead.time>>16&255),we(T,T.gzhead.time>>24&255),we(T,T.level===9?2:2<=T.strategy||T.level<2?4:0),we(T,255&T.gzhead.os),T.gzhead.extra&&T.gzhead.extra.length&&(we(T,255&T.gzhead.extra.length),we(T,T.gzhead.extra.length>>8&255)),T.gzhead.hcrc&&(w.adler=m(w.adler,T.pending_buf,T.pending,0)),T.gzindex=0,T.status=69):(we(T,0),we(T,0),we(T,0),we(T,0),we(T,0),we(T,T.level===9?2:2<=T.strategy||T.level<2?4:0),we(T,3),T.status=ee);else{var se=I+(T.w_bits-8<<4)<<8;se|=(2<=T.strategy||T.level<2?0:T.level<6?1:T.level===6?2:3)<<6,T.strstart!==0&&(se|=32),se+=31-se%31,T.status=ee,be(T,se),T.strstart!==0&&(be(T,w.adler>>>16),be(T,65535&w.adler)),w.adler=1}if(T.status===69)if(T.gzhead.extra){for(O=T.pending;T.gzindex<(65535&T.gzhead.extra.length)&&(T.pending!==T.pending_buf_size||(T.gzhead.hcrc&&T.pending>O&&(w.adler=m(w.adler,T.pending_buf,T.pending-O,O)),j(w),O=T.pending,T.pending!==T.pending_buf_size));)we(T,255&T.gzhead.extra[T.gzindex]),T.gzindex++;T.gzhead.hcrc&&T.pending>O&&(w.adler=m(w.adler,T.pending_buf,T.pending-O,O)),T.gzindex===T.gzhead.extra.length&&(T.gzindex=0,T.status=73)}else T.status=73;if(T.status===73)if(T.gzhead.name){O=T.pending;do{if(T.pending===T.pending_buf_size&&(T.gzhead.hcrc&&T.pending>O&&(w.adler=m(w.adler,T.pending_buf,T.pending-O,O)),j(w),O=T.pending,T.pending===T.pending_buf_size)){N=1;break}N=T.gzindex<T.gzhead.name.length?255&T.gzhead.name.charCodeAt(T.gzindex++):0,we(T,N)}while(N!==0);T.gzhead.hcrc&&T.pending>O&&(w.adler=m(w.adler,T.pending_buf,T.pending-O,O)),N===0&&(T.gzindex=0,T.status=91)}else T.status=91;if(T.status===91)if(T.gzhead.comment){O=T.pending;do{if(T.pending===T.pending_buf_size&&(T.gzhead.hcrc&&T.pending>O&&(w.adler=m(w.adler,T.pending_buf,T.pending-O,O)),j(w),O=T.pending,T.pending===T.pending_buf_size)){N=1;break}N=T.gzindex<T.gzhead.comment.length?255&T.gzhead.comment.charCodeAt(T.gzindex++):0,we(T,N)}while(N!==0);T.gzhead.hcrc&&T.pending>O&&(w.adler=m(w.adler,T.pending_buf,T.pending-O,O)),N===0&&(T.status=103)}else T.status=103;if(T.status===103&&(T.gzhead.hcrc?(T.pending+2>T.pending_buf_size&&j(w),T.pending+2<=T.pending_buf_size&&(we(T,255&w.adler),we(T,w.adler>>8&255),w.adler=0,T.status=ee)):T.status=ee),T.pending!==0){if(j(w),w.avail_out===0)return T.last_flush=-1,v}else if(w.avail_in===0&&ue(ie)<=ue(Z)&&ie!==k)return Be(w,-5);if(T.status===666&&w.avail_in!==0)return Be(w,-5);if(w.avail_in!==0||T.lookahead!==0||ie!==b&&T.status!==666){var ce=T.strategy===2?(function(U,fe){for(var ve;;){if(U.lookahead===0&&(wt(U),U.lookahead===0)){if(fe===b)return x;break}if(U.match_length=0,ve=h._tr_tally(U,0,U.window[U.strstart]),U.lookahead--,U.strstart++,ve&&(V(U,!1),U.strm.avail_out===0))return x}return U.insert=0,fe===k?(V(U,!0),U.strm.avail_out===0?De:de):U.last_lit&&(V(U,!1),U.strm.avail_out===0)?x:ne})(T,ie):T.strategy===3?(function(U,fe){for(var ve,pe,Oe,nt,Je=U.window;;){if(U.lookahead<=_e){if(wt(U),U.lookahead<=_e&&fe===b)return x;if(U.lookahead===0)break}if(U.match_length=0,U.lookahead>=G&&0<U.strstart&&(pe=Je[Oe=U.strstart-1])===Je[++Oe]&&pe===Je[++Oe]&&pe===Je[++Oe]){nt=U.strstart+_e;do;while(pe===Je[++Oe]&&pe===Je[++Oe]&&pe===Je[++Oe]&&pe===Je[++Oe]&&pe===Je[++Oe]&&pe===Je[++Oe]&&pe===Je[++Oe]&&pe===Je[++Oe]&&Oe<nt);U.match_length=_e-(nt-Oe),U.match_length>U.lookahead&&(U.match_length=U.lookahead)}if(U.match_length>=G?(ve=h._tr_tally(U,1,U.match_length-G),U.lookahead-=U.match_length,U.strstart+=U.match_length,U.match_length=0):(ve=h._tr_tally(U,0,U.window[U.strstart]),U.lookahead--,U.strstart++),ve&&(V(U,!1),U.strm.avail_out===0))return x}return U.insert=0,fe===k?(V(U,!0),U.strm.avail_out===0?De:de):U.last_lit&&(V(U,!1),U.strm.avail_out===0)?x:ne})(T,ie):l[T.level].func(T,ie);if(ce!==De&&ce!==de||(T.status=666),ce===x||ce===De)return w.avail_out===0&&(T.last_flush=-1),v;if(ce===ne&&(ie===1?h._tr_align(T):ie!==5&&(h._tr_stored_block(T,0,0,!1),ie===3&&(Me(T.head),T.lookahead===0&&(T.strstart=0,T.block_start=0,T.insert=0))),j(w),w.avail_out===0))return T.last_flush=-1,v}return ie!==k?v:T.wrap<=0?1:(T.wrap===2?(we(T,255&w.adler),we(T,w.adler>>8&255),we(T,w.adler>>16&255),we(T,w.adler>>24&255),we(T,255&w.total_in),we(T,w.total_in>>8&255),we(T,w.total_in>>16&255),we(T,w.total_in>>24&255)):(be(T,w.adler>>>16),be(T,65535&w.adler)),j(w),0<T.wrap&&(T.wrap=-T.wrap),T.pending!==0?v:1)},s.deflateEnd=function(w){var ie;return w&&w.state?(ie=w.state.status)!==P&&ie!==69&&ie!==73&&ie!==91&&ie!==103&&ie!==ee&&ie!==666?Be(w,A):(w.state=null,ie===ee?Be(w,-3):v):A},s.deflateSetDictionary=function(w,ie){var Z,T,O,N,se,ce,U,fe,ve=ie.length;if(!w||!w.state||(N=(Z=w.state).wrap)===2||N===1&&Z.status!==P||Z.lookahead)return A;for(N===1&&(w.adler=f(w.adler,ie,ve,0)),Z.wrap=0,ve>=Z.w_size&&(N===0&&(Me(Z.head),Z.strstart=0,Z.block_start=0,Z.insert=0),fe=new u.Buf8(Z.w_size),u.arraySet(fe,ie,ve-Z.w_size,Z.w_size,0),ie=fe,ve=Z.w_size),se=w.avail_in,ce=w.next_in,U=w.input,w.avail_in=ve,w.next_in=0,w.input=ie,wt(Z);Z.lookahead>=G;){for(T=Z.strstart,O=Z.lookahead-(G-1);Z.ins_h=(Z.ins_h<<Z.hash_shift^Z.window[T+G-1])&Z.hash_mask,Z.prev[T&Z.w_mask]=Z.head[Z.ins_h],Z.head[Z.ins_h]=T,T++,--O;);Z.strstart=T,Z.lookahead=G-1,wt(Z)}return Z.strstart+=Z.lookahead,Z.block_start=Z.strstart,Z.insert=Z.lookahead,Z.lookahead=0,Z.match_length=Z.prev_length=G-1,Z.match_available=0,w.next_in=ce,w.input=U,w.avail_in=se,Z.wrap=N,v},s.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(i,o,s){"use strict";o.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(i,o,s){"use strict";o.exports=function(l,u){var h=l.state,f=l.next_in,m,g,b,k,v,A,S,_,E,I,L,$,B,J,q,le,G,_e,xe,P,ee,x=l.input,ne;m=f+(l.avail_in-5),g=l.next_out,ne=l.output,b=g-(u-l.avail_out),k=g+(l.avail_out-257),v=h.dmax,A=h.wsize,S=h.whave,_=h.wnext,E=h.window,I=h.hold,L=h.bits,$=h.lencode,B=h.distcode,J=(1<<h.lenbits)-1,q=(1<<h.distbits)-1;e:do{L<15&&(I+=x[f++]<<L,L+=8,I+=x[f++]<<L,L+=8),le=$[I&J];t:for(;;){if(I>>>=G=le>>>24,L-=G,(G=le>>>16&255)===0)ne[g++]=65535&le;else{if(!(16&G)){if((64&G)==0){le=$[(65535&le)+(I&(1<<G)-1)];continue t}if(32&G){h.mode=12;break e}l.msg="invalid literal/length code",h.mode=30;break e}_e=65535&le,(G&=15)&&(L<G&&(I+=x[f++]<<L,L+=8),_e+=I&(1<<G)-1,I>>>=G,L-=G),L<15&&(I+=x[f++]<<L,L+=8,I+=x[f++]<<L,L+=8),le=B[I&q];r:for(;;){if(I>>>=G=le>>>24,L-=G,!(16&(G=le>>>16&255))){if((64&G)==0){le=B[(65535&le)+(I&(1<<G)-1)];continue r}l.msg="invalid distance code",h.mode=30;break e}if(xe=65535&le,L<(G&=15)&&(I+=x[f++]<<L,(L+=8)<G&&(I+=x[f++]<<L,L+=8)),v<(xe+=I&(1<<G)-1)){l.msg="invalid distance too far back",h.mode=30;break e}if(I>>>=G,L-=G,(G=g-b)<xe){if(S<(G=xe-G)&&h.sane){l.msg="invalid distance too far back",h.mode=30;break e}if(ee=E,(P=0)===_){if(P+=A-G,G<_e){for(_e-=G;ne[g++]=E[P++],--G;);P=g-xe,ee=ne}}else if(_<G){if(P+=A+_-G,(G-=_)<_e){for(_e-=G;ne[g++]=E[P++],--G;);if(P=0,_<_e){for(_e-=G=_;ne[g++]=E[P++],--G;);P=g-xe,ee=ne}}}else if(P+=_-G,G<_e){for(_e-=G;ne[g++]=E[P++],--G;);P=g-xe,ee=ne}for(;2<_e;)ne[g++]=ee[P++],ne[g++]=ee[P++],ne[g++]=ee[P++],_e-=3;_e&&(ne[g++]=ee[P++],1<_e&&(ne[g++]=ee[P++]))}else{for(P=g-xe;ne[g++]=ne[P++],ne[g++]=ne[P++],ne[g++]=ne[P++],2<(_e-=3););_e&&(ne[g++]=ne[P++],1<_e&&(ne[g++]=ne[P++]))}break}}break}}while(f<m&&g<k);f-=_e=L>>3,I&=(1<<(L-=_e<<3))-1,l.next_in=f,l.next_out=g,l.avail_in=f<m?m-f+5:5-(f-m),l.avail_out=g<k?k-g+257:257-(g-k),h.hold=I,h.bits=L}},{}],49:[function(i,o,s){"use strict";var l=i("../utils/common"),u=i("./adler32"),h=i("./crc32"),f=i("./inffast"),m=i("./inftrees"),g=1,b=2,k=0,v=-2,A=1,S=852,_=592;function E(P){return(P>>>24&255)+(P>>>8&65280)+((65280&P)<<8)+((255&P)<<24)}function I(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new l.Buf16(320),this.work=new l.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function L(P){var ee;return P&&P.state?(ee=P.state,P.total_in=P.total_out=ee.total=0,P.msg="",ee.wrap&&(P.adler=1&ee.wrap),ee.mode=A,ee.last=0,ee.havedict=0,ee.dmax=32768,ee.head=null,ee.hold=0,ee.bits=0,ee.lencode=ee.lendyn=new l.Buf32(S),ee.distcode=ee.distdyn=new l.Buf32(_),ee.sane=1,ee.back=-1,k):v}function $(P){var ee;return P&&P.state?((ee=P.state).wsize=0,ee.whave=0,ee.wnext=0,L(P)):v}function B(P,ee){var x,ne;return P&&P.state?(ne=P.state,ee<0?(x=0,ee=-ee):(x=1+(ee>>4),ee<48&&(ee&=15)),ee&&(ee<8||15<ee)?v:(ne.window!==null&&ne.wbits!==ee&&(ne.window=null),ne.wrap=x,ne.wbits=ee,$(P))):v}function J(P,ee){var x,ne;return P?(ne=new I,(P.state=ne).window=null,(x=B(P,ee))!==k&&(P.state=null),x):v}var q,le,G=!0;function _e(P){if(G){var ee;for(q=new l.Buf32(512),le=new l.Buf32(32),ee=0;ee<144;)P.lens[ee++]=8;for(;ee<256;)P.lens[ee++]=9;for(;ee<280;)P.lens[ee++]=7;for(;ee<288;)P.lens[ee++]=8;for(m(g,P.lens,0,288,q,0,P.work,{bits:9}),ee=0;ee<32;)P.lens[ee++]=5;m(b,P.lens,0,32,le,0,P.work,{bits:5}),G=!1}P.lencode=q,P.lenbits=9,P.distcode=le,P.distbits=5}function xe(P,ee,x,ne){var De,de=P.state;return de.window===null&&(de.wsize=1<<de.wbits,de.wnext=0,de.whave=0,de.window=new l.Buf8(de.wsize)),ne>=de.wsize?(l.arraySet(de.window,ee,x-de.wsize,de.wsize,0),de.wnext=0,de.whave=de.wsize):(ne<(De=de.wsize-de.wnext)&&(De=ne),l.arraySet(de.window,ee,x-ne,De,de.wnext),(ne-=De)?(l.arraySet(de.window,ee,x-ne,ne,0),de.wnext=ne,de.whave=de.wsize):(de.wnext+=De,de.wnext===de.wsize&&(de.wnext=0),de.whave<de.wsize&&(de.whave+=De))),0}s.inflateReset=$,s.inflateReset2=B,s.inflateResetKeep=L,s.inflateInit=function(P){return J(P,15)},s.inflateInit2=J,s.inflate=function(P,ee){var x,ne,De,de,Be,ue,Me,j,V,we,be,ge,wt,gt,qe,rt,Et,ut,zr,Xt,w,ie,Z,T,O=0,N=new l.Buf8(4),se=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!P||!P.state||!P.output||!P.input&&P.avail_in!==0)return v;(x=P.state).mode===12&&(x.mode=13),Be=P.next_out,De=P.output,Me=P.avail_out,de=P.next_in,ne=P.input,ue=P.avail_in,j=x.hold,V=x.bits,we=ue,be=Me,ie=k;e:for(;;)switch(x.mode){case A:if(x.wrap===0){x.mode=13;break}for(;V<16;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if(2&x.wrap&&j===35615){N[x.check=0]=255&j,N[1]=j>>>8&255,x.check=h(x.check,N,2,0),V=j=0,x.mode=2;break}if(x.flags=0,x.head&&(x.head.done=!1),!(1&x.wrap)||(((255&j)<<8)+(j>>8))%31){P.msg="incorrect header check",x.mode=30;break}if((15&j)!=8){P.msg="unknown compression method",x.mode=30;break}if(V-=4,w=8+(15&(j>>>=4)),x.wbits===0)x.wbits=w;else if(w>x.wbits){P.msg="invalid window size",x.mode=30;break}x.dmax=1<<w,P.adler=x.check=1,x.mode=512&j?10:12,V=j=0;break;case 2:for(;V<16;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if(x.flags=j,(255&x.flags)!=8){P.msg="unknown compression method",x.mode=30;break}if(57344&x.flags){P.msg="unknown header flags set",x.mode=30;break}x.head&&(x.head.text=j>>8&1),512&x.flags&&(N[0]=255&j,N[1]=j>>>8&255,x.check=h(x.check,N,2,0)),V=j=0,x.mode=3;case 3:for(;V<32;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}x.head&&(x.head.time=j),512&x.flags&&(N[0]=255&j,N[1]=j>>>8&255,N[2]=j>>>16&255,N[3]=j>>>24&255,x.check=h(x.check,N,4,0)),V=j=0,x.mode=4;case 4:for(;V<16;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}x.head&&(x.head.xflags=255&j,x.head.os=j>>8),512&x.flags&&(N[0]=255&j,N[1]=j>>>8&255,x.check=h(x.check,N,2,0)),V=j=0,x.mode=5;case 5:if(1024&x.flags){for(;V<16;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}x.length=j,x.head&&(x.head.extra_len=j),512&x.flags&&(N[0]=255&j,N[1]=j>>>8&255,x.check=h(x.check,N,2,0)),V=j=0}else x.head&&(x.head.extra=null);x.mode=6;case 6:if(1024&x.flags&&(ue<(ge=x.length)&&(ge=ue),ge&&(x.head&&(w=x.head.extra_len-x.length,x.head.extra||(x.head.extra=new Array(x.head.extra_len)),l.arraySet(x.head.extra,ne,de,ge,w)),512&x.flags&&(x.check=h(x.check,ne,ge,de)),ue-=ge,de+=ge,x.length-=ge),x.length))break e;x.length=0,x.mode=7;case 7:if(2048&x.flags){if(ue===0)break e;for(ge=0;w=ne[de+ge++],x.head&&w&&x.length<65536&&(x.head.name+=String.fromCharCode(w)),w&&ge<ue;);if(512&x.flags&&(x.check=h(x.check,ne,ge,de)),ue-=ge,de+=ge,w)break e}else x.head&&(x.head.name=null);x.length=0,x.mode=8;case 8:if(4096&x.flags){if(ue===0)break e;for(ge=0;w=ne[de+ge++],x.head&&w&&x.length<65536&&(x.head.comment+=String.fromCharCode(w)),w&&ge<ue;);if(512&x.flags&&(x.check=h(x.check,ne,ge,de)),ue-=ge,de+=ge,w)break e}else x.head&&(x.head.comment=null);x.mode=9;case 9:if(512&x.flags){for(;V<16;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if(j!==(65535&x.check)){P.msg="header crc mismatch",x.mode=30;break}V=j=0}x.head&&(x.head.hcrc=x.flags>>9&1,x.head.done=!0),P.adler=x.check=0,x.mode=12;break;case 10:for(;V<32;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}P.adler=x.check=E(j),V=j=0,x.mode=11;case 11:if(x.havedict===0)return P.next_out=Be,P.avail_out=Me,P.next_in=de,P.avail_in=ue,x.hold=j,x.bits=V,2;P.adler=x.check=1,x.mode=12;case 12:if(ee===5||ee===6)break e;case 13:if(x.last){j>>>=7&V,V-=7&V,x.mode=27;break}for(;V<3;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}switch(x.last=1&j,V-=1,3&(j>>>=1)){case 0:x.mode=14;break;case 1:if(_e(x),x.mode=20,ee!==6)break;j>>>=2,V-=2;break e;case 2:x.mode=17;break;case 3:P.msg="invalid block type",x.mode=30}j>>>=2,V-=2;break;case 14:for(j>>>=7&V,V-=7&V;V<32;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if((65535&j)!=(j>>>16^65535)){P.msg="invalid stored block lengths",x.mode=30;break}if(x.length=65535&j,V=j=0,x.mode=15,ee===6)break e;case 15:x.mode=16;case 16:if(ge=x.length){if(ue<ge&&(ge=ue),Me<ge&&(ge=Me),ge===0)break e;l.arraySet(De,ne,de,ge,Be),ue-=ge,de+=ge,Me-=ge,Be+=ge,x.length-=ge;break}x.mode=12;break;case 17:for(;V<14;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if(x.nlen=257+(31&j),j>>>=5,V-=5,x.ndist=1+(31&j),j>>>=5,V-=5,x.ncode=4+(15&j),j>>>=4,V-=4,286<x.nlen||30<x.ndist){P.msg="too many length or distance symbols",x.mode=30;break}x.have=0,x.mode=18;case 18:for(;x.have<x.ncode;){for(;V<3;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}x.lens[se[x.have++]]=7&j,j>>>=3,V-=3}for(;x.have<19;)x.lens[se[x.have++]]=0;if(x.lencode=x.lendyn,x.lenbits=7,Z={bits:x.lenbits},ie=m(0,x.lens,0,19,x.lencode,0,x.work,Z),x.lenbits=Z.bits,ie){P.msg="invalid code lengths set",x.mode=30;break}x.have=0,x.mode=19;case 19:for(;x.have<x.nlen+x.ndist;){for(;rt=(O=x.lencode[j&(1<<x.lenbits)-1])>>>16&255,Et=65535&O,!((qe=O>>>24)<=V);){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if(Et<16)j>>>=qe,V-=qe,x.lens[x.have++]=Et;else{if(Et===16){for(T=qe+2;V<T;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if(j>>>=qe,V-=qe,x.have===0){P.msg="invalid bit length repeat",x.mode=30;break}w=x.lens[x.have-1],ge=3+(3&j),j>>>=2,V-=2}else if(Et===17){for(T=qe+3;V<T;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}V-=qe,w=0,ge=3+(7&(j>>>=qe)),j>>>=3,V-=3}else{for(T=qe+7;V<T;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}V-=qe,w=0,ge=11+(127&(j>>>=qe)),j>>>=7,V-=7}if(x.have+ge>x.nlen+x.ndist){P.msg="invalid bit length repeat",x.mode=30;break}for(;ge--;)x.lens[x.have++]=w}}if(x.mode===30)break;if(x.lens[256]===0){P.msg="invalid code -- missing end-of-block",x.mode=30;break}if(x.lenbits=9,Z={bits:x.lenbits},ie=m(g,x.lens,0,x.nlen,x.lencode,0,x.work,Z),x.lenbits=Z.bits,ie){P.msg="invalid literal/lengths set",x.mode=30;break}if(x.distbits=6,x.distcode=x.distdyn,Z={bits:x.distbits},ie=m(b,x.lens,x.nlen,x.ndist,x.distcode,0,x.work,Z),x.distbits=Z.bits,ie){P.msg="invalid distances set",x.mode=30;break}if(x.mode=20,ee===6)break e;case 20:x.mode=21;case 21:if(6<=ue&&258<=Me){P.next_out=Be,P.avail_out=Me,P.next_in=de,P.avail_in=ue,x.hold=j,x.bits=V,f(P,be),Be=P.next_out,De=P.output,Me=P.avail_out,de=P.next_in,ne=P.input,ue=P.avail_in,j=x.hold,V=x.bits,x.mode===12&&(x.back=-1);break}for(x.back=0;rt=(O=x.lencode[j&(1<<x.lenbits)-1])>>>16&255,Et=65535&O,!((qe=O>>>24)<=V);){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if(rt&&(240&rt)==0){for(ut=qe,zr=rt,Xt=Et;rt=(O=x.lencode[Xt+((j&(1<<ut+zr)-1)>>ut)])>>>16&255,Et=65535&O,!(ut+(qe=O>>>24)<=V);){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}j>>>=ut,V-=ut,x.back+=ut}if(j>>>=qe,V-=qe,x.back+=qe,x.length=Et,rt===0){x.mode=26;break}if(32&rt){x.back=-1,x.mode=12;break}if(64&rt){P.msg="invalid literal/length code",x.mode=30;break}x.extra=15&rt,x.mode=22;case 22:if(x.extra){for(T=x.extra;V<T;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}x.length+=j&(1<<x.extra)-1,j>>>=x.extra,V-=x.extra,x.back+=x.extra}x.was=x.length,x.mode=23;case 23:for(;rt=(O=x.distcode[j&(1<<x.distbits)-1])>>>16&255,Et=65535&O,!((qe=O>>>24)<=V);){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if((240&rt)==0){for(ut=qe,zr=rt,Xt=Et;rt=(O=x.distcode[Xt+((j&(1<<ut+zr)-1)>>ut)])>>>16&255,Et=65535&O,!(ut+(qe=O>>>24)<=V);){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}j>>>=ut,V-=ut,x.back+=ut}if(j>>>=qe,V-=qe,x.back+=qe,64&rt){P.msg="invalid distance code",x.mode=30;break}x.offset=Et,x.extra=15&rt,x.mode=24;case 24:if(x.extra){for(T=x.extra;V<T;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}x.offset+=j&(1<<x.extra)-1,j>>>=x.extra,V-=x.extra,x.back+=x.extra}if(x.offset>x.dmax){P.msg="invalid distance too far back",x.mode=30;break}x.mode=25;case 25:if(Me===0)break e;if(ge=be-Me,x.offset>ge){if((ge=x.offset-ge)>x.whave&&x.sane){P.msg="invalid distance too far back",x.mode=30;break}wt=ge>x.wnext?(ge-=x.wnext,x.wsize-ge):x.wnext-ge,ge>x.length&&(ge=x.length),gt=x.window}else gt=De,wt=Be-x.offset,ge=x.length;for(Me<ge&&(ge=Me),Me-=ge,x.length-=ge;De[Be++]=gt[wt++],--ge;);x.length===0&&(x.mode=21);break;case 26:if(Me===0)break e;De[Be++]=x.length,Me--,x.mode=21;break;case 27:if(x.wrap){for(;V<32;){if(ue===0)break e;ue--,j|=ne[de++]<<V,V+=8}if(be-=Me,P.total_out+=be,x.total+=be,be&&(P.adler=x.check=x.flags?h(x.check,De,be,Be-be):u(x.check,De,be,Be-be)),be=Me,(x.flags?j:E(j))!==x.check){P.msg="incorrect data check",x.mode=30;break}V=j=0}x.mode=28;case 28:if(x.wrap&&x.flags){for(;V<32;){if(ue===0)break e;ue--,j+=ne[de++]<<V,V+=8}if(j!==(4294967295&x.total)){P.msg="incorrect length check",x.mode=30;break}V=j=0}x.mode=29;case 29:ie=1;break e;case 30:ie=-3;break e;case 31:return-4;default:return v}return P.next_out=Be,P.avail_out=Me,P.next_in=de,P.avail_in=ue,x.hold=j,x.bits=V,(x.wsize||be!==P.avail_out&&x.mode<30&&(x.mode<27||ee!==4))&&xe(P,P.output,P.next_out,be-P.avail_out)?(x.mode=31,-4):(we-=P.avail_in,be-=P.avail_out,P.total_in+=we,P.total_out+=be,x.total+=be,x.wrap&&be&&(P.adler=x.check=x.flags?h(x.check,De,be,P.next_out-be):u(x.check,De,be,P.next_out-be)),P.data_type=x.bits+(x.last?64:0)+(x.mode===12?128:0)+(x.mode===20||x.mode===15?256:0),(we==0&&be===0||ee===4)&&ie===k&&(ie=-5),ie)},s.inflateEnd=function(P){if(!P||!P.state)return v;var ee=P.state;return ee.window&&(ee.window=null),P.state=null,k},s.inflateGetHeader=function(P,ee){var x;return P&&P.state?(2&(x=P.state).wrap)==0?v:((x.head=ee).done=!1,k):v},s.inflateSetDictionary=function(P,ee){var x,ne=ee.length;return P&&P.state?(x=P.state).wrap!==0&&x.mode!==11?v:x.mode===11&&u(1,ee,ne,0)!==x.check?-3:xe(P,ee,ne,ne)?(x.mode=31,-4):(x.havedict=1,k):v},s.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(i,o,s){"use strict";var l=i("../utils/common"),u=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],h=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],f=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],m=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];o.exports=function(g,b,k,v,A,S,_,E){var I,L,$,B,J,q,le,G,_e,xe=E.bits,P=0,ee=0,x=0,ne=0,De=0,de=0,Be=0,ue=0,Me=0,j=0,V=null,we=0,be=new l.Buf16(16),ge=new l.Buf16(16),wt=null,gt=0;for(P=0;P<=15;P++)be[P]=0;for(ee=0;ee<v;ee++)be[b[k+ee]]++;for(De=xe,ne=15;1<=ne&&be[ne]===0;ne--);if(ne<De&&(De=ne),ne===0)return A[S++]=20971520,A[S++]=20971520,E.bits=1,0;for(x=1;x<ne&&be[x]===0;x++);for(De<x&&(De=x),P=ue=1;P<=15;P++)if(ue<<=1,(ue-=be[P])<0)return-1;if(0<ue&&(g===0||ne!==1))return-1;for(ge[1]=0,P=1;P<15;P++)ge[P+1]=ge[P]+be[P];for(ee=0;ee<v;ee++)b[k+ee]!==0&&(_[ge[b[k+ee]]++]=ee);if(q=g===0?(V=wt=_,19):g===1?(V=u,we-=257,wt=h,gt-=257,256):(V=f,wt=m,-1),P=x,J=S,Be=ee=j=0,$=-1,B=(Me=1<<(de=De))-1,g===1&&852<Me||g===2&&592<Me)return 1;for(;;){for(le=P-Be,_e=_[ee]<q?(G=0,_[ee]):_[ee]>q?(G=wt[gt+_[ee]],V[we+_[ee]]):(G=96,0),I=1<<P-Be,x=L=1<<de;A[J+(j>>Be)+(L-=I)]=le<<24|G<<16|_e|0,L!==0;);for(I=1<<P-1;j&I;)I>>=1;if(I!==0?(j&=I-1,j+=I):j=0,ee++,--be[P]==0){if(P===ne)break;P=b[k+_[ee]]}if(De<P&&(j&B)!==$){for(Be===0&&(Be=De),J+=x,ue=1<<(de=P-Be);de+Be<ne&&!((ue-=be[de+Be])<=0);)de++,ue<<=1;if(Me+=1<<de,g===1&&852<Me||g===2&&592<Me)return 1;A[$=j&B]=De<<24|de<<16|J-S|0}}return j!==0&&(A[J+j]=P-Be<<24|4194304),E.bits=De,0}},{"../utils/common":41}],51:[function(i,o,s){"use strict";o.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(i,o,s){"use strict";var l=i("../utils/common"),u=0,h=1;function f(O){for(var N=O.length;0<=--N;)O[N]=0}var m=0,g=29,b=256,k=b+1+g,v=30,A=19,S=2*k+1,_=15,E=16,I=7,L=256,$=16,B=17,J=18,q=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],le=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],G=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],_e=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],xe=new Array(2*(k+2));f(xe);var P=new Array(2*v);f(P);var ee=new Array(512);f(ee);var x=new Array(256);f(x);var ne=new Array(g);f(ne);var De,de,Be,ue=new Array(v);function Me(O,N,se,ce,U){this.static_tree=O,this.extra_bits=N,this.extra_base=se,this.elems=ce,this.max_length=U,this.has_stree=O&&O.length}function j(O,N){this.dyn_tree=O,this.max_code=0,this.stat_desc=N}function V(O){return O<256?ee[O]:ee[256+(O>>>7)]}function we(O,N){O.pending_buf[O.pending++]=255&N,O.pending_buf[O.pending++]=N>>>8&255}function be(O,N,se){O.bi_valid>E-se?(O.bi_buf|=N<<O.bi_valid&65535,we(O,O.bi_buf),O.bi_buf=N>>E-O.bi_valid,O.bi_valid+=se-E):(O.bi_buf|=N<<O.bi_valid&65535,O.bi_valid+=se)}function ge(O,N,se){be(O,se[2*N],se[2*N+1])}function wt(O,N){for(var se=0;se|=1&O,O>>>=1,se<<=1,0<--N;);return se>>>1}function gt(O,N,se){var ce,U,fe=new Array(_+1),ve=0;for(ce=1;ce<=_;ce++)fe[ce]=ve=ve+se[ce-1]<<1;for(U=0;U<=N;U++){var pe=O[2*U+1];pe!==0&&(O[2*U]=wt(fe[pe]++,pe))}}function qe(O){for(var N=0;N<k;N++)O.dyn_ltree[2*N]=0;for(N=0;N<v;N++)O.dyn_dtree[2*N]=0;for(N=0;N<A;N++)O.bl_tree[2*N]=0;O.dyn_ltree[2*L]=1,O.opt_len=O.static_len=0,O.last_lit=O.matches=0}function rt(O){8<O.bi_valid?we(O,O.bi_buf):0<O.bi_valid&&(O.pending_buf[O.pending++]=O.bi_buf),O.bi_buf=0,O.bi_valid=0}function Et(O,N,se,ce){var U=2*N,fe=2*se;return O[U]<O[fe]||O[U]===O[fe]&&ce[N]<=ce[se]}function ut(O,N,se){for(var ce=O.heap[se],U=se<<1;U<=O.heap_len&&(U<O.heap_len&&Et(N,O.heap[U+1],O.heap[U],O.depth)&&U++,!Et(N,ce,O.heap[U],O.depth));)O.heap[se]=O.heap[U],se=U,U<<=1;O.heap[se]=ce}function zr(O,N,se){var ce,U,fe,ve,pe=0;if(O.last_lit!==0)for(;ce=O.pending_buf[O.d_buf+2*pe]<<8|O.pending_buf[O.d_buf+2*pe+1],U=O.pending_buf[O.l_buf+pe],pe++,ce===0?ge(O,U,N):(ge(O,(fe=x[U])+b+1,N),(ve=q[fe])!==0&&be(O,U-=ne[fe],ve),ge(O,fe=V(--ce),se),(ve=le[fe])!==0&&be(O,ce-=ue[fe],ve)),pe<O.last_lit;);ge(O,L,N)}function Xt(O,N){var se,ce,U,fe=N.dyn_tree,ve=N.stat_desc.static_tree,pe=N.stat_desc.has_stree,Oe=N.stat_desc.elems,nt=-1;for(O.heap_len=0,O.heap_max=S,se=0;se<Oe;se++)fe[2*se]!==0?(O.heap[++O.heap_len]=nt=se,O.depth[se]=0):fe[2*se+1]=0;for(;O.heap_len<2;)fe[2*(U=O.heap[++O.heap_len]=nt<2?++nt:0)]=1,O.depth[U]=0,O.opt_len--,pe&&(O.static_len-=ve[2*U+1]);for(N.max_code=nt,se=O.heap_len>>1;1<=se;se--)ut(O,fe,se);for(U=Oe;se=O.heap[1],O.heap[1]=O.heap[O.heap_len--],ut(O,fe,1),ce=O.heap[1],O.heap[--O.heap_max]=se,O.heap[--O.heap_max]=ce,fe[2*U]=fe[2*se]+fe[2*ce],O.depth[U]=(O.depth[se]>=O.depth[ce]?O.depth[se]:O.depth[ce])+1,fe[2*se+1]=fe[2*ce+1]=U,O.heap[1]=U++,ut(O,fe,1),2<=O.heap_len;);O.heap[--O.heap_max]=O.heap[1],(function(Je,Gt){var Nr,dr,En,_t,qn,bi,Mr=Gt.dyn_tree,oo=Gt.max_code,ra=Gt.stat_desc.static_tree,na=Gt.stat_desc.has_stree,Zc=Gt.stat_desc.extra_bits,_s=Gt.stat_desc.extra_base,wi=Gt.stat_desc.max_length,_i=0;for(_t=0;_t<=_;_t++)Je.bl_count[_t]=0;for(Mr[2*Je.heap[Je.heap_max]+1]=0,Nr=Je.heap_max+1;Nr<S;Nr++)wi<(_t=Mr[2*Mr[2*(dr=Je.heap[Nr])+1]+1]+1)&&(_t=wi,_i++),Mr[2*dr+1]=_t,oo<dr||(Je.bl_count[_t]++,qn=0,_s<=dr&&(qn=Zc[dr-_s]),bi=Mr[2*dr],Je.opt_len+=bi*(_t+qn),na&&(Je.static_len+=bi*(ra[2*dr+1]+qn)));if(_i!==0){do{for(_t=wi-1;Je.bl_count[_t]===0;)_t--;Je.bl_count[_t]--,Je.bl_count[_t+1]+=2,Je.bl_count[wi]--,_i-=2}while(0<_i);for(_t=wi;_t!==0;_t--)for(dr=Je.bl_count[_t];dr!==0;)oo<(En=Je.heap[--Nr])||(Mr[2*En+1]!==_t&&(Je.opt_len+=(_t-Mr[2*En+1])*Mr[2*En],Mr[2*En+1]=_t),dr--)}})(O,N),gt(fe,nt,O.bl_count)}function w(O,N,se){var ce,U,fe=-1,ve=N[1],pe=0,Oe=7,nt=4;for(ve===0&&(Oe=138,nt=3),N[2*(se+1)+1]=65535,ce=0;ce<=se;ce++)U=ve,ve=N[2*(ce+1)+1],++pe<Oe&&U===ve||(pe<nt?O.bl_tree[2*U]+=pe:U!==0?(U!==fe&&O.bl_tree[2*U]++,O.bl_tree[2*$]++):pe<=10?O.bl_tree[2*B]++:O.bl_tree[2*J]++,fe=U,nt=(pe=0)===ve?(Oe=138,3):U===ve?(Oe=6,3):(Oe=7,4))}function ie(O,N,se){var ce,U,fe=-1,ve=N[1],pe=0,Oe=7,nt=4;for(ve===0&&(Oe=138,nt=3),ce=0;ce<=se;ce++)if(U=ve,ve=N[2*(ce+1)+1],!(++pe<Oe&&U===ve)){if(pe<nt)for(;ge(O,U,O.bl_tree),--pe!=0;);else U!==0?(U!==fe&&(ge(O,U,O.bl_tree),pe--),ge(O,$,O.bl_tree),be(O,pe-3,2)):pe<=10?(ge(O,B,O.bl_tree),be(O,pe-3,3)):(ge(O,J,O.bl_tree),be(O,pe-11,7));fe=U,nt=(pe=0)===ve?(Oe=138,3):U===ve?(Oe=6,3):(Oe=7,4)}}f(ue);var Z=!1;function T(O,N,se,ce){be(O,(m<<1)+(ce?1:0),3),(function(U,fe,ve,pe){rt(U),pe&&(we(U,ve),we(U,~ve)),l.arraySet(U.pending_buf,U.window,fe,ve,U.pending),U.pending+=ve})(O,N,se,!0)}s._tr_init=function(O){Z||((function(){var N,se,ce,U,fe,ve=new Array(_+1);for(U=ce=0;U<g-1;U++)for(ne[U]=ce,N=0;N<1<<q[U];N++)x[ce++]=U;for(x[ce-1]=U,U=fe=0;U<16;U++)for(ue[U]=fe,N=0;N<1<<le[U];N++)ee[fe++]=U;for(fe>>=7;U<v;U++)for(ue[U]=fe<<7,N=0;N<1<<le[U]-7;N++)ee[256+fe++]=U;for(se=0;se<=_;se++)ve[se]=0;for(N=0;N<=143;)xe[2*N+1]=8,N++,ve[8]++;for(;N<=255;)xe[2*N+1]=9,N++,ve[9]++;for(;N<=279;)xe[2*N+1]=7,N++,ve[7]++;for(;N<=287;)xe[2*N+1]=8,N++,ve[8]++;for(gt(xe,k+1,ve),N=0;N<v;N++)P[2*N+1]=5,P[2*N]=wt(N,5);De=new Me(xe,q,b+1,k,_),de=new Me(P,le,0,v,_),Be=new Me(new Array(0),G,0,A,I)})(),Z=!0),O.l_desc=new j(O.dyn_ltree,De),O.d_desc=new j(O.dyn_dtree,de),O.bl_desc=new j(O.bl_tree,Be),O.bi_buf=0,O.bi_valid=0,qe(O)},s._tr_stored_block=T,s._tr_flush_block=function(O,N,se,ce){var U,fe,ve=0;0<O.level?(O.strm.data_type===2&&(O.strm.data_type=(function(pe){var Oe,nt=4093624447;for(Oe=0;Oe<=31;Oe++,nt>>>=1)if(1&nt&&pe.dyn_ltree[2*Oe]!==0)return u;if(pe.dyn_ltree[18]!==0||pe.dyn_ltree[20]!==0||pe.dyn_ltree[26]!==0)return h;for(Oe=32;Oe<b;Oe++)if(pe.dyn_ltree[2*Oe]!==0)return h;return u})(O)),Xt(O,O.l_desc),Xt(O,O.d_desc),ve=(function(pe){var Oe;for(w(pe,pe.dyn_ltree,pe.l_desc.max_code),w(pe,pe.dyn_dtree,pe.d_desc.max_code),Xt(pe,pe.bl_desc),Oe=A-1;3<=Oe&&pe.bl_tree[2*_e[Oe]+1]===0;Oe--);return pe.opt_len+=3*(Oe+1)+5+5+4,Oe})(O),U=O.opt_len+3+7>>>3,(fe=O.static_len+3+7>>>3)<=U&&(U=fe)):U=fe=se+5,se+4<=U&&N!==-1?T(O,N,se,ce):O.strategy===4||fe===U?(be(O,2+(ce?1:0),3),zr(O,xe,P)):(be(O,4+(ce?1:0),3),(function(pe,Oe,nt,Je){var Gt;for(be(pe,Oe-257,5),be(pe,nt-1,5),be(pe,Je-4,4),Gt=0;Gt<Je;Gt++)be(pe,pe.bl_tree[2*_e[Gt]+1],3);ie(pe,pe.dyn_ltree,Oe-1),ie(pe,pe.dyn_dtree,nt-1)})(O,O.l_desc.max_code+1,O.d_desc.max_code+1,ve+1),zr(O,O.dyn_ltree,O.dyn_dtree)),qe(O),ce&&rt(O)},s._tr_tally=function(O,N,se){return O.pending_buf[O.d_buf+2*O.last_lit]=N>>>8&255,O.pending_buf[O.d_buf+2*O.last_lit+1]=255&N,O.pending_buf[O.l_buf+O.last_lit]=255&se,O.last_lit++,N===0?O.dyn_ltree[2*se]++:(O.matches++,N--,O.dyn_ltree[2*(x[se]+b+1)]++,O.dyn_dtree[2*V(N)]++),O.last_lit===O.lit_bufsize-1},s._tr_align=function(O){be(O,2,3),ge(O,L,xe),(function(N){N.bi_valid===16?(we(N,N.bi_buf),N.bi_buf=0,N.bi_valid=0):8<=N.bi_valid&&(N.pending_buf[N.pending++]=255&N.bi_buf,N.bi_buf>>=8,N.bi_valid-=8)})(O)}},{"../utils/common":41}],53:[function(i,o,s){"use strict";o.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(i,o,s){"use strict";o.exports=typeof setImmediate=="function"?setImmediate:function(){var l=[].slice.apply(arguments);l.splice(1,0,0),setTimeout.apply(null,l)}},{}]},{},[10])(10)})})),c1=o9(),l9=a9(),c9=ll(s9(),1);function d9(t){switch(t){case"image/jpeg":return"jpg";case"image/png":return"png";case"image/webp":return"webp";case"image/gif":return"gif";case"image/bmp":return"bmp";default:return"png"}}async function u9(t){if(!t.src)return null;try{const e=await fetch(t.src);if(e.ok)return Se(`Got blob for page ${t.src} from fetch`),await e.blob()}catch(e){Se(`Failed to get blob for page ${t.src} from fetch`,e)}return typeof GM_xmlhttpRequest<"u"?new Promise(e=>{GM_xmlhttpRequest({method:"GET",url:t.src,responseType:"blob",onload:r=>{r.status===200?(Se(`Got blob for page ${t.src} from GM_xmlhttpRequest`),e(r.response)):(Se(`Failed to get blob for page ${t.src} from GM_xmlhttpRequest`,r.statusText),e(null))},onerror:r=>{Se(`Failed to get blob for page ${t.src} from GM_xmlhttpRequest`,r),e(null)}})}):null}async function h9(t){const e=t.ref?.value;if(!e)return null;try{const r=document.createElement("canvas"),i=r.getContext("2d");if(i)return r.width=e.naturalWidth,r.height=e.naturalHeight,i.drawImage(e,0,0),await new Promise(o=>{r.toBlob(s=>{s&&Se(`Got blob for page ${t.src} from canvas`),o(s)},"image/png",1)})}catch(r){Se(`Failed to get blob for page ${t.src} from canvas`,r)}return null}async function f9(t){if(t.blob)return Se(`Got blob for page ${t.src} from cache`),t.blob;const e=await u9(t)||await h9(t);return e||Se(`Failed to get blob for page ${t.src}`),e}async function p9(){Fe("download","working");const t=new c9.default,e=me("images")??{},r=me("manga"),i=r?.pages??0,o=Math.floor(Math.log10(i||1))+1,s=Ce.default.sortBy(Ce.default.entries(e),([f])=>Number(f)),l=[],u=f=>{Fe("dialog",{open:!0,title:K("BUTTON_DOWNLOAD"),content:oe`
        <div style='display: flex; flex-direction: column; gap: 10px;'>
          <p>${K("DOWNLOAD_PROGRESS").replace("##num##",f.toString()).replace("##total##",i.toString())}</p>
          <progress value='${f}' max='${i}' style='width: 100%; height: 20px;'></progress>
        </div>
      `,footer:oe`
        <mov-button @click=${()=>Fe("download","cancelled")}>
          ${K("CANCEL")}
        </mov-button>
      `})};u(0);let h=0;for(const[f,m]of s){if(me("download")==="cancelled"){Se("Download cancelled"),Fe("dialog",null),Fe("download",void 0);return}try{const g=await f9(m);if(g){const b=d9(g.type),k=`Page-${Number(f).toString().padStart(o,"0")}.${b}`;Se(`${k} Added to Zip from Blob`),t.file(k,g,{createFolders:!0,compression:"DEFLATE"})}else l.push(m.src??f)}catch(g){Se(`Error processing page ${f}`,g),l.push(m.src??f)}finally{h+=1,u(h)}}Fe("dialog",{open:!0,title:K("BUTTON_DOWNLOAD"),content:oe`
      <div style='display: flex; flex-direction: column; gap: 10px;'>
        <p>${K("GENERATING_ZIP")}</p>
        <progress style='width: 100%; height: 20px;'></progress>
      </div>
    `,footer:oe``}),l.length>0&&(Se("Some images failed to download:",l),t.file("failed_pages.txt",l.join(`
`))),Se("Generating Zip"),t.generateAsync({type:"blob"}).then(f=>{Se("Download Ready");const m=`${r?.title??document.title}.zip`;(0,l9.saveAs)(f,m,{autoBom:!1}),l.length>0?Fe("dialog",{open:!0,title:K("DOWNLOAD_INCOMPLETE"),icon:"warning",content:oe`<p>${K("DOWNLOAD_INCOMPLETE_MESSAGE")}</p>`,footer:oe`<mov-button @click=${()=>Fe("dialog",null)}>
            ${K("CLOSE")}
          </mov-button>`}):Fe("dialog",null)}).catch(f=>{Se("Error generating zip",f),Fe("dialog",{open:!0,title:K("WARNING"),icon:"error",content:oe`<p>Error generating zip: ${f.message}</p>`,footer:oe`<mov-button @click=${()=>Fe("dialog",null)}>
          ${K("CLOSE")}
        </mov-button>`})}).finally(()=>{Fe("download",void 0)})}function d1(){me("download")!=="working"&&(Se("Downloading Chapter"),p9().catch(t=>Se("Error downloading chapter",t)))}function m9(){Pi("hidePageControls",t=>!t)}function qo(t){const e=t.currentTarget||t.target,r=e.getAttribute("value")??e.getAttribute("href");t.button!==1&&!t.ctrlKey&&(r&&r!=="#"?window.location.href=(0,c1.sanitizeUrl)(r):e.id==="series"&&(dl()?window.location.href=window.location.pathname:window.history.back()))}function g9(t){if(t)if(Q("viewMode").startsWith("Fluid")){const e=me("chapter").value;if(e){const r=t.getBoundingClientRect(),i=e.getBoundingClientRect();e.scrollBy({left:r.left-i.left,top:r.top-i.top,behavior:"instant"})}}else{const e=t.getBoundingClientRect();window.scrollTo({top:e.top+window.scrollY,left:e.left+window.scrollX,behavior:"instant"})}}cr.listen((t,e,r)=>{r==="scrollToPage"&&t.scrollToPage!==void 0&&(t.scrollToPage<=0?window.scrollTo(0,0):g9(me("images")?.[t.scrollToPage]?.ref?.value),setTimeout(()=>Fe("scrollToPage",void 0),10))});function v9(t){const e=t.detail.value;Fe("scrollToPage",typeof e=="string"?parseInt(e,10):e)}function b9(t){Fe("scrollToPage",t)}var Bc=typeof navigator<"u"?navigator.userAgent.toLowerCase().indexOf("firefox")>0:!1;function Zo(t,e,r,i){t.addEventListener?t.addEventListener(e,r,i):t.attachEvent&&t.attachEvent(`on${e}`,r)}function mi(t,e,r,i){t&&(t.removeEventListener?t.removeEventListener(e,r,i):t.detachEvent&&t.detachEvent(`on${e}`,r))}function w9(t,e){const r=e.slice(0,e.length-1),i=[];for(let o=0;o<r.length;o++)i.push(t[r[o].toLowerCase()]);return i}function u1(t){typeof t!="string"&&(t=""),t=t.replace(/\s/g,"");const e=t.split(",");let r=e.lastIndexOf("");for(;r>=0;)e[r-1]+=",",e.splice(r,1),r=e.lastIndexOf("");return e}function _9(t,e){const r=t.length>=e.length?t:e,i=t.length>=e.length?e:t;let o=!0;for(let s=0;s<r.length;s++)i.indexOf(r[s])===-1&&(o=!1);return o}function y9(t,e,r){let i=t.keyCode||t.which||t.charCode;if(i&&t.code&&/^Numpad/.test(t.code))return t.code==="NumpadEnter"&&"num_enter"in e?e.num_enter:i;if(t.key){const o=t.key.toLowerCase();if(o in e)return e[o];if(o in r)return r[o];if(/^[0-9]$/.test(t.key))return t.key.charCodeAt(0);if(/^[a-z]$/i.test(t.key))return t.key.toUpperCase().charCodeAt(0)}return t.code&&/^Key[A-Z]$/.test(t.code)&&(i=t.code.charCodeAt(3)),i}var eo={backspace:8,"⌫":8,tab:9,clear:12,enter:13,"↩":13,return:13,esc:27,escape:27,space:32,left:37,up:38,right:39,down:40,arrowup:38,arrowdown:40,arrowleft:37,arrowright:39,del:46,delete:46,ins:45,insert:45,home:36,end:35,pageup:33,pagedown:34,capslock:20,num_0:96,num_1:97,num_2:98,num_3:99,num_4:100,num_5:101,num_6:102,num_7:103,num_8:104,num_9:105,num_multiply:106,num_add:107,num_enter:108,num_subtract:109,num_decimal:110,num_divide:111,"⇪":20,",":188,".":190,"/":191,"`":192,"-":Bc?173:189,"=":Bc?61:187,";":Bc?59:186,"'":222,"{":219,"}":221,"[":219,"]":221,"\\":220},Ft={"⇧":16,shift:16,"⌥":18,alt:18,option:18,"⌃":17,ctrl:17,control:17,"⌘":91,cmd:91,meta:91,command:91},jo={16:"shiftKey",18:"altKey",17:"ctrlKey",91:"metaKey",shiftKey:16,ctrlKey:17,altKey:18,metaKey:91},Xe={16:!1,18:!1,17:!1,91:!1},bt={};for(let t=1;t<20;t++)eo[`f${t}`]=111+t;var at=[],Ko=new Map,h1=new WeakMap,Yo=null,to=null,ro=null,f1="all",kn=new Map,Jr=t=>eo[t.toLowerCase()]||Ft[t.toLowerCase()]||t.toUpperCase().charCodeAt(0),k9=t=>Object.keys(eo).find(e=>eo[e]===t),E9=t=>Object.keys(Ft).find(e=>Ft[e]===t),p1=t=>{f1=t||"all"},Xo=()=>f1||"all",S9=()=>at.slice(0),x9=()=>at.map(t=>k9(t)||E9(t)||String.fromCharCode(t)),A9=()=>{const t=[];return Object.keys(bt).forEach(e=>{bt[e].forEach(({key:r,scope:i,mods:o,shortcut:s,splitKey:l})=>{t.push({scope:i,shortcut:s,mods:o,keys:r.split(l).map(u=>Jr(u))})})}),t},m1=t=>{const e=t.composedPath&&t.composedPath()[0]||t.target||t.srcElement,{tagName:r}=e;let i=!0;const o=r==="INPUT"&&!["checkbox","radio","range","button","file","reset","submit","color"].includes(e.type);return(e.isContentEditable||(o||r==="TEXTAREA"||r==="SELECT")&&!e.readOnly)&&(i=!1),i},M9=t=>(typeof t=="string"&&(t=Jr(t)),at.indexOf(t)!==-1),I9=(t,e)=>{let r,i;t||(t=Xo());for(const o in bt)if(Object.prototype.hasOwnProperty.call(bt,o))for(r=bt[o],i=0;i<r.length;)r[i].scope===t?r.splice(i,1).forEach(({element:s})=>zc(s)):i++;Xo()===t&&p1(e||"all")};function Jo(){Ko.clear()}function g1(t){const e=h1.get(t);if(e!==void 0)return e;const r=t.code,i=r?Ko.get(r):void 0,o=i!==void 0?i:y9(t,eo,Ft);return h1.set(t,o),o}function v1(t){let e=g1(t);t.key&&t.key.toLowerCase()==="capslock"&&(e=Jr(t.key));const r=at.indexOf(e);if(r>=0&&at.splice(r,1),t.key&&t.key.toLowerCase()==="meta"?(at.splice(0,at.length),Jo()):t.code&&Ko.delete(t.code),(e===93||e===224)&&(e=91),e in Xe){Xe[e]=!1;for(const i in Ft)Ft[i]===e&&(xr[i]=!1)}}var b1=(t,...e)=>{if(typeof t>"u")Object.keys(bt).forEach(r=>{Array.isArray(bt[r])&&bt[r].forEach(i=>ls(i)),delete bt[r]}),zc(null);else if(Array.isArray(t))t.forEach(r=>{r.key&&ls(r)});else if(typeof t=="object")t.key&&ls(t);else if(typeof t=="string"){let[r,i]=e;typeof r=="function"&&(i=r,r=""),ls({key:t,scope:r,method:i,splitKey:"+"})}},ls=({key:t,scope:e,method:r,splitKey:i="+"})=>{u1(t).forEach(o=>{const s=o.split(i),l=s[s.length-1],u=l==="*"?"*":Jr(l);if(!bt[u])return;e||(e=Xo());const h=s.map(Jr),f=[];bt[u]=bt[u].filter(m=>{const g=(r?m.method===r:!0)&&m.scope===e&&_9(m.key.split(m.splitKey).map(Jr),h);return g&&f.push(m.element),!g}),f.forEach(m=>zc(m))})};function w1(t,e,r,i,o,s){if(e.element!==i)return;let l;const u=e.mods.length===0&&e.key.split(e.splitKey).length===1&&Jr(e.key)in Xe;if(e.scope===r||e.scope==="all"){l=e.mods.length>0;for(const h in s)Object.prototype.hasOwnProperty.call(s,h)&&(!s[h]&&e.mods.indexOf(+h)>-1||s[h]&&e.mods.indexOf(+h)===-1)&&(l=!1);(e.mods.length===0&&(u||!s[16]&&!s[18]&&!s[17]&&!s[91])||l||e.shortcut==="*")&&(e.keys=[],e.keys=e.keys.concat(o),e.method(t,e)===!1&&(t.preventDefault?t.preventDefault():t.returnValue=!1,t.stopPropagation&&t.stopPropagation(),t.cancelBubble&&(t.cancelBubble=!0)))}}function _1(t,e){const r=bt["*"];let i=g1(t);if(t.key&&t.key.toLowerCase()==="capslock"||!(xr.filter||m1).call(this,t))return;if((i===93||i===224)&&(i=91),t.type==="keydown"&&t.code&&i!==229&&!Ko.has(t.code)&&Ko.set(t.code,i),at.indexOf(i)===-1&&i!==229&&at.push(i),["metaKey","ctrlKey","altKey","shiftKey"].forEach(f=>{const m=jo[f];t[f]&&at.indexOf(m)===-1?at.push(m):!t[f]&&at.indexOf(m)>-1?at.splice(at.indexOf(m),1):f==="metaKey"&&t[f]&&(at=at.filter(g=>g in jo||g===i))}),i in Xe){Xe[i]=!0;for(const f in Ft)if(Object.prototype.hasOwnProperty.call(Ft,f)){const m=jo[Ft[f]];xr[f]=t[m]}if(!r&&!(i in bt))return}for(const f in Xe)Object.prototype.hasOwnProperty.call(Xe,f)&&(Xe[f]=t[jo[f]]);t.getModifierState&&!(t.altKey&&!t.ctrlKey)&&t.getModifierState("AltGraph")&&(at.indexOf(17)===-1&&at.push(17),at.indexOf(18)===-1&&at.push(18),Xe[17]=!0,Xe[18]=!0);const o=t.type==="keyup"?at.slice():at;let s=Xe;if(t.type==="keyup"){s={};for(const f in Xe)Object.prototype.hasOwnProperty.call(Xe,f)&&(s[f]=Xe[f])}t.type==="keyup"&&i in Xe&&(o.indexOf(i)===-1&&o.push(i),s[i]=!0),t.type==="keyup"&&v1(t);const l=Xo();if(r)for(let f=0;f<r.length;f++)(t.type==="keydown"&&r[f].keydown||t.type==="keyup"&&r[f].keyup)&&w1(t,r[f],l,e,o,s);if(!(i in bt))return;const u=bt[i],h=u.length;for(let f=0;f<h;f++)if((t.type==="keydown"&&u[f].keydown||t.type==="keyup"&&u[f].keyup)&&u[f].key){const m=u[f],{splitKey:g}=m,b=m.key.split(g),k=[];for(let v=0;v<b.length;v++)k.push(Jr(b[v]));k.sort().join("")===o.slice().sort().join("")&&w1(t,m,l,e,o,s)}}var xr=function t(e,r,i){at=[],Jo();const o=u1(e);let s=[],l="all",u=document,h=0,f=!1,m=!0,g="+",b=!1,k=!1;if(i===void 0&&typeof r=="function"&&(i=r),Object.prototype.toString.call(r)==="[object Object]"){const v=r;v.scope&&(l=v.scope),v.element&&(u=v.element),v.keyup&&(f=v.keyup),v.keydown!==void 0&&(m=v.keydown),v.capture!==void 0&&(b=v.capture),typeof v.splitKey=="string"&&(g=v.splitKey),v.single===!0&&(k=!0)}for(typeof r=="string"&&(l=r),k&&b1({key:e,scope:l,splitKey:g});h<o.length;h++){const v=o[h].split(g);s=[],v.length>1&&(s=w9(Ft,v));let A=v[v.length-1];A=A==="*"?"*":Jr(A),A in bt||(bt[A]=[]),bt[A].push({keyup:f,keydown:m,scope:l,mods:s,shortcut:o[h],method:i,key:o[h],splitKey:g,element:u})}if(typeof u<"u"&&typeof window<"u"){if(!kn.has(u)){const v=(S=window.event)=>_1(S,u),A=(S=window.event)=>{_1(S,u),v1(S)};kn.set(u,{keydownListener:v,keyupListenr:A,capture:b}),Zo(u,"keydown",v,b),Zo(u,"keyup",A,b)}if(!Yo){const v=A=>{if(A.target===window){at=[],Jo();for(const S in Xe)Xe[S]=!1;for(const S in Ft)t[S]=!1}};Yo={listener:v,capture:b},Zo(window,"focus",v,b),Zo(window,"blur",v,b)}if(!to&&typeof document<"u"){const v=()=>{at=[],Jo();for(const _ in Xe)Xe[_]=!1;for(const _ in Ft)t[_]=!1},A=v,S=v;document.addEventListener("fullscreenchange",A),document.addEventListener("webkitfullscreenchange",S),to={fullscreen:A,webkit:S}}ro||(ro=()=>{at=[],Jo();for(const v in Xe)Xe[v]=!1;for(const v in Ft)t[v]=!1},Zo(window,"afterprint",ro))}};function C9(t,e="all"){const r=at,i={};for(const g in Xe)i[g]=Xe[g];const o={};for(const g in Ft)o[g]=xr[g];const s=Object.values(bt).flat(),l=s.find(g=>g.scope===e&&g.shortcut===t)||s.find(g=>g.scope===e&&g.shortcut==="*"),u=t.split(l?l.splitKey:"+"),h=u[u.length-1],f=Jr(h),m=/^[a-z]$/i.test(h)?`Key${h.toUpperCase()}`:/^[0-9]$/.test(h)?`Digit${h}`:"";try{at=u.map(Jr);for(const g in Xe)Xe[g]=at.indexOf(Number(g))!==-1;for(const g in Ft)xr[g]=Xe[Ft[g]];Object.keys(bt).forEach(g=>{bt[g].filter(b=>b.scope===e&&(b.shortcut===t||b.shortcut==="*")).forEach(b=>{if(b&&typeof b.method=="function"){let k;try{k=document.createEvent("KeyboardEvent")}catch{k=document.createEvent("Event")}k.initKeyboardEvent?k.initKeyboardEvent("keydown",!1,!0,window,h,0,Xe[17],Xe[18],Xe[16],Xe[91]):k.initEvent("keydown",!1,!0),Object.defineProperties(k,{key:{value:h},code:{value:m},keyCode:{value:f},which:{value:f},target:{value:b.element},ctrlKey:{value:Xe[17]},altKey:{value:Xe[18]},shiftKey:{value:Xe[16]},metaKey:{value:Xe[91]}}),b.keys=at.slice(0),b.method(k,b)}})})}finally{at=r;for(const g in Xe)Xe[g]=i[g];for(const g in Ft)xr[g]=o[g]}}function zc(t){const e=Object.values(bt).flat(),r=e.findIndex(({element:i})=>i===t);if(e.length<=0||kn.size<=0){if(Array.from(kn.keys()).forEach(i=>{const{keydownListener:o,keyupListenr:s,capture:l}=kn.get(i)||{};o&&s&&(mi(i,"keyup",s,l),mi(i,"keydown",o,l),kn.delete(i))}),kn.clear(),Object.keys(bt).forEach(i=>delete bt[i]),Yo){const{listener:i,capture:o}=Yo;mi(window,"focus",i,o),mi(window,"blur",i,o),Yo=null}to&&typeof document<"u"&&(document.removeEventListener("fullscreenchange",to.fullscreen),document.removeEventListener("webkitfullscreenchange",to.webkit),to=null),ro&&(mi(window,"afterprint",ro),ro=null);return}if(r<0&&t){const{keydownListener:i,keyupListenr:o,capture:s}=kn.get(t)||{};i&&o&&(mi(t,"keyup",o,s),mi(t,"keydown",i,s),kn.delete(t))}}var Nc={getPressedKeyString:x9,setScope:p1,getScope:Xo,deleteScope:I9,getPressedKeyCodes:S9,getAllKeyCodes:A9,isPressed:M9,filter:m1,trigger:C9,unbind:b1,keyMap:eo,modifier:Ft,modifierMap:jo};for(const t in Nc){const e=t;Object.prototype.hasOwnProperty.call(Nc,e)&&(xr[e]=Nc[e])}if(typeof window<"u"){const t=window.hotkeys;xr.noConflict=e=>(e&&window.hotkeys===xr&&(window.hotkeys=t),xr),window.hotkeys=xr}function y1(){const t=me("chapter").value;if(Q("viewMode").startsWith("Fluid")){const e=Q("viewMode")==="FluidRTL"?-1:1;t?.scrollBy({top:0,left:Q("scrollHeight")*e,behavior:"smooth"}),t&&t.scrollLeft+t.clientWidth>=t.scrollWidth-2&&(Fe("autoScroll",!1),Se("Finished auto scroll"))}else window.scrollBy({top:Q("scrollHeight"),left:0,behavior:"smooth"}),window.scrollY+window.innerHeight>=document.documentElement.scrollHeight&&(Fe("autoScroll",!1),Se("Finished auto scroll"));me("autoScroll")&&requestAnimationFrame(y1)}function cs(){me("autoScroll")?(Fe("autoScroll",!1),Se("Stopped auto scroll")):(Fe("autoScroll",!0),requestAnimationFrame(y1),Se("Start auto scroll"))}var ds=!1,O9=Ce.default.debounce(()=>{cs(),ds=!1},500);function T9(){!ds&&me("autoScroll")&&(cs(),ds=!0),ds&&!me("autoScroll")&&O9()}function L9(){window.addEventListener("wheel",Ce.default.throttle(T9,500))}var cn=class extends lt{constructor(...e){super(...e),this.open=!1,this.mode="dialog",this.fullscreen=!1,this.label="",this.withoutHeader=!1,this.lightDismiss=!0}static{this.styles=It`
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
  `}close(){this.open=!1}handleCancel(e){e.preventDefault(),this.close()}handleBackdropClick(){this.mode!=="inline"&&this.lightDismiss&&this.close()}handleClick(e){this.mode!=="inline"&&this.lightDismiss&&e.target===this.dialog&&this.close()}updated(e){this.mode!=="inline"&&e.has("open")&&(this.open?(this.dialog.classList.remove("closing"),this.dialog.show(),this.dispatchEvent(new CustomEvent("open",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150)):e.get("open")===!0&&(this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.dialog.classList.add("closing"),setTimeout(()=>{this.dialog.classList.remove("closing"),this.dialog.open&&this.dialog.close(),this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},300)))}render(){return oe`
      <div
        class="backdrop"
        @click=${this.handleBackdropClick}
      ></div>
      <dialog
        part="dialog"
        @cancel=${this.handleCancel}
        @click=${this.handleClick}
      >
        ${this.withoutHeader?"":oe`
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
                ${Dc}
              </button>
            </div>
          </div>
        `}
        <div class="content-slot" part="body">
          ${this.icon?oe`
                <div class="icon-container">
                  <mov-icon
                    .name=${R9(this.icon)}
                    size="4rem"
                  ></mov-icon>
                </div>
              `:""}
          <slot></slot>
        </div>
        <slot name="footer" part="footer"></slot>
      </dialog>
    `}};z([X({type:Boolean,reflect:!0})],cn.prototype,"open",void 0),z([X({type:String,reflect:!0})],cn.prototype,"mode",void 0),z([X({type:Boolean,reflect:!0})],cn.prototype,"fullscreen",void 0),z([X({type:String,reflect:!0})],cn.prototype,"label",void 0),z([X({type:Boolean,reflect:!0,attribute:"without-header"})],cn.prototype,"withoutHeader",void 0),z([X({type:Boolean,reflect:!0,attribute:"light-dismiss"})],cn.prototype,"lightDismiss",void 0),z([X({type:String,reflect:!0})],cn.prototype,"icon",void 0),z([Ln("dialog")],cn.prototype,"dialog",void 0),cn=z([pt("mov-dialog")],cn);function Hc(t){const e=()=>Fe("dialog",null);t.timer&&setTimeout(e,t.timer),Fe("dialog",{open:!0,icon:t.icon,title:t.title,content:oe`<div style="padding: 1rem;">${Vu(t.html)}</div>`,footer:oe`
      <div
        slot="footer"
        style="display: flex; justify-content: flex-end; padding: 0.5rem 1rem 1rem;"
      >
        <mov-button @click=${e}>OK</mov-button>
      </div>
    `})}function R9(t){switch(t){case"info":return"info-circle";case"warning":return"alert-circle";case"success":return"circle-check";case"error":return"circle-x";case"question":return"help";default:return""}}function $9(t){const e=t.currentTarget.value;Xu(e==="true")}function P9(t){const e=t.currentTarget.value;Ot("locale",e)}function D9(t){const e=t.currentTarget.value;Ot("loadMode",e)}function B9(t){const e=t.detail.checked;Ot("fitWidthIfOversize",e)}function z9(t){const e=t.currentTarget.value;Ot("navbar",e)}function N9(t){const e=t.currentTarget.value;Ot("pagination",e)}function H9(t){const e=t.detail.checked;Ot("downloadZip",e),e&&Hc({title:K("ATTENTION"),html:K("AUTO_DOWNLOAD"),timer:1e4,icon:"info"})}function F9(t){const e=t.detail.checked;Ot("lazyLoadImages",e),e&&Hc({title:K("WARNING"),html:K("LAZY_LOAD"),icon:"warning"})}function G9(t){const e=t.detail.value;Ot("lazyStart",typeof e=="string"?parseInt(e,10):e)}function W9(t){const e=t.currentTarget.value;Ot("loadSpeed",e),["Extreme","All"].includes(e)&&Hc({title:K("SPEED_WARNING"),html:K("SPEED_WARNING_MESSAGE"),icon:"warning"})}function U9(t){const e=t.detail.value;Ot("zoomStep",typeof e=="string"?parseInt(e,10):e)}function V9(t){const e=t.detail.value,r=typeof e=="string"?parseInt(e,10):e;M4("MinZoom",`#MangaOnlineViewer .PageContent .PageImg {min-width: ${r}vw;}`),Ot("minZoom",r)}function q9(t){const e=t.detail.checked;Ot("hidePageControls",e)}function Z9(t){const e=t.currentTarget.value;Ot("header",e)}function j9(t){const e=t.detail.value;Ot("scrollHeight",typeof e=="string"?parseInt(e,10):e)}function k1(t){Pi("scrollHeight",e=>{const r=e+t*25;if(r<=0)return 0;const i=Math.ceil(window.innerHeight/200)*100;return r>=i?i:r})}function K9(t){const e=t.currentTarget.value;Ot("deviceMode",e),Fe("device",Rl(e))}function Y9(){const t=Q("navbar");return t==="left"||t==="right"?window.innerWidth-34:window.innerWidth}function X9(){return Q("navbar")==="bottom"?window.innerHeight-34:window.innerHeight}function E1(t,e=Q("zoomMode"),r=Q("zoomValue")){const i=Y9(),o=X9();if(e==="width")t.width=i,t.height=void 0;else if(e==="height")t.width=void 0,t.height=o;else if(e==="percent"){const s=t.naturalWidth??t.ref?.value?.naturalWidth;t.width=s?s*(r/100):void 0,t.height=void 0}return t}function Fn(t=Q("zoomMode"),e=Q("zoomValue")){Se("Zoom",t,e),$i("zoomMode",t),$i("zoomValue",e),t==="height"?Fe("scrollToPage",me("currentPage")):ui("header");const r=me("images"),i=me("manga"),o={};for(let s=i?.begin??1;s<=(i?.pages??1);s++)o[s]=E1({...r?.[s]},t,e);Fe("images",o)}function no(t,e=Q("zoomValue")){return()=>{Fn(t,e)}}function us(t=1){return()=>{const e=Q("zoomValue")+t*Q("zoomStep");e>0&&e<500&&Fn("percent",e)}}function J9(t){const e=t.currentTarget.value;Ot("zoomMode",e)}function Q9(t){const e=t.detail.value,r=typeof e=="string"?parseInt(e,10):e;Ot("zoomValue",r),Fn("percent",r)}function ew(t){const e=t.detail.value;Fn("percent",typeof e=="string"?parseInt(e,10):e)}function Ar(t){return()=>{$i("viewMode",t),["FluidLTR","FluidRTL","Book","Manga"].includes(t)?($i("zoomMode","height"),$i("header","click"),Fn("height")):(ui("zoomMode"),ui("zoomValue"),ui("header")),Fn()}}function tw(t){const e=t.currentTarget.value;Ot("viewMode",e),Ar(e)()}function rw(t){const e=Q("viewMode")==="FluidRTL"?-1:1;me("chapter").value?.scrollBy({left:.8*window.innerWidth*t*e,behavior:"smooth"})}function nw(t){const e=me("currentPage")+t;e<0?Fe("scrollToPage",0):e>(me("manga")?.pages??1)||Fe("scrollToPage",e)}function iw(t){window.scrollBy({top:.8*window.innerHeight*t,behavior:"smooth"})}function ow(t){const e=me("currentPage"),r=me("manga");if(!r)return;const i=me("images")??{},o=r.begin??1,s=r.pages??1,l=h=>{if(h<o||h>s)return!1;if(i[h]?.doublePage)return!0;let f=0;for(let m=h-1;m>=o&&!i[m]?.doublePage;m--)f++;return f%2===0};let u;if(t===1)for(u=e+1;u<=s&&!l(u);)u++;else if(l(e))for(u=e-1;u>o&&!l(u);)u--;else for(u=e;u>o&&!l(u);)u--;u<o?Fe("scrollToPage",0):u>s?Fe("scrollToPage",s):Fe("scrollToPage",u)}function S1(t){const e=Q("viewMode"),r=Q("zoomMode");Se("Scrolling view",e,"zoom",r,"sign",t),e.match(/^(Book|Manga)$/)&&r==="height"?ow(t):e.startsWith("Fluid")?rw(t):r==="height"?nw(t):iw(t)}function Qo(t){const e=me("manga")?.[t];e&&e!=="#"?window.location.href=(0,c1.sanitizeUrl)(e):t==="series"&&(dl()?window.location.href=window.location.pathname:window.history.back())}var aw={SCROLL_UP(){S1(-1)},SCROLL_DOWN(){S1(1)},NEXT_CHAPTER(){Qo("next")},PREVIOUS_CHAPTER(){Qo("prev")},RETURN_CHAPTER_LIST(){Qo("series")},ENLARGE(){us(1)()},REDUCE(){us(-1)()},RESTORE(){no("percent",100)()},FIT_WIDTH(){no("width")()},FIT_HEIGHT(){no("height")()},SETTINGS(){Yu("panel",t=>t==="none"?"settings":"none")},VIEW_MODE_WEBCOMIC(){Ar("WebComic")()},VIEW_MODE_VERTICAL(){Ar("Vertical")()},VIEW_MODE_LEFT(){Ar("FluidRTL")()},VIEW_MODE_RIGHT(){Ar("FluidLTR")()},VIEW_MODE_GALLERY(){Ar("Gallery")()},SCROLL_START(){cs()},INCREASE_SPEED(){k1(1)},DECREASE_SPEED(){k1(-1)},TOGGLE_CONTROLS(){Pi("hidePageControls",t=>!t)}};function x1(){document.onkeydown=null,document.onkeyup=null,window.onkeydown=null,window.onkeyup=null,window.onload=null,document.body.onload=null,xr.unbind(),Ce.default.keys(Q("keybinds")).forEach(t=>{xr(Q("keybinds")[t]?.join(",")??"",Ce.default.throttle(e=>{me("panel")!=="keybindingsEditor"&&(e.preventDefault(),e.stopImmediatePropagation(),e.stopPropagation(),aw[t]())},100))})}var Gn=class extends lt{constructor(...e){super(...e),this.mode="disabled",this.currentPage=1,this.totalPages=1,this.startPage=1}static{this.styles=It`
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
  `}get isFirstPage(){return this.currentPage<=this.startPage}get isLastPage(){return this.currentPage>=this.totalPages-(1-this.startPage)}renderSlider(){return oe`
      <div class="slider-pagination">
        <button
          class="pagination-button"
          @click=${qo}
          value="${this.prev}"
          ?disabled=${Rr(this.prev)||this.prev==="#"}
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
            @input="${v9}"
          ></mov-slider>
        </div>

        <button class="pagination-button" @click=${this.goToNextPage} ?disabled=${this.isLastPage}>
          <mov-icon name="chevron-right"></mov-icon>
          <div class="tooltip">Next Page</div>
        </button>

        <button
          class="pagination-button"
          @click=${qo}
          value="${this.next}"
          ?disabled=${Rr(this.next)||this.next==="#"}
        >
          <mov-icon name="arrow-big-right"></mov-icon>
          <div class="tooltip">Next Chapter</div>
        </button>
      </div>
    `}renderSideArrows(){return oe`
      <div class="arrows-pagination">
        <button
          class="side-arrow left"
          @click=${this.handleLeftArrowClick}
          ?disabled=${this.isFirstPage&&(Rr(this.prev)||this.prev==="#")}
        >
          <mov-icon name="chevron-left"></mov-icon>
        </button>
        <button
          class="side-arrow right"
          @click=${this.handleRightArrowClick}
          ?disabled=${this.isLastPage&&(Rr(this.next)||this.next==="#")}
        >
          <mov-icon name="chevron-right"></mov-icon>
        </button>
      </div>
    `}render(){if(this.mode==="disabled")return Ue;const e=this.mode==="slider"||this.mode==="both",r=this.mode==="side-arrows"||this.mode==="both";return oe`
      ${e?this.renderSlider():Ue} ${r?this.renderSideArrows():Ue}
    `}handleLeftArrowClick(){this.isFirstPage?Qo("prev"):this.goToPreviousPage()}handleRightArrowClick(){this.isLastPage?Qo("next"):this.goToNextPage()}goToPreviousPage(){this.goToPage(this.currentPage-1)}goToNextPage(){this.goToPage(this.currentPage+1)}goToPage(e){Fe("scrollToPage",e)}};z([X({type:String})],Gn.prototype,"mode",void 0),z([X({type:Number})],Gn.prototype,"currentPage",void 0),z([X({type:Number})],Gn.prototype,"totalPages",void 0),z([X({type:Number})],Gn.prototype,"startPage",void 0),z([X({type:String})],Gn.prototype,"next",void 0),z([X({type:String})],Gn.prototype,"prev",void 0),Gn=z([pt("manga-pagination")],Gn);var Wn=class extends lt{constructor(...e){super(...e),this.open=!1,this.placement="end",this.label="",this.withoutHeader=!1,this.lightDismiss=!0}static{this.styles=It`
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
  `}close(){this.open=!1}handleCancel(e){e.preventDefault(),this.close()}handleBackdropClick(){this.lightDismiss&&this.close()}handleClick(e){this.lightDismiss&&e.target===this.dialog&&this.close()}updated(e){e.has("open")&&(this.open?(this.dialog.classList.remove("closing"),this.dialog.show(),this.dispatchEvent(new CustomEvent("open",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},250)):e.get("open")===!0&&(this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.dialog.classList.add("closing"),setTimeout(()=>{this.dialog.classList.remove("closing"),this.dialog.open&&this.dialog.close(),this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},300)))}render(){return oe`
      <div
        class="backdrop"
        @click=${this.handleBackdropClick}
      ></div>
      <dialog
        part="dialog"
        @cancel=${this.handleCancel}
        @click=${this.handleClick}
      >
        ${this.withoutHeader?"":oe`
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
                ${Dc}
              </button>
            </div>
          </div>
        `}
        <slot class="content-slot" part="body"></slot>
        <slot name="footer" class="footer-slot" part="footer"></slot>
      </dialog>
    `}};z([X({type:Boolean,reflect:!0})],Wn.prototype,"open",void 0),z([X({type:String,reflect:!0})],Wn.prototype,"placement",void 0),z([X({type:String,reflect:!0})],Wn.prototype,"label",void 0),z([X({type:Boolean,reflect:!0,attribute:"without-header"})],Wn.prototype,"withoutHeader",void 0),z([X({type:Boolean,reflect:!0,attribute:"light-dismiss"})],Wn.prototype,"lightDismiss",void 0),z([Ln("dialog")],Wn.prototype,"dialog",void 0),Wn=z([pt("mov-drawer")],Wn);var gi=class extends lt{static{this.styles=It`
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
  `}constructor(){super(),this.open=!1,this.checkable=!1,this.distance=0,this.skidding=0,this.placement="bottom-start",this.boundClickHandler=this.handleClickOutside.bind(this)}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.boundClickHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.boundClickHandler)}handleClickOutside(e){this.open&&!e.composedPath().includes(this)&&this.hide()}show(){this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},150))}toggle(){this.open?this.hide():this.show()}render(){return oe`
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
    `}};z([X({type:Boolean,reflect:!0})],gi.prototype,"open",void 0),z([X({type:Boolean,reflect:!0})],gi.prototype,"checkable",void 0),z([X({type:Number})],gi.prototype,"distance",void 0),z([X({type:Number})],gi.prototype,"skidding",void 0),z([X({type:String})],gi.prototype,"placement",void 0),gi=z([pt("mov-dropdown")],gi);var Un=class extends lt{constructor(...e){super(...e),this.selected=!1,this.checked=!1,this.disabled=!1,this.value="",this.variant="default",this.type="normal"}static{this.styles=It`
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
  `}handleSelect(){this.disabled||this.dispatchEvent(new CustomEvent("wa-select",{detail:{item:this},bubbles:!0,composed:!0}))}render(){return oe`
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
    `}};z([X({type:Boolean,reflect:!0})],Un.prototype,"selected",void 0),z([X({type:Boolean,reflect:!0})],Un.prototype,"checked",void 0),z([X({type:Boolean,reflect:!0})],Un.prototype,"disabled",void 0),z([X({type:String})],Un.prototype,"value",void 0),z([X({type:String,reflect:!0})],Un.prototype,"variant",void 0),z([X({type:String,reflect:!0})],Un.prototype,"type",void 0),Un=z([pt("mov-dropdown-item")],Un);var Fc=class extends lt{constructor(...e){super(...e),this.orientation="horizontal"}static{this.styles=It`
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
  `}render(){return oe`<div
      class="divider"
      role="separator"
    ></div>`}};z([X({type:String,reflect:!0})],Fc.prototype,"orientation",void 0),Fc=z([pt("mov-divider")],Fc);var A1="kbd,.key{white-space:nowrap;text-align:center;background-color:#505050;background-color:gradient(linear, left top, left bottom, from(#3c3c3c), to(#505050));color:#fafafa;text-shadow:-1px -1px #464646;cursor:default;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-size:.85em;font-style:normal;line-height:1;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d;box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d}kbd[title],.key[title]{cursor:help}kbd.dark,.dark-keys kbd,.key.dark,.dark-keys .key{white-space:nowrap;text-align:center;background-color:#505050;background-color:gradient(linear, left top, left bottom, from(#3c3c3c), to(#505050));color:#fafafa;text-shadow:-1px -1px #464646;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-style:normal;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d;box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d}kbd.light,.light-keys kbd,.key.light,.light-keys .key{white-space:nowrap;text-align:center;background-color:#fafafa;background-color:gradient(linear, left top, left bottom, from(#d2d2d2), to(#fff));color:#323232;text-shadow:0 0 2px #fff;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-style:normal;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #fff,inset 0 0 .4em #c8c8c8,0 .1em #828282,0 .11em #0006,0 .1em .11em #000000e6;box-shadow:inset 0 0 1px #fff,inset 0 0 .4em #c8c8c8,0 .1em #828282,0 .11em #0006,0 .1em .11em #000000e6}kbd.so,.so-keys kbd,.key.so,.so-keys .key{white-space:nowrap;text-align:center;color:#242729;text-shadow:0 1px #fff;background-color:#e1e3e5;border:1px solid #adb3b9;border-radius:.272727em;min-width:1em;margin:0 .1em;padding:.1em .6em;font-family:Arial,Helvetica Neue,Helvetica,sans-serif;font-style:normal;line-height:1.4;text-decoration:none;display:inline-block;-webkit-box-shadow:0 1px #0c0d0e33,inset 0 0 0 2px #fff;box-shadow:0 1px #0c0d0e33,inset 0 0 0 2px #fff}kbd.github,.github-keys kbd,.key.github,.github-keys .key{white-space:nowrap;text-align:center;color:#444d56;vertical-align:middle;-webkit-box-sizing:border-box;box-sizing:border-box;min-width:1em;text-shadow:none;background-color:#fafbfc;border:1px solid #c6cbd1;border-bottom-color:#959da5;border-radius:.272727em;padding:.272727em .454545em;font-family:SFMono-Regular,Consolas,Liberation Mono,Menlo,Courier,monospace;font-size:68.75%;font-style:normal;line-height:.909091;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 -1px #959da5;box-shadow:inset 0 -1px #959da5}",sw=jr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.StoreController=void 0;var e=class{constructor(r,i){this.host=r,this.atom=i,r.addController(this)}hostConnected(){this.unsubscribe=this.atom.subscribe(()=>{this.host.requestUpdate()})}hostDisconnected(){var r;(r=this.unsubscribe)===null||r===void 0||r.call(this)}get value(){return this.atom.get()}};t.StoreController=e})),Gc=jr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.MultiStoreController=void 0;var e=class{constructor(r,i){this.host=r,this.atoms=i,r.addController(this)}hostConnected(){this.unsubscribes=this.atoms.map(r=>r.subscribe(()=>this.host.requestUpdate()))}hostDisconnected(){var r;(r=this.unsubscribes)===null||r===void 0||r.forEach(i=>i())}get values(){return this.atoms.map(r=>r.get())}};t.MultiStoreController=e})),lw=jr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useStores=void 0;var e=Gc();function r(...i){return o=>class extends o{constructor(...s){super(...s),new e.MultiStoreController(this,i)}}}t.useStores=r})),cw=jr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.withStores=void 0;var e=Gc(),r=(i,o)=>class extends i{constructor(...l){super(...l),new e.MultiStoreController(this,o)}};t.withStores=r})),dw=jr((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.withStores=t.useStores=t.MultiStoreController=t.StoreController=void 0;var e=sw();Object.defineProperty(t,"StoreController",{enumerable:!0,get:function(){return e.StoreController}});var r=Gc();Object.defineProperty(t,"MultiStoreController",{enumerable:!0,get:function(){return r.MultiStoreController}});var i=lw();Object.defineProperty(t,"useStores",{enumerable:!0,get:function(){return i.useStores}});var o=cw();Object.defineProperty(t,"withStores",{enumerable:!0,get:function(){return o.withStores}})})),io=dw(),M1=class extends lt{static{this.styles=It`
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
  `}render(){return oe`
      <div
        class="button-group"
        role="group"
      >
        <slot></slot>
      </div>
    `}};M1=z([pt("mov-button-group")],M1);var hs=49,uw=100,hw=class Tp{constructor(e){this.prevOffset=0,this.headroom="top",this.headerVisible=!0,this.handleScroll=Ce.default.throttle(()=>{if(this.isAnyDropdownOpen()){this.prevOffset=window.scrollY;return}const i=Q("header"),{scrollY:o}=window;let s="none";Q("zoomMode")!=="height"&&o+window.innerHeight+uw>document.body.scrollHeight?s="end":o>this.prevOffset&&o>hs?s="hide":i==="scroll"&&o<this.prevOffset&&o>hs?s="show":i!=="click"&&o<=hs&&(s="top");let l=!1;if(this.headroom!==s&&(this.headroom=s,l=!0),i==="scroll"){const u=s!=="hide";this.headerVisible!==u&&(this.headerVisible=u,l=!0)}l&&this.host.requestUpdate(),this.prevOffset=o},300),this.handleMouseMove=Ce.default.throttle(i=>{if(this.isAnyDropdownOpen()){this.headerVisible||(this.headerVisible=!0,this.host.requestUpdate());return}if(["hover","scroll"].includes(Q("header"))){const o=Tp.isMouseInsideRegion(i,window.innerWidth,hs*1.5);this.headerVisible!==o&&(this.headerVisible=o,this.host.requestUpdate())}},300),this.toggleHeaderVisibility=()=>{Q("header")==="click"&&(this.headerVisible=!this.headerVisible,this.host.requestUpdate())},this.host=e,e.addController(this);const r=Q("header");Q("zoomMode")==="height"&&["click","hover"].includes(r)&&(this.headerVisible=!1)}hostConnected(){window.addEventListener("scroll",this.handleScroll),window.addEventListener("mousemove",this.handleMouseMove)}hostDisconnected(){window.removeEventListener("scroll",this.handleScroll),window.removeEventListener("mousemove",this.handleMouseMove)}isAnyDropdownOpen(){if(!this.host.shadowRoot)return!1;const e=this.host.shadowRoot.querySelectorAll("mov-dropdown");for(const r of e)if(r.open)return!0;return!1}static isMouseInsideRegion(e,r,i){return e.clientX>=0&&e.clientX<=r&&e.clientY>=0&&e.clientY<=i}},fw=class{constructor(t){this.canvasContext=null,this.host=t,t.addController(this);const e=document.createElement("canvas");this.canvasContext=e.getContext("2d"),this.resizeObserver=new ResizeObserver(()=>this.update())}hostConnected(){}hostDisconnected(){this.resizeObserver.disconnect()}observe(t,e){!t||!e||(this.element=t,this.text=e,this.resizeObserver.disconnect(),this.resizeObserver.observe(this.element),this.update())}update(){if(!this.element||!this.text||!this.canvasContext){this.value=this.text,this.host.requestUpdate();return}const t=window.getComputedStyle(this.element);this.canvasContext.font=`${t.fontWeight} ${t.fontSize} ${t.fontFamily}`;const e=this.text,r=this.element.clientWidth;if(this.canvasContext.measureText(e).width<=r){this.value=e,this.host.requestUpdate();return}const i="...",o=r-this.canvasContext.measureText(i).width;let s="",l="";for(let u=1;u<e.length;u++){const h=e.substring(0,u),f=e.substring(e.length-u);if(this.canvasContext.measureText(h).width+this.canvasContext.measureText(f).width>o)break;s=h,l=f}this.value=`${s}${i}${l}`,this.host.requestUpdate()}};function I1(t=window.location.href){Rr(Di(t))||(Se(`Bookmark Removed ${t}`),Pi("bookmarks",e=>[...e.filter(r=>r.url!==t)]))}function pw(t){const e=t.currentTarget.value;Se(`Bookmark Removed ${e}`),gr.error({title:K("BOOKMARK_REMOVED"),duration:1e4}),I1(e)}function mw(){Fe("panel","bookmarks")}function C1(){const t=me("currentPage"),e={name:me("manga")?.title??document.documentElement.title??window.location.hostname,url:window.location.href,page:t,date:new Date().toISOString().slice(0,10)};Di(e.url)?(Pi("bookmarks",r=>[...r.filter(i=>i.url!==e.url)]),gr.error({title:K("BOOKMARK_REMOVED"),duration:1e4})):(Pi("bookmarks",r=>[...r,e]),gr.success({title:K("BOOKMARK_SAVED"),description:K("BOOKMARK_MESSAGE").replace("##num##",t.toString()),duration:1e4}))}function Wc(){Fe("panel","none")}function gw(){Fe("panel","settings")}function vw(){Fe("panel","keybindings")}function bw(t){const e={};Ce.default.keys(t).forEach(r=>{const i=t[r].value;if(i){const o=i.value.split(",").map(s=>s.trim()).filter(s=>s!=="");e[r]=o.length>0?o:void 0}}),Ot("keybinds",e),Fe("panel","keybindings"),x1()}function ww(){Fe("panel","keybindingsEditor")}var _w="#Header{background-color:var(--theme-background-color);z-index:900;flex-flow:row;justify-content:space-around;align-items:center;gap:10px;padding:0 20px;transition:transform .3s ease-in;display:flex;position:sticky;top:0;left:0;right:0;box-shadow:0 0 25px #00000080}#Header.click{padding-left:60px}@keyframes headroom{0%{transform:translateY(-100%)}to{transform:translateY(0%)}}#Header:not(.visible,.headroom-top,.fixed,.simple){animation:.3s ease-in reverse headroom;position:sticky;top:0;transform:translateY(-100%)}#Header.scroll.headroom-hide:not(.visible){animation:none;position:sticky;top:0;transform:translateY(-100%)}#Header.scroll.headroom-show,#Header.headroom-end,#Header.visible{animation:.3s ease-in headroom;position:sticky;top:0;transform:translateY(0%)}#Header.headroom-top{animation:none}#Header.fixed{animation:none;position:sticky;top:0;transform:translateY(0%)}#Header.simple{animation:none;position:static;top:0;transform:translateY(0%)}#menu{z-index:1;color:var(--theme-body-text-color);width:40px;height:40px;position:fixed}#menu:not(.click),#menu.hide{display:none}#menu.click{z-index:901;opacity:.8;top:25px;left:5px}#Toolbar{order:1}#GlobalFunctions{order:4}#ViewerTitle{order:2;justify-content:center;display:flex}#ZoomControl{flex-direction:column;order:3;align-items:center;gap:3px;min-width:100px;padding:10px 5px;display:flex}#MangaTitle{word-wrap:anywhere;white-space:nowrap;text-overflow:ellipsis;min-width:200px;max-width:40vw;margin:0;padding:2px;font-size:19px;font-weight:400;overflow:hidden}",O1="#Header.mobile,#Header.tablet{flex-flow:wrap;justify-content:center;gap:0;display:flex}.mobile #ViewerTitle,.tablet #ViewerTitle{order:4;min-height:auto}.mobile #Toolbar,.tablet #Toolbar{order:1}#Header.mobile{flex-flow:wrap;justify-content:center;align-items:center}#Header.mobile.click+#Chapter:not(.webcomic,.vertical){position:sticky}.tablet #MangaTitle,.mobile #MangaTitle{max-width:90vw}.mobile #ViewerTitle{order:3;height:auto;margin-top:0;padding:0}.mobile #GlobalFunctions,.tablet #GlobalFunctions{order:2}.mobile .PageFunctions{padding:0}.mobile .PageFunctions .PageButton.Bookmark{opacity:1}.mobile #GlobalFunctions #ZoomSlider,.tablet #GlobalFunctions #ZoomSlider,.mobile .PageFunctions .PageButton:not(.Bookmark),.tablet #Counters,.mobile #ZoomControl,.mobile #ZoomDropdown,.mobile #ViewDropdown,.mobile #FileDropdown :where(:nth-child(3),:nth-child(4)),.mobile #BookMode,.mobile #MangaMode,.tablet #BookMode,.tablet #MangaMode{display:none}",fs=class extends lt{static{this.styles=[Ie(_w),Ie(O1),Ie(A1),It``]}constructor(){super(),this.headroomController=new hw(this),this.titleController=new fw(this)}updated(e){super.updated(e),e.has("manga")&&this.manga&&requestAnimationFrame(()=>{this.manga&&this.titleController.observe(this.mangaTitleElement,this.manga?.title??"Manga Online Viewer")})}render(){if(!this.manga)return oe``;const{headroom:e,headerVisible:r}=this.headroomController,i=Q("keybinds"),o=s=>{if(me("device")!=="desktop")return Ue;const l=i[s];return!l||l.length===0?Ue:l.map(u=>oe`<kbd slot="details">${u}</kbd>`)};return oe`
      <toggle-button
        id="menu"
        mode="burger"
        class="${Ct({[Q("header")]:!0,hide:["top","end"].includes(e)})}"
        ?active=${r}
        @toggle=${this.headroomController.toggleHeaderVisibility}
      >
      </toggle-button>
      <header
        id="Header"
        class="${Ct({[Q("header")]:!0,[`headroom-${e}`]:!0,visible:r&&["hide","none"].includes(e),[me("device")]:!0})}"
      >
        <mov-button-group
          id="Toolbar"
          class="${Ct({"button-group-merged-end":["mobile","tablet"].includes(me("device"))})}"
        >
          <mov-dropdown id="FileDropdown">
            <mov-button
              slot="trigger"
              title="${K("FILE_MENU")}"
            >
              <mov-icon
                label="File"
                name="IconDotsVertical"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="settings"
              @click=${gw}
            >
              <mov-icon
                slot="icon"
                name="IconSettings"
              ></mov-icon>
              ${K("SETTINGS")} ${o("SETTINGS")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="keybindings"
              @click=${vw}
            >
              <mov-icon
                slot="icon"
                name="IconKeyboard"
              ></mov-icon>
              ${K("KEYBINDINGS")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="bookmarks"
              class="tablets"
              @click=${mw}
            >
              <mov-icon
                slot="icon"
                name="IconBookmarks"
              ></mov-icon>
              ${K("BOOKMARKS")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="AutoScroll"
              class="${Ct({running:me("autoScroll")})}"
              @click=${cs}
            >
              <mov-icon
                slot="icon"
                name="${me("autoScroll")?"IconPlayerPause":"IconPlayerPlay"}"
              ></mov-icon>
              ${K("SCROLL_START")} ${o("SCROLL_START")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="pageControls"
              class="tablets phones"
              @click="${m9}"
              ?selected=${Q("hidePageControls")}
            >
              <mov-icon
                slot="icon"
                name="IconListNumbers"
              ></mov-icon>
              ${K("TOGGLE_CONTROLS")} ${o("TOGGLE_CONTROLS")}
            </mov-dropdown-item>
          </mov-dropdown>

          <mov-dropdown
            id="ViewDropdown"
            checkable
          >
            <mov-button
              slot="trigger"
              title="${K("VIEW_MENU")}"
            >
              <mov-icon
                label="View"
                name="IconApiBook"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="webComic"
              class="tablets"
              @click="${Ar("WebComic")}"
              ?selected=${Q("viewMode")==="WebComic"}
            >
              <mov-icon
                slot="icon"
                name="IconSpacingVertical"
              ></mov-icon>
              ${K("VIEW_MODE_WEBCOMIC")} ${o("VIEW_MODE_WEBCOMIC")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="verticalMode"
              class="tablets"
              @click="${Ar("Vertical")}"
              ?selected=${Q("viewMode")==="Vertical"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitDown"
              ></mov-icon>
              ${K("VIEW_MODE_VERTICAL")} ${o("VIEW_MODE_VERTICAL")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="ltrMode"
              @click="${Ar("FluidLTR")}"
              ?selected=${Q("viewMode")==="FluidLTR"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitRight"
              ></mov-icon>
              ${K("VIEW_MODE_LEFT")} ${o("VIEW_MODE_LEFT")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="rtlMode"
              @click="${Ar("FluidRTL")}"
              ?selected=${Q("viewMode")==="FluidRTL"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitLeft"
              ></mov-icon>
              ${K("VIEW_MODE_RIGHT")} ${o("VIEW_MODE_RIGHT")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="BookMode"
              @click="${Ar("Book")}"
              ?selected=${Q("viewMode")==="Book"}
            >
              <mov-icon
                slot="icon"
                name="IconBookArrowRight"
              ></mov-icon>
              ${K("VIEW_MODE_BOOK")} ${o("VIEW_MODE_BOOK")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="MangaMode"
              @click="${Ar("Manga")}"
              ?selected=${Q("viewMode")==="Manga"}
            >
              <mov-icon
                slot="icon"
                name="IconBookArrowLeft"
              ></mov-icon>
              ${K("VIEW_MODE_MANGA")} ${o("VIEW_MODE_MANGA")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="GalleryMode"
              @click="${Ar("Gallery")}"
              ?selected=${Q("viewMode")==="Gallery"}
            >
              <mov-icon
                slot="icon"
                name="IconLayoutDashboard"
              ></mov-icon>
              ${K("VIEW_MODE_GALLERY")} ${o("VIEW_MODE_GALLERY")}
            </mov-dropdown-item>
          </mov-dropdown>
          <mov-dropdown
            id="ZoomDropdown"
            checkable
          >
            <mov-button
              slot="trigger"
              title="${K("ZOOM_MENU")}"
            >
              <mov-icon
                label="Zoom"
                name="IconZoom"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="enlarge"
              @click="${us()}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomInArea"
              ></mov-icon>
              ${K("ENLARGE")} ${o("ENLARGE")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="restore"
              @click="${no("percent",100)}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomPan"
              ></mov-icon>
              ${K("RESTORE")} ${o("RESTORE")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="reduce"
              @click="${us(-1)}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomOutArea"
              ></mov-icon>
              ${K("REDUCE")} ${o("REDUCE")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="fitWidth"
              @click="${no("width")}"
              ?selected=${Q("zoomMode")==="width"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitWidth"
              ></mov-icon>
              ${K("FIT_WIDTH")} ${o("FIT_WIDTH")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="fitHeight"
              @click="${no("height")}"
              ?selected=${Q("zoomMode")==="height"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitHeight"
              ></mov-icon>
              ${K("FIT_HEIGHT")} ${o("FIT_HEIGHT")}
            </mov-dropdown-item>
          </mov-dropdown>
        </mov-button-group>
        <mov-button-group
          id="GlobalFunctions"
          class="${Ct({"button-group-merged-start":["mobile","tablet"].includes(me("device"))})}"
        >
          <mov-button
            id="series"
            href="${this.manga.series??Ue}"
            @click=${qo}
            title="${K("RETURN_CHAPTER_LIST")}"
            ?disabled=${!this.manga.series}
          >
            <mov-icon name="IconBooksReturn"></mov-icon>
          </mov-button>
          <mov-button
            id="download"
            title="${K("DOWNLOAD_ZIP")}"
            @click=${d1}
            ?disabled=${me("download")!=="available"}
            ?loading=${me("download")==="working"}
          >
            <mov-icon
              name="${me("download")==="working"?"IconLoader2":"IconFileDownload"}"
            ></mov-icon>
          </mov-button>
          <mov-button
            id="prev"
            href="${this.manga.prev??Ue}"
            title="${K("PREVIOUS_CHAPTER")}"
            @click=${qo}
            ?disabled=${!this.manga.prev}
          >
            <mov-icon name="IconArrowBigLeft"></mov-icon>
          </mov-button>
          <mov-button
            id="next"
            href="${this.manga.next??Ue}"
            title="${K("NEXT_CHAPTER")}"
            @click=${qo}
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
            ${Q("zoomMode")==="percent"?`${Q("zoomValue")}%`:Q("zoomMode")}
          </output>
          <mov-slider
            id="Zoom"
            name="Zoom"
            .value="${Q("zoomValue")}"
            min="${Q("minZoom")}"
            max="200"
            show-tooltip
            @input=${ew}
          ></mov-slider>
        </div>
      </header>
    `}};z([Ln("#MangaTitle")],fs.prototype,"mangaTitleElement",void 0),z([X({type:Object})],fs.prototype,"manga",void 0),fs=z([pt("reader-header"),(0,io.useStores)(Dt,Ri,cr)],fs);var yw="#BookmarksPanel{text-align:center;--width:100vw}#BookmarksList{flex-direction:column;gap:5px;max-height:60vh;padding:0 5px;display:flex;overflow:auto}.bookmark-item{text-align:left;border-radius:5px;align-items:center;gap:1rem;padding:.75rem 1rem;transition:background-color .15s ease-in-out;display:flex}.bookmark-item:hover{background-color:var(--mov-color-fill-quiet,#8080801a)}.bookmark-info{flex-grow:1;min-width:0}.bookmark-name{font-weight:500}.bookmark-url{white-space:nowrap;text-overflow:ellipsis;color:color-mix(in oklab, var(--theme-body-text-color), transparent 30%);font-size:14px;text-decoration:none;display:block;overflow:hidden}.bookmark-url:hover{text-decoration:underline}.bookmark-details{text-align:right;width:90px;color:color-mix(in oklab, var(--theme-body-text-color), transparent 30%);flex-shrink:0;font-size:14px}.bookmark-details>div{padding:2px 0}.bookmark-actions{flex-shrink:0;gap:.5rem;display:flex}",T1=class extends lt{static{this.styles=[Ie(yw)]}listBookmarks(){return ul(Q("bookmarks"))?[K("LIST_EMPTY")]:Q("bookmarks").map((e,r)=>oe`
        <div
          id="Bookmark${r+1}"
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
              @click=${pw}
            >
              <mov-icon
                name="IconTrash"
                size="16px"
              ></mov-icon>
            </mov-button>
          </div>
        </div>
      `)}render(){return oe`
      <mov-dialog
        id="BookmarksPanel"
        ?open=${me("panel")==="bookmarks"}
        light-dismiss
        @close=${Wc}
      >
        <mov-button
          class="Bookmark"
          title="${K("BOOKMARK")}"
          @click=${C1}
          slot="header-actions"
        >
          <mov-icon
            name="${Di()===void 0?"IconBookmark":"IconBookmarkOff"}"
            size="24px"
          ></mov-icon>
        </mov-button>
        <h2 slot="header">${K("BOOKMARKS")}</h2>
        <h2 slot="label">${K("BOOKMARKS")}</h2>
        <div id="BookmarksList">${this.listBookmarks()}</div>
      </mov-dialog>
    `}};T1=z([pt("bookmark-panel"),(0,io.useStores)(Dt,Ri,cr)],T1);function*kw(t,e){const r=typeof e=="function";if(t!==void 0){let i=-1;for(const o of t)i>-1&&(yield r?e(i):e),i++,yield o}}var Ew="#KeybindingsPanel div{line-height:1.5em}#KeybindingsPanel #KeybindingsList{grid-template-columns:1fr 2fr;gap:5px;display:grid}#KeybindingsPanel .ControlButton{justify-content:center;align-items:center;gap:.5em;margin-left:3px;padding:5px 10px}#KeybindingsPanel label{display:ruby}#KeybindingsPanel input{width:100%;display:inline-block}#KeybindingsPanel #HotKeysRules{grid-column:span 2}",L1=class extends lt{constructor(...e){super(...e),this.keybindsRefs=Ce.default.keys(Q("keybinds")).reduce((r,i)=>(r[i]=yl(),r),{})}static{this.styles=[Ie(Ew),Ie(A1)]}keybindList(){const e=Q("keybinds");return Ce.default.keys(e).map(r=>{const i=e[r]?.length?kw(e[r]?.map(o=>oe`<kbd class="dark">${o}</kbd>`)," / "):"";return oe`<span>${K(r)}:</span> <span>${i}</span>`})}keybindEditor(){const e=Q("keybinds");return Ce.default.keys(e).map(r=>oe`<label for="${r}">${K(r)}:</label>
          <input
            type="text"
            class="KeybindInput"
            id="${r}"
            name="${r}"
            value="${e[r]?.join(" , ")??Ue}"
            ${El(this.keybindsRefs[r])}
          />`)}render(){return oe`
      <mov-drawer
        id="KeybindingsPanel"
        ?open=${me("panel").startsWith("keybindings")}
        placement="end"
        @close=${Wc}
      >
        <h2 slot="label">${K("KEYBINDINGS")}</h2>
        <div
          class="controls"
          slot="header-actions"
        >
          ${me("panel")==="keybindingsEditor"?oe` <mov-button
                id="SaveKeybindings"
                type="button"
                title="${K("SAVE_KEYBINDS")}"
                @click=${()=>bw(this.keybindsRefs)}
              >
                <mov-icon
                  name="IconDeviceFloppy"
                  size="16px"
                  slot="start"
                ></mov-icon>
                ${K("BUTTON_SAVE")}
              </mov-button>`:oe` <mov-button
                id="EditKeybindings"
                type="button"
                title="${K("EDIT_KEYBINDS")}"
                @click=${ww}
              >
                <mov-icon
                  name="IconPencil"
                  size="16px"
                  slot="start"
                ></mov-icon>
                ${K("BUTTON_EDIT")}
              </mov-button>`}
        </div>
        <div id="KeybindingsList">
          ${me("panel")==="keybindingsEditor"?this.keybindEditor():this.keybindList()}
        </div>
        <div id="HotKeysRules">${Vu(K("KEYBIND_RULES"))}</div>
      </mov-drawer>
    `}};L1=z([pt("keybindings-panel"),(0,io.useStores)(Dt,Ri,cr)],L1);function*Sw(t,e){if(t!==void 0){let r=0;for(const i of t)yield e(i,r++)}}function ps(t,e=1){return Array(t).fill(0).map((r,i)=>i+1).filter(r=>r>=e)}function ea(t){const e=t.replace(/[\t\n\r]/gim,"").replace(/\s\s+/g," ");return`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(e).replace(/\(/g,"%28").replace(/\)/g,"%29")}`}var ms=t=>t%100===0?15:t%50===0?10:t%25===0?5:2.5;function xw(t,e,r,i){let o="";for(let s=0;s<=t;s+=5){const l=Li` <line
      x1="${s}"
      y1="0"
      x2="${s}"
      y2="${ms(s)}"
    />`;if(o+=l,s!==0&&s%50===0){const u=Li` <text
        x="${s}"
        y="25"
        text-anchor="middle"
        font-size="${ms(s)}px"
      >
        ${s}
      </text>`;o+=u}}for(let s=0;s<=e;s+=5){const l=Li` <line
      x1="0"
      y1="${s}"
      x2="${ms(s)}"
      y2="${s}"
    />`;if(o+=l,s!==0&&s%50===0){const u=Li` <text
        x="25"
        y="${s}"
        text-anchor="middle"
        dominant-baseline="middle"
        font-size="${ms(s)}px"
      >
        ${s}
      </text>`;o+=u}}return Li` <svg
    xmlns="http://www.w3.org/2000/svg"
    width="${t}"
    height="${e}"
    viewBox="0 0 ${t} ${e}"
  >
    <rect
      width="${t}"
      height="${e}"
      fill="${r}"
    />
    <text
      fill="${i}"
      font-family="Verdana, Arial, Helvetica, sans-serif"
      font-size="30"
      dy="10.5"
      font-weight="bold"
      x="50%"
      y="50%"
      text-anchor="middle"
    >
      ${t}x${e}
    </text>
    <g
      stroke-width="1"
      font-family="Verdana, Arial, Helvetica, sans-serif"
      font-size="10px"
      font-weight="100"
      fill="${i}"
      stroke="${i}"
    >
      ${o}
    </g>
  </svg>`}function rr(t,e,r="#0F1C3F",i="#ECEAD9"){return ea(xw(t,e,r,i))}var R1=Ce.default.values(Pt).map(t=>t[900]),$1=[400,600,900,1200,1400,1600,1970],P1=[600,800,1e3,1200,1400,2e3,2600];function Aw(){const t=Math.floor(Math.random()*$1.length),e=Math.floor(Math.random()*P1.length),r=Math.floor(Math.random()*R1.length);return rr($1[t],P1[e],R1[r])}function D1(t){t.deltaY&&(t.currentTarget.scrollLeft+=t.deltaY+t.deltaX,t.preventDefault())}function Mw(t){t.deltaY&&(t.currentTarget.scrollLeft-=t.deltaY-t.deltaX,t.preventDefault())}var Iw=":host{--nav-collapsed-size:34px;--nav-expanded-size:200px;--header-height:80px}#Navigation{color:var(--theme-text-color);background-color:var(--theme-hightlight-color);box-sizing:border-box;white-space:nowrap;text-align:center;z-index:1000;gap:5px;line-height:0;transition:all .3s;display:flex;position:fixed;overflow:hidden}#Thumbnails{flex-grow:1;justify-content:flex-start;gap:5px;display:flex}#Navigation.horizontal #Thumbnails{flex-direction:row;overflow:auto hidden}#Navigation.vertical #Thumbnails{flex-direction:column;justify-content:flex-start;overflow:hidden auto}#Navigation.left #Thumbnails{direction:rtl}:host(:not([forceExpanded])) #Navigation:not(:hover) #Thumbnails{display:none}#NavigationCounters{text-align:center;white-space:nowrap;flex-shrink:0;justify-content:center;align-items:center;gap:.5rem;padding:5px;line-height:1rem;display:flex}#Navigation.horizontal{height:var(--nav-collapsed-size);flex-direction:column;width:100%;left:0;right:0}:host([forceExpanded]) #Navigation.horizontal,#Navigation.horizontal:hover{height:var(--nav-expanded-size)}#Navigation.bottom{bottom:0}#Navigation.vertical{width:var(--nav-collapsed-size);flex-direction:row;height:100%;transition:top .3s,height .3s,width .3s;bottom:0}:host([forceExpanded]) #Navigation.vertical,#Navigation.vertical:hover{width:var(--nav-expanded-size)}#Navigation.left{flex-direction:row-reverse;left:0}#Navigation.right{right:0}#Navigation.vertical #NavigationCounters{writing-mode:vertical-rl;transform:rotate(180deg)}#Navigation.right #NavigationCounters{transform:rotate(0)}#Navigation.vertical.header{top:var(--header-height);height:calc(100% - var(--header-height))}#Navigation .Thumbnail{justify-content:center;align-items:center;width:150px;height:150px;margin:0 5px;display:inline-flex;position:relative}.ThumbnailIndex{color:var(--mov-color-on-loud);background-color:var(--mov-color-fill-loud);opacity:.9;text-align:center;z-index:1;width:100%;font-weight:600;line-height:1.2rem;display:block;position:absolute;bottom:30%;left:0}.ThumbnailImg{cursor:pointer;background-position:50%;background-repeat:no-repeat;background-size:48px 48px;min-width:80px;max-width:150px;min-height:150px;max-height:150px;display:inline-block}",ta=class extends lt{constructor(...e){super(...e),this.mode="bottom",this.forceExpanded=!1,this.isHiding=!1}static{this.styles=[Ie(Iw),It`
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
        background-image: url('${Ie(ea(Ol))}');
      }

      .Thumbnail .ThumbnailImg.imgBroken {
        background-image: url('${Ie(ea(Tl))}');
      }
    `]}willUpdate(e){e.has("mode")&&(this.isHiding=!0)}updated(e){e.has("mode")&&this.isHiding&&setTimeout(()=>{this.isHiding=!1},50)}render(){if(this.mode==="disabled")return Ue;const e=me("manga"),r={horizontal:this.mode==="bottom",vertical:this.mode!=="bottom",left:this.mode==="left",right:this.mode==="right",bottom:this.mode==="bottom",hiding:this.isHiding},i=me("images")||{},o=Ce.default.keys(i).filter(s=>{const l=parseInt(s,10);return l>=(e?.begin??1)&&l<=(e?.pages??1)&&i[l]?.status==="loaded"}).length;return oe`
      <nav
        id="Navigation"
        class="${Ct(r)}"
      >
        <div
          id="NavigationCounters"
          class="ControlLabel"
        >
          ${W6}
          <i>${o}</i> /
          <b> ${(e?.pages??1)-((e?.begin??1)-1)} </b>
          ${K("PAGES_LOADED")}
          <span>: ${me("currentPage")}</span>
        </div>
        <div
          id="Thumbnails"
          @wheel=${this.mode==="bottom"?D1:null}
        >
          ${Sw(ps(e?.pages??1,e?.begin??1),s=>oe` <figure
                id="Thumbnail${s}"
                class="Thumbnail"
                role="button"
                tabindex="0"
                title="Go to page ${s}"
                @click=${()=>b9(s)}
              >
                <img
                  id="ThumbnailImg${s}"
                  alt=""
                  class="ThumbnailImg"
                  src=${me("images")?.[s]?.src??Ue}
                />
                <figcaption class="ThumbnailIndex">${s}</figcaption>
              </figure>`)}
        </div>
      </nav>
    `}};z([X({type:String})],ta.prototype,"mode",void 0),z([X({type:Boolean})],ta.prototype,"forceExpanded",void 0),z([Vt()],ta.prototype,"isHiding",void 0),ta=z([pt("navbar-thumbnails"),(0,io.useStores)(Dt,Ri,cr)],ta);function Cw(){const t=di()?"true":"false";return oe` <div class="ControlLabel">
    ${K("SCOPE")}
    <segmented-control
      .value=${t}
      @change=${$9}
    >
      <segmented-control-option
        value="false"
        label=${K("GLOBAL")}
        icon="IconWorldCog"
      ></segmented-control-option>
      <segmented-control-option
        value="true"
        label=${window.location.hostname}
        icon="IconLocationCog"
      ></segmented-control-option>
    </segmented-control>
  </div>`}function Ow(){return Oi.map(t=>oe`
      <option
        value="${t.ID}"
        ?selected=${Q("locale")===t.ID}
      >
        ${t.NAME}
      </option>
    `)}function Tw(){return oe` <div class="ControlLabel locale">
    ${K("LANGUAGE")}
    <select
      id="locale"
      @change="${P9}"
    >
      ${Ow()}
    </select>
  </div>`}function Lw(){const t=Q("deviceMode");return oe` <div class="ControlLabel">
    ${K("DEVICE_MODE")}
    <segmented-control
      .value=${t}
      @change=${K9}
    >
      <segmented-control-option
        value="auto"
        label=${K("DEVICE_MODE_AUTO")}
        icon="IconAdjustmentsHorizontal"
      ></segmented-control-option>
      <segmented-control-option
        value="desktop"
        label=${K("DEVICE_MODE_DESKTOP")}
        icon="IconDeviceDesktop"
      ></segmented-control-option>
      <segmented-control-option
        value="tablet"
        label=${K("DEVICE_MODE_TABLET")}
        icon="IconDeviceTablet"
      ></segmented-control-option>
      <segmented-control-option
        value="mobile"
        label=${K("DEVICE_MODE_MOBILE")}
        icon="IconDeviceMobile"
      ></segmented-control-option>
    </segmented-control>
  </div>`}var Rw=()=>oe`${Cw()} ${Lw()} ${Tw()}`;function $w(){return oe`
    <div class="ControlLabel loadMode">
      ${K("DEFAULT_LOAD_MODE")}
      <select
        id="loadMode"
        @change="${D9}"
      >
        <option
          value="wait"
          ?selected=${Q("loadMode")==="wait"}
        >
          ${K("LOAD_MODE_NORMAL")}
        </option>
        <option
          value="always"
          ?selected=${Q("loadMode")==="always"}
        >
          ${K("LOAD_MODE_ALWAYS")}
        </option>
        <option
          value="never"
          ?selected=${Q("loadMode")==="never"}
        >
          ${K("LOAD_MODE_NEVER")}
        </option>
      </select>
    </div>
  `}function Pw(){return oe`
    <div class="ControlLabel PagesPerSecond">
      ${K("LOAD_SPEED")}
      <select
        id="PagesPerSecond"
        @change="${W9}"
      >
        <option
          value="Safe"
          ?selected=${Q("loadSpeed")==="Safe"}
        >
          ${K("SLOWLY")} (Safe)
        </option>
        <option
          value="Standard"
          ?selected=${Q("loadSpeed")==="Standard"}
        >
          ${K("NORMAL")} (Standard)
        </option>
        <option
          value="Faster"
          ?selected=${Q("loadSpeed")==="Faster"}
        >
          ${K("FAST")} (Faster)
        </option>
        <option
          value="Extreme"
          ?selected=${Q("loadSpeed")==="Extreme"}
        >
          ${K("EXTREME")} (Extreme)
        </option>
        <option
          value="All"
          ?selected=${Q("loadSpeed")==="All"}
        >
          ${K("ALL_PAGES")} (All)
        </option>
      </select>
    </div>
  `}var Dw=()=>oe`${$w()} ${Pw()}`;function Bw(){return oe`
    <div class="ControlLabel fitIfOversize">
      ${K("FIT_WIDTH_OVERSIZED")}
      <mov-switch
        name="fitIfOversize"
        ?checked=${Q("fitWidthIfOversize")}
        @change=${B9}
      ></mov-switch>
    </div>
    <div class="ControlLabel downloadZip">
      ${K("DOWNLOAD_IMAGES")}
      <mov-switch
        name="downloadZip"
        ?checked=${Q("downloadZip")}
        @change=${H9}
      ></mov-switch>
    </div>
    <div class="ControlLabel hidePageControls">
      ${K("HIDE_CONTROLS")}
      <mov-switch
        name="hidePageControls"
        ?checked=${Q("hidePageControls")}
        @change=${q9}
      ></mov-switch>
    </div>
    <div class="ControlLabel lazyLoadImages">
      ${K("LAZY_LOAD_IMAGES_ENABLE")}
      <mov-switch
        name="lazyLoadImages"
        ?checked=${Q("lazyLoadImages")}
        @change=${F9}
      ></mov-switch>
    </div>
  `}function zw(){return oe`
    <div
      class="${Ct({ControlLabel:!0,lazyStart:!0,ControlLabelItem:!0,show:Q("lazyLoadImages")})}"
    >
      <span>
        ${K("LAZY_LOAD_IMAGES")}
        <output
          id="lazyStartVal"
          class="RangeValue"
          for="lazyStart"
        >
          ${Q("lazyStart")}
        </output>
      </span>
      <mov-slider
        name="lazyStart"
        id="lazyStart"
        .value="${Q("lazyStart")}"
        min="5"
        max="100"
        step="5"
        show-tooltip
        show-ticks
        tick-count="3"
        @input="${G9}"
      ></mov-slider>
    </div>
  `}function Nw(){return oe`
    <div class="ControlLabel headerType">
      ${K("HEADER_TYPE")}
      <segmented-control
        .value=${Q("header")}
        @change=${Z9}
        labelPosition="bottom"
      >
        <segmented-control-option
          value="hover"
          label=${K("HEADER_HOVER")}
          icon="arrows-move"
        ></segmented-control-option>
        <segmented-control-option
          value="scroll"
          label=${K("HEADER_SCROLL")}
          icon="arrows-vertical"
        ></segmented-control-option>
        <segmented-control-option
          value="click"
          label=${K("HEADER_CLICK")}
          icon="hand-click"
        ></segmented-control-option>
        <segmented-control-option
          value="fixed"
          label=${K("HEADER_FIXED")}
          icon="pin"
        ></segmented-control-option>
        <segmented-control-option
          value="simple"
          label=${K("HEADER_SIMPLE")}
          icon="box-align-top"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}function Hw(){return oe`
    <div class="ControlLabel pagination">
      ${K("PAGINATION_TYPE")}
      <segmented-control
        .value=${Q("pagination")}
        @change=${N9}
        labelPosition="side"
      >
        <segmented-control-option
          value="disabled"
          label=${K("PAGINATION_DISABLED")}
          icon="x"
        ></segmented-control-option>
        <segmented-control-option
          value="slider"
          label=${K("PAGINATION_SLIDER")}
          icon="adjustments-horizontal"
        ></segmented-control-option>
        <segmented-control-option
          value="side-arrows"
          label=${K("PAGINATION_ARROWS")}
          icon="arrows-left-right"
        ></segmented-control-option>
        <segmented-control-option
          value="both"
          label=${K("PAGINATION_BOTH")}
          icon="arrows-horizontal"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}function Fw(){return oe`
    <div class="ControlLabel navbarType">
      ${K("NAVBAR_TYPE")}
      <segmented-control
        .value=${Q("navbar")}
        @change=${z9}
        labelPosition="tooltip"
      >
        <segmented-control-option
          value="bottom"
          label=${K("NAVBAR_BOTTOM")}
          icon="layout-bottombar"
        ></segmented-control-option>
        <segmented-control-option
          value="left"
          label=${K("NAVBAR_LEFT")}
          icon="layout-sidebar"
        ></segmented-control-option>
        <segmented-control-option
          value="right"
          label=${K("NAVBAR_RIGHT")}
          icon="layout-sidebar-right"
        ></segmented-control-option>
        <segmented-control-option
          value="disabled"
          label=${K("NAVBAR_DISABLED")}
          icon="x"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}function Gw(){return oe`
    <div class="ControlLabel autoScroll">
      <span>
        ${K("AUTO_SCROLL_HEIGHT")}
        <output
          id="scrollHeightVal"
          class="RangeValue"
          for="scrollHeight"
        >
          ${Q("scrollHeight")}px
        </output>
      </span>
      <mov-slider
        name="scrollHeight"
        id="scrollHeight"
        .value="${Q("scrollHeight")}"
        min="1"
        max="${Math.ceil(window.innerHeight/200)*100}"
        step="1"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${j9}"
      ></mov-slider>
    </div>
  `}var Ww=()=>oe`${Bw()} ${Hw()} ${zw()} ${Nw()} ${Fw()} ${Gw()}`;function Uw(){const t=Q("colorScheme")==="dark";Ot("colorScheme",t?"light":"dark"),document.documentElement.classList.remove(t?"dark":"light"),document.documentElement.classList.add(Q("colorScheme"))}function gs(t){const e=t instanceof CustomEvent?t.detail.value:t.currentTarget.value;Ot("theme",e)}function Vw(){return oe`
    <div class="ControlLabel ColorSchemeSelector">
      <label>${K("COLOR_SCHEME")}</label>
      <toggle-button
        id="ColorScheme"
        mode="theme"
        @click=${Uw}
        ?active=${Q("colorScheme")==="dark"}
      >
      </toggle-button>
    </div>
    <div class="ControlLabel ThemeSelector">
      <label>${K("THEME_COLOR")}</label>
      <mov-color-picker
        id="ThemeHex"
        .value="${Q("theme")}"
        title="${Q("theme")}"
        @input=${gs}
        .swatches=${Ce.default.values(Pc)}
      ></mov-color-picker>
    </div>
    <color-palette
      .baseColor="${Q("theme")}"
      mode="steps"
      .selected=${Q("theme")}
      @change="${gs}"
    ></color-palette>
    <span id="ColorRecommendations">
      ${Ce.default.values(Pc).map(t=>oe`<color-swatch
            .color="${t}"
            .selected=${Q("theme")}
            @change=${gs}
          ></color-swatch>`)}
    </span>
    <details class="ControlLabel">
      <summary>${K("THEME_HUE")} & ${K("THEME_SHADE")}</summary>
      <color-panel
        .selected=${Q("theme")}
        @change=${gs}
      ></color-panel>
    </details>
  `}function qw(){return oe` <div class="ControlLabel DefaultZoomMode">
    ${K("DEFAULT_ZOOM_MODE")}
    <segmented-control
      .value=${Q("zoomMode")}
      @change=${J9}
      labelPosition="tooltip"
    >
      <segmented-control-option
        value="percent"
        label=${K("PERCENT")}
        icon="file-percent"
      ></segmented-control-option>
      <segmented-control-option
        value="width"
        label=${K("FIT_WIDTH")}
        icon="arrow-autofit-width"
      ></segmented-control-option>
      <segmented-control-option
        value="height"
        label=${K("FIT_HEIGHT")}
        icon="arrow-autofit-height"
      ></segmented-control-option>
    </segmented-control>
  </div>`}function Zw(){return oe`
    <div
      class="${Ct({ControlLabel:!0,zoomValue:!0,ControlLabelItem:!0,show:Q("zoomMode")==="percent"})}"
    >
      <span>
        ${K("DEFAULT_ZOOM")}
        <output
          id="zoomValueVal"
          class="RangeValue"
          for="zoomValue"
        >
          ${Q("zoomValue")}%
        </output>
      </span>
      <mov-slider
        name="zoomValue"
        id="zoomValue"
        .value="${Q("zoomValue")}"
        min="5"
        max="200"
        step="5"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${Q9}"
      ></mov-slider>
    </div>
  `}function jw(){return oe`
    <div class="ControlLabel minZoom">
      <span>
        ${K("MINIMUM_ZOOM")}
        <output
          id="minZoomVal"
          class="RangeValue"
          for="minZoom"
        >
          ${Q("minZoom")}%
        </output>
      </span>
      <mov-slider
        name="minZoom"
        id="minZoom"
        .value="${Q("minZoom")}"
        min="25"
        max="100"
        step="5"
        show-tooltip
        show-ticks
        tick-count="4"
        @input="${V9}"
      ></mov-slider>
    </div>
  `}function Kw(){return oe`
    <div class="ControlLabel zoomStep">
      <span>
        ${K("ZOOM_STEP")}
        <output
          id="zoomStepVal"
          class="RangeValue"
          for="zoomStep"
        >
          ${Q("zoomStep")}%
        </output>
      </span>
      <mov-slider
        name="zoomStep"
        id="zoomStep"
        .value="${Q("zoomStep")}"
        min="10"
        max="50"
        step="5"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${U9}"
      ></mov-slider>
    </div>
  `}function Yw(){return oe`
    <div class="ControlLabel viewMode">
      ${K("DEFAULT_VIEW_MODE")}
      <segmented-control
        .value=${Q("viewMode")}
        @change=${tw}
        labelPosition="tooltip"
      >
        <segmented-control-option
          value="Vertical"
          label=${K("VIEW_MODE_VERTICAL")}
          icon="arrow-autofit-down"
        ></segmented-control-option>
        <segmented-control-option
          value="WebComic"
          label=${K("VIEW_MODE_WEBCOMIC")}
          icon="spacing-vertical"
        ></segmented-control-option>
        <segmented-control-option
          value="FluidLTR"
          label=${K("VIEW_MODE_LEFT")}
          icon="arrow-autofit-right"
        ></segmented-control-option>
        <segmented-control-option
          value="FluidRTL"
          label=${K("VIEW_MODE_RIGHT")}
          icon="arrow-autofit-left"
        ></segmented-control-option>
        <segmented-control-option
            value="Book"
            label=${K("VIEW_MODE_BOOK")}
            icon="IconBookArrowRight"
        ></segmented-control-option>
        <segmented-control-option
            value="Manga"
            label=${K("VIEW_MODE_MANGA")}
            icon="IconBookArrowLeft"
        ></segmented-control-option>
        <segmented-control-option
            value="Gallery"
            label=${K("VIEW_MODE_GALLERY")}
            icon="IconLayoutDashboard"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}var Xw=()=>oe`${qw()} ${Zw()} ${jw()} ${Kw()} ${Yw()}`,Jw="#SettingsPanel{color:var(--theme-text-color)}#SettingsPanel fieldset{border:1px solid var(--theme-body-text-color);border-radius:10px;padding:3px}#SettingsPanel .ControlLabel{flex-flow:wrap;justify-content:space-between;align-items:center;padding:2px;display:flex}#SettingsPanel .ControlLabelItem{justify-content:space-between;align-items:center;display:flex}#SettingsPanel .ControlLabelItem:not(.show){display:none}#SettingsPanel input[type=range]{width:100%}#SettingsPanel .RangeValue{color:var(--mov-color-on-loud);text-align:center;background:var(--mov-color-fill-loud);border-radius:3px;margin-left:8px;padding:2px 5px;line-height:20px;display:inline-block}#SettingsPanel datalist{flex-direction:row;justify-content:space-between;width:100%;display:flex}#SettingsPanel datalist option{writing-mode:vertical-lr;padding:0}#ThemeSelector{width:110px}#ColorRecommendations{flex-flow:wrap;gap:2px;display:flex}#Chapter:not(.Vertical)~#SettingsPanel .verticalSeparator{display:none}#ColorScheme{min-width:28px;min-height:28px;padding:5px}#ResetSettings,#ResetSettings::part(base){width:100%}",B1=class extends lt{static{this.styles=[It`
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
    `,Ie(Jw)]}render(){return oe`
      <mov-drawer
        id="SettingsPanel"
        ?open=${me("panel")==="settings"}
        @close=${Wc}
        placement="start"
        class="${me("device")}"
      >
        <h2 slot="label">${K("SETTINGS")}</h2>
        <mov-button
          id="ResetSettings"
          @click="${D4}"
          title="${K("BUTTON_RESET_SETTINGS")}"
        >
          <mov-icon
            name="IconSettingsOff"
            size="20px"
            slot="start"
          ></mov-icon>
          ${K("BUTTON_RESET_SETTINGS")}
        </mov-button>
        <div class="content">
          <fieldset id="SettingsPanelGeneral">
            <legend>${K("GENERAL")}</legend>
            ${Rw()}
          </fieldset>
          <fieldset id="SettingsPanelTheme">
            <legend>${K("THEME")}</legend>
            ${Vw()}
          </fieldset>
          <fieldset id="SettingsPanelLoading">
            <legend>${K("LOADING")}</legend>
            ${Dw()}
          </fieldset>
          <fieldset id="SettingsPanelZoom">
            <legend>${K("ZOOM")}</legend>
            ${Xw()}
          </fieldset>
          <fieldset id="SettingsPanelOthers">
            <legend>${K("OTHERS")}</legend>
            ${Ww()}
          </fieldset>
        </div>
      </mov-drawer>
    `}};B1=z([pt("settings-panel"),(0,io.useStores)(Dt,Ri,cr)],B1);function Qw(t){return new Promise(function(e,r){var i=new FileReader,o=typeof i.readAsBinaryString=="function";i.onloadend=function(){var s=i.result||"";if(o)return e(s);e(r7(s))},i.onerror=r,o?i.readAsBinaryString(t):i.readAsArrayBuffer(t)})}function e7(t){return Qw(t).then(btoa)}function t7(t){return e7(t).then(function(e){return"data:"+t.type+";base64,"+e})}function r7(t){for(var e="",r=new Uint8Array(t),i=r.byteLength,o=-1;++o<i;)e+=String.fromCharCode(r[o]);return e}async function n7(t,e){Se("Fetching page: ",t);try{const r=await(await fetch(t)).text();return new DOMParser().parseFromString(r,e)}catch(r){throw Se("Failed to fetch page: ",r),r}}async function i7(t){return n7(t,"text/html")}async function o7(t,e,r){try{return(await i7(t)).querySelector(e)?.getAttribute(r)}catch(i){return Se("Failed to get element attribute: ",i),null}}var a7=class{constructor(t,e){this.queue=[],this.activeCount=0,this.lastRunTime=0;const r={Safe:{concurrency:5,delay:1e3},Standard:{concurrency:5,delay:500},Faster:{concurrency:10,delay:500},Extreme:{concurrency:10,delay:250},All:{concurrency:20,delay:50}}[t];this.maxConcurrency=r.concurrency,this.minDelay=e??r.delay}add(t){this.queue.push(t),this.runNext()}async runNext(){if(this.activeCount>=this.maxConcurrency||this.queue.length===0)return;const t=Date.now()-this.lastRunTime;if(t<this.minDelay){setTimeout(()=>this.runNext(),this.minDelay-t);return}const e=this.queue.shift();if(e){this.activeCount+=1,this.lastRunTime=Date.now();try{await e()}finally{this.activeCount-=1,this.runNext()}}}},Uc;function s7(t){if(t){let e=t.trim();return e.startsWith("//")&&(e=`https:${e}`),e}return""}async function vs(t,e,r){const i=me("images")?.[e];i?.status&&i.status!=="pending"||(vr(e,()=>({status:"loading"})),Uc.add(async()=>{let o=s7(r),s;try{const l=await fetch(o,t.fetchOptions);if(l.ok){const u=l.headers.get("content-type");u?.startsWith("image/")?(s=await l.blob(),o=await t7(s)):Se("Fetched content is not an image",u)}else Se("Fetch failed with status",l.status)}catch(l){Se("Failed to fetch image",l)}vr(e,()=>({src:o,blob:s,status:"loaded"})),er("Loaded Image:",e,"Source:",o)}),t.pages===e&&I1())}async function z1(t,e,r){const i=me("images")?.[e];i?.status&&i.status!=="pending"||(vr(e,()=>({status:"loading"})),Uc.add(async()=>{try{const o=await o7(r,t.img,t.lazyAttr??"src");o?(vr(e,()=>({status:"pending"})),await vs(t,e,o)):vr(e,()=>({status:"error"}))}catch(o){Se("Failed to get page attribute",o),vr(e,()=>({status:"error"}))}}))}function N1(t,e){ps(e.pages,t).filter((r,i)=>!(e.lazy??Q("lazyLoadImages"))||i<=Q("lazyStart")).forEach(r=>{z1(e,r,e.listPages[r-1])})}function H1(t,e){ps(e.pages,t).filter((r,i)=>!(e.lazy??Q("lazyLoadImages"))||i<=Q("lazyStart")).forEach(r=>{vs(e,r,e.listImages[r-1])})}async function l7(){await hl(()=>me("manga")!==void 0);const t=me("manga"),e=t.begin??1;Uc=new a7(Q("loadSpeed"),t.timer),er("Loading Images"),er(`Speed: ${Q("loadSpeed")}`),er(`Lazy: ${t.lazy??Q("lazyLoadImages")}, Starting from: ${Q("lazyStart")}`),Fn(),Bu(t)?(er("Method: Images:",t.listImages),H1(e,t)):zu(t)?(er("Method: Pages:",t.listPages),N1(e,t)):Cm(t)?(er("Method: Brute Force"),t.bruteForce({begin:e,addImg:vs,loadImages(r){H1(e,{...t,listImages:r})},loadPages(r,i,o){N1(e,{...t,listPages:r,img:i,lazyAttr:o})},wait:0})):Se("No Loading Method Found"),cr.listen((r,i,o)=>{if(o==="currentPage"&&r.currentPage>i.currentPage)for(let s=r.currentPage;s<Math.min(r.currentPage+5,t.pages+1);s++)r.images?.[s]?.src!==void 0||r.images?.[s]?.status==="loading"||(Bu(t)?vs(t,s,t.listImages[s-1]):zu(t)&&z1(t,s,t.listPages[s-1]))})}function c7(){const t=me("images");if(!t)return null;const e=Q("viewMode"),r=e==="FluidLTR"||e==="FluidRTL",i=e==="FluidRTL",o=window.innerHeight/2,s=window.innerWidth/2;let l=null;for(const u in t){const h=t[u].ref?.value;if(!h)continue;const f=h?.getBoundingClientRect();let m;r?i?m=f.right:m=f.left:m=f.top,(r?m<=s:m<=o)&&(!l||m>l.edge)&&(l={index:parseInt(u,10),edge:m})}return l?l.index:me("manga")?.begin??1}function F1(){const t=c7();t!=null&&me("currentPage")!==t&&Fe("currentPage",t)}function d7(){const t=Ce.default.throttle(()=>{requestAnimationFrame(F1)},100);window.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",t),me("chapter").value?.addEventListener("scroll",t,{passive:!0}),requestAnimationFrame(F1)}function G1(){if(!me("chapter").value){setTimeout(G1,50);return}d7()}var W1=Ce.default.debounce(()=>{Fe("device",Rl()),Fn()},200);async function u7(){await hl(()=>me("manga")!==void 0),x1(),window.addEventListener("resize",W1),window.addEventListener("orientationchange",W1),L9(),G1()}var h7=jr(((t,e,r)=>{var i;(function(o,s){typeof i=="function"&&i.amd?i(s):typeof t=="object"?e.exports=s():o.NProgress=s()})(r,function(){var o={};o.version="0.2.0";var s=o.settings={minimum:.08,easing:"ease",positionUsing:"",speed:200,trickle:!0,trickleRate:.02,trickleSpeed:800,showSpinner:!0,barSelector:'[role="bar"]',spinnerSelector:'[role="spinner"]',parent:"body",template:'<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'};o.configure=function(S){var _,E;for(_ in S)E=S[_],E!==void 0&&S.hasOwnProperty(_)&&(s[_]=E);return this},o.status=null,o.set=function(S){var _=o.isStarted();S=l(S,s.minimum,1),o.status=S===1?null:S;var E=o.render(!_),I=E.querySelector(s.barSelector),L=s.speed,$=s.easing;return E.offsetWidth,f(function(B){s.positionUsing===""&&(s.positionUsing=o.getPositioningCSS()),m(I,h(S,L,$)),S===1?(m(E,{transition:"none",opacity:1}),E.offsetWidth,setTimeout(function(){m(E,{transition:"all "+L+"ms linear",opacity:0}),setTimeout(function(){o.remove(),B()},L)},L)):setTimeout(B,L)}),this},o.isStarted=function(){return typeof o.status=="number"},o.start=function(){o.status||o.set(0);var S=function(){setTimeout(function(){o.status&&(o.trickle(),S())},s.trickleSpeed)};return s.trickle&&S(),this},o.done=function(S){return!S&&!o.status?this:o.inc(.3+.5*Math.random()).set(1)},o.inc=function(S){var _=o.status;return _?(typeof S!="number"&&(S=(1-_)*l(Math.random()*_,.1,.95)),_=l(_+S,0,.994),o.set(_)):o.start()},o.trickle=function(){return o.inc(Math.random()*s.trickleRate)},(function(){var S=0,_=0;o.promise=function(E){return!E||E.state()==="resolved"?this:(_===0&&o.start(),S++,_++,E.always(function(){_--,_===0?(S=0,o.done()):o.set((S-_)/S)}),this)}})(),o.render=function(S){if(o.isRendered())return document.getElementById("nprogress");b(document.documentElement,"nprogress-busy");var _=document.createElement("div");_.id="nprogress",_.innerHTML=s.template;var E=_.querySelector(s.barSelector),I=S?"-100":u(o.status||0),L=document.querySelector(s.parent),$;return m(E,{transition:"all 0 linear",transform:"translate3d("+I+"%,0,0)"}),s.showSpinner||($=_.querySelector(s.spinnerSelector),$&&A($)),L!=document.body&&b(L,"nprogress-custom-parent"),L.appendChild(_),_},o.remove=function(){k(document.documentElement,"nprogress-busy"),k(document.querySelector(s.parent),"nprogress-custom-parent");var S=document.getElementById("nprogress");S&&A(S)},o.isRendered=function(){return!!document.getElementById("nprogress")},o.getPositioningCSS=function(){var S=document.body.style,_="WebkitTransform"in S?"Webkit":"MozTransform"in S?"Moz":"msTransform"in S?"ms":"OTransform"in S?"O":"";return _+"Perspective"in S?"translate3d":_+"Transform"in S?"translate":"margin"};function l(S,_,E){return S<_?_:S>E?E:S}function u(S){return(-1+S)*100}function h(S,_,E){var I;return s.positionUsing==="translate3d"?I={transform:"translate3d("+u(S)+"%,0,0)"}:s.positionUsing==="translate"?I={transform:"translate("+u(S)+"%,0)"}:I={"margin-left":u(S)+"%"},I.transition="all "+_+"ms "+E,I}var f=(function(){var S=[];function _(){var E=S.shift();E&&E(_)}return function(E){S.push(E),S.length==1&&_()}})(),m=(function(){var S=["Webkit","O","Moz","ms"],_={};function E(B){return B.replace(/^-ms-/,"ms-").replace(/-([\da-z])/gi,function(J,q){return q.toUpperCase()})}function I(B){var J=document.body.style;if(B in J)return B;for(var q=S.length,le=B.charAt(0).toUpperCase()+B.slice(1),G;q--;)if(G=S[q]+le,G in J)return G;return B}function L(B){return B=E(B),_[B]||(_[B]=I(B))}function $(B,J,q){J=L(J),B.style[J]=q}return function(B,J){var q=arguments,le,G;if(q.length==2)for(le in J)G=J[le],G!==void 0&&J.hasOwnProperty(le)&&$(B,le,G);else $(B,q[1],q[2])}})();function g(S,_){return(typeof S=="string"?S:v(S)).indexOf(" "+_+" ")>=0}function b(S,_){var E=v(S),I=E+_;g(E,_)||(S.className=I.substring(1))}function k(S,_){var E=v(S),I;g(S,_)&&(I=E.replace(" "+_+" "," "),S.className=I.substring(1,I.length-1))}function v(S){return(" "+(S.className||"")+" ").replace(/\s+/gi," ")}function A(S){S&&S.parentNode&&S.parentNode.removeChild(S)}return o})})),f7=ll(h7(),1),p7=/^blob:(.+?)\/(.+)$/;function m7(t){return/^data:image\/(png|jpg|jpeg|gif|svg)/.test(t)}function g7(t){return p7.test(t)}function v7(t,e){const r=t.replace(/[?&]forceReload=\d+$/,"");return`${r+(r.includes("?")?"&":"?")}forceReload=${e}`}function U1(t,e){const r=me("images")?.[t];if(!r?.src)return;const i=(r.reload??0)+1;if(i>Q("maxReload")){Se(`Stopped reloading Page ${t} after ${i} attempts`);return}if(Se(`Reloading Page ${t} (Attempt ${i})`,e),e?.removeAttribute("src"),m7(r.src)||g7(r.src))vr(t,()=>({reload:i})),e?.setAttribute("src",r.src);else{const o=v7(r.src,i);vr(t,()=>({reload:i,src:o})),e?.setAttribute("src",o)}}function b7(t){const e=t.currentTarget,r=parseInt(e.value,10),i=me("images")?.[r]?.ref?.value;i&&U1(r,i)}function w7(t){const e=t.currentTarget,r=parseInt(e.value,10);vr(r,i=>({hide:!i.hide}))}function _7(t){const e=t.currentTarget,r=parseInt(e.id.replace("PageImg",""),10);vr(r,h=>({...E1({naturalWidth:e.naturalWidth,naturalHeight:e.naturalHeight}),status:"loaded",doublePage:e.naturalWidth>e.naturalHeight}));const i=me("manga"),o=me("images")||{},s=Ce.default.keys(o).filter(h=>{const f=parseInt(h,10);return f>=(i?.begin??1)&&f<=(i?.pages??1)&&o[f]?.status==="loaded"}).length,l=(i?.pages??1)-((i?.begin??1)-1),u=Math.floor(s/l*100);document.title=`(${u}%) ${me("manga")?.title}`,f7.default.configure({showSpinner:!1}).set(s/l),Se(`Progress: ${u}%`),s===l&&(Se("Images Loading Complete"),Fe("download","available"),Q("downloadZip")&&d1())}function y7(t){const e=t.currentTarget;if(ul(e.getAttribute("src")))return;const r=parseInt(e.id.replace("PageImg",""),10);vr(r,()=>({status:"error"})),U1(r,e)}function k7(t){const e=t.currentTarget,r=parseInt(e.value,10),i=me("images"),o=me("images")?.[r];o?.naturalWidth&&Fe("images",{...i,[r]:{...o,width:(o?.width||o?.naturalWidth)*(1+Q("zoomStep")/100),height:void 0}})}function E7(t){const e=t.currentTarget,r=parseInt(e.value,10),i=me("images"),o=me("images")?.[r];o?.naturalWidth&&Fe("images",{...i,[r]:{...o,width:(o?.width||o?.naturalWidth)*(1-Q("zoomStep")/100),height:void 0}})}function S7(t){const e=t.currentTarget,r=parseInt(e.value,10),i=me("images"),o=me("images")?.[r];o&&Fe("images",{...i,[r]:{...o,width:void 0,height:void 0}})}function x7(t){const e=t.currentTarget,r=parseInt(e.value,10),i=me("images"),o=me("images")?.[r];o&&Fe("images",{...i,[r]:{...o,width:window.innerWidth+(Q("navbar")==="left"||Q("navbar")==="right"?-34:0),height:void 0}})}function A7(t){const e=t.currentTarget,r=parseInt(e.value,10),i=me("images"),o=me("images")?.[r];o&&Fe("images",{...i,[r]:{...o,width:void 0,height:window.innerHeight+(Q("navbar")==="bottom"?-34:0)}})}function M7(t){const e=me("images")?.[t],r=Q("viewMode").match(/^(Book|Manga)$/),i=Q("viewMode")==="Gallery",o=Q("viewMode").startsWith("Fluid"),s=Q("navbar")==="bottom";return{width:e?.width?`${e.width}px`:"auto",height:e?.height?`${e.height}px`:"auto","max-height":o?`${window.innerHeight+(s?-34:0)}px`:void 0,"min-width":!r&&!i?`${Q("minZoom")}vw`:void 0}}var I7=(t,e)=>ps(t,e).map(r=>{me("images")?.[r]?.ref||vr(r,h=>({ref:yl()}));let i=0;for(let h=r-1;h>=e&&!me("images")?.[h].doublePage;h--)me("images")?.[h].doublePage||i++;const o=me("images")?.[r].doublePage??!1,s=Q("viewMode")==="Book",l=!o&&(s?i%2===0:i%2===1),u=!o&&(s?i%2===1:i%2===0);return oe`
      <div
        id="Page${r}"
        class="${Ct({MangaPage:!0,hide:!!me("images")?.[r].hide,DoublePage:o,LeftPage:l&&!o,RightPage:u&&!o})}"
      >
        <div class="PageFunctions">
          <button
            class="Bookmark PageButton"
            title="${K("BOOKMARK")}"
            @click=${C1}
            value="${r}"
          >
            ${Di()?G6:F6}
          </button>
          <button
            class="ZoomIn PageButton"
            title="${K("ZOOM_IN")}"
            @click=${k7}
            value="${r}"
          >
            ${K6}
          </button>
          <button
            class="ZoomRestore PageButton"
            title="${K("ZOOM_RESET")}"
            @click=${S7}
            value="${r}"
          >
            ${j6}
          </button>
          <button
            class="ZoomOut PageButton"
            title="${K("ZOOM_OUT")}"
            @click=${E7}
            value="${r}"
          >
            ${Y6}
          </button>
          <button
            class="ZoomHeight PageButton"
            title="${K("ZOOM_HEIGHT")}"
            @click=${A7}
            value="${r}"
          >
            ${N6}
          </button>
          ${Q("viewMode").match(/^(Book|Manga)$/)?oe`
            <button
              class="DoublePage PageButton"
              title="${K("DOUBLE_PAGE")}"
              @click=${()=>{vr(r,h=>({doublePage:!h.doublePage}))}}
              value="${r}"
            >
              ${Z6}
            </button>`:oe`
              <button
                class="ZoomWidth PageButton"
                title="${K("ZOOM_WIDTH")}"
                @click=${x7}
                value="${r}"
              >
                ${H6}
              </button>`}
          <button
            class="Hide PageButton"
            title="${K("HIDE")}"
            @click=${w7}
            value="${r}"
          >
            ${me("images")?.[r].hide?U6:V6}
          </button>
          <button
            class="Reload PageButton"
            title="${K("RELOAD")}"
            @click=${b7}
            value="${r}"
          >
            ${q6}
          </button>
          <span class="PageIndex">${r}</span>
        </div>
        <div class="PageContent">
          <img
            id="PageImg${r}"
            alt="Page ${r}"
            class="${Ct({PageImg:!0,imgBroken:me("images")?.[r]?.status==="error"})}"
            src=${me("images")?.[r]?.src??Ue}
            style="${sn(M7(r))}"
            @load=${_7}
            @error=${y7}
            ${El(me("images")?.[r].ref)}
          />
        </div>
      </div>
      <div class="separator">
        [ ${r===t?K("END"):`${r} / ${t}`} ]
      </div>
    `}),C7=t=>oe`
  <main
    id="Chapter"
    ${El(me("chapter"))}
    class="${Ct({fitWidthIfOversize:Q("fitWidthIfOversize"),[Q("viewMode")]:!0,separator:Q("viewMode")==="Vertical"})}"
    @wheel=${e=>{Q("viewMode")==="FluidLTR"?D1(e):Q("viewMode")==="FluidRTL"&&Mw(e)}}
  >
    ${I7(t.pages,t.begin??0)}
  </main>
`,O7=":root:not(.light,.dark){--theme-body-background:#25262b;--theme-body-text-color:#c1c2c5;--theme-text-color:#c1c2c5;--theme-primary-color:#1a1b1e;--theme-primary-text-color:#c1c2c5;--theme-background-color:#25262b;--theme-hightlight-color:#2c2e33;--theme-border-color:#373a40;--theme-secondary-color:#2c2e33;--theme-secondary-text-color:#c1c2c5}:host{all:initial;box-sizing:border-box;display:block}#MangaOnlineViewer{color:var(--theme-body-text-color);background-color:var(--theme-body-background);box-sizing:border-box;--mov-font-size-m:16px;min-height:100vh;text-decoration:none}#Chapter{box-sizing:border-box;grid-template-columns:repeat(1,1fr);min-width:225px;display:grid}#Chapter.Vertical:has(+#Navigation:not(.disabled)),#Chapter.WebComic:has(+#Navigation:not(.disabled)){padding-bottom:31px}#Chapter.Vertical .PageContent{margin-top:8px;margin-bottom:8px}.closeButton{width:fit-content;height:fit-content;position:absolute;top:10px;right:10px}.overlay{z-index:950;cursor:pointer;background-color:#00000080;width:100%;height:100%;display:none;position:fixed;inset:0}.overlay.visible{display:block}select{height:20px;margin:2px}:not(.FluidRTL,.FluidLTR).fitWidthIfOversize .PageContent .PageImg{object-fit:contain;max-width:100%}.hideControls .PageFunctions{visibility:hidden}",T7="@-webkit-keyframes spin{to{transform:rotate(360deg)}}@keyframes spin{to{transform:rotate(360deg)}}@-webkit-keyframes spin-reverse{0%{transform:rotate(360deg)}to{transform:rotate(0)}}@keyframes spin-reverse{0%{transform:rotate(360deg)}to{transform:rotate(0)}}.icon-tabler-loader-2,.animate-spin{-webkit-animation:1s linear infinite spin;animation:1s linear infinite spin}.animate-spin-reverse{-webkit-animation:1s linear infinite spin-reverse;animation:1s linear infinite spin-reverse}",L7="#Chapter:where(.Book,.Manga){grid-template-columns:1fr 1fr;grid-auto-flow:row;gap:0;width:100%;min-width:auto;display:grid}#Chapter:where(.Book,.Manga) .MangaPage{width:100%;min-height:22px;display:block;position:relative;overflow:hidden}#Chapter:where(.Book,.Manga) .MangaPage .PageFunctions{border-radius:0 0 0 4px;flex-direction:row;top:0;left:auto;right:0}#Chapter:where(.Book,.Manga) .MangaPage.LeftPage .PageFunctions{border-radius:0 0 4px;flex-direction:row-reverse;left:0;right:auto}#Chapter:where(.Book,.Manga) .MangaPage.DoublePage{grid-column:span 2}#Chapter:where(.Book,.Manga) .MangaPage .PageContent{flex-shrink:0;justify-content:center;align-items:center;display:flex;overflow:hidden}#Chapter:where(.Book,.Manga) .MangaPage.LeftPage .PageContent{justify-content:flex-end;padding-right:0}#Chapter:where(.Book,.Manga) .MangaPage.RightPage .PageContent{justify-content:flex-start;padding-left:0}#Chapter:where(.Book,.Manga) .MangaPage.DoublePage .PageContent{justify-content:center}#Chapter.Manga{direction:rtl}#Chapter.Manga .MangaPage{direction:ltr}",R7="#Chapter.FluidLTR,#Chapter.FluidRTL{min-width:auto;display:flex;overflow-x:auto;& .ZoomWidth{display:none}& .PageImg{min-width:unset}& .MangaPage{width:initial;min-width:fit-content;position:relative}& .MangaPage.DoublePage{grid-column:span 2}}#Chapter.FluidLTR{flex-direction:row;& .MangaPage .PageFunctions{direction:rtl;left:0;right:auto}}#Chapter.FluidRTL{flex-direction:row-reverse}",$7="#Chapter.Gallery{flex-wrap:wrap;justify-content:center;gap:10px;padding:10px;display:flex}.Gallery .MangaPage{width:auto;min-width:unset;flex:0 auto}.Gallery .MangaPage .PageContent .PageImg{min-width:unset}.Gallery .PageFunctions,.Gallery .separator{display:none}",P7='.PageButton .icon-tabler{vertical-align:sub;width:1rem;height:1rem}.PageButton,.PageButton:visited,.PageButton:link{cursor:pointer;min-height:32px;color:var(--mov-color-on-loud);background-color:var(--mov-color-fill-loud);border-style:solid;border-width:1px;border-color:var(--theme-border-color);border-radius:5px;padding:2px;text-decoration:none}.PageButton:active,.PageButton:hover{opacity:.8}.PageButton[selected]{background-color:var(--mov-color-fill-normal);color:var(--mov-color-on-normal);border:1px solid var(--theme-border-color)}.PageButton.hidden{display:none}.MangaPage{text-align:center;width:100%;min-width:100%;min-height:22px;line-height:0;display:inline-block}.PageContent{text-align:center;max-width:100%;height:100%;transition:all .3s ease-in-out;display:inline-block;overflow:auto hidden}.MangaPage.hide .PageContent{height:0}.PageContent .PageImg[src=""],.PageContent .PageImg:not([src]),.PageContent .PageImg.imgBroken{background-position:50%;background-repeat:no-repeat;background-size:20%;background-color:var(--theme-hightlight-color);text-align:center;vertical-align:top;width:40vw;height:80vh;color:var(--theme-text-color);min-width:40vw;max-width:100%;min-height:50vh;max-height:100%;margin:0;font-size:16px;line-height:80vh;display:inline-block;position:relative}.PageContent .PageImg[src=""]:before,.PageContent .PageImg:not([src]):before,.PageContent .PageImg.imgBroken:before{content:attr(alt);white-space:pre-wrap;text-align:center;color:var(--theme-text-color);font-size:16px;position:absolute;top:40%;left:50%;transform:translate(-50%,-50%)}.PageFunctions{justify-content:flex-end;align-items:center;gap:3px;margin:0;padding:0;font-family:monospace;display:flex;position:absolute;right:0}.PageFunctions>.PageIndex{background-color:var(--mov-color-fill-loud);color:var(--mov-color-on-loud);text-align:center;border-radius:5px;min-width:20px;padding:3px 5px;line-height:1rem;display:inline-block}.PageFunctions .PageButton{opacity:.5;border-width:0;justify-content:center;align-items:center;min-height:auto;margin:0;padding:3px;display:flex}.PageFunctions:hover .PageButton{opacity:1}.PageFunctions .PageButton:hover{opacity:.9}#Chapter.Vertical .separator{text-align:center;align-items:center;font-style:italic;display:flex}#Chapter.Vertical .separator:before,#Chapter.Vertical .separator:after{content:"";border-bottom:1px solid var(--theme-text-color);flex:1}#Chapter.Vertical.separator:not(:empty):before{margin-right:.25em}#Chapter.Vertical.separator:not(:empty):after{margin-left:.25em}#Chapter:not(.separator) .separator,#Chapter:not(.Vertical) .separator{display:none}',D7="#MangaOnlineViewer{color:var(--theme-body-text-color);background-color:var(--theme-body-background);margin:0;padding:0;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:16px;line-height:20px}a,a:link,a:visited,a:active,a:focus{color:var(--theme-body-text-color);text-decoration:none}img{vertical-align:middle;border:0;height:auto}",B7=":root{--theme-primary-color:#007bff;--theme-primary-text-color:#fff;--theme-secondary-color:#6c757d;--theme-secondary-text-color:#fff;--theme-body-background:#212529;--theme-body-text-color:#f8f9fa;--theme-text-color:#f8f9fa;--theme-background-color:#212529;--theme-hightlight-color:#343a40;--theme-border-color:#495057;--mov-color-fill-quiet:#ced4da;--mov-color-fill-normal:#adb5bd;--mov-color-fill-loud:#007bff;--mov-color-border-quiet:#adb5bd;--mov-color-border-normal:#6c757d;--mov-color-border-loud:#495057;--mov-color-on-quiet:#343a40;--mov-color-on-normal:#fff;--mov-color-on-loud:#fff;--mov-color-mix-hover:#00000014;--mov-color-mix-active:#00000029}.light{--theme-body-background:#f8f9fa;--theme-body-text-color:#212529;--theme-text-color:#212529;--theme-background-color:#f8f9fa;--theme-hightlight-color:#e9ecef;--theme-border-color:#dee2e6;--mov-color-fill-quiet:#f8f9fa;--mov-color-fill-normal:#e9ecef;--mov-color-fill-loud:#007bff;--mov-color-border-quiet:#e9ecef;--mov-color-border-normal:#dee2e6;--mov-color-border-loud:#adb5bd;--mov-color-on-quiet:#6c757d;--mov-color-on-normal:#fff;--mov-color-on-loud:#fff;--mov-color-mix-hover:#0000001a;--mov-color-mix-active:#0003}",z7=It`
  .PageContent .PageImg[src=''],
  .PageContent .PageImg:not([src]) {
    background-image: url('${Ie(ea(Ol))}');
  }

  .PageContent .PageImg.imgBroken {
    background-image: url('${Ie(ea(Tl))}');
  }

  ${Ie(B7)}
  ${Ie(D7)}
  ${Ie(O7)}
  ${Ie(P7)}
  ${Ie(R7)}
  ${Ie(L7)}
  ${Ie($7)}
  ${Ie(O1)}
  ${Ie(T7)}
`,N7=(t="#MangaOnlineViewer",e=Q("theme"))=>{const r=l1(e),i=Qi(e),o=Q("colorScheme")==="dark"?r[8]:r[2],s=Qi(o);return It`
    :where(:root),
    ${Ie(t)}, .dark,
    ${Ie(t)}.dark {
      --theme-primary-color: ${Ie(e)};;
      --theme-primary-text-color: ${Ie(i)};;
      --theme-secondary-color: ${Ie(o)};;
      --theme-secondary-text-color: ${Ie(s)};;

      color-scheme: dark;
      --theme-body-background: ${Ie(Pt.dark[600])};;
      --theme-body-text-color: ${Ie(Pt.dark[50])};;
      --theme-text-color: ${Ie(Pt.dark[50])};;
      --theme-background-color: ${Ie(Pt.dark[600])};;
      --theme-hightlight-color: ${Ie(Pt.dark[500])};;
      --theme-border-color: ${Ie(Pt.dark[400])};;

      --mov-color-fill-quiet: ${Ie(r[9])};;
      --mov-color-fill-normal: var(--theme-secondary-color, ${Ie(r[8])};);
      --mov-color-fill-loud: var(--theme-primary-color);
      --mov-color-border-quiet: ${Ie(r[8])};;
      --mov-color-border-normal: ${Ie(r[7])};;
      --mov-color-border-loud: ${Ie(r[6])};;
      --mov-color-on-quiet: ${Ie(r[4])};;
      --mov-color-on-normal: var(--theme-secondary-text-color, ${Ie(r[3])};);
      --mov-color-on-loud: var(--theme-primary-text-color, white);

      --mov-color-mix-hover: black 8%;
      --mov-color-mix-active: black 16%;
    }

    .light,
    ${Ie(t)};.light {
      color-scheme: light;
      --theme-body-background: ${Ie(Pt.gray[50])};;
      --theme-body-text-color: ${Ie(Pt.gray[900])};;
      --theme-text-color: ${Ie(Pt.gray[900])};;
      --theme-background-color: ${Ie(Pt.gray[50])};;
      --theme-hightlight-color: ${Ie(Pt.gray[500])};;
      --theme-border-color: ${Ie(Pt.gray[100])};;

      --mov-color-fill-quiet: ${Ie(r[0])};;
      --mov-color-fill-normal: var(--theme-secondary-color, ${Ie(r[1])};);
      --mov-color-fill-loud: var(--theme-primary-color);
      --mov-color-border-quiet: ${Ie(r[1])};;
      --mov-color-border-normal: ${Ie(r[2])};;
      --mov-color-border-loud: ${Ie(r[4])};;
      --mov-color-on-quiet: ${Ie(r[6])};;
      --mov-color-on-normal: var(--theme-secondary-text-color, ${Ie(r[3])};);
      --mov-color-on-loud: var(--theme-primary-text-color, white);

      --mov-color-mix-hover: black 10%;
      --mov-color-mix-active: black 20%;
    }
  `},H7="#StartMOV{all:revert;backface-visibility:hidden;color:#fff;cursor:pointer;text-align:center;z-index:105000;background-image:linear-gradient(90deg,#667eea,#764ba2,#6b8dd6,#8e37d7);background-size:300% 100%;border:none;border-radius:10px;width:80%;min-height:50px;margin:0 auto;padding:.5rem 1rem;font-size:32px;transition:all .4s ease-in-out;position:fixed;bottom:0;left:0;right:0;box-shadow:0 4px 15px #744fa8bf}#StartMOV:hover{background-position:100% 0;transition:all .4s ease-in-out}#StartMOV:focus{outline:none}#pagesSliderVal{text-align:center;margin-top:15px;font-weight:700;display:block}",Vn=class extends lt{constructor(...e){super(...e),this.mangaPages=0,this.begin=1,this.timeoutMs=3e3,this.status="initial-prompt"}static{this.styles=[Ie(H7)]}connectedCallback(){super.connectedCallback(),this.status==="initial-prompt"&&(this.timeoutId=window.setTimeout(()=>{this.handleStart()},this.timeoutMs))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timeoutId)}handleStart(){window.clearTimeout(this.timeoutId),this.dispatchEvent(new CustomEvent("start",{detail:null}))}handleLateStart(e,r){this.dispatchEvent(new CustomEvent("start",{detail:{begin:e,end:r}}))}handleButtonCLick(){this.status="late-start-prompt"}handleDialogClose(e){e.stopPropagation(),window.clearTimeout(this.timeoutId),this.status="late-start-button"}render(){switch(this.status){case"late-start-button":return this.renderLateStartButton();case"late-start-prompt":return this.renderLateStartPrompt();default:return this.renderInitialPrompt()}}renderInitialPrompt(){return oe`
      <mov-dialog
        ?open=${this.status==="initial-prompt"}
        icon="info"
        @close=${this.handleDialogClose}
      >
        <span slot="label">${K("STARTING")}</span>
        <div style="padding: 1rem;">${K("WAITING")}</div>
        <div
          slot="footer"
          style="display: flex; justify-content: space-between; padding: 0.5rem 1rem 1rem;"
        >
          <mov-button
            @click=${this.handleDialogClose}
            style="--mov-color-fill-loud: ${Pt.red[700]}; --mov-color-on-loud: white;"
          >
            Cancel
          </mov-button>
          <mov-button
            @click=${this.handleStart}
            style="--mov-color-fill-loud: ${Pt.green[700]}; --mov-color-on-loud: white;"
          >
            Start Now
          </mov-button>
        </div>
      </mov-dialog>
    `}renderLateStartButton(){return oe`
      <button
        id="StartMOV"
        @click=${this.handleButtonCLick}
      >
        ${K("BUTTON_START")}
      </button>
    `}renderLateStartPrompt(){this.beginPage??=this.begin,this.endPage??=this.mangaPages;const e=r=>{this.beginPage=r.detail.value[0],this.endPage=r.detail.value[1]};return oe`
      <mov-dialog
        ?open=${this.status==="late-start-prompt"}
        icon="question"
        @close=${this.handleDialogClose}
      >
        <span slot="label">${K("STARTING")}</span>
        <div style="padding: 1rem;">
          ${K("CHOOSE_BEGINNING")}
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
            style="--mov-color-fill-loud: ${Pt.red[700]}; --mov-color-on-loud: white;"
          >
            Close
          </mov-button>
          <mov-button
            @click=${()=>this.handleLateStart(this.beginPage??0,this.endPage??this.mangaPages)}
            style="--mov-color-fill-loud: ${Pt.green[700]}; --mov-color-on-loud: white;"
          >
            Run
          </mov-button>
        </div>
      </mov-dialog>
    `}};z([X({type:Number,reflect:!0})],Vn.prototype,"mangaPages",void 0),z([X({type:Number,reflect:!0})],Vn.prototype,"begin",void 0),z([X({type:Number})],Vn.prototype,"timeoutMs",void 0),z([X({type:String,reflect:!0})],Vn.prototype,"status",void 0),z([Vt()],Vn.prototype,"beginPage",void 0),z([Vt()],Vn.prototype,"endPage",void 0),Vn=z([pt("script-startup")],Vn);function F7(t){if(!t?.parentNode)return t;const e=t.cloneNode(!0);return t.parentNode.replaceChild(e,t),e}var G7=t=>{t.getAttributeNames().forEach(e=>{t?.removeAttribute(e)})},W7=(...t)=>{t?.forEach(G7),t?.forEach(F7)};function U7(t,e){return e||(e=t.slice(0)),Object.freeze(Object.defineProperties(t,{raw:{value:Object.freeze(e)}}))}var V1,bs=class extends lt{constructor(...e){super(...e),this.loadMode="wait"}static{this.styles=[It``,Ie(z7)]}async start(e,r){this.manga&&(document.documentElement.hasAttribute("mov")||(W7(document.documentElement,document.head,document.body),document.documentElement.setAttribute("mov","")),window.scrollTo(0,0),Fe("manga",{...this.manga,begin:e??this.manga.begin,pages:r??this.manga.pages}))}firstUpdated(){this.loadMode==="always"&&this.start(),u7(),l7()}render(){const e=me("manga"),r=me("dialog");return oe`
      <style>
        ${N7()}
      </style>
      <div
        id="MangaOnlineViewer"
        class="${Ct({[Q("colorScheme")]:!0,hideControls:Q("hidePageControls"),bookmarked:!!Di(),[me("device")]:!0})}"
        style="${sn({[`padding-${Q("navbar")}`]:"34px"})}"
        .locale="${Q("locale")}"
      >
        ${e?oe` <reader-header .manga=${e}></reader-header>
              ${C7(e)}
              <navbar-thumbnails .mode=${Q("navbar")}></navbar-thumbnails>
              <manga-pagination
                .mode="${Q("pagination")}"
                .startPage=${e.begin}
                .totalPages=${e.pages}
                .currentPage=${me("currentPage")}
                .next=${e.next}
                .prev=${e.prev}
              ></manga-pagination>
              <keybindings-panel></keybindings-panel>
              <bookmark-panel></bookmark-panel>
              <settings-panel></settings-panel>
              <moaqz-toaster dismissable></moaqz-toaster>`:oe(V1||(V1=U7([` <script-startup
              .mangaPages="`,`"
              begin="`,`"
              status="`,`"
              @start=`,`
            ><\/script-startup>`])),this.manga?.pages,this.manga?.begin,this.loadMode==="never"?"late-start-button":"initial-prompt",i=>{this.start(i.detail?.begin,i.detail?.end)})}
        ${r?oe`
              <mov-dialog
                open
                .icon=${r.icon}
                @close=${()=>Fe("dialog",null)}
              >
                <span slot="label">${r.title}</span>
                ${r.content} ${r.footer}
              </mov-dialog>
            `:""}
      </div>
    `}};z([X({type:String,reflect:!0})],bs.prototype,"loadMode",void 0),z([X({type:Object})],bs.prototype,"manga",void 0),bs=z([pt("manga-online-viewer"),(0,io.useStores)(Dt,Ri,cr)],bs);var V7=`/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */
html{-webkit-text-size-adjust:100%;line-height:1.15}body{margin:0}main{display:block}h1{margin:.67em 0;font-size:2em}hr{box-sizing:content-box;height:0;overflow:visible}pre{font-family:monospace;font-size:1em}a{background-color:#0000}abbr[title]{border-bottom:none;text-decoration:underline dotted}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace;font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}img{border-style:none}button,input,optgroup,select,textarea{margin:0;font-family:inherit;font-size:100%;line-height:1.15}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted buttontext}fieldset{padding:.35em .75em .625em}legend{box-sizing:border-box;color:inherit;white-space:normal;max-width:100%;padding:0;display:table}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}details{display:block}summary{display:list-item}template,[hidden]{display:none}`,q7="#nprogress{pointer-events:none}#nprogress .bar{z-index:1031;background:#29d;width:100%;height:2px;position:fixed;top:0;left:0}#nprogress .peg{opacity:1;width:100px;height:100%;display:block;position:absolute;right:0;-webkit-transform:rotate(3deg)translateY(-4px);-ms-transform:rotate(3deg)translateY(-4px);transform:rotate(3deg)translateY(-4px);box-shadow:0 0 10px #29d,0 0 5px #29d}#nprogress .spinner{z-index:1031;display:block;position:fixed;top:15px;right:15px}#nprogress .spinner-icon{box-sizing:border-box;border:2px solid #0000;border-color:#29d #0000 #0000 #29d;border-radius:50%;width:18px;height:18px;-webkit-animation:.4s linear infinite nprogress-spinner;animation:.4s linear infinite nprogress-spinner}.nprogress-custom-parent{position:relative;overflow:hidden}.nprogress-custom-parent #nprogress .spinner,.nprogress-custom-parent #nprogress .bar{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0)}to{-webkit-transform:rotate(360deg)}}@keyframes nprogress-spinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}",Z7="#nprogress .bar{z-index:1031;background:#29d;width:100%;height:4px;position:fixed;top:0;left:0}html[mov] body>:not(manga-online-viewer,#nprogress){display:none!important}html[mov]{all:unset;font-size:16px}",j7=[V7,q7,Z7].join(`
`);async function K7([t,e]){Se(`Found Pages: ${e.pages} in ${t?.name}`),e.title||(e.title=document.querySelector("title")?.textContent?.trim()),e.begin=Di()??e.begin??1,e.before!==void 0&&(er("Executing Preparation"),await e.before(e.begin??0)),document.head.innerHTML+=I4("externals",j7),nm(unsafeWindow.customElements.whenDefined("manga-online-viewer"),1e4).then(()=>{const r=document.createElement("manga-online-viewer");r.loadMode=t?.start??Q("loadMode"),r.manga=e,document.body.appendChild(r),Se("Viewer Ready",r)}).catch(r=>Se("Define WebComponent failed",r))}async function Y7(t){Se(`Starting ${cl.script.name} ${cl.script.version} on ${ya()} ${Yp()} with ${Xp()}`),Se(t.length,"Known Manga Sites:",t);const e=t.filter(i=>i.url.test(window.location.href));Se(e.length,"Found sites:",e);const r=e.map(async i=>{Se(`Testing site: ${i.name}`),await im(i),er(i.name,"Passed");const o=await i.run();if(er("Processed site:",i,o),o.pages>0)return[i,o];throw new Error(`${i.name} found ${o.pages} pages`)});try{const i=await Promise.any(r);er("Going with",i[0].name),K7(i)}catch(i){if(i instanceof AggregateError){Se("All sites failed to run:");for(const o of i.errors)Se(o.message)}else Se("An unexpected error occurred:",i)}}var X7={eq:(t,e)=>t.textContent?.trim()===e,starts:(t,e)=>!!t.textContent?.trim()?.startsWith(e),ends:(t,e)=>!!t.textContent?.trim()?.endsWith(e)};function q1(t,e,r){const i=X7[r];if(!i)throw new Error(`Invalid matcherKey: ${r}`);return[...document.querySelectorAll(t)].filter(o=>Ce.default.castArray(e).some(s=>i(o,s)))}function J7(t,e,r){return q1(t,e,r)?.[0]}function Vc(t,e,r,i="a"){return J7(t,e,r)?.closest(i)??null}var Z1=(t,e)=>q1(t,e,"eq"),vi=(t,e,r="a")=>Vc(t,e,"eq",r),qc=(t,e,r="a")=>Vc(t,e,"starts",r),Q7=(t,e,r="a")=>Vc(t,e,"ends",r),e8={name:"Asura Scans",url:/https?:\/\/(www.)?(asurascans|asuracomics).(com|net)\/.+/,homepage:"https://asurascans.com/",language:[ze.ENGLISH],category:He.MANGA,waitEle:'astro-island[component-url*="ChapterReader"]',run(){const t=document.querySelector('astro-island[component-url*="ChapterReader"]'),e=JSON.parse(t?.getAttribute("props")||"{}"),r=e.seriesSlug?.[1],i=(e.pages?.[1]||[]).map(o=>o[1]?.url?.[1]).filter(Boolean);return{title:`${e.seriesName?.[1]} - Chapter ${e.chapterName?.[1]}`,series:`/comics/${r}`,pages:i.length,prev:vi("span","Prev","a")?.getAttribute("href")||document.querySelector('link[rel="prev"]')?.getAttribute("href")||void 0,next:vi("span","Next","a")?.getAttribute("href")||document.querySelector('link[rel="next"]')?.getAttribute("href")||void 0,listImages:i}}},t8={name:"Batoto",url:/https?:\/\/(?:www\.)?(?:fto|jto|hto|dto|mto|wto|bato|battwo|batotwo|comiko|batocomic|readtoto|zbato|xbato|mangatoto)\.(?:to|com|net|org)\/(chapter|title).*/,homepage:"https://rentry.co/batoto",language:[ze.ENGLISH],category:He.MANGA,waitEle:'div[name="image-item"] img, .page-img',run(){if(window.location.pathname.startsWith("/title")){window.location.search!=="?load=2"&&(window.location.search="?load=2");const e=[...document.querySelectorAll('div[name="image-item"] img')];return{title:document.querySelector("h6")?.textContent?.trim(),series:document.querySelector("h3 a")?.getAttribute("href"),pages:e.length,prev:Q7("span","Prev Chapter","a")?.getAttribute("href"),next:qc("span","Next Chapter","a")?.getAttribute("href"),listImages:e.map(r=>r.getAttribute("src")??"")}}const t=[...document.querySelectorAll(".page-img")];return{title:document.querySelector(".nav-title a")?.textContent?.trim(),series:document.querySelector(".nav-title a")?.getAttribute("href"),pages:t.length,prev:document.querySelector(".nav-prev a")?.getAttribute("href"),next:document.querySelector(".nav-next a")?.getAttribute("href"),listImages:t.map(e=>e.getAttribute("src")??"")}}},r8={name:"BilibiliComics",url:/https?:\/\/(www\.)?(bilibilicomics).net\/episode\/.+/,homepage:"https://www.bilibilicomics.net/",language:[ze.ENGLISH],category:He.MANGA,waitEle:"#__NUXT_DATA__",async run(){const t=JSON.parse(document.querySelector("#__NUXT_DATA__")?.innerHTML??"").filter(e=>typeof e=="string"&&/.(png|jpg|jpeg|gif|bmp|webp)$/i.exec(e));return{title:document.querySelector(".chapterTitle")?.textContent?.trim(),series:document.querySelector(".book-name")?.getAttribute("href"),pages:t.length,prev:document.querySelectorAll(".pre-next-btns").item(0)?.getAttribute("href"),next:document.querySelectorAll(".pre-next-btns").item(2)?.getAttribute("href"),listImages:t.map(e=>`https://static.comicfans.io/${e}`)}}},n8={name:"Comick",url:/https?:\/\/(www\.)?comick.io\/.+/,homepage:"https://comick.io/",language:[ze.ENGLISH],category:He.MANGA,waitFunc(){return/\/([^/]+)-chapter.+$/.test(window.location.pathname)},waitEle:"#__NEXT_DATA__",waitTime:3e3,run(){const t=JSON.parse(document.getElementById("__NEXT_DATA__")?.innerHTML??"")?.props?.pageProps,e=t?.chapter?.md_images?.map(r=>`https://meo.comick.pictures/${r?.b2key}`);return{title:t?.seoTitle??`${t.chapter?.md_comics?.title} ${t?.chapter?.chap}`,series:`/comic/${t?.chapter?.md_comics?.slug}`,pages:e?.length,prev:t?.prev?.href,next:t?.next?.href,listImages:e}}};async function i8(t){try{const e=await(await fetch(t)).blob();return new Promise((r,i)=>{const o=new FileReader;o.onloadend=()=>r(o.result),o.onerror=i,o.readAsDataURL(e)})}catch(e){return console.error(`Failed to convert blob URL ${t} to data URL:`,e),t}}async function o8(t,e,r){const i=document.createElement("div");i.style.cssText="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(33, 37, 41, 0.95); z-index: 999999; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; font-family: sans-serif; font-size: 20px;",i.innerHTML=`
    <div style="font-size: 24px; font-weight: bold; margin-bottom: 20px;">MangaOnlineViewer</div>
    <div id="mov-loading-text">Preparing pages...</div>
    <div style="margin-top: 20px; width: 200px; height: 6px; background: #495057; border-radius: 3px; overflow: hidden;">
      <div id="mov-loading-bar" style="width: 0; height: 100%; background: #37b24d; transition: width 0.1s;"></div>
    </div>
  `,document.body.appendChild(i);const o=(u,h)=>{const f=h>0?Math.round(u/h*100):0,m=document.getElementById("mov-loading-text"),g=document.getElementById("mov-loading-bar");m&&(m.textContent=`Scrolling and waiting for pages to load: ${u} / ${h||"?"}`),g&&(g.style.width=h>0?`${f}%`:"50%")};o(0,t);const s=window.scrollY,l=[];try{for(let u=0;u<t;u++){let h=null,f=0;for(;f<5e3;){const b=[...document.querySelectorAll("img")].filter(e);if(b[u]){h=b[u];break}await new Promise(k=>setTimeout(k,100)),f+=100}if(!h){Se(`Failed to find image element for page ${u+1}`);continue}h.scrollIntoView({behavior:"auto",block:"center"});let m=0,g="";for(;m<5e3;){const b=h.src||h.getAttribute("src")||"";if(b&&r(b)&&(h.naturalWidth>250||h.complete)){const k=h.naturalWidth||h.width||0;if(k===0||k>=250){g=b;break}}await new Promise(k=>setTimeout(k,100)),m+=100}g?l.push(g):(Se(`Timeout waiting for image ${u+1} to load`),l.push(h.src||h.getAttribute("src")||"")),o(l.length,t)}}finally{window.scrollTo(0,s),i.remove()}if(l.length===0)throw new Error("No images collected from the page");return await Promise.all(l.map(async u=>u.startsWith("blob:")?await i8(u):u))}var ws=null;if(typeof window<"u"&&window.location.hostname.includes("comix.to")){const t=JSON.parse;JSON.parse=(e,r)=>{const i=t(e,r);try{i?.result?.pages&&(ws=i.result.pages,Se("Intercepted chapter pages data from JSON.parse",ws))}catch{}return i}}function a8(){const t=document.querySelector("#app-root");if(!t)return null;const e=Object.keys(t).find(i=>i.startsWith("__reactContainer")||i.startsWith("__reactFiber"));if(!e)return null;const r=[t[e]];for(;r.length>0;){const i=r.pop();if(i){if(i.stateNode?.props){const o=i.stateNode.props.client;if(o&&typeof o.getQueryCache=="function"){const s=o.getQueryCache().getAll();for(const l of s){const u=l.state.data;if(u?.result?.pages)return u.result.pages}}}if(i.memoizedProps){const o=i.memoizedProps.client||i.memoizedProps.value;if(o&&typeof o.getQueryCache=="function"){const s=o.getQueryCache().getAll();for(const l of s){const u=l.state.data;if(u?.result?.pages)return u.result.pages}}}i.child&&r.push(i.child),i.sibling&&r.push(i.sibling)}}return null}function s8(){const t=document.querySelector("#app-root");if(!t)return null;const e=Object.keys(t).find(i=>i.startsWith("__reactContainer")||i.startsWith("__reactFiber"));if(!e)return null;const r=[t[e]];for(;r.length>0;){const i=r.pop();if(!i)continue;const o=s=>{if(s&&typeof s.getQueryCache=="function"){const l=s.getQueryCache().getAll();for(const u of l){const h=u.state.data;if(h){if(Array.isArray(h)&&h.length>0&&(h[0].chapterNumber!==void 0||h[0].number!==void 0))return h;if(h.result&&Array.isArray(h.result.items)&&h.result.items.length>0){const f=h.result.items[0];if(f.chapterNumber!==void 0||f.number!==void 0||f.mangaId!==void 0)return h.result.items}}}}return null};if(i.stateNode?.props){const s=o(i.stateNode.props.client);if(s)return s}if(i.memoizedProps){const s=o(i.memoizedProps.client||i.memoizedProps.value);if(s)return s}i.child&&r.push(i.child),i.sibling&&r.push(i.sibling)}return null}function l8(){const t=document.querySelector('select[aria-label*="page" i], select[class*="page" i], select[id*="page" i]');return t?t.querySelectorAll("option").length:0}function c8(){const t=[...document.querySelectorAll("span, div, button, option")];for(const e of t){const r=e.textContent||"",i=/^\s*1\s*(?:\/|of)\s*(\d+)\s*$/i.exec(r.trim());if(i){const o=parseInt(i[1],10);if(o>0&&o<500)return o}}return 0}function d8(){const t=[...document.querySelectorAll("a")];let e=null,r=null;for(const i of t){const o=i.getAttribute("href");if(!o?.includes("/title/")||!/\/\d+-chapter-/.test(o))continue;const s=(i.textContent||"").toLowerCase().trim(),l=(i.getAttribute("aria-label")||"").toLowerCase();(s.includes("next")||l.includes("next")||i.querySelector('[class*="next"]')||i.querySelector('[class*="right"]'))&&(e=o),(s.includes("prev")||s.includes("previous")||l.includes("prev")||l.includes("previous")||i.querySelector('[class*="prev"]')||i.querySelector('[class*="left"]'))&&(r=o)}return{prev:r,next:e}}function u8(){const t=[...document.querySelectorAll("a")],e=[];for(const h of t){const f=h.getAttribute("href");if(!f?.includes("/title/")||!/\/\d+-chapter-/.test(f))continue;const m=/-chapter-(\d+(\.\d+)?)/.exec(f);m&&e.push({href:f,num:parseFloat(m[1])})}if(e.length===0)return{prev:null,next:null};const r=new Set,i=e.filter(h=>{const f=h.href.split("#")[0].split("?")[0];return r.has(f)?!1:(r.add(f),!0)});i.sort((h,f)=>h.num-f.num);const o=window.location.pathname.split("#")[0].split("?")[0],s=i.findIndex(h=>h.href.includes(o)||o.includes(h.href));let l=null,u=null;return s!==-1&&(s>0&&(l=i[s-1].href),s<i.length-1&&(u=i[s+1].href)),{prev:l,next:u}}function h8(){const{prev:t,next:e}=d8();return t||e?{prev:t,next:e}:u8()}function j1(t){if(!t.closest("#app-root")&&!t.closest(".rpage-body"))return!1;const e=t.src||t.getAttribute("src")||"";if(!e||e.includes("avatar")||e.includes("logo")||e.includes("icon")||e.includes("placeholder")||e.startsWith("data:image/svg+xml"))return!1;const r=t.naturalWidth||t.width||0;return!(r>0&&r<250)}function f8(t){return!t||t.includes("placeholder")||t.startsWith("data:image/svg+xml")||t.includes("loading")?!1:t.startsWith("data:")||t.startsWith("blob:")||t.includes("comix.to")||t.includes("static.comix.to")||t.includes("wowpic")}var p8={name:"Comix.to",homepage:"https://comix.to/",url:/https?:\/\/comix\.to\/(title|comic)\/.+\/.+/,language:ze.ENGLISH,category:He.MANGA,async run(){let t=0,e=null,r=null;for(;t<5e3&&(e||(e=a8()),r||(r=s8()),!(e&&r));)await new Promise(A=>setTimeout(A,100)),t+=100;!e&&ws&&(e=ws);let i=e?.items?.length||0;i===0&&(i=l8()),i===0&&(i=c8()),i===0&&(i=[...document.querySelectorAll("#app-root img, .rpage-body img")].filter(j1).length||40),Se(`Identified expected page count: ${i}`);const o=await o8(i,j1,f8),s=document.getElementById("initial-data"),l=s?JSON.parse(s.textContent||"{}"):{};let u="",h="";if(l.queries)for(const A of Object.keys(l.queries)){const S=l.queries[A];if(S?.title&&S.url){u=S.title,h=S.url;break}}u||(u=document.querySelector("title")?.textContent?.trim()||""),h||(h=document.querySelector('a[href^="/title/"]:not([href*="-chapter-"])')?.getAttribute("href")||"");let f=null,m=null;const g=/\/title\/([^/]+)/.exec(window.location.pathname),b=g?g[1]:"",k=/\/(\d+)-chapter-/.exec(window.location.pathname),v=k?parseInt(k[1],10):0;if(r&&v&&b){const A=E=>parseFloat(E.number??E.chapterNumber??"0"),S=[...r].sort((E,I)=>A(E)-A(I)),_=S.findIndex(E=>parseInt(E.id,10)===v);if(_!==-1){if(_>0){const E=S[_-1],I=E.number??E.chapterNumber;f=`/title/${b}/${E.id}-chapter-${I}`}if(_<S.length-1){const E=S[_+1],I=E.number??E.chapterNumber;m=`/title/${b}/${E.id}-chapter-${I}`}}}if(!f&&!m){const A=h8();f=A.prev,m=A.next}return{title:u,series:h,pages:o.length,prev:f,next:m,listImages:o}}},m8={name:"DemonicScans",url:/https?:\/\/(www\.)?demonicscans\.org\/(title\/.+\/chapter\/.+|chaptered\.php\?manga=\d+&chapter=.+)/,homepage:"https://demonicscans.org/",language:[ze.ENGLISH],category:He.MANGA,waitEle:'img.imgholder[src*="cdn.demoniclibs.com"]',async run(){const t=[...document.querySelectorAll('img.imgholder[src*="cdn.demoniclibs.com"]')].map(e=>e.getAttribute("data-src")||e.getAttribute("src")||"");return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector("h1 a")?.getAttribute("href"),pages:t.length,prev:document.querySelector(".prevchap")?.getAttribute("href"),next:document.querySelector(".nextchap")?.getAttribute("href"),listImages:t}}},g8={name:"Dynasty-Scans",url:/https?:\/\/(www\.)?dynasty-scans.com\/chapters\/.+/,homepage:"https://dynasty-scans.com/",language:[ze.ENGLISH],category:He.MANGA,run(){return{title:document.querySelector("#chapter-title")?.textContent?.trim(),series:document.querySelector("#chapter-title a")?.getAttribute("href"),pages:unsafeWindow.pages.length,prev:document.querySelector("#prev_link")?.getAttribute("href"),next:document.querySelector("#next_link")?.getAttribute("href"),listImages:unsafeWindow.pages.map(t=>t.image)}}},v8={name:"Flame Comics",url:/https?:\/\/(www.)?(flamecomics).(xyz)\/series\/.+/,homepage:"https://flamecomics.xyz/",language:[ze.ENGLISH],category:He.MANGA,run(){const t="https://cdn.flamecomics.xyz/uploads/images/series",e=JSON.parse(document.getElementById("__NEXT_DATA__")?.innerHTML??""),r=e?.props?.pageProps?.chapter,i=Ce.default.keys(r?.images).map(o=>`${t}/${r?.series_id}/${r?.token}/${r?.images?.[o]?.name}?${r?.unix_timestamp}`);return{title:`${r?.title} ${r?.chapter}`,series:`../${r?.series_id}`,pages:i.length,prev:e?.props?.pageProps?.previous,next:e?.props?.pageProps?.next,listImages:i}}},b8={name:["FoOlSlide","Kireicake"],url:/^(?!.*jaiminisbox).*\/read\/.+/,homepage:["https://github.com/saintly2k/FoOlSlideX","https://reader.kireicake.com"],language:[ze.ENGLISH],obs:"Any Site that uses FoOLSlide",category:He.MANGA,waitEle:"img.open",run(){const t=[...document.querySelectorAll(".topbar_left .dropdown_parent:last-of-type li")],e=t.findIndex(l=>{const u=l.querySelector("a")?.getAttribute("href");return u?window.location.href.startsWith(u):!1}),r=[...document.querySelectorAll(".topbar_right .dropdown li")],i=[...document.querySelectorAll(".inner img:not(.open)")],o=i.length>1?i.length:r.length,s={title:t.at(e)?.querySelector("a")?.textContent?.trim()??document.querySelector("title")?.textContent?.trim(),series:document.querySelector("div.tbtitle div.text a")?.getAttribute("href"),pages:o,prev:t.at(e+1)?.querySelector("a")?.getAttribute("href"),next:t.at(e-1)?.querySelector("a")?.getAttribute("href")};return i.length>1?{...s,listImages:i.map(l=>l.getAttribute("src")??"")}:{...s,listPages:Array(o).fill(0).map((l,u)=>`${window.location.href.replace(/\/\d+$/,"")}/${u+1}`),img:"img.open"}}},w8={name:["Ikigai Mangas - EltaNews","Ikigai Mangas - Ajaco"],url:/https?:\/\/(visorikigai|visualikigai).(ajaco|eltanews|foodib|jobswu).(com|net|site)\/capitulo\/\d+/,homepage:["https://visorikigai.eltanews.com/","https://visorikigai.ajaco.net/"],language:[ze.SPANISH],category:He.MANGA,run(){const t=document.querySelector('script[type="qwik/json"]')?.textContent?.match(/http[^'"]+webp/gi)??[];return{title:document.querySelector("title")?.text.replace(" — Manga en línea | MangaOni",""),pages:t?.length,prev:vi("span","Siguiente")?.getAttribute("href"),next:vi("span","Anterior")?.getAttribute("href"),listImages:t}}},_8=t=>new Promise(e=>setTimeout(e,t));async function y8(t){const e=document.querySelector(".reader-content"),r=new Set,i=2e3,o=200;if(!e)return console.error("Error: '.reader-content' container not found."),[];let s=0;for(;r.size<t&&s<o;){e.scrollTop+=i,s++,await _8(300);const l=document.querySelectorAll(".reader-page img");for(const u of l){const h=u.getAttribute("src");h&&h.length>0&&r.add(h)}if(console.log(`Attempt ${s}: Collected ${r.size} of ${t} sources.`),e.scrollHeight-e.clientHeight<=e.scrollTop&&r.size<t){console.warn(`Reached end of scrollable content. Stopping with ${r.size} sources.`);break}}return Array.from(r)}var k8={name:"Kagane",homepage:"https://kagane.org/",url:/https:\/\/(www\.)?kagane\.org\/series\/.+\/reader\/.+/,language:ze.ENGLISH,category:He.MANGA,waitEle:".reader-page img",async run(){const t=window.location.href,e=t.match(/series\/([^/]+)/)?.[1],r=t.match(/reader\/([^/]+)/)?.[1],i=localStorage.getItem("rsch_did"),o={};i&&(o["X-Rsch-Did"]=i);const s=await fetch(`https://api.kagane.org/api/v1/series/${e}`,{headers:o}).then(g=>g.json()),l=(await fetch(`https://api.kagane.org/api/v1/books/${e}`,{headers:o}).then(g=>g.json())).data.content,u=l.find(g=>g.id===r),h=l.findIndex(g=>g.id===r),f=l[h+1],m=l[h-1];return{title:`${s.data.name} - ${u?.metadata?.title}`,series:`/series/${e}`,pages:u?.media?.pagesCount??0,prev:f?`/series/${e}/books/${f.id}`:void 0,next:m?`/series/${e}/books/${m.id}`:void 0,listImages:await y8(u?.media?.pagesCount??0)}}},E8={name:"KuManga",url:/https?:\/\/(www\.)?kumanga.com\/manga\/leer\/.+/,homepage:"https://www.kumanga.com/",language:[ze.SPANISH],category:He.MANGA,run(){const t=document.querySelectorAll("select").item(1).querySelector("option[selected]");return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector("h2 a")?.getAttribute("href"),pages:unsafeWindow.pUrl.length,prev:`/manga/leer/${t?.previousElementSibling?.getAttribute("value")}`,next:`/manga/leer/${t?.nextElementSibling?.getAttribute("value")}`,listImages:unsafeWindow.pUrl.map(e=>e.imgURL)}}},S8={name:"LectorXD",url:/https?:\/\/(www\.)?lectorxd\.com\/.+\/leer\/.+/,homepage:"https://lectorxd.com/",language:[ze.SPANISH],category:He.MANGA,waitEle:".page-container img, img.page-image, .page-container, astro-island",run(){let t=[...document.querySelectorAll('.page-container img, img.page-image, .page-image img, div[class*="page-container"] img')].map(e=>e.getAttribute("data-src")||e.getAttribute("src")||"").filter(e=>e.trim().length>0).map(e=>e.startsWith("http")?e:new URL(e,window.location.href).href);if(t.length===0){const e=document.querySelector("astro-island")?.getAttribute("props");if(e){const r=e.match(/https?:\/\/[^"'\s\\]+\.(jpg|jpeg|png|webp|avif)[^"'\s\\]*/gi);r&&(t=r)}}return{title:document.querySelector("h1")?.textContent?.trim()||document.title?.replace(/\s*[-|]\s*Lector\s*XD.*$/i,"")?.trim()||void 0,series:document.querySelector('a[href*="/manga/"], a[href*="/manhwa/"], a[href*="/manhua/"], a[href*="/comic/"], a[href*="/series/"]')?.getAttribute("href")||window.location.pathname.replace(/\/leer\/.*/,""),pages:t.length,prev:document.querySelector('a[title*="Anterior" i], a[aria-label*="Anterior" i], a[name*="anterior" i]')?.getAttribute("href")||qc("a, span, button","Anterior")?.getAttribute("href")||document.querySelector('link[rel="prev"]')?.getAttribute("href")||void 0,next:document.querySelector('a[title*="Siguiente" i], a[aria-label*="Siguiente" i], a[name*="siguiente" i]')?.getAttribute("href")||qc("a, span, button","Siguiente")?.getAttribute("href")||document.querySelector('link[rel="next"]')?.getAttribute("href")||void 0,listImages:t}}},x8={name:"LeerCapitulo",url:/https?:\/\/(www\.)?leercapitulo\.co\/leer\/.+/,homepage:"https://www.leercapitulo.co/",language:[ze.SPANISH],category:He.MANGA,waitEle:"#lcPages img, #page_select",run(){const t=document.querySelector("#chapterSelect"),e=t&&t.selectedIndex>=0&&t.selectedIndex<t.options.length-1?t.options[t.selectedIndex+1]?.value:void 0,r=t&&t.selectedIndex>0?t.options[t.selectedIndex-1]?.value:void 0,i=[...document.querySelectorAll("#lcPages img, .lc-pages img")],o=[...document.querySelectorAll("#page_select option")],s=i.length>0?i.map(l=>l.getAttribute("data-src")??l.getAttribute("src")??""):o.map(l=>l.getAttribute("value")??"");return{title:(document.querySelector("h1")?.textContent??document.querySelector("title")?.textContent)?.replace(/\|.+/,"").trim(),series:document.querySelector('a.lc-rbtn--title, a[href*="/manga/"], .chapter-title a')?.getAttribute("href")??void 0,pages:s.length,prev:e??document.querySelector(".pre")?.getAttribute("href")??void 0,next:r??document.querySelector(".next")?.getAttribute("href")??void 0,listImages:s}}},A8={name:"LHTranslation",url:/https?:\/\/(www\.)?lhtranslation.net\/read.+/,homepage:"https://lhtranslation.net/",language:[ze.ENGLISH],category:He.MANGA,run(){const t=document.querySelector(".form-control option:checked"),e=[...document.querySelectorAll("img.chapter-img")];return{title:document.querySelector(".chapter-img.tieude font")?.textContent?.trim(),series:document.querySelector(".navbar-brand.manga-name")?.getAttribute("href"),pages:e.length,prev:t?.nextElementSibling?.getAttribute("value"),next:t?.previousElementSibling?.getAttribute("value"),listImages:e.map(r=>r.getAttribute("src")??"")}}},M8={name:"Local Files",url:/(file:\/\/\/.+(index)?.html)/,homepage:"/index.html?raw=1",language:[ze.RAW],category:He.MANGA,run(t){const e=t??parseInt(/\d+/.exec(window.location.search)?.toString()??"5",10);return{title:"Placeholder Manga Loaded",series:"?reload",pages:document.title==="MangaOnlineViewer Script"?e:0,begin:1,prev:"?pages=50",next:"?pages=1",listImages:[rr(1970,1400,"#2D1657"),rr(985,1400,"#152C55"),rr(985,1400,"#7A1420"),rr(1970,1400,"#806D15"),rr(985,1400,"#0F5B30"),rr(1970,1400,"#1a3e3c"),rr(985,1400,"#480f5b"),rr(985,1400,"#a9bf7a"),rr(985,1400,"#147a56"),rr(1970,1400,"#190343"),rr(985,1400,"#d5b91e"),rr(985,1400,"#836ecd"),rr(985,1400,"#bf19b2"),rr(985,1400,"#152055"),...Array(e).fill(0).map(Aw)]}}},I8={name:"M440",url:/https?:\/\/(www\.)?m440.in\/manga\/.+\/.+\/\d+/,homepage:"https://m440.in/",language:[ze.SPANISH],category:He.MANGA,run(){const t=[...document.querySelectorAll("#all img")],e=document.querySelector("#chapter-list li.active");return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector("#navbar-collapse-1 ul:nth-child(2) a")?.getAttribute("href"),pages:t.length,prev:e?.nextElementSibling?.firstElementChild?.getAttribute("href"),next:e?.previousElementSibling?.firstElementChild?.getAttribute("href"),listImages:t.map(r=>r.getAttribute("data-src")??"")}}},K1=/^([\t\n])*(https?:\/\/)?.+\.(jpg|jpeg|png|gif|bmp|webp).*$/;function Y1(){return[...document.querySelectorAll(".wp-manga-chapter-img, .blocks-gallery-item img, .reading-content img, #chapter-images img, #chapterContent img")].map(t=>{const e=[...t.attributes].filter(r=>/.*(src|url).*/i.test(r.name)&&!/^.*(blank|lazy|loading).*$/.test(r.value));return e.length===0?"":e.find(r=>K1.test(r.value))?.value??t?.getAttribute("src")??""})}var C8={name:["Madara WordPress Plugin","MangaHaus","Isekai Scan","Comic Kiba","Zinmanga","mangatx","Toonily","Mngazuki","JaiminisBox","DisasterScans","ManhuaPlus","TopManhua","NovelMic","Reset-Scans","LeviatanScans","Dragon Tea","SetsuScans","ToonGod","Hades Scans"],url:/https?:\/\/.+\/(manga|series|manhua|comic|ch|novel|webtoon|tmo)\/.+\/.+/,homepage:["https://mangabooth.com/","https://manhuaus.com","https://isekaiscan.com/","https://comickiba.com/","https://zinmanga.com/","https://mangatx.com/","https://toonily.net/","https://mangazuki.me/","https://jaiminisbox.net","https://disasterscans.com/","https://manhuaplus.org/","https://www.topmanhua.com/","https://novelmic.com/","https://reset-scans.com/","https://leviatanscans.com/","https://dragontea.ink/","https://setsuscans.com/","https://toongod.org/home/","https://lectorhades.latamtoon.com"],language:[ze.ENGLISH],obs:"Any Site that uses Madara WordPress Plugin",category:He.MANGA,waitFunc:()=>{const t=Y1();return t.length>0&&t.every(e=>e&&K1.test(e))},run(){const t=Y1();return{title:document.querySelector("#chapter-heading")?.textContent?.trim(),series:(document.querySelector(".breadcrumb li:nth-child(3) a")??document.querySelector(".breadcrumb li:nth-child(2) a"))?.getAttribute("href"),pages:t.length,prev:document.querySelector(".prev_page")?.getAttribute("href"),next:document.querySelector(".next_page")?.getAttribute("href"),listImages:t}}},O8={name:"MangaBall",homepage:"https://mangaball.net/",url:/https?:\/\/mangaball\.net\/chapter-detail\/.+/,language:ze.ENGLISH,category:He.MANGA,run:async()=>{const t=[...document.querySelectorAll("script")].find(f=>f.textContent?.includes("chapterImages"))?.textContent;if(!t)return{title:document.querySelector("h1")?.textContent?.trim(),series:document.querySelector('a[href*="/title-detail/"]')?.getAttribute("href")??document.querySelector('a[href*="/manga-detail/"]')?.getAttribute("href"),pages:0,listImages:[]};const e=t.match(/titleId\s*=\s*[`'"](.+?)[`'"]/)?.[1],r=t.match(/chapterNumber\s*=\s*[`'"](.+?)[`'"]/)?.[1],i=t.match(/chapterVolume\s*=\s*[`'"](.+?)[`'"]/)?.[1],o=t.match(/chapterLanguage\s*=\s*[`'"](.+?)[`'"]/)?.[1],s=JSON.parse(t.match(/chapterImages\s*=\s*JSON\.parse\(\s*[`'"](.+?)[`'"]\s*\)/)?.[1]??t.match(/chapterImages\s*=.*(\[.*?\])/)?.[1]??"[]"),l=document.querySelector('meta[name="csrf-token"]')?.getAttribute("content")||"",u=((await(await fetch("/api/v1/chapter/chapter-listing-by-title-id/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded","X-CSRF-TOKEN":l},body:`title_id=${e}&lang=${o}`})).json()).ALL_CHAPTERS||[]).sort((f,m)=>m.number_float-f.number_float),h=f=>{const m=parseFloat(r||"0"),g=u.findIndex(A=>A.number_float===m);if(g===-1)return;const b=f==="next"?-1:1,k=g+b,v=String(i);for(let A=k;A>=0&&A<u.length;A+=b){const S=u[A].translations.find(_=>_.language===o&&String(_.volume)===v);if(S)return S.url}};return{title:document.querySelector("h1")?.textContent?.trim(),series:document.querySelector(`a[href*="${e}"]`)?.getAttribute("href")??document.querySelector('a[href*="/title-detail/"]')?.getAttribute("href")??document.querySelector('a[href*="/manga-detail/"]')?.getAttribute("href"),pages:s.length,prev:h("prev"),next:h("next"),listImages:s}}},T8={name:"MangaBuddy",url:/https?:\/\/(www\.)?mangabuddy.com\/.+\/chapter.+/,homepage:"https://mangabuddy.com/",language:[ze.ENGLISH],category:He.MANGA,waitVar:"chapImages",run(){const t=unsafeWindow.chapImages.split(",").map(e=>new URL(e).pathname.replace("/res/","https://sb.mbcdn.xyz/"));return{title:document.querySelector(".chapter-info")?.textContent?.trim(),series:document.querySelector("#breadcrumbs-container div:nth-child(2) a")?.getAttribute("href"),pages:t.length,prev:document.querySelector("a.prev")?.getAttribute("href"),next:document.querySelector("a.next")?.getAttribute("href"),listImages:t}}},L8={name:"MangaDex",url:/https?:\/\/(www\.)?mangadex.org/,homepage:"https://mangadex.org/",language:[ze.ENGLISH],category:He.MANGA,waitEle:"#chapter-selector a",async run(){const t=`https://api.mangadex.org/at-home/server/${/\/chapter\/([^/]+)(\/\d+)?/.exec(window.location.pathname)?.at(1)}`,e=await fetch(t).then(async o=>o.json()),r=e.chapter.data,i=document.querySelectorAll("#chapter-selector a");return{title:document.querySelector("title")?.text.replace(" - MangaDex",""),series:document.querySelector("a.text-primary[href^='/title/']")?.getAttribute("href"),pages:r.length,prev:i?.item(0)?.getAttribute("href"),next:i?.item(1)?.getAttribute("href"),listImages:r.map(o=>`${e.baseUrl}/data/${e.chapter.hash}/${o}`)}}},R8={name:["MangaFox","MangaHere"],url:/https?:\/\/(www\.)?(fanfox.net|mangahere.cc)\/manga\/.+\/.+\//,homepage:["https://fanfox.net/","https://www.mangahere.cc/"],language:[ze.ENGLISH],category:He.MANGA,waitVar:"chapterid",async run(){const t=document.querySelector("#dm5_key")?.getAttribute("value"),e={method:"GET",headers:{"Content-Type":"text/plain"}},r=Array(unsafeWindow.imagecount).fill(0).map(async(o,s)=>{const l=`chapterfun.ashx?cid=${unsafeWindow.chapterid??unsafeWindow.chapter_id}&page=${s}&key=${t}`,u=await fetch(l,e).then(async h=>h.text());return(0,eval)(u),d}),i=await Promise.all(r);return{title:document.querySelector(".reader-header-title div")?.textContent?.trim(),series:document.querySelector(".reader-header-title a")?.getAttribute("href"),pages:unsafeWindow.imagecount,prev:unsafeWindow.prechapterurl,next:unsafeWindow.nextchapterurl,listImages:i.map((o,s)=>o[s===0?0:1])}}},$8={name:"Mangago",url:/https?:\/\/(www\.)?mangago.me\/.*\/.*\/.*/,homepage:"https://www.mangago.me/",language:[ze.ENGLISH],category:He.MANGA,waitVar:"imgsrcs",run(){const t=CryptoJS.enc.Hex.parse("e11adc3949ba59abbe56e057f20f883e"),e={iv:CryptoJS.enc.Hex.parse("1234567890abcdef1234567890abcdef"),padding:CryptoJS.pad.ZeroPadding},r=CryptoJS.AES.decrypt(unsafeWindow.imgsrcs,t,e).toString(CryptoJS.enc.Utf8).split(",");return{title:`${unsafeWindow.manga_name} ${unsafeWindow.chapter_name}`,series:unsafeWindow.mid,pages:unsafeWindow.total_pages,prev:document.querySelector(".recom p:nth-child(5) a")?.getAttribute("href"),next:unsafeWindow.next_c_url,listImages:r,before(){r.some(i=>i==="")&&document.querySelector("#nform")?.submit()}}}},P8={name:"MangaHub",url:/https?:\/\/(www\.)?(mangahub).io\/chapter\/.+\/.+/,homepage:"https://mangahub.io/",language:[ze.ENGLISH],category:He.MANGA,waitEle:"#select-chapter",async run(){function t(s){const l=new RegExp(`${s}=([^;]+)`).exec(document.cookie);return l!=null?decodeURIComponent(l[1]):null}const e={query:`{chapter(x:m01,slug:"${unsafeWindow.CURRENT_MANGA_SLUG??window.location.pathname.split("/")[2]}",number:${window.location.pathname.split("/")[3].replace("chapter-","")}){pages}}`},r={method:"POST",body:JSON.stringify(e),headers:{"Content-Type":"application/json","x-mhub-access":t("mhub_access")??""}},i=await fetch("https://api.mghcdn.com/graphql",r).then(async s=>s.json()),o=JSON.parse(i?.data.chapter.pages.toString());return{title:document.querySelector("#mangareader h3")?.textContent?.trim(),series:document.querySelector("#mangareader a")?.getAttribute("href"),pages:o.i.length,prev:document.querySelector(".previous a")?.getAttribute("href"),next:document.querySelector(".next a")?.getAttribute("href"),listImages:o.i.map(s=>`https://imgx.mghcdn.com/${o.p+s}`)}}},D8={name:["MangaKakalot","NeloManga ","MangaNato","NatoManga","MangaBats"],url:/https?:\/\/(www\.)?(read|chap)?(nelomanga|mangakakalot|natomanga|manganato|mangabats|mangakakalove).(com|gg|net).*\/(chapter|manga)\/.+\/.+/,homepage:["https://mangakakalot.gg/","https://www.nelomanga.com/","https://www.manganato.gg/","https://www.natomanga.com/","https://www.mangabats.com/"],language:[ze.ENGLISH],category:He.MANGA,waitEle:".navi-change-chapter-btn-prev, .next, .navi-change-chapter-btn-next, .back",run(){const t=[...document.querySelectorAll("#vungdoc img, .container-chapter-reader img")];return{title:document.querySelector(".info-top-chapter h2, .imageOptions-chapter-info-top h1, .panel-chapter-info-top h1")?.textContent?.trim(),series:document.querySelectorAll("span a[title]").item(1).getAttribute("href"),pages:t.length,prev:document.querySelector(".navi-change-chapter-btn-prev, .next")?.getAttribute("href"),next:document.querySelector(".navi-change-chapter-btn-next, .back")?.getAttribute("href"),listImages:t.map(e=>e.getAttribute("src")??"")}}},B8={name:"MangaOni",url:/https?:\/\/(www\.)?manga-oni.com\/lector\/.+\/\d+\/cascada/,homepage:"https://manga-oni.com/",language:[ze.SPANISH],category:He.MANGA,run(){document.querySelector("#c_list")?.dispatchEvent(new Event("mouseover"));const t=document.querySelector("#c_list option:checked"),e=[...document.querySelectorAll("#slider img")];return{title:document.querySelector("title")?.text.replace(" — Manga en línea | MangaOni",""),pages:e?.length,prev:t?.nextElementSibling?.getAttribute("value"),next:t?.previousElementSibling?.getAttribute("value"),listImages:e.map(r=>r.getAttribute("data-src")??r.getAttribute("src")??"")}}},z8={name:"MangaPark",url:/https?:\/\/(www\.)?(mangapark|mpark|comicpark|readpark|parkmanga).(com|me|org|net|io|to)\/title\/.+\/.+/,homepage:"https://mangapark.net/",language:[ze.ENGLISH],category:He.MANGA,waitEle:"main div div a.btn-primary",run(){const t=[...document.querySelectorAll("main div div > img.w-full")];return{title:[...document.querySelectorAll(".comic-detail h3 a, .comic-detail h6 span")].map(e=>e.textContent?.trim()).join(" "),series:document.querySelector(".comic-detail a")?.getAttribute("href"),pages:t.length,prev:document.querySelectorAll("main div div a.btn-primary")?.item(0)?.getAttribute("href"),next:document.querySelectorAll("main div div a.btn-primary")?.item(1)?.getAttribute("href"),listImages:t.map(e=>e.getAttribute("src")??"")}}},N8={name:"MangaReader",url:/https?:\/\/(www\.)?mangareader.to\/read\/.+\/.+\/.+/,homepage:"https://mangareader.to",language:[ze.ENGLISH],category:He.MANGA,obs:"Some galleries will not be usable",waitEle:".ds-image, .iv-card",async run(){const t=document.querySelector(".chapter-item.active"),e=[...document.querySelectorAll(".ds-image[data-url], .iv-card[data-url]")].map(async r=>{const i=r.getAttribute("data-url")??"";return i&&r.classList.contains("shuffled")?(await imgReverser(i)).toDataURL():i});return{title:document.querySelector(".hr-manga h2")?.textContent?.trim(),series:document.querySelector(".hr-manga")?.getAttribute("href"),pages:e.length,prev:t?.nextElementSibling?.querySelector("a")?.getAttribute("href"),next:t?.previousElementSibling?.querySelector("a")?.getAttribute("href"),listImages:await Promise.all(e)}}},H8={name:["MangaStream WordPress Plugin","Realm Oasis","Voids-Scans","Luminous Scans","Shimada Scans","Night Scans","Manhwa-Freak","OzulScansEn","CypherScans","MangaGalaxy","LuaScans","Drake Scans","Rizzfables","NovatoScans","TresDaos","Lectormiau","NTRGod","Threedaos"],url:/https?:\/\/[^/]*(scans?|comic|realm|rizz|hivetoon|tresdaos|zonamiau|ntrgod|threedaos)[^/]*\/.+/,homepage:["https://themesia.com/mangastream-wordpress-theme/","https://realmoasis.com/","https://void-scans.com/","https://luminous-scans.com/","https://shimadascans.com/","https://night-scans.com/","https://freakcomic.com/","https://ozulscansen.com/","https://cypherscans.xyz/","https://mangagalaxy.me/","https://luascans.com/","https://drake-scans.com/","https://rizzfables.com/","https://www.novatoscans.top/","https://tresdaos.com","https://zonamiau.com/","https://ntrgod.com/","https://threedaos.zdrz.xyz/"],language:[ze.ENGLISH,ze.SPANISH],category:He.MANGA,waitEle:':where(#readerarea, .check-box, #viewer-img) img:not(.asurascans):not([src*="loader"]):not([src*="chevron"]),:where(.nextprev, .inner_nPL)',run(){const t=[...document.querySelectorAll(this.waitEle??"")];return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector(":where(.allc, .tac) a")?.getAttribute("href")??document.querySelectorAll('[class*="breadcrumb"] a').item(1)?.getAttribute("href"),pages:t.length,prev:Z1(":where(.nextprev, .inner_nPL) a",["Prev","Anterior"])?.[0]?.getAttribute("href"),next:Z1(":where(.nextprev, .inner_nPL) a",["Next","Siguiente"])?.[0]?.getAttribute("href"),listImages:t.map(e=>e.getAttribute("data-src")??e.getAttribute("data-lazy-src")??e.getAttribute("src")??"")}}},F8={name:"MangaToons",url:/https?:\/\/.*mangatoon.mobi\/.+\/watch\/.+/,homepage:"https://mangatoon.mobi/",language:[ze.ENGLISH],category:He.MANGA,waitEle:".pictures img:not(.cover)",run(){const t=[...document.querySelectorAll(".pictures img:not(.cover)")];return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector(".top-left a")?.getAttribute("href"),pages:t.length,prev:document.querySelector(".page-icons-prev")?.getAttribute("href"),next:document.querySelector(".page-icons-next")?.getAttribute("href"),listImages:t.map(e=>e.getAttribute("data-src")??"")}}},G8={name:"MangaTown",url:/https?:\/\/www\.mangatown\.com\/manga\/.+\/.+\//,homepage:"https://www.mangatown.com/",language:[ze.ENGLISH],category:He.MANGA,waitEle:"div.page_select select option, .read_img .image",run(){const t=document.querySelector("div.page_select select")?.querySelectorAll("option"),e=[...document.querySelectorAll(".read_img .image")].map(i=>i.getAttribute("src")??""),r=[...t??[]].map(i=>i.value).filter(i=>!i.endsWith("featured.html")).map(i=>new URL(i,window.location.href).href);return{title:document.querySelector("div.title h1")?.textContent?.trim(),series:document.querySelector("div.title a")?.getAttribute("href"),pages:unsafeWindow.total_pages||r.length,prev:document.querySelector(".chapter_select option:checked")?.previousElementSibling?.getAttribute("value"),next:document.querySelector(".chapter_select option:checked")?.nextElementSibling?.getAttribute("value"),...e.length>1?{listImages:e}:{listPages:r,img:"#image"}}}},W8={name:"ManhwaWeb",url:/https?:\/\/(www\.)?manhwaweb.com\/leer\/.+/,homepage:"https://manhwaweb.com/",language:[ze.SPANISH],category:He.MANGA,async run(){const t=window.location.pathname.replace("/leer",""),e=await fetch(`https://manhwawebbackend-production.up.railway.app/chapters/see${t}`).then(async i=>i.json()),r=await fetch(`https://manhwawebbackend-production.up.railway.app/chapters/seeprevpost${t}`).then(async i=>i.json());return{title:`${e.name} ${e.chapter.chapter}`,series:[...document.querySelectorAll("div")].filter(i=>i.textContent==="Episodios")?.[0]?.parentElement?.getAttribute("href"),pages:e.chapter.img.length,prev:r.chapterAnterior.replace(e._id,e.real_id),next:r.chapterSiguiente.replace(e._id,e.real_id),listImages:e.chapter.img}}},U8={name:["MangaGeko.com","MangaGeko.cc"],url:/https?:\/\/(www\.)?mgeko.(com|cc)?\/reader\/.*/,homepage:["https://www.mgeko.com/","https://www.mgeko.cc/"],language:[ze.ENGLISH],category:He.MANGA,run(){const t=[...document.querySelectorAll('img[id^="image-"]')];return{title:document.querySelector(".titles")?.textContent?.trim(),series:document.querySelector(".titles a")?.getAttribute("href"),pages:t.length,prev:document.querySelector(".chnav.prev:not(.isDisabled)")?.getAttribute("href"),next:document.querySelector(".chnav.next:not(.isDisabled)")?.getAttribute("href"),listImages:t.map(e=>e.getAttribute("src")??"")}}},V8={name:"NineAnime",url:/https?:\/\/(www\.)?nineanime.com\/chapter\/.+/,homepage:"https://www.nineanime.com/",language:[ze.ENGLISH],category:He.MANGA,run(){const t=[...document.querySelectorAll(".sl-page option")],e=document.querySelector(".mangaread-pagenav select option[selected]");return{title:`${document.querySelector(".title h1")?.textContent?.trim()}/${document.querySelector(".title h2")?.textContent?.trim()}`,series:document.querySelector(".title a:has(h2)")?.getAttribute("href"),pages:t.length,prev:e?.nextElementSibling?.getAttribute("value"),next:e?.previousElementSibling?.getAttribute("value"),listPages:t.map(r=>r.getAttribute("value")??""),img:".manga_pic"}}},q8={name:"Olympus",url:/https?:\/\/(www\.)?olympusxyz\.com\/(series\/[^/]+\/)?capitulo\/.+/,homepage:"https://olympusxyz.com/",language:[ze.SPANISH],category:He.MANGA,waitEle:"main.strip img, section img.w-full.h-full",run(){const t=[...document.querySelectorAll("main.strip img, section img.w-full.h-full")];return{title:(document.querySelector("title")?.textContent??document.querySelector(".rback span")?.textContent)?.replace(/\|.+/,"").trim(),series:document.querySelector('a.rback, .chnav a[href*="/series/"]')?.getAttribute("href")??document.querySelector("h1")?.closest("a")?.getAttribute("href"),pages:t.length,prev:document.querySelector('.chnav-main a.btn-ghost[href*="/capitulo/"], a[name="capitulo anterior"]')?.getAttribute("href")??void 0,next:document.querySelector('.chnav-main a.btn-primary[href*="/capitulo/"], a[name="capitulo siguiente"]')?.getAttribute("href")??void 0,listImages:t.map(e=>e.getAttribute("src")??e.getAttribute("data-src")??"")}}},Z8={name:"Qi Manga",url:/https?:\/\/(www\.)?qimanga\.com\/series\/[^/]+\/chapter-.+/,homepage:"https://qimanga.com/",language:[ze.ENGLISH],category:He.MANGA,waitEle:"img.r-page-img",run(){const t=[...document.querySelectorAll("img.r-page-img")],e=document.querySelector(".r-page-counter")?.textContent??"",r=Number.parseInt(e.split("/").pop()?.trim()??"",10)||t.length,i=document.querySelector("#ng-state")?.textContent??"",o=/"navigation":\{"prev":\{"slug":"([^"]+)"[\s\S]*?"next":\{"slug":"([^"]+)"/.exec(i),s=document.querySelector(".r-back")?.getAttribute("href"),l=u=>s?`${s}/${u}`:void 0;return{title:document.querySelector("h1.sr-only")?.textContent?.trim(),series:s,pages:r,prev:o?l(o[1]):void 0,next:o?l(o[2]):void 0,listImages:t.map(u=>u.getAttribute("src")??"")}}},j8={name:"QiManhwa",url:/https?:\/\/qimanhwa\.com\/series\/[^/]+\/chapter-.+/,homepage:"https://qimanhwa.com/",language:[ze.ENGLISH],category:He.MANGA,waitEle:'img[alt*="Chapter"]',run(){const t=[...document.querySelectorAll('img[alt*="Chapter"]')];return{title:document.querySelector("h1")?.textContent?.trim(),series:vi("button","Home","a")?.getAttribute("href"),pages:t.length,prev:document.querySelector(".lucide-chevron-left")?.closest("a")?.getAttribute("href"),next:document.querySelector(".lucide-chevron-right")?.closest("a")?.getAttribute("href"),listImages:t.map(e=>e.getAttribute("src")??"")}}},K8={name:"ReadComicsOnline",url:/https?:\/\/(www\.)?readcomicsonline.ru\/comic\/.*\/\d*/,homepage:"https://readcomicsonline.ru/",language:[ze.ENGLISH],category:He.COMIC,run(){const t=[...document.querySelectorAll("#all img")];return{title:unsafeWindow.title.replace(/ - Page \d+/,""),series:document.querySelector("div.pager-cnt a")?.getAttribute("href"),pages:unsafeWindow.pages.length,prev:unsafeWindow.prev_chapter,next:unsafeWindow.next_chapter,listImages:t.map(e=>e.getAttribute("data-src")??"")}}},Y8={name:"ReaperScans",url:/https?:\/\/(www\.)?reaperscans\.com\/series\/.+\/chapter.+/,homepage:"https://reaperscans.com/",language:[ze.ENGLISH],category:He.MANGA,waitEle:"#content .container img:not(.rounded)",run(){const t=[...document.querySelectorAll("#content .container img:not(.rounded)")];return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector("button .fa-house")?.closest("a")?.getAttribute("href"),pages:t.length,prev:document.querySelector(".fa-chevron-left")?.closest("a")?.getAttribute("href"),next:document.querySelector(".fa-chevron-right")?.closest("a")?.getAttribute("href"),listImages:t.map(e=>(e.getAttribute("data-src")||e.getAttribute("src"))??"")}}},X8={name:"ReiManga",url:/https?:\/\/(www\.)?reimanga\.com\/manga\/[^/]+-\d+\/\d+/,homepage:"https://reimanga.com/",language:[ze.ENGLISH],category:He.MANGA,waitEle:"img",run(){const t=document.getElementById("__NEXT_DATA__"),e=t?JSON.parse(t.textContent??"{}")?.props?.pageProps??null:null,r=e?.chapter?.images??e?.chapter?.img??null,i=Array.isArray(r)?r.map(k=>typeof k=="string"?k:k?.url??k?.src??""):[...document.querySelectorAll("img")].filter(k=>{const v=k.getAttribute("src")??"";return/\/(manga|chapter|uploads?|files?|images?)\//i.test(v)||/(cdn|media|img|static)/i.test(v)}).map(k=>k.getAttribute("src")??"").filter(k=>k.startsWith("http")),o=window.location.pathname.split("/").filter(Boolean),s=o.length>1?`/${o.slice(0,2).join("/")}`:void 0,l=e?.series?.slug!==void 0?`/manga/${e.series.slug}`:document.querySelector('a[href*="/manga/"]')?.getAttribute("href")??s,u=document.querySelector('select[aria-label="Jump to chapter"]'),h=u?[...u.options]:[],f=u?.selectedIndex??-1,m=f+1<h.length?h[f+1]?.value:void 0,g=f-1>=0?h[f-1]?.value:void 0,b=k=>k&&l?`${l}/${k}`:void 0;return{title:e?.title??(`${e?.chapters?.[0]?.series_name??e?.manga?.name??e?.series?.name??""} ${e?.chapters?.[0]?.name??e?.chapter?.name??e?.chapter?.number??""}`.trim()||document.title.replace(/ –.*| -.*| \|.*/,"").trim()),series:l,pages:i.length,prev:b(m),next:b(g),listImages:i}}},J8={name:"TuMangaOnline",url:/https?:\/\/(www\.)?zonatmo\.(com|org|app)\/(viewer|news|view_uploads|reader|library)\/.+/,homepage:"https://zonatmo.org/",language:[ze.SPANISH],category:He.MANGA,run(){const t=[...document.querySelectorAll(".img-container img, .viewer-container img, .content-image, .viewer-image, .img-fluid, .reader-img-wrap img, .viewer-img, #viewer-container img, .viewer-page")],e=[...document.querySelectorAll("div.container:nth-child(4) select#viewer-pages-select option, #viewer-pages-select option, select#chapter-pages option, select#pages option")],r=t.length>1?t.length:e.length;return{title:document.querySelector("title")?.textContent?.trim(),series:(document.querySelector('a[title="Volver"]')??document.querySelector(".breadcrumb-item:nth-child(2) a")??document.querySelector(".book-name a")??document.querySelector(".breadcrumb-item a"))?.getAttribute("href"),pages:r||1,prev:(document.querySelector(".chapter-prev a")??document.querySelector(".prev_page")??document.querySelector("a.prev-chapter")??document.querySelector(".chapter-prev-btn"))?.getAttribute("href"),next:(document.querySelector(".chapter-next a")??document.querySelector(".next_page")??document.querySelector("a.next-chapter")??document.querySelector(".chapter-next-btn"))?.getAttribute("href"),...t.length<=1&&e.length>1?{listPages:Array(e.length).fill(0).map((i,o)=>`${window.location.href.replace(/\/\d+$/,"")}/${o+1}`)}:{listImages:t.map(i=>i.getAttribute("data-src")??i.getAttribute("data-original")??i.getAttribute("src")??"")},img:"#viewer-container img, .viewer-page, .img-container img, .content-image, .viewer-image, .reader-img-wrap img, .viewer-img",before(){if(window.location.pathname.includes("paginated")&&(window.location.pathname=window.location.pathname.replace(/paginated.*/,"cascade")),window.location.pathname.includes("view_uploads")){const i=document.querySelector("a.btn.btn-primary, .btn-primary a, a.btn-block");i&&i.click()}}}}},Q8={name:"Vortex Scans",url:/https?:\/\/(www.)?(vortexscans).(org)\/.+/,homepage:"https://vortexscans.org/",language:[ze.ENGLISH],category:He.MANGA,waitVar:"__next_f",waitFunc(){return unsafeWindow.__next_f.find(t=>/images/.test(t?.[1]))?.length>0},run(){const t=unsafeWindow.__next_f.find(r=>/images/.test(r?.[1]))?.[1],e=t.slice(t.indexOf("images")).match(/http[^"]+\.(png|gif|jpg|jpeg|webp)/g)??[];return{title:document.querySelector("time")?.closest("div")?.querySelector("div")?.textContent?.trim(),series:document.querySelector("time")?.closest("a")?.getAttribute("href"),pages:e?.length,prev:vi("button","Prev","a")?.getAttribute("href"),next:vi("button","Next","a")?.getAttribute("href"),listImages:e}}},e_={name:"WebNovel",url:/https?:\/\/(www\.)?webnovel.com\/comic\/.+/,homepage:"https://www.webnovel.com/",language:[ze.ENGLISH],category:He.MANGA,waitVar:"g_data",run(){const t=unsafeWindow.g_data.chapter.chapterInfo.chapterPage.map(e=>e.url);return{title:document.querySelector("title")?.textContent?.trim(),series:"./",pages:t.length,prev:`${unsafeWindow.g_data.chapter.chapterInfo.preChapterName}_${unsafeWindow.g_data.chapter.chapterInfo.preChapterId}`,next:`${unsafeWindow.g_data.chapter.chapterInfo.nextChapterName}_${unsafeWindow.g_data.chapter.chapterInfo.nextChapterId}`,listImages:t}}},t_={name:"WebToons",url:/https?:\/\/(www\.)?webtoons.com\/.+viewer.+/,homepage:"https://www.webtoons.com/",language:[ze.ENGLISH],category:He.MANGA,run(){const t=[...document.querySelectorAll("#_imageList img")];return{title:document.querySelector(".subj_info")?.textContent?.trim(),series:document.querySelector(".subj_info a")?.getAttribute("href"),pages:t.length,prev:document.querySelector("._prevEpisode")?.getAttribute("href"),next:document.querySelector("._nextEpisode")?.getAttribute("href"),listImages:t.map(e=>e.getAttribute("data-url")??e.getAttribute("data-src")??e.getAttribute("src")??"")}}},r_={name:"WeebCentral",url:/https?:\/\/(www\.)?(weebcentral).com\/chapters\/.+/,homepage:"https://weebcentral.com/",language:[ze.ENGLISH],category:He.MANGA,waitEle:'section[hx-get*="/images"]',async run(){if(document.documentElement.hasAttribute("mov"))return{pages:0,listImages:[]};const t=document.querySelector('section[hx-get*="/images"]')?.getAttribute("hx-get");if(!t)throw new Error("Images HTMX endpoint not found");const e=`${t.replace(/&amp;/g,"&")}&reading_style=long_strip`,r=await fetch(e,{headers:{"HX-Request":"true"}}).then(m=>m.text()),i=new DOMParser,o=[...i.parseFromString(r,"text/html").querySelectorAll("img")].map(m=>m.getAttribute("src")||m.getAttribute("data-src")||"").filter(m=>m&&!m.includes("broken_image")).map(m=>m.startsWith("http")?m:new URL(m,window.location.origin).href),s=[...new Set(o)].sort((m,g)=>{const b=m.match(/-(\d+)\.[^.]+$/),k=g.match(/-(\d+)\.[^.]+$/);return(b?parseInt(b[1],10):0)-(k?parseInt(k[1],10):0)}),l=document.querySelector('button[hx-get*="chapter-select"]')?.getAttribute("hx-get"),u=await fetch(l??"",{headers:{"HX-Request":"true"}}).then(m=>m.text()),h=i.parseFromString(u,"text/html").querySelector("#selected_chapter"),f=m=>m?m.startsWith("http")?m:new URL(m,window.location.origin).href:null;return{title:document.title.split(" - ")[0].trim(),series:f(document.querySelector("main section a.btn-ghost")?.getAttribute("href")),pages:s.length,prev:f(h?.nextElementSibling?.getAttribute("href")),next:f(h?.previousElementSibling?.getAttribute("href")),listImages:s,fetchOptions:{headers:{"HX-Request":"true",Referer:window.location.href}}}}},n_={name:"WeebDex",url:/https?:\/\/(www\.)?weebdex\.org\/.+/,homepage:"https://weebdex.org/",language:ze.ENGLISH,category:He.MANGA,waitEle:'a[href^="/title/"]',async run(){const t=/\/chapter\/([^/]+)/.exec(window.location.pathname)?.at(1),e=`https://api.weebdex.org/chapter/${t}`,r=await fetch(e).then(async u=>u.json()),i=document.querySelector('a[href^="/title/"]'),o=`https://api.weebdex.org/manga/${r.relationships.manga.id}/aggregate?lang=${r.language}`,s=(await fetch(o).then(async u=>u.json())).chapters||[],l=s.findIndex(u=>u.chapter===r.chapter);return{title:document.querySelector("title")?.textContent?.trim().replace(/Page \d+:/,""),series:i?.getAttribute("href"),pages:r.data.length,prev:s[l+1]?`/chapter/${Ce.default.keys(s[l+1].entries)[0]}`:void 0,next:s[l-1]?`/chapter/${Ce.default.keys(s[l-1].entries)[0]}`:void 0,listImages:r.data.map(u=>`${r.node}/data/${t}/${u.name}`)}}},i_={name:"ZeroScans",url:/https?:\/\/(www\.)?zscans.com\/comics\/.+/,homepage:"https://zscans.com/",language:[ze.ENGLISH],category:He.MANGA,waitVar:"__ZEROSCANS__",run(){const t=unsafeWindow.__ZEROSCANS__.data.at(0).current_chapter.high_quality,e=document.querySelectorAll(".v-btn--router");return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector(".v-breadcrumbs li:nth-child(2) + a")?.getAttribute("href"),pages:t.length,prev:e[0]?.getAttribute("href"),next:e[1]?.getAttribute("href"),listImages:t}}},o_=[e8,t8,r8,n8,p8,m8,g8,v8,w8,k8,E8,x8,S8,A8,M8,I8,T8,L8,R8,$8,P8,D8,O8,B8,z8,N8,F8,G8,W8,U8,V8,q8,Z8,j8,K8,Y8,X8,J8,e_,t_,r_,n_,Q8,i_,H8,b8,C8];Y7(o_).catch(Se)})();
