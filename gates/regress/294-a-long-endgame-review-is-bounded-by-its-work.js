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
// depth and hashfull before its bestmove - from the review's GRADING workers only, which are the workers made while no review exists yet.
// RE-KEYED [#554 B5, the #554 suite's red: TC-R535b read 64, 16]: since card 100 (e076c0ab, his q19 C) a Review in state asks its own
// MultiPV 3 engine for the line cards (makeBestLines, chess.jsx 'function makeBestLines', made in the line-cards effect only once
// review.positions exists) with Hash 16. It browses the review; it does not grade it, so it is not the work his q10 answer B bounds
// (e6aeb3ac: 'the review engines' table 64 MB (REVIEW_HASH_MB; the pool and the single-worker path ...)'). It is recorded apart, printed as
// a note, and kept out of TC-R535a..d - its searches would otherwise race the 104-search count at the summary.
// THE KEY CLASSIFIES BY TIMING, SO THE ROUTE IS FIXED: a re-import made while a review is in state would make its new graders after
// window.__ctReview exists and put them on the browsing side, so TC-R535a..d would read a review's work as nobody's. This gate therefore
// always imports from a fresh launch with no review in state, and the DENOMINATOR line asserts it (window.__ctReview null at the import's
// tap). Do not add a second import to this gate without re-keying the graders first.
//  TC-R535a DENOMINATOR: the review reached its summary on the pool path with the game's 103 plies, and the wrapper saw one search per
//      position (104), each to depth 16.
//  TC-R535b every review GRADING worker's table is REVIEW_HASH_MB, 64 MB (his q10 answer B); a DENOMINATOR line first asserts no review was
//      in state at the import's tap and that the wrapper saw grading workers that sent a Hash, so a key that matches nothing is red, not green.
//  TC-R535c the review's total engine work for the game is at most CEIL_TOTAL nodes (214.5 M at 64 MB; 341.7 M at 16 MB).
//  TC-R535d its costliest single position is at most CEIL_ONE nodes (72.2 M at 64 MB, 4Q3/kp6/p1p5/2b5/7P/1B3q2/P6K/8 b; 132.8 M at 16 MB).
// The ceilings sit about 12% above the 64 MB readings: a ratchet that lets a re-pinned engine move a little and refuses the 16 MB table.
// KNOW ITS LIMIT: nodes are a proxy for time on HIS phone, not a measurement of it; and the hold-up is three positions, so a change that
// moves only them moves the total.
// ON THE REAL TREE: 6 pass, 0 fail on trial 79c91bc14ef5 (9e2fb486's chess.jsx), 1 Dec 2026, 186.0 s at load about 3; 214,479,660 nodes.
// CONTROL-RECORD: 8cdfbeb8 2026-12-01 total=6 red=3 scope=trial:80cd133949be how=#554 B3 the gate as committed at 8cdfbeb8 run against the 16 MB tree (9e2fb486's chess.jsx with REVIEW_HASH_MB=16, the tree before his q10 answer B): TC-R535b (read 16), TC-R535c (341,710,933 nodes) and TC-R535d (132,779,030 at 4Q3/kp6/p1pb4/8/7P/1B3q2/P7/6K1 b) red; TC-R535a and its precondition green; wall time printed, not graded
// CONTROL-RECORD: f4cfdbf8 2026-12-03 total=7 red=3 scope=trial:8f0650bffc26 how=#554 B5, the graders-only re-key (card 100's makeBestLines engine, Hash 16, made once the review exists, printed apart): f4cfdbf8's chess.jsx with REVIEW_HASH_MB=16 - TC-R535b red (read 16), TC-R535c (341,710,933) and TC-R535d (132,779,030) red, both DENOMINATOR lines green; the head (47c224e35e5c) 7 pass 0 fail (graders read 64; the browsing engine 16 MB, 0 searches by the summary)
const L=require('../lib');const RV=require('../drive/review');const fs=require('fs'),path=require('path');
const CEIL_TOTAL=240000000,CEIL_ONE=81000000,HASH_MB=64;
const PGN=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).find(g=>/174055211202/.test(g));
const wrap=()=>{const RW=window.Worker;const S={searches:[],hashSet:[],other:[]};window.__g294=S;
  function W(u,o){const w=new RW(u,o);let cur=null,pos='';const pm=w.postMessage.bind(w);
    // A GRADER is a worker made while no review exists yet: the import's pool (or single-worker) engines. One made once a review is in state
    // (the line cards' makeBestLines, card 100) is a browsing engine, recorded apart and never counted as the review's work [#554 B5].
    const grader=!window.__ctReview;const me={grader,hash:[],searches:0};S.other.push(me);
    w.postMessage=(m)=>{const s=String(m);if(s.startsWith('setoption name Hash')){me.hash.push(s);if(grader)S.hashSet.push(s);}if(s.startsWith('position'))pos=s;
      if(s.startsWith('go'))cur={pos:pos.replace(/^position fen /,'').slice(0,90),t0:performance.now(),nodes:0,hashfull:null,depth:0};return pm(m);};
    RW.prototype.addEventListener.call(w,'message',(ev)=>{const d=String(ev.data);if(!cur)return;
      if(d.startsWith('info ')){const n=/ nodes (\d+)/.exec(d),h=/ hashfull (\d+)/.exec(d),dp=/ depth (\d+)/.exec(d);if(n)cur.nodes=+n[1];if(h)cur.hashfull=+h[1];if(dp)cur.depth=Math.max(cur.depth,+dp[1]);}
      if(d.startsWith('bestmove')){cur.ms=Math.round(performance.now()-cur.t0);me.searches++;if(grader)S.searches.push(cur);cur=null;}});
    return w;}
  W.prototype=RW.prototype;window.Worker=W;};
