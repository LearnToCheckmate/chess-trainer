'use strict';
// BR14 table.js - q18's TABLE (his Desk 262, option 1), ON THE RULE AS IT IS BUILT. jobs/a-trade-offered-is-not-brilliant-2026-12-23, batch 18, seat B6.
// Three graders, each read out of a whole chess.jsx by gates/engine-extract.js, never copied by hand:
//   before  chess.jsx at 7e437603, the lead's head this job started from (the picked rule, BR10)
//   built   this tree's own chess.jsx
//   tried   the copy the question was measured on: the `before` file with ../br8/trade-tests.js's own two edits (its T1c + T2). It is a second
//           way of working out the same two tests, so `built` must give the same answer on every move of every set below.
// The sets of engine numbers are BR11's and none is searched here: the app's own way of searching (every position of the 42 reviewed games at
// Quick, ../br11/out/app16.jsonl; seat B4's 51 moves at Quick and Deep, ../br11/cache/b4-cap.json) and the measuring bench (each position alone,
// at Quick, Deep, Deeper and Deepest). A deeper review's line is asked of its Quick numbers, as the app asks it (revLossWinQ).
// usage: BR11_DATA=<folder with pgns/ and reviews.json> BR8_TMP=<scratch> node table.js [app|bench|famous ...]     (no name: all three)
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');const B=require('../br8/lib8.js');
const TMP=process.env.BR8_TMP||fs.mkdtempSync(path.join(os.tmpdir(),'br14-'));const BASE=process.env.BR14_BASE||'7e437603';
const PARTS=process.argv.slice(2);const want=(p)=>!PARTS.length||PARTS.indexOf(p)>=0;
const src=cp.execFileSync('git',['-C',B.W,'show',BASE+':chess.jsx'],{maxBuffer:64*1024*1024}).toString('utf8');const FO=path.join(TMP,'chess-before.jsx'),FT=path.join(TMP,'chess-tried.jsx');fs.writeFileSync(FO,src);
{const EDITS=eval(/const EDITS=(\[\[[\s\S]*?\]\]);/.exec(fs.readFileSync(path.join(__dirname,'../br8/trade-tests.js'),'utf8'))[1]);let s=src;EDITS.forEach(([a,b],k)=>{if(s.split(a).length!==2)throw new Error('edit '+(k+1)+' does not apply exactly once');s=s.replace(a,()=>b);});fs.writeFileSync(FT,s);}
const O=B.engine(FO),N=B.engine(null),T=B.engine(FT);const V=T.SEEVAL;
function seeP(g,r,c,d){const t=g.board[r]&&g.board[r][c];if(!t||(d||0)>12)return 0;let best=0;for(const m of T.getLegal(g)){if(m.tr!==r||m.tc!==c)continue;const pg=m.promo?(V[String(m.promo).toLowerCase()]||0)-(V.p||0):0,g2=T.makeMove(g,m);const v=(V[t.t]||0)+pg-seeP(g2,r,c,(d||0)+1);if(v>best)best=v;}return best;}
globalThis.__LS=(pos,pl,g2)=>{const cap=pos.board[pl.tr][pl.tc],cv=cap?(V[cap.t]||0):(pl.epCap?(V.p||0):0),pg=pl.promo?(V[String(pl.promo).toLowerCase()]||0)-(V.p||0):0;return seeP(g2,pl.tr,pl.tc,0)-cv-pg;};
globalThis.__T='1c';globalThis.__T2=true;
console.log('# BR14 table.js | before '+O.SOURCE_MD5+' ('+BASE+', GRADE_VER '+O.GRADE_VER+') | built '+N.SOURCE_MD5+' (GRADE_VER '+N.GRADE_VER+') | tried '+T.SOURCE_MD5);
let bad=0;const cl=(x)=>Math.max(-99,Math.min(99,x/100));const row=(a)=>[a.cls.label,a.mbril?a.mbril.san:'-'].join('|');
// one move's Brilliant verdict from its numbers: n {bf,af,w2,b}, q the same move's Quick numbers when n is a deeper level's
const verdict=(E,res,i,n,q)=>{const pos=res.positions[i],pl=res.plies[i].move,me=pos.turn,best=n.b===B.uciOf(E,pl);const loss=best?0:Math.min(1500,Math.max(0,me==='w'?n.bf-n.af:n.af-n.bf)),nb=E.nextBestW(n.bf,n.w2,best);
  const x={lossWin:best?0:E.winDrop(n.bf,n.af,me),playedIsBest:best,positions:res.positions,i};if(q)x.lossWinQ=E.revLossWinQ(pos,pl,{before:q.bf,after:q.af,best:q.b});
  return E.brilliantGate(pos,pl,loss,cl(n.af),cl(n.bf),nb==null?null:cl(nb),undefined,x).ok;};
