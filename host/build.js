#!/usr/bin/env node
// host/build.js - THE FOLDER THAT GOES TO THE HOST: what a phone has to load to run the app, and nothing else. [WB15, batch 18 #557, builder seat B29; story US-R431; gate 614]
//
//   node host/build.js               makes host/www, the folder Cloudflare serves (Cloudflare runs this line itself after every landing, in the folder host: "node build.js")
//   node host/build.js old           makes the files of the small public repository, which keeps the app at its former address, and puts them there: takes a copy of it, writes, commits, pushes
//   node host/build.js list          writes today's sizes into host/files.tsv (gates/build.sh runs it on every real build; commit what it writes)
//   node host/build.js accept        takes a new file onto that list, or a gone one off it: you have looked at it, and a phone has to load it
//   --out <dir>       into another folder (the tests). With old: only the files, nothing is fetched and nothing sent
//   --app <bundle>  --settings <file>    a trial with another app.js, with another app-settings.json
//   --repo <address>                     with old: another repository than the one the former address names (the tests, on this machine)
//
// WHAT GOES IN is what the app says it loads, read out of the app and typed nowhere here: the lists of its service worker, the files it asks for by itself (the board reader, the flags), the
// worker, the picture a shared link shows, the front page with its pictures, the page the notes for the stores' reviewers name, and three files the host asks for: the page for an address that is not there, _headers, and, once the Android app
// exists, the file that ties it to the address. host/files.tsv names every one of them with its size. A file that is not on that list stops this, and Cloudflare then goes on serving
// the folder it has. So nothing gets out by being put into the repository.
//
// AS THEY ARE, OR WITHOUT OUR REMARKS. app.js, the engine, the pictures and the manifest go in byte for byte. The pages, the worker, the lessons and the board reader carry remarks of ours
// between their lines (which job, what Kunal said, which test); host/strip.js takes those out, and gate 614 shows that the program is the same without them.
//
// ONE SWITCH, AND IT IS THE ADDRESS: app-settings.json, "address" and "formerAddress" (WB4's pair; gates/app-settings.js, MOVING TO A NEW ADDRESS). While they say today's address everything
// here can be made and looked at, and nothing of the app points anywhere else. Set to the new address and the one before, one build turns on: the former address says "We have a new home",
// the new one takes the progress over, the front page asks to be listed, and "old" has something to do.
//
// HOW LONG A BROWSER MAY KEEP A FILE (the second column of the list), as _headers tells it:
//   page   asked for every time, and nobody on the way may change it. "no-transform" is the word for that: without it Cloudflare may hide email addresses in a page and may put its own
//          counter of visitors into it (developers.cloudflare.com: Email Address Obfuscation; Web Analytics, Get started). The first breaks the address on the support page when there is no
//          connection, the second makes "no trackers" on the privacy page untrue; and both take the ETag away, by which the worker sees that nothing is new. The pages of text and the front
//          page have no program of ours either, so they say that none may run in them, whoever puts it there; the app's own page says in itself whose programs may.
//   ask    asked for every time; the same file again is not sent again (its ETag). That is what Cloudflare says of every file by itself, so no line is needed.
//   year   kept for a year: the name, or the ?v= behind it, changes with what is in it (the engine, the reader, his carved icons and his carved sets: sw.js, chess.jsx READER_FILE, CARVED and CSETS; the front page's pictures:
//          site/pictures.js).
// WHAT IS NOT SENT, on purpose: Cross-Origin-Opener-Policy, which parts the new page from the old one that hands the progress over (WB4) and Google's sign in window from the app; and
// Cross-Origin-Embedder-Policy, which would shut out Google's files. The engine needs neither: it is the one that runs on one thread and never asks for shared memory.
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os'),vm=require('vm');
const S=require('./strip.js'),A=require('../gates/app-settings.js'),W=require('../ios/build-web.js');
const ROOT=path.resolve(__dirname,'..'),LIST='host/files.tsv',YEAR='public, max-age=31536000, immutable',PAGE='public, max-age=0, must-revalidate, no-transform',TEXT="script-src 'none'; object-src 'none'; base-uri 'self'";
const stop=(m)=>{throw new Error('host/build: '+m);};

