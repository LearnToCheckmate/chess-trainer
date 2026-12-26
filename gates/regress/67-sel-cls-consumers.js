// gates/regress/67-sel-cls-consumers.js - #442. TC-SELCLS-CONSUMERS / US-R13, US-R03 (the grading ladder; #442 wrote
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#550 item (59); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool' or 'all', driven by gate 34) are NOT exercised here. Its assertions DEPEND on that branch: its TC-R180 counts (#550) and the review-driven blocks read grades the pooled engine produced; its bundle-source blocks do not depend on the branch.
// a Review story id USER-STORIES.md never defined, re-pointed at #549 item (69) as gate 66's was).
//
// WHAT THIS GUARDS. #440 split the grade in two: `sel` (the old centipawn ladder, which SELECTS which
// moves go in a pool) and `cls` (the win-percentage label, which is DISPLAYED). It migrated the four
// SELECTION sites and left the label's other two kinds of consumer where they were, and both then read a
// number that no longer means what they were written against:
//   (1) DECISIONS taken from the label - the Great and Miss overlays. Great's condition was calibrated
//       when Best/Excellent meant the player had played within 40cp of the engine's move, which is the
//       whole premise of the sentence it prints, "The only move that keeps it." Under the new ladder a
//       move losing 1.8 pawns in a decided position still reads Best/Excellent, so GREAT FIRED ON A MOVE
//       THAT WAS NOT THE ENGINE'S: ply 19 of the game below rendered "! Great ... The only move that
//       keeps it." with the rev-best button 7px away offering a DIFFERENT move. That is not an
//       inconsistency, it is FALSE ABOUT CHESS, and it is on Kunal's own geometry.
//   (2) SENTENCES built from the label - the drill capture, which stored cls.label and interpolates it
//       as "you played <san> here, a <label>." It produced "a great." and "a inaccuracy".
// jobs/the-sel-cls-split-migrated-selectors-but-not-every-label-consumer-2026-09-30, two P0s, one cause.
//
// WHICH HALF OF EACH DEFECT THIS GATE DRIVES, DECLARED RATHER THAN LEFT TO BE FOUND (the gate-66 header's
// discipline, and CLAUDE.md's #375 rule):
//   DRIVEN - instance 1 END TO END, on the real game, through the DOM, at 375x730, over every ply.
//            Block D is the assertion, and it goes red on the pre-fix bundle.
//   >>> THE TWO CLAIMS THAT STOOD HERE ARE WITHDRAWN AT #493 [R18], AND THEY ARE WITHDRAWN IN THE FILE
//   >>> THAT CARRIED THEM RATHER THAN CORRECTED SOMEWHERE ELSE. This header read "DRIVEN - instance 2's
//   >>> CONSUMER half: the drill card's rendered sentence, over a seeded store..." and "`label:_S` is
//   >>> asserted by block U's enumeration of what the pool filter can emit". NEITHER WAS TRUE OF THIS
//   >>> FILE WHEN IT WAS WRITTEN. No block here opens a drill card: the D3 note at the foot of this very
//   >>> file records that attempt being CUT after it went red on both bundles on navigation, so the
//   >>> header promised a rendered card the file does not read. And block U asserted nothing whatever
//   >>> about `label:_S` - it compared a gate-declared copy of artic() against itself. A file whose
//   >>> header contradicts its own footer is the carrier problem CLAUDE.md records at #441: the warning
//   >>> lived in prose nothing greps.
//   DRIVEN - instance 2's ARTICLE, through the bundle's own shipped mechanism, read out of the drill
//            goal sentence's call site and exercised over all ten emittable grades. Block U, rebuilt at
//            #493; it reddens 4 of 14 on the free control. SOURCE-LEVEL, NOT RENDERED - see block U's
//            own header for why the rendered route does not exist and who owns getting one.
//   DRIVEN AT SOURCE, NOT RENDERED - instance 2's PRODUCER half, `label:_S` itself. Before #493 NOTHING
//            in this file asserted it: block U proved the ARTICLE is chosen from the word, block D proved
//            the ROW does not contradict itself, and neither read what the capture stored, so the
//            one-token revert of `label:_S` to `label:L` was invisible to the whole suite. Block P now
//            reads the grade the capture stores out of the shipped bundle and reddens on the control.
//            BE PRECISE ABOUT THE LIMIT: it is a structural assertion over source, NOT the rendered card
//            that jobs/gate-67-has-no-assertion-over-the-stored-drill-label-2026-09-30 asks for in its
//            `case` field, and it does not replace it.
//            >>> AND THE REASON THIS FILE USED TO GIVE FOR THAT WAS FALSE. #493's first draft said here
//            >>> that "the rendered route needs a seeded chess.com account and does not exist". BOTH BLIND
//            >>> ANTAGONISTS VETOED IT AND THE VETO WAS UPHELD [R18]. The route exists twice over, in this
//            >>> same suite, today: 51-drill-explain-why.js:101 is a ONE-LINE localStorage fixture, 51:170
//            >>> launches with it and 51:186 asserts the app captured two of the user's own mistakes from a
//            >>> REAL review (the PRODUCER), while 51:307 and 72-drill-prev.js:84 drive the RENDERED card -
//            >>> the latter with no account at all. The stronger instrument was two `store:` lines away.
//            >>> WHAT IS ACTUALLY MISSING is narrower: no gate anywhere asserts the GOAL SENTENCE a drill
//            >>> card paints. jobs/no-harness-route-to-the-drill-capture-producer-2026-09-30 is re-keyed to
//            >>> that and is a far cheaper job than "no route exists".
//   NOT DRIVEN - the depth-2 minimax fallback, for the same reason gate 66 states: ct_pool accepts only
//            1..6 and cannot switch Stockfish off, so there is no route to that branch from a gate.
//
// THE NEGATIVE CONTROL IS FREE AND IS THE ACTUAL BROKEN BUILD - #441's own head, which is every commit of
// this tree except the fix:
//   git show origin/claude/cool-noether-0ya5ft:app.js > /tmp/441.js
//   CT_APP=/tmp/441.js node gates/regress/67-sel-cls-consumers.js
// Measured, and the numbers are in the run report rather than only here.
'use strict';
// CONTROL-RECORD: e80c285 2026-11-11 total=45 red=2 scope=trial:962efa8a5c77 how=#550 item (124): c124, chess.jsx's DRILL_GRADES with Miss removed and Book added (['Mistake','Blunder','Book']) - G2 CONTROL Miss red (a Miss row flattened to 'a mistake') and G3b red (a Book row says 'a book'); every other line green; good trial 762fd238c730 45/0
// CONTROL-RECORD: d4ddd97f 2026-12-21 total=46 red=2 scope=trial:05a4833c49e4 how=#557 BR13 follow-up: on the merged BR13 head d4ddd97f the coach's take counted every saved position while the drill store now keeps one card per chance - TC-R180 'the number it prints is the number the same review saved' red at kunal761 and se (5 against 4); with the count taken in chances (lead's fix, trial 785bc1ef1380) the gate is 46 of 46 green
// CONTROL-RECORD: c33e447 2026-11-11 total=44 red=4 scope=trial:1ddf30c42dc4 how=#550 item (20): a mutant whose ct_grades2 switch is ignored (t78) - the four TC-R180 coach lines red (the new bands label 5...Qxd5 a Mistake, so the fixture's premise breaks)
// CONTROL-RECORD: 5796549d 2026-11-24 total=45 red=3 scope=trial:8dc3968456f8 how=#553 B1 (the TC-SELCLS-CONSUMERS line added): record 1's mutant again, chess.jsx's DRILL_GRADES ['Mistake','Blunder','Book'] - G2 CONTROL Miss and G3b red, and TC-SELCLS-CONSUMERS red with them (33 PASS, 2 FAIL counted); good trial 7c25ad4319c4 45/0 with the line reading 35 PASS, 0 FAIL
// CONTROL-RECORD: d76455f2 2026-12-03 total=46 red=2 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - D0c (every ply rendered a move line) and the consumer summary red at 375x730; the re-key 46/0 on 47c224e35e5c
// CONTROL-RECORD: 0b642105 2026-12-26 total=44 red=8 scope=env:CT_G67_GEO=kunal761,trial:a414ba9f99ea how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/gate-67s-new-g2-mistake-row-is-green-under-the-exact-flatten-bug-g2-exists-to-reject-2026-10-13.json, break guard-removed-praise-reaches-the-card: an inadmissible label is returned as stored, so praise words (Best, Excellent, Good, Great) reach the drill card: the G1 defect itself - red: TC-SELCLS-CONSUMERS, "G1 Best: a stored legacy label of "Best" reaches the drill card as the app's...", "G1 Excellent: a stored legacy label of "Excellent" reaches the drill card as...", "G1 Good: a stored legacy label of "Good" reaches the drill card as the app's..."; each of them passes on the code as it stands (44 of 44 in the checks' own run, 557-subset-all.log)
// The grading machine on ac650669 (jobs/tc-r09b-and-tc-rl-070-resolve-in-neither-register-2026-10-03): CHECKED, the TC-SELCLS-CONSUMERS line PASSED on the real tree (bundle 8e589be91c41) and red on both breaks - drill-grades-take-book-not-miss (13cfaf7bab9e) and the-consumer-count-counts-nothing (5bff4f229f60, the count's 20-assertion floor).
const fs=require('fs'),path=require('path');
const L=require('../lib');
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */
// TC-SELCLS-CONSUMERS IS PRINTED, NOT ONLY NAMED [#553 B1, jobs/tc-r09b-and-tc-rl-070-resolve-in-neither-register-2026-10-03, what was left
// (a)]: this file's header named the id and no line in its log carried it, so the case register could not give it a row that cites a log
// line. Every L.say of blocks U, P, G and D (the sel/cls consumer checks, everything before TC-R180) is counted here without touching any
// assertion line, and one line after block D prints the id with the count: red if any of them failed or if fewer than 20 ran.
const _say0=L.say;const _selc={pass:0,fail:0,on:true};
L.say=function(ok,...rest){if(_selc.on){if(ok)_selc.pass++;else _selc.fail++;}return _say0.call(L,ok,...rest);};
const R=require('../drive/review');
const BUNDLE=process.env.CT_APP||path.join(__dirname,'..','..','app.js');

