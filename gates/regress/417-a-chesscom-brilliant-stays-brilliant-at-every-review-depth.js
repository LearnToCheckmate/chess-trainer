'use strict';
// gates/regress/417-a-chesscom-brilliant-stays-brilliant-at-every-review-depth.js - BR10. TC-BR417a..TC-BR417h.
//
// WHY [batch 18, jobs/a-deeper-review-drops-a-chesscom-brilliant-2026-12-19; Kunal's answer on Desk question 250, option 1 (docs/run-answers-2
// v92), chosen on docs/run-questions build__1797783639411-q14]. His report (Sat 19 Dec 2026): chess.com grades 26...Qxa2 in one of his games
// Brilliant, our Quick review agreed, and after a deeper re-review it was gone. Rule A drew its 3.6754 line on each review level's own numbers,
// and a deeper search often finds a second winning move it likes slightly more; and the 220-centipawn cap dropped 33.Reg6+ (against bono2) at
// every deeper level, because the engine had a bigger win. THE RULE NOW (chess.jsx BRIL_CAP_WAIVE): rule A's line is asked of the QUICK
// (depth 16) numbers of the move, the level's own numbers must stay under 8.2096, and the cap is not asked when the mover is still 5 pawns or
// more ahead after the move. A deeper review takes the Quick numbers from the game's stored Quick review, else from the ones it kept (q16);
// with neither (saved before this build, its Quick review gone) it grades on its own numbers at 3.6754, as it did.
//
// HOW IT READS. No engine search and no network: every review here is opened from RECORDED engine numbers (gates/fixtures/417-brilliant-at-
// every-depth.json: the measuring harness's searches at depths 16, 18, 20, 22 of the position before and after each move), put in the
// review cache (ct_evalcache) under the game's own keys before the PGN is pasted into Review, so the BUNDLE UNDER TEST grades them. What is
// read is WHAT HE SEES: the grade chip on the move's own line in Review's moves view (rev-move-line; in the grade sheet where q19 C draws
// it there), after stepping to the move. The fixture's games are whole entries; a position the harness never searched carries a filler
// evaluation and its grade is never read.
//
// WHAT IT ASSERTS, at 375x761 (kunal761, ct_safe 51,31) at all four levels, and at 320x568 at Deep. Every checked line starts 'TC-BR417x <geo> '.
//   TC-BR417a PRECONDITION each review opened from the cache at the level asked (review.engine path 'cache', its level and depth), on the
//             move named (the line shows the move).
//   TC-BR417b 26...Qxa2 (his game as Black, from the position of his screenshots) reads Brilliant at Quick, Deep, Deeper and Deepest.
//   TC-BR417c 33.Reg6+ (Kunal2023 v bono2, chess.com 174087094684) reads Brilliant at all four.
//   TC-BR417d 19.Nf1 (v homfran), 18.Nf6+ (abdallah050195), 18.Rxe4 (v ZvhnHsJ) and 30.Rae1 (v mahmoudkamel77) - chess.com Brilliants rule A
//             dropped at one or more deeper levels - read Brilliant at all four.
//   TC-BR417e 38...Kb5 (v KyokaSuigetsu_0, chess.com Inaccuracy; one centipawn over the cap at Deep with the mover +5.66) is NOT Brilliant at
//             any level, and 24...Qc1+ (Brilliant before this build and after it) still is.
//   TC-BR417f THE KEPT NUMBERS: a Deep review with NO Quick review in the cache, carrying the Quick numbers it kept (q16), grades the same -
//             26...Qxa2 and 33.Reg6+ Brilliant, 38...Kb5 not.
//   TC-BR417g THE FALLBACK: a Deep review with no Quick review in the cache and no kept numbers grades on its own numbers at 3.6754 -
//             26...Qxa2 (4.62 given up at Deep) and 33.Reg6+ (5.36) are NOT Brilliant there, and 24...Qc1+ (0) is.
//   TC-BR417i WHERE THE QUICK NUMBERS CAME FROM, as the review reports it (review.engine.q16, gate.lossWinQ): the stored Quick review in the
//             levels blocks, the kept numbers in block f, none in block g, and none searched anywhere. THESE TWO HOOKS ARRIVE WITH THIS BUILD,
//             so on a tree before it every TC-BR417i line is red for the missing hook and says nothing about the defect (CLAUDE.md, #432);
//             the lines that are evidence of the rule are b to g, which read the grade off the screen.
//   TC-BR417h no review in this gate asked the engine for a review search ('go depth 16' or deeper posted to a Stockfish worker: none; the moves
//             view's own live reading of the board, 'go depth 12', grades nothing and is counted beside it) and zero app errors.
//
// CONTROLS. The pairs file gates/pairs/jobs/a-deeper-review-drops-a-chesscom-brilliant-2026-12-19.json and its breaks, and the records below.
// CONTROL-RECORD: PENDING
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','417-brilliant-at-every-depth.json'),'utf8'));
const LEVELS=[{n:'Quick',d:16},{n:'Deep',d:18},{n:'Deeper',d:20},{n:'Deepest',d:22}];
const LBL=[...L.GRADES,'Forced'];
// the review cache entry of game g at level lv, as importGame stores one; q: 'kept' adds the Quick numbers of each named move as a deeper review keeps them
const entryOf=(g,lv,q)=>{const d=g.depth[String(LEVELS[lv].d)],N=g.plies;const e={evW:d.evW,ev2W:d.ev2W,bU:d.bU,aU:new Array(N).fill(null),pvU:new Array(N+1).fill(null),thU:{},det:1,at:1766400000000};
  if(q==='kept'){const Q=g.depth['16'];e.q16={};for(const c of g.cands)e.q16[c.i]=[Q.evW[c.i],Q.evW[c.i+1],Q.bU[c.i]];}return e;};
