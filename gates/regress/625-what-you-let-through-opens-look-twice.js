'use strict';
// gates/regress/625-what-you-let-through-opens-look-twice.js - WHAT YOU LET THROUGH: IN HOW MANY OF HIS GAMES A MOVE OF HIS LET THE OTHER SIDE WIN SOMETHING AT ONCE, AND THE CARD THAT OPENS LOOK TWICE. TC-DR21a..w, US-R441.
//
// WHY [#557 DR21, batch 18 B39; jobs/what-you-let-through-opens-look-twice-2026-12-24, his answer C to question 320, take 2, 5:09pm ET on 24 Dec 2026]: Look twice asks "Is your move safe?", and the page Trouble spots
// can say why he should ask it: in so many of his games one move gave a piece away for nothing, or let a mate or a fork through. The card says how those games ended, and its button opens ten looks, his own first.
//
// WHAT IT READS. The node lines (a to j) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed). The games of b to f are made up (gates/drive/let-games.js), and what they must say is counted by
// hand there. The rules of a fork, a pin and the rest are gates/tactic-rules.js's, whose reading of a board is its own; the lines of a and g are the engine's own, stored in this repository (the 40 games of
// gates/fixtures/kunal and the practice sets of Tactics). No line runs an engine. The page lines (p to w) drive the app in a browser over the same made-up player.
//   TC-DR21a WHAT A FORK, A PIN, A SKEWER, A DOUBLE AND A DISCOVERED ATTACK ARE: the app says of the first move of every line what gates/tactic-rules.js says of it, or nothing where that says nothing.
//   TC-DR21b which moves count: a piece that nothing guards, a mate in three at the most, a fork and a pin; and the ones that look like it and do not: a plain trade, a piece that is guarded, a mate in four, a move that
//            cost 9.99 of 100, the other side's own slip, and a move he had no choice about.
//   TC-DR21c the edges, board by board: a gain of two pawns over what his move took counts and one of one does not; a guard is a guard even where it is pinned.
//   TC-DR21d WHAT THE ENGINE IS ASKED: nothing where a review with its lines is there; a review from before its lines were kept asks only about the position after the best answer, and only where the move cost enough; without a
//            review one light look after each move of his that he had a choice about, and no position twice; no move is named on a light number alone; and where the engine stops, nothing is kept.
//   TC-DR21e THE COUNT, by hand: games, not moves; won, drawn and lost; each sort; a game not read yet is in none; when the card has its numbers, when it keeps their place, and when it is the small one; its words.
//   TC-DR21f the list behind the numbers: every number opens the games it counts, each with one line, word for word, and the half-move its review opens on.
//   TC-DR21g EVERY SENTENCE OF LOOK TWICE ABOUT SUCH A MOVE IS TRUE ON THE BOARD, held to it claim by claim by a reader that has none of the app's rules, over every such move of the 40 games and one board of every sort.
//   TC-DR21h the round the card opens: his let-through moves stand first, then his other looks, and a ready one takes only the place that is left; the rules of a round hold.
//   TC-DR21i through the store and back: whole as it went in, and one that is cut short is read again.
//   THE PAGE, in a browser, at 375x761, 320x568, 375x667, sideways and on an iPad upright:
//   TC-DR21p on a full page the card stands first, in its purple, and says the numbers the page counts itself out of the stored reviews; the bar is divided as they are; nothing is cut; the button is 44 or taller.
//   TC-DR21q nothing under it moves while the numbers come.
//   TC-DR21r a tap on the numbers opens the games behind them, and a game opens on that move.
//   TC-DR21s with fewer than three such games, and with no game at all, the card has the name Look twice, its line and the button.
//   TC-DR21t the button opens a round of ten with his own positions in it, and Back leads to this page; the row on the Puzzles page is as it was.
//   TC-DR21w zero app errors.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no line needs an engine: the page reads these games from their stored reviews. The reading of a game without a review is d's, in node; how long it takes stands in chess.jsx.
// HOW TO RUN A PART: CT_G625_ONLY=node or page; CT_G625_PARTS=a,b,c,d,e,f,g,h,i (node) and p,q,r,s,t (page); CT_G625_GEOS=kunal761,se,w375h667,w667h375,w820h1180.
// KNOW ITS LIMIT: that the count over HIS games is right is read over his games by node gates/trouble-spots.js <his games>.pgn --let --reviews <file> and by a second reader, outside the repository: his games are not in it.
// CONTROLS: gates/pairs/jobs/what-you-let-through-opens-look-twice-2026-12-24.json.
const fs=require('fs'),path=require('path');const L=require('../lib');const E=require('../engine-extract.js');const T=require('../tactic-rules.js');const D=require('../drive/let-games.js');
console.log('625-what-you-let-through-opens-look-twice: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ONLY=process.env.CT_G625_ONLY||'',PARTS=(process.env.CT_G625_PARTS||'').split(',').filter(Boolean),PART=(k)=>!PARTS.length||PARTS.includes(k),j=JSON.stringify;
const four=(g)=>E.toFEN(g).split(' ').slice(0,4).join(' '),stand=(f)=>E.fromFEN(f.split(' ').length<6?f+' 0 1':f),no=(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.');
const FIX=path.join(__dirname,'..','fixtures','kunal');
// THE SECOND READER of a shape: gates/tactic-rules.js, over the line played out, for its first move only
const RULES=[['Fork','fork'],['Pawn fork','fork'],['Double attack','double'],['Pin','pin'],['Skewer','skewer'],['Discovered attack','discovered']];
const walkOf=(g,line)=>{const S=[];let h=g;for(const u of line){const m=E.uciToMove(h,u);if(!m)return null;S.push(E.cleanSAN(E.toSAN(h,m,E.applyMove(h.board,m))));h=E.makeMove(h,m);}return T.walk(E,{fen:E.toFEN(g),sol:S.filter((x,k)=>k%2===0),reply:S.filter((x,k)=>k%2===1)});};
const ruleOf=(g,line)=>{const w=walkOf(g,line);if(!w)return 'no line';const r=RULES.find(([n])=>T.RULE[n](w,0));return r?r[1]:'';};
const shapeOf=(g,line)=>{const s=E.letShape(g,line);return s?s.k:'';};
// the 40 games of the repository with their stored reviews, and the engine's own line at each of their positions: every move of his that let something through
const forty=()=>{const games=fs.readFileSync(path.join(FIX,'kunal-40.pgn'),'utf8').replace(/\r/g,'').split(/\n(?=\s*\[Event )/).filter(s=>/\[White /.test(s)),R=Object.values(JSON.parse(fs.readFileSync(path.join(FIX,'kunal-40-evals.json'),'utf8')).games),F=JSON.parse(fs.readFileSync(path.join(FIX,'kunal-40-facts.json'),'utf8')).facts,tag=(p,k)=>(new RegExp('\\['+k+'\\s+"([^"]*)"').exec(p)||[])[1]||'';
  return {F,games:R.map(x=>{const p=games[x.gi],side=/^kunal/i.test(tag(p,'White'))?'w':'b',S=tag(p,'Result'),res=S==='1/2-1/2'?'draw':(S==='1-0')===(side==='w')?'win':'loss';return {k:'g'+x.gi,side,res,at:x.gi,e:x.entry,R:E.loadSANs(E.parsePGN(p))};})};};
const line40=(F,g)=>{const x=F[four(g)];return x&&x.pv?x.pv:null;};
// what the reader needs of a board
const at=(g,s)=>g.board[8-(+s[1])]['abcdefgh'.indexOf(s[0])],rc=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])],KIND={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q',king:'k'};
const lands=(g,t)=>E.getLegal(g).filter(m=>E.rc2sq(m.tr,m.tc)===t);
/* claim(g0, the move, line, mate, the sentence) -> '' where every claim of it is true. It knows how the men move (the app's legal moves), and gates/tactic-rules.js's own reading of what a man bears on, what guards and what pins */
function claim(g0,mv,line,mate,say){const g1=E.makeMove(g0,mv),m=E.uciToMove(g1,line[0]),g2=E.makeMove(g1,m),a=E.rc2sq(m.fr,m.fc),b=E.rc2sq(m.tr,m.tc),took=at(g0,E.rc2sq(mv.tr,mv.tc));
  const S=/^The (\w+) on ([a-h][1-8]) (.+)\.$/.exec(say);if(!S)return 'no such sentence';const p=at(g1,a);if(S[2]!==a||!p||p.t!==KIND[S[1]]||p.c!==g1.turn)return 'no '+S[1]+' on '+S[2];const Z=S[3],hit=(x,y)=>T.bears(g2.board,rc(x)).some(q=>E.rc2sq(q[0],q[1])===y),is=(k,s)=>{const q=at(g2,s);return !!q&&q.t===KIND[k]&&q.c===g2.turn;};let r;
  const moves=(t)=>{let q=/^goes to ([a-h][1-8])(.*)$/.exec(t);if(q)return q[1]===b&&!at(g1,b)?q[2]:null;q=/^takes the (\w+) on ([a-h][1-8])(.*)$/.exec(t);return q&&q[2]===b&&at(g1,b)&&at(g1,b).t===KIND[q[1]]?q[3]:null;};
  if((r=/^(?:takes on|goes to) ([a-h][1-8]), and that is mate$/.exec(Z)))return r[1]===b&&E.getStatus(g2)==='checkmate'?'':'it is no mate';
  if((r=/^sees all the way to ([a-h][1-8]) and takes the (\w+) for nothing$/.exec(Z)))return r[1]===b&&at(g1,b)&&at(g1,b).t===KIND[r[2]]&&!took&&!lands(g2,b).length?'':'not for nothing';
  if((r=/^takes the (\w+) on ([a-h][1-8]) for nothing$/.exec(Z)))return r[2]===b&&at(g1,b)&&at(g1,b).t===KIND[r[1]]&&!took&&!lands(g2,b).length?'':'not for nothing';
  if((r=/^takes the (\w+) on ([a-h][1-8]): an? (\w+) for an? (\w+)$/.exec(Z)))return r[2]===b&&at(g1,b).t===KIND[r[1]]&&r[1]===r[3]&&((!!took&&took.t===KIND[r[4]]&&!lands(g2,b).length)||(!took&&p.t===KIND[r[4]]&&lands(g2,b).length>0))?'':'the sum is wrong';
  const rest=moves(Z);if(rest===null)return 'it does not go there so: '+Z;const chk=E.getStatus(g2)==='check';
  if((r=/^( with check)?, and it is mate in (two|three)$/.exec(rest)))return !!r[1]!==chk?'the check':mate!==(r[2]==='two'?2:3)?'not mate in '+r[2]:'';
  if((r=/^ with check and hits the (\w+) on ([a-h][1-8]) too$/.exec(rest)))return !chk?'no check':is(r[1],r[2])&&hit(b,r[2])?'':'it does not hit '+r[2];
  if((r=/^ and hits the (\w+) on ([a-h][1-8]) and the (\w+) on ([a-h][1-8]) at once$/.exec(rest)))return is(r[1],r[2])&&is(r[3],r[4])&&hit(b,r[2])&&hit(b,r[4])?'':'it does not hit both';
  const pin=(g,s)=>{const q=T.pinner(g.board,rc(s));return q?E.rc2sq(q[0],q[1]):'';};
  if(rest===', which is pinned to its king')return pin(g1,b)?'':'it is not pinned';
  if((r=/^ and pins the (\w+) on ([a-h][1-8]) to the king$/.exec(rest)))return is(r[1],r[2])&&pin(g2,r[2])===b?'':'it pins no such man';
  if((r=/^ and hits the (\w+) on ([a-h][1-8]), which is pinned to the king$/.exec(rest)))return is(r[1],r[2])&&hit(b,r[2])&&!!pin(g2,r[2])&&pin(g2,r[2])!==b?'':'no such pinned man';
  const lineOf=(x,y,z)=>{const [q,u,v]=[x,y,z].map(rc),d=[Math.sign(u[0]-q[0]),Math.sign(u[1]-q[1])],e=[Math.sign(v[0]-u[0]),Math.sign(v[1]-u[1])];return d[0]===e[0]&&d[1]===e[1];};
  const behind=(front,back)=>{const h=g2.board.map(q=>q.slice()),[y,x]=rc(front);h[y][x]=null;return T.bears(h,rc(b)).some(q=>E.rc2sq(q[0],q[1])===back);};
  if((r=/^ with check\. When the king moves, the (\w+) on ([a-h][1-8]) behind it falls$/.exec(rest))){const K=E.rc2sq(...E.findKing(g2.board,g2.turn));return chk&&is(r[1],r[2])&&lineOf(b,K,r[2])&&behind(K,r[2])?'':'nothing falls behind the king';}
  if((r=/^ and hits the (\w+) on ([a-h][1-8])\. When it moves, the (\w+) on ([a-h][1-8]) behind it falls$/.exec(rest)))return is(r[1],r[2])&&is(r[3],r[4])&&hit(b,r[2])&&lineOf(b,r[2],r[4])&&behind(r[2],r[4])?'':'nothing falls behind it';
  if((r=/^ and opens the line of the (\w+) on ([a-h][1-8]) to the (\w+) on ([a-h][1-8])$/.exec(rest))){const l=at(g2,r[2]);return !!l&&l.t===KIND[r[1]]&&l.c===g1.turn&&is(r[3],r[4])&&hit(r[2],r[4])&&!T.bears(g1.board,rc(r[2])).some(q=>E.rc2sq(q[0],q[1])===r[4])?'':'it opens no such line';}
  return 'an unknown sentence: '+say;}
// a board of every sort, made up here: [which of them, the position before his move, his move, the best answer and what comes after it, the sentence]
const BOARDS=[
 ['skewer','r7/7k/8/8/7K/8/8/6Q1 w - -','h4g4','a8g8 g4f3 g8g1','The rook on a8 goes to g8 with check. When the king moves, the queen on g1 behind it falls.'],
 ['skewer','3b2k1/5ppp/8/8/8/8/5PPP/3RR1K1 w - -','d1d2','d8a5 d2e2 a5e1','The bishop on d8 goes to a5 and hits the rook on d2. When it moves, the rook on e1 behind it falls.'],
 ['pin','4r1k1/5ppp/8/3p4/8/4B3/P4PPP/4K2R w K -','a2a3','d5d4 e1g1 d4e3','The pawn on d5 goes to d4 and hits the bishop on e3, which is pinned to the king.'],
 ['pin','r3k3/8/8/8/1b6/2N5/PP3PPP/4K3 w - -','g2g3','b4c3 b2c3 a8a2','The bishop on b4 takes the knight on c3, which is pinned to its king.'],
 ['pin','r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -','d4c3','f8b4 c3b4 c6b4','The bishop on f8 goes to b4 and pins the queen on c3 to the king.'],
 ['discovered','4r1k1/5ppp/8/4n3/8/8/P3QPPP/6K1 w - -','a2a3','e5f3 g2f3 e8e2','The knight on e5 goes to f3 and opens the line of the rook on e8 to the queen on e2.'],
 ['double','3q2k1/5ppp/8/8/N6R/8/P4PPP/6K1 w - -','h2h3','d8d4 h4h5 d4a4','The queen on d8 goes to d4 and hits the rook on h4 and the knight on a4 at once.'],
 ['','6k1/5ppp/8/3n4/8/8/PP3PPP/R3K2R w KQ -','a2a3','d5f4 e1f1 f4e6',null]];   // a knight that goes somewhere and wins nothing: no sort, and no sentence
L.run(async()=>{
 if(ONLY!=='page'){
  const need=PART('a')||PART('g'),K40=need?forty():null;
  // ── a: the shapes, held to the rules of the tactics
  if(PART('a')){const src=fs.readFileSync(E.SRC_PATH,'utf8'),grab=(n)=>{const k='\nconst '+n+'=',i=src.indexOf(k),e=src.indexOf(';\n',i);return Function('return '+src.slice(i+k.length,e))();},lines=src.split('\n'),i0=lines.findIndex(l=>l.startsWith('const PUZZLES=[')),i1=lines.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));
   const own=new Map(grab('TAC_OWN').map(p=>[p.id,p])),pack=Function(lines.slice(i0,i1+1).join('\n')+';return PZ;')(),P=[...pack,...own.values()].filter(p=>p.sol&&p.sol.length>1&&/fork|pin|skewer|discover|double/i.test(p.motif||''));
   const S=[];for(const p of P){let g=E.fromFEN(p.fen),ok=true;const line=[];for(let k=0;k<p.sol.length&&ok;k++)for(const s of [p.sol[k],(p.reply||[])[k]]){if(!s)break;const m=E.findMoveBySAN(g,s);if(!m){ok=false;break;}line.push(E._mvUci(m));g=E.makeMove(g,m);}if(ok&&line.length>2)S.push([E.fromFEN(p.fen),line.slice(0,3)]);}   // the rules read a first move by the two after it
   const n1=S.length;for(const G of K40.games)G.R.positions.forEach((g,i)=>{const l=line40(K40.F,g);if(l&&l.length>2)S.push([g,l.slice(0,3)]);});
   const off=[],n={};for(const [g,l] of S){const mine=shapeOf(g,l),rule=ruleOf(g,l);if(rule)n[rule]=(n[rule]||0)+1;if(mine!==rule)off.push([four(g),l.join(' '),mine||'nothing',rule||'nothing']);}
   L.say(n1>=40&&S.length>=2000&&['fork','double','pin','skewer','discovered'].every(k=>n[k]>=5),'TC-DR21a DENOMINATOR '+S.length+' lines ('+n1+' of the app\'s own puzzles, the rest the engine\'s line at the positions of 40 games), and the rules find in them: '+Object.keys(n).sort().map(k=>k+' '+n[k]).join(', '),n);
   L.say(off.length===0,'TC-DR21a of every one of them the app says what gates/tactic-rules.js says of its first move ('+off.length+' are off)',off.slice(0,6));}

  // ── b: which moves count, by hand
  if(PART('b')){const got={};for(const k of Object.keys(D.KIND)){const x=await E.letRead(D.play(E,k),D.KIND[k][1],D.asker(E,k,{review:true}));got[k]=(x||[]).map(r=>[r[0],r[1]]);}
   const ok=(ks)=>ks.every(k=>j(got[k])===j(D.SLIPS[k])),say=(ks)=>ks.map(k=>k+': '+(got[k].map(x=>no(x[0])+D.sans(k)[x[0]]+' '+x[1]).join(', ')||'none')).join('; ');
   const yes=['piece','pieceB','missed','mate','three','fork','forkD','pin','two'],not=['trade','guard','four','nine','theirs','quiet'];
   L.say(yes.every(k=>D.SLIPS[k].length>0)&&ok(yes),'TC-DR21b what counts, by hand, whoever took it or did not see it: '+say(yes),got);
   L.say(not.every(k=>D.SLIPS[k].length===0)&&ok(not),'TC-DR21b and what does not: a plain trade, a piece the pawn guards, a mate in four, a piece that cost 9.99 of 100, the other side\'s own slip, a quiet game ('+say(not)+')',got);
   // 5.g3 in 'three' is the only move he has, and the answer to it mates in two: with a number before it that says it cost him the game it is still no slip of his
   const A=D.asker(E,'three',{review:true}),ask=async(f,i,d)=>i===8?{cp:0,best:'g1h3',line:['g1h3']}:A(f,i,d),x=await E.letRead(D.play(E,'three'),'w',ask);L.say(E.getLegal(D.play(E,'three').positions[8]).length===1&&j(x.map(r=>r[0]))==='[6]','TC-DR21b a move he had no choice about is not blamed, whatever the numbers say: 5.g3 is his only one',{x});}

  // ── c: the edges, one board each: [the position before his move, his move, the answer and two more, mate, what it is]
  if(PART('c')){// his rook takes on d5 and the bishop b7 takes it back; on d5 stood a pawn, a knight, a bishop or a rook
   const t=[['a pawn','p','free'],['a knight','n','free'],['a bishop','b','free'],['a rook','r','']].map(([w,p,want])=>{const g=stand('6k1/1b6/8/3'+p+'4/8/8/8/3R2K1 w - -'),mv=E.uciToMove(g,'d1d5');return [w,E.letKind(g,mv,['b7d5'],0),want];});
   L.say(t.every(x=>x[1]===x[2]),'TC-DR21c a rook lost for nothing where it had just taken '+t.map(x=>x[0]+': '+(x[1]?'counts':'does not')).join(', ')+' (a rook for a bishop is two pawns, for a rook none)',t);
   // a knight on e5 that a rook takes; a pawn on d4 guards it, then nothing does, then only a man that is pinned to his king
   const G=[['a pawn guards it','4r1k1/8/8/4N3/3P4/8/P7/6K1 w - -',''],['nothing guards it','4r1k1/8/8/4N3/8/8/P7/6K1 w - -','free'],['only a pinned man guards it','4r1k1/8/7q/4N3/8/8/P2N4/2K5 w - -','free'],['only a pinned bishop guards it','4r1k1/8/7q/4N3/5B2/8/P7/2K5 w - -','']].map(([w,f,want])=>{const g=stand(f),mv=E.uciToMove(g,'a2a3');return [w,E.letKind(g,mv,['e8e5'],0),want];});
   L.say(G.every(x=>x[1]===x[2]),'TC-DR21c a knight a rook can take: '+G.map(x=>x[0]+': '+(x[1]?'counts':'does not')).join('; '),G);
   const g=stand('6k1/5ppp/8/8/8/8/5PPP/6K1 w - -'),mv=E.uciToMove(g,'h2h3'),m=[1,2,3,4,0].map(n=>[n,E.letKind(g,mv,['g8f8'],n)]);L.say(m.every(([n,k2])=>k2===(n>0&&n<4?'mate':'')),'TC-DR21c a mate counts in one, two and three moves, in four it does not, and no mate is none: '+m.map(x=>x.join(' ')).join(', '),m);}

  // ── d: what the engine is asked
  if(PART('d')){const names=Object.keys(D.KIND),own=(k)=>{const R=D.play(E,k),me=D.KIND[k][1];return R.plies.map((p,i)=>i).filter(i=>R.positions[i].turn===me&&E.getLegal(R.positions[i]).length>1&&!/mate/.test(E.getStatus(R.positions[i+1])));};
   const run=async(k,o)=>{const A=D.asker(E,k,o);return {x:await E.letRead(D.play(E,k),D.KIND[k][1],A),log:A.log};},keep=(x)=>(x||[]).map(r=>[r[0],r[1]]);
   const rev=[],old=[],eng=[];for(const k of names){rev.push([k,await run(k,{review:true})]);old.push([k,await run(k,{review:true,old:true})]);eng.push([k,await run(k,{})]);}
   L.say(rev.every(([k,r])=>r.log.every(z=>z[0]!==null)),'TC-DR21d a game with a review that has its lines asks for nothing outside it, so no engine is needed ('+rev.reduce((n,[,r])=>n+r.log.length,0)+' numbers read out of '+rev.length+' reviews)',{});
   const out=(r)=>r.log.filter(z=>z[0]===null).length,want={fork:1,forkD:1,pin:1,trade:1,guard:1,four:1};
   L.say(old.every(([k,r])=>j(keep(r.x))===j(D.SLIPS[k])&&out(r)===(want[k]||0)),'TC-DR21d one from before the lines were kept finds the same moves, and asks for the position after the best answer only where the move cost 10 or more and the answer itself does not say it: '+old.filter(([,r])=>out(r)).map(([k,r])=>k+' '+out(r)).join(', '),old.map(([k,r])=>[k,keep(r.x),out(r)]));
   // a piece of his stands there for nothing after his i-th half-move, whatever the answer is: by gates/tactic-rules.js's reading of what guards it
   const loose=(k,i)=>{const R=D.play(E,k),g=R.positions[i],g1=R.positions[i+1],m0=R.plies[i].move,was=g.board[m0.tr][m0.tc];return E.getLegal(g1).some(m=>{const x=g1.board[m.tr][m.tc],s=[m.tr,m.tc];return !!x&&!'pk'.includes(x.t)&&T.V[x.t]-(was?T.V[was.t]:0)>=2&&!T.guards(g1.board,s,x.c).length&&!T.guards(E.makeMove(g1,m).board,s,x.c).length;});};
   const light=(r)=>r.log.filter(z=>!z[1]).map(z=>z[0]),deep=(r)=>r.log.filter(z=>z[1]).map(z=>z[0]),bad=eng.filter(([k,r])=>{const o=own(k),s=D.SLIPS[k].map(x=>x[0]).concat(k==='nine'?[8]:[]),A=[...new Set([...o.map(i=>i+1),...s,...o.filter(i=>loose(k,i))])].sort((a,b)=>a-b),B=[...new Set(s.flatMap(i=>[i,i+1]))].sort((a,b)=>a-b);return j(light(r).slice().sort((a,b)=>a-b))!==j(A)||j(deep(r).slice().sort((a,b)=>a-b))!==j(B)||j(keep(r.x))!==j(D.SLIPS[k]);}).map(x=>x[0]);
   L.say(bad.length===0,'TC-DR21d without a review: one light look after each move of his that he had a choice about, one before it only where the answer wins something or a piece stands there for nothing, both again deeper where it cost enough, and no position twice at one depth ('+eng.reduce((n,[,r])=>n+light(r).length,0)+' light looks and '+eng.reduce((n,[,r])=>n+deep(r).length,0)+' deep ones over '+eng.length+' games)',bad.map(k=>[k,light(eng.find(x=>x[0]===k)[1]),deep(eng.find(x=>x[0]===k)[1])]));
   // a light number that the deeper look does not bear out, and one that it does
   const q=await run('quiet',{light:{5:-400},lines:{5:'c8g4 f1d3 g4f3'}});   // 3.e3 in a quiet game: a light search thinks the knight on f3 falls... its line is no such thing, so nothing is even looked at
   const f1=await run('piece',{light:{}}),A=D.asker(E,'piece',{}),ask=async(f,i,d)=>{const v=await A(f,i,d);return d&&i===9?{...v,cp:-60,mate:null}:v;},f2=await E.letRead(D.play(E,'piece'),'w',ask),f3=await run('piece',{light:{9:-60}}),f4=await run('piece',{light:{9:-80}});
   L.say(keep(f1.x).length===1&&f2===0,'TC-DR21d a light search that says 5.Ng5 costs 30 of 100 names nothing where the deeper look says it costs 7',{f2});
   L.say(E.winDrop(20,-60,'w')>=E.LET_NEAR&&keep(f3.x).length===1&&E.winDrop(20,-60,'w')<E.LET_COST&&keep(f4.x).length===1,'TC-DR21d and one that says '+E.winDrop(20,-60,'w').toFixed(1)+', a little under the line, is looked at deeper and counts where that says 30',{f3:f3.x});
   const f5=await run('piece',{lines:{9:'c8g4 h2h3 g4f3'}});L.say(keep(f5.x).length===1&&f5.x[0][4][0]==='d8g5','TC-DR21d a light search that plays 5...Bg4 while the knight on g5 stands there for nothing is not believed: looked at deeper it is 5...Qxg5, and the move counts',{x:f5.x});
   const stop=[];const full=(await run('two',{})).log.length;for(let s=0;s<full;s++)stop.push((await run('two',{stop:s})).x);L.say(full>8&&stop.every(x=>x===null)&&(await run('two',{stop:full})).x!==null&&q.x===0,'TC-DR21d the engine stopping at any of its '+full+' answers leaves nothing kept of the game, so it is read again and never half',{});}

  // ── e: the count and the words of the card
  if(PART('e')){const P=await D.player(E),C=D.COUNT,c=(t)=>[t.of,t.read,t.n,t.w,t.d,t.l,t.free,t.mate,t.shape],t=E.letTally(P.rows,P.X);
   L.say(j(c(t))===j([C.games,C.games,C.n,C.w,C.d,C.l,C.free,C.mate,C.shape]),'TC-DR21e over '+C.games+' made-up games, by hand: '+C.n+' with such a move, '+C.w+' won, '+C.d+' drawn, '+C.l+' lost; a piece in '+C.free+', a mate in '+C.mate+', a fork or a pin in '+C.shape+' (the game with two such moves is in it once)',t);
   const half={...P.X};for(const k of ['piece','missed','quiet'])for(const g of P.of(k))delete half[P.key(g)];const h=E.letTally(P.rows,half),w=P.rows.filter(r=>E.letWaits(r,half)).length;
   L.say(j(c(h))===j([19,12,7,0,1,6,2,2,3])&&w===7&&j(c(E.letTally(P.rows,undefined)))===j([19,0,0,0,0,0,0,0,0]),'TC-DR21e a game not read yet is in no number, and it says that it is still to come: seven taken out leave '+h.read+' read and '+h.n+' of them with such a move, '+h.d+' drawn, '+h.l+' lost',{h,w});
   const T1=(n,of,read)=>({n,of,read,w:0,d:0,l:n}),S=[[T1(3,9,9),'on'],[T1(3,40,3),'on'],[T1(2,9,9),'few'],[T1(2,9,8),'reading'],[T1(0,3,0),'reading'],[T1(0,2,0),'few'],[T1(1,40,39),'few'],[T1(0,0,0),'few'],[null,'few']];
   L.say(S.every(([x,w2])=>E.letCard(x)===w2),'TC-DR21e the numbers stand from three such games on; their place is kept while they can still come (2 so far, 1 to go) and no longer (1 so far, 1 to go); with two games in all, with none, and before anything is known it is the small card',S.map(([x,w2])=>[x&&[x.n,x.of,x.read],E.letCard(x),w2]));
   L.say(E.LET_NAME==='What you let through'&&E.LET_LINE==='A piece for nothing, a mate or a fork that you did not see coming.'&&E.LET_DOOR==='Look twice: ten quick looks'&&E.spotCount(t)==='11 games: 2 won, 1 drawn, 8 lost','TC-DR21e the words of the card, as the job has them: "'+[E.LET_NAME,E.spotCount(t),E.LET_LINE,E.LET_DOOR].join('" "')+'"',{});
   L.say(E.letSay(t)==='In each of these a move of yours let the other side win something at once, whether they saw it or not: a piece that nothing guarded in 6, a mate in three or less in 2, a fork, a pin or the like in 3.'&&!/ in 0/.test(E.letSay({...t,mate:0})),'TC-DR21e and over the list stands what counts, and that it is no claim that they took it: "'+E.letSay(t)+'"',{});}

  // ── f: the list behind the numbers
  if(PART('f')){const P=await D.player(E),t=E.letTally(P.rows,P.X),K=E.letPicks(t),inn=(p)=>P.rows.filter(r=>E.letIs(p,r,P.X[r.k]));
   L.say(K.map(x=>x[1]+' '+x[2]).join(', ')==='All 11, Won 2, Drawn 1, Lost 8'&&K.every(([k,,n])=>inn(k).length===n)&&inn('drawn').every(r=>r.res==='draw')&&inn('won').every(r=>r.res==='win')&&E.letPicks({n:3,w:0,d:0,l:3}).length===2,'TC-DR21f every number of the card opens the games it counts: '+K.map(x=>x[1]+' '+x[2]).join(', ')+'; a number that is nothing has no list',K);
   const say={piece:['5.Ng5 let through Qxg5, a knight for nothing.',9],pieceB:['3...Bg4 let through hxg4, a bishop for nothing.',6],mate:['2.g4 let through Qh4, mate.',3],three:['4.Nc3 let through Qh4, mate in three.',7],fork:['4...g6 let through Nxf7, a fork.',8],pin:['4.Qc3 let through Bb4, a pin.',7],two:['5.Ng5 let through Qxg5, a knight for nothing. One more in this game.',9]};
   const off=[];for(const k of Object.keys(say)){const g=E.letGame(P.X[P.key(P.of(k)[0])]);if(g.say!==say[k][0]||g.at!==say[k][1])off.push([k,g]);}
   L.say(off.length===0,'TC-DR21f one line a game, its dearest such move, the answer and what it was, and the half-move its review opens on, the move just played: '+Object.keys(say).map(k=>'"'+say[k][0]+'" at '+say[k][1]).join('; '),off);
   const one=(w,b,u,a)=>E.letGame([[0,w,20,u,a.split(' '),w==='mate'?2:0,b]]).say,Z=[one('free','6k1/1b6/8/3n4/8/8/8/3R2K1 w - -','d1d5','b7d5'),one('mate','6k1/5ppp/8/8/8/8/5PPP/6K1 w - -','h2h3','g8f8'),one('double','3q2k1/5ppp/8/8/N6R/8/P4PPP/6K1 w - -','h2h3','d8d4'),one('skewer','r7/7k/8/8/7K/8/8/6Q1 w - -','h4g4','a8g8'),one('discovered','4r1k1/5ppp/8/4n3/8/8/P3QPPP/6K1 w - -','a2a3','e5f3')];
   L.say(j(Z)===j(['1.Rxd5 let through Bxd5, a rook for a knight.','1.h3 let through Kf8, mate in two.','1.h3 let through Qd4, a double attack.','1.Kg4 let through Rg8, a skewer.','1.a3 let through Nf3, a discovered attack.']),'TC-DR21f and the other sorts, what his move took told beside the piece it cost: "'+Z.join('" "')+'"',Z);}

  // ── g: every sentence is true on the board
  if(PART('g')){const P=await D.player(E),A=E.letList(P.rows,P.X).map(e=>['made up',e]),X={};for(const g of K40.games)X[g.k]=await E.letRead(g.R,g.side,async(f,i)=>{const l=K40.F[f.split(' ').slice(0,4).join(' ')];if(i===null)return {cp:0,best:l&&l.pv?l.pv[0]:null,line:(l&&l.pv)||[]};return {cp:g.e.evW[i],best:g.e.bU[i]||null,line:l&&l.pv&&l.pv[0]===g.e.bU[i]?l.pv:null};});
   const own=E.letList(K40.games,X);own.forEach(e=>A.push(['a real game',e]));const n=E.letTally(K40.games,X);
   L.say(n.read===40&&own.length>=20&&n.free>0&&n.mate>0&&n.shape>0,'TC-DR21g DENOMINATOR the 40 games of the repository by their stored reviews: '+E.spotCount(n)+', '+own.length+' such moves (a piece in '+n.free+' games, a mate in '+n.mate+', a fork, a pin or the like in '+n.shape+')',n);
   const bad=[],by={};let read=0;for(const [w,e] of A){const y=E.lookRead(E.letLook(e));if(!y){bad.push([w,e.gid,e.ply,e.k,'no sentence']);continue;}read++;by[y.by]=(by[y.by]||0)+1;const g=E.fromFEN(e.fen+' 0 1'),c=claim(g,E.uciToMove(g,e.mv),e.line,e.mate,y.say);if(c)bad.push([w,e.gid,e.ply,y.say,c]);if(y.ok||y.k!=='me'||y.q!=='Is it safe?'||!y.arrow||E._mvUci(y.arrow)!==e.mv||y.why.his)bad.push([w,e.gid,e.ply,'the look itself']);}
   L.say(read>=30&&bad.length===0,'TC-DR21g each of these '+read+' is a look of the second question, "Is it safe?", its arrow his move, its answer Not safe, and its sentence true claim by claim ('+Object.keys(by).sort().map(k=>k+' '+by[k]).join(', ')+')',bad.slice(0,6));
   const Z=BOARDS.map(([k,f,u,l,say])=>{const g=stand(f),mv=E.uciToMove(g,u),line=l.split(' '),kind=E.letKind(g,mv,line,0),y=E.lookRead(E.letLook({gid:'z',ply:0,fen:f,mv:u,line,mate:0}));return {k,kind,say:y&&y.say,want:say,c:y?claim(g,mv,line,0,y.say):''};});
   L.say(Z.every(z=>z.say===z.want&&!z.c&&z.kind===z.k),'TC-DR21g and a board of every sort that lookBad has no words for, word for word and true: '+Z.filter(z=>z.want).map(z=>'"'+z.say+'"').join(' '),Z.filter(z=>z.say!==z.want||z.c||z.kind!==z.k));
   // a reader that takes anything is none: the same sentences with a man, a square, the check or the king changed are refused
   const lie=[];for(const [,f,u,l,say] of BOARDS){if(!say)continue;const g=stand(f),mv=E.uciToMove(g,u);for(const [a,b] of [[/queen/,'rook'],[/bishop/,'knight'],[/rook on (.)(.)/,'rook on $11'],[/pinned to the king/,'pinned to its king'],[/ with check/,'']]){const s=say.replace(a,b);if(s!==say)lie.push([s,claim(g,mv,l.split(' '),0,s)]);}}
   L.say(lie.length>=9&&lie.every(x=>x[1]),'TC-DR21g the reader is one: with a man, a square, the check or the king changed it refuses all '+lie.length+' of them',lie.filter(x=>!x[1]));}

  // ── h: the round the card opens
  if(PART('h')){const P=await D.player(E),L2=E.letList(P.rows,P.X),T2=E.letLooks(L2),pool=[...T2,...E.lookReady];let seed=625;const rnd=()=>{seed=(seed*48271)%2147483647;return seed/2147483647;};
   const mv=T2.map(x=>x.mv).sort().join(' ');L.say(L2.length===12&&mv==='b1c3 b1c3 d4c3 e4f6 f3g5 g7g6'&&T2.every(x=>x.id===x.gid+'#'+x.i&&x.k==='me'&&!x.ok&&x.i>=E.LOOK_FROM&&E.lookRead(x))&&T2.find(x=>x.mv==='f3g5').gid===P.key(P.of('missed')[1]),'TC-DR21h of his '+L2.length+' such moves '+T2.length+' are looks, by hand: 5.Ng5, which five of his games had, once and out of the newest, 4.Nc3, 7.Nc3, 4.Qc3, 4...Nf6 and 4...g6; none of a game\'s first three moves (2.g4, 3...Bg4); each is named by its game and half-move, as his other looks are, and can be shown',T2.map(x=>[x.id,x.mv]));
   const n=[],bad=[];for(let r=0;r<40;r++){const R=E.lookDeal(pool,E.lookTidy(null),rnd),own=R.filter(x=>x.let),fine=R.filter(x=>x.ok).length,most=Math.max(0,...own.map(x=>own.filter(y=>y.gid===x.gid).length));if(R.length!==10||own.length!==10-fine||fine<E.LOOK_FEW||fine>E.LOOK_N-E.LOOK_FEW||most>E.LOOK_GAME)bad.push([r,own.length,fine,most]);n.push(own.length);}
   L.say(bad.length===0&&Math.min(...n)>=4,'TC-DR21h in a first round every move that is not safe is one of his own, over 40 deals ('+Math.min(...n)+' to '+Math.max(...n)+' a round), four to six of the ten are fine ones, and no more than two are from one game',bad.slice(0,4));}

  // ── i: through the store and back
  if(PART('i')){const P=await D.player(E),V=Object.values(P.X),back=JSON.parse(j(V)),x=back.find(v=>v),bad=[[],[x[0].slice(0,6)],[[...x[0].slice(0,4),'d8g5',0,x[0][6]]],[[...x[0].slice(0,4),[],0,x[0][6]]],[['8',...x[0].slice(1)]],{},null,'0',1];
   L.say(back.every((v)=>E.letKeep(v)===v)&&bad.every(v=>E.letKeep(v)!==v),'TC-DR21i a reading comes back out of the store as it went in, and one that is cut short or of another shape is not taken, so that game is read again ('+bad.filter(v=>E.letKeep(v)!==v).length+' of '+bad.length+' refused)',bad.filter(v=>E.letKeep(v)===v));
   const store={},had=Object.getOwnPropertyDescriptor(globalThis,'localStorage');Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(k)=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v);}}});let K=null;try{K=E.spotLoad();K.l=P.X;K.o=1;E.spotSave(K);K=E.spotLoad();}finally{if(had)Object.defineProperty(globalThis,'localStorage',had);else delete globalThis.localStorage;}
   L.say(j(K.l)===j(P.X),'TC-DR21i and the page finds it in ct_spots, field l, beside what it knows of the wins and the clock ('+(j(P.X).length/P.rows.length).toFixed(0)+' letters a game here, where more than half have such a move)',{});}
 }
 // ═══ THE PAGE, in the app. The made-up player's store holds his games and their reviews, and nothing read of them: what the card says the page has counted itself
 if(ONLY!=='node'){const SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w375h667:{geo:'w375h667'},w667h375:{geo:'w667h375'},w820h1180:{geo:'w820h1180'}},GEOS=(process.env.CT_G625_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]),PP=PARTS.length?PARTS:['p','q','r','s','t'],PG=(x)=>PP.includes(x),H=require('../drive/whole-games.js');
  const P=await D.player(E),C=D.COUNT;let b;
  /* a full page: the same player's 44 games of gates/drive/whole-games.js, all read, nothing let through in them, with the wins that got away, a spot and the level endings; and beside them his 19 games here, which the page has
     still to read, out of their reviews */
  const full=async()=>{const h=(await H.player(E)).store(),r=P.store(),A='cc:'+D.ME;return {...h,ct_acctgames:{[A]:[...h.ct_acctgames[A],...r.ct_acctgames[A]]},ct_gamestats:r.ct_gamestats,ct_evalcache:r.ct_evalcache};};
  const launch=async(nm,g,store,init)=>{b=await L.launch(L.geoOpts(Object.assign({},SIZES[g||'kunal761'],{name:'g625-'+nm+'-'+(g||'kunal761'),store})));if(init)await b.page.addInitScript(init);await b.open();await b.tile('Review');await b.settle(500);await b.page.evaluate(()=>window.__ctSpots());await b.page.locator('[data-ct="let"]').waitFor({state:'visible',timeout:30000});};
  const state=(want,ms)=>b.page.waitForFunction((w)=>{const e=document.querySelector('[data-ct="let"]');return !!e&&e.getAttribute('data-state')===w[0]&&(!w[1]||(document.querySelector('[data-ct="let-n"]')||{}).textContent===w[1]);},want,{timeout:ms||30000}).then(()=>true,()=>false);
  const done=async(nm)=>{L.say(b.errs.length===0,'TC-DR21w '+nm+': zero app errors',b.errs.slice(0,3));await b.close();b=null;};
  const FULL=C.n+' games: '+C.w+' won, '+C.d+' drawn, '+C.l+' lost';
  // the card as it is painted: gates/drive/whole-games.js reads the words, their sizes and what cuts them; here come its colors, its button, and what stands on the page in which order
  const card=async()=>{const m=await b.page.evaluate(H.READ,['[data-ct="let"]','let']),x=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="let"]'),c=getComputedStyle(e),q=e.querySelector('[data-ct="let-look"]'),l=e.querySelector('[data-ct="let-line"]'),P=document.querySelector('[data-ct="spots"]');return {edge:c.borderTopColor,ground:c.backgroundColor,line:l&&getComputedStyle(l).color,btn:q?q.textContent.trim():null,order:[...document.querySelectorAll('[data-ct="let"],[data-ct="away"],[data-ct="spot"],[data-ct="fast"],[data-ct="ends"]')].map(z=>z.getAttribute('data-ct')),say:(P.querySelector('[data-ct="spots-say"]')||{}).textContent||'',wide:P.scrollWidth>P.clientWidth+1,twice:!!e.querySelector('[data-ct="let-open"]')};});return {...m,...x};};
  const whole=(m)=>{const f=H.fit(m);return !f.small.length&&!f.cut.length&&!f.taps.length&&!m.wide&&m.box.l>=-0.5&&m.box.r<=m.vw+0.5;};
  const purple=(m)=>m.edge==='rgb(116, 98, 182)'&&m.ground==='rgb(34, 31, 52)'&&m.line==='rgb(196, 181, 253)';
  try{
   // ── p, s: the card with its numbers, and the small one, at every size
   for(const g of GEOS){
    if(PG('p')){await launch('card',g,await full());const on=await state(['on',FULL]);await b.settle(600);const m=await card();await b.shot('557-dr21-card-'+g);
     L.say(on&&/^let,away,(spot,)+ends$/.test(m.order.join())&&m.name==='What you let through'&&m.n===FULL&&m.line==='rgb(196, 181, 253)'&&m.words.some(w=>w.t===E.LET_LINE)&&m.btn==='Look twice: ten quick looks'&&!m.side,'TC-DR21p '+g+' the card stands first and says what the page has counted out of the stored reviews: "'+[m.name,m.n,E.LET_LINE,m.btn].join('" "')+'" (by hand '+FULL+'), under it the wins that got away, his spots and the level endings',{on,order:m.order,n:m.n,side:m.side,btn:m.btn});
     const bw=m.bar.reduce((a,x)=>a+x[1],0);L.say(m.bar.map(x=>x[0]).join('')==='wdl'&&bw>100&&[C.w,C.d,C.l].every((v,i)=>Math.abs(m.bar[i][1]-bw*v/C.n)<=2),'TC-DR21p '+g+' the bar is divided as they are, 2 to 1 to 8',{bar:m.bar});
     L.say(m.words.length>=4&&whole(m)&&purple(m),'TC-DR21p '+g+' nothing in it is cut or under 12 points, it stands whole on the screen in Look twice\'s purple, and both its buttons are 44 or taller ('+m.words.length+' pieces of text, '+m.taps.map(x=>x.ct+' '+Math.round(x.h)).join(', ')+')',{fit:H.fit(m),edge:m.edge,ground:m.ground,line:m.line});await done('card '+g);}
    if(PG('s')){await launch('none',g,P.store({ct_accts:[],ct_ccuser:'',ct_acctgames:{},ct_gamestats:{},ct_evalcache:{},ct_spots:null}));await b.settle(700);const m=await card();await b.shot('557-dr21-none-'+g);
     L.say(m.state==='few'&&m.name==='Look twice'&&m.words.some(w=>w.t==='Did they slip? Is your move safe?')&&m.btn==='Look twice: ten quick looks'&&!m.twice&&!m.bar.length&&!m.n&&/^No games yet\./.test(m.say)&&m.words.length===3&&whole(m)&&purple(m),'TC-DR21s '+g+' a player with no games has the small card, without numbers, whole: "'+m.words.map(w=>w.t).join('" "')+'", and under it the page says "'+m.say.slice(0,24)+'..."',{m:{...m,words:m.words.map(w=>w.t)}});
     if(g===GEOS[0]){await b.tapCt('let-look',400);const up=await b.page.waitForFunction(()=>!!document.querySelector('[data-ct="twice-slip"]'),null,{timeout:12000}).then(()=>true,()=>false),r=await b.page.evaluate(()=>window.__ctLook.read().run.cards.map(x=>x.id));L.say(up&&r.length===10&&r.every(x=>/^r\d+$/.test(x)),'TC-DR21s and its button opens a round of ten, all ready ones',r);
      await b.tapCt('pz-back',700);const z=await card();L.say(z.state==='few','TC-DR21s Back leads to the page with the card',{st:z.state});}
     await done('no games '+g);}}
   // two such games of six: the small card as well, once the page has read them all
   if(PG('s')){await launch('two','kunal761',P.store({ct_acctgames:{['cc:'+D.ME]:[...P.of('piece'),...P.of('quiet'),...P.of('trade')].map(({kind,...x})=>x)}}));const at=await b.page.evaluate(()=>document.querySelector('[data-ct="let"]').getAttribute('data-state')),few=await state(['few']);await b.settle(500);const l=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_spots')).l),m=await card();
    L.say(few&&Object.keys(l).length===6&&Object.values(l).filter(x=>x).length===2&&m.name==='Look twice'&&!m.n,'TC-DR21s with two such games of six it is the small card too (it was "'+at+'" while they were read)',{at,l:Object.values(l).map(x=>x?1:0)});await done('two games');}
   // ── q: nothing under the card moves while its numbers come. Every change of the page is watched from the first drawing of the card on
   if(PG('q'))for(const g of GEOS){await launch('place',g,await full(),()=>{window.__at=[];const f=()=>{const a=document.querySelector('[data-ct="let"]'),z=document.querySelector('[data-ct="away"]');if(a){const r=a.getBoundingClientRect(),t=a.getAttribute('data-state')+'|'+Math.round(r.top*2)/2+'|'+Math.round(r.height*2)/2+'|'+(z?Math.round(z.getBoundingClientRect().top*2)/2:'none');if(window.__at[window.__at.length-1]!==t)window.__at.push(t);}requestAnimationFrame(f);};requestAnimationFrame(f);});const on=await state(['on',FULL]);await b.settle(400);
    /* on an iPad held upright the page is drawn larger the less there is on it (LY37), so its other cards change every size while they come: there the drawing before the numbers and the one with them are compared */
    const w=(await b.page.evaluate(()=>window.__at)).map(x=>x.split('|')),st=[...new Set(w.map(x=>x[0]))],i0=w.findIndex(x=>x[0]==='on'),V=g==='w820h1180'?w.slice(i0-1,i0+1):w,one=(k)=>V.length>1&&new Set(V.map(x=>x[k])).size===1;L.say(on&&st.join()==='reading,on'&&one(1)&&one(2)&&one(3)&&V[0][3]!=='none','TC-DR21q '+g+' the card is as tall while the games are read as when its numbers stand, so nothing under it moves ('+V[0][2]+' high, the next card at '+V[0][3]+(V.length<w.length?', in the drawing before the numbers and in the one with them':', in every one of '+w.length+' drawings that differ')+'; it was first '+st.join(', then ')+')',{w:w.slice(0,8)});await done('its place '+g);}
   // ── r: the games behind the numbers
   if(PG('r')){await launch('list','kunal761',P.store());await state(['on',FULL]);await b.settle(400);await b.tapCt('let-open',600);const m=await b.page.evaluate(H.READ,['[data-ct="whole-games"]','whole']),a=await b.page.evaluate(H.LIST);await b.shot('557-dr21-list-kunal761');const f=H.fit(m);
    L.say(a.picks.map(x=>x[1]).join(', ')==='All 11, Won 2, Drawn 1, Lost 8'&&a.rows.length===C.n&&a.say===E.letSay(E.letTally(P.rows,P.X)),'TC-DR21r a tap on the numbers opens the games behind them, '+a.rows.length+', with a button for every number ('+a.picks.map(x=>x[1]).join(', ')+'), and says what counts',{picks:a.picks,n:a.rows.length,say:a.say});
    const by=new Map(P.rows.map(r=>[r.k,r]));L.say(a.rows.length===C.n&&a.rows.every(x=>P.X[x.k]&&x.t.replace(/ \u203a$/,'').endsWith(E.letGame(P.X[x.k]).say)&&x.at===E.letGame(P.X[x.k]).at)&&!f.small.length&&!f.cut.length&&!f.taps.length,'TC-DR21r each with its move and what it let through, whole and 44 or taller: "'+(a.rows[0]||{}).t+'"',{f,rows:a.rows.slice(0,3)});
    await b.page.locator('[data-ct="whole-pick"][data-k="drawn"]').click();await b.settle(450);const d=await b.page.evaluate(H.LIST);L.say(d.rows.length===1&&by.get(d.rows[0].k).res==='draw','TC-DR21r Drawn holds the one that was drawn',{n:d.rows.length});
    const k=P.key(P.of('forkD')[0]);await b.page.locator('[data-ct="whole-game"]').first().click();await b.page.waitForFunction(()=>!!document.querySelector('[data-ct="rev-compact"]'),null,{timeout:60000}).catch(()=>{});await b.settle(700);
    const o=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-compact"]');return {ply:c&&+c.getAttribute('data-ply'),of:c&&+c.getAttribute('data-plies'),sum:!!document.querySelector('[data-ct="rev-summary"]')};});
    L.say(d.rows[0].k===k&&d.rows[0].at===8&&o.ply===8&&o.of===12&&!o.sum,'TC-DR21r and that game opens on it: the review stands on half-move '+o.ply+' of '+o.of+', 4...Nf6 as it was just played',{o,row:d.rows[0]});await done('list');}
   // ── t: the round the button opens
   if(PG('t')){await launch('round','kunal761',P.store());await state(['on',FULL]);await b.settle(400);await b.tapCt('let-look',400);const up=await b.page.waitForFunction(()=>!!document.querySelector('[data-ct="twice-slip"]'),null,{timeout:12000}).then(()=>true,()=>false);await b.settle(500);
    const R=await b.page.evaluate(()=>window.__ctLook.read().run.cards.map(x=>({id:x.id,k:x.k,ok:x.ok,let:!!x.let,gid:x.gid||null,say:x.say,ask:x.ask,mv:x.mv,at:x.fen}))),own=R.filter(x=>x.let),n=(q)=>R.filter(q).length,ids=new Set(E.letList(P.rows,P.X).map(e=>e.gid+'#'+e.ply));
    L.say(up&&R.length===10&&own.length>=2&&own.every(x=>ids.has(x.id)&&x.k==='me'&&!x.ok)&&new Set(R.map(x=>x.at+x.mv)).size===10&&n(x=>x.gid)>=4&&n(x=>x.ok)>=4&&n(x=>x.ok)<=6&&n(x=>x.gid)>=n(x=>!x.ok),'TC-DR21t the button opens a round of ten: '+n(x=>x.gid)+' of them out of his own games, '+own.length+' of these a move that let something through, '+n(x=>x.ok)+' of the ten fine ones, and no position is asked about twice',R.map(x=>[x.id,x.k,x.ok,x.let]));
    let seen=null;for(let i=0;i<10&&!seen;i++){const x=R[i];if(x.let){const q=await b.page.evaluate(()=>(document.querySelector('[data-ct="pz-msg"]')||{}).innerText);await b.shot('557-dr21-ask-kunal761');await b.tapCt('twice-slip',700);const a=await b.page.evaluate(()=>(document.querySelector('[data-ct="pz-msg"]')||{}).innerText);await b.shot('557-dr21-answer-kunal761');seen={x,q:(q||'').replace(/\s+/g,' '),a:(a||'').replace(/\s+/g,' ')};break;}
      await b.tapCt('twice-fine',700);if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="twice-show"]')))await b.tapCt('twice-show',500);await b.tapCt('twice-next',500);}
    L.say(!!seen&&seen.q.includes('Is it safe?')&&seen.q.includes(seen.x.ask)&&seen.a.includes('Not safe. Right.')&&seen.a.includes(seen.x.say),'TC-DR21t such a move is asked about as "'+(seen&&seen.q)+'" and answered "'+(seen&&seen.a)+'"',seen);
    await b.tapCt('pz-back',800);const z=await card();L.say(z.state==='on'&&z.n===FULL&&z.order[0]==='let','TC-DR21t Back leads to Trouble spots, the card where it was',{st:z.state,n:z.n});
    await b.tapCt('spots-back',500);await b.tab('Puzzles');await b.page.locator('[data-ct="twice-door"]').waitFor({state:'attached',timeout:15000}).catch(()=>{});const d=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="twice-door"]');return e?e.innerText.replace(/\s+/g,' ').trim():null;});L.say(!!d&&/Look twice/.test(d)&&/Did they slip\? Is it safe\?/.test(d),'TC-DR21t and the row on the Puzzles page is as it was: "'+d+'"',{d});await done('the round');}
  }catch(e){L.say(false,'TC-DR21 the page: stopped before its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220),{});if(b)await b.close().catch(()=>{});b=null;}
 }
},'625-what-you-let-through-opens-look-twice');