// The game Kunal's own complaint family comes from: White hangs the queen on move 3 and is lost from
// there, so every later White move is played in a decided position - which is exactly the state that
// softens under #440 and the state both defects need.
const PGN_LOST='[Event "Live Chess"]\n[White "Jfiddler1112"]\n[Black "Crusher9000"]\n[Result "0-1"]\n\n'+
  '1. e4 e5 2. Qh5 Nc6 3. Qxf7+ Kxf7 4. Nc3 d5 5. exd5 Qxd5 6. Be2 Qxg2 7. Nf3 Qxh1+ 8. Bf1 Nf6 '+
  '9. d3 Bd6 10. Bg5 Qg2 11. Bxf6 gxf6 12. Ne4 Bb4+ 13. c3 Bxc3+ 14. bxc3 Qxf1+ 15. Kd2 Qxa1 0-1';

// EVERY GRADE THE APP CAN LEGALLY PUT IN THAT SENTENCE, enumerated from the two ladders rather than
// sampled - #391's rule: when an assertion parses something a producer wrote, list what the producer can
// legally produce and unit-test the predicate against it, INCLUDING the cases it must reject.
// classifyByLoss emits six; classify/CLS_BANDS emits the same six; the overlays add Great, Miss and
// Brilliant; Book is a seventh display label. `ct_mymistakes` survives a build, so a store written by
// ANY of them can reach the card whatever this build now writes.
const ALL_GRADES=[...L.GRADES];   // #549 item (1): the harness's one list, not a hand-typed copy (U3..U12 now run in display order)
const PRAISE=['Best','Excellent','Good','Great','Brilliant'];   // a drill card may never name one of these
const VOWEL=['Excellent','Inaccuracy'];                          // ...and these two need "an", not "a"

