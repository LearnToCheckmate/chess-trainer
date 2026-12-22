'use strict';
// INPUT SPACE: VISITS the Review list at kunal761 (375x761, insets 51/31), PLAYER view, his data's size (465 stored games under one account,
//   gate 147's and gate 192's shape), scrolled deep (past the first 40 rows), then the Puzzles tab, then the Review tab again with the page's CPU
//   throttled 4x through CDP for the two tab taps (leaving and coming back), then five more leave-and-return pairs at 1x, each traced through CDP. NEVER VISITS: the other tabs as the one left to but Puzzles (Discover takes the same path: the
//   tab bar's setMode; Play opens its New game sheet over the tab bar, so it is left by Home, not a tab), a sideways phone, a review opened and closed (gate 192 TC-R317's ground), the Home screen (it lies over the tab screens,
//   so the list was never unmounted under it), a real phone's timing.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/367-review-list-kept-across-tabs.js (placeholder number; the lead numbers it) - THE REVIEW GAMES LIST STAYS MOUNTED ACROSS A TAB
// SWITCH, SO COMING BACK IS AT ONCE AND KEEPS ITS PLACE. TC-R555kl1..kl7.
// WHY [#555 B2, jobs/speed-check-regressions-2026-11-12 SPD-06's second half: "the 200-row games list renders the first 30-50 rows and extends
// on scroll or Show more, AND STAYS MOUNTED ACROSS A TAB SWITCH"; #553 B3 built the first half (GLIST_FIRST) and noted the second as not built].
// Before it, leaving Review for another tab unmounted the list; coming back mounted it again in two steps (40 rows, then the page a tick
// later), and #553 B1's place-keeping put #root back before paint - onto a page only 40 rows tall, so a place past those rows was clamped.
//  TC-R555kl1 DENOMINATOR the list is up with 200 rows of 465, #root scrolled past the first 40 rows, and the Puzzles tab reached.
//  TC-R555kl2 on Puzzles no game row is painted (the hidden list takes no space and no tap) and the Puzzles screen's own words are on screen.
//  TC-R555kl3 the list is KEPT: on Puzzles its 200 rows are still in the document (hidden, not unmounted).
//  TC-R555kl4 back on Review the list is where it was left: #root within 2px of its place in the first frame that paints games, and after.
//  TC-R555kl5 coming back, the first frame that paints games already has all 200 rows at the list's place (in the 4x-CPU return and in each of
//             five traced returns at 1x), and the tap to that frame costs at most BACK_CPU (110) ms of the page's main-thread CPU, median of the five.
//             #555 measured the 4x WALL CLOCK of that frame: the kept list 127-136 ms (3 runs, bundle 957c83e83eb6), the tree before 81-153 ms for its
//             first frame - 40 rows, at the clamped 5058 - and all 200 at 368-452 ms. The kept list's catch-up render after that frame shows as one gap
//             of about 120 ms between frames (the tree before: three of 130-164 ms while it mounted).
//  TC-R555kl6 the list still works when it comes back: the count reads 465 loaded, and a tap on Show more games draws more rows.
//  TC-R555kl7 zero app errors.
//  TC-R555kl8 leaving costs no more than it did: the tap to the first frame with the Puzzles roadmap and no game row costs at most LEAVE_CPU (36) ms
//             of main-thread CPU, median of five traced taps at 1x. #555's 4x wall clock: the kept list 65-73 ms (3 runs), the tree before 74-85 ms
//             (2 runs); a first draft built the hidden list's rows on every render (memo skipped the reconciling, not the building) and set state in
//             effects on the way out: 117-133 ms.
// WHY CPU TIME AND NOT THE 4x WALL CLOCK [QA45, jobs/gate-367-timing-lines-flip-on-the-same-bundle-2026-12-17]: the wall clock of a throttled tap
//   is the app's work TIMES the machine's load, and five seats share four cores. MEASURED on one bundle (4ce1d60403dd), five runs of the old
//   gate as the load fell from 18.6 to 7.6: kl5 478, 370, 343, 288, 194 ms and kl8 519, 188, 189, 158, 157 ms (red, red, red, red, then kl5
//   green) - #556 read both sides of the line on one bundle too. The 4x throttle cannot be read as CPU either: Chrome's throttle counts as
//   thread time (a traced 4x tap reads 4-6x the 1x one). So each tap is traced at 1x through CDP and graded by the renderer main thread's CPU
//   time (the trace's tdur over the top-level tasks from the one that handles the tap to the one whose frame first shows the screen, marked
//   ct-tap and ct-done by the page). On the same bundle at load 0.8 to 6.9, with 0, 4 and 8 busy-loop processes beside it, the medians read
//   kl8 23.3-27.3 and kl5 62.7-78.7 while the 4x wall clock of the same return read 311-755 ms. The first 4x leave and return are kept for
//   kl1-kl4 and the first-frame half of kl5, and their wall clocks are printed, not graded.
//   NOTE: the return costs about 60-80 ms of CPU at 1x on this machine, which on a phone four times slower is about 250-320 ms - above the
//   250 ms the gate first assumed. That is the app's real cost (laying out 200 rows coming out of display:none), stated rather than hidden.
// CONTROL-RECORD: 49f31abe 2026-12-10 total=9 red=3 scope=trial:bf2c2c10694b how=(run at c4a7920c) (run at c4a7920c) #555 B2 job 86 SPD-06 second half, THE TREE BEFORE (986b0218's bundle, the list unmounted on a tab switch): kl3 red (0 rows kept on Puzzles), kl4 red (left at 6033, back at 5058 - clamped), kl5 red (first frame 101 ms with 40 rows at 5058, all 200 never at the place); on 957c83e83eb6 9/0
// CONTROL-RECORD: 2b6fe617 2026-12-22 total=9 red=1 scope=trial:dd79d0589c20 how=QA45 A DELIBERATELY SLOWED BUNDLE (60 ms of busy main-thread work on every render with the list up, AppMain after _glistOn): kl5 red, the return's CPU median 126.4 ms (113.4-147.9) over the bar 110; kl8 green at 21.7; on the head bundle 4ce1d60403dd five runs 9/0, kl5 54.9-79.9 and kl8 21.4-29.9
// CONTROL-RECORD: 2b6fe617 2026-12-22 total=9 red=2 scope=trial:01c92232449e how=QA45 THE KEPT LIST NEVER FROZEN (glFrozen=false: the hidden list's rows built on every render, #555's first draft): kl8 red, leaving's CPU median 61 ms (52-67.8) over the bar 36; kl5 red at 111.1 over 110 (marginal, not relied on)
// CONTROL-RECORD: 2b6fe617 2026-12-22 total=9 red=2 scope=trial:eb6223bf7b86 how=QA45 pairs break 993-list-unmounted-on-tab-switch on this tree: kl3 red (0 rows kept), kl5 red (return CPU median 136.6 ms, 112-164); kl4 green - on this tree the remounted list keeps its 200-row page, so the place is not clamped (green under the old gate too: first frame 200 rows at 5889, 1076 ms)
const L=require('../lib');
const LEAVE_CPU=36,BACK_CPU=110,ROUNDS=5;   // ms of the page's main-thread CPU at 1x, median of ROUNDS traced taps (QA45)
const PGN='[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2025.10.01"]\n[White "Kunal2023"]\n[Black "Opp"]\n[Result "1-0"]\n[TimeControl "180"]\n\n1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0';
const games=[],stats={};const t0=1760000000000;
for(let i=0;i<465;i++){const date=t0+i*3600000;games.push({src:'cc',acct:'kunal2023',pgn:PGN,white:'Kunal2023',black:'Opp',wr:'win',tc:'blitz',date});
  stats['cc:'+date+':Kunal2023:Opp']={src:'review',bril:0,great:1,inacc:2,mist:1,blun:0,acc:80};}
