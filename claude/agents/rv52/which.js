'use strict';
// RV52 which.js - WHICH BIG SLIPS NEED THE SECOND LOOK. Every slip of 1.5 pawns or more was searched again (again.js: the position before it and the one after the
// move, 4 plies deeper). Most stay what they were. This reads which grades the deeper pair really changes, and which cheap sign, read off the first search's own
// numbers, would have found them for fewer searches. A review holds the next position's score and the one before, each its own search:
//   A(x)  the reply gives x centipawns or more back: the score two moves on speaks against the score after the slip
//   B(x)  the position before the slip stood x or more above the one before it: the score it is measured from stands alone
//   F     the move leaves one legal reply
// `pair` searches both positions of a slip picked. `one first` searches the doubtful one (A or F: after the move; B: before it), and the other only when the first
// answer takes at least LINE off the slip.
// usage: BR11_DATA=<folder> node which.js <again.jsonl> [more]
const fs=require('fs');const B=require('../brilliant/br8/lib8.js');const E=B.engine(null);const DX=+(process.env.RV_DX||E.REV_AGAIN_DX);
const held={};for(const f of process.argv.slice(2))for(const l of fs.readFileSync(f,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(o.dx===DX)held[o.gid+'|'+o.p]=o;}
const ids=[...new Set(Object.keys(held).map(k=>k.split('|')[0]))];const G=B.games42(E,ids).games;const c=(v)=>Math.max(-1500,Math.min(1500,v)),SL=(l)=>/^(Inaccuracy|Mistake|Miss|Blunder)$/.test(l);
const R=[];let skipped=0,plies=0;for(const g of G){const n={evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU},X=E.revPairs(g.res,n,null),r1=g.res.plies.map((p,i)=>E.revGradePly(g.res,X,i,false,null)),ask=E.revAgainAsk(g.res,X,(i)=>r1[i]);if(!ask.p.every(p=>held[g.gid+'|'+p])){skipped++;continue;}plies+=g.res.positions.length;
  const p={};for(const k of ask.p){const h=held[g.gid+'|'+k];p[k]=[h.w1,h.w2,h.b,h.alt,h.pv];}const Y=E.revPairs(g.res,n,{i:ask.i,p}),N=g.res.plies.length;
  for(const i of ask.i){const s=g.res.positions[i].turn==='w'?1:-1,x=X.P[i],y=Y.P[i],b=s*c(x.bf),a=s*c(x.af),nx=i+2<=N?s*c(g.evW[i+2]):a,pv=i>0?s*c(g.evW[i-1]):b,q=E.revAfter(X.F,N,i),r2=E.revGradePly(g.res,Y,i,false,null);
    R.push({g,i,nm:B.no(i,g.res.positions[i].turn)+g.sans[i],his:g.res.positions[i].turn===g.uc,cc:g.cc[i],o:r1[i].cls.label,w:r2.cls.label,A:nx-a,B:b-pv,F:!!X.F[i+1],sw:b-a,sw2:s*(c(y.bf)-c(y.af)),pb:i,pa:q,mb:held[g.gid+'|'+i].ms,ma:(held[g.gid+'|'+q]||{ms:0}).ms,db:s*c(y.bf)-b,da:s*c(y.af)-a,b,a});}}
const ch=R.filter(r=>r.o!==r.w),back=ch.filter(r=>!SL(r.w));const T=(f)=>R.filter(f);
console.log('# RV52 which.js | chess.jsx '+E.SOURCE_MD5+' | '+(ids.length-skipped)+' games, '+plies+' positions, '+R.length+' slips of '+E.REV_AGAIN+' or more, searched again '+DX+' plies deeper'+(skipped?' ('+skipped+' games not whole)':''));
console.log('the deeper pair changes '+ch.length+' grades: '+back.length+' slips taken back, '+ch.filter(r=>SL(r.w)).length+' to another slip; to chess.com\'s own '+ch.filter(r=>r.cc===r.w).length+', away from it '+ch.filter(r=>r.cc===r.o).length);
const pn=(v)=>(v>=0?'+':'')+(v/100).toFixed(1);for(const r of ch)console.log('  '+(SL(r.w)?'      ':'BACK  ')+r.g.gid+' '+r.nm+(r.his?'':' (theirs)')+': '+r.o+' to '+r.w+' | chess.com '+r.cc+' | mover\'s '+pn(r.b)+' to '+pn(r.a)+', deeper '+pn(r.b+r.db)+' to '+pn(r.a+r.da)+' | A '+pn(r.A)+' B '+pn(r.B)+(r.F?' F':''));
const per=(k,ms)=>k+' searches, '+(k/(ids.length-skipped)).toFixed(1)+' a game, '+(ms/1000).toFixed(0)+' s';
const row=(name,f)=>{const s=T(f),pp=new Set(),po=new Set();let ms=0,mo=0;for(const r of s){for(const [p,m] of [[r.pb,r.mb],[r.pa,r.ma]]){const k=r.g.gid+'|'+p;if(!pp.has(k)){pp.add(k);ms+=m;}}
    const af=r.A>=r.B||r.F;const take=(p,m)=>{const k=r.g.gid+'|'+p;if(!po.has(k)){po.add(k);mo+=m;}};if(af){take(r.pa,r.ma);if(r.da>=E.REV_AGAIN||r.sw-r.da<E.REV_AGAIN)take(r.pb,r.mb);}else{take(r.pb,r.mb);if(-r.db>=E.REV_AGAIN||r.sw+r.db<E.REV_AGAIN)take(r.pa,r.ma);}}
  const hit=(L)=>L.filter(f).length;console.log(name.padEnd(26)+'| '+String(s.length).padStart(3)+' slips | finds '+hit(ch)+' of '+ch.length+' changes, '+hit(back)+' of '+back.length+' taken back | pair: '+per(pp.size,ms)+' | one first: '+per(po.size,mo));};
console.log('\nsign | slips picked | what it finds | cost');row('every slip',()=>true);for(const x of [50,100,150,200])row('A('+x+') or F',r=>r.A>=x||r.F);for(const x of [100,150,200])row('B('+x+')',r=>r.B>=x);for(const x of [50,100,150,200])row('A('+x+') or B('+x+') or F',r=>r.A>=x||r.B>=x||r.F);for(const h of [0.3,0.5])row('A or B of '+h+' of the swing, F',r=>r.A>=h*r.sw||r.B>=h*r.sw||r.F);
row('A(100) and B(100), or F',r=>(r.A>=100&&r.B>=100)||r.F);
/* THE SPIKE: a position whose score stands x or more away from the scores on BOTH sides of it, the same way, is searched again and takes the deeper score; the move
   into it and the move out of it are graded on that, everything else stays. One search a spike. */
console.log('\nspike: one position searched again, its deeper score used for the move into it and the move out of it');
for(const x of [100,150,200]){let k=0,ms=0,miss=0,fell=0,same=0;const got=new Set(),wrong=[];for(const g of G){const N=g.res.plies.length;if(!R.some(r=>r.g===g))continue;const n={evW:g.evW.slice(),ev2W:g.ev2W.slice(),bU:g.bU.slice(),aU:g.aU.slice()},X0=E.revPairs(g.res,g,null),r1=(i)=>E.revGradePly(g.res,X0,i,false,null).cls.label;const at=[];
    for(let p=1;p<N;p++){const v=c(g.evW[p]),l=c(g.evW[p-1]),t=c(g.evW[p+1]);if(!((v-l>=x&&v-t>=x)||(l-v>=x&&t-v>=x)))continue;const h=held[g.gid+'|'+p];if(!h){miss++;continue;}k++;ms+=h.ms;const w=c(h.w1);if(!((w-l>=x&&w-t>=x)||(l-w>=x&&t-w>=x)))fell++;n.evW[p]=h.w1;n.ev2W[p]=h.w2;n.bU[p]=h.b;n.aU[p]=h.alt;at.push(p-1,p);}
    const X2=E.revPairs(g.res,n,null);for(const i of new Set(at)){const w=E.revGradePly(g.res,X2,i,false,null).cls.label,o=r1(i),q=R.find(r=>r.g===g&&r.i===i);if(w!==o)got.add(g.gid+' '+i);if(q&&q.w===w&&q.o!==q.w)same++;if(!SL(o)&&SL(w))wrong.push(g.gid+' '+B.no(i,g.res.positions[i].turn)+g.sans[i]+' '+o+' to '+w);}}
  console.log('x '+x+': '+k+' spikes searched ('+(k/(ids.length-skipped)).toFixed(1)+' a game, '+(ms/1000).toFixed(0)+' s), '+fell+' fall | grades moved '+got.size+' | the deeper pair\'s own answer '+same+' of its '+ch.length+' | slips taken back '+back.filter(r=>got.has(r.g.gid+' '+r.i)).length+' of '+back.length+' | new slips '+wrong.length+(wrong.length?': '+wrong.join('; '):'')+(miss?' | '+miss+' spikes not on disk (no slip of 1.5 there)':''));}
console.log('WHICH-DONE');
