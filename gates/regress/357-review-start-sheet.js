'use strict';
// THE ENGINE BRANCH: every launch passes ct_pool '1', the single-worker path; the pooled path and the engineFail 'pool'|'all'|'review' fallbacks are not visited here. The server seams are stand-ins and the assertions read the start sheet and the waiting screen, not an engine number, so they do not depend on the branch.
// gates/regress/357-review-start-sheet.js - THE REVIEW START SHEET: REVIEW HERE OR ON THE SERVER (PRO); A SERVER REVIEW'S WAITING SCREEN SAYS THE
// APP CAN BE CLOSED, ITS STOP STOPS THE SERVER JOB, AND ITS RESULT OPENS AS THE APP'S OWN REVIEW; A QUICK REVIEW HAS NO SHEET (q34 B). TC-R555ss0..ss12.
//
// WHY [#555 B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-notification-2026-11-22; Kunal's card 71 of 23 Nov
// 2026, "build-as-shown", and his word of 23 Nov 7:30pm]: the review start sheet offers review here (free, keep the app open, the real time)
// and review on the server (Pro, the app can be closed, a "Your review is ready" notification when notifications are allowed). It is OFF
// (SRV_REVIEW_DEFAULT false) until he agrees the costs and a cap; localStorage ct_srvreview '1' turns the SHEET on for this gate - the
// server refuses while its own switch is off whatever the app does (gate 996 TC-R555sr4).
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 and se (320x568), the Review list seeded with drive/review's SEED games, and
// window.CTCloud's server-review seams (_reviewQueue, _reviewStop, _reviewWatch, _pushEnable) and _proWatch replaced by stand-ins that
// record what is sent (the bridge module is blocked by the harness, so nothing reaches a network). The finished review handed back
// (ss7) is REAL: the Corner game reviewed in Node by functions/review-run.js with the app's own Stockfish (gate 996's route).
//  ss0 with the switch OFF (no ct_srvreview), tapping a game starts the review at once, as before - no sheet.
//  ss1 on: tapping a game whose review is not in the cache opens the sheet and starts nothing: 'Review here' with 'Free', the level's time
//      and 'keep the app open'; 'Review on the server' with 'Pro'; both 44+ tall and on screen; no call to the server, no permission asked.
//  ss2 'Review here' runs the review in the app (its waiting screen with 'Keep the app open').
//  ss3 not Pro: 'Review on the server' opens the Pro panel with its sentence and sends nothing, asks no permission.
//  ss4 Pro: it asks for the notification first, then queues {pgn, lv, title} once; the waiting screen shows 'You can close the app'
//      (and no 'Keep the app open'), with the server's progress (ss5: 50% at progress 0.5). TC-RV87i (batch 18 RV87): the board over it is 355 wide or more at his phone's size, 175 at 320x568.
//  ss6 Stop, then Stop review: reviewStop is sent for that job and the games list is back at once.
//  ss7 a done job's result goes into the review cache and opens as a review graded by the app (engine path 'cache', no search), whose
//      grades are the server's own, move for move.
//  ss8 a game already reviewed at its level opens at once, with no sheet.
//  ss10 the app closed and opened again: a server review it started (ct_srvjobs) is watched again once he is signed in, and when it is done
//      it opens as a review from the cache with the "Your review is ready" banner on the screen he is on, and is forgotten.
//  ss11 the notification's tap (?review=<job>), at kunal761: once he is signed in the job is watched and opens on the Review screen exactly
//      as the in-app start of ss10 opened (its meta: his colour, the account, the game key, the level - so Black is at the bottom), on
//      ANOTHER device from the job document (made by functions/reviewjob.js from what the app sent) and on THIS device from ct_srvjobs;
//      the address loses ?review= and nothing is kept; and nothing watches the job before he is signed in (the rules refuse that watch).
// KNOW ITS LIMIT: the real notification (permission prompt, FCM, the service worker's push and tap) and the real Firestore watch are
// device and deploy checks; the stand-ins hold the app to what it sends and what it does with each answer.
// CONTROL-RECORD: 29953417 2026-12-10 total=33 red=24 scope=trial:28d9d436296b how=(run at b6c13172) #555 B2 job 51: THE TREE BEFORE (b214310e's chess.jsx, no start sheet, no server review, the Stop ask under the tab bar) - every ss1, ss3..ss8 and ss9 line red at kunal761 and se; ss0, the denominators, ss2 and the zero-errors lines green; the head (trial 6555d4a19a5f) 33/0
// CONTROL-RECORD: 29953417 2026-12-10 total=31 red=4 scope=trial:43b9ebd2a8a4 how=(run at 7e4f08f9) #555 B2 job 51, from the grading machine (break server-choice-without-pro): the server choice skips the Pro check - TC-R555ss3 and ss4's ordering line red at kunal761 and se (run at 7e4f08f9, before ss9 was added)
// CONTROL-RECORD: 29953417 2026-12-10 total=31 red=2 scope=trial:eec24f518819 how=(run at 7e4f08f9) #555 B2 job 51, from the grading machine (break stop-leaves-the-server-running): Stop review never sends reviewStop - TC-R555ss6 red at kunal761 and se (run at 7e4f08f9)
// CONTROL-RECORD: 29953417 2026-12-10 total=31 red=4 scope=trial:61515096b8fd how=(run at 7e4f08f9) #555 B2 job 51, from the grading machine (break the-result-is-not-cached): a done job's entry is not cached, so the phone searches the game again - both TC-R555ss7 lines red at kunal761 and se (run at 7e4f08f9)
// CONTROL-RECORD: 390079e9 2026-12-10 total=48 red=9 scope=trial:3dbcdf6d64ce how=(run on the working tree that became 390079e9) #555 B2 job 51 left item 1, THE TREE BEFORE: d5997346's chess.jsx and functions/reviewjob.js (the tap watched at once, before sign-in, and opened with only {depth}) - the ss11 precondition (no colour, account or game key sent), both no-watch-before-sign-in lines, the other-device meta line (got {depth:0}), both flip lines, both forgotten lines (?review= stays) and the this-device opens-on-Review line red; the head (trial 12d0bb0f3a7d) 48/0. (An earlier record here, total=46 red=7 at da9f5a28, was taken before the sign-in line was added and is replaced.)
// CONTROL-RECORD: 71766c2b 2026-12-10 total=49 red=1 scope=trial:04d4e2717459 how=(run at 39e25913) (run at d56f7dd0, re-cited to 39e25913 where ss12's line gained its 'kunal761: ' prefix, no other change) #555 B2 (job 51, his q34 B), THE TREE BEFORE: eed77c63's chess.jsx with ccGamesRef (the sheet for every level) - TC-R555ss12 red (the sheet opened for a Quick review); the tree at d56f7dd0 (trial ff80c861c24c) reads 49 pass, 0 fail
// SELECTOR-OPENED: srv-sheet reading=presence B6 batch 17: TC-R555ss1 needs the start sheet present after a tap; the no-sheet reads (ss0, ss2, ss3, ss8, ss12) sit behind that presence
// SELECTOR-OPENED: srv-here reading=presence B6 batch 17: TC-R555ss1 matches the Review here row's words read through this hook, 44 tall; it is also tapped
// SELECTOR-OPENED: srv-server reading=presence B6 batch 17: TC-R555ss1 matches the Review on the server row's words read through this hook, 44 tall; it is also tapped
// SELECTOR-OPENED: ana-srv-closeable reading=presence B6 batch 17: TC-R555ss4 matches the waiting screen's You can close the app words read through this hook; the !closeable read in ss2 sits behind that presence
const L=require('../lib');const RV=require('../drive/review');
const path=require('path');
const FN=path.join(__dirname,'..','..','functions');
const GEOS=(process.env.CT_G997SS_GEOS||'kunal761,se').split(',');
/* #555 B2, his q34 B (12:55pm EST Thu 10 Dec 2026): the start sheet shows only for Deep, Deeper and Deepest; a Quick review starts at once, here.
   So every seeded game is set to Deep (ct_gdepth, the app's per-game level, keyed as chess.jsx gkey) wherever this gate needs the sheet, the
   server reviews it hands back are Deep ones (level 1), and ss12 holds the Quick half on a store with no level set (Quick is the default). */
