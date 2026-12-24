#!/usr/bin/env node
// claude/agents/wb15/the-browsers-own-memory.js - THE APP OPENED AGAIN IN THE SAME TAB, IN A REAL CHROMIUM. [WB12, batch 18 #557, B29; found by the orchestrator, 24 Dec 2026]
//   node claude/agents/wb15/the-browsers-own-memory.js <bundle> [<another sw.js>]      about 25 seconds, part of no suite; exit 1 when the page of one build stood beside the app of another
// A file that says max-age=600 is taken out of the browser's own memory for ten minutes, and the worker is not asked. Neither gate 161 (node has no such memory) nor a gate in the harness can see that: the harness
// cuts other hosts off with a route, and a route switches the browser's caches off. So this runs beside them: the folder for the host, answered by GitHub's rules (gates/drive/place.js) and packed as GitHub sends it,
// a real profile on disk, the real worker; every other host is cut off by its name.
//   1. the same tab: the app twice, then a later build is put there, and the app three times more: which build the page is of, and which the app.
//   2. the same with files downloaded a day ago: the browser counts the ten minutes from the file's Date, so such a file is never taken out of its memory, whatever it says. sw.js's age rule (young) stands on this.
//   3. a tab of its own each time: when Home is up, and how much of the compiled app Chromium had at hand - for a build just downloaded, and for one downloaded a day ago.
// 24 Dec 2026, Chromium 158:
//   the worker of f860d414:  AA | AA | BA | BA | BA, app.js out of the browser's own memory from the second opening on; the compiled app at hand from the second tab on (1,033 KB), Home at 187 to 257 ms
//   with sw.js's fresh:      AA | AA | BB | BB | BB; just downloaded no compiled app at hand, Home at 266 to 381 ms; downloaded a day ago 1,033 KB again, Home at 213 to 269 ms
// Why not no-cache for ever: with it Chromium never has the compiled app at hand. For a build the install had kept (5,935 KB compiled) Home came at 0.30 s and not at 0.17, the middle of four openings each.
'use strict';
const fs=require('fs'),path=require('path'),os=require('os'),zlib=require('zlib'),cp=require('child_process'),W=path.resolve(__dirname,'../../..'),APP=process.argv[2],SW=process.argv[3]||path.join(W,'sw.js');
if(!APP){console.error('usage: the-browsers-own-memory.js <bundle> [<another sw.js>]');process.exit(2);}
const H=require(W+'/gates/drive/place'),B=require(W+'/host/build.js'),P=(()=>{for(const m of ['/opt/node22/lib/node_modules/playwright','playwright'])try{return require(m);}catch(e){}throw new Error('no playwright here');})();
const T=fs.mkdtempSync(path.join(os.tmpdir(),'memory-'));process.on('exit',()=>{try{fs.rmSync(T,{recursive:true,force:true});}catch(e){}});
const DAY=86400e3,zip=new Map();let mixed=0;
const put=(d,f,t)=>{const p=path.join(d,f);fs.rmSync(p,{force:true});fs.writeFileSync(p,t);};
// one build of the app in a folder of its own: its page and its app both say which it is
const build=(L)=>{const d=path.join(T,L);cp.execFileSync('cp',['-rl',path.join(T,'folder'),d]);put(d,'sw.js',fs.readFileSync(SW));put(d,'app.js',fs.readFileSync(path.join(T,'folder/app.js'),'utf8')+'\n;window.__build="'+L+'";');put(d,'index.html',fs.readFileSync(path.join(T,'folder/index.html'),'utf8').replace('<head>','<head><meta name="build" content="'+L+'">'));return d;};
const github=(d,back)=>{const at=H.github({'chess-trainer':d});return (u,q)=>{const r=at(u,q),h=Object.assign({},r.headers,{date:new Date(Date.now()-back).toUTCString()});if(r.status!==200||!/javascript|html|json/.test(h['content-type']||''))return Object.assign({},r,{headers:h});
  const k=H.md5(r.body);if(!zip.has(k))zip.set(k,zlib.gzipSync(r.body));return {status:200,headers:Object.assign(h,{'content-encoding':'gzip','content-length':String(zip.get(k).length),etag:'W/'+h.etag}),body:zip.get(k)};};};
