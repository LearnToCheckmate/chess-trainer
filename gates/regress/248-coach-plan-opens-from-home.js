'use strict';
// gates/regress/248-coach-plan-opens-from-home.js - THE COACH'S PLAN OPENS FROM HOME BY A TAP. US-R258 / TC-R451.
//
// WHY [#553 B3, jobs/the-mastery-plan-sheet-cannot-be-opened-since-the-home-coach-card-stopped-rendering-2026-11-25; Kunal's q28 pick A
// (run-answers orchestrator-B14-DESK-ANSWERS-Q25-Q28-Q29-2026-11-25): "open the Mastery plan from the slim coach line on Home"]: the plan
// sheet (Your coach - Today's plan, the training rows, the Mastery plan with its Run rows) opened only through setCoachOpen(true), and both
// calls sat inside the Home coach CARD that nothing has rendered since #314 (2026-09-06), so no player could open it. The slim coach line
// that replaced the card now opens it (amber flags/amber-553-coach-line-opens-the-plan).
// WHAT IT READS: the bundle under test (CT_APP), a fresh store (not Pro, no free preview used, one lesson on his Mastery slate), at kunal761, 320x568 (se) and 375x679
// (kunal). The line is found by WHAT IT SAYS ('\u{1F393} ... open'), the sheet by its words ('Your coach' and "Today's plan") and the Run
// rows by their text, never by a hook this build added (CLAUDE.md, #432), so the tree before is read the same way. The tap is a player's:
// the line scrolled into Home's own scroller, its rect re-read, elementFromPoint at the tap point IS the line, then a mouse click there.
//  (1) PRECONDITION the coach line is on Home and the tap point is the line.
//  (2) after the tap the plan sheet is up: 'Your coach' and "Today's plan" are on screen, over Home.
//  (3) the sheet's Mastery plan row opens by a tap (it is folded).
//  (4) its Run rows are REACHABLE: at least one 'Run' button, and the first one, scrolled into view by the sheet's own scroller (a box with
//      overflow-y auto that actually moves it), is on screen and is the element at its centre.
//  (5) zero app errors.
// KNOW ITS LIMIT: the Pro path and the last-free-preview path (the upgrade message) are not driven; the streak-at-risk line (which
// dismisses) is not seeded.
// CONTROL-RECORD: f411047c 2026-11-25 total=19 red=12 scope=trial:e6d0152cfb26 how=#553 B3 THE SUBJECT REMOVED: the coach line's tap handler removed (it only dismisses an at-risk streak) - at all three geometries the sheet, the Mastery plan row, the Run denominator and the reachable Run line red (4 x 3); 19/0 with it (trial 59fa96395060)
// CONTROL-RECORD: f411047c 2026-11-25 total=19 red=12 scope=trial:fd0ec4f8c336 how=#553 B3 the tree before (13e6b5a7's app: the line goes straight to the suggested lesson) - the same 12 red
// CONTROL-RECORD: a685175e 2026-12-08 total=19 red=12 scope=trial:9a3662a1f61d how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/the-mastery-plan-sheet-cannot-be-opened-since-the-home-coach-card-stopped-rendering-2026-11-25.json, run at base 15c04624; the real tree bundle 75ae11d6c2e3 passed every checked line): break the-coach-line-tap-does-nothing, the coach line's tap handler is removed (it only dismisses an at-risk streak), so nothing opens the plan sheet - the state since #314 - red: TC-R451
// CONTROL-RECORD: a685175e 2026-12-08 total=19 red=6 scope=trial:68be5501524d how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/the-mastery-plan-sheet-cannot-be-opened-since-the-home-coach-card-stopped-rendering-2026-11-25.json, run at base 15c04624; the real tree bundle 75ae11d6c2e3 passed every checked line): break the-mastery-row-does-not-unfold, the sheet opens but its Mastery plan row's tap does nothing, so the Run rows never appear - red: TC-R451
// CONTROL-RECORD: a685175e 2026-12-08 total=19 red=12 scope=trial:fcae9ba7bad4 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/the-mastery-plan-sheet-cannot-be-opened-since-the-home-coach-card-stopped-rendering-2026-11-25.json, run at base 15c04624; the real tree bundle 75ae11d6c2e3 passed every checked line): break the-plan-sheet-sits-under-home, the plan sheet is mounted but under Home's full-screen layer (z-index 300, not 540) - red: TC-R451
const L=require('../lib');const H=require('../drive/home');
const LINE=/^\u{1F393} .* open$/u;
// THE SLATE IS SEEDED: a Run button belongs to a lesson on his Mastery slate (ct_coachtargets), and a fresh store's slate is empty ('Empty:
// pick a lesson below'), so the store carries one lesson he has picked before. Not learned and not done today, so its row shows Run.
const SLATE=['Italian Game'],OPENED={'Italian Game':{}};   // HM22 (batch 18, B8): opened on this phone before, so its button reads Practice (Learn, on a lesson never opened, is gate 579's)
L.run(async()=>{
  for(const geo of ['kunal761','se','kunal']){
    const tag='TC-R451 '+geo;const b=await L.launch(L.geoOpts({geo,name:'g248-'+geo,store:{ct_coachtargets:SLATE,ct_lessonplace:OPENED}}));
    let ok=true;try{await b.open();await b.settle(1000);await H.fresh(b);}catch(e){ok=false;L.note(tag+' did not reach Home: '+String(e.message||e).slice(0,140));}
    // (1) the line, scrolled into Home's scroller, hit-tested at its centre
    const hit=ok?await b.page.evaluate((src)=>{const re=new RegExp(src,'u');const el=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1)
        /* RE-KEYED batch 18 (LS27): where Home has no room for the line (320x568) his picture in the foot row is the button, and it opens the same plan */||[...document.querySelectorAll('[data-ct="home-coach-door"]')].find(x=>x.getBoundingClientRect().width>1);
      if(!el)return {found:false};el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const at=document.elementFromPoint(x,y);
      return {found:true,x,y,h:Math.round(r.height*10)/10,top:Math.round(r.top*10)/10,onTop:!!at&&(el===at||el.contains(at)),inView:y>0&&y<innerHeight};},LINE.source):{found:false};
    L.say(hit.found&&hit.onTop&&hit.inView,tag+' PRECONDITION the coach line is on Home and the tap point is the line (top '+hit.top+', height '+hit.h+')',hit);
    if(hit.found&&hit.onTop){await b.page.mouse.click(hit.x,hit.y);await b.settle(1500);}
    // (2) the sheet
    const sh=await b.page.evaluate(()=>{const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;};
      const leaf=(re)=>[...document.querySelectorAll('div,span')].find(e=>(typeof __ctLeaf==='function'?__ctLeaf(e):e.children.length===0)&&re.test((e.textContent||'').trim())&&vis(e));
      const yc=leaf(/^Your coach$/),tp=leaf(/^Today's plan$/);let over=false;
      if(yc){let s=yc;while(s&&getComputedStyle(s).position!=='fixed')s=s.parentElement;over=!!s&&(parseInt(getComputedStyle(s).zIndex,10)||0)>500;}
      return {yourCoach:!!yc,todaysPlan:!!tp,over};});
    L.say(sh.yourCoach&&sh.todaysPlan&&sh.over,tag+' the tap opens the coach\'s plan sheet over Home (Your coach '+sh.yourCoach+', Today\'s plan '+sh.todaysPlan+', a fixed layer above Home '+sh.over+')',sh);
    // (3) the Mastery plan is a folded row on the sheet ('\u{1F4CB} MASTERY PLAN \u00b7 TIER n ... \u203a'): opened by a player's tap, like the line
    const mp=await b.page.evaluate(()=>{const el=[...document.querySelectorAll('button')].find(x=>/MASTERY PLAN/i.test(x.innerText||'')&&x.getBoundingClientRect().width>1);if(!el)return {found:false};
      el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const at=document.elementFromPoint(x,y);return {found:true,x,y,onTop:!!at&&(el===at||el.contains(at))};});
    L.say(mp.found&&mp.onTop,tag+' PRECONDITION the sheet shows the Mastery plan row and the tap point is that row',mp);
    if(mp.found&&mp.onTop){await b.page.mouse.click(mp.x,mp.y);await b.settle(900);}
    // (4) a Run row reachable by the sheet's own scroller
    const run=await b.page.evaluate(async()=>{const btn=[...document.querySelectorAll('button')].filter(x=>/(^|\s)Practice$/.test((x.innerText||'').trim()));if(!btn.length)return {n:0};
      const el=btn[0];let sc=el.parentElement;while(sc&&!(/(auto|scroll)/.test(getComputedStyle(sc).overflowY)&&sc.scrollHeight>sc.clientHeight+1))sc=sc.parentElement;
      const r0=el.getBoundingClientRect();if(sc){sc.scrollTop+=r0.top+r0.height/2-innerHeight/2;await new Promise(r=>setTimeout(r,250));}
      const r=el.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const at=document.elementFromPoint(x,y);
      return {n:btn.length,scroller:!!sc,moved:Math.round(r0.top-r.top),inView:y>0&&y<innerHeight,onTop:!!at&&(el===at||el.contains(at)),t:(el.innerText||'').trim()};});
    L.say(run.n>=1,tag+' DENOMINATOR the plan sheet shows its Practice rows ('+run.n+')',run);
    L.say(run.n>=1&&run.inView&&run.onTop,tag+' the first Practice row is reachable: brought on screen'+(run.scroller?' by the sheet\'s own scroller (moved '+run.moved+'px)':' (already on screen)')+' and the element at its centre is that button',run);
    L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();}
},'248-coach-plan-opens-from-home');
