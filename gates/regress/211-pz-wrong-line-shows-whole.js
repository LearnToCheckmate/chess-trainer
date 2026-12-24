'use strict';
// gates/regress/211-pz-wrong-line-shows-whole.js - A PUZZLE'S WRONG-MOVE LINE SHOWS WHOLE ON HIS PHONE AND THE SMALL ONE, AND THE BOARD STAYS PUT.
// TC-R342..TC-R344 (US-R82; this quoted an unwritten story id until #554 B2 - TEST-CASES.md joins these rows to US-R82). #553 B3, jobs/puzzles-the-second-wrong-move-line-is-cut-on-his-phone-hiding-tap-the-eye-to-see-the-move-2026-11-18,
// Amber: flags/amber-553-pz-long-wrong-line-overlay.
//
// WHY: under 820 tall the Puzzles verdict row is one line (30px, #364). At 375x761 a wrong-move line longer than that row was cut with an
// ellipsis - the second wrong move on the first training puzzle read 'Kf1 is not a check, and the mate needs...' and lost 'Tap 👁 to see the
// move.' (scrollWidth 609 against 362). Gate 39's TC-R86c reads the line's TEXT, so it stayed green. This gate reads what SHOWS.
// WHAT IT READS: the bundle under test (CT_APP). Home -> Puzzles -> Start training (the first puzzle, a back-rank mate in 2), then Kf1 twice
// (two wrong moves). At 375x761 (kunal761, his insets) and 320x568, classic and medieval skins. The wrong-move line is found by its WORDS: every
// painted leaf whose text starts with the cross, wherever it is (the row, the a42 overlay at 320x568, or the #553 overlay over the row at 761).
// Read ~0.9 s after the move, inside the overlay's 2.2 s before it starts to fade.
// RE-KEYED [batch 18 LY26, jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20, his 'Yes, as drawn' on
// picture H]: the line is in the white bubble over the card now, at every height (it was the row, the #553 overlay or the a42 overlay), so it is read with
// drive/puzzles' said(): the bubble found by its colour and its words. What is asked of it is the same - whole, one box, on screen, the board where it was.
// TC-R342 each wrong-move line is in ONE painted box and shows whole: every character of it is painted inside the bubble with nothing left to scroll to, and
//         the box is inside the screen.
// TC-R343 the second wrong move reads 'Kf1 is not a check, and the mate needs one now. Tap 👁 to see the move.' in full - the instruction is there.
// TC-R344 the board has the rect it had before any wrong move (top, left, width), and that rect is the measured one: top 173, width 375 at
//         375x761; top 104, width 320 at 320x568 (measured on the head bundle 1b7693770035 before the fix and on the fix), so a fix that made
//         room by moving or shrinking the board is red even though the board does not move BETWEEN the two readings.
// CT_G211_GEOS=kunal761,se  CT_G211_SKINS=classic,medieval narrow a run (a subset is never the whole gate).
// CONTROL-RECORD: 53703f73 2026-12-01 total=36 red=3 scope=trial:b5749ca3e5a0 how=#554 B2 jobs/gate-211s-other-geometry-override-can-never-pass-because-its-pins-carry-two-geometries-2026-11-27, the wrong-move overlay in the page flow (position relative): run at CT_G211_GEOS=kunal761,se,short375,390,kunal in the classic skin, TC-R344 board-keeps-its-rect red at 320x568, 375x568 and 375x679 where the overlay is used; the same run on the real code passes all five geometries (before the pins, three of them were red on the pin line alone: 'top undefined, width undefined')
// CONTROL-RECORD: a685175e 2026-12-08 total=33 red=4 scope=trial:51cf07affa26 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/puzzles-the-second-wrong-move-line-is-cut-on-his-phone-hiding-tap-the-eye-to-see-the-move-2026-11-18.json, run at base 15c04624; the real tree bundle c47fe7159a80 passed every checked line): break the-row-cuts-the-line-again, the overflow measurement never marks a line, so at 375x761 the one-line row cuts it with an ellipsis again (the job's defect) - red: TC-R342
// CONTROL-RECORD: a685175e 2026-12-08 total=33 red=2 scope=trial:2e2bddbd6b7f how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/puzzles-the-second-wrong-move-line-is-cut-on-his-phone-hiding-tap-the-eye-to-see-the-move-2026-11-18.json, run at base 15c04624; the real tree bundle c47fe7159a80 passed every checked line): break a-two-line-row-moves-the-board, room made the other way: the row is 52px and wraps, so the line shows whole but the board sits 22px lower on every puzzle at 375x761 - it does not move between the readings, so only the measured pin sees it - red: TC-R344
// CONTROL-RECORD: a685175e 2026-12-08 total=33 red=4 scope=trial:eceec40a45bc how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/puzzles-the-second-wrong-move-line-is-cut-on-his-phone-hiding-tap-the-eye-to-see-the-move-2026-11-18.json, run at base 15c04624; the real tree bundle c47fe7159a80 passed every checked line): break the-second-line-drops-the-eye, a fix that shortens the second wrong-move line by dropping 'Tap 👁 to see the move.' - red: TC-R343
// CONTROL-RECORD: 5852cf4b 2026-12-11 total=33 red=4 scope=trial:73eff6f2a05f how=#555 B2x, THE SUBJECT REMOVED: the tree before the one board height (a33b4ddf's chess.jsx) - the four re-keyed TC-R344 pin lines red (the Puzzles board at 294.97 at 375x761 and 157 at 320x568, both skins, against 226 and 188), every other line green; with CT_G211_GEOS=short375,kunal,390 CT_G211_SKINS=classic the same trial reads 23/3 (105@372, 212.97, 363 against 132.5@375, 226, 226) and c8766586b794 26/0; the #555 bundle c8766586b794 33/0 at the default
// CONTROL-RECORD: 87ff3ade 2026-12-23 total=33 red=6 scope=trial:32b7cdc57e42 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--211.json, break the-wrong-move-line-is-left-on-the-card-too: the row under the puzzle's card draws the wrong move's line again, under the bubble that says it (his phone; a short phone has no such row) - red: TC-R342, TC-R343; the real code (bundle 9c3008d3c381) 33 of 33 in the same run
const L=require('../lib');
const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G211_GEOS||'kunal761,se').split(',');
const SKINS=(process.env.CT_G211_SKINS||'classic,medieval').split(',');
// #555 RE-KEYED TO THE ONE BOARD HEIGHT [jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his q18; gates 344 and 337]:
// the Puzzles board starts at 226 at 375x761, 375x679 and 390x844; at 320x568 at 188 and at 375x568 full width (375) at 132.5, where the
// board-size rule outranks the height - all MEASURED on the #555 bundle c8766586b794 with the wrong-move line up (classic), against the old pins
// (173, 104, 104@350, 104, 217) on a trial of a33b4ddf's chess.jsx (73eff6f2a05f, the tree before that job). The old row is kept beside it.
const PIN={'375x761':{top:226,w:375},'320x568':{top:138,w:320} /* RE-PINNED batch 18 LY24's short-phone part (his Desk 227: under 700 tall the count row is under the buttons and its 50 comes out of the slot above the board, the board full width): 188 -> 138, measured on trial cb5f93e73622 */,'375x568':{top:132.5,w:375},'375x679':{top:226,w:375},'390x844':{top:226,w:390}};   // was {'375x761':{top:173,w:375},'320x568':{top:104,w:320},'375x568':{top:104,w:350},'375x679':{top:104,w:375},'390x844':{top:217,w:390}} -   // the last three measured at #554 B2 on trial 96c417628f2c (the pre-fix head), classic and medieval alike [jobs/gate-211s-other-geometry-override-...-2026-11-27]
const SECOND=/^✗ Kf1 is not a check, and the mate needs one now\. Tap \u{1F441} to see the move\.$/u;
const lines=(b)=>Z.crosses(b);   /* QA49 (batch 18): the bubble's line AND any other line on the screen that starts with the cross - it was the bubble's line or nothing, so 'one element' could not fail */
// pinVerdict(pin, board) - the pin line's three branches as one pure function, so each can be driven without a browser [#554 B2, the
// orchestrator's verdict on jobs/gate-211s-other-geometry-override-can-never-pass-because-its-pins-carry-two-geometries-2026-11-27: 'a selftest
// arm for each branch of gate 211, the NOT CHECKED branch included']: 'pass' (a pin, the board on it), 'fail' (a pin, the board off it, or no
// board read), 'notchecked' (no pin for this geometry - a note, never a PASS and never a FAIL).
const pinVerdict=(P,bd)=>!P?'notchecked':(!!bd&&Math.abs(bd.y-P.top)<0.6&&Math.abs(bd.w-P.w)<0.6)?'pass':'fail';
const whole=(x)=>!!x&&x.chars>0&&x.painted===x.chars&&x.sh<=x.ch+1&&x.op>0.5&&x.l>=-0.5&&x.top>=-0.5&&x.r<=x.vw+0.5&&x.bot<=x.vh+0.5;
L.run(async()=>{
  // TC-R344 SELFTEST S1-S4: each branch of the pin line, driven through pinVerdict with fixture boards (no browser).
  L.say(pinVerdict(PIN['375x761'],{y:226,w:375.03})==='pass','TC-R344 SELFTEST S1 a pinned geometry whose board is on its pin reads pass');
  L.say(pinVerdict(PIN['375x761'],{y:232,w:375.03})==='fail','TC-R344 SELFTEST S2 a pinned geometry whose board moved reads fail');
  L.say(pinVerdict(PIN['375x761'],null)==='fail','TC-R344 SELFTEST S3 a pinned geometry with no board read reads fail, never pass');
  L.say(pinVerdict(PIN['999x999'],{y:173,w:375})==='notchecked','TC-R344 SELFTEST S4 a geometry with no pin reads NOT CHECKED, not fail and not pass');
  for(const geo of GEOS)for(const sk of SKINS){
    const gn=L.GEOS[geo].w+'x'+L.GEOS[geo].h,tag=gn+' '+sk,med=sk==='medieval';
    const b=await L.launch(L.geoOpts({geo,name:'g211-'+geo+'-'+sk,...(med?{pro:true}:{}),store:med?{ct_skin:'2'}:{}}));await b.open();
    let ok=true,bd0=null,l1=[],l2=[],bd1=null,bd2=null;
    try{await Z.states['train'](b);await b.settle(800);bd0=await b.board();
      await b.move('g1','f1',0);await b.settle(900);l1=await lines(b);bd1=await b.board();
      await b.move('g1','f1',0);await b.settle(900);l2=await lines(b);bd2=await b.board();}
    catch(e){ok=false;L.note(tag+': drive threw: '+String(e&&e.message||e).slice(0,160));}
    L.say(ok&&!!bd0&&l1.length>=1&&l2.length>=1,tag+': TC-R342 PRECONDITION the first training puzzle took two wrong moves (Kf1, Kf1) and each printed a cross line',{l1:l1.map(x=>x.t),l2:l2.map(x=>x.t)});
    L.say(l1.length===1&&whole(l1[0]),tag+': TC-R342 the first wrong-move line shows whole, one element, nothing cut ('+JSON.stringify(l1[0]||null)+')',l1);
    L.say(l2.length===1&&whole(l2[0]),tag+': TC-R342 the second wrong-move line shows whole, one element, nothing cut ('+JSON.stringify(l2[0]||null)+')',l2);
    L.say(l2.length===1&&SECOND.test(l2[0].t),tag+': TC-R343 the second wrong move says why and points at the eye, in full ("'+(l2[0]&&l2[0].t)+'")',l2[0]&&l2[0].t);
    const same=(a,c)=>!!a&&!!c&&Math.abs(a.y-c.y)<0.6&&Math.abs(a.x-c.x)<0.6&&Math.abs(a.w-c.w)<0.6;
    L.say(same(bd0,bd1)&&same(bd0,bd2),tag+': TC-R344 the board keeps its rect through both wrong moves ('+(bd0&&[bd0.x,bd0.y,bd0.w].join(','))+')',{bd0,bd1,bd2});
    // #554 B2, jobs/gate-211s-other-geometry-override-can-never-pass-because-its-pins-carry-two-geometries-2026-11-27: the pin is a MEASURED figure, so a
    // geometry with none is NOT CHECKED (a note, no PASS and no FAIL - the old line was red 'top undefined, width undefined' at every geometry the pin lacks), and
    // one with a pin is held to it. The pins below cover every geometry the CT_G211_GEOS override takes in this suite's usual columns.
    const P=PIN[gn],pv=pinVerdict(P,bd0);
    if(pv!=='notchecked')L.say(pv==='pass',tag+': TC-R344 and it is the measured board: top '+P.top+', width '+P.w+' ('+(bd0&&bd0.y)+', '+(bd0&&bd0.w)+') - no room was made by moving or shrinking it',bd0);
    else L.note(tag+': TC-R344 the measured-board pin is NOT CHECKED - no pin is recorded for '+gn+' (the board read top '+(bd0&&bd0.y)+', width '+(bd0&&bd0.w)+'); the board-keeps-its-rect line above is still checked');
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));   // the engine trap this suite allows by exact text (#356), as gate 39 does
    L.say(bad.length===0,tag+': TC-R342 no app errors',bad.slice(0,2));
    await b.close();
  }
},'211-pz-wrong-line-shows-whole');
