// gates/regress/70-live-game-reset-guard.js
// CONTROL-RECORD: 190a3f4 2026-11-11 total=121 red=4 scope=trial:f0477c0d12aa how=#550 item (75): trial t12, the tree before the shared wording (four different confirm sentences) - H4 red at kunal, 320x568 and 390x844, and TC-R45b X red (4 distinct texts); X0 and every other line green
// CONTROL-RECORD: aaec56b 2026-11-13 total=121 red=6 scope=trial:9c7713635681 how=#550 #432 sweep round 2 (setup-reset-warn re-keyed by its words): c1, the hook renamed AND the row rendered with nothing to lose (somethingToLose||true) - E2 red at kunal, 320x568, 390x844, plus K1, K2 and TC-R45b X, which are red on the tip too; the hook-keyed version (a7f55b2) on the same bundle is 101/20 with all three E2 GREEN; on t0 fb3bb7b31754 118/3 (K1, K2, TC-R45b X)
// CONTROL-RECORD: f3c633d 2026-11-13 total=50 red=3 scope=env:CT_B70=kunal how=[sha re-cited #550 lead to f3c633d, the unfixed tip the control ran on per control-audit.js:21 (checker seat 2, 4:59am ET; verdict unchanged); earlier repaired #550 test-system helper B: written 'HEAD ... total=121 ... scope=geo:kunal trial:abf7f0fe7043'. 'HEAD' is no commit (6b9f7cb added this line and the K1/K2/TC-R45b X lines it ran). The two-token scope made the line unparsable, and total=121 is the fixed trial's whole-gate count, while the red run this record describes is the one its own text gives as 'CT_B70=kunal 50/3'; the record now states that run. The trial bundle is abf7f0fe7043] #550 test-system helper B round 3: the tip f3c633d unfixed (931d495 FMT-A-05 moved 'Play this position vs Computer' into the lessonMore sheet, and the disarm effect at chess.jsx 'Leaving either sheet disarms' listed menuOpen/moreOpen/learnSheet only, so every arm was cleared on the render it was set in) - K1 red (label stayed '▶ Play this position vs Computer'), K2 red (plies -1: the second tap re-armed, the position never started), TC-R45b X red (2 distinct texts); CT_B70=kunal 50/3. With lessonMore added to that effect, trial 04156dc9b029 is 121/0 (all geometries)
// CONTROL-RECORD: a8fc1c0 2026-11-24 total=10 red=1 scope=env:CT_B70_ONLY_Y=1,trial:5a1d5a9ff70d how=#553 B2 (the pair gates/pairs/jobs/us-r16-clause-5-bundles-three-claims-under-one-case-2026-10-06.json): the 15 Nov checker's plant B, the 3+1 pill armed with No clock's key - TC-R45c Y 'the pill the first tap arms is the pill tapped' red (13 of 14), every block before Y green on it at #550; Black armed with White's key (trial:c5c8b112f5e8) reds the same line; White replacing the game on its first tap (trial:d27937a4cb31) reds 5a, 5c and 5b Y and X; the tree 10/0
// CONTROL-RECORD: b48ad83e 2026-12-26 total=11 red=5 scope=env:CT_B70_ONLY_Y=1,trial:67e6931aa952 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/us-r16-clause-5-bundles-three-claims-under-one-case-2026-10-06.json, break white-replaces-without-asking: the White pill replaces the live game on its first tap, with no confirm (clause 5a undone for one control the older blocks never tap) - red: TC-R45a, TC-R45c, TC-R45b; each of them passes on the code as it stands (11 of 11 in the checks' own run, q)
// #471, for jobs/at-least-eleven-fullreset-call-sites-destroy-a-live-game-on-one-silent-tap-2026-10-03.
// Story US-R16 (extended, see claude/stories/USER-STORIES.md), case TC-R45.
//
// WHAT IS UNDER TEST. #469 made the Play setup sheet's primary button ARM over a live game, as an amber default
// (flags/amber-469-start-game-arms-over-a-live-game-rather-than-being-relabelled), and published its class sweep
// as "2 found / 1 fixed / 1 left ... both instances are this one button". Antagonist A falsified that in one
// grep. MEASURED AGAIN HERE at origin/main 2077175 before any change, AND THE SCOPE OF THE COUNT IS STATED
// BECAUSE MY FIRST VERSION OF IT WAS WRONG IN EXACTLY THE WAY THIS PROJECT KEEPS PAYING FOR. This header first
// read "chess.jsx has 12 `fullReset()` call sites". That is the count of the NO-ARGUMENT SPELLING only:
// `grep -o 'fullReset()'` is 12, `grep -o 'fullReset('` is 17, one of which is prose inside a comment, so there
// are SIXTEEN real call sites. Antagonist A found it, and the four the spelling dropped are the interesting
// ones - `_play`, `_autogame`, the setup committer and `learn-play-position`, the last of which was the one
// site still unguarded. A count scoped to a spelling cannot be checked [CLAUDE.md, #411], and #469 was
// falsified on precisely a published class count.
// THE SIXTEEN, classified against the predicate "a control a player can reach that replaces the game in
// progress": NINE routed through `guardReset` here, painting SIXTEEN controls - the More sheet's "New game"
// row, the lesson practice sheet's "Play this position vs Computer", and SEVEN Game-setup call sites in the
// hamburger that paint fourteen pills (opponent x3, No clock, the TIME_CONTROLS map x8 from one handler,
// colour x2). ONE was already guarded (#469's setup-start). FOUR are deliberately left with reasons (the three
// online paths, where leaving or matchmaking is itself the act, and Rematch, where the game is over and
// replacing it is the button's purpose - G1 is the control that proves the guard did not leak into it). TWO
// are the preview gallery's dev-only helpers, and `_play` is never called at all.
//
// WHY THE ASSERTIONS ARE SHAPED THIS WAY - each of these is a trap this project has already paid for:
//
//  1. A GUARD THAT ARMS AND NEVER FIRES LOOKS IDENTICAL TO A GUARD THAT WORKS. #469's own D2 lesson: its first
//     assertion for the armed button was satisfied by a permanently DEAD button. So every arm block here asserts
//     BOTH halves - one tap does not destroy (B1/C2/F1) AND the second tap does destroy (B4/C5/F2). Neither on
//     its own is evidence.
//
//  2. THE ARM MUST BE KEYED, AND A BOOLEAN WOULD PASS EVERY ASSERTION ABOVE. Block D is the whole reason
//     `resetArm` holds a key rather than true/false: it arms one pill and then taps a DIFFERENT one, and requires
//     the game to survive. A boolean implementation is green on A, B, C, E, F, G, H and I and RED only on D.
//
//  3. A ROW THAT APPEARS ABOVE A CONTROL MOVES THE CONTROL UNDER THE FINGER. This is the wrong-action shape
//     filed at #393, at #427's lesson action row and at #428 (Reset pushed under the fixed tab bar). The warning
//     sentence sits directly above the pills, so it is rendered ALWAYS at a fixed height with only its text
//     changing. C4 and B3 measure every control's rect before and after arming and require 0.00px of movement.
//     H1 measures the reserved row's own height across all three of its states.
//
//  4. A GUARD THAT FIRES WHEN THERE IS NOTHING TO LOSE IS A REGRESSION, NOT A FIX. Block E: with no game on the
//     board a pill must apply on ONE tap, as it always has. Block G is the same point from the other side -
//     Rematch is deliberately NOT routed through the guard (the game is over and replacing it is the button's
//     entire purpose), so G proves the guard did not leak into it. #439's broad-guard veto is the precedent: a
//     guard written with no mode term suppressed the promotion picker in analysis, which was worse than the
//     defect it closed.
//
//  5. A FINISHED GAME IS STILL WORTH A CONFIRM. The predicate is `playHist.length>0` and deliberately NOT
//     `!_gameOver`. SIT run 12 measured the worse case: discarding a just-mated game also discards the only
//     route to its Review. Block F drives a real fool's mate and requires the arm there too. This is a DIFFERENT
//     predicate from #469's Start-button guard, which asks whether a game can be CONTINUED; #469's three P0s all
//     came from using one where the other was meant, so the two are asserted separately rather than assumed equal.
//
//  6. ARRIVAL CHECKS BEFORE EVERY ABSENCE CLAIM. A0/B0/C1/F0 assert the state was actually reached and the
//     instrument actually works, because "the plies did not change" is also what a tap that landed on nothing
//     produces - which is exactly how SIT run 12's harness lied to it and nearly produced a false all-clear.
//
// NEGATIVE CONTROLS, all built and run; figures in this header are measured, see claude/agents/controls/.
//   NC-MAIN      the REAL shipped #470 bundle (md5 ec59168f03a7). Every guard assertion must be RED and every
//                arrival/no-friction/control assertion GREEN. This is the free control: it is the broken build.
//   NC-BOOL      resetArm as a boolean instead of a key. Block D only must be RED.
//   NC-NORESERVE the warning row rendered conditionally instead of at a fixed height. Blocks H and C4 go RED.
//                B3 DOES NOT, and my first version of this line claimed it did - the bundle does not touch the
//                More sheet, which is the only thing B3 measures, so B3 passes on it. Antagonist A caught the
//                claim against this gate's own committed control log. B3's control is NC-LONGLABEL.
//   NC-LONGLABEL the More sheet's armed label replaced by one long enough to wrap. B3 only.
//   NC-NODISARM  the disarm effect deleted. I1/I2 only - without it the whole disarm mechanism, one of the four
//                this build adds, had no negative control at all (antagonist A's F7).
//                AND THIS IS THE CONTROL THAT MATTERS FOR B3 AND C4, not NC-MAIN. On the shipped bundle nothing
//                ever arms, so no control can move and B3/C4 are GREEN THERE BY CONSTRUCTION - green over the
//                defect. Said here rather than left for a reader to assume the whole gate is controlled by one
//                bundle: each block names the control that can actually redden it.
//   C5 and I1 are additionally VACUOUS on NC-MAIN - there one tap already gives 0 plies, and nothing is ever
//                armed - so NC-DEADARM and NC-NODISARM are their controls rather than the shipped bundle.
//   NC-DEADARM   guardReset's `apply()` removed after arming. B4/C5/F2 must be RED while B1/C2/F1 stay GREEN.
//
// GEOMETRIES: 375x730 first (Kunal, R19), then 320x568 and 390x844. The guard's own expression has no viewport
// term, so the extra two buy the LAYOUT assertions (B3, C4, H) rather than repeating the logic ones - said here
// rather than sold as coverage [#411].
'use strict';
const L=require('../lib'), P=require('../drive/play'), R=require('../drive/review'), LE=require('../drive/lesson');
// ── TWO BLOCKS AT A TIME [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 405 s: one browser a block and
// size, then fifteen for block Y (a game against the computer for each pill of the setup sheet), one after another, nearly all of it settles with the machine idle. Each
// goes on gates/drive/stage.js now, two wide, in the order they always ran in, in its own browser with its own game, through the same taps and settles. Block Y reads
// its pills, leaves the stage and asks its four questions when all of its games have been played, over the list in the sheet's order; block X, which reads what every
// other block armed, runs last, over the armings put back in the order they were always made. The app's own two-tap arm lasts four seconds and the taps that need it
// stand under one second apart, as before. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one block at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
// #550 item (75): every block that arms a game-replacing control records the confirm text it read, for block X's cross-control equality.
const CONFIRMS=[];
const ONLY=process.env.CT_B70||'';
const GEOS=[{k:'kunal',w:375,h:730},{k:'320x568',w:320,h:568},{k:'390x844',w:390,h:844}];

