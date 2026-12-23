'use strict';
// the Back probe on the gate's own driver: what is in front after each press, for every step. OUT=<file> [ONLY=<re>] [BUDGET=120]
const BK=require('/home/user/chess-trainer/.claude/worktrees/agent-a049d9ea570b99802/gates/drive/back');const fs=require('fs');
const OUTF=process.env.OUT,done=fs.existsSync(OUTF)?JSON.parse(fs.readFileSync(OUTF,'utf8')):{};const t0=Date.now(),B=+(process.env.BUDGET||120)*1000,re=process.env.ONLY?new RegExp(process.env.ONLY):null,sets=(process.env.SETS||'out,rev,in').split(',');
(async()=>{for(const set of BK.SETS){if(!sets.includes(set.id))continue;const ks=set.steps.filter(x=>!(x.k in done)&&(!re||re.test(x.k)));if(!ks.length||Date.now()-t0>B)continue;const b=await BK.start(set,'bk2');
  for(const x of ks){if(Date.now()-t0>B)break;let r;try{r=await BK.walk(b,x);}catch(e){r={err:String(e&&e.message||e).split('\n')[0].slice(0,220)};}r.errs=b.errs.slice(0,2);b.errs.length=0;done[x.k]=r;fs.writeFileSync(OUTF,JSON.stringify(done,null,1));
    console.log('BACK '+x.k+' -> '+(r.err?'STOPPED '+r.err:r.up+' | '+r.chain.join(' > '))+(r.errs.length?' ERRS '+JSON.stringify(r.errs):''));}
  await b.close();}
 console.log('BACK END '+Math.round((Date.now()-t0)/1000)+' s');process.exit(0);})();
