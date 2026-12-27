// GEOMETRY: 375x679 (kunal, the shorter-phone column) and 375x812, as gates 15 and 249; CT_G15_GEOS selects any of kunal, 375x812, kunal761, se.
// INPUT SPACE: VISITS the second half of the preview gallery's upright recording (cards REP to ONE), pressed as a player presses it, on an example copy of the store, each step until its bar has
//   named it and its hold is over. NEVER VISITS: the first half (gate 15 at 375x679, gate 249 at 375x812), the sideways, iPad and computer recordings (gates 468 and 397), what a step's words name
//   (gate 468), a real phone.
// regress/641-the-second-half-of-the-gallery-walk.js  THE OTHER HALF OF GATE 15'S AND GATE 249'S WALK (batch 18 QA47, B66; the number is the lead's). The evening of 24 December gave the upright
// recording eleven cards more, and gate 15 took 870 of gates.sh's 900 seconds under load before them. So the walk is cut in two by cards: nothing it asserts is lost, and each gate ends well
// under ten minutes. The walk loop between the WALK-BODY markers is BYTE FOR BYTE gate 15's (WALK-TWIN reds if it is not); the pure functions above it, the pins and the two lists
// (EXPECT_BOARD, WALK_EXCUSE) are gate 15's too, written into all three files by claude/agents/qa47/tools/fill.py. The units that test the pure functions stay in gate 15 alone.
// What it asserts, at each size: the queue holds the pinned cards in order; every card of its half is reached, in order, to RECORDING COMPLETE; no card leaves the page scrolling, read on every
// painted frame; the page itself cannot scroll; no board shrinks inside a step against a settled baseline; a board stands where one is pinned and nowhere else; no app error.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3' (carried into the example copy); nothing asserted reads an engine number.
// CT_G15_NC, CT_G15_NC_CARD, CT_G15_NO_EXCUSE and CT_G15_GEOS mean here what they mean in gate 15.
// CONTROL-RECORD: d63dd267 2026-12-26 total=24 red=1 scope=env:CT_G15_GEOS=kunal,CT_G15_NC=over,CT_G15_NC_CARD=[0-9]+ how=#557 QA49 (batch 18, the lead), in a browser: at each card of its half a box of 14 is put at the end of the page, so the page can scroll - red: 'no card leaves the page scrolling' (28 over at card 1, REP-2); the real code 47 of 47 at both sizes, by B63's run of 25 December
'use strict';
const L=require('../lib');const ST=require('../drive/stage')(L,{width:2});

const TOL=0.6, HOLD=250, WIN=900, STEP=50, TICK=60;
/* #451: THE PIN MOVES WITH THE CARDS, IN THE SAME COMMIT, AND IT STAYS EXTERNAL.
   jobs/preview-gallery-flush-and-load-current-asks flushed the eight obsolete cards and loaded the two that are
   due, so this pin changes with them. THREE THINGS DELIBERATELY NOT DONE, because each is a trap this repo has
   already paid for:
   (1) NOT DERIVED FROM SC AT RUNTIME. That is the obvious fix and it is the one costume this file must not wear -
       the check and the thing checked become the same object (CLAUDE.md records it six times: clip-intersection,
       #393's "the covering element is big", #394's grid.contains, #398's flex-shrink, #419's log footer, #432's
       own-build selector). A gate that reads SC to check SC cannot see a card silently removed.
   (2) THE COUNT IS PARAMETERISED, NOT DROPPED. `N===8` becomes `N===EXPECTED_N`, and EXPECTED_N is asserted to be
       what this commit says it is, so a drift of one card is still RED. A bare count with no scope is what
       #411/#412 charged.
   (3) W1 TO W6 AND CAPS8 ARE UNTOUCHED. CAPS8 is a pure FIXTURE for unit-testing walkOk() against caption shapes
       it must accept and reject; it is not an assertion about the live card set, and it carries gate 15's real
       invariant - that every card actually played, in order, with a coherent n/N token. Nothing here weakens it. */
/* RE-PINNED batch 18 QA47 (jobs/the-next-preview-gallery-set-one-press-per-device-and-orientation-the-app-makes-every-move-2026-12-20): every
   #556 card is flushed (the table is claude/agents/qa47-cards-557.md) and the new set stands: 57 cards, of them 42 upright. They play on an example copy
   of the store (chess.jsx GAL), each step one screen, and a step on its way says 'Next: ...' until what it names is on the screen. Gate 468 reads each
   named thing and his store; this pin owns the order, and the walk the board and the page. */
const PINNED_IDS='1 FST|2 LES|3 NEW|4 WAI|5 LSL|6 WRD|7 KEP|8 TAC|9 PUZ|10 RDY|11 MIS|12 MOV|13 SHR|14 WHY|15 GIP|16 LIS|17 SWP|18 ACC|19 REP|20 TOU|21 ONL|22 LNK|23 ICO|24 STY|25 TRB|26 WEL|27 SRE|28 SWH|29 SLE|30 STA|31 SPU|32 SPL|33 SOU|34 BRX|35 PAS|36 HED|37 LET|38 WIN|39 FAS|40 END|41 LKT|42 TMN|43 VSF|44 MND|45 GRT|46 VRV|47 VLS|48 VHN|49 VAL|50 VST|51 MAP|52 WEK|53 ONE|54 SEV|55 SNW|56 PAD|57 WID';
const EXPECTED_N=57;
/* THE WALK, CUT IN TWO [batch 18 QA47, B66]: the upright recording has grown to 42 cards and 186 steps, about 17 minutes of holds, and one gate has 15. Gate 15 walks
   its first 18 cards (FST to ACC, 86 steps) at 375x679, gate 249 the same at 375x812, gate 641 the other 24 (REP to ONE, 100 steps) at both sizes. This gate walks the second part.
   The holds run at twice the pace (ct_galx 2): a step still stands 1.6 to 3 seconds, longer than the 900ms the baseline needs and one sample more; every frame
   is read for overflow whatever the pace. ct_galstay keeps the page after the end, which the app otherwise loads again on his own store. */
const PART=[18,24];
const WALK_SEG={ct_galstay:'1',ct_galx:'2',ct_walkfrom:String(PART[0]),ct_walkn:String(PART[1])};
const WALK_N=(n)=>Math.min(n-PART[0],PART[1]);
/* a caption that says the step is on its way: the app is changing screens under it, so no board or page is read against it */
const ONWAY=(cap)=>/ \d+x\d+ Next: /.test(String(cap||''));
/* #451: WHICH PINNED CARDS SHOW A BOARD, AS AN EXPLICIT TWO-SIDED PIN - and this is the assertion that would
   otherwise have gone quietly vacuous when the card set changed, which is the fault this file is full of warnings
   about. Until #451 every SC card drove a board screen, so "every caption except Starting showed a board" was a
   real assertion. The flush replaced them with two cards that legitimately have NO board: PHONE is the menu sheet
   over home, KEV is the Review ENTRY screen before a game is imported. Three ways to get this wrong and the one
   that is right:
     - leaving the old assertion: RED on a healthy build, a false defect on two cards that correctly have no board.
     - deleting it: the board invariants vanish silently the moment the queue changes again.
     - a count with slack ("at least N boardless are allowed"): the frozen denominator this file already rejects
       for exactly this line, in the comment below.
   So the expectation is NAMED per card id and asserted IN BOTH DIRECTIONS: a card in this set must show a board,
   and a card NOT in it must NOT. That is strictly stronger than what it replaces - it reds if a board stops
   appearing where one is expected AND if one starts appearing where none is, so a card whose state silently
   changes cannot pass either way. Empty today, and the empty case is asserted rather than skipped.
   WHERE THE REMOVED CARDS' BOARD COVERAGE LIVES, so this is a relocation and not a loss [R06, and build-run's
   "if you move a UI element the assertion moves WITH it"]: the comment at the head of this file already measured
   it file by file, and all six gates are present on main - 10-gameover.js (the old card 1/8 k10 state),
   13-play-after-moves.js (2/8 k8), 11-lesson.js (3/8 and 4/8 k11), 12-hint.js (5/8 A-06), and 20-review.js with
   14-uat-review-card.js (6/8 US-R01).
   **AND THE SENTENCE THAT STOOD HERE IS WITHDRAWN [R18], BY THE SUITE, BEFORE IT COULD REACH MAIN.** It read "The
   states are still pinned; what changed is which gate drives them." The first half is true and the second is false
   in the way that matters: those six gates do not merely pin those states, they REACH them by tapping these very
   gallery cards through gates/lib.js b.card(). Deleting the cards therefore took 10, 11, 12, 13 and 14 RED inside
   six minutes of the full suite, every one on `locator.waitFor: Timeout 8000ms exceeded`. What I had removed was
   the ROUTE IN, not a duplicate assertion. The cards are consequently kept as a SEPARATE fixture list (chess.jsx,
   const TS) with byte-identical labels, so EXPECT_BOARD being empty is a statement about Kunal's ask queue only,
   and the board states above are still both pinned AND reachable. The assertions that would have caught this -
   the total card population and STATE_IDS - are below, and their control is a bundle built with TS empty. */
