'use strict';
// BR8 trade-tests.js - IS T1, AS q18 DRAFTS IT, THE WHOLE OF "A TRADE OFFERED IS NOT A GIFT"? Reading the missed list as a player, three marks are plain
// swaps T1 lets through (23...exf4 queen for queen, 6.dxe5 and 15.cxd5 bishop for knight), because T1 compares what the taker wins (the whole piece) with
// what comes back after the recapture, and never counts the pawn the move itself has just taken. Two wider forms, measured the way BR11 measured T1:
//   T1   (q18)  a piece LEFT where it can be taken does not count when what the move sets up wins back as much as the piece is worth
//   T1c         the same, with what the move itself has just captured counted as part of what comes back
//   T3          T1c, and the same question asked of a piece PUT where it can be taken (not when the move gives check: the gate's own exemption)
//   T2   (q18)  the queen put on a square where the exchange, played out, leaves the mover level
// For each: chess.com's Brilliants kept of 33 and extras over the 42 reviews on the app's own numbers (as BR11's APP row), the Brilliants in the 28 famous
// games at Quick (as BR11's famous column, the repo's kept numbers), and his missed list. Verdicts are the app's gate, in a copy of this tree's
// chess.jsx whose edits apply once each; with every test off it must equal the shipped file (checked on every Brilliant and every missed one).
// usage: BR11_DATA=<folder> BR8_TMP=<scratch> node trade-tests.js
const fs=require('fs'),path=require('path'),os=require('os');const B=require('./lib8.js');const TMP=process.env.BR8_TMP||fs.mkdtempSync(path.join(os.tmpdir(),'br8-'));
let s=fs.readFileSync(path.join(B.W,'chess.jsx'),'utf8');
const EDITS=[["if(x.t==='q'&&t2.won>0&&t2.back>=t2.won)","if(t2.won>0&&((x.t==='q'&&t2.back>=t2.won)||(globalThis.__T==='1'&&t2.back>=t2.won)||((globalThis.__T==='1c'||globalThis.__T==='3')&&t2.back+r3.capV>=t2.won)))"],
  ["if(land>=2&&!_chkMove){const tf=brilTakeFree(r3.g2,pl.tr,pl.tc);","if(globalThis.__T2&&land>=2&&r3.g2.board[pl.tr][pl.tc]&&r3.g2.board[pl.tr][pl.tc].t==='q'&&globalThis.__LS(pos,pl,r3.g2)<1)land=0;if(globalThis.__T==='3'&&land>=2&&!_chkMove){const t3=brilTakeFree(r3.g2,pl.tr,pl.tc,pos);if(t3.won>0&&t3.back+r3.capV>=t3.won)land=0;}if(land>=2&&!_chkMove){const tf=brilTakeFree(r3.g2,pl.tr,pl.tc);"]];
EDITS.forEach(([a,b],k)=>{if(s.split(a).length!==2)throw new Error('edit '+(k+1)+' does not apply exactly once');s=s.replace(a,()=>b);});const F=path.join(TMP,'chess-trade.jsx');fs.writeFileSync(F,s);
const S=B.engine(null),P=B.engine(F);const V=P.SEEVAL;
function seeP(g,r,c,d){const t=g.board[r]&&g.board[r][c];if(!t||(d||0)>12)return 0;let best=0;for(const m of P.getLegal(g)){if(m.tr!==r||m.tc!==c)continue;const pg=m.promo?(V[String(m.promo).toLowerCase()]||0)-(V.p||0):0,g2=P.makeMove(g,m);const v=(V[t.t]||0)+pg-seeP(g2,r,c,(d||0)+1);if(v>best)best=v;}return best;}
globalThis.__LS=(pos,pl,g2)=>{const cap=pos.board[pl.tr][pl.tc],cv=cap?(V[cap.t]||0):(pl.epCap?(V.p||0):0),pg=pl.promo?(V[String(pl.promo).toLowerCase()]||0)-(V.p||0):0;return seeP(g2,pl.tr,pl.tc,0)-cv-pg;};
const set=(t,t2)=>{globalThis.__T=t;globalThis.__T2=!!t2;};set('',false);
const cl=(x)=>Math.max(-99,Math.min(99,x/100));
// the played move's gate, with sfGradePly's own inputs (a Quick review: no other Quick numbers)
function played(E,positions,pl,i,evW,ev2W,bU){const pos=positions[i],me=pos.turn,bf=evW[i],af=evW[i+1];let loss=Math.min(1500,Math.max(0,me==='w'?bf-af:af-bf));const b=bU[i]?E.uciToMove(pos,bU[i]):null,best=!!b&&b.fr===pl.fr&&b.fc===pl.fc&&b.tr===pl.tr&&b.tc===pl.tc;if(best)loss=0;
  const nb=E.nextBestW(bf,ev2W[i],best);return E.brilliantGate(pos,pl,loss,cl(af),cl(bf),nb==null?null:cl(nb),undefined,{lossWin:best?0:E.winDrop(bf,af,me),playedIsBest:best,positions,i});}
