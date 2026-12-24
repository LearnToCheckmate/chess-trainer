'use strict';
// gates/regress/567-a-trouble-spot-is-practiced-from-your-own-positions.js - A TROUBLE SPOT IS PRACTICED FROM YOUR OWN POSITIONS. TC-DR13a..w, US-R382.
//
// WHY [#557 DR13, batch 18 B13; jobs/a-trouble-spot-is-practiced-from-your-own-positions-2026-12-23, the second screen of the picture on question 293, his answer A at 4:42pm ET on 23 Dec 2026]: a
// trouble spot names where he loses; this is where he does something about it. Up to eight positions out of his own games, the ones he missed most often first; he finds the move, the other side
// answers as his opponents did, and at the end one sentence off the board says what the move does.
//
// WHAT IT READS. The node lines (a to j) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed). The page lines (p to w) drive the app in a browser. The games, the readings
// and the engine of a to d are made up in this file and what a line expects is worked out by hand from them; f and j read his 40 games of September with their stored reviews (gates/fixtures/kunal).
//   TC-DR13a which positions, in which order: one two games reached first and once, then by the games the same right move was missed in, then by what it cost; no two in a row and no more than three
//            in all for one move, no more than two from one game; a miss counts from 0.7 of a pawn; the ones he has been through come last.
//   TC-DR13b a position is looked at deeper before he is asked: the right move is the engine's there; one where nothing he played cost 0.7 is left out; both colors; an engine that stops leaves nothing.
//   TC-DR13c what the other side answers is what his opponents played there, the most common first, and never what he played himself with the other color.
//   TC-DR13d the run: their answers and then the engine's, four at the most, and after an answer of the engine's he is asked again only where one move is right; a second move within 0.3 is right too.
//   TC-DR13e the sentence at the end, every rule of it, on positions with the words written by hand; and the sentence over the question, only where the right move is about it.
//   TC-DR13f over the misses of his 40 games every piece a sentence names stands where it says, and every pin and attack it claims is on the board (read here without the app's rule).
//   TC-DR13g the words: the question, the days it is from, the answer and how often he has met it, the last right move, the end of a practice.
//   TC-DR13h what a tap on Practice opens: the first position not solved, wherever he left; the ones whose day has come, alone; all of them again when all are done.
//   TC-DR13i the two stores: a broken card is no card, a practice of two phones is put together position by position.
//   TC-DR13j over his 40 games: every position asked stood in the game it names, he was to move and played something else there, and the right move is the one his review found at depth 16.
//   THE PRACTICE, in a browser, at 375x761, 320x568 and sideways with the island's insets; the made-up player's positions are in the store:
//   TC-DR13p the door on each card of the page with what it opens; a tap leads to the drill's screen under the spot's name.
//   TC-DR13q the question stands in the white bubble with the day of its game; the board is as wide as the screen allows and does not move from one position to the next; nothing cut, nothing under 12.
//   TC-DR13r the right move, their answer with how often he has met it, the next move, and the sentence at the end.
//   TC-DR13s a wrong move goes back with its reason; Hint, Show, Reset and Flip work as in the drill.
//   TC-DR13t a move the card does not know is looked at by the engine while it stands on the board: one as good is right, one that loses is not.
//   TC-DR13u he leaves and comes back at the first position not solved, today and after a reload; the end says how many he found; Back leads to the page.
//   TC-DR13v the app makes the positions ready itself, with its own engine, and says how far it is.
//   TC-DR13w zero app errors.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: a to j use no engine (d's is a table). p, q, r and u need none (the cards are stored). s, t and v run the app's own analysis engine, the single one (sfAna).
// HOW TO RUN A PART: CT_G567_ONLY=node or page; CT_G567_GEOS=kunal761,se,w812h375; CT_G567_PARTS=p,s,t,u,v (p has q and r with it).
// KNOW ITS LIMIT: that the positions, the answers and the sentences of HIS three spots are right is read over his full games by gates/trouble-spots.js --engine --practice and by a second reader, outside the
// repository: his games are not in it.
// CONTROLS: gates/pairs/jobs/a-trouble-spot-is-practiced-from-your-own-positions-2026-12-23.json. No control has run yet.
const fs=require('fs'),path=require('path'),vm=require('vm');const L=require('../lib');const E=require('../engine-extract.js');
console.log('567-a-trouble-spot-is-practiced-from-your-own-positions: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ROOT=path.join(__dirname,'..','..'),ONLY=process.env.CT_G567_ONLY||'';
const OPEN=(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8'),c);return c.window.CTLESSONS.OPENINGS;})();
const row=(k,side,mv,res,at)=>E.gamesRow({pgn:mv,date:at||1},k,side,res||'loss',OPEN),four=(f)=>f.split(' ').slice(0,4).join(' ');
const after=(mv)=>{const s=mv.split(' '),R=E.loadSANs(s);if(R.plies.length!==s.length)throw new Error('does not read: '+mv);return R.positions[s.length];},at=(mv)=>four(E.toFEN(after(mv)));
// a made-up engine: a table by position, in hundredths from White's side; a position it does not have is an error of this file
const eng=(T,seen)=>async(f)=>{const k=four(f);if(seen)seen.push(k);if(!(k in T))throw new Error('no number for '+k);return T[k];};
L.run(async()=>{
 if(ONLY!=='page'){
  // ── a: which positions, in which order
  {const G='d4 Nf6 Nf3 g6 e3 Bg7 Bd3 O-O O-O d6 Nbd2 Nbd7 c3 e5 Re1 Re8 h3 h6 a3 a6 b3 b6 Bb2 Bb7 Rc1 Rc8 Qc2 Qe7 Kh1 Kh8',R=['A','B','C','D'].map((k,i)=>row(k,'w',G,'loss',100-i));
   const m=(i,san,loss,f)=>[i,'a2a3',loss,san,'',f],reads={A:{m:[m(16,'h3',120,'P1'),m(20,'e4',90,'P2')]},B:{m:[m(16,'h3',80,'P1'),m(18,'h3',200,'P3')]},C:{m:[m(18,'h3',75,'P4'),m(22,'a4',300,'P5'),m(24,'Re1',69,'P6')]},D:{m:[m(18,'h3',71,'P7'),m(26,'Qd2',150,'P8'),m(28,'Kh1',140,'P9'),m(30,'b4',130,'P10')]}};
   const D=E.spotDeal(R,reads,OPEN),o=D.map(p=>p.fen).join(' ');
   // by hand: P1 (two games); a4 (3.0) before h3 again; P3 and P4 are the second and third h3, with Qd2 and Kh1 between; D has given two, so b4 waits; then the ones held back, P7 (a fourth h3) and P10
   L.say(o==='P1 P5 P3 P8 P4 P9 P2 P7 P10'&&D[0].at.map(x=>x[0]).join()==='A,B'&&D[0].missed===4&&D[1].missed===1,'TC-DR13a ten misses of four games come in the order '+o+' (by hand P1 P5 P3 P8 P4 P9 P2 P7 P10: the position two games reached first and once, never h3 twice in a row nor a fourth time, two from one game; the miss of 0.69 is none)',{first:D[0]});
   const again=E.spotDeal(R,reads,OPEN,(f)=>f==='P1').map(p=>p.fen).join(' ');L.say(again==='P3 P5 P4 P8 P7 P2 P9 P10 P1','TC-DR13a a position he has been through comes after all the others: '+again+' (by hand P3 P5 P4 P8 P7 P2 P9 P10 P1)',{});
   L.say(E.SPOT_DEAL===8&&E.SPOT_SAME===3&&E.SPOT_ONE===2&&E.SPOT_MISS===70&&E.SPOT_NEAR===30&&E.SPOT_DEEP===16&&E.SPOT_REPLIES===4&&E.spotDeal([],{},OPEN).length===0,'TC-DR13a eight positions make a practice, a right move is within 0.3 of the best, the engine looks to depth 16, and the other side answers four times at the most',{});}

  // ── b: looked at deeper before he is asked. White's fifth move with the bishop on g4; he castled in one game and played Nc3 in the other
  const W0='d4 Nf6 Nf3 d6 e3 Bg4 Bd3 Nbd7',P=at(W0),wA=row('A','w',W0+' O-O e5 c3 Be7','loss',9),wB=row('B','w',W0+' Nc3 e5 h3 Bh5','loss',8);
  {const T={[P]:{cp:50,best:'h2h3',cp2:25,alt:'e1g1'},[at(W0+' O-O')]:{cp:-40},[at(W0+' Nc3')]:{cp:30}},p=(x)=>Object.assign({fen:P,san:'h3',missed:4,at:[['A',8,9]]},x),rows=[wA,wB];
   const a=await E.spotProve(p(),rows,eng(T)),b=await E.spotProve(p({at:[['B',8,8]]}),rows,eng(T)),two=await E.spotProve(p({at:[['A',8,9],['B',8,8]]}),rows,eng(T));
   L.say(!!a&&a.san==='h3'&&a.uci==='h2h3'&&a.missed===4&&a.last.join()==='b8d7,0'&&b===false&&!!two&&two.at.length===2,'TC-DR13b White: castling cost 0.90 where h3 was right, so the position stays, with the move that led to it (...Nbd7); Nc3 cost 0.20, so for that game alone it is no slip; both games together keep it',{a,b});
   const o=async(cp,best)=>E.spotProve(p(),rows,eng(Object.assign({},T,{[P]:{cp:50,best:best||'h2h3'},[at(W0+' O-O')]:{cp}})));
   L.say(!!(await o(-20))&&(await o(-19))===false&&(await o(-40,'e1g1'))===false&&(await o(-40,'d1d2')).missed===1&&(await o(-40,'d1d2')).san==='Qd2','TC-DR13b 0.70 is a slip and 0.69 is none; where the deeper look finds his own move best there is nothing to ask; where it finds another move than the first look did, that is the right one, and only his games in this very position count as misses of it',{});
   L.say((await E.spotProve(p(),rows,async()=>null))===null&&(await E.spotProve(p(),rows,async(f)=>four(f)===P?T[P]:null))===null,'TC-DR13b an engine that does not answer leaves no verdict, neither yes nor no',{});
   const S5='e4 e5 Nf3 Nc6 Bb5',Q=at(S5),bk=[row('K','b',S5+' d6 d4 exd4','loss',5)],q=(cp)=>E.spotProve({fen:Q,san:'a6',missed:2,at:[['K',5,5]]},bk,eng({[Q]:{cp:20,best:'a7a6',cp2:40,alt:'g8f6'},[at(S5+' d6')]:{cp}}));
   L.say(!!(await q(90))&&(await q(90)).san==='a6'&&(await q(89))===false,'TC-DR13b Black: the same from his side, 3...d6 is a slip at +0.90 against +0.20 and none at +0.89',{});}

  // ── c, d: what they answer, and the run
  const h3=W0+' h3',rows=[row('a','w',h3+' Bh5 g4','win',5),row('b','w',h3+' Bh5 O-O e5','loss',4),row('c','w',h3+' Bxf3 Qxf3 e5','loss',3),row('d','b',h3+' Bf5 O-O e5','win',2),row('e','b',h3+' Bf5 O-O e6','win',2),row('f','b',h3+' Bf5 O-O g6','win',2)];
  {const g=after(h3),R=E.spotReply(rows.filter(r=>r.side==='w'),g),none=E.spotReply(rows,after(h3+' Bh5 g4 Bg6'));
   L.say(!!R&&R.san==='Bh5'&&R.keys.join()==='a,b'&&none===null,'TC-DR13c after 5.h3 two of his opponents played ...Bh5 and one ...Bxf3, so the answer is '+(R&&R.san)+', with its games ('+(R&&R.keys.join(' and '))+'); after 6.g4 Bg6 no game of his goes on, and there is none',{});
   const T={[at(h3+' Bh5')]:{cp:60,best:'g2g4',cp2:45,alt:'e1g1'},[at(h3+' Bh5 g4')]:{cp:60,best:'h5g6'},[at(h3+' Bh5 g4 Bg6')]:{cp:62,best:'d3g6',cp2:40,alt:'e1g1'}},card=(v)=>({fen:P,uci:'h2h3',san:'h3',at:[['A',8,9]],missed:4,last:['b8d7',0],v});
   const r=await E.spotRun(card({cp:50,best:'h2h3',cp2:-10,alt:'e1g1'}),rows,eng(T));
   L.say(r.sol.join()==='h3,g4'&&r.reply.join()==='Bh5'&&r.from.join()==='2'&&r.only.join()==='true,false'&&r.also[0].length===0&&r.also[1].join()==='O-O'&&r.cps.join()==='50,60','TC-DR13d the run after 5.h3: ...Bh5, met in 2 of his games though he had White in only three of the six that came here, then 6.g4, and castling is as good (0.15 under it); after the engine\'s ...Bg6 two moves are right, so there it ends',{r});
   const four1=await E.spotRun(card({cp:50,best:'h2h3',cp2:20,alt:'e1g1'}),[],eng(Object.assign({},T,{[at(h3)]:{cp:50,best:'g4h5'},[at(h3+' Bh5')]:{cp:60,best:'g2g4',cp2:30,alt:'e1g1'}})));
   L.say(four1.sol.join()==='h3'&&four1.also[0].join()==='O-O'&&four1.only[0]===false,'TC-DR13d with no game of his to go by the engine answers, and where his next move is one of two (0.30 apart is as good) the position ends with its first move',{four1});
   const T2=Object.assign({},T,{[at(h3)]:{cp:50,best:'g4h5'},[at(h3+' Bh5')]:{cp:60,best:'g2g4',cp2:29,alt:'e1g1'}}),x=await E.spotRun(card({cp:50,best:'h2h3',cp2:19,alt:'e1g1'}),[],eng(T2));
   L.say(x.sol.join()==='h3,g4'&&x.from.join()==='0'&&x.only.join()==='true,true','TC-DR13d and 0.31 apart is one right move, so he is asked for it too',{x});
   // an engine for which every first legal move is the one right move: the run stops at four answers
   const any=async(f)=>{const g=E.fromFEN(f),m=E.getLegal(g)[0];return {cp:0,best:m?E._mvUci(m):null,cp2:null,alt:null};},lng=await E.spotRun(card({cp:0,best:'h2h3',cp2:null,alt:null}),[],any);
   L.say(lng.sol.length===5&&lng.reply.length===4&&E.spotWalk(lng).length===9&&(await E.spotRun(card({cp:0,best:'h2h3',cp2:null,alt:null}),[],async()=>null))===null,'TC-DR13d the other side answers four times at the most (his moves '+lng.sol.join(' ')+'), every move of it is legal, and an engine that stops half way leaves no card',{});
   const M='f3 e5 g4',mt=await E.spotRun({fen:at(M),uci:'d8h4',san:'Qh4',at:[['z',3,1]],missed:1,last:['g2g4',0],v:{cp:-99900,best:'d8h4',cp2:-300,alt:'d7d5'}},[],async()=>{throw new Error('asked');});L.say(mt.sol.join()==='Qh4'&&mt.reply.length===0,'TC-DR13d a move that mates is the end of it, and nothing more is asked of the engine',{mt});}

  // ── e: the sentences, written by hand from the board
  {const S=(p,san,last)=>{const g=/^\S+ [wb] /.test(p)?E.fromFEN(p):after(p),m=E.findMoveBySAN(g,san);if(!m)throw new Error(san+' is no move of '+p);return E.spotIdea(g,m,last||null);};
   const T=[[W0,'h3','When a bishop pins your knight on f3, h3 asks it to decide.','The bishop on g4 pins your knight.'],[W0,'Be2','When a bishop pins your knight on f3, Be2 ends it.','The bishop on g4 pins your knight.'],[W0,'Qd2','When a bishop pins your knight on f3, Qd2 steps out of it.','The bishop on g4 pins your knight.'],
    ['rn1qkbnr/ppp1pppp/3p4/8/3P2b1/4PN1P/PPP2PP1/RNBQKB1R w KQkq - 0 4','hxg4','The bishop that pins your knight can be taken: hxg4.','The bishop on g4 pins your knight.'],['e4 e6 d4 d5 Nc3 Bb4','a3','When a bishop pins your knight on c3, a3 asks it to decide.','The bishop on b4 pins your knight.'],
    ['d4 Nf6 Nf3 e6 Bg5','h6','When a bishop pins your knight on f6, h6 asks it to decide.','The bishop on g5 pins your knight.'],['e4 e5 Nf3 Nc6 d4 exd4','Nxd4','When they take on d4, take back: Nxd4.','',['e5d4',1]],['e4 e5 Nf3 Nc6 d4 exd4','Nxd4','The pawn on d4 can be taken: Nxd4.',''],
    ['4k3/8/8/3n4/8/8/3Q4/4K3 w - - 0 1','Qxd5','The knight on d5 can be taken: Qxd5.',''],['e4 e5 Nf3 Nc6 Bb5 a6','Bxc6','Bxc6 trades your bishop for the knight on c6.',''],['r3k3/8/8/1N6/8/8/8/4K3 w q - 0 1','Nc7','Nc7 checks the king and attacks the rook on a8.',''],
    ['3q1rk1/6pp/8/2N5/8/7P/5PP1/6K1 w - - 0 1','Ne6','Ne6 forks the queen on d8 and the rook on f8.',''],['4k3/ppp2ppp/8/3n4/8/8/PPP2PPP/4K3 w - - 0 1','c4','c4 attacks the knight on d5, which is short of defenders.',''],['4k3/pp3ppp/2p5/3n4/8/8/PPP2PPP/4K3 w - - 0 1','c4','c4 attacks the knight on d5 with a smaller piece.',''],
    ['4k3/pp3ppp/8/8/1p6/2N5/PPP2PPP/4K3 w - - 0 1','Ne4','Ne4 moves the knight out of the attack from the pawn on b4.','Your knight on c3 is under attack from the pawn on b4.'],['4k3/ppp2ppp/5n2/8/4P3/8/PPP2PPP/R1B1K2R w KQ - 0 1','f3','f3 looks after the pawn on e4.','Your pawn on e4 is attacked by the knight on f6.'],
    ['r4rk1/pbp2ppp/1p6/8/6q1/8/PPP2PPP/R1B2RK1 w - - 0 1','f3','f3 stops Qxg2 mate.','They threaten Qxg2 mate.'],['e4 e5 Nf3 Nc6 Bc4 Bc5','O-O','O-O brings your king to safety and a rook into the game.',''],['d4 d5','c4','c4 challenges their pawn on d5 in the center.',''],['d4 e6','e4','e4 puts your pawns side by side in the center.',''],
    ['d4 d5 Nf3 Nf6 e3 e6','Ne5','Ne5 puts your knight in the center.',''],['e4 e5','Nf3','Nf3 brings a new piece into the game.',''],['4k3/pp3ppp/8/8/8/8/PP3PPP/R3K2R w KQ - 0 1','Rd1','Rd1 puts a rook on the open d-file.',''],['4k3/8/8/8/8/8/8/3QK3 w - - 0 1','Qa4','Qa4 is a safe check.',''],
    ['f3 e5 g4','Qh4','Qh4 is mate.',''],['4k3/8/8/8/4r3/8/5PPP/3QK3 w - - 0 1','Qe2','Qe2 blocks the check.','You are in check.'],['d4 d5 Nf3 Nf6','h4','The move here is h4.','']];
   const bad=T.map(([p,san,say,fact,last])=>{const x=S(p,san,last);return x.say===say&&x.fact===fact?null:san+': "'+x.say+'" / "'+x.fact+'" for "'+say+'" / "'+fact+'"';}).filter(Boolean);
   L.say(T.length===27&&!bad.length,'TC-DR13e the sentence at the end, '+T.length+' positions with the words written by hand from the board: '+(T.length-bad.length)+' are these words; his own example is the first ("'+S(W0,'h3').say+'"), and a move no rule fits is named and nothing claimed ("'+S('d4 d5 Nf3 Nf6','h4').say+'")',bad);}

  // ── f, j: his 40 games
  const HIS=await (async()=>{const D=JSON.parse(fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40-evals.json'),'utf8')).games,byGi={};for(const u of Object.keys(D))byGi[D[u].gi]=D[u].entry;
   const t=fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'utf8').split(/\n\n(?=\[Event )/).filter(s=>s.trim()),tag=(p,k)=>(new RegExp('\\['+k+' "([^"]*)"').exec(p)||[])[1]||'';
   const mine=t.map((p,i)=>{const side=tag(p,'White').toLowerCase()==='kunal2023'?'w':'b',R=tag(p,'Result');return row('k'+i,side,p,R==='1/2-1/2'?'draw':(R==='1-0')===(side==='w')?'win':'loss',Date.UTC(2026,8,1)+i*6e7);}),reads={},num=new Map(),led=new Map();
   for(let i=0;i<mine.length;i++){const e=byGi[i],R=E.loadSANs(mine[i].sans);reads['k'+i]=await E.spotRead(mine[i],true,async(f,j)=>({cp:e.evW[j],best:e.bU[j]||null}));
     R.positions.forEach((g,j)=>{const k=four(E.toFEN(g));num.set(k,{cp:e.evW[j],best:e.bU[j]||null,cp2:e.ev2W?e.ev2W[j]:null,alt:e.aU?e.aU[j]:null});if(j)led.set(k,[E._mvUci(R.plies[j-1].move),R.positions[j-1].board[R.plies[j-1].move.tr][R.plies[j-1].move.tc]?1:0]);});}
   return {mine,reads,num,led};})();
  {const bad=[],kinds={};let n=0,pins=0;const NM={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q'},sq=(s)=>[8-+s[1],'abcdefgh'.indexOf(s[0])],hits=(b,a,z)=>E.moveHits(b,a[0],a[1],z[0],z[1]);
   for(const r of HIS.mine)for(const q of HIS.reads[r.k].m){if(q[2]<70)continue;n++;const g=E.fromFEN(q[5]+' 0 1'),m=E.uciToMove(g,q[1]),x=E.spotIdea(g,m,HIS.led.get(q[5])),g2=E.makeMove(g,m),me=g.turn,why=(w)=>bad.push(q[5]+' '+q[3]+': '+w+' - "'+x.say+'" "'+x.fact+'"');kinds[x.k]=(kinds[x.k]||0)+1;
     // every piece with a square stands on it, before the move or after it, and is his where the words say your
     for(const [t,b] of [[x.fact,[g.board]],[x.say,[g.board,g2.board]]])for(const z of t.matchAll(/(your|their|the) (pawn|knight|bishop|rook|queen) on ([a-h][1-8])/gi)){const [a,c]=sq(z[3]),on=b.some(B=>{const p=B[a][c];return !!p&&p.t===NM[z[2]]&&(!/your|their/i.test(z[1])||(p.c===me)===/your/i.test(z[1]));});if(!on)why('no '+z[2]+' on '+z[3]);}
     // a pin: with the man off the board the piece that pins it bears on his king or his queen, and before that it does not
     if(x.k==='pin'){pins++;const a=/^The (\w+) on (\w\d) pins your (\w+)\.$/.exec(x.fact),from=a&&sq(a[2]),B=g.board,KQ=[];for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(B[i][j]&&B[i][j].c===me&&/k|q/.test(B[i][j].t))KQ.push([i,j]);
       let ok=false;for(let i=0;i<8&&a;i++)for(let j=0;j<8;j++){const p=B[i][j];if(!p||p.c!==me||p.t!==NM[a[3]]||!hits(B,from,[i,j]))continue;const C=B.map(z=>z.slice());C[i][j]=null;if(KQ.some(z=>!hits(B,from,z)&&hits(C,from,z)))ok=true;}if(!ok)why('no such pin');
       if(/asks it to decide/.test(x.say)&&!hits(g2.board,[m.tr,m.tc],from))why('the move does not go for the piece that pins');}
     if(x.k==='pins'){const a=/^\S+ pins the (\w+) on (\w\d) to the (\w+)\.$/.exec(x.say),B=g2.board,man=a&&sq(a[2]),C=B.map(z=>z.slice());let ok=false;if(a){C[man[0]][man[1]]=null;for(let i=0;i<8;i++)for(let j=0;j<8;j++){const p=B[i][j];if(p&&p.c!==me&&p.t===(a[3]==='king'?'k':NM[a[3]])&&!hits(B,[m.tr,m.tc],[i,j])&&hits(C,[m.tr,m.tc],[i,j]))ok=true;}}pins++;if(!ok)why('it pins nothing to the '+(a&&a[3]));}
     // an attack: the man that moved bears on the piece it is said to attack, and did not before
     const k=/^\S+ (?:attacks|forks) the (\w+) on (\w\d)/.exec(x.say);if(k&&(!hits(g2.board,[m.tr,m.tc],sq(k[2]))||hits(g.board,[m.fr,m.fc],sq(k[2]))&&x.k==='attack'))why('it does not attack '+k[2]);}
   L.say(n===171&&pins>=10&&!bad.length,'TC-DR13f the '+n+' misses of 0.7 or more in his 40 games: every piece a sentence names stands where it says, every pin and every attack it claims is on the board ('+Object.keys(kinds).sort((a,b)=>kinds[b]-kinds[a]).map(k=>k+' '+kinds[k]).join(', ')+'; for '+(kinds.name||0)+' no rule fits and the move alone is named)',bad.slice(0,6));}
  {const F=E.spotFind(HIS.mine,HIS.reads,OPEN),bad=[];let n=0;const deep=async(f)=>HIS.num.get(four(f))||null;
   for(const s of F.spots){let k=0;for(const p of E.spotDeal(s.rows,HIS.reads,OPEN)){if(k>=E.SPOT_DEAL)break;const c=await E.spotProve(p,s.rows,deep);if(!c)continue;k++;n++;
      for(const [key,i] of c.at){const r=HIS.mine.find(x=>x.k===key),R=E.loadSANs(r.sans.slice(0,i+1)),g=R.positions[i],b=HIS.num.get(c.fen);if(four(E.toFEN(g))!==c.fen||g.turn!==r.side||!s.rows.includes(r))bad.push(key+' '+i+' is not his position');if(E._mvUci(R.plies[i].move)===c.uci)bad.push(key+' he played it');if(b.best!==c.uci)bad.push(key+' the review has '+b.best);}}
     if(k!==8)bad.push(s.name+' has '+k);}
   L.say(F.spots.length===2&&n===16&&!bad.length,'TC-DR13j the practices of the '+F.spots.length+' spots in his 40 games ('+F.spots.map(s=>s.name).join('; ')+'): '+n+' positions, each stood in the game it names with him to move, he played something else there, and the right move is the one his review found at depth 16',bad.slice(0,6));}

  // ── g: the words
  {const d=(m,x)=>new Date(2026,m,x,12).getTime(),c=(n,missed,days)=>({at:Array.from({length:n},(_,i)=>['g'+i,8,days?days[i]:0]),missed}),I={k:'pin',say:'When a bishop pins your knight on f3, h3 asks it to decide.'},N={k:'name',say:'The move here is Re1.'};
   const got=[E.spotAskTxt(c(1,5),'The bishop on g4 pins your knight.'),E.spotAskTxt(c(1,5),''),E.spotAskTxt(c(2,5),''),E.spotAskTxt(c(1,1),''),E.spotFrom(c(1,1,[d(9,1)])),E.spotFrom(c(2,1,[d(9,9),d(9,1)])),E.spotFrom(c(3,1,[d(9,9),d(9,1),d(8,2)])),E.spotFrom(c(2,1,[d(9,9),d(9,9)])),E.spotFrom(c(1,1)),
     E.spotOnTxt('h3','w','Bh5',2),E.spotOnTxt('...Qd4'.slice(3),'b','Nf3',1),E.spotOnTxt('h3','w','Bh5',0),E.spotWon({sol:['h3','Qxf3'],idea:I},'h3',0,false,false),E.spotWon({sol:['h3','Qxf3'],idea:I},'O-O',0,true,false),E.spotWon({sol:['h3','Qxf3'],idea:I},'Qxf3',1,false,false),E.spotWon({sol:['Re1'],idea:N},'Re1',0,false,false),E.spotWon({sol:['Re1','Nf3'],idea:N},'Nf3',1,false,false),E.spotWon({sol:['Qh4'],idea:{k:'mate',say:'Qh4 is mate.'}},'Qh4#',0,false,true),
     E.drillEndTxt({kind:'spot',n:8,fixed:6,back:2}),E.drillEndTxt({kind:'spot',n:8,fixed:7,back:1}),E.drillEndTxt({kind:'spot',n:8,fixed:8,back:0}),E.drillEndTxt({kind:'spot',n:1,fixed:0,back:1}),E.drillEndTxt({kind:'spot',n:8,fixed:6,back:2},true),E.drillEndTxt({kind:'spot',n:1,fixed:1,back:0},true)];
   const want=['The bishop on g4 pins your knight. In 5 of your games you missed the right move. What is it?','In 5 of your games you missed the right move. What is it?','You came to this position in 2 games and missed the right move. What is it?','You missed the right move here. What is it?','From your game of Oct 1.','From your games of Oct 9 and Oct 1.','From 3 of your games, the last on Oct 9.','From 2 of your games, the last on Oct 9.','From your game.',
     '\u2713 h3 is right. Black answers Bh5, as in 2 of your games. What now?','\u2713 Qd4 is right. White answers Nf3, as in one of your games. What now?','\u2713 h3 is right. Black answers Bh5. What now?','h3 is right. When a bishop pins your knight on f3, h3 asks it to decide.','O-O is as good as h3. When a bishop pins your knight on f3, h3 asks it to decide.','Qxf3 is right. When a bishop pins your knight on f3, h3 asks it to decide.','Re1 is right.','Nf3 is right. The move to remember is Re1.','Qh4# is mate.',
     '\u{1F389} That\'s all 8 positions: you found 6. The 2 you missed come back once, in 3 to 7 days.','\u{1F389} That\'s all 8 positions: you found 7. The one you missed comes back once, in 3 to 7 days.','\u{1F389} That\'s all 8 positions: you found 8.','That was the only position: not this time. It comes back once, in 3 to 7 days.','\u{1F389} All 8 done: you found 6','\u{1F389} Only position: you found it'];
   const bad=want.map((w,i)=>got[i]===w?null:'"'+got[i]+'" for "'+w+'"').filter(Boolean);L.say(want.length===got.length&&!bad.length,'TC-DR13g the words, '+want.length+' of them as written here: "'+got[0]+'" "'+got[4]+'" "'+got[9]+'" "'+got[12]+'" "'+got[18]+'"',bad);}

  // ── h: what a tap on Practice opens
  {const T0=new Date(2026,11,1,12).getTime(),DAY=864e5,c=['p0','p1','p2','p3'].map(f=>({fen:f})),P={made:T0,cards:c,back:[]},w=(o)=>({at:T0,p:o}),q=(W,now,X)=>{const x=E.spotQueue(X||P,W,now||T0+9e5);return x.k+' '+x.cards.map(y=>y.fen).join('')+' '+x.at+' '+x.done.map(y=>y?1:0).join('');},ok=(t)=>({t,ok:1}),ms=(f,t)=>E.spotMark(undefined,f,t,true);
   const t=T0+1000,a=[q(null),q(w({p0:ok(t),p1:ok(t)})),q(w({p0:ok(t),p2:ok(t)})),q(w({p0:ok(t),p1:ok(t),p2:ok(t),p3:ok(t)})),q(w({p0:ok(T0-5),p1:ok(t)}))];
   L.say(a.join('|')==='new p0p1p2p3 0 0000|on p0p1p2p3 2 1100|on p0p1p2p3 1 1010|again p0p1p2p3 0 0000|on p0p1p2p3 0 0100','TC-DR13h a fresh practice opens at its first position; after two solved, at the third; with the second passed over, at the second; with all solved, all again; what he solved before this practice was dealt does not count for it',{a});
   const m=ms('p1',t),due=m.again.due-m.again.day,at1=(n,W)=>q(w(Object.assign({p0:ok(t),p2:ok(t),p3:ok(t),p1:m},W)),t+n*DAY);
   L.say(due>=3&&due<=7&&at1(due-1)==='again p0p1p2p3 0 0000'&&at1(due)==='due p1 0 0'&&at1(due+20)==='due p1 0 0','TC-DR13h a position he missed is asked for alone on its day, '+due+' days later, and not the day before',{m});
   const f=E.spotMark(m,'p1',t+due*DAY,false),g=E.spotMark(m,'p1',t+due*DAY,true),s=E.spotMark(m,'p1',t+DAY,false);
   L.say(f.ok===1&&!f.again&&at1(due+7,{p1:f})==='again p0p1p2p3 0 0000'&&g.again.day===m.again.due&&g.again.due>g.again.day&&at1(due,{p1:g})==='again p0p1p2p3 0 0000'&&s.again.due===m.again.due&&!s.ok,'TC-DR13h found on its return it never comes again; missed again it waits again; and played once more in between it still comes back on its day',{f,g,s});
   L.say(q(w({p9:m}),t+due*DAY,{made:T0+2000,cards:c,back:[{fen:'p9'}]})==='due p9 0 0'&&q(w({p9:m}),t+DAY,{made:T0+2000,cards:c,back:[{fen:'p9'}]})==='new p0p1p2p3 0 0000','TC-DR13h one he missed in an earlier practice comes back on its day too, though its place has gone to another position',{});}

  // ── i: the stores
  {const good={fen:P,uci:'h2h3',missed:4,at:[['A',8,9]],last:['b8d7',0],sol:['h3','g4'],reply:['Bh5'],from:[2],also:[[],['O-O']],only:[true,false],cps:[50,60]},cut=(o)=>E.SPOT_CARD(Object.assign({},good,o))===E.SK_BAD;
   L.say(E.SPOT_CARD(good)===good&&E.SPOT_CARD(0)===0&&cut({reply:[]})&&cut({from:['x']})&&cut({only:[true]})&&cut({at:[]})&&cut({sol:'h3'})&&cut({fen:null})&&E.SPOT_CARD('x')===E.SK_BAD&&E.spotWalk(good).join()==='h2h3,g4h5,g2g4'&&E.spotWalk(Object.assign({},good,{sol:['h3','Qh5']}))===null,'TC-DR13i a card with a list cut short, or with a move that is no move of its board, is no card',{});
   const again={at:5000,day:10,due:14},A={s:{x:{at:900,p:{b:{t:1000,ok:1},a:{t:3000,again}}}},said:{x:50}},B={s:{x:{at:800,p:{a:{t:2000,ok:1},c:{t:10,ok:1}}},y:{at:1,p:{d:{t:7,ok:1}}}},said:{y:3,x:40}},J=E.spotWorkJoin(A,B),J2=E.spotWorkJoin(B,A);
   L.say(JSON.stringify(J)===JSON.stringify(J2)&&JSON.stringify(J)==='{"s":{"x":{"at":800,"p":{"a":{"t":3000,"again":{"at":5000,"day":10,"due":14}},"b":{"t":1000,"ok":1},"c":{"t":10,"ok":1}}},"y":{"at":1,"p":{"d":{"t":7,"ok":1}}}},"said":{"x":40,"y":3}}'&&JSON.stringify(E.spotWorkJoin(J,B))===JSON.stringify(J),'TC-DR13i two phones\' practice put together is the same whichever comes first: of a position the later answer, the earlier beginning, nothing lost',{J});
   L.say(JSON.stringify(E.spotWorkTidy({s:{x:{p:{a:{t:'9'},b:null,c:{t:4,ok:1}}},z:7},said:[1]}))==='{"s":{"x":{"at":4,"p":{"c":{"t":4,"ok":1}}}},"said":{}}'&&JSON.stringify(E.spotWorkTidy(null))==='{"s":{},"said":{}}','TC-DR13i a store that holds nonsense is read for what is good in it',{});}
 }
},'567-a-trouble-spot-is-practiced-from-your-own-positions');
