'use strict';
// gates/regress/458-two-rook-mate-the-king-picks-its-replies.js - TWO-ROOK CHECKMATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES. US-R278 / TC-LS-458a..j.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks its own replies and any
// move that keeps the win is accepted, as in Two Bishops Mate"]. Until now the lesson played one fixed line and refused every other
// move ("isn't the line"), 1.Ra5+ included.
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761 (375x761, his phone). The truth is
// gates/lone-king-table.js, the exact number of moves to the mate that keeps every piece, in every position. No engine anywhere, so a run is the same on every machine.
// The lettered cases a to i are the ones all four lessons share, described and made in gates/drive/exact-mate.js: a the lesson and its demo, b the failure line (the king takes a rook, and one
// rook still mates), c the app's table, d every move of many positions judged, e practice opens, f a run off the book from 1.Ra5+, g the words after every kept move, h the refusals met in
// play (a rook left to the king, stalemate), i two runs by the hints alone. This lesson's own:
//   TC-LS-458j (node) what the refusal says is lost: "this mate needs both rooks" (one rook still wins), "both the rook and the knight" when the knight is lost beside a rook, and "the mate
//             needs it" when what is left cannot mate.
// CT_B458 picks blocks (n node, a off the book, b refusals, c hints); default all.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=42 red=27 scope=trial:52420afe6556 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23--two-rook.json, break two-rooks-go-back-to-one-fixed-line: the lesson loses its king and its stages, as it was before this job: practice plays the script, 1.Ra5+ is refused as not the line and the king has no replies of its own - red: TC-LS-458a, TC-LS-458e, TC-LS-458f, TC-LS-458g, TC-LS-458h, TC-LS-458i; the real code (bundle 9112a72c73a1) 42 of 42 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=42 red=4 scope=trial:8c62fc74a8b2 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23--two-rook.json, break a-piece-left-to-the-king-is-let-through: the app's own check no longer sees a piece the king can take: the table still finds the mate gone, but the refusal no longer names the piece, its square and what the mate needs - red: TC-LS-458d, TC-LS-458j, TC-LS-458h; the real code (bundle 9112a72c73a1) 42 of 42 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=42 red=4 scope=trial:1faed1f9fd4b how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23--two-rook.json, break the-app-never-notices-the-run-left-the-book: the run counts as on the demo whatever the king answers: the demo's notes are shown over positions they do not describe, and the hint is the demo's next move instead of a quickest one - red: TC-LS-458g, TC-LS-458i; the real code (bundle 9112a72c73a1) 42 of 42 in the same run
const {run}=require('../drive/exact-mate');
run({id:'458',file:'458-two-rook-mate-the-king-picks-its-replies',name:'Two-Rook Checkmate',start:'8/8/8/3k4/R7/8/8/6KR w - - 0 1',key:'rr',longest:7,stages:['edge','mate'],opens:/^Stage 1 of 2 · The ladder: /,
  first:'Ra5+',firstCost:1,kinds:[{hang:'r'},{stale:1}],needs:{r:'this mate needs both rooks'},
  fail:(f,last)=>({ok:!!last.take&&last.take.t==='r'&&f.left==='bk,wk,wr'&&f.mate!=null,say:'its last white move ('+last.san+') leaves the rook on '+(last.take&&last.take.sq)+' for the king to take; one rook is left, which still mates, as its words say'}),
  node:({id,H,E})=>{const {L}=require('../drive/exact-mate');
    // a piece left next to the king, and what is still on the board beside it: the end of the refusal the player reads
    const N=[['8/8/R7/1k5R/8/8/8/6K1 b - - 0 1','a6','this mate needs both rooks'],['8/8/8/1k6/1N6/8/8/R5K1 b - - 0 1','b4','this mate needs both the rook and the knight'],['8/8/8/1k6/1R6/8/8/N5K1 b - - 0 1','b4','the mate needs it'],['8/8/8/1k6/1B6/8/8/B5K1 b - - 0 1','b4','the mate needs it'],['8/8/8/1k6/1Q6/8/8/6K1 b - - 0 1','b4','the mate needs it']]
      .map(([fen,sq,want])=>{const g=E.fromFEN(fen),v=H.freeSyncVerdict(g);return {fen,sq,want,why:v.why,at:v.sq,got:v.ok?null:H.freeNeeds(g.board,'w',v)};});
    L.say(N.every(x=>x.why==='hangs'&&x.at===x.sq&&x.got===x.want),id+'j what a piece left to the king costs is said truly: '+N.map(x=>x.got).join('; '),N);}});
