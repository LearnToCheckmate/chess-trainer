'use strict';
// gates/regress/459-king-and-queen-mate-the-king-picks-its-replies.js - KING AND QUEEN MATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES. US-R107 / TC-LS-459a..i.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks
// its own replies and any move that keeps the win is accepted, as in Two Bishops Mate"]. Until now the lesson played one fixed line of five moves and
// refused every other move ("isn't the line"), a safe check with the queen included.
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761
// (375x761, his phone). The truth is gates/lone-king-table.js, the exact number of moves to mate in every position: no engine of the gate's own.
//   TC-LS-459a (node) the lesson has a free defender and two stages that keep only the engine's test and close on the edge, then mate; its demo is a
//             quickest mate against a king that defends as long as it can, one note a move; stage 1 closes where this gate's own flood says.
//   TC-LS-459b (node) the failure line is legal and ends in stalemate with the queen on the board.
//   TC-LS-459c (node) the app's check on every legal move of the positions met in 24 games: a move it passes is still a win by the exact table and
//             leaves nothing to take; a move it refuses is stalemate or leaves the piece it names. And over every position of the ending: with nothing for the king
//             to take and a move for it to make there is always a forced mate, which is why no other move is refused here (lessons.js anyWin).
//   TC-LS-459d (node) the plan's claim, on all four corners and wherever the white king stands: a queen a knight's move from a king in the corner is
//             stalemate. The old plan said a queen a knight's move away never stalemates.
//   TC-LS-459e practice opens on the lesson's position and on stage 1's goal, with no line-length strip, on a board that stands where the demo's did.
//   TC-LS-459f a run that leaves the book with 1.Qd5+ and goes on with moves that are neither the book's nor the quickest: every move is one the exact
//             table says still wins, every one is kept, the king answers each with a legal move that the board shows, and it ends in a flawless mate that banks the day.
//             One of them makes the mate at least three moves longer; Two Bishops Mate would refuse it, here it is kept and the note says that the mate is further away.
//   TC-LS-459g the words fit the board: after every kept move the note names the king's own reply, a lesson note shows only while move and reply are the
//             demo's (off the book none does), and the stage closes on the move after which this gate's own flood finds the king shut in on the edge.
//   TC-LS-459h the two refusals: 1.Qd6+, where the king takes the queen, and a stalemate met in play. Each says why, truly, and the board does not
//             move; the run still mates, and banks nothing.
//   TC-LS-459i two runs by the hints alone, one from the first move and one after 1.Qd5+ has left the book (there the hint is the engine's): a pair of
//             squares is painted at every move, each is a legal move, none is refused, and both end in mate.
// CT_B459 picks blocks (n node, a off the book, b refusals, c hints); default all. The mate's own numbers are printed, not pinned to one engine's choices:
// on a phone the engine is timed, and which of two equal answers it gives can differ.
const L=require('../lib');
const M=require('../drive/free-mate');
const NAME='King & Queen Mate',START='8/8/4k3/8/4K3/8/3Q4/8 w - - 0 1',FIRST='Qd5+',HANG='Qd6+';
const ON=(process.env.CT_B459||'nabc');
const S=M.lesson(NAME);
const secs=(a)=>{const x=(a||[]).filter(v=>v>0).slice().sort((p,q)=>p-q);return x.length?(x[x.length>>1]/1000).toFixed(1)+' s in the middle, '+(x[x.length-1]/1000).toFixed(1)+' s at most':'none';};
const line=(rows)=>rows.map(r=>r.n+'.'+r.san+(r.refused?' REFUSED':'')+(r.reply?' '+r.reply:'')).join(' ');
L.run(async()=>{
  const H=M.app();
  if(ON.includes('n')){
    L.say(!S.missing&&!H.missing,'TC-LS-459 PRECONDITION lessons.js has "'+NAME+'" and chess.jsx declares the app\'s own check, sentence and stage functions',{missing:H.missing||null});
    const ST=S.stages||[];
    L.say(S.defender==='free'&&S.fen===START&&ST.length===2&&ST.every(x=>x&&x.name&&x.goal&&x.rule&&JSON.stringify(x.keep)==='["net"]')&&ST[0].done==='edge'&&ST[1].done==='mate','TC-LS-459a '+NAME+' has a king that picks its own replies, from '+START+', in two stages that keep only the engine\'s test and close on the edge, then mate',{defender:S.defender||null,stages:ST.map(x=>x.name+' '+JSON.stringify(x.keep)+' '+x.done)});
    if(!H.missing){
      const B=M.book(S,H);
      L.say(B.ok&&B.end==='checkmate'&&B.rows.length===B.start&&B.rows.every(r=>r.cost===0&&!r.take&&r.longest!==false)&&(S.notes||[]).length===S.line.length,'TC-LS-459a the demo is a quickest mate ('+B.start+' moves by the exact table) against a king whose every answer holds out as long as it can, with a note for every move: '+B.rows.map(r=>r.san+(r.reply?' '+r.reply:'')).join(' '),B.rows);
      L.say(B.closed!=null&&B.closed===B.own,'TC-LS-459a on the demo the app closes stage 1 at ply '+B.closed+', the first white move after which every square the king can walk to is on the edge by this gate\'s own flood (ply '+B.own+')',{app:B.closed,own:B.own});
      const F=M.fails(S),f=F[0]||{};const last=(f.marks||[])[f.marks?f.marks.length-1:0]||{};
      L.say(F.length>=1&&F.every(x=>x.ok)&&f.status==='stalemate'&&f.turn==='b'&&f.left==='bk,wk,wq','TC-LS-459b the failure line "'+f.name+'" is legal with a note for every move, and its last white move ('+last.san+') is stalemate with the queen still on the board, as its words say',F);
      const W=M.sweep(S,H,{games:24});
      L.say(W.positions>=80&&W.stalemate>=5&&W.hangs>=100,'TC-LS-459c DENOMINATOR the app\'s check was asked about '+W.moves+' moves in '+W.positions+' positions of 24 games: '+W.stalemate+' stalemates and '+W.hangs+' pieces left were refused');
      L.say(W.passed>0&&W.drawPassed.length===0&&W.missed.length===0,'TC-LS-459c every one of the '+W.passed+' moves it passes still wins by the exact table and leaves nothing for the king to take',{throwAway:W.drawPassed.slice(0,5),missed:W.missed.slice(0,5)});
      const Z=M.T.quiet('q');L.say(S.anyWin===true&&Z.positions>20000&&Z.draws===0,'TC-LS-459c over the whole ending, '+Z.positions+' positions with the king to move and nothing to take, '+Z.draws+' are no forced mate: every move that is not stalemate and leaves nothing to take still wins, so the lesson refuses no other (anyWin)',Z);
      L.say(W.wrongRefusal.length===0,'TC-LS-459c every one of the '+(W.stalemate+W.hangs)+' moves it refuses is stalemate, or leaves the piece it names where the king can take it',W.wrongRefusal.slice(0,5));
      const bad=[];let asked=0;for(const [kr,kc] of [[0,0],[0,7],[7,0],[7,7]])for(const [dr,dc] of [[1,2],[2,1]]){const qr=kr?7-dr:dr,qc=kc?7-dc:dc;for(let w=0;w<64;w++){const wr=w>>3,wc=w&7;if((wr===qr&&wc===qc)||Math.max(Math.abs(wr-kr),Math.abs(wc-kc))<=1)continue;
        const g=M.E.fromFEN('8/8/8/8/8/8/8/8 b - - 0 1');g.board[kr][kc]={c:'b',t:'k'};g.board[qr][qc]={c:'w',t:'q'};g.board[wr][wc]={c:'w',t:'k'};asked++;const st=M.E.getStatus(g);if(st!=='stalemate')bad.push(M.place(g)+' '+st);}}
      L.say(asked===8*59&&bad.length===0&&/a queen a knight's move from the corner is stalemate/.test(S.plans||''),'TC-LS-459d the plan says a queen a knight\'s move from the corner is stalemate, and it is: in all four corners, on both such squares, wherever the white king stands ('+asked+' positions)',{asked,bad:bad.slice(0,5),plans:(S.plans||'').slice(0,160)});}
  }
  const go=async(tag,name,fn)=>{let b=null;try{b=await L.launch(L.geoOpts({geo:'kunal761',name}));await b.open();L.note(tag+': bundle stamp '+(await b.stamp()));await fn(b);}catch(e){L.say(false,tag+' could not run to its end: '+String(e&&e.message||e).slice(0,200));}finally{if(b)try{await b.close();}catch(e){}}};
  // what is true of every kept move with a reply, whichever run it is in: the board, the words, the stage
  const words=(tag,R)=>{const k=R.rows.filter(r=>r.kept&&!r.mate);const notes=(S.notes||[]).concat(...(S.fails||[]).map(f=>f.notes||[]));
    L.say(k.length>0&&k.every(r=>r.replyLegal&&r.boardOk),'TC-LS-459g '+tag+': after each of the '+k.length+' kept moves the note names a legal king move and the pieces on the board are the position after it',k.filter(r=>!r.replyLegal||!r.boardOk));
    L.say(k.length>0&&k.every(r=>r.onBook?r.rest.indexOf(r.bookNote)===0:!notes.some(t=>t&&r.rest.indexOf(t)>=0)),'TC-LS-459g '+tag+': the demo\'s note is shown for the '+k.filter(r=>r.onBook).length+' move(s) where move and reply are both the demo\'s, and no lesson note is shown for the '+k.filter(r=>!r.onBook).length+' where the king or the move went another way',k.filter(r=>r.onBook!==(r.rest.indexOf(r.bookNote)===0)).map(r=>({san:r.san,reply:r.reply,rest:r.rest})));
    const shut=k.find(r=>r.shut.edge),told=k.filter(r=>/Stage 1 done\. Stage 2 of 2 · /.test(r.rest));
    L.say(!!shut&&told.length===1&&told[0].n===shut.n,'TC-LS-459g '+tag+': the note closes stage 1 once, on move '+(told[0]&&told[0].n)+', the first after which this gate\'s own flood finds the king shut in on the edge (move '+(shut&&shut.n)+')',{told:told.map(r=>r.n),shut:shut&&shut.n});};
  if(ON.includes('a'))await go('TC-LS-459f','g459-off',async(b)=>{const P=await M.practice(b,S);
    L.say(P.started&&!P.strip&&/^Stage 1 of 2 · Box it in: shut the king in with the queen/.test(P.opening),'TC-LS-459e practice opens on the lesson\'s position and stage 1\'s goal, with no line-length strip: "'+P.opening+'"',{started:P.started,strip:P.strip});
    L.say(!!P.rect&&!!P.demoRect&&Math.abs(P.rect.y-P.demoRect.y)<0.6&&Math.abs(P.rect.w-P.demoRect.w)<0.6&&P.rect.w>374,'TC-LS-459e the practice board stands where the demo\'s did, at full width',{demo:P.demoRect,practice:P.rect});
    P.onRow=async(r)=>{if(r.n===1||r.mate)await b.shot('g459-'+(r.mate?'mate':'kept'));};
    const R=await P.offTheBook({first:FIRST,slow:2,far:true});L.note('TC-LS-459f the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const r1=R.rows[0]||{};const k=R.rows.filter(r=>r.kept),late=R.rows.filter(r=>r.cost>0);
    L.say(r1.kept===true&&r1.cost>0&&r1.replyLegal===true,'TC-LS-459f 1.'+FIRST+' is not the demo\'s move and mates '+r1.cost+' move later: it is KEPT and the king answers '+r1.reply,{note:r1.note});
    L.say(R.rows.length>=5&&late.length>=3&&k.length===R.rows.length&&R.rows.every(r=>r.cost!=null),'TC-LS-459f every one of the '+R.rows.length+' moves is kept: each still wins by the exact table, '+late.length+' of them are not the quickest and none after the first is the demo\'s',R.rows.map(r=>({n:r.n,san:r.san,cost:r.cost,kept:r.kept,note:r.kept?undefined:r.note})));
    const FAR='It still wins, but the mate is further away now.',says=k.filter(r=>(r.rest||'').indexOf(FAR)>=0),far=R.rows.filter(r=>r.cost>=4);
    L.say(far.length===1&&far[0].kept&&says.length===1&&says[0].n===far[0].n,'TC-LS-459f one of them, '+(far[0]?far[0].n+'.'+far[0].san+', makes the mate '+(far[0].cost-1)+' moves longer than it was':'none')+': kept, and its note alone says that the mate is further away now ("'+(far[0]&&far[0].note)+'")',{far:far.map(r=>r.n+'.'+r.san+' +'+r.cost),says:says.map(r=>r.n+'.'+r.san)});
    const ans=k.filter(r=>r.reply),best=ans.filter(r=>r.longest);
    L.say(ans.length>0&&best.length>=ans.length-1,'TC-LS-459f the king defends for itself: '+best.length+' of its '+ans.length+' answers hold out as long as any could ('+ans.map(r=>r.reply).join(' ')+')',ans.filter(r=>!r.longest).map(r=>r.n+'.'+r.san+' '+r.reply));
    L.say(R.mated&&/Flawless/.test(R.last)&&R.days===1,'TC-LS-459f the run ends in checkmate at move '+R.rows.length+', is flawless and banks the day ("'+R.last.slice(0,90)+'")',{days:R.days,last:R.last});
    words('off the book',R);});
  if(ON.includes('b'))await go('TC-LS-459h','g459-refuse',async(b)=>{const P=await M.practice(b,S);P.onRow=async(r)=>{if(r.refused)await b.shot('g459-refused-'+(/stalemate/.test(r.note)?'stalemate':'queen'));};const R=await P.refusals({hang:HANG});L.note('TC-LS-459h the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const h=R.hang,s=R.stale;
    L.say(!!h&&h.san===HANG&&!h.r.kept&&h.r.boardOk&&h.r.note.indexOf('✗ '+HANG+' leaves your queen on d6 for the king to take, and the mate needs it. Try again.')===0,'TC-LS-459h 1.'+HANG+' puts the queen where the king takes it: refused, the reason names her square, and the board does not move ("'+(h?h.r.note:'never played')+'")',h&&{note:h.r.note,boardOk:h.r.boardOk});
    L.say(!!s&&!s.r.kept&&s.r.boardOk&&s.r.note.indexOf('✗ '+s.san+' is stalemate: the king has no move but is not in check, so it is a draw.')===0,'TC-LS-459h '+(s?s.san+' is stalemate: refused, the reason says so, and the board does not move ("'+s.r.note+'")':'a stalemating move was never met'),s&&{note:s.r.note,boardOk:s.r.boardOk,fen:s.r.fen});
    L.say(R.mated&&R.rows.filter(r=>r.refused).length===2&&R.days===0&&/wrong try|wrong tries/i.test(R.last),'TC-LS-459h with those two refused and nothing else, the run still mates, says what went wrong and banks nothing ("'+R.last.slice(0,110)+'")',{refused:R.rows.filter(r=>r.refused).map(r=>r.san),days:R.days,last:R.last});});
  if(ON.includes('c'))await go('TC-LS-459i','g459-hints',async(b)=>{for(const first of [null,FIRST]){const tag=first?'after 1.'+first:'from the first move';
    const P=await M.practice(b,S);const R=await P.byHints({first});L.note('TC-LS-459i '+tag+', the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));const best=M.mateIn(M.E.fromFEN(START));
    L.say(R.hints.length>0&&R.hints.every(x=>x.pair.length===2&&!!x.san),'TC-LS-459i '+tag+': a hint is painted at every one of the '+R.hints.length+' moves, on the two squares of a legal move ('+R.hints.map(x=>x.san).join(' ')+')',R.hints);
    L.say(R.mated&&R.rows.every(r=>r.kept)&&R.rows.length<=2*best,'TC-LS-459i '+tag+': the hints alone mate, none refused: '+R.rows.length+' moves (the quickest mate from the start is '+best+')',{moves:R.rows.length,refused:R.rows.filter(r=>r.refused).map(r=>r.san)});
    L.say(R.days===0,'TC-LS-459i '+tag+': a run with hints on banks no day',R.days);
    words('by the hints '+tag,R);}});
},'459-king-and-queen-mate-the-king-picks-its-replies');
