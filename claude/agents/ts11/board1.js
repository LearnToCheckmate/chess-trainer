// by the board alone: moves in his games' positions that fork with a pawn or give a double check, whatever they are worth
const fs=require('fs');const WT='/home/user/chess-trainer/.claude/worktrees/agent-a252f52c1e75f7be1/gates/pairs/.work/b14ts';const E=require(WT+'/gates/engine-extract.js'),T=require('./tactic-rules.js');
const J=JSON.parse(fs.readFileSync('jobsG.json','utf8'));const t0=Date.now();const got={P:[],D:[]};
for(const j of J){const g=E.fromFEN(j.fen);const c=g.turn;for(const m of E.getLegal(g)){const p=g.board[m.fr][m.fc];const nb=E.applyMove(g.board,m);const san=()=>E.toSAN(g,m,nb);
    if(p.t==='p'&&!m.promo){const ts=T.bears(nb,[m.tr,m.tc]).filter(q=>{const x=nb[q[0]][q[1]];return x&&x.c!==c&&x.t!=='p';});if(ts.length>=2)got.P.push(j.k+' '+san()+' '+ts.map(q=>nb[q[0]][q[1]].t).join(''));}
    const K=T.king(nb,c==='w'?'b':'w');if(T.guards(nb,K,c).length>=2)got.D.push(j.k+' '+san());}}
console.log('pawn forks',got.P.length,got.P.join(' | '));console.log('double checks',got.D.length,got.D.join(' | '));console.log((Date.now()-t0)+' ms');
