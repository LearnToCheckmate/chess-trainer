'use strict';
// GEOMETRY [batch 17 B4, QA9]: his phone (kunal761) and the narrowest and shortest named screen (se, 320x568), where a sentence with a second move in it is longest against its box.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in node, every slip (Inaccuracy, Mistake, Blunder, Miss) of the audit's four games as the app reviews them (gates/drive/audit-games.js) and of the first 20 of his 40 recorded
//   games with their recorded engine facts (gates/fixtures/kunal; the other 20 once when it was built, and in gate 318); on screen, the audit's g3-club-a opened from its recorded review, 18.Qd5 and 26...Nh6 read on the move's own line.
//   NEVER VISITS: a review graded by the built-in engine (no engine line: the ladder then reads the board alone, gate 307), the mistakes drill's card (gates 51, 52, 403), a slip with
//   no board reason (the fallback, gate 133), Coach's take (gate 444).
// THE ENGINE BRANCH: none is searched; the engine's numbers of both sets are recorded and the source or bundle under test grades and words the review from them.
// gates/regress/443-a-blunder-sentence-names-what-is-lost-first.js - RV51. TC-RV51a..j.
//
// WHY [batch 18, jobs/a-blunder-sentence-names-what-is-lost-first-2026-12-23; Kunal picked it on Wed 23 Dec 2026 from the app audit of 22 Dec, finding A8-05]: 18.Qd5 puts the queen
// where a knight takes it, the score goes from +4.0 to -4.4, and the review read only "White's bishop could take Black's pawn: 18.Bxg5." The same at 3.Qxa5 (the rook takes the
// queen), 6.Qxd7+ (three pieces can), 26...Nh6 (a knight left for nothing) and 11.Qb3 (a queen and a knight walked into a pawn fork). What the better move would have taken stood above
// every reading of the move itself. Now the piece lost is said first, only where it really can be taken for less than it costs and the engine's line takes it, and the better move is the
// second sentence.
//
// NOT THE SAME OBJECT TWICE (CLAUDE.md): the walk judges each sentence with THIS FILE'S OWN reading - its own count of an exchange (swap), its own replay of the recorded engine line -
// and never with seeSq, rtLefts, rtTakenOn, rtLostQ or the ladder's own checks. The audit's moves are pinned to their EXACT sentences.
// CONTROL-RECORD: bcf0156f 2026-12-24 total=20 red=1 scope=env:CT_G443_NODE_ONLY=1,CT_G443_GAMES=4 how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/a-blunder-sentence-names-what-is-lost-first-2026-12-23.json, break a-piece-is-called-lost-that-is-not: the piece is named without asking what the exchange costs or whether the engine's line takes it: 32.Rxf2, a rook for a rook, reads 'White’s rook takes a rook but can be taken straight back' - red: TC-RV51d; the code as it stands 20 of 20 in the same scope
// CONTROL-RECORD: 5ec97794 2026-12-24 total=24 red=2 scope=env:CT_G443_NODE_ONLY=1 how=#557 B36 (batch 18), after the final reading of the tests, in Node, no browser: gates/pairs/jobs/a-blunder-sentence-names-what-is-lost-first-2026-12-23.json, break a-trade-is-counted-as-a-win: what a line wins is named without what its side gives for it (16...bxa4, 'which wins a knight and two pawns' where a pawn is won) - red: TC-RV51j, 7 of the 20 Misses that open with what they missed, and TC-RV51i, one sentence of 31; the code as it stands 24 of 24 in the same scope
const L=require('../lib');
const E=require('../engine-extract.js');
const RV=require('../drive/review');
const AG=require('../drive/audit-games');
const T=require('../explain-truth.js');
console.log('443-a-blunder-sentence-names-what-is-lost-first: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines); bundle '+(process.env.CT_APP||'app.js')+' (screen lines)');
const V={p:1,n:3,b:3,r:5,q:9,k:100},NM={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q',king:'k'};
const rc=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];
// ── this gate's own count: what the side to move wins by taking on a square and taking again, each side free to stop (the pieces' worth, the king never given) ─────────────
function swap(g,r,c){const t=g.board[r][c];if(!t)return 0;const caps=E.getLegal(g).filter(m=>m.tr===r&&m.tc===c);if(!caps.length)return 0;
  let m=caps[0];for(const x of caps)if(V[g.board[x.fr][x.fc].t]<V[g.board[m.fr][m.fc].t])m=x;
  return Math.max(0,V[t.t]-swap(E.makeMove(g,m),r,c));}