L.run(async()=>{
  L.say(!!PGN,'TC-R535a PRECONDITION game 174055211202 is in gates/fixtures/kunal/kunal-40.pgn');if(!PGN)return;
  const b=await L.launch({geo:'kunal761',name:'g294',store:{ct_pool:'3'}});await b.ctx.addInitScript(wrap);await b.open();
  const t0=Date.now(),load0=fs.readFileSync('/proc/loadavg','utf8').split(' ').slice(0,3).join(' ');let err=null;
  const noReview0=await b.page.evaluate(()=>!window.__ctReview);   // the grader key is timing: no review may be in state at the import's tap
  try{await RV.importPgn(b,PGN,900000);}catch(e){err=String(e&&e.message||e).slice(0,200);}
  const secs=(Date.now()-t0)/1000,load1=fs.readFileSync('/proc/loadavg','utf8').split(' ').slice(0,3).join(' ');
  const S=await b.page.evaluate(()=>window.__g294||null);const rv=await L.readReview(b.page);
  const ss=(S&&S.searches)||[];const tot=ss.reduce((a,x)=>a+x.nodes,0);const top=[...ss].sort((a,c)=>c.nodes-a.nodes);const deep=ss.filter(x=>x.depth>=16).length;
  L.note('WALL TIME (reported, not asserted): '+secs.toFixed(1)+' s to the summary; load '+load0+' at the start, '+load1+' at the end. Measured 167.6 and 181.9 s at 64 MB, 338.7 s at 16 MB, at load 2-3.');
  for(const x of top.slice(0,3))L.note('costliest: '+x.nodes+' nodes, '+x.ms+' ms, hashfull '+x.hashfull+', depth '+x.depth+' - '+x.pos);
  L.say(!err&&!!rv&&rv.plies.length===103&&!!rv.engine&&rv.engine.path==='pool'&&ss.length===104&&deep===104,'TC-R535a DENOMINATOR the review reached its summary on the pool path with 103 plies, and the wrapper saw 104 searches, '+deep+' of them to depth 16',{err,plies:rv&&rv.plies.length,path:rv&&rv.engine&&rv.engine.path,searches:ss.length,deep});
  const hs=[...new Set(((S&&S.hashSet)||[]).map(s=>+s.replace(/\D+/g,'')))];
  const ws=((S&&S.other)||[]);const gr=ws.filter(x=>x.grader),br=ws.filter(x=>!x.grader);
  L.say(noReview0&&gr.length>0&&gr.some(x=>x.hash.length>0),'TC-R535b DENOMINATOR no review was in state at the import\'s tap (window.__ctReview null: '+noReview0+'), and the wrapper saw the review\'s grading workers (made before the review existed): '+gr.length+', '+gr.filter(x=>x.hash.length).length+' of them sent a Hash',{noReview0,graders:gr.map(x=>({hash:x.hash,searches:x.searches}))});
  L.note('browsing engines made once the review existed (not the review\'s work, not asserted): '+(br.map(x=>(x.hash.map(h=>h.replace(/\D+/g,'')).join('/')||'no Hash')+' MB, '+x.searches+' search(es)').join('; ')||'none'));
  L.say(hs.length===1&&hs[0]===HASH_MB,'TC-R535b every review grading worker is given a '+HASH_MB+' MB table (his q10 answer B; read: '+(hs.join(', ')||'none')+')',{hash:hs});
  L.say(ss.length>0&&tot<=CEIL_TOTAL,'TC-R535c the review of the whole game costs at most '+CEIL_TOTAL+' nodes ('+tot+')',{total:tot});
  L.say(top.length>0&&top[0].nodes<=CEIL_ONE,'TC-R535d its costliest position costs at most '+CEIL_ONE+' nodes ('+(top[0]?top[0].nodes+' at '+top[0].pos:'none')+')',top[0]||null);
  await b.close();
},'294-a-long-endgame-review-is-bounded-by-its-work');