const STORE={ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':games},ct_gamestats:stats,ct_bril_reset_v1:'1',ct_pool:'3'};
const rowsNow=()=>{const rs=[...document.querySelectorAll('[data-ct="game-row"]')];return {dom:rs.length,painted:rs.filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0;}).length,
  st:Math.round(document.getElementById('root').scrollTop),sh:document.getElementById('root').scrollHeight,
  cnt:([...document.querySelectorAll('span')].map(e=>(e.innerText||'').trim()).find(t=>/^\d+ (loaded|of \d+)$/.test(t))||null)};};
L.run(async()=>{
  const b=await L.launch({geo:'kunal761',dev:false,name:'g993',store:STORE});await b.open();
  let ok=true,p0=null,place=0;
  try{await b.tile('Review');for(let i=0;i<20;i++){await b.settle(500);const r=await b.page.evaluate(rowsNow);if(r.painted>=200)break;}await b.settle(1500);
    // past the first 40 rows: the 45th row's top, so the place cannot be kept by a page only 40 rows tall
    place=await b.page.evaluate(()=>{const rs=document.querySelectorAll('[data-ct="game-row"]');const R=document.getElementById('root');const e=rs[44];if(!e)return 0;
      return Math.round(e.getBoundingClientRect().top+R.scrollTop-200);});
    p0=await b.page.evaluate((p)=>{const r=document.getElementById('root');r.scrollTop=p;return Math.round(r.scrollTop);},place);await b.settle(800);
    p0=await b.page.evaluate(()=>Math.round(document.getElementById('root').scrollTop));}catch(e){ok=false;L.note('open: '+String(e).slice(0,160));}
  const r40=await b.page.evaluate(()=>{const rs=document.querySelectorAll('[data-ct="game-row"]');const R=document.getElementById('root');const e=rs[39];return e?Math.round(e.getBoundingClientRect().bottom+R.scrollTop):null;});
  // every tab tap below is timed at 4x CPU: a capture-phase click listener stamps the tap, a rAF loop reads every frame for 3 s
  const arm=(pred)=>b.page.evaluate((pred)=>{window.__k=[];window.__kt=null;window.__done=null;const h=()=>{document.removeEventListener('click',h,true);window.__kt=performance.now();performance.mark('ct-tap');
      const f=()=>{const t=Math.round(performance.now()-window.__kt);const rs=document.querySelectorAll('[data-ct="game-row"]');   /* the frame's time is read FIRST: the reading below walks every row, which costs more with 200 kept rows than with none */let p=0;for(const e of rs){const q=e.getBoundingClientRect();if(q.height>0)p++;}const z=document.querySelector('[data-ct="pz-road"]');
        const pz=!!z&&z.getBoundingClientRect().height>0;window.__k.push({t,p,pz,st:Math.round(document.getElementById('root').scrollTop)});
        if(window.__done==null&&(pred==='leave'?(pz&&p===0):(pred==='back'&&p>0))){window.__done=t;performance.mark('ct-done');}
        if(performance.now()-window.__kt<(pred?1500:3000))requestAnimationFrame(f);};requestAnimationFrame(f);};
    document.addEventListener('click',h,true);},pred||null);
  let cdp=null;try{cdp=await b.page.context().newCDPSession(b.page);}catch(e){L.note('cdp: '+String(e).slice(0,120));}
  const timed=async(name)=>{await arm();if(cdp)await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});try{await b.tab(name);await b.settle(3200);}finally{if(cdp)await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});}return await b.page.evaluate(()=>window.__k||[]);};
  let onPlay=null,lv=[];try{lv=await timed('Puzzles');await b.settle(800);onPlay=await b.page.evaluate(()=>{const o=(()=>{const rs=[...document.querySelectorAll('[data-ct="game-row"]')];return {dom:rs.length,painted:rs.filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0;}).length};})();
      const t=document.body.innerText;o.playText=/Start training|YOUR JOURNEY/.test(t);o.listText=/\d+ loaded|Your games|Paste a PGN/.test(t);return o;});}catch(e){ok=false;L.note('play: '+String(e).slice(0,160));}
  L.say(ok&&p0!=null&&r40!=null&&p0>r40-761&&p0>2000&&!!onPlay,'TC-R555kl1 DENOMINATOR the list was up with its rows, #root scrolled to '+p0+' (the 40th row ends at '+r40+', so a 40-row page could not hold this place), and the Puzzles tab reached',{p0,place,r40,onPlay});
  L.say(!!onPlay&&onPlay.painted===0&&onPlay.playText&&!onPlay.listText,'TC-R555kl2 on Puzzles no game row is painted ('+(onPlay&&onPlay.painted)+') and none of the list\'s words are on screen ('+(onPlay&&onPlay.listText)+'); Puzzles\' own words are ('+(onPlay&&onPlay.playText)+')',onPlay);
  L.say(!!onPlay&&onPlay.dom>=200,'TC-R555kl3 the list is kept: on Puzzles its rows are still in the document, hidden ('+(onPlay&&onPlay.dom)+' rows; unmounted reads 0)',onPlay);
  // the return
  let fr=[];try{fr=await timed('Review');}catch(e){ok=false;L.note('return: '+String(e).slice(0,160));}
  await b.settle(1000);
  const back=await b.page.evaluate(rowsNow);
  const first=fr.find(x=>x.p>0)||null,full=fr.find(x=>x.p>=200&&Math.abs(x.st-p0)<=2)||null;
  L.say(!!first&&Math.abs(first.st-p0)<=2&&Math.abs(back.st-p0)<=2,'TC-R555kl4 back on Review the list is where it was left: '+p0+', the first frame with games at '+(first&&first.st)+' and settled at '+back.st,{first,back:back.st,p0});
  // THE TIMING, READ AS THE APP'S OWN WORK [QA45, jobs/gate-367-timing-lines-flip-on-the-same-bundle-2026-12-17]: ROUNDS more leave-and-return
  // pairs at 1x, each traced through CDP, and for each tap the renderer main thread's CPU time (the trace's tdur, summed over the top-level
  // tasks from the one that handles the tap to the one whose frame first shows the screen) - the median over the rounds is what kl5 and kl8 grade.
  const rounds=[];if(cdp){let evs=[];cdp.on('Tracing.dataCollected',e=>{evs.push(...e.value);});
    const traced=async(name,pred)=>{evs=[];const done=new Promise(r=>cdp.once('Tracing.tracingComplete',r));
      await cdp.send('Tracing.start',{categories:'toplevel,blink.user_timing,__metadata',transferMode:'ReportEvents'});
      try{await arm(pred);await b.tab(name);await b.settle(1700);}finally{await cdp.send('Tracing.end');await done;}
      const fr=await b.page.evaluate(()=>({k:window.__k||[],done:window.__done}));
      const tap=evs.find(e=>e.name==='ct-tap'),dn=evs.find(e=>e.name==='ct-done');
      const mt=tap&&evs.find(e=>e.name==='thread_name'&&e.pid===tap.pid&&e.args&&e.args.name==='CrRendererMain');
      if(!tap||!dn||!mt)return {cpu:null,wall:fr.done,tasks:0,frame:null};
      let cpu=0,n=0;for(const e of evs)if(e.ph==='X'&&e.pid===mt.pid&&e.tid===mt.tid&&/RunTask$/.test(e.name)&&e.ts<=dn.ts&&e.ts+e.dur>=tap.ts){cpu+=e.tdur||0;n++;}
      return {cpu:Math.round(cpu/100)/10,wall:Math.round((dn.ts-tap.ts)/1000),tasks:n,frame:fr.k.find(x=>x.t===fr.done)||null};};
    for(let k=0;k<ROUNDS;k++){try{const lvR=await traced('Puzzles','leave');const bkR=await traced('Review','back');rounds.push({lv:lvR,bk:bkR});}catch(e){L.note('round '+k+': '+String(e).slice(0,160));}}}
  const med=a=>{if(a.length<ROUNDS||a.some(x=>x==null))return null;a=a.slice().sort((x,y)=>x-y);return a[(a.length-1)>>1];};
  const lvCpu=rounds.map(r=>r.lv.cpu),bkCpu=rounds.map(r=>r.bk.cpu),mLv=med(lvCpu),mBk=med(bkCpu);
  const bkWhole=rounds.length===ROUNDS&&rounds.every(r=>r.bk.frame&&r.bk.frame.p>=200);
  const pz=lv.find(x=>x.pz&&x.p===0)||null;
  L.say(mLv!=null&&mLv<=LEAVE_CPU,'TC-R555kl8 leaving costs no more than it did: the tap to the first frame with the Puzzles roadmap and no game row takes '+mLv+' ms of the page\'s main-thread CPU (median of '+ROUNDS+' traced taps at 1x: '+lvCpu.join(', ')+'; bar '+LEAVE_CPU+' ms). Not graded, the machine\'s load decides it: the 4x-CPU wall clock of the first leave, '+(pz?pz.t:'-')+' ms',{rounds:rounds.map(r=>r.lv),first4x:pz,frames:lv.slice(0,8)});
  L.say(!!first&&!!full&&full===first&&bkWhole&&mBk!=null&&mBk<=BACK_CPU,'TC-R555kl5 coming back, the first frame painting games has all 200 rows at the place (the 4x-CPU return: '+(first?first.p:'-')+' rows at '+(first?first.st:'-')+', all 200 at the place '+(full?(full===first?'in that frame':'at '+full.t+' ms'):'never')+'; the '+ROUNDS+' traced returns\' first frames: '+rounds.map(r=>r.bk.frame?r.bk.frame.p:'-').join(', ')+' rows), and the tap to that frame takes '+mBk+' ms of main-thread CPU (median of '+bkCpu.join(', ')+'; bar '+BACK_CPU+' ms). Not graded: the 4x wall clock, '+(first?first.t:'-')+' ms',{first,full,rounds:rounds.map(r=>r.bk),frames:fr.slice(0,12)});
  let more=null;try{const n0=back.dom;await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="glist-more"]');if(e)e.scrollIntoView({block:'center'});});await b.settle(500);
    await b.page.locator('[data-ct="glist-more"]').click({timeout:4000});await b.settle(2000);more={n0,n1:(await b.page.evaluate(rowsNow)).painted};}catch(e){L.note('more: '+String(e).slice(0,140));}
  L.say(back.cnt==='465 loaded'&&!!more&&more.n1>more.n0,'TC-R555kl6 the list still works when it comes back: "'+back.cnt+'", and Show more games draws more rows ('+(more?more.n0+' -> '+more.n1:'no tap')+')',{cnt:back.cnt,more});
  L.say(b.errs.length===0,'TC-R555kl7 zero app errors',b.errs.slice(0,3));
  await b.close();
},'367-review-list-kept-across-tabs');
