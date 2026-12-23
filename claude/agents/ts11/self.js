// node self.js seconds seedstart : games of our own. From the opening of one of his stored games the engine plays on for both sides, now and then a weaker move; each position's best line is read
// against the rules, and a clear one (at depth 7, a pawn and a half better than the next move) is written to self.jsonl with its position
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');const ROOT='/home/user/chess-trainer/.claude/worktrees/agent-a252f52c1e75f7be1/gates/pairs/.work/b14ts';const E=require(ROOT+'/gates/engine-extract.js'),T=require('./tactic-rules.js'),{fit,find,VAL}=require('./fit.js');
const [,,SEC,SEED]=process.argv;const until=Date.now()+(+SEC||240)*1000;const starts=JSON.parse(fs.readFileSync('jobsG.json','utf8')).filter(j=>{const p=+j.k.split(':')[1];return p>=9&&p<=18;});
const ST='self.state';let n=fs.existsSync(ST)?+fs.readFileSync(ST,'utf8'):(+SEED||1);const NAMES=['Pawn fork','Double check','Decoy','Deflection','Hanging piece','Smothered mate','Discovered check','Fork','Back-rank mate'];
const p=spawn('node',[path.join(ROOT,'stockfish-18-lite-single.js')],{cwd:ROOT});let buf='',res=null,ls=[];
p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(/^info .* pv /.test(l)&&!/bound/.test(l)){const m=/multipv (\d+)/.exec(l);ls[(m?+m[1]:1)-1]=l;}if((/^bestmove/.test(l)||l==='uciok'||l==='readyok')&&res){const r=res;res=null;r();}}});
const say=s=>p.stdin.write(s+'\n'),w=()=>new Promise(r=>{res=r;});const rng=(s)=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
(async()=>{say('uci');await w();say('setoption name MultiPV value 5');say('setoption name Hash value 32');say('isready');await w();let pos=0,got=0,games=0;
  while(Date.now()<until){const r=rng(n*7919);let g=E.fromFEN(starts[Math.floor(r()*starts.length)].fen);say('ucinewgame');for(let i=0;i<90&&Date.now()<until;i++){const lg=E.getLegal(g);if(lg.length<2||E.getStatus(g)==='checkmate')break;const fen=E.toFEN(g);ls=[];say('position fen '+fen);const x=w();say('go depth 7');await x;pos++;
      const L=ls.filter(Boolean).map(l=>{const s=/score (cp|mate) (-?\d+)/.exec(l),pv=/ pv (.*)$/.exec(l)[1].split(' ');return {m:pv[0],[s[1]]:+s[2],pv:pv.slice(0,8)};});if(!L.length)break;const a=VAL(L[0]),b=L[1]?VAL(L[1]):-99999;
      if(a-b>=150&&a>=120&&b<=260){for(const f of fit(E,T,{fen,L},NAMES)){if(f.n==='Hanging piece'&&(got>400||f.gap<300))continue;fs.appendFileSync('self.jsonl',JSON.stringify(Object.assign({k:'S'+n+':'+i},f))+'\n');got++;}}
      if(Math.abs(a)>900)break;
      // the move played: mostly near the best, now and then a slip, as people do
      const t=r()<0.22?220:70,ws=L.map(l=>Math.exp(Math.max(-12,(VAL(l)-a)/t))),sum=ws.reduce((x,y)=>x+y,0);let q=r()*sum,k=0;while(k<ws.length-1&&(q-=ws[k])>0)k++;let mv=find(E,g,L[k].m);if(r()<0.05)mv=lg[Math.floor(r()*lg.length)];if(!mv)break;g=E.makeMove(g,mv);}
    n++;games++;fs.writeFileSync(ST,String(n));}
  p.kill();console.log(games,'games',pos,'positions',got,'kept');process.exit(3);})();