const EXPECTED_STATES=8;      /* the fixed states the harness drives (chess.jsx const TS), NOT asks */
/* THE IDS THE HARNESS REACHES ITS STATES THROUGH, via b.card(). RE-MEASURED AFTER ANTAGONIST A DISPUTED THE FIRST
   VERSION OF THIS COMMENT, AND IT WAS RIGHT ON BOTH COUNTS [R18]. The first version said "five gates and two
   drivers" and listed five ids. MEASURED with `grep -rn 'b\.card(' gates/regress/ gates/drive/ gates/vocab.js`:
   **24 call sites in 14 files**, and inside gates/regress/ alone NINE files - the five this build discovered by
   breaking them (10-gameover, 11-lesson, 12-hint, 13-play-after-moves, 14-uat-review-card) PLUS 30-p1-fixes.js,
   31-antagonist373.js, 35-width-containment.js and this file. The "five" was a count taken from the first six
   minutes of a suite that was still running, published as the complete set - #405's lesson running backwards.
   Outside gates/regress/: drive/play.js (k10), drive/puzzles.js (A-06), drive/lesson.js (cards 3 and 4),
   drive/menu.js (card 7) and vocab.js (k8, k10, k11, A-06).
   **y3 IS IN THIS LIST BECAUSE OF drive/menu.js:104**, which taps card 7 - `7 · y3 · Layout readout`. The first
   version of STATE_IDS omitted it, so the assertion written precisely to name "the ids the harness reaches its
   states through" did not name one a committed driver reaches by number. Found by antagonist A.
   Pinned BY NAME because deleting these cards took five gates red in one suite this run and nothing in gate 15
   could see it coming - this is the assertion that would have, and it would have named the card rather than
   leaving the next reader with eight `locator.waitFor` timeouts to diagnose. */
const STATE_IDS=['k10','k8','k11','A-06','US-R','y3'];
/* #451: the fixture cards block S samples, with the hold each one declares in chess.jsx's TS array, re-read from
   source rather than remembered. THREE OF THE EIGHT ARE EXCLUDED AND EACH FOR ITS OWN MEASURED REASON:
     - US-R: hold 88000ms, and 14-uat-review-card and 20-review drive that state directly. Cost, not coverage.
     - CARDS 7 AND 8 (both y3): THEY HAVE NO BOARD OF THEIR OWN - 7 is the menu sheet over home, 8 is home. I caught
       this writing block S, and it corrects my reading of the assertion I was replacing. The old walk's
       "every caption except Starting showed a board (14 of 15)" DID count these two, at 349.03 - and this file's own
       header says why: "cards 7/8 and 8/8 report 349.03 - the review board still mounted UNDER the [home overlay]".
       That reading was an artefact of WALK ORDER: cards 7 and 8 follow card 6's Review journey, so what they
       reported was the PREVIOUS card's board, still mounted beneath a fixed overlay. Block S taps each card from a
       fresh gallery, so no stale board exists and these two are honestly boardless. Worth stating plainly: for two
       of its fifteen captions, the assertion I inherited was measuring a board that did not belong to the screen
       under test - which is the same family as #394's bubble satisfying grid.contains(), one costume over.
   So block S drives the five cards that own a board: 44s per geometry, 88s for both. */
const STATE_CARDS=[{id:'k10',hold:13000},{id:'k8',hold:8000},{id:3,hold:7000},{id:4,hold:9000},
  {id:'A-06',hold:7000}];
/* RE-PINNED batch 18 QA47, MEASURED on the walk at 375x761 (see claude/agents/qa47-cards-557.md): the captions under which a board is laid out - the
   step's own, or the one still mounted under a list or a sheet (this app keeps several screens mounted). */
const EXPECT_BOARD=['FST-1','FST-2','FST-3','FST-4','LES-1','LES-2','LES-3','NEW-1','NEW-2','WAI-1','LSL-2','LSL-3','LSL-4','LSL-5','LSL-6','LSL-11','WRD-1','WRD-2','WRD-3','WRD-4','KEP-2','KEP-3','KEP-4','KEP-5','KEP-6','TAC-1','TAC-2','TAC-3','TAC-4','TAC-5','TAC-6','TAC-7','TAC-8','TAC-9','TAC-10','PUZ-1','PUZ-2','PUZ-3','PUZ-4','PUZ-5','PUZ-6','PUZ-7','PUZ-8','RDY-1','RDY-2','RDY-3','MIS-2','MIS-3','MIS-4','MIS-5','MOV-1','MOV-2','MOV-3','MOV-4','SHR-1','SHR-2','SHR-3','WHY-1','WHY-2','WHY-3','WHY-4','WHY-5','WHY-6','GIP-1','GIP-2','SWP-1','SWP-2','ACC-1','ACC-2','REP-1','REP-2','REP-3','REP-4','REP-5','REP-6','TOU-1','TOU-2','TOU-3','TOU-4','ONL-1','ONL-2','ONL-3','LNK-1','LNK-2','LNK-3','ICO-4','ICO-5','ICO-6','STY-1','STY-2','STY-3','TRB-5','TRB-6','TRB-7','TRB-8','TRB-10','LET-3','LET-4','WIN-3','WIN-4','WIN-5','WIN-6','FAS-1','FAS-2','FAS-4','END-2','END-3','END-4','LKT-2','LKT-3','LKT-4','LKT-5','LKT-6','LKT-7','TMN-2','TMN-3','TMN-4','TMN-5','VSF-1','VSF-2','VSF-3','MND-2','MND-3','MND-4','MND-5','GRT-3','GRT-4','GRT-5','GRT-7','VRV-1','VLS-1','VHN-1','VAL-1','VAL-2','VAL-3','VAL-4','VST-1','MAP-1','MAP-2','MAP-3','WEK-4','WEK-5'];
/* THE WALK EXCUSALS, EARNED BY MEASUREMENT AND PINNED PER CARD ID (#553): a card gets one only if this gate run with it OFF
   (CT_G15_NO_EXCUSE=<ids>, a measurement switch, printed loudly) reds exactly that check for that card, on a screen where the page legitimately
   scrolls or the board legitimately changes size; the run is named in the reason. The lookup is by the card id read out of the caption. */