const GDEPTH=JSON.stringify(Object.fromEntries(Object.values(RV.SEED.ct_acctgames).flat().map(g=>[g.src+':'+(g.date||0)+':'+(g.white||'')+':'+(g.black||''),1])));
L.run(async()=>{
 // the Corner game's server review, computed once in Node with the app's own engine and grader
 let srv=null;try{const {openEngine}=require(path.join(FN,'sfnode.js'));const RUN=require(path.join(FN,'review-run.js'));const e=await openEngine();srv=await RUN.runReview(e,RV.PGN_CORNER,1);e.quit();}catch(e){L.note('the server review of the Corner game did not run: '+e.message);}
 let srv2=null;const PGN_LI=RV.SEED.ct_acctgames['li:kunalchess'][0].pgn;try{const {openEngine}=require(path.join(FN,'sfnode.js'));const RUN=require(path.join(FN,'review-run.js'));const e=await openEngine();srv2=await RUN.runReview(e,PGN_LI,1);e.quit();}catch(e){L.note('the server review of the Lichess game did not run: '+e.message);}
 let inApp=null;   /* ss10 fills it: the Lichess game's in-app server start (kunalchess has Black) */
 L.say(!!(srv&&srv.entry&&srv.grades.length===RV.CORNER_PLIES),'TC-R555ss7 PRECONDITION the Corner game reviewed on the server side in Node ('+(srv&&srv.grades.length)+' grades)',srv&&srv.counts);
 // ss0 the switch off
 {const b=await L.launch({geo:'kunal761',name:'g997-off',store:{ct_pool:'1',...RV.SEED}});await b.open();
  let ok=true;try{await RV.toList(b);}catch(e){ok=false;}
  await stubs(b);const n=await rowN(b,/Rapid/);if(n>=0)await tapRow(b,n);await b.settle(900);const r=await rd(b);
  L.say(ok&&n>=0&&!r.sheet&&(r.wait||r.review),'TC-R555ss0 switch off: tapping a game starts its review at once, no start sheet ('+JSON.stringify({sheet:!!r.sheet,wait:!!r.wait,review:!!r.review})+')');
  await b.close();}
 // ss12 his q34 B: the switch on and the game at Quick (no level set) - no sheet, the review starts at once, here, and nothing goes to the server
 {const b=await L.launch({geo:'kunal761',name:'g997-quick',store:{ct_pool:'1',ct_srvreview:'1',...RV.SEED}});await b.open();
  let ok=true;try{await RV.toList(b);}catch(e){ok=false;}
  await stubs(b);const n=await rowN(b,/Blitz/);if(n>=0)await tapRow(b,n);await b.settle(900);const r=await rd(b);
  L.say(ok&&n>=0&&!r.sheet&&!!r.wait&&!!r.keepOpen&&r.calls.q.length===0&&r.calls.push===0,'kunal761: TC-R555ss12 switch on, a Quick review: no start sheet, the review starts at once here ("Keep the app open"), nothing sent to the server ('+JSON.stringify({sheet:!!r.sheet,wait:!!r.wait,q:r.calls.q.length})+'); a Deep one opens the sheet (ss1)');
  await b.close();}
 for(const geo of GEOS){
  const b=await L.launch({geo,name:'g997-'+geo,store:{ct_pool:'1',ct_srvreview:'1',...RV.SEED,ct_gdepth:GDEPTH}});await b.open();
  L.note(geo+': bundle stamp '+(await b.stamp()));
  let ok=true;try{await RV.toList(b);}catch(e){ok=false;L.note(geo+': the list did not open: '+e.message);}
  await stubs(b);
  const opera=await rowN(b,/Blitz/),corner=await rowN(b,/Rapid/);
  L.say(ok&&opera>=0&&corner>=0,geo+': TC-R555ss1 DENOMINATOR the Review list shows the seeded games (Opera row '+opera+', Corner row '+corner+')');
  if(!(ok&&opera>=0&&corner>=0)){await b.close();continue;}
  // ss1
  await tapRow(b,opera);await b.settle(700);let r=await rd(b);
  L.say(!!r.sheet&&!r.wait&&r.calls.q.length===0&&r.calls.push===0,geo+': TC-R555ss1 tapping a game not yet reviewed opens the start sheet and starts nothing (no waiting screen, '+r.calls.q.length+' server calls, '+r.calls.push+' permission asks)');
  L.say(!!r.here&&/Review here/.test(r.here.t)&&/Free/.test(r.here.t)&&/about 1 minute/.test(r.here.t)&&/keep the app open/i.test(r.here.t)&&r.here.h>=44&&r.here.bottom<=r.vh&&r.here.top>=0,geo+': TC-R555ss1 "Review here": free, the Deep level\'s time, keep the app open; '+(r.here&&r.here.h)+' tall, on screen',r.here);
  L.say(!!r.server&&/Review on the server/.test(r.server.t)&&/Pro/.test(r.server.t)&&/close the app/i.test(r.server.t)&&r.server.h>=44&&r.server.bottom<=r.vh,geo+': TC-R555ss1 "Review on the server": Pro, you can close the app; '+(r.server&&r.server.h)+' tall, on screen',r.server);
  // ss2 here
  try{await b.tapCt('srv-here',900);}catch(e){L.note(geo+': no Review here to tap: '+e.message.split('\n')[0]);}r=await rd(b);   /* a missing control is its own red, and the gate carries on */
  L.say(!r.sheet&&!!r.wait&&!!r.keepOpen&&!r.closeable,geo+': TC-R555ss2 "Review here" runs the review in the app: its waiting screen with "Keep the app open"',{wait:!!r.wait,keep:!!r.keepOpen});
  // ss9: his "tapping it asks once, Stop review or Keep going" - with a FINGER: Stop is tapped where it is drawn, and the ask's two
  // buttons must take a tap where they are drawn (a hit test at their centres), above the tab bar
  {let a=null;try{const sb=await b.page.locator('[data-ct="ana-stop"]').last().boundingBox();if(sb){await b.page.mouse.click(sb.x+sb.width/2,sb.y+sb.height/2);await b.page.waitForTimeout(450);}
     a=await b.page.evaluate(()=>{const one=(s)=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {top:Math.round(r.top),bottom:Math.round(r.bottom),takes:!!(h&&e.contains(h)),hit:h?(h.innerText||h.getAttribute('data-ct')||h.tagName).slice(0,16):null};};
       let bar=innerHeight;for(const t of document.querySelectorAll('[data-ct="tabbar"]')){const r=t.getBoundingClientRect();if(r.height>0&&r.top<bar)bar=r.top;}return {yes:one('[data-ct="ana-stop-yes"]'),no:one('[data-ct="ana-stop-no"]'),bar:Math.round(bar)};});}catch(e){L.note(geo+': the Stop ask: '+e.message);}
   L.say(!!(a&&a.yes&&a.no)&&a.yes.takes&&a.no.takes&&a.yes.bottom<=a.bar&&a.no.bottom<=a.bar,geo+': TC-R555ss9 Stop tapped where it is drawn opens its ask, and Stop review and Keep going each take a tap where they are drawn, above the tab bar ('+JSON.stringify(a)+')');
   try{if(a&&a.yes&&a.yes.takes){const yb=await b.page.locator('[data-ct="ana-stop-yes"]').last().boundingBox();await b.page.mouse.click(yb.x+yb.width/2,yb.y+yb.height/2);await b.settle(700);}else await stopTap(b);}catch(e){L.note(geo+': stopping the local review: '+e.message);}}
  try{await RV.toList(b);}catch(e){}
  // ss3 not Pro
  await tapRow(b,opera);await b.settle(700);try{await b.tapCt('srv-server',900);}catch(e){}r=await rd(b);
  L.say(!r.sheet&&/Reviews on the server are part of Pro/.test(r.body)&&r.calls.q.length===0&&r.calls.push===0,geo+': TC-R555ss3 not Pro: the Pro panel opens with its sentence, nothing is sent and no permission is asked ('+r.calls.q.length+', '+r.calls.push+')');
  await b.page.evaluate(()=>{window.__pro=true;if(window.__proCb)window.__proCb(true);});
  await b.page.mouse.click(4,4);await b.settle(400);/* the Pro panel closes on a tap outside it */try{await RV.toList(b);}catch(e){}
  // ss4 Pro
  await tapRow(b,opera);await b.settle(700);r=await rd(b);const pro1=r.server&&/Pro/.test(r.server.t);
  try{await b.tapCt('srv-server',1200);}catch(e){}r=await rd(b);
  const q0=r.calls.q[0]||{};
  L.say(pro1&&r.calls.push===1&&r.calls.order[0]==='push'&&r.calls.order[1]==='queue'&&r.calls.q.length===1&&/Opera|Bxd7|e4/.test(String(q0.pgn||'').slice(0,4000))&&q0.lv===1&&/vs/.test(String(q0.title||'')),
    geo+': TC-R555ss4 Pro: the notification is asked for first, then the game is queued once with its PGN, level and title ('+JSON.stringify({order:r.calls.order,lv:q0.lv,title:q0.title})+')');
  /* RE-KEYED [batch 18 RV87, the board at full width]: the box is one line, read whole; it was 'You can close the app' over 'The server is reviewing it. We will tell you when your review is ready.' */
  L.say(!r.sheet&&!!r.wait&&String(r.closeable||'').replace(/\s+/g,' ').trim()==='You can close the app. We will tell you.'&&!r.keepOpen,geo+': TC-R555ss4 the waiting screen says the app can be closed and that he will be told ("'+r.closeable+'"), not "Keep the app open"');
  L.say(r.bw>=(geo==='se'?175:355),geo+': TC-RV87i the board over that box is as wide as the screen gives: '+r.bw+' (gate 620 reads the rest of the waiting screen)',{bw:r.bw});   /* batch 18 RV87 */
  await b.page.evaluate(()=>window.__srvCb&&window.__srvCb({status:'running',progress:0.5}));await b.settle(400);r=await rd(b);
  L.say(/50%/.test(r.progress||''),geo+': TC-R555ss5 the server\'s progress is the waiting screen\'s ("'+r.progress+'")');
  // ss6 stop
  try{await stopTap(b);}catch(e){}r=await rd(b);
  L.say(r.calls.stop.length===1&&r.calls.stop[0]==='job-1'&&!r.wait&&r.list,geo+': TC-R555ss6 Stop review stops the server job ('+JSON.stringify(r.calls.stop)+') and the games list is back at once');
  // ss7 done
  if(srv){await tapRow(b,corner);await b.settle(700);try{await b.tapCt('srv-server',1200);}catch(e){}
   const t0=Date.now();await b.page.evaluate((res)=>window.__srvCb&&window.__srvCb({status:'done',progress:1,result:res}),{entry:srv.entry,key:srv.key,grades:srv.grades,counts:srv.counts});
   let got=null;for(let i=0;i<40&&!got;i++){await b.page.waitForTimeout(150);got=await b.page.evaluate(()=>{const v=window.__ctReview;return v&&v.plies&&v.plies.length===7?{path:v.engine&&v.engine.path,labels:v.analysis.map(a=>a&&a.cls&&a.cls.label)}:null;});}
   const ms=Date.now()-t0;
   L.say(!!got&&got.path==='cache',geo+': TC-R555ss7 a done job opens as a review from the cache, with no search ('+(got&&got.path)+', '+ms+' ms)');
   L.say(!!got&&got.labels.length===srv.grades.length&&got.labels.every((x,i)=>x===srv.grades[i]),geo+': TC-R555ss7 and its grades, made by the app, are the server\'s own move for move',{app:got&&got.labels,server:srv.grades});
   // ss8 the same game again: cached, no sheet
   try{await RV.toList(b);}catch(e){}await tapRow(b,corner);await b.settle(900);r=await rd(b);
   L.say(!r.sheet&&(r.review||r.wait===false),geo+': TC-R555ss8 a game already reviewed at its level opens at once, with no start sheet ('+JSON.stringify({sheet:!!r.sheet,review:!!r.review})+')');}
  // ss10 relaunch
  if(srv2){try{await RV.toList(b);}catch(e){}const li=await rowN(b,/Bullet/);await tapRow(b,li);await b.settle(700);try{await b.tapCt('srv-server',1200);}catch(e){}
   const kept0=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_srvjobs')||'[]').map(x=>x.id));const jid=kept0[kept0.length-1];
   if(!inApp)inApp=await b.page.evaluate((id)=>{const J=JSON.parse(localStorage.getItem('ct_srvjobs')||'[]').find(x=>x&&x.id===id);return J?{meta:J.meta,q:(window.__srv&&window.__srv.q||[]).slice(-1)[0]||null,geo:null}:null;},jid).catch(()=>null);   /* ss11's yardstick: the meta an in-app start keeps, and what it sent the server */
   await b.page.reload();await b.page.waitForFunction(()=>document.getElementById('root')&&document.getElementById('root').children.length>0,null,{timeout:30000}).catch(()=>{});await b.settle(800);
   await b.home().catch(()=>{});await stubs(b);
   const watched=await b.page.evaluate((id)=>!!(window.__srvCbs&&window.__srvCbs[id]),jid);
   await b.page.evaluate((a)=>window.__srvCbs&&window.__srvCbs[a.id]&&window.__srvCbs[a.id]({status:'done',progress:1,result:a.res}),{id:jid,res:{entry:srv2.entry,key:srv2.key,grades:srv2.grades}});
   let got=null;for(let i=0;i<30&&!got;i++){await b.page.waitForTimeout(150);got=await b.page.evaluate(()=>{const v=window.__ctReview;return v&&v.plies&&v.plies.length===10?{path:v.engine&&v.engine.path}:null;});}
   await b.settle(300);const after=await b.page.evaluate(()=>({banner:!!document.querySelector('[data-ct="rev-ready"]'),kept:JSON.parse(localStorage.getItem('ct_srvjobs')||'[]').length}));
   L.say(!!jid&&watched&&!!got&&got.path==='cache'&&after.banner&&after.kept===0,geo+': TC-R555ss10 after the app is closed and opened again the kept server review is watched ('+watched+'), opens from the cache when done ('+(got&&got.path)+') with the ready banner ('+after.banner+'), and is forgotten ('+after.kept+' kept)');}
  L.say(b.errs.length===0,geo+': TC-R555ss zero app errors',b.errs.slice(0,3));
  await b.close();}
 // ss11 the notification's tap (?review=<job>): the review opens exactly as one started in the app - the same meta (his colour, the account,
 // the app's game key, the level), so the board is turned to his side. (a) ANOTHER of his devices (no ct_srvjobs): the meta comes from the
 // job document, which is made HERE by the server's own reviewQueue (functions/reviewjob.js, an in-memory store) from exactly what the app
 // sent at the in-app start in ss10 - so the line holds the app's payload, the server's storage and the tap's open together. (b) THIS device
 // (the job kept in ct_srvjobs) with an older job document that carries no meta: the kept meta. The watch the app makes BEFORE sign-in is
 // recorded too (an init-script stand-in), so a tree that watches at once and opens with only {depth} is read on its meta, not on a missing watch.
 if(srv2&&inApp&&inApp.meta){
  L.say(!!inApp.q&&inApp.q.color===inApp.meta.userColor&&inApp.q.acct===inApp.meta.acctId&&inApp.q.gkey===inApp.meta.key&&inApp.meta.userColor==='b',
   'TC-R555ss11 PRECONDITION the in-app server start sends the server its colour, account and game key with the game ('+JSON.stringify({q:inApp.q&&{color:inApp.q.color,acct:inApp.q.acct,gkey:inApp.q.gkey},meta:inApp.meta})+')');
  let doc=null;try{const RJ=require(path.join(FN,'reviewjob.js'));const jobs=new Map();
   const S={grant:async()=>({pro:true}),subs:async()=>[],underLimit:async()=>true,findJob:async()=>null,addJob:async(d)=>{jobs.set('j',d);return 'j';},setJob:async()=>{}};
   await RJ.queue(S,{uid:'gate-uid'},inApp.q||{},'on',()=>1);doc=jobs.get('j')||null;}catch(e){L.note('reviewQueue in Node: '+e.message);}
  const want={...inApp.meta};
  for(const kase of ['other-device','this-device']){
   const b=await L.launch({geo:'kunal761',name:'g997-url-'+kase,store:{ct_pool:'1',ct_srvreview:'1',...RV.SEED,ct_gdepth:GDEPTH,...(kase==='this-device'?{ct_srvjobs:JSON.stringify([{id:'job-tap',pgn:PGN_LI,meta:want,lv:1}])}:{})}});
   await b.page.addInitScript(()=>{let c=null;Object.defineProperty(window,'CTCloud',{configurable:true,get(){return c;},set(v){c=v;try{v._reviewWatch=(id,cb)=>{window.__preWatch=(window.__preWatch||0)+1;(window.__srvCbs=window.__srvCbs||{})[id]=cb;return ()=>{};};}catch(e){}}});});
   await b.open('index.html?review=job-tap');await b.settle(900);const pre=await b.page.evaluate(()=>window.__preWatch||0);await stubs(b);await b.settle(400);
   L.say(pre===0,'kunal761: TC-R555ss11 ('+kase+') the job is not watched before he is signed in - the rules refuse that watch and it is never retried ('+pre+' watches before sign-in)');
   const jd=kase==='other-device'?{...(doc||{}),status:'done',progress:1,result:{entry:srv2.entry,key:srv2.key,grades:srv2.grades}}:{uid:'gate-uid',pgn:PGN_LI,lv:1,status:'done',progress:1,result:{entry:srv2.entry,key:srv2.key,grades:srv2.grades}};
   const watched=await b.page.evaluate((d)=>{const f=window.__srvCbs&&window.__srvCbs['job-tap'];if(f)f(d);return !!f;},jd);
   let got=null;for(let i=0;i<40&&!got;i++){await b.page.waitForTimeout(150);got=await b.page.evaluate(()=>{const v=window.__ctReview;return v&&v.plies&&v.plies.length===10?{path:v.engine&&v.engine.path,meta:v.meta}:null;});}
   await b.settle(500);const after=await b.page.evaluate(()=>({search:location.search,kept:JSON.parse(localStorage.getItem('ct_srvjobs')||'[]').length,review:!!document.querySelector('[data-ct="rev-summary"],[data-ct="strip-row"]')}));
   let bd=null;if(got){try{await RV.startReview(b);}catch(e){L.note(kase+': Start review: '+e.message.split('\n')[0]);}bd=await b.board().catch(()=>null);}   /* the board is read in the moves view, as gate 190 reads it */
   const m=(got&&got.meta)||{};const same=['userColor','acctId','key','depth'].every(k=>m[k]===want[k]);
   L.say(watched&&!!got&&got.path==='cache'&&after.review,'kunal761: TC-R555ss11 ('+kase+') the tapped job is watched ('+watched+') and opens as a review from the cache ('+(got&&got.path)+')');
   L.say(!!got&&same,'kunal761: TC-R555ss11 ('+kase+') it opens with the in-app start\'s meta: his colour, the account, the game key and the level ('+JSON.stringify({got:{userColor:m.userColor,acctId:m.acctId,key:m.key,depth:m.depth},want})+')');
   L.say(!!bd&&bd.flip===true,'kunal761: TC-R555ss11 ('+kase+') so the board is turned to his side, Black at the bottom (flip '+(bd&&bd.flip)+')');
   L.say(!/review=/.test(after.search)&&after.kept===0,'kunal761: TC-R555ss11 ('+kase+') and it is forgotten: the address loses ?review= ("'+after.search+'"), nothing is kept ('+after.kept+')');
   L.say(b.errs.length===0,'kunal761: TC-R555ss11 ('+kase+') zero app errors',b.errs.slice(0,3));
   await b.close();}
 } else L.say(false,'TC-R555ss11 DENOMINATOR the in-app start ss11 is measured against was not recorded (ss10 did not run or kept nothing)');
},'357-review-start-sheet');
/* the Stop control sits in the waiting screen's scroller (below the fold on a short phone): scrolled to as a finger would, as gate 230 does */
async function stopTap(b){await b.page.locator('[data-ct="ana-stop"]').last().click();await b.page.waitForTimeout(250);await b.page.locator('[data-ct="ana-stop-yes"]').last().click();await b.settle(700);}
/* The account's document is kept, over the relaunch of ss10 too: since batch 18 AC15 an account this phone has saved to and whose document is gone is a deleted one, the app signs him out and what this
   phone kept of him goes aside, the kept server review with it (red in RV87's round, 24 Dec 2026). gates/drive/stand-in-account.js does the same for a stand-in that is there before the page. */