const G=B.games42(S).games;const LETB='Brilliant';const base=[];let cc=0;
for(const g of G)g.res.plies.forEach((p,i)=>{if(g.cc[i]===LETB)cc++;if(played(S,g.res.positions,p.move,i,g.evW,g.ev2W,g.bU).ok)base.push({g,i,cc:g.cc[i],his:g.res.positions[i].turn===g.uc,name:B.no(i,g.res.positions[i].turn)+g.sans[i]});});
const C=require(path.join(B.W,'gates/make-brilliancy-classics.js'));const CE=JSON.parse(fs.readFileSync(path.join(B.W,'gates/fixtures/brilliancy-classics-engine.json'),'utf8')).fens;const NAMED=new Set();const fam=[];
{const J=JSON.parse(fs.readFileSync(path.join(B.W,'gates/fixtures/brilliancy-classics-games.json'),'utf8')).games;for(const x of J)for(const k of Object.keys(x.why||{}))NAMED.add(x.id+' '+k);}
for(const g of C.load().games){const RR=C.replay(g),R=RR.r;const ev=R.positions.map(p=>CE[S.toFEN(p)]||[Math.round(S.evalPawns(p)*100),null,null]);const evW=ev.map(x=>x[0]),ev2W=ev.map(x=>x[1]),bU=ev.map(x=>x[2]);
  R.plies.forEach((p,i)=>{if(played(S,R.positions,p.move,i,evW,ev2W,bU).ok)fam.push({R,i,mv:p.move,evW,ev2W,bU,name:g.id+' '+RR.name(i)});});}
const M=JSON.parse(fs.readFileSync(path.join(B.OUT,'missed-42.json'),'utf8')).his;const by=Object.fromEntries(G.map(g=>[g.gid,g]));
const missedOk=(E,x)=>{const g=by[x.gid],pos=g.res.positions[x.i];return !!E.missedBrilliant(pos,E.uciToMove(pos,x.uci),cl(g.evW[x.i]),cl(g.evW[x.i]),g.ev2W[x.i]==null?null:cl(g.ev2W[x.i]),undefined,{positions:g.res.positions,i:x.i});};
const T=[['','the picked rule',false],['1','T1 (q18 option 2)',false],['','T2 (q18 option 3)',true],['1','T1 + T2 (q18 option 1)',true],['1c','T1c',false],['1c','T1c + T2',true],['3','T3',false],['3','T3 + T2',true]];
const pk=(x)=>played(P,x.g.res.positions,x.g.res.plies[x.i].move,x.i,x.g.evW,x.g.ev2W,x.g.bU).ok,fk=(x)=>played(P,x.R.positions,x.mv,x.i,x.evW,x.ev2W,x.bU).ok;
set('',false);const e1=base.filter(x=>!pk(x)).length,e2=fam.filter(x=>!fk(x)).length,e3=M.filter(x=>!missedOk(P,x)).length;
console.log('# BR8 trade-tests.js | chess.jsx '+S.SOURCE_MD5+', copy '+P.SOURCE_MD5+' | app numbers '+B.md5f(B.APP16)+' | famous games on gates/fixtures/brilliancy-classics-engine.json');
console.log('# with every test off the copy keeps '+(base.length-e1)+' of '+base.length+' played Brilliants, '+(fam.length-e2)+' of '+fam.length+' in the famous games, '+(M.length-e3)+' of '+M.length+' missed ones'+((e1||e2||e3)?' - NOT THE SAME':' (the same)'));if(e1||e2||e3)process.exit(1);
console.log('\ntest | chess.com Brilliants kept of '+cc+', extras (app, Quick) | famous Brilliants, named kept of '+NAMED.size+' | his missed: drill, marked');const rows=[];
for(const [t,name,t2] of T){set(t,t2);const b=base.filter(pk),f=fam.filter(fk),m=M.filter(x=>missedOk(P,x));const kept=b.filter(x=>x.cc===LETB).length;rows.push({name,b,f,m});
  console.log(name+' | '+kept+','+(b.length-kept)+' | '+f.length+', '+f.filter(x=>NAMED.has(x.name)).length+' | '+m.length+', '+m.filter(x=>x.mark).length);}
const nm=(x)=>x.name+' v '+x.g.opp+(x.his?'':' (theirs)')+' ['+(x.cc||'-')+']';
console.log('\n## WHAT EACH TAKES OUT, against the picked rule');for(const r of rows.slice(1)){console.log(r.name+':');console.log('  played: '+(base.filter(x=>!r.b.includes(x)).map(nm).join('; ')||'none'));console.log('  famous: '+(fam.filter(x=>!r.f.includes(x)).map(x=>x.name+(NAMED.has(x.name)?' [named]':'')).join('; ')||'none'));console.log('  missed: '+(M.filter(x=>!r.m.includes(x)).map(x=>x.name+' > '+x.missed+' v '+x.opp+(x.mark?'':' (drill only)')).join('; ')||'none'));}
set('',false);
