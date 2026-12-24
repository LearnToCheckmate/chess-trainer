'use strict';
// gates/regress/259-pz-wrong-line-clears-the-board.js - ON HIS PHONE A PUZZLE'S LONG WRONG-MOVE LINE COVERS NO SQUARE OF THE BOARD.
// TC-R480..TC-R481 (US-R82). #554 B2, jobs/the-puzzle-wrong-move-banner-covers-the-top-of-the-board-on-his-phone-since-553-and-rank-8-on-short-phones-2026-11-27.
//
// WHY: #553 (5f9b213b, gate 211) showed a wrong-move line too long for the one-line Puzzles verdict row (under 820 tall) whole, as a fixed
// overlay placed FROM THE ROW'S TOP. Two lines are 46.4px and the row is 30, so at 375x761 the overlay ran 133-179.4 against a board top of
// 173: 6.4px over rank 8, a regression (main #552 kept the line in the row, 10px clear). The fix grows the overlay UP from the row's bottom.
// WHAT IT READS: the bundle under test (CT_APP). Home -> Puzzles -> Start training (the first puzzle, a back-rank mate in 2), then Kf1 twice
// (gate 211's drive: two wrong moves, the second line 'Kf1 is not a check, and the mate needs one now. Tap 👁 to see the move.'), each read
// 0.9 s after the move. At 375x761 (kunal761, his insets) and 375x730 (kunal730), classic and medieval skins.
// RE-KEYED [batch 18 LY26, jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20, his 'Yes, as drawn' on
// picture H, Sat 19 Dec 2026]: the line is in the white bubble on the board's top edge now, on every phone (it was pz-row-over, or a42's pz-overlay on a short
// one). It is read with drive/puzzles' said(): the bubble found by its colour and its words, never by a hook.
// TC-R480 each wrong-move line's bubble ends at or above the board's top edge (the painted 8x8 grid, L's board()) and overlaps no part of the board, and the
//         second line - the one that overflowed the old row - is the two-line one, taller than that row's 30.
// TC-R481 and the card under it shows no line and no chip cut by the bubble's top edge. (It read 'it leaves the motif chips clear'; picture H draws the bubble
//         over the chips, and his words are 'while open it covers the task card' - what must not happen is half a line showing over its edge.)
// TC-R500 [#554 B2, item 95, his Desk answer C of 1 Dec 2026]: on a SHORT phone (375x679 'kunal' and 320x568 'se', classic and medieval) the same: it ends
//         at or above the board top, it is whole (every character painted, nothing left to scroll to), and it is on screen, under the top row (top >= 0).
// TC-R501 and the board does not move: its rect (top, left, width) after each wrong move is the rect it had before the first.
// Before C the short-phone overlay sat at top:_br.top+6 and covered rank 8 by 58.4px (76.6px for the two-line message at 320x568).
// CT_G259_SHORT narrows the short-phone geometries.
// CT_G259_GEOS / CT_G259_SKINS narrow a run (a subset is never the whole gate).
// ON THE FIX: 29 pass, 0 fail on trial 305df8bc1173 (B2 worktree, chess.jsx pz-row-over bottom-anchored), 1 Dec 2026; the a42 notes read
// 58.4px over at 375x679 and 58.4/76.6px at 320x568, as on the control.
// CONTROL-RECORD: 02cbe6f0 2026-12-01 total=29 red=8 scope=trial:2657a0e44de7 how=the lead head before the fix (pz-row-over placed top:_rq.top): TC-R480 'ends at or above the board top' red at both moves x both skins x both geometries (179.4 vs 173, 6.4px over); TC-R481 stays green there (top 133) and is controlled by the pairs break 259-row-over-climbs-onto-the-chips (red at 86.6 vs 112)
// CONTROL-RECORD: 957e1c3d 2026-12-01 total=53 red=8 scope=trial:e55be214bb16 how=#554 B2 item 95, the tree before his answer C (the short-phone overlay at top:_br.top+6): TC-R500 'note sits above the board' red at both moves x both skins at 375x679 (110-162.4 vs 104, 58.4px over) and 320x568 (58.4 and 76.6px over). TC-R501 (the board keeps its rect) stays green there; it is the gate-211 TC-R344 property, controlled by the pairs break g211-overlay-in-flow
// CONTROL-RECORD: a685175e 2026-12-08 total=49 red=8 scope=trial:43db10050189 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/the-puzzle-wrong-move-banner-covers-the-top-of-the-board-on-his-phone-since-553-and-rank-8-on-short-phones-2026-11-27--554.json, run at base 15c04624; the real tree bundle 7678d758e96c passed every checked line): break row-over-from-the-row-top, the #553 placement: the overlay hangs down from the row's top, so two lines end at 179.4 against a board top of 173 - red: TC-R480
// CONTROL-RECORD: a685175e 2026-12-08 total=49 red=8 scope=trial:0223f3be8944 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/the-puzzle-wrong-move-banner-covers-the-top-of-the-board-on-his-phone-since-553-and-rank-8-on-short-phones-2026-11-27--554.json, run at base 15c04624; the real tree bundle 7678d758e96c passed every checked line): break row-over-climbs-onto-the-chips, an over-correction: the overlay anchored 30px higher clears the board but covers the motif chips (top 86.6 vs chips end 112) - red: TC-R481
// CONTROL-RECORD: a685175e 2026-12-08 total=49 red=8 scope=trial:f57b537e4cc8 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/the-puzzle-wrong-move-banner-covers-the-top-of-the-board-on-his-phone-since-553-and-rank-8-on-short-phones-2026-11-27--554-short.json, run at base 15c04624; the real tree bundle c85c4251b27f passed every checked line): break short-note-back-over-the-board, the short-phone note goes back to top:_br.top+6, over rank 8 by 58.4px (76.6px for the two-line message at 320x568) - red: TC-R500
// CONTROL-RECORD: 87ff3ade 2026-12-23 total=49 red=4 scope=trial:d86594f66314 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--259.json, break the-wrong-move-line-is-left-on-the-card-too: the row under the puzzle's card draws the wrong move's line again, under the bubble that says it - red: TC-R480; the real code (bundle bde87cf1d974) 49 of 49 in the same run
const L=require('../lib');
const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G259_GEOS||'kunal761,kunal730').split(',');
const SKINS=(process.env.CT_G259_SKINS||'classic,medieval').split(',');
const SHORT_GEOS=(process.env.CT_G259_SHORT||'kunal,se').split(',').filter(Boolean);
const lines=(b)=>Z.crosses(b);   /* QA49 (batch 18): the bubble's line AND any other line on the screen that starts with the cross - it was the bubble's line or nothing, so 'one element' could not fail */
async function drive(b){await Z.states['train'](b);await b.settle(800);const bd=await b.board();const out=[];
  const bds=[];for(let k=1;k<=2;k++){await b.move('g1','f1',0);await b.settle(900);out.push(await lines(b));bds.push(await b.board());}return {bd,out,bds};}
