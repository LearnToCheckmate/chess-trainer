'use strict';
// gates/regress/607-a-win-that-got-away-is-won-again-to-the-end.js - A WIN THAT GOT AWAY IS WON AGAIN, TO THE END. TC-DR16a..z, US-R424.
//
// WHY [#557 DR16, batch 18 B23; jobs/a-win-that-got-away-is-won-again-to-the-end-2026-12-24; the second and third screen of the picture on question 308, his yes of 11:37am ET on 24 Dec 2026]: a game he was
// winning and did not win is put back on the board one step before the slip, and he plays it to the end against the app. The bubble says what happened then, what it took now, and which move threw it away.
//
// WHAT IT READS. The node lines (a to k) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed), never a copy of the functions. EVERY POSITION HERE IS MADE UP, and what a line
// expects was worked out by hand on its board; the engine's words over three of them (ENG) were recorded from the app's own engine to depth 18, 18 and 16. The page lines (p to x) drive the app in a browser.
//   TC-DR16a DENOMINATOR the made-up games play out, and the job's own numbers are the app's.
//   TC-DR16b won: mate whatever the numbers say; a queen more from six pawns ahead on, not under it and not with a queen each; six half-moves in a row at six pawns, five are not enough.
//   TC-DR16c lost again: under a pawn ahead, and a pawn is not under it.
//   TC-DR16d not won: stalemate, the same position a third time and not the second, too few pieces, a blocked position, fifty moves.
//   TC-DR16e the move that did it is the one that cost most of the winning chances, the later of two alike, of a draw the last; Try again starts at the board before it.
//   TC-DR16f what is dealt: ten, the newest first, none twice, none that is no win after all; it goes on at the first one not won; a win that needed no second try never comes again.
//   TC-DR16g the others come back once, alone, on their day, 3 to 7 days later.
//   TC-DR16h the question: what became of it in his game, by what was left of the lead, on the clock, or with no move to blame; and its short form.
//   TC-DR16i after each answer: how he stands in words, and a warning only where the move cost him something.
//   TC-DR16j what the move did, by the drills' own rules, and what it took, by the reviews'; where no rule fits it names the move and claims nothing.
//   TC-DR16k the words around it: the two buttons, the card after the last one, nothing left today.
//   TC-DR16p the question on the screen: the title, "Win 1 of 3", whose move it is, the bubble; nothing cut, nothing under 12 points, the board at its full size.
//   TC-DR16q one played right to the end against the app's own engine: the app answers every move, it is won, and the bubble says what it took. The board does not move from the question to the end.
//   TC-DR16r the same one thrown away on purpose first: the game stops, the bubble names the move and why, Try again puts the board one move back; won then, it is kept to come back once.
//   TC-DR16s stalemate and a third repetition end it as not won and say so, and a new queen wins it (the engine's answers made up in this file).
//   TC-DR16t left and opened again it goes on at the first one not won, closed and opened again too; the way back leads to the page.
//   TC-DR16u Hint names no move, Show names it, Reset starts anew, Flip turns the board; one the answer was shown of comes back.
//   TC-DR16v with no engine his move goes back and the bubble says so.
//   TC-DR16w zero app errors in every session.
//   TC-DR16x the button of the card on Trouble spots opens it, over the made-up player of gates/drive/whole-games.js, and Back leads there again.
// Parts of the page half: CT_G607_PARTS=p,s,t,u,v,d (p holds q and r, d is x); sizes: CT_G607_GEOS. The driving is in gates/drive/play-again.js. NOT COVERED: how long the engine needs on his phone (400,000 positions a move at the most: TRY_NODES).
const L=require('../lib'),E=require('../engine-extract.js'),PA=require('../drive/play-again.js'),WG=require('../drive/whole-games.js');
console.log('607-a-win-that-got-away-is-won-again-to-the-end: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ONLY=process.env.CT_G607_ONLY||'',j=JSON.stringify,txt=(y)=>[y.head,y.a,y.b,y.c,y.z].filter(Boolean).join(' ');
const play=(fen,sans)=>{const P=[E.fromFEN(fen)];for(const s of sans){const g=P[P.length-1],m=E.findMoveBySAN(g,s);if(!m)throw new Error('no move '+s+' in '+E.toFEN(g));P.push(E.makeMove(g,m));}return P;};
const none=(P)=>P.map(()=>null),is=(P,S,side,kind)=>{const x=E.tryEnd(P,S,side,kind||'wins');return x?x.k+' '+x.by:'-';};
// the pawn that has to run: 1.h4 queens in time, 1.Kxf4 lets the a-pawn through and nobody wins. A knight that can be taken. A mate on the back rank.
const RUN='8/p7/8/8/1k3p2/5K2/7P/8 w - - 0 1',KNIGHT='r4rk1/ppp2ppp/8/8/8/2n5/PPP2PPP/R1B1R1K1 w - - 0 1',MATE='6k1/5ppp/8/8/8/6P1/1q3P1P/3R2K1 w - - 0 1',PAT='7k/8/6K1/8/8/8/5Q2/8 w - - 0 1';
const pv=(s)=>s.split(' '),ENG={[RUN]:{at:{w:1206,best:'h2h4',pv:pv('h2h4 b4c4 h4h5 a7a6 f3f4 c4d4 h5h6 d4c4 h6h7 c4b4')},out:{w:0,best:'a7a5',pv:pv('a7a5 f4e3 a5a4 e3d2 b4b3 d2c1 b3a2 c1c2 a4a3 h2h4')}},
  [KNIGHT]:{at:{w:401,best:'b2c3',pv:pv('b2c3 a8e8 e1e8 f8e8 g1f1 f7f5 c1e3 b7b6 a2a4 h7h6')},out:{w:36,best:'c3b5',pv:pv('c3b5 d2e3 f8d8 a1d1 f7f6 a2a4 b5d6 b2b3 b7b6 g1f1')}},
  [MATE]:{at:{w:99900,best:'d1d8',pv:['d1d8']},out:{w:-825,best:'b2d2',pv:pv('b2d2 f2f4 g8f8 g3g4 f8e7 g4g5 d2e1 g1g2 g7g6 f4f5')}}};
const D=Date.UTC(2026,9,20,15),DAY=864e5,win=(gid,fen,played,o)=>Object.assign({gid,date:D,side:'w',ply:60,from:50,fen,played,how:'slip',lead:4.1,after:0,best:null,res:'lost'},o||{});
const W3=[win('w1',RUN,'Kxf4',{ply:84,lead:9,res:'drawn'}),win('w2',MATE,'Rd2',{date:D-3*DAY,lead:10,after:-8.2}),win('w3',KNIGHT,'Bd2',{date:D-9*DAY,lead:4,after:0.4})];

L.run(async()=>{
 if(ONLY!=='page'){
  // ── a
  L.say([RUN,KNIGHT,MATE,PAT].every(f=>E.toFEN(E.fromFEN(f))===f&&E.getStatus(E.fromFEN(f))==='playing')&&W3.every(e=>!!E.findMoveBySAN(E.fromFEN(e.fen),e.played)),'TC-DR16a DENOMINATOR four made-up positions, each with White to move, and in three of them the move that "was played"',{});
  L.say(E.TRY_SET===10&&E.TRY_GONE===100&&E.TRY_SAFE===600&&E.TRY_RUN===6&&E.TRY_DEEP===18,'TC-DR16a the job\'s own numbers: '+E.TRY_SET+' wins, gone under '+E.TRY_GONE/100+' pawn, safe at '+E.TRY_SAFE/100+' for '+E.TRY_RUN+' half-moves, the first right move read to depth '+E.TRY_DEEP,{});
  L.say(E.TRY_DEPTH>=16&&E.TRY_NODES<=500000,'TC-DR16a one search a move, to depth '+E.TRY_DEPTH+' and never over more than '+E.TRY_NODES+' positions',{});

  // ── b: won
  {const M=play(MATE,['Rd8#']),Q=play('8/8/8/8/1P3k2/5P2/2K4p/8 b - - 0 1',['h1=Q']),QQ=play('7q/8/8/8/1P3k2/5P2/2K4p/8 b - - 0 1',['h1=Q']),both=play('Q7/8/8/8/1P3k2/5P2/2K4p/8 b - - 0 1',['h1=Q']);
   L.say(is(M,none(M),'w')==='won mate'&&is(M,none(M),'b')==='lost mated','TC-DR16b mate wins, with no number from the engine: '+is(M,none(M),'w')+'; on the other side of it: '+is(M,none(M),'b'),{});
   const a=[600,599,900].map(s=>is(Q,[500,s],'b')),q2=is(QQ,[900,900],'b'),q1=is(both,[900,900],'b');
   L.say(a.join()==='won queen,-,won queen'&&q2==='won queen'&&q1==='-','TC-DR16b a queen more wins at six pawns ahead ('+a[0]+') and not at 5.99 ('+a[1]+'); with a queen each there is none more, whatever the lead ('+q1+')',{a,q2,q1});
   const R=play('4k3/pppppppp/8/8/8/8/PPPPPPPP/R3K3 w - - 0 1',['a3','a6','b3','b6','c3','c6','d3']),s6=[500,600,600,600,600,600,600],b=[is(R.slice(0,7),s6,'w'),is(R.slice(0,7),[500,600,600,599,600,600,600],'w'),is(R.slice(0,6),[600,600,600,600,600,600],'w'),is(R,[500,300,600,600,600,600,600,600],'w')];
   L.say(b.join()==='won safe,-,-,won safe','TC-DR16b six half-moves in a row at six pawns ahead win; one of them at 5.99 does not, nor five of them with the board he began from counted in; and the six may begin later: '+b.join(', '),{b});}

  // ── c: lost
  {const R=play('4k3/pppppppp/8/8/8/8/PPPPPPPP/R3K3 w - - 0 1',['a3']),a=[100,99,-900].map(s=>is(R,[500,s],'w'));L.say(a.join()==='-,lost lead,lost lead','TC-DR16c a pawn ahead it goes on, 0.99 ahead the win is gone: '+a.join(', '),{a});}

  // ── d: not won
  {const st=play(PAT,['Qf7']),rk=play('4k3/8/8/8/8/8/4K3/R7 w - - 0 1',['Ra2','Ke7','Ra1','Ke8','Ra2','Ke7','Ra1','Ke8']),few=play('4k3/8/8/8/8/3p4/4K3/8 w - - 0 1',['Kxd3']),wall=play('4k3/8/8/p1p1p1p1/P1P1P1P1/8/8/4K3 w - - 0 1',['Kd2']);
   const at=(i)=>is(rk.slice(0,i+1),rk.slice(0,i+1).map(()=>500),'w'),r=rk.map((x,i)=>i?at(i):'').filter(Boolean);
   L.say(is(st,none(st),'w')==='drawn stalemate','TC-DR16d the other side with no move left and no check: '+is(st,none(st),'w'),{});
   L.say(r.slice(0,7).every(x=>x==='-')&&r[7]==='drawn repetition','TC-DR16d the rook goes to and fro: the first board comes a second time after four half-moves and nothing happens ('+r[3]+'), a third time after eight and it is over ('+r[7]+')',{r});
   L.say(is(few,none(few),'w')==='drawn material'&&is(wall,none(wall),'w')==='drawn dead','TC-DR16d two bare kings: '+is(few,none(few),'w')+'; eight pawns locked head to head: '+is(wall,none(wall),'w'),{});
   const quiet=(n)=>{const P=play('4k3/8/8/8/8/8/4K3/R7 w - - 0 1',['Ra2']);P[1]={...P[1],history:Array(n).fill({san:'Ra2',move:{fr:0,fc:0,tr:0,tc:0}})};return is(P,[500,500],'w');};L.say(quiet(100)==='drawn fifty'&&quiet(99)==='-','TC-DR16d a hundred half-moves without a capture or a pawn move: '+quiet(100)+'; ninety-nine: '+quiet(99),{});}

  // ── e: the move that did it
  {const R=play('4k3/pppppppp/8/8/8/8/PPPPPPPP/R3K3 w - - 0 1',['a3','a6','b3','b6','c3','c6']),f=(S,e)=>E.tryFault(R,S,'w',e||{k:'lost',by:'lead'});
   const a=f([1000,500,500,480,480,90,90]),b=f([1000,1000,1000,300,300,90,90]),c=f([300,200,200,200,200,200,200]),d=f([200,200,200,200,200,200,200]),z=f([300,0,300,300,300,300,300],{k:'drawn',by:'repetition'});
   L.say(a===5&&b===3&&c===1,'TC-DR16e the move that did it is the one that cost most of the winning chances: from 10 ahead to 5 is less than from 4.8 to 0.9 (his third, at place '+a+'), from 10 to 3 more than from 3 to 0.9 (his second, '+b+'), and the only one that cost anything ('+c+')',{a,b,c});
   L.say(d===5&&z===5,'TC-DR16e of moves that cost the same it is the last ('+d+'), and of a draw the last one too, whatever came before it ('+z+')',{d,z});
   const B=E.tryBack(R,[1,2,3,4,5,6,7],5);L.say(B.P.length===5&&B.S.join()==='1,2,3,4,5'&&B.P[4]===R[4]&&B.P[4].turn==='w','TC-DR16e Try again starts at the board before it, his turn: '+B.P.length+' positions of '+R.length+' are kept',{});}

  // ── f, g: what is dealt
  {const T0=new Date(2026,11,1,12).getTime(),A=[...Array(13)].map((_,i)=>({fen:'p'+i+' w - - 0 1',res:i%3?'lost':'drawn'})),K=(i)=>'p'+i+' w - -',nn=(Q)=>Q.keys.map(k=>+/^p(\d+)/.exec(k)[1]).join(' ')+' at '+Q.at,ok=(t)=>({t:t||T0+5,ok:1}),deal=(Dd,w,now,no)=>E.tryDeal(L2,'wins',Dd,w,now||T0+9e5,no);
   const L2=A.slice();L2.splice(2,0,{fen:'p1 w - - 5 9',res:'lost'});const set={made:T0,cards:[0,1,2,3,4,5,6,7,8,9].map(K)},one=deal(null,{}),all={};for(let i=0;i<10;i++)all[K(i)]=ok();
   L.say(one.deal===true&&nn(one)==='0 1 2 3 4 5 6 7 8 9 at 0'&&one.cards.length===10&&one.cards[1]===L2[1],'TC-DR16f of fourteen wins, two of them in one position, ten are dealt in their order and none twice: '+nn(one),{});
   const on=deal(set,{[K(0)]:ok(),[K(1)]:ok()}),gap=deal(set,{[K(0)]:ok(),[K(2)]:ok()}),was=deal(set,{[K(0)]:ok(T0-9)});
   L.say(on.k==='on'&&on.at===2&&gap.at===1&&gap.done.join()==='true,false,true,false,false,false,false,false,false,false'&&was.at===0,'TC-DR16f opened again it goes on at the first one not won: after the first two at '+(on.at+1)+', with the second passed over at '+(gap.at+1)+'; one won before the ten were dealt does not count for them ('+(was.at+1)+')',{});
   const next=deal(set,all),end=deal(null,Object.assign({},all,{[K(10)]:ok(),[K(11)]:ok(),[K(12)]:ok()}));L.say(next.deal===true&&nn(next)==='10 11 12 at 0'&&end.k==='none'&&end.all===13&&end.wait===0,'TC-DR16f with all ten won the next are dealt, '+nn(next)+'; with every one won there is nothing left ('+end.k+' of '+end.all+')',{});
   const no=deal(null,{},T0,(k)=>k===K(3)),no2=deal(set,{[K(0)]:ok()},0,(k)=>k===K(1));L.say(nn(no)==='0 1 2 4 5 6 7 8 9 10 at 0'&&no2.at===1&&no2.keys.length===9&&no2.keys[1]===K(2),'TC-DR16f one that a closer look found to be no win is left out, of a new ten and of the ten he is in: '+nn(no),{});
   const m=E.tryMark(undefined,K(3),T0+9,true,'wins'),clean=E.tryMark(undefined,K(3),T0+9,false,'wins'),days=m.again?m.again.due-m.again.day:0,W=Object.assign({},all,{[K(3)]:m}),q=(n)=>deal(set,W,T0+n*DAY);
   L.say(j(clean)===j({t:T0+9,ok:1})&&days>=3&&days<=7&&nn(q(days-1))==='10 11 12 at 0'&&q(days).k==='due'&&nn(q(days))==='3 at 0'&&nn(q(days+30))==='3 at 0','TC-DR16g a win that needed no second try is done with; one that needed one comes back alone on its day, '+days+' days later, and not the day before',{m});
   const back=E.tryMark(m,K(3),T0+days*DAY,false,'wins'),again=E.tryMark(m,K(3),T0+days*DAY,true,'wins'),early=E.tryMark(m,K(3),T0+DAY,false,'wins');L.say(!!back.ok&&!back.again&&!!m.again&&!!again.again&&again.again.due>m.again.due&&!!early.again&&early.again.due===m.again.due,'TC-DR16g won on its return it is done with, thrown away again it waits again, and won once more in between it still comes back on its day',{back,again,early});}

  // ── h: the question
  {const day=E.tryDay({date:D}),q=(o,low)=>txt(E.tryAsk(win('x',RUN,'Kxf4',o),'wins',low)),Z=' Win it now: play it to the end. '+day,two='4k3/8/8/8/3p4/8/2N1N3/4K3 w - - 0 1';
   const got=[q({}),q({after:1.4}),q({after:3,lead:5}),q({lead:2.4}),q({how:'clock',played:'',after:null}),q({how:'end',after:4,res:'drawn'}),q({how:'end',after:4}),q({},true),q({how:'clock',played:'',after:null},true),
     txt(E.tryAsk(win('x','r3k3/1P6/8/8/8/8/8/4K3 w - - 0 1','bxa8=Q'),'wins')),txt(E.tryAsk(win('x','4k3/1P6/8/8/8/8/8/4K3 w - - 0 1','b8=R'),'wins')),txt(E.tryAsk(win('x','4k3/8/8/8/8/8/8/4K2R w K - 0 1','O-O'),'wins')),txt(E.tryAsk(win('x','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','exd6'),'wins')),txt(E.tryAsk(win('x',two,'Nexd4'),'wins')),txt(E.tryAsk(win('x',RUN,'h3'),'wins'))];
   const want=['You are winning here. In your game you took the pawn on f4 and the win was gone.'+Z,'You are winning here. In your game you took the pawn on f4 and most of your lead was gone.'+Z,'You are winning here. In your game you took the pawn on f4 and part of your lead was gone.'+Z,'You are well ahead here. In your game you took the pawn on f4 and the win was gone.'+Z,
     'You are winning here. In your game your time ran out.'+Z,'You are winning here. In your game it ended here, in a draw.'+Z,'You are winning here. In your game it ended here, and you lost.'+Z,'In your game you took the pawn on f4 and the win was gone. Win it now.','In your game your time ran out. Win it now.',
     'You are winning here. In your game you took the rook on a8 and made a queen and the win was gone.'+Z,'You are winning here. In your game you made a rook on b8 and the win was gone.'+Z,'You are winning here. In your game you castled and the win was gone.'+Z,'You are winning here. In your game you took the pawn on d5 and the win was gone.'+Z,'You are winning here. In your game you took the pawn on d4 with the knight and the win was gone.'+Z,'You are winning here. In your game you played pawn to h3 and the win was gone.'+Z];
   const bad=want.map((w,i)=>got[i]===w?null:'"'+got[i]+'" for "'+w+'"').filter(Boolean);L.say(want.length===got.length&&!bad.length,'TC-DR16h the question, '+want.length+' forms of it as written here: "'+got[0]+'" "'+got[4]+'" "'+got[5]+'" "'+got[7]+'"',bad);
   L.say(/^From your game of \S/.test(day)&&E.tryDay({})==='From your game','TC-DR16h the day of the game stands under it ("'+day+'"), and without a date only that it is his',{});
   L.say(E.tryGoal(W3[0],'wins',true)==='White to move. Win it: play it to the end.'&&E.tryGoal(W3[0],'wins',false)==='White to move','TC-DR16h the task under the bubble, and its short form: "'+E.tryGoal(W3[0],'wins',true)+'"',{});}

  // ── i: after each answer
  {const o=(s,was)=>txt(E.tryOn('Kc4','w',s,was,'wins')),got=[o(900,900),o(400,420),o(250,300),o(120,170),o(400,900),o(200,900),o(130,310),o(300,null)];
   const want=['Black answers Kc4. You are still winning. Your move.','Black answers Kc4. You are still winning. Your move.','Black answers Kc4. You are still well ahead. Your move.','Black answers Kc4. You are a little ahead. Your move.','Black answers Kc4. Careful: some of your lead is gone. Your move.','Black answers Kc4. Careful: some of your lead is gone. Your move.','Black answers Kc4. Careful: some of your lead is gone. Your move.','Black answers Kc4. You are still winning. Your move.'];
   const bad=want.map((w,i)=>got[i]===w?null:'"'+got[i]+'" for "'+w+'"').filter(Boolean);L.say(got.length===want.length&&!bad.length&&/^White answers/.test(txt(E.tryOn('Kc4','b',900,900,'wins'))),'TC-DR16i after an answer it says how he stands, and warns where the move cost him something (from 9.0 to 4.0, not from 4.2 to 4.0): "'+got[0]+'" "'+got[4]+'"',bad);}

  // ── j: what it took and what the move did
  {const told=(e,first,n)=>{const F=ENG[e.fen];return txt(E.tryTold(e,'wins',{k:'won',by:'queen'},F,first,n||1,3));},lost=(e)=>{const g=E.fromFEN(e.fen),F=ENG[e.fen];return txt(E.tryLost({k:'lost',by:'lead'},e.played,0,E.tryWhy(g,E.findMoveBySAN(g,e.played),F.at,F.out),'wins'));};
   const got=[told(W3[0],'h4'),told(W3[1],'Rd8',2),told(W3[2],'bxc3',3),told(W3[2],'Kf1',3),lost(W3[0]),lost(W3[1]),lost(W3[2])];
   const want=['Won. The move to find was h4. In your game you played Kxf4. It allows a5: you go from completely winning to level. 1 of 3 won so far','Won. Rd8 is mate. In your game you played Rd2. It hangs the rook (Qxd2). 2 of 3 won so far','Won. bxc3 wins their knight. In your game you played Bd2. It lets the knight on c3 get away (Nb5). 3 of 3 won so far','Won. The best first move was bxc3: it wins their knight. In your game you played Bd2. It lets the knight on c3 get away (Nb5). 3 of 3 won so far',
     '\u2717 Kxf4 lets the win go. It allows a5: you go from completely winning to level.','\u2717 Rd2 lets the win go. It hangs the rook (Qxd2).','\u2717 Bd2 lets the win go. It lets the knight on c3 get away (Nb5).'];
   const bad=want.map((w,i)=>got[i]===w?null:'"'+got[i]+'" for "'+w+'"').filter(Boolean);L.say(got.length===want.length&&!bad.length,'TC-DR16j what it took and what the move of his game did, over three positions read by hand: "'+got[0]+'" "'+got[2]+'" "'+got[5]+'"',bad);
   const p=win('x',PAT,'Qf7',{best:'f2f8'}),sm=E.tryWhy(E.fromFEN(PAT),E.findMoveBySAN(E.fromFEN(PAT),'Qf7'),null,null);
   L.say(sm==='is stalemate, and that is a draw'&&txt(E.tryTold(p,'wins',{k:'won',by:'mate'},null,'Qf8',1,1))==='Won. Qf8 is mate. 1 of 1 won so far','TC-DR16j a stalemate is called one ("It '+sm+'."), and before the engine has said a word the bubble claims only what the board shows',{});
   L.say(E.tryWhy(E.fromFEN(RUN),E.findMoveBySAN(E.fromFEN(RUN),'h3'),null,null)===''&&txt(E.tryLost({k:'lost',by:'lead'},'h3',0,'','wins'))==='\u2717 h3 lets the win go.'&&E.tryLost({k:'lost',by:'lead'},'h3',1,'','wins').head==='\u2717 h3 let the win go, one move ago.'&&E.tryLost({k:'lost',by:'lead'},'h3',3,'','wins').head==='\u2717 h3 let the win go, 3 moves ago.','TC-DR16j where no rule finds a reason it names the move and claims nothing, and says how long ago it was: "'+E.tryLost({k:'lost',by:'lead'},'h3',3,'','wins').head+'"',{});
   const d=Object.keys(E.TRY_DRAW).map(k=>txt(E.tryLost({k:'drawn',by:k},'x',0,'','wins')));L.say(d.length===6&&new Set(d).size===6&&d.every(t=>/^\u2717 Not won\. /.test(t)&&!/undefined/.test(t))&&/Stalemate/.test(d[0])&&/three times/.test(d[1]),'TC-DR16j a draw says which rule made it one: "'+d[0]+'" "'+d[1]+'"',{d});}

  // ── k: the words around it
  {const Q=(k,n,d,o)=>Object.assign({k,keys:Array(n).fill('x'),done:Array(n).fill(false).map((x,i)=>i<d)},o||{}),door=[E.tryDoor(Q('new',10,0),'wins'),E.tryDoor(Q('on',10,3),'wins'),E.tryDoor(Q('due',2,0),'wins'),E.tryDoor(Q('none',0,0,{all:4}),'wins'),E.tryDoor(Q('none',0,0,{all:0}),'wins')],e=(n,f,b,t)=>E.drillEndTxt({kind:'wins',n,fixed:f,back:b},t);
   L.say(door.join('|')==='|3 of 10 won|2 due today|All won|','TC-DR16k beside Win them now: nothing for a new ten, then "'+door[1]+'", "'+door[2]+'", "'+door[3]+'"',{door});
   const got=[e(10,10,0),e(10,10,3),e(10,6,1),e(10,0,0),e(1,1,1),e(1,0,0),e(10,6,2,true),e(1,1,0,true),e(1,0,0,true),E.tryNone({all:0},'wins'),E.tryNone({all:5,wait:0},'wins'),E.tryNone({all:5,wait:1},'wins'),E.tryNone({all:5,wait:3},'wins')];
   const P='\u{1F389} ',want=[P+"That's all 10: you won every one.",P+"That's all 10: you won every one. 3 of them come back once, in 3 to 7 days.",P+'You won 6 of these 10. One of them comes back once, in 3 to 7 days.','None of these 10 is won yet.',P+'That was the only one, and you won it. It comes back once, in 3 to 7 days.','That was the only one: not this time.',P+'You won 6 of 10',P+'You won it','Not this time','There is no win to play again yet.','You have won them all. New ones come with your games.','You have won them all. One comes back in a few days.','You have won them all. 3 come back in a few days.'];
   const bad=want.map((w,i)=>got[i]===w?null:'"'+got[i]+'" for "'+w+'"').filter(Boolean);L.say(got.length===want.length&&!bad.length,'TC-DR16k the card after the last one, in its forms, and what the button says when nothing is left: "'+got[2]+'" "'+got[10]+'"',bad);}
 }
 // ═══ THE PRACTICE, in the app. The three wins of W3 are handed to it as the card on the page hands them (window.__ctAway); in part d it is the card's own button. The engine is the app's own but in part s
 if(ONLY!=='node'){const PARTS=(process.env.CT_G607_PARTS||'p,s,t,u,v,d').split(','),PART=(x)=>PARTS.includes(x),GEOS=(process.env.CT_G607_GEOS||'kunal761,w375h667,se,w761h375').split(',').filter(g=>PA.SIZES[g]);
  const K=PA.kit(L,E,{pre:'g607',kind:'wins'}),{read,at,board,uci,enter}=K,tap=(ct,ms)=>K.b.tapCt(ct,ms),rest=(ms)=>K.b.settle(ms),shot=(n)=>K.b.shot('557-dr16-'+n),kept=(m,f)=>K.kept(m,E.tryKey(f)),bad=(m)=>m.words.filter(w=>w.fs<12||w.out||w.cut);
  const close=async(tag)=>{const c=await K.close();L.say(c.n===0,'TC-DR16w '+tag+': zero app errors',c.e);};
  // the pawn runs, move after move, against whatever the app answers, until the bubble says how it ended; what was said on the way
  const run=async(fen,first)=>{let g=E.fromFEN(fen),u=first;const said=[];for(let k=0;k<14;k++){const ms=E.getLegal(g),mv=ms.find(m=>E._mvUci(m)===u);if(mv.promo){await K.b.move(u.slice(0,2),u.slice(2,4),350);await K.b.page.locator('[aria-label="Queen"],[aria-label="queen"]').first().click({timeout:3000}).catch(()=>{});}else await uci(u);await rest(150);const m=await at(/^(Black answers|Won|\u2717)/);said.push(m);g=E.makeMove(g,mv);
    const san=(/^Black answers (\S+)\./.exec(m)||[])[1],r=san&&E.findMoveBySAN(g,san);if(!r)break;g=E.makeMove(g,r);await rest(120);const ps=E.getLegal(g).filter(m=>g.board[m.fr][m.fc].t==='p'&&m.fc===7).sort((x,y)=>(x.promo==='q'?0:1)-(y.promo==='q'?0:1));if(!ps.length)break;u=E._mvUci(ps[0]);}return said;};
  try{
  if(PART('p'))for(const g of GEOS){const low=g==='se',up=g!=='w761h375';await K.launch('run',g);const q=await enter(W3),B0=await board(),ask=txt(E.tryAsk(W3[0],'wins',low));await shot('question-'+g);
   L.say(q.title==='Wins that got away'&&q.count==='Win 1 of 3'&&q.line==='White to move'&&/trouble spots/i.test((q.back||{}).name||''),'TC-DR16p '+g+' the drill\'s own screen: "'+q.title+'", "'+q.count+'", "'+q.line+'", Back says "'+(q.back&&q.back.name)+'"',{title:q.title,count:q.count,line:q.line});
   L.say(q.msg===ask&&q.hid<=1&&q.words.length>=6&&!bad(q).length,'TC-DR16p '+g+' the bubble asks: "'+q.msg+'"; '+q.words.length+' pieces of text on the screen, none cut, none under 12 points',{msg:q.msg,ask,hid:q.hid,bad:bad(q)});
   const bw=+B0.split(' ')[2],full=up?q.vw-8:q.vh*0.8;L.say(bw>=full,'TC-DR16p '+g+' the board is '+bw+' wide on a screen of '+q.vw+' by '+q.vh,{B0});
   // thrown away on purpose
   await uci('f3f4');await at(/to level\. Try again$/,20000);const x=await read(),B1=await board();await shot('lost-'+g);
   L.say(x.msg.startsWith('\u2717 Kxf4 lets the win go. It allows a5: you go from ')&&/ to level\. Try again$/.test(x.msg)&&x.line==='Not won yet','TC-DR16r '+g+' the king takes the pawn on f4 as it did in the game: "'+x.msg+'", and the count box says "'+x.line+'"',{msg:x.msg,line:x.line});
   L.say(!!x.again&&x.again.h>=43.5&&x.again.whole&&!!x.hint&&x.hint.off&&x.reset.name==='Try again','TC-DR16r '+g+' Try again stands whole in the bubble, '+(x.again?Math.round(x.again.w)+' by '+Math.round(x.again.h):'-')+' to the finger, and on the curled arrow; while it stands so there is no hint to ask for',{again:x.again,reset:x.reset});
   await tap('away-again',500);const y=await read(),B2=await board();L.say(y.msg==='Here you played Kxf4. Find a better move.'&&!y.again&&y.line==='White to move','TC-DR16r '+g+' it puts the board one move back and says what it was: "'+y.msg+'"',{});
   // and won, to the end
   const said=await run(RUN,'h2h4');await rest(400);await at(/In your game/,15000);const z=await read(),B3=await board();await shot('won-'+g);
   L.say(said.length===3&&said.slice(0,-1).every(m=>/^Black answers \S+\. You are still winning\. Your move\.$/.test(m))&&/^Won/.test(said[said.length-1]),'TC-DR16q '+g+' the pawn runs from h2 to h6 with the app answering each move, six half-moves far ahead, and it is won: "'+said.join('" "')+'"',{said});
   L.say(/^Won\. The move to find was h4\. In your game you played Kxf4\. It allows a5: you go from \S.* to level\. 1 of 3 won so far$/.test(z.msg||'')&&z.count==='Win 1 of 3'&&z.line==='Won'&&!bad(z).length,'TC-DR16q '+g+' and what it took: "'+z.msg+'"; the count box says "'+z.line+'"',{msg:z.msg,line:z.line,bad:bad(z)});
   if(up)L.say(!!q.bub&&[x.bub,y.bub,z.bub].every(r=>r===q.bub),'TC-DR16q '+g+' the bubble keeps one size from the question to the end, short words or long: '+[q.bub,x.bub,y.bub,z.bub].join(' | '),{});
   const k=kept(z,RUN);L.say(!!k&&!!k.again&&k.again.due-k.again.day>=3&&k.again.due-k.again.day<=7,'TC-DR16r '+g+' it needed a second try, so it is kept with the day it comes back',{k});
   await rest(400);await tap('drill-next',700);const n=await read(),B4=await board();L.say(n.count==='Win 2 of 3'&&n.msg===txt(E.tryAsk(W3[1],'wins',low)),'TC-DR16p '+g+' Next asks the second: "'+n.msg+'"',{msg:n.msg});
   await uci('d1d8');await at(/^Won\. Rd8 is mate/);const c=await read(),B5=await board(),kc=kept(c,MATE);L.say(/^Won\. Rd8 is mate\./.test(c.msg||'')&&!!kc&&kc.ok===1,'TC-DR16q '+g+' the mate wins at once, and won at the first try it is done with: "'+c.msg+'"',{msg:c.msg,kc});
   L.say(!!B0&&[B1,B2,B3,B4,B5].every(x=>x===B0),'TC-DR16q '+g+' the board does not move: '+[B0,B1,B2,B3,B4,B5].join(' | ')+' (asked, thrown away, tried again, won, the next one, won)',{});await close('run '+g);}
  if(PART('s')){// the engine's answers, made up: the rook goes to and fro and the king with it, White five ahead all the while
   const RK='4k3/8/8/8/8/8/4K3/R7 w - - 0 1',QU='8/P7/8/8/8/2k5/8/K7 w - - 0 1',T=Object.assign(PA.table(E,RK,['Ra2','Ke7','Ra1','Ke8','Ra2','Ke7','Ra1','Ke8'],500),PA.table(E,PAT,['Qf8'],900),PA.table(E,QU,['a8=Q','Kb3'],900)),list=[win('s1',PAT,'Qf7',{after:0,res:'drawn',lead:10}),win('s2',RK,'Kd2',{date:D-DAY,lead:5}),win('s3',QU,'Kb1',{date:D-2*DAY,lead:9})];
   await K.launch('draws','kunal761',{table:T});await enter(list);await uci('f2f7');await at(/^\u2717/);const x=await read();await shot('stalemate-kunal761');
   L.say(x.msg==='\u2717 Not won. '+E.TRY_DRAW.stalemate+' Try again'&&x.line==='Not won yet'&&!kept(x,PAT),'TC-DR16s stalemate ends it as not won and says so: "'+x.msg+'"; nothing is kept of it',{msg:x.msg,work:x.work});
   await tap('away-again',500);await rest(300);await uci('f2f8');const w=await at(/^Won/);L.say(/^Won\. Qf8 is mate\./.test(w),'TC-DR16s tried again, one move before it, it is won: "'+w+'"',{});await rest(300);await tap('drill-next',700);
   const said=await K.line(['a1a2','a2a1','a1a2','a2a1']),z=await read();await shot('three-times-kunal761');
   L.say(said.length===4&&said.slice(0,3).every(m=>/^Black answers K/.test(m))&&z.msg==='\u2717 Not won. '+E.TRY_DRAW.repetition+' Try again','TC-DR16s the rook goes to and fro and the first board stands there a third time after four moves of his: "'+z.msg+'"',{said,msg:z.msg});
   await rest(300);await tap('drill-next',700);await K.b.move('a7','a8',350);await K.b.page.locator('[aria-label="Queen"],[aria-label="queen"]').first().click({timeout:3000}).catch(()=>{});await at(/^Won/);const w3=await read();L.say(/^Won\. a8=Q makes a new queen\./.test(w3.msg||'')&&w3.line==='Won'&&!!(kept(w3,QU)||{}).ok,'TC-DR16s a pawn that becomes a queen wins it on the spot, a queen more and far ahead: "'+w3.msg+'"',{msg:w3.msg,line:w3.line});await close('draws');}
  if(PART('t')){await K.launch('leave');await enter(W3);await tap('drill-next',700);await uci('d1d8');await at(/^Won/);await rest(300);await tap('pz-back',800);const p=await read();L.say(p.title!=='Wins that got away'&&!p.msg,'TC-DR16t the way back leaves the practice',{title:p.title});
   const a=await enter(W3);L.say(a.count==='Win 1 of 3'&&a.msg===txt(E.tryAsk(W3[0],'wins')),'TC-DR16t the second one is won and the first is not: opened again it goes on at "'+a.count+'"',{count:a.count});await tap('drill-next',700);await at(/^Won\. Rd8/,8000);const s=await read();L.say(s.count==='Win 2 of 3'&&s.line==='Won'&&/^Won\. Rd8 is mate\./.test(s.msg||''),'TC-DR16t and the one he won stands there as won: "'+s.msg+'"',{line:s.line,msg:s.msg});
   await K.b.open();await rest(400);const c=await enter(W3);await tap('drill-next',700);const c2=await read();L.say(c.count==='Win 1 of 3'&&c2.line==='Won','TC-DR16t closed and opened again, the app still knows ("'+c.count+'", then "'+c2.line+'")',{});
   await tap('drill-next',700);await rest(200);await tap('drill-next',700);const e=await read();L.say(/^\u{1F389} You won 1 of these 3\.The 2 left/u.test(e.end||''),'TC-DR16t after the last one a card counts them and offers the ones left: "'+e.end+'"',{});await tap('drill-end-again',700);const f=await read();L.say(f.count==='Win 1 of 3'&&!f.end,'TC-DR16t which goes to the first of them: "'+f.count+'"',{});await close('leave');}
  if(PART('u')){await K.launch('help');await enter([W3[2]]);await tap('drill-hint',300);const h=await at(/\u{1F4A1}/u);L.say(/\u{1F4A1} \S/u.test(h)&&!/bxc3/.test(h),'TC-DR16u Hint gives one line that does not name the move: "'+h+'"',{});await rest(450);await tap('drill-show',300);const s=await at(/\u{1F441}/u);L.say(/\u{1F441} Play bxc3\./u.test(s),'TC-DR16u Show names it: "'+s+'"',{});
   await rest(450);const F0=await K.b.board();await tap('drill-flip',500);const F1=await K.b.board();await rest(450);await tap('drill-flip',500);L.say(F0.flip!==F1.flip&&F0.w===F1.w,'TC-DR16u Flip turns the board, the same size',{});await uci('b2c3');await at(/^Black answers/);await rest(450);await tap('drill-reset',600);const r=await read();L.say(r.msg===txt(E.tryAsk(W3[2],'wins')),'TC-DR16u Reset asks the question again, from its first board: "'+r.msg+'"',{});await close('help');
   await K.launch('shown');await enter([W3[1]]);await tap('drill-show',300);await at(/\u{1F441}/u);await rest(450);await uci('d1d8');await at(/Won/);const w=await read(),k=kept(w,MATE);L.say(!!k&&!!k.again,'TC-DR16u won with the answer shown it comes back all the same',{k});await close('shown');}
  if(PART('v')){await K.launch('no-engine','kunal761',{opts:{engineFail:'all'}});const q=await enter([W3[0]]);await uci('h2h4');const m=await at(/engine did not answer/,20000),x=await read(),f=(await K.b.engineFail()).failed;L.say(f>0&&/^The chess engine did not answer\. Try that again\./.test(m)&&x.line==='White to move'&&q.line==='White to move','TC-DR16v with no engine to answer ('+f+' failed to start) his move goes back and it is his turn: "'+m+'"',{m,line:x.line,f});await close('no-engine');}
  if(PART('d')){const G=await WG.player(E);await K.launch('door','kunal761',{player:G});await K.page();const w=await K.b.page.evaluate(()=>{const e=document.querySelector('[data-ct="away-play"]');return e?e.textContent.replace(/\s+/g,' ').trim():null;});await tap('away-play',500);const q=await K.up(),n=new Set(E.awayList(G.rows,G.W).map(e=>E.tryKey(e.fen))).size;
   L.say(w==='Win them now'&&q.title==='Wins that got away'&&q.count==='Win 1 of 3'&&n===3&&/^You are /.test(q.msg||''),'TC-DR16x the card\'s button, "'+w+'", opens the practice of his eight wins that got away: four games slipped in one position, one in another, and three stopped in a third, so there are '+n+': "'+q.count+'", "'+q.msg+'"',{w,n,title:q.title,count:q.count,msg:q.msg});
   await tap('pz-back',900);const p=await read();L.say(p.spots&&!p.msg,'TC-DR16x and Back leads to Trouble spots again',{title:p.title});await close('door');}
  }catch(e){L.say(false,'TC-DR16q could not be read to its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220));await K.stop();}}
},'607-a-win-that-got-away-is-won-again-to-the-end');
