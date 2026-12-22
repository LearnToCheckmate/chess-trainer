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
// THE RAISE AND THE FIRST HOUR [batch 18 QA4, #557]. A gate's reading is the source log's, RAISED by any other committed log of the
// same build number or later (a RED full log, a part, a subset rerun, an INCOMPLETE log) where that gate came closer to its limit:
// a gate that timed out in a red suite is the riskiest gate there is, and the green log that follows the fix would hide it. The
// explain output then prints four lines into the suite's header: the source, the FIRST HOUR projected from those readings (mountcheck
// then the order, each gate starting where the one before ended, counted from the suite header when the source log carries
// gates.sh's 'gate loop starts: ... - <P> s after the suite header' line, else from the first gate, and saying which), whether every
// gate at or above 80% of its limit starts inside that hour (NO names the ones that do not), and the FULL order, one name each.
//
// WHAT IT CHANGES AND WHAT IT CANNOT: the ORDER only. Every gate still runs once, alone, under the same 900 s limit; a gate's verdict
// does not depend on what ran before it (each is a fresh node process against the same bundle). The resume journal and the suite
// split key on POSITION in this order, so gates.sh and gates/suite-split.sh both call this script, and both see the same tree, so
// both compute the same roster; a part's block is contiguous in this order, so each part runs its riskiest gates first.
//
//   node gates/gate-order.js order ROOT <gate>...    the given gates (the caller's own glob order) in run order, one per line
//   node gates/gate-order.js explain ROOT <gate>...  four lines: the source, the first hour, the 80% check, the full order (into the log)
//   node gates/gate-order.js [ROOT]                  the same as order, over this script's own byte-order listing of gates/regress
//   node gates/gate-order.js --selftest          the controls (GO-01..24), in a scratch directory
// Exit 0, or 2 when gates/regress holds no gate (a roster of nothing is never an answer).
const fs=require('fs'),path=require('path'),os=require('os');

