'use strict';
// GEOMETRY: its assertions read how the review's engine work is shared out and counted, which the screen size does not change, so his phone
// (kunal761, 375x761, R19) is the one geometry; the waiting screen's layout is gate 296's and the sweeps'.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62]: it drives ALL THREE review paths a device can be given - the pooled path at
// ct_pool 2 (an ordinary phone: poolWanted() gives 2 for hardwareConcurrency 4 or deviceMemory 4 and under), the pooled path at ct_pool 1 (one
// worker: hardwareConcurrency 2 or 3), and the analysis worker alone (harness engineFail 'pool': no pool worker can start, path 'one').
// gates/regress/404-a-slow-position-holds-only-its-own-worker.js - A SLOW POSITION HOLDS ONLY ITS OWN WORKER, AND THE COUNT MOVES WITH EACH
// POSITION. TC-R557rv18a..d.
//
// WHY [batch 18 RV18, jobs/one-of-his-games-never-finishes-its-review-it-stalls-at-move-68-of-103-2026-11-24 (P1); his #556 recording LNG
// 25:11-26:30]: his long game (game 29 of gates/fixtures/kunal/kunal-40.pgn) counted 1 to 68 of 103 in 25 s and then stood on
// 'Analyzing move 68 of 103 · 65%' for the 80 s he watched. Measured here on the tree before (trial 4fcc9d2c8c93, lead head d97d3625) at pool 2
// with a Worker logger: the count stood on 68 from 50 s to 130 s and the review finished at 275 s. Two causes, both in importGame:
//  (1) each worker owned a FIXED block of the game ((N+1)/workers in whole table groups), so worker 1 finished positions 0-51 at 50 s and sat
//      idle 205 s while worker 2 searched 52-103 alone - and plies 69-77 there are a queen-and-bishop endgame with checks that took 21.5, 58.1,
//      24.6, 90.5 ... s each at depth 16. Every reproduction stopped on 68 because 68 is where the first slow group (68-71) starts: pool 3's
//      blocks 0-35 | 36-71 | 72-103 read 36+32+0, pool 2's 0-51 | 52-103 read 52+16, pool 1 reads 68.
//  (2) the count moved only when a whole group of REV_TBLK (4) positions finished, so a slow position froze the line for minutes.
// The fix: the workers take groups from ONE queue in order (the groups are independent - each is searched from its own cleared table, #377 -
// so no answer moves), and a position counts as soon as its own search ends. On the fixed trial the same game at pool 2 finishes in about
// 150 s (see the job's outcome for the measured figures).
// WHAT IT READS: the bundle under test (CT_APP), kunal761, a fresh review (no cache) of the Opera Game (drive/review PGN_OPERA, 33 plies, 34
// positions = groups 0-3 | 4-7 | ... | 32-33). The game's own slow endgame is not reproducible on demand (it is minutes of engine time), so the
// MECHANISM is driven, as gate 246 does: a Worker wrapper (addInitScript) holds back every message of ONE review search - the first 'go' on the
// position after 3...Bg4 (index 6, the THIRD position of group 4-7) - for HOLD ms, letting 'readyok' through as a live Stockfish answers it (so
// sfEvalOn's liveness ping keeps the search alive past the 20 s ceiling). At the moment it releases, it records how many of the review's
// positions have had their search finished (a bestmove seen) and the waiting screen's 'Analyzing move K of 33'.
//  TC-R557rv18a DENOMINATOR per launch: exactly one search held, for at least HOLD ms; the review reached its summary on the expected path
//      (pool / pool / one) with 33 plies, nothing retried or abandoned.
//  TC-R557rv18b pool 2: while one position is held, the OTHER worker searches every other group - at release 32 of 34 positions are finished
//      (all but the held one and the one after it in its group). On the tree before, worker 2's fixed block (20-33) ran out and it idled: 20.
//  TC-R557rv18c every path: the waiting screen counts each finished position - at release it reads exactly the finished count (pool 2: 32;
//      pool 1 and the analysis worker: 6, positions 0-5); on the tree before it counted whole groups (pool 2: 18; pool 1 and one: 4).
//  TC-R557rv18d pool 2: both workers searched (the queue really is shared - neither did every group).
// ON THE REAL TREE: 13 pass, 0 fail on trial 99b755ad013a (B4 worktree on d97d3625), 21 Dec 2026, about 140 s.
// CONTROL-RECORD: 490884c6 2026-12-21 total=13 red=4 scope=trial:4fcc9d2c8c93 how=batch 18 RV18 THE TREE BEFORE (d97d3625's chess.jsx, fixed blocks per worker and a count per group): TC-R557rv18b pool2 red (20 of 34 finished at release, worker 2's block ran out), TC-R557rv18c red on pool2 (move 18 against 20 finished), pool1 and one (move 4 against 6 finished); the denominators, rv18d and the error lines stay green. The same run gave the same 13/4 at 118d3b8d when this gate was numbered 403
// KNOW ITS LIMIT: a wrapper's slowness, not Stockfish's own; his game itself takes minutes here (probe:
// /tmp scratch repro, outcome on the job); his phone is his.
const L=require('../lib');const RV=require('../drive/review');
const HELD='position fen rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w ';
const wrap=({held,hold})=>{const RW=window.Worker;const st={held:0,heldMs:0,fin:new Set(),byW:{},rel:null};window.__g404=st;let n=0;
  function W(u,o){const w=new RW(u,o);const id=n++;let cur=null,holding=false,q=[];const pm=w.postMessage.bind(w);
    w.postMessage=(m)=>{const s=String(m);if(s.startsWith('position fen '))cur=s;
      if(s.startsWith('go')&&cur&&!st.held&&cur.startsWith(held)){st.held=1;st.heldOn=id;holding=true;const t0=Date.now();
        setTimeout(()=>{const e=document.querySelector('[data-ct="ana-progress"]');st.rel={fin:st.fin.size,txt:e?e.textContent:null};holding=false;st.heldMs=Date.now()-t0;const qq=q;q=[];for(const f of qq)f();},hold);}
      return pm(m);};
    const see=(ev)=>{const s=String(ev.data);if(s.startsWith('bestmove')&&cur){st.fin.add(cur);st.byW[id]=(st.byW[id]||0)+1;}};
    const deliver=(fn,ev)=>{if(holding&&String(ev.data)!=='readyok')q.push(()=>{see(ev);fn(ev);});else{see(ev);fn(ev);}};
    let userOn=null;Object.defineProperty(w,'onmessage',{configurable:true,get(){return userOn;},set(f){userOn=f;}});
    RW.prototype.addEventListener.call(w,'message',(ev)=>{if(userOn)deliver(userOn.bind(w),ev);else see(ev);});
    return w;}
  W.prototype=RW.prototype;window.Worker=W;};
