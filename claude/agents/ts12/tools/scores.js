'use strict';
// node scores.js <depth> <file of FENs, one a line; '#' starts a remark> [kpk] : every legal move of each position with the engine's score for the side to move (the best 9 printed),
// and with 'kpk' the app's king-and-pawn table against the engine on ten textbook positions and thirty drawn from the table. One engine, one thread; each line is written as it comes.
const fs=require('fs');const SF=require('./sf');const E=require(SF.ROOT+'/gates/engine-extract');
const san=(g,u)=>{const m=E.uciToMove(g,u);return m?E.makeMove(g,m).history.slice(-1)[0].san:u;};
(async()=>{const sf=SF.open();const depth=+process.argv[2];const fens=fs.readFileSync(process.argv[3],'utf8').split('\n').map(s=>s.trim()).filter(s=>s&&s[0]!=='#');
  for(const line of fens){const [fen,tag]=line.split('|').map(s=>s.trim());let g;try{g=E.fromFEN(fen);}catch(e){console.log('BAD FEN '+fen);continue;}const n=E.getLegal(g).length;if(!n||E.isInCheck(g.board,g.turn==='w'?'b':'w')){console.log('NOT A POSITION '+fen);continue;}
    const t=Date.now();const r=await sf.go(fen,{depth,multipv:Math.min(n,60)});
    console.log((tag?tag+'  ':'')+fen+'  ('+n+' moves, '+(Date.now()-t)+' ms, depth '+depth+')');
    console.log('  '+r.slice(0,9).map(x=>san(g,x.m)+' '+(x.mate!=null?'#'+x.mate:x.v.toFixed(2))+' ['+x.pv.slice(1,4).join(' ')+']').join('\n  '));}
  if(process.argv[4]==='kpk'){const tb=E.kpkNow();const sq=(s)=>'abcdefgh'[s&7]+(8-(s>>3));
    const fenOf=(w,b,p,t)=>{const B=Array.from({length:8},()=>Array(8).fill(''));B[w>>3][w&7]='K';B[b>>3][b&7]='k';B[p>>3][p&7]='P';return B.map(r=>{let o='',e=0;for(const c of r){if(c){if(e){o+=e;e=0;}o+=c;}else e++;}return o+(e||'');}).join('/')+' '+t+' - - 0 1';};
    const list=['8/8/3k4/8/3K4/3P4/8/8 b - - 0 1','8/8/3k4/8/3K4/3P4/8/8 w - - 0 1','4k3/8/4K3/4P3/8/8/8/8 w - - 0 1','4k3/8/4K3/4P3/8/8/8/8 b - - 0 1','8/4k3/8/4K3/4P3/8/8/8 w - - 0 1','8/4k3/8/4K3/4P3/8/8/8 b - - 0 1','7k/8/8/3P4/8/8/8/K7 w - - 0 1','6k1/8/8/3P4/8/8/8/K7 w - - 0 1','8/8/8/8/8/k7/P7/K7 w - - 0 1','7k/8/8/2P5/8/8/8/6K1 w - - 0 1','8/3k4/8/2K5/3P4/8/8/8 w - - 0 1'];
    let seed=20261224;const rnd=(n)=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed%n;};
    while(list.length<41){const w=rnd(64),b=rnd(64),p=8+rnd(48),t=rnd(2)?'w':'b';if(w===b||w===p||b===p)continue;const fen=fenOf(w,b,p,t);const g=E.fromFEN(fen);if(Math.max(Math.abs((w>>3)-(b>>3)),Math.abs((w&7)-(b&7)))<=1)continue;if(E.isInCheck(g.board,t==='w'?'b':'w'))continue;if(!E.getLegal(g).length)continue;list.push(fen);}
    let ok=0,bad=0;for(const fen of list){const g=E.fromFEN(fen);const v=E.kpkPlies(tb,g);const r=await sf.go(fen,{depth:22,multipv:1});const s=r[0];const w=(g.turn==='w'?1:-1)*(s?s.v:0);   // White's view
      const eng=w>=2?'win':Math.abs(w)<=0.5?'draw':'?';const tab=v<255?'win':'draw';const same=eng===tab;if(same)ok++;else bad++;
      console.log('kpk '+(same?'same ':'DIFFERS ')+fen+'  table '+tab+(v<255?' in '+v+' plies':'')+'  engine '+(s?(s.mate!=null?'#'+s.mate:s.v.toFixed(2)):'none')+' (White '+w.toFixed(2)+')');}
    console.log('kpk: '+ok+' the same, '+bad+' differ, of '+list.length);}
  sf.close();})();