async function stubs(b){await b.page.evaluate(()=>{const C=window.CTCloud;window.__srv={q:[],stop:[],push:0,order:[]};
  const DOC='g357-account',map=(v)=>!!v&&typeof v==='object'&&!Array.isArray(v),lay=(a,x)=>{const o={...a};for(const k of Object.keys(x))o[k]=map(o[k])&&map(x[k])?lay(o[k],x[k]):x[k];return o;},doc=()=>{try{return JSON.parse(sessionStorage.getItem(DOC)||'null');}catch(e){return null;}};
  C._load=async()=>doc();C._save=async(d)=>{sessionStorage.setItem(DOC,JSON.stringify(lay(doc()||{},JSON.parse(JSON.stringify(d||{})))));};
  C._proWatch=(cb)=>{window.__proCb=cb;cb(window.__pro===true);return ()=>{};};
  C._pushEnable=()=>{window.__srv.push++;window.__srv.order.push('push');return Promise.resolve(true);};
  C._reviewQueue=(d)=>{window.__srv.q.push(JSON.parse(JSON.stringify(d)));window.__srv.order.push('queue');return Promise.resolve({jobId:'job-'+window.__srv.q.length});};
  C._reviewStop=(id)=>{window.__srv.stop.push(id);return Promise.resolve({ok:true});};
  C._reviewWatch=(id,cb)=>{window.__srvCb=cb;(window.__srvCbs=window.__srvCbs||{})[id]=cb;return ()=>{if(window.__srvCb===cb)window.__srvCb=null;if(window.__srvCbs&&window.__srvCbs[id]===cb)delete window.__srvCbs[id];};};
  try{C._emit({uid:'gate-uid',displayName:'Gate',email:'gate@example.invalid',photoURL:''});}catch(e){}});await b.settle(300);}
