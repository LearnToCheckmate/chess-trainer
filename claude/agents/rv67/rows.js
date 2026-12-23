'use strict';
// RV67 rows.js - one row a move over his 42 reviewed games: the two scores the app grades it on, our grade and chess.com's. Report-only; the grader is the app's own (chess.jsx through
// gates/engine-extract.js), the engine numbers BR11's, chess.com's grades the saved reviews' (claude/agents/brilliant/br8/lib8.js says where each lives).
// usage: BR11_DATA=<folder> node rows.js <out.json> [<again.jsonl, the second look's answers from ../rv52/again.js>]
const fs=require('fs');const B=require('../brilliant/br8/lib8.js'),E=B.engine(null);const [OUT,AG]=process.argv.slice(2);if(!OUT){console.log('usage: node rows.js <out.json> [again.jsonl]');process.exit(2);}
const ans={};if(AG)for(const l of fs.readFileSync(AG,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(o.gid)(ans[o.gid]=ans[o.gid]||{})[o.p]=o;}
(async()=>{const rows=[];let asked=0,had=0;for(const g of B.games42(E).games){let X=E.revPairs(g.res,{evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU},null);
  if(AG){const gr=[];const r=await E.revLookAgain(g.res,X,(i)=>gr[i]||(gr[i]=E.revGradePly(g.res,X,i,false,null)),null,async(ps)=>{const o={};for(const p of ps){asked++;const a=(ans[g.gid]||{})[p];if(a){o[p]=a.r;had++;}}return o;},16);X=E.revPairs(g.res,{evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU},r.ag);}
  const out=g.res.plies.map((p,i)=>E.revGradePly(g.res,X,i,false,null)),bk=E.bookSound(E.openingBookPlies(g.sans,g.res.positions,B.OPENINGS)||0,(i)=>out[i].cls.label);
  out.forEach((a,i)=>rows.push({g:g.gid,i,side:g.res.positions[i].turn,ours:E.effLabel(a.cls,i,bk),cc:g.cc[i],bf:X.P[i].bf,af:X.P[i].af,top:a.bestSan?0:1}));}
 fs.writeFileSync(OUT,JSON.stringify(rows));console.log('# chess.jsx '+E.SOURCE_MD5+' | '+rows.length+' moves'+(AG?' | second look: '+had+' of '+asked+' answers on hand':''));})();
