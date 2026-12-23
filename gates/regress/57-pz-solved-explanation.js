// regress/57-pz-solved-explanation.js — TC-R20 / US-R17.
// CONTROL-RECORD: d154baa4 2026-12-01 total=106 red=9 scope=env:CT_G57=375x761,390x844 how=#554 H3: the solved explanation moved to a fixed overlay over the board with the goal card still hidden and held (trial 9ae666910bd7, break 57-the-explanation-floats-over-the-board) - all four H3 lines red (box 441..551 and 489..599 against card 54..125) while H and H2 stay green; also D and the TC-R112 whole-lines lines, since the overlay is shorter than the reserved box
//
// WHY 57 AND NOT 55: this file was written as 55 and RENUMBERED TWICE in the same run - to 56, then to 57
// when a THIRD run of that lane was found to have taken 56. The header below said 56 and the suite label, the
// launch names and the shot name all still said 55; #428 corrected all four, because a gatelog filed under a
// number that exists nowhere in gates/regress/ is unsearchable by the number every claim cites. A SECOND
// test-authoring session fired 11 seconds before this one (runledger/test-authoring__1790627870413,
// 20:37:50Z), took jobs/bench-inner-scrollers-invisible-to-the-overflow-rule-2026-09-28 and authored
// gates/regress/55-inner-scroller-fold.js. R02's claim is per JOB, so it separated the two jobs and did
// nothing at all about the shared gate NUMBER — both patches claimed 55 and the second one to land would
// have been silently overwritten or dropped. That session started first, so it keeps 55 and this is 56.
// Filed as jobs/two-lane-runs-can-claim-the-same-gate-number-2026-09-28.
// GUARDS: jobs/build-puzzles-solved-explanation-wraps (Kunal on the Desk, bench-puzzles-solved-explanation,
// "yes"): once a puzzle is SOLVED, the goal card gives its space to the explanation, the explanation WRAPS
// instead of being cut off mid-word, and THE BOARD DOES NOT MOVE.
//
// WHAT WAS MEASURED ON #427 (90abeba, app.js md5 95fa1c00fcc8) BEFORE A LINE OF THIS GATE WAS WRITTEN.
// The 150-character Novice verdict (drive state 'long-solved', PZ[95] = c0, Qd8#):
//   375x730 (R19: not 761)   box scrollWidth 1215 against clientWidth 362 — 853px of the sentence unreachable,
//                            whiteSpace nowrap, textOverflow ellipsis, reserved height 30. Cut off mid-word.
//   320x568                  scrollWidth 1215 against clientWidth 307 — 908px unreachable. Same branch.
//   390x844                  whiteSpace normal, so it DOES wrap — to 113px — inside a RESERVED BOX OF 74px
//                            with overflow-y:auto. 39px of the sentence sits below the fold of an inner
//                            scroller, and L.over() reads over:0 the whole time.
//   All three               the goal card is 161px (205 at 390) before AND after the solve: it gives up nothing
//                            today. And the board does NOT move (top 207 -> 207 at 375x730), which is the
//                            clause the fix must not break.
//
// THE TRAP THIS GATE IS SHAPED AROUND, and it is this lane's own finding from 2026-09-28 19:11Z
// (jobs/acceptance-criteria-that-the-broken-build-already-passes-2026-09-28): the obvious criterion
// "the box is tall enough for its text" is GREEN ON THE BROKEN BUILD at every geometry. At 375x730
// nowrap makes the text one line, so box.scrollHeight === box.clientHeight; at 390x844 the box really is
// 113px tall and its own scrollHeight fits — the 39px is clipped by its PARENT. So:
//   * D is asserted on the RESERVED PARENT, never on the inner div, and
//   * E counts the characters actually PAINTED INSIDE the reserved box, which is the only assertion here
//     that no partial fix can satisfy, and it is red at all seven geometries today.
// B and C are the two halves of the horizontal defect and are stated separately on purpose: C alone is
// satisfied by NC1 (wrapping allowed, height still pinned at 30) and B alone by nothing, so a fix that
// passes one and not the other is a partial fix and this gate says which half is missing.
//
// GEOMETRIES: the seven in prompts/test-authoring. 375x679 (the harness geometry) is never used.
// INPUTS: 7 geometries x 2 verdict lengths (35 chars and 150 chars) = 14 measured solved states,
// each compared against its own unsolved baseline in the same page.
//
// NOT ASSERTED, DELIBERATELY: the RANK-UP concatenation ('🎉 Solved! … ⬆ Rank up — you reached Novice!',
// 593px in 362 at 375x730) is a WORSE instance filed as jobs/rank-up-verdict-line-is-cut-mid-word-2026-09-28,
// whose cause is the concatenation rather than the 71px this job gives back. Fixing this job may not fix that
// one, so asserting it here would turn this gate red on a CORRECT fix. It is MEASURED AND PRINTED as a note
// at 375x730 instead, so the number is on the record without being a pass condition.
'use strict';
const L=require('../lib');
const Z=require('../drive/puzzles');

// the seven geometries prompts/test-authoring names. 375x679 is the harness, not a phone, and is absent.
const G7=[['320x568',{w:320,h:568,safe:''}],['360x640',{w:360,h:640,safe:''}],['375x667',{w:375,h:667,safe:''}],
          ['375x730 KUNAL',{w:375,h:730,safe:''}],['390x844',{w:390,h:844,safe:''}],['414x896',{w:414,h:896,safe:''}],
          ['440x956',{w:440,h:956,safe:''}],
          ['375x761 KUNAL761',{w:375,h:761,safe:'51,31'}]];   /* #554 (jobs/two-of-us-r17s-clauses-are-decided-by-something-other-than-what-they-say-2026-09-29, the
          orchestrator's 15 Nov gap item (2)): his phone, 375x761 with ct_safe 51,31 (R19), which G7 lacked; a tall route (height 700 and over) */

