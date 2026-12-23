'use strict';
// gates/regress/205-puzzle-board-at-larger-text.js - THE PUZZLE BOARD STAYS ON SCREEN, ABOVE THE TAB BAR AND STILL AT LARGER TEXT.
// US-R215 / TC-R318..R319. Job: jobs/the-suite-varies-seven-geometries-and-exactly-one-font-so-no-gate-covers-a-larger-accessibility-font-2026-10-06
// (owning lane test-authoring, "cannot" twice for want of a faithful larger-text input). THE SMALLEST REAL SLICE, and what it does not do:
//   * THE INPUT is gates/drive/textscale.js: every element that owns text has its font-size and px line-height multiplied by S from the first paint and
//     after every re-render. It is NOT a root font-size or a page zoom (the app sizes text in px, so those would leave the glyphs alone), and it is not
//     iOS Larger Text: fixed px boxes keep their heights as on a phone, but the platform's own layout is not reproduced. It is the closest honest
//     headless input, and the gate prints that it moved the quantity before it reads anything under it (precondition TC-R318).
//   * THE SCREEN is the one the job measured, the Puzzles trainer on a fresh store ("Start training"), whose board size comes from the text above and
//     below it (pzStackH feeds SQ's puzzle heightCap). Three geometries (320x568, 375x667, kunal761), three text scales (1, 1.6, 2.4).
//   * THE INVARIANTS are the job's theTESTCASE, relative and not absolute pixels: (a) the board's right edge is inside the viewport, (b) its bottom is
//     above the tab bar (the board is never trimmed under the bar), (c) its width is the same across two settles, (d) #root has nothing to scroll: the
//     fit loop trims the board until the column fits (measured: with the loop skipped for puzzles #root is 596 tall in a 568 box at 320x568 x2.4). Not covered: the other screens, the
//     other four of the drill seven, and the job's (c) "width >= gate 48's control-row budget" (gate 48's budget is not exported). All left on the job.
// CONTROL: the fit loop skipped for the puzzle screens, or never reading any overflow - (d) red at 320x568 x2.4 (the other two geometries still fit by
// the loop's own floor, so they are not asked to go red). Two breaks that LOOKED like controls were BLIND and are not shipped: leaving pzStackH unmeasured and
// dropping it from the height cap (the board is trimmed by the fit loop, not by that cap, at these sizes - measured).
// CONTROL-RECORD: bf564d17 2026-11-24 total=61 red=1 scope=trial:5f5224a6ee40 how=#553 batch 14, the fit loop skipped for the puzzle screens (_fitScreen without the puzzle term): TC-R319d red at se x2.4 (#root 596 in a 568 box), every other line green; the real tree's trial 86d17430d02c reads 61/0
// CONTROL-RECORD: bf564d17 2026-11-24 total=61 red=1 scope=trial:0b4b9d1efa9d how=#553 batch 14, the fit loop running but reading zero overflow every pass (const over=0): TC-R319d red at se x2.4, every other line green; the real tree's trial 86d17430d02c reads 61/0
// CONTROL-RECORD: f4cfdbf8 2026-12-03 total=61 red=1 scope=trial:e41690824d3a how=#554 seat B4 f3: head f4cfdbf8 (tier wraps to 2 lines) - TC-R319d se text x2.4 red, #root 575 of 568; 61/0 on fix3 (df1f251cdd46)
// CONTROL-RECORD: 50120c13 2026-12-10 total=61 red=1 scope=trial:99ee87463d46 how=(run at 9ce7d8bc) #555 B1 job 118, the re-keyed TC-R318 precondition, on b650ec4f's chess.jsx with the room above the board made rigid (pz-above-board flex 0 0 and minHeight, so the text does not give it way), pzStackH dropped from the SQ height cap and the fit loop reading zero overflow (const over=0 x3): the board no longer gives way to the text anywhere and TC-R319d goes red at se x2.4 (#root 615 of 568), every other line green; the real tree's trial 5140f5ea78c6 reads 61/0 (it read 57/4 before the re-key). The precondition itself stayed green in that trial (the board's top still moved 47px at se x2.4 as the column grew): the break reddens the invariant, not the precondition - NOT shown: the precondition going red, which needs a layout where neither the board nor the room above it moves with the text
// CONTROL-RECORD: 4c6f2eca 2026-12-22 total=61 red=1 scope=trial:3b10cb70e7ba how=#557 batch 18 B6, the re-keyed TC-R318 fold term, on cba7d045's chess.jsx with the top row and the count row keyed to vp.h<700 instead of pzShort (2 lines: the fold still happens, but the title stays and the count stays under the board): TC-R318 PRECONDITION kunal761 text x1.6 red (the room above the board grows 53 -> 84, the board's top moves 0, the count stays at 659 under it - a room that merely grows reads false), every other line green; the real tree's trial 7bfb70a0e256 reads 61/0 (60/1 before the re-key). THIS is the first record showing the precondition itself going red. Two breaks that LOOKED like controls were BLIND at this tree and are not records: the fold switched off (pzShort=!wide&&vp.h<700, trial b6bd9029ed5d) reads 61/0 - the tall layout then fits at x1.6 and at x2.4 the board shrinks to 264 wide, which no line here asserts (the job's (c), still open); and the fit loop reading zero overflow (_fitOver returns 0, trial 6e5d1af92aed) reads 61/0, so the #553 records above no longer reproduce on this tree
// SELECTOR-OPENED: pz-above-board reading=alternative B6 batch 17: one term of the precondition's OR (moved); on absence the slot reads 0 and the other terms must hold
const L=require('../lib');
const TS=require('../drive/textscale');
const Z=require('../drive/puzzles');
const GEOS=['se','w375h667','kunal761'],SCALES=[1,1.6,2.4];
const rd=(b)=>b.page.evaluate(()=>{const gs=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).gridTemplateColumns.split(' ').length===8&&d.getBoundingClientRect().width>100).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);
  const bar=document.querySelector('[data-ct="tabbar"]');if(!gs.length)return null;   /* #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): the puzzle board draws no tab bar now, so TC-R319b's limit is the screen's foot (innerHeight) where none is drawn; its words still say 'the tab bar' */const r=gs[0].getBoundingClientRect();
  return {top:Math.round(r.top*10)/10,right:Math.round(r.right*10)/10,bottom:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10,barTop:bar?Math.round(bar.getBoundingClientRect().top*10)/10:innerHeight,bar:!!bar,iw:innerWidth,sh:document.getElementById('root').scrollHeight,ch:document.getElementById('root').clientHeight,slot:(()=>{const e=document.querySelector('[data-ct="pz-above-board"]');return e?Math.round(e.getBoundingClientRect().height*10)/10:0;})(),
    /* batch 18 B6 (#557): where the count sits (under the board on a tall phone's layout, in the top bar on the short-phone layout) and the goal line's own text height */
    cnt:(()=>{const e=document.querySelector('[data-ct="pz-count-txt"]');if(!e)return null;const q=e.getBoundingClientRect();return q.height>0?{top:Math.round(q.top*10)/10,bottom:Math.round(q.bottom*10)/10}:null;})(),
    /* batch 18 B2 (#557): whether the motif and level chips are drawn in the column above the board (the tall layout draws them; the short-phone layout, which the fold's first step takes, puts them behind the Hint) */
    chips:(()=>{const e=document.querySelector('[data-ct="pz-chips"]');if(!e)return false;const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';})(),
    goalH:(()=>{let h=0;const t=document.querySelector('[data-ct="pz-top"]');if(!t)return 0;for(const el of t.querySelectorAll('*')){if(el.closest('[data-ct]')!==t)continue;let own=false;for(const c of el.childNodes)if(c.nodeType===3&&c.nodeValue.trim()){own=true;break;}if(own)h=Math.max(h,el.getBoundingClientRect().height);}return Math.round(h*10)/10;})()};});
