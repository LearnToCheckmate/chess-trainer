// regress/58-review-rating-source.js  THE SUMMARY PRINTS A RATING IT INVENTED AND HIDES THE ONE IT PARSED.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#550 item (59); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool' or 'all', driven by gate 34) are NOT exercised here. Its assertions do NOT depend on that branch: it asserts which rating the summary prints (the parsed header, not an invented one); the rating's source does not depend on the engine branch, though the accuracy shown beside it does.
// RENUMBERED BY THE BUILD THAT LANDED IT: the patch allocated US-R17 and TC-R20a..d at 21:24Z, and #428 landed
// at 22:53Z taking BOTH (USER-STORIES.md US-R17 is now the puzzle explanation, TEST-CASES.md TC-R20 A..H is
// gate 57's). Measured by grep on origin/main 890b8eb before writing, not read off the patch. This gate is
// US-R18 / TC-R21a..d. The patch's own id reasoning was sound when written and expired 89 minutes later.
//
//
// GUARDS: US-R18 "the rating on my review summary is the rating the game carries"
// IMPLEMENTS: TC-R21a (the header rating is shown), TC-R21b (no invented EST rating), TC-R21c (no fallback
//             number where the header is absent), TC-R21d (whatever is shown fits its own column),
//             TC-R21e (the sentence under the panel does not contradict the number above it - added on a veto),
//             TC-R21f (one side rated: exactly one rating, the unrated side invents nothing).
// FROM: jobs/bench-should-est-be-shown-at-all-2026-09-28, Desk item q-est-rating-shown-at-all, ANSWERED BY
//       KUNAL 2026-09-28T18:13Z: "show-header. Drop EST from the review summary and show the PGN header rating
//       where the game carries one; show nothing where it does not."
//
// MEASURED ON #427 (90abeba, app.js md5 95fa1c00fcc8), Opera fixture from gates/drive/review.js whose headers
// read WhiteElo 1523 / BlackElo 1487:
//   the summary prints "≈1945 EST" for White and "≈948 EST" for Black.
//   White is +422 HIGH and Black is -539 LOW. The job says "wrong by about 450 points"; it is wrong by about
//   450 IN BOTH DIRECTIONS, which the job does not say, and the two errors have opposite signs on the same
//   game, so no single recalibration constant fixes it. That is measured here, not argued [R18].
// The number is rendered at chess.jsx:5589 as `≈{d.rating}` with an `est` label (textTransform uppercase, so
// innerText reads EST). IT HAS NO data-ct - the same defect class as flag pz-verdict-box-has-no-data-ct - so
// this gate locates it by its own rendered pattern, /≈\s*\d{3,4}\s*EST/, and by walking the accuracy column.
// A data-ct on that line is asked for on the job; nothing here invents one.
//
// WHY THE IMPORT HAPPENS ONCE. A PGN import plus analysis takes 19 s (measured). Seven of them is over two
// minutes and R36 asks for a gate fast enough to run on every build. So the gate imports ONCE per fixture at
// Kunal's 375x730 and then resizes the viewport through the seven geometries - verified to re-render: the app
// reads vp on resize, and the summary text and boxes change with it. Resizing is not a substitute for a fresh
// mount and this gate says so rather than implying otherwise; what it buys is the fit sweep at 7 widths for
// the price of one analysis.
//
// WHAT WILL BREAK A NAIVE FIX, AND IT IS WHY TC-R21d EXISTS. The worker's own pre-measurement on this job
// (preMeasuredByWorker_2026-09-28T20-50Z) found that the label in the job's mockup OVERFLOWS the summary
// column at all three geometries it tried. A fix that shows the header rating with a wider label and lets it
// run past its column has replaced a wrong number with a clipped one, and TC-R21a alone would go green on it.
// NUMBERED 58, NOT 56, AND THE RENUMBERING IS ITSELF A FINDING. Four runs of this lane were live within four
// minutes tonight (20:37:50Z, 20:38:01Z, 20:40:50Z, 21:02:05Z) and every one of them took "the next free number
// in gates/regress/". R02's claim register locks the JOB; nothing locks the number space. 55, 56 and 57 were all
// taken while this gate was being written. Recorded on jobs/two-lane-runs-can-claim-the-same-gate-number-2026-09-28.
'use strict';
const L=require('../lib');
const R=require('../drive/review');

