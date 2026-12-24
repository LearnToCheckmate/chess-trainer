'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for every way back; 320x568 (Classic and Medieval), a laptop 1280x800 and his
//   phone sideways 812x375 for the words and the buttons. Nothing here depends on another size: the layer is fixed and holds a title, a line and buttons.
// INPUT SPACE: VISITS lessons.js failing at once, answered, and held without an answer (a route on this gate's own contexts); Discover opened,
//   left and opened again; a lesson tapped from Home's Continue line; the mistakes drill while the lessons are down; the phone offline and back
//   (Playwright's own switch, so the page's real online and offline events). NEVER VISITS: the app's service worker (this browser is given
//   none, so every request counted is the app's own; gate 161 covers the worker), Safari, a lesson file that loads but is empty.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number (the drill is only opened and drawn).
// gates/regress/434-lessons-ask-again.js - WHEN THE LESSONS DO NOT LOAD THE APP SAYS SO, AND IT ASKS AGAIN. TC-SP4B-1..11.
// #557 SP4 part B (jobs/spd-04-code-split-the-app-bundle-2026-12-15; claude/agents/SP4-split-design-557.md section 8.1).
// WHY: libLoad (batch 17 SP1) stopped for the whole session after four tries in nine seconds, and "Loading the lessons…" then covered Discover
//   until the app was closed. Measured on #557's tree before the change: the wait still up 22 s after the tap, six seconds after the network was
//   back, and after leaving Discover and coming again, with no further request.
//  TC-SP4B-1 with lessons.js failing Discover first says "Loading the lessons…", and once the four tries are spent it says that the lessons did
//            not load, why, and offers Try again - and no longer says Loading. Four requests, as before.
//  TC-SP4B-2 the title, the line and the buttons are whole on the screen: nothing cut, nothing outside it, nothing under the tab bar, each button
//            at least 44 tall and the thing under the finger at its middle (every size and skin above).
//  TC-SP4B-3 the tab bar has not moved (loading, not loaded, and once the lessons are there), nor the drill's board, which no notice covers.
//  TC-SP4B-4 a tap on Try again asks at once, says Loading again, and the lessons come.
//  TC-SP4B-5 the lessons failed while he was elsewhere: opening Discover asks again, with no tap, and the lessons come.
//  TC-SP4B-6 offline the line says so and the lessons come by themselves when the phone is back online, with no tap.
//  TC-SP4B-7 the network comes back with no online event while Discover is open: the lessons still come by themselves, inside 20 s.
//  TC-SP4B-8 one request at a time: while one is out, opening Discover twice more and an online event ask for nothing.
//  TC-SP4B-9 a request with no answer for 20 s no longer says Loading: it says the lessons did not load and offers Try again, still one request;
//            and the answer, when it comes after all, is taken.
//  TC-SP4B-10 a lesson tapped on Home (Continue) that cannot open has a way out: Not now goes back to Home, and the tab bar goes elsewhere; when
//            the lessons come later, that lesson does not open by itself.
//  TC-SP4B-11 zero app errors in every launch.
// CT_G434_ONLY=<letters> runs some blocks (probes and pairs only; never the graded run).
// CONTROL-RECORD: c3d44714 2026-12-24 total=55 red=4 scope=trial:0f722299cf2d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/spd-04-code-split-the-app-bundle-2026-12-15--lessons-ask-again.json, break once-down-it-stays-down: the defect itself: after the four tries nothing is ever asked again in the session, not by a tap, a new visit to Discover, the phone back online or the screen left open - red: TC-SP4B-4, TC-SP4B-7, TC-SP4B-6, TC-SP4B-10; the real code (bundle bad019db37b9) 55 of 55 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=55 red=33 scope=trial:29899f77d269 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/spd-04-code-split-the-app-bundle-2026-12-15--lessons-ask-again.json, break the-words-stay-on-loading: the screen never hears that the tries are spent, so 'Loading the lessons…' stays with no way out - red: TC-SP4B-1, TC-SP4B-2, TC-SP4B-4, TC-SP4B-7, TC-SP4B-9, TC-SP4B-10, TC-SP4B-6; the real code (bundle bad019db37b9) 55 of 55 in the same run
const L=require('../lib');const LY=require('../drive/layout');
const ONLY=process.env.CT_G434_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);
// lessons.js under this gate's hand: net.mode 'fail' (refused), 'ok' (served), 'hold' (no answer until release()); net.n counts the app's own requests
const wire=async(b)=>{const net={mode:'fail',n:0,held:[],release(){const h=net.held.splice(0);net.mode='ok';h.forEach(f=>f());}};
  await b.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;}catch(e){}});   // no worker: its install asks for lessons.js too, and every request counted here must be the app's own
  await b.ctx.route(/\/lessons\.js(\?.*)?$/,async(r)=>{net.n++;if(net.mode==='hold')await new Promise(ok=>net.held.push(ok));if(net.mode==='fail')await r.abort('failed').catch(()=>{});else await r.continue().catch(()=>{});});
  // THE APP'S OWN ASKS, COUNTED IN THE PAGE [batch 18, QA49, B17]: every lessons.js script the page is given, whether or not a request leaves for it. net.n counts what reaches
  // the line, and a browser answers two scripts of one address with ONE request while the first is still out - so net.n stays 1 when the app asks beside a running request.
  await b.ctx.addInitScript(()=>{window.__g434asks=0;try{new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n&&n.nodeType===1&&n.tagName==='SCRIPT'&&/(^|\/)lessons\.js(\?|$)/.test(n.getAttribute('src')||''))window.__g434asks++;}).observe(document,{childList:true,subtree:true});}catch(e){window.__g434asks=-1;}});
  return net;};
