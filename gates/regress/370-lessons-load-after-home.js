'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with ct_safe 51,31, R19) only - the question is WHEN a file loads, which the screen size does not change.
// INPUT SPACE: VISITS a fresh browser with lessons.js answered at once and answered 6 s late (a route on this gate's own context), the Discover
//   screen and its Openings list, a lesson opened from Home's Continue line, the mistakes drill (gate 177's driver, three stored blunders), and
//   Home under a slowed profile (CPU 4x, 1.6 Mbps down, 150 ms round trip, cache off) with his data (gate 147's seeding). NEVER VISITS: his
//   phone's own network, a service worker that already holds the files (a returning visit), a real gzip transfer (the harness server sends the
//   files uncompressed, so the bytes saved here are 3.5x what Pages saves).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number (the drill is only opened and drawn).
// gates/regress/370-lessons-load-after-home.js - THE LESSON LIBRARY LOADS AFTER HOME'S FIRST PAINT, AND NOTHING DRAWS EMPTY WHILE IT LOADS.
// TC-R556la1..la6. Batch 17 SP1 (jobs/speed-check-regressions-2026-11-12, SPD-04's lessons.js half; the orchestrator's 11:22pm entry, 14 Dec 2026).
// WHY: lessons.js (234,858 bytes, 67,487 gzipped) was a blocking script before app.js, so Home waited for it. Measured before the change at
//   kunal761 with his data, CPU 4x and 1.6 Mbps / 150 ms: Home up 12.2, 12.1 and 12.9 s after navigation, lessons.js done ~1.7 s in.
//  TC-R556la1 Home's first paint (first-contentful-paint) and Home's own tiles come BEFORE lessons.js is requested (its resource timing).
//  TC-R556la2 before it arrives, Discover shows 'Loading the lessons…' - not an empty list - and, once it arrives, the Openings list has its rows.
//  TC-R556la3 before it arrives, Home's Continue line already names the last lesson, and a tap on it waits ('Loading the lessons…') and then
//             opens that lesson.
//  TC-R556la4 the mistakes drill opens and draws its board before the library arrives, and again after.
//  TC-R556la5 zero app errors in every launch.
//  TC-R556la6 (the time) with his data on the slowed profile, Home is up sooner than with the lesson library in front of the app again (the same
//             bundle, timed in the same process, alternating), by at least 600 ms on the medians - the bytes it no longer waits for (the bundle against itself read 371 ms apart, so 300 was within noise).
//             RE-KEYED batch 18 (25 Dec 2026): it was timed against 06ddd998's app.js, #556's. The app itself has grown since (1.57 to 2.58 MB, 469 to 854 KB zipped), and on this line that weighs more than the
//             library does (16.0 s against 12.8), so the comparison said how large the app is and no longer when the library comes. What the app weighs is a question of its own, named to the lead.
// CT_G370_ONLY=A,B,C,D runs some blocks and CT_G370_N the timed pairs (3); CT_G370_DBG prints the requests and CT_G370_NOTHROTTLE drops the slowing
// (probes only; never the graded run). The bundle before is served with the lessons.js tag put back (gates/lib.js siteDir), as it shipped.
// CONTROL-RECORD: a0f0fb99 2026-12-15 total=15 red=6 scope=trial:292011995a53 how=batch 17 SP1, THE SUBJECT REMOVED: 06ddd998's app.js (the #556 bundle, lessons.js a blocking script, served with its tag put back) - TC-R556la1 red (lessons.js requested at 34 ms, Home's tiles at 12199 ms behind the 12 s-late file), la2 twice (no wait shown, the library never reported loaded), la3 (no wait), la4 after (never reported loaded), la6 (against itself: 12355 against 11354 ms). Trial f5d41639dcab: 15/0 on fbb474ab's text, and its D block 4/0 on this text (10294 against 11572 ms)
const L=require('../lib');const LY=require('../drive/layout');const LS=require('../drive/lesson');
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const TIMER=()=>{window.__homeAt=null;const chk=()=>{if(window.__homeAt!=null)return;const ok=[...document.querySelectorAll('div')].some(d=>d.children.length===0&&d.textContent.trim()==='Review'&&d.getBoundingClientRect().width>0);if(ok)window.__homeAt=performance.now();};
  new MutationObserver(chk).observe(document,{subtree:true,childList:true});};
