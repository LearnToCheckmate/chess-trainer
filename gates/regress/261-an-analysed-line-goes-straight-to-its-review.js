'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: its first Analyze runs a fresh analysis whose waiting screen it asserts (the second takes the cache).
// gates/regress/261-an-analysed-line-goes-straight-to-its-review.js - A LINE OR GAME WHOSE ANALYSIS IS ALREADY CACHED OPENS ITS REVIEW WITH NO
// WAITING SCREEN AND NO OTHER BOARD IN BETWEEN, ON ANY FRAME. TC-R484..TC-R486 (US-R254).
//
// WHY [#554 B2, jobs/re-analysing-an-already-analysed-line-flashes-the-wait-screen-before-the-review-2026-11-25; amber flags/amber-554-cached-
// review-no-wait-screen]: Review raised its analysis-wait screen for every import, so a line or game whose engine output was already cached
// painted the waiting board (240/238 at 375x679, 320 at 375x761, 359 at 375x812) for 100 to 700 ms and then the review's own board: the board
// changed size twice on a real path. The fix (chess.jsx importGame, _cachedNow and meta.switchTo): a cached import raises no waiting screen,
// and 'Analyze this line' switches to Review together with the finished review, so neither the waiting board nor the Review landing paints
// in between.
// WHAT IT READS: the bundle under test (CT_APP), at 375x679 (kunal), 375x761 (kunal761) and 375x812, with a requestAnimationFrame recorder
// of the widest 8-column grid, the ana-wait element, the review summary and the first 70 characters of the screen's text on every frame.
//  ROUTE L (the job's): Learn -> Openings, lesson 1, demo paused and played to its end, 'Analyze this line' (moves-analyze until item 116; now lesson-row-analyze, see tapAnalyzeLine); Home; the same
//  lesson to its end again; 'Analyze this line' again - the line is now cached.
//  ROUTE G: a game stored under cc:kunal2023 (game 1 of gates/fixtures/kunal/kunal-40.pgn) with its recorded engine output seeded, opened
//  from the games list (the cache path).
//  TC-R484 DENOMINATOR the first analysis of the line painted the waiting screen (it was not cached) and the second took the cache path; the
//          stored game took the cache path. Then from the second tap until the review summary, no frame paints ana-wait (route L), nor from
//          the games-list tap (route G).
//  TC-R485 route L: every frame from the tap until the review is the LESSON - its board at the width it had at the tap and its own text -
//          so no Review landing and no other board paints in between.
//  TC-R486 route G: every frame from the tap until the review still shows the games list (a game row on screen) - no waiting board.
// KNOW ITS LIMIT: the review's own fit-loop steps after it paints (375 -> 357 -> 341 at 375x679) are not read here; they are
// jobs/review-entry-paints-two-frames-before-its-fit-loop-shrinks-the-board-2026-11-24.
// ON THE FIX: 25 pass, 0 fail on trial 22e93713aaa9 (B2 worktree, importGame _cachedNow + meta.switchTo), 1 Dec 2026: the cached line and
// the cached game each opened their review with the lesson (or the games list) on screen until the review's own frame.
// CONTROL-RECORD: 960cbda8 2026-12-01 total=25 red=12 scope=trial:2657a0e44de7 how=#554 B2 the lead head before the fix: TC-R484 (both routes) and TC-R485/TC-R486 red at 375x679, 375x761 and 375x812 - the waiting board 238/320/359 painted 2 frames between the tap and the review on each route
// CONTROL-RECORD: 3aa02d5a 2026-12-01 total=25 red=12 scope=trial:06d4037fc9cd how=#554 item 97 re-key (seat B5, tapAnalyzeLine): 3aa02d5a's tree with the pairs break a-cached-import-raises-the-wait-screen (the cached test always no) - TC-R484/R485 route L and TC-R484/R486 route G red at 375x679, 375x761 and 375x812, so the re-keyed route L still reddens; the same tree unbroken 25/0 (trial 6a89b75c0752, and ed2d9a4463cd)
// SELECTOR-OPENED: lesson-sheet-analyze reading=nav B6 batch 17: tapped from the lesson's More sheet; on absence tapCt throws and the route's lines are red
const L=require('../lib');const RV=require('../drive/review');const LS=require('../drive/lesson');
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8');
const RECJ=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
const G=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s))[0];
const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const GEOS=(process.env.CT_G261_GEOS||'kunal,kunal761,812').split(',').map(g=>g==='812'?['375x812',{w:375,h:812,safe:'',label:'375x812'}]:[L.GEOS[g].w+'x'+L.GEOS[g].h,g]);
const RECF=()=>{window.__g261=[];const t0=performance.now();let on=true;window.__g261Stop=()=>{on=false;};
  const f=()=>{const gs=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));const g=gs.sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
    const w=g?Math.round(g.getBoundingClientRect().width*100)/100:null;const aw=!!document.querySelector('[data-ct="ana-wait"]');const rs=!!document.querySelector('[data-ct="rev-summary"]');
    const gl=[...document.querySelectorAll('[data-ct="game-row"]')].filter(e=>{const r=e.getBoundingClientRect();return r.height>0&&r.bottom>0&&r.top<innerHeight;}).length;
    const tx=(document.getElementById('root').innerText||'').replace(/\s+/g,' ').slice(0,70);
    const last=window.__g261[window.__g261.length-1];if(!last||last.w!==w||last.aw!==aw||last.rs!==rs||last.gl!==gl||last.tx!==tx)window.__g261.push({t:Math.round(performance.now()-t0),w,aw,rs,gl,tx});if(on)requestAnimationFrame(f);};requestAnimationFrame(f);};
