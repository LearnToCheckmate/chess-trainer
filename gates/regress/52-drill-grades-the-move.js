// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: its fixture's equality needs no engine (its own header says why).
// regress/52-drill-grades-the-move.js   TC-R147 (US-R108): the mistakes drill must GRADE the move the player
// actually made, not string-match it against the one move it stored.
//
// AUTHORED BY THE TEST-AUTHORING LANE (docs/patch-drill-accepts-one-move-only-2026-09-28) for
// jobs/drill-accepts-one-move-only, P0, raised by Kunal 2026-09-20:
//   "This is the second time that I solve this position, but last time it told me the solution that was
//    correct was moving rook to d8 from f8. Now it's telling me to move the queen in the exact same
//    position. Why are there two different suggestions, there can only be one best move."
// LANDED AT #549 item (97) with the grading it guards, rebuilt from the copy held at 67ca361 (#459); no build
// shipped it before (gates/held-trees.tsv #456/#457/#459). Cite code by IDENTIFIER: `matchesLine` and
// `gradeDrillMove` in chess.jsx, and puzzleFromMistake's `_lichessObj(g,[m.uci]`, which builds every `mine:` card
// with EXACTLY ONE solution.
//
// THE FIXTURE, AND WHY ITS EQUALITY NEEDS NO ENGINE. 6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w: TWO WHITE ROOKS BEAR ON
// THE SAME UNDEFENDED QUEEN. d1d5 (Rdxd5) is the stored solution; h5d5 (Rhxd5) wins the identical queen on the
// identical move. g2g3 is a quiet move that leaves the queen on the board, h5h7 hangs a rook to the king, so the
// gate can tell "graded" from "accepted everything". All four are non-mating, so none passes through the
// `isMate` hatch that already accepted a different mate.
//
// WHAT CHANGED AGAINST 67ca361's COPY, AND WHY:
//   - THE ROUTE. "find the move you missed" is gone from the app; the drill is entered as gate 50 enters it
//     (tile-ic-analyze, then "Practice your mistakes"), and the verdict is read from its own data-ct, pz-msg.
//   - C7/C7b WERE "the verdict box does not clip" AND THAT CONTRADICTED KUNAL'S ANSWER
//     (contradictions/gate-52-c7b-against-kunals-fixed-reserve-and-scroll-answer-2026-10-06). Since #547 the drill
//     verdict floats over the goal card at that card's size and scrolls ("Don't change the size just allow the
//     player to scroll through the text"; float chosen on questions/drill-verdict-float-or-slot-2026-10-10). So
//     C7/C7b now assert what that design promises, the recommendation that document made: ONE full line of the
//     box's own type painted at rest, a REAL scroller wherever it overflows, and the LAST character reached after
//     actually scrolling it. [Batch 18 LY26: the verdict is in the white bubble over the card now, and the same three are asserted there, every
//     character and not only the last, with C7d: over no square of the board.] C9 is the board: it must not move when a graded verdict lands (gate 50's rule, on
//     the sentences this build adds rather than gate 50's own).
//   - C5b/C1b: a GRADED accept must RETAIN the card (#457 ground 2, "the ground with the worst consequence") and a
//     real solve must still remove it. C10: a card the depth-2 search cannot grade honestly (the benchmark's own
//     position, where it rates the stored Qb4+ a Mistake and Kunal's game Mistake cxb5 best) falls back to the flat
//     string, so his own mistake is never told it is the best move.
// C6 (the lichess: leak guard) stays a NOTE, for the reason its comment gives. C8 (the eval bar) is ASSERTED since #554 (C8a..C8e).
// THE GRADER SHIPS SWITCHED OFF (#549, jobs/drill-accepts-one-move-only after job (106)'s measurement: the depth-3
// grade disagrees with the review on 84.8% of 132 cards). So every C assertion runs with ct_drill_grade='1' SEEDED
// into localStorage by L.launch's addInitScript (`store`), and the D block below runs with NOTHING seeded and asserts
// the default is the pre-(97) drill to the character: only the stored move solves, anything else reads the old
// "isn't it" sentence on the first and the second try, and the card is kept. The D block is red on 2f4e07a's bundle,
// which grades by default.
// #555 B2 (jobs/delete-the-drills-dead-local-quick-grade-path-and-gate-17s-drill-grade-arithmetic-2026-12-01): THE QUICK GRADE IS DELETED from chess.jsx with its ct_drill_grade switch, so the lines that
// asserted it with the switch seeded are dropped: C2, C3, C4, C4b, C5, C5b and C5c (the grader's accepts, bands and consequence clauses),
// and nothing seeds ct_drill_grade any more. What the drill does now is what the D block asserted as 'switch OFF' - only the stored move
// solves, the flat or say-why sentence otherwise, the card kept - and the E block's alt2 accept (the deep review's own second move and
// band), both unchanged. The C7/C7b/C9 sweep's ACCEPTED verdict is now that alt2 accept (STORE2) rather than the deleted grader's.
// Geometries: the content assertions run at kunal761 (Kunal's phone, R19); the C7/C7b/C9 sweep runs THE DRILL
// SEVEN plus kunal761. CT_GEO52=<name,...> narrows the sweep and the run says so.
// CONTROL-RECORD: 5f16aab 2026-11-07 total=27 red=2 scope=env:CT_GEO52=kunal761 how=bundle 25c7ed8b7f68 (13e1513 chess.jsx, grades by default) - D2 D3 red
// CONTROL-RECORD: 5f16aab 2026-11-07 total=27 red=2 scope=env:CT_GEO52=kunal761 how=bundle 3e9304792cb5 (the fix with DRILL_GRADE_DEFAULT=true) - D2 D3 red
// CONTROL-RECORD: 5f16aab 2026-11-07 total=27 red=3 scope=env:CT_GEO52=kunal761 how=bundle 319b07f98fad (default on, graded accept disabled) - C2 D2 D3 red
// CONTROL-RECORD: 5f16aab 2026-11-07 total=27 red=5 scope=env:CT_GEO52=kunal761 how=bundle cf4454f2553f (2f4e07a^ chess.jsx, flat string match) - C2 C3 C4 C4b C5c red, every D green
// CONTROL-RECORD: 76381cc 2026-11-11 total=34 red=4 scope=env:CT_GEO52=kunal761 how=#550 item (51): bundle 95cbf7c6f671 with CT_SRC = 76381cc's chess.jsx (no review-two: no altUci, no alt2, no REVIEW_TWO) - TC-R179 E0 E0b E0c E1 red; E2 E3 and every C and D line green
// CONTROL-RECORD: 7fbdfca 2026-11-11 total=34 red=3 scope=env:CT_GEO52=kunal761 how=#550: bundle 36531456ced7 with CT_SRC = 76381cc's chess.jsx (no review-two) after E0's fixture moved to one pawn under - TC-R179 E0 E0b E0c red, every other line green
// CONTROL-RECORD: e4a169a 2026-11-12 total=104 red=1 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: TC-R179 E1 the review's second move Rhxd5 is ACCEPTED with the grade o
// CONTROL-RECORD: 612488e3 2026-12-01 total=39 red=3 scope=env:CT_GEO52=kunal761 how=#554 B3 item 58: bundle 2cde64f53880, the drill's advantage bar never drawn (_bar=false&&... in the pz-toprow) - C8b C8c C8d red; real bundle ddbaa8a24e6e 39/0
// CONTROL-RECORD: 612488e3 2026-12-01 total=39 red=1 scope=env:CT_GEO52=kunal761 how=#554 B3 item 58: bundle f85865b49329, the bar drawn whenever a drill card is up (_bar=_drill&&p, the hint his #553 pick rules out) - C8a red; real bundle ddbaa8a24e6e 39/0
// CONTROL-RECORD: f0086459 2026-12-08 total=102 red=1 scope=trial:dd5bbc0133dd how=#555 B2 (jobs/delete-the-drills-dead-local-quick-grade-path-and-gate-17s-drill-grade-arithmetic-2026-12-01), the gate after C2-C5c left with the quick grade: break 555-dg-alt2-not-accepted on ba9c9e66's chess.jsx (the review's second move no longer accepted) - TC-R179 E1 red (Rhxd5 told 'isn't it'); the deletion itself (trial ae5c10b7f4db) 102/0 over the full sweep
// CONTROL-RECORD: aa934b00 2026-12-23 total=92 red=2 scope=trial:a1315f909ea5 how=batch 18 B2 LY24 (his Desk 248 B), C7b and C7c re-keyed to the message's inner text box: a tree whose pz-msg-text does not scroll (its overflow-y 'auto' made 'hidden') - C7b red at 320x568 ACCEPTED and REJECTED (overflow-y hidden, sh 65 v ch 22: a silent clip), every other line green (C7c stays green there: a script can scroll a hidden box, which is why C7b is the line that holds it); the merged trial 296b0890e157 92/0, and 90/2 on the gate before the re-key (C7c at 320x568, the outer box scrolled)
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=34 red=1 scope=trial:03b18af9ce88 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/delete-the-drills-dead-local-quick-grade-path-and-gate-17s-drill-grade-arithmetic-2026-12-01--555.json, break alt2-not-accepted: the review's second move is no longer accepted: Rhxd5 on a card carrying alt2 gets the flat 'isn't it' - red: TC-R179; the real code (bundle 2126a7e80842) 34 of 34 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=34 red=8 scope=trial:e20d483bb9f4 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/delete-the-drills-dead-local-quick-grade-path-and-gate-17s-drill-grade-arithmetic-2026-12-01--555.json, break any-mine-move-accepted: the drill accepts any first move on a mistakes card, the over-accepting the deleted grader was measured to risk (84.8% disagreement) - red: TC-R179; the real code (bundle 2126a7e80842) 34 of 34 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=34 red=1 scope=trial:0eefe26d71ef how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/delete-the-drills-dead-local-quick-grade-path-and-gate-17s-drill-grade-arithmetic-2026-12-01--555.json, break alt2-accept-drops-the-card: an alt2 accept removes the card as a real solve does, so the move he missed is no longer drilled - red: TC-R179; the real code (bundle 2126a7e80842) 34 of 34 in the same run
'use strict';
const L=require('../lib');const Z=require('../drive/puzzles');

