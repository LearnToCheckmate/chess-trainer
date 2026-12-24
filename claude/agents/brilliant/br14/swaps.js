'use strict';
// BR14 swaps.js - EVERY BRILLIANT THE TWO TRADE TESTS TAKE OUT, READ ON THE BOARD: what the move leaves, what taking it wins, what comes back, and
// whether the answer to the take is mate rather than material. Over his 42 reviewed games (the moves played and the ones missed), his other games in
// the 196 (the bench's Quick numbers), the 39 recorded games of gates/fixtures/kunal/, and the famous games. The gate is this tree's own, asked twice:
// with the tests and without them (ext.tradeTests false, the rule before).
// usage: BR11_DATA=<folder with pgns/ and reviews.json> node swaps.js
const fs=require('fs'),path=require('path');const B=require('../br8/lib8.js');const E=B.engine(null);const cl=(x)=>Math.max(-99,Math.min(99,x/100));
const CC=JSON.parse(fs.readFileSync(path.join(B.DATA,'reviews.json'),'utf8')).games;let n=0,mates=0;const count={};
console.log('# BR14 swaps.js | chess.jsx '+E.SOURCE_MD5+' (GRADE_VER '+E.GRADE_VER+')');
// the rule's verdict with and without the tests, from one move's numbers (Quick: no other Quick numbers to read)
const both=(positions,i,pl,n0)=>{const pos=positions[i],me=pos.turn,best=n0.b===B.uciOf(E,pl);const loss=best?0:Math.min(1500,Math.max(0,me==='w'?n0.bf-n0.af:n0.af-n0.bf)),nb=E.nextBestW(n0.bf,n0.w2,best);
  const f=(t)=>E.brilliantGate(pos,pl,loss,cl(n0.af),cl(n0.bf),nb==null?null:cl(nb),undefined,{lossWin:best?0:E.winDrop(n0.bf,n0.af,me),playedIsBest:best,positions,i,tradeTests:t});return [f(false),f(undefined)];};
