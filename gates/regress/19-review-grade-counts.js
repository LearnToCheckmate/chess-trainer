// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: 375x730 (kunal730, the column its pinned counts were measured at, kept since R19), kunal761 (375x761, R19), 320x568 (se) and a page of 600x960 (700x1000 until #557 LY37): the grade counts must agree with the moves they name wherever the list is drawn.
//   VISITS: the short constructed games of its FIX table, each loaded whole and reviewed at pool 3 (ct_book_table 0), at least one with a
//   book prefix of zero and one above zero; the counts read from the painted badges and the summary.
//   NEVER VISITS: a full-length real game (his kunal-40 corpus), the single-worker pool (pool 1), a game started from a set-up position,
//   a game reviewed at a depth other than the default, the Black side's own account view.
// regress/19-review-grade-counts.js  #464, jobs/review-grade-counts-vs-the-moves-they-name, case TC-R30,
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#550 item (59); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool' or 'all', driven by gate 34) are NOT exercised here. Its assertions DEPEND on that branch: every count it compares is a grade the engine produced, so a fallback review could paint different counts this gate never sees.
// CONTROL-RECORD: a680056 2026-11-14 total=4 red=1 scope=env:CT_19_BAR_ONLY=1,trial:b848ab6ff06c how=#550 helper app A, jobs/grade-ladder-has-five-independent-copies (its last raw painter): the tree before the bar graph read effLabel - A7c red at 700x1000 (a Blunder mark at x 107.7, index 5 = 3...Nf6, a Book ply); the fix's bundle ca47b297f2cd reads 4/0 on CT_19_BAR_ONLY=1 and the whole gate 98/0
// CONTROL-RECORD: aac1e2e7 2026-11-24 total=4 red=1 scope=env:CT_19_BAR_ONLY=1,trial:73249bd45e30 how=#553 batch 14 entry 26, jobs/a-lesson-library-book-move-that-allows-mate-is-graded-book-and-praised-2026-11-19: the #552 bundle (app.js before bookSound, the book prefix uncut, so 3...Nf6 is Book) - TC-R270 A7e red alone (no Blunder mark at index 5); the fix's trial 9774bf664378 reads 4/0
// CONTROL-RECORD: ec575a0 2026-11-11 total=95 red=1 scope=trial:dbb60cfb5c95 how=#550 item (5): trial t1 (the eval graph's dots coloured by raw grade, no bookN) - SCHOLAR-kunal761 A7 red (a raw-grade dot on a Book ply); every other line green
// CONTROL-RECORD: a0ebc70 2026-11-03 total=78 red=4 scope=trial:e950c3422e02 how=#547 item (108)'s pre-fix bundle, where a side with no graded move prints 99.5%: TC-R34 red for White and Black at kunal730 and se (run nc108) [#547 close-out, ratchet]
// CONTROL-RECORD: 8c9a628 2026-11-05 total=76 red=3 scope=trial:c7f6a1228e43 how=#548 item (103): main #547 still serves the classic review to ct_revCompact=0 - TC-R100 C1, C2 and C3 red
// CONTROL-RECORD: e8d0e93 2026-11-06 total=93 red=1 scope=trial:6a908bd16135 how=#549 item (1): this tree with only the move strip effCls fix reverted - SCHOLAR-kunal761 A6 red (3b Book: move strip painted rgb(236, 92, 78) Nf6?? for a non-notable grade)
// CONTROL-RECORD: c33e447 2026-11-11 total=95 red=2 scope=trial:041e6a7ddaf7 how=#550 item (20): a mutant whose summary counts a Forced move as Best (t79) - A3c (34 against 33 plies) and A4 (Best/b 4 against the badges' 3) red
// CONTROL-RECORD: aaec56b 2026-11-13 total=95 red=1 scope=trial:9c7713635681 how=#550 #432 sweep round 2 (eval-graph-dot/-hit re-keyed by name and ink): c1, both hooks renamed AND effLabel's book prefix ignored in EvalGraph so 3...Nf6 keeps its raw Blunder mark - SCHOLAR-kunal761 A7 red (found by name, i 5 < 7); the hook-keyed version (a7f55b2) on the same bundle is 95/0 with A7 GREEN; on t0 fb3bb7b31754 95/0
// CONTROL-RECORD: 0d4d9f1 2026-11-14 total=93 red=2 scope=trial:3ab724514641 how=(the run printed 98 PASS lines on both bundles; total is the suite log's 93, the audit's bound) #550 helper app A, re-control after TXT-40 moved TC-R34's not-scored value pin ('-' or the old dash): origin/main's own #549 bundle, which carries none of batch 10 - A7 (an eval-graph dot paints a raw grade on a book ply, kunal761) and A7c (the bar graph marks a Blunder on book ply 5, 700x1000) red; on d4 2be220e4f87f 98/0
// CONTROL-RECORD: d76455f2 2026-12-03 total=105 red=25 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - B1, A0, A3, A3b, A3c, A4 red for every fixture at kunal730, kunal761 and se (no badge read); the re-key 105/0 on 47c224e35e5c
// CONTROL-RECORD: 8ce0ec22 2026-12-10 total=105 red=1 scope=trial:4255aa0013d8 how=#555 B2, the one board height's re-key (readG reads rev-graph-top first): the head's chess.jsx with the slot graph (rev-graph-top) given bookN={99}, so every ply reads Book there - SCHOLAR-kunal761 TC-R270 A7d red (0 marks at index 5, 3...Nf6); the head 105/0 (last seat); a first mutant, bookN={0} in the slot (trial c02713027b7b), read 105/0: in the Scholar game the book ends AT the blunder, so no book ply carries a raw grade to show
// story US-R20. THE NUMBER ON THE SUMMARY AND THE MOVES IT NAMES MUST BE COMPUTED BY ONE RULE.
//
// WHAT IT GUARDS. The grade counter reassigns every ply below the opening-book prefix to Book. Two other
// consumers presented the same ply and did not know: the summary row's jump handler matched on cls.label, and
// the per-ply verdict chip painted cls.label directly. So on any game with a book prefix - 5 of 7 real games,
// per the benchmark - 'Best 5' navigated to a move the same table counted under Book, walking the moves showed
// 8 white moves badged Best against a 5 on the summary, and the Book row could never match anything so its
// number was a dead control rendering identically to the nine that work.
//
// THE TWO CLAUSES, both from the case, zero tolerance:
//   (a) for every rendered grade row, the displayed count equals the number of plies the MOVE SCREEN badges with
//       that same grade for that side - COUNTED FROM THE PAINTED BADGES, never from a fixture constant;
//   (b) for every rendered row whose count is > 0 and which is not disabled, a real click changes the view away
//       from the summary AND lands on a ply whose painted badge equals that row's label.
//
// HOW THE BADGE IS LOCATED, AND WHY NOT BY A data-ct. #432's rule: an assertion keyed to a hook its own build
// adds cannot be controlled, and its control will look like it worked - run against the old bundle the selector
// returns null, and a null reads as "the defect is absent". The verdict chip carries NO data-ct on main and this
// build does not give it one. The badge is therefore found by WHAT IT SAYS: the span inside rev-move-line whose
// text is one of the ten grade names, optionally behind its 1-2 character icon. 'Miss' is tested before
// 'Mistake' and by endsWith, so '?Mistake' cannot be read as a Miss - gate 33's own warning, earned.
//
// WHY THE BOOK PREFIX IS MEASURED AND NEVER ASSUMED. openingBookPlies reads the lesson library's lines, so a
// fixture's book length is a property of a table that can change under this gate. Pinning "the Opera Game has 4
// book plies" would make the gate go red the day a line is edited and would teach the next reader to loosen it.
// So every fixture REPORTS the prefix it measured (the two painted Book counts) and the clauses are asserted
// whatever it is. The anti-vacuity guard is separate and explicit: assertion Z requires that across the run at
// least one fixture measured a prefix of ZERO and at least one measured a prefix ABOVE zero, so a green can
// never mean "the book path was never entered". That is the #405 frozen-denominator lesson applied to a fixture
// set rather than to a count.
//
// FIXTURES, and the first is the negative control the case asks for:
//   NOBOOK   28 plies of single-step pawn moves from 1.a3 a6. Measured: no line in the library starts with a3,
//            so the prefix is 0 and BOTH clauses must be green here even on the broken bundle - which is what
//            proves this gate measures the book reassignment and not merely that something is red everywhere.
//   OPERA    the Opera Game, the fixture the defect was measured on at #422.
//   EVANS    19 plies of the Evans Gambit main line plus 3, so the prefix is long and spans both sides heavily.
//
// NEGATIVE CONTROL, RUN THIS BUILD: CT_APP=<main's app.js> on the same gate. Expected RED on OPERA and EVANS
// (clause (a) disagrees and the Book row's click leaves the view on the summary) and GREEN on NOBOOK.
'use strict';
const path=require('path');
const L=require('../lib');
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */

