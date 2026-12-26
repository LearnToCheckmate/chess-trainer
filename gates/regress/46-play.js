// RENUMBERED BY THE BUILD SESSION, 2026-09-14. This file was authored as 44-play.js. The build session had
// already committed and pushed gates/regress/43-tcrl-analysis.js (TC-RL batch 1) the same afternoon,
// so 43 AND 44 were both spoken for by the time these two lanes arrived. Theirs moved rather than mine
// because 43-tcrl-analysis is referenced by name in a pushed commit, in gates/logs/, in RUN-LOG.md and
// in claude/stories/README.md, and renaming it would rewrite the record of what was measured and when.
// Nothing else changed: gates.sh runs gates/regress/*.js in NAME order, so the number is ordering only.
//
// regress/46-play.js  (authored as 44-play.js)  THE PLAY SCREEN IN A LIVE GAME. Authored 2026-09-14. Every number below was MEASURED
// on the running build - first on a local build of chess.jsx at commit 06502c7, then re-run and confirmed
// identical against the committed bundle #386 - 2026-09-14 10:17 ET. 128 PASS, 0 FAIL on both. Nothing here
// is inferred from source; where a line cites chess.jsx it is citing the reason, not the evidence.
//
// WHY THIS FILE EXISTS. Play is the screen Kunal is in every session and until today it had ZERO user stories
// and ZERO test cases. The antagonist pass recorded in gate 34's header found NO existing assertion that fails
// on a live-play change: 13-play-after-moves guards the board's SIZE across four plies, 10-gameover guards it
// across a mate, 34-takeback guards one sheet row. Nothing guarded the control row, the preview, the hint, the
// flip, the clock, the status line or what the screen becomes when the game ends. This gate is that guard.
//
// WHAT IT GUARDS (US-PL-01 … US-PL-10 / TC-PL-001 … TC-PL-030, claude/stories/PLAY-LANE-2026-09-14.md) [R18 #550: that path was never in this repository - no commit in any history holds it - so the citation is kept and listed with its reason in gates/verify-log.sh --citations ALLOW]
//   1  the board is a PINNED size per geometry in a live game, and nothing scrolls on either axis
//   2  the two player bars are the board's width and carry the ⌂ and ☰ chrome
//   3  the control row is exactly Moves Back Forward Hint Flip More, 51 tall, fully inside the viewport
//   4  Moves toggles the list's VISIBILITY and the board does not move (the #373 rule)
//   5  Back/Forward step the painted position; Forward is dead at the live head, Back at move 0
//   6  a board tap while previewing returns to live and plays NO move
//   7  Hint paints exactly two squares and clears on the next move, without moving the board
//   8  Flip turns the board and swaps the bars, without moving the board
//   9  a clock counts down the side to move only, and not before the first move
//  10  at game over the row becomes Moves Back Forward Review Rematch More, the result card shows, fades at
//      2600ms and UNMOUNTS at 3300ms (chess.jsx:3333) - there is no "8s fade" and block 11b says why,
//      Resign leaves the sheet, and the board is the same PINNED size it was mid-game
//
// PINNED, NOT SELF-COMPARED. Every size below is the number measured for that geometry, in the spirit of the
// #381 note in 10-gameover.js: a gate that compares a value only against itself is true of a board that has
// been the wrong size since before its first sample. If a deliberate change moves one of these, move it here
// with the change - never re-pin it to whatever the build now happens to produce.
//
// THREE MEASUREMENT RULES OBEYED HERE, because breaking them produced three false findings in one night:
//   - #root carries overflow-y:auto by design, so document.scrollingElement never scrolls in this app. Reach is
//     measured with L.over() (bottom-most laid-out child of #root vs the viewport), never docScrollY.
//   - getBoundingClientRect() includes transforms, and every piece sits in scale(1.06). Nothing here measures a
//     piece box; the board is the CSS grid (L.board()) and the pieces are counted, not measured.
//   - locator.click() auto-scrolls its target into view, so a control a thumb cannot reach passes for the
//     harness. Every control-row rect below is asserted BEFORE anything is clicked.
//
// NUMBERING: 40 was NOT free (40-reachability.js). 43 was taken by the Play SETUP lane, which published
// gates/regress/43-play-setup.js the same afternoon and got there first, so this file is 44. The two lanes do
// not overlap: 43 covers the New Game sheet up to "Start game"; 44 starts the moment a game is running.
//
// NEGATIVE CONTROLS. A green that has never been disproved is worth nothing, and two gates were caught blind
// that way. Four one-line edits were applied to a SCRATCH copy of chess.jsx, built to a trial bundle outside the
// repo and run through CT_APP; chess.jsx was restored before each run and the repo is untouched. All four went
// red, each on the assertions it should and on no others:
//   NC1  _CBtn  padding:'7px 2px' -> '3px 2px'
//        -> "every control button is 51 tall" reads 43, AND the board grows 288 -> 298, so the PINNED board
//           assertion goes red too. This is the #381 lesson exactly: 8px off a button silently resizes the
//           board, and only a pinned number sees it.
//   NC2  const _pLive=(...) -> const _pLive=false      (un-reserves the moves panel: the #373 regression)
//        -> "Moves toggles VISIBILITY" reads null (the row unmounted) and the board jumps top 66.8 -> 103
//           and collapses 288 -> 192, the pre-#371 number.
//   NC3  onPtrDown  pvIdxRef.current!=null -> false    (drops the preview-tap guard)
//        -> "one board tap while previewing ... plays NO move" goes red at all three geometries, and nothing
//           else does.
//   NC4  requestHint  if(mv)setPlayHintMv(mv) -> setPlayHintMv(null)
//        -> "Hint paints exactly TWO squares" reads 0. One assertion, only that one.
// The remaining controls are named per property in claude/stories/PLAY-LANE-2026-09-14.md; they were not run. [R18 #550: that path was never in this repository - no commit in any history holds it - so the citation is kept and listed with its reason in gates/verify-log.sh --citations ALLOW]
'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');
const P=require('../drive/play');

// ── local helpers, because two of drive/play.js's are blind on this build (both reported in the doc) ──
// movesShown() there reads !!document.querySelector('[data-ct="moves-head"]'), but #373 made the panel
// ALWAYS laid out and merely visibility:hidden when Moves is off (chess.jsx:5885), so the head never leaves
// the DOM and that helper returns true in BOTH states. Measure the computed visibility instead.
const movesVis=(b)=>b.page.evaluate(()=>{const p=document.querySelector('[data-ct="moves-panel"]');return p?getComputedStyle(p).visibility:null;});
// Plies from the MOVES panel, one token per line, SAN only - the 34-takeback idiom, kept identical on purpose
// so the two gates cannot drift apart. NOTE it follows the PREVIEWED position, not the whole game.
// batch 13 (his q29; jobs/short-upright-boards-sized-to-height-2026-11-12): on 320x568 vs the computer the panel is a CLOSED SHEET
// (data-sheet="1", visibility hidden), and innerText reads nothing under visibility:hidden - so the count makes it visible for the one
// read and puts it back. The sheet is position:fixed and out of the column, so the read moves nothing.
const plyCount=(b)=>b.page.evaluate(()=>{const p=document.querySelector('[data-ct="moves-panel"]');if(!p)return -1;
  const SAN=/^(?:[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?|O-O(?:-O)?)[+#]?$/;
  const sh=p.getAttribute('data-sheet')==='1',v0=p.style.visibility;if(sh)p.style.visibility='visible';
  const t=(p.innerText||'');if(sh)p.style.visibility=v0;
  return t.replace(/ /g,' ').split('\n').map(x=>x.trim()).filter(x=>SAN.test(x)).length;});
// sansOf(b) [batch 18, QA49, B17]: the same reading as plyCount, the moves themselves instead of how many (the PREVIEWED position's, like the count).
const sansOf=(b)=>b.page.evaluate(()=>{const p=document.querySelector('[data-ct="moves-panel"]');if(!p)return null;
  const SAN=/^(?:[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?|O-O(?:-O)?)[+#]?$/;
  const sh=p.getAttribute('data-sheet')==='1',v0=p.style.visibility;if(sh)p.style.visibility='visible';
  const t=(p.innerText||'');if(sh)p.style.visibility=v0;
  return t.replace(/ /g,' ').split('\n').map(x=>x.trim()).filter(x=>SAN.test(x));});
const movesSheetHere=(b)=>b.page.evaluate(()=>{const p=document.querySelector('[data-ct="moves-panel"]');return !!p&&p.getAttribute('data-sheet')==='1'&&getComputedStyle(p).position==='fixed';});
// The six control buttons, in DOM order, with rects. Matched on their own text so the sheet's rows cannot
// be picked up by mistake.
const rowBtns=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('button')]
  .filter(x=>{const r=x.getBoundingClientRect();const t=(x.innerText||'').trim()||x.getAttribute('aria-label')||'';return r.width>1&&r.height>1&&/^(Moves|Back|Forward|Hint|Flip|More|Review|Rematch)$/.test(t);})   /* batch 13 (jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18): the row is icons only, so a button with no words is named by its aria-label */
  .map(x=>{const r=x.getBoundingClientRect();return {t:(x.innerText||'').trim()||x.getAttribute('aria-label')||'',x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,bottom:Math.round(r.bottom*10)/10,right:Math.round(r.right*10)/10,dis:!!x.disabled};}));
// The hint paints HL_HINT (chess.jsx:1111, 'rgba(255,200,30,.75)') on the from and to squares. There is no
// data-ct on the hint - counting the painted squares is the only measurement available, and it is exact.
const hintSquares=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('div')].filter(d=>d.style.background==='rgba(255, 200, 30, 0.75)').length);
// The clock pill has NO data-ct either (chess.jsx:6016); it is the m:ss inside a player bar.
const clockOf=(b,bar)=>b.page.evaluate((s)=>{const e=document.querySelector('[data-ct="'+s+'"]');if(!e)return null;const m=(e.innerText||'').match(/\d+:\d\d/);return m?m[0]:null;},bar);
const barText=(b,bar)=>b.text('[data-ct="'+bar+'"]');
const sheetRows=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="more-sheet"]');if(!s)return null;
  return [...s.querySelectorAll('button')].map(x=>{const r=x.getBoundingClientRect();return {t:(x.innerText||'').trim(),h:Math.round(r.height*10)/10,bottom:Math.round(r.bottom*10)/10,dis:!!x.disabled};});});
const shutSheet=async(b)=>{await b.page.mouse.click(4,4);await b.settle(350);};
const near=(a,c)=>a!=null&&c!=null&&Math.abs(a-c)<0.6;
// #545 item (35): gates/regress/35-width-containment.js's `overhang`, COPIED VERBATIM (extracted by script, not
// retyped) so the live game is asked the question that gate already asks of every other screen: does any painted box,
// whose layout box above its outermost transform is past the viewport, sit past the right edge with no scroller that
// can bring it back? IF ONE OF THE TWO COPIES CHANGES, CHANGE BOTH - a drift between them is two different oracles.
const overhangLive=(b)=>b.page.evaluate(()=>{
  const W=window.innerWidth,out=[],excused=[];
  // STOP AT THE FIRST CLIPPING ANCESTOR. The first version of this walk kept climbing past an overflow:hidden
  // ancestor looking for a scroller further up, and so excused the very defect this gate was written to catch:
  // "Other lines (2)" sits inside a hidden container with a scroller above it, and was reported as reachable.
  // It is not reachable - hidden means the overhang is simply gone. Only a scroller met BEFORE any hidden
  // ancestor makes content reachable, and only if it can ACTUALLY scroll: the lesson column carries
  // overflow-x:auto with scrollWidth equal to clientWidth, which scrolls nowhere.
  const reachable=(el)=>{
    for(let p=el.parentElement;p&&p!==document.documentElement;p=p.parentElement){
      const ox=getComputedStyle(p).overflowX;
      if(ox==='visible')continue;
      if(ox==='auto'||ox==='scroll')return p.scrollWidth>p.clientWidth+0.5;   // a scroller that cannot scroll is a clip
      return false;                                                          // hidden/clip eats it
    }
    return false;
  };
  // The box that LAYOUT put where it is, for an element a transform has moved or scaled. Walk from the element
  // up to the first clipping ancestor; if anything in that span carries a transform, the honest reference is
  // the first box ABOVE the outermost transformed one, because everything below it was placed by paint.
  //
  // Asking "does this element have a transform" is not enough, and getting that wrong is what made the first
  // run of this version still report the piece IMAGES. The img sits inside the scaled div and has
  // transform:none itself, so a walk that stops at the first untransformed element stops on the img and
  // excuses nothing. The scale is on its parent.
  const layoutRef=(el)=>{
    let outermost=null;
    for(let p=el;p&&p!==document.documentElement;p=p.parentElement){
      if(getComputedStyle(p).transform!=='none')outermost=p;
      const ox=getComputedStyle(p).overflowX;
      if(p!==el&&ox!=='visible')break;          // the clip bounds the span: past it is a different question
    }
    return outermost?outermost.parentElement:null;
  };
  for(const el of document.body.querySelectorAll('*')){
    const tag=el.tagName;
    if(tag==='STYLE'||tag==='SCRIPT'||tag==='DEFS'||tag==='LINK'||tag==='META')continue;
    // SKIP THE INSIDE OF AN SVG, MEASURE THE SVG ITSELF. A path or ellipse drawn outside its own viewBox is
    // clipped by the svg element by design - that is how scenery is drawn - and reporting it is a false
    // positive. The giveaway in the first run of this gate: the same shapes reported identical absolute
    // coordinates (left 474.3) at 320 AND at 375, which is a fixed user-space coordinate, not a layout that
    // failed to fit. What matters for containment is where the <svg> BOX sits, and that is still measured.
    if(el.ownerSVGElement)continue;
    const st=getComputedStyle(el);
    if(st.display==='none'||st.visibility==='hidden'||parseFloat(st.opacity||'1')===0)continue;
    const r=el.getBoundingClientRect();
    if(r.width<1||r.height<1)continue;
    if(r.bottom<=0||r.top>=window.innerHeight)continue;   // off-screen vertically: not this gate's business
    if(r.right<=W+0.5)continue;
    if(reachable(el))continue;
    const u=layoutRef(el);
    if(u&&u.getBoundingClientRect().right<=W+0.5){
      excused.push({tag:tag.toLowerCase(),w:Math.round(r.width*100)/100,ref:Math.round(u.getBoundingClientRect().width*100)/100});
      continue;
    }
    out.push({
      ct:el.getAttribute('data-ct')||null,
      tag:tag.toLowerCase(),
      text:(el.innerText||'').replace(/\s+/g,' ').trim().slice(0,40),
      left:Math.round(r.left*10)/10,right:Math.round(r.right*10)/10,
      over:Math.round((r.right-W)*10)/10,w:Math.round(r.width*10)/10,
    });
  }
  // the outermost offender per overhang is the useful one; children repeat their parent's overflow
  out.sort((a,b)=>b.over-a.over);
  return {off:out.slice(0,8),excused};
});