L.run(async()=>{
  // ════════ BLOCK U - THE ARTICLE, DRIVEN THROUGH THE BUNDLE'S OWN SHIPPED MECHANISM ════════
  // REBUILT #493. The first version of this block DECLARED ITS OWN COPY of artic() at the line below
  // this one and asserted U1..U11 against THAT; `mArtic`, the only thing it read out of the bundle,
  // was extracted and never asserted on; and U0 was a literal `L.say(true,...)`. So twelve of this
  // gate's seventeen assertions were a unit test of three lines the gate itself wrote, and on the free
  // control - #441's own head, bundle 4d539dea5ca9 - only D1 reddened. The gate was promoted from
  // `absent` to `required` at #491 on the stated grounds that it is the only gate that reddens on the
  // sel/cls consumer P0s, which was true of block D alone.
  // jobs/gate-67-block-u-is-circular-and-u0-is-an-unconditional-pass-2026-10-07, found by #491's
  // antagonist A from the diff door. Same family as gate 66's block C, which #491 had to rewrite for
  // exactly this, and the tenth costume of the trap CLAUDE.md records: the check and the thing being
  // checked were the same object.
  //
  // WHAT IT DRIVES NOW, AND WHY IT IS NOT THAT SHAPE ONE LEVEL UP. The article is not a property of a
  // helper; it is a property of the ARTICLE CHOSEN AT the site where the drill card's sentence is built.
  // THAT WORDING IS NARROWED AT #494 AND THE OLD ONE IS WITHDRAWN [R18]: this header used to say block U is
  // "a property of THE SENTENCE THE DRILL CARD PAINTS", and that is no longer true, because since #494 the
  // label passes through a GUARD before it reaches the article helper. U3..U13 instantiate the helper and
  // feed it each grade directly, so what they certify is that `artic` articles a WORD correctly - NOT what
  // the card says about a stored label. READ THEM THAT WAY, because the two can now differ in the same log
  // and did at #494: U4 reads "this bundle writes 'an excellent' for the grade Excellent" and is TRUE of
  // the helper, while G1 Excellent reads "the card says a mistake" and is TRUE of the card. Neither is
  // wrong; they measure different things, and BLOCK G is the one that speaks for the screen. #494's
  // antagonist A caught the stale wording before it shipped.
  // THAT SENTENCE EXISTS IN THREE MEASURED SHAPES, not two:
  //     broken     "here, a " +    String(a.label||"mistake").toLowerCase()   + ". Find the stronger move."
  //     #442..#493 "here, "   + oS(String(a.label||"mistake").toLowerCase())  + ". Find the stronger move."
  //     #494 on    "here, "   + oS(String(sS(a.label)).toLowerCase())         + ". Find the stronger move."
  // The anchor regexes are unaffected - `String(` is still the outer argument of the article call, which is
  // why keeping it there was a deliberate constraint on the #494 edit and was verified in the built bundle.
  // So the mechanism is read OUT OF THE CALL SITE and then exercised, whichever shape it is in: a
  // helper is resolved from the bundle BY THE NAME THE SITE ACTUALLY CALLS and instantiated, and a
  // baked-in article becomes the constant function it is. Every U below is then a statement about the
  // shipped bundle, and every one of them can fail.
  //
  // MEASURED ON BOTH BUNDLES at #493, which is the whole reason to trust the rebuild:
  //     main 431326911ca7   chooses by helper `oS`   -> 0 of 10 grades wrong, 14 of 14 green
  //     #441 4d539dea5ca9   bakes in "a "            -> 2 of 10 grades wrong, 4 red (U1, U2,
  //                                                     Excellent, Inaccuracy)
  // and those two wrong grades are "a excellent" and "a inaccuracy". The second is VERBATIM the card
  // antagonist B and the auditor each read off the screen by hand, from two different doors, on the
  // #441 bundles. This block now reproduces from source what two independent human passes found in the
  // DOM, which is the cross-check the old one could not make from a copy of its own helper.
  //
  // WHY NOT READ THE RENDERED CARD, WHICH WOULD BE BETTER: there is no harness route to it. The capture
  // only runs when meta.userColor is set, which needs a stored chess.com account, and the D3 note at
  // the foot of this file records that attempt going red on BOTH bundles on navigation - a fault in the
  // navigation, not in either build. jobs/no-harness-route-to-the-drill-capture-producer-2026-09-30
  // owns that. This is the next best instrument, and U0 pins it to the call site so that a refactor of
  // the sentence reddens the gate instead of quietly blinding it [#432].
  const src=fs.readFileSync(BUNDLE,'utf8');
  const GOAL_TAIL='. Find the stronger move.';
  /* #547 item (164) split the sentence's head: 'you played <san> here, ' when the move is stored, 'your move here was ' when it is not -
     both followed by the SAME article call. The bundle now reads ("you played "+o.played+" here, ":"your move here was ")+Mk(String(...),
     so the call site is found after either head; the full suite's U0..U13 went red on the old locator alone (shape NOT FOUND). */
  const callSite=src.match(/"here, "\+([A-Za-z_$][\w$]*)\(String\(/)||src.match(/"your move here was "\)\+([A-Za-z_$][\w$]*)\(String\(/);
  const litSite =src.match(/"here, (an? )"\+String\(/);

  // U0 THE INSTRUMENT, AND IT IS AN ASSERTION NOW RATHER THAN A REPORT. If neither shape is present the
  // sentence has moved and every U below it is unanchored, which must read as a RED and never as a
  // silent walk over nothing. This is the assertion the old U0 should have been.
  L.say(!!(callSite||litSite)&&src.indexOf(GOAL_TAIL)>=0,
    'U0 the drill goal sentence is located in this bundle, so block U is anchored to the shipped call site',
    {bundle:path.basename(BUNDLE),tailPresent:src.indexOf(GOAL_TAIL)>=0,
     shape:callSite?('calls '+callSite[1]):(litSite?('article baked into the literal "'+litSite[1]+'"'):'NOT FOUND'),
     gradesUnderTest:ALL_GRADES.length});

  // U1 THE STRUCTURAL ONE, AND IT IS THE DEFECT ITSELF. The article must be chosen from the word by a
  // call; carrying it in the sentence literal is what printed "a inaccuracy".
  L.say(!!callSite,
    'U1 the article is chosen by a call on the label, not carried in the sentence literal',
    {callee:callSite?callSite[1]:null,bakedLiteral:litSite?litSite[1]:null});

  // U2 A HELPER THAT EXISTS AND IS NOT CALLED STILL SHIPS THE DEFECT. So the thing under test is the
  // function THE SITE NAMES, resolved out of the same bundle by that name - not any helper that happens
  // to be present somewhere in the file. Without this, adding a correct artic() and failing to wire it
  // would pass U3..U13, which is the #432 hole: a check that reads only what the fix added.
  //
  // #493's FIRST VERSION OF THIS BLOCK WAS VETOED BY BOTH BLIND ANTAGONISTS AND THE VETO WAS UPHELD.
  // It CONSTRUCTED the helper and never CALLED it inside the try. `new Function` evaluates no function
  // body at construction, so U2's own text asserted the callee "resolves ... AND RUNS" while nothing had
  // run it, and the first real call was U3 in the loop below, OUTSIDE any guard. gates/lib.js:316 wraps a
  // whole gate in ONE try/catch whose handler calls done() -> process.exit, so a throw in that loop
  // collapses this gate from 21 assertions to about three AND TAKES BLOCKS P AND D DOWN WITH IT -
  // including D1, the only assertion in this project that reddens on instance 1 of the band-16 P0 this
  // gate was promoted to `required` for. That is #393's halt-on-first-absence trap landing on exactly the
  // gate that must not have it.
  //   HOW IT IS REACHED: `new Function` gives the helper NONE of the bundle's closure, so a helper
  //   referencing anything module-scope throws ReferenceError on first call.
  //   AND IT IS LATENT, NOT LIVE - the distinction matters and it was measured rather than assumed. On
  //   this bundle the helper is `function oS(e){let t=String(e||"").trim();return(/^[aeiou]/i.test(t)?
  //   "an ":"a ")+t}`: the regex literal is INLINE and the only free name is the global `String`, so it
  //   both instantiates and runs cleanly here and this gate's 21/0 figures are uncontaminated. It is
  //   triggered by a future SOURCE change - hoisting the vowel test to a module constant beside artic()
  //   at chess.jsx:498, a refactor this file has precedent for (EVAL_BAR_W, LESSON_FOOT_GLYPH). Antagonist
  //   A found the mechanism from the diff door and rated it live; antagonist B measured that it is latent;
  //   B is right and the remedy is mandatory either way.
  // SO: the helper is INVOKED inside the try, every per-grade call below is guarded individually, and a
  // failure to resolve or to run is a RED and never a note - the same rule this build applied to D2.
  let shipped=null,shippedHow='none',shippedSrc=null,shippedWhy=null;
  if(callSite){
    const nm=callSite[1];
    const mFn=src.match(new RegExp('function '+nm.replace(/\$/g,'\\$')+'\\(\\w\\)\\{.*?\\}(?=[,;a-zA-Z])'));
    if(mFn){
      try{
        const fn=new Function('"use strict";return ('+mFn[0]+')')();
        const probe=fn('best');                 // CALL it inside the guard: construction proves nothing
        if(typeof probe!=='string')throw new Error('it returned '+typeof probe+', not a string');
        shipped=fn; shippedHow='helper '+nm; shippedSrc=mFn[0];
      }catch(e){ shippedWhy='resolved `function '+nm+'` out of the bundle but it would not instantiate or run: '+e.message+'  (if this is a ReferenceError the helper depends on the bundle closure, which new Function does not provide - see KNOWN LIMITS)'; }
    }else{ shippedWhy='the goal site calls '+nm+' and no `function '+nm+'(x){...}` resolved in this bundle - see KNOWN LIMITS, this is a shape the resolver cannot read rather than proof the helper is absent'; }
  }else if(litSite){
    const lit=litSite[1]; shipped=(w)=>lit+String(w||'').trim(); shippedHow='baked literal "'+lit+'"';
  }
  L.say(shippedHow.indexOf('helper ')===0,
    'U2 the callee named at the goal site resolves to a real function in the same bundle AND RUNS when it is called',
    {how:shippedHow,helperSrc:shippedSrc,why:shippedWhy});

  // U3..U12 THE SHIPPED MECHANISM ITSELF, over every grade the producer can emit - enumerated from the
  // two ladders rather than sampled [#391], and NOT a copy of the mechanism. Each call is guarded so one
  // throw reddens ONE grade instead of ending the gate [#393].
  let n=3;
  for(const g of ALL_GRADES){
    const want=(VOWEL.indexOf(g)>=0?'an ':'a ')+g.toLowerCase();
    let got=null,threw=null;
    try{ got=shipped?shipped(g.toLowerCase()):null; }catch(e){ threw=e.message; }
    L.say(got===want,'U'+n+' this bundle writes "'+want+'" for the grade '+g,
          {grade:g,got,want,via:shippedHow,threw});
    n++;
  }
  // U13 AND THE ONE THAT REJECTS: the mechanism must NOT put "an" in front of a consonant. Without this
  // the block is satisfied by a helper that always says "an", which is the alternation trap (#388).
  const cons=ALL_GRADES.filter(g=>VOWEL.indexOf(g)<0);
  let consOK=false,consOff=null,consThrew=null;
  try{ consOff=cons.filter(g=>shipped(g.toLowerCase()).slice(0,2)!=='a '); consOK=consOff.length===0; }
  catch(e){ consThrew=e.message; }
  L.say(consOK,
        'U13 and it does NOT say "an" before any of the '+cons.length+' consonant-initial grades',
        {consonantGrades:cons,via:shippedHow,offenders:consOff,threw:consThrew});

  // KNOWN LIMITS OF BLOCKS U AND P, MEASURED BY THIS BUILD'S TWO ANTAGONISTS AND WRITTEN DOWN SO THE NEXT
  // RUN DOES NOT REDISCOVER THEM. Both regexes read MINIFIED OUTPUT. Everything hard-coded in them is an
  // object-literal key or a data property - `fen:`, `uci:`, `label:`, `ts:Date.now()`, `.sel` - which
  // esbuild does not mangle, and every mangled identifier is CAPTURED. But they also encode EXPRESSION
  // SHAPES, and those are the brittle part. Antagonist A measured, on correct bundles:
  //   the helper resolver needs a `function NAME(x){...}` DECLARATION with a single-character parameter and
  //   no nested `}`, so an arrow refactor, a two-parameter helper, or a braced `if` guard inside the body
  //   each take U2 red and U3..U13 eleven red ON A GOOD BUNDLE;
  //   the capture regex false-reds on a nested call in the fen argument, an inline-built uci, a plain
  //   variable fen, any key added before fen, or label moved after ts.
  //   AND #494 PARKED A SECOND TRIGGER ONE LINE AWAY, named here in the commit that created it rather than
  //   left for whoever trips it. The resolver evaluates the helper with `new Function`, so a helper that
  //   references anything module-scope throws on first call. That was latent while the only free name in
  //   `artic` was the global `String`. `drillGrade`, which #494 added IMMEDIATELY AFTER artic and in the
  //   same expression, has a module-scope free name: it reads DRILL_GRADES (minified `lS`), and lifting it
  //   out of the bundle and calling it gives "ReferenceError: lS is not defined". It is NOT reached today,
  //   because the site names the article helper first and `function oS(` occurs exactly once - measured, not
  //   assumed. But any later build that routes the article through the guard, or writes the site as
  //   `"here, "+drillGrade(String(...))`, takes U2 plus eleven of U3..U13 RED ON A GOOD BUNDLE. Found by
  //   #494's antagonist A.
  // These fail in the SAFE direction - they false-RED, never false-pass - and U0/P0 anchor on the sentence
  // and the capture object precisely so that a refactor reddens this gate instead of silently blinding it
  // [#432]. They are NOT fixed here: making the regexes permissive is how a loose pattern stops
  // discriminating, which is this project's #388 lesson. jobs/gate-67-block-u-is-circular-and-u0-is-an-
  // unconditional-pass-2026-10-07 carries the list.
  //   AND THE DENOMINATOR OF THIS GATE IS INPUT-DEPENDENT, which no close-out should report as a
  //   regression: D2 emits an L.say only when a Miss row renders, so this gate is 23 assertions on a
  //   bundle that renders one and 22 on a bundle that renders none. Say the Miss-row count with the total.

  // ════════ BLOCK P - THE PRODUCER: WHICH LADDER THE DRILL CAPTURE STORES ════════
  // NEW AT #493, and it is the assertion jobs/gate-67-has-no-assertion-over-the-stored-drill-label-
  // 2026-09-30 says does not exist. That job's ifNotDone is precise about what it fears: "a later build
  // reverts `label:_S` to `label:L` - a one-token change in a line nothing asserts over - and the drill
  // goes back to telling the player 'you played Bg5 here, a great.' with the full suite green." Blocks U
  // and D cannot see that revert. U proves the ARTICLE is chosen from the word, D proves the review ROW
  // does not contradict itself, and neither reads what the capture stored.
  //
  // THE INSTRUMENT IS SOURCE-LEVEL, NOT RENDERED, AND THAT IS A CHOICE THIS BUILD GOT WRONG FIRST TIME.
  // #493 originally justified it with "the rendered route needs a seeded chess.com account and does not
  // exist". THAT WAS FALSE, both antagonists caught it, and the veto was upheld. MEASURED: the route
  // exists twice over, in this same suite, today.
  //   gates/regress/51-drill-explain-why.js:101 is a ONE-LINE localStorage fixture,
  //     `ACCT={ct_acctask_swept:'1',ct_accts:['cc:dukekarlcountisouard99'],ct_acctgames:{...}}` - no network, no real account;
  //   51:170 launches with `store:ACCT` and 51:186 then asserts the app CAPTURED AT LEAST 2 OF THE USER'S
  //     OWN MISTAKES FROM A REAL REVIEW, which is the PRODUCER running with meta.userColor set - the exact
  //     thing the old comment called unreachable;
  //   51:307 launches `store:{ct_mymistakes:[mis[i]]}` and drillSolve at 51:156 taps
  //     /find the move you missed/ across seven geometries - the rendered CONSUMER;
  //   gates/regress/72-drill-prev.js:84 does the rendered drill with `store:{ct_mymistakes:rows('Blunder')}`
  //     and NO ACCOUNT AT ALL.
  // So the stronger instrument was two `store:` lines away, copied out of a sibling gate, and CLAUDE.md's
  // #386/#390 rule said so in advance: before fighting a control in a new gate, ask whether an existing
  // gate already had to fight it. WHAT IS ACTUALLY MISSING is narrower and is now stated correctly: no
  // gate anywhere asserts the GOAL SENTENCE a drill card paints - `"Find the stronger move."` appears in
  // gates/ only inside this file's own source-matching regexes. That is the re-keyed scope of
  // jobs/no-harness-route-to-the-drill-capture-producer-2026-09-30, which was carried as "no route exists"
  // and is a far cheaper job than that.
  //
  // WHY IT IS KEYED THE WAY IT IS. See KNOWN LIMITS above. The minified names differ between the two
  // bundles measured here (`k` on main, `G` on the control) and between builds, which is exactly why none
  // of them appears in this file.
  const capSite=src.match(/\{fen:[\w$]+\([^()]*\),uci:[\w$]+,label:([\w$]+),ts:Date\.now\(\)/);

  // P0 THE ANCHOR, same discipline as U0: if the capture object has moved, P1..P3 are unanchored and that
  // is a RED, never a quiet pass. This is the guard against the gate going blind on a refactor [#432].
  L.say(!!capSite,'P0 the drill capture object is located in this bundle, so P1..P3 are anchored to the shipped store',
        {bundle:path.basename(BUNDLE),labelVar:capSite?capSite[1]:null});

  if(capSite){
    const v=capSite[1].replace(/\$/g,'\\$');
    const at=src.indexOf(capSite[0]);
    const region=src.slice(Math.max(0,at-6000),at);
    // #493: the prefix class was `[,;{(}]`, which omits WHITESPACE - so two semantics-preserving
    // reorderings of correct source turned P1 red, and it also matched an arrow parameter as an
    // assignment. Antagonist A measured both. `(?:^|[^\w$])` is the correct left boundary.
    const re=new RegExp('(?:^|[^\\w$])'+v+'=([^,;]{0,120})','g');
    let x,capFrom=null; while((x=re.exec(region))) if(/\.sel\s*\|\|/.test(x[1])) capFrom=x[1];

    // P1 THE ONE-TOKEN ASSERTION. The grade the capture STORES must be the grade the pool was SELECTED on
    // (`sel`, the centipawn ladder) and not the grade the row DISPLAYS (`cls.label`, the win-percentage
    // ladder). Read from the assignment of the variable the site actually stores.
    //   WHY A 6000-CHARACTER WINDOW RATHER THAN THE WHOLE FILE, corrected [R18]: this comment used to say
    //   "there are three `.sel` and only one of them is this one". MEASURED on this bundle, `.sel` occurs
    //   ELEVEN times and only THREE are `.sel||`; the other EIGHT are `B.sel`/`h.sel`, the board's
    //   drag-selection [row,col] - a homonym of an entirely different type. That makes the window more
    //   load-bearing, not less. Of the three `.sel||`, the offsets from the capture site are -401 (this
    //   one), +62156 and +236258, so exactly one falls inside the window, and THAT is the fact that
    //   justifies it.
    L.say(!!capFrom,
      'P1 the drill capture stores the SELECTION grade (`sel`), not the displayed win-percentage label - the one-token revert that brings back "you played Bg5 here, a great." is now visible to this gate',
      {labelVar:capSite[1],assignedFrom:capFrom,
       note:capFrom?null:'no assignment of the stored-label variable in the 6000 chars before the capture site derives it from `.sel||`'});

    // P2 TOKEN IDENTITY, AND IT IS THE ASSERTION P1 CANNOT MAKE. chess.jsx:4322 rests its whole structural
    // guarantee on one sentence: "`_S` is the very expression the `if` above filters on, so the card can
    // only ever say 'a mistake' or 'a blunder'." P1 reads the ASSIGNMENT and never the enclosing `if`, so
    // antagonist B broke it and antagonist A reproduced the break: swap ONLY the filter's variable to the
    // display label and leave `label:k` alone, and P0, P1, U and D ALL STAY GREEN while the decided-position
    // drill pool empties - which is #440's own first-cut regression (gate 51 went to "captured: 0, inputs:
    // 0", chess.jsx:489). Grade membership cannot catch it either, because the broken bundle still tests
    // the literals "Mistake" and "Blunder"; only TOKEN IDENTITY can. Kept as its own L.say rather than a
    // conjunct of P1 or P3, because a compound whose halves cannot fail independently is the tautology
    // antagonist A filed this same run at 25-online-clocks.js:137.
    // THE FILTER PATTERN PRESUPPOSES NO GRADE NAME, and that took two tries. The first version matched
    // `if((X==="Mistake"||X==="Blunder")` literally, which would false-RED the moment the filter was
    // legitimately widened, and made P3 below TAUTOLOGICAL - reading the two grade names out of a pattern
    // that required them cannot fail. This matches the SHAPE instead: a disjunction of equality tests on
    // one identifier. The grade set is then whatever the bundle's own filter contains.
    const mFilt=region.match(/if\(\(([\w$]+)===("[A-Za-z]+"(?:\|\|\1==="[A-Za-z]+")*)\)/);
    L.say(!!mFilt&&mFilt[1]===capSite[1],
      'P2 the grade the capture FILTERS on is the SAME TOKEN it stores, so the card can only ever name a grade the filter admitted',
      {filterVar:mFilt?mFilt[1]:null,storedVar:capSite[1],
       note:mFilt?null:'no `if((X==="Mistake"||X==="Blunder")` found in the 6000 chars before the capture site'});

    // P3 THE INVARIANT THIS FILE USED TO DECLARE AND NEVER ASSERT. `PRAISE` was defined at the top as
    // "a drill card may never name one of these" and `grep -n PRAISE` returned that ONE line - the file
    // stated the rule and then, ten lines later, U3/U4/U5/U9/U11 certified that the bundle correctly
    // writes "a best", "an excellent", "a good", "a great" and "a brilliant". Antagonist B found it.
    // Now the admissible set is read out of the bundle's own filter and checked against PRAISE.
    //   WHAT THIS DOES NOT COVER, stated because it is the whole of B's §2 and it is a LIVE defect: this
    //   asserts what the capture may WRITE from now on. It says nothing about the rows ALREADY IN THE
    //   INSTALLED STORE, which a #441-era bundle wrote with the display label - so a real player can still
    //   be shown "you played Bg5 here, an excellent." today. `puzzleFromMistake` (chess.jsx ~5480) has no
    //   label guard, the merge at chess.jsx:4349 patches only `why`/`hint` and never `label`, and a row
    //   leaves only by being solved or evicted off `.slice(0,150)`. That is
    //   jobs/a-legacy-drill-row-still-praises-the-move-it-asks-you-to-improve-and-nothing-migrates-it-2026-10-07
    //   and it needs a guard in the app, not an assertion here.
    //   CONTROLLED BEFORE THE RE-GATE, four injections into the bundle text, so neither P2 nor P3 is
    //   published as a green nobody has tried to break:
    //     filter admits "Good" (a praise grade)      -> P3 FAIL, P2 pass      the defect P3 exists for
    //     filter widened to "Inaccuracy" (legitimate) -> P3 pass, P2 pass      NOT a false red
    //     filter variable swapped to the display label -> P2 FAIL, P3 pass     antagonist B's break
    //     the #441 control bundle                      -> P2 FAIL, P3 pass     stored G vs filtered S
    // READ THE GRADES OUT OF THE MATCHED FILTER, NOT OUT OF THE REGION. Scanning the 6000-char window for
    // `<var>==="X"` was this assertion's first form and it was POLLUTED: minified names are reused across
    // scopes, so on this bundle it returned ["w","Mistake","Blunder"] - `w` came from an unrelated
    // `k==="w"` colour test sharing the identifier. Caught by this build's own pre-verification before the
    // re-gate, and it is the same homonym disease antagonist A measured in the `.sel` count above.
    const admits=mFilt?(mFilt[2].match(/"([A-Za-z]+)"/g)||[]).map(t=>t.replace(/"/g,'')):[];
    const praised=admits.filter(g=>PRAISE.indexOf(g)>=0);
    L.say(admits.length>0&&praised.length===0,
      'P3 every grade the capture filter admits is OUTSIDE the PRAISE set, so no drill card written by this bundle can name a move the app praised',
      {admits,praise:PRAISE,praised,
       note:admits.length?null:'the filter admitted no grades this instrument could read - unanchored, so this is a red and not a pass'});
  }else{
    // The not-anchored case is a NOTE and is NOT credited as a pass, exactly as D2 does below. P0 above
    // already carries the red; restating it as three more reds would report one fault four times, and
    // asserting P1's sentence with no capture site would assert something false ABOUT THE BUNDLE when the
    // only thing that happened is that the shape moved. Antagonist A caught that asymmetry: this build
    // added the guard to D2 and not to P.
    L.note('P1..P3 NOT RUN and NOT COUNTED AS PASSES: the capture object did not match, so there is no '+
           'stored-label variable to trace. P0 is the red. This is a shape the regex cannot read, not '+
           'proof the capture is wrong - see KNOWN LIMITS above.');
  }


  // ════════ BLOCK G - THE INSTALLED STORE, RENDERED. THE DEFECT THIS FILE'S OWN FOOTER NAMED AND COULD NOT SEE ════════
  // NEW AT #494, and it is the assertion the footer of this very file asked for one build ago. Block P above
  // proves what THIS bundle writes into `ct_mymistakes`. It says nothing about rows already in a player's
  // store, and the footer said so in terms: "(1) THE INSTALLED STORE. Every assertion here is about rows this
  // bundle WRITES ... A player can read 'you played Bg5 here, an excellent. Find the stronger move.' today ...
  // It needs a guard in the APP; no assertion here can fix it." #494 put that guard in chess.jsx (DRILL_GRADES
  // / drillGrade, beside artic) and THIS BLOCK IS THE ASSERTION THAT IT HOLDS, driven through the RENDERED
  // card rather than from source - which also closes footer item (2), "no gate in this project asserts the
  // text a drill card paints", and exercises footer item (3), the `||'mistake'` fallback that block U locates
  // and never evaluates.
  //
  // THE ROUTE EXISTS, AND THE CUT D3 BELOW LOOKED FOR IT IN THE WRONG PLACE. D3's note records the attempt
  // going red on BOTH bundles with "locator.waitFor: Timeout 8000ms exceeded" on the Review tab AFTER A
  // RELOAD. The working route does not reload and needs no chess.com account at all: seed `ct_mymistakes` AT
  // LAUNCH, which L.launch's addInitScript already does, then navigate Review -> the drill card.
  // gates/regress/72-drill-prev.js:141-149 has driven exactly this shape since #426, and the sequence is
  // copied from it rather than re-derived - open(), tile('Review'), settle, tapText, wait for pz-top. The
  // first draft of this block omitted open() and tile() and hung until its own timeout killed it, which is
  // #386/#390's lesson again: before tapping anything in a new gate, ask which existing gate already had to
  // fight that control.
  //
  // THE ELEMENT IS FOUND BY WHAT IT SAYS, NOT BY A HOOK THIS BUILD ADDED [#432]. There is no data-ct on the
  // drill goal sentence, and adding one would make this block UNABLE TO FAIL on the bundle that carries the
  // defect - the #432 trap exactly, where an assertion keyed to its own build's selector certified the defect
  // absent on the one bundle in existence where the screen did the wrong thing. So the sentence is matched out
  // of the painted innerText by its own wording, which is what a player reads.
  const G_GOAL_RE=/you played\s+(\S+)\s+here,\s+(an?)\s+([A-Za-z]+)\.\s*Find the stronger move\./;
  const G_FEN='4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1';
  const gRows=(label)=>[{fen:G_FEN,uci:'b2b7',label,played:'Kd1',ts:1791000000000,last:null,
    why:'the queen gets behind the pawn',hint:'look up the file',
    wc:{g:'Mistake',drop:15,v:1} /* #550 a41: a drill card with no re-grade is re-graded on load and dropped unless it is a Mistake or Blunder; the goal sentence reads the stored LABEL (drillGrade(m.label)), so this keeps the card on the deck without changing what is under test */}];
  //
  // SIX INPUTS, AND EACH ONE ASKS A DIFFERENT QUESTION. FOUR praise grades are the defect itself: every one is
  // a label a #440/#441-era bundle could and did store, because it filtered the pool on `sel` and stored
  // `cls.label`. `Inaccuracy` is inadmissible too and is ALSO the vowel case, so it checks that the FALLBACK
  // is articled from the word it actually prints rather than printing "a inaccuracy" by a second route.
  // `Blunder` is THE CONTROL THAT MAKES THE OTHER FIVE MEAN ANYTHING: a guard that flattened every label to
  // "mistake" would satisfy G1 perfectly, and G2 is the only thing that rejects it. That is this project's
  // "a negative control must cross the threshold" rule applied to my own fix.
  //
  // `Brilliant` IS NOT IN THIS SET EITHER, BUT IT NOW HAS ITS OWN SUB-BLOCK BELOW, AND THE PARAGRAPH THAT
  // USED TO STAND HERE IS WITHDRAWN AS FALSE [R18]. It read: "It is also unreachable in this store by
  // construction: the #441-era capture admitted a ply only when `sel` was Mistake or Blunder, and a
  // Brilliant move's loss is far too small to be either. So excluding it is not a gap being papered over."
  // BOTH BLIND ANTAGONISTS OF #494 BROKE THAT INDEPENDENTLY AND BOTH VETOES WERE UPHELD. MEASURED:
  // brilliantGate's ceiling is `cap=(isSac&&evAfter>=1.2)?220:90` (chess.jsx:1280) and classifyByLoss puts
  // 160 at 'Mistake', so every integer loss in 160..219 - SIXTY of them - is simultaneously gate-ok
  // Brilliant and sel Mistake, and the capture tests its mistake branch FIRST. So the row is reachable, and
  // "far too small" was wrong by 60 centipawns. WHAT IT PAINTED is worse than the defect this block was
  // written for: `isB` gates the goal, the hint AND the solved explanation, so the card congratulated the
  // player for "your brilliant move" over `m.uci`, which in a mistakes row is THE ENGINE'S MOVE, rejected
  // the move they actually played, and never cleared, because a row leaves the store only when its card is
  // SOLVED and that card cannot be. #494 fixed it in the app (`isB` now also requires drillKindRef to be
  // 'brilliant') and the sub-block below is the assertion.
  // IT IS A SEPARATE SUB-BLOCK RATHER THAN A SEVENTH G_INPUT, AND THE REASON IS A TRAP WORTH NAMING: on a
  // bundle WITHOUT the app fix a Brilliant row paints the brilliancies sentence, which G_GOAL_RE does not
  // match, so `painted` is null - and folding it into G_INPUTS would make G0's instrument RED on the
  // control and send G1..G3 down the NOT-RUN path with it. The control would lose five reds to gain one.
  // Keeping the denominators apart is what lets both halves fail independently.
  // #550 item (124) [jobs/gate-67-has-no-assertion-over-the-stored-drill-label-2026-09-30; the parked
  // patches/proc-lane2-art-gates-regress-67-sel-cls-consumers-js-2026-10-13, rebuilt by hand on this tree]: three more
  // stored labels, so every one of the harness's grades the store can hold reaches the card under an assertion - Mistake
  // and Miss are ADMISSIBLE (they must pass through unchanged, each its own control), Book is an inadmissible CONSONANT
  // (it must fall back to "a mistake", G3b - the vowel case G3 cannot tell an article bug from a fallback bug).
  const G_INPUTS=[['Best','praise'],['Excellent','praise'],['Good','praise'],['Great','praise'],
                  ['Inaccuracy','inadmissible-vowel'],['Blunder','control-admissible'],
                  ['Mistake','admissible-same-as-fallback'],['Miss','control-admissible'],['Book','inadmissible-consonant']];
  const gRead=[];
  for(const gi of G_INPUTS){
    const lab=gi[0];
    const bg=await L.launch({geo:L.geoKey(L.GEOS[process.env.CT_G67_GEO||'kunal761']),name:'selcls-legacy-'+lab,store:{ct_mymistakes:gRows(lab),ct_pool:'3'}});
    let painted=null,gerr=null;
    try{
      await bg.open();
      await bg.tile('Review'); await bg.settle(700);
      await bg.tapText(/find the move you missed/,{wait:1800});
      try{await bg.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});}catch(e){}
      await bg.settle(600);
      const txt=await bg.page.evaluate(()=>document.body.innerText||'');
      const m=G_GOAL_RE.exec(txt);
      painted=m?{all:m[0],article:m[2].trim(),word:m[3]}:null;
    }catch(e){gerr=String(e.message||e).slice(0,160);}
    try{await bg.close();}catch(e){}
    gRead.push({label:lab,kind:gi[1],painted:painted,err:gerr});
  }
  L.note('G READINGS, one rendered drill card per seeded store: '+
         gRead.map(r=>r.label+' -> '+(r.painted?('"'+r.painted.article+' '+r.painted.word+'"'):('NO GOAL SENTENCE'+(r.err?' ('+r.err+')':'')))).join('; '));

  // G0 THE INSTRUMENT, AND IT IS ITS OWN ASSERTION RATHER THAN A CONJUNCT. Every G below reads `painted`, and
  // a `null` painted makes a "does not name a praise grade" test TRUE OVER NOTHING - the empty-denominator
  // trap this project now records as a class. So the denominator is asserted first, separately, and a card
  // that never opened is a RED here and is never credited as a pass anywhere below.
  const gMissing=gRead.filter(r=>!r.painted);
  L.say(gMissing.length===0,
    'G0 INSTRUMENT: all '+G_INPUTS.length+' seeded stores opened a drill card that painted the goal sentence, so G1..G3 have a real denominator',
    {inputs:G_INPUTS.length,painted:gRead.length-gMissing.length,
     missing:gMissing.map(r=>({label:r.label,err:r.err}))});

  if(gMissing.length===0){
    // G1 THE DEFECT. The invariant this file has DECLARED since #493 and never asserted: `PRAISE` is defined
    // at the top as "a drill card may never name one of these", and before this block `grep -n PRAISE`
    // returned that one line plus block P's source-level check over the PRODUCER. One assertion per input, so
    // a failure names the grade that did it rather than reporting four faults as one.
    for(const r of gRead.filter(r=>r.kind==='praise')){
      // TWO REPAIRS FROM #494's ANTAGONIST A, both upheld. (i) The first version was a conjunct whose second
      // clause strictly IMPLIES the first - if the word is in PRAISE exactly then its lower-case form is in
      // the lower-cased PRAISE - so clause one could never be the sole failing half and, because the card
      // always lower-cases, never fired at all. That is the shape 25-online-clocks.js:137 was faulted for
      // one build earlier, so it is collapsed to the single test that can actually fail. (ii) The first
      // version asserted only NOT-PRAISE, which a guard mapping Best -> "inaccuracy" would satisfy; it now
      // pins the word the app's own fallback is supposed to produce.
      const gWord=String(r.painted.word).toLowerCase();
      L.say(PRAISE.map(p=>p.toLowerCase()).indexOf(gWord)<0&&gWord==='mistake',
        'G1 '+r.label+': a stored legacy label of "'+r.label+'" reaches the drill card as the app\'s own fallback word and never as a praise word - the card says "'+r.painted.article+' '+r.painted.word+'"',
        {seeded:r.label,paintedWord:r.painted.word,expectedWord:'mistake',sentence:r.painted.all,praise:PRAISE});
    }
    // G2 THE CONTROL. Without this, a guard that printed "a mistake" for every row in existence would be
    // indistinguishable from a correct one, and every G1 above would still be green.
    // #550 item (124): one assertion per ADMISSIBLE label (Blunder, Mistake, Miss), each pinned to its own word - the
    // first version checked Blunder alone with .find(), so a guard that flattened Miss to "mistake" was invisible.
    // [jobs/gate-67s-new-g2-mistake-row-is-green-under-the-exact-flatten-bug-g2-exists-to-reject-2026-10-13] THE LOOP'S OWN
    // DENOMINATOR, in its own L.say: a filter that came back empty would run ZERO assertions below and print nothing.
    // And the Mistake row is NO LONGER IN THIS LOOP: a stored "Mistake" is painted "mistake" by a correct guard (DRILL_GRADES[0],
    // lower-cased) AND by one that flattened every label to the fallback literal 'mistake', so it cannot tell the two apart and
    // must not be logged as a control. Only Blunder and Miss can (a flatten paints "mistake" for them), so exactly those two are asserted here.
    const gCtls=gRead.filter(r=>r.kind==='control-admissible');
    L.say(gCtls.length===2&&gCtls.map(r=>r.label).sort().join()==='Blunder,Miss',
      'G2 INSTRUMENT: the control loop has its two rows, Blunder and Miss, the only admissible labels whose correct word differs from the fallback ('+gCtls.map(r=>r.label).join(', ')+')',
      {controls:gCtls.map(r=>r.label)});
    for(const gCtl of gCtls){
      const want=String(gCtl.label).toLowerCase();
      L.say(String(gCtl.painted.word).toLowerCase()===want,
        'G2 CONTROL '+gCtl.label+': an ADMISSIBLE stored label still reaches the card unchanged - a '+gCtl.label+' row says "a '+want+'", so the guard is selective and has not flattened every grade to "mistake"',
        {seeded:gCtl.label,paintedWord:gCtl.painted.word,sentence:gCtl.painted.all});
    }
    // G2b THE MISTAKE ROW, UNDER ITS OWN NAME AND NOT AS A CONTROL. It pins that an admissible stored "Mistake" still paints
    // "a mistake" (not mangled into another word, not a praise word). It does NOT show the guard is selective: the fallback
    // prints the same word, so a total flatten leaves this row green. G2 above is what rejects the flatten.
    const gMis=gRead.filter(r=>r.kind==='admissible-same-as-fallback');
    L.say(gMis.length===1&&String(gMis[0].painted.word).toLowerCase()==='mistake'&&gMis[0].painted.article==='a',
      'G2b NOT A CONTROL: a stored label of "Mistake" paints "a mistake" - the same words the fallback paints, so this row cannot tell a pass-through from a flatten and certifies only that the word is not mangled',
      {seeded:'Mistake',rows:gMis.length,sentence:gMis[0]&&gMis[0].painted&&gMis[0].painted.all});
    // G3 THE FALLBACK, ARTICLE AND ALL. `Inaccuracy` is the grade antagonist B and the auditor each read off
    // a real screen as "a inaccuracy" on the #441 bundles. It is inadmissible, so it must fall back - and the
    // article must then be chosen from the word that is actually printed, not from the word that was stored.
    const gVow=gRead.find(r=>r.kind==='inadmissible-vowel');
    L.say(String(gVow.painted.word).toLowerCase()==='mistake'&&gVow.painted.article==='a',
      'G3 FALLBACK: an inadmissible vowel-initial label falls back to the app\'s own default word AND is articled from what it prints - "a mistake", never "an inaccuracy" and never "a undefined"',
      {seeded:gVow.label,paintedArticle:gVow.painted.article,paintedWord:gVow.painted.word,sentence:gVow.painted.all});
    // G3b #550 item (124): an inadmissible CONSONANT-initial label (Book) falls back too. G3's vowel case cannot tell a
    // fallback that works from one that never runs and an article rule that happens to say "a"; here the stored word
    // would take "a" anyway, so only the WORD can be wrong - and it must be "mistake", never "book".
    const gCon=gRead.find(r=>r.kind==='inadmissible-consonant');
    L.say(String(gCon.painted.word).toLowerCase()==='mistake'&&gCon.painted.article==='a',
      'G3b FALLBACK: an inadmissible consonant-initial label (Book) falls back to "a mistake" - the card never says "a book"',
      {seeded:gCon.label,paintedArticle:gCon.painted.article,paintedWord:gCon.painted.word,sentence:gCon.painted.all});
  }else{
    L.note('G1..G3 NOT RUN and NOT COUNTED AS PASSES: '+gMissing.length+' of '+G_INPUTS.length+' seeded stores '+
           'painted no goal sentence, so there is nothing to read. G0 is the red. This is the same guard D2 '+
           'and P1..P3 carry, and it exists because .every() and a negated .test() are both TRUE over nothing.');
  }

  // ──────── G4 - THE `Brilliant` ROW, THE CASE BOTH #494 ANTAGONISTS VETOED ON ────────
  // Its own launch and its own denominator, for the reason given above the input list. THREE assertions,
  // and the first is the instrument, because G4b asserts an ABSENCE and this project's own rule
  // (flags/testlane-assert-absence-needs-two-checks) is that "X is absent" must be preceded by proof that
  // the screen was there to read at all - otherwise a card that never opened reports the defect cured.
  const gbRows=[{fen:G_FEN,uci:'b2b7',label:'Brilliant',played:'Kd1',ts:1791000000000,last:null,
                 why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Mistake',drop:15,v:1} /* #550 a41, as gRows */}];
  const bgB=await L.launch({geo:L.geoKey(L.GEOS.kunal761),name:'selcls-legacy-Brilliant',store:{ct_mymistakes:gbRows,ct_pool:'3'}});
  let gbTxt='',gbErr=null;
  try{
    await bgB.open();
    await bgB.tile('Review'); await bgB.settle(700);
    await bgB.tapText(/find the move you missed/,{wait:1800});
    try{await bgB.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});}catch(e){}
    await bgB.settle(600);
    gbTxt=await bgB.page.evaluate(()=>document.body.innerText||'');
  }catch(e){gbErr=String(e.message||e).slice(0,160);}
  try{await bgB.close();}catch(e){}

  // #547 item (110) cut the brilliancy goal to the bare side to move, so the card is recognised by EITHER shape: the old
  // sentence, or a goal line that is exactly '<side> to move' (the mistake goal always continues with ' — you played').
  const BRIL_RE=/found a brilliant move here|^[ \t]*(White|Black) to move[ \t]*$/imu /* RE-KEYED batch 18 HM28: the bullseye before the goal is gone, the words stay */;
  const gbGoal=G_GOAL_RE.exec(gbTxt);
  // G4a THE INSTRUMENT. The mistakes drill opened on a store whose only row is Brilliant-labelled, and the
  // card painted ONE of the two sentences this site can produce. Without this, G4b passes over a blank page.
  const gbOpened=!!(gbGoal||BRIL_RE.test(gbTxt));
  L.say(gbOpened,
    'G4a INSTRUMENT: a store whose only row carries the legacy label "Brilliant" opened a drill card that painted one of the two sentences puzzleFromMistake can produce, so G4b and G4c have something to read',
    {painted:gbGoal?('mistake-shape: '+gbGoal[0]):(BRIL_RE.test(gbTxt)?'brilliancies-shape':'NEITHER'),err:gbErr});
  if(gbOpened){
    // G4b THE DEFECT ITSELF. The mistakes drill may never tell the player they FOUND the move it is about
    // to ask them for - `m.uci` on a mistakes row is the engine's move, not theirs.
    L.say(!BRIL_RE.test(gbTxt),
      'G4b the mistakes drill never congratulates the player for finding the move it is asking them to find - a legacy "Brilliant" row does NOT reach the brilliancies card, whose uci on a mistakes row is the ENGINE\'s move and not the one they played',
      {brilliantSentencePresent:BRIL_RE.test(gbTxt),
       note:'reddens on any bundle where isB does not also require the drill kind'});
    // G4c AND IT TAKES THE ORDINARY PATH, so the row is drillable and self-clears on solve. Asserting only
    // G4b would be satisfied by a card that painted nothing at all.
    L.say(!!gbGoal&&String(gbGoal[3]).toLowerCase()==='mistake',
      'G4c a legacy "Brilliant" row instead paints the ordinary mistake goal naming the app\'s own fallback word, so the card is solvable and the row leaves the store when solved',
      {paintedWord:gbGoal?gbGoal[3]:null,sentence:gbGoal?gbGoal[0]:null,expectedWord:'mistake'});
  }else{
    L.note('G4b and G4c NOT RUN and NOT COUNTED AS PASSES: the Brilliant-row card painted neither sentence, '+
           'so there is nothing to read and G4a is the red.'+(gbErr?(' err: '+gbErr):''));
  }

  // ════════ BLOCK D - THE REVIEW ROW, EVERY PLY OF A DECIDED GAME, ON KUNAL'S PHONE ════════
  const b=await L.launch({geo:L.geoKey({w:375,h:730}),name:'sel-cls-consumers',store:{ct_pool:'3',ct_revCompact:'1'}});
  await b.open();
  L.note('bundle stamp on the page: '+await b.stamp());
  await b.home(); await b.tile('Review');
  await b.page.locator('textarea').first().fill(PGN_LOST);
  const t0=Date.now();
  await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
  let up=true;
  try{await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});}catch(e){up=false;}
  await b.settle(1200);
  L.note('import + analysis took '+Math.round((Date.now()-t0)/1000)+' s');
  L.say(up,'D0 the lost game imported and the review summary rendered');
  if(!up){ L.note('D1..D3 NOT RUN: no summary to read'); return; }

  await R.startReview(b);
  const N=await b.page.evaluate(()=>document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]').length);
  L.say(N>=28,'D0b INSTRUMENT: the move strip carries every ply of the game, so the walk below has a real denominator',{plies:N});

  // Walk EVERY ply and record what the row says. Measured, never inferred: the label comes off the
  // rendered pill and the offered move off the rendered rev-best button.
  const rows=[];
  for(let p=1;p<=N;p++){
    await R.goPly(b,p);await gsOpen(R,b);   /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19); D0c below counts the plies whose line was read, so a missing sheet is red */
    const r=await b.page.evaluate(()=>{
      const line=document.querySelector('[data-ct="rev-move-line"]');
      const best=document.querySelector('[data-ct="rev-best"]');
      return {line:line?line.innerText.replace(/\s+/g,' ').trim():null,
              best:best?best.innerText.replace(/\s+/g,' ').trim():null};
    });
    rows.push({ply:p,...r});
  }
  L.say(rows.filter(r=>r.line).length===N,'D0c INSTRUMENT: every one of the '+N+' plies rendered a move line - nothing below is a vacuous pass over an empty walk',
        {pliesWalked:N,linesRead:rows.filter(r=>r.line).length});

  // D1 THE HEADLINE. "Great" means the player found the ONLY move that holds - so the screen may not, in
  // the same breath, offer a different move as the better one. Assert the CONTRADICTION, not the label:
  // this stays correct however the display ladder is later re-banded, and it is exactly what a player sees.
  const san=(s)=>{const m=String(s||'').match(/^\s*\d+\s*[.…]+\s*(\S+)/);return m?m[1]:null;};
  const bestSan=(s)=>{const m=String(s||'').match(/best\s+(\S+)/i);return m?m[1]:null;};
  const greats=rows.filter(r=>r.line&&/\bGreat\b/.test(r.line));
  const bad=greats.filter(r=>{const o=bestSan(r.best);return o&&o!==san(r.line);});
  L.say(bad.length===0,
    'D1 no ply is labelled Great while the row itself offers a DIFFERENT move as the better one - the sentence "The only move that keeps it" is never printed beside a refutation of itself',
    {pliesWalked:N,greatRows:greats.length,contradictions:bad.length,first:bad.slice(0,3)});

  // D2 THE SAME SHAPE FOR MISS, which broke in the other direction: it needs the old Mistake/Blunder band
  // and stopped firing when those softened. A Miss row must still be offering a better move, or the
  // overlay has fired on a move that was fine.
  // #493: D2 WAS VACUOUS AND READ AS A PASS. `misses.every(...)` returns TRUE on an empty list and
  // nothing asserted missRows > 0, so on any bundle where no ply renders a Miss row - which is the
  // state the Miss HALF OF THIS DEFECT IS, since Miss stopped firing when the bands softened - D2
  // printed PASS over nothing. A green that is loudest exactly when the defect is present is worse
  // than no assertion [CLAUDE.md, #405's "0 PASS is the tell"]. The precondition is now explicit and
  // the not-run case is a NOTE, never a PASS: a missing denominator is reported, not credited.
  const misses=rows.filter(r=>r.line&&/\bMiss\b/.test(r.line));
  if(misses.length>0){
    L.say(misses.every(r=>{const o=bestSan(r.best);return !o||o!==san(r.line);}),
      'D2 no ply is labelled Miss while the row names the played move as the best one',
      {missRows:misses.length,pliesWalked:N,
       offenders:misses.filter(r=>{const o=bestSan(r.best);return o&&o===san(r.line);}).slice(0,3)});
  }else{
    L.note('D2 NOT RUN and NOT COUNTED AS A PASS: no ply of this game rendered a Miss row, so the '+
           'assertion has no denominator (pliesWalked='+N+', missRows=0). The old version of this line '+
           'scored that state PASS via .every() over an empty list. If no bundle ever fires Miss on this '+
           'input, the Miss half of the sel/cls defect needs a DIFFERENT INPUT rather than a greener log: '+
           'jobs/gate-67-block-u-is-circular-and-u0-is-an-unconditional-pass-2026-10-07 records it.');
  }

  // D3's SUCCESSOR IS NOW BLOCK G ABOVE, AND D3's STATED REASON IS WITHDRAWN AS A CLAIM ABOUT THE ROUTE
  // [R18, #494]. What follows is #493's note, kept verbatim because it records a real failed attempt and
  // the shape of the mistake is the useful part - but its conclusion, that the rendered goal sentence
  // cannot be reached from this harness, IS FALSE. The route it tried reloads and re-enters through the
  // Review tab; the route that works seeds the store AT LAUNCH and never reloads, which is what
  // gates/regress/72-drill-prev.js has done since #426. Block G drives six stores that way and reads the
  // painted sentence. #493's own pen note names this as the habit that cost it 92 minutes: before writing
  // "does not exist", "cannot be reached" or "no route", grep first.
  // D3 IS NOT IN THIS GATE, AND THE REASON IS A MEASUREMENT RATHER THAN A JUDGEMENT. I wrote it: seed
  // `ct_mymistakes` with all ten grades, reload, open "Practice your mistakes" and read the goal sentence
  // the app paints. It went RED ON BOTH BUNDLES - the shipped one and the control - with
  // "locator.waitFor: Timeout 8000ms exceeded" on the Review tab after the reload, so the card never
  // opened and D3b..D3d never ran. That is a fault in MY navigation, not in either build, and a gate that
  // is red on a good build is worse than no gate. Cut rather than weakened, and cut rather than left
  // throwing: this gate now covers instance 1 END TO END and instance 2's ARTICLE only.
  //
  // WHAT IS THEREFORE UNCOVERED, named so nobody reads this gate as covering the drill end to end.
  // THIS PARAGRAPH SAID "NOTHING HERE ASSERTS IT" ABOUT THE STORED LABEL AND #493 MADE THAT FALSE IN THE
  // SAME COMMIT THAT WITHDREW TWO OTHER FALSE HEADER CLAIMS [R18]. Antagonist A caught it: block P, a
  // hundred lines above, asserts exactly that token, so the file's footer had come to contradict its own
  // header - the carrier problem CLAUDE.md records at #441, inverted, and installed by the build that was
  // advertising its repair. Corrected here rather than anywhere else.
  // WHAT IS COVERED NOW: P1 the stored grade derives from `sel`, P2 the stored token IS the filtered
  // token, P3 no admitted grade is in PRAISE - all three SOURCE-LEVEL, over the producer.
  // WHAT IS STILL NOT COVERED, and the first of these is a LIVE player-visible defect:
  //   (1) THE INSTALLED STORE - COVERED AT #494 BY BLOCK G, AND THE APP DEFECT IS FIXED. Left in place
  //       rather than deleted, because the paragraph below is the diagnosis block G was built from and a
  //       reader needs it to know what G is for. WHAT CHANGED: chess.jsx now carries DRILL_GRADES and
  //       drillGrade beside artic, so a label outside {Mistake,Blunder,Miss} is treated as absent and falls
  //       through to the existing 'mistake' default; block G seeds six stores and reads the PAINTED
  //       sentence, and on main's own pre-fix bundle its G1 and G3 go red. The original text follows.
  //       Every assertion ABOVE BLOCK G is about rows this bundle WRITES. A #441-era bundle
  //       wrote the DISPLAY label into ct_mymistakes, those rows are in real stores now, and nothing
  //       migrates them - chess.jsx:4349 patches only `why`/`hint`, puzzleFromMistake (~5480) has no label
  //       guard, and a row leaves only by being solved or evicted off `.slice(0,150)`. A player can read
  //       "you played Bg5 here, an excellent. Find the stronger move." today. Found by antagonist B, filed
  //       as jobs/a-legacy-drill-row-still-praises-the-move-it-asks-you-to-improve-and-nothing-migrates-
  //       it-2026-10-07. It needs a guard in the APP; no assertion here can fix it.
  //   (2) THE RENDERED GOAL SENTENCE - COVERED AT #494 BY BLOCK G. This claim is WITHDRAWN [R18]: block G
  //       asserts the painted text over six seeded stores. The original text follows, with its pointer.
  //       No gate in this project asserted the text a drill card paints, and
  //       the route to do it exists (see the header). jobs/no-harness-route-to-the-drill-capture-producer-
  //       2026-09-30, re-keyed.
  //   (4) THE DRILL'S OWN COUNT, and it is a LIVE pre-existing defect this gate does not touch. Found by
  //       #494's antagonist B from the shipped-surface door. THREE sites state how many positions there
  //       are and they do not agree: the home card and the coach plan both render the RAW store length,
  //       while the in-drill header renders `drillPlayRef.current.length`, the PLAYABLE subset. And
  //       `startMistakes` returns SILENTLY when nothing is playable - no toast, no screen change - while
  //       the only shrink path deletes a row when its card is SOLVED, which an unplayable row never is, and
  //       the app has no clear-or-reset path for ct_mymistakes at all. So the terminal state of a store
  //       holding any unplayable row is two buttons that advertise positions and do nothing, for ever,
  //       until 150 fresh captures evict them. Block G's stores are one row each, so nothing here can see
  //       it. Routed, not fixed under this number: it is pre-existing on main, proven by a bundle diff.
  //   (3) THE FALLBACK WORD - NOW EXERCISED RATHER THAN ONLY LOCATED, by block G's G3, which seeds an
  //       inadmissible vowel-initial label and asserts the card paints "a mistake". So deleting the
  //       fallback would now show as "a undefined" and go red instead of passing. The original text
  //       follows. Block U locates that expression
  //       and never evaluates it, so deleting the fallback would paint "a undefined" with U0..U13 green.
  //       Antagonist A found it; antagonist B measured that NO producer can write a label-less row
  //       (`git log -S` shows every version of the capture carrying `label:`), so it is a gate blindness
  //       rather than a reachable defect, and it is recorded on job (1) rather than asserted here.

  _selc.on=false;
  L.say(_selc.fail===0&&_selc.pass>=20,'TC-SELCLS-CONSUMERS the sel/cls consumer checks of blocks U, P, G and D all passed ('+_selc.pass+' PASS, '+_selc.fail+' FAIL; at least 20 must run)',{pass:_selc.pass,fail:_selc.fail});
  /* ── TC-R180 (US-R03 clause, #550 item (57); jobs/drill-grading-uses-a-shallow-local-search-2026-10-01 folding in
     jobs/coachs-take-stop-calling-a-game-clean-when-its-own-moves-went-into-the-practice-list-2026-10-12) ─────────────────────────────
     THE FOURTH LABEL CONSUMER this file's job names (newInstance4_P1_coachsTake): the Coach's take counted a.cls.label while the drill
     capture saves by a.sel, so the summary called a game clean on the visit that put 6 of its positions in Practice your mistakes.
     Kunal's reword-coach: keep both scales, reword the coach line. Rendered, through a stored chess.com account so the review knows
     the player's side (the route this file's header said was missing): the reference game (pgnForRepro of this file's job) as Black,
     and Scholar's Mate as White, whose player made no move the capture keeps, which must still be told so. [RE-KEYED RV85, batch 18: a clean win leads
     with its best moment now, "4.Qxf7 was mate.", and says 'No mistakes or blunders on your side.' next; and the take's later parts stand behind "more", so the words are read whole, off the box's text.] The number the
     sentence prints is checked against the drill store the SAME review wrote, not against a constant. */
  {const REF='[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2026.09.01"]\n[White "Jfiddler1112"]\n[Black "Crusher9000"]\n[Result "0-1"]\n[TimeControl "600"]\n\n1. e4 e5 2. Qh5 Nc6 3. Qxf7+ Kxf7 4. Nc3 d5 5. exd5 Qxd5 6. Be2 Qxg2 7. Nf3 Qxh1+ 8. Bf1 Nf6 9. d3 Bd6 10. Bg5 Qg2 11. Bxf6 gxf6 12. Ne4 Bb4+ 13. c3 Bxc3+ 14. bxc3 Qxf1+ 15. Kd2 Qxa1 0-1\n';
   const SCH='[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2026.09.02"]\n[White "Scholar"]\n[Black "Victim"]\n[Result "1-0"]\n[TimeControl "600"]\n\n1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0\n';
   const coach=async(geo,acct,me,white,black,pgn)=>{const id='cc:'+acct.toLowerCase();
     const b=await L.launch({geo:L.geoKey(geo),name:'r180-'+acct+'-'+geo,store:{ct_pool:'3',ct_grades2:'0'/* #550 item (20): the fixture is a game whose LABELS show no mistake; the item (20) bands label its 5...Qxd5 a Mistake, so the case runs on the grades it was written against - the coach behaviour it checks does not depend on the bands */,ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:[id],ct_acctgames:{[id]:[{src:'cc',acct,white,black,wr:'win',tc:'rapid',date:1757000001000,pgn}]}}});
     await b.open();let r=null;
     try{await b.tile('Review');await b.settle(1200);await b.page.locator('[data-ct="game-row"]').first().click();
       await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});await b.settle(1500);
       r=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-summary"]');const t=s.innerText||'';
         let mm=[];try{mm=JSON.parse(localStorage.getItem('ct_mymistakes')||'[]');}catch(e){}
         const you=(t.match(/\b(White|Black)\s+YOU\b/i)||[])[1]||null;
         const lb=[...s.querySelectorAll('*')].find(d=>!d.children.length&&/^Coach.s take$/.test((d.textContent||'').trim()));
         return {coach:lb?(lb.parentElement.textContent||'').replace(/^\s*Coach.s take/,'').replace(/\s+/g,' ').trim()||null:null,   /* RV44 (#557): the label heads the take's own box; RV85: read whole, the parts behind "more" too */you,saved:mm.length};});}catch(e){r={err:String(e).slice(0,160)};}
     await b.close();return r;};
   for(const geo of ['kunal761','se']){
     const r=await coach(geo,'Crusher9000','b','Jfiddler1112','Crusher9000',REF);
     L.say(!!r&&!!r.coach&&r.saved>0,geo+': TC-R180 PRECONDITION the reference game reviewed as Black through a stored account: the coach line rendered and the review saved '+(r&&r.saved)+' position(s) to Practice your mistakes',r);
     const m=r&&r.coach&&r.coach.match(/^No move of yours is called a mistake or a blunder, but (one|\d+) cost enough to go into Practice mistakes\. Try (it|them) there\.$/); /* RE-KEYED batch 18 DR12 (question 309 and his rule HM21: a page has the words of its button): the drill is 'Practice mistakes' everywhere */
     const n=m?(m[1]==='one'?1:+m[1]):null;
     /* RE-KEYED batch 18 (RV84, RV85 and the second reader's finding 11: a Miss counts as a slip in the coach's take): this game has Misses of his, so the take names what he left open, twice, instead of counting the positions */
     const slip=/\b(One|Two|Three|Four|Once|Twice|\S+ times) you (left \S+ open|passed over)\b|\byou left \S+ open\b/i.test((r&&r.coach)||'');
     L.say((!!m||slip)&&!/A clean game|No mistakes or blunders/.test(r.coach),geo+': TC-R180 a game whose labels show no mistake or blunder but whose moves went into the practice list is NOT called clean: the coach says what cost him ("'+(r&&r.coach)+'")',r);
     if(m)L.say(n===r.saved,geo+': TC-R180 and the number it prints ('+n+') is the number of positions the same review saved ('+(r&&r.saved)+')',{n,saved:r&&r.saved});else L.note(geo+': TC-R180 the take names the slip and prints no number of positions, so there is none to compare with the '+(r&&r.saved)+' saved');
     const c=await coach(geo,'Scholar','w','Scholar','Victim',SCH);
     L.say(!!c&&c.saved===0&&/(?:^| )No mistakes or blunders on your side\. /.test(c.coach||'')&&!/cost enough to go into Practice/.test(c.coach||''),geo+': TC-R180 a game with nothing saved to practice is still told it had no mistakes or blunders (Scholar\'s Mate as White; saved '+(c&&c.saved)+'): "'+(c&&c.coach)+'"',c);
   }
  }
});