const moverow=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
/* #550 #432 sweep, round 2 (jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29): the warning row is found
   BY WHAT IT SAYS - a painted leaf div reading "Changing any of these starts a new game." or "Tap again to discard your game" (the
   setup sheet's confirm BUTTON also says "discard your game", which is why this asks for a div) - and the setup-reset-warn hook #471
   added with this gate is a FALLBACK only. Keyed to the hook alone, E2 ("with nothing to lose the row is not there at all") PASSED on
   a control that renamed the hook and painted the warning over a 0-ply game. A blank reserved band has no words, so the hook stays
   as the fallback that still sees one. */
const warnRow=(b)=>b.page.evaluate(()=>{const RE=/^(Changing any of these starts a new game\.|Tap again to discard your game)$/;
  const e=[...document.querySelectorAll('div')].find(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&RE.test((x.textContent||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().height>0)||document.querySelector('[data-ct="setup-reset-warn"]');if(!e)return null;const r=e.getBoundingClientRect();return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),h:Math.round(r.height*100)/100,ch:e.clientHeight,sh:e.scrollHeight};});
/* EVERY GAME-SETUP PILL, LOCATED BY WHAT IT SAYS, INSIDE THE PRE-EXISTING [data-ct="menu-sheet"].
   THIS IS THE #432 REPAIR AND MY OWN CONTROL IS WHAT FORCED IT. The first version of this gate keyed every tap
   and every reading on data-ct attributes #471 ITSELF ADDED (setup-opp-*, setup-clock-*, more-newgame). Run
   against the real shipped #470 bundle - the ideal control, and the actual broken build - those attributes do
   not exist, so the gate THREW on a missing locator after 2 assertions instead of measuring the defect. That is
   CLAUDE.md's #432 entry verbatim: "a check that reads only what the fix added cannot see the defect the fix
   removes". The pills are therefore keyed by their own TEXT, which is identical on both bundles, and menu-sheet
   is a hook that predates this build. The data-ct attributes are kept in the app for convenience only and
   nothing in this gate depends on them. */
