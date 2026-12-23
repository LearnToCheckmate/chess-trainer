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
