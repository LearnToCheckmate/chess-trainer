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
  console.log('COVRATCHET SELFTEST '+p+' pass / '+f+' fail');return f?1:0;}
function main(a){
  if(a[0]==='--selftest')return selftest();
  try{
    if(a[0]==='check'){const reg=readReg(a[1]);const r=check(reg,fs.readFileSync(a[2],'utf8'),a.includes('--wider'));r.out.forEach(x=>console.log(x));r.wide.forEach(x=>console.log(x));return r.out.length?1:0;}
    if(a[0]==='narrowed'){const r=narrowed(readReg(a[1]),readReg(a[2]));r.forEach(x=>console.log(x));return r.length?1:0;}
    if(a[0]==='record'){const i=a.indexOf('--narrow');return record(a[1],fs.readFileSync(a[2],'utf8'),a[3]||'#?',i>0?a[i+1]:null);}
  }catch(e){console.log('coverage-ratchet: could not read its inputs ('+String(e.message||e).slice(0,140)+') - not a clearance');return 2;}
  console.log('usage: node gates/coverage-ratchet.js check|narrowed|record|--selftest ...');return 2;}
process.exit(main(process.argv.slice(2)));