const FEN='6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1';
// #550: wc marks each seeded card as already graded, so the a41 Home re-grade (which drops any card whose stored move is not a Mistake or
// Blunder under his defaults) leaves the fixture alone - measured on t164: 'Practice your mistakes' absent, the harness threw.
const CARD={fen:FEN,uci:'d1d5',label:'Mistake',played:'Kf1',ts:1,last:null,wc:{g:'Mistake',drop:15,v:1},
  hint:'There was a better move than the one you chose. Look for the most forcing or solid option.'};
const STORE_OFF={ct_mymistakes:[CARD],ct_pool:'3'};
const CARD2=Object.assign({},CARD,{alt2:{uci:'h5d5',san:'Rhxd5',label:'Excellent'}});
const STORE2={ct_mymistakes:[CARD2],ct_pool:'3'};   // the review's second move rides on the card (alt2): the drill's one accept beyond the stored line
const STORE=STORE_OFF;   // #555: the quick grade and its switch are deleted; nothing is seeded beyond the card
const BENFEN='rn2kb1r/p3qppp/2p2n2/1N2p1B1/2B1P3/1Q6/PPP2PPP/R3K2R b KQkq - 0 1';
const BEN={ct_mymistakes:[{fen:BENFEN,uci:'e7b4',label:'Mistake',played:'cxb5',ts:1,last:null,wc:{g:'Mistake',drop:15,v:1}}],ct_pool:'3'};