const asks=(b)=>b.page.evaluate(()=>window.__g434asks);
const start=async(geo,name,opt,net0)=>{const b=await L.launch(Object.assign({geo,name:'g434'+name,store:Object.assign({ct_pool:'3'},(opt&&opt.store)||{})},opt&&opt.pro?{pro:true}:{}));const net=await wire(b);net.mode=net0||'fail';await b.open();return {b,net};};
// what the layer says and where its parts are; lessons: Discover's own tiles that need the library
const read=(b)=>b.page.evaluate(()=>{const R=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};const w=document.querySelector('[data-ct="lessons-wait"]');const bar=[...document.querySelectorAll('[data-ct="tabbar"]')].find(e=>e.getBoundingClientRect().width>0);
  const part=(ct)=>{const e=w&&w.querySelector('[data-ct="'+ct+'"]');if(!e)return null;const rg=document.createRange();rg.selectNodeContents(e);const q=rg.getBoundingClientRect();const x=e.getBoundingClientRect();const at=document.elementFromPoint(x.left+x.width/2,x.top+x.height/2);
    return Object.assign(R(e),{ink:{l:q.left,t:q.top,r:q.right,b:q.bottom},text:(e.innerText||'').trim(),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,top:!!at&&(at===e||e.contains(at))});};
  return {up:!!w&&w.getBoundingClientRect().width>0,state:w?w.getAttribute('data-state'):null,text:w?(w.innerText||'').replace(/\s+/g,' ').trim():'',title:part('lessons-down'),why:part('lessons-down-why'),retry:part('lessons-retry'),not:part('lessons-not-now'),
    bar:R(bar),side:!!bar&&bar.getAttribute('data-side')==='1',loaded:!!window.__ctLessonsLoaded,tiles:[...document.querySelectorAll('[data-ct="discover-tiles"] button')].filter(x=>x.getBoundingClientRect().width>0).length,vw:innerWidth,vh:innerHeight,home:!!document.querySelector('[data-ct="home-scroller"]')};});
