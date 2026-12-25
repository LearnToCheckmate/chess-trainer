'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets 51/31). What is read is what the review stored and graded, which no width changes.
// INPUT SPACE. VISITS: Hamppe v Meitner (36 half moves), the game the audit saw graded two ways, reviewed three times at Quick from an empty store: on four engines, on one, and with no
//   engine pool at all (a phone that cannot start it). In node, one hard endgame position searched by the app's own two searches on a phone six times slower, on an engine that has died and on
//   a phone locked for a minute; and his recorded game (fixture 445) with an answer missing. On the bundle, that game reviewed while one search of its second look is lost and another comes
//   back without a score, then opened again. NEVER VISITS: a deeper level and 20 of his own games reviewed twice (claude/agents/rv68/twice.js does that; it has not been run to its end:
//   no core was ever free for it), the built-in engine of a phone with no Stockfish (it says so on its summary, gate 146), a review stopped half way and taken up again (gate 404).
// THE ENGINE BRANCH: all three are driven, and each run asserts the one it took; the node lines drive a review engine (sfEvalOn) and the analysis engine (sfEval1) apart.
// gates/regress/511-a-second-review-gives-the-same-grades.js - RV68. TC-RV68a..TC-RV68m, story US-R324. Blocks (CT_G511_GEOS): node, paths, lost.
//
// WHY [batch 18, jobs/a-second-review-of-the-same-game-gives-the-same-grades-2026-12-23; the app audit's A8-15]. A stored review hides it on one phone; a second device, a cleared app or a
// friend reviews the game again. The answer must not depend on how many engines the phone starts, on which of them takes which part of the game, or on how busy it is. So a position is
// searched to a set depth, not for a set time, and the engine's table is cleared at every fourth position: the review is a function of the game. Gate 33 compares the summary of three
// reviews of another game (counts, and the accuracy to a point); this one compares every number a review stores and every grade.
//  a  PRECONDITION: three reviews from an empty store, on the three engine paths, one grade a move.
//  b  every stored number is the same on all three: the score, the second line's, the best move and the second best, at every position; and what the second look asked and got.
//  c  every move has the same grade, and both sides the same accuracy.
//  d  and they are the numbers recorded for this game by the server's reviewer on another day (gates/fixtures/445-a-forced-reply-and-a-big-slip.json).
//  e  zero app errors.
// AND A SLOW PHONE, OR ONE HE LOCKS IN THE MIDDLE, GETS THE SAME GRADES [24 Dec 2026]. Every search goes to a set depth, but one can be LOST: the page gives an engine up after 20 seconds
// without a word, and after a minute in his pocket every running search is that. The first pass always asked again until an engine finished. Found by reading, shown here in node on the
// tree before (b18-int 03dc83e0): the analysis engine was never asked whether it lives, so on a phone six times slower one silent depth of a hard endgame lost the search (score read at
// depth 15 of 16); and the second look (RV52) asked for each position ONCE - what it lost kept the first numbers' grade for good, where another phone says a milder one.
//  f  six times slower, both engines finish at the review's depth with the same answer (the last depth says nothing for 64 s; they are asked 'isready' meanwhile, and answer).
//  g  an engine that answers nothing is still given up, at the 20 s ceiling.
//  h  the phone locked for a minute in the middle of a search: that search is lost, and asked again it finishes.
//  i  the rule for one position (revAskOn): the first finished answer; asked again when it is lost, then of the next engine; nothing after three; no more once the review is stopped.
//  j  what no engine finished is named (left), its slips keep the first numbers' grade, and asked with what was kept only that position is searched and the grade is the whole look's.
//  k  on the bundle, his game: one search of its second look goes silent for good - it is asked again and answered; another comes back without a score - it is kept with the review as owed.
//  l  opened again: that one position is asked, 42...Qg3+ is no Mistake any more, and nothing is owed.
//  m  zero app errors on k and l.
// THE AUDIT'S 'GREAT': by the audited build's own grader (c33dda82) on this game's numbers 18...Bb7+ is Brilliant, and it turns Great only when the last position reads +1.1 or more for White,
// which no finished Quick search says (it says 0.0, White has a perpetual check to walk into). The move before it, 17...Ba6+, is Great. Its +2.9 after 15.Kb5 is the live bar's.
// CONTROLS, the node lines (CT_SRC, the tree with one change; 9 lines in all): the analysis engine is not asked whether it lives - f and h red on it; a lost search is asked once - i red. What no
// engine finished is forgotten: only k and l can see it. The tree before (b18-int 03dc83e0): f and h red on the analysis engine, and i and j, whose functions it does not have. The browser
// blocks paths and lost have not run yet (batch 18 builds first), so no trial-bundle control is recorded.
// CONTROL-RECORD: 75500ab8 2026-12-24 total=9 red=2 scope=env:CT_G511_GEOS=node how=the break 511-the-analysis-engine-is-not-asked-whether-it-lives (gates/pairs/breaks) in CT_SRC: TC-RV68f and TC-RV68h red on the analysis engine
// CONTROL-RECORD: 75500ab8 2026-12-24 total=9 red=1 scope=env:CT_G511_GEOS=node how=the break 511-a-lost-search-is-asked-once (gates/pairs/breaks) in CT_SRC: TC-RV68i red
// KNOW ITS LIMIT: one build of the engine. A new Stockfish file changes the numbers, on every phone alike. The slow phone is a made-up engine on a made-up clock (gates/drive/slowphone.js).
const fs=require('fs'),path=require('path');const L=require('../lib');const R=require('../drive/review');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','445-a-forced-reply-and-a-big-slip.json'),'utf8')).audit,Q=FX.levels.find(l=>l.lv===0);
const E=require('../engine-extract.js'),GEOS=(process.env.CT_G511_GEOS||'node,paths,lost').split(',');
const HIS=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','445-a-forced-reply-and-a-big-slip.json'),'utf8')).his,GOOD=['Good','Excellent','Best','Great','Brilliant'];   // his recorded game: its second look asks 51, 59 and 84 (pinned by hand in gate 445)
const HARD='4Q3/kp6/p1p5/2b5/7P/1B3q2/P6K/8 b - - 0 1';   // his game 29 of gates/fixtures/kunal/kunal-40.pgn at ply 96, whose last depth said nothing for 10.7 s here (#553 B2)
/* in the page, before its own scripts: the first search of the second look at the position `mute` goes silent (its answer comes only when it is stopped); every one at `bare` ends without
   a score while st.on. A search of the second look is one with a bound on its nodes. */
