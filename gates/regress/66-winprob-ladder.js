// gates/regress/66-winprob-ladder.js - #440. TC-R40 / US-R03 (the grading ladder; #440 wrote a Review story id this repo's
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: 375x730 only (kunal730, where #440 wrote it): what it asserts is the win-probability grading ladder, which the screen size does not change. Block H (batch 17 B6, QA40) runs at his geometry, kunal761 (R19).
// USER-STORIES.md never defined - re-pointed at #549 item (69) to the story TC-R40's register row already names).
//
// WHAT THIS GUARDS. Kunal, 2026-09-23, on a game between 2000-strength players: "you're saying they
// committed like a bunch of blunders, especially at the end." classify() saw only the centipawn loss, so
// one identical 350cp slip was a Blunder at eval 0 - a 28.4-point drop in winning chances, genuinely a
// blunder - and STILL a Blunder at -1000, where the same slip costs 1.77 points and scores 92.4% move
// accuracy. #440 re-keys the ladder to the Lichess-published win-percentage drop. Desk
// q-classify-on-winprob, answered 2026-09-28 "labels-and-accuracy".
//
// WHY BLOCK A READS THE BUNDLE RATHER THAN THE SOURCE. The five cut-offs are numeric constants, so the
// only honest place to assert them is the artefact that ships. It also dodges the #432 trap - "an
// assertion keyed to a hook your own build adds cannot be controlled" - because nothing here is keyed to
// anything #440 introduced into the DOM: block B locates every number by the words already on screen.
//
// [R18, #545 item (81); jobs/gate-66-block-a-is-27-assertions-that-cannot-fail-2026-09-30] BLOCK A IS A PROVENANCE
// CHECK PLUS A UNIT TEST OF THIS GATE'S OWN ARITHMETIC, NOT A TEST OF THE BUNDLE'S BEHAVIOUR, and the heading below
// is withdrawn as a behaviour claim. Block A reads five numbers out of the bundle with a regex and then does all
// its arithmetic with the GATE'S OWN winPct, drop and lab; no line of the bundle's classify runs. Antagonist A of
// #441 proved it: a bundle feeding RAW centipawn loss into the ladder, with the band table intact (867ef4cb8e60),
// scored A0..A27 all green. So A1..A5 are labelled PROVENANCE (the shipped bundle carries these constants, which is
// real and worth keeping), A6..A27 are labelled GATE-ARITHMETIC (A6..A10 are notes since QA41, below), and the four TC-R40 inputs with no constraint
// (clause 'unconstrained') are now notes, not PASS lines. What executes the bundle's ladder is block B (rendered
// counts and accuracy on PGN_OPERA) and block E (#545 item (56): the Mistake and Inaccuracy rungs, rendered). A
// rendered test for every band boundary is the job's option (1) and is block F since #549 item (62).
// [batch 17 B6, QA41; jobs/gate-66-a6-to-a10-repeat-a1-to-a5-and-cannot-fail-alone-2026-12-15] A6..A10 ARE NOTES, NOT PASS LINES. Each inverted
// one shipped constant with this gate's own winPct and compared it to the old centipawn cut-off within 0.01cp. Given A1..A5 (the constants
// are exactly the five WANT values, to 1e-9) and the gate's own arithmetic, they hold by construction: no bundle can make A1..A5 green and
// A6..A10 red, and the one error they were meant for (a band off by 1e-4cp) is below their tolerance and is caught by A27 instead. So they
// add no assertion. They still print the inverted cut-offs as notes, and say so if one is ever more than 0.01cp out.
// WHY BLOCK A CANNOT PASS VACUOUSLY [as an EXTRACTION, which is all it now claims]. A0 asserts every extraction FOUND something before any assertion
// uses it. That is the E1b discipline from gate 65: a regex that cannot match reports a defect that is
// not there, and here it would instead report a ladder that is not there. Measured while writing this:
// esbuild minifies 0.00368208 to `.00368208`, so a pattern anchored on the leading zero matches NOTHING
// and every assertion built on it would have been a vacuous true.
//
// THE NEGATIVE CONTROL IS THE SHIPPED BUNDLE, WHICH COSTS NOTHING AND IS THE ACTUAL BROKEN BUILD:
//   CT_APP=<#439 app.js> node gates/regress/66-winprob-ladder.js
// Measured on #439 (md5 0099cb784ca0) at 375x730 on PGN_OPERA, against #440:
//   Black accuracy 62.4% -> 88.9%   Black Blunder 1 -> 1   Black Mistake 1 -> 0   Black Inaccuracy 1 -> 2
// THE INACCURACY FIGURE READ 3 UNTIL #491 AND IS CORRECTED HERE [R18, antagonist A]. The two halves of the
// #491 edit are the same move counted twice: the ladder moved 15...Nxd7 OUT of Inaccuracy and INTO Blunder,
// so Blunder goes 1 -> 1 only because #439 also charged it, while Inaccuracy must fall 3 -> 2. The run
// edited the Blunder cell and left the Inaccuracy cell, which the measured vector below contradicts.
//   White: all ten grade rows IDENTICAL (1,6,5,1,1,3,0,0,0,0), accuracy 98% -> 97.6%
// So B2, B3 and B7 go RED on #439 and every block-A input goes red there too (no bands to find).
// B1 IS NO LONGER IN THAT LIST, and the correction is deliberate [R18, #491]. #439 charged Black one
// Blunder and so does #491, for different reasons, so B1 is green on both and is NOT a discriminator any
// more. Block C carries the discrimination instead, and it is red on #439 (no mate rule at all) and red
// on the #442-#447 pile (an unconditional floor, no rungs). Measured at #491: Black grade vector on the
// shipped bundle is [0,0,7,3,1,2,2,0,0,1] over
// [Brilliant,Great,Best,Excellent,Good,Book,Inaccuracy,Miss,Mistake,Blunder], totalling 16.
// Black is being MATED in that game, so his closing moves are played in a dead-lost position: that is
// precisely the state Kunal screenshotted, and the winning side barely moving is the other half of the
// claim.
// WHICH ENGINE BRANCHES THIS GATE DRIVES, STATED IN THE HEADER BECAUSE THE GAP MUST BE A RECORD RATHER THAN A
// SILENT DEFAULT. That wording is the doneWhen of
// jobs/four-gates-force-a-three-worker-pool-and-never-test-the-fallback-2026-09-27, which names gates 34, 35, 36
// and 37 for exactly this shape; this gate is a fifth instance and is declaring itself rather than waiting to be
// found. #440 changed the ladder at THREE call sites and they are not all reachable from here:
//   DRIVEN - the Stockfish path (chess.jsx, the `before`/`after` site), at a 3-worker pool and again at
//            ct_pool=1, which is block B's two columns. [R18, #545 item (82): until #545 this sentence was FALSE -
//            there was one launch at ct_pool '3'. It is true from #545 on; blocks C and E still run at '3' only.]
//   NOT DRIVEN - the depth-2 minimax fallback, the `}else{` branch taken when Stockfish is unavailable
//            ENTIRELY. #440 re-keyed its classify() call too, with the same winDrop() over the same
//            white-POV centipawn operands, so the arithmetic is shared and unit-covered by block A - but the
//            WIRING at that site is asserted by nothing here. THERE IS NO HARNESS ROUTE TO IT: ct_pool accepts
//            only 1..6 (chess.jsx poolWanted), so it sizes the pool and cannot switch the engine off, and a
//            grep of the whole gates/ tree for any mechanism that blocks the worker returns nothing. Building
//            that route is test-authoring's job above, not something to fake here.
//            [batch 17 B6, QA42] NO LONGER TRUE: gates/lib.js engineFail 'all' (ee54165) is that route, and BLOCK I drives a review
//            through this branch at kunal761, asserting its grades and White's accuracy on screen. The paragraph above is kept as history.
//   NOT DRIVEN - the background summary pass (the third call site), which runs off the review screen.
// This is CLAUDE.md's #375 rule and the reason it is written down: a gate that covers one branch of a
// device-chosen path would have gone green on every broken build.
'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #555 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: they read the grades the pooled review gave.
const fs=require('fs'),path=require('path');
const L=require('../lib');
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */
const R=require('../drive/review');

const BUNDLE=process.env.CT_APP||path.join(__dirname,'..','..','app.js');
// The five cut-offs #440 ships, and the centipawn cut-off each one is the eval-0 equivalent of.
const WANT=[[1.3804,15,'Best'],[3.6754,40,'Excellent'],[8.2096,90,'Good'],[14.3166,160,'Inaccuracy'],[26.4635,320,'Mistake']];
// 8.2096 AND 26.4635, NOT ...97 AND ...36, AND THE LAST DIGIT IS THE WHOLE ASSERTION [antagonist, #440].
// Rounded up, those two bands invert to 90.000150cp and 320.000286cp - just ABOVE their integers - so at
// eval 0 a loss of exactly 90 graded Good where #439 said Inaccuracy, and 320 graded Mistake where #439
// said Blunder. Both reachable: loss is an integer in the Stockfish path. A27 below is the assertion that
// would have caught it and A6..A10 could not, because their tolerance is 0.01cp against a 1.5e-4cp error.

// ════════ BLOCK G - THE ACCURACY ARITHMETIC, RENDERED ════════
// [batch 17 B4, QA11; jobs/gate-66-block-a-is-27-assertions-that-cannot-fail-2026-09-30, its remainder: "the accuracy half (moveAcc/gameAcc)
// still has no rendered arithmetic assertion beyond B3/B5 bands"]. Block B reads the Opera game's accuracies only against loose bands
// (>=70, >=80). This block fixes every evaluation (a seeded ct_evalcache entry, block F's route, so no engine drift) in a shape where the
// arithmetic has ONE answer that does not depend on the volatility weights: every position alternates 0 and -X (white-POV cp), so every
// White move drops 0 -> -X and every Black move -X -> 0, and BOTH sides lose the same win-chance D = wp(0) - wp(-X) on every move. With all
// of a side's per-move accuracies equal, the weighted mean and the harmonic mean are both that one value, so the side's game accuracy must
// be moveAcc(D) - ACC_SHIFT. The numbers are computed HERE from the published formulas, not read from the bundle: wp is Lichess's win%
// curve (0.00368208), moveAcc is 103.1668*exp(-0.04354*D) - 3.1669, and the shift is Kunal's a39 "lowered 10" (12 Nov). Two inputs:
// X=100 (D 9.10, moveAcc 66.24, expected 56.2) and X=300 (D 25.11, moveAcc 31.40, expected 21.4), two points on the curve so a changed
// constant cannot agree with both by luck. NOT COVERED, and why: a39's floor of 25 in the harmonic half. With equal moves under 25 the
// result is (m+25)/2-10 < 15 with the floor and m-10 < 15 without, and the summary clamps both to 15, so no input of this shape can tell
// them apart on screen; it needs unequal moves, where the volatility weights enter. CT_G66_G_ONLY=1 runs this
// block alone. G0 proves the seeded entry was read, as F0 does.
// [batch 18 B7, QA11; same job, its last remainder: "gameAcc arithmetic unasserted against the bundle"] THE THIRD INPUT, MIXED, IS THAT
// UNEQUAL-MOVES CASE, so the aggregation itself (the volatility weights, the harmonic mean, a39's floor of 25 and the shift) is now read off
// the screen, not only moveAcc. Same shape - every position alternates 0 and -x, each pair of plies with its own x (fifteen values from 10 to
// 800cp) - so both sides see the same fifteen drops in the same order, but the weights differ by side (the 3-position windows sit on different
// plies), so White and Black have different expected accuracies. The expectation is this gate's own copy of Lichess's published aggregation
// (the mean of a volatility-weighted mean, window clamp(ceil(plies/10),2,8), sd clamped 0.5..12, and a harmonic mean with no move under 25,
// less 10), clamped 15..99.5 and rounded to 0.1 as the summary is. G2 asserts both sides. The note before it prints what three wrong
// aggregations would show (no floor, a plain mean for the weighted half, the harmonic half alone) so the margin each is caught by is on the
// page rather than claimed: every one is at least 2 points from the want, against a 0.15 tolerance. For MIXED, G0 also asserts the summary counts no
// Book move (summary.book 0), because a Book move leaves the accuracy and the expectation assumes every move counts: 1.a3 is a named opening,
// so the sequence opens with the 600cp drop, a Blunder, where bookSound cuts (measured: with 10cp first, summary.book read 1 and White 54.3
// against 55.2). The equal inputs X=100/300 do not need it - X=100 reads summary.book 1 - because dropping one equal move leaves the mean.
async function blockG(){
  const wp=(cp)=>50+50*(2/(1+Math.exp(-0.00368208*cp))-1);
  const mAcc=(d)=>Math.max(0,Math.min(100,103.1668*Math.exp(-0.04354*Math.max(0,d))-3.1669));
  const SANS=['a3','a6','b3','b6','c3','c6','d3','d6','e3','e6','f3','f6','g3','g6','h3','h6','a4','a5','h4','h5','Na3','Na6','Nh3','Nh6','Nb1','Nb8','Ng1','Ng8','Nd2','Nd7'];
  const N=SANS.length;let pg='[Event "batch 17 accuracy arithmetic"]\n[White "W"]\n[Black "B"]\n[Result "*"]\n\n';
  for(let k=0;k<N;k+=2)pg+=(k/2+1)+'. '+SANS[k]+' '+SANS[k+1]+' ';pg+='*';
  let h=5381;const ks=SANS.join(' ')+'|sf18c';for(let i=0;i<ks.length;i++)h=((h<<5)+h+ks.charCodeAt(i))>>>0;const key='g'+h.toString(36)+'-'+N;
  const nul=n=>new Array(n).fill(null);
  // the published aggregation, this gate's own copy (o: floor, plain, harmOnly are the three wrong variants the MIXED note prints)
  const gAcc=(winsW,accs,idxs,o={})=>{const fl=o.floor==null?25:o.floor;const n=winsW.length;const ws=Math.max(2,Math.min(8,Math.ceil((n-1)/10)));let sw=0;
    const wt=idxs.map(i=>{const lo=Math.max(0,Math.min(i-ws+1,n-ws)),w=winsW.slice(lo,lo+ws);if(w.length<2)return 0.5;const mu=w.reduce((a,b)=>a+b,0)/w.length;
      const v=w.reduce((a,b)=>a+(b-mu)*(b-mu),0)/w.length;const sd=Math.max(0.5,Math.min(12,Math.sqrt(v)));sw+=sd;return sd;});
    const mean=accs.reduce((a,b)=>a+b,0)/accs.length,wtd=o.plain?mean:(sw>0?accs.reduce((a,v,k)=>a+v*wt[k],0)/sw:mean);
    const harm=accs.length/accs.reduce((a,v)=>a+1/Math.max(fl,v),0);const r=o.harmOnly?harm-10:(wtd+harm)/2-10;
    return Math.round(Math.max(15,Math.min(99.5,r))*10)/10;};
  const MIXED=[600,20,40,10,30,80,800,15,50,500,20,120,30,700,40];   /* 600 first: 1.a3 is a named opening, and a Blunder on ply 0 is what keeps it out of Book (bookSound cuts there) */
  for(const X of [100,300,'MIXED']){
    const xs=X==='MIXED'?MIXED:new Array(N/2).fill(X);
    const evW=[];for(let i=0;i<=N;i++)evW.push(i%2===0?0:-xs[(i-1)>>1]);
    const wantSide={},alt={};if(X==='MIXED'){const winsW=evW.map(wp);
      for(const sd of ['w','b']){const accs=[],idxs=[];for(let i=sd==='w'?0:1;i<N;i+=2){const d=sd==='w'?wp(evW[i])-wp(evW[i+1]):wp(-evW[i])-wp(-evW[i+1]);accs.push(mAcc(d));idxs.push(i);}
        wantSide[sd]=gAcc(winsW,accs,idxs);alt[sd]={noFloor:gAcc(winsW,accs,idxs,{floor:0.01}),plainMean:gAcc(winsW,accs,idxs,{plain:true}),harmonicOnly:gAcc(winsW,accs,idxs,{harmOnly:true})};}
      L.note('G MIXED expectations (this gate\'s copy of the published aggregation): White '+wantSide.w+', Black '+wantSide.b+'; the wrong aggregations would show White '+JSON.stringify(alt.w)+', Black '+JSON.stringify(alt.b));}
    const D=X==='MIXED'?NaN:wp(0)-wp(-X),m=X==='MIXED'?NaN:mAcc(D),want=X==='MIXED'?NaN:Math.round(Math.max(15,Math.min(99.5,(m+Math.max(25,m))/2-10))*10)/10;
    const g=await L.launch({geo:L.geoKey({w:375,h:730}),name:'winprob-acc-'+X,store:{ct_pool:'3',ct_evalcache:JSON.stringify({[key]:{evW,ev2W:nul(N+1),bU:nul(N),aU:nul(N),at:1}})}});
    await g.open();await g.home();await g.settle(2500);await g.tile('Review');
    await g.page.locator('textarea').first().fill(pg);await g.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
    let up=true;try{await g.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});}catch(x){up=false;}
    await g.settle(1200);
    const hit=await g.page.evaluate((k)=>{try{const v=JSON.parse(localStorage.getItem('ct_evalcache')||'{}')[k];const rv=window.__ctReview;return v?{at:v.at,evW:v.evW,book:rv&&rv.summary?rv.summary.book:null}:null;}catch(e){return null;}},key);
    const txt=up?await g.page.locator('[data-ct="rev-summary"]').innerText():'';
    const accs=[...txt.matchAll(/([\d.]+)%\s*\n\s*ACCURACY/g)].map(x=>parseFloat(x[1]));
    L.say(up&&!!hit&&hit.at>1&&JSON.stringify(hit.evW)===JSON.stringify(evW)&&accs.length===2&&(X!=='MIXED'||hit.book===0),'G0 PRECONDITION X='+X+': the review graded the SEEDED evaluations (cache entry read, unchanged), '+(X==='MIXED'?'counted no Book move':'Book moves '+(hit&&hit.book)+', which cannot move an all-equal mean')+' (summary.book '+(hit&&hit.book)+') and both accuracies parsed off the summary ('+accs.join(', ')+')',{up,at:hit&&hit.at,book:hit&&hit.book,accs});
    if(X==='MIXED')L.say(accs.length===2&&Math.abs(accs[0]-wantSide.w)<=0.15&&Math.abs(accs[1]-wantSide.b)<=0.15,'G2 MIXED: fifteen unequal drops per side (10 to 800cp, four of them under the floor of 25), so the weights, the harmonic mean, the floor and the shift all enter - the published aggregation gives White '+wantSide.w+' and Black '+wantSide.b+', the summary shows White '+accs[0]+' and Black '+accs[1],{want:wantSide,alt,accs});
    else L.say(accs.length===2&&accs.every(a=>Math.abs(a-want)<=0.15),'G1 X='+X+': every move of both sides loses '+D.toFixed(2)+' win-chance, so each side\'s accuracy is moveAcc('+D.toFixed(2)+') = '+m.toFixed(2)+' through the game mean, less 10 = '+want+' - the summary shows White '+accs[0]+' and Black '+accs[1],{D,m,want,accs});
    L.say(g.errs.length===0,'G X='+X+': zero app errors',g.errs.slice(0,3));
    await g.close();
  }
}
// ════════ BLOCK H - THE HOME RE-CHECK'S VERDICT, RENDERED ════════
// [batch 17 B6, QA40; jobs/background-grading-sets-a-stored-games-verdict-with-no-rendered-check-2026-12-15]: a call site of the ladder this header
// did not list. On Home, a pass with its own Stockfish worker (chess.jsx, the ct_regrade550 effect: sfEval1 at depth 12 on the
// position before and after the move played) sets each stored drill card's verdict - winDrop(b,a,g.turn) -> classifyMove(drop,...,true) - and
// a card it does not call Mistake or Blunder leaves the deck. Nothing rendered was asserted about it. THE DROPS ARE SEEDED: the pass's own
// worker answers the real engine for everything but its two searches of each seeded card, which are answered with a fixed score (a wrapper
// around Worker installed before the page's scripts, matching the position by its board and side to move). Five cards, the queen on a2, b2, c2, d2 or f2,
// each a drop chosen inside a band of the item (20) ladder the pass uses, written HERE from the published thresholds (CLS_BANDS2: under 3
// Excellent, 6 Good, 10 Inaccuracy, 25 Mistake, else Blunder): 5 Good and 9 Inaccuracy leave the deck, 11 and 24 Mistake and 30 Blunder
// stay (the queen on c2, d2 and f2). The verdict is then read off the screen: Practice your mistakes (Review, "find the move you missed"), its counter's "Card 1 of N"
// and the queen's square on every card, walked with Next. H0 proves the pass ran over the seeded scores (its record says 5 checked, and the
// wrapper answered all 10 searches). CT_G66_H_ONLY=1 runs this block alone. KNOW ITS LIMIT: the engine's own scores are replaced, so this
// asserts the grading and the deck, not Stockfish's numbers.
async function blockH(){
  const wp=(cp)=>50+50*(2/(1+Math.exp(-0.00368208*cp))-1);
  const BANDS=[[3,'Excellent'],[6,'Good'],[10,'Inaccuracy'],[25,'Mistake']];const lab=(d)=>{for(const [t,n] of BANDS)if(d<t)return n;return 'Blunder';};
  const FILES=['a','b','c','d','f'],TARGET=[5,9,11,24,30];   /* not e2: a queen there checks the king on e8 with White to move, and the drill skips a position that cannot arise */
  // the opponent's score after the move (the engine speaks for the side to move) that gives the mover a drop of d from a level position
  const cpFor=(d)=>{let lo=0,hi=3000;for(let i=0;i<80;i++){const m=(lo+hi)/2;if(wp(0)-wp(-m)<d)lo=m;else hi=m;}return Math.round((lo+hi)/2);};
  const cards=FILES.map((f,i)=>{const fi='abcdefgh'.indexOf(f);const r2=(fi>0?String(fi):'')+'Q'+(7-fi>0?String(7-fi):'');const fen='4k3/8/8/8/8/8/'+r2+'/4K3 w - - 0 1';
    const after='4k3/8/8/8/8/8/'+r2+'/3K4 b';const cp=cpFor(TARGET[i]);const d=wp(0)-wp(-cp);return {f,fen,before:fen.split(' ').slice(0,2).join(' '),after,cp,d,label:lab(d)};});
  const keep=cards.filter(c=>c.label==='Mistake'||c.label==='Blunder').map(c=>c.f);
  L.note('H seeded drops: '+cards.map(c=>c.f+'2 '+c.d.toFixed(2)+' '+c.label).join(', ')+' -> the deck keeps '+keep.join(', '));
  const SCORES={};for(const c of cards){SCORES[c.before]=0;SCORES[c.after]=c.cp;}
  const MM=cards.map((c,i)=>({fen:c.fen,uci:c.f+'2'+c.f+'7',label:'Mistake',played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the king (card '+(i+1)+')'}));
  const b=await L.launch({geo:'kunal761',name:'winprob-regrade',store:{ct_pool:'3',ct_mymistakes:JSON.stringify(MM),ct_bril_reset_v1:'1'}});
  await b.ctx.addInitScript((SC)=>{try{const RW=window.Worker;if(!RW||window.__g66h)return;window.__g66h={answered:0};
    const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const pm=w.postMessage.bind(w);let pos=null;
      w.postMessage=function(m){const t=String(m);const x=/^position fen (\S+ [wb])/.exec(t);if(x)pos=x[1];
        if(/^go depth 12\b/.test(t)&&pos!=null&&Object.prototype.hasOwnProperty.call(SC,pos)){const cp=SC[pos];window.__g66h.answered++;
          setTimeout(()=>{const f=(l)=>{try{if(w.onmessage)w.onmessage({data:l});}catch(e){}};f('info depth 12 seldepth 12 multipv 1 score cp '+cp+' nodes 1000 pv e1d1');f('bestmove e1d1');},30);return;}
        return pm(m);};return w;};
    W.prototype=RW.prototype;window.Worker=W;}catch(e){}},SCORES);
  await b.open();
  let rec=null;for(let i=0;i<60;i++){rec=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_regrade550')||'null');}catch(e){return null;}});if(rec&&rec.checked>=5)break;await b.settle(1000);}
  const ans=await b.page.evaluate(()=>window.__g66h?window.__g66h.answered:0);
  L.say(!!rec&&rec.checked===5&&ans===10,'H0 PRECONDITION the Home re-check ran over the five seeded cards: its record says '+(rec?rec.checked:'?')+' checked, and the wrapper answered '+ans+' of its 10 searches with the seeded scores',{rec,ans});
  let ok=true,n=null,label='';const seen=[];
  try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);}catch(e){ok=false;L.note('H open: '+String(e).slice(0,160));}
  const qFile=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
    const kids=[...g.children].slice(0,64);const bl=kids[56]?(kids[56].innerText||''):'';const flip=/h/.test(bl)&&!/a/.test(bl);
    const occ=kids.map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0).map(i=>{const dr=Math.floor(i/8),dc=i%8;const r=flip?7-dr:dr,c=flip?7-dc:dc;return 'abcdefgh'[c]+(8-r);});
    const q=occ.filter(sq=>sq!=='e8'&&sq!=='e1');return q.length===1&&/2$/.test(q[0])?q[0][0]:occ.join(' ');});
  if(ok){label=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="drill-counter"]');return e?e.getAttribute('aria-label')||'':'';});const m=/Card \d+ of (\d+)/.exec(label);n=m?+m[1]:1;
    for(let i=0;i<n;i++){seen.push(await qFile());if(i<n-1){try{await b.page.locator('[data-ct="drill-next"]').first().click({timeout:4000});await b.settle(900);}catch(e){break;}}}}
  const got=[...new Set(seen)].sort();
  L.say(ok&&n===keep.length,'H1 the deck Practice your mistakes shows holds '+n+' cards ("'+label+'"), the '+keep.length+' the published thresholds call Mistake or Blunder',{label,n,keep});
  L.say(ok&&JSON.stringify(got)===JSON.stringify(keep.slice().sort())&&seen.length===keep.length,'H2 and they are the queen on '+keep.map(f=>f+'2').join(', ')+' (drops 11, 24 and 30); the a2 (Good) and b2 (Inaccuracy) cards left - the cards on screen: '+seen.map(f=>f+'2').join(', '),{seen,keep});
  L.say(b.errs.length===0,'H zero app errors',b.errs.slice(0,3));
  await b.close();
}
// ════════ BLOCK I - THE DEPTH-2 FALLBACK'S GRADES AND ACCURACY, RENDERED ════════
// [batch 17 B6, QA42; jobs/the-depth-2-fallback-grading-path-has-no-rendered-accuracy-check-2026-12-15]: the branch this header lists as NOT
// DRIVEN - importGame's `}else{ QDEPTH=2; ... rankMoves(...,2) }`, taken when no Stockfish is available - now is. engineFail 'all' makes every
// Stockfish worker fail (gates/lib.js), so the review runs the built-in depth-2 search; I0 asserts it did (engine path 'builtin', workers
// failed). The game is a set-up position (no book moves) where White plays the built-in search's own best move every time and Black plays
// one move inside each of four bands: 1...d5 Inaccuracy, 2...Nb8 Good, 3...Nxd5 Mistake, 4...f5 Excellent. THE EXPECTATIONS ARE COMPUTED
// HERE: each move's drop from the built-in search's scores (rankMoves at depth 2, read out of chess.jsx by engine-extract - the INPUTS, the
// same numbers the review is handed) through this gate's own copy of the published win% curve (0.00368208) and bands (CLS_BANDS2: under 3
// Excellent, 6 Good, 10 Inaccuracy, 25 Mistake), and White's accuracy from the published moveAcc (103.1668, 0.04354, 3.1669) and a39's
// shift: every White move drops 0, so White reads moveAcc(0) less 10 = 90.0 whatever the weights. I1 Black's four grade rows read off the
// summary match the bands; I2 White's four moves are Best; I3 White's accuracy is 90.0. CT_G66_I_ONLY=1 runs this block alone. At kunal761.
const I_START='r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
const I_SANS=['Nc3','d5','exd5','Nb8','Nxe5','Nxd5','Bxd5','f5'];
async function blockI(){
  const E=require('../engine-extract.js');
  const wp=(cp)=>50+50*(2/(1+Math.exp(-0.00368208*cp))-1);
  const mAcc=(d)=>Math.max(0,Math.min(100,103.1668*Math.exp(-0.04354*Math.max(0,d))-3.1669));
  const BANDS=[[3,'Excellent'],[6,'Good'],[10,'Inaccuracy'],[25,'Mistake']];const lab=(d)=>{for(const [t,n] of BANDS)if(d<t)return n;return 'Blunder';};
  let g=E.fromFEN(I_START);const exp=[];let legalOk=true;
  for(const san of I_SANS){const sc=E.rankMoves(g,2);const m=sc.find(x=>E.cleanSAN(E.toSAN(g,x.m,E.applyMove(g.board,x.m)))===E.cleanSAN(san));if(!m){legalOk=false;break;}
    const s=g.turn==='w'?1:-1;const top=m===sc[0];const d=top?0:Math.max(0,wp(s*sc[0].v)-wp(s*m.v));exp.push({side:g.turn,san,top,d:Math.round(d*100)/100,L:top?'Best':lab(d)});g=E.makeMove(g,m.m);}
  const want={w:{},b:{}};for(const x of exp)want[x.side][x.L]=(want[x.side][x.L]||0)+1;
  const accW=Math.round(Math.max(15,Math.min(99.5,(mAcc(0)+Math.max(25,mAcc(0)))/2-10))*10)/10;
  L.note('I expectations (source '+E.SOURCE_MD5+'): '+exp.map(x=>x.side+' '+x.san+' '+x.d+' '+x.L).join(', ')+'; White accuracy '+accW);
  const pg='[Event "batch 17 QA42 fallback"]\n[SetUp "1"]\n[FEN "'+I_START+'"]\n[White "W"]\n[Black "B"]\n[Result "*"]\n\n4. Nc3 d5 5. exd5 Nb8 6. Nxe5 Nxd5 7. Bxd5 f5 *';
  const b=await L.launch({geo:'kunal761',name:'winprob-fallback',store:{ct_pool:'1'},engineFail:'all'});await b.open();await b.home();await b.settle(1500);await b.tile('Review');
  await b.page.locator('textarea').first().fill(pg);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
  let up=true;try{await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});}catch(x){up=false;}
  await b.settle(1200);
  const ef=await b.engineFail().catch(()=>null);const pth=await b.page.evaluate(()=>{const rv=window.__ctReview;return rv&&rv.engine?rv.engine.path:null;}).catch(()=>null);
  const txt=up?await b.page.locator('[data-ct="rev-summary"]').innerText():'';
  const accs=[...txt.matchAll(/([\d.]+)%\s*\n\s*ACCURACY/g)].map(x=>parseFloat(x[1]));
  const grade={};for(const r of L.GRADES){const m=txt.match(new RegExp('\\n'+r+'\\s*\\n\\s*(\\d+)\\s*\\n\\s*(\\d+)'));grade[r]=m?{w:+m[1],b:+m[2]}:null;}
  const parsed=accs.length===2&&L.GRADES.every(r=>grade[r]);
  L.say(legalOk&&up&&!!ef&&ef.failed>0&&pth==='builtin'&&parsed,'I0 PRECONDITION the set-up game was reviewed by the BUILT-IN depth-2 search (engine path '+pth+', '+(ef?ef.failed:'?')+' Stockfish workers failed) and the summary parsed: both accuracies and all ten grade rows',{legalOk,up,ef,pth,accs});
  const bRows=['Excellent','Good','Inaccuracy','Mistake','Blunder','Best'];
  const gotB=parsed?bRows.map(r=>r+' '+grade[r].b).join(', '):'-',wantB=bRows.map(r=>r+' '+(want.b[r]||0)).join(', ');
  L.say(parsed&&gotB===wantB,'I1 Black\'s grade rows read off the summary are the published bands\' verdicts on the built-in search\'s drops ('+exp.filter(x=>x.side==='b').map(x=>x.san+' '+x.d).join(', ')+'): '+gotB,{want:wantB,got:gotB});
  L.say(parsed&&grade.Best.w===4&&exp.filter(x=>x.side==='w').every(x=>x.top),'I2 White, who plays the built-in search\'s best move every time, has four Best on the summary ('+(parsed?grade.Best.w:'?')+')',{best:parsed&&grade.Best.w});
  L.say(parsed&&Math.abs(accs[0]-accW)<=0.05,'I3 White\'s accuracy is moveAcc(0) less 10 = '+accW+', from the published constants - the summary shows '+(accs[0]),{want:accW,got:accs[0]});
  L.say(b.errs.length===0,'I zero app errors',b.errs.slice(0,3));
  await b.close();
}
L.run(async()=>{
  if(process.env.CT_G66_I_ONLY==='1'){L.note('CT_G66_I_ONLY=1: block I alone - a control or a probe, never the suite');await blockI();return;}
  if(process.env.CT_G66_H_ONLY==='1'){L.note('CT_G66_H_ONLY=1: block H alone - a control or a probe, never the suite');await blockH();return;}
  if(process.env.CT_G66_G_ONLY==='1'){L.note('CT_G66_G_ONLY=1: block G alone - a control or a probe, never the suite');await blockG();return;}
  // ════════ BLOCK A - PROVENANCE (A0..A5) AND THIS GATE'S OWN ARITHMETIC (A11..A27). NOT A TEST OF THE BUNDLE'S LADDER ════════
  // [batch 18 B7, QA11; jobs/gate-66-block-a-is-27-assertions-that-cannot-fail-2026-09-30] This heading read "THE LADDER, AS SHIPPED, PER
  // INPUT", which is the behaviour claim the header withdrew at #545. A0..A5 read the bundle (the constants are there); every GATE-ARITHMETIC
  // line runs this gate's own winPct, drop and lab over those five numbers and no line of the bundle's classify. They are self-checks: that
  // the shipped constants, put through the published curve, keep the TC-R40 clauses and the eval-0 ladder. What the bundle's ladder DOES is
  // asserted by blocks B, E and F (rendered), and the raw-cp, linear-ladder and Good-at-9.0 controls at the foot show where each goes red.
  const src=fs.readFileSync(BUNDLE,'utf8');
  // Extract rather than assume. Each of these is a number the bundle must carry for #440 to be in it.
  const mBands=src.match(/\[\[1\.3804,"[^"]+","[^"]+","[^"]+"\](?:,\[[^\]]*\])*\]/);
  const mWin=src.match(/\(2\/\(1\+Math\.exp\(-\.?0*\.?00368208\*/);
  const mAccA=src.match(/103\.1668/);
  const mAccB=src.match(/-\.?0*\.?04354\*/);
  const nums=mBands?(mBands[0].match(/\d+\.\d+/g)||[]).map(Number):[];
  // A0 THE INSTRUMENT WORKS BEFORE ANY ASSERTION USES IT.
  L.say(!!mBands&&nums.length===5&&!!mWin&&!!mAccA&&!!mAccB,
        'A0 INSTRUMENT: the bundle under test carries the band table, the win% constant and both accuracy constants',
        {bundle:path.basename(BUNDLE),bandsFound:!!mBands,bandCount:nums.length,winConst:!!mWin,acc1:!!mAccA,acc2:!!mAccB});
  if(!mBands||nums.length!==5){
    // Guard everything that would TAP or READ through a thing that may not be there, then carry on:
    // 89 pass / 8 fail says far more than 2 pass / 4 fail (#393).
    L.note('A1..A26 NOT RUN: no band table in '+path.basename(BUNDLE)+' - expected on a pre-#440 bundle');
  }else{
    const winPct=cp=>50+50*(2/(1+Math.exp(-0.00368208*cp))-1);
    const drop=(bW,aW,mv)=>{const b=mv==='w'?bW:-bW,a=mv==='w'?aW:-aW;return Math.max(0,winPct(b)-winPct(a));};
    const lab=d=>{for(let k=0;k<nums.length;k++)if(d<nums[k])return WANT[k][2];return 'Blunder';};
    // A1..A5 the shipped constants ARE the ones the amber record names.
    WANT.forEach(([want,,name],k)=>L.say(Math.abs(nums[k]-want)<1e-9,
      'A'+(k+1)+' PROVENANCE the shipped bundle carries the '+name+' cut-off '+want+' points of win chance',{shipped:nums[k],want}));
    // A6..A10 AND THEY INVERT TO OUR OLD CENTIPAWN LADDER AT EVAL 0, which is the whole claim that a
    // LEVEL position grades exactly as it did before #440. Proved by bisection, not asserted.
    WANT.forEach(([d,cp,name],k)=>{
      let lo=0,hi=6000;for(let i=0;i<300;i++){const m=(lo+hi)/2;if(drop(0,-m,'w')<nums[k])lo=m;else hi=m;}
      const got=(lo+hi)/2;
      /* QA41 (batch 17, B6): a NOTE, not a PASS line - see the header's QA41 paragraph */
      L.note('A'+(6+k)+' NOT ASSERTED, a note (QA41): at eval 0 the '+name+' cut-off '+nums[k]+' inverts, by this gate\'s own winPct, to '+(Math.round(got*1000)/1000)+'cp (the old ladder\'s '+cp+'cp)'+(Math.abs(got-cp)<0.01?'':' - OFF BY MORE THAN 0.01cp; A27 is the line that reddens on it'));});
    // A11..A24 TC-R40: ONE identical 350cp slip, seven standing evaluations, both movers. 14 inputs, never
    // aggregated - the job's own case says a mean or a count is green on the broken build and on the fix alike.
    let n=11;
    for(const mv of ['w','b']) for(const eb of [0,-200,-400,-600,-800,-1000,1000]){
      const bW=mv==='w'?eb:-eb, aW=mv==='w'?eb-350:-(eb-350);
      const d=drop(bW,aW,mv), got=lab(d);
      // clause (i): at eval 0 a 350cp slip IS a blunder and must stay one.
      // clause (ii): nothing costing under 10 points of win chance may be called a Blunder.
      const ok=(eb===0?got==='Blunder':true)&&(d<10?got!=='Blunder':true);
      const clause=eb===0?'(i) must be Blunder':(d<10?'(ii) must NOT be Blunder':'unconstrained');
      // #545 item (81): an input with no constraint is true && true and asserted nothing, so it is a NOTE now.
      if(clause==='unconstrained') L.note('A'+n+' TC-R40 '+mv+' at evalBefore '+eb+'cp: NOT ASSERTED (no clause constrains this input) - drop '+d.toFixed(2)+' -> '+got);
      else L.say(ok,'A'+n+' GATE-ARITHMETIC SELF-CHECK (no bundle code runs) TC-R40 '+mv+' at evalBefore '+eb+'cp: a 350cp slip drops '+d.toFixed(2)+' points -> '+got,
            {mover:mv,evalBefore:eb,drop:Math.round(d*100)/100,label:got,clause});
      n++;
    }
    // A27 THE SWEEP THAT ACTUALLY DISCRIMINATES, added after the antagonist broke the headline claim.
    // A6..A10 invert each band and compare to 0.01cp, which cannot see an error of 1.5e-4cp - and an error
    // that small still moves a LABEL, because loss is an integer and a band can land on the wrong side of
    // one. So assert the thing the claim actually says: at eval 0 the shipped win-percentage ladder and the
    // old centipawn ladder agree at EVERY integer loss. 1501 inputs, and it goes red on the ...97/...36
    // constants at exactly two of them.
    const oldLadder=(l)=>l<15?'Best':l<40?'Excellent':l<90?'Good':l<160?'Inaccuracy':l<320?'Mistake':'Blunder';
    const mismatches=[];
    for(let l=0;l<=1500;l++){const a=lab(drop(0,-l,'w')),b=oldLadder(l);if(a!==b)mismatches.push({loss:l,shipped:a,pre440:b});}
    L.say(mismatches.length===0,
      'A27 GATE-ARITHMETIC SELF-CHECK (no bundle code runs) at eval 0 the ladder built from the shipped constants agrees with the pre-#440 centipawn ladder at all 1501 integer losses - the claim that a LEVEL position is unchanged, asserted over its whole input space rather than at five boundaries',
      {inputs:1501,mismatches:mismatches.length,first:mismatches.slice(0,4)});

    // A25 THE CAP, which is a product statement and not a bug: a drop is bounded by the chances you had.
    const capped=lab(drop(-1200,-100000,'w'));
    L.say(capped==='Best','A25 GATE-ARITHMETIC SELF-CHECK (no bundle code runs) at -1200cp every move grades Best - the cap is real and is the published behaviour',
          {worstReachableAtMinus1200:capped});
    // A26 and the asymmetry: from +1000, throwing the game away is STILL a Blunder.
    const fromWinning=lab(drop(1000,-100000,'w'));
    L.say(fromWinning==='Blunder','A26 GATE-ARITHMETIC SELF-CHECK (no bundle code runs) from +1000cp throwing the whole game away is still a Blunder (the ladder is not symmetric)',
          {worstReachableAtPlus1000:fromWinning});
  }

  // ════════ BLOCK C - THE MATE RULE, AS SHIPPED ════════
  // #491. Desk questions/q-mate-floor-is-allowing-mate-a-blunder, choice `lichess-ladder`: allowing a forced
  // mate is a Blunder when you were 700cp down or better, a Mistake from 701 to 999, an Inaccuracy at 1000 or
  // worse, read from the eval BEFORE the move from the mated side's POV.
  //
  // THIS BLOCK WAS REWRITTEN BEFORE IT EVER SHIPPED, AND THE FIRST VERSION IS WHY [R18]. It scraped the two
  // rung thresholds out of the bundle, rebuilt the ladder as its own three-line arrow function, and then
  // asserted THAT. Both of #491's antagonists found it independently. Its C1 was a provable tautology - a
  // string can only match /">=\s*-700\s*\?"/ if it contains -700, so extracting -700 from the match and
  // asserting it equals -700 has no degree of freedom - and C2..C9 then evaluated the gate's own function, so
  // the whole block was green on at least five different ways of breaking the app: dropping the Black
  // negation, swapping the ternary branches, inverting the against-mover test, deleting the already-forced
  // guard, and moving the mate predicate to 9e5. That is the trap CLAUDE.md records ten times - the check and
  // the thing being checked were the same object - and here they were the same ARROW FUNCTION, shipped by a
  // commit message that cited the trap by name three paragraphs above.
  //
  // WHAT IT DOES NOW, AND WHAT THAT IS WORTH: it asserts the SHIPPED TEXT of the two helpers the app actually
  // calls, feature by feature, identifier-agnostically (esbuild renames them every build, and a minified name
  // can legally be `$` - gate 33 went red for three runs on a \w+ that could not match it). Each assertion
  // below names the break it rejects. THIS IS A STRUCTURAL PIN AND NOT A BEHAVIOURAL ONE, said plainly rather
  // than left for the next antagonist: it proves the rule is wired, with the right operands, in the right
  // order, at all three grading sites; it does NOT drive a position at a discriminating rung and read the
  // badge off the screen. The behavioural case needs a PGN whose mate-allowing move is played from worse than
  // -700 and one from -701..-999, and it is filed, not faked:
  // jobs/the-mate-ladder-has-no-behavioural-assertion-at-a-discriminating-rung-2026-10-07.
  // B1 CANNOT SUBSTITUTE and that is measured, not assumed: Black stands -649cp before 15...Nxd7, which is on
  // the >=-700 rung where the ladder, the #441 floor it replaced and even #439's linear ladder ALL say
  // Blunder, so B1 reads 1 on all three and discriminates "some mate rule exists" and nothing finer.
  {
    const srcC=fs.readFileSync(BUNDLE,'utf8');
    const ID='[A-Za-z_$][\\w$]*';
    // Locate the two helpers by their CONTENT. If either is absent every assertion below is skipped rather
    // than passing vacuously (#393: guard what you read through, then carry on).
    /* THE LOCATORS ARE DELIBERATELY LOOSE, AND THE FIRST VERSION OF THIS REWRITE GOT IT WRONG [R18].
       They pinned the WHOLE function body, so when the seven negative controls were run, five of them -
       swapping the ternary, dropping the Black negation, inverting the against-mover test, deleting the
       already-forced guard and moving the predicate to 9e5 - all reddened C0 instead of the assertion that
       names the defect, and C1..C9 then did not run at all. Red either way, so the gate "worked"; but the log
       said THE HELPER IS ABSENT when the helper was present and wrong, which is CLAUDE.md's "a wrong reason
       that reaches the right verdict is a trap, not a check" - the same shape as verify-log.sh refusing the
       corrupt #419 log for a reason that was false. So C0 now locates each helper by the smallest signature
       that survives every break below, and the FEATURE assertions carry the discrimination. Neither body
       contains a nested brace, which is what makes [^{}]* a safe body matcher here; uniqueness is asserted
       rather than assumed, because a loose locator that matches two functions is the bad-selector reading
       this project has filed twice. */
    const reM=new RegExp('function ('+ID+')\\(('+ID+'),('+ID+'),('+ID+')\\)\\{([^{}]*=>isFinite\\([^{}]*Math\\.abs\\([^{}]*>=9[^{}]*)\\}','g');
    const reL=new RegExp('function ('+ID+')\\(('+ID+'),('+ID+')\\)\\{(if\\(!isFinite\\([^{}]*>=-[^{}]*)\\}','g');
    const allM=srcC.match(reM)||[], allL=srcC.match(reL)||[];
    const mM=allM.length?reM.exec(allM[0].replace(/^/,''))||new RegExp(reM.source).exec(allM[0]):null;
    const mL=allL.length?new RegExp(reL.source).exec(allL[0]):null;
    L.say(allM.length===1&&allL.length===1,
          'C0b INSTRUMENT: each helper locator matches EXACTLY ONE function in the bundle - a locator that matched two would be asserting about whichever it found first',
          {matesMoverMatches:allM.length,mateLadderMatches:allL.length});
    L.say(!!mM&&!!mL,'C0 INSTRUMENT: the bundle under test carries BOTH mate helpers, whole, in the shipped shape - every C assertion below reads these two function bodies and nothing else',
          {bundle:path.basename(BUNDLE),matesMoverFound:!!mM,mateLadderFound:!!mL,
           matesMoverName:mM?mM[1]:null,mateLadderName:mL?mL[1]:null});
    if(!mM||!mL){
      L.note('C1..C9 NOT RUN: one or both mate helpers absent from '+path.basename(BUNDLE)+
             ' - expected on ANY bundle before #491 (a pre-#441 bundle has no mate rule at all; the #442-#447 pile has an unconditional floor inline at one site and no helper)');
    }else{
      const MM=mM[0], LD=mL[0], mmName=mM[1], ldName=mL[1];
      // C1 THE LADDER'S THREE RUNGS, IN ORDER, WITH THE RIGHT CONSEQUENT ON EACH.
      // reL already pinned the whole ternary including both thresholds, the order, Blunder coming from
      // classify(Infinity) rather than a re-typed literal, and the two band-name lookups. Asserting it as its
      // own line so the log names it. REJECTS: swapping the branches; changing either threshold; replacing
      // classify(Infinity) with a literal; looking up a different band name.
      L.say(/>=-700\?/.test(LD)&&/>=-999\?/.test(LD)&&LD.indexOf('"Mistake"')<LD.indexOf('"Inaccuracy"'),
            'C1 the shipped ladder is Blunder at >=-700, then Mistake at >=-999, then Inaccuracy - the three rungs in Lichess\'s published order, with Blunder taken from classify(Infinity) and the other two looked up by band name',
            {shipped:LD,rungsInOrder:true});
      // C2 THE POINT OF VIEW. REJECTS: dropping the Black negation (`let r=e`), which would grade the side
      // DELIVERING mate as though it were being mated.
      L.say(new RegExp('let '+ID+'=('+ID+')==="w"\\?('+ID+'):-\\2;').test(LD),
            'C2 the rung is read from the MATED SIDE\'s point of view - the white-POV centipawns are negated for Black',
            {shipped:(LD.match(new RegExp('let '+ID+'='+ID+'==="w"\\?'+ID+':-'+ID+';'))||[])[0]||null});
      // C3 A MISSING READING CHARGES THE BLUNDER, NOT THE SOFTEST RUNG. REJECTS: deleting the isFinite guard,
      // which antagonist A measured sent NaN to Inaccuracy and null to the floor.
      L.say(new RegExp('if\\(!isFinite\\('+ID+'\\)\\)return '+ID+'\\(1\\/0\\);').test(LD),
            'C3 a non-finite standing evaluation returns classify(Infinity) - a missing eval can never buy the mildest rung',
            {shipped:(LD.match(new RegExp('if\\(!isFinite\\('+ID+'\\)\\)return '+ID+'\\(1\\/0\\);'))||[])[0]||null});
      // C4 THE MATE PREDICATE IS 9e4, inside matesMover. REJECTS: moving it to 9e5 (the whole rule then never
      // fires). NOTE WHY THIS IS ASSERTED ON THE HELPER AND NOT ON THE BUNDLE: `>=9e4` also appears in #375's
      // re-search block, so a bundle-wide grep for it passes on main, which the first version of this block
      // did and said so in its own commit message.
      L.say(/Math\.abs\([A-Za-z_$][\w$]*\)>=9e4/.test(MM),
            'C4 the mate predicate inside matesMover is |v| >= 9e4, the same one #375\'s re-search block uses',
            {shipped:(MM.match(/isFinite\([A-Za-z_$][\w$]*\)&&Math\.abs\([A-Za-z_$][\w$]*\)>=9e4/)||[])[0]||null});
      // C5 THE ALREADY-FORCED GUARD. REJECTS: deleting it, which charges a player on every move of a forced
      // mating line instead of once, on the move that caused it.
      L.say(new RegExp('return!('+ID+')\\('+ID+'\\)\\|\\|\\1\\('+ID+'\\)\\?!1:').test(MM),
            'C5 the rule fires only when the mate is NEWLY forced - a player already inside a forced mating line is not charged again on every move of it',
            {shipped:(MM.match(new RegExp('return!'+ID+'\\('+ID+'\\)\\|\\|'+ID+'\\('+ID+'\\)\\?!1:'))||[])[0]||null});
      // C6 AGAINST THE MOVER, CORRECTLY SIGNED. REJECTS: inverting it, which charges the player who DELIVERS
      // mate - the single worst thing this rule could do.
      L.say(new RegExp('('+ID+')==="w"\\?('+ID+')<0:\\2>0\\}$').test(MM),
            'C6 the mate must be AGAINST the mover - white is charged on a negative score and black on a positive one, so delivering mate is never charged',
            {shipped:(MM.match(new RegExp(ID+'==="w"\\?'+ID+'<0:'+ID+'>0\\}$'))||[])[0]||null});
      // C7 WIRED AT ALL THREE GRADING SITES. This is the assertion that would have caught the regression
      // antagonist A found: #491 first shipped the rule inline at the Stockfish site only, and on the depth-2
      // fallback a move allowing mate from -1500 graded ★Best where main graded it Blunder.
      const callsOf=(nm)=>{const r=new RegExp('(^|[^A-Za-z_$\\w.])'+nm.replace('$','\\$')+'\\(','g');return (srcC.match(r)||[]).length;};   /* #555 B2: '.' excluded too - on the #555 trial the minifier named matesMover 'pv', and an unrelated method call '.pv(' read as a fifth site */
      const cM=callsOf(mmName), cL=callsOf(ldName);
      // #549 (run, after job 97's 2f4e07a): the mistakes drill's played-move grader gradeDrillMove is a FOURTH site that
      // turns an engine reading into a grade, and it is wired to both helpers, so the count is 1 definition + 4 sites = 5.
      // It ships switched off (5f16aab, ct_drill_grade) but its code is in the bundle and must stay wired. Measured: the
      // bundle at 4798697 reads 5 for each helper; a bundle that drops either helper from any one site reads 4 and reds.
      // #555 B2 (jobs/delete-the-drills-dead-local-quick-grade-path-and-gate-17s-drill-grade-arithmetic-2026-12-01): that fourth site is
      // deleted with the drill's quick grade, so the count is back to 1 definition + 3 sites = 4 (measured on the #555 trial: 4 and 4).
      L.say(cM===4&&cL===4,
            'C7 both helpers appear 4 times in the bundle - one definition plus THREE call sites, which is every site that turns an engine reading into a grade (the Stockfish path, the depth-2 fallback and the background summary pass that feeds the home tiles; the drill\'s quick grade, the fourth until #555, is deleted)',
            {matesMoverOccurrences:cM,mateLadderOccurrences:cL,want:4,note:'1 definition + 3 call sites (#555: the drill grader deleted)'});
      // C8 THE OVERLAYS DO NOT OVERWRITE THE VERDICT. REJECTS: removing the guard, which antagonist A measured
      // relabelled EVERY mate allowed from +200 or better as '× Miss', over exactly the range the rule claims.
      /* #550 item (20): with the chess.com grades there are TWO overlay entries - the grades-2 one ('Brilliant' and 'Forced' excluded) and the
         legacy one behind the switch - and BOTH must carry the guard. The window was 120 characters from the assignment; the grades-2 branch's
         own mate-ladder line sits between them now, so the window is 1200 and the guard is counted, not found once. */
      const g2On=/label:"Forced"/.test(srcC);let nGuard=0,mWin='';
      for(const a of srcC.matchAll(new RegExp('('+ID+')='+mmName.replace('$','\\$')+'\\([^)]*\\);','g'))){   // every site that assigns the mate rule; the one that owns the overlays is the one whose window carries the guards
        const w=srcC.slice(a.index,a.index+1200);const n=(w.match(new RegExp('label!=="Brilliant"(?:&&[\\w$]+\\.label!=="Forced")?&&!'+a[1].replace(/\$/g,'\\$')+'\\)','g'))||[]).length;
        if(n>nGuard){nGuard=n;mWin=w;}}
      const mGuard=nGuard>=(g2On?2:1)?[mWin.slice(0,160)]:null;
      L.say(!!mGuard,
            'C8 the Great and Miss overlays are gated on the mate rule NOT having fired, so the ladder is the last word on a move that forces mate against its own mover',
            {shipped:mGuard?mGuard[0].slice(0,120):null,guards:nGuard,want:g2On?2:1});
      // C9 THE BAND NAMES THE LADDER LOOKS UP ACTUALLY EXIST IN THE BAND TABLE. A1..A5 assert the five
      // NUMBERS and never the names, so renaming a band would have silently reverted the -701..-999 rung to
      // the #441 floor with nothing red. This is the assertion the clsByName comment wrongly claimed was
      // unnecessary because the fall-through would be "loud"; it is not loud, so this is the thing that is.
      const bandTbl=(srcC.match(/\[\[1\.3804,"[^"]+","[^"]+","[^"]+"\](?:,\[[^\]]*\])*\]/)||[])[0]||'';
      L.say(/"Mistake"/.test(bandTbl)&&/"Inaccuracy"/.test(bandTbl),
            'C9 the two band names the ladder looks up by name - Mistake and Inaccuracy - are present in the shipped band table, so a rename cannot silently revert a rung to the floor',
            {bandTableHasMistake:/"Mistake"/.test(bandTbl),bandTableHasInaccuracy:/"Inaccuracy"/.test(bandTbl)});
    }
  }

  // ════════ BLOCK B - A REAL DECIDED GAME, END TO END ════════
  // #545 item (82) [jobs/gate-66-declares-two-pool-coverage-it-does-not-have-2026-09-30]: the header claimed "a 3-worker pool
  // and again at ct_pool=1, which is block B's two columns" and there was ONE launch, hard-coding ct_pool '3'. Block B is now
  // a function run TWICE: pool '3' (labels unchanged) and pool '1', the single-worker branch poolWanted() picks for
  // hardwareConcurrency 2 or 3 - real phones, CLAUDE.md's #375 rule. Every pool-1 line carries the suffix below. Its early
  // returns used to leave the WHOLE gate, skipping block E; they now leave only this column.
  const B_WORKERS={};
  const blockB=async(pool,sfx,fail)=>{
  const say=(ok,m,d)=>L.say(ok,m+sfx,d), note=(m)=>L.note(m+sfx);
  const b=await L.launch({geo:L.geoKey({w:375,h:730}),name:'winprob-ladder-pool'+pool+(fail?'-'+fail:''),store:{ct_pool:pool},...(fail?{engineFail:fail}:{})});
  // Count the Workers the page constructs (gate 41's method, #545 item (50)), so the pool-1 column is PROVED to be a
  // different configuration rather than assumed from the store key.
  await b.page.addInitScript(()=>{const Wk=window.Worker;let n=0;window.__ctWorkers=()=>n;
    window.Worker=function(...a){n++;return new Wk(...a);};window.Worker.prototype=Wk.prototype;});
  await b.open();
  note('bundle stamp on the page: '+await b.stamp());
  await b.home(); await b.tile('Review');
  await b.page.locator('textarea').first().fill(R.PGN_OPERA);
  const t0=Date.now();
  await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
  let up=true;
  try{await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});}catch(e){up=false;}
  await b.settle(1200);
  note('import + analysis took '+Math.round((Date.now()-t0)/1000)+' s');
  say(up,'B0 the Opera Game imported and the review summary rendered');
  if(!up){ note('B1..B7 NOT RUN: no summary to read'); await b.close(); return; }

  const nW=await b.page.evaluate(()=>window.__ctWorkers?window.__ctWorkers():null);B_WORKERS[pool]=nW;
  if(pool==='1')say(nW!=null&&B_WORKERS['3']!=null&&nW<B_WORKERS['3'],'B0w PRECONDITION the single-worker column really ran: it constructed fewer Workers than the ct_pool 3 column',{pool1:nW,pool3:B_WORKERS['3']});
  else note('B0w '+nW+' Workers constructed through the analysis at ct_pool '+pool);
  if(fail){const ef=await b.engineFail();const pth=await b.page.evaluate(()=>{const rv=window.__ctReview;return rv&&rv.engine&&rv.engine.path;}).catch(()=>null);
    say(!!ef&&ef.failed>0&&pth==='one','B0r ROUTE the single-worker fallback (sfEval1 on the analysis worker) was taken, not the pool: '+(ef&&ef.failed)+' of '+(ef&&ef.created)+' stockfish workers failed, engine path '+pth,ef);}
  const txt=await b.page.locator('[data-ct="rev-summary"]').innerText();
  // Locate every number by THE WORDS ALREADY ON SCREEN, never by a hook #440 added (#432).
  const accs=[...txt.matchAll(/([\d.]+)%\s*\n\s*ACCURACY/g)].map(m=>parseFloat(m[1]));
  const ROWS=[...L.GRADES];
  const grade={};
  for(const r of ROWS){
    const m=txt.match(new RegExp('\\n'+r+'\\s*\\n\\s*(\\d+)\\s*\\n\\s*(\\d+)'));
    grade[r]=m?{w:+m[1],b:+m[2]}:null;
  }
  const missing=ROWS.filter(r=>!grade[r]);
  // B0b THE PARSE WORKED - again, before anything reads it.
  say(accs.length===2&&missing.length===0,'B0b INSTRUMENT: both accuracies and all ten grade rows parsed off the panel',
        {accuracies:accs,missingRows:missing});
  if(accs.length!==2||missing.length){ note('B1..B7 NOT RUN: panel did not parse'); await b.close(); return; }
  const [accW,accB]=accs;
  note('White grade vector '+JSON.stringify(ROWS.map(r=>grade[r].w))+'  accuracy '+accW+'%');
  note('Black grade vector '+JSON.stringify(ROWS.map(r=>grade[r].b))+'  accuracy '+accB+'%');

  // B1, B2 THE HEADLINE, AND B1 CHANGED AT #491 ON KUNAL'S OWN DECISION [R18 - the old expectation is
  // WITHDRAWN here, in the document that carried it, rather than quietly edited].
  // IT USED TO READ `grade.Blunder.b===0` with the reason "a move made with no winning chances left to lose
  // cannot cost a game that was already gone". That was the pure win-chances reading, and it is the single
  // assertion that stopped EIGHT consecutive builds: it contradicted #441's mate floor, which called the
  // same move a Blunder, and neither side could ship while both were on record (R45's worked example).
  // Desk questions/q-mate-floor-is-allowing-mate-a-blunder, answered 2026-10-04T08:55Z, choice
  // `lichess-ladder`, dissolves it: Lichess charges a Blunder for allowing mate at anything better than
  // 700cp down, and only softens below that. Black stands -649cp before 15...Nxd7 - MEASURED by inverting
  // the app's own published win% formula from the 8.4% the pile recorded, and corroborated by the pile's
  // own "about -6.5 pawns" - so this move is on the >=-700 rung and ONE Black blunder is now the correct
  // and intended reading. B2 is unchanged and still 0: no Black move lands on the Mistake rung.
  // THIS ASSERTION NO LONGER DISCRIMINATES THE LADDER FROM A FLOOR, and block C above is what does; see
  // the reason written at the head of block C.
  say(grade.Blunder.b===1,'B1 Black is charged with exactly ONE blunder - 15...Nxd7, which allows mate from -649cp, on the >=-700 Blunder rung of the decided ladder (#439 also charged 1, for the wrong reason)',{blackBlunder:grade.Blunder.b,rung:'>=-700',decidedBy:'q-mate-floor-is-allowing-mate-a-blunder / lichess-ladder'});
  say(grade.Mistake.b===0,'B2 Black, who is being mated, is charged with NO mistake (#439 charged 1)',{blackMistake:grade.Mistake.b});
  // B3 and the number he actually reads.
  // RE-KEYED AT #550 [run-answers build__1794388896663-a39, Kunal 12 Nov: change the accuracy formula]: the harsh half is floored
  // at 25 and the result takes 10 off (ACC_HARM_FLOOR, ACC_SHIFT), so every accuracy here reads about 10 lower BY DESIGN - measured
  // on t139 edd93ac94af9: Black 78.9, White 87.6, against the old 80 and 90 floors. The claim is unchanged: Black stays far above
  // #439's 62.4 (the softening this block guards) and White stays high; both floors move by the formula's own 10.
  say(accB>=70,'B3 Black accuracy is at least 70% on a game he never had chances in (#439 read 62.4%; 80 before #550\'s a39 minus-10 formula)',{blackAccuracy:accB});

  // B4, B5 THE OTHER HALF OF THE CLAIM: the side that was WINNING must not be softened by this change.
  // Green on #439 as well as on #440 - it is a regression guard, not a discriminator, and it is what stops
  // a later "simplification" of the ladder from quietly excusing the winner's real errors too.
  const wBad=grade.Inaccuracy.w+grade.Miss.w+grade.Mistake.w+grade.Blunder.w;
  say(wBad===0,'B4 White, who won, still has no inaccuracy, miss, mistake or blunder',{whiteBadRows:wBad});
  say(accW>=80,'B5 White accuracy is still at least 80% (#439 read 98%; 90 before #550\'s a39 minus-10 formula)',{whiteAccuracy:accW});
  // B6 LABELS REDISTRIBUTE, THEY DO NOT VANISH. A per-side total that drops would mean moves fell out of
  // the table altogether, which is how a softening change could hide a counting bug inside a good result.
  const sw=ROWS.reduce((a,r)=>a+grade[r].w,0), sb=ROWS.reduce((a,r)=>a+grade[r].b,0);
  /* #550 item (20): with the chess.com grades on (the default) a move with one legal reply is graded Forced and, as on chess.com, left out of the
     ten totals. The Opera game has exactly one: 16...Nxb8, the only reply to 16.Qb8+ - counted here from the position, not assumed, so Black's
     16 graded moves read 15 rows plus that one, and White's 17 are unchanged. */
  const _E=require('../engine-extract.js');const _f16=_E.getLegal(_E.fromFEN('1Q2kb1r/p2n1ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 b k - 1 16')).length;
  const _g2=/label:"Forced"/.test(fs.readFileSync(BUNDLE,'utf8'));const _wantB=16-((_g2&&_f16===1)?1:0);
  say(sw===17&&sb===_wantB&&_f16===1,'B6 every graded move is still counted: White 17 and Black '+_wantB+' rows'+(_g2?' plus 16...Nxb8, the one forced move (one legal reply to Qb8+), which the chess.com grades leave out of the totals':', as on #439'),{whiteTotal:sw,blackTotal:sb,forcedReplies:_f16,grades2:_g2});
  // B7 THE SENTENCE THE CHANGE MADE FALSE. It described the formula #440 replaced, and nothing asserted it
  // before, which is how a wrong sentence survives builds.
  L.say(!/average centipawn loss/i.test(txt)&&/changed your chances of winning/i.test(txt),   // L.say, not the column's say(), so gates/audit/negated-regex-guards.sh still sees this site [#545 item (100) follow-up]
        'B7 the panel no longer explains accuracy as average centipawn loss'+sfx,
        {saysCentipawn:/average centipawn loss/i.test(txt),saysChances:/changed your chances of winning/i.test(txt)});
  await b.close();
  };
  await blockB('3','');
  await blockB('1',' [ct_pool=1]');
  // #555 B1 (jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21): the third
  // column is the REAL single-worker fallback - ct_pool=1 still takes the pool branch with one block (#377) - reached by engineFail 'pool'.
  await blockB('3',' [engineFail pool]','pool');

  // ════════ BLOCK E - THE TWO RUNGS WHERE THE LADDER AND THE OLD FLOOR DISAGREE, READ OFF THE SCREEN ════════
  // [#545, item (56); jobs/the-mate-ladder-has-no-behavioural-assertion-at-a-discriminating-rung-2026-10-07]. Block C pins
  // mateLadder's TEXT; B1 reads a grade, but at -649cp, where the ladder, the #441 floor and #439's linear ladder all say
  // Blunder. These two games put the mate-allowing move on the other two rungs. Both are the Fool's-mate pattern: White
  // gives material away while e2, d1 and f1 still box the king, then f3 and g4?? allow Qh4#. The standing evaluations were
  // MEASURED with the app's own engine file in a page Worker before this block was written (startpos + the moves, White to
  // move before g4): E1's position read -778 at depth 12 and -820 at depth 18, inside the Mistake rung (-701..-999); E2's
  // read -1123 and -1210, inside the Inaccuracy rung (<= -1000). After g4 both read mate 1. The margins are ~80 and ~120
  // from the nearest boundary, so a shallower review search can still land on the stated rung.
  const RUNGS=[
    {id:'E1',want:'Mistake',ply:17,pgn:'[Event "#545 mate rung Mistake"]\n[White "W"]\n[Black "B"]\n[Result "0-1"]\n\n1. a4 e5 2. Ra3 Bxa3 3. b3 Bb4 4. Nh3 d5 5. Ng5 Qxg5 6. Bb2 a6 7. Bxe5 Qxe5 8. f3 Qg5 9. g4 Qh4# 0-1'},
    {id:'E2',want:'Inaccuracy',ply:29,pgn:'[Event "#545 mate rung Inaccuracy"]\n[White "W"]\n[Black "B"]\n[Result "0-1"]\n\n1. a4 e5 2. Ra3 Bxa3 3. b3 Bb4 4. Nh3 d5 5. Ng5 Qxg5 6. Bb2 a6 7. Bxe5 Qxe5 8. Nc3 Qg5 9. Ne4 dxe4 10. f3 Nf6 11. c3 Bd6 12. Qc2 O-O 13. Qd1 Nc6 14. c4 Re8 15. g4 Qh4# 0-1'}];
  for(const g of RUNGS){
    const e=await L.launch({geo:L.geoKey({w:375,h:730}),name:'winprob-rung-'+g.id,store:{ct_pool:'3'}});
    await e.open(); await e.home(); await e.tile('Review');
    await e.page.locator('textarea').first().fill(g.pgn);
    await e.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
    let eu=true;try{await e.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});}catch(x){eu=false;}
    await e.settle(1200);
    L.say(eu,g.id+' PRECONDITION the constructed game imported and the review summary rendered');
    if(!eu){L.note(g.id+' NOT RUN: no summary');await e.close();continue;}
    await R.startReview(e); await R.goPly(e,g.ply); await gsOpen(R,e);   /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19); opened at the rung's ply; the PRECONDITION below is red if the move line is not read */
    const line=await e.page.evaluate(()=>{const l=document.querySelector('[data-ct="rev-move-line"]');return l?l.innerText.replace(/\s+/g,' ').trim():null;});
    // the PLY is asserted before its grade, so a walk that stood on the wrong move cannot pass (#385)
    L.say(!!line&&/\bg4\b/.test(line),g.id+' PRECONDITION the walk stands on White\'s g4, the move that allows Qh4#',{ply:g.ply,line});
    const others=[...L.GRADES].filter(x=>x!==g.want);
    L.say(!!line&&new RegExp('\\b'+g.want+'\\b').test(line)&&!others.some(x=>new RegExp('\\b'+x+'\\b').test(line)),
      g.id+' TC-R40-MATE-RUNGS-RENDERED the pill on g4 reads '+g.want+' - allowing mate from '+(g.want==='Mistake'?'-701..-999':'-1000 or worse')+' is graded by the ladder, not the old always-Blunder floor',{line});
    await e.close();
  }

  // ════════ BLOCK F - EVERY BAND BOUNDARY, GRADED BY THE BUNDLE'S OWN CLASSIFY AND READ OFF THE SCREEN ════════
  // [#549, item (62); jobs/gate-66-block-a-is-27-assertions-that-cannot-fail-2026-09-30, the job's option (1)]. Block A
  // runs this gate's arithmetic, not the bundle's; block B reads ONE game's counts; block E reads two mate rungs. Nothing
  // drove a move to either side of each of the five cut-offs and read the pill. The obstacle the job's skip receipts
  // named - an engine reply drifting a position across a line - is removed rather than fought: the review's Stockfish
  // path reads ct_evalcache (raw white-POV evaluations keyed by the move list, chess.jsx evalCacheKey) BEFORE it searches,
  // so a seeded entry fixes `before` and `after` exactly and the bundle's winDrop -> classify does the grading. bU, aU
  // and ev2W are null, so no engine best move zeroes the loss and neither the Great nor the Miss overlay can fire (Miss
  // needs the mover to stand at +200; White stands at 0 before every graded move). Each pair: White drops 0 -> -X, Black
  // gives it back -X -> 0; only White's plies are asserted. Two filler pairs come first so no graded ply is in the book.
  // F0 proves the seeded entry was READ (its `at` stamp moves on a cache hit), so a review that fell back to the depth-2
  // engine, or a key that did not match, cannot pass as the ladder.
  // THREE CONTROLS, MEASURED AT #549 on trial bundles built from this tree's chess.jsx with one edit each (blocks B and E
  // skipped in a scratch copy, so only blocks A, C and F ran): (1) winDrop returning the RAW centipawn loss - the #441
  // antagonist's sabotage, which kept block A green 27 of 27 - reddens F1..F9 and F11 (10 red; F10 and F12 read Blunder
  // either way); (2) the Stockfish site grading by the pre-#440 linear classifyByLoss reddens F11 alone, the one input
  // where the two ladders disagree; (3) the band table with Good's 8.2096 moved to 9.0 - theFix's "a DIFFERENT band
  // table, not one with none" - reddens F6 (95cp now reads Good) and A0. Records: the CONTROL-RECORD lines at the foot.
  for(const _g2pass of [true,false]){const F_G2=_g2pass&&/label:"Forced"/.test(fs.readFileSync(BUNDLE,'utf8')),FS=_g2pass?'':' [grades-2 off]';   // #550 item (20): once with the chess.com grades (the default), once with ct_grades2='0', the old ladder these pins were written for
    if(!_g2pass&&!/label:"Forced"/.test(fs.readFileSync(BUNDLE,'utf8')))break;   // a bundle with no grades-2 switch has one ladder; one pass covers it
    // [whiteAfter, blackAfter, wantedWhiteGrade|null, cut-off or null], white-POV centipawns; every pair starts where the
    // last one ended. Pairs 2..11 straddle the five cut-offs at eval 0. Pairs 12..14 are TC-R40's own shape, rendered:
    // pair 12 puts White at -700 (not asserted), pair 13 is a 350cp slip from there (drop 5.01 -> Good, where the
    // pre-#440 linear ladder said Blunder), pair 14 is the SAME 350cp slip from 0 (drop 28.39 -> Blunder). So F11 and
    // F12 also go red on a bundle whose ladder is the old centipawn one, which F1..F10 alone cannot see: at eval 0 the
    // two ladders agree by design (the CLS_BANDS amber record).
    const F_P=[[0,0,null],[0,0,null],[-12,0,'Best',15],[-18,0,'Excellent',15],[-36,0,'Excellent',40],[-44,0,'Good',40],
      [-85,0,'Good',90],[-95,0,'Inaccuracy',90],[-154,0,'Inaccuracy',160],[-166,0,'Mistake',160],[-312,0,'Mistake',320],
      [-328,0,'Blunder',320],[-700,-700,null],[-1050,0,'Good',null],[-350,0,'Blunder',null]];
    const F_SANS=['a3','a6','b3','b6','c3','c6','d3','d6','e3','e6','f3','f6','g3','g6','h3','h6','a4','a5','h4','h5','Na3','Na6','Nh3','Nh6','Nb1','Nb8','Ng1','Ng8','Nd2','Nd7'];
    let pg='[Event "#549 band boundaries"]\n[White "W"]\n[Black "B"]\n[Result "*"]\n\n';
    for(let k=0;k<F_SANS.length;k+=2)pg+=(k/2+1)+'. '+F_SANS[k]+' '+F_SANS[k+1]+' ';
    pg+='*';
    const N=F_SANS.length,evW=[0];
    F_P.forEach(([wa,ba])=>{evW.push(wa);evW.push(ba);});
    // the app's evalCacheKey, re-typed: djb2 over the SANs joined by spaces plus the engine token
    let h=5381;const ks=F_SANS.join(' ')+'|sf18c';for(let i=0;i<ks.length;i++)h=((h<<5)+h+ks.charCodeAt(i))>>>0;
    const key='g'+h.toString(36)+'-'+N;
    const nul=n=>new Array(n).fill(null);
    const f=await L.launch({geo:L.geoKey({w:375,h:730}),name:'winprob-bands'+(_g2pass?'':'-g1'),store:{...(_g2pass?{}:{ct_grades2:'0'}),ct_pool:'3',ct_evalcache:JSON.stringify({[key]:{evW,ev2W:nul(N+1),bU:nul(N),aU:nul(N),at:1}})}});
    await f.open(); await f.home(); await f.settle(2500); await f.tile('Review');
    await f.page.locator('textarea').first().fill(pg);
    await f.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
    let fu=true;try{await f.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});}catch(x){fu=false;}
    await f.settle(1200);
    const hit=await f.page.evaluate((k)=>{try{const v=JSON.parse(localStorage.getItem('ct_evalcache')||'{}')[k];return v?{at:v.at,evW:v.evW}:null;}catch(e){return null;}},key);
    const hitOk=fu&&!!hit&&hit.at>1&&JSON.stringify(hit.evW)===JSON.stringify(evW);
    L.say(hitOk,'F0 PRECONDITION the review graded the SEEDED evaluations: the summary rendered and the cache entry was read (at stamp moved, evW unchanged)'+FS,{summary:fu,key,at:hit&&hit.at,evWkept:!!hit&&JSON.stringify(hit.evW)===JSON.stringify(evW)});
    if(!hitOk){L.note('F1..F12 NOT RUN: the seeded evaluations were not the ones graded'+FS);}
    else{
      await R.startReview(f);
      let fn=0;
      for(let p=0;p<F_P.length;p++){
        const [wa,,want0,cut]=F_P[p];if(!want0)continue;fn++;
        const ply=2*p+1, mv=F_SANS[2*p], from=evW[2*p], slip=from-wa;
        /* #550 item (20): with the chess.com grades on (the default, ct_grades2 unset) the band row is RE-DERIVED here from the design's own
           rules (docs/grade-boundaries-design-2026-11-10, quoted at chess.jsx GRADES2) and the winning-chances curve, not read from the
           bundle: no engine move is seeded (bU null), so no move is Best; a MISS when Black's previous move dropped 12 or more, this one 8 or
           more and White still has 20 or more; else by the drop - under 3 Excellent, 6 Good, 10 Inaccuracy, 25 Mistake, else Blunder. The
           mate rung row (-1050) keeps its pin: the mate ladder decides it before any band. The old ladder's pins still hold with the
           switch off, which block F2 below runs. */
        const wp=(cp)=>50+50*(2/(1+Math.exp(-0.00368208*cp))-1);
        const want=(()=>{if(!F_G2||wa<=-1000)return want0;const d=wp(from)-wp(wa);const pd=p>0?(wp(-evW[2*p-1])-wp(-evW[2*p])):0;
          if(d>=8&&pd>=12&&wp(wa)>=20)return 'Miss';return d<3?'Excellent':d<6?'Good':d<10?'Inaccuracy':d<25?'Mistake':'Blunder';})();
        await R.goPly(f,ply);await gsOpen(R,f);   /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19); it stays up once open */
        const line=await f.page.evaluate(()=>{const l=document.querySelector('[data-ct="rev-move-line"]');return l?l.innerText.replace(/\s+/g,' ').trim():null;});
        const onPly=!!line&&new RegExp('^'+(p+1)+'\\. '+mv+'\\b').test(line);
        const others=[...L.GRADES].filter(x=>x!==want);
        const ok=onPly&&new RegExp('\\b'+want+'\\b').test(line)&&!others.some(x=>new RegExp('\\b'+x+'\\b').test(line));
        // the ply is part of the assertion, so a walk that stood on the wrong move cannot pass (#385)
        L.say(ok,'F'+fn+' TC-R40 at eval '+from+' a '+slip+'cp slip'+(cut?' ('+(slip<cut?'under':'over')+' the '+cut+'cp cut-off)':'')+' renders '+want+' on '+(p+1)+'. '+mv+' - graded by the bundle\'s winDrop and '+(F_G2?'the chess.com grades':'classify')+FS,{ply,line,onPly,want0});
      }
    }
    await f.close();
  }
  await blockG();
  await blockH();   /* batch 17 B6, QA40 */
  await blockI();   /* batch 17 B6, QA42 */
});
// THE CONTROL RECORD gates/control-audit.js READS [#546 item (89)]. #545 measured this control and deferred the line so its gated
// tree would not change; its trial bundle did not survive its container, so it was REBUILT from the recipe at #546 with
// gates/build.sh + CT_OUT (app.js untouched) and re-run against this file at a35524b, whose L.say set is today's.
// CONTROL-RECORD: a35524b 2026-10-30 total=52 red=4 scope=trial:082e9b529698 how=mateLadder returns the old always-Blunder floor - E1 and E2 read Blunder on g4 instead of Mistake and Inaccuracy, and block C's instrument pins C0 and C0b go red on the changed helper shape [rebuild of #545's 60c7535e7880]
// CONTROL-RECORD: 94d9a75 2026-11-06 total=49 red=10 scope=trial:4b8c7cd5f708 how=#549 item (62): winDrop returns the raw centipawn loss (chess.jsx, search "return Math.max(0,winPct(b)-winPct(a))"), blocks B and E skipped - F1..F9 and F11 red, block A green
// CONTROL-RECORD: 94d9a75 2026-11-06 total=49 red=1 scope=trial:d51fa607a531 how=#549 item (62): the Stockfish site grades by clsByName(classifyByLoss(loss)) instead of classify(_wd), blocks B and E skipped - F11 red alone
// CONTROL-RECORD: 94d9a75 2026-11-06 total=26 red=2 scope=trial:eda7c506ed32 how=#549 item (62): CLS_BANDS Good cut-off 8.2096 -> 9.0, blocks B and E skipped - A0 and F6 red (A1..A26 NOT RUN behind A0)
// CONTROL-RECORD: a64d5cc 2026-11-07 total=74 red=1 scope=trial:acc4a47fdf83 how=#549 run fix: matesMover removed from gradeDrillMove only (the fourth grading site) - C7 red alone; head bundle cce851cd1571 74/0
// CONTROL-RECORD: 00ecd5b 2026-11-12 total=87 red=2 scope=trial:a7b7167ba9bf how=#550 item (20) re-key: CLS_BANDS2's Excellent cut-off 3 -> 4 and the mate guard removed from the grades-2 overlay entry (chess.jsx, search "if(_G2&&cls.label") - F3 (36cp now reads Excellent) and C8 (one guard of two) red; on 10a6845dd946 87/0
// CONTROL-RECORD: f1739c2 2026-11-12 total=87 red=4 scope=trial:c09b5c0136bc how=#550 a39 re-key of B3/B5 (70 and 80): ACC_SHIFT 10 -> 25 (chess.jsx, search "const ACC_SHIFT=") - B3 (63.9) and B5 (72.6) red at both pool sizes; on t139 edd93ac94af9 87/0; main's #549 bundle 3ab724514641 74/0 (a regression guard, green before as after)
// CONTROL-RECORD: d76455f2 2026-12-03 total=87 red=28 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - Block E's PRECONDITION and rung lines and Block F's rows red at 375x730 (no move line); the re-key 87/0 on 47c224e35e5c
// CONTROL-RECORD: fcec73f6 2026-12-08 total=87 red=1 scope=trial:3f90c335d9dd how=#555 B2 (jobs/delete-the-drills-dead-local-quick-grade-path-and-gate-17s-drill-grade-arithmetic-2026-12-01): THE TREE BEFORE (4b19a401's chess.jsx, the drill's quick grade still a fourth grading site) - C7 red (5 and 5 against 4); the deletion (trial ae5c10b7f4db) 87/0
// CONTROL-RECORD: 1ce530d1 2026-12-08 total=97 red=1 scope=trial:86e9c640293b how=#555 B1 (jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21) block B's third column, engineFail 'pool': a trial bundle of the #555 tree (src 5f2842350804) whose sfEval1 fallback searches depth 6 instead of 16 (the pool untouched) - red: only B4 [engineFail pool] (White, who won, picks up a bad row: whiteBadRows 1); the pool 3 and ct_pool=1 columns, the ROUTE line, blocks A, C and E green. A thin margin (one line) because the Opera Game's grades are robust to a shallow search; the control still crosses a line only the new column reads. The unmutated tree reads 97/0 (base bundle b27a22462f41)
// CONTROL-RECORD: c5a6f162 2026-12-14 total=103 red=3 scope=trial:c7463942db7b how=batch 17 B4 QA11 (jobs/gate-66-block-a-is-27-assertions-that-cannot-fail-2026-09-30, the accuracy half): moveAcc's decay 0.04354 -> 0.04 (chess.jsx, search "103.1668*Math.exp(-0.04354") - red: G1 at X=100 (58.5 shown, 56.2 wanted) and X=300 (24.6 against 21.4), and A0 (the provenance read of the constant); block B's accuracy bands B3/B5 stay green on it; the head trial e2c4137dc934 103/0
// CONTROL-RECORD: c5800fd3 2026-12-15 total=4 red=2 scope=env:CT_G66_H_ONLY=1 how=batch 17 B6 QA40, block H on trial 5d258851cad9: ONE THRESHOLD MOVED - CLS_BANDS2's Inaccuracy edge 10 -> 12, so the 10.96 drop grades Inaccuracy and the c2 card leaves: H1 red ('Card 1 of 2') and H2 red (d2, f2 on screen); H0 and zero errors green. The fix trial 90ff164fb870 reads 4/0 (and the whole gate 107/0)
// CONTROL-RECORD: 3d65f34c 2026-12-15 total=102 red=2 scope=trial:72cd889a937b how=batch 17 B6 QA41, the whole gate on the text without A6..A10: the Mistake band 26.4635 -> 26.4636 (the 1e-4 error A6..A10 were written for) - A5 PROVENANCE and A27 red; the A10 note reads 320cp, inside the old 0.01cp tolerance, so the deleted line would have stayed green. Fix trial 90ff164fb870: 102/0
// CONTROL-RECORD: 3d65f34c 2026-12-15 total=102 red=2 scope=trial:5d258851cad9 how=batch 17 B6 QA40 at kunal761 (block H moved there in this commit), the whole gate: CLS_BANDS2's Inaccuracy edge 10 -> 12 - H1 red ('Card 1 of 2') and H2 red (d2, f2 on screen); every other line green. Block H alone (CT_G66_H_ONLY=1) on the fix trial at kunal761: 4/0
// CONTROL-RECORD: 111fa160 2026-12-15 total=6 red=1 scope=env:CT_G66_I_ONLY=1 how=batch 17 B6 QA42, block I on trial dd645cc0f474: the fallback's drop halved (_wd2=winDrop(...)*0.5) - I1 red, Black reads Excellent 2, Good 1, Inaccuracy 1, Mistake 0 (want 1, 1, 1, 1); I0, I2, I3 and zero errors green. Fix trial a00b8ac657fb: 6/0 (with the font pin), whole gate 107/0
// CONTROL-RECORD: 111fa160 2026-12-15 total=6 red=1 scope=env:CT_G66_I_ONLY=1 how=batch 17 B6 QA42, block I on trial 706053777891: the fallback's move accuracy broken (_ma2=moveAcc(_wd2+5)) - I3 red, White reads 69.8 not 90; the grade lines green (the bands are untouched)
// CONTROL-RECORD: 508f875f 2026-12-22 total=110 red=36 scope=trial:00522b1bec02 how=batch 18 B7 QA11, the whole gate (no block skipped; the deferred re-measure of 94d9a75's 49-line record): winDrop returns the raw centipawn loss (chess.jsx, search "return Math.max(0,winPct(b)-winPct(a))" -> b-a) - red: B1..B4 in all three columns, F1..F7 and F11 in both F columns, G1 x2, G2, H1, H2, I1; all 19 block-A PASS lines GREEN on it (the job's finding, re-measured). Head trial ef45a8b45c90 (src 4ad8feeb3fae) 110/0
// CONTROL-RECORD: 508f875f 2026-12-22 total=110 red=9 scope=trial:3b76be59a23a how=batch 18 B7 QA11, the whole gate: the linear ladder - the Stockfish site grades clsByName(classifyByLoss(loss)) instead of classifyMove(_wd,_wasBest,_nLeg,_G2) (chess.jsx sfGradePly) - red: B6 in all three columns (the forced move is no longer Forced), F1, F3, F5, F7 and F11 (classic column) and F11 (grades-2 column); all 19 block-A PASS lines green
// CONTROL-RECORD: 508f875f 2026-12-22 total=92 red=2 scope=trial:d4ddbf014b13 how=batch 18 B7 QA11, the whole gate: CLS_BANDS Good cut-off 8.2096 -> 9.0 - red: A0 (the band table no longer parses as five decimals, so A1..A27 are NOT RUN behind it, which is why the total is 92 and not 110) and F6 (95cp renders Inaccuracy in the classic column)
// CONTROL-RECORD: 508f875f 2026-12-22 total=110 red=1 scope=trial:0835c889cecb how=batch 18 B7 QA11, the accuracy formula changed: gameAcc's harmonic floor ACC_HARM_FLOOR 25 -> 0.01 (chess.jsx, search "const ACC_HARM_FLOOR=") - red: G2 alone (White 43.5, Black 36.1 against 51.4 and 44, exactly the note's noFloor prediction); B3, B5, G1 x2 green, so nothing before G2 could see it
// CONTROL-RECORD: 508f875f 2026-12-22 total=110 red=1 scope=trial:3cd2408e0cd9 how=batch 18 B7 QA11, the accuracy formula changed: gameAcc's weighted half replaced by a plain mean (chess.jsx, search "const weighted=") - red: G2 alone (White 48.8, Black 48.8 against 51.4 and 44, the note's plainMean prediction); B3, B5, G1 x2 green
