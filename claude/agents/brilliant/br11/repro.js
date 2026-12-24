'use strict';
// BR11 step 0: reproduce q14's rows with this harness before anything new is trusted, and compare every per-candidate verdict with BR10's
// verdict files (scratchpad br10-el5/k2-<base>-<variant>.json; regraded by BR10 at 06:36-06:40Z Wed 23 Dec once the last 39 saved-review
// candidates had deeper numbers - its rows did not move; the 04:25Z files are in br10-el5/k2-before39/). Then the same check against seat B4's
// table on the app's own cadence numbers (its 51 moves, Quick and Deep).
// usage: node repro.js        (after node h.js, and BR11_SRC=cap BR11_OUT=out/recs-cap.json node h.js)
const fs=require('fs');const L=require('./lib11');
const B=process.env.BR11_K2DIR||'/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/br10-el5';   // BR10's verdict files (scratch, not in the repo): without them the per-candidate comparison is skipped and says so
const H=L.loadSet('H');const DEPTHS=H.depths;
console.log('# BR11 reproduction | chess.jsx '+H.R.chessJsxMd5+' (patched '+H.R.patchedMd5+') | HARNESS numbers (one position at a time, Hash 16): caches '+DEPTHS.map(D=>D+':'+H.R.caches[D].md5+' ('+H.R.caches[D].positions+' positions)').join(', '));
console.log('# cell: chess.com Brilliants kept of 33, extras, in the 42 saved reviews, at Quick / Deep / Deeper / Deepest | every one of the 161 saved-review candidates has numbers at all four levels (the caches of BR10 as finished at 06:34Z)');
const WANT={A:'33,9 / 29,8 / 30,8 / 30,8',D:'33,16 / 32,15 / 32,14 / 32,14',E:'33,9 / 32,9 / 32,8 / 32,9','E+K1-5':'33,9 / 33,9 / 33,8 / 33,9'};
let bad=0;
for(const n of Object.keys(WANT)){const r=L.row(H,n,L.RULES[n],'krep2');const got=r.split(' | ')[1];const ok=got===WANT[n];if(!ok)bad++;console.log((ok?'REPRODUCED ':'DIFFERS    ')+r+(ok?'':'   (q14: '+WANT[n]+')'));}
// per-candidate verdicts against BR10's files: A|K0, D|K0, D|K1-5 directly (E and E+K1-5 are derived from D exactly as krep.js derives them)
let n=0,diff=0,missDiff=0;const show=[];
let k2seen=0;for(const [file,rule] of [['k2-A-K0.json',L.RULES.A],['k2-D-K0.json',L.RULES.D],['k2-D-K1-5.json',L.mk({line:L.LINE_D,cap:L.capK15})]]){
  if(!fs.existsSync(B+'/'+file))continue;k2seen++;const o=JSON.parse(fs.readFileSync(B+'/'+file,'utf8'));
  for(const D of DEPTHS){const m={};for(const x of o.K_[D])m[L.key(x)]=x;
    for(const x of L.recsAt(H,D,'krep2')){n++;const y=m[L.key(x)];if(!y){diff++;continue;}if(!!y.miss!==!!x.miss){missDiff++;continue;}if(!!y.ok!==rule(x,H.Q16[L.key(x)])){diff++;if(show.length<10)show.push(file+' depth '+D+' '+L.full(x)+' theirs '+y.ok+' ours '+rule(x,H.Q16[L.key(x)]));}}}
  const fam=new Set(o.C.map(c=>c.id+':'+c.i)),mine=L.famous(H,rule);if(mine.length!==fam.size||mine.some(c=>!fam.has(c.id+':'+c.i))){diff++;show.push(file+' famous list differs: theirs '+fam.size+' ours '+mine.length);}
  for(const D of DEPTHS){if(!!o.Q[D]!==L.qfire(H,rule,'26...Qxa2',D)){diff++;show.push(file+' Qxa2 depth '+D+' differs');}}}
console.log(k2seen?('PER-CANDIDATE: '+n+' verdicts compared with BR10\'s files (A, D, D+K1-5 at four depths), '+diff+' differ, '+missDiff+' differ in having numbers'):'PER-CANDIDATE: BR10\'s verdict files are not at '+B+' (BR11_K2DIR): comparison skipped');for(const s of show)console.log('  '+s);
// the shipped verdict (the gate's own ok, hook at the shipped expression) against rule A as a predicate: the patch changes nothing
{let m=0,k=0;for(const D of DEPTHS)for(const x of H.R.K[D]){if(x.miss)continue;k++;if(!!x.ok!==L.RULES.A(x,H.Q16[L.key(x)]))m++;}console.log('SELF-CHECK: the gate\'s own ok against rule A written as a predicate over its inputs: '+k+' compared, '+m+' differ');bad+=m;}
{const m=H.R.C.filter(c=>c.ok!==L.RULES.A(Object.assign({miss:false},c),c)).length;console.log('SELF-CHECK famous games: sfGradePly\'s Brilliant label against rule A as a predicate, '+H.R.C.length+' plies, '+m+' differ');bad+=m;}
// seat B4's table on the app's cadence numbers (br10-the-built-rule-on-the-apps-own-cadence-numbers.txt): Quick by rule A, Deep by the built rule, Deep by rule A
let b4bad=0;
try{const S=L.loadSet('B4');const T=fs.readFileSync(process.env.BR11_B4TXT||require('path').join(L.F,'cache','b4-cadence-table.txt'),'utf8').split('\n');
  let k=0;const dif=[];for(const l of T){const m=/^(?:DIFF)?\s+(\d+):(\d+) (\S+) \| (.) \| ([Yn-]) ([Yn-]) ([Yn-]) \|/.exec(l);if(!m)continue;const kk=L.IDS.idOf(m[1])+':'+m[2];const q=S.Q16[kk],d=S.R.K['18'].find(x=>L.key(x)===kk);if(!q){dif.push(kk+' not a candidate here');continue;}
    const mine=[L.yn(L.RULES.A(q,q)),L.yn(L.RULES['E+K1-5'](d,q)),L.yn(L.RULES.A(d,q))].join(' '),theirs=m[5]+' '+m[6]+' '+m[7];k++;if(mine!==theirs)dif.push(kk+' '+m[3]+' theirs '+theirs+' ours '+mine);}
  console.log('B4 CADENCE TABLE: '+k+' of its saved-review rows compared (Quick rule A, Deep built rule, Deep rule A), '+dif.length+' differ');for(const s of dif)console.log('  '+s);b4bad=dif.length;
  const c16=L.cell(S,L.RULES.A,'16'),c18=L.cell(S,L.RULES['E+K1-5'],'18'),c18a=L.cell(S,L.RULES.A,'18');
  console.log('B4 CADENCE COUNTS in the 42 reviews (its 49 saved-review moves; 26...Qxa2 and 24...Qc1+ are outside the 42): Quick rule A '+c16.hit.length+','+c16.ex.length+' | Deep built rule '+c18.hit.length+','+c18.ex.length+' | Deep rule A '+c18a.hit.length+','+c18a.ex.length+'   (B4 prints 33/33/32 kept and 11/11/10 others with the two outside moves counted in: 26...Qxa2 kept, 24...Qc1+ an other)');
}catch(e){console.log('B4 CADENCE TABLE: not compared ('+e.message+')');}
console.log(bad||diff||missDiff||b4bad?'RESULT: NOT REPRODUCED':'RESULT: reproduced');process.exit(bad||diff||missDiff||b4bad?1:0);