const lose=({mute,bare})=>{const W=window,RW=W.Worker;if(!RW)return;const st=W.__lost={on:true,muted:0,bared:0,looks:[],secs:0},key=(f)=>String(f).split(' ').slice(0,4).join(' ');
  const K=function(u,o){const w=new RW(u,o);if(!/stockfish/i.test(String(u)))return w;const pm=w.postMessage.bind(w);let pos='',mode=null,held=[],fn=null;
    w.postMessage=function(m){const s=String(m);if(/^position fen /.test(s))pos=key(s.slice(13));
      if(s==='stop'&&mode==='mute'){mode=null;st.secs=Math.round((Date.now()-st.at)/100)/10;const r=pm.apply(null,arguments),h=held;held=[];for(const e of h)if(/^bestmove/.test(String(e.data))&&fn)fn.call(w,e);return r;}
      if(/^go /.test(s)){mode=null;if(/^go depth \d+ nodes /.test(s)){st.looks.push([st.on?1:2,pos]);if(st.on&&pos===mute&&!st.muted){st.muted=1;st.at=Date.now();held=[];mode='mute';}else if(st.on&&pos===bare){st.bared++;mode='bare';}}}
      return pm.apply(null,arguments);};
    Object.defineProperty(w,'onmessage',{configurable:true,get(){return fn;},set(f){fn=f;}});
    RW.prototype.addEventListener.call(w,'message',(e)=>{if(!fn)return;if(mode==='mute'){held.push(e);return;}if(mode==='bare'&&/^info/.test(String(e.data)))return;fn.call(w,e);});return w;};
  K.prototype=RW.prototype;W.Worker=K;};
