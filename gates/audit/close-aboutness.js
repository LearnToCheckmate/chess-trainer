#!/usr/bin/env node
// gates/audit/close-aboutness.js - IS A CLOSE'S EVIDENCE ABOUT THE JOB IT CLOSES? [batch 17 OP4, seat B6;
// jobs/eleven-jobs-were-closed-on-another-jobs-evidence-rotated-by-one-2026-10-06]
//
// WHY. The 2026-10-04T03:20Z closing sweep wrote eleven evidence bundles one document off, around a cycle of eleven
// jobs, and nothing noticed for two days. The job's theCHECKTHATSTOPSIT: "A close whose closedEvidence quotes a file
// the job's own theFix, case or whereTheFixProbablyIs never mentions is a mismatch. That is one string test per
// close." The rotation was put back on 2026-10-06; the string test was never built anywhere. Its home is the
// close-WRITING step - the closer lane, prompts/orchestrator step 0e, prompts/orchestrator-writes step 7 - and the
// daily reconcile's sweep line, all of them tracker prompts this repository cannot edit. This file is the REPO PART:
// the test as one function and a command a close-writer or the reconcile can run over a job document (or a
// directory of them) before writing, with its controls. Wiring it into those steps is the tracker's edit.
//
// THE TEST, two arms, a close is EVIDENCE-NOT-ABOUT-THIS-JOB when either fires:
//   FILE  every file and "gate N" the evidence cites (closedEvidence.file and the paths in its quote and source;
//         closed.evidence) is looked for in the job's OWN fields - every field the close did not write. A close
//         is flagged when NOTHING it cites is mentioned and at least one cited thing is testable. Not testable
//         (neutral, reported): chess.jsx, app.js and index.html, which every app fix cites and so name no job; a
//         path that is not a file in this repository (a tracker path); and a file or gate ADDED AFTER the job
//         was written (git log --diff-filter=A against createdAt), because a fix's new gate cannot be named by
//         the job that asked for it. "Nothing" and not "something": a close may cite a supporting artefact the
//         job never named (gate 118 beside gate 133, measured), and a rotation moves the WHOLE bundle.
//   ASKED when the evidence carries whatTheJobAsked, at least ASKED_MIN (0.6) of its distinct words must occur in
//         the job's own fields. Calibrated on the cycle: aligned 0.667 to 1.0 (lowest review-grade-counts 12 of
//         18), rotated 0.0 to 0.5 (highest fix-two-gate-comments 8 of 16). THE MARGIN IS THIN and that is said
//         here, not hidden: 0.5 against 0.667 on eleven cases.
// MEASURED (15 Dec 2026, tracker read-only): on the eleven as they stand, 0 flagged; with the 4 Oct rotation rebuilt,
// 11 of 11 flagged (FILE arm 4, ASKED arm 11). Over 234 closed jobs read from the tracker (two pages of status
// closed), 27 cite a file or gate and 0 are flagged; 207 cite none (a close whose evidence is prose only cannot
// be tested by this, and is counted, not passed).
//
// THE CONTROLS RUN WITH THEIR SUBJECT REMOVED (CLAUDE.md, #550 item (126)), 15 Dec 2026, each a copy of this file in gates/audit/:
//   FILE arm stubbed (its reasons.push guarded by false): 8 pass, 3 fail - C4, C5, C10 red.
//   ASKED arm stubbed: 9 pass, 2 fail - C3 (4 of 11 flagged) and C4 red.
//   BOTH stubbed (every close passes): 7 pass, 4 fail - C3 (0 of 11), C4, C5, C10 red. This file: 11 pass, 0 fail.
// WHAT IT CANNOT SEE, said rather than left to be found: a close that cites no file, no gate and carries no
// whatTheJobAsked (207 of the 234 measured) is UNTESTABLE here and counted as such; and two jobs about the SAME file
// whose evidence is swapped pass the FILE arm and are caught only by ASKED, so a close-writer that drops
// whatTheJobAsked from its evidence switches the stronger arm off. Requiring that field at write time is the
// tracker's edit, not this file's.
// USAGE
//   node gates/audit/close-aboutness.js <job.json | dir of job jsons> ...   exit 1 if any closed job is flagged
//   node gates/audit/close-aboutness.js --selftest                         the controls; no tracker needed
//   A job file may be the bare document or an ArtifactData out_dir file ({data:{...}}). CT_ROOT = the repository
//   whose git history dates the cited files (default: this file's repository).
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');