L.run(async()=>{
  for(const geo of GEOS)for(const sk of SKINS){
    const gn=L.GEOS[geo].w+'x'+L.GEOS[geo].h,tag=gn+' '+sk,med=sk==='medieval';
    const b=await L.launch(L.geoOpts({geo,name:'g259-'+geo+'-'+sk,...(med?{pro:true}:{}),store:med?{ct_skin:'2'}:{}}));await b.open();
    let r=null;try{r=await drive(b);}catch(e){L.note(tag+': drive threw: '+String(e&&e.message||e).slice(0,160));}
    const top=r&&r.bd?r.bd.y:null;
    L.say(!!r&&top!=null&&r.out.every(ls=>ls.length===1),tag+': TC-R480 PRECONDITION the first training puzzle took two wrong moves (Kf1, Kf1), each painted one cross line, board top '+top,r&&r.out);
    (r?r.out:[[],[]]).forEach((ls,i)=>{const x=ls[0];
      // the FIRST wrong move's words depend on how fast the engine answers ('Kf1 allows Ba6+ ...' two lines, or 'Kf1 isn't it. Try again ...'
      // one line, measured both on one bundle under load at #554 item 95), so only the SECOND - 'Kf1 is not a check ...', always two lines -
      // is held to being the overlay; the first is held to the board edge only
      if(i===1)L.say(!!x&&x.h>31&&x.sh>=38,tag+': TC-R480 wrong move 2 is the two-line one, in a bubble taller than the old 30px row ('+(x?x.h+'px, its words '+x.sh:'none')+')',x);
      L.say(!!x&&top!=null&&x.bot<=top+0.5&&!x.over,tag+': TC-R480 wrong move '+(i+1)+' line ends at or above the board top ('+(x?x.bot:'-')+' vs '+top+', '+(x&&top!=null?(x.bot-top).toFixed(1):'-')+'px over)',x);
      L.say(!!x&&x.cut.length===0,tag+': TC-R481 wrong move '+(i+1)+': no line and no chip of the card is cut by the bubble\'s top edge ('+(x?x.top+(x.cut.length?', CUT: '+x.cut.join(' | '):''):'-')+')',x&&{top:x.top,cut:x.cut});});
    await b.close();
  }
  for(const geo of SHORT_GEOS)for(const sk of SKINS){
    const gn=L.GEOS[geo].w+'x'+L.GEOS[geo].h,tag=gn+' '+sk,med=sk==='medieval';
    const b=await L.launch(L.geoOpts({geo,name:'g259s-'+geo+'-'+sk,...(med?{pro:true}:{}),store:med?{ct_skin:'2'}:{}}));await b.open();
    let r=null;try{r=await drive(b);}catch(e){L.note(tag+': drive threw: '+String(e&&e.message||e).slice(0,160));}
    const top=r&&r.bd?r.bd.y:null;
    L.say(!!r&&top!=null&&r.out.every(ls=>ls.length===1),tag+': TC-R500 PRECONDITION two wrong moves (Kf1, Kf1) each painted one cross line in the bubble; board top '+top,r&&r.out);
    (r?r.out:[[],[]]).forEach((ls,i)=>{const x=ls[0];
      L.say(!!x&&top!=null&&x.bot<=top+0.5&&!x.over&&x.top>=-0.5,tag+': TC-R500 wrong move '+(i+1)+' note sits above the board, on screen ('+(x?x.top+'-'+x.bot:'-')+' vs board top '+top+', '+(x&&top!=null?(x.bot-top).toFixed(1):'-')+'px over)',x);
      L.say(!!x&&x.chars>0&&x.painted===x.chars&&x.sh<=x.ch+1,tag+': TC-R500 wrong move '+(i+1)+' note is whole ('+(x&&x.painted)+' of '+(x&&x.chars)+' characters painted, scrollHeight '+(x&&x.sh)+', clientHeight '+(x&&x.ch)+')',x);});
    const same=(a,c)=>!!a&&!!c&&Math.abs(a.y-c.y)<0.6&&Math.abs(a.x-c.x)<0.6&&Math.abs(a.w-c.w)<0.6;
    L.say(!!r&&r.bds.length===2&&r.bds.every(x=>same(r.bd,x)),tag+': TC-R501 the board keeps its rect through both wrong moves ('+(r&&r.bd?[r.bd.x,r.bd.y,r.bd.w].join(','):'-')+')',r&&{bd:r.bd,bds:r.bds});
    await b.close();
  }
},'259-pz-wrong-line-clears-the-board');
