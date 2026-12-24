// gates/regress/71-resume-row-agrees-with-the-board.js
// #474, for jobs/playhist-goes-stale-when-another-mode-replaces-the-board-so-resume-offers-a-phantom-game-2026-10-03.
// Story US-R16 (clause 6, added at #474), case TC-R46.
//
// WHAT IS UNDER TEST. #469 added the Play setup sheet's "Resume your game in progress (N moves played)" row and
// rendered it on `playHist.length>0`. `playHist` is a SEPARATE piece of state from the board: selectOpening
// (chess.jsx:3627) calls setGame(...) directly and never touches playHist, so after a lesson replaces the board
// the row is computed from one quantity and the board from another, and THE TWO DISAGREE ON SCREEN NINE PIXELS
// APART. Measured on the real shipped #473 bundle (96c21b94df25) at 375x730, driven, with an arrival assertion
// at both ends: a live Pass & Play at 3 plies, then Home -> Discover -> Openings -> Italian Game -> the lesson's
// ✕ -> the Play tile gives [data-ct="setup-resume"] reading "▶ Resume your game in progress (2 moves played)"
// while [data-ct="play-moverow"] ALREADY READS EMPTY. The app promised a game that was already gone, which is
// worse than the pre-#469 sheet that promised nothing.
//
// WHY THE ASSERTIONS ARE SHAPED THIS WAY - each one is a trap this project has already paid for:
//
//  1. BOTH HALVES, OR A PERMANENTLY DEAD ROW PASSES. #469's D2 lesson and #471's rule 1: an assertion that the
//     row is ABSENT after a mode switch is satisfied by a row that never renders at all, which would be a
//     regression destroying the affordance #469 was built for. So block A asserts the row is PRESENT over a
//     genuine live game and that tapping it gives the game back WITH ITS MOVES, and block B asserts it is gone
//     once the board is no longer that game. Neither block is evidence on its own.
//
//  2. THE ARRIVAL ASSERTIONS ARE THE POINT, AND THIS GATE'S OWN FIRST DRAFT NEEDED THEM. My first probe printed
//     "no disagreement" on all three doors. It was a FALSE NEGATIVE: the navigation back to the sheet had
//     failed, so play-moverow read null because the screen was never reached, not because the row was honest.
//     That is CLAUDE.md's #385 rule - when an assertion says "X is absent in state S", assert first that X was
//     present just before AND that S was actually reached. A2a asserts the sheet is up before anything is read
//     about it, and B2a asserts it again after the mode switch.
//
//  3. A RELOAD WOULD MAKE EVERY READING VACUOUS, AND ONE DRIVER DOES RELOAD. A page reload destroys React state,
//     playHist included, so the row would be absent for the wrong reason and this gate would go green over the
//     shipped defect. `window.__ctLive` is set after the live game is built and re-read after the mode switch;
//     B2z asserts it survived. Measured: gates/drive/puzzles' `train` state DOES reload (the sentinel caught it),
//     which is why the lesson door is the one driven here and the puzzle door is named as not covered below.
//
//  4. A COUNT IS CROSS-CHECKED AGAINST THE OTHER READOUT OF THE SAME QUANTITY, not asserted against a regex.
//     #469 shipped this row printing `playHist.length` and calling it "moves" - "3 moves played" over a move row
//     showing two - and its gate was green because the string satisfies any regex for a move count perfectly
//     (#385's shape-is-not-a-value). A3 parses the highest move NUMBER out of play-moverow and requires the
//     row's own figure to equal it. This is a legitimate cross-check and not a circular one: after this build the
//     two are derived from the same board, so a disagreement means the derivation broke, which is the thing worth
//     catching. BUT ITS LIMIT IS NAMED, because antagonist A measured it: in the coincidence state of block C
//     both readouts derived from the same WRONG board and agreed (1 = 1), so A3 passed over a phantom game. A3
//     is a check on the derivation, not a detector of the phantom; C1 is what detects that.
//
//  5. THE ARM IS THE SAME LIE IN THE SAME SHEET. setup-start armed off raw `playHist.length` too, so after a
//     lesson it demanded "Tap again to discard your game and start" about a game that no longer existed - a
//     sentence that is simply false, which is the shape #471's veto was about. B4 requires one tap to apply when
//     there is nothing to lose; A4 is its other half, requiring the arm to still fire when there is.
//
// NEGATIVE CONTROL. The real shipped #473 bundle, which is the actual broken build and costs nothing to keep:
//   CT_APP=gates/.trial/app-473-shipped.js node gates/regress/71-resume-row-agrees-with-the-board.js
// Measured there: 30 PASS / 4 FAIL - B1 and B4 RED at BOTH geometries (the row present at "(2 moves played)"
// over an empty move row, and the start button arming over the gone game). THIS LINE FIRST SAID "B1 and B1b RED"
// AND THAT IS WRONG [R18]: B1b asserts the MOVE ROW IS EMPTY, which is true on #473 too - that is the defect, not
// the fix - so B1b PASSES on the control, as claude/agents/controls/474-NC-473-shipped.log records. Antagonist A
// caught it; a control result written from memory rather than read back is exactly what this file will be cited
// for later. Block A is GREEN on both bundles and must be - the affordance works on #473 for a game that really
// is live; it is blocks B and C that separate them.
//
// NOT COVERED, STATED RATHER THAN IMPLIED. The PUZZLE and REVIEW doors, which also call setGame and are the
// job's own open notChecked items: driving the Puzzles tile reached the roadmap WITHOUT replacing the board (the
// move row still read "1.f3 1…e5 2.g4", so the probe never exercised the class) and the puzzles driver reloads.
// Those two doors are therefore NOT EXERCISED here, not clean. The fix is keyed on the board rather than on any
// one door, so it covers them by construction - and a construction argument is not a measurement, which is why
// it is written here as the gap it is.
//
// CHANGED BY PL10 (batch 18, B11; jobs/a-game-in-progress-survives-closing-the-app-2026-12-23): THE GAME IS NO LONGER GONE. Until PL10 a lesson over
// the board destroyed the game, so the honest thing was to offer nothing, and blocks B and C asserted that absence (B1, B4, C1, C2). Now the
// game is kept as it is played (ct_keptgame), a lesson does not touch it, and the row must offer it. What these blocks were for is unchanged - the
// row must never promise a game and hand over something else - so each now asserts the row IS there with the KEPT game's own count, Start asks before
// it takes that game's place, and a tap gives back the kept game's own moves (B5, C3) and not the lesson's line: in block C the lesson's
// board has the same two plies, which is what an identity check that only counts cannot tell apart.
'use strict';
const L=require('../lib'), P=require('../drive/play'), LE=require('../drive/lesson');
// PL10: tap the resume row and read the game it gives back
async function resumeAndRead(b){await b.tapCt('setup-resume',900).catch(()=>{});await P.ensureMovesShown(b);await b.settle(250);
  return b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');return {sheet:!!document.querySelector('[data-ct="setup-start"]'),row:e?(e.innerText||'').replace(/\s+/g,' ').trim():null};});}

const GEOS=[{k:'kunal730',w:375,h:730},{k:'se',w:320,h:568}];
const onSheet=(b)=>b.page.evaluate(()=>!!document.querySelector('[data-ct="setup-start"]'));
const alive=(b)=>b.page.evaluate(()=>window.__ctLive===1);
// the highest MOVE number the move row prints: "1.f3 1…e5 2.g4" -> 2
const rowMoves=(s)=>{const m=String(s||'').match(/(\d+)\s*[.…]/g);if(!m)return 0;return Math.max(...m.map(x=>parseInt(x,10)));};
const stated=(s)=>{const m=String(s||'').match(/\((\d+)\s+moves?\s+played\)/);return m?parseInt(m[1],10):null;};

async function liveGame(b){
  await P.states['pp-m0'](b);
  await b.move('f2','f3'); await b.move('e7','e5'); await b.move('g2','g4');
  await b.page.evaluate(()=>{window.__ctLive=1;});
}
// out of a lesson by its close button, found by its name: since LY24 (batch 18, one header on every screen) it is drawn as the arrow at the top left and carries no
// ✕ to find, so the tap this gate made on "✕" reached nothing and every line after it in blocks B and C could not run. An older bundle still has the ✕.
async function closeLesson(b){const x=b.page.locator('button[aria-label="Close lesson"]').last();if(await x.isVisible().catch(()=>false))await x.click();else await b.tapText(/^✕$/).catch(()=>{});await b.settle(600);}
async function openSheet(b){ await b.tapCt('play-home').catch(()=>{}); await b.settle(400); await b.tile('Play'); await b.settle(800); }

/* ▶ Start game SITS BELOW THE FOLD at 320x568 - gates/drive/play.js carries tapStart() for exactly that
   reason, and #386/#390 is the rule that says to go and look before writing a new tap. My first draft tapped
   it with a bare tapCt and the click landed on nothing: A4 went red at `se` on BOTH bundles (an instrument
   fault reported as a defect), and WORSE, B4 went green on the CONTROL there - a vacuous pass, because no tap
   means no arm means "does not demand a second tap" is satisfied by a button that was never pressed.
   tapStart() is not the fix either: it taps TWICE by design, which is the opposite of what A4 and B4 measure.
   So: scroll the sheet's own scroller, ASSERT the button is on screen, then tap exactly once. */
async function tapStartOnce(b,geoH){
  await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="setup-start"]');if(e)e.scrollIntoView({block:'center'});});
  await b.settle(250);
  const r=await b.rect('[data-ct="setup-start"]');
  const onScreen=!!r&&r.y>=-0.5&&(r.y+r.h)<=geoH+0.5;
  const before=r?String(r.text||''):null;
  if(onScreen)await b.tapCt('setup-start',800).catch(()=>{});
  const after=await b.text('[data-ct="setup-start"]');
  return {onScreen,rect:r,before,after};
}

