'use strict';
// gates/regress/417-a-chesscom-brilliant-stays-brilliant-at-every-review-depth.js - BR10. TC-BR417a..TC-BR417j.
//
// WHY [batch 18, jobs/a-deeper-review-drops-a-chesscom-brilliant-2026-12-19; Kunal's answer on Desk question 250, option 1 (docs/run-answers-2
// v92), chosen on docs/run-questions build__1797783639411-q14]. His report (Sat 19 Dec 2026): chess.com grades 26...Qxa2 in one of his games
// Brilliant, our Quick review agreed, and after a deeper re-review it was gone. Rule A drew its 3.6754 line on each review level's own numbers,
// and a deeper search often finds a second winning move it likes slightly more. THE RULE NOW (chess.jsx BRIL_CAP_WAIVE): rule A's line is asked
// of the QUICK (depth 16) numbers of the move, the level's own numbers must stay under 8.2096, and the centipawn cap is not asked when the mover
// is still 5 pawns or more ahead after the move. A deeper review takes the Quick numbers from the game's stored Quick review, else from the ones
// it kept (q16, which a deeper review searches when it has no Quick review to read); with neither (saved before this build, its Quick review
// gone) it grades on its own numbers at 3.6754, as it did.
//
// HOW IT READS. No review search and no network: every review here is opened from RECORDED engine numbers (gates/fixtures/417-brilliant-at-
// every-depth.json), put in the review cache (ct_evalcache) under the game's own keys before the PGN is pasted into Review, so the BUNDLE UNDER
// TEST grades them. What is read is WHAT HE SEES: the grade chip on the move's own line in Review's moves view (rev-move-line; in the grade
// sheet where q19 C draws it there), after stepping to the move.
// THE NUMBERS ARE THE APP'S OWN: searched as a real review searches them, at depths 16, 18, 20 and 22 - Hash 64, the table cleared at each
// group of four positions, each position reached through its group, the review's second look at a move that allows a mate (the fixture's
// `what` gives the recipe; gate 356 TC-R555sr2 holds that search equal to the app's recorded reviews). They are NOT the measuring harness's
// numbers (each position alone from a cleared table, Hash 16) that the question's table was counted on, and they differ where it matters:
// on the app's numbers 19.Nf1 gives up 5.15 at Quick and is not Brilliant at any level, and rule A as it stood already kept 33.Reg6+, 18.Nf6+,
// 18.Rxe4 and 30.Rae1 at every level - the harness's drops of those do not reproduce. The moves of this set the app's own numbers show the
// rule change on are 26...Qxa2 at Deep where it sits in his own game (his report) and 20.Bxa6 at Deep. A position the search did not visit
// carries a filler evaluation and its grade is never read.
//
// WHAT IT ASSERTS, at 375x761 (kunal761, ct_safe 51,31) at all four levels, and at 320x568 at Deep (the waiver there at Deepest). Every checked
// line starts 'TC-BR417x <geo> '.
// The pins are in the fixture beside the numbers (cands[].brilliant, noQuick) and are restated here; each was read off the rule by hand.
//   TC-BR417a PRECONDITION each review opened from the cache at the level asked (review.engine path 'cache', its level and depth), on the
//             move named (the line shows the move).
//   TC-BR417b 26...Qxa2 (his game as Black, from the position of his screenshots) reads Brilliant at Quick, Deep, Deeper and Deepest, in two
//             entries. HIS CASE is the first: the move where it sits in his own game - the set-up game from the position after 24...Qc1+,
//             whose table groups are his game's own (48-51 and 52-53), so its numbers are the ones his phone's review holds: 0 given up at
//             Quick, 4.62 on the Deep numbers (over rule A's line: his report, and THE LINE THE TREE BEFORE REDDENS), 2.2 at Deeper, 0 at Deepest.
//             IT RESTS ON ONE ASSUMPTION: his game began from the normal start position, so 24...Qc1+ is ply 47 (the game is not in the repo).
//             The second, labelled in every line as NOT his game's grouping, is the six-ply entry from before 24...Qc1+: kept because it shows
//             what a different table grouping does to the same move (0, 2.88, 0 and 0 given up; rule A as it stood kept it at every level).
//   TC-BR417c 33.Reg6+ (his game g9; the games go by number, claude/agents/brilliant/br11/ids.js) reads Brilliant at all four (it costs nothing on the app's numbers: the
//             deeper levels read it as a mate).
//   TC-BR417d the other chess.com Brilliants read Brilliant at all four: 20.Bxa6 (g42: 1.87 given up at Quick; 3.97 on the Deep
//             numbers, over rule A's line there, so the tree before reddens this line too), 18.Nf6+ (his opponent's, g24), 18.Rxe4 (g30)
//             and 30.Rae1 (g6).
//   TC-BR417e PINNED NOT BRILLIANT: 19.Nf1 (g26), which chess.com calls Brilliant - the app's own Quick numbers put it at 5.15 given up
//             against 3.6754, so it is not Brilliant at Quick, and so at no level (at Deepest its own numbers read 3.12, where rule A as it
//             stood called it Brilliant: the one place in this set the new rule takes a label away; pinned so a later change shows). And
//             38...Kb5 (his opponent's, g12, chess.com Inaccuracy; 6.55 given up at Quick; 220, 249, 223 and 218 centipawns against the cap of
//             220 with the mover +5.27 to +6.41 after, so the waiver alone would let it through) is NOT Brilliant at any level. 24...Qc1+
//             (RE-PINNED BR14, batch 18, his Desk 262 of Wed 23 Dec 2026: a queen for a rook and a new queen is a trade offered, not a gift; it was
//             Brilliant before BR10 and after it) reads GREAT at all four, which is Chess.com's own grade of it.
//   TC-BR417f THE KEPT NUMBERS: a Deep review with NO Quick review in the cache, carrying the Quick numbers it kept (q16), grades the same -
//             26...Qxa2 (both entries), 20.Bxa6 and 33.Reg6+ Brilliant, 38...Kb5 not, 24...Qc1+ Great (BR14).
//   TC-BR417g THE FALLBACK: a Deep review with no Quick review in the cache and no kept numbers grades on its own numbers at 3.6754 -
//             26...Qxa2 where it sits in his own game (4.62 there) and 20.Bxa6 (3.97) are NOT Brilliant, as they showed before this build;
//             26...Qxa2 in the six-ply entry (2.88) and 33.Reg6+ (0) are; 24...Qc1+ reads Great there too (BR14: the test is read off the board).
//   TC-BR417i WHERE THE QUICK NUMBERS CAME FROM, as the review reports it (review.engine.q16, gate.lossWinQ): the stored Quick review in the
//             levels blocks - and the deeper review's own cache entry now keeps them (ct_evalcache q16, equal to the Quick review's before,
//             after and best move) - the kept numbers in block f, none in block g, and none searched anywhere. THESE HOOKS ARRIVE WITH THIS
//             BUILD, so on a tree before it every TC-BR417i line is red for the missing hook and says nothing about the defect (CLAUDE.md,
//             #432); the lines that are evidence of the rule are b to g and j, which read the grade off the screen.
//   TC-BR417j THE CAP'S WAIVER. The app's own numbers of these games hold no move the waiver decides, so this block alone grades the
//             MEASURING HARNESS's numbers of 33.Reg6+ (the fixture's `harness` part: the numbers the waiver was chosen on, not what a review
//             of the game stores): 960 centipawns behind 33.Re3 at Deep with White +7.71 after, 1500 at Deepest with +11.27 - Brilliant at
//             both with the cap waived (the line reads capWaived and a loss at or over the cap, so it cannot pass on a move the cap never met).
//   TC-BR417h no review in this gate asked the engine for a review search ('go depth 16' or deeper posted to a Stockfish worker: none; the moves
//             view's own live reading of the board, 'go depth 12', grades nothing and is counted beside it) and zero app errors.
//
// CONTROLS. The pairs file gates/pairs/jobs/a-deeper-review-drops-a-chesscom-brilliant-2026-12-19.json and its breaks, and the records below.
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no review search runs on it (TC-BR417h): each review is opened from recorded numbers. The board's own short reading, which decides no grade, is on the pooled path. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: 13f79735 2026-12-23 total=166 red=50 scope=trial:02e884af2c51 how=BR10 (batch 18, B4): THE TREE BEFORE (356f686c's chess.jsx: rule A's line on each level's own numbers, the cap always asked) - ten lines red for the rule itself: TC-BR417b 26...Qxa2 where it sits in his own game reads Good at Deep (4.62 given up; at 375x761 and at 320x568), which is his report; TC-BR417d 20.Bxa6 at Deep reads Good (both sizes); TC-BR417f both of those read Good from the kept numbers; TC-BR417e 19.Nf1 at Deepest reads Brilliant (3.12 on its own numbers; pinned not Brilliant); TC-BR417j 33.Reg6+ on the harness's numbers reads Good at Deep and Excellent at Deepest (both sizes). And all 40 TC-BR417i lines are red for hooks that tree does not have, which is not evidence (see TC-BR417i above). The build's own bundle 745c24adc154 reads 166 pass, 0 fail
// CONTROL-RECORD: e2a3fde4 2026-12-23 total=166 red=42 scope=trial:429209ca7567 how=BR10 (batch 18, B4), from the grading machine (gates/pairs/jobs/a-deeper-review-drops-a-chesscom-brilliant-2026-12-19.json, CHECKED at base e2a3fde4): break the-line-is-asked-of-the-levels-own-numbers, the grader ignores the Quick numbers - 375x761 35 FAIL, 320x568 7 FAIL: TC-BR417b 26...Qxa2 where it sits in his own game reads Good at Deep (both sizes), TC-BR417d 20.Bxa6 the same, TC-BR417f both from the kept numbers, TC-BR417e 19.Nf1 Brilliant at Deepest, TC-BR417j 33.Reg6+ on the harness's numbers Good at Deep, and the 34 TC-BR417i lines (no Quick numbers reach the grader); real 375x761 146/146, 320x568 19/19 on bundle b96e9092ad3a
// CONTROL-RECORD: e2a3fde4 2026-12-23 total=166 red=3 scope=trial:52a427c7aa51 how=BR10 (batch 18, B4), from the grading machine (the same job): break the-cap-is-never-waived - the three TC-BR417j lines red, 33.Reg6+ on the harness's numbers reads Good at Deep and Excellent at Deepest at 375x761 and Excellent at Deepest at 320x568; nothing else moves, which is the header's point that the app's own numbers of these games hold no move the waiver decides
// CONTROL-RECORD: e2a3fde4 2026-12-23 total=166 red=13 scope=trial:055531a38353 how=BR10 (batch 18, B4), from the grading machine (the same job): break the-line-is-8-21-everywhere (option D, no Quick anchor) - 375x761 12 FAIL, 320x568 1 FAIL: TC-BR417e 19.Nf1 and 38...Kb5 read Brilliant at all four levels (and 38...Kb5 at 320x568), TC-BR417f 38...Kb5 Brilliant from the kept numbers, TC-BR417g the fallback's three pinned not-Brilliant moves read Brilliant (26...Qxa2 where it sits in his own game, 20.Bxa6, 38...Kb5)
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','417-brilliant-at-every-depth.json'),'utf8'));
const LEVELS=[{n:'Quick',d:16},{n:'Deep',d:18},{n:'Deeper',d:20},{n:'Deepest',d:22}];
const LBL=[...L.GRADES,'Forced'];
// the review cache entry of game g at level lv, as importGame stores one; q: 'kept' adds the Quick numbers of each named move as a deeper review keeps them
const entryOf=(g,lv,q)=>{const d=g.depth[String(LEVELS[lv].d)],N=g.plies;const e={evW:d.evW,ev2W:d.ev2W,bU:d.bU,aU:new Array(N).fill(null),pvU:new Array(N+1).fill(null),thU:{},det:1,at:1766400000000,ag:{i:[],p:{}} /* batch 18 RV73 part 2: as importGame stores one now, with its second look (here one that kept no answer) - an entry without it would be looked at behind the open review, with the engine, which TC-BR417h holds this gate free of */};
  if(q==='kept'){const Q=g.depth['16'];e.q16={};for(const c of g.cands)e.q16[c.i]=[Q.evW[c.i],Q.evW[c.i+1],Q.bU[c.i]];}return e;};
