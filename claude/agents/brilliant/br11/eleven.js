'use strict';
// BR11: THE ELEVEN MOVES our rule calls Brilliant and chess.com does not - the harness's nine and the two more on the app's own numbers - with
// the numbers behind each reading, per set of engine numbers and level. usage: node eleven.js
const L=require('./lib11');const H=L.loadSet('H');let B4=null,APP=null;try{B4=L.loadSet('B4');}catch(e){}try{APP=L.loadSet('APP');}catch(e){}
const K=['184869895938:47','174433078044:28','185887758904:35','185958880758:33','1035761290:28','185328827408:58','185887758904:39','186035936376:34','1035761290:58','173897575624:42','174037540186:21'];
const P=L.PICKED(),A=L.RULES.A;
const line=(S,D,k)=>{const x=S.R.K[D].find(z=>L.key(z)===k),q=S.Q16[k];if(!x||x.miss)return null;
  return (S.name==='H'?'harness':S.name==='B4'?'app (B4)':'app (all)').padEnd(9)+' '+L.LEVEL[D].padEnd(7)+' A '+L.yn(A(x,q))+' picked '+L.yn(P(x,q))+' | mover '+L.sg(x.evB)+' > '+L.sg(x.evA)+' | best other move '+L.sg(x.evN)+' | gave up '+L.r2(x.lossWin)+'% ('+x.loss+' cp)'+(x.wasBest?', the engine\'s first choice':', engine prefers '+x.best);};
console.log('# BR11 eleven.js | chess.jsx '+H.R.chessJsxMd5+' | harness: '+H.depths.map(D=>L.LEVEL[D]+' '+H.R.caches[D].md5).join(', ')+(B4?' | B4 cadence numbers '+B4.R.caches['16'].md5:'')+(APP?' | app-cadence search '+APP.R.caches['16'].md5:''));
for(const k of K){const x=H.Q16[k];console.log('\n## '+L.nm(x)+' vs '+L.opp(x)+' ('+(L.byKunal(x)?'his move':'the opponent\'s move')+', game '+x.gid+', ply '+x.i+') - chess.com: '+L.LET[L.cc(x)]);
  console.log('   board: '+x.fen+' | the gate: '+(x.arm==='land'?'puts':'leaves')+' the '+({q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'})[x.gT]+' on '+x.gSq+(x.capT?', taking a '+({q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'})[x.capT]:'')+'; given '+x.given+', counted '+x.sac+'; could already be won where it stood for '+x.originPre+'; material before the move '+(x.matDiff>=0?'+':'')+x.matDiff+'; exchange on its square played out loses '+x.LS+(x.tfb?'; taking it wins '+x.tfb.won+' and costs the taker '+x.tfb.back+' by a threat the move made':'')+(x.mot?'; taking it allows mate in one':''));
  console.log('   engine line after it (harness Quick): '+x.pvAfter.join(' '));
  for(const D of H.depths){const s=line(H,D,k);if(s)console.log('   '+s);}
  if(B4)for(const D of B4.depths){const s=line(B4,D,k);if(s)console.log('   '+s);}
  if(APP){const s=line(APP,'16',k);if(s)console.log('   '+s);}}
