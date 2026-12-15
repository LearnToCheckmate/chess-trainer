#!/usr/bin/env node
'use strict';
// gates/gate-order.js - THE ORDER A FULL SUITE RUNS ITS GATES IN: the ones closest to their time limit first.
//
// WHY [batch 17 QA4, #556; jobs/the-gates-closest-to-their-time-limits-run-first-2026-12-14; Kunal's pick of Sat 12 Dec 2026,
// "Run the riskiest tests first" (decisions/batch-17-stops-small-test-fixes-costing-full-reruns-2026-12-12)]. Batch 16's final
// suites went red LATE on gates near their limit - gate 26 at 846 of its 900 seconds, and a Review gate that ran past its 15
// minutes - so a red showed up hours into a suite that had nothing left to learn after it. gates.sh ran gates/regress/*.js in NAME
// order, and an archived -all.log carried no gate's seconds at all (gates/audit/gate-seconds.js says so in its header), so there
// was nothing to order by. Since QA4 gates.sh writes one line per gate section, before its resume mark:
//     gate-seconds: <gate> <wall seconds> of <limit>
// and this script reads those lines from THE NEWEST GREEN FULL LOG COMMITTED IN claude/agents/gatelogs/, so the order regenerates
// from every new green log a close-out commits, with nothing else to maintain.
//
// THE RULE: gates with a reading run first, by share of their limit (seconds / limit) descending, ties by seconds descending, then
// by name; gates with no reading (new since that log, or the log predates QA4) follow in NAME order, exactly as before. With no
// usable log the whole order is NAME order, which is what every suite before QA4 ran. mountcheck is not a regress gate and always
// runs first; gates.sh prepends it.
//
// WHAT IT CHANGES AND WHAT IT CANNOT: the ORDER only. Every gate still runs once, alone, under the same 900 s limit; a gate's verdict
// does not depend on what ran before it (each is a fresh node process against the same bundle). The resume journal and the suite
// split key on POSITION in this order, so gates.sh and gates/suite-split.sh both call this script, and both see the same tree, so
// both compute the same roster; a part's block is contiguous in this order, so each part runs its riskiest gates first.
//
//   node gates/gate-order.js order ROOT <gate>...    the given gates (the caller's own glob order) in run order, one per line
//   node gates/gate-order.js explain ROOT <gate>...  one line: where the order came from (printed into the suite's log)
//   node gates/gate-order.js [ROOT]                  the same as order, over this script's own byte-order listing of gates/regress
//   node gates/gate-order.js --selftest          the controls (GO-01..), in a scratch directory
// Exit 0, or 2 when gates/regress holds no gate (a roster of nothing is never an answer).
const fs=require('fs'),path=require('path'),os=require('os');

