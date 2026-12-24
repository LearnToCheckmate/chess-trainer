'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: the coach sentence at every ply is written from the review's grades.
// gates/regress/121-coach-sentence-clamps-small.js - TC-R118 (US-R03 clause), AT 320x568 AND IN LANDSCAPE THE CLAMP DOES THE CUTTING.
//
// WHY [#550 round-4 suite]: TC-R118 was block U of gates/regress/22-engline-recovery.js (#550 item (55), jobs/the-coach-sentence-is-
// rewritten-two-seconds-in-and-portrait-headroom-is-now-0-3px-2026-10-10). Four geometries x 85 plies settled 1.5 s each, plus an import
// per geometry, put gate 22 past the suite's 900 s per-gate ceiling: it TIMED OUT in the round-3 and round-4 suites (115 PASS lines, then
// killed), while run alone on t68 it read 121 of 121. The block is unchanged; it is split two geometries per gate so each fits the ceiling.
// Its control record moved with it (the a30a884 control, scope blocks:U, narrowed by CT_U_GEOS to the geometries it reddened).
// CONTROL-RECORD: f7a8f9e 2026-11-11 total=5 red=2 scope=trial:7f349f011094 how=#550: rev-why-txt with no line clamp (t82) - TC-R118's clamp-does-the-cutting line red at 320x568 (4 cut) and 761x375 (82 cut); the denominators green
// CONTROL-RECORD: 68517678 2026-12-03 total=7 red=3 scope=trial:ce8bb460f20f how=#554 seat B4 q19 C re-key: rev-why-txt not rendered in the grade sheet - DENOMINATOR, clamp and box lines red at 320x568 (0 of 85 plies)
// CONTROL-RECORD: 68517678 2026-12-03 total=8 red=1 scope=trial:cd6216b7dcd8 how=#554 seat B4 q19 C re-key: the grade-sheet sentence at the band's fixed height - 'WHOLE at every ply' red at 320x568 (cut at 85 of 85)
// CONTROL-RECORD: 9916a27c 2026-12-08 total=5 red=1 scope=env:CT_U_GEOS=761;trial:3e028363cfd0 how=#555 B1 task 2, the new cut-set DENOMINATOR line with its subject removed: rev-why-txt height auto and no line clamp on the band too, so the landscape sentence is never cut - the DENOMINATOR line red (cut on the band at 0 of 85); the same bundle under HEAD's gate read 4 pass 0 fail, the clamp line PASSING over 0 cut plies
// CONTROL-RECORD: 9916a27c 2026-12-08 total=5 red=1 scope=env:CT_U_GEOS=761;trial:560ed8a89dd4 how=#555 B1 task 2, the pairs break sentence-box-slack retargeted to 761x375 (rev-why-txt lineHeight 1.1: two lines 31.9 in a 34 box) - the clamp line red (bad from ply 10, ch 34); the denominator 27 cut plies green
// SELECTOR-OPENED: rev-grade-sheet reading=exclusion B6 batch 17: inSheet takes the sheet's rows out of the band check; on absence every row is checked as band, which can only add a red
const L=require('../lib');
// ── ITS TWO SIZES ARE WALKED AT ONCE [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 445 s: 85 plies
// at each of two sizes, each ply settled 1.5 s past its landing, one size after the other. Each size is walked in its own browser on gates/drive/stage.js now, two
// wide, through the same plies and settles, and the game is analysed once and shared (drive/review.js shareAnalysis: this gate reads the sentence's box, not how the
// game was analysed). No L.say line and no wait is changed. CT_STAGE_SERIAL=1 walks one size at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});require('../drive/review').shareAnalysis();
L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  /* ── TC-R118, BLOCK U: THE COACH SENTENCE FITS ITS BOX AT EVERY PLY, WITH NO CLAMP DOING THE FITTING (#550 item (55)) ─────────────
     jobs/the-coach-sentence-is-rewritten-two-seconds-in-and-portrait-headroom-is-now-0-3px-2026-10-10: the tallest sentence of
     Kunal's game measured 50.7px in a 51px box at 375x761, 0.3px of headroom, and no assertion held it. At every ply of his game
     (85 plies) at 375x761 with his insets, 375x730, 320x568 and 761x375 (the R19 portrait turned to landscape), engine line off: settle 1.5 s past the
     landing (the refutation is debounced, TC-R117), then switch rev-why-txt's line clamp off IN PLACE, read its scrollHeight against
     the box's clientHeight, and put the clamp back. In place, not on a clone (CLAUDE.md: a clone read a resolved track 2px under).
     Denominator per geometry: plies measured, and the tallest sentence printed with its ply, so the 0.3px is visible every run. */
  {const KPGN=require('fs').readFileSync(__dirname+'/../../claude/agents/bench/pgn/184024052818.pgn','utf8');
   /* RE-KEYED [#554 seat B4, the #554 full suite's red; culprit 65bdd101, #554 q19 C, his Desk pick on card 116]: on an upright phone in the
      streamlined review (chess.jsx `_q19=revStream&&!wide&&!anaMode`) the explanation is no longer drawn on the band at all - the band renders
      `{!_q19&&_gradeEls()}` and the grade-and-explanation sheet `{_gradeEls(true)}` (rev-grade-sheet, opened by the why chip or a tap on the
      move), so this reader found no painted rev-why-txt at 0 of 85 plies. goPly now leaves that sheet up (RV.keepGradeOpen, 2d4b634f) and
      the reader says WHICH box it measured. THE SHEET'S BOX IS NOT THE BAND'S: in the sheet (gs) the box is height:auto with no line clamp
      ('the explanation shows whole, the band's line budget does not apply') and it is the sheet's width (left/right 8, padding 10, a 1px
      border: the screen less 38), so there 'fits its box' means the sentence is WHOLE - not clamped and not cut by a fixed height - which
      is the promise q19 C made in place of the three-line fit. Where the band still draws it (sideways, wide), the band's rules stand. */
   const fit=(bb)=>bb.page.evaluate(()=>{const all=[...document.querySelectorAll('[data-ct="rev-why-txt"]')].filter(x=>{const q=x.getBoundingClientRect();return q.width>=1&&q.height>=1;});const e=all[0];if(!e)return null;const r=e.getBoundingClientRect();const inSheet=!!e.closest('[data-ct="rev-grade-sheet"]');
     // FRACTIONAL, not scrollHeight: scrollHeight is an integer, so a 50.7px sentence and a 51.4px one both read 51 in a 51 box.
     // The box's own height first, then the clamp, the fixed height and any max lifted IN PLACE, the rect read, and all three put back.
     const ch=Math.round(r.height*100)/100,lc=e.style.webkitLineClamp,hh=e.style.height,mh=e.style.maxHeight;
     e.style.webkitLineClamp='none';e.style.height='auto';e.style.maxHeight='none';const sh=Math.round(e.getBoundingClientRect().height*100)/100;
     e.style.webkitLineClamp=lc;e.style.height=hh;e.style.maxHeight=mh;
     const st=getComputedStyle(e),lines=parseInt(st.webkitLineClamp,10),lh=parseFloat(st.lineHeight);
     return {ch,sh,inSheet,w:Math.round(r.width*100)/100,clamp:isNaN(lines)?null:lines,lh:Math.round(lh*100)/100,txt:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,60)};});
   const UGEOS=[['375x761',{geo:'kunal761'}],['375x730',{geo:'kunal730'}],['320x568',{geo:'se'}],['761x375 landscape',{geo:{w:761,h:375,safe:''}}]];
   const ONLY=['320x568', '761x375 landscape'];   // #550: block U split across gates 120 and 121 - this file's two geometries
   // CT_U_GEOS narrows block U to named columns (a comma list of their leading dimensions); the run SAYS it is narrowed. gates.sh never sets it.
   const UG0=UGEOS.filter(([n])=>ONLY.indexOf(n)>=0);if(!require('../drive/switch-names')(L,'CT_U_GEOS',UG0.map(x=>x[0]),{starts:true}))return;   // a name it does not have ends the test red, in one sentence
   const UG=process.env.CT_U_GEOS?UG0.filter(([n])=>process.env.CT_U_GEOS.split(',').some(x=>n.indexOf(x)===0)):UG0;
   if(process.env.CT_U_GEOS)L.note('TC-R118 block U NARROWED by CT_U_GEOS='+process.env.CT_U_GEOS+' to '+UG.map(x=>x[0]).join(', ')+' - not the full sweep');
   for(const [name,geo] of UG)ST.play('TC-R118 '+name,async()=>{
     const b=await L.launch(L.geoOpts(Object.assign({store:{ct_pool:'3'},name:'coach-fits-'+name.slice(0,7)},geo)));await b.open();let ok=true;
     // the review driver's import, not the tile-and-textarea route block T uses: that route did not reach the summary at 761x375 (0 of 85 plies)
     const RV=require('../drive/review');RV.keepGradeOpen(true);   // q19 C: the sheet stays up after each goPly, where the upright phone draws the explanation
     try{await RV.importPgn(b,KPGN,240000);await RV.startReview(b);}catch(e){ok=false;}
     const rows=[];
     if(ok){for(let T=1;T<=85;T++){try{await RV.goPly(b,T);await b.page.waitForTimeout(1500);const m=await fit(b);if(m)rows.push(Object.assign({ply:T},m));}catch(e){break;}}}
     const over=rows.filter(r=>r.sh>r.ch+0.05);const top=rows.slice().sort((x,y)=>(y.sh-y.ch)-(x.sh-x.ch))[0]||null;
     L.say(ok&&rows.length>=80,'TC-R118 '+name+': DENOMINATOR the coach sentence was measured at '+rows.length+' of 85 plies of Kunal\'s game (at least 80)',{n:rows.length});
     const inS=rows.filter(r=>r.inSheet);L.note('TC-R118 '+name+': measured in the grade sheet at '+inS.length+' of '+rows.length+' plies (box '+[...new Set(inS.map(r=>r.w))].join('/')+' wide, no clamp), on the band at '+(rows.length-inS.length)+' (box '+[...new Set(rows.filter(r=>!r.inSheet).map(r=>r.w))].join('/')+' wide)');
     if(inS.length)L.say(inS.every(r=>r.clamp===null&&r.sh<=r.ch+0.05),'TC-R118 '+name+': in the grade sheet the sentence is WHOLE at every ply - no line clamp and no fixed height cuts it ('+inS.length+' plies; cut at '+inS.filter(r=>!(r.clamp===null&&r.sh<=r.ch+0.05)).length+')',{cut:inS.filter(r=>!(r.clamp===null&&r.sh<=r.ch+0.05)).slice(0,4)});
     /* the FULL fit is the 375-wide portrait promise; at 320x568 and in landscape (a 34px two-line box, measured 56.53 at ply 1 on t10) the
        whole sentence does not fit by design and the CLAMP must do the cutting, which the else-branch asserts */
     if(/^375x/.test(name)){
       L.say(ok&&rows.length>=80&&over.length===0,'TC-R118 '+name+': at every ply the sentence\'s unclamped height fits its box (tightest: ply '+(top&&top.ply)+', '+(top&&top.sh)+' in '+(top&&top.ch)+')',{over:over.slice(0,4),tightest:top});
     }else{
       /* AT 320x568 (AND IN LANDSCAPE) THE WHOLE SENTENCE DOES NOT FIT BY DESIGN (measured on trial t10: 67.56 in 51 at ply 17, four lines in a three-line box), and
          #387's rule is that the CLAMP must be what truncates - an ellipsis the player sees - never the box's overflow:hidden. So here the
          assertion is that rule, CLAUDE.md's "a clamp and a clip are two different boxes": wherever the sentence is cut, a line clamp is set,
          and the box is no taller than the lines that clamp allows (so no fourth line paints decapitated into slack). The count prints. */
       /* THE CUT SET IS THE DENOMINATOR, AND IT IS SAID ON ITS OWN LINE [#555 B1, task 2] (CLAUDE.md: before asserting a property of a
          collection, assert the collection is non-empty, in its own L.say). Since #554 q19 C the upright phone draws the sentence in the
          grade sheet (no clamp, height auto, held WHOLE by the line above), so at 320x568 this line's set was 0 cut plies on 85 measured
          and it PASSED over nothing (measured on 51099e9c). The clamp is a BAND property, so the set is the band's rows: where the band
          drew the sentence at no ply, the clamp line is not asked and a NOTE says it did not run; where the band drew it, a separate line
          requires at least one cut ply (761x375: the two-line box cuts most of his game), so a clamp line over nothing is red, not green. */
       const band=rows.filter(r=>!r.inSheet),cut=band.filter(r=>r.sh>r.ch+0.05),bad=cut.filter(r=>!(r.clamp>0)||r.ch>Math.ceil(r.clamp*r.lh)+0.5);
       if(!band.length)L.note('TC-R118 '+name+': the line-clamp line DID NOT RUN - the sentence was on the band at 0 of '+rows.length+' plies (all in the grade sheet, where no clamp applies and the WHOLE line above holds it); not a pass');
       else{
         L.say(cut.length>0,'TC-R118 '+name+': DENOMINATOR the sentence is cut on the band at '+cut.length+' of '+band.length+' plies (at least one), so the clamp line below is asked over a non-empty set',{band:band.length,cut:cut.length});
         L.say(ok&&rows.length>=80&&bad.length===0,'TC-R118 '+name+': the sentence is cut at '+cut.length+' of '+band.length+' band plies, and at every one the line clamp does the cutting: a clamp is set and the box is no taller than the clamped lines',{bad:bad.slice(0,4),cutPlies:cut.map(r=>r.ply).slice(0,20)});
       }
     }
     /* #553 TC-R118b (jobs/the-review-sentence-box-gives-each-line-17px-against-an-18-85px-line-height-2026-11-24): THE OTHER DIRECTION. The line above
        holds the box no TALLER than the clamped lines; this holds it no SHORTER than the lines it shows (the whole sentence or the clamp's
        lines, whichever is less), so the box edge never cuts a line the clamp let through. Measured before the fix: 761x375, a 34px box for
        two lines of 18.85 (37.7), the second line's foot 1.84px under the box at 30 of 33 Opera plies. Its own line, not a conjunct. */
     const shown=(r)=>Math.min(r.sh,(r.clamp>0?r.clamp:Infinity)*r.lh),short=rows.filter(r=>r.ch+0.5<shown(r));
     L.say(ok&&rows.length>=80&&short.length===0,'TC-R118b '+name+': at every ply the box holds every line it shows ('+rows.length+' plies; the box is shorter than the lines at '+short.length+')',{short:short.slice(0,4).map(r=>Object.assign({shown:Math.round(shown(r)*100)/100},r))});
     await b.close();});
  }
  await ST.all();
},'121-coach-sentence-clamps-small');
