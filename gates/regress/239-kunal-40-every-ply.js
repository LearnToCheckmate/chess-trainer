'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761) and the shorter-phone column (kunal, 375x679): it walks every ply of his 40 games, and its assertions read the grades and words, which the screen size does not change.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: every ply of all 40 games of his corpus (gates/fixtures/kunal/kunal-40.pgn, 2405 plies) in node, against their recorded
//   engine output (39 recorded; game 29 never finishes its review and is listed as unrecorded).
//   NEVER VISITS: the screen (no browser - what is painted is other gates' job), a live engine pass, positions off the game line (the
//   analysis board, a best line played out), any game not his.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: the engine output for the forty games is recorded and seeded, so no search decides what it asserts.
// gates/regress/239-kunal-40-every-ply.js - THE REVIEW'S CONTENT HOLDS ON EVERY PLY OF FORTY OF HIS OWN GAMES. US-R246 / TC-R420..424.
//
// WHY [#553 B3, jobs/widen-the-input-space Part 1 and Part 2 (corpusChoice: settled 18 Sep, docs/fixtures-kunal-40)]: the review lane was
// tested against one game, the Opera Game, so a defect that lives only where the played move is the engine's SECOND choice (#420, the
// alternative that named the played move) was green on every build until Kunal found it on his phone. This gate runs PROPERTIES, not spot
// assertions, over every ply of every game in gates/fixtures/kunal/kunal-40.pgn: 40 games, 2405 plies, his own play (754-rated blitz).
// HOW IT STAYS CHEAP: the engine output for the corpus is RECORDED (gates/fixtures/kunal/kunal-40-evals.json, written by
// gates/record-kunal-40-evals.js: the app's own review-cache entries, evW/ev2W/bU/aU) and seeded back before each import, so the app takes its
// cache path. GRADING, THE TALLIES AND THE REVIEW'S DATA ARE COMPUTED LIVE IN THE BUNDLE UNDER TEST (CT_APP); only the Stockfish search is
// frozen. The sentences are the shipped reviewText (chess.jsx through gates/engine-extract.js) over the bundle's own analysis, with the
// ctx the move screen passes it (chess.jsx, the reviewText call beside sacRef) at 375 wide (maxw 150). KNOW ITS LIMIT: a change to the engine
// or to the cache key is not seen until the fixture is re-recorded, and the refutation search a Brilliant waits for is not run (refute null).
//  TC-R420 the seam: gates/lib.js readReview returns every game's review (analysis as long as the plies) and every game took the cache path.
//  TC-R421 (C1) no ply offers the played move as its own alternative - neither the data (altSan, bestSan) nor the sentence's comparison.
//  TC-R422 (C2) every move the review names as another try (bestSan, altSan) is a legal move in the position before the ply, and every
//          numbered move a sentence quotes ('12.Nxe5', '12…Qa5') is legal in the game position that number and side name, or on the
//          engine's line from it.
//  TC-R423 (C3) the standing clause ('White is winning', 'Black is clearly better', ...) never disagrees in category with the RECORDED engine
//          evaluation after the move, read past a reply that was the only legal one (the fixture's evW, White-side centipawns: the input, not another output of the sentence builder).
//  TC-R424 (C4) each side's grade counts on the summary sum to the number of moves that side played.
// Every property prints its denominator in its own line (CLAUDE.md: before asserting a property of a collection, assert it is non-empty).
// THE CORPUS IS 40 OF 40 SINCE #553 B2 [R18: it read 39 of 40 until then]: game 29 (174055211202, 103 plies) never reached its review summary -
// it stalled at 'Analyzing move 68 of 103' (24 Nov 2026), because sfEvalOn's silence guard abandoned live endgame searches
// (jobs/one-of-his-games-never-finishes-its-review-it-stalls-at-move-68-of-103-2026-11-24, gate 246). Recorded on the fixed trial
// 6b2cff176ab5 (292 s at pool 3) and walked here like the rest. RE-RECORDED AT #554 B3 at the review's 64 MB table (his q10 answer B, REVIEW_HASH_MB;
// jobs/a-long-endgame-position-takes-90-to-160-seconds-at-the-reviews-depth-16-2026-11-25) on trial 79c91bc14ef5: game 29 in 176 s, 1934 of the 2445
// recorded evaluations moved; this gate's lines held (14 of 14 on both recordings), only its denominators moved (other tries 3505 -> 3501,
// standing clauses 1770 -> 1782). The fixture's `unrecorded` is now empty and the first TC-R420 line still holds
// that list exact, so a game that cannot be reviewed reddens here.
// TC-R424 AND FORCED: a move with one legal choice is graded Forced and is left out of the ten totals BY DESIGN (GRADE_LADDER, #550 item
// (20)); the first run here counted 18 of 78 sides short by exactly their Forced moves (31 in all). So the sum is held to the moves played
// LESS the moves that had one legal move, counted from the rules - not from the analysis's own Forced label.
// TC-R422'S POSITIONS ARE MEASURED, NOT GUESSED: the first run, which accepted a quoted move only in the game position its number names,
// reported 34 illegal moves, and every one was a hypothetical the sentence states plainly ('It threatens 4.Qxf7 mate', 'It stops 5.Qxf7
// mate', 'White could play 27.Rad1, and taking it with ...Qxd1 loses Black's queen to 28.Qxd1', 'Black plays ...Bg4, threatening ...Be2').
// So a quoted move may also be legal before the ply, after it, as a threat (the same side again) or stopped threat, or on a line that
// continues a quoted move - and in each it must carry the number and side that position has.
// PINNED TO THE PHRASE SINCE THE MERGE (the lead's ruling on 6ebc5b9a): each of those positions is allowed only after the exact words
// measured to introduce it (19 rows, PRE / POST / CONN below, each with a sentence that prints it), and a TC-R422 line holds that every row is
// met in the corpus. The structural form it replaces let K2 through at 38 of its misnumbered moves; the pinned form reddens 157.
// ON THE REAL TREE: 13 pass, 0 fail on trial 3b7d2a2cc4bb (chess.jsx fdc6353e3c7f, branch at d6e7af51 on 5ae809ee), 24 Nov 2026, 4 min 17 s
// (the 39 imports 122 s, the sentences about 2 min in node) - one run alone, under the lead's 15-minute line.
// CONTROL-RECORD: d6e7af51 2026-11-24 total=13 red=6 scope=trial:b116fa772958 how=#553 B3 K0 the seam removed (all three window.__ctReview writes in chess.jsx): TC-R420 PRECONDITION 'readReview null: the seam is absent' at 0 of 39, the cache-path line and every DENOMINATOR red; the four property lines PASS over nothing, which is why each has its own denominator
// CONTROL-RECORD: d6e7af51 2026-11-24 total=13 red=1 scope=trial:ae0822380442 how=#553 B3 K1 the #420 guard removed from sfGradePly's altSan (the engine's runner-up may be the played move): TC-R421 red at 450 plies of the corpus ('2...Nc6 altSan Nc6', '5.c3 altSan c3', ...) - the Opera Game has none
// CONTROL-RECORD: d6e7af51 2026-11-24 total=13 red=1 scope=env:CT_G239_FROM=g239dump2.json how=(CT_SRC the K2 chess.jsx, md5 b8ffe9e533c2) #553 B3 K2 a slip's better move quoted under the next move number (rtN num+1 in reviewText): TC-R422 red, 38 of 4782 (the rest stay legal under a later number, so the line is a floor, not a census). Node half alone: the break touches only the sentence, which this gate reads from CT_SRC
// CONTROL-RECORD: d6e7af51 2026-11-24 total=13 red=1 scope=env:CT_G239_FROM=g239dump2.json how=(CT_SRC the K3 chess.jsx, md5 9a4eacbe8019) #553 B3 K3 rtStand names the wrong side: TC-R423 red at 1604 of 1687 standing clauses. Node half alone, for K2's reason
// CONTROL-RECORD: d6e7af51 2026-11-24 total=13 red=1 scope=trial:171bfd424d60 how=#553 B3 K4 the summary's _sideStats drops Excellent from the counts (the missing Excellent row the job's brief names for C4): TC-R424 red at 78 of 78 sides
// CONTROL-RECORD: 6ebc5b9a 2026-11-24 total=13 red=2 scope=env:CT_G239_FROM=g239dump2.json how=(CT_SRC the K2 chess.jsx, md5 b8ffe9e533c2) #553 B3 K2 again over the phrase-pinned C2: TC-R422 red at 157 of 4782, and the rows line red (the two 'other try' rows it misnumbers are met by nothing); the real tree's dump 13/0 (the browser run adds lib's font-pin line, 14)
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=14 red=1 scope=trial:bab38fce04bc how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/widen-the-input-space.json, run at base 3bd69f73; the real tree bundle 8ec690657a33 passed every checked line): break the-runner-up-may-be-the-played-move, the #420 guard is removed from sfGradePly's altSan, so where the engine's second choice is the move he played the review offers that move as its own alternative - the defect he found on his phone, which the Opera Game never visits - red: TC-R421
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=14 red=1 scope=trial:6aa59d3e716e how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/widen-the-input-space.json, run at base 3bd69f73; the real tree bundle 8ec690657a33 passed every checked line): break the-counts-drop-excellent, the summary's grade counts leave Excellent out, so the counts no longer add up to the moves each side played - red: TC-R424
// CONTROL-RECORD: 7f51411a 2026-12-11 total=13 red=1 scope=env:CT_G239_FROM=g239fix2.json how=(CT_SRC chess.jsx with both uncounted forced-mate clauses naming Kxa8 in place of the engine line's first move, md5 7595c79b5bc6; the dump from the fixed tree's trial 5720f2465493) #555 B2x, the re-keyed rows' own control: TC-R422 'every allowance row is met' red, naming exactly the two re-keyed rows (reply: allows a forced mate, line: threatening mate in N) - the rows are met only by the real sentences, not by any move after the words; the app's own sentence check refuses the illegal move before it is said (no legality red), so no quoted move is illegal in either run; the real source on the same dump 13/0 and the full gate on the fixed trial 14/0, where c8766586b794 read 12/2 under the old rows (6 of 5188 'not legal': the uncounted form matched no row)
// CT_G239_GAMES=n runs the first n games only and SAYS so (controls); gates.sh never sets it. CT_G239_DUMP=<file> writes the reviews read.
const L=require('../lib');const RV=require('../drive/review');const E=require('../engine-extract');
// ── TWO BROWSERS, EVERY OTHER GAME EACH [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 573 s, 556 of it
// the 40 reviews opened one after another: each stored review is re-checked on open, the lines around each slip searched to a fixed depth, so what they say does not depend on
// how busy the machine is. The games are dealt to two browsers on gates/drive/stage.js now and put back in their own order before anything is asked of them. No L.say line and
// no wait is changed. CT_STAGE_SERIAL=1 runs the two halves one after the other.
const ST=require('../drive/stage')(L,{width:2});
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8');
const REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
const GAMES=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const NG=process.env.CT_G239_GAMES?Math.min(GAMES.length,parseInt(process.env.CT_G239_GAMES,10)):GAMES.length;
const cs=(s)=>E.cleanSAN(String(s||''));
const _LS=new Map();const legalSans=(pos)=>{let k;try{k=E.toFEN(pos);}catch(e){k=null;}if(k&&_LS.has(k))return _LS.get(k);let r;try{r=new Set(E.getLegal(pos).map(m=>cs(E.toSAN(pos,m,E.applyMove(pos.board,m)))));}catch(e){r=new Set();}if(k)_LS.set(k,r);return r;};
// EVERY template reviewText can print that names ANOTHER move than the one played, read from all its branches (chess.jsx): the four of
// dropTxt (the alternative, on a Brilliant's 'more'), the Good rung's 'X was a little stronger.', and a slip's 'X was better: ...',
// 'X was the steadier move.' and 'Better for them was X' (the engine's best move). Each names one move, which must not be the played one.
const OTHER=[/([^\s:]+), the next best, throws the win away\./g,/Nothing else came close: ([^\s:]+) was [\d.]+ pawns worse\./g,/([^\s:]+) was the only other try, [\d.]+ worse\./g,/([^\s:]+) was as good on paper, but nothing like as forcing\./g,
  /([^\s:]+) was a little stronger\./g,/([^\s:]+) was better(?:: |\.)/g,/([^\s:]+) was the steadier move\./g,/Better for them was ([^\s:.]+)/g,/([^\s:]+)(?: with check)? was mate (?:at once|in two)\./g];   // RV51: 'was better.' too, the reason behind the tap; RV58: a quicker mate a good move passed up
