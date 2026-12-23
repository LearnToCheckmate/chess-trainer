'use strict';
// RV52 table.js - WHAT THE TWO STEPS CHANGE over his 42 reviewed games, read from the searches again.js wrote (nothing is searched here):
//   now       the numbers a Quick review holds today
//   carry     step 1 alone
//   literal   step 1 and step 2, the deeper answer kept for every position searched
//   overturn  step 1 and step 2, the deeper answer kept only where it takes a slip back (the move is no longer Inaccuracy or worse)
//   pair      step 1 and step 2, each slip graded on ITS OWN two deeper scores and the moves beside it left as they were (algo.js, THE PAIR FORM)
// literal and overturn need again.js's RV_CLOSURE=1 searches; without them pass RV_VARIANTS=now,carry,pair
// For each: the grades by name, the same grade as chess.com (outside its Book), the slips chess.com does not call slips, the Brilliants kept and extra of its
// 33, the Greats matched of its 104 - and every move whose grade changes, with chess.com's own.
// usage: BR11_DATA=<folder> node table.js <again.jsonl> [more.jsonl ...]     env RV_DX (4), RV_LINE (150)
const fs=require('fs'),path=require('path');const B=require('../brilliant/br8/lib8.js');const E=B.engine(null),A=require('./algo.js')(E);const DX=+(process.env.RV_DX||4),LINE=+(process.env.RV_LINE||150);
const held={};let ms=0,ns=0;for(const f of process.argv.slice(2))for(const l of fs.readFileSync(f,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(o.dx!==DX)continue;held[o.gid+'|'+o.p]=o;ms+=o.ms;ns++;}
const G=B.games42(E).games;const LAD=['Brilliant','Great','Best','Excellent','Good','Book','Forced','Inaccuracy','Miss','Mistake','Blunder'];const SL=(l)=>/^(Inaccuracy|Mistake|Miss|Blunder)$/.test(l);
console.log('# RV52 table.js | chess.jsx '+E.SOURCE_MD5+' (GRADE_VER '+E.GRADE_VER+') | numbers '+B.md5f(B.APP16)+' | '+ns+' deeper searches, '+Math.round(ms/1000)+' s ('+Math.round(ms/Math.max(1,ns))+' ms each) | depth '+(16+DX)+', line '+LINE);
(async()=>{const V=(process.env.RV_VARIANTS||'now,carry,pair').split(',');const st={};for(const v of V)st[v]={g:{},same:0,of:0,falseSlip:0,missSlip:0,kept:0,ex:0,great:0,ccG:0,ccB:0,rows:{}};let missing=0;const ch={carry:[],literal:[],overturn:[],pair:[]};const asks=[];
  for(const g of G){const base={evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU},forced=A.forcedOf(g.res);const deep=async(p)=>{const r=held[g.gid+'|'+p];if(!r)missing++;return r||null;};
    const R={};R.now={n:A.copy(base),rows:A.grade(g.res,base)};{const n=A.copy(base);A.carry(g.res,n,forced);R.carry={n,rows:A.grade(g.res,n)};}
    if(V.includes('literal')){const r=await A.second(g.res,base,deep,{line:LINE});R.literal={n:r.n,rows:r.rows};asks.push({g:g.gid,N:g.res.plies.length,asked:r.asked,rounds:r.rounds});}
    // overturn: ply by ply, the deeper pair of numbers is taken for the slip only when with them the move is no longer a slip
    if(V.includes('overturn')){const n=A.copy(base);A.carry(g.res,n,forced);let rows=A.grade(g.res,n);const N=g.res.plies.length;const root=(p)=>{while(p<N&&forced[p])p++;return p;};const done=new Set();
      for(let round=0;round<8;round++){const s=A.slips(rows,LINE).filter(i=>!done.has(i));if(!s.length)break;let changed=false;for(const i of s){done.add(i);const ps=[...new Set([root(i),root(i+1)])].map(p=>[p,held[g.gid+'|'+p]]);if(ps.some(x=>!x[1]&&x[0]<=N&&(()=>{const t=E.getStatus(g.res.positions[x[0]]);return t!=='checkmate'&&t!=='stalemate';})()))missing++;
          const t=A.copy(n);for(const [p,r] of ps)if(r){t.evW[p]=r.w1;t.ev2W[p]=r.w2;if(p<N){t.bU[p]=r.b;t.aU[p]=r.alt;}}A.carry(g.res,t,forced);const a=E.sfGradePly(g.res.positions[i],g.res.plies[i].move,t.evW[i],t.evW[i+1],t.ev2W[i],t.bU[i],t.aU[i],null,undefined,true,E.gradeHist(g.res,t.evW,t.bU,i,null));
          if(!SL(a.cls.label)){n.evW=t.evW;n.ev2W=t.ev2W;n.bU=t.bU;n.aU=t.aU;changed=true;}}
        if(!changed)break;rows=A.grade(g.res,n);}
      R.overturn={n,rows};}
    if(V.includes('pair')){const X=A.pairs(g.res,base),r0=A.gradePairs(g.res,X.P),ask=A.asks(g.res,X,r0,LINE);for(const p of ask)if(!held[g.gid+'|'+p])missing++;A.deepen(g.res,X,r0,LINE,(p)=>held[g.gid+'|'+p]||null);const rows=A.gradePairs(g.res,X.P);const n={evW:X.P.map(x=>x.bf).concat([null])};R.pair={n,rows,P:X.P};asks.push({g:g.gid,N:g.res.plies.length,asked:ask.length,rounds:1});}
    for(const v of V){const s=st[v];const book=E.bookSound(E.openingBookPlies(g.sans,g.res.positions,B.OPENINGS)||0,(i)=>R[v].rows[i].cls.label);R[v].rows.forEach((a,i)=>{const L=a.cls.label,shown=E.effLabel(a.cls,i,book),c=g.cc[i];s.g[shown]=(s.g[shown]||0)+1;if(c==='Brilliant')s.ccB++;if(c==='Great'){s.ccG++;if(L==='Great')s.great++;}if(L==='Brilliant'){if(c==='Brilliant')s.kept++;else s.ex++;}
        if(c&&c!=='Book'){s.of++;if(shown===c)s.same++;if(SL(L)&&!SL(c))s.falseSlip++;if(!SL(L)&&SL(c))s.missSlip++;}});
      if(v!=='now')R[v].rows.forEach((a,i)=>{const o=R.now.rows[i].cls.label;if(a.cls.label!==o)ch[v].push({gid:g.gid,name:B.no(i,g.res.positions[i].turn)+g.sans[i],his:g.res.positions[i].turn===g.uc,opp:g.opp,from:o,to:a.cls.label,cc:g.cc[i],before:[R.now.n.evW[i],R.now.n.evW[i+1]],after:R[v].P?[R[v].P[i].bf,R[v].P[i].af]:[R[v].n.evW[i],R[v].n.evW[i+1]],how:R[v].P?R[v].P[i].from:''});});}}
  console.log('\nvariant | '+LAD.join(' ')+' | same grade as chess.com, outside its Book | our slips it does not call slips | its slips we do not | Brilliants kept,extras | Greats matched');
  for(const v of V){const s=st[v];console.log(v+' | '+LAD.map(l=>s.g[l]||0).join(' ')+' | '+s.same+' of '+s.of+' | '+s.falseSlip+' | '+s.missSlip+' | '+s.kept+','+s.ex+' | '+s.great+' of '+s.ccG);}
  const pn=(v)=>Math.abs(v)>=90000?(v>0?'+M':'-M'):(v>=0?'+':'')+(v/100).toFixed(1);for(const v of V.filter(v=>v!=='now')){const back=ch[v].filter(x=>SL(x.from)&&!SL(x.to)).length,nw=ch[v].filter(x=>!SL(x.from)&&SL(x.to)).length;console.log('\n## '+v+': '+ch[v].length+' grades change ('+back+' slips taken back, '+nw+' new slips, '+ch[v].filter(x=>x.cc&&x.to===x.cc).length+' to chess.com\'s own grade, '+ch[v].filter(x=>x.cc&&x.from===x.cc).length+' away from it)');
    for(const x of ch[v])console.log('  '+x.gid+' '+x.name+(x.his?'':' (theirs)')+' v '+x.opp+': '+x.from+' to '+x.to+' | chess.com '+x.cc+' | '+x.before.map(pn).join(' to ')+' now '+x.after.map(pn).join(' to ')+(x.how?' ('+x.how+')':''));}
  const tot=asks.reduce((s,x)=>s+x.asked,0),pl=asks.reduce((s,x)=>s+x.N+1,0);console.log('\n## THE COST: '+tot+' positions searched again over '+pl+' ('+(100*tot/pl).toFixed(1)+' in 100), '+(tot/asks.length).toFixed(1)+' a game, most '+Math.max(...asks.map(x=>x.asked))+', in at most '+Math.max(...asks.map(x=>x.rounds))+' rounds'+(missing?' | '+missing+' ASKED FOR AND NOT ON DISK':''));console.log(missing?'TABLE-INCOMPLETE':'TABLE-DONE');})();
