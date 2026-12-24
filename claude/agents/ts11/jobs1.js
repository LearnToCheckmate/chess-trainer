// the positions of every candidate, at each of his moves
const T=require('./tactic-rules.js'),fs=require('fs');const WT='/home/user/chess-trainer/.claude/worktrees/agent-a252f52c1e75f7be1/gates/pairs/.work/b14ts';const E=require(WT+'/gates/engine-extract.js');
const rows=JSON.parse(fs.readFileSync('rows.json','utf8'));const MATES=['Back-rank mate','Smothered mate'];const out=[];const ids=new Set();
for(const n of T.ORDER){const a=rows.filter(r=>r.t[n]&&r.n<=3&&(MATES.includes(n)||r.t[n].k===0||['Double check','Decoy','Deflection','Discovered check'].includes(n))).sort((x,y)=>x.r-y.r);const cap={'Fork':34,'Pin':33,'Skewer':29,'Discovered attack':34,'Back-rank mate':40,'Double attack':35,'Hanging piece':43}[n]||40;a.slice(0,cap).forEach(r=>ids.add(r.id));}
for(const id of ids){const r=rows.find(x=>x.id===id);const w=T.walk(E,r);w.forEach((e,k)=>out.push({k:id+':'+k,fen:E.toFEN(e.g)}));}
fs.writeFileSync('jobs1.json',JSON.stringify(out));console.log(ids.size,'puzzles',out.length,'positions');