const BANDS=['brilliant','best','excellent','good','inaccuracy','mistake','blunder'];
const bandsIn=(s)=>{const t=' '+String(s||'').toLowerCase()+' ';return BANDS.filter(b=>t.indexOf(b)>=0);};
const GENERIC=/isn't it/;

const SWEEP=[...new Set(['kunal761'].concat(L.TA7))];   // de-duplicated: kunal761 is THE DRILL SEVEN's phone member since batch 18 QA33, so it is visited once
const GEOS=process.env.CT_GEO52?SWEEP.filter(n=>process.env.CT_GEO52.split(',').indexOf(n)>=0):SWEEP;

// the verdict and its readability, in one read: text, at-rest paint of its last character, then scroll to the bottom and re-read the last character
// [CLAUDE.md: below the fold is not unreachable - scroll it].
/* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026]: the graded verdict opens in the white bubble over the card (drive/puzzles said(): found by its colour and
   its words, not by a hook). boxCh is the bubble's own text room and need one line of its type; 'overflows' is a character not painted at rest, whatever box cut it; the scroller is
   the one the bubble's words are in, and the last character is read again after it is really scrolled to its end. What it read before was the card's message box (pz-msg), and at
   320x568 the box inside it (batch 18 B2, his Desk 248 B). */
const verdict=async(b)=>{const w=await Z.said(b);if(!w)return null;
  const r=await saidEnd(b);
  return {text:w.t,boxCh:w.ch,ch:w.ch,sh:w.sh,need:r?Math.ceil(r.lh):Infinity,overflowY:w.oy,overflows:w.painted<w.chars,painted:w.painted,reach:w.reach,chars:w.chars,over:w.over,
    lastAtRest:!!r&&r.atRest,lastAtBottom:!!r&&r.atBottom,box:{top:w.top,bottom:w.bot,h:w.h}};};