// The verdict line, its RESERVED parent, and how much of the sentence is actually painted inside that parent.
// Measurement rule 1: reachability is asserted with elementFromPoint on the visible area, never from docScrollY.
// Measurement rule 2: rects include scale(1.06); every number here is a rect-to-rect comparison inside the same
// transformed subtree, so the scale cancels. No absolute px is claimed across subtrees.
/* RE-KEYED [batch 18 LY26, jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20, his 'Yes, as drawn' on picture
   H, Sat 19 Dec 2026: 'the task stays in its card. What the app says after a move opens in the same white bubble ... over the card ... never the board']: the
   explanation was in the reserved box over the hidden goal card (or a42's overlay over the board's foot on a short phone); it is in the bubble on the board's
   top edge now, read with drive/puzzles' said() - found by its colour and its words. What is asked of it is what this gate has always asked: every character
   readable, nothing cut mid-word, the board where it was. On a short phone, where the room over the board holds three or four lines, a long one scrolls inside
   the bubble (his words: it 'grows over the card', then scrolls, as Review's does), so there every character must be reachable by that scroll. */
const solved=async(b)=>{const x=await Z.said(b);if(!x||!/^\u{1F389}/u.test(x.t))return null;
  return {text:x.t,len:Array.from(x.t).length,y:x.top,w:x.w,h:x.h,bot:x.bot,ws:x.ws,to:x.to,outX:x.outX,boxH:x.h,boxCH:x.ch,boxSH:x.sh,boxOvY:x.oy,painted:x.painted,total:x.chars,reach:x.reach,over:x.over,cut:x.cut,hit:x.hit,hitTag:x.hit?'the bubble':'something else'};};

const goal=(b)=>b.page.evaluate(()=>{
  /* the task's line: its target, or since LY26 a tick once solved, then the task (or 'Solved' on a short phone); the innermost div that reads so */
  const e=[...document.querySelectorAll('div')].filter(d=>/^(\u{1F3AF}|\u2713) /u.test((d.textContent||'').trim())&&!d.querySelector('div')&&!d.closest('[role=dialog]'))[0];
  if(!e)return null; const card=e.parentElement, cr=card.getBoundingClientRect(), er=e.getBoundingClientRect();
  const cs=getComputedStyle(card);
  return {t:(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,40), cardH:+cr.height.toFixed(2),
    cardVis:cs.visibility, cardDisp:cs.display, cardRect:{t:+cr.top.toFixed(2),b:+cr.bottom.toFixed(2),l:+cr.left.toFixed(2),r:+cr.right.toFixed(2)},
    lineCW:e.clientWidth, lineSW:e.scrollWidth, lineH:+er.height.toFixed(2), lineSH:e.scrollHeight};
});
const pzTopH=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="pz-top"]');return e?+e.getBoundingClientRect().height.toFixed(2):null;});
// How much space the goal card ACTUALLY has to give. The job promises 71px from the benchmark mockup; this
// measures the collapsible part (the motif/level badge row and the gap above it) at each geometry, so the
// build lane sizes the fix from a measurement rather than from the mockup's single number.
const giveable=(b)=>b.page.evaluate(()=>{
  // #428: textContent, not innerText - see goal() above. This note printed `null` on every solved state of the
  // fixed build, so the diagnostic written to let the build lane size the fix from a measurement was dead in
  // the exact state it was written for.
  const line=[...document.querySelectorAll('div')].filter(d=>/^(\u{1F3AF}|\u2713) /u.test((d.textContent||'').trim())&&!d.querySelector('div')&&!d.closest('[role=dialog]'))[0];
  if(!line)return null; const card=line.parentElement, cr=card.getBoundingClientRect();
  const rows=[...card.children].map(c=>({t:(c.textContent||'').replace(/\s+/g,' ').trim().slice(0,28),h:+c.getBoundingClientRect().height.toFixed(2)}));
  const st=getComputedStyle(card);
  return {cardH:+cr.height.toFixed(2),rows,gap:st.gap,padT:st.paddingTop,padB:st.paddingBottom};
});

// CT_G57 scopes a run to a comma-separated subset of the seven labels (control runs use it; a suite run
// must not set it). A scoped run says so in its own output, so a partial run can never be read as a full one.
// The longest curated `explain:` string in the bundle, extracted from app.js at #428 and pinned here so the
// capacity note below measures the real worst case rather than the fixture's 149.
const LONGEST_CURATED="Nxe5!! ignores the pin. If Black grabs the queen with \u2026Bxd1??, then Bxf7+ Ke7 Nd5#: L\u00e9gal's Mate: three minor pieces deliver mate while the queen sits useless on d1. (If Black instead plays \u2026dxe5, then Bxf7+ and Qxg4 simply win a pawn.)";
const ONLY=(process.env.CT_G57||'').split(',').map(x=>x.trim()).filter(Boolean);
// #550 TEST-SYSTEM helper B round 3: TC-R85's "fits, so no chip" branch ran 0 times in 549-all.log, because its ONLY input was
// LONGEST_CURATED, which overruns the box at all seven geometries (sh 137..178 against ch 109..153), so the absence line could
// never execute. SHORT_FIT is a second input chosen to fit: one short line (an explanation of the kind a mate-in-one puzzle
// carries). Its fit is a PRECONDITION asserted on its own line, so if a layout change ever makes it overrun, that is a red and
// not a silent hop to the other branch. R85N counts each branch, printed at the end and asserted non-zero for the fit branch.
const SHORT_FIT="Qh7#: mate in one.";
const R85N={overrun:0,fit:0};

