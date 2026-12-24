'use strict';
// gates/regress/316-lesson-note-takes-the-panel-slack.js - A LONG LESSON NOTE TAKES THE MOVES PANEL'S SLACK, AND THE BOARD DOES NOT MOVE. US-R147 / TC-R568a..c.
//
// WHY [#554 seat B4; jobs/a-lesson-note-taller-than-its-box-scrolls-in-a-three-line-window-aud-l13-2026-12-01, AUD-L13 (P3) of
// docs/app-audit-2026-11-11]: in a lesson demo the coaching note sat in a three-line window (57 of a 75 box) and a long one scrolled - Back-Rank
// Mate's at ply 1, King's Gambit's and King and Queen Mate's at the demo end. On an upright phone the board is as wide as the screen, so the
// moves panel under it (#372's flex absorber, Q28's layout) had empty slack under the note: measured on b1da3885, 126 at kunal761 and 35 at
// 320x568. The note now grows by whole lines into that slack and no further. The record's rule: give the note the band only if the board does
// not move; otherwise ask him. At 320x568 the slack is one line, so two of the three notes still scroll there (with their 'more' chip) -
// the rest of that is a question for him, not a board trim.
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 and 320x568, gates/drive/lesson.js states longnote, gambit-demo-end and
// endgame-demo-end, plus the same lesson at demo ply 0 (no note) as the board's reference. Elements are found by what they are: the board as
// the widest 8-column grid, the note box, the panel and the foot row by
// the hooks they carried before this build (lesson-note, moves-panel, lesson-icon-row), never by one this build adds.
//  TC-R568a the board's box (top, left, width) at every long note is the board's box at ply 0 of the same lesson - growing the note moves it not.
//  TC-R568b the note never runs past the panel it sits in, and the footer stays where it was at ply 0.
//  TC-R568c the note takes the slack: at kunal761 every one of the three notes is whole in its box (no scroll); at 320x568 the note is either
//           whole or has grown to within one line of the panel's bottom (no free line left under it).
// ON THE REAL TREE: 31 pass, 0 fail on trial 96af7bbac735 (chess.jsx 7fe2ad468dbf, commit 83214ad7), 2 Dec 2026 about 1:40am ET.
// CONTROL-RECORD: 83214ad7 2026-12-02 total=31 red=6 scope=trial:7293578284de how=#554 seat B4 AUD-L13: THE TREE BEFORE (b1da3885's chess.jsx, a28bed9cd4a4) - TC-R568c red for all three notes at kunal761 and 320x568 (134, 96 and 96 of text in a 57 window with 126 and 35 free under the note); TC-R568a and b green on both trees (the board and the foot did not move before either - the line that would catch a fix that costs the board)
// CONTROL-RECORD: f36c94f8 2026-12-09 total=31 red=8 scope=trial:6c20eb607dd4 how=#555 B2, THE TREE BEFORE q1 (048f2296's chess.jsx, trial 6c20eb607dd4: q17's merged top row, the note box under the board at 48) on the q1 re-key: TC-R568b (the note ends under the board, not above it) at all six readings and TC-R568c twice; the fix green
// SELECTOR-OPENED: lesson-icon-row reading=presence B6 batch 17: TC-R568b needs the foot row read through this hook (r0.foot, r1.foot) to compare its top
const L=require('../lib');const LS=require('../drive/lesson');
const ST=[['longnote',b=>LS.states.longnote(b)],['gambit-demo-end',b=>LS.states['gambit-demo-end'](b)],['endgame-demo-end',b=>LS.states['endgame-demo-end'](b)]];
const read=(b)=>b.page.evaluate(()=>{const R=e=>{const q=e.getBoundingClientRect();return {t:+q.top.toFixed(1),b:+q.bottom.toFixed(1),l:+q.left.toFixed(1),w:+q.width.toFixed(1)};};
  const brd=[...document.querySelectorAll('div')].filter(d=>(d.getAttribute('style')||'').indexOf('repeat(8')>=0&&d.getBoundingClientRect().width>0).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  // the note box, its scrolling text and the panel by the hooks they carried BEFORE this build (lesson-note since #554 item 116, moves-panel
  // since #372, lesson-icon-row for the foot) - none of them is added here, so the tree before can be measured by the same reading
  const box=document.querySelector('[data-ct="lesson-note"]'),inner=document.querySelector('[data-ct="lesson-bubble-txt"]')||(box&&box.firstElementChild) /* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: the note's text is the bubble's */,pn=document.querySelector('[data-ct="moves-panel"]');
  const ln=document.querySelector('[data-ct="lesson-moves-line"]');const fr=document.querySelector('[data-ct="lesson-icon-row"]');const foot=fr&&fr.getBoundingClientRect().height>0?R(fr):null;
  return {board:brd?R(brd):null,inner:inner?{sh:inner.scrollHeight,ch:inner.clientHeight,lh:parseFloat(getComputedStyle(inner).lineHeight)}:null,box:box?R(box):null,pn:pn?R(pn):null,line:ln?R(ln):null,foot,txt:inner?(inner.innerText||'').slice(0,60):null,fade:!!document.querySelector('[data-ct="lesson-bubble-fade"]')};});