const P={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen'};
function tell(set,name,pos,m,g0,g1){n++;count[set]=(count[set]||0)+1;const g2=E.makeMove(pos,m),rc=E.sq2rc(g0.gSq),cap=pos.board[m.tr][m.tc];const queen=!!(g1.take&&g1.take.trade);
  const t=E.brilTakeFree(g2,rc[0],rc[1],pos);const caps=E.getLegal(g2).filter(c=>c.tr===rc[0]&&c.tc===rc[1]);const san=(g,x)=>E.toSAN(g,x,E.applyMove(g.board,x));
  const ans=caps.map(c=>{const g3=E.makeMove(g2,c);const M=E.getLegal(g3).filter(y=>E.getStatus(E.makeMove(g3,y))==='checkmate').map(y=>san(g3,y));if(M.length)return san(g2,c)+' is answered by mate ('+M.join(' or ')+')';
    const w=E.getLegal(g3).filter(y=>g3.board[y.tr][y.tc]).map(y=>{const g4=E.makeMove(g3,y);return [san(g3,y),(E.SEEVAL[g3.board[y.tr][y.tc].t]||0)-E.seeSq(g4,y.tr,y.tc,g4.turn)];}).sort((a,b)=>b[1]-a[1])[0];return san(g2,c)+(w&&w[1]>0?' '+w[0]+' (+'+w[1]+')':'');});if(ans.some(a=>/mate/.test(a)))mates++;
  console.log('  '+name+': '+(queen?'THE QUEEN TEST, the queen put on '+g0.gSq+(cap?' takes a '+P[cap.t]:'')+'; with the captures there played out the mover is '+(g1.take.back>9?(g1.take.back-9)+' ahead':'level'):'the swap test, leaves the '+P[g0.gT]+' on '+g0.gSq+(cap?' and takes a '+P[cap.t]:'')+'; taking it wins '+t.won+', and '+t.back+' comes back'+(cap?' on top of the '+(E.SEEVAL[cap.t]||0)+' the move took':''))+' | '+(ans.join('; ')||'no legal capture'));}
// 1. the 42 reviewed games: played, then missed
{const G=B.games42(E).games;const H={};console.log('\n## HIS 42 REVIEWED GAMES, PLAYED (the app\'s own numbers)');
  for(const g of G){H[g.gid]=g;g.res.plies.forEach((p,i)=>{const [a,b]=both(g.res.positions,i,p.move,{bf:g.evW[i],af:g.evW[i+1],w2:g.ev2W[i],b:g.bU[i]});if(a.ok&&!b.ok)tell('played in the 42',g.gid+' '+B.no(i,g.res.positions[i].turn)+g.sans[i]+(g.res.positions[i].turn===g.uc?'':' (theirs)')+' v '+g.opp+' [chess.com '+g.cc[i]+']',g.res.positions[i],p.move,a,b);});}
  console.log('\n## THE SAME GAMES, HIS MISSED CHANCES (the drill\'s list before, ../br8/out/missed-42.json)');
  const MF=path.join(__dirname,'../br8/out/missed-42.json');if(!fs.existsSync(MF))console.log('  not read: the list is not kept in the public repository; ../br8/missed.js writes it (on chess.jsx before BR14, 7e437603, for the list this section was written on)');
  for(const x of fs.existsSync(MF)?JSON.parse(fs.readFileSync(MF,'utf8')).his:[]){const g=H[x.gid],pos=g.res.positions[x.i],m=E.uciToMove(pos,x.uci);if(E.missedBrilliant(pos,m,cl(g.evW[x.i]),cl(g.evW[x.i]),g.ev2W[x.i]==null?null:cl(g.ev2W[x.i]),undefined,{positions:g.res.positions,i:x.i}))continue;   // still a missed Brilliant
    const f=(t)=>E.brilliantGate(pos,m,0,1,1,null,3,{positions:g.res.positions,i:x.i,tradeTests:t});tell('missed in the 42',x.gid+' '+x.name+' > '+x.missed+' v '+x.opp+(x.mark?'':' (drill only)'),pos,m,f(false),f(undefined));}}
// 2. his other games in the 196, the bench's Quick numbers
{const K=JSON.parse(fs.readFileSync(path.join(B.W,'claude/agents/brilliant/555-step7-engine.json'),'utf8')).fens;console.log('\n## HIS OTHER GAMES OF THE 196, WITH NO CHESS.COM REVIEW (the bench\'s Quick numbers)');
  for(const f of fs.readdirSync(path.join(B.DATA,'pgns')).filter(f=>f.endsWith('.pgn')).sort()){const gid=f.slice(0,-4);if(CC[gid])continue;const pgn=B.readPgn(gid),res=E.loadSANs(E.parsePGN(pgn)),w=B.tagOf(pgn,'White'),b=B.tagOf(pgn,'Black');
    res.plies.forEach((p,i)=>{const A=K[E.toFEN(res.positions[i])];if(!A)return;const st=E.getStatus(res.positions[i+1]),C=K[E.toFEN(res.positions[i+1])];const af=st==='checkmate'?(res.positions[i].turn==='w'?99950:-99950):st==='stalemate'?0:C?C.w1:null;if(af==null)return;
      const [x,y]=both(res.positions,i,p.move,{bf:A.w1,af,w2:A.w2,b:A.b});if(x.ok&&!y.ok)tell('played in the other 154',gid+' '+B.no(i,res.positions[i].turn)+p.san+' v '+(w.toLowerCase()===B.ME?b:w)+(((res.positions[i].turn==='w')===(w.toLowerCase()===B.ME))?'':' (theirs)'),res.positions[i],p.move,x,y);});}}
// 3. the 39 recorded games gate 271 reads
{const Q=fs.readFileSync(path.join(B.W,'gates/fixtures/kunal/kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s)),D=JSON.parse(fs.readFileSync(path.join(B.W,'gates/fixtures/kunal/kunal-40-evals.json'),'utf8'));let was=0;
  console.log('\n## THE 39 RECORDED GAMES OF gates/fixtures/kunal (the app\'s own numbers)');for(const url of Object.keys(D.games)){const J=D.games[url],res=E.loadSANs(E.parsePGN(Q[J.gi])),e=J.entry;if(!res.ok||e.evW.length<res.plies.length+1)continue;const id=url.split('/').pop(),w=B.tagOf(Q[J.gi],'White');
    res.plies.forEach((p,i)=>{const [x,y]=both(res.positions,i,p.move,{bf:e.evW[i],af:e.evW[i+1],w2:e.ev2W[i],b:e.bU[i]});if(x.ok)was++;if(x.ok&&!y.ok)tell('played in the 39',id+' '+B.no(i,res.positions[i].turn)+p.san+(((res.positions[i].turn==='w')===(w.toLowerCase()===B.ME))?'':' (theirs)'),res.positions[i],p.move,x,y);});}
  console.log('  ('+was+' Brilliants before)');}
// 4. the famous games
{const C=require(path.join(B.W,'gates/make-brilliancy-classics.js'));const CE=JSON.parse(fs.readFileSync(path.join(B.W,'gates/fixtures/brilliancy-classics-engine.json'),'utf8')).fens;console.log('\n## THE FAMOUS GAMES');
  for(const g of C.load().games){const RR=C.replay(g),R=RR.r;const ev=R.positions.map(p=>CE[E.toFEN(p)]||[Math.round(E.evalPawns(p)*100),null,null]);R.plies.forEach((p,i)=>{const [x,y]=both(R.positions,i,p.move,{bf:ev[i][0],af:ev[i+1][0],w2:ev[i][1],b:ev[i][2]});if(x.ok&&!y.ok)tell('famous',g.id+' '+RR.name(i),R.positions[i],p.move,x,y);});}}
console.log('\n# '+n+' moves in all ('+Object.entries(count).map(([k,v])=>v+' '+k).join(', ')+'); a take answered by mate in one in '+mates);console.log('SWAPS-DONE');
