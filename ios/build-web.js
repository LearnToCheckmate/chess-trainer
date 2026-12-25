#!/usr/bin/env node
// ios/build-web.js - THE WEB PART OF THE IPHONE APP, made from the very files the website serves. [WB7, batch 18 #557, builder seat B16]
//
//   node ios/build-web.js                  makes ios/www and ios/App/Version.xcconfig (then: npx cap sync ios)
//   node ios/build-web.js --out <dir>      the same into another folder (the tests); --app <bundle> takes another app.js; --no-firebase leaves Google's files out
//
// WHAT GOES IN. The list is the service worker's own: every file the installed web app keeps to open and to work without a network is in the app, and
// nothing else. That is what its install stores (the app, the lessons, the icons) and what it stores behind that (the engine, the pages of text). A file
// of the second kind that the tree does not have yet is left out and named, as the worker itself goes on without it; one of the first kind stops this.
// One file more: the board reader (chess.jsx READER_FILE), which the web app fetches only at the first photo of a board and keeps from then on. In the
// phone's app nothing is fetched, so it is inside from the start. [SC5, batch 18, B18]
// And the flags (chess.jsx FLAG_KEYS, flags/<key>.png), for the same reason: the web app fetches one when a player with that country stands on the board.
// They were left out until WB15 (batch 18, B29) found it: the iPhone app's player bars had none.
// app.js, lessons.js, the engine, the pages of text and the icons are copied as they are, byte for byte - but for one thing, once it is there: SUPPORT THE APP [AC25, batch 18, B61].
// Apple wants every payment inside an app to go its own way (guideline 3.1.1), so the copies are made without the four links to Stripe's pages that app-settings.json may hold. Without them
// the app's own switch is off: no row in the menu, no sheet, and no word about it on the privacy and refunds pages. index.html is the website's with six changes,
// and each of them must find its place or this stops:
//   1. ios/shell/shell.js is the first script: links, pages and sign in take the phone's own ways from there on.
//   2. Google's sign in and database files are inside the app (Apple's rule 2.5.2: an app is complete in itself). Their addresses at gstatic.com, the
//      list of four the page starts with and the ones it asks for later, become files here; they come from the npm package "firebase" of the version
//      index.html names, which package-lock.json holds to its fingerprint.
//   3. the file for signing in is ios/shell/auth.js, which hands the web's pop up over to the phone's own sheet.
//   4. the page may load no program from anywhere but the app itself.
//   5. no service worker: the files are in the app already.
//   6. where the page gets ready to fetch Google's files, the shell is asked first: while signing in is switched off (ios/switches.json) it takes the
//      account away there, and the page asks for none of them.
// One thing is read from the page and not changed: its switch for Sign in with Apple (appleSignIn), the one switch for the website and the apps.
// The website's address, for links the app gives out, is the one in app-settings.json.
// version.json beside them says which build of the website it is and the fingerprint of each file.
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),opt=(k)=>{const i=process.argv.indexOf(k);return i<0?null:process.argv[i+1];};
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex');
const stop=(m)=>{throw new Error('build-web: '+m);};