const keyOf=(g,lv)=>lv>0?(g.key+'-d'+LEVELS[lv].d):g.key;
const cacheOf=(ids,lv,mode)=>{const o={};for(const g of FX.games){if(ids.indexOf(g.id)<0)continue;if(lv===0||mode==='quick')o[g.key]=entryOf(g,0);if(lv>0)o[keyOf(g,lv)]=entryOf(g,lv,mode==='kept'?'kept':null);}return o;};
function recordGo(){try{const RW=window.Worker;if(!RW||window.__ctGo)return;window.__ctGo=[];
  const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const pm=w.postMessage.bind(w);w.postMessage=function(m){try{const x=/^go depth (\d+)$/.exec(String(m));if(x)window.__ctGo.push(+x[1]);}catch(e){}return pm.apply(null,arguments);};return w;};
  W.prototype=RW.prototype;window.Worker=W;}catch(e){}}
const BADGE=(labels)=>{const row=document.querySelector('[data-ct="rev-move-line"]');if(!row)return {err:'no rev-move-line'};const line=(row.innerText||'').replace(/\s+/g,' ').trim();
  for(const s of row.querySelectorAll('span')){const t=(s.textContent||'').replace(/\s+/g,'').trim();if(!t)continue;
    for(const l of labels){if(t===l||(t.length>l.length&&t.length-l.length<=2&&t.slice(-l.length)===l))return {label:l,line};}}
  for(const s of row.querySelectorAll('span[aria-label]')){const a=s.getAttribute('aria-label');if(labels.indexOf(a)>=0&&s.getAttribute('title')===a)return {label:a,byName:true,line};}   /* at 320 the chip may keep its icon alone and name the grade in its aria-label and title (gate 186) */
  return {err:'no badge',line};};
const STATE=(i)=>{const rv=window.__ctReview;const a=rv&&rv.analysis&&rv.analysis[i];return {eng:rv&&rv.engine?{path:rv.engine.path,level:rv.engine.level,depth:rv.engine.depth,q16:rv.engine.q16||null}:null,plies:rv&&rv.plies?rv.plies.length:-1,
  san:rv&&rv.plies&&rv.plies[i]?rv.plies[i].san:null,gate:a&&a.gate?{ok:a.gate.ok,lossWin:a.gate.lossWin,lossWinQ:a.gate.lossWinQ,loss:a.gate.loss,cap:a.gate.cap,capWaived:a.gate.capWaived,evAfter:a.gate.evAfter}:null};};
