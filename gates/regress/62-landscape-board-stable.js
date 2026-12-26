// gates/regress/62-landscape-board-stable.js
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#550 item (59); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool' or 'all', driven by gate 34) are NOT exercised here. Its assertions do NOT depend on that branch: it asserts the landscape board does not move; engine output enters only as the text that might move it.
// US-PL-11 clause 7 / TC-PL-033. #436, from
// jobs/landscape-board-shrinks-8px-on-a-rotation-round-trip-2026-09-29 (found by #435's antagonist A).
//
// THE DEFECT. On the shipped #435 bundle the landscape board was 224.00 on a FRESH landscape launch at
// 730x375, 844x390 AND 667x375 - three screens whose available heights differ - and took its correct,
// different size (216, 232, 216) only after the player rotated to portrait and back. 224 was not a
// derivation at all: it was a boardTrim written by the board-fit loop (chess.jsx:2763) from an UNSETTLED
// first-paint frame, which then survived because nothing later could correct it. `over`, the only quantity
// that loop acts on, measures exactly 0 in every settled landscape state, so the loop can neither grow
// (needs over<-24) nor shrink (needs over>0) there.
//
// WHY NO EXISTING GATE COULD SEE IT, and this is the half worth keeping. Gate 16's blocks E and F were the
// repo's ONLY landscape coverage and they `L.launch` DIRECTLY at 730x375 - a state no phone can be in. A
// real device is opened in portrait and turned. So every landscape number this suite published described a
// viewport no user enters, and it described the one value that happened to be an artifact. This gate's whole
// method is the round trip.
//
// WHAT MAKES IT ABLE TO FAIL, run against BOTH bundles rather than asserted (#435's own lesson, its note (3)):
//   A@<geo>1 x3 fresh==rotated  -> #435: 224 vs 216 / 224 vs 232 / 224 vs 216 = 3 FAIL.  #436: 3 PASS.
//   (THE LOG'S IDS, NOT A1/A2/A3 [R18, #546 item (46)]: this row first read "A1/A2/A3", meaning assertion 1 at each
//   of three geometries, while the paragraph below used "A3" for the code's THIRD assertion - one label, two
//   meanings, opposite verdicts. The tag is 'A@'+w+'x'+h with the assertion number appended and no separator,
//   so the three reds read A@730x3751, A@844x3901 and A@667x3751 in the log.)
//   A4       the board RESPONDS -> #435 fresh: {224,224,224}, one distinct value = FAIL. #436: {216,232,216}.
//   A5       portrait control   -> green on BOTH bundles by design; see its own block for why the FIRST draft
//                                 of it was vacuous and what makes this one able to fail.
// A4 is the assertion that does not depend on knowing the right number. It says only that three screens must
// not all produce one board, which cannot be satisfied by an artifact and is not pinned to 216 or 232, so it
// survives a later change to the chrome budget.
//   A4's RATIONALE IS NARROWER THAN ITS FIRST DRAFT SAID [R18]. That draft read "three geometries whose
//   available heights are 221, 236 and 221" as though that were three inputs. TWO OF THE THREE ARE THE SAME
//   HEIGHT (730x375 and 667x375 both give availH 221), and wcap never binds at any of the three, so 667x375 is
//   NOT an independent input to A4 - it is an independent input to A1 (the route), which is what it is here for.
//   A4 therefore rests on TWO distinct heights, not three. Caught by #436's antagonist A.
//   A@<geo>3, THE ANALYTIC-CAP CHECK, PASSES ON #435 TOO, and that is correct rather than a weakness: #435's ROTATED value was already each
//   screen's analytic cap - the whole finding is that its FRESH value was not. So A@<geo>3 is not part of the 4-red
//   control and a reader should not count it as one.
// AND THE HEADLINE NUMBER IS NOT A CONSTANT [R18]. An earlier draft of this header, of the commit message and of
// the story clause said the #435 fresh board "is 224.00 at every width". That is true of the three geometries
// here and FALSE as a general statement, and both of this build's antagonists broke it independently: swept by
// viewport HEIGHT at a fixed width, #435's fresh board reads 192 at vh 360 where its cap is 200 (the loop SHRANK
// by 8 there), 224 at vh 375 and vh 390, 248 at vh 414 and 264 at vh 430 - so the artifact is roughly +/-8
// AROUND the cap and geometry-dependent, not one wrong number. The finding survives the correction intact,
// because what identifies the artifact is that fresh DISAGREES WITH FITTED, not the particular value it takes:
// antagonist B measured #436's one-shot size equal to #435's post-nudge size at ALL TWELVE heights it swept.
// A1-A3 deliberately assert EQUALITY BETWEEN TWO MEASUREMENTS OF THE SAME BUNDLE rather than against a
// literal, for the same reason: they cannot be made green by moving a constant.
'use strict';
// CONTROL-RECORD: 64afd33 2026-11-12 total=27 red=2 scope=trial:b06b4a724838 how=#550 item (64): the tree before the eval bar moved above - both A5 portrait pins red (296 and 353.03)
// CONTROL-RECORD: 976131a 2026-11-12 total=27 red=1 scope=trial:fa0485d4646e how=#550 a35: the trial before his final rule - A5@short375 red (272 against 296)
// CONTROL-RECORD: 858f54e 2026-11-12 total=27 red=3 scope=trial:075881d048e1 how=#550 a38: the tree before the full-height board (344 and 360 sideways) - the three 3: derivation lines red at 730x375, 844x390 and 667x375
// CONTROL-RECORD: 45e1ddb 2026-11-12 total=27 red=4 scope=trial:3ab724514641 how=#550 re-control after the antagonist pair's re-pin (the 340 game rail; 127's toolbar width check): origin/main's own #549 bundle, with no graph and no full-height board - first red: A@730x3753: the settled board equals min(vp.h, vp.w-340) - the full he
// CONTROL-RECORD: 0b642105 2026-12-26 total=27 red=1 scope=trial:ff26b4946d3b how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--62.json, break a-sideways-column-keeps-320-again: the column beside the board keeps 320 of a sideways phone's width, so the board gives way: 347 of 375 at 667 by 375, 248 of 320 at 568 by 320 - red: "A@667x3753: the settled board is the full height (#550 a38; WB6: at 667 wide..."; each of them passes on the code as it stands (27 of 27 in the checks' own run, k1)
const L=require('../lib');const P=require('../drive/play');
const PORT={w:375,h:730,safe:''};
// vp.h - 24 - 130, floored to a multiple of 8, is SQ's own wide branch (chess.jsx:2752) with boardTrim 0.
// Recorded per row so a reader can see WHY the three expected sizes differ rather than taking them on trust.
// #550 a23 (his Option A): a sideways game's player bars moved INTO the rail, so SQ no longer charges their 130px: the cap is vp.h-24
// floored to a multiple of 8 (375 -> 344, 390 -> 360). They read 216, 232 and 216 until then.
const LAND=[{w:730,h:375,cap:375},{w:844,h:390,cap:390},{w:667,h:375,cap:375 /* WB6 (batch 18, B5): was 327, the column kept 340 */}];   // #550 a38 (his rule, the board as big as the screen allows): min(vp.h, vp.w-340) - the full height, or what the 340pt rail leaves at 667 (320 plus its margin; antagonist A F1: at 300 the six toolbar buttons were 41 wide)