const keyOf=(g,lv)=>lv>0?(g.key+'-d'+LEVELS[lv].d):g.key;
const cacheOf=(ids,lv,mode,set)=>{const o={};for(const g of set){if(ids.indexOf(g.id)<0)continue;if(lv===0||mode==='quick')o[g.key]=entryOf(g,0);if(lv>0)o[keyOf(g,lv)]=entryOf(g,lv,mode==='kept'?'kept':null);}return o;};
function recordGo(){try{const RW=window.Worker;if(!RW||window.__ctGo)return;window.__ctGo=[];
  const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const pm=w.postMessage.bind(w);w.postMessage=function(m){try{const x=/^go depth (\d+)\b/.exec(String(m));if(x)window.__ctGo.push(+x[1]);}catch(e){}return pm.apply(null,arguments);};return w;};
  W.prototype=RW.prototype;window.Worker=W;}catch(e){}}
// THE EAR IS TRIED FIRST [#557 B36, 24 Dec 2026]: "no review search was asked" passed as well with an ear that hears nothing, and it could not hear the second look (RV52), whose command ends in a
// bound ('go depth 21 nodes 3000000'). In every page, before the app has asked anything, a worker of the engine's file is given the two commands a review sends and taken away again, and the ear has
// to have heard both; and over the whole gate it has to have heard the app itself, whose board asks for a reading of its own wherever it stands
const TRY=(b)=>b.page.evaluate(()=>{const g=window.__ctGo;if(!Array.isArray(g))return null;const n=g.length;let w=null;try{w=new window.Worker('./stockfish-18-lite-single.js');w.postMessage('go depth 16');w.postMessage('go depth 21 nodes 3000000');}catch(e){}const got=g.splice(n);if(w)w.terminate();return got.join();});
const BADGE=(labels)=>{const row=document.querySelector('[data-ct="rev-move-line"]');if(!row)return {err:'no rev-move-line'};const line=(row.innerText||'').replace(/\s+/g,' ').trim();
  for(const s of row.querySelectorAll('span')){const t=(s.textContent||'').replace(/\s+/g,'').trim();if(!t)continue;
    for(const l of labels){if(t===l||(t.length>l.length&&t.length-l.length<=2&&t.slice(-l.length)===l))return {label:l,line};}}
  for(const s of row.querySelectorAll('span[aria-label]')){const a=s.getAttribute('aria-label');if(labels.indexOf(a)>=0&&s.getAttribute('title')===a)return {label:a,byName:true,line};}   /* at 320 the chip may keep its icon alone and name the grade in its aria-label and title (gate 186) */
  return {err:'no badge',line};};
