'use strict';
// RV52 again.js - THE SECOND SEARCH, RUN FOR REAL over his 42 reviewed games: the draft (algo.js) asks for a position, the app's own engine searches it a few
// plies deeper from a cleared table (functions/review-run.js's searcher, the commands a review sends), and the answer is written down with its time. Report-only.
// One line a search in the output file; rerun to go on where it stopped (a position already searched at that depth is read back).
// usage: BR11_DATA=<folder> node again.js <out.jsonl>      env RV_DX (extra plies, 4), RV_LINE (150), RV_MAXSEC (stop after a game once past it), RV_GAMES (a few games)
const fs=require('fs'),path=require('path');const B=require('../brilliant/br8/lib8.js');const E=B.engine(null),A=require('./algo.js')(E);
const RUN=require(path.join(B.W,'functions/review-run.js')),C=require(path.join(B.W,'functions/review-core.gen.js')),{openEngine}=require(path.join(B.W,'functions/sfnode.js'));
const OUT=process.argv[2],DX=+(process.env.RV_DX||4),LINE=+(process.env.RV_LINE||150),MAX=+(process.env.RV_MAXSEC||0);if(!OUT){console.log('usage: node again.js <out.jsonl>');process.exit(2);}
const held={};try{for(const l of fs.readFileSync(OUT,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(o.p!=null&&o.dx===DX)held[o.gid+'|'+o.p]=o;}}catch(e){}
(async()=>{const G=B.games42(E,process.env.RV_GAMES?process.env.RV_GAMES.split(','):undefined).games;const eng=await openEngine();await RUN.setup(eng);const search=RUN.searcher(eng);const t0=Date.now();let n=0,ms=0,games=0;
  console.log('# RV52 again.js | chess.jsx '+E.SOURCE_MD5+' | depth '+(16+DX)+' | line '+LINE+' | '+G.length+' games, '+Object.keys(held).length+' searches already on disk');
  for(const g of G){const base={evW:g.evW,ev2W:g.ev2W,bU:g.bU.concat([]),aU:g.aU.concat([])};
    const deep=async(p)=>{const k=g.gid+'|'+p;if(held[k])return held[k];const a=Date.now();const r=await search(C.toFEN(g.res.positions[p]),true,DX);const v=C.revStoreOf(g.res.positions[p],r);const o={gid:g.gid,p,dx:DX,w1:v.cpW,w2:v.cp2W,b:v.bm,alt:v.alt,pv:v.pv,ms:Date.now()-a};n++;ms+=o.ms;held[k]=o;fs.appendFileSync(OUT,JSON.stringify(o)+'\n');return o;};
    let r;if(process.env.RV_CLOSURE==='1')r=await A.second(g.res,base,deep,{line:LINE});else{const X=A.pairs(g.res,base),ask=A.asks(g.res,X,A.gradePairs(g.res,X.P),LINE);for(const p of ask)await deep(p);r={asked:ask.length,rounds:1};}games++;   // RV_CLOSURE=1: the whole-array form, asked again until nothing rests on a shallow score
    console.log(g.gid+' '+g.res.plies.length+' moves: '+r.asked+' positions in '+r.rounds+' rounds | '+Math.round((Date.now()-t0)/1000)+' s in all, '+n+' searched');
    if(MAX&&(Date.now()-t0)/1000>MAX){console.log('stopped at the time limit after '+games+' games');break;}}
  eng.quit();console.log('AGAIN-DONE '+games+' of '+G.length+' games, '+n+' searches, '+Math.round(ms/1000)+' s of searching, '+(n?Math.round(ms/n):0)+' ms each');process.exit(0);})().catch(e=>{console.log('AGAIN-FAILED '+(e&&e.stack||e));process.exit(1);});