const LBL=[...L.GRADES];
// TC-R75 [#547 item (84)]: THE COLOUR THE CLASSIFIER PAINTS EACH GRADE, read from chess.jsx's CLASSIFIER source - CLS_BANDS for the
// five band grades and the {label:'X',c:'#..'} literals classify writes for the other five - NOT from the summary's own list,
// which is the copy under test. A grade the source does not resolve is reported, never credited.
const CLASSIFIER_COL=(()=>{const out={};try{const src=require('fs').readFileSync(process.env.CT_SRC||require('path').join(__dirname,'..','..','chess.jsx'),'utf8');
  const cb=/const CLS_BANDS=\[(.*?)\];/.exec(src);if(cb){const re=/\[[\d.]+,'([A-Za-z]+)','(#[0-9a-f]{6})'/g;let m;while((m=re.exec(cb[1])))out[m[1]]=m[2];}
  const re2=/\{label:'([A-Za-z]+)',c:'(#[0-9a-f]{6})',i:'[^']*'\}/g;let m2;while((m2=re2.exec(src)))if(!out[m2[1]])out[m2[1]]=m2[2];}catch(e){}return out;})();
const hexRgb=(h)=>'rgb('+parseInt(h.slice(1,3),16)+', '+parseInt(h.slice(3,5),16)+', '+parseInt(h.slice(5,7),16)+')';
// each grade's DOT in the summary key, found by STRUCTURE (the 9px round span beside the label text), not by a hook this build added
const DOTS=(labels)=>{const s=document.querySelector('[data-ct="rev-summary"]');const out={};if(!s)return out;
  for(const sp of s.querySelectorAll('span')){const d=sp.firstElementChild;if(!d||d.tagName!=='SPAN')continue;const t=(sp.textContent||'').trim();
    if(labels.indexOf(t)<0||out[t])continue;const r=d.getBoundingClientRect();if(Math.round(r.width)!==9||Math.round(r.height)!==9)continue;out[t]=getComputedStyle(d).backgroundColor;}
  return out;};

// Two elements paint the same grade colour at different alphas ('...22' behind the chip, solid on the badge), so
// compare the HUE and not the string: normalise each rgb/rgba to its colour ratios.
// #554 item 119: the move strip and the chip's WORD paint two grades in a lighter ink of the same family (GRADE_INK in chess.jsx:
// Great #5d93e8 -> #93b9f3, Forced #9aa6b2 -> #b4bec8), because the grade colour itself read under 4.5:1 as text. The chip's
// BACKGROUND keeps the grade colour, so the strip is compared with the ink the app derives FROM that colour, read from chess.jsx.
const GRADE_INK_MAP=(()=>{const out=[];try{const src=require('fs').readFileSync(process.env.CT_SRC||require('path').join(__dirname,'..','..','chess.jsx'),'utf8');
  const m=/const GRADE_INK=\(c\)=>\(\{([^}]*)\}\)/.exec(src);if(!m)return out;
  const hx=(h)=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  for(const k of m[1].matchAll(/'(#[0-9a-f]{6})':'(#[0-9a-f]{6})'/gi))out.push({from:hx(k[1]),to:hx(k[2])});}catch(e){}return out;})();
function inkOf(chip){const v=(String(chip).match(/[\d.]+/g)||[]).slice(0,3).map(Number);
  const hit=GRADE_INK_MAP.find(e=>e.from.every((c,i)=>Math.abs(c-v[i])<1.5));return hit?'rgb('+hit.to.join(', ')+')':chip;}
function sameHue(a,b){
  const p=(x)=>{const m=String(x).match(/[\d.]+/g);if(!m)return null;const v=m.slice(0,3).map(Number);const s=v[0]+v[1]+v[2];return s?v.map(c=>c/s):null;};
  const A=p(a),B=p(b); if(!A||!B)return true;          // unreadable: not a finding, say nothing
  return Math.abs(A[0]-B[0])<0.06&&Math.abs(A[1]-B[1])<0.06&&Math.abs(A[2]-B[2])<0.06;
}

const FIX={
  // THE FIRST TWO FIXTURES OF THIS GATE WERE ILLEGAL AND THE GATE ACCOMMODATED THEM INSTEAD OF REJECTING THEM.
  // Found by #464's antagonist A at the diff door and then MEASURED here by loading all four in the app and
  // comparing the PGN's ply count against what the app reviewed:
  //   the old NOBOOK (1.a3 a6 2.b3 b6 ... 11.Nf3) carries 28 plies and the app reviewed 20, because 6.f3 puts a
  //     PAWN on f3 and 11.Nf3 then asks a knight for the same square;
  //   the old EVANS (... 10.Ba3 Be6 11.Re1 O-O) carries 22 and the app reviewed 21, because 10.Ba3 covers f8 and
  //     Black's king may not castle through it.
  // loadSANs truncates at the first illegal move, so the gate's walk simply ran out of plies early - and the
  // first version of this gate read that as "the review covers fewer plies than some PGNs carry", which was a
  // FIXTURE DEFECT misdiagnosed as an app property. Both replacements below are measured LOADED WHOLE, and
  // assertion A0 now makes any future truncation RED instead of absorbing it.
  NOBOOK:'[Event "No book"] [White "A"] [Black "B"] [WhiteElo "1500"] [BlackElo "1500"] [Result "*"] 1. a3 d5 2. d4 Nf6 3. Nf3 e6 4. e3 Be7 5. Bd3 O-O 6. O-O c5 7. c3 Nc6 8. Nbd2 b6 9. Qe2 Bb7 10. e4 dxe4 11. Nxe4 Nxe4 12. Bxe4 Qd7 13. Bf4 Rad8 14. Rad1 cxd4 *',
  OPERA:'[Event "Opera Game"] [White "Morphy"] [Black "Duke Karl / Count Isouard"] [WhiteElo "2600"] [BlackElo "1800"] [Result "1-0"] 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0',
  // ALLBOOK is the opening library's OWN Evans Gambit line, every ply of it and nothing after, so its legality is
  // guaranteed by the app's own data and the book prefix covers EVERY reviewed ply - the state antagonist A named
  // as untested and the one where "the count equals the moves" is most easily satisfied by accident.
  // SCHOLAR [#549 item (1)] is the library's own Scholar's Mate line, whole: 3...Nf6 is a BOOK ply that allows mate in one, so
  // its raw grade is one the move strip colours while its badge reads Book. It is the only fixture here whose book prefix
  // holds a ply the strip would paint, so it is what lets A6's move-strip half fail (the other four never put one on it).
  SCHOLAR:'[Event "Scholar book line"] [White "A"] [Black "B"] [WhiteElo "1200"] [BlackElo "1200"] [Result "1-0"] 1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0',
  ALLBOOK:'[Event "Evans, book only"] [White "A"] [Black "B"] [WhiteElo "1800"] [BlackElo "1800"] [Result "*"] 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. d4 exd4 7. O-O Nge7 8. cxd4 d5 9. exd5 Nxd5 10. Ba3 *',
};

// THE BOOK PREFIX, COMPUTED INDEPENDENTLY OF THE APP. The first version of this gate read the prefix off the
// painted Book counts - the output under test - so it asserted only that the consumers agreed with each other.
// Antagonist A's ground 3: deleting the Brilliant/Great exemption, or marking only ply 0 as Book, kept all 39
// assertions green. This is CLAUDE.md's "the check and the thing being checked were the same object" pointed at
// the prefix. So the prefix is now derived HERE, by this file's own longest-prefix match over the same opening
// library the app reads, and the painted Book total is checked against it.
// Loaded ONCE, at module scope. The first draft of this did the require INSIDE expectedPrefix, and require()
// caches: only the first call populated the library and every later call read an empty object and returned 0.
// It went unnoticed for one run because the FIRST fixture is the zero-book control, whose correct answer is also
// 0 - the broken oracle agreed with the right answer exactly once and then lied three times. Z2, the
// anti-vacuity guard, is what went red and caught it, which is the only reason this is a comment and not a
// shipped vacuous assertion.
// WHY THE LESSON LIBRARY IS REACHED FROM __dirname AND NOT BY AN ABSOLUTE PATH. These two lines read
// require('/home/user/chess-trainer/lessons.js') until 2026-10-08. That path exists in exactly ONE container -
// the build lane's, where HOME is /home/user and prompts/build-run STEP 0d clones to ~/chess-trainer - so on
// every other container node threw MODULE_NOT_FOUND at module scope, before one assertion ran, this section
// exited 1 with ZERO FAIL lines, and gates.sh correctly refused to emit GATES GREEN for the whole 56-section
// suite. The nightly fire of 2026-10-07T05:50Z burned 86 minutes to discover it (jobs/gate-19-requires-an-
// absolute-path-that-exists-only-in-the-build-lanes-container-2026-10-07). __dirname is gates/regress, so
// ../.. is the repository root on every container, which is how the other 53 gates already reach their
// harness (require('../lib')). THIS CHANGES WHICH FILE PATH RESOLVES AND NOT WHAT IS ASSERTED: the fixtures,
// the ten grade names, the two clauses and the anti-vacuity guard Z are untouched.
const LESSONS_JS=require('path').join(__dirname,'..','..','lessons.js');
const OPENING_LINES=(()=>{
  const g={};const prev=global.window;global.window=g;
  try{ delete require.cache[require.resolve(LESSONS_JS)]; }catch(e){}
  try{ require(LESSONS_JS); } finally { global.window=prev; }
  const OP=(g.CTLESSONS&&g.CTLESSONS.OPENINGS)||[];
  const out=[];
  for(const o of OP){ if(o.line)out.push(o.bookPlies>0?o.line.slice(0,o.bookPlies):o.line/* LS42, batch 18: as the app reads it, a lesson's line can go on past its book */); if(o.vars)for(const v of o.vars)if(v.line&&!v.noBook/* LS40, batch 18: such a side line is no book */)out.push(v.line); }
  return out;
})();

function expectedPrefix(pgn){
  const clean=(x)=>String(x).replace(/[!?]+$/,'').replace(/[+#]$/,'');
  const played=pgn.replace(/\[[^\]]*\]/g,' ').split(/\s+/)
    .filter(t=>t&&!/^\d+\.*$/.test(t)&&!/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t)).map(clean);
  let best=0;
  for(const line of OPENING_LINES){
    let k=0;const n=Math.min(line.length,played.length);
    while(k<n&&played[k]===clean(line[k]))k++;
    if(k>best)best=k;
  }
  return Math.min(best,24);
}
// #553, jobs/a-lesson-library-book-move-that-allows-mate-is-graded-book-and-praised-2026-11-19: THE BOOK ENDS AT A MOVE THAT LOSES THE GAME.
// The app cuts its Book prefix at the first ply its engine grades Mistake, Blunder or Miss (chess.jsx bookSound). This gate's oracle must
// not read the app's grades, so it cuts at the one such ply it can prove FROM THE BOARD ALONE: a move inside the prefix after which the
// opponent has a mate in one (legal-move enumeration through engine-extract's rules of chess, no engine, no grader). That is exactly the
// SCHOLAR case (3...Nf6 allows 4.Qxf7#, index 5); the other four fixtures have no such ply, so their oracle is the prefix as before.
const RULES=(()=>{try{return require('../engine-extract');}catch(e){return null;}})();
function mateInOneCut(pgn,prefix){
  if(!RULES||!prefix)return prefix;
  const sans=RULES.parsePGN(pgn);const res=RULES.loadSANs(sans);if(!res||!res.positions)return prefix;
  for(let i=0;i<prefix&&i+1<res.positions.length;i++){const p=res.positions[i+1];
    let m1=false;try{for(const mv of RULES.getLegal(p)){if(RULES.getStatus(RULES.makeMove(p,mv))==='checkmate'){m1=true;break;}}}catch(e){}
    if(m1)return i;}
  return prefix;
}


// the number of plies in a PGN, counted off the movetext, so the walk covers every one of them
function plyCount(pgn){
  const mt=pgn.replace(/\[[^\]]*\]/g,' ').replace(/\{[^}]*\}/g,' ');
  const toks=mt.split(/\s+/).filter(t=>t&&!/^\d+\.*$/.test(t)&&!/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t));
  return toks.length;
}