const WALK_EXCUSE={
  LSL:{scroll:'the list of lessons is longer than a phone and scrolls (LSL-1 527, LSL-8 632, LSL-9 507 over at 375x761 on the card walk of 25 Dec 2026)'},
  MIS:{scroll:'the list of your games is longer than a phone and scrolls (MIS-1 1078, MIS-6 1078 over at 375x761 on the card walk of 25 Dec 2026)'},
  LIS:{scroll:'the list of your games is longer than a phone and scrolls (LIS-1 1078, LIS-2 818, LIS-3 1669, LIS-4 500, LIS-6 821 over at 375x761 on the card walk of 25 Dec 2026)'},
  ICO:{scroll:'Puzzles with its journey is longer than a phone and scrolls (ICO-3 1080 over at 375x761 on the card walk of 25 Dec 2026)'},
  TRB:{scroll:'the page lies over the list of the games, which is longer than a phone and scrolls (TRB-2 15304, TRB-3 15304, TRB-4 15304, TRB-9 243 over at 375x761 on the card walk of 25 Dec 2026)'},
  LET:{scroll:'the page lies over the list of the games, which is longer than a phone and scrolls (LET-1 15304, LET-2 15304 over at 375x761 on the card walk of 25 Dec 2026)'},
  WIN:{scroll:'the page lies over the list of the games, which is longer than a phone and scrolls (WIN-1 15304, WIN-2 15304 over at 375x761 on the card walk of 25 Dec 2026)'},
  FAS:{scroll:'the page lies over the list of the games, which is longer than a phone and scrolls (FAS-3 15304 over at 375x761 on the card walk of 25 Dec 2026)'},
  END:{scroll:'the page lies over the list of the games, which is longer than a phone and scrolls (END-1 15304 over at 375x761 on the card walk of 25 Dec 2026)'},
  LKT:{scroll:'Puzzles with its journey is longer than a phone and scrolls (LKT-1 1142 over at 375x761 on the card walk of 25 Dec 2026)'},
  TMN:{scroll:'Puzzles with its journey is longer than a phone and scrolls (TMN-1 1142 over at 375x761 on the card walk of 25 Dec 2026)'},
  MND:{scroll:'Puzzles with its journey is longer than a phone and scrolls (MND-1 1142 over at 375x761 on the card walk of 25 Dec 2026)'},
  GRT:{scroll:'the list of twelve games is longer than a phone and scrolls (GRT-2 172, GRT-6 172 over at 375x761 on the card walk of 25 Dec 2026)'},
  MAP:{scroll:'the page lies over the list of openings, which is longer than a phone and scrolls (MAP-1 769, MAP-2 769, MAP-3 769, MAP-4 253 over at 375x761 on the card walk of 25 Dec 2026)'},
  WEK:{scroll:'the page lies over the list of the games, which is longer than a phone and scrolls (WEK-1 15304, WEK-2 15304, WEK-3 15304 over at 375x761 on the card walk of 25 Dec 2026)'},
  ONE:{scroll:'the page lies over the list of the games, which is longer than a phone and scrolls (ONE-1 15205, ONE-2 13359, ONE-3 13359 over at 375x761 on the card walk of 25 Dec 2026)'}
};
const NO_EXCUSE=(process.env.CT_G15_NO_EXCUSE||'').split(',').map(x=>x.trim()).filter(Boolean);
const capId=(cap)=>{const m=/\s\d+\/\d+\s\u00b7\s([A-Z][A-Z0-9]*)(?:-\d+)?\s/.exec(String(cap||''));return m?m[1]:null;};   // the caption is '🎬 #553 · 3/5 · AUD · 375x679 ...'
const excused=(cap,check)=>{const id=capId(cap);if(!id||NO_EXCUSE.includes(id))return null;const e=WALK_EXCUSE[id];return e&&e[check]?id:null;};
// a bounded shrink: excused only down to the card's measured floor at this geometry; below it, or at a geometry with no floor, it counts
const shrinkExcused=(cap,lab,w)=>{const id=capId(cap);if(!id||NO_EXCUSE.includes(id))return false;const e=WALK_EXCUSE[id];const f=e&&e.shrinkFloor&&e.shrinkFloor[lab];return f!=null&&w>=f;};

// tailStable(reads,hold,tol): reads are [{w,ms}] in poll order. The baseline is the value at the END of the read
// window, and it counts as settled only if the run of reads agreeing with it within tol spans >= hold ms.
// Pure, so FIXTURE below can test it against the shapes the walk produces and the ones it must reject.
function tailStable(reads,hold,tol){
  if(!reads.length)return {ok:false,why:'no reads'};
  const last=reads[reads.length-1];
  if(last.w===null||!isFinite(last.w))return {ok:false,why:'no board'};
  let i=reads.length-1;
  while(i>0&&reads[i-1].w!==null&&isFinite(reads[i-1].w)&&Math.abs(reads[i-1].w-last.w)<=tol)i--;
  const heldMs=last.ms-reads[i].ms;
  return {ok:heldMs>=hold,w:last.w,fromMs:reads[i].ms,heldMs,why:heldMs>=hold?null:'settled only '+heldMs+'ms'};
}
const mk=(pairs)=>pairs.map(p=>({w:p[0],ms:p[1]}));
const ser=(w,a,b,step)=>{const o=[];for(let t=a;t<=b;t+=step)o.push({w,ms:t});return o;};
// Each fixture is a read series at 50ms and what tailStable MUST say about it. F1 is the shape measured on card
// 1/8; F3 is why the window is read to its end; F4/F5/F7 are what must never be silently baselined.
const FIXTURE=[
  ['F1 the measured card-1/8 shape: 375 for three reads then 351 to the end',
   mk([[375.03,0],[375.03,50],[375.03,100]]).concat(ser(351.03,150,900,50)),{ok:true,w:351.03,fromMs:150}],
  ['F2 already settled for the whole window',ser(351.03,0,900,50),{ok:true,w:351.03,fromMs:0}],
  ['F3 a transient LONGER than the hold (300ms) is still seen through, because the tail is what counts',
   ser(375.03,0,300,50).concat(ser(351.03,350,900,50)),{ok:true,w:351.03,fromMs:350}],
  ['F4 a width still moving at the end of the window is NOT settled',
   mk([[375,0],[351,50],[375,100],[351,150],[375,200],[351,250],[375,300],[351,350],[375,400],[351,450],[375,500],[351,550],[375,600],[351,650],[375,700],[351,750],[375,800],[351,850],[375,900]]),{ok:false}],
  ['F5 a tail that has only held 100ms is NOT settled',ser(375,0,800,50).concat(mk([[351,850],[351,900]])),{ok:false}],
  ['F6 sub-pixel jitter inside the tolerance IS settled',
   mk([[351.03,0],[351.5,50],[351.03,100],[350.9,150]]).concat(ser(351.03,200,900,50)),{ok:true,w:351.03,fromMs:0}],
  ['F7 a card with no board on screen yields no baseline rather than a zero one',ser(null,0,900,50),{ok:false}],
  ['F8 the settled value is the LAST one even when an earlier value held longer',
   ser(375,0,600,50).concat(ser(351,650,900,50)),{ok:true,w:351,fromMs:650}],
];

