'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: sideways only (844x390 and 932x430): it reads the landscape Review rail's Analyze hit test.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3', so the app runs its POOLED Stockfish path; the assertions
// read hit tests only.
// gates/regress/355-sideways-review-analyze-takes-a-44-tap.js - SIDEWAYS, REVIEW'S ROUND ANALYZE BUTTON IS A 44 TAP. TC-R555tp1..tp3.
// WHY [#555 B2, jobs/antagonist-b-554-p2-set-larger-text-landscape-insets-taps-and-the-result-badge-2026-12-08, item (4), the part not owned by
// another job]: measured on the head (4e3c6dd0, trial 46fc4a4e6749), the round Analyze button in the sideways bottom player bar is 40 x 40 at
// 844x390 and 932x430, under the 44 tap. It keeps its drawn 40 (the bar stays 44.4) and takes a 44 tap area, the app's ct-hit44, as the tab bar
// and the Tactics chips do. (Back and More sideways are 44 x 44 since job 22; the strip's 22-tall chips are job 30's, settled by his q8 A.)
// WHAT IT READS: Review at ply 10 of the Opera game at 844x390 and 932x430.
//  TC-R555tp1 DENOMINATOR the Analyze button is drawn, once.
//  TC-R555tp2 it answers a tap at its centre and 21 above, below, left and right of it (a 42 square inside the 44).
//  TC-R555tp3 zero app errors.
// KNOW ITS LIMIT: hit tests in Chromium, not a finger.
// CONTROL-RECORD: cb003dc4 2026-12-10 total=7 red=2 scope=trial:46fc4a4e6749 how=(run at 971cf6f8) #555 B2 job C item 4: THE TREE BEFORE (4e3c6dd0's chess.jsx, no tap area round the 40 button) - TC-R555tp2 red at 844x390 and 932x430 (the four points 21 out miss); the change (trial 403aa0734668) 7/0
const L=require('../lib');const R=require('../drive/review');
L.run(async()=>{
  for(const geo of ['w844h390','w932h430']){const tag=L.GEOS[geo].label;const b=await L.launch({geo,name:'g993tp-'+geo,store:{ct_pool:'3'}});await b.open();let c=[];
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,10);await b.settle(800);
      c=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="rev-fab"]')].filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0;}).map(e=>{const q=e.getBoundingClientRect();const cx=q.left+q.width/2,cy=q.top+q.height/2;
        const miss=[[0,0],[0,-21],[0,21],[-21,0],[21,0]].filter(([dx,dy])=>{const h=document.elementFromPoint(cx+dx,cy+dy);return !h||!(h===e||e.contains(h));}).map(d=>d.join(','));
        return {w:Math.round(q.width),h:Math.round(q.height),miss};}));}catch(e){L.note(tag+': '+String(e).slice(0,140));}
    L.say(c.length===1,'TC-R555tp1 DENOMINATOR '+tag+': the sideways Analyze button is drawn ('+c.map(x=>x.w+'x'+x.h).join(',')+')');
    L.say(c.length===1&&c[0].miss.length===0,'TC-R555tp2 '+tag+': it answers a tap at its centre and 21 above, below, left and right of it'+(c[0]&&c[0].miss.length?' - misses '+c[0].miss.join(' '):''),c);
    L.say(b.errs.length===0,'TC-R555tp3 '+tag+': zero app errors',b.errs.slice(0,3));await b.close();}
},'355-sideways-review-analyze-takes-a-44-tap');
