'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/409-upright-lesson-board-whole-from-600-tall.js - AN UPRIGHT LESSON'S BOARD IS WHOLE AT EVERY HEIGHT: C2 (THE MOVES LINE ABOVE
// THE BOARD, THE ICON ROW AND THE LESSON ROW UNDER IT AT PUZZLES' HEIGHTS) WHERE THE BOARD FITS WHOLE, TODAY'S LAYOUT WHERE IT DOES NOT. TC-LS14a..i.
//
// WHY [batch 18 #557 B4; jobs/upright-lesson-buttons-and-the-lesson-row-sit-right-under-the-board-with-the-moves-line-above-2026-12-20, the part
// LY21 left]: his picture C2 ('the moves line above; its buttons and the Previous, Lesson N of M, Next row right under the board, in the same places
// as Puzzles''); his Desk 244 B ('568-tall phones keep today's layout, the Lesson row in More, the board full width; the change applies from about
// 600 tall up'); his Desk 230 A ('the text box gives the room and scrolls'); and his standing rule (Desk 244) that the board always has to be full
// size. LY21 (gate 406) took C2 at every height from 600, and between 600 and about 660 that left the board short - MEASURED on 5a9859a1's bundle
// a298cc24cc66: 324 of 375 at 375x600, 337.2 at 375x620, 358.4 at 375x640, 324 of 380 at 390x600, 381 of 390 at 390x650 (all whole on the bundle
// before LY21, 999f1f085984) - and its rows 1.2 to 1.7 above Puzzles' from 600 to 699 tall (gate 387's TC-R557ls4 red at w375h667 and w375h640).
// The fix (chess.jsx lessonC2Fits): C2 where the board, LESSON_C2_H0 (194) and a note room of at least NOTE_ROOM_MIN (62) fit; the room gives the
// board what it lacks down to 62; elsewhere today's layout. So C2 from 600 at 320 wide, from 631 at 375, from 646 at 390.
//
// HOW: per geometry, Puzzles' training screen (gates/drive/puzzles.js train) and three lesson states (gates/drive/lesson.js kg-demo-end,
// kg-practice-m0, practice-complete), one launch each. Lines are prefixed with the geometry key. C2 geometries: kunal761, 390 (390x844),
// w375h667, w375h640, w375h631, w390h650, w320h600; today's-layout geometries: w375h600, se (320x568).
//  TC-LS14a PRECONDITION / DENOMINATOR: Puzzles drew its board, pz-row and pz-count-row; the lesson state drew its board, moves line (not at Complete! in today's
//           layout, where the finish card hides it) and icon row.
//  TC-LS14b THE BOARD IS WHOLE: the lesson's board is the screen's width (within 0.5) in every state, and #root holds its content.
//  TC-LS14c the board's rectangle is the same in the demo, in practice and at Complete!.
//  TC-LS14d (C2) the moves line is above the board (its foot at or above the board's top, within 6) and under the top row.
//  TC-LS14e (C2) the icon row 8 under the board and the count row 6 under it (within 1), both at Puzzles' pz-row / pz-count-row tops and sides
//           (within 1), and the count row reads 'Lesson N of M'.
//  TC-LS14f (C2) the note's room keeps at least 61.5 (NOTE_ROOM_MIN less half a pixel) and the open bubble stays inside it: its top at or under
//           the top row's foot (it never covers back or the menu), its foot at or above the moves line's top.
//  TC-LS14i (C2) the note's room holds every whole line that fits: it has its six lines, or the empty gap between the top row and it is under a line (the
//           line height and the 2 margin and up to 2 the fit keeps) [added batch 18 #557 B8, after gate 335 read 3 lines for 4 at 375x679: the spacer took the
//           slack to the half pixel and the next pass took a line back, at every height from 664 to 711 at 375 wide, swept a pixel at a time].
//  TC-LS14g (C2, Complete!) the finish card covers exactly the two rows: its top on the icon row's top (within 1), its foot at or under the count
//           row's foot (within 1) and on screen, its top at or under the board's foot.
//  TC-LS14h (today's layout) the moves line under the board (at Complete! hidden under the finish card), no count row on the screen (it is
//           the More sheet's).
//  and zero app errors.
// NOT COVERED: sideways; the Home Screen app between 600 and 699 tall (it has no such geometry; kunal761 with its insets is C2 and is gate 387's
// 'app' line); the More sheet over the rows; every lesson phase beyond the three; the gallery card; his look on his phone.
// CONTROL-RECORD: b2b2b2f0 2026-12-23 total=175 red=27 scope=trial:a298cc24cc66 how=batch 18 B4, THE TREE BEFORE (5a9859a1's chess.jsx, LY21 merged: C2 at every height from 600): TC-LS14b red at w375h640, w375h631, w390h650 and w375h600 in all three states (board 358.4, 352.5, 381 and 324 wide), TC-LS14e red at those and w375h667 (rows 1.3 to 14 off Puzzles'), TC-LS14h red at w375h600 (C2 there); the fix (trial 0e10bc0d6117, b36d59a1's chess.jsx) 175/0
// CONTROL-RECORD: 9101c013 2026-12-23 total=24 red=2 scope=env:CT_G409_GEOS=w375h667,trial:edf09b74e178 how=batch 18 B8, TC-LS14i, THE TREE BEFORE THE FIX (8b4d97b7's chess.jsx, run on the working copy 9101c013 commits): TC-LS14i red at 375x667 in both states it reads - the note's room holds 3 lines with 26.5 empty above it - and every other line green, which is why this gate had not seen it; 22/2. The fix 24/0 there (4 lines, 7.5 above)
const L=require('../lib');const D=require('../drive/lesson');const P=require('../drive/puzzles');
const C2=['kunal761','390','w375h667','w375h640','w375h631','w390h650','w320h600'],OLD=['w375h600','se'];
const GEOS=(process.env.CT_G409_GEOS||C2.concat(OLD).join(',')).split(',').filter(Boolean);
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return null;return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const vis=e=>!!e&&getComputedStyle(e).visibility!=='hidden';
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const q=k=>[...document.querySelectorAll('[data-ct="'+k+'"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;})||null;
  const ml=q('lesson-moves-line'),root=document.getElementById('root');
  return {vw:innerWidth,vh:innerHeight,root:[root.scrollHeight,root.clientHeight],board:R(g),top:R(q('lesson-top')),ml:vis(ml)?R(ml):null,ir:R(q('lesson-icon-row')),cr:R(q('lesson-count-row')),
    count:((q('lesson-count')||{}).innerText||'').replace(/\s+/g,' ').trim(),note:R(q('lesson-note')),bub:R(q('lesson-bubble')),fin:R(q('lesson-finish')),noteLh:(()=>{const e=q('lesson-note');return e?parseFloat(getComputedStyle(e).lineHeight)||null:null;})(),
    pzRow:R(q('pz-row')),pzCount:R(q('pz-count-row'))};};
const near=(a,b,t)=>a!=null&&b!=null&&Math.abs(a-b)<=t;
const same=(a,b)=>!!a&&!!b&&['l','t','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);
const r=v=>Math.round(v*10)/10;
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';const isC2=C2.includes(geo);
    let pz=null;
    if(isC2){const b=await L.launch({geo,name:'g409-'+geo+'-pz',store:{ct_pool:'3'}});let err=null;
      try{await b.open();await P.states['train'](b);await b.settle(900);pz=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
      L.say(!!pz&&!!pz.board&&!!pz.pzRow&&!!pz.pzCount,T+'puzzles: TC-LS14a PRECONDITION Puzzles\' board ('+(pz&&pz.board&&pz.board.t)+'), pz-row ('+(pz&&pz.pzRow&&pz.pzRow.t)+') and pz-count-row ('+(pz&&pz.pzCount&&pz.pzCount.t)+')'+(err?' ('+err+')':''),pz);
      L.say(b.errs.length===0,T+'puzzles: TC-LS14 zero app errors',b.errs.slice(0,3));await b.close();}
    const boards={};
    for(const st of ['kg-demo-end','kg-practice-m0','practice-complete']){const S=T+st+': ';
      const b=await L.launch({geo,name:'g409-'+geo+'-'+st,store:{ct_pool:'3'}});let m=null,err=null;
      try{await b.open();await D.states[st](b);await b.settle(1200);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
      const endOld=!isC2&&st==='practice-complete';   /* today's layout hides the moves line under the finish card at Complete! (chess.jsx, the lesson-finish placement) */
      const ok=!!m&&!!m.board&&(!!m.ml||endOld)&&!!m.ir;
      L.say(ok,S+'TC-LS14a PRECONDITION the lesson\'s board ('+(m&&m.board&&(m.board.t+' / '+m.board.w))+'), moves line and icon row, '+(m&&(m.vw+'x'+m.vh))+(err?' ('+err+')':''),m&&{board:m.board,ml:m.ml,ir:m.ir});
      if(ok){boards[st]=m.board;
        L.say(Math.abs(m.board.w-m.vw)<=0.5&&m.root[0]<=m.root[1],S+'TC-LS14b the board is whole: '+m.board.w+' of '+m.vw+' wide, #root '+m.root[0]+' of '+m.root[1],{board:m.board,root:m.root});
        if(isC2){
          L.say(!!m.top&&m.ml.b<=m.board.t+0.5&&m.board.t-m.ml.b<=6&&m.ml.t>=m.top.b-0.5,S+'TC-LS14d the moves line '+m.ml.t+'-'+m.ml.b+' above the board ('+m.board.t+') and under the top row ('+(m.top&&m.top.b)+')',{ml:m.ml,board:m.board,top:m.top});
          const ir=m.ir,cr=m.cr,pr=pz&&pz.pzRow,pc=pz&&pz.pzCount;
          const e=!!cr&&!!pr&&!!pc&&near(ir.t,m.board.b+8,1)&&near(cr.t,ir.b+6,1)&&near(ir.t,pr.t,1)&&near(cr.t,pc.t,1)&&near(ir.l,pr.l,1)&&near(ir.r,pr.r,1)&&near(cr.l,pc.l,1)&&near(cr.r,pc.r,1)&&/^Lesson \d+ of \d+/.test(m.count);
          L.say(e,S+'TC-LS14e the icon row at '+ir.t+' ('+r(ir.t-m.board.b)+' under the board; Puzzles\' '+(pr&&pr.t)+'), the count row at '+(cr&&cr.t)+' (Puzzles\' '+(pc&&pc.t)+') reading "'+m.count+'", sides '+ir.l+'-'+ir.r+' / '+(cr&&(cr.l+'-'+cr.r))+' against '+(pr&&(pr.l+'-'+pr.r))+' / '+(pc&&(pc.l+'-'+pc.r)),{ir,cr,pr,pc,count:m.count});
          if(st!=='practice-complete'){const n=m.note,u=m.bub;
            L.say(!!n&&n.h>=61.5&&!!u&&!!m.top&&u.t>=m.top.b-0.5&&u.b<=m.ml.t+0.5,S+'TC-LS14f the note room '+(n&&(n.t+'-'+n.b+', '+n.h+' tall'))+' and its bubble '+(u&&(u.t+'-'+u.b))+' between the top row ('+(m.top&&m.top.b)+') and the moves line ('+m.ml.t+')',{note:n,bub:u,top:m.top,ml:m.ml});
            const lh=m.noteLh,gap=n&&m.top?r(n.t-m.top.b):null,lines=n&&lh?Math.round((n.h-17.58)/lh*10)/10:null;   /* 17.58: the room's padding and border, 75 less three lines */
            L.say(gap!=null&&lines!=null&&(lines>=5.9||gap<=lh+4),S+'TC-LS14i the note room holds every whole line that fits: '+lines+' lines, with '+gap+' empty above it (a line is '+lh+')',{gap,lines,lh,note:n,top:m.top});}
          else{const f=m.fin;
            L.say(!!f&&!!cr&&near(f.t,ir.t,1)&&f.b>=cr.b-1&&f.b<=m.vh+0.5&&f.t>=m.board.b-0.5,S+'TC-LS14g the finish card '+(f&&(f.t+'-'+f.b))+' covers the icon row ('+ir.t+') and the count row (to '+(cr&&cr.b)+'), under the board ('+m.board.b+'), on a '+m.vh+' screen',{fin:f,ir,cr,board:m.board});}
        }else{
          L.say((endOld?!m.ml:m.ml.t>=m.board.b-0.5)&&!m.cr,S+'TC-LS14h today\'s layout: the moves line ('+(m.ml?m.ml.t:'hidden under the finish card')+') under the board ('+m.board.b+'), no count row on the screen ('+!m.cr+')',{ml:m.ml,board:m.board,cr:m.cr});}
      }
      L.say(b.errs.length===0,S+'TC-LS14 zero app errors',b.errs.slice(0,3));await b.close();}
    const bs=Object.values(boards);
    L.say(bs.length===3&&bs.every(x=>same(x,bs[0])),T+'TC-LS14c the board\'s rectangle is the same in the demo, in practice and at Complete! ('+bs.map(x=>x.t+'/'+x.w).join(', ')+')',boards);
  }
},'409-upright-lesson-board-whole-from-600-tall');
