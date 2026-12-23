'use strict';
// BR8 trade-bench.js - T1c ON q18's OWN TABLE: the same tests as trade-tests.js over the bench numbers q18's options are quoted on (each position searched
// alone; claude/agents/brilliant/555-step7-engine.json at Quick, br11/cache eng18, eng20, eng22 at Deep, Deeper, Deepest), all 196 games. The deeper levels are
// graded as the picked rule grades them: the line asked of the Quick numbers (gate ext.lossWinQ, from the app's own revLossWinQ), the level's own under 8.21.
// A move is asked only where the position before and after it was searched, which is every Brilliant candidate (BR11 h.js picks the same 594).
// usage: BR11_DATA=<folder with pgns/ for all 196 games> BR8_TMP=<scratch> node trade-bench.js
const fs=require('fs'),path=require('path'),os=require('os');const B=require('./lib8.js');const TMP=process.env.BR8_TMP||fs.mkdtempSync(path.join(os.tmpdir(),'br8-'));
const src=fs.readFileSync(path.join(__dirname,'trade-tests.js'),'utf8');const EDITS=eval(/const EDITS=(\[\[[\s\S]*?\]\]);/.exec(src)[1]);   // the very edits trade-tests.js makes, read from it so the two cannot differ
let s=fs.readFileSync(path.join(B.W,'chess.jsx'),'utf8');EDITS.forEach(([a,b],k)=>{if(s.split(a).length!==2)throw new Error('edit '+(k+1)+' does not apply exactly once');s=s.replace(a,()=>b);});const F=path.join(TMP,'chess-trade-b.jsx');fs.writeFileSync(F,s);
const E=B.engine(F),SH=B.engine(null);const V=E.SEEVAL;
function seeP(g,r,c,d){const t=g.board[r]&&g.board[r][c];if(!t||(d||0)>12)return 0;let best=0;for(const m of E.getLegal(g)){if(m.tr!==r||m.tc!==c)continue;const pg=m.promo?(V[String(m.promo).toLowerCase()]||0)-(V.p||0):0,g2=E.makeMove(g,m);const v=(V[t.t]||0)+pg-seeP(g2,r,c,(d||0)+1);if(v>best)best=v;}return best;}
globalThis.__LS=(pos,pl,g2)=>{const cap=pos.board[pl.tr][pl.tc],cv=cap?(V[cap.t]||0):(pl.epCap?(V.p||0):0),pg=pl.promo?(V[String(pl.promo).toLowerCase()]||0)-(V.p||0):0;return seeP(g2,pl.tr,pl.tc,0)-cv-pg;};
const set=(t,t2)=>{globalThis.__T=t;globalThis.__T2=!!t2;};set('',false);
const CD=path.join(B.W,'claude/agents/brilliant/br11/cache');const CF={16:path.join(B.W,'claude/agents/brilliant/555-step7-engine.json'),18:CD+'/eng18.json',20:CD+'/eng20.json',22:CD+'/eng22.json'};const D=[16,18,20,22];const K={};for(const d of D)K[d]=JSON.parse(fs.readFileSync(CF[d],'utf8')).fens;
const CC=JSON.parse(fs.readFileSync(path.join(B.DATA,'reviews.json'),'utf8')).games;const cl=(x)=>Math.max(-99,Math.min(99,x/100));
const nums=(j,d)=>{const a=K[d][j.fa];if(!a)return null;let af;if(j.st==='checkmate')af=j.pos.turn==='w'?99950:-99950;else if(j.st==='stalemate')af=0;else{const b=K[d][j.fb];if(!b)return null;af=b.w1;}return {bf:a.w1,af,w2:a.w2,b:a.b};};
const verdict=(G,j,d)=>{const n=nums(j,d);if(!n)return null;const me=j.pos.turn,u=B.uciOf(E,j.pl),best=n.b===u;let loss=best?0:Math.min(1500,Math.max(0,me==='w'?n.bf-n.af:n.af-n.bf));const nb=G.nextBestW(n.bf,n.w2,best);
  const x={lossWin:best?0:G.winDrop(n.bf,n.af,me),playedIsBest:best,positions:j.res.positions,i:j.i};if(d>16){const q=nums(j,16);if(q)x.lossWinQ=G.revLossWinQ(j.pos,j.pl,{before:q.bf,after:q.af,best:q.b});}
  return G.brilliantGate(j.pos,j.pl,loss,cl(n.af),cl(n.bf),nb==null?null:cl(nb),undefined,x).ok;};
