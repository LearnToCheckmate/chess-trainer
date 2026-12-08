'use strict';
// gates/regress/308-review-summary-grade-row-is-the-target.js - THE REVIEW SUMMARY'S GRADE ROWS AND COACH CHIPS DRAW THEIR 44. US-R147 / TC-R561a..d.
//
// WHY [#554 seat B4; jobs/the-review-summarys-grade-row-is-not-the-tap-target-aud-r09-2026-12-01, AUD-R09 (P2) of docs/app-audit-2026-11-11,
// needsHisPick false: "Make the whole grade row the tap target (one row, two halves of 44) and raise the chips to 44"]. Measured at #554 on
// 945a1c05: the grade counts drew 28 in a 38 row with a 44 reach from ct-hit44, and 'Train this opening' 119x28 and 'Sharpen with puzzles'
// 138x28 drew 28 with an invisible 44 span (#550 FMT-B-06, gate 139 TC-R215z/zz). A 28 box with a 44 reach still READS as a 28 button.
// THE FIX: each grade row is 44 and its two counts (his side and the other) are drawn as the row's two 44-tall halves beside the label;
// the chips draw 44. The summary is an overlay over a hidden board, so what it grows is scrolled, and the board is not touched.
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game summary (gates/drive/review.js states.summary) at kunal761 and 320x568.
// Every element is found by what it is - the grade rows by their label words under the White/Black header, the counts as the buttons in
// those rows, the chips by their words - never by a data-ct this build added (CLAUDE.md, #432).
//  TC-R561a every grade row is at least 44 tall (and at least four rows are found, in their own line).
//  TC-R561b every count in those rows DRAWS at least 44 (its own box, not a reach), enabled or not.
//  TC-R561c the coach chips draw at least 44.
//  TC-R561d a count still does what it did: tapping the first enabled count leaves the summary for the move screen.
// ON THE REAL TREE: 15 pass, 0 fail on trial 464f01db2b8c (chess.jsx e600da86f4e4, commit a34c7c79), 1 Dec 2026 about 10:40pm ET.
// CONTROL-RECORD: a34c7c79 2026-12-01 total=15 red=6 scope=trial:12a189013175 how=#554 seat B4 AUD-R09: THE TREE BEFORE (9a798113's chess.jsx, db1181adf33a) - TC-R561a, b and c red at kunal761 and 320x568 (rows 38, counts 28/26, chips 28); the PRECONDITIONs and TC-R561d (the tap still jumps) green on both
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #555 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on which engine graded the game: it measures the summary's grade rows and coach chips as tap targets.
const L=require('../lib');const R=require('../drive/review');
const GRADES=/^(Brilliant|Great|Best|Excellent|Good|Book|Inaccuracy|Mistake|Miss|Blunder|Forced)$/;   // the row's LABEL, its first line, exactly: the Skills panel's 'Book moves' row is a two-button grid too
L.run(async()=>{
  for(const gk of ['kunal761','se']){const b=await L.launch({geo:L.geoKey(gk),name:'g308-'+gk,store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await R.states.summary(b);await b.settle(900);}catch(e){ok=false;L.note(gk+': '+String(e).slice(0,140));}
    const m=await b.page.evaluate((src)=>{const re=new RegExp(src);
      const rows=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).display==='grid'&&d.querySelectorAll('button').length===2&&re.test((d.innerText||'').trim().split('\n')[0].trim())&&d.getBoundingClientRect().width>0);
      const chips=[...document.querySelectorAll('button')].filter(x=>/^(Train this opening|Sharpen with puzzles)$/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>0);
      const r1=(x)=>+x.getBoundingClientRect().height.toFixed(1);
      return {rows:rows.map(d=>({t:(d.innerText||'').trim().split('\n')[0],h:r1(d),c:[...d.querySelectorAll('button')].map(r1)})),chips:chips.map(x=>({t:(x.innerText||'').trim(),h:r1(x)}))};},GRADES.source);
    L.say(ok&&m.rows.length>=4,'TC-R561 '+gk+' PRECONDITION the grade rows are found by their words ('+m.rows.length+': '+m.rows.map(x=>x.t).join(', ')+')',m.rows);
    L.say(m.rows.length>0&&m.rows.every(x=>x.h>=43.5),'TC-R561a '+gk+' every grade row is at least 44 tall ('+[...new Set(m.rows.map(x=>x.h))].join('/')+')',m.rows);
    L.say(m.rows.length>0&&m.rows.every(x=>x.c.every(h=>h>=43.5)),'TC-R561b '+gk+' every count draws at least 44 - its own box, the row\'s two halves ('+[...new Set(m.rows.flatMap(x=>x.c))].join('/')+')',m.rows);
    L.say(m.chips.length>=1&&m.chips.some(x=>x.t==='Sharpen with puzzles'),'TC-R561 '+gk+' PRECONDITION the coach chips are found by their words ('+m.chips.map(x=>x.t).join(', ')+')',m.chips);
    L.say(m.chips.length>0&&m.chips.every(x=>x.h>=43.5),'TC-R561c '+gk+' the coach chips draw at least 44 ('+m.chips.map(x=>x.t+' '+x.h).join('; ')+')',m.chips);
    // d. the tap still jumps
    const t=await b.page.evaluate((src)=>{const re=new RegExp(src);const row=[...document.querySelectorAll('div')].find(d=>getComputedStyle(d).display==='grid'&&d.querySelectorAll('button').length===2&&re.test((d.innerText||'').trim().split('\n')[0].trim())&&[...d.querySelectorAll('button')].some(x=>!x.disabled));
      if(!row)return null;const bt=[...row.querySelectorAll('button')].find(x=>!x.disabled);bt.scrollIntoView({block:'center'});const q=bt.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2,t:(row.innerText||'').trim().split('\n')[0]};},GRADES.source);
    let left=false;if(t){await b.page.mouse.click(t.x,t.y);await b.settle(900);left=!(await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-summary"]');return !!s&&s.getBoundingClientRect().height>0;}));}
    L.say(!!t&&left,'TC-R561d '+gk+' tapping the '+(t&&t.t)+' count leaves the summary for the move screen',t);
    L.say(b.errs.length===0,'TC-R561 '+gk+' zero app errors',b.errs.slice(0,3));await b.close();}
});