const STATE=([i,key])=>{const rv=window.__ctReview;const a=rv&&rv.analysis&&rv.analysis[i];let ek=null;try{const e=(JSON.parse(localStorage.getItem('ct_evalcache')||'{}')||{})[key];ek=(e&&e.q16&&e.q16[i])||null;}catch(e){ek=null;}return {ek,eng:rv&&rv.engine?{path:rv.engine.path,level:rv.engine.level,depth:rv.engine.depth,q16:rv.engine.q16||null}:null,plies:rv&&rv.plies?rv.plies.length:-1,
  san:rv&&rv.plies&&rv.plies[i]?rv.plies[i].san:null,gate:a&&a.gate?{ok:a.gate.ok,lossWin:a.gate.lossWin,lossWinQ:a.gate.lossWinQ,loss:a.gate.loss,cap:a.gate.cap,capWaived:a.gate.capWaived,evAfter:a.gate.evAfter}:null};};
const ONLY=(process.env.CT_G417_ONLY||'').split(',').filter(Boolean);   // run some blocks only: quick, deep, deeper, deepest, kept, none, small
const want=(n)=>!ONLY.length||ONLY.indexOf(n)>=0;

// one block: a launch with its cache, then each game's review opened and each named move read
async function block(geo,gn,lv,mode,ids,out,set){
  const store={ct_pool:'3',ct_bril_reset_v1:'1',ct_evalcache:cacheOf(ids,lv,mode,set)};
  const b=await L.launch(L.geoOpts({geo,name:'g417-'+gn+'-'+LEVELS[lv].n+'-'+mode,store}));await b.ctx.addInitScript(recordGo);await b.open();(out.ears=out.ears||[]).push(await TRY(b));
  try{await b.tile('Review');await b.settle(900);
    for(const g of set){if(ids.indexOf(g.id)<0)continue;
      let opened=false;try{await R.importPgn(b,g.pgn,60000);await R.startReview(b);opened=true;}catch(e){L.note(gn+' '+LEVELS[lv].n+' '+mode+' '+g.id+' did not open: '+String(e).slice(0,140));}
      for(const c of g.cands){let seen=null,st=null;
        if(opened){try{await R.goPly(b,c.i+1);await R.gradeSheet(b,true);await b.settle(500);seen=await b.page.evaluate(BADGE,LBL);st=await b.page.evaluate(STATE,[c.i,keyOf(g,lv)]);}catch(e){L.note(gn+' '+c.name+': '+String(e).slice(0,140));}}
        out.push({g,c,lv,mode,seen,st,opened});}
      try{await R.gradeSheet(b,false);}catch(e){}
    }
    out.go=(out.go||[]).concat(await b.page.evaluate(()=>(window.__ctGo||[]).slice()));
    out.errs=(out.errs||[]).concat(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
  }finally{await b.close();}
}
const ALL=FX.games.map(g=>g.id);
const nm=(c)=>c.name+(c.at?' ['+c.at+']':'');   // 26...Qxa2 is in the fixture twice: each line says which entry it reads
const sanOnLine=(r)=>!!(r.seen&&r.seen.line&&r.seen.line.replace(/[^A-Za-z0-9+#=]/g,'').indexOf(r.c.san.replace(/[^A-Za-z0-9+#=]/g,''))>=0);
const tell=(r)=>'"'+(r.seen?(r.seen.label||r.seen.err):'not read')+'"'+(r.st&&r.st.gate?' (gave up '+r.st.gate.lossWin+' on its own numbers'+(r.st.gate.lossWinQ!=null?', '+r.st.gate.lossWinQ+' on the Quick ones':', no Quick numbers')+'; '+r.st.gate.loss+' centipawns against a cap of '+r.st.gate.cap+(r.st.gate.capWaived?', waived':'')+'; mover '+r.st.gate.evAfter+' after)':'');
/* THE PINS. What each move reads on the app's own numbers is pinned in the fixture beside the numbers themselves (cands[].brilliant: Quick, Deep,
   Deeper, Deepest with the Quick review to read; cands[].noQuick: the same levels with no Quick numbers) and restated in this file's header, move
   by move. A pin is the rule read off the recorded numbers by hand (each line prints its inputs); the controls show each line can fail. */
const FEW=['qxa2real','qxa2','g9','g42','g12'];
const HW=FX.harness.games.map(g=>g.id);   // the cap's waiver: 33.Reg6+ on the measuring harness's numbers (see the fixture's harness.what)

L.run(async()=>{
  const BLOCKS=[['kunal761','kunal761',0,'quick',ALL,'quick'],['kunal761','kunal761',1,'quick',ALL,'deep'],['kunal761','kunal761',2,'quick',ALL,'deeper'],['kunal761','kunal761',3,'quick',ALL,'deepest'],
    ['kunal761','kunal761',1,'kept',FEW,'kept'],['kunal761','kunal761',1,'none',FEW,'none'],
    ['kunal761','kunal761',1,'quick',HW,'waiver',FX.harness.games],['kunal761','kunal761',3,'quick',HW,'waiver',FX.harness.games],
    ['se','320x568',1,'quick',FEW,'small'],['se','320x568',3,'quick',HW,'small',FX.harness.games]];
  /* EACH BLOCK'S LINES ARE PRINTED WHEN THE BLOCK ENDS, NOT ALL AT THE END. This gate prints about 75 KB; printed in one burst just before
     the harness's process.exit it lost its tail whenever its output was a pipe (the pairs machine reads a gate through one): a try that
     failed 34 lines came back cut at 64.9 KB, mid-line, with no 320x568 line and no GATE line (pairs run of 07:51Z 23 Dec 2026, the first
     break). A block is 5 to 15 KB, and the last write is awaited before the harness ends the run. */
  const rows=[];
  const tellRows=(rs)=>{
  for(const r of rs){const gn=r.gn,LN=LEVELS[r.lv].n,where=r.mode==='quick'?(r.lv?'with the Quick review in the cache':'the Quick review itself'):r.mode==='kept'?'no Quick review in the cache, the Quick numbers kept with the review':'no Quick review in the cache and none kept';
    const e=r.st&&r.st.eng,q=e&&e.q16;
    L.say(r.opened&&!!e&&e.path==='cache'&&e.level===r.lv&&e.depth===LEVELS[r.lv].d&&r.st.plies===r.g.plies&&r.st.san===r.c.san&&sanOnLine(r),
      'TC-BR417a '+gn+' PRECONDITION '+LN+' ('+where+'), '+nm(r.c)+': the review opened from the cache at depth '+(e&&e.depth)+' (path '+(e&&e.path)+', level '+(e&&e.level)+') and the move line reads "'+(r.seen&&r.seen.line)+'"',{eng:e,seen:r.seen,plies:r.st&&r.st.plies});
    const exp=r.mode==='none'?!!r.c.noQuick[r.lv]:!!r.c.brilliant[r.lv];
    // TC-BR417i where the Quick numbers came from, as the review itself reports it (hooks this build adds; see the header)
    const lq=r.st&&r.st.gate?r.st.gate.lossWinQ:undefined;
    const Q16=r.g.depth['16'],qt=[Q16.evW[r.c.i],Q16.evW[r.c.i+1],Q16.bU[r.c.i]];
    if(r.lv>0&&r.mode==='quick'&&exp&&!r.h)L.say(!!q&&q.quick>=1&&q.kept===0&&q.searched===0&&q.none===0&&lq!=null&&JSON.stringify(r.st.ek)===JSON.stringify(qt),'TC-BR417i '+gn+' '+LN+' ('+where+'), '+nm(r.c)+': graded on Quick numbers ('+lq+' given up there) taken from the stored Quick review, none searched ('+JSON.stringify(q)+'), and now kept with the '+LN+' review itself: '+JSON.stringify(r.st.ek)+' (the Quick review\'s '+JSON.stringify(qt)+')',{q,lq,ek:r.st.ek});
    if(r.mode==='kept'&&exp)L.say(!!q&&q.quick===0&&q.kept>=1&&q.searched===0&&lq!=null,'TC-BR417i '+gn+' '+LN+' ('+where+'), '+nm(r.c)+': graded on the Quick numbers the review kept ('+lq+' given up there), none searched: '+JSON.stringify(q),{q,lq});
    if(r.mode==='none')L.say(!!q&&q.quick===0&&q.kept===0&&q.searched===0&&q.none>=1&&lq==null,'TC-BR417i '+gn+' '+LN+' ('+where+'), '+nm(r.c)+': no Quick numbers reached the grader ('+lq+'), and the review says so: '+JSON.stringify(q),{q,lq});
    const isB=!!(r.seen&&r.seen.label==='Brilliant'),read=!!(r.seen&&r.seen.label);
    const never=!r.c.brilliant.some(Boolean);
    const id=r.h?'TC-BR417j':r.mode==='kept'?'TC-BR417f':r.mode==='none'?'TC-BR417g':r.c.name==='26...Qxa2'?'TC-BR417b':r.c.name==='33.Reg6+'?'TC-BR417c':(never||r.c.cc!=='Brilliant')?'TC-BR417e':'TC-BR417d';
    L.say(read&&isB===exp&&(!r.c.reads||r.seen.label===r.c.reads)&&(!r.h||(!!r.st&&!!r.st.gate&&r.st.gate.capWaived===true&&r.st.gate.loss>=r.st.gate.cap)),id+' '+gn+' '+(r.h?'THE CAP\'S WAIVER, on the measuring harness\'s numbers of this move (not a review\'s own): ':'')+(r.mode==='none'?'THE FALLBACK ':'')+LN+' ('+where+'): '+nm(r.c)+' (chess.com '+r.c.cc+') reads '+tell(r)+' - pinned '+(r.c.reads||(exp?'Brilliant':'not Brilliant'))+(never&&r.c.cc==='Brilliant'?' (chess.com calls it Brilliant; the app\'s own Quick numbers put it over the 3.6754 line)':''),{seen:r.seen,gate:r.st&&r.st.gate});
  }};
  for(const [geo,gn,lv,mode,ids,tag,set] of BLOCKS){if(!want(tag))continue;const out=[];await block(geo,gn,lv,mode,ids,out,set||FX.games);for(const r of out){r.gn=gn;r.tag=tag;r.h=!!set;rows.push(r);}rows.go=(rows.go||[]).concat(out.go||[]);rows.ears=(rows.ears||[]).concat(out.ears||[]);rows.errs=(rows.errs||[]).concat(out.errs||[]);
    tellRows(out);await new Promise(res=>process.stdout.write('',res));}
  L.say(rows.length>0,'TC-BR417a kunal761 PRECONDITION the gate read at least one move ('+rows.length+')',{n:rows.length});
  const go=rows.go||[],errs=rows.errs||[];
  /* a review searches at 16 (Quick) or deeper; the moves view's own live reading of the position on the board is a 'go depth 12' and decides no grade */
  const rev=go.filter(d=>d>=16),ears=rows.ears||[],deaf=ears.filter(x=>x!=='16,21').length;
  L.say(ears.length>0&&deaf===0&&go.length>0,'TC-BR417h kunal761 DENOMINATOR the ear on the engine hears: in each of the '+ears.length+' pages it heard a review\'s search and a second look\'s given on purpose ('+deaf+' did not), and it heard the app ask '+go.length+' times',{ears,go:go.length});
  L.say(rev.length===0,'TC-BR417h kunal761 no review search was asked of the engine in this gate ("go depth 16" or deeper, with a bound or without, posted to a Stockfish worker: '+rev.length+(rev.length?' at depths '+[...new Set(rev)].join(','):'')+'; the board\'s own live readings, which grade nothing: '+(go.length-rev.length)+(go.length-rev.length?' at depth '+[...new Set(go.filter(d=>d<16))].join(','):'')+')',{go:go.slice(0,20)});
  L.say(errs.length===0,'TC-BR417h kunal761 zero app errors ('+errs.length+')',errs.slice(0,5));
  await new Promise(res=>process.stdout.write('',res));   // the last lines reach the pipe before the harness exits
});