// walkOk(caps,N): the captions this walk produced, in order, against the gallery's own card count. The old
// assertion for "every card was reached in order" was `seen.length>=N`, which checks NEITHER: card 6/8 alone
// emits seven sub-captions, so nine captions out of two cards satisfied it and the gate could go green having
// skipped most of the gallery. W4 below is exactly that list. Pure, so the FIXTURE tests it against lists it
// must reject as well as the one this walk really produces (#391).
function walkOk(caps,N){
  const ns=[];
  for(const c of caps){const m=String(c||'').match(/·\s*(\d+)\/(\d+)\s*·/);if(!m)continue;
    if(Number(m[2])!==N)return {ok:false,why:'caption says '+m[1]+'/'+m[2]+' but the gallery holds '+N,ns};
    ns.push(Number(m[1]));}
  if(!ns.length)return {ok:false,why:'no caption carried an n/N token',ns};
  for(let i=1;i<ns.length;i++)if(ns[i]<ns[i-1])return {ok:false,why:'card '+ns[i]+' came after card '+ns[i-1],ns};
  for(let n=1;n<=N;n++)if(!ns.includes(n))return {ok:false,why:'card '+n+' never appeared',ns};
  return {ok:true,ns};
}
/* #553 jobs/gate-15-reddened-on-a-review-entry-frame-2px-over-that-clears-in-ms-2026-11-21: "LEAVES THE PAGE SCROLLING" IS DECIDED
   ON THE SETTLED FRAME, BY A RECORDER THAT SEES EVERY FRAME, NOT BY A 700ms SAMPLE AND ONE RE-READ.
   WHAT THE APP DOES, traced frame by frame (an in-page requestAnimationFrame recorder, the same overflow rule as lib's b.over(), on the
   #553 trial bundle 41cb9b63624a): when Review mounts under the EXP caption the first painted frame has the board at the full 375.03
   and the shell (#root's first child) 699 tall in a 679 viewport - over 20 - for one frame (~37ms); the fit loop's first pass trims 16
   (board 357.03, shell 681, over 2) for one more frame (~33ms); its second pass lands on 341.03 and over 0, which then holds. Two
   painted frames, about 70ms. At 320x568 the same mount paints ONE frame over 45 (board 320 -> 265.03, ~26ms); at 375x761 (his phone)
   and 375x812 the first frame already fits, so there is no transient at all. The cause is that the fit loop (chess.jsx, the effect
   that measures `over` and calls setBoardTrim from a requestAnimationFrame tick) runs AFTER paint, so the frames it corrects are
   painted. Sizing the board before the first paint is a change to the Review fit, which another seat owns this batch; it is not
   made here, so the close condition's branch (3) applies: the gate keeps a settle window, and this is why.
   THE OLD RE-READ (b7317056) HAD TWO HOLES, and they are why it is replaced rather than lengthened. (a) It decided on ONE more
   sample 250ms later: an overflow that flickers (over in some frames, not in others - a fit loop oscillating between two trims,
   which is a real board jump) passes whenever that one read lands in a clear frame. (b) A re-read that found the caption changed
   was NOTED and not counted whatever it read, so a persistent overflow sampled near the end of a card escaped. And it saw the
   transient only by luck - a 70ms window under a 700ms sampler - which is why the red was random (1 of 2, 1 of 1) and why no
   control could show the settle wait was doing anything.
   WHY A PERSISTENCE RULE IS RIGHT HERE WHEN CLAUDE.md SAYS ONE WAS WRONG FOR THIS SAME GATE (gate15-baseline-is-the-unsettled-
   frame, "THE FIX A FLAG PROPOSES IS A HYPOTHESIS"): that flag's transient was the BASELINE, so the shrink from it to the settled
   width persisted for ever and a two-sample filter kept the false red. Overflow has no baseline - its bound is the viewport, which
   does not move - so "is it still over once the frame has settled" is a question with a fixed reference, and a transient really
   does end. The rule: an episode (over > 0.5) is a TRANSIENT only if it clears within OV_WIN of its onset AND the clear then holds
   for OV_HOLD (the same 900ms and 250ms as tailStable's window). Anything else PERSISTS and is counted: still over at the end of
   the record, cleared too late, or back over before the clear has held (a flicker is one episode, not two transients).
   Episodes are followed ACROSS a caption change on purpose: an overflow that lasts until the card changes has lasted longer than
   the window and so persists anyway, and one that starts just before a change is judged by its own duration, not by the caption. */
const OV_WIN=900, OV_HOLD=250;
function ovEpisodes(ev,tEnd,win,hold){
  const eps=[];let ep=null;
  const close=(why)=>{ep.why=why;ep.persists=!!why;ep.ms=(ep.clearAt===null?null:Math.round(ep.clearAt-ep.onset));eps.push(ep);ep=null;};
  for(const e of ev){
    const isOver=e.over>0.5;
    if(isOver){
      if(!ep){ep={cap:e.cap,onset:e.t,peak:e.over,clearAt:null,flicks:0};continue;}
      if(ep.clearAt!==null){
        if(e.t-ep.clearAt>=hold){close(ep.clearAt-ep.onset<=win?null:'took '+Math.round(ep.clearAt-ep.onset)+'ms to clear, past the '+win+'ms window');
          ep={cap:e.cap,onset:e.t,peak:e.over,clearAt:null,flicks:0};continue;}
        ep.clearAt=null;ep.flicks++;}
      ep.peak=Math.max(ep.peak,e.over);
    }else if(ep&&ep.clearAt===null)ep.clearAt=e.t;
  }
  if(ep){
    if(ep.clearAt===null)close('still over at the end of the record');
    else if(tEnd-ep.clearAt<hold)close('the record ended '+Math.round(tEnd-ep.clearAt)+'ms after it cleared, before the clear had held '+hold+'ms');
    else close(ep.clearAt-ep.onset<=win?null:'took '+Math.round(ep.clearAt-ep.onset)+'ms to clear, past the '+win+'ms window');
  }
  return eps;
}
// Each fixture is a recorder event list (only the frames where the value changed, as the recorder stores them), the time the record
// was read, and the verdicts ovEpisodes MUST give. O1 is the trace measured at 375x679; O3, O4, O5 and O7 are what must never be
// waved through as a transient.
const OVE=(a)=>a.map(x=>({t:x[0],cap:x[1]||'c',over:x[2]}));
const OVFIX=[
  ['O1 the measured 375x679 Review entry: over 20 for a frame, 2 for a frame, then 0 to the end - one TRANSIENT',
   OVE([[0,'c',0],[19790,'c',20],[19827,'c',2],[19860,'c',0]]),64000,[false]],
  ['O2 nothing ever over - no episodes',OVE([[0,'c',0],[500,'d',0]]),9000,[]],
  ['O3 a persistent overflow (NC=over, 14px for good) PERSISTS',OVE([[0,'c',0],[1000,'c',14],[2000,'d',14]]),9000,[true]],
  ['O4 a flicker - over, clear 100ms, over again, clear for good - is ONE episode that did not clear inside the window: PERSISTS',
   OVE([[0,'c',0],[1000,'c',6],[1100,'c',0],[1200,'c',6],[1300,'c',0],[1400,'c',6],[1500,'c',0],[1600,'c',6],[1700,'c',0],[1800,'c',6],[1950,'c',0]]),9000,[true]],
  ['O5 an overflow that takes 1200ms to clear PERSISTS (past the 900ms window)',OVE([[0,'c',0],[1000,'c',9],[2200,'c',0]]),9000,[true]],
  ['O6 two separate transients, each cleared fast and held, are two TRANSIENTS',
   OVE([[0,'c',0],[1000,'c',20],[1060,'c',0],[5000,'d',45],[5030,'d',0]]),9000,[false,false]],
  ['O7 a clear the record ends before it has held PERSISTS (not yet proved settled)',OVE([[0,'c',0],[1000,'c',3],[1040,'c',0]]),1100,[true]],
  ['O8 an overflow that lasts until the caption changes and clears on the next card: judged by its duration (3s), PERSISTS',
   OVE([[0,'c',0],[1000,'c',5],[4000,'d',5],[4020,'d',0]]),9000,[true]],
];
/* The recorder itself. Installed in the page before Play-all; every requestAnimationFrame it computes `over` by the rule lib's
   b.over() uses (bottom-most laid-out child of #root to depth 4, fixed and absolute children skipped, minus innerHeight) and stores
   an event only when the value or the caption changes, so a 100s walk is a few hundred events. frames[cap] counts the frames it ran
   under each caption (its denominator, asserted non-empty per caption below); cur/since are the current value and when it last
   changed, which the walk compares against b.over() at every steady sample so the recorder is shown to measure what the harness
   measures rather than trusted to. */