const ONLY=(process.env.CT_G417_ONLY||'').split(',').filter(Boolean);   // run some blocks only: quick, deep, deeper, deepest, kept, none, small
const want=(n)=>!ONLY.length||ONLY.indexOf(n)>=0;

// one block: a launch with its cache, then each game's review opened and each named move read
async function block(geo,gn,lv,mode,ids,out){
  const store={ct_pool:'3',ct_bril_reset_v1:'1',ct_evalcache:cacheOf(ids,lv,mode)};
  const b=await L.launch(L.geoOpts({geo,name:'g417-'+gn+'-'+LEVELS[lv].n+'-'+mode,store}));await b.ctx.addInitScript(recordGo);await b.open();
  try{await b.tile('Review');await b.settle(900);
    for(const g of FX.games){if(ids.indexOf(g.id)<0)continue;
      let opened=false;try{await R.importPgn(b,g.pgn,60000);await R.startReview(b);opened=true;}catch(e){L.note(gn+' '+LEVELS[lv].n+' '+mode+' '+g.id+' did not open: '+String(e).slice(0,140));}
      for(const c of g.cands){let seen=null,st=null;
        if(opened){try{await R.goPly(b,c.i+1);await R.gradeSheet(b,true);await b.settle(500);seen=await b.page.evaluate(BADGE,LBL);st=await b.page.evaluate(STATE,c.i);}catch(e){L.note(gn+' '+c.name+': '+String(e).slice(0,140));}}
        out.push({g,c,lv,mode,seen,st,opened});}
      try{await R.gradeSheet(b,false);}catch(e){}
    }
    out.go=(out.go||[]).concat(await b.page.evaluate(()=>(window.__ctGo||[]).slice()));
    out.errs=(out.errs||[]).concat(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
  }finally{await b.close();}
}
const ALL=FX.games.map(g=>g.id);
const sanOnLine=(r)=>!!(r.seen&&r.seen.line&&r.seen.line.replace(/[^A-Za-z0-9+#=]/g,'').indexOf(r.c.san.replace(/[^A-Za-z0-9+#=]/g,''))>=0);
const tell=(r)=>'"'+(r.seen?(r.seen.label||r.seen.err):'not read')+'"'+(r.st&&r.st.gate?' (gave up '+r.st.gate.lossWin+' on its own numbers'+(r.st.gate.lossWinQ!=null?', '+r.st.gate.lossWinQ+' on the Quick ones':', no Quick numbers')+'; '+r.st.gate.loss+' centipawns against a cap of '+r.st.gate.cap+(r.st.gate.capWaived?', waived':'')+'; mover '+r.st.gate.evAfter+' after)':'');

L.run(async()=>{
  const BLOCKS=[['kunal761','kunal761',0,'quick',ALL,'quick'],['kunal761','kunal761',1,'quick',ALL,'deep'],['kunal761','kunal761',2,'quick',ALL,'deeper'],['kunal761','kunal761',3,'quick',ALL,'deepest'],
    ['kunal761','kunal761',1,'kept',['qxa2','174087094684','174331795882'],'kept'],['kunal761','kunal761',1,'none',['qxa2','174087094684'],'none'],
    ['se','320x568',1,'quick',['qxa2','174087094684','174331795882'],'small']];
  const rows=[];
  for(const [geo,gn,lv,mode,ids,tag] of BLOCKS){if(!want(tag))continue;const out=[];await block(geo,gn,lv,mode,ids,out);for(const r of out){r.gn=gn;r.tag=tag;rows.push(r);}rows.go=(rows.go||[]).concat(out.go||[]);rows.errs=(rows.errs||[]).concat(out.errs||[]);}
  L.say(rows.length>0,'TC-BR417a kunal761 PRECONDITION the gate read at least one move ('+rows.length+')',{n:rows.length});
  for(const r of rows){const gn=r.gn,LN=LEVELS[r.lv].n,where=r.mode==='quick'?(r.lv?'with the Quick review in the cache':'the Quick review itself'):r.mode==='kept'?'no Quick review in the cache, the Quick numbers kept with the review':'no Quick review in the cache and none kept';
    const e=r.st&&r.st.eng,q=e&&e.q16;
    L.say(r.opened&&!!e&&e.path==='cache'&&e.level===r.lv&&e.depth===LEVELS[r.lv].d&&r.st.plies===r.g.plies&&r.st.san===r.c.san&&sanOnLine(r),
      'TC-BR417a '+gn+' PRECONDITION '+LN+' ('+where+'), '+r.c.name+': the review opened from the cache at depth '+(e&&e.depth)+' (path '+(e&&e.path)+', level '+(e&&e.level)+') and the move line reads "'+(r.seen&&r.seen.line)+'"',{eng:e,seen:r.seen,plies:r.st&&r.st.plies});
    // TC-BR417i where the Quick numbers came from, as the review itself reports it (hooks this build adds; see the header)
    const lq=r.st&&r.st.gate?r.st.gate.lossWinQ:undefined;
    if(r.lv>0&&r.mode==='quick'&&r.c.want)L.say(!!q&&q.quick>=1&&q.kept===0&&q.searched===0&&q.none===0&&lq!=null,'TC-BR417i '+gn+' '+LN+' ('+where+'), '+r.c.name+': graded on Quick numbers ('+lq+' given up there) taken from the stored Quick review, none searched: '+JSON.stringify(q),{q,lq});
    if(r.mode==='kept'&&r.c.want)L.say(!!q&&q.quick===0&&q.kept>=1&&q.searched===0&&lq!=null,'TC-BR417i '+gn+' '+LN+' ('+where+'), '+r.c.name+': graded on the Quick numbers the review kept ('+lq+' given up there), none searched: '+JSON.stringify(q),{q,lq});
    if(r.mode==='none')L.say(!!q&&q.quick===0&&q.kept===0&&q.searched===0&&q.none>=1&&lq==null,'TC-BR417i '+gn+' '+LN+' ('+where+'), '+r.c.name+': no Quick numbers reached the grader ('+lq+'), and the review says so: '+JSON.stringify(q),{q,lq});
    const isB=!!(r.seen&&r.seen.label==='Brilliant'),read=!!(r.seen&&r.seen.label);
    const id=r.mode==='kept'?'TC-BR417f':r.mode==='none'?'TC-BR417g':r.c.name==='26...Qxa2'?'TC-BR417b':r.c.name==='33.Reg6+'?'TC-BR417c':(r.c.name==='38...Kb5'||r.c.name==='24...Qc1+')?'TC-BR417e':'TC-BR417d';
    if(r.mode==='none'){const exp=r.c.name==='24...Qc1+';
      L.say(read&&isB===exp,id+' '+gn+' THE FALLBACK '+LN+' ('+where+'): '+r.c.name+' reads '+tell(r)+' - '+(exp?'Brilliant, as before':'not Brilliant: rule A on the review\'s own numbers, as it showed before this build'),{seen:r.seen,gate:r.st&&r.st.gate});
    }else{
      L.say(read&&isB===r.c.want,id+' '+gn+' '+LN+' ('+where+'): '+r.c.name+' (chess.com '+r.c.cc+') reads '+tell(r)+' - '+(r.c.want?'Brilliant':'not Brilliant'),{seen:r.seen,gate:r.st&&r.st.gate});
    }
  }
  const go=rows.go||[],errs=rows.errs||[];
  /* a review searches at 16 (Quick) or deeper; the moves view's own live reading of the position on the board is a 'go depth 12' and decides no grade */
  const rev=go.filter(d=>d>=16);
  L.say(rev.length===0,'TC-BR417h kunal761 no review search was asked of the engine in this gate ("go depth 16" or deeper posted to a Stockfish worker: '+rev.length+(rev.length?' at depths '+[...new Set(rev)].join(','):'')+'; the board\'s own live readings, which grade nothing: '+(go.length-rev.length)+(go.length-rev.length?' at depth '+[...new Set(go.filter(d=>d<16))].join(','):'')+')',{go:go.slice(0,20)});
  L.say(errs.length===0,'TC-BR417h kunal761 zero app errors ('+errs.length+')',errs.slice(0,5));
});
