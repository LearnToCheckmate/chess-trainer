'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; the Skills counts come from the board (gameSkills), not the engine.
// gates/regress/360-summary-skill-cells-44.js (placeholder number; the lead numbers it) - EVERY SKILL CELL ON THE REVIEW SUMMARY IS A FULL 44-POINT TAP.
// TC-R555sk1..sk3.
// WHY [#555 B2, item 4 of jobs/antagonist-b-554-p2-set-larger-text-landscape-insets-taps-and-the-result-badge-2026-12-08; his q31 A, 12:07pm EST
// Thu 10 Dec 2026]: the Skills table's number cells (one per side per row; a number with a move behind it jumps there) were drawn about 26 tall.
// Each is now 44 tall; the table grows about 4 points a row.
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game's summary at kunal761 and 320x568 (se). The cells are found by WHERE THEY ARE - every
// button inside [data-ct="rev-skills"], which the tree before also has - never by the data-ct this change adds (CLAUDE.md, #432).
//  TC-R555sk1 DENOMINATOR the Skills table is on the summary with 2 cells for each of its 9 rows (18).
//  TC-R555sk2 every cell is at least 44 tall (within 0.5).
//  TC-R555sk3 every cell, scrolled into view, hit-tests to itself at its centre (nothing else takes the tap).
// CONTROL-RECORD: c54ab4ee 2026-12-10 total=9 red=2 scope=trial:3b847e668ab5 how=(run at b8774e6c) #555 B2, the tree before (0cc97027's chess.jsx): the Skills cells 24.4 to 29.2 tall - TC-R555sk2 red at 375x761 and 320x568. The tree at b8774e6c (trial 9862c64800d8) reads 9 pass, 0 fail
const L=require('../lib');const R=require('../drive/review');
L.run(async()=>{
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch({geo,name:'g994-'+geo,store:{ct_pool:'3'}});await b.open();
    let ok=true;try{await R.importPgn(b,R.PGN_OPERA);}catch(e){ok=false;L.note(T+'import failed: '+String(e).slice(0,120));}
    const m=ok?await b.page.evaluate(async()=>{const t=document.querySelector('[data-ct="rev-skills"]');if(!t)return null;const bs=[...t.querySelectorAll('button')];const out=[];
      for(const e of bs){e.scrollIntoView({block:'center'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
        out.push({txt:(e.innerText||'').trim(),h:+q.height.toFixed(1),hit:!!h&&(h===e||e.contains(h)),by:h&&h!==e&&!e.contains(h)?(h.tagName+'.'+(h.getAttribute('data-ct')||'')):null});}
      return out;}):null;
    if(!L.say(!!m&&m.length===18,T+'TC-R555sk1 DENOMINATOR the Skills table shows 18 cells, two per row ('+(m?m.length:'no table')+')')){await b.close();continue;}
    L.say(m.every(c=>c.h>=43.5),T+'TC-R555sk2 every skill cell is 44 tall (heights '+[...new Set(m.map(c=>c.h))].join(',')+')',m.filter(c=>c.h<43.5).slice(0,4));
    L.say(m.every(c=>c.hit),T+'TC-R555sk3 every skill cell hit-tests to itself at its centre ('+m.filter(c=>c.hit).length+' of '+m.length+')',m.filter(c=>!c.hit).slice(0,4));
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'zero app errors',b.errs.slice(0,2));
    await b.close();
  }
},'360-summary-skill-cells-44');