// the service worker's own lists, read by running it: what its install asks for (first), and what it asks for behind that when the page says "keep" (later). It works in its own
// time - since the app is handed out as one set (sw.js, WB12) it reads its caches and waits for whole files - so it runs in a process of its own (--lists), over caches kept in
// memory and a network that has every file, and this waits for the answer.
async function askWorker(swFile){const asked=[],on={},stores=new Map(),key=(u)=>String(u&&u.url||u);const get=async(u)=>{asked.push(key(u));return new Response('x',{headers:{etag:'"1"'}});};
  const store=(m)=>({put:async(u,r)=>{await r.arrayBuffer();m.set(key(u),1);},match:async(u)=>m.has(key(u))?new Response('x',{headers:{etag:'"1"'}}):undefined,add:async(u)=>{await get(u);m.set(key(u),1);},addAll:async(l)=>{for(const u of l){await get(u);m.set(key(u),1);}},delete:async(u)=>m.delete(key(u)),keys:async()=>[...m.keys()].map(url=>({url}))});
  const caches={open:async(k)=>{if(!stores.has(k))stores.set(k,new Map());return store(stores.get(k));},has:async(k)=>stores.has(k),keys:async()=>[...stores.keys()],delete:async(k)=>stores.delete(k),match:async()=>undefined};
  vm.runInNewContext(fs.readFileSync(swFile,'utf8'),{self:{location:new URL('https://app.invalid/x/sw.js'),addEventListener:(t,f)=>{on[t]=f;},skipWaiting(){},clients:{claim(){}},registration:{}},caches,fetch:get,URL,Promise,Response,setTimeout,clearTimeout,console});
  const run=async(t,e)=>{const p=[];if(on[t])on[t](Object.assign({waitUntil:(x)=>p.push(x)},e));await Promise.all(p);return asked.splice(0);};
  return [await run('install'),await run('message',{data:{kind:'keep'}})];}
