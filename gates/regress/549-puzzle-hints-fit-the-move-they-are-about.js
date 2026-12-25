'use strict';
// gates/regress/549-puzzle-hints-fit-the-move-they-are-about.js - A HINT FITS THE MOVE IT IS ABOUT: every hint of the 890 puzzles, first and later, every hint of the mistakes drill over his
// 40 games, and the famous Brilliants' hints, each against the board and the answer it stands before. TC-PZ21a..n, US-R364.
//
// WHY [#557 PZ21, batch 18 B13; jobs/puzzle-hints-fit-the-move-they-are-about-2026-12-23, P1; the second app audit of 23 Dec 2026, findings B3-01, 02, 06, 07, 08, 09, 12 and 13, each repeated by
// a second reader]: the one function that writes hints named the first thing it met on the board, whatever the answer did. "They threaten Qxg2 mate. Stop that first." stood over an answer that is a
// check (22 of 38); 42 puzzles start with the player in check and no hint said so; "Your pawn has a check" over boards where no pawn has one (14); "short of defenders" of a queen with three guards
// (25); "There is mate in one." under "Black to move: mate in 1" (76); "You found something better" on a famous game nobody has solved yet (5); "improves your worst piece" with only kings and
// pawns left. Its close: "(1) A gate reads the first and later hints of all 890 puzzles and 40 drill cards by rule: no check or capture is promised where the answer is none, no danger is named
// where the answer is a check, a player in check is told so, every check is given to the piece that gives it; (2) no mate hint only repeats the task; (3) the hint is never the whole answer in a
// mate in one."
// THE ENGINE BRANCH, STATED: no engine is asked. The best moves of the drill cards are his reviews' own stored ones (gates/fixtures/kunal/kunal-40-evals.json).
// WHAT IT READS. Block 'words' (node, no browser): the shipped functions, taken out of chess.jsx by their names (gates/engine-extract.js; the md5 is printed). EACH SENTENCE IS CHECKED BY THIS GATE'S
// OWN READING OF THE BOARD, never by the function that wrote it: the men come from the FEN, what a man attacks from a few lines here. A sentence this gate does not know is red (TC-PZ21n).
//  TC-PZ21a DENOMINATOR 890 puzzles, every stored line replayed, more than 1100 later hints; 40 and more in-check first moves, 60 and more mates in one the task names, 100 and more drill cards from
//           his 40 games, 50 famous cards.
//  TC-PZ21b no hint promises a check, a capture or a forcing move where the answer is neither, and the man it says can be taken is the one the answer takes.
//  TC-PZ21c no danger - a mate they threaten, a piece under attack, one to look after - is named where the answer is a check.
//  TC-PZ21d a player in check is told so, first, and by how the answer ends it: the king moves, a piece goes in between, or the piece that gives the check is taken with the one that takes it. Nobody
//           else is told so.
//  TC-PZ21e every check and every mate is given to the piece that gives it, also where one piece steps aside and the one behind it gives the check.
//  TC-PZ21f no mate hint only repeats the task: where the task names the mate, "There is mate in one." and "There is mate in two." are never all the hint says.
//  TC-PZ21g the king's squares a mate hint speaks of are the squares he can really go to, all of them, and "no free square" is said exactly where he has none.
//  TC-PZ21h a hint for a mate in one is never the whole answer: it never names the square the mating piece goes to, and names the piece only where two or more of its moves are a check.
//  TC-PZ21i "short of defenders" is said of a piece attacked by more men than guard it after the answer, "a smaller piece" where the piece that attacks is worth less.
//  TC-PZ21j the drill's quiet hint says the kind of move the answer is - a pawn move, a king move, or a piece's - and never stands before a check or a capture.
//  TC-PZ21k a famous game's card and a followed player's never say "You found": five of the 50 say "There is something better than saving it."; his own card keeps his words.
//  TC-PZ21l a drill card that starts in check: its solved line says how the best move ends the check, never that it looks after a pawn; and a card saved with the old words gets the new ones, while a
//           hint somebody wrote by hand is kept.
//  TC-PZ21m the audit's own examples, one by one, with the words they have now.
//  TC-PZ21n every hint is a sentence this gate knows.
//  TC-PZ21q THE POINT COMES FIRST (the final read of batch 18, puzzles-tactics-3). A hint that says what a check also hits stands only where the same move takes less than that, by this gate's count of the
//           exchange (24 hints on 23 puzzles said 'also hits the rook on h8' over a queen taken for nothing); and where a quiet answer attacks two men worth a piece or more and his next move takes one of the
//           two, or one is worth more than the man that attacks, no hint speaks of something else (ten did, 'Look after it' over a pawn that forks). The reader's two examples, word for word.
//  Block 'screen' (the bundle under test, CT_APP): TC-PZ21o the longest first hint of the pack and one of a player in check stand whole in the white bubble, 12 points or more, over no square of the
//  board, which keeps its place, at his phone and at 320x568; TC-PZ21p zero app errors.
// KNOW ITS LIMIT: the Daily puzzle and the online packs come over the network and are not driven on the screen; 40 puzzles of the pack are handed to the function the way theirs are. The drill cards are
// made the way the review makes them, from the stored depth-16 numbers, and not by a review run in the gate.
// CT_G549_BLOCKS=words,screen; CT_G549_PART=<i>/<n>, a slice of the pack (a slice is never the whole gate); CT_G549_GEOS=kunal761,se.
// CONTROLS: gates/pairs/jobs/puzzle-hints-fit-the-move-they-are-about-2026-12-23.json. The eight ran by hand, each over a slice of the pack, the drill cards and the famous cards whole; the proof run over all
// of it has not run yet.
// CONTROL-RECORD: 7b67184a 2026-12-24 total=17 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/200 how=#557 PZ21 (batch 18, B13): breaks/549-a-check-is-told-to-stop-their-mate-first.diff - red: TC-PZ21m; the real code 17 of 17 on such a slice
// CONTROL-RECORD: 7b67184a 2026-12-24 total=17 red=5 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/200 how=#557 PZ21 (batch 18, B13): breaks/549-in-check-and-not-told.diff - red: TC-PZ21d, TC-PZ21l, TC-PZ21m; the real code 17 of 17 on such a slice
// CONTROL-RECORD: 7b67184a 2026-12-24 total=17 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/200 how=#557 PZ21 (batch 18, B13): breaks/549-the-check-is-given-to-the-piece-that-moves.diff - red: TC-PZ21m; the real code 17 of 17 on such a slice
// CONTROL-RECORD: 7b67184a 2026-12-24 total=17 red=2 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/200 how=#557 PZ21 (batch 18, B13): breaks/549-a-guarded-queen-is-short-of-defenders.diff - red: TC-PZ21i, TC-PZ21m; the real code 17 of 17 on such a slice
// CONTROL-RECORD: 7b67184a 2026-12-24 total=17 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/200 how=#557 PZ21 (batch 18, B13): breaks/549-the-quiet-hint-always-says-the-worst-piece.diff - red: TC-PZ21j; the real code 17 of 17 on such a slice
// CONTROL-RECORD: 7b67184a 2026-12-24 total=17 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/200 how=#557 PZ21 (batch 18, B13): breaks/549-a-famous-card-says-you-found-it.diff - red: TC-PZ21k; the real code 17 of 17 on such a slice
// CONTROL-RECORD: 7b67184a 2026-12-24 total=17 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/30 how=#557 PZ21 (batch 18, B13): breaks/549-a-mate-hint-reads-the-task-back.diff - red: TC-PZ21f; the real code 17 of 17 on such a slice
// CONTROL-RECORD: 7b67184a 2026-12-24 total=17 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/30 how=#557 PZ21 (batch 18, B13): breaks/549-a-mate-hint-names-the-one-move.diff - red: TC-PZ21h; the real code 17 of 17 on such a slice
// CONTROL-RECORD: 9f56b695 2026-12-25 total=21 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/200 how=#557 the final read (batch 18, B45): breaks/549-a-check-tells-the-lesser-thing.diff - red: TC-PZ21q (puzzle 67 "also hits the rook on h8" over their queen); the real code 21 of 21 on each ninth of the pack
// CONTROL-RECORD: 9f56b695 2026-12-25 total=21 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G549_BLOCKS=words,CT_G549_PART=1/200 how=#557 the final read (batch 18, B45): breaks/549-a-fork-is-told-after-look-after-it.diff - red: TC-PZ21q (puzzle 599 "Look after it." over a pawn that forks); the real code 21 of 21 on each ninth of the pack
const fs=require('fs'),path=require('path');const L=require('../lib');const E=require('../engine-extract'),swap=require('../explain-truth').swap;
const BLOCKS=(process.env.CT_G549_BLOCKS||'words,screen').split(','),PART=/^(\d+)\/(\d+)$/.exec(process.env.CT_G549_PART||'');
const few=(l)=>l.length?': '+l.slice(0,3).join('; '):'';
// ── this gate's own reading of a board
const NM={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'},WORTH={pawn:1,knight:3,bishop:3,rook:5,queen:9,king:99};const ix=(q)=>(8-(+q[1]))*8+'abcdefgh'.indexOf(q[0]),sq=(i)=>'abcdefgh'[i%8]+(8-Math.floor(i/8));
const cells=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
const white=(p)=>p!==p.toLowerCase();
const attacks=(a,F,T)=>{const p=a[F];if(!p||F===T)return false;const r=Math.floor(F/8),c=F%8,dr=Math.floor(T/8)-r,dc=T%8-c,k=p.toLowerCase();const clear=()=>{const sr=Math.sign(dr),sc=Math.sign(dc);let x=r+sr,y=c+sc;while(x!==r+dr||y!==c+dc){if(a[x*8+y])return false;x+=sr;y+=sc;}return true;};
  return k==='n'?Math.abs(dr*dc)===2:k==='k'?Math.max(Math.abs(dr),Math.abs(dc))===1:k==='p'?Math.abs(dc)===1&&dr===(white(p)?-1:1):((k!=='b'&&(dr===0||dc===0)&&clear())||(k!=='r'&&Math.abs(dr)===Math.abs(dc)&&clear()));};
const bears=(a,W,T)=>a.map((p,i)=>p&&white(p)===W&&attacks(a,i,T)?i:-1).filter(i=>i>=0);   // the men of one colour that attack a square
const kingOf=(a,W)=>a.indexOf(W?'K':'k');
// where a king could go if it were his turn: the squares round him with no man of his own on them that no man of the other side attacks, he himself lifted off the board
const kingSquares=(a,W)=>{const K=kingOf(a,W),o=[];for(let i=0;i<64;i++){if(Math.max(Math.abs(Math.floor(i/8)-Math.floor(K/8)),Math.abs(i%8-K%8))!==1)continue;if(a[i]&&white(a[i])===W)continue;const b=a.slice();b[i]=b[K];b[K]='';if(!bears(b,!W,i).length)o.push(sq(i));}return o.sort();};
const facts=(g,m,S)=>{const a=cells(E.toFEN(g)),W=g.turn==='w',F=ix(E.rc2sq(m.fr,m.fc)),T=ix(E.rc2sq(m.tr,m.tc)),g2=E.makeMove(g,m),b=cells(E.toFEN(g2)),st=E.getStatus(g2),mover=NM[a[F].toLowerCase()],ep=mover==='pawn'&&!a[T]&&F%8!==T%8,cap=!!a[T]||ep,tookAt=ep?sq(Math.floor(F/8)*8+T%8):sq(T);
  const K=kingOf(b,!W),myK=kingOf(a,W);return {a,b,W,F,T,g,g2,m,S,mover,mate:st==='checkmate',check:st==='check'||st==='checkmate',cap,took:a[T]?NM[a[T].toLowerCase()]:ep?'pawn':null,tookAt,promo:!!m.promo,givers:bears(b,W,K),inBy:bears(a,!W,myK),theirK:sq(kingOf(a,!W)),castle:!!m.castle};};
// the moves of one kind of man that give check, by the board after each of them: a pawn's four new pieces on one square are one
const likeChecks=(f)=>new Set(E.getLegal(f.g).filter(v=>f.g.board[v.fr][v.fc].t===f.a[f.F].toLowerCase()&&!!v.promo===f.promo).filter(v=>{const c=cells(E.toFEN(E.makeMove(f.g,v)));return bears(c,f.W,kingOf(c,!f.W)).length>0;}).map(v=>''+v.fr+v.fc+v.tr+v.tc)).size;
/* what is wrong with a hint: a list of [the line of this gate it belongs to, why]. task: the length of the mate the task names, or 0; quietKind: the drill's own quiet sentence is allowed */
const PIECE='(pawn|knight|bishop|rook|queen|king)',SQ='([a-h][1-8])';
function wrongWith(h0,f,task,drill){const bad=[],need=(ok,c,why)=>{if(!ok)bad.push([c,why]);};let x,h=h0,known=false;const at=(kind,s,mine)=>{const p=f.a[ix(s)];return !!p&&NM[p.toLowerCase()]===kind&&(white(p)===f.W)===mine;};
  if((x=/^It is mate in (\d+)\. (.+)$/.exec(h))){need(+x[1]===task,'f','the task says mate in '+(task||'nothing'));h=x[2];}
  const inChk=f.inBy.length>0,told=/^You are in check(?: again)?\. /.exec(h);need(!!told===inChk,'d',inChk?'he is in check':'he is not in check');if(told)h=h.slice(told[0].length);
  const is=(re)=>{const m=re.exec(h);if(m){known=true;x=m;}return !!m;},quiet=!f.check&&!f.cap&&!f.promo;
  const byMover=f.givers.includes(f.T),others=f.givers.filter(i=>i!==f.T);
  if(is(/^There is mate in one\.$/)){need(f.mate,'b','the answer is no mate');need(task===0,'f','the task has said it');}
  else if(is(/^There is mate in two(, and it starts with a check)?\.$/)){need(!!x[1]===f.check,'b','the answer is '+(f.check?'a':'no')+' check');need(task===0||!!x[1],'f','the task has said it');}
  else if(is(/^The right way out (is mate|mates in two)\.$/)){need(inChk,'d','no check');need((x[1]==='is mate')===f.mate,'b','the answer '+(f.mate?'is mate':'is no mate'));}
  else if(is(/^Find the right square for the king\.$/))need(inChk&&f.mover==='king'&&!f.cap,'d','the way out is '+f.S);
  else if(is(/^Put a piece in the way\.$/))need(inChk&&f.mover!=='king'&&!f.cap,'d','the way out is '+f.S);
  else if(is(new RegExp('^Their '+PIECE+' on '+SQ+' can be taken(?:: take it with the '+PIECE+'|\\. Take it with the '+PIECE+'|(: take it, even though it can be taken back))\\.$'))){need(f.cap&&f.took===x[1]&&f.tookAt===x[2],'b','the answer takes '+(f.took?'the '+f.took+' on '+f.tookAt:'nothing'));need(!(x[3]||x[4])||(x[3]||x[4])===f.mover,'b','it is taken with the '+f.mover);}
  else if(is(new RegExp('^(?:Now take|Start by taking) the '+PIECE+'\\.$')))need(f.cap&&f.took===x[1],'b','the answer takes '+(f.took||'nothing'));
  else if(is(new RegExp('^Your '+PIECE+' has a check that also hits the '+PIECE+' on '+SQ+'\\.$'))){need(f.check,'b','the answer is no check');need(byMover&&x[1]===f.mover,'e','the check is not that piece\'s');need(at(x[2],x[3],false)&&attacks(f.b,f.T,ix(x[3])),'e','it does not hit it');}
  else if(is(new RegExp('^Move your '+PIECE+': the '+PIECE+' behind it gives check(?:, and the '+PIECE+' hits the '+PIECE+' on '+SQ+')?\\.$'))){need(f.check,'b','the answer is no check');need(x[1]===f.mover&&!byMover&&others.some(i=>NM[f.b[i].toLowerCase()]===x[2]),'e','that is not who gives the check');need(!x[3]||(x[3]===f.mover&&at(x[4],x[5],false)&&attacks(f.b,f.T,ix(x[5]))),'e','it does not hit it');}
  else if(is(new RegExp('^There is a safe check with your '+PIECE+'\\.$'))){need(f.check,'b','the answer is no check');need(byMover&&x[1]===f.mover,'e','the check is not that piece\'s');}
  else if(is(/^Look at castling: it gives check\.$/))need(f.castle&&f.check,'b','the answer does not castle with check');
  else if(is(new RegExp('^A check works here(?:, even though it gives up your '+PIECE+')?\\.$'))){need(f.check,'b','the answer is no check');need(!x[1]||x[1]===f.mover,'e','it gives up the '+f.mover);}
  else if(is(/^Start with a check\.$/))need(f.check,'b','the answer is no check');
  else if(is(new RegExp('^They threaten (\\S+) mate\\. Stop that first\\.$')))need(!f.check,'c','the answer is a check');
  else if(is(new RegExp('^Your '+PIECE+' on '+SQ+' is under attack from the '+PIECE+' on '+SQ+'\\. Move it away\\.$'))){need(!f.check,'c','the answer is a check');need(at(x[1],x[2],true)&&ix(x[2])===f.F&&at(x[3],x[4],false)&&attacks(f.a,ix(x[4]),ix(x[2])),'c','that is not what is attacked');}
  else if(is(new RegExp('^Your '+PIECE+' on '+SQ+' is attacked(?: by the '+PIECE+' on '+SQ+')?\\. Look after it\\.$'))){need(!f.check,'c','the answer is a check');need(quiet&&at(x[1],x[2],true)&&(attacks(f.b,f.T,ix(x[2]))||(!!x[4]&&attacks(f.a,ix(x[4]),ix(x[2]))&&!attacks(f.b,ix(x[4]),ix(x[2])))),'c','the answer does not look after it');}   /* it guards it from where it lands, or stands in the attacker's way */
  else if(is(new RegExp('^Your '+PIECE+' on '+SQ+' is attacked by the '+PIECE+' on '+SQ+'\\. (?:Put a piece in the way|Pin the '+PIECE+' to the king)\\.$'))){need(!f.check,'c','the answer is a check');need(quiet&&at(x[1],x[2],true)&&at(x[3],x[4],false)&&attacks(f.a,ix(x[4]),ix(x[2]))&&(x[5]?x[5]===x[3]&&attacks(f.b,f.T,ix(x[4])):!attacks(f.b,ix(x[4]),ix(x[2]))),'c',x[5]?'the answer does not pin it':'the answer does not stand in its way');}   /* DR13's second reader (batch 18, B13): against a smaller piece a guard is no help */
  else if(is(new RegExp('^One move sets up a mate threat on '+SQ+'\\.$')))need(!f.check&&E.getLegal({...f.g2,turn:f.g.turn,ep:null}).some(v=>E.rc2sq(v.tr,v.tc)===x[1]&&E.getStatus(E.makeMove({...f.g2,turn:f.g.turn,ep:null},v))==='checkmate'),'b','no mate is threatened there');
  else if(is(new RegExp('^Your '+PIECE+' can attack the '+PIECE+' on '+SQ+' and the '+PIECE+' on '+SQ+' at once\\.$')))need(!f.check&&x[1]===f.mover&&x[3]!==x[5]/* a pawn that takes on the last rank has four moves to one square */&&attacks(f.b,f.T,ix(x[3]))&&attacks(f.b,f.T,ix(x[5])),'b','it does not');
  else if(is(new RegExp('^Your '+PIECE+' can pin their '+PIECE+' on '+SQ+' to the '+PIECE+'\\.$')))need(x[1]===f.mover&&at(x[2],x[3],false)&&attacks(f.b,f.T,ix(x[3])),'b','it does not');
  else if(is(new RegExp('^Their '+PIECE+' on '+SQ+' (is short of defenders\\. Attack it|can be attacked by a smaller piece|can be attacked)\\.$'))){const T=ix(x[2]),A=bears(f.b,f.W,T).length,G=bears(f.b,!f.W,T).length;need(at(x[1],x[2],false)&&attacks(f.b,f.T,T),'b','it is not attacked');
    if(/short/.test(x[3]))need(A>G,'i','attacked by '+A+', guarded by '+G);else if(/smaller/.test(x[3]))need(WORTH[f.mover]<WORTH[x[1]],'i','a '+f.mover+' is not smaller');}
  else if(is(new RegExp('^Your pawn on '+SQ+' can become a '+PIECE+'\\.$')))need(f.promo&&ix(x[1])===f.F&&NM[String(f.m.promo).toLowerCase()]===x[2],'b','the answer is no new '+x[2]);
  else if(is(new RegExp('^(?:Start with a|Now a|Another) quiet '+PIECE+' move( that threatens mate)?(, not a check or a capture)?\\.$')))need(quiet&&x[1]===f.mover,'b','the answer is '+f.S);
  else if(is(/^Good\. Now finish it: look for the next forcing move\.$/))need(f.check||f.cap,'b','the answer is no check and no capture');
  else if(is(new RegExp('^Their king on '+SQ+' (?:has no free square|can still go to ([a-h1-8, or]+)|still has (\\d+|one) squares? to go to)\\. (?:Look for a check (?:with (your|a new) '+PIECE+'|it cannot answer|that takes (?:it|them all|that square|those squares) away)|Move a piece out of the way of your '+PIECE+')\\.$'))){
    const free=kingSquares(f.a,!f.W);need(task>0&&f.mate,'f','the task names no mate, or the answer is none');need(x[1]===f.theirK,'g','their king is on '+f.theirK);
    if(x[2])need(x[2].replace(/ or /,', ').split(', ').join()===free.join(),'g','he can go to '+(free.join(', ')||'no square'));else if(x[3])need((x[3]==='one'?1:+x[3])===free.length,'g','he has '+free.length);else need(free.length===0,'g','he can go to '+free.join(', '));
    if(x[5]){need(byMover&&(x[4]==='a new'?f.promo&&x[5]===NM[String(f.m.promo).toLowerCase()]:x[5]===f.mover),'e','the '+f.mover+' does not give it');need(likeChecks(f)>=2,'h','it is the only check of that kind');}
    if(x[6])need(!byMover&&others.some(i=>NM[f.b[i].toLowerCase()]===x[6]),'e','that is not who gives the mate');need(!new RegExp('\\b'+sq(f.T)+'\\b').test(h),'h','it names the square of the mate');}
  else if(is(new RegExp('^(Your|A new) '+PIECE+' gives the mate( when the piece in front of it moves away)?\\.$'))){need(task>0&&f.mate,'f','the task names no mate, or the answer is none');
    if(x[3])need(!byMover&&others.some(i=>NM[f.b[i].toLowerCase()]===x[2]),'e','that is not who gives the mate');else{need(byMover&&(x[1]==='A new'?f.promo&&x[2]===NM[String(f.m.promo).toLowerCase()]:x[2]===f.mover),'e','that is not who gives the mate');need(likeChecks(f)>=2,'h','it is the only check of that kind');}}
  else if(drill&&is(/^No tactic to spot here: (look for a pawn move|look for a king move|think about where your king is safe|look for the move that improves your worst piece)\.$/)){need(!f.check&&!f.cap,'j','the answer is '+f.S);need(/pawn/.test(x[1])===(f.mover==='pawn')&&/king move/.test(x[1])===(f.mover==='king'&&!f.castle)&&/safe/.test(x[1])===f.castle,'j','the answer is a '+f.mover+' move');}
  else if(drill&&is(/^(There is a forcing line here, and it ends the game|One move can hit two things at once|Moving one piece can uncover another|A pawn is closer to the end than it looks|There is material to be taken here)\.$/)){need(!inChk,'d','he is in check');if(/material/.test(h))need(f.cap,'b','the answer takes nothing');}
  // q: the point first. next: his next move in the puzzle's line, or null; went: where their reply took a man from and to
  if((x=new RegExp('^(?:Your '+PIECE+' has a check that also hits|Move your '+PIECE+': the '+PIECE+' behind it gives check, and the '+PIECE+' hits) the '+PIECE+' on '+SQ+'\\.$').exec(h))){f.point='check';const net=f.cap?WORTH[f.took]-swap(E,f.g2,f.m.tr,f.m.tc):0;need(net<WORTH[x[5]],'q','the move itself wins a '+f.took+', net '+net);}
  if(!task&&!inChk&&quiet&&f.mover!=='king'&&f.next!==undefined){const hit=[];for(let i=0;i<64;i++)if(f.b[i]&&white(f.b[i])!==f.W&&/[nbrq]/i.test(f.b[i])&&attacks(f.b,f.T,i)&&E.getLegal({...f.g2,turn:f.g.turn,ep:null}).some(v=>ix(E.rc2sq(v.fr,v.fc))===f.T&&ix(E.rc2sq(v.tr,v.tc))===i))hit.push(i);
    const fresh=hit.some(i=>!attacks(f.a,f.F,i)),falls=hit.some(i=>f.next===(f.went&&f.went[0]===i?f.went[1]:i)),dear=hit.some(i=>WORTH[NM[f.b[i].toLowerCase()]]>WORTH[f.mover]);
    if(hit.length>=2&&fresh&&(falls||dear)){f.point='fork';need(!/^Your .* is under attack|Look after it|(?:is short of defenders\. Attack it|can be attacked by a smaller piece|can be attacked)\.$|quiet /.test(h),'q','it attacks the '+hit.map(i=>NM[f.b[i].toLowerCase()]+' on '+sq(i)).join(' and the ')+' at once');}}
  if(!known)bad.push(['n','a sentence this gate does not know']);
  if(f.mate&&!known)need(!new RegExp('\\b'+sq(f.T)+'\\b').test(h),'h','it names the square of the mate');
  return bad;}
const pack=()=>{const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n');try{const i=src.findIndex(l=>l.startsWith('const PUZZLES=[')),j=src.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));return Function(src.slice(i,j+1).join('\n')+';return PZ;')();}catch(e){L.note('the pack could not be read: '+e.message);return [];}};
const taskOf=(p)=>{const x=/mate in (\d+)/i.exec(p.goal||'');return x?+x[1]:0;};
// ── the drill cards of his 40 games: his moves that gave away ten points or more of winning chances with another move as the review's best
function cards(){const ROOT=path.join(__dirname,'..','fixtures','kunal'),D=JSON.parse(fs.readFileSync(path.join(ROOT,'kunal-40-evals.json'),'utf8')).games,by={};for(const u of Object.keys(D))by[D[u].gi]=D[u].entry;
  const t=fs.readFileSync(path.join(ROOT,'kunal-40.pgn'),'utf8').split(/\n\n(?=\[Event )/).filter(s=>s.trim()),out=[];
  t.forEach((p,gi)=>{const W=/\[White "kunal2023"\]/i.test(p),R=E.loadSANs(E.parsePGN(p)),e=by[gi];for(let i=W?0:1;i<R.plies.length;i+=2){const w=(j)=>E.winPct(e.evW[j]),d=(W?1:-1)*(w(i)-w(i+1)),u=e.bU[i];if(!(d>=10)||!u)continue;const g=R.positions[i],bm=E.uciToMove(g,u),pm=R.plies[i].move;if(!bm||(bm.fr===pm.fr&&bm.fc===pm.fc&&bm.tr===pm.tr&&bm.tc===pm.tc))continue;
    out.push({at:'k'+String(gi).padStart(3,'0')+' move '+(Math.floor(i/2)+1),g,bm,pm,S:E.toSAN(g,bm,E.applyMove(g.board,bm)),played:E.toSAN(g,pm,E.applyMove(g.board,pm)),uci:u});}});
  return out;}
function words(){L.note('source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);const ALL=pack(),n=PART?+PART[2]:1,PZ=PART?ALL.filter((p,i)=>i%n===(+PART[1])-1):ALL,part=PART?' (part '+PART[0]+' read)':'';
  const bad={},put=(c,t)=>{(bad[c]||(bad[c]=[])).push(t);};let first=0,later=0,inChk=0,mate1=0,danger=0,off=0,short=0,small=0,stuck=0;const broken=[],size=[],point={check:0,fork:0};
  for(const p of PZ){let g;try{g=E.fromFEN(p.fen);}catch(e){broken.push(p.id);continue;}const authored=!/^g\d/.test(p.id);
    for(let k=0;k<p.sol.length;k++){const m=E.findMoveBySAN(g,p.sol[k]);if(!m){broken.push(p.id+' '+p.sol[k]);break;}let h='';try{h=E.pzHintAt(p,k)||'';}catch(e){h='THREW '+e.message;}
      const f=facts(g,m,p.sol[k]);{const r=p.reply&&p.reply[k]&&E.findMoveBySAN(f.g2,p.reply[k]),n=r&&p.sol[k+1]&&E.findMoveBySAN(E.makeMove(f.g2,r),p.sol[k+1]);f.next=n&&E.makeMove(f.g2,r).board[n.tr][n.tc]?ix(E.rc2sq(n.tr,n.tc)):null;f.went=r?[ix(E.rc2sq(r.fr,r.fc)),ix(E.rc2sq(r.tr,r.tc))]:null;}if(k)later++;else{first++;if(f.inBy.length)inChk++;}
      if(!(authored&&k===0)){/* a hand-written puzzle's own first hint is its author's */const w=wrongWith(h,f,taskOf(p),false);if(f.point)point[f.point]++;if(f.mate&&taskOf(p))mate1++;if(/They threaten|under attack|is attacked/.test(h))danger++;if(/ behind it gives check|out of the way|in front of it/.test(h))off++;if(/short of defenders/.test(h))short++;if(/smaller piece/.test(h))small++;if(/no free square/.test(h))stuck++;
        for(const [c,why] of w)put(c,p.id+(k?' move '+(k+1):'')+' ('+p.sol[k]+'): "'+h+'" - '+why);size.push([h.length,p.id,k,h]);}
      g=f.g2;const r=p.reply&&p.reply[k];if(r){const rm=E.findMoveBySAN(g,r);if(!rm){broken.push(p.id+' '+r);break;}g=E.makeMove(g,rm);}}}
  /* the Daily puzzle and the online packs hand theirs over with a position, an id of their own site and one line for all: the first hint is read from the position too (40 of the pack given that way) */
  const O=PZ.filter(p=>/^g\d/.test(p.id)&&!taskOf(p)).slice(0,40),offO=[];for(const p of O){const q={pos:E.fromFEN(p.fen),ext:true,id:'lichess:549'+p.id,sol:p.sol,reply:p.reply,goal:p.goal.replace(/:.*/,': win the position'),motif:p.motif,hint:'Find the strongest forcing line: checks, captures and threats.',explain:'Solved!'};let a='',b='';try{a=E.pzHintAt(q,0);b=E.pzHintAt(p,0);}catch(e){a='THREW '+e.message;}if(!a||a!==b||!/^Solved!( |$)/.test(E.pzText(q).explain)/* since PZ23 (batch 18, B1) the line goes on and says what he won */)offO.push(p.id+': "'+a+'" and "'+b+'"');}
  const C=cards();let dChk=0,dQuiet=0,dPawn=0;for(const c of C){const f=facts(c.g,c.bm,c.S);let h='';try{h=E.mistakeHint(c.g,c.bm,c.pm,null)||'';}catch(e){h='THREW '+e.message;}if(f.inBy.length)dChk++;if(/^No tactic/.test(h)){dQuiet++;if(/pawn move|king/.test(h))dPawn++;}
    for(const [k,why] of wrongWith(h,f,0,true))put(k,'drill '+c.at+' ('+c.S+'): "'+h+'" - '+why);}
  const F=E.BRIL_CLASSIC_CARDS||[];const get=(k)=>bad[k]||[],N=first+later+C.length;
  L.say(ALL.length===890&&broken.length===0&&first===PZ.length&&(PART||(later>1100&&inChk>=40&&mate1>=60))&&C.length>=100&&dChk>=4&&F.length===50,'TC-PZ21a DENOMINATOR '+ALL.length+' puzzles'+part+', '+first+' first hints and '+later+' later ones, every line replayed ('+broken.length+' do not'+few(broken)+'); '+inChk+' start in check, '+mate1+' hints stand before a mate in one that the task names; '+C.length+' drill cards from his 40 games, '+dChk+' of them in check; '+F.length+' famous cards',{});
  const line=(c,t)=>L.say(N>0&&get(c).length===0,'TC-PZ21'+c+' '+t+' ('+get(c).length+' of '+N+' do not hold'+few(get(c))+')',{n:get(c).length});
  line('b','no hint promises a check, a capture or a forcing move that the answer is not, and what can be taken is what the answer takes');
  {const g=E.fromFEN('6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1'),t=E.pzText({pos:g,ext:true,mine:true,id:'lichess:mine:549',sol:['Rxd5'],reply:[],goal:'White to move',hint:'Look at what stands undefended.',explain:'E'});   /* a drill card is built like an online puzzle and has its own words */
   L.say(t.hint==='Look at what stands undefended.'&&t.explain==='E','TC-PZ21b a card of the drill keeps the hint made for it: "'+t.hint+'"',{});}
  L.say(O.length>=(PART?1:40)&&offO.length===0,'TC-PZ21b an online puzzle gets the same first hint, read from its position ('+(O.length-offO.length)+' of '+O.length+few(offO)+')',{});
  line('c','no danger is named where the answer is a check, and one that is named is there ('+danger+' hints name one)');
  line('d','a player in check is told so first, and by how the answer ends it; nobody else is');
  line('e','every check and every mate is given to the piece that gives it ('+off+' times a piece steps aside and the one behind it gives it)');
  line('f','no mate hint only repeats the task');
  line('g','the squares a mate hint gives their king are the ones he has ('+stuck+' times none)');
  line('h','a hint for a mate in one is never the whole answer');
  L.say(PART||(point.check>=20&&point.fork>=15)/* 19 since a fork of one and the same square is none (PZ21, the final read of batch 18): a floor, so that the lines above have something to be about */,'TC-PZ21q DENOMINATOR '+point.check+' hints say what a check also hits, and '+point.fork+' quiet answers attack two men at once',point);
  line('q','the point comes first: no hint tells what a check also hits where the move takes as much itself, and none speaks of something else over a fork');
  line('i','"short of defenders" ('+short+' times) stands where more men attack than guard, "a smaller piece" ('+small+' times) where the piece that attacks is worth less');
  L.say(dQuiet>=5&&dPawn>=2&&get('j').length===0,'TC-PZ21j the drill\'s quiet hint, on '+dQuiet+' cards, says the kind of move the answer is, a pawn or a king move on '+dPawn+' of them ('+get('j').length+' do not hold'+few(get('j'))+')',{});
  // ── the famous cards, a followed player's, and his own
  {const H=F.map(c=>{const g=E.fromFEN(c.fen),m=E.uciToMove(g,c.uci);return {who:E.brilHint(g,m,false,c.who||'Somebody'),his:E.brilHint(g,m,false)};}),you=H.filter(x=>/\bYou found\b/i.test(x.who||'')),bet=H.filter(x=>/There is something better than saving it\.$/.test(x.who||'')),own=H.filter(x=>/You found something better than saving it\.$/.test(x.his||''));
   L.say(F.length===50&&you.length===0&&bet.length===5&&own.length===5&&H.every(x=>x.who===x.his||/saving it/.test(x.who)),'TC-PZ21k of the '+F.length+' famous cards none says that he found something ('+you.length+'); '+bet.length+' say "There is something better than saving it."; the same positions as his own cards keep "You found something better" ('+own.length+')',{});}
  // ── the drill's solved line, and the words a card was saved with
  {const inC=C.filter(c=>E.isInCheck(c.g.board,c.g.turn)),V=inC.map(c=>({c,f:facts(c.g,c.bm,c.S),v:E.drillVerdict(c.g,c.bm,c.pm,c.S+' was stronger. '+c.played+' left you worse.',null)}));const off2=V.filter(({c,f,v})=>{const s=c.S.replace(/[+#]$/,'');return !(v.startsWith(s+' is mate.')||v.startsWith(s+' forces mate')||(f.cap?(v.startsWith(s+' wins the '+f.took)||v.startsWith(s+' takes the '+f.took+' and ends the check.')):f.mover==='king'?v.startsWith(s+' gets out of check.'):v.startsWith(s+' blocks the check.')));}).map(({c,v})=>c.at+' "'+v+'"');
   L.say(inC.length>=4&&off2.length===0,'TC-PZ21l the solved line of the '+inC.length+' drill cards that start in check says how the best move ends it: "'+(V[0]&&V[0].v)+'"'+few(off2),{off2});
   const g=E.fromFEN('r2q2r1/1pp2pRk/2np3P/3NpP2/2B1P3/pP1P4/PbPQ4/1K5R b - - 0 24'),card=(hint)=>E.cardHint({uci:'h7h8',played:'Rxg7',hint},g),old=card('Your pawn on c7 is attacked by the knight on d5. Look after it.'),none=card(null),hand=card('Look at what stands undefended.');
   L.say(old==='You are in check. Find the right square for the king.'&&none===old&&hand==='Look at what stands undefended.','TC-PZ21l a card saved with the old words is read again: "'+old+'"; one with none too; a hint written by hand is kept: "'+hand+'"',{none});
   const v=E.drillVerdict(g,E.uciToMove(g,'h7h8'),E.findMoveBySAN(g,'Rxg7'),'Kh8 was stronger. Rxg7 left you losing.',null);L.say(/^Kh8 gets out of check\. /.test(v),'TC-PZ21l the audit\'s card, his game k050 at move 24: "'+v+'"',{});}
  // ── the audit's own examples
  {const X=[['r5k1/2Q2ppp/8/8/3Pq2n/p3P3/P5PP/5RK1 w - - 0 1','Qxf7+',/^A check works here|^Their pawn on f7 can be taken/,'331: it said to stop Qxg2 mate first'],
     ['3r1k1r/1b3ppp/2q2b2/P4P2/1P6/3Q4/2P2PPP/3RR1K1 w - - 0 1','Qxd8+',/^Their rook on d8 can be taken|^A check works here/,'93: the same'],
     ['8/1kp5/p3p1p1/2Rp1qP1/1Q1P1P1r/1P3K2/P5P1/8 b - - 0 1','Ka8',/^You are in check\. Find the right square for the king\.$/,'537: it spoke of the pawn on d5'],
     ['r4r2/p1p2p1k/b1p1pQ2/6p1/6N1/2B5/P1P1KPP1/7q w - - 0 1','Kf3',/^You are in check\. Find the right square for the king\.$|^You are in check\. The right way out/,'647: it spoke of a mate threat'],
     ['r1b1k1r1/pp3pPp/2n1p1p1/1Bp2n2/3qN3/2NPp3/PPP3PP/R1BQ1RK1 b - - 0 1','e2+',/^Move your pawn: the queen behind it gives check, and the pawn hits the queen on d1\.$/,'221: "Your pawn has a check"'],
     ['1kq1r2r/p1p2pp1/1pPb4/3P4/Q1B2nbp/4B3/P2N1PPP/1R2R1K1 w - - 0 1','Ba6',/^Their queen on c8 can be attacked by a smaller piece\.$/,'881: "short of defenders", with three guards'],
     ['8/8/p7/7p/1k5P/5PK1/6P1/8 b - - 0 1','a5',/^Start with a quiet pawn move, not a check or a capture\.$/,'99: "a check, capture, or strong threat"']];
   const G=X.map(([fen,san,re,was])=>{const p=pack().find(q=>q.fen.split(' ').slice(0,2).join(' ')===fen.split(' ').slice(0,2).join(' '));return {san,was,h:p?E.pzHintAt(p,0):null,ok:!!p&&re.test(String(E.pzHintAt(p,0)).replace(/^It is mate in \d+\. /,''))};});
   {const Q=[['g59',0,'Their queen on f6 can be taken. Take it with the queen.'],['g590',0,'Your pawn can attack the knight on c6 and the bishop on e6 at once.'],['g354',0,'Your knight can attack the rook on f3 and the bishop on f7 at once.'],['g76',1,'Now take the rook.']].map(([id,k,want])=>{const p=pack().find(q=>q.id===id);return {id,want,h:p?E.pzHintAt(p,k):null};});
    L.say(Q.every(q=>q.h===q.want),'TC-PZ21q the reader\'s examples: '+Q.map(q=>q.id+' "'+q.h+'"').join('; '),Q.filter(q=>q.h!==q.want));}
   L.say(G.length===7&&G.every(x=>x.ok),'TC-PZ21m the audit\'s examples have these words now: '+G.map(x=>'puzzle '+x.was.split(':')[0]+' ('+x.san+') "'+x.h+'"').join('; '),G.filter(x=>!x.ok));}
  line('n','every hint is a sentence this gate knows');
  size.sort((a,b)=>b[0]-a[0]);L.note('the longest hints: '+size.slice(0,3).map(x=>x[1]+' move '+(x[2]+1)+', '+x[0]+' letters, "'+x[3]+'"').join('; '));}

// ── the screen: two puzzles of the first rank, the hint with the most letters in it and one of a player in check, by the count's own number box
const GEOS=[{k:'kunal761',geo:'kunal761'},{k:'se',geo:'se'}].filter(g=>!process.env.CT_G549_GEOS||process.env.CT_G549_GEOS.split(',').includes(g.k));
async function screen(){const Z=require('../drive/puzzles');const {READ,tapName,launch,bubble}=require('../drive/bubble');
  const NEED=[/^Back to Journey$/,/^Menu and settings$/,/^Hint$/,/^Show move$/,/^Reset$/,/^Flip$/,/^Previous puzzle$/,/^Next puzzle$/,/^(Puzzle )?\d+ of \d+/];const esc=(t)=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  for(const G of GEOS){const P=G.k+': ',b=await launch(G,'g549-'+G.k);let err=null;const got=[];
    try{await b.open();await Z.states['train-first'](b);await b.settle(500);
      for(const id of ['g2','g28']){const q=await Z.toPz(b,id,700),p=q.p,task='^'+esc(p.goal)+'$';const m0=await b.page.evaluate(READ,{says:'^\u{1F4A1}',task});await tapName(b,'Hint');await b.settle(400);const m=await b.page.evaluate(READ,{says:'^\u{1F4A1}',task});await b.shot('557-pz21-'+id+'-'+G.k);got.push({id,p,m0,m,h:E.pzHintAt(p,0)});}
    }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    L.say(!err&&got.length===2&&got.every(x=>x.m&&x.m.bub&&x.m.bub.text.endsWith(x.h)),P+'TC-PZ21o Hint says, on the puzzle with the longest of them, "'+(got[0]&&got[0].m&&got[0].m.bub&&got[0].m.bub.text)+'", and on one where he is in check, "'+(got[1]&&got[1].m&&got[1].m.bub&&got[1].m.bub.text)+'"'+(err?' ('+err+')':''),{});
    for(const x of got)if(x.m&&x.m.bub)bubble(P,'the hint of '+x.id,x.m,x.m0,null,Object.assign({},G,{need:NEED}),new RegExp(esc(x.h)+'$'),'TC-PZ21o/');
    L.say(b.errs.length===0,P+'TC-PZ21p zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}}

L.run(async()=>{if(BLOCKS.includes('words'))words();if(BLOCKS.includes('screen'))await screen();
},'549-puzzle-hints-fit-the-move-they-are-about');
