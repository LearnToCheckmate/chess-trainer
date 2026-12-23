'use strict';
// gates/regress/460-rook-and-knight-mate-the-king-picks-its-replies.js - ROOK AND KNIGHT MATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES. US-R278 / TC-LS-460a..j.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks
// its own replies and any move that keeps the win is accepted, as in Two Bishops Mate"]. Until now the lesson played one fixed line: LS11 measured that it
// refused 1.Rh6+ ("isn't the line"), which mates as fast as the book's own 1.Ne5.
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761
// (375x761, his phone). The truth is gates/lone-king-table.js, the exact number of moves to mate in every position: no engine of the gate's own.
//   TC-LS-460a (node) the lesson has a free defender; its demo mates, no move of it more than one slower than the quickest, against a king that defends as
//             long as it can, one note a move.
//   TC-LS-460b (node) the failure line is legal and ends with king and knight against king: a draw, as its words say.
//   TC-LS-460c (node) the app's check on every legal move of the positions met in 24 games: a move it passes is still a win by the exact table and
//             leaves nothing to take; a move it refuses is stalemate or leaves the piece it names. And over every position of the ending: with nothing for the king
//             to take and a move for it to make there is always a forced mate, which is why no other move is refused here but by the 50-move rule (lessons.js anyWin).
//   TC-LS-460d (node) the 50-move road: a mate further away than the moves left is refused, one that just fits is not, and the sentence says both numbers.
//   TC-LS-460e practice opens on the lesson's position, with no line-length strip, on a board that stands where the demo's did.
//   TC-LS-460f a run that leaves the book with 1.Rh6+ and goes on with moves that are neither the book's nor the quickest: every move is one the exact
//             table says still wins, every one is kept, the king answers each with a legal move that the board shows, and it ends in a flawless mate that banks the day.
//             One of them makes the mate at least three moves longer; Two Bishops Mate would refuse it, here it is kept.
//   TC-LS-460g the words fit the board: after every kept move the note names the king's own reply; the demo's note shows only while move and reply are the
//             demo's, and off the book nothing more is said than that the mate is further away, and only where the exact table says it is.
//   TC-LS-460h the three refusals, met in play: the knight left to the king ("this mate needs both the rook and the knight": the rook alone still wins),
//             the rook left ("the mate needs it"), and stalemate. The board does not move; the run still mates, and banks nothing.
//   TC-LS-460i two runs by the hints alone, one from the first move and one after 1.Rh6+ has left the book (there the hint is the engine's): a pair of
//             squares is painted at every move, each is a legal move, none is refused, and both end in mate.
//   TC-LS-460j the 50-move road in play: about forty safe moves that get nowhere are all kept, the first after which the exact table says the mate can no longer come
//             within 50 moves is refused with that reason, and a quickest move from the same position is kept.
// CT_B460 picks blocks (n node, a off the book, b refusals, c hints, d the 50-move road); default all. The mate's own numbers are printed, not pinned to one
// engine's choices: on a phone the engine is timed, and which of two equal answers it gives can differ.
const L=require('../lib');
const M=require('../drive/free-mate');
const NAME='Rook & Knight Mate',START='8/8/4k3/8/4K3/5N2/8/7R w - - 0 1',FIRST='Rh6+';
const ON=(process.env.CT_B460||'nabcd');
const S=M.lesson(NAME);
const secs=(a)=>{const x=(a||[]).filter(v=>v>0).slice().sort((p,q)=>p-q);return x.length?(x[x.length>>1]/1000).toFixed(1)+' s in the middle, '+(x[x.length-1]/1000).toFixed(1)+' s at most':'none';};
const line=(rows)=>rows.map(r=>r.n+'.'+r.san+(r.refused?' REFUSED':'')+(r.reply?' '+r.reply:'')).join(' ');
L.run(async()=>{
  const H=M.app(['freeFiftySay']);
  if(ON.includes('n')){
    L.say(!S.missing&&!H.missing,'TC-LS-460 PRECONDITION lessons.js has "'+NAME+'" and chess.jsx declares the app\'s own check, sentence and stage functions',{missing:H.missing||null});
    L.say(S.defender==='free'&&S.fen===START,'TC-LS-460a '+NAME+' has a king that picks its own replies, from '+START,{defender:S.defender||null});
    if(!H.missing){
      const B=M.book(S,H);const slow=B.rows.reduce((n,r)=>n+(r.cost||0),0);
      L.say(B.ok&&B.end==='checkmate'&&B.rows.every(r=>r.cost!=null&&r.cost<=1&&!r.take&&r.longest!==false)&&B.rows.length===B.start+slow&&(S.notes||[]).length===S.line.length,'TC-LS-460a the demo mates in '+B.rows.length+' moves (the quickest is '+B.start+'), no move of it more than one slower than the quickest, against a king whose every answer holds out as long as it can, with a note for every move: '+B.rows.map(r=>r.san+(r.cost?' (+'+r.cost+')':'')+(r.reply?' '+r.reply:'')).join(' '),B.rows);
      const F=M.fails(S),f=F[0]||{};const last=(f.marks||[])[f.marks?f.marks.length-1:0]||{};
      L.say(F.length>=1&&F.every(x=>x.ok)&&!!last.take&&last.take.t==='r'&&last.cost==null&&f.left==='bk,wk,wn'&&f.mate==null,'TC-LS-460b the failure line "'+f.name+'" is legal with a note for every move, its last white move ('+last.san+') leaves the rook on '+(last.take&&last.take.sq)+' for the king to take, and king and knight are left: a draw, as its words say',F);
      const W=M.sweep(S,H,{games:24});
      L.say(W.positions>=80&&W.stalemate>=5&&W.hangs>=100,'TC-LS-460c DENOMINATOR the app\'s check was asked about '+W.moves+' moves in '+W.positions+' positions of 24 games: '+W.stalemate+' stalemates and '+W.hangs+' pieces left were refused');
      L.say(W.passed>0&&W.drawPassed.length===0&&W.missed.length===0,'TC-LS-460c every one of the '+W.passed+' moves it passes still wins by the exact table and leaves nothing for the king to take',{throwAway:W.drawPassed.slice(0,5),missed:W.missed.slice(0,5)});
      const Z=M.T.quiet('rn');L.say(S.anyWin===true&&Z.positions>1700000&&Z.draws===0,'TC-LS-460c over the whole ending, '+Z.positions+' positions with the king to move and nothing to take, '+Z.draws+' are no forced mate: every move that is not stalemate and leaves nothing to take still wins, so the lesson refuses no other but by the 50-move rule (anyWin)',Z);
      L.say(W.wrongRefusal.length===0,'TC-LS-460c every one of the '+(W.stalemate+W.hangs)+' moves it refuses is stalemate, or leaves the piece it names where the king can take it',W.wrongRefusal.slice(0,5));
      const say=H.freeFiftySay,v=(K,M,left)=>H.freeNetVerdict(K,{mate:-M,cp:null},left);
      const V=[[10,12,11,false],[10,11,11,true],[3,3,1,false],[2,1,1,true],[1,1,0,false],[10,12,undefined,true]].map(([K,m,left,ok])=>({K,M:m,left,want:ok,got:v(K,m,left)}));
      L.say(V.every(x=>x.got.ok===x.want&&(x.want||x.got.why==='fifty')),'TC-LS-460d the app refuses a move after which the mate is further away than the moves left before the 50-move rule, and keeps one that just fits: '+V.map(x=>'mate in '+x.M+' with '+(x.left==null?'no count':x.left+' left')+' '+(x.got.ok?'kept':'refused')).join(', '),V);
      L.say(say(12,11)===' throws the win away: the mate is 12 moves away now, and only 11 are left before 50 moves without a mate make it a draw.'&&say(3,1)===' throws the win away: the mate is 3 moves away now, and only 1 is left before 50 moves without a mate make it a draw.'&&say(1,0)===' throws the win away: this is the last of 50 moves, and 50 moves without a mate is a draw.','TC-LS-460d and it says so in plain words, with both numbers ("'+say(12,11).trim()+'")',[say(12,11),say(3,1),say(1,0)]);}
  }
  const go=async(tag,name,fn)=>{let b=null;try{b=await L.launch(L.geoOpts({geo:'kunal761',name}));await b.open();L.note(tag+': bundle stamp '+(await b.stamp()));await fn(b);}catch(e){L.say(false,tag+' could not run to its end: '+String(e&&e.message||e).slice(0,200));}finally{if(b)try{await b.close();}catch(e){}}};
  // what is true of every kept move with a reply, whichever run it is in: the board and the words. cost counts from the quickest mate, so from 2 on the mate is further away than it was
  const FAR='It still wins, but the mate is further away now.';
  const words=(tag,R)=>{const k=R.rows.filter(r=>r.kept&&!r.mate),says=k.filter(r=>(r.rest||'').indexOf(FAR)===0);
    L.say(k.length>0&&k.every(r=>r.replyLegal&&r.boardOk),'TC-LS-460g '+tag+': after each of the '+k.length+' kept moves the note names a legal king move and the pieces on the board are the position after it',k.filter(r=>!r.replyLegal||!r.boardOk));
    const other=(r)=>r.onBook?r.rest.indexOf(r.bookNote)!==0:(r.rest!==''&&r.rest!==FAR);
    L.say(k.length>0&&!k.some(other),'TC-LS-460g '+tag+': the demo\'s note is shown for the '+k.filter(r=>r.onBook).length+' move(s) where move and reply are both the demo\'s, and nothing about squares is said for the '+k.filter(r=>!r.onBook).length+' where the king or the move went another way',k.filter(other).map(r=>({san:r.san,reply:r.reply,rest:r.rest})));
    L.say(says.every(r=>r.cost>=2),'TC-LS-460g '+tag+': where a note says that the mate is further away now ('+(says.map(r=>r.n+'.'+r.san).join(' ')||'no move of this run')+'), it is, by the exact table',says.map(r=>r.n+'.'+r.san+' +'+r.cost));};
  if(ON.includes('a'))await go('TC-LS-460f','g460-off',async(b)=>{const P=await M.practice(b,S);
    L.say(P.started&&!P.strip&&/^Your move/.test(P.opening)&&/· move 1\b/.test(P.opening),'TC-LS-460e practice opens on the lesson\'s position, counting my moves, with no line-length strip: "'+P.opening+'"',{started:P.started,strip:P.strip});
    L.say(!!P.rect&&!!P.demoRect&&Math.abs(P.rect.y-P.demoRect.y)<0.6&&Math.abs(P.rect.w-P.demoRect.w)<0.6&&P.rect.w>374,'TC-LS-460e the practice board stands where the demo\'s did, at full width',{demo:P.demoRect,practice:P.rect});
    P.onRow=async(r)=>{if(r.n===1||r.mate)await b.shot('g460-'+(r.mate?'mate':'kept'));};
    const R=await P.offTheBook({first:FIRST,slow:2,far:true});L.note('TC-LS-460f the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const r1=R.rows[0]||{};const k=R.rows.filter(r=>r.kept),late=R.rows.filter(r=>r.cost>0),far=R.rows.filter(r=>r.cost>=4);
    L.say(r1.kept===true&&r1.cost>0&&r1.replyLegal===true,'TC-LS-460f 1.'+FIRST+' is not the demo\'s move and mates '+r1.cost+' move later: it is KEPT and the king answers '+r1.reply,{note:r1.note});
    L.say(R.rows.length>=7&&late.length>=3&&k.length===R.rows.length&&R.rows.every(r=>r.cost!=null),'TC-LS-460f every one of the '+R.rows.length+' moves is kept: each still wins by the exact table, '+late.length+' of them are not the quickest and none after the first is the demo\'s',R.rows.map(r=>({n:r.n,san:r.san,cost:r.cost,kept:r.kept,note:r.kept?undefined:r.note})));
    L.say(far.length===1&&far[0].kept===true,'TC-LS-460f one of them, '+(far[0]?far[0].n+'.'+far[0].san+', makes the mate '+(far[0].cost-1)+' moves longer than it was':'none')+': kept all the same ("'+(far[0]&&far[0].note)+'")',far.map(r=>r.n+'.'+r.san+' +'+r.cost));
    const ans=k.filter(r=>r.reply),best=ans.filter(r=>r.longest);
    L.say(ans.length>0&&best.length>=ans.length-1,'TC-LS-460f the king defends for itself: '+best.length+' of its '+ans.length+' answers hold out as long as any could ('+ans.map(r=>r.reply).join(' ')+')',ans.filter(r=>!r.longest).map(r=>r.n+'.'+r.san+' '+r.reply));
    L.say(R.mated&&/Flawless/.test(R.last)&&R.days===1,'TC-LS-460f the run ends in checkmate at move '+R.rows.length+', is flawless and banks the day ("'+R.last.slice(0,90)+'")',{days:R.days,last:R.last});
    words('off the book',R);});
  if(ON.includes('b'))await go('TC-LS-460h','g460-refuse',async(b)=>{const P=await M.practice(b,S);P.onRow=async(r)=>{if(r.refused)await b.shot('g460-refused-'+(/stalemate/.test(r.note)?'stalemate':/your knight/.test(r.note)?'knight':'rook'));};const R=await P.refusals({pieces:['n','r']});L.note('TC-LS-460h the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const [h,k]=R.hangs,s=R.stale;
    L.say(!!h&&!h.r.kept&&h.r.boardOk&&h.r.note.indexOf('✗ '+h.san+' leaves your knight on '+h.take.sq+' for the king to take, and this mate needs both the rook and the knight. Try again.')===0,'TC-LS-460h '+(h?h.san+' leaves the knight on '+h.take.sq+' to the king: refused, the reason names it and says this mate needs both, and the board does not move ("'+h.r.note+'")':'a knight the king could take was never met'),h&&{note:h.r.note,boardOk:h.r.boardOk});
    L.say(!!k&&!k.r.kept&&k.r.boardOk&&k.r.note.indexOf('✗ '+k.san+' leaves your rook on '+k.take.sq+' for the king to take, and the mate needs it. Try again.')===0,'TC-LS-460h '+(k?k.san+' leaves the rook on '+k.take.sq+' to the king: refused, the reason names it, and the board does not move ("'+k.r.note+'")':'a rook the king could take was never met'),k&&{note:k.r.note,boardOk:k.r.boardOk});
    L.say(!!s&&!s.r.kept&&s.r.boardOk&&s.r.note.indexOf('✗ '+s.san+' is stalemate: the king has no move but is not in check, so it is a draw.')===0,'TC-LS-460h '+(s?s.san+' is stalemate: refused, the reason says so, and the board does not move ("'+s.r.note+'")':'a stalemating move was never met'),s&&{note:s.r.note,boardOk:s.r.boardOk,fen:s.r.fen});
    L.say(R.mated&&R.rows.filter(r=>r.refused).length===3&&R.days===0&&/wrong try|wrong tries/i.test(R.last),'TC-LS-460h with those three refused and nothing else, the run still mates, says what went wrong and banks nothing ("'+R.last.slice(0,110)+'")',{refused:R.rows.filter(r=>r.refused).map(r=>r.san),days:R.days,last:R.last});});
  if(ON.includes('c'))await go('TC-LS-460i','g460-hints',async(b)=>{for(const first of [null,FIRST]){const tag=first?'after 1.'+first:'from the first move';
    const P=await M.practice(b,S);const R=await P.byHints({first});L.note('TC-LS-460i '+tag+', the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));const best=M.mateIn(M.E.fromFEN(START));
    L.say(R.hints.length>0&&R.hints.every(x=>x.pair.length===2&&!!x.san),'TC-LS-460i '+tag+': a hint is painted at every one of the '+R.hints.length+' moves, on the two squares of a legal move ('+R.hints.map(x=>x.san).join(' ')+')',R.hints);
    L.say(R.mated&&R.rows.every(r=>r.kept)&&R.rows.length<=2*best,'TC-LS-460i '+tag+': the hints alone mate, none refused: '+R.rows.length+' moves (the quickest mate from the start is '+best+')',{moves:R.rows.length,refused:R.rows.filter(r=>r.refused).map(r=>r.san)});
    L.say(R.days===0,'TC-LS-460i '+tag+': a run with hints on banks no day',R.days);
    words('by the hints '+tag,R);}});
  if(ON.includes('d'))await go('TC-LS-460j','g460-fifty',async(b)=>{const P=await M.practice(b,S);P.onRow=async(r)=>{if(r.refused)await b.shot('g460-refused-fifty');};const R=await P.fifty({cap:10});L.note('TC-LS-460j the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const o=R.over,before=R.rows.filter(r=>r.kept).length-(R.next&&R.next.kept?1:0);
    L.say(!!o&&before===o.n-1&&before>=30&&R.rows.filter(r=>r.refused).length===1,'TC-LS-460j '+before+' safe moves that get nowhere are all kept before the first refusal'+(o?' (move '+o.n+')':''),{refused:R.rows.filter(r=>r.refused).map(r=>r.n+'.'+r.san+' '+r.note)});
    const said=o&&(/ throws the win away: the mate is (\d+) moves away now, and only (\d+) (?:is|are) left before 50 moves without a mate make it a draw\. Try again\./.exec(o.r.note)||[]);
    L.say(!!o&&!o.r.kept&&o.r.boardOk&&+said[2]===o.left&&+said[1]>o.left&&o.M>o.left,'TC-LS-460j '+(o?'move '+o.n+', '+o.san+': by the exact table the mate is '+o.M+' moves away with '+o.left+' left, so it is refused with that reason and the board does not move ("'+o.r.note+'")':'the line was never crossed'),o&&{note:o.r.note,M:o.M,left:o.left});
    L.say(!!R.next&&R.next.kept===true,'TC-LS-460j and a quickest move from the same position ('+(R.next&&R.next.san)+') is kept',R.next&&R.next.note);});
},'460-rook-and-knight-mate-the-king-picks-its-replies');
