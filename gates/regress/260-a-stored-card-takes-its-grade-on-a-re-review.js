'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the shorter-phone column (kunal, 375x679) and his phone (kunal761): its assertions read the app's stored cards and their grades, which the screen size does not change; it was written there and kept.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: game 1 of the kunal-40 corpus (CT_G260_GAME picks another), from its RECORDED engine output, at kunal761.
//   NEVER VISITS: games 2-40, a live engine pass, a card captured at a position this build no longer captures, a card synced from another
//   device.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: it re-reviews a game and reads the grade the cards take.
// gates/regress/260-a-stored-card-takes-its-grade-on-a-re-review.js - A MISTAKES CARD SAVED BEFORE THE REVIEW CARRIED ITS GRADE TAKES IT WHEN
// THAT GAME IS REVIEWED AGAIN, SO HOME'S RE-CHECK LEAVES IT ALONE. US-R255 / TC-R482..TC-R483.
//
// WHY [#554 B2, jobs/a-mistakes-card-stored-with-its-played-move-can-be-dropped-by-the-home-screens-regrade-2026-11-24, its outcome's
// notCovered: "the re-review upgrade (an already-stored card gaining wc) has no gate case"]: #553 made the review stamp each card it captures
// with its own win-chance grade (wc), so Home's re-check pass (ct_regrade550, which re-grades only a card with no wc, from a quick search of
// its own, and drops what it does not call Mistake or Blunder) skips it. Cards saved by an earlier build have no wc; the merge in the review's
// capture (chess.jsx, setMyMistakes after caps: `if(!x.wc&&f.wc)patch.wc=f.wc`) gives such a card the review's grade when its game is
// reviewed again. Gate 244 covers new cards; nothing covered that patch, so removing it was green everywhere.
// WHAT IT READS: the bundle under test (CT_APP), at kunal761. Game 1 of gates/fixtures/kunal/kunal-40.pgn, stored under cc:kunal2023 and
// opened from the games list with its RECORDED engine output seeded (gate 244's route, the cache path). Launch A reviews it on an empty
// store and reads the cards it captures. Launch B seeds those same cards WITHOUT wc (as an earlier build stored them), leaves Home at once,
// reviews the game again and reads the store; then reloads (the app opens on Home) and waits for the re-check pass's record.
//  TC-R482 DENOMINATOR launch A captured at least one card; launch B's seeded cards were all still in the store, none carrying wc, when the
//          review was opened (so the upgrade, not a fresh capture, is what is read). Then every seeded card carries the review's grade
//          (wc.src 'review') after the re-review, and the store holds no duplicate of it.
//  TC-R483 after the reload the re-check pass ran to its end (its record is written) and checked 0 cards, and every seeded card is still there.
// KNOW ITS LIMIT: one game; the seeded cards are the ones this bundle captures, so it says nothing about a card an old build stored at a
// position this build no longer captures (that card has no match in the review and keeps no wc, by design - a41 re-checks it).
// ON THE FIX: 8 pass, 0 fail on trial 2657a0e44de7 (the lead head 02cbe6f0, which carries #553's patch), 1 Dec 2026: 8 cards captured
// from game 1, all 8 re-graded 'review' on the re-review, the reopened Home's pass had nothing to check (no record), 8 of 8 kept.
// CONTROL-RECORD: 3ccfbead 2026-12-01 total=8 red=3 scope=trial:4dcb10d4a39f how=#554 B2 the merge patch `if(!x.wc&&f.wc)patch.wc=f.wc;` removed (pairs break 260-a-re-review-leaves-a-stored-card-ungraded): TC-R482 'every seeded card carries the review grade' 0 of 8; TC-R483 the pass checked 8 and dropped 1 (Kh6, a review-graded Mistake), 7 of 8 kept
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=8 red=3 scope=trial:d07297f57501 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-mistakes-card-stored-with-its-played-move-can-be-dropped-by-the-home-screens-regrade-2026-11-24--554.json, CHECKED at base 52c47fe5; the real tree bundle 1f8a406aef5e): break a-re-review-leaves-a-stored-card-ungraded, the review's merge no longer copies its wc onto a card already stored without one, so the re-reviewed cards stay ungraded and Home's pass re-checks them (it dropped Kh6 on the control) - the gate's one run over every situation
const L=require('../lib');const RV=require('../drive/review');
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8');
const REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
const GAMES=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const G=GAMES[+(process.env.CT_G260_GAME||0)];
const readSt=(b)=>b.page.evaluate(()=>{let m=null,r=null;try{m=JSON.parse(localStorage.getItem('ct_mymistakes')||'null');}catch(e){}try{r=JSON.parse(localStorage.getItem('ct_regrade550')||'null');}catch(e){}return {m:m||[],r};});
const key=c=>c.fen+'|'+c.uci;
async function review(b,fx){await RV.toList(b);
  await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[fx.key,fx.entry]);
  const rows=b.page.locator('[data-ct="game-row"]');await rows.nth(0).scrollIntoViewIfNeeded();await rows.nth(0).click();
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(900);
  return b.page.evaluate(()=>{const rv=window.__ctReview;return {path:rv&&rv.engine&&rv.engine.path,plies:rv&&rv.plies?rv.plies.length:-1};});}