// The painted badge on the move screen for whatever ply is showing. Located by its TEXT, per #432.
const BADGE=(labels)=>{
  const row=document.querySelector('[data-ct="rev-move-line"]');
  if(!row)return {err:'no rev-move-line'};
  const spans=Array.prototype.slice.call(row.querySelectorAll('span'));
  for(const s of spans){
    const t=(s.textContent||'').replace(/\s+/g,'').trim();
    if(!t)continue;
    for(const l of labels){
      if(t===l)return {label:l,raw:t};
      if(t.length-l.length<=2&&t.length>l.length&&t.slice(-l.length)===l)return {label:l,raw:t};
    }
  }
  return {err:'no badge',txt:(row.innerText||'').replace(/\s+/g,' ').slice(0,120)};
};

// The move-number token the row paints for the ply it is showing ("12." or "12…"), so the WALK itself can be
// proved exact. Without this a click that fails to advance makes the gate read one ply twice and miss another,
// which redistributes the tally and reads EXACTLY like the defect under test. #416's rule: check the control
// moved the quantity the assertion reads.
const MOVENO=()=>{
  const row=document.querySelector('[data-ct="rev-move-line"]');
  if(!row)return null;
  const m=(row.innerText||'').match(/(\d+)\s*(\.|\u2026)/);
  return m?(m[1]+(m[2]==='.'?'w':'b')):null;
};

