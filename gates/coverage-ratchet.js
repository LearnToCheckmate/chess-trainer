#!/usr/bin/env node
'use strict';
// gates/coverage-ratchet.js - ENTRY TWO IN THE ONE DOOR: THE COVERAGE RATCHET. A gate that covers LESS than its row says is refused.
// #554 B2, jobs/entry-two-the-coverage-ratchet-2026-10-10, theFIX parts (3) and (4), on top of part (1) (#550 helper A: every gate's
// done() prints `COVERAGE <label> geos=<a,b> configs=<c,d>`, gates/lib.js coverageLine).
//
// WHY: every gate's coverage is a hand-typed array inside the gate (its geometries, its stores, its engine mode). A gate edited to
// run fewer of them still goes green with fewer PASS lines, and gates/assertion-counts.tsv sees only the count, so a gate that
// swaps one geometry for another of the same size is invisible to it. This pins WHAT each gate visited, per section of a full log.
//
// THE REGISTER: gates/coverage-pins.tsv, one row per gate section: section<TAB>geos<TAB>configs<TAB>build<TAB>note.
//   geos     comma list, as the COVERAGE line prints them (a GEOS name, or inline:WxH), '-' for none
//   configs  comma list of configurations; each is '+'-joined ATOMS (engineFail=pool, dev=off, pro, store=ct_a+ct_b ...). Every
//            token from the first 'store=' on is a store KEY, so 'store=ct_a+ct_b' is the atoms store:ct_a and store:ct_b.
// A row is a FLOOR: the log must carry every pinned geometry, and for every pinned configuration SOME logged configuration whose
// atoms include all of its atoms (a gate that seeds one more store key still covers the configuration it had). More is allowed
// and printed (WIDER); a row is never written narrower by `record` without `--narrow '<reason>'`, which writes 'narrowed: <reason>'
// into its note - the one way a row may lose a geometry or configuration (`narrowed` checks HEAD's committed copy for that).
//
//   node gates/coverage-ratchet.js check <register> <log>          NARROWER/ABSENT lines, exit 1 if any (WIDER lines with --wider)
//   node gates/coverage-ratchet.js narrowed <register> <committed>  NARROWED <section> for a row that lost a geometry or
//                                                                   configuration against <committed> with no 'narrowed:' note; exit 1
//   node gates/coverage-ratchet.js record <register> <log> '#NNN' [--narrow '<reason>']   pin every section of a FULL log
//   node gates/coverage-ratchet.js record-sections <register> <log> '#NNN' --sections a,b --narrow '<reason>'
//                                                                   narrow ONLY the named rows, from a full or a SUBSET log
//   node gates/coverage-ratchet.js --selftest                      its controls, on fixtures; prints 'COVRATCHET SELFTEST N pass / M fail'
// Exit 2 on anything it cannot read: a register or a log it could not read is never a clearance.
// KNOW ITS LIMIT: it pins what the harness was HANDED (launch options), not what a gate asserted there, and `states=` is not
// recorded. Part (2) of theFIX is done since #554 B3: launch() refuses an inline {w,h} and every geometry is a GEOS name, so the
// inline:WxH tokens the register was seeded with are read as A SIZE: a GEOS key of that w x h covers one (check, narrowed, and the
// WIDER surplus), and nothing else does. `record` then writes the key. Two keys share a size (kunal761 and w375h761; kunal730 and w375h730i; w730h375 and
// w730h375i, told apart by ct_safe): either covers the inline token, because that token never carried the insets. Controls CR14-CR17.
// THE REGISTER WAS SEEDED from claude/agents/gatelogs/553c-all.log (GATES GREEN #553, the newest full green log in the repo): 204 rows,
// and `check` over that log exits 0. Gates changed since its gated tree (3bdbc3b9) were read for launch() changes: every one ADDS a
// launch or a store key (11, 176, 227, 230, 248, 250), none drops a geometry - so the first #554 suite should read WIDER, not NARROWER.
// CONTROLS (#554 B2, 1 Dec 2026; the selftest 15/0): check() never pushing NARROWER - CR2, CR3, CR10b red (12/3); narrowed() returning
// nothing - CR8, CR10, CR11, CR13 red (11/4); gates.sh's green line without COVFALL - its selftest CV2 red (474/1).
// RECORD-SECTIONS [#554 B3, the lead's call (A), 3 Dec 2026]: `record` takes only a GATES GREEN full log, and a full run cannot end
// green while a pinned row is narrower than its gate - so a deliberate re-key that drops a geometry or a configuration (20-review's
// ct_revgrade at 2d4b634f, 53-lesson-hit-area's sideways columns at fa744e5e) could never be accepted before the run it blocks. This
// mode narrows ONLY the rows it names, from any log (a subset run of just those gates is the intended input), and refuses (exit 1):
// without --narrow; a named section absent from the log, or with no COVERAGE line, or whose own footer is not 'N pass, 0 fail' with N
// above 0; a named row not already in the register; and a named row the log does not NARROW (a loss is required - a row that only keeps
// or only widens goes through `record` on a green full log, so this mode can never be the way a row grows). Each rewritten note is
// 'narrowed: <reason> [record-sections, <log file>, <build>]'. Every other line of the register is left byte-identical, asserted before
// the file is written. Controls CR18-CR25.
const fs=require('fs');
function sections(logText){ // section -> {geos:Set, configs:[Set...], seen:bool}
  const out=new Map();let sec=null;
  for(const line of logText.split('\n')){
    const h=/^=== (\S+) ===/.exec(line);if(h){sec=h[1];if(!out.has(sec))out.set(sec,{geos:new Set(),configs:[],cov:false});continue;}
    const c=/^COVERAGE \S+ geos=(\S+) configs=(\S+)\s*$/.exec(line);
    if(c&&sec){const s=out.get(sec);s.cov=true;for(const g of c[1].split(','))if(g&&g!=='-')s.geos.add(g);
      for(const k of splitCfgs(c[2]))s.configs.push(atoms(k));}
  }
  return out;
}
// configs are joined with ',' and an atom can carry one (realInsets=51,31), so a piece that starts with a digit continues the previous one
function splitCfgs(t){const out=[];for(const x of String(t).split(',')){if(!x)continue;if(/^\d/.test(x)&&out.length)out[out.length-1]+=','+x;else out.push(x);}return out.filter(x=>x!=='-');}
function atoms(cfg){const a=new Set();let st=false;for(const t of cfg.split('+')){if(t.startsWith('store=')){st=true;a.add('store:'+t.slice(6));}else if(st)a.add('store:'+t);else a.add(t);}return a;}
function readReg(f){const t=fs.readFileSync(f,'utf8');const rows=new Map();
  for(const l of t.split('\n')){if(!l.trim()||/^\s*#/.test(l))continue;const p=l.split('\t');if(p.length<3)continue;
    rows.set(p[0],{geos:p[1]==='-'?[]:p[1].split(',').filter(Boolean),configs:splitCfgs(p[2]),build:p[3]||'',note:p[4]||''});}
  return {rows,text:t};}
const sub=(a,b)=>{for(const x of a)if(!b.has(x))return false;return true;};
// A GEOMETRY TOKEN'S SIZE: inline:WxH is its own; a GEOS key is its entry's (gates/lib.js). An unreadable lib leaves keys sizeless, so an
// inline pin then reads NARROWER - never a clearance. covers(pin,have): the pin itself, or (an inline:WxH pin) a GEOS key of that w x h.
let _geos;function geosTable(){if(_geos===undefined){try{_geos=require('./lib.js').GEOS;}catch(e){_geos=null;}}return _geos;}
function sizeOf(t){const m=/^inline:(\d+)x(\d+)$/.exec(t);if(m)return m[1]+'x'+m[2];const G=geosTable();
  return G&&Object.prototype.hasOwnProperty.call(G,t)?G[t].w+'x'+G[t].h:null;}
function covers(pin,have){if(have.has(pin))return true;if(!/^inline:/.test(pin))return false;const z=sizeOf(pin);
  for(const g of have)if(!/^inline:/.test(g)&&sizeOf(g)===z)return true;return false;}
function check(reg,log,wider){
  const S=sections(log),out=[],wide=[];
  for(const [sec,row] of reg.rows){
    const s=S.get(sec);
    if(!s){if(!/^retired:/.test(row.note))out.push('ABSENT '+sec);continue;}   // a row whose note says 'retired: <why>' is a gate that left on purpose
    if(!s.cov&&(row.geos.length||row.configs.length)){out.push('NARROWER '+sec+' (no COVERAGE line in its section)');continue;}
    const mg=row.geos.filter(g=>!covers(g,s.geos));
    const mc=row.configs.filter(c=>{const A=atoms(c);return !s.configs.some(L=>sub(A,L));});
    if(mg.length||mc.length)out.push('NARROWER '+sec+(mg.length?' geos-missing='+mg.join(','):'')+(mc.length?' configs-missing='+mc.join(','):''));
    else if(wider){const xg=[...s.geos].filter(g=>!row.geos.some(p=>covers(p,new Set([g]))));if(xg.length||s.configs.length>row.configs.length)wide.push('WIDER '+sec+(xg.length?' geos+='+xg.join(','):'')+(s.configs.length>row.configs.length?' configs '+row.configs.length+'->'+s.configs.length:''));}
  }
  return {out,wide};
}
function narrowed(reg,com){const out=[];
  for(const [sec,old] of com.rows){const now=reg.rows.get(sec);
    if(!now){out.push('NARROWED '+sec+' (row deleted)');continue;}
    if(/^narrowed:/.test(now.note))continue;
    const lg=old.geos.filter(g=>!covers(g,new Set(now.geos)));
    const lc=old.configs.filter(c=>{const A=atoms(c);return !now.configs.some(n=>sub(A,atoms(n)));});
    if(lg.length||lc.length)out.push('NARROWED '+sec+(lg.length?' geos-lost='+lg.join(','):'')+(lc.length?' configs-lost='+lc.join(','):''));}
  return out;}
const HEADER='# gates/coverage-pins.tsv - THE COVERAGE RATCHET\'S REGISTER (gates/coverage-ratchet.js). One row per gate section of a full log:\n'+
 '# section<TAB>geos<TAB>configs<TAB>build<TAB>note. A row is a FLOOR on what the gate was handed; written by `record`, never by hand.\n'+
 '# A row loses a geometry or configuration only through `record ... --narrow \'<reason>\'`, which writes \'narrowed: <reason>\' into its note.\n';
function fmtCfg(set){const a=[...set],plain=a.filter(x=>!x.startsWith('store:')),st=a.filter(x=>x.startsWith('store:')).map(x=>x.slice(6)).sort();
  const parts=[...plain.sort()];if(st.length)parts.push('store='+st.join('+'));return parts.join('+')||'default';}
function record(regFile,log,build,narrow){
  const S=sections(log);let reg={rows:new Map()};if(fs.existsSync(regFile))reg=readReg(regFile);
  if(!/^GATES GREEN #\d{3,4}\s*$/.test(log.trim().split('\n').pop()||'')){console.error('coverage-ratchet: REFUSING to record from a log that does not end GATES GREEN #NNN');return 2;}
  const refused=[];
  for(const [sec,s] of S){if(!s.cov)continue;
    const row={geos:[...s.geos].sort(),configs:[...new Set(s.configs.map(fmtCfg))].sort(),build,note:'recorded from '+build};
    const old=reg.rows.get(sec);
    if(old){const tmp={rows:new Map([[sec,{...row,note:''}]])};const n=narrowed(tmp,{rows:new Map([[sec,old]])});
      if(n.length){if(!narrow){refused.push(n[0]);continue;}row.note='narrowed: '+narrow;}}
    reg.rows.set(sec,row);}
  if(refused.length){console.error('coverage-ratchet: REFUSING - recording this log would narrow '+refused.length+' row(s); pass --narrow \'<reason>\' to mean it:\n  '+refused.join('\n  '));return 1;}
  const lines=[...reg.rows].sort((a,b)=>a[0]<b[0]?-1:1).map(([k,r])=>[k,r.geos.join(',')||'-',r.configs.join(',')||'-',r.build,r.note].join('\t'));
  fs.writeFileSync(regFile,HEADER+lines.join('\n')+'\n');console.log('coverage-ratchet: '+lines.length+' row(s) in '+regFile);return 0;}
function footers(logText){const out=new Map();let sec=null;
  for(const line of logText.split('\n')){const h=/^=== (\S+) ===/.exec(line);if(h){sec=h[1];continue;}
    const m=/^(\S+): (\d+) pass, (\d+) fail\s*$/.exec(line);if(m&&sec)out.set(sec,{pass:+m[2],fail:+m[3]});}
  return out;}
function recordSections(regFile,logText,logName,build,names,narrow){
  const refuse=(m)=>{console.error('coverage-ratchet record-sections: REFUSING - '+m);return 1;};
  if(!narrow)return refuse('a narrowing needs --narrow \'<reason>\'');
  if(!names||!names.length)return refuse('name the rows with --sections a,b');
  const text=fs.readFileSync(regFile,'utf8');const lines=text.split('\n');const reg=readReg(regFile);
  const S=sections(logText),F=footers(logText);const put=new Map();
  for(const n of names){const s=S.get(n),f=F.get(n),old=reg.rows.get(n);
    if(!old)return refuse(n+' has no row in '+regFile+' (a new row is pinned by record from a green full log)');
    if(!s)return refuse(n+' is absent from the log');
    if(!s.cov)return refuse(n+' has no COVERAGE line in its section');
    if(!f||!(f.pass>0)||f.fail!==0)return refuse(n+' did not pass in this log ('+(f?f.pass+' pass, '+f.fail+' fail':'no "N pass, 0 fail" footer')+')');
    const row={geos:[...s.geos].sort(),configs:[...new Set(s.configs.map(fmtCfg))].sort()};
    const lost=narrowed({rows:new Map([[n,{...row,note:''}]])},{rows:new Map([[n,old]])});
    if(!lost.length)return refuse(n+' is not narrowed by this log (it keeps or widens its row) - pin that with record from a green full log');
    put.set(n,[n,row.geos.join(',')||'-',row.configs.join(',')||'-',build,'narrowed: '+narrow+' [record-sections, '+logName+', '+build+']'].join('\t'));}
  const outL=lines.map(l=>{const k=l.split('\t')[0];return (!l.startsWith('#')&&put.has(k))?put.get(k):l;});
  // every unnamed line byte-identical, and exactly the named rows changed
  for(let i=0;i<lines.length;i++){const k=lines[i].split('\t')[0];const named=!lines[i].startsWith('#')&&put.has(k);
    if(!named&&outL[i]!==lines[i])return refuse('internal: an unnamed line would change (line '+(i+1)+')');}
  if(outL.length!==lines.length)return refuse('internal: the register would change length');
  fs.writeFileSync(regFile,outL.join('\n'));for(const [n] of put)console.log('coverage-ratchet record-sections: narrowed '+n);return 0;}
function selftest(){
  let p=0,f=0;const st=(n,got,exp)=>{if(got===exp){p++;console.log('COVRATCHET PASS '+n);}else{f++;console.log('COVRATCHET FAIL '+n+' - expected ['+exp+'] got ['+got+']');}};
  const regOf=t=>{const rows=new Map();for(const l of t.split('\n')){if(!l)continue;const q=l.split('\t');rows.set(q[0],{geos:q[1]==='-'?[]:q[1].split(','),configs:splitCfgs(q[2]),build:'',note:q[4]||''});}return {rows};};
  const R=regOf('g1\tkunal761,se\tstore=ct_a,engineFail=pool\t#1\tx');
  const L=(geos,cfg)=>'=== g1 ===\nPASS a\nCOVERAGE G1 geos='+geos+' configs='+cfg+'\nG1: 1 pass, 0 fail\n';
  st('CR1-a-log-at-its-row-is-clean',check(R,L('kunal761,se','store=ct_a,engineFail=pool')).out.join(';'),'');
  st('CR2-(a)-a-geometry-dropped-is-NARROWER',check(R,L('kunal761','store=ct_a,engineFail=pool')).out.join(';'),'NARROWER g1 geos-missing=se');
  st('CR3-a-configuration-dropped-is-NARROWER',check(R,L('kunal761,se','store=ct_a')).out.join(';'),'NARROWER g1 configs-missing=engineFail=pool');
  st('CR4-one-more-store-key-still-covers-the-configuration',check(R,L('kunal761,se','store=ct_a+ct_b,engineFail=pool')).out.join(';'),'');
  st('CR5-(c)-covering-MORE-passes-and-is-printed-WIDER',(()=>{const r=check(R,L('kunal761,se,390','store=ct_a,engineFail=pool,pro'),true);return r.out.join(';')+'|'+r.wide.join(';');})(),'|WIDER g1 geos+=390 configs 2->3');
  st('CR6-a-pinned-gate-gone-from-the-log-is-ABSENT',check(R,'=== g2 ===\n').out.join(';'),'ABSENT g1');
  st('CR6b-a-row-noted-retired-is-not-ABSENT',check(regOf('g1\tkunal\tdefault\t#1\tretired: gate 9 took it'),'=== g2 ===\n').out.join(';'),'');
  st('CR7-a-section-that-lost-its-COVERAGE-line-is-NARROWER',check(R,'=== g1 ===\nG1: 1 pass, 0 fail\n').out.join(';'),'NARROWER g1 (no COVERAGE line in its section)');
  st('CR8-(b)-a-row-narrowed-by-hand-is-NARROWED',narrowed(regOf('g1\tkunal761\tstore=ct_a,engineFail=pool\t#1\tx'),R).join(';'),'NARROWED g1 geos-lost=se');
  st('CR9-and-a-row-narrowed-with-a-reason-is-not',narrowed(regOf('g1\tkunal761\tstore=ct_a,engineFail=pool\t#1\tnarrowed: se moved to gate 9'),R).join(';'),'');
  st('CR10b-a-configuration-carrying-a-comma-is-one-configuration',check(regOf('g1\tkunal\trealInsets=51,31+store=ct_a\t#1\tx'),L('kunal','realInsets=51,31+store=ct_a+ct_b')).out.join(';')+'|'+check(regOf('g1\tkunal\trealInsets=51,31+store=ct_a\t#1\tx'),L('kunal','realInsets=20,0+store=ct_a')).out.join(';'),'|NARROWER g1 configs-missing=realInsets=51,31+store=ct_a');
  // CR14-CR17 [#554 B3, item 111 part (2)]: an inline:WxH pin (the seeded register) is covered by a GEOS key of that size and by nothing else.
  const RI=regOf('g1\tinline:375x730,se\tdefault\t#1\tx');
  st('CR14-an-inline-pin-is-covered-by-the-GEOS-key-of-its-size',check(RI,L('kunal730,se','default')).out.join(';'),'');
  st('CR15-and-not-by-a-key-of-another-size',check(RI,L('kunal,se','default')).out.join(';'),'NARROWER g1 geos-missing=inline:375x730');
  st('CR16-the-key-that-covers-it-is-not-printed-as-WIDER',(()=>{const r=check(RI,L('kunal730,se,390','default'),true);return r.out.join(';')+'|'+r.wide.join(';');})(),'|WIDER g1 geos+=390');
  st('CR17-a-row-rewritten-from-inline-to-its-key-is-not-NARROWED-and-to-another-size-is',narrowed(regOf('g1\tkunal730,se\tdefault\t#1\tx'),RI).join(';')+'|'+narrowed(regOf('g1\tkunal,se\tdefault\t#1\tx'),RI).join(';'),'|NARROWED g1 geos-lost=inline:375x730');
  st('CR10-a-deleted-row-is-NARROWED',narrowed(regOf('g9\t-\t-\t#1\tx'),R).join(';'),'NARROWED g1 (row deleted)');
  const tmp=require('os').tmpdir()+'/covr-'+process.pid+'.tsv';
  try{fs.writeFileSync(tmp,'g1\tkunal761,se\tstore=ct_a\t#1\tx\n');
    const quiet=console.error;console.error=()=>{};
    const r1=record(tmp,L('kunal761','store=ct_a')+'GATES GREEN #222\n','#222');
    const r2=record(tmp,L('kunal761','store=ct_a')+'GATES RED #222\n','#222');
    const r3=record(tmp,L('kunal761','store=ct_a')+'GATES GREEN #222\n','#222','se moved');console.error=quiet;
    st('CR11-record-refuses-to-narrow-a-row-without-a-reason',String(r1),'1');
    st('CR12-record-refuses-a-log-that-is-not-green',String(r2),'2');
    st('CR13-record-narrows-with-a-reason-and-says-so',String(r3)+' '+(fs.readFileSync(tmp,'utf8').split('\n').find(l=>l.startsWith('g1\t'))||'').split('\t').slice(1).join('|'),'0 kunal761|store=ct_a|#222|narrowed: se moved');
  }finally{try{fs.unlinkSync(tmp);}catch(e){}}
  // CR18-CR25 [#554 B3]: record-sections. A two-row register; g1 is narrowed, g2 must stay byte-identical; the log is a SUBSET log (no
  // GATES GREEN line). Every refusal must also leave the file untouched.
  const tmq=require('os').tmpdir()+'/covrs-'+process.pid+'.tsv';
  const REG='# head\ng1\tkunal761,se\tstore=ct_a\t#1\tx\ng2\tkunal  ,390\tdefault\t#0\tan odd line, kept as it is\n';
  const SL=(geos,pass,fail,cov)=>'=== g1 ===\nPASS a\n'+(cov===false?'':'COVERAGE G1 geos='+geos+' configs=store=ct_a\n')+'G1: '+pass+' pass, '+fail+' fail\nsubset run - not a push gate\n';
  const rs=(log,names,why)=>{fs.writeFileSync(tmq,REG);const q=console.error,o=console.log;console.error=()=>{};console.log=()=>{};
    let r;try{r=recordSections(tmq,log,'g-subset.log','#333',names,why);}finally{console.error=q;console.log=o;}return [r,fs.readFileSync(tmq,'utf8')];};
  try{
    const [a0,a1]=rs(SL('kunal761',2,0),['g1'],'se moved');const l1=a1.split('\n');
    st('CR18-record-sections-narrows-the-named-row-from-a-subset-log-and-leaves-every-other-line-byte-identical',
      a0+'|'+(l1[1]||'').split('\t').slice(1).join('|')+'|'+(l1[0]==='# head'&&l1[2]===REG.split('\n')[2]&&l1.length===REG.split('\n').length),
      '0|kunal761|store=ct_a|#333|narrowed: se moved [record-sections, g-subset.log, #333]|true');
    const [b0,b1]=rs(SL('kunal761',2,1),['g1'],'se moved');st('CR19-a-red-section-is-refused',b0+'|'+(b1===REG),'1|true');
    const [c0,c1]=rs(SL('kunal761',2,0),['g1'],null);st('CR20-no-narrow-reason-is-refused',c0+'|'+(c1===REG),'1|true');
    const [d0,d1]=rs(SL('kunal761',2,0),['g1','g3'],'x');st('CR21-a-named-section-absent-from-the-log-is-refused',d0+'|'+(d1===REG),'1|true');
    const [e0,e1]=rs(SL('kunal761',0,0),['g1'],'x');st('CR22-a-section-with-0-pass-is-refused',e0+'|'+(e1===REG),'1|true');
    const [g0,g1]=rs(SL('kunal761',2,0,false),['g1'],'x');st('CR23-a-section-with-no-COVERAGE-line-is-refused',g0+'|'+(g1===REG),'1|true');
    const [h0,h1]=rs(SL('kunal761,se,390',2,0),['g1'],'x');st('CR24-a-row-the-log-only-widens-is-refused-(record-sections-only-narrows)',h0+'|'+(h1===REG),'1|true');
    const [i0,i1]=rs(SL('kunal761,se',2,0),['g1'],'x');st('CR25-a-row-the-log-keeps-is-refused-too',i0+'|'+(i1===REG),'1|true');
  }finally{try{fs.unlinkSync(tmq);}catch(e){}}
  console.log('COVRATCHET SELFTEST '+p+' pass / '+f+' fail');return f?1:0;}
function main(a){
  if(a[0]==='--selftest')return selftest();
  try{
    if(a[0]==='check'){const reg=readReg(a[1]);const r=check(reg,fs.readFileSync(a[2],'utf8'),a.includes('--wider'));r.out.forEach(x=>console.log(x));r.wide.forEach(x=>console.log(x));return r.out.length?1:0;}
    if(a[0]==='narrowed'){const r=narrowed(readReg(a[1]),readReg(a[2]));r.forEach(x=>console.log(x));return r.length?1:0;}
    if(a[0]==='record-sections'){const i=a.indexOf('--narrow'),j=a.indexOf('--sections');
      return recordSections(a[1],fs.readFileSync(a[2],'utf8'),require('path').basename(a[2]),a[3]||'#?',j>0?String(a[j+1]||'').split(',').filter(Boolean):[],i>0?a[i+1]:null);}
    if(a[0]==='record'){const i=a.indexOf('--narrow');return record(a[1],fs.readFileSync(a[2],'utf8'),a[3]||'#?',i>0?a[i+1]:null);}
  }catch(e){console.log('coverage-ratchet: could not read its inputs ('+String(e.message||e).slice(0,140)+') - not a clearance');return 2;}
  console.log('usage: node gates/coverage-ratchet.js check|narrowed|record|record-sections|--selftest ...');return 2;}
process.exit(main(process.argv.slice(2)));
