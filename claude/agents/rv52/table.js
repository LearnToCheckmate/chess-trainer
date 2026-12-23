'use strict';
// RV52 table.js - WHAT THE TWO STEPS CHANGE over his 42 reviewed games, graded by the app's own functions (chess.jsx through gates/engine-extract.js):
//   before  each move on the two scores its neighbours share, as a Quick review graded it until now (sfGradePly on evW[i] and evW[i+1])
//   step 1  revPairs with no second look: a forced reply carries its score back, a check that holds is the best move
//   both    revPairs with the second look, its searches read from again.js's file (nothing is searched here)
// For each: the grades by name; BR10's table (chess.com's Brilliants kept of 33 and the extras; its Greats matched of 104); the moves graded as chess.com grades
// them (outside its Book); our slips it does not call slips, and its slips we do not. Then every grade that changes, his moves and theirs, with chess.com's own.
// A game whose second look is not wholly on disk is in the first table (before, step 1) and not in the second (before, step 1, both).
// usage: BR11_DATA=<folder> node table.js [again.jsonl ...]
const fs=require('fs');const B=require('../brilliant/br8/lib8.js');const E=B.engine(null);const DX=E.REV_AGAIN_DX[0];
const held={};let ms=0,ns=0;for(const f of process.argv.slice(2)){let t='';try{t=fs.readFileSync(f,'utf8');}catch(e){console.log('no '+f);}for(const l of t.split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(o.dx!==DX||(o.cap!=null&&o.cap!==E.REV_AGAIN_NODES[0]))continue;held[o.gid+'|'+o.p]=o;ms+=o.ms;ns++;}}
const G=B.games42(E).games,LAD=['Brilliant','Great','Best','Excellent','Good','Book','Forced','Inaccuracy','Miss','Mistake','Blunder'],SL=(l)=>/^(Inaccuracy|Mistake|Miss|Blunder)$/.test(l);
console.log('# RV52 table.js | chess.jsx '+E.SOURCE_MD5+' (GRADE_VER '+E.GRADE_VER+') | Quick numbers '+B.md5f(B.APP16)+' | second look: depth '+(16+DX)+', at most '+E.REV_AGAIN_NODES[0]/1e6+' million positions, one line; a score '+E.REV_ALONE+' or more less than the two beside it, which put the same side '+E.REV_AHEAD+' or more ahead; '+ns+' searches on disk'+(ns?', '+Math.round(ms/ns)+' ms each':''));
const V={};const ent=(g)=>({evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU});let asked=0,pos=0,most=0,whole=0,big=0;const per=[];
(async()=>{for(const g of G){const n=ent(g),X=E.revPairs(g.res,n,null);const r0=g.res.plies.map((p,i)=>B.gradePly(E,g,i,undefined,E.MISSED_BRIL)),r1=g.res.plies.map((p,i)=>E.revGradePly(g.res,X,i,E.MISSED_BRIL,null));big+=r1.filter(r=>SL(r.cls.label)&&(r.loss||0)>=E.REV_AGAIN).length;
  let all=true,k=0;const r=await E.revLookAgain(g.res,X,(i)=>r1[i],null,async(ps)=>{const got={};for(const p of ps){k++;const h=held[g.gid+'|'+p];if(!h)all=false;else got[p]=h.r;}return got;},16);per.push({g,slips:r.alone,ps:k});pos+=g.res.positions.length;
  const Y=all?E.revPairs(g.res,n,r.ag):null,r2=Y?g.res.plies.map((q,i)=>E.revGradePly(g.res,Y,i,E.MISSED_BRIL,null)):null;if(all)whole++;asked+=k;most=Math.max(most,k);
  V[g.gid]={before:[r0,g.res.plies.map((q,i)=>[g.evW[i],g.evW[i+1]])],'step 1':[r1,X.P.map(x=>[x.bf,x.af])],both:r2?[r2,Y.P.map(x=>[x.bf,x.af])]:null,all};}
const tab=(games,names)=>{console.log('\nover '+games.length+' games | '+LAD.join(' ')+' | as chess.com, outside its Book | our slips it does not call slips | its slips we do not | Brilliants kept,extra of its | Greats matched');
  for(const v of names){const s={g:{},same:0,of:0,f:0,m:0,k:0,x:0,b:0,gr:0,gg:0};for(const g of games){const R=V[g.gid][v][0],book=E.bookSound(E.openingBookPlies(g.sans,g.res.positions,B.OPENINGS)||0,(i)=>R[i].cls.label);R.forEach((a,i)=>{const L=a.cls.label,sh=E.effLabel(a.cls,i,book),c=g.cc[i];s.g[sh]=(s.g[sh]||0)+1;if(c==='Brilliant')s.b++;if(c==='Great'){s.gg++;if(L==='Great')s.gr++;}if(L==='Brilliant'){if(c==='Brilliant')s.k++;else s.x++;}
      if(c&&c!=='Book'){s.of++;if(sh===c)s.same++;if(SL(L)&&!SL(c))s.f++;if(!SL(L)&&SL(c))s.m++;}});}
    console.log(v+' | '+LAD.map(l=>s.g[l]||0).join(' ')+' | '+s.same+' of '+s.of+' | '+s.f+' | '+s.m+' | '+s.k+','+s.x+' of '+s.b+' | '+s.gr+' of '+s.gg);}};
const pn=(v)=>v==null?'?':Math.abs(v)>=90000?(v>0?'+M':'-M'):(v>=0?'+':'')+(v/100).toFixed(1);
const diff=(games,from,to)=>{const ch=[];for(const g of games){const a=V[g.gid][from],b=V[g.gid][to];b[0].forEach((r,i)=>{const o=a[0][i].cls.label,w=r.cls.label;if(o!==w)ch.push({g,i,o,w,a:a[1][i],b:b[1][i]});});}
  console.log('\n## '+from+' to '+to+', '+games.length+' games: '+ch.length+' grades change ('+ch.filter(x=>SL(x.o)&&!SL(x.w)).length+' slips taken back, '+ch.filter(x=>SL(x.o)&&SL(x.w)).length+' to another slip, '+ch.filter(x=>!SL(x.o)&&SL(x.w)).length+' new slips; '+ch.filter(x=>x.g.cc[x.i]===x.w).length+' to chess.com\'s own grade, '+ch.filter(x=>x.g.cc[x.i]===x.o).length+' away from it)');
  for(const x of ch)console.log('  '+x.g.gid+' '+B.no(x.i,x.g.res.positions[x.i].turn)+x.g.sans[x.i]+(x.g.res.positions[x.i].turn===x.g.uc?'':' (theirs)')+': '+x.o+' to '+x.w+' | chess.com '+x.g.cc[x.i]+' | '+x.a.map(pn).join(' to ')+', now '+x.b.map(pn).join(' to '));};
tab(G,['before','step 1']);diff(G,'before','step 1');const W=G.filter(g=>V[g.gid].all);
if(W.length&&ns){tab(W,['before','step 1','both']);diff(W,'step 1','both');}
const sl=per.reduce((s,x)=>s+x.slips,0);console.log('\n## THE COST: '+big+' slips of '+E.REV_AGAIN+' or more in '+G.length+' games, '+sl+' doubtful scores beside them, '+asked+' searches over '+pos+' positions ('+(100*asked/pos).toFixed(1)+' in 100), '+(asked/G.length).toFixed(1)+' a game, most '+most+' | games by doubtful scores: '+[0,1,2,3,4,5,6,7,8,9,10,11,12].map(k=>per.filter(x=>x.slips===k).length).join(' ')+' (0 to 12)'+' | second look whole on disk for '+whole+' of '+G.length+' games');console.log('TABLE-DONE');})();
