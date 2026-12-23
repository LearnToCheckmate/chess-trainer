'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where the drill's explanation box runs out of room first.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it reads a stored drill explanation and its box.
// gates/regress/115-drill-verdict-says-more.js - A DRILL EXPLANATION THAT RUNS PAST ITS BOX SAYS SO AND SCROLLS; THE BOX AND BOARD KEEP THEIR SIZE. TC-R193a..c, US-R126.
//
// WHY [#550, AUD-R13 of docs/app-audit-2026-11-11 (P1), via jobs/app-audit-findings-2026-11-11]: on the brilliant-moves drill, solved, the
// explanation was cut after a line and a half inside a box that scrolls with nothing saying so. Kunal's ruling on this box (gate 50):
// "Don't change the size just allow the player to scroll through the text" - so the box keeps its size and now SAYS there is more: a fade
// at its foot and a '▾ more' chip that scrolls it.
// RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026: 'What the app says after a move opens in the same white bubble as Game review and lessons ... x to
// close; while open it covers the task card, never the board']: the explanation is in the white bubble over the card, which takes the room it needs up to the screen's top and
// then scrolls inside itself; the chip went with the card's box (Game review's and the lessons' bubble has none: it fades its last line). The lines keep their ids and ask the
// same thing of the bubble. The explanation is longer than it was, so that it still runs past its room on both phones (the 156 characters it was fit whole on kunal761).
// WHAT IT ASSERTS, a one-card brilliant drill with a long explanation, solved, at kunal761 and se:
//  (a) TC-R193a the explanation runs past the bubble's room (DENOMINATOR), the lines that show are whole, and the bubble says there is more: its last line fades.
//  (b) TC-R193b all of it can be read: every character of it comes into the bubble by its own scroll, the last one painted once it is really scrolled to its end.
//  (c) TC-R193c solving did not move the board (same width and top as before the move) and the bubble is over none of it.
// CONTROL-RECORD: b443dd8 2026-11-11 total=11 red=4 scope=trial:e2b242330e84 how=#550 AUD-R13: the tree before the more chip (the round-3 fixes without it) - TC-R193a and TC-R193b red at kunal761 and se; the denominator, TC-R193c and the error lines green
// CONTROL-RECORD: 359de94 2026-11-13 total=11 red=2 scope=trial:aee112168086 how=#550 jobs/brilliant-drill-explanation-is-never-fully-readable-on-kunals-phone-2026-11-13: TC-R193b re-pointed from 'the tap scrolls' to 'one tap shows every line'; the tip bundle scrolls by part of the box, so TC-R193b is red at kunal761 and se, the rest green; on t4 28bf2e8d6190 11/0
// CONTROL-RECORD: b99f9465 2026-12-08 total=11 red=2 scope=trial:e02319328d52 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the tree before the gate's last change (d631bd1b's chess.jsx): the drill verdict's more does not show the whole explanation - red: TC-R193b; run against the trial bundle with CT_SRC that tree's chess.jsx
const L=require('../lib');const Z=require('../drive/puzzles');
const WHY='You gave up the queen to open the long diagonal, and the bishop then mates on h7 because the king has no square left and nothing can block the check in time. The queen is lost, but the mate comes first, so the sacrifice costs nothing: that is what makes the move Brilliant rather than a blunder. Look for a check that drags a defender off the square your next move needs, and count the squares the king has left before you give anything up.';
L.run(async()=>{
  for(const geo of ['kunal761','se']){
    const rows=[{fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',label:'Brilliant',played:'Kd1',ts:1791000000000,last:null,why:WHY,hint:'look up the file'}];
    const b=await L.launch(L.geoOpts({geo,name:'drill-more-'+geo,store:{ct_mybrilliancies:rows,ct_bril_reset_v1:'1',ct_bril_lib:'0',ct_pool:'3'}}));await b.open();   // batch 13 (jobs/brilliancy-library-and-motif-coverage-2026-09-23): since the famous-games shelf, the Your brilliant moves tile opens the library even for a store of one kind; this gate is about the DRILL, so its brilliant store seeds ct_bril_lib '0' and the tile starts the drill at once, as gate 72's stores have since #550 (gates 118 and 168 cover the library)
    let ok=true;try{await b.tile('Review');await b.settle(700);await b.tapText(/can you spot them again\?/,{wait:1500});await b.settle(800);}catch(e){ok=false;L.note(geo+': '+String(e).slice(0,100));}
    const bd0=ok?await b.board():null;if(ok){await b.move('b2','b7',1500);await b.settle(1200);}
    const m=ok?await Z.said(b):null;
    L.say(ok&&!!m&&/^🎉/.test(m.t)&&m.chars>0&&m.painted<m.chars,geo+': TC-R193 DENOMINATOR the solved explanation is in the white bubble and runs past its room ('+(m&&(m.painted+' of '+m.chars+' characters at rest, '+m.sh+'/'+m.ch))+')',m);
    L.say(!!m&&m.part===0&&m.fades===true,geo+': TC-R193a the lines that show are whole (characters cut by the edge: '+(m&&m.part)+') and the bubble says there is more: its last line fades ('+(m&&m.fades)+')',m);
    const e1=m?await Z.saidEnd(b):null;
    L.say(!!m&&!!e1&&/auto|scroll/.test(m.oy)&&m.reach===m.chars&&!e1.atRest&&e1.atBottom&&e1.moved>0,geo+': TC-R193b all of the explanation can be read: '+(m&&m.reach)+' of '+(m&&m.chars)+' characters come into the bubble by its scroll, the last one painted once it is scrolled '+(e1&&e1.moved)+'px to its end',{m,e1});
    const bd1=ok?await b.board():null;
    L.say(!!bd0&&!!bd1&&Math.abs(bd0.w-bd1.w)<0.6&&Math.abs(bd0.y-bd1.y)<0.6,geo+': TC-R193c solving did not move the board ('+(bd0&&bd0.w)+' at '+(bd0&&bd0.y)+')',{bd0,bd1});
    L.say(!!m&&!m.over&&m.top>=-0.5,geo+': TC-R193c and the bubble is on the screen, over no square of the board ('+(m&&m.top)+'..'+(m&&m.bot)+')',m);
    L.say(b.errs.length===0,geo+': TC-R193 zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'115-drill-verdict-says-more');
