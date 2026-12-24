// regress/84-lesson-free-defender.js   THE MATE LESSONS WHOSE KING PICKS ITS OWN REPLIES: which they are, and the screen they are practised on, at three sizes.
// #549 item (85), jobs/bench-lesson-one-format-two-content-types-2026-09-28, Kunal's 'one-first' on
// questions/endgame-lessons-should-the-defender-choose-2026-10-10: ONE lesson rebuilt as a trial, Two Bishops Mate, so he can judge it before
// anything spreads. TC-LS-054, TC-LS-055 / US-R107. The judgement calls the card did not settle are flags/amber-549-two-bishops-free-defender.
//
// RE-KEYED AT LS24 (#557, batch 18, B9; jobs/two-bishops-mate-plays-from-the-exact-table-and-its-first-note-is-true-2026-12-23). The trial asked the engine, and this gate played White with an engine of its
// own that had to foresee the app's. The lesson answers from the exact table now, and gate 503 judges it: every move, refusal, hint and note, and the stages. What is left here is what 503 does not read. Gone
// with the engine: TC-LS-056 and TC-LS-063 (a move that let the king "out of the net" was refused; such a move still wins and is kept now, TC-LS-503f; Bf6, the hint on the demo's line and the demo's note are
// TC-LS-503h, 503i and 503g), TC-LS-077 (the driver foresees the app's engine) and this gate's part of TC-LS-080 (stage 1 closes on the gate's own corner, TC-LS-503g). Their control records are in this
// file's history, at 8fd97da1.
//
// WHAT IT GUARDS
//   TC-LS-054 (node, no browser) what needs no table, read out of chess.jsx by declaration: a stalemate and a piece the lone king can take are refused, the demo's first move passes, and a king with no table
//             (a stage lesson's, or a kept run's on a phone that cannot make one) heads for the centre. lessons.js: the lessons whose king picks its own replies are exactly the five mates named in EXACT
//             below, each with its own gate, 458 to 461 and 503.
//   TC-LS-055 (browser, THE LESSON THREE's sizes 375x761 / 320x568 / 390x844 - read by width and height from L.GEOS, never by
//             name) practice from an OFF-BOOK first move (Bc4+, which the scripted format refused as "isn't the line") goes on, every move kept and answered, to checkmate, and banks the day (ct_learnprog has
//             one day). The lesson screen's pins hold at move 1, after the first exchange and at the mate: board top, note box, footer, practice buttons 44, no page scroll,
//             and the practice board is the demo board's size (it does not jump). The progress text reads "move n", not
//             "n of 23", and the line-length strip is not drawn.
//
// CT_G84_UNIT=1 runs the node half alone (TC-LS-054, a second). CT_G84_GEOS=se picks sizes (keys of L.GEOS). CONTROLS: CT_APP trial bundles, one change each to chess.jsx; CT_SRC and CT_LESSONS for the node half.
// CONTROL-RECORD: 4b6f9ddf 2026-12-01 total=100 red=21 scope=trial:fcb228ea9ec7 how=#554 item 116 (Q28), THE TREE BEFORE THE CHANGE: TC-LS-055's board top 48 and foot 55 / 102 red at kunal761, se and 390 in all three moments (18); TC-LS-077 red at all three (3) and ALSO RED ON THE FIX (97/3, trial ec85a531474c) - one king reply the driver did not predict, on both trees, so not this change's; left for the lead
// CONTROL-RECORD: f36c94f8 2026-12-09 total=100 red=15 scope=trial:6c20eb607dd4 how=#555 B2, THE TREE BEFORE q1 (048f2296's chess.jsx, trial 6c20eb607dd4: q17's merged top row, the note box under the board at 48) on the q1 re-key: TC-LS-055 the board top (48, not 226.4 or 169) and the box (75, not 132.4) at kunal761, 390 and se; the fix green
// CONTROL-RECORD: ff9e2136 2026-12-10 total=100 red=6 scope=trial:974f78e0e8b9 how=#555 B2, THE TREE BEFORE the board-always-as-big-as-it-can-be change (e96a3dde's chess.jsx, the commit before 6a0b9ce6; Lesson N of M row still above the text box at 320x568) on the se re-key: TC-LS-055 se board top (169, not 144.1) and text box (75, not 94.1) red at all three moments; the head (trial 4fa2063595df) 100/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=103 red=9 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B4) TC-LS-055 (the practice buttons Hints, Try again, Flip board in that order) red at kunal761, se and 390 at practice move 1, after the first exchange and at the mate. Trial 35612533357e 103/0
// CONTROL-RECORD: 08bc79b5 2026-12-23 total=17 red=1 scope=env:CT_G84_UNIT=1 how=#557 LS17 B9, THE TREE BEFORE for the re-keyed line: CT_LESSONS=03f5f867's lessons.js, where the four other mates still play one fixed line - TC-LS-054's list of lessons whose king picks its own replies red (it finds Two Bishops Mate alone); this tree 17/0
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=57 red=18 scope=trial:d7c19fb434a7 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/two-bishops-mate-plays-from-the-exact-table-and-its-first-note-is-true-2026-12-23--three-sizes.json, break practice-plays-the-script-again: the run is not one where the king picks its own replies: 1.Bc4+ is refused as not the line, the note counts out of a total and the line-length strip is drawn - red: TC-LS-055; the real code (bundle e8b82e280412) 72 of 72 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=72 red=1 scope=trial:0336417030b9 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/two-bishops-mate-plays-from-the-exact-table-and-its-first-note-is-true-2026-12-23--three-sizes.json, break with-no-table-the-king-leaves-the-centre: a king with no table steps away from the centre instead of toward it, which is no defense - red: TC-LS-054; the real code (bundle e8b82e280412) 72 of 72 in the same run
// CONTROL-RECORD: c33d8904 2026-12-24 total=7 red=1 scope=env:CT_G84_UNIT=1 how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/two-bishops-mate-plays-from-the-exact-table-and-its-first-note-is-true-2026-12-23--three-sizes.json, break with-no-table-the-king-leaves-the-centre: a king with no table steps away from the centre instead of toward it, which is no defense - red: TC-LS-054; the code as it stands 7 of 7 in the same scope
'use strict';
const L=require('../lib');
const M=require('../drive/free-mate');
const D=M.D,E=M.E;
const NAME='Two Bishops Mate',EXACT=['King & Queen Mate','Two-Rook Checkmate','Two Bishops Mate','Rook & Knight Mate','Bishop & Knight Mate'];   // the lessons whose king picks its own replies, from an exact table: the four mates since LS17, Two Bishops Mate (from the engine until then) since LS24