const OVREC=(b)=>b.page.evaluate(()=>{
  const R=window.__g15ov={ev:[],frames:{},cur:null,since:0,cap:null};
  const tick=()=>{
    const t=performance.now();
    const ce=document.querySelector('[data-ct="rec-cap"]');const cap=ce?(ce.innerText||'').replace(/\s+/g,' ').trim():null;
    const root=document.getElementById('root');let bottom=0;
    const walk=(el,depth)=>{for(const c of el.children){const st=getComputedStyle(c);if(st.position==='fixed'||st.position==='absolute')continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.max(bottom,r.bottom);if(depth<4)walk(c,depth+1);}};
    if(root)walk(root,0);
    const over=Math.round((bottom-innerHeight)*10)/10;
    if(cap)R.frames[cap]=(R.frames[cap]||0)+1;
    if(over!==R.cur||cap!==R.cap){if(R.ev.length<50000)R.ev.push({t:Math.round(t),cap,over});if(over!==R.cur)R.since=t;R.cur=over;R.cap=cap;}
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);return true;
});
const OVREAD=(b)=>b.page.evaluate(()=>{const R=window.__g15ov;return R?{cur:R.cur,steadyMs:Math.round(performance.now()-R.since),now:Math.round(performance.now())}:null;});
const CAPS8=['🎬 #415 · 375x679 Starting…','🎬 #415 · 1/8 · k10 · 375x679 game over','🎬 #415 · 2/8 · k8 · 375x679 four plies',
  '🎬 #415 · 3/8 · k11 · 375x679 demo end','🎬 #415 · 4/8 · k11 · 375x679 practice','🎬 #415 · 5/8 · A-06 · 375x679 hint',
  '🎬 #415 · 6/8 · US-R01 · 375x679 Review','🎬 #415 · 6/8 · US-R03 · 375x679 Summary','🎬 #415 · 6/8 · US-R04 · 375x679 Move',
  '🎬 #415 · 6/8 · US-R06 · 375x679 10.Nxb5','🎬 #415 · 6/8 · k12 · 375x679 17.Rd8#','🎬 #415 · 6/8 · US-R07 · 375x679 Analysis',
  '🎬 #415 · 6/8 · US-R09 · 375x679 Exit','🎬 #415 · 7/8 · y3 · 375x679 Layout','🎬 #415 · 8/8 · y3 · 375x679 Home',
  '🎬 #415 · 8/8 · END · 375x679 RECORDING COMPLETE'];