const RUNS=[
  {tag:'pool2',store:{ct_pool:'2'},hold:45000,path:'pool',fin:32,k:32},
  {tag:'pool1',store:{ct_pool:'1'},hold:15000,path:'pool',fin:6,k:6},
  {tag:'one',store:{ct_pool:'2'},engineFail:'pool',hold:12000,path:'one',fin:6,k:6}];
const ONLY=(process.env.CT_G404_ONLY||'').split(',').filter(Boolean);
L.run(async()=>{
  for(const R of RUNS){if(ONLY.length&&!ONLY.includes(R.tag))continue;const tag=R.tag;let b=null,r=null,err=null;
    try{b=await L.launch(Object.assign({geo:'kunal761',name:'g404-'+tag,store:R.store},R.engineFail?{engineFail:R.engineFail}:{}));await b.ctx.addInitScript(wrap,{held:HELD,hold:R.hold});
      await b.open();const t0=Date.now();await RV.importPgn(b,RV.PGN_OPERA,240000);
      r=await b.page.evaluate(()=>{const v=window.__ctReview;const h=window.__g404;return {engine:v&&v.engine,plies:v&&v.plies?v.plies.length:-1,held:h.held,heldMs:h.heldMs,rel:h.rel,byW:h.byW};});
      r.secs=Math.round((Date.now()-t0)/100)/10;}catch(e){err=String(e.message||e).slice(0,160);}
    const eng=r&&r.engine;
    L.say(!err&&!!r&&r.held===1&&r.heldMs>=R.hold-50&&!!eng&&eng.path===R.path&&r.plies===33&&eng.retried===0&&eng.abandoned===0,'TC-R557rv18a '+tag+' DENOMINATOR: one search held '+(r?r.heldMs:0)+' ms (at least '+R.hold+'), the review reached its summary on path '+(eng&&eng.path)+' (want '+R.path+') with '+(r?r.plies:'-')+' plies, retried '+(eng&&eng.retried)+', abandoned '+(eng&&eng.abandoned)+', in '+(r?r.secs:'-')+' s',err||r);
    const rel=r&&r.rel;const km=rel&&rel.txt?/Analyzing move (\d+) of (\d+) · (\d+)%/.exec(rel.txt):null;
    if(R.tag==='pool2'){
      L.say(!!rel&&rel.fin===R.fin,'TC-R557rv18b '+tag+': while one position was held the other worker searched every other group - '+(rel?rel.fin:'-')+' of 34 positions finished at release (want '+R.fin+': all but the held one and the one after it)',rel);
      const ws=r?Object.values(r.byW||{}):[];L.say(ws.length>=2&&ws.every(x=>x>0)&&Math.max(...ws)<34,'TC-R557rv18d '+tag+': both workers searched the review ('+JSON.stringify(r&&r.byW)+')',r&&r.byW);}
    /* RE-KEYED batch 18 RV62: the line counts moves (17), so a position finished shows in the count at every second one and in the per cent at each: both are held */
    L.say(!!km&&+km[2]===17&&!!rel&&+km[1]===Math.ceil(rel.fin/2)&&+km[3]===Math.round(90*rel.fin/34)&&rel.fin===R.k,'TC-R557rv18c '+tag+': the waiting screen counts each finished position - it read "'+(rel&&rel.txt)+'" at release with '+(rel?rel.fin:'-')+' finished (want move '+Math.ceil(R.k/2)+' of 17 and '+Math.round(90*R.k/34)+'%: the first pass fills nine tenths of the bar, RV52)',rel);
    if(b){L.say(b.errs.length===0,'TC-R557rv18a '+tag+' zero app errors',b.errs.slice(0,3));if(R.engineFail){const ef=await b.engineFail();L.say(!!ef&&ef.failed>0,'TC-R557rv18a '+tag+' the harness really failed the pool workers ('+JSON.stringify(ef)+')',ef);}await b.close();}}
},'404-a-slow-position-holds-only-its-own-worker');
