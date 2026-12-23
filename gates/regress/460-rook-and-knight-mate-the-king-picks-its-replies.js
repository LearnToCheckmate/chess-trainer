'use strict';
// gates/regress/460-rook-and-knight-mate-the-king-picks-its-replies.js - ROOK AND KNIGHT MATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES. US-R278 / TC-LS-460a..j.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks its own replies and any
// move that keeps the win is accepted, as in Two Bishops Mate"]. Until now the lesson played one fixed line: LS11 measured that it
// refused 1.Rh6+ ("isn't the line"), which mates as fast as the book's own 1.Ne5. Judged by the engine's look, as Two Bishops Mate was until LS24, it kept moves after which the king attacks both pieces
// (half a percent of the moves that leave nothing to take), and then refused every move there was; and in 1 position of 22 its hint gave a piece away, which the lesson refuses.
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761 (375x761, his phone). The truth is
// gates/lone-king-table.js, the exact number of moves to the mate that keeps every piece, in every position. No engine anywhere, so a run is the same on every machine.
// The lettered cases a to i are the ones all four lessons share, described and made in gates/drive/exact-mate.js: a the lesson and its demo, b the failure line (the rook left, and king and
// knight cannot mate), c the app's table, d every move of many positions judged, e practice opens, f a run off the book from 1.Rh6+, g the words after every kept move, h the refusals met in
// play (the knight left to the king: "this mate needs both the rook and the knight", because the rook alone still wins; the rook left: "the mate needs it"; stalemate; and a move that leaves
// nothing to take, after which the king attacks both pieces and one is lost), i two runs by the hints alone. This lesson's own, for all four, because the code is one:
//   TC-LS-460j a run closed two moves in and opened again from its row after the app was loaded anew (LS18, gate 479) stands where it was, with its note, and the king goes on: the next
//             move is answered from the table, which was worked out again.
// CT_B460 picks blocks (n node, a off the book, b refusals, c hints, d closed and opened again); default all.
const {run,L,M}=require('../drive/exact-mate');
run({id:'460',file:'460-rook-and-knight-mate-the-king-picks-its-replies',name:'Rook & Knight Mate',start:'8/8/4k3/8/4K3/5N2/8/7R w - - 0 1',key:'rn',longest:15,slack:1,opens:/^Your move.*· move 1\b/,lost:true,blocks:'nabcd',
  first:'Rh6+',firstCost:1,kinds:[{hang:'n'},{hang:'r'},{stale:1},{gone:1}],needs:{n:'this mate needs both the rook and the knight',r:'the mate needs it'},
  fail:(f,last)=>({ok:!!last.take&&last.take.t==='r'&&last.cost==null&&f.left==='bk,wk,wn'&&f.mate==null,say:'its last white move ('+last.san+') leaves the rook on '+(last.take&&last.take.sq)+' for the king to take, and king and knight are left: a draw, as its words say'}),
  more:async({ON,go,practice})=>{if(ON.includes('d'))await go('j','g460-kept',async(b)=>{const P=await practice(b,{demo:false});const r1=await P.play('Rh6+'),r2=await P.play((M.quickest(P.g)||{}).m||'(no move)');const n0=await M.note(b),b0=await M.still(b);
    await b.open();await b.settle(900);await M.D.openLesson(b,'Endgames',/^Rook & Knight Mate$/,{keep:true});const t0=Date.now();let n1='',said=false;for(let i=0;i<800;i++){n1=await M.note(b);if(/getting ready/.test(n1))said=true;else if(said||i>12)break;await b.page.waitForTimeout(40);}const b1=await M.still(b);
    L.say(r1.kept&&r2.kept&&n0.length>0&&n1===n0&&!!b1&&!!b0&&JSON.stringify(b1.pieces)===JSON.stringify(b0.pieces),'TC-LS-460j two moves in (1.'+r1.san+' '+r1.reply+' 2.'+r2.san+' '+r2.reply+'), the app loaded anew and the lesson opened from its row: the same position and the same note ("'+n1+'"), after '+((Date.now()-t0)/1000).toFixed(1)+' s'+(said?' in which it says that the king is getting ready':''),{before:n0,after:n1,said});
    const r3=await P.play((M.quickest(P.g)||{}).m||'(no move)');L.say(r3.kept===true&&r3.replyLegal===true&&r3.boardOk===true&&r3.longest===true&&new RegExp('Mate in '+r3.mateNow+' now\\.').test(r3.rest||''),'TC-LS-460j and it goes on from there: '+r3.san+' is kept, the king answers '+r3.reply+', as long a defence as any, and the note says how far the mate is ("'+r3.note+'")',{note:r3.note,boardOk:r3.boardOk});});}});