const screenText=(b)=>b.page.evaluate(()=>{const r=document.getElementById('root');return (r?r.innerText:'').replace(/\s+/g,' ').trim();});
/* RE-KEYED batch 18 DR7 (jobs/a-fixed-mistake-comes-back-once-2026-12-23, his pick of 23 Dec): a real solve no longer deletes the card. It leaves today's drill, still
   saved, and waits for one more showing 3 to 7 days on (gate 464 walks the days). So 'cards left' counts the saved cards that are STILL DUE, and waits holds how many days
   each of the others waits: a real solve must leave none due and one waiting 3 to 7 days, and a graded accept or a rejected move must leave its card due - which the
   bare number of saved cards can no longer tell apart. */
const readStore=(b)=>b.page.evaluate(()=>{let m=[];try{m=JSON.parse(localStorage.getItem('ct_mymistakes')||'[]')||[];}catch(e){return {left:-1,waits:[]};}
  const w=m.map(c=>(c&&c.again&&+c.again.due>0)?(+c.again.due-(+c.again.day)):null);return {left:w.filter(x=>x==null).length,waits:w.filter(x=>x!=null)};});
const storeLen=async(b)=>(await readStore(b)).left;
const waitsOne=(w)=>Array.isArray(w)&&w.length===1&&w[0]>=3&&w[0]<=7;
// C8 [#554 B3, item 58]: the drill's own advantage bar, data-ct drill-eval in the drill's top row (#547 item (111), Kunal's top-bar
// ruling answers/drill-eval-bar-placement-2026-10-10; #553 'Before and after'). The old reader asked for eval-bar-v / eval-bar-h,
// the REVIEW screen's two renderers, which the drill never draws - so its note read 'would be FAIL' over a bar that was there.
const evalBarOnDrill=(b)=>b.page.evaluate(()=>{
  /* RE-KEYED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): 700 tall and over the drill's count box - and the bar
     that takes its second line once the card is solved - is the count row under the buttons (drill-count-row), under the board; under 700 it is the
     top row as before. 'row' is whichever holds the count box, and 'under' says which side of the board it is on */
  const crow=document.querySelector('[data-ct="drill-count-row"]');const e=document.querySelector('[data-ct="drill-eval"]'),row=(innerHeight>=700&&crow)?crow:document.querySelector('[data-ct="pz-toprow"]');
  const bf=document.querySelector('[data-ct="drill-eval-before"]'),af=document.querySelector('[data-ct="drill-eval-after"]');
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const R=(x)=>Math.round(x*10)/10;const er=e&&e.getBoundingClientRect(),rr=row&&row.getBoundingClientRect(),gr=g&&g.getBoundingClientRect();
  return {bar:(e&&er.width>1&&er.height>1)?{top:R(er.top),bottom:R(er.bottom),l:R(er.left),r:R(er.right),h:R(er.height),
      inRow:!!rr&&er.top>=rr.top-0.5&&er.bottom<=rr.bottom+0.5,before:bf?bf.innerText.trim():null,after:af?af.innerText.trim():null,
      label:e.getAttribute('aria-label'),under:row===crow}:null,
    board:gr?{top:R(gr.top),w:R(gr.width)}:null,vw:innerWidth};});
