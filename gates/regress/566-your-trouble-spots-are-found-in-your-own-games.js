'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here. This part reads the app's own question of his games out of chess.jsx, in node, over games made up in
// this file and, for the playing out of a game, over his 40 games of gates/fixtures/kunal.
// gates/regress/566-your-trouble-spots-are-found-in-your-own-games.js - ONE QUESTION IS ASKED OF HIS GAMES, AND EVERY FIGURE NAMES THE GAMES BEHIND IT. TC-DR12a..h, US-R381.
//
// WHY [#557 DR12, batch 18 B13; jobs/your-trouble-spots-are-found-in-your-own-games-2026-12-23, his idea of 4:20pm ET on 23 Dec 2026 on question 293: "we can actually see
// where they are struggling"]: the page Your trouble spots groups a player's games by set-up and by position, and LS40's first card of an opening does the same for one opening.
// Both count over the same games, so both ask ONE question (the lead's word of 24 Dec): gamesAsk(rows,q), with the rows of myGameRows(). THIS IS THE FIRST PART, the question alone;
// the finder, the page and their lines come to this gate with the parts that follow.
//
// WHAT IT READS: chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed), never a copy of the functions. The lesson names are lessons.js's own list.
// THE GAMES ARE MADE UP HERE, twelve of them, seven with White and five with Black, each written out below with what it is there for, and every figure a line expects is worked
// out by hand in this file from those twelve games: none is asked of the function first.
//   TC-DR12a a row: the first 40 half-moves of a stored game read out of a movetext with clock notes and a variation, its date, and the app's name for it by the order of its
//            moves. A set-up reached by another order of moves has no name: that is what `has` is for.
//   TC-DR12b his colour: won, drawn and lost from his side, and all twelve with no colour named.
//   TC-DR12c an opening by the app's name for it.
//   TC-DR12d a set-up, whatever the order of moves: the men stood there together after one of his first eight moves. A bishop traded off at move 5 still counts; a set-up
//            complete at move 9 does not; one more man asked for leaves out the games that never had all of them at once.
//   TC-DR12e an exact position from move 3 to move 8: three orders of moves reach it; the side to move is part of it; a position first reached at move 9, or at move 2, is not.
//   TC-DR12f one move of the other side among its first five, as written without + or #: at move 1, 2 and 3 it counts, at move 6 it does not.
//   TC-DR12g the answer: the games behind a figure, newest first; the other side's early moves that came in three games or more, most games first, each with its own figures, and
//            left out when a reply was asked for.
//   TC-DR12h a game is played out once: what gamesLook keeps is what the app's full reader (loadSANs) finds, over his 40 games and over a castle, a promotion, a capture in
//            passing and a square two knights can reach; gamesWarm plays out one game a call at the least, says how many are left, and an ask after it plays out none.
// NOT HERE: myGameRows (the rows as the app makes them of his list: his own accounts, never a followed one, never a pasted game) runs in the app and is read by this gate's lines
// of the page, in a browser, when the page is built.
// CONTROLS: gates/pairs/jobs/your-trouble-spots-are-found-in-your-own-games-2026-12-23.json.
const fs=require('fs'),path=require('path'),vm=require('vm');const L=require('../lib');const E=require('../engine-extract.js');
console.log('566-your-trouble-spots-are-found-in-your-own-games: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ROOT=path.join(__dirname,'..','..');
const OPEN=(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8'),c);return c.window.CTLESSONS.OPENINGS;})();
// ── the twelve games. [key, his colour, the result from his side, the date, the moves]
const G=[
 // White, the Colle by the lesson's own order of moves: the app names it
 ['w1','w','win',10,'1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. O-O O-O 8. Re1 Qc7'],
 // White, the same set-up by another order (1.Nf3, c3 before e3) against ...g6 at move 1: no name
 ['w2','w','loss',20,'1. Nf3 g6 2. d4 Bg7 3. c3 d6 4. e3 Nf6 5. Bd3 O-O 6. O-O Nbd7 7. Nbd2 e5 8. e4 Re8'],
 // White, ...g6 at move 2
 ['w3','w','loss',30,'1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. Bd3 d6 5. c3 O-O 6. O-O Nbd7 7. Nbd2 e5 8. e4 Re8'],
 // White, the bishop is traded off at move 5, before c3 is played
 ['w4','w','draw',40,'1. d4 d5 2. Nf3 Bf5 3. e3 e6 4. Bd3 Bxd3 5. Qxd3 Nf6 6. O-O c6 7. c3 Nbd7 8. Nbd2 Be7'],
 // White, ...g6 at move 3
 ['w5','w','win',50,'1. d4 d5 2. Nf3 Nf6 3. e3 g6 4. Bd3 Bg7 5. c3 O-O 6. Nbd2 c5 7. O-O Nc6 8. Re1 Qc7'],
 // White, a Queen's Gambit: pawn on c4, the four men d4 e3 Nf3 Bd3 together only at move 7, ...g6 at move 6
 ['w6','w','loss',60,'1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 g6 7. Bd3 c6 8. O-O Nbd7'],
 // White, the bishop reaches d3 at move 9
 ['w7','w','loss',70,'1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. c3 c5 5. Nbd2 Nc6 6. Be2 Bd6 7. O-O O-O 8. b3 b6 9. Bd3 Bb7'],
 // Black, the Spanish where White takes on c6 and then on e5
 ['b1','b','loss',15,'1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. Nxe5 Qd4 6. Nf3 Qxe4+ 7. Qe2 Qxe2+ 8. Kxe2 Bg4'],
 ['b2','b','loss',25,'1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. Nxe5 Nf6 6. d3 Bd6 7. Nf3 O-O 8. O-O Bg4'],
 // Black, the same position after 5.Nxe5 by another order of his own moves (2...a6, 3...Nc6)
 ['b3','b','win',35,'1. e4 e5 2. Nf3 a6 3. Bb5 Nc6 4. Bxc6 dxc6 5. Nxe5 Qd4 6. Nf3 Qxe4+ 7. Qe2 Qxe2+ 8. Kxe2 Bg4'],
 // Black, 1.d4 e5 and White takes: the app names it
 ['b4','b','draw',45,'1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Rb1 Qa3 8. Nd5 Ba5'],
 // Black, the other side's fifth move is written with a check mark
 ['b5','b','loss',55,'1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 h6 5. Bxf7+ Kxf7 6. Nxe5+ dxe5 7. Qxg4 Nf6 8. Qf5 Nc6'],
];
const rows=G.map(g=>E.gamesRow({pgn:g[4],date:g[3]},g[0],g[1],g[2],OPEN));
const ask=(q)=>E.gamesAsk(rows,q);
const fig=(a)=>a.n+' games, '+a.w+' won, '+a.d+' drawn, '+a.l+' lost';
const is=(a,n,w,d,l)=>!!a&&a.n===n&&a.w===w&&a.d===d&&a.l===l;
const keys=(a)=>(a&&a.keys||[]).join(',');const sorted=(a)=>(a&&a.keys||[]).slice().sort().join(',');
// a position after n half-moves of a made-up game, by the app's full reader
const after=(k,n)=>{const g=G.find(x=>x[0]===k);const R=E.loadSANs(E.pgnSans(g[4],40).slice(0,n));if(R.positions.length!==n+1)throw new Error('game '+k+' does not read to half-move '+n);return E.toFEN(R.positions[n]);};
const two=(f)=>f.split(' ').slice(0,2).join(' ');

L.run(async()=>{
  // every made-up game reads to its end with the app's full reader: a line below is about the question, never about a typing slip in this file
  const bad=G.filter(g=>{const s=E.pgnSans(g[4],40);const R=E.loadSANs(s);return !(R.ok&&R.plies.length===s.length&&s.length>=16);}).map(g=>g[0]);
  L.say(bad.length===0&&G.length===12,'TC-DR12a DENOMINATOR the twelve made-up games read to their end, sixteen half-moves or more each, with the app\'s full reader ('+(bad.length?bad.join(',')+' do not':'12 of 12')+')',{bad});

  // ── a: a row
  {const long='[Event "Live Chess"]\n[White "gatefriend"]\n[Black "Stranger"]\n[Result "1-0"]\n\n'+Array.from({length:30},(_,i)=>(i+1)+'. '+(i%2?'Ng1 {[%clk 0:09:5'+(i%10)+']} '+(i+1)+'... Ng8':'Nf3 {[%clk 0:09:58]} '+(i+1)+'... Nf6 (1... d5 2. d4) $1')).join(' ')+' 1-0';
   const r=E.gamesRow({pgn:long,date:1796000000000},'cc:1796000000000:gatefriend:Stranger','w','win',OPEN);
   const want=Array.from({length:40},(_,i)=>['Nf3','Nf6','Ng1','Ng8'][i%4]);
   L.say(!!r&&r.k==='cc:1796000000000:gatefriend:Stranger'&&r.side==='w'&&r.res==='win'&&r.at===1796000000000&&r.sans.length===40&&r.sans.join(' ')===want.join(' '),'TC-DR12a a row keeps the game\'s key, his colour, the result from his side and its date, and its first 40 half-moves of 60, read past the clock notes, a variation and a mark ('+(r?r.sans.length:'?')+' moves, the first four "'+(r?r.sans.slice(0,4).join(' '):'')+'")',{sans:r&&r.sans.slice(0,8)});
   const op=(k)=>rows.find(x=>x.k===k).op;
   L.say(op('w1')==='Colle System'&&op('b4')==='Englund Gambit'&&op('b1')==='Ruy López (Spanish)'&&op('w2')===null,'TC-DR12a the app\'s name for a game goes by the order of its moves: w1 is "'+op('w1')+'", b4 "'+op('b4')+'", b1 "'+op('b1')+'", and w2, the same set-up as w1 begun with 1.Nf3, has '+(op('w2')===null?'none':'"'+op('w2')+'"'),{w1:op('w1'),w2:op('w2')});}

  // ── b: his colour
  {const w=ask({side:'w'}),b=ask({side:'b'}),all=ask({});
   L.say(is(w,7,2,1,4)&&is(b,5,1,1,3)&&is(all,12,3,2,7),'TC-DR12b with White: '+fig(w)+' (7, 2, 1, 4 by hand); with Black: '+fig(b)+' (5, 1, 1, 3); no colour named: '+fig(all)+' (12, 3, 2, 7)',{w,b});
   L.say(sorted(w)==='w1,w2,w3,w4,w5,w6,w7'&&sorted(b)==='b1,b2,b3,b4,b5','TC-DR12b each figure names its games: White\'s are '+sorted(w)+', Black\'s '+sorted(b),{});}

  // ── c: the app's name
  {const c=ask({side:'w',op:'Colle System'}),e=ask({side:'b',op:'Englund Gambit'}),x=ask({side:'b',op:'Colle System'});
   L.say(is(c,3,2,0,1)&&sorted(c)==='w1,w5,w7'&&is(e,1,0,1,0)&&keys(e)==='b4'&&is(x,0,0,0,0),'TC-DR12c by the app\'s name: Colle System with White is '+fig(c)+' ('+sorted(c)+'; w1, w5 and w7 by hand, the three that begin 1.d4 d5 2.Nf3 Nf6 3.e3), Englund Gambit with Black '+fig(e)+', and Colle System with Black '+fig(x),{c,e});}

  // ── d: a set-up, whatever the order of moves
  {const four=['Pd4','Pe3','Nf3','Bd3'],a=ask({side:'w',has:four}),b=ask({side:'w',has:four.concat(['Pc3'])}),o=ask({side:'w',has:['Bd3','Nf3','Pe3','Pd4']});
   L.say(is(a,6,2,1,3)&&sorted(a)==='w1,w2,w3,w4,w5,w6','TC-DR12d pawns on d4 and e3, a knight on f3 and a bishop on d3 together after one of his first eight moves: '+fig(a)+' ('+sorted(a)+'). By hand six: w2 began 1.Nf3 and has no name, w4 had them after move 4 and lost the bishop at move 5, w6 had them at move 7; w7, whose bishop comes at move 9, is not one',{a});
   L.say(is(b,4,2,0,2)&&sorted(b)==='w1,w2,w3,w5','TC-DR12d with a pawn on c3 as well: '+fig(b)+' ('+sorted(b)+'). By hand four: w4 played c3 when the bishop was gone, w6 has its pawn on c4',{b});
   L.say(keys(o)===keys(a)&&is(o,6,2,1,3),'TC-DR12d the men may be named in any order: the same '+o.n+' games',{});}

  // ── e: an exact position
  {const P=after('b1',9),a=ask({side:'b',pos:P}),s=ask({side:'b',pos:two(P)}),w=ask({side:'b',pos:P.replace(' b ',' w ')});
   L.say(two(P)==='r1bqkbnr/1pp2ppp/p1p5/4N3/4P3/8/PPPP1PPP/RNBQK2R b','TC-DR12e DENOMINATOR the position asked for is the one after 5.Nxe5 in the Spanish where White takes on c6 and on e5: "'+two(P)+'"',{P});
   L.say(is(a,3,1,0,2)&&sorted(a)==='b1,b2,b3','TC-DR12e that position, with Black: '+fig(a)+' ('+sorted(a)+'). By hand three, b3 among them, which played ...a6 before ...Nc6',{a});
   L.say(keys(s)===keys(a)&&is(w,0,0,0,0),'TC-DR12e given as its first two fields it is the same '+s.n+' games; the same board with White to move is '+w.n+' games',{});
   const p8=after('w7',16),p9=after('w7',17),p2=after('b4',3),a8=ask({side:'w',pos:p8}),a9=ask({side:'w',pos:p9}),a2=ask({side:'b',pos:p2});
   L.say(is(a8,1,0,0,1)&&keys(a8)==='w7'&&is(a9,0,0,0,0)&&is(a2,0,0,0,0),'TC-DR12e from move 3 to move 8: w7\'s position after Black\'s eighth move is '+a8.n+' game, its position after 9.Bd3 is '+a9.n+', and b4\'s position after 2.dxe5 is '+a2.n,{});}

  // ── f: one move of the other side among its first five
  {const g=ask({side:'w',reply:'g6'}),c=ask({side:'b',reply:'Bxf7'}),cp=ask({side:'b',reply:'Bxf7+'}),t=ask({side:'b',reply:'dxe5'}),own=ask({side:'w',reply:'Nf3'});
   L.say(is(g,3,1,0,2)&&sorted(g)==='w2,w3,w5','TC-DR12f against ...g6 among Black\'s first five moves, with White: '+fig(g)+' ('+sorted(g)+'). By hand three, at move 1, 2 and 3; w6, where it came at move 6, is not one',{g});
   L.say(is(c,1,0,0,1)&&keys(c)==='b5'&&keys(cp)==='b5'&&is(t,1,0,1,0)&&keys(t)==='b4','TC-DR12f a move is asked for as it is written without its check mark: Bxf7 finds '+keys(c)+' (written Bxf7+ in the game), Bxf7+ finds '+keys(cp)+', and dxe5 with Black finds '+keys(t),{});
   L.say(is(own,0,0,0,0),'TC-DR12f it is the OTHER side\'s move: Nf3, which he played himself in all seven, is '+own.n+' games',{});}

  // ── g: the answer
  {const g=ask({side:'w',reply:'g6'}),w=ask({side:'w'}),R=w.replies||[];
   L.say(keys(g)==='w5,w3,w2'&&keys(ask({side:'b'}))==='b5,b4,b3,b2,b1','TC-DR12g the games behind a figure come newest first: '+keys(g)+' and '+keys(ask({side:'b'})),{});
   const want=[['Nf6',7,2,1,4],['d5',5,2,1,2],['O-O',4,1,0,3],['e6',4,1,1,2],['Bg7',3,1,0,2],['g6',3,1,0,2]];
   const same=R.length===want.length&&want.every((x,i)=>R[i].reply===x[0]&&is(R[i],x[1],x[2],x[3],x[4]));
   L.say(same,'TC-DR12g Black\'s early moves against him that came in three games or more, most games first: '+R.map(x=>x.reply+' '+x.n+' ('+x.w+' '+x.d+' '+x.l+')').join(', ')+'. By hand: Nf6 7 (2 1 4), d5 5 (2 1 2), O-O 4 (1 0 3), e6 4 (1 1 2), Bg7 3 (1 0 2), g6 3 (1 0 2); ...c5, which came twice, is not there',{R});
   L.say(!('replies' in g)&&Array.isArray(w.replies),'TC-DR12g the early moves are left out of an answer that was asked for one of them',{});}

  // ── h: a game is played out once
  {const t=fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'utf8').split(/\n\n(?=\[Event )/).filter(s=>s.trim());
   const extra=[['x1','w','1. e4 d5 2. exd5 c6 3. dxc6 Nf6 4. cxb7 Nbd7 5. bxa8=Q Qc7 6. Qxa7 e5 7. Qa4 Bd6 8. Nc3 O-O'],   // a promotion, and Black castles
                ['x2','b','1. e4 a6 2. e5 d5 3. exd6 Nc6 4. dxc7 Qxc7 5. Nf3 Bg4 6. Be2 O-O-O 7. O-O e5 8. d3 Nf6'],      // a capture in passing, both castles
                ['x3','w','1. Nf3 d5 2. Nc3 Nf6 3. Nd4 e5 4. Ndb5 a6 5. Na3 Bc5 6. Nab1 O-O 7. e3 Nc6 8. Be2 Re8']];      // squares two knights can reach
   const set=t.map((g,i)=>['k'+i,i%2?'b':'w',g.split('\n\n').slice(1).join(' ')]).concat(extra);
   let games=0,posN=0,posBad=0,ownN=0,ownBad=0;const worst=[];
   for(const [k,side,mv] of set){const r=E.gamesRow({pgn:mv,date:1},'h:'+k,side,'win',OPEN);const full=E.loadSANs(r.sans.slice(0,16));const Lk=E.gamesLook(r);games++;
     const P=full.positions.slice(4,17).map(p=>two(E.toFEN(p)));posN+=P.length;if(P.join('|')!==Lk.pos.join('|')){posBad++;worst.push(k);}
     const mine=[];for(let n=1;n<full.positions.length;n++)if((n%2===1)===(side==='w')){const S=[];const p=full.positions[n];for(let y=0;y<8;y++)for(let x=0;x<8;x++){const q=p.board[y][x];if(q&&q.c===side)S.push(q.t.toUpperCase()+'abcdefgh'[x]+(8-y));}mine.push(S.sort().join(','));}
     ownN+=mine.length;if(mine.join('|')!==Lk.own.map(S=>Object.keys(S).sort().join(',')).join('|'))ownBad++;}
   L.say(games===43&&posN>=500&&ownN>=300,'TC-DR12h DENOMINATOR his 40 games and three made up for a promotion, a capture in passing, both castles and a square two knights can reach: '+games+' games, '+posN+' positions from move 3 to move 8, '+ownN+' readings of his men after one of his moves',{games,posN,ownN});
   L.say(posBad===0&&ownBad===0,'TC-DR12h what is kept of a game played out is what the app\'s full reader finds: the positions differ in '+posBad+' games and his men in '+ownBad+(worst.length?' ('+worst.slice(0,4).join(',')+')':''),{worst:worst.slice(0,6)});
   // warming: five games nobody has asked about
   const fresh=G.slice(0,5).map((g,i)=>E.gamesRow({pgn:g[4],date:g[3]},'warm:'+i,g[1],g[2],OPEN));const n0=E.GAMES_LOOK.size,left=[],size=[];
   for(let i=0;i<6;i++){left.push(E.gamesWarm(fresh,0));size.push(E.GAMES_LOOK.size-n0);}
   L.say(left.join(',')==='4,3,2,1,0,0'&&size.join(',')==='1,2,3,4,5,5','TC-DR12h warmed with no time to spend, one game is played out a call and the number left is said: '+left.join(', ')+' left, '+size.join(', ')+' played out',{left,size});
   const n1=E.GAMES_LOOK.size;const a=E.gamesAsk(fresh,{side:'w',has:['Pd4','Pe3','Nf3','Bd3']});const more=E.GAMES_LOOK.size-n1;const all=E.gamesWarm(fresh.concat(rows),1e6);
   L.say(more===0&&a.n===5&&all===0,'TC-DR12h an ask after the warming plays out none again ('+more+' more; its answer is the five games), and with time to spend a warming leaves none ('+all+' left)',{});}
},'566-your-trouble-spots-are-found-in-your-own-games');