const stripNo=(t)=>String(t).replace(/^(?:\d+)?(?:\.\.\.|…|\.)/,'');
// a move as reviewText quotes one (rtN, rtRun): '12.Nxe5' (White), '12...Qa5' or '12…Qa5' (Black), '...Qa5' (Black, the very next move,
// no number). rtSay drops the + and #. A bare White move with no number is not parsed: it cannot be told from prose.
// C2's ALLOWANCES ARE PINNED TO THE EXACT PHRASINGS MEASURED IN THE CORPUS, ONE ROW EACH, AND EVERY ROW MUST BE MET AT LEAST ONCE (TC-R422
// rows line). A NEW HYPOTHETICAL PHRASING IS ADDED HERE BY HAND, AS ITS OWN ROW WITH THE SENTENCE THAT PRINTS IT QUOTED BESIDE IT - NEVER BY
// WIDENING A ROW TO A PATTERN - so a real illegal move cannot slip in under a broadened rule (the lead's ruling, #553). A quoted move no row
// covers is checked in the game position its number names only.
const QUOTED=/(?:^|[\s(“"'])(\d+)?(\.\.\.|…|\.)((?:O-O(?:-O)?)|(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8])|(?:[a-h](?:x[a-h])?[1-8](?:=[QRBN])?))(?![\w])/g;
const PIECE='(?:king|queen|rook|bishop|knight|pawn)';
// WHERE A QUOTED MOVE MAY LIVE BESIDES THE GAME POSITION ITS NUMBER NAMES, by the words around it. Each row is a phrasing measured in
// the corpus (#553), with a sentence that prints it. 'before' = the position before the ply (another move the mover could have played),
// 'after' = the position after it (the reply), 'threat' = after the ply with the mover to move again, 'stopped' = before the ply with
// the opponent to move (a threat the ply stops).
const PRE=[
  ['reply: best reply is', /best reply is the PIECE move $/,['after']],                       // "Black’s best reply is the pawn move ...bxc6."
  // RV81 (batch 18, B4): the reply is named without its piece word where what it does needs the room
  ['reply: best reply is, no piece word', /best reply is $/,['after']],                         // "Black’s best reply is ...Bxf2 with check: it takes White’s pawn and White can take back, and the game is about even."
  ['reply: could play', /could play (?:the PIECE move )?$/,['after']],                          // "White could play the rook move 27.Rad1, and taking it with ..."
  ['reply: plays', /plays (?:the PIECE move )?$/,['after']],                                     // "White plays 11.Bxf6, threatening 12.Bxg7."
  ['reply: taken straight back', /can be taken straight back: $/,['after']],                    // "White’s rook takes a rook but can be taken straight back: ...Qxf2 with check."
  ['reply: taken for nothing', /can be taken for nothing: $/,['after']],                        // "Black’s rook on g8 can be taken for nothing: 11.Bxg8."
  // RV51 (batch 18, B4): the piece the move lost is named first, with the piece that takes it
  ['reply: can be taken by the', /can be taken by the PIECE: $/,['after']],                     // "White’s queen on d5 can be taken by the knight: ...Nxd5."
  ['reply: allows mate', /allows mate in two: $/,['after']],                        // "It allows mate in two: 32.Rd8 with check, Rxd8 33.Rxd8 mate."
  // #555 B2 (jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04): the engine fact sheet's rungs, each a
  // phrasing measured in this corpus once its caches are re-checked on open (step 6)
  ['reply: allows mate in N', /allows mate in (?:three|four|five|six|seven|eight|nine|ten|\d+): $/,['after']],   // "It allows mate in three: ...Rxd4 with check, 19.exd4 Bf4 with check, 20.Kd1 Qxh1 mate."
  // #555 B2x: since e96a3dde (his q3 pick A) a mate past five is said with no count - 'It allows a forced mate, starting ...Qf3 with check.' -
  // so the count is optional here; the move is still checked in the position after the ply, as before.
  ['reply: allows a forced mate', /allows a forced mate(?: in \w+)?, starting $/,['after']],      // "It allows a forced mate, starting ...Be5 with check."
  ['reply: wins (W7)', new RegExp('(?:wins?|could win) (?:(?:White|Black)’s PIECE|your PIECE|their PIECE|a (?:pawn|piece)|material): $'),['after']],   // "White wins a pawn: 31.Nxe5 Rf4 32.Qd7 with check, Kh8 33.Rae1." (RV82, the second reader: a pawn, and a piece where a knight and a bishop fall for one)
  // RV51 (batch 18, B4): the engine's line says by name what it wins, like for like crossed out
  ['reply: wins one piece for another (W7)', /(?:wins?|could win) a PIECE for a PIECE: $/,['after']],   // "Black wins a rook for a knight: ...Qxe4."
  // RV81 (batch 18, B4): two pieces won for one
  ['reply: wins two pieces for one (W7)', /(?:wins?|could win) a PIECE and a PIECE for a PIECE: $/,['after']],   // "Black wins a rook and a pawn for a bishop: ...Bxc3 29.Rde2 Bxe1 30.Rxe1."
  ['reply: wins two of a kind (W7)', /(?:wins?|could win) two PIECEs: $/,['after']],   // "Black could win two pawns: ...Nxg4 28.Qd7 Nxf2."
  ['reply: is mate next', /only legal move, and $/,['after']],                                  // "The only legal move, and 33.Rxd8 is mate next."
  ['reply: mates at once', /mates at once: $/,['after']],                                       // "White’s blunder. Black mates at once: ...Rd1." (it ended "...Rd1 mate." until 24 Dec 2026)
  ['threat: it threatens', /[Ii]t threatens $/,['threat']],                                     // "It threatens 4.Qxf7 mate, and brings a bishop out."
  ['threat stopped: it stops', /[Ii]t stops $/,['stopped']],                                    // "It stops 4.Qxf7 mate, and attacks White’s queen"
  // RV82 (batch 18, B4), the second reader: two captures of the same man, or of the same kind of man, set side by side; and what the wrong hand cost
  ['other try: taking it so was better', /Taking (?:the other PIECE|(?:White|Black)’s PIECE with the (?:other )?(?:PIECE|king)) was better: $/,['before']],   // "Taking White’s rook with the queen was better: 14.Qxf3."
  ['reply: now it takes', /\. Now $/,['after']],   // "Now ...Bxc3 with check takes White’s bishop."
  ['other try: could take', /could take (?:White|Black)’s PIECE: $/,['before']],               // "Black’s pawn could take White’s pawn: 16...bxa4."
].map(([k,re,kinds])=>[k,new RegExp(re.source.replace(/PIECE/g,PIECE)),kinds]);
const POST=[
  ['other try: was the steadier move', /^(?: with check)? was the steadier move\./,['before']], // "26...h5 was the steadier move."
  ['other try: was better', /^(?: with check)? was better: /,['before']],                       // "33...Rf5 was better: it attacks White’s knight on e5."
  // RV51: under a sentence that names the piece lost, the better move comes second, without its reason when the box has no room for it (the reason is behind the tap)
  ['other try: was better, the reason behind the tap', /^(?: with check)? was better\.(?: |$)/,['before']],   // "26...cxb4 was better."
  ['other try: was a little stronger', /^(?: with check)? was a little stronger\./,['before']], // "5.Ne2 was a little stronger."
  // RV58 (batch 18, B4): a mate at once or in two that a good move passed up
  ['other try: was mate at once', /^(?: with check)? was mate at once\./,['before']],           // "24.Qe7 was mate at once."
  ['other try: was mate in two', /^(?: with check)? was mate in two\./,['before']],             // "28...Rc5 was mate in two."
  ['other try: dropTxt', /^(?: with check)?(?:, the next best, throws| was \d| was the only other try| was as good on paper)/,['before']],
];
// A LINE: the next quoted move continues the previous one when the words between them are one of these (measured).
const CONN=[
  ['line: and taking it with', /^(?: with check)?, and taking it with $/,'chain'],               // "27.Rad1, and taking it with ...Qxd1 loses Black’s queen to 28.Qxd1"
  ['line: loses ... to', new RegExp('^(?: with check)? loses (?:White|Black)’s '+PIECE+' to $'),'chain'],
  ['line: threatening', /^(?: with check)?, threatening $/,'chainthreat'],
  ['line: threatening mate', /^(?: with check)?, threatening mate: $/,'chainthreat'],             // "Black plays ...Qxg2, threatening mate: 18...Qxh1 with check, 19.Kd2 Rxd4 ..."
  ['line: threatening mate in N', /^(?: with check)?, threatening (?:mate in \w+|a forced mate), starting $/,'chainthreat'],   // #555 B2x, e96a3dde (q3): past five 'threatening a forced mate, starting 42...cxd5'   // "Black could play ...c6, threatening mate in 12, starting 42...Qh3 with check."
  // an engine line written out (rtRun): the next numbered move follows the previous one after at most one move written bare, which is
  // played here from the previous move's position ("19.Kd2 Rxd4 with check, 20.exd4": Rxd4 is Black's move between)
  ['line: a run', /^(?: with check)?,? (?:(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h](?:x[a-h])?[1-8](?:=[QRBN])?|O-O(?:-O)?)(?: with check)?,? )?$/,'run'],                       // "Black plays ...Qxg2, threatening 18...Qxh1." (#555: the engine's threat)
  // #555 B2 (jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04): 'line: it threatens' ("White plays the
  // pawn move 16.b4: it threatens 17.Ne5") is REMOVED - W5 names only the engine's null-move threat now and never prints that form. These
  // seeded caches carry no engine lines, so each review is re-checked on open (step 6: the lines around each slip and its threat are
  // searched), which is what prints 'threatening' here again.
];
function quotedLegal(E,rv,ai,txt){
  const cs=(s)=>E.cleanSAN(String(s||''));
  const legal=(pos)=>{try{return new Set(E.getLegal(pos).map(m=>cs(E.toSAN(pos,m,E.applyMove(pos.board,m)))));}catch(e){return new Set();}};
  const flip=(P)=>P?Object.assign({},P,{turn:P.turn==='w'?'b':'w',ep:null}):null;
  const noOf=(idx)=>Math.floor((E.revBase(rv)+idx)/2)+1;
  const P=rv.positions,K={before:[P[ai],ai],after:[P[ai+1],ai+1],threat:[flip(P[ai+1]),ai+2],stopped:[flip(P[ai]),ai+1]};
  const use={},bad=[];let n=0,prev=null;QUOTED.lastIndex=0;let q;
  while((q=QUOTED.exec(txt))){const num=q[1]?+q[1]:null,side=q[2]==='.'?'w':'b',san=cs(q[3]);
    if(!num&&side==='w')continue;
    n++;const start=q.index+(q[0].length-q[0].trimStart().length),end=q.index+q[0].length;
    const k=num!=null?((num-1)*2+(side==='b'?1:0)-E.revBase(rv)):null;
    const cand=[];
    const pre=txt.slice(0,start),post=txt.slice(end);
    for(const [name,re,kinds] of PRE)if(re.test(pre))for(const kd of kinds)if(K[kd][0])cand.push([name,K[kd][0],K[kd][1]]);
    for(const [name,re,kinds] of POST)if(re.test(post))for(const kd of kinds)if(K[kd][0])cand.push([name,K[kd][0],K[kd][1]]);
    if(prev){const mid=txt.slice(prev.end,start);for(const [name,re,how] of CONN)if(re.test(mid))for(const [nx,idx] of prev.after){
      if(how==='run'){const bare=(/(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h](?:x[a-h])?[1-8](?:=[QRBN])?|O-O(?:-O)?)/.exec(mid.replace(/with check/g,''))||[])[0];   // #555 B2
        if(!bare){cand.push([name,nx,idx]);continue;}try{const bm=E.getLegal(nx).find(m=>cs(E.toSAN(nx,m,E.applyMove(nx.board,m)))===cs(bare));if(bm)cand.push([name,E.makeMove(nx,bm),idx+1]);}catch(e){}continue;}
      cand.push([name,how==='chain'?nx:flip(nx),how==='chain'?idx:idx+1]);}}
    if(k!=null&&P[k])cand.push(['game: the position its number names',P[k],k]);
    const fit=cand.filter(([nm,pos,idx])=>pos&&pos.turn===side&&(num==null||noOf(idx)===num)&&legal(pos).has(san));
    if(!fit.length){bad.push({quoted:q[0].trim(),at:k,said:txt.slice(Math.max(0,start-50),end+40)});prev=null;continue;}
    const nm=fit[0][0];use[nm]=(use[nm]||0)+1;
    const after=[];for(const [nm2,pos,idx] of fit){try{const mv=E.getLegal(pos).find(m=>cs(E.toSAN(pos,m,E.applyMove(pos.board,m)))===san);if(mv)after.push([E.makeMove(pos,mv),idx+1]);}catch(e){}}
    prev={end,after};}
  return {n,bad,use};}
const STAND=/(?:^|\. )(?:(White|Black) is (winning|clearly better|a little better)|(The game is about even))\./;
const cat=(t)=>{const m=STAND.exec(t||'');if(!m)return null;if(m[3])return {side:0,k:'even'};return {side:m[1]==='White'?1:-1,k:m[2]==='winning'?'winning':m[2]==='clearly better'?'clear':'little'};};
// gate 234's category rule (the bar there, the recorded engine number here), in pawns, White's side; a mate is 99
function disagree(c,v){if(!c||v==null)return null;const a=Math.abs(v);
  if(c.k==='even')return a>=1.5?'about even beside '+v:null;
  if(c.side*v<=-0.5)return 'one side better beside an engine '+v+' the other way';
  if(c.k==='winning'&&a<0.5)return 'winning beside a level engine '+v;
  return null;}
const cpToPawns=(cp)=>cp==null?null:(Math.abs(cp)>=90000?(cp>0?99:-99):cp/100);

function sentences(rv){   // the shipped reviewText at every ply, with the move screen's ctx
  const out=[];
  for(let ai=0;ai<rv.analysis.length;ai++){const a=rv.analysis[ai];if(!a){out.push(null);continue;}
    const book=(rv.summary&&rv.summary.book)||0;const cls=E.effCls(a.cls,ai,book);
    const pos=rv.positions&&rv.positions[ai],pl=rv.plies[ai];const _L=a.cls&&a.cls.label;
    const refuteDue=(_L==='Brilliant'||_L==='Great')&&!!(pos&&pl&&pl.move&&E.sacTaker(pos,pl.move));
    let r=null;try{r=E.reviewText(a,{mover:E.revMover(rv,ai)==='w'?'White':'Black',label:(cls&&cls.label)||null,moveNo:Math.floor((E.revBase(rv)+ai)/2)+1,opening:rv.openingName||null,
      userColor:(rv.summary&&rv.summary.userColor)||(rv.meta&&rv.meta.userColor)||null,pos,ply:pl,
      prev:typeof E.revPrev==='function'?E.revPrev(rv,ai):(ai>0&&rv.plies[ai-1]&&rv.positions)?{move:rv.plies[ai-1].move,pos:rv.positions[ai-1],chain:E.revChain(rv,ai-1)}:null,   // RV49 (batch 18, B4): what the app hands it since, the whole run of captures on the square; the literal is for a control source from before it
      next:rv.analysis[ai+1],nextPly:rv.plies[ai+1],nextPos:rv.positions&&rv.positions[ai+1],refute:null,refuteDue,maxw:150});}catch(e){r={err:String(e).slice(0,160)};}
    out.push(r);}
  return out;}

L.run(async()=>{
  console.log('     source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5+'   fixture recorded on '+JSON.stringify(REC.recordedOn||null));
  if(NG<GAMES.length)L.note('CT_G239_GAMES='+NG+': the first '+NG+' of '+GAMES.length+' games only - a control or a probe, never the suite');
  const FROM=process.env.CT_G239_FROM;   // a dump of a previous run: the node half alone, no browser - a probe, never the suite, and SAID
  if(FROM)L.note('CT_G239_FROM='+FROM+': the reviews are READ FROM A DUMP, not from the bundle - the sentence and count lines only, never the suite');
  if(!FROM)await L.serve();   // two first launches at once would each start the bundle's server
  const got=FROM?JSON.parse(fs.readFileSync(FROM,'utf8')).filter(x=>x.gi<NG):[];const t0=Date.now();const errs=[];
  if(!FROM)for(const half of [0,1])ST.play(half?'games 2, 4, 6 ...':'games 1, 3, 5 ...',async()=>{const b=await L.launch({geo:'kunal761',name:'g239-'+half,store:{ct_pool:'3'}});await b.open();
   for(let gi=half;gi<NG;gi+=2){const g=GAMES[gi],link=tag(g,'Link'),fx=REC.games[link];
    if(!fx){if(!(REC.unrecorded||{})[link])got.push({gi,link,err:'no recorded entry'});continue;}
    try{
      await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[fx.key,fx.entry]);
      await RV.importPgn(b,g,120000);
      const rv=await L.readReview(b.page);got.push({gi,link,fx,rv});
    }catch(e){got.push({gi,link,fx,err:String(e).slice(0,200)});if(/has been closed/.test(String(e)))break;}
  }
   errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));await b.close();});
  await ST.all();got.sort((x,y)=>x.gi-y.gi);   // in their own order again, as one browser walked them
  const secs=Math.round((Date.now()-t0)/1000);
  if(process.env.CT_G239_DUMP)fs.writeFileSync(process.env.CT_G239_DUMP,JSON.stringify(got));
  const UNREC=Object.keys(REC.unrecorded||{}),inRange=GAMES.slice(0,NG).map(g=>tag(g,'Link'));
  const missing=inRange.filter(l=>!REC.games[l]),expectN=inRange.length-missing.length;
  // THE GAMES THE FIXTURE COULD NOT RECORD ARE A FINDING, NOT A DENOMINATOR: the list is held exact, so one more stuck review reddens here
  L.say(missing.length===UNREC.filter(l=>inRange.includes(l)).length&&missing.every(l=>UNREC.includes(l)),'TC-R420 the corpus games with no recorded review are exactly the fixture\'s named unrecorded list ('+missing.length+': '+UNREC.map(l=>'game '+REC.unrecorded[l].gi+', '+REC.unrecorded[l].why.slice(0,70)).join('; ')+')',{missing,UNREC});
  const ok=got.filter(x=>x.rv&&!x.rv.unreadable&&Array.isArray(x.rv.analysis)&&x.rv.analysis.length===x.rv.plies.length&&x.rv.plies.length===x.fx.plies);
  const cachePath=ok.filter(x=>x.rv.engine&&x.rv.engine.path==='cache');
  const plies=ok.reduce((s,x)=>s+x.rv.plies.length,0);
  L.say(ok.length===expectN&&expectN>0,'TC-R420 PRECONDITION gates/lib.js readReview returned the review of every recorded game, analysis as long as its plies ('+ok.length+' of '+expectN+', '+plies+' plies, '+secs+' s)',got.filter(x=>!ok.includes(x)).slice(0,3).map(x=>({gi:x.gi,err:x.err||(x.rv===null?'readReview null: the seam is absent':(x.rv&&x.rv.unreadable)||'lengths differ')})));
  L.say(cachePath.length===ok.length&&ok.length>0,'TC-R420 every review took the cache path, so the recorded engine output is what was graded ('+cachePath.length+' of '+ok.length+')',ok.filter(x=>!cachePath.includes(x)).slice(0,3).map(x=>({gi:x.gi,path:x.rv.engine&&x.rv.engine.path})));

  // ---- C1 ----
  let c1Alt=0,c1Drop=0;const c1Bad=[];
  // ---- C2 ----
  let c2Named=0,c2Quoted=0;const c2Bad=[],c2Use={};
  // ---- C3 ----
  let c3With=0;const c3Bad=[];const c3Kinds=new Set();
  // ---- C4 ----
  const c4Bad=[];let c4Sides=0,c4Only=0;
  for(const x of ok){const rv=x.rv,S=sentences(rv),evW=x.fx.entry.evW;
    for(let ai=0;ai<rv.analysis.length;ai++){const a=rv.analysis[ai],pl=rv.plies[ai],pos=rv.positions[ai];if(!a||!pl)continue;
      const played=cs(pl.san),noTxt=Math.floor((E.revBase(rv)+ai)/2)+1+(E.revMover(rv,ai)==='w'?'.':'…');
      const s=S[ai];const txt=s&&!s.err?((s.line||'')+' '+(s.more||'')):'';
      if(s&&s.err)c1Bad.push({gi:x.gi,ply:ai+1,err:s.err});
      // C1: the data
      for(const k of ['altSan','bestSan'])if(a[k]){c1Alt++;if(cs(a[k])===played)c1Bad.push({gi:x.gi,ply:noTxt+pl.san,field:k,val:a[k]});}
      // C1: the sentence's comparison names a move other than the one played
      for(const re of OTHER){re.lastIndex=0;let m;while((m=re.exec(txt))){c1Drop++;if(cs(stripNo(m[1]))===played)c1Bad.push({gi:x.gi,ply:noTxt+pl.san,said:m[0].slice(0,80)});}}
      // C2: the data's other tries are legal before the ply
      const L0=legalSans(pos);
      for(const k of ['altSan','bestSan'])if(a[k]){c2Named++;if(!L0.has(cs(a[k])))c2Bad.push({gi:x.gi,ply:noTxt+pl.san,field:k,val:a[k]});}
      // C2: every move a sentence quotes is legal in a position the sentence can be talking about, under the number and side it prints
      {const r=quotedLegal(E,rv,ai,txt);c2Quoted+=r.n;for(const k in r.use)c2Use[k]=(c2Use[k]||0)+r.use[k];for(const z of r.bad)c2Bad.push(Object.assign({gi:x.gi,ply:noTxt+pl.san},z));}
      // C3: the standing clause against the recorded engine number after the move
      const c=cat(txt);if(c){c3With++;c3Kinds.add(c.k);let q=ai+1;while(q<rv.plies.length&&E.getLegal(rv.positions[q]).length===1)q++;   // RV52 (batch 18): after a move whose reply is forced the score is the one after the reply
        const v=cpToPawns(evW[q]);const why=disagree(c,v);if(why)c3Bad.push({gi:x.gi,ply:noTxt+pl.san,why,said:txt.slice(0,90)});}
    }
    // C4: each side's counts sum to the moves it played
    const sum=rv.summary||{};
    for(const side of ['w','b']){const co=sum[side]&&sum[side].counts;const idx=rv.plies.map((p,i)=>i).filter(i=>E.revMover(rv,i)===side);
      // a move with ONE legal choice is Forced and stays out of the ten totals (GRADE_LADDER, #550 item (20): chess.com leaves it out too).
      // Counted from the POSITION (the rules), not from the analysis's own Forced label, so the sum is checked against the game.
      const only=idx.filter(i=>{try{return E.getLegal(rv.positions[i]).length===1;}catch(e){return false;}}).length;c4Only+=only;const moves=idx.length-only;
      if(!co){c4Bad.push({gi:x.gi,side,why:'no counts'});continue;}c4Sides++;
      const tot=Object.values(co).reduce((s,v)=>s+(+v||0),0);if(tot!==moves)c4Bad.push({gi:x.gi,side,tot,movesLessOnly:moves,counts:co});}
  }
  L.say(c1Alt>=2700&&c1Drop>=600,'TC-R421 DENOMINATOR the data names '+c1Alt+' other tries (altSan, bestSan) and the sentences print '+c1Drop+' comparisons',{c1Alt,c1Drop});
  L.say(c1Bad.length===0,'TC-R421 (C1) no ply of '+plies+' offers the played move as its own alternative, in the data or in the sentence ('+c1Bad.length+')',c1Bad.slice(0,4));
  L.say(c2Named>=2700&&c2Quoted>=1100,'TC-R422 DENOMINATOR '+c2Named+' named other tries and '+c2Quoted+' numbered moves quoted in the sentences',{c2Named,c2Quoted});
  {const rows=PRE.concat(POST).concat(CONN).map(r=>r[0]),unmet=rows.filter(k=>!c2Use[k]);
   L.say(NG<GAMES.length||unmet.length===0,'TC-R422 every allowance row of C2 is met in the corpus, so none stands unmeasured ('+(rows.length-unmet.length)+' of '+rows.length+(unmet.length?'; unmet: '+unmet.join(', '):'')+')',c2Use);}
  L.say(c2Bad.length===0,'TC-R422 (C2) every move named is legal where it is named ('+c2Bad.length+' of '+(c2Named+c2Quoted)+' are not)',c2Bad.slice(0,4));
  L.say(c3With>=1350&&c3Kinds.has('winning')&&(c3Kinds.has('clear')||c3Kinds.has('little')),'TC-R423 DENOMINATOR '+c3With+' plies carry a standing clause ('+[...c3Kinds].join(', ')+')',{c3With});
  L.say(c3Bad.length===0,'TC-R423 (C3) the standing clause never disagrees in category with the recorded engine number after the move ('+c3Bad.length+' of '+c3With+')',c3Bad.slice(0,4));
  L.say(c4Sides===2*ok.length&&c4Sides>0&&c4Only>=20,'TC-R424 DENOMINATOR every review carries both sides\' grade counts ('+c4Sides+' of '+2*ok.length+'), and '+c4Only+' moves had one legal choice (out of the totals by design)',{c4Sides,c4Only});
  L.say(c4Bad.length===0,'TC-R424 (C4) each side\'s grade counts sum to the moves it played ('+c4Bad.length+' of '+c4Sides+' sides do not)',c4Bad.slice(0,3));
  L.say(errs.length===0,'TC-R420 no app error beyond the allowed engine trap',errs.slice(0,3));
},'239-kunal-40-every-ply');
