'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62]: the one launch in this file passes ct_pool '3', the pool path.
// gates/regress/294-a-long-endgame-review-is-bounded-by-its-work.js - HIS LONG ENDGAME GAME IS REVIEWED WITH A BOUNDED AMOUNT OF ENGINE
// WORK. US-R257 / TC-R535a..d.
//
// WHY [#554 B3, jobs/a-long-endgame-position-takes-90-to-160-seconds-at-the-reviews-depth-16-2026-11-25, its close condition's 'a gate on the
// review's time for this game']: game 29 of gates/fixtures/kunal/kunal-40.pgn (chess.com 174055211202, 103 plies) spent most of its review on
// three queen-and-bishop endgame positions (seldepth up to 114) whose 16 MB table was full (hashfull 999). His q10 answer B (#554 item 107,
// e6aeb3ac) gave the review engines a 64 MB table (REVIEW_HASH_MB), trading some grades for speed. Measured at 9e2fb486 here, kunal761,
// pool 3, load 2-3: 64 MB 167.6 s and 181.9 s, 214,479,660 nodes both times; 16 MB (the same tree, REVIEW_HASH_MB=16) 338.7 s, 341,710,933.
// WHAT IS ASSERTED IS THE WORK, NOT THE CLOCK. Every review search is depth 16 from a cleared table per group, so the node count of each
// search is deterministic: two 64 MB runs agree search for search (and in all 104 evaluations), whatever the machine's load. Wall time is
// a function of the load the suite runs under, and a 300 s line would be a coin flip there (CLAUDE.md: a flaky assertion is worse than none),
// so it is PRINTED as a note beside the load and never asserted.
// WHAT IT READS: the bundle under test (CT_APP), kunal761, ct_pool 3, a fresh import of the game through drive/review importPgn; a Worker
// wrapper installed before the app loads (addInitScript) records every 'setoption name Hash', and for every 'go' the last info line's nodes,
// depth and hashfull before its bestmove.
//  TC-R535a DENOMINATOR: the review reached its summary on the pool path with the game's 103 plies, and the wrapper saw one search per
//      position (104), each to depth 16.
//  TC-R535b every review worker's table is REVIEW_HASH_MB, 64 MB (his q10 answer B).
//  TC-R535c the review's total engine work for the game is at most CEIL_TOTAL nodes (214.5 M at 64 MB; 341.7 M at 16 MB).
//  TC-R535d its costliest single position is at most CEIL_ONE nodes (72.2 M at 64 MB, 4Q3/kp6/p1p5/2b5/7P/1B3q2/P6K/8 b; 132.8 M at 16 MB).
// The ceilings sit about 12% above the 64 MB readings: a ratchet that lets a re-pinned engine move a little and refuses the 16 MB table.
// KNOW ITS LIMIT: nodes are a proxy for time on HIS phone, not a measurement of it; and the hold-up is three positions, so a change that
// moves only them moves the total.
// ON THE REAL TREE: 6 pass, 0 fail on trial 79c91bc14ef5 (9e2fb486's chess.jsx), 1 Dec 2026, 186.0 s at load about 3; 214,479,660 nodes.
// CONTROL-RECORD: 9e2fb486 2026-12-01 total=6 red=3 scope=trial:80cd133949be how=#554 B3 REVIEW_HASH_MB=16 (the tree before his q10 answer B): TC-R535b (read 16), TC-R535c (341,710,933 nodes) and TC-R535d (132,779,030 at 4Q3/kp6/p1pb4/8/7P/1B3q2/P7/6K1 b) red; TC-R535a and its precondition green; wall time 318.7 s, printed, not graded (run under the ids TC-R533b..d; renumbered to TC-R535 at the merge with B4's gate 292)
const L=require('../lib');const RV=require('../drive/review');const fs=require('fs'),path=require('path');
const CEIL_TOTAL=240000000,CEIL_ONE=81000000,HASH_MB=64;
const PGN=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).find(g=>/174055211202/.test(g));
const wrap=()=>{const RW=window.Worker;const S={searches:[],hashSet:[]};window.__g294=S;
  function W(u,o){const w=new RW(u,o);let cur=null,pos='';const pm=w.postMessage.bind(w);
    w.postMessage=(m)=>{const s=String(m);if(s.startsWith('setoption name Hash'))S.hashSet.push(s);if(s.startsWith('position'))pos=s;
      if(s.startsWith('go'))cur={pos:pos.replace(/^position fen /,'').slice(0,90),t0:performance.now(),nodes:0,hashfull:null,depth:0};return pm(m);};
    RW.prototype.addEventListener.call(w,'message',(ev)=>{const d=String(ev.data);if(!cur)return;
      if(d.startsWith('info ')){const n=/ nodes (\d+)/.exec(d),h=/ hashfull (\d+)/.exec(d),dp=/ depth (\d+)/.exec(d);if(n)cur.nodes=+n[1];if(h)cur.hashfull=+h[1];if(dp)cur.depth=Math.max(cur.depth,+dp[1]);}
      if(d.startsWith('bestmove')){cur.ms=Math.round(performance.now()-cur.t0);S.searches.push(cur);cur=null;}});
    return w;}
  W.prototype=RW.prototype;window.Worker=W;};