// the engine line played from g: what the side to move nets by the end of its last capture run inside `max` moves, and the squares its captures land on with the piece still standing there
function played(g,ucis){let cur=g,net=0;const me=g.turn,took=[],left=new Set();const at=[];
  for(let k=0;k<(ucis||[]).length;k++){const m=E.uciToMove(cur,ucis[k]);if(!m)break;const x=cur.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null);
    if(x){net+=(cur.turn===me?1:-1)*V[x.t];if(cur.turn===me&&!left.has(m.tr*8+m.tc))took.push(m.tr*8+m.tc);}if(m.promo)net+=(cur.turn===me?1:-1)*(V[m.promo]-1);
    if(cur.turn!==me)left.add(m.fr*8+m.fc);at.push({k,net,cap:!!x});cur=E.makeMove(cur,m);}
  return {took,at};}
// what a move lost along the line, counted to where the line settles: two quiet moves in a row after the reply and its answer
// and what the whole line nets from g; where the recorded line stops on a capture, with what the side to move then wins by taking back
function endNet(g,ucis){let cur=g,net=0,end=0;for(const u of ucis||[]){const m=E.uciToMove(cur,u);if(!m)break;const x=cur.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null),s=cur.turn===g.turn?1:-1;net+=s*((x?V[x.t]:0)+(m.promo?V[m.promo]-1:0));cur=E.makeMove(cur,m);end=x?s*swap(cur,m.tr,m.tc):0;}return net-end;}
function lostBy(p,gain){let last=0,net=0;for(const s of p.at){if(s.cap){last=s.k;net=s.net;}else if(s.k-last>=2)break;}return net-gain;}
// ── the audit's slips, each to the letter: what is lost first, then the better move ─────────────────────────────────────────────────────────────────────────────────────────
const PINS=[
  ['TC-RV51a','g3-club-a','18.Qd5','White’s blunder. White’s queen on d5 can be taken by the knight: ...Nxd5. 18.Bxg5 was better: it takes Black’s pawn.',null],
  ['TC-RV51a','g3-club-a','18.Qd5','A blunder. Your queen on d5 can be taken by the knight: ...Nxd5. 18.Bxg5 was better: it takes their pawn.','w'],
  ['TC-RV51a','g3-club-a','18.Qd5','Your opponent’s blunder. Their queen on d5 can be taken by the knight: ...Nxd5. Better for them was 18.Bxg5: it takes your pawn.','b'],
  ['TC-RV51b','g3-club-a','26...Nh6','Black’s blunder. Black’s knight on h6 can be taken for nothing: 27.Bxh6. 26...cxb4 was better: it takes White’s pawn.',null],
  ['TC-RV51b','g4-club-b','11.Qb3','White’s blunder. Black plays ...c4, attacking White’s queen on b3 and knight on d3 at once. 11.Nxc5 was better: it takes Black’s pawn.',null],
  ['TC-RV51b','g7-stalemate','3.Qxa5','White’s blunder. White’s queen takes a pawn but can be taken straight back: ...Rxa5. 3.Bxa6 was better: it takes Black’s rook.',null],
  ['TC-RV51b','g3-club-a','15.Qa4','White’s mistake. White’s queen on a4 can be taken for nothing: ...Rxa4. 15.Re1 was better.',null],   // the audit's own example of the right words; RV81: 'steadier' is kept for a slip under a pawn and a half
  ['TC-RV51b','g3-club-a','12...Ra8','Black’s mistake. White wins a pawn: 13.Nxd4. 12...c5 was the steadier move.',null],   // it read 'White plays the knight move 13.Nxd4, threatening 14.Nxc6, which wins Black's pawn'
  ['TC-RV51c','g4-club-b','13.Nd1','White’s blunder. White’s bishop could take Black’s pawn: 13.Bxd3.',null],   // (must still) nothing of White's is lost by it: what it missed leads, and no piece is called lost
  ['TC-RV51c','g3-club-a','25...Ng8','Black’s mistake. Black’s knight could take White’s pawn: 25...Nxd5.',null],   // (must still) the same
  ['TC-RV51c','g3-club-a','15...g5','Black’s blunder. Black’s rook could take White’s queen: 15...Rxa4.',null],   // (must still) the queen it missed is worth more than the pawn and the exchange it lost
  ['TC-RV51c','g7-stalemate','8...Qh7','Black’s small slip. White plays 9.Qxc8, taking Black’s bishop and threatening mate: 10.Bc4 with check, Kg6 11.g4 hxg4 12.Qxg4 mate.',null],   // (must still) a mate threatened is said first; RE-KEYED [batch 18 RV81]: with the bishop that move takes, and without 'the queen move', which makes the room for it
  ['TC-RV51b','g7-stalemate','6.Qxd7+','White’s blunder. White’s queen takes a pawn but can be taken straight back: ...Bxd7. 6.Qxb8 was better: it takes Black’s knight.',null],
];
// this gate's own count of a quoted run: its moves played from the position after the slip, the pieces each side takes (the slip's own capture among them), like for like crossed out
const bag=(t)=>{const o=[];for(const part of t.split(/, | and /)){const m=/^(?:(a|two|three) )?(?:(?:White|Black)’s )?(pawn|knight|bishop|rook|queen)s?$/.exec(part.trim());if(!m)return null;for(let i=0;i<({a:1,two:2,three:3}[m[1]||'a']);i++)o.push(NM[m[2]]);}return o.sort().join('');};
function cross(got,gave){for(const same of [(a,b)=>a===b,(a,b)=>'bn'.includes(a)&&'bn'.includes(b)])for(let i=got.length-1;i>=0;i--){const j=gave.findIndex(t=>same(t,got[i]));if(j>=0){gave.splice(j,1);got.splice(i,1);}}}
function runWins(r,txt){let cur=r.post;const M=r.pos.turn,got=[],gave=r.cap?[r.cap.t]:[];for(const w of txt.replace(/ with check,?/g,'').replace(/,/g,'').trim().split(/\s+/)){const san=w.replace(/^\d+\.|^\.\.\./,'');
    const m=E.getLegal(cur).find(z=>E.toSAN(cur,z,E.applyMove(cur.board,z)).replace(/[+#]$/,'')===san);if(!m)return {bad:san+' is not a move there'};const x=cur.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null);if(x)(cur.turn===M?gave:got).push(x.t);cur=E.makeMove(cur,m);}
  cross(got,gave);const w=(ts)=>ts.reduce((s,t)=>s+V[t],0);return {got:got.sort().join(''),gave:gave.sort().join(''),net:w(got)-w(gave)};}
// the engine line after a better move, replayed from the position before the slip: what its side has taken and given after each capture in it, like for like crossed out
function lineTakes(g,ucis){let cur=g;const got=[],gave=[],st=[];for(const u of ucis||[]){const m=E.uciToMove(cur,u);if(!m)break;const x=cur.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null);if(x){(cur.turn===g.turn?got:gave).push(x.t);const a=got.slice(),b=gave.slice();cross(a,b);st.push([a.sort().join(''),b.sort().join('')]);}cur=E.makeMove(cur,m);}return st;}
const LOST=/ (pawn|knight|bishop|rook|queen) (?:on ([a-h][1-8]) can be taken (?:for nothing(?: by the (\w+))?|by the (\w+))|takes a (pawn|knight|bishop|rook|queen) but can be taken straight back)(?:: (?:\d+\.|\.\.\.)?(\S+?)(?: with check)?)?\./;
const WON=/ (?:wins?|could win) ((?:White|Black)’s (?:pawn|knight|bishop|rook|queen)|(?:a|two|three) (?:pawn|knight|bishop|rook|queen)s?(?:(?:, | and | for )(?:a|two|three) (?:pawn|knight|bishop|rook|queen)s?)*|material): ((?:(?:\d+\.|\.\.\.)?[KQRBNa-hO][^\s.:]*(?: with check,?)? ?)+)\./;
const COULD=/^[^.]*\. \S+ (?:pawn|knight|bishop|rook|queen|king) could take /;
const CHANCE=/ missed \d+\.+\S+?(?: with check)?(?:, which wins |: it takes )/;   // RV81: a Miss opens with the move that was missed and what it wins ('White missed 10.Nxf5, which wins Black’s bishop.')
L.run(async()=>{
  // ── TC-RV51a, b: the audit's moves, each to the letter ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const RVS={};for(const id of AG.ids()){try{RVS[id]=AG.review(E,id);}catch(e){RVS[id]=null;L.note(id+': '+String(e.message||e).slice(0,160));}}
  L.say(AG.ids().length>=4&&Object.values(RVS).every(Boolean),'TC-RV51a PRECONDITION the audit\'s games are read and graded from their recorded reviews: '+Object.keys(RVS).map(k=>k+' '+(RVS[k]?RVS[k].plies.length:'none')).join(', '));
  const at=(id,g,nm0,want,uc)=>{const rv=RVS[g];let l='',lab='',i=-1;try{i=AG.ply(E,rv,nm0);lab=AG.label(E,rv,i);l=AG.line(E,rv,i,uc);}catch(e){l='THREW '+e.message;}
    L.say(i>=0&&l===want,id+' '+g+' '+nm0+' ('+lab+'): "'+l+'"'+(l===want?'':' - expected "'+want+'"'),l);};
  for(const [id,g,nm0,want,uc] of PINS)at(id,g,nm0,want,uc);
  // ── the walk: every slip of the audit's games and of his 40 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const rows=[];const SL=/^(Blunder|Mistake|Inaccuracy|Miss)$/;
  const add=(src,rv,i,label,text)=>{const F=rv.analysis[i].fx;if(!F)return;const pos=rv.positions[i],m=rv.plies[i].move;rows.push({src,nm:AG.name(E,rv,i),label,pos,post:rv.positions[i+1],m,ucis:F.after.line.ucis,bestUcis:F.best.line.ucis||[],best:rv.analysis[i].bestMove,line:text.line||'',more:text.more||'',
    cap:pos.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null),mate:!!F.after.mate||!!F.best.mate});};
  for(const id of Object.keys(RVS)){const rv=RVS[id];if(!rv)continue;for(let i=0;i<rv.plies.length;i++){const lb=AG.label(E,rv,i);if(SL.test(lb))add(id,rv,i,lb,AG.text(E,rv,i,null));}}
  const nAudit=rows.length;
  // the first 20 of his 40 games (a sentence takes a tenth of a second to build; gate 318 judges the slips of all 40 its own way). CT_G443_GAMES=n reads the first n, a-b a slice, and the
  // gate SAYS so (a probe; gates.sh never sets it)
  const PART=process.env.CT_G443_GAMES||'',FULL=PART==='';const [GA,GB]=FULL?[0,20]:/-/.test(PART)?PART.split('-').map(Number):[0,+PART];const floor=(n)=>FULL?n:0;if(!FULL)L.note('CT_G443_GAMES='+PART+': his games '+GA+' to '+GB+' only - a probe or a part, never the suite');
  {const {P,D,F}=T.load(),facts=F.facts;let g=0,seen=0;
   const fx=(p)=>facts[T.key(E.toFEN(p))]||null;const nullOf=(p)=>{const o=p.turn,m=o==='w'?'b':'w';if(E.isInCheck(p.board,o))return null;return E.toFEN({...p,turn:m,ep:null});};
   for(const url of Object.keys(D.games)){if(seen++<GA)continue;if(seen>GB)break;const G=D.games[url],R=E.loadSANs(E.parsePGN(P[G.gi])),e=G.entry,N=R.plies.length;if(!R.ok||e.evW.length<N+1)continue;g++;
     const A=[];const rv={analysis:A,plies:R.plies,positions:R.positions,plyBase:0,summary:{book:0},headers:{}};
     for(let i=0;i<N;i++){const drop=(R.positions[i].turn==='w'?1:-1)*(e.evW[i]-e.evW[i+1]);if(drop<25)continue;   // a move that keeps its evaluation within a quarter of a pawn is no slip: it is not graded here, which halves the walk
       A[i]=E.sfGradePly(R.positions[i],R.plies[i].move,e.evW[i],e.evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,false,E.gradeHist(R,e.evW,e.bU,i));const lb=A[i].cls.label;if(!SL.test(lb))continue;const a=fx(R.positions[i]),b=fx(R.positions[i+1]);if(!a||!b)continue;const M=R.positions[i].turn,O=M==='w'?'b':'w';
       const rep=E.uciToMove(R.positions[i+1],b.pv[0]);let thr=null;if(rep){const nf=nullOf(E.makeMove(R.positions[i+1],rep));thr=nf?facts[T.key(nf)]||null:null;}
       const S=E.factSheet(R.positions[i],R.plies[i].move,{pre:{pv:a.pv,cpW:T.cpW(a,M)},post:{pv:b.pv,cpW:T.cpW(b,O)},rep:rep?E.fxU(rep):null,thr:thr?{pv:thr.pv,cpW:T.cpW(thr,O)}:null});if(!S)continue;A[i].fx=S;
       const nx=rep?{bestMove:rep}:null;   // the reply the line starts with is the reply the sentence names, as in the app, where both come from one search
       const t=E.reviewText(A[i],{pos:R.positions[i],ply:R.plies[i],prev:AG.prevOf(E,rv,i),next:nx,nextPly:R.plies[i+1],nextPos:R.positions[i+1],moveNo:E.revNo(rv,i),label:lb,userColor:null,maxw:150})||{};
       add(url.split('/').pop(),rv,i,lb,t);}}
   L.say((!FULL||rows.length-nAudit>200)&&nAudit>20,'TC-RV51d DENOMINATOR '+nAudit+' slips of the audit\'s games and '+(rows.length-nAudit)+' of '+g+' of his games, each with its recorded engine line',{audit:nAudit,his:rows.length-nAudit});}
  if(process.env.CT_G443_DUMP)require('fs').writeFileSync(process.env.CT_G443_DUMP,rows.map(r=>r.src+' '+r.nm+' ['+r.label+'] '+E.toFEN(r.pos).split(' ').slice(0,2).join(' ')+' | '+r.ucis.slice(0,6).join(' ')+'\n    '+r.line+'  || '+r.more).join('\n')+'\n');   // every sentence judged, to be read
  // c. a piece named lost can be taken as the sentence says, at a profit counted here, and the recorded line takes it where it stands
  const says=[],bad=[];
  for(const r of rows){const q=LOST.exec(r.line);if(!q)continue;says.push(r);const why=[];const sq=q[2]?rc(q[2]):[r.m.tr,r.m.tc],p=r.post.board[sq[0]][sq[1]],M=r.pos.turn;
    if(!p||p.c!==M||p.t!==NM[q[1]])why.push('no '+q[1]+' of the mover there');
    else{const caps=E.getLegal(r.post).filter(m=>m.tr===sq[0]&&m.tc===sq[1]),by=q[3]||q[4];const gain=swap(r.post,sq[0],sq[1])-(q[5]?V[NM[q[5]]]:0);
      if(!caps.length)why.push('nothing can take it');if(by&&!caps.some(m=>r.post.board[m.fr][m.fc].t===NM[by]))why.push('no '+by+' can take it');
      if(q[5]&&(!r.cap||r.cap.t!==NM[q[5]]))why.push('the move took no '+q[5]);
      if(gain<1)why.push('taking it nets '+gain);if(/for nothing/.test(q[0])&&!caps.some(m=>!E.getLegal(E.makeMove(r.post,m)).some(z=>z.tr===sq[0]&&z.tc===sq[1])))why.push('every take is answered');
      if(q[6]&&!caps.some(m=>E.toSAN(r.post,m,E.applyMove(r.post.board,m)).replace(/[+#]$/,'')===q[6]))why.push(q[6]+' is not one of the takes');
      if(played(r.post,r.ucis).took.indexOf(sq[0]*8+sq[1])<0)why.push('the engine line does not take it');}
    if(why.length)bad.push({g:r.src,ply:r.nm,line:r.line,why});}
  L.say(says.length>floor(20)&&bad.length===0,'TC-RV51d every sentence that names a piece lost is true: it can be taken as said, at a profit by this gate\'s own count, and the engine\'s line takes it ('+bad.length+' of '+says.length+' are not)',bad.slice(0,6));
  // c2. what the engine's line is said to win is what its quoted moves win, by name (22.Qxf6 of one of his games: 'Black wins material: ...gxf6 23.Re2 exf5' was a queen swap and a bishop lost)
  const wl=rows.map(r=>({r,q:WON.exec(r.line)})).filter(x=>x.q),wbad=[],kinds={};
  for(const {r,q} of wl){const c=runWins(r,q[2]);const [a,b]=q[1].split(' for ');const k=q[1]==='material'?'material':b?'one for another':/’s /.test(q[1])?'one piece':'more than one';kinds[k]=(kinds[k]||0)+1;
    const ok=!c.bad&&c.net>=1&&(q[1]==='material'||(bag(a)===c.got&&(b?bag(b):'')===c.gave));if(!ok)wbad.push({g:r.src,ply:r.nm,line:r.line,counted:c});}
  L.say(wl.length>floor(10)&&wbad.length===0,'TC-RV51i every sentence that says what a line wins names what its quoted moves win, counted here with like for like crossed out ('+wbad.length+' of '+wl.length+' do not; '+Object.keys(kinds).map(k=>k+' '+kinds[k]).join(', ')+')',wbad.slice(0,6));
  {const r=rows.find(x=>x.src==='2497268203'&&x.nm==='22.Qxf6');const want='White’s blunder. Black wins White’s bishop: ...gxf6 23.Re2 exf5. 22.Qg3 was better.';   // RV81: it read 'was the steadier move' of a move worth four pawns
   if(r||FULL)L.say(!!r&&r.line===want,'TC-RV51i 22.Qxf6 of one of his games, a queen swap and a bishop lost: "'+(r&&r.line)+'"'+(r&&r.line===want?'':' - expected "'+want+'"'),r&&r.line);}
  // d. and it is said first wherever the engine's first reply takes a piece for less than it costs (a Mistake, a Blunder or a Miss with no mate in the engine's lines)
  const gotOf=(r)=>{const b=r.best,x=b&&(r.pos.board[b.tr][b.tc]);return Math.max(x?V[x.t]-swap(E.makeMove(r.pos,b),b.tr,b.tc):0,lostBy(played(r.pos,r.bestUcis),0));};   // what the better move wins: on its square, or along the engine's line after it
  // the one slip that need not: it missed more than it lost and says what it missed (his rule, TC-RV51f below): Black's three slips of g7-stalemate, a queen missed each time beside a rook or a bishop lost, 23 Dec 2026
  const miss=[],due=[];
  for(const r of rows){if(r.mate||r.label==='Inaccuracy')continue;const m=E.uciToMove(r.post,r.ucis[0]);if(!m)continue;const x=r.post.board[m.tr][m.tc];if(!x||V[x.t]<3)continue;
    const moved=m.tr===r.m.tr&&m.tc===r.m.tc,gain=swap(r.post,m.tr,m.tc)-(moved&&r.cap?V[r.cap.t]:0);if(gain<2)continue;
    const loss=lostBy(played(r.post,r.ucis),(r.cap?V[r.cap.t]:0)+(r.m.promo?V[r.m.promo]-1:0));if(loss<1)continue;
    due.push(r);if(!LOST.test(r.line)&&!WON.test(r.line)&&!((COULD.test(r.line)||CHANCE.test(r.line))&&loss<gotOf(r)))miss.push({g:r.src,ply:r.nm,line:r.line,lost:loss,reply:r.ucis[0]});}
  L.say(due.length>floor(20)&&miss.length===0,'TC-RV51e every slip whose piece the engine takes at once, at a profit of two or more, names what is lost - the piece, or what the engine\'s line wins - or the greater thing it missed ('+miss.length+' of '+due.length+' do not)',miss.slice(0,6));
  // e. 'could take' leads only where the move itself loses less than it missed. RE-KEYED [batch 18 RV81]: 7 such sentences are left of the 11 and more there were, since a Miss opens with 'missed' (CHANCE) now: all 7 are asked for, and those that moved are judged by TC-RV51j below
  const cl=rows.filter(r=>COULD.test(r.line)),wrong=[];
  for(const r of cl){const loss=lostBy(played(r.post,r.ucis),(r.cap?V[r.cap.t]:0));if(loss<1)continue;const got=gotOf(r);
    if(loss>=got)wrong.push({g:r.src,ply:r.nm,line:r.line,lost:loss,missed:got});}
  L.say(cl.length>floor(6)&&wrong.length===0,'TC-RV51f a capture missed leads the sentence only where the move itself lost less ('+wrong.length+' of '+cl.length+' lost as much or more)',wrong.slice(0,6));
  // e2. AND THE CAPTURES THAT ARE TOLD ANOTHER WAY NOW [#557 B36, 24 Dec 2026]. Since RV81 a Miss opens with the chance itself ('White missed 10.Nxf5, which wins Black's bishop.'), so TC-RV51f was left
  // with the few 'could take' of the other grades and nothing asked whether the new sentences are true. They are judged as those were: the move named is the engine's best, the piece it is said to
  // take stands there, what it is said to win is what its side holds after some capture of the engine's own line and it is still ahead at that line's end, and where the move itself lost as much or
  // more the loss is said under the board with it, not left behind the tap (two of the 20 are let off, 18.Qf5 of 830488823238 for one: its pawn on g4 falls after a quiet reply)
  const CH=/ missed (\d+)(\.(?:\.\.)?)([^\s:,.]+)( with check)?(?:, which wins ([^:.,]+)|: it takes (White|Black)\u2019s (pawn|knight|bishop|rook|queen))/;
  const chances=rows.map(r=>({r,q:CH.exec(r.line)})).filter(x=>x.q),cbad=[],nets=[],ck={takes:0,wins:0};let tied=0,quiet=0;
  for(const {r,q} of chances){const why=[],b=r.best;
    if(!b||E.toSAN(r.pos,b,E.applyMove(r.pos.board,b)).replace(/[+#]$/,'')!==q[3])why.push('the engine\'s best move is another');
    if(q[7]){ck.takes++;const x=b&&(r.pos.board[b.tr][b.tc]||(b.epCap?{t:'p',c:r.pos.turn==='w'?'b':'w'}:null));if(!x||x.t!==NM[q[7]]||(x.c==='w'?'White':'Black')!==q[6]||x.c===r.pos.turn)why.push('no '+q[7]+' of theirs stands there');}
    if(q[5]){ck.wins++;const st=lineTakes(r.pos,r.bestUcis),net=endNet(r.pos,r.bestUcis),[a,g]=q[5].split(' for ');nets.push(net);
      const named=q[5]==='material'||(a==='a piece'?st.some(z=>/^[nb]$/.test(z[0])&&!z[1]):st.some(z=>(z[0]===bag(a)||(/queen$/.test(a)&&/^p{0,2}q$/.test(z[0])))&&z[1]===(g?bag(g):'')));
      if(!named)why.push('no capture of the engine\'s line leaves it '+q[5]+' ('+st.map(z=>z.join('/')||'-').join(' ')+')');if(net<1)why.push('the engine\'s line ends '+net+' up');}
    const took=r.cap?V[r.cap.t]:0,loss=Math.min(lostBy(played(r.post,r.ucis),took),endNet(r.post,r.ucis)-took);if(!r.mate&&loss>=1&&loss>=gotOf(r)){   // lost where the line settles and at its end: a pawn that the same line wins back is no loss to name
      const m0=E.uciToMove(r.post,r.ucis[0]);if(loss<2&&!(m0&&r.post.board[m0.tr][m0.tc]))quiet++;   // one pawn that falls only after a quiet reply is not asked for: the app names a loss that comes so from two points on (RV81)
      else{tied++;if(!LOST.test(r.line)&&!WON.test(r.line))why.push('it lost '+loss+' itself, and that is not under the board');}}
    if(why.length)cbad.push({g:r.src,ply:r.nm,line:r.line,more:r.more,why});}
  L.say(chances.length>floor(15)/* 19 now, 20 before: a Miss that repeats the threat named for that move opens with it (RV81, the final read's point 7) */&&cbad.length===0,'TC-RV51j every Miss that opens with what it missed names the engine\'s best move and what it really takes or wins, and the loss with it where the move itself lost as much ('+cbad.length+' of '+chances.length+' do not; '+ck.takes+' take, '+ck.wins+' win, their lines ending '+nets.sort((x,y)=>x-y).join(' ')+' up, '+tied+' lost as much themselves, '+quiet+' one pawn after a quiet reply, which is not asked for)',cbad.slice(0,6));
  // at a tie the loss leads too (his pick: what is lost first). Both read 'could take' alone until gate 443's first whole run on the merged tree, 23 Dec 2026
  for(const [g,nm,want] of [['831531525853','8.Re1','White missed 8.Nxe5: it takes Black’s pawn. Black wins a pawn: ...O-O 9.Bxc6 bxc6 10.d4 exd4.'],   // RV81: a Miss opens with the chance, and what the move lost comes after it
    ['829457721626','17...Qf7','Black’s mistake. White could win a pawn: 18.Bb3 O-O-O 19.Nxe4 Nxe4 20.Rxe4. 17...Bxf5 was better: it takes White’s pawn.']]){const r=rows.find(x=>x.src===g&&x.nm===nm);
    if(r||FULL)L.say(!!r&&r.line===want,'TC-RV51f '+nm+' of one of his games, a pawn lost and a pawn missed: what is lost comes first: "'+(r&&r.line)+'"'+(r&&r.line===want?'':' - expected "'+want+'"'),r&&r.line);}
  // f. the better move comes after the loss, under the board or behind the tap. RE-KEYED [batch 18 B4, the lead's question on 12.Rxf5 of 831531525853]: a Miss opens with the chance itself, the move that was
  // missed (RV81, the second audit's B1-05; his grade says a chance was missed), and what the move lost comes after it: 'White missed 12.Bg5: it attacks Black's queen on d8. White's rook takes a bishop but
  // can be taken straight back: ...Rxf5.' Both are named, so nothing is left out; on every other grade the loss still leads
  const no2=says.filter(r=>{if(!r.best)return false;const s=E.toSAN(r.pos,r.best,E.applyMove(r.pos.board,r.best)).replace(/[+#]$/,'');const t=r.line+' '+r.more,q=LOST.exec(t);if(r.label==='Miss'&&/^\S+(?: \S+)? missed /.test(r.line)&&t.indexOf(s)>=0)return false;return t.indexOf(s,q.index+1)<0;}),inLine=says.filter(r=>/\b(?:was better|was the steadier move|Better for them was)\b/.test(r.line));
  L.say(says.length>floor(20)&&no2.length===0&&inLine.length*2>says.length,'TC-RV51g after the piece lost comes the better move, and on a Miss the chance stands before it ('+no2.length+' of '+says.length+' leave it out; '+inLine.length+' say it under the board, the others behind the tap)',no2.slice(0,4).map(r=>({g:r.src,ply:r.nm,line:r.line,more:r.more})));
  if(process.env.CT_G443_NODE_ONLY){L.note('443 NARROWED by CT_G443_NODE_ONLY: the node lines only - the screen lines at kunal761 and 320x568 did NOT run');return;}
  // ── THE SCREEN ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const read=(b)=>b.page.evaluate(()=>{const vis=(s)=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
    const w=vis('rev-why-txt');let fit=null;if(w){const r=w.getBoundingClientRect(),st=getComputedStyle(w);const ch=r.height,lc=w.style.webkitLineClamp,hh=w.style.height;w.style.webkitLineClamp='none';w.style.height='auto';const sh=w.getBoundingClientRect().height;w.style.webkitLineClamp=lc;w.style.height=hh;
      fit={ch:Math.round(ch*10)/10,sh:Math.round(sh*10)/10,l:Math.round(r.left),r:Math.round(r.right),vw:window.innerWidth,fs:parseFloat(st.fontSize)};}
    return {why:tx(w),move:tx(vis('rev-move-line')),fit};});
  RV.keepGradeOpen(true);
  for(const geo of (process.env.CT_G443_GEOS||'kunal761,se').split(',')){const G=geo+' ',id='g3-club-a',rv=RVS[id];
    const b=await L.launch(L.geoOpts({geo,store:{ct_pool:'3',ct_evalcache:AG.cache([id])},name:'g443-'+geo}));await b.open();let open=false,st=null;
    try{await RV.importPgn(b,AG.pgn(id),60000);await RV.startReview(b);open=true;st=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{path:r.engine.path,plies:r.plies.length}:null;});}catch(e){L.note(G+id+' '+String(e).slice(0,160));}
    L.say(open&&!!st&&st.path==='cache'&&!!rv&&st.plies===rv.plies.length,G+'TC-RV51h PRECONDITION '+id+' is open in Review from its recorded engine numbers (path '+(st&&st.path)+', '+(st&&st.plies)+' half moves)',st);
    if(open&&rv)for(const nm0 of ['18.Qd5','26...Nh6']){let r=null;const i=AG.ply(E,rv,nm0);try{await RV.goPly(b,i+1);await b.page.waitForTimeout(450);r=await read(b);}catch(e){L.note(G+nm0+' '+String(e).slice(0,160));}
      const want=PINS.find(p=>p[1]===id&&p[2]===nm0&&!p[4])[3];
      L.say(!!r&&(r.move||'').replace(/\s/g,'').indexOf(nm0.replace(/^\d+\.+/,''))>=0&&r.why===want,G+'TC-RV51h '+nm0+' ('+(r&&r.move)+') reads "'+(r&&r.why)+'"',r);
      L.say(!!r&&!!r.fit&&r.fit.sh<=r.fit.ch+0.5&&r.fit.l>=0&&r.fit.r<=r.fit.vw&&r.fit.fs>=12,G+'TC-RV51h '+nm0+': the whole sentence is in its box ('+(r&&r.fit?r.fit.sh+' in '+r.fit.ch+', '+r.fit.l+'..'+r.fit.r+' of '+r.fit.vw+', '+r.fit.fs+'px':'none')+')',r&&r.fit);
      if(process.env.CT_G443_SHOT&&nm0==='18.Qd5')await b.shot(process.env.CT_G443_SHOT+'-'+geo);}
    await b.close();}
});