// the ten rows of the summary table: label -> per side {n, disabled}
const ROWS=(labels)=>{
  const s=document.querySelector('[data-ct="rev-summary"]');
  if(!s)return {err:'no rev-summary'};
  const out={};
  // Each row paints its label then exactly two buttons, White then Black. Find the row by its own text.
  const grids=Array.prototype.slice.call(s.querySelectorAll('div'));
  for(const l of labels){
    for(const g of grids){
      const btns=Array.prototype.slice.call(g.querySelectorAll('button'));
      if(btns.length!==2)continue;
      const first=(g.firstElementChild&&g.firstElementChild.textContent||'').replace(/\s+/g,'').trim();
      if(first!==l)continue;
      out[l]=btns.map(b=>({n:parseInt((b.textContent||'').trim(),10),disabled:!!b.disabled}));
      break;
    }
  }
  return out;
};

async function openReview(b,pgn){
  await b.open();
  await b.page.evaluate(()=>{try{localStorage.removeItem('ct_evalcache');}catch(e){}});
  await b.open();
  await b.tile('Review');
  await b.page.locator('textarea').first().fill(pgn);
  await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:200});
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});
  await b.settle(700);
}

async function backToSummary(b){
  const bk=b.page.locator('[data-ct="rev-back"]').first();
  if(await bk.count().catch(()=>0)){await bk.click({timeout:4000}).catch(()=>{});}
  else{await b.tapText(/^Summary$/,{wait:200}).catch(()=>{});}
  await b.settle(260);
  return await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-summary"]'));
}

