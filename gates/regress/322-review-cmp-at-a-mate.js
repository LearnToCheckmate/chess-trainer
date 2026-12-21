'use strict';
// GEOMETRY [#557 B2]: sideways (761x375, his phone turned) AND upright (kunal761, his phone): the three best-move cards (rev-line-card)
// are drawn at every Review position in both, sideways in one 44 row (batch 18 RV42) and upright stacked (#554 q19 C).
// THE ENGINE BRANCH: every launch passes ct_pool '3', so only the pooled review path runs for the STORED rows; the cards are a live
// MultiPV 3 read of the position on screen (makeBestLines), so their values come from that read, compared against the pooled rows.
// gates/regress/322-review-cmp-at-a-mate.js - THE SECOND LINE'S VALUE AT A FORCED MATE PRINTS ITS OWN VALUE, NEVER ARITHMETIC ON THE
// CLAMPED 99. TC-R09e (US-R37 clause (3)). The file keeps its name (gate-manifest row, pairs job); its subject is unchanged.
//
// RE-TARGETED AT #557 [batch 18, B2]: RV42 (sideways Review take 4, merged 6fe9159a) removed the comparison strip (rev-cmp) this gate
// read - sideways, the three best moves take the comparison line's place - so on c44be768 the gate went red at its precondition with no
// strip on any ply. Its subject still applies: the second line's value is now printed on card 2 (and card 3) of the best three, at every
// position, sideways and upright. Read on c44be768 (trial 49c69cf67fef) over Edward Lasker v Thomas 1912, sideways, the cards print the
// right thing at every mate position (no app defect): ply 20 'Qxh7+ M9 | O-O +0.7 | Nxf6+ +0.6', ply 23 'Kh6 M5 | Kh8 M1', ply 24
// 'Neg4+ M5 | Nfg4+ +0.6 | Ng8+ -2.4', ply 28 'g3+ M3 | Ne5 M5 | Nh2 +3.8'. The cards at ply p show the lines of the position AFTER ply p,
// which is the position the stored row analysis[p] (the move played from it, ply p+1) was graded in: its evalBefore, altSan, altDrop and
// altEv (#555 B1's second line's own value, White's frame, pawns clamped to 99) describe the same position's best and second lines.
// WHAT IT READS: the bundle under test (CT_APP) at 761x375 and kunal761, ct_pool 3. Every ply 0..34 is visited; at each the cards' move and
// score text is read (after rev-lines leaves 'pending') beside the stored row. White is at the bottom (the scores' povTxt is identity).
//  TC-R09e-a DENOMINATOR at least three positions at a stored forced mate (|evalBefore| = 99) show a non-best card (rank 2 or 3) whose move
//            is the stored second line (altSan), at least one where that line is also a mate (|altEv| = 99) and one where it is not, and
//            at least ten positions away from mates show a card whose move is the stored second line.
//  TC-R09e-b at a stored mate, the stored second line that is also a mate prints a mate label (M<n>) for the SAME side, never a number;
//            and no card at a stored mate prints a mate label for the other side (the old strip's '-mate' on White second lines).
//  TC-R09e-c at a stored mate, the stored second line that is not a mate prints a number, never a mate label, under the clamp (|v| < 99)
//            and in sign and scale with its stored value (|v - altEv| <= 2.0: two engine reads, a depth apart).
//  TC-R09e-d away from mates the card holding the stored second line agrees with its stored altEv to 0.5 (White's frame, pawns).
//  TC-R09e-e card 1 at a stored mate prints a mate label with the stored mate's sign.
// KNOW ITS LIMIT: which lines Stockfish names, and their scores, vary a little between runs and between the review's read and the cards'
// read; the classes are taken from the stored row in the same run, and the denominator says how many of each were reached.
// HISTORY: the gate as #555 B1 wrote it (rev-cmp, sideways only) is described below and its record is its first CONTROL-RECORD.
// WAS: GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: sideways only (761x375, his phone turned): the comparison strip it reads (rev-cmp) is drawn in the landscape Review layout.
// WAS: THE ENGINE BRANCH: every launch passes ct_pool '3', so only the pooled review path runs; the single-worker path and the engineFail 'pool'|'all'|'review' fallbacks are not visited. The strip's values come from that pooled review, so its assertions DO depend on the engine branch.
// WAS: gates/regress/322-review-cmp-at-a-mate.js - THE COMPARISON STRIP (rev-cmp) AT A FORCED MATE: THE SECOND LINE PRINTS ITS OWN VALUE, NOT
// WAS: ARITHMETIC ON THE CLAMPED 99. TC-R09e (US-R37 clause (3), the render site TC-R09d reads and could never exercise).
//
// WAS: WHY [#555 B1; jobs/review-mate-label-not-plus9-9, whatIsLeftCorrected_554: "an input on which rev-cmp renders at a mate ply (rev-cmp is
// WAS: read, not exercised)"]: rev-cmp is drawn only on a SIDEWAYS review (chess.jsx `_stripH=(wide&&!anaMode)?20:0`), and gate 20's TC-R09d
// WAS: walks its mate plies at kunal761, upright, so the strip rendered on none of them in any run. Exercised sideways (761x375) over Edward
// WAS: Lasker v Thomas 1912 on the bundle before this build (trial a506f7de9f65), the strip printed, at plies where White has a forced mate:
// WAS:   ply 21 'Qxh7+ mate O-O -mate'   ply 23 'Nxf6+ mate Ng4 -mate'   ply 25 'Neg4+ mate Nfg4+ -mate'   ply 29 'g3+ mate Ne5 +97.0'
// WAS: - a mate FOR BLACK as the value of three White second lines that are not mates at all, and a ninety-seven-pawn number for a second line
// WAS: that is a mate two moves longer. The cause: the strip rebuilt the second line's value as evalBefore - altDrop/100, and at a forced mate
// WAS: evalBefore is the clamp's 99, not the mate score the drop was measured from. The fix stores the second line's own clamped value (altEv)
// WAS: on the review row and prints that; a row stored before it falls back to the drop's own mate threshold (9000, dropTxt's).
// WAS: WHAT IT READS: the bundle under test (CT_APP) at 761x375 (w761h375), ct_pool 3. Every ply of the game is visited; at each the strip's
// WAS: text is read with the stored row (window.__ctReview.analysis[ply-1]: evalBefore, altSan, altDrop, White's view, pawns and centipawns).
// WAS:  TC-R09e-a DENOMINATOR the strip rendered with a second line on at least three plies where the stored evaluation before the move is a
// WAS:            forced mate (|evalBefore| = 99), at least one whose second line is also a mate (altDrop < 9000) and one whose is not (>= 9000),
// WAS:            and on at least ten plies that are not mates.
// WAS:  TC-R09e-b at a stored mate, a second line that is also a mate (altDrop < 9000) prints 'mate' with the SAME side's sign, never a number.
// WAS:  TC-R09e-c at a stored mate, a second line that is not a mate (altDrop >= 9000) prints a number, never 'mate' or '-mate', and the number
// WAS:            is under the clamp (|v| < 99).
// WAS:  TC-R09e-d away from mates the second line's number agrees with evalBefore -/+ altDrop/100 (the mover's frame) to 0.11, so the stored
// WAS:            value is in White's frame and at the same scale as the rest of the strip.
// WAS:  TC-R09e-e the played move's value at a stored mate after it (|evalAfter| = 99) reads 'mate' with that sign.
// WAS: KNOW ITS LIMIT: which second line Stockfish names, and its drop, vary a little between runs; the assertions are over the classes the
// WAS: stored row puts each ply in, read in the same run, and the denominator says how many of each class were reached.
// WAS (the rev-cmp gate, retired with the strip; not this gate's control): 51099e9c 2026-12-08 total=8 red=2 scope=trial:a506f7de9f65 how=#555 B1 (jobs/review-mate-label-not-plus9-9): the bundle before the fix (the strip computed evalBefore - altDrop/100) - TC-R09e-b red (ply 29 '+97.0') and TC-R09e-c red (plies 21, 23, 25 '-mate'); this build's tree 8/0 (trial ce079b063779). Written by the run at merge from the seat's report. [cited at 51099e9c, the first commit carrying the gate under its number; run at a4f3a9a9, the head before the gate was committed; its L.say lines are identical at every commit of its history (log --follow), #555 B2 batch 16]
// CONTROL-RECORD: 40ba2c55 2026-12-21 total=15 red=4 scope=trial:739c2497a612 how=#557 B2 re-target, pairs break second-card-from-the-clamped-99 (where card 1 is a mate, the later cards' values rebuilt as card 1's 99 minus a drop from the mate score): TC-R09e-b (wrong side's mate) and TC-R09e-c (non-mate second line printed '-M1') red at w761h375 and kunal761; the tree 15/0 (trial 4a7afa9631a6)
// CONTROL-RECORD: 40ba2c55 2026-12-21 total=15 red=4 scope=trial:1ef7df3fcfd7 how=#557 B2 re-target, pairs break mate-label-dropped (a mate line prints '+99.0'): TC-R09e-b and TC-R09e-e red at w761h375 and kunal761
// CONTROL-RECORD: 40ba2c55 2026-12-21 total=15 red=2 scope=trial:40cc152b83c7 how=#557 B2 re-target, pairs break cards-in-the-movers-frame (cp scores left in the side to move's frame): TC-R09e-d red at w761h375 and kunal761
const L=require('../lib');
const R=require('../drive/review');
const LASKER='[Event "London"] [White "Edward Lasker"] [Black "George Thomas"] [Result "1-0"] 1. d4 e6 2. Nf3 f5 3. Nc3 Nf6 4. Bg5 Be7 5. Bxf6 Bxf6 6. e4 fxe4 7. Nxe4 b6 8. Ne5 O-O 9. Bd3 Bb7 10. Qh5 Qe7 11. Qxh7+ Kxh7 12. Nxf6+ Kh6 13. Neg4+ Kg5 14. h4+ Kf4 15. g3+ Kf3 16. Be2+ Kg2 17. Rh2+ Kg1 18. Kd2# 1-0';
const GEOS=(process.env.CT_G322_GEOS||'w761h375,kunal761').split(',');
const bare=(s)=>String(s||'').replace(/^\d+\.+\s*/,'').replace(/[+#]/g,'');
const MATE=/^(-?)M(\d+)$/,NUM=/^[+-]?\d+\.\d$/;
L.run(async()=>{
 for(const geo of GEOS){
  const b=await L.launch(L.geoOpts({geo,name:'g322-cards-mate',store:{ct_pool:'3',ct_evalgraph:'0'}}));await b.open();
  L.note(geo+': bundle on the page: '+(await b.stamp()));
  let ok=true;try{await b.tile('Review');await R.importPgn(b,LASKER);await R.startReview(b);}catch(e){ok=false;L.note('import: '+String(e.message||e).slice(0,160));}
  const an=ok?await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.analysis?r.analysis.map(a=>({eb:a.evalBefore,alt:a.altSan||'',ad:a.altDrop,aev:(typeof a.altEv==='number')?a.altEv:null})):null;}):null;
  L.say(ok&&!!an&&an.length===35,geo+': TC-R09e PRECONDITION Lasker v Thomas is analysed and reviewed ('+(an?an.length:0)+' plies)');
  if(!an){await b.close();continue;}
  const rows=[];
  for(let p=0;p<an.length;p++){
    if(p>0)await R.goPly(b,p);
    await b.page.waitForFunction(()=>{const e=document.querySelector('[data-ct="rev-lines"]');return e&&e.getAttribute('data-state')!=='pending';},null,{timeout:25000}).catch(()=>{});
    await b.page.waitForTimeout(150);
    const r=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-lines"]');if(!e)return null;
      return {st:e.getAttribute('data-state'),cards:[...e.querySelectorAll('[data-ct="rev-line-card"]')].map(c=>({san:((c.querySelector('[data-ct="rev-line-first"]')||{}).innerText||'').trim(),val:((c.querySelector('[data-ct="rev-line-score"]')||{}).innerText||'').trim()}))};});
    rows.push({p,a:an[p],r});
  }
  L.say(b.errs.length===0,geo+': TC-R09e zero app errors',b.errs.slice(0,3));
  await b.close();
  L.note(geo+': TC-R09e readings: '+JSON.stringify(rows.map(x=>({p:x.p,eb:x.a.eb,alt:x.a.alt,ad:x.a.ad,aev:x.a.aev,cards:x.r&&x.r.cards.map(c=>c.san+' '+c.val).join(' | ')}))));
  const ready=rows.filter(x=>x.r&&x.r.st==='ready'&&x.r.cards.length&&x.r.cards[0].val);
  // the card holding the stored second line (any rank; at a mate, rank 2 or 3 - the second line is not the best one there)
  const withAlt=ready.map(x=>{const k=x.a.alt?x.r.cards.findIndex(c=>c.val&&bare(c.san)===bare(x.a.alt)):-1;return k>=0&&x.a.aev!=null?{...x,k,c:x.r.cards[k]}:null;}).filter(Boolean);
  const atMate=withAlt.filter(x=>Math.abs(x.a.eb)>=99&&x.k>=1),altMate=atMate.filter(x=>Math.abs(x.a.aev)>=99),altNum=atMate.filter(x=>Math.abs(x.a.aev)<99);
  const away=withAlt.filter(x=>Math.abs(x.a.eb)<99&&Math.abs(x.a.aev)<99);
  L.say(atMate.length>=3&&altMate.length>=1&&altNum.length>=1&&away.length>=10,geo+': TC-R09e-a DENOMINATOR the stored second line is on a card at '+atMate.length+' stored-mate positions ('+altMate.length+' where it is a mate, '+altNum.length+' where it is not) and at '+away.length+' positions away from mates ('+ready.length+' of '+rows.length+' positions drew their cards)',{atMate:atMate.map(x=>x.p),altMate:altMate.map(x=>x.p),altNum:altNum.map(x=>x.p)});
  const side=(v)=>v>0?'':'-';
  const badB=altMate.filter(x=>{const m=x.c.val.match(MATE);return !(m&&m[1]===side(x.a.eb));});
  const wrongSide=ready.filter(x=>Math.abs(x.a.eb)>=99).flatMap(x=>x.r.cards.map((c,k)=>({p:x.p,k,c,eb:x.a.eb}))).filter(o=>{const m=o.c.val.match(MATE);return m&&m[1]!==side(o.eb);});
  L.say(altMate.length>0&&badB.length===0&&wrongSide.length===0,geo+': TC-R09e-b at a stored mate, a second line that is also a mate prints M<n> for the same side, never a number ('+badB.length+' of '+altMate.length+' did not), and no card there prints a mate for the other side ('+wrongSide.length+' did)',{badB:badB.map(x=>({p:x.p,eb:x.a.eb,aev:x.a.aev,printed:x.c.san+' '+x.c.val})),wrongSide:wrongSide.map(o=>({p:o.p,rank:o.k+1,printed:o.c.san+' '+o.c.val}))});
  const badC=altNum.filter(x=>{const v=parseFloat(x.c.val);return !(NUM.test(x.c.val)&&Math.abs(v)<99&&Math.abs(v-x.a.aev)<=2.0);});
  L.say(altNum.length>0&&badC.length===0,geo+': TC-R09e-c at a stored mate, a second line that is NOT a mate prints a number under the clamp, in sign and scale with its stored value (2.0), never M<n>: '+badC.length+' of '+altNum.length+' did not',badC.map(x=>({p:x.p,eb:x.a.eb,aev:x.a.aev,printed:x.c.san+' '+x.c.val})));
  const badD=away.filter(x=>{const v=parseFloat(x.c.val);return !(NUM.test(x.c.val)&&Math.abs(v-x.a.aev)<=0.5);});
  L.say(away.length>0&&badD.length===0,geo+': TC-R09e-d away from mates the card holding the stored second line agrees with its stored value to 0.5 (White\'s frame): '+badD.length+' of '+away.length+' did not',badD.map(x=>({p:x.p,aev:x.a.aev,printed:x.c.san+' '+x.c.val})));
  const mates=ready.filter(x=>Math.abs(x.a.eb)>=99);
  const badE=mates.filter(x=>{const m=x.r.cards[0].val.match(MATE);return !(m&&m[1]===side(x.a.eb));});
  L.say(mates.length>=10&&badE.length===0,geo+': TC-R09e-e card 1 at a stored mate prints M<n> with the stored mate\'s sign: '+badE.length+' of '+mates.length+' did not',badE.map(x=>({p:x.p,eb:x.a.eb,printed:x.r.cards[0].san+' '+x.r.cards[0].val})));
 }
},'322-review-cmp-at-a-mate');