const J=JSON.stringify,PATHS=[['four engines',{ct_pool:'4'},null],['one engine',{ct_pool:'1'},null],['no pool',{ct_pool:'3'},'pool']];
const same=(a,b)=>{let n=0;const bad=[];for(let i=0;i<a.evW.length;i++){n++;const x=[a.evW[i],a.ev2W[i]==null?null:a.ev2W[i],a.bU[i]||null,a.aU[i]||null],y=[b.evW[i],b.ev2W[i]==null?null:b.ev2W[i],b.bU[i]||null,b.aU[i]||null];if(J(x)!==J(y))bad.push({i,x,y});}return {n,bad};};
L.run(async()=>{
  if(GEOS.includes('node'))await slowPhone();
  if(GEOS.includes('lost'))await lostSearch();
  if(!GEOS.includes('paths'))return;
  const got=[],errs=[];
  for(const [name,store,fail] of PATHS){const b=await L.launch(Object.assign({geo:'kunal761',name:'g511',store},fail?{engineFail:fail}:{}));
    try{await b.open();const t=Date.now();await R.importPgn(b,FX.pgn,300000);const r=await b.page.evaluate(()=>{const v=window.__ctReview,E=JSON.parse(localStorage.getItem('ct_evalcache')||'{}'),k=Object.keys(E),e=E[k[0]]||null;return {path:v.engine.path,workers:v.engine.workers,entries:k.length,e,labels:v.analysis.map(a=>(a.cls&&a.cls.label)||null),acc:[v.summary.w.accuracy,v.summary.b.accuracy]};});
      const ef=fail?await b.engineFail():null;got.push(Object.assign(r,{name,secs:Math.round((Date.now()-t)/1000),failed:ef&&ef.failed}));errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
    }catch(e){L.note(name+': '+String(e).slice(0,200));}finally{await b.close();}}
  const [four,one,none]=PATHS.map(p=>got.find(r=>r.name===p[0]));const whole=(r)=>!!r&&!!r.e&&r.entries===1&&r.e.evW.length===37&&r.labels.length===36&&r.labels.every(Boolean);
  L.say(whole(four)&&four.path==='pool'&&four.workers===4&&whole(one)&&one.path==='pool'&&one.workers===1&&whole(none)&&none.path==='one'&&none.failed>0,'TC-RV68a PRECONDITION the game was reviewed three times from an empty store: '+got.map(r=>r.name+' (path '+r.path+', '+r.workers+' in the pool, '+r.secs+' s)').join('; '),got.map(r=>({name:r.name,path:r.path,workers:r.workers,entries:r.entries,n:r.labels.length})));
  if(!whole(four)){L.say(false,'TC-RV68b there is no first review to hold the others against');return;}
  for(const r of [one,none]){if(!whole(r)){L.say(false,'TC-RV68b one of the reviews is not whole');continue;}
    const s=same(four.e,r.e);L.say(s.bad.length===0&&J(four.e.ag||null)===J(r.e.ag||null),'TC-RV68b '+r.name+': the four numbers stored at each of the '+s.n+' positions are the ones of the review on four engines ('+s.bad.length+' differ), the second look\'s too',{bad:s.bad.slice(0,4),ag:[four.e.ag&&four.e.ag.i,r.e.ag&&r.e.ag.i]});
    const d=four.labels.map((v,i)=>v===r.labels[i]?null:(Math.floor(i/2)+1)+(i%2?'...':'.')+' '+v+' / '+r.labels[i]).filter(Boolean);L.say(d.length===0&&J(four.acc)===J(r.acc),'TC-RV68c '+r.name+': all '+four.labels.length+' moves have the same grade ('+d.length+' differ) and the accuracies are the same, '+r.acc.join(' and '),{d,acc:[four.acc,r.acc]});}
  const s=same(four.e,Q);L.say(s.bad.length===0,'TC-RV68d and they are the numbers the server\'s reviewer recorded for this game on another day ('+s.n+' positions, '+s.bad.length+' differ)',s.bad.slice(0,4));
  L.say(errs.length===0,'TC-RV68e zero app errors',errs.slice(0,3));
},'511-a-second-review-gives-the-same-grades');

