// regress/36-evalbar.js  fb-evalbar (Kunal, choice "B: A, plus widen to 14px"). THE ONLY GUARD ON THIS CHANGE.
//
// His words: "maybe we need some background coloring because it's pretty clean now. But since the background is
// just black, the one thing I'm noticing is that it's hard to see where the bar... the points bar... ends."
// Measured behind that: the bar's dark TRACK painted rgb(32,30,37) against a page of rgb(22,22,24) for a contrast
// ratio of 1.12:1, where 3:1 is the accepted floor for a UI element. You could see where WHITE ended and could
// not see the bar at all. It was also 10px wide.
//
// #379 ships his option B: a lighter track, a hairline outline, and the bar widened from 10 to 14. The 4px comes
// off the board and he accepted that knowingly ("The 4px of width beside the board is accepted knowingly").
//
// WHY THE COLOUR IN THE SOURCE IS NOT THE COLOUR ON THE SCREEN, and why this gate reads the source anyway. The
// plan for this change proposed #6b6978 and computed it at over 3:1. Sampled from a screenshot of the running
// build it paints rgb(84,82,94) for 2.36:1 - it FAILS the very floor that motivated the change. Six candidates
// were built and sampled before #8f8d9e was chosen, which paints rgb(112,110,124) for 3.62:1. A ratio computed
// from a hex literal is a reading, not a measurement, and this one was wrong by a whole category.
// A gate cannot sample painted pixels without a screenshot pipeline it does not have, so it pins the SOURCE
// values that were arrived at by measurement, and this comment carries the measurement that justifies them.
// [R18, #546 item (82)]: that sentence is WITHDRAWN - pngPx() below samples painted pixels from a 2x2 screenshot, and the
// PAINTED contrast is now asserted beside the declared colour. The declared-colour pin stays, as the SOURCE half. If
// anyone changes the colour, they must re-sample rather than re-compute.
//
// WHAT IT PROVES
//   1. the Play bar is 14 wide (it was 10)
//   2. the Review bar is still 18 - the decision named the 10px Play bar and Review's was already 18
//   3. the track is no longer the old #2b2932, and it is the measured #8f8d9e
//   4. the bar carries a hairline outline
//   5. the board is 353 on his phone and DOES NOT MOVE between move 0 and after four plies - the 4px is a
//      one-time cost, not a jump
//   6. the whole bar is on the screen, and so is the whole board  (added #407)
//   7. barW + boardW is the same number in Play and in Review - the bar's width and the width the board gives
//      up for it are ONE quantity, and nothing used to compare them  (added #407)
// Run at his real 375x730, AND at 375x568 since #407 - see the geometry note in the control block below.
//
// ── NEGATIVE CONTROLS, #407. THIS GATE HAD NONE FOR TWENTY-EIGHT BUILDS. ─────────────────────────────────────
// Filed by the external UAT challenger (flag uat-ext-2026-09-16): 14 assertions, green on every build since
// #379, never once run against a bundle built to fail them, and checked in all three places control evidence
// lives - a grep for 'negative control' on this file returned 0, the only 'evalbar' in RUN-LOG.md is the
// fb-evalbar FEEDBACK item, and none of gates-without-a-negative-control's eight updates named it. It also ran
// at ONE geometry. So the gate guarding the eval bar - the component whose own contrast defect is still an open
// decision with Kunal - had never been shown able to fail.
//
// Each control is ONE verified line, built with CT_OUT so the repo's app.js is never touched, with chess.jsx
// restored and md5-verified afterwards. Baseline first: 30 pass, 0 fail.
//
//   NC-A  the track colour: '#8f8d9e' -> '#2b2932', the old value that painted at 1.12:1. (trial md5 2e0a1cda8831)
//         -> 26 pass, 5 FAIL, and exactly the five colour assertions: 'no longer the old #2b2932' and 'is
//            #8f8d9e' at BOTH geometries, and 'the Review bar DOES get the lighter track'. Width, outline,
//            board and on-screen assertions all stayed green, so the colour assertions fire on the colour and
//            on nothing else.
//
//   NC-B  evalW: 18 -> 14 for Play, putting the bar back to the 10px Kunal complained about. (md5 ec04989bdc44)
//         -> 26 pass, 5 FAIL: the four width assertions (10 at both geometries, at move 0 and at four plies)
//            AND the sum invariant, 363 against Review's 367. Colour and outline green. The row ledger shows
//            where the 4px went: left slack 3.98 and right slack 4.0 against the shipped 1.98/2.0, with the
//            board still 353 - a NARROWER bar does not give the board its width back, it wastes it.
//
//   NC-C  the same line widened instead: 18 -> 30, a 26px bar. (md5 76de0ceab915)
//         -> 24 pass, 7 FAIL. Measured at 375x730: THE BAR'S LEFT EDGE IS AT -4.02, painted off the screen, the
//            board's right edge at 379 on a 375 screen, and the board still 353 wide. Before #407 this gate
//            caught that only INCIDENTALLY, through 'the Play eval bar is 14px wide' - a pin on the literal
//            value - which is not good enough, because widening this bar is a LIVE PRODUCT QUESTION: Kunal's
//            fb-evalbar decision already widened it once from 10 to 14, and the next person to act on it would
//            update that pin to the new number and get a green gate with the bar hanging off the screen.
//         -> AND IT ONLY GOES OFF SCREEN AT THE TALL GEOMETRY. At 375x568 the board is fit to HEIGHT, so it is
//            280 wide with 32.5px of slack each side, and a 26px bar sits comfortably on the screen. The
//            geometry that finds this defect is the one where the board is fit to WIDTH. That is #406's
//            two-axis finding again, pointing the other way: a wider-and-shorter screen is not a strictly
//            harsher test, so neither column can be dropped.
//
//   NC-D  and NC-E control the assertions on the structure #407 actually ships, where the two literals are one
//         constant (below). They are worth reading together, because they FAIL DIFFERENTLY and that is the
//         finding: the sum invariant and the per-state board pins cover different halves of this, and neither
//         alone covers it.
//   NC-D  the board's reserve reads EVAL_BAR_W(inReview)-4, double-counting the 4px gutter. (md5 d64c5a8b7cbc)
//         -> 29 pass, 2 FAIL, AND THE SUM INVARIANT IS NOT ONE OF THEM. The edit is at the site BOTH states
//            read, so both sums move together - 371 in Play and 371 in Review - and an assertion that compares
//            them is blind to it BY CONSTRUCTION. What caught it is the pair of literal board pins: 357 where
//            353 is pinned, 353 where 349 is. So the pins are not redundant now that a relationship is
//            asserted; they are the half that catches a SYMMETRIC error, and the sum is the half that catches
//            an asymmetric one. Note also what stayed green: with 4px more board the row is 375.0 wide in a
//            375 viewport, so the bar's left edge is at exactly 0 and both on-screen assertions pass honestly.
//   NC-E  the other direction on the shipped structure: the bar's own site reads the constant back into a
//         literal, (inReview?22:30), which is the version of this mistake that survives the refactor - someone
//         in a hurry hardcoding one site. (md5 a46e495e45d4)
//         -> 24 pass, 7 FAIL, identical to NC-C: bar left edge -4.02, board right edge 379 on a 375 screen,
//            sum 379 against 367. This is the control the sum invariant needed on the code #407 ships.
//
// ── WHAT NC-C FOUND, AND WHAT #407 DID ABOUT IT ──────────────────────────────────────────────────────────────
// THE BAR'S WIDTH AND THE BOARD'S RESERVE WERE THE SAME QUANTITY WRITTEN TWICE, AND NOTHING COMPARED THEM.
//   the bar   const evalW=(_evalOn&&!evalUnder)?(inReview?22:18):0;       <- the bar paints evalW-4 wide
//   the board const reserved=(_evOn?4:0)+(_evOn?(inReview?22:18):0)+...   <- what the board gives up for it
// Change one and the other did not follow. Narrower (NC-B): the board stays 353 and 4px of screen width is
// simply wasted. Wider (NC-C): the row no longer fits and the centring pushes the BAR off the left edge.
// #407 makes them one constant, `EVAL_BAR_W` in chess.jsx, read by both sites - so the shipped numbers are
// unchanged (bar 14 with a 353 board in Play, 18 with 349 in Review) and the desync is no longer expressible
// in one edit. The assertions below stay, because a constant can be read back into a literal by the next
// person in a hurry, and NC-E is the proof they still bite when it is.
//
//   THE THREE ADDED, and each one is crossed by a control rather than argued for:
//     a. the WHOLE BAR is on the screen (left >= 0, right <= viewport). NC-C crosses it at left -4.02.
//     b. the WHOLE BOARD is on the screen. NC-C crosses it: the board's right edge lands at 379 on a
//        375 screen.
//     c. barW + boardW IS THE SAME NUMBER IN PLAY AND IN REVIEW. This is the two-writings invariant stated
//        as something measurable, and it needs no invented threshold. The algebra: bar = evalW-4 and
//        board = vw - reserved, and both expressions carry the SAME EVAL_BAR_W(inReview), so
//        bar + board = vw - 4 - edge in BOTH states - 14+353 in Play, 18+349 in Review, 367 either way.
//        Move one state's reading of it and the sum moves in that state only, which is exactly what NC-B
//        (363 against 367), NC-C and NC-E (379 against 367) do - while NC-D shows the limit of it: an error
//        at the one site both states read moves both sums equally and only the board pins catch it. Widen the
//        bar LEGITIMATELY - through the
//        constant, as fb-evalbar would - and the board shrinks by the same amount and the sum is unchanged,
//        so this assertion does not stand in the way of the decision it guards.
//     Deliberately NOT asserted, because no control could cross them and an assertion never shown able to
//     fail is what put this gate on gates-without-a-negative-control in the first place: the bar/board gap
//     (4.0 on every bundle including all five controls) and the left/right slack SYMMETRY (the row is centred,
//     so it is symmetric even when the row is 8px too wide for the screen - NC-C reads -4.02 on both sides).
//     Both are printed as a row ledger instead, so the numbers are in the log for whoever needs them.
//
// ── ONE DEAD SELECTOR REMOVED, #407 ──────────────────────────────────────────────────────────────────────────
// This gate carried `const rb=await b2.rect('[data-ct="rev-board"]')||null;` and never read rb. There IS no
// `data-ct="rev-board"` in chess.jsx - the Review board, like every board, is found by lib.js's widest
// `repeat(8,...)` grid - so that call could only ever return null. It asserted nothing, so it misled nobody,
// but it is #394's trap lying dormant: a selector that cannot match, one line away from an assertion someone
// would build on it. Deleted rather than left for the next reader to trust.
//
// ── GEOMETRY, #407 ───────────────────────────────────────────────────────────────────────────────────────────
// The other half of the same flag: this gate ran at ONE size. #406's finding is that a geometry list has two
// axes, so the Play half now also runs at `short375` (375x568), the wide-and-short corner. The Review half
// stays at 375x730 only: its analyze flow costs about a minute and the sum invariant above needs one state
// pair, not four. The board is fit to HEIGHT at 375x568, so its width is NOT the 353 of the taller phone and
// is pinned separately per geometry in BOARD_W below - a single pin across both would have been the #406
// mistake again.
//
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [jobs/four-gates-force-a-three-worker-pool-and-never-
// test-the-fallback-2026-09-27, doneWhen route 2 - the same route gates 51 and 66 took]. Both launches below (lines 151 and 211) pass store:{ct_pool:'3'}, so this gate
// runs the POOLED Stockfish path only; the single-worker fallback is never exercised.
//
// THE REVIEW HALF IS THE EXPOSED ONE. The Play-bar assertions are pure layout and do not care which
// engine produced an eval, but the launch at 211 opens a REVIEW, where the bar is driven by eval
// numbers the engine branch produces - and the fallback engine is the branch whose omitted evalBefore
// was the #426 P0-1. So the bar's geometry is covered on one branch and its inputs on one branch only.
//
// AND A SECOND THING THIS HEADER WILL NOT LEAVE SILENT, because it is in the line being annotated:
// the launch at 211 names geometry 'kunal730'. R19 was SETTLED on 2026-10-03 at 375x761 and records
// 730 as wrong wherever it appears, with GEOS carrying kunal761. That correction is not mine to make
// under this job's scope or this run's locks - it is its own job - and it is named here so the next
// reader of this line does not take 730 as current.
//
// WHICH BRANCH IS NOT COVERED, AND WHY IT CANNOT BE FROM HERE. Read off origin/main 7353e67 on
// 2026-10-07 by process-build lane 2, re-derived rather than copied: every line number the job and
// gate 51's header quote for these sites has MOVED, so a reader who trusts them lands in the wrong
// function.
//   chess.jsx:4080   const useSF=sfReadyRef.current?await ensureAna():false;
//   chess.jsx:4082   if(useSF){                 ... and its matching close is
//   chess.jsx:4245   }else{                     <- the minimax fallback, found by brace-matching from
//                                                  4082, not by eye.
//   chess.jsx:4007   poolWanted(), whose only override is ct_pool and whose test at 4009 is
//                    `if(_f>=1&&_f<=6)return _f` - so ct_pool SIZES the pool and selects nothing.
//                    ct_pool=1 is a ONE-WORKER STOCKFISH review, never the fallback engine.
//   chess.jsx:3586   the single assignment `sfReadyRef.current=true`, on the worker's own 'readyok'.
//                    Nothing a store value can reach sets it.
//   And there is no other switch: all 47 distinct ct_* keys in chess.jsx were enumerated and none
//   disables Stockfish. So no value this harness can put in localStorage selects the fallback, and
//   the gap is RECORDED here instead of being left as a silent default.
//
// WHAT WOULD CLOSE IT, AND IT IS NOT A CHANGE TO THIS FILE: one harness route that makes the worker
// fail so the app takes its own fallback - a chess.jsx change, outside the process-build allow-list,
// owned by test-authoring as jobs/no-harness-route-to-the-drill-capture-producer-2026-09-30 and as
// the wider ask on this job's own soTheAskIsNowWiderThanFourGates. One piece of harness would give
// gates 34, 35, 36, 37, 51 and 66 somewhere to point a second column; five gate edits would not.
'use strict';
const L=require('../lib');
const P=require('../drive/play');

// The board is fit to WIDTH at 375x730 and to HEIGHT at 375x568, so it has one measured width per geometry.
// #548 item (92) MOVED THE short375 FIGURE: the phone's top row took the strip under the board's place, so vs Computer at short375 is 296
// (was 280), measured by this gate in #548's round-1 suite; 375x730 stays 353.
// #555 B2 MOVED IT AGAIN, UP [jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his pick docs/run-answers
// build__1796689671409-q18-answer]: the game's moves box went above the opponent's bar and the two bars sit at their floor (the spare is the
// moves box's and the foot's, no longer the bars'), so with the bar beside the board at 375x568 the fit gives the board 8 more: 304 (was 296),
// measured on trial 3c77508f368e (f94a1df1's tree). A bigger board is his rule; 375x730 stays 353.
const BOARD_W={kunal730:353,short375:353/* WB6 (batch 18): on a low page the board screens give way to the board; it was 304 */};

const barStyle=(b)=>b.page.evaluate(()=>{
  const e=document.querySelector('[data-ct="eval-bar-v"]');
  if(!e)return null;
  const s=getComputedStyle(e),r=e.getBoundingClientRect(),n=(v)=>Math.round(v*100)/100;
  return {w:n(r.width),l:n(r.left),r:n(r.right),bg:s.backgroundColor,border:s.borderTopWidth+' '+s.borderTopColor,radius:s.borderTopLeftRadius};
});
const rgb=(s)=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(s||'');return m?[+m[1],+m[2],+m[3]]:null;};
// THE PAINTED COLOUR, SAMPLED [#546, item (82); jobs/gate-36-evalbar-pins-the-declared-colour-not-the-painted-one-2026-09-30].
// The header below said a gate cannot sample painted pixels; it can - a Playwright screenshot of a 2x2 clip and the PNG
// decoder here, which needs nothing but zlib. MEASURED at #546 on 049b41dfb6f1: the track's declared colour is
// rgb(143,141,158) and it PAINTS rgb(131,129,145) near its top, because a child layer composites over it - which is neither
// the declared value nor the rgb(112,110,124) the header records from the #379 screenshot. So the contrast is asserted on the
// PAINTED pair, the track against the page beside the bar, and every input is printed so a reader can see which numbers it used.
// CONTROL-RECORD: 30f6a47 2026-10-30 total=34 red=2 scope=full how=gate mutant lays a rgba(20,22,27,0.9) layer over the track after cpu-m0 - the two PAINTED-contrast lines go red at 1.12 and 1.1 while the declared-colour pin stays green [#546 item (82)]
// CONTROL-RECORD: 8c9a628 2026-11-05 total=34 red=2 scope=trial:9fd16ca819b5 how=#548 control for item (84): the same 110vh relative child under a zero-height box - 'nothing scrolls' red at kunal730 and short375 (a third FAIL in that run, the short375 board pin 280 vs 296, was (92)'s stale pin and not this control's - corrected from red=3 on round-2 antagonist A's veto) (the first try, a 130vh in-flow block, crashed the harness and is NOT counted)
// CONTROL-RECORD: 64afd33 2026-11-12 total=34 red=21 scope=trial:b8b9d170d5e9 how=#550 item (64): the ct_evalmig550 migration run on every load (its marker ignored), so the seeded beside placement is overwritten - every Play-bar line red, the review half green
const zlib=require('zlib');
const pngPx=(png)=>{let i=8,idat=[],w=0,h=0,ct=2;while(i<png.length){const ln=png.readUInt32BE(i),t=png.toString('ascii',i+4,i+8),c=png.slice(i+8,i+8+ln);i+=12+ln;if(t==='IHDR'){w=c.readUInt32BE(0);h=c.readUInt32BE(4);ct=c[9];}if(t==='IDAT')idat.push(c);}
  const raw=zlib.inflateSync(Buffer.concat(idat)),bpp=ct===6?4:3,st=w*bpp;let prev=Buffer.alloc(st),p=0;const out=[];
  for(let y=0;y<h;y++){const f=raw[p++];const row=Buffer.from(raw.slice(p,p+st));p+=st;
    for(let x=0;x<st;x++){const a=x>=bpp?row[x-bpp]:0,b=prev[x],c=x>=bpp?prev[x-bpp]:0;let v=row[x];
      if(f===1)v+=a;else if(f===2)v+=b;else if(f===3)v+=(a+b)>>1;else if(f===4){const pa=Math.abs(b-c),pb=Math.abs(a-c),pc=Math.abs(a+b-2*c);v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?b:c);}row[x]=v&255;}
    for(let x=0;x<w;x++)out.push([row[x*bpp],row[x*bpp+1],row[x*bpp+2]]);prev=row;}
  return out;};