const untilReview=(rec)=>{const i=rec.findIndex(x=>x.rs);return i<0?rec:rec.slice(0,i);};
const eng=(b)=>b.page.evaluate(()=>window.__ctReview&&window.__ctReview.engine&&window.__ctReview.engine.path);
// #554 item 97 re-key (seat B5): since item 116 (Q28) the lesson's 'Analyze this line' is the foot row's icon (lesson-row-analyze)
// on these phones, or a row in the lesson's ⋯ sheet (lesson-sheet-analyze) where the row has no room; moves-analyze is no longer in a
// lesson. The tap goes to whichever the screen shows, and a screen with none of them throws, so the DENOMINATOR line goes red.
async function tapAnalyzeLine(b){
  for(const ct of ['lesson-row-analyze','moves-analyze']){const l=b.page.locator('[data-ct="'+ct+'"]').last();if(await l.isVisible().catch(()=>false)){await b.tapCt(ct);return ct;}}
  const more=b.page.locator('button[aria-label^="More for th"]').last();if(await more.isVisible().catch(()=>false)){await more.click();await b.settle(400);await b.tapCt('lesson-sheet-analyze');return 'lesson-sheet-analyze';}
  throw new Error('no Analyze this line control on the lesson screen');}
async function lineTap(b){await b.home();await LS.openLesson(b,'Openings',0);await LS.startDemoPaused(b);await LS.toEnd(b);
  const tx0=await b.page.evaluate(()=>(document.getElementById('root').innerText||'').replace(/\s+/g,' ').slice(0,70));const bd=await b.board();
  await b.page.evaluate(RECF);await tapAnalyzeLine(b);
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(600);
  const rec=await b.page.evaluate(()=>{window.__g261Stop();return window.__g261;});return {rec,tx0,w0:bd?Math.round(bd.w*100)/100:null,path:await eng(b)};}
L.run(async()=>{
  for(const [gn,geo] of GEOS){
    // ROUTE L
    {const b=await L.launch({geo:L.geoKey(geo),name:'g261l-'+gn,store:{ct_pool:'3'}});await b.open();
      let r1=null,r2=null,err=null;try{r1=await lineTap(b);r2=await lineTap(b);}catch(e){err=String(e.message||e).slice(0,160);}
      L.say(!err&&!!r1&&!!r2&&r1.rec.some(x=>x.aw)&&r1.path!=='cache'&&r2.path==='cache',gn+': TC-R484 DENOMINATOR route L: the first Analyze this line painted the waiting screen ('+(r1&&r1.path)+'), the second took the cache path ('+(r2&&r2.path)+')',{err,p1:r1&&r1.path,p2:r2&&r2.path});
      const pre=r2?untilReview(r2.rec):[];
      L.say(!!r2&&r2.rec.some(x=>x.rs)&&!pre.some(x=>x.aw)&&!r2.rec.some(x=>x.aw),gn+': TC-R484 route L: no frame from the second tap to the review paints the waiting screen ('+(r2?r2.rec.filter(x=>x.aw).length:'-')+' frame(s) did)',r2&&r2.rec.filter(x=>x.aw).map(x=>x.t+'ms w'+x.w));
      const off=pre.filter(x=>!(x.w!=null&&r2&&Math.abs(x.w-r2.w0)<0.6&&x.tx===r2.tx0));
      L.say(!!r2&&pre.length>0&&off.length===0,gn+': TC-R485 route L: every frame before the review is the lesson (board '+(r2&&r2.w0)+', its own text) - '+off.length+' frame(s) of '+pre.length+' were not',off.map(x=>x.t+'ms w'+x.w+' "'+x.tx.slice(0,30)+'"'));
      L.say(b.errs.length===0,gn+': TC-R484 route L zero app errors',b.errs.slice(0,3));await b.close();}
    // ROUTE G
    {const fx=RECJ.games[tag(G,'Link')];
      const b=await L.launch({geo:L.geoKey(geo),name:'g261g-'+gn,store:{ct_pool:'3',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':[{src:'cc',acct:'kunal2023',pgn:G,white:tag(G,'White'),black:tag(G,'Black'),wr:'win',tc:'blitz',date:Date.now()-3600000}]}}});
      await b.open();await b.tile('Review');await b.settle(800);let rec=[],p=null,err=null;
      try{await RV.toList(b);await b.settle(400);
        await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[fx.key,fx.entry]);
        const rows=b.page.locator('[data-ct="game-row"]');await rows.nth(0).scrollIntoViewIfNeeded();await b.page.evaluate(RECF);await rows.nth(0).click();
        await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(600);
        rec=await b.page.evaluate(()=>{window.__g261Stop();return window.__g261;});p=await eng(b);}catch(e){err=String(e.message||e).slice(0,160);}
      const pre=untilReview(rec);
      L.say(!err&&p==='cache'&&rec.some(x=>x.rs),gn+': TC-R484 DENOMINATOR route G: the stored game opened from the games list took the cache path ('+p+')',{err,p});
      L.say(rec.some(x=>x.rs)&&!rec.some(x=>x.aw),gn+': TC-R484 route G: no frame from the tap to the review paints the waiting screen ('+rec.filter(x=>x.aw).length+' did)',rec.filter(x=>x.aw).map(x=>x.t+'ms w'+x.w));
      const off=pre.filter(x=>!(x.gl>=1&&x.w==null));
      L.say(pre.length>0&&off.length===0,gn+': TC-R486 route G: every frame before the review still shows the games list and no board - '+off.length+' of '+pre.length+' did not',off.map(x=>x.t+'ms w'+x.w+' gl'+x.gl));
      L.say(b.errs.length===0,gn+': TC-R484 route G zero app errors',b.errs.slice(0,3));await b.close();}
  }
},'261-an-analysed-line-goes-straight-to-its-review');