const until=async(b,ms,ok)=>{const t0=Date.now();let r=await read(b);while(!ok(r)&&Date.now()-t0<ms){await b.settle(150);r=await read(b);}return Object.assign(r,{after:Date.now()-t0});};
const down=(r)=>r.up&&!!r.retry&&!/Loading/.test(r.text),here=(r)=>r.loaded&&!r.up&&r.tiles===7;   // seven since LS45 (batch 18, B25) put Great games in the row of Read chess notation; six since LS31 (batch 18, B9) put First steps beside Read chess notation; five since HM10 gave chess notation its own tile
const same=(a,c)=>!!a&&!!c&&Math.abs(a.t-c.t)<0.6&&Math.abs(a.l-c.l)<0.6&&Math.abs(a.w-c.w)<0.6&&Math.abs(a.h-c.h)<0.6;
const errsOk=(b,T)=>L.say(b.errs.length===0,T+'TC-SP4B-11 zero app errors',b.errs.slice(0,3));
// the words and the buttons, whole and reachable
const whole=(T,r)=>{const parts=[r.title,r.why,r.retry].concat(r.not?[r.not]:[]).filter(Boolean);
  L.say(parts.length>=3,T+'TC-SP4B-2 PRECONDITION the title, the line and Try again are drawn ('+parts.length+' parts)',{text:r.text});
  const lim=(r.bar&&!r.side)?r.bar.t:r.vh;const bad=parts.filter(p=>p.cut||!p.top||p.l<-0.5||p.r>r.vw+0.5||p.ink.l<-0.5||p.ink.r>r.vw+0.5||p.t<-0.5||p.b>lim+0.5||p.ink.t<p.t-1||p.ink.b>p.b+1||(r.bar&&r.side&&p.r>r.bar.l+0.5&&p.l<r.bar.r));
  L.say(parts.length>=3&&bad.length===0,T+'TC-SP4B-2 every word and button is whole on the screen and clear of the tab bar ('+parts.map(p=>'"'+p.text+'" '+Math.round(p.l)+'..'+Math.round(p.r)+' x '+Math.round(p.t)+'..'+Math.round(p.b)).join(', ')+', limit '+Math.round(lim)+')',bad);
  const bt=[r.retry,r.not].filter(Boolean);L.say(bt.length>0&&bt.every(p=>p.h>=44&&p.w>=44),T+'TC-SP4B-2 each button is at least 44 tall ('+bt.map(p=>p.text+' '+Math.round(p.w)+'x'+Math.round(p.h)).join(', ')+')',bt.map(p=>[p.w,p.h]));};
