// node eng.js jobs.json out.jsonl depth mpv seconds : asks the repository's Stockfish (one thread) about each position not in out.jsonl yet (a job's own d and mpv go before the call's); stops after so many seconds, exit 3 when some are left
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');const ROOT='/home/user/chess-trainer/.claude/worktrees/agent-a252f52c1e75f7be1/gates/pairs/.work/b14ts';
const [,,J,O,D0,M0,T]=process.argv;const depth=+D0||18,mpv=+M0||2,until=Date.now()+(+T||240)*1000;
const jobs=JSON.parse(fs.readFileSync(J,'utf8')).map(j=>({d:depth,mpv,...j}));const have=new Set();if(fs.existsSync(O))for(const l of fs.readFileSync(O,'utf8').split('\n'))if(l){try{const r=JSON.parse(l);have.add(r.fen+'|'+r.d+'|'+r.mpv);}catch(e){}}
const seen=new Set(),todo=jobs.filter(j=>{const k=j.fen+'|'+j.d+'|'+j.mpv;if(have.has(k)||seen.has(k))return false;seen.add(k);return true;});
if(!todo.length){console.log('nothing left');process.exit(0);}
const p=spawn('node',[path.join(ROOT,'stockfish-18-lite-single.js')],{cwd:ROOT});let buf='',res=null,ls=[];
p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(/^info .* pv /.test(l)&&!/bound/.test(l)){const m=/multipv (\d+)/.exec(l);ls[(m?+m[1]:1)-1]=l;}if((/^bestmove/.test(l)||l==='uciok'||l==='readyok')&&res){const r=res;res=null;r();}}});
const say=s=>p.stdin.write(s+'\n'),w=()=>new Promise(r=>{res=r;});
(async()=>{say('uci');await w();say('setoption name Hash value 64');say('isready');await w();let n=0,m=0;
  for(const j of todo){if(Date.now()>until)break;if(j.mpv!==m){m=j.mpv;say('setoption name MultiPV value '+m);}ls=[];say('ucinewgame');say('position fen '+j.fen);const x=w();say('go depth '+j.d);await x;
    fs.appendFileSync(O,JSON.stringify({fen:j.fen,d:j.d,mpv:j.mpv,k:j.k,L:ls.filter(Boolean).map(l=>{const s=/score (cp|mate) (-?\d+)/.exec(l),pv=/ pv (.*)$/.exec(l)[1].split(' ');return {m:pv[0],[s[1]]:+s[2],pv:pv.slice(0,8)};})})+'\n');n++;}
  p.kill();console.log(n+' asked, '+(todo.length-n)+' left');process.exit(todo.length-n?3:0);})();
