'use strict';
// gates/regress/255-lesson-note-more-tap.js - THE LESSON NOTE'S "more" CHIP TAKES A TAP OVER A WHOLE 44 SQUARE, AND OPENS THE NOTE.
// US-R259 / TC-R470a..c.
//
// WHY [#554 B2, jobs/the-lesson-complete-more-control-is-a-62x22-tap-target-2026-11-27, the #553 auditor]: the chip that says the note has
// more is drawn 62.8 x 21.8 at 375x761 (a span, data-ct lesson-note-more), under the 44 minimum. MEASURED before building (trial 96c417628f2c,
// the tree #554 started from): the span has pointer-events:none, so a tap on it lands on the note box under it, whose onClick opens the sheet -
// the tap target is the 75-tall note box, already wide and tall enough. What was NOT true is that the 44 square AROUND the chip is inside it:
// the chip sat 6 from the box's bottom edge (its centre 17.6 above it), so a finger 22 below the chip's centre was 4 past the box, on the moves
// panel. The fix moves the chip up 5 (bottom 6 -> 11); nothing else moves (it is absolutely positioned).
// WHAT IT READS: the bundle under test (CT_APP), Italian Game practice at move 1 with Hints on (more chip up) and the finished line (the
// "Complete!" note), at kunal761 (375x761), short375 (375x568) and se (320x568); CT_G255_GEOS overrides, comma list.
//  TC-R470a PRECONDITION the more chip is on screen, at its drawn size (the span's own rect is reported, it is 62.8 x 21.8).
//  TC-R470b the 44 square centred on the chip lies inside the note box, AND a hit test at its centre and all four corners finds an element
//           inside the note box that takes pointer events (the box itself or its text) - not the moves panel or the board.
//  TC-R470c a real tap on the bottom edge of that 44 square (22 below the chip's centre, the worst case) opens the full-note sheet, and the
//           board is where it was before the tap (top and width).
// CONTROL-RECORD: 68ee05b0 2026-12-01 total=37 red=18 scope=trial:96c417628f2c how=#554 B2, the tree before the fix (the more chip at bottom:6, its 44 square 4 past the note box) - TC-R470b square-inside and hit-test, and TC-R470c the tap on its bottom edge, red at all three geometries in both states; on the fix a2eb18e3d20f 37/0
const L=require('../lib');const D=require('../drive/lesson');
const GEOS=(process.env.CT_G255_GEOS||'kunal761,short375,se').split(',').filter(Boolean);
const STATES=[['practice-m0 hints on',async b=>{await D.states['practice-m0'](b);await b.settle(600);await D.tapBtn(b,/^Hints$/,400);await b.settle(600);}],
              ['practice-complete',async b=>{await D.states['practice-complete'](b);await b.settle(700);}]];
L.run(async()=>{
  for(const geo of GEOS){
    for(const [sname,enter] of STATES){
      const tag=geo+' '+sname;
      const b=await L.launch(L.geoOpts({geo,name:'g255-'+geo+'-'+sname.split(' ')[0],store:{}}));await b.open();let ok=true;
      try{await enter(b);}catch(e){ok=false;L.say(false,tag+': TC-R470a the state was reached',String(e).slice(0,160));}
      if(ok){
        /* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: the note is the bubble; its 'more' is the folded line's, so the bubble is folded first and the chip and the box are the line's */
        try{await b.page.click('[data-ct="lesson-bubble-close"]');await b.settle(400);}catch(e){}
        const read=()=>b.page.evaluate(()=>{const c=document.querySelector('[data-ct="lesson-note-line-more"]');const n=document.querySelector('[data-ct="lesson-note-line"]');
          if(!c||!n)return {chip:null};const q=c.getBoundingClientRect(),nr=n.getBoundingClientRect();const cx=q.x+q.width/2,cy=q.y+q.height/2;
          const pts={centre:[cx,cy],tl:[cx-22,cy-21.5],tr:[cx+22,cy-21.5],bl:[cx-22,cy+21.5],br:[cx+22,cy+21.5]};   /* LS13: the folded line is exactly 44, so the square's top and bottom corners are read half a point inside its edges */const hits={};
          for(const k of Object.keys(pts)){const h=document.elementFromPoint(pts[k][0],pts[k][1]);hits[k]=!!h&&n.contains(h)&&getComputedStyle(h).pointerEvents!=='none';}
          return {chip:[+q.width.toFixed(1),+q.height.toFixed(1)],cx,cy,box:[+(cy-22).toFixed(1),+(cy+22).toFixed(1),+(cx-22).toFixed(1),+(cx+22).toFixed(1)],
            note:[+nr.top.toFixed(1),+nr.bottom.toFixed(1),+nr.left.toFixed(1),+nr.right.toFixed(1)],hits,
            inside:cy-22>=nr.top-0.5&&cy+22<=nr.bottom+0.5&&cx-22>=nr.left-0.5&&cx+22<=nr.right+0.5};});
        const s=await read();const bd0=await b.board();
        L.say(!!s.chip&&s.chip[0]>40&&s.chip[1]>10,tag+': TC-R470a PRECONDITION the more chip is up, drawn '+(s.chip?s.chip.join(' x '):'absent'),s);
        if(s.chip){
          L.say(s.inside,tag+': TC-R470b the 44 square round the chip (y '+s.box[0]+'-'+s.box[1]+', x '+s.box[2]+'-'+s.box[3]+') is inside the note box (y '+s.note[0]+'-'+s.note[1]+', x '+s.note[2]+'-'+s.note[3]+')',s);
          L.say(Object.values(s.hits).every(Boolean),tag+': TC-R470b a hit test at the centre and the four corners of that square finds the note box or its text, which take the tap',s.hits);
          await b.page.mouse.click(s.cx,s.cy+21);await b.settle(500);
          const open=await b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-bubble"]'));   /* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: the tap opens the note's bubble again */
          L.say(open,tag+': TC-R470c a tap 21 below the chip\'s centre (the edge of the 44 square) opens the full note');
          await b.settle(400);
          const bd=await b.board();
          L.say(!!bd0&&!!bd&&Math.abs(bd0.y-bd.y)<0.5&&Math.abs(bd0.w-bd.w)<0.5,tag+': TC-R470c the board is where it was (top '+(bd&&bd.y)+' against '+(bd0&&bd0.y)+', width '+(bd&&bd.w)+')',{bd0,bd});
        }
      }
      L.say(b.errs.length===0,tag+': TC-R470 zero app errors',b.errs.slice(0,3));
      await b.close();
    }
  }
});
