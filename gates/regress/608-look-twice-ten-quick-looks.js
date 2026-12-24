'use strict';
// gates/regress/608-look-twice-ten-quick-looks.js - LOOK TWICE: TEN QUICK LOOKS, DID THEY SLIP AND IS MY MOVE SAFE. TC-DR18a..w, US-R425.
//
// WHY [#557 DR18, batch 18 B24; jobs/look-twice-ten-quick-looks-2026-12-24, the picture on question 316, his yes at 12:47pm ET on 24 Dec 2026]: most of what he loses, and most of what he could win,
// is one move that nobody looked at twice. A round is ten boards, a few seconds each: the other side has just moved, was it a slip; or an arrow shows the move he wants, is it safe. About half of
// each are fine moves that look like slips, so nobody can answer without looking; then the board says why, in one sentence that is read off the board.
//
// WHAT IT READS. The node lines (a to j) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed). The games and the reviews of a are made up in this file, out of the app's
// own lessons, and what a line expects is worked out by hand from them. The page lines (p to w) drive the app in a browser; the round is ten of the ready looks, named in the store as missed ones, so that
// the app deals exactly those and only their order is chance.
//   TC-DR18a which moves of a reviewed game are looks: a slip gives away 2.5 or more, one he is asked to use has one answer 1.0 clear of the next; a fine one costs 0.3 at the most and leaves a man that
//            can be taken; nothing between, nothing of a game lost before it or still won after it, nothing of the first three moves, no more than two fine ones of a kind from a game; and both the plain
//            number and the one the move was graded on must say so.
//   TC-DR18b the sentence of a slip, one of every sort, word for word, for him and for the other side; and positions where nothing true can be said in one sentence, which are not used.
//   TC-DR18c the sentence of a fine move, word for word; and none where the other side can win something anywhere on the board.
//   TC-DR18d EVERY SENTENCE IS TRUE ON THE BOARD, by a reader of this file that has none of the app's rules: the man named stands there, the capture is legal, nothing takes back, the sum is right, both men
//            are hit, it is mate. Over every ready look, and over the app's own lessons with every reply that could be played.
//   TC-DR18e the words: the question, the two buttons, the first line of the answer, the line under the buttons.
//   TC-DR18f the ready ones: sixty or more, fifteen or more of each sort, he is White in some and Black in some, no board twice, and each holds at depth 18 by the engine's numbers in
//            gates/fixtures/608-ready-looks.json (no gate runs the engine again).
//   TC-DR18g the rounds: ten different looks, four to six fine ones, both kinds; the ones he missed come back in the very next round; and in 200 rounds no order of answers comes twice.
//   TC-DR18h A ROUND HOLDS AS MANY LOOKS OUT OF HIS OWN GAMES AS THE OTHER RULES ALLOW, and a ready one takes only a place that is left: held to the most that can be found by trying every choice. No more than
//            two from one game while there are others, the ones not seen yet first, then the ones seen longest ago.
//   TC-DR18i the two stores: a value of the wrong kind is no value, and what is good beside it stays; an older version's list of looks is read again.
//   THE SCREEN, in a browser, at 375x761, 320x568, 375x667, sideways and on an iPad upright:
//   TC-DR18p the door on the Puzzles page is 44 or taller and opens a round.
//   TC-DR18q the question stands in the white bubble, whole; the other side's move is marked, his own is an arrow; the board is as wide as the screen allows; the two buttons are 44 or taller, in one color.
//   TC-DR18r each of the four answers, right and wrong: its first line, the sentence, the arrow of that sentence, and the count.
//   TC-DR18s after a right "Yes, a slip" a wrong move goes back with its reason, the right one is played, and Show me shows it.
//   TC-DR18t the board does not move from the first look to the last.
//   TC-DR18u the end says how many he had right; the ones he missed are in the next round; the round counts once for the day's practice; Back leads to Puzzles.
//   TC-DR18v a player with reviewed games gets looks out of them, as many as TC-DR18h says, in his very first round: it waits for his games to be read. Without a connection the ready ones come just as well.
//   TC-DR18w zero app errors.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no line uses an engine. The looks are read from stored reviews and from the ready list; the page lines run with whatever pool the machine gives, idle.
// HOW TO RUN A PART: CT_G608_ONLY=node or page; CT_G608_PARTS=a,b,c,d,e,f,g,h,i (node) and p,s,u,v (page; p has q, r and t with it); CT_G608_GEOS=kunal761,se,w375h667,w761h375,w810h1080.
// KNOW ITS LIMIT: that the looks out of HIS games are right is read over his games by node gates/look-twice.js <his games>.pgn --check and by a second reader, outside the repository: his games are not in it.
// CONTROLS: gates/pairs/jobs/look-twice-ten-quick-looks-2026-12-24.json and its second file, --page.json. The six node breaks were each seen red on 24 Dec 2026 over a copy of chess.jsx (CT_SRC), part by part; neither
// file has run as a whole. The page half ran the same day at the five sizes (the orchestrator, on 97c2561d: 90 pass, 1 fail). The one that failed was right: TC-DR18v found that a first round held two or four of his own
// looks where eight had room. On the mended app part v is green, eight of ten.
// CONTROL-RECORD: bcf0156f 2026-12-24 total=33 red=1 scope=env:CT_G608_ONLY=node how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/look-twice-ten-quick-looks-2026-12-24.json, break a-slip-from-a-pawn-and-a-half: a move that gives away a pawn and a half is called a slip, so he is asked about moves with nothing to see - red: TC-DR18a; the code as it stands 33 of 33 in the same scope
// CONTROL-RECORD: bcf0156f 2026-12-24 total=33 red=1 scope=env:CT_G608_ONLY=node how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/look-twice-ten-quick-looks-2026-12-24.json, break the-same-order-of-answers-again: a round's order of answers is not held against the ones before it - red: TC-DR18g; the code as it stands 33 of 33 in the same scope
const fs=require('fs'),path=require('path'),vm=require('vm');const L=require('../lib');const E=require('../engine-extract.js');
console.log('608-look-twice-ten-quick-looks: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ROOT=path.join(__dirname,'..','..'),ONLY=process.env.CT_G608_ONLY||'',PARTS=(process.env.CT_G608_PARTS||'').split(',').filter(Boolean),PART=(k)=>!PARTS.length||PARTS.includes(k);
const four=(g)=>E.toFEN(g).split(' ').slice(0,4).join(' '),uci=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||'');
const LESS=(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8'),c);return [...c.window.CTLESSONS.OPENINGS,...c.window.CTLESSONS.MORE].filter(o=>!o.fen&&(o.line||[]).length>8);})();
// THE SECOND READER of a sentence. It knows how the men move (the app's legal moves and its board) and nothing of how a look is found: it holds each claim of the sentence to the board
const V={p:1,n:3,b:3,r:5,q:9},KIND={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q',king:'k'};
const man=(g,s)=>g.board[8-(+s[1])]['abcdefgh'.indexOf(s[0])],xy=(s)=>['abcdefgh'.indexOf(s[0]),+s[1]];
const onto=(g,s)=>E.getLegal(g).filter(m=>E.rc2sq(m.tr,m.tc)===s);
const swap=(g,s)=>{const q=man(g,s);if(!q)return 0;let best=0;for(const m of onto(g,s))best=Math.max(best,V[q.t]-swap(E.makeMove(g,m),s));return best;};   // the most the side to move can win by taking on that square, every order tried
const wins=(g)=>{let n=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const q=g.board[r][c];if(q&&q.c!==g.turn&&q.t!=='k')n=Math.max(n,swap(g,E.rc2sq(r,c)));}return n;};
const hits=(g,a,b)=>{const p=man(g,a),[x,y]=xy(a),[u,v]=xy(b),dx=u-x,dy=v-y,ax=Math.abs(dx),ay=Math.abs(dy);if(!p||(!dx&&!dy))return false;if(p.t==='n')return ax*ay===2;if(p.t==='k')return Math.max(ax,ay)===1;if(p.t==='p')return ax===1&&dy===(p.c==='w'?1:-1);
  const line=dx===0||dy===0,dia=ax===ay;if(!((line&&p.t!=='b')||(dia&&p.t!=='r')))return false;const n=Math.max(ax,ay);for(let i=1;i<n;i++)if(man(g,'abcdefgh'[x+Math.sign(dx)*i]+(y+Math.sign(dy)*i)))return false;return true;};
const kingOf=(g,c)=>{for(let r=0;r<8;r++)for(let k=0;k<8;k++){const q=g.board[r][k];if(q&&q.t==='k'&&q.c===c)return E.rc2sq(r,k);}return null;};
const inCheck=(g)=>{const k=kingOf(g,g.turn);for(let r=0;r<8;r++)for(let c=0;c<8;c++){const q=g.board[r][c];if(q&&q.c!==g.turn&&hits(g,E.rc2sq(r,c),k))return true;}return false;},mate=(g)=>inCheck(g)&&!E.getLegal(g).length;
const list=(t)=>t.split(/ and |, /).flatMap(w=>{const m=/^(an?|two|three|four) (\w+?)s?$/.exec(w.trim());if(!m||!KIND[m[2]])return ['?'];return Array({a:1,an:1,two:2,three:3,four:4}[m[1]]).fill(KIND[m[2]]);}).sort().join('');
// holds(g0, the move, the best answer or null, the look's words, he) -> '' where every claim is true, else what is wrong
function slipHolds(g0,mv,rm,say,his){const g1=E.makeMove(g0,mv),g2=E.makeMove(g1,rm),a=E.rc2sq(rm.fr,rm.fc),b=E.rc2sq(rm.tr,rm.tc),p=man(g1,a),was=man(g1,b)||(rm.epCap?{t:'p',c:g0.turn}:null),took=man(g0,E.rc2sq(mv.tr,mv.tc))||(mv.epCap?{t:'p'}:null);
  const S=/^(Your|The) (\w+) on ([a-h][1-8]) (.+)\.$/.exec(say);if(!S)return 'no sentence of a slip: '+say;if((S[1]==='Your')!==his)return 'whose man it is';if(!p||p.c!==g1.turn||KIND[S[2]]!==p.t||S[3]!==a)return 'no '+S[2]+' of theirs on '+S[3];let m;const T=S[4];
  if((m=/^(takes on|goes to) ([a-h][1-8]), and that is mate$/.exec(T)))return m[2]===b&&(m[1]==='takes on')===!!was&&mate(g2)?'':'it is no mate';
  if((m=/^(?:goes to ([a-h][1-8])|takes the (\w+) on ([a-h][1-8])) and is a new (\w+)$/.exec(T)))return (m[1]||m[3])===b&&p.t==='p'&&man(g2,b).t===KIND[m[4]]&&(!m[2]||!!was&&was.t===KIND[m[2]])&&!onto(g2,b).length?'':'no new '+m[4]+' stands there';
  if((m=/^(sees all the way to ([a-h][1-8]) and takes the (\w+)|takes the (\w+) on ([a-h][1-8])) for nothing$/.exec(T))){const s=m[2]||m[5],k=m[3]||m[4],[x,y]=xy(a),[u,v]=xy(b);if(s!==b||!was||was.t!==KIND[k])return 'no '+k+' on '+s;if(m[2]&&Math.max(Math.abs(u-x),Math.abs(v-y))<4)return 'it is no long way';if(took)return 'not for nothing: the move took a '+took.t;return onto(g2,b).length?'it can be taken back':'';}
  if((m=/^takes the (\w+) on ([a-h][1-8]): (an? \w+) for (.+)$/.exec(T))){if(m[2]!==b||!was||was.t!==KIND[m[1]]||list(m[3])!==was.t)return 'no '+m[1]+' on '+m[2];const back=swap(g2,b);if(onto(g2,b).length&&back!==V[p.t])return 'the exchange goes on';const gone=((took?took.t:'')+(onto(g2,b).length?p.t:'')).split('').sort().join('');return list(m[4])===gone&&V[was.t]-gone.split('').reduce((s,t)=>s+V[t],0)>=2?'':'the sum is '+was.t+' for '+(gone||'nothing')+', not '+m[4];}
  if((m=/^(?:goes to|takes the pawn on) ([a-h][1-8]) (with check and hits the (\w+) on ([a-h][1-8]) too|and hits the (\w+) on ([a-h][1-8]) and the (\w+) on ([a-h][1-8]) at once)$/.exec(T))){if(m[1]!==b||(/^goes/.test(T)?!!was:!was||was.t!=='p'))return 'it does not go to '+m[1]+' so';if(swap(g2,b)>0)return 'the man on '+b+' can be taken';if(m[3]&&!hits(g2,b,kingOf(g2,g2.turn)))return 'it gives no check';
    for(const [k,s] of m[3]?[[m[3],m[4]]]:[[m[5],m[6]],[m[7],m[8]]]){const q=man(g2,s);if(!q||q.c!==g2.turn||q.t!==KIND[k])return 'no '+k+' on '+s;if(!hits(g2,b,s))return b+' does not hit '+s;if(swap({...g2,turn:g1.turn,ep:null},s)<2)return 'the '+k+' on '+s+' is not to be won';}return '';}
  return 'an unknown sentence: '+say;}
function fineHolds(g0,mv,say,mine){const g1=E.makeMove(g0,mv);const S=/^If (the|your) (\w+) takes the (\w+) on ([a-h][1-8]), (your|the) (\w+) on ([a-h][1-8]) (.+)\.$/.exec(say);if(!S)return 'no sentence of a fine move: '+say;
  if((S[1]==='your')!==!mine||(S[5]==='your')!==mine)return 'whose men they are';const q=man(g1,S[4]);if(!q||q.c!==g0.turn||q.t!==KIND[S[3]])return 'no '+S[3]+' on '+S[4];if(wins(g1)>0)return 'the other side can win something';
  for(const c of onto(g1,S[4])){if(man(g1,E.rc2sq(c.fr,c.fc)).t!==KIND[S[2]])continue;const g2=E.makeMove(g1,c),z=man(g2,S[7]);if(!z||z.c!==g0.turn||z.t!==KIND[S[6]])continue;let m;
    for(const d of E.getLegal(g2).filter(d=>E.rc2sq(d.fr,d.fc)===S[7]&&(!d.promo||d.promo==='q'))){const to=E.rc2sq(d.tr,d.tc);
      if((m=/^(takes on|goes to) ([a-h][1-8]), and that is mate$/.exec(S[8]))){if(to===m[2]&&(m[1]==='takes on')===!!man(g2,to)&&mate(E.makeMove(g2,d)))return '';continue;}
      if(to!==S[4])continue;const x=man(g2,to).t;if((m=/^takes the (\w+)$/.exec(S[8]))){if(KIND[m[1]]===x&&V[x]>V[q.t])return '';continue;}
      if((m=/^takes back: (an? \w+) for (an? \w+)$/.exec(S[8]))&&list(m[1])===x&&list(m[2])===q.t&&V[x]===V[q.t])return '';}}
  return 'no such exchange: '+say;}
const stand=(t)=>{if(t.includes('/'))return E.fromFEN(t+' 0 1');const m=t.split(' '),R=E.loadSANs(m);if(R.plies.length!==m.length)throw new Error('does not read: '+t);return R.positions[m.length];};   // a board by its moves or by itself
const readOf=(k,ok,mv,m,r)=>{const g=stand(mv),f=E.findMoveBySAN(g,m);if(!f)throw new Error('no such move: '+m);const g1=E.makeMove(g,f),a=r?E.findMoveBySAN(g1,r):E.getLegal(g1)[0];if(!a)throw new Error('no such answer: '+r);return E.lookRead({id:'t',k,ok,fen:four(g),mv:uci(f),r:uci(a)});};
L.run(async()=>{
 if(ONLY!=='page'){
  // ── a: which moves of a reviewed game are looks. Two made-up games with made-up numbers: every number is 20 unless a line says so, from White's side, and no best move costs anything
  if(PART('a')){const G=(mv)=>E.loadSANs(mv.split(' ')),ent=(R,o)=>{const n=R.positions.length,e={evW:Array(n).fill(20),ev2W:Array(n).fill(-300),bU:Array(n).fill(null),aU:Array(n).fill(null)};for(const k of Object.keys(o||{}))for(const i of Object.keys(o[k]))e[k][i]=o[k][i];return e;};
   const show=(A)=>A.map(x=>x.k+' '+x.i+' '+(x.ok?'fine':'slip')).join(', ');
   // 4...g6 (half-move 7) lets the knight take on f7 with the queen and the rook hit; the numbers say how much it gives away
   const A=G('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 g6 Nxf7 Qe7 Nxh8 Bg7'),slip=(after,next,o)=>ent(A,{evW:Object.assign({8:after},o||{}),ev2W:{8:next},bU:{8:'g5f7'}}),scan=(e,side)=>show(E.lookScan(A,e,side).filter(x=>x.i===7));
   // before it the game stands at +0.20 for White: 2.70 after it is 2.50 given away
   const t=[['2.50 given away',slip(270,100),'they 7 slip'],['2.49',slip(269,100),''],['the next answer 1.00 behind',slip(300,200),'they 7 slip'],['the next answer 0.99 behind',slip(300,201),''],['a mate after it, a check that also wins next to it',slip(99700,400),'they 7 slip']];
   L.say(t.every(([,e,w])=>scan(e,'w')===w),'TC-DR18a the other side\'s move is a slip from 2.50 on, with one answer 1.00 clear of the next: '+t.map(([n,e])=>n+': '+(scan(e,'w')||'not asked')).join('; '),t.map(([n,e,w])=>[n,scan(e,'w'),w]));
   const u=[['his own, 2.50 given away and two good answers',slip(270,265),'me 7 slip'],['the game lost before it (5.00 behind)',slip(900,300,{7:500}),''],['4.99 behind before it',slip(900,300,{7:499}),'me 7 slip']];
   L.say(u.every(([,e,w])=>scan(e,'b')===w),'TC-DR18a and his own is not safe from 2.50 on, whether there are one or two answers to it; a game lost before the move is not asked about: '+u.map(([n,e])=>n+': '+(scan(e,'b')||'not asked')).join('; '),u.map(([n,e,w])=>[n,scan(e,'b'),w]));
   const won=slip(-500,-700,{7:-900});L.say(scan(won,'b')===''&&scan(slip(-499,-700,{7:-900}),'b')==='me 7 slip','TC-DR18a nor is one after which he is still 5.00 ahead; at 4.99 it is',{at500:scan(won,'b')});
   const noWord=slip(300,100);noWord.bU[8]='a2a3';const none=slip(300,100);none.bU[8]=null;L.say(scan(noWord,'w')===''&&scan(none,'w')==='','TC-DR18a a slip whose best answer shows nothing on the board, or that has none stored, is not used',{noWord:scan(noWord,'w'),none:scan(none,'w')});
   // the number the move was graded on: the second look at a slip (ag) says 0.40 where the first search said 3.00, so it is none; and the other way round it is none either
   const deep=(first,again)=>{const e=slip(first,100);e.ag={i:[7],p:{7:[20,-300,'d7d5',null,[]],8:[again,100,'g5f7',null,[]]}};return e;};
   L.say(scan(deep(300,40),'w')===''&&scan(deep(40,300),'w')===''&&scan(deep(300,310),'w')==='they 7 slip','TC-DR18a the first search and the second look must both call it a slip: 3.00 and then 0.40 is none, 0.40 and then 3.00 is none, 3.00 and then 3.10 is one',{a:scan(deep(300,40),'w'),b:scan(deep(40,300),'w'),c:scan(deep(300,310),'w')});
   // fine ones: 4.Nxd4 (half-move 6) can be taken and the queen takes back. The best move costs nothing, so what it gives away is the number before less the one after it
   const B=G('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6'),fine=(after,o)=>{const e=ent(B,{evW:Object.assign({7:after},o||{}),bU:{7:'g8f6'}});return show(E.lookScan(B,e,'w').filter(x=>x.i===6));};
   L.say(fine(-10)==='me 6 fine'&&fine(-11)===''&&fine(-200)===''&&fine(20,{6:500})===''&&fine(499,{6:499})==='me 6 fine','TC-DR18a a fine move costs 0.30 at the most; at 0.31 and at 2.20 it is neither fine nor a slip, and is not asked; nor is one where he is 5.00 ahead already',{a:fine(-10),b:fine(-11),c:fine(-200),d:fine(20,{6:500})});
   L.say(E.LOOK_FROM===6&&!E.lookScan(G('e4 d5 exd5 Qxd5 Nc3 Qa5'),ent(G('e4 d5 exd5 Qxd5 Nc3 Qa5')),'w').length,'TC-DR18a nothing of the first three moves of a game is asked about',{});
   let games=0,most=0,both=0,all=0;for(const o of LESS.slice(0,30)){const R=E.loadSANs(o.line),S=E.lookScan(R,ent(R,{bU:R.positions.map(g=>{const m=E.getLegal(g)[0];return m?uci(m):null;})}),'w'),n={me:0,they:0};S.forEach(x=>n[x.k]++);games++;all+=S.length;most=Math.max(most,n.me,n.they);if(n.me&&n.they)both++;}
   L.say(games===30&&most===E.LOOK_GAME&&E.LOOK_GAME===2&&both>0&&all>=12,'TC-DR18a over '+games+' of the app\'s lessons played as games with nothing given away: '+all+' fine looks, never more than '+most+' of a kind from one of them',{games,all,most,both});}
  // ── b: the sentence of a slip, one of every sort, each board read by hand
  if(PART('b')){const T=[
    // [the moves before it or the board, the slip, the best answer, the sentence where it is his to use; null: nothing to say]
    ['f3 e5','g4','Qh4#','Your queen on d8 goes to h4, and that is mate.'],
    ['e4 e5 Bc4 Nc6 Qh5','Nf6','Qxf7#','Your queen on h5 takes on f7, and that is mate.'],
    ['e4 e5 Nf3 Nc6 Bb5 a6','Nc3','axb5','Your pawn on a6 takes the bishop on b5: a bishop for a pawn.'],
    ['e4 e5 Nf3 d6 Bc4 h6','Nxe5','dxe5','Your pawn on d6 takes the knight on e5: a knight for a pawn.'],
    ['e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5','g6','Nxf7','Your knight on g5 takes the pawn on f7 and hits the queen on d8 and the rook on h8 at once.'],
    ['e4 e5 Qh5','g6','Qxe5+','Your queen on h5 takes the pawn on e5 with check and hits the rook on h8 too.'],
    ['r2q1rk1/ppp2ppp/2n5/3p4/3P4/2N1P3/PPP2PPP/R2QK2R w KQ -','Nxd5','Qxd5','Your queen on d8 takes the knight on d5: a knight for a pawn.'],
    ['3r2k1/5ppp/8/8/3N4/8/5PPP/6K1 w - -','Kf1','Rxd4','Your rook on d8 sees all the way to d4 and takes the knight for nothing.'],
    ['6k1/5ppp/8/2b5/3N4/8/5PPP/6K1 w - -','h3','Bxd4','Your bishop on c5 takes the knight on d4 for nothing.'],
    ['6k1/1P3ppp/8/8/8/8/5PPP/6K1 b - -','h6','b8=Q+','Your pawn on b7 goes to b8 and is a new queen.'],
    ['n5k1/1P3ppp/8/8/8/8/5PPP/6K1 b - -','h6','bxa8=Q+','Your pawn on b7 takes the knight on a8 and is a new queen.'],
    ['r5k1/5ppp/8/3N4/8/8/5PPP/6K1 b - -','h6','Nc7',null],                                      // one man hit and no check: he may miss it, but there is no two at once
    ['r3k3/7p/8/3N4/8/8/5PPP/6K1 b - -','h6','Nc7+','Your knight on d5 goes to c7 with check and hits the rook on a8 too.'],
    ['r3k3/7p/3b4/3N4/8/8/5PPP/6K1 b - -','h6','Nc7+',null],                                    // the bishop on d6 takes the knight: no fork
    ['e4 e5 Nf3 Nc6 d4 exd4','Nxd4','Nxd4',null],                                                  // a knight for a knight is no loss
    ['e4 d5 exd5 Qxd5 Nc3','Qe5+','Be2',null],                                                     // a quiet answer shows nothing
    ['4k3/8/8/3pP3/8/8/8/4K3 w - d6','Kd1','Kd7',null]];
   const run=(k)=>T.map(([mv,m,r,want])=>{let x;try{x=readOf(k,0,mv,m,r);}catch(e){return [m,'ERROR '+e.message,want];}return [m,x?x.say:null,k==='they'||!want?want:want.replace(/^Your/,'The')];}),A=run('they'),B=run('me'),bad=A.concat(B).filter(([,g,w])=>g!==w);
   L.say(!bad.length&&A.filter(x=>x[2]).length>=12,'TC-DR18b the sentence of a slip, word for word on '+T.length+' boards: "'+A.filter(x=>x[1]).slice(4,9).map(x=>x[1]).join('" "')+'"',bad);
   L.say(!bad.length&&A.filter(x=>!x[2]).length>=5,'TC-DR18b and none where the best answer takes a man for a man of the same worth, is a quiet move, or puts a man where it can be taken',A.filter(x=>!x[2]));}
  // ── c: the sentence of a fine move
  if(PART('c')){const T=[
    ['e4 e5 Nf3 Nc6 d4 exd4','Nxd4','If the knight takes the knight on d4, your queen on d1 takes back: a knight for a knight.'],
    ['e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','a6','If the bishop takes the pawn on a6, your pawn on b7 takes the bishop.'],
    ['e4 e5 f4 exf4 Bc4 d5','Bxd5','If the queen takes the bishop on d5, your pawn on e4 takes the queen.'],
    ['e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5','Nxd5','If the bishop takes the knight on d5, your queen on d8 takes back: a bishop for a knight.'],
    ['3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - -','Re8+','If the rook takes the rook on e8, your rook on e1 takes on e8, and that is mate.'],
    ['e4 e5 Nf3 Nc6 Bc4 Bc5','O-O',null],                                                         // nothing of his can be taken now that could not before
    ['e4 e5 Nf3 Nc6 Bb5 a6','Nc3',null],                                                           // the bishop on b5 can be taken: that is no fine move
    ['6k1/pp3ppp/8/3n4/4P3/8/5PPP/5BK1 b - -','a6',null],                                         // the pawn on a6 is guarded, but the knight on d5 is lost
    ['6k1/5ppp/8/8/8/1b6/2N2PPP/6K1 w - -','Nd4',null]];                                           // nothing can take on d4
   const run=(k)=>T.map(([mv,m,want])=>{let x;try{x=readOf(k,1,mv,m);}catch(e){return [m,'ERROR '+e.message,want];}return [m,x?x.say:null,k==='me'||!want?want:want.replace(/^If the/,'If your').replace(', your',', the')];}),A=run('me'),B=run('they'),bad=A.concat(B).filter(([,g,w])=>g!==w);
   L.say(!bad.length&&A.filter(x=>x[2]).length>=5,'TC-DR18c the sentence of a fine move, word for word on '+T.length+' boards, for his own men and for theirs: "'+A[0][1]+'" "'+B[1][1]+'" "'+A[4][1]+'"',bad);
   L.say(!bad.length&&A.filter(x=>!x[2]).length>=4,'TC-DR18c and none where nothing new can be taken, or where a man can be taken for less, there or in another place',A.filter(x=>!x[2]));}
  // ── d: every sentence is true on the board, by this file's own reader
  const pos0=(x)=>E.fromFEN(x.fen+' 0 1'),told=(x,y)=>{const g0=pos0(x),mv=E.uciToMove(g0,x.mv);return x.ok?fineHolds(g0,mv,y.say,x.k==='me'):slipHolds(g0,mv,E.uciToMove(E.makeMove(g0,mv),x.r),y.say,x.k==='they');};
  if(PART('d')){const R=E.lookReady.map(x=>[x,E.lookRead(x)]),bad=R.map(([x,y])=>[x.id,y?told(x,y):'does not read on its board',y&&y.say]).filter(x=>x[1]);
   L.say(R.length>=60&&!bad.length,'TC-DR18d all '+R.length+' ready looks: every man named stands where the sentence says, every capture can be made, every sum is right, every mate is mate',bad.slice(0,6));
   const arr=R.filter(([x,y])=>{if(!y)return true;const g0=pos0(x),mv=E.uciToMove(g0,x.mv),g1=E.makeMove(g0,mv),a=E.rc2sq(y.why.fr,y.why.fc),b=E.rc2sq(y.why.tr,y.why.tc),his=man(y.ok?g1:g1,a),m=/ on ([a-h][1-8]) /g;const S=[...y.say.matchAll(/ on ([a-h][1-8])/g)].map(z=>z[1]);
     return !his||(x.ok?!(S[1]===a&&(b===S[0]||y.by==='mate')):!(S[0]===a&&y.say.includes(b)))||y.why.his!==(his.c===y.side);});
   L.say(R.length>=60&&!arr.length,'TC-DR18d and the arrow of the answer starts at the man that does what the sentence says and ends where it goes, in his color or in theirs',arr.slice(0,4).map(([x,y])=>[x.id,y&&y.say,y&&y.why]));
   // over the app's lessons: in every seventh position the move played and three that go where they can be taken are held against every capture and a third of the other replies, and two moves that leave a man to be taken are asked for the
   // sentence of a fine move. Whatever is said must be true, whether the reply is good or not
   const n={},f={},wrong=[];let boards=0;const t0=Date.now();
   LESS.forEach((o,q)=>{const R=E.loadSANs(o.line);for(let i=q%7;i<R.plies.length;i+=7){const g0=R.positions[i],M=E.getLegal(g0).filter(m=>!m.promo),P=M.filter(m=>{const g1=E.makeMove(g0,m),s=E.rc2sq(m.tr,m.tc);return g1.board.some((x,r)=>x.some((q,c)=>q&&q.c===g1.turn&&hits(g1,E.rc2sq(r,c),s)));});boards++;
     for(const mv of [R.plies[i].move,P[q%P.length],P[(q+i+1)%P.length],P[(2*q+i+3)%P.length]]){if(!mv||mv.promo)continue;const g1=E.makeMove(g0,mv);for(const rm of E.getLegal(g1)){if(!man(g1,E.rc2sq(rm.tr,rm.tc))&&(rm.fr+rm.tc+i)%3)continue;const B=E.lookBad(g0,mv,rm,true);if(!B)continue;n[B.k]=(n[B.k]||0)+1;const w=slipHolds(g0,mv,rm,B.say,true);if(w)wrong.push([w,B.say,four(g1)]);}}
     const T=M.filter(m=>E.lookBait(g0,m).length);for(let k=0;k<Math.min(2,T.length);k++){const mv=T[(q+i+k*(1+(T.length>>2)))%T.length],F=E.lookFine(g0,mv,true);if(!F)continue;f[F.k]=(f[F.k]||0)+1;const w=fineHolds(g0,mv,F.say,true);if(w)wrong.push([w,F.say,four(E.makeMove(g0,mv))]);}}});
   const cnt=(o)=>Object.values(o).reduce((a,b)=>a+b,0),txt=(o)=>Object.entries(o).map(([k,v])=>v+' '+k).join(', ');L.say(boards>150&&cnt(n)>=120&&cnt(f)>=50&&!wrong.length,'TC-DR18d over '+boards+' boards of the app\'s lessons, whatever is played there and answered: '+cnt(n)+' sentences of a slip ('+txt(n)+') and '+cnt(f)+' of a fine move ('+txt(f)+'), and not one is untrue ('+(Date.now()-t0)+' ms)',{n,f,wrong:wrong.slice(0,5),wrongs:wrong.length});}
  // ── e: the words
  if(PART('e')){const q=(k,mv,m)=>{const g=stand(mv),f=E.findMoveBySAN(g,m),x=E.lookRead({id:'t',k,ok:1,fen:four(g),mv:uci(f),r:uci(E.getLegal(E.makeMove(g,f))[0])});return x?x.ask+' '+x.q:null;};
   const A=[q('they','e4 e5 Nf3 Nc6 d4 exd4','Nxd4'),q('me','e4 e5 Nf3 Nc6 d4 exd4','Nxd4'),q('they','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','a6'),q('me','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','a6')];
   L.say(A.join('|')==='White just played knight takes d4. Did they slip?|You want to play knight takes d4. Is it safe?|Black just played pawn to a6. Did they slip?|You want to play pawn to a6. Is it safe?','TC-DR18e the question names the move in words: "'+A.join('" "')+'"',A);
   const who=['they','me'].map(k=>readOf(k,0,'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5','g6','Nxf7')).map(x=>[x.side,x.sol.join(),x.use]);
   L.say(JSON.stringify(who)==='[["w","Nxf7","knight takes f7"],["b","",""]]','TC-DR18e he answers a move of the other side and plays the move that makes use of it, "'+who[0][2]+'"; where the move is his own he sits on its side and plays nothing',who);
   const cas=['they','me'].map(k=>{const x=readOf(k,0,'4k3/8/7p/6B1/8/8/5PPP/4K2R w K -','O-O','hxg5');return x?x.ask+' '+x.say:null;});
   L.say(cas.join('|')==='White just castled. Your pawn on h6 takes the bishop on g5 for nothing.|You want to castle. The pawn on h6 takes the bishop on g5 for nothing.','TC-DR18e castling is said as castling: "'+cas.join('" "')+'"',cas);
   L.say(JSON.stringify(E.LOOK_BTN)==='{"they":[[0,"Yes, a slip"],[1,"No, it is fine"]],"me":[[1,"Safe"],[0,"Not safe"]]}','TC-DR18e the two buttons, as the picture has them: "Yes, a slip" and "No, it is fine"; "Safe" and "Not safe"',E.LOOK_BTN);
   const H=[];for(const k of ['they','me'])for(const ok of [0,1])for(const r of [true,false])H.push(E.lookHead({k,ok},r));
   L.say(H.join('|')==='A slip. Right.|It is a slip. You said fine.|It is fine. Right.|It is fine. You said slip.|Not safe. Right.|It is not safe. You said safe.|Safe. Right.|It is safe. You said not safe.','TC-DR18e the first line of the answer says what the move is and then what he said: "'+H.join('" "')+'"',H);
   const C=[E.lookLine(1,10,0,0),E.lookLine(1,10,1,1),E.lookLine(3,10,2,2),E.lookLine(7,10,6,5),E.lookLine(10,10,10,0)];L.say(C.join('|')==='1 of 10|1 of 10, all right so far|3 of 10, all right so far|7 of 10, 5 right so far|10 of 10, 0 right so far','TC-DR18e the line under the buttons: "'+C.join('", "')+'"',C);}
  // ── f: the ready ones
  if(PART('f')){const FX=JSON.parse(fs.readFileSync(path.join(ROOT,'gates/fixtures/608-ready-looks.json'),'utf8')),D=FX.positions,X=E.lookReady,c=(f)=>X.filter(f).length,sort=[c(x=>x.k==='they'&&!x.ok),c(x=>x.k==='they'&&x.ok),c(x=>x.k==='me'&&!x.ok),c(x=>x.k==='me'&&x.ok)];
   L.say(X.length>=60&&sort.every(n=>n>=15),'TC-DR18f there are '+X.length+' ready looks: '+sort[0]+' slips of the other side and '+sort[1]+' fine moves of theirs, '+sort[2]+' moves of his that are not safe and '+sort[3]+' that are',sort);
   const Y=X.map(E.lookRead).filter(Boolean),by={};Y.forEach(y=>{by[y.by]=(by[y.by]||0)+1;});const w=Y.filter(y=>y.side==='w').length,seen=new Set(X.map(x=>x.fen));
   L.say(Y.length===X.length&&seen.size===X.length&&w>=20&&X.length-w>=20&&Object.keys(by).length>=6&&new Set(X.map(x=>x.id)).size===X.length,'TC-DR18f no board stands twice, he is White in '+w+' and Black in '+(X.length-w)+', and the answers are of '+Object.keys(by).length+' sorts: '+Object.entries(by).map(([k,v])=>v+' '+k).join(', '),{by});
   const num=(v,s)=>Math.max(-1000,Math.min(1000,s==='w'?v:-v)),bad=[],lost=[];for(const x of X){const g0=pos0(x),g1=E.makeMove(g0,E.uciToMove(g0,x.mv)),a=D[four(g0)],b=D[four(g1)],s=g0.turn;if(!a||!b){bad.push([x.id,'not read']);continue;}const A=num(a.cp,s),B=num(b.cp,s),N=b.cp2===null?null:num(b.cp2,s);lost.push([x.ok,A-B]);
     if(A<=-500||(x.ok?A>=500:B>=500))bad.push([x.id,'the game is decided',A,B]);if(x.ok?A-B>30:A-B<250)bad.push([x.id,x.ok?'no fine move':'no slip',A,B]);if(!x.ok&&b.best!==x.r)bad.push([x.id,'the best answer is '+b.best+', not '+x.r]);if(!x.ok&&x.k==='they'&&N!==null&&N-B<100)bad.push([x.id,'a second answer as good',B,N]);}
   L.say(FX.depth===18&&lost.length===X.length&&X.length>=60&&!bad.length,'TC-DR18f at depth 18 every slip gives away 2.5 or more (the smallest '+(Math.min(...lost.filter(l=>!l[0]).map(l=>l[1]))/100).toFixed(2)+'), every fine move 0.3 at the most (the largest '+(Math.max(...lost.filter(l=>l[0]).map(l=>l[1]))/100).toFixed(2)+'), and a slip he is to use has one best answer',bad.slice(0,8));}
  // ── g: the rounds
  const chance=(n)=>{let s=n;return ()=>{s=(s*48271)%2147483647;return s/2147483647;};};
  if(PART('g')){let W=E.lookTidy(null);const rnd=chance(20261224),miss=chance(8),P=E.lookReady,fine=[],ords=new Set(),odd=[],share={me:[0,0],they:[0,0]};let back=[],kept=0,N=220,twice=0;
   for(let r=0;r<N;r++){const D=E.lookDeal(P,W,rnd),ids=new Set(D.map(x=>x.id)),f=D.filter(x=>x.ok).length,o=D.map(x=>x.ok).join('');fine.push(f);D.forEach(x=>{share[x.k][x.ok]++;});
     if(D.length!==10||ids.size!==10)odd.push([r,'not ten different ones',D.length,ids.size]);if(f<4||f>6)odd.push([r,'fine ones',f]);if(!D.some(x=>x.k==='me')||!D.some(x=>x.k==='they'))odd.push([r,'one kind only']);for(const id of back){if(ids.has(id))kept++;else odd.push([r,'a missed one is not back',id]);}
     if(ords.has(o))twice++;ords.add(o);if(ords.size>200)ords.delete([...ords][0]);W=E.lookBegin(W,D);back=[];for(const x of D){const m=miss()<0.25;W=E.lookMark(W,x.id,m);if(m)back.push(x.id);}}
   L.say(fine.length===N&&!odd.length&&[4,5,6].every(n=>fine.includes(n)),'TC-DR18g '+N+' rounds: ten different looks in each, both kinds, four fine ones in '+fine.filter(n=>n===4).length+' of them, five in '+fine.filter(n=>n===5).length+', six in '+fine.filter(n=>n===6).length+'; the '+kept+' he missed all came back in the next round',odd.slice(0,5));
   L.say(ords.size>=200&&!twice&&kept>300,'TC-DR18g and no order of answers came twice in 200 rounds',{twice});
   const p=(k)=>Math.round(100*share[k][1]/(share[k][0]+share[k][1]));L.say(p('me')>=35&&p('me')<=65&&p('they')>=35&&p('they')<=65,'TC-DR18g nor does the kind give the answer away: '+p('they')+' of 100 moves of the other side were fine, and '+p('me')+' of 100 of his own',share);
   // all he can miss: a round of ten wrong answers is the next round again, in another order
   let V=E.lookTidy(null);const D1=E.lookDeal(P,V,rnd);V=E.lookBegin(V,D1);for(const x of D1)V=E.lookMark(V,x.id,true);const D2=E.lookDeal(P,V,rnd),same=(a,b)=>a.map(x=>x.id).sort().join()===b.map(x=>x.id).sort().join();L.say(D1.length===10&&same(D1,D2)&&E.lookOrd(D1)!==E.lookOrd(D2),'TC-DR18g ten wrong answers bring the same ten back, in another order of answers',{a:E.lookOrd(D1),b:E.lookOrd(D2)});}
  // ── h: his own looks and the ready ones
  if(PART('h')){const own=[];for(let g=0;g<9;g++)for(let i=0;i<4;i++)own.push({id:'k'+g+'#'+i,gid:'k'+g,k:i%2?'they':'me',ok:(i+g)%4<2?1:0});const P=own.concat(E.lookReady),rnd=chance(77);let W=E.lookTidy(null);const seen=[],rounds=[];
   for(let r=0;r<3;r++){const D=E.lookDeal(P,W,rnd);rounds.push(D);W=E.lookBegin(W,D);for(const x of D){W=E.lookMark(W,x.id,false);seen.push(x.id);}}
   const g=rounds.map(D=>{const n={};D.forEach(x=>{if(x.gid)n[x.gid]=(n[x.gid]||0)+1;});return Math.max(...Object.values(n));});
   L.say(rounds.length===3&&rounds[0].every(x=>x.gid)&&rounds[1].every(x=>x.gid)&&g[0]<=2&&g[1]<=2&&new Set(seen.slice(0,30)).size===30,'TC-DR18h with '+own.length+' looks from nine of his games the first two rounds are his own alone, no more than two from one game, and 30 looks are 30 different ones',{own:rounds.map(D=>D.filter(x=>x.gid).length),most:g});
   // v's player: nine looks out of five games, three slips and six fine moves, three of the nine from one game. By hand: all three slips; of the fine ones five, as the game with three gives two; so eight, and never in
   // a round of only four fine ones, which has room for seven. (Until 24 Dec 2026 which kind comes next was asked before whose game a look is from, which cost him one; on the screen a first round had two or four, as
   // the app read his games for 300 milliseconds before it: TC-DR18v holds that.)
   const his=(L)=>L.map(([g,i,k,ok])=>({id:'k'+g+'#'+i,gid:'k'+g,k,ok})),few9=his([[4,9,'me',1],[3,6,'me',1],[2,6,'they',0],[2,9,'me',1],[2,10,'they',1],[1,6,'they',0],[1,9,'me',1],[0,7,'they',0],[0,17,'they',1]]),got=[],fines=new Set();
   for(let r=0;r<100;r++){const D=E.lookDeal(few9.concat(E.lookReady),E.lookTidy(null),rnd);got.push(D.filter(x=>x.gid).length);fines.add(D.filter(x=>x.ok).length);}
   L.say(got.length===100&&got.every(n=>n===8)&&[...fines].sort().join()==='5,6','TC-DR18h nine looks out of five of his games: each of 100 first rounds holds eight of them, the most there can be, with five or six fine ones',{got:[...new Set(got)],fine:[...fines]});
   // the most there can be, found by trying every choice of his looks that keeps the rules: ten at the most, six of one answer at the most, two from a game, both kinds
   const most=(O)=>{let top=0;for(let m=0;m<1<<O.length;m++){let n=0,f=0,me=0,ok=true;const g={};for(let i=0;i<O.length&&ok;i++)if(m>>i&1){const x=O[i];n++;f+=x.ok;me+=x.k==='me'?1:0;g[x.gid]=(g[x.gid]||0)+1;if(g[x.gid]>2||n>10)ok=false;}if(ok&&n>top&&f<=6&&n-f<=6&&!(n===10&&(me===0||me===10)))top=n;}return top;},
    toss=(a,b)=>a+Math.floor(rnd()*(b-a+1)),less=[],tops=new Set();for(let q=0;q<200;q++){const O=his(Array.from({length:toss(0,12)},(_,i)=>[toss(0,toss(0,7)),i,rnd()<0.5?'me':'they',rnd()<0.6?1:0])),D=E.lookDeal(O.concat(E.lookReady),E.lookTidy(null),rnd),n=D.filter(x=>x.gid).length,top=most(O);tops.add(top);if(n!==top||D.length!==10)less.push([n,top,O.map(x=>x.gid+' '+x.k+' '+x.ok)]);}
   L.say(tops.size>=9&&!less.length,'TC-DR18h over 200 made-up players with none to twelve looks of their own a round holds as many of them as any choice could, from '+Math.min(...tops)+' to '+Math.max(...tops),less.slice(0,3));
   const one=E.lookDeal(his(Array.from({length:12},(_,g)=>[g,1,'they',g%2])).concat(E.lookReady),E.lookTidy(null),rnd);L.say(one.filter(x=>x.gid).length===9&&one.filter(x=>x.k==='me').length===1,'TC-DR18h where all of his are of one kind, one place goes to the other kind',one.map(x=>x.id));
   // with nothing new left the ones seen longest ago come first
   const few=E.lookReady.filter(x=>x.ok).slice(0,8).concat(E.lookReady.filter(x=>!x.ok).slice(0,8));let V=E.lookTidy(null);const at=[];for(let r=0;r<4;r++){const D=E.lookDeal(few,V,rnd);V=E.lookBegin(V,D);D.forEach(x=>{V=E.lookMark(V,x.id,false);});at.push(D.map(x=>x.id));}
   const gone=few.map(x=>x.id).filter(id=>!at[0].includes(id));L.say(few.length===16&&gone.length===6&&gone.every(id=>at[1].includes(id)),'TC-DR18h of sixteen looks the six the first round left out are all in the second',{gone,second:at[1]});}
  // ── i: the two stores
  if(PART('i')){const T=[[null,'{"n":0,"ord":[],"back":[],"seen":{}}'],['x','{"n":0,"ord":[],"back":[],"seen":{}}'],[{n:-3,ord:'a',back:{a:1},seen:[1]},'{"n":0,"ord":[],"back":[],"seen":{}}'],[{n:4,ord:['1100',7],back:['r1',null],seen:{r1:3,r2:'x'}},'{"n":4,"ord":["1100"],"back":["r1"],"seen":{"r1":3}}']],bad=T.map(([v,w])=>[JSON.stringify(E.lookTidy(v)),w]).filter(([a,b])=>a!==b);
   L.say(T.length===4&&!bad.length,'TC-DR18i what a round leaves behind is read piece by piece: a wrong value is nothing, and what is good beside it stays',bad);
   const G={},was=global.localStorage;global.localStorage={getItem:k=>k in G?G[k]:null,setItem:(k,v)=>{G[k]=String(v);}};try{
     E.lookOwnSave({a:[[7,0,1,'g5f7']],b:[],c:[[9,1,0,'e2e4']]},['b','a']);const o=JSON.stringify(E.lookOwnLoad());G[E.LOOK_G]=JSON.stringify({v:E.LOOK_V+1,g:{a:[[7,0,1,'g5f7']]}});const later=JSON.stringify(E.lookOwnLoad());G[E.LOOK_G]='{"v":'+E.LOOK_V+',"g":{"a":[[7,0,1,"g5f7"],["x"]],"b":5}}';const mixed=JSON.stringify(E.lookOwnLoad());G[E.LOOK_G]='not a value';const none=JSON.stringify(E.lookOwnLoad());
     L.say(o==='{"b":[],"a":[[7,0,1,"g5f7"]]}'&&later==='{}'&&mixed==='{"a":[[7,0,1,"g5f7"]]}'&&none==='{}','TC-DR18i the looks found in his games are kept a game at a time; another version\'s are found again, and a broken row is no look',{o,later,mixed,none});
     const many={};for(let i=0;i<400;i++)many['k'+i]=[];E.lookOwnSave(many);L.say(Object.keys(E.lookOwnLoad()).length===E.LOOK_GAMES&&E.LOOK_GAMES===300,'TC-DR18i of 400 games the looks of the first 300 are kept',{n:Object.keys(E.lookOwnLoad()).length});}finally{if(was===undefined)delete global.localStorage;else global.localStorage=was;}}
 }
 // ════════ the screen ════════
 if(ONLY!=='node'){const GEOS=(process.env.CT_G608_GEOS||'kunal761,se,w375h667,w761h375,w810h1080').split(',').filter(Boolean);
  const Q=(y)=>y.ask+' '+y.q,READY=E.lookReady.map(x=>({x,y:E.lookRead(x)})).filter(z=>z.y).sort((a,b)=>(b.y.say.length-a.y.say.length)||(a.x.id<b.x.id?-1:1)),TEN=[];
  const take=(k,ok,n)=>{for(const z of READY){if(n<1)return;if(z.x.k!==k||!!z.x.ok!==ok||TEN.some(t=>Q(t.y)===Q(z.y)))continue;TEN.push(z);n--;}};   // the longest sentences of each sort, no question twice, so that the words on the screen name the look
  take('they',false,3);take('me',false,2);take('they',true,2);take('me',true,3);
  L.say(TEN.length===10&&TEN.filter(z=>z.x.ok).length===5,'TC-DR18q the round of the page lines: ten ready looks, five fine, each with a question of its own',TEN.map(z=>z.x.id+' '+Q(z.y)));
  const NOW=()=>{const sh=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const s=getComputedStyle(x);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<0.05)return false;}return true;},r1=v=>Math.round(v*10)/10,R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};},norm=t=>(t||'').replace(/\s+/g,' ').trim(),q=s=>[...document.querySelectorAll('[data-ct="'+s+'"]')].filter(sh).pop()||null;
   const G=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&sh(d)&&d.getBoundingClientRect().width>40).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0],g=G&&G.getBoundingClientRect(),SQ=G?g.width/8:0,flip=!!G&&/h/.test((G.children[56]||{}).innerText||''),name=(x,y)=>{const c=Math.floor((x-g.left)/SQ),r=Math.floor((y-g.top)/SQ);return c<0||c>7||r<0||r>7?'off':'abcdefgh'[flip?7-c:c]+(flip?r+1:8-r);};
   const clear=c=>!c||c==='transparent'||/, 0\)$/.test(c),marks=!G?[]:[...G.children].slice(0,64).map((e,i)=>[...e.children].some(d=>{const s=getComputedStyle(d),z=d.getBoundingClientRect();return s.position==='absolute'&&z.width>SQ-1&&z.height>SQ-1&&!clear(s.backgroundColor)&&!d.querySelector('img,svg');})?i:-1).filter(i=>i>=0).map(i=>name(g.left+((i%8)+0.5)*SQ,g.top+(Math.floor(i/8)+0.5)*SQ)).sort();
   const probe=(c)=>{const d=document.createElement('i');d.style.color=c;(document.querySelector('[data-ct="pz-top"]')||document.body).appendChild(d);const v=getComputedStyle(d).color;d.remove();return v;};
   const arrows=!G?[]:[...document.querySelectorAll('svg line')].filter(l=>{const s=l.ownerSVGElement.getBoundingClientRect();return sh(l.ownerSVGElement)&&Math.abs(s.left-g.left)<3&&Math.abs(s.width-g.width)<8;}).map(l=>{const s=l.ownerSVGElement.getBoundingClientRect(),p=l.parentElement.querySelector('polygon'),t=p?p.getAttribute('points').trim().split(/[ ,]+/).map(Number):[0,0];return {from:name(s.left+ +l.getAttribute('x1'),s.top+ +l.getAttribute('y1')),to:name(s.left+t[0],s.top+t[1]),c:getComputedStyle(l).stroke};});
   const bub=q('pz-msg'),head=bub&&bub.querySelector('[data-ct="pz-msg-head"]'),txt=q('pz-msg-text'),row=q('drill-row'),cnt=q('drill-count-row'),words=[];for(const box of [bub,row,cnt,q('pz-toprow')]){if(!box)continue;const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const p=n.parentElement;if(!/\S/.test(n.data)||!sh(p))continue;const a=document.createRange();a.selectNodeContents(n);const z=a.getBoundingClientRect(),c=getComputedStyle(p),B=box.getBoundingClientRect();
     words.push({x:norm(n.data),fs:parseFloat(c.fontSize),out:z.left<B.left-0.5||z.right>B.right+0.5||z.right>innerWidth+0.5||z.bottom>innerHeight+0.5,cut:(c.overflowX!=='visible'||c.textOverflow==='ellipsis')&&p.scrollWidth>p.clientWidth+1});}}
   const flat=e=>[...e.childNodes].map(n=>n.nodeType===3?n.data:n.nodeType!==1?'':/^inline/.test(getComputedStyle(n).display)?flat(n):' '+flat(n)+' ').join(''),all=txt?norm(flat(txt)):'',h=head?norm(flat(head)):'';   // the two lines of the question are two blocks
   return {title:norm((q('top-title')||{}).textContent),back:(q('pz-back')||{getAttribute(){return null;}}).getAttribute('aria-label'),head:h,text:head&&txt.contains(head)?norm(all.slice(h.length)):all,hid:txt?txt.scrollHeight-txt.clientHeight:null,bub:R(bub),btn:row?[...row.querySelectorAll('button')].filter(sh).map(e=>{const s=getComputedStyle(e);return {t:norm(e.innerText),ct:e.getAttribute('data-ct'),r:R(e),look:s.backgroundColor+' '+s.backgroundImage+' '+s.color+' '+s.borderTopColor+' '+s.fontWeight+' '+s.fontSize,cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1};}):[],
    count:norm((cnt||{}).textContent),cnt:R(cnt),board:G?[g.left,g.top,g.width].map(v=>Math.round(v*2)/2).join(' '):null,bw:G?r1(g.width):0,marks,arrows,ink:{his:probe('#5bd16a'),their:probe('#e0404c'),want:probe('var(--ac)')},words,bad:words.filter(w=>w.fs<12||w.out||w.cut),vw:innerWidth,vh:innerHeight,door:R(q('twice-door')),doorTxt:norm((q('twice-door')||{}).textContent),work:localStorage.getItem('ct_look'),daily:localStorage.getItem('ct_daily3'),id:(()=>{try{const X=window.__ctLook.read();return X.run.cards[X.at].id;}catch(e){return null;}})()};};
  // which look is up: the one whose question the bubble asks. Two looks can ask the same words ('White just played knight to c3.'): then the app's own name for it says which of the two; nothing else is taken from the app
  const who=(m,A)=>{const c=A.filter(t=>t.y&&Q(t.y)===m.text);return c.length>1?c.find(t=>t.x.id===m.id)||null:c[0]||null;};
  let b=null;const read=()=>b.page.evaluate(NOW),J=(t)=>{try{return JSON.parse(t||'null');}catch(e){return null;}},puz=(m)=>{const d=J(m.daily);return d&&d.puz||0;},same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const plain={ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1'};
  const launch=async(g,nm,store)=>{b=await L.launch(L.geoOpts({geo:g,name:'g608-'+nm+'-'+g,store:{...plain,...store}}));await b.open();await b.tile('Puzzles');await b.page.locator('[data-ct="twice-door"]').waitFor({state:'visible',timeout:15000}).catch(()=>{});await b.settle(500);return read();};
  const enter=async()=>{await b.page.locator('[data-ct="twice-door"]').scrollIntoViewIfNeeded().catch(()=>{});await b.tapCt('twice-door',300);await b.page.locator('[data-ct="twice-q"]').waitFor({state:'visible',timeout:15000}).catch(()=>{});await b.settle(700);return read();};
  const mvOf=(u)=>[u.slice(0,2),u.slice(2,4)],sq2=(m)=>[E.rc2sq(m.fr,m.fc),E.rc2sq(m.tr,m.tc)],close=async(tag)=>{L.say(b.errs.length===0,'TC-DR18w '+tag+': zero app errors',b.errs.slice(0,3));await b.close();b=null;};
  // one question answered; how: 'right', 'wrong', or for a slip he is to use 'try' (a wrong move first) and 'show' (Show me). Answers what was read before and after
  const answer=async(z,how)=>{const good=E.LOOK_BTN[z.y.k].find(x=>x[0]===(z.x.ok?1:0))[1],other=E.LOOK_BTN[z.y.k].find(x=>x[0]!==(z.x.ok?1:0))[1],tap=async(t,ms)=>{const e=(await read()).btn.find(x=>x.t===t);if(!e)throw new Error('no button '+t);await b.tapCt(e.ct,ms||450);};await tap(how==='wrong'?other:good);const o={first:await read()};
    if(z.y.sol.length&&how!=='wrong'){if(how==='try'){const g=z.y.pos,w=E.getLegal(g).filter(m=>!m.promo&&uci(m)!==z.x.r).map(m=>({m,w:E.wrongWhy(g,m,{sol:z.y.sol,reply:[]})})).find(x=>x.w);if(!w)throw new Error('no wrong move with a reason on '+z.x.id);await b.move(...mvOf(uci(w.m)),500);o.tried=E.toSAN(g,w.m,E.applyMove(g.board,w.m))+' '+w.w.text;o.after=await read();}
      if(how==='show')await tap('Show me');else await b.move(...mvOf(z.x.r),700);}
    o.done=await read();return o;};
  try{
  if(PART('p'))for(const g of GEOS){const m0=await launch(g,'round',{ct_look:{n:3,ord:[],back:TEN.map(z=>z.x.id),seen:{}}});await b.shot('557-dr18-door-'+g);
   L.say(!!m0.door&&m0.door.h>=43.5&&m0.door.l>=-0.5&&m0.door.r<=m0.vw+0.5&&/^\S* ?Look twice/.test(m0.doorTxt)&&puz(m0)===0,'TC-DR18p '+g+' the door on the Puzzles page, '+(m0.door?m0.door.w+' by '+m0.door.h:'not there')+': "'+m0.doorTxt+'"',m0.door);
   let m=await enter();await b.shot('557-dr18-ask-'+g);const B0=m.board,full=m.vw>m.vh?m.vh*0.8:Math.min(m.vw-8,m.vh);L.say(m.title==='Look twice'&&/Puzzles/.test(m.back||'')&&m.bw>=full-(m.vw>700&&m.vh>m.vw?60:0),'TC-DR18q '+g+' a tap leads to the drill\'s screen: "'+m.title+'", Back says "'+m.back+'", and the board is '+m.bw+' wide on '+m.vw+' by '+m.vh,{board:m.board});
   const boards=new Set([B0]),asked=[],shape=[],said=[],count=[],plan={};let right=0,seen=new Set();
   for(let i=0;i<10;i++){const z=who(m,TEN);if(!z){asked.push(['not one of the ten',m.text]);break;}seen.add(z.x.id);const y=z.y,want=y.k==='they'?{marks:sq2(y.last).sort(),arrows:[]}:{marks:[],arrows:[{from:sq2(y.arrow)[0],to:sq2(y.arrow)[1],c:m.ink.want}]};
     const king=inCheck(y.pos)?kingOf(y.pos,y.pos.turn):null;   // a king in check has a mark of his own
     if(!same(m.marks.filter(q=>q!==king||want.marks.includes(q)),want.marks)||!same(m.arrows,want.arrows)||m.head||m.hid>1||m.bad.length)asked.push([z.x.id,m.text,{marks:m.marks,arrows:m.arrows,want,hid:m.hid,bad:m.bad}]);
     if(!same(m.btn.map(x=>x.t),E.LOOK_BTN[y.k].map(x=>x[1]))||m.btn.some(x=>x.r.h<43.5||x.cut||x.r.b>m.vh+0.5)||m.btn.length!==2||m.btn[0].look!==m.btn[1].look||Math.abs(m.btn[0].r.w-m.btn[1].r.w)>1||Math.abs(m.btn[0].r.h-m.btn[1].r.h)>1)shape.push([z.x.id,m.btn]);
     if(m.count!==E.lookLine(i+1,10,0,0))count.push([i,m.count]);
     const sort=y.k+(z.x.ok?1:0);plan[sort]=(plan[sort]||0)+1;const how=sort==='they0'?['right','wrong','show'][plan[sort]-1]||'right':['right','wrong'][(plan[sort]-1)%2];
     const o=await answer(z,how),d=o.done,ok=how==='right';if(ok)right++;
     const head=how==='show'?'The move is '+y.use+'.':sort==='they0'&&ok?y.use[0].toUpperCase()+y.use.slice(1)+'. Right.':E.lookHead(z.x,ok),arrow=sort==='they0'&&ok?[]:[{from:sq2(y.why)[0],to:sq2(y.why)[1],c:y.why.his?d.ink.his:d.ink.their}];
     if(d.head!==head||d.text!==y.say||!same(d.arrows,arrow)||d.hid>1||d.bad.length||d.btn.length!==1||d.btn[0].t!=='Next'||d.btn[0].r.h<43.5)said.push([z.x.id,how,{head:d.head,want:head},{text:d.text,say:y.say},{arrows:d.arrows,arrow},{hid:d.hid,bad:d.bad,btn:d.btn}]);
     if(sort==='they0'&&how!=='wrong'&&(o.first.head!==E.lookHead(z.x,true)||o.first.text!=='Now play the move that makes use of it.'||o.first.arrows.length||o.first.btn.map(x=>x.t).join()!=='Show me'||o.first.btn[0].r.h<43.5))said.push([z.x.id,'before his move',{head:o.first.head,text:o.first.text,btn:o.first.btn}]);
     if(d.count!==E.lookLine(i+1,10,i+1,right))count.push([i,'after',d.count]);boards.add(m.board);boards.add(o.first.board);boards.add(d.board);if(i<4)await b.shot('557-dr18-answer-'+sort+'-'+how+'-'+g);
     await b.tapCt('twice-next',500);m=await read();}
   L.say(seen.size===10&&!asked.length,'TC-DR18q '+g+' all ten questions stand whole in the white bubble; the other side\'s move is marked on its two squares, his own is an arrow from square to square',asked.slice(0,3));
   L.say(seen.size===10&&!shape.length,'TC-DR18q '+g+' under every question two buttons of one size and one color, 44 or taller, none cut',shape.slice(0,2));
   L.say(seen.size===10&&Object.keys(plan).length===4&&!said.length,'TC-DR18r '+g+' each of the four sorts answered right and wrong: the first line, the sentence, its arrow (his green, theirs red), and one button, Next',said.slice(0,3));
   L.say(seen.size===10&&!count.length,'TC-DR18r '+g+' the line under the buttons says which look it is, and after the answer how many were right so far',count.slice(0,4));
   L.say(seen.size===10&&boards.size===1,'TC-DR18t '+g+' the board stood in one place through the whole round: '+[...boards].join(' / '),[...boards]);
   await b.shot('557-dr18-end-'+g);const missed=10-right,W=J(m.work)||{};
   L.say(m.head===right+' of 10 right.'&&m.text==='The '+missed+' you missed are in the next round.'&&m.btn.map(x=>x.t).join('|')==='Next round|Back to Puzzles'&&m.btn.every(x=>x.r.h>=43.5&&!x.cut)&&!m.bad.length&&(W.back||[]).length===missed&&puz(m)===1,'TC-DR18u '+g+' the end: "'+m.head+' '+m.text+'", and the round counts as one of the day\'s puzzles ('+puz(m)+')',{head:m.head,text:m.text,btn:m.btn,back:W.back,puz:puz(m),bad:m.bad});
   if(g===GEOS[0]&&(W.back||[]).length){const was=(W.ord||[]).slice(-1)[0];await b.tapCt('twice-again',900);const W2=J((await read()).work)||{},now=(W2.ord||[]).slice(-1)[0],q=[];let n=await read();for(let i=0;i<10;i++){const z=who(n,READY);q.push(z?z.x.id:null);if(!z)break;await answer(z,'wrong');await b.tapCt('twice-next',450);n=await read();}
     L.say(q.length===10&&W.back.every(id=>q.includes(id))&&!!now&&now!==was,'TC-DR18u '+g+' in the next round are all '+W.back.length+' he missed, and its order of answers is another ('+was+', then '+now+')',{back:W.back,q});
     await b.tapCt('twice-back',800);const p=await read();L.say(!!p.door&&!p.title.includes('Look twice')&&puz(p)===2,'TC-DR18u '+g+' "Back to Puzzles" leads to the page with the door, and the second round counts too',{title:p.title,puz:puz(p)});}
   await close('the round at '+g);}
  // a wrong move before the right one, and the one that was shown, are missed
  if(PART('s')){const S1=TEN.filter(z=>z.x.k==='they'&&!z.x.ok);await launch('kunal761','try',{ct_look:{n:3,ord:[],back:TEN.map(z=>z.x.id),seen:{}}});let m=await enter(),done=0;for(let i=0;i<10&&done<1;i++){const z=who(m,TEN);if(!z)break;if(!S1.includes(z)){await answer(z,'right');await b.tapCt('twice-next',450);m=await read();continue;}
     const o=await answer(z,'try');done++;await b.shot('557-dr18-try-kunal761');const said=(o.after.head+' '+o.after.text).trim(),W=J(o.done.work)||{};
     L.say(said==='\u2717 '+o.tried+'. Try again.'&&same(o.after.board,m.board)&&o.after.btn.map(x=>x.t).join()==='Show me','TC-DR18s after a right "Yes, a slip" a wrong move goes back with its reason: "'+said+'"',{said,want:o.tried});
     L.say(o.done.head===z.y.use[0].toUpperCase()+z.y.use.slice(1)+'. Right.'&&o.done.text===z.y.say&&(W.back||[]).includes(z.x.id)&&o.done.count===E.lookLine(i+1,10,i+1,i),'TC-DR18s and the right one after it is right, with the sentence; but the look is missed and comes back: "'+o.done.head+' '+o.done.text+'", "'+o.done.count+'"',{back:W.back,count:o.done.count});}
   L.say(done===1,'TC-DR18s a slip of the other side came up in the round',{done});await close('a wrong move');}
  // looks out of his own reviewed games: made-up games, made-up numbers (part a's), and the review is in the store. Then the same with nothing but the ready ones and no connection
  if(PART('v')){const MV=['e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 g6 Nxf7 Qe7 Nxh8 Bg7 Nc3 Bxh8 d3 d6 O-O Bg4','e4 e5 Nf3 Nc6 Bb5 a6 Nc3 axb5 Nxb5 d6 d4 Bg4 O-O Nf6 h3 Bh5','e4 e5 Nf3 d6 Bc4 h6 Nxe5 dxe5 Qf3 Nf6 d3 Bc5 O-O O-O','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O'],SLIP={0:[7,'g5f7'],1:[6,'a6b5'],2:[6,'d6e5']},games=[],stats={},cache={},own=[];
   MV.forEach((t,i)=>{const side=i===0||i===3?'w':'b',sq=t.split(' '),R=E.loadSANs(sq);if(R.plies.length!==sq.length)throw new Error('does not read: '+t);const me='example_player',op='sam_rivers',w=side==='w'?me:op,bl=side==='w'?op:me,at=Date.UTC(2026,10,1+i),pgn='[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+bl+'"]\n[Result "1-0"]\n\n'+sq.map((m,k)=>(k%2?'':(k/2+1)+'. ')+m).join(' ')+' 1-0';
     const g={src:'cc',acct:me,pgn,white:w,black:bl,wr:'win',tc:'rapid',date:at};games.push(g);stats['cc:'+at+':'+w+':'+bl]={bril:0,great:0,inacc:0,mist:0,blun:1};const n=R.positions.length,e={evW:Array(n).fill(20),ev2W:Array(n).fill(20),bU:R.positions.map(p=>{const l=E.getLegal(p)[0];return l?uci(l):null;}),aU:Array(n).fill(null),pvU:Array(n).fill(null),thU:{},det:1,at};
     if(SLIP[i]){const [k,r]=SLIP[i],s=k%2?1:-1;for(let j=k+1;j<n;j++)e.evW[j]=s*330;e.ev2W[k+1]=20;e.bU[k+1]=r;}cache[E.evalCacheKeyOf(R.plies,'')]=e;E.lookScan(R,e,side).forEach(x=>own.push({x:{id:'cc:'+at+':'+w+':'+bl+'#'+x.i,k:x.k,ok:x.ok,r:x.r},g:i,y:E.lookRead({id:'o',k:x.k,ok:x.ok,fen:four(R.positions[x.i]),mv:uci(R.plies[x.i].move),r:x.r})}));});
   const nSlip=own.filter(z=>!z.x.ok).length;L.say(own.length>=6&&nSlip>=2&&own.every(x=>x.y),'TC-DR18v five made-up reviewed games hold '+own.length+' looks, '+nSlip+' of them slips',own.map(x=>[x.g,x.y&&Q(x.y)]));
   await launch('kunal761','own',{ct_accts:['cc:example_player'],ct_ccuser:'example_player',ct_acctgames:{'cc:example_player':games},ct_gamestats:stats,ct_evalcache:cache});let m=await enter();const q=[];for(let i=0;i<10;i++){const z=who(m,own.concat(READY));if(!z){q.push(null);break;}q.push(z.g===undefined?'ready':'own');await answer(z,'wrong');await b.tapCt('twice-next',450);m=await read();}
   const n=q.filter(x=>x==='own').length;L.say(q.length===10&&!q.includes(null)&&own.length===9&&n===8,'TC-DR18v a player with reviewed games is asked about them in his first round: '+n+' of the ten looks are from his own games, as many as the rules allow (his nine less the third of one game), the rest are ready ones',q);await close('his own games');
   await launch('kunal761','offline',{});await b.ctx.setOffline(true);m=await enter();const q2=[];for(let i=0;i<10;i++){const z=who(m,READY);if(!z){q2.push(m.text);break;}q2.push(z.x.id);await answer(z,'wrong');await b.tapCt('twice-next',450);m=await read();}
   L.say(q2.length===10&&new Set(q2).size>=8&&/^0 of 10 right\.$/.test(m.head)&&m.text==='The 10 you missed are in the next round.','TC-DR18v with no game and no connection a whole round comes from the ready ones: "'+m.head+' '+m.text+'"',q2);await b.ctx.setOffline(false);await close('no connection');}
  }catch(e){L.say(false,'TC-DR18q could not be read to its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220));if(b)await b.close().catch(()=>{});b=null;}
 }
},'608-look-twice-ten-quick-looks');