// the bar's values are a live engine read: poll until both are numbers (or 20s), as gate 185's settled() does
const barNum=(t)=>{t=String(t||'').replace('\u2212','-').trim();if(/^#$/.test(t))return 99;if(/^-#$/.test(t))return -99;let m=t.match(/^(-?)M(\d+)$/);if(m)return m[1]?-50:50;m=t.match(/^([+-]?\d+(\.\d+)?)$/);return m?parseFloat(m[1]):null;};
const barSettled=async(b)=>{let r=await evalBarOnDrill(b);for(let k=0;k<40&&(!r.bar||barNum(r.bar.before)==null||barNum(r.bar.after)==null);k++){await b.page.waitForTimeout(500);r=await evalBarOnDrill(b);}return r;};
const fmt=(r)=>r?(Math.round(r.x*10)/10+','+Math.round(r.y*10)/10+' '+Math.round(r.w*10)/10):'none';
const same=(a,c)=>!!a&&!!c&&Math.abs(a.x-c.x)<0.6&&Math.abs(a.y-c.y)<0.6&&Math.abs(a.w-c.w)<0.6;

// ONE card per launch, entered fresh, ONE move played: no state carried between inputs.
async function drillPlay(b,uci){
  await b.tapCt('tile-ic-analyze');await b.settle(500);
  await b.tapText(/^Practice mistakes/); /* RE-KEYED batch 18 DR12 (his answer to question 309, 24 Dec 2026): the box says 'Practice mistakes' */await b.settle(1200);
  const before=await b.board();const bar=await evalBarOnDrill(b);
  await b.move(uci.slice(0,2),uci.slice(2,4),900);await b.settle(1200);
  const after=await b.board();
  await b.settle(400);
  const v=await verdict(b),screen=await screenText(b),{left,waits}=await readStore(b);
  return {v,screen,bar,barAfter:await barSettled(b),before,after,left,waits};
}

// the pre-(97) flat answers, copied from 13e1513's chess.jsx (the else branch of doMove's puzzle solve), short form
// because kunal761's height is under 820
const OLD1=(san)=>'✗ '+san+" isn't it. Try again, or tap 💡.";
const OLD2=(san)=>'✗ '+san+" isn't it either. Tap 👁 to see the move.";
/* #550 item (24) say-why: a rejected move may now carry ONE reason in words (chess.jsx wrongWhy / replyWhy: 'hangs the ...', 'drops the ...',
   'allows ...'; #550 cg7 adds missWhy's 'lets ...', 'is met by ...', 'unguards ...'), ending as the drill's line does. These assertions are about the move being REJECTED and not graded (no quick-grade band
   label, no consequence clause from drillGradeMsg), so they accept the pre-(97) sentence or a say-why line, to the end of the sentence. */
const _esc=(x)=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const REJ1=(san)=>new RegExp('^✗ '+_esc(san)+"( isn't it\\. Try again, or tap 💡\\.| (hangs|drops|gives up|only trades|allows|lets|is met by|unguards) [^.]+\\. Try again\\.)$");
const REJ2=(san)=>new RegExp('^✗ '+_esc(san)+"( isn't it either\\. Tap 👁 to see the move\\.| (hangs|drops|gives up|only trades|allows|lets|is met by|unguards) [^.]+\\. Tap 👁 to see the move\\.)$");
const playMore=async(b,uci)=>{await b.move(uci.slice(0,2),uci.slice(2,4),900);await b.settle(1600);return {v:await verdict(b),left:await storeLen(b)};};

/* gates/drive/puzzles.js saidEnd(), word for word but for its first remark [26 Dec 2026, #557's full test: this gate stopped with an error]. A bubble whose words end in his bulb ('Try again, or tap ...') has a
   small sign for its last text (HM31), and the reading that takes a sign for its letter (gates/drive/signs.js) is switched off while a function waits, so the second look, after the scroll, met no letter. A function
   that names sm-tx is left alone by it and reads the letters under the signs. The mend belongs in the drive; it stands here so that one test runs again and not every test that uses the drive (batch 19). */
async function saidEnd(b){return b.page.evaluate(async()=>{ /* it reads the texts under the signs (sm-tx) itself */
  const el=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^(✗|✓|👁|💡|🎉)/.test((e.textContent||'').trim()));if(!el)return null;
  const box=[el,...el.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||el;
  const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n=null,k;while((k=w.nextNode()))if((k.nodeValue||'').trim())n=k;if(!n)return null;
  const lastRect=()=>{const v=n.nodeValue.replace(/\s+$/,'');const ic=n.parentElement&&n.parentElement.closest('[data-san-piece]');if(ic)return ic.getBoundingClientRect();const g=document.createRange();g.setStart(n,v.length-1);g.setEnd(n,v.length);return g.getBoundingClientRect();};
  const inside=(q)=>{const o=box.getBoundingClientRect();return !!q&&q.height>0&&q.top>=o.top-0.5&&q.bottom<=o.bottom+0.5&&q.top>=-0.5&&q.bottom<=innerHeight+0.5;};
  const st=getComputedStyle(n.parentElement);const lh=parseFloat(st.lineHeight)||parseFloat(st.fontSize)*1.5;const at0=box.scrollTop;
  const atRest=inside(lastRect());box.scrollTop=box.scrollHeight;await new Promise(f=>setTimeout(f,120));const atBottom=inside(lastRect()),moved=Math.round(box.scrollTop-at0);box.scrollTop=at0;await new Promise(f=>setTimeout(f,60));
  return {lh,atRest,atBottom,moved};});}
L.run(async()=>{
  L.note('GEOMETRIES THIS RUN: '+GEOS.join(', ')+(process.env.CT_GEO52?'   *** NARROWED by CT_GEO52 - NOT the full sweep ***':'   (full sweep: THE DRILL SEVEN, whose phone member is kunal761)'));
  L.note('CONTENT assertions run at kunal761 only. Input count: 4 mine: moves on one card + 1 move on the benchmark card.');

  // ===== CONTENT, at Kunal's phone =====================================================================
  const runs={};
  for(const uci of ['d1d5','h5h7']){   /* #555: h5d5 and g2g3 fed the deleted grader's C2-C5c only */
    const b=await L.launch({geo:'kunal761',name:'drill52-'+uci,store:STORE});await b.open();
    if(uci==='d1d5')L.note('bundle on the page: '+(await b.stamp()));
    runs[uci]=await drillPlay(b,uci);
    L.note(uci+' -> '+JSON.stringify(runs[uci].v&&runs[uci].v.text)+' | cards left '+runs[uci].left);
    await b.close();
  }
  const stored=runs['d1d5'],bad=runs['h5h7'];
  const T=(r)=>(r&&r.v&&r.v.text)||'';

  L.say(/^🎉/.test(T(stored)),'C1 the stored solution d1d5 (Rdxd5) still solves the drill',T(stored));
  L.say(stored.left===0&&waitsOne(stored.waits),'C1b a REAL solve takes the card out of today\'s drill: none due, and it waits for one more showing in 3 to 7 days (cards left '+stored.left+', waiting '+JSON.stringify(stored.waits)+' days; DR7)');
  // #555: C2, C3, C4, C4b, C5, C5b and C5c asserted the deleted quick grade (seeded on with ct_drill_grade) and are dropped; the D and E blocks hold the drill as it is.

  // C8 KUNAL'S SECOND ASK, 2026-09-20: "This thing also needs a review bar on the side." ASSERTED SINCE #554 [B3, item 58]. It was a
  // note while the placement was an amber board-width question (jobs/drill-eval-bar-is-an-amber-board-width-decision-2026-10-01,
  // closed superseded 13 Oct); he ruled top-bar (answers/drill-eval-bar-placement-2026-10-10), #547 item (111) built it in the drill's
  // top row, and #553 made it 'Before and after' (hidden while he thinks). Gate 185 covers it on the brilliant-moves drill only; these
  // lines cover it on THIS job's drill, the mistakes drill. The values are pinned to FACTS OF THE POSITION, not to a sibling readout:
  // White to move wins an undefended queen, so 'before' is White well ahead; after Rdxd5 White is two rooks up; after h5h7?? the
  // back rank is open and Qxd1 mates (the bar measured -M1 at #554), so 'after' is negative for him.
  {const pre=stored.bar,a=stored.barAfter,w=bad.barAfter;
   const s0=barNum(a.bar&&a.bar.before),s1=barNum(a.bar&&a.bar.after),b0=barNum(w.bar&&w.bar.before),b1=barNum(w.bar&&w.bar.after);
   L.say(!!pre.board&&pre.bar===null,'C8a TC-R545 the mistakes drill shows NO advantage bar while he thinks (his #553 pick: no hint before the move)',pre);
   L.say(!!a.bar&&a.bar.inRow&&!!a.board&&(a.bar.under?a.bar.top>=a.board.top+a.board.w-0.5:a.bar.bottom<=a.board.top+0.5)&&a.bar.l>=-0.5&&a.bar.r<=a.vw+0.5,'C8b TC-R545 after the stored solve the drill-eval bar is painted, inside '+(a.bar&&a.bar.under?'the count row under the buttons, below the board (batch 18 LY24)':'the top row and above the board (top-bar ruling)')+': bar '+(a.bar&&(a.bar.top+'..'+a.bar.bottom+' x '+a.bar.l+'..'+a.bar.r))+', board top '+(a.board&&a.board.top),a);
   L.say(s0!=null&&s1!=null&&s0>=3&&s1>=3,'C8c TC-R545 after Rdxd5 it reads before -> after from HIS side, both White well ahead (at least +3): '+s0+' -> '+s1,{label:a.bar&&a.bar.label});
   L.say(!!w.bar&&b0!=null&&b1!=null&&b0>=3&&b1<=-2,'C8d TC-R545 after the WRONG move h5h7 the bar is up too ("every result, right or wrong"): before positive (at least +3), after h5h7?? (Qxd1 mates on the back rank) NEGATIVE (at most -2): '+b0+' -> '+b1,{label:w.bar&&w.bar.label});
   L.say(!!pre.board&&!!a.board&&pre.board.top===a.board.top&&pre.board.w===a.board.w,'C8e TC-R545 the bar costs the board nothing: board top '+(pre.board&&pre.board.top)+' -> '+(a.board&&a.board.top)+', width '+(pre.board&&pre.board.w)+' -> '+(a.board&&a.board.w),{pre:pre.board,after:a.board});}
  // C6 THE LEAK GUARD, the lichess: path must NOT change: NOT ASSERTED. The only route to a lichess: puzzle that is
  // not mine: fetches a pack over the network and the harness blocks egress (jobs/drill-grading-leak-guard-has-no-
  // harness-route-2026-09-28). The guard in the code is p.mine, which only puzzleFromMistake sets.
  L.note('C6 NOT ASSERTED: the lichess: leak guard needs a fetchable pack URL and the harness blocks egress.');

  // ===== D: THE DEFAULT, NOTHING SEEDED - the pre-(97) drill, byte for byte ==============================
  L.note('D block: the drill as it ships (no quick grade since #555; it was switched off before). Inputs: d1d5 on one launch; h5d5 then h5h7 on another.');
  {const b=await L.launch({geo:'kunal761',name:'drill52-off-d1d5',store:STORE_OFF});await b.open();
   const r=await drillPlay(b,'d1d5');
   L.say(/^🎉/.test(T(r))&&r.left===0&&waitsOne(r.waits),'D1 switch OFF: the stored move d1d5 still solves and the card leaves today\'s drill (cards left '+r.left+', waiting '+JSON.stringify(r.waits)+' days; DR7)',T(r));
   await b.close();}
  {const b=await L.launch({geo:'kunal761',name:'drill52-off-h5d5',store:STORE_OFF});await b.open();
   const r=await drillPlay(b,'h5d5');
   L.say(REJ1('Rhxd5').test(T(r)),'D2 switch OFF: the equal alternative h5d5 gets the pre-(97) first-try sentence, or the say-why line, to the end of the sentence (not graded, not accepted)',{got:T(r),want:OLD1('Rhxd5')});
   L.say(r.left===1,'D2b switch OFF: and the card is kept (cards left '+r.left+')');
   const r2=await playMore(b,'h5h7');
   L.say(!!r2.v&&REJ2('Rxh7').test(r2.v.text),'D3 switch OFF: a second wrong try (h5h7) gets the pre-(97) second-try sentence or the say-why line - no quick-grade band, no consequence',{got:r2.v&&r2.v.text,want:OLD2('Rxh7')});
   L.say(r2.left===1,'D3b switch OFF: the card is still kept after two wrong tries (cards left '+r2.left+')');
   await b.close();}

  // ===== E: THE REVIEW'S SECOND MOVE [#550 item (51), TC-R179, US-R108 clause] ==========================================
  // Kunal's B9C-DRILL-GRADE answer 'review-two' ("Also accept the review's second move when it is nearly as good") and
  // B10-SHIP-ON (on, with its own switch). The quick grade stays OFF (ct_drill_grade is NOT seeded in any E launch), so every
  // accept below comes from the card's alt2 - the deep review's own second line and its own grade, stored at capture.
  // E0 is the capture half, on the shipped sfGradePly in plain node: the review hands back its second move WITH its grade, and
  // the capture stores it only when that grade is in DRILL_ACCEPT (Excellent or better). E1-E3 are the drill half.
  {const X=require('../engine-extract.js');L.note('E0 reads chess.jsx md5 '+X.SOURCE_MD5);
   let ok=false,info={};try{const g=X.fromFEN(FEN),pl=X.uciToMove(g,'g1f1');
     /* #550: item (20)'s bands grade on winning chances, so 900 against 700 is a 3.55 drop (Good) and no longer Excellent; one pawn under
        (900 against 800, a 1.48 drop) is the 'nearly as good' side under both the old grades and the new */
     const hi=X.sfGradePly(g,pl,900,-400,800,'d1d5','h5d5'),lo=X.sfGradePly(g,pl,900,-400,100,'d1d5','h5d5');
     info={hi:[hi.altUci,hi.altLabel],lo:[lo.altUci,lo.altLabel]};
     ok=hi.altUci==='h5d5'&&X.DRILL_ACCEPT.includes(hi.altLabel)&&lo.altUci==='h5d5'&&!X.DRILL_ACCEPT.includes(lo.altLabel);}catch(e){info={err:String(e).slice(0,200)};}
   L.say(ok,'TC-R179 E0 the review grades its own second move: Rhxd5 at 1 pawn under the best is Excellent or better, at 8 pawns under it is not (so only the first rides on a card)',info);
   const src=require('fs').readFileSync(X.SRC_PATH,'utf8');
   L.say(/alt2:\{uci:out\[i\]\.altUci/.test(src)&&/DRILL_ACCEPT\.includes\(out\[i\]\.altLabel\)/.test(src),'TC-R179 E0b the capture stores alt2 only under DRILL_ACCEPT.includes(altLabel) (source read; the review run that captures is gate 50\'s route)');
   L.say(X.REVIEW_TWO_DEFAULT===1&&X.REVIEW_TWO===1,'TC-R179 E0c the switch SHIPS ON (B10-SHIP-ON): REVIEW_TWO_DEFAULT is 1 and, with nothing stored, REVIEW_TWO reads 1',{d:X.REVIEW_TWO_DEFAULT,v:X.REVIEW_TWO});}
    {const b=await L.launch({geo:'kunal761',name:'drill52-two-h5d5',store:STORE2});await b.open();
   const r=await drillPlay(b,'h5d5');
   L.say(/^🎉/.test(T(r))&&/Excellent/.test(T(r))&&/Rdxd5/.test(T(r))&&!GENERIC.test(T(r)),'TC-R179 E1 the review\'s second move Rhxd5 is ACCEPTED with the grade off: the verdict names its band (Excellent) and the review\'s first choice Rdxd5',T(r));
   L.say(r.left===1,'TC-R179 E1b and the card is KEPT, as a graded accept is, so the first choice is still drilled (cards left '+r.left+')');
   await b.close();}
  {const b=await L.launch({geo:'kunal761',name:'drill52-two-g2g3',store:STORE2});await b.open();
   const r=await drillPlay(b,'g2g3');
   L.say(REJ1('g3').test(T(r))&&r.left===1,'TC-R179 E2 a move that is neither stored nor the review\'s second (g3) still gets the pre-(97) sentence to the character, and the card is kept',{got:T(r),want:OLD1('g3'),left:r.left});
   await b.close();}
  {const b=await L.launch({geo:'kunal761',name:'drill52-two-off',store:Object.assign({},STORE2,{ct_review_two:'0'})});await b.open();
   const r=await drillPlay(b,'h5d5');
   L.say(REJ1('Rhxd5').test(T(r))&&r.left===1,'TC-R179 E3 with its switch OFF (ct_review_two 0) the same card rejects Rhxd5 with the pre-(97) sentence: the accept is the switch\'s and nothing else\'s',{got:T(r),want:OLD1('Rhxd5')});
   await b.close();}

  // ===== C10 THE TRUST GUARD, on the benchmark's own card ================================================
  {const b=await L.launch({geo:'kunal761',name:'drill52-bench-cxb5',store:BEN});await b.open();
   const r=await drillPlay(b,'c6b5');
   L.say(!!r.v&&REJ1('cxb5').test(T(r))&&!/^🎉/.test(T(r)),'C10 on a card the depth-2 search cannot grade honestly (it rates the stored Qb4+ a Mistake), Kunal\'s game Mistake cxb5 is NOT accepted: the flat string stands',T(r));
   L.say(r.left===1,'C10b and the card is kept (cards left '+r.left+')');
   await b.close();}

  // ===== C7, C7b, C9: the box and the board, the only sweep ==============================================
  for(const name of GEOS){
    for(const [uci,kind] of [['h5d5','ACCEPTED'],['g2g3','REJECTED']]){
      const b=await L.launch(L.geoOpts({geo:name,name:'drill52-fit-'+name+'-'+uci,store:STORE2}));   /* #555: the ACCEPTED verdict is the alt2 accept */await b.open();
      const r=await drillPlay(b,uci);const v=r.v;const tag=L.GEOS[name].label+' '+kind;
      L.say(!!v&&v.text.length>0,'C7 '+tag+': the graded verdict rendered',v&&v.text);
      L.say(!!v&&v.boxCh>=v.need,'C7a '+tag+': the bubble holds ONE FULL LINE of its own type without scrolling (its text room '+(v?v.boxCh:'n/a')+' >= '+(v?v.need:'n/a')+')',v);
      L.say(!!v&&(!v.overflows||/auto|scroll/.test(v.overflowY)),'C7b '+tag+': the whole sentence is painted in the bubble, or the rest of it is in a REAL scroller, never a silent clip ('+(v?v.painted+' of '+v.chars+' characters at rest, overflow-y '+v.overflowY+', sh '+v.sh+' v ch '+v.ch:'n/a')+')');
      L.say(!!v&&v.lastAtBottom&&v.chars>0&&v.reach===v.chars,'C7c '+tag+': every character of the sentence can be read in the bubble, the LAST one painted once it is scrolled to its bottom ('+(v?(v.reach+' of '+v.chars+', at rest '+v.lastAtRest):'n/a')+')');
      L.say(!!v&&!v.over,'C7d '+tag+': the bubble is over no square of the board (TC-LY26, picture H: never the board)',v&&{box:v.box,over:v.over});
      L.say(same(r.before,r.after),'C9 '+tag+': the board did not move when the graded verdict landed ('+fmt(r.before)+' -> '+fmt(r.after)+')');
      await b.close();
    }
  }
},'GATE52-drill-grades-the-move');
