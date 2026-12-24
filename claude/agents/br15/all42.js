// BR15: every Brilliant played (both sides) and every one missed (both sides; `mine` marks his) over the 42 games, by the app's own grader, with the review's own line and score
const fs=require('fs'),T=require('path').resolve(process.argv[2]||'.');const B=require(T+'/claude/agents/brilliant/br8/lib8.js');const E=B.engine(null);
const out=[];const G=B.games42(E).games;let n=0;
for(const g of G){const N=g.res.plies.length;
  for(let i=0;i<N;i++){const pos=g.res.positions[i],a=B.gradePly(E,g,i,undefined,true),mc=pos.turn;
    const base={gid:'g'+B.IDS.noOf(g.gid),i,no:Math.floor(i/2)+1,side:mc,mine:mc===g.uc,fen:E.toFEN(pos)};
    if(a.cls.label==='Brilliant'){const m=g.res.plies[i].move,u=B.uciOf(E,m);out.push({...base,kind:'played',san:g.sans[i],uci:u,line:[u].concat(g.pv[i+1]||[]),lineBest:g.pv[i],score:g.evW[i+1],gate:a.gate,motifs:a.motifs,forkT:a.forkT,evalAfter:a.evalAfter});}
    else if(a.mbril){const m=a.mbril.move,u=B.uciOf(E,m);out.push({...base,kind:'missed',san:a.mbril.san,uci:u,line:g.pv[i],score:g.evW[i],gate:a.mbril.gate,motifs:E.moveMotifs(pos,m),forkT:E.forkTargets(pos,m),evalAfter:a.evalBefore,played:g.sans[i]});}}
  n++;}
fs.writeFileSync(__dirname+'/out/all42.json',JSON.stringify(out));const c={};for(const r of out){const k=r.kind+(r.mine?' his':' theirs');c[k]=(c[k]||0)+1;}console.log(n+' games',JSON.stringify(c));