L.run(async()=>{
  L.say(!!PGN,'TC-R535a PRECONDITION game 174055211202 is in gates/fixtures/kunal/kunal-40.pgn');if(!PGN)return;
  const b=await L.launch({geo:'kunal761',name:'g294',store:{ct_pool:'3'}});await b.ctx.addInitScript(wrap);await b.open();
  const t0=Date.now(),load0=fs.readFileSync('/proc/loadavg','utf8').split(' ').slice(0,3).join(' ');let err=null;
  try{await RV.importPgn(b,PGN,900000);}catch(e){err=String(e&&e.message||e).slice(0,200);}
  const secs=(Date.now()-t0)/1000,load1=fs.readFileSync('/proc/loadavg','utf8').split(' ').slice(0,3).join(' ');
  const S=await b.page.evaluate(()=>window.__g294||null);const rv=await L.readReview(b.page);
  const ss=(S&&S.searches)||[];const tot=ss.reduce((a,x)=>a+x.nodes,0);const top=[...ss].sort((a,c)=>c.nodes-a.nodes);const deep=ss.filter(x=>x.depth>=16).length;
  L.note('WALL TIME (reported, not asserted): '+secs.toFixed(1)+' s to the summary; load '+load0+' at the start, '+load1+' at the end. Measured 167.6 and 181.9 s at 64 MB, 338.7 s at 16 MB, at load 2-3.');
  for(const x of top.slice(0,3))L.note('costliest: '+x.nodes+' nodes, '+x.ms+' ms, hashfull '+x.hashfull+', depth '+x.depth+' - '+x.pos);
  L.say(!err&&!!rv&&rv.plies.length===103&&!!rv.engine&&rv.engine.path==='pool'&&ss.length===104&&deep===104,'TC-R535a DENOMINATOR the review reached its summary on the pool path with 103 plies, and the wrapper saw 104 searches, '+deep+' of them to depth 16',{err,plies:rv&&rv.plies.length,path:rv&&rv.engine&&rv.engine.path,searches:ss.length,deep});
  const hs=[...new Set(((S&&S.hashSet)||[]).map(s=>+s.replace(/\D+/g,'')))];
  L.say(hs.length===1&&hs[0]===HASH_MB,'TC-R535b every review worker is given a '+HASH_MB+' MB table (his q10 answer B; read: '+(hs.join(', ')||'none')+')',{hash:hs});
  L.say(ss.length>0&&tot<=CEIL_TOTAL,'TC-R535c the review of the whole game costs at most '+CEIL_TOTAL+' nodes ('+tot+')',{total:tot});
  L.say(top.length>0&&top[0].nodes<=CEIL_ONE,'TC-R535d its costliest position costs at most '+CEIL_ONE+' nodes ('+(top[0]?top[0].nodes+' at '+top[0].pos:'none')+')',top[0]||null);
  await b.close();
},'294-a-long-endgame-review-is-bounded-by-its-work');