const blocks={
  // ── A: the four tries, the words, Try again ──
  A:async()=>{const T='kunal761 A: ';const {b,net}=await start('kunal761','a');
    await b.tile('Discover');await b.settle(200);const r0=await read(b);
    L.say(r0.up&&r0.text==='Loading the lessons…'&&!r0.loaded,T+'TC-SP4B-1 first Discover says "Loading the lessons…" ('+r0.text+')',{text:r0.text});
    const r1=await until(b,20000,down);const n4=net.n;await b.shot('434-lessons-did-not-load-kunal761').catch(()=>{});
    L.say(down(r1)&&/did not load/.test(r1.text)&&!!r1.why&&r1.why.text.length>0&&!!r1.retry&&r1.retry.text==='Try again',T+'TC-SP4B-1 once the tries are spent it says they did not load and offers Try again ('+r1.after+' ms after: "'+r1.text+'")',{text:r1.text});
    L.say(n4===4,T+'TC-SP4B-1 it asked four times, as before ('+n4+')',{n:n4});
    whole(T,r1);
    L.say(!r1.not,T+'TC-SP4B-2 no Not now where no lesson was tapped (the tab bar is the way out)',{not:!!r1.not});
    net.mode='ok';const t0=Date.now();await b.tapCt('lessons-retry',0).catch(e=>L.note(T+'Try again: '+String(e).slice(0,120)));const ask=net.n-n4;const r2=await until(b,8000,here);
    L.say(ask===1&&here(r2),T+'TC-SP4B-4 a tap on Try again asks once at once and the lessons come ('+ask+' request, '+r2.tiles+' tiles '+(Date.now()-t0)+' ms after the tap)',{ask,tiles:r2.tiles,up:r2.up});
    L.say(!!r0.bar&&same(r0.bar,r1.bar)&&same(r0.bar,r2.bar),T+'TC-SP4B-3 the tab bar has not moved (loading, not loaded, loaded)',{loading:r0.bar,down:r1.bar,loaded:r2.bar});
    errsOk(b,T);await b.close();},
  // ── B: they failed while he was in the drill; its board has not moved and nothing covers it; Discover asks again ──
  B:async()=>{const T='kunal761 B: ';const {b,net}=await start('kunal761','b');let ok=true;const n0=net.n;try{await LY.drivers.own.states['drill'](b);}catch(e){ok=false;L.note(T+'drill: '+String(e).slice(0,160));}
    const b1=await b.board();let k=0;while(net.n-n0<4&&k++<120)await b.settle(150);await b.settle(700);const b2=await b.board();const r=await read(b);const hit=b2?await b.page.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return !!e&&!e.closest('[data-ct="lessons-wait"]');},[b2.x+b2.w/2,b2.y+b2.h/2]):false;
    L.say(ok&&!!b1&&!!b2&&net.n-n0>=4,T+'TC-SP4B-3 PRECONDITION the drill is open with its board and the four tries are spent ('+(net.n-n0)+' requests since)',{b1,b2});
    L.say(ok&&!!b1&&!!b2&&Math.abs(b1.x-b2.x)<0.6&&Math.abs(b1.y-b2.y)<0.6&&Math.abs(b1.w-b2.w)<0.6&&!r.up&&hit,T+"TC-SP4B-3 the drill's board has not moved and no notice covers it (board "+(b2?Math.round(b2.w)+' at '+Math.round(b2.y):'-')+', notice '+r.up+')',{b1,b2,up:r.up});
    net.mode='ok';const n=net.n;await b.home();await b.tile('Discover').catch(e=>L.note(T+'discover: '+String(e).slice(0,120)));const r2=await until(b,8000,here);
    L.say(!r.loaded&&net.n-n>=1&&here(r2),T+'TC-SP4B-5 opening Discover asks again without a tap and the lessons come ('+(net.n-n)+' request, '+r2.tiles+' tiles)',{asked:net.n-n,tiles:r2.tiles,up:r2.up});
    errsOk(b,T);await b.close();},
  // ── C: offline, then back online ──
  C:async()=>{const T='kunal761 C: ';const {b,net}=await start('kunal761','c');await b.tile('Discover');await b.settle(200);await b.ctx.setOffline(true);const r1=await until(b,20000,down);
    L.say(down(r1)&&!!r1.why&&/offline/i.test(r1.why.text),T+'TC-SP4B-6 offline the line says so ("'+(r1.why&&r1.why.text)+'")',{text:r1.text});whole(T,r1);
    net.mode='ok';const n=net.n;await b.settle(400);const quiet=net.n-n;await b.ctx.setOffline(false);const r2=await until(b,6000,here);
    L.say(quiet===0&&here(r2),T+'TC-SP4B-6 back online the lessons come by themselves ('+r2.after+' ms after, '+(net.n-n)+' request)',{after:r2.after,asked:net.n-n,up:r2.up});errsOk(b,T);await b.close();},
  // ── D: the network is back and nothing says so: the open screen asks by itself ──
  D:async()=>{const T='kunal761 D: ';const {b,net}=await start('kunal761','d');await b.tile('Discover');const r1=await until(b,20000,down);net.mode='ok';const n=net.n;const r2=await until(b,20000,here);
    L.say(down(r1)&&here(r2)&&net.n-n>=1,T+'TC-SP4B-7 with Discover left open the lessons come by themselves ('+r2.after+' ms after the network was back, '+(net.n-n)+' request)',{after:r2.after,asked:net.n-n,up:r2.up});errsOk(b,T);await b.close();},
  // ── E: one request at a time; no answer for 20 s ──
  E:async()=>{const T='kunal761 E: ';const {b,net}=await start('kunal761','e',null,'hold');let k0=0;while((await asks(b))<1&&k0++<20)await b.settle(150);await b.settle(300);const a0=await asks(b),n0=net.n;   /* the app's first ask, after Home's first paint: it is the one that stays out. The script is in the page a moment before its request is on the line, so both counts are read 300 ms on */
    await b.tile('Discover');await b.settle(300);const r0=await read(b);
    for(let i=0;i<2;i++){await b.home();await b.tile('Discover');await b.settle(400);}await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));await b.settle(600);const n1=net.n;const a1=await asks(b);
    L.say(r0.up&&!r0.loaded&&n1===1,T+'TC-SP4B-8 while a request is out nothing else is asked for (Discover opened three times and an online event: '+n1+' request)',{n:n1,up:r0.up});
    // batch 18, QA49 [B17; jobs/the-full-test-can-end-green-on-this-batch-2026-12-23]: THE LINE ABOVE CANNOT SEE THE APP ASK TWICE. With the guard of one request at a time taken
    // out (gates/pairs/breaks/434-asks-beside-a-running-request.diff) it read "1 request" all the same: the proof run on c3d44714 was BLIND, 55 of 55, bundle 2552301a885d,
    // because the browser gives a second script of the same address the first one's request. What the app did is read in the page: the scripts it added.
    L.say(a0===1&&n0===1,T+'TC-SP4B-8 PRECONDITION before Discover is opened the app has asked once, and the page and the line both saw it ('+a0+' lessons.js script added, '+n0+' request out)',{a0,n0});
    L.say(a1===1,T+'TC-SP4B-8 and the app itself asked for nothing more: no further lessons.js script was added while the first was out ('+a1+' added in all, after Discover opened three times and an online event)',{a0,a1,n1});
    const r1=await until(b,26000,down);L.say(down(r1)&&net.n===1,T+'TC-SP4B-9 with no answer it stops saying Loading and offers Try again ("'+r1.text+'", still '+net.n+' request)',{text:r1.text,n:net.n});
    net.release();const r2=await until(b,6000,here);L.say(here(r2)&&net.n===1,T+'TC-SP4B-9 the answer that comes after all is taken ('+r2.tiles+' tiles, '+net.n+' request)',{tiles:r2.tiles,up:r2.up,n:net.n});errsOk(b,T);await b.close();},
  // ── F: a lesson tapped on Home ──
  F:async()=>{const T='kunal761 F: ';const {b,net}=await start('kunal761','f',{store:{ct_lastlesson:'0',ct_lastlessonname:'Italian Game',ct_libmig549:'1',ct_libmig550:'1'}});
    const cont=async()=>{await b.page.locator('button',{hasText:/Italian Game/}).first().click({timeout:4000});};let ok=true;try{await cont();}catch(e){ok=false;L.note(T+'continue: '+String(e).slice(0,120));}
    const r1=await until(b,20000,down);L.say(ok&&down(r1)&&!!r1.not&&r1.not.text==='Not now',T+'TC-SP4B-10 a tapped lesson that cannot open offers Try again and Not now ("'+r1.text+'")',{text:r1.text});whole(T,r1);await b.shot('434-tapped-lesson-kunal761').catch(()=>{});
    await b.tapCt('lessons-not-now',500).catch(e=>L.note(T+'Not now: '+String(e).slice(0,120)));const r2=await read(b);L.say(!!r1.not&&!r2.up&&r2.home,T+'TC-SP4B-10 Not now goes back to Home (notice '+r2.up+', Home '+r2.home+')',{up:r2.up,home:r2.home});
    try{await cont();}catch(e){}await b.settle(400);const r3=await read(b);await b.tab('Puzzles').catch(e=>L.note(T+'tab: '+String(e).slice(0,120)));await b.settle(400);const r4=await read(b);
    L.say(r3.up&&!r4.up,T+'TC-SP4B-10 the tab bar goes elsewhere too (the notice was up '+r3.up+', on Puzzles '+r4.up+')',{before:r3.up,after:r4.up});
    net.mode='ok';await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));const r5=await until(b,9000,r=>r.loaded);await b.settle(900);const les=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-name"]');return !!e&&e.getBoundingClientRect().width>0;});
    L.say(r5.loaded&&!les,T+'TC-SP4B-10 when the lessons come later, the lesson he left does not open by itself (loaded '+r5.loaded+', a lesson open '+les+')',{loaded:r5.loaded,les});errsOk(b,T);await b.close();}};