const PILLTXT=/^(\u{1F465} Pass & Play|\u{1F916} vs Computer|\u{1F310} Online|No clock|\d+ min|\d\+\d|\u2654 White|\u265a Black)$/u;
const pills=(b)=>b.page.evaluate(()=>{const sh=document.querySelector('[data-ct="menu-sheet"]');if(!sh)return {};
  const re=/^(\u{1F465} Pass & Play|\u{1F916} vs Computer|\u{1F310} Online|No clock|\d+ min|\d\+\d|\u2654 White|\u265a Black)$/u;const o={};
  for(const e of sh.querySelectorAll('span,div,button')){const t=(e.innerText||'').replace(/\s+/g,' ').trim();if(!re.test(t))continue;
    const r=e.getBoundingClientRect();if(r.width<10||r.width>230||r.height<16||r.height>46)continue;
    if(o[t])continue;
    /* CONTENT-ABSOLUTE y, NOT VIEWPORT y, AND MY OWN GATE IS WHAT FORCED THIS. The first version compared
       getBoundingClientRect().top before and after arming, and went RED at 320x568 with "65px of pill movement"
       on a bundle whose layout had not moved at all: tapPill scrollIntoView()s the pill before clicking it, the
       menu sheet is a scroller, and at 320x568 that scroll is 65px. So the assertion was reading the HARNESS's
       own scroll and calling it a layout failure - the same family as CLAUDE.md's "a bad selector is a reading"
       and #416's "check the control moved the quantity the assertion reads". Adding the scroller's scrollTop back
       makes the number a property of the LAYOUT: a pure scroll cancels, and a row appearing above the pills -
       which is the defect this assertion exists for - does not. Both numbers are reported so the next reader can
       see which one is being compared. */
    let sc=e.parentElement,st=0;
    while(sc&&sc!==document.body){if(sc.scrollHeight-sc.clientHeight>1){st=sc.scrollTop;break;}sc=sc.parentElement;}
    o[t]={x:Math.round(r.left*100)/100,vy:Math.round(r.top*100)/100,scrollTop:st,
          y:Math.round((r.top+st)*100)/100,
          w:Math.round(r.width*100)/100,h:Math.round(r.height*100)/100,bg:getComputedStyle(e).backgroundColor,txt:t};}
  return o;});
// tap a pill by its own text, scrolled into view first (the menu sheet scrolls)
async function tapPill(b,txt){
  const h=await b.page.evaluateHandle((t)=>{const sh=document.querySelector('[data-ct="menu-sheet"]');if(!sh)return null;
    for(const e of sh.querySelectorAll('span,div,button')){if((e.innerText||'').replace(/\s+/g,' ').trim()!==t)continue;const r=e.getBoundingClientRect();if(r.width<10||r.width>230||r.height<16||r.height>46)continue;e.scrollIntoView({block:'center'});return e;}return null;},txt);
  const el=h.asElement();if(!el)throw new Error('tapPill: no pill says '+txt);
  await b.page.waitForTimeout(140);const box=await el.boundingBox();
  await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(600);return box;
}
// tap the More sheet's new-game row by its text, armed or not
async function tapNewGame(b){
  const h=await b.page.evaluateHandle(()=>{const sh=document.querySelector('[data-ct="more-sheet"]');if(!sh)return null;
    for(const e of sh.querySelectorAll('button,[role=button],div')){const t=(e.innerText||'').replace(/\s+/g,' ').trim();if(!/^(New game|Tap again to discard( your game)?)$/.test(t))continue;const r=e.getBoundingClientRect();if(r.width<40||r.height<20||r.height>90)continue;return e;}return null;},null);
  const el=h.asElement();if(!el)throw new Error('tapNewGame: no New game row');
  await b.page.waitForTimeout(140);const box=await el.boundingBox();
  await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(650);return box;
}
// the More sheet's rows, by their text, with rects
const sheetRows=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="more-sheet"]');if(!s)return null;const o=[];for(const e of s.querySelectorAll('button,[role=button],div')){const t=(e.innerText||'').replace(/\s+/g,' ').trim();if(!t||t.length>44)continue;const r=e.getBoundingClientRect();if(r.width<40||r.height<20||r.height>90)continue;o.push({t,y:Math.round(r.top*100)/100,h:Math.round(r.height*100)/100});}return o;});
/* THE RESULT PREDICATE IS THE APP'S OWN VOCABULARY, ANCHORED, AND KEYED TO THE TWO ELEMENTS THAT STATE A RESULT
   [#546, item (57); jobs/gate-70-resulttext-predicate-matches-close-withdraw-and-is-winning-2026-10-13]. It was an
   unanchored /won|win|lose|lost|Time!|Resigned|Checkmate|Stalemate|draw/i over EVERY leaf under 44 chars, so 'Close'
   matched via 'lose', 'Withdraw' via 'draw' and 'is winning here' via 'win' - F0 and F1b could be satisfied by sheet
   chrome. #391's rule, applied: ENUMERATE WHAT THE APP CAN PRINT. chess.jsx's gameResult has head in {Checkmate!,
   Stalemate, Draw, Time!, Resigned} and sub in {White wins, Black wins, You win! 🎉, You lose, Draw, Fifty-move rule,
   Threefold repetition}; the result card prints them as two leaves, and the status slot above the board
   ([data-ct="play-opening"]) prints head + ' · ' + sub once the card has gone. A hit must be a leaf inside one of
   those two elements whose WHOLE text is one of those strings. The U-block below drives the predicate both ways
   before any browser is opened. */
const RESULT_HEADS=['Checkmate!','Stalemate','Draw','Time!','Resigned'];
const RESULT_SUBS=['White wins','Black wins','You win! 🎉','You lose','Draw','50 moves with no capture or pawn move','Same position three times'];
const RESULT_SRC='^(?:(?:'+RESULT_HEADS.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?: \u00b7 (?:'+RESULT_SUBS.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+'))?|'+RESULT_SUBS.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')$';
const isResult=(t)=>new RegExp(RESULT_SRC,'u').test(String(t||'').trim());
const resultText=(b)=>b.page.evaluate((src)=>{const re=new RegExp(src,'u');const hits=[];for(const host of document.querySelectorAll('[data-ct="result-card"],[data-ct="play-opening"]')){for(const e of [host,...host.querySelectorAll('*')]){if(e.children.length)continue;const t=(e.innerText||'').trim();if(t&&re.test(t))hits.push(t);}}return hits;},RESULT_SRC);
/* THE 64-SQUARE OCCUPANCY STRING, not a piece COUNT. K2 first asserted "fewer than 32 pieces" and went RED on
   a correct bundle, because an OPENING lesson position has all 32 pieces and is still not the opening array -
   a count is not a position. This reads which squares are occupied, in the board's own DOM order. */
const placement=(b)=>b.page.evaluate(()=>{const gs=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));let best=null;for(const e of gs){const r=e.getBoundingClientRect();if(r.width<40)continue;if(!best||r.width>best.getBoundingClientRect().width)best=e;}if(!best)return null;return [...best.children].slice(0,64).map(sq=>sq.querySelector('img')?'1':'0').join('');});
const pieces=(b)=>b.page.evaluate(()=>{const gs=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));let best=null;for(const e of gs){const r=e.getBoundingClientRect();if(r.width<40)continue;if(!best||r.width>best.getBoundingClientRect().width)best=e;}return best?best.querySelectorAll('img').length:-1;});
const amber=(bg)=>/224,\s*168,\s*58/.test(bg||'');