const CLOSE_FIELDS=/^(closed|closedEvidence|closedMethod|closedAdversaryNote|closedAdversaryVerdict|outcome|reopenIf|sharedEvidenceLine_note|fixNotAsWritten_note|evidenceRotatedBack.*)$/;
const UNIVERSAL=new Set(['chess.jsx','app.js','index.html']);   // the app is one source file: every app fix cites it, so naming it says nothing about WHICH job
const ASKED_MIN=0.6;
const FILE_RE=/(?:[\w.-]+\/)*[\w.-]+\.(?:jsx|js|sh|md|tsv|json|html|txt|css)\b/g;
const GATE_RE=/(?<![\w-])gate (\d{1,3})\b/gi;   // "gate 20" as prose; "gate-20" inside a document id is not a citation (measured: patch-burst02-gate-20-review)
const STOP=new Set('that this with from what when then they their there have been were which into only does each make made more than also would should could about after before other these those under over just like said says gate gates file line jobs chess.jsx'.split(' '));

const str=v=>typeof v==='string'?v:JSON.stringify(v);
function ownText(job,id){return (id||'')+'\n'+Object.keys(job).filter(k=>!CLOSE_FIELDS.test(k)).map(k=>k+': '+str(job[k])).join('\n');}
function evidenceText(job){const p=[];const ev=job.closedEvidence;   // the quoted line and its file; a free-text note beside it is commentary, not a citation
  if(ev&&typeof ev==='object'){for(const k of ['file','quote','source'])if(typeof ev[k]==='string')p.push(ev[k]);}else if(typeof ev==='string')p.push(ev);
  if(job.closed&&typeof job.closed==='object'&&job.closed.evidence)p.push(str(job.closed.evidence));
  return p.join('\n');}
