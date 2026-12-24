'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the shorter-phone column (kunal, 375x679): its assertions read the app's server review against the app's own review, which the screen size does not change; it was written there and kept.
// gates/regress/356-server-review.js - A REVIEW ON THE SERVER IS THE APP'S OWN REVIEW: THE SAME SEARCH, THE SAME NUMBERS, THE SAME GRADES; AND
// THE SERVER STARTS ONE ONLY FOR PRO, ONLY WHEN SWITCHED ON, WITHIN A DAILY CAP, RESUMES ONE, STOPS ONE AND SAYS WHEN ONE IS READY.
// TC-R555sr1..sr11 (sr10 the Deepest counter, his q33 A; sr11 the TTL field expireAt, his q35 A).
//
// WHY [#555 B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-notification-2026-11-22; Kunal's card 71, 23 Nov
// 2026, "build-as-shown", and his word of 23 Nov 7:30pm on stopping]: grading on the server must match the app's ("same engine settings,
// same classification code - extract and share, do not duplicate"). The server's search pieces and grader are the app's own top-level
// declarations, written into functions/review-core.gen.js by functions/gen-review-core.js; the engine is the app's own Stockfish file run
// in Node (functions/sfnode.js); functions/review-run.js is only importGame's ORDER of steps for one engine.
// WHAT IT READS, all in plain Node (no browser, no network, no Firebase):
//  sr1 functions/review-core.gen.js is byte for byte what chess.jsx generates today (so a change to the app's review code that is not
//      carried to the server is a red here, not a silent drift).
//  sr2 THE MATCH: for each game in the set (DENOMINATOR line), the server's review gives the cache key the app gives and the app's own
//      engine output, number for number - evW, ev2W, bU, aU - as the app recorded it in gates/fixtures/kunal/kunal-40-evals.json (the
//      #554 bundle 79c91bc14ef5, pool 3, 64 MB table, Quick). The search is by DEPTH, as the app's is (REV_DCAP 16): with the table
//      cleared at each group of four (#377) a depth search on one thread is a function of the position alone, so the comparison is
//      deterministic without a node budget - and a node budget would not be the app's setting. The default set is the three shortest
//      games (16, 23 and 27 plies; about 50 s); CT_G996SR_GAMES=<n> takes the n shortest.
//  sr3 the grades: every move's grade from the server's own entry equals the shared grader's grade of the app's recorded entry, and
//      each is one of the app's grade names.
//  sr4 reviewQueue's rules (functions/reviewjob.js with an in-memory store): signed out, switched off, not Pro, an unreadable game and a
//      game over 400 half-moves are refused with their sentences and queue nothing; Pro by the owner's grant or by an active or trialing
//      subscription is queued; the eleventh NEW review of a day is refused with the cap's sentence; the same game queued again picks up
//      its job (no second job, no second count).
//  sr5 a leg runs a queued job to 'done': its result's entry is the review's, the progress reaches 1, its kept groups are cleared, and
//      the player's devices are sent "Your review is ready" once; with the switch off a queued job is stopped and nothing is searched.
//  sr6 reviewStop: only the owner's job; a stop during a leg ends it before its next search, no notification is sent, and the groups it
//      finished are kept; the same game queued again resumes - the next leg searches only what was not kept and gives the same entry.
//  sr7 a leg that reaches its time budget queues the next leg with its groups kept; a job past its sixth leg fails.
//  sr8 functions/index.js exports reviewQueue and reviewStop (callables) and reviewRun (on reviewJobs/{id}, 540 s, 1 GiB, one review at a
//      time) and its SERVER_REVIEW parameter defaults to 'off'.
//  sr9 (in the rules block) the job document keeps the app's colour, account and game key as sent, anything else as null, and a call
//      that sends none still queues - so a notification tap on any of his devices opens the review as the app started it (gate 357 ss11).
// KNOW ITS LIMIT: the Firestore triggers, FCM delivery and a real deploy are not exercised (nothing is deployed by a build run); how long a
// review takes on a Cloud Run vCPU is estimated in claude/agents/555-long-reviews-server-cost.md, not measured there.
// CONTROL-RECORD: 29953417 2026-12-10 total=31 red=8 scope=full how=(run at 88913f60) #555 B2 job 51, from the grading machine (pairs ...--555-server, break the-table-is-never-cleared): functions/review-run.js searches every position on one table - TC-R555sr2's number line and sr3's grade line red on all three games, sr5 and sr6's entry lines red
// CONTROL-RECORD: 29953417 2026-12-10 total=31 red=4 scope=full how=(run at 88913f60) #555 B2 job 51, from the grading machine (break no-pro-check): reviewjob.js isPro answers yes for anyone - TC-R555sr4's not-Pro, nothing-queued, three-Pro-queued and picks-up-its-job lines red
// CONTROL-RECORD: 29953417 2026-12-10 total=31 red=3 scope=full how=(run at 88913f60) #555 B2 job 51, from the grading machine (break a-stop-does-not-stop): runLeg ignores a stop - TC-R555sr6's stop-after-two-groups, resume and searched-only-what-was-not-kept lines red. The tree before job 51 (b214310e's chess.jsx as CT_SRC) cannot run it at all: gen-review-core throws 'chess.jsx declares none of REV_DCAP ...'
// CONTROL-RECORD: da9f5a28 2026-12-10 total=32 red=1 scope=full how=(run on the working tree that became da9f5a28) #555 B2 job 51 left item 1, THE TREE BEFORE on the server side: d5997346's functions/reviewjob.js (no meta kept on the job) - TC-R555sr9 red, every other line green
// CONTROL-RECORD: 59017678 2026-12-10 total=35 red=3 scope=full how=(run at 1c97c2dd) #555 B2 (job 51, his q33 A and q35 A), THE TREE BEFORE on the server side: 03479606's functions/reviewjob.js (no Deepest counter, no expireAt) - TC-R555sr10 (the fourth Deepest queued, day count 5) and both TC-R555sr11 lines red; 1c97c2dd's reviewjob.js reads 35 pass, 0 fail
// CONTROL-RECORD: c4573ede 2026-12-10 total=21 red=3 scope=env:CT_G996SR_ONLY=rules,legs how=(run at fd9ea063) #555 B2 (job 51, his q33 A and q35 A), the same control as the 1c97c2dd row in the rules and legs blocks only, so the total sits inside this file's L.say site count (control-audit's bound): 03479606's functions/reviewjob.js - TC-R555sr10 and both TC-R555sr11 lines red; 1c97c2dd's reads 21 pass, 0 fail
// CONTROL-RECORD: 5ae51b51 2026-12-10 total=14 red=4 scope=env:CT_G996SR_ONLY=rules how=(run at f7a90457) (run at f7a90457, rules block) #555 B2 pre-push antagonist P1, THE TREE BEFORE on the server side: 003f52a8's functions/reviewjob.js (a re-queue of a stopped or failed job resets leg to 0 and charges nothing) - all four TC-R555sr12 lines red (counters 1 / 1 after five failed re-queues, leg 0, stopped and failed jobs at LEG_MAX queued again); f7a90457's reads 14 pass, 0 fail
// CONTROL-RECORD: 7c6a564e 2026-12-23 total=6 red=2 scope=env:CT_G996SR_ONLY=q16 how=BR10 (batch 18, B4): EACH POSITION SEARCHED ALONE - revQ16Plan made to search the move's before, after and next position each from its own cleared table instead of through its table group (a scratch copy of the tree: chess.jsx with that one function changed, functions/review-core.gen.js regenerated from it, this gate run there) - TC-R555sr13's move-for-move line red at 0 of 16 moves equal to the app's recorded Quick review, and its kept-numbers line red (ply 4 keeps [-476,-460] where the Quick review has [-476,-515]); 7c6a564e's own tree reads 45 pass, 0 fail in full, all six TC-R555sr13 lines among them
const L=require('../lib');
const fs=require('fs'),path=require('path'),Module=require('module');
const FN=path.join(__dirname,'..','..','functions');
const ONLY=process.env.CT_G996SR_ONLY||'gen,match,q16,rules,legs,index';
const GEN=require(path.join(FN,'gen-review-core.js'));
L.run(async()=>{
 if(ONLY.includes('gen')){
  const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8');
  let have='';try{have=fs.readFileSync(path.join(FN,'review-core.gen.js'),'utf8');}catch(e){}
  const want=GEN.generate(src);
  L.say(have.length>0&&have===want,'TC-R555sr1 functions/review-core.gen.js is what chess.jsx generates today ('+(have.split('\n')[0].match(/md5 (\w+)/)||[])[1]+' vs '+(want.split('\n')[0].match(/md5 (\w+)/)||[])[1]+')');
 }
 const C=require(path.join(FN,'review-core.gen.js'));
 const {openEngine}=require(path.join(FN,'sfnode.js'));
 const RUN=require(path.join(FN,'review-run.js'));
 const RJ=require(path.join(FN,'reviewjob.js'));
 const rec=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40-evals.json'),'utf8'));
 const PGN=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8');
 const games=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
 const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
 const byLen=games.map(g=>({g,link:tag(g,'Link')})).filter(x=>rec.games[x.link]).sort((a,b)=>(+rec.games[a.link].plies)-(+rec.games[b.link].plies));
 const short=byLen[0];
 const NAMES=new Set(['Brilliant','Great','Best','Excellent','Good','Book','Inaccuracy','Mistake','Miss','Blunder','Forced']);
 const gradeOf=(pgn,entry,ag)=>{const st=C.pgnStart(pgn);const res=C.loadSANs(C.parsePGN(pgn),st.game);const out=[];const X=C.revPairs(res,entry,ag||null);   /* RV52: each move on its own two scores - a forced reply's carried back, a big slip's from its second look (ag) */
   for(let i=0;i<res.plies.length;i++){let g=null;try{g=C.revGradePly(res,X,i,C.MISSED_BRIL,null);}catch(e){}out.push((g&&g.cls&&g.cls.label)||'');}return out;};
 if(ONLY.includes('match')){
  const n=Math.max(1,+(process.env.CT_G996SR_GAMES||3));const set=byLen.slice(0,n);
  L.say(set.length>=1,'TC-R555sr2 DENOMINATOR the match runs over '+set.length+' of the app\'s recorded games ('+set.map(x=>rec.games[x.link].plies+' plies').join(', ')+'), recorded on bundle '+rec.recordedOn.bundleMd5);
  for(const x of set){const r0=rec.games[x.link];const id=x.link.split('/').pop();
   const e=await openEngine();const t0=Date.now();let out=null,err=null;try{out=await RUN.runReview(e,x.g,0);}catch(er){err=er;}e.quit();
   if(!out){L.say(false,'TC-R555sr2 game '+id+' the server review ran',String(err));continue;}
   const diffs=[];for(const k of ['evW','ev2W','bU','aU']){const a=out.entry[k],b=r0.entry[k];if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length){diffs.push(k+' length');continue;}for(let i=0;i<a.length;i++)if(JSON.stringify(a[i])!==JSON.stringify(b[i]))diffs.push(k+'['+i+'] '+a[i]+' vs '+b[i]);}
   L.say(out.key===r0.key,'TC-R555sr2 game '+id+' the server writes under the app\'s own cache key ('+out.key+' vs '+r0.key+')');
   L.say(diffs.length===0&&out.entry.evW.length===(+r0.plies)+1,'TC-R555sr2 game '+id+' ('+out.plies+' plies, '+Math.round((Date.now()-t0)/1000)+' s) the server\'s engine output is the app\'s, number for number: '+diffs.length+' differences in evW, ev2W, bU, aU',diffs.slice(0,8));
   const gs=out.grades,ag=out.entry.ag,ga=gradeOf(x.g,r0.entry,ag);   /* RV52: the app's recorded numbers were kept before the second look, so the look the server ran is read with them */
   L.say(!!ag&&Array.isArray(ag.i)&&Object.keys(ag.p).length>=ag.i.length&&ag.i.every(i=>!!ag.p[i]),'TC-R555sr2 game '+id+' the server looked at the big slips again and kept both answers ('+(ag?ag.i.length:0)+' slips, '+(ag?Object.keys(ag.p).length:0)+' positions)',ag&&ag.i);
   L.say(gs.length===ga.length&&gs.every((v,i)=>v===ga[i])&&gs.every(v=>NAMES.has(v)),'TC-R555sr3 game '+id+' every move\'s grade from the server\'s entry is the grade of the app\'s ('+gs.filter((v,i)=>v===ga[i]).length+' of '+ga.length+' agree): '+JSON.stringify(out.counts));
  }
 }
 /* BR10 (batch 18 B4, jobs/a-deeper-review-drops-a-chesscom-brilliant-2026-12-19): A DEEPER REVIEW'S QUICK NUMBERS. Rule E asks rule A's line of a
    move's Quick (depth 16) numbers; a deeper review with no Quick review to read searches them (revQ16Fill, shared by the app and the server).
    TC-R555sr13 (a) THE SEARCHED NUMBERS ARE A QUICK REVIEW'S OWN: revQ16Fill asked for EVERY move of the shortest recorded game gives, move for
       move, the before, the after and the best move the app's own Quick review recorded (kunal-40-evals.json) - so a game reviewed at Quick and
       then deeper, and the same game reviewed deeper straight away, are graded from the same Quick numbers.
    (b) THE SERVER'S DEEP REVIEW KEEPS THEM: 26...Qxa2's six plies (the job's position, his screenshots) reviewed at Deep on the server's engine
       keep Quick numbers (entry.q16) for the moves that need them, each equal to what the server's own Quick review of the game gives, the
       searches of the pass are 7 at depth 18 and the rest at depth 16, and 26...Qxa2 is Brilliant there. RE-PINNED BR14 (batch 18, his Desk 262 of
       Wed 23 Dec 2026): 24...Qc1+, a queen for a rook and a new queen, is a trade offered - Great, and it asks for no Quick numbers any more, because
       the board refuses it before the line is asked (it kept them, and read Brilliant, before). */
 if(ONLY.includes('q16')){
  {const r0=rec.games[short.link];const st=C.pgnStart(short.g);const res=C.loadSANs(C.parsePGN(short.g),st.game);const N=res.plies.length;
   const e=await openEngine();await RUN.setup(e);const search=RUN.searcher(e);let n16=0;const t0=Date.now();
   const grp=async(g0,g1)=>{const rs=[];for(let i=g0;i<=g1;i++){n16++;rs.push(await search(C.toFEN(res.positions[i]),i===g0,0));}return rs;};
   const want=Array.from({length:N},(_,i)=>i);const kept={};let n=-1,err=null;try{n=await C.revQ16Fill(res,want,kept,grp);}catch(er){err=er;}e.quit();
   const bad=want.filter(i=>{const k=kept[i];return !k||k[0]!==r0.entry.evW[i]||k[1]!==r0.entry.evW[i+1]||(k[2]||null)!==(r0.entry.bU[i]||null);});
   L.say(N>=8&&N===(+r0.plies),'TC-R555sr13 DENOMINATOR the Quick numbers are asked for every move of the shortest recorded game ('+N+' moves)');
   L.say(!err&&n===N&&bad.length===0,'TC-R555sr13 revQ16Fill\'s numbers are the app\'s own Quick review\'s, move for move: '+(N-bad.length)+' of '+N+' moves agree in before, after and best move ('+n16+' searches at depth 16, '+Math.round((Date.now()-t0)/1000)+' s)',err?String(err):bad.slice(0,6).map(i=>i+': '+JSON.stringify(kept[i])+' vs '+JSON.stringify([r0.entry.evW[i],r0.entry.evW[i+1],r0.entry.bU[i]])));}
  {const QPGN='[White "Opponent"]\n[Black "Kunal2023"]\n[Result "*"]\n[SetUp "1"]\n[FEN "rr5k/p5bp/6p1/Q1PN1p2/P2P4/2N1P3/Rp1q1PPP/1R4K1 b - - 0 24"]\n\n24... Qc1+ 25. Nd1 Qxb1 26. Nc3 Qxa2 27. Nxa2 *';
   const run=async(lv)=>{const e=await openEngine();const gos=[];const send0=e.send.bind(e);e.send=(c)=>{const m=/^go depth (\d+)$/.exec(String(c).trim());if(m)gos.push(+m[1]);return send0(c);};let out=null,err=null;try{out=await RUN.runReview(e,QPGN,lv);}catch(er){err=er;}e.quit();return {out,err,gos};};
   const Q=await run(0),D=await run(1);
   const q=D.out&&D.out.entry.q16||{};const keys=Object.keys(q).map(Number).sort((a,b)=>a-b);
   const same=!!Q.out&&keys.length>0&&keys.every(i=>q[i][0]===Q.out.entry.evW[i]&&q[i][1]===Q.out.entry.evW[i+1]&&(q[i][2]||null)===(Q.out.entry.bU[i]||null));
   const n18=D.gos.filter(d=>d===18).length,n16=D.gos.filter(d=>d===16).length,other=D.gos.filter(d=>d!==18&&d!==16&&d!==22).length;
   L.say(!!Q.out&&!!D.out&&Q.out.plies===6&&D.out.lv===1&&D.out.key===Q.out.key+'-d18'&&Q.gos.length>0&&Q.gos.every(d=>d===16||d===20)&&!Q.out.entry.q16,'TC-R555sr13 PRECONDITION the six plies from his position ran at Quick ('+Q.gos.length+' searches, no q16 kept: a Quick review needs none) and at Deep (key '+(D.out&&D.out.key)+')',String(Q.err||D.err||''));
   L.say(keys.indexOf(0)<0&&keys.indexOf(4)>=0&&same,'TC-R555sr13 the server\'s Deep review keeps the Quick numbers of the moves that need them (plies '+keys.join(', ')+': 26...Qxa2, and not 24...Qc1+, a trade offered), each the before, after and best move its own Quick review gives: '+JSON.stringify(q),Q.out&&{evW:Q.out.entry.evW,bU:Q.out.entry.bU});
   L.say(n18>=7&&n16>=3&&other===0,'TC-R555sr13 that pass searched its positions at depth 18 ('+n18+') and its candidates\' Quick numbers at depth 16 ('+n16+'), nothing at another depth but the deeper look at a winning line (22: '+D.gos.filter(d=>d===22).length+')',D.gos);
   L.say(!!D.out&&D.out.grades[0]==='Great'&&D.out.grades[4]==='Brilliant','TC-R555sr13 and in the server\'s Deep review 24...Qc1+ is Great and 26...Qxa2 is Brilliant ('+JSON.stringify(D.out&&D.out.grades)+')');}
 }
 // an in-memory store for reviewjob.js
 const mkStore=()=>{const S={jobs:new Map(),lim:new Map(),grants:{},subs:{},pushes:[],writes:0,watchers:new Map(),n:0};
  S.grant=async(u)=>S.grants[u]||null;S.subs=async(u)=>S.subs_[u]||[];S.subs_={};
  S.underLimit=async(k,max)=>{const v=S.lim.get(k)||0;if(v>=max)return false;S.lim.set(k,v+1);return true;};
  S.findJob=async(u,key)=>{for(const [id,d] of S.jobs)if(d.uid===u&&d.key===key)return {id,data:d};return null;};
  S.addJob=async(d)=>{const id='job'+(++S.n);S.jobs.set(id,JSON.parse(JSON.stringify(d)));return id;};
  S.getJob=async(id)=>S.jobs.has(id)?JSON.parse(JSON.stringify(S.jobs.get(id))):null;
  S.setJob=async(id,p)=>{S.writes++;const d=S.jobs.get(id);for(const [k,v] of Object.entries(p)){if(k.startsWith('part.')){d.part=d.part||{};d.part[k.slice(5)]=v;}else d[k]=v;}for(const f of (S.watchers.get(id)||[]))f(JSON.parse(JSON.stringify(d)));};
  S.watchJob=(id,f)=>{const a=S.watchers.get(id)||[];a.push(f);S.watchers.set(id,a);return ()=>{S.watchers.set(id,(S.watchers.get(id)||[]).filter(x=>x!==f));};};
  S.push=async(u,m)=>{S.pushes.push({u,m});};return S;};
 const PRO={uid:'pro-1'};
 if(ONLY.includes('rules')){
  const S=mkStore();S.grants['pro-1']={pro:true};S.subs_['sub-1']=[{status:'active'}];S.subs_['trial-1']=[{status:'trialing'}];S.subs_['gone-1']=[{status:'canceled'}];
  const q=async(auth,data,on)=>{try{return {r:await RJ.queue(S,auth,data,on===undefined?'on':on,()=>1)};}catch(e){return {e};}};
  const G={pgn:short.g,lv:0};
  const a1=await q(null,G),a2=await q(PRO,G,'off'),a2b=await q(PRO,G,''),a3=await q({uid:'gone-1'},G),a4=await q(PRO,{pgn:'no moves in this one',lv:0}),a5=await q(PRO,{pgn:longGame(),lv:0});
  L.say(a1.e&&a1.e.code==='unauthenticated','TC-R555sr4 signed out: refused (unauthenticated)',a1.e);
  L.say(a2.e&&a2.e.code==='failed-precondition'&&/not switched on yet/.test(a2.e.message)&&a2b.e&&a2b.e.code==='failed-precondition','TC-R555sr4 switched off (SERVER_REVIEW \'off\', or unset): refused with "'+(a2.e&&a2.e.message)+'"');
  L.say(a3.e&&a3.e.code==='permission-denied'&&/part of Pro/.test(a3.e.message),'TC-R555sr4 not Pro (a cancelled subscription): refused with "'+(a3.e&&a3.e.message)+'"');
  L.say(a4.e&&a4.e.code==='invalid-argument'&&a5.e&&a5.e.code==='invalid-argument'&&/too long/.test(a5.e.message),'TC-R555sr4 an unreadable game and a game over 400 half-moves are refused with a sentence ('+(a4.e&&a4.e.message)+' / '+(a5.e&&a5.e.message)+')');
  L.say(S.jobs.size===0,'TC-R555sr4 none of the refused calls queued anything ('+S.jobs.size+' jobs)');
  const b1=await q(PRO,G),b2=await q({uid:'sub-1'},G),b3=await q({uid:'trial-1'},G);
  L.say(b1.r&&b1.r.jobId&&b2.r&&b2.r.jobId&&b3.r&&b3.r.jobId&&S.jobs.size===3&&S.jobs.get(b1.r.jobId).status==='queued'&&S.jobs.get(b1.r.jobId).key===rec.games[short.link].key,
    'TC-R555sr4 Pro by the owner\'s grant, an active and a trialing subscription: each queued, with the app\'s cache key ('+S.jobs.size+' jobs)');
  const again=await q(PRO,G);
  L.say(again.r&&again.r.jobId===b1.r.jobId&&again.r.resumed===true&&S.jobs.size===3&&S.lim.get('pro-1_review')===1,'TC-R555sr4 the same game queued again picks up its job (no second job, the day\'s count still '+S.lim.get('pro-1_review')+')');
  let k=1,cap=null;for(let i=0;i<12&&!cap;i++){const x=await q(PRO,{pgn:'1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. '+['h3','a3','b3','c3','d3','g3','h4','a4','b4','c4','d4','g4'][i]+' h6',lv:0});if(x.r)k++;else cap=x.e;}
  // sr9 the job keeps who the review is for (the app's colour, account and game key, so a notification tap on any device opens it as the
  // app started it - gate 997/357 TC-R555ss11); anything that is not one of those shapes is kept as null, and an app that sends none still queues
  {const S9=mkStore();S9.grants['pro-1']={pro:true};const g9=(i)=>'1. e4 e5 2. Nf3 Nc6 3. '+['a3','h3','b3'][i]+' a6';
   const ok9=await RJ.queue(S9,PRO,{pgn:g9(0),lv:0,color:'b',acct:'li:kunalchess',gkey:'li:1700000000000:Morphy:kunalchess'},'on',()=>1);
   const bad9=await RJ.queue(S9,PRO,{pgn:g9(1),lv:0,color:'x',acct:'not an account',gkey:'k'.repeat(400)},'on',()=>1);
   const none9=await RJ.queue(S9,PRO,{pgn:g9(2),lv:0},'on',()=>1);
   const m=(r)=>JSON.stringify((S9.jobs.get(r.jobId)||{}).meta);
   L.say(m(ok9)==='{"userColor":"b","acctId":"li:kunalchess","key":"li:1700000000000:Morphy:kunalchess"}'&&m(bad9)==='{"userColor":null,"acctId":null,"key":null}'&&m(none9)==='{"userColor":null,"acctId":null,"key":null}'&&S9.jobs.size===3,
    'TC-R555sr9 the job document keeps the app\'s colour, account and game key ('+m(ok9)+'); anything else is kept as null ('+m(bad9)+'), and none sent still queues ('+S9.jobs.size+' jobs)');}
  // TC-R555sr10 [#555 B2, his q33 A, 12:55pm EST Thu 10 Dec 2026]: of the ten a day, at most three at Deepest (lv 3), on a counter of its own;
  // a refused Deepest costs none of the ten, and a Deeper still queues after it
  {const S10=mkStore();S10.grants['pro-1']={pro:true};const op=['e4 e5','d4 d5','c4 c5','Nf3 Nf6','g3 g6'];const q10=async(i,lv)=>{try{return {r:await RJ.queue(S10,PRO,{pgn:'[White "A"]\n[Black "B"]\n\n1. '+op[i]+' *',lv},'on',()=>1)};}catch(e){return {e};}};
   const d3=[];for(let i=0;i<3;i++)d3.push(await q10(i,3));const d4=await q10(3,3);const dd=await q10(4,2);
   L.say(RJ.REVIEW_DEEPEST_PER_DAY===3&&d3.every(x=>x.r&&x.r.jobId)&&d4.e&&d4.e.code==='resource-exhausted'&&/Deepest/.test(d4.e.message)&&S10.lim.get('pro-1_review_deepest')===3&&S10.lim.get('pro-1_review')===4&&dd.r&&dd.r.jobId&&S10.jobs.size===4,
    'TC-R555sr10 three Deepest reviews a day are queued and the fourth is refused: "'+(d4.e&&d4.e.message)+'"; the refused one costs none of the ten (day count '+S10.lim.get('pro-1_review')+' after 4 queued) and a Deeper still queues',{deepest:S10.lim.get('pro-1_review_deepest'),day:S10.lim.get('pro-1_review'),jobs:S10.jobs.size});}
  // TC-R555sr12 [#555 B2 pre-push antagonist P1]: a re-queue of a stopped or failed job used to reset its leg to 0 and charge nothing, so a Pro
  // account could loop fail / re-queue for unlimited 48-minute engine runs. Now: the legs a job used are kept and count against LEG_MAX
  // (a job at LEG_MAX is refused), a FAILED job re-queued is charged against the day's counters like a new one, and a STOPPED job resumed
  // is free (it only continues the same review, and its kept legs bound the total).
  {const S12=mkStore();S12.grants['pro-1']={pro:true};const G12={pgn:'[White "A"]\n[Black "B"]\n\n1. e4 e5 *',lv:3};
   const q12=async()=>{try{return {r:await RJ.queue(S12,PRO,G12,'on',()=>1)};}catch(e){return {e};}};
   const first=await q12();const id12=first.r&&first.r.jobId;const J=()=>S12.jobs.get(id12)||{};
   const trail=[];let refused=null;
   for(let i=0;i<5;i++){J().status='failed';J().leg=2;const r=await q12();trail.push((r.r?'ok':(r.e&&r.e.code))+' leg '+J().leg+' day '+S12.lim.get('pro-1_review')+' deepest '+S12.lim.get('pro-1_review_deepest'));if(r.e&&!refused)refused=r.e;}
   L.say(first.r&&first.r.resumed===false&&J().leg===2&&S12.lim.get('pro-1_review_deepest')===3&&S12.lim.get('pro-1_review')===3&&refused&&refused.code==='resource-exhausted'&&/Deepest/.test(refused.message)&&S12.jobs.size===1,
    'TC-R555sr12 a failed Deepest job re-queued five times is charged each time and refused at the third a day (the leg stays 2, never reset to 0; counters '+S12.lim.get('pro-1_review')+' / '+S12.lim.get('pro-1_review_deepest')+')',trail);
   const S13=mkStore();S13.grants['pro-1']={pro:true};const k13=await RJ.queue(S13,PRO,{pgn:G12.pgn,lv:0},'on',()=>1);
   S13.jobs.get(k13.jobId).status='failed';S13.jobs.get(k13.jobId).leg=2;const w=await RJ.queue(S13,PRO,{pgn:G12.pgn,lv:0},'on',()=>1);
   L.say(w.resumed===true&&w.jobId===k13.jobId&&S13.jobs.get(k13.jobId).status==='queued'&&S13.jobs.get(k13.jobId).leg===2&&S13.jobs.get(k13.jobId).error===null&&S13.lim.get('pro-1_review')===2,
    'TC-R555sr12 a failed job re-queued under the limit resumes the same job, keeps its leg ('+S13.jobs.get(k13.jobId).leg+') and costs one of the day ('+S13.lim.get('pro-1_review')+' of '+RJ.REVIEW_PER_DAY+')');
   S13.jobs.get(k13.jobId).status='stopped';S13.jobs.get(k13.jobId).leg=3;const rs=await RJ.queue(S13,PRO,{pgn:G12.pgn,lv:0},'on',()=>1);
   L.say(rs.resumed===true&&S13.jobs.get(k13.jobId).status==='queued'&&S13.jobs.get(k13.jobId).leg===3&&S13.lim.get('pro-1_review')===2,
    'TC-R555sr12 a stopped job resumed the same day is free and keeps its leg (leg '+S13.jobs.get(k13.jobId).leg+', day count still '+S13.lim.get('pro-1_review')+')');
   let atMax=null;for(const st of ['failed','stopped']){S13.jobs.get(k13.jobId).status=st;S13.jobs.get(k13.jobId).leg=RJ.LEG_MAX;try{await RJ.queue(S13,PRO,{pgn:G12.pgn,lv:0},'on',()=>1);atMax=(atMax||'')+st+':queued ';}catch(e){atMax=(atMax||'')+st+':'+e.code+' ';}}
   L.say(/^failed:resource-exhausted stopped:resource-exhausted $/.test(atMax||'')&&S13.jobs.get(k13.jobId).status==='stopped'&&S13.lim.get('pro-1_review')===2,
    'TC-R555sr12 a stopped or failed job at its '+RJ.LEG_MAX+'th leg is refused, not reset ('+atMax+'), and nothing is charged for the refusal ('+S13.lim.get('pro-1_review')+')');}
  L.say(k===RJ.REVIEW_PER_DAY&&cap&&cap.code==='resource-exhausted'&&/enough server reviews for today/.test(cap.message),'TC-R555sr4 '+k+' new reviews in a day are queued and the next is refused: "'+(cap&&cap.message)+'"');
 }
 if(ONLY.includes('legs')){
  const r0=rec.games[short.link];
  let gos=0;const counted=async()=>{const e=await openEngine();const send=e.send.bind(e);e.send=(c)=>{if(/^go\b/.test(c))gos++;return send(c);};return e;};
  let gosFull=null;
  // sr5 a whole leg
  {const S=mkStore();S.grants['pro-1']={pro:true};const {jobId}=await RJ.queue(S,PRO,{pgn:short.g,lv:0,title:'vs Example'},'on',()=>1);
   gos=0;const res=await RJ.runLeg(S,jobId,counted,()=>Date.now(),'on');gosFull=gos;const d=S.jobs.get(jobId);
   const same=!!(d.result&&['evW','ev2W','bU','aU'].every(k=>JSON.stringify(d.result.entry[k])===JSON.stringify(r0.entry[k])));
   L.say(res==='done'&&d.status==='done'&&d.progress===1&&same&&Object.keys(d.part||{}).length===0,'TC-R555sr5 a leg runs the queued job to done ('+res+'), progress 1, its entry the app\'s numbers ('+same+'), kept groups cleared');
   const exOk=(x)=>x&&x.expireAt instanceof Date&&x.expireAt.getTime()===x.updatedAt+RJ.JOB_TTL_MS&&RJ.JOB_TTL_MS===30*86400000;
   const exDone=exOk(d);
   L.say(S.pushes.length===1&&S.pushes[0].u==='pro-1'&&S.pushes[0].m.title==='Your review is ready'&&S.pushes[0].m.jobId===jobId,'TC-R555sr5 and the player\'s devices are sent "Your review is ready" once',S.pushes);
   const S2=mkStore();S2.grants['pro-1']={pro:true};const q2=await RJ.queue(S2,PRO,{pgn:short.g,lv:0},'on',()=>1);let opened=0;
   const r2=await RJ.runLeg(S2,q2.jobId,()=>{opened++;return openEngine();},()=>Date.now(),'off');
   L.say(r2==='stopped'&&S2.jobs.get(q2.jobId).status==='stopped'&&opened===0&&S2.pushes.length===0,'TC-R555sr5 switched off, a queued job is stopped and no engine is opened ('+r2+', '+opened+' engines)');
   // TC-R555sr11 [#555 B2, his q35 A]: the Firestore TTL policy on reviewJobs deletes by expireAt, so a finished or stopped job carries it as a Timestamp
   // (a Date, which the Admin SDK stores as one) set to its last change + 30 days
   L.say(exDone&&exOk(S2.jobs.get(q2.jobId)),'TC-R555sr11 a finished job and a stopped one carry expireAt, a date 30 days after their last change (done: '+(d.expireAt&&d.expireAt.toISOString?d.expireAt.toISOString():d.expireAt)+')',{done:d.expireAt,stopped:S2.jobs.get(q2.jobId).expireAt});}
  // sr6 stop and resume
  {const S=mkStore();S.grants['pro-1']={pro:true};const {jobId}=await RJ.queue(S,PRO,{pgn:short.g,lv:0},'on',()=>1);
   const s0=await (async()=>{try{await RJ.stop(S,{uid:'someone-else'},{jobId},()=>1);return null;}catch(e){return e;}})();
   L.say(s0&&s0.code==='not-found'&&S.jobs.get(jobId).status==='queued','TC-R555sr6 another account cannot stop the job ('+(s0&&s0.code)+')');
   let groups=0;gos=0;
   const origSet=S.setJob;S.setJob=async(id,p)=>{await origSet(id,p);if(Object.keys(p).some(k=>k.startsWith('part.'))&&++groups===2)await RJ.stop(S,PRO,{jobId:id},()=>2);};
   const res=await RJ.runLeg(S,jobId,counted,()=>Date.now(),'on');S.setJob=origSet;const d=S.jobs.get(jobId);const kept=Object.keys(d.part||{}).length;const gos1=gos;
   L.say(res==='stopped'&&d.status==='stopped'&&!d.result&&S.pushes.length===0&&kept===8&&gos1===8,'TC-R555sr6 a stop after two groups ends the leg before its next search ('+res+', '+gos1+' searches), no notification, the '+kept+' positions it finished kept');
   const exStop=S.jobs.get(jobId).expireAt instanceof Date;
   const q2=await RJ.queue(S,PRO,{pgn:short.g,lv:0},'on',()=>3);gos=0;const exRe=S.jobs.get(jobId).expireAt;
   const res2=await RJ.runLeg(S,jobId,counted,()=>Date.now(),'on');const d2=S.jobs.get(jobId);
   const same=!!(d2.result&&['evW','ev2W','bU','aU'].every(k=>JSON.stringify(d2.result.entry[k])===JSON.stringify(r0.entry[k])));
   const N1=(+r0.plies)+1;
   L.say(q2.jobId===jobId&&q2.resumed&&res2==='done'&&same&&S.pushes.length===1,'TC-R555sr6 queued again it resumes the same job and finishes with the app\'s numbers ('+res2+', same '+same+')');
   L.say(exStop&&exRe===null,'TC-R555sr11 a job stopped by its player carries expireAt, and queued again it is cleared (null) so the policy cannot delete a running review',{exStop,exRe});
   L.say(gosFull!==null&&gos===gosFull-8,'TC-R555sr6 and the resumed leg searched only what was not kept: '+gos+' searches where a whole review makes '+gosFull+', with 8 of its '+N1+' positions kept');}
  // sr7 legs
  {const S=mkStore();S.grants['pro-1']={pro:true};const {jobId}=await RJ.queue(S,PRO,{pgn:short.g,lv:0},'on',()=>1);
   let t=0;const clock=()=>(t+=RJ.LEG_BUDGET_MS/6);
   const res=await RJ.runLeg(S,jobId,()=>openEngine(),clock,'on');const d=S.jobs.get(jobId);
   L.say(res==='next-leg'&&d.status==='queued'&&Object.keys(d.part||{}).length>0&&d.leg===1,'TC-R555sr7 a leg at its time budget queues the next leg with its groups kept ('+res+', '+Object.keys(d.part||{}).length+' kept, leg '+d.leg+')');
   S.jobs.get(jobId).leg=RJ.LEG_MAX;const r2=await RJ.runLeg(S,jobId,()=>openEngine(),()=>Date.now(),'on');
   L.say(r2==='failed'&&S.jobs.get(jobId).status==='failed'&&S.jobs.get(jobId).error==='too-long','TC-R555sr7 a job past its '+RJ.LEG_MAX+'th leg fails ('+r2+')');}
 }
 if(ONLY.includes('index')){
  const orig=Module._load;const defs={};
  Module._load=function(r,...a){if(r.startsWith('firebase-functions'))return {onRequest:(o,f)=>f,onCall:(o,f)=>({opts:o,fn:f}),onDocumentWritten:(o,f)=>({opts:o,fn:f,trigger:'written'}),onSchedule:(o,f)=>({opts:o,fn:f,trigger:'schedule'}) /* ON7: alertStreak */,
    HttpsError:class extends Error{constructor(c,m){super(m);this.code=c;}},defineSecret:()=>({value:()=>'test-key'}),defineString:(n,o)=>{defs[n]=o;return {value:()=>(o&&o.default)};},info(){},warn(){},error(){}};
    if(r==='firebase-admin')return {apps:[],initializeApp(){}};return orig.call(this,r,...a);};
  let ex=null;try{const p=path.join(FN,'index.js');delete require.cache[require.resolve(p)];ex=require(p);}catch(e){L.note('functions/index.js did not load: '+e.message);}finally{Module._load=orig;}
  const rr=ex&&ex.reviewRun,o=(rr&&rr.opts)||{};
  L.say(!!(ex&&ex.reviewQueue&&ex.reviewQueue.fn&&ex.reviewStop&&ex.reviewStop.fn&&rr&&rr.trigger==='written'),'TC-R555sr8 functions/index.js exports reviewQueue and reviewStop (callables) and reviewRun (on a job document\'s write)',ex&&Object.keys(ex));
  L.say(o.document==='reviewJobs/{id}'&&o.timeoutSeconds===540&&o.memory==='1GiB'&&o.concurrency===1&&o.region==='us-central1','TC-R555sr8 reviewRun runs on reviewJobs/{id}, 540 s, 1 GiB, one review at a time, us-central1',o);
  L.say(!!defs.SERVER_REVIEW&&defs.SERVER_REVIEW.default==='off'&&!RJ.serverOn(defs.SERVER_REVIEW.default),'TC-R555sr8 the SERVER_REVIEW parameter defaults to \'off\', and off means off',defs.SERVER_REVIEW);
 }
},'356-server-review');
function longGame(){const m=[];for(let i=0;i<101;i++)m.push((i*2+1)+'. Nf3 Nf6 '+(i*2+2)+'. Ng1 Ng8');return m.join(' ');}
