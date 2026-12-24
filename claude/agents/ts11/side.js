// node side.js id id ... : boards side by side, four a row, with the line under each
const WT='/home/user/chess-trainer/.claude/worktrees/agent-a252f52c1e75f7be1/gates/pairs/.work/b14ts';const E=require(WT+'/gates/engine-extract.js');const rows=JSON.parse(require('fs').readFileSync(__dirname+'/rows.json','utf8'));
let own=[];try{own=JSON.parse(require('fs').readFileSync(__dirname+'/own.json','utf8'));}catch(e){}
const L=process.argv.slice(2).map(id=>rows.find(x=>x.id===id)||own.find(x=>x.id===id)).filter(Boolean);const W=34;
for(let i=0;i<L.length;i+=4){const R=L.slice(i,i+4);const bs=R.map(r=>E.fromFEN(r.fen).board);console.log(R.map(r=>(r.id+' '+r.r+' '+(r.fen.split(' ')[1]==='w'?'White':'Black')+' '+r.m.slice(0,14)).padEnd(W)).join(''));
  for(let y=0;y<8;y++)console.log(bs.map(b=>((8-y)+' '+b[y].map(p=>p?(p.c==='w'?p.t.toUpperCase():p.t):'.').join(' ')).padEnd(W)).join(''));
  console.log(R.map(r=>{const l=[];r.sol.forEach((s,k)=>{l.push(s);if(r.reply[k])l.push('('+r.reply[k]+')');});return l.join(' ').slice(0,W-2).padEnd(W);}).join('')+'\n');}