function cited(job){const out=new Map();const ev=job.closedEvidence;const add=(k,v)=>{if(!out.has(k))out.set(k,v);};
  if(ev&&typeof ev==='object'&&typeof ev.file==='string')add(ev.file,{kind:'file'});
  const t=evidenceText(job);
  for(const m of t.match(FILE_RE)||[]){if(/^\d/.test(m)&&!/\//.test(m))continue;add(m,{kind:'file'});}
  let m;GATE_RE.lastIndex=0;while((m=GATE_RE.exec(t)))add('gate '+m[1],{kind:'gate',n:m[1]});
  return out;}
function mentions(own,key,info){
  const gateNo=info.kind==='gate'?info.n:((/(?:^|\/)regress\/(\d+)-/.exec(key)||[])[1]);
  if(gateNo&&(new RegExp('\\bgate[ -]?'+gateNo+'\\b','i').test(own)||new RegExp('(?:^|[^\\d])'+gateNo+'-[a-z]','i').test(own)))return true;
  if(info.kind==='gate')return false;
  const low=own.toLowerCase();return low.includes(key.toLowerCase())||low.includes(path.basename(key).toLowerCase());}
let _files=null,_filesRoot=null;
function repoFiles(root){if(_files&&_filesRoot===root)return _files;_filesRoot=root;try{_files=cp.execFileSync('git',['-C',root,'ls-files'],{encoding:'utf8',maxBuffer:1<<26}).split('\n').filter(Boolean);}catch(e){_files=[];}return _files;}
function resolve(root,key,info){const F=repoFiles(root);
  if(info.kind==='gate'){const re=new RegExp('^gates/regress/0*'+info.n+'-[^/]+\\.js$');return F.filter(f=>re.test(f));}
  const k=key.replace(/^.*?(?=(?:gates|claude|functions|tools|scripts)\/)/,'');   // /home/claude/mainsnap/gates/... -> gates/...
  if(F.includes(k))return [k];const b=path.basename(k);return F.filter(f=>path.basename(f)===b);}
const _added=new Map();
function addedAt(root,f){const key=root+'\0'+f;if(_added.has(key))return _added.get(key);let t=null;
  try{const o=cp.execFileSync('git',['-C',root,'log','--diff-filter=A','--follow','--format=%cI','--',f],{encoding:'utf8'}).trim().split('\n').filter(Boolean);t=o.length?o[o.length-1]:null;}catch(e){t=null;}
  _added.set(key,t);return t;}
const words=s=>new Set((s.toLowerCase().match(/[a-z0-9][a-z0-9_.\-]{3,}/g)||[]).filter(w=>!STOP.has(w)));
function askedOverlap(job,own){const ev=job.closedEvidence;const a=ev&&typeof ev==='object'&&ev.whatTheJobAsked;if(!a)return null;
  const ow=words(own),aw=[...words(a)];if(!aw.length)return null;return {n:aw.length,hit:aw.filter(w=>ow.has(w)).length};}

function aboutness(job,id,root){const own=ownText(job,id);const c=cited(job);const hit=[],missing=[],neutral=[];
  const born=Date.parse(job.createdAt||'')||null;
  for(const [k,info] of c){if(mentions(own,k,info)){hit.push(k);continue;}
    if(info.kind==='file'&&UNIVERSAL.has(path.basename(k))){neutral.push(k+' (the app source: names no job)');continue;}
    if(!root){missing.push(k);continue;}
    const R=resolve(root,k,info);if(!R.length){neutral.push(k+' (not a file in this repository)');continue;}
    const a=R.map(f=>addedAt(root,f)).filter(Boolean).map(Date.parse);
    if(born&&a.length&&Math.min(...a)>born){neutral.push(k+' (added after the job was written)');continue;}
    missing.push(k);}
  const ao=askedOverlap(job,own);const reasons=[];
  if(missing.length&&!hit.length)reasons.push('cites '+missing.join(', ')+' and nothing the job\'s own fields mention');
  if(ao&&ao.hit/ao.n<ASKED_MIN)reasons.push('its whatTheJobAsked shares '+ao.hit+' of '+ao.n+' words with the job (under '+ASKED_MIN+')');
  return {id,cited:[...c.keys()],hit,missing,neutral,asked:ao,ok:reasons.length===0,reasons,hasEvidence:c.size>0||!!ao};}
module.exports={aboutness,ownText,cited,CLOSE_FIELDS,ASKED_MIN};

function selftest(root){
  const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','close-aboutness-cycle11.json'),'utf8'));
  let pass=0,fail=0;const say=(ok,msg,extra)=>{if(ok)pass++;else fail++;console.log((ok?'PASS ':'FAIL ')+msg+(extra!==undefined?'  '+JSON.stringify(extra):''));};
  const pairs=FX.cycle.map(s=>s.split(' -> '));const J=FX.jobs;
  // a denominator first, in its own assertion: every one of the eleven is present with its own evidence
  say(pairs.length===11&&pairs.every(([c,o])=>J[c]&&J[o]&&J[o].closedEvidence&&J[o].closedEvidence.whatTheJobAsked),'C1 PRECONDITION the fixture holds the eleven cycle jobs, each with its own closedEvidence and whatTheJobAsked ('+pairs.length+')');
  const aligned=pairs.map(([c,o])=>aboutness(J[o],o,root));
  say(aligned.every(r=>r.ok&&r.hasEvidence),'C2 the eleven as they stand (rotated back 2026-10-06): none is flagged',aligned.filter(r=>!r.ok).map(r=>r.id+': '+r.reasons.join('; ')));
  const rotated=pairs.map(([c,o])=>aboutness(Object.assign({},J[c],{closedEvidence:J[o].closedEvidence}),c,root));
  say(rotated.every(r=>!r.ok),'C3 THE DEFECT REBUILT: each carrier holding its owner\'s evidence, as the 2026-10-04T03:20Z sweep wrote it - all eleven flagged ('+rotated.filter(r=>!r.ok).length+' of 11)',rotated.filter(r=>r.ok).map(r=>r.id));
  const byFile=rotated.filter(r=>r.reasons.some(x=>/^cites /.test(x))).length,byAsked=rotated.filter(r=>r.reasons.some(x=>/whatTheJobAsked/.test(x))).length;
  say(byFile===4&&byAsked===11,'C4 both arms fire on the rotation as measured: FILE on 4 (the carriers handed 20-review.js, 15-gallery-playall.js twice and USER-STORIES.md), ASKED on 11 ('+byFile+', '+byAsked+')');
  // the FILE arm alone, on cases built so the ASKED arm is silent (no whatTheJobAsked)
  const base={status:'closed',createdAt:'2026-10-01T00:00:00Z',title:'gate 20 says nothing scrolls',theFix:'drop the docScroll conjunct in gates/regress/20-review.js'};
  const ev=(o)=>Object.assign({},base,{closedEvidence:o});
  const r5=aboutness(ev({file:'gates/regress/15-gallery-playall.js',quote:'x'}),'t5',root);
  say(!r5.ok&&r5.missing.includes('gates/regress/15-gallery-playall.js'),'C5 a close citing only a pre-existing file the job never names is flagged',r5.reasons);
  const r6=aboutness(ev({file:'gates/regress/20-review.js',quote:'x'}),'t6',root);
  say(r6.ok&&r6.hit.length===1,'C6 the same close citing the job\'s own file passes',r6);
  const r7=aboutness(ev({file:'gates/regress/20-review.js',quote:'see gates/regress/15-gallery-playall.js too'}),'t7',root);
  say(r7.ok&&r7.missing.length===1,'C7 a SUPPORTING citation beside the job\'s own file passes (the gate 118 beside gate 133 case): flagged only when nothing cited is the job\'s',r7);
  const r8=aboutness(ev({file:'chess.jsx',quote:'chess.jsx:100 x'}),'t8',root);
  say(r8.ok&&r8.neutral.length>0,'C8 chess.jsx alone is neutral (every app fix cites it), not a pass by mention and not a flag',r8.neutral);
  const r9=Object.assign({},base,{createdAt:'2000-01-01T00:00:00Z'});const g271=aboutness(Object.assign({},r9,{closedEvidence:{file:'gates/regress/271-brilliant-claims-are-checked.js',quote:'x'}}),'t9',root);
  say(g271.ok&&g271.neutral.some(x=>/added after/.test(x)),'C9 a file added AFTER the job was written is neutral (a fix\'s new gate cannot be named by the job that asked for it)',g271.neutral);
  const r10=aboutness(Object.assign({},base,{closed:{evidence:'patch-burst02-gate-20-review in the patches collection; gate 15 green'}}),'t10',root);
  say(!r10.ok&&r10.cited.join()==='gate 15','C10 "gate-20" inside a document id is not a citation; "gate 15" in prose is, and is flagged here',r10.cited);
  const r11=aboutness(Object.assign({},base,{closed:{note:'done, measured on the phone'}}),'t11',root);
  say(r11.ok&&!r11.hasEvidence,'C11 a close that cites nothing is reported as untestable (hasEvidence false), never as tested',r11);
  return {pass,fail};
}

if(require.main===module){
  const ROOT=process.env.CT_ROOT||path.join(__dirname,'..','..');const args=process.argv.slice(2);
  if(args[0]==='--selftest'){const {pass,fail}=selftest(ROOT);console.log('close-aboutness selftest: '+pass+' pass, '+fail+' fail');process.exit(fail?1:0);}
  if(!args.length){console.error('usage: node gates/audit/close-aboutness.js <job.json | dir> ... | --selftest');process.exit(2);}
  let n=0,noev=0,flagged=0;
  for(const a of args){const files=fs.statSync(a).isDirectory()?fs.readdirSync(a).filter(f=>f.endsWith('.json')).map(f=>path.join(a,f)):[a];
    for(const f of files){const d0=JSON.parse(fs.readFileSync(f,'utf8'));const d=d0.data||d0;if(d.status!=='closed')continue;n++;
      const r=aboutness(d,path.basename(f,'.json'),ROOT);
      if(!r.hasEvidence){noev++;continue;}
      if(!r.ok){flagged++;console.log('EVIDENCE-NOT-ABOUT-THIS-JOB '+r.id+' | '+r.reasons.join('; '));}
      else if(process.env.CT_VERBOSE)console.log('ok '+r.id+' | mentioned: '+(r.hit.join(', ')||'-')+' | neutral: '+(r.neutral.join(', ')||'-'));}}
  console.log('close-aboutness: closed '+n+', citing no file or gate (untestable) '+noev+', tested '+(n-noev)+', flagged '+flagged);
  if(n===0){console.log('close-aboutness: NOTHING TO TEST (no closed job in the input)');process.exit(2);}
  process.exit(flagged?1:0);
}