L.run(async()=>{
for(const g of GEOS){
  const G=g.k;

  /* ── BLOCK A: THE AFFORDANCE STILL WORKS. The other half of block B, and without it B is satisfied by a row
     that never renders - which would silently undo the whole point of #469. ── */
  {
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b71-live-'+G}); await b.open();
    await liveGame(b);
    const row=await b.text('[data-ct="play-moverow"]');
    const plies=await P.plies(b);
    L.say(plies===3&&rowMoves(row)===2,G+' A1 ARRIVAL: a live Pass & Play game of 3 plies is on the board',{plies,row});
    await openSheet(b);
    const sheet=await onSheet(b), resume=await b.text('[data-ct="setup-resume"]');
    L.say(sheet,G+' A2a ARRIVAL: the Play setup sheet is up, so what follows is read about the right screen',{sheet});
    L.say(sheet&&resume!==null,G+' A2 the resume row IS offered over a game that really is live',{resume});
    L.say(stated(resume)===rowMoves(row),G+' A3 CROSS-CHECK: the count the row states equals the highest move number the move row prints (not merely regex-shaped)',{stated:stated(resume),moveRow:rowMoves(row),resume});
    const s0=await b.text('[data-ct="setup-start"]');
    const t=await tapStartOnce(b,g.h);
    L.say(t.onScreen,G+' A4a ARRIVAL: the Start button was scrolled on screen before being tapped, so A4 measures the app and not a click that missed',{rect:t.rect});
    L.say(t.onScreen&&/Start game/.test(String(s0))&&/Tap again/.test(String(t.after)),G+' A4 one tap on Start ARMS rather than destroying a game that is genuinely live',{before:s0,after:t.after,onScreen:t.onScreen});
    // and resume gives the game back WITH its moves
    await b.tapCt('setup-resume',800).catch(()=>{});
    const back=await b.text('[data-ct="play-moverow"]');
    L.say(rowMoves(back)===2,G+' A5 tapping resume returns the game WITH its moves, not a fresh board',{back});
    L.say(b.errs.length===0,G+' A9z zero app console errors',b.errs.slice(0,3));
    await b.close();
  }

  /* ── BLOCK C: THE COINCIDENCE. THIS BLOCK EXISTS BECAUSE BLOCK B COULD NOT FAIL ON IT. ──
     Block B pairs a 3-ply live game with a 0-ply lesson board, so the two lengths can never collide and a
     LENGTH-ONLY predicate passes it. Antagonist A broke this build's first candidate by changing one number:
     a 2-ply live game and a lesson PRACTICE played out to 2 plies. Measured on that candidate (44ad5b485e57)
     at both geometries: the row came back reading "Resume your game in progress (1 move played)" over the
     lesson's board and Start armed again. The fixture had encoded the same assumption as the code, which is
     the trap CLAUDE.md records at #432/#433. The predicate is now an identity test and this block is what
     holds it to that - C1 is RED on a length-only predicate and GREEN on the shipped one. ── */
  {
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b71-coin-'+G}); await b.open();
    await P.states['pp-m0'](b);
    await b.move('f2','f3'); await b.move('e7','e5');          // TWO plies, not three: that is the whole point
    await b.page.evaluate(()=>{window.__ctLive=1;});
    const livePlies=await P.plies(b);
    await openSheet(b);
    const pre=await b.text('[data-ct="setup-resume"]');
    L.say(livePlies===2&&pre!==null,G+' C0 ARRIVAL: a TWO-ply live game exists and its resume row is up',{livePlies,pre});
    await b.tapCt('setup-resume',800).catch(()=>{});

    let at=false; try{ await LE.states['practice-correct'](b); at=true; }catch(e){}
    // the lesson board must itself be at TWO plies, or the collision never happens and C1 proves nothing
    const lessonPlies=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="moves-panel"]');return e?(e.innerText||'').trim():null;});
    L.say(at,G+' C0b ARRIVAL: the lesson practice was reached, so the board was replaced by a PLAYED line rather than a reset',{at,lessonPlies});
    await closeLesson(b);
    await b.tile('Play').catch(()=>{}); await b.settle(800);

    const sheet=await onSheet(b), live=await alive(b);
    L.say(live&&sheet,G+' C0c ARRIVAL: back on the setup sheet with no reload',{live,sheet});
    if(sheet&&live&&at){
      const resume=await b.text('[data-ct="setup-resume"]');
      const row=await b.text('[data-ct="play-moverow"]');
      L.say(resume!==null&&stated(resume)===1,G+' C1 THE COINCIDENCE: the lesson\'s board carries the SAME ply count as the game, and the row offers the KEPT game (1 move played)',{resume,row});
      const s0=await b.text('[data-ct="setup-start"]');
      const t=await tapStartOnce(b,g.h);
      L.say(t.onScreen,G+' C2a ARRIVAL: Start was on screen when tapped',{rect:t.rect});
      L.say(t.onScreen&&!/Tap again/.test(String(s0))&&/Tap again/.test(String(t.after)),G+' C2 and Start asks first, because that game is there to lose',{before:s0,after:t.after});
      const back=await resumeAndRead(b);
      L.say(back.sheet===false&&/^1\.? ?f3 ?1…? ?e5$/.test(String(back.row||'').replace(/\u2026/g,'…')),G+' C3 a tap gives back the game itself, 1.f3 e5 - not the lesson\'s line of the same length',back);
    }else{
      L.say(false,G+' C1 NOT RUN: preconditions failed',{sheet,live,at});
      L.say(false,G+' C2a NOT RUN',{sheet,live,at});
      L.say(false,G+' C2 NOT RUN',{sheet,live,at});
      L.say(false,G+' C3 NOT RUN',{sheet,live,at});
    }
    L.say(b.errs.length===0,G+' C9z zero app console errors',b.errs.slice(0,3));
    await b.close();
  }

  /* ── BLOCK B: A lesson replaces the board; the row must offer the game that is kept, and give that game back. ── */
  {
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b71-stale-'+G}); await b.open();
    await liveGame(b);
    // prove the row is up FIRST, so its later absence is a change and not a constant
    await openSheet(b);
    const pre=await b.text('[data-ct="setup-resume"]');
    L.say(await onSheet(b)&&pre!==null,G+' B0 ARRIVAL: the resume row is present BEFORE the mode switch, so block B measures a change',{pre});
    await b.tapCt('setup-resume',800).catch(()=>{});

    let entered=true; try{ await LE.states['intro'](b); }catch(e){ entered=false; }
    L.say(entered,G+' B1a ARRIVAL: the lesson opened, so selectOpening ran and the board was replaced');
    // ── THE INTRO CARD IS NOW GENUINELY UP, AND THIS BLOCK HAS TO DISMISS IT ITSELF [#544 item (30);
    // jobs/the-lesson-drivers-intro-state-dismisses-the-card-it-means-to-hold-2026-10-08].
    // Until that item, D.states['intro'] LEFT THE CARD DISMISSED - its hold-tap landed on the overlay's own
    // backdrop, whose onClick is setIntroCard(false) - so this block walked straight out of the lesson on the
    // ✕ below and nobody knew the card had ever been there. With the hold repaired, the card is a fixed
    // full-viewport overlay and it eats the ✕ tap and the Play tile tap: MEASURED, 39 pass / 10 fail against
    // this gate's own 48 / 0 baseline in #540's archived log, every red downstream of `sheet:false` at both
    // kunal730 and se. That is the job's own notChecked - 'whether any gate's EXPECTED numbers would change
    // once the hold works' - answered by driving it rather than argued.
    // SO THE CARD IS DISMISSED THE WAY A PLAYER DISMISSES IT, and the dismissal is ASSERTED rather than
    // assumed: a silent dependency on the card not being there is exactly what this item removed, and
    // replacing it with a silent dependency on 'Got it' working would be the same fault one step along.
    const hadCard=await b.page.evaluate(()=>!![...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim())));
    L.say(hadCard||!entered,G+' TC-R64d B1a2 ARRIVAL: the lesson intro card is UP after the driver held it, so the dismissal below is a change and not a no-op',{hadCard,entered});
    if(hadCard){ await b.tapText(/^Watch the moves/).catch(()=>{}); await b.settle(400); }
    const cardGone=await b.page.evaluate(()=>!document.querySelector('button')||![...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim())));
    L.say(cardGone,G+' TC-R64d B1a3 the intro card is dismissed, so the close below reaches the lesson and not the card overlay',{cardGone});
    await closeLesson(b);
    await b.tile('Play').catch(()=>{}); await b.settle(800);

    const sheet=await onSheet(b), live=await alive(b);
    L.say(live,G+' B2z NOT VACUOUS: the page did not reload, so playHist was not cleared by a remount',{live});
    L.say(sheet,G+' B2a ARRIVAL: the Play setup sheet was reached after the lesson',{sheet});
    if(sheet&&live&&entered){
      const resume=await b.text('[data-ct="setup-resume"]');
      const row=await b.text('[data-ct="play-moverow"]');
      L.say(row===''||row===null||rowMoves(row)===0,G+' B1b the board is genuinely no longer that game: the move row is empty',{row});
      L.say(resume!==null&&stated(resume)===2,G+' B1 the row still offers the game the lesson took off the board: it is kept (2 moves played)',{resume,row});
      const s0=await b.text('[data-ct="setup-start"]');
      const t=await tapStartOnce(b,g.h);
      L.say(t.onScreen,G+' B4a ARRIVAL: the Start button was on screen when tapped - without this B4 passes on the BROKEN bundle at 320x568, because a tap that misses produces no arm either',{rect:t.rect});
      L.say(t.onScreen&&!/Tap again/.test(String(s0))&&/Tap again/.test(String(t.after)),G+' B4 and Start asks before it discards it',{before:s0,after:t.after,onScreen:t.onScreen});
      const back=await resumeAndRead(b);
      L.say(back.sheet===false&&rowMoves(back.row)===2&&/f3/.test(back.row||'')&&/g4/.test(back.row||''),G+' B5 a tap gives that game back with its moves, 1.f3 e5 2.g4',back);
    }else{
      L.say(false,G+' B1 NOT RUN: preconditions failed',{sheet,live,entered});
      L.say(false,G+' B1b NOT RUN',{sheet,live,entered});
      L.say(false,G+' B4a NOT RUN',{sheet,live,entered});
      L.say(false,G+' B4 NOT RUN',{sheet,live,entered});
      L.say(false,G+' B5 NOT RUN',{sheet,live,entered});
    }
    L.say(b.errs.length===0,G+' B9z zero app console errors',b.errs.slice(0,3));
    await b.close();
  }
}
},'71-resume-row-agrees-with-the-board');
// CONTROL-RECORD: 016ccda 2026-11-14 total=53 red=8 scope=trial:6cd89b7420c6 how=#550 test-system helper B (jobs/control-audit-exists-is-red-and-nothing-runs-it part b): the #473 defect restored - _livePlies read from playHist.length alone, not gated on _boardIsPlayGame - B1, B4, C1 and C2 red at both geometries (the row offers '(2 moves played)' over an empty move row, Start arms 'Tap again to discard your game' over the gone game); block A green as it must be; tip trial 66ccacbf3e7f 53/0
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=57 red=12 scope=trial:15c3d1121d4f how=#557 QA49 (batch 18, B17): [control-records] THE TREE BEFORE (f7313c03's chess.jsx): Home and New game before PL10: a game he left for a lesson was gone, and nothing offered it back - red: "kunal730 C1 THE COINCIDENCE: the lesson's board carries the SAME ply count as the game, an"; the real code (bundle c3fa82add93e) 57 of 57 in the same run