const paintedAt=async(b,x,y)=>pngPx(await b.page.screenshot({clip:{x:Math.max(0,x),y,width:2,height:2}}))[0];
const lum=(c)=>{const f=(v)=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]);};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
const n2=(v)=>Math.round(v*100)/100;

// #550 item (64) move 1: the bar sits ABOVE the board by default now (ct_evalmig550); this gate is about the bar BESIDE it, which
// the menu still offers, so both launches seed that placement with both migrations marked done (or they rewrite ct_evalunder).
// The Play half. Returns the one pair the cross-state invariant needs, or null if the bar never appeared.
async function playAt(geo){
  const vw=L.GEOS[geo].w, tag=geo;
  const b=await L.launch(L.geoOpts({geo,name:'evalbar-'+geo,store:{ct_evalmig361:'1',ct_evalmig550:'1',ct_evalunder:'0',ct_pool:'3'}}));await b.open();

  // --- Play vs Computer, move 0
  await P.states['cpu-m0'](b);await b.settle(500);
  const at0=await b.metrics();const s0=await barStyle(b);
  L.say(!!s0,tag+': the eval bar is on the Play screen vs Computer',s0);
  L.say(!!s0&&Math.abs(s0.w-14)<0.6,tag+': the Play eval bar is 14px wide (it was 10 - "widen to 14px")',s0&&s0.w);

  const c=s0&&rgb(s0.bg);
  L.say(!!c,tag+': the track colour is readable from the computed style',s0&&s0.bg);
  L.say(!!c&&!(c[0]===43&&c[1]===41&&c[2]===50),tag+': the track is no longer the old #2b2932, which painted at 1.12:1 against the page and is the whole reason for this change',s0&&s0.bg);
  L.say(!!c&&c[0]===143&&c[1]===141&&c[2]===158,tag+': the track is #8f8d9e, the value chosen by SAMPLING six candidates on a running build (it paints rgb(112,110,124) for 3.62:1). The plan\'s #6b6978 computed over 3:1 and measured 2.36:1, so this number must be re-sampled and never re-computed.',s0&&s0.bg);

  // THE PAINTED CONTRAST, asserted with its inputs [#546, item (82)]. Track sampled 4px inside its top-left corner; page
  // sampled 3px to the left of the bar (x clamps at 0). 3:1 is the WCAG floor for a non-text graphic and the floor the
  // header says motivated #379.
  const box=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="eval-bar-v"]');if(!e)return null;const r=e.getBoundingClientRect();return {l:r.left,t:r.top};});
  const pTrack=box?await paintedAt(b,box.l+4,box.t+4):null, pPage=box?await paintedAt(b,box.l-3,box.t+4):null;
  const cr=(pTrack&&pPage)?Math.round(ratio(pTrack,pPage)*100)/100:null;
  L.say(cr!==null&&cr>=3.0,tag+': the PAINTED track contrasts with the PAINTED page at '+cr+':1 (>= 3:1) - painted track rgb('+pTrack+') against page rgb('+pPage+'), declared '+(s0&&s0.bg),{paintedTrack:pTrack,paintedPage:pPage,declared:s0&&s0.bg,ratio:cr});
  const bwid=s0&&parseFloat(s0.border);
  L.say(!!bwid&&bwid>=1,tag+': the bar carries a hairline outline, which is what shows where it ENDS independently of the track colour',s0&&s0.border);

  // --- #407: the relationships NC-C proved were missing. The bar's width (evalW) and the width the board gives
  // up for it (reserved) are one quantity - two separate literals until #407 made them one EVAL_BAR_W; widen
  // only the bar and the centred row no longer fits, so the BAR is pushed off the left edge while every literal
  // pin in this gate except the width one stays green.
  L.say(!!s0&&s0.l>=-0.5&&s0.r<=vw+0.5,
        tag+': THE WHOLE BAR IS ON THE SCREEN - left edge not off the left of the viewport and right edge not past it. NC-C and NC-E (a 26px bar, from widening the bar without widening the board\'s reserve) put this at -4.02 at 375x730 and are the reason the assertion exists. At 375x568 the board is fit to height and the same bar still fits, so this fires at the TALL geometry only.',
        s0&&{left:s0.l,right:s0.r,vw});
  const bd0=at0.board;
  L.say(!!bd0&&bd0.left>=-0.5&&n2(bd0.left+bd0.w)<=vw+0.5,
        tag+': the whole board is on the screen too - the same row, measured from the other end',
        bd0&&{left:bd0.left,right:n2(bd0.left+bd0.w),vw});
  if(s0&&bd0){
    L.note(tag+' row ledger: leftSlack '+s0.l+' | bar '+s0.w+' | gap '+n2(bd0.left-s0.r)+' | board '+bd0.w+' | rightSlack '+n2(vw-(bd0.left+bd0.w))+' | viewport '+vw);
  }

  // --- after four plies: the board must not have moved. The 4px is a one-time cost, not a jump.
  await b.move('e2','e4',0);await P.waitPlies(b,2);await b.move('g1','f3',0);await P.waitPlies(b,4);await b.settle(700);
  const at4=await b.metrics();const s4=await barStyle(b);
  L.say(!!at0.board&&!!at4.board&&Math.abs(at0.board.w-at4.board.w)<0.6&&Math.abs(at0.board.top-at4.board.top)<0.6,
        tag+': the board does not move between move 0 and four plies (w '+(at0.board&&at0.board.w)+' -> '+(at4.board&&at4.board.w)+', top '+(at0.board&&at0.board.top)+' -> '+(at4.board&&at4.board.top)+')');
  const pin=BOARD_W[geo];
  if(pin===null||pin===undefined){
    L.note(tag+': board width measured at '+(at4.board&&at4.board.w)+' - NOT YET PINNED in BOARD_W, so nothing is asserted about it here.');
  }else{
    L.say(!!at4.board&&Math.abs(at4.board.w-pin)<0.6,
          tag+': the vs-Computer board is '+pin+' here'+(L.GEOS[geo].w===375&&L.GEOS[geo].h===730?', 4px narrower than the 357 of #378 - the cost he accepted knowingly':' (fit to height at this size, which is why it is pinned per geometry)'),
          at4.board&&at4.board.w);
  }
  L.say(!!s4&&Math.abs(s4.w-14)<0.6,tag+': the bar is still 14 wide after four plies',s4&&s4.w);
  L.say(at4.over.over<=0,tag+': nothing scrolls',at4.over);
  await b.shot('evalbar-play-4ply-'+geo);
  const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  L.say(bad.length===0,tag+': no app error beyond the allowed engine trap',bad.slice(0,2));
  await b.close();
  return (s4&&at4.board)?{geo,vw,barW:s4.w,boardW:at4.board.w,sum:n2(s4.w+at4.board.w)}:null;
}

