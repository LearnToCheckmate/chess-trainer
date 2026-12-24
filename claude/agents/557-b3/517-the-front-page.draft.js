'use strict';
// gates/regress/517-the-front-page.js - THE WEBSITE'S FRONT PAGE SAYS WHAT THE APP DOES, OPENS IT, AND IS LIGHT, QUIET AND READABLE. TC-WB2a..o.
//
// WHY [batch 18 #557 B3, WB2; jobs/a-front-page-for-the-website-2026-12-23; his question 217, the website first; US-R330]: a stranger who gets the address meets this page before the app.
// It lives in site/ and is not linked from the app, and asks not to be listed, until he has an address for it.
// THE FILES (plain Node):
//  TC-WB2a site/index.html is there, asks not to be listed, and nothing the app serves links to it.
//  TC-WB2b it asks nobody else for anything: no script or style file, no letters from elsewhere, no address of another site in it but the ones a reader may tap.
//  TC-WB2c the page and every file it shows weigh under 400 KB together.
//  TC-WB2d its pictures are the app's own, made by site/pictures.js: each file is the one the list pics/pictures.json was written with, and the words that stood on those screens name the example
//          players only and no real person. (A test cannot read a picture, so it reads the words the script saw.)
//  TC-WB2e what it says in numbers is what the app says: the puzzles it counts, the minutes of a first lesson.
// ON A PHONE (375x812), AN IPAD UPRIGHT (820x1180) AND A COMPUTER (1440x900):
//  TC-WB2f nothing runs past the side of the screen, every picture is drawn, and the headline and Open the app are whole on the first screen.
//  TC-WB2g the name in the tab, at the top and at the foot is the one of app-settings.json.
//  TC-WB2h every word reads at 4.5 to 1 or better, 3 to 1 for large ones (gates/contrast.js, the app's own measure).
//  TC-WB2i every link takes a tap over 44 points, both ways, and is under its own middle.
//  TC-WB2j the two store buttons are out of sight while they have no address, and with one they stand on the screen, 44 or more tall.
//  TC-WB2k zero page errors.
// ONCE, on the phone:
//  TC-WB2l every link answers; Privacy, Terms, Support and Delete account are among them.
//  TC-WB2m Open the app opens the app.
//  TC-WB2n on a slow phone line (1.6 Mbit/s, 150 ms, a processor four times slower: gates 370 and 435 use the same) the largest thing on the first screen is drawn in under a second, in the best
//          of three opens - the machine is shared, and the line is what is measured.
//  TC-WB2o the page asked its own address only.
// CT_G517_PAGE=<file under site/> reads another page (the looks he chose from). KNOW ITS LIMIT: headless Chromium, not his Safari; how it looks is his to say.
const fs=require('fs'),path=require('path'),crypto=require('crypto');const L=require('../lib');const A=require('../app-settings'),C=require('../contrast'),W=require('../drive/showcase');
const ROOT=L.ROOT,FILE=process.env.CT_G517_PAGE||'index.html',PAGE=path.join(ROOT,'site',FILE);const GEOS=[['w375h812','375x812'],['w820h1180','820x1180'],['w1440h900','1440x900']];
const read=(f)=>{try{return fs.readFileSync(f,'utf8');}catch(e){return '';}};const kb=(n)=>Math.round(n/102.4)/10;
// the page's own words, tags out
const plain=(h)=>h.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1\s*>/g,' ').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ');
function theFiles(NAME){
  const h=read(PAGE);const robots=/<meta name="robots" content="([^"]*)"/.exec(h);
  const links=[];for(const f of ['index.html','manifest.webmanifest','sw.js','privacy.html','terms.html','refund.html','delete-account.html','support.html','chess.jsx'])for(const m of read(path.join(ROOT,f)).matchAll(/["'(=](\.?\/?site\/[\w./-]*)/g))links.push(f+' '+m[1]);
  L.say(h.length>2000&&!!robots&&/\bnoindex\b/.test(robots[1])&&!links.length,'TC-WB2a the front page is there, asks not to be listed ('+(robots?robots[1]:'no such line')+') and the app does not link to it'+(links.length?': '+links.join(', '):''),links);
  if(h.length<=2000)return null;
  const code=h.replace(/<!--[\s\S]*?-->/g,'');const out=[...code.matchAll(/(?:src|href|srcset|content|url\(|@import)\s*[=(]?\s*["']?((?:https?:)?\/\/[^"')\s>]+)/g)].map(m=>m[1]).filter(u=>!u.startsWith(A.read(path.join(ROOT,'app-settings.json')).address));
  const ext=[...code.matchAll(/<script[^>]*\ssrc=|<link[^>]*rel="stylesheet"|@import|@font-face/g)].map(m=>m[0].slice(0,60));
  L.say(!out.length&&!ext.length,'TC-WB2b the page asks nobody else for anything ('+(out.concat(ext).slice(0,3).join(' | ')||'no outside address, script, style or letters')+')',{out,ext});
  const files=[...new Set([...code.matchAll(/(?:src|srcset)="([^"#:]+)"|url\(["']?([^"')#:]+)["']?\)/g)].map(m=>(m[1]||m[2]).split(' ')[0]))].filter(Boolean);const gone=files.filter(f=>!fs.existsSync(path.join(ROOT,'site',f)));
  const size=Buffer.byteLength(h)+files.filter(f=>!gone.includes(f)).reduce((s,f)=>s+fs.statSync(path.join(ROOT,'site',f)).size,0);
  L.say(!gone.length&&size<400*1024&&files.length>=3,'TC-WB2c the page and its '+files.length+' pictures weigh '+kb(size)+' KB (under 400)'+(gone.length?'; missing: '+gone.join(', '):''),{files,gone,size});
  let list={};try{list=JSON.parse(read(path.join(ROOT,'site','pics','pictures.json')));}catch(e){}
  const bad=[];let players=0;for(const f of files.filter(f=>/^pics\//.test(f)&&!gone.includes(f))){const n=path.basename(f).replace(/\.\w+$/,''),e=list[n];if(!e){bad.push(n+' is not in the list');continue;}
    if(crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT,'site',f))).digest('hex')!==e.md5)bad.push(n+' is not the file the script wrote');const m=W.REAL.exec(e.words);if(m)bad.push(n+' shows "'+m[0]+'"');if(/\bRobin\b/.test(e.words)&&/\bSam\b/.test(e.words))players++;}
  L.say(!bad.length&&players>=1,'TC-WB2d the pictures are the app\'s own, with the example players and no real person ('+files.length+' pictures, '+players+' with Robin and Sam)'+(bad.length?': '+bad.join('; '):''),bad);
  const t=plain(h),js=read(path.resolve(process.env.CT_APP||path.join(ROOT,'app.js')));const n=(/(\d[\d,]*) (?:more|puzzles|tactical)/.exec(t)||[])[1],app=(/(\d+) tactical puzzles/.exec(js)||[])[1];const two=/first lesson takes two minutes/i.test(t);
  L.say((!n||n.replace(',','')===app)&&(!two||/Two minutes, move by move/.test(js)),'TC-WB2e its numbers are the app\'s: '+(n||'no')+' puzzles (the app says '+app+')'+(two?', a first lesson of two minutes, as Home says':''),{n,app});
  return h;
}
const LOOK=()=>{const vis=(e)=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&c.display!=='none';};const R=(e)=>{const r=e.getBoundingClientRect();return {l:Math.round(r.left*10)/10,t:Math.round(r.top*10)/10,r:Math.round(r.right*10)/10,b:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};};
  const h1=document.querySelector('h1'),go=[...document.querySelectorAll('a')].filter(a=>/^Open the app$/.test(a.textContent.trim())&&vis(a));const g=document.createRange();if(h1)g.selectNodeContents(h1);
  return {sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,sh:document.documentElement.scrollHeight,vw:innerWidth,vh:innerHeight,h1:h1?{...(()=>{const r=g.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom};})(),txt:h1.textContent.trim()}:null,go:go.map(R),
    pics:[...document.images].map(i=>({src:i.getAttribute('src'),ok:i.complete&&i.naturalWidth>0,alt:(i.getAttribute('alt')||'').length})),title:document.title,store:[...document.querySelectorAll('.store')].map(a=>({k:a.getAttribute('data-store'),href:a.getAttribute('href'),seen:vis(a)})),
    foot:(document.querySelector('footer')||{textContent:''}).textContent.replace(/\s+/g,' '),name:(document.querySelector('.name')||{textContent:''}).textContent.trim()};};
// each link brought on the screen, walked from its middle outwards for as long as it is the topmost thing
const TAPS=async()=>{const out=[];for(const a of document.querySelectorAll('a[href],button')){const r0=a.getBoundingClientRect();if(r0.width<=1||r0.height<=1)continue;a.scrollIntoView({block:'center'});await new Promise(k=>requestAnimationFrame(()=>requestAnimationFrame(k)));
  const r=a.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const mine=(px,py)=>{const h=document.elementFromPoint(px,py);return !!h&&(h===a||a.contains(h));};const run=(dx,dy)=>{let n=0;while(n<120&&mine(x+dx*(n+0.5),y+dy*(n+0.5)))n+=0.5;return n;};
  out.push({txt:a.textContent.trim().slice(0,24),mid:mine(x,y),w:Math.round((run(-1,0)+run(1,0))*10)/10,h:Math.round((run(0,-1)+run(0,1))*10)/10});}scrollTo(0,0);return out;};
L.run(async()=>{
  const NAME=A.appName();if(!theFiles(NAME))return;
  for(const [geo,S] of GEOS){const b=await L.launch({geo,name:'g517-'+geo,dev:false});const url=b.url+'site/'+FILE;const asked=[];b.page.on('request',r=>asked.push(r.url()));
    await b.page.goto(url,{waitUntil:'load'});await b.page.evaluate(async()=>{for(const i of document.images){i.loading='eager';}await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;})));});await b.settle(300);
    const m=await b.page.evaluate(LOOK);await b.shot('557-wb2-'+geo);
    L.say(m.sw<=m.cw+0.5&&m.pics.length>=3&&m.pics.every(p=>p.ok&&p.alt>10)&&!!m.h1&&m.h1.l>=0&&m.h1.r<=m.vw&&m.h1.t>=0&&m.h1.b<=m.vh&&m.go.length>=1&&m.go[0].t>=0&&m.go[0].b<=m.vh,'TC-WB2f '+S+' nothing runs past the side ('+m.sw+' of '+m.cw+'), '+m.pics.filter(p=>p.ok).length+' of '+m.pics.length+' pictures are drawn, the headline ends at '+Math.round(m.h1?m.h1.b:-1)+' and Open the app at '+Math.round(m.go.length?m.go[0].b:-1)+' of '+m.vh,m);
    L.say(m.title.includes(NAME)&&m.name===NAME&&m.foot.includes(NAME),'TC-WB2g '+S+' the name is "'+NAME+'" in the tab, at the top and at the foot',{title:m.title,name:m.name,foot:m.foot.slice(0,120)});
    let low=[],seen=0;await b.page.evaluate(C.COMP);for(let y=0;y<m.sh;y+=Math.round(m.vh*0.8)){await b.page.evaluate(v=>scrollTo(0,v),y);const r=await b.page.evaluate(C.LOW);seen+=r.seen;low.push(...r.low,...r.unsure);}await b.page.evaluate(()=>scrollTo(0,0));
    L.say(seen>=20&&!low.length,'TC-WB2h '+S+' every word stands out from its ground, 4.5 to 1 or better, 3 for large ones ('+seen+' readings'+(low.length?'; low: '+low.slice(0,3).map(x=>'"'+x.t+'" '+x.ratio).join(', '):'')+')',low.slice(0,6));
    const taps=await b.page.evaluate(TAPS);const small=taps.filter(t=>!t.mid||t.w<44||t.h<44);L.say(taps.length>=5&&!small.length,'TC-WB2i '+S+' each of the '+taps.length+' links takes a tap over 44 both ways'+(small.length?'; not: '+small.map(t=>t.txt+' '+t.w+'x'+t.h).join(', '):''),taps);
    const hid=m.store.length===2&&m.store.every(s=>!s.seen&&!s.href);const on=await b.page.evaluate(()=>{const o=[];for(const a of document.querySelectorAll('.store'))a.setAttribute('href','https://store.example.test/');for(const a of document.querySelectorAll('.store')){const r=a.getBoundingClientRect();o.push({h:r.height,l:r.left,r:r.right,txt:a.textContent.trim()});}const sw=document.documentElement.scrollWidth;for(const a of document.querySelectorAll('.store'))a.removeAttribute('href');return {o,sw,vw:innerWidth};});
    L.say(hid&&on.o.every(s=>s.h>=43.5&&s.l>=0&&s.r<=on.vw&&s.txt.length>4)&&on.sw<=on.vw,'TC-WB2j '+S+' the two store buttons are out of sight without an address and whole on the screen with one ('+on.o.map(s=>'"'+s.txt+'" '+Math.round(s.h)).join(', ')+' tall)',{store:m.store,on});
    if(geo==='w375h812'){
      const L1=await b.page.evaluate(async()=>{const o=[];for(const a of document.querySelectorAll('a[href]')){const h=a.getAttribute('href');if(/^(#|mailto:)/.test(h))continue;let s=0;try{s=(await fetch(new URL(h,location.href))).status;}catch(e){s=-1;}o.push({txt:a.textContent.trim(),h,s});}return o;});
      const need=['Privacy','Terms','Support','Delete account'].filter(n=>!L1.some(x=>x.txt===n));L.say(L1.length>=5&&L1.every(x=>x.s===200)&&!need.length,'TC-WB2l every one of its '+L1.length+' links answers'+(L1.some(x=>x.s!==200)?'; not: '+L1.filter(x=>x.s!==200).map(x=>x.txt+' '+x.h+' '+x.s).join(', '):'')+(need.length?'; missing: '+need.join(', '):''),L1);
      const other=asked.filter(u=>!u.startsWith(b.url)&&!/^(data|blob|about):/.test(u));L.say(asked.length>=4&&!other.length,'TC-WB2o the page asked its own address only ('+asked.length+' requests'+(other.length?'; and '+other.slice(0,3).join(', '):'')+')',other);
      const slow=[];for(let k=0;k<3;k++){const p=await b.ctx.newPage();const c=await b.ctx.newCDPSession(p);await c.send('Network.enable');await c.send('Network.setCacheDisabled',{cacheDisabled:true});await c.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});await c.send('Emulation.setCPUThrottlingRate',{rate:4});
        await p.addInitScript(()=>{window.__lcp=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});}catch(e){}});await p.goto(url,{waitUntil:'load'});await p.waitForTimeout(500);
        slow.push(await p.evaluate(()=>({first:Math.round((performance.getEntriesByName('first-contentful-paint')[0]||{startTime:-1}).startTime),lcp:Math.round(window.__lcp),load:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)})));await p.close();}
      const best=Math.min(...slow.map(s=>s.lcp));L.say(best>0&&best<1000,'TC-WB2n on a slow phone line the first screen is drawn in '+best+' ms, under a second (three opens: '+slow.map(s=>s.first+' first, '+s.lcp+' all').join('; ')+')',slow);
      await b.page.evaluate(()=>{const a=[...document.querySelectorAll('a')].find(a=>/^Open the app$/.test(a.textContent.trim()));a.click();});const ok=await b.page.waitForFunction(()=>{const r=document.getElementById('root');return !!(r&&r.children.length&&!document.getElementById('boot'));},null,{timeout:30000}).then(()=>true).catch(()=>false);
      L.say(ok&&(await b.onHome()),'TC-WB2m Open the app opens the app, on Home',{url:b.page.url()});}
    L.say(b.errs.length===0,'TC-WB2k '+S+' zero page errors',b.errs.slice(0,3));await b.close();}
});
