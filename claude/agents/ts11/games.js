// the positions of his 40 stored games (no names kept): one a ply from move 5 on, the side to move, for the harvest
const fs=require('fs');const WT='/home/user/chess-trainer/.claude/worktrees/agent-a252f52c1e75f7be1/gates/pairs/.work/b14ts';const E=require(WT+'/gates/engine-extract.js');
const txt=fs.readFileSync(WT+'/gates/fixtures/kunal/kunal-40.pgn','utf8');const gs=txt.split(/\n(?=\[Event )/).filter(x=>x.trim());
const out=[],seen=new Set();let bad=0,ply=0;
gs.forEach((g,gi)=>{const body=g.split('\n').filter(l=>!l.startsWith('[')).join(' ').replace(/\{[^}]*\}/g,' ');const toks=body.split(/\s+/).filter(t=>t&&!/^\d+\.+$/.test(t)&&!/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t)).map(t=>t.replace(/^\d+\.+/,'').replace(/[!?]+$/,'')).filter(Boolean);
  let s=E.initGame();for(let i=0;i<toks.length;i++){const m=E.findMoveBySAN(s,toks[i]);if(!m){bad++;console.log('game',gi,'ply',i,'?',toks[i]);break;}s=E.makeMove(s,m);ply++;
    if(i<8)continue;const st=E.getStatus(s);if(st==='checkmate'||st==='stalemate')break;const fen=E.toFEN(s);const key=fen.split(' ').slice(0,4).join(' ');if(seen.has(key))continue;seen.add(key);if(E.getLegal(s).length<4)continue;out.push({k:'G'+gi+':'+(i+1),fen});}});
fs.writeFileSync('jobsG.json',JSON.stringify(out));console.log(gs.length,'games',ply,'plies',out.length,'positions',bad,'not read');
