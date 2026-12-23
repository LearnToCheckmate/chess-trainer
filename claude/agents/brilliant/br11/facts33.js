'use strict';
// BR11: what chess.com's 33 Brilliants in the 42 saved reviews have in common on our numbers - the widths each published clause would need.
// usage: node facts33.js [H|B4|APP]
const L=require('./lib11');const S=L.loadSet(process.argv[2]||'H');
console.log('# BR11 facts33.js | set '+S.name+' | chess.jsx '+S.R.chessJsxMd5+' | '+S.depths.map(D=>L.LEVEL[D]+' '+S.R.caches[D].md5).join(', '));
for(const D of S.depths){const B=S.R.K[D].filter(x=>L.cc(x)==='!'&&!x.miss);const mx=(f)=>B.reduce((a,x)=>f(x)>f(a)?x:a,B[0]),mn=(f)=>B.reduce((a,x)=>f(x)<f(a)?x:a,B[0]);
  const a=mx(x=>x.lossWin),b=mn(x=>x.evA),c=mx(x=>x.evN==null?-999:x.evN);
  console.log('\n'+L.LEVEL[D]+': '+B.length+' of the 33 have numbers');
  console.log('  the engine\'s first choice: '+B.filter(x=>x.wasBest).length+' | gives up most: '+L.nm(a)+' ('+L.opp(a)+') '+L.r2(a.lossWin)+'% | over 3.68%: '+B.filter(x=>x.lossWin>=3.6754).map(x=>L.nm(x)+' '+L.r2(x.lossWin)).join(', '));
  console.log('  mover worst off after the move: '+L.nm(b)+' ('+L.opp(b)+') '+L.sg(b.evA)+' | under 0: '+B.filter(x=>x.evA<0).map(x=>L.nm(x)+' '+L.sg(x.evA)).join(', '));
  console.log('  without the move (the best other move): +3 or more '+B.filter(x=>x.evN!=null&&x.evN>=3).length+', +5 or more '+B.filter(x=>x.evN!=null&&x.evN>=5).length+', +7 or more '+B.filter(x=>x.evN!=null&&x.evN>=7).length+' | highest: '+L.nm(c)+' '+L.sg(c.evN)+' | at +3 or more: '+B.filter(x=>x.evN!=null&&x.evN>=3).map(x=>L.nm(x)+' '+L.sg(x.evN)).join(', '));
  console.log('  material before the move, mover ahead by: '+[...new Set(B.map(x=>x.matDiff))].sort((p,q)=>p-q).map(m=>m+': '+B.filter(x=>x.matDiff===m).length).join(', '));
  console.log('  the gate\'s sacrifice: the piece is put where it can be taken '+B.filter(x=>x.arm==='land').length+', left where it can be taken '+B.filter(x=>x.arm==='hang').length+' | sacrifice test fails at this level: '+B.filter(x=>!x.isSac3).map(L.nm).join(', '));
  if(B[0].L)console.log('  in the engine\'s own line after the move: the mover ends 2+ points down (or mates after being down) '+B.filter(x=>x.L&&x.L.shows).length+'; is 2+ down at some point and wins it back '+B.filter(x=>x.L&&!x.L.shows&&x.L.any).length+'; is never down (the piece is not taken in the line) '+B.filter(x=>x.L&&!x.L.any).length);
  console.log('  exchange on the landing square played out (LS) among the '+B.filter(x=>x.arm==='land').length+' put-where-taken: loses 2+ '+B.filter(x=>x.arm==='land'&&x.LS>=2).length+', loses 1 '+B.filter(x=>x.arm==='land'&&x.LS===1).length+', loses nothing '+B.filter(x=>x.arm==='land'&&x.LS<=0).map(L.nm).join(', '));}
