// gates/measure-explanations.js - #555 seat B2, jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04,
// step (1) "measure first": THE TABLE OF WRONG CLAIMS BY SENTENCE TYPE AND BY CAUSE, before and after, over his 40 games.
// REPORT-ONLY (gate 318 asserts). It runs gates/explain-truth.js's walk and judge over two trees - BEFORE (default: chess.jsx at the commit
// named by CT_BEFORE, default 61b1c57e, the head this job was read against) and AFTER (the working tree) - each in its own node process,
// and writes gates/fixtures/kunal/explain-baseline.json: for each tree, the rows judged, the count by sentence type (the Review line's rung
// W1..W8 for a slip, 'gist' for a good move's own line) and cause, and every wrong row (game, ply, sentence, causes).
// WHAT IT COVERS AND WHAT IT DOES NOT (said, because "absence is the hardest thing to measure"): the Review line of every ply (reviewText:
// the reason ladder, the gist, the better-move clause, the standing) and Coach's take (takeCost, RV85), judged on mates, threats, mate
// lengths and material won; and (#555 B2 part 7) the mistakes drill's cards, type 'drill'. Line cards are counted by gate 318's
// TC-R570j/k (lineJudge), not here. NOT YET: the Brilliant give / line / refute sentences (Brilliant is parked except step 7),
// the alternative comparison (dropTxt), Great, the puzzle miss note and the plan lines - the job's next parts.
// The engine is the app's own stockfish-18-lite-single at depth 18 in node (gates/record-kunal-40-facts.js), not native depth 22: no
// native binary exists in this container.
// usage: node gates/measure-explanations.js [out.json]      (CT_BEFORE=<commit> to change the before tree)
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');
const ROOT=path.join(__dirname,'..');
if(process.argv[2]==='--one'){
  const E=require('./engine-extract.js');const T=require('./explain-truth.js');const w=T.walk(E,{});const by={},wrong=[];let judged=0;
  for(const r of w.rows){const ty=r.slip?(r.rung||'W?'):'gist';const c=T.judge(E,r);judged++;by[ty]=by[ty]||{rows:0};by[ty].rows++;
    for(const k of c){by[ty][k]=(by[ty][k]||0)+1;}if(c.length)wrong.push({g:r.id,ply:r.mv,label:r.label,type:ty,causes:c,line:r.line,more:r.more,coach:r.coach});}
  // #555 B2 part 7: the mistakes drill's cards (stored why and verdict), judged the same way, as sentence type 'drill'
  for(const r of T.drillRows(E,w)){const c=T.drillCard(E,r);const j=T.drillJudge(E,r,c);by.drill=by.drill||{rows:0};by.drill.rows++;judged++;
    for(const k of j)by.drill[k]=(by.drill[k]||0)+1;if(j.length)wrong.push({g:r.id,ply:r.mv,label:r.label,type:'drill',causes:j,line:c.why,more:c.verdict,coach:''});}
  process.stdout.write(JSON.stringify({src:E.SOURCE_MD5,games:w.games,plies:w.plies,noFacts:w.noFacts,judged,byType:by,wrong}));
  process.exit(0);
}
const OUT=process.argv[2]||path.join(__dirname,'fixtures','kunal','explain-baseline.json');
const BEFORE=process.env.CT_BEFORE||'61b1c57e';
const tmp=path.join(require('os').tmpdir(),'ct-before-'+process.pid+'.jsx');
fs.writeFileSync(tmp,cp.execFileSync('git',['show',BEFORE+':chess.jsx'],{cwd:ROOT,maxBuffer:1<<28}));
const run=(env)=>JSON.parse(cp.execFileSync(process.execPath,[__filename,'--one'],{cwd:ROOT,env:Object.assign({},process.env,env),maxBuffer:1<<28,stdio:['ignore','pipe','ignore']}).toString());
const before=run({CT_SRC:tmp}),after=run({});fs.unlinkSync(tmp);
const facts=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures','kunal','kunal-40-facts.json'),'utf8')).engine;
const sum=(x)=>{const t={};for(const w of x.wrong)for(const c of w.causes)t[c]=(t[c]||0)+1;return t;};
const out={what:'The truth table of #555 B2 (step 1 of jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04): every Review line and Coach take over his 40 games judged against the recorded engine facts by gates/explain-truth.js. byType counts rows per sentence type and cause; wrong lists every row with a cause.',
  engine:facts,before:Object.assign({commit:BEFORE,byCause:sum(before)},before),after:Object.assign({tree:'working tree',byCause:sum(after)},after),at:new Date().toISOString()};
fs.writeFileSync(OUT,JSON.stringify(out,null,1));
console.log('before '+BEFORE+' (chess.jsx '+before.src+'): '+before.wrong.length+' wrong rows of '+before.judged+' '+JSON.stringify(out.before.byCause));
console.log('after (chess.jsx '+after.src+'): '+after.wrong.length+' wrong rows of '+after.judged+' '+JSON.stringify(out.after.byCause));
for(const ty of Object.keys(Object.assign({},before.byType,after.byType)).sort())console.log('  '+ty.padEnd(5)+' before '+JSON.stringify(before.byType[ty]||{})+'  after '+JSON.stringify(after.byType[ty]||{}));
console.log('wrote '+OUT);