// ── THE PLACE: which of the two addresses, and whether the app has moved ──
const moved=(set)=>/^https?:/.test(set.formerAddress)&&set.formerAddress!==set.address;
const pathOf=(a)=>new URL(a).pathname;

// ── WHAT A PHONE LOADS, read out of the app. {file, keep, from (another file than the name says), why} ──
function wanted(root,text){const has=(f)=>fs.existsSync(path.join(root,f)),read=(f)=>text&&text[f]!==undefined?text[f]:fs.readFileSync(path.join(root,f),'utf8');const out=[],add=(file,keep,why,from)=>{if(!out.some(x=>x.file===file))out.push({file,keep,why,from:from===undefined?file:from});};
  const k=W.kept(path.join(root,'sw.js'));if(k.absent.length)stop('the app names '+k.absent.join(', ')+', and the tree does not have '+(k.absent.length>1?'them':'it'));
  const src=fs.readFileSync(path.join(root,'chess.jsx'),'utf8'),reader=(/\bREADER_FILE='([\w.-]+)'/.exec(src)||[])[1],great=(/\bGREAT_FILE='([\w.-]+)'/.exec(src)||[])[1];
  add('index.html','page','the app\'s page');add('app.js','ask','the app');add('sw.js','ask','the worker: no connection, and a new build whole or not at all');
  for(const f of k)add(f,/\.html$/.test(f)?'page':/^stockfish-/.test(f)||f===reader||/^(icons|sets)\//.test(f)?'year':'ask',/\.html$/.test(f)?'a page of text':/^icons\/small-/.test(f)?'one of his small signs':/^icons\//.test(f)?'one of his carved icons':/^sets\//.test(f)?'a carved set: its pieces, its board':/^stockfish-/.test(f)?'the engine':f===reader?'the board reader, at the first photo':/^flags\//.test(f)?'a flag beside a player\'s name':f==='lessons.js'?'the lessons':f===great?'the great games, when their page is opened':/\.png$/.test(f)?'the icon':f==='manifest.webmanifest'?'the name and icon on a Home Screen':'the app keeps it');
  // every size of the icon that the app's page and the manifest name: the worker keeps only the ones the app uses by itself [WB14, B54]
  for(const m of (read('index.html')+read('manifest.webmanifest')).matchAll(/<link rel="(?:icon|apple-touch-icon)" href="\.\/([\w.-]+)|"src": "\.\/([\w.-]+)/g))add(m[1]||m[2],'ask','the icon');
  const card=/property="og:image" content="[^"]*\/([\w.-]+)"/.exec(read('index.html'));if(!card||!has(card[1]))stop('index.html names no picture for a shared link, or one that is not there');add(card[1],'ask','the picture a shared link shows');
  const front=read('site/index.html');add('site/index.html','page','the front page');for(const m of front.matchAll(/(?:src|srcset|href)="(pics\/[\w-]+\.webp)\?v=[0-9a-f]+"/g))add('site/'+m[1],'year','a picture of the front page');
  // a page the two stores are given by its address and nothing in the app leads to: the notes for their reviewers name one, with pictures of what needs an account
  if(has('store/forms/answers.json'))for(const m of read('store/forms/answers.json').matchAll(/\{(?:nextA|a)ddress\}([\w./-]+\.html)/g))if(!out.some(x=>x.file===m[1])){add(m[1],'page','a page for the stores\' reviewers, who have its address');for(const p of read(m[1]).matchAll(/<img src="([\w-][\w./-]*)"/g))add(path.posix.join(path.posix.dirname(m[1]),p[1]),'ask','a picture on it');}
  add('404.html','page','for an address that is not there','host/404.html');add('_headers','-','for the host: how long each file may be kept',null);
  const link=readyLink(root,text);if(link)add('.well-known/assetlinks.json','ask','ties the Android app to the address','android/assetlinks.json');
  const lost=out.filter(x=>x.from&&!has(x.from));if(lost.length)stop('the tree does not have '+lost.map(x=>x.from).join(', '));return out;}