L.run(async()=>{
  for(const g of GEOS){
    const base={};
    for(const S of SCALES){
      const b=await L.launch(L.geoOpts({geo:g,name:'pz205-'+g+'-'+S}));await TS.install(b,S);await b.open();let ok=true;
      try{await Z.states['train'](b);await b.settle(900);}catch(e){ok=false;}
      const m1=ok?await rd(b):null;await b.settle(700);const m2=ok?await rd(b):null;const st=await TS.stats(b);
      const tag=g+' text x'+S;
      if(S===1){base.top=m1&&m1.top;base.th=st.textHeight;base.slot=m1?m1.slot:0;base.w=m1?m1.w:0;base.cnt=m1?m1.cnt:null;base.goalH=m1?m1.goalH:0;base.bottom=m1?m1.bottom:null;base.chips=!!(m1&&m1.chips);}
      L.say(!!m1&&!!m2&&st.scaled>=10,'TC-R318 PRECONDITION '+tag+': the puzzle board is on screen and the text scaler reached '+st.scaled+' elements',{m1,m2,st});
      if(S>1&&m1){
        /* batch 18 B6 (#557) [R18]: THE FOLD. On a tall phone the larger text hands the Puzzles screen the short-phone layout (chess.jsx pzShort: vp.h<700 OR
           pzFold, #555 B1's 'a tall phone whose column cannot hold the board'), and since gate 344's one board height the board keeps 226 there, so at kunal761
           x1.6 neither the board's top (-0.4) nor its width moves, the room above it GROWS (53 -> 79.5: the title row and the chips leave, the goal line wraps
           to two) and the summed text height grows only 413.2 -> 455.4 (the tall layout's count row and chips are not drawn on the short one), so both halves
           of the old precondition read false on an input that plainly moved the layout. Measured on cba7d045's trial 7bfb70a0e256 (60/1). The fold is the
           design's own answer to text that does not fit (the board never shrinks, Desk 244), so it is accepted as the quantity that moved - and ONLY that:
           the count must sit UNDER the board's top at x1 and wholly ABOVE it at this scale (it moved from the count row into the top bar), and the goal line,
           which both layouts draw, must have grown by the same 30%-per-step the summed text height is asked for. A room above the board that merely grows,
           with no fold, still reads false. */
        const folded=!!(base.cnt&&m1.cnt&&base.top!=null&&base.cnt.top>base.top&&m1.cnt.bottom<=m1.top&&base.goalH>0&&m1.goalH>=base.goalH*(1+(S-1)*0.3));
        /* batch 18 B2 (#557), the lead's ruling of 23 Dec on this gate's two reds [R18]: THE FOLD'S FIRST STEP. Since PZ9 (his Desk 237 B, 21 Dec: 'at larger
           text keep Previous, the count and Next under the buttons until the row no longer fits') the fold is TWO steps: a tall phone whose column cannot hold
           the board takes the short-phone layout first with the count row STILL under the buttons, and only if that does not fit either does the row go into
           the top bar. At kunal761 the first step is enough at x1.6 and at x2.4: the board stays 375 at 226, the count stays under it (659, the board ends
           601), the room above the board GROWS (53 -> 84 and 53 -> 57: the chips and the verdict slot leave the column) and the goal line wraps (18 -> 56
           -> 83). 'folded' above asks for the count INSIDE the top bar, so the shape his answer asked for read 'nothing moved' at both scales (59/2 on the
           run head 8dd9d410's trial 1748e137c3b7 and on 296b0890e157; gate 415 holds that shape). The first step is accepted by its signature and ONLY
           that: the count under the board's foot at x1 AND at this scale, the goal line grown by the 30% per step asked of the text height, and the column
           changed - the chips drawn at x1 are no longer drawn, or the room above the board is 3 or more different, either way. A larger text that does not
           reach the column (the goal line as tall as at x1, the room and the chips as at x1) still reads FALSE: the pairs break
           the-larger-text-never-reaches-the-column is the control, and B6's old one (the count stays under the board) is retired - it IS this shape. */
        const firstStep=!!(base.cnt&&m1.cnt&&base.bottom!=null&&base.cnt.top>=base.bottom-0.5&&m1.cnt.top>=m1.bottom-0.5&&base.goalH>0&&m1.goalH>=base.goalH*(1+(S-1)*0.3)&&((base.chips&&!m1.chips)||Math.abs(m1.slot-base.slot)>=3));
        const grew=st.textHeight>=base.th*(1+(S-1)*0.3)||folded,moved=Math.abs(m1.top-base.top)>=10||(base.w&&m1.w<base.w-3)||(base.slot-m1.slot>=3)||folded||firstStep;   /* #555 B1 (job 118; the re-key gate 241 took at 8ce0ec22): this batch's one board height (gate 344) holds every upright board at 226 (kunal761 x1.6 reads 237.7 because the slot is gone), so the board's top no longer moves with the text (-0.2 to -0.4 at se and w375h667 x1.6 and x2.4, kunal761 x2.4). The room above the board (pz-above-board) gives way to the text first, so its shrink (84 -> 43.5, 122 -> 79.5 -> 28.5, 53 -> 28.5) is the quantity that moves now; the old top-moved and narrower reads stay as alternatives */   /* #555 B1 [R18]: was m1.top-base.top>=10 (down only). On a tall phone the larger text now hands the board the short-phone layout (jobs/boards-are-narrower-than-his-screen-on-his-phone-puzzles-329-and-review-313-2026-12-04), so at kunal761 x1.6 the board's top moves UP 26.9 (173 -> 146.1) while the text height still grows 438 -> 559: the input still moves the quantity, in the other direction */
        L.say(grew&&moved,'TC-R318 PRECONDITION '+tag+': the larger text moved the measured quantity - the text height grew '+base.th+' -> '+st.textHeight+', the board\'s top moved '+(Math.round((m1.top-base.top)*10)/10)+'px, its width '+(Math.round((m1.w-base.w)*10)/10)+'px and the room above it '+(Math.round((m1.slot-base.slot)*10)/10)+'px'+(folded?('; the layout FOLDED to the short phone\'s: the count moved from under the board ('+base.cnt.top+') into the top bar (ends '+m1.cnt.bottom+', board top '+m1.top+') and the goal line grew '+base.goalH+' -> '+m1.goalH):'')+((firstStep&&!folded)?('; the layout took the fold\'s FIRST STEP: the count stays under the board (from '+m1.cnt.top+', the board ends '+m1.bottom+'), the chips '+(base.chips?(m1.chips?'are still drawn':'are no longer drawn'):'were not drawn at x1')+', and the goal line grew '+base.goalH+' -> '+m1.goalH):''),{base,m1,st,firstStep,folded});}
      if(m1&&m2){
        L.say(m1.right<=m1.iw+0.5&&m2.right<=m2.iw+0.5,'TC-R319a '+tag+': the board\'s right edge ('+m2.right+') is inside the viewport ('+m2.iw+')',{m1,m2});
        L.say(m1.bottom<=m1.barTop&&m2.bottom<=m2.barTop,'TC-R319b '+tag+': the board ends above the tab bar ('+m2.bottom+' against '+m2.barTop+')',{m1,m2});
        L.say(m1.sh<=m1.ch+1&&m2.sh<=m2.ch+1,'TC-R319d '+tag+': the screen needs no scrolling - #root holds its content ('+m2.sh+' of '+m2.ch+'): the fit loop trimmed the board until the column fitted',{m1,m2});
        L.say(Math.abs(m1.w-m2.w)<=0.5&&Math.abs(m1.top-m2.top)<=0.5,'TC-R319c '+tag+': the board is the same size and place across two settles ('+m1.w+' at '+m1.top+' then '+m2.w+' at '+m2.top+')',{m1,m2});}
      L.say(b.errs.length===0,'TC-R319 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}}
},'205-puzzle-board-at-larger-text');
