'use strict';
// GEOMETRY: none. The sentences do not depend on the screen; this gate has no browser in it. NOT COVERED on a screen: the white bubble and the three-line card showing these sentences at his size (gates 169,
// 443, 476 and 501 read sentences on the screen at 375x761).
// THE ENGINE BRANCH: no live engine. The app's own functions are read out of chess.jsx (gates/engine-extract.js) and handed the engine output recorded for his 40 games (gates/fixtures/kunal) and for the
// audit's named positions (gates/fixtures/audit-2026-12-23/review-positions.json).
// gates/regress/556-the-reason-for-a-good-move-says-what-it-does.js - RV82. TC-RV82a..l. US-R371.
//
// WHY [batch 18, jobs/the-reason-for-a-good-move-says-what-it-does-2026-12-23; the second app audit's B1-03, B1-06, B1-07, B1-08 and B1-10, each repeated by a second reader]: the sentence on a good move
// (Best, Excellent, Good, Great) gave the smallest fact it met first.
//   a  the denominator: every good move of his 40 recorded games, read as his own and as his opponent's (nobody's, a pasted game: the named positions of l, and gate 318)
//   b  B1-03  'so it has to move' is said only of a piece that the engine's best answer moves, its side not in check
//   c  B1-03  every fork whose line wins one of the two is called a fork, with both men, their squares and what is won
//   d  B1-07  every check is called a check; what it is said to do is so (the one answer, the king has to move, which piece gives it); no guard is given beside one
//   e  B1-06  what the move takes is said first; a Great move says what it does before 'If they take', that line stands only when it ends in a capture, a check or mate, and the sentence does not wait for it
//   f  B1-06  a threat, or two men attacked at once, that the sentence on the slip before had named stays with the move that does it; every threat named is the engine's
//   g  B1-08  no filler: a guard only of a man that could be won before and cannot after, no queen let out in the first ten moves, the bishop before the rook, 'clears the way to castle' where it does
//   h  B1-10  'the only good move', 'the best move by far' and 'a great move' by the second choice's score
//   i  no grade changes (gates/fixtures/kunal/rv81-grades.json, the grades of the tree before RV81)
//   j  every sentence fits the box it was asked for (150 letters) and none is empty
//   k  every clause is one the judge can read
//   l  the audit's 28 named good moves, each with its engine lines recorded: the same judge, and the sentences themselves for the ones the findings quote
// THE JUDGE IS NOT THE APP: gates/explain-truth.js goodMoves, its own reading of an attack, an exchange, a line and a threat. CLAUDE.md: 'the check and the thing being checked were the same object'.
// NOT COVERED: whether the reason said is the best one to give (the job's close asks a second reader for 60); the audit's 31 games, which are not in the repository.
// CONTROLS: gates/pairs/jobs/the-reason-for-a-good-move-says-what-it-does-2026-12-23.json.
// CONTROL-RECORD: c77f21c3 2026-12-26 total=40 red=7 scope=env:CT_G556_GAMES=0-3 how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/the-reason-for-a-good-move-says-what-it-does-2026-12-23.json, break a-fork-is-only-an-attack: a move that attacks two men at once and wins one of them is said to attack or to give check, and the word fork stands nowhere (22.Ne5 with check of the audit's k183) - red: TC-RV82l; the code as it stands 40 of 40 in the same scope
process.env.CT_EXTRACT_ALLOW_STALE='1';
const fs=require('fs'),path=require('path');
const L=require('../lib');const E=require('../engine-extract');const T=require('../explain-truth');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PART=process.env.CT_G556_GAMES||'';   // '0-5': a narrowed run (the first five games); it says so and cannot stand for the gate
const GOOD=/^(Best|Excellent|Good|Great)$/;