// ── page helpers ──
const footer=(b)=>b.page.evaluate(()=>{const f=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='471')||document.querySelector('[data-ct="lesson-footer"][data-flow="1"]');   /* batch 18 LS14: at 700 tall and up the foot is in the column under the board */
  if(!f)return null;const r=f.getBoundingClientRect();return {top:+r.top.toFixed(1),h:+r.height.toFixed(1),bottom:+r.bottom.toFixed(1)};});
const note=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-note"]');if(!e)return null;const r=e.getBoundingClientRect();return {h:+r.height.toFixed(1),top:+r.top.toFixed(1)};});
const row=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('button')]
  .filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&/^(Flip board|Hints|Try again|More actions)$/.test(x.getAttribute('aria-label')||'');})
  .map(x=>{const r=x.getBoundingClientRect();return {a:x.getAttribute('aria-label'),h:+r.height.toFixed(1)};}));
const near=(a,c,tol)=>a!=null&&c!=null&&Math.abs(a-c)<(tol==null?0.6:tol);
// The pins the card names, read the same way at every moment they are asserted.
async function pins(b,geo,when,demoW){
  const m=await b.metrics(),n=await note(b),f=await footer(b),r=await row(b);
  const sw=await b.page.evaluate(()=>document.documentElement.scrollWidth);
  /* RE-PINNED [#554 item 116; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, Q28]: the board starts at
     48 under the 44 top row (Close and the name; the note box is under the moves line now), and the foot is the icon row, 55 tall, with the Lesson N
     of M row under it at 700 tall and more, 102. */
  /* RE-PINNED [#555 B2, his q1 final answer]: the top row, the Lesson row and the text box sit above the board, so the board starts under the box - 226.4 with the six-line box (132.4) at kunal761 and 390x844, 169 with the three-line box (75) at 320x568 (was 48, and the box 75 at every phone) */
  /* RE-PINNED [#555 B2, his rule of 9 Dec, 6a0b9ce6: the board is always as big as it can be]: under 700 tall the Lesson N of M row is the
     More sheet's first row, so at 320x568 the text box starts at 48 (was 92), grows to 94.1 (was 75) and the board, now the screen's 320 wide
     (was 310.9), starts at 144.1 (was 169). Measured on trial 4fa2063595df; the tree before (e96a3dde, trial 974f78e0e8b9) reads 169 and 75. */
  const _BT={kunal761:226.4,'390':226.4,se:144.1}[geo],_NH={kunal761:132.4,'390':132.4,se:94.1}[geo];
  L.say(!!m.board&&near(m.board.top,_BT,1)&&(demoW==null||near(m.board.w,demoW,0.6)),'TC-LS-055 '+geo+' '+when+': the board top is '+_BT+''+(demoW==null?'':' and the board is the demo board\'s '+demoW+' wide (no jump into practice)'),m.board);
  L.say(!!n&&near(n.h,_NH),'TC-LS-055 '+geo+' '+when+': the note box is '+_NH+' tall',n);
  const _fh=m.vh<700?55:102;   /* RE-PINNED batch 18 LS14 (his C2): at 700 tall and up the foot is 8, the icon row, 6 and the Lesson N of M row, in the column under the board (102); under 700 the bar, 55. */ /* WAS, RE-PINNED [#555, his q17]: the Lesson N of M row is the top row on every phone, so the foot is the icon row alone at every height (was innerHeight<700?55:102); measured on trial b49424381168 */
  L.say(!!f&&near(f.h,_fh),'TC-LS-055 '+geo+' '+when+': the footer is '+_fh+' tall',f);
  // At the mate "Try again" gives way to the finished-lesson button (as in every lesson), so three of the four remain.
  const want=/mate/.test(when)?['Hints','Flip board']:['Hints','Try again','Flip board']; // RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): back arrows left, the screen's own buttons, Flip, forward arrows right   // #550 re-keyed (formatting audit FMT-A-05, Kunal's pick 12 Nov): one ⋯ per screen - the row's More actions went into the bar's ⋯ sheet
  L.say(r.map(x=>x.a).join()===want.join()&&r.every(x=>near(x.h,44)),'TC-LS-055 '+geo+' '+when+': the practice buttons are '+want.join(', ')+' in that order (LY20: Flip last) and 44 tall - reads '+r.map(x=>x.a).join(', '),r);
  L.say(m.over.over<=0&&sw===m.vw,'TC-LS-055 '+geo+' '+when+': no page scroll (over '+m.over.over+', scrollWidth '+sw+' of '+m.vw+')');
}

