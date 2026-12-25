'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the shorter-phone column (kunal, 375x679) and his phone (kunal761): its assertions read the app's engine work bound on a long review, which the screen size does not change; it was written there and kept.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62]: the one launch in this file passes ct_pool '3', the pool path.
// gates/regress/294-a-long-endgame-review-is-bounded-by-its-work.js - HIS LONG ENDGAME GAME IS REVIEWED WITH A BOUNDED AMOUNT OF ENGINE
// WORK. US-R257 / TC-R535a..d.
//
// WHY [#554 B3, jobs/a-long-endgame-position-takes-90-to-160-seconds-at-the-reviews-depth-16-2026-11-25, its close condition's 'a gate on the
// review's time for this game']: game 29 of gates/fixtures/kunal/kunal-40.pgn (chess.com 815423510804, 103 plies) spent most of its review on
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
//      position (104), each to depth 16; and the second look (RV52) asked nothing of it.
//  TC-R535b every review GRADING worker's table is REVIEW_HASH_MB, 64 MB (his q10 answer B); a DENOMINATOR line first asserts no review was
//      in state at the import's tap and that the wrapper saw grading workers that sent a Hash, so a key that matches nothing is red, not green.
//  TC-R535c the review's total engine work for the game is at most CEIL_TOTAL nodes (214.5 M at 64 MB; 341.7 M at 16 MB).
//  TC-R535e THE SIZE OF ONE SECOND LOOK [#557 B36, 24 Dec 2026]. Until RV52's rule was narrowed this game asked four of them and each was held to its bound here; it asks none now, so no run
//      measured one. The app's own commands for it are given to the engine the app ships, in node, on this game's costliest position (72 million positions to depth 16, TC-R535d): at Quick and at
//      Deep the bound ends the search, a hundredth over it at the most. Gate 534 (TC-RV73p) reads the same of the searches the app itself sends. CT_G294_ONLY=look runs this line alone, no browser.
//  TC-R535d its costliest single position is at most CEIL_ONE nodes (72.2 M at 64 MB, 4Q3/kp6/p1p5/2b5/7P/1B3q2/P6K/8 b; 132.8 M at 16 MB).
// The ceilings sit about 12% above the 64 MB readings: a ratchet that lets a re-pinned engine move a little and refuses the 16 MB table.
// KNOW ITS LIMIT: nodes are a proxy for time on HIS phone, not a measurement of it; and the hold-up is three positions, so a change that
// moves only them moves the total.
// ON THE REAL TREE: 6 pass, 0 fail on trial 79c91bc14ef5 (9e2fb486's chess.jsx), 1 Dec 2026, 186.0 s at load about 3; 214,479,660 nodes.
// CONTROL-RECORD: 8cdfbeb8 2026-12-01 total=6 red=3 scope=trial:80cd133949be how=#554 B3 the gate as committed at 8cdfbeb8 run against the 16 MB tree (9e2fb486's chess.jsx with REVIEW_HASH_MB=16, the tree before his q10 answer B): TC-R535b (read 16), TC-R535c (341,710,933 nodes) and TC-R535d (132,779,030 at 4Q3/kp6/p1pb4/8/7P/1B3q2/P7/6K1 b) red; TC-R535a and its precondition green; wall time printed, not graded
// CONTROL-RECORD: f4cfdbf8 2026-12-03 total=7 red=3 scope=trial:8f0650bffc26 how=#554 B5, the graders-only re-key (card 100's makeBestLines engine, Hash 16, made once the review exists, printed apart): f4cfdbf8's chess.jsx with REVIEW_HASH_MB=16 - TC-R535b red (read 16), TC-R535c (341,710,933) and TC-R535d (132,779,030) red, both DENOMINATOR lines green; the head (47c224e35e5c) 7 pass 0 fail (graders read 64; the browsing engine 16 MB, 0 searches by the summary)
// CONTROL-RECORD: a685175e 2026-12-08 total=7 red=4 scope=trial:56ca2cd8afde how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-long-endgame-position-takes-90-to-160-seconds-at-the-reviews-depth-16-2026-11-25--554.json, run at base 15c04624; the real tree bundle 1d271c8be648 passed every checked line): break the-review-table-is-16-mb, REVIEW_HASH_MB back to 16 (the tree before his answer B): the long endgame fills the table and the review costs 341.7 M nodes - red: TC-R535a, TC-R535b, TC-R535c, TC-R535d
// CONTROL-RECORD: a685175e 2026-12-08 total=7 red=3 scope=trial:6980ce7d0ec5 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-long-endgame-position-takes-90-to-160-seconds-at-the-reviews-depth-16-2026-11-25--554.json, run at base 15c04624; the real tree bundle 1d271c8be648 passed every checked line): break the-pool-workers-are-never-given-the-table, the constant says 64 but the pool never posts it, so each worker keeps Stockfish's default 16 MB - red: TC-R535a, TC-R535c, TC-R535d
// CONTROL-RECORD: ba1a4c37 2026-12-10 total=7 red=1 scope=trial:e697a5e995f1 how=#555 lead, THE TREE BEFORE job 2's d2U search (922deeab^'s chess.jsx): 126 searches, no depth-20 search - TC-R535a red; the head (trial 6dc54563add1) 7 pass 0 fail at 127 = 104 + 22 + 1
// CONTROL-RECORD: 463b8339 2026-12-24 total=2 red=2 scope=env:CT_G294_ONLY=look how=#557 B36 (batch 18), after the final reading of the tests, in Node, no browser: gates/pairs/jobs/a-long-endgame-position-takes-90-to-160-seconds-at-the-reviews-depth-16-2026-11-25--554.json, break a-second-look-has-no-bound: the second look is asked for its depth and no number of positions - red: TC-R535e at Quick and at Deep, neither search run; the code as it stands 2 of 2 in the same scope (3,000,372 and 6,000,272 positions looked at)
const L=require('../lib');const RV=require('../drive/review');const fs=require('fs'),path=require('path');
const CEIL_TOTAL=240000000,CEIL_ONE=81000000,HASH_MB=64;
// THE THREAT PASS [#555 B2, the run's landing blocker (1)]: since cb322435 (jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-
// truth-gate-2026-12-04, step 2) the review also searches, once, the null-move threat after each slip's reply (thU), to depth 16 on the same
// graders, AFTER the 104 position searches. On this game that is 22 more: measured 126 = 104 + 22 on the head's trial 5448f5457b79 (src
// 6214bd89c26a), all 126 to depth 16, the 104 costing 214,479,660 nodes (exactly the job's baseline) and the 22 costing 8,821,095 (the largest 1,113,227), total 223,300,755 in two runs against the 240 M bound and
// the costliest still 72,165,063 against 81 M. Pinned exactly as measured, never wider: a 23rd search or a 105th position search is red.
const THREATS=22;
// #555 (job 2, his q7 (b), 922deeab): the review ALSO searches the position after each Mistake/Blunder card's best move once more,
// FX_D2=4 plies deeper (d2U, depth 16+4=20), so a card names a win only when both depths agree. This game has exactly one such card,
// so one more search at depth 20. Measured at #555 on the head's trial (bundle 6dc54563add1, two runs identical): 127 = 104 + 22 + 1,
// the 22 threats and the 104 positions at depth 16 and the one d2U at depth 20; the 23 after the positions cost 10,120,353 nodes.
// Pinned exactly, never wider: a second depth-20 search or a 23rd threat is red.
const DEEPER=1;
// RV52 (batch 18, seat B6): THE SECOND LOOK. A doubtful score beside a big slip is searched once more, a few plies deeper, and that search is the only one the review sends with a bound on its
// nodes, so it is told apart by its command and counted on its own: the pins above stay the first pass's, the threats' and the card's. This game holds four scores that stand 1.5 pawns or more
// from both their neighbours (after 3...Nc6, 35.Rf3, 48.Ka3 and 50.Ka3), and each is further out than they are, not nearer to level: a chance somebody missed. So nothing is asked here, and
// nothing may be: one search of this game takes 72 M nodes at depth 16.
const AGAIN=0;
// [level, the depth it asks, the positions it may look at]: TC-R535e
const LOOK=[['Quick',21,3000000],['Deep',22,6000000]],HARDEST='4Q3/kp6/p1p5/2b5/7P/1B3q2/P6K/8 b - - 0 1';
async function oneLook(){const cp=require('child_process'),w=cp.spawn(process.execPath,[path.join(__dirname,'..','..','stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',fn=null;
  w.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(fn)fn(l);}});const send=s=>w.stdin.write(s+'\n'),until=(re,see)=>new Promise(r=>{fn=l=>{if(see)see(l);if(re.test(l)){fn=null;r(l);}};});
  try{for(const c of E.REV_UCI_SETUP)send(c);send('isready');await until(/^readyok/);
    for(const [i,[name,dp,most]] of LOOK.entries()){const cmds=E.revGoCmds(HARDEST,true,dp-E.REV_DCAP,E.REV_AGAIN_NODES[i]),go=cmds[cmds.length-1];let n=0,d=0;
      if(go!=='go depth '+dp+' nodes '+most){L.say(false,'node TC-R535e one second look at '+name+' is asked with "'+go+'", not for depth '+dp+' and '+most+' positions at the most: it is not run, for nothing else ends it here',cmds);continue;}
      for(const c of cmds)send(c);
      await until(/^bestmove /,l=>{const a=/ nodes (\d+)/.exec(l),b=/^info depth (\d+) .*score /.exec(l);if(a)n=Math.max(n,+a[1]);if(b)d=Math.max(d,+b[1]);});
      L.say(E.REV_AGAIN_DX[i]+E.REV_DCAP+2*i===dp&&n>=most*0.98&&n<=most*1.01&&d<dp,'node TC-R535e one second look at '+name+' costs '+most+' positions at the most: on this game\'s costliest position "'+go+'" looked at '+n+' and was ended at depth '+d,{cmds,n,d});}
  }finally{try{send('quit');}catch(e){}setTimeout(()=>{try{w.kill();}catch(e){}},200);}}