L.run(async()=>{
  for(const gk of ['kunal761','se'])for(const [nm,go] of ST){const b=await L.launch(L.geoOpts({geo:gk,name:'g316-'+nm+'-'+gk}));await b.open();let ok=true,r0=null,r1=null;
    try{await go(b);await b.settle(800);r1=await read(b);
      // the reference: the same lesson's demo at ply 0 (no note yet)
      for(let k=0;k<40;k++){const back=b.page.locator('button[aria-label="Back a move"]:visible').first();if(!(await back.count()))break;const dis=await back.isDisabled().catch(()=>true);if(dis)break;await back.click();await b.settle(120);}
      await b.settle(600);r0=await read(b);}catch(e){ok=false;L.note(gk+' '+nm+': '+String(e).slice(0,140));}
    const at0=r0&&r0.inner&&/^Tap the round play button/.test(r0.txt||'');
    L.say(ok&&!!r1&&!!r1.inner&&!!r1.board&&!!r0&&!!r0.board&&at0,'TC-R568 '+gk+' '+nm+' PRECONDITION the long note is up ('+(r1&&r1.inner?r1.inner.sh+' of text':'none')+') and the same lesson was stepped back to ply 0 for the board\'s reference ('+(r0&&r0.txt)+')',{r1,r0});
    const same=!!r0&&!!r1&&!!r0.board&&!!r1.board&&Math.abs(r0.board.t-r1.board.t)<0.6&&Math.abs(r0.board.l-r1.board.l)<0.6&&Math.abs(r0.board.w-r1.board.w)<0.6;
    L.say(same,'TC-R568a '+gk+' '+nm+' the board is where it is at ply 0 ('+(r1&&r1.board?r1.board.w+' at '+r1.board.l+','+r1.board.t:'-')+' against '+(r0&&r0.board?r0.board.w+' at '+r0.board.l+','+r0.board.t:'-')+')',{now:r1&&r1.board,ply0:r0&&r0.board});
    /* RE-KEYED [#555 B2, his q1 final answer, run-answers build__1796689671409-q1-answer-final-tue-8-dec]: the text box is ABOVE the board now, six
       lines where the room allows (three at least), and the room it takes is the moves panel's slack under the moves line. So TC-R568b reads the
       box ending above the board (was: inside the panel under the board), and TC-R568c's 'no free line left' is the panel's room under the MOVES
       LINE (was: under the box): at 320x568 the box is at its three-line floor and the panel has under one line to give. */
    L.say(!!r1&&!!r1.box&&!!r1.board&&r1.box.b<=r1.board.t+0.5&&!!r0&&!!r0.foot&&!!r1.foot&&Math.abs(r0.foot.t-r1.foot.t)<0.6,'TC-R568b '+gk+' '+nm+' the note ends above the board ('+(r1&&r1.box?r1.box.b:'-')+', board at '+(r1&&r1.board?r1.board.t:'-')+') and the foot row is where it was at ply 0',{box:r1&&r1.box,pn:r1&&r1.pn,foot:[r0&&r0.foot,r1&&r1.foot]});
    const whole=!!r1&&!!r1.inner&&(r1.inner.sh<=r1.inner.ch+1||r1.fade===true);   /* RE-KEYED [batch 18 LS13]: in the bubble, which keeps the box's room and gives a row to its header, a note longer than the room scrolls with the bubble's fade - whole by scrolling, as Review's */const full=!!r1&&!!r1.line&&!!r1.pn&&!!r1.inner&&(r1.pn.b-r1.line.b)<r1.inner.lh;
    L.say(gk==='kunal761'?whole:(whole||full),'TC-R568c '+gk+' '+nm+' the note takes the panel\'s slack: '+(whole?'whole in its box':'still scrolling, '+(full?'with no free line left under it':'WITH A FREE LINE LEFT UNDER IT'))+' ('+(r1&&r1.inner?r1.inner.sh+' in '+r1.inner.ch:'-')+', '+(r1&&r1.line&&r1.pn?(r1.pn.b-r1.line.b).toFixed(1)+' under the moves line to the panel bottom':'-')+')',{inner:r1&&r1.inner});
    L.say(b.errs.length===0,'TC-R568 '+gk+' '+nm+' zero app errors',b.errs.slice(0,2));await b.close();}
});
