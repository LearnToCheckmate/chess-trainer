'use strict';
// BR8 history.js - WHY THE LIST MOVED SINCE #549: each older build's OWN grader (its chess.jsx, read through gates/engine-extract.js) asked the
// same question, so a change is attributed to the build that made it and to nothing else.
//   node history.js run <label> <chess.jsx|-> <rule|->     one build, two questions, written to out/hist-<label>.json:
//        app42  his missed Brilliants over the 42 reviewed games on BR11's numbers (the app's own cadence)
//        list   every entry of #549's stored list (33 under rule 1, 110 under rule 2, his 196 games) on THE LIST'S OWN PRINTED NUMBERS
//               (eval and next best, his frame), so no engine number moves
//   node history.js report                                  the table
// The list is the job record's missedBrilliantsList_549, parsed to BR8_LIST (a json of {rule1:[...],rule2:[...]}).
const fs=require('fs'),path=require('path');const B=require('./lib8.js');const TMP=process.env.BR8_TMP||path.join(B.OUT,'tmp');fs.mkdirSync(TMP,{recursive:true});
const LIST=()=>JSON.parse(fs.readFileSync(process.env.BR8_LIST,'utf8'));
const san0=(s)=>String(s).replace(/[+#!?]/g,'');
if(process.argv[2]==='run'){
  const [,,,label,file,ruleA]=process.argv;const src=file&&file!=='-'?file:null,rule=ruleA&&ruleA!=='-'?+ruleA:undefined;const E=B.engine(src);const t0=Date.now();
  const G=B.games42(E);const app=[];for(const g of G.games)app.push(...B.missedFast(E,g,g.uc,rule));
  const pg={};const game=(gid)=>pg[gid]||(pg[gid]=(()=>{const pgn=B.readPgn(gid);return {res:E.loadSANs(E.parsePGN(pgn)),white:B.tagOf(pgn,'White')};})());
  const entry=(r)=>{const g=game(r.gid),side=/\.\.\./.test(r.name)?'b':'w',n=parseInt(r.name,10),i=(n-1)*2+(side==='b'?1:0),pos=g.res.positions[i],sg=side==='w'?1:-1;
    if(!pos||pos.turn!==side||g.res.plies[i].san!==r.played)throw new Error('entry not found in the game: '+r.gid+' '+r.name);
    const bm=E.getLegal(pos).find(m=>san0(E.toSAN(pos,m,E.applyMove(pos.board,m)))===san0(r.missed));if(!bm)throw new Error('missed move not legal: '+r.gid+' '+r.missed);
    const m=E.missedBrilliant(pos,bm,sg*r.ev,sg*r.ev,r.nx==null?null:sg*r.nx,rule,{positions:g.res.positions,i});
    const gt=E.brilliantGate(pos,bm,0,sg*r.ev,sg*r.ev,r.nx==null?null:sg*r.nx,rule,{lossWin:0,playedIsBest:true,positions:g.res.positions,i});
    return {gid:r.gid,i,name:r.name,missed:r.missed,ok:!!m,gate:gt,inChk:E.isInCheck(pos.board,pos.turn),uci:B.uciOf(E,bm),fen:E.toFEN(pos)};};
  const L=LIST();const out={label,chessJsx:E.SOURCE_MD5,rule:rule||E.BRIL_RULE,app42:app,rule1:L.rule1.map(entry),rule2:L.rule2.map(entry)};
  fs.writeFileSync(path.join(TMP,'hist-'+label+'.json'),JSON.stringify(out));
  console.log(label+' chess.jsx '+E.SOURCE_MD5+' rule '+(rule||E.BRIL_RULE)+': 42 games '+app.length+' ('+app.filter(x=>x.loss>=50).length+' clear) | #549 rule 1 list still Brilliant '+out.rule1.filter(x=>x.ok).length+' of '+out.rule1.length+' | rule 2 list '+out.rule2.filter(x=>x.ok).length+' of '+out.rule2.length+' | '+((Date.now()-t0)/1000).toFixed(1)+'s');
}
if(process.argv[2]==='report'){
  const V=[['549r1','#549, the old rule (the last list)'],['549r2','#549, the other rule it was measured on'],['550','#550, rule 3'],['554','#554, "can it be taken for free"'],['556','#556, on his phone today (BR7\'s line)'],['now','the run branch (BR10, his Desk 250)']];
  const R={};for(const [v] of V)R[v]=JSON.parse(fs.readFileSync(path.join(TMP,'hist-'+v+'.json'),'utf8'));const L=LIST();
  const g42=new Set(JSON.parse(fs.readFileSync(path.join(B.DATA,'reviews.json'),'utf8')).games?Object.keys(JSON.parse(fs.readFileSync(path.join(B.DATA,'reviews.json'),'utf8')).games):[]);
  console.log('# BR8 history.js report | each build\'s own chess.jsx: '+V.map(([v])=>v+' '+R[v].chessJsx+' rule '+R[v].rule).join(', '));
  console.log('\n## THE LAST LIST, REGRADED ON ITS OWN PRINTED NUMBERS (his 196 games; the rule moves, the engine does not)');
  console.log('build | of the 33 (the old rule\'s list) | of the 110 (the other list)');for(const [v,n] of V)console.log(n+' | '+R[v].rule1.filter(x=>x.ok).length+' | '+R[v].rule2.filter(x=>x.ok).length);
  if(R['549r1'].rule1.some(x=>!x.ok)||R['549r2'].rule2.some(x=>!x.ok)){console.log('THE LIST DOES NOT REPRODUCE under its own build: '+R['549r1'].rule1.filter(x=>!x.ok).concat(R['549r2'].rule2.filter(x=>!x.ok)).map(x=>x.gid+' '+x.name).join(', '));}
  const why=(x)=>{const g=x.gate;if(!g)return '';if(g.take)return 'the piece on '+g.take.sq+' cannot be taken for free: taking it wins '+g.take.won+' and loses '+g.take.back;if(x.inChk)return 'he was in check';if(g.hangAge>2)return 'the piece on '+g.hangSq+' had been left there for two moves already';if(g.originPre>0&&g.hang>0)return 'the piece that moved could already be won ('+g.originPre+'), so the move saved more than it left';if(g.originPre>=3&&g.escape===false)return 'the piece was already lost';if(!(g.sac>=2))return 'nothing worth 2 pawns is given (sac '+g.sac+', left '+g.hang+' on '+g.hangSq+')';return 'other';};
  for(const k of ['rule1','rule2']){console.log('\n## '+(k==='rule1'?'THE 33':'THE 110')+': THE ONES THE RULE NO LONGER CALLS BRILLIANT, and the build that dropped them');const seq=k==='rule1'?['549r1','550','554','556','now']:['549r2','550','554','556','now'];
    R.now[k].forEach((x,j)=>{if(x.ok)return;let at='';for(let q=1;q<seq.length;q++)if(R[seq[q-1]][k][j].ok&&!R[seq[q]][k][j].ok)at=seq[q];console.log('  '+(g42.has(x.gid)?'[42] ':'     ')+x.gid+' '+x.name+' (missed '+x.missed+'), dropped at #'+at+': '+why(x));});}
  console.log('\n## THE 42 REVIEWED GAMES ON THE APP\'S OWN NUMBERS, build by build (the engine numbers do not move, the rule does)');for(const [v,n] of V)console.log(n+': '+R[v].app42.length+' in the drill, '+R[v].app42.filter(x=>x.loss>=50).length+' clear');
  const K=(x)=>x.gid+' '+x.name+' > '+x.missed;const has={};for(const [v] of V)has[v]=new Set(R[v].app42.map(K));
  const o1=new Set(L.rule1.map(r=>r.gid+' '+r.name)),o2=new Set(L.rule2.map(r=>r.gid+' '+r.name));
  console.log('\n## EACH OF TODAY\'S, and where it comes from (r1, r2: in the last list under that rule; then the builds whose own rule finds it on these numbers)');
  for(const x of R.now.app42){const k=x.gid+' '+x.name;console.log('  '+K(x)+(x.loss>=50?'':' (drill only)')+' | last list: '+(o1.has(k)?'r1 r2':o2.has(k)?'r2':'-')+' | builds: '+V.filter(([v])=>has[v].has(K(x))).map(([v])=>v).join(' '));}
  console.log('\n## FOUND BY AN OLDER BUILD ON THESE NUMBERS AND NOT TODAY');const seen=new Set();for(const [v] of V)for(const x of R[v].app42){const k=K(x);if(has.now.has(k)||seen.has(k))continue;seen.add(k);console.log('  '+k+' | builds: '+V.filter(([w])=>has[w].has(k)).map(([w])=>w).join(' '));}
}