L.run(async()=>{
  if(ONLY.length)L.note('SCOPED RUN: CT_G57='+ONLY.join(',')+' — this is NOT the full seven-geometry sweep.');
  for(const [label,geo] of G7){
    if(ONLY.length&&!ONLY.some(o=>label.indexOf(o)===0))continue;
    for(const [state,kind] of [['train-solved','short 35-char verdict'],['long-solved','long 150-char verdict']]){
      const tag=label+' / '+kind;
      const b=await L.launch({geo:L.geoKey(geo),name:'pz57-'+geo.w+'x'+geo.h+'-'+state});await b.open();
      const stamp=await b.stamp();
      L.note(tag+'  bundle on the page: '+stamp);

      // ---- baseline: the SAME puzzle screen unsolved, in the same page, so the board comparison is real
      await Z.states['train'](b);await b.settle(400);
      const m0=await b.metrics(), g0=await goal(b), t0=await pzTopH(b);

      await Z.states[state](b);await b.settle(600);
      const m1=await b.metrics(), g1=await goal(b), t1=await pzTopH(b), v=await solved(b);

      if(!v){L.say(false,tag+': the solve verdict could not be found on screen at all — every assertion below is unmeasured',{state});await b.close();continue;}
      const _short=/^(320x568|360x640|375x667)/.test(label);
      L.note(tag+'  verdict '+v.len+' cp in a bubble '+v.y+'..'+v.bot+': '+v.outX+' characters past its width, ws '+v.ws+', room '+v.boxCH+' / content '+v.boxSH+', painted '+v.painted+'/'+v.total+', reachable '+v.reach);

      // A — THE CLAUSE THE FIX MUST NOT BREAK. Green today; a "let it grow" fix is what turns it red.
      L.say(!!m0.board&&!!m1.board&&Math.abs(m0.board.top-m1.board.top)<0.6&&Math.abs(m0.board.w-m1.board.w)<0.6,
        tag+' A: the board does not move when the verdict appears (top '+(m0.board&&m0.board.top)+' -> '+(m1.board&&m1.board.top)+', w '+(m0.board&&m0.board.w)+' -> '+(m1.board&&m1.board.w)+')');
      // A2 — pinned, not merely unmoved: gate 39's own lesson, a board that was the wrong size before the
      // first sample passes a before/after comparison (10-gameover, 12 of 12 on a 16px-wrong board).
      // A2's pins are MEASURED on #427, one per geometry, NOT derived from the viewport width. The first
      // draft of this gate asserted min(vw,440) and went red at 320x568 (259), 360x640 (331) and 375x667
      // (342) on a CORRECT build, because the puzzle board is FIT TO HEIGHT at short heights and is
      // narrower than the screen by design. That was a defect in the gate and it is recorded here rather
      // than smoothed over; the wrong figures are withdrawn.
      const WANTB={'320x568':320,'360x640':360,'375x667':375,   /* #550 a42 (run-answers build__1794388896663-a42): on a short upright phone the motif chips go behind the Hint and the notes are overlays, so the board is the full width; measured on t141 b35a3777 (was 277/333 on t139) */
        '375x730 KUNAL':375,'390x844':390,'414x896':414,'440x956':440,'375x761 KUNAL761':375};
      L.say(!!m1.board&&Math.abs(m1.board.w-WANTB[label])<0.6,
        tag+' A2: and it is the width this geometry measured on #427, not merely unchanged',{measured:m1.board&&m1.board.w,want:WANTB[label]});

      // B — the horizontal half of "cut off mid-word".
      L.say(v.outX===0, tag+' B: the verdict is not cut off across its width ('+v.outX+' of its '+v.total+' characters fall outside the bubble)',{lost:v.outX});
      // C — the mechanism that makes B impossible today. Stated separately so a partial fix names itself.
      L.say(v.ws!=='nowrap'&&v.to!=='ellipsis', tag+' C: the verdict is allowed to WRAP rather than being ellipsed on one line',{whiteSpace:v.ws,textOverflow:v.to});
      // D — the vertical half, asserted ON THE RESERVED PARENT. On the inner div this is green on the broken
      // build at every geometry, which is the whole trap named in the header.
      L.say(v.boxSH<=v.boxCH+1||(_short&&/auto|scroll/.test(v.boxOvY)), tag+' D: the wrapped verdict fits inside its bubble'+(_short?', or (a short phone) scrolls inside it':' — no inner scroller hiding the rest')+' (content '+v.boxSH+', room '+v.boxCH+', '+v.boxOvY+')',{hidden:Math.max(0,v.boxSH-v.boxCH)});
      // E — THE ONE NO PARTIAL FIX SATISFIES: every character of the sentence is painted inside that box.
      L.say(v.total>0&&(_short?v.reach===v.total:v.painted===v.total), tag+' E: EVERY character of the explanation is '+(_short?'painted inside the bubble or brought into it by its scroll ('+v.reach+' of '+v.total+', '+v.painted+' at rest)':'actually painted inside the bubble ('+v.painted+' of '+v.total+')')+', so nothing is cut off mid-word',{text:v.text.slice(0,70)});
      // F — the cost guard. The naive fix buys room by pushing the screen; R10 item 6.
      L.say(m1.over.over<=0, tag+' F: and it buys that room without pushing anything off the bottom of the screen (over '+m1.over.over+')',m1.over);
      // G — measurement rule 1: it is not merely laid out, it is hit-testable where it is painted.
      L.say(v.hit===true, tag+' G: the verdict is the element at the centre of its own visible area, not something layered over it',{got:v.hitTag});
      // H — mechanism-neutral: the job gives the goal card's space away, so the card must end up either
      // intact or gone, never present-and-truncated. Written this way so EITHER fix route passes.
      // #428: a THIRD branch, because the route that shipped is neither of the first two and the two-branch
      // form could not tell them apart once goal() could see a hidden card again. "Hidden but still holding its
      // height" is the mechanism that keeps the board still, so assert it rather than excuse it: if a later
      // change swaps visibility:hidden for display:none the card collapses, pz-top shrinks and the board moves,
      // and THAT is what this branch goes red on. Still mechanism-neutral - all three fix routes pass.
      const hIntact = !!g1 && g1.cardVis!=='hidden' && g1.lineSW<=g1.lineCW+1 && g1.lineSH<=Math.ceil(g1.lineH)+1;
      // RE-KEYED [LY26]: the route has changed by his pick - 'the task stays in its card' - so on EVERY phone the goal card stays present and intact after the solve
      // (it was hidden with its height held on a phone 700 tall and over, #428, and stayed on a short one, a42). H2's two readings of its height hold as before.
      L.say(hIntact, tag+' H: once solved, the goal card stays present and intact - the task stays in its card and the explanation is in the bubble over it',{before:g0,after:g1});
      L.say(!!g0&&!!g1&&g0.cardH>0&&Math.abs(g0.cardH-g1.cardH)<0.6&&Math.abs(t0-t1)<0.6, tag+' H2: two readings of the goal card - its height before the solve ('+(g0&&g0.cardH)+') equals its height after ('+(g1&&g1.cardH)+'), and pz-top keeps its height ('+t0+' -> '+t1+')',
        {before:g0&&g0.cardH,after:g1&&g1.cardH,t0,t1});
      // #554 (jobs/two-of-us-r17s-clauses-are-decided-by-something-other-than-what-they-say-2026-09-29, the orchestrator's 15 Nov gap): US-R17's
      // clause 'the room for it comes FROM THE GOAL CARD' was asserted by nothing - H2 reads the card's height and pz-top's, so a build that left
      // the hidden card's space blank and painted the explanation over the board passed every line (checker control C2: 90/0 green). H3 reads the
      // two boxes themselves: after the solve the reserved verdict box, located explicitly as [data-ct=pz-verdict-box], covers the hidden goal
      // card's rect within 1px on every side. Tall route only: on a short phone (a42) the explanation is over the board by his ruling.
      // RE-KEYED [LY26]: US-R17's clause 'the room for it comes FROM THE GOAL CARD' reads: the bubble stands on the board's top edge over the card - its foot at or above the
      // board, over no square of it - and no line or chip of the card is left cut by its top edge.
      {const bt=m1.board&&m1.board.top;L.say(bt!=null&&v.bot<=bt+0.5&&!v.over&&v.y>=0&&v.cut.length===0,tag+' H3: the explanation takes its room FROM THE GOAL CARD - the bubble ('+v.y+'..'+v.bot+') stands over it, above the board ('+bt+'), and cuts no line of it ('+(v.cut.join(' | ')||'none')+')',{y:v.y,bot:v.bot,board:bt,cut:v.cut});}
      L.note(tag+'  pz-top height '+t0+' -> '+t1+'  (the space the explanation is given has to come from inside this column)');
      const gv=await giveable(b);
      L.note(tag+'  GOAL CARD, what it has to give: '+JSON.stringify(gv));

      // #428, MEASURED AND NOT ASSERTED - the CAPACITY of the new box against the LONGEST curated explanation
      // in the bundle (Legal's Mate, 237 code points; the fixture this gate drives is 149). Antagonist B found
      // the shape on PZ[218] at 223 cp and #428 generalised it to the worst string that exists. The new box is
      // card + 8 + reserved, so its height is pinned to what THE GOAL CARD needed, and a short goal with a long
      // explanation still overruns it - reachable, because the box is overflow-y:auto, but with no scrollbar,
      // fade or affordance. NOT a pass condition, for the reason the rank-up note gives: its cause is the fixed
      // reserve rather than the 71px this job gives back, so asserting it here would redden a CORRECT fix of
      // THIS job. It is jobs/pz-solved-explanation-longest-curated-still-overruns-the-new-box-2026-09-28.
      // It is also NOT a regression: on #427 this string was one nowrap line at these widths.
      // TC-R85 (US-R81), #547 item (121): WHEN THE EXPLANATION RUNS PAST ITS BOX, THE BOX SAYS SO. The same longest curated string is
      // put in the live verdict node and the box is sent a scroll event (React does not see a DOM text edit; the app re-measures on
      // scroll as well as on every new message). Overflowing: a '▾ more' chip is on screen, taps to itself, each tap scrolls the box,
      // and at the end it goes. Not overflowing: no chip. THE BOX IS FOUND BY WHAT IT IS - the nearest scrolling ancestor of the 🎉
      // line - and NOT by the data-ct this build added: the first draft keyed on it, so the pre-fix control went red on a missing hook
      // rather than on the missing chip (CLAUDE.md, #432).
      // RE-KEYED [batch 18 LY26]: the box is the white bubble now. Its sign that there is more is Review's and the lesson's: a fade over the last line drawn (a gradient
      // that takes no tap) while words are hidden below, gone at the end of the scroll; the words move by finger, inside the bubble. (It was a '▾ more' chip.) The bubble is
      // found by its colour and its words. The long and the short text are put into the bubble's own scroller beside the app's words, which are hidden and put back.
      for(const [r85in,r85txt] of [['longest',LONGEST_CURATED],['short-fit',SHORT_FIT]]){
      try{
        const prep=await b.page.evaluate((txt)=>{const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^\u{1F389}/u.test((e.textContent||'').trim()));if(!bub)return null;
          const sc=[bub,...bub.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY));const inn=sc&&sc.firstElementChild;if(!sc||!inn)return null;window.__r85={bub,sc,inn};
          /* the app's own words out of the way, the probe text in their place, inside the element the app measures */
          const keep=[...inn.childNodes];const d=document.createElement('div');d.id='r85probe';d.textContent='\u{1F389} Solved! '+txt;for(const n of keep){if(n.nodeType===3){const sp=document.createElement('span');sp.className='r85keep';sp.style.display='none';inn.insertBefore(sp,n);sp.appendChild(n);}else{n.dataset.r85d=n.style.display;n.style.display='none';n.classList.add('r85hid');}}inn.appendChild(d);
          sc.scrollTop=0;sc.dispatchEvent(new Event('scroll'));window.dispatchEvent(new Event('resize'));return {ok:true};},r85txt);
        await b.page.waitForTimeout(300);
        const rdB=()=>b.page.evaluate(()=>{const w=window.__r85;if(!w)return null;const {bub,sc}=w;const br=sc.getBoundingClientRect();const fade=[...bub.querySelectorAll('*')].filter(e=>/gradient/.test(getComputedStyle(e).backgroundImage)&&e.getBoundingClientRect().height>4).map(e=>{const r=e.getBoundingClientRect();return {t:+r.top.toFixed(1),b:+r.bottom.toFixed(1),pe:getComputedStyle(e).pointerEvents};})[0]||null;
          const n=document.getElementById('r85probe');const lines={};if(n&&n.firstChild){const rg=document.createRange();let off=0;for(const cp of Array.from(n.firstChild.nodeValue)){rg.setStart(n.firstChild,off);rg.setEnd(n.firstChild,off+cp.length);off+=cp.length;if(/\s/.test(cp))continue;const c=rg.getBoundingClientRect();if(!c.width)continue;const k=Math.round(c.top);lines[k]=lines[k]||{t:+c.top.toFixed(1),b:+c.bottom.toFixed(1)};}}
          const ls=Object.values(lines);const bq=bub.getBoundingClientRect();
          return {sh:sc.scrollHeight,ch:sc.clientHeight,oy:getComputedStyle(sc).overflowY,st:sc.scrollTop,fade,page:sc.id==='root'||sc.clientHeight>=innerHeight-1,bub:[+bq.top.toFixed(1),+bq.bottom.toFixed(1)],boxBottom:+br.bottom.toFixed(1),lines:ls.length,whole:ls.filter(l=>l.b<=br.bottom+0.5&&l.t>=br.top-0.5).length,straddling:ls.filter(l=>l.t<br.bottom-0.5&&l.b>br.bottom+0.5)};});
        const q0=prep?await rdB():null;
        if(L.say(!!q0&&!q0.page&&q0.lines>0,label+' '+state+': TC-R85 PRECONDITION ['+r85in+'] the bubble and its own scroller are found, holding the probe text, and it is not the page',q0)
           &&(r85in!=='short-fit'||L.say(q0.sh<=q0.ch+1,label+' '+state+': TC-R85 PRECONDITION [short-fit] the short input ('+SHORT_FIT.length+' chars) fits its bubble ('+q0.sh+' <= '+q0.ch+'), so the no-fade branch below is the one exercised',q0))){
          if(q0.sh>q0.ch+1){R85N.overrun++;
            L.say(!!q0.fade&&q0.fade.pe==='none'&&/auto|scroll/.test(q0.oy),label+' '+state+': TC-R85 the explanation overruns its bubble ('+q0.sh+' > '+q0.ch+') and a fade at its foot says so, over words the finger can scroll',q0);
            // CONTROL-RECORD: a982d7c 2026-11-06 total=235 red=10 scope=full how=HEAD 7340372-line pre-fix bundle (no whole-line snap on the solved box), trial md5 208ec0354fc6; red: TC-R112 whole-lines at all seven G7 geometries x both solved states that overflow (cut line 12.1px of 16 shown). The good trial e0088d496d14 (rebased over (46)) reads 235 PASS 0 FAIL.
            // CONTROL-RECORD: 13cd5e9 2026-11-11 total=249 red=64 scope=trial:983b2b885274 how=#550 item (118): c118, the solved goal card collapsed with display:none in place of visibility:hidden - H and H2 red at all 14 inputs (28 lines), and the board-jump and box lines that collapse moves (A, A2, D, E and kin); good trial 762fd238c730 249/0
            // CONTROL-RECORD: 2fbf564 2026-11-13 total=274 red=8 scope=trial:75d0691efcd8 how=[sha repaired #550 test-system helper B: the line was written 'HEAD', which no tool can resolve; 2fbf564 is the commit that added this line and the TC-R85 branch it ran, so its gate copy carries the assertions this record ran] #550 helper B round 3 (TC-R85 short-fit input; box walk starts at the leaf): c57, _pzVerdMeasure sets the chip ALSO when the box fits (scrollHeight<=clientHeight+1) - the [short-fit] no-chip line red at 375x730, 390x844, 414x896 and 440x956 on both verdicts (8); at 320x568/360x640/375x667 the pz-overlay carries no chip at all, so it stays green there; good trial 04156dc9b029 274/0, branch count overrun 8 / fit 20 (549-all.log: fit 0)
            // CONTROL-RECORD: ebbe41b 2026-11-12 total=31 red=4 scope=env:CT_G57=320x568,360x640 how=[scope repaired #550 test-system helper B: written 'geo:320x568 trial:0b494f6c50db', two tokens, which made the line unparsable; the run was restricted by CT_G57=320x568,360x640 (named below), and the trial bundle is 0b494f6c50db] #550 a42 re-key (WANTB 320x568 320, 360x640 360; the short-phone H branch; box = the fixed overlay): t140 with CT_G57=320x568,360x640 - A2 reads 277 and the short-phone H finds the goal card hidden, on both verdicts at 320x568; on t142 4e6cd77c 231/0 (all geometries)
            // CONTROL-RECORD: 3cdd81a9 2026-12-03 total=322 red=1 scope=trial:df1f251cdd46 how=#554 seat B4 f1: the gate BEFORE its parser re-key (as at 3cdd81a9) on f1's tree - TC-R58 320x568 PRECONDITION red, the top row reads '53 of 111 Master 9/10' (the word dropped because 'Puzzle 53 of 111' is 112.8 in a 112 box, DOM-measured); re-keyed at 0966e3d0 the same bundle is 322/0
            // CONTROL-RECORD: e41615ba 2026-12-08 total=322 red=44 scope=trial:a7c084a14203 how=#555 B2 (jobs/the-puzzle-goal-card-half-of-aud-l18-2026-12-01): the goal card KEPT after a solve on a phone 700 tall and over, its goal line in place and the verdict under it (96ba58d3, e596d061, ce1998d0, reverted at 3f16b45c) - H, H2, H3 red (the card hidden with its height held open, the verdict taking its room) and D, E (the 150-character verdict 83 in 76, 125 of 148 characters painted) and TC-R112 (a line cut at the box foot); his answer A on q13 keeps the shipped design this gate holds
            // TC-R112 (US-R81), #549 item (45): AT REST THE OVERRUNNING BOX SHOWS WHOLE LINES - no line of the explanation is painted
            // cut through its glyphs at the box's bottom edge. Read from the glyphs' own rects (a Range per code point, grouped by line)
            // against the scroller's own foot. On the pre-fix HEAD bundle (208ec0354fc6) the sixth line straddled the edge with 12.1px of a 16px glyph row shown at 375x761.
            if(L.say(q0.st===0&&q0.whole>0,label+' '+state+': TC-R112 PRECONDITION the bubble is at rest at its top and its glyph lines are counted',q0))
              L.say(q0.straddling.length===0,label+' '+state+': TC-R112 at rest the overrunning bubble shows whole lines only - no line is painted cut through its glyphs at the bottom edge ('+q0.whole+' whole, '+q0.straddling.length+' cut)',q0);
            await b.page.evaluate(()=>{const w=window.__r85;w.sc.scrollTop=w.sc.scrollHeight;});await b.page.waitForTimeout(250);const q1=await rdB();
            L.say(!!q1&&q1.st>0&&q1.st+q1.ch>=q1.sh-1&&!q1.fade,label+' '+state+': TC-R85 scrolled to its end the last words are in the bubble and the fade is gone (scrolled '+(q1&&q1.st)+' of '+(q1&&(q1.sh-q1.ch))+')',q1);
          }else{R85N.fit++;L.say(!q0.fade,label+' '+state+': TC-R85 ['+r85in+'] the explanation fits here ('+q0.sh+' <= '+q0.ch+'), so there is no fade',q0);}
        }
        await b.page.evaluate(()=>{const w=window.__r85;if(!w)return;const d=document.getElementById('r85probe');if(d)d.remove();w.inn.querySelectorAll('.r85hid').forEach(n=>{n.style.display=n.dataset.r85d||'';n.classList.remove('r85hid');});w.inn.querySelectorAll('.r85keep').forEach(sp=>{while(sp.firstChild)w.inn.insertBefore(sp.firstChild,sp);sp.remove();});w.sc.scrollTop=0;w.sc.dispatchEvent(new Event('scroll'));window.dispatchEvent(new Event('resize'));});await b.page.waitForTimeout(200);
      }catch(e){L.say(false,label+' '+state+': TC-R85 ['+r85in+'] block threw',String(e.message).slice(0,90));}
      }
      if(/KUNAL/.test(label)&&state==='long-solved'){
        await b.shot('57-pz-solved-long-kunal730');
        // MEASURED, NOT ASSERTED: the rank-up concatenation, filed separately. See the header.
        try{ await Z.states['rankup-continue'](b); await b.settle(600);
          const rv=await solved(b);
          if(rv)L.note('RANK-UP (measured, NOT a pass condition — jobs/rank-up-verdict-line-is-cut-mid-word-2026-09-28): '+rv.len+' cp, painted '+rv.painted+'/'+rv.total+' :: '+rv.text.slice(0,80));
          else L.note('RANK-UP: the concatenated verdict was not on screen in this state; not measured.');
        }catch(e){L.note('RANK-UP: state not reached ('+String(e.message).slice(0,80)+'); not measured, and not a pass condition.');}
      }
      const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
      L.say(bad.length===0, tag+': no app error beyond the allowed engine trap',bad.slice(0,2));
      await b.close();
    }
  }
  L.note('TC-R85 BRANCH COUNT: overrun (fade) branch ran '+R85N.overrun+' times, fit (no fade) branch ran '+R85N.fit+' times');
  L.say(R85N.fit>0,'TC-R85 DENOMINATOR the "fits, so no fade" branch executed '+R85N.fit+' time(s) - an absence line that never runs is reported, not credited',R85N);
  // ===== TC-R58 / US-R47 [#547 item (58); jobs/rank-up-verdict-line-is-cut-mid-word-2026-09-28]. THE RANK-UP NEWS IS PAINTED
  // IN FULL. The orchestrator's recorded default (remedy one, 10 Oct) puts the news FIRST in the verdict, right after the lead,
  // so a long explanation scrolls under it instead of hiding it. The input is the job's own: curated c7 (Smothered mate, absolute
  // index 720), the 10th Master solve, reached by seeding the 677 ids below it in rating order, entering training at 677 and
  // tapping the next-puzzle chevron 43 times. The order is COMPUTED from chess.jsx's raw arrays the way PZ and PZ_TIERS are, so a
  // retuned rating does not silently move the target - and the header and goal are asserted before anything is read.
  {
    const fs=require('fs'),path=require('path');
    const SRCP=process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx');
    /* #554 item 117 (the lead's ruling of 1 Dec): on a short phone the header's 'n / 890' gave way to 'Puzzle N of M' over the tier chip, so
       the puzzle's place in the whole pool is read from either: 'n / N' as before, else the tier named in the chip (its order in chess.jsx's
       _RANKS) plus N. 1-based, as the header's n is. */
    function absIdx(top,ord){const m=new RegExp('\\b(\\d+)\\s*/\\s*'+ord.N+'\\b').exec(top);if(m)return +m[1];
      const c=/(?:Puzzle )?(\d+) of (\d+)/.exec(top);if(!c)return null;   /* RE-KEYED [#554 seat B4, f1]: on a short phone the count drops the word 'Puzzle' where it does not fit its middle (at 320x568 'Puzzle 53 of 111' is 112.8 in a 112 box, measured), so the number is read with or without it */const k=ord.names.findIndex(n=>new RegExp('\\b'+n+' \\d+/\\d+').test(top));
      return (k>=0&&ord.T[k]&&ord.T[k].end-ord.T[k].start===+c[2])?ord.T[k].start+(+c[1]):null;}
    function pzOrder(src){
      const a=src.indexOf('const PUZZLES=[');let i=src.indexOf('[',a),d=0,j=i;
      for(;j<src.length;j++){const c=src[j];if(c==='"'||c==="'"||c==='`'){const q=c;j++;while(j<src.length&&src[j]!==q){if(src[j]==='\\')j++;j++;}continue;}if(c==='[')d++;else if(c===']'){d--;if(d===0)break;}}
      const PUZZLES=Function('return '+src.slice(i,j+1))();
      const g=src.indexOf('const PZGEN_RAW=');const gl=src.indexOf('\n',g);const RAW=JSON.parse(src.slice(src.indexOf('[',g),gl).replace(/;\s*$/,''));
      const GEN=RAW.map((p,k)=>({id:'g'+k,rating:p.r}));
      const CUR=PUZZLES.map((p,k)=>{const base=p.level==='Easy'?760:p.level==='Medium'?1240:1660;const bump=/trap|smother/i.test(p.motif)?150:0;return {id:'c'+k,rating:Math.min(2050,base+bump+(k%5)*13),motif:p.motif};});
      const PZ=CUR.concat(GEN).sort((x,y)=>x.rating-y.rating);
      const K=(src.match(/const _RANKS=\[(.*?)\];/)[1].match(/\['/g)||[]).length,N=PZ.length,T=[];
      for(let k=0;k<K;k++){const s=Math.round(N*k/K),e=Math.round(N*(k+1)/K);T.push({start:s,end:e,ids:PZ.slice(s,e).map(p=>p.id)});}
      const names=[...src.match(/const _RANKS=\[(.*?)\];/)[1].matchAll(/\['([^']+)'/g)].map(x=>x[1]);
      return {PZ,T,N,K,names};
    }
    // TC-R82 unit layer (#547 item (115)): the onlineInfo split, read out of chess.jsx. No browser can raise these lines here
    // (they need a live online game), so this checks the CLASSIFIER against every literal the source can print: each
    // acknowledgement matches ONLINE_ACK_RE (and so may time out) and each explanation does not (so it stays, with a close).
    {let src='';try{src=fs.readFileSync(SRCP,'utf8');}catch(e){}
     const m=/const ONLINE_ACK_RE=(\/.+\/);/.exec(src);let re=null;try{re=m?eval(m[1]):null;}catch(e){re=null;}
     const lits=[...src.matchAll(/setOnlineInfo\('([^']+)'/g)].map(x=>x[1]);
     L.say(!!re&&lits.length>=8,'TC-R82 U0 PRECONDITION ONLINE_ACK_RE and the setOnlineInfo literals are read out of chess.jsx ('+lits.length+' literals)',{re:m&&m[1],n:lits.length});
     const ACK=['Code copied!','Invite link copied: send it to your friend!','Creating game…','Joining…','Opening your game…','Syncing… give it a second and tap your move again.'];
     const EXPL=['That position needs a fix and is unavailable right now.','Move not saved (','Game created. Send ','Could not copy the link: share the code instead.'];
     if(re){
       L.say(ACK.every(t=>lits.some(l=>l.startsWith(t.slice(0,12))))&&EXPL.every(t=>lits.some(l=>l.startsWith(t.slice(0,12)))),'TC-R82 U1 PRECONDITION every listed line is still one the source prints - the lists below are not about strings that no longer exist',{lits});
       L.say(ACK.every(t=>re.test(t)),'TC-R82 U2 every ACKNOWLEDGEMENT line matches the time-out class',ACK.map(t=>[t,re.test(t)]));
       L.say(EXPL.every(t=>!re.test(t)),'TC-R82 U3 no EXPLANATION line matches it, so each stays until dismissed or the next move',EXPL.map(t=>[t,re.test(t)]));
       L.say(lits.every(l=>ACK.some(t=>l.startsWith(t.slice(0,12)))||EXPL.some(t=>l.startsWith(t.slice(0,12)))),'TC-R82 U4 every literal the source prints is classified one way or the other - a new line must be added to a list, not left to default',lits.filter(l=>!(ACK.some(t=>l.startsWith(t.slice(0,12)))||EXPL.some(t=>l.startsWith(t.slice(0,12))))));
     }else L.note('TC-R82 U1-U4 NOT RUN and not counted: ONLINE_ACK_RE was not found in chess.jsx, which U0 reports red');}
    let ord=null;try{ord=pzOrder(fs.readFileSync(SRCP,'utf8'));}catch(e){}
    // TC-R84 (US-R80), #547 item (120): FROM A TIER'S FIRST PUZZLE, PREVIOUS STAYS IN THE TIER. A fresh store starts tier 0 on its
    // first puzzle; pre-fix Previous loaded 890/890 (Expert) under the Novice chip. Then Next from the tier's last puzzle - the
    // sibling control the job's classSwept names - must also stay in the tier. Tier bounds come from chess.jsx via pzOrder.
    if(ord&&ord.T&&ord.T[0]){const T0=ord.T[0];
      for(const [label,geo] of [['375x730',{w:375,h:730,safe:''}],['320x568',{w:320,h:568,safe:''}]]){
        const b=await L.launch({geo:L.geoKey(geo),name:'pz57-r84-'+geo.w+'x'+geo.h});await b.open();
        const at=async()=>absIdx(await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-top"]'),c=document.querySelector('[data-ct="pz-count-row"]');/* RE-KEYED batch 18 LY24 (his A2): 700 tall and over the count is the count row under the buttons */return t?((t.innerText||'')+' '+(c?(c.innerText||''):'')).replace(/\s+/g,' '):'';}),ord);
        let ok=true;try{await Z.states['train'](b);await b.settle(500);}catch(e){ok=false;}
        const i0=await at();
        if(!L.say(ok&&i0===T0.start+1,'TC-R84 '+label+' PRECONDITION a fresh store starts training on the first tier\'s first puzzle ('+i0+' of '+ord.N+', tier 1 spans '+(T0.start+1)+'..'+T0.end+')',{i0,start:T0.start+1,end:T0.end})){await b.close();continue;}
        let t1=true;try{await Z.tapAria(b,'Previous puzzle',700);}catch(e){t1=false;}const i1=await at();
        /* RE-PINNED [#554 item 117, his Q27 'At the first puzzle there is no previous puzzle: its triangle is switched off, never a wrap to the hardest';
           jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18]: Previous from the tier's first
           puzzle is switched off and STAYS there. It read 'wraps to the tier's LAST' (#547 item (120)), which still kept it out of the whole pool's end;
           gate 292 TC-R533c holds the switched-off triangle. */
        L.say(t1&&i1===T0.start+1,'TC-R84 '+label+' Previous from the tier\'s FIRST puzzle stays on it ('+i1+'): no wrap, neither to the tier\'s last ('+T0.end+') nor to the end of the whole pool ('+ord.N+')',{i1,want:T0.start+1});
        let t2=true;try{await Z.tapAria(b,'Next puzzle',700);}catch(e){t2=false;}const i2=await at();
        L.say(t2&&i2!=null&&i2>=T0.start+1&&i2<=T0.end,'TC-R84 '+label+' and Next from the tier\'s last puzzle stays in the tier ('+i2+', within '+(T0.start+1)+'..'+T0.end+')',{i2});
        await b.close();}
    }else L.say(false,'TC-R84 PRECONDITION the tier order computes from chess.jsx',null);
    const at=ord?ord.PZ.findIndex(q=>q.id==='c7'):-1;const ti=ord?ord.T.findIndex(x=>x.ids.includes('c7')):-1;
    L.say(at>=0&&ti>=0&&at-ord.T[ti].start>=9,'TC-R58 PRECONDITION the puzzle order computes from chess.jsx and c7 sits at least 10th in its tier (absolute '+at+', tier '+ti+')',{at,tier:ti,rel:ti>=0?at-ord.T[ti].start:null});
    if(at>=0&&ti>=0){
      const seed=ord.PZ.slice(0,ord.T[ti].start+9).map(q=>q.id);const startAt=seed.length;
      for(const [label,geo] of [['375x761 real',{w:375,h:761,safe:'51,31'}],['320x568',{w:320,h:568,safe:''}],['390x844',{w:390,h:844,safe:''}]]){
        const b=await L.launch({geo:L.geoKey(geo),name:'pz57-r58-'+geo.w+'x'+geo.h});await b.open();
        let ok=true;
        try{await Z.seedSolved(b,seed);await Z.startTraining(b);for(let k=startAt;k<at;k++)await Z.tapAria(b,'Next puzzle',120);await b.settle(500);}catch(e){ok=false;}
        const top=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-top"]'),c=document.querySelector('[data-ct="pz-count-row"]');/* RE-KEYED batch 18 LY24 (his A2): 700 tall and over the count is the count row under the buttons */return t?((t.innerText||'')+' '+(c?(c.innerText||''):'')).replace(/\s+/g,' '):'';});
        L.say(ok&&absIdx(top,ord)===at+1&&/Smothered mate|mate in 2/i.test(top),'TC-R58 '+label+' PRECONDITION the screen is on c7: header '+(at+1)+'/'+ord.N+', mate in 2',{top:top.slice(0,140)});
        await b.move('d5','g8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('h6','f7',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1500);
        // TC-R82 (US-R77), #547 item (115): the rank-up card EXPLAINS, so it must still be up after 10s with no interaction (it
        // had a 5000ms timer) and go only on its Continue. Run at the first geometry; the presence check is its own line.
        if(label==='375x761 real'){
          const up=()=>b.page.evaluate(()=>/RANK UP!/.test(document.body.innerText||''));
          const u0=await up();
          L.say(u0,'TC-R82 '+label+' PRECONDITION the 10th solve raised the RANK UP card',{up:u0});
          if(u0){await b.page.waitForTimeout(10000);const u1=await up();
            L.say(u1,'TC-R82 '+label+' the RANK UP card is STILL UP 10s later with no interaction - it explains, so it does not time out',{upAfter10s:u1});
            let tapped=true;try{await Z.tapBtn(b,/^Continue$/,800);}catch(e){tapped=false;}
            const u2=await up();
            L.say(tapped&&!u2,'TC-R82 '+label+' and its Continue control dismisses it',{tapped,upAfter:u2});}
        }
        try{await Z.tapBtn(b,/^Continue$/,800);}catch(e){}
        /* RE-KEYED [batch 18 LY26]: the verdict is in the white bubble; the news is found in its text node and counted against the bubble's own scroller, at rest */
        const r=await b.page.evaluate(()=>{const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^🎉/.test((e.textContent||'').trim()));if(!bub)return null;
          const box=[bub,...bub.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||bub;box.scrollTop=0;const br=box.getBoundingClientRect();const txt=(bub.textContent||'');
          const tw=document.createTreeWalker(bub,NodeFilter.SHOW_TEXT);let n=null,m;while((m=tw.nextNode()))if(m.data.indexOf('\u2b06')>=0){n=m;break;}let news=null,ink=0,painted=0;
          if(n){const s0=n.data.indexOf('\u2b06'),s1=n.data.indexOf('!',s0);if(s1>s0){news=n.data.slice(s0,s1+1);let off=s0;for(const cp of Array.from(news)){const len=cp.length;if(!/\s/.test(cp)){ink++;const rg=document.createRange();rg.setStart(n,off);rg.setEnd(n,off+len);const cr=rg.getBoundingClientRect();if(cr.width>0&&cr.left>=br.left-0.5&&cr.right<=br.right+0.5&&cr.top>=br.top-0.5&&cr.bottom<=br.bottom+0.5)painted++;}off+=len;}}}
          return {news,ink,painted,hidden:Math.round((box.scrollHeight-box.clientHeight)*10)/10,head:txt.slice(0,60)};});
        L.say(!!r&&!!r.news&&r.ink>0,'TC-R58 '+label+' DENOMINATOR the verdict carries the rank-up announcement and it has ink to count ('+(r&&r.ink)+' code points)',r);
        L.say(!!r&&r.ink>0&&r.painted===r.ink,'TC-R58 '+label+' every ink code point of the rank-up announcement is painted inside the verdict box ('+(r&&r.painted)+' of '+(r&&r.ink)+') - the news is not the part the box cuts',r);
        if(r)L.note('TC-R58 '+label+' COST of remedy one (reported, not a pass condition): the explanation hides '+r.hidden+'px under the scroll');
        await b.close();
      }
    }
  }
},'PZ57-SOLVED-EXPLANATION');
