'use strict';
// gates/regress/460-rook-and-knight-mate-the-king-picks-its-replies.js - ROOK AND KNIGHT MATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES. US-R278 / TC-LS-460a..i.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks its own replies and any
// move that keeps the win is accepted, as in Two Bishops Mate"]. Until now the lesson played one fixed line: LS11 measured that it
// refused 1.Rh6+ ("isn't the line"), which mates as fast as the book's own 1.Ne5. Judged by the engine's look, as Two Bishops Mate is, it kept moves after which the king attacks both pieces
// (half a percent of the moves that leave nothing to take), and then refused every move there was; and in 1 position of 22 its hint gave a piece away, which the lesson refuses.
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761 (375x761, his phone). The truth is
// gates/lone-king-table.js, the exact number of moves to the mate that keeps every piece, in every position. No engine anywhere, so a run is the same on every machine.
// The lettered cases a to i are the ones all four lessons share, described and made in gates/drive/exact-mate.js: a the lesson and its demo, b the failure line (the rook left, and king and
// knight cannot mate), c the app's table, d every move of many positions judged, e practice opens, f a run off the book from 1.Rh6+, g the words after every kept move, h the refusals met in
// play (the knight left to the king: "this mate needs both the rook and the knight", because the rook alone still wins; the rook left: "the mate needs it"; stalemate; and a move that leaves
// nothing to take, after which the king attacks both pieces and one is lost), i two runs by the hints alone.
// CT_B460 picks blocks (n node, a off the book, b refusals, c hints); default all.
const {run}=require('../drive/exact-mate');
run({id:'460',file:'460-rook-and-knight-mate-the-king-picks-its-replies',name:'Rook & Knight Mate',start:'8/8/4k3/8/4K3/5N2/8/7R w - - 0 1',key:'rn',longest:15,slack:1,opens:/^Your move.*· move 1\b/,lost:true,
  first:'Rh6+',firstCost:1,kinds:[{hang:'n'},{hang:'r'},{stale:1},{gone:1}],needs:{n:'this mate needs both the rook and the knight',r:'the mate needs it'},
  fail:(f,last)=>({ok:!!last.take&&last.take.t==='r'&&last.cost==null&&f.left==='bk,wk,wn'&&f.mate==null,say:'its last white move ('+last.san+') leaves the rook on '+(last.take&&last.take.sq)+' for the king to take, and king and knight are left: a draw, as its words say'})});
