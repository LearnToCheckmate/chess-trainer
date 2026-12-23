'use strict';
// gates/regress/458-two-rook-mate-the-king-picks-its-replies.js - TWO-ROOK CHECKMATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES. US-R278 / TC-LS-458a..i.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks
// its own replies and any move that keeps the win is accepted, as in Two Bishops Mate"]. Until now the lesson played one fixed line of four moves: a
// good move that was not the book's was refused ("isn't the line"), and the king always walked straight back. A king that picks its own replies walks
// up to the rooks instead, which is the one thing this mate has to teach.
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761
// (375x761, his phone). The truth is gates/lone-king-table.js, the exact number of moves to mate in every position: no engine of the gate's own.
//   TC-LS-458a (node) the lesson has a free defender and two stages that keep only the engine's test and close on the edge, then mate; its demo is a
//             quickest mate against a king that defends as long as it can, one note a move; stage 1 closes where this gate's own flood says.
//   TC-LS-458b (node) the failure line is legal, its marked move leaves a rook the king can take, and what is left on the board can still mate.
//   TC-LS-458c (node) the app's check on every legal move of the positions met in 24 games: a move it passes is still a win by the exact table and
//             leaves nothing to take; a move it refuses is stalemate or leaves the piece it names. And over every position of the ending: with nothing for the king
//             to take and a move for it to make there is always a forced mate, which is why no other move is refused here (lessons.js anyWin).
//   TC-LS-458d (node) what the refusal says is lost: "this mate needs both rooks" (one rook still wins), "both the rook and the knight" when the knight
//             goes, and "the mate needs it" when nothing that can mate is left.
//   TC-LS-458e practice opens on the lesson's position and on stage 1's goal, with no line-length strip, on a board that stands where the demo's did.
//   TC-LS-458f a run that leaves the book with 1.Ra5+ and goes on with moves that are neither the book's nor the quickest: every move is one the exact
//             table says still wins, every one is kept, the king answers each with a legal move that the board shows, and it ends in a flawless mate that banks the day.
//             One of them makes the mate at least three moves longer; Two Bishops Mate would refuse it, here it is kept and the note says that the mate is further away.
//   TC-LS-458g the words fit the board: after every kept move the note names the king's own reply, a lesson note shows only while move and reply are the
//             demo's (off the book none does), and the stage closes on the move after which this gate's own flood finds the king shut in on the edge.
//   TC-LS-458h the two refusals, met in play: a rook the king has walked up to and that is left there, and stalemate. Each says why, truly, and the board
//             does not move; the run still mates, and banks nothing.
//   TC-LS-458i two runs by the hints alone, one from the first move and one after 1.Ra5+ has left the book (there the hint is the engine's): a pair of
//             squares is painted at every move, each is a legal move, none is refused, and both end in mate.
// CT_B458 picks blocks (n node, a off the book, b refusals, c hints); default all. The mate's own numbers are printed, not pinned to one engine's choices:
// on a phone the engine is timed, and which of two equal answers it gives can differ.
const L=require('../lib');
const M=require('../drive/free-mate');
const NAME='Two-Rook Checkmate',START='8/8/8/3k4/R7/8/8/6KR w - - 0 1',FIRST='Ra5+';
const ON=(process.env.CT_B458||'nabc');
const S=M.lesson(NAME);
const secs=(a)=>{const x=(a||[]).filter(v=>v>0).slice().sort((p,q)=>p-q);return x.length?(x[x.length>>1]/1000).toFixed(1)+' s in the middle, '+(x[x.length-1]/1000).toFixed(1)+' s at most':'none';};
const line=(rows)=>rows.map(r=>r.n+'.'+r.san+(r.refused?' REFUSED':'')+(r.reply?' '+r.reply:'')).join(' ');
L.run(async()=>{
  const H=M.app();
  if(ON.includes('n')){
    L.say(!S.missing&&!H.missing,'TC-LS-458 PRECONDITION lessons.js has "'+NAME+'" and chess.jsx declares the app\'s own check, sentence and stage functions',{missing:H.missing||null});
    const ST=S.stages||[];
    L.say(S.defender==='free'&&S.fen===START&&ST.length===2&&ST.every(x=>x&&x.name&&x.goal&&x.rule&&JSON.stringify(x.keep)==='["net"]')&&ST[0].done==='edge'&&ST[1].done==='mate','TC-LS-458a '+NAME+' has a king that picks its own replies, from '+START+', in two stages that keep only the engine\'s test and close on the edge, then mate',{defender:S.defender||null,stages:ST.map(x=>x.name+' '+JSON.stringify(x.keep)+' '+x.done)});
    if(!H.missing){
      const B=M.book(S,H);
      L.say(B.ok&&B.end==='checkmate'&&B.rows.length===B.start&&B.rows.every(r=>r.cost===0&&!r.take&&r.longest!==false)&&(S.notes||[]).length===S.line.length,'TC-LS-458a the demo is a quickest mate ('+B.start+' moves by the exact table) against a king whose every answer holds out as long as it can, with a note for every move: '+B.rows.map(r=>r.san+(r.reply?' '+r.reply:'')).join(' '),B.rows);
      L.say(B.closed!=null&&B.closed===B.own,'TC-LS-458a on the demo the app closes stage 1 at ply '+B.closed+', the first white move after which every square the king can walk to is on the edge by this gate\'s own flood (ply '+B.own+')',{app:B.closed,own:B.own});
      const F=M.fails(S),f=F[0]||{};const last=(f.marks||[])[f.marks?f.marks.length-1:0]||{};
      L.say(F.length>=1&&F.every(x=>x.ok)&&!!last.take&&last.take.t==='r'&&f.left==='bk,wk,wr'&&f.mate>0,'TC-LS-458b the failure line "'+f.name+'" is legal with a note for every move, its last white move ('+last.san+') leaves the rook on '+(last.take&&last.take.sq)+' for the king to take, and the one rook left can still mate (in '+f.mate+' by the exact table), as its words say',F);
      const W=M.sweep(S,H,{games:24});
      L.say(W.positions>=80&&W.stalemate>=5&&W.hangs>=100,'TC-LS-458c DENOMINATOR the app\'s check was asked about '+W.moves+' moves in '+W.positions+' positions of 24 games: '+W.stalemate+' stalemates and '+W.hangs+' pieces left were refused');
      L.say(W.passed>0&&W.drawPassed.length===0&&W.missed.length===0,'TC-LS-458c every one of the '+W.passed+' moves it passes still wins by the exact table and leaves nothing for the king to take',{throwAway:W.drawPassed.slice(0,5),missed:W.missed.slice(0,5)});
      const Z=M.T.quiet('rr');L.say(S.anyWin===true&&Z.positions>1000000&&Z.draws===0,'TC-LS-458c over the whole ending, '+Z.positions+' positions with the king to move and nothing to take, '+Z.draws+' are no forced mate: every move that is not stalemate and leaves nothing to take still wins, so the lesson refuses no other (anyWin)',Z);
      L.say(W.wrongRefusal.length===0,'TC-LS-458c every one of the '+(W.stalemate+W.hangs)+' moves it refuses is stalemate, or leaves the piece it names where the king can take it',W.wrongRefusal.slice(0,5));
      const need=(fen)=>{const g=M.E.fromFEN(fen);const h=H.freeHangs(g.board,'w');return h?H.freeNeeds(g.board,'w',h)+' ('+h.sq+')':'nothing hangs';};
      const N=[['8/1k5R/R7/8/8/8/8/6K1 b - - 0 1','this mate needs both rooks (a6)'],['8/8/3k4/4N3/8/8/6K1/7R b - - 0 1','this mate needs both the rook and the knight (e5)'],['8/8/3k4/4R3/8/8/6K1/7N b - - 0 1','the mate needs it (e5)'],['8/8/3k4/4B3/8/8/6K1/7B b - - 0 1','the mate needs it (e5)'],['8/8/3k4/4Q3/8/8/6K1/8 b - - 0 1','the mate needs it (e5)']].map(([fen,want])=>({fen,want,got:need(fen)}));
      L.say(N.every(x=>x.got===x.want),'TC-LS-458d what a piece left to the king costs is said truly: '+N.map(x=>x.got).join('; '),N);}
  }
  const go=async(tag,name,fn)=>{let b=null;try{b=await L.launch(L.geoOpts({geo:'kunal761',name}));await b.open();L.note(tag+': bundle stamp '+(await b.stamp()));await fn(b);}catch(e){L.say(false,tag+' could not run to its end: '+String(e&&e.message||e).slice(0,200));}finally{if(b)try{await b.close();}catch(e){}}};
  // what is true of every kept move with a reply, whichever run it is in: the board, the words, the stage
  const words=(tag,R)=>{const k=R.rows.filter(r=>r.kept&&!r.mate);const notes=(S.notes||[]).concat(...(S.fails||[]).map(f=>f.notes||[]));
    L.say(k.length>0&&k.every(r=>r.replyLegal&&r.boardOk),'TC-LS-458g '+tag+': after each of the '+k.length+' kept moves the note names a legal king move and the pieces on the board are the position after it',k.filter(r=>!r.replyLegal||!r.boardOk));
    L.say(k.length>0&&k.every(r=>r.onBook?r.rest.indexOf(r.bookNote)===0:!notes.some(t=>t&&r.rest.indexOf(t)>=0)),'TC-LS-458g '+tag+': the demo\'s note is shown for the '+k.filter(r=>r.onBook).length+' move(s) where move and reply are both the demo\'s, and no lesson note is shown for the '+k.filter(r=>!r.onBook).length+' where the king or the move went another way',k.filter(r=>r.onBook!==(r.rest.indexOf(r.bookNote)===0)).map(r=>({san:r.san,reply:r.reply,rest:r.rest})));
    const shut=k.find(r=>r.shut.edge),told=k.filter(r=>/Stage 1 done\. Stage 2 of 2 · /.test(r.rest));
    L.say(!!shut&&told.length===1&&told[0].n===shut.n,'TC-LS-458g '+tag+': the note closes stage 1 once, on move '+(told[0]&&told[0].n)+', the first after which this gate\'s own flood finds the king shut in on the edge (move '+(shut&&shut.n)+')',{told:told.map(r=>r.n),shut:shut&&shut.n});};
  if(ON.includes('a'))await go('TC-LS-458f','g458-off',async(b)=>{const P=await M.practice(b,S);
    L.say(P.started&&!P.strip&&/^Stage 1 of 2 · The ladder: walk the king to the edge/.test(P.opening),'TC-LS-458e practice opens on the lesson\'s position and stage 1\'s goal, with no line-length strip: "'+P.opening+'"',{started:P.started,strip:P.strip});
    L.say(!!P.rect&&!!P.demoRect&&Math.abs(P.rect.y-P.demoRect.y)<0.6&&Math.abs(P.rect.w-P.demoRect.w)<0.6&&P.rect.w>374,'TC-LS-458e the practice board stands where the demo\'s did, at full width',{demo:P.demoRect,practice:P.rect});
    P.onRow=async(r)=>{if(r.n===1||r.mate)await b.shot('g458-'+(r.mate?'mate':'kept'));};
    const R=await P.offTheBook({first:FIRST,slow:2,far:true});L.note('TC-LS-458f the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const r1=R.rows[0]||{};const k=R.rows.filter(r=>r.kept),late=R.rows.filter(r=>r.cost>0);
    L.say(r1.kept===true&&r1.cost>0&&r1.replyLegal===true,'TC-LS-458f 1.'+FIRST+' is not the demo\'s move and mates '+r1.cost+' move later: it is KEPT and the king answers '+r1.reply,{note:r1.note});
    L.say(R.rows.length>=5&&late.length>=3&&k.length===R.rows.length&&R.rows.every(r=>r.cost!=null),'TC-LS-458f every one of the '+R.rows.length+' moves is kept: each still wins by the exact table, '+late.length+' of them are not the quickest and none after the first is the demo\'s',R.rows.map(r=>({n:r.n,san:r.san,cost:r.cost,kept:r.kept,note:r.kept?undefined:r.note})));
    const FAR='It still wins, but the mate is further away now.',says=k.filter(r=>(r.rest||'').indexOf(FAR)>=0),far=R.rows.filter(r=>r.cost>=4);
    L.say(far.length===1&&far[0].kept&&says.length===1&&says[0].n===far[0].n,'TC-LS-458f one of them, '+(far[0]?far[0].n+'.'+far[0].san+', makes the mate '+(far[0].cost-1)+' moves longer than it was':'none')+': kept, and its note alone says that the mate is further away now ("'+(far[0]&&far[0].note)+'")',{far:far.map(r=>r.n+'.'+r.san+' +'+r.cost),says:says.map(r=>r.n+'.'+r.san)});
    const ans=k.filter(r=>r.reply),best=ans.filter(r=>r.longest);
    L.say(ans.length>0&&best.length>=ans.length-1,'TC-LS-458f the king defends for itself: '+best.length+' of its '+ans.length+' answers hold out as long as any could ('+ans.map(r=>r.reply).join(' ')+')',ans.filter(r=>!r.longest).map(r=>r.n+'.'+r.san+' '+r.reply));
    L.say(R.mated&&/Flawless/.test(R.last)&&R.days===1,'TC-LS-458f the run ends in checkmate at move '+R.rows.length+', is flawless and banks the day ("'+R.last.slice(0,90)+'")',{days:R.days,last:R.last});
    words('off the book',R);});
  if(ON.includes('b'))await go('TC-LS-458h','g458-refuse',async(b)=>{const P=await M.practice(b,S);P.onRow=async(r)=>{if(r.refused)await b.shot('g458-refused-'+(/stalemate/.test(r.note)?'stalemate':'rook'));};const R=await P.refusals({pieces:['r']});L.note('TC-LS-458h the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const h=R.hang,s=R.stale;
    L.say(!!h&&!h.r.kept&&h.r.boardOk&&h.r.note.indexOf('✗ '+h.san)===0&&h.r.note.indexOf('leaves your rook on '+h.take.sq+' for the king to take, and this mate needs both rooks. Try again.')>0,'TC-LS-458h '+(h?h.san+' leaves the rook on '+h.take.sq+' next to the king: refused, the reason names it and says this mate needs both rooks, and the board does not move ("'+h.r.note+'")':'a rook the king could take was never met'),h&&{note:h.r.note,boardOk:h.r.boardOk});
    L.say(!!s&&!s.r.kept&&s.r.boardOk&&s.r.note.indexOf('✗ '+s.san+' is stalemate: the king has no move but is not in check, so it is a draw.')===0,'TC-LS-458h '+(s?s.san+' is stalemate: refused, the reason says so, and the board does not move ("'+s.r.note+'")':'a stalemating move was never met'),s&&{note:s.r.note,boardOk:s.r.boardOk,fen:s.r.fen});
    L.say(R.mated&&R.rows.filter(r=>r.refused).length===2&&R.days===0&&/wrong try|wrong tries/i.test(R.last),'TC-LS-458h with those two refused and nothing else, the run still mates, says what went wrong and banks nothing ("'+R.last.slice(0,110)+'")',{refused:R.rows.filter(r=>r.refused).map(r=>r.san),days:R.days,last:R.last});});
  if(ON.includes('c'))await go('TC-LS-458i','g458-hints',async(b)=>{for(const first of [null,FIRST]){const tag=first?'after 1.'+first:'from the first move';
    const P=await M.practice(b,S);const R=await P.byHints({first});L.note('TC-LS-458i '+tag+', the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));const best=M.mateIn(M.E.fromFEN(START));
    L.say(R.hints.length>0&&R.hints.every(x=>x.pair.length===2&&!!x.san),'TC-LS-458i '+tag+': a hint is painted at every one of the '+R.hints.length+' moves, on the two squares of a legal move ('+R.hints.map(x=>x.san).join(' ')+')',R.hints);
    L.say(R.mated&&R.rows.every(r=>r.kept)&&R.rows.length<=2*best,'TC-LS-458i '+tag+': the hints alone mate, none refused: '+R.rows.length+' moves (the quickest mate from the start is '+best+')',{moves:R.rows.length,refused:R.rows.filter(r=>r.refused).map(r=>r.san)});
    L.say(R.days===0,'TC-LS-458i '+tag+': a run with hints on banks no day',R.days);
    words('by the hints '+tag,R);}});
},'458-two-rook-mate-the-king-picks-its-replies');
