process.env.CT_EXTRACT_ALLOW_STALE='1';const W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/';const E=require(W+'gates/engine-extract');
const C=[['r1bq1rk1/ppppbppp/2n1p3/3nP3/3P3P/3B1N2/PPP2PP1/RNBQK2R w KQ - 1 7','d3h7'],['3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 2 13','d1d7'],
 ['2kr3r/pp1nqppp/2p1pn2/8/5B2/2P2Q2/PP2BPPP/3R1RK1 w - - 0 16','f3c6'],['2kr3r/pp1nqpp1/2p1pn1p/8/5B2/2P2Q1P/PP2BPP1/3R1RK1 w - - 0 17','f3c6'],['2krr3/pp1nqpp1/2p1pn1p/8/5B2/2P2Q1P/PP2BPP1/3RR1K1 w - - 2 18','f3c6']];
(async()=>{const SF=require(W+'functions/sfnode.js');const e=await SF.openEngine();let L=[];e.onLine(l=>L.push(l));const go=(fen,d)=>new Promise(r=>{L=[];e.send('ucinewgame');e.send('setoption name MultiPV value 3');e.send('position fen '+fen);e.send('go depth '+d);const t=setInterval(()=>{if(L.some(x=>/^bestmove/.test(x))){clearInterval(t);const R={};for(const x of L){const q=/^info .*\bdepth (\d+) .*multipv (\d+) .*score (cp|mate) (-?\d+).* pv (.*)$/.exec(x);if(q&&!/bound/.test(x))R[q[2]]=q[3]+' '+q[4]+' '+q[5].split(' ').slice(0,7).join(' ');}r(R);}},10);});
 e.send('uci');e.send('isready');await new Promise(r=>setTimeout(r,300));
 for(const [f,u] of C){const g=E.fromFEN(f),m=E.uciToMove(g,u);if(!m){console.log('illegal',f,u);continue;}const san=E.toSAN(g,m,E.applyMove(g.board,m));const R=await go(f,16);console.log(san,'|',JSON.stringify(R),'| status',E.getStatus(g));
  try{console.log('   kind',E.brilKind?E.brilKind({fen:f,uci:u,label:'Brilliant'}):'-');}catch(x){console.log('   kind?',x.message);}}
 e.quit&&e.quit();process.exit(0);})();
