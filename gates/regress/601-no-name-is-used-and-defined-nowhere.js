'use strict';
// THE ENGINE BRANCH: node only, no browser and no engine.
// gates/regress/601-no-name-is-used-and-defined-nowhere.js - NO NAME IN THE APP IS USED AND DEFINED NOWHERE. Story US-R417, cases TC-UN1a to TC-UN1e.
//
// WHY [batch 18 #557, seat B5; the lead's order of 24 Dec 2026]. The box "We have a new home" (WB4) named SHADOW_CARD, a constant that stood inside the app's main screen (AppMain), from outside it. Drawing the box
// would have stopped the whole app, on the day of the move to the new address. The bundler builds such a name without a word, no test had opened the box in a browser yet, and nobody saw it reading the change.
//
// HOW. The suite's own bundler reads the scopes: esbuild, pinned in gates/package.json (eslint, which found the first one, is not among the suite's packages; no other parser is). Its `define` puts another word in the
// place of a name ONLY where that name is bound nowhere - by no declaration, import, argument or catch round it. So every word of the file is given one, and the words that come out are the names the file uses and
// defines nowhere. Those must be the language's, the browser's, or named below with their reason.
// `typeof name` is how a script asks whether a name is there, so it is no use of it. A word in a string, a comment or after a dot is no name. A script that is itself a string (new Function) is not read.
//
//   TC-UN1a the reader itself, on a few lines written here: every way of using a name that is nowhere is found (read, written, in a tag, in braces, one that is there but inside another function), and nothing else is
//   TC-UN1b chess.jsx   TC-UN1c the bundle under test (CT_APP)   TC-UN1d the page's own scripts in index.html, lessons.js and sw.js
//   TC-UN1e DENOMINATOR: each of those files was read, with its names
// CONTROL-RECORD: 27a5b2d6 2026-12-24 total=11 red=2 scope=trial:8650080adeb0 how=#557, seat B5: the shadow's name back inside AppMain (breaks/601-the-shadow-stands-inside-the-main-screen-again.diff; its chess.jsx, md5 dbdd6f892a14, through CT_SRC): TC-UN1b and TC-UN1c red, each naming SHADOW_CARD; the tree itself 11 of 11
// CT_SRC names another chess.jsx (a control). A NEW NAME OF THE BROWSER goes into BROWSER, once it is known that Safari on his iPhone has it.
const L=require('../lib');const fs=require('fs'),path=require('path'),crypto=require('crypto');const ES=require('../node_modules/esbuild');
const ROOT=path.join(__dirname,'..','..'),SRC=path.resolve(process.env.CT_SRC||path.join(ROOT,'chess.jsx')),APP=path.resolve(process.env.CT_APP||path.join(ROOT,'app.js'));
const list=(s)=>s.trim().split(/\s+/);
const LANGUAGE=list(`Array ArrayBuffer BigInt Boolean DataView Date Error Float32Array Float64Array Function Infinity Int8Array Int16Array Int32Array Intl JSON Map Math NaN Number Object Promise Proxy RangeError Reflect
  RegExp Set String Symbol SyntaxError TypeError Uint8Array Uint8ClampedArray Uint16Array Uint32Array WeakMap WeakSet decodeURIComponent encodeURIComponent decodeURI encodeURI globalThis isFinite isNaN parseFloat parseInt undefined`);
const BROWSER=list(`AbortController Blob CSS CustomEvent DOMParser Event File FileReader FormData Image IntersectionObserver MessageChannel MouseEvent MutationObserver NodeFilter Notification PointerEvent RTCIceCandidate RTCPeerConnection
  RTCSessionDescription Request ResizeObserver Response Storage StorageEvent TextDecoder TextEncoder URL URLSearchParams WebAssembly Worker XMLSerializer atob btoa caches cancelAnimationFrame clearInterval clearTimeout console crypto
  devicePixelRatio document fetch getComputedStyle history indexedDB innerHeight innerWidth localStorage location matchMedia navigator performance queueMicrotask requestAnimationFrame screen self sessionStorage setInterval
  setTimeout structuredClone window`);
// MouseEvent, PointerEvent and StorageEvent [QA47]: the preview gallery's own taps and writes. Safari on the iPhone has PointerEvent since iOS 13 and the other two for much longer.
// NOT in the list on purpose: name, status, event, open, close, top, parent, length, origin, stop, find, print, focus, scroll and the like. The browser has them too, but they are what a forgotten variable is called: the
// app writes window.open or location.origin where it means the browser's.
const ONLY={'chess.jsx':{__BUILD__:'the build\'s own stamp, put in by gates/build.sh'},   // a name that stands in one file only, with its reason
  bundle:{MSApp:'React\'s, behind its own typeof',setImmediate:'React\'s, behind its own typeof',reportError:'React\'s, behind its own typeof',__REACT_DEVTOOLS_GLOBAL_HOOK__:'React\'s, behind its own typeof'}};
const WORDS=new Set(list(`arguments async await break case catch class const continue debugger default delete do else enum export extends false finally for from function get if implements import in instanceof interface let new
  null of package private protected public return set static super switch this throw true try typeof undefined var void while with yield NaN Infinity`));