const CC=JSON.parse(fs.readFileSync(path.join(B.DATA,'reviews.json'),'utf8')).games;
const cell=(k)=>k.filter(j=>j.cc==='Brilliant').length+','+k.filter(j=>j.cc!=='Brilliant').length;
const names=(a)=>a.map(j=>j.name+(j.cc?' ['+j.cc+']':'')).join('; ')||'none';

if(want('app')){
  // 1. every move of the 42 reviewed games at Quick, the whole graded row, three graders
  const G=B.games42(O,process.env.BR14_GAMES?process.env.BR14_GAMES.split(','):undefined).games;   // BR14_GAMES: a few games, to try the script
 const M=B.drillMerge(N,null),MO=B.drillMerge(O,FO);const res={O:[],N:[]};let n=0,same=0;const his={O:[],N:[]},opp={O:[],N:[]},cards={O:[],N:[]},cnt={O:{kept:0,ex:0,great:0,ccG:0},N:{kept:0,ex:0,great:0,ccG:0}},ch=[];const reg=[];let regSame=0;
  for(const g of G){const a=B.gradeGame(O,g),b=B.gradeGame(N,g),c=B.gradeGame(T,g);
    b.rows.forEach((x,i)=>{n++;if(row(x)===row(c.rows[i]))same++;else{bad++;console.log('  BUILT AND TRIED DIFFER '+g.gid+' '+B.no(i,g.res.positions[i].turn)+g.sans[i]+' '+row(x)+' / '+row(c.rows[i]));}
      const y=a.rows[i],mine=g.res.positions[i].turn===g.uc;if(y.cls.label!==x.cls.label)ch.push({gid:g.gid,i,name:B.no(i,g.res.positions[i].turn)+g.sans[i],from:y.cls.label,to:x.cls.label,mine,opp:g.opp,cc:g.cc[i]});
      for(const [k,r] of [['O',y],['N',x]]){if(r.cls.label==='Brilliant'){if(g.cc[i]==='Brilliant')cnt[k].kept++;else cnt[k].ex++;}if(g.cc[i]==='Great'){cnt[k].ccG++;if(r.cls.label==='Great')cnt[k].great++;}}});
    for(const [k,E,gr,mm] of [['O',O,a,MO],['N',N,b,M]]){const m=B.missedOf(E,g,gr);his[k].push(...m);opp[k].push(...B.missedOf(E,g,gr,g.uc==='w'?'b':'w'));cards[k].push(...mm.cardRuns(m.map(B.cardOf),mm.brilRunKey).map(c=>Object.assign({gid:g.gid},c)));}
    // the 'Grading changed' sheet's own function over a review saved before this build (stamp 16) and its cached numbers: no engine
    const r=N.regradeGame(g.res,{evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU},g.uc,undefined,16,null);const exp=ch.filter(c=>c.gid===g.gid&&(c.from==='Brilliant'||c.to==='Brilliant')).map(c=>c.i+c.from+c.to).join();const got=r.changes.map(c=>c.i+c.from+c.to).join();if(exp===got)regSame++;else{bad++;console.log('  THE SHEET DIFFERS '+g.gid+' '+got+' / '+exp);}reg.push(...r.changes.map(c=>Object.assign({gid:g.gid},c)));}
  console.log('\n## THE APP\'S OWN NUMBERS, QUICK, EVERY MOVE OF THE 42 REVIEWED GAMES: built and tried give the same grade and the same missed Brilliant on '+same+' of '+n+' moves');
  for(const [k,name] of [['O','before'],['N','built ']])console.log('  '+name+' | chess.com\'s Brilliants kept, extras '+cnt[k].kept+','+cnt[k].ex+' | its Greats matched '+cnt[k].great+' of '+cnt[k].ccG);
  console.log('  moves whose grade changes: '+ch.length);for(const c of ch)console.log('    '+c.gid+' v '+c.opp+' '+c.name+(c.mine?'':' (theirs)')+': '+c.from+' to '+c.to+' (chess.com '+c.cc+')');
  console.log('  a review saved before this build, graded again from its saved numbers alone (regradeGame, stamp 16): the same changes in '+regSame+' of '+G.length+' games, '+reg.length+' moves; back in his drill\'s played cards: '+reg.filter(c=>c.mine&&c.from==='Brilliant').length+' leave on Update');
  console.log('\n## THE MARKER (BR8): positions in the drill | cards | marked in the review (games) | marked where his move is graded Inaccuracy or worse');const LOW=new Set(['Inaccuracy','Mistake','Miss','Blunder']);
  for(const [k,name] of [['O','before'],['N','built ']]){const m=his[k].filter(x=>x.mark);console.log('  '+name+' | '+his[k].length+' | '+cards[k].length+' | '+m.length+' ('+new Set(m.map(x=>x.gid)).size+') | '+m.filter(x=>LOW.has(x.shown)).length+' | opponents\' (not marked by the app) '+opp[k].length);}
  const K=(x)=>x.key+'>'+x.uci,sN=new Set(his.N.map(K)),sO=new Set(his.O.map(K));console.log('  leave: '+his.O.filter(x=>!sN.has(K(x))).map(x=>x.name+' > '+x.missed+' v '+x.opp+(x.mark?'':' (drill only)')).join('; '));console.log('  come in: '+(his.N.filter(x=>!sO.has(K(x))).map(x=>x.name+' > '+x.missed+' v '+x.opp+(x.mark?'':' (drill only)')).join('; ')||'none'));
  // 2. the cards already in his drill: what the app drops when it opens, and what the drill holds once each game's review has been opened again
  const stored=cards.O.map(({gid,...c})=>c),tidy=M.cardRuns(N.brilCardsTidy(stored),M.brilRunKey);const fens=new Set(tidy.reduce((a,c)=>a.concat(c.runFens||[c.fen]),[]));
  const again=M.cardRuns([...his.N.map(B.cardOf).filter(c=>!fens.has(c.fen)),...tidy],M.brilRunKey);const F=(l)=>l.reduce((a,c)=>a.concat((c.runFens||[c.fen]).map(f=>f+'|'+c.uci)),[]).sort().join('\n');
  const eq=F(again)===F(cards.N);if(!eq)bad++;console.log('\n## THE CARDS ALREADY SAVED: '+stored.length+' missed cards before; the app opens and '+(stored.length-tidy.length)+' leave ('+tidy.length+' stay); with each game\'s review opened again '+again.length+', '+(eq?'the same positions and moves':'NOT THE SAME')+' as a fresh review of the 42 games ('+cards.N.length+')');
  const gone=stored.filter(c=>!tidy.some(t=>t.fen===c.fen&&t.uci===c.uci));console.log('  leave: '+gone.map(c=>c.no+(c.fen.split(' ')[1]==='w'?'.':'...')+c.played+' > '+N.toSAN(N.fromFEN(c.fen),N.uciToMove(N.fromFEN(c.fen),c.uci),N.applyMove(N.fromFEN(c.fen).board,N.uciToMove(N.fromFEN(c.fen),c.uci)))+(c.run>1?' (a chance open for '+c.run+' moves)':'')).join('; '));
  // 3. seat B4's 51 moves, the app's own numbers at Quick and Deep
  const cap=JSON.parse(fs.readFileSync(path.join(B.W,'claude/agents/brilliant/br11/cache/b4-cap.json'),'utf8'));const at=(D,gid,p)=>{for(const k of Object.keys(cap[D]||{})){const [g,g0,hi]=k.split('|');if(B.IDS.idOf(g)===gid&&+g0===Math.floor(p/4)*4&&p<=+hi&&cap[D][k][p])return cap[D][k][p];}return null;};
  const out={O:[],N:[]};let v=0,vs=0;for(const D of ['16','18']){const f={O:[],N:[]};for(const g of G)for(let i=0;i<g.res.plies.length;i++){const a=at(D,g.gid,i),b=at(D,g.gid,i+1);if(!a||!b)continue;const n0={bf:a.w1,af:b.w1,w2:a.w2,b:a.b};let q=null;if(D!=='16'){const c=at('16',g.gid,i),d=at('16',g.gid,i+1);if(c&&d)q={bf:c.w1,af:d.w1,b:c.b};}
      const r={O:verdict(O,g.res,i,n0,q),N:verdict(N,g.res,i,n0,q),T:verdict(T,g.res,i,n0,q)};v++;if(r.N===r.T)vs++;else bad++;for(const k of ['O','N'])if(r[k])f[k].push({cc:g.cc[i],name:B.no(i,g.res.positions[i].turn)+g.sans[i]});}
    out.O.push(cell(f.O));out.N.push(cell(f.N));}
  console.log('\n## THE APP\'S OWN NUMBERS, QUICK / DEEP, SEAT B4\'S MOVES: before '+out.O.join(' / ')+' | built '+out.N.join(' / ')+' (built and tried agree on '+vs+' of '+v+' verdicts)');}