async function runFixture(geo,name,pgn,acc){
  const tag=name+'-'+geo;
  const n=plyCount(pgn);
  /* #550 item (52): the opening book TABLE ships on (BOOK_TABLE_DEFAULT 1). This gate's Book oracle (bookExpected) is the LESSON-LINE
     prefix, computed independently of the app, and the table names positions no lesson does (NOBOOK's 1.a3 d5 reads Book 1 with it:
     measured red here on trial t10). So this gate seeds the table OFF and keeps its oracle honest; the table's own count is pinned
     game for game against chess.com by gate 87 (TC-R158, TC-R160, TC-R161), which is where the shipped default is checked. */
  const b=await L.launch({geo:L.geoKey(geo),name:'rgc-'+tag,store:{ct_pool:'3',ct_book_table:'0'}});
  await openReview(b,pgn);

  const rows=await b.page.evaluate(ROWS,LBL);
  const okRows=!rows.err&&LBL.every(l=>Array.isArray(rows[l]));
  L.say(okRows,tag+' A1 the summary paints all ten grade rows with two numbers each'+(rows.err?' ('+rows.err+')':''));
  if(!okRows){await b.close();return null;}
  // TC-R34 [#547 item (108)]: A SIDE WITH NO GRADED MOVE IS NOT SCORED. Graded plies per side = the summary's own non-Book rows; the
  // accuracy is read by STRUCTURE (the element before the 'Accuracy' / 'Not scored' label, White's column first), not by a new hook.
  {const acc=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-summary"]');if(!s)return null;
     const labs=[...s.querySelectorAll('div')].filter(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^(Accuracy|Not scored)$/.test((d.textContent||'').trim()));
     return labs.slice(0,2).map(l=>({label:(l.textContent||'').trim(),value:((l.previousElementSibling&&l.previousElementSibling.textContent)||'').trim()}));});
   const graded=[0,1].map(sd=>LBL.filter(l=>l!=='Book').reduce((n,l)=>n+((rows[l]&&rows[l][sd]&&rows[l][sd].n)||0),0));
   L.say(!!acc&&acc.length===2,tag+' TC-R34 PRECONDITION both sides\' accuracy blocks are found (graded plies w '+graded[0]+', b '+graded[1]+')',acc);
   if(acc&&acc.length===2)for(let sd=0;sd<2;sd++){const a=acc[sd],side=sd?'Black':'White';
     if(graded[sd]===0)L.say((a.value==='-'||a.value==='\u2014')&&a.label==='Not scored',tag+' TC-R34 '+side+' has NO graded move, and is shown as not scored ("'+a.value+'" / '+a.label+') - not the 99.5% an empty average used to print',a);
     else L.say(/^\d+(\.\d)?%$/.test(a.value)&&a.label==='Accuracy',tag+' TC-R34 '+side+' has '+graded[sd]+' graded moves and shows a number ('+a.value+')',a);}}
  {const dots=await b.page.evaluate(DOTS,LBL);const known=LBL.filter(l=>CLASSIFIER_COL[l]);
   L.say(known.length===LBL.length&&Object.keys(dots).length===LBL.length,tag+' TC-R75 DENOMINATOR the classifier source resolves a colour for all ten grades ('+known.length+') and the summary paints a dot for all ten ('+Object.keys(dots).length+')',{known:known.length,dots:Object.keys(dots).length});
   const bad=LBL.filter(l=>CLASSIFIER_COL[l]&&dots[l]&&dots[l]!==hexRgb(CLASSIFIER_COL[l])).map(l=>l+': summary '+dots[l]+' vs classifier '+hexRgb(CLASSIFIER_COL[l]));
   L.say(known.length===LBL.length&&Object.keys(dots).length===LBL.length&&bad.length===0,tag+' TC-R75 every grade\'s summary dot is the colour the classifier paints that grade - one ladder, not two copies'+(bad.length?' ('+bad.join('; ')+')':''),{bad});}

  const bookPainted=(rows.Book[0].n||0)+(rows.Book[1].n||0);
  const bookLine=expectedPrefix(pgn),bookExpected=mateInOneCut(pgn,bookLine);   // #553: the lesson prefix, cut at a move that allows mate in one
  L.say(Number.isInteger(bookPainted),tag+' A2 painted Book total = '+bookPainted+' (w '+rows.Book[0].n+' b '+rows.Book[1].n+'); this gate computes the prefix INDEPENDENTLY as '+bookExpected+(bookExpected!==bookLine?' (the lesson line runs '+bookLine+' plies; the book ends at the move that allows mate in one)':'')+', over '+n+' PGN plies');
  acc.prefixes.push({tag,bookPainted,bookExpected});

  // ---- clause (b) FIRST, while the summary is the live view ----
  let bTested=0,bBad=[];
  for(const l of LBL){
    for(let sd=0;sd<2;sd++){
      const r=rows[l][sd];
      if(!(r.n>0)||r.disabled)continue;
      const back=await backToSummary(b);
      if(!back){bBad.push(l+'/'+(sd?'b':'w')+': could not return to the summary');continue;}
      // locate the button the same way a reader does: the row whose own first cell says this label, then its
      // White or Black button. No index arithmetic over a flat button list, which would silently follow a
      // row-order change rather than go red on it.
      const clicked=await b.page.evaluate(({l,sd})=>{
        const s=document.querySelector('[data-ct="rev-summary"]');if(!s)return false;
        const grids=Array.prototype.slice.call(s.querySelectorAll('div'));
        for(const g of grids){
          const bs=Array.prototype.slice.call(g.querySelectorAll('button'));
          if(bs.length!==2)continue;
          const first=(g.firstElementChild&&g.firstElementChild.textContent||'').replace(/\s+/g,'').trim();
          if(first!==l)continue;
          bs[sd].click();return true;
        }
        return false;
      },{l,sd});
      if(!clicked){bBad.push(l+'/'+(sd?'b':'w')+': row button not found');continue;}
      await b.settle(420);
      bTested++;
      const left=await b.page.evaluate(()=>!document.querySelector('[data-ct="rev-summary"]'));
      if(!left){bBad.push(l+'/'+(sd?'b':'w')+' n='+r.n+': the click left the view on the summary (dead control)');continue;}
      await gsOpen(require('../drive/review'),b);   /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19) */
      const bg=await b.page.evaluate(BADGE,LBL);
      if(bg.label!==l)bBad.push(l+'/'+(sd?'b':'w')+' n='+r.n+': landed on a ply badged '+(bg.label||('['+(bg.err||'?')+' '+(bg.txt||'')+']')));
    }
  }
  L.say(bTested>0,tag+' B0 at least one enabled grade row was actually clicked (clicked '+bTested+')');
  L.say(bBad.length===0,tag+' B1 clause (b): every enabled grade row navigates to a ply badged with its own label'+(bBad.length?' -- '+bBad.join(' | '):''));

  // ---- clause (a): walk every ply and tally the PAINTED badges ----
  await backToSummary(b);
  await b.tapText(/^Start review/,{wait:900}).catch(()=>{});
  await require('../drive/review').navTap(b,'First move').catch(()=>{});   /* #550 a21: in the more sheet in the streamlined review */
  await b.settle(380);
  // THE WALK LENGTH IS MEASURED, NOT TAKEN FROM THE PGN, AND THE FIRST VERSION OF THIS GATE GOT THAT WRONG IN A
  // WAY THAT LOOKED EXACTLY LIKE THE DEFECT. It stepped Next the PGN's own ply count times. The review covers
  // FEWER plies than some PGNs carry (measured this build: 20 of NOBOOK's 28 and 21 of EVANS's 22), so the last
  // click did nothing, the row went on showing the final ply, and the gate read that one badge eight more times.
  // Excellent/w read 2 on the summary against 6 "badged" - a 4-apart disagreement with real numbers, on the
  // ZERO-BOOK fixture where the code under test cannot have any effect. Believing it would have filed the app
  // for a fault in the gate's own stepping. So: step until the painted move number STOPS CHANGING, count the
  // plies actually visited, and refuse to tally a ply twice.
  const tally={};for(const l of LBL)tally[l]=[0,0];
  const missing=[],dup=[],byPly=[],colourBad=[];
  const seen=Object.create(null);
  let visited=0,last=null,forced=0;const sheetSteps=[];
  for(let i=1;i<=n+2;i++){
    const mvBefore=await b.page.evaluate(MOVENO);
    if(!(await b.page.locator('[aria-label="Next move"]').first().isDisabled().catch(()=>false)))/* batch 18 RV61: switched off at the end - a click would wait for it */ await b.page.locator('[aria-label="Next move"]').first().click({timeout:6000}).catch(()=>{});
    sheetSteps.push(await gsOpen(require('../drive/review'),b));   /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19); it stays up once open, none at ply 0 */
    await b.page.waitForTimeout(150);
    let mv=await b.page.evaluate(MOVENO);
    if(mv===mvBefore){await b.page.waitForTimeout(320);mv=await b.page.evaluate(MOVENO);}
    if(mv===null||mv===mvBefore)break;          // the review has no further ply: the walk is over
    if(seen[mv]){dup.push('the row showed '+mv+' twice');break;}
    seen[mv]=1;last=mv;visited++;
    const bg=await b.page.evaluate(BADGE,[...LBL,'Forced']);   // #550 item (20): a forced move's badge reads Forced
    const sd=/w$/.test(mv)?0:1;                 // the side comes from the PAINTED move number, not from a counter
    if(bg.label==='Forced'){forced++;}
    else if(bg.label&&tally[bg.label])tally[bg.label][sd]++;
    else missing.push(mv+': '+(bg.err||'?')+' '+(bg.txt||''));
    byPly.push({ply:visited,label:bg.label});
    // GROUND 1 and GROUND 2 of #464's antagonist A, pinned here so they cannot come back: every element that
    // paints this ply's GRADE COLOUR must paint the SAME one. Before the fix the chip went Book grey while the
    // board badge on the destination square stayed Best green and the "play it out" button beside the chip
    // stayed Best green with it. Colour is the right instrument because colour is exactly what disagreed.
    const cols=await b.page.evaluate((L)=>{   /* #549 item (1): the grade list is passed in from LBL (L.GRADES), not re-typed in the page */
      const pick=(el)=>el?getComputedStyle(el).backgroundColor:null;
      const row=document.querySelector('[data-ct="rev-move-line"]');
      let chip=null;
      if(row){
        for(const sp of row.querySelectorAll('span')){const t=(sp.textContent||'').replace(/\s+/g,'').trim();
          for(const l of L){if(t===l||(t.length>l.length&&t.length-l.length<=2&&t.slice(-l.length)===l)){chip=sp;break;}}
          if(chip)break;}}
      // #549 item (1), folded job: the MOVE STRIP's current ply, found by structure (the bold span in [data-mstrip]), not by a hook
      let strip=null;const ms=document.querySelector('[data-mstrip]');
      if(ms)for(const sp of ms.querySelectorAll('span')){const cs=getComputedStyle(sp);if(cs.fontWeight==='700'&&(typeof __ctLeaf==='function'?__ctLeaf(sp):sp.children.length===0)){strip={color:cs.color,bg:cs.backgroundColor,txt:(sp.textContent||'').trim()};break;}}
      return {chip:pick(chip), badge:pick(document.querySelector('[data-ct="rev-badge"]')), playout:pick(document.querySelector('[data-ct="rev-playout"]')), strip};
    },LBL);
    if(cols.chip){
      if(cols.badge&&!sameHue(cols.chip,cols.badge))colourBad.push(mv+' '+bg.label+': chip '+cols.chip+' vs board badge '+cols.badge);
      if(cols.playout&&!sameHue(cols.chip,cols.playout))colourBad.push(mv+' '+bg.label+': chip '+cols.chip+' vs play-it-out button '+cols.playout);
      // THE MOVE STRIP [#549 item (1)]: it colours only the six notable grades and paints every other ply with the neutral
      // current-ply wash rgba(255,216,77,.2) (.28 until #554 item 119). So it is painted iff the BADGE's grade is notable, and when painted its ink
      // is the chip's hue. A book ply whose raw grade is Inaccuracy painted orange beside a grey Book chip is the defect.
      const NOTABLE=['Brilliant','Great','Miss','Inaccuracy','Mistake','Blunder'];
      if(!cols.strip)colourBad.push(mv+' '+bg.label+': the move strip has no current ply this gate can read');
      else{const neutral=/^rgba\(255, 216, 77, 0\.2\)$/.test(cols.strip.bg);   /* #554 item 119: the neutral wash is .2 (it was .28, where Black's light-blue move read 4.02:1 on it) */const want=NOTABLE.indexOf(bg.label)>=0;
        if(want===neutral)colourBad.push(mv+' '+bg.label+': move strip '+(neutral?'unpainted':'painted '+cols.strip.color)+' ('+cols.strip.txt+') for a '+(want?'notable':'non-notable')+' grade');
        else if(want&&!sameHue(inkOf(cols.chip),cols.strip.color))colourBad.push(mv+' '+bg.label+': chip '+cols.chip+' vs move strip '+cols.strip.color);}
    }
  }
  L.say(sheetSteps.length>0&&sheetSteps.every(x=>x!==false),tag+' A3 PRECONDITION the grade sheet holding the badge opened at every step where q19 C draws it there ('+sheetSteps.filter(x=>x===true).length+' of '+sheetSteps.length+' open)',{sheetSteps});
  L.say(missing.length===0,tag+' A3 every one of the '+visited+' reviewed plies paints a badge this gate can read'+(missing.length?' -- '+missing.slice(0,3).join(' | '):''));
  L.say(dup.length===0&&visited>0,tag+' A3b THE WALK IS EXACT: '+visited+' distinct plies visited, none twice, last '+last+' (the PGN carries '+n+')'+(dup.length?' -- '+dup.join(' | '):''));
  // The summary must account for every reviewed ply exactly once. This is what makes A4 a real comparison
  // rather than two tallies over different populations - the trap the first version fell into.
  const sumAll=LBL.reduce((t,l)=>t+(rows[l][0].n||0)+(rows[l][1].n||0),0);
  // #550 item (20): chess.com leaves FORCED moves out of its ten totals, and so does the summary, so the twenty counts account for every
  // reviewed ply that is not Forced.
  L.say(sumAll+forced===visited,tag+' A3c the summary accounts for every reviewed ply exactly once: its twenty counts sum to '+sumAll+', plus '+forced+' Forced, against '+visited+' plies walked');
  // A0: THE FIXTURE LOADED WHOLE. Without this the gate absorbs an illegal PGN - loadSANs truncates at the first
  // illegal move and the walk just ends early, which is how two illegal fixtures went green here.
  L.say(visited===n,tag+' A0 the PGN loaded WHOLE: the app reviewed '+visited+' plies and the PGN carries '+n+(visited===n?'':' -- TRUNCATED, so this fixture contains an illegal move and proves nothing'));
  // A2b: the painted Book total against the INDEPENDENT prefix, net of the Brilliant/Great exemption, counted
  // from the badges actually painted inside the prefix. This is what makes A2 an assertion rather than a reading.
  const exempt=byPly.filter(x=>x.ply<=bookExpected&&(x.label==='Brilliant'||x.label==='Great')).length;
  L.say(bookPainted===bookExpected-exempt,tag+' A2b the painted Book total '+bookPainted+' equals the independently computed prefix '+bookExpected+' minus '+exempt+' Brilliant/Great plies inside it');
  L.say(colourBad.length===0,tag+' A6 every element painting this ply grade colour agrees - chip, board badge and play-it-out button'+(colourBad.length?' -- '+colourBad.slice(0,4).join(' | '):''));
  // A7 [#550 item (5), jobs/grade-ladder-has-five-independent-copies, the folded job's eval-graph half]: the EVAL GRAPH's grade dots
  // paint the grade the badge shows, so a BOOK ply carries no grade dot (Brilliant and Great exempt, as effCls has them). SCHOLAR only:
  // its 3...Nf6 is a book ply whose raw grade is a Blunder, the one fixture that puts a raw grade inside the prefix. The dot's ply is
  // read off its x (the graph spaces n points over its width), and the graph is asserted present first.
  if(/SCHOLAR/.test(tag)){
    /* #550 a21: on the streamlined review the graph is on screen only where the slack above the toolbar holds it (not at kunal761);
       otherwise it is read from the more sheet, which draws the same EvalGraph - the dots are the component's, wherever it is drawn. */
    const readG=()=>b.page.evaluate(()=>{const pick=(el)=>el&&[...el.querySelectorAll('svg')].find(x=>x.querySelector('circle')&&x.getBoundingClientRect().width>60);const sv=pick(document.querySelector('[data-ct="rev-graph-top"]'))||pick(document.querySelector('[data-ct="rev-graph-band"]'))||pick(document.querySelector('[data-ct="rev-sheet"]'));   /* #555 B2 (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): on a tall phone the graph is drawn under the top row (rev-graph-top) - read there first; the sheet's copy is laid out narrower than its width attribute, so its x does not give the ply */if(!sv)return null;   /* the band's marker is there even when it draws nothing */
      const w=parseFloat(sv.getAttribute('width'))||sv.getBoundingClientRect().width;
      /* readability check A11Y-10, Kunal's pick 12 Nov: a grade mark is now a shape per grade inside <g data-ct="eval-graph-dot" data-grade>, so the
         dot is read by its GRADE and its hit circle's cx; a bundle from before that (filled circles with the .5 stroke) is still read the old way. */
      /* #550 #432 sweep, round 2 (jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29): A7 is an ABSENCE
         line ("no dot paints a raw grade on a book ply") and it read the marks ONLY through eval-graph-dot / eval-graph-hit, hooks its own
         build added - so on a control that renamed them and let 3...Nf6 carry its raw Blunder ring, `marks` came back empty, the old-circle
         fallback (stroke .5) matched nothing, and A7 PASSED over the defect. The marks are now ALSO read by what they are, independently
         of any hook: (1) every button in the graph NAMED "<Grade>, move N (White|Black)" - the ply comes from the name, not from x; and
         (2) every shape painted in one of the four raw-grade colours, its ply read off its own bounding box. The hook route and the
         pre-A11Y circle route stay as fallbacks, so an older bundle is still read. */
      const RAWC=['#ec5c4e','#f08a5d','#f0a24e','#f0cf5e'];
      const byName=[...sv.querySelectorAll('[role="button"][aria-label]')].map(g=>{const m=(g.getAttribute('aria-label')||'').match(/^(\w+), move (\d+) \((White|Black)\)$/);return m?{grade:m[1],i:(+m[2]-1)*2+(m[3]==='Black'?1:0),by:'name'}:null;}).filter(Boolean);
      const byInk=[...sv.querySelectorAll('circle,path,rect,g')].map(e=>{const f=(e.getAttribute('fill')||'').toLowerCase(),k=(e.getAttribute('stroke')||'').toLowerCase();const c=RAWC.indexOf(f)>=0?f:(RAWC.indexOf(k)>=0?k:null);if(!c)return null;let bb=null;try{bb=e.getBBox();}catch(x){}return bb?{cx:bb.x+bb.width/2,fill:c,by:'ink'}:null;}).filter(Boolean);
      const marks=[...sv.querySelectorAll('[data-ct="eval-graph-dot"]')];
      const hooked=marks.length?marks.map(g=>{const h=g.querySelector('[data-ct="eval-graph-hit"]');return {cx:parseFloat(h.getAttribute('cx')),grade:g.getAttribute('data-grade'),by:'hook'};})
        :[...sv.querySelectorAll('circle')].filter(c=>!/^none$/i.test(c.getAttribute('fill')||'')&&c.getAttribute('stroke')==='rgba(0,0,0,.5)').map(c=>({cx:parseFloat(c.getAttribute('cx')),fill:c.getAttribute('fill'),by:'circle'}));
      return {w,dots:[...byName,...byInk,...hooked]};});
    let g=await readG();let viaSheet=false;if(!g){try{await b.tapCt('rev-more',500);g=await readG();viaSheet=true;await b.page.mouse.click(8,120);await b.settle(400);}catch(e){}}
    L.say(!!g,tag+' A7 the eval graph is on the move screen or in its more sheet (the denominator for the dot check)'+(viaSheet?' - read from the sheet':''),g?{w:g.w,dots:g.dots.length,viaSheet}:null);
    if(g){const RAW=['#ec5c4e','#f08a5d','#f0a24e','#f0cf5e'];/* Blunder, Miss, Mistake, Inaccuracy: the grade dots a book ply must not carry; Brilliant and Great are exempt and the yellow current-ply marker is not a grade */const inBook=g.dots.map(d=>({...d,i:d.i!=null?d.i:Math.round(d.cx/(g.w||1)*((n-1)||1))})).filter(d=>d.i<bookExpected&&(RAW.indexOf(d.fill)>=0||['Blunder','Miss','Mistake','Inaccuracy'].indexOf(d.grade)>=0));
      L.say(inBook.length===0,tag+' A7 no eval-graph dot paints a raw grade on a book ply (the badge says Book there)',{bookExpected,inBook});
      /* #553: and the move that ENDS the book (3...Nf6, index 5, which allows mate in one) carries its Blunder dot - the graph marks it as the badge grades it */
      const atCut=g.dots.map(d=>({...d,i:d.i!=null?d.i:Math.round(d.cx/(g.w||1)*((n-1)||1))})).filter(d=>d.i===bookExpected&&(d.fill==='#ec5c4e'||d.grade==='Blunder'));
      L.say(bookExpected<bookLine&&atCut.length>0,tag+' TC-R270 A7d the eval graph marks the book-ending move (index '+bookExpected+', 3...Nf6, mate in one against it) as a Blunder ('+atCut.length+' mark(s))',{atCut});}
  }
  const dis=[];
  for(const l of LBL)for(let sd=0;sd<2;sd++){
    if(rows[l][sd].n!==tally[l][sd])dis.push(l+'/'+(sd?'b':'w')+': summary says '+rows[l][sd].n+', the moves badge '+tally[l][sd]);
  }
  L.say(dis.length===0,tag+' A4 clause (a): all 20 grade counts equal the badges the move screen paints'+(dis.length?' -- '+dis.join(' | '):''));
  acc.checked.push({tag,bookPainted,bookExpected,clauseA:dis.length===0,clauseB:bBad.length===0,plies:n,visited});
  const errs=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  L.say(errs.length===0,tag+' A5 no page errors during the walk'+(errs.length?' -- '+errs.slice(0,2).join(' | '):''));
  await b.close();
  return {bookPainted,bookExpected};
}