L.run(async()=>{
  // ════════ TC-LS-054: what needs no table, no browser ════════
  const H=M.helpers(['freeHangs','freeSyncVerdict','freeFallbackReply']);
  L.say(!H.missing,'TC-LS-054 PRECONDITION chess.jsx declares freeHangs, freeSyncVerdict and freeFallbackReply'+(E.SOURCE_MD5?' (source '+E.SOURCE_MD5+')':''),H.missing||null);
  if(!H.missing){
    const start=E.fromFEN('8/8/4k3/8/3BK3/8/4B3/8 w - - 0 1');
    const after=(g,san)=>{const m=M.bySan(g,san);return m?E.makeMove(g,m):null;};
    const vSt=H.freeSyncVerdict(after(E.fromFEN('k7/8/1K6/8/8/8/8/2B1B3 w - - 0 1'),'Bf4')),vHang=H.freeSyncVerdict(after(start,'Bf6')),vOk=H.freeSyncVerdict(after(start,'Be5'));
    L.say(vSt.ok===false&&vSt.why==='stalemate','TC-LS-054 a stalemating move (Ka8, Kb6, Bc1 Be1: Bf4) is refused as stalemate',vSt);
    L.say(vHang.ok===false&&vHang.why==='hangs'&&vHang.sq==='f6'&&vHang.t==='b','TC-LS-054 Bf6 from the start, where the king takes it, is refused and names the bishop on f6',vHang);
    L.say(vOk.ok===true&&!vOk.mate,'TC-LS-054 the demo\'s move Be5 (defended by the king) passes the same check',vOk);
    // With no table the king's reply is its legal move nearest the centre: from 5k2/8/8/8/3BK3/8/4B3/8 b (Kf8, free to come
    // in) it must step to e7 (its legal moves are e8, g8, e7 and f7; e7 is the one nearest the centre).
    const gf=E.fromFEN('5k2/8/8/8/3BK3/8/4B3/8 b - - 0 1'),fb=H.freeFallbackReply(gf);
    L.say(!!fb&&M.sqs(fb).join('')==='f8e7','TC-LS-054 with no table the lone king steps toward the centre (Kf8 -> Ke7)',fb&&M.sqs(fb));
  }
  {const all=M.library(),own=all.filter(o=>o&&o.defender!=null).map(o=>o.name+'='+o.defender),want=EXACT.map(n=>n+'=exact');
   L.say(all.length>100,'TC-LS-054 PRECONDITION lessons.js loads ('+all.length+' lessons)');
   L.say(own.length===want.length&&want.every(n=>own.includes(n)),'TC-LS-054 the king picks its own replies, from an exact table, in '+EXACT.join(', ')+', and no other lesson changes format',own);}

  if(process.env.CT_G84_UNIT==='1'){L.note('CT_G84_UNIT=1: the node half only (TC-LS-054); no browser line was run');return;}
  // ════════ TC-LS-055: a flawless off-book run to mate, at THE LESSON THREE's three sizes ════════
  const SIZES=[[375,761],[320,568],[390,844]];
  const geos=SIZES.map(([w,h])=>Object.keys(L.GEOS).find(k=>L.GEOS[k].w===w&&L.GEOS[k].h===h&&(w!==375||!!L.GEOS[k].safe)));
  L.say(geos.every(Boolean),'TC-LS-055 PRECONDITION L.GEOS has the three sizes the card names (375x761 with insets, 320x568, 390x844)',geos);
  const S=M.lesson(NAME),A=M.app();let T=null;if(!A.missing){const it=A.mateTable('bb');let r;do{r=it.next();}while(!r.done);T=r.value;}
  const only=(process.env.CT_G84_GEOS||'').split(',').filter(Boolean);
  for(const geo of geos.filter(g=>g&&(!only.length||only.includes(g)))){let b=null;
    try{b=await L.launch(L.geoOpts({geo,name:'g84-free-'+geo}));await b.open();L.note(geo+': bundle stamp '+(await b.stamp()));
      // the driver steers by the app's own king, worked out in node (P.king); what it says about the lesson is gate 503's to judge
      const P=await M.practice(b,S);if(T)P.king=(ng,own)=>{const a=A.mateAnswer(T,ng,own);return a&&a.mv;};const demoW=P.demoRect&&P.demoRect.w;
      await pins(b,geo,'at practice move 1',demoW);
      /* LS5 (batch 17, B6): the lesson has stages, so the note opens on 'Stage 1 of 2 · Into the corner: ...' - a stage count, not a line length; it is taken off before the ' of N' test */
      const t0=P.opening,t0p=t0.replace(/Stage \d+ of \d+ · /,'');
      L.say(/· move 1\b/.test(t0p)&&!/ of \d/.test(t0p),'TC-LS-055 '+geo+': the progress text counts moves ("move 1") and not a fixed length ("1 of 12")',t0);
      L.say(!P.strip,'TC-LS-055 '+geo+': the line-length progress strip is not drawn in this lesson');
      P.onRow=async(r)=>{if(r.n===1)await pins(b,geo,'after the first exchange',demoW);if(r.mate){await pins(b,geo,'at the mate',demoW);if(geo===geos[0])await b.shot('g84-mate-'+geo);}};
      const R=await P.offTheBook({first:'Bc4+',slow:0,max:30}),r1=R.rows[0]||{},k=R.rows.filter(r=>r.kept&&!r.mate);
      L.say(r1.kept===true&&r1.replyLegal===true&&r1.boardOk===true&&r1.onBook===false,'TC-LS-055 '+geo+': the off-book first move Bc4+ is ACCEPTED (the scripted lesson refused it as "isn\'t the line"), the king answers with a legal move ('+(r1.reply||'none')+') and the board shows both',{note:r1.note});
      L.say(k.length>5&&k.every(r=>r.count===r.n+1),'TC-LS-055 '+geo+': after every one of the '+k.length+' kept moves the note counts the next one ("move 2" to "move '+(k.length+1)+'")',k.map(r=>r.n+':'+r.count).join(' '));
      L.say(R.mated&&R.rows.every(r=>r.kept)&&!!P.rows.length,'TC-LS-055 '+geo+': a game that left the book on move 1 still ends in checkmate, with no move refused ('+(R.mated?'mate at move '+R.rows.length:'no mate')+')',R.last);
      L.say(/No mistakes/.test(R.last||'')&&R.days===1,'TC-LS-055 '+geo+': the flawless run banks the day whatever its length (ct_learnprog: '+R.days+' day)',R.last);
    }catch(e){L.say(false,'TC-LS-055 '+geo+' could not run to its end: '+String(e&&e.message||e).slice(0,200));}finally{if(b)try{await b.close();}catch(e){}}}
},'84-lesson-free-defender');