if(want('bench')){
  const CD=path.join(B.W,'claude/agents/brilliant/br11/cache');const CF={16:path.join(B.W,'claude/agents/brilliant/555-step7-engine.json'),18:CD+'/eng18.json',20:CD+'/eng20.json',22:CD+'/eng22.json'};const D=[16,18,20,22];const K={};for(const d of D)K[d]=JSON.parse(fs.readFileSync(CF[d],'utf8')).fens;
  const J=[];let plies=0;for(const f of fs.readdirSync(path.join(B.DATA,'pgns')).filter(f=>f.endsWith('.pgn')).sort()){const gid=f.slice(0,-4),pgn=B.readPgn(gid),res=N.loadSANs(N.parsePGN(pgn));const w=B.tagOf(pgn,'White'),b=B.tagOf(pgn,'Black');
    for(let i=0;i<res.plies.length;i++){plies++;const fa=N.toFEN(res.positions[i]);if(!K[16][fa])continue;const st=N.getStatus(res.positions[i+1]),fb=N.toFEN(res.positions[i+1]);if(!K[16][fb]&&st!=='checkmate'&&st!=='stalemate')continue;
      J.push({gid,i,res,fa,fb,st,saved:!!CC[gid],cc:CC[gid]?B.LET[CC[gid].grades[i]]:null,name:B.no(i,res.positions[i].turn)+res.plies[i].san+' v '+(w.toLowerCase()===B.ME?b:w)+((res.positions[i].turn==='w')===(w.toLowerCase()===B.ME)?'':' (theirs)')});}}
  const nums=(j,d)=>{const a=K[d][j.fa];if(!a)return null;let af;if(j.st==='checkmate')af=j.res.positions[j.i].turn==='w'?99950:-99950;else if(j.st==='stalemate')af=0;else{const b=K[d][j.fb];if(!b)return null;af=b.w1;}return {bf:a.w1,af,w2:a.w2,b:a.b};};
  const got={O:{},N:{}};let v=0,vs=0;for(const d of D){got.O[d]=[];got.N[d]=[];for(const j of J){const n=nums(j,d);if(!n)continue;const q=d>16?nums(j,16):null;const r={O:verdict(O,j.res,j.i,n,q),N:verdict(N,j.res,j.i,n,q),T:verdict(T,j.res,j.i,n,q)};v++;if(r.N===r.T)vs++;else{bad++;console.log('  BUILT AND TRIED DIFFER '+j.gid+' '+j.name+' at '+d);}for(const k of ['O','N'])if(r[k])got[k][d].push(j);}}
  console.log('\n## THE BENCH, QUICK / DEEP / DEEPER / DEEPEST: chess.com\'s Brilliants kept of 33, extras, in the 42 reviewed games | our Brilliants at Quick in his other games ('+plies+' plies in all, '+J.length+' asked; built and tried agree on '+vs+' of '+v+' verdicts)');
  for(const [k,name] of [['O','before'],['N','built ']])console.log('  '+name+' | '+D.map(d=>cell(got[k][d].filter(j=>j.saved))).join(' / ')+' | '+got[k][16].filter(j=>!j.saved).length);
  for(const d of D)console.log('  goes at '+d+': '+names(got.O[d].filter(j=>j.saved&&!got.N[d].includes(j))));console.log('  goes at Quick in the games with no chess.com review: '+names(got.O[16].filter(j=>!j.saved&&!got.N[16].includes(j))));
  const REG=(k)=>D.map(d=>got[k][d].some(j=>j.gid===B.IDS.idOf('9')&&j.i===64)?'Brilliant':'not').join(' / ');console.log('  33.Reg6+ of game 9: before '+REG('O')+' | built '+REG('N'));}