const J=[];let plies=0;for(const f of fs.readdirSync(path.join(B.DATA,'pgns')).filter(f=>f.endsWith('.pgn')).sort()){const gid=f.slice(0,-4),pgn=B.readPgn(gid),res=E.loadSANs(E.parsePGN(pgn));const w=B.tagOf(pgn,'White'),b=B.tagOf(pgn,'Black');
  for(let i=0;i<res.plies.length;i++){plies++;const fa=E.toFEN(res.positions[i]);if(!K[16][fa])continue;const st=E.getStatus(res.positions[i+1]),fb=E.toFEN(res.positions[i+1]);if(!K[16][fb]&&st!=='checkmate'&&st!=='stalemate')continue;
    J.push({gid,i,res,pos:res.positions[i],pl:res.plies[i].move,fa,fb,st,saved:!!CC[gid],cc:CC[gid]?B.LET[CC[gid].grades[i]]:null,name:B.no(i,res.positions[i].turn)+res.plies[i].san+' v '+(w.toLowerCase()===B.ME?b:w)+((res.positions[i].turn==='w')===(w.toLowerCase()===B.ME)?'':' (theirs)')});}}
console.log('# BR8 trade-bench.js | chess.jsx '+SH.SOURCE_MD5+' | bench numbers '+D.map(d=>d+' '+B.md5f(CF[d])).join(', ')+' | '+plies+' plies, '+J.length+' asked');
const base={};let bad=0,n=0;for(const d of D){base[d]=[];for(const j of J){const v=verdict(E,j,d);if(v==null)continue;n++;if(v!==verdict(SH,j,d))bad++;if(v)base[d].push(j);}}
console.log('# with every test off the copy and the shipped file agree on '+(n-bad)+' of '+n+' verdicts');if(bad)process.exit(1);
const T=[['','the picked rule',false],['1','T1 (q18 option 2)',false],['','T2 (q18 option 3)',true],['1','T1 + T2 (q18 option 1)',true],['1c','T1c',false],['1c','T1c + T2',true]];const keep={};
console.log('\ntest | chess.com Brilliants kept of 33, extras at Quick / Deep / Deeper / Deepest | his other 154 games: our Brilliants at Quick');
for(const [t,name,t2] of T){set(t,t2);const c=[];for(const d of D){const k=base[d].filter(j=>verdict(E,j,d));if(d===16)keep[name]=k;const sv=k.filter(j=>j.saved);c.push(sv.filter(j=>j.cc==='Brilliant').length+','+sv.filter(j=>j.cc!=='Brilliant').length);}console.log(name+' | '+c.join(' / ')+' | '+keep[name].filter(j=>!j.saved).length);}
set('',false);console.log('\n## AT QUICK, WHAT T1c TAKES OUT BEYOND T1, all 196 games: '+(keep['T1 (q18 option 2)'].filter(j=>!keep['T1c'].includes(j)).map(j=>j.gid+' '+j.name+(j.saved?' ['+j.cc+']':' [no chess.com review]')).join('; ')||'nothing'));
console.log('## AND WHAT T1 TAKES OUT IN THE GAMES WITH NO REVIEW: '+(keep['the picked rule'].filter(j=>!j.saved&&!keep['T1 (q18 option 2)'].includes(j)).map(j=>j.name).join('; ')||'nothing'));console.log('BENCH-DONE');
