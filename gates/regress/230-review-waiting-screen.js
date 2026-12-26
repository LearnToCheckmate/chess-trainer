'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: it watches the waiting screen step through a running analysis.
// gates/regress/230-review-waiting-screen.js - A REVIEW'S WAITING SCREEN: THE BOARD STEPS THROUGH THE GAME, THE REAL TIME, KEEP THE APP
// OPEN, TODAY'S PUZZLE, STOP THAT ASKS ONCE AND KEEPS THE MOVES CHECKED, AND A READY BANNER ON ANOTHER SCREEN. TC-R386..391, US-R238.
//
// WHY [#553 batch 14 B2; jobs/long-reviews-keep-running-in-the-app-and-say-plainly-that-the-app-must-stay-open-with-the-real-time-a-puzzle-
// while-waiting-and-a-ready-banner-2026-11-22]. Kunal, 22 Nov 2026, after a Deeper review sat at 38% while he was in another app: the
// screen said "This takes a few seconds." even at Deepest (about 8 minutes) and nothing told him when it was done. His picks: card 71
// "build-as-shown" (docs/run-answers orchestrator-B14-PREP3-2026-11-23), its progress display replaced by card 75 option 3 "board" - the
// board steps through each move as it is analysed, with a thin progress strip (orchestrator-B14-PREP6-2026-11-24) - and his "cross out of
// it" (orchestrator-B14-CANCEL-REVIEW-2026-11-23): a close control that asks once, Stop review or Keep going, and stopping keeps the moves
// already graded so a restart resumes where it stopped.
//
// HOW: the Opera Game (33 plies) pasted and reviewed at Quick on ONE pool worker (ct_pool 1, so the groups are searched in order from move
// 0 and the review lasts long enough to watch); between the two reviews of a geometry the cache and the kept groups are cleared.
// WHAT IT ASSERTS, at 375x761 (kunal761) and 320x568 (se), each line prefixed with its geometry:
//  TC-R386 the board STEPS: [data-ct=ana-board] is a painted 8x8 board, and over the review it shows at least 8 different positions
//          (data-ply and the squares' occupancy both change), and the strip [data-ct=ana-strip-fill] grows.
//  TC-R387 the words: "Analyzing move K of 17 · P%" (moves, not half-moves, since batch 18 RV62; P rising), "Quick review · " then a time ("in all" or "left"), and the
//          words "a few seconds" are nowhere on the screen.
//  TC-R388 the box says "Keep the app open or the review waits." (card 75 option 3's words, one line since batch 18 RV87); today's puzzle is offered with a Try it of 44px or
//          more; Stop is reachable by scrolling the page's own scroller (at 320x568 it is below the fold).
//  TC-R389 Stop asks once (Stop review / Keep going); Keep going leaves the review running (the percentage rises after it); Stop review
//          goes straight to the games list (the Analyze button is back within 1s) and no review summary arrives after it.
//  TC-R390 the moves checked are kept (localStorage ct_anapart holds the stopped review's groups), and the same review started again
//          picks up there: its first reading is at or past the kept share, and it finishes.
//  TC-R391 a review keeps running on another screen (Puzzles) and says so there: "Your review is ready" (rev-ready) appears on
//          Puzzles, and its Open goes to the finished review (rev-summary).
//  and zero app errors at each geometry.
// CONTROL-RECORD: 1c91d737 2026-12-01 total=25 red=1 scope=trial:36e5e212e7b5 how=#554 n77, CT_G230_GEOS=kunal761: the tree before (the board follows anaCur, the group the pool finished last) - TC-R392's in-order line red (read 0,24,0,12,25,1,26,27,2,13,...: his recording's jumps), its denominator and first-move lines green. The fix 25/0 on trial 9f2fa950a2a7 (300 ms steps; at 600 ms TC-R386 saw 7 positions by 30 per cent)
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=25 red=1 scope=trial:d59f1f6dd1da how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/review-waiting-board-plays-the-game-in-order-2026-12-01.json, run at base 3bd69f73; the real tree bundle a91ed3fc5855 passed every checked line): break the-board-follows-the-last-group, the waiting board reads anaCur again, the group the pool finished last, so it jumps - red: TC-R392
// SELECTOR-OPENED: ana-wait reading=presence B6 batch 17: TC-R386 DENOMINATOR needs on (this hook) in every reading, so a missing hook reddens it; the absence reads (stopped, noSum, onPz) also need the games list's Analyze button or the Puzzles words
// SELECTOR-OPENED: ana-board reading=presence B6 batch 17: TC-R386 needs 64 squares and a 112px board read through this hook
// SELECTOR-OPENED: ana-strip-fill reading=presence B6 batch 17: TC-R386 needs the strip read through this hook to grow by 5px
// SELECTOR-OPENED: ana-keep-open reading=presence B6 batch 17: TC-R388 matches the box's words read through this hook
// SELECTOR-OPENED: ana-suggest-title reading=presence B6 batch 17: TC-R388 matches the offer's words read through this hook
// SELECTOR-OPENED: ana-suggest-try reading=presence B6 batch 17: TC-R388 needs Try it read through this hook, 44 tall
// SELECTOR-OPENED: ana-stop reading=nav B6 batch 17: clicked; on absence the click throws, asked stays false and TC-R389's first line is red
// SELECTOR-OPENED: ana-stop-yes reading=presence B6 batch 17: TC-R389 asked compares this button's exact words
// SELECTOR-OPENED: ana-stop-no reading=presence B6 batch 17: TC-R389 asked compares this button's exact words
// SELECTOR-OPENED: rev-ready reading=presence B6 batch 17: TC-R391 ready matches the banner's words read through this hook; the later absence read (opened) sits behind it
// SELECTOR-OPENED: rev-ready-open reading=nav B6 batch 17: clicked only once ready is true; on absence the click throws and opened stays false (TC-R391 red)
// CONTROL-RECORD: 3616e27a 2026-12-14 total=45 red=12 scope=trial:9134afd97e3f how=QA12 (batch 17, B6), the hook renamed AND the defect planted: ana-stop-ask renamed (ana-stop-asx) and Keep going made a no-op, so the ask stays up - TC-R389's Keep going line red on the ask's words (and the stop drive after it); the real tree 45/0 on trial c43eebae6bcb. The old line (hook only) was not re-run on this bundle before the stop
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=25 red=2 scope=trial:5a0db9c14bd4 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-waiting-board-plays-the-game-in-order-2026-12-01.json, break the-board-follows-the-last-group: the waiting board reads anaCur again, the group the pool finished last, so it jumps - red: TC-R390, TC-R392; the real code (bundle bbcd6f3334c9) 25 of 25 in the same run
// CONTROL-RECORD: 0b642105 2026-12-25 total=25 red=1 scope=env:CT_G230_GEOS=kunal761,trial:bff90e3c11e7 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/review-waiting-board-plays-the-game-in-order-2026-12-01.json, break the-board-follows-the-last-group: the waiting board reads anaCur again, the group the pool finished last, so it jumps - red: TC-R392; each of them passes on the code as it stands (45 of 45 in the checks' own run, k5)
// SELECTOR-OPENED: ana-stop-ask control=3616e27a QA12: the ask is read by its words (Stop review / Keep going buttons) as well as by this hook; the recorded control renamed the hook and left the ask up, and TC-R389 went red
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G230_GEOS||'kunal761,se').split(',');
const LBL={kunal761:'375x761',se:'320x568'};
const st=(b)=>b.page.evaluate(()=>{const q=s=>document.querySelector(s);const bd=q('[data-ct="ana-board"]');const f=q('[data-ct="ana-strip-fill"]');const sq=bd?[...bd.children]:[];
  return {on:!!q('[data-ct="ana-wait"]'),ply:bd?bd.dataset.ply:null,n:sq.length,occ:sq.map(x=>x.querySelector('img,svg,span')?1:0).join(''),bw:bd?Math.round(bd.getBoundingClientRect().width):0,
    fill:f?f.getBoundingClientRect().width:0,prog:(q('[data-ct="ana-progress"]')||{}).textContent||'',eng:(q('[data-ct="ana-engines"]')||{}).textContent||'',
    summary:!!q('[data-ct="rev-summary"]'),body:document.body.innerText};});