function lists(swFile){let got=[[],[]];try{got=JSON.parse(cp.execFileSync(process.execPath,[__filename,'--lists',path.resolve(swFile)],{encoding:'utf8',timeout:20000,stdio:['ignore','pipe','ignore']}));}catch(e){}
  const name=(l)=>[...new Set(l.map(u=>u.replace(/^\.\//,'')).map(u=>u===''?'index.html':u))];const f=name(got[0]),l=name(got[1]).filter(u=>!f.includes(u));
  if(f.length<6||!f.includes('app.js')||!f.includes('index.html'))stop('the service worker\'s list of files could not be read');
  return {first:f,later:l};}
// the flags the app can draw: its own table of country codes, and the three countries it names one by one (England, Scotland, Wales)
const flags=(src)=>((/\bFLAG_KEYS=new Set\('([a-z ]+)'\.split\(' '\)\)/.exec(src)||[])[1]||'').split(' ').concat([...src.matchAll(/\breturn '(gb-[a-z]{3})';/g)].map(m=>m[1])).filter(Boolean).map(k=>'flags/'+k+'.png');
// the pictures of the carved sets, which the app asks for when a set is on (HM29, batch 18, B57): its own table CSETS says which sets there are and the number at the end of their files' names
const SET_MEN=['wk','wq','wr','wb','wn','wp','bk','bq','br','bb','bn','bp','board'];
const sets=(src)=>[...((/\nconst CSETS=\{(.*)\};\n/.exec(src)||[])[1]||'').matchAll(/(\w+):\{name:'[^']*',v:(\d+)/g)].flatMap(m=>SET_MEN.map(f=>'sets/'+m[1]+'-'+f+'-'+m[2]+'.webp'));
// every file of the two lists that this tree has, and what the app asks for by itself; the ones of the second list it does not have are in kept.absent
function kept(swFile){const l=lists(swFile),root=path.dirname(swFile),has=(f)=>fs.existsSync(path.join(root,f)),gone=l.first.filter(f=>!has(f));
  if(gone.length)stop('the web app cannot open without '+gone.join(', ')+', and the tree does not have '+(gone.length>1?'them':'it'));
  const src=has('chess.jsx')?fs.readFileSync(path.join(root,'chess.jsx'),'utf8'):'',asked=[(/\bREADER_FILE='([\w.-]+)'/.exec(src)||[])[1]].concat(flags(src),sets(src)).filter(f=>f&&!l.first.concat(l.later).includes(f));
  const all=l.first.concat(l.later.filter(has),asked.filter(has));all.absent=l.later.concat(asked).filter(f=>!has(f));return all;}
const BUILD=/#\d{3,4} - \d{4}-\d\d-\d\d \d\d:\d\d ET[^"'\\]{0,24}/;
const GSTATIC=/https:\/\/www\.gstatic\.com\/firebasejs\/([\d.]+)\/firebase-([a-z-]+)\.js/g;

// AC25: the copies without a way to pay. app.js: each link becomes the empty text it is while the switch is off. The pages of text: written once more from app-settings.json, its links left out
const PAY='buy.stripe.com';
function unpaid(f,b){if(f==='app.js'&&b.includes(PAY))b=Buffer.from(b.toString('utf8').replace(/"https:\/\/buy\.stripe\.com\/\w+"/g,'""'));
  else if(/\.html$/.test(f)){const A=require('../gates/app-settings.js'),S=A.read(path.join(ROOT,'app-settings.json'));if(A.supportOn(S)){const r=A.compute(ROOT,A.noSupport(S),[f])[0];if(r)b=Buffer.from(r.text);}}
  if(/\.(js|html)$/.test(f)&&b.includes(PAY))stop(f+' still leads to a page where one pays');return b;}

const LIST=/const FILES = \[([^\]\n]*)\]\.map\(function\(n\)\{ return 'https:\/\/www\.gstatic\.com\/firebasejs\/([\d.]+)\/firebase-' \+ n \+ '\.js'; \}\);/g;
function page(html){let t=html;const once=(from,to,what)=>{const n=t.split(from).length-1;if(n!==1)stop('index.html: '+what+' stands there '+n+' times, not once');t=t.replace(from,()=>to);};
  once('<meta name="viewport"','<script src="./shell/shell.js"></script>\n  <meta name="viewport"','the viewport line');
  const csp=/(content="script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval')([^;"]*)(;)/;if(!csp.test(t))stop('index.html: the line that says where programs may come from is not as expected');t=t.replace(csp,'$1$3');
  const versions=new Set(),parts=new Set(),four=[...t.matchAll(LIST)];if(four.length!==1)stop('index.html: the list of Google\'s files the page starts with stands there '+four.length+' times, not once');
  const first=four[0][1].split(',').map(x=>x.trim().replace(/^'|'$/g,''));versions.add(four[0][2]);first.forEach(p=>parts.add(p));
  if(!['app','auth','firestore','functions'].every(p=>first.includes(p))||!first.every(p=>/^[a-z-]+$/.test(p)))stop('index.html: Google\'s files the page starts with are not the four that were expected ('+first.join(', ')+')');
  t=t.replace(LIST,()=>"if (window.CTShell && !window.CTShell.cloudOn()) return;   /* the iPhone app: signing in is switched off, so there is no account and none of these is asked for */\n    const FILES = ["+four[0][1]+"].map(function(n){ return n === 'auth' ? './shell/auth.js' : './shell/firebase/firebase-' + n + '.js'; });");
  t=t.replace(GSTATIC,(m,v,p)=>{versions.add(v);parts.add(p);return p==='auth'?'./shell/auth.js':'./shell/firebase/firebase-'+p+'.js';});
  if(versions.size!==1)stop('index.html: Google\'s files are not of one version ('+[...versions].join(', ')+')');
  const sw=/\n  <script>\s*if \('serviceWorker' in navigator\) \{[\s\S]*?<\/script>/;if(!sw.test(t))stop('index.html: the script that starts the service worker is not as expected');t=t.replace(sw,'');
  if(/serviceWorker\.register/.test(t))stop('index.html still starts a service worker');
  const from=[...t.matchAll(/(?:src|from|import)\s*(?:=|\()?\s*["'](https?:)?\/\/[^"']+["']/g)].map(m=>m[0]).concat(t.match(/gstatic\.com\/firebasejs/g)||[]);if(from.length)stop('index.html still loads a program from outside: '+from.join(', '));
  /* the one switch for Sign in with Apple is the website's own (WB8): read here, changed nowhere */
  const apple=[...html.matchAll(/^\s*appleSignIn:(true|false),\s*$/gm)];if(apple.length!==1)stop('index.html: the switch for Sign in with Apple (appleSignIn:false,) stands there '+apple.length+' times, not once');
  return {html:t,version:[...versions][0],parts:[...parts],apple:apple[0][1]==='true'};}
// one of Google's files, its one address outside turned into the file beside it
function firebaseFile(text,name){const t=text.replace(/(["'])https:\/\/www\.gstatic\.com\/firebasejs\/[\d.]+\/(firebase-[a-z-]+\.js)\1/g,'$1./$2$1');if(/(from|import)\s*\(?\s*["']https?:/.test(t))stop(name+' still loads a program from outside');return t.replace(/\n\/\/# sourceMappingURL=.*\s*$/,'\n');}

function build(o){const out=o.out,app=o.app||path.join(ROOT,'app.js'),files={};fs.rmSync(out,{recursive:true,force:true});
  const put=(f,b)=>{const p=path.join(out,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,b);files[f]=md5(b);};
  const k=kept(path.join(ROOT,'sw.js'));for(const f of k)if(f!=='index.html')put(f,unpaid(f,fs.readFileSync(f==='app.js'?app:path.join(ROOT,f))));
  const p=page(fs.readFileSync(path.join(ROOT,'index.html'),'utf8'));put('index.html',Buffer.from(p.html));
  const sw=Object.assign(JSON.parse(fs.readFileSync(path.join(__dirname,'switches.json'),'utf8')),{appleSignIn:p.apple,site:JSON.parse(fs.readFileSync(path.join(ROOT,'app-settings.json'),'utf8')).address},o.switches||{});
  put('shell/shell.js','window.CTShellSwitch='+JSON.stringify(sw)+';\n'+fs.readFileSync(path.join(__dirname,'shell/shell.js'),'utf8'));put('shell/auth.js',fs.readFileSync(path.join(__dirname,'shell/auth.js')));
  if(o.firebase){const dir=o.firebase,v=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8')).version;if(v!==p.version)stop('index.html names version '+p.version+' of Google\'s files and '+v+' is installed: change ios/package.json');
    for(const q of new Set([...p.parts,'app']))put('shell/firebase/firebase-'+q+'.js',Buffer.from(firebaseFile(fs.readFileSync(path.join(dir,'firebase-'+q+'.js'),'utf8'),'firebase-'+q+'.js')));}
  const bundle=fs.readFileSync(app,'utf8'),b=BUILD.exec(bundle);if(!b)stop('app.js carries no build number');
  const info={build:b[0],number:+/#(\d+)/.exec(b[0])[1],firebase:o.firebase?p.version:null,absent:k.absent,files};fs.writeFileSync(path.join(out,'version.json'),JSON.stringify(info,null,1)+'\n');return Object.assign(info,{wants:p.version,parts:p.parts});}

module.exports={build,kept,lists,flags,sets,page,firebaseFile,unpaid,ROOT,BUILD};
if(require.main===module&&opt('--lists')){askWorker(opt('--lists')).then(l=>{console.log(JSON.stringify(l));process.exit(0);},()=>process.exit(1));}
else if(require.main===module){try{
  const own=!opt('--out'),out=path.resolve(opt('--out')||path.join(__dirname,'www')),fb=path.join(__dirname,'node_modules','firebase');
  if(!process.argv.includes('--no-firebase')&&!fs.existsSync(path.join(fb,'package.json')))stop('Google\'s files are not here yet: run "npm ci --ignore-scripts" in the folder ios first (or --no-firebase for a look without sign in)');
  const r=build({out,app:opt('--app')&&path.resolve(opt('--app')),firebase:process.argv.includes('--no-firebase')?null:fb});
  if(own)fs.writeFileSync(path.join(__dirname,'App','Version.xcconfig'),'// written by ios/build-web.js: the number of the website\'s build that is inside\nCURRENT_PROJECT_VERSION = '+r.number+'\n');
  console.log('build-web: '+Object.keys(r.files).length+' files of the website\'s build '+r.build+' in '+path.relative(process.cwd(),out)+(r.firebase?', with Google\'s files '+r.firebase:', WITHOUT Google\'s files: no sign in, no online games')+(r.absent.length?'; the website names '+r.absent.join(', ')+', which the tree does not have yet':''));
}catch(e){console.error(e.message);process.exitCode=1;}}
