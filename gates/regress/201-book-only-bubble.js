'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: every ply is a book ply, so no engine grade enters the bubble it reads.
// gates/regress/201-book-only-bubble.js - THE REVIEW SUMMARY IS HONEST ABOUT A GAME THAT NEVER LEFT THE OPENING BOOK.
// [RE-KEYED RV69, #557 batch 18: the speech bubble is gone and its words are part of Coach's take (chess.jsx takeParts since RV85), so every line below reads the take, once, and holds that no
// second box stands beside it. What must be said is unchanged: the moves were all book, none was graded, no list that is not there, no claim of accuracy.]
// #553, batch 14 entry 38, jobs/a-review-of-a-book-only-game-says-the-key-moments-below-show-where-it-turned-and-there-are-none-2026-11-19,
// story US-R211, case TC-R301. Amber flags/amber-553-book-only-bubble-not-lost.
//
// WHY: antagonist B on #551: Pass & Play 1.e4 Nc6 2.d4 d5, resign, Review: Coach's take said "Nothing to score yet: the game never left the
// opening book" and the bubble under it said "A tough one. The key moments below show where it turned." with no key moments anywhere.
// STATE BEFORE THIS BUILD: batch 13 (TC-R251c in gate 169) fixed the LOST branch only; a book-only game that was WON or DRAWN fell through
// revBubble to "Solid, accurate game throughout." - a claim of accuracy about moves nothing graded, beside a Coach's take saying nothing was
// scored. This build adds the branch (chess.jsx revBubble): no graded move and not lost -> "Your moves all came from the opening book, so
// none was graded. Start the review to step through the game."
// Since this batch a book move graded Mistake, Blunder or Miss ends the book (BOOK_BREAKS), so a game where every move is sound book is the
// only game that reads this way; a game with a graded move never does (the last check below).
//
// WHAT IT READS: the bundle under test (CT_APP), a three-move-a-side book game (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5) reviewed from the games list as
// White, as a LOSS (0-1), a WIN (1-0) and a DRAW (1/2-1/2), at kunal761 and 320x568. The take is found by its own label, a second box by WHAT IT WAS (the speech-bubble
// glyph and its sentence), never by a hook. TC-R301a PRECONDITION White reads "Not scored" and Coach's take says the game never
// left the book. TC-R301b the take says all moves were book and what to do next, and points at no list ("key moments", "below show", "See them
// below"), and does not claim accuracy ("accurate"). TC-R301c the Opera Game (graded moves) never reads as a book game.
// CONTROL-RECORD: df02593e 2026-12-01 total=17 red=4 scope=trial:3bcaba4d348b how=#554 B2 item 38 back-fill from the grading machine (gates/pairs/jobs/a-review-of-a-book-only-game-says-the-key-moments-below-show-where-it-turned-and-there-are-none-2026-11-19.json): break book-branch-for-not-lost-gone, the new branch is removed: a won or drawn game with nothing graded falls through to 'Solid, accurate game throughout.' again - situation ? of: kunal761 2 FAIL, se 320x568 2 FAIL; real kunal761 5/5, se 320x568 5/5
// CONTROL-RECORD: df02593e 2026-12-01 total=17 red=2 scope=trial:911b917fc5f5 how=#554 B2 item 38 back-fill from the grading machine (gates/pairs/jobs/a-review-of-a-book-only-game-says-the-key-moments-below-show-where-it-turned-and-there-are-none-2026-11-19.json): break lost-says-key-moments-below, the lost branch says 'A tough one. The key moments below show where it turned.' again, with no key moments to show - the defect as found - situation ? of: kunal761 1 FAIL, se 320x568 1 FAIL; real kunal761 5/5, se 320x568 5/5
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=17 red=4 scope=trial:f80212cde4a1 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-review-of-a-book-only-game-says-the-key-moments-below-show-where-it-turned-and-there-are-none-2026-11-19.json, break book-branch-for-not-lost-gone: a won or drawn game with nothing graded is told 'Solid, accurate game throughout.' again (re-made at RV69: the words are part of Coach's take now) - red: TC-R301b; the real code (bundle c194980422d9) 17 of 17 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=17 red=2 scope=trial:964978e7b0eb how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-review-of-a-book-only-game-says-the-key-moments-below-show-where-it-turned-and-there-are-none-2026-11-19.json, break lost-says-key-moments-below: a lost game of book moves is told 'The key moments below show where it turned.' again, with no key moments to show - the defect as found (re-made at RV69) - red: TC-R301b; the real code (bundle c194980422d9) 17 of 17 in the same run
const L=require('../lib');
const RV=require('../drive/review');
const mk=(res)=>'[Event "gate 201"]\n[White "Bookwhite201"]\n[Black "Bookblack201"]\n[Result "'+res+'"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 '+res;
const CASES=[['lost','0-1','loss'],['won','1-0','win'],['drawn','1/2-1/2','agreed']];
const ACCT=(u,pgn,white,black,wr)=>({ct_acctask_swept:'1',ct_accts:['cc:'+u],ct_acctgames:{['cc:'+u]:[{src:'cc',acct:u,pgn,white,black,wr,tc:'blitz',date:Date.now()-86400000}]},ct_pool:'3',ct_bril_reset_v1:'1'});
const LIST=/key moments|below show|(Step through|See) (it|them) below|blunders? below\./;
const sumRead=(b)=>b.page.evaluate(()=>{const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
  const bub=[...document.querySelectorAll('[data-ct="rev-summary"] div')].find(d=>d.children.length===2&&(d.firstElementChild.textContent||'').trim()==='\u{1F4AC}');
  const s=document.querySelector('[data-ct="rev-summary"]');const c=s&&[...s.querySelectorAll('div,b,span')].find(d=>(d.textContent||'').trim()==="Coach's take");   /* RV44 (#557): the label is inline at the head of the take's line now; its words are the rest of that line */
  return {bub:tx(bub&&bub.lastElementChild),coach:c?((c.parentElement&&c.parentElement.textContent)||'').replace(/^\s*Coach.s take/,'').replace(/\s+/g,' ').trim():null,acc:tx(document.querySelector('[data-ct="rev-acc-w"]'))};});
const openFromList=async(b)=>{await b.tile('Review');await b.settle(700);await b.page.locator('[data-ct="game-row"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});await b.settle(1500);};
const SAY='Nothing to score yet: the game never left the opening book. Start the review to step through the game.';
L.run(async()=>{
  for(const geo of ['kunal761','se']){
    for(const [nm,res,wr] of CASES){
      const G=geo+' '+nm+' ';
      const b=await L.launch(L.geoOpts({geo,name:'g201-'+nm+'-'+geo,store:ACCT('bookwhite201',mk(res),'Bookwhite201','Bookblack201',wr)}));await b.open();let ok=true;
      try{await openFromList(b);}catch(e){ok=false;L.note('201 '+nm+' '+String(e).slice(0,120));}
      const r=ok?await sumRead(b):null;
      L.say(ok&&!!r&&/^-/.test(r.acc||'')&&/never left the opening book/.test(r.coach||''),G+'TC-R301a PRECONDITION the book-only game ('+nm+') reviewed as White: White is "Not scored" ('+(r&&r.acc)+') and Coach\'s take says the game never left the book',r);
      if(r&&r.coach)L.say(r.coach===SAY&&!r.bub&&!LIST.test(r.coach)&&!/accurate/i.test(r.coach),G+'TC-R301b the summary says the moves were all book and what to do next, once, points at no list and claims no accuracy: "'+r.coach+'"'+(r.bub?' - and beside it a second box: "'+r.bub+'"':''),r);
      if(nm==='won'&&process.env.CT_G201_SHOT){await b.page.evaluate(()=>{const bub=document.querySelector('[data-ct="sum-coach"]');if(!bub)return;const q=bub.getBoundingClientRect();const d=document.createElement('div');d.style.cssText='position:fixed;pointer-events:none;z-index:99999;border:2px solid red;left:'+(q.left-3)+'px;top:'+(q.top-3)+'px;width:'+(q.width+6)+'px;height:'+(q.height+6)+'px';document.body.appendChild(d);});await b.shot(process.env.CT_G201_SHOT+'-'+geo);}
      await b.close();}
    {const G=geo+' graded ';
     const b=await L.launch(L.geoOpts({geo,name:'g201-opera-'+geo,store:ACCT('dukekarlcountisouard99',RV.PGN_OPERA,'Jsmiller1112','DukeKarlCountIsouard99','loss')}));await b.open();let ok=true;
     try{await openFromList(b);}catch(e){ok=false;L.note('201 opera '+String(e).slice(0,120));}
     const r=ok?await sumRead(b):null;
     L.say(ok&&!!r&&!!r.coach,G+'TC-R301c PRECONDITION the Opera Game (graded moves) shows Coach\'s take',r);
     if(r&&r.coach)L.say(!/opening book/.test(r.coach)&&!/none was graded/.test(r.coach)&&!r.bub,G+'TC-R301c a game with graded moves never reads as a book game, and one box says it: "'+r.coach+'"',r);
     await b.close();}
  }
},'201-book-only-bubble');