if(want('famous')){
  const C=require(path.join(B.W,'gates/make-brilliancy-classics.js'));const CE=JSON.parse(fs.readFileSync(path.join(B.W,'gates/fixtures/brilliancy-classics-engine.json'),'utf8')).fens;const NAMED=new Set();for(const x of JSON.parse(fs.readFileSync(path.join(B.W,'gates/fixtures/brilliancy-classics-games.json'),'utf8')).games)for(const k of Object.keys(x.why||{}))NAMED.add(x.id+' '+k);
  const f={O:[],N:[]};let v=0,vs=0;for(const g of C.load().games){const RR=C.replay(g),R=RR.r;const ev=R.positions.map(p=>CE[N.toFEN(p)]||[Math.round(N.evalPawns(p)*100),null,null]);
    R.plies.forEach((p,i)=>{const n={bf:ev[i][0],af:ev[i+1][0],w2:ev[i][1],b:ev[i][2]};const r={O:verdict(O,R,i,n,null),N:verdict(N,R,i,n,null),T:verdict(T,R,i,n,null)};v++;if(r.N===r.T)vs++;else bad++;for(const k of ['O','N'])if(r[k])f[k].push(g.id+' '+RR.name(i));});}
  console.log('\n## THE FAMOUS GAMES, QUICK: Brilliants | of the '+NAMED.size+' named (built and tried agree on '+vs+' of '+v+' moves)');for(const [k,name] of [['O','before'],['N','built ']])console.log('  '+name+' | '+f[k].length+' | '+f[k].filter(x=>NAMED.has(x)).length);
  console.log('  goes: '+(f.O.filter(x=>!f.N.includes(x)).map(x=>x+(NAMED.has(x)?' [named]':'')).join('; ')||'none')+' | comes in: '+(f.N.filter(x=>!f.O.includes(x)).join('; ')||'none'));}
console.log(bad?'\nTABLE-FAILED '+bad+' disagreements':'\nTABLE-DONE');process.exit(bad?1:0);