// the ownership file goes in once it says something true: a package name of his, and the code of the key that signs the app
function readyLink(root,text){try{const t=text&&text['android/assetlinks.json']!==undefined?text['android/assetlinks.json']:fs.readFileSync(path.join(root,'android/assetlinks.json'),'utf8'),g=JSON.parse(t)[0].target;return g.package_name!=='com.example.app'&&g.sha256_cert_fingerprints.length>0&&g.sha256_cert_fingerprints.every(x=>/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(x));}catch(e){return false;}}
// the address a page is seen at: Cloudflare sends /privacy.html on to /privacy and /site/index.html on to /site/
const seenAt=(f)=>'/'+f.replace(/(^|\/)index\.html$/,'$1').replace(/\.html$/,'');
function headers(files){const L=['# Written by host/build.js, which says why each line is there.'];
  for(const x of files.filter(x=>x.keep==='page'&&x.file!=='404.html')){L.push(seenAt(x.file),'  Cache-Control: '+PAGE);if(x.file!=='index.html')L.push('  Content-Security-Policy: '+TEXT);}
  const dirs=new Set();for(const x of files.filter(x=>x.keep==='year')){const d=/^(site\/pics\/|icons\/|sets\/)/.exec(x.file),p='/'+(d?d[1]+'*':x.file);if(!dirs.has(p)){dirs.add(p);L.push(p,'  Cache-Control: '+YEAR);}}
  L.push('https://:project.pages.dev/*','  X-Robots-Tag: noindex');return L.join('\n')+'\n';}   // Cloudflare's own second address of the same folder: not to be listed (its page "Headers")

// ── THE LIST ──
const readList=(root)=>fs.readFileSync(path.join(root,LIST),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{const [file,size,keep,why]=l.split('\t');return {file,size:+size,keep,why};});
function writeList(root,made){const kb=Math.round(made.reduce((n,x)=>n+x.size,0)/1024);
  fs.writeFileSync(path.join(root,LIST),'# host/files.tsv - every file of the folder that goes to the host, and nothing else goes there. A file that is not on this list stops host/build.js, and gate 614 is red for it.\n'
    +'# Written by host/build.js: the sizes on every real build ("list"), a new name only when somebody has looked at it ("accept"). Without our remarks, so a size can be under the tree\'s own.\n'
    +'# '+made.length+' files, '+kb+' KB. The columns: the file, its bytes, how long a browser may keep it (page, ask, year: host/build.js says what each means), what it is for.\n'
    +made.map(x=>[x.file,x.size,x.keep,x.why].join('\t')).join('\n')+'\n');}
const compare=(want,list)=>{const a=want.map(x=>x.file),b=list.map(x=>x.file);return {extra:a.filter(f=>!b.includes(f)),gone:b.filter(f=>!a.includes(f)&&f!=='.well-known/assetlinks.json'),kept:want.filter(x=>{const l=list.find(y=>y.file===x.file);return l&&l.keep!==x.keep;}).map(x=>x.file)};};