// #548 item (103), jobs/classic-review-overflows-and-no-gate-can-see-it-2026-09-28: THE CLASSIC REVIEW LAYOUT IS RETIRED (Kunal's pick
// (3) on questions/B8-LAYOUT), so the classic verdict chip this block used to drive (#464's antagonist A, ground 4) no longer exists.
// What is asserted instead is the retirement itself, on the profile most likely to reach the old screen: one that STORED
// ct_revCompact='0' (an install that once chose Classic) with the #339 migration already seen. It must come up COMPACT, and the
// review sheet must not offer a way back. The sheet row is found by its text, not by any hook this build adds (#432).
async function classicRun(acc){
  const tag='OPERA-classic-retired';
  const b=await L.launch({geo:'kunal730',name:'rgc-'+tag,store:{ct_pool:'3',ct_revCompact:'0',ct_revmig339:'1'}});
  await openReview(b,FIX.OPERA);
  const compact=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"]'));
  L.say(compact,tag+' TC-R100 C1 a profile that stored ct_revCompact=0 now opens the COMPACT review - [data-ct="rev-compact"] is rendered, so the retired classic screen is unreachable');
  // openReview lands on the SUMMARY, which carries no \u22ef control; the sheet lives on the move screen, so step into it first.
  await b.tapText(/^Start review/,{wait:900}).catch(()=>{});await b.settle(600);
  const opened=await b.tapCt('rev-more',500).then(()=>b.page.locator('[data-ct="rev-sheet"]').waitFor({state:'visible',timeout:5000})).then(()=>true).catch(()=>false);await b.settle(400);
  const sheet=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-sheet"]');if(!s)return null;
    return [...s.querySelectorAll('button')].map(x=>(x.innerText||'').replace(/\s+/g,' ').trim()).filter(Boolean);});
  L.say(opened&&!!sheet&&sheet.length>=4,tag+' C2 PRECONDITION the review sheet opened and lists its rows ('+(sheet?sheet.length:0)+')',{rows:sheet});
  L.say(!!sheet&&sheet.length>=4&&!sheet.some(t=>/classic/i.test(t)),tag+' TC-R100 C3 the review sheet offers no "Classic review layout" row - there is no way back to the retired layout',{rows:sheet});
  const errs=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  L.say(errs.length===0,tag+' C6 no page errors on the retired-classic profile'+(errs.length?' -- '+errs.slice(0,2).join(' | '):''));
  acc.classic=compact;
  await b.close();
}