const E=require('../engine-extract');
const PGN=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).find(g=>/815423510804/.test(g));
const wrap=()=>{const RW=window.Worker;const S={searches:[],hashSet:[],other:[]};window.__g294=S;
  function W(u,o){const w=new RW(u,o);let cur=null,pos='';const pm=w.postMessage.bind(w);
    // A GRADER is a worker made while no review exists yet: the import's pool (or single-worker) engines. One made once a review is in state
    // (the line cards' makeBestLines, card 100) is a browsing engine, recorded apart and never counted as the review's work [#554 B5].
    const grader=!window.__ctReview;const me={grader,hash:[],searches:0};S.other.push(me);
    w.postMessage=(m)=>{const s=String(m);if(s.startsWith('setoption name Hash')){me.hash.push(s);if(grader)S.hashSet.push(s);}if(s.startsWith('position'))pos=s;
      if(s.startsWith('go'))cur={pos:pos.replace(/^position fen /,'').slice(0,90),t0:performance.now(),nodes:0,hashfull:null,depth:0,bound:/ nodes \d/.test(s)};return pm(m);};
    RW.prototype.addEventListener.call(w,'message',(ev)=>{const d=String(ev.data);if(!cur)return;
      if(d.startsWith('info ')){const n=/ nodes (\d+)/.exec(d),h=/ hashfull (\d+)/.exec(d),dp=/ depth (\d+)/.exec(d);if(n)cur.nodes=+n[1];if(h)cur.hashfull=+h[1];if(dp)cur.depth=Math.max(cur.depth,+dp[1]);}
      if(d.startsWith('bestmove')){cur.ms=Math.round(performance.now()-cur.t0);me.searches++;if(grader)S.searches.push(cur);cur=null;}});
    return w;}
  W.prototype=RW.prototype;window.Worker=W;};
