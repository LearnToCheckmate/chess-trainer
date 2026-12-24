#!/usr/bin/env node
'use strict';
// gates/pairs/control-records.js - THE CONTROL-RECORD LINE OF A GATE, WRITTEN FROM A RUN IN WHICH THE BROKEN BUILD TURNED IT RED.
//
// WHY [batch 18 QA49, #557; jobs/the-full-test-can-end-green-on-this-batch-2026-12-23]. A full suite withholds its green when a gate carries no
// CONTROL-RECORD line (gates/audit/control-zero.sh) or when a gate that had a sound one has changed its checks since (gates/audit/control-floor.sh).
// Batch 18 brought 55 new gates without a line and moved the checks of 26 old ones. The pairs run of a gate's job IS its control run: the gate on the
// real code, then on copies of the code broken on purpose. So the line is taken from that run's own output and never typed: a break the gate did not
// catch, or a run whose real code was not green, gives no line, and a count is what the run printed. It can be run again on any later tree.
//
//   node gates/pairs/control-records.js run --job <id> [--job <id>...] [--only-break <name> | --one-break] [--max-min <n>]    the pairs of each job (gates/pairs/jobs/<id>.json)
//   node gates/pairs/control-records.js before --gate <number or name> --from <sha> [--env K=V ...] [--why '<words>']  the gate on this tree, and with <sha>'s chess.jsx (THE TREE BEFORE)
//   node gates/pairs/control-records.js write [--tag '<words>'] [--gates 433,48] [--dry]    the lines, into the gates of the working tree
//   node gates/pairs/control-records.js table                         one line a run: job, gate, tree, bundle, verdict, each try, seconds
//   node gates/pairs/control-records.js --selftest                    its own test (fixture runs in a scratch repository, no browser, seconds)
//   options: --store <dir> (default gates/pairs/logs/control-records: one JSON a run and the output of every try, kept), --base <ref> (default HEAD)
//
// `run` and `before` are heavy (browsers and bundles); `write`, `table` and --selftest are not. A run grades the COMMITTED tree (run-pairs.js), and its
// commit is the line's commit. `write` puts a line in only when all of this holds, and says why when it does not:
//   1. the real code passed every checked line in every situation of that same run (or, for `before`, printed no FAIL);
//   2. the broken copy was CAUGHT, and its output carries at least one FAIL line;
//   3. the broken copy ran no more lines than the real code did, because gates/control-audit.js bounds a record's total by what the gate runs;
//   4. every assertion line the gate had at the run's commit is in the gate as it stands now (control-audit's own test: else the line is dead on arrival).
// A line this file wrote for the same job and break is replaced, so running it again on a later tree does not pile lines up.
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const RP=require('./run-pairs.js');
const HERE=__dirname;const ROOT=path.resolve(HERE,'..','..');
const git=(a,cwd)=>cp.spawnSync('git',a,{cwd:cwd||ROOT,encoding:'utf8',maxBuffer:256*1024*1024});
const MARK='[control-records]';   // every line this file writes carries it, with the job and the break: that is how it finds its own lines again

// ---- a try's log: the runs in it, each with its PASS and FAIL lines. run-pairs.js heads each run '=== run <cmd> ... (exit N, Ns)'
function readRuns(text){
  const runs=[];let cur=null;
  for(const l of text.split('\n')){const h=/^=== run (.*?)\s+\(exit (\S+?)(?: signal (\S+))?, (\d+)s\)$/.exec(l);
    if(h){cur={cmd:h[1],exit:h[2],secs:+h[4],pass:0,fail:[]};runs.push(cur);continue;}
    if(!cur)continue;if(/^PASS /.test(l))cur.pass++;else if(/^FAIL /.test(l))cur.fail.push(l.slice(5));}
  return runs;
}
// the case ids a set of FAIL lines names, in order and once each; a gate that prints none gives the first words of its first line
function ids(fails){const o=[];for(const l of fails)for(const m of l.matchAll(/\bTC-[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*\b/g))if(!o.includes(m[0]))o.push(m[0]);
  if(o.length)return o.slice(0,14).join(', ')+(o.length>14?' and '+(o.length-14)+' more':'');return fails.length?'"'+fails[0].replace(/\s+/g,' ').slice(0,90)+'"':'none';}
const one=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,'')+'...':s;};

