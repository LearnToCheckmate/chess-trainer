'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; the lesson's rows and Puzzles' rows use no engine number here.
// gates/regress/387-lesson-rows-under-the-board.js - UPRIGHT, A LESSON'S MOVES LINE IS ABOVE THE BOARD, AND ITS ICON ROW AND ITS PREVIOUS /
// LESSON N OF M / NEXT ROW SIT RIGHT UNDER THE BOARD AT PUZZLES' HEIGHTS; THE BOARD AT 226. TC-R557ls1..ls8.
//
// WHY [#557 LS14, batch 18 B4; jobs/upright-lesson-buttons-and-the-lesson-row-sit-right-under-the-board-with-the-moves-line-above-2026-12-20].
// His picture C2 'Lesson buttons upright, take 2' (Sat 19 Dec, 'C2: moves line above'): "Upright, the lesson's moves line moves above the board;
// its buttons and the Previous, Lesson N of M, Next row sit right under the board, in the same places as Puzzles'. Every board starts at 226."
// Before: the moves line under the board, the icon row in a bar fixed at the screen's foot (706 at his phone) under an empty gap, and the count
// row at the top under the title. Built at 700 tall and up (where the count row is drawn on the screen; under 700 it is the More sheet's first
// row, his rule of 9 Dec, and the lesson keeps its layout - TC-R557ls8 pins that it is unchanged there).
//
// HOW: Puzzles' training screen (gates/drive/puzzles.js train) and the lesson's states (gates/drive/lesson.js kg-demo-end - the King's Gambit
// of his picture -, kg-practice-m0, practice-complete) at the same geometry, one launch each. Lines prefixed with the geometry: kunal761
// (375x761), app (his phone from the Home Screen icon, real insets 51/31), 390 (390x844); se (320x568) for TC-R557ls8 only.
//  TC-R557ls1 PRECONDITION / DENOMINATOR: Puzzles' screen drew its board, pz-row and pz-count-row; the lesson state drew its board, the moves line,
//             the icon row and the count row.
//  TC-R557ls2 the moves line is ABOVE the board: its bottom at or above the board's top and within 6 of it, its top under the lesson's top row;
//             nothing of it under the board.
//  TC-R557ls3 the board at 226 (within 1), the screen's full width, and the same rectangle in the demo, in practice and at Complete!.
//  TC-R557ls4 the icon row sits 8 under the board (within 1) and at Puzzles' pz-row top (within 1); the count row 6 under the icon row and at
//             Puzzles' pz-count-row top (within 1); both rows end where Puzzles' end at the sides (left and right within 1).
//  TC-R557ls5 the count row reads 'Lesson N of M' and the small arrow (batch 18 B8) over the group, with the previous and next lesson buttons at its two ends (within 1),
//             each at least 44 x 44 [#557 lead: no longer at Puzzles' pz-prev/pz-next x, which PZ10 widened; LY21 asks him whether to match].
//  TC-R557ls6 the rows are not covered: every button of the icon row and the count row hit-tests to itself at its centre (no bar or sheet over
//             them), and all of both rows are on screen above the bottom inset.
//  TC-R557ls7 at Complete! the finish card covers exactly the two rows: its top on the icon row's top (within 1), its bottom at or under the count
//             row's bottom (within 1), and no square under it (its top at or under the board's bottom).
//  TC-R557ls8 (se) under 700 tall the lesson is as before: the moves line under the board, the icon row in the bar fixed at the foot, no count
//             row on the screen, and the board the screen's width.
//  and zero app errors.
// NOT COVERED: sideways (the rail is LS12's), the lesson's More sheet over the rows, every lesson phase beyond the three named, the gallery card,
// his look on his phone. The buttons' x inside the icon row are the lesson's own (7 in the demo, 5 in practice; Puzzles has 6).
// CONTROL-RECORD: a4a3a645 2026-12-21 total=76 red=30 scope=trial:33c52566ddd6 how=#557 LS14 B4, THE TREE BEFORE (85fb27eb's chess.jsx: the moves line under the board, the icon row in the bar fixed at the foot, the count row at the top): TC-R557ls2, ls4 and ls5 red in all three lesson states and ls7 at Complete!, at kunal761, app and 390 (30 red); the fix (trial 6cda7921e2ca) 76/0
// CONTROL-RECORD: 1924ebb1 2026-12-21 total=76 red=30 scope=trial:23e80a98eef9 how=#557 lead, TC-R557ls5 re-keyed to the count row's own ends after PZ10 widened Puzzles' row: on the bundle of 19610bb7 (before LS14, no lesson rows under the board) 46/30 with TC-R557ls5 red 9 times; on the merged LS12 head's trial 48c1113f91dc 76/0
// CONTROL-RECORD: 9101c013 2026-12-23 total=76 red=9 scope=trial:32bdcdfefcff how=batch 18 B8, LY21's audit gap 1 (the upright count box is a button with the small arrow that opens the lesson list), the re-key of TC-R557ls5 to the count's arrow: THE TREE BEFORE (b6eb08c4's chess.jsx) - TC-R557ls5 red in the demo, in practice and at Complete! at kunal761, app and 390 (the row reads 'Lesson 14 of 53 Gambits & Traps', no arrow), every other line green; 67/9
const L=require('../lib');const D=require('../drive/lesson');const P=require('../drive/puzzles');
const GEOS=(process.env.CT_G387_GEOS||'kunal761,app,390,se').split(',');
const LAUNCH=(geo,name)=>{const s={ct_pool:'3'};return geo==='app'?L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,s)}))):L.launch({geo,name,store:s});};
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return null;return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const vis=e=>!!e&&getComputedStyle(e).visibility!=='hidden';
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const q=k=>[...document.querySelectorAll('[data-ct="'+k+'"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;})||null;
  const hits=row=>row?[...row.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect();return r.width>1&&r.height>1;}).map(b=>{const r=b.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {lab:b.getAttribute('aria-label')||(b.innerText||'').trim().slice(0,20),ok:!!e&&b.contains(e),w:r1(r.width),h:r1(r.height)};}):[];
  const ir=q('lesson-icon-row'),cr=q('lesson-count-row'),ft=q('lesson-footer'),ml=q('lesson-moves-line'),fin=q('lesson-finish');
  const pr=document.createElement('div');pr.style.cssText='position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);visibility:hidden';document.body.appendChild(pr);const safeB=pr.getBoundingClientRect().height;pr.remove();   /* the bottom inset as the page's own env() reads it */
  return {vw:innerWidth,vh:innerHeight,board:R(g),top:R(q('lesson-top')),ml:vis(ml)?R(ml):null,ir:R(ir),cr:R(cr),irHits:hits(ir),crHits:hits(cr),
    ftFixed:!!ft&&getComputedStyle(ft).position==='fixed',
    prev:R(q('lesson-prev-lesson')),next:R(q('lesson-next-lesson')),count:((q('lesson-count')||{}).innerText||'').replace(/\s+/g,' ').trim(),
    fin:R(fin),pzRow:R(q('pz-row')),pzCount:R(q('pz-count-row')),pzPrev:R(q('pz-prev')),pzNext:R(q('pz-next')),safeB};};
