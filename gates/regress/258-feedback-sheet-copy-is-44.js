'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures the feedback sheet.
// gates/regress/258-feedback-sheet-copy-is-44.js - THE FEEDBACK SHEET'S COPY BUTTON MEETS THE 44 FLOOR AND THE SHEET STILL FITS. TC-R462a..b.
//
// WHY [#554; jobs/app-audit-findings-2026-11-11, finding AUD-H18 (P3)]. The audit of 11 Nov measured the feedback sheet's close at 30x30 and
// 'Copy for Claude' at 305x40. Re-measured on #554's tree at 375x761: the close is no longer under 44, the Copy button still 305x40 - the one
// control under the floor on that sheet. It gets minHeight 44.
// WHAT IT ASSERTS, at 375x761 (kunal761) and 320x568 (se), the sheet opened from Home (drive menu feedback-home):
// RE-KEYED batch 18 HM26 (jobs/a-player-reports-a-problem-2026-12-24): the sheet is Report a problem's now. While sending is not on it has his own account's Copy (it read 'Copy for Claude'); once it is on, everybody's Send
// stands in that place, and gate 627 TC-HM26f holds it at every size.
//  a  'Copy' is at least 44 tall (and the sheet was reached: the button is on screen);
//  b  nothing in the sheet is pushed off screen: the button's bottom is inside the viewport.
// CONTROL-RECORD: f9f6cd4a 2026-12-01 total=9 red=2 scope=trial:3a7aae7925a6 how=#554 AUD-H18: the tree before (Copy for Claude without minHeight 44) - both TC-R462a lines red, 305x40 at kunal761 and 250x40 at se
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=9 red=2 scope=trial:7a8686414010 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/app-audit-findings-2026-11-11--feedback-copy-554.json, CHECKED at base 52c47fe5; the real tree bundle c46df0f01a7b): break copy-back-to-40, the Copy button loses its minHeight and is 40 tall again - the gate's one run over every situation
const L=require('../lib');const M=require('../drive/menu');
L.run(async()=>{
  for(const geo of ['kunal761','se']){const b=await L.launch(L.geoOpts({geo,name:'258-'+geo,store:{ct_pool:'1'}}));let ok=true;
    try{await b.open();await M.states['feedback-home'](b);await b.settle(700);}catch(e){ok=false;L.note(geo+': '+String(e).slice(0,140));}
    const r=ok?await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="problem"] button')].find(x=>/^Copy$/.test((x.innerText||'').trim()));if(e)e.scrollIntoView({block:'nearest'});if(!e)return null;const q=e.getBoundingClientRect();return {w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10,top:Math.round(q.top*10)/10,bottom:Math.round(q.bottom*10)/10,vh:innerHeight};}):null;
    L.say(!!r&&r.top>=0&&r.top<r.vh,geo+': TC-R462 PRECONDITION the sheet Report a problem is open with his own account\'s Copy on screen',r);
    L.say(!!r&&r.h>=44,geo+': TC-R462a Copy is '+(r&&r.w)+'x'+(r&&r.h)+', at least 44 tall (it was 305x40)',r);
    L.say(!!r&&r.bottom<=r.vh,geo+': TC-R462b and it ends inside the screen ('+(r&&r.bottom)+' of '+(r&&r.vh)+')',r);
    L.say(b.errs.length===0,geo+': TC-R462 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
});
