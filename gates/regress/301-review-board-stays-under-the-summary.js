'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761) and two tablet sizes (1180x820, 1366x1024): the review summary must cover the board on the phone and on the wide layouts where they sit side by side.
// gates/regress/301-review-board-stays-under-the-summary.js - NOTHING OF THE REVIEW BOARD SHOWS THROUGH THE GAME REVIEW SUMMARY. TC-R542a..d.
//
// WHY [#554; jobs/the-review-board-draws-with-no-squares-and-huge-pieces-in-chrome-on-the-ipad-2026-11-25, his answer to q3 (card 102): a
// screenshot, Chrome on his iPad held sideways, 10:04am EST Tue 1 Dec 2026, Tracker asset b94e11cafdca122c402ca72060546935]. On the Game
// review summary (rev-summary: position fixed, inset 0, zIndex 500, opaque) his iPad painted the board's PIECES over the summary - one rank
// tall, over the Coach's take and the accuracy table - while the board's SQUARES stayed hidden under it. The pieces are position relative,
// zIndex 3, transform scale(1.06), inside a grid that was position relative with NO z-index, so it formed no stacking context and the
// pieces were ordered against the page outside the board; iPadOS WebKit painted them above the summary where Chromium does not. This
// sandbox has no WebKit (/opt/pw-browsers has Chromium only), so the defect cannot be reproduced here; the gate asserts the two things the
// fix rests on, which hold in any engine:
//  a  DENOMINATOR the summary is up (rev-summary on screen) and the main board grid exists;
//  b  while it is up the main board is not drawn (computed visibility hidden), so no engine can show any of it through the summary;
//  c  the main board grid is its own stacking context (computed isolation isolate), so its pieces can never be ordered against the page;
//  d  after Start review the board is drawn again (visibility visible) and the summary is gone.
// At 1180x820 and 1366x1024 (iPad sizes held sideways) and kunal761. KNOW ITS LIMIT: the WebKit paint itself is checked on his iPad, with
// the Layout readout he was asked for; this gate checks the guard, not WebKit.
// CONTROL-RECORD: b2c4cf1a 2026-12-01 total=15 red=6 scope=trial:9915c191e430 how=#554 his q3 iPad screenshot: THE TREE BEFORE THE FIX (31b037d6's chess.jsx, the board grid with no stacking context and drawn under the summary; the gate as run is b2c4cf1a) - TC-R542b (visibility visible under the summary) and TC-R542c (isolation auto) red at 1180x820, 1366x1024 and kunal761; the denominators, TC-R542d and zero errors green. The fix 15/0 (trial 32a9ab1c12b7)
const L=require('../lib');const R=require('../drive/review');
const read=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8/.test(d.style.gridTemplateColumns||'')&&d.style.touchAction==='none');
  const m=g[0];const s=document.querySelector('[data-ct="rev-summary"]');const cs=m?getComputedStyle(m):null;
  return {board:!!m,vis:cs?cs.visibility:null,iso:cs?cs.isolation:null,summary:!!s&&s.getBoundingClientRect().height>0};});
L.run(async()=>{
  for(const geo of ['w1180h820','w1366h1024','kunal761']){const b=await L.launch({geo,name:'301'});const T=geo+': ';
    try{await b.open();await R.states['summary'](b);await b.settle(1200);const r=await read(b);
      L.say(!!r.summary&&r.board,T+'TC-R542a DENOMINATOR the summary is up and the main board grid exists',r);
      L.say(r.summary&&r.vis==='hidden',T+'TC-R542b while the summary is up the main board is not drawn (visibility '+r.vis+')',r);
      L.say(r.iso==='isolate',T+'TC-R542c the main board grid is its own stacking context (isolation '+r.iso+')',r);
      let r2=null;try{await R.startReview(b);await b.settle(1200);r2=await read(b);}catch(e){L.note(T+'start review: '+String(e).slice(0,120));}
      L.say(!!r2&&!r2.summary&&r2.vis==='visible',T+'TC-R542d after Start review the board is drawn again ('+(r2&&r2.vis)+', summary '+(r2&&r2.summary)+')',r2);
      L.say(b.errs.length===0,T+'TC-R542 zero app errors',b.errs.slice(0,3));
    }catch(e){L.say(false,T+'TC-R542 the run reached the summary ('+String(e).slice(0,140)+')');}
    await b.browser.close();}
});
