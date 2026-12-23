'use strict';
// RV52 level.js - WHAT THE SECOND LOOK ADDS TO A REVIEW'S TIME, at a level, on his own games: the whole server review (functions/review-run.js, the app's own
// steps and commands on the app's own engine, one engine) with every search timed, so the share of the time each step takes does not depend on the machine.
// usage: BR11_DATA=<folder> RV_TREE=<tree with RV52 in it, default this one> node level.js <level 0-3> <game id,...>      -> a line a game, out/level-<n>.jsonl appended
const fs=require('fs'),path=require('path');const B=require('../brilliant/br8/lib8.js');const T=process.env.RV_TREE||B.W;const RUN=require(path.join(T,'functions/review-run.js')),C=require(path.join(T,'functions/review-core.gen.js')),{openEngine}=require(path.join(T,'functions/sfnode.js'));
const LV=+process.argv[2]||0,IDS=(process.argv[3]||'').split(',').filter(Boolean),OUT=process.env.RV_OUT||path.join(__dirname,'out','level-'+LV+'.jsonl');
(async()=>{console.log('# RV52 level.js | '+C.REV_DEPTHS[LV].name+' (depth '+(16+C.REV_DEPTHS[LV].dx)+', second look '+(16+C.REV_DEPTHS[LV].dx+C.REV_AGAIN_DX)+') | review core '+C.SOURCE_MD5+' GRADE_VER '+C.GRADE_VER);
  for(const id of IDS){const e=await openEngine();const log=[];let cur=null;const eng={send:(c)=>{const m=/^go depth (\d+)$/.exec(String(c));if(m)cur={d:+m[1],t:Date.now()};return e.send(c);},onLine:(fn)=>e.onLine((l)=>{if(cur&&String(l).startsWith('bestmove')){log.push([cur.d,Date.now()-cur.t]);cur=null;}fn(l);}),quit:()=>e.quit()};
    const t0=Date.now();const out=await RUN.runReview(eng,B.readPgn(id),LV);eng.quit();const D=16+C.REV_DEPTHS[LV].dx,ag=out.entry.ag||{i:[],p:{}},k=Object.keys(ag.p).length;
    // the second look's searches are the first k at its depth: they run right after the first pass and before anything else goes deeper
    let look=0,n=0;const rest=[];for(const [d,ms] of log){if(d===D+C.REV_AGAIN_DX&&n<k){look+=ms;n++;}else rest.push([d,ms]);}const first=rest.slice(0,out.plies+1).reduce((s,x)=>s+x[1],0),other=rest.slice(out.plies+1).reduce((s,x)=>s+x[1],0);
    const o={id,lv:LV,plies:out.plies,ms:Date.now()-t0,first,look,lookN:n,slips:ag.i.length,other,otherN:rest.length-out.plies-1,grades:out.grades,evW:out.entry.evW,ev2W:out.entry.ev2W,bU:out.entry.bU,ag};fs.mkdirSync(path.dirname(OUT),{recursive:true});fs.appendFileSync(OUT,JSON.stringify(o)+'\n');
    const s=(x)=>(x/1000).toFixed(1);console.log(id+' '+out.plies+' moves: first pass '+s(first)+' s | second look '+s(look)+' s for '+n+' positions of '+ag.i.length+' slips (+'+Math.round(100*look/(first+other))+' in 100) | the rest (mates, threats, winning lines) '+s(other)+' s');}
  console.log('LEVEL-DONE '+LV);process.exit(0);})().catch(e=>{console.log('LEVEL-FAILED '+(e&&e.stack||e));process.exit(1);});