async function slowPhone(){const SRC=process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),SP=require('../drive/slowphone');
  const asks=(p)=>p.engines.map(e=>{const g=e.got.findIndex(q=>/^go /.test(q[1]));return g<0?0:e.got.slice(g+1).filter(q=>q[1]==='isready').length;}).reduce((a,x)=>a+x,0);
  // one search on each of the two engines: how it ends, how long it took on the made-up clock, how often the engine was asked whether it lives, and the same search asked again
  const ana=async(o,act)=>{const p=SP.phone(SRC,o);await p.wait(p.f.ensureAna(1200));const q=p.f.sfEval1(HARD,2000,16,true);if(act)act(p);const x=await p.wait(q);return {...x,asks:asks(p),again:()=>p.wait(p.f.sfEval1(HARD,2000,16,true))};};
  const rev=async(o,act)=>{const p=SP.phone(SRC,o),s=p.slot(),q=p.f.sfEvalOn(s,HARD,2000,true,0);if(act)act(p);const x=await p.wait(q);return {...x,asks:asks(p),again:()=>p.wait(p.f.sfEvalOn(s,HARD,2000,true,0))};};
  const say=(x)=>x.done&&x.r?(x.r.ok?'finished, ':'LOST, ')+(x.r.cp/100).toFixed(1)+' at depth '+x.r.dp+', after '+x.secs+' s':'did not end',ans=(x)=>x.r&&J([x.r.ok,x.r.cp,x.r.mate,x.r.cp2,x.r.bestmove,x.r.dp,x.r.pv]);
  for(const [nm,fn] of [['a review engine',rev],['the analysis engine (a phone whose review engines do not start)',ana]]){
    const quick=await fn({slow:1}),slow=await fn({slow:6});
    L.say(quick.done&&quick.r&&quick.r.ok&&quick.r.dp===16&&quick.r.cp===250&&slow.done&&ans(slow)===ans(quick)&&slow.secs>60&&slow.asks>0,'TC-RV68f node '+nm+', six times slower: '+say(slow)+', the same answer as at full speed ('+say(quick)+'); it was asked '+slow.asks+' times whether it lives',{quick:quick.r,slow:slow.r});
    const dead=await fn({slow:6,pong:null});L.say(dead.done&&!!dead.r&&!dead.r.ok&&dead.secs>=20&&dead.secs<=40,'TC-RV68g node '+nm+' that answers nothing is given up: '+say(dead),dead.r);
    const lock=await fn({slow:6},(p)=>p.C.timeout(()=>p.C.sleep(60000),5000)),again=lock.done?await lock.again():{};
    L.say(lock.done&&!!lock.r&&!lock.r.ok&&again.done&&ans(again)===ans(quick),'TC-RV68h node '+nm+', the phone locked for a minute in the middle: '+say(lock)+'; asked again: '+say(again),{lock:lock.r,again:again.r});}
  // i. one position asked until an engine finishes it
  {const A=(v)=>({ok:true,cp:v}),NO={ok:false,cp:9},run=async(list,stopAt)=>{const log=[];let waits=0;if(typeof E.revAskOn!=='function')return {log:'no revAskOn'};
      const r=await E.revAskOn(list.map((x,i)=>async()=>{log.push(i);if(x==='threw')throw new Error('x');return x;}),()=>stopAt!=null&&log.length>=stopAt,async()=>{waits++;});return {cp:r&&r.cp,log:log.join(''),waits};};
    const one=await run([A(1),A(2),A(3)]),two=await run([null,A(2),A(3)]),three=await run([NO,'threw',A(3)]),none=await run([null,NO,null]),stop=await run([null,A(2)],1);
    L.say(J([one,two,three,none,stop])===J([{cp:1,log:'0',waits:0},{cp:2,log:'01',waits:1},{cp:3,log:'012',waits:2},{cp:null,log:'012',waits:2},{cp:null,log:'0',waits:1}]),
      'TC-RV68i node one position of the second look: the first finished answer stands; a lost one is asked again, then of the next engine; after three there is none; a stopped review asks no more',{one,two,three,none,stop});}
  // j. his game's second look with one answer missing, and asked again
  {const H=E.loadSANs(E.parsePGN(HIS.pgn)),n={evW:HIS.evW,ev2W:HIS.ev2W,bU:HIS.bU,aU:HIS.aU},X=E.revPairs(H,n,null),g0=(i)=>E.revGradePly(H,X,i,false,null),on=(ag)=>{const Y=E.revPairs(H,n,ag);return H.plies.map((p,i)=>E.revGradePly(H,Y,i,false,null).cls.label);};
    const said=(k)=>{const a=HIS.ag.p[k];return {ok:true,mate:null,cp:a[0],cp2:null,mate2:null,alt:null,bestmove:a[2],pv:a[4],dp:21};},run=(asked,miss)=>async(ps)=>{asked.push(...ps);return Object.fromEntries(ps.filter(p=>p!==miss).map(p=>[p,said(p)]));};
    const a1=[],a2=[],r1=await E.revLookAgain(H,X,g0,null,run(a1,84),16),r2=await E.revLookAgain(H,X,g0,r1.ag.p,run(a2,null),16),first=on(null),part=on(r1.ag),whole=on(r2.ag),want=on(HIS.ag);
    L.say(J(a1)==='[51,59,84]'&&J(r1.left)==='[84]'&&first[83]==='Mistake'&&part[83]==='Mistake'&&!!r1.ag.p[51]&&!!r1.ag.p[59]&&!r1.ag.p[84],'TC-RV68j node his game with the answer for the position after 42...Qg3+ missing: the look names it ('+J(r1.left)+') and the move keeps the first numbers\' grade, '+part[83],{asked:a1,left:r1.left});
    L.say(J(a2)==='[84]'&&J(r2.left)==='[]'&&GOOD.includes(whole[83])&&J(whole)===J(want),'TC-RV68j node asked again with what was kept, only that position is searched ('+J(a2)+'), and every grade is the whole look\'s: 42...Qg3+ '+whole[83],{asked:a2,left:r2.left});}
}

