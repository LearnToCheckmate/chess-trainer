'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: sideways only (761x375, his phone turned): the comparison strip it reads (rev-cmp) is drawn in the landscape Review layout.
// THE ENGINE BRANCH: every launch passes ct_pool '3', so only the pooled review path runs; the single-worker path and the engineFail 'pool'|'all'|'review' fallbacks are not visited. The strip's values come from that pooled review, so its assertions DO depend on the engine branch.
// gates/regress/322-review-cmp-at-a-mate.js - THE COMPARISON STRIP (rev-cmp) AT A FORCED MATE: THE SECOND LINE PRINTS ITS OWN VALUE, NOT
// ARITHMETIC ON THE CLAMPED 99. TC-R09e (US-R37 clause (3), the render site TC-R09d reads and could never exercise).
//
// WHY [#555 B1; jobs/review-mate-label-not-plus9-9, whatIsLeftCorrected_554: "an input on which rev-cmp renders at a mate ply (rev-cmp is
// read, not exercised)"]: rev-cmp is drawn only on a SIDEWAYS review (chess.jsx `_stripH=(wide&&!anaMode)?20:0`), and gate 20's TC-R09d
// walks its mate plies at kunal761, upright, so the strip rendered on none of them in any run. Exercised sideways (761x375) over Edward
// Lasker v Thomas 1912 on the bundle before this build (trial a506f7de9f65), the strip printed, at plies where White has a forced mate:
//   ply 21 'Qxh7+ mate O-O -mate'   ply 23 'Nxf6+ mate Ng4 -mate'   ply 25 'Neg4+ mate Nfg4+ -mate'   ply 29 'g3+ mate Ne5 +97.0'
// - a mate FOR BLACK as the value of three White second lines that are not mates at all, and a ninety-seven-pawn number for a second line
// that is a mate two moves longer. The cause: the strip rebuilt the second line's value as evalBefore - altDrop/100, and at a forced mate
// evalBefore is the clamp's 99, not the mate score the drop was measured from. The fix stores the second line's own clamped value (altEv)
// on the review row and prints that; a row stored before it falls back to the drop's own mate threshold (9000, dropTxt's).
// WHAT IT READS: the bundle under test (CT_APP) at 761x375 (w761h375), ct_pool 3. Every ply of the game is visited; at each the strip's
// text is read with the stored row (window.__ctReview.analysis[ply-1]: evalBefore, altSan, altDrop, White's view, pawns and centipawns).
//  TC-R09e-a DENOMINATOR the strip rendered with a second line on at least three plies where the stored evaluation before the move is a
//            forced mate (|evalBefore| = 99), at least one whose second line is also a mate (altDrop < 9000) and one whose is not (>= 9000),
//            and on at least ten plies that are not mates.
//  TC-R09e-b at a stored mate, a second line that is also a mate (altDrop < 9000) prints 'mate' with the SAME side's sign, never a number.
//  TC-R09e-c at a stored mate, a second line that is not a mate (altDrop >= 9000) prints a number, never 'mate' or '-mate', and the number
//            is under the clamp (|v| < 99).
//  TC-R09e-d away from mates the second line's number agrees with evalBefore -/+ altDrop/100 (the mover's frame) to 0.11, so the stored
//            value is in White's frame and at the same scale as the rest of the strip.
//  TC-R09e-e the played move's value at a stored mate after it (|evalAfter| = 99) reads 'mate' with that sign.
// KNOW ITS LIMIT: which second line Stockfish names, and its drop, vary a little between runs; the assertions are over the classes the
// stored row puts each ply in, read in the same run, and the denominator says how many of each class were reached.
// CONTROL-RECORD: 51099e9c 2026-12-08 total=8 red=2 scope=trial:a506f7de9f65 how=#555 B1 (jobs/review-mate-label-not-plus9-9): the bundle before the fix (the strip computed evalBefore - altDrop/100) - TC-R09e-b red (ply 29 '+97.0') and TC-R09e-c red (plies 21, 23, 25 '-mate'); this build's tree 8/0 (trial ce079b063779). Written by the run at merge from the seat's report. [cited at 51099e9c, the first commit carrying the gate under its number; run at a4f3a9a9, the head before the gate was committed; its L.say lines are identical at every commit of its history (log --follow), #555 B2 batch 16]
const L=require('../lib');
const R=require('../drive/review');
const LASKER='[Event "London"] [White "Edward Lasker"] [Black "George Thomas"] [Result "1-0"] 1. d4 e6 2. Nf3 f5 3. Nc3 Nf6 4. Bg5 Be7 5. Bxf6 Bxf6 6. e4 fxe4 7. Nxe4 b6 8. Ne5 O-O 9. Bd3 Bb7 10. Qh5 Qe7 11. Qxh7+ Kxh7 12. Nxf6+ Kh6 13. Neg4+ Kg5 14. h4+ Kf4 15. g3+ Kf3 16. Be2+ Kg2 17. Rh2+ Kg1 18. Kd2# 1-0';
const geo='w761h375';
L.run(async()=>{
  const b=await L.launch(L.geoOpts({geo,name:'g322-cmp-mate',store:{ct_pool:'3',ct_evalgraph:'0'}}));await b.open();
  L.note('bundle on the page: '+(await b.stamp()));
  let ok=true;try{await b.tile('Review');await R.importPgn(b,LASKER);await R.startReview(b);}catch(e){ok=false;L.note('import: '+String(e.message||e).slice(0,160));}
  const an=ok?await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.analysis?r.analysis.map(a=>({eb:a.evalBefore,ea:a.evalAfter,alt:a.altSan||'',ad:a.altDrop,best:a.bestSan||''})):null;}):null;
  L.say(ok&&!!an&&an.length===35,geo+': TC-R09e PRECONDITION Lasker v Thomas is analysed and reviewed sideways ('+(an?an.length:0)+' plies)');
  if(!an){await b.close();return;}
  const rows=[];
  for(let p=1;p<=an.length;p++){
    await R.goPly(b,p);await b.page.waitForTimeout(250);
    const r=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-cmp"]');if(!c)return null;
      return [...c.children].map(s=>{const k=s.children;return {san:k[0]?k[0].innerText.trim():'',val:k[1]?k[1].innerText.trim():'',tag:k[2]?k[2].innerText.trim():''};});});
    rows.push({p,a:an[p-1],cmp:r});
  }
  L.say(b.errs.length===0,geo+': TC-R09e zero app errors',b.errs.slice(0,3));
  await b.close();
  L.note('TC-R09e readings: '+JSON.stringify(rows.map(r=>({p:r.p,eb:r.a.eb,ea:r.a.ea,ad:r.a.ad,alt:r.a.alt,cmp:r.cmp&&r.cmp.map(x=>x.san+' '+x.val).join(' | ')}))));
  const withAlt=rows.filter(r=>r.cmp&&r.cmp.length===2&&r.a.alt&&r.a.ad!=null&&r.cmp[1].san.replace(/[+#]/g,'')===r.a.alt.replace(/[+#]/g,''));
  const atMate=withAlt.filter(r=>Math.abs(r.a.eb)>=99),altMate=atMate.filter(r=>r.a.ad<9000),altNum=atMate.filter(r=>r.a.ad>=9000);
  const away=withAlt.filter(r=>Math.abs(r.a.eb)<99&&r.a.ad<9000);
  L.say(atMate.length>=3&&altMate.length>=1&&altNum.length>=1&&away.length>=10,geo+': TC-R09e-a DENOMINATOR the strip drew a second line on '+atMate.length+' plies at a stored mate ('+altMate.length+' whose second line is a mate, '+altNum.length+' whose is not) and on '+away.length+' plies away from mates ('+rows.filter(r=>r.cmp).length+' of '+rows.length+' plies drew the strip)',{atMate:atMate.map(r=>r.p),altMate:altMate.map(r=>r.p),altNum:altNum.map(r=>r.p)});
  const MATE=/^-?mate$/,NUM=/^[+-]\d+\.\d$/;
  const sgn=(v)=>v>0?'mate':'-mate';
  const badB=altMate.filter(r=>r.cmp[1].val!==sgn(r.a.eb));
  L.say(altMate.length>0&&badB.length===0,geo+': TC-R09e-b at a stored mate, a second line that is also a mate prints "'+'mate'+'" for the same side, never a number: '+badB.length+' of '+altMate.length+' did not',badB.map(r=>({p:r.p,eb:r.a.eb,ad:r.a.ad,printed:r.cmp[1].san+' '+r.cmp[1].val})));
  const badC=altNum.filter(r=>!(NUM.test(r.cmp[1].val)&&Math.abs(parseFloat(r.cmp[1].val))<99));
  L.say(altNum.length>0&&badC.length===0,geo+': TC-R09e-c at a stored mate, a second line that is NOT a mate prints a number under the clamp, never "mate"/"-mate": '+badC.length+' of '+altNum.length+' did not',badC.map(r=>({p:r.p,eb:r.a.eb,ad:r.a.ad,printed:r.cmp[1].san+' '+r.cmp[1].val})));
  const badD=away.filter(r=>{const m=(r.p%2===1)?'w':'b';const want=m==='w'?(r.a.eb-r.a.ad/100):(r.a.eb+r.a.ad/100);const v=parseFloat(r.cmp[1].val);return !(NUM.test(r.cmp[1].val)&&Math.abs(v-want)<=0.11);});
  L.say(away.length>0&&badD.length===0,geo+': TC-R09e-d away from mates the second line agrees with evalBefore -/+ altDrop/100 in the mover\'s frame to 0.11: '+badD.length+' of '+away.length+' did not',badD.map(r=>({p:r.p,eb:r.a.eb,ad:r.a.ad,printed:r.cmp[1].val})));
  const played=rows.filter(r=>r.cmp&&Math.abs(r.a.ea)>=99);
  const badE=played.filter(r=>r.cmp[0].val!==sgn(r.a.ea));
  L.say(played.length>=3&&badE.length===0,geo+': TC-R09e-e the played move\'s value after a stored mate reads "mate" with its sign: '+badE.length+' of '+played.length+' did not',badE.map(r=>({p:r.p,ea:r.a.ea,printed:r.cmp[0].val})));
},'322-review-cmp-at-a-mate');