const NAMED=[
  ['k183','22.Ne5+','The best move by far. It forks Black’s king on g6 and queen on f7 with check, and wins a queen for a bishop.'],
  ['k054','27.Ne7+','White’s best move. It forks Black’s king on c8 and rook on f5 with check, and wins a rook for a knight. White is winning.'],
  ['k034','16.Nf6+','The best move by far. It forks Black’s king on g8 and rook on h5 with check, and wins a rook and a pawn.'],
  ['k003','21.Nxe7+','White’s best move. It wins Black’s knight, and forks Black’s king on g8 and rook on c8 with check. White is winning.'],
  ['k018','26.Ng5+','White’s best move. It forks Black’s king on h7 and rook on f7 with check, and wins a rook for a knight. White is winning.'],
  ['k016','39...Ne4','Black’s best move. It forks White’s rooks on g5 and d2, and wins a rook for a pawn. Black is winning.'],
  ['k024','18...Bc3','Black’s best move. It pins White’s queen to the king. Black is winning.'],
  ['k054','5.Bg5','White’s good move. It threatens 6.Bxd8, which takes Black’s queen, and brings a bishop out. White is a little better.'],
  ['k111','40...Bxf4','The only good move. It wins White’s queen for a bishop.'],
  ['k054','10.Bxd8','The only good move. It takes Black’s queen in return.'],
  ['k115','7...e4','The only good move. It attacks White’s queen on d3 and knight on f3 at once, and moves Black’s pawn away from White’s pawn on d4.'],
  ['k127','22.Rh4','The only good move. It threatens 23.Rxh3, which wins Black’s queen.'],
  ['k101','27...Rxf3','The best move by far. It takes White’s knight, and threatens 28...Qxf2 mate.'],
  ['k116','26...Rb1','The only good move. It pins White’s queen to the king.'],
  ['k082','22.Qh8+','The best move by far. It gives check, and Black’s king has to go to e7.'],
  ['k111','21.Bb7+','White’s best move. It gives check. White is winning.'],
  ['k059','35.Qd7+','White’s best move. It gives check, and attacks Black’s pawn on c7.'],
  ['first move','1.e4','An opening move. It puts a pawn in the center, and lets White’s f1 bishop out.'],
  ['first reply','1...e5','An opening move. It puts a pawn in the center, and lets Black’s f8 bishop out.'],
  ['k075','6...Nf6','Black’s best move. It brings a knight out, and clears the way to castle. White is winning.'],
  ['k003','12...Rac8','Black’s good move. 12...Ne5 was a little stronger. White is winning.'],
  ['k101','29...Qe4+','The best move by far. It gives check, and mate comes next move whatever White plays.']];   // l: the sentences the findings ask for, as they read now
