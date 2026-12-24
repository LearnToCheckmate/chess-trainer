'use strict';
// node scan.js <depth> <fen> [<fen>...] : every legal move of each position with the engine's score for the side to move
const SF=require('./sf');const E=require(SF.ROOT+'/gates/engine-extract');
const san=(g,u)=>{const m=E.uciToMove(g,u);return m?E.toSAN(g,m,E.applyMove(g.board,m)):u;};
(async()=>{const sf=SF.open();const depth=+process.argv[2];for(const fen of process.argv.slice(3)){const g=E.fromFEN(fen);const n=E.getLegal(g).length;const t=Date.now();const r=await sf.go(fen,{depth,multipv:Math.min(n,60)});
  console.log(fen+'  ('+n+' moves, '+(Date.now()-t)+' ms, depth '+depth+')');
  console.log('  '+r.map(x=>san(g,x.m)+' '+(x.mate!=null?'#'+x.mate:x.v.toFixed(2))+' ['+x.pv.slice(1,4).join(' ')+']').join('\n  '));}
  sf.close();})();