// A7c [#550 helper app A, jobs/grade-ladder-has-five-independent-copies - its last raw-grade painter]: the BOTTOM PLAYER BAR's own small eval
// graph (svg[data-ct="eval-graph"] inside pbar-bottom; drawn where the review is upright but not the phone streamlined view - a window
// 600+ wide and taller than wide, here 600x960: RE-KEYED from 700x1000 at #557 LY37 (B20, B35), which counts as an upright iPad now and has the phone's Review; the bar draws its graph
// only where a page is 600 or more wide, 1.6 or more times as tall, and has under 40 points between that bar and the buttons: 600x960, and no longer 620x995) marked Blunder and Brilliant by the RAW grade, so on SCHOLAR its book ply 3...Nf6 (index
// 5, raw grade Blunder, badge Book) carried a red Blunder line. It reads effLabel now. The ply of a mark comes off its x (n points over
// the graph's width, the app's own xs()); a mark is found by its ink (#ec5c4e), not by any hook.
async function barGraphRun(){
  const tag='SCHOLAR-600x960';
  const b=await L.launch({geo:L.geoKey({w:600,h:960,safe:'',label:'600x960'}),name:'rgc-bar-graph',store:{ct_pool:'3'}});
  await openReview(b,FIX.SCHOLAR);
  await b.tapText(/^Start review/,{wait:900}).catch(()=>{});await b.settle(900);
  const g=await b.page.evaluate(()=>{const bar=document.querySelector('[data-ct="pbar-bottom"]');const sv=bar&&bar.querySelector('svg[data-ct="eval-graph"]');if(!sv)return null;
    const w=parseFloat(sv.getAttribute('width'));const lines=[...sv.querySelectorAll('line')].map(l=>({x:parseFloat(l.getAttribute('x1')),k:(l.getAttribute('stroke')||'').toLowerCase()}));
    return {w,lines,path:!!sv.querySelector('path')};});
  const n=7;   // 1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7#
  L.say(!!g&&g.path&&g.w>=90,tag+' A7c PRECONDITION the bottom player bar draws its own eval graph ('+(g?g.w+' wide':'absent')+')',g&&{w:g.w,lines:g.lines.length});
  /* #553, jobs/a-lesson-library-book-move-that-allows-mate-is-graded-book-and-praised-2026-11-19: 3...Nf6 (index 5) allows 4.Qxf7#, so it is
     no longer Book - the book ends there and its badge reads Blunder. So the bar graph marks no Blunder on plies 0..4 (the book) and DOES
     mark one on index 5 (it was pinned the other way, as Book, until #553). */
  if(g){const red=g.lines.filter(l=>l.k==='#ec5c4e').map(l=>({...l,i:Math.round((l.x-1)/((g.w-2)||1)*(n-1))}));const inBook=red.filter(l=>l.i<5),at5=red.filter(l=>l.i===5);
    L.say(inBook.length===0,tag+' A7c the bar graph marks no Blunder on a book ply - plies 0..4 are Book on their badges ('+red.length+' Blunder mark(s): '+JSON.stringify(red)+')',{red});
    L.say(at5.length===1,tag+' TC-R270 A7e the bar graph marks 3...Nf6 (index 5, which allows mate in one) as the Blunder its badge now reads - the book ends there ('+at5.length+' mark(s) at index 5)',{red});}
  const errs=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  L.say(errs.length===0,tag+' A7c no page errors'+(errs.length?' -- '+errs.slice(0,2).join(' | '):''));
  await b.close();
}