L.run(async()=>{
  const fx=REC.games[tag(G,'Link')];
  const store0={ct_pool:'3',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':[{src:'cc',acct:'kunal2023',pgn:G,white:tag(G,'White'),black:tag(G,'Black'),wr:'win',tc:'blitz',date:Date.now()-3600000}]}};
  // A: what this bundle captures from the game on an empty store
  let capA=[],rA=null;
  {const b=await L.launch({geo:'kunal761',name:'g260a',store:store0});await b.open();await b.tile('Review');await b.settle(800);
    try{rA=await review(b,fx);capA=(await readSt(b)).m;}catch(e){L.note('launch A threw: '+String(e.message||e).slice(0,140));}
    L.say(!!rA&&rA.path==='cache'&&rA.plies===fx.plies&&capA.length>0&&capA.every(c=>c.played&&c.wc&&c.wc.src==='review'),'TC-R482 DENOMINATOR launch A reviewed game 1 from its recorded output and captured '+capA.length+' card(s), each with its played move and the review grade',{rA,cards:capA.map(c=>c.played+' '+c.label+' '+JSON.stringify(c.wc))});
    L.say(b.errs.length===0,'TC-R482 launch A zero app errors',b.errs.slice(0,3));await b.close();}
  // B: the same cards as an earlier build stored them (no wc), the game reviewed again
  const seeded=capA.map((c,i)=>{const o={...c};delete o.wc;o.ts=1791000000000+i;return o;});
  // Home's pass would re-grade the seeded cards the moment the app opens (it opens on Home), before the review can be reached, so in this
  // first visit its engine file is refused: the pass's handshake fails and it stops for the session. The review below takes its recorded
  // output (the cache path) and needs no engine. The route is lifted before the reload, where the pass is the thing under test.
  const SF=/stockfish-18-lite-single\.js(\?|$)/;let refused=0;
  const b=await L.launch({geo:'kunal761',name:'g260b',store:{...store0,ct_mymistakes:seeded}});
  await b.page.context().route(SF,r=>{refused++;return r.abort();});
  await b.open();await b.tile('Review');await b.settle(800);
  const s0=await readSt(b);const k0=new Map(s0.m.map(c=>[key(c),c]));
  L.say(seeded.length>0&&seeded.every(c=>k0.has(key(c))&&!k0.get(key(c)).wc),'TC-R482 PRECONDITION before the re-review the '+seeded.length+' seeded card(s) are all in the store and none carries wc ('+seeded.filter(c=>k0.has(key(c))&&!k0.get(key(c)).wc).length+' of '+seeded.length+')',s0.m.map(c=>c.played+' wc='+!!c.wc));
  let rB=null;try{rB=await review(b,fx);}catch(e){L.note('launch B review threw: '+String(e.message||e).slice(0,140));}
  const s1=await readSt(b);
  const up=seeded.map(c=>s1.m.filter(x=>key(x)===key(c)));
  L.say(!!rB&&rB.path==='cache'&&seeded.length>0&&up.every(a=>a.length===1&&a[0].wc&&a[0].wc.src==='review'&&a[0].wc.g===a[0].label),'TC-R482 after the re-review every seeded card carries the review grade, once ('+up.filter(a=>a.length===1&&a[0].wc&&a[0].wc.src==='review').length+' of '+seeded.length+')',up.map(a=>a.map(x=>x.played+' '+JSON.stringify(x.wc||null))));
  await b.page.context().unroute(SF);L.note('launch B: the engine file was refused '+refused+' time(s) before the re-review');
  await b.page.reload();await b.settle(1500);
  let s2=null;for(let i=0;i<120;i++){await b.settle(500);s2=await readSt(b);if(s2.r&&s2.r.at)break;}
  const kept=seeded.filter(c=>s2.m.some(x=>key(x)===key(c)));
  // the pass writes its record only when some card lacks wc; with every card upgraded there is nothing to do and no record - both read as 0 checked
  const checked=s2.r&&s2.r.at?s2.r.checked:0;
  L.say(checked===0,'TC-R483 the re-check pass on the reopened Home checked '+checked+' card(s) (record '+JSON.stringify(s2.r)+'): none of the re-reviewed cards is re-graded',s2.r);
  L.say(seeded.length>0&&kept.length===seeded.length,'TC-R483 every seeded card is still in the deck after Home ('+kept.length+' of '+seeded.length+')',seeded.filter(c=>!kept.includes(c)).map(c=>c.played));
  L.say(b.errs.length===0,'TC-R482 launch B zero app errors',b.errs.slice(0,3));await b.close();
},'260-a-stored-card-takes-its-grade-on-a-re-review');
