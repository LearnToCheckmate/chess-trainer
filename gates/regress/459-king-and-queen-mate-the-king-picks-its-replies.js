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
//   TC-LS-459k [batch 18, B9] a run that goes round in a circle: the second time a position comes up the note says so, and the third time is a draw by repetition that ends the run and banks nothing, in the
//             words the lessons in stages use (gate 156 TC-LS-076). For all five mates on the table, because the code is one; until then such a run went on without a word.
// CT_B459 picks blocks (n node, a off the book, b refusals, c hints, d round in a circle); default all.
const {run,L,M}=require('../drive/exact-mate');
run({id:'459',file:'459-king-and-queen-mate-the-king-picks-its-replies',name:'King & Queen Mate',start:'8/8/4k3/8/4K3/8/3Q4/8 w - - 0 1',key:'q',longest:10,stages:['edge','mate'],opens:/^Stage 1 of 2 · Box it in: /,
  first:'Qd5+',firstCost:1,kinds:[{hang:'q'},{stale:1}],hang:'Qd6+',needs:{q:'the mate needs it'},met:40,blocks:'nabcd',
  fail:(f,last)=>({ok:f.status==='stalemate'&&f.turn==='b'&&f.left==='bk,wk,wq',say:'its last white move ('+last.san+') is stalemate with the queen still on the board, as its words say'}),
  more:async({ON,E,go,practice,line})=>{if(ON.includes('d'))await go('k','g459-circle',async(b)=>{const P=await practice(b,{demo:false});P.onRow=async(r)=>{if(!r.kept)await b.shot('g459-third-time');};
    const R=await P.circle({first:'Qd5+'});L.note('TC-LS-459k the run: '+line(R.rows));const k=R.rows,at=R.at||0,[a1,b1,a2,b2]=k.slice(at),again=/ This position has come up before: a third time is a draw by repetition\.$/;
    // the position the circle comes back to, and the king's answer that brings it back the third time, by the gate's own move code
    const home=a1&&a1.fen,g=b2&&E.fromFEN(b2.fen+' w - - 0 1'),m=g&&M.bySan(g,b2.san),ng=m&&E.makeMove(g,m),rs=b2&&(/: the king answers (\S+), and this position/.exec(b2.note)||[])[1],rm=rs&&M.bySan(ng,rs),back=rm&&E.makeMove(ng,rm);
    L.say(!!R.circle&&k.length===at+4&&k.slice(0,at+3).every(r=>r.kept&&r.replyLegal&&r.boardOk)&&b1.fen!==home&&a2.fen===home&&b2.fen===b1.fen,'TC-LS-459k PRECONDITION '+(R.circle?R.circle.join(' and ')+' bring the position back: after '+at+' move(s) it comes up a second and a third time':'no two moves that bring the position back were found'),{circle:R.circle,rows:k.map(r=>r.fen)});
    L.say(!!b1&&[...k.slice(0,at),a1].every(r=>!/come up/.test(r.note))&&again.test(b1.rest)&&again.test(a2.rest),'TC-LS-459k the second time a position comes up the note says so, and not before: "'+(b1&&b1.note)+'"',{first:a1&&a1.note,second:a2&&a2.note});
    const now=await M.still(b),shows=(x,z)=>{const got=P.decode(x),want=M.mapOf(z);return Object.keys(got).length===Object.keys(want).length&&Object.keys(want).every(q=>got[q]===want[q]);};L.say(!!b2&&!b2.kept&&!!back&&M.place(back)===home&&b2.note.indexOf('✗ '+b2.san+': the king answers '+rs+', and this position has now come up three times: a draw by repetition. Tap ↻ Try again.')===0&&shows(now,back),'TC-LS-459k the third time it is a draw: the note says so in the words of the lessons in stages, and the board shows the position ("'+(b2&&b2.note)+'")',{back:back&&M.place(back),board:P.decode(now)});
    const q=back&&M.quickest(back),sq=q&&M.sqs(q.m);if(sq)await b.move(sq[0],sq[1],500);const after=await M.still(b),d=await M.days(b,'King & Queen Mate');
    L.say(!!q&&JSON.stringify(after.pieces)===JSON.stringify(now.pieces)&&d===0,'TC-LS-459k and the run is over: another move ('+(q&&q.san)+') is not taken, and nothing is banked',{days:d});});},
  node:({id,S,E})=>{const bad=[];let asked=0;
    for(const [kr,kc] of [[0,0],[0,7],[7,0],[7,7]])for(const [dr,dc] of [[1,2],[2,1]]){const qr=kr?7-dr:dr,qc=kc?7-dc:dc;for(let w=0;w<64;w++){const wr=w>>3,wc=w&7;if((wr===qr&&wc===qc)||Math.max(Math.abs(wr-kr),Math.abs(wc-kc))<=1)continue;
      const g=E.fromFEN('8/8/8/8/8/8/8/8 b - - 0 1');g.board[kr][kc]={c:'b',t:'k'};g.board[qr][qc]={c:'w',t:'q'};g.board[wr][wc]={c:'w',t:'k'};asked++;const st=E.getStatus(g);if(st!=='stalemate')bad.push(M.place(g)+' '+st);}}
    L.say(asked===8*59&&bad.length===0&&/a queen a knight's move from the corner is stalemate/.test(S.plans||''),id+'j the plan says a queen a knight\'s move from the corner is stalemate, and it is: in all four corners, on both such squares, wherever the white king stands ('+asked+' positions)',{asked,bad:bad.slice(0,5),plans:(S.plans||'').slice(0,160)});}});