L.run(async()=>{
  const acc={prefixes:[],checked:[]};
  if(process.env.CT_19_BAR_ONLY){await barGraphRun();return;}   // CT_19_BAR_ONLY=1 runs A7c alone (a control run, not the gate)
  // 375x730 is the column (superseded by R19's 375x761) where the defect was measured; 320x568 is the narrow column, run on the
  // long-book fixture because that is the one whose Book row is largest and whose rows are most crowded.
  await runFixture('kunal730','NOBOOK', FIX.NOBOOK, acc);
  await runFixture('kunal730','OPERA',  FIX.OPERA,  acc);
  await runFixture('kunal730','ALLBOOK',FIX.ALLBOOK,acc);
  await runFixture('se',      'ALLBOOK',FIX.ALLBOOK,acc);
  // #549 item (1): Kunal's phone, the book ply the move strip used to paint. Its own accumulator, so Z1..Z3 keep reading the
  // four runs they were written for; A6's line text is unchanged too (its colourBad now also carries the move strip, see the
  // walk), which keeps this gate's earlier control records judgeable. SCHOLAR's own A0..A6 are its completion evidence.
  await runFixture('kunal761','SCHOLAR',FIX.SCHOLAR,{prefixes:[],checked:[]});
  await classicRun(acc);
  await barGraphRun();

  // THE ANTI-VACUITY GUARD. A green here must mean the book path was entered AND the no-book path was entered.
  const zero=acc.prefixes.filter(p=>p.bookExpected===0);
  const some=acc.prefixes.filter(p=>p.bookExpected>0);
  L.say(zero.length>0,'Z1 at least one fixture measured a book prefix of ZERO (the control half) -- '+JSON.stringify(zero));
  L.say(some.length>0,'Z2 at least one fixture measured a book prefix ABOVE zero (the half the defect lives in) -- '+JSON.stringify(some));
  L.say(acc.checked.length===4,'Z3 all four fixture runs completed and were asserted over (got '+acc.checked.length+')');
  L.done();
});
// SELECTOR-OPENED: eval-graph-dot control=aaec56b round 2: the marks read by accessible name and by ink; c1 renamed both hooks and kept a raw grade on a book ply, A7 red
// SELECTOR-OPENED: eval-graph-hit control=aaec56b round 2: same c1 control as the dot
// SELECTOR-OPENED: rev-graph-top reading=fallback B6 batch 17: the graph is read under this hook, then rev-graph-band, then the More sheet