// Pass & Play to n plies. No engine on this path, so the ply count is stable and nothing moves under us.
async function liveGame(b,n){
  await P.states['pp-m0'](b);
  await b.move('f2','f3');
  if(n>=2)await b.move('e7','e5');
  if(n>=3)await b.move('g2','g4');
  if(n>=4)await b.move('d8','h4');   // Qh4# - fool's mate, the game is OVER
  await b.settle(450);
  return P.plies(b);
}
async function openMenu(b){await b.tapCt('play-menu',650);}
async function openMore(b){await P.tapBtn(b,/^More$/,600).catch(async()=>{await b.tapText(/^More$/,{wait:600});});}
const rowY=(rows,re)=>{const r=(rows||[]).find(x=>re.test(x.t));return r?r.y:null;};

/* #393: NO TAP IN THIS GATE MAY THROW. On the broken bundle the first tap DESTROYS the game and the sheet
   closes with it, so the "second tap" has nothing to land on - and a thrown locator would take the remaining
   ~30 assertions down with it, which is exactly the failure CLAUDE.md records at #393 (4 red and then the
   harness threw, leaving ninety assertions unrun). tryTap turns an impossible tap into a false, the dependent
   assertion goes red on its own terms, and the gate carries on. */
async function tryTap(fn){try{await fn();return true;}catch(e){return false;}}