L.run(async()=>{
  await oneLook();if(process.env.CT_G294_ONLY==='look'){L.note('294 NARROWED (CT_G294_ONLY=look): the size of one second look alone, no review ran');return;}
  L.say(!!PGN,'TC-R535a PRECONDITION game 815423510804 is in gates/fixtures/kunal/kunal-40.pgn');if(!PGN)return;
  const _g=E.loadSANs(E.parsePGN(PGN));const GAMEPOS=new Set(_g.positions.map(p=>E.toFEN(p).split(' ').slice(0,2).join(' ')));const pkey=x=>String(x.pos).split(' ').slice(0,2).join(' ');
  const b=await L.launch({geo:'kunal761',name:'g294',store:{ct_pool:'3'}});await b.ctx.addInitScript(wrap);await b.open();
  const t0=Date.now(),load0=fs.readFileSync('/proc/loadavg','utf8').split(' ').slice(0,3).join(' ');let err=null;
  const noReview0=await b.page.evaluate(()=>!window.__ctReview);   // the grader key is timing: no review may be in state at the import's tap
  try{await RV.importPgn(b,PGN,900000);}catch(e){err=String(e&&e.message||e).slice(0,200);}
  const secs=(Date.now()-t0)/1000,load1=fs.readFileSync('/proc/loadavg','utf8').split(' ').slice(0,3).join(' ');
  const S=await b.page.evaluate(()=>window.__g294||null);const rv=await L.readReview(b.page);
  const all=(S&&S.searches)||[],again=all.filter(x=>x.bound),ss=all.filter(x=>!x.bound);const tot=ss.reduce((a,x)=>a+x.nodes,0);const top=[...ss].sort((a,c)=>c.nodes-a.nodes);const deep=ss.filter(x=>x.depth>=16).length;
  L.note('WALL TIME (reported, not asserted): '+secs.toFixed(1)+' s to the summary; load '+load0+' at the start, '+load1+' at the end. Measured 167.6 and 181.9 s at 64 MB, 338.7 s at 16 MB, at load 2-3.');
  {const _p=ss.slice(0,104),_t=ss.slice(104);L.note('the first 104 searches (positions): '+_p.filter(x=>GAMEPOS.has(pkey(x))).length+' on a game position, nodes '+_p.reduce((a,x)=>a+x.nodes,0)+'; after them (the threat pass): '+_t.length+', depths '+[...new Set(_t.map(x=>x.depth))].join('/')+', nodes '+_t.reduce((a,x)=>a+x.nodes,0)+', largest '+Math.max(0,..._t.map(x=>x.nodes)));}
  for(const x of top.slice(0,3))L.note('costliest: '+x.nodes+' nodes, '+x.ms+' ms, hashfull '+x.hashfull+', depth '+x.depth+' - '+x.pos);
  L.say(!err&&!!rv&&rv.plies.length===103&&!!rv.engine&&rv.engine.path==='pool'&&ss.length===104+THREATS+DEEPER&&deep===104+THREATS+DEEPER&&ss.filter(x=>x.depth===20).length===DEEPER,'TC-R535a DENOMINATOR the review reached its summary on the pool path with 103 plies, and the wrapper saw '+ss.length+' searches (104 positions and the '+THREATS+' threat searches after each slip\'s reply, #555, and '+DEEPER+' d2U search 4 plies deeper after the Mistake/Blunder card\'s best move, #555 job 2), '+deep+' of them to depth 16 or more, '+ss.filter(x=>x.depth===20).length+' at depth 20',{err,plies:rv&&rv.plies.length,path:rv&&rv.engine&&rv.engine.path,searches:ss.length,deep});
  L.say(ss.length>0&&again.length===AGAIN,'TC-R535a RV52: the second look at doubtful scores asked '+again.length+' positions (none on this game)',again.map(x=>({pos:x.pos,nodes:x.nodes,depth:x.depth})));
  const hs=[...new Set(((S&&S.hashSet)||[]).map(s=>+s.replace(/\D+/g,'')))];
  const ws=((S&&S.other)||[]);const gr=ws.filter(x=>x.grader),br=ws.filter(x=>!x.grader);
  L.say(noReview0&&gr.length>0&&gr.some(x=>x.hash.length>0),'TC-R535b DENOMINATOR no review was in state at the import\'s tap (window.__ctReview null: '+noReview0+'), and the wrapper saw the review\'s grading workers (made before the review existed): '+gr.length+', '+gr.filter(x=>x.hash.length).length+' of them sent a Hash',{noReview0,graders:gr.map(x=>({hash:x.hash,searches:x.searches}))});
  L.note('browsing engines made once the review existed (not the review\'s work, not asserted): '+(br.map(x=>(x.hash.map(h=>h.replace(/\D+/g,'')).join('/')||'no Hash')+' MB, '+x.searches+' search(es)').join('; ')||'none'));
  L.say(hs.length===1&&hs[0]===HASH_MB,'TC-R535b every review grading worker is given a '+HASH_MB+' MB table (his q10 answer B; read: '+(hs.join(', ')||'none')+')',{hash:hs});
  L.say(ss.length>0&&tot<=CEIL_TOTAL,'TC-R535c the review of the whole game costs at most '+CEIL_TOTAL+' nodes ('+tot+')',{total:tot});
  L.say(top.length>0&&top[0].nodes<=CEIL_ONE,'TC-R535d its costliest position costs at most '+CEIL_ONE+' nodes ('+(top[0]?top[0].nodes+' at '+top[0].pos:'none')+')',top[0]||null);
  await b.close();
},'294-a-long-endgame-review-is-bounded-by-its-work');