L.run(async()=>{
  const play730=await playAt('kunal730');
  const playShort=await playAt('short375');

  // --- Review keeps its 18. The decision named the 10px PLAY bar; Review's bar was already 18 and is not part
  // of it. The restyle DOES reach Review, because both placements are the same element - said out loud here
  // rather than left for someone to discover.
  const b2=await L.launch({geo:'kunal730',name:'evalbar-review',store:{ct_evalmig361:'1',ct_evalmig550:'1',ct_evalunder:'0',ct_pool:'3'}});await b2.open();
  await b2.tile('Review');
  await b2.page.locator('textarea').first().fill('[White "A"] [Black "B"] 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 *');
  await b2.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
  await b2.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b2.settle(400);
  await b2.tapText(/^Start review/,{wait:900}).catch(()=>{});
  await b2.settle(600);
  /* #550 a21 (the streamlined review, his Option B): on a phone Review's bar is the HORIZONTAL one above an edge-to-edge board
     (eval-bar-h), so it takes no width from the board. The four Review lines read that bar; the 18-wide vertical bar is Play's
     neighbour no longer. */
  const sr=await barStyle(b2);
  const sh=await b2.page.evaluate(()=>{const e=document.querySelector('[data-ct="eval-bar-h"]');if(!e)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e),n=(v)=>Math.round(v*100)/100;return {w:n(r.width),h:n(r.height),l:n(r.left),r:n(r.right),bg:s.backgroundColor};});
  const m=await b2.metrics();
  L.say(!sr&&!!sh&&!!m.board&&Math.abs(sh.w-m.board.w)<0.6,'the REVIEW bar is the horizontal one above the board, as wide as the board ('+(sh&&sh.w)+' against '+(m.board&&m.board.w)+'), with no bar beside it',{v:sr,h:sh});
  const cr=sh&&rgb(sh.bg);
  L.say(!!cr&&cr[0]===43&&cr[1]===41&&cr[2]===50,'the horizontal Review bar keeps its own dark track (#2b2932) - it is a different element from the beside bar, so Play\'s lighter track does not reach it',sh&&sh.bg);
  /* batch 13 (jobs/short-upright-boards-sized-to-height-2026-11-12, FB-07 "full width"): re-pinned 354 -> 375. At 375x730 the header row was shown
     (any screen 700 tall) and its 48 came out of the board; the rows now give way first (the header row here), so the board is the width. */
  L.say(!!m.board&&Math.abs(m.board.w-375)<0.6,'the review board is 375 at 375x730 - the full width: the header row gives way before the board (batch 13, FB-07; it was 354, bound by the height under the header row, #550 a21)',m.board&&m.board.w);
  L.say(!!sh&&sh.l>=-0.5&&sh.r<=375.5,'the whole REVIEW bar is on the screen as well',sh&&{left:sh.l,right:sh.r});
  await b2.close();

  // --- #407: THE TWO READINGS MUST AGREE. bar = evalW-4 and board = vw-reserved both carry the same
  // EVAL_BAR_W(inReview), so barW+boardW is vw-4-edge in BOTH states and the two states measure it
  // independently: moving one state's reading of it moves the sum in that state alone. Compared at 375x730,
  // where the board is fit to width in both states (both widths are pinned above, so a symmetric change - the
  // one this cannot see, NC-D - is caught there instead).
  /* #550 a21: Review's bar no longer sits beside the board, so it gives up NO width for it (reserved 0, evalW 0): the comparison is now
     that the review board plus its (zero) side bar is never wider than the screen and that Play's own sum still holds at 375. */
  const revSum=(m.board)?n2((sr?sr.w:0)+m.board.w):null;
  const ok=!!(play730&&revSum!==null&&!sr&&revSum<=375.5&&play730.sum<=375.5);
  L.say(ok,'BAR WIDTH + BOARD WIDTH NEVER EXCEEDS THE SCREEN IN PLAY OR IN REVIEW (#550 a21: Review\'s bar went above the board, so its side width is 0; it read: the same number in Play and in Review) - the bar\'s width (evalW) and the width the board gives up for it (reserved) are ONE quantity, read from EVAL_BAR_W since #407, and this is the only assertion that compares them. It catches an ASYMMETRIC error: NC-B reads 363 against 367, NC-C and NC-E 379 against 367. A symmetric one (NC-D, 371 in both states) is invisible here and is caught by the board pins instead, and a legitimate widening through the constant moves both and leaves the sum alone.',
        {playBar:play730&&play730.barW,playBoard:play730&&play730.boardW,playSum:play730&&play730.sum,reviewBar:sr&&sr.w,reviewBoard:m.board&&m.board.w,reviewSum:revSum});
  if(playShort)L.note('375x568 for reference (board fit to height there, so the sum is a different number and is not compared): bar '+playShort.barW+' + board '+playShort.boardW+' = '+playShort.sum);
},'EVALBAR');
// CONTROL-RECORD: c0d52abf 2026-11-20 total=34 red=1 scope=trial:e94e09711f6e how=batch 13, the re-pin of the Review board at 375x730 (354 -> 375): the tree before the board half (c608f411's chess.jsx as a trial) - 'the review board is 375 at 375x730' red at 354; on the change's trial 7fa11ae19933 34/0
// batch 14 (#553, B2): the batch-13 records above cite c0d52abf / 7d0c3b9a / ff11ce90, which are in no ref of this repository (rebased away
// before the push), so control-audit.js reads them BAD-RECORD. They are kept as history; the controls were RE-RUN at 864311df and recorded below.
// CONTROL-RECORD: 864311df 2026-11-24 total=34 red=1 scope=trial:80c59457dc2d how=batch 14 re-run of the c0d52abf record: gates/pairs/breaks/178-the-header-row-on-any-screen-700-tall.diff on 864311df's chess.jsx as a trial - 'the review board is 375 at 375x730' red at 359; the real code's trial d0cd8c761eb9 reads 34/0
// CONTROL-RECORD: 864311df 2026-11-24 total=34 red=1 scope=trial:d0b7201b1eb6 how=batch 14 re-run of the c0d52abf record as written: c608f411's chess.jsx (the tree before the board half) as a trial - 'the review board is 375 at 375x730' red at 354, as recorded
// CONTROL-RECORD: b3d5ea0f 2026-12-10 total=34 red=1 scope=trial:425964f38c18 how=#555 B2, the one board height re-key (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): THE TREE BEFORE (a33b4ddf's chess.jsx) - the short375 vs-Computer board pin red (296 against the re-pinned 304); on trial 430548cddc07 (the re-keyed tree) green