const G=[{w:320,h:568},{w:360,h:640},{w:375,h:667},{w:375,h:730},{w:390,h:844},{w:414,h:896},{w:440,h:956}];
const gl=g=>g.w+'x'+g.h;
const HDR={w:'1523',b:'1487'};        // the Elo headers PGN_OPERA and PGN_CORNER both carry
// #545 item (79): the 21e-SOURCE predicates. A sentence is split at . ! ? and an estimate word counts only inside
// a sentence that also names a rating OR points back at one ("that includes", "shown above") - so "Accuracy is
// estimated" is allowed and "The rating above is approximate" is not. The corpus below holds every string the job
// measured, both ways, so a later loosening is caught in node before any browser starts.
const EST_WORDS=/\b(rough(ly)?|estimat\w*|approximat\w*|unofficial|not official|guess\w*|ballpark)\b/i;
const noteSaysPgn=(t)=>/\bfrom the game itself\b/.test(t);   /* RE-KEYED batch 18 HM21, row 76 of the word table: the note names its source as 'the game itself' - PGN was never explained to a player. The predicate keeps its name. */
const noteEstimatesRating=(t)=>t.split(/(?<=[.!?])\s+/).some(x=>EST_WORDS.test(x)&&/\brating|\bElo\b|shown above|includes the/i.test(x))
  ||(/\brating/i.test(t)&&/\b(these|they|both)\s+are\s+(rough|estimat|approximat)/i.test(t));
const NOTE_CORPUS=[
  ['Accuracy is estimated from how much each move changed your chances of winning. The ratings come from the game itself.',true],
  ['Accuracy and rating are rough estimates from average centipawn loss, not official ratings',false],
  ['Accuracy and rating are rough estimates. They are not official ratings.',false],
  ['These are rough estimates from average centipawn loss. That includes the rating shown above.',false],
  ['The rating above is approximate and unofficial.',false],
  ['The ratings are approximate. They come from the game itself.',false],
  ['',false],
];