// Measured on #900, 2026-09-14. vs Computer the eval bar takes 18px off the left, so the board is narrower
// than in Pass & Play at the same width; the bars are flex:1 1 0 and absorb the leftover height, so they are
// taller where the board is narrower. Both facts are why every number here is per-geometry.
// #548 item (92) RE-PINNED, measured on the #548 trial with the same probe that reproduces the old pins on main c7f6a1228e43 to 0.1px:
// Home and Menu have a 44px top row of their own and the move strip under the board is gone, so every board sits lower and at 320x568
// the boards are WIDER (vs Computer 288 -> 298, Pass & Play 272 -> 280); at 375x730 and 390x844 the widths are unchanged.
// #550 item (64) move 1 RE-PINNED vs Computer, measured on trial 02206a0f900e: the eval bar moved ABOVE the board (Kunal's B9C-BOARD-SIZE
// "all-three"), so where WIDTH binds the board is edge to edge (kunal730 353 -> 375, 390 368 -> 390) and where HEIGHT binds it is smaller
// (se 298 -> 272, the bar's 22px of height); every vs-Computer board starts 22 to 23px lower. Was: se 298 at (20,88) bars 34, kunal730 353 at
// (20,121.7) bars 67.7, 390 368 at (20,128) bars 74. The cost on short screens is run question q35. Pass & Play has no eval bar and is unchanged.
/* #550 a35 (his final rule): on short portrait screens the bar stays BESIDE, so se is back to its #548 pins */
/* batch 13, REVERSED ON HIS WORD (run-question q29, about 3:01-3:05pm EST Fri 20 Nov 2026; jobs/short-upright-boards-sized-to-height-2026-11-12):
   at 320x568 vs the computer the eval bar is ABOVE, the board the full width and the move list behind its Moves button as a sheet (chess.jsx
   playFit), so se is 320 at (0,129) with the bars 53 tall (they take the room the move list left). Was 298 at (20,88), bars 34; that held on
   54754943's tree (trial a5a69f3a4462), see the CONTROL-RECORD. */
/* RE-PINNED [#555 B2, jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his pick docs/run-answers
   build__1796689671409-q18-answer: "Play: the moves box goes above the opponent's bar. Then the board at 226"]: at 375x730 and 390x844 the board is
   at the one height, 226, and the bars sit at their floor, 46 (the spare is the moves box's above and the foot's); Pass & Play is 226 at 390x844,
   221.5 at 375x730 (its taller button row leaves less spare than 226 needs) and 150 at 320x568 (its move list above the top bar now). 320x568 vs
   the computer is unchanged (the sheet tier). Measured on trial 3c77508f368e (f94a1df1's tree). */
/* batch 18 LY23 (jobs/every-board-starts-at-226-the-computer-game-gets-the-thin-eval-bar-and-review-holds-226-without-its-graph-2026-12-20): the
   bar above the board 17+5 -> 8+6, so at 320x568 the 8 it gave back went 4 to the top player bar and 4 to the board's top (129 -> 125); both bars 53 -> 57 (
   measured on the trial aa91fd529177); kunal730 and 390 unchanged (the moves box absorbs). */
const CPU={se:{bw:320,bx:0,by:125,barW:320,barH:57},kunal730:{bw:375,bx:0,by:226,barW:375,barH:46},'390':{bw:390,bx:0,by:226,barW:390,barH:46}};
// #550 short upright (BSA-P-27, q42): at 320x568 Pass & Play folds 'vs Human' into the top row and trims its gaps, so the board is the full 320 at x=0, y=82.8 (measured on the round-7 bundle c5269256d63e)
const PP ={se:{bw:320,bx:0,by:150,barW:320,barH:33},kunal730:{bw:375,bx:0,by:221.5,barW:375,barH:58.7},'390':{bw:390,bx:0,by:226,barW:390,barH:74}};
// RE-KEYED batch 17 LY20 (pick A): Back is the row's first [0], Forward its last [5], Review the third [2] (was [1], [2], [3])
const ROW_LIVE=['Back','Moves','Hint','More','Flip','Forward']; // RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): back arrows left, the screen's own buttons, Flip, forward arrows right
const ROW_OVER=['Back','Moves','Review','Rematch','More','Forward'];

