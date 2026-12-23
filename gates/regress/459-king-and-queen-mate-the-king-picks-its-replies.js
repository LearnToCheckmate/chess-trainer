'use strict';
// gates/regress/459-king-and-queen-mate-the-king-picks-its-replies.js - KING AND QUEEN MATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES. US-R278 / TC-LS-459a..j.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks its own replies and any
// move that keeps the win is accepted, as in Two Bishops Mate"]. Until now the lesson played one fixed line of five moves and
// refused every other move ("isn't the line"), a safe check with the queen included.
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761 (375x761, his phone). The truth is
// gates/lone-king-table.js, the exact number of moves to the mate that keeps every piece, in every position. No engine anywhere, so a run is the same on every machine.
// The lettered cases a to i are the ones all four lessons share, described and made in gates/drive/exact-mate.js: a the lesson and its demo, b the failure line (stalemate with the queen on the
// board), c the app's table, d every move of many positions judged, e practice opens, f a run off the book from 1.Qd5+, g the words after every kept move, h the refusals met in play (1.Qd6+,
// where the king takes the queen, and stalemate), i two runs by the hints alone. This lesson's own:
//   TC-LS-459j (node) the plan's claim, on all four corners and wherever the white king stands: a queen a knight's move from a king in the corner is stalemate. The old plan said a queen a
//             knight's move away never stalemates.
// CT_B459 picks blocks (n node, a off the book, b refusals, c hints); default all.
const {run}=require('../drive/exact-mate');
run({id:'459',file:'459-king-and-queen-mate-the-king-picks-its-replies',name:'King & Queen Mate',start:'8/8/4k3/8/4K3/8/3Q4/8 w - - 0 1',key:'q',longest:10,stages:['edge','mate'],opens:/^Stage 1 of 2 · Box it in: /,
  first:'Qd5+',firstCost:1,kinds:[{hang:'q'},{stale:1}],hang:'Qd6+',needs:{q:'the mate needs it'},met:40,
  fail:(f,last)=>({ok:f.status==='stalemate'&&f.turn==='b'&&f.left==='bk,wk,wq',say:'its last white move ('+last.san+') is stalemate with the queen still on the board, as its words say'}),
  node:({id,S,E})=>{const {L,M}=require('../drive/exact-mate');const bad=[];let asked=0;
    for(const [kr,kc] of [[0,0],[0,7],[7,0],[7,7]])for(const [dr,dc] of [[1,2],[2,1]]){const qr=kr?7-dr:dr,qc=kc?7-dc:dc;for(let w=0;w<64;w++){const wr=w>>3,wc=w&7;if((wr===qr&&wc===qc)||Math.max(Math.abs(wr-kr),Math.abs(wc-kc))<=1)continue;
      const g=E.fromFEN('8/8/8/8/8/8/8/8 b - - 0 1');g.board[kr][kc]={c:'b',t:'k'};g.board[qr][qc]={c:'w',t:'q'};g.board[wr][wc]={c:'w',t:'k'};asked++;const st=E.getStatus(g);if(st!=='stalemate')bad.push(M.place(g)+' '+st);}}
    L.say(asked===8*59&&bad.length===0&&/a queen a knight's move from the corner is stalemate/.test(S.plans||''),id+'j the plan says a queen a knight\'s move from the corner is stalemate, and it is: in all four corners, on both such squares, wherever the white king stands ('+asked+' positions)',{asked,bad:bad.slice(0,5),plans:(S.plans||'').slice(0,160)});}});
