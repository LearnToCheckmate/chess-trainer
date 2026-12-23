'use strict';
// BR11: RV34's 21-move changed-grade list (claude/agents/bench/grading-convergence-549.log, rule 1 -> rule 2 at #549), as each move stands
// today: chess.com's own grade where we hold the saved review, and whether the picked rule calls it Brilliant (harness numbers, four levels;
// B4's app-cadence numbers where it has the move). usage: node rv34.js
const fs=require('fs');const L=require('./lib11');const W=process.env.BR11_W||(require('fs').existsSync(require('path').resolve(__dirname,'../../../../chess.jsx'))?require('path').resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');
const H=L.loadSet('H');let B4=null;try{B4=L.loadSet('B4');}catch(e){}
const lines=fs.readFileSync(W+'/claude/agents/bench/grading-convergence-549.log','utf8').split('\n').filter(l=>/^\s+\d+ ply \d+ .*-> Brilliant$/.test(l));
console.log('# RV34\'s changed-grade list: '+lines.length+' moves became Brilliant under rule 2 at #549 | today: the picked rule on harness numbers Quick/Deep/Deeper/Deepest'+(B4?' ; B4 app cadence Quick/Deep':''));
const P=L.PICKED();let cb=0,ex=0,gone=0,nosave=0;
for(const l of lines){const m=/^\s+(\d+) ply (\d+) (\S+) \(([^)]*)\): (\S+) -> Brilliant/.exec(l);const k=m[1]+':'+m[2];const q=H.Q16[k];const cc=L.CC[m[1]]?L.LET[L.CC[m[1]].grades[+m[2]]]:null;
  const v=q?H.depths.map(D=>L.yn(P(H.R.K[D].find(x=>L.key(x)===k),q))).join(''):'not a candidate today';
  const b=B4&&B4.Q16[k]&&!B4.Q16[k].miss?B4.depths.map(D=>L.yn(P(B4.R.K[D].find(x=>L.key(x)===k),B4.Q16[k]))).join(''):'-';
  const now=q&&/Y/.test(v);if(!cc)nosave++;else if(cc==='Brilliant')cb++;else if(now)ex++;else gone++;
  console.log(' '+m[1]+' '+m[3]+' ('+m[4]+') | #549: '+m[5]+' -> Brilliant | chess.com: '+(cc||'no saved review')+' | picked rule today: '+v+(B4?' ; app '+b:'')+(q&&!q.miss?' | Quick: gave up '+L.r2(q.lossWin)+'%, mover '+L.sg(q.evB)+' > '+L.sg(q.evA):''));}
console.log('# of the '+lines.length+': chess.com Brilliant '+cb+' | chess.com graded otherwise and the picked rule still calls it Brilliant '+ex+' | chess.com otherwise and no longer Brilliant '+gone+' | no saved review '+nosave);
