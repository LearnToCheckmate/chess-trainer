'use strict';
// BR11: THE PAIR OF GAME 43 WORKED THROUGH - 24...Qc1+ (chess.com Great, although the rook on b1 can take the queen) and 26...Qxa2 (chess.com
// Brilliant), with 25...Qxb1 between them. The game is not among the 196: the three moves are replayed from the position before 24...Qc1+.
// Numbers: BENCH = scratchpad b6/br10b.out (one position at a time, Hash 16; depths 16/18/20/22); APP = seat B4's f-b4c/cap.json, the
// six-ply fragment searched as its own short game on the app's cadence (so its table groups are not the real game's), Quick and Deep.
// For each: the shipped grade, what the gate saw, the grade when the Brilliant rule says no, and the two candidate tests.
// usage: node game43.js
const fs=require('fs');const L=require('./lib11');const W=process.env.BR11_W||(require('fs').existsSync(require('path').resolve(__dirname,'../../../../chess.jsx'))?require('path').resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');
const H=L.loadSet('H');let B4=null;try{B4=L.loadSet('B4');}catch(e){}
delete process.env.CT_SRC;const _w=process.stderr.write.bind(process.stderr);process.stderr.write=()=>true;const E=require(W+'/gates/engine-extract');process.stderr.write=_w;
const QF='rr5k/p5bp/6p1/Q1PN1p2/P2P4/2N1P3/Rp1q1PPP/1R4K1 b - - 0 24',QS='Qc1+ Nd1 Qxb1 Nc3 Qxa2 Nxa2'.split(' ');
const bySan=(g,s)=>{for(const mv of E.getLegal(g)){if(E.cleanSAN(E.toSAN(g,mv,E.applyMove(g.board,mv)))===E.cleanSAN(s))return mv;}return null;};
const pos=[E.fromFEN(QF)],pl=[];for(const s of QS){const m=bySan(pos[pos.length-1],s);pl.push(m);pos.push(E.makeMove(pos[pos.length-1],m));}
const P=L.PICKED(),S1q=L.PICKED({sacKey:'S1q'}),R1=L.PICKED({sacKey:'R1'}),BOTH=L.PICKED({sacKey:'S1qR1'});
console.log('# BR11 game43.js | chess.jsx '+E.SOURCE_MD5+' | position before 24...Qc1+: '+QF);
for(const [name,i,cc] of [['24...Qc1+',0,'Great'],['25...Qxb1',2,'(not sent)'],['26...Qxa2',4,'Brilliant']]){console.log('\n## '+name+' - chess.com: '+cc);
  for(const S of [H,B4]){if(!S)continue;for(const D of S.depths){const x=S.R.Q[name]&&S.R.Q[name][D];if(!x||x.miss)continue;const q=S.R.Q[name]['16'];
    const h={positions:pos,i,prevMove:i>0?pl[i-1]:null,prevDrop:0};const nb=E.sfGradePly(pos[i],pl[i],x.before,x.after,x.w2,x.best,null,()=>false,3,false,h).cls.label;
    console.log('  '+(S.name==='H'?'bench':'app  ')+' '+L.LEVEL[D].padEnd(7)+' today (A) '+x.label+' | picked rule '+(P(x,q)?'Brilliant':nb)+' | with the queen test '+(S1q(x,q)?'Brilliant':nb)+' | with both tests '+(BOTH(x,q)?'Brilliant':nb)+' | mover '+L.sg(x.evB)+' > '+L.sg(x.evA)+', best other move '+L.sg(x.evN)+', gave up '+L.r2(x.lossWin)+'%'+(x.wasBest?' (first choice)':' (engine prefers '+x.best+')')+' | gate: sacrifice '+(x.isSac3?'yes':'no')+', given '+x.given+', could already be won where it stood for '+x.originPre+', exchange on its square played out loses '+(x.LS==null?'-':x.LS));}}}