L.run(async()=>{
  L.note('source: chess.jsx '+E.SOURCE_MD5+(process.env.CT_SRC?' (CT_SRC '+process.env.CT_SRC+')':''));
  const part=PART?PART.split('-').map(Number):[0,40];if(PART)L.note('556 NARROWED by CT_G556_GAMES='+PART+': games '+part[0]+' to '+(part[1]-1)+' of 40 only - this run cannot stand for the gate');
  const t0=Date.now(),w=T.walk(E,{part,voices:(g)=>GOOD.test(g)?['mine','theirs']:['theirs'],coach:false}),good=w.rows.filter(r=>GOOD.test(r.label));
  const met={},causes=[];for(const r of good)for(const x of T.goodMoves(E,r,met))causes.push({k:x.k,t:'game '+r.gi+' '+r.mv+' ['+r.label+', '+(r.voice||'nobody')+'] '+x.q+' :: '+r.line});
  const bad=(...ks)=>causes.filter(c=>ks.includes(c.k)).map(c=>c.k+': '+c.t),n=(...ks)=>ks.reduce((s,k)=>s+(met[k]||0),0);
  const claim=(id,words,need,...ks)=>{const b=bad(...ks);L.say((PART?true:need.every(k=>met[k]>0))&&b.length===0,id+' '+words+' ('+need.map(k=>k+' '+(met[k]||0)).join(', ')+'; '+b.length+' wrong)',b.slice(0,6).concat(PART?[]:need.filter(k=>!met[k]).map(k=>'none met: '+k)));};
  const by={};for(const r of good)if(r.voice==='mine')by[r.label]=(by[r.label]||0)+1;
  L.say(good.length>0&&(PART||['Best','Excellent','Good','Great'].every(k=>by[k]>0))&&w.noFacts===0,'TC-RV82a DENOMINATOR the games hold good moves of every grade ('+w.games+' games, '+w.plies+' moves, '+good.length/2+' good ones, '+good.length+' sentences, '+Math.round((Date.now()-t0)/1000)+' s)',by);
  L.say(!good.some(r=>/^THREW/.test(r.line)),'TC-RV82a no sentence throws',good.filter(r=>/^THREW/.test(r.line)).slice(0,3).map(r=>r.mv+': '+r.line));
  claim('TC-RV82b','"so it has to move" is said only where the best answer moves that piece and its king is not in check; an attack named is one',['has-to-move','attacks'],'has-to-move','attacks');
  claim('TC-RV82c','every fork whose line wins one of the two is named with both men, their squares and what is won',['two-attacked','fork-wins','forks'],'fork-unsaid','forks','two-at-once');
  claim('TC-RV82d','every check is called one, what it does is so, and no guard stands beside it',['check','gives-check','with-check'],'check-unsaid','check-backs-up','gives-check','check-answer');
  claim('TC-RV82e','what the move takes is said first',['capture'],'capture','capture-second');
  /* a Great move's 'If they take' line is handed to the sentence by the app after a search of its own; here it is the recorded line: the best answer takes the piece that moved, and the move after it */
  {const gr=good.filter(r=>r.label==='Great'&&r.voice==='mine'),off=[];let kept=0,left=0;for(const r of gr){const due=r.ask({refute:null,refuteDue:true});if(!/ mate |^Checkmate\b/.test(r.line)&&(!due.pending||due.line!==r.line))off.push(r.mv+' reads "'+due.line+'" while the line is awaited, and "'+r.line+'" without it');
      const pv=r.eng&&r.eng.raw&&r.eng.raw.post&&r.eng.raw.post.pv||[],c=pv[0]&&E.uciToMove(r.post,pv[0]);if(!c||c.tr!==r.move.tr||c.tc!==r.move.tc||!pv[1]||/ mate /.test(r.line))continue;const g2=E.makeMove(r.post,c),a1=E.uciToMove(g2,pv[1]);if(!a1)continue;
      const s0=E.toSAN(r.post,c,g2.board),s1=E.toSAN(g2,a1,E.applyMove(g2.board,a1)),loud=/[x+#]/.test(s1),t=r.ask({refute:{capSan:s0,replyLine:[s1]}}),has=/(?:^| )If /.test(t.line);if(has)kept++;else left++;
      if(has&&!loud)off.push(r.mv+' ends its line on a quiet move: '+t.line);if(has&&t.line.indexOf(r.line)!==0)off.push(r.mv+' says the line before what the move does: '+t.line);if(!has&&loud&&(r.line+' If 99...'+s0+', 99.'+s1+'.').length<145)off.push(r.mv+' leaves out a line that ends in '+s1+': '+t.line);}
    L.say((PART||(gr.length>0&&kept>0&&left>0))&&off.length===0,'TC-RV82e a Great move says what it does first, before the line of a capture has come and in front of it, and the line stands only when it ends in a capture, a check or mate ('+gr.length+' Great moves, '+kept+' with such a line, '+left+' without; '+off.length+' wrong)',off.slice(0,6));}

  // f: the point of the sentence before
  {const at=new Map();for(const r of w.rows)if(r.voice==='theirs')at.set(r.gi+':'+r.i,r);let thr=0,two=0,one1=0;const lost=[];
    for(const s of at.values()){if(!s.slip)continue;const r=at.get(s.gi+':'+(s.i+1));if(!r||!GOOD.test(r.label)||!s.rep||T.uciOf(E,s.rep)!==T.uciOf(E,r.move))continue;const sl=T.unpair(s.line),one=/(?:,| and) threatening /.exec(sl),b1=/(?:,| and) attacking (?:\S+ \w+|the other) on ([a-h][1-8])\.(?= |$)/.exec(sl),b2=/ attack(?:ing|s) [^.]* on [a-h][1-8] and (?:\w+ )?\w+ on ([a-h][1-8]) at once\b/.exec(sl);
      if(one){thr++;if(!/threatens |so it has to move|forks |\bmate\b| at once/.test(r.line))lost.push('game '+s.gi+' '+s.mv+': '+s.line+' -> '+r.mv+': '+r.line);}
      else if(b2){two++;if(!/forks | at once|attacks [^.]* on [a-h][1-8]/.test(r.line))lost.push('game '+s.gi+' '+s.mv+': '+s.line+' -> '+r.mv+': '+r.line);}
      else if(b1){one1++;if(!(r.line.indexOf(' on '+b1[1])>0||/so it has to move|\bmate\b/.test(r.line)))lost.push('game '+s.gi+' '+s.mv+': '+s.line+' -> '+r.mv+': '+r.line);}}
    L.say((PART||(thr>0&&two>0))/* one man attacked is no longer named on a slip where the move threatens more (RV81, the final read's point 7), so none of these 40 games has that sentence now */&&lost.length===0,'TC-RV82f the point the sentence on the slip had named stays with the move that makes it ('+thr+' threats, '+one1+' attacks and '+two+' double attacks whose move was played; '+lost.length+' lost)',lost.slice(0,5));}
  claim('TC-RV82f','every threat and every mate stopped is the engine\'s, and takes what it is said to',['threatens','stops'],'threatens','stops');
  claim('TC-RV82g','a guard is of a man that could be won before and cannot after; what is let out comes out, no queen in the first ten moves, the bishop first; the way to castle is cleared',['guards','guard-opened','lets-out','castling'],'guards','guard-opened','lets-out','castling','backs-up','saves');
  claim('TC-RV82g','the other small things a move is said to do are so',['small','pins','moves-away','out-of-danger','out-of-check','knight-center'],'small','pins','moves-away','out-of-danger','out-of-check','knight-center','open-file','passed-made','passed-steps','clause-twice');
  claim('TC-RV82h','a Great move opens by what the second choice leaves: the only good move, the best by far, or a great move',['great-second'],'great-opening');
  claim('TC-RV82h','the opening words of the other grades follow the grade, and a mate is said where the engine shows one',['opening-word','mate-next'],'opening-word','mate-next-unsaid','mate-next-not-engine','quicker-mate-unsaid','quicker-mate-not-mate','double-check');
  claim('TC-RV82k','every clause is one the judge can read',['sentence'],'unread');

  // i: grades
  {let GR=null;try{GR=JSON.parse(fs.readFileSync(path.join(FX,'rv81-grades.json'),'utf8'));}catch(x){}const diff=[];let nn=0;if(GR)for(const g of w.graded){const x=GR.games[g.gi]||'';if(x.length!==g.labels.length){diff.push('game '+g.gi+' has '+g.labels.length+' moves and the record '+x.length);continue;}
      g.labels.forEach((Lb,i)=>{nn++;if(GR.letters[Lb]!==x[i])diff.push('game '+g.gi+' '+g.at(i)+': '+Lb+', recorded as '+x[i]);});}
    L.say(!!GR&&nn>0&&nn===w.plies&&diff.length===0,'TC-RV82i no grade changes: '+nn+' moves of '+w.graded.length+' games have the grade recorded from the tree before RV81'+(GR?' (commit '+String(GR.commit).slice(0,8)+')':': the record is not there')+'; '+diff.length+' differ',diff.slice(0,6));}
  // j: fits
  {const off=good.filter(r=>!r.line||r.line.length>150);L.say(off.length===0,'TC-RV82j no sentence is empty or longer than the 150 letters it was asked for ('+good.length+' sentences; '+off.length+' are)',off.slice(0,4).map(r=>r.mv+' '+r.line.length+': '+r.line));}

  // l: the audit's named good moves
  {const A=T.auditRows(E,{f:['B1-03','B1-06','B1-07','B1-08','B1-10']}),m2={},b=[];for(const r of A.rows)for(const x of T.goodMoves(E,r,m2))b.push(x.k+': '+r.id+' '+r.mv+' ['+(r.voice||'nobody')+'] '+x.q+' :: '+r.line);
    L.say(A.none.length===0&&A.rows.length===84,'TC-RV82l DENOMINATOR the audit\'s named good moves, each with its engine lines recorded ('+A.rows.length/3+' positions, three readings each)',A.none);
    L.say(A.rows.length>0&&b.length===0,'TC-RV82l every clause of those sentences is true, and no fork, check or capture is left out ('+b.length+' wrong)',b.slice(0,6));
    for(const [k,mv,want] of NAMED){const r=A.rows.find(x=>x.id===k&&x.mv===mv&&x.voice===null);L.say(!!r&&r.line===want,'TC-RV82l '+k+' '+mv+': "'+(r&&r.line)+'"'+(r&&r.line===want?'':' - expected "'+want+'"'));}
    for(const r of A.rows)if(r.voice===null&&!NAMED.some(z=>z[0]===r.id&&z[1]===r.mv))L.note('  '+r.f+' '+r.id+' '+r.mv+' ['+r.label+']: '+r.line);}
  if(process.env.CT_G556_DUMP)fs.writeFileSync(process.env.CT_G556_DUMP,JSON.stringify({src:E.SOURCE_MD5,met,rows:good.map(r=>({g:r.gi,i:r.i,mv:r.mv,label:r.label,voice:r.voice,fen:E.toFEN(r.pos),eb:r.a.evalBefore,ea:r.a.evalAfter,pv:(r.eng&&r.eng.raw&&r.eng.raw.post&&r.eng.raw.post.pv||[]).slice(0,6),line:r.line,more:r.more}))}));   // a second reader's list is made from this
},'556-the-reason-for-a-good-move-says-what-it-does');