const when=(b)=>b.page.evaluate((rq)=>{const fcp=performance.getEntriesByType('paint').find(e=>e.name==='first-contentful-paint');const r=performance.getEntriesByType('resource').filter(e=>/\/lessons\.js(\?|$)/.test(e.name));
  return {fcp:fcp?Math.round(fcp.startTime):null,home:window.__homeAt!=null?Math.round(window.__homeAt):null,req:rq!=null?Math.round(rq-performance.timeOrigin):(r.length?Math.round(Math.min(...r.map(e=>e.startTime))):null),n:r.length,loaded:!!window.__ctLessonsLoaded};},b.__lreq==null?null:b.__lreq);
const delayLessons=async(b,ms)=>{await b.ctx.route(/\/lessons\.js(\?.*)?$/,async(route)=>{if(b.__lreq==null)b.__lreq=Date.now();await new Promise(r=>setTimeout(r,ms));await route.continue().catch(()=>{});});};
const txt=(b)=>b.page.evaluate(()=>document.body.innerText||'');
const waitLoaded=async(b,ms)=>{for(let i=0;i<ms/250;i++){if(await b.page.evaluate(()=>!!window.__ctLessonsLoaded&&!document.querySelector('[data-ct="lessons-wait"]')))return true;await b.settle(250);}return false;};
L.run(async()=>{const ONLY=process.env.CT_G370_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G370_ONLY=A,B,C,D runs some blocks (controls; never the graded run)
  // ── A: when it loads; Discover before and after ──
  if(on('A')){const T='kunal761 A: ';const b=await L.launch({geo:'kunal761',name:'g370a',store:{ct_pool:'3'}});await b.ctx.addInitScript(TIMER);await delayLessons(b,12000);await b.open();
   let w=null;for(let i=0;i<40;i++){w=await when(b);if(w.home!=null&&w.req!=null)break;await b.settle(100);}
   L.say(!!w&&w.home!=null&&w.req!=null&&w.fcp!=null,T+'TC-R556la1 PRECONDITION Home drew its tiles and lessons.js was requested (home '+(w&&w.home)+' ms, request '+(w&&w.req)+' ms, first paint '+(w&&w.fcp)+' ms)',w);
   L.say(!!w&&w.home!=null&&w.req!=null&&w.fcp!=null&&w.fcp<w.req&&w.home<w.req,T+'TC-R556la1 Home paints before lessons.js is asked for (first paint '+(w&&w.fcp)+' ms and the tiles at '+(w&&w.home)+' ms, the request at '+(w&&w.req)+' ms)',w);
   let ok=true;try{await b.tile('Discover');await b.settle(500);}catch(e){ok=false;}
   const pre=await b.page.evaluate(()=>{const wt=document.querySelector('[data-ct="lessons-wait"]');const q=wt&&wt.getBoundingClientRect();return {loaded:!!window.__ctLessonsLoaded,wait:!!q&&q.width>0&&/Loading the lessons/.test(wt.innerText),zero:/\b0 lessons\b/.test(document.body.innerText)};});
   L.say(ok&&!pre.loaded&&pre.wait&&!pre.zero,T+'TC-R556la2 before the library arrives Discover says "Loading the lessons…" and no count of 0 lessons (loaded '+pre.loaded+', the wait shown '+pre.wait+', "0 lessons" '+pre.zero+')',pre);
   const lo=await waitLoaded(b,15000);let rows=[];try{await LS.states['openings-list'](b);rows=await b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&x.getBoundingClientRect().width>200).length);}catch(e){L.note(T+'openings: '+String(e).slice(0,120));}
   L.say(lo&&rows>=10,T+'TC-R556la2 once it arrives the wait goes and the Openings list has its lessons ('+rows+' rows)',{lo,rows});
   L.say(b.errs.length===0,T+'TC-R556la5 zero app errors',b.errs.slice(0,3));await b.close();}
  // ── B: a lesson from Home's Continue line before it arrives ──
  if(on('B')){const T='kunal761 B: ';const b=await L.launch({geo:'kunal761',name:'g370b',store:{ct_pool:'3',ct_lastlesson:'0',ct_lastlessonname:'Italian Game',ct_libmig549:'1',ct_libmig550:'1',ct_welcome:'1'}});await delayLessons(b,6000);await b.open();await b.settle(300);
   const h=await b.page.evaluate(()=>({loaded:!!window.__ctLessonsLoaded,cont:/Italian Game/.test(document.body.innerText)}));
   L.say(!h.loaded&&h.cont,T+'TC-R556la3 before the library arrives Home already names the lesson to continue (Italian Game shown '+h.cont+', loaded '+h.loaded+')',h);
   let tapped=false;try{const el=b.page.locator('button',{hasText:/Italian Game/}).first();await el.click({timeout:4000});tapped=true;}catch(e){L.note(T+'continue tap: '+String(e).slice(0,120));}
   await b.settle(300);const mid=await b.page.evaluate(()=>{const wt=document.querySelector('[data-ct="lessons-wait"]');return {loaded:!!window.__ctLessonsLoaded,wait:!!wt&&wt.getBoundingClientRect().width>0};});
   const lo=await waitLoaded(b,15000);await b.settle(800);
   const after=await b.page.evaluate(()=>{const n=document.querySelector('[data-ct="lesson-name"]');return {name:n?(n.getAttribute('title')||n.innerText||'').trim():null};});
   L.say(tapped&&!mid.loaded&&mid.wait&&lo&&after.name==='Italian Game',T+'TC-R556la3 a tap on it waits ("Loading the lessons…" '+mid.wait+') and then opens the lesson ('+after.name+')',{mid,after});
   L.say(b.errs.length===0,T+'TC-R556la5 zero app errors',b.errs.slice(0,3));await b.close();}
  // ── C: the drill before and after ──
  if(on('C')){const T='kunal761 C: ';const b=await L.launch({geo:'kunal761',name:'g370c',store:{ct_pool:'3'}});await delayLessons(b,9000);
   let ok=true;try{await b.open();await LY.drivers.own.states['drill'](b);}catch(e){ok=false;L.note(T+'drill: '+String(e).slice(0,160));}
   const d1=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-top"]');const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect().width).sort((a,c)=>c-a)[0]||0;return {loaded:!!window.__ctLessonsLoaded,top:!!t&&t.getBoundingClientRect().height>0,board:Math.round(bd)};});
   L.say(ok&&!d1.loaded&&d1.top&&d1.board>=300,T+'TC-R556la4 before the library arrives the drill opens with its card and board (board '+d1.board+', loaded '+d1.loaded+')',d1);
   const lo=await waitLoaded(b,20000);await b.settle(500);
   const d2=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-top"]');const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect().width).sort((a,c)=>c-a)[0]||0;return {top:!!t&&t.getBoundingClientRect().height>0,board:Math.round(bd)};});
   L.say(lo&&d2.top&&d2.board>=300,T+'TC-R556la4 and after it arrives the drill is still drawn (board '+d2.board+')',d2);
   L.say(b.errs.length===0,T+'TC-R556la5 zero app errors',b.errs.slice(0,3));await b.close();}
  // ── D: the time, his data, slowed, against the bundle before ──
  if(on('D')){const T='kunal761 D: ';let ref=null;try{/* this very bundle, its own name for the waiting library changed throughout: gates/lib.js siteDir takes it for one that cannot load the library and puts lessons.js back in front of it, as the page was before the change */const own=fs.readFileSync(path.resolve(process.env.CT_APP||path.join(L.ROOT,'app.js')),'utf8');if(own.split('__ctLibP').length>1){ref=path.join(os.tmpdir(),'ct370-ref-'+process.pid+'.js');fs.writeFileSync(ref,own.split('__ctLibP').join('__ctLibQ'));}}catch(e){}
   const src=fs.readFileSync(path.join(L.ROOT,'chess.jsx'),'utf8');const _i=src.indexOf('const PZGEN_RAW=');const RAW=JSON.parse(src.slice(_i+16,src.indexOf('\n',_i)).replace(/;\s*$/,''));const E=require('../engine-extract');
   const PGN='[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2025.10.01"]\n[White "Kunal2023"]\n[Black "Opp"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0';
   const seed=()=>{const games=[],stats={};const t0=1760000000000;for(let i=0;i<465;i++){const date=t0+i*3600000;games.push({src:'cc',acct:'kunal2023',pgn:PGN,white:'Kunal2023',black:'Opp',wr:'win',tc:'blitz',date});stats['cc:'+date+':Kunal2023:Opp']={src:'review',bril:0,great:1,inacc:2,mist:1,blun:0,acc:80};}
     const cards=[];for(const r of RAW){if(cards.length>=60)break;try{const g=E.fromFEN(r.f);const m=E.findMoveBySAN(g,r.s[0]);if(!m)continue;cards.push({fen:r.f,uci:'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr),label:'Blunder',played:'??',ts:1791000000000+cards.length,last:null,wc:{g:'Blunder',drop:30}});}catch(e){}}
     return {ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':games},ct_gamestats:stats,ct_evalcache:{'h-unrelated':{a:[]}},ct_mymistakes:cards,ct_mybrilliancies:cards.slice(0,12).map((c,i)=>({...c,label:'Brilliant',ts:1792000000000+i})),ct_bril_reset_v1:'1',ct_pool:'3'};};
   const homeTime=async(app,nm)=>{const b=await L.launch({geo:'kunal761',name:nm,store:seed(),app});if(process.env.CT_G370_DBG)b.page.on('request',r=>{if(/lessons|app\.js/.test(r.url()))console.log('REQ',r.resourceType(),r.url().split('/').pop(),Date.now());});try{const c=await b.page.context().newCDPSession(b.page);if(!process.env.CT_G370_NOTHROTTLE){await c.send('Emulation.setCPUThrottlingRate',{rate:4});}await c.send('Network.enable');
       if(!process.env.CT_G370_NOTHROTTLE)await c.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});await c.send('Network.setCacheDisabled',{cacheDisabled:true});
       const t0=Date.now();await b.open();let h=0;for(let k=0;k<600;k++){const ok=await b.page.evaluate(()=>[...document.querySelectorAll('div')].some(d=>d.children.length===0&&d.textContent.trim()==='Review'&&d.getBoundingClientRect().width>0));if(ok){h=Date.now()-t0;break;}await b.page.waitForTimeout(50);}
       const e=b.errs.length;return {h,e};}finally{await b.close();}};
   const me=path.resolve(process.env.CT_APP||path.join(L.ROOT,'app.js'));const N=+(process.env.CT_G370_N||3);const nw=[],od=[];let errs=0;
   if(ref)for(let i=0;i<N;i++){const order=i%2?[[ref,od],[me,nw]]:[[me,nw],[ref,od]];for(const [a,arr] of order){const r=await homeTime(a,'g370d');arr.push(r.h);if(a===me)errs+=r.e;}L.note(T+'block '+(i+1)+': new '+nw[nw.length-1]+' ms, before '+od[od.length-1]+' ms');}
   const med=(a)=>{const x=a.slice().sort((p,q)=>p-q);return x.length?x[x.length>>1]:0;};
   L.say(!!ref&&nw.length===N&&od.length===N&&nw.every(x=>x>0)&&od.every(x=>x>0),T+'TC-R556la6 PRECONDITION Home was timed '+N+' times on each bundle (the other: the same one with lessons.js in front of it) - new '+nw.join('/')+' ms, before '+od.join('/')+' ms',{nw,od});
   L.say(!!ref&&med(nw)>0&&med(od)>0&&med(nw)<=med(od)-600,T+'TC-R556la6 with his data on the slowed profile Home is up sooner: median '+med(nw)+' ms against '+med(od)+' ms with the library in front of it',{nw,od});
   L.say(errs===0,T+'TC-R556la5 zero app errors in the timed launches',{errs});
   if(ref)try{fs.unlinkSync(ref);}catch(e){}}
},'370-lessons-load-after-home');