(async()=>{B.build({out:path.join(T,'folder'),app:path.resolve(APP),accept:true});const srv=await H.serve(github(build('A'),0)),url=srv.url+'/chess-trainer/';
  const ctx=await P.chromium.launchPersistentContext(path.join(T,'profile'),{headless:true,viewport:{width:375,height:761},isMobile:true,hasTouch:true,args:['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1']});
  await ctx.addInitScript(()=>{try{localStorage.setItem('ct_welcome','harness');localStorage.setItem('ct_pool','3');}catch(e){}const o=new MutationObserver(()=>{const r=document.getElementById('root');if(r&&r.children.length&&!document.getElementById('boot')){window.__up=Math.round(performance.now());o.disconnect();}});o.observe(document,{childList:true,subtree:true});});
  const open=async(p)=>{await p.goto(url,{waitUntil:'load'});await p.waitForFunction(()=>window.__up,null,{timeout:20000});return p.evaluate(()=>({set:(document.querySelector('meta[name="build"]')||{}).content+window.__build,up:window.__up,asked:((performance.getEntriesByType('resource').find(x=>/\/app\.js/.test(x.name))||{}).workerStart||0)>0}));};
  const said=(r)=>r.set+(r.asked?'':' (app.js out of the browser\'s own memory)'),kept=(p)=>p.evaluate(async()=>{for(const k of await caches.keys())if(k.startsWith('app-set-')&&await (await caches.open(k)).match('./whole'))return !!navigator.serviceWorker.controller;return false;});
  // 1. the same tab
  let p=ctx.pages()[0]||await ctx.newPage();await open(p);for(let i=0;i<150&&!await kept(p);i++)await p.waitForTimeout(100);await p.waitForTimeout(800);
  const one=[];for(let i=0;i<2;i++){one.push(await open(p));await p.waitForTimeout(400);}srv.at=github(build('B'),0);for(let i=0;i<3;i++){one.push(await open(p));await p.waitForTimeout(700);}
  mixed+=one.filter(r=>r.set[0]!==r.set[1]).length;console.log('the same tab (page and app), a later build after the second opening: '+one.map(said).join(' | '));
  // 2 and 3. how fast, and the same tab with older files
  const tabs=async(n)=>{const l=[];for(let i=0;i<n;i++){const q=await ctx.newPage(),c=await ctx.newCDPSession(q),ev=[];let end=null;const over=new Promise(ok=>{end=ok;});c.on('Tracing.dataCollected',e=>ev.push(...e.value));c.on('Tracing.tracingComplete',()=>end());await c.send('Tracing.start',{transferMode:'ReportEvents',categories:'v8,devtools.timeline'});
      const r=await open(q);await q.waitForTimeout(1000);await c.send('Tracing.end');await Promise.race([over,q.waitForTimeout(5000)]);const had=ev.filter(e=>e.name==='v8.compile'&&/\/app\.js/.test(JSON.stringify(e.args||{}))).map(e=>(e.args.data||{}).consumedCacheSize||0)[0]||0;l.push([r.up,Math.round(had/1000)]);await q.close();}
    return 'Home at '+l.map(x=>x[0]).join(', ')+' ms, compiled app at hand: '+l.map(x=>x[1]).join(', ')+' KB';};
  console.log('a tab of its own each time, just downloaded:       '+await tabs(4));
  srv.at=github(build('C'),DAY);await p.close();p=await ctx.newPage();const two=[];for(let i=0;i<3;i++){two.push(await open(p));await p.waitForTimeout(700);}
  console.log('a tab of its own each time, downloaded a day ago:  '+await tabs(4));
  srv.at=github(build('D'),DAY);for(let i=0;i<2;i++){two.push(await open(p));await p.waitForTimeout(700);}
  mixed+=two.filter(r=>r.set[0]!==r.set[1]).length;console.log('the same tab, files a day old, a later build after the third opening: '+two.map(said).join(' | '));
  await ctx.close();await srv.close();console.log(mixed?mixed+' openings had the page of one build and the app of another':'every opening was of one build');process.exit(mixed?1:0);
})().catch(e=>{console.error('STOPPED '+e.stack);process.exit(2);});