// k, l. his game on the bundle, from his list of games
async function lostSearch(){const pgn=HIS.pgn.replace('[Black "Kunal"]','[Black "Kunal2023"]'),H=E.loadSANs(E.parsePGN(pgn)),key=(i)=>E.toFEN(H.positions[i]).split(' ').slice(0,4).join(' '),id='cc:kunal2023';
  const g={src:'cc',acct:'kunal2023',white:'Opponent',black:'Kunal2023',wr:'win',tc:'blitz',date:1789754176000,pgn},gk=g.src+':'+g.date+':'+g.white+':'+g.black;
  const b=await L.launch({geo:'kunal761',name:'g511-lost',store:{ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_acctasked:{[id]:1},ct_accts:[id],ct_acctgames:{[id]:[g]},ct_gamestats:{[gk]:{bril:0,great:0,best:0,grt:0,inacc:0,mist:0,blun:0,src:'review',engine:'sf',dp:0,gv:99}}}});
  await b.page.addInitScript(lose,{mute:key(51),bare:key(84)});
  const read=()=>b.page.evaluate(()=>{const v=window.__ctReview,C=JSON.parse(localStorage.getItem('ct_evalcache')||'{}'),k=Object.keys(C),e=k.length?C[k[0]]:null,l=window.__lost;return {path:v&&v.engine&&v.engine.path,retried:v&&v.engine&&v.engine.retried,labels:v?v.analysis.map(a=>(a.cls&&a.cls.label)||null):[],entries:k.length,ag:e&&e.ag||null,lost:l&&{muted:l.muted,bared:l.bared,secs:l.secs,looks:l.looks}};});
  const openIt=async(ms)=>{await b.page.locator('[data-ct="game-row"] [data-ct="game-opp"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:ms});};
  let r1=null,r2=null;try{await b.open();await b.tile('Review');await b.settle(900);await openIt(600000);r1=await read();
    await b.page.evaluate(()=>{window.__lost.on=false;});await b.tapCt('rev-summary-back');await b.page.locator('[data-ct="game-row"]').first().waitFor({state:'visible',timeout:20000});await b.settle(700);await openIt(60000);
    await b.page.waitForFunction(()=>{try{const C=JSON.parse(localStorage.getItem('ct_evalcache')||'{}'),e=C[Object.keys(C)[0]];return !!(e&&e.ag&&!e.ag.left);}catch(e){return false;}},null,{timeout:240000}).catch(()=>{});
    /* the answer is in the store a moment before the review on the screen has its new grade: on a busy machine a second and a half was not enough, so the grade itself is waited for, and read whatever it is */
    await b.page.waitForFunction(()=>{const v=window.__ctReview,a=v&&v.analysis&&v.analysis[83];return !!(a&&a.cls&&a.cls.label&&a.cls.label!=='Mistake');},null,{timeout:45000}).catch(()=>{});await b.settle(1500);r2=await read();
  }catch(e){L.note('his game: '+String(e).slice(0,200));}
  const p1=r1&&r1.ag&&r1.ag.p||{},l1=(r1&&r1.lost)||{looks:[]},n1=(k)=>l1.looks.filter(x=>x[0]===1&&x[1]===key(k)).length;
  L.say(!!r1&&r1.path==='pool'&&r1.labels.length===H.plies.length&&l1.muted===1&&l1.secs>=19&&l1.bared>=1,'TC-RV68k PRECONDITION his game was reviewed on the review\'s engines ('+(r1&&r1.labels.length)+' moves) while the search of the position after 26.b3 went silent (given up after '+l1.secs+' s) and the one after 42...Qg3+ came back without a score',l1);
  L.say(!!r1&&n1(51)>=2&&Array.isArray(p1[51])&&Array.isArray(p1[59])&&r1.retried>=1,'TC-RV68k the silent search was asked again ('+n1(51)+' times in all) and its answer is kept with the review',{retried:r1&&r1.retried,p:Object.keys(p1)});
  L.say(!!r1&&!!r1.ag&&J(r1.ag.left)==='[84]'&&!p1[84]&&r1.labels[83]==='Mistake','TC-RV68k the one without a score is kept as owed ('+J(r1&&r1.ag&&r1.ag.left)+') and 42...Qg3+ has the first numbers\' grade, '+(r1&&r1.labels[83]),r1&&r1.ag);
  const l2=((r2&&r2.lost)||{looks:[]}).looks.filter(x=>x[0]===2).map(x=>x[1]);
  L.say(!!r2&&l2.length===1&&l2[0]===key(84),'TC-RV68l opened again, the review asks its engines for that position alone ('+l2.length+' search'+(l2.length===1?'':'es')+')',l2);
  L.say(!!r2&&!!r2.ag&&!r2.ag.left&&Array.isArray(r2.ag.p[84])&&GOOD.includes(r2.labels[83])&&r1&&r1.labels.every((v,i)=>v===r2.labels[i]||(i===83||i===84)),'TC-RV68l and the grade is the one another phone gives: 42...Qg3+ '+(r2&&r2.labels[83])+', 43.Qg2 '+(r2&&r2.labels[84])+'; no other move changed and nothing is owed any more',{ag:r2&&r2.ag&&r2.ag.i,left:r2&&r2.ag&&r2.ag.left});
  const er=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(er.length===0,'TC-RV68m zero app errors',er.slice(0,3));await b.close();}