async function rowN(b,re){return b.page.evaluate((src)=>{const re=new RegExp(src);const rows=[...document.querySelectorAll('[data-ct="game-row"]')];return rows.findIndex(r=>re.test(r.innerText));},re.source);}
async function tapRow(b,n){try{const el=b.page.locator('[data-ct="game-row"]').nth(n);await el.scrollIntoViewIfNeeded({timeout:4000}).catch(()=>{});const box=await el.boundingBox({timeout:4000});if(box)await b.page.mouse.click(box.x+20,box.y+12);return !!box;}catch(e){L.note('no game row '+n+' to tap: '+String(e.message).split('\n')[0]);return false;}}   /* a missing row is the next assertion's red, not a halt */
async function rd(b){return b.page.evaluate(()=>{const q=s=>[...document.querySelectorAll(s)].pop();const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {t:e.innerText.replace(/\s+/g,' ').trim(),top:Math.round(r.top),bottom:Math.round(r.bottom),h:Math.round(r.height*10)/10};};
  const vis=e=>!!e&&e.getBoundingClientRect().height>0;
  return {sheet:R(q('[data-ct="srv-sheet"]')),here:R(q('[data-ct="srv-here"]')),server:R(q('[data-ct="srv-server"]')),wait:vis(q('[data-ct="ana-wait"]')),keepOpen:vis(q('[data-ct="ana-keep-open"]')),
    closeable:(q('[data-ct="ana-srv-closeable"]')||{}).innerText||null,progress:(q('[data-ct="ana-progress"]')||{}).innerText||'',bw:(()=>{const e=q('[data-ct="ana-board"]');return e?Math.round(e.getBoundingClientRect().width*10)/10:0;})(),review:vis(q('[data-ct="strip-row"]'))||vis(q('[data-ct="rev-summary"]')),
    list:vis(q('[data-ct="game-row"]'))&&!vis(q('[data-ct="ana-wait"]')),body:document.body.innerText,vh:innerHeight,calls:JSON.parse(JSON.stringify(window.__srv||{q:[],stop:[],push:0,order:[]}))};});}