function names(root){
  const d=path.join(root,'gates','regress');let f=[];try{f=fs.readdirSync(d);}catch(e){return [];}
  // the same set and order the shell glob "$G"/regress/*.js gives under LC_ALL=C: byte order of the file name
  return f.filter(x=>/\.js$/.test(x)).sort((a,b)=>Buffer.compare(Buffer.from(a),Buffer.from(b))).map(x=>x.replace(/\.js$/,''));
}
// one log's readings: its build number (header "gates.sh #N"), whether it is a green full log, its gate-seconds lines, and the
// "gate loop starts: ... - <P> s after the suite header" line gates.sh writes since batch 18 (the pre-gate stages' seconds)
function readLog(file,t){
  const lines=t.split('\n'),last=t.replace(/\n+$/,'').split('\n').pop();
  const g=last.match(/^GATES GREEN #(\d{3,4})$/),h=(lines[0]||'').match(/^gates\.sh #(\d{3,4})\b/);
  const secs={};let n=0,loopAt=null;
  for(const l of lines){const s=l.match(/^    gate-seconds: (\S+) (\d+) of (\d+)$/);if(s&&+s[3]>0){secs[s[1]]={s:+s[2],lim:+s[3],from:file};n++;continue;}
    const q=l.match(/^gate loop starts: \S+ - (\d+) s after the suite header/);if(q&&loopAt===null)loopAt=+q[1];}
  return {file,green:!!g,n:g?+g[1]:(h?+h[1]:null),secs,count:n,loopAt};
}
// THE SOURCE: the newest green full log (last line "GATES GREEN #N", the highest N, then the lexically last file name) that carries
// gate-seconds lines. THEN THE RAISE [batch 18 QA4, #557]: every other log in that folder of the SAME build number or later that
// carries gate-seconds lines - a RED full log, a part, a subset rerun, an INCOMPLETE log - raises a gate's reading where it came
// CLOSER to its limit there. A gate that timed out (900 of 900) in a red suite is the riskiest gate there is, and a green-only
// source would never see it, because the green log that follows was run after the fix. Logs are taken in byte order of the file
// name and a reading replaces another only when its share is strictly larger, so the result never depends on directory order.
function source(root){
  const d=path.join(root,'claude','agents','gatelogs');let f=[];try{f=fs.readdirSync(d);}catch(e){return null;}
  f=f.filter(x=>/\.log$/.test(x)).sort((a,b)=>Buffer.compare(Buffer.from(a),Buffer.from(b)));
  const all=[];
  for(const x of f){let t;try{t=fs.readFileSync(path.join(d,x),'utf8');}catch(e){continue;}
    const r=readLog(x,t);if(r.count)all.push(r);}
  const c=all.filter(r=>r.green&&(/-all(\b|-|\.)[^/]*\.log$/.test(r.file)||/-all\.log$/.test(r.file)));
  c.sort((a,b)=>b.n-a.n||(a.file<b.file?1:a.file>b.file?-1:0));
  const src=c[0];if(!src)return null;
  const secs=Object.assign({},src.secs),raised=new Set();let raisedBy=0;
  for(const r of all){if(r===src||r.n===null||r.n<src.n)continue;let used=0;
    for(const g of Object.keys(r.secs)){const a=r.secs[g],b=secs[g];
      if(!b||a.s/a.lim>b.s/b.lim){secs[g]=a;used=1;}}
    if(used){raised.add(r.file);}}
  for(const g of Object.keys(secs))if(secs[g].from!==src.file)raisedBy++;
  return {file:src.file,n:src.n,secs,count:Object.keys(secs).length,loopAt:src.loopAt,raisedGates:raisedBy,raisedLogs:[...raised]};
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
const HOUR=3600,NEAR=0.8;
// the first hour, projected from the readings the order came from: mountcheck (always first), then the order, each gate starting
// where the one before it ended; the hour is counted from the suite header when the source log recorded its pre-gate seconds
function firstHour(o){
  if(!o.src)return null;const S=o.src.secs;let t=o.src.loopAt||0;const rows=[];
  if(S.mountcheck)t+=S.mountcheck.s;
  let next=null;for(const g of o.order){const r=S[g];if(!r){next=next||{g,t,unmeasured:true};break;}
    if(t>=HOUR){next={g,t};break;}rows.push({g,s:r.s,lim:r.lim,t});t+=r.s;}
  const near=o.order.filter(g=>S[g]&&S[g].s/S[g].lim>=NEAR);const inHour=new Set(rows.map(r=>r.g));
  return {rows,next,near,late:near.filter(g=>!inHour.has(g)),pre:o.src.loopAt};
}
function explain(o,total){
  if(!o.src)return 'gate order: NAME ORDER - no green full log in claude/agents/gatelogs carries gate-seconds lines (QA4 orders from the newest one that does)'+
    '\ngate order, full ('+total+' regress gate(s) after mountcheck): '+o.order.join(' ');
  const S=o.src.secs,top=o.order.slice(0,Math.min(5,o.measured)).map(g=>g+' '+S[g].s+'/'+S[g].lim).join(', ');
  const rz=o.src.raisedGates?', '+o.src.raisedGates+' reading(s) raised from '+o.src.raisedLogs.length+' same-build-or-later log(s) where the gate came closer to its limit ('+o.src.raisedLogs.join(', ')+')':'';
  const fh=firstHour(o);
  const pre=fh.pre==null?'pre-gate stages not measured in that log (it predates the "gate loop starts" line), so the hour is counted from the first gate':'the hour counted from the suite header, the pre-gate stages taking '+fh.pre+' s in that log';
  const rows=fh.rows.map(r=>r.g+' '+r.s+'/'+r.lim+' at +'+r.t+'s').join(', ');
  const nx=fh.next?'; next '+fh.next.g+' at +'+fh.next.t+'s':'';
  const nr=fh.late.length?'NO - '+fh.late.map(g=>g+' '+S[g].s+'/'+S[g].lim).join(', ')+' start(s) after the first hour':'yes ('+fh.near.length+' gate(s))';
  return 'gate order: RISKIEST FIRST by share of the time limit, from claude/agents/gatelogs/'+o.src.file+' (#'+o.src.n+')'+rz+': '+o.measured+' of '+total+' gate(s) measured run first, '+(total-o.measured)+' unmeasured follow in name order; first five: '+top+
    '\ngate order, first hour projected from those readings ('+pre+'): '+fh.rows.length+' gate(s): '+(rows||'none')+nx+
    '\ngate order, every gate at or above '+Math.round(NEAR*100)+'% of its limit starts in the first hour: '+nr+
    '\ngate order, full ('+total+' regress gate(s) after mountcheck): '+o.order.join(' ');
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
  // [batch 18 QA4, #557] the raise, the first-hour projection, the full order line, and determinism
  w(GL('555b-all-RED.log'),log(555,[['12-c',900],['11-b',5]],'GATES RED #555'));
  o=order(T);
  t('GO-14',o.src.file==='555-all.log'&&o.order[0]==='12-c'&&(o.src.secs['12-c']||{}).from==='555b-all-RED.log','a gate that TIMED OUT (900 of 900) in a same-build RED log runs first, the green log still the source ('+o.order.join(' ')+')');
  t('GO-15',(o.src.secs['13-d']||{}).s===10&&(o.src.secs['11-b']||{}).s===5&&(o.src.secs['11-b']||{}).from==='555b-all-RED.log','a same-build log supplies a gate the source lacks (11-b 5/900), and never lowers one the source has (13-d stays 10)');
  w(GL('550b-all-RED.log'),log(550,[['10-a',899]],'GATES RED #550'));
  o=order(T);t('GO-16',!o.src.secs['10-a'],'a log of an OLDER build never raises (550b-all-RED 10-a 899 ignored)');
  w(GL('555c-all.log'),log(555,[['12-c',900]]));
  o=order(T);t('GO-17',o.src.file==='555c-all.log'&&(o.src.secs['12-c']||{}).from==='555c-all.log'&&o.src.raisedLogs.indexOf('555b-all-RED.log')>=0,'an equal share never replaces the reading already held (12-c 900/900 stays the source\'s own), the lexically last green log of a build is the source');
  const o1=order(T).order.join(),T2=fs.mkdtempSync(path.join(os.tmpdir(),'gord2-'));
  fs.mkdirSync(path.join(T2,'gates','regress'),{recursive:true});fs.mkdirSync(path.join(T2,'claude','agents','gatelogs'),{recursive:true});
  for(const x of fs.readdirSync(path.join(T,'gates','regress')).reverse())fs.copyFileSync(path.join(T,'gates','regress',x),path.join(T2,'gates','regress',x));
  for(const x of fs.readdirSync(path.join(T,'claude','agents','gatelogs')).reverse())fs.copyFileSync(path.join(T,'claude','agents','gatelogs',x),path.join(T2,'claude','agents','gatelogs',x));
  t('GO-18',o1===order(T).order.join()&&o1===order(T2).order.join(),'the order is the same on a second call and on a copy written in reverse file order ('+o1+')');
  fs.rmSync(T2,{recursive:true,force:true});
  // the first hour: 600 s of pre-gate stages recorded, mountcheck 20 s, then 12-c 900/900 at +620, 11-b 846 at +1520, 10-a 760 at +2366,
  // 12x 750/900 (83%) at +3126 - inside the hour - and 13-d next at +3876; with 1200 s of pre-gate stages 12x would start at +3726, past it
  for(const x of fs.readdirSync(path.join(T,'claude','agents','gatelogs')))fs.rmSync(path.join(T,'claude','agents','gatelogs',x));
  w('gates/regress/12x.js','');
  const hl=(pre)=>log(560,[['mountcheck',20],['12-c',900],['11-b',846],['10-a',760],['13-d',300],['12x',750],['2-z',30]]).replace(/\n/,'\ngate loop starts: 2026-12-22T00:00:00Z - '+pre+' s after the suite header [QA4]\n');
  w(GL('560-all.log'),hl(600));o=order(T);let fh=firstHour(o);
  t('GO-19',o.src.loopAt===600&&fh.rows.map(r=>r.g+'@'+r.t).join()==='12-c@620,11-b@1520,10-a@2366,12x@3126'&&fh.next&&fh.next.g==='13-d'&&fh.next.t===3876,'the first hour counts the recorded pre-gate seconds and mountcheck, each gate starting where the last ended ('+fh.rows.map(r=>r.g+'@'+r.t).join(' ')+')');
  t('GO-20',fh.late.length===0&&fh.near.join()==='12-c,11-b,10-a,12x'&&/at or above 80% of its limit starts in the first hour: yes \(4/.test(explain(o,o.order.length)),'every gate at or above 80% starts inside the hour, and the explain line says yes (4)');
  w(GL('560-all.log'),hl(1200));o=order(T);fh=firstHour(o);
  t('GO-21',fh.late.join()==='12x'&&/starts in the first hour: NO - 12x 750\/900/.test(explain(o,o.order.length)),'with 1200 s of pre-gate stages the 83% gate 12x starts past the hour and the explain line says NO and names it');
  const full=(explain(o,o.order.length).split('\n').find(l=>/^gate order, full \(/.test(l))||'').replace(/^gate order, full \(\d+ regress gate\(s\) after mountcheck\): /,'').split(' ');
  t('GO-22',full.join()===o.order.join()&&new Set(full).size===o.order.length&&o.order.length===7,'the explain output prints the FULL order, every gate once, in run order ('+full.join(' ')+')');
  const ex0=explain({order:['b','a'],src:null},2);
  t('GO-23',/^gate order, full \(2 regress gate\(s\) after mountcheck\): b a$/m.test(ex0),'with no source the full (name) order is printed too');
  const GS=(()=>{try{return fs.readFileSync(path.join(__dirname,'gates.sh'),'utf8');}catch(e){return '';}})();
  t('GO-24',/^SUITE_T0=\$\(date \+%s\)/m.test(GS)&&/^echo "gate loop starts: \$\(date -u \+%Y-%m-%dT%H:%M:%SZ\) - \$\(\( \$\(date \+%s\) - SUITE_T0 \)\) s after the suite header/m.test(GS)&&GS.indexOf('gate loop starts:')<GS.indexOf('for f in "${gates[@]}"; do'),'gates.sh writes the "gate loop starts" line this script reads, before its gate loop');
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
module.exports={order,names,source,explain,firstHour};