const WFIX=[
  ['W1 the list this walk really produces, sub-captions and the END frame included',CAPS8,8,true],
  ['W2 a gallery card that never played is rejected',CAPS8.filter(c=>!/·\s*5\//.test(c)),8,false],
  ['W3 cards out of order are rejected',[CAPS8[1],CAPS8[3],CAPS8[2]].concat(CAPS8.slice(4)),8,false],
  ['W4 THE HOLE THE OLD `seen.length>=N` LEFT: nine captions from two cards satisfied it and must not satisfy this',
   [CAPS8[1]].concat(CAPS8.slice(6,13),[CAPS8[15]]),8,false],
  ['W5 a caption whose total disagrees with the gallery count is rejected',CAPS8.map(c=>c.replace('/8 ·','/9 ·')),8,false],
  ['W6 no n/N token anywhere is rejected rather than passing vacuously',[CAPS8[0],CAPS8[0]],8,false],
];
// the page CANNOT scroll, and the reason is not the one this gate used to give. index.html sets
// `body{position:fixed;inset:0}`, so documentElement has no scrollable content whatever anyone adds to it -
// measured by the #416 antagonist: 3000px injected into #root gives over=3000 and docScroll STILL 0, and
// docScroll only moves once `body{position:static}` is forced. So asserting docScroll===0 is inert by
// construction and cannot be controlled; assert the MECHANISM instead, which is a positive claim and flips
// under CT_G15_NC=pagescroll.
const PAGEFIX=(b)=>b.page.evaluate(()=>{const r=document.getElementById('root');
  return {bodyPos:getComputedStyle(document.body).position,rootOv:r?getComputedStyle(r).overflowY:null,
    docScroll:Math.round(document.documentElement.scrollHeight-document.documentElement.clientHeight)};});
const CAP=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rec-cap"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
// read the board every STEP ms for exactly WIN ms, then take the tail. Uses b.board() so the width is measured by
// the one harness library and cannot drift from what the assertions compare against.
async function settleBoard(b){
  const reads=[];const t0=Date.now();
  for(;;){
    const bd=await b.board();
    reads.push({w:bd?Math.round(bd.w*100)/100:null,ms:Date.now()-t0});
    if(Date.now()-t0>=WIN)break;
    await b.settle(STEP);
  }
  return {st:tailStable(reads,HOLD,TOL),reads};
}
const NC=process.env.CT_G15_NC||'';
const NC_CARD=process.env.CT_G15_NC_CARD||'2';
async function inject(b,kind){
  return b.page.evaluate((k)=>{
    const els=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
    let best=null;for(const e of els){const r=e.getBoundingClientRect();if(r.width<40)continue;if(!best||r.width>best.getBoundingClientRect().width)best=e;}
    if(k==='over'){const d=document.createElement('div');d.style.height='14px';d.textContent='.';document.getElementById('root').appendChild(d);return 'appended a laid-out 14px child to #root';}
    if(k==='pagescroll'){const st2=document.createElement('style');st2.id='ct-nc';
      st2.textContent='body{position:static!important;height:auto!important}html,body{overflow:auto!important}';document.head.appendChild(st2);
      const d=document.createElement('div');d.style.height='3000px';d.textContent='.';document.body.appendChild(d);
      return 'body forced out of position:fixed and 3000px appended to it - the page really can scroll now';}
    if(k==='hide'||k==='hideEntry'){const st3=document.createElement('style');st3.id='ct-nc';
      st3.textContent='div[style*="repeat(8"]{display:none!important}';document.head.appendChild(st3);
      return 'the board grid is display:none from here on - no board at all, not merely a smaller one';}
    if(!best)return 'NO BOARD TO INJECT INTO';
    const w0=best.getBoundingClientRect().width, sq=w0/8;
    // the board carries BOTH `grid-template-columns:repeat(8,SQpx)` AND an inline `width:boardPx` (chess.jsx:6537),
    // and it is the WIDTH that fixes its rect - overriding the columns alone left the box at 375.03 and the first
    // version of this control injected nothing measurable. So set the box and the squares together.
    const rule=(w)=>'div[style*="repeat(8"]{width:'+w+'px!important;height:'+w+'px!important;'+
      'grid-template-columns:repeat(8,'+(w/8)+'px)!important;grid-template-rows:repeat(8,'+(w/8)+'px)!important}';
    const st=document.createElement('style');st.id='ct-nc';document.head.appendChild(st);
    if(k==='shrink'){st.textContent=rule(w0-24);return 'board '+w0.toFixed(2)+' -> '+(w0-24).toFixed(2)+'px, squares '+sq.toFixed(2)+' -> '+((w0-24)/8).toFixed(2)+'px, and it STAYS there';}
    if(k==='unsettled'){let f=0;setInterval(()=>{f++;st.textContent=rule(f%2?w0-24:w0);},60);return 'board flipping '+w0.toFixed(2)+'/'+(w0-24).toFixed(2)+'px every 60ms';}
    return 'unknown NC '+k;
  },kind);
}


L.run(async()=>{
  {const _fs=require('fs'),_c=require('crypto'),_p=require('path');
   const _twin=f=>{const t=_fs.readFileSync(_p.join(__dirname,f),'utf8').split('\n');const a=t.findIndex(l=>l.startsWith('  // WALK-BODY-BEGIN')),z=t.indexOf('  // WALK-BODY-END');
     return a<0||z<a?null:_c.createHash('md5').update(t.slice(a+1,z).join('\n')).digest('hex');};
   const m15=_twin('15-gallery-playall.js'),mine=_twin(_p.basename(__filename));
   if(m15&&m15===mine)L.note('WALK-TWIN: the walk loop is byte-identical in gates 15 and 641 (md5 '+m15.slice(0,12)+')');
   else L.say(false,'WALK-TWIN: the walk loop between the WALK-BODY markers must be byte-identical in gates 15 and 641',{m15,mine});}
  const ALL=[['kunal','kunal'],['375x812',{w:375,h:812,safe:'',label:'375x812'}]];
  const OPT=[['kunal761','kunal761'],['se','se']];   // selectable, as in gate 15 (CT_G15_GEOS=kunal761,se)
  const pick=(process.env.CT_G15_GEOS||'').split(',').map(s=>s.trim()).filter(Boolean);
  if(pick.length){const bad=pick.filter(p=>!ALL.concat(OPT).some(a=>a[0]===p));if(bad.length)throw new Error('CT_G15_GEOS: unknown geometry '+bad.join(','));}
  const ROWS=pick.length?ALL.concat(OPT).filter(a=>pick.includes(a[0])):ALL;
  if(NO_EXCUSE.length)L.note('!! CT_G15_NO_EXCUSE='+NO_EXCUSE.join(',')+' - A MEASUREMENT RUN: the walk excusals of these cards are OFF, so their walk checks count (an excusal is earned by this run, never given)');
  L.note('geometries: '+ROWS.map(g=>g[0]).join(' ')+(pick.length?'  (CT_G15_GEOS subset)':'')+(NC?'   NEGATIVE CONTROL '+NC+' at card '+NC_CARD:''));
  const walk=async(GEOS)=>{
  // WALK-BODY-BEGIN: this loop is BYTE-IDENTICAL in gates/regress/15-gallery-playall.js and gates/regress/249-gallery-walk-375x812-and-the-gallery-blocks.js (#553 split); gate 249 asserts the md5 of the text between these two markers matches
  for(const [lab,geo] of GEOS){
    const b=await L.launch({geo:L.geoKey(geo),name:'playall-'+lab,store:Object.assign({ct_pool:'3'},WALK_SEG)});await b.ctx.addInitScript(require('../drive/aloud').VOICE({ms:60}));/* #557 LS47: headless Chromium has no voice, and five of the cards are about one: a stand-in */await b.open();
    /* #451: the pin reads the ASK QUEUE, not every card in the gallery. The gallery also renders the eight fixed
       states the harness drives, and those are NOT asks - see chess.jsx const TS. BOTH populations are asserted
       below, so this pin does not rest solely on the data-ct scoping that one commit introduced (#432: a check that
       reads only what the fix added cannot see what the fix removed). */
    const titles=await b.askTitles();const N=titles.length;
    const allTitles=await b.cardTitles();
    // PINNED, not a floor. `N>=6` was two cards of slack, and since walkOk takes N from this same call both
    // sides moved together: delete two cards from SC and N would be 6, every caption would read /6, and the
    // gate would go green having walked six. A deliberate change to the gallery updates this line on purpose.
    // measured off b.cardTitles(), not guessed: card 6's own id is `US-R`, while its seven mid-walk steps
    // re-caption as US-R01, US-R03 and so on. My first draft of this pin wrote US-R01 from the walk's
    // captions and would have gone red on a healthy build.
    const ids=titles.map(t=>t.split(' · ').slice(0,2).join(' '));
    L.say(EXPECTED_N===PINNED_IDS.split('|').length,
      lab+': the pin is self-consistent - EXPECTED_N agrees with the id list this commit declares',{EXPECTED_N,pinned:PINNED_IDS.split('|').length});
    L.say(N===EXPECTED_N&&ids.join('|')===PINNED_IDS,
      lab+': the ask queue holds the '+EXPECTED_N+' cards this commit pins, in order ('+N+')',ids);
    // the fixture list, asserted as a population so it cannot quietly vanish and take five gates' route in with it
    L.say(allTitles.length===EXPECTED_N+EXPECTED_STATES,
      lab+': the gallery renders the '+EXPECTED_N+' asks AND the '+EXPECTED_STATES+' harness states that five gates tap ('+allTitles.length+')',
      {asks:N,all:allTitles.length,want:EXPECTED_N+EXPECTED_STATES});
    for(const need of STATE_IDS){
      L.say(allTitles.some(t=>new RegExp('^\\d+ \u00b7 '+need.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' \u00b7 ').test(t)),
        lab+': the harness state card "'+need+'" is still reachable by the label gates/lib.js b.card() locates it by',
        allTitles.filter(t=>t.indexOf(need)>=0));
    }
    await b.home();const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.click();await b.settle(400);
    /* THE PLAY-ALL BUTTON IS GUARDED, AND ITS ABSENCE IS DECLARED RATHER THAN THROWN. chess.jsx renders no
       Play button at all when the ask queue is EMPTY - which is this feature's SUCCESS condition, the state it
       exists to reach the day Kunal clears the list. Unguarded, this `.click()` then times out and the gate THROWS,
       taking every walk assertion after it down with it - the #393 fault this file already fixed once in block S
       ("a gate that halts on the first missing element hides every regression after it"). So: count first, and if
       the button is not there, say so as a red on a named assertion and a declared skip rather than as a throw.
       WHAT IS STILL OWED, AND IT IS NOT IN THIS FILE: the other half of
       jobs/the-gallery-ask-queue-has-no-coverage-for-being-empty-which-is-its-success-condition-2026-10-01 is a
       CT_* override that truncates or empties SC at launch, in the shape of CT_HM_BLOCKS. That lives in chess.jsx,
       which this run may not touch, so the empty and one-card states still have no POSITIVE coverage - this guard
       only stops the gate from throwing when they arrive. Recorded on that job as a skip, not as done. */
    const pab=b.page.locator('button[data-ct="gal-rec-up"]');   /* QA44: the walk is the upright group's Record button (Play all is gone: two buttons, upright then sideways) */
    const pabN=await pab.count();
    L.say(pabN>0,lab+': the gallery offers a Play-all button to walk ('+pabN+' found) - if the ask queue is EMPTY this is the expected red and the walk below is skipped BY DECLARATION, not by a harness throw',{pabN,asks:N});
    if(pabN===0){L.note(lab+': walk skipped - no Play-all button, which is what an empty ask queue renders. The queue pin above still ran, so this run is not vacuous about the queue itself.');await b.close();continue;}
    const recOn=await OVREC(b).catch(()=>false);
    await pab.first().click();const walkT0=Date.now();   // #553 B1: the walk's own clock, so a shrink names when (and so on which screen of a walk card) it happened
    let ovCompared=0;const ovDisagree=[];
    const seen=[];let done=false;const scrolled=[],shrunk=[],pageScroll=[],unsettled=[],cards=[];
    let cur=null,base=null,raced=0,sampled=0,lateBase=0;
    let lastSample=Date.now();
    for(let i=0;i<16000;i++){                                 // runaway guard only; the walk breaks on RECORDING COMPLETE
      // #553 B1: was 4000, which ended the walk before card 5 once AUD (100 s) and SPD (60 s) joined - measured with the walk excusals
      // off (CT_G15_NO_EXCUSE=AUD,DSK,SPD, 06:56Z): DSK began about 246 s in and 'card 5 never appeared' at both geometries. The walk is
      // now about 420 s; the guard still only stops a walk that never ends, and 'the run ends on RECORDING COMPLETE' still asserts it ended.
      // #554 B3 (resumed seat): 8000 -> 16000. The five look cards made the walk about 560 s and 8000 ended it at SPD, before RECORDING COMPLETE
      // (48 captions seen, trial c341c35fcda5).
      const cap=await CAP(b);
      if(cap&&cap!==cur){
        cur=cap;seen.push(cap);
        if(/RECORDING COMPLETE/i.test(cap)){done=true;break;}
        if(ONWAY(cap)){base=null;lastSample=Date.now();continue;}   // QA47: the step is on its way; its own caption follows, and is baselined then
        if(NC&&new RegExp('·\\s*'+NC_CARD+'/').test(cap)&&(NC==='unsettled'||NC==='hideEntry'))L.note('NC '+NC+': '+await inject(b,NC));
        const s=await settleBoard(b);base=s.st.ok?s.st.w:null;
        const first=s.reads[0].w;
        // what the OLD baseline (the first post-caption frame) would have been, from the same series
        const oldBase=first, oldWouldRed=(oldBase!==null&&base!==null&&base<oldBase-TOL);
        cards.push({cap:cap.slice(0,34),first,base,settleMs:s.st.ok?s.st.fromMs:null,oldWouldRed,
          sawBoard:s.reads.some(r=>r.w!==null&&isFinite(r.w))});
        L.note(lab+' card "'+cap.slice(0,34)+'": first read '+first+', settled baseline '+base+
          (s.st.ok?' (held from '+s.st.fromMs+'ms of the 900ms window)':' NOT SETTLED: '+s.st.why)+
          (oldWouldRed?'   <- the OLD first-frame baseline would have reported a shrink of '+(oldBase-base).toFixed(2)+'px here':''));
        if(!s.st.ok&&s.st.why!=='no board')unsettled.push({cap:cap.slice(0,34),why:s.st.why,reads:s.reads.map(r=>r.w).slice(0,20)});
        if(NC&&new RegExp('·\\s*'+NC_CARD+'/').test(cap)&&NC!=='unsettled'&&NC!=='hideEntry')L.note('NC '+NC+': '+await inject(b,NC));
        lastSample=Date.now();continue;
      }
      if(cap&&/RECORDING COMPLETE/i.test(cap)){done=true;break;}
      if(Date.now()-lastSample<700){await b.settle(TICK);continue;}
      lastSample=Date.now();
      const r0=await OVREAD(b);   // the page's own clock before the harness reads: see the comparison below
      const m=await b.metrics();
      if(await CAP(b)!==cur){raced++;continue;}                // metrics is two evaluates; do not attribute across a change
      if(!cur)continue;
      sampled++;
      /* #550 lead, final suite: the IPAD card is a WALK across screens under one caption (the shrink check below already excuses it), and
         at 375x679 it passes through pages that still scroll there (jobs/pages-that-scroll-must-fit-on-one-screen-2026-11-11, open;
         the long lists may scroll by design, AUD-L08/L16). Seen at 37, 204.7 and 261.3px over in this run's suites, and 0 in others,
         by which screen the sample caught. Those pages have their own gates (159 and the job's list); this check is for the cards. */
      /* #552 (batch 13, run 3) reddened here on a 2px Review-entry frame; #553 moved the verdict to the frame recorder (see ovEpisodes).
         What a sample does now is CHECK THE RECORDER: when the recorder's value has been steady for 200ms, it must equal b.over()'s. */
      {const rr=await OVREAD(b);/* #557, the lead, 26 Dec 2026: steady means from BEFORE the harness's reading until after it. The harness reads in three calls, and on a slow moment more than 200ms passed between its reading
         (459) and the recorder's (773): the list on LIS-4 had opened a page in between, and both had been right. */
      if(rr&&r0&&rr.cur!==null&&rr.steadyMs>=200&&rr.now-rr.steadyMs<=r0.now){ovCompared++;if(Math.abs(rr.cur-m.over.over)>0.6)ovDisagree.push({cap:cur.slice(0,34),rec:rr.cur,harness:m.over.over});}}
      const pf=await PAGEFIX(b);
      if(pf.bodyPos!=='fixed'||!/^(auto|scroll)$/.test(String(pf.rootOv))||pf.docScroll>0)
        pageScroll.push(Object.assign({cap:cur.slice(0,34)},pf));
      if(ONWAY(cur))continue;
      const rec=cards[cards.length-1];
      if(m.board&&rec)rec.sawBoard=true;
      if(m.board&&base===null&&rec&&(rec.lateTried||0)<2){    // the board arrived after the entry window
        rec.lateTried=(rec.lateTried||0)+1;
        const s2=await settleBoard(b);base=s2.st.ok?s2.st.w:null;if(s2.st.ok)lateBase++;
        if(rec){rec.base=base;rec.settleMs=s2.st.ok?s2.st.fromMs:null;}
        L.note(lab+' card "'+cur.slice(0,34)+'": no board at entry; settled baseline '+base+' once it appeared'+
          (s2.st.ok?' (held from '+s2.st.fromMs+'ms of a second 900ms window)':' NOT SETTLED: '+s2.st.why));
        if(!s2.st.ok&&s2.st.why!=='no board')unsettled.push({cap:cur.slice(0,34),why:s2.st.why,late:true,reads:s2.reads.map(r=>r.w).slice(0,20)});
        continue;
      }
      if(m.board&&base!==null&&m.board.w<base-TOL&&!shrinkExcused(cur,lab,m.board.w))shrunk.push({cap:cur.slice(0,34),base,to:m.board.w,t:Date.now()-walkT0});   /* #550: the IPAD card is a WALK across screens (lesson, puzzle, game, review) under one caption, so its board changes size by design; every other card is one screen */
    }
    await b.shot('playall-'+lab+'-final');
    L.say(done,lab+': the run ends on the RECORDING COMPLETE frame ('+seen.length+' captions seen)');
    const w=walkOk(seen,WALK_N(N));
    L.say(w.ok,lab+': every one of the '+WALK_N(N)+' gallery cards this gate walks was reached, in order ('+seen.length+' captions'+
      (w.ok?', card numbers '+w.ns.join(',')+')':') - '+w.why),w.ok?undefined:seen.map(c=>c.slice(0,44)));
    /* #553: the verdict, from every frame of the walk. IPAD is a walk across screens that may scroll (see above) and is excused as before. */
    const ovR=recOn?await b.page.evaluate(()=>({ev:(window.__g15ov||{}).ev||[],frames:(window.__g15ov||{}).frames||{},now:Math.round(performance.now())})):{ev:[],frames:{},now:0};
    const eps=ovEpisodes(ovR.ev.map(e=>ONWAY(e.cap)?Object.assign({},e,{over:0}):e),ovR.now,OV_WIN,OV_HOLD);   // QA47: a screen passed on the way is not the card's; one still over when the card's own caption comes up counts from there
    for(const e of eps){
      const tag='      '+lab+' card "'+String(e.cap||'').slice(0,34)+'": over '+e.peak+' from '+e.onset+'ms';
      {const ex=excused(e.cap,'scroll');if(ex){L.note(tag+' - excused for '+ex+': '+WALK_EXCUSE[ex].scroll);continue;}}
      if(e.persists)scrolled.push({cap:String(e.cap||'').slice(0,34),over:e.peak,onset:e.onset,why:e.why});
      else L.note(tag+', cleared in '+e.ms+'ms and held - a layout-in-progress frame of the fit loop, not counted (#553, ovEpisodes)');
    }
    const capsNoFrames=seen.filter(c=>!/RECORDING COMPLETE/i.test(c)&&!(ovR.frames[c]>0));
    L.say(recOn&&capsNoFrames.length===0&&Object.keys(ovR.frames).length>0,lab+': the frame recorder ran under every caption of the walk ('+
      Object.values(ovR.frames).reduce((a,v)=>a+v,0)+' frames, '+ovR.ev.length+' changes, '+eps.length+' over-episodes) - the verdict below is over every painted frame, not a sample',
      {recOn,capsNoFrames:capsNoFrames.map(c=>c.slice(0,34))});
    L.say(ovCompared>=Math.max(1,N)&&ovDisagree.length===0,lab+': the recorder reads the same overflow as the harness\'s own b.over() at every steady sample ('+ovCompared+' compared, '+ovDisagree.length+' disagreed)',ovDisagree.slice(0,3));
    L.say(scrolled.length===0,lab+': no card leaves the page scrolling',scrolled.slice(0,3));
    // expected vacuous by design and kept as a tripwire for the design changing: index.html says #root is the
    // app's scroller and "the page never does", so docScroll is 0 on every screen (CLAUDE.md, two false P0s).
    L.say(pageScroll.length===0,lab+': the page itself cannot scroll - body is out of flow and #root is the scroller',pageScroll.slice(0,3));
    // ── THE FIVE BOARD-CONDITIONED CHECKS ARE REPORTED, NEVER CREDITED, WHEN THERE IS NO BOARD TO CHECK
    // [#544 item (31); jobs/three-suite-assertions-read-an-empty-or-constant-denominator-as-a-pass-2026-10-07,
    // P1, this file's instance found by antagonist B of #493 while reading the suite log for vacuity].
    // WHAT WAS WRONG, and this file already said half of it: `const EXPECT_BOARD=[]` makes capWants
    // constant-FALSE, so missingBoard and noBase are unconditional passes and unexpectedBoard reduces to
    // `withBoard===0`, which is the NEXT assertion - the same measurement counted as two PASSes. shrunk and
    // unsettled are conditioned on a board existing in the same way. SIX of the eight board-conditioned PASS
    // lines could not independently fail, and the file DECLARED that in a comment and credited them anyway,
    // which is precisely the half #493's own note says must not happen.
    // THE JOB OFFERS TWO REMEDIES AND ONLY ONE OF THEM IS AVAILABLE HERE [the rule against treating a flag's
    // proposed fix as a prescription]: "either populate EXPECT_BOARD or convert the vacuous cases to notes".
    // POPULATING IT WOULD BE FALSE. This walk's own measurement, taken at both geometries over five runs and
    // recorded above, is that the captions WITHOUT a board are exactly one and that the five board-owning
    // cards are driven by block S instead - which is why the declaration assertion below asserts
    // `withBoard===0`. Pinning a card id here would assert a board this walk does not paint.
    // SO THEY BECOME NOTES, AND ONLY IN THE STATE THAT MAKES THEM INERT. When a board IS painted, or when a
    // future commit pins one, every one of them is a real assertion again and unexpectedBoard stops being a
    // duplicate - so this does not weaken the gate, it stops it claiming eight checks where it ran one.
    const withBoard=cards.filter(c=>c.sawBoard).length;
    const boardInert=(EXPECT_BOARD.length===0&&withBoard===0);
    const sayBoard=(cond,msg,detail)=>{
      if(boardInert)L.note(lab+': NOT CHECKED (no board in this walk, EXPECT_BOARD empty) - '+msg);
      else L.say(cond,msg,detail);
    };
    sayBoard(shrunk.length===0,lab+': no board shrinks inside a card, against a SETTLED baseline',shrunk.slice(0,3));
    sayBoard(unsettled.length===0,lab+': every card whose board is measurable settles inside the 900ms window',unsettled.slice(0,2));
    /* THE SAMPLE FLOOR IS SCOPED TO THE QUEUE, NOT A CONSTANT 8 [R18]. It read `sampled>=8`, a bare literal from a
       time when the ask list was pinned at eight cards. #451 turned that list into a real QUEUE whose length is the
       thing that varies, and the walk's wall clock is now the queue's total hold: two cards give roughly 24 samples
       while ONE SHORT CARD can fall through 8 on a perfectly healthy build. A floor that reds because Kunal did
       what the feature asked him to do is worse than no floor - and a floor of 8 against a two-card queue is also
       three times slacker than it looks. One sample per queued card is the honest floor: being non-vacuous is the
       only thing this line was ever for. So it is derived from N, the count the pin above already established, and
       the scope is published with the number rather than left in the literal. */
    const SAMPLE_FLOOR=Math.max(1,N);
    L.say(sampled>=SAMPLE_FLOOR,lab+': the walk actually took samples to assert over - at least one per queued card ('+sampled+' attributed against a floor of '+SAMPLE_FLOOR+' for '+N+' cards, '+raced+' discarded across a caption change)',{sampled,floor:SAMPLE_FLOOR,N,raced});
    // the population this gate's board assertion actually covers, pinned to the MECHANISM rather than to a card
    // count that the gallery can change under it: a caption whose board was never on screen has nothing to
    // baseline (the Starting frame), but one whose board WAS on screen must never be left unbaselined - which is
    // what the old lazy `if(curBoard===null)curBoard=m.board.w` did cover and a fixed entry window alone does not
    // (measured: card 6/8 US-R01 shows no board for the first 11.5s of its 52s).
    // AND THE POPULATION ITSELF MUST BE ASSERTED, not merely printed. Every board check here is conditioned on
    // the board existing, so a bundle whose board is display:none passes ALL of them - measured by the #416
    // antagonist at 24 pass / 0 fail with this line printing "2 of 15" and nothing reading it. That is the
    // count-with-no-assertion fault (#405, #413's invariant 4b), and the number was already on the page.
    // PINNED TO THE MECHANISM, NOT TO A COUNT WITH SLACK. The first draft of this line asserted
    // "at least 13 of 15", and a bar with one caption of slack is how a frozen denominator starts - a gallery
    // that legitimately gains one boardless caption would spend the slack silently. Measured at both
    // geometries over five runs, the captions WITHOUT a board are exactly one, and it is the frame whose own
    // text is "Starting...". So assert that: any other boardless caption is a finding, and a deliberate
    // change to the gallery has to come through here on purpose.
    // withBoard is computed above, beside boardInert, so the five checks can be gated on it [#544 item (31)]
    // #451: two-sided against EXPECT_BOARD. `capWants` reads the card id out of the caption itself rather than
    // out of SC, so the expectation stays external to the thing it checks.
    const capWants=(cap)=>EXPECT_BOARD.some(id=>new RegExp('\\s'+id.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s').test(cap));
    const missingBoard=cards.filter(c=>!/Starting/.test(c.cap)&&capWants(c.cap)&&!c.sawBoard);
    const unexpectedBoard=cards.filter(c=>!/Starting/.test(c.cap)&&!capWants(c.cap)&&c.sawBoard);
    sayBoard(missingBoard.length===0,lab+': every caption whose card is pinned to show a board showed one ('+
      withBoard+' of '+cards.length+' captions had a board; '+EXPECT_BOARD.length+' card ids pinned)',
      missingBoard.map(c=>c.cap));
    sayBoard(unexpectedBoard.length===0,lab+': no caption painted a board where this commit pins none - so a card '+
      'whose state changes under us cannot pass by being boardless',unexpectedBoard.map(c=>c.cap));
    // AND THE VACUOUS CASE IS STATED, NOT SKIPPED. With EXPECT_BOARD empty every board-conditioned check in this
    // gate (shrunk, unsettled, noBase, and the two above) is trivially satisfied, which is precisely how an
    // assertion dies without anybody noticing (#405's frozen denominator; the #416 antagonist's 24 pass / 0 fail
    // over a display:none board). So assert the condition itself: if nothing is pinned, nothing may have painted
    // a board, and the log says in one line that the board invariants are carried elsewhere this run.
    if(EXPECT_BOARD.length===0){
      L.say(withBoard===0,lab+': EXPECT_BOARD is empty and NO caption painted a board - the board-shrink, settle '+
        'and baseline checks in this gate are inert this run BY DECLARATION, and the states they covered are '+
        'pinned in 10-gameover, 13-play-after-moves, 11-lesson, 12-hint, 20-review and 14-uat-review-card',
        {withBoard,captions:cards.length});
    }
    const noBase=cards.filter(c=>c.sawBoard&&c.base===null);   // #451: inert while EXPECT_BOARD is empty, asserted as such above
    sayBoard(noBase.length===0,lab+': every caption whose board was on screen got a settled baseline ('+
      cards.filter(c=>c.sawBoard).length+' of '+cards.length+' captions had a board, '+lateBase+' baselined late)',
      noBase.map(c=>c.cap));
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
    L.say(bad.length===0,lab+': no app error beyond the allowed engine trap',{allowed:b.errs.length-bad.length,other:bad.slice(0,2)});
    await b.close();
  }
  // WALK-BODY-END
  };
  await L.serve();for(const g of ROWS)ST.play(g[0],()=>walk([g]));   // two walks at a time: each is the app's own timers and a reader in its own page, and most of both is waiting
  await ST.all();
},'GALLERY-WALK-2');
