#!/usr/bin/env node
// ios/build-web.js - THE WEB PART OF THE IPHONE APP, made from the very files the website serves. [WB7, batch 18 #557, builder seat B16]
//
//   node ios/build-web.js                  makes ios/www and ios/App/Version.xcconfig (then: npx cap sync ios)
//   node ios/build-web.js --out <dir>      the same into another folder (the tests); --app <bundle> takes another app.js; --no-firebase leaves Google's files out
//
// WHAT GOES IN. The list is the service worker's own: every file the installed web app keeps for a day without a network is in the app, and nothing else.
// app.js, lessons.js, the engine, the legal pages and the icons are copied as they are, byte for byte. index.html is the website's with six changes, and
// each of them must find its place or this stops:
//   1. ios/shell/shell.js is the first script: links, pages and sign in take the phone's own ways from there on.
//   2. Google's sign in and database files are inside the app (Apple's rule 2.5.2: an app is complete in itself). Their addresses at gstatic.com become
//      files here; they come from the npm package "firebase" of the version index.html names, which package-lock.json holds to its fingerprint.
//   3. the file for signing in is ios/shell/auth.js, which hands the web's pop up over to the phone's own sheet.
//   4. the page may load no program from anywhere but the app itself.
//   5. no service worker: the files are in the app already.
//   6. just before the app starts, the shell takes the account away while signing in is switched off (ios/switches.json).
// The website's address, for links the app gives out, is the one in app-settings.json.
// version.json beside them says which build of the website it is and the fingerprint of each file.
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const ROOT=path.resolve(__dirname,'..'),opt=(k)=>{const i=process.argv.indexOf(k);return i<0?null:process.argv[i+1];};
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex');
const stop=(m)=>{throw new Error('build-web: '+m);};

