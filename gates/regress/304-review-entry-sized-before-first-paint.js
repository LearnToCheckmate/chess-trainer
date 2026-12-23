'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; the waiting screen and the
// review it ends in are what is read, not the engine's numbers.
// gates/regress/304-review-entry-sized-before-first-paint.js - REVIEW'S BOARD IS SIZED BEFORE ITS FIRST PAINT: ENTERING REVIEW NEVER PAINTS
// A FRAME OF THE PAGE OVER THE SCREEN. TC-R547a..c.
//
// WHY [#554 B3 item 103; jobs/review-entry-paints-two-frames-before-its-fit-loop-shrinks-the-board-2026-11-24]: the fit loop trims Review's
// board from an animation-frame tick AFTER paint, so on short phones the first Review frames painted the board too big and the page over
// the screen: #553 measured 375 -> 357 -> 341 at 375x679 (over 20, then 2) and one frame over 45 at 320x568. #554 re-measured it on gate 15's
// walk (trial 04f454662912): RVW-1 and PLY-4 over 20 for 49-78ms at 375x679, over 45 for 10-27ms at 320x568. The fix (chess.jsx, search
// 'REVIEW'S BOARD IS SIZED BEFORE ITS FIRST PAINT') takes the loop's own step in synchronous layout-effect passes on the commit where the
// Review fit screen turns on.
// WHAT IT READS: the bundle under test (CT_APP), at 375x679 (kunal), 320x568 (se) and kunal761, with a requestAnimationFrame recorder of the
// page's overflow (gate 15's rule: the bottom-most in-flow box under #root, four levels deep, against innerHeight) and the widest 8-column
// board, on every frame from the tap that starts the review to two seconds after the moves view opens.
//  ROUTE L: Learn -> Openings, lesson 1, demo paused and played to its end, 'Analyze this line'. RE-KEYED [#557 batch 18 B11, LS19, his pick on question 267,
//  23 Dec 2026]: it opens the analysis board at once (no waiting screen, no summary, no Start review; gate 489), so this route reads the lesson's board giving way to
//  that one - at 320 too now, where the button is a row of the lesson's More sheet (drive/lesson tapAnalyze).
//  ROUTE P: a game against the computer four plies in (drive/play cpu-4ply), More, Analyze (moves-analyze) - gallery step PLY-4's route -
//  then the same summary and Start review.
//  TC-R547a DENOMINATOR the recorder ran across the whole route and saw the moves view (strip-row) and a board in it.
//  TC-R547b no recorded frame of the route has the page over the screen by more than half a pixel (the largest is printed).
//  TC-R547c once the moves view's board is first painted it does not change width (no 375 -> 357 -> 341 sequence).
// KNOW ITS LIMIT: headless Chromium; one entry route (the gallery's straight import is gate 15's walk, which notes every transient).
// CONTROL-RECORD: f03f0be7 2026-12-01 total=21 red=3 scope=trial:04f454662912 how=#554 B3 item 103: the head before the fix (90ec2ca8's chess.jsx, the fit loop alone, trimming after paint) - TC-R547b red at kunal route L (over 20 then 2, 375.03 -> 357.03), kunal route P (the same) and se route P (over 45); every TC-R547a/c and kunal761 line green; the fix 21/0 on trial 60865ff9f61f
const L=require('../lib');const RV=require('../drive/review');const LS=require('../drive/lesson');const P=require('../drive/play');
const GEOS=(process.env.CT_G304_GEOS||'kunal,se,kunal761').split(',');
const RECF=()=>{window.__g304=[];const t0=performance.now();let on=true;window.__g304Stop=()=>{on=false;};
  const f=()=>{const root=document.getElementById('root');let bottom=0;
    const walk=(el,depth)=>{for(const c of el.children){const st=getComputedStyle(c);if(st.position==='fixed'||st.position==='absolute')continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.max(bottom,r.bottom);if(depth<4)walk(c,depth+1);}};
    if(root)walk(root,0);const over=Math.round((bottom-innerHeight)*10)/10;
    const gs=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));const g=gs.sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
    const w=g?Math.round(g.getBoundingClientRect().width*100)/100:null;
    const mv=[...document.querySelectorAll('[data-ct="strip-row"]')].some(e=>e.getBoundingClientRect().height>0)&&!document.querySelector('[data-ct="rev-summary"]');
    const aw=!!document.querySelector('[data-ct="ana-wait"]');
    const last=window.__g304[window.__g304.length-1];if(!last||last.over!==over||last.w!==w||last.mv!==mv||last.aw!==aw)window.__g304.push({t:Math.round(performance.now()-t0),over,w,mv,aw});
    if(on)requestAnimationFrame(f);};requestAnimationFrame(f);};
async function routeL(b){await b.home();await LS.openLesson(b,'Openings',0);await LS.startDemoPaused(b);await LS.toEnd(b);
  await b.page.evaluate(RECF);await LS.tapAnalyze(b);return null;}
async function routeP(b){await P.states['cpu-4ply'](b);await b.settle(400);await b.page.evaluate(RECF);
  try{await P.tapBtn(b,/^More$/,600);}catch(e){}await b.tapCt('moves-analyze',2500);return null;}
L.run(async()=>{
  const ROUTES=(process.env.CT_G304_ROUTES||'L,P').split(',');   // L, P: one route at a time makes a short run
  for(const gn of GEOS)for(const [rn,route] of [['L (a lesson line)',routeL],['P (a game against the computer)',routeP]].filter(r=>ROUTES.includes(r[0][0]))){
    const T=gn+' route '+rn.split(' ')[0]+': ';
    const b=await L.launch({geo:gn,name:'g304-'+gn+'-'+rn[0],store:{ct_pool:'3'}});await b.open();
    if(gn===GEOS[0]&&rn[0]==='L')L.note('bundle on the page: '+(await b.stamp()));
    let rec=null,err=null,skip=null;
    try{skip=await route(b);
      if(!skip){if(rn[0]==='P'){await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(600);await RV.startReview(b);}
        else await b.page.locator('[data-ct="strip-row"]').first().waitFor({state:'visible',timeout:15000});
        await b.page.waitForTimeout(2000);
        rec=await b.page.evaluate(()=>{window.__g304Stop();return window.__g304;});}}catch(e){err=String(e.message||e).slice(0,160);}
    if(skip){L.note(T+'NOT RUN: the lesson\'s icon row draws no Analyze button at this width ('+skip+'), so route L does not exist here; route P covers it');await b.close();continue;}
    const mvAt=rec?rec.findIndex(x=>x.mv&&x.w!=null):-1;
    L.say(!err&&!!rec&&rec.length>0&&mvAt>=0,T+'TC-R547a DENOMINATOR the recorder ran from the tap to the moves view ('+(rec?rec.length:0)+' changes recorded, moves view '+(mvAt>=0?'at '+rec[mvAt].t+'ms':'never')+')',{err});
    const overs=rec?rec.filter(x=>x.over>0.5):[];const peak=rec?Math.max(0,...rec.map(x=>x.over)):null;
    L.say(!!rec&&overs.length===0,T+'TC-R547b no frame of the route has the page over the screen (largest over '+peak+'px; '+overs.length+' change(s) over)',overs.slice(0,4));
    const mvW=mvAt>=0?[...new Set(rec.slice(mvAt).filter(x=>x.mv&&x.w!=null).map(x=>x.w))]:[];
    L.say(mvAt>=0&&mvW.length===1,T+'TC-R547c the moves view\'s board is painted at one width from its first frame ('+mvW.join(' -> ')+')',mvW);
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'304-review-entry-sized-before-first-paint');