L.run(async()=>{

  // ══ 1-6: the live screen, vs Computer, at three widths ══════════════════════════════════════════════
  for(const geo of ['se','kunal730','390']){
    const W=CPU[geo];
    const b=await L.launch(L.geoOpts({geo,name:'play-'+geo,store:{ct_pool:'3'}}));await b.open();
    await P.states['cpu-m0'](b);

    // --- TC-PL-005/006: at move 0 there is nothing to step through.
    const r0=await rowBtns(b);
    L.say(r0.length===6&&r0.map(x=>x.t).join(',')===ROW_LIVE.join(','),geo+': at move 0 the control row is exactly '+ROW_LIVE.join(' · '),r0.map(x=>x.t).join(','));
    L.say(r0[0]&&r0[0].dis===true&&r0[5]&&r0[5].dis===true,geo+': at move 0 Back AND Forward are disabled - there is no position behind and none ahead',{back:r0[0]&&r0[0].dis,forward:r0[5]&&r0[5].dis});
    L.say((await plyCount(b))===0,geo+': the MOVES panel holds no plies at move 0 (the empty-state line is not a ply)',await plyCount(b));

    await P.states['cpu-4ply'](b);
    const m=await b.metrics();

    // --- TC-PL-001: the board is the size measured for THIS geometry, not merely the size it was a moment ago.
    L.say(!!m.board&&near(m.board.w,W.bw)&&near(m.board.left,W.bx)&&near(m.board.top,W.by),
      geo+': the vs-Computer board is '+W.bw+' wide at ('+W.bx+','+W.by+') - the measured size for this geometry',{measured:m.board,want:W});
    L.say(m.over.over<=0,geo+': nothing scrolls vertically in a live game',m.over);
    const sw=await b.page.evaluate(()=>document.documentElement.scrollWidth);
    L.say(sw===b.geo.w,geo+': nothing scrolls sideways either (scrollWidth '+sw+' = viewport '+b.geo.w+')');
    // #545 item (35) [jobs/gate-46s-sideways-reach-assertion-asks-documentelement-in-an-app-whose-scroller-is-root-...-2026-10-23].
    // THE LINE ABOVE CANNOT FAIL, AND IT IS KEPT ONLY SO NO EXISTING RECORD MOVES: index.html sets html and body
    // overflow:hidden (body position:fixed, inset:0), and #root is the app's scroller with overflow-x unset, which
    // computes to auto - so #root absorbs any horizontal overflow into ITS OWN scroll box and documentElement's
    // scrollWidth is the viewport whatever happens inside. This file's own header says reach is measured with
    // L.over(), never docScrollY, because #root is the scroller; nobody had applied that rule to x. The question
    // this asks is the one CLAUDE.md calls the real unrecoverable bug - HORIZONTAL spill past the viewport - and it
    // asks the box that moves: #root's own scrollWidth against its clientWidth, with overflow-x read so a reader can
    // see which box and which policy. Asserted on its own line, plus a denominator line: #root was found and is the
    // width of the viewport, so a missing #root reads red instead of 0 <= 0.
    const sx=await b.page.evaluate(()=>{const r=document.getElementById('root');if(!r)return null;
      return {rootScrollW:r.scrollWidth,rootClientW:r.clientWidth,rootOverflowX:getComputedStyle(r).overflowX,docScrollW:document.documentElement.scrollWidth};});
    L.say(!!sx&&Math.abs(sx.rootClientW-b.geo.w)<=1,geo+': #root, the app’s scroller, was found and is the viewport’s width, so the sideways check below reads the right box',sx);
    L.say(!!sx&&sx.rootScrollW<=sx.rootClientW,geo+': nothing in the live game runs off the right edge - #root has NO horizontal scroll range (its scrollWidth is not wider than its clientWidth). Asked of #root and not of documentElement, which html/body overflow:hidden pins to the viewport [#545]',sx);
    // AND THE LINE ABOVE IS NOT ENOUGH EITHER, MEASURED: on a trial bundle whose player bars are 60px wider than
    // the board (bars 348 wide on a 320 phone), #root's scrollWidth stayed 320 - an overflow:hidden box inside #root
    // clips the spill, so NO scroll range anywhere moves, and the overflow is simply unreachable. So the
    // painted-box check below is the one that sees it; the #root line stays because it is true and cheap.
    const ohl=await overhangLive(b);
    L.say(ohl.off.length===0,geo+': no painted box in the live game sits past the right edge where no scroller can bring it back - gate 35\u2019s containment predicate, applied to Play [#545]',ohl.off.length?{off:ohl.off,excused:ohl.excused.length}:{excusedByTransform:ohl.excused.length});

    // --- TC-PL-002: the player bars.
    const pt=await b.rect('[data-ct="pbar-top"]'),pb=await b.rect('[data-ct="pbar-bottom"]');
    L.say(!!pt&&!!pb&&near(pt.w,W.barW)&&near(pb.w,W.barW),geo+': both player bars are '+W.barW+' wide - the board\'s own width',{top:pt&&pt.w,bottom:pb&&pb.w,want:W.barW});
    L.say(!!pt&&!!pb&&near(pt.h,W.barH)&&near(pb.h,W.barH),geo+': both player bars are '+W.barH+' tall',{top:pt&&pt.h,bottom:pb&&pb.h,want:W.barH});
    // TC-PL-057 [#548 item (92); jobs/chrome-row-still-unbuilt-2026-09-28, Kunal's 'everywhere' then 'ship']: THE ⌂ AND ☰ HAVE A TOP ROW
    // OF THEIR OWN. This block asserted the OPPOSITE until #548 - #351's call, that they live inside the top player bar - and Kunal reversed
    // it on 13 and 14 September and chose 'everywhere' on 11 October. So: neither control is a descendant of pbar-top; each is a visible,
    // non-zero box ABOVE the bar that owns the point at its own centre and is at least 44 wide; and exactly one PAINTED element renders
    // the move list (the strip under the board is gone; the Moves box stays). Main c7f6a1228e43 has both inside pbar-top and paints the
    // strip, so it reds here.
    const vis=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pbar-top"]');if(!t)return null;const tr=t.getBoundingClientRect();
      return ['play-home','play-menu'].map(id=>{const e=document.querySelector('[data-ct="'+id+'"]');if(!e)return {id,found:false};const r=e.getBoundingClientRect(),cs=getComputedStyle(e);
        const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
        return {id,found:true,inBar:t.contains(e),w:+r.width.toFixed(1),h:+r.height.toFixed(1),above:r.bottom<=tr.top+0.5,
          shown:cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0,ownsCentre:!!h&&(h===e||e.contains(h))};});});
    L.say(!!vis&&vis.every(v=>v.found&&v.inBar===false),geo+': TC-PL-057 the ⌂ and ☰ are NOT inside the top player bar',vis);
    L.say(!!vis&&vis.every(v=>v.found&&v.w>=44&&v.h>0&&v.above&&v.shown&&v.ownsCentre),geo+': TC-PL-057 and each is a visible box at least 44 wide in a row ABOVE the bar, owning the point at its own centre',vis);
    const lists=await b.page.evaluate(()=>{const paints=(e)=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>4&&r.height>4&&cs.visibility!=='hidden'&&cs.display!=='none';};
      const strip=document.querySelector('[data-ct="play-moverow"]'),panel=document.querySelector('[data-ct="moves-panel"]');
      return {strip:!!strip&&paints(strip),panel:!!panel&&paints(panel),sheet:!!panel&&panel.getAttribute('data-sheet')==='1'};});
    /* batch 13 (q29): where the move list is a closed sheet behind Moves (vs the computer at 320x568) nothing paints it until Moves is tapped */
    L.say((lists.panel===true||lists.sheet===true)&&lists.strip===false,geo+': TC-PL-057 exactly ONE painted element renders the move list - the Moves box - and the strip under the board is not painted',lists);
    // THE GAP IS PINNED AT 2px, MEASURED AT #545 ON 049b41dfb6f1 AT ALL THREE GEOMETRIES (se 60.5 -> 62.5, kunal730 91.73 -> 93.7,
    // 390 101 -> 103): the column's own 2px gap, not a row. The first draft asserted <= 1px and went red on main at all three,
    // which is the measurement, so the pin moved to it. #351's row was 40px; anything that occupies vertical space is red.
    // #550 item (64) move 1: the eval bar now sits ABOVE the board by default (Kunal's B9C-BOARD-SIZE), so in a game against the computer
    // that band holds exactly one thing, [data-ct="eval-bar-h"], 17px tall with a 5px bottom margin (8 and 6 since batch 18 LY23; the outer height is read, not pinned). Its outer height comes off the gap
    // and the rest must still be the 2px column gap; the bar must also lie inside the band, so a row added beside it is still red.
    const evh=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="eval-bar-h"]');if(!e)return null;const r=e.getBoundingClientRect(),cs=getComputedStyle(e);
      return {top:r.top,bottom:r.bottom,outer:r.height+(parseFloat(cs.marginTop)||0)+(parseFloat(cs.marginBottom)||0)};});
    const evIn=!evh||(!!pt&&!!m.board&&evh.top>=pt.y+pt.h-0.5&&evh.bottom<=m.board.top+0.5);
    const gapTB=(!!pt&&!!m.board&&evIn)?m.board.top-(pt.y+pt.h)-(evh?evh.outer:0):null;
    L.say(gapTB!=null&&Math.abs(gapTB-2)<=0.6,geo+': NOTHING SITS BETWEEN THE TOP BAR AND THE BOARD but the eval bar ('+(evh?'above the board, '+evh.outer.toFixed(1)+'px with its margin, taken off':'none here')+') - the only other space is the 2px column gap measured at #545 (bar bottom '+(pt?(pt.y+pt.h).toFixed(1):'?')+', board top '+(m.board?m.board.top:'?')+', gap '+(gapTB==null?'?':gapTB.toFixed(2))+'), so a re-added #351 row is red whatever it contains',{barBottom:pt&&+(pt.y+pt.h).toFixed(2),boardTop:m.board&&m.board.top,gap:gapTB});

    // --- TC-PL-003: the control row, measured BEFORE anything is clicked. locator.click() would scroll a
    // control into view and pass a row a thumb cannot reach; these rects are the pre-tap truth.
    const r4=await rowBtns(b);
    L.say(r4.length===6&&r4.map(x=>x.t).join(',')===ROW_LIVE.join(','),geo+': in a live game the row is '+ROW_LIVE.join(' · '),r4.map(x=>x.t).join(','));
    L.say(r4.every(x=>near(x.h,44)),geo+': every control button is 44 tall (batch 13, icons only in the shared row button; the row keeps its 51 so the board does not move)',r4.map(x=>x.t+':'+x.h).join(' '));
    L.say(r4.every(x=>x.bottom<=b.geo.h+0.5&&x.y>=0),geo+': the whole control row is inside the viewport before any tap (bottom '+(r4[0]&&r4[0].bottom)+' <= '+b.geo.h+')',{bottom:r4[0]&&r4[0].bottom,vh:b.geo.h});
    L.say(r4.every(x=>x.right<=b.geo.w+0.5&&x.x>=0),geo+': no control button hangs off either edge',r4.map(x=>x.x+'..'+x.right).join(' '));
    L.note(geo+': narrowest control button is '+Math.min(...r4.map(x=>x.w))+' wide x 44 tall (K-PL-1 ANSWERED - decisions/k5k7-tap-size-44, \'No - 44 binds only where a story says so\', so 44 is not a floor here)');

    // --- TC-PL-007: Back is live after moves, Forward is dead at the head.
    L.say(r4[0].dis===false&&r4[5].dis===true,geo+': after four plies Back is live and Forward is dead - the board is at the head of the game',{back:r4[0].dis,forward:r4[5].dis});

    // --- TC-PL-009 (US-PL-04): the #373 rule. Moves toggles the CONTENT, never the row: the panel is always
    // laid out and only its visibility changes, so the fit loop never hands its ~64px to the board. Before
    // #373 the board moved 23px on every toggle. This is the assertion that would have caught it.
    const sheetHere=await movesSheetHere(b);
    const v1=await movesVis(b),g1=await b.metrics();
    await P.tapBtn(b,/^Moves$/,600);
    const v2=await movesVis(b),g2=await b.metrics();
    await P.tapBtn(b,/^Moves$/,600);
    const v3=await movesVis(b),g3=await b.metrics();
    /* batch 13 (q29): where the list is a sheet it starts closed, so the toggle reads hidden -> visible -> hidden */
    L.say(sheetHere?(v1==='hidden'&&v2==='visible'&&v3==='hidden'):(v1==='visible'&&v2==='hidden'&&v3==='visible'),geo+': Moves toggles the list\'s VISIBILITY ('+(sheetHere?'the sheet: hidden -> visible -> hidden':'visible -> hidden -> visible')+'), it does not unmount the row',{v1,v2,v3,sheetHere});
    const tops=new Set([g1.board&&g1.board.top,g2.board&&g2.board.top,g3.board&&g3.board.top]);
    const wids=new Set([g1.board&&g1.board.w,g2.board&&g2.board.w,g3.board&&g3.board.w]);
    L.say(tops.size===1&&wids.size===1,geo+': the board has ONE top and ONE width across the Moves toggle (#373: it used to move 23px)',{tops:[...tops],wids:[...wids]});
    L.say(near(g2.board&&g2.board.w,W.bw),geo+': and that width is still the pinned '+W.bw+' with the list '+(sheetHere?'shown (its sheet open)':'hidden'),{measured:g2.board&&g2.board.w,want:W.bw});

    // --- TC-PL-010/011 (US-PL-05): Back steps the painted position back one ply and Forward returns.
    const liveP=await plyCount(b);
    await P.tapBtn(b,/^Back$/,600);
    const backP=await plyCount(b),rb=await rowBtns(b),gb=await b.metrics();
    L.say(backP===liveP-1,geo+': Back steps the painted position back exactly one ply ('+liveP+' -> '+backP+')',{live:liveP,back:backP});
    L.say(rb[5].dis===false,geo+': Forward comes alive as soon as the board is behind the head',{forward:rb[5].dis});
    L.say(near(gb.board&&gb.board.w,W.bw)&&near(gb.board&&gb.board.top,W.by),geo+': the board does not move when a past ply is previewed',{measured:gb.board,want:W});

    // --- TC-PL-012 (US-PL-06): a board tap while previewing returns to LIVE and plays NO move. onPtrDown
    // (chess.jsx:3679) consumes the tap for exactly this reason. A gate that used b.move() here would read a
    // rising ply count and report a phantom defect - the count rises because the PREVIEW ENDED, not because a
    // move was made. Measured that way first, on purpose, and it is why this assertion taps ONE square.
    await b.tapSq('d2');await b.settle(500);
    const afterTap=await plyCount(b),rt=await rowBtns(b);
    L.say(afterTap===liveP,geo+': one board tap while previewing returns to the live position and plays NO move ('+backP+' -> '+afterTap+', the game still has '+liveP+' plies)',{back:backP,afterTap,live:liveP});
    L.say(rt[5].dis===true,geo+': and Forward is dead again, because the board is back at the head',{forward:rt[5].dis});
    L.say(b.errs.length===0,geo+': zero app errors across the live screen',b.errs.slice(0,3));
    await b.shot('play-'+geo+'-live');
    await b.close();
  }

  // ══ 7-8: Hint and Flip. One geometry is enough - both are state, not layout, and the board-does-not-move
  // half of each is already pinned per geometry above. Kunal's own phone. ══════════════════════════════
  {
    const geo='kunal730',W=CPU[geo];
    const b=await L.launch(L.geoOpts({geo,name:'play-hintflip',store:{ct_pool:'3'}}));await b.open();
    await P.states['cpu-4ply'](b);

    // --- TC-PL-014/015/016 (US-PL-07)
    L.say((await hintSquares(b))===0,'no square is hint-painted before Hint is asked for',await hintSquares(b));
    const preHint=await b.metrics();
    await P.tapBtn(b,/^Hint$/,1400);
    /* RE-KEYED [#554 seat B4, with TC-PL-055 below]: the same race - requestHint's worker start and 700ms search land about 0.8-0.9s after the
       tap on a quiet machine and later under load. Wait for the hint's own squares, polling to a 10s ceiling; a hint that never comes still
       reads 0 and this line goes red. */
    {let w=0;for(;w<10000;w+=250){if((await hintSquares(b))>0)break;await b.page.waitForTimeout(250);}L.note('the hint was painted '+w+'ms after the read began (ceiling 10000)');}
    const hs=await hintSquares(b),postHint=await b.metrics();
    L.say(hs===2,'Hint paints exactly TWO squares - the piece to move and where it goes',{painted:hs});
    L.say(near(postHint.board.w,preHint.board.w)&&near(postHint.board.top,preHint.board.top)&&near(postHint.board.w,W.bw),
      'the board does not move for a hint, and is still the pinned '+W.bw,{before:preHint.board,after:postHint.board});
    L.say(postHint.over.over<=0,'nothing scrolls when a hint is shown',postHint.over);
    await b.shot('play-hint');
    // the hint is spent by the next move (doMove clears playHintMv, chess.jsx:3453)
    await b.move('d2','d4',0);await b.settle(700);
    L.say((await hintSquares(b))===0,'the hint clears the moment a move is played - it never survives onto a position it was not computed for',await hintSquares(b));

    // --- TC-PL-017/018 (US-PL-08)
    await P.waitPlies(b,6).catch(()=>{});await b.settle(600);
    const topBefore=await barText(b,'pbar-top'),botBefore=await barText(b,'pbar-bottom'),gPre=await b.metrics();
    await P.tapBtn(b,/^Flip$/,700);
    const bdF=await b.board(),topAfter=await barText(b,'pbar-top'),botAfter=await barText(b,'pbar-bottom'),gPost=await b.metrics();
    L.say(bdF&&bdF.flip===true,'Flip turns the board round',{flip:bdF&&bdF.flip});
    // ── THE SWAP, STATED, AND IMMUNE TO THE CLOCK RATHER THAN DEPENDENT ON IT [#544, item (26);
    // jobs/gate-46s-flip-assertion-says-both-bar-strings-changed-not-that-the-bars-swapped-so-the-clocks-own-
    // tick-satisfies-it-2026-10-23, P2, from antagonist A of #535's FIFTH adversarial round, duty 4].
    // WHAT WAS HERE: `topBefore!==topAfter && botBefore!==botAfter` under the claim that Flip swaps which
    // player is in which bar. IT DOES NOT ASSERT A SWAP - only that BOTH STRINGS CHANGED - and a long list of
    // things satisfies that with no flip whatsoever. The sharpest is THE CLOCK'S OWN TICK: clockOf above
    // proves the m:ss readout lives INSIDE pbar-top and pbar-bottom, so in any state with a running clock both
    // bar texts differ second to second. An eval readout, a move counter, a captured-material string, or BOTH
    // NAMES BEING REPLACED BY TWO WRONG NAMES would do it too. That is CLAUDE.md's 'an alternation that
    // matches every branch pins nothing' with an inequality in place of the alternation.
    // THE FIX THE JOB PRESCRIBES IS `topAfter===botBefore && botAfter===topBefore`, AND THAT LITERAL FORM
    // WOULD BE RED ON A HEALTHY BUILD - which is why it is not what is written here. The strings contain the
    // clock, so after the flip neither bar's text can be byte-equal to the other's text from before it: the
    // clock has advanced. So the comparison is on the NAME, with the m:ss token stripped, which is also what
    // makes it immune to the clock instead of satisfied by it - the property the job's own theFix asks for in
    // its closing note.
    // AND THE DENOMINATOR IS ITS OWN L.say, because the swap assertion is satisfied by NOTHING HAPPENING when
    // the two bars name the same player: if both read 'You', topAfter===botBefore holds with no flip at all.
    // That is the empty-denominator class this project reports and never credits, and it is the reason the
    // repair is two lines rather than one.
    const nm=(t)=>String(t==null?'':t).replace(/\d+:\d\d/g,'').replace(/\s+/g,' ').trim();
    const nTopB=nm(topBefore),nBotB=nm(botBefore),nTopA=nm(topAfter),nBotA=nm(botAfter);
    L.say(nTopB!==''&&nBotB!==''&&nTopB!==nBotB,
      'TC-PL-038 DENOMINATOR: the two player bars name DIFFERENT players before the flip, so a swap is distinguishable from nothing happening',
      {topBefore:nTopB,botBefore:nBotB,raw:{topBefore,botBefore}});
    // AND THE COMPARISON IS CONTAINMENT, NOT EQUALITY, BECAUSE THE TOP BAR CARRIES CHROME THAT DOES NOT MOVE.
    // theFix's `topAfter===botBefore && botAfter===topBefore` is RED on a healthy build, and this is the
    // measurement that says so rather than an argument - the first draft of this repair was that literal form
    // and it went red at 184 pass / 1 fail. What the bars actually read, vs Computer at this geometry:
    //   before   top "⌂ -0.7 Pip 500 +1 ☰"   bottom "♔ You"
    //   after    top "⌂ -0.7 ♔ You ☰"        bottom "Pip 500 +1"
    // So FLIP DOES SWAP THE PLAYERS CORRECTLY - which is the thing this job's own notChecked asked someone to
    // drive once before concluding either way, and this is that reading: it is a coverage defect and NOT a
    // report that Flip is broken. The top bar keeps ⌂, the evaluation and ☰ in place and only its PLAYER
    // segment moves, so an equality over whole bar texts can never hold whatever the app does.
    // IT STILL DISCRIMINATES, which is the only thing that matters: with NO flip, topAfter is topBefore and
    // botAfter is botBefore, so `topAfter contains botBefore` asks whether "⌂ -0.7 Pip 500 +1 ☰" contains
    // "♔ You" - it does not - and the mirror half fails the same way. BOTH halves are false with no flip and
    // both are true with one, and neither can be satisfied by a clock tick, an eval change or a material
    // string, because what is matched is the OTHER player's name and a tick does not move a name.
    // THE NEGATIVE CONTROL, IN THE GATE AND NOT IN A DOCTORED BUNDLE, because what is being controlled is a
    // PREDICATE and a predicate's falsity is measurable in the healthy app. Before the flip the top bar must
    // NOT contain the bottom player's name - which is exactly the state a run with no flip would leave the two
    // assertions below in, so it proves they are false when nothing swaps rather than asking a reader to take
    // the derivation on trust. If a future layout puts both names in the top bar this goes red and says the
    // control has stopped controlling, instead of letting the two below become tautologies.
    L.say(nTopB.indexOf(nBotB)<0&&nBotB.indexOf(nTopB)<0,
      'TC-PL-038 NEGATIVE CONTROL: BEFORE the flip neither bar contains the other player name, so the two containment assertions below are FALSE with no flip and cannot be satisfied by a clock tick, an eval change or a material string',
      {topBefore:nTopB,botBefore:nBotB});
    L.say(nTopA.indexOf(nBotB)>=0,
      'TC-PL-038 Flip puts the BOTTOM player in the TOP bar: the top bar now contains the name that was on the bottom. Containment and not equality because the top bar keeps its own chrome (the home glyph, the evaluation and the menu) in place - measured, see the comment',
      {wasOnBottom:nBotB,topAfter:nTopA,topBefore:nTopB});
    L.say(nTopB.indexOf(nBotA)>=0,
      'TC-PL-038 and the TOP player in the BOTTOM bar: the bottom bar now reads the name that was in the top bar before. Asserted separately so a red says WHICH side failed',
      {nowOnBottom:nBotA,topBefore:nTopB,botBefore:nBotB});
    L.say(near(gPost.board.w,gPre.board.w)&&near(gPost.board.top,gPre.board.top)&&near(gPost.board.w,W.bw),
      'the board does not change size or position when it is flipped',{before:gPre.board,after:gPost.board});
    await P.tapBtn(b,/^Flip$/,700);
    const bdU=await b.board();
    L.say(bdU&&bdU.flip===false,'Flip again puts it back',{flip:bdU&&bdU.flip});
    L.say(b.errs.length===0,'zero app errors across Hint and Flip',b.errs.slice(0,3));
    await b.close();
  }

  // ══ 9: the clock. Pass & Play, because there both sides are human and the wait is under the gate's
  // control - against the engine the reply can land inside one clock tick and prove nothing. ═══════════
  {
    const b=await L.launch({geo:'kunal730',name:'play-clock',store:{ct_pool:'3'}});await b.open();
    await b.home();await b.tile('Play');await b.settle(500);
    await P.tapBtn(b,/^Pass & Play$/,400);
    await P.selectTime(b,'1 min');                   // #550 q44: the time control is one dropdown
    await P.scrollSheetTop(b);
    await P.tapBtn(b,/^Start game$/,900);
    // --- TC-PL-019: the clock does not start before the first move (clock.run is false until a move lands).
    const c0={top:await clockOf(b,'pbar-top'),bot:await clockOf(b,'pbar-bottom')};
    L.say(c0.top==='1:00'&&c0.bot==='1:00','a 1 min clock shows 1:00 on both sides at move 0',c0);
    await b.settle(3000);
    const c1={top:await clockOf(b,'pbar-top'),bot:await clockOf(b,'pbar-bottom')};
    L.say(c1.top==='1:00'&&c1.bot==='1:00','and neither side loses a second before the first move is played - three seconds of sitting still cost nothing',c1);
    // --- TC-PL-020: after a move only the side TO MOVE is charged. Pass & Play turns the board after every
    // ply, so the side to move is always the BOTTOM bar; that is what makes this measurable without flipping.
    await b.move('e2','e4',300);
    await b.settle(4000);
    const c2={top:await clockOf(b,'pbar-top'),bot:await clockOf(b,'pbar-bottom')};
    const botSecs=(s)=>{const m=/^(\d+):(\d\d)$/.exec(s||'');return m?(+m[1])*60+(+m[2]):null;};
    L.say(c2.top==='1:00','after 1.e4 the side that MOVED is not charged for the opponent\'s thinking time',c2);
    L.say(botSecs(c2.bot)<=57&&botSecs(c2.bot)>=53,'the side TO MOVE is charged - about 4s gone after a 4s wait',c2);
    L.note('the clock pill carries NO data-ct (chess.jsx:6016): it can only be read as the m:ss inside pbar-top / pbar-bottom. Flagged so a later gate does not assert the wrong element.');
    L.say(b.errs.length===0,'zero app errors with a clock running',b.errs.slice(0,3));
    await b.shot('play-clock');
    await b.close();
  }

  // ══ 10: game over. Fool's mate in Pass & Play, at two widths. ════════════════════════════════════════
  for(const geo of ['se','kunal730']){
    const W=PP[geo];
    const b=await L.launch(L.geoOpts({geo,name:'play-over-'+geo,store:{ct_pool:'3'}}));await b.open();
    await P.states['pp-m0'](b);
    const mid=await b.metrics();
    L.say(!!mid.board&&near(mid.board.w,W.bw)&&near(mid.board.left,W.bx),geo+': the Pass & Play board is '+W.bw+' wide at x='+W.bx+' - wider than the vs-Computer board, which gives 18px to the eval bar',{measured:mid.board,want:W});

    await P.states['pp-mate'](b);
    const end=await b.metrics(),card=await b.text('[data-ct="result-card"]');
    // --- TC-PL-022/023 (US-PL-09)
    L.say(card==='Checkmate! Black wins',geo+': the result card names the result in full',{card});
    L.say(!!end.board&&near(end.board.w,W.bw)&&near(end.board.top,W.by),geo+': the board at game over is still the pinned '+W.bw+' at y='+W.by+' - the mate is not a layout event',{measured:end.board,want:W});
    L.say(end.over.over<=0,geo+': nothing scrolls at game over',end.over);
    // --- TC-PL-060 [#549 item (24), the #547 auditor's P2]: the MOVES label keeps a gutter from the screen edge.
    // In Pass & Play at 375 the board, and so the moves panel, runs edge to edge (panel left 0), and the label sat at
    // x=0 touching the edge while vs Computer it sits at x=11. Measured on the TEXT's own box (a Range), not the row,
    // because the row is meant to span the panel. 320 is the control column: its panel already starts at 20.
    const mh=await b.page.evaluate(()=>{const h=document.querySelector('[data-ct="moves-head"]'),p=document.querySelector('[data-ct="moves-panel"]');if(!h||!p)return null;const g=document.createRange();g.selectNodeContents(h);const q=g.getBoundingClientRect(),pr=p.getBoundingClientRect();return {inkLeft:Math.round(q.left*10)/10,inkW:Math.round(q.width*10)/10,panelLeft:Math.round(pr.left*10)/10,panelW:Math.round(pr.width*10)/10,vw:innerWidth};});
    L.say(!!mh&&mh.inkW>20,geo+': TC-PL-060 the MOVES label is laid out and has ink at game over (the denominator for the gutter line below)',mh);
    L.say(!!mh&&mh.inkLeft>=10.5,geo+': TC-PL-060 the MOVES label sits at least 11px in from the screen edge (it read '+(mh&&mh.inkLeft)+'; vs Computer reads 11) - the Pass & Play panel runs edge to edge and the label must not',mh);
    const rE=await rowBtns(b);
    L.say(rE.length===6&&rE.map(x=>x.t).join(',')===ROW_OVER.join(','),geo+': at game over the row is '+ROW_OVER.join(' · ')+' - Hint and Flip give their two slots to Review and Rematch, same row, same height (#371)',rE.map(x=>x.t).join(','));
    L.say(rE.every(x=>near(x.h,44)),geo+': and every one of them is still 44 tall, so the row below the board did not change height',rE.map(x=>x.t+':'+x.h).join(' '));
    L.say(rE.every(x=>x.bottom<=b.geo.h+0.5),geo+': the whole game-over row is inside the viewport before any tap',{bottom:rE[0]&&rE[0].bottom,vh:b.geo.h});
    // --- TC-PL-024: Review is live once there are moves to review.
    L.say(rE[2].t==='Review'&&rE[2].dis===false,geo+': Review is live on a finished four-ply game',{review:rE[2]});

    // --- TC-PL-025: the sheet at game over. Resign has gone; the rows that remain all fit ON SCREEN.
    // The container fitting is not the test - the Review lane's ⋯ sheet ends exactly at the viewport bottom
    // at every geometry while its last ROW hangs below the fold at five of six. Measure the last ROW.
    await P.tapBtn(b,/^More$/,700);
    const rows=await sheetRows(b);
    L.say(!!rows&&rows.length===3&&rows.map(x=>x.t).join(',')==='New game,Review this game,Copy moves',geo+': the More sheet on a finished game is New game · Review this game · Copy moves - Resign has left, and it was the LAST row so nothing above it moved',rows&&rows.map(x=>x.t).join(','));
    L.say(!!rows&&!rows.some(x=>/Resign/i.test(x.t)),geo+': there is no way to resign a game that is already over',rows&&rows.map(x=>x.t));
    L.say(!!rows&&rows[rows.length-1].bottom<=b.geo.h+0.5,geo+': the LAST row of the sheet ends inside the viewport ('+(rows&&rows[rows.length-1].bottom)+' <= '+b.geo.h+') - the content, not just the container',{last:rows&&rows[rows.length-1],vh:b.geo.h});
    L.say(!!rows&&rows.every(x=>x.h>=44),geo+': every sheet row is at least 44 tall',rows&&rows.map(x=>x.t+':'+x.h).join(' '));
    // --- TC-PL-026: Flip is NOT reachable once the game is over, AND THAT IS DECIDED [#546, item (68);
    // jobs/gate-46-carries-a-needs-kunal-label-for-a-question-answered-five-builds-ago-2026-09-30]. This comment read
    // "if Kunal rules the comment is right, this assertion is the one that moves. NEEDS-KUNAL K-PL-4" for five builds
    // after he had ruled: decisions/q-play-flip-gameover [on the OLD Agent Metrics artifact 7UnnqXyJ5knRwB4t1qHaiN, not the tracker or the Desk - #547 item (177) found it there, v1, choice and build as quoted], choice "Flip a finished game in Review instead", empty note,
    // so nothing holds it. #437 read the stale label, restored Flip to the play More sheet, and reddened the suite.
    // The assertion pins a DECIDED behaviour; the chess.jsx comment that says "Flip is still in More" is what is wrong.
    const anyFlip=await b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;}).some(x=>/^Flip$/.test((x.innerText||'').trim())));
    L.say(anyFlip===false,geo+': DECIDED (q-play-flip-gameover: "Flip a finished game in Review instead") - after the game ends there is no Flip anywhere: not in the row, not in the More sheet. chess.jsx:5319 says "Flip is still in More"; it is not, by decision. K-PL-4',{flipAnywhere:anyFlip});
    await shutSheet(b);

    // --- TC-PL-027: the result card leaves the board, and the board is unchanged when it goes. THE 8000 BELOW
    // IS THIS ARM'S OWN SETTLE AND NOT A PROPERTY OF THE APP [R18]: the fade is 2600ms and the unmount is
    // 3300ms (chess.jsx:3333), and b.text reads the UNMOUNT. Reading the 8000 as "the fade" is what put an
    // unfailable 8000ms conjunct on two of block 11b's assertions and cost build #501 its payload. The
    // assertion's own wording still says "within 8s", which is true, and is left alone on purpose - see the
    // second L.note in block 11b.
    const kidsWithCard=(await b.board()).kids;
    await b.settle(8000);
    const cardGone=await b.text('[data-ct="result-card"]'),after=await b.metrics(),kidsAfter=(await b.board()).kids;
    L.say(cardGone===null,'the result card fades off the board within 8s, so it never sits over the position for good',{card:cardGone});
    L.say(kidsWithCard===kidsAfter+1,geo+': the card is the board grid\'s one extra child while it is up ('+kidsWithCard+' -> '+kidsAfter+') - compare x/y/w/h, never the whole board object, or this legitimate change reads as a false difference',{withCard:kidsWithCard,after:kidsAfter});
    L.say(near(after.board.w,W.bw)&&near(after.board.top,W.by),geo+': and the board is untouched by the card leaving',{measured:after.board,want:W});

    /* --- TC-PL-032: PAST THE UNMOUNT, ONE BACK AND ONE FORWARD, AND THE CARD MUST NOT COME BACK. ────────
       THIS IS THE #473 GUARD, AND IT IS HERE RATHER THAN IN BLOCK 11b FOR A MEASURED REASON THAT COST
       ANOTHER RUN ITS CONTROL. chess.jsx:3332-3333 reads

           const _resultKey=_gameOver?1:0;
           useEffect(()=>{setResultCardFade(false);setResultCardGone(false);if(!_resultKey)return;
                          setTimeout(...2600); setTimeout(...3300);},[_resultKey,mode]);

       so the key is keyed to the GAME and a previewed ply cannot flip it. The #473 comment immediately
       above it records what the expression USED to be - `(isOver||playEnd)` - and what that cost: Back
       flipped the key 1 -> 0, whose effect RESET resultCardFade and resultCardGone to false, and Forward
       flipped it back to 1 and RESTARTED BOTH TIMERS, so a dismissed result card re-opened over the
       position on every Back/Forward round trip, for ever.

       WHY BLOCK 11b CANNOT GUARD IT AND THIS BLOCK CAN, measured by process-build-4__1791496112119 and
       written onto jobs/tc-pl-030s-headline-assertions-...-2026-10-08 rather than reasoned here: block 11b
       ends the game by RESIGNATION in a vs-Computer game, where the `playEnd` half of the pre-#473
       expression is TRUE AT EVERY PREVIEWED PLY, so the key never flips and the defect is unreachable.
       Both of its mutation controls - the pre-#473 expression at bundle md5 890f7a9b7b67 and a genuinely
       ply-flipping `_gameOver?(1+ply):0` at md5 5388547cb472 - left its 146 PASS / 0 FAIL byte-identical.
       #473 itself was measured on a MATE in Pass & Play, which is THIS block's ending, where the previewed
       board's own over-ness is the operative half. So the arm moves to the ending the regression lives on.

       IT IS POSITIONED AFTER TC-PL-027's settle ON PURPOSE. The state nothing covered is the one PAST the
       3300ms unmount: inside the window the card is up because its timer has not fired, which says nothing
       about the key. Here the card is already gone and `resultCardGone` is latched true, so a card that
       comes back can only have come back because the effect re-ran - and that is exactly the regression.
       A PRECONDITION GUARDS EACH HALF, because this arm's ancestor in block 11b passed vacuously when the
       Back step had not happened and its own M1 control found that rather than its author [FIX 5]. */
    const pliesU=await plyCount(b);
    L.say(cardGone===null&&pliesU>=2,
      geo+': PRECONDITION for TC-PL-032 - the card is already gone and this game has '+pliesU+' plies to step back through. IF THIS LINE IS THE RED ONE, the two verdicts below say nothing about the app',
      {cardAtHead:cardGone,plies:pliesU});
    await P.tapBtn(b,/^Back$/,400);
    const cardUB=await b.text('[data-ct="result-card"]'),pliesUB=await plyCount(b);
    L.say(pliesUB===pliesU-1,
      geo+': PRECONDITION for the Forward arm - the Back tap really stepped the ply ('+pliesU+' -> '+pliesUB+'), so the round trip below is a round trip and not two taps on a dead button',
      {before:pliesU,afterBack:pliesUB});
    L.say(cardUB===null,
      geo+': TC-PL-032 the dismissed card does not re-open while a ply is previewed',{card:cardUB});
    await P.tapBtn(b,/^Forward$/,400);
    await b.settle(600);
    const cardUF=await b.text('[data-ct="result-card"]'),pliesUF=await plyCount(b),kidsUF=(await b.board()).kids;
    L.say(cardUF===null&&pliesUF===pliesU,
      geo+': TC-PL-032 and it is STILL GONE back at the live head after Forward - the result card is shown ONCE per game, so a ply-keyed _resultKey (the pre-#473 `(isOver||playEnd)`) reddens this line',
      {card:cardUF,plies:pliesUF,headPlies:pliesU});
    L.say(kidsUF===kidsAfter,
      geo+': and the board grid still has its post-card child count ('+kidsAfter+' -> '+kidsUF+'). NOT AN INDEPENDENT INSTRUMENT and not offered as one: chess.jsx renders the card inside the one wrapper that IS the grid\'s extra child, which TC-PL-027 four lines above asserts as a fact, so this is a same-subtree consistency check and is worth exactly that much',
      {afterCard:kidsAfter,afterRoundTrip:kidsUF});
    await b.shot('play-over-'+geo);
    L.say(b.errs.length===0,geo+': zero app errors across the game ending',b.errs.slice(0,3));

    /* ══ THE BACK ARM. ADDED 2026-10-07 by process-build lane 1 for
       jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30, piece (1) of its whatDidNot.
       WHY IT EXISTS. The game-over chrome is decided by `(isOver||playEnd)` and until this block NO GATE IN
       THE SUITE mated a game and then stepped the ply, so the PLY-KEYED half of that predicate had never been
       the operative half of any assertion. Everything above mates and asserts at the TERMINAL ply, where
       isOver alone carries the verdict and the ply term can be anything at all. The harness could already
       reach this state - gates/drive/play.js has carried `pp-mate-back` since it was written - and nothing
       ever asserted over it. That is the shape the job charges: not a missing input, an unvisited term.
       WHERE THIS ARM SITS AND WHY IT IS LAST IN THE BLOCK: see the comment on the card reading below. It
       costs one thing and that cost is recorded there and on the job rather than paid by loosening a line
       that was already here.
       MEASURED FIRST, THEN PINNED [R18, R35]. Read on origin/main's own bundle (app.js md5 431326911ca7,
       stamp #492) at kunal730, before this code was written:
         terminal ply 4: row Moves,Back,Forward,Review,Rematch,More   card "Checkmate! Black wins"
         one ply back 3: row Moves,Back,Forward,Review,Rematch,More   card null
         forward to 4  : row Moves,Back,Forward,Review,Rematch,More   card "Checkmate! Black wins"
       So the two halves of the chrome behave DIFFERENTLY at one ply back, and the difference is the point:
       the control row is NOT ply-keyed and the result card IS. Both are asserted below, two-sided, so either
       one changing is red.
       THE CARD ASSERTION IS NOW ENDORSED [#548, item (44)]: Kunal answered questions/B8B-BACK-AFTER-GAME-OVER on 4 Nov 2026
       ('final-only': the result shows only at the last move), and TC-PL-026's Flip stance is DECIDED by
       decisions/q-play-flip-gameover [on the OLD Agent Metrics artifact 7UnnqXyJ5knRwB4t1qHaiN, not the tracker or the Desk; READ at #548: v1, choice 'Flip a finished game in Review instead', build #390, note empty]. What follows is the history of why it was once only recorded.
       Whether the result card SHOULD vanish when you step back into the game to look at it was a product
       question that belonged to jobs/play-status-slot-loses-the-result-on-one-back-tap-2026-09-30 and
       jobs/the-control-row-is-keyed-to-the-ply-shown-not-to-whether-the-game-is-over-2026-09-29, neither of
       which is settled. Asserting the behaviour I would prefer would hand the build lane a red gate it did
       not cause, which is how an assertion gets edited away under time pressure. Asserting what the build
       does makes the term operative TODAY and puts the decision where it belongs.
       SCOPE, STATED SO IT IS NOT READ AS MORE THAN IT IS: this is the mate arm only. The job also asks for
       the same composition on a NON-BOARD ending (block 11's resign, which still asserts at its terminal ply
       only) and for a HARNESS rule in gates/lib.js that runs any game-over assertion at both plies by
       default. gates/lib.js is outside the process-build allow-list and block 11 is a second arm, so both are
       left on the job with reasons rather than half-done here. */
    const pTerm=await plyCount(b);
    L.say(pTerm===4,geo+': the mate leaves the MOVES panel at the terminal ply of a four-ply game ('+pTerm+') - the baseline the Back arm below steps off, asserted so a drive-state change cannot make the step meaningless',{ply:pTerm});
    await P.tapBtn(b,/^Back$/,500);
    const pBack=await plyCount(b),rBack=await rowBtns(b),cardBack=await b.text('[data-ct="result-card"]'),mBack=await b.metrics();
    L.say(pBack===pTerm-1,geo+': Back actually moves the previewed ply off the terminal one ('+pTerm+' -> '+pBack+') - without this the two assertions below are the terminal-ply assertions again under another name',{before:pTerm,after:pBack});
    L.say(rBack.length===6&&rBack.map(x=>x.t).join(',')===ROW_OVER.join(','),
      geo+': ONE PLY BACK FROM THE MATE the row is still '+ROW_OVER.join(' · ')+' - the game-over row is keyed to the GAME being over, not to the ply on screen. This is the first assertion in the suite where the ply-keyed half of (isOver||playEnd) is the operative half: if the row reverted to '+ROW_LIVE.join(' · ')+' here, this line and only this line would go red',rBack.map(x=>x.t).join(','));
    L.say(rBack.every(x=>near(x.h,44))&&rBack.every(x=>x.bottom<=b.geo.h+0.5),
      geo+': and that row is still 44 tall and still inside the viewport one ply back - the row does not change height or fall off the fold when the previewed position does',{heights:rBack.map(x=>x.t+':'+x.h).join(' '),bottom:rBack[0]&&rBack[0].bottom,vh:b.geo.h});
    /* THE CARD'S PLY-KEYING IS MEASURED AND DELIBERATELY NOT ASSERTED HERE, AND THIS IS THE ONE THING THIS
       ARM COSTS. It is real: read twice on #492, once by a standalone probe and once by this arm sitting
       mid-block, stepping one ply back from the mate removes "Checkmate! Black wins" and stepping forward
       restores it, at BOTH geometries. But the card only exists for 8s after the mate (TC-PL-027 below pins
       exactly that), so an arm that spends ~3s on a Back/Forward round trip BEFORE that block pushes its
       `kidsWithCard` read past the fade - MEASURED, not feared: with this arm placed mid-block the run was
       142 pass / 2 FAIL and both fails were TC-PL-027's extra-child line reading 64 -> 64 at se and
       kunal730, caused by this arm and nothing else. So the arm moved to the END of block 10, after the card
       has gone, rather than TC-PL-027 being loosened to accommodate it - loosening the assertion that was
       already there to make room for a new one is how a suite goes quietly slack, and this job exists
       because of a term nobody was watching. WHAT IS THEREFORE STILL OWED, recorded on the job: a card arm
       inside the 8s window needs its own browser (a second launch on `pp-mate-back`, which
       gates/drive/play.js already provides) rather than a detour through this one. */
    L.note(geo+': the result card is '+JSON.stringify(cardBack)+' one ply back, read AFTER the 8s fade above, so this reading is about the fade and NOT evidence either way about ply-keying - the ply-keyed reading is in the comment above and on jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30.');
    L.say(!!mBack.board&&near(mBack.board.w,W.bw)&&near(mBack.board.top,W.by),geo+': and stepping back is not a layout event either - the board is still the pinned '+W.bw+' at y='+W.by+' one ply back',{measured:mBack.board,want:W});
    await P.tapBtn(b,/^Forward$/,500);
    const pFwd=await plyCount(b),rFwd=await rowBtns(b);
    L.say(pFwd===pTerm&&rFwd.map(x=>x.t).join(',')===ROW_OVER.join(','),
      geo+': the round trip restores the terminal ply and the row is unchanged by it ('+pFwd+') - the step back is not a one-way state change, which is what makes the row assertion above a statement about the PREVIEWED ply rather than about a game that has been disturbed',{ply:pFwd,row:rFwd.map(x=>x.t).join(',')});
    L.say(b.errs.length===0,geo+': zero app errors across the Back/Forward round trip at game over',b.errs.slice(0,3));
    await b.close();

    /* ══ THE CARD ARM. ADDED 2026-10-08 by process-build lane 1, piece (2) of the whatDidNot on
       jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30, and it closes a hole THIS GATE NAMES ITSELF.
       WHAT WAS MISSING. The Back arm above steps the ply only AFTER `await b.settle(8000)`, because its first
       placement pushed TC-PL-027's extra-child reading past the result card's 8s fade and took that assertion
       red (recorded on the job and in the comment above). So the card is already gone when it steps, and the
       arm says so in its own note line: the reading there "is about the fade and NOT evidence either way about
       ply-keying". That left the suite with the two causes of an absent card INDISTINGUISHABLE - eight seconds
       elapsed, or the previewed ply moved off the terminal one - and the second is the one the job asks about.
       A NEW BROWSER RATHER THAN A LOOSENED LINE. This arm is a SECOND launch straight through `pp-mate-back`'s
       own taps with no 8s settle anywhere in it, so every reading below is taken INSIDE the fade window and
       TC-PL-027 above is untouched. The cost is one more launch per geometry; the alternative was moving a
       reading that is already pinned, which is how an assertion gets edited away under time pressure.
       MEASURED FIRST, THEN PINNED [R18, R35]. Probed on origin/main's own committed bundle (app.js md5
       01387f706cea, stamp "#496 - 2026-10-07 20:07 ET") before this code was written, at BOTH geometries this
       block visits, and the two agreed to the token:
         se / kunal730   T+0ms      ply 4   card "Checkmate! Black wins"   board-grid children 65
                         T+~570ms   ply 3   card null                      board-grid children 64
                         T+~1140ms  ply 4   card "Checkmate! Black wins"   board-grid children 65
       1.1 SECONDS, NOT 8. That is what makes this evidence: the card is absent at one ply back and BACK AGAIN
       one ply forward, both inside the window, so the removal cannot be the fade and the card is keyed to the
       PREVIEWED ply. The elapsed figure is carried in the payload of every assertion that depends on it and is
       in the predicate too - a slow container that drifted past 8000 must go RED here rather than quietly
       re-prove the fade and read as a pass. That is the frozen-denominator trap this repository records at
       #405, pointed at a clock.
       THREE READINGS, AND WHAT EACH ONE ACTUALLY IS [#545, item (69);
       jobs/46-plays-card-cross-check-reads-the-sibling-count-of-the-element-it-cross-checks-so-the-pair-co-varies-by-construction-2026-10-27].
       This paragraph used to say "TWO INSTRUMENTS, AND THE SECOND IS NOT A SIBLING OF THE FIRST". It is: the result
       card renders INSIDE the board grid, so the grid's child count (65 with the card, 64 without, via b.board())
       is the presence of ONE node counted twice, and it co-varies with the card by construction. What that count
       genuinely guards is selector rot - `[data-ct="result-card"]` failing to match would read the card absent in
       every state (#432) - and it is kept for that, under its true name. The INDEPENDENT reading is the third:
       the grid's children are split by SHAPE into the 64 square cells and everything else, and the everything-else
       is read by WHAT IT SAYS, not by any hook: 'Checkmate' must be painted there at the terminal ply and absent
       one ply back, with the squares at 64 throughout. CLAUDE.md's #394 question - is the thing I am detecting a
       descendant of the thing I am asserting over? - is answered by asserting the squares and the overlay
       separately rather than their sum. The absolute 65 is asserted once, at the terminal ply.
       ENDORSED SINCE #548 [item (44)]: Kunal's questions/B8B-BACK-AFTER-GAME-OVER answer ('final-only', 4 Nov 2026) settles the
       product question that was on jobs/play-status-slot-loses-the-result-on-one-back-tap-2026-09-30 - stepping back into a
       finished game shows the position without the result. TC-PL-026's Flip stance is decided the same way (decisions/
       q-play-flip-gameover [on the OLD Agent Metrics artifact 7UnnqXyJ5knRwB4t1qHaiN, not the tracker or the Desk; READ at #548: v1, choice 'Flip a finished game in Review instead', build #390, note empty]). This arm pins
       what the build does so the term is operative today and the decision stays where it belongs.
       WHAT IS STILL NOT DONE, named as specifically as what is: the non-board ending (block 11 resigns at
       move 0, where Back and Forward are both disabled, so a resign-with-moves drive state is needed and
       gates/drive/play.js has none), and the harness rule that would run every game-over assertion at both
       plies by default, which lives in gates/lib.js and is outside the process-build allow-list. Both stay on
       the job with reasons. */
    const c=await L.launch(L.geoOpts({geo,name:'play-over-card-'+geo,store:{ct_pool:'3'}}));await c.open();
    await P.states['pp-mate'](c);
    const t0=Date.now();
    // THE GRID SPLIT BY SHAPE [#545, item (69)]: square cells (within 1.5px of board/8 on both axes) against every
    // other child, whose painted text is read whole - no data-ct anywhere in this reading.
    const gridSplit=()=>c.page.evaluate(()=>{const els=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
      let g=null;for(const e of els){if(!g||e.getBoundingClientRect().width>g.getBoundingClientRect().width)g=e;}if(!g)return null;
      const cell=g.getBoundingClientRect().width/8;let squares=0;const other=[];
      for(const k of g.children){const r=k.getBoundingClientRect();if(Math.abs(r.width-cell)<1.5&&Math.abs(r.height-cell)<1.5)squares++;else other.push((k.innerText||'').replace(/\s+/g,' ').trim());}
      return {squares,others:other.length,otherText:other.join(' | ')};});
    const pcTerm=await plyCount(c),cardTerm=await c.text('[data-ct="result-card"]'),kidsTerm=(await c.board()).kids;
    const gTerm=await gridSplit();
    const eTerm=Date.now()-t0;
    L.say(pcTerm===4&&cardTerm==='Checkmate! Black wins'&&eTerm<8000,
      geo+': CARD WINDOW OPEN - at the terminal ply the result card is up and only '+eTerm+'ms have passed, well inside the 8s fade. Every reading below is taken in this window; without this line the three that follow could all be re-readings of the fade',{ply:pcTerm,card:cardTerm,elapsedMs:eTerm,kids:kidsTerm});
    await P.tapBtn(c,/^Back$/,400);
    const wPlyBack=await plyCount(c),wCardBack=await c.text('[data-ct="result-card"]'),wKidsBack=(await c.board()).kids;
    const gBack=await gridSplit();
    const wElapBack=Date.now()-t0;
    L.say(kidsTerm===65&&!!gTerm&&gTerm.squares===64&&/Checkmate/.test(gTerm.otherText),
      geo+': TC-PL-039 THE INDEPENDENT READING, at the terminal ply: the grid holds 65 children, 64 of them square cells, and the non-square remainder PAINTS "Checkmate" - found by shape and text, not by the card\'s selector [#545 item (69)]',{kids:kidsTerm,split:gTerm});
    L.say(!!gBack&&gBack.squares===64&&!/Checkmate/.test(gBack.otherText),
      geo+': TC-PL-039 and one ply back the 64 squares are still there and NOTHING in the grid paints "Checkmate" - the card is gone by a reading that shares no selector with wCardBack [#545 item (69)]',{split:gBack,elapsedMs:Date.now()-t0});
    L.say(wPlyBack===pcTerm-1,geo+': the step off the terminal ply is real inside the window too ('+pcTerm+' -> '+wPlyBack+')',{before:pcTerm,after:wPlyBack,elapsedMs:wElapBack});
    L.say(wCardBack===null&&wElapBack<8000,
      geo+': THE RESULT CARD IS GONE ONE PLY BACK AFTER ONLY '+wElapBack+'ms - so its absence is keyed to the PREVIEWED PLY and not to the 8s fade, which is the distinction the Back arm above could not draw and says so in its own note. If the card survived the step this line goes red; if this container ever drifts past 8000ms it goes red too rather than re-proving the fade',{card:wCardBack,elapsedMs:wElapBack});
    L.say(wKidsBack===kidsTerm-1,
      geo+': SELECTOR-ROT GUARD (it counts the card\'s own node, so it co-varies with the card - see the comment): the BOARD GRID child count agrees, read through b.board() and not through the card\'s own selector ('+kidsTerm+' -> '+wKidsBack+') - a result-card selector that stopped matching would report the card absent in every state, so the one quantity TC-PL-027 already pins across the fade is read here across the PLY instead',{withCard:kidsTerm,oneBack:wKidsBack});
    await P.tapBtn(c,/^Forward$/,400);
    const pcFwd=await plyCount(c),cardFwd=await c.text('[data-ct="result-card"]'),kidsFwd=(await c.board()).kids;
    const eFwd=Date.now()-t0;
    L.say(pcFwd===pcTerm&&cardFwd===cardTerm&&kidsFwd===kidsTerm&&eFwd<8000,
      geo+': AND IT COMES BACK one ply forward, still inside the window at '+eFwd+'ms - card, ply and board-grid child count all restored. This is the two-sided half and the one the fade cannot imitate: eight elapsed seconds remove the card permanently, so a card that returns is a card the ply controls',{ply:pcFwd,card:cardFwd,kids:kidsFwd,elapsedMs:eFwd});
    L.say(c.errs.length===0,geo+': zero app errors across the in-window Back/Forward round trip',c.errs.slice(0,3));
    await c.shot('play-over-card-'+geo);
    await c.close();
  }

  /* ══ 10d: THE STATUS SLOT, MATED AND THEN STEPPED BACK - through L.gameOverArms, on a board AND a non-board ending ══
     [#550 helper A; jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30, TC-PL-072 and TC-PL-073]. Block 10's arms
     above step the ply after a mate and read the ROW and the CARD; nothing read the STATUS SLOT there (the text in the top
     row's middle, data-ct="play-opening"), and the slot is where the two forms of "is the game over" still DIFFER. chess.jsx's
     slot computes `_done=_gameOver` (game-keyed, #473); the pre-#473 form is `(isOver||playEnd)` (ply-keyed on a mate). Since
     #548 item (126) (Kunal's final-only answer: the result is stated only at the last move) both forms print the SAME text
     after a Back step - except where the previewed earlier position is CHECK ('Check!') or the computer is thinking
     ('thinking'): the ply-keyed form takes its live branch there and the game-keyed form does not. Fool's mate has no check
     before the mate, so it cannot tell them apart; this line can: 1.f3 e5 2.Kf2 Qh4+ 3.Ke3 Bc5+ 4.Kd3 Qd4#, whose ply 6
     (after 3...Bc5+) is check. MEASURED FIRST at kunal761 on trial t1 (md5 f5fa39bac951) and on the control c1 (md5
     0d5442341a47, the slot's `_done` put back to `(isOver||playEnd)`): live play reads 'Check!' at plies 4 and 6 on both; at the
     terminal ply past the card's unmount both read 'Checkmate! · Black wins'; one back (ply 7, not check) both read blank;
     TWO BACK (ply 6, check) t1 reads BLANK and c1 reads 'Check!'; Forward restores the result on both. The resignation
     (cpu-resigned-with-moves) reads identically on both bundles at every ply - playEnd is true throughout - and is composed
     here because the harness rule requires both kinds of ending, not because it can discriminate.
     WHICH ONE IS WANTED AT A PREVIOUSLY-CHECKED PLY IS KUNAL'S DECISION, NOT THIS GATE'S. final-only says the result is not
     stated there; it does not say whether 'Check!' is. TC-PL-072(c) PINS WHAT THE APP DOES NOW (blank) so the term is operative
     and a change either way goes red by name - it is not an endorsement, and if he rules for 'Check!' this is the line that
     moves. */
  {
    const geo='kunal761';
    const LINE=[['f2','f3'],['e7','e5'],['e1','f2'],['d8','h4'],['f2','e3'],['f8','c5'],['e3','d3'],['h4','d4']]; // 1.f3 e5 2.Kf2 Qh4+ 3.Ke3 Bc5+ 4.Kd3 Qd4#
    const RES_MATE='Checkmate! · Black wins';
    const slot=async(x)=>{const s=await P.status(x);return s?s.txt:null;};
    const reader=(x)=>async()=>({ply:await plyCount(x),slot:await slot(x),row:(await rowBtns(x)).map(r=>r.t).join(','),card:await x.text('[data-ct="result-card"]')});
    const stepper=(x)=>({back:()=>P.tapBtn(x,/^Back$/,500),forward:()=>P.tapBtn(x,/^Forward$/,500)});
    const b=await L.launch(L.geoOpts({geo,name:'play-over-status-'+geo,store:{ct_pool:'3'}}));await b.open();
    await P.states['pp-m0'](b);
    const live=[];
    for(const [f,t] of LINE){await b.move(f,t,350);live.push(await slot(b));}
    L.say(live[3]==='Check!'&&live[5]==='Check!',
      geo+': TC-PL-072 DENOMINATOR - in the LIVE game the slot reads "Check!" at ply 4 (2...Qh4+) and at ply 6 (3...Bc5+), so ply 6 is a position the slot CAN call check; without this the blank read two plies back from the mate below says nothing',{live});
    const cardM=await b.text('[data-ct="result-card"]');
    L.say(cardM==='Checkmate! Black wins',geo+': TC-PL-072 the line really ends in mate - the result card names it',{card:cardM});
    await b.settle(4200);   // past the card's 3300ms unmount (chess.jsx _resultKey effect), so the slot owns the result
    const m=await L.gameOverArms('pp-check-mate',Object.assign({ending:'checkmate',steps:2,read:reader(b)},stepper(b)));
    L.say(m.terminal.card===null&&m.terminal.slot===RES_MATE&&m.terminal.row===ROW_OVER.join(','),
      geo+': TC-PL-072(a) at the terminal ply, past the card\'s unmount, the slot states the result ("'+RES_MATE+'") over the game-over row',m.terminal);
    // RE-KEYED [batch 18, QA49, B17; PL13, 9b7254f6, jobs/an-opening-is-named-only-once-it-is-reached-2026-12-23]: THE SLOT IS NOT BLANK HERE ANY MORE, AND THAT IS THE APP DOING WHAT PL13 ASKS. Where the slot
    // states neither a result nor a check it names the opening, and since PL13 the name comes from the position: 1.f3 is the Barnes Opening on the app's list, so one ply back the slot reads exactly that.
    // It read '' while a name needed a lesson sharing four half-moves with the game. Measured on 7c7b51e7 (bundle cd8b18f7c5f0): "Barnes Opening" at ply 7 and at every ply of the live game that is not a
    // check (the DENOMINATOR above prints them). Final-only is untouched: nothing of the result stands there. The ply-keyed control (c1) was measured when this line read blank, at #548, and not again.
    L.say(m.back[0].slot==='Barnes Opening'&&m.back[0].row===ROW_OVER.join(','),
      geo+': TC-PL-072(b) one ply back (ply 7, 4.Kd3, not check) the slot states no result - it names the opening the game is in, "Barnes Opening" (1.f3, since PL13), and reads "'+m.back[0].slot+'" - and the row is still the game-over row. Final-only: the result is stated at the last move only; this line is the ordinary half',m.back[0]);
    L.say(m.back[1].slot===''&&m.back[1].row===ROW_OVER.join(','),
      geo+': TC-PL-072(c) PINNED, NOT ENDORSED - two plies back (ply 6, 3...Bc5+, White in check) the slot is BLANK: it is keyed to the GAME being over, so it takes neither the result (final-only) nor the live "Check!". The ply-keyed form `(isOver||playEnd)` prints "Check!" here (control c1, md5 0d5442341a47) and THIS is the line it reddens. Whether "Check!" is wanted at an earlier checked ply of a finished game is KUNAL\'S DECISION, not this gate\'s',m.back[1]);
    L.say(m.forward.slot===RES_MATE&&m.forward.card===null&&m.forward.row===ROW_OVER.join(','),
      geo+': TC-PL-072(d) Forward to the terminal ply restores the result in the slot, and the dismissed card does not re-open',m.forward);
    L.say(b.errs.length===0,geo+': zero app errors across the check-then-mate game and its round trip',b.errs.slice(0,3));
    await b.close();

    const r=await L.launch(L.geoOpts({geo,name:'play-resign-status-'+geo,store:{ct_pool:'3'}}));await r.open();
    await P.states['cpu-resigned-with-moves'](r);
    await r.settle(4200);
    const g=await L.gameOverArms('cpu-resigned-with-moves',Object.assign({ending:'resign',steps:1,read:async()=>Object.assign(await reader(r)(),{sans:await sansOf(r),lib:await r.page.evaluate(()=>!!window.__ctLessonsLoaded)})},stepper(r)));
    L.say(g.terminal.card===null&&g.terminal.slot==='Resigned · You lose'&&g.terminal.row===ROW_OVER.join(','),
      geo+': TC-PL-073(a) a resigned four-ply game, past the card\'s unmount: the slot states "Resigned · You lose" over the game-over row',g.terminal);
    // RE-PINNED [batch 17, QA15 930fa2a2, his B8B-BACK-AFTER-GAME-OVER final-only: the lead's call, 15 Dec 2026]: the adaptive-strength note ('▼ Strength now ~N Elo') is the game's outcome restated, so it is final-only too. One ply back
    // the slot shows neither the result nor the note: it names the opening if the position has one, and in this game (1.f3 ... resigned at four plies) it has none, so the EXACT value is the empty string. Positive and exact, not a negation:
    // the ply really moved (the arm's DENOMINATOR lines above), the slot is the string '' (a missing hook reads null and fails it), and the row is still the game-over row.
    // RE-KEYED [batch 18, QA49, B17; PL13, 9b7254f6]: "none in this game" IS NO LONGER SO. Since PL13 the opening's name comes from the position, and this game is 1.e4, the computer's reply, 2.Nf3: after 1...Nc6 the
    // slot read "Nimzowitsch Defense" one ply back (7c7b51e7, bundle cd8b18f7c5f0). Which reply the computer picks is not this gate's to choose, so the exact value is not typed here: it is what a LIVE game
    // reads in the same slot after the same three half-moves (Pass and Play, where no result and no strength note can stand), played here from the moves the panel printed. Black's first move is one of
    // twenty - a pawn one or two squares, or a knight to a6, c6, f6 or h6 - so its squares are read from its name without a move generator. Still positive and exact: a missing hook reads null and fails.
    const sans3=(g.back[0]&&g.back[0].sans)||[];
    const REPLY=(()=>{const x=String(sans3[1]||'').replace(/[+#]$/,'');let q=/^([a-h])([56])$/.exec(x);if(q)return [q[1]+'7',q[1]+q[2]];q=/^N([acfh])6$/.exec(x);return q?[(q[1]==='a'||q[1]==='c')?'b8':'g8',q[1]+'6']:null;})();
    L.say(sans3.length===3&&sans3[0]==='e4'&&sans3[2]==='Nf3'&&!!REPLY,
      geo+': TC-PL-073(b) PRECONDITION one ply back the moves panel shows the three half-moves of the game (1.e4 '+sans3[1]+' 2.Nf3), and the computer\'s reply is read as a move ('+(REPLY?REPLY.join(' to '):'NOT READ')+')',{sans:sans3});
    let liveSlot=null,livePly=null;
    if(REPLY){const v=await L.launch(L.geoOpts({geo,name:'play-resign-live-'+geo,store:{ct_pool:'3'}}));await v.open();await P.states['pp-m0'](v);
      for(const [f,t] of [['e2','e4'],REPLY,['g1','f3']])await v.move(f,t,350);
      // the trap lessons' names arrive with the lesson library (PL13: _liveOpening is worked out again when it is there), so both slots are read with the library in: this game waits for it,
      // and the resigned one says whether it had it AT THE MOMENT its slot was read one ply back (the arm's own reading carries it, lib)
      const libV=await v.page.waitForFunction(()=>!!window.__ctLessonsLoaded,null,{timeout:8000}).then(()=>true,()=>false);await v.settle(250);const libR=!!(g.back[0]&&g.back[0].lib);
      liveSlot=await slot(v);livePly=await plyCount(v);const liveSans=await sansOf(v),liveRow=(await rowBtns(v)).map(x=>x.t);
      // said by what the live game IS, not by a pattern of what its slot must not hold (a negated pattern passes on every result it does not know: 'You win', 'Stalemate', 'Draw'): the game is three
      // half-moves old and not over - its row was read (Back and Forward are in it) and holds neither Review nor Rematch, the two buttons only a finished game has - and 2.Nf3 gives no check (no + on
      // it, asked above), so no result, strength note or check can stand there. The row is not counted: this line is about the slot, and the live row's own six are block 1's.
      L.say(livePly===3&&JSON.stringify(liveSans)===JSON.stringify(sans3)&&liveSlot!=null&&libV&&libR&&liveRow.indexOf('Back')>=0&&liveRow.indexOf('Forward')>=0&&liveRow.indexOf('Review')<0&&liveRow.indexOf('Rematch')<0,
        geo+': TC-PL-073(b) DENOMINATOR the same three half-moves in a live game (Pass and Play, '+(liveSans||[]).join(' ')+') read "'+liveSlot+'" in the slot, with the lesson library in on both phones ('+libV+', '+libR+'), and that game is not over (its row is '+liveRow.join(' \u00b7 ')+'), so the slot holds the opening\'s name or nothing',{liveSlot,livePly,liveSans,liveRow,libV,libR});
      await v.close();}
    L.say(liveSlot!=null&&g.back[0].slot===liveSlot&&g.back[0].row===ROW_OVER.join(','),
      geo+': TC-PL-073(b) one ply back the slot gives up the result and the strength note alike - final-only, the strength note included (QA15, 930fa2a2): it reads "'+g.back[0].slot+'", exactly what a live game reads after the same moves ("'+liveSlot+'": the opening\'s name since PL13, or nothing where the list has none), over the same game-over row. Identical on the ply-keyed control: playEnd is true at every ply of a resignation, which is why the harness asks for a board ending as well',Object.assign({liveSlot},g.back[0]));
    L.say(g.forward.slot==='Resigned · You lose'&&g.forward.card===null,
      geo+': TC-PL-073(c) Forward restores the result and the card stays dismissed',g.forward);
    L.say(r.errs.length===0,geo+': zero app errors across the resigned game\'s round trip',r.errs.slice(0,3));
    await r.close();
  }

  // ══ 11: resign - the two-tap arm, and the EMPTY STATE at game over (a finished game with no moves in it) ══
  // #375 (audit A2-03) made Resign a two-tap arm because a 45px row under "New game" ended the game on one
  // tap. NOTE FOR WHOEVER MAINTAINS drive/play.js: its 'cpu-resigned' state taps Resign ONCE, which only ARMS
  // it on this build - measured, the row still reads Moves·Back·Forward·Hint·Flip·More, the sheet is still
  // open and there is no result card. 'cpu-resigned', 'cpu-resigned-more' and 'cpu-rematch' therefore do not
  // reach the states their names claim. This section drives the arm itself rather than through that helper.
  // RE-KEYED [#557 batch 18 B11, PL14, his pick on question 267, 23 Dec 2026; gate 488 is the job's own]: a game he has not moved in
  // is CALLED OFF - the row says Leave game, one tap ends it, nobody wins - so the empty state is read there, and the two-tap arm after
  // his first move, on the rematch.
  {
    const geo='kunal730',W=CPU[geo];
    const b=await L.launch(L.geoOpts({geo,name:'play-resign',store:{ct_pool:'3'}}));await b.open();
    await P.states['cpu-m0'](b);
    await P.tapBtn(b,/^More$/,700);
    const live=await sheetRows(b);
    L.say(!!live&&live.map(x=>x.t).join(',')==='Take back a move,New game,Leave game,Review this game,Copy moves','vs Computer, before his first move, the live More sheet is Take back a move · New game · Leave game · Review this game · Copy moves',live&&live.map(x=>x.t).join(','));
    await P.tapBtn(b,/^Leave game$/,1100);
    const rowOver=await rowBtns(b),card=await b.text('[data-ct="result-card"]'),m=await b.metrics();
    L.say(card==='Game called off','one tap calls the empty game off and the card says so',{card});
    L.say(rowOver.map(x=>x.t).join(',')===ROW_OVER.join(','),'a game called off gets the same game-over row as a mated one',rowOver.map(x=>x.t).join(','));
    // THE EMPTY STATE: a game with nothing in it cannot be reviewed.
    L.say(rowOver[2].t==='Review'&&rowOver[2].dis===true,'a game called off at move 0 leaves Review DISABLED - there is no game to review',{review:rowOver[2]});
    L.say(rowOver[0].dis===true&&rowOver[5].dis===true,'and Back and Forward are dead too, because no ply was ever played',{back:rowOver[0].dis,forward:rowOver[5].dis});
    L.say(near(m.board.w,W.bw)&&near(m.board.top,W.by),'the board is still the pinned '+W.bw+' after a game called off at move 0',{measured:m.board,want:W});
    L.say(m.over.over<=0,'nothing scrolls after a game called off',m.over);
    await b.shot('play-resign-m0');
    // the arm, after his first move
    await P.tapBtn(b,/^Rematch$/,900);await b.move('e2','e4',0);await P.waitPlies(b,2,20000).catch(()=>{});await b.settle(400);
    await P.tapBtn(b,/^More$/,700);const liveR=await sheetRows(b);
    L.say(!!liveR&&liveR.map(x=>x.t).join(',')==='Take back a move,New game,Resign,Review this game,Copy moves','vs Computer, once he has moved, the live More sheet is Take back a move · New game · Resign · Review this game · Copy moves',liveR&&liveR.map(x=>x.t).join(','));
    await P.tapBtn(b,/^Resign$/,600);
    const armed=await sheetRows(b),rowArmed=await rowBtns(b);
    L.say(!!armed&&armed.some(x=>x.t==='Tap again to resign'),'one tap only ARMS Resign - the row reads "Tap again to resign" (#375: a 45px row under New game used to end the game on one tap)',armed&&armed.map(x=>x.t).join(','));
    L.say(rowArmed.map(x=>x.t).join(',')===ROW_LIVE.join(','),'and the game is still LIVE while it is armed - the control row has not changed',rowArmed.map(x=>x.t).join(','));
    await P.tapBtn(b,/^Tap again to resign$/,1100);
    const rowR=await rowBtns(b),cardR=await b.text('[data-ct="result-card"]');
    L.say(cardR==='Resigned You lose','the second tap resigns and the card says so',{card:cardR});
    L.say(rowR.map(x=>x.t).join(',')===ROW_OVER.join(','),'a resigned game gets the same game-over row as a mated one',rowR.map(x=>x.t).join(','));
    L.say(b.errs.length===0,'zero app errors across a game called off and a resignation',b.errs.slice(0,3));
    await b.close();
  }

  // ══ 11b: THE SAME TWO-PLY COMPOSITION ON A NON-BOARD ENDING. A SECOND LAUNCH, DELIBERATELY. ═════════
  // RE-CUT 2026-10-08T22:xxZ AFTER BUILD #501's DOUBLE VETO WAS UPHELD IN FULL AND THIS BLOCK WAS REVERTED.
  // The substance survived the veto - the driver alias is right and the three withdrawn premises are genuinely
  // stale - and what did not was the part that matters most in a gate: the two headline assertions were
  // guarded by conjuncts that CANNOT FAIL. Every repair below is one of the five items on
  // jobs/tc-pl-030s-headline-assertions-are-guarded-by-conjuncts-that-time-the-harness-own-sleep-2026-10-08,
  // which is antagonist A's own list, and each is marked [FIX n] where it lands.
  //
  // WHAT THIS CLOSES. jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30 asks for a game-over
  // assertion that MATES (or ends) and then STEPS THE PLY, so that the ply-keyed half of (isOver||playEnd)
  // is the operative half. Block 10 now does that on the BOARD ending (fool's mate) and its own arm says in
  // terms that the non-board ending was still owed, because block 11 above resigns at MOVE 0 where Back and
  // Forward are both dead and there is no ply to step. This is that arm.
  //
  // THE PREMISE THE JOB GAVE FOR WHY IT COULD NOT BE DONE IS FALSE AND IS WITHDRAWN HERE [R18]. It reads
  // "a resign-with-moves drive state is needed and gates/drive/play.js has none". MEASURED 2026-10-08T12:41Z
  // against origin/main's own committed app.js, and RE-MEASURED at 2026-10-08T21:57Z against main's bundle
  // md5 bd8f31ddbc47 at cd15f28: drive/play.js's 'cpu-resigned' composes 'cpu-more' -> 'cpu-4ply', so it has
  // always resigned a FOUR-PLY game, and it reaches the ending (card "Resigned You lose", row
  // Moves·Back·Forward·Review·Rematch·More). The state existed; nothing asked for it by name. It is now named
  // 'cpu-resigned-with-moves' there. #501's antagonist A went further and measured cpu-resigned-more and
  // cpu-rematch too, so the withdrawal is correct for all THREE states and not only the one measured here.
  // THE COMMENT AT THE HEAD OF BLOCK 11 ABOVE IS STALE: it says 'cpu-resigned' taps Resign ONCE and so does
  // not reach the state its name claims. That was true when block 11 was authored and was fixed at #387 -
  // the driver plays both taps of the #375 arm today. Corrected by L.note below rather than by deleting the
  // paragraph, because the paragraph records a real failure and only its present tense is wrong.
  //
  // [FIX 3] THE TIMER NUMBERS, STATED ONCE AND CORRECTLY, BECAUSE THE FIRST CUT OF THIS BLOCK HAD THEM WRONG.
  // There is no "8s fade". The card's FADE is 2600ms and its UNMOUNT is 3300ms (chess.jsx:3333), and what
  // b.text('[data-ct="result-card"]') reads is the UNMOUNT - a faded-but-mounted card still returns its text.
  // The 8000 in block 10's TC-PL-027 is that arm's own generous SETTLE, not a property of the app, and reading
  // it as "the fade" is what put an 8000ms conjunct on two assertions whose real round trip is 1.1 seconds.
  // So every clock below is measured against CARD_UNMOUNT_MS and nothing below mentions 8s.
  //
  // [FIX 1] AND THE CLOCK IS THE RESIGNATION'S, NOT THE TAP'S. The vetoed cut timed each tap (backMs, fwdMs)
  // and bounded it under 8000. A tap cannot take 8000ms: tapBtn's own settle floor is 400-600ms, so those two
  // conjuncts were satisfied by the harness's own sleep and could not fail on any bundle, healthy or broken.
  // MEASURED on main at 21:57Z, exactly as the veto says: 561ms and 564ms against a budget of 8000.
  // What ACTUALLY governs whether the card may be read is time since the GAME ENDED, because the unmount is
  // keyed to that. tRet below is the moment the driver returned; the true ending is EARLIER than tRet by the
  // driver's own trailing settle, which is the 1100 in gates/drive/play.js's S['cpu-resigned'], so
  // sinceOver() = (now - tRet) + DRIVE_TAIL_MS is a CONSERVATIVE OVER-ESTIMATE of elapsed-since-ending and
  // the bound it is tested against is therefore safe in the right direction. The job's fix list proposed a
  // flat 2000ms; THAT FIGURE IS NOT USED AND THE DISAGREEMENT IS RECORDED RATHER THAN SPLIT [R18, R45]:
  // 1100 of trailing settle plus a measured 1.13s round trip is already about 2.2s, so a 2000ms budget would
  // redden this arm on a healthy bundle - the same defect as the 8000 pointed the other way. The budget is
  // CARD_UNMOUNT_MS less CLOCK_MARGIN_MS, derived from the unmount rather than chosen, and the ACTUAL elapsed
  // figure is printed on every reading so the next reader can see the headroom instead of trusting it.
  //
  // [FIX 4] THE GRID CHILD COUNT IS A CONSISTENCY CHECK, NOT AN INDEPENDENT WITNESS, and the vetoed cut
  // claimed the #389 cross-check rule for it. It cannot have that rule: block 10's own assertion twenty lines
  // above (TC-PL-027, "the card is the board grid's one extra child while it is up") establishes that the
  // extra child IS the card, so the count and the card selector read the same React subtree and agree by
  // construction. That is still worth asserting - it catches a card that is present in the DOM but detached
  // from the grid, and a grid that loses a child for some OTHER reason - and it is worth exactly that much.
  // The #389 citation is removed from here; it is honoured where it belongs, in the eval cross-checks.
  //
  // [FIX 5] AND THE FORWARD ARM GETS A PRECONDITION. The vetoed cut's own M1 control had already found that
  // the Forward reading passes vacuously when the Back step did not happen - a card that never left is a card
  // that is still there to be "brought back" - and it RECORDED that rather than fixing it. It is now a
  // separate PASS line of its own, asserted before the Forward verdict is believed, per the project rule that
  // a missing denominator is reported and never credited.
  //
  // [FIX 2] THE STATE NOTHING COVERED: PAST THE UNMOUNT. TC-PL-030 proves the card comes back when the ply
  // comes back, INSIDE the unmount window. It says nothing about the other side of 3300ms, and that silence
  // is what a ply-keyed _resultKey would walk through - the #473 regression. TC-PL-031 settles past the
  // unmount at the live head, asserts the card has gone, then runs the SAME Back/Forward round trip and
  // asserts it does NOT return. Every figure in it is measured below, not predicted here.
  {
    const geo='kunal730',W=CPU[geo];
    const CARD_UNMOUNT_MS=3300;   // chess.jsx:3333 - the card UNMOUNTS here. The fade starts at 2600.
    const DRIVE_TAIL_MS=1100;     // gates/drive/play.js S['cpu-resigned'], the settle after the second tap.
    const CLOCK_MARGIN_MS=250;    // headroom, so a slow container reddens on the CLOCK line and says why.
    const CARD_BUDGET_MS=CARD_UNMOUNT_MS-CLOCK_MARGIN_MS;
    const b=await L.launch(L.geoOpts({geo,name:'play-resign-card',store:{ct_pool:'3'}}));await b.open();
    const t0=Date.now();
    await P.states['cpu-resigned-with-moves'](b);
    const tRet=Date.now(),driveMs=tRet-t0;
    const sinceOver=()=>(Date.now()-tRet)+DRIVE_TAIL_MS;
    // THE CHEAP READS FIRST AND THE HEAVY ONES AFTER THE ROUND TRIP, deliberately [FIX 1]. The vetoed cut read
    // the row and the full metrics object BEFORE tapping Back, which put four page round trips inside the
    // unmount window for no reason. The row and the board geometry are read at the RESTORED head below, which
    // is the same state, and that is said in the assertions rather than left for a reader to notice.
    const card0=await b.text('[data-ct="result-card"]'),since0=sinceOver();
    const plies0=await plyCount(b),kids0=(await b.board()).kids;

    // --- TC-PL-030: ONE PLY BACK AND THE RESULT CARD GOES. The ply-keyed half, on a non-board ending.
    await P.tapBtn(b,/^Back$/,400);
    const cardB=await b.text('[data-ct="result-card"]'),sinceB=sinceOver();
    const pliesB=await plyCount(b),kidsB=(await b.board()).kids,rowB=await rowBtns(b);
    // ── THE BOARD IS MEASURED HERE TOO, IN THE MIDDLE OF THE ROUND TRIP [#544, item (13) of
    // directOpening_2026_10_28_batch4;
    // jobs/gate-46s-round-trip-board-assertion-reads-the-pre-interaction-metrics-so-a-board-that-jumps-at-game-over-cannot-redden-it-2026-10-28].
    // THAT JOB'S PREMISE IS FALSE AND IS WITHDRAWN ON THE JOB [R18]: it says `m0=await b.metrics()` "precedes
    // the Back tap and the Forward tap", and it does not - the Back tap is at :593, the Forward tap at :599 and
    // the metrics read at :603, identically on origin/main. The assertion below has always read the geometry
    // AFTER the round trip. Antagonist A read it from the code alone and antagonist B conceded it without
    // verifying, which that job records in its own foundBy field.
    // WHAT IS REAL IS THE OVERCLAIM, AND THAT IS WORTH FIXING: the assertion's message says the board "never
    // moved across the whole round trip" while it measures only the ENDPOINT, so a board that jumps when the
    // card comes off and settles back when it returns is invisible to it. The remedy the job prescribes is
    // right for that: measure in the middle as well. CLAUDE.md's rule is the general form - measure after
    // interaction - and the specific form here is that a message naming an INTERVAL must be measured over the
    // interval and not at its ends.
    const mB=await b.metrics();
    const backHappened=(cardB===null&&pliesB===plies0-1);
    // --- and ONE PLY FORWARD BRINGS IT BACK, which is the half a timer can never explain.
    await P.tapBtn(b,/^Forward$/,400);
    const cardF=await b.text('[data-ct="result-card"]'),sinceF=sinceOver();
    const pliesF=await plyCount(b),kidsF=(await b.board()).kids;
    // the head as restored: the row and the geometry, read after the round trip and asserted as the head.
    const row0=await rowBtns(b),m0=await b.metrics();

    // --- TC-PL-028: the state is the state. A resigned game WITH MOVES, reached by name, not merely armed.
    L.say(plies0===4,
      'the named drive state reaches a RESIGNED game with FOUR plies on the board - so there is a ply to step, which the move-0 ending above does not have',
      {plies:plies0,driveMs});
    L.say(card0==='Resigned You lose',
      'and the ending is REACHED and not merely armed: the result card reads "Resigned You lose" at the live head',{card:card0,msSinceGameOver:since0});
    L.say(row0.length===6&&row0.map(x=>x.t).join(',')===ROW_OVER.join(','),
      'and it is a real game-over row, the same one a mate gives: '+ROW_OVER.join(' · ')+' (read at the head as restored by the Forward tap below, which is the same state)',row0.map(x=>x.t).join(','));
    // --- TC-PL-029: the discriminator. Review is LIVE here and DEAD in the move-0 ending asserted above, so
    // that block's empty-state assertion is falsifiable rather than merely true. One field, two endings.
    L.say(row0[2].t==='Review'&&row0[2].dis===false,
      'Review is LIVE on a resigned game that HAS moves - the mirror of "resigning at move 0 leaves Review DISABLED" twenty lines above, and what makes that assertion mean something',{review:row0[2]});
    L.say(row0[0].dis===false&&row0[5].dis===true,
      'Back is live and Forward is dead at the live head of a resigned game - the head is a head, not a preview',{back:row0[1].dis,forward:row0[2].dis});

    // [FIX 1] THE CLOCK LINE. Its own assertion, not a conjunct, so a slow container reddens HERE and the
    // message says the reading was late rather than leaving a card verdict to be read as an app regression.
    L.say(sinceB<CARD_BUDGET_MS&&sinceF<CARD_BUDGET_MS,
      'BOTH card readings below were taken inside the card\'s own lifetime - '+sinceB+'ms and '+sinceF+'ms since the game ended, against the '+CARD_UNMOUNT_MS+'ms unmount at chess.jsx:3333 less a '+CLOCK_MARGIN_MS+'ms margin. IF THIS LINE IS THE RED ONE, the container was slow and the two card verdicts below say nothing about the app',
      {msSinceGameOver:{atBack:sinceB,atForward:sinceF},budget:CARD_BUDGET_MS,unmount:CARD_UNMOUNT_MS,driveTail:DRIVE_TAIL_MS,method:'(now - driver return) + the driver\'s own 1100ms trailing settle, so an OVER-estimate'});
    L.say(cardB===null&&pliesB===plies0-1,
      'ONE Back tap takes the resignation card off the board, at one ply back - and the clock line above says the card was still inside its own lifetime, so this null is the PREVIEWED PLY and not the unmount timer',
      {card:cardB,plies:pliesB,msSinceGameOver:sinceB});
    L.say(kidsB===kids0-1,
      'and the board grid loses exactly one child with it ('+kids0+' -> '+kidsB+') - a CONSISTENCY check and not an independent witness: TC-PL-027 above establishes that the extra child IS the card, so these two readings share a subtree. What it catches is a card detached from the grid, or a grid losing a child for another reason',{withCard:kids0,back:kidsB});
    L.say(rowB[5].dis===false,'Forward comes alive the moment there is something ahead of the previewed ply',{forward:rowB[5].dis});

    // [FIX 5] the precondition, as its own PASS line, before the Forward verdict is believed.
    L.say(backHappened,
      'PRECONDITION for the Forward arm: the Back tap actually removed the card AND moved the ply ('+plies0+' -> '+pliesB+'). Without this, "the card came back" is satisfied by a card that never left - which this arm\'s own M1 control found and recorded rather than fixed',
      {cardAfterBack:cardB,pliesAfterBack:pliesB,wantPlies:plies0-1});
    L.say(backHappened&&cardF==='Resigned You lose'&&pliesF===plies0,
      'ONE Forward tap brings the resignation card BACK at '+sinceF+'ms since the game ended - a card removed by its own timer could not return, so with the precondition and the clock line above this is the assertion that separates the two explanations',
      {card:cardF,plies:pliesF,msSinceGameOver:sinceF,backHappened});
    L.say(kidsF===kids0,'the grid child count returns to '+kids0+' with it',{back:kidsB,forward:kidsF});
    L.say(near(mB.board.w,W.bw)&&near(mB.board.top,W.by),
      'and the board does not move IN THE MIDDLE of the round trip either - at one ply back, with the result card off the board, it is still the pinned '+W.bw+' at y='+W.by+'. This is the reading the endpoint assertion below cannot make: a board that jumps when the card unmounts and settles back when it returns passes that one and fails this one [#544, item (13)]',
      {atOnePlyBack:{w:mB.board.w,top:mB.board.top},want:{w:W.bw,top:W.by},plies:pliesB,card:cardB});
    L.say(near(m0.board.w,W.bw)&&near(m0.board.top,W.by),
      'and the board never moved across the whole round trip - still the pinned '+W.bw+' at y='+W.by+', so stepping the ply at game over is not a layout event',{after:m0.board,want:W});

    // [FIX 2] TC-PL-031: PAST THE UNMOUNT. The state no assertion covered, and the one a ply-keyed
    // _resultKey walks through. Settle past 3300ms at the LIVE HEAD, then the same round trip.
    await b.settle((CARD_UNMOUNT_MS-sinceF)+900);
    const cardU=await b.text('[data-ct="result-card"]'),sinceU=sinceOver(),kidsU=(await b.board()).kids;
    L.say(sinceU>CARD_UNMOUNT_MS,
      'PRECONDITION for TC-PL-031: this reading is past the unmount - '+sinceU+'ms since the game ended against '+CARD_UNMOUNT_MS+'ms. If this is the red line, the settle was short and the two verdicts below say nothing',
      {msSinceGameOver:sinceU,unmount:CARD_UNMOUNT_MS});
    L.say(cardU===null,
      'the result card is GONE at the live head once the unmount at chess.jsx:3333 has fired ('+sinceU+'ms) - which is the other end of TC-PL-027\'s "it never sits over the position for good", measured against the real number instead of a generous settle',
      {card:cardU,msSinceGameOver:sinceU,kids:kidsU});
    await P.tapBtn(b,/^Back$/,400);
    const cardUB=await b.text('[data-ct="result-card"]'),pliesUB=await plyCount(b);
    await P.tapBtn(b,/^Forward$/,400);
    const cardUF=await b.text('[data-ct="result-card"]'),pliesUF=await plyCount(b);
    L.say(pliesUB===plies0-1&&pliesUF===plies0,
      'PRECONDITION for the line below: the post-unmount round trip really stepped the ply and came back ('+plies0+' -> '+pliesUB+' -> '+pliesUF+'). An absent card proves nothing if the taps did nothing',
      {pliesBack:pliesUB,pliesForward:pliesUF,want:plies0});
    L.say(cardUB===null&&cardUF===null,
      'and once it has unmounted, stepping the ply does NOT bring it back on a RESIGNATION - the card has a one-shot lifetime here and is not re-rendered from the previewed ply. UNCONTROLLED ON THIS ENDING, and the note below says so with the two bundles that prove it: this line is NOT the #473 guard it was written to be',
      {afterBack:cardUB,afterForward:cardUF,msSinceGameOver:sinceOver(),uncontrolled:true});
    L.note('THE CLAIM THIS ARM WAS WRITTEN TO MAKE IS WITHDRAWN BY ITS OWN CONTROLS [R18], and the withdrawal is the useful half of this run. The line above was written as "the line that reddens if _resultKey is made ply-keyed again", which is the #473 regression at chess.jsx:3332. TWO mutation controls were built and run against it on 2026-10-08 and NEITHER MOVED ANY VERDICT - 146 PASS / 0 FAIL, byte-identical, on all three bundles: (1) the exact pre-#473 expression, _resultKey=(isOver||playEnd)?1:0, bundle md5 890f7a9b7b67; (2) a genuinely ply-flipping key, _resultKey=_gameOver?(1+ply):0, bundle md5 5388547cb472; against the healthy main bundle md5 bd8f31ddbc47. SO A RESIGNATION CANNOT EXERCISE THE PLY-KEYED DEFECT AT ALL on this build, and the reason is visible in the expression: on a resignation the non-ply half of the key (playEnd) is true at EVERY previewed ply, so the key never flips and the effect never re-runs. #473 was measured on a MATE in Pass & Play, where the ply-keyed half is the operative one - which is block 10\'s ending, not this one. The post-unmount round trip therefore belongs in block 10 to be a #473 guard, and that is named on jobs/tc-pl-030s-headline-assertions-are-guarded-by-conjuncts-that-time-the-harness-own-sleep-2026-10-08 rather than claimed here. What the line above IS worth: it pins the one-shot lifetime on a non-board ending, where nothing asserted anything past 3300ms before, and it would redden if the card ever came back on a resignation. A control that disturbs the mechanism and leaves the measured verdict untouched is this project\'s oldest trap, recorded in CLAUDE.md at #416, and it is reported here rather than credited.');
    L.note('WITHDRAWN [R18]: the paragraph at the head of block 11 says drive/play.js\'s cpu-resigned "taps Resign ONCE, which only ARMS it on this build" and that cpu-resigned, cpu-resigned-more and cpu-rematch "do not reach the states their names claim". True when block 11 was authored; fixed at #387. Measured on this bundle for cpu-resigned-with-moves, and by #501\'s antagonist A for cpu-resigned-more and cpu-rematch as well, so the withdrawal covers all three. The paragraph is kept because the failure it records is real and recurring - only its tense is wrong.');
    L.note('ALSO WITHDRAWN [R18], and it was this block\'s own error rather than somebody else\'s: the first cut of these assertions bounded each TAP under 8000ms and called 8000 "the 8s fade". There is no 8s fade. The fade is 2600ms, the unmount is 3300ms (chess.jsx:3333), b.text reads the unmount, and the 8000 in TC-PL-027 above is that arm\'s own settle. Block 10\'s TC-PL-027 message still says "within 8s": that assertion is TRUE (a 3300ms unmount is within 8s) and is LEFT UNCHANGED on purpose, because re-wording a shipped green assertion is a different job from this one - named here with its line rather than left for the next reader to find.');
    L.note('STILL NOT COVERED, named rather than left to be rediscovered: there is no drive state for the MOVE-0 resignation (block 11 drives that arm by hand, on purpose), and the harness-level rule that would make "end the game, then step the ply" a composition every game-over gate inherits belongs in gates/lib.js, which is outside the process-build allow-list. Both are on jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30.');
    await b.shot('play-resign-card');
    L.say(b.errs.length===0,'zero app errors across a resignation and two two-ply round trips',b.errs.slice(0,3));
    await b.close();
  }
  // TC-PL-055 [#548 item (160); jobs/auditor-547-p2-findings-2026-11-03, p2_hintAfterBack]: A HINT IS FOR THE LIVE POSITION. vs Computer,
  // four plies, Hint, then Back twice: the auditor found the hint's highlight still painted on d2/d4 at ply 2, computed for ply 4.
  // The highlight is read as painted squares carrying the hint tint (rgba(255,200,30,.75)), not by any hook.
  {
    const b=await L.launch({geo:'kunal730',name:'play-hint-back'});await b.open();
    const hl=()=>b.page.evaluate(()=>[...document.querySelectorAll('div')].filter(d=>{const c=getComputedStyle(d).backgroundColor;const r=d.getBoundingClientRect();return /^rgba\(255, 200, 30, 0\.75\)$/.test(c)&&r.width>10&&r.height>10;}).length);
    let ok=true;try{await P.states['cpu-hint'](b);await b.settle(500);}catch(e){ok=false;}
    /* RE-KEYED [#554 seat B4, the #554 suite's red: h0 read 0, h2 read 2]: the hint is the app's requestHint - a mate in one, else
       ensureAna() and a 700ms Stockfish search (sfBestLine(f0,700)), else the old search - so it lands about 0.8-0.9s after the tap on a quiet
       machine (measured on f4cfdbf8 and on e6aeb3ac^, 825/910 and 879/767 ms: no change in this run) and later under the suite's load,
       past this block's 700+500. The read now WAITS for the hint's own arrival, polling to a 10s ceiling, and says how long it took;
       a hint that never comes still reads 0 and the PRECONDITION goes red. */
    let hWait=0;if(ok){for(;hWait<10000;hWait+=250){if((await hl())>0)break;await b.page.waitForTimeout(250);}}
    L.note('TC-PL-055 the hint was painted '+hWait+'ms after the read began (ceiling 10000)');
    const h0=await hl();
    L.say(ok&&h0>0,'TC-PL-055 PRECONDITION the hint is painted at the live ply ('+h0+' squares)',{h0});
    await P.tapBtn(b,/^Back$/,500);await P.tapBtn(b,/^Back$/,600);
    const h1=await hl();
    L.say(h0>0&&h1===0,'TC-PL-055 two plies back, the live position\'s hint is NOT painted on the earlier position ('+h1+' squares)',{h0,h1});
    await P.tapBtn(b,/^Forward$/,500);await P.tapBtn(b,/^Forward$/,700);
    const h2=await hl();
    L.say(h0>0&&h2>0,'TC-PL-055 and back at the live ply the hint is shown again - stepping back hid it, it did not throw it away ('+h2+' squares)',{h2});
    await b.close();
  }
  // TC-PL-057 (b), THE SCRIPTED FADE [#548 item (92), the spec's 'the fade is checked with a scripted known opening']: Pass & Play
  // 1.e4 e5 2.Nf3 Nc6 3.Bc4 at 375x730 and 320x568. Before the opening is named the row's middle shows the app name; once it is named
  // the middle shows it and the app name is faded out - the SAME box, so the board's top and width do not move across the swap.
  for(const geo of ['kunal730','se']){
    const b=await L.launch(L.geoOpts({geo,name:'play-chrome-fade-'+geo}));await b.open();
    const mid=()=>b.page.evaluate(()=>{const a=document.querySelector('[data-ct="chrome-app"]'),o=document.querySelector('[data-ct="play-opening"]');
      const gr=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(e=>e.getBoundingClientRect()).sort((x,c)=>c.width-x.width)[0];
      return {app:a?+getComputedStyle(a).opacity:null,op:o?+getComputedStyle(o).opacity:null,txt:o?(o.innerText||'').trim():null,bt:gr?+gr.top.toFixed(1):null,bw:gr?+gr.width.toFixed(2):null};});
    let ok=true;try{await P.states['pp-m0'](b);}catch(e){ok=false;}await b.settle(600);
    const m0=await mid();
    try{for(const [f,t] of [['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6'],['f1','c4']])await b.move(f,t,500);}catch(e){ok=false;}
    await b.settle(900);const m5=await mid();
    L.say(ok&&m0.app===1&&m0.op===0,geo+': TC-PL-057 PRECONDITION before any move the row\'s middle shows the app name and no opening',m0);
    L.say(ok&&!!m5.txt&&m5.op===1&&m5.app===0,geo+': TC-PL-057 after 1.e4 e5 2.Nf3 Nc6 3.Bc4 the middle shows the opening ("'+m5.txt+'") and the app name has faded out',m5);
    L.say(m0.bt!=null&&m0.bt===m5.bt&&m0.bw===m5.bw,geo+': TC-PL-057 and the swap moved nothing - the board top and width are the same before and after ('+m0.bt+'/'+m0.bw+' -> '+m5.bt+'/'+m5.bw+')',{m0,m5});
    await b.close();
  }
},'PLAY');
// THE CONTROL RECORD gates/control-audit.js READS [#546 item (89)]. #545 measured this control and deferred the line so its gated
// tree would not change; its trial bundle did not survive its container, so it was REBUILT from the recipe at #546 with
// gates/build.sh + CT_OUT (app.js untouched) and re-run against this file at a35524b, whose L.say set is today's.
// CONTROL-RECORD: 1ffd44b0 2026-12-16 total=240 red=1 scope=trial:d433fe416bd8 how=QA15 (batch 17, B3) re-pin of TC-PL-073(b), THE TREE BEFORE QA15 (5ff652ea's bundle, the strength note still shown one ply back in a resigned game): TC-PL-073(b) red at kunal761 (the slot reads '▼ Strength now ~450 Elo', the pin is exactly the empty string), every other line green; the fixed tree (c78d1e41 with the re-pin, trial db2355fabe77) 240 pass, 0 fail
// CONTROL-RECORD: a35524b 2026-10-30 total=206 red=26 scope=trial:95bf8d0efc91 how=chess.jsx's player bar width:boardPx+60, one change - the painted-box overhang line goes red at all three geometries, and the widened bars cascade into the bar-width, board-size and game-over-row lines (#545 read 23 red on the 196-assertion gate) [rebuild of #545's ebf59f1ad606]
// CONTROL-RECORD: 54754943 2026-11-20 total=240 red=5 scope=trial:a5a69f3a4462 how=batch 13, his q29 (jobs/short-upright-boards-sized-to-height-2026-11-12): the tree before playFit - the se vs-Computer pins (320 at (0,129), bars 320 wide and 53 tall, the width with the list toggled, the board at a previewed ply) red against 298 at (20,88); the old gate read 240/0 on that trial and the new one 240/0 on the fix's trial a4e4b10faa66
// CONTROL-RECORD: 8c9a628 2026-11-05 total=218 red=33 scope=trial:c7f6a1228e43 how=#548: main #547 (no phone top row) - TC-PL-057 (Home and Menu in the player bar, the strip still painted) and the re-pinned board sizes red
// CONTROL-RECORD: 46fa96e 2026-11-06 total=222 red=1 scope=trial:8a5218f597fe how=#549 item (24): the #549 base bundle before the MOVES-row gutter (Pass & Play panel at x=0) - TC-PL-060's gutter line red at kunal730 (it read 0) and nothing else
// CONTROL-RECORD: 64afd33 2026-11-12 total=222 red=19 scope=trial:b06b4a724838 how=#550 item (64): the tree before the eval bar moved above - the re-pinned vs-Computer widths, bars and gap at se, kunal730 and 390 red
// CONTROL-RECORD: 976131a 2026-11-12 total=222 red=5 scope=trial:fa0485d4646e how=#550 a35: the trial before his final rule (bar above on short portrait) - the five se lines red (board 272, bars 272/35), every other geometry green
// CONTROL-RECORD: ca42dc1 2026-11-20 total=240 red=5 scope=trial:f3fdbe4e5961 how=batch 13 fresh control after 59c24a89 re-keyed the row-button lines (the five records above read ASSERTIONS-MOVED, so gate 46 had fallen off gates/control-covered-floor.tsv and the records tier, and with it every positive case of fastgate-drive, was RED): chess.jsx at ca42dc1 with the two MOVES-row gutters set to paddingLeft:0 - TC-PL-060's gutter line red at se and kunal730 (it read 0) in both of two runs; the trial built from the same tree unbroken (4afa77bb1ff1) read 240 PASS / 0 FAIL; the other three reds of this run are the TC-PL-055 hint lines, which varied between the two broken runs at load 3 to 4 (the first run read 237/3 with 'Hint paints exactly TWO squares' instead) and are not the control's
// CONTROL-RECORD: bd8758c1 2026-11-20 total=240 red=2 scope=trial:1eda5f5a1b8c how=batch 13 fresh control after B1's q29 re-pin (30bed4c3) left the records above ASSERTIONS-MOVED: chess.jsx at bd8758c1 with the two MOVES-row gutters set to paddingLeft:0 - TC-PL-060's gutter line red at se and kunal730 (it read 0), nothing else; the unbroken trial of the same tree (f1684356db52) read 240 PASS / 0 FAIL
// CONTROL-RECORD: 5e770a56 2026-12-01 total=240 red=1 scope=trial:078b2994da9c how=#554 seat B4 item 41 (jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30), the fresh checker the #550 outcome left: chess.jsx at 5e770a56 with the play status slot's `_done=_gameOver` put back to the ply-keyed pre-#473 `(isOver||playEnd)` - TC-PL-072(c) red at kunal761 (the slot reads 'Check!' two plies back from the mate), every other line green; the same gate on the head bundle f36f19feb304 is 240/0. A first run of this control (2026-12-01 6:0x pm ET, under load) also showed four hint reds (TC-PL-055, 'Hint paints exactly TWO squares'); they did not repeat on the second run or on the head, so they are not counted. Gate 16 on the same control stays 214/0, so 46 is the suite's one discriminating gate for this keying (TC-PL-074).
// CONTROL-RECORD: 9cad3b19 2026-12-03 total=240 red=4 scope=trial:9e0a41d1c470 how=#554 seat B4 TC-PL-055 hint wait: the hint never set (setPlayHintMv dropped from the hint handler) - the two hint reads wait out their 10s ceiling and go red ('exactly TWO squares' painted 0, TC-PL-055 PRECONDITION h0 0, and its two dependent lines); 240/0 twice on the fix
// CONTROL-RECORD: 8ce0ec22 2026-12-10 total=240 red=15 scope=trial:8b1f12f45c3e how=#555 B2, the one board height's re-pin (3cc292bc: CPU and PP pins at 226, bars 46), THE TREE BEFORE (a33b4ddf's chess.jsx) - the vs-Computer board at 132.7 (kunal730) and 150 (390) against the pinned 226 and their bars 56.7/74 against 46, the board-does-not-move lines there, and Pass & Play's game-over and round-trip pins (se 82.8 against 150, kunal730 112.7 against 221.5) red: 15 lines; the head 240/0 (last seat)
// CONTROL-RECORD: 0b7517de 2026-12-16 total=240 red=36 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - run on the merged gate text (B3's TC-PL-073(b) re-pin at f06c2918 included): the row-order lines (ROW_LIVE / ROW_OVER and the Back/Forward/Review positions) red at se, kunal730, kunal761 and 390; TC-PL-073(a)/(b) red on base for the ROW clause only (base's row Moves,Back,Forward,...; the slot reads '' as B3's re-pin wants). Trial ce65786b6336 240/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=240 red=36 scope=trial:d433fe416bd8 how=QA15 (batch 17, B3), the tree BEFORE QA15 AND BEFORE LY20 (5ff652ea's bundle, run on the merged gate text 0b7517de): TC-PL-073(b) red at kunal761 (the slot reads '▼ Strength now ~450 Elo', the pin is exactly the empty string) - the one line B2's base.js cannot show red, since it already has QA15 - plus the LY20 bottom-row-order lines (the live row Back, Moves, Hint, More, Flip, Forward and its move-N, four-ply and Back-Forward lines 14 red; the game-over row Back, Moves, Review, Rematch, More, Forward and the resigned-game rows 8 red) and the status-slot lines that read the game-over row (TC-PL-072(a)-(d), TC-PL-073(a)): 36 red; the fixed tree 240/0 (trial 4b17823ca136 for LY20, db2355fabe77 for QA15)
// CONTROL-RECORD: 0b642105 2026-12-26 total=245 red=4 scope=trial:ffb2cb86b37a how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--46.json, break the-row-still-says-analyze: the row of the More sheet reads Analyze where every other door says Review this game - red: "se: the More sheet on a finished game is New game · Review this game · Copy...", "kunal730: the More sheet on a finished game is New game · Review this game ·...", "vs Computer, before his first move, the live More sheet is Take back a move ·..."; each of them passes on the code as it stands (245 of 245 in the checks' own run, k5)
// SELECTOR-OPENED: chrome-app reading=presence round 2: an opacity read off a missing hook is null and fails both ===1 and ===0
