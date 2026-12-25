'use strict';
// gates/regress/172-icon-rows-one-style.js - EVERY BUTTON ROW IS ICONS ONLY, IN ONE STYLE, WITH TWO KINDS OF ARROWS. US-R166 / TC-R237a..e.
//
// WHY [batch 13, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18; Kunal's pick on questions/Q24, 'A, icons only',
// 11:15pm EST Tue 17 Nov 2026; FB-13 'none of the buttons should actually have something written on them']: the rows mixed words with icons,
// words under icons, and arrows that meant different things on each screen. The look he picked: every button row icons only, in one shared
// style (same size, shape, background and icon weight); WHITE arrows step through moves (game, puzzle, lesson), BLUE triangles go to the
// previous or next item (puzzle, card, lesson, motif, idea). A screen's single start button keeps its words.
// WHAT IT READS: the bundle under test (CT_APP), at kunal761 and 320x568 (se), in two skins (Classic, the default, and Medieval through Pro),
// every screen state below AFTER INTERACTION (moves played, a puzzle solved, a lesson finished). Each row member is found by WHAT IT IS - its
// accessible name, else its title, else its own words with the glyph stripped - never by a data-ct this build added (CLAUDE.md, #432), so the
// tree before the change is found, measured and reddened for the right reason (its words, its sizes, its arrows), not for a missing hook.
// WHAT IT ASSERTS per row (TC-R237):
//   a PRECONDITION every member is on screen, takes a tap at its centre, and the screen state was reached (a missing member is red, never a pass)
//   b no member shows a letter or a digit (its painted innerText), except the row's named start button
//   c every member (start button aside) is at least 44x44 and all of them are ONE size (width and height within 1px)
//   d every member has the shared face: background rgba(255,255,255,0.08) (a toggle that is ON, aria-pressed=true, the accent tint), no
//     background image, no border, radius 12
//   e each STEP member draws the SOLID white triangle (an svg polygon filled rgb(255,255,255), no chevron, nothing blue) and each PREVIOUS/NEXT
//     member the HOLLOW white triangle with a bar at its outer end - never the other one [RE-PINNED at #553 to card 70's standard, his picks of
//     Mon 23 Nov 2026; until #553 it read the white chevron and the blue triangle of batch 13. The lesson bar's Play or pause is no longer a
//     primary (accent) face, so its face exemption is gone and it is held to the shared face like the rest. Gate 227 holds the same symbols
//     on every visible button.]
// EXCLUDED, NAMED: the game-review screen (the Review board's transport row, its eval band and summary) - HELD: seat B2 is on the Review screen
// in batch 13; the lead hands that part to this job after B2 merges, and its rows are added to ROWS then. The sideways layouts, the setup
// sheet's choice chips, the tab bar and the top corners are listed in claude/agents/BUTTON-ROWS-B13.md with the reason each is not a row here.
// CT_G172_ONLY=<comma list of row keys> runs only those rows (a subset is never the whole gate).
// CONTROL-RECORD: d226a69e 2026-12-10 total=105 red=72 scope=env:CT_G172_ONLY=tactics,tactics-top,tactics-answered-top,strategy-top,trial:0f69562afb7e how=#555 B2 job 3 (b), THE TREE BEFORE (922deeab's chess.jsx: the tabs in the top row, Previous/Next under the board): every tactics-top, tactics-answered-top and strategy-top line red at 375x761 and 320x568 in both skins (MISSING Previous motif / Previous idea in tactics-bar); tactics (Hint, Show answer) green; the head 105/0 (trial b2a84c1bb728)
// CONTROL-RECORD: 13410212 2026-12-01 total=113 red=92 scope=trial:fcb228ea9ec7 how=#554 item 116, CT_G172_ONLY=the seven lesson rows, THE TREE BEFORE THE CHANGE (aec6e635's chess.jsx): every re-keyed lesson row red at both phones and both skins (no lesson-icon-row, lesson-top or lesson-count-row to scope to, so the PRECONDITION and b..e read an empty set); the fix 113/0 and the full gate 415/0 (trial b51da62803c0)
// CONTROL-RECORD: 13410212 2026-12-01 total=25 red=4 scope=trial:61ae1de08aa2 how=#554 item 116, CT_G172_ONLY=lesson-complete: the foot row's Next lesson at a fixed 64 wide (flex 0 0 64px) - TC-R237c red at 375x761 and 320x568 in both skins (Next 64 beside 67.8 / 54); the fix 25/0 (Next 67 and 56, one size with its row)
// CONTROL-RECORD: f62b2460 2026-11-19 total=341 red=174 scope=trial:73dbc284724b how=THE SUBJECT REMOVED: the branch's start (f62b2460, built as base) - every row red for its own reason: words on the game rows, the puzzle and solved rows, Tactics, Strategy, the lesson demo and practice rows and the menu's Share (b); the puzzle, solved, drill, Strategy, game-over, lesson practice and footer rows of two sizes (c; the footer's Play 52 beside 44); the bordered gradient faces (d); Previous/Next drawn as white chevrons or words and the game's Back/Forward as filled triangles (e). 16 of the 174 are the se lesson-demo rows this gate no longer runs (they fold into the bar there), so the current scope reads about 158 red. The real tree (trial 5f278df801f2, drill re-run after its grid) is green: 317/4 on a1b7be1236cf with the drill's flex row 64/76 wide, fixed, then drill 25/0
// CONTROL-RECORD: e6aeb3ac 2026-12-01 total=47 red=24 scope=env:CT_G172_ONLY=review-row,play-over-sideways,puzzle-sideways how=#554 item 59 (his q1 pick A): the tree before (trial 8fd023944381) - the three new rows red for their own reasons: Review's Key move and Analyze with their words and 88px widths (TC-R237b, c), the sideways game over's four worded buttons with their own border and radius (TC-R237b, c, d), the sideways puzzle row's worded Hint/Show/Reset and Prev/Next (TC-R237a: no 'Previous puzzle' face of the shared style, b, c); the fix 47/0 (trial 726f3638ac67)
// CONTROL-RECORD: 5eaba686 2026-12-09 total=105 red=4 scope=env:CT_G172_ONLY=puzzle-short,puzzle-short-top,puzzle-solved-short,puzzle-solved-short-top how=#555 B1 (Sonnet), THE TREE BEFORE (a4f2898a's chess.jsx, trial 7e48510b7978): TC-R555top red at 375x761 in both skins on puzzle-short-top and puzzle-solved-short-top (Previous and Next puzzle at top 606, under the board, not in the top row); the head (trial d6fa9f1d28d8) 105/0. The five-and-two split alone was green on the tree before, which is why TC-R555top exists
// CONTROL-RECORD: 6a0b9ce6 2026-12-09 total=25 red=10 scope=trial:64cd1168f1af how=#555 B2, lesson-count re-keyed (read with the More sheet open under 700 tall), CT_G172_ONLY=lesson-count: the tree before it (7aea262e's chess.jsx, the row under the top row at se, so the sheet holds none) - TC-R237a..e red at 320x568 in both skins, 15/10; the fix (trial 6542cbe49cf1) 25/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=101 red=82 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B4) CT_G172_ONLY=puzzle-short,puzzle-solved-short,puzzle-sideways,drill,tactics: TC-R237a PRECONDITION red ('MISSING Flip') at 375x761 and 320x568 in both skins - the DISCRIMINATING line; TC-R237b..e cascade red from it with empty data. puzzle-sideways is kunal761-only by the gate's onlyGeo. Trial (full gate) 523/0
// CONTROL-RECORD: 836fa436 2026-12-21 total=41 red=10 scope=trial:631954238db9 how=#557 B2 LY25 re-key, CT_G172_ONLY=puzzle-short-top,puzzle-solved-short-top,puzzle-sideways on the pairs break 172-the-sideways-puzzle-keeps-its-words (re-cut at 3295f0f5: sideways Puzzles back to its two rows of words): TC-R237a..e red on puzzle-sideways at 375x761 turned, both skins; the -short-top rows green at se; the LY25 tree (98d6af0ac70b) and the tree before (f1921277468d) 41/0
// CONTROL-RECORD: 609b35c0 2026-12-23 total=127 red=8 scope=env:CT_G172_ONLY=drill-top,tactics-top,tactics-answered-top,strategy-top,lesson-count,trial:e093ee2e4672 how=batch 18 B2, TC-R237b re-keyed to 320x568 on LY21's five three-box rows (the lead's ruling): a tree whose three-box row NEVER drops its words (NavRow3's 'if(cut)setBare(true)' switched off) - TC-R237b red at 320x568 on drill-top, tactics-top, tactics-answered-top and strategy-top in both skins ("Previous", "Next" on the row), every other line green; lesson-count is NOT reddened by this control (its row kept no word at 320x568 on that tree), so its 320x568 line rests on the older records; the merged trial 296b0890e157 reads 127/0 on the same five rows
// CONTROL-RECORD: e1fed93e 2026-12-21 total=22 red=2 scope=env:CT_G172_ONLY=play-over-sideways,trial:a01d71d1a764 how=#557 B6, play-over-sideways read inside land-over-btns: a break giving the four sideways game-over buttons columns 1fr 1fr 1fr 0.6fr - TC-R237c red in classic and medieval (104.2 x3 against More 62.5); the merged head (trial 37136ca4f259) and PL9's parent d97d3625 (trial 69bd3913e8b4) 11/0 per bundle with all four 93.8
// CONTROL-RECORD: 0835e048 2026-12-21 total=13 red=10 scope=env:CT_G172_ONLY=play-over-sideways,trial:804514a49038 how=#557 PL9 B6 re-key (his Desk 233 B), THE TREE BEFORE (d7673964's chess.jsx): play-over-sideways read inside play-ctlrow - TC-R237a..e red in classic and medieval (Review and Rematch missing; the row was Back, Moves, Hint, More, Flip, Forward at 63.2); the fix (trial a5d8b2fab457) 13/0, the seven at 53.6x44
// CONTROL-RECORD: 21f9cb52 2026-12-24 total=21 red=4 scope=env:CT_G172_ONLY=menu-share,trial:6aa88f7ebc4b how=#557 batch 18 B8, the menu's Feedback says Feedback: the tree before (f8-small, 3710b479, where the developer's button beside Share is a speech bubble alone; the pair file ...--the-menus-share breaks it the same way) - TC-R237b red at 375x761 and at 320x568 in both skins; this tree (trial d9550c0bf731) 21 of 21
// SELECTOR-OPENED: lesson-icon-row control=13410212 B6 batch 17: the row scope: the recorded control on the tree without these hooks (no lesson-icon-row, lesson-top or lesson-count-row) went red on every re-keyed lesson row
// SELECTOR-OPENED: lesson-top control=13410212 B6 batch 17: the row scope: the same recorded control, every re-keyed lesson row red without the hook
// SELECTOR-OPENED: lesson-count-row control=13410212 B6 batch 17: the row scope: the same recorded control, every re-keyed lesson row red without the hook
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');
const P=require('../drive/play'),Z=require('../drive/puzzles'),D=require('../drive/lesson'),M=require('../drive/menu');const RV=require('../drive/review');
// ONE ANALYSIS OF THE REFERENCE GAME [#555 B2, jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18]: review-row imports and
// analyses the Opera Game in each of its four launches (two phones, two skins); this gate reads the row's buttons, not the analysis, so it
// takes drive/review's shared analysis (the app's own cache path, the one a player takes on reopening a game). Every assertion is unchanged.
RV.shareAnalysis();
// ── TWO LAUNCHES AT A TIME [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 534 s, nearly all of it
// fixed settles with the machine idle, one screen state after another. Each launch goes on gates/drive/stage.js now, two wide, in the order they always ran in, through
// the same steps and settles. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 runs one launch at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
// #554 item 59 (his q1 pick A, 30 Nov): the three rows that still had words - Game review's bottom row, and a PHONE held sideways at game
// over and in a puzzle - are rows here now. A sideways row is reached upright and then turned to 812x375 (gate 256's way), so it runs at
// kunal761 only.
const SIDE=async(b)=>{await b.page.setViewportSize({width:812,height:375});await b.settle(1400);};
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7','d2d7'];
const DSTORE={ct_mymistakes:FENS.map((f,i)=>({fen:f,uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Blunder',drop:25}})),ct_pool:'3'};
const drill=async(b)=>{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(900);};
const strategy=async(b)=>{await D.states.tactics(b);await b.tapText(/^Strategy$/,{wait:700});};
const answered=async(b)=>{await D.states.tactics(b);await b.tapText(/^(Show answer)$/,{wait:900});};
// key -> [state, members, {step:[names], nav:[names], start:[names]}, extra store]. A member is a list of accepted names (alternatives).
// RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): the puzzle rows, the drill's and Tactics' gain Flip (the app's flip icon), one size with the row
const ROWS=[
  ['play-live',b=>P.states['cpu-4ply'](b),[['Moves'],['Back'],['Forward'],['Hint'],['Flip'],['More']],{step:['Back','Forward']}],
  ['play-over',b=>P.states['cpu-resigned'](b),[['Moves'],['Back'],['Forward'],['Review'],['Rematch'],['More']],{step:['Back','Forward']}],
  ['passplay-live',b=>P.states['pp-1'](b),[['Moves'],['Back'],['Forward'],['Hint'],['Flip'],['More']],{step:['Back','Forward']}],
  /* RE-PINNED [#555 B1 (Sonnet), part (c) of the lessons job, his q17 with q13 A]: on EVERY upright phone Previous and Next puzzle are the top row at 44x44
     either side of the count and the step row under the board is the five - two rows, each one size, at kunal761 and at se alike. (#554 item 117
     pinned all seven as one row at kunal761; the triangles left the count row, which is now drawn only sideways.) */
  /* on a short phone (se, under 700 tall; the lead's ruling of 1 Dec) the two puzzle triangles are in the TOP row at 44x44, so the step row
     and the top pair are two rows here, each one size */
  ['puzzle-short',b=>Z.states['train-step1'](b),[['Previous move'],['Hint'],['Show move'],['Reset'],['Flip'],['Next move']],{step:['Previous move','Next move']},null,null],
  /* RE-KEYED [#557 B2, PZ10 (his Desk 215 pick A) and LY25 (his picture E)]: 700 tall and over Previous and Next puzzle are no longer icon-row
     triangles but the three boxes under the buttons, Previous and Next WITH their words (gates 399 and 400 hold that row), so the pair is read
     as an icon row at se only, where it is still the top row's two 44 triangles. Was null (both phones): red at 375x761 since PZ10. */
  ['puzzle-short-top',b=>Z.states['train-step1'](b),[['Previous puzzle'],['Next puzzle']],{nav:['Previous puzzle','Next puzzle']},null,'se'],
  ['puzzle-solved-short',b=>Z.states['train-solved'](b),[['Previous move'],['Hint'],['Show move'],['Reset'],['Flip'],['Next move']],{step:['Previous move','Next move']},null,null],
  ['puzzle-solved-short-top',b=>Z.states['train-solved'](b),[['Previous puzzle'],['Next puzzle']],{nav:['Previous puzzle','Next puzzle']},null,'se'],   /* #557 B2: se only, as puzzle-short-top */
  // RE-KEYED [#555 B3; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18 part (b), his q17 with his q13 A]:
  // upright, the drill's Previous and Next card are in the TOP ROW either side of the count (as Puzzles' and Lessons' are), so the drill is two
  // rows here as puzzle-short is, each one size: the helpers under the board, and the two triangles in pz-toprow. Was one row of five.
  ['drill',drill,[['Hint'],['Show move'],['Reset'],['Flip']],{},DSTORE,null,'[data-ct="drill-row"]'],
  ['drill-top',drill,[['Previous card'],['Next card']],{nav:['Previous card','Next card'],bSe:true},DSTORE,null,'[data-ct="drill-count-row"]'],   /* batch 18 LY24: the pair is the count row under the buttons, 700 tall and over and (his Desk 248 B) under 700 too */
  // RE-KEYED [#555 B2; the lessons job part (b), his q4: Desk 152 A, 153 Yes]: upright, Tactics' Previous and Next motif and Strategy's Previous and
  // Next idea are the TOP ROW either side of 'Motif N of 13' / 'Idea N of 18' (as the drill's are), so they are read in tactics-bar, a pair of one
  // size there (-top rows: TC-R555top holds them in the top row); under the board Tactics keeps Hint and Show answer. (An answered motif's row
  // held nothing until batch 18 LY26, the app audit's item a: it keeps the same three now, Hint switched off - gate 433 TC-LY26h reads that row.)
  ['tactics',b=>D.states.tactics(b),[['Hint'],['Show answer'],['Flip']],{}],
  ['tactics-top',b=>D.states.tactics(b),[['Previous motif'],['Next motif']],{nav:['Previous motif','Next motif'],bSe:true},null,null,'[data-ct="tactics-count-row"]'],   /* batch 18 LY24: the count row under the buttons, 700 tall and over; RE-KEYED batch 18 LY24's short-phone part (his Desk 230 A): under 700 tall too, so the scope is the count row at both heights (was short: tactics-bar) */
  ['tactics-answered-top',answered,[['Previous motif'],['Next motif']],{nav:['Previous motif','Next motif'],bSe:true},null,null,'[data-ct="tactics-count-row"]'],   /* batch 18 LY24: the count row under the buttons, 700 tall and over; RE-KEYED batch 18 LY24's short-phone part (his Desk 230 A): under 700 tall too, so the scope is the count row at both heights (was short: tactics-bar) */
  ['strategy-top',strategy,[['Previous idea'],['Next idea']],{nav:['Previous idea','Next idea'],bSe:true},null,null,'[data-ct="tactics-count-row"]'],   /* batch 18 LY24: the count row under the buttons, 700 tall and over; RE-KEYED batch 18 LY24's short-phone part (his Desk 230 A): under 700 tall too, so the scope is the count row at both heights (was short: tactics-bar) */
  // RE-KEYED [#554 item 116; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, Q28; the lead's 1 Dec
  // note on gate 172's 14 reds]: the lesson's buttons are ONE foot row at every height ([data-ct="lesson-icon-row"]) - in the demo Now I'll try it
  // (the amber start button, the row's primary), Back, Play, Forward, Flip, Analyze, More (under 360 wide Flip and Analyze are More-sheet rows, so
  // se has five); in practice Flip, Hints, Try again (Next lesson at Complete!), Analyze, More. Close is the top row's own control (lesson-close)
  // and the Lesson N of M row's two triangles are their own row. EVERY LESSON ROW IS SCOPED TO ITS CONTAINER (the 7th field): at Complete! there
  // are two buttons named 'Next lesson: ...' - the icon row's slot and the count row's triangle - and an unscoped read took the LOWER one, the
  // count row's 64-wide triangle, and reported it as the icon row's (Flip 67, Hints 67, Next 64), which is the lead's item (3).
  ['lesson-demo',b=>D.states['demo-m1'](b),[["Now I'll try it"],['Back a move'],['Play or pause'],['Forward a move'],['Flip board'],['Analyze this line'],['More for this lesson']],{step:['Back a move','Forward a move'],primary:["Now I'll try it"]},null,'kunal761','[data-ct="lesson-icon-row"]'],
  ['lesson-demo-end',b=>D.states['demo-end'](b),[["Now I'll try it"],['Back a move'],['Play or pause'],['Forward a move'],['Flip board'],['Analyze this line'],['More for this lesson']],{step:['Back a move','Forward a move'],primary:["Now I'll try it"]},null,'kunal761','[data-ct="lesson-icon-row"]'],
  ['lesson-demo-short',b=>D.states['demo-m4'](b),[["Now I'll try it"],['Back a move'],['Play or pause'],['Forward a move'],['More for this lesson']],{step:['Back a move','Forward a move'],primary:["Now I'll try it"]},null,'se','[data-ct="lesson-icon-row"]'],
  // RETIRED ROW batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2 'lessons lose their x'): 'lesson-top' read Close as an
  // icon-row button with the shared RowBtn face. Close is now the top row's standard back corner (TopBack, TOP_BTN's face with its 1px edge, as on
  // every top row), so it is not an icon row and this gate's face does not apply: gate 139 (the top-row corners) and gate 378 TC-LY24a/b hold it.
  ['lesson-practice',b=>D.states['practice-wrong'](b),[['Flip board'],['Hints'],['Try again'],['Analyze this line'],['More for this lesson']],{},null,null,'[data-ct="lesson-icon-row"]'],
  // RE-KEYED [#557 B5, LS22; jobs/one-set-of-move-buttons-in-lessons-2026-12-23]: once practice is over Back a move and Forward a move stand at the row's
  // two ends (the row marked LIVE went), both the solid step triangle, so the finished row is seven at 375 and six at 320, where Analyze is a More-sheet row.
  ['lesson-complete',b=>D.states['practice-complete-closed'](b)/* #555 AUD-L12: the finish card closed, its X gives the footer row back */,[['Back a move'],['Hints'],['Next lesson*'],['Analyze this line'],['More for this lesson'],['Flip board'],['Forward a move']],{step:['Back a move','Forward a move'],nav:['Next lesson*']},null,'kunal761','[data-ct="lesson-icon-row"]'],
  ['lesson-complete-short',b=>D.states['practice-complete-closed'](b),[['Back a move'],['Hints'],['Next lesson*'],['More for this lesson'],['Flip board'],['Forward a move']],{step:['Back a move','Forward a move'],nav:['Next lesson*']},null,'se','[data-ct="lesson-icon-row"]'],
  // RE-KEYED [#555 B2, his q1 final answer (run-answers build__1796689671409-q1-answer-final-tue-8-dec)]: the q17 merge is undone - Lesson N of M
  // and its two triangles are their OWN ROW under the top row on every upright phone, so the row is read inside [data-ct="lesson-count-row"]
  // again (as on main, where it was kunal761 only), at both phones. WAS (q17): inside [data-ct="lesson-top"].
  // RE-KEYED [#555 B2, his rule of 9 Dec (the board is always as big as it can be), q14's option B]: under 700 tall the Lesson N of M row is the
  // More sheet's first row again (as on main, #554 item 116), so at se the row is read with the sheet open; at kunal761 it is under the top row.
  ['lesson-count',async b=>{await D.states['demo-m4'](b);if(await b.page.evaluate(()=>innerHeight<700)){await b.page.locator('button[aria-label="More for this lesson"]').click();await b.settle(600);}},[['Previous lesson*'],['Next lesson*']],{nav:['Previous lesson*','Next lesson*'],bSe:true},null,null,'[data-ct="lesson-count-row"]'],
  ['review-row',b=>RV.states['moves-ply10'](b),[['Previous move'],['Next key moment*','No key moments*'],['Analyze this position'],['Next move']],{step:['Previous move','Next move']}],
  /* RE-KEYED [#557 B6, after PL9 (dc36084b)]: sideways at game over the screen has TWO buttons named More - the four-button row's (land-more) and
     the live row's (play-more, 63.2 wide in a row of six) - and PL9 put the live row under the four, so an unscoped 'More' read the six-row's and
     TC-R237c went red with the four still one size (93.8 each, measured on PL9's merge, trial ef280163c960). The row is read in its own box. */
  /* RE-KEYED [#557 B6, PL9 his Desk 233 B (run-answers-2 v67)]: the four big buttons went - the finished sideways game's buttons join the one row at
     the foot, as upright: Back, Moves, Review, Rematch, More, Flip, Forward, seven 44s. Read inside play-ctlrow. Was the four inside land-over-btns. */
  ['play-over-sideways',async b=>{await P.states['cpu-resigned'](b);await SIDE(b);},[['Back'],['Moves'],['Review'],['Rematch'],['More'],['Flip'],['Forward']],{step:['Back','Forward']},null,'kunal761','[data-ct="play-ctlrow"]'],
  /* RE-KEYED [#557 B2, LY25 (jobs/sideways-drill-and-puzzles-end-the-same-way-clear-of-the-home-bar-2026-12-20, his picture E)]: sideways
     Previous and Next puzzle are the three boxes under the six icons, with their words where they fit (gate 400 holds that row), so the icon row
     read here is the six. Was the six plus the two triangles as one size. */
  ['puzzle-sideways',async b=>{await Z.states['train-step1'](b);await SIDE(b);},[['Previous move'],['Hint'],['Show move'],['Reset'],['Flip'],['Next move']],{step:['Previous move','Next move']},null,'kunal761'],
  /* RE-KEYED batch 18 B8 (the orchestrator's look at the finished screens, 24 Dec 2026): the menu's Share says Share the app beside its icon, as every other row of the menu has words, and the developer's Feedback beside it says Feedback. */
  ['menu-share',b=>M.states['menu-discover'](b),[['Share the app'],['Report a problem']],{words:{'Share the app':'Share the app','Report a problem':'Report a problem'}}],   /* RE-KEYED batch 18 HM26: the developer's Feedback went; everybody's Report a problem, with a flag, has its place */
];
const SKINS=[['classic',{}],['medieval',{ct_skin:'2'},true]];
const ONLY=(process.env.CT_G172_ONLY||'').split(',').filter(Boolean);
const READ=([members,roles,scope])=>{const vw=innerWidth,vh=innerHeight;   /* scope: a container selector; when given, only buttons inside it are members (#554 item 116) */
  const nm=e=>{const a=(e.getAttribute('aria-label')||'').trim();if(a)return a;const t=(e.getAttribute('title')||'').trim();if(t)return t;return (e.innerText||'').replace(/[^\p{L}\p{N}' ]+/gu,' ').replace(/\s+/g,' ').trim();};
  const hit=(n,alts)=>alts.some(x=>x.endsWith('*')?n.startsWith(x.slice(0,-1)):n===x);
  const vis=e=>{const r=e.getBoundingClientRect();if(!(r.width>1&&r.height>1))return false;if(r.top<0||r.bottom>vh+0.5||r.left<-0.5||r.right>vw+0.5)return false;const s=getComputedStyle(e);if(s.visibility==='hidden')return false;
    const c=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!c&&(c===e||e.contains(c));};
  const all=[...document.querySelectorAll('button')].filter(vis).filter(e=>!scope||!!e.closest(scope));
  const out=members.map(alts=>{const c=all.filter(e=>hit(nm(e),alts)).sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top);const e=c[0];if(!e)return {alts,found:false};
    const r=e.getBoundingClientRect(),s=getComputedStyle(e),n=nm(e);
    const svgs=[...e.querySelectorAll('svg')];const shapes=[];
    for(const sv of svgs)for(const g of sv.querySelectorAll('polyline,polygon,path,circle,rect')){const cs=getComputedStyle(g);shapes.push({tag:g.tagName.toLowerCase(),stroke:cs.stroke,fill:cs.fill});}
    return {alts,found:true,name:n,text:(e.innerText||'').trim(),cut:e.scrollWidth>e.clientWidth+1,w:+r.width.toFixed(1),h:+r.height.toFixed(1),top:+r.top.toFixed(1),bg:s.backgroundColor,bi:s.backgroundImage,bw:s.borderTopWidth,bs:s.borderTopStyle,rad:s.borderTopLeftRadius,pressed:e.getAttribute('aria-pressed'),shapes};});
  return {out,vw,vh,ac:getComputedStyle(document.getElementById('root')||document.body).fontFamily.split(',')[0].replace(/["']/g,'')};};
// #553 card 70 (jobs/one-set-of-navigation-symbols-means-one-thing-everywhere-in-the-app-2026-11-23): RE-PINNED to his new standard - a step
// member paints the SOLID white triangle (a polygon filled rgb(255,255,255), no chevron line, nothing blue), a previous/next member the HOLLOW
// white triangle with a bar at its outer end (a polygon with no fill and a white stroke, plus a filled rect, nothing blue). Blue is Play's alone.
const _none=f=>!f||f==='none'||/rgba\(0, 0, 0, 0\)/.test(f);const _blue=m=>m.shapes.some(x=>/rgb\(91, 155, 213\)/.test(x.fill+' '+x.stroke));
const isStep=m=>m.shapes.some(x=>x.tag==='polygon'&&x.fill==='rgb(255, 255, 255)')&&!m.shapes.some(x=>x.tag==='polyline'||(x.tag==='polygon'&&_none(x.fill)))&&!_blue(m);
const isNav=m=>m.shapes.some(x=>x.tag==='polygon'&&_none(x.fill)&&x.stroke==='rgb(255, 255, 255)')&&m.shapes.some(x=>x.tag==='rect'&&!_none(x.fill))&&!m.shapes.some(x=>x.tag==='polyline'||(x.tag==='polygon'&&!_none(x.fill)))&&!_blue(m);
const inRole=(m,list)=>!!list&&list.some(x=>x.endsWith('*')?m.name.startsWith(x.slice(0,-1)):m.name===x);
L.run(async()=>{
  if(!require('../drive/switch-names')(L,'CT_G172_ONLY',ROWS.map(r=>r[0])))return;   // a name it does not have ends the test red, in one sentence
  await L.serve();   // two first launches at once would each start the bundle's server
  // ONE LAUNCH PER SCREEN STATE [#555 B2, jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18]: rows that enter the SAME
  // state (the same entry step and the same seeded store, e.g. puzzle-short and puzzle-short-top, drill and drill-top, lesson-top and
  // lesson-count) are read from ONE launch, entered once and settled once. READ only reads the page, so a second row's reading sees the
  // state the first one saw; every row keeps every assertion, with the same text. Was one launch per row (631 s working, gate-seconds-555.tsv).
  for(const geo of ['kunal761','se'])for(const [skin,sstore,pro] of SKINS){
    const groups=new Map();
    for(const row of ROWS){const [key,enter,,,xstore,onlyGeo]=row;if(ONLY.length&&!ONLY.includes(key))continue;if(onlyGeo&&onlyGeo!==geo)continue;
      const gk=String(enter)+'|'+JSON.stringify(xstore||null);if(!groups.has(gk))groups.set(gk,[]);groups.get(gk).push(row);}
    for(const rows of groups.values())ST.play(rows[0][0]+' '+skin+' '+geo,async()=>{
    const [key0,enter,,,xstore]=rows[0];
    const b=await L.launch(L.geoOpts({geo,name:'g172-'+key0+'-'+skin+'-'+geo,pro:!!pro,store:{...sstore,...(xstore||{})}}));await b.open();let ok=true,err='';
    try{await enter(b);await b.settle(700);}catch(e){ok=false;err=e.message;}
    for(const [key,,members,roles,,,scope] of rows){
    const tag=(L.geoIs(geo,375,761)?'375x761':'320x568')+' '+skin+' '+key;
    const tall=L.geoIs(geo,375,761);const sc=(scope&&typeof scope==='object')?(tall?scope.tall:scope.short):scope;   /* batch 18 LY24: a row whose container depends on the phone's height */
    const r=await b.page.evaluate(READ,[members,roles,sc||null]);
    const ms=r.out;
    L.say(ok&&ms.every(m=>m.found),'TC-R237a '+tag+' PRECONDITION the state is reached and every member is on screen and takes a tap ('+ms.map(m=>m.found?m.name:'MISSING '+m.alts.join('|')).join(', ')+'; skin font '+r.ac+')',{err,ms:ms.map(m=>({n:m.name||m.alts,f:m.found}))});
    const fm=ms.filter(m=>m.found);const row=fm.filter(m=>!inRole(m,roles.start));
    const worded=row.filter(m=>/[\p{L}\p{N}]/u.test(m.text));
    /* RE-KEYED batch 18 B2 (the lead's ruling of 23 Dec on this gate's ten reds; LY21, his Desk 229 A, 230 A and 244 B): the drill's, Tactics', Strategy's and
       the lesson's Previous and Next are Puzzles' three-box row now, which carries the words Previous and Next where they fit - at 375 wide they do
       (gate 406 holds that row), so on those five rows (roles.bSe) this line is read on the narrow phone only, where the words have gone, as
       puzzle-short-top is since PZ10. Every other row and every other line (a, c, d, e) is read at both phones as before. Was red at 375x761 on
       drill-top, tactics-top, tactics-answered-top, strategy-top and lesson-count in both skins (463/10 on trial 9c33d2944678; the same ten on the run head). */
    if(roles.bSe&&tall)L.note('TC-R237b '+tag+' NOT READ at 375x761: this row is the three-box row, whose ends carry their words at this width ('+row.map(m=>JSON.stringify(m.text)).join(', ')+'); read at 320x568');
    else if(roles.words){const W=roles.words,say=worded.map(m=>m.name+': '+JSON.stringify(m.text)+(m.cut?' CUT':'')+(m.shapes.length?'':' NO ICON')).join(', ');
      L.say(fm.length===ms.length&&worded.length===Object.keys(W).length&&worded.every(m=>W[m.name]===m.text.replace(/\s+/g,' ')&&!m.cut&&m.shapes.length>0),'TC-R237b '+tag+' the row that has words says them whole beside its icon, and no other button of it shows a word ('+(say||'none')+')',worded.map(m=>({n:m.name,t:m.text,cut:m.cut})));}
    else L.say(fm.length===ms.length&&row.length>0&&worded.length===0,'TC-R237b '+tag+' no row button shows a word ('+(worded.length?worded.map(m=>JSON.stringify(m.text)).join(', '):'none of '+row.length)+')',worded.map(m=>({n:m.name,t:m.text})));
    const ws=row.map(m=>m.w),hs=row.map(m=>m.h);
    const one=row.length>0&&(!!roles.words||Math.max(...ws)-Math.min(...ws)<=1)&&Math.max(...hs)-Math.min(...hs)<=1;   /* a row with words in it: one height, the widths follow the words */
    L.say(fm.length===ms.length&&row.length>0&&row.every(m=>m.w>=43.5&&m.h>=43.5)&&one,'TC-R237c '+tag+' every row button is at least 44x44 and all are one size ('+row.map(m=>m.name+' '+m.w+'x'+m.h).join('; ')+')',row.map(m=>[m.name,m.w,m.h]));
    const face=m=>(inRole(m,roles.primary)||(m.pressed==='true')||m.bg==='rgba(255, 255, 255, 0.08)')&&m.bi==='none'&&(m.bs==='none'||parseFloat(m.bw)===0)&&m.rad==='12px';
    const bad=row.filter(m=>!face(m));
    L.say(fm.length===ms.length&&row.length>0&&bad.length===0,'TC-R237d '+tag+' every row button has the shared face ('+(bad.length?bad.map(m=>m.name+' bg '+m.bg+(m.bi!=='none'?' gradient':'')+' border '+m.bw+' r'+m.rad).join('; '):'all '+row.length)+')',bad);
    /* RE-KEYED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): 700 tall and over (375x761) the pair is the count row
       UNDER the buttons (below the board, its top past 600), and the top row is one line; under 700 (320x568) it stays in the top row */
    /* RE-KEYED batch 18 LY24's short-phone part (his Desk 227 and Desk 230 A): under 700 tall Puzzles' and Tactics' (and Strategy's) pair is the count row
       under the buttons too (its top 516 at 320x568, under the board); the mistakes drill too since his Desk 248 B */
    const under=true;   /* batch 18 LY24 (his Desk 248 B): the drill's pair is the count row under the buttons on a short phone too */
    if(/-top$/.test(key))L.say(fm.length===ms.length&&row.length>0&&row.every(m=>tall?m.top>600:under?m.top>400:m.top<70),'TC-R555top '+tag+' the pair is in the '+(tall?'count row under the buttons (batch 18 LY24)':under?'count row under the buttons (batch 18 LY24, short phones)':'TOP row, not under the board')+' ('+row.map(m=>m.name+' top '+m.top).join('; ')+')',row.map(m=>[m.name,m.top]));   // #555 B1: on every upright phone (part (c)); the five-and-two split above is green on the tree before without this
    const st=fm.filter(m=>inRole(m,roles.step)),nv=fm.filter(m=>inRole(m,roles.nav));
    if(st.length||nv.length||roles.step||roles.nav){
      const want=(roles.step?roles.step.length:0)+(roles.nav?roles.nav.filter(x=>members.some(a=>a.includes(x))).length:0);
      const badA=[...st.filter(m=>!isStep(m)).map(m=>m.name+' (step) draws '+JSON.stringify(m.shapes.map(x=>x.tag+':'+x.stroke+'/'+x.fill))),...nv.filter(m=>!isNav(m)).map(m=>m.name+' (prev/next) draws '+(m.shapes.length?JSON.stringify(m.shapes.map(x=>x.tag+':'+x.stroke+'/'+x.fill)):JSON.stringify(m.text)))];
      L.say(fm.length===ms.length&&(st.length+nv.length)>0&&badA.length===0,'TC-R237e '+tag+' each step arrow is the solid white triangle and each previous/next the hollow triangle with a bar (card 70) ('+(badA.length?badA.join('; '):st.length+' step, '+nv.length+' prev/next')+')',{badA,want});
    }
    L.say(b.errs.length===0,'TC-R237 '+tag+' zero app errors',b.errs.slice(0,3));
    }
    await b.close();});}
  await ST.all();
});