// ---- one stored run -> the lines it can give, or the reason it gives none
// S: {kind:'pairs'|'before', id, gate, base, date, tries:[{name,why,md5,outcome,runs:[{pass,fail[]}]}]}; the first try is the real code
function linesOf(S,tag){
  const real=S.tries.find(t=>t.name==='real');const out=[],no=[];
  if(!real||real.outcome!=='PASSED'){no.push('the real code was not green in this run ('+(real?real.outcome:'not run')+'), so nothing in it is a control');return {out,no};}
  const top=Math.max(0,...real.runs.map(r=>r.pass+r.fail.length));
  for(const t of S.tries){if(t.name==='real')continue;const nm=t.name.replace(/^break:/,'');
    if(t.outcome!=='CAUGHT'){no.push(nm+': '+t.outcome+' - the gate did not turn red on it');continue;}
    const r=t.runs.slice().sort((a,b)=>b.fail.length-a.fail.length)[0];   // a job whose situations are runs of their own: the run with the most red
    if(!r||!r.fail.length){no.push(nm+': CAUGHT, but its output carries no FAIL line');continue;}
    const total=r.pass+r.fail.length;
    if(total>top){no.push(nm+': the broken copy ran '+total+' lines and the real code '+top+', so control-audit would refuse the total');continue;}
    if(!/^[0-9a-f]{12}$/.test(t.md5||'')){no.push(nm+': no bundle md5');continue;}
    const ev=Object.entries(S.env||{}).map(([k,v])=>k+'='+v).join(' ');   // a run narrowed by a switch says so: a count with no scope cannot be checked (CLAUDE.md); a pairs job's file holds its own
    const src=S.kind==='before'?'THE TREE BEFORE ('+S.from.slice(0,8)+'\'s chess.jsx'+(ev?', '+ev:'')+')':'gates/pairs/jobs/'+S.id+'.json, break '+nm;
    out.push({key:S.kind+' '+S.id+' '+nm,line:'// CONTROL-RECORD: '+S.base.slice(0,8)+' '+S.date+' total='+total+' red='+r.fail.length+' scope=trial:'+t.md5+' how='+(tag?tag+' ':'')+MARK+' '+src+': '+one(t.why||nm,260)
      +' - red: '+ids(r.fail)+'; the real code (bundle '+real.md5+') '+top+' of '+top+' in the same run'+(t.runs.length>1?' (the run with the most red of '+t.runs.length+')':'')});}
  return {out,no};
}
// ---- the lines go in after the gate's last CONTROL-RECORD line, or at the end of its opening comment; an older line of the same job and break goes out
const ofKey=(l,key)=>{const [kind,id,...nm]=key.split(' ');return l.includes(MARK)&&/^\s*\/\/\s*CONTROL-RECORD:/.test(l)&&(kind==='before'?l.includes(MARK+' THE TREE BEFORE'):l.includes('/jobs/'+id+'.json, break '+nm.join(' ')+':'));};
function insert(text,recs){
  let L=text.split('\n');let gone=0;for(const r of recs)L=L.filter(l=>{const g=ofKey(l,r.key);if(g)gone++;return !g;});
  let at=-1;L.forEach((l,i)=>{if(/^\s*\/\/\s*CONTROL-RECORD:/.test(l))at=i;});
  if(at<0){let inC=false;for(let i=0;i<L.length;i++){const l=L[i].trim();if(inC){if(/\*\//.test(l))inC=false;at=i;continue;}
      if(l===''||/^['"]use strict['"];?$/.test(l)||/^#!/.test(l)||/^\/\//.test(l)){if(/^\/\//.test(l))at=i;continue;}
      if(/^\/\*/.test(l)){if(!/\*\//.test(l))inC=true;at=i;continue;}break;}}
  L.splice(at+1,0,...recs.map(r=>r.line));return {text:L.join('\n'),gone};
}
// the gate's assertion lines as control-audit.js counts them: L.say( lines, the lines of a CONTROL-ASSERT-CALL function, and those of a CONTROL-ASSERTIONS-IN file.
// THE TWO MARKS ARE READ FROM THE GATE AS IT STANDS NOW AND USED AT BOTH COMMITS [batch 18 QA49, B17 on Fable, 24 Dec], as control-audit.js reads them (its `calls` and `decl` come from the working
// tree and its lines from each sha). Read at the run's commit, a gate that named its own assertion function only AFTER its proof run had "no assertion line" there and could never get its line:
// six gates of this batch write `const say=L.say` (456, 457, 466, 478, 479, 480), each with a caught break on 7c7b51e7.
function marks(src){const calls=[],files=[];
  for(const l of String(src||'').split('\n')){let m=/^\s*\/\/\s*CONTROL-ASSERT-CALL:\s*([A-Za-z_$][\w$]*)\s*$/.exec(l);if(m)calls.push(m[1]);m=/^\s*\/\/\s*CONTROL-ASSERTIONS-IN:\s*(\S+)\s*$/.exec(l);if(m)files.push(m[1]);}
  return {calls,files};}
function sites(read,rel,mk){const src=read(rel);if(src==null)return null;const {calls,files}=mk||marks(src);
  const C=calls.length?new RegExp('(?:^|[^\\w.$])(?:'+calls.map(n=>n.replace(/\$/g,'\\$')).join('|')+')\\('):null;
  return [src].concat(files.map(f=>read(f)||'')).join('\n').split('\n').filter(l=>/L\.say\(/.test(l)||(C&&!/^\s*\/\//.test(l)&&C.test(l))).map(l=>l.trim());}
function moved(root,rel,sha){const rdNow=f=>{try{return fs.readFileSync(path.join(root,f),'utf8');}catch(e){return null;}};const mk=marks(rdNow(rel));
  const at=sites(f=>{const r=git(['show',sha+':'+f],root);return r.status===0?r.stdout:null;},rel,mk),now=sites(rdNow,rel,mk);
  if(!at||!at.length)return 'the gate has no assertion line at '+sha.slice(0,8);if(!now)return 'the gate is not in this tree';
  const have=new Map();for(const l of now)have.set(l,(have.get(l)||0)+1);let miss=0;for(const l of at){const n=have.get(l)||0;if(n<=0)miss++;else have.set(l,n-1);}
  return miss?miss+' of the '+at.length+' assertion lines it ran are gone from the gate since '+sha.slice(0,8)+' - run it again':null;}

// ---- the store
const file=(dir,S)=>path.join(dir,(S.kind+'-'+S.id).replace(/[^\w.-]+/g,'_')+'.json');
function load(dir){if(!fs.existsSync(dir))return [];return fs.readdirSync(dir).filter(f=>/^(pairs|before)-.*\.json$/.test(f)).sort().map(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')));}
const today=()=>new Date().toISOString().slice(0,10);
function keep(dir,S){fs.mkdirSync(path.join(dir,'out'),{recursive:true});for(const t of S.tries){if(!t.log)continue;const to=path.join(dir,'out',(S.kind+'-'+S.id+'--'+t.name).replace(/[^\w.-]+/g,'_')+'.log');try{fs.copyFileSync(path.join(ROOT,t.log),to);t.kept=to;}catch(e){}}
  fs.writeFileSync(file(dir,S),JSON.stringify(S,null,1)+'\n');}
const say=(S)=>console.log((S.verdict||'?')+'  '+S.id+'  '+S.gate+'  '+S.tries.map(t=>t.name+'='+t.outcome+(t.runs&&t.runs.length?' '+t.runs.map(r=>r.pass+'/'+r.fail.length).join('+'):'')).join('  ')+'  '+S.tries.reduce((a,t)=>a+(t.secs||0),0)+'s at '+S.base.slice(0,8));

function runJobs(o){
  const t0=Date.now();let bad=0;
  for(const id of o.job){if(o['max-min']&&(Date.now()-t0)/60000>+o['max-min']){console.log('STOPPED after '+o['max-min']+' minutes; not run: '+o.job.slice(o.job.indexOf(id)).join(' '));break;}
    const f=path.join(HERE,'jobs',id.replace(/\.json$/,'')+'.json');if(!fs.existsSync(f)){console.log('NO JOB FILE '+id);bad++;continue;}
    const j=RP.loadJob(f);j._root=HERE;const names=(j.breaks||[]).map(b=>b.name);
    const r=RP.runJob(j,{base:o.base,only:o['one-break']?'real,'+names[0]:o['only-break']?'real,'+o['only-break'].join(','):undefined});
    // --one-break: a line needs one caught break. The real code and the first break; the next one only while the real code passed and none is caught yet (a miss stays in the verdict)
    if(o['one-break'])for(let k=1;k<names.length&&r.tries[0]&&r.tries[0].outcome==='PASSED'&&!r.tries.some(t=>t.outcome==='CAUGHT');k++){const x=RP.runJob(j,{base:r.base,only:names[k]});r.tries.push(...x.tries);r.findings.push(...x.findings);}
    const {txt}=RP.writeReport([r],'--job '+id);console.log(txt.split('\n').slice(2).join('\n').trimEnd());   // the machine's own verdict, whole
    const S={kind:'pairs',id:id.replace(/\.json$/,''),job:j.job,gate:j.gate,env:j.env||null,base:r.base||'',date:today(),at:new Date().toISOString(),verdict:r.verdict,tries:r.tries.map(t=>({name:t.name,why:((j.breaks||[]).find(b=>'break:'+b.name===t.name)||{}).why||'',md5:t.bundleMd5,outcome:t.outcome,detail:t.detail,secs:t.secs,situations:t.situations,log:t.log,
      runs:(()=>{try{return readRuns(fs.readFileSync(path.join(ROOT,t.log),'utf8'));}catch(e){return [];}})()}))};
    keep(o.store,S);say(S);if(r.verdict!=='CHECKED'&&r.verdict!=='PARTIAL')bad++;}
  return bad?1:0;
}
function runBefore(o){
  const g=fs.readdirSync(path.join(ROOT,'gates/regress')).map(f=>f.replace(/\.js$/,'')).find(f=>f===o.gate||f.startsWith(o.gate+'-'));if(!g){console.error('no gate '+o.gate);return 2;}
  const from=git(['rev-parse','--verify',o.from+'^{commit}']);const base=git(['rev-parse','--verify',(o.base||'HEAD')+'^{commit}']);if(from.status||base.status){console.error('not a commit: '+(from.status?o.from:o.base));return 2;}
  const env={};for(const e of o.env||[]){const i=e.indexOf('=');env[e.slice(0,i)]=e.slice(i+1);}
  const j={job:'before-'+g,gate:'gates/regress/'+g+'.js',env,timeoutSec:3600};const S={kind:'before',id:g,gate:j.gate,env,from:from.stdout.trim(),base:base.stdout.trim(),date:today(),at:new Date().toISOString(),tries:[]};
  const dir=path.join(HERE,'logs','before-'+new Date().toISOString().replace(/[-:]|\..*/g,'')+'-'+g);fs.mkdirSync(dir,{recursive:true});
  for(const name of ['real','before']){const logf=path.join(dir,name+'.log');fs.writeFileSync(logf,'# '+g+'  '+name+'  base '+S.base+'\n');const t={name,why:name==='real'?'':(o.why||'the app as it was before the change that moved this gate\'s checks'),md5:null,outcome:null,secs:0,log:path.relative(ROOT,logf),runs:[]};S.tries.push(t);
    const w=RP.mkTree(S.base,name);if(w.err){t.outcome='ERROR';t.detail=w.err;continue;}
    try{if(name==='before'){const c=git(['show',S.from+':chess.jsx']);if(c.status!==0){t.outcome='ERROR';t.detail='no chess.jsx at '+S.from;continue;}fs.writeFileSync(path.join(w.dir,'chess.jsx'),c.stdout);}
      const b=RP.build(w.dir,logf);if(b.err){t.outcome='ERROR';t.detail=b.err;continue;}t.md5=b.md5;
      const r=RP.runGate(j,w.dir,b.bundle,null,logf);t.secs=r.secs;t.runs=readRuns(fs.readFileSync(logf,'utf8'));const red=t.runs.reduce((a,x)=>a+x.fail.length,0),n=t.runs.reduce((a,x)=>a+x.pass+x.fail.length,0);
      t.outcome=r.timedOut||!n?'ERROR':name==='real'?(red?'OVER STRICT':'PASSED'):(red?'CAUGHT':'BLIND');t.detail=n+' lines, '+red+' red, exit '+r.status;}
    finally{RP.rmTree(w.dir,false);}
    if(name==='real'&&t.outcome!=='PASSED')break;}
  S.verdict=S.tries.every(t=>/^(PASSED|CAUGHT)$/.test(t.outcome))&&S.tries.length===2?'CHECKED':S.tries.map(t=>t.outcome).find(x=>!/^(PASSED|CAUGHT)$/.test(x));
  keep(o.store,S);say(S);for(const t of S.tries)if(t.runs[0])for(const l of t.runs[0].fail.slice(0,8))console.log('   '+t.name+' FAIL '+one(l,220));return S.verdict==='CHECKED'?0:1;
}
function write(root,dir,o){
  const byGate=new Map();let n=0,none=0;
  for(const S of load(dir)){const num=path.basename(S.gate,'.js');if(o.gates&&!o.gates.some(g=>num===g||num.startsWith(g+'-')))continue;if(!byGate.has(S.gate))byGate.set(S.gate,[]);byGate.get(S.gate).push(S);}
  for(const [gate,runs] of [...byGate].sort((a,b)=>parseInt(path.basename(a[0]))-parseInt(path.basename(b[0])))){const recs=[];const why=[];
    for(const S of runs){const m=moved(root,gate,S.base);if(m){why.push(S.id+': '+m);continue;}const r=linesOf(S,o.tag);recs.push(...r.out);r.no.forEach(x=>why.push(S.id+': '+x));}
    const p=path.join(root,gate);if(!recs.length){none++;console.log('NO LINE  '+path.basename(gate)+(why.length?'  '+why.join(' | '):''));continue;}
    const cur=fs.readFileSync(p,'utf8'),r=insert(cur,recs);if(r.text!==cur&&!o.dry)fs.writeFileSync(p,r.text);n+=recs.length;
    console.log((r.text===cur?'AS IT WAS ':o.dry?'WOULD     ':'WROTE     ')+path.basename(gate)+'  '+recs.length+' line(s)'+(r.gone?', '+r.gone+' of its own replaced':'')+(why.length?'  (no line from: '+why.join(' | ')+')':''));}
  console.log('control-records: '+n+' line(s) in '+(byGate.size-none)+' gate(s), '+none+' gate(s) without one');return none?1:0;
}
function table(dir){console.log(['job','gate','tree','bundle','verdict','tries','seconds','at'].join('\t'));for(const S of load(dir)){const real=S.tries.find(t=>t.name==='real')||{};
  console.log([S.kind==='before'?'before '+S.from.slice(0,8):S.id,path.basename(S.gate,'.js'),S.base.slice(0,8),real.md5||'-',S.verdict,S.tries.map(t=>t.name.replace(/^break:/,'')+' '+t.outcome+(t.runs&&t.runs.length?' '+t.runs.map(r=>r.pass+'/'+r.fail.length).join('+'):'')+(t.situations?' ['+Object.entries(t.situations).map(([k,s])=>k+' '+(s.lines-s.fail)+'/'+s.lines).join(', ')+']':'')).join('; '),S.tries.reduce((a,t)=>a+(t.secs||0),0),S.at].join('\t'));}return 0;}

// ---- its own test: stored runs with a known answer, over a scratch repository, and the same with each of the four refusals taken out
function selftest(){
  const T=fs.mkdtempSync(path.join(os.tmpdir(),'control-records-'));let ok=0,bad=0;const t=(c,m)=>{c?ok++:bad++;console.log((c?'PASS ':'FAIL ')+m);};
  const g=(...a)=>{const r=git(['-C',T,'--git-dir='+path.join(T,'.git'),'--work-tree='+T,'-c','user.email=t@t','-c','user.name=t','-c','commit.gpgsign=false',...a],T);if(r.status!==0&&a[0]!=='diff')throw new Error('git '+a.join(' ')+': '+r.stderr);return r.stdout.trim();};
  for(const v of ['GIT_DIR','GIT_WORK_TREE','GIT_INDEX_FILE','GIT_OBJECT_DIRECTORY'])delete process.env[v];
  try{const w=(f,s)=>{fs.mkdirSync(path.dirname(path.join(T,f)),{recursive:true});fs.writeFileSync(path.join(T,f),s);};const rd=f=>fs.readFileSync(path.join(T,f),'utf8');
    const GATE="'use strict';\n// gates/regress/01-a.js - a gate.\n// WHY: a fixture.\nconst L=require('../lib');\nL.say(a,'TC-A1 one');\nL.say(b,'TC-A2 two');\n";
    cp.execFileSync('git',['init','-q','-b','main',T]);w('gates/regress/01-a.js',GATE);w('gates/regress/02-b.js',GATE);g('add','-A');g('commit','-qm','seed');const sha=g('rev-parse','HEAD');
    const log=(p,f,n)=>'# j  try\n=== build #1 -> x (exit 0)\n=== run node gates/regress/01-a.js  CT_APP=x  (exit '+(f.length?1:0)+', 7s)\n'+'PASS a line\n'.repeat(p)+f.map(x=>'FAIL '+x+'\n').join('')+(n||'');
    const real={name:'real',md5:'aaaaaaaaaaaa',outcome:'PASSED',secs:7,runs:readRuns(log(12,[]))};
    const brk=(o)=>Object.assign({name:'break:cut',why:'the box cuts\n its words',md5:'bbbbbbbbbbbb',outcome:'CAUGHT',secs:7,runs:readRuns(log(10,['kunal761: TC-A1 one','se: TC-A2b two','se: TC-A1 again']))},o);
    const S=(o)=>Object.assign({kind:'pairs',id:'job-1',gate:'gates/regress/01-a.js',base:sha,date:'2026-12-23',at:'x',verdict:'CHECKED',tries:[real,brk({runs:readRuns(log(10,['kunal761: TC-A1 one','se: TC-A2b two']))})]},o);
    t(readRuns(log(3,['x']))[0].pass===3&&readRuns(log(3,['x']))[0].fail.length===1&&readRuns('PASS before any run\n').length===0,'C1 the lines of a run are counted from its own head on, and nothing before it');
    const want='// CONTROL-RECORD: '+sha.slice(0,8)+' 2026-12-23 total=12 red=2 scope=trial:bbbbbbbbbbbb how=T '+MARK+' gates/pairs/jobs/job-1.json, break cut: the box cuts its words - red: TC-A1, TC-A2b; the real code (bundle aaaaaaaaaaaa) 12 of 12 in the same run';
    let r=linesOf(S(),'T');t(r.out.length===1&&r.out[0].line===want&&/^\s*\/\/\s*CONTROL-RECORD:\s*([0-9a-f]{7,40})\s+(\d{4}-\d{2}-\d{2})\s+total=(\d+)\s+red=(\d+)\s+scope=(\S+)\s+how=(\S.*)$/.test(r.out[0].line),'C2 a caught break gives one line, in the form control-audit.js reads: '+(r.out[0]||{line:'none'}).line);
    t(linesOf(S({tries:[real,brk({outcome:'BLIND',runs:readRuns(log(12,[]))})]})).out.length===0,'C3 a break the gate did not catch gives no line');
    t(linesOf(S({tries:[real,brk({outcome:'BLIND',runs:readRuns(log(10,['TC-Z9 a line the job does not grade','TC-Z8 another']))})]})).out.length===0,'C3b nor one that reddened only lines the job does not grade (the machine reads BLIND)');
    t(linesOf(S({tries:[Object.assign({},real,{outcome:'OVER STRICT'}),brk({runs:readRuns(log(10,['TC-A1 one']))})]})).out.length===0,'C4 a run whose real code was not green gives no line');
    t(linesOf(S({tries:[brk()]})).out.length===0,'C4b nor a run without the real code');
    t(linesOf(S({tries:[real,brk()]})).out.length===0,'C5 a broken copy that ran more lines (13) than the real code (12) gives no line');
    t(linesOf(S({tries:[real,brk({runs:readRuns(log(12,[]))})]})).out.length===0,'C6 CAUGHT with no FAIL line in the output gives no line');
    const D=path.join(T,'store');fs.mkdirSync(D);const put=(s)=>fs.writeFileSync(file(D,s),JSON.stringify(s));const q=(fn)=>{const L=[],c=console.log;console.log=(x)=>L.push(x);let rc;try{rc=fn();}finally{console.log=c;}return {rc,out:L.join('\n')};};
    put(S());let x=q(()=>write(T,D,{tag:'T'}));
    t(x.rc===0&&rd('gates/regress/01-a.js')===GATE.replace("// WHY: a fixture.\n","// WHY: a fixture.\n"+want+'\n')&&rd('gates/regress/02-b.js')===GATE,'C7 the line goes in at the end of the gate\'s opening comment, nothing else in it changes, and no other gate is touched');
    put(S({date:'2026-12-28',tries:[real,brk({md5:'cccccccccccc',runs:readRuns(log(9,['TC-A1 one']))})]}));x=q(()=>write(T,D,{tag:'T'}));const L2=rd('gates/regress/01-a.js').split('\n').filter(l=>/CONTROL-RECORD:/.test(l));
    t(L2.length===1&&/ 2026-12-28 total=10 red=1 scope=trial:cccccccccccc /.test(L2[0]),'C8 run again, the line of the same job and break is replaced, not added to');
    w('gates/regress/01-a.js',rd('gates/regress/01-a.js').replace('// WHY: a fixture.\n','// WHY: a fixture.\n// CONTROL-RECORD: '+sha.slice(0,8)+' 2026-12-01 total=2 red=1 scope=full how=one written before this file was\n'));x=q(()=>write(T,D,{tag:'T'}));const L3=rd('gates/regress/01-a.js').split('\n').filter(l=>/CONTROL-RECORD:/.test(l));
    t(L3.length===2&&/one written before/.test(L3[0]),'C9 a line it did not write stays, and its own goes after it');
    w('gates/regress/01-a.js',GATE.replace("L.say(b,'TC-A2 two');","L.say(b,'TC-A2 two, reworded');"));x=q(()=>write(T,D,{tag:'T'}));
    t(x.rc===1&&/1 of the 2 assertion lines it ran are gone/.test(x.out)&&!/CONTROL-RECORD/.test(rd('gates/regress/01-a.js')),'C10 a gate whose checks changed after the run gets no line, and is named: '+x.out.split('\n')[0]);
    w('gates/regress/01-a.js',GATE+"L.say(c,'TC-A3 three');\n");x=q(()=>write(T,D,{tag:'T',dry:true}));t(x.rc===0&&/^WOULD /.test(x.out)&&!/CONTROL-RECORD/.test(rd('gates/regress/01-a.js')),'C11 a gate that only grew can take the line; --dry says so and writes nothing');
    const B={kind:'before',id:'01-a',gate:'gates/regress/01-a.js',from:'1234567890ab',base:sha,date:'2026-12-23',at:'x',tries:[real,brk({name:'before',why:'the old words',runs:readRuns(log(11,['TC-A2 two']))})]};
    t(linesOf(B,'T').out[0].line.includes(' how=T '+MARK+' THE TREE BEFORE (12345678\'s chess.jsx): the old words - red: TC-A2; '),'C12 the tree before a change gives its line too, and says which tree');
    t(linesOf(Object.assign({},B,{env:{CT_G1_ONLY:'A',CT_G1_GEOS:'se'}}),'T').out[0].line.includes(' THE TREE BEFORE (12345678\'s chess.jsx, CT_G1_ONLY=A CT_G1_GEOS=se): the old words'),'C12b and the switches it was narrowed with');
    // C14 a gate whose assertions go through its own function: the run was made before the gate named it (no L.say( line at that commit), the gate names it now
    {const G3="'use strict';\n// gates/regress/03-c.js - a gate.\nconst L=require('../lib');const say=L.say;\nsay(a,'TC-C1 one');\nsay(b,'TC-C2 two');\n";w('gates/regress/03-c.js',G3);g('add','-A');g('commit','-qm','a gate that says through its own name');const sha3=g('rev-parse','HEAD');
      const D3=path.join(T,'store3');fs.mkdirSync(D3);fs.writeFileSync(file(D3,S({id:'job-3',gate:'gates/regress/03-c.js',base:sha3})),JSON.stringify(S({id:'job-3',gate:'gates/regress/03-c.js',base:sha3})));
      let y=q(()=>write(T,D3,{tag:'T'}));const before=y.rc===1&&/has no assertion line/.test(y.out)&&!/CONTROL-RECORD/.test(rd('gates/regress/03-c.js'));
      w('gates/regress/03-c.js',G3.replace("// gates/regress/03-c.js - a gate.\n","// gates/regress/03-c.js - a gate.\n// CONTROL-ASSERT-CALL: say\n"));y=q(()=>write(T,D3,{tag:'T'}));
      const named=y.rc===0&&rd('gates/regress/03-c.js').split('\n').filter(l=>/CONTROL-RECORD:/.test(l)).length===1;
      w('gates/regress/03-c.js',rd('gates/regress/03-c.js').replace("say(b,'TC-C2 two');","say(b,'TC-C2 two, reworded');").split('\n').filter(l=>!/CONTROL-RECORD:/.test(l)).join('\n'));y=q(()=>write(T,D3,{tag:'T'}));
      const movedToo=y.rc===1&&/1 of the 2 assertion lines it ran are gone/.test(y.out);
      t(before&&named&&movedToo,'C14 a gate that says through its own function gets no line while it does not name it ('+before+'), gets it from the same run once it does ('+named+'), and a line of it reworded after the run is still seen gone ('+movedToo+')');}
    // C13 THE SUBJECT REMOVED (CLAUDE.md): with each refusal taken out, exactly the arm that holds it goes red
    if(process.env.CT_CR_SUBJECT!=='off'){const me=fs.readFileSync(__filename,'utf8').replace("require('./run-pairs.js')",()=>'require('+JSON.stringify(path.join(HERE,'run-pairs.js'))+')');
      for(const [tag,a,b,arms] of [['the real code need not be green',"if(!real||real.outcome!=='PASSED'){","if(!real){",'C4'],['a break need not be caught',"if(t.outcome!=='CAUGHT'){","if(false){",'C3b'],['a caught break need not show a FAIL',"if(!r||!r.fail.length){","if(!r){",'C6'],
        ['the total is not bounded',"if(total>top){","if(false){",'C5'],['the gate may have moved',"if(m){why.push(S.id+': '+m);continue;}","",'C10,C14'],['the marks are read at the run\'s commit',"const mk=marks(rdNow(rel));","const mk=null;",'C14']]){
        const cut=me.replace(a,()=>b),f=path.join(T,'cut.js');fs.writeFileSync(f,cut);const c=cp.spawnSync('node',[f,'--selftest'],{encoding:'utf8',env:Object.assign({},process.env,{CT_CR_SUBJECT:'off'})});
        const red=((c.stdout||'').match(/^FAIL (C\d+b?)/gm)||[]).map(l=>l.slice(5)).join(',');
        t(cut!==me&&red===arms&&c.status===1,'C13 with this taken out - '+tag+' - exactly '+arms+' goes red: '+(red||'none')+' (exit '+c.status+')');}}
  }finally{fs.rmSync(T,{recursive:true,force:true});}
  console.log('control-records selftest: '+ok+' pass / '+bad+' fail');return bad?1:0;
}

function args(av){const o={_:[]};for(let i=0;i<av.length;i++){const a=av[i];if(!/^--/.test(a)){o._.push(a);continue;}const k=a.slice(2);if(k==='dry'||k==='selftest'||k==='one-break'){o[k]=true;continue;}
    const v=av[++i];if(k==='job'||k==='env'||k==='only-break')(o[k]=o[k]||[]).push(...(k==='env'?[v]:String(v).split(',')));else if(k==='gates')o[k]=String(v).split(',');else o[k]=v;}return o;}
if(require.main===module){const o=args(process.argv.slice(2));const v=o._[0];o.store=path.resolve(o.store||path.join(HERE,'logs','control-records'));
  if(o.selftest)process.exitCode=selftest();
  else if(v==='run'&&o.job)process.exitCode=runJobs(o);
  else if(v==='before'&&o.gate&&o.from)process.exitCode=runBefore(o);
  else if(v==='write')process.exitCode=write(ROOT,o.store,o);
  else if(v==='table')process.exitCode=table(o.store);
  else{console.log('usage: node gates/pairs/control-records.js run --job <id> [...] | before --gate <n> --from <sha> | write [--dry] | table | --selftest   (options in the head of the file)');process.exitCode=2;}}
module.exports={readRuns,linesOf,insert,moved,ids};