// ── THE FILES THEMSELVES ──
// o.app: another bundle; o.set: other values of app-settings.json; place: 'new' the folder for the host, 'old' the former address
function make(o){o=o||{};const root=o.root||ROOT,set=o.set||A.read(path.join(root,'app-settings.json')),text={};
  for(const r of A.compute(root,set)){if(!o.set&&!r.ok)stop(r.file+' does not say what app-settings.json says: run gates/build.sh, and commit what it writes');text[r.file]=r.text;}
  const app=fs.readFileSync(o.app||path.join(root,'app.js')),says=(/address:"([^"]*)",formerAddress:"([^"]*)"/.exec(app.toString('utf8'))||[]);
  if(says[1]!==set.address||says[2]!==set.formerAddress)stop('app.js was built for '+(says[1]||'no address')+(says[2]?' (before: '+says[2]+')':'')+', and app-settings.json says '+set.address+(set.formerAddress?' (before: '+set.formerAddress+')':'')+': run gates/build.sh');
  const on=moved(set),want=wanted(root,text);if(!o.accept){const c=compare(want,readList(root));
    if(c.extra.length)stop('not on the list host/files.tsv: '+c.extra.join(', ')+'. If a phone has to load it: node host/build.js accept, and look at what that changes');if(c.gone.length)stop('on the list host/files.tsv, and the app no longer loads it: '+c.gone.join(', ')+'. node host/build.js accept');
    if(c.kept.length)stop('the list host/files.tsv says something else of how long to keep '+c.kept.join(', ')+'. node host/build.js accept');}
  const program=(f,t)=>{try{new vm.Script(t,{filename:f});}catch(e){stop(f+' without its remarks does not read as a program: '+e.message);}return t;};
  const files=[];for(const x of want){let b;const src=()=>text[x.from]!==undefined?text[x.from]:fs.readFileSync(path.join(root,x.from),'utf8');
    if(x.file==='_headers')b=headers(want);else if(x.file==='app.js')b=app;
    else if(/\.html$/.test(x.file)){b=S.html(src());for(const m of b.matchAll(/<script\b(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g))program(x.file,m[1]);
      if(x.file==='site/index.html'&&on){const t=b.replace(/<meta name="robots" content="noindex, nofollow">\n?/,'');if(t===b)stop('site/index.html: the line that asks not to be listed is not as expected');b=t;}}   // WB2: "it asks not to be listed until he has an address for it"
    else if(/\.js$/.test(x.file)&&!/^stockfish-/.test(x.file))b=program(x.file,S.js(src()));
    else b=text[x.from]!==undefined?text[x.from]:fs.readFileSync(path.join(root,x.from));
    b=Buffer.from(b);files.push({file:x.file,keep:x.keep,why:x.why,size:b.length,b});}
  return {files:point(files,'/'),set,on,build:(W.BUILD.exec(app.toString('utf8'))||['no build number'])[0]};}
// the 404 page leads back to the app, and it can be shown at any address, so its way back is a whole path: / at the new place, the folder of the app at the former one
const point=(files,at)=>files.map(x=>{if(x.file!=='404.html')return x;const b=Buffer.from(x.b.toString('utf8').replace(/href="[^"]*" data-way-back/,()=>'href="'+at+'" data-way-back'));return Object.assign({},x,{b,size:b.length});});
function put(dir,files){for(const x of files){const p=path.join(dir,x.file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,x.b);}}

// the folder for the host
function build(o){const m=make(o);if(m.on&&pathOf(m.set.address)!=='/')stop('Cloudflare serves this folder at the root of its address, and app-settings.json has a path behind it: '+m.set.address);
  fs.rmSync(o.out,{recursive:true,force:true});put(o.out,m.files);return m;}

// ── THE FORMER ADDRESS: a small public repository with the finished app and nothing else ──
// It is the account's own one, <account>.github.io, and the app stands in the folder the former address names; GitHub serves that folder once the project's own page is down, so no
// repository has to be renamed (claude/agents/wb15/the-day-it-goes-on.md). The same files as at the new place, so the same build at both, without the three that are for the other host and the front page.
const NOT_OLD=/^(_headers|\.well-known\/|site\/|404\.html$)/;
function oldFiles(m){if(!m.on)stop('the app has not moved: "formerAddress" in app-settings.json is empty, so the former address has nothing to say yet');
  const at=pathOf(m.set.formerAddress),dir=at.slice(1);return point(m.files.filter(x=>x.file==='404.html'),at).concat([{file:'.nojekyll',b:Buffer.alloc(0),size:0,why:'GitHub: serve the files as they are'}],m.files.filter(x=>!NOT_OLD.test(x.file)).map(x=>Object.assign({},x,{file:dir+x.file})));}
function old(o){const m=make(o),files=oldFiles(m),host=new URL(m.set.formerAddress).hostname;if(o.out){fs.rmSync(o.out,{recursive:true,force:true});put(o.out,files);return Object.assign(m,{old:files});}
  const who=/^([a-z0-9-]+)\.github\.io$/.exec(host);if(!who&&!o.repo)stop('the former address is not one of GitHub\'s, so there is no repository to fill: '+host);
  const repo=o.repo||'https://github.com/'+who[1]+'/'+host,tmp=fs.mkdtempSync(path.join(os.tmpdir(),'former-address-')),dir=path.join(tmp,'r');
  const git=(...a)=>{const env=Object.assign({},process.env);for(const k of Object.keys(env))if(/^GIT_(DIR|WORK_TREE|INDEX_FILE|OBJECT_DIRECTORY)$/.test(k))delete env[k];return cp.execFileSync('git',a,{cwd:fs.existsSync(dir)?dir:tmp,encoding:'utf8',env,stdio:['ignore','pipe','pipe']});};
  try{git('clone','--quiet','--depth','1',repo,dir);
    const there=git('ls-files').split('\n').filter(Boolean),ours=there.filter(f=>/(^|\/)(chess\.jsx|CLAUDE\.md|gates|claude|functions)(\/|$)/.test(f));if(ours.length)stop('that repository holds '+ours[0]+': it is not the small public one. Nothing was written');
    for(const f of there)fs.rmSync(path.join(dir,f),{force:true});put(dir,files);git('add','-A','-f');
    const now=git('ls-files').split('\n').filter(Boolean).sort(),want=files.map(x=>x.file).sort();if(JSON.stringify(now)!==JSON.stringify(want))stop('what would be sent is not the list: '+now.filter(f=>!want.includes(f)).concat(want.filter(f=>!now.includes(f))).slice(0,5).join(', '));
    if(!git('status','--porcelain').trim())return Object.assign(m,{old:files,sent:false,repo});
    git('commit','--quiet','-m','The app, build '+m.build);git('push','--quiet','origin','HEAD:main');return Object.assign(m,{old:files,sent:true,repo,sha:git('rev-parse','HEAD').trim()});
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}}

module.exports={ROOT,LIST,make,build,old,oldFiles,wanted,headers,readList,writeList,compare,moved,seenAt,put,PAGE,YEAR};
if(require.main===module){const a=process.argv.slice(2),opt=(k)=>{const i=a.indexOf(k);return i<0?null:a[i+1];},cmd=a[0]&&!a[0].startsWith('--')?a[0]:'';
  try{const o={app:opt('--app')&&path.resolve(opt('--app')),set:opt('--settings')?A.read(path.resolve(opt('--settings'))):undefined},kb=(l)=>Math.round(l.reduce((n,x)=>n+x.size,0)/1024)+' KB';
    if(cmd===''){const m=build(Object.assign(o,{out:path.resolve(opt('--out')||path.join(__dirname,'www'))}));console.log('host/build: '+m.files.length+' files, '+kb(m.files)+', build '+m.build+', for '+m.set.address+(m.on?', which takes over from '+m.set.formerAddress:' (the app has not moved: a copy to look at)'));}
    else if(cmd==='old'){const m=old(Object.assign(o,{out:opt('--out')&&path.resolve(opt('--out')),repo:opt('--repo')}));console.log('host/build: the former address '+m.set.formerAddress+', '+m.old.length+' files, '+kb(m.old)+', build '+m.build+(opt('--out')?', written and not sent':m.sent?', sent to '+m.repo:': '+m.repo+' has them already'));}
    else if(cmd==='list'||cmd==='accept'){const m=make(Object.assign(o,{accept:cmd==='accept'}));writeList(ROOT,m.files);console.log('host/build: host/files.tsv written, '+m.files.length+' files, '+kb(m.files));}
    else{console.error('usage: node host/build.js [old|list|accept] [--out <dir>] [--app <bundle>] [--settings <file>] [--repo <address>]');process.exitCode=2;}
  }catch(e){console.error(e.message);process.exitCode=1;}}
