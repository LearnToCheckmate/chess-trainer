'use strict';
// RV52 again.js - THE SECOND LOOK, RUN FOR REAL over his 42 reviewed games at Quick: the app's own question (revLookAgain, chess.jsx) over the Quick numbers a review
// stores, answered by the app's own engine from a cleared table (functions/review-run.js's searcher, the commands a review sends). Every answer is written down
// with its time, one line a search, and read back on the next run. Report-only.
// usage: BR11_DATA=<folder> node again.js <out.jsonl>      env RV_GAMES (a few games), RV_MAXSEC (stop after a game once past it)
const fs=require('fs'),path=require('path');const B=require('../brilliant/br8/lib8.js');const E=B.engine(null);const DX=E.REV_AGAIN_DX[0],CAP=E.REV_AGAIN_NODES[0];
const RUN=require(path.join(B.W,'functions/review-run.js')),C=require(path.join(B.W,'functions/review-core.gen.js')),{openEngine}=require(path.join(B.W,'functions/sfnode.js'));
const OUT=process.argv[2],MAX=+(process.env.RV_MAXSEC||0);if(!OUT){console.log('usage: node again.js <out.jsonl>');process.exit(2);}
const held={};try{for(const l of fs.readFileSync(OUT,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(o.dx===DX)held[o.gid+'|'+o.p]=o;}}catch(e){}
(async()=>{const G=B.games42(E,process.env.RV_GAMES?process.env.RV_GAMES.split(','):undefined).games;const eng=await openEngine();await RUN.setup(eng);const search=RUN.searcher(eng);const t0=Date.now();let n=0,ms=0,games=0;
  console.log('# RV52 again.js | chess.jsx '+E.SOURCE_MD5+' | depth '+(16+DX)+', at most '+CAP/1e6+' million positions | big slips '+E.REV_AGAIN+', a score alone '+E.REV_ALONE+' | '+G.length+' games, '+Object.keys(held).length+' answers already on disk');
  for(const g of G){const X=E.revPairs(g.res,{evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU},null),gr=[];const log=[];
    const r=await E.revLookAgain(g.res,X,(i)=>gr[i]||(gr[i]=E.revGradePly(g.res,X,i,E.MISSED_BRIL,null)),null,async(ps,rd)=>{const got={};for(const p of ps){const k=g.gid+'|'+p;if(!held[k]){const a=Date.now();const v=await search(C.toFEN(g.res.positions[p]),true,DX,CAP);held[k]={gid:g.gid,p,dx:DX,rd,ms:Date.now()-a,r:v};n++;ms+=held[k].ms;fs.appendFileSync(OUT,JSON.stringify(held[k])+'\n');}got[p]=held[k].r;}log.push(ps.length);return got;},16);games++;
    console.log(g.gid+' '+g.res.plies.length+' moves: '+r.alone+' slips with a score alone, '+(log.join(' then ')||'no')+' searches, '+r.ag.i.length+' graded on the deeper pair | '+Math.round((Date.now()-t0)/1000)+' s in all');
    if(MAX&&(Date.now()-t0)/1000>MAX){console.log('stopped at the time limit after '+games+' games');break;}}
  eng.quit();console.log((games<G.length?'AGAIN-PART ':'AGAIN-DONE ')+games+' of '+G.length+' games, '+n+' searches, '+Math.round(ms/1000)+' s of searching, '+(n?Math.round(ms/n):0)+' ms each');process.exit(0);})().catch(e=>{console.log('AGAIN-FAILED '+(e&&e.stack||e));process.exit(1);});