L.run(async()=>{
await L.serve();   // two first launches at once would each start the bundle's server
// U. THE RESULT PREDICATE, DRIVEN BOTH WAYS IN NODE [#546, item (57)]. Every string the app can print must be accepted,
// and the chrome the old predicate mistook for a result must be rejected - each named, so a red says which.
{
  const accept=[...RESULT_HEADS,...RESULT_SUBS,'Checkmate! \u00b7 Black wins','Resigned \u00b7 White wins','Time! \u00b7 You lose','Draw \u00b7 Same position three times','Draw \u00b7 50 moves with no capture or pawn move','Stalemate \u00b7 Draw','Checkmate! \u00b7 You win! \ud83c\udf89'];
  const reject=['Close','Withdraw','is winning here','The eval bar shows who is winning','White is winning here.','Lost on time? No.','New game','Rematch','Black wins the exchange','Checkmate in 2','Draw offer'];
  const badA=accept.filter(t=>!isResult(t)),badR=reject.filter(t=>isResult(t));
  L.say(badA.length===0,'U1 the result predicate ACCEPTS every result string chess.jsx can print ('+accept.length+': each head, each sub, and head \u00b7 sub as the status slot joins them)',{missed:badA});
  L.say(badR.length===0,'U2 and REJECTS the chrome the old unanchored predicate matched - Close (via lose), Withdraw (via draw), is winning (via win) - plus '+(reject.length-3)+' near-misses',{wronglyAccepted:badR});
}
for(const g of (process.env.CT_B70_ONLY_Y==='1'?[]:(ONLY?GEOS.filter(x=>x.k===ONLY):GEOS))){   /* #553: CT_B70_ONLY_Y=1 runs block Y (and U, X) alone */
  const G=g.k;

  // ---------- A. the instrument, and B. the More sheet's New game row ----------
  ST.play(G+' A and B, the More sheet',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-more-'+G}); await b.open();
    const p0=await liveGame(b,3);
    L.say(p0===3,G+' A0 ARRIVAL: Pass & Play reaches 3 plies, so every "nothing changed" below is a measurement and not a tap that missed',{plies:p0,row:await moverow(b)});
    await openMore(b);
    let rows=await sheetRows(b);
    const hasNew=!!(rows&&rows.some(r=>/^New game$/.test(r.t)));
    L.say(hasNew,G+' B0 ARRIVAL: the More sheet is open and carries a "New game" row',{rows:(rows||[]).map(r=>r.t)});
    if(hasNew){
      const before=rows, yResign=rowY(rows,/^(Resign|Tap again to resign)$/), yAnalyze=rowY(rows,/^Review this game$/), yCopy=rowY(rows,/^(Copy moves|Copied)/);
      await tapNewGame(b);
      const p1=await P.plies(b), r1=await moverow(b);
      L.say(p1===3,G+' B1 ONE TAP ON "New game" DOES NOT DISCARD THE GAME: plies still 3',{plies:p1,row:r1});
      rows=await sheetRows(b);
      const relabelled=!!(rows&&rows.some(r=>/^Tap again to discard( your game)?$/.test(r.t)));
      L.say(relabelled,G+' B2 the row SAYS it is armed, so the first tap is not silently swallowed',{rows:(rows||[]).map(r=>r.t)});
      {const r=(rows||[]).find(x=>/^Tap again/.test(x.t));CONFIRMS.push({g:G,control:'More sheet New game',text:r?r.t:null});}
      // 3. the rows BELOW must not move: a longer label that wrapped would push Resign/Review this game/Copy down
      const dR=yResign!=null&&rowY(rows,/^(Resign|Tap again to resign)$/)!=null?Math.abs(rowY(rows,/^(Resign|Tap again to resign)$/)-yResign):0;
      const dA=yAnalyze!=null&&rowY(rows,/^Review this game$/)!=null?Math.abs(rowY(rows,/^Review this game$/)-yAnalyze):0;
      const dC=yCopy!=null&&rowY(rows,/^(Copy moves|Copied)/)!=null?Math.abs(rowY(rows,/^(Copy moves|Copied)/)-yCopy):0;
      L.say(dR<0.01&&dA<0.01&&dC<0.01,G+' B3 ARMING MOVES NOTHING BELOW IT: Resign/Review this game/Copy are at the same y to 0.01px, so the second tap cannot land on a different row than the first',{dResign:dR,dAnalyze:dA,dCopy:dC,before:before.length,after:(rows||[]).length});
      const ok4=await tryTap(()=>tapNewGame(b));
      const p2=await P.plies(b), r2=await moverow(b);
      L.say(ok4&&p2===0,G+' B4 THE SECOND TAP ACTUALLY STARTS A NEW GAME: plies 0. Without this, a permanently dead button passes B1 (#469 D2). On a bundle with no guard there is no second tap to make - the row is gone because the first tap already took the game - and that reads here as tapped:false',{tapped:ok4,plies:p2,row:r2});
    }else{
      L.say(false,G+' B1 NOT RUN: no "New game" row'); L.say(false,G+' B2 NOT RUN'); L.say(false,G+' B3 NOT RUN'); L.say(false,G+' B4 NOT RUN');
    }
    L.say(b.errs.length===0,G+' B9 zero app console errors over the More-sheet block',b.errs.slice(0,3));
    await b.close();
  });

  // ---------- C. the Game-setup pills, D. the key, H. the reserved row ----------
  ST.play(G+' C, D and H, the setup pills',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-pills-'+G}); await b.open();
    const p0=await liveGame(b,3);
    L.say(p0===3,G+' C0 ARRIVAL: 3 plies before the menu is opened',{plies:p0});
    await openMenu(b);
    const unarmed=await pills(b), wUn=await warnRow(b);
    const keys=Object.keys(unarmed);
    L.say(keys.length>=6,G+' C1 ARRIVAL: the Game-setup pills are on screen and keyed (found '+keys.length+')',keys);
    L.say(!!wUn&&wUn.h>0,G+' H0 THE SHEET RESERVES A ROW FOR THE WARNING. On a bundle with no such row this is ABSENT, which is the defect and not a missing selector: with nothing reserved there is nowhere to say it and no way to say it without moving the pills',wUn);
    L.say(!!wUn&&/starts a new game/i.test(wUn.t||''),G+' H3 WITH A GAME LIVE AND NOTHING ARMED the row already says these controls start a new game - the warning is before the first tap, not only after',wUn);

    const target=keys.includes('No clock')?'No clock':keys[0];
    const other=keys.find(k=>k!==target);
    if(target&&other){
      const okC2=await tryTap(()=>tapPill(b,target));
      const p1=await P.plies(b);
      L.say(okC2&&p1===3,G+' C2 ONE TAP ON A SETUP PILL ('+target+') DOES NOT DISCARD THE GAME: plies still 3',{tapped:okC2,plies:p1,row:await moverow(b)});
      const armed=await pills(b), wAr=await warnRow(b);
      L.say(amber(armed[target]&&armed[target].bg),G+' C3 the tapped pill is visibly armed (amber), so the state is on screen and not only in memory',{bg:armed[target]&&armed[target].bg});
      // THE LAYOUT ASSERTION. Every pill, not only the tapped one.
      let worst=0,worstK=null;
      for(const k of keys){if(!armed[k]){worst=999;worstK=k+' (vanished)';break;}
        const d=Math.max(Math.abs(armed[k].x-unarmed[k].x),Math.abs(armed[k].y-unarmed[k].y),Math.abs(armed[k].w-unarmed[k].w),Math.abs(armed[k].h-unarmed[k].h));
        if(d>worst){worst=d;worstK=k;}}
      L.say(worst<0.01,G+' C4 ARMING MOVES NO PILL BY ANY AMOUNT: worst CONTENT-ABSOLUTE delta '+worst+'px on '+worstK+' over '+keys.length+' pills (viewport y is reported too and moves with the harness\'s own scrollIntoView, which is why it is not the quantity asserted). This is the assertion that stops the fix becoming the wrong-action defect it is meant to prevent',{worst,worstK,n:keys.length,sampleBefore:unarmed[worstK||keys[0]],sampleAfter:armed[worstK||keys[0]]});
      /* BOTH SIDES GUARDED, AND MY OWN CONTROL IS WHY. This read `!!wAr&&Math.abs(wAr.h-wUn.h)` and THREW on
         NC-NORESERVE - the one bundle where the row is ABSENT unarmed and PRESENT armed, so `!!wAr` short-circuits
         TRUE and `wUn.h` dereferences null. The gate died at 15 of 43 assertions, which is #393's trap (a gate that
         halts on the first missing element hides every regression after it) inside the gate that cites #393. It did
         NOT show up on NC-MAIN, where the row is absent in BOTH states and `!!wAr` short-circuits false - so the
         crash needed exactly the bundle built to redden this assertion. */
      L.say(!!wAr&&!!wUn&&Math.abs(wAr.h-wUn.h)<0.01,G+' H1 THE RESERVED ROW IS THE SAME HEIGHT ARMED AND UNARMED ('+(wUn&&wUn.h)+' -> '+(wAr&&wAr.h)+')',{un:wUn,ar:wAr});
      L.say(!!wAr&&wAr.sh<=wAr.ch,G+' H2 the armed sentence is not cut: scrollHeight '+(wAr&&wAr.sh)+' <= clientHeight '+(wAr&&wAr.ch)+'. A reserved box that clips its own warning is #394 again',wAr);
      /* #550 item (75): Kunal's B9C-CONFIRM-WORDS 'same-words' replaced 'Tap the same choice again ...' with the shared wording, so H4 now
         pins THAT; which choice the second tap must be is still on screen, as the amber pill (C3), so the keyed arm is not lost. */
      CONFIRMS.push({g:G,control:'Game-setup pill (the warning row; the armed pill is amber)',text:wAr?(wAr.t||'').trim():null});
      L.say(!!wAr&&(wAr.t||'').trim()==='Tap again to discard your game',G+' H4 the armed sentence is the SHARED confirm wording every replacing control uses ("Tap again to discard your game"), and the choice the second tap must be is the amber pill (C3)',wAr&&wAr.t);

      // D. THE KEY. Tap a DIFFERENT pill: it must not confirm the first one's arm.
      const okD=await tryTap(()=>tapPill(b,other));
      const pD=await P.plies(b);
      L.say(okD&&pD===3,G+' D1 A SECOND TAP ON A DIFFERENT PILL ('+other+') DOES NOT CONFIRM THE FIRST: plies still 3. A boolean arm is green on every other assertion in this gate and RED here',{tapped:okD,plies:pD,row:await moverow(b)});
      const after=await pills(b);
      L.say(amber(after[other]&&after[other].bg)&&!amber(after[target]&&after[target].bg),G+' D2 the arm MOVED to the pill just tapped and left the first one: only one choice is ever armed',{armedNow:after[other]&&after[other].bg,wasArmed:after[target]&&after[target].bg});

      // C5. the same pill twice actually works.
      const ok5=await tryTap(()=>tapPill(b,other));
      const p2=await P.plies(b);
      L.say(ok5&&p2===0,G+' C5 TAPPING THE SAME PILL TWICE DOES START A NEW GAME: plies 0. Without this the guard could be a dead end',{tapped:ok5,plies:p2,row:await moverow(b)});
    }else{
      for(const id of ['C2','C3','C4','H1','H2','H4','D1','D2','C5'])L.say(false,G+' '+id+' NOT RUN: pills not found',keys);
    }
    L.say(b.errs.length===0,G+' C9 zero app console errors over the pills block',b.errs.slice(0,3));
    await b.close();
  });

  // ---------- I. the arm does not survive leaving the sheet ----------
  ST.play(G+' I, the arm and the sheet',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-disarm-'+G}); await b.open();
    const p0=await liveGame(b,3);
    await openMenu(b);
    const keys=Object.keys(await pills(b));
    const target=keys.includes('No clock')?'No clock':keys[0];
    if(p0===3&&target){
      await tryTap(()=>tapPill(b,target));
      await P.closeSheet(b).catch(async()=>{await b.page.mouse.click(g.w/2,6);await b.settle(400);});
      await b.settle(400);
      await openMenu(b);
      const reArmed=await pills(b);
      L.say(!amber(reArmed[target]&&reArmed[target].bg),G+' I1 THE ARM DOES NOT SURVIVE CLOSING THE MENU: the pill is unarmed on the next visit',{bg:reArmed[target]&&reArmed[target].bg});
      const okI=await tryTap(()=>tapPill(b,target));
      const p1=await P.plies(b);
      L.say(okI&&p1===3,G+' I2 so ONE tap in the new visit still does not discard the game: plies still 3. An arm that leaked across visits would let a tap taken minutes ago confirm this one',{tapped:okI,plies:p1});
    }else{L.say(false,G+' I1 NOT RUN',{plies:p0,target});L.say(false,G+' I2 NOT RUN');}
    await b.close();
  });

  // ---------- E. no friction when there is nothing to lose ----------
  ST.play(G+' E, nothing to lose',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-nofriction-'+G}); await b.open();
    await P.states['pp-m0'](b);
    const p0=await P.plies(b);
    L.say(p0===0,G+' E0 ARRIVAL: a fresh Pass & Play game, 0 plies',{plies:p0});
    await openMenu(b);
    const w0=await warnRow(b);
    /* The row is ABSENT, not empty-but-reserved. It was reserved-and-empty in this build's first candidate, and
       I changed it on my own re-read of the diff: with no game on the board no arm can ever happen, so the
       reserve buys nothing and a permanently blank 34px band in the menu is space that earns nothing
       [R14 dimension 10]. The reserve is complete WITHIN the regime an arm can occur in, which is the only
       regime C4 measures - and the 0-ply to 1-ply transition cannot happen with the sheet over the board. */
    L.say(w0===null,G+' E2 WITH NOTHING TO LOSE THE ROW IS NOT THERE AT ALL: no warning, and no blank band reserving space for a warning that cannot be needed',w0);
    const before=await pills(b);
    const t=Object.keys(before).includes('\u{1F916} vs Computer')?'\u{1F916} vs Computer':Object.keys(before)[0];
    const okE=await tryTap(()=>tapPill(b,t));
    const after=await pills(b);
    const applied=!!(after[t]&&!amber(after[t].bg)&&after[t].bg!==before[t].bg);
    /* NO FALLBACK TERM. The first version of this assertion read `applied || !amber(after[t].bg)`, and the
       second disjunct is satisfied by a pill that did NOTHING AT ALL - so E1 PASSED on NC-DEADARM, a bundle
       built with apply() removed, where the 0-ply tap genuinely applies nothing. I found that by reading this
       gate against a control I had already run rather than by running a new one. E1 now requires the pill to
       have become SELECTED: its background must CHANGE and must not be the armed amber. That is reachable by
       construction here - the fixture is Pass & Play, so the "vs Computer" pill starts unselected. */
    L.say(okE&&applied,G+' E1 ONE TAP APPLIES IMMEDIATELY when no game is in progress: the pill is not armed, it is selected. The guard must not add friction to the normal case',{tapped:okE,before:before[t]&&before[t].bg,after:after[t]&&after[t].bg});
    L.say(b.errs.length===0,G+' E9 zero app console errors over the no-friction block',b.errs.slice(0,3));
    await b.close();
  });

  // ---------- F. a FINISHED game is guarded too, G. Rematch is not ----------
  ST.play(G+' F and G, a finished game',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-mate-'+G}); await b.open();
    const p0=await liveGame(b,4);
    const res0=await resultText(b);
    L.say(p0===4&&res0.length>0,G+' F0 ARRIVAL: fool\'s mate reached, 4 plies, and the screen states a result',{plies:p0,result:res0.slice(0,3)});
    await openMore(b);
    const rows=await sheetRows(b);
    if(p0===4&&rows&&rows.some(r=>/^New game$/.test(r.t))){
      const okF1=await tryTap(()=>tapNewGame(b));
      const p1=await P.plies(b), res1=await resultText(b);
      L.say(okF1&&p1===4,G+' F1 A FINISHED GAME IS GUARDED TOO: one tap on "New game" over a mated game leaves 4 plies. SIT run 12 called this the worse case - Review is only reachable from the result screen, so discarding here also discards the only door to it',{tapped:okF1,plies:p1});
      L.say(res1.length>0,G+' F1b ... and the result is still on screen after that tap',res1.slice(0,3));
      const okF2=await tryTap(()=>tapNewGame(b));
      const p2=await P.plies(b);
      L.say(okF2&&p2===0,G+' F2 and the second tap does start the new game: plies 0',{tapped:okF2,plies:p2});
    }else{for(const id of ['F1','F1b','F2'])L.say(false,G+' '+id+' NOT RUN',{plies:p0,rows:(rows||[]).map(r=>r.t)});}
    // G. the CONTROL: Rematch is deliberately NOT guarded and must still work on one tap.
    const b2=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-rematch-'+G}); await b2.open();
    const q0=await liveGame(b2,4);
    L.say(q0===4,G+' G0 ARRIVAL: a second mated game for the Rematch control',{plies:q0});
    let tapped=true;
    await P.tapBtn(b2,/^Rematch$/,800).catch(()=>{tapped=false;});
    const q1=tapped?await P.plies(b2):null;
    L.say(tapped&&q1===0,G+' G1 CONTROL - REMATCH IS STILL ONE TAP: the game is over and replacing it is the button\'s whole purpose, so it is deliberately NOT routed through the guard. #439\'s broad-guard veto is why this is asserted rather than assumed',{tapped,plies:q1});
    L.say(b.errs.length===0&&b2.errs.length===0,G+' F9 zero app console errors over the mate and rematch blocks',b.errs.concat(b2.errs).slice(0,3));
    await b.close(); await b2.close();
  });

  /* BLOCKS J AND K RUN AT KUNAL'S GEOMETRY ONLY, and the reason is stated rather than left to be assumed.
     Every assertion in them is a condition on GAME STATE - did the position survive a tap, did the control
     arm - with no viewport term anywhere in the expression under test, so running them at 320x568 and 390x844
     would buy repetition rather than discovery [#411]. They are also the two most expensive blocks in the
     gate: each drives a full review or lesson entry. The LAYOUT assertions (B3, C4, H1) do run at all three,
     because those are the ones a geometry can change. */
  if(g.w===375&&g.h===730){ // Kunal's geometry by its DIMENSIONS, not the key 'kunal' [#545 item (4)]
  // ---------- J. A POSITION LOADED BUT NOT YET MOVED IN. Both antagonists, from different doors. ----------
  // B drove Review -> ⋯ -> "Play from here" -> "▶ Play this position" and measured 10 of 64 squares changing on
  // ONE tap; A drove the LESSON route (block K) and got a board signature byte-identical to a fresh game. The
  // same committer carries a BOARD SCAN (gates/regress/174-scan-check-then-ask-then-play.js plays on from a scanned
  // position), which costs a photograph of a real board and lands at ZERO plies. A ply-count predicate is GREEN
  // over all of it. PIECE COUNT is the signature: the opening array has 32 and any real mid-game position fewer,
  // so "the position survived" is a number rather than a look.
  ST.play(G+' J, a loaded position',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-loaded-'+G}); await b.open();
    let reached=false;
    try{ await R.states['moves-ply10'](b);
         await b.tapCt('rev-more',500);                        // gate 55's own route into the ⋯ sheet
         await b.tapText(/^(Play the computer from here|Play vs Computer)$/,{wait:900});
         await b.tapText(/^Play this position$/,{wait:1600});
         reached=true; }catch(e){}
    const p0=reached?await P.plies(b):null, n0=reached?await pieces(b):null;
    L.say(reached&&p0===0&&n0>0&&n0<32,G+' J0 ARRIVAL: a position is LOADED on the board at ZERO plies - '+n0+' pieces, so it is not the opening array, and the move list is empty so a ply count sees nothing to lose',{reached,plies:p0,pieces:n0});
    if(reached&&p0===0&&n0>0&&n0<32){
      await openMenu(b);
      const w=await warnRow(b);
      L.say(!!w&&!!(w.t||'').length,G+' J2 the sheet SAYS these controls start a new game even though no move has been played - on a ply-count predicate it said nothing at all',w);
      const keys=Object.keys(await pills(b));
      const t=keys.includes('No clock')?'No clock':keys[0];
      const okJ=await tryTap(()=>tapPill(b,t));
      const n1=await pieces(b);
      L.say(okJ&&n1===n0,G+' J1 ONE TAP ON A SETUP PILL DOES NOT DESTROY THE LOADED POSITION: still '+n1+' pieces (was '+n0+')',{tapped:okJ,before:n0,after:n1});
      const okJ2=await tryTap(()=>tapPill(b,t));
      const n2=await pieces(b);
      L.say(okJ2&&n2===32,G+' J3 and the second tap on the SAME pill does start the new game: '+n2+' pieces, the full opening array',{tapped:okJ2,pieces:n2});
    }else{for(const id of ['J1','J2','J3'])L.say(false,G+' '+id+' NOT RUN: the loaded-position state was not reached',{reached,plies:p0,pieces:n0});}
    L.say(b.errs.length===0,G+' J9 zero app console errors over the loaded-position block',b.errs.slice(0,3));
    await b.close();
  });

  // ---------- K. THE LESSON PRACTICE SHEET. Antagonist A's F2, and a comment said it was guarded. ----------
  // chess.jsx's own comment claimed this route was "guarded at its own button, on `isOver`". `isOver` asks
  // whether the LESSON position is terminal and says nothing about the live Play game, so A drove it with a
  // 3-ply game running and took the move row from "1.f3 1...e5 2.g4" to empty on ONE tap. The comment is
  // withdrawn in chess.jsx and the site now goes through guardReset.
  ST.play(G+' K, the lesson sheet',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-lesson-'+G}); await b.open();
    await P.states['pp-m0'](b);
    const START=await placement(b);              // this session's own opening array, not a constant
    await b.move('f2','f3'); await b.move('e7','e5'); await b.move('g2','g4'); await b.settle(450);
    const p0=await P.plies(b);
    let at=false; try{ await LE.states['practice-more'](b); at=true; }catch(e){}
    const label=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="learn-play-position"]');return e?{t:(e.innerText||'').trim(),dis:!!e.disabled}:null;});
    const l0=at?await label():null;
    L.say(p0===3&&at&&!!l0&&!l0.dis,G+' K0 ARRIVAL: a 3-ply Pass & Play game is running AND the lesson practice sheet offers an enabled "Play this position vs Computer"',{plies:p0,at,label:l0});
    if(p0===3&&at&&l0&&!l0.dis){
      await b.tapCt('learn-play-position',700).catch(()=>{});
      const l1=await label();
      CONFIRMS.push({g:G,control:'lesson Play this position',text:l1?l1.t:null});
      L.say(!!l1&&/Tap again/.test(l1.t||''),G+' K1 ONE TAP ARMS INSTEAD OF STARTING: the lesson sheet is still up and its button now asks for a second tap',l1);
      await b.tapCt('learn-play-position',900).catch(()=>{});
      const s2=await placement(b), p2=await P.plies(b);
      L.say(!!s2&&s2!==START&&p2===0,G+' K2 and the second tap DOES start the LESSON position - the board occupancy differs from this session\'s own opening array, at 0 plies - so the arm is not a dead end',{differs:s2!==START,plies:p2});
    }else{for(const id of ['K1','K2'])L.say(false,G+' '+id+' NOT RUN: lesson practice sheet not reached over a live game',{plies:p0,at,label:l0});}
    L.say(b.errs.length===0,G+' K9 zero app console errors over the lesson block',b.errs.slice(0,3));
    await b.close();
  });

  /* K3. THE SAME BUTTON WITH NO GAME TO LOSE, AND IT IS HERE BECAUSE MY OWN FIX FOR THE ANTAGONISTS' VETO BROKE IT.
     `game` is shared across modes and in learn mode it holds the LESSON's position, so a board-only predicate is
     TRUE on every lesson screen. Measured on the candidate built to close the veto: with no Play game in existence
     the button relabelled itself to "Tap again to discard your game and play this" - two taps demanded, and a
     sentence that is false. Neither antagonist found it, because it was in the code I wrote in answer to them.
     This is the assertion that would have. */
  ST.play(G+' K3, no game to lose',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-lesson-nogame-'+G}); await b.open();
    let at=false; try{ await LE.states['practice-more'](b); at=true; }catch(e){}
    const lab=async()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="learn-play-position"]');return e?(e.innerText||'').trim():null;});
    const l0=at?await lab():null;
    L.say(at&&!!l0&&/Play this position/.test(l0),G+' K3a ARRIVAL: the lesson practice sheet is open with NO Play game in existence',{at,label:l0});
    if(at&&l0){
      await b.tapCt('learn-play-position',900).catch(()=>{});
      const l1=await lab(), inPlay=await b.page.evaluate(()=>!!document.querySelector('[data-ct="play-moverow"]'));
      L.say(l1===null&&inPlay,G+' K3b ONE TAP COMMITS WHEN THERE IS NOTHING TO LOSE: the lesson sheet is gone and the Play screen is up, rather than a second tap being demanded and a sentence about discarding a game the player does not have',{labelAfter:l1,inPlay});
    }else{L.say(false,G+' K3b NOT RUN: lesson practice sheet not reached',{at,label:l0});}
    L.say(b.errs.length===0,G+' K3z zero app console errors',b.errs.slice(0,3));
    await b.close();
  });
  // X0 [#550 item (75)]: the setup sheet's Start over a live game - the fourth replacing control, guarded since #469 and driven by no
  // block here until now. Arm it, read its text, and tap the SAME element again: the confirm target is the control that was tapped.
  ST.play(G+' X0, the setup Start',async()=>{
    const b=await L.launch({geo:L.geoKey({w:g.w,h:g.h}),name:'b70-start-'+G}); await b.open();
    const p0=await liveGame(b,3);
    let t1=null,p2=null,ok=false;
    try{await b.home();await b.tile('Play');await b.settle(600);
      await b.tapCt('setup-start',700);
      t1=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="setup-start"]');return e?(e.innerText||'').trim():null;});
      await b.tapCt('setup-start',1100);p2=await P.plies(b);ok=true;}catch(e){L.note(G+' X0 drive threw: '+String(e).slice(0,120));}
    L.say(p0===3&&ok&&/^Tap again/.test(t1||''),G+' X0 over a 3-ply live game ONE tap on the setup sheet\'s Start arms instead of starting ("'+t1+'")',{plies:p0,t1});
    L.say(p0===3&&ok&&p2===0,G+' X0 and a second tap on the SAME control starts the new game (plies '+p2+'): the thing tapped twice is the same thing',{p2});
    CONFIRMS.push({g:G,control:'setup Start',text:t1});
    await b.close();
  });
  } // end of the kunal-only J/K blocks
}
  /* Y [#553 B2; jobs/us-r16-clause-5-bundles-three-claims-under-one-case-2026-10-06, the 15 Nov checker's gap]: EVERY Game-setup pill, ONE
     AT A TIME, over a live game against the computer (cpu-4ply, so the colour pills render too - Pass and Play hides them): vs Human, vs
     Computer, Online, No clock, the eight clocks, White and Black - 14 controls, where blocks C and D drive two. For each, on a FRESH game:
     one tap keeps the game and arms ONLY the pill tapped (the amber one is that pill and no other) with the shared words on screen; the
     same pill tapped again replaces the game (plies differ: a new game, Black's bot reply, or Online leaving the board). US-R16 5a (asks
     first), 5b (same words, every control) and 5c (the thing tapped twice is the thing that armed), asserted over the SET with the count
     printed. At his phone (kunal761). The checker's plant B - the 3+1 pill keyed to No clock's arm - passes every block above and reds
     5c here. */
  ST.play('Y, every setup pill',async()=>{const WY='Tap again to discard your game';
   const YG='kunal761';const ylist=[];
   {const b=await L.launch({geo:L.geoKey(YG),name:'b70-y-keys'});await b.open();let ks=[];
    try{await P.states['cpu-4ply'](b);await openMenu(b);ks=Object.keys(await pills(b));}catch(e){L.note('Y keys: '+String(e).slice(0,120));}
    await b.close();
    L.say(ks.length>=14,'TC-R45c Y DENOMINATOR over a live game vs the computer the Game-setup sheet shows '+ks.length+' pills, each driven below on its own game ('+ks.join(', ')+')',ks);
    const game=(k,at)=>async()=>{const c=await L.launch({geo:L.geoKey(YG),name:'b70-y'});await c.open();let r={k,ok:false};
      try{await P.states['cpu-4ply'](c);const p0=await P.plies(c);await openMenu(c);
        const t1=await tryTap(()=>tapPill(c,k));const a=await pills(c);const am=Object.keys(a).filter(x=>amber(a[x].bg));const p1=await P.plies(c);const w=await warnRow(c);
        if(/Online/.test(k)){   /* PL10 and PL16 (batch 18): a game online does not take the kept game's place, so this pill has nothing to ask: one tap opens Online, and the game waits */
          await c.settle(700);const held=await c.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_keptgame')||'null').mv.length;}catch(e){return null;}});
          r={k,free:true,ok:t1,p0,held,armed:am,text:w?(w.t||'').trim():null,page:await c.page.evaluate(()=>/then share a code/.test(document.body.innerText))/* the Online page of somebody who is not signed in */};}
        else{const t2=await tryTap(()=>tapPill(c,k));await c.settle(700);const p2=await P.plies(c);
        r={k,ok:t1&&t2,p0,p1,armed:am,text:w?(w.t||'').trim():null,p2};}}catch(e){r.err=String(e).slice(0,100);}
      ylist[at]=r;await c.close();};
    // [QA50] each pill's own game goes on the stage and this block leaves it until all of them are played; with CT_STAGE_SERIAL=1 no block leaves, and they are played here one by one
    if(ST.stepOff())await Promise.all(ks.map((k,at)=>ST.play('Y '+k,game(k,at))));else for(let at=0;at<ks.length;at++)await game(ks[at],at)();
    const free=ylist.filter(r=>r.free);ylist.splice(0,ylist.length,...ylist.filter(r=>!r.free));
    L.say(free.length===1&&free[0].ok&&free[0].page&&free[0].p0>0&&free[0].held===free[0].p0&&!free[0].armed.length,'TC-R45a Y the one pill that asks for nothing is Online: one tap opens it, and the game he left is kept with its '+(free[0]&&free[0].held)+' moves (PL10)',free);
    ylist.forEach(r=>CONFIRMS.push({g:YG,control:'Game-setup pill '+r.k,text:r.text||null}));   // in the sheet's order, whichever game ended first
   }
   const n=ylist.length;
   const kept=ylist.filter(r=>r.ok&&r.p0>0&&r.p1===r.p0);
   L.say(n>=13&&kept.length===n,'TC-R45a Y one tap on each of the '+n+' pills keeps the game ('+kept.length+' of '+n+' kept their plies)',ylist.filter(r=>!kept.includes(r)));
   const same=ylist.filter(r=>r.armed&&r.armed.length===1&&r.armed[0]===r.k);
   L.say(n>=13&&same.length===n,'TC-R45c Y the pill the first tap ARMS is the pill tapped, and only it, for all '+n+' ('+same.length+' of '+n+'; armed elsewhere: '+ylist.filter(r=>!same.includes(r)).map(r=>r.k+' -> '+JSON.stringify(r.armed)).join(', ')+')',ylist.filter(r=>!same.includes(r)));
   const words=ylist.filter(r=>r.text===WY);
   L.say(n>=13&&words.length===n,'TC-R45b Y every one of the '+n+' pills, armed, shows the shared words "'+WY+'" ('+words.length+' of '+n+')',ylist.filter(r=>!words.includes(r)).map(r=>({k:r.k,text:r.text})));
   const repl=ylist.filter(r=>r.ok&&r.p2!==r.p0);
   L.say(n>=13&&repl.length===n,'TC-R45c Y and a second tap on the SAME pill replaces the game, for all '+n+' ('+repl.length+' of '+n+')',ylist.filter(r=>!repl.includes(r)));
  });
  await ST.all();
  /* X [#550 item (75); US-R16 clauses 5b and 5c, Kunal's B9C-CONFIRM-WORDS 'same-words']: OVER THE SET of game-replacing controls this gate
     arms, the confirm text is ONE string, and it is the shared wording. The count prints every run; a control whose text was not read is a
     red, never a skip. The set: the More sheet's New game, the Game-setup pills' warning row, the lesson's Play this position and the setup
     Start (X0). */
  {const W='Tap again to discard your game';
   /* [QA50] the blocks above end in the order the stage lets them, so the armings are put back in the order they were always made: size by size, block by block, then Y's */
   const RANK=(c)=>['kunal','320x568','390x844','kunal761'].indexOf(c.g)*10+Math.max(0,['More sheet New game','Game-setup pill (the warning row; the armed pill is amber)','lesson Play this position','setup Start'].indexOf(c.control));
   CONFIRMS.sort((x,y)=>RANK(x)-RANK(y));
   const kinds=[...new Set(CONFIRMS.map(c=>c.control))];
   const KMIN=process.env.CT_B70_ONLY_Y==='1'?13:15;   /* #553: the set now holds block Y's 14 pills beside the four blocks above (the 15 Nov checker asked for at least the 11 the case names) */
   L.say(kinds.length>=KMIN&&CONFIRMS.every(c=>c.text),'TC-R45b X DENOMINATOR the confirm text was read on '+CONFIRMS.length+' arming(s) over '+kinds.length+' controls ('+kinds.join('; ')+')',CONFIRMS);
   const texts=[...new Set(CONFIRMS.map(c=>c.text))];
   L.say(kinds.length>=KMIN&&texts.length===1&&texts[0]===W,'TC-R45b X every game-replacing control asks with the SAME words, "'+W+'" ('+texts.length+' distinct: '+texts.map(t=>JSON.stringify(t)).join(', ')+')',CONFIRMS);}
},'70-live-game-reset-guard');
// SELECTOR-OPENED: setup-reset-warn control=aaec56b round 2: the warning found by its words; c1 renamed the hook and showed it with nothing to lose, E2 red