const look=async(geo,name,opt)=>{const T=name+' G: ';const {b}=await start(geo,'g'+name,Object.assign({store:Object.assign({ct_lastlesson:'0',ct_lastlessonname:'Italian Game',ct_libmig549:'1',ct_libmig550:'1'},(opt&&opt.store)||{})},opt&&opt.pro?{pro:true}:{}));
  // the fullest form: a tapped lesson, so both buttons are drawn
  try{await b.page.locator('button',{hasText:/Italian Game/}).first().click({timeout:4000});}catch(e){L.note(T+'continue: '+String(e).slice(0,120));}const r=await until(b,20000,down);
  L.say(down(r)&&!!r.not,T+'TC-SP4B-1 it says the lessons did not load, with Try again and Not now ("'+r.text+'")',{text:r.text});whole(T,r);await b.shot('434-lessons-did-not-load-'+name).catch(()=>{});errsOk(b,T);await b.close();};
L.run(async()=>{
  // the blocks mostly wait (a round of tries is nine seconds), so they run side by side, three at a time
  const jobs=[];for(const k of ['E','D','A','B','C','F'])if(on(k))jobs.push(blocks[k]);
  if(on('G')){jobs.push(()=>look('se','320x568'));jobs.push(()=>look('w1280h800','laptop'));jobs.push(()=>look('w812h375','sideways'));jobs.push(()=>look('se','320x568-medieval',{pro:true,store:{ct_skin:'2'}}));}
  let i=0;const lane=async()=>{while(i<jobs.length){const j=jobs[i++];try{await j();}catch(e){L.say(false,'a block threw: '+String(e&&e.stack||e).slice(0,300));}}};
  await Promise.all([lane(),lane(),lane()]);
},'434-lessons-ask-again');