function names(root){
  const d=path.join(root,'gates','regress');let f=[];try{f=fs.readdirSync(d);}catch(e){return [];}
  // the same set and order the shell glob "$G"/regress/*.js gives under LC_ALL=C: byte order of the file name
  return f.filter(x=>/\.js$/.test(x)).sort((a,b)=>Buffer.compare(Buffer.from(a),Buffer.from(b))).map(x=>x.replace(/\.js$/,''));
}
// newest green full log: last line "GATES GREEN #N", the highest N, then the lexically last file name; it must carry gate-seconds lines
function source(root){
  const d=path.join(root,'claude','agents','gatelogs');let f=[];try{f=fs.readdirSync(d);}catch(e){return null;}
  const c=[];
  for(const x of f){if(!/-all(\b|-|\.)[^/]*\.log$/.test(x)&&!/-all\.log$/.test(x))continue;
    let t;try{t=fs.readFileSync(path.join(d,x),'utf8');}catch(e){continue;}
    const last=t.replace(/\n+$/,'').split('\n').pop();const m=last.match(/^GATES GREEN #(\d{3,4})$/);if(!m)continue;
    const secs={};let n=0;for(const l of t.split('\n')){const s=l.match(/^    gate-seconds: (\S+) (\d+) of (\d+)$/);if(s&&+s[3]>0){secs[s[1]]={s:+s[2],lim:+s[3]};n++;}}
    if(!n)continue;c.push({file:x,n:+m[1],secs,count:n});}
  c.sort((a,b)=>b.n-a.n||(a.file<b.file?1:a.file>b.file?-1:0));
  return c[0]||null;
}
// `given`: the roster in the order the caller's glob produced (gates.sh passes its own ALLREG), so the unmeasured tail and the
// no-source fallback are byte-for-byte the caller's order under whatever locale it runs in - this script never re-sorts names itself.
function order(root,given){
  const all=given&&given.length?given.slice():names(root),src=source(root);
  if(!src)return {order:all,src:null,measured:0};
  const known=all.filter(g=>src.secs[g]),rest=all.filter(g=>!src.secs[g]);
  const pos=new Map(all.map((g,i)=>[g,i]));
  known.sort((a,b)=>{const A=src.secs[a],B=src.secs[b];const sa=A.s/A.lim,sb=B.s/B.lim;
    return sb-sa||B.s-A.s||pos.get(a)-pos.get(b);});
  return {order:known.concat(rest),src,measured:known.length};
}
function explain(o,total){
  if(!o.src)return 'gate order: NAME ORDER - no green full log in claude/agents/gatelogs carries gate-seconds lines (QA4 orders from the newest one that does)';
  const top=o.order.slice(0,Math.min(5,o.measured)).map(g=>g+' '+o.src.secs[g].s+'/'+o.src.secs[g].lim).join(', ');
  return 'gate order: RISKIEST FIRST by share of the time limit, from claude/agents/gatelogs/'+o.src.file+' (#'+o.src.n+'): '+o.measured+' of '+total+' gate(s) measured run first, '+(total-o.measured)+' unmeasured follow in name order; first five: '+top;
}

function selftest(){
  const T=fs.mkdtempSync(path.join(os.tmpdir(),'gord-'));let pass=0,fail=0;
  const t=(id,c,m)=>{if(c){pass++;console.log('  ok  '+id+' '+m);}else{fail++;console.log('  FAIL '+id+' '+m);}};
  const w=(f,s)=>{fs.mkdirSync(path.dirname(path.join(T,f)),{recursive:true});fs.writeFileSync(path.join(T,f),s);};
  /* the selftest's logs are FIXTURES written into the scratch tree T, not files of this repository: their names are joined from parts so that
     verify-log.sh --citations (arm 1, which reads gates/*.js for claude/agents/gatelogs/<name>.log) does not read them as citations of archived
     logs - it refused five of them as dead paths on 5ac4f1c5 (the records door, batch 17 B4). */
  const GL=(n)=>path.join('claude','agents','gatelogs',n);
  for(const g of ['10-a','11-b','12-c','13-d','2-z','100-y'])w('gates/regress/'+g+'.js','');
  const log=(n,rows,end)=>['gates.sh #'+n+'  bundle x  md5 0123456789ab  2026',...rows.flatMap(([g,s,l])=>['=== '+g+' ===','PASS x','    '+g+': green (1 PASS)','    gate-seconds: '+g+' '+s+' of '+(l||900)]),end===undefined?'GATES GREEN #'+n:end].join('\n')+'\n';
  let o=order(T);
  t('GO-01',!o.src&&o.order.join()==='10-a,100-y,11-b,12-c,13-d,2-z','no log: NAME order, byte order as the shell glob gives ('+o.order.join(' ')+')');
  w(GL('550-all.log'),log(550,[['12-c',100],['13-d',50]]));
  w(GL('551-all.log'),log(551,[['11-b',846],['12-c',300],['10-a',300,600],['13-d',300]]));
  o=order(T);
  t('GO-02',o.src&&o.src.file==='551-all.log','the newest green log is read (#551 over #550)');
  t('GO-03',o.order.slice(0,4).join()==='11-b,10-a,12-c,13-d','share of the limit first: 846/900, then 300/600, then 300/900 by name ('+o.order.join(' ')+')');
  t('GO-04',o.order.slice(4).join()==='100-y,2-z','unmeasured gates follow in name order');
  t('GO-05',o.order.length===6&&new Set(o.order).size===6,'every gate exactly once');
  w(GL('552-all-RED.log'),log(552,[['13-d',899]],'GATES RED #552'));
  o=order(T);t('GO-06',o.src.file==='551-all.log','a RED log is never a source, however new');
  w(GL('553-all.log'),log(553,[],'GATES GREEN #553'));
  o=order(T);t('GO-07',o.src.file==='551-all.log','a green log with no gate-seconds lines (pre-QA4) is skipped, not read as all-unmeasured');
  w(GL('554-subset-all.log'),log(554,[['13-d',899]],'SUBSET OK #554 — NOT A PUSH GATE'));
  o=order(T);t('GO-08',o.src.file==='551-all.log','a subset log is never a source');
  w(GL('555-all.log'),log(555,[['13-d',10],['99-gone',899]]));
  o=order(T);t('GO-09',o.src.file==='555-all.log'&&o.order[0]==='13-d'&&!o.order.includes('99-gone')&&o.order.length===6,'a gate in the log but gone from gates/regress is dropped; the roster is the tree\'s');
  t('GO-10',/RISKIEST FIRST .*555-all\.log.*1 of 6/.test(explain(o,6)),'the explain line names its source and counts ('+explain(o,6)+')');
  t('GO-11',/NAME ORDER/.test(explain({order:[],src:null},0)),'with no source the explain line says NAME ORDER');
  const giv=['2-z','13-d','12-c','11-b','10-a','100-y'];o=order(T,giv);
  t('GO-12',o.order.join()==='13-d,2-z,12-c,11-b,10-a,100-y','the unmeasured tail keeps the CALLER\'s order, never re-sorted here ('+o.order.join(' ')+')');
  fs.rmSync(path.join(T,'claude'),{recursive:true,force:true});o=order(T,giv);
  t('GO-13',!o.src&&o.order.join()===giv.join(),'with no source the caller\'s order comes back unchanged');
  fs.rmSync(T,{recursive:true,force:true});
  console.log('gate-order selftest: '+pass+' ok, '+fail+' FAIL');return fail?1:0;
}

if(require.main===module){
  const a=process.argv.slice(2);
  if(a[0]==='--selftest'){process.exitCode=selftest();}
  else{const verb=(a[0]==='order'||a[0]==='explain')?a[0]:null;const root=path.resolve((verb?a[1]:a[0])||path.join(__dirname,'..'));
    const o=order(root,verb?a.slice(2):null);if(!o.order.length){console.error('gate-order: no gate to order under '+root);process.exitCode=2;}
    else if(verb==='explain')console.log(explain(o,o.order.length));else process.stdout.write(o.order.join('\n')+'\n');}
}
module.exports={order,names,source,explain};
