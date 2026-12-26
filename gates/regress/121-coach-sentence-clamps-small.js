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
// CONTROL-RECORD: b48ad83e 2026-12-26 total=10 red=1 scope=trial:f45457f9f54f how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-review-sentence-box-gives-each-line-17px-against-an-18-85px-line-height-2026-11-24.json, break sentence-box-short: the sideways box reserves 32px for its two lines of 17: the lines are right and the box cuts the second one by 2px - red: TC-R118b; each of them passes on the code as it stands (10 of 10 in the checks' own run, q)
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
  {const KPGN=require('fs').readFileSync(__dirname+'/../../claude/agents/bench/pgn/842181539640.pgn','utf8');
   /* RE-KEYED [#554 seat B4, the #554 full suite's red; culprit 65bdd101, #554 q19 C, his Desk pick on card 116]: on an upright phone in the
      streamlined review (chess.jsx `_q19=revStream&&!wide&&!anaMode`) the explanation is no longer drawn on the band at all - the band renders
      `{!_q19&&_gradeEls()}` and the grade-and-explanation sheet `{_gradeEls(true)}` (rev-grade-sheet, opened by the why chip or a tap on the
      move), so this reader found no painted rev-why-txt at 0 of 85 plies. goPly now leaves that sheet up (RV.keepGradeOpen, 2d4b634f) and
      the reader says WHICH box it measured. THE SHEET'S BOX IS NOT THE BAND'S: in the sheet (gs) the box is height:auto with no line clamp
      ('the explanation shows whole, the band's line budget does not apply') and it is the sheet's width (left/right 8, padding 10, a 1px
      border: the screen less 38), so there 'fits its box' means the sentence is WHOLE - not clamped and not cut by a fixed height - which
      is the promise q19 C made in place of the three-line fit. Where the band still draws it (sideways, wide), the band's rules stand. */
   /* RE-KEYED [batch 18 B60, for RV42: his pick 'Yes, take 4' on sideways Review, and Desk 231 A]. ON A PHONE HELD SIDEWAYS THE SENTENCE LEFT THE BAND: it stands in the light bubble beside the board, which opens at every
      move, so this reader found none at 0 of 85 plies of 761x375. That box has no clamp and no fixed height: what does not fit goes on below, scrolls, and a fade over the last line says so. The promise is the one the clamp
      kept, that nothing is cut without a word, and it is read there: the first word stands whole at the top; where the sentence is longer than its box the fade is drawn; and with the text really scrolled to its end the last
      word stands whole inside it, under the finger, over the line of a quick move's time (rev-fast) where there is one. Then the text is put back. */
   const BUBBLE=()=>{const e=[...document.querySelectorAll('[data-ct="rev-side-bubble-txt"]')].filter(x=>{const q=x.getBoundingClientRect();return q.width>=1&&q.height>=1&&getComputedStyle(x).visibility!=='hidden';})[0];if(!e)return null;
     const B=e.closest('[data-ct="rev-side-bubble"]'),fast=e.querySelector('[data-ct="rev-fast"]'),r1=v=>Math.round(v*100)/100,T=[],w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(/\S/.test(n.data)&&!(fast&&fast.contains(n)))T.push(n);
     if(!T.length)return null;const chr=(t,last)=>{const i=last?t.data.replace(/\s+$/,'').length-1:t.data.search(/\S/),g=document.createRange();g.setStart(t,i);g.setEnd(t,i+1);return g.getBoundingClientRect();};
     const was=e.scrollTop;e.scrollTop=0;const q=e.getBoundingClientRect(),a=chr(T[0],false),more=e.scrollHeight-e.clientHeight>1,can=/auto|scroll/.test(getComputedStyle(e).overflowY)/* a script can scroll a box a finger cannot */,fade=!!B.querySelector('[data-ct="rev-side-bubble-fade"]');
     e.scrollTop=e.scrollHeight;const z=chr(T[T.length-1],true),foot=fast?fast.getBoundingClientRect().top:q.bottom,h=document.elementFromPoint(z.left+z.width/2,(z.top+z.bottom)/2),end=z.top>=q.top-0.5&&z.bottom<=foot+0.5&&!!h&&B.contains(h)&&(!more||can);e.scrollTop=was;
     return {bubble:true,inSheet:false,ch:r1(q.height),sh:e.scrollHeight,w:r1(q.width),more,fade,first:a.top>=q.top-0.5&&a.bottom<=q.bottom+0.5,end,txt:T.map(t=>t.data).join('').replace(/\s+/g,' ').trim().slice(0,60)};};
   const fit=async(bb)=>(await bb.page.evaluate(BUBBLE))||bb.page.evaluate(()=>{const all=[...document.querySelectorAll('[data-ct="rev-why-txt"]')].filter(x=>{const q=x.getBoundingClientRect();return q.width>=1&&q.height>=1;});const e=all[0];if(!e)return null;const r=e.getBoundingClientRect();const inSheet=!!e.closest('[data-ct="rev-grade-sheet"]');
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
   // CT_U_PLIES=<from>-<to> walks a part of the 85, for a short run; it is said, and a part is never the whole gate
   const PL=/^(\d+)-(\d+)$/.exec(process.env.CT_U_PLIES||'1-85'),P0=PL?Math.max(1,+PL[1]):1,P1=PL?Math.min(85,+PL[2]):85,ASKED=P1-P0+1,LEAST=Math.ceil(ASKED*80/85);
   if(ASKED<85)L.note('TC-R118 block U NARROWED by CT_U_PLIES='+process.env.CT_U_PLIES+' to '+ASKED+' of 85 plies - not the full walk');
   if(process.env.CT_U_GEOS)L.note('TC-R118 block U NARROWED by CT_U_GEOS='+process.env.CT_U_GEOS+' to '+UG.map(x=>x[0]).join(', ')+' - not the full sweep');
   for(const [name,geo] of UG)ST.play('TC-R118 '+name,async()=>{
     const b=await L.launch(L.geoOpts(Object.assign({store:{ct_pool:'3'},name:'coach-fits-'+name.slice(0,7)},geo)));await b.open();let ok=true;
     // the review driver's import, not the tile-and-textarea route block T uses: that route did not reach the summary at 761x375 (0 of 85 plies)
     const RV=require('../drive/review');RV.keepGradeOpen(true);   // q19 C: the sheet stays up after each goPly, where the upright phone draws the explanation
     try{await RV.importPgn(b,KPGN,240000);await RV.startReview(b);}catch(e){ok=false;}
     const rows=[];
     if(ok){for(let T=P0;T<=P1;T++){try{await RV.goPly(b,T);await b.page.waitForTimeout(1500);const m=await fit(b);if(m)rows.push(Object.assign({ply:T},m));}catch(e){break;}}}
     const over=rows.filter(r=>r.sh>r.ch+0.05);const top=rows.slice().sort((x,y)=>(y.sh-y.ch)-(x.sh-x.ch))[0]||null;
     L.say(ok&&ASKED>0&&rows.length>=LEAST,'TC-R118 '+name+': DENOMINATOR the coach sentence was measured at '+rows.length+' of '+ASKED+' plies of Kunal\'s game (at least '+LEAST+')',{n:rows.length});
     const inS=rows.filter(r=>r.inSheet),bubs=rows.filter(r=>r.bubble);L.note('TC-R118 '+name+': measured in the grade sheet at '+inS.length+' of '+rows.length+' plies (box '+[...new Set(inS.map(r=>r.w))].join('/')+' wide, no clamp), in the bubble beside the board at '+bubs.length+' (box '+[...new Set(bubs.map(r=>r.w))].join('/')+' wide, no clamp), on the band at '+(rows.length-inS.length-bubs.length)+' (box '+[...new Set(rows.filter(r=>!r.inSheet&&!r.bubble).map(r=>r.w))].join('/')+' wide)');
     if(bubs.length){const on=bubs.filter(r=>r.more),dumb=on.filter(r=>!r.fade),off=bubs.filter(r=>!r.first||!r.end);
       if(on.length)L.say(dumb.length===0,'TC-R118 '+name+': in the bubble nothing is cut without a word: the sentence stands whole at '+(bubs.length-on.length)+' plies, and at the '+on.length+' where it goes on below, the fade over its last line says so (not at '+dumb.length+')',{on:on.map(r=>r.ply).slice(0,20),dumb:dumb.slice(0,4)});
       else L.note('TC-R118 '+name+': the line about a sentence that goes on DID NOT RUN - at every one of the '+bubs.length+' plies it stands whole in its bubble; not a pass');
       L.say(off.length===0,'TC-R118b '+name+': at every ply of the '+bubs.length+' in the bubble the first word stands whole at its top, and with the text at its end the last word whole inside it (not at '+off.length+')',{off:off.slice(0,4)});}
     if(inS.length)L.say(inS.every(r=>r.clamp===null&&r.sh<=r.ch+0.05),'TC-R118 '+name+': in the grade sheet the sentence is WHOLE at every ply - no line clamp and no fixed height cuts it ('+inS.length+' plies; cut at '+inS.filter(r=>!(r.clamp===null&&r.sh<=r.ch+0.05)).length+')',{cut:inS.filter(r=>!(r.clamp===null&&r.sh<=r.ch+0.05)).slice(0,4)});
     /* the FULL fit is the 375-wide portrait promise; at 320x568 and in landscape (a 34px two-line box, measured 56.53 at ply 1 on t10) the
        whole sentence does not fit by design and the CLAMP must do the cutting, which the else-branch asserts */
     if(/^375x/.test(name)){
       L.say(ok&&rows.length>=LEAST&&over.length===0,'TC-R118 '+name+': at every ply the sentence\'s unclamped height fits its box (tightest: ply '+(top&&top.ply)+', '+(top&&top.sh)+' in '+(top&&top.ch)+')',{over:over.slice(0,4),tightest:top});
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
       const band=rows.filter(r=>!r.inSheet&&!r.bubble),cut=band.filter(r=>r.sh>r.ch+0.05),bad=cut.filter(r=>!(r.clamp>0)||r.ch>Math.ceil(r.clamp*r.lh)+0.5);
       if(!band.length)L.note('TC-R118 '+name+': the line-clamp line DID NOT RUN - the sentence was on the band at 0 of '+rows.length+' plies ('+(bubs.length?'it stands in the bubble beside the board':'all in the grade sheet')+', where no clamp applies and the lines above hold it); not a pass');
       else{
         L.say(cut.length>0,'TC-R118 '+name+': DENOMINATOR the sentence is cut on the band at '+cut.length+' of '+band.length+' plies (at least one), so the clamp line below is asked over a non-empty set',{band:band.length,cut:cut.length});
         L.say(ok&&rows.length>=LEAST&&bad.length===0,'TC-R118 '+name+': the sentence is cut at '+cut.length+' of '+band.length+' band plies, and at every one the line clamp does the cutting: a clamp is set and the box is no taller than the clamped lines',{bad:bad.slice(0,4),cutPlies:cut.map(r=>r.ply).slice(0,20)});
       }
     }
     /* #553 TC-R118b (jobs/the-review-sentence-box-gives-each-line-17px-against-an-18-85px-line-height-2026-11-24): THE OTHER DIRECTION. The line above
        holds the box no TALLER than the clamped lines; this holds it no SHORTER than the lines it shows (the whole sentence or the clamp's
        lines, whichever is less), so the box edge never cuts a line the clamp let through. Measured before the fix: 761x375, a 34px box for
        two lines of 18.85 (37.7), the second line's foot 1.84px under the box at 30 of 33 Opera plies. Its own line, not a conjunct. */
     const boxed=rows.filter(r=>!r.bubble),shown=(r)=>Math.min(r.sh,(r.clamp>0?r.clamp:Infinity)*r.lh),short=boxed.filter(r=>r.ch+0.5<shown(r));   // a bubble's text scrolls and has its own line above
     if(boxed.length||!bubs.length)L.say(ok&&rows.length>=LEAST&&short.length===0,'TC-R118b '+name+': at every ply the box holds every line it shows ('+boxed.length+' plies; the box is shorter than the lines at '+short.length+')',{short:short.slice(0,4).map(r=>Object.assign({shown:Math.round(shown(r)*100)/100},r))});
     /* THE ANALYSIS BOARD IS WHERE THE BAND STILL DRAWS A SENTENCE UNDER A CLAMP [batch 18 B60]: two lines of 17 in a box of 34, for the move he tries. Sideways that is the box this block was written for, and the three breaks
        of the proof file are cut in it. So the two rules are asked there: one move is tried whose sentence is longer than two lines (a queen that takes and is taken), and the box is read in place as before. */
     if(/landscape/.test(name)){let a=null,why='';try{await RV.goPly(b,8);await b.tapCt('rev-fab',900);await b.move('f3','f6',1800);a=await fit(b);}catch(e){why=String(e&&e.message||e).split('\n')[0].slice(0,120);}
       const ok1=!!a&&!a.bubble&&!a.inSheet&&a.clamp>0&&a.sh>a.ch+0.05;L.say(ok1,'TC-R118 '+name+', the analysis board: DENOMINATOR the sentence of a move he tries stands on the band and is longer than its box ('+(a?a.sh+' in '+a.ch+', '+a.clamp+' lines of '+a.lh+', "'+a.txt+'"':'not read: '+why)+')',a);
       if(ok1){L.say(a.ch<=Math.ceil(a.clamp*a.lh)+0.5,'TC-R118 '+name+', the analysis board: the line clamp does the cutting: the box, '+a.ch+', is no taller than the clamped lines, '+Math.round(a.clamp*a.lh*100)/100,a);
         L.say(a.ch+0.5>=Math.min(a.sh,a.clamp*a.lh),'TC-R118b '+name+', the analysis board: the box, '+a.ch+', holds every line it shows, '+Math.round(Math.min(a.sh,a.clamp*a.lh)*100)/100,a);}}
     await b.close();});
  }
  await ST.all();
},'121-coach-sentence-clamps-small');