// the service worker's own list, read by running its install with stand-ins
function kept(swFile){let list=null;const on={};const cache={addAll:async(l)=>{list=l;},put:async()=>{}};
  vm.runInNewContext(fs.readFileSync(swFile,'utf8'),{self:{location:new URL('https://app.invalid/x/sw.js'),addEventListener:(t,f)=>{on[t]=f;},skipWaiting(){},clients:{claim(){}}},caches:{open:()=>({then:(f)=>{f(cache);return {then:()=>({})};}}),match:async()=>undefined,keys:async()=>[],delete:async()=>true},URL,Promise,Response:typeof Response==='undefined'?function(){}:Response,fetch:async()=>{throw new Error('no network');},setTimeout,clearTimeout,console});
  if(on.install)on.install({waitUntil(){}});if(!list||list.length<8)stop('the service worker\'s list of files could not be read');
  return [...new Set(list.map(u=>u.replace(/^\.\//,'')).map(u=>u===''?'index.html':u))];}
const BUILD=/#\d{3,4} - \d{4}-\d\d-\d\d \d\d:\d\d ET[^"'\\]{0,24}/;
const GSTATIC=/https:\/\/www\.gstatic\.com\/firebasejs\/([\d.]+)\/firebase-([a-z-]+)\.js/g;

function page(html,shell){let t=html;const once=(from,to,what)=>{const n=t.split(from).length-1;if(n!==1)stop('index.html: '+what+' stands there '+n+' times, not once');t=t.replace(from,()=>to);};
  once('<meta name="viewport"','<script src="./shell/shell.js"></script>\n  <meta name="viewport"','the viewport line');
  const csp=/(content="script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval')([^;"]*)(;)/;if(!csp.test(t))stop('index.html: the line that says where programs may come from is not as expected');t=t.replace(csp,'$1$3');
  const versions=new Set(),parts=new Set();t=t.replace(GSTATIC,(m,v,p)=>{versions.add(v);parts.add(p);return p==='auth'?'./shell/auth.js':'./shell/firebase/firebase-'+p+'.js';});
  if(versions.size!==1||!['app','auth','firestore','functions'].every(p=>parts.has(p)))stop('index.html: Google\'s files are not the four of one version that were expected ('+[...versions].join(', ')+': '+[...parts].join(', ')+')');
  once('<script src="./app.js"></script>','<script>window.CTShell&&CTShell.beforeApp()</script>\n  <script src="./app.js"></script>','the line that loads the app');
  const sw=/\n  <script>\s*if \('serviceWorker' in navigator\) \{[\s\S]*?<\/script>/;if(!sw.test(t))stop('index.html: the script that starts the service worker is not as expected');t=t.replace(sw,'');
  const from=[...t.matchAll(/(?:src|from|import)\s*(?:=|\()?\s*["'](https?:)?\/\/[^"']+["']/g)].map(m=>m[0]);if(from.length)stop('index.html still loads a program from outside: '+from.join(', '));
  return {html:t,version:[...versions][0],parts:[...parts]};}
// one of Google's files, its one address outside turned into the file beside it
function firebaseFile(text,name){const t=text.replace(/(["'])https:\/\/www\.gstatic\.com\/firebasejs\/[\d.]+\/(firebase-[a-z-]+\.js)\1/g,'$1./$2$1');if(/(from|import)\s*\(?\s*["']https?:/.test(t))stop(name+' still loads a program from outside');return t.replace(/\n\/\/# sourceMappingURL=.*\s*$/,'\n');}

function build(o){const out=o.out,app=o.app||path.join(ROOT,'app.js'),files={};fs.rmSync(out,{recursive:true,force:true});
  const put=(f,b)=>{const p=path.join(out,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,b);files[f]=md5(b);};
  for(const f of kept(path.join(ROOT,'sw.js')))if(f!=='index.html')put(f,fs.readFileSync(f==='app.js'?app:path.join(ROOT,f)));
  const p=page(fs.readFileSync(path.join(ROOT,'index.html'),'utf8'));put('index.html',Buffer.from(p.html));
  const sw=Object.assign(JSON.parse(fs.readFileSync(path.join(__dirname,'switches.json'),'utf8')),{site:JSON.parse(fs.readFileSync(path.join(ROOT,'app-settings.json'),'utf8')).address},o.switches||{});
  put('shell/shell.js','window.CTShellSwitch='+JSON.stringify(sw)+';\n'+fs.readFileSync(path.join(__dirname,'shell/shell.js'),'utf8'));put('shell/auth.js',fs.readFileSync(path.join(__dirname,'shell/auth.js')));
  if(o.firebase){const dir=o.firebase,v=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8')).version;if(v!==p.version)stop('index.html names version '+p.version+' of Google\'s files and '+v+' is installed: change ios/package.json');
    for(const q of new Set([...p.parts,'app']))put('shell/firebase/firebase-'+q+'.js',Buffer.from(firebaseFile(fs.readFileSync(path.join(dir,'firebase-'+q+'.js'),'utf8'),'firebase-'+q+'.js')));}
  const bundle=fs.readFileSync(app,'utf8'),b=BUILD.exec(bundle);if(!b)stop('app.js carries no build number');
  const info={build:b[0],number:+/#(\d+)/.exec(b[0])[1],firebase:o.firebase?p.version:null,files};fs.writeFileSync(path.join(out,'version.json'),JSON.stringify(info,null,1)+'\n');return Object.assign(info,{wants:p.version,parts:p.parts});}

module.exports={build,kept,page,firebaseFile,ROOT};
if(require.main===module){try{
  const own=!opt('--out'),out=path.resolve(opt('--out')||path.join(__dirname,'www')),fb=path.join(__dirname,'node_modules','firebase');
  if(!process.argv.includes('--no-firebase')&&!fs.existsSync(path.join(fb,'package.json')))stop('Google\'s files are not here yet: run "npm ci --ignore-scripts" in the folder ios first (or --no-firebase for a look without sign in)');
  const r=build({out,app:opt('--app')&&path.resolve(opt('--app')),firebase:process.argv.includes('--no-firebase')?null:fb});
  if(own)fs.writeFileSync(path.join(__dirname,'App','Version.xcconfig'),'// written by ios/build-web.js: the number of the website\'s build that is inside\nCURRENT_PROJECT_VERSION = '+r.number+'\n');
  console.log('build-web: '+Object.keys(r.files).length+' files of the website\'s build '+r.build+' in '+path.relative(process.cwd(),out)+(r.firebase?', with Google\'s files '+r.firebase:', WITHOUT Google\'s files: no sign in, no online games'));
}catch(e){console.error(e.message);process.exitCode=1;}}