// the same game with every rating header stripped: Kunal's "show nothing where it does not" branch.
// Built here rather than found, because the repository has no headerless fixture - stated, not hidden.
const PGN_NOELO=R.PGN_OPERA.replace(/\[(White|Black)Elo "[^"]*"\]\s*/g,'');
// #429, FROM BOTH ANTAGONISTS: the MIXED case, which the gate did not enter and which is the common one -
// [BlackElo "?"] is what Lichess and chess.com write for an unrated or bot opponent, and /^\\d{3,4}$/ rejects
// "?" so it renders exactly as a missing header. Antagonist A measured the two column BOXES equal and called
// it sound; antagonist B measured the INK and found 21px of dead space under the unrated side. Both numbers
// are right - it is the container-is-not-its-contents split - so this fixture PINS THE BEHAVIOUR rather than
// asserting either verdict: exactly one rating line, it carries the side that has a header, and it fits.
const PGN_ONESIDE=R.PGN_OPERA.replace(/\[BlackElo "[^"]*"\]/,'[BlackElo "?"]');
// #549 item (94), TC-R21g [folded jobs/review-note-is-a-boolean-describing-a-count-2026-09-29]: the note describes HOW
// MANY ratings are on the panel. Plural when two are shown, singular when one is. Read by what the note SAYS.
const notePlural=(t)=>typeof t==='string'&&/\bratings\b/i.test(t);
const noteSingular=(t)=>typeof t==='string'&&/\bThe rating\b/.test(t)&&!/\bratings\b/i.test(t);
// #549 item (94), TC-R56 [folded jobs/two-game-paste-prints-the-other-games-rating-2026-09-28]: TWO games pasted at
// once, with different Elo tag pairs. The analysis is of game 1 (loadSANs stops at its end), so its rating must be game
// 1's. A single-game fixture cannot tell a last-write-wins global scan from a correct one - there is no second pair to
// win - which is why every other fixture in this file was green on the broken parser. The EXPECTED pair is parsed here
// from the text up to game 2's first tag, not taken from a constant, so a fixture edit cannot make the case agree.
const PGN_GAME2=R.PGN_CORNER.replace(/\[WhiteElo "[^"]*"\]/,'[WhiteElo "2111"]').replace(/\[BlackElo "[^"]*"\]/,'[BlackElo "2099"]');
const PGN_TWO=R.PGN_OPERA.trim()+'\n\n'+PGN_GAME2;
const _g1=PGN_TWO.slice(0,PGN_TWO.indexOf('[Event',1));
const TWO_EXPECT={w:(/\[WhiteElo "(\d+)"\]/.exec(_g1)||[])[1],b:(/\[BlackElo "(\d+)"\]/.exec(_g1)||[])[1]};
const TWO_OTHER={w:'2111',b:'2099'};
// #549 antagonist A round 4 (A3), TC-R56 continued: the first-game-only reader stopped at the FIRST thing between two
// tags it could not read, so three PGN-legal header blocks lost every tag after the odd line - an escaped quote in a
// value, a ';' comment line and a '%' escape line. Each one is put AFTER [Site] and BEFORE the names and Elos, so a
// reader that stops at it loses both ratings. Built from PGN_OPERA so the expected pair is HDR, the fixture's own.
const _opIns=(x)=>R.PGN_OPERA.replace(/(\[Site "[^"\n]*"\]\s*\n)/,'$1'+x+'\n');
const PGN_ODD=[['an escaped quote in a value','[Annotator "Joe \\"JJ\\" Smith"]'],
               ['a ; comment line between tags','; annotated by hand'],
               ['a % escape line between tags','% private data'],
               // #549 antagonist B final read (B6-F): a MALFORMED tag (an unescaped quote) is skipped, not read as movetext -
               // the reader used to stop at it and drop every later tag, [FEN] among them
               ['a malformed tag with an unescaped quote','[Event "Rapid "Open""]']].map(([k,x])=>({k,x,pgn:_opIns(x)}));

// THE NOTE IS FOUND BY WHAT IT SAYS, not by the data-ct #429 added in the same commit as these assertions [#549 item (19);
// jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29]. Opened against the pre-#429 bundle
// (b8c03e11c84e, `git show 5b717839^:app.js`), the hook-keyed read returned null at every cell, so 21e/21f went red for a
// MISSING SELECTOR while the defect sentence - "Accuracy and rating are rough estimates ..., not official ratings" - sat on
// screen unread. Every wording this note has ever had begins "Accuracy" (chess.jsx, search rev-summary-note), so the
// reader takes the leaf inside [data-ct="rev-summary"] (a #393 hook, older than this gate) whose text begins so; the hook
// is a fallback for convenience only. Control: the CONTROL-RECORD at the foot of this file.
const readNote=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-summary"]');
  const leaf=s&&[...s.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^Accuracy\b/.test((d.innerText||'').trim()));
  const n=leaf||document.querySelector('[data-ct="rev-summary-note"]');
  return n?(n.innerText||'').replace(/\s+/g,' ').trim():null;});
const summaryText=(b)=>b.page.evaluate(()=>{
  const s=document.querySelector('[data-ct="rev-summary"]');
  return s?(s.innerText||'').replace(/\s+/g,' ').trim():null;});

// the rating line and the column that must hold it, found structurally because the line carries no data-ct
const ratingBoxes=(b)=>b.page.evaluate(()=>{
  const s=document.querySelector('[data-ct="rev-summary"]');if(!s)return {found:false};
  const out=[];
  for(const el of s.querySelectorAll('span,div')){
    const t=(el.innerText||'').replace(/\s+/g,' ').trim();
    // THE PATTERN IS ≈NNNN OR BARE NNNN, AND THAT IS NOT A DETAIL. The first version matched only the ≈ form,
    // so on a bundle carrying the fix - which prints a bare "1523" - it found NO rating line and TC-R21d never
    // fired at all: 19 assertions instead of 33, and a fit rule that silently stops existing the moment the
    // defect is fixed is worse than no fit rule. Caught by reading the assertion COUNT on the fix bundle.
    if(!/^≈?\s*\d{3,4}$/.test(t))continue;
    const line=el.parentElement;                              // the flex row holding the number and its label
    const col=line&&line.parentElement;                       // the accuracy column with the border box
    // and it must be IN the accuracy column, so a move count or a skills figure elsewhere cannot pose as a rating
    if(!col||!/ACCURACY/i.test(col.innerText||''))continue;
    const cr=col?col.getBoundingClientRect():null;
    // MEASURE THE PIECES, NOT THE ROW. The row is a flex box inside a fixed-width column, so its rect STOPS at
    // the column edge while a nowrap child runs straight past it: negative control NC2 put a 31-character label
    // on this line and the ROW still read 36..148.5 inside a column of 33..151.5, spill -3, GREEN. That is the
    // box-not-the-ink error US-INV-05 (clauses TC-INV-05a/05b) was written for and jobs/invariant-2-measures-the-box-not-the-ink names
    // again, reproduced inside a gate written by the lane that keeps finding it. So every CHILD's own rect is
    // compared with the column, and the worst is reported.
    const kids=[...line.children].length?[...line.children]:[line];
    let worst=null,wr=null;
    for(const k of kids){const kr=k.getBoundingClientRect();
      const sp=cr?Math.max(kr.right-cr.right,cr.left-kr.left):null;
      if(sp!==null&&(worst===null||sp>worst)){worst=sp;wr=kr;}}
    out.push({text:(line.innerText||'').replace(/\s+/g,' ').trim(),
              n:parseInt(t.replace(/[^\d]/g,''),10),
              worstChild:wr?[Math.round(wr.left*10)/10,Math.round(wr.right*10)/10]:null,
              colLeft:cr?Math.round(cr.left*10)/10:null,colRight:cr?Math.round(cr.right*10)/10:null,
              spill:worst===null?null:Math.round(worst*10)/10});
  }
  return {found:true,items:out};});

async function importFixture(b,pgn,tag){
  await b.home();await b.tile('Review');
  await b.page.locator('textarea').first().fill(pgn);
  const t0=Date.now();
  await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
  let ok=true;try{await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:150000});}catch(e){ok=false;}
  await b.settle(900);
  // the elapsed seconds go in a NOTE, not in the assertion text: it is the only part of this gate's output that
  // varies run to run (19 to 21 s measured), and R36 asks for a deterministic PASS/FAIL, not a deterministic clock.
  L.note(tag+': import + analysis took '+Math.round((Date.now()-t0)/1000)+' s');
  L.say(ok,tag+': the PGN imported and the summary rendered');
  return ok;
}