const near=(a,b,t)=>a!=null&&b!=null&&Math.abs(a-b)<=t;
const same=(a,b)=>!!a&&!!b&&['l','t','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';
    if(geo==='se'){   // ── TC-R557ls8: under 700 tall, as before
      const b=await LAUNCH(geo,'g387-se');let m=null,err=null;
      try{await b.open();await D.states['kg-demo-end'](b);await b.settle(1200);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
      const ok=!!m&&!!m.board&&!!m.ml&&!!m.ir;
      L.say(ok,T+'kg-demo-end: TC-R557ls1 PRECONDITION the lesson\'s board, moves line and icon row'+(err?' ('+err+')':''),m&&{board:m.board,ml:m.ml,ir:m.ir});
      if(ok)L.say(m.ml.t>=m.board.b-0.5&&m.ftFixed&&!m.cr&&Math.abs(m.board.w-m.vw)<=0.5,T+'kg-demo-end: TC-R557ls8 under 700 tall as before: the moves line ('+m.ml.t+') under the board ('+m.board.b+'), the icon row in the fixed foot bar ('+m.ftFixed+'), no count row on the screen ('+!m.cr+'), the board '+m.board.w+' of '+m.vw,{board:m.board,ml:m.ml,ftFixed:m.ftFixed,cr:m.cr});
      L.say(b.errs.length===0,T+'TC-R557ls zero app errors',b.errs.slice(0,3));await b.close();continue;}
    // ── Puzzles at this geometry: the heights to line up with
    let pz=null;{const b=await LAUNCH(geo,'g387-'+geo+'-pz');let err=null;
      try{await b.open();await P.states['train'](b);await b.settle(900);pz=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
      L.say(!!pz&&!!pz.board&&!!pz.pzRow&&!!pz.pzCount&&!!pz.pzPrev&&!!pz.pzNext,T+'puzzles: TC-R557ls1 PRECONDITION Puzzles\' board, pz-row ('+(pz&&pz.pzRow&&pz.pzRow.t)+') and pz-count-row ('+(pz&&pz.pzCount&&pz.pzCount.t)+')'+(err?' ('+err+')':''),pz&&{board:pz.board,row:pz.pzRow,count:pz.pzCount});
      L.say(b.errs.length===0,T+'puzzles: TC-R557ls zero app errors',b.errs.slice(0,3));await b.close();}
    const boards={};
    for(const st of ['kg-demo-end','kg-practice-m0','practice-complete']){const b=await LAUNCH(geo,'g387-'+geo+'-'+st);let m=null,err=null;
      try{await b.open();await D.states[st](b);await b.settle(1200);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
      const S=T+st+': ';const ok=!!m&&!!m.board&&!!m.ml&&!!m.ir&&!!m.cr&&m.irHits.length>0&&m.crHits.length>0;
      L.say(ok,S+'TC-R557ls1 PRECONDITION the lesson\'s board, its moves line, icon row ('+(m&&m.irHits.length)+' buttons) and count row ('+(m&&m.crHits.length)+' buttons)'+(err?' ('+err+')':''),m&&{board:m.board,ml:m.ml,ir:m.ir,cr:m.cr});
      if(ok){boards[st]=m.board;
        L.say(m.ml.b<=m.board.t+0.5&&m.board.t-m.ml.b<=6&&!!m.top&&m.ml.t>=m.top.b-0.5,S+'TC-R557ls2 the moves line '+m.ml.t+'-'+m.ml.b+' is above the board ('+m.board.t+', '+r(m.board.t-m.ml.b)+' between) and under the top row ('+(m.top&&m.top.b)+')',{ml:m.ml,board:m.board,top:m.top});
        L.say(near(m.board.t,226,1)&&Math.abs(m.board.w-m.vw)<=0.5,S+'TC-R557ls3 the board at '+m.board.t+' (226 within 1), '+m.board.w+' of '+m.vw+' wide',m.board);
        if(pz&&pz.pzRow&&pz.pzCount){
          const a=near(m.ir.t,m.board.b+8,1),bq=near(m.ir.t,pz.pzRow.t,1),c=near(m.cr.t,m.ir.b+6,1),d=near(m.cr.t,pz.pzCount.t,1),e=near(m.ir.l,pz.pzRow.l,1)&&near(m.ir.r,pz.pzRow.r,1)&&near(m.cr.l,pz.pzCount.l,1)&&near(m.cr.r,pz.pzCount.r,1);
          L.say(a&&bq&&c&&d&&e,S+'TC-R557ls4 the icon row at '+m.ir.t+' ('+r(m.ir.t-m.board.b)+' under the board; Puzzles\' row '+pz.pzRow.t+'), the count row at '+m.cr.t+' ('+r(m.cr.t-m.ir.b)+' under it; Puzzles\' '+pz.pzCount.t+'), sides '+m.ir.l+'-'+m.ir.r+' / '+m.cr.l+'-'+m.cr.r+' against '+pz.pzRow.l+'-'+pz.pzRow.r+' / '+pz.pzCount.l+'-'+pz.pzCount.r,{ir:m.ir,cr:m.cr,pzRow:pz.pzRow,pzCount:pz.pzCount,a,b:bq,c,d,e});
          const ends=!!m.prev&&!!m.next&&near(m.prev.l,m.cr.l,1)&&near(m.next.r,m.cr.r,1)&&m.prev.r<=m.next.l&&m.prev.w>=43.5&&m.prev.h>=43.5&&m.next.w>=43.5&&m.next.h>=43.5;   /* #557 lead, after PZ10 (0f9ba4d7) made Puzzles' row three wider boxes: the buttons are held at the count row's own two ends, not at Puzzles' pz-prev/pz-next x - whether the lesson row takes Puzzles' new shape is LY21's question to him (the job's desk field); the rows' heights and sides still match Puzzles in TC-R557ls4 */
          L.say(/^Lesson \d+ of \d+\u25be \S/.test(m.count) /* RE-KEYED batch 18 #557 B8 (LY21's gap, the app audit of 23 Dec 2026; his picture C2 draws the arrow): the count is a button that opens the lesson list and carries the small arrow; WAS 'Lesson N of M' with no arrow */&&ends,S+'TC-R557ls5 the count row reads "'+m.count+'", previous '+(m.prev&&(m.prev.l+'-'+m.prev.r))+' and next '+(m.next&&(m.next.l+'-'+m.next.r))+' at the count row\'s ends '+m.cr.l+' and '+m.cr.r,{prev:m.prev,next:m.next,pzPrev:pz.pzPrev,pzNext:pz.pzNext});}
        if(st!=='practice-complete'){const bad=[...m.irHits,...m.crHits].filter(h=>!h.ok).map(h=>h.lab);
          L.say(bad.length===0&&m.cr.b<=m.vh-m.safeB+0.5&&m.ir.t>=0,S+'TC-R557ls6 every button of the two rows hit-tests to itself ('+(bad.length?('not: '+bad.join(', ')):'all '+(m.irHits.length+m.crHits.length))+'), and the rows end at '+m.cr.b+' on a '+m.vh+' screen',{bad,cr:m.cr,vh:m.vh});}
        else{L.say(!!m.fin&&near(m.fin.t,m.ir.t,1)&&m.fin.b>=m.cr.b-1&&m.fin.t>=m.board.b-0.5,T+st+': TC-R557ls7 the finish card '+(m.fin&&(m.fin.t+'-'+m.fin.b))+' covers the icon row ('+m.ir.t+') and the count row (to '+m.cr.b+'), under the board ('+m.board.b+')',{fin:m.fin,ir:m.ir,cr:m.cr,board:m.board});}}
      L.say(b.errs.length===0,S+'TC-R557ls zero app errors',b.errs.slice(0,3));await b.close();}
    const bs=Object.values(boards);
    L.say(bs.length===3&&bs.every(x=>same(x,bs[0])),T+'TC-R557ls3 the board\'s rectangle is the same in the demo, in practice and at Complete! ('+bs.map(x=>x.t+'/'+x.w).join(', ')+')',boards);
  }
});
function r(v){return Math.round(v*10)/10;}