const pctOf=(t)=>{const m=String(t).match(/(\d+)%$/);return m?+m[1]:null;};
async function start(b){await b.page.locator('textarea').first().fill(R.PGN_OPERA);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:100});}
async function clearStore(b){await b.page.evaluate(()=>{try{localStorage.removeItem('ct_evalcache');localStorage.removeItem('ct_anapart');}catch(e){}});}
L.run(async()=>{
  for(const G of GEOS){const P=(LBL[G]||G)+' ';
    const b=await L.launch(L.geoOpts({geo:G,name:'230-wait-'+G,store:{ct_pool:'1'}}));
    await b.open();await b.tile('Review');await clearStore(b);
    // ── review 1: watch it, ask to stop, keep going, then stop ──
    await start(b);
    const seen=[];let s=null;const t0=Date.now();
    while(Date.now()-t0<60000){s=await st(b);if(s.on&&s.n===64)seen.push(s);if(s.on&&(pctOf(s.prog)||0)>=30)break;if(s.summary)break;await b.page.waitForTimeout(300);}
    const plies=new Set(seen.map(x=>x.ply)),occs=new Set(seen.map(x=>x.occ));
    L.say(seen.length>0&&seen.every(x=>x.n===64&&x.bw>=112),P+'TC-R386 DENOMINATOR the waiting screen paints an 8x8 board, at least 112px, its floor ('+(seen[0]?seen[0].bw:0)+'px, '+seen.length+' readings)',{n:seen.length});
    L.say(plies.size>=8&&occs.size>=8,P+'TC-R386 the board steps through the game: '+plies.size+' positions by data-ply, '+occs.size+' by the squares',{plies:[...plies]});
    const f0=seen.length?seen[0].fill:0,f1=seen.length?seen[seen.length-1].fill:0;
    L.say(f1>f0+5,P+'TC-R386 the progress strip grows ('+f0.toFixed(1)+' -> '+f1.toFixed(1)+'px)',{f0,f1});
    const last=seen[seen.length-1]||{prog:'',eng:'',body:''};
    const pm=String(last.prog).match(/^Analyzing move (\d+) of 17 · (\d+)%$/);   // RE-KEYED batch 18 RV62 (his answer B on question 267): the line counts the game's 17 moves; it counted its 33 half-moves
    const pFirst=seen.map(x=>pctOf(x.prog)).find(x=>x!=null);
    L.say(!!pm&&(pctOf(last.prog)>(pFirst||0)),P+'TC-R387 the line reads "Analyzing move K of 17 · P%" and rises: "'+last.prog+'" (first '+pFirst+'%)',{prog:last.prog});
    L.say(/^Quick review · (about 10 seconds in all|less than a minute left|about \d+ minutes? left)$/.test(last.eng),P+'TC-R387 the time line names the level and a real time: "'+last.eng+'"',{eng:last.eng});
    L.say(seen.length>0&&seen.every(x=>!/few seconds/i.test(x.body)),P+'TC-R387 "a few seconds" is nowhere on the waiting screen');
    const box=await b.page.evaluate(()=>{const k=document.querySelector('[data-ct="ana-keep-open"]');const t=document.querySelector('[data-ct="ana-suggest-title"]');const tr=document.querySelector('[data-ct="ana-suggest-try"]');
      return {keep:k?k.innerText:'',sug:t?t.textContent:'',tryH:tr?tr.getBoundingClientRect().height:0,tryT:tr?tr.textContent:''};});
    /* RE-KEYED [batch 18 RV87, his question 322 answer A, the board at full width]: the box is one sentence, read whole; it was 'Keep the app open' over 'The review waits where it stopped if you leave.' */
    L.say(box.keep.replace(/\s+/g,' ').trim()==='Keep the app open or the review waits.',P+'TC-R388 the box says to keep the app open and why: "'+box.keep+'"',{keep:box.keep});
    /* RE-KEYED [batch 18 PZ16, his question 270 answer A, one daily goal]: the line says Home's own count, 'Today 0 of 3: 3 to go'; it read "Today's puzzle: 1 of 5" */
    L.say(/^Today [0-3] of 3: ([1-3] to go|lesson left|all done)$/.test(box.sug)&&box.tryT==='Try it'&&box.tryH>=44,P+'TC-R388 today\'s puzzle is offered: "'+box.sug+'", Try it '+box.tryH+'px',box);
    // Stop is reached by scrolling the nearest finger-scrollable ancestor, then it must sit above the tab bar
    const reach=await b.page.evaluate(async()=>{const el=document.querySelector('[data-ct="ana-stop"]');if(!el)return {ok:false,why:'no stop'};let a=el.parentElement;
      while(a&&a!==document.body){const cs=getComputedStyle(a);if(/(auto|scroll)/.test(cs.overflowY)&&a.scrollHeight>a.clientHeight)break;a=a.parentElement;}
      const tb=document.querySelector('[data-ct="tabbar"]');const lim=tb?tb.getBoundingClientRect().top:innerHeight;
      const r0=el.getBoundingClientRect();if(r0.bottom<=lim&&r0.top>=0)return {ok:true,scrolled:false,bottom:r0.bottom,lim};
      if(!a||a===document.body)return {ok:false,why:'below the fold with no scroller',bottom:r0.bottom,lim};
      a.scrollTop=a.scrollHeight;await new Promise(r=>setTimeout(r,250));const r1=el.getBoundingClientRect();return {ok:r1.bottom<=lim&&r1.top>=0,scrolled:true,bottom:r1.bottom,lim};});
    L.say(reach.ok,P+'TC-R388 Stop is on screen above the tab bar'+(reach.scrolled?' after scrolling the page':'')+' (bottom '+Math.round(reach.bottom||0)+', tab bar '+Math.round(reach.lim||0)+')',reach);
    let asked=false,kept=false,stopped=false,noSum=false,pBefore=null,pAfter=null,partN=0,partFrac=0;
    try{
      await b.page.locator('[data-ct="ana-stop"]').click();await b.page.waitForTimeout(250);
      asked=await b.page.evaluate(()=>{const y=document.querySelector('[data-ct="ana-stop-yes"]'),n=document.querySelector('[data-ct="ana-stop-no"]');return !!(y&&n&&y.textContent==='Stop review'&&n.textContent==='Keep going'&&document.querySelector('[data-ct="ana-wait"]'));});
      await b.page.locator('[data-ct="ana-stop-no"]').click();pBefore=pctOf((await st(b)).prog);
      const tk=Date.now();while(Date.now()-tk<15000){const x=await st(b);if(!x.on)break;pAfter=pctOf(x.prog);if(pAfter>pBefore&&pAfter>=35)break;await b.page.waitForTimeout(300);}
      /* QA12 (batch 17, B6; jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29): "the ask has closed" read the hook
         ONLY (!count of ana-stop-ask), so a build that renamed the hook and left the ask up passed it. It now reads the ask by its WORDS - no button
         on screen says Stop review or Keep going - with the hook kept as a second, not the only, witness. */
      const askUp=await b.page.evaluate(()=>!!document.querySelector('[data-ct="ana-stop-ask"]')||[...document.querySelectorAll('button')].some(x=>{const t=(x.innerText||'').trim();const r=x.getBoundingClientRect();return (t==='Stop review'||t==='Keep going')&&r.width>0&&r.height>0;}));
      kept=(await st(b)).on&&pAfter>pBefore&&!askUp;
      await b.page.locator('[data-ct="ana-stop"]').click();await b.page.waitForTimeout(200);
      const ts=Date.now();await b.page.locator('[data-ct="ana-stop-yes"]').click();
      try{await b.page.getByText(/^⚡ Analyze [Gg]ame$/).first().waitFor({state:'visible',timeout:1000});stopped=!(await st(b)).on&&Date.now()-ts<=1500;}catch(e){stopped=false;}
      await b.page.waitForTimeout(4000);noSum=!(await st(b)).summary&&!(await st(b)).on;
      const pp=await b.page.evaluate(()=>{try{const a=JSON.parse(localStorage.getItem('ct_anapart')||'{}');const k=Object.keys(a);return k.length?Object.keys(a[k[0]].r||{}).length:0;}catch(e){return -1;}});
      partN=pp;partFrac=pp/34;
    }catch(e){L.note(P+'stop drive: '+String(e).slice(0,160));}
    L.say(asked,P+'TC-R389 Stop asks once: "Stop review" and "Keep going", the review still on screen');
    L.say(kept,P+'TC-R389 Keep going leaves the review running ('+pBefore+'% -> '+pAfter+'%)',{pBefore,pAfter});
    L.say(stopped,P+'TC-R389 Stop review goes straight back to the games list');
    L.say(noSum,P+'TC-R389 and no review summary arrives after it (4s later)');
    L.say(partN>=8,P+'TC-R390 the moves checked are kept: '+partN+' of 34 positions in ct_anapart',{partN});
    // ── the same review again: it picks up where it stopped ──
    let first=null,done2=false;
    try{await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:50});const tr=Date.now();
      while(Date.now()-tr<30000){const x=await st(b);const p=pctOf(x.prog);if(x.on&&p!=null&&p>0){first=p;break;}if(x.summary)break;await b.page.waitForTimeout(100);}
      await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});done2=true;}catch(e){L.note(P+'resume drive: '+String(e).slice(0,160));}
    /* KEYED to batch 18 RV52 (found red once in RV87's round, 24 Dec 2026: 32 against 35): the first pass has nine tenths of the bar (REV_FIRST_SHARE), so 12 of 34 positions kept start it at 32 per
       cent, not at 35. The line passed only when one more position was done before the first reading. */
    L.say(first!=null&&partN>=8&&first>=Math.floor(partFrac*0.9*100)-1,P+'TC-R390 started again it picks up there: first reading '+first+'%, where the '+partN+' kept positions stand at '+Math.round(partFrac*0.9*100)+'% of the bar',{first,partFrac});
    L.say(done2,P+'TC-R390 and the resumed review finishes (its summary is reached)');
    // ── review 2: leave for Puzzles; the banner says it is ready there ──
    let away=false,ready=false,opened=false,rtxt='';
    try{await b.tapText(/Back to games/,{wait:400});}catch(e){try{await b.page.locator('[data-ct="rev-back"]').first().click();}catch(_){}}
    await clearStore(b);
    try{await start(b);const ta=Date.now();while(Date.now()-ta<30000){const x=await st(b);if(x.on&&(pctOf(x.prog)||0)>=1)break;await b.page.waitForTimeout(200);}
      away=(await st(b)).on;await b.tab('Puzzles');
      const tw=Date.now();while(Date.now()-tw<180000){if(await b.page.locator('[data-ct="rev-ready"]').count())break;await b.page.waitForTimeout(400);}
      const onPz=await b.page.evaluate(()=>!document.querySelector('[data-ct="ana-wait"]')&&/\d+ of \d+ ranks reached/.test(document.body.innerText));   /* PZ16: Puzzles is known by its rank line (it was 'Puzzle goal') */
      rtxt=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-ready"]');return e?e.innerText:'';});ready=onPz&&/^Your review is ready/.test(rtxt);
      if(ready){await b.page.locator('[data-ct="rev-ready-open"]').click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:5000});opened=!(await b.page.locator('[data-ct="rev-ready"]').count());}
    }catch(e){L.note(P+'away drive: '+String(e).slice(0,160));}
    L.say(away,P+'TC-R391 DENOMINATOR a fresh review was running when he left for Puzzles');
    L.say(ready,P+'TC-R391 on Puzzles the banner says "Your review is ready": "'+rtxt.replace(/\n/g,' / ')+'"',{rtxt});
    L.say(opened,P+'TC-R391 its Open goes to the finished review, and the banner is gone');
    L.say(b.errs.length===0,P+'TC-R386 zero app errors',b.errs.slice(0,3));
    await b.close();
  }
  // ── TC-R392 [#554, his recording of 1:09pm Fri 27 Nov; jobs/review-waiting-board-plays-the-game-in-order-2026-12-01]: with the worker POOL
  // (three workers, as a phone with cores has; the block above runs one, where groups finish in order anyway) the waiting board plays the
  // game from move 1 IN ORDER - every change of data-ply is one ply forward - and it moves through the game rather than sitting still.
  if(!process.env.CT_G230_GEOS||process.env.CT_G230_GEOS.split(',').includes('kunal761')){const P='375x761 pool 3: ';
    const b=await L.launch({geo:'kunal761',name:'230-order',store:{ct_pool:'3'}});await b.open();await b.tile('Review');await clearStore(b);await start(b);
    const seq=[];const t0=Date.now();let done=false;
    while(Date.now()-t0<45000){const x=await b.page.evaluate(()=>{const bd=document.querySelector('[data-ct="ana-board"]');return {ply:bd?+bd.dataset.ply:null,sum:!!document.querySelector('[data-ct="rev-summary"]')};});
      if(x.sum){done=true;break;}if(x.ply!=null&&(!seq.length||seq[seq.length-1]!==x.ply))seq.push(x.ply);await b.page.waitForTimeout(120);}
    const steps=seq.slice(1).map((v,i)=>v-seq[i]);
    L.say(seq.length>=6,P+'TC-R392 DENOMINATOR the waiting board was read changing at least 6 times before the review ended ('+seq.length+' positions: '+seq.slice(0,40).join(',')+')',{seq});
    L.say(seq.length>0&&seq[0]<=1,P+'TC-R392 it starts at the game\'s first move (first position read: '+seq[0]+')',{first:seq[0]});
    L.say(seq.length>=2&&steps.every(d=>d===1),P+'TC-R392 every change is one move forward, in order - no jump between the parts being checked (steps: '+[...new Set(steps)].join(',')+')',{steps});
    L.say(b.errs.length===0,P+'TC-R392 zero app errors',b.errs.slice(0,3));
    await b.close();}
},'230-review-waiting-screen');