L.run(async()=>{
  // #545 item (79): the 21e-SOURCE predicate against every note the job measured, BOTH WAYS - a no-browser check.
  for(const [t,ok] of NOTE_CORPUS){const got=t.length>0&&noteSaysPgn(t)&&!noteEstimatesRating(t);
    L.say(got===ok,'21e-CORPUS the SOURCE predicate '+(ok?'ACCEPTS':'REJECTS')+' "'+(t||'<empty>').slice(0,70)+'"',{want:ok,got});}
  // ---- fixture 1: the game carries WhiteElo 1523 / BlackElo 1487 -------------------------------------
  const b=await L.launch({geo:L.geoKey({w:375,h:730}),name:'rating-hdr',store:{ct_pool:'3'}});await b.open();
  L.note('bundle stamp on the page: '+await b.stamp());
  if(await importFixture(b,R.PGN_OPERA,'headers')){
    for(const g of G){
      await b.page.setViewportSize({width:g.w,height:g.h});await b.settle(500);
      const t=await summaryText(b),rb=await ratingBoxes(b);
      const shown=rb.items.map(x=>x.n);
      L.note(gl(g)+' rating lines: '+JSON.stringify(rb.items.map(x=>x.text+' [spill '+x.spill+']')));

      // TC-R21a THE HEADER RATING IS WHAT THE PANEL SHOWS
      L.say(t.includes(HDR.w)&&t.includes(HDR.b),'21a '+gl(g)+': the summary shows the PGN header ratings '+HDR.w+' and '+HDR.b,
            {hasWhite:t.includes(HDR.w),hasBlack:t.includes(HDR.b),shown});

      // TC-R21b NO INVENTED RATING, AND THE ERROR IS PRINTED RATHER THAN ASSERTED AWAY
      const est=/≈\s*\d{3,4}\s*EST/i.test(t);
      // STRENGTHENED AFTER ANTAGONIST A's DISPUTE C, #429. This assertion's own clause is "no COMPUTED
      // rating on the panel", and testing only for the literal string "≈NNNN EST" does not test that: it
      // pins #428's defect SHAPE, so a build that kept the invented number and merely relabelled it
      // "RATING" passed here. Measured on the NC-B bundle, which prints 1945 and 948 under a RATING
      // label. So the property is asserted directly: every number rendered on a rating line must BE one
      // of the two header values. Same family as "an alternation that matches every branch pins nothing".
      const onlyHdr=shown.length>0&&shown.every(n=>n===+HDR.w||n===+HDR.b);
      // THE CLAUSE IS CONDITIONAL, and that is not pedantry. Printed unconditionally it read "White 0, Black 0 -
      // opposite signs on one game" on the FIXED bundle, which is a false sentence in a log this project cites.
      if(shown.length===2){const ew=shown[0]-(+HDR.w),eb=shown[1]-(+HDR.b);
        L.note(gl(g)+' error against the headers: White '+ew+', Black '+eb+
               ((ew>0&&eb<0)||(ew<0&&eb>0)?' - OPPOSITE SIGNS on one game, so no single constant recalibrates it':
                (ew===0&&eb===0?' - both exact, the panel is showing the headers themselves':'')));}
      L.say(!est&&onlyHdr,'21b '+gl(g)+': no computed rating on the summary - every number on a rating line is one of the headers '+HDR.w+'/'+HDR.b,
            {estShown:est,shown,onlyHeaderValues:onlyHdr});

      // TC-R21e THE SENTENCE UNDER THE PANEL MUST NOT CONTRADICT THE NUMBER ABOVE IT.
      // ADDED AT #429 ON ANTAGONIST A's VETO, and it is the defect this gate could not see: the fix
      // replaced an invented number with the PGN's own rating and left chess.jsx:5640 reading "Accuracy
      // and rating are rough estimates from average centipawn loss, not official ratings" - so the panel
      // showed a real, official rating and told the player it was neither. The INVERSE of the defect
      // being fixed. No .rating grep could reach it: the string holds the word "rating" with no dot.
      const note=await readNote(b);
      const claimsEstimatedRating=!!note&&/rating[s]?\b[^.]*\b(rough|estimate|not official)/i.test(note);
      L.say(note!==null&&!claimsEstimatedRating,
            '21e '+gl(g)+': the note does not call the shown rating an estimate',{note});
      // #545 item (79) [jobs/gate58-21e-pins-the-sentence-shape-not-the-clause-2026-09-29]. The line above PINS THE
      // PRE-VETO SENTENCE'S SHAPE: it needs "rating" BEFORE an estimate word in one sentence, from a list of three
      // words. So a reordered note ("These are rough estimates... That includes the rating shown above."), a
      // synonym ("approximate and unofficial") and an EMPTY note all passed it. It is KEPT as the #429 regression
      // guard. Two assertions are added beside it, each its own L.say (CLAUDE.md, the empty-denominator rule):
      //   21e-NONEMPTY  the note exists and says something, so a deleted or blank sentence is red, not green;
      //   21e-SOURCE    the PROPERTY, wording- and order-independent: a rating is on screen, so the note names the
      //                 game's PGN as where it came from, and NO sentence of it applies an estimate word to a rating.
      // Controls: three CT_OUT trial bundles, recorded in TC-R21e's row.
      L.say(typeof note==='string'&&note.length>0,'21e-NONEMPTY '+gl(g)+': the note under the panel exists and is not empty ('+(note===null?'absent':note.length+' chars')+')',{note});
      L.say(typeof note==='string'&&noteSaysPgn(note)&&!noteEstimatesRating(note),
            '21e-SOURCE '+gl(g)+': a rating is shown, so the note names the PGN as its source and no sentence calls a rating an estimate',
            {note,namesPgn:typeof note==='string'&&noteSaysPgn(note),estimates:typeof note==='string'&&noteEstimatesRating(note)});
      L.say(rb.items.length===2&&notePlural(note),'TC-R21g '+gl(g)+': two ratings are shown and the note speaks of them in the plural',{lines:rb.items.length,note});

      // TC-R21d WHATEVER IS SHOWN FITS ITS OWN COLUMN (US-INV-05's rule, applied to this line)
      for(const it of rb.items)
        L.say(it.spill!==null&&it.spill<=0.5,'21d '+gl(g)+': "'+it.text+'" is inside its accuracy column',
              {worstChild:it.worstChild,col:[it.colLeft,it.colRight],spill:it.spill});
    }
  }
  await b.close();

  // ---- fixture 2: the same game with the rating headers removed ---------------------------------------
  const c=await L.launch({geo:L.geoKey({w:375,h:730}),name:'rating-nohdr',store:{ct_pool:'3'}});await c.open();
  if(await importFixture(c,PGN_NOELO,'no headers')){
    // ALL SEVEN GEOMETRIES, NOT THREE [#546, item (22); jobs/gate58-21e-pins-the-sentence-shape-not-the-clause-2026-09-29,
    // whose case asks for 3 fixtures x 7 geometries]. The resize is in-page, so the four extra cells cost seconds.
    for(const g of G){
      await c.page.setViewportSize({width:g.w,height:g.h});await c.settle(500);
      const t=await summaryText(c),rb=await ratingBoxes(c);
      L.note(gl(g)+' no-header rating lines: '+JSON.stringify(rb.items.map(x=>x.text)));
      // TC-R21c NOTHING IS INVENTED WHERE THE GAME CARRIES NO RATING (Kunal, 18:13Z: "show nothing")
      L.say(rb.items.length===0&&!/≈\s*\d{3,4}/.test(t),'21c '+gl(g)+': a game with no Elo header shows no rating at all',
            {linesFound:rb.items.length,shown:rb.items.map(x=>x.n)});
      // 21e in the OTHER branch: with no rating on screen the note must not mention one at all.
      const note2=await readNote(c);
      L.say(note2!==null&&!/rating/i.test(note2),'21e '+gl(g)+': with no rating shown the note does not mention one',{note:note2});
      L.say(typeof note2==='string'&&note2.length>0,'21e-NONEMPTY '+gl(g)+': with no rating shown the note still exists and is not empty ('+(note2===null?'absent':note2.length+' chars')+') - an absent note would otherwise satisfy "does not mention one"',{note:note2});
    }
  }
  await c.close();

  // ---- fixture 3: ONE side carries a rating, the other is [BlackElo "?"] ------------------------------
  const d=await L.launch({geo:L.geoKey({w:375,h:730}),name:'rating-oneside',store:{ct_pool:'3'}});await d.open();
  if(await importFixture(d,PGN_ONESIDE,'one side rated')){
    for(const g of G){                                       // all seven [#546, item (22)], as fixture 2 above
      await d.page.setViewportSize({width:g.w,height:g.h});await d.settle(500);
      const t=await summaryText(d),rb=await ratingBoxes(d);
      L.note(gl(g)+' one-sided rating lines: '+JSON.stringify(rb.items.map(x=>x.text+' [spill '+x.spill+']')));
      // TC-R21f EXACTLY ONE RATING, AND IT IS THE RATED SIDE'S
      L.say(rb.items.length===1&&rb.items[0].n===+HDR.w,
            '21f '+gl(g)+': one side rated shows exactly one rating and it is White\'s '+HDR.w,
            {linesFound:rb.items.length,shown:rb.items.map(x=>x.n)});
      // the unrated side must not have acquired a number from anywhere
      L.say(!t.includes(HDR.b)&&!/\u2248\s*\d{3,4}/.test(t),
            '21f '+gl(g)+': the unrated side shows no rating and nothing invented one',{text:t.slice(0,160)});
      // and the one that IS shown still fits
      for(const it of rb.items)
        L.say(it.spill!==null&&it.spill<=0.5,'21f '+gl(g)+': "'+it.text+'" is inside its accuracy column',
              {worstChild:it.worstChild,col:[it.colLeft,it.colRight],spill:it.spill});
      // the note must still be the rating-bearing wording, because a rating IS on screen
      const n3=await readNote(d);
      L.say(n3!==null&&!/rating[s]?\b[^.]*\b(rough|estimate|not official)/i.test(n3),
            '21f '+gl(g)+': with one side rated the note still does not call it an estimate',{note:n3});
      L.say(typeof n3==='string'&&n3.length>0&&noteSaysPgn(n3)&&!noteEstimatesRating(n3),
            '21e-SOURCE '+gl(g)+': with one side rated the note is not empty, names the PGN as the source and no sentence calls a rating an estimate',
            {note:n3});
      L.say(rb.items.length===1&&noteSingular(n3),'TC-R21g '+gl(g)+': one rating is shown and the note speaks of ONE rating ("The rating", never "ratings")',{lines:rb.items.length,note:n3});
    }
  }
  await d.close();

  // ---- fixture 4: TWO games pasted at once, game 1 rated 1523/1487 and game 2 rated 2111/2099 -----------
  L.say(TWO_EXPECT.w===HDR.w&&TWO_EXPECT.b===HDR.b,'TC-R56 the two-game fixture: game 1 parsed from the text up to game 2 carries '+TWO_EXPECT.w+'/'+TWO_EXPECT.b+' and game 2 carries '+TWO_OTHER.w+'/'+TWO_OTHER.b,{expect:TWO_EXPECT});
  const e=await L.launch({geo:L.geoKey({w:375,h:730}),name:'rating-twogame',store:{ct_pool:'3'}});await e.open();
  if(await importFixture(e,PGN_TWO,'two games pasted')){
    for(const g of G){
      await e.page.setViewportSize({width:g.w,height:g.h});await e.settle(500);
      const t=await summaryText(e),rb=await ratingBoxes(e);const shown=rb.items.map(x=>x.n);
      L.note(gl(g)+' two-game rating lines: '+JSON.stringify(shown));
      L.say(shown.length===2&&shown[0]===+TWO_EXPECT.w&&shown[1]===+TWO_EXPECT.b,
            'TC-R56 '+gl(g)+': with two games pasted the summary shows game 1\'s ratings '+TWO_EXPECT.w+' and '+TWO_EXPECT.b+' (the game it analysed)',{shown});
      L.say(!t.includes(TWO_OTHER.w)&&!t.includes(TWO_OTHER.b),
            'TC-R56 '+gl(g)+': game 2\'s ratings '+TWO_OTHER.w+'/'+TWO_OTHER.b+' appear nowhere on the summary',{text:t.slice(0,200)});
    }
  }
  await e.close();

  // ---- fixture 5: the three PGN-legal odd lines, and one malformed tag (B6-F), between tags (A3-R4), at Kunal's phone only ------------------
  // the header reader does not depend on the viewport, so one geometry suffices; the import itself is the cost.
  for(const o of PGN_ODD){
    // the fixture really does put the odd line before the Elo tags - asserted, so a PGN_OPERA edit cannot hollow it
    L.say(o.pgn.includes(o.x)&&o.pgn.indexOf(o.x)<o.pgn.indexOf('[WhiteElo'),'TC-R56 fixture "'+o.k+'": the odd line sits between [Site] and [WhiteElo]',{line:o.x});
    const f=await L.launch({geo:'kunal761',name:'rating-odd',store:{ct_pool:'3'}});await f.open();
    const ok=await importFixture(f,o.pgn,'TC-R56 '+o.k);
    const rb=ok?await ratingBoxes(f):{items:[]};const shown=(rb.items||[]).map(x=>x.n);
    L.note('TC-R56 '+o.k+': rating lines '+JSON.stringify(shown));
    // not skipped when the import failed: a reader that turns the odd line into moves must go red HERE too
    L.say(shown.length===2&&shown[0]===+HDR.w&&shown[1]===+HDR.b,
          'TC-R56 '+o.k+': the tags after it are still read - the summary shows '+HDR.w+' and '+HDR.b,{shown,imported:ok});
    await f.close();
  }
},'GATE 58 review-rating-source');
// THE CONTROL RECORD gates/control-audit.js READS [#546 item (89)]. #545 measured this control and deferred the line so its gated
// tree would not change; its trial bundle did not survive its container, so it was REBUILT from the recipe at #546 with
// gates/build.sh + CT_OUT (app.js untouched) and re-run against this file at a35524b, whose L.say set is today's.
// CONTROL-RECORD: a35524b 2026-10-30 total=116 red=28 scope=trial:a504ef0c8d0c how=the rating-branch note replaced with 'The ratings shown above are only estimates.' - 21e, 21e-SOURCE (both header branches) and 21f red at all seven geometries. NOT one of #545's three strings: this one also names a rating beside an estimate word, so the ORIGINAL 21e goes red too, where #545's reordered and synonym strings showed it vacuous [#546 item (89)]
// CONTROL-RECORD: 14d7773 2026-11-06 total=123 red=70 scope=trial:b8c03e11c84e how=the pre-#429 bundle itself (git show 5b717839^:app.js), which carries no rev-summary-note hook and the defect sentence 'Accuracy and rating are rough estimates from average centipawn loss, not official ratings.' - 21e and 21e-SOURCE red with that sentence in their detail, where the hook-keyed reader went red on null [#549 item (19)]
// CONTROL-RECORD: 6d22810 2026-11-06 total=146 red=21 scope=trial:54186ffca75b how=#549 item (94): the pre-change tree's chess.jsx (note chosen from one boolean, parsePGNHeaders last-write-wins over the whole paste) built with CT_OUT - TC-R21g one-side red at all seven geometries (7) and both TC-R56 lines red at all seven (14), nothing else; the fixed tree (trial 78b24066c8a6) reads 146/0
// CONTROL-RECORD: ac56e22 2026-11-06 total=173 red=5 scope=trial:c738ab207551 how=the tree before A3-R4 (parsePGNHeaders stops at the first unreadable line between tags; parsePGN reads ';' and '%' lines as moves); red: TC-R56 escaped-quote rating line, and the ';' and '%' fixtures' import and rating lines. The fix trial 41fd6dfca053 reads 173 PASS 0 FAIL.
// CONTROL-RECORD: a7bb1e9 2026-11-07 total=158 red=1 scope=trial:79d42dba4352 how=#549 antagonist B final read B6-F: the run-branch tree at 3ef9062 (parsePGNHeaders stops at a malformed tag): TC-R56 "a malformed tag with an unescaped quote" red alone (no rating shown); fix trial 78c3fc2bbaed
// SELECTOR-OPENED: rev-summary-note reading=fallback round 2: words first, the hook a fallback
