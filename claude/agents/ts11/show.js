// node show.js id id ...  : the board and the line, with what each rule says at each of his moves
const WT='/home/user/chess-trainer/.claude/worktrees/agent-a252f52c1e75f7be1/gates/pairs/.work/b14ts';const E=require(WT+'/gates/engine-extract.js');const T=require('./tactic-rules.js');const rows=JSON.parse(require('fs').readFileSync(__dirname+'/rows.json','utf8'));
const G={p:'p',n:'n',b:'b',r:'r',q:'q',k:'k'};
for(const id of process.argv.slice(2)){const r=rows.find(x=>x.id===id);if(!r){console.log(id,'?');continue;}const w=T.walk(E,r);let line=[];r.sol.forEach((s,i)=>{line.push(s);if(r.reply[i])line.push('('+r.reply[i]+')');});
  const b=E.fromFEN(r.fen).board;console.log('== '+id+' '+r.r+' '+r.m+' | '+r.fen.split(' ').slice(0,2).join(' ')+' | '+line.join(' '));
  if(process.env.B)for(let y=0;y<8;y++)console.log('   '+(8-y)+' '+b[y].map(p=>p?(p.c==='w'?G[p.t].toUpperCase():G[p.t]):'.').join(' '));
  for(let k=0;k<w.length;k++)for(const n of T.ORDER){const y=T.KIND[n](w,k);if(y)console.log('   '+(k+1)+' '+n+': '+y);}}
