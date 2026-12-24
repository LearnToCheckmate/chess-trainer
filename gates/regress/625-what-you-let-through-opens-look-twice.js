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
//   TC-DR21p the card stands first, in its purple, and says the numbers the page counts itself out of the stored reviews; the bar is divided as they are; nothing is cut; the button is 44 or taller.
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
// one board of every sort, made up here: [what the sentence must say, the position before his move, his move, the best answer and what follows, mate in so many]
const BOARDS=[
 ['skewer','4r1k1/5ppp/4q3/8/8/8/5PPP/4R1K1 b - -','g7g6','',0]];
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
   const light=(r)=>r.log.filter(z=>!z[1]).map(z=>z[0]),deep=(r)=>r.log.filter(z=>z[1]).map(z=>z[0]),bad=eng.filter(([k,r])=>{const o=own(k),s=D.SLIPS[k].map(x=>x[0]).concat(k==='nine'?[8]:[]),A=[...o.map(i=>i+1),...s].sort((a,b)=>a-b),B=[...new Set(s.flatMap(i=>[i,i+1]))].sort((a,b)=>a-b);return j(light(r).slice().sort((a,b)=>a-b))!==j(A)||j(deep(r).slice().sort((a,b)=>a-b))!==j(B)||j(keep(r.x))!==j(D.SLIPS[k]);}).map(x=>x[0]);
   L.say(bad.length===0,'TC-DR21d without a review: one light look after each move of his that he had a choice about, one before it only where the answer wins something, both again deeper there, and no position twice at one depth ('+eng.reduce((n,[,r])=>n+light(r).length,0)+' light looks and '+eng.reduce((n,[,r])=>n+deep(r).length,0)+' deep ones over '+eng.length+' games)',bad.map(k=>[k,light(eng.find(x=>x[0]===k)[1]),deep(eng.find(x=>x[0]===k)[1])]));
   // a light number that the deeper look does not bear out, and one that it does
   const q=await run('quiet',{light:{5:-400},lines:{5:'c8g4 f1d3 g4f3'}});   // 3.e3 in a quiet game: a light search thinks the knight on f3 falls... its line is no such thing, so nothing is even looked at
   const f1=await run('piece',{light:{}}),A=D.asker(E,'piece',{}),ask=async(f,i,d)=>{const v=await A(f,i,d);return d&&i===9?{...v,cp:-60,mate:null}:v;},f2=await E.letRead(D.play(E,'piece'),'w',ask),f3=await run('piece',{light:{9:-60}}),f4=await run('piece',{light:{9:-80}});
   L.say(keep(f1.x).length===1&&f2===0,'TC-DR21d a light search that says 5.Ng5 costs 30 of 100 names nothing where the deeper look says it costs 7',{f2});
   L.say(E.winDrop(20,-60,'w')>=E.LET_NEAR&&keep(f3.x).length===1&&E.winDrop(20,-60,'w')<E.LET_COST&&keep(f4.x).length===1,'TC-DR21d and one that says '+E.winDrop(20,-60,'w').toFixed(1)+', a little under the line, is looked at deeper and counts where that says 30',{f3:f3.x});
   const stop=[];const full=(await run('two',{})).log.length;for(let s=0;s<full;s++)stop.push((await run('two',{stop:s})).x);L.say(full>8&&stop.every(x=>x===null)&&(await run('two',{stop:full})).x!==null&&q.x===0,'TC-DR21d the engine stopping at any of its '+full+' answers leaves nothing kept of the game, so it is read again and never half',{});}
 }
},'625-what-you-let-through-opens-look-twice');