const KNOWN=new Set([...LANGUAGE,...BROWSER]),M='__nowhere_';
// the names a text uses and defines nowhere: name -> how often, with the code round the first
function nowhere(text,loader){const words=[...new Set(text.match(/[A-Za-z_$][\w$]*/g)||[])].filter(w=>!WORDS.has(w)),define={};for(const w of words)define[w]=M+w;
  const code=ES.transformSync(text,{loader,define,jsx:'transform',target:'esnext',charset:'utf8',logLevel:'silent'}).code;const out=new Map(),re=new RegExp('(typeof\\s*\\(?\\s*)?\\b'+M+'([\\w$]+)','g');
  for(let m;(m=re.exec(code));){if(m[1])continue;const e=out.get(m[2])||{n:0,at:code.slice(Math.max(0,m.index-50),m.index+M.length+m[2].length+20).split(M).join('').replace(/\s+/g,' ')};e.n++;out.set(m[2],e);}return {words:words.length,out};}
const lines=(text,w)=>{const r=new RegExp('(^|[^\\w$.])'+w.replace(/\$/g,'\\$')+'(?![\\w$])'),o=[];text.split('\n').forEach((l,i)=>{if(o.length<4&&r.test(l))o.push(i+1);});return o;};
const md5=(t)=>crypto.createHash('md5').update(t).digest('hex').slice(0,12);
function check(id,name,text,loader,only){let r=null,err=null;try{r=nowhere(text,loader);}catch(e){err=String(e&&e.message||e).split('\n').slice(0,2).join(' ').slice(0,200);}
  const own=only||{},bad=r?[...r.out].filter(([w])=>!KNOWN.has(w)&&!own[w]):[],used=r?[...r.out.keys()].sort():[];
  L.say(!!r&&!bad.length,'node '+id+' '+name+': every name it uses is defined in it, or is one of the '+used.length+' of the language\'s and the browser\'s own it uses'+(bad.length?' - DEFINED NOWHERE '+bad.map(([w,e])=>w+' ('+(e.n>1?e.n+' times, ':'')+'line '+lines(text,w).join(', ')+': "'+e.at.slice(0,90)+'")').slice(0,8).join('; '):''),err||(bad.length?bad.map(x=>x[0]):used));return {name,words:r?r.words:0,used:used.length,md5:md5(text)};}

L.run(async()=>{
  // the reader, on lines written here: the names that start with "gone" are nowhere; the ones that start with "here" are defined, only asked for, or no names at all
  const T=['import hereReact from "x";const here1=1;function here2(here3){const goneInside=2;return here1+here3+goneInside+goneRead;}','const a={goneShort,b:goneDeep.x.hereProp,hereKey:1};','goneSet=5;goneCount++;[goneList]=[1];({q:gonePicked}={q:1});for(goneLoop of [1]){}',
    'if(typeof hereAsked!=="undefined")here2(goneArg);','const e=<GoneTag p={goneAttr}/>;const g=<div className="hereClass">hereText</div>;','const s="hereString"+`hereBack ${goneBack}`;/* hereComment */const r=/hereRegex/;','class HereK{hereField=1;hereM(){return this.hereField+super.hereUp;}}','try{here4();}catch(hereErr){here2(hereErr);}function here4(){}',
    'delete window.hereWin;goneMaybe?.z;function out(){return goneInside;}','export {a,e,g,s,r,out,HereK,hereReact};'].join('\n');
  const want=['goneRead','goneShort','goneDeep','goneSet','goneCount','goneList','gonePicked','goneLoop','goneArg','GoneTag','goneAttr','goneBack','goneMaybe','goneInside'].sort();
  let got=[];try{got=[...nowhere(T,'jsx').out.keys()].filter(w=>w!=='window'&&w!=='React').sort();}catch(e){got=[String(e).slice(0,120)];}
  L.say(JSON.stringify(got)===JSON.stringify(want),'node TC-UN1a the reader finds the '+want.length+' names that are nowhere in the lines written here, however they are used, and no other',{missed:want.filter(w=>!got.includes(w)),extra:got.filter(w=>!want.includes(w))});
  const read=[],one=(id,name,file,loader,only)=>{let t=null;try{t=fs.readFileSync(file,'utf8');}catch(e){}if(t===null){L.say(false,'node '+id+' '+name+' is not there: '+file);return;}read.push(check(id,name,t,loader,only));};
  one('TC-UN1b','chess.jsx',SRC,'jsx',ONLY['chess.jsx']);one('TC-UN1c','the bundle under test',APP,'js',ONLY.bundle);
  const page=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),own=[...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].filter(m=>m[2].trim()&&!/type="?application\//.test(m[1]));
  own.forEach((m,i)=>read.push(check('TC-UN1d','the page\'s own script '+(i+1)+' of '+own.length+' (index.html, line '+page.slice(0,m.index).split('\n').length+')',m[2],'js')));
  for(const f of ['lessons.js','sw.js'])one('TC-UN1d',f,path.join(ROOT,f),'js');
  L.say(read.length===own.length+4&&own.length>=4&&read[0].words>5000&&read[1].words>5000&&read.every(x=>x.words>0&&x.used>0),'node TC-UN1e DENOMINATOR '+read.length+' texts were read: '+read.map(x=>x.name.replace(/ \(index.html.*$/,'')+' '+x.words+' words, '+x.used+' names from outside').join('; '),read.map(x=>x.md5).join(' '));
  L.note('chess.jsx md5 '+read[0].md5+' ('+path.relative(process.cwd(),SRC)+'), the bundle '+(read[1]||{}).md5+' ('+path.relative(process.cwd(),APP)+'), esbuild '+ES.version);
},'601-no-name-is-used-and-defined-nowhere');
