// claude/agents/probes/557-ls11-first-move-look.js (LS11 assessment, #557, batch 18, seat B9; node only, no browser, no app code).
// Two Bishops Mate's first note says "(Bc4+ mates faster here; the wall is the method to learn.)". What the app's own engine build
// (stockfish-18-lite-single, started in node the way gates/regress/349-free-defender-relook.js starts it) reads at a fixed node count:
// the start position, the position after the book's 1.Be5, and the position after 1.Bc4+. A score is from the side to move.
//   node claude/agents/probes/557-ls11-first-move-look.js [nodes] [tree]      (default 12000000 nodes; the tree is found from this file's place when it sits in claude/agents/probes)
'use strict';
const cp=require('child_process'),path=require('path');
const NODES=+(process.argv[2]||12000000);
const WT=process.argv[3]||process.env.LS11_WT||path.resolve(__dirname,'..','..','..');
const SF=path.join(WT,'stockfish-18-lite-single.js');
const POS=[['the start position, White to move','8/8/4k3/8/3BK3/8/4B3/8 w - - 0 1'],
           ['after the book\'s 1.Be5, Black to move','8/8/4k3/4B3/4K3/8/4B3/8 b - - 0 1'],
           ['after 1.Bc4+, Black to move','8/8/4k3/8/2BBK3/8/8/8 b - - 0 1']];
function engine(){const p=cp.spawn(process.execPath,[SF],{stdio:['pipe','pipe','ignore']});let buf='',waiter=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(waiter)waiter(l);}});
  const send=s=>p.stdin.write(s+'\n');const until=f=>new Promise(r=>{waiter=l=>{if(f(l)){waiter=null;r(l);}};});
  return {async init(){send('uci');await until(l=>l==='uciok');send('setoption name Hash value 64');send('isready');await until(l=>l==='readyok');},
    go(fen,nodes){return new Promise(res=>{let last=null;waiter=l=>{if(l.startsWith('info')&&l.indexOf(' score ')!==-1&&!/ multipv [2-9]/.test(l))last=l;
        else if(l.startsWith('bestmove')){waiter=null;const mm=/score mate (-?\d+)/.exec(last||''),cm=/score cp (-?\d+)/.exec(last||''),d=/ depth (\d+)/.exec(last||''),n=/ nodes (\d+)/.exec(last||''),pi=(last||'').indexOf(' pv ');
          res({best:l.split(/\s+/)[1],mate:mm?+mm[1]:null,cp:cm?+cm[1]:null,depth:d?+d[1]:null,nodes:n?+n[1]:null,pv:pi>=0?last.slice(pi+4).trim().split(/\s+/).slice(0,8).join(' '):''});}};
      send('ucinewgame');send('position fen '+fen);send('go nodes '+nodes);});},
    quit(){try{send('quit');}catch(e){}try{p.kill();}catch(e){}}};}
(async()=>{console.log('engine',SF,'| go nodes',NODES,'| Hash 64 | a score is from the side to move: "mate -N" = the side to move is mated in N');
  const e=engine();await e.init();
  for(const [what,fen] of POS){const t=Date.now();const r=await e.go(fen,NODES);console.log(what,'|',fen,'|',JSON.stringify(r),'|',((Date.now()-t)/1000).toFixed(1)+'s');}
  e.quit();process.exit(0);})();