async function boardW(b){const bd=await b.board();return bd?+bd.w.toFixed(2):null;}
async function boardRect(b){const bd=await b.board();return bd?{w:+bd.w.toFixed(2),y:+bd.y.toFixed(2)}:null;}
async function liveGame(b){await P.states['setup'](b);await P.pickBot(b,'Pip');await P.tapBtn(b,/^Start game$/,900);await b.settle(500);}
async function rotate(b,to){await b.page.setViewportSize({width:to.w,height:to.h});await b.settle(1400);}

L.run(async()=>{
  const fresh={};
  for(const g of LAND){
    const tag='A@'+g.w+'x'+g.h;
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h,safe:''}),name:'land-stable-'+g.w,store:{ct_pool:'3'}});
    await b.open();
    const vp=await b.page.evaluate(()=>innerWidth+'x'+innerHeight);
    L.say(vp===g.w+'x'+g.h,tag+'0: the viewport really is landscape - a harness self-check, because every assertion below is about the branch `wide` selects and not about the app',{viewport:vp});
    await liveGame(b);
    const f=await boardRect(b);
    L.say(!!f&&f.w>0,tag+'1a: a board is painted on a fresh landscape launch - the precondition, so a green below cannot come from there being no board to measure (#385)',{board:f});
    await rotate(b,PORT);
    const p=await boardRect(b);
    L.say(!!p&&!!f&&(Math.abs(p.w-f.w)>1||Math.abs((p.y||p.top||0)-(f.y||f.top||0))>1||Math.abs((p.x||p.left||0)-(f.x||f.left||0))>1),tag+'1b: and rotating to portrait really did change the board, in size or place (#550 a38: sideways the board is the screen height, 375, the same as upright at 375 wide, so the control reads the rect, not only the width), so the round trip is a round trip and not a no-op - the control that makes the return leg mean something',{landscape:f&&f.w,portrait:p&&p.w});
    await rotate(b,g);
    const r1=await boardRect(b);
    L.say(!!f&&!!r1&&Math.abs(f.w-r1.w)<0.05&&Math.abs(f.y-r1.y)<0.05,
      tag+'1: THE BOARD IS THE SAME SIZE AND IN THE SAME PLACE however the player reached landscape - fresh launch against portrait-and-back, to the hundredth. On the shipped #435 bundle this read 224.00/75.50 fresh and 216.00/79.50 rotated at 730x375, 224.00 against 232.00 at 844x390, and 224.00 against 216.00 at 667x375: three FAILs, and the direction is not even consistent - the wider phone LOST 8px by not rotating while the narrower one GAINED 8px it was not owed',
      {fresh:f,rotated:r1});
    await rotate(b,PORT);await rotate(b,g);
    const r2=await boardRect(b);
    L.say(!!r2&&!!r1&&Math.abs(r1.w-r2.w)<0.05,tag+'2: and a SECOND round trip leaves it there - it settles rather than drifting, which is the difference between a stale value and one that walks',{trip1:r1&&r1.w,trip2:r2&&r2.w});
    L.say(!!r1&&Math.abs(r1.w-g.cap)<0.1,tag+'3: the settled board is the full height (#550 a38; WB6: at 667 wide too, where the column kept 340 and left 327) = '+g.cap+' - the analytic cap SQ computes for this screen with no trim. Pinned to the DERIVATION and stated per row, so a reader can see why the three rows expect three different numbers',{board:r1&&r1.w,cap:g.cap});
    L.say(b.errs.length===0,tag+'4: zero app errors across two rotation round trips',b.errs.slice(0,3));
    fresh[g.w]=f?f.w:null;
    await b.close();
  }
  // A4: the assertion that needs no knowledge of the right answer.
  const distinct=[...new Set(Object.values(fresh).filter(v=>v!==null))];
  L.say(distinct.length>=2,
    'A4 THE FRESH LANDSCAPE BOARD RESPONDS TO THE SCREEN IT IS ON. Three landscape geometries must not all produce ONE board width. Two of the three share an available height (730x375 and 667x375 both give 221, cap 216), so this rests on TWO distinct heights, 221 and 236, and on the single live comparison 232 against 216. On #435 this set was {224} - a single value across three different screens, which is what identified 224 as an artifact rather than an answer, because no derivation from the geometry can be constant when the geometry is not. This assertion is pinned to no number and survives any later change to the 130px chrome budget',
    {freshByWidth:fresh,distinct});
  // ══ A5: THE PORTRAIT CONTROL, AND ITS FIRST DRAFT WAS VACUOUS - #436's ANTAGONIST A VETOED THE PUSH ON IT ══
  // The draft asserted ONE geometry, 375x730, and said of itself: "if this ever reddens, the landscape fix has
  // reached the screen Kunal actually uses". THAT SENTENCE WAS FALSE and the control that proves it costs nothing:
  // take the #436 bundle and disable the fit loop in PORTRAIT TOO (`!Se&&` -> `!1&&!Se&&`, i.e. precisely "the fix
  // reached portrait") and this file returned 24 pass / 0 FAIL. A5 passed on the one bundle it existed to reject.
  // WHY, measured: at 375x730 SQ's cap is min(widthCap 353, min(heightCap 498, 900) - trim), so WIDTH BINDS and
  // boardTrim changes nothing until it exceeds ~145px. The draft's supporting sentence - "portrait play runs
  // through the `_edge` path where the trim is real (#364)" - is true of #364's geometry and NOT of this one, which
  // is the "a threshold belongs to the instrument it was calibrated on" rule wearing a new coat: the citation was
  // carried over to a geometry where the quantity it describes cannot move.
  // THE REPAIR IS TO ASSERT WHERE THE TRIM ACTUALLY BINDS. 375x568 is this repo's own `short375` geo, added at #406
  // for exactly this wide-and-short corner, and there HEIGHT binds: measured 280.00 with over 0 on #436, against
  // 336.00 with over +42 on the loop-off control - 56px of board and a 42px overflow, so the control now reddens
  // twice over. 375x730 is KEPT as a second row because it is Kunal's own phone and a change that reached it would
  // be the worst case; it is simply not sufficient on its own.
  // #548 item (92): short375's portrait vs Computer board is 296 since the phone's top row replaced the strip under the board (was 280); measured
  // by this gate in #548's round-1 suite. It is still the board HEIGHT binds, so the control's point stands.
  // #550 item (64) move 1 RE-PINNED, measured by this block on trial 02206a0f900e: the eval bar sits ABOVE the board in portrait now, so at
  // 375x730 the width-bound board is edge to edge (353.03 -> 375.03) and at 375x568 the height-bound one gives the bar's 22px (296 -> 272).
  // batch 18 WB6 (24 Dec 2026): NO UPRIGHT GAME'S BOARD IS HEIGHT-BOUND BY THE TRIM ANY MORE - the rows are counted before the first frame - so what reddens this pair now is the count itself: the pairs break
  // 515-a-games-cap-knows-nothing-of-its-rows (the old cap, the page less 232) takes the board at 375x568 back to 336. The portrait pin still does its work: a landscape change that reaches portrait moves it.
  for(const [geo,want,label] of [['short375',375.03 /* RE-PINNED batch 18 WB6 (jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23, B50), 360 -> 375.03: the rows round a game's board are counted one by one (playFit), so the board has the page's whole width at 375x568 too, with nothing to trim; read on 24 Dec 2026, 375 wide at 100.5 and nothing overflowing. RE-PINNED before that by LY23 (jobs/every-board-starts-at-226-the-computer-game-gets-the-thin-eval-bar-and-review-holds-226-without-its-graph-2026-12-20), 352 -> 360: against the computer the bar above the board is 8 + 6 tall where it was 17 + 5, and here, where HEIGHT binds, the 8 it gave back goes to the board; read by this gate on the merged tree, 23 Dec, with nothing overflowing. #550 a35: short portrait kept the bar beside (296). batch 13, his q29 answer (20 Nov 2026, 'The run's picks'), which reverses a35: playFit puts the bar above on a short upright phone vs the computer, so the height-bound board is 352 (measured in the #552 suite, 552-all.log) */,'375x568, where HEIGHT bound until WB6 counted the rows'],
                                 ['kunal730',375.03,"375x730, Kunal's own phone, where WIDTH binds"]]){
    const b=await L.launch({geo:L.geoKey(geo),name:'land-stable-portrait-'+geo,store:{ct_pool:'3'}});
    await b.open();await liveGame(b);
    const pw=await boardW(b),po=await b.over();
    L.say(pw!==null&&Math.abs(pw-want)<0.05&&po.over<=0,
      'A5@'+geo+' PORTRAIT IS UNTOUCHED at '+label+': board '+want+' and nothing overflowing. This is the control proving #436 confined itself to `wide`. It is NOT vacuous: with the fit loop disabled in portrait too, 375x568 read 336.00 with over +42 until batch 18 WB6 counted the rows; since then the pairs break 515-a-games-cap-knows-nothing-of-its-rows is what takes that board back to 336',
      {board:pw,over:po.over,want});
    L.say(b.errs.length===0,'A6@'+geo+' zero app errors on the portrait control',b.errs.slice(0,3));
    await b.close();
  }
},'62-landscape-board-stable');
